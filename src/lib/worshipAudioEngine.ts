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

export type FajrAdhanVoiceId = 'afasy_fajr' | 'makkah_fajr' | 'egypt_fajr' | 'chime';
export type IqamahVoiceId = 'basnawi_makkah' | 'haram_classic' | 'short_muezzin';
export type IqamahAlertMode = 'iqamah_voice' | 'reminder_voice' | 'silent';
export type AdhkarReciterPref = 'afasy' | 'jibril' | 'shaarawy';
export type WorshipAudioKind = 'adhan' | 'fajr' | 'iqamah' | 'post_dua' | 'announcement';

export interface WorshipAudioUiState {
  activeKind: WorshipAudioKind | null;
  loadingKind: WorshipAudioKind | null;
}

export const FAJR_ADHAN_VOICES: ReadonlyArray<{
  id: FajrAdhanVoiceId;
  nameAr: string;
  nameEn: string;
  url: string | null;
}> = [
  {
    id: 'afasy_fajr',
    nameAr: 'الشيخ مشاري العفاسي — أذان الفجر (الصلاة خير من النوم)',
    nameEn: 'Mishary Al-Afasy — Fajr Adhan',
    url: 'https://archive.org/download/adhan-fajr-afasy/Adhan-Fajr-Afasy.mp3',
  },
  {
    id: 'makkah_fajr',
    nameAr: 'المسجد الحرام — أذان الفجر (الصلاة خير من النوم)',
    nameEn: 'Masjid Al-Haram Makkah — Fajr Adhan',
    url: 'https://archive.org/download/AlharamAlmakki_20150130/%7C%7C~%20AdhanFajr10-4-1436.mp3',
  },
  {
    id: 'egypt_fajr',
    nameAr: 'أذان الفجر المصري الخاشع (الصلاة خير من النوم)',
    nameEn: 'Egyptian Classic — Fajr Adhan',
    url: 'https://archive.org/download/90---azan---90---azan--many----sound----mp3---alazan/001-.mp3',
  },
  {
    id: 'chime',
    nameAr: 'تنبيه صوتي هادئ فقط',
    nameEn: 'Gentle Chime Only',
    url: null,
  },
];

export const IQAMAH_VOICES: ReadonlyArray<{
  id: IqamahVoiceId;
  nameAr: string;
  nameEn: string;
  url: string;
}> = [
  {
    id: 'basnawi_makkah',
    nameAr: 'الشيخ أحمد بصنوي — إقامة المسجد الحرام بمكة',
    nameEn: 'Sheikh Ahmad Basnawi — Makkah Haram Iqamah',
    url: 'https://archive.org/download/IqamaMakkahFajr3111434SheikhAhmadBasnawi/Iqama%20-%20Makkah%20Fajr%20%5B3-11-1434%5D%20Sheikh%20Ahmad%20Basnawi.mp3',
  },
  {
    id: 'haram_classic',
    nameAr: 'إقامة الصلاة الكاملة — صوت مؤذن نقي وخاشع',
    nameEn: 'Full Clear Muezzin Iqamah',
    url: 'https://archive.org/download/iqamah_athan/iqamah.mp3',
  },
  {
    id: 'short_muezzin',
    nameAr: 'إقامة الصلاة السريعة — مؤذن المسجد',
    nameEn: 'Crisp Mosque Iqamah',
    url: 'https://archive.org/download/b_iqamah/b_iqamah.mp3',
  },
];

export const POST_ADHAN_DUA_META = {
  titleAr: 'دعاء ما بعد الأذان — الشيخ محمد متولي الشعراوي',
  titleEn: 'Post-Adhan Supplication — Imam Al-Shaarawi',
  primaryUrl: 'https://archive.org/download/mhapps_sharawy_doaa/sharawy_doaa_24.mp3',
  backupUrl: 'https://www.hisnmuslim.com/audio/ar/23.mp3',
  textAr:
    'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ سَيِّدَنَا مُحَمَّداً الْوَسِيلَةَ وَالْفَضِيلَةَ، وَالدَّرَجَةَ الْعَالِيَةَ الرَّفِيعَةَ، وَابْعَثْهُ اللَّهُمَّ مَقَاماً مَحْمُوداً الَّذِي وَعَدْتَهُ، وَصَلِّ اللَّهُمَّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ.',
};

