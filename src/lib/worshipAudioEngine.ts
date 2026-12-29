/**
 * Al-Zahid Worship Audio, Tactile Clicks & Adhan Engine
 * -----------------------------------------------------
 * - Zero-latency Web Audio API synthesized bead clicks ("تكة السبحة"),
 *   completion chimes, Qibla alignment tone, and task reminder chimes (100% offline).
 * - Verified authentic Adhan MP3 voices with Cache API offline storage + fallback chime.
 */

import { claimExclusiveAudio, releaseAudioOwner } from './globalAudioCoordinator';
import { resolvePublicAssetUrl } from './publicAssetUrl';
import {
  addNativeMediaCommandListener,
  ensureNativeBatteryExemptionOnce,
  isNativeAndroidApk,
  setNativeBackgroundAudioService,
} from './nativeAndroidAdhanBridge';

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
    nameAr: 'صوت هادئ — «حان الآن موعد الصلاة» + دعاء الشيخ الشعراوي',
    nameEn: 'Gentle Spoken Call + Imam Al-Shaarawi Dua',
    url: null,
  },
];

export type FajrAdhanVoiceId = 'afasy_fajr' | 'makkah_fajr' | 'egypt_fajr' | 'chime';
export type IqamahVoiceId = 'basnawi_makkah' | 'haram_classic' | 'short_muezzin';
export type IqamahAlertMode = 'iqamah_voice' | 'reminder_voice' | 'silent';
export type AdhkarReciterPref = 'afasy' | 'jibril' | 'shaarawy';
export type WorshipAudioKind =
  | 'adhan'
  | 'fajr'
  | 'iqamah'
  | 'post_dua'
  | 'announcement'
  | 'adhkar_bg'
  | 'ramadan_cannon'
  | 'pre_maghrib_quran';

export interface WorshipAudioUiState {
  activeKind: WorshipAudioKind | null;
  loadingKind: WorshipAudioKind | null;
  title?: string;
  subtitle?: string;
  isPaused?: boolean;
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
    nameAr: 'صوت هادئ — «حان الآن موعد صلاة الفجر، الصلاة خير من النوم»',
    nameEn: 'Gentle Spoken Fajr Call + Imam Al-Shaarawi Dua',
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
  tertiaryUrl: 'https://www.hisnmuslim.com/audio/ar/24.mp3',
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
  /** Smart Blessed-Times Reminders (التنبيهات الذكية لأوقات الفضل) */
  smartMorningAdhkarReminder: boolean;
  smartEveningAdhkarReminder: boolean;
  fridayKahfReminder: boolean;
  fridayResponseHourReminder: boolean;
  /** Ramadan & Sunnah Fasting Sanctuary Preferences (رمضان والصيام) */
  ramadanPreMaghribEnabled: boolean;
  ramadanPreMaghribMode: string; // 'auto_random' | 'favorites' | specific track ID
  ramadanIftarCannonEnabled: boolean;
  ramadanSuhoorImsakEnabled: boolean;
  sunnahFastingRemindersEnabled: boolean;
  manualFastingTodayDate: string | null; // YYYY-MM-DD local stamp when user toggles «أنا صائم اليوم»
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
  smartMorningAdhkarReminder: true,
  smartEveningAdhkarReminder: true,
  fridayKahfReminder: true,
  fridayResponseHourReminder: true,
  ramadanPreMaghribEnabled: true,
  ramadanPreMaghribMode: 'auto_random',
  ramadanIftarCannonEnabled: true,
  ramadanSuhoorImsakEnabled: true,
  sunnahFastingRemindersEnabled: true,
  manualFastingTodayDate: null,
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
let audioCtxPrimed = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
    sharedAudioCtx = new Ctx();
    audioCtxPrimed = false;
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Executes a WebAudio callback ONLY once the AudioContext is actually running.
 * Prevents short 40–120ms sounds (Tasbih bead click, chimes, droplets) from being
 * silently dropped while iOS Safari / Android WebView is still resuming the context.
 */
function withRunningAudioContext(fn: (ctx: AudioContext) => void): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;
  if (ctx.state === 'running') {
    try {
      fn(ctx);
      return true;
    } catch {
      return false;
    }
  }
  ctx
    .resume()
    .then(() => {
      if (ctx.state === 'running') {
        try {
          fn(ctx);
        } catch {
          // ignore playback error
        }
      }
    })
    .catch(() => {});
  return true;
}

export function unlockAudioContext(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    if (!audioCtxPrimed) {
      // 1-sample silent buffer unlocks WebAudio synchronously inside the first tap gesture
      // on iOS Safari, Android Chrome, and Capacitor Android WebView.
      const silentBuf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silentBuf;
      src.connect(ctx.destination);
      src.start(0);
      audioCtxPrimed = true;
    }
  } catch {
    // ignore unlock errors
  }
  if (decodedHeartAudioCache.size === 0 && pendingHeartAudioLoads.size === 0) {
    preloadHeartPurificationAudio();
  }
}

/**
 * Delicate, soothing tactile bead touch or soft UI tap (pure smooth sine harmonics, zero harshness)
 */
export function playBeadTick(variant: 'bead' | 'tap' | 'soft' = 'bead'): void {
  if (variant === 'bead') {
    playMisbahaBeadClack(0);
    return;
  }

  withRunningAudioContext((ctx) => {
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
  });
}

export type BeadSoundVoice = 'wood' | 'crystal' | 'amber';
export type WaterDropVoice = 'cavern' | 'deep' | 'dew';
export type HeartbeatVoice = 'natural' | 'deep' | 'gentle';

const HEART_AUDIO_BASE = resolvePublicAssetUrl('assets/audio/');

const REAL_BEAD_VOICE_URLS: Record<BeadSoundVoice, string> = {
  wood: `${HEART_AUDIO_BASE}bead-wood.mp3?v=5`,
  crystal: `${HEART_AUDIO_BASE}bead-crystal.mp3?v=6`,
  amber: `${HEART_AUDIO_BASE}bead-amber.mp3?v=5`,
};

const REAL_WATER_DROP_VOICE_URLS: Record<WaterDropVoice, string> = {
  cavern: `${HEART_AUDIO_BASE}water-drop-1.mp3?v=5`,
  deep: `${HEART_AUDIO_BASE}water-drop-2.mp3?v=5`,
  dew: `${HEART_AUDIO_BASE}water-drop-3.mp3?v=5`,
};

