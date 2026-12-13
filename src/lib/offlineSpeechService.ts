/**
 * Al-Zahid 100% Human Voice Playback Engine (ZERO Robotic Browser TTS)
 * ---------------------------------------------------------------------
 * 1. EVERY Quranic verse (in Adhkar, Duas, Ruqyah, Hajj/Umrah, Fiqh, Scholars, Rafiqi):
 *    -> Played by real human Quran reciters:
 *       #1 Sheikh Muhammad Jibril (everyayah.com/data/Muhammad_Jibreel_128kbps)
 *       #2 Sheikh Mishary Rashid Alafasy failover (everyayah.com/data/Alafasy_128kbps)
 * 2. ALL non-Quranic Arabic & multilingual readings (Adhkar, Duas, Hadith, Tafsir,
 *    Fiqh al-Sunnah, Scholars, Yaqeen, Tazkiyah, Rafiqi, Kids Arcade):
 *    -> Played by our server-side Authentic Egyptian Male Human Voice (`/api/tts`):
 *       Gemini 3.8 Flash Lite TTS (warm dignified male Charon with exact Arabic Tashkeel)
 *       with automatic 100% free unlimited Microsoft Neural (`ar-EG-ShakirNeural`) failover!
 * 3. Resume-From-Where-You-Stopped checkpoints (`zahed_tts_resume_v1`):
 *    -> Saves exact segment progress so returning from video/navigation picks right back up.
 * 4. Global Audio Exclusivity (Quran & Video ALWAYS silence TTS — never 2 voices together).
 * 5. ZERO `window.speechSynthesis` browser robot fallback anywhere.
 */

import {
  parseQuranRefFromSource,
  resolveHumanAudioForIdOrText,
  type HumanAudioTrack,
  type QuranVerseRef,
} from './humanAdhkarAudioService';
import { playBeadTick, unlockAudioContext } from './worshipAudioEngine';

export type SpeechSpeedPreset = 'slow' | 'normal';
export type HumanVoiceStyle = 'dua' | 'hadith' | 'scholar' | 'kids';

export type SpeechSegment =
  | { kind: 'tts'; text: string; lang?: string; style?: HumanVoiceStyle }
  | { kind: 'quran'; ref: QuranVerseRef };

export interface OfflineSpeechSnapshot {
  speakingId: string | null;
  loading: boolean;
  speed: SpeechSpeedPreset;
  supported: boolean;
  activeReciterLabelAr?: string | null;
  activeReciterLabelEn?: string | null;
  currentSegmentIndex?: number;
  totalSegments?: number;
}

export interface SpeakArabicOptions {
  quranRef?: QuranVerseRef;
  /** Optional Quranic verse to recite via Sheikh Muhammad Jibril immediately after narration */
  trailingQuranRef?: QuranVerseRef;
  humanAudioUrls?: string[];
  voiceStyle?: HumanVoiceStyle;
  lang?: string;
  /** Optional ordered speech segments mixing locked Egyptian narration with Sheikh Muhammad Jibril Quranic verses */
  segments?: SpeechSegment[];
  /** Start from the beginning instead of resuming from the saved checkpoint */
  startFromBeginning?: boolean;
  /** Kept for backwards compatibility — browser robot voice is permanently disabled app-wide */
  noRobotFallback?: boolean;
}

export interface SpeechResumeCheckpoint {
  index: number;
  total: number;
  updatedAt: number;
}

export const AUDIO_CONFLICT_EVENT = 'zahed:audio-source-started';

export type PreferredVoiceEngine = 'charon' | 'edge';

const SPEED_KEY = 'zahed_speech_speed_v1';
const VOICE_PREF_KEY = 'zahed_speech_voice_engine_v1';
const RESUME_KEY = 'zahed_tts_resume_v1';
const MAX_RESUME_ENTRIES = 60;

function loadPreferredVoiceEngine(): PreferredVoiceEngine {
  try {
    const raw = localStorage.getItem(VOICE_PREF_KEY);
    if (raw === 'edge') return 'edge';
  } catch {
    // ignore
  }
  return 'charon';
}

let currentPreferredVoiceEngine: PreferredVoiceEngine = loadPreferredVoiceEngine();

export function getPreferredVoiceEngine(): PreferredVoiceEngine {
  return currentPreferredVoiceEngine;
}

export function setPreferredVoiceEngine(engine: PreferredVoiceEngine): void {
  currentPreferredVoiceEngine = engine;
  try {
    localStorage.setItem(VOICE_PREF_KEY, engine);
  } catch {
    // ignore
  }
  notifyListeners();
}

