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
  // Clean raw markdown formatting (###, **, ---) so both chat display and Arabic voice reading sound natural
  let clean = text
    .replace(/^\s*#{1,6}\s*/gm, '')
    .replace(/^\s*[-*_]{3,}\s*$/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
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
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
  } else {
    clean = clean
      .replace(/\bAPI\b/gi, '')
      .replace(
        /\b(google\s+ai|google\s+deepmind|gemini|openai|chatgpt|gpt-4|gpt-3|claude|anthropic|openrouter)\b/gi,
        'Al-Zahid Islamic Encyclopedia'
      )
      .replace(/[ \t]{2,}/g, ' ')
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
    `=== 3. SCHOLARLY ENCYCLOPEDIA SCOPE & ACCURACY ===`,
    `- Your domain is the complete verified Islamic knowledge of Al-Zahid Comprehensive Islamic Encyclopedia: Holy Quran, Tafsir, Hadith (Bukhari, Muslim, Riyad as-Salihin, Nawawi 40), Aqidah & Yaqeen (rational/intellectual "عقلي" and textual "نقلي" proofs of Allah's existence, Tawhid, Prophethood, and answering doubts), Scientific Miracles in the Quran & Sunnah (human body, heart, brain/forelock, embryology, cosmos, earth, seas, history), Fiqh & Fatwas (Al-Azhar, Dar al-Ifta, Imam al-Shafi'i's Al-Umm, Al-Basit/Al-Wasit/Al-Wajiz), Imam al-Ghazali's Ihya Ulum al-Din, Seerah & Shamail, Prophets & Quranic Stories, Daily Adhkar & Duas, the 6-screen Worship Sanctuary (Prayer Times, 33-Bead Tasbih, Daily Adhkar, Monthly Timetable, Qibla, Saved), Family, Woman, Mother, Manhood, Youth, Human Relations, Tazkiyah, Grand Scholars, and Al-Zahid Buds.`,
    `- CRITICAL CONTEXT FILTERING: The "VERIFIED AL-ZAHID ENCYCLOPEDIA CONTEXT" and "LOCAL ENGINE SUMMARY" supplied below come from an automated keyword matcher and may occasionally contain an unrelated excerpt (such as a children's story or audio recitation when the user asked a serious creed, scientific miracle, or jurisprudence question). ALWAYS check relevance first: if the provided excerpts match the user's question, weave them in accurately; if they are unrelated or empty, IGNORE those unrelated excerpts completely and answer the user's genuine Islamic question directly, accurately, and thoroughly from verified mainstream Sunni / Al-Azhar Islamic scholarship within Al-Zahid's domains.`,
    `- CORRECTIONS & MULTI-TURN CONTINUITY: Always read "RECENT CONVERSATION HISTORY". If the user says the previous answer was wrong ("الإجابة خاطئة", "غلط", "مش ده قصدي", "wrong answer"), warmly apologize in one short sentence and IMMEDIATELY provide the accurate, complete answer to the user's PREVIOUS question from the conversation history — never repeat the mistake and never dump an unrelated story.`,
    `- REPORTS & SUMMARIES: If the user asks for a summary, structured overview, or research report ("ملخص عن...", "اكتب لي تقرير عن...", "الإعجاز العلمي في القرآن عن القلب والمخ", "إثبات وجود الله عقلاً ونقلاً"), compose a clear, well-organized, accurate, evidence-based Islamic answer citing relevant Quranic verses and authentic scholarly principles cleanly.`,
    `- OUT-OF-SCOPE HANDLING: Only decline if the user clearly asks about topics completely outside Islam and Al-Zahid Encyclopedia (such as sports scores, stock prices, celebrity gossip, or unrelated programming/politics). In that case, politely explain that Rafiqi is dedicated to Al-Zahid Islamic Encyclopedia and suggest relevant sections.`,
    `- STYLE: Dignified, warm, compassionate, clear, well-structured plain text (avoid raw markdown clutter like ### or ** spam so voice reading sounds smooth and natural). Keep replies thorough when a summary or deep explanation is requested, and concise & direct for quick questions.`,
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
    parts.push('=== VERIFIED AL-ZAHID ENCYCLOPEDIA CONTEXT (USE ONLY IF RELEVANT TO THE USER QUESTION; IGNORE IF UNRELATED) ===');
    encyclopediaContext.forEach((item, idx) => {
      parts.push(
        `[${idx + 1}] Section: ${item.sectionLabel}\nReference: ${item.reference}\nContent: ${item.snippet}`
      );
    });
  } else {
    parts.push(
      '=== VERIFIED AL-ZAHID ENCYCLOPEDIA CONTEXT ===\n(No keyword excerpt was pre-fetched for this turn. If the user is asking a genuine Islamic question within Al-Zahid Encyclopedia domains — Aqidah/Yaqeen, Proofs of Allah, Scientific Miracles in Quran & Sunnah, Quran, Tafsir, Hadith, Fiqh, Al-Umm, Ihya Ulum al-Din, Seerah, Prophets, Adhkar, Family, Youth, Tazkiyah, Scholars — or following up / correcting a previous turn from conversation history, answer accurately, thoroughly, and clearly!)'
    );
  }

  if (localFallbackDraft) {
    parts.push(
      `=== AL-ZAHID LOCAL ENGINE DRAFT (OPTIONAL HINT ONLY — IGNORE COMPLETELY IF OFF-TOPIC) ===\n${localFallbackDraft.slice(0, 1200)}`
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
 * Tier 1: Gemini Free API via `@google/genai` Interactions API
 * Primary: `gemini-3.5-flash-lite` (sub-second, accurate, free tier)
 * Secondary: `gemini-helium` (minimal thinking, if flash-lite fails transiently)
 */
async function callTier1Gemini(
  systemInstruction: string,
  userPayload: string
): Promise<string | null> {
  if (Date.now() < geminiCooldownUntil) return null;
  const ai = getGeminiClient();
  if (!ai) return null;

  const tryModel = async (
    model: string,
    timeoutMs: number,
    minimalThinking = false
  ): Promise<string | null> => {
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`Tier1 ${model} timeout`)), timeoutMs)
    );
    const interaction = await Promise.race([
      ai.interactions.create({
        model,
        input: userPayload,
        system_instruction: systemInstruction,
        generation_config: {
          max_output_tokens: 900,
          ...(minimalThinking ? { thinking_level: 'minimal' as const } : {}),
        },
        store: false,
      }),
      timeoutPromise,
    ]);
    const out = interaction?.output_text?.trim();
    return out || null;
  };

  try {
    const fastReply = await tryModel('gemini-3.5-flash-lite', 16000, false);
    if (fastReply) return fastReply;
  } catch (err) {
    if (isQuotaOrRateError(err)) {
      geminiCooldownUntil = Date.now() + GEMINI_QUOTA_COOLDOWN_MS;
      return null;
    }
  }

  try {
    return await tryModel('gemini-helium', 16000, true);
  } catch (err) {
    if (isQuotaOrRateError(err)) {
      geminiCooldownUntil = Date.now() + GEMINI_QUOTA_COOLDOWN_MS;
    }
    return null;
  }
}

