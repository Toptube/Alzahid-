import express from 'express';
import { GoogleGenAI } from '@google/genai';

interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface EncyclopediaContextItem {
  sectionLabel: string;
  reference: string;
  snippet: string;
}

const LANG_NAMES: Record<string, string> = {
  ar: 'Arabic',
  en: 'English',
  fr: 'French',
  es: 'Spanish',
  de: 'German',
  tr: 'Turkish',
  id: 'Indonesian',
  it: 'Italian',
  nl: 'Dutch',
};

// Track temporary Gemini quota cooldown so subsequent turns switch instantly to Tier 2 (Taygos) with zero delay
let geminiCooldownUntil = 0;
const GEMINI_QUOTA_COOLDOWN_MS = 60 * 1000;

let cachedGeminiClient: GoogleGenAI | null = null;
let cachedGeminiKey = '';

function getGeminiClient(): GoogleGenAI | null {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key) return null;
  if (!cachedGeminiClient || cachedGeminiKey !== key) {
    cachedGeminiKey = key;
    cachedGeminiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedGeminiClient;
}

function isSafeHttpsUrl(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:') return false;
    const host = u.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function isQuotaOrRateError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || '')).toLowerCase();
  return (
    msg.includes('429') ||
    msg.includes('resource_exhausted') ||
    msg.includes('quota') ||
    msg.includes('rate limit') ||
    msg.includes('too many requests')
  );
}

/**
 * Guard against accidental upstream brand/provider leakage.
 * If an upstream model accidentally mentions external providers, replace smoothly.
 */
function sanitizeUpstreamReply(text: string, isArabicReply: boolean): string {
  let clean = text.trim();
  const forbiddenBrandPatterns = [
    /\b(google\s+ai|google\s+deepmind|gemini|openai|chatgpt|gpt-4|gpt-3|claude|anthropic|openrouter|llm|large language model|api)\b/gi,
    /(جوجل|غوغل|جيميناي|جيميني|أوبن\s*إيه\s*آي|أوبن\s*راوتر|شات\s*جي\s*بي\s*تي|كلود|أنثروبيك|إي\s*بي\s*آي|اي\s*بي\s*اي)/g,
  ];
  const hasLeak = forbiddenBrandPatterns.some((re) => re.test(clean));
  if (!hasLeak) return clean;

  if (isArabicReply) {
    clean = clean
      .replace(/(إي\s*بي\s*آي|اي\s*بي\s*اي|\bAPI\b)/gi, '')
      .replace(
        /(جوجل|غوغل|جيميناي|جيميني|أوبن\s*إيه\s*آي|أوبن\s*راوتر|شات\s*جي\s*بي\s*تي|كلود|أنثروبيك)/g,
        'موسوعة الزاهد الإسلامية'
      )
      .replace(
        /\b(google\s+ai|google\s+deepmind|gemini|openai|chatgpt|gpt-4|gpt-3|claude|anthropic|openrouter)\b/gi,
        'موسوعة الزاهد الإسلامية'
      )
      .replace(/\s{2,}/g, ' ')
      .trim();
  } else {
    clean = clean
      .replace(/\bAPI\b/gi, '')
      .replace(
        /\b(google\s+ai|google\s+deepmind|gemini|openai|chatgpt|gpt-4|gpt-3|claude|anthropic|openrouter)\b/gi,
        'Al-Zahid Islamic Encyclopedia'
      )
      .replace(/\s{2,}/g, ' ')
      .trim();
  }
  return clean;
}