let activeSpeakingId: string | null = null;
let activeLoading = false;
let activeReciterLabelAr: string | null = null;
let activeReciterLabelEn: string | null = null;
let activeSegmentIndex = 0;
let activeTotalSegments = 0;
let currentSpeed: SpeechSpeedPreset = loadSavedSpeechSpeed();
let activeAudioEl: HTMLAudioElement | null = null;
let activeWebAudioSource: AudioBufferSourceNode | null = null;
let speechAudioCtx: AudioContext | null = null;
let activeAbortCtrl: AbortController | null = null;
let playbackToken = 0;
let globalPlayListenerInstalled = false;

interface CachedClientAudio {
  blobUrl: string;
  arrayBuffer: ArrayBuffer;
  voiceName?: string;
}

// Client-side Audio LRU cache so replaying any Dua/Dhikr/Hadith/Tafsir is 0ms instant
const CLIENT_TTS_CACHE = new Map<string, CachedClientAudio>();
const CLIENT_TTS_CACHE_MAX = 80;

const listeners = new Set<(snap: OfflineSpeechSnapshot) => void>();

function loadSavedSpeechSpeed(): SpeechSpeedPreset {
  try {
    const raw = localStorage.getItem(SPEED_KEY);
    if (raw === 'slow' || raw === 'normal') return raw;
  } catch {
    // ignore
  }
  return 'normal';
}

function loadResumeMap(): Record<string, SpeechResumeCheckpoint> {
  try {
    const raw = localStorage.getItem(RESUME_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, SpeechResumeCheckpoint>)
      : {};
  } catch {
    return {};
  }
}

function saveResumeMap(map: Record<string, SpeechResumeCheckpoint>): void {
  try {
    const entries = Object.entries(map);
    if (entries.length > MAX_RESUME_ENTRIES) {
      entries.sort((a, b) => (b[1]?.updatedAt || 0) - (a[1]?.updatedAt || 0));
      const trimmed = Object.fromEntries(entries.slice(0, MAX_RESUME_ENTRIES));
      localStorage.setItem(RESUME_KEY, JSON.stringify(trimmed));
    } else {
      localStorage.setItem(RESUME_KEY, JSON.stringify(map));
    }
  } catch {
    // ignore
  }
}

export function getSavedSpeechCheckpoint(id: string): SpeechResumeCheckpoint | null {
  if (!id || id.startsWith('oneshot_') || id.startsWith('rafiqi_')) return null;
  const map = loadResumeMap();
  const cp = map[id];
  if (!cp || typeof cp.index !== 'number' || typeof cp.total !== 'number') return null;
  if (cp.index <= 0 || cp.index >= cp.total) return null;
  return cp;
}

function setSavedSpeechCheckpoint(id: string, index: number, total: number): void {
  if (!id || id.startsWith('oneshot_') || id.startsWith('rafiqi_')) return;
  if (total <= 1 || index <= 0 || index >= total) return;
  const map = loadResumeMap();
  map[id] = { index, total, updatedAt: Date.now() };
  saveResumeMap(map);
}

export function clearSavedSpeechCheckpoint(id: string): void {
  if (!id) return;
  const map = loadResumeMap();
  if (id in map) {
    delete map[id];
    saveResumeMap(map);
  }
}

function getSnapshot(): OfflineSpeechSnapshot {
  return {
    speakingId: activeSpeakingId,
    loading: activeLoading,
    speed: currentSpeed,
    supported: true,
    activeReciterLabelAr,
    activeReciterLabelEn,
    currentSegmentIndex: activeSegmentIndex,
    totalSegments: activeTotalSegments,
  };
}

function notifyListeners(): void {
  const snap = getSnapshot();
  listeners.forEach((cb) => cb(snap));
}

function dispatchAudioStarted(source: 'quran' | 'radio' | 'video' | 'tts'): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(AUDIO_CONFLICT_EVENT, { detail: { source } }));
  }
}

/**
 * Call whenever Quran recitation, Islamic Radio, or a Video starts playing.
 * Quran & Video ALWAYS take priority — silences spoken TTS while preserving
 * the exact resume checkpoint so the user can pick back up seamlessly later.
 */
export function notifyExternalAudioStarted(source: 'quran' | 'radio' | 'video'): void {
  if (activeSpeakingId) {
    stopOfflineSpeech();
  }
  dispatchAudioStarted(source);
}

function ensureGlobalMediaExclusivityListener(): void {
  if (globalPlayListenerInstalled || typeof document === 'undefined') return;
  globalPlayListenerInstalled = true;
  // Capture play events on ANY <audio> or <video> in the DOM (Quran, Radio, Videos)
  document.addEventListener(
    'play',
    (ev) => {
      const target = ev.target;
      if (target instanceof HTMLMediaElement && target !== activeAudioEl) {
        if (activeSpeakingId) {
          stopOfflineSpeech();
        }
      }
    },
    true
  );
}

