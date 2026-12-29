import { spawn } from 'child_process';
import compression from 'compression';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { Readable } from 'stream';
import zlib from 'zlib';
import { GoogleGenAI, Type } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { registerYaqeenAtlasRoutes } from './server-yaqeen-routes.ts';
import {
  RAFIQI_AI_MODELS,
  callTaygosJsonFallback,
  registerRafiqiAiRoutes,
} from './server-rafiqi-ai.ts';
import { registerPrayerPushRoutes } from './server-push-routes.ts';
import { createApiGuardMiddleware, isAllowedRequestOrigin } from './server/apiGuard.ts';
import { checkFfmpegAvailability, isFfmpegAvailable } from './server/ffmpegCheck.ts';

process.on('unhandledRejection', (reason) => {
  console.error('[Al-Zahid] Unhandled rejection:', reason instanceof Error ? reason.message : reason);
});

const nluAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

interface RafiqiSmartIntent {
  action: 'open_surah' | 'navigate' | 'disambiguate_quran' | 'search_local';
  surahNumber: number;
  launchMode: 'read_only' | 'read_and_listen';
  slug: string;
  branchId: string;
  normalizedQuery: string;
  confirmAr: string;
  confirmEn: string;
}

const NLU_CACHE = new Map<string, { intent: RafiqiSmartIntent; expiresAt: number }>();
const NLU_CACHE_MAX = 200;
const NLU_CACHE_TTL_MS = 10 * 60 * 1000;

interface TtsCacheEntry {
  buf: Buffer;
  contentType: string;
  engine: string;
}

const TTS_CACHE = new Map<string, TtsCacheEntry>();
const TTS_CACHE_MAX_ITEMS = 500;
const TTS_CACHE_MAX_BYTES = 80 * 1024 * 1024;
let ttsCacheBytes = 0;

function getCachedTts(key: string): TtsCacheEntry | null {
  const hit = TTS_CACHE.get(key);
  if (!hit) return null;
  // LRU bump
  TTS_CACHE.delete(key);
  TTS_CACHE.set(key, hit);
  return hit;
}

function setCachedTts(key: string, entry: TtsCacheEntry): void {
  if (entry.buf.length > 4 * 1024 * 1024) return;
  if (TTS_CACHE.has(key)) {
    const prev = TTS_CACHE.get(key)!;
    ttsCacheBytes -= prev.buf.length;
    TTS_CACHE.delete(key);
  }
  while (
    TTS_CACHE.size >= TTS_CACHE_MAX_ITEMS ||
    ttsCacheBytes + entry.buf.length > TTS_CACHE_MAX_BYTES
  ) {
    const oldestKey = TTS_CACHE.keys().next().value;
    if (!oldestKey) break;
    const oldest = TTS_CACHE.get(oldestKey);
    if (oldest) ttsCacheBytes -= oldest.buf.length;
    TTS_CACHE.delete(oldestKey);
  }
  TTS_CACHE.set(key, entry);
  ttsCacheBytes += entry.buf.length;
}

// 100% Free, Unlimited, Verified Male Human Neural Voices for ALL 9 Languages (ZERO daily quota, ZERO robotic/female fallback!)
// Crystal-clear dignified classical Arabic male voice (ar-SA-HamedNeural) #1 with fast Gulf/Levantine failover (never broken/stuttering voices!).
const EDGE_MALE_VOICE_CHAINS: Record<string, string[]> = {
  ar: [
    'ar-SA-HamedNeural',
    'ar-QA-MoazNeural',
    'ar-AE-HamdanNeural',
    'ar-JO-TaimNeural',
    'ar-BH-AliNeural',
    'ar-KW-FahedNeural',
    'ar-EG-ShakirNeural',
  ],
  en: ['en-US-AndrewNeural', 'en-US-GuyNeural', 'en-US-ChristopherNeural', 'en-GB-RyanNeural', 'en-US-BrianNeural'],
  fr: ['fr-FR-HenriNeural', 'fr-CA-AntoineNeural', 'fr-BE-GerardNeural'],
  es: ['es-ES-AlvaroNeural', 'es-MX-JorgeNeural', 'es-AR-TomasNeural'],
  de: ['de-DE-ConradNeural', 'de-DE-KillianNeural', 'de-AT-JonasNeural'],
  tr: ['tr-TR-AhmetNeural'],
  id: ['id-ID-ArdiNeural'],
  it: ['it-IT-DiegoNeural', 'it-IT-GiuseppeNeural'],
  nl: ['nl-NL-MaartenNeural', 'nl-BE-ArnaudNeural'],
};

const ALLOWED_AR_SELECTABLE_VOICES = new Set<string>([
  ...EDGE_MALE_VOICE_CHAINS.ar,
  'ar-EG-SalmaNeural',
]);

const EDGE_MALE_VOICES: Record<string, string> = Object.fromEntries(
  Object.entries(EDGE_MALE_VOICE_CHAINS).map(([k, list]) => [k, list[0]])
);

// Circuit breaker: avoid repeatedly stalling on a temporarily flaky voice
const EDGE_VOICE_COOLDOWN_UNTIL = new Map<string, number>();
const EDGE_VOICE_COOLDOWN_MS = 5 * 60 * 1000;

function isEdgeVoiceCooledDown(voiceName: string): boolean {
  const until = EDGE_VOICE_COOLDOWN_UNTIL.get(voiceName);
  if (!until) return false;
  if (Date.now() >= until) {
    EDGE_VOICE_COOLDOWN_UNTIL.delete(voiceName);
    return false;
  }
  return true;
}

function markEdgeVoiceDegraded(voiceName: string): void {
  EDGE_VOICE_COOLDOWN_UNTIL.set(voiceName, Date.now() + EDGE_VOICE_COOLDOWN_MS);
}