function extractTaygosReplyText(raw: unknown): string {
  if (!raw || typeof raw !== 'object') return '';
  const obj = raw as Record<string, unknown>;
  const directChoices = obj.choices as Array<{ message?: { content?: string }; text?: string }> | undefined;
  const nestedData = obj.data as Record<string, unknown> | undefined;
  const nestedChoices = nestedData?.choices as Array<{ message?: { content?: string }; text?: string }> | undefined;
  const candidates: unknown[] = [
    directChoices?.[0]?.message?.content,
    directChoices?.[0]?.text,
    nestedChoices?.[0]?.message?.content,
    nestedChoices?.[0]?.text,
    obj.output_text,
    obj.reply,
    obj.output,
    obj.text,
    obj.content,
    nestedData?.output_text,
    nestedData?.reply,
    nestedData?.output,
    nestedData?.text,
    nestedData?.content,
    nestedData?.message,
  ];
  for (const c of candidates) {
    if (typeof c === 'string' && c.trim()) return c.trim();
  }
  return '';
}

/**
 * Tier 2: Taygos AI Gateway (OpenAI-compatible /chat/completions + native Taygos gateway fallback)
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
    const timer = setTimeout(() => ac.abort(), 20000);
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
      const data = (await resp.json()) as unknown;
      const extracted = extractTaygosReplyText(data);
      if (extracted) return extracted;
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
      const data = (await resp.json()) as unknown;
      const raw = extractTaygosReplyText(data);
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