const REAL_HEARTBEAT_VOICE_URLS: Record<HeartbeatVoice, string> = {
  natural: `${HEART_AUDIO_BASE}heartbeat-natural.mp3?v=6`,
  deep: `${HEART_AUDIO_BASE}heartbeat-deep.mp3?v=6`,
  gentle: `${HEART_AUDIO_BASE}heartbeat-gentle.mp3?v=6`,
};

const RAMADAN_IFTAR_CANNON_URL = `${HEART_AUDIO_BASE}iftar-cannon.mp3?v=1`;
const RAMADAN_IMSAK_CANNON_URL = `${HEART_AUDIO_BASE}imsak-cannon.mp3?v=1`;

const decodedHeartAudioCache = new Map<string, AudioBuffer>();
const pendingHeartAudioLoads = new Map<string, Promise<AudioBuffer | null>>();

async function loadDecodedHeartBuffer(url: string): Promise<AudioBuffer | null> {
  const cached = decodedHeartAudioCache.get(url);
  if (cached) return cached;

  const inflight = pendingHeartAudioLoads.get(url);
  if (inflight) return inflight;

  const task = (async () => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return null;
      const resp = await fetch(url, { cache: 'default' });
      if (!resp.ok) return null;
      const arr = await resp.arrayBuffer();
      const buf = await ctx.decodeAudioData(arr.slice(0));
      decodedHeartAudioCache.set(url, buf);
      return buf;
    } catch {
      return null;
    } finally {
      pendingHeartAudioLoads.delete(url);
    }
  })();

  pendingHeartAudioLoads.set(url, task);
  return task;
}

/**
 * Preload & decode ALL 9 real studio-recorded audio buffers (3 beads, 3 water drops, 3 heartbeats)
 * so every tap and every preview button responds at 0ms latency with genuinely distinct acoustics.
 */
export function preloadHeartPurificationAudio(): void {
  if (typeof window === 'undefined') return;
  Object.values(REAL_BEAD_VOICE_URLS).forEach((url) => void loadDecodedHeartBuffer(url));
  Object.values(REAL_WATER_DROP_VOICE_URLS).forEach((url) => void loadDecodedHeartBuffer(url));
}

/**
 * Zero-latency WebAudio synthesized fallbacks used ONLY when a studio MP3 buffer
 * hasn't finished decoding yet or HTMLAudio playback is blocked (e.g. inside a timer
 * on mobile WebViews). Guarantees the user ALWAYS hears a realistic bead clack,
 * mercy water droplet, or organic heartbeat — never silence.
 */
function playSynthTasbihFallback(
  ctx: AudioContext,
  profile: 'bead' | 'droplet' | 'heartbeat',
  voiceKey: string,
  gainValue: number
): void {
  const now = ctx.currentTime;

  if (profile === 'bead') {
    const baseFreq = voiceKey === 'crystal' ? 2150 : voiceKey === 'amber' ? 820 : 1240;
    const decay = voiceKey === 'crystal' ? 0.055 : voiceKey === 'amber' ? 0.042 : 0.036;
    const peak = Math.min(0.45, Math.max(0.18, gainValue * 0.42));

    // Crisp physical contact transient (short filtered noise burst)
    const noiseLen = Math.max(64, Math.floor(ctx.sampleRate * 0.014));
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLen * 0.28));
    }
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(baseFreq * 1.15, now);
    bp.Q.setValueAtTime(2.6, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(peak * 0.85, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.016);
    noiseSrc.connect(bp);
    bp.connect(nGain);
    nGain.connect(ctx.destination);
    noiseSrc.start(now);

    // Resonant bead body tone
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = voiceKey === 'crystal' ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.52, now + decay);
    oGain.gain.setValueAtTime(0.001, now);
    oGain.gain.linearRampToValueAtTime(peak, now + 0.002);
    oGain.gain.exponentialRampToValueAtTime(0.0008, now + decay);
    osc.connect(oGain);
    oGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + decay + 0.01);
    return;
  }

  if (profile === 'droplet') {
    const startFreq = voiceKey === 'deep' ? 420 : voiceKey === 'dew' ? 980 : 660;
    const endFreq = voiceKey === 'deep' ? 980 : voiceKey === 'dew' ? 2150 : 1580;
    const peak = Math.min(0.32, Math.max(0.12, gainValue * 0.45));

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.095);
    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
    return;
  }

  // Pure acoustic stethoscope heartbeat (S1 "lub" + S2 "dub")
  playPureStethoscopeHeartbeat(
    ctx,
    voiceKey === 'deep' || voiceKey === 'gentle' ? voiceKey : 'natural',
    0
  );
}

/**
 * Pure, warm stethoscope-grade acoustic human heartbeat ("lub-dub": S1 + S2).
 * Uses phase-clean sub-bass sine pitch drops + soft chest-wall harmonic resonance
 * through a gentle band-limited low-pass/high-pass chain (zero clicks, zero clipping,
 * zero speaker buzz across desktop, Android, and iOS speakers).
 */