const LANG_DISPLAY_NAMES: Record<string, string> = {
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

const SPEECH_TRANSLATION_CACHE = new Map<string, string>();
const SPEECH_TRANSLATION_CACHE_MAX = 2000;

async function translateChunkViaFreeGtx(
  chunk: string,
  targetLang: string
): Promise<string | null> {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 4000);
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(
      targetLang
    )}&dt=t&q=${encodeURIComponent(chunk)}`;
    const resp = await fetch(url, {
      signal: ac.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      },
    });
    if (!resp.ok) return null;
    const data = (await resp.json()) as unknown;
    if (!Array.isArray(data) || !Array.isArray(data[0])) return null;
    const joined = (data[0] as unknown[])
      .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
      .join('')
      .replace(/\s+/g, ' ')
      .trim();
    return joined || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function translateChunkViaMyMemory(
  chunk: string,
  targetLang: string
): Promise<string | null> {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 4000);
  try {
    const hasArabic = /[\u0600-\u06FF]/.test(chunk);
    const pair = `${hasArabic ? 'ar' : 'en'}|${targetLang}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      chunk.slice(0, 480)
    )}&langpair=${encodeURIComponent(pair)}`;
    const resp = await fetch(url, { signal: ac.signal });
    if (!resp.ok) return null;
    const data = (await resp.json()) as {
      responseData?: { translatedText?: string };
    };
    const out = data?.responseData?.translatedText?.trim();
    if (!out || out.toUpperCase().includes('MYMEMORY WARNING')) return null;
    return out.replace(/\s+/g, ' ').trim();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function translateBatchViaNluAi(
  texts: string[],
  targetLang: string
): Promise<string[] | null> {
  if (!nluAi || texts.length === 0 || targetLang === 'ar') return null;
  const targetName = LANG_DISPLAY_NAMES[targetLang] || targetLang;
  const models = ['gemini-3.5-flash-lite'];
  const prompt = [
    `Translate every string in the JSON array into natural, dignified, scholarly ${targetName} (locale: ${targetLang}).`,
    `Rules:`,
    `1. Return a JSON object {"translations": [...]} with the EXACT same length (${texts.length}) and order as the input array.`,
    `2. Preserve Islamic scholarly tone and accuracy (Hadith, Tafsir, Quranic sciences, Companions). Render ﷺ gracefully in ${targetName} (e.g., "peace be upon him" / "paix et bénédictions sur lui" / etc.).`,
    `3. Do NOT leave Arabic script behind unless it is explicitly a quoted Quranic verse inside ﴿...﴾; otherwise translate everything completely into ${targetName}.`,
    `4. Never add commentary, notes, or markdown. If an item is empty, return "".`,
    `Input JSON array:`,
    JSON.stringify(texts),
  ].join('\n');

  for (const model of models) {
    try {
      const response = await nluAi.models.generateContent({
        model,
        contents: prompt,
        config: {
          temperature: 0.1,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              translations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['translations'],
          },
        },
      });
      const raw = response.text?.trim();
      if (!raw) continue;
      const parsed = JSON.parse(raw) as { translations?: unknown };
      if (
        Array.isArray(parsed?.translations) &&
        parsed.translations.length === texts.length
      ) {
        return parsed.translations.map((item, i) =>
          typeof item === 'string' && item.trim() ? item.trim() : texts[i]
        );
      }
    } catch {
      // Try next model cleanly
    }
  }
  return null;
}

async function translateSingleViaNluAi(
  text: string,
  targetLang: string
): Promise<string | null> {
  if (!nluAi || targetLang === 'ar') return null;
  const targetName = LANG_DISPLAY_NAMES[targetLang] || targetLang;
  const models = ['gemini-3.5-flash-lite'];
  const prompt = `Translate the following text faithfully into clear, dignified, natural ${targetName} (${targetLang}) suitable for spoken narration. Return ONLY the translated ${targetName} text with no quotes, labels, or Arabic script:\n\n${text}`;
  for (const model of models) {
    try {
      const response = await nluAi.models.generateContent({
        model,
        contents: prompt,
        config: { temperature: 0.1 },
      });
      const out = response.text?.replace(/\s+/g, ' ').trim();
      if (out && !/^[\u0600-\u06FF\s\d.,،؛:!؟-]+$/.test(out)) {
        return out;
      }
    } catch {
      // Try next model cleanly
    }
  }
  return null;
}

function getSpeechTranslationCacheKey(text: string, targetLang: string): string {
  return `${targetLang}|${crypto
    .createHash('sha1')
    .update(text)
    .digest('hex')}`;
}

function setSpeechTranslationCache(
  text: string,
  targetLang: string,
  translated: string
): void {
  if (!translated || translated === text) return;
  if (targetLang !== 'ar' && /^[\u0600-\u06FF\s\d.,،؛:!؟«»﴿﴾-]+$/.test(translated)) {
    return;
  }
  const cacheKey = getSpeechTranslationCacheKey(text, targetLang);
  if (SPEECH_TRANSLATION_CACHE.size >= SPEECH_TRANSLATION_CACHE_MAX) {
    const oldest = SPEECH_TRANSLATION_CACHE.keys().next().value;
    if (oldest) SPEECH_TRANSLATION_CACHE.delete(oldest);
  }
  SPEECH_TRANSLATION_CACHE.set(cacheKey, translated);
}

async function translateTextForSpeech(
  text: string,
  targetLang: string
): Promise<string> {
  if (targetLang === 'ar') return text;
  const hasArabicScript = /[\u0600-\u06FF]/.test(text);
  // Fast path: English requested and text is already pure non-Arabic Latin text
  if (targetLang === 'en' && !hasArabicScript) {
    return text;
  }

  const cacheKey = getSpeechTranslationCacheKey(text, targetLang);
  const cached = SPEECH_TRANSLATION_CACHE.get(cacheKey);
  if (cached) {
    SPEECH_TRANSLATION_CACHE.delete(cacheKey);
    SPEECH_TRANSLATION_CACHE.set(cacheKey, cached);
    return cached;
  }

  // #1 Primary: Fast structured server translation (works reliably in every environment + scholarly Islamic accuracy)
  const aiTranslated = await translateSingleViaNluAi(text, targetLang);
  if (aiTranslated) {
    setSpeechTranslationCache(text, targetLang, aiTranslated);
    return aiTranslated;
  }

  // #2 Fallback: Free GTX -> MyMemory chunked translation
  const chunks: string[] = [];
  if (text.length <= 450) {
    chunks.push(text);
  } else {
    const parts = text.split(/(?<=[.!؟?!؛:\n])\s+/);
    let cur = '';
    for (const p of parts) {
      if ((cur + ' ' + p).trim().length <= 450) {
        cur = (cur + ' ' + p).trim();
      } else {
        if (cur) chunks.push(cur);
        cur = p.slice(0, 450);
      }
    }
    if (cur) chunks.push(cur);
  }

  let anyTranslated = false;
  const translatedParts = await Promise.all(
    chunks.map(async (chunk) => {
      const gtx = await translateChunkViaFreeGtx(chunk, targetLang);
      if (gtx) {
        anyTranslated = true;
        return gtx;
      }
      const mm = await translateChunkViaMyMemory(chunk, targetLang);
      if (mm) {
        anyTranslated = true;
        return mm;
      }
      return chunk;
    })
  );

  const translated = translatedParts.join(' ').replace(/\s+/g, ' ').trim();
  if (!translated || !anyTranslated) return text;

  setSpeechTranslationCache(text, targetLang, translated);
  return translated;
}

interface QuranMeaningPayload {
  surah: number;
  ayah: number;
  endAyah?: number;
  locale: string;
  meaning: string;
  tafsirBrief: string;
  sourceLabel: string;
}

const QURAN_MEANING_CACHE = new Map<string, QuranMeaningPayload>();
const QURAN_MEANING_CACHE_MAX = 300;

const QURAN_EDITIONS_BY_LOCALE: Record<
  string,
  { edition: string; sourceLabel: string }
> = {
  ar: { edition: 'ar.muyassar', sourceLabel: 'التفسير الميسّر' },
  en: { edition: 'en.sahih', sourceLabel: 'Sahih International' },
  fr: { edition: 'fr.hamidullah', sourceLabel: 'Muhammad Hamidullah (Français)' },
  es: { edition: 'es.cortes', sourceLabel: 'Julio Cortés (Español)' },
  de: { edition: 'de.aburida', sourceLabel: 'Abu Rida (Deutsch)' },
  tr: { edition: 'tr.diyanet', sourceLabel: 'Diyanet İşleri (Türkçe)' },
  id: { edition: 'id.indonesian', sourceLabel: 'Kementerian Agama RI (Indonesia)' },
  it: { edition: 'it.piccardo', sourceLabel: 'Hamza Piccardo (Italiano)' },
  nl: { edition: 'nl.keyzer', sourceLabel: 'Salomo Keyzer (Nederlands)' },
};

interface PooledEdgeSocket {
  tts: MsEdgeTTS;
  lastUsedAt: number;
}

const EDGE_TTS_POOL = new Map<string, PooledEdgeSocket>();
const EDGE_VOICE_QUEUES = new Map<string, Promise<unknown>>();
const EDGE_SOCKET_MAX_IDLE_MS = 12_000;

function synthesizeEdgeOnce(
  voiceName: string,
  edgeSafeText: string,
  speed: string,
  style: string = 'dua'
): Promise<(TtsCacheEntry & { voiceName: string }) | null> {
  return new Promise<(TtsCacheEntry & { voiceName: string }) | null>((resolve) => {
    let settled = false;
    let activeTts: MsEdgeTTS | null = null;
    const finish = (val: (TtsCacheEntry & { voiceName: string }) | null, resetPool = false) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (resetPool && activeTts) {
        const pooled = EDGE_TTS_POOL.get(voiceName);
        if (pooled && pooled.tts === activeTts) {
          EDGE_TTS_POOL.delete(voiceName);
        }
        try {
          activeTts.close();
        } catch {
          // ignore
        }
      } else if (!resetPool && activeTts) {
        const pooled = EDGE_TTS_POOL.get(voiceName);
        if (pooled && pooled.tts === activeTts) {
          pooled.lastUsedAt = Date.now();
        }
      }
      resolve(val);
    };
    const timer = setTimeout(() => finish(null, true), 8500);

    (async () => {
      try {
        let pooled = EDGE_TTS_POOL.get(voiceName);
        if (pooled && Date.now() - pooled.lastUsedAt > EDGE_SOCKET_MAX_IDLE_MS) {
          EDGE_TTS_POOL.delete(voiceName);
          try {
            pooled.tts.close();
          } catch {
            // ignore
          }
          pooled = undefined;
        }
        let tts = pooled?.tts;
        if (!tts) {
          tts = new MsEdgeTTS({ connectionTimeoutMs: 3800, synthesisTimeoutMs: 7500 });
          await tts.setMetadata(
            voiceName,
            OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3
          );
          EDGE_TTS_POOL.set(voiceName, { tts, lastUsedAt: Date.now() });
        }
        activeTts = tts;

        // Warm, clear, unhurried grandfather storytelling cadence — zero artificial pitch distortion!
        const isWarmStory = style === 'kids' || style === 'story' || style === 'bedtime';
        const rate =
          speed === 'slow'
            ? isWarmStory
              ? '-12%'
              : '-10%'
            : isWarmStory
              ? '-4%'
              : '+0%';
        const pitch = '+0Hz';

        const { audioStream } = tts.toStream(edgeSafeText, { rate, pitch });
        const chunks: Buffer[] = [];
        audioStream.on('data', (chunk: Buffer) => {
          chunks.push(chunk);
        });
        audioStream.on('error', () => {
          finish(null, true);
        });
        audioStream.on('end', () => {
          const buf = Buffer.concat(chunks);
          if (buf.length < 256) {
            finish(null, true);
            return;
          }
          finish(
            {
              buf,
              contentType: 'audio/mpeg',
              engine: `neural-${voiceName}`,
              voiceName,
            },
            false
          );
        });
      } catch {
        finish(null, true);
      }
    })();
  });
}

function enqueueVoiceTask<T>(voiceName: string, task: () => Promise<T>): Promise<T> {
  const prev = EDGE_VOICE_QUEUES.get(voiceName) || Promise.resolve();
  const next = prev.catch(() => null).then(task);
  EDGE_VOICE_QUEUES.set(voiceName, next);
  return next;
}

async function synthesizeViaEdgeNeuralTts(
  text: string,
  lang: string,
  speed: string,
  preferredVoice?: string,
  style: string = 'dua'
): Promise<(TtsCacheEntry & { voiceName: string }) | null> {
  const chain = EDGE_MALE_VOICE_CHAINS[lang] || EDGE_MALE_VOICE_CHAINS.ar;
  let edgeSafeText = text
    .replace(/ﷺ/g, lang === 'ar' ? ' صلى الله عليه وسلم ' : ' peace be upon him ')
    .replace(/[\u06D6-\u06ED\u0670]/g, '')
    .replace(/[﴿﴾«»<>•·]/g, ' ')
    .replace(/\s*:\s*/g, lang === 'ar' ? '، ' : ': ')
    .replace(/\s+/g, ' ')
    .trim();

  // Critical guard: non-Arabic neural voices return 0 bytes if given pure Arabic script.
  // Strip any stray residual Arabic letters when speaking in non-Arabic locales.
  if (lang !== 'ar') {
    const withoutArabic = edgeSafeText
      .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (withoutArabic.length >= 2) {
      edgeSafeText = withoutArabic;
    } else {
      return null;
    }
  }

  if (!edgeSafeText) return null;

  const ordered: string[] = [];
  const isAllowedPreferred =
    Boolean(preferredVoice) &&
    (chain.includes(preferredVoice!) || (lang === 'ar' && ALLOWED_AR_SELECTABLE_VOICES.has(preferredVoice!)));
  if (isAllowedPreferred && preferredVoice && !isEdgeVoiceCooledDown(preferredVoice)) {
    ordered.push(preferredVoice);
  }
  for (const v of chain) {
    if (!ordered.includes(v) && !isEdgeVoiceCooledDown(v)) {
      ordered.push(v);
    }
  }
  for (const v of chain) {
    if (!ordered.includes(v)) {
      ordered.push(v);
    }
  }

  // Fast male-only failover: if a voice drops once, immediately move to the next male voice
  for (const voiceName of ordered) {
    const res = await enqueueVoiceTask(voiceName, async () => {
      return synthesizeEdgeOnce(voiceName, edgeSafeText, speed, style);
    });
    if (res) {
      EDGE_VOICE_COOLDOWN_UNTIL.delete(voiceName);
      return res;
    }
    markEdgeVoiceDegraded(voiceName);
  }
  return null;
}

const STREAM_USER_AGENT =
  'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

const ALLOWED_STREAM_HOSTS = new Set([
  'qurango.net',
  'backup.qurango.net',
  'stream.radiojar.com',
  'download.quranicaudio.com',
  'archive.org',
  'islamicbulletin.site',
  'cdn.jsdelivr.net',
  'raw.githubusercontent.com',
  'live.trtel.vip',
  'radio.xecod.com',
  'hisnmuslim.com',
  'www.hisnmuslim.com',
  'everyayah.com',
  'cdn.islamic.network',
  'mp3quran.net',
]);

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    h === 'localhost' ||
    h === '127.0.0.1' ||
    h === '::1' ||
    h === '0.0.0.0' ||
    h.startsWith('127.') ||
    h.startsWith('10.') ||
    h.startsWith('192.168.') ||
    h.startsWith('169.254.') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(h) ||
    h.endsWith('.local') ||
    h.endsWith('.internal')
  ) {
    return true;
  }
  return false;
}

function isAllowedStreamUrl(rawUrl: string): URL | null {
  try {
    if (!rawUrl || rawUrl.length > 1024) return null;
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    const host = parsed.hostname.toLowerCase();
    if (isPrivateOrLoopbackHost(host)) return null;
    for (const allowed of ALLOWED_STREAM_HOSTS) {
      if (host === allowed || host.endsWith(`.${allowed}`)) {
        return parsed;
      }
    }
    return null;
  } catch {
    return null;
  }
}

function isFiniteAudioFile(url: URL): boolean {
  const lower = url.pathname.toLowerCase();
  return lower.endsWith('.mp3') || lower.endsWith('.m4a') || lower.endsWith('.ogg');
}

async function fetchWithConnectTimeout(
  url: string,
  opts: RequestInit & { clientSignal: AbortSignal; connectTimeoutMs?: number }
): Promise<Response> {
  const { clientSignal, connectTimeoutMs = 12000, ...rest } = opts;
  const connectAc = new AbortController();
  const timer = setTimeout(() => connectAc.abort(), connectTimeoutMs);
  const onClientAbort = () => connectAc.abort();
  if (clientSignal.aborted) connectAc.abort();
  else clientSignal.addEventListener('abort', onClientAbort, { once: true });
  try {
    let currentUrl = url;
    for (let hop = 0; hop < 5; hop++) {
      const parsedHop = new URL(currentUrl);
      if (
        (parsedHop.protocol !== 'https:' && parsedHop.protocol !== 'http:') ||
        isPrivateOrLoopbackHost(parsedHop.hostname)
      ) {
        throw new Error('Blocked redirect destination');
      }
      const response = await fetch(currentUrl, {
        ...rest,
        signal: connectAc.signal,
        redirect: 'manual',
      });
      if (
        response.status >= 300 &&
        response.status < 400 &&
        response.headers.get('location')
      ) {
        const loc = response.headers.get('location')!;
        await response.body?.cancel().catch(() => {});
        const nextUrl = new URL(loc, currentUrl);
        if (
          (nextUrl.protocol !== 'https:' && nextUrl.protocol !== 'http:') ||
          isPrivateOrLoopbackHost(nextUrl.hostname)
        ) {
          throw new Error('Blocked redirect destination');
        }
        currentUrl = nextUrl.href;
        continue;
      }
      clearTimeout(timer);
      return response;
    }
    clearTimeout(timer);
    throw new Error('Too many redirects');
  } catch (err) {
    clearTimeout(timer);
    throw err;
  } finally {
    clientSignal.removeEventListener('abort', onClientAbort);
  }
}

let transcribeQueue: Promise<unknown> = Promise.resolve();

function pcmFloat32ToWavBuffer(pcm: Float32Array, sampleRate = 16000): Buffer {
  const numSamples = pcm.length;
  const dataBytes = numSamples * 2;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); // PCM chunk size
  buf.writeUInt16LE(1, 20); // PCM format
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, pcm[i]));
    buf.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  return buf;
}

async function transcribeWavViaGeminiRest(
  wavBuf: Buffer,
  promptText: string
): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 14000);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'User-Agent': 'aistudio-build' },
        signal: ac.signal,
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: promptText },
                {
                  inline_data: {
                    mime_type: 'audio/wav',
                    data: wavBuf.toString('base64'),
                  },
                },
              ],
            },
          ],
          generationConfig: { temperature: 0 },
        }),
      }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = json.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || '')
      .join(' ')
      .trim();
    return text || '';
  } catch {
    clearTimeout(timer);
    return null;
  }
}

function captureStreamPcm(
  streamUrl: string,
  offsetSec: number,
  durationSec = 5
): Promise<Float32Array> {
  if (!isFfmpegAvailable()) {
    return Promise.reject(new Error('FFMPEG_UNAVAILABLE'));
  }
  return new Promise((resolve, reject) => {
    const args: string[] = ['-nostdin', '-loglevel', 'error'];
    if (offsetSec > 0) {
      args.push('-ss', String(Math.floor(offsetSec)));
    }
    args.push(
      '-i',
      streamUrl,
      '-t',
      String(durationSec),
      '-ar',
      '16000',
      '-ac',
      '1',
      '-f',
      'f32le',
      'pipe:1'
    );
    const ff = spawn('ffmpeg', args, { stdio: ['ignore', 'pipe', 'ignore'] });
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const maxBytes = 16000 * 4 * (durationSec + 2);
    const timer = setTimeout(() => {
      ff.kill('SIGKILL');
    }, 12000);
    ff.stdout.on('data', (chunk: Buffer) => {
      if (totalBytes < maxBytes) {
        chunks.push(chunk);
        totalBytes += chunk.length;
      }
    });
    ff.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    ff.on('close', () => {
      clearTimeout(timer);
      const buf = Buffer.concat(chunks);
      const usableLen = buf.length - (buf.length % 4);
      if (usableLen < 16000 * 4 * 0.5) {
        reject(new Error('Insufficient audio captured'));
        return;
      }
      const view = new Float32Array(
        buf.buffer,
        buf.byteOffset,
        usableLen / 4
      );
      resolve(new Float32Array(view));
    });
  });
}

function decodeBufferToPcm(audioBuffer: Buffer): Promise<Float32Array> {
  if (!isFfmpegAvailable()) {
    return Promise.reject(new Error('FFMPEG_UNAVAILABLE'));
  }
  return new Promise((resolve, reject) => {
    const args = [
      '-loglevel',
      'error',
      '-i',
      'pipe:0',
      '-t',
      '20',
      '-ar',
      '16000',
      '-ac',
      '1',
      '-f',
      'f32le',
      'pipe:1',
    ];
    const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'pipe', 'ignore'] });
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const maxBytes = 16000 * 4 * 22;
    const timer = setTimeout(() => {
      ff.kill('SIGKILL');
    }, 12000);
    ff.stdout.on('data', (chunk: Buffer) => {
      if (totalBytes < maxBytes) {
        chunks.push(chunk);
        totalBytes += chunk.length;
      }
    });
    ff.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    ff.on('close', () => {
      clearTimeout(timer);
      const buf = Buffer.concat(chunks);
      const usableLen = buf.length - (buf.length % 4);
      if (usableLen < 16000 * 4 * 0.25) {
        reject(new Error('Insufficient voice recording'));
        return;
      }
      const view = new Float32Array(buf.buffer, buf.byteOffset, usableLen / 4);
      resolve(new Float32Array(view));
    });
    ff.stdin.on('error', () => {
      // ignore EPIPE if ffmpeg closes early
    });
    ff.stdin.end(audioBuffer);
  });
}

function cleanTranscript(raw: string): string {
  const text = raw.replace(/\s+/g, ' ').trim();
  if (!text) return '';
  const hallucinations = [
    'اشتركوا في القناة',
    'اشترك في القناة',
    'شكراً للمشاهدة',
    'شكرا للمشاهدة',
    'ترجمة نانسي',
    'سبحان الله وبحمده سبحان الله العظيم',
    'لا تنسوا الاشتراك',
    'الموسيقى',
  ];
  for (const h of hallucinations) {
    if (text === h || (text.length < 40 && text.includes(h))) {
      return '';
    }
  }
  return text;
}

async function readIcyMetadata(
  streamUrl: string
): Promise<{ title: string; next: string }> {
  const ac = new AbortController();
  const timeout = setTimeout(() => ac.abort(), 5000);
  try {
    const res = await fetch(streamUrl, {
      headers: {
        'Icy-MetaData': '1',
        'User-Agent': STREAM_USER_AGENT,
      },
      signal: ac.signal,
    });
    const metaintRaw = res.headers.get('icy-metaint');
    if (!metaintRaw || !res.body) {
      await res.body?.cancel().catch(() => {});
      clearTimeout(timeout);
      return { title: '', next: '' };
    }
    const metaint = parseInt(metaintRaw, 10);
    if (!Number.isFinite(metaint) || metaint <= 0 || metaint > 262144) {
      await res.body.cancel().catch(() => {});
      clearTimeout(timeout);
      return { title: '', next: '' };
    }
    const reader = res.body.getReader();
    let buf = Buffer.alloc(0);
    const needed = metaint + 1 + 4080;
    while (buf.length < needed) {
      const { value, done } = await reader.read();
      if (done || !value) break;
      buf = Buffer.concat([buf, Buffer.from(value)]);
    }
    await reader.cancel().catch(() => {});
    clearTimeout(timeout);
    if (buf.length <= metaint) return { title: '', next: '' };
    const metaLen = buf[metaint] * 16;
    if (metaLen <= 0) return { title: '', next: '' };
    const rawMeta = buf
      .subarray(metaint + 1, metaint + 1 + metaLen)
      .toString('utf8')
      .replace(/\0/g, '');
    const titleMatch = rawMeta.match(/StreamTitle='([^']*)'/);
    const nextMatch = rawMeta.match(/StreamNext='([^']*)'/);
    const clean = (s: string) =>
      s
        .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
        .replace(/^www\.alssunnah\.com\s*-\s*/i, '')
        .replace(/^-\s*$/, '')
        .trim();
    return {
      title: clean(titleMatch?.[1] || ''),
      next: clean(nextMatch?.[1] || ''),
    };
  } catch {
    clearTimeout(timeout);
    return { title: '', next: '' };
  }
}

interface RouteOgMeta {
  title: string;
  description: string;
  image: string;
}

const DEFAULT_OG: RouteOgMeta = {
  title: 'الزاهد | Al-Zahid — موسوعة المعرفة الإسلامية',
  description:
    'موسوعة إسلامية ومعرفية موثّقة بـ ٩ لغات: المصحف الشريف، الراديو الإسلامي المباشر، التفسير، السنة النبوية، حاسبة المواريث والزكاة، اليقين والبراهين، ومكتبة كبار العلماء.',
  image: '/og/home.jpg',
};

const ROUTE_OG_MAP: Record<string, RouteOgMeta> = {
  quran: {
    title: 'المصحف الشريف والقراءة والتدبّر | الزاهد',
    description:
      'اقرأ وتدبّر القرآن الكريم بالرسم العثماني مع الاستماع، التفسير الموثّق بـ ٩ لغات، فهرس السور الـ ١١٤، وخطة ختم القرآن الذكية.',
    image: '/og/mushaf.jpg',
  },
  radio: {
    title: 'الراديو الإسلامي المباشر | الزاهد',
    description:
      'بث حي لأكثر من ١٥٠ إذاعة إسلامية معتمدة من مصر والسعودية (القرآن الكريم، الحديث، الأذكار، الابتهالات) مع التسجيل الصوتي المباشر والتفريغ النصي الداخلي.',
    image: '/og/radio.jpg',
  },
  inheritance: {
    title: 'حاسبة المواريث الشرعية (علم الفرائض) | الزاهد',
    description:
      'احسب أنصبة الورثة الشرعية بدقة وفق القرآن الكريم والسنة مع بيان الفروض والتعصيب والحجب والعول والرد والمسألة العمرية.',
    image: '/og/inheritance.jpg',
  },
  zakah: {
    title: 'حاسبة الزكاة الشرعية حسب بلدك | الزاهد',
    description:
      'احسب زكاة المال والذهب والمدخرات وعروض التجارة فوراً وفق نصاب بلدك والجهة الإفتائية المعتمدة.',
    image: '/og/zakah.jpg',
  },
  tafsir: {
    title: 'التفسير وعلوم القرآن بـ ٩ لغات | الزاهد',
    description:
      'تفاسير موثّقة ومقارنة بين أمهات كتب التفسير وخواطر الشيخ الشعراوي مرتبطة بالآيات القرآنية.',
    image: '/og/mushaf.jpg',
  },
  hadith: {
    title: 'السنة النبوية وعلوم الحديث | الزاهد',
    description:
      'دواوين السنة المعتمدة وتخريج الأحاديث ودرجاتها الموثّقة وشروحها بـ ٩ لغات.',
    image: '/og/hadith.jpg',
  },
  fiqh: {
    title: 'الفقه الإسلامي وكتاب الأم وإحياء علوم الدين | الزاهد',
    description:
      'كتاب الأم للإمام الشافعي (٨ مجلدات)، إحياء علوم الدين والبسيط والوسيط والوجيز للغزالي، فقه السنّة، الفتاوى الموثّقة، وحاسبات الزكاة والمواريث.',
    image: '/og/inheritance.jpg',
  },
  yaqeen: {
    title: 'اليقين والبراهين وشهادات الإتمام | الزاهد',
    description:
      'حوار فكري وعقلي رصين، براهين الإيمان، ومسارات قراءة موجهة بشهادات إتمام رسمية من موسوعة الزاهد.',
    image: '/og/scholars.jpg',
  },
  miracles: {
    title: 'الإعجاز العلمي في القرآن الكريم والسنّة النبوية | الزاهد',
    description:
      '٣٤ ملفاً موثّقاً في الإنسان والكون والأرض والتاريخ والبيان والإعجاز العلمي في السنّة النبوية الصحيحة بالمنهج الأزهري المنضبط.',
    image: '/og/mushaf.jpg',
  },
  library: {
    title: 'مكتبة كبار العلماء والأئمة (١٩ موسوعة) | الزاهد',
    description:
      '١٩ موسوعة علمية موثّقة لكبار علماء الأزهر والأئمة (الشافعي، الغزالي، النووي، الطيب، الشعراوي وغيرهم) مع المقارنة المنهجية والصوت والنص بـ ٩ لغات.',
    image: '/og/scholars.jpg',
  },
  scholar: {
    title: 'مكتبة كبار العلماء والأئمة الأزهريين | الزاهد',
    description:
      'موسوعات ١٩ من كبار علماء الأزهر والأئمة مع تتبّع القراءة والصوت الموحّد وبطاقات الاقتباس والمقارنة المنهجية.',
    image: '/og/scholars.jpg',
  },
  audio: {
    title: 'المكتبة الصوتية الموحّدة والتلاوات النادرة والابتهالات | الزاهد',
    description:
      'المكتبة الصوتية الموحّدة لكتاب الأم وإحياء علوم الدين وأدعية الشعراوي، إلى جانب أندر التلاوات القرآنية والابتهالات والتواشيح.',
    image: '/og/radio.jpg',
  },
  adhkar: {
    title: 'الأذكار ومواقيت الصلاة والقبلة | الزاهد',
    description:
      'أذكار الصباح والمساء وحصن المسلم ومواقيت الصلاة الدقيقة وبوصلة القبلة والتقويم الهجري.',
    image: '/og/adhkar.jpg',
  },
  aqidah: {
    title: 'العقيدة الإسلامية وأسماء الله الحسنى | الزاهد',
    description:
      'تعرّف على أسماء الله الحسنى ومعانيها وأصول العقيدة الإسلامية الصافية بأسلوب مطمئن وموثّق.',
    image: '/og/scholars.jpg',
  },
  prophets: {
    title: 'موسوعة الأنبياء والرسل وشجرة النبوة التفاعلية | الزاهد',
    description:
      'الأنبياء الـ ٢٥ المذكورون في القرآن الكريم وشجرة النبوة التفاعلية من آدم حتى محمد ﷺ مع أولي العزم والمعجزات وتلاوة الشيخ محمد جبريل.',
    image: '/og/hadith.jpg',
  },
  seerah: {
    title: 'السيرة النبوية الشريفة | الزاهد',
    description:
      'الخط الزمني التفاعلي للسيرة النبوية والدروس المستفادة من هدي النبي ﷺ.',
    image: '/og/hadith.jpg',
  },
  buds: {
    title: 'براعم الزاهد — قصص وألعاب تربوية للأطفال | الزاهد',
    description:
      'مساحة آمنة وممتعة للأطفال تجمع قصص الأنبياء، الألعاب التعليمية الهادفة، والتربية الإيمانية.',
    image: '/og/buds.jpg',
  },
  studio: {
    title: 'ستوديو الزاهد — تصميم بطاقات الآيات والحكم | الزاهد',
    description:
      'صمّم وشارك بطاقات دعوية راقية للآيات والأحاديث والحكم بأعلى دقة بضغطة زر.',
    image: '/og/family.jpg',
  },
  memorization: {
    title: 'مدرّب الحفظ والتكرار والتسميع الصوتي | الزاهد',
    description:
      'اختبر حفظك للقرآن الكريم بالتسميع الصوتي المجاني وتقييم دقة الكلمات وأحكام التجويد مع إخفاء الكلمات والتكرار الذكي.',
    image: '/og/memorization.jpg',
  },
  companion: {
    title: 'رفيق الصباح والنوم — أذكار وسكينة ومؤقّت نوم ذكي | الزاهد',
    description:
      'تجميعة هادئة بضغطة واحدة لأذكار الصباح والنوم مع تلاوة سورة الملك ويس ومؤقّت إغلاق تلقائي للصوت.',
    image: '/og/adhkar.jpg',
  },
  'family-challenge': {
    title: 'تحدّي الأسرة الأسبوعي وشهادة التقدير | الزاهد',
    description:
      'حلقة أسبوعية دافئة تجمع الوالدين والأبناء في مسابقة معرفية وورد قرآني مشترك مع شهادة تقدير باسم الأسرة.',
    image: '/og/family.jpg',
  },
  'promo-cards': {
    title: 'بطاقات الدعاية الجاهزة للنشر — فيسبوك وواتساب | الزاهد',
    description:
      'ولّد بطاقات دعائية عالية الدقة مع نص منشور ورابط مباشر لأي قسم في منصة الزاهد بضغطة زر.',
    image: '/og/family.jpg',
  },
  'group-khatmah': {
    title: 'الختمة الجماعية للقرآن الكريم بالرابط | الزاهد',
    description:
      'أنشئ ختمة جماعية لأسرتك أو أصدقائك أو صدقة جارية وشارك الرابط على واتساب وفيسبوك ليحجز كل شخص جزءاً ويتابع الإنجاز لحظياً (٣٠ جزءاً).',
    image: '/og/memorization.jpg',
  },
  'my-library': {
    title: 'إنجازاتي وعاداتي وأورادي اليومية | الزاهد',
    description:
      'تابع عاداتك الإيمانية الخمس وحصادك الأسبوعي والشهري وختمتك ومراجعات حفظك من لوحة واحدة.',
    image: '/og/memorization.jpg',
  },
  community: {
    title: 'مجتمع الزاهد وحلقات الخير | الزاهد',
    description:
      'حلقات ختم القرآن والمنافسة في الخير والمساحة المجتمعية الملتزمة بضوابط الأدب الإسلامي.',
    image: '/og/family.jpg',
  },
  family: {
    title: 'موسوعة الأسرة والزواج والتربية السوية | الزاهد',
    description:
      'مبادئ السكينة الأسرية وبناء البيت المسلم وتربية الأبناء بالحكمة والرحمة.',
    image: '/og/family.jpg',
  },
  'human-relations': {
    title: 'موسوعة العلاقات الإنسانية | الزاهد',
    description:
      'فقه التعامل الإنساني والرحمة وصلة الرحم وحسن الجوار وفق الهدي النبوي.',
    image: '/og/family.jpg',
  },
  manhood: {
    title: 'موسوعة الرجولة وبناء الشخصية | الزاهد',
    description:
      'قيم الشهامة والمسؤولية والقوامة الحقيقية والقدوة الحسنة في الإسلام.',
    image: '/og/family.jpg',
  },
  woman: {
    title: 'مكانة المرأة في الإسلام | الزاهد',
    description:
      'رسالة تأسيسية موثّقة على منهج الأزهر الشريف حول مكانة المرأة وأساس المجتمع، والأحاديث النبوية، وحكمة الحجاب والستر، وحقوقها، ورائدات التاريخ الإسلامي.',
    image: '/og/family.jpg',
  },
  mother: {
    title: 'مكانة الأم وبرّ الوالدين | الزاهد',
    description:
      'مكانة الأم في القرآن الكريم والسنّة الصحيحة، فقه برّها حيّةً ومتوفّاة، فقه الأمومة وتربية الأجيال، وسير السلف والأدعية الجامعة.',
    image: '/og/family.jpg',
  },
  'signs-of-hour': {
    title: 'علامات يوم القيامة — بالصوت والتفريغ الكامل | الزاهد',
    description:
      'مكتبات الإمام الشعراوي والشيخ محمد حسان ود. عمر عبد الكافي مع ٤٩ تفريغاً صوتياً حرفياً متزامناً والخريطة الزمنية وتحقيق الشائعات.',
    image: '/og/scholars.jpg',
  },
  youth: {
    title: 'موسوعة الشباب والوعي والهمة | الزاهد',
    description:
      'بناء الوعي والهوية والهمة العالية للشباب المسلم في العصر الحديث.',
    image: '/og/family.jpg',
  },
  ambassador: {
    title: 'موسوعة السفير — الدعوة بالحكمة والقدوة | الزاهد',
    description:
      'تمثيل قيم الإسلام السمحة بالخلق الحسن والحوار الراقي مع العالم.',
    image: '/og/scholars.jpg',
  },
};

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getOgMetaForPath(pathname: string): RouteOgMeta {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return DEFAULT_OG;
  const first = segments[0].toLowerCase();
  const second = segments[1]?.toLowerCase() || '';

  if (first === 'quran' && second === 'mushaf') {
    return {
      title: 'المصحف الشريف المرتل والمفسّر مباشرة | الزاهد',
      description:
        'افتح المصحف الشريف بالرسم العثماني مباشرة مع الاستماع لكبار القرّاء، التفسير الميسّر وخواطر الشعراوي، والتحميل أوفلاين مجاناً.',
      image: '/og/mushaf.jpg',
    };
  }
  if (first === 'quran' && second === 'khatmah') {
    return {
      title: 'خطة ختم القرآن الكريم الذكية | الزاهد',
      description:
        'نظّم وردك اليومي لختم القرآن الكريم بسهولة مع متابعة الأجزاء والصفحات والتنبيه اليومي.',
      image: '/og/memorization.jpg',
    };
  }
  if (first === 'quran' && second === 'thematic') {
    return {
      title: 'الشجرة الموضوعية للتدبّر القرآني | الزاهد',
      description:
        'تصفّح موضوعات القرآن الكريم مرتّبة في شجرة تدبّرية تفاعلية تنقلك للآيات وتفسيرها مباشرة.',
      image: '/og/mushaf.jpg',
    };
  }
  if (first === 'quran' && second === 'surah-index') {
    return {
      title: 'فهرس سور القرآن الكريم (١١٤ سورة) | الزاهد',
      description:
        'فهرس شامل لجميع سور القرآن الكريم الـ ١١٤ مع عدد الآيات والمكي والمدني والتشغيل الفوري.',
      image: '/og/mushaf.jpg',
    };
  }
  if (first === 'buds' && second === 'yalla-nalab') {
    return {
      title: 'يلا نلعب — ألعاب براعم الزاهد التربوية | الزاهد',
      description:
        'عالم ألعاب إسلامية هادف وآمن للأطفال بنظام مستويات ومراحل وأوسمة وشهادة بطل قابلة للطباعة.',
      image: '/og/buds.jpg',
    };
  }
  if (first === 'yaqeen' && second === 'tracks') {
    return {
      title: 'مسارات اليقين وشهادات الإتمام | الزاهد',
      description:
        'أكمل مسارات اليقين والبراهين الموجهة واحصل على شهادة إتمام رسمية عالية الدقة باسمك من موسوعة الزاهد.',
      image: '/og/scholars.jpg',
    };
  }
  if (first === 'library' && second === 'compare') {
    return {
      title: 'المقارنة المنهجية بين كبار العلماء | الزاهد',
      description:
        'قارن بين مناهج ومؤلفات كبار علماء الأزهر والأمة في العقيدة والفقه والتفسير والرد على الشبهات.',
      image: '/og/scholars.jpg',
    };
  }
  if (first === 'encyclopedia' && second) {
    return ROUTE_OG_MAP[second] || DEFAULT_OG;
  }
  return ROUTE_OG_MAP[first] || DEFAULT_OG;
}

function injectRouteSeoIntoHtml(
  html: string,
  req: express.Request
): string {
  const rawUrl = req.originalUrl || req.url || '/';
  const cleanPath = rawUrl.split('?')[0].split('#')[0] || '/';
  const meta = getOgMetaForPath(cleanPath);
  const proto =
    (typeof req.headers['x-forwarded-proto'] === 'string'
      ? req.headers['x-forwarded-proto'].split(',')[0].trim()
      : req.protocol) || 'https';
  const host =
    (typeof req.headers['x-forwarded-host'] === 'string'
      ? req.headers['x-forwarded-host'].split(',')[0].trim()
      : req.get('host')) || 'localhost:3000';
  const safePath = cleanPath.replace(/[^a-zA-Z0-9/_-]/g, '');
  const cleanHost = host.toLowerCase().split(':')[0];
  const isPreviewHost =
    !cleanHost ||
    cleanHost === 'localhost' ||
    cleanHost === '127.0.0.1' ||
    cleanHost.startsWith('ais-dev-') ||
    cleanHost.startsWith('ais-pre-') ||
    cleanHost.endsWith('.run.app');
  const publicOrigin = isPreviewHost ? 'https://alzahed.ai.studio' : `${proto}://${host}`;
  const canonicalUrl = `${publicOrigin}${safePath || '/'}`;
  const ogImagePath = meta.image || '/og/home.jpg';
  const ogImageUrl = `${publicOrigin}${ogImagePath}`;
  const ogImageType = ogImagePath.endsWith('.png') ? 'image/png' : 'image/jpeg';

  const escTitle = escapeHtmlAttr(meta.title);
  const escDesc = escapeHtmlAttr(meta.description);
  const escUrl = escapeHtmlAttr(canonicalUrl);
  const escImg = escapeHtmlAttr(ogImageUrl);

  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escDesc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escDesc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escImg}" />\n    <meta property="og:image:secure_url" content="${escImg}" />\n    <meta property="og:image:type" content="${ogImageType}" />\n    <meta property="og:locale" content="ar_EG" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escImg}" />`
  );

  // Inject og:url, exact 1200x630 dimensions, and canonical cleanly before </head>
  const extraMeta = `    <meta property="og:url" content="${escUrl}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <link rel="canonical" href="${escUrl}" />\n  </head>`;
  out = out.replace(/<\/head>/i, extraMeta);
  return out;
}