export type PrayerAlertKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface WorshipPreferences {
  soundEnabled: boolean;
  vibrateEnabled: boolean;
  adhanEnabled: boolean;
  adhanVoiceId: AdhanVoiceId;
  fajrAdhanVoiceId: FajrAdhanVoiceId;
  /** Automatically play Sheikh Al-Shaarawi Post-Adhan Dua immediately after every Adhan */
  postAdhanDuaAuto: boolean;
  prePrayerMinutes: 0 | 5 | 10 | 15;
  enabledPrayers: Record<PrayerAlertKey, boolean>;
  /** Iqamah alert mode: full Muezzin Iqamah, warm human voice reminder, or silent */
  iqamahMode: IqamahAlertMode;
  iqamahVoiceId: IqamahVoiceId;
  /** Minutes between Adhan and Iqamah per prayer */
  iqamahMinutes: Record<PrayerAlertKey, number>;
  /** Adhkar & Scheduled Audio Preferences */
  adhkarReciter: AdhkarReciterPref;
  adhkarAutoPlayNext: boolean;
  includeYasinInMorning: boolean;
  postPrayerAdhkarAuto: boolean;
  postPrayerAdhkarDelayMin: number;
  morningAdhkarMode: 'auto_after_fajr' | 'custom_time' | 'off';
  morningAdhkarTime: string; // HH:MM (24h)
  eveningAdhkarMode: 'auto_after_asr' | 'auto_after_isha' | 'custom_time' | 'off';
  eveningAdhkarTime: string; // HH:MM (24h)
  backgroundNotificationsEnabled: boolean;
  backgroundAudioKeepAlive: boolean;
  taskRemindersEnabled: boolean;
  dailyReflectionNotifs: boolean;
}

const PREFS_STORAGE_KEY = 'zahed_worship_prefs_v1';
const ADHAN_CACHE_NAME = 'zahed-adhan-audio-v1';

export const DEFAULT_WORSHIP_PREFS: WorshipPreferences = {
  soundEnabled: true,
  vibrateEnabled: true,
  adhanEnabled: true,
  adhanVoiceId: 'refaat',
  fajrAdhanVoiceId: 'afasy_fajr',
  postAdhanDuaAuto: true,
  prePrayerMinutes: 10,
  enabledPrayers: {
    fajr: true,
    dhuhr: true,
    asr: true,
    maghrib: true,
    isha: true,
  },
  iqamahMode: 'iqamah_voice',
  iqamahVoiceId: 'basnawi_makkah',
  iqamahMinutes: {
    fajr: 20,
    dhuhr: 15,
    asr: 15,
    maghrib: 10,
    isha: 15,
  },
  adhkarReciter: 'afasy',
  adhkarAutoPlayNext: true,
  includeYasinInMorning: true,
  postPrayerAdhkarAuto: true,
  postPrayerAdhkarDelayMin: 12,
  morningAdhkarMode: 'auto_after_fajr',
  morningAdhkarTime: '06:00',
  eveningAdhkarMode: 'auto_after_asr',
  eveningAdhkarTime: '21:30',
  backgroundNotificationsEnabled: true,
  backgroundAudioKeepAlive: true,
  taskRemindersEnabled: true,
  dailyReflectionNotifs: true,
};