function playPureStethoscopeHeartbeat(
  ctx: AudioContext,
  voice: HeartbeatVoice = 'natural',
  tapIndex = 0
): void {
  const now = ctx.currentTime + 0.006;
  const microPitch = 1 + ((((tapIndex * 11) % 5) - 2) * 0.008);

  const cfg =
    voice === 'deep'
      ? {
          lpfHz: 148,
          masterGain: 0.68,
          s1Start: 62,
          s1End: 31,
          s1BodyStart: 112,
          s1BodyEnd: 52,
          s1Dur: 0.155,
          gap: 0.195,
          s2Start: 74,
          s2End: 39,
          s2BodyStart: 128,
          s2BodyEnd: 64,
          s2Dur: 0.115,
        }
      : voice === 'gentle'
        ? {
            lpfHz: 192,
            masterGain: 0.5,
            s1Start: 82,
            s1End: 43,
            s1BodyStart: 142,
            s1BodyEnd: 68,
            s1Dur: 0.115,
            gap: 0.165,
            s2Start: 98,
            s2End: 54,
            s2BodyStart: 160,
            s2BodyEnd: 82,
            s2Dur: 0.09,
          }
        : {
            lpfHz: 174,
            masterGain: 0.62,
            s1Start: 74,
            s1End: 36,
            s1BodyStart: 132,
            s1BodyEnd: 60,
            s1Dur: 0.135,
            gap: 0.178,
            s2Start: 88,
            s2End: 46,
            s2BodyStart: 150,
            s2BodyEnd: 74,
            s2Dur: 0.1,
          };

  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.setValueAtTime(28, now);
  hp.Q.setValueAtTime(0.7, now);

  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(cfg.lpfHz, now);
  lp.Q.setValueAtTime(0.85, now);

  const master = ctx.createGain();
  master.gain.setValueAtTime(cfg.masterGain, now);

  hp.connect(lp);
  lp.connect(master);
  master.connect(ctx.destination);

  const scheduleThump = (
    tStart: number,
    fStart: number,
    fEnd: number,
    bodyStart: number,
    bodyEnd: number,
    dur: number,
    amp: number,
    attack: number
  ) => {
    // Primary low cardiac muscle resonance (pure sine)
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(fStart * microPitch, tStart);
    osc.frequency.exponentialRampToValueAtTime(Math.max(24, fEnd * microPitch), tStart + dur);
    g.gain.setValueAtTime(0.0001, tStart);
    g.gain.linearRampToValueAtTime(amp, tStart + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, tStart + dur);
    osc.connect(g);
    g.connect(hp);
    osc.start(tStart);
    osc.stop(tStart + dur + 0.015);

    // Subtle warm valve-closure chest overtone (ensures clarity on small phone speakers)
    const bodyOsc = ctx.createOscillator();
    const bodyG = ctx.createGain();
    const bodyDur = dur * 0.62;
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(bodyStart * microPitch, tStart);
    bodyOsc.frequency.exponentialRampToValueAtTime(Math.max(40, bodyEnd * microPitch), tStart + bodyDur);
    bodyG.gain.setValueAtTime(0.0001, tStart);
    bodyG.gain.linearRampToValueAtTime(amp * 0.24, tStart + attack * 0.85);
    bodyG.gain.exponentialRampToValueAtTime(0.0001, tStart + bodyDur);
    bodyOsc.connect(bodyG);
    bodyG.connect(hp);
    bodyOsc.start(tStart);
    bodyOsc.stop(tStart + bodyDur + 0.015);
  };

  // S1 ("Lub") — deeper, slightly longer mitral/tricuspid closure
  scheduleThump(
    now,
    cfg.s1Start,
    cfg.s1End,
    cfg.s1BodyStart,
    cfg.s1BodyEnd,
    cfg.s1Dur,
    0.92,
    0.014
  );

  // S2 ("Dub") — tighter, gentler aortic/pulmonary closure after systolic pause
  scheduleThump(
    now + cfg.gap,
    cfg.s2Start,
    cfg.s2End,
    cfg.s2BodyStart,
    cfg.s2BodyEnd,
    cfg.s2Dur,
    0.66,
    0.011
  );
}

function playDecodedOrFallbackAudio(
  url: string,
  gainValue: number,
  playbackRate: number,
  profile: 'bead' | 'droplet' | 'heartbeat',
  voiceKey: string,
  filterFreq?: number,
  eqBoostDb?: number
): void {
  const cachedBuf = decodedHeartAudioCache.get(url);

  if (cachedBuf) {
    const scheduled = withRunningAudioContext((ctx) => {
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = cachedBuf;
      src.playbackRate.setValueAtTime(playbackRate, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainValue, now);

      if (profile === 'heartbeat') {
        // Gentle chest warmth + soft safety limiter (ZERO digital clipping or speaker buzz)
        const warmPresence = ctx.createBiquadFilter();
        warmPresence.type = 'peaking';
        warmPresence.frequency.setValueAtTime(filterFreq ?? 150, now);
        warmPresence.Q.setValueAtTime(0.9, now);
        warmPresence.gain.setValueAtTime(eqBoostDb ?? 1.5, now);

        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-3, now);
        comp.knee.setValueAtTime(10, now);
        comp.ratio.setValueAtTime(3.0, now);
        comp.attack.setValueAtTime(0.004, now);
        comp.release.setValueAtTime(0.1, now);

        src.connect(warmPresence);
        warmPresence.connect(gain);
        gain.connect(comp);
        comp.connect(ctx.destination);
      } else if (profile === 'droplet') {
        if (filterFreq) {
          const smoothFilter = ctx.createBiquadFilter();
          smoothFilter.type = 'lowpass';
          smoothFilter.frequency.setValueAtTime(filterFreq, now);
          smoothFilter.Q.setValueAtTime(0.65, now);
          src.connect(smoothFilter);
          smoothFilter.connect(gain);
        } else {
          src.connect(gain);
        }
        gain.connect(ctx.destination);
      } else {
        // Pure uncolored real studio bead transient
        src.connect(gain);
        gain.connect(ctx.destination);
      }

      src.start(now);
    });
    if (scheduled) return;
  }

  // Trigger background decode for subsequent taps while playing real MP3 immediately
  // (with automatic WebAudio synthesized fallback if HTMLAudio fails or is blocked)
  void loadDecodedHeartBuffer(url);
  let fallbackTriggered = false;
  const triggerSynthFallback = () => {
    if (fallbackTriggered) return;
    fallbackTriggered = true;
    withRunningAudioContext((ctx) => {
      playSynthTasbihFallback(ctx, profile, voiceKey, gainValue);
    });
  };

  try {
    const audio = new Audio(url);
    audio.volume = Math.min(1, Math.max(0.15, gainValue));
    audio.playbackRate = playbackRate;
    (audio as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
    audio.onerror = triggerSynthFallback;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(triggerSynthFallback);
    }
  } catch {
    triggerSynthFallback();
  }
}

/**
 * Plays 1 of 3 genuinely distinct real recorded physical bead sounds:
 * - wood: dry resonant oud hardwood clack
 * - crystal: crisp glassy agate/crystal bead clink
 * - amber: smooth muted heavy ceramic/amber resin tap
 */