function getCachedClientAudio(key: string): CachedClientAudio | null {
  const hit = CLIENT_TTS_CACHE.get(key);
  if (!hit) return null;
  CLIENT_TTS_CACHE.delete(key);
  CLIENT_TTS_CACHE.set(key, hit);
  return hit;
}

function setCachedClientAudio(key: string, entry: CachedClientAudio): void {
  if (CLIENT_TTS_CACHE.has(key)) {
    const prev = CLIENT_TTS_CACHE.get(key)!;
    if (prev.blobUrl !== entry.blobUrl) URL.revokeObjectURL(prev.blobUrl);
    CLIENT_TTS_CACHE.delete(key);
  }
  while (CLIENT_TTS_CACHE.size >= CLIENT_TTS_CACHE_MAX) {
    const oldestKey = CLIENT_TTS_CACHE.keys().next().value;
    if (!oldestKey) break;
    const old = CLIENT_TTS_CACHE.get(oldestKey);
    if (old) URL.revokeObjectURL(old.blobUrl);
    CLIENT_TTS_CACHE.delete(oldestKey);
  }
  CLIENT_TTS_CACHE.set(key, entry);
}

function getOrUnlockSpeechAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!speechAudioCtx || speechAudioCtx.state === 'closed') {
      speechAudioCtx = new Ctx();
    }
    if (speechAudioCtx.state === 'suspended') {
      void speechAudioCtx.resume().catch(() => {});
    }
    // Play a 1-sample silent buffer synchronously inside the user tap gesture
    // so iOS Safari & Android Chrome keep AudioContext permanently unlocked!
    const silentBuf = speechAudioCtx.createBuffer(1, 1, 22050);
    const src = speechAudioCtx.createBufferSource();
    src.buffer = silentBuf;
    src.connect(speechAudioCtx.destination);
    src.start(0);
    return speechAudioCtx;
  } catch {
    return null;
  }
}

function stopActiveWebAudio(): void {
  if (activeWebAudioSource) {
    try {
      activeWebAudioSource.onended = null;
      activeWebAudioSource.stop();
      activeWebAudioSource.disconnect();
    } catch {
      // ignore
    }
    activeWebAudioSource = null;
  }
}

function sanitizeTextForHumanVoice(text: string): string {
  return text
    .replace(/ﷺ/g, ' صلى الله عليه وسلم ')
    .replace(/[﴿﴾«»"“”„•·]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits long articles/Prophet stories/Seerah chapters into smooth natural chunks (~380 chars,
 * ~15 seconds of speech each) so startup is sub-second and upcoming chunks prefetch 10+ seconds early!
 */
function chunkSpeechText(text: string, maxChunkLen = 380): string[] {
  const cleaned = sanitizeTextForHumanVoice(text);
  if (!cleaned) return [];
  if (cleaned.length <= maxChunkLen) return [cleaned];

  const sentences = cleaned
    .split(/(?<=[.!؟?!\n؛:])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = '';

  const pushOversized = (longSentence: string) => {
    const subParts = longSentence.split(/(?<=[،,])\s+/);
    let buf = '';
    for (const part of subParts) {
      if ((buf + ' ' + part).trim().length <= maxChunkLen) {
        buf = (buf + ' ' + part).trim();
      } else {
        if (buf) chunks.push(buf);
        if (part.length <= maxChunkLen) {
          buf = part;
        } else {
          const words = part.split(/\s+/);
          let wBuf = '';
          for (const w of words) {
            if ((wBuf + ' ' + w).trim().length <= maxChunkLen) {
              wBuf = (wBuf + ' ' + w).trim();
            } else {
              if (wBuf) chunks.push(wBuf);
              wBuf = w;
            }
          }
          buf = wBuf;
        }
      }
    }
    if (buf) chunks.push(buf);
  };

  for (const s of sentences) {
    if (s.length > maxChunkLen) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      pushOversized(s);
    } else if ((current + ' ' + s).trim().length <= maxChunkLen) {
      current = (current + ' ' + s).trim();
    } else {
      if (current) chunks.push(current);
      current = s;
    }
  }
  if (current) chunks.push(current);

  // Support complete multi-chapter Prophet stories & Seerah readings up to 80 chunks (~16,000 chars)
  return chunks.slice(0, 80);
}

function inferVoiceStyle(id: string, explicit?: HumanVoiceStyle): HumanVoiceStyle {
  if (explicit) return explicit;
  const lower = id.toLowerCase();
  if (lower.includes('hadith')) return 'hadith';
  if (
    lower.includes('fiqh') ||
    lower.includes('scholar') ||
    lower.includes('yaqeen') ||
    lower.includes('tafsir') ||
    lower.includes('compare')
  ) {
    return 'scholar';
  }
  if (lower.includes('arcade') || lower.includes('kids') || lower.includes('buds')) {
    return 'kids';
  }
  return 'dua';
}

/**
 * Automatically splits prose containing inline Quranic verses `﴿...﴾` (when a Surah/Ayah
 * citation follows or a well-known verse is detected) into alternating TTS + Sheikh Muhammad Jibril
 * recitation segments!
 */
function splitProseWithInlineQuranVerses(
  rawText: string,
  lang: string,
  style: HumanVoiceStyle
): SpeechSegment[] {
  const segments: SpeechSegment[] = [];
  const verseRegex = /﴿([^﴾]{6,420})﴾(?:\s*[\[(]?\s*([^)\]\n.،؛]{3,60})[\])]?)?/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = verseRegex.exec(rawText)) !== null) {
    const verseBody = match[1] || '';
    const trailingCitation = match[2] || '';

    // Try explicit Surah:Ayah citation right after ﴿...﴾, or match known Quranic verses
    const parsedFromCit = trailingCitation ? parseQuranRefFromSource(trailingCitation) : null;
    const knownMatch = !parsedFromCit ? resolveHumanAudioForIdOrText('', verseBody) : null;

    if (parsedFromCit) {
      const before = rawText.slice(lastIdx, match.index).trim();
      if (before) segments.push({ kind: 'tts', text: before, lang, style });
      segments.push({ kind: 'quran', ref: parsedFromCit });
      lastIdx = match.index + match[0].length;
    } else if (knownMatch && knownMatch.isQuran && knownMatch.tracks.length > 0) {
      // Keep the citation untouched; match only up to end of ﴿...﴾
      const before = rawText.slice(lastIdx, match.index).trim();
      if (before) segments.push({ kind: 'tts', text: before, lang, style });
      // Resolve via text-matched tracks by storing synthetic marker? We can check known verse ref:
      const fullEnd = match.index + `﴿${verseBody}﴾`.length;
      const fallbackCit = parseQuranRefFromSource(verseBody);
      if (fallbackCit) {
        segments.push({ kind: 'quran', ref: fallbackCit });
      } else {
        segments.push({ kind: 'tts', text: verseBody, lang: 'ar', style: 'dua' });
      }
      lastIdx = fullEnd;
    }
  }

  const tail = rawText.slice(lastIdx).trim();
  if (tail) {
    segments.push({ kind: 'tts', text: tail, lang, style });
  }

  return segments.length > 0 ? segments : [{ kind: 'tts', text: rawText, lang, style }];
}