export function loadWorshipPrefs(): WorshipPreferences {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_WORSHIP_PREFS;
    const parsed = JSON.parse(raw) as Partial<WorshipPreferences>;
    const validIqamahIds: IqamahVoiceId[] = ['basnawi_makkah', 'haram_classic', 'short_muezzin'];
    const safeIqamahVoice: IqamahVoiceId = validIqamahIds.includes(
      parsed.iqamahVoiceId as IqamahVoiceId
    )
      ? (parsed.iqamahVoiceId as IqamahVoiceId)
      : 'basnawi_makkah';
    return {
      ...DEFAULT_WORSHIP_PREFS,
      ...parsed,
      iqamahVoiceId: safeIqamahVoice,
      enabledPrayers: {
        ...DEFAULT_WORSHIP_PREFS.enabledPrayers,
        ...(parsed.enabledPrayers || {}),
      },
      iqamahMinutes: {
        ...DEFAULT_WORSHIP_PREFS.iqamahMinutes,
        ...(parsed.iqamahMinutes || {}),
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
// ADHAN, FAJR, IQAMAH & SHEIKH AL-SHAARAWI POST-ADHAN DUA ENGINE
// =====================================================================

let activeAdhanAudio: HTMLAudioElement | null = null;
let activeAdhanObjectUrl: string | null = null;
let worshipAudioSessionToken = 0;
let worshipAudioState: WorshipAudioUiState = { activeKind: null, loadingKind: null };
const adhanStateListeners = new Set<(playing: boolean) => void>();
const worshipAudioStateListeners = new Set<(state: WorshipAudioUiState) => void>();

function emitWorshipAudioState(next: WorshipAudioUiState): void {
  worshipAudioState = next;
  const isAnyPlaying = next.activeKind !== null;
  adhanStateListeners.forEach((fn) => fn(isAnyPlaying));
  worshipAudioStateListeners.forEach((fn) => fn(next));
}

export function subscribeAdhanPlaying(listener: (playing: boolean) => void): () => void {
  adhanStateListeners.add(listener);
  listener(worshipAudioState.activeKind !== null);
  return () => {
    adhanStateListeners.delete(listener);
  };
}

export function subscribeWorshipAudioState(
  listener: (state: WorshipAudioUiState) => void
): () => void {
  worshipAudioStateListeners.add(listener);
  listener(worshipAudioState);
  return () => {
    worshipAudioStateListeners.delete(listener);
  };
}

export function isAdhanCurrentlyPlaying(): boolean {
  return worshipAudioState.activeKind !== null;
}

export function stopAdhanAudio(): void {
  worshipAudioSessionToken += 1;
  if (activeAdhanAudio) {
    try {
      activeAdhanAudio.onended = null;
      activeAdhanAudio.onerror = null;
      activeAdhanAudio.pause();
      activeAdhanAudio.currentTime = 0;
      activeAdhanAudio.removeAttribute('src');
      activeAdhanAudio.load();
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
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  setMediaSessionPlaybackState('none');
  emitWorshipAudioState({ activeKind: null, loadingKind: null });
}

export async function isAdhanCachedOffline(voiceId: AdhanVoiceId): Promise<boolean> {
  const voice = ADHAN_VOICES.find((v) => v.id === voiceId);
  if (!voice?.url) return true;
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
    const opaque = await fetch(voice.url, { mode: 'no-cors' });
    await cache.put(voice.url, opaque);
    return true;
  } catch {
    return false;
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

// =====================================================================
// MEDIASESSION & SCREEN WAKE-LOCK BACKGROUND SUPPORT
// =====================================================================

let activeWakeLock: { release?: () => Promise<void> } | null = null;

export async function requestWorshipWakeLock(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) return false;
  try {
    const nav = navigator as Navigator & {
      wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
    };
    if (!nav.wakeLock) return false;
    activeWakeLock = await nav.wakeLock.request('screen');
    return true;
  } catch {
    return false;
  }
}

export function releaseWorshipWakeLock(): void {
  if (activeWakeLock?.release) {
    activeWakeLock.release().catch(() => {});
  }
  activeWakeLock = null;
}

export function updateWorshipMediaSession(
  meta: { title: string; artist: string; album?: string },
  handlers?: {
    onPlay?: () => void;
    onPause?: () => void;
    onNext?: () => void;
    onPrev?: () => void;
    onStop?: () => void;
  }
): void {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  try {
    const ms = navigator.mediaSession;
    if (typeof MediaMetadata !== 'undefined') {
      ms.metadata = new MediaMetadata({
        title: meta.title,
        artist: meta.artist,
        album: meta.album || 'موسوعة الزاهد الإسلامية الشاملة',
        artwork: [
          { src: './pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: './pwa-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
      });
    }
    const safeSet = (action: MediaSessionAction, fn?: () => void) => {
      try {
        ms.setActionHandler(action, fn ? () => fn() : null);
      } catch {
        // unsupported action on this browser
      }
    };
    safeSet('play', handlers?.onPlay);
    safeSet('pause', handlers?.onPause);
    safeSet('nexttrack', handlers?.onNext);
    safeSet('previoustrack', handlers?.onPrev);
    safeSet('stop', handlers?.onStop);
  } catch {
    // ignore MediaSession errors
  }
}

function setMediaSessionPlaybackState(state: 'playing' | 'paused' | 'none'): void {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.playbackState = state;
  } catch {
    // ignore
  }
}

async function playCachedOrDirectWorshipUrl(
  url: string,
  meta: { title: string; artist: string },
  kind: WorshipAudioKind,
  token: number,
  onCompleted?: () => void
): Promise<'mp3' | 'failed'> {
  if (token !== worshipAudioSessionToken) return 'failed';
  let srcToPlay = url;

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(ADHAN_CACHE_NAME);
      const cached = await cache.match(url);
      if (cached && cached.type !== 'opaque') {
        const blob = await cached.blob();
        if (blob.size > 0 && token === worshipAudioSessionToken) {
          activeAdhanObjectUrl = URL.createObjectURL(blob);
          srcToPlay = activeAdhanObjectUrl;
        }
      }
    } catch {
      // fallback to direct URL
    }
  }

  if (token !== worshipAudioSessionToken) return 'failed';

  return new Promise<'mp3' | 'failed'>((resolve) => {
    const audio = new Audio(srcToPlay);
    audio.preload = 'auto';
    (audio as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
    activeAdhanAudio = audio;

    let settled = false;
    const finish = (status: 'mp3' | 'failed') => {
      if (settled) return;
      settled = true;
      resolve(status);
    };

    // Guard against hanging external streams (e.g., slow archive mirror)
    const stallTimer = window.setTimeout(() => {
      if (!settled && audio.readyState < 2) {
        try {
          audio.pause();
        } catch {
          // ignore
        }
        finish('failed');
      }
    }, 9000);

    audio.onended = () => {
      window.clearTimeout(stallTimer);
      if (token !== worshipAudioSessionToken) return;
      setMediaSessionPlaybackState('none');
      if (onCompleted) {
        emitWorshipAudioState({ activeKind: null, loadingKind: null });
        onCompleted();
      } else {
        stopAdhanAudio();
      }
    };

    audio.onerror = () => {
      window.clearTimeout(stallTimer);
      if (token !== worshipAudioSessionToken) {
        finish('failed');
        return;
      }
      finish('failed');
    };

    audio
      .play()
      .then(() => {
        window.clearTimeout(stallTimer);
        if (token !== worshipAudioSessionToken) {
          audio.pause();
          finish('failed');
          return;
        }
        emitWorshipAudioState({ activeKind: kind, loadingKind: null });
        setMediaSessionPlaybackState('playing');
        updateWorshipMediaSession(meta, {
          onPause: () => stopAdhanAudio(),
          onStop: () => stopAdhanAudio(),
        });
        if (
          srcToPlay === url &&
          typeof navigator !== 'undefined' &&
          navigator.onLine &&
          typeof caches !== 'undefined'
        ) {
          caches
            .open(ADHAN_CACHE_NAME)
            .then((cache) =>
              fetch(url, { mode: 'cors' })
                .then((res) => (res.ok ? cache.put(url, res.clone()) : undefined))
                .catch(() => {})
            )
            .catch(() => {});
        }
        finish('mp3');
      })
      .catch(() => {
        window.clearTimeout(stallTimer);
        finish('failed');
      });
  });
}

/**
 * Plays Sheikh Muhammad Metwally Al-Shaarawi's authentic Post-Adhan Dua
 * («اللهم رب هذه الدعوة التامة والصلاة القائمة...») automatically after any Adhan,
 * with verified Hisn al-Muslim and warm human Arabic TTS fallbacks.
 */
export async function playPostAdhanDua(): Promise<'mp3' | 'tts' | 'blocked'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  emitWorshipAudioState({ activeKind: null, loadingKind: 'post_dua' });

  const candidates = [POST_ADHAN_DUA_META.primaryUrl, POST_ADHAN_DUA_META.backupUrl];
  for (const url of candidates) {
    if (token !== worshipAudioSessionToken) return 'blocked';
    const res = await playCachedOrDirectWorshipUrl(
      url,
      {
        title: 'دعاء ما بعد الأذان',
        artist: POST_ADHAN_DUA_META.titleAr,
      },
      'post_dua',
      token
    );
    if (res === 'mp3') return 'mp3';
  }

  if (token !== worshipAudioSessionToken) return 'blocked';
  const spoken = await playHumanArabicAnnouncement(POST_ADHAN_DUA_META.textAr, 'post_dua');
  return spoken === 'chime' ? 'blocked' : 'tts';
}

export async function playAdhanVoice(
  voiceId: AdhanVoiceId,
  options?: { chainPostDua?: boolean }
): Promise<'mp3' | 'chime' | 'blocked'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  const voice = ADHAN_VOICES.find((v) => v.id === voiceId) || ADHAN_VOICES[0];

  if (!voice.url) {
    playReminderMelody();
    if (options?.chainPostDua) {
      window.setTimeout(() => {
        void playPostAdhanDua();
      }, 3100);
    }
    return 'chime';
  }

  emitWorshipAudioState({ activeKind: null, loadingKind: 'adhan' });
  const chainHandler = options?.chainPostDua
    ? () => {
        window.setTimeout(() => {
          void playPostAdhanDua();
        }, 450);
      }
    : undefined;

  const primary = await playCachedOrDirectWorshipUrl(
    voice.url,
    { title: 'أذان الصلاة', artist: voice.nameAr },
    'adhan',
    token,
    chainHandler
  );
  if (primary === 'mp3') return 'mp3';
  if (token !== worshipAudioSessionToken) return 'blocked';

  // Automatic resilient fallback to verified Archive/CDN voice if primary stalls
  const backup = ADHAN_VOICES.find((v) => v.id !== voice.id && v.id === 'refaat') ||
    ADHAN_VOICES.find((v) => v.id !== voice.id && Boolean(v.url));
  if (backup?.url) {
    const second = await playCachedOrDirectWorshipUrl(
      backup.url,
      { title: 'أذان الصلاة', artist: backup.nameAr },
      'adhan',
      token,
      chainHandler
    );
    if (second === 'mp3') return 'mp3';
  }

  if (token === worshipAudioSessionToken) {
    emitWorshipAudioState({ activeKind: null, loadingKind: null });
    playReminderMelody();
  }
  return 'blocked';
}

export async function playFajrAdhanVoice(
  voiceId: FajrAdhanVoiceId,
  options?: { chainPostDua?: boolean }
): Promise<'mp3' | 'chime' | 'blocked'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  const voice = FAJR_ADHAN_VOICES.find((v) => v.id === voiceId) || FAJR_ADHAN_VOICES[0];

  if (!voice.url) {
    playReminderMelody();
    if (options?.chainPostDua) {
      window.setTimeout(() => {
        void playPostAdhanDua();
      }, 3100);
    }
    return 'chime';
  }

  emitWorshipAudioState({ activeKind: null, loadingKind: 'fajr' });
  const chainHandler = options?.chainPostDua
    ? () => {
        window.setTimeout(() => {
          void playPostAdhanDua();
        }, 450);
      }
    : undefined;

  const primary = await playCachedOrDirectWorshipUrl(
    voice.url,
    { title: 'أذان الفجر — الصلاة خير من النوم', artist: voice.nameAr },
    'fajr',
    token,
    chainHandler
  );
  if (primary === 'mp3') return 'mp3';
  if (token !== worshipAudioSessionToken) return 'blocked';

  const fallback = FAJR_ADHAN_VOICES.find((v) => v.id !== voice.id && Boolean(v.url));
  if (fallback?.url) {
    const second = await playCachedOrDirectWorshipUrl(
      fallback.url,
      { title: 'أذان الفجر — الصلاة خير من النوم', artist: fallback.nameAr },
      'fajr',
      token,
      chainHandler
    );
    if (second === 'mp3') return 'mp3';
  }

  if (token === worshipAudioSessionToken) {
    emitWorshipAudioState({ activeKind: null, loadingKind: null });
    playReminderMelody();
  }
  return 'blocked';
}

export async function playHumanArabicAnnouncement(
  textAr: string,
  kind: WorshipAudioKind = 'announcement'
): Promise<'tts' | 'speech' | 'chime'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  const cleanText = textAr.trim();
  if (!cleanText) return 'chime';

  emitWorshipAudioState({ activeKind: null, loadingKind: kind });

  // 1. Warm natural Arabic neural male voice via /api/tts
  try {
    const ttsUrl = `/api/tts?lang=ar&text=${encodeURIComponent(cleanText)}`;
    const res = await fetch(ttsUrl);
    const ct = res.headers.get('content-type') || '';
    if (res.ok && ct.includes('audio') && token === worshipAudioSessionToken) {
      const blob = await res.blob();
      if (blob.size > 400 && token === worshipAudioSessionToken) {
        const objUrl = URL.createObjectURL(blob);
        activeAdhanObjectUrl = objUrl;
        const audio = new Audio(objUrl);
        audio.preload = 'auto';
        (audio as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
        activeAdhanAudio = audio;
        audio.onended = () => {
          if (token !== worshipAudioSessionToken) return;
          setMediaSessionPlaybackState('none');
          stopAdhanAudio();
        };
        audio.onerror = () => {
          if (token !== worshipAudioSessionToken) return;
          setMediaSessionPlaybackState('none');
          stopAdhanAudio();
        };
        await audio.play();
        if (token !== worshipAudioSessionToken) {
          audio.pause();
          return 'chime';
        }
        emitWorshipAudioState({ activeKind: kind, loadingKind: null });
        setMediaSessionPlaybackState('playing');
        updateWorshipMediaSession(
          { title: cleanText.slice(0, 64), artist: 'تنبيه صوتي — موسوعة الزاهد' },
          { onPause: () => stopAdhanAudio(), onStop: () => stopAdhanAudio() }
        );
        return 'tts';
      }
    }
  } catch {
    // Fall through cleanly to native Arabic SpeechSynthesis
  }

  if (token !== worshipAudioSessionToken) return 'chime';

  // 2. Native Arabic SpeechSynthesis fallback (always warm human voice — NEVER a harsh beep!)
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'ar-EG';
      utter.rate = 0.92;
      utter.onstart = () => {
        if (token === worshipAudioSessionToken) {
          emitWorshipAudioState({ activeKind: kind, loadingKind: null });
        }
      };
      utter.onend = () => {
        if (token === worshipAudioSessionToken) {
          emitWorshipAudioState({ activeKind: null, loadingKind: null });
        }
      };
      utter.onerror = () => {
        if (token === worshipAudioSessionToken) {
          emitWorshipAudioState({ activeKind: null, loadingKind: null });
        }
      };
      window.speechSynthesis.speak(utter);
      emitWorshipAudioState({ activeKind: kind, loadingKind: null });
      return 'speech';
    } catch {
      // ignore
    }
  }

  emitWorshipAudioState({ activeKind: null, loadingKind: null });
  return 'chime';
}