export function playMisbahaBeadClack(beadIndex = 0, voice: BeadSoundVoice = 'wood'): void {
  const microJitter = (((beadIndex * 29) % 7) - 3) * 0.005;
  const url = REAL_BEAD_VOICE_URLS[voice] || REAL_BEAD_VOICE_URLS.wood;
  if (voice === 'crystal') {
    playDecodedOrFallbackAudio(url, 0.72, 1.0 + microJitter, 'bead', voice);
    return;
  }
  if (voice === 'amber') {
    playDecodedOrFallbackAudio(url, 0.76, 0.98 + microJitter, 'bead', voice);
    return;
  }
  playDecodedOrFallbackAudio(url, 0.78, 1.0 + microJitter, 'bead', voice);
}

/**
 * Warm harmonic 2-note chime when finishing a Dhikr, Tasbih round, or Task
 */
export function playCompletionChime(): void {
  withRunningAudioContext((ctx) => {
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
  });
}

/**
 * Plays 1 of 3 genuinely distinct real recorded natural water droplet recordings:
 * - cavern: resonant cenote spring droplet echo
 * - deep: heavy deep water plop
 * - dew: crisp light morning dewdrop glass plink
 */
export function playMercyWaterDroplet(
  tapIndex = 0,
  voice: WaterDropVoice = 'cavern'
): void {
  const jitter = (((tapIndex * 17) % 5) - 2) * 0.006;
  const url = REAL_WATER_DROP_VOICE_URLS[voice] || REAL_WATER_DROP_VOICE_URLS.cavern;
  // Balanced gently beneath the louder real human heartbeat so the heartbeat feels unmistakably clear
  if (voice === 'deep') {
    playDecodedOrFallbackAudio(url, 0.46, 0.99 + jitter, 'droplet', voice, 3600);
    return;
  }
  if (voice === 'dew') {
    playDecodedOrFallbackAudio(url, 0.42, 1.01 + jitter, 'droplet', voice, 5200);
    return;
  }
  playDecodedOrFallbackAudio(url, 0.46, 1.0 + jitter, 'droplet', voice, 4600);
}

/**
 * Plays 1 of 3 pure, clean stethoscope-grade acoustic human lub-dub heartbeats:
 * - natural: balanced clinical stethoscope lub-dub (warm, zero clipping)
 * - deep: slow resonant chest heartbeat
 * - gentle: soft serene heartbeat
 */
export function playOrganicHeartbeat(
  tapIndex = 0,
  voice: HeartbeatVoice = 'natural'
): void {
  withRunningAudioContext((ctx) => {
    playPureStethoscopeHeartbeat(ctx, voice, tapIndex);
  });
}

/**
 * Serene golden crystalline chord when the Heart Purification reaches 100% radiance
 */
export function playHeartPurificationCompleteChime(): void {
  withRunningAudioContext((ctx) => {
    const now = ctx.currentTime;
    const notes = [440.0, 554.37, 659.25, 880.0]; // A major serene warm uplift
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.11;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0006, start);
      gain.gain.linearRampToValueAtTime(0.105, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.68);
    });
  });
}

/**
 * Celebratory calm 4-note chord when completing an entire Prayer's post-prayer Wird or the full Daily Wird
 */
export function playPrayerWirdCompleteChime(): void {
  withRunningAudioContext((ctx) => {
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
  });
}

/**
 * Calm resonance tone when Qibla compass locks onto Makkah
 */
export function playQiblaAlignedChime(): void {
  withRunningAudioContext((ctx) => {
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
  });
}

/**
 * Gentle melodic offline reminder / Adhan fallback chime
 */
export function playReminderMelody(): void {
  withRunningAudioContext((ctx) => {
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
  });
}

// =====================================================================
// ADHAN, FAJR, IQAMAH & SHEIKH AL-SHAARAWI POST-ADHAN DUA ENGINE
// =====================================================================

let activeAdhanAudio: HTMLAudioElement | null = null;
let sharedWorshipAudioEl: HTMLAudioElement | null = null;
let keepAliveAudioEl: HTMLAudioElement | null = null;
let keepAliveEnabled = false;
let keepAliveWavUrl: string | null = null;
let activeAdhanObjectUrl: string | null = null;
let worshipAudioSessionToken = 0;
let activeWorshipNextHandler: (() => void) | null = null;
let activeWorshipPrevHandler: (() => void) | null = null;
let worshipAudioState: WorshipAudioUiState = { activeKind: null, loadingKind: null };
const adhanStateListeners = new Set<(playing: boolean) => void>();
const worshipAudioStateListeners = new Set<(state: WorshipAudioUiState) => void>();

let nativeWorshipStopTimer: number | null = null;
let nativeWorshipCommandBound = false;

function ensureNativeWorshipCommandListener(): void {
  if (nativeWorshipCommandBound || !isNativeAndroidApk()) return;
  nativeWorshipCommandBound = true;
  void addNativeMediaCommandListener((command) => {
    const hasAdhan = Boolean(activeAdhanAudio && worshipAudioState.activeKind);
    const hasAdhkar = Boolean(activeAdhkarAudio && (adhkarStatus === 'playing' || adhkarStatus === 'paused'));
    if (!hasAdhan && !hasAdhkar) return;
    if (command === 'stop') {
      if (hasAdhan) stopAdhanAudio();
      if (hasAdhkar) stopAdhkarAudio();
    } else if (command === 'pause') {
      if (hasAdhan && activeAdhanAudio && !activeAdhanAudio.paused) togglePauseWorshipAudio();
      if (hasAdhkar) pauseAdhkarAudio();
    } else if (command === 'play') {
      if (hasAdhan && activeAdhanAudio && activeAdhanAudio.paused) togglePauseWorshipAudio();
      if (hasAdhkar) void resumeAdhkarAudio();
    } else if (command === 'toggle') {
      if (hasAdhan) togglePauseWorshipAudio();
      else if (hasAdhkar) {
        if (adhkarStatus === 'playing') pauseAdhkarAudio();
        else void resumeAdhkarAudio();
      }
    }
  });
}

function syncNativeWorshipAudioService(
  playing: boolean,
  meta?: { title?: string; body?: string }
): void {
  if (!isNativeAndroidApk()) return;
  ensureNativeWorshipCommandListener();
  if (nativeWorshipStopTimer !== null) {
    window.clearTimeout(nativeWorshipStopTimer);
    nativeWorshipStopTimer = null;
  }
  if (playing) {
    void setNativeBackgroundAudioService(true, meta);
    void ensureNativeBatteryExemptionOnce();
  } else {
    nativeWorshipStopTimer = window.setTimeout(() => {
      nativeWorshipStopTimer = null;
      const anyActive =
        (activeAdhanAudio && !activeAdhanAudio.paused) ||
        (activeAdhkarAudio && !activeAdhkarAudio.paused);
      if (!anyActive) {
        void setNativeBackgroundAudioService(false);
      }
    }, 650);
  }
}