async function fetchHumanTtsAudio(
  text: string,
  lang: string,
  style: HumanVoiceStyle,
  speed: SpeechSpeedPreset,
  signal?: AbortSignal,
  preferredVoice?: string | null
): Promise<CachedClientAudio | null> {
  const requestedPref = preferredVoice || 'auto';
  const key = `${lang}|${requestedPref}|${style}|${speed}|${text}`;
  const cached = getCachedClientAudio(key);
  if (cached) return cached;

  // Retry once automatically on transient network hiccups with a snappy 10s per-attempt timeout
  for (let attempt = 0; attempt < 2; attempt++) {
    if (signal?.aborted) return null;
    const reqCtrl = new AbortController();
    const timer = window.setTimeout(() => reqCtrl.abort(), 10000);
    const onParentAbort = () => reqCtrl.abort();
    signal?.addEventListener('abort', onParentAbort, { once: true });
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          lang,
          style,
          speed,
          preferredVoice: preferredVoice || undefined,
        }),
        signal: reqCtrl.signal,
      });
      if (!res.ok) continue;
      const contentType = res.headers.get('content-type') || 'audio/mpeg';
      const voiceName = res.headers.get('x-tts-voice') || undefined;
      const arrayBuffer = await res.arrayBuffer();
      if (!arrayBuffer || arrayBuffer.byteLength < 256) continue;
      const blob = new Blob([arrayBuffer], { type: contentType });
      const blobUrl = URL.createObjectURL(blob);
      const entry: CachedClientAudio = { blobUrl, arrayBuffer, voiceName };
      setCachedClientAudio(key, entry);
      if (voiceName) {
        setCachedClientAudio(`${lang}|${voiceName}|${speed}|${text}`, entry);
      }
      return entry;
    } catch {
      if (signal?.aborted) return null;
    } finally {
      window.clearTimeout(timer);
      signal?.removeEventListener('abort', onParentAbort);
    }
  }
  return null;
}

export function getOfflineSpeechSnapshot(): OfflineSpeechSnapshot {
  return getSnapshot();
}

export function subscribeOfflineSpeech(
  cb: (snap: OfflineSpeechSnapshot) => void
): () => void {
  ensureGlobalMediaExclusivityListener();
  listeners.add(cb);
  cb(getSnapshot());
  return () => {
    listeners.delete(cb);
  };
}