export async function playIqamahVoice(
  voiceId: IqamahVoiceId,
  mode: IqamahAlertMode,
  prayerLabelAr: string
): Promise<'mp3' | 'tts' | 'silent' | 'blocked'> {
  if (mode === 'silent') return 'silent';

  if (mode === 'reminder_voice') {
    await playHumanArabicAnnouncement(
      `حان الآن موعد إقامة صلاة ${prayerLabelAr}، حيّ على الصلاة، حيّ على الفلاح.`,
      'iqamah'
    );
    return 'tts';
  }

  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  emitWorshipAudioState({ activeKind: null, loadingKind: 'iqamah' });

  const voice = IQAMAH_VOICES.find((v) => v.id === voiceId) || IQAMAH_VOICES[0];
  const ordered = [voice, ...IQAMAH_VOICES.filter((v) => v.id !== voice.id)];

  for (const candidate of ordered) {
    if (token !== worshipAudioSessionToken) return 'blocked';
    const res = await playCachedOrDirectWorshipUrl(
      candidate.url,
      { title: `إقامة صلاة ${prayerLabelAr}`, artist: candidate.nameAr },
      'iqamah',
      token
    );
    if (res === 'mp3') return 'mp3';
  }

  if (token !== worshipAudioSessionToken) return 'blocked';
  await playHumanArabicAnnouncement(
    `قد قامت الصلاة، حان الآن موعد إقامة صلاة ${prayerLabelAr}.`,
    'iqamah'
  );
  return 'tts';
}