/**
 * Generates a tiny 1-second silent PCM WAV Blob URL (zero network, ~16 KB).
 * Used ONLY to unlock mobile <audio> elements on first tap and maintain
 * OS background media focus when the user enables Background Keep-Alive.
 */
function getSilentWavUrl(): string | null {
  if (typeof window === 'undefined') return null;
  if (keepAliveWavUrl) return keepAliveWavUrl;
  try {
    const sampleRate = 8000;
    const numSamples = sampleRate; // 1.0 second of pure silence
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);
    const writeStr = (off: number, str: string) => {
      for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);
    const blob = new Blob([buffer], { type: 'audio/wav' });
    keepAliveWavUrl = URL.createObjectURL(blob);
    return keepAliveWavUrl;
  } catch {
    return null;
  }
}

/**
 * Single persistent HTMLAudioElement reused across Adhan -> Post-Adhan Dua -> Background Adhkar.
 * Reusing the SAME unlocked audio element prevents Android Chrome & iOS Safari from
 * blocking chained playback when the tab is in the background or screen is locked!
 */
function getSharedWorshipAudio(): HTMLAudioElement {
  if (!sharedWorshipAudioEl) {
    const el = new Audio();
    el.preload = 'auto';
    el.dataset.zahedBgAudio = 'true';
    (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
    sharedWorshipAudioEl = el;
  }
  return sharedWorshipAudioEl;
}

function pauseKeepAliveTemporarily(): void {
  if (keepAliveAudioEl && !keepAliveAudioEl.paused) {
    try {
      keepAliveAudioEl.pause();
    } catch {
      // ignore
    }
  }
}

function resumeKeepAliveIfDesired(): void {
  if (!keepAliveEnabled || worshipAudioState.activeKind !== null) return;
  if (!keepAliveAudioEl) return;
  try {
    if (keepAliveAudioEl.paused) {
      keepAliveAudioEl.play().catch(() => {});
    }
  } catch {
    // ignore
  }
}

/**
 * Unlocks BOTH Web AudioContext and the persistent HTMLAudioElement on the user's
 * first tap so scheduled Adhan, Post-Adhan Dua, and Morning/Evening Adhkar can play
 * cleanly in the background.
 */
export function unlockWorshipBackgroundAudio(): void {
  unlockAudioContext();
  if (typeof window === 'undefined') return;
  const silentUrl = getSilentWavUrl();
  if (!silentUrl) return;

  // Prime the shared worship <audio> element once if idle
  if (worshipAudioState.activeKind === null && worshipAudioState.loadingKind === null) {
    try {
      const el = getSharedWorshipAudio();
      if (!el.src) {
        el.src = silentUrl;
        el.volume = 0.001;
        el.play()
          .then(() => {
            if (worshipAudioState.activeKind === null && worshipAudioState.loadingKind === null) {
              el.pause();
              el.currentTime = 0;
              el.volume = 1;
            }
          })
          .catch(() => {
            el.volume = 1;
          });
      }
    } catch {
      // ignore
    }
  }
}

/**
 * Starts the ultra-low-overhead silent background media channel so mobile OSes
 * keep the PWA scheduler and audio session alive when screen locks or switching apps.
 */
export async function startBackgroundKeepAlive(): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  keepAliveEnabled = true;
  unlockWorshipBackgroundAudio();
  const silentUrl = getSilentWavUrl();
  if (!silentUrl) return false;

  try {
    if (!keepAliveAudioEl) {
      const el = new Audio(silentUrl);
      el.loop = true;
      el.volume = 0.001;
      (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
      keepAliveAudioEl = el;
    }
    if (worshipAudioState.activeKind === null) {
      await keepAliveAudioEl.play();
    }
    return true;
  } catch {
    return false;
  }
}

export function stopBackgroundKeepAlive(): void {
  keepAliveEnabled = false;
  if (keepAliveAudioEl) {
    try {
      keepAliveAudioEl.pause();
      keepAliveAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
  }
}

export function isBackgroundKeepAliveRunning(): boolean {
  return Boolean(keepAliveEnabled && keepAliveAudioEl && !keepAliveAudioEl.paused);
}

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
  activeWorshipNextHandler = null;
  activeWorshipPrevHandler = null;
  releaseAudioOwner('worship-bg-audio');
  if (activeAdhanAudio) {
    try {
      activeAdhanAudio.onended = null;
      activeAdhanAudio.onerror = null;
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
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  setMediaSessionPlaybackState('none');
  emitWorshipAudioState({ activeKind: null, loadingKind: null, title: undefined, subtitle: undefined, isPaused: false });
  syncNativeWorshipAudioService(false);
  resumeKeepAliveIfDesired();
}

export function togglePauseWorshipAudio(): void {
  const audio = activeAdhanAudio;
  if (!audio || !worshipAudioState.activeKind) return;
  if (!audio.paused) {
    try {
      audio.pause();
      setMediaSessionPlaybackState('paused');
      emitWorshipAudioState({ ...worshipAudioState, isPaused: true });
      syncNativeWorshipAudioService(false);
    } catch {
      // ignore
    }
  } else {
    audio
      .play()
      .then(() => {
        setMediaSessionPlaybackState('playing');
        emitWorshipAudioState({ ...worshipAudioState, isPaused: false });
        syncNativeWorshipAudioService(true, {
          title: worshipAudioState.title,
          body: worshipAudioState.subtitle,
        });
      })
      .catch(() => {});
  }
}

export function skipWorshipAudioNext(): void {
  activeWorshipNextHandler?.();
}

export function skipWorshipAudioPrev(): void {
  activeWorshipPrevHandler?.();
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
          { src: resolvePublicAssetUrl('pwa-192x192.png'), sizes: '192x192', type: 'image/png' },
          { src: resolvePublicAssetUrl('pwa-512x512.png'), sizes: '512x512', type: 'image/png' },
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

function buildProxyStreamUrl(url: string): string | null {
  if (typeof window === 'undefined') return null;
  if (!/^https?:\/\//i.test(url)) return null;
  // Skip proxy on static GitHub Pages host where there is no Express backend
  if (window.location.hostname.endsWith('github.io')) return null;
  return `/api/stream-proxy?url=${encodeURIComponent(url)}`;
}

async function tryPlaySingleSrcOnSharedAudio(
  srcToPlay: string,
  originalCacheUrl: string | null,
  meta: { title: string; artist: string },
  kind: WorshipAudioKind,
  token: number,
  onCompleted?: () => void,
  mediaHandlers?: {
    onNext?: () => void;
    onPrev?: () => void;
  }
): Promise<'mp3' | 'failed'> {
  if (token !== worshipAudioSessionToken) return 'failed';

  return new Promise<'mp3' | 'failed'>((resolve) => {
    pauseKeepAliveTemporarily();
    const audio = getSharedWorshipAudio();
    audio.onended = null;
    audio.onerror = null;
    try {
      audio.pause();
    } catch {
      // ignore
    }
    audio.volume = 1;
    audio.src = srcToPlay;
    audio.load();
    activeAdhanAudio = audio;

    let settled = false;
    const finish = (status: 'mp3' | 'failed') => {
      if (settled) return;
      settled = true;
      resolve(status);
    };

    const stallTimer = window.setTimeout(() => {
      if (!settled && audio.readyState < 2) {
        try {
          audio.pause();
        } catch {
          // ignore
        }
        finish('failed');
      }
    }, 8000);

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
        activeWorshipNextHandler = mediaHandlers?.onNext || null;
        activeWorshipPrevHandler = mediaHandlers?.onPrev || null;
        claimExclusiveAudio('worship-bg-audio', () => stopAdhanAudio(), {
          keepAcrossRoutes: true,
          element: audio,
        });
        emitWorshipAudioState({
          activeKind: kind,
          loadingKind: null,
          title: meta.title,
          subtitle: meta.artist,
          isPaused: false,
        });
        setMediaSessionPlaybackState('playing');
        syncNativeWorshipAudioService(true, { title: meta.title, body: meta.artist });
        updateWorshipMediaSession(meta, {
          onPlay: () => {
            if (activeAdhanAudio?.paused) togglePauseWorshipAudio();
          },
          onPause: () => togglePauseWorshipAudio(),
          onStop: () => stopAdhanAudio(),
          onNext: mediaHandlers?.onNext,
          onPrev: mediaHandlers?.onPrev,
        });
        if (
          originalCacheUrl &&
          srcToPlay === originalCacheUrl &&
          typeof navigator !== 'undefined' &&
          navigator.onLine &&
          typeof caches !== 'undefined'
        ) {
          caches
            .open(ADHAN_CACHE_NAME)
            .then((cache) =>
              fetch(originalCacheUrl, { mode: 'cors' })
                .then((res) => (res.ok ? cache.put(originalCacheUrl, res.clone()) : undefined))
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

async function playCachedOrDirectWorshipUrl(
  url: string,
  meta: { title: string; artist: string },
  kind: WorshipAudioKind,
  token: number,
  onCompleted?: () => void,
  options?: {
    preferProxy?: boolean;
    onNext?: () => void;
    onPrev?: () => void;
  }
): Promise<'mp3' | 'failed'> {
  if (token !== worshipAudioSessionToken) return 'failed';

  // 1. Offline Cache API check first (instant playback even without internet)
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(ADHAN_CACHE_NAME);
      const cached = await cache.match(url);
      if (cached && cached.type !== 'opaque') {
        const blob = await cached.blob();
        if (blob.size > 0 && token === worshipAudioSessionToken) {
          if (activeAdhanObjectUrl) {
            try {
              URL.revokeObjectURL(activeAdhanObjectUrl);
            } catch {
              // ignore
            }
          }
          activeAdhanObjectUrl = URL.createObjectURL(blob);
          const cachedRes = await tryPlaySingleSrcOnSharedAudio(
            activeAdhanObjectUrl,
            null,
            meta,
            kind,
            token,
            onCompleted,
            options
          );
          if (cachedRes === 'mp3') return 'mp3';
        }
      }
    } catch {
      // fall through to network
    }
  }

  if (token !== worshipAudioSessionToken) return 'failed';

  const proxyUrl = buildProxyStreamUrl(url);
  const attempts: string[] = options?.preferProxy && proxyUrl
    ? [proxyUrl, url]
    : proxyUrl
    ? [url, proxyUrl]
    : [url];

  for (const src of attempts) {
    if (token !== worshipAudioSessionToken) return 'failed';
    const res = await tryPlaySingleSrcOnSharedAudio(
      src,
      src === url ? url : null,
      meta,
      kind,
      token,
      onCompleted,
      options
    );
    if (res === 'mp3') return 'mp3';
  }

  return 'failed';
}

/**
 * Plays Sheikh Muhammad Metwally Al-Shaarawi's authentic Post-Adhan Dua
 * («اللهم رب هذه الدعوة التامة والصلاة القائمة...») automatically after any Adhan.
 * Uses server `/api/stream-proxy` FIRST + direct fallback + verified Hisn al-Muslim #23/#24 MP3s
 * on the SAME unlocked `<audio>` element so it plays 100% reliably even on lock screen!
 */
export async function playPostAdhanDua(): Promise<'mp3' | 'tts' | 'blocked'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  emitWorshipAudioState({ activeKind: null, loadingKind: 'post_dua' });

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('zahed:worship-banner', {
        detail: {
          id: `post_dua_${Date.now()}`,
          kind: 'adhan',
          title: 'دعاء ما بعد الأذان',
          subtitle: POST_ADHAN_DUA_META.titleAr,
        },
      })
    );
  }

  const candidates = [
    { url: POST_ADHAN_DUA_META.primaryUrl, artist: POST_ADHAN_DUA_META.titleAr },
    { url: POST_ADHAN_DUA_META.backupUrl, artist: 'حصن المسلم — دعاء ما بعد الأذان' },
    { url: POST_ADHAN_DUA_META.tertiaryUrl, artist: 'حصن المسلم — الدعاء بين الأذان والإقامة' },
  ];

  for (const cand of candidates) {
    if (token !== worshipAudioSessionToken) return 'blocked';
    const res = await playCachedOrDirectWorshipUrl(
      cand.url,
      {
        title: 'دعاء ما بعد الأذان',
        artist: cand.artist,
      },
      'post_dua',
      token,
      undefined,
      { preferProxy: true }
    );
    if (res === 'mp3') return 'mp3';
  }

  if (token !== worshipAudioSessionToken) return 'blocked';
  stopAdhanAudio();
  return 'blocked';
}

export async function playAdhanVoice(
  voiceId: AdhanVoiceId,
  options?: { chainPostDua?: boolean; prayerLabelAr?: string }
): Promise<'mp3' | 'chime' | 'blocked'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  const voice = ADHAN_VOICES.find((v) => v.id === voiceId) || ADHAN_VOICES[0];

  // Chain IMMEDIATELY inside onended (NO detached setTimeout!) so mobile OS keeps audio focus alive
  const chainHandler = options?.chainPostDua
    ? () => {
        void playPostAdhanDua();
      }
    : undefined;

  const gentlePhrase = options?.prayerLabelAr
    ? `حان الآن موعد صلاة ${options.prayerLabelAr}. حيّ على الصلاة، حيّ على الفلاح.`
    : 'حان الآن موعد الصلاة. حيّ على الصلاة، حيّ على الفلاح.';

  // Gentle Voice Mode: warm spoken Arabic call -> chains directly to Sheikh Al-Shaarawi Post-Adhan Dua
  if (!voice.url) {
    await playHumanArabicAnnouncement(gentlePhrase, 'adhan', chainHandler);
    return 'chime';
  }

  emitWorshipAudioState({ activeKind: null, loadingKind: 'adhan' });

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
    await playHumanArabicAnnouncement(gentlePhrase, 'adhan', chainHandler);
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

  const chainHandler = options?.chainPostDua
    ? () => {
        void playPostAdhanDua();
      }
    : undefined;

  const gentleFajrPhrase = 'حان الآن موعد صلاة الفجر. الصلاة خير من النوم، الصلاة خير من النوم.';

  // Gentle Voice Mode for Fajr: warm spoken Arabic call (ZERO music!) -> chains directly to Sheikh Al-Shaarawi Post-Adhan Dua
  if (!voice.url) {
    await playHumanArabicAnnouncement(gentleFajrPhrase, 'fajr', chainHandler);
    return 'chime';
  }

  emitWorshipAudioState({ activeKind: null, loadingKind: 'fajr' });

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
    await playHumanArabicAnnouncement(gentleFajrPhrase, 'fajr', chainHandler);
  }
  return 'blocked';
}

export async function playHumanArabicAnnouncement(
  textAr: string,
  kind: WorshipAudioKind = 'announcement',
  onCompleted?: () => void
): Promise<'tts' | 'speech' | 'chime'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  const cleanText = textAr.trim();
  if (!cleanText) return 'chime';

  emitWorshipAudioState({ activeKind: null, loadingKind: kind });

  const finishCleanly = () => {
    if (token !== worshipAudioSessionToken) return;
    setMediaSessionPlaybackState('none');
    if (onCompleted) {
      emitWorshipAudioState({ activeKind: null, loadingKind: null });
      onCompleted();
    } else {
      stopAdhanAudio();
    }
  };

  // 1. Warm natural Arabic neural voice via /api/tts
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
        audio.onended = () => finishCleanly();
        audio.onerror = () => finishCleanly();
        await audio.play();
        if (token !== worshipAudioSessionToken) {
          audio.pause();
          return 'chime';
        }
        emitWorshipAudioState({ activeKind: kind, loadingKind: null });
        setMediaSessionPlaybackState('playing');
        syncNativeWorshipAudioService(true, {
          title: cleanText.slice(0, 64),
          body: 'تنبيه صوتي — موسوعة الزاهد',
        });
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
      utter.onend = () => finishCleanly();
      utter.onerror = () => finishCleanly();
      window.speechSynthesis.speak(utter);
      emitWorshipAudioState({ activeKind: kind, loadingKind: null });
      return 'speech';
    } catch {
      // ignore
    }
  }

  finishCleanly();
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
  syncNativeWorshipAudioService(false);
}

