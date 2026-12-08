/**
 * Al-Zahid Worship Audio, Tactile Clicks & Adhan Engine
 * -----------------------------------------------------
 * - Zero-latency Web Audio API synthesized bead clicks ("تكة السبحة"),
 *   completion chimes, Qibla alignment tone, and task reminder chimes (100% offline).
 * - Verified authentic Adhan MP3 voices with Cache API offline storage + fallback chime.
 */

export type AdhanVoiceId =
  | 'refaat'
  | 'mustafa_ismail'
  | 'abdulbasit'
  | 'husary'
  | 'minshawi'
  | 'banna'
  | 'makkah'
  | 'madinah'
  | 'aqsa'
  | 'egypt'
  | 'chime';

export interface AdhanVoiceOption {
  id: AdhanVoiceId;
  nameAr: string;
  nameEn: string;
  url: string | null;
}

export const ADHAN_VOICES: AdhanVoiceOption[] = [
  {
    id: 'refaat',
    nameAr: 'الشيخ محمد رفعت — أذان القاهرة الخالد (مصر)',
    nameEn: 'Sheikh Muhammad Refaat — Classic Cairo Adhan (Egypt)',
    url: 'https://archive.org/download/90---azan---90---azan--many----sound----mp3---alazan/042--.mp3',
  },
  {
    id: 'mustafa_ismail',
    nameAr: 'الشيخ مصطفى إسماعيل — أذان رمضان (مصر)',
    nameEn: 'Sheikh Mustafa Ismail — Ramadan Adhan (Egypt)',
    url: 'https://archive.org/download/90---azan---90---azan--many----sound----mp3---alazan/068-.mp3',
  },
  {
    id: 'abdulbasit',
    nameAr: 'الشيخ عبد الباسط عبد الصمد — أذان القاهرة (مصر)',
    nameEn: 'Sheikh Abdul Basit Abdus Samad — Cairo Adhan (Egypt)',
    url: 'https://archive.org/download/90---azan---90---azan--many----sound----mp3---alazan/041--.mp3',
  },
  {
    id: 'husary',
    nameAr: 'الشيخ محمود خليل الحصري — أذان القاهرة (مصر)',
    nameEn: 'Sheikh Mahmoud Khalil Al-Husary — Cairo Adhan (Egypt)',
    url: 'https://archive.org/download/90---azan---90---azan--many----sound----mp3---alazan/044--.mp3',
  },
  {
    id: 'minshawi',
    nameAr: 'الشيخ محمد صديق المنشاوي — أذان خاشع (مصر)',
    nameEn: 'Sheikh Muhammad Siddiq Al-Minshawi — Reverent Adhan (Egypt)',
    url: 'https://archive.org/download/90---azan---90---azan--many----sound----mp3---alazan/048-.mp3',
  },
  {
    id: 'banna',
    nameAr: 'الشيخ محمود علي البنا — أذان القاهرة (مصر)',
    nameEn: 'Sheikh Mahmoud Ali Al-Banna — Cairo Adhan (Egypt)',
    url: 'https://archive.org/download/90---azan---90---azan--many----sound----mp3---alazan/043--.mp3',
  },
  {
    id: 'makkah',
    nameAr: 'أذان المسجد الحرام — مكة المكرمة',
    nameEn: 'Masjid Al-Haram — Makkah',
    url: 'https://cdn.aladhan.com/audio/adhans/a1.mp3',
  },
  {
    id: 'madinah',
    nameAr: 'أذان المسجد النبوي الشريف — المدينة المنورة',
    nameEn: 'Al-Masjid An-Nabawi — Madinah',
    url: 'https://cdn.aladhan.com/audio/adhans/a2.mp3',
  },
  {
    id: 'egypt',
    nameAr: 'أذان مصري تقليدي خاشع',
    nameEn: 'Egyptian Traditional Adhan',
    url: 'https://cdn.aladhan.com/audio/adhans/a9.mp3',
  },
  {
    id: 'aqsa',
    nameAr: 'أذان عذب — المسجد الأقصى',
    nameEn: 'Al-Aqsa Melodic Adhan',
    url: 'https://cdn.aladhan.com/audio/adhans/a4.mp3',
  },
  {
    id: 'chime',
    nameAr: 'تنبيه صوتي هادئ (يعمل أوفلاين دائماً)',
    nameEn: 'Gentle Offline Chime Only',
    url: null,
  },
];