// =====================================================================
// ADHKAR CONTINUOUS SHEIKH AUDIO ENGINE (WITH BACKGROUND MEDIASESSION)
// =====================================================================

export type AdhkarPlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused';

let activeAdhkarAudio: HTMLAudioElement | null = null;
let activeAdhkarObjectUrl: string | null = null;
let adhkarSessionToken = 0;
let adhkarStatus: AdhkarPlaybackStatus = 'idle';
const adhkarStatusListeners = new Set<(status: AdhkarPlaybackStatus) => void>();

function setAdhkarStatus(next: AdhkarPlaybackStatus): void {
  adhkarStatus = next;
  adhkarStatusListeners.forEach((fn) => fn(next));
}

export function subscribeAdhkarAudioStatus(
  listener: (status: AdhkarPlaybackStatus) => void
): () => void {
  adhkarStatusListeners.add(listener);
  listener(adhkarStatus);
  return () => {
    adhkarStatusListeners.delete(listener);
  };
}

export function stopAdhkarAudio(): void {
  adhkarSessionToken += 1;
  if (activeAdhkarAudio) {
    try {
      activeAdhkarAudio.onended = null;
      activeAdhkarAudio.onerror = null;
      activeAdhkarAudio.pause();
      activeAdhkarAudio.removeAttribute('src');
      activeAdhkarAudio.load();
    } catch {
      // ignore
    }
    activeAdhkarAudio = null;
  }
  if (activeAdhkarObjectUrl) {
    try {
      URL.revokeObjectURL(activeAdhkarObjectUrl);
    } catch {
      // ignore
    }
    activeAdhkarObjectUrl = null;
  }
  setMediaSessionPlaybackState('none');
  setAdhkarStatus('idle');
}