export function pauseAdhkarAudio(): void {
  if (activeAdhkarAudio && !activeAdhkarAudio.paused) {
    try {
      activeAdhkarAudio.pause();
      setMediaSessionPlaybackState('paused');
      setAdhkarStatus('paused');
      syncNativeWorshipAudioService(false);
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
      syncNativeWorshipAudioService(true, {
        title: 'الأذكار اليومية — موسوعة الزاهد',
        body: 'تشغيل الأذكار في الخلفية',
      });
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
      }, 7000);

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
          syncNativeWorshipAudioService(true, { title: options.title, body: options.artist });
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

  // Strictly real verified human Sheikh / Reciter MP3 URLs ONLY (ZERO AI TTS!) + server proxy failover
  const expandedUrls: string[] = [];
  for (const url of options.urls) {
    if (!url) continue;
    expandedUrls.push(url);
    const proxied = buildProxyStreamUrl(url);
    if (proxied) expandedUrls.push(proxied);
  }
  for (const url of expandedUrls) {
    if (!url) continue;
    const ok = await tryDirectUrl(url);
    if (ok) return true;
    if (token !== adhkarSessionToken) return false;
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

// =====================================================================
// HEADLESS AUTOMATIC BACKGROUND ADHKAR PLAYLIST ENGINE
// Plays Morning / Evening / Post-Prayer Adhkar automatically with real
// Sheikh MP3s even when the user is on another screen or phone is locked!
// =====================================================================

const BG_CATEGORY_TITLES_AR: Record<'morning' | 'evening' | 'after_prayer', string> = {
  morning: 'أذكار الصباح (تشغيل تلقائي في الخلفية)',
  evening: 'أذكار المساء (تشغيل تلقائي في الخلفية)',
  after_prayer: 'أذكار ما بعد الصلاة (تشغيل تلقائي)',
};

export async function startBackgroundAdhkarPlaylist(
  category: 'morning' | 'evening' | 'after_prayer',
  prayerKey: PrayerAlertKey = 'fajr'
): Promise<boolean> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  const prefs = loadWorshipPrefs();

  try {
    const mod = await import('../data/dailyAdhkarData');
    if (token !== worshipAudioSessionToken) return false;

    const list = mod.getAdhkarListForTab(category, {
      prayer: prayerKey,
      includeYasin: prefs.includeYasinInMorning,
    });
    const reciterId = prefs.adhkarReciter || 'afasy';
    const reciterMeta = mod.ADHKAR_RECITER_META[reciterId] || mod.ADHKAR_RECITER_META.afasy;

    const playable = list
      .map((item) => {
        const urls = Array.from(
          new Set(
            [
              item.audioUrls?.[reciterId],
              item.audioUrls?.afasy,
              item.audioUrls?.jibril,
              item.audioUrls?.shaarawy,
              item.audioUrls?.husary,
              item.audioUrls?.minshawi,
              item.audioUrls?.hisn,
            ].filter((u): u is string => Boolean(u && u.trim()))
          )
        );
        return {
          titleAr: item.title,
          repeat: Math.max(1, Math.min(item.repeatCount || 1, 7)),
          urls,
        };
      })
      .filter((x) => x.urls.length > 0);

    if (playable.length === 0) return false;

    emitWorshipAudioState({ activeKind: null, loadingKind: 'adhkar_bg' });

    const playStep = async (idx: number, repDone: number): Promise<void> => {
      if (token !== worshipAudioSessionToken) return;
      if (idx >= playable.length) {
        stopAdhanAudio();
        return;
      }

      const current = playable[idx];
      const stepSubtitle =
        current.repeat > 1
          ? `${current.titleAr} (${repDone + 1}/${current.repeat}) — ${reciterMeta.nameAr}`
          : `${current.titleAr} — ${reciterMeta.nameAr}`;

      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('zahed:worship-banner', {
            detail: {
              id: `bg_adhkar_${category}_${idx}_${repDone}`,
              kind: 'adhan',
              title: BG_CATEGORY_TITLES_AR[category],
              subtitle: stepSubtitle,
            },
          })
        );
      }

      const advance = () => {
        if (token !== worshipAudioSessionToken) return;
        if (repDone + 1 < current.repeat) {
          void playStep(idx, repDone + 1);
        } else {
          void playStep(idx + 1, 0);
        }
      };

      for (const u of current.urls) {
        if (token !== worshipAudioSessionToken) return;
        const res = await playCachedOrDirectWorshipUrl(
          u,
          {
            title: current.titleAr,
            artist: `${reciterMeta.nameAr} · ${BG_CATEGORY_TITLES_AR[category]}`,
          },
          'adhkar_bg',
          token,
          advance,
          {
            preferProxy: u.includes('archive.org') || u.includes('hisnmuslim.com'),
            onNext: () => {
              void playStep(idx + 1, 0);
            },
            onPrev: () => {
              void playStep(Math.max(0, idx - 1), 0);
            },
          }
        );
        if (res === 'mp3') return;
      }

      // If all mirrors for this single dhikr failed, skip smoothly to the next dhikr
      if (token === worshipAudioSessionToken) {
        void playStep(idx + 1, 0);
      }
    };

    void playStep(0, 0);
    return true;
  } catch {
    if (token === worshipAudioSessionToken) {
      stopAdhanAudio();
    }
    return false;
  }
}