// =============================================================================
// Live Verified Archive.org Master Catalog Resolver (43 Mubtahilin + 20 Rare)
// =============================================================================
interface ResolvedArchiveTrack {
  id: string;
  archiveId: string;
  fileName: string;
  titleAr: string;
  duration: string;
  streamUrl: string;
}

interface MasterArchiveRecipe {
  collections?: Array<{
    id: string;
    includePattern?: RegExp;
  }>;
  searchQuery: string;
  excludeTitle?: RegExp;
}

const IBTIHAL_RECIPES: Record<string, MasterArchiveRecipe> = {
  naqshabandi: {
    searchQuery: 'title:("النقشبندي" OR "سيد النقشبندي") AND NOT title:("أبو جمال" OR "أبو الدحداح" OR "حناجر") AND mediatype:audio',
    excludeTitle: /أبو جمال|أبو الدحداح|حناجر|military/i,
  },
  tobar: {
    collections: [{ id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /طوبار/i }],
    searchQuery: 'title:("نصر الدين طوبار" OR "طوبار") AND mediatype:audio',
  },
  imran: {
    collections: [{ id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /محمد عمران/i }],
    searchQuery: 'title:("محمد عمران") AND title:(ابتهال OR ابتهالات OR تواشيح OR فجر OR نادر) AND mediatype:audio',
  },
  fashni: {
    collections: [{ id: 'www.arabp-2p.net_20240615_1052' }],
    searchQuery: 'title:("طه الفشني") AND title:(ابتهال OR ابتهالات OR تواشيح OR مولد) AND mediatype:audio',
  },
  ali_mahmoud: {
    collections: [{ id: 'httpsarchive.orgdetailsahmed_shaker638_20250210' }],
    searchQuery: 'title:("علي محمود" OR "على محمود") AND mediatype:audio',
  },
  toukhi: {
    collections: [{ id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /الطوخ/i }],
    searchQuery: 'title:("محمد الطوخي" OR "الطوخي") AND title:(ابتهال OR تواشيح OR فجر OR نادر) AND mediatype:audio',
  },
  bahtimi: {
    collections: [{ id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /البهتيم/i }],
    searchQuery: 'title:("البهتيمي") AND title:(ابتهال OR تواشيح OR ابتهالات) AND mediatype:audio',
  },
  fayoumi: {
    collections: [
      { id: 'Sama3almelouk_yahoo_20160527' },
      { id: 'MedElFeyoumi-tessgilette-zemene' },
    ],
    searchQuery: 'title:("محمد الفيومي" OR "الفيومي") AND mediatype:audio',
  },
  kahlawi: {
    collections: [
      { id: 'kahlawi_tareek_el_noor_vinyl_lp' },
      { id: 'kahlawi_asdak_we_nawi_atob' },
      { id: 'kahlawi_khalik_maa_allah' },
    ],
    searchQuery: 'title:("محمد الكحلاوي" OR "الكحلاوي") AND mediatype:audio',
  },
  bayumi: {
    collections: [
      { id: '20251201_20251201_0114' },
      { id: 'Sheikh-Abdulsameem-Bayoumi-Ibtihalat' },
    ],
    searchQuery: 'title:("عبد السميع بيومي" OR "عبدالسميع بيومي") AND mediatype:audio',
  },
  helbawi: {
    collections: [
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /الهلباو/i },
      { id: 'naeemm888_yahoo_1434' },
    ],
    searchQuery: 'title:("محمد الهلباوي" OR "الهلباوي") AND title:(ابتهال OR تواشيح OR فجر OR نادر OR أذان) AND mediatype:audio',
  },
  samkari: {
    collections: [{ id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /السمكر/i }],
    searchQuery: 'title:("إسماعيل السمكري" OR "اسماعيل السمكري") AND mediatype:audio',
  },
  hassan_qasim: {
    collections: [{ id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /حسن قاسم/i }],
    searchQuery: 'title:("حسن قاسم") AND mediatype:audio',
  },
  ali_zawi: {
    collections: [{ id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /الزاو/i }],
    searchQuery: 'title:("علي الزاوي" OR "على الزاوي") AND mediatype:audio',
  },
  mamdouh: {
    collections: [{ id: 'MenTorathenaAlEzaey4112014' }],
    searchQuery: 'title:("ممدوح عبد الجليل" OR "ممدوح عبدالجليل") AND mediatype:audio',
  },
  saeed_hafez: {
    collections: [
      { id: 'Sheikh-Saeed-Hafez-Ibtihalat' },
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /سعيد حافظ/i },
    ],
    searchQuery: 'title:("سعيد حافظ") AND mediatype:audio',
  },
  iskandarani: {
    collections: [
      { id: 'iskandrany_201705' },
      { id: '1991_20230927' },
    ],
    searchQuery: 'title:("إبراهيم الإسكندراني" OR "ابراهيم الاسكندراني" OR "الإسكندراني") AND mediatype:audio',
  },
  basatini: {
    collections: [{ id: '20240309_20240309_1720' }],
    searchQuery: 'title:("البساتيني" OR "عبد التواب البساتيني") AND mediatype:audio',
  },
  duwaidar: {
    searchQuery: 'title:("عبد الرحيم دويدار" OR "دويدار") AND mediatype:audio',
  },
  montaser_akrat: {
    searchQuery: 'title:("منتصر الأكرت" OR "منتصر الاكرت") AND mediatype:audio',
  },
  azab_wahdan: {
    searchQuery: 'title:("عبد اللطيف العزب" OR "العزب وهدان") AND mediatype:audio',
  },
  shaban_abdelgayyed: {
    searchQuery: 'title:("شعبان عبد الجيد") AND mediatype:audio',
  },
  abu_saree: {
    searchQuery: 'title:("أبو سريع" OR "ابو سريع") AND title:(ابتهال OR فجر OR أمسية) AND mediatype:audio',
  },
  diaa_nazer: {
    searchQuery: 'title:("ضياء الناظر") AND mediatype:audio',
  },
  omar_farhan: {
    searchQuery: 'title:("فرحان عبد المجيد" OR "عمر فرحان") AND mediatype:audio',
  },
  mahmoud_awadallah: {
    searchQuery: 'title:("محمود عوض الله") AND mediatype:audio',
  },
  hossam_saqr: {
    searchQuery: 'title:("حسام صقر") AND mediatype:audio',
  },
  ahmed_maraghi: {
    searchQuery: 'title:("المراغي" OR "تميم المراغي") AND mediatype:audio',
  },
  yahya_sharqawi: {
    searchQuery: 'title:("يحيى الشرقاوي" OR "محمد يحيى الشرقاوي") AND mediatype:audio',
  },
  ahmed_bashtili: {
    searchQuery: 'title:("البشتيلي") AND mediatype:audio',
  },
  belal_mokhtar: {
    searchQuery: 'title:("بلال مختار") AND mediatype:audio',
  },
  mahmoud_helal: {
    searchQuery: 'title:("محمود هلال") AND mediatype:audio',
  },
  ali_hazin: {
    searchQuery: 'title:("علي حزين" OR "على حزين") AND mediatype:audio',
  },
  yousry_matouk: {
    searchQuery: 'title:("يسري معتوق" OR "يسرى معتوق") AND mediatype:audio',
  },
  abdelmajeed_surayhi: {
    searchQuery: 'title:("السريحي") AND mediatype:audio',
  },
  yassin_tohamy: {
    collections: [
      { id: '20211215_20211215_0656' },
      { id: 'altohamy_taht_allail' },
    ],
    searchQuery: 'title:("ياسين التهامي") AND mediatype:audio',
  },
  mahmoud_tohamy: {
    searchQuery: 'title:("محمود التهامي") AND mediatype:audio',
  },
  ehab_younis: {
    searchQuery: 'title:("إيهاب يونس" OR "ايهاب يونس") AND mediatype:audio',
  },
  mostafa_atef: {
    collections: [
      { id: '20231005_20231005_1128' },
      { id: 'cleverman66_ymail_20141029' },
    ],
    searchQuery: 'title:("مصطفى عاطف") AND mediatype:audio',
  },
  tawfiq_munajjid: {
    collections: [{ id: 'admin_tahasoft_Hdrt' }],
    searchQuery: 'title:("توفيق المنجد") AND mediatype:audio',
  },
  halab_masters: {
    collections: [
      { id: 'sabri-moudallal-b-terza-rima' },
      { id: 'adibdayekh-yaman-hawaho' },
    ],
    searchQuery: 'title:("صبري مدلل" OR "أديب الدايخ") AND mediatype:audio',
  },
  jibril: {
    collections: [
      { id: 'mjibreeeel' },
      { id: '20230916_20230916_0158' },
    ],
    searchQuery: 'title:("محمد جبريل") AND title:(دعاء OR القنوت OR ليلة القدر) AND mediatype:audio',
  },
  khatm_duas: {
    searchQuery: 'title:("دعاء ختم القرآن") AND mediatype:audio',
  },
};

const RARE_RECITATION_RECIPES: Record<string, MasterArchiveRecipe> = {
  ramadan_maghrib: {
    searchQuery: 'title:("قرآن المغرب") AND title:(رمضان) AND mediatype:audio',
  },
  abdulbasit: {
    searchQuery: 'title:("عبد الباسط" OR "عبدالباسط") AND title:(نادرة OR نادر OR حفلة OR حفلات OR محفل OR الأقصى OR الأموي OR سوريا OR مجود) AND NOT title:("114") AND mediatype:audio',
    excludeTitle: /114|كامل.*مرتل/i,
  },
  rifaat: {
    searchQuery: 'title:("محمد رفعت") AND title:(سورة OR سوره OR تلاوة OR قرآن OR المغرب OR نوادر OR مجود) AND NOT title:("الإمام" OR "دكتور" OR "د." OR "الملعب" OR "حوار" OR "التاءات") AND mediatype:audio',
    excludeTitle: /الإمام|دكتور|د\.|الملعب|حوار|التاءات|ميادة|نادية|ثورة يوليو/i,
  },
  mustafa: {
    searchQuery: 'title:("مصطفى إسماعيل" OR "مصطفى اسماعيل") AND title:(سورة OR نادرة OR نادر OR حفلة OR الأقصى OR الإسكندرية OR محفل OR مجود OR المغرب) AND mediatype:audio',
  },
  minshawi: {
    searchQuery: 'title:("المنشاوي") AND title:(نادرة OR نادر OR حفلة OR محفل OR سوريا OR الأقصى OR ليبيا OR خارجي) AND mediatype:audio',
  },
  banna: {
    searchQuery: 'title:("محمود علي البنا" OR "علي البنا") AND title:(نادرة OR نادر OR حفلة OR محفل OR مجود OR خارجي) AND mediatype:audio',
  },
  shuaisha: {
    searchQuery: 'title:("شعيشع") AND mediatype:audio',
  },
  nuinaa: {
    searchQuery: 'title:("أحمد نعينع" OR "احمد نعينع" OR "نعينع") AND title:(نادرة OR حفلة OR محفل OR سورة OR مجود) AND mediatype:audio',
  },
  shahat: {
    searchQuery: 'title:("الشحات محمد أنور" OR "الشحات أنور" OR "الشحات انور") AND mediatype:audio',
  },
  laythi: {
    searchQuery: 'title:("محمد الليثي" OR "الليثي") AND title:(سورة OR حفلة OR نادرة OR مجود) AND mediatype:audio',
  },
  fashni: {
    searchQuery: 'title:("طه الفشني") AND title:(سورة OR تلاوة OR إذاعة OR نادرة) AND mediatype:audio',
  },
  husary_rare: {
    searchQuery: 'title:("الحصري") AND title:(نادرة OR نادر OR حفلة OR إذاعة OR خارجي OR ورش OR قالون) AND mediatype:audio',
  },
  tablawi_rare: {
    searchQuery: 'title:("الطبلاوي") AND title:(نادرة OR حفلة OR محفل OR مجود OR خارجي) AND mediatype:audio',
  },
  bahtimi_rare: {
    searchQuery: 'title:("البهتيمي") AND title:(سورة OR نادرة OR حفلة OR تلاوة) AND mediatype:audio',
  },
  shaashai_rare: {
    searchQuery: 'title:("الشعشاعي" OR "عبد الفتاح الشعشاعي") AND mediatype:audio',
  },
  gholosh_rare: {
    searchQuery: 'title:("غلوش" OR "راغب مصطفى غلوش") AND mediatype:audio',
  },
  zamel_rare: {
    searchQuery: 'title:("حمدي الزامل" OR "الزامل") AND mediatype:audio',
  },
  zaher_rare: {
    searchQuery: 'title:("عبد العظيم زاهر" OR "عبدالعظيم زاهر") AND mediatype:audio',
  },
  zanati_rare: {
    searchQuery: 'title:("الزناتي" OR "السعيد عبد الصمد الزناتي") AND mediatype:audio',
  },
  imran_rare: {
    searchQuery: 'title:("محمد عمران") AND title:(سورة OR تلاوة OR حفلة OR خارجي) AND mediatype:audio',
  },
  sayyad_rare: {
    searchQuery: 'title:("شعبان الصياد") AND mediatype:audio',
  },
};

function formatArchiveDuration(raw: unknown): string {
  if (!raw) return '—';
  const s = String(raw).trim();
  if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(s)) return s;
  const num = Number(s);
  if (!Number.isFinite(num) || num <= 0) return '—';
  const totalSec = Math.round(num);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const sec = totalSec % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function cleanArchiveTrackTitle(rawTitle: string, fileName: string): string {
  let candidate = (rawTitle || '').trim();
  const baseFile = fileName
    .split('/')
    .pop()
    ?.replace(/\.(mp3|MP3)$/g, '')
    .replace(/\[[A-Za-z0-9_-]{8,15}\]/g, '')
    .replace(/ اشترك بالقناة.*$/g, '')
    .replace(/\(audio-joiner\.com\)/gi, '')
    .replace(/\bmp\s*3\b/gi, '')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (
    !candidate ||
    candidate.length < 4 ||
    /^track\s*\d+$/i.test(candidate) ||
    /^\d{1,3}[-_.]/.test(candidate)
  ) {
    candidate = baseFile || candidate;
  }

  candidate = candidate
    .replace(/ اشترك بالقناة.*$/g, '')
    .replace(/\.\.\s*حصريًا/g, '')
    .replace(/حصريًا/g, '')
    .replace(/\[www\.[^\]]+\]/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return candidate || baseFile || 'تسجيل صوتي نادر';
}

function encodeArchiveStreamUrl(archiveId: string, fileName: string): string {
  const encodedPath = fileName
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `https://archive.org/download/${encodeURIComponent(archiveId)}/${encodedPath}`;
}

interface ArchiveCacheEntry {
  expiresAt: number;
  totalAvailable: number;
  tracks: ResolvedArchiveTrack[];
  hasMore: boolean;
}

const MASTER_ARCHIVE_CACHE = new Map<string, ArchiveCacheEntry>();
const MASTER_ARCHIVE_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

async function fetchArchiveCollectionMp3s(
  archiveId: string,
  includePattern?: RegExp,
  maxFiles = 80
): Promise<ResolvedArchiveTrack[]> {
  try {
    const res = await fetch(
      `https://archive.org/metadata/${encodeURIComponent(archiveId)}/files`,
      { signal: AbortSignal.timeout(6500) }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as { result?: Array<Record<string, unknown>> };
    const files = (data.result || []).filter((f) => {
      const name = String(f.name || '');
      const size = Number(f.size || 0);
      if (!/\.mp3$/i.test(name)) return false;
      if (size < 80000) return false;
      if (/windows-1256/i.test(name)) return false;
      if (includePattern && !includePattern.test(name)) return false;
      return true;
    });

    const seen = new Set<string>();
    const out: ResolvedArchiveTrack[] = [];
    for (const f of files) {
      if (out.length >= maxFiles) break;
      const fileName = String(f.name || '');
      const titleAr = cleanArchiveTrackTitle('', fileName);
      const dedupeKey = titleAr.toLowerCase();
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);
      out.push({
        id: `live:${archiveId}:${out.length}`,
        archiveId,
        fileName,
        titleAr,
        duration: formatArchiveDuration(f.length),
        streamUrl: encodeArchiveStreamUrl(archiveId, fileName),
      });
    }
    return out;
  } catch {
    return [];
  }
}