export function pauseAdhkarAudio(): void {
  if (activeAdhkarAudio && !activeAdhkarAudio.paused) {
    try {
      activeAdhkarAudio.pause();
      setMediaSessionPlaybackState('paused');
      setAdhkarStatus('paused');
    } catch {
      // ignore
    }
  }
}

export async function resumeAdhkarAudio(): Promise<boolean> {
  if (activeAdhkarAudio && activeAdhkarAudio.paused) {
    try {
      await activeAdhkarAudio.play();
      setMediaSessionPlaybackState('playing');
      setAdhkarStatus('playing');
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

/**
 * Plays a sequence of MP3 candidate URLs for a Dhikr (trying each verified Sheikh/Hisn URL,
 * then falling back to warm human Arabic /api/tts so NO Dhikr is ever silently dead!).
 * Supports background & lock-screen playback via MediaSession.
 */
export async function playAdhkarAudioTrack(options: {
  urls: string[];
  fallbackTextAr: string;
  title: string;
  artist: string;
  onEnded?: () => void;
  onNextTrack?: () => void;
  onPrevTrack?: () => void;
}): Promise<boolean> {
  stopAdhkarAudio();
  const token = ++adhkarSessionToken;
  setAdhkarStatus('loading');

  const tryDirectUrl = (url: string): Promise<boolean> =>
    new Promise((resolve) => {
      if (token !== adhkarSessionToken) {
        resolve(false);
        return;
      }
      const audio = new Audio();
      audio.preload = 'auto';
      (audio as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
      audio.src = url;
      activeAdhkarAudio = audio;

      let settled = false;
      const done = (ok: boolean) => {
        if (settled) return;
        settled = true;
        resolve(ok);
      };

      const failTimer = window.setTimeout(() => {
        if (!settled && audio.readyState < 2) {
          try {
            audio.pause();
          } catch {
            // ignore
          }
          done(false);
        }
      }, 9500);

      audio.onended = () => {
        if (token !== adhkarSessionToken) return;
        setAdhkarStatus('idle');
        options.onEnded?.();
      };

      audio.onerror = () => {
        window.clearTimeout(failTimer);
        if (token !== adhkarSessionToken) {
          done(false);
          return;
        }
        done(false);
      };

      audio
        .play()
        .then(() => {
          window.clearTimeout(failTimer);
          if (token !== adhkarSessionToken) {
            audio.pause();
            done(false);
            return;
          }
          setAdhkarStatus('playing');
          setMediaSessionPlaybackState('playing');
          updateWorshipMediaSession(
            {
              title: options.title,
              artist: options.artist,
              album: 'حصن المسلم والأذكار اليومية — الزاهد',
            },
            {
              onPlay: () => {
                void resumeAdhkarAudio();
              },
              onPause: () => pauseAdhkarAudio(),
              onNext: options.onNextTrack,
              onPrev: options.onPrevTrack,
              onStop: () => stopAdhkarAudio(),
            }
          );
          done(true);
        })
        .catch(() => {
          window.clearTimeout(failTimer);
          done(false);
        });
    });

  // 1. Try each direct Sheikh / Hisn al-Muslim MP3 URL
  for (const url of options.urls) {
    if (!url) continue;
    const ok = await tryDirectUrl(url);
    if (ok) return true;
    if (token !== adhkarSessionToken) return false;
  }

  // 2. Fallback: warm human Arabic neural voice via /api/tts
  const cleanText = options.fallbackTextAr
    .replace(/[﴿﴾«»•·\n]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 900);

  if (cleanText && token === adhkarSessionToken) {
    try {
      const res = await fetch(`/api/tts?lang=ar&text=${encodeURIComponent(cleanText)}`);
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('audio') && token === adhkarSessionToken) {
        const blob = await res.blob();
        if (blob.size > 400 && token === adhkarSessionToken) {
          const objUrl = URL.createObjectURL(blob);
          activeAdhkarObjectUrl = objUrl;
          const ok = await tryDirectUrl(objUrl);
          if (ok) return true;
        }
      }
    } catch {
      // ignore
    }
  }

  if (token === adhkarSessionToken) {
    setAdhkarStatus('idle');
  }
  return false;
}

// =====================================================================
// OS & SERVICE WORKER BACKGROUND NOTIFICATIONS
// =====================================================================

export type WorshipNotificationPermission = NotificationPermission | 'unsupported';

export function getWorshipNotificationPermission(): WorshipNotificationPermission {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  return Notification.permission;
}

export async function requestWorshipNotificationPermission(): Promise<WorshipNotificationPermission> {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

export async function showWorshipBackgroundNotification(
  title: string,
  body: string,
  targetUrl = '/adhkar/prayer'
): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;

  const notifOptions: NotificationOptions & { data?: Record<string, string> } = {
    body,
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    tag: `zahed-worship-${targetUrl}`,
    data: { url: targetUrl },
  };

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, notifOptions);
        return true;
      }
    }
  } catch {
    // fallback to standard window Notification
  }

  try {
    new Notification(title, notifOptions);
    return true;
  } catch {
    return false;
  }
}