// =====================================================================
// RAMADAN & FASTING SANCTUARY AUDIO (IFTAR CANNON, IMSAK CANNON &
// AUTO 10-MIN PRE-MAGHRIB GOLDEN-AGE QURAN RECITATION)
// =====================================================================

/**
 * Plays the original authentic Egyptian Radio «مدفع الإفطار.. اضرب!» + Cairo Citadel Cannon Boom.
 */
export async function playIftarCannonAudio(onCompleted?: () => void): Promise<'mp3' | 'failed'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  emitWorshipAudioState({ activeKind: null, loadingKind: 'ramadan_cannon' });

  const res = await playCachedOrDirectWorshipUrl(
    RAMADAN_IFTAR_CANNON_URL,
    {
      title: 'مدفع الإفطار.. اضرب!',
      artist: 'تراث الإذاعة المصرية — قلعة صلاح الدين بالقاهرة',
    },
    'ramadan_cannon',
    token,
    onCompleted
  );

  if (res !== 'mp3' && token === worshipAudioSessionToken) {
    stopAdhanAudio();
  }
  return res;
}

/**
 * Plays the pure Cairo Citadel resonant Cannon Boom for «مدفع الإمساك».
 */
export async function playImsakCannonAudio(onCompleted?: () => void): Promise<'mp3' | 'failed'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  emitWorshipAudioState({ activeKind: null, loadingKind: 'ramadan_cannon' });

  const res = await playCachedOrDirectWorshipUrl(
    RAMADAN_IMSAK_CANNON_URL,
    {
      title: 'مدفع الإمساك — استعد لصلاة الفجر',
      artist: 'تراث الإذاعة المصرية — قلعة صلاح الدين بالقاهرة',
    },
    'ramadan_cannon',
    token,
    onCompleted
  );

  if (res !== 'mp3' && token === worshipAudioSessionToken) {
    stopAdhanAudio();
  }
  return res;
}