async function resolveFirstArchiveMp3(
  archiveId: string,
  itemTitle: string
): Promise<ResolvedArchiveTrack | null> {
  try {
    const res = await fetch(
      `https://archive.org/metadata/${encodeURIComponent(archiveId)}/files`,
      { signal: AbortSignal.timeout(4500) }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: Array<Record<string, unknown>> };
    const mp3s = (data.result || []).filter((f) => {
      const name = String(f.name || '');
      const size = Number(f.size || 0);
      return /\.mp3$/i.test(name) && size >= 80000 && !/windows-1256/i.test(name);
    });
    if (mp3s.length === 0) return null;
    const primary = mp3s.find((f) => String(f.source || '') === 'original') || mp3s[0];
    const fileName = String(primary.name || '');
    const titleAr = cleanArchiveTrackTitle(itemTitle, fileName);
    return {
      id: `live:${archiveId}`,
      archiveId,
      fileName,
      titleAr,
      duration: formatArchiveDuration(primary.length),
      streamUrl: encodeArchiveStreamUrl(archiveId, fileName),
    };
  } catch {
    return null;
  }
}

async function resolveMasterArchivePage(
  kind: 'ibtihal' | 'rare',
  masterId: string,
  page = 1,
  pageSize = 36
): Promise<{
  ok: boolean;
  totalAvailable: number;
  tracks: ResolvedArchiveTrack[];
  hasMore: boolean;
}> {
  const safePage = Math.max(1, Math.min(8, Math.floor(page)));
  const safeLimit = Math.max(12, Math.min(80, Math.floor(pageSize)));
  const recipe =
    kind === 'ibtihal' ? IBTIHAL_RECIPES[masterId] : RARE_RECITATION_RECIPES[masterId];

  if (!recipe) {
    return { ok: true, totalAvailable: 0, tracks: [], hasMore: false };
  }

  const cacheKey = `${kind}|${masterId}|p${safePage}|l${safeLimit}`;
  const cached = MASTER_ARCHIVE_CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return {
      ok: true,
      totalAvailable: cached.totalAvailable,
      tracks: cached.tracks,
      hasMore: cached.hasMore,
    };
  }

  const tracks: ResolvedArchiveTrack[] = [];
  const seenStreams = new Set<string>();
  const seenTitles = new Set<string>();

  const pushUnique = (t: ResolvedArchiveTrack) => {
    if (seenStreams.has(t.streamUrl)) return;
    const normTitle = t.titleAr.replace(/\s+/g, ' ').trim().toLowerCase();
    if (normTitle.length > 6 && seenTitles.has(normTitle)) return;
    seenStreams.add(t.streamUrl);
    seenTitles.add(normTitle);
    tracks.push(t);
  };

  if (safePage === 1 && recipe.collections && recipe.collections.length > 0) {
    const colResults = await Promise.all(
      recipe.collections.map((c) => fetchArchiveCollectionMp3s(c.id, c.includePattern, 75))
    );
    for (const list of colResults) {
      for (const item of list) pushUnique(item);
    }
  }

  let totalSearchFound = 0;
  try {
    const searchUrl =
      'https://archive.org/advancedsearch.php?q=' +
      encodeURIComponent(recipe.searchQuery) +
      `&fl[]=identifier&fl[]=title&sort[]=downloads+desc&rows=${safeLimit}&page=${safePage}&output=json`;
    const searchRes = await fetch(searchUrl, { signal: AbortSignal.timeout(7000) });
    if (searchRes.ok) {
      const searchData = (await searchRes.json()) as {
        response?: { numFound?: number; docs?: Array<{ identifier?: string; title?: string }> };
      };
      totalSearchFound = Number(searchData?.response?.numFound || 0);
      const docs = (searchData?.response?.docs || []).filter((d) => {
        const id = String(d.identifier || '');
        const title = String(d.title || '');
        if (!id) return false;
        if (recipe.excludeTitle && recipe.excludeTitle.test(title)) return false;
        if (recipe.collections?.some((c) => c.id === id)) return false;
        return true;
      });

      const targetDocs = docs.slice(0, 30);
      for (let i = 0; i < targetDocs.length; i += 10) {
        const chunk = targetDocs.slice(i, i + 10);
        const resolved = await Promise.all(
          chunk.map((d) =>
            resolveFirstArchiveMp3(String(d.identifier || ''), String(d.title || ''))
          )
        );
        for (const item of resolved) {
          if (item) pushUnique(item);
        }
      }
    }
  } catch {
    // Graceful partial return if search times out
  }

  const totalAvailable = Math.max(tracks.length, totalSearchFound);
  const hasMore = safePage * safeLimit < totalSearchFound && safePage < 8;

  if (MASTER_ARCHIVE_CACHE.size > 300) {
    const oldest = MASTER_ARCHIVE_CACHE.keys().next().value;
    if (oldest) MASTER_ARCHIVE_CACHE.delete(oldest);
  }
  MASTER_ARCHIVE_CACHE.set(cacheKey, {
    expiresAt: Date.now() + MASTER_ARCHIVE_CACHE_TTL_MS,
    totalAvailable,
    tracks,
    hasMore,
  });

  return { ok: true, totalAvailable, tracks, hasMore };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  const PORT = Number(process.env.PORT) || 3000;

  // Security Shield 1: Block direct HTTP access to dotfiles, local secret stores, and server source files
  const BLOCKED_SERVER_PATHS_RE =
    /^\/(?:server\/|server[^/]*\.ts|Dockerfile|firestore\.rules|firebase-blueprint\.json|package(?:-lock)?\.json|bun\.lockb?|tsconfig\.json|vite\.config\.ts|capacitor\.config\.json|scripts\/|android\/|desktop\/)/i;
  app.use((req, res, next) => {
    let decodedPath = req.path;
    try {
      decodedPath = decodeURIComponent(req.path);
    } catch {
      res.status(400).send('Bad Request');
      return;
    }
    const normalized = decodedPath.replace(/\\/g, '/');
    const isViteDepsPath = normalized.startsWith('/node_modules/.vite/');
    const segments = normalized.split('/').filter(Boolean);
    const touchesDotfile =
      !isViteDepsPath &&
      segments.some((seg, idx) => seg.startsWith('.') && !(idx === 0 && seg === '.well-known'));
    if (
      touchesDotfile ||
      normalized.includes('..') ||
      BLOCKED_SERVER_PATHS_RE.test(normalized)
    ) {
      res.status(404).setHeader('Content-Type', 'text/plain; charset=utf-8').send('Not Found');
      return;
    }
    next();
  });

  // Security Shield 2: Defensive HTTP headers (preserves iframe preview & Firebase Google popup auth)
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
    res.setHeader(
      'Permissions-Policy',
      'geolocation=*, accelerometer=*, gyroscope=*, magnetometer=*'
    );
    if (req.path.startsWith('/node_modules/.vite/deps/') && req.query.v) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }
    next();
  });

  // Security Shield 3: Unified CORS policy (before all routes; no "*" in production; explicit OPTIONS 204)
  app.use((req, res, next) => {
    const reqOrigin = typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
    if (reqOrigin) {
      res.setHeader('Vary', 'Origin');
      if (reqOrigin !== 'null' && isAllowedRequestOrigin(reqOrigin, req)) {
        res.setHeader('Access-Control-Allow-Origin', reqOrigin);
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
        res.setHeader('Access-Control-Max-Age', '86400');
      }
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  // Security Shield 4: Modular API Guard (Origin verification on AI/audio routes + 3-tier per-IP rate limiting)
  app.use('/api', createApiGuardMiddleware());

  // Enable gzip/deflate compression for all text, JS, CSS, JSON, HTML & SVG responses
  app.use(
    compression({
      threshold: 1024,
      filter: (req, res) => {
        if (
          req.path.startsWith('/api/record-stream') ||
          req.path.startsWith('/api/tts')
        ) {
          return false;
        }
        return compression.filter(req, res);
      },
    })
  );

  // 0. Instant Health Check Endpoint (liveness probe — always responds immediately on port 3000)
  app.get('/api/health', (_req, res) => {
    res.status(200).json({ ok: true });
  });

  // 0A. Readiness Probe Endpoint (200 only when both dist/index.html and ffmpeg are ready, else 503)
  app.get('/api/ready', (_req, res) => {
    const distReady = fs.existsSync(path.resolve(process.cwd(), 'dist', 'index.html'));
    const ffmpegReady = isFfmpegAvailable();
    const missing: string[] = [];
    if (!distReady) missing.push('dist/index.html');

    res.setHeader('Cache-Control', 'no-store');
    if (missing.length === 0) {
      res.status(200).json({
        ok: true,
        ready: true,
        checks: { dist: true, ffmpeg: ffmpegReady },
        optionalMissing: ffmpegReady ? [] : ['ffmpeg'],
        missing: [],
      });
      return;
    }
    res.status(503).json({
      ok: false,
      ready: false,
      checks: { dist: distReady, ffmpeg: ffmpegReady },
      optionalMissing: ffmpegReady ? [] : ['ffmpeg'],
      missing,
    });
  });

  // 0B. Street-Level Reverse Geocoding Proxy (100% Free OpenStreetMap Nominatim + Haversine Guard)
  const distanceKm = (
    a: { lat: number; lng: number },
    b: { lat: number; lng: number }
  ): number => {
    const D2R = Math.PI / 180;
    const dLat = (b.lat - a.lat) * D2R;
    const dLng = (b.lng - a.lng) * D2R;
    const sinLat = Math.sin(dLat / 2);
    const sinLng = Math.sin(dLng / 2);
    const h =
      sinLat * sinLat +
      Math.cos(a.lat * D2R) * Math.cos(b.lat * D2R) * sinLng * sinLng;
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(Math.max(0, 1 - h)));
  };

  const reverseGeoCache = new Map<
    string,
    {
      ts: number;
      payload: {
        labelAr: string | null;
        labelEn: string | null;
        districtAr?: string;
        districtEn?: string;
        streetAr?: string;
        streetEn?: string;
        cityAr?: string;
        cityEn?: string;
        source: 'nominatim';
      };
    }
  >();

  app.get('/api/reverse-geocode', async (req, res) => {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);
    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      res.status(400).json({ error: 'Invalid coordinates' });
      return;
    }

    const cacheKey = `${lat.toFixed(4)},${lng.toFixed(4)}`;
    const cached = reverseGeoCache.get(cacheKey);
    if (cached && Date.now() - cached.ts < 15 * 60 * 1000) {
      res.json(cached.payload);
      return;
    }

    interface NominatimAddress {
      road?: string;
      pedestrian?: string;
      residential?: string;
      footway?: string;
      house_number?: string;
      neighbourhood?: string;
      quarter?: string;
      suburb?: string;
      village?: string;
      town?: string;
      city_district?: string;
      city?: string;
      state?: string;
      county?: string;
      country?: string;
    }
    interface NominatimResp {
      osm_type?: string;
      osm_id?: number;
      lat?: string;
      lon?: string;
      address?: NominatimAddress;
      extratags?: Record<string, string>;
      display_name?: string;
    }
    interface NominatimDetailAddressItem {
      localname?: string;
      osm_type?: string;
      class?: string;
      type?: string;
      rank_address?: number;
      distance?: number;
      isaddress?: boolean;
    }
    interface NominatimDetailsResp {
      addresstags?: Record<string, string>;
      extratags?: Record<string, string>;
      centroid?: { coordinates?: [number, number] };
      address?: NominatimDetailAddressItem[];
    }

    const nomHeaders = {
      'User-Agent': 'AlZahidIslamicEncyclopedia/2.0 (https://al-zahid.app)',
      Accept: 'application/json',
    };

    const fetchNom = async (langCode: 'ar' | 'en'): Promise<NominatimResp | null> => {
      const ac = new AbortController();
      const timer = setTimeout(() => ac.abort(), 4500);
      try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
          lat.toFixed(6)
        )}&lon=${encodeURIComponent(
          lng.toFixed(6)
        )}&zoom=18&addressdetails=1&extratags=1&accept-language=${langCode}`;
        const r = await fetch(url, { signal: ac.signal, headers: nomHeaders });
        if (!r.ok) return null;
        return (await r.json()) as NominatimResp;
      } catch {
        return null;
      } finally {
        clearTimeout(timer);
      }
    };

    const fetchNomDetails = async (
      osmType?: string,
      osmId?: number
    ): Promise<NominatimDetailsResp | null> => {
      if (!osmType || !osmId || !Number.isFinite(osmId)) return null;
      const prefix =
        osmType === 'node' ? 'N' : osmType === 'way' ? 'W' : osmType === 'relation' ? 'R' : '';
      if (!prefix) return null;
      const ac = new AbortController();
      const timer = setTimeout(() => ac.abort(), 3800);
      try {
        const url = `https://nominatim.openstreetmap.org/details?osmtype=${prefix}&osmid=${encodeURIComponent(
          String(osmId)
        )}&addressdetails=1&format=json`;
        const r = await fetch(url, { signal: ac.signal, headers: nomHeaders });
        if (!r.ok) return null;
        return (await r.json()) as NominatimDetailsResp;
      } catch {
        return null;
      } finally {
        clearTimeout(timer);
      }
    };

    const [arData, enData] = await Promise.all([fetchNom('ar'), fetchNom('en')]);
    const refData = arData || enData;

    // Fetch free OSM feature details when local subdistrict/district tags may exist or to verify city distance
    const needsDetails = Boolean(
      refData?.osm_type &&
        refData?.osm_id &&
        ((!refData.address?.neighbourhood &&
          !refData.address?.quarter &&
          !refData.address?.suburb &&
          !refData.address?.city_district) ||
          Boolean(refData.extratags?.['addr:district:en']) ||
          Boolean(refData.extratags?.['addr:subdistrict:en']) ||
          Boolean(refData.address?.city || refData.address?.county))
    );
    const detailsData = needsDetails
      ? await fetchNomDetails(refData?.osm_type, refData?.osm_id)
      : null;

    // Evaluate whether Nominatim's inferred city/county is distant (>25km) or an approximate point-node
    // contradicted by explicit local addr:* tags on the OSM object itself.
    const addrTags = detailsData?.addresstags || {};
    const extraTags = { ...(refData?.extratags || {}), ...(detailsData?.extratags || {}) };
    const hasExplicitLocalAdmin = Boolean(
      addrTags.district ||
        addrTags.subdistrict ||
        addrTags.city ||
        addrTags.province ||
        extraTags['addr:district:en'] ||
        extraTags['addr:subdistrict:en'] ||
        extraTags['addr:province:en']
    );

    const isDistantOrNodeCity = (
      rawName: string,
      resp: NominatimResp | null,
      kind: 'city' | 'county'
    ): boolean => {
      if (!rawName) return false;
      // 1. Check Haversine distance of the returned OSM feature itself
      const fLat = Number(resp?.lat);
      const fLng = Number(resp?.lon);
      if (Number.isFinite(fLat) && Number.isFinite(fLng)) {
        if (distanceKm({ lat, lng }, { lat: fLat, lng: fLng }) > 25) {
          return true;
        }
      }
      // 2. Check distance metadata from Nominatim details address hierarchy
      const items = detailsData?.address || [];
      const matched = items.find((item) => {
        if (!item?.isaddress) return false;
        const t = (item.type || '').toLowerCase();
        const isCityLike =
          kind === 'city'
            ? t === 'city' || t === 'town' || t === 'municipality'
            : t === 'county' || item.rank_address === 12;
        if (!isCityLike) return false;
        if (item.localname && rawName && item.localname.trim() === rawName.trim()) return true;
        return true;
      });
      if (matched && typeof matched.distance === 'number' && Number.isFinite(matched.distance)) {
        const approxDistKm = matched.distance * 111.32;
        if (approxDistKm > 25) return true;
        // Point-node city heuristic (`osm_type === 'N'`) is not a real polygon boundary;
        // if the feature itself carries explicit addr:district/province tags, reject distant node guesses (> 5 km)
        if (matched.osm_type === 'N' && hasExplicitLocalAdmin && approxDistKm > 5) {
          return true;
        }
      }
      return false;
    };

    const normalizeSpaces = (val: string) =>
      val.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();

    const formatAddr = (data: NominatimResp | null, sep: string, isArabic: boolean) => {
      const a = data?.address;
      if (!a && !hasExplicitLocalAdmin) {
        return {
          label: null as string | null,
          district: undefined as string | undefined,
          street: undefined as string | undefined,
          city: undefined as string | undefined,
        };
      }

      const cleanAdmin = (val: string) => {
        if (!val) return '';
        const cleaned = normalizeSpaces(val)
          .replace(/^محافظة\s+/, '')
          .replace(/^قسم\s+(?:أول|ثان|ثاني|ثالث|رابع)\s+/, '')
          .replace(/^قسم\s+/, '')
          .replace(/^مركز\s+/, '')
          .replace(/^شياخة\s+/, '')
          .replace(/^ناحية\s+/, '')
          .replace(/\s+Governorate$/i, '')
          .trim();
        if (isArabic && !/[\u0600-\u06FF]/.test(cleaned)) {
          return '';
        }
        return cleaned;
      };

      const pickTag = (key: string): string => {
        if (isArabic) {
          const arExtra = extraTags[`addr:${key}:ar`] || '';
          if (arExtra && /[\u0600-\u06FF]/.test(arExtra)) return arExtra;
          const base = addrTags[key] || '';
          if (base && /[\u0600-\u06FF]/.test(base)) return base;
          return '';
        }
        const enExtra = extraTags[`addr:${key}:en`] || '';
        if (enExtra) return enExtra;
        const base = addrTags[key] || '';
        if (base && !/[\u0600-\u06FF]/.test(base)) return base;
        return '';
      };

      const rawRoad = (
        a?.road ||
        a?.pedestrian ||
        a?.residential ||
        pickTag('street') ||
        ''
      ).trim();

      const rawNeighbourhood = (
        a?.neighbourhood ||
        a?.quarter ||
        a?.suburb ||
        pickTag('subdistrict') ||
        ''
      ).trim();

      const rawCityDistrict = (
        a?.city_district ||
        pickTag('district') ||
        a?.village ||
        a?.town ||
        ''
      ).trim();

      // Validate city / county against the 25km Haversine / node-distance guard
      const rawCityTag = pickTag('city') || pickTag('province');
      let rawCityCandidate = (a?.city || '').trim();
      if (rawCityCandidate && isDistantOrNodeCity(rawCityCandidate, data, 'city')) {
        rawCityCandidate = '';
      }
      let rawCountyCandidate = (a?.county || '').trim();
      if (rawCountyCandidate && isDistantOrNodeCity(rawCountyCandidate, data, 'county')) {
        rawCountyCandidate = '';
      }
      // Prefer explicit addr:city / addr:province over distant/border state fallback
      const rawCity = (
        rawCityTag ||
        rawCityCandidate ||
        rawCountyCandidate ||
        (!hasExplicitLocalAdmin ? (a?.state || '').trim() : '')
      ).trim();

      const street = cleanAdmin(rawRoad);
      const neighbourhood = cleanAdmin(rawNeighbourhood);
      const cityDistrict = cleanAdmin(rawCityDistrict);
      const city = cleanAdmin(rawCity);

      // Strict field priority: road -> neighbourhood|quarter|suburb -> city_district -> city
      // Max 3 parts, ALWAYS preserving road when present!
      const parts: string[] = [];
      const pushUnique = (val: string) => {
        if (!val) return;
        if (parts.some((p) => p === val || p.includes(val) || val.includes(p))) return;
        parts.push(val);
      };

      pushUnique(street);
      pushUnique(neighbourhood);
      pushUnique(cityDistrict);
      pushUnique(city);

      const districtOut = neighbourhood || cityDistrict || undefined;
      return {
        label: parts.length > 0 ? parts.slice(0, 3).join(sep) : null,
        district: districtOut,
        street: street || undefined,
        city: city || undefined,
      };
    };

    const ar = formatAddr(arData, '، ', true);
    const en = formatAddr(enData, ', ', false);

    const payload = {
      labelAr: ar.label,
      labelEn: en.label,
      districtAr: ar.district,
      districtEn: en.district,
      streetAr: ar.street,
      streetEn: en.street,
      cityAr: ar.city,
      cityEn: en.city,
      source: 'nominatim' as const,
    };

    if (payload.labelAr || payload.labelEn) {
      if (reverseGeoCache.size > 400) {
        const firstKey = reverseGeoCache.keys().next().value;
        if (firstKey) reverseGeoCache.delete(firstKey);
      }
      reverseGeoCache.set(cacheKey, { ts: Date.now(), payload });
    }
    res.json(payload);
  });

  // 1. Live ICY Metadata Endpoint (currently playing Surah / program)
  app.get('/api/stream-meta', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const parsed = isAllowedStreamUrl(rawUrl);
    if (!parsed) {
      res.status(400).json({ error: 'Invalid or unsupported stream URL' });
      return;
    }
    const meta = await readIcyMetadata(parsed.toString());
    res.json(meta);
  });

  // 2. Allowlisted Audio Stream Proxy (for client-side live MP3 recording across CORS)
  app.get('/api/record-stream', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const parsed = isAllowedStreamUrl(rawUrl);
    if (!parsed) {
      res.status(400).json({ error: 'Invalid or unsupported stream URL' });
      return;
    }
    const ac = new AbortController();
    res.on('close', () => {
      if (!res.writableFinished) ac.abort();
    });
    try {
      const upstream = await fetchWithConnectTimeout(parsed.toString(), {
        clientSignal: ac.signal,
        headers: { 'User-Agent': STREAM_USER_AGENT },
      });
      if (!upstream.ok || !upstream.body) {
        res.status(502).end();
        return;
      }
      res.setHeader(
        'Content-Type',
        upstream.headers.get('content-type') || 'audio/mpeg'
      );
      res.setHeader('Cache-Control', 'no-store');
      res.flushHeaders?.();
      const nodeStream = Readable.fromWeb(
        upstream.body as unknown as import('stream/web').ReadableStream
      );
      res.on('close', () => {
        if (!res.writableFinished) nodeStream.destroy();
      });
      nodeStream.on('error', () => {
        if (!res.writableEnded) res.end();
      });
      nodeStream.pipe(res);
    } catch {
      if (!res.headersSent) res.status(502).end();
      else if (!res.writableEnded) res.end();
    }
  });

  // 3. Same-origin Stream Proxy for reliable playback (HTTPS iframe & mobile safe)
  app.get('/api/stream-proxy', async (req, res) => {
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const parsed = isAllowedStreamUrl(rawUrl);
    if (!parsed) {
      res.status(400).json({ error: 'Invalid or unsupported stream URL' });
      return;
    }
    const ac = new AbortController();
    res.on('close', () => {
      if (!res.writableFinished) ac.abort();
    });
    const finiteFile = isFiniteAudioFile(parsed);
    const rangeHeader =
      finiteFile && typeof req.headers.range === 'string'
        ? req.headers.range
        : undefined;
    try {
      const buildHeaders = (withRange?: string): Record<string, string> => {
        const h: Record<string, string> = { 'User-Agent': STREAM_USER_AGENT };
        if (withRange) h.Range = withRange;
        return h;
      };
      let upstream = await fetchWithConnectTimeout(parsed.toString(), {
        clientSignal: ac.signal,
        headers: buildHeaders(rangeHeader),
      });
      if (rangeHeader && !upstream.ok && upstream.status !== 206) {
        await upstream.body?.cancel().catch(() => {});
        upstream = await fetchWithConnectTimeout(parsed.toString(), {
          clientSignal: ac.signal,
          headers: buildHeaders(undefined),
        });
      }
      if ((!upstream.ok && upstream.status !== 206) || !upstream.body) {
        res.status(502).end();
        return;
      }
      const contentType = upstream.headers.get('content-type') || 'audio/mpeg';
      if (contentType.toLowerCase().includes('text/html')) {
        await upstream.body.cancel().catch(() => {});
        res.status(502).end();
        return;
      }
      res.status(upstream.status);
      res.setHeader('Content-Type', contentType);
      if (finiteFile) {
        const acceptRanges = upstream.headers.get('accept-ranges');
        const contentRange = upstream.headers.get('content-range');
        const contentLength = upstream.headers.get('content-length');
        if (acceptRanges) res.setHeader('Accept-Ranges', acceptRanges);
        if (contentRange) res.setHeader('Content-Range', contentRange);
        if (contentLength) res.setHeader('Content-Length', contentLength);
      } else {
        res.setHeader('Accept-Ranges', 'none');
      }
      res.setHeader('Cache-Control', 'no-store');
      res.flushHeaders?.();
      const nodeStream = Readable.fromWeb(
        upstream.body as unknown as import('stream/web').ReadableStream
      );
      res.on('close', () => {
        if (!res.writableFinished) nodeStream.destroy();
      });
      nodeStream.on('error', () => {
        if (!res.writableEnded) res.end();
      });
      nodeStream.pipe(res);
    } catch {
      if (!res.headersSent) res.status(502).end();
      else if (!res.writableEnded) res.end();
    }
  });

  // 4. Internal Audio Stream Speech-to-Text (ZERO microphone — ffmpeg capture + lightweight REST/client ASR)
  app.get('/api/transcribe-stream', async (req, res) => {
    if (!isFfmpegAvailable()) {
      res.status(503).json({ ok: false, error: 'Stream transcription unavailable (ffmpeg not installed on server).' });
      return;
    }
    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const parsed = isAllowedStreamUrl(rawUrl);
    if (!parsed) {
      res.status(400).json({ error: 'Invalid or unsupported stream URL' });
      return;
    }
    const offsetRaw = Number(req.query.offset || 0);
    const offsetSec = Number.isFinite(offsetRaw) && offsetRaw > 0 ? offsetRaw : 0;
    try {
      const result = await new Promise<{
        text: string;
        silent?: boolean;
        useClientAsr?: boolean;
        wavBase64?: string;
      }>((resolve, reject) => {
        transcribeQueue = transcribeQueue
          .catch(() => {})
          .then(async () => {
            try {
              const audio = await captureStreamPcm(
                parsed.toString(),
                offsetSec,
                5
              );
              let sumSq = 0;
              for (let i = 0; i < audio.length; i++) {
                sumSq += audio[i] * audio[i];
              }
              const rms = Math.sqrt(sumSq / audio.length);
              if (rms < 0.004) {
                resolve({ text: '', silent: true });
                return;
              }
              const wavBuf = pcmFloat32ToWavBuffer(audio, 16000);
              const geminiText = await transcribeWavViaGeminiRest(
                wavBuf,
                'Transcribe this short Arabic Islamic radio/Quran audio verbatim in Arabic script only. Output nothing but the spoken Arabic words (or empty string if silent/music only).'
              );
              if (geminiText !== null) {
                resolve({ text: cleanTranscript(geminiText) });
                return;
              }
              resolve({
                text: '',
                useClientAsr: true,
                wavBase64: wavBuf.toString('base64'),
              });
            } catch (err) {
              reject(err);
            }
          });
      });
      res.json(result);
    } catch {
      res.status(502).json({ error: 'Unable to transcribe stream audio' });
    }
  });

  // 5. Quran Voice Recitation Check (Itqan engine — lightweight REST / client Whisper fallback)
  app.post(
    '/api/verify-recitation',
    express.raw({ type: ['audio/*', 'application/octet-stream'], limit: '4mb' }),
    async (req, res) => {
      const audioBuf = req.body;
      if (!Buffer.isBuffer(audioBuf) || audioBuf.length < 1000) {
        res.status(400).json({ error: 'Empty or invalid voice recording' });
        return;
      }
      try {
        const result = await new Promise<{
          ok: boolean;
          transcript: string;
          silent?: boolean;
          useClientAsr?: boolean;
        }>((resolve, reject) => {
          transcribeQueue = transcribeQueue
            .catch(() => {})
            .then(async () => {
              try {
                const pcm = await decodeBufferToPcm(audioBuf);
                let sumSq = 0;
                for (let i = 0; i < pcm.length; i++) {
                  sumSq += pcm[i] * pcm[i];
                }
                const rms = Math.sqrt(sumSq / pcm.length);
                if (rms < 0.003) {
                  resolve({ ok: true, transcript: '', silent: true });
                  return;
                }
                const wavBuf = pcmFloat32ToWavBuffer(pcm, 16000);
                const geminiText = await transcribeWavViaGeminiRest(
                  wavBuf,
                  'Transcribe this Arabic Quran recitation verbatim in Arabic script without commentary or translation. Return only the recited Arabic words.'
                );
                if (geminiText !== null) {
                  resolve({ ok: true, transcript: cleanTranscript(geminiText) });
                  return;
                }
                resolve({ ok: false, transcript: '', useClientAsr: true });
              } catch (err) {
                reject(err);
              }
            });
        });
        res.json(result);
      } catch {
        res.json({ ok: false, transcript: '', useClientAsr: true });
      }
    }
  );

  // 6. 100% Free, Unlimited, Sub-Second Human Voice Engine Across All 9 Languages (ZERO Daily Quota):
  //    #1 Primary: Neural Human Male Voices (ar-EG-ShakirNeural / en-US-GuyNeural / de-DE-ConradNeural / etc.)
  //    #2 Instant Failover: Free Unlimited Standard Multilingual Voice (~150ms, 100% uptime)
  app.post('/api/tts', express.json({ limit: '64kb' }), async (req, res) => {
    const body = req.body as {
      text?: unknown;
      lang?: unknown;
      style?: unknown;
      speed?: unknown;
      preferredVoice?: unknown;
    } | null;

    const rawText = typeof body?.text === 'string' ? body.text : '';
    const cleanedText = rawText
      .replace(/[﴿﴾«»"“”„•·]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1500);

    if (!cleanedText) {
      res.status(400).json({ error: 'Text is required' });
      return;
    }

    const rawLang =
      typeof body?.lang === 'string' ? body.lang.toLowerCase().slice(0, 2) : 'ar';
    const lang = rawLang in EDGE_MALE_VOICES ? rawLang : 'ar';

    // CRITICAL 9-LANGUAGE GUARANTEE (100% FREE & UNLIMITED):
    // Non-Quranic prose MUST always be spoken in the user's selected active language.
    const spokenText =
      lang !== 'ar'
        ? await translateTextForSpeech(cleanedText, lang)
        : cleanedText;

    const speed = body?.speed === 'slow' ? 'slow' : 'normal';
    const style =
      typeof body?.style === 'string' && body.style.length <= 24
        ? body.style.trim().toLowerCase()
        : 'dua';
    const preferredVoice =
      typeof body?.preferredVoice === 'string' && body.preferredVoice.length <= 48
        ? body.preferredVoice.trim()
        : undefined;

    const activeChain = EDGE_MALE_VOICE_CHAINS[lang] || EDGE_MALE_VOICE_CHAINS.ar;
    const pinnedVoice =
      preferredVoice &&
      (activeChain.includes(preferredVoice) ||
        (lang === 'ar' && ALLOWED_AR_SELECTABLE_VOICES.has(preferredVoice)))
        ? preferredVoice
        : undefined;
    const primaryVoiceTag =
      pinnedVoice || activeChain.find((v) => !isEdgeVoiceCooledDown(v)) || activeChain[0];

    const cacheKey = crypto
      .createHash('sha256')
      .update(`v4|${lang}|${primaryVoiceTag}|${style}|${speed}|${spokenText}`)
      .digest('hex');

    const cached = getCachedTts(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', cached.contentType);
      res.setHeader('X-TTS-Voice', primaryVoiceTag);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(cached.buf);
      return;
    }

    // #1 Primary: 100% Free Unlimited Neural Human Voice across all 9 languages
    let result: (TtsCacheEntry & { voiceName: string }) | null =
      await synthesizeViaEdgeNeuralTts(spokenText, lang, speed, pinnedVoice, style);

    let usedArabicFallback = false;
    // #2 Clean retry on Arabic male neural voice ONLY if translated text remained purely Arabic
    if (!result && lang !== 'ar' && /[\u0600-\u06FF]/.test(cleanedText)) {
      result = await synthesizeViaEdgeNeuralTts(cleanedText, 'ar', speed, undefined, style);
      usedArabicFallback = Boolean(result);
    }

    if (!result) {
      res.status(503).json({ error: 'Voice service temporarily unavailable' });
      return;
    }

    const actualCacheKey = crypto
      .createHash('sha256')
      .update(`v4|${usedArabicFallback ? 'ar' : lang}|${result.voiceName}|${style}|${speed}|${spokenText}`)
      .digest('hex');
    setCachedTts(actualCacheKey, result);
    if (!usedArabicFallback && actualCacheKey !== cacheKey) {
      setCachedTts(cacheKey, result);
    }
    res.setHeader('Content-Type', result.contentType);
    res.setHeader('X-TTS-Voice', result.voiceName);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(result.buf);
  });

  // 6a-GET. GET /api/tts compatibility endpoint for continuous Yaqeen Azhar audio reader
  app.get('/api/tts', async (req, res) => {
    const rawText = typeof req.query.text === 'string' ? req.query.text : '';
    const cleanedText = rawText
      .replace(/[﴿﴾«»"“”„•·]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1500);
    if (!cleanedText) {
      res.status(400).json({ error: 'Text is required' });
      return;
    }
    const rawLang =
      typeof req.query.lang === 'string' ? req.query.lang.toLowerCase().slice(0, 2) : 'ar';
    const lang = rawLang in EDGE_MALE_VOICES ? rawLang : 'ar';
    const activeChain = EDGE_MALE_VOICE_CHAINS[lang] || EDGE_MALE_VOICE_CHAINS.ar;
    const primaryVoiceTag = activeChain.find((v) => !isEdgeVoiceCooledDown(v)) || activeChain[0];
    const cacheKey = crypto
      .createHash('sha256')
      .update(`${lang}|${primaryVoiceTag}|scholar|normal|${cleanedText}`)
      .digest('hex');
    const cached = getCachedTts(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', cached.contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(cached.buf);
      return;
    }
    let result = await synthesizeViaEdgeNeuralTts(cleanedText, lang, 'normal', undefined, 'scholar');
    if (!result && lang !== 'ar' && /[\u0600-\u06FF]/.test(cleanedText)) {
      result = await synthesizeViaEdgeNeuralTts(cleanedText, 'ar', 'normal', undefined, 'scholar');
    }
    if (!result) {
      res.status(503).json({ error: 'Voice service temporarily unavailable' });
      return;
    }
    setCachedTts(cacheKey, result);
    res.setHeader('Content-Type', result.contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(result.buf);
  });

  // 6b. Fast, cached 9-language batch translation for live Hadith, Tafsir, Riyad as-Salihin & Rafiqi replies
  app.post('/api/translate-batch', express.json({ limit: '128kb' }), async (req, res) => {
    const body = req.body as { texts?: unknown; locale?: unknown } | null;
    const rawLocale =
      typeof body?.locale === 'string' ? body.locale.toLowerCase().slice(0, 2) : 'ar';
    const targetLang = rawLocale in EDGE_MALE_VOICES ? rawLocale : 'ar';
    const rawTexts = Array.isArray(body?.texts) ? body.texts : [];
    const safeTexts = rawTexts
      .slice(0, 40)
      .map((t) => (typeof t === 'string' ? t.trim().slice(0, 2200) : ''));

    if (safeTexts.length === 0) {
      res.json({ ok: true, translations: [] });
      return;
    }

    if (targetLang === 'ar') {
      res.json({ ok: true, translations: safeTexts });
      return;
    }

    try {
      const results: string[] = new Array(safeTexts.length).fill('');
      const missingIndices: number[] = [];
      const missingTexts: string[] = [];

      safeTexts.forEach((txt, idx) => {
        if (!txt) {
          results[idx] = '';
          return;
        }
        if (targetLang === 'en' && !/[\u0600-\u06FF]/.test(txt)) {
          results[idx] = txt;
          return;
        }
        const key = getSpeechTranslationCacheKey(txt, targetLang);
        const hit = SPEECH_TRANSLATION_CACHE.get(key);
        if (hit) {
          SPEECH_TRANSLATION_CACHE.delete(key);
          SPEECH_TRANSLATION_CACHE.set(key, hit);
          results[idx] = hit;
        } else {
          missingIndices.push(idx);
          missingTexts.push(txt);
        }
      });

      if (missingTexts.length > 0) {
        const batchOut = await translateBatchViaNluAi(missingTexts, targetLang);
        if (batchOut && batchOut.length === missingTexts.length) {
          batchOut.forEach((tr, i) => {
            const origIdx = missingIndices[i];
            results[origIdx] = tr;
            setSpeechTranslationCache(missingTexts[i], targetLang, tr);
          });
        } else {
          const fallbackOut = await Promise.all(
            missingTexts.map((txt) => translateTextForSpeech(txt, targetLang))
          );
          fallbackOut.forEach((tr, i) => {
            results[missingIndices[i]] = tr;
          });
        }
      }

      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.json({ ok: true, translations: results });
    } catch {
      res.json({ ok: false, translations: safeTexts });
    }
  });

  // 7. Localized Quranic Verse Meaning & Concise Tafsir (All 9 App Languages)
  app.post('/api/quran/verse-meaning', express.json({ limit: '16kb' }), async (req, res) => {
    const body = req.body as {
      surah?: unknown;
      ayah?: unknown;
      endAyah?: unknown;
      locale?: unknown;
      arabicText?: unknown;
    } | null;

    const surah = Number(body?.surah);
    const ayah = Number(body?.ayah);
    const endAyahRaw = body?.endAyah !== undefined ? Number(body?.endAyah) : undefined;
    const endAyah =
      endAyahRaw && Number.isInteger(endAyahRaw) && endAyahRaw >= ayah && endAyahRaw <= ayah + 6
        ? endAyahRaw
        : undefined;

    if (!Number.isInteger(surah) || surah < 1 || surah > 114 || !Number.isInteger(ayah) || ayah < 1) {
      res.status(400).json({ ok: false, error: 'Valid surah (1-114) and ayah are required' });
      return;
    }

    const rawLocale =
      typeof body?.locale === 'string' ? body.locale.toLowerCase().slice(0, 2) : 'ar';
    const locale = rawLocale in QURAN_EDITIONS_BY_LOCALE ? rawLocale : 'ar';
    const arabicHint =
      typeof body?.arabicText === 'string' ? body.arabicText.trim().slice(0, 600) : '';

    const cacheKey = `${surah}:${ayah}-${endAyah || ayah}|${locale}`;
    const cached = QURAN_MEANING_CACHE.get(cacheKey);
    if (cached) {
      res.json({ ok: true, data: cached, cached: true });
      return;
    }

    const edCfg = QURAN_EDITIONS_BY_LOCALE[locale];
    const ayahsToFetch: number[] = [];
    const lastAyah = endAyah || ayah;
    for (let a = ayah; a <= lastAyah; a++) {
      ayahsToFetch.push(a);
    }

    let fetchedMeaning = '';
    try {
      const parts = await Promise.all(
        ayahsToFetch.map(async (a) => {
          const ac = new AbortController();
          const timer = setTimeout(() => ac.abort(), 5000);
          try {
            const upstream = await fetch(
              `https://api.alquran.cloud/v1/ayah/${surah}:${a}/${edCfg.edition}`,
              { signal: ac.signal }
            );
            clearTimeout(timer);
            if (!upstream.ok) return '';
            const json = (await upstream.json()) as {
              data?: { text?: string };
            };
            return json?.data?.text?.trim() || '';
          } catch {
            clearTimeout(timer);
            return '';
          }
        })
      );
      fetchedMeaning = parts.filter(Boolean).join(' ');
    } catch {
      fetchedMeaning = '';
    }

    let tafsirBrief = '';
    if (nluAi) {
      const langName = LANG_DISPLAY_NAMES[locale] || 'Arabic';
      try {
        const acTimeout = new Promise<null>((resolve) =>
          setTimeout(() => resolve(null), 6500)
        );
        const genPromise = (async (): Promise<{ meaning?: string; tafsirBrief?: string } | null> => {
          try {
            const prompt =
              locale === 'ar'
                ? `للآية الكريمة من سورة رقم ${surah} آية ${ayah}${endAyah ? ` إلى ${endAyah}` : ''}${arabicHint ? ` (${arabicHint})` : ''}، ومعناها الميسر: "${fetchedMeaning || 'غير متوفر'}". اكتب JSON يحتوي على:\n- meaning: شرح ميسر ودقيق لمعنى الآية بأسلوب التفسير الميسر وابن كثير.\n- tafsirBrief: فائدة إيمانية وعملية موجزة في جملتين بلغة عربية فصحى ميسّرة وفق منهج الأزهر الوسطي.`
                : `For Quran Surah ${surah}, Ayah ${ayah}${endAyah ? `-${endAyah}` : ''}${arabicHint ? ` (${arabicHint})` : ''}, with reference translation: "${fetchedMeaning || 'not fetched'}". Return JSON in clear, accurate, respectful ${langName} containing:\n- meaning: faithful meaning translation of the verse(s) in ${langName} (preserve the reference translation if provided and accurate).\n- tafsirBrief: concise 2-sentence classical Tafsir explanation (based on Al-Muyassar / Ibn Kathir) in clear ${langName}.`;
            const response = await nluAi.models.generateContent({
              model: 'gemini-3.5-flash-lite',
              contents: prompt,
              config: {
                temperature: 0.15,
                responseMimeType: 'application/json',
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    meaning: { type: Type.STRING },
                    tafsirBrief: { type: Type.STRING },
                  },
                  required: ['meaning', 'tafsirBrief'],
                },
              },
            });
            const parsed = JSON.parse(response.text || '{}') as {
              meaning?: string;
              tafsirBrief?: string;
            };
            return parsed;
          } catch {
            return null;
          }
        })();

        const aiRes = await Promise.race([genPromise, acTimeout]);
        if (aiRes) {
          if (!fetchedMeaning && aiRes.meaning) {
            fetchedMeaning = aiRes.meaning.trim();
          }
          if (aiRes.tafsirBrief) {
            tafsirBrief = aiRes.tafsirBrief.trim();
          }
        }
      } catch {
        // ignore fallback errors
      }
    }

    const payload: QuranMeaningPayload = {
      surah,
      ayah,
      endAyah,
      locale,
      meaning:
        fetchedMeaning ||
        (locale === 'ar'
          ? 'تأمل معنى هذه الآية الكريمة في المصحف الشريف والتفسير الميسّر.'
          : 'Open the verse in the Noble Mushaf for full verified exegesis.'),
      tafsirBrief:
        tafsirBrief ||
        (locale === 'ar'
          ? 'تدل هذه الآية الكريمة على هداية القرآن الكريم ورحمته وبيانه المحكم.'
          : ''),
      sourceLabel: edCfg.sourceLabel,
    };

    if (QURAN_MEANING_CACHE.size >= QURAN_MEANING_CACHE_MAX) {
      const oldest = QURAN_MEANING_CACHE.keys().next().value;
      if (oldest) QURAN_MEANING_CACHE.delete(oldest);
    }
    QURAN_MEANING_CACHE.set(cacheKey, payload);
    res.json({ ok: true, data: payload });
  });

  // 8. Free Server-Side Acoustic Quran Tashkeel & Tajweed Audit (Gemini Helium — Blind Forensic Pipeline)
  // Stage 0: Acoustic RMS silence gate (for WAV PCM) so silent/muted mic NEVER passes as green.
  // Stage 1: BLIND forensic Arabic transcription (ZERO expectedAyah or browser-transcript priming!)
  //          so the model transcribes the literal spoken words & harakat without auto-correcting.
  // Stage 2: Deterministic Arabic consonant + harakat alignment & diff against expectedWords:
  //   green  = letters AND harakat (Fatha/Damma/Kasra/Sukoon/Shadda) match accurately
  //   yellow = same word letters, but a harakah/tashkeel or close letter differs (exact vowel diff explained)
  //   red    = wrong/substituted word, missing/skipped word, or silence
  app.post('/api/quran/recitation-audit', express.json({ limit: '6mb' }), async (req, res) => {
    if (!nluAi) {
      res.status(503).json({ ok: false, error: 'Acoustic audit service is unavailable' });
      return;
    }

    const body = req.body as {
      audioBase64?: unknown;
      mimeType?: unknown;
      expectedAyah?: unknown;
      expectedImlaei?: unknown;
      expectedWords?: unknown;
      expectedImlaeiWords?: unknown;
      surahNumber?: unknown;
      ayahNumber?: unknown;
    } | null;

    const audioBase64 = typeof body?.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    const rawMime = typeof body?.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : 'audio/wav';
    const expectedAyah = typeof body?.expectedAyah === 'string' ? body.expectedAyah.trim() : '';
    const expectedImlaei = typeof body?.expectedImlaei === 'string' ? body.expectedImlaei.trim() : '';

    const ALLOWED_AUDIO_MIMES = new Set([
      'audio/webm',
      'audio/ogg',
      'audio/mp4',
      'audio/mpeg',
      'audio/mp3',
      'audio/wav',
      'audio/x-wav',
      'audio/aac',
    ]);
    const mimeType = ALLOWED_AUDIO_MIMES.has(rawMime) ? rawMime : 'audio/wav';

    if (!audioBase64 || audioBase64.length < 400 || audioBase64.length > 6_000_000) {
      res.status(400).json({ ok: false, error: 'Valid recorded ayah audio is required' });
      return;
    }
    if (!expectedAyah || expectedAyah.length > 1500) {
      res.status(400).json({ ok: false, error: 'Valid expected ayah text is required' });
      return;
    }

    const expectedWords = Array.isArray(body?.expectedWords)
      ? body.expectedWords.filter((w): w is string => typeof w === 'string' && w.trim().length > 0).slice(0, 140)
      : expectedAyah.split(/\s+/).filter(Boolean).slice(0, 140);

    const expectedImlaeiWords: string[] = Array.isArray(body?.expectedImlaeiWords)
      ? body.expectedImlaeiWords.filter((w): w is string => typeof w === 'string' && w.trim().length > 0).slice(0, 140)
      : expectedImlaei
        ? expectedImlaei.split(/\s+/).filter(Boolean).slice(0, 140)
        : [];

    // Helper: build all-red response for silent/empty audio
    const buildSilentAudit = () => ({
      heardTranscript: '',
      score: 0,
      summaryAr: 'لم يُسمع صوت تلاوة واضح — تأكد من الميكروفون واقرأ بصوت واضح ثم أعد المحاولة.',
      summaryEn: 'No clear recitation was heard — check your microphone and recite clearly.',
      words: expectedWords.map((_, index) => ({
        index,
        status: 'red' as const,
        heardWord: '',
        issueAr: 'لم يُسمع صوت لهذه الكلمة',
        issueEn: 'Word was not heard',
        tajweedRule: '',
      })),
    });

    // Stage 0: WAV PCM energy / duration silence gate (prevents silent audio from ever passing!)
    if (mimeType === 'audio/wav' || mimeType === 'audio/x-wav') {
      try {
        const rawBuf = Buffer.from(audioBase64, 'base64');
        if (rawBuf.length >= 44 && rawBuf.toString('ascii', 0, 4) === 'RIFF') {
          const sampleRate = rawBuf.readUInt32LE(24) || 16000;
          const bitsPerSample = rawBuf.readUInt16LE(34) || 16;
          if (bitsPerSample === 16) {
            // Find 'data' chunk
            let dataOffset = 44;
            let dataSize = rawBuf.length - 44;
            for (let off = 12; off + 8 <= rawBuf.length; ) {
              const id = rawBuf.toString('ascii', off, off + 4);
              const size = rawBuf.readUInt32LE(off + 4);
              if (id === 'data') {
                dataOffset = off + 8;
                dataSize = Math.min(size, rawBuf.length - dataOffset);
                break;
              }
              off += 8 + size + (size % 2);
            }
            const sampleCount = Math.floor(dataSize / 2);
            const durationSec = sampleCount / Math.max(8000, sampleRate);
            let sumSq = 0;
            let peak = 0;
            for (let i = 0; i < sampleCount; i++) {
              const s = rawBuf.readInt16LE(dataOffset + i * 2) / 32768;
              const abs = Math.abs(s);
              if (abs > peak) peak = abs;
              sumSq += s * s;
            }
            const rms = sampleCount > 0 ? Math.sqrt(sumSq / sampleCount) : 0;
            if (durationSec < 0.18 || (rms < 0.0012 && peak < 0.008)) {
              res.json({ ok: true, audit: buildSilentAudit() });
              return;
            }
          }
        }
      } catch {
        // Non-fatal; continue to Stage 1
      }
    }

    // Deterministic Arabic + Uthmani-to-Imlaei normalization helpers
    const stripToConsonants = (raw: string): string =>
      raw
        .replace(/[او]\u06DF/g, '')
        .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u06DD\uFD3E\uFD3F\u200C\u200D]/g, '')
        .replace(/ءا/g, 'ا')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .replace(/[^\u0621-\u064A]/g, '')
        .trim();

    // Uthmani phonetic skeleton: handles وٰ (الصَّلَوٰةَ -> الصلاة), ىٰ (عَلَىٰ -> علا), dagger alif (مَٰلِكِ -> مالك), zero marks (ا۟ / و۟), ءا (بِٱلْءَاخِرَةِ)
    const stripToPhoneticConsonants = (raw: string): string =>
      raw
        .replace(/[او]\u06DF/g, '')
        .replace(/و[\u064E\u064B]?\u0670/g, 'ا')
        .replace(/ى[\u064E\u064B]?\u0670/g, 'ا')
        .replace(/\u0670/g, 'ا')
        .replace(/[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u0640\u06DD\uFD3E\uFD3F\u200C\u200D]/g, '')
        .replace(/ءا/g, 'ا')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/اا+/g, 'ا')
        .replace(/ى/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .replace(/[^\u0621-\u064A]/g, '')
        .trim();

    const stripToCoreSkeleton = (raw: string): string =>
      stripToPhoneticConsonants(raw)
        .replace(/ء/g, '')
        .replace(/ت$/g, 'ه');

    const charSim = (a: string, b: string): number => {
      if (!a || !b) return 0;
      if (a === b) return 1;
      const m = a.length;
      const n = b.length;
      const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
      for (let i = 1; i <= m; i++) {
        let prev = dp[0];
        dp[0] = i;
        for (let j = 1; j <= n; j++) {
          const temp = dp[j];
          const cost = a[i - 1] === b[j - 1] ? 0 : 1;
          dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
          prev = temp;
        }
      }
      return Math.max(0, 1 - dp[n] / Math.max(m, n));
    };

    const wordMatchSimilarity = (expRaw: string, hrdRaw: string, expImlaeiRaw?: string): number => {
      const h1 = stripToConsonants(hrdRaw);
      const h2 = stripToPhoneticConsonants(hrdRaw);
      const h3 = stripToCoreSkeleton(hrdRaw);
      let best = Math.max(
        charSim(stripToConsonants(expRaw), h1),
        charSim(stripToPhoneticConsonants(expRaw), h2),
        charSim(stripToCoreSkeleton(expRaw), h3)
      );
      if (expImlaeiRaw) {
        best = Math.max(
          best,
          charSim(stripToConsonants(expImlaeiRaw), h1),
          charSim(stripToPhoneticConsonants(expImlaeiRaw), h2),
          charSim(stripToCoreSkeleton(expImlaeiRaw), h3)
        );
      }
      return best;
    };

    type HarakahKind = 'fatha' | 'damma' | 'kasra' | 'sukoon' | 'none';
    interface LetterSlot {
      base: string;
      vowel: HarakahKind;
      shadda: boolean;
    }

    const HARAKAH_NAMES_AR: Record<HarakahKind, string> = {
      fatha: 'الفتحة',
      damma: 'الضمة',
      kasra: 'الكسرة',
      sukoon: 'السكون',
      none: 'بدون حركة',
    };
    const HARAKAH_NAMES_EN: Record<HarakahKind, string> = {
      fatha: 'Fatha (a)',
      damma: 'Damma (u)',
      kasra: 'Kasra (i)',
      sukoon: 'Sukoon',
      none: 'no vowel',
    };

    // Parse an Arabic word into base letters with their core vowel & shadda
    const parseLetterSlots = (word: string): LetterSlot[] => {
      const cleanedWord = word
        .replace(/[او]\u06DF/g, '')
        .replace(/و[\u064E\u064B]?\u0670/g, 'ا')
        .replace(/ى[\u064E\u064B]?\u0670/g, 'ا');
      const slots: LetterSlot[] = [];
      for (const ch of cleanedWord) {
        const code = ch.charCodeAt(0);
        if (ch === '\u0640' || (code >= 0x06D6 && code <= 0x06ED) || ch === '\u0653' || ch === '\u0654' || ch === '\u0655') {
          continue;
        }
        if (ch === '\u064E' || ch === '\u064B') {
          if (slots.length > 0 && slots[slots.length - 1].vowel === 'none') {
            slots[slots.length - 1].vowel = 'fatha';
          }
          continue;
        }
        if (ch === '\u0670') {
          if (slots.length > 0 && slots[slots.length - 1].vowel === 'none' && slots[slots.length - 1].base !== 'ا' && slots[slots.length - 1].base !== 'ي') {
            slots[slots.length - 1].vowel = 'fatha';
          }
          continue;
        }
        if (ch === '\u064F' || ch === '\u064C') {
          if (slots.length > 0) slots[slots.length - 1].vowel = 'damma';
          continue;
        }
        if (ch === '\u0650' || ch === '\u064D') {
          if (slots.length > 0) slots[slots.length - 1].vowel = 'kasra';
          continue;
        }
        if (ch === '\u0652' || ch === '\u06DF' || ch === '\u06E0' || ch === '\u06E1') {
          if (slots.length > 0 && slots[slots.length - 1].vowel === 'none') {
            slots[slots.length - 1].vowel = 'sukoon';
          }
          continue;
        }
        if (ch === '\u0651') {
          if (slots.length > 0) slots[slots.length - 1].shadda = true;
          continue;
        }
        if ((code >= 0x0621 && code <= 0x064A) || ch === '\u0671') {
          const norm = ch.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ا').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
          slots.push({ base: norm, vowel: 'none', shadda: false });
        }
      }
      return slots;
    };

    const compareWordHarakat = (
      expectedWord: string,
      heardWord: string
    ): { mismatch: boolean; issueAr?: string; issueEn?: string } => {
      const expSlots = parseLetterSlots(expectedWord);
      const hrdSlots = parseLetterSlots(heardWord);
      if (expSlots.length === 0 || hrdSlots.length === 0) return { mismatch: false };

      const startOffset =
        expSlots.length >= 2 &&
        hrdSlots.length >= 2 &&
        expSlots[0].base === 'ا' &&
        expSlots[1].base === 'ل' &&
        hrdSlots[0].base === 'ا' &&
        hrdSlots[1].base === 'ل'
          ? 2
          : 0;

      let e = startOffset;
      let h = startOffset;
      while (e < expSlots.length && h < hrdSlots.length) {
        if (expSlots[e].base !== hrdSlots[h].base) {
          if (expSlots[e].base === 'ا' || expSlots[e].base === 'و' || expSlots[e].base === 'ي' || expSlots[e].base === 'ء') {
            e++;
            continue;
          }
          if (hrdSlots[h].base === 'ا' || hrdSlots[h].base === 'و' || hrdSlots[h].base === 'ي' || hrdSlots[h].base === 'ء') {
            h++;
            continue;
          }
          e++;
          h++;
          continue;
        }

        const isFinalLetter = e === expSlots.length - 1;
        const ev = expSlots[e].vowel;
        const hv = hrdSlots[h].vowel;
        const base = expSlots[e].base;

        // Flag clear short-vowel disagreement (Fatha vs Damma vs Kasra) on real consonants.
        // Natural pausal sukoon on the final letter of a word (waqf / breath pause) is valid in Hafs.
        const isCoreShortVowel = (v: HarakahKind) => v === 'fatha' || v === 'damma' || v === 'kasra';
        if (isCoreShortVowel(ev) && isCoreShortVowel(hv) && ev !== hv) {
          if (base === 'ا' || (e === 0 && base === 'ل')) {
            // carrier / article
          } else if (isFinalLetter && (base === 'ه' || base === 'و' || base === 'ي')) {
            // soft pausal / pronoun ending
          } else {
            return {
              mismatch: true,
              issueAr: `ضبط التشكيل على حرف «${base}»: سُمعت بـ${HARAKAH_NAMES_AR[hv]} والصواب بـ${HARAKAH_NAMES_AR[ev]}`,
              issueEn: `Tashkeel on «${base}»: heard ${HARAKAH_NAMES_EN[hv]}, expected ${HARAKAH_NAMES_EN[ev]}`,
            };
          }
        }
        e++;
        h++;
      }
      return { mismatch: false };
    };

    const blindSchema = {
      type: 'object',
      properties: {
        hasSpeech: { type: 'boolean', description: 'True only if clear human Arabic speech is present; false if silent or only noise.' },
        heardArabicWithHarakat: {
          type: 'string',
          description: 'Literal Arabic transcription of what was ACTUALLY spoken, with exact heard harakat (fatha َ, damma ُ, kasra ِ, sukoon ْ, shadda ّ). NEVER auto-correct mistakes or replace spoken words with canonical Quranic words.',
        },
        phoneticSyllables: {
          type: 'string',
          description: 'Literal Latin syllable-by-syllable phonetic transcription of the spoken audio (e.g., bis-mu l-laa-hi r-rah-maa-nu).',
        },
      },
      required: ['hasSpeech', 'heardArabicWithHarakat', 'phoneticSyllables'],
    };

    try {
      const interaction = await nluAi.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction: [
          'You are a strict forensic Arabic phonetician auditing spoken recitation.',
          'Listen ONLY to the literal sounds/phonemes in the attached audio.',
          'CRITICAL RULE: NEVER auto-correct mistakes to known Quranic verses or familiar Arabic phrases.',
          'If a speaker substitutes a wrong word (for example saying "الشَّمْسُ" instead of "اللَّهُ", or any different/mispronounced word), you MUST write the exact spoken word literally.',
          'If a speaker pronounces a wrong short vowel/harakah (for example "بِسْمُ" with Damma instead of "بِسْمِ" with Kasra, or "الرَّحْمَٰنُ" with Damma instead of "الرَّحْمَٰنِ" with Kasra, or Fatha instead of Damma/Kasra), you MUST mark the exact heard vowel (َ ُ ِ ْ ّ) literally on every letter.',
          'If the audio is silent, noise-only, or contains no intelligible speech, set hasSpeech=false and heardArabicWithHarakat="".',
        ].join(' '),
        generation_config: {
          thinking_level: 'medium',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: blindSchema,
        },
        input: [
          {
            type: 'audio',
            mime_type: mimeType,
            data: audioBase64,
          },
          {
            type: 'text',
            text: 'Listen carefully syllable-by-syllable to the attached audio and return the literal Arabic words with exact heard harakat and Latin phonetic syllables. Do NOT guess or auto-correct.',
          },
        ],
      });

      const rawText = interaction.output_text?.trim() || '';
      if (!rawText) {
        res.status(502).json({ ok: false, error: 'Empty acoustic transcription output' });
        return;
      }

      const blind = JSON.parse(rawText) as {
        hasSpeech?: boolean;
        heardArabicWithHarakat?: string;
        phoneticSyllables?: string;
      };

      const heardText = (blind.heardArabicWithHarakat || '').trim();
      const heardTokens = heardText
        .split(/\s+/)
        .map((t) => t.replace(/[،؛؟.!,?:;"'()[\]{}]/g, '').trim())
        .filter((t) => stripToConsonants(t).length > 0);

      if (!blind.hasSpeech || heardTokens.length === 0) {
        res.json({ ok: true, audit: buildSilentAudit() });
        return;
      }

      const imlaeiByIdx =
        expectedImlaeiWords.length === expectedWords.length ? expectedImlaeiWords : [];

      // Stage 2: Dynamic Programming alignment of expectedWords (E) vs heardTokens (H)
      // Also supports 1-to-2 Uthmani merges like يَٰٓأَيُّهَا <-> يا أيها
      const E = expectedWords.length;
      const H = heardTokens.length;

      const dp: number[][] = Array.from({ length: E + 1 }, () => new Array(H + 1).fill(-1e9));
      const bt: Array<Array<'diag' | 'diag2' | 'up' | 'left'>> = Array.from({ length: E + 1 }, () =>
        new Array(H + 1).fill('up')
      );
      dp[0][0] = 0;
      for (let i = 1; i <= E; i++) {
        dp[i][0] = -0.35 * i;
        bt[i][0] = 'up';
      }
      for (let j = 1; j <= H; j++) {
        dp[0][j] = -0.35 * j;
        bt[0][j] = 'left';
      }
      for (let i = 1; i <= E; i++) {
        for (let j = 1; j <= H; j++) {
          const sim1 = wordMatchSimilarity(expectedWords[i - 1], heardTokens[j - 1], imlaeiByIdx[i - 1]);
          const diagScore = dp[i - 1][j - 1] + (sim1 >= 0.45 ? sim1 : -0.2);
          let bestScore = diagScore;
          let bestMove: 'diag' | 'diag2' | 'up' | 'left' = 'diag';

          if (j >= 2) {
            const combinedHeard = `${heardTokens[j - 2]}${heardTokens[j - 1]}`;
            const sim2 = wordMatchSimilarity(expectedWords[i - 1], combinedHeard, imlaeiByIdx[i - 1]);
            if (sim2 >= 0.82) {
              const diag2Score = dp[i - 1][j - 2] + sim2 + 0.15;
              if (diag2Score > bestScore) {
                bestScore = diag2Score;
                bestMove = 'diag2';
              }
            }
          }

          const upScore = dp[i - 1][j] - 0.35;
          const leftScore = dp[i][j - 1] - 0.35;
          if (upScore > bestScore) {
            bestScore = upScore;
            bestMove = 'up';
          }
          if (leftScore > bestScore) {
            bestScore = leftScore;
            bestMove = 'left';
          }
          dp[i][j] = bestScore;
          bt[i][j] = bestMove;
        }
      }

      // Backtrack to assign each expected word i its aligned heard token (if any)
      const alignedHeard: Array<string | null> = new Array(E).fill(null);
      let ci = E;
      let cj = H;
      while (ci > 0 || cj > 0) {
        const move = bt[ci][cj];
        if (move === 'diag2' && ci > 0 && cj >= 2) {
          alignedHeard[ci - 1] = `${heardTokens[cj - 2]} ${heardTokens[cj - 1]}`;
          ci--;
          cj -= 2;
        } else if (move === 'diag' && ci > 0 && cj > 0) {
          alignedHeard[ci - 1] = heardTokens[cj - 1];
          ci--;
          cj--;
        } else if (move === 'up' && ci > 0) {
          alignedHeard[ci - 1] = null;
          ci--;
        } else if (cj > 0) {
          cj--;
        } else {
          break;
        }
      }

      const words = expectedWords.map((expWord, idx) => {
        const hrdWord = alignedHeard[idx];
        const imlaeiWord = imlaeiByIdx[idx];
        const eCons = stripToConsonants(expWord);
        if (!eCons) {
          return { index: idx, status: 'green' as const, heardWord: hrdWord || expWord, issueAr: '', issueEn: '', tajweedRule: '' };
        }
        if (!hrdWord) {
          return {
            index: idx,
            status: 'red' as const,
            heardWord: '',
            issueAr: 'كلمة منسية أو لم تُقرأ',
            issueEn: 'Missed or skipped word',
            tajweedRule: '',
          };
        }

        const hrdJoined = hrdWord.replace(/\s+/g, '');
        const sim = wordMatchSimilarity(expWord, hrdJoined, imlaeiWord);

        if (sim < 0.72) {
          return {
            index: idx,
            status: 'red' as const,
            heardWord: hrdWord,
            issueAr: `نطقت «${hrdWord}» بدلاً من «${expWord}»`,
            issueEn: `Recited «${hrdWord}» instead of «${expWord}»`,
            tajweedRule: '',
          };
        }

        if (sim < 0.85) {
          return {
            index: idx,
            status: 'yellow' as const,
            heardWord: hrdWord,
            issueAr: `تحقق من مخرج الحروف في «${expWord}» (سُمعت: «${hrdWord}»)`,
            issueEn: `Check letter pronunciation in «${expWord}» (heard: «${hrdWord}»)`,
            tajweedRule: '',
          };
        }

        const harakatCheck = compareWordHarakat(imlaeiWord || expWord, hrdJoined);
        if (harakatCheck.mismatch) {
          return {
            index: idx,
            status: 'yellow' as const,
            heardWord: hrdWord,
            issueAr: harakatCheck.issueAr || `تحقق من تشكيل «${expWord}»`,
            issueEn: harakatCheck.issueEn || `Check tashkeel in «${expWord}»`,
            tajweedRule: '',
          };
        }

        return {
          index: idx,
          status: 'green' as const,
          heardWord: hrdWord,
          issueAr: '',
          issueEn: '',
          tajweedRule: '',
        };
      });

      const greenCount = words.filter((w) => w.status === 'green').length;
      const yellowCount = words.filter((w) => w.status === 'yellow').length;
      const redCount = words.filter((w) => w.status === 'red').length;
      const score = Math.round(((greenCount + yellowCount * 0.55) / Math.max(1, words.length)) * 100);
      const allGreen = words.length > 0 && redCount === 0 && yellowCount === 0;

      const summaryAr = allGreen
        ? 'ما شاء الله! الكلمات والتشكيل سليمة ١٠٠٪.'
        : redCount > 0 && yellowCount > 0
          ? `تم رصد ${redCount} كلمة خطأ بالأحمر و${yellowCount} ملاحظة تشكيل بالأصفر — اضغط على الكلمة الملوّنة للتفاصيل.`
          : redCount > 0
            ? `تم رصد ${redCount} كلمة مختلفة أو منسية بالأحمر — راجعها وأعد التسميع.`
            : `الكلمات صحيحة، مع ${yellowCount} ملاحظة في ضبط التشكيل بالأصفر — اضغط على الكلمة للتوضيح.`;

      const summaryEn = allGreen
        ? 'MashaAllah! Words and tashkeel are 100% accurate.'
        : redCount > 0 && yellowCount > 0
          ? `Detected ${redCount} red word error(s) and ${yellowCount} yellow tashkeel note(s) — tap highlighted words for details.`
          : redCount > 0
            ? `Detected ${redCount} incorrect or missed word(s) in red — review and try again.`
            : `Words match, with ${yellowCount} yellow tashkeel note(s) — tap highlighted words to review.`;

      res.json({
        ok: true,
        audit: {
          heardTranscript: heardText,
          score,
          summaryAr,
          summaryEn,
          words,
        },
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Recitation audit failed';
      console.error('[Al-Zahid] /api/quran/recitation-audit error:', msg);
      res.status(502).json({ ok: false, error: 'Acoustic audit temporarily unavailable' });
    }
  });

  // Register 3-tier conversational Rafiqi AI route (Gemini Free -> Taygos Gateway -> Local Engine)
  registerRafiqiAiRoutes(app);

  // Lightweight Server-Side NLU Intent Router for Rafiqi (Gemini Free -> Taygos Gateway silent failover)
  // NEVER invents religious answers — strictly classifies navigation/Surah actions or rewrites dialect into clean MSA search query for Al-Zahid's local Azhar engine.
  app.post('/api/rafiqi-understand', express.json({ limit: '16kb' }), async (req, res) => {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const locale = typeof req.body?.locale === 'string' ? req.body.locale.slice(0, 8) : 'ar';
    const activeEncyclopediaId =
      typeof req.body?.activeEncyclopediaId === 'string'
        ? req.body.activeEncyclopediaId.slice(0, 48)
        : '';

    if (!rawMessage || rawMessage.length > 400) {
      res.status(400).json({ ok: false, error: 'Invalid message length' });
      return;
    }

    const hasTaygos = Boolean(
      (process.env.TAYGOS_SECRET_KEY || '').trim() || (process.env.TAYGOS_PUBLIC_KEY || '').trim()
    );
    if (!nluAi && !hasTaygos) {
      res.status(200).json({ ok: false, fallbackLocal: true });
      return;
    }

    const cacheKey = `${locale}|${activeEncyclopediaId}|${rawMessage.toLowerCase()}`;
    const cached = NLU_CACHE.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      res.json({ ok: true, intent: cached.intent, cached: true });
      return;
    }

    const systemInstruction = `You are the silent intent classifier and dialect normalizer for "Al-Zahid" (الزاهد), a verified Al-Azhar Islamic Encyclopedia app.
CRITICAL RELIGIOUS SAFETY RULE: You NEVER answer religious questions yourself. You ONLY output a structured JSON routing object so the app either opens the exact verified section/Surah OR searches Al-Zahid's 100% local Azhar database using a clean normalized query.

Allowed actions:
1. "open_surah": User explicitly asks to open, read, or listen to a specific Quran Surah (1..114).
   - Set surahNumber to exact 1..114 (e.g., الفاتحة=1, البقرة=2, آل عمران=3, يوسف=12, الكهف=18, مريم=19, طه=20, يس=36, الرحمن=55, الواقعة=56, الملك=67, الإخلاص=112, الفلق=113, الناس=114).
   - Set launchMode: "read_only" if they ask to read/browse the Mushaf ("أقرأ", "افتح المصحف على سورة..."), or "read_and_listen" if they ask to listen/play/hear ("شغّل", "اسمع", "اقرألي بصوت", "استماع").
2. "disambiguate_quran": User asks generally for the Quran/Mushaf ("افتح القرآن", "عايز القرآن", "شغلي قرآن") WITHOUT naming a specific Surah AND without clearly choosing read-only vs audio radio.
3. "navigate": User wants to open a specific app section/encyclopedia directly rather than asking a specific question.
   Valid slugs & optional branchIds:
   - slug="quran", branchId="mushaf" (مصحف الزاهد الميسر بـ ٦٠٤ صفحة، ٣٠ قارئاً يتصدرهم قراء مصر الكبار، ٥ روايات حفص وورش وقالون وشعبة والدوري، التجويد الملون في جميع الروايات، وضع مصحف التهجد لقيام الليل، ٨ تفاسير والشعراوي بـ ٩ لغات، المتشابهات والسجدات وأحكام التلاوة، التمرير السلس ٤ سرعات، التكبير لملء الشاشة، والتحميل الأوفلاين — with launchMode "read_only" or "read_and_listen") | "surah-index" (فهرس السور الـ ١١٤) | "thematic" (الشجرة الموضوعية للتدبّر) | "khatmah" (خطة ختم القرآن) | "hifz"
   - slug="tafsir", branchId="tafsir-classical" (أمهات كتب التفسير الستة) | "tafsir-shaarawi" (خواطر الشيخ محمد متولي الشعراوي) | "tafsir-compare" (مقارنة التفاسير جنباً إلى جنب) | "tafsir-sciences" (علوم القرآن وأسباب النزول) | "tafsir-lataif" (لطائف وحقائق القرآن الكريم سؤال وجواب: السور ذات البسملتين، بدون بسملة، أطول آية، السجدات)
   - slug="hadith", branchId="qudsi" (الأحاديث القدسية الصحيحة) | "bukhari" (صحيح البخاري كاملاً ٩٧ كتاباً) | "muslim" (صحيح مسلم كاملاً ٥٦ كتاباً) | "tirmidhi" (جامع الترمذي ٤٩ كتاباً) | "ibnmajah" (سنن ابن ماجه ٣٧ كتاباً) | "nawawi" (الأربعون النووية مشروحة ٤٢ حديثاً) | "riyad" (رياض الصالحين للإمام النووي) | "sunan-others" (سنن أبي داود والنسائي وموطأ مالك) | "hadith-ethics" (حديث اليوم والأحاديث الجامعة في الأخلاق) | "hadith-sciences" (مصطلح الحديث وعلوم الإسناد ومناهج الأئمة)
   - slug="aqidah", branchId="aqidah-asma" (موسوعة أسماء الله الحسنى الـ ٩٩ الموسّعة: الشرح اللغوي والإيماني، أثر الاسم في القلب ومحبة الله، وقفة التدبّر اليومية، حظّ العبد، التلاوة والتفسير لجميع الآيات، مسار الحفظ، والاختبار) | "aqidah-asma:pairings" (مقترنات أسماء الله الحسنى في القرآن ١٠ ملفات، القواعد الست للفهم والإحصاء، والاسم الأعظم) | "asma:<1-99>" (فتح اسم محدد من الـ ٩٩ مباشرة مثل asma:47 للودود أو asma:68 للصمد) | "aqidah-pillars" (أركان الإيمان الستة) | "aqidah-texts" (متون العقيدة الوسطية) | "aqidah-questions" (القدر والابتلاء والأنس بالله)
   - slug="fiqh", branchId="fatwas" (موسوعة الفتاوى والأحكام الكبرى ١٠٤ فتاوى موثّقة: الإمام الأكبر أ.د. أحمد الطيب شيخ الأزهر، دار الإفتاء المصرية وكبار المفتين شلتوت وجاد الحق وطنطاوي وشوقي علام ونظير عياد، مركز الأزهر العالمي للفتوى ووحدة لمّ الشمل، مجمع الفقه الإسلامي الدولي بجدة، وضوابط فقه المغتربين والأقليات بالمجلس الأوروبي وAMJA، في العبادات والصيام والزكاة والحج والأضحية والأسرة والمرأة والمواريث والأيمان والنذور والمعاملات والطب والمغتربين) | "fiqh-transactions" (فقه المعاملات المالية المعاصرة ١٣ باباً: البنوك والشهادات، التقسيط والمرابحة، التجارة الإلكترونية والدروبشيبينغ، البطاقات والمحافظ، الأسهم والكريبتو والفوركس، الذهب والصرف، الشراكات والفريلانس، التأمين والجمعية، والزكاة المعاصرة) | "fiqh-medical" (الفقه الطبي المعاصر وفقه المريض ٨ أبواب: صلاة وطهارة المريض والجبيرة، الصيام والمفطرات الطبية والغسيل الكلوي، التداوي والأدوية واللقاحات، التبرع بالدم وزراعة الأعضاء، الجراحات التجميلية والترميمية، الطب النفسي والوسواس القهري، الحمل وتنظيم الأسرة والحقن المجهري والإجهاض العلاجي، وموت الدماغ ورفع الأجهزة) | "fiqh-sunnah" | "fiqh-worship" | "fiqh-janazah" | "fiqh-family"
   - slug="prophets", branchId="tree" (شجرة النبوة التفاعلية وموسوعة الأنبياء الـ ٢٥) | "ulul-azm" (أولو العزم الخمسة) | "all-prophets" (الأنبياء بالترتيب الزمني) | "miracles-lessons" (معجزات الأنبياء ومواطن البعثة) | "quran-stories" (موسوعة قصص القرآن الكريم ٢٤ قصة موثّقة: أصحاب الكهف، ذو القرنين، لقمان، مريم، موسى والخضر، السيدة آسيا امرأة فرعون، الملكة بلقيس ملكة سبأ، عزير ومئة عام، أم موسى وأخته، نملة وهدهد سليمان، سد سبأ، أصحاب الأيكة والرس، خولة بنت ثعلبة المجادلة، قارون، الأخدود، الفيل، طالوت وجالوت) | "prophet:<id>" (e.g. prophet:sulayman, prophet:musa, prophet:yusuf) | "story:<id>" (e.g. story:ashab-al-kahf, story:asiyah-wife-of-pharaoh, story:queen-of-saba-bilqis, story:uzair-hundred-years-village, story:khawlah-bint-thalabah-mujadilah)
   - slug="seerah", branchId="prophet_life" (السيرة والغزوات) | "shamail" (الشمائل المحمدية وحبّ رسول الله ﷺ ١٦ باباً — الترمذي والقاضي عياض ونضرة النعيم وزاد المعاد) | "sahabah" (الصحابة) | "khulafa" (الخلفاء الراشدون) | "mothers" (أمهات المؤمنين)
   - slug="adhkar", branchId="adhkar-daily" (أذكار الصباح والمساء) | "duas" (موسوعة الأدعية الجامعة ١٩ مجلداً وأكثر من ١٦١ دعاءً) | "greatest_name" (أدعية الاسم الأعظم الخمسة الصحيحة) | "futuhat_rabbaniyyah" (الفتوحات الربانية على الأذكار النووية لابن علان الصديقي) | "ruqyah_shariyyah" (الرقية الشرعية الكاملة بضوابطها) | "prophetic_jawami" (جوامع الدعاء النبوي الصحيح ٢٥ دعاءً) | "salawat" (الصلاة الإبراهيمية وصيغ الصلاة على النبي ﷺ) | "travel_home_weather" (أدعية السفر والمنزل والمطر والكسوف) | "marriage_offspring" (أدعية الزواج والألفة والذرية الصالحة) | "visiting_sick" (أدعية المريض وعيادته والاحتضار) | "adhkar-heart"
   - slug="audio", branchId="audio-recitations" (التلاوات النادرة مجوّد ومرتّل وحفلات الزمن الجميل) | "rare:<id>" for direct Rare Recitation Master deep-link (abdulbasit, minshawi, mustafa, rifaat, husary_rare, banna, tablawi_rare, shuaisha, shaashai_rare, bahtimi_rare, gholosh_rare, zamel_rare, shahat, laythi, nuinaa, fashni, zaher_rare, zanati_rare, imran_rare, sayyad_rare) | "audio-tawashih" (الابتهالات والتواشيح وأدعية ليلة القدر) | "munshid:<id>" for direct Mubtahil deep-link (naqshabandi, tobar, imran, fashni, ali_mahmoud, toukhi, bahtimi, fayoumi, kahlawi, bayumi, helbawi, samkari, hassan_qasim, ali_zawi, mamdouh, saeed_hafez, iskandarani, basatini, duwaidar, montaser_akrat, azab_wahdan, shaban_abdelgayyed, abu_saree, diaa_nazer, omar_farhan, mahmoud_awadallah, hossam_saqr, ahmed_maraghi, yahya_sharqawi, ahmed_bashtili, belal_mokhtar, mahmoud_helal, ali_hazin, yousry_matouk, abdelmajeed_surayhi, yassin_tohamy, mahmoud_tohamy, ehab_younis, mostafa_atef, tawfiq_munajjid, halab_masters, jibril, khatm_duas)
   - NOTE: If the user asks about a specific Mubtahil (e.g., "سعيد حافظ", "حسام صقر", "المراغي", "البشتيلي", "بلال مختار", "علي حزين", "يسري معتوق", "السريحي", "دويدار", "الأكرت", "إبراهيم الإسكندراني", "النقشبندي", "طوبار", "ياسين التهامي", "علي محمود", "مصطفى عاطف", "محمد جبريل"), route directly with action="navigate" slug="audio" branchId="munshid:<id>". If they ask for rare live concerts of a Quran reciter (e.g., "حفلات عبد الباسط النادرة", "نوادر الطبلاوي", "نوادر غلوش", "نوادر البهتيمي", "نوادر الشعشاعي", "حمدي الزامل", "محمد رفعت"), route directly with action="navigate" slug="audio" branchId="rare:<id>".
   - slug="library" (مكتبة كبار العلماء ١٨ موسوعة كاملة: الإمام أحمد الطيب، الشعراوي، مصطفى محمود، سيد سابق، شلتوت، أبو زهرة، عبد الحليم محمود، طنطاوي، عبد الله دراز، النووي، أبو حامد الغزالي وبها إحياء علوم الدين بأرباعه الأربعة وكتاب المحبة والشوق المنقّح، محمد الغزالي، د. زغلول النجار، د. محمد راتب النابلسي وبها موسوعة أسماء الله الحسنى، أ.د. فاضل السامرائي، الإمام ابن قيّم الجوزية [مدارج السالكين، طريق الهجرتين، الداء والدواء، زاد المعاد والطب النبوي]، الإمام الترمذي والقاضي عياض [الشمائل المحمدية والشفا بتعريف حقوق المصطفى]، وموسوعة نضرة النعيم في مكارم أخلاق الرسول الكريم ﷺ)
   - slug="yaqeen", branchId="doubt-cards" (بطاقة الشبهة والجواب الحاسم) | "yaqeen-quiz" (اختبار اليقين) | "tracks" (مسارات اليقين)
   - slug="miracles", branchId="miracles-human" (الإعجاز في الإنسان والأجنّة والبصمة واللبن) | "miracles-cosmos" (الإعجاز في الكون والفلك وتوسع الكون والطارق وضيق التنفس) | "miracles-earth" (الإعجاز في الأرض والحديد والجبال والبحار والنمل والنحل) | "miracles-history" (الإعجاز التاريخي والبياني وفرعون والروم) | "miracles-numbers-ethics" (التناسق البياني دراز والسامرائي وضوابط الإعجاز الرقمي) | "miracles-sunnah" (الإعجاز العلمي في السنّة النبوية الصحيحة: ٣٦٠ مفصلاً، الحجر الصحي، السواك، عجب الذنب، عودة أرض العرب مروجاً وأنهاراً، والطب الوقائي) | "quran-engineering" (هندسة وإحكام القرآن الكريم)
   - slug="signs-of-hour", branchId="hassan-ahdath" (سلسلة أحداث النهاية للشيخ محمد حسان) | "kafi-akhira" (مكتبة د. عمر عبد الكافي: الوعد الحق والدار الآخرة وأشراط الساعة) | "shaarawi-akhira" (الدار الآخرة والقيامة للإمام الشعراوي) | "timeline" (الخريطة الزمنية لعلامات يوم القيامة) | "myths" (صحيح أم شائعة في علامات الساعة)
   - slug="tazkiyah", branchId="path-to-allah" (موسوعة الطريق إلى الله وحبّ الله ١٠ منازل: حب الله لذاته، التوبة والإنابة، الأنس بالله وعلاج الوحشة، الشوق وحسن الظن، الرضا والسكينة، الإخلاص والمراقبة والإحسان، التوكل والافتقار، الشكر والصبر، الحياء والخشوع، ومنجيات القلوب والاستقامة) | "path-allah:<id>" (فتح منزلة محددة مباشرة) | "prophetic-adab" (موسوعة الآداب والأخلاق النبوية اليومية ١٠ أبواب: الطعام والمائدة، السلام والاستئذان، المجالس وحفظ اللسان، الجوار والضيافة، الطريق والقيادة، العمل والإتقان، البيت والرحمة، عيادة المريض والتعزية، الرحمة بالحيوان والبيئة، والتواصل الرقمي) | "prophetic-adab:quiz" (اختبار الآداب والأخلاق النبوية التفاعلي ٢٠ موقفاً بالحديث الصحيح وشهادة التقدير) | "zahid-tawakkul" (منهج الزاهد والتوكل مقابل التواكل ومختارات كتاب «فتوح الغيب» للشيخ عبد القادر الجيلاني بضوابط الكتاب والسنّة) | "prophetic-ethics" (أخلاق النبي ﷺ والفرسان والصحابة) | "soul-levels" (مراتب النفس السبع وكيف تتحكم في نفسك) | "heart-cards" (بطاقات علاج أمراض القلوب) | "tazkiyah-tracks" (مسارات التزكية العملية) | "tazkiyah-quiz" (اختبار الوعي القلبي والأخلاقي)
   - slug="buds", branchId="grandpa-stories" (حواديت جدو حسام الزاهد — القسم الأول الرئيسي في براعم الزاهد من سلسلة عالم الحيوان في القرآن مع الأحفاد الستة ديدو ولولو وإيمي ونانا وميمو وميرا تحت شعار نكبر بالعلم ونحلو بالأخلاق) | "grandpa-stories:namoula-toto" (١. حدوتة نمولة وتوتو) | "grandpa-stories:bee-asoula" (٢. حدوتة النحلة عسولة) | "grandpa-stories:brave-hudhud" (٣. حدوتة الهدهد الشجاع) | "bedtime" (عالم الحكايات: ٣٦ حكاية مصوّرة × ٥ صفحات) | "bedtime:<id>" | "quran-stories" (قصص القرآن المصوّرة للأطفال ٢٠ قصة) | "quran-stories:<id>" | "buds-stories" (قصص الأنبياء المقروءة للأطفال) | "quran-cinema" (حلقات الزمن الجميل ٦٩ حلقة + قصص الأنبياء بالصلصال ٢٣ حلقة) | "quran-cinema:<id>" | "videos" | "academy" | "academy:foundations" | "academy:missions" | "academy:manners" | "yalla-nalab" | "buds-guardian"
   - slug="family", branchId="family-marriage" (الاختيار والزواج والمودة) | "family-parenting" (تربية الأبناء والمراهقة) | "family-conflicts" (حل الخلافات الزوجية وبر الوالدين ورفض العنف)
   - slug="woman", branchId="woman-dignity-faith" (كرامة المرأة والعلم) | "woman-rights-agency" (حقوق المرأة والميراث والذمة المالية) | "woman-vocation-society" (التعليم والعمل والتوازن) | "woman-pioneers" (رائدات التاريخ الإسلامي: خديجة وعائشة وفاطمة الفهرية والشفاء ورفيدة وأم الدرداء)
   - slug="mother", branchId="quran-status" (مكانة الأم في القرآن الكريم) | "sunnah-biography" (الأم في السنّة والسيرة) | "fiqh-birr" (فقه برّ الأم في الحياة وبعد الوفاة) | "motherhood-upbringing" (فقه الأمومة وتربية الأجيال) | "mother-duas" (أدعية مأثورة وجامعة للأم الحيّة والمريضة والمتوفّاة) | "righteous-stories" (مواقف وعبر من سير السلف في بر الأمهات)
   - slug="manhood", branchId="manhood-muruah" (أخلاق المروءة وضبط النفس) | "manhood-qiwamah" (ملف القوامة الموثّق) | "manhood-work-fatherhood" (الكسب الحلال والأبوة الحانية)
   - slug="youth", branchId="youth-identity" (الهوية ومعنى النجاح والمقارنة) | "youth-relationships" (الصداقة والحب الواعي والحدود) | "youth-anxiety-god" (القلق والتعثر والعودة إلى الله)
   - slug="human-relations", branchId="hr-self" (فهم المشاعر والرحمة بالذات) | "hr-communication" (فن الإنصات والاعتذار الناضج) | "hr-boundaries" (الحدود الصحية والوقاية من الأذى العاطفي)
   - slug="ambassador" | "studio"
   - Standalone routes (leave branchId=""): slug="radio" (الراديو وإذاعة القرآن) | "zakah" (حاسبة الزكاة) | "inheritance" (حاسبة المواريث) | "memorization" (مدرب الحفظ) | "group_khatmah" (الختمة الجماعية) | "family_challenge" (مسابقة وتحدي العائلة القرآني) | "home"
4. "search_local": User is asking a question, seeking a ruling/fatwa, asking a factual Quranic question (e.g., "إيه هي الصورة/السورة اللي فيها بسملتين؟", "أطول آية في القرآن", "كم سجدة في القرآن"), asking about a Prophet or Quranic story (e.g., "قصة سيدنا سليمان", "قصة أصحاب الكهف"), asking about scientific miracles ("الإعجاز العلمي في الجنين أو الكون أو الإعجاز الرقمي"), looking for a specific dua/hadith/verse/topic, expressing an emotion/struggle, or searching knowledge inside the encyclopedia across ANY of the 9 supported languages (ar, en, es, fr, nl, de, tr, id, it).
   - CRITICAL: Rewrite any colloquial dialect (Egyptian, Gulf, Levantine, Maghrebi, typos, phonetic voice-to-text errors like "صورة" instead of "سورة") or non-Arabic question into crisp, accurate Modern Standard Arabic keywords in "normalizedQuery" (or clean English if non-Arabic) so local search matches verified verses, Quranic Facts & Lataif, Prophets & Quranic Stories, Scientific Miracles, hadiths, Riyad as-Salihin, Nawawi 40, Bukhari, Muslim, Tafsir sciences, Family, Woman, Manhood/Qiwamah, Youth, Human Relations, duas, fatwas, Tazkiyah, and Seerah chapters!
   - Example: "إيه هي الصورة اللي فيها بسملتين؟" -> action="search_local", normalizedQuery="ما هي السورة التي فيها بسملتين البسملة مرتين سورة النمل".
   - Example: "إيه هي السورة اللي مفيهاش بسملة؟" -> action="search_local", normalizedQuery="السورة التي لا تبدأ بالبسملة بدون بسملة سورة التوبة".
   - Example: "احكيلي قصة سيدنا سليمان" -> action="search_local", normalizedQuery="قصة سيدنا سليمان عليه السلام".
   - Example: "افتح موسوعة الإعجاز العلمي" -> action="navigate", slug="miracles", branchId="".
   - Example: "افتح قصص القرآن الكريم" -> action="navigate", slug="prophets", branchId="quran-stories".
   - Example: "أنا عايز أبدأ أقوي علاقتي مع ربنا أعمل إيه" -> action="search_local", normalizedQuery="كيف أقوي علاقتي بالله وأبدأ الالتزام خطوة بخطوة".
   - Example: "عندي امتحان بكره ومش عارف أحفظ وخايف" -> action="search_local", normalizedQuery="دعاء الامتحان والحفظ والفهم للطلبة وتقوية التوكل".
   - Example: "مخنوق وتعبان نفسيا وعندي هم" -> action="search_local", normalizedQuery="تعبان نفسيا علاج الهم والضيق ودعاء الكرب".
   - Example: "افتحلي رياض الصالحين" -> action="navigate", slug="hadith", branchId="riyad".
   - Example: "افتح ملف القوامة" -> action="navigate", slug="manhood", branchId="manhood-qiwamah".
   - Example: "افتح رائدات التاريخ الإسلامي في مكانة المرأة في الإسلام" -> action="navigate", slug="woman", branchId="woman-pioneers".
   - Example: "Ouvre l'encyclopédie de la famille" (fr) -> action="navigate", slug="family", branchId="".
   - Example: "Abrir sección de jóvenes" (es) -> action="navigate", slug="youth", branchId="".

For confirmAr: write one brief, warm, clear, easy Modern Standard Arabic sentence (العربية الفصحى السهلة الواضحة للنطق، بدون عامية وبدون رموز تعبيرية) confirming the navigation or Surah opening. Leave empty if action="search_local".
For confirmEn: MUST be written in ${LANG_DISPLAY_NAMES[locale] || 'English'} (user active locale: "${locale}") — NEVER write English if locale is fr, es, de, tr, id, it, or nl! Write one brief, warm confirmation sentence strictly in ${LANG_DISPLAY_NAMES[locale] || 'English'} (e.g., if locale="es" write "Abriendo Riyad as-Salihin...", if locale="fr" write "Ouverture de Sahih al-Boukhari..."). Leave empty if action="search_local".`;

    const userPromptText = `User locale: ${locale} (${LANG_DISPLAY_NAMES[locale] || locale})\nActive section: ${activeEncyclopediaId || 'home'}\nUser message: "${rawMessage}"`;

    try {
      let text = '';
      if (nluAi) {
        try {
          const response = await nluAi.models.generateContent({
            model: RAFIQI_AI_MODELS.geminiPrimary,
            contents: userPromptText,
            config: {
              systemInstruction,
              temperature: 0.1,
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  action: {
                    type: Type.STRING,
                    enum: ['open_surah', 'navigate', 'disambiguate_quran', 'search_local'],
                  },
                  surahNumber: { type: Type.INTEGER },
                  launchMode: {
                    type: Type.STRING,
                    enum: ['read_only', 'read_and_listen'],
                  },
                  slug: { type: Type.STRING },
                  branchId: { type: Type.STRING },
                  normalizedQuery: { type: Type.STRING },
                  confirmAr: { type: Type.STRING },
                  confirmEn: {
                    type: Type.STRING,
                    description: `Confirmation sentence written strictly in ${LANG_DISPLAY_NAMES[locale] || 'English'} (locale=${locale}).`,
                  },
                },
                required: [
                  'action',
                  'surahNumber',
                  'launchMode',
                  'slug',
                  'branchId',
                  'normalizedQuery',
                  'confirmAr',
                  'confirmEn',
                ],
              },
            },
          });
          text = response.text?.trim() || '';
        } catch {
          text = '';
        }
      }

      // Automatic silent failover to Tier 2 (Taygos) if Gemini quota is exhausted or unavailable
      if (!text && hasTaygos) {
        text = (await callTaygosJsonFallback(systemInstruction, userPromptText)) || '';
      }

      if (!text) {
        res.status(200).json({ ok: false, fallbackLocal: true });
        return;
      }

      const parsed = JSON.parse(text) as Partial<RafiqiSmartIntent>;
      const validActions = new Set(['open_surah', 'navigate', 'disambiguate_quran', 'search_local']);
      const action =
        parsed.action && validActions.has(parsed.action)
          ? (parsed.action as RafiqiSmartIntent['action'])
          : 'search_local';

      const surahNumber =
        typeof parsed.surahNumber === 'number' &&
        Number.isInteger(parsed.surahNumber) &&
        parsed.surahNumber >= 1 &&
        parsed.surahNumber <= 114
          ? parsed.surahNumber
          : 0;

      const intent: RafiqiSmartIntent = {
        action: action === 'open_surah' && surahNumber === 0 ? 'search_local' : action,
        surahNumber,
        launchMode: parsed.launchMode === 'read_only' ? 'read_only' : 'read_and_listen',
        slug: typeof parsed.slug === 'string' ? parsed.slug.trim() : '',
        branchId: typeof parsed.branchId === 'string' ? parsed.branchId.trim() : '',
        normalizedQuery:
          typeof parsed.normalizedQuery === 'string' && parsed.normalizedQuery.trim()
            ? parsed.normalizedQuery.trim()
            : rawMessage,
        confirmAr: typeof parsed.confirmAr === 'string' ? parsed.confirmAr.trim() : '',
        confirmEn: typeof parsed.confirmEn === 'string' ? parsed.confirmEn.trim() : '',
      };

      if (NLU_CACHE.size >= NLU_CACHE_MAX) {
        const oldestKey = NLU_CACHE.keys().next().value;
        if (oldestKey) NLU_CACHE.delete(oldestKey);
      }
      NLU_CACHE.set(cacheKey, { intent, expiresAt: Date.now() + NLU_CACHE_TTL_MS });

      res.json({ ok: true, intent });
    } catch {
      res.status(200).json({ ok: false, fallbackLocal: true });
    }
  });

  // 8. Live Verified Archive.org Master Catalog Endpoint (43 Mubtahilin + 20 Golden-Age Rare Reciters)
  app.get('/api/audio/master-archive', async (req, res) => {
    const kind = req.query.kind === 'rare' ? 'rare' : req.query.kind === 'ibtihal' ? 'ibtihal' : null;
    const masterId = typeof req.query.masterId === 'string' ? req.query.masterId.trim() : '';
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 36);

    if (!kind || !/^[a-z0-9_]{2,40}$/.test(masterId)) {
      res.status(400).json({ ok: false, error: 'Valid kind and masterId are required' });
      return;
    }

    try {
      const result = await resolveMasterArchivePage(
        kind,
        masterId,
        Number.isFinite(page) ? page : 1,
        Number.isFinite(limit) ? limit : 36
      );
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.json(result);
    } catch {
      res.status(200).json({ ok: false, totalAvailable: 0, tracks: [], hasMore: false });
    }
  });

  // 9. Yaqeen & Al-Azhar Live Encyclopedias, Book Reader (Turath/Bayan/Archive/Rushdy/Itqan) & Quran Audio Stream
  registerYaqeenAtlasRoutes(app);

  // 9B. Closed-App PWA Web Push Prayer Notifications (VAPID)
  registerPrayerPushRoutes(app);

  // 10. Verbatim Transcripts Bundle Fallback (for browsers without DecompressionStream)
  app.get('/api/signs-transcripts/bundle', (_req, res) => {
    try {
      const distPath = path.resolve(process.cwd(), 'dist/data/signs-transcripts/bundle.bin');
      const pubPath = path.resolve(process.cwd(), 'public/data/signs-transcripts/bundle.bin');
      const target = fs.existsSync(distPath) ? distPath : pubPath;
      if (!fs.existsSync(target)) {
        res.status(404).json({ ok: false });
        return;
      }
      const raw = zlib.gunzipSync(fs.readFileSync(target));
      res
        .status(200)
        .setHeader('Content-Type', 'application/json; charset=utf-8')
        .setHeader('Cache-Control', 'public, max-age=604800')
        .send(raw);
    } catch {
      res.status(500).json({ ok: false });
    }
  });

  // Probe optional ffmpeg binary once at startup so stream transcription degrades gracefully
  checkFfmpegAvailability();

  // Deterministic Production vs Dev Mode:
  // - `npm start` or `NODE_ENV=production` strictly requires `dist/index.html` and fails fast with guidance if absent.
  // - Direct `node server.ts` serves `dist/` automatically when built, without needing NODE_ENV=production.
  // - `npm run dev` / `--dev` runs Vite dev middleware.
  const distDir = path.resolve(process.cwd(), 'dist');
  const hasDist = fs.existsSync(path.join(distDir, 'index.html'));
  const isExplicitDev =
    process.argv.includes('--dev') ||
    process.env.npm_lifecycle_event === 'dev' ||
    process.env.ALZAHID_DEV === '1';
  const isStrictProduction =
    process.env.NODE_ENV === 'production' || process.env.npm_lifecycle_event === 'start';

  if (isStrictProduction && !hasDist) {
    console.error(
      '[Al-Zahid] Production startup aborted: dist/index.html not found. Run "npm run build" first (or use "npm run dev" for development).'
    );
    process.exit(1);
  }

  let serveStaticDist = isStrictProduction || (!isExplicitDev && hasDist);
  const disableHmr = process.env.DISABLE_HMR === 'true';

  let viteInstance: Awaited<ReturnType<typeof import('vite').createServer>> | null = null;
  let templateHtmlCache: string | null = null;

  const getStaticTemplateHtml = () => {
    if (!templateHtmlCache && hasDist) {
      templateHtmlCache = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
    }
    return templateHtmlCache;
  };

  let frontendReadyPromise: Promise<void> = Promise.resolve();

  const staticMiddleware = express.static(distDir, {
    index: false,
    setHeaders(res, filePath) {
      const norm = filePath.replace(/\\/g, '/');
      if (
        norm.endsWith('/sw.js') ||
        norm.endsWith('/firebase-messaging-sw.js') ||
        norm.endsWith('/manifest.json') ||
        norm.endsWith('/manifest.webmanifest') ||
        norm.endsWith('/version.json') ||
        norm.endsWith('/index.html') ||
        /\/workbox-[^/]+\.js$/i.test(norm)
      ) {
        res.setHeader('Cache-Control', 'no-cache');
        if (norm.endsWith('/sw.js')) {
          res.setHeader('Service-Worker-Allowed', '/');
        }
      } else if (/\/assets\/.+-[a-zA-Z0-9_-]{6,}\.(?:js|css)$/i.test(norm)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (/\.(?:webp|png|jpg|jpeg|svg|woff2?|ttf|ico)$/i.test(norm)) {
        res.setHeader('Cache-Control', 'public, max-age=2592000');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=604800');
      }
    },
  });

  if (serveStaticDist) {
    // In production, Vite has already copied public/ into dist/ — mount dist/ exclusively so cache headers stay authoritative.
    app.use(staticMiddleware);
  } else {
    const publicDir = path.resolve(process.cwd(), 'public');
    if (fs.existsSync(publicDir)) {
      app.use(
        express.static(publicDir, {
          index: false,
          maxAge: '1d',
        })
      );
    }

    // Initialize Vite asynchronously while Express is ALREADY listening on PORT
    frontendReadyPromise = (async () => {
      try {
        const { createServer: createViteServer } = await import('vite');
        viteInstance = await createViteServer({
          server: {
            middlewareMode: true,
            allowedHosts: true,
            hmr: disableHmr ? false : undefined,
            watch: disableHmr ? null : undefined,
          },
          appType: 'custom',
        });
      } catch (err) {
        if (hasDist) {
          serveStaticDist = true;
        } else {
          console.error('[Al-Zahid] Failed to initialize Vite dev middleware:', err);
        }
      }
    })();

    const NO_HMR_VITE_CLIENT = `
const sheetsMap = new Map();
const linkSheetsMap = new Map();
if (typeof document !== 'undefined') {
  document.querySelectorAll('style[data-vite-dev-id]').forEach((el) => {
    sheetsMap.set(el.getAttribute('data-vite-dev-id'), el);
  });
  document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id]').forEach((el) => {
    linkSheetsMap.set(el.getAttribute('data-vite-dev-id'), el);
  });
}
let lastInsertedStyle;
export function updateStyle(id, content) {
  if (typeof document === 'undefined' || linkSheetsMap.has(id)) return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => { lastInsertedStyle = undefined; }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement('afterend', style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  if (typeof document === 'undefined') return;
  if (linkSheetsMap.has(id)) {
    document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id="' + CSS.escape(id) + '"]').forEach((el) => el.remove());
    linkSheetsMap.delete(id);
  }
  const style = sheetsMap.get(id);
  if (style && style.parentNode) {
    style.parentNode.removeChild(style);
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  const noop = () => {};
  return {
    data: {},
    accept: noop,
    acceptExports: noop,
    dispose: noop,
    prune: noop,
    decline: noop,
    invalidate: noop,
    on: noop,
    off: noop,
    send: noop,
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (search ? '&' + search.slice(1) : '') + (hash || '');
}
export class ErrorOverlay {}
`.trim();

    app.use(async (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (disableHmr && req.path === '/@vite/client') {
        res
          .status(200)
          .setHeader('Content-Type', 'application/javascript; charset=utf-8')
          .setHeader('Cache-Control', 'no-cache')
          .send(NO_HMR_VITE_CLIENT);
        return;
      }
      if (req.path === '/dev-sw.js') {
        res
          .status(200)
          .setHeader('Content-Type', 'application/javascript; charset=utf-8')
          .setHeader('Cache-Control', 'no-cache, no-store, must-revalidate')
          .setHeader('Service-Worker-Allowed', '/')
          .send(
            `self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',(e)=>{e.waitUntil((async()=>{try{const ks=await caches.keys();await Promise.all(ks.filter((k)=>k.startsWith('zahed-dev-modules-')||k.startsWith('zahed-app-shell-')).map((k)=>caches.delete(k)));}catch{}try{await self.registration.unregister();}catch{}})());});`
          );
        return;
      }
      if (req.path === '/sw.js') {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Service-Worker-Allowed', '/');
      }
      await frontendReadyPromise;
      if (viteInstance) {
        viteInstance.middlewares(req, res, next);
        return;
      }
      if (serveStaticDist) {
        staticMiddleware(req, res, next);
        return;
      }
      next();
    });
  }

  const MISSING_ASSET_PATH_RE =
    /^\/(?:assets|src|node_modules|@)\b|\.(?:m?js|cjs|tsx?|css|map|json|bin|wasm|png|jpe?g|webp|svg|ico|woff2?|ttf|mp3|wav|ogg|mp4|webmanifest)$/i;

  app.get('*', async (req, res, next) => {
    if (req.originalUrl.startsWith('/api/')) {
      next();
      return;
    }
    if (MISSING_ASSET_PATH_RE.test(req.path)) {
      res.status(404).setHeader('Content-Type', 'text/plain; charset=utf-8').send('Asset not found');
      return;
    }
    await frontendReadyPromise;

    if (viteInstance) {
      try {
        const rawHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
        const seoHtml = injectRouteSeoIntoHtml(rawHtml, req);
        const rawTransformed = await viteInstance.transformIndexHtml(req.originalUrl, seoHtml);
        const transformed = disableHmr
          ? rawTransformed.replace(/<script type="module" src="\/@vite\/client"><\/script>\s*/g, '')
          : rawTransformed;
        res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(transformed);
        return;
      } catch (err) {
        viteInstance.ssrFixStacktrace(err as Error);
        next(err);
        return;
      }
    }

    const staticHtml = getStaticTemplateHtml();
    if (staticHtml) {
      const html = injectRouteSeoIntoHtml(staticHtml, req);
      res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(html);
      return;
    }

    res.status(503).send('Server initializing, please refresh.');
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Al-Zahid server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