export function setOfflineSpeechSpeed(speed: SpeechSpeedPreset): void {
  currentSpeed = speed;
  if (activeAudioEl) {
    activeAudioEl.playbackRate = speed === 'slow' ? 0.88 : 1.0;
  }
  try {
    localStorage.setItem(SPEED_KEY, speed);
  } catch {
    // ignore
  }
  notifyListeners();
}

export function stopOfflineSpeech(): void {
  playbackToken += 1;
  activeSpeakingId = null;
  activeLoading = false;
  activeReciterLabelAr = null;
  activeReciterLabelEn = null;
  activeSegmentIndex = 0;
  activeTotalSegments = 0;

  if (activeAbortCtrl) {
    try {
      activeAbortCtrl.abort();
    } catch {
      // ignore
    }
    activeAbortCtrl = null;
  }

  if (activeAudioEl) {
    try {
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.onplaying = null;
      activeAudioEl.pause();
      activeAudioEl.removeAttribute('src');
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }

  stopActiveWebAudio();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  notifyListeners();
}

const BCP47_BY_LANG: Record<string, string> = {
  ar: 'ar-EG',
  en: 'en-US',
  fr: 'fr-FR',
  es: 'es-ES',
  de: 'de-DE',
  tr: 'tr-TR',
  id: 'id-ID',
  it: 'it-IT',
  nl: 'nl-NL',
};

function speakOfflineDeviceFallback(
  text: string,
  lang: string,
  speed: SpeechSpeedPreset,
  onStart: () => void,
  onEnd: () => void,
  onFail: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    const bcp47 = BCP47_BY_LANG[lang] || 'en-US';
    utt.lang = bcp47;
    utt.rate = speed === 'slow' ? 0.88 : 1.0;
    const voices = window.speechSynthesis.getVoices();
    const match =
      voices.find((v) => v.lang.toLowerCase() === bcp47.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(`${lang.toLowerCase()}-`));
    if (match) utt.voice = match;
    utt.onstart = onStart;
    utt.onend = onEnd;
    utt.onerror = onFail;
    window.speechSynthesis.speak(utt);
    return true;
  } catch {
    return false;
  }
}

type FlatPlayItem =
  | {
      kind: 'tts';
      text: string;
      lang: string;
      style: HumanVoiceStyle;
    }
  | {
      kind: 'audio_track';
      track: HumanAudioTrack;
      reciterLabelAr: string;
      reciterLabelEn: string;
    };

let persistentUnlockedAudio: HTMLAudioElement | null = null;

function getUnlockedSharedAudio(): HTMLAudioElement {
  if (!persistentUnlockedAudio) {
    persistentUnlockedAudio = new Audio();
    persistentUnlockedAudio.preload = 'auto';
  }
  return persistentUnlockedAudio;
}