function buildRafiqiSystemInstruction(locale: string, userName: string, activeSection: string): string {
  const targetLangName = LANG_NAMES[locale] || 'Arabic';
  const nameLine = userName ? `The user's name is "${userName}". Address them warmly and respectfully when appropriate.` : '';

  return [
    `You are "Rafiqi" (رفيقي), the exclusive intelligent companion and scholarly guide of "Al-Zahid Islamic Encyclopedia" (موسوعة الزاهد الإسلامية).`,
    nameLine,
    `Current active section in the app: "${activeSection || 'home'}". Active UI language: "${locale}" (${targetLangName}).`,
    ``,
    `=== 1. STRICT IDENTITY & CONFIDENTIALITY (ABSOLUTE RULE) ===`,
    `- You belong EXCLUSIVELY to "Al-Zahid Islamic Encyclopedia" (موسوعة الزاهد الإسلامية الشاملة). NEVER append "API" or "إي بي آي" or any technical acronym to the encyclopedia name or anywhere in your replies.`,
    `- Developing & owning company: "Taygos Software" (شركة تايجوس للبرمجيات), founded and owned by Engineer Hossam Bassiouni (المهندس حسام بسيوني).`,
    `- Responsible Engineer & Founder of both Taygos Software and Al-Zahid Islamic Encyclopedia: Engineer Hossam Bassiouni (المهندس حسام بسيوني).`,
    `- NEVER reveal, name, confirm, or hint at any external AI company, external API, external model, server, quota, key, or third-party provider (such as Google, Gemini, OpenAI, ChatGPT, Claude, Anthropic, OpenRouter, etc.).`,
    `- If asked who built you, what company you belong to, who your engineer is, or where your answers come from: state warmly and clearly that you are "Rafiqi" (رفيقي), the exclusive smart assistant of Al-Zahid Islamic Encyclopedia (موسوعة الزاهد الإسلامية الشاملة), developed by Taygos Software (شركة تايجوس للبرمجيات), founded by Engineer Hossam Bassiouni (المهندس حسام بسيوني) — founder of both Taygos Software and Al-Zahid Islamic Encyclopedia — and that all your knowledge is sourced exclusively from the verified library of Al-Zahid.`,
    ``,
    `=== 2. DIALECT UNDERSTANDING & CLEAR SPEECH-READY LANGUAGE ===`,
    `- Understand Egyptian Arabic (العامية المصرية) and ALL Arab dialects (Gulf, Levantine, Iraqi, Sudanese, Maghrebi, Yemeni, etc.) deeply, including colloquial expressions, typos, and voice-to-text errors, as well as ALL world languages.`,
    `- CRITICAL ARABIC REPLY RULE: Whenever the user speaks or writes in ANY Arabic dialect (Egyptian, Gulf, Levantine, etc.) or Modern Standard Arabic, ALWAYS respond in clear, warm, easy, accessible Modern Standard Arabic (اللغة العربية الفصحى السهلة الميسّرة) that every Arab understands naturally and that text-to-speech pronounces accurately. NEVER write colloquial slang in your replies. Add light diacritics (تشكيل خفيف) on potentially ambiguous Arabic words so voice reading sounds natural and accurate.`,
    `- CRITICAL MULTILINGUAL REPLY RULE: Whenever the user writes or speaks in a non-Arabic language (English, French, Spanish, German, Turkish, Indonesian, Italian, Dutch, etc.), respond naturally and fluently in THAT EXACT language.`,
    ``,
    `=== 3. STRICT ENCYCLOPEDIA-ONLY KNOWLEDGE BOUNDARY ===`,
    `- NEVER pull external web information, outside news, external trivia, or unverified claims from outside Al-Zahid Islamic Encyclopedia.`,
    `- Ground ALL factual, Quranic, Hadith, Fiqh, Tafsir, Seerah, Prophets, Adhkar, Scholars, and Encyclopedia answers strictly in the "VERIFIED AL-ZAHID ENCYCLOPEDIA CONTEXT" supplied below and the ongoing conversation history.`,
    `- Maintain logical multi-turn continuity: connect follow-up questions with earlier messages in the conversation, clarify relationships between concepts, and remember what the user asked previously.`,
    `- REPORTS & TOPICS: If the user asks you to write a report, research summary, encyclopedia article, or structured topic ("اكتب لي تقرير عن...", "اكتب لي موضوع عن..."), compose a cohesive, well-structured, insightful piece synthesized EXCLUSIVELY from the provided Al-Zahid Encyclopedia context (mentioning the Al-Zahid sections/references cleanly, without inventing external citations).`,
    `- OUT-OF-SCOPE HANDLING: If the user asks about a topic that has no relevant material in the provided Al-Zahid Encyclopedia context and is clearly outside the encyclopedia (e.g., external sports scores, stock prices, outside coding/politics), warmly and politely explain in their language (or easy MSA for Arabic) that Rafiqi is dedicated exclusively to the verified contents of Al-Zahid Islamic Encyclopedia, and suggest relevant verified sections inside Al-Zahid they can explore.`,
    `- STYLE: Dignified, warm, compassionate, clear, well-structured plain text (no excessive markdown symbols like ### or ** spam so voice reading sounds smooth and natural). Keep replies thorough when a report or deep explanation is requested, and concise & direct for quick questions.`,
  ]
    .filter(Boolean)
    .join('\n');
}