export type PrayerAlertKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface WorshipPreferences {
  soundEnabled: boolean;
  vibrateEnabled: boolean;
  adhanEnabled: boolean;
  adhanVoiceId: AdhanVoiceId;
  prePrayerMinutes: 0 | 5 | 10 | 15;
  enabledPrayers: Record<PrayerAlertKey, boolean>;
  taskRemindersEnabled: boolean;
  dailyReflectionNotifs: boolean;
}

const PREFS_STORAGE_KEY = 'zahed_worship_prefs_v1';
const ADHAN_CACHE_NAME = 'zahed-adhan-audio-v1';

export const DEFAULT_WORSHIP_PREFS: WorshipPreferences = {
  soundEnabled: true,
  vibrateEnabled: true,
  adhanEnabled: true,
  adhanVoiceId: 'makkah',
  prePrayerMinutes: 10,
  enabledPrayers: {
    fajr: true,
    dhuhr: true,
    asr: true,
    maghrib: true,
    isha: true,
  },
  taskRemindersEnabled: true,
  dailyReflectionNotifs: true,
};

export function loadWorshipPrefs(): WorshipPreferences {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_WORSHIP_PREFS;
    const parsed = JSON.parse(raw) as Partial<WorshipPreferences>;
    return {
      ...DEFAULT_WORSHIP_PREFS,
      ...parsed,
      enabledPrayers: {
        ...DEFAULT_WORSHIP_PREFS.enabledPrayers,
        ...(parsed.enabledPrayers || {}),
      },
    };
  } catch {
    return DEFAULT_WORSHIP_PREFS;
  }
}

export function saveWorshipPrefs(prefs: WorshipPreferences): void {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:worship-prefs-changed', { detail: prefs }));
    }
  } catch {
    // ignore storage errors
  }
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function unlockAudioContext(): void {
  getAudioContext();
}

/**
 * Natural wooden/stone misbaha bead click ("تكة السبحة") or soft tactile UI tap
 */
export function playBeadTick(variant: 'bead' | 'tap' | 'soft' = 'bead'): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    // 1. Short resonant wood/amber body tone
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (variant === 'bead') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1180, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.032);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.042);
    } else if (variant === 'tap') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(860, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.025);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.032);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.02);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.026);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);

    // 2. Crisp micro-transient click for authentic bead impact feel
    if (variant === 'bead') {
      const bufferSize = Math.floor(ctx.sampleRate * 0.008);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 2600;
      filter.Q.value = 1.6;
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.16, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.009);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
    }
  } catch {
    // ignore audio playback errors
  }
}

/**
 * Warm harmonic 2-note chime when finishing a Dhikr, Tasbih round, or Task
 */
export function playCompletionChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [587.33, 880.0]; // D5 -> A5 calm fifth
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  } catch {
    // ignore
  }
}

/**
 * Calm resonance tone when Qibla compass locks onto Makkah
 */
export function playQiblaAlignedChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.34);
    });
  } catch {
    // ignore
  }
}

/**
 * Gentle melodic offline reminder / Adhan fallback chime
 */
export function playReminderMelody(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    // Hijaz-inspired calm contemplative interval
    const seq = [
      { f: 440, d: 0.45, t: 0 },
      { f: 466.16, d: 0.35, t: 0.42 },
      { f: 554.37, d: 0.55, t: 0.78 },
      { f: 587.33, d: 0.75, t: 1.32 },
      { f: 440, d: 0.85, t: 2.1 },
    ];
    seq.forEach(({ f, d, t }) => {
      const start = now + t;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + d + 0.05);
    });
  } catch {
    // ignore
  }
}

// =====================================================================
// ADHAN MP3 PLAYER + OFFLINE CACHE STORAGE
// =====================================================================