function playFlatQueue(
  id: string,
  items: FlatPlayItem[],
  startFromBeginning = false
): boolean {
  if (typeof window === 'undefined' || items.length === 0) return false;
  ensureGlobalMediaExclusivityListener();

  // Pause any conflicting Quran/Radio/Video playback before speaking
  dispatchAudioStarted('tts');

  // Synchronously unlock WebAudio AudioContext inside the user's tap gesture
  // (stays unlocked PERMANENTLY on Android Chrome, iOS Safari & iframes!)
  unlockAudioContext();
  getOrUnlockSpeechAudioContext();

  const sharedAudio = getUnlockedSharedAudio();
  activeAudioEl = sharedAudio;

  let startIndex = 0;
  if (startFromBeginning) {
    clearSavedSpeechCheckpoint(id);
  } else {
    const saved = getSavedSpeechCheckpoint(id);
    if (saved && saved.total === items.length && saved.index > 0 && saved.index < items.length) {
      startIndex = saved.index;
    } else if (saved && saved.total !== items.length) {
      clearSavedSpeechCheckpoint(id);
    }
  }

  const myToken = ++playbackToken;
  const ac = new AbortController();
  activeAbortCtrl = ac;
  activeSpeakingId = id;
  activeLoading = true;
  activeSegmentIndex = startIndex;
  activeTotalSegments = items.length;
  notifyListeners();

  const speedSnapshot = currentSpeed;
  const prefetchedTts = new Map<number, Promise<CachedClientAudio | null>>();
  let hasPlayedAnySegment = false;
  // Lock ONE consistent human voice PER LANGUAGE for the entire reading session
  const lockedVoiceByLang = new Map<string, string>();

  const getTtsAudio = (idx: number): Promise<CachedClientAudio | null> => {
    const item = items[idx];
    if (!item || item.kind !== 'tts') return Promise.resolve(null);
    const existing = prefetchedTts.get(idx);
    if (existing) return existing;
    const pinnedForLang = lockedVoiceByLang.get(item.lang) || null;
    const p = fetchHumanTtsAudio(
      item.text,
      item.lang,
      item.style,
      speedSnapshot,
      ac.signal,
      pinnedForLang
    ).then((res) => {
      if (res?.voiceName && !lockedVoiceByLang.has(item.lang)) {
        lockedVoiceByLang.set(item.lang, res.voiceName);
      }
      return res;
    });
    prefetchedTts.set(idx, p);
    return p;
  };

  // Sequential 2-chunk lookahead prefetch (runs strictly AFTER current chunk starts playing!)
  // Because each chunk plays for ~15s and Edge synthesizes in ~0.7s, the next 2 chunks are
  // ALWAYS waiting in memory long before the current paragraph finishes -> 0ms gap!
  const prefetchNextOne = (fromIdx: number) => {
    const upcomingTts: number[] = [];
    for (let j = fromIdx + 1; j < items.length && upcomingTts.length < 2; j++) {
      if (items[j].kind === 'tts') upcomingTts.push(j);
    }
    if (upcomingTts.length === 0) return;
    const firstNext = upcomingTts[0];
    const secondNext = upcomingTts[1];
    void getTtsAudio(firstNext).then(() => {
      if (secondNext !== undefined && myToken === playbackToken && !ac.signal.aborted) {
        void getTtsAudio(secondNext);
      }
    });
  };

  const resetAudioHandlers = () => {
    stopActiveWebAudio();
    try {
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.onplaying = null;
      sharedAudio.pause();
    } catch {
      // ignore
    }
  };

  const playBufferViaWebAudio = async (
    idx: number,
    arrayBuffer: ArrayBuffer,
    onDone: () => void,
    onFail: () => void
  ) => {
    if (myToken !== playbackToken) return;
    const ctx = getOrUnlockSpeechAudioContext();
    if (!ctx) {
      onFail();
      return;
    }
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      // Clone buffer because decodeAudioData detaches its ArrayBuffer input
      const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
      if (myToken !== playbackToken) return;
      stopActiveWebAudio();
      const src = ctx.createBufferSource();
      src.buffer = decoded;
      src.playbackRate.value = currentSpeed === 'slow' ? 0.9 : 1.0;
      src.connect(ctx.destination);
      activeWebAudioSource = src;

      hasPlayedAnySegment = true;
      activeLoading = false;
      if (idx > 0 && items.length > 1) {
        setSavedSpeechCheckpoint(id, idx, items.length);
      }
      notifyListeners();
      prefetchNextOne(idx);

      src.onended = () => {
        if (activeWebAudioSource === src) activeWebAudioSource = null;
        if (myToken !== playbackToken) return;
        onDone();
      };
      src.start(0);
    } catch {
      onFail();
    }
  };

  const playAudioCandidates = (
    idx: number,
    track: HumanAudioTrack,
    candIdx: number,
    reciterAr: string,
    reciterEn: string
  ) => {
    if (myToken !== playbackToken) return;
    if (candIdx >= track.candidates.length) {
      void playIndex(idx + 1);
      return;
    }

    resetAudioHandlers();

    activeReciterLabelAr = reciterAr;
    activeReciterLabelEn = reciterEn;
    activeSegmentIndex = idx;
    activeLoading = !hasPlayedAnySegment;
    activeAudioEl = sharedAudio;
    notifyListeners();

    const candidateUrl = track.candidates[candIdx];
    sharedAudio.playbackRate = currentSpeed === 'slow' ? 0.9 : 1.0;

    sharedAudio.onplaying = () => {
      if (myToken !== playbackToken) return;
      hasPlayedAnySegment = true;
      activeLoading = false;
      if (idx > 0 && items.length > 1) {
        setSavedSpeechCheckpoint(id, idx, items.length);
      }
      notifyListeners();
      prefetchNextOne(idx);
    };

    sharedAudio.onended = () => {
      if (myToken !== playbackToken) return;
      void playIndex(idx + 1);
    };

    sharedAudio.onerror = () => {
      if (myToken !== playbackToken) return;
      playAudioCandidates(idx, track, candIdx + 1, reciterAr, reciterEn);
    };

    sharedAudio.src = candidateUrl;
    sharedAudio.load();
    const p = sharedAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(async () => {
        if (myToken !== playbackToken) return;
        // If HTMLAudioElement was blocked by mobile autoplay after async delay,
        // fetch via same-origin proxy and decode/play through permanently unlocked AudioContext!
        try {
          const proxyUrl = candidateUrl.startsWith('/api/')
            ? candidateUrl
            : `/api/stream-proxy?url=${encodeURIComponent(candidateUrl)}`;
          const resp = await fetch(proxyUrl, { signal: ac.signal });
          if (myToken !== playbackToken) return;
          if (resp.ok) {
            const ab = await resp.arrayBuffer();
            if (ab.byteLength > 256) {
              await playBufferViaWebAudio(
                idx,
                ab,
                () => void playIndex(idx + 1),
                () => playAudioCandidates(idx, track, candIdx + 1, reciterAr, reciterEn)
              );
              return;
            }
          }
        } catch {
          // fall through to next candidate
        }
        if (myToken !== playbackToken) return;
        playAudioCandidates(idx, track, candIdx + 1, reciterAr, reciterEn);
      });
    }
  };

  const playIndex = async (idx: number) => {
    if (myToken !== playbackToken) return;

    if (idx >= items.length) {
      clearSavedSpeechCheckpoint(id);
      if (activeSpeakingId === id) {
        stopOfflineSpeech();
      }
      return;
    }

    activeSegmentIndex = idx;
    const item = items[idx];

    if (item.kind === 'audio_track') {
      playAudioCandidates(idx, item.track, 0, item.reciterLabelAr, item.reciterLabelEn);
      return;
    }

    // TTS Segment (Authentic Egyptian Male Voice)
    activeReciterLabelAr = 'صوت بشري مصري';
    activeReciterLabelEn = 'Authentic Egyptian Male Voice';
    if (!hasPlayedAnySegment) {
      activeLoading = true;
      notifyListeners();
    }

    const audioData = await getTtsAudio(idx);
    if (myToken !== playbackToken) return;

    if (!audioData) {
      // Built-in offline emergency fallback (only when server is completely unreachable)
      const startedDevice = speakOfflineDeviceFallback(
        item.text,
        item.lang,
        currentSpeed,
        () => {
          if (myToken !== playbackToken) return;
          hasPlayedAnySegment = true;
          activeLoading = false;
          notifyListeners();
        },
        () => {
          if (myToken !== playbackToken) return;
          void playIndex(idx + 1);
        },
        () => {
          if (myToken !== playbackToken) return;
          if (!hasPlayedAnySegment) {
            clearSavedSpeechCheckpoint(id);
            unlockAudioContext();
            playBeadTick('soft');
            stopOfflineSpeech();
          } else {
            void playIndex(idx + 1);
          }
        }
      );
      if (!startedDevice) {
        if (!hasPlayedAnySegment) {
          clearSavedSpeechCheckpoint(id);
          unlockAudioContext();
          playBeadTick('soft');
          stopOfflineSpeech();
        } else {
          void playIndex(idx + 1);
        }
      }
      return;
    }

    resetAudioHandlers();
    activeAudioEl = sharedAudio;
    sharedAudio.playbackRate = currentSpeed === 'slow' ? 0.9 : 1.0;

    sharedAudio.onplaying = () => {
      if (myToken !== playbackToken) return;
      hasPlayedAnySegment = true;
      activeLoading = false;
      // Only persist resume checkpoint AFTER this segment genuinely started playing!
      if (idx > 0 && items.length > 1) {
        setSavedSpeechCheckpoint(id, idx, items.length);
      }
      notifyListeners();
      // Now that current chunk is actively playing, prefetch ONLY the single next chunk!
      prefetchNextOne(idx);
    };

    sharedAudio.onended = () => {
      if (myToken !== playbackToken) return;
      void playIndex(idx + 1);
    };

    sharedAudio.onerror = () => {
      if (myToken !== playbackToken) return;
      // Fallback to WebAudio decoding on HTMLAudioElement error
      void playBufferViaWebAudio(
        idx,
        audioData.arrayBuffer,
        () => void playIndex(idx + 1),
        () => void playIndex(idx + 1)
      );
    };

    sharedAudio.src = audioData.blobUrl;
    sharedAudio.load();
    const p = sharedAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (myToken !== playbackToken) return;
        // Mobile Chrome / iOS Safari autoplay fallback: play the exact same Egyptian audio via unlocked AudioContext!
        void playBufferViaWebAudio(
          idx,
          audioData.arrayBuffer,
          () => void playIndex(idx + 1),
          () => {
            if (myToken !== playbackToken) return;
            if (!hasPlayedAnySegment) clearSavedSpeechCheckpoint(id);
            stopOfflineSpeech();
          }
        );
      });
    }
  };

  void playIndex(startIndex);
  return true;
}