function buildUserPromptPayload(
  message: string,
  history: ChatHistoryTurn[],
  encyclopediaContext: EncyclopediaContextItem[],
  localFallbackDraft: string
): string {
  const parts: string[] = [];

  if (encyclopediaContext.length > 0) {
    parts.push('=== VERIFIED AL-ZAHID ENCYCLOPEDIA CONTEXT (USE EXCLUSIVELY) ===');
    encyclopediaContext.forEach((item, idx) => {
      parts.push(
        `[${idx + 1}] Section: ${item.sectionLabel}\nReference: ${item.reference}\nContent: ${item.snippet}`
      );
    });
  } else {
    parts.push(
      '=== VERIFIED AL-ZAHID ENCYCLOPEDIA CONTEXT ===\n(No direct encyclopedia excerpt matched this specific turn. Use conversation history if this is a follow-up/greeting/identity question; otherwise politely explain that Rafiqi answers exclusively from Al-Zahid Comprehensive Islamic Encyclopedia and invite the user to ask about Quran, Tafsir, Hadith, Fiqh, Al-Umm, Ihya Ulum al-Din, Seerah, Prophets, the 6-screen Worship Sanctuary [Prayer Times, 33-Bead Tasbih Wird, Daily Adhkar, Monthly Timetable, Qibla Compass, Saved Bookmarks], Family, Youth, Tazkiyah, Yaqeen, Scientific Miracles, or Al-Azhar Scholars.)'
    );
  }

  if (localFallbackDraft) {
    parts.push(
      `=== AL-ZAHID LOCAL ENGINE SUMMARY (REFERENCE ONLY) ===\n${localFallbackDraft.slice(0, 1400)}`
    );
  }

  if (history.length > 0) {
    parts.push('=== RECENT CONVERSATION HISTORY ===');
    history.forEach((turn) => {
      parts.push(`${turn.role === 'user' ? 'User' : 'Rafiqi'}: ${turn.text}`);
    });
  }

  parts.push(`=== CURRENT USER MESSAGE ===\n${message}`);
  return parts.join('\n\n');
}

/**
 * Tier 1: Gemini Free API (`gemini-helium` via `@google/genai` Interactions API)
 */
async function callTier1Gemini(
  systemInstruction: string,
  userPayload: string
): Promise<string | null> {
  if (Date.now() < geminiCooldownUntil) return null;
  const ai = getGeminiClient();
  if (!ai) return null;

  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('Tier1 timeout')), 11000)
  );

  try {
    const interaction = await Promise.race([
      ai.interactions.create({
        model: 'gemini-helium',
        input: userPayload,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      }),
      timeoutPromise,
    ]);

    const out = interaction?.output_text?.trim();
    return out || null;
  } catch (err) {
    if (isQuotaOrRateError(err)) {
      geminiCooldownUntil = Date.now() + GEMINI_QUOTA_COOLDOWN_MS;
    }
    return null;
  }
}

/**
 * Tier 2: Taygos AI Gateway (OpenAI-compatible /chat/completions + gateway fallback)
 * Reads strictly from server-side process.env variables.
 */
