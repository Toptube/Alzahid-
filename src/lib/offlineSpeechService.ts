/**
 * Al-Zahid Human-First Audio & Speech Playback Engine
 * ---------------------------------------------------
 * 1. ALWAYS prioritizes verified REAL HUMAN MP3 recordings:
 *    - Sheikh Muhammad Jibreel (with Sheikh Mishary Alafasy failover) for EVERY Quranic verse.
 *    - Verified Hisn Al-Muslim human studio MP3 recordings for ALL Adhkar & Tasbih.
 * 2. Supports sequential multi-ayah playback (e.g., Surah Al-Fatihah 1:1–7) and adjustable speed.
 * 3. Only uses browser SpeechSynthesis as a fallback for general non-Adhkar text when explicitly
 *    allowed (`noRobotFallback` is false/omitted). Adhkar NEVER play robotic speech.
 */

import {
  resolveHumanAudioForIdOrText,
  type HumanAudioTrack,
} from './humanAdhkarAudioService';
import { playBeadTick, unlockAudioContext } from './worshipAudioEngine';

export type SpeechSpeedPreset = 'slow' | 'normal';

export interface OfflineSpeechSnapshot {
  speakingId: string | null;
  speed: SpeechSpeedPreset;
  supported: boolean;
  activeReciterLabelAr?: string | null;
  activeReciterLabelEn?: string | null;
}

export interface SpeakArabicOptions {
  quranRef?: { surah: number; fromAyah: number; toAyah?: number };
  humanAudioUrls?: string[];
  /** When true (default for Adhkar), NEVER fall back to robotic browser TTS */
  noRobotFallback?: boolean;
}

const SPEED_KEY = 'zahed_speech_speed_v1';

let activeSpeakingId: string | null = null;
let activeReciterLabelAr: string | null = null;
let activeReciterLabelEn: string | null = null;
let currentSpeed: SpeechSpeedPreset = loadSavedSpeechSpeed();
let cachedVoices: SpeechSynthesisVoice[] = [];
let activeAudioEl: HTMLAudioElement | null = null;
let playbackToken = 0;

const listeners = new Set<(snap: OfflineSpeechSnapshot) => void>();

function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

function loadSavedSpeechSpeed(): SpeechSpeedPreset {
  try {
    const raw = localStorage.getItem(SPEED_KEY);
    if (raw === 'slow' || raw === 'normal') return raw;
  } catch {
    // ignore
  }
  return 'normal';
}

function getSnapshot(): OfflineSpeechSnapshot {
  return {
    speakingId: activeSpeakingId,
    speed: currentSpeed,
    supported: true, // Real human HTMLAudio is supported on all browsers
    activeReciterLabelAr,
    activeReciterLabelEn,
  };
}

function notifyListeners(): void {
  const snap = getSnapshot();
  listeners.forEach((cb) => cb(snap));
}

function refreshVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  try {
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      cachedVoices = list;
    }
  } catch {
    // ignore
  }
  return cachedVoices;
}

if (isSpeechSupported()) {
  refreshVoices();
  try {
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      refreshVoices();
    });
  } catch {
    // Safari fallback
  }
}

function pickBestArabicVoice(): SpeechSynthesisVoice | null {
  const voices = refreshVoices();
  if (!voices.length) return null;

  const preferredLangs = ['ar-eg', 'ar-sa', 'ar-ae', 'ar-jo', 'ar-kw', 'ar-qa', 'ar-xa', 'ar'];
  for (const tag of preferredLangs) {
    const exact = voices.find((v) => v.lang.toLowerCase() === tag);
    if (exact) return exact;
  }
  const anyArabic = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
  return anyArabic || null;
}