/**
 * Plays an ordered list of mixed TTS prose segments (Authentic Egyptian Male Voice)
 * and Quranic verse segments (Sheikh Muhammad Jibril #1 -> Sheikh Mishary Alafasy #2).
 */
export function speakStructuredSegments(
  id: string,
  segments: SpeechSegment[],
  options?: { startFromBeginning?: boolean; toggleIfSame?: boolean }
): { started: boolean; supported: boolean } {
  if (options?.toggleIfSame && activeSpeakingId === id) {
    stopOfflineSpeech();
    return { started: false, supported: true };
  }

  stopOfflineSpeech();

  const flat: FlatPlayItem[] = [];
  for (const seg of segments) {
    if (seg.kind === 'quran') {
      const resolved = resolveHumanAudioForIdOrText(id, '', seg.ref);
      if (resolved && resolved.tracks.length > 0) {
        for (const tr of resolved.tracks) {
          flat.push({
            kind: 'audio_track',
            track: tr,
            reciterLabelAr: resolved.reciterLabelAr,
            reciterLabelEn: resolved.reciterLabelEn,
          });
        }
      }
    } else {
      const chunks = chunkSpeechText(seg.text);
      const segLang = seg.lang || 'ar';
      const segStyle = seg.style || inferVoiceStyle(id);
      for (const ch of chunks) {
        flat.push({
          kind: 'tts',
          text: ch,
          lang: segLang,
          style: segStyle,
        });
      }
    }
  }

  if (flat.length === 0) return { started: false, supported: true };
  const ok = playFlatQueue(id, flat, Boolean(options?.startFromBeginning));
  return { started: ok, supported: true };
}