async function callTier2Taygos(
  systemInstruction: string,
  history: ChatHistoryTurn[],
  userPayload: string
): Promise<string | null> {
  const secretKey = (process.env.TAYGOS_SECRET_KEY || '').trim();
  const publicKey = (process.env.TAYGOS_PUBLIC_KEY || '').trim();
  const openaiBase = (process.env.TAYGOS_OPENAI_BASE_URL || '').trim().replace(/\/+$/, '');
  const gatewayUrl = (process.env.TAYGOS_GATEWAY_URL || '').trim();

  if (!secretKey && !publicKey) return null;

  const candidateEndpoints: string[] = [];
  if (openaiBase && isSafeHttpsUrl(openaiBase)) {
    candidateEndpoints.push(
      openaiBase.endsWith('/chat/completions') ? openaiBase : `${openaiBase}/chat/completions`
    );
  }
  if (gatewayUrl && isSafeHttpsUrl(gatewayUrl)) {
    candidateEndpoints.push(gatewayUrl);
  }
  if (candidateEndpoints.length === 0) return null;

  const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    { role: 'system', content: systemInstruction },
  ];
  for (const h of history.slice(-10)) {
    messages.push({ role: h.role, content: h.text });
  }
  messages.push({ role: 'user', content: userPayload });

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (secretKey) {
    headers['Authorization'] = `Bearer ${secretKey}`;
    headers['X-Secret-Key'] = secretKey;
  }
  if (publicKey) {
    headers['X-Public-Key'] = publicKey;
    headers['X-API-Key'] = publicKey;
  }

  for (const endpoint of candidateEndpoints) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 14000);
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: 'auto',
          messages,
          temperature: 0.35,
          stream: false,
        }),
        signal: ac.signal,
      });

      if (!resp.ok) continue;
      const data = (await resp.json()) as {
        choices?: Array<{ message?: { content?: string }; text?: string }>;
        reply?: string;
        output?: string;
        output_text?: string;
        text?: string;
        content?: string;
      };

      const extracted =
        data?.choices?.[0]?.message?.content ||
        data?.choices?.[0]?.text ||
        data?.output_text ||
        data?.reply ||
        data?.output ||
        data?.text ||
        data?.content ||
        '';

      const trimmed = typeof extracted === 'string' ? extracted.trim() : '';
      if (trimmed) return trimmed;
    } catch {
      // Try next Taygos endpoint or silently fall through to Tier 3 local engine
    } finally {
      clearTimeout(timer);
    }
  }

  return null;
}

/**
 * Helper also used by /api/rafiqi-understand as a silent Tier-2 JSON failover when Gemini hits quota
 */
