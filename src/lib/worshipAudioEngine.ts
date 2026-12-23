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
 * Delicate, soothing tactile bead touch or soft UI tap (pure smooth sine harmonics, zero harshness)
 */
export function playBeadTick(variant: 'bead' | 'tap' | 'soft' = 'bead'): void {
  if (variant === 'bead') {
    playMisbahaBeadClack(0);
    return;
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';

    if (variant === 'tap') {
      osc.frequency.setValueAtTime(760, now);
      osc.frequency.exponentialRampToValueAtTime(480, now + 0.024);
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.032);
    } else {
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.exponentialRampToValueAtTime(410, now + 0.02);
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.028);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.038);
  } catch {
    // ignore audio playback errors
  }
}

/**
 * Delicate, silky two-bead Misbaha touch ("لمسة خرزتين ناعمة وهادئة"):
 * Designed to be soothing even across 100+ consecutive tasbihat without any sharp or tiring click:
 * Realistic, natural acoustic prayer-bead (Misbaha) collision synthesizer:
 *  1) Crisp 11ms filtered impact transient (bandpass-shaped micro-noise burst) for the physical contact of two polished wood/amber beads.
 *  2) Primary warm wooden/amber modal body resonance (~920Hz -> 600Hz) + secondary harmonic ring (~1780Hz -> 1340Hz).
 *  3) Subtle organic pitch & timing jitter per bead so every tap feels genuinely physical, never robotic.
 *  4) Soft secondary bead-settle knock ~20ms later as the bead comes to rest against its neighbor on the cord.
 */
let cachedBeadNoiseBuffer: AudioBuffer | null = null;

function getBeadNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedBeadNoiseBuffer && cachedBeadNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedBeadNoiseBuffer;
  }
  const length = Math.max(1, Math.floor(ctx.sampleRate * 0.025)); // 25ms buffer
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // Shaped transient noise with fast natural decay
  for (let i = 0; i < length; i++) {
    const env = Math.pow(1 - i / length, 2.2);
    data[i] = (Math.random() * 2 - 1) * env;
  }
  cachedBeadNoiseBuffer = buffer;
  return buffer;
}

export function playMisbahaBeadClack(beadIndex = 0): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const noiseBuf = getBeadNoiseBuffer(ctx);
    // Natural per-bead acoustic variation (real wood/stone beads vary slightly in density & contact angle)
    const naturalDrift =
      1 + (((beadIndex * 37) % 11) - 5) * 0.011 + (Math.random() - 0.5) * 0.026;

    const triggerAcousticBeadKnock = (
      startOffset: number,
      volumeScale: number,
      pitchScale: number
    ) => {
      const t0 = now + startOffset;

      // Layer 1: Physical bead-surface contact click (bandpass-filtered transient noise)
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;

      const clickBP = ctx.createBiquadFilter();
      clickBP.type = 'bandpass';
      clickBP.frequency.setValueAtTime(2480 * pitchScale, t0);
      clickBP.Q.setValueAtTime(2.3, t0);

      const clickGain = ctx.createGain();
      clickGain.gain.setValueAtTime(0.0005, t0);
      clickGain.gain.linearRampToValueAtTime(0.19 * volumeScale, t0 + 0.0012);
      clickGain.gain.exponentialRampToValueAtTime(0.0004, t0 + 0.014);

      noiseSrc.connect(clickBP);
      clickBP.connect(clickGain);
      clickGain.connect(ctx.destination);
      noiseSrc.start(t0);
      noiseSrc.stop(t0 + 0.018);

      // Layer 2: Primary warm wooden/amber bead body resonance
      const bodyOsc = ctx.createOscillator();
      const bodyFilter = ctx.createBiquadFilter();
      const bodyGain = ctx.createGain();

      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime(930 * pitchScale, t0);
      bodyOsc.frequency.exponentialRampToValueAtTime(590 * pitchScale, t0 + 0.022);

      bodyFilter.type = 'bandpass';
      bodyFilter.frequency.setValueAtTime(860 * pitchScale, t0);
      bodyFilter.Q.setValueAtTime(1.5, t0);

      bodyGain.gain.setValueAtTime(0.0005, t0);
      bodyGain.gain.linearRampToValueAtTime(0.165 * volumeScale, t0 + 0.0018);
      bodyGain.gain.exponentialRampToValueAtTime(0.0004, t0 + 0.029);

      bodyOsc.connect(bodyFilter);
      bodyFilter.connect(bodyGain);
      bodyGain.connect(ctx.destination);
      bodyOsc.start(t0);
      bodyOsc.stop(t0 + 0.034);

      // Layer 3: Polished stone/amber upper modal ring ("klak" texture)
      const ringOsc = ctx.createOscillator();
      const ringGain = ctx.createGain();

      ringOsc.type = 'sine';
      ringOsc.frequency.setValueAtTime(1790 * pitchScale, t0);
      ringOsc.frequency.exponentialRampToValueAtTime(1320 * pitchScale, t0 + 0.014);

      ringGain.gain.setValueAtTime(0.0003, t0);
      ringGain.gain.linearRampToValueAtTime(0.068 * volumeScale, t0 + 0.0015);
      ringGain.gain.exponentialRampToValueAtTime(0.0003, t0 + 0.018);

      ringOsc.connect(ringGain);
      ringGain.connect(ctx.destination);
      ringOsc.start(t0);
      ringOsc.stop(t0 + 0.022);
    };

    // Main bead collision knock
    triggerAcousticBeadKnock(0, 1.0, naturalDrift);
    // Natural neighbor-bead settle ~18-24ms later
    const settleDelay = 0.018 + Math.random() * 0.006;
    triggerAcousticBeadKnock(settleDelay, 0.36, naturalDrift * 1.08);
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
 * Celebratory calm 4-note chord when completing an entire Prayer's post-prayer Wird or the full Daily Wird
 */
export function playPrayerWirdCompleteChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6 serene arpeggio
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.13, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.46);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.48);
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