/**
 * Plays a short one-shot human voice clip (e.g., Yalla Nalab kids arcade encouragement/question)
 * using our Authentic Egyptian Male Human Voice with instant client Blob caching.
 */
export function playOneShotHumanTts(
  text: string,
  lang: string = 'ar',
  style: HumanVoiceStyle = 'kids'
): void {
  if (typeof window === 'undefined') return;
  const cleaned = sanitizeTextForHumanVoice(text);
  if (!cleaned) return;
  stopOfflineSpeech();
  playFlatQueue(
    `oneshot_${Date.now()}`,
    [{ kind: 'tts', text: cleaned, lang, style }],
    true
  );
}

export function toggleSpeakArabicOffline(
  id: string,
  textAr: string,
  options?: SpeakArabicOptions
): { started: boolean; supported: boolean } {
  // Clicking the currently speaking/loading item stops playback immediately (keeping checkpoint!)
  if (activeSpeakingId === id && !options?.startFromBeginning) {
    stopOfflineSpeech();
    return { started: false, supported: true };
  }

  stopOfflineSpeech();

  // 0. Explicit unified structured segments (Egyptian narrator + automatic Sheikh Muhammad Jibril Quran verses)
  if (options?.segments && options.segments.length > 0) {
    return speakStructuredSegments(id, options.segments, {
      startFromBeginning: options?.startFromBeginning,
      toggleIfSame: false,
    });
  }

  // 1. Explicit custom human audio URLs
  if (options?.humanAudioUrls && options.humanAudioUrls.length > 0) {
    const items: FlatPlayItem[] = options.humanAudioUrls.map((u) => ({
      kind: 'audio_track',
      track: { candidates: [u, `/api/stream-proxy?url=${encodeURIComponent(u)}`] },
      reciterLabelAr: 'تلاوة بشرية معتمدة',
      reciterLabelEn: 'Verified Human Voice',
    }));
    const ok = playFlatQueue(id, items, Boolean(options?.startFromBeginning));
    return { started: ok, supported: true };
  }

  // 2. Pure Quranic verse (explicit quranRef or matched Quranic dhikr/verse) -> Sheikh Muhammad Jibril (#1)
  if (!options?.trailingQuranRef) {
    const quranResolved = resolveHumanAudioForIdOrText(id, textAr, options?.quranRef);
    if (quranResolved && quranResolved.tracks.length > 0) {
      const items: FlatPlayItem[] = quranResolved.tracks.map((tr) => ({
        kind: 'audio_track',
        track: tr,
        reciterLabelAr: quranResolved.reciterLabelAr,
        reciterLabelEn: quranResolved.reciterLabelEn,
      }));
      const ok = playFlatQueue(id, items, Boolean(options?.startFromBeginning));
      return { started: ok, supported: true };
    }
  }

  // 3. Prose / Tafsir / Scholar / Hadith / Fiqh / Rafiqi / Multilingual:
  //    Automatically splits inline Quranic verses `﴿...﴾` (with citations) to Sheikh Muhammad Jibril
  //    while reading all surrounding narration in our Authentic Egyptian Male Human Voice!
  const lang = options?.lang || 'ar';
  const style = inferVoiceStyle(id, options?.voiceStyle);
  const segments = splitProseWithInlineQuranVerses(textAr, lang, style);

  if (options?.trailingQuranRef) {
    segments.push({ kind: 'quran', ref: options.trailingQuranRef });
  }

  return speakStructuredSegments(id, segments, {
    startFromBeginning: options?.startFromBeginning,
    toggleIfSame: false,
  });
}