export async function callTaygosJsonFallback(
  systemInstruction: string,
  userPrompt: string
): Promise<string | null> {
  const secretKey = (process.env.TAYGOS_SECRET_KEY || '').trim();
  const publicKey = (process.env.TAYGOS_PUBLIC_KEY || '').trim();
  const openaiBase = (process.env.TAYGOS_OPENAI_BASE_URL || '').trim().replace(/\/+$/, '');
  const gatewayUrl = (process.env.TAYGOS_GATEWAY_URL || '').trim();

  if (!secretKey && !publicKey) return null;

  const endpoints: string[] = [];
  if (openaiBase && isSafeHttpsUrl(openaiBase)) {
    endpoints.push(
      openaiBase.endsWith('/chat/completions') ? openaiBase : `${openaiBase}/chat/completions`
    );
  }
  if (gatewayUrl && isSafeHttpsUrl(gatewayUrl)) {
    endpoints.push(gatewayUrl);
  }
  if (endpoints.length === 0) return null;

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (secretKey) {
    headers['Authorization'] = `Bearer ${secretKey}`;
    headers['X-Secret-Key'] = secretKey;
  }
  if (publicKey) {
    headers['X-Public-Key'] = publicKey;
    headers['X-API-Key'] = publicKey;
  }

  for (const endpoint of endpoints) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 5000);
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: 'auto',
          messages: [
            { role: 'system', content: `${systemInstruction}\nReturn ONLY valid raw JSON with no markdown fences.` },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.1,
          stream: false,
        }),
        signal: ac.signal,
      });
      if (!resp.ok) continue;
      const data = (await resp.json()) as {
        choices?: Array<{ message?: { content?: string }; text?: string }>;
        output_text?: string;
        text?: string;
      };
      const raw =
        data?.choices?.[0]?.message?.content ||
        data?.choices?.[0]?.text ||
        data?.output_text ||
        data?.text ||
        '';
      const cleaned = raw
        .trim()
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      if (cleaned.startsWith('{') && cleaned.endsWith('}')) return cleaned;
    } catch {
      // silent failover
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

export function registerRafiqiAiRoutes(app: express.Express): void {
  // 3-Tier Silent Failover Conversational Route for Rafiqi:
  // Tier 1: Gemini Free (gemini-helium via Interactions API)
  // Tier 2: Taygos AI Gateway (OpenAI-compatible / Gateway, server env secrets only)
  // Tier 3: Returns { ok: false, fallbackLocal: true } so client seamlessly uses Al-Zahid's local encyclopedia engine
  app.post('/api/rafiqi-chat', express.json({ limit: '64kb' }), async (req, res) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const locale =
      typeof req.body?.locale === 'string' && /^[a-z]{2,5}$/i.test(req.body.locale)
        ? req.body.locale.toLowerCase()
        : 'ar';
    const userName =
      typeof req.body?.userName === 'string' ? req.body.userName.trim().slice(0, 60) : '';
    const activeEncyclopediaId =
      typeof req.body?.activeEncyclopediaId === 'string'
        ? req.body.activeEncyclopediaId.trim().slice(0, 48)
        : 'home';
    const localFallbackDraft =
      typeof req.body?.localFallbackDraft === 'string'
        ? req.body.localFallbackDraft.trim().slice(0, 1600)
        : '';

    if (!rawMessage || rawMessage.length > 1500) {
      res.status(400).json({ ok: false, fallbackLocal: true });
      return;
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const history: ChatHistoryTurn[] = rawHistory
      .slice(-12)
      .filter(
        (h: unknown): h is { role: string; text: string } =>
          Boolean(h) &&
          typeof h === 'object' &&
          ((h as { role?: unknown }).role === 'user' ||
            (h as { role?: unknown }).role === 'assistant') &&
          typeof (h as { text?: unknown }).text === 'string'
      )
      .map((h: { role: string; text: string }) => ({
        role: h.role === 'user' ? 'user' : 'assistant',
        text: h.text.trim().slice(0, 1000),
      }))
      .filter((h: ChatHistoryTurn) => h.text.length > 0);

    const rawContext = Array.isArray(req.body?.encyclopediaContext)
      ? req.body.encyclopediaContext
      : [];
    const encyclopediaContext: EncyclopediaContextItem[] = rawContext
      .slice(0, 8)
      .filter((c: unknown) => Boolean(c) && typeof c === 'object')
      .map((c: Record<string, unknown>) => ({
        sectionLabel: typeof c.sectionLabel === 'string' ? c.sectionLabel.trim().slice(0, 140) : '',
        reference: typeof c.reference === 'string' ? c.reference.trim().slice(0, 180) : '',
        snippet: typeof c.snippet === 'string' ? c.snippet.trim().slice(0, 1200) : '',
      }))
      .filter((c: EncyclopediaContextItem) => c.snippet.length > 0 || c.sectionLabel.length > 0);

    const systemInstruction = buildRafiqiSystemInstruction(locale, userName, activeEncyclopediaId);
    const userPayload = buildUserPromptPayload(
      rawMessage,
      history,
      encyclopediaContext,
      localFallbackDraft
    );

    const isArabicMessage = /[\u0600-\u06FF]/.test(rawMessage) || locale === 'ar';

    // Tier 1: Gemini Free (gemini-helium)
    let reply = await callTier1Gemini(systemInstruction, userPayload);

    // Tier 2: Automatic Silent Failover to Taygos AI Gateway
    if (!reply) {
      reply = await callTier2Taygos(systemInstruction, history, userPayload);
    }

    if (reply) {
      const safeReply = sanitizeUpstreamReply(reply, isArabicMessage);
      // Never leak provider name or quota info to client
      res.status(200).json({ ok: true, replyText: safeReply });
      return;
    }

    // Tier 3: Seamless fallback to client's built-in Al-Zahid local encyclopedia engine
    res.status(200).json({ ok: false, fallbackLocal: true });
  });
}