function sanitizeArabicForSpeech(text: string): string {
  return text
    .replace(/[﴿﴾«»"“”„•·]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getOfflineSpeechSnapshot(): OfflineSpeechSnapshot {
  return getSnapshot();
}

export function subscribeOfflineSpeech(
  cb: (snap: OfflineSpeechSnapshot) => void
): () => void {
  listeners.add(cb);
  cb(getSnapshot());
  return () => {
    listeners.delete(cb);
  };
}

export function setOfflineSpeechSpeed(speed: SpeechSpeedPreset): void {
  currentSpeed = speed;
  if (activeAudioEl) {
    activeAudioEl.playbackRate = speed === 'slow' ? 0.85 : 1.0;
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
  activeReciterLabelAr = null;
  activeReciterLabelEn = null;

  if (activeAudioEl) {
    try {
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.pause();
      activeAudioEl.removeAttribute('src');
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }

  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  notifyListeners();
}

function playHumanTracksSequentially(
  id: string,
  tracks: HumanAudioTrack[],
  reciterLabelAr: string,
  reciterLabelEn: string
): boolean {
  if (typeof window === 'undefined' || tracks.length === 0) return false;

  const myToken = ++playbackToken;
  activeSpeakingId = id;
  activeReciterLabelAr = reciterLabelAr;
  activeReciterLabelEn = reciterLabelEn;
  notifyListeners();

  const playSegment = (trackIdx: number, candIdx: number) => {
    if (myToken !== playbackToken) return;
    if (trackIdx >= tracks.length) {
      if (activeSpeakingId === id) {
        stopOfflineSpeech();
      }
      return;
    }

    const track = tracks[trackIdx];
    if (candIdx >= track.candidates.length) {
      // Move on to next track if one segment fails all candidates
      playSegment(trackIdx + 1, 0);
      return;
    }

    if (activeAudioEl) {
      try {
        activeAudioEl.onended = null;
        activeAudioEl.onerror = null;
        activeAudioEl.pause();
      } catch {
        // ignore
      }
    }

    const audio = new Audio();
    audio.preload = 'auto';
    audio.playbackRate = currentSpeed === 'slow' ? 0.85 : 1.0;
    activeAudioEl = audio;

    audio.onended = () => {
      if (myToken !== playbackToken) return;
      playSegment(trackIdx + 1, 0);
    };

    audio.onerror = () => {
      if (myToken !== playbackToken) return;
      playSegment(trackIdx, candIdx + 1);
    };

    audio.src = track.candidates[candIdx];
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (myToken !== playbackToken) return;
        playSegment(trackIdx, candIdx + 1);
      });
    }
  };

  playSegment(0, 0);
  return true;
}

export function toggleSpeakArabicOffline(
  id: string,
  textAr: string,
  options?: SpeakArabicOptions
): { started: boolean; supported: boolean } {
  // Clicking the currently speaking item stops playback immediately
  if (activeSpeakingId === id) {
    stopOfflineSpeech();
    return { started: false, supported: true };
  }

  stopOfflineSpeech();

  // 1. Explicit custom human audio URLs
  if (options?.humanAudioUrls && options.humanAudioUrls.length > 0) {
    const tracks: HumanAudioTrack[] = options.humanAudioUrls.map((u) => ({
      candidates: [u, `/api/stream-proxy?url=${encodeURIComponent(u)}`],
    }));
    const ok = playHumanTracksSequentially(
      id,
      tracks,
      'تلاوة بشرية معتمدة',
      'Verified Human Voice'
    );
    return { started: ok, supported: true };
  }

  // 2. Verified human audio resolver (Sheikh Muhammad Jibreel for Quranic verses + Hisn Al-Muslim studio recordings)
  const humanResolved = resolveHumanAudioForIdOrText(id, textAr, options?.quranRef);
  if (humanResolved && humanResolved.tracks.length > 0) {
    const ok = playHumanTracksSequentially(
      id,
      humanResolved.tracks,
      humanResolved.reciterLabelAr,
      humanResolved.reciterLabelEn
    );
    return { started: ok, supported: true };
  }

  // 3. Strictly block robotic speech synthesis for Adhkar when requested
  if (options?.noRobotFallback) {
    unlockAudioContext();
    playBeadTick('soft');
    return { started: false, supported: false };
  }

  // 4. Fallback for general long explanatory articles only
  if (!isSpeechSupported()) {
    unlockAudioContext();
    playBeadTick('soft');
    return { started: false, supported: false };
  }

  const cleaned = sanitizeArabicForSpeech(textAr);
  if (!cleaned) return { started: false, supported: true };

  const utterance = new SpeechSynthesisUtterance(cleaned);
  utterance.lang = 'ar-EG';
  utterance.rate = currentSpeed === 'slow' ? 0.78 : 0.94;
  utterance.pitch = 1.0;

  const bestVoice = pickBestArabicVoice();
  if (bestVoice) {
    utterance.voice = bestVoice;
    utterance.lang = bestVoice.lang;
  }

  activeSpeakingId = id;
  activeReciterLabelAr = null;
  activeReciterLabelEn = null;
  notifyListeners();

  utterance.onend = () => {
    if (activeSpeakingId === id) {
      activeSpeakingId = null;
      notifyListeners();
    }
  };

  utterance.onerror = () => {
    if (activeSpeakingId === id) {
      activeSpeakingId = null;
      notifyListeners();
    }
  };

  try {
    window.speechSynthesis.speak(utterance);
    return { started: true, supported: true };
  } catch {
    activeSpeakingId = null;
    notifyListeners();
    return { started: false, supported: false };
  }
}
