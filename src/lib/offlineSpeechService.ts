/**
 * Al-Zahid Offline Arabic Voice Pronunciation Engine
 * --------------------------------------------------
 * Uses the device's built-in Speech Synthesis engine (100% offline, zero API calls)
 * with intelligent Arabic voice prioritization (Egyptian / Saudi / Gulf / Standard Arabic)
 * and adjustable reading pace for elderly readers, children, and non-Arabic learners.
 */

import { playBeadTick, unlockAudioContext } from './worshipAudioEngine';

export type SpeechSpeedPreset = 'slow' | 'normal';

export interface OfflineSpeechSnapshot {
  speakingId: string | null;
  speed: SpeechSpeedPreset;
  supported: boolean;
}

const SPEED_KEY = 'zahed_speech_speed_v1';

let activeSpeakingId: string | null = null;
let currentSpeed: SpeechSpeedPreset = loadSavedSpeechSpeed();
let cachedVoices: SpeechSynthesisVoice[] = [];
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
    supported: isSpeechSupported(),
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
  try {
    localStorage.setItem(SPEED_KEY, speed);
  } catch {
    // ignore
  }
  notifyListeners();
}

export function stopOfflineSpeech(): void {
  activeSpeakingId = null;
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  notifyListeners();
}

export function toggleSpeakArabicOffline(
  id: string,
  textAr: string
): { started: boolean; supported: boolean } {
  if (!isSpeechSupported()) {
    unlockAudioContext();
    playBeadTick('soft');
    return { started: false, supported: false };
  }

  // Clicking the currently speaking item stops playback immediately
  if (activeSpeakingId === id) {
    stopOfflineSpeech();
    return { started: false, supported: true };
  }

  const cleaned = sanitizeArabicForSpeech(textAr);
  if (!cleaned) return { started: false, supported: true };

  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }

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