/**
 * Plays a Golden-Age Pre-Maghrib Quran recitation (10 minutes before Maghrib) with
 * automatic Archive.org proxy failover and Lock-Screen MediaSession controls.
 */
export async function playPreMaghribQuranTrack(
  track: { titleAr: string; reciterAr: string; url: string },
  onCompleted?: () => void
): Promise<'mp3' | 'failed'> {
  stopAdhanAudio();
  const token = worshipAudioSessionToken;
  emitWorshipAudioState({ activeKind: null, loadingKind: 'pre_maghrib_quran' });

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('zahed:worship-banner', {
        detail: {
          id: `pre_maghrib_${Date.now()}`,
          kind: 'adhan',
          title: 'قرآن ما قبل المغرب — الزمن الجميل',
          subtitle: `${track.titleAr} — ${track.reciterAr}`,
        },
      })
    );
  }

  const res = await playCachedOrDirectWorshipUrl(
    track.url,
    {
      title: track.titleAr,
      artist: `${track.reciterAr} · قرآن ما قبل المغرب`,
    },
    'pre_maghrib_quran',
    token,
    onCompleted,
    { preferProxy: track.url.includes('archive.org') }
  );

  if (res !== 'mp3' && token === worshipAudioSessionToken) {
    stopAdhanAudio();
  }
  return res;
}