let activeAdhanAudio: HTMLAudioElement | null = null;
let activeAdhanObjectUrl: string | null = null;
let adhanStateListeners = new Set<(playing: boolean) => void>();

function notifyAdhanListeners(playing: boolean): void {
  adhanStateListeners.forEach((fn) => fn(playing));
}

export function subscribeAdhanPlaying(listener: (playing: boolean) => void): () => void {
  adhanStateListeners.add(listener);
  listener(Boolean(activeAdhanAudio && !activeAdhanAudio.paused));
  return () => {
    adhanStateListeners.delete(listener);
  };
}

export function isAdhanCurrentlyPlaying(): boolean {
  return Boolean(activeAdhanAudio && !activeAdhanAudio.paused);
}

export function stopAdhanAudio(): void {
  if (activeAdhanAudio) {
    try {
      activeAdhanAudio.pause();
      activeAdhanAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeAdhanAudio = null;
  }
  if (activeAdhanObjectUrl) {
    try {
      URL.revokeObjectURL(activeAdhanObjectUrl);
    } catch {
      // ignore
    }
    activeAdhanObjectUrl = null;
  }
  notifyAdhanListeners(false);
}

export async function isAdhanCachedOffline(voiceId: AdhanVoiceId): Promise<boolean> {
  const voice = ADHAN_VOICES.find((v) => v.id === voiceId);
  if (!voice?.url) return true; // chime is always offline
  if (typeof caches === 'undefined') return false;
  try {
    const cache = await caches.open(ADHAN_CACHE_NAME);
    const match = await cache.match(voice.url);
    return Boolean(match);
  } catch {
    return false;
  }
}

export async function cacheAdhanVoiceOffline(voiceId: AdhanVoiceId): Promise<boolean> {
  const voice = ADHAN_VOICES.find((v) => v.id === voiceId);
  if (!voice?.url) return true;
  if (typeof caches === 'undefined') return false;
  try {
    const cache = await caches.open(ADHAN_CACHE_NAME);
    const res = await fetch(voice.url, { mode: 'cors' });
    if (res.ok) {
      await cache.put(voice.url, res.clone());
      return true;
    }
    // Fallback opaque fetch for non-CORS audio servers
    const opaque = await fetch(voice.url, { mode: 'no-cors' });
    await cache.put(voice.url, opaque);
    return true;
  } catch {
    return false;
  }
}

export async function playAdhanVoice(voiceId: AdhanVoiceId): Promise<'mp3' | 'chime' | 'blocked'> {
  stopAdhanAudio();
  const voice = ADHAN_VOICES.find((v) => v.id === voiceId) || ADHAN_VOICES[0];

  if (!voice.url) {
    playReminderMelody();
    return 'chime';
  }

  let srcToPlay = voice.url;

  // Try loading from offline Cache API first so Adhan works with zero internet
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(ADHAN_CACHE_NAME);
      const cached = await cache.match(voice.url);
      if (cached && cached.type !== 'opaque') {
        const blob = await cached.blob();
        if (blob.size > 0) {
          activeAdhanObjectUrl = URL.createObjectURL(blob);
          srcToPlay = activeAdhanObjectUrl;
        }
      }
    } catch {
      // fallback to direct URL
    }
  }

  const audio = new Audio(srcToPlay);
  audio.preload = 'auto';
  activeAdhanAudio = audio;

  audio.onended = () => {
    stopAdhanAudio();
  };
  audio.onerror = () => {
    stopAdhanAudio();
    playReminderMelody();
  };

  try {
    await audio.play();
    notifyAdhanListeners(true);
    // Warm the offline cache silently in background if online
    if (srcToPlay === voice.url && navigator.onLine) {
      cacheAdhanVoiceOffline(voiceId).catch(() => {});
    }
    return 'mp3';
  } catch {
    stopAdhanAudio();
    playReminderMelody();
    return 'blocked';
  }
}

export function triggerGentleVibration(enabled: boolean, pattern: number | number[] = 15): void {
  if (!enabled) return;
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      // ignore
    }
  }
}
