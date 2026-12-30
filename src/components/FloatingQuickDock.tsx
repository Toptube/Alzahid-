import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  BookOpen,
  CalendarHeart,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Disc3,
  ExternalLink,
  EyeOff,
  Headphones,
  HeartPulse,
  Home,
  Loader2,
  Maximize2,
  Menu,
  Minimize2,
  Moon,
  MoonStar,
  Pause,
  PenLine,
  Play,
  Plus,
  Radio,
  Repeat,
  Repeat1,
  Settings,
  Star,
  Sun,
  Timer,
  Trash2,
  Trophy,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  useBackgroundAudio,
  type SleepTimerMode,
} from '../context/BackgroundAudioContext';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import { ALL_STATIONS } from '../data/radio/stations';
import {
  getRareConcertStreamUrl,
  RARE_CONCERT_TRACKS,
  RARE_MASTER_PROFILES,
  type RareConcertTrack,
  type RareMasterId,
} from '../data/rareConcertsArchive';
import {
  EVENING_ADHKAR_DATA,
  getAfterPrayerAdhkar,
  MORNING_ADHKAR_DATA,
  OTHER_ADHKAR_DATA,
  type HisnAdhkarItem,
} from '../data/dailyAdhkarData';
import {
  ISTIGHFAR_FORMULAS,
  SALAWAT_FORMULAS,
  type IstighfarFormulaOption,
  type SalawatFormulaOption,
} from '../data/dailyTasbihWirdData';
import {
  addSharedCustomTasbih,
  CUSTOM_TASBIH_UPDATED_EVENT,
  DHIKR_CHALLENGES_UPDATED_EVENT,
  FORMULA_UPDATED_EVENT,
  isIstighfarPhraseText,
  isSalawatPhraseText,
  loadActiveIstighfarFormulaId,
  loadActiveSalawatFormulaId,
  loadDhikrChallenges,
  loadSalawatOverrideByItemMap,
  loadSharedCustomTasbihs,
  normalizeArabicForMatch,
  recordDhikrTapForChallenges,
  recordDirectChallengeTap,
  removeSharedCustomTasbih,
  SALAWAT_OVERRIDE_BY_ITEM_UPDATED_EVENT,
  saveActiveIstighfarFormulaId,
  saveActiveSalawatFormulaId,
  setSalawatOverrideForItem,
  setSharedCustomTasbihTarget,
  toggleSharedCustomTasbihEnabled,
  type DhikrChallenge,
  type SharedCustomTasbih,
} from '../lib/dhikrChallengeEngine';
import { OFFICIAL_LOGO_AR_SRC, OFFICIAL_LOGO_EN_SRC } from './BrandMark';
import { openDhikrChallengePage } from './worship/DhikrChallengePage';
import { TriColorHeartBadge } from './worship/TriColorHeartBadge';
import {
  getUnifiedRecitersSync,
  hydrateLiveMp3QuranReciters,
  loadFavoriteReciterIds,
  subscribeReciterCatalog,
  type UnifiedMushafReciter,
} from '../mushaf/services/mushafReciterCatalog';
import {
  loadWorshipPrefs,
  playAdhanVoice,
  playFajrAdhanVoice,
  playMisbahaBeadClack,
  playOrganicHeartbeat,
  skipWorshipAudioNext,
  skipWorshipAudioPrev,
  startBackgroundAdhkarPlaylist,
  stopAdhanAudio,
  subscribeWorshipAudioState,
  togglePauseWorshipAudio,
  unlockAudioContext,
  unlockWorshipBackgroundAudio,
  type WorshipAudioUiState,
} from '../lib/worshipAudioEngine';
import {
  loadZahidOrbPrefs,
  saveZahidOrbPrefs,
  subscribeZahidOrbPrefs,
  type ZahidOrbPrefs,
} from '../lib/zahidOrbSettings';
import { openDailyFaithModal } from './home/DailyFaithHeroCard';
import { formatDigits } from '../lib/arabicDigits';
import {
  isNativeAndroidApk,
  loadNativeAndroidBridge,
} from '../lib/nativeAndroidRuntime';
import {
  beadIdToNativeIndex,
  DEFAULT_TASBIH_ENABLED_MASK,
  DEFAULT_TASBIH_TARGETS_MASK,
  getBeadMaterialDef,
  getNextEnabledTasbihIdx,
  getTasbihTargetForIndex,
  hydrateUnifiedPrefsFromNative,
  nativeIndexToBeadId,
  normalizeBeadMaterialId,
  normalizeTasbihEnabledMask,
  normalizeTasbihTargetsMask,
  scheduleUnifiedPrefsNativeSync,
  UNIFIED_BEAD_MATERIALS,
  UNIFIED_PREFS_KEY_MAP,
  type UnifiedBeadMaterialId,
  type UnifiedNativePrefsPayload,
} from '../lib/unifiedPrefsMap';

const ORB_POS_STORAGE_KEY = 'zahed_floating_orb_pos_v2';
const ORB_SURAH_STORAGE_KEY = 'zahed_orb_selected_surah_v1';
const ORB_RECITER_STORAGE_KEY = 'zahed_orb_selected_reciter_v1';
const NOTIF_LOG_STORAGE_KEY = 'zahed_recent_notifications_v1';

interface OrbPosition {
  side: 'left' | 'right';
  yRatio: number;
}

interface LoggedNotificationItem {
  id: string;
  title: string;
  body: string;
  prayerKey?: string;
  createdAt: number;
  read?: boolean;
}

interface ReciterChoice {
  id: string;
  nameAr: string;
  nameEn: string;
  baseServers: string[];
  isFavorite: boolean;
}

/** Verified high-availability HTTPS Quran MP3 mirrors (QuranicAudio primary + MP3Quran backup) */
const CLASSIC_BG_RECITERS: Array<{
  id: string;
  nameAr: string;
  nameEn: string;
  baseServers: string[];
}> = [
  {
    id: 'husary',
    nameAr: 'الشيخ محمود خليل الحصري',
    nameEn: 'Sheikh Mahmoud Khalil Al-Husary',
    baseServers: [
      'https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/',
      'https://server13.mp3quran.net/husr/',
    ],
  },
  {
    id: 'minshawi',
    nameAr: 'الشيخ محمد صديق المنشاوي',
    nameEn: 'Sheikh Muhammad Siddiq Al-Minshawi',
    baseServers: [
      'https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/',
      'https://server10.mp3quran.net/minsh/',
    ],
  },
  {
    id: 'abdulbasit',
    nameAr: 'الشيخ عبد الباسط عبد الصمد',
    nameEn: 'Sheikh Abdul Basit Abdus Samad',
    baseServers: [
      'https://download.quranicaudio.com/quran/abdul_basit_murattal/',
      'https://server7.mp3quran.net/basit/',
    ],
  },
  {
    id: 'afasy',
    nameAr: 'الشيخ مشاري راشد العفاسي',
    nameEn: 'Sheikh Mishary Rashid Al-Afasy',
    baseServers: [
      'https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/',
      'https://server8.mp3quran.net/afs/',
    ],
  },
  {
    id: 'sudais',
    nameAr: 'الشيخ عبد الرحمن السديس',
    nameEn: 'Sheikh Abdul Rahman Al-Sudais',
    baseServers: [
      'https://download.quranicaudio.com/quran/abdurrahmaan_as-sudays/',
      'https://server11.mp3quran.net/sds/',
    ],
  },
  {
    id: 'maher',
    nameAr: 'الشيخ ماهر المعيقلي',
    nameEn: 'Sheikh Maher Al-Muaiqly',
    baseServers: [
      'https://download.quranicaudio.com/quran/maher_256/',
      'https://server12.mp3quran.net/maher/',
    ],
  },
  {
    id: 'jibreel',
    nameAr: 'الشيخ محمد جبريل',
    nameEn: 'Sheikh Muhammad Jibreel',
    baseServers: [
      'https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/',
      'https://download.quranicaudio.com/quran/muhammad_jibreel/complete/',
      'https://server8.mp3quran.net/jbrl/',
    ],
  },
  {
    id: 'ajmy',
    nameAr: 'الشيخ أحمد بن علي العجمي',
    nameEn: 'Sheikh Ahmad Al-Ajmy',
    baseServers: [
      'https://download.quranicaudio.com/quran/ahmed_ibn_3ali_al-3ajamy/',
      'https://server10.mp3quran.net/ajm/',
    ],
  },
];

function resolveServersForUnifiedReciter(rec: UnifiedMushafReciter): string[] {
  const servers: string[] = [];
  const lower = rec.id.toLowerCase();
  if (lower.includes('husary')) {
    servers.push('https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/');
  } else if (lower.includes('minshawi')) {
    servers.push('https://download.quranicaudio.com/quran/muhammad_siddeeq_al-minshaawee/');
  } else if (lower.includes('basit')) {
    servers.push('https://download.quranicaudio.com/quran/abdul_basit_murattal/');
  } else if (lower.includes('afasy')) {
    servers.push('https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/');
  } else if (lower.includes('sudais')) {
    servers.push('https://download.quranicaudio.com/quran/abdurrahmaan_as-sudays/');
  } else if (lower.includes('maher')) {
    servers.push('https://download.quranicaudio.com/quran/maher_256/');
  } else if (lower.includes('jibr')) {
    servers.push(
      'https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/',
      'https://download.quranicaudio.com/quran/muhammad_jibreel/complete/',
      'https://server8.mp3quran.net/jbrl/'
    );
  }
  if (rec.mp3QuranServer) {
    servers.push(rec.mp3QuranServer);
  }
  if (servers.length === 0) {
    servers.push('https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/');
  }
  return Array.from(new Set(servers));
}

function loadSavedOrbPos(defaultSide: 'left' | 'right'): OrbPosition {
  try {
    const raw = localStorage.getItem(ORB_POS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<OrbPosition>;
      const side = parsed.side === 'left' || parsed.side === 'right' ? parsed.side : defaultSide;
      const yRatio =
        typeof parsed.yRatio === 'number' && Number.isFinite(parsed.yRatio)
          ? Math.max(0.07, Math.min(0.95, parsed.yRatio))
          : 0.86;
      return { side, yRatio };
    }
  } catch {
    // ignore
  }
  return { side: defaultSide, yRatio: 0.86 };
}

function loadRecentNotifications(): LoggedNotificationItem[] {
  try {
    const raw = localStorage.getItem(NOTIF_LOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LoggedNotificationItem[]) : [];
  } catch {
    return [];
  }
}

function formatAudioClock(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

const SLEEP_OPTIONS: { mode: SleepTimerMode; ar: string; en: string }[] = [
  { mode: 'off', ar: 'إيقاف', en: 'Off' },
  { mode: '15', ar: '15 د', en: '15m' },
  { mode: '30', ar: '30 د', en: '30m' },
  { mode: 'end_of_surah', ar: 'نهاية السورة', en: 'End Surah' },
];

/**
 * Smooth physiological P-QRS-T cardiac waveform (normalized -1..+1, positive = upward on ECG).
 * Sampled at ~80 samples/sec (~425ms full complex) for crisp frame-by-frame hospital monitor sweep.
 */
const ECG_PQRS_COMPLEX: readonly number[] = [
  0.0, 0.04, 0.11, 0.16, 0.17, 0.13, 0.06, 0.01, // P wave (atrial depolarization)
  0.0, 0.0, 0.0, // PR segment
  -0.14, 0.28, 0.88, 1.0, 0.42, -0.34, -0.22, -0.05, // QRS complex (ventricular spike)
  0.0, 0.0, 0.0, 0.02, // ST segment
  0.08, 0.17, 0.25, 0.28, 0.26, 0.20, 0.12, 0.05, 0.01, 0.0, // T wave (repolarization)
];

const MiniEcgCanvasMonitor: React.FC<{ beatSeq: number; isComplete: boolean }> = ({
  beatSeq,
  isComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const queueRef = useRef<number[]>([]);
  const lastBeatSeqRef = useRef<number>(beatSeq);
  const beatGlowRef = useRef<number>(0);
  const isCompleteRef = useRef<boolean>(isComplete);
  isCompleteRef.current = isComplete;

  useEffect(() => {
    if (beatSeq > lastBeatSeqRef.current) {
      lastBeatSeqRef.current = beatSeq;
      // Keep queue bounded so rapid tapping stays crisp without long lag
      if (queueRef.current.length > 48) {
        queueRef.current = queueRef.current.slice(0, 12);
      }
      queueRef.current.push(...ECG_PQRS_COMPLEX);
      beatGlowRef.current = 1;
    }
  }, [beatSeq]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const TOTAL_POINTS = 216;
    const ERASE_GAP = 14;
    const SAMPLES_PER_SEC = 80;
    const samples = new Float32Array(TOTAL_POINTS);
    let headIdx = 0;
    let accum = 0;
    let lastTs = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      // Advance rolling phosphor sweep frame-by-frame
      accum += dt * SAMPLES_PER_SEC;
      while (accum >= 1) {
        accum -= 1;
        headIdx = (headIdx + 1) % TOTAL_POINTS;
        const nextSample = queueRef.current.length > 0 ? (queueRef.current.shift() ?? 0) : 0;
        samples[headIdx] = nextSample;
      }

      if (beatGlowRef.current > 0) {
        beatGlowRef.current = Math.max(0, beatGlowRef.current - dt * 2.1);
      }

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cssW = canvas.clientWidth || 240;
      const cssH = canvas.clientHeight || 76;
      const targetW = Math.round(cssW * dpr);
      const targetH = Math.round(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Clinical dark emerald background
      ctx.fillStyle = '#03120e';
      ctx.fillRect(0, 0, cssW, cssH);

      // 2. Subtle medical ECG grid
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.13)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (let gx = 14; gx < cssW; gx += 14) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, cssH);
      }
      for (let gy = 14; gy < cssH; gy += 14) {
        ctx.moveTo(0, gy);
        ctx.lineTo(cssW, gy);
      }
      ctx.stroke();

      // 3. Dashed baseline
      const midY = cssH * 0.56;
      const ampPx = cssH * 0.42;
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.18)';
      ctx.lineWidth = 0.9;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(cssW, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4. Rolling phosphor ECG trace with natural age-based fading trail
      const stepX = cssW / (TOTAL_POINTS - 1);
      const activeRgb = isCompleteRef.current
        ? '253, 230, 138'
        : beatGlowRef.current > 0.25
          ? '251, 113, 133'
          : '52, 211, 153';

      const visibleCount = TOTAL_POINTS - ERASE_GAP;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Draw in 8 phosphor age bands for silky phosphor decay without excessive stroke calls
      const BANDS = 8;
      for (let b = 0; b < BANDS; b++) {
        const ageStart = Math.floor((b / BANDS) * visibleCount);
        const ageEnd = Math.floor(((b + 1) / BANDS) * visibleCount);
        const freshness = 1 - b / BANDS; // 1 near cursor, ~0.12 at oldest tail
        const alpha = 0.18 + freshness * 0.82;
        ctx.strokeStyle = `rgba(${activeRgb}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.45 + freshness * 0.95;
        ctx.beginPath();
        let started = false;
        let prevIdx = -1;
        for (let age = ageStart; age <= ageEnd; age++) {
          const idx = (headIdx - age + TOTAL_POINTS) % TOTAL_POINTS;
          const x = idx * stepX;
          const y = midY - samples[idx] * ampPx;
          // Break path on wrap-around jump (left/right edge)
          if (!started || (prevIdx !== -1 && Math.abs(idx - prevIdx) > 1)) {
            ctx.moveTo(x, y);
            started = true;
          } else {
            ctx.lineTo(x, y);
          }
          prevIdx = idx;
        }
        ctx.stroke();
      }

      // 5. Glowing leading phosphor cursor dot
      const headX = headIdx * stepX;
      const headY = midY - samples[headIdx] * ampPx;
      const glowRadius = 5.5 + beatGlowRef.current * 4;
      const halo = ctx.createRadialGradient(headX, headY, 0.5, headX, headY, glowRadius);
      halo.addColorStop(0, `rgba(${activeRgb}, 0.95)`);
      halo.addColorStop(0.45, `rgba(${activeRgb}, 0.4)`);
      halo.addColorStop(1, `rgba(${activeRgb}, 0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(headX, headY, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(headX, headY, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block"
      aria-hidden="true"
    />
  );
};

/**
 * «جوهرة الزاهد» — Al-Zahid Floating Medallion Orb
 * - Starts on the OPPOSITE side of Rafiqi Chatbot (Right in Arabic RTL, Left in English LTR)
 * - Draggable along Left/Right edges & vertical axis; auto-tucks at ~34% opacity when idle
 * - Tap opens a compact, vibrant icon-first capsule (Mushaf first -> direct Mushaf page!)
 * - Audio Picker & Notifications stay neatly collapsed until their icon is tapped
 */
export const FloatingQuickDock: React.FC = () => {
  const { lang, route, navigate } = useApp();
  const isAr = lang === 'ar';
  // In Arabic RTL, Rafiqi sits on the LEFT (`end-3`), so Al-Zahid Orb defaults to the RIGHT!
  const defaultSide: 'left' | 'right' = isAr ? 'right' : 'left';

  const {
    track,
    radioTrack,
    isPlaying: bgIsPlaying,
    isLoading: bgIsLoading,
    repeatMode,
    currentTime,
    duration,
    errorMsg,
    sleepTimerMode,
    setSleepTimer,
    toggleRepeatMode,
    startTrack,
    startRadioTrack,
    togglePlayPause,
    playNextSurah,
    playPrevSurah,
    seekTo,
    stopAndClose,
  } = useBackgroundAudio();

  const [worshipState, setWorshipState] = useState<WorshipAudioUiState>({
    activeKind: null,
    loadingKind: null,
  });
  const [expanded, setExpanded] = useState(false);
  const [subPanel, setSubPanel] = useState<'none' | 'audio' | 'alerts' | 'menu' | 'tasbih' | 'mushaf'>('none');
  const [audioSourceTab, setAudioSourceTab] = useState<'radio' | 'rare' | 'adhkar'>('radio');
  const [rareMasterFilter, setRareMasterFilter] = useState<RareMasterId>('all');
  const [adhkarListCat, setAdhkarListCat] = useState<'morning' | 'evening' | 'after_prayer' | 'sleep'>('morning');
  const [adhkarRemaining, setAdhkarRemaining] = useState<Record<string, number>>({});
  const [alertsPrayerCtx, setAlertsPrayerCtx] = useState<{
    nextKey: string;
    nextNameAr: string;
    nextNameEn: string;
    countdown: string;
    cityLabel: string;
    prayers: Array<{ key: string; nameAr: string; nameEn: string; timeStr: string; isNext: boolean }>;
  } | null>(null);
  const [showSleepRow, setShowSleepRow] = useState(false);

  // Floating Mini Mushaf & Mini Radio state (True Fullscreen Expand/Shrink + Oval 100% Font Zoom + Offline Surahs)
  const [miniRadioExpanded, setMiniRadioExpanded] = useState(false);
  const [miniMushafExpanded, setMiniMushafExpanded] = useState(false);
  const [miniMushafFontSize, setMiniMushafFontSize] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('zahed_mini_mushaf_font_v1'));
      if (Number.isFinite(saved) && saved >= 16 && saved <= 32) return saved;
    } catch {
      // ignore
    }
    return 20;
  });
  const [miniMushafAyahs, setMiniMushafAyahs] = useState<Array<{ numberInSurah: number; text: string }>>([]);
  const [miniMushafLoading, setMiniMushafLoading] = useState(false);
  const miniMushafScrollRef = useRef<HTMLDivElement | null>(null);
  const miniMushafAyahRefs = useRef<Record<number, HTMLSpanElement | null>>({});

  // Floating Mini Tasbih state (Heart Mode + Beads Mode — works right over any page without navigating!)
  const MINI_TASBIH_PHRASES = useMemo(
    () => [
      { ar: 'سبحان الله', en: 'SubhanAllah' },
      { ar: 'الحمد لله', en: 'Alhamdulillah' },
      { ar: 'الله أكبر', en: 'Allahu Akbar' },
      { ar: 'لا إله إلا الله', en: 'La ilaha illallah' },
      { ar: 'أستغفر الله العظيم', en: 'Astaghfirullah' },
      { ar: 'صَلَّى اللَّهُ عَلَى مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ.', en: 'Sallallahu ala Muhammad' },
    ],
    []
  );
  const [customMiniTasbihs, setCustomMiniTasbihs] = useState<SharedCustomTasbih[]>(() =>
    loadSharedCustomTasbihs()
  );
  const [salawatFormulaId, setSalawatFormulaId] = useState<SalawatFormulaOption['id']>(() =>
    loadActiveSalawatFormulaId()
  );
  const [customSalawatOverrideById, setCustomSalawatOverrideById] = useState<
    Record<string, SalawatFormulaOption['id']>
  >(() => loadSalawatOverrideByItemMap());
  const [istighfarFormulaId, setIstighfarFormulaId] = useState<IstighfarFormulaOption['id']>(() =>
    loadActiveIstighfarFormulaId()
  );
  const [dhikrChallenges, setDhikrChallenges] = useState<DhikrChallenge[]>(() =>
    loadDhikrChallenges()
  );
  const [miniTasbihTab, setMiniTasbihTab] = useState<'wird' | 'challenge'>(() => {
    try {
      return localStorage.getItem('zahed_mini_tasbih_tab_v1') === 'challenge' ? 'challenge' : 'wird';
    } catch {
      return 'wird';
    }
  });
  const [miniChallengeId, setMiniChallengeId] = useState<string>(() => {
    try {
      return localStorage.getItem('zahed_mini_challenge_id_v1') || 'million-salawat';
    } catch {
      return 'million-salawat';
    }
  });
  const [formulaDrawerOpen, setFormulaDrawerOpen] = useState(false);
  const [showAddCustomInput, setShowAddCustomInput] = useState(false);
  const [newCustomPhrase, setNewCustomPhrase] = useState('');
  const [newCustomTarget, setNewCustomTarget] = useState<33 | 100>(33);
  const [longFormulaCardText, setLongFormulaCardText] = useState<{
    title: string;
    body: string;
  } | null>(null);
  const longFormulaTimerRef = useRef<number | null>(null);
  const lastPreviewedFormulaKeyRef = useRef<string>('');

  const allMiniPhrases = useMemo(() => {
    const combined = [
      ...MINI_TASBIH_PHRASES.map((p, idx) => ({
        id: `builtin-${idx}`,
        ar: p.ar,
        en: p.en,
        isCustom: false,
        customItem: null as SharedCustomTasbih | null,
      })),
      ...customMiniTasbihs.map((c) => ({
        id: c.id,
        ar: c.ar,
        en: c.en || c.ar,
        isCustom: true,
        customItem: c,
      })),
    ];
    const seen = new Set<string>();
    return combined.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [MINI_TASBIH_PHRASES, customMiniTasbihs]);

  const allMiniPhrasesRef = useRef(allMiniPhrases);
  allMiniPhrasesRef.current = allMiniPhrases;

  useEffect(() => {
    const onCustom = () => setCustomMiniTasbihs(loadSharedCustomTasbihs());
    const onChallenges = () => setDhikrChallenges(loadDhikrChallenges());
    const onFormula = () => {
      setSalawatFormulaId(loadActiveSalawatFormulaId());
      setIstighfarFormulaId(loadActiveIstighfarFormulaId());
    };
    const onSalawatOverrides = () => {
      setCustomSalawatOverrideById(loadSalawatOverrideByItemMap());
    };
    window.addEventListener(CUSTOM_TASBIH_UPDATED_EVENT, onCustom);
    window.addEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, onChallenges);
    window.addEventListener(FORMULA_UPDATED_EVENT, onFormula);
    window.addEventListener(SALAWAT_OVERRIDE_BY_ITEM_UPDATED_EVENT, onSalawatOverrides);
    window.addEventListener('zahed:unified-prefs-hydrated', onCustom);
    window.addEventListener('zahed:unified-prefs-hydrated', onChallenges);
    window.addEventListener('zahed:unified-prefs-hydrated', onFormula);
    return () => {
      window.removeEventListener(CUSTOM_TASBIH_UPDATED_EVENT, onCustom);
      window.removeEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, onChallenges);
      window.removeEventListener(FORMULA_UPDATED_EVENT, onFormula);
      window.removeEventListener(SALAWAT_OVERRIDE_BY_ITEM_UPDATED_EVENT, onSalawatOverrides);
      window.removeEventListener('zahed:unified-prefs-hydrated', onCustom);
      window.removeEventListener('zahed:unified-prefs-hydrated', onChallenges);
      window.removeEventListener('zahed:unified-prefs-hydrated', onFormula);
    };
  }, []);

  const [miniTasbih, setMiniTasbih] = useState<{
    mode: 'heart' | 'beads';
    dhikrIdx: number;
    count: number;
    total: number;
    enabledMask: number;
    targetsMask: number;
  }>(() => {
    try {
      const raw = localStorage.getItem('zahed_mini_tasbih_v1');
      if (raw) {
        const p = JSON.parse(raw) as Partial<{
          mode: 'heart' | 'beads';
          dhikrIdx: number;
          count: number;
          total: number;
          enabledMask: number;
          targetsMask: number;
        }>;
        const enabledMask = normalizeTasbihEnabledMask(p.enabledMask);
        const targetsMask = normalizeTasbihTargetsMask(p.targetsMask);
        const totalLen = 6 + loadSharedCustomTasbihs().length;
        let dhikrIdx =
          typeof p.dhikrIdx === 'number' && p.dhikrIdx >= 0 ? p.dhikrIdx % Math.max(6, totalLen) : 0;
        if (dhikrIdx < 6 && (enabledMask & (1 << dhikrIdx)) === 0) {
          dhikrIdx = getNextEnabledTasbihIdx(enabledMask, dhikrIdx, 1);
        }
        return {
          mode: p.mode === 'beads' ? 'beads' : 'heart',
          dhikrIdx,
          count: typeof p.count === 'number' && p.count >= 0 ? p.count : 0,
          total: typeof p.total === 'number' && p.total >= 0 ? p.total : 0,
          enabledMask,
          targetsMask,
        };
      }
    } catch {
      // ignore
    }
    return {
      mode: 'heart',
      dhikrIdx: 0,
      count: 0,
      total: 0,
      enabledMask: DEFAULT_TASBIH_ENABLED_MASK,
      targetsMask: DEFAULT_TASBIH_TARGETS_MASK,
    };
  });

  const [dhikrPickerOpen, setDhikrPickerOpen] = useState(false);
  const [ecgBeatSeq, setEcgBeatSeq] = useState(0);
  const [ecgPulsing, setEcgPulsing] = useState(false);
  const [miniBeadStyle, setMiniBeadStyle] = useState<UnifiedBeadMaterialId>(() => {
    try {
      return normalizeBeadMaterialId(
        localStorage.getItem(UNIFIED_PREFS_KEY_MAP.tasbihBeadStyle.webKey)
      );
    } catch {
      return 'emerald';
    }
  });
  const ecgPulseTimerRef = useRef<number | null>(null);
  const tasbihAutoAdvanceTimerRef = useRef<number | null>(null);

  const clearTasbihAutoAdvance = useCallback(() => {
    if (tasbihAutoAdvanceTimerRef.current !== null) {
      window.clearTimeout(tasbihAutoAdvanceTimerRef.current);
      tasbihAutoAdvanceTimerRef.current = null;
    }
  }, []);

  const dismissLongFormulaCard = useCallback(() => {
    if (longFormulaTimerRef.current !== null) {
      window.clearTimeout(longFormulaTimerRef.current);
      longFormulaTimerRef.current = null;
    }
    setLongFormulaCardText(null);
  }, []);

  const showLongFormulaCard = useCallback((title: string, body: string) => {
    if (longFormulaTimerRef.current !== null) {
      window.clearTimeout(longFormulaTimerRef.current);
      longFormulaTimerRef.current = null;
    }
    setLongFormulaCardText({ title, body });
    longFormulaTimerRef.current = window.setTimeout(() => {
      longFormulaTimerRef.current = null;
      setLongFormulaCardText(null);
    }, 5500);
  }, []);

  useEffect(() => {
    if (subPanel !== 'tasbih') {
      setDhikrPickerOpen(false);
      setFormulaDrawerOpen(false);
      setShowAddCustomInput(false);
      clearTasbihAutoAdvance();
      dismissLongFormulaCard();
      lastPreviewedFormulaKeyRef.current = '';
    }
    return () => {
      clearTasbihAutoAdvance();
      if (longFormulaTimerRef.current !== null) {
        window.clearTimeout(longFormulaTimerRef.current);
        longFormulaTimerRef.current = null;
      }
    };
  }, [subPanel, clearTasbihAutoAdvance, dismissLongFormulaCard]);

  // Automatically open a large readable preview card when a long Salawat / Dhikr formula becomes active
  useEffect(() => {
    if (subPanel !== 'tasbih') return;
    const safeIdx =
      miniTasbih.dhikrIdx >= 0 && miniTasbih.dhikrIdx < allMiniPhrases.length
        ? miniTasbih.dhikrIdx
        : 0;
    const activeP = allMiniPhrases[safeIdx] || allMiniPhrases[0];
    if (!activeP) return;
    const isSal = isSalawatPhraseText(activeP.ar);
    const isIst = !isSal && isIstighfarPhraseText(activeP.ar);
    const customOverrideId =
      activeP.isCustom && activeP.customItem?.id
        ? customSalawatOverrideById[activeP.customItem.id]
        : undefined;
    const useSalawatFormula = isSal && (!activeP.isCustom || Boolean(customOverrideId));
    const effectiveSalId = customOverrideId || salawatFormulaId;
    const salObj =
      SALAWAT_FORMULAS.find((f) => f.id === effectiveSalId) || SALAWAT_FORMULAS[0];
    const istObj =
      ISTIGHFAR_FORMULAS.find((f) => f.id === istighfarFormulaId) || ISTIGHFAR_FORMULAS[0];
    const text = useSalawatFormula ? salObj.textAr : isIst ? istObj.textAr : activeP.ar;
    const visibleLen = text.replace(/[\u064B-\u065F\u0670]/g, '').length;
    const key = `${safeIdx}:${salObj.id}:${istObj.id}:${text}`;
    if (visibleLen >= 70 && key !== lastPreviewedFormulaKeyRef.current) {
      lastPreviewedFormulaKeyRef.current = key;
      const cardTitle =
        useSalawatFormula && salObj.id === 'ibrahimiyyah'
          ? 'الصلاة الإبراهيمية'
          : isSal
            ? isAr
              ? 'الصلاة على النبي ﷺ'
              : 'Salawat Formula'
            : isAr
              ? 'صيغة الذكر'
              : 'Dhikr Formula';
      showLongFormulaCard(cardTitle, text);
    } else if (visibleLen < 70) {
      lastPreviewedFormulaKeyRef.current = key;
      dismissLongFormulaCard();
    }
  }, [
    subPanel,
    miniTasbih.dhikrIdx,
    allMiniPhrases,
    salawatFormulaId,
    customSalawatOverrideById,
    istighfarFormulaId,
    isAr,
    showLongFormulaCard,
    dismissLongFormulaCard,
  ]);

  const handleSelectMiniBeadStyle = useCallback((id: UnifiedBeadMaterialId) => {
    setMiniBeadStyle(id);
    try {
      localStorage.setItem(UNIFIED_PREFS_KEY_MAP.tasbihBeadStyle.webKey, id);
    } catch {
      // ignore
    }
    scheduleUnifiedPrefsNativeSync({ tasbihBeadStyleIdx: beadIdToNativeIndex(id) }, 350);
  }, []);

  const updateMiniTasbih = useCallback(
    (
      updater: (prev: {
        mode: 'heart' | 'beads';
        dhikrIdx: number;
        count: number;
        total: number;
        enabledMask: number;
        targetsMask: number;
      }) => {
        mode: 'heart' | 'beads';
        dhikrIdx: number;
        count: number;
        total: number;
        enabledMask: number;
        targetsMask: number;
      }
    ) => {
      setMiniTasbih((prev) => {
        const next = updater(prev);
        try {
          localStorage.setItem('zahed_mini_tasbih_v1', JSON.stringify(next));
          const delta = Math.max(0, next.total - prev.total);
          if (delta > 0) {
            const now = new Date();
            const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
            const rawDaily = localStorage.getItem('zahed_tasbih_daily_v2');
            let parsedDaily: Record<string, unknown> = {};
            if (rawDaily) {
              try {
                parsedDaily = JSON.parse(rawDaily) as Record<string, unknown>;
              } catch {
                parsedDaily = {};
              }
            }
            const prevDayTotal = parsedDaily.day === todayKey ? Number(parsedDaily.todayTotal || 0) : 0;
            const prevDayCurrent = parsedDaily.day === todayKey ? Number(parsedDaily.current || 0) : 0;
            localStorage.setItem(
              'zahed_tasbih_daily_v2',
              JSON.stringify({
                ...parsedDaily,
                day: todayKey,
                current: prevDayCurrent + delta,
                todayTotal: prevDayTotal + delta,
              })
            );
          }
          window.dispatchEvent(new CustomEvent('zahed-tasbih-updated'));
        } catch {
          // ignore
        }
        scheduleUnifiedPrefsNativeSync(
          {
            tasbihCount: next.count,
            tasbihTotal: next.total,
            tasbihDhikrIdx: next.dhikrIdx,
            tasbihHeartMode: next.mode === 'heart',
            tasbihEnabledMask: next.enabledMask,
            tasbihTargetsMask: next.targetsMask,
          },
          350
        );
        return next;
      });
    },
    []
  );

  const getAnyMiniTarget = useCallback(
    (targetsMask: number, idx: number): 33 | 100 => {
      const list = allMiniPhrasesRef.current;
      const item = list[idx];
      if (item?.isCustom && item.customItem) {
        return item.customItem.target;
      }
      return getTasbihTargetForIndex(targetsMask, idx);
    },
    []
  );

  const isAnyMiniEnabled = useCallback((enabledMask: number, idx: number): boolean => {
    const list = allMiniPhrasesRef.current;
    const item = list[idx];
    if (!item) return false;
    if (item.isCustom && item.customItem) return item.customItem.enabled;
    return (enabledMask & (1 << idx)) !== 0;
  }, []);

  const getNextAnyMiniIdx = useCallback(
    (enabledMask: number, currentIdx: number, step: 1 | -1): number => {
      const list = allMiniPhrasesRef.current;
      const len = Math.max(1, list.length);
      const base = ((currentIdx % len) + len) % len;
      for (let offset = 1; offset <= len; offset++) {
        const cand = (base + step * offset + len * 2) % len;
        if (isAnyMiniEnabled(enabledMask, cand)) return cand;
      }
      return getNextEnabledTasbihIdx(enabledMask, Math.min(5, base), step);
    },
    [isAnyMiniEnabled]
  );

  const handleStepMiniDhikr = useCallback(
    (step: 1 | -1) => {
      clearTasbihAutoAdvance();
      setFormulaDrawerOpen(false);
      try {
        navigator.vibrate?.(12);
      } catch {
        // ignore
      }
      updateMiniTasbih((p) => ({
        ...p,
        dhikrIdx: getNextAnyMiniIdx(p.enabledMask, p.dhikrIdx, step),
        count: 0,
      }));
    },
    [clearTasbihAutoAdvance, getNextAnyMiniIdx, updateMiniTasbih]
  );

  const handleMiniTasbihTap = useCallback(
    (kind: 'heart' | 'beads') => {
      clearTasbihAutoAdvance();
      unlockAudioContext();
      if (kind === 'heart') {
        playOrganicHeartbeat(0, 'natural');
        setEcgBeatSeq((s) => s + 1);
        setEcgPulsing(true);
        if (ecgPulseTimerRef.current) {
          window.clearTimeout(ecgPulseTimerRef.current);
        }
        ecgPulseTimerRef.current = window.setTimeout(() => setEcgPulsing(false), 540);
      } else {
        playMisbahaBeadClack(miniTasbih.count, getBeadMaterialDef(miniBeadStyle).audioMaterial);
      }

      let completedRound = false;
      let countedPhraseAr = '';
      updateMiniTasbih((p) => {
        const list = allMiniPhrasesRef.current;
        const safeIdx = p.dhikrIdx >= 0 && p.dhikrIdx < list.length ? p.dhikrIdx : 0;
        const target = getAnyMiniTarget(p.targetsMask, safeIdx);
        if (p.count >= target) {
          const nextIdx = getNextAnyMiniIdx(p.enabledMask, safeIdx, 1);
          countedPhraseAr = list[nextIdx]?.ar || '';
          return {
            ...p,
            dhikrIdx: nextIdx,
            count: 1,
            total: p.total + 1,
          };
        }
        countedPhraseAr = list[safeIdx]?.ar || '';
        const nextCount = p.count + 1;
        if (nextCount >= target) {
          completedRound = true;
        }
        return {
          ...p,
          dhikrIdx: safeIdx,
          count: nextCount,
          total: p.total + 1,
        };
      });

      if (countedPhraseAr) {
        recordDhikrTapForChallenges({ phraseAr: countedPhraseAr, delta: 1 });
      }

      try {
        if (completedRound) {
          navigator.vibrate?.([24, 55, 36]);
        } else {
          navigator.vibrate?.(kind === 'heart' ? [22, 65, 34] : 16);
        }
      } catch {
        // ignore
      }

      if (completedRound) {
        tasbihAutoAdvanceTimerRef.current = window.setTimeout(() => {
          tasbihAutoAdvanceTimerRef.current = null;
          updateMiniTasbih((cur) => {
            const curTarget = getAnyMiniTarget(cur.targetsMask, cur.dhikrIdx);
            if (cur.count < curTarget) return cur;
            const nextIdx = getNextAnyMiniIdx(cur.enabledMask, cur.dhikrIdx, 1);
            return {
              ...cur,
              dhikrIdx: nextIdx,
              count: 0,
            };
          });
        }, 420);
      }
    },
    [
      clearTasbihAutoAdvance,
      getAnyMiniTarget,
      getNextAnyMiniIdx,
      miniBeadStyle,
      miniTasbih.count,
      updateMiniTasbih,
    ]
  );

  const handleMiniChallengeTap = useCallback(
    (kind: 'heart' | 'beads', challengeId: string, currentCount: number) => {
      unlockAudioContext();
      if (kind === 'heart') {
        playOrganicHeartbeat(0, 'natural');
        setEcgBeatSeq((s) => s + 1);
        setEcgPulsing(true);
        if (ecgPulseTimerRef.current) {
          window.clearTimeout(ecgPulseTimerRef.current);
        }
        ecgPulseTimerRef.current = window.setTimeout(() => setEcgPulsing(false), 540);
      } else {
        playMisbahaBeadClack(currentCount, getBeadMaterialDef(miniBeadStyle).audioMaterial);
      }

      const updated = recordDirectChallengeTap(challengeId, 1);
      setDhikrChallenges(updated);
      scheduleUnifiedPrefsNativeSync(undefined, 350);

      const nextCount = currentCount + 1;
      const reachedStar = nextCount > 0 && nextCount % 1000 === 0;
      try {
        if (reachedStar) {
          navigator.vibrate?.([24, 55, 36]);
        } else {
          navigator.vibrate?.(kind === 'heart' ? [22, 65, 34] : 16);
        }
      } catch {
        // ignore
      }
    },
    [miniBeadStyle]
  );

  const handleToggleMiniDhikrEnabled = useCallback(
    (idx: number) => {
      clearTasbihAutoAdvance();
      const item = allMiniPhrasesRef.current[idx];
      if (item?.isCustom && item.customItem) {
        toggleSharedCustomTasbihEnabled(item.customItem.id);
        scheduleUnifiedPrefsNativeSync(undefined, 350);
        return;
      }
      const bit = 1 << idx;
      updateMiniTasbih((p) => {
        const isCurrentlyOn = (p.enabledMask & bit) !== 0;
        const nextMask = isCurrentlyOn ? p.enabledMask & ~bit : p.enabledMask | bit;
        const hasEnabledCustom = customMiniTasbihs.some((c) => c.enabled);
        if (nextMask === 0 && !hasEnabledCustom) return p; // Always keep at least 1 selected
        let nextIdx = p.dhikrIdx;
        let nextCount = p.count;
        if (nextIdx < 6 && (nextMask & (1 << nextIdx)) === 0) {
          nextIdx = getNextAnyMiniIdx(nextMask, nextIdx, 1);
          nextCount = 0;
        }
        return {
          ...p,
          enabledMask: nextMask || DEFAULT_TASBIH_ENABLED_MASK,
          dhikrIdx: nextIdx,
          count: nextCount,
        };
      });
    },
    [clearTasbihAutoAdvance, customMiniTasbihs, getNextAnyMiniIdx, updateMiniTasbih]
  );

  const handleToggleAllMiniDhikrs = useCallback(() => {
    clearTasbihAutoAdvance();
    updateMiniTasbih((p) => {
      const allBuiltInSelected = p.enabledMask === DEFAULT_TASBIH_ENABLED_MASK;
      const nextMask = allBuiltInSelected
        ? 1 << Math.min(5, Math.max(0, p.dhikrIdx))
        : DEFAULT_TASBIH_ENABLED_MASK;
      return {
        ...p,
        enabledMask: nextMask,
      };
    });
  }, [clearTasbihAutoAdvance, updateMiniTasbih]);

  const handleSetMiniDhikrTarget = useCallback(
    (idx: number, target: 33 | 100) => {
      clearTasbihAutoAdvance();
      const item = allMiniPhrasesRef.current[idx];
      if (item?.isCustom && item.customItem) {
        setSharedCustomTasbihTarget(item.customItem.id, target);
        scheduleUnifiedPrefsNativeSync(undefined, 350);
        return;
      }
      const bit = 1 << idx;
      updateMiniTasbih((p) => {
        const nextTargets = target === 100 ? p.targetsMask | bit : p.targetsMask & ~bit;
        const nextCount = idx === p.dhikrIdx && p.count >= target ? 0 : p.count;
        return {
          ...p,
          targetsMask: nextTargets,
          count: nextCount,
        };
      });
    },
    [clearTasbihAutoAdvance, updateMiniTasbih]
  );

  const handleJumpToMiniDhikr = useCallback(
    (idx: number) => {
      clearTasbihAutoAdvance();
      setFormulaDrawerOpen(false);
      const item = allMiniPhrasesRef.current[idx];
      if (item?.isCustom && item.customItem && !item.customItem.enabled) {
        toggleSharedCustomTasbihEnabled(item.customItem.id);
      }
      updateMiniTasbih((p) => ({
        ...p,
        enabledMask: idx < 6 ? p.enabledMask | (1 << idx) : p.enabledMask,
        dhikrIdx: idx,
        count: 0,
      }));
      setDhikrPickerOpen(false);
    },
    [clearTasbihAutoAdvance, updateMiniTasbih]
  );

  const handleAddCustomMiniTasbih = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = newCustomPhrase.trim();
      if (!trimmed) return;
      const created = addSharedCustomTasbih(trimmed, newCustomTarget);
      if (!created) return;
      const updatedList = loadSharedCustomTasbihs();
      setCustomMiniTasbihs(updatedList);
      const newIdx = 6 + updatedList.findIndex((c) => c.id === created.id);
      setNewCustomPhrase('');
      setShowAddCustomInput(false);
      setDhikrPickerOpen(false);
      updateMiniTasbih((p) => ({
        ...p,
        dhikrIdx: newIdx >= 6 ? newIdx : 0,
        count: 0,
      }));
      scheduleUnifiedPrefsNativeSync(undefined, 300);
    },
    [newCustomPhrase, newCustomTarget, updateMiniTasbih]
  );

  const handleDeleteCustomMiniTasbih = useCallback(
    (id: string) => {
      const next = removeSharedCustomTasbih(id);
      setCustomMiniTasbihs(next);
      updateMiniTasbih((p) => ({
        ...p,
        dhikrIdx: p.dhikrIdx >= 6 + next.length ? 0 : p.dhikrIdx,
        count: 0,
      }));
      scheduleUnifiedPrefsNativeSync(undefined, 300);
    },
    [updateMiniTasbih]
  );

  const [orbPos, setOrbPos] = useState<OrbPosition>(() => loadSavedOrbPos(defaultSide));
  const [isDragging, setIsDragging] = useState(false);
  const [dragCoords, setDragCoords] = useState<{ x: number; y: number } | null>(null);
  const [isOverDismissZone, setIsOverDismissZone] = useState(false);
  const [isIdleTucked, setIsIdleTucked] = useState(true);
  const idleTimerRef = useRef<number | null>(null);
  const overDismissRef = useRef(false);
  const dragStartRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    if (!isNativeAndroidApk()) return;
    void loadNativeAndroidBridge().then((b) =>
      b?.syncNativeJewelPosition(orbPos.side === 'left', orbPos.yRatio)
    );
    scheduleUnifiedPrefsNativeSync(
      { jewelOnLeft: orbPos.side === 'left', jewelYRatio: orbPos.yRatio },
      350
    );
  }, [orbPos.side, orbPos.yRatio]);

  const [selectedSurah, setSelectedSurah] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(ORB_SURAH_STORAGE_KEY));
      if (Number.isFinite(saved) && saved >= 1 && saved <= 114) return saved;
    } catch {
      // ignore
    }
    return new Date().getDay() === 5 ? 18 : 1;
  });
  const [catalogTick, setCatalogTick] = useState(0);
  const [selectedReciterId, setSelectedReciterId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(ORB_RECITER_STORAGE_KEY);
      if (saved) return saved;
    } catch {
      // ignore
    }
    const favs = loadFavoriteReciterIds();
    return favs[0] || 'husary';
  });

  const [orbPrefs, setOrbPrefs] = useState<ZahidOrbPrefs>(() => loadZahidOrbPrefs());

  const [notifications, setNotifications] = useState<LoggedNotificationItem[]>(() =>
    loadRecentNotifications()
  );

  // ALL HOOKS MUST RUN UNCONDITIONALLY ABOVE ANY EARLY RETURN!
  useEffect(() => {
    const unsubWorship = subscribeWorshipAudioState(setWorshipState);
    const unsubReciters = subscribeReciterCatalog(() => setCatalogTick((t) => t + 1));
    const unsubOrbPrefs = subscribeZahidOrbPrefs(setOrbPrefs);
    void hydrateLiveMp3QuranReciters();

    const applyHydratedNativePrefs = (nativePrefs: Partial<UnifiedNativePrefsPayload> | null) => {
      if (!nativePrefs) return;
      if (typeof nativePrefs.mushafSurah === 'number' && nativePrefs.mushafSurah >= 1 && nativePrefs.mushafSurah <= 114) {
        setSelectedSurah(Math.floor(nativePrefs.mushafSurah));
      }
      if (typeof nativePrefs.mushafReciterId === 'string' && nativePrefs.mushafReciterId.trim()) {
        setSelectedReciterId(nativePrefs.mushafReciterId.trim());
      }
      if (typeof nativePrefs.mushafFontSp === 'number' && nativePrefs.mushafFontSp >= 16 && nativePrefs.mushafFontSp <= 32) {
        setMiniMushafFontSize(Math.round(nativePrefs.mushafFontSp));
      }
      if (typeof nativePrefs.tasbihBeadStyleIdx === 'number') {
        setMiniBeadStyle(nativeIndexToBeadId(nativePrefs.tasbihBeadStyleIdx));
      }
      if (
        typeof nativePrefs.tasbihCount === 'number' ||
        typeof nativePrefs.tasbihTotal === 'number' ||
        typeof nativePrefs.tasbihDhikrIdx === 'number' ||
        typeof nativePrefs.tasbihHeartMode === 'boolean' ||
        typeof nativePrefs.tasbihEnabledMask === 'number' ||
        typeof nativePrefs.tasbihTargetsMask === 'number'
      ) {
        setMiniTasbih((prev) => {
          const enabledMask =
            typeof nativePrefs.tasbihEnabledMask === 'number'
              ? normalizeTasbihEnabledMask(nativePrefs.tasbihEnabledMask)
              : prev.enabledMask;
          const targetsMask =
            typeof nativePrefs.tasbihTargetsMask === 'number'
              ? normalizeTasbihTargetsMask(nativePrefs.tasbihTargetsMask)
              : prev.targetsMask;
          let dhikrIdx =
            typeof nativePrefs.tasbihDhikrIdx === 'number'
              ? Math.abs(Math.floor(nativePrefs.tasbihDhikrIdx)) % 6
              : prev.dhikrIdx;
          if ((enabledMask & (1 << dhikrIdx)) === 0) {
            dhikrIdx = getNextEnabledTasbihIdx(enabledMask, dhikrIdx, 1);
          }
          return {
            mode:
              typeof nativePrefs.tasbihHeartMode === 'boolean'
                ? nativePrefs.tasbihHeartMode
                  ? 'heart'
                  : 'beads'
                : prev.mode,
            dhikrIdx,
            count:
              typeof nativePrefs.tasbihCount === 'number'
                ? Math.max(0, Math.floor(nativePrefs.tasbihCount))
                : prev.count,
            total:
              typeof nativePrefs.tasbihTotal === 'number'
                ? Math.max(prev.total, Math.floor(nativePrefs.tasbihTotal))
                : prev.total,
            enabledMask,
            targetsMask,
          };
        });
      }
    };

    const hydrateFromNative = () => {
      if (!isNativeAndroidApk()) return;
      void hydrateUnifiedPrefsFromNative().then(applyHydratedNativePrefs);
    };
    hydrateFromNative();

    const onHydratedEvent = (ev: Event) => {
      applyHydratedNativePrefs(
        (ev as CustomEvent<Partial<UnifiedNativePrefsPayload>>).detail || null
      );
    };
    const handleVis = () => {
      if (document.visibilityState === 'visible') hydrateFromNative();
    };
    const syncNotifs = () => setNotifications(loadRecentNotifications());
    window.addEventListener('zahed:unified-prefs-hydrated', onHydratedEvent);
    window.addEventListener('zahed:notification-logged', syncNotifs);
    window.addEventListener('storage', syncNotifs);
    document.addEventListener('visibilitychange', handleVis);

    return () => {
      unsubWorship();
      unsubReciters();
      unsubOrbPrefs();
      window.removeEventListener('zahed:unified-prefs-hydrated', onHydratedEvent);
      window.removeEventListener('zahed:notification-logged', syncNotifs);
      window.removeEventListener('storage', syncNotifs);
      document.removeEventListener('visibilitychange', handleVis);
    };
  }, []);

  // Debounced sync of unified Web Mini Mushaf / Mini Tasbih / Reciter / Radio / Jewel changes to Android SharedPreferences
  useEffect(() => {
    if (!isNativeAndroidApk()) return;
    scheduleUnifiedPrefsNativeSync(
      {
        mushafSurah: selectedSurah,
        mushafReciterId: selectedReciterId,
        mushafFontSp: miniMushafFontSize,
        mushafNightMode: orbPrefs.mushafThemeMode === 'night',
        orbVisibilityMode: orbPrefs.visibilityMode,
        radioStationId:
          radioTrack?.stationId && !radioTrack.stationId.includes(':')
            ? radioTrack.stationId
            : undefined,
        tasbihCount: miniTasbih.count,
        tasbihTotal: miniTasbih.total,
        tasbihDhikrIdx: miniTasbih.dhikrIdx,
        tasbihHeartMode: miniTasbih.mode === 'heart',
        tasbihBeadStyleIdx: beadIdToNativeIndex(miniBeadStyle),
        tasbihEnabledMask: miniTasbih.enabledMask,
        tasbihTargetsMask: miniTasbih.targetsMask,
        jewelOnLeft: orbPos.side === 'left',
        jewelYRatio: orbPos.yRatio,
      },
      350
    );
  }, [
    selectedSurah,
    selectedReciterId,
    miniMushafFontSize,
    orbPrefs.mushafThemeMode,
    orbPrefs.visibilityMode,
    radioTrack?.stationId,
    miniTasbih.count,
    miniTasbih.total,
    miniTasbih.dhikrIdx,
    miniTasbih.mode,
    miniTasbih.enabledMask,
    miniTasbih.targetsMask,
    miniBeadStyle,
    orbPos.side,
    orbPos.yRatio,
  ]);

  // Live Prayer Times & Countdown for the Alerts & Worship sub-card (computed only while panel is open!)
  useEffect(() => {
    if (!expanded || subPanel !== 'alerts') return;
    let cancelled = false;
    let intervalId: number | null = null;

    void import('../lib/prayerTimesService')
      .then((svc) => {
        if (cancelled) return;
        const PRAYER_META: Array<{
          key: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
          nameAr: string;
          nameEn: string;
        }> = [
          { key: 'fajr', nameAr: 'الفجر', nameEn: 'Fajr' },
          { key: 'dhuhr', nameAr: 'الظهر', nameEn: 'Dhuhr' },
          { key: 'asr', nameAr: 'العصر', nameEn: 'Asr' },
          { key: 'maghrib', nameAr: 'المغرب', nameEn: 'Maghrib' },
          { key: 'isha', nameAr: 'العشاء', nameEn: 'Isha' },
        ];

        const tick = () => {
          const loc = svc.loadSavedPrayerLocation();
          const now = new Date();
          const ctx = svc.resolveActivePrayerContext(loc, now);
          const todayTimes = svc.calculatePrayerTimesOffline(
            now,
            ctx.lat,
            ctx.lng,
            ctx.tzOffset,
            ctx.method,
            ctx.asrSchool
          );
          const { hoursFloat: nowH } = svc.getDatePartsInOffset(now, ctx.tzOffset);
          let nextKey: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha' = 'fajr';
          let diffH = 24 - nowH + todayTimes.fajr;
          for (const p of PRAYER_META) {
            if (todayTimes[p.key] > nowH) {
              nextKey = p.key;
              diffH = todayTimes[p.key] - nowH;
              break;
            }
          }
          const secs = Math.max(0, Math.floor(diffH * 3600));
          const hh = String(Math.floor(secs / 3600)).padStart(2, '0');
          const mm = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
          const ss = String(secs % 60).padStart(2, '0');
          const nextMeta = PRAYER_META.find((p) => p.key === nextKey) || PRAYER_META[0];
          setAlertsPrayerCtx({
            nextKey,
            nextNameAr: nextMeta.nameAr,
            nextNameEn: nextMeta.nameEn,
            countdown: `${hh}:${mm}:${ss}`,
            cityLabel: isAr ? ctx.cityLabelAr : ctx.cityLabelEn,
            prayers: PRAYER_META.map((p) => ({
              key: p.key,
              nameAr: p.nameAr,
              nameEn: p.nameEn,
              timeStr: svc.formatPrayerHour(todayTimes[p.key], isAr),
              isNext: nextKey === p.key,
            })),
          });
        };

        tick();
        intervalId = window.setInterval(tick, 1000);
      })
      .catch(() => {
        // ignore
      });

    return () => {
      cancelled = true;
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, [expanded, subPanel, isAr]);

  const reciterChoices = useMemo<ReciterChoice[]>(() => {
    void catalogTick;
    // Combine Profile Floating-Jewel favorite reciters first (default 5 core reciters), then Mushaf favorites
    const orbFavIds = orbPrefs.favoriteReciterIds || [];
    const mushafFavIds = loadFavoriteReciterIds();
    const mergedFavIds = Array.from(new Set([...orbFavIds, ...mushafFavIds]));
    const favSet = new Set(mergedFavIds);
    const unified = getUnifiedRecitersSync();
    const list: ReciterChoice[] = [];
    const seen = new Set<string>();

    for (const favId of mergedFavIds) {
      const classicMatch = CLASSIC_BG_RECITERS.find((c) => c.id === favId);
      if (classicMatch && !seen.has(classicMatch.id)) {
        seen.add(classicMatch.id);
        list.push({ ...classicMatch, isFavorite: true });
        continue;
      }
      const found = unified.find((r) => r.id === favId);
      if (found && !seen.has(found.id)) {
        seen.add(found.id);
        list.push({
          id: found.id,
          nameAr: found.nameAr,
          nameEn: found.nameAr,
          baseServers: resolveServersForUnifiedReciter(found),
          isFavorite: true,
        });
      }
    }

    for (const c of CLASSIC_BG_RECITERS) {
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      list.push({ ...c, isFavorite: favSet.has(c.id) });
    }

    for (const r of unified) {
      if (list.length >= 28) break;
      if (seen.has(r.id) || !r.mp3QuranServer) continue;
      seen.add(r.id);
      list.push({
        id: r.id,
        nameAr: r.nameAr,
        nameEn: r.nameAr,
        baseServers: [r.mp3QuranServer],
        isFavorite: favSet.has(r.id),
      });
    }

    return list;
  }, [catalogTick, orbPrefs.favoriteReciterIds]);

  const activeReciterChoice = useMemo<ReciterChoice>(
    () =>
      reciterChoices.find((r) => r.id === selectedReciterId) ||
      reciterChoices[0] || { ...CLASSIC_BG_RECITERS[0], isFavorite: false },
    [reciterChoices, selectedReciterId]
  );

  // Prioritize User's Favorite Radio Stations from Profile Settings first, followed by all live stations
  const favoriteRadioIdSet = useMemo(
    () => new Set(orbPrefs.favoriteRadioStationIds || []),
    [orbPrefs.favoriteRadioStationIds]
  );

  const orderedStations = useMemo(() => {
    const favs: typeof ALL_STATIONS = [];
    const rest: typeof ALL_STATIONS = [];
    const seen = new Set<string>();
    for (const favId of orbPrefs.favoriteRadioStationIds || []) {
      const match = ALL_STATIONS.find((s) => s.id === favId);
      if (match && !seen.has(match.id)) {
        seen.add(match.id);
        favs.push(match);
      }
    }
    for (const st of ALL_STATIONS) {
      if (!seen.has(st.id)) {
        seen.add(st.id);
        rest.push(st);
      }
    }
    return [...favs, ...rest];
  }, [orbPrefs.favoriteRadioStationIds]);

  const topStations = useMemo(() => orderedStations.slice(0, 14), [orderedStations]);

  const filteredRareTracks = useMemo(() => {
    if (rareMasterFilter === 'all') return RARE_CONCERT_TRACKS;
    return RARE_CONCERT_TRACKS.filter((t) => t.masterId === rareMasterFilter);
  }, [rareMasterFilter]);

  const activeAdhkarItems = useMemo<HisnAdhkarItem[]>(() => {
    if (adhkarListCat === 'morning') return MORNING_ADHKAR_DATA;
    if (adhkarListCat === 'evening') return EVENING_ADHKAR_DATA;
    if (adhkarListCat === 'after_prayer') return getAfterPrayerAdhkar('dhuhr');
    return OTHER_ADHKAR_DATA.filter((i) => i.category === 'sleep');
  }, [adhkarListCat]);

  // Sync user's preferred Floating Jewel radio stations & reciters to native Android overlay (APK only)
  useEffect(() => {
    if (!isNativeAndroidApk()) return;
    const nativeStations = orderedStations.slice(0, 14).map((st) => ({
      id: st.id,
      name: st.names.ar,
      url: st.url,
    }));
    void loadNativeAndroidBridge().then((b) =>
      b?.syncNativeFavoriteRadioStations(nativeStations)
    );
  }, [orderedStations]);

  useEffect(() => {
    if (!isNativeAndroidApk()) return;
    const nativeReciters = reciterChoices.slice(0, 10).map((r) => ({
      id: r.id,
      name: r.nameAr,
      server: r.baseServers[0] || '',
    }));
    void loadNativeAndroidBridge().then((b) => b?.syncNativeFavoriteReciters(nativeReciters));
  }, [reciterChoices]);

  useEffect(() => {
    if (track?.surahNumber && track.surahNumber !== selectedSurah) {
      setSelectedSurah(track.surahNumber);
      try {
        localStorage.setItem(ORB_SURAH_STORAGE_KEY, String(track.surahNumber));
      } catch {
        // ignore
      }
    }
  }, [track?.surahNumber, selectedSurah]);

  // Reset scroll to top smoothly when moving to a new Surah in Floating Mini Mushaf
  useEffect(() => {
    if (subPanel !== 'mushaf') return;
    miniMushafAyahRefs.current = {};
    if (miniMushafScrollRef.current) {
      miniMushafScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedSurah, subPanel]);

  // Estimate per-Ayah audio time ratios weighted by verse text length for live active-Ayah tracking
  const miniMushafAyahTimings = useMemo(() => {
    if (miniMushafAyahs.length === 0) return [];
    const hasLeadingBasmalah = selectedSurah !== 1 && selectedSurah !== 9;
    const basmalahWeight = hasLeadingBasmalah ? 36 : 0;
    const weights = miniMushafAyahs.map((a) => Math.max(12, a.text.length + 6));
    const totalWeight = basmalahWeight + weights.reduce((acc, w) => acc + w, 0);
    if (totalWeight <= 0) return [];
    let cursor = basmalahWeight;
    return miniMushafAyahs.map((a, idx) => {
      const startRatio = cursor / totalWeight;
      cursor += weights[idx];
      const endRatio = cursor / totalWeight;
      return {
        numberInSurah: a.numberInSurah,
        startRatio,
        endRatio,
      };
    });
  }, [miniMushafAyahs, selectedSurah]);

  const activeMiniMushafAyah = useMemo<number | null>(() => {
    if (!track || track.surahNumber !== selectedSurah) return null;
    if (miniMushafAyahTimings.length === 0) return null;
    if (!Number.isFinite(duration) || duration <= 0) {
      return bgIsPlaying ? miniMushafAyahTimings[0].numberInSurah : null;
    }
    const ratio = Math.max(0, Math.min(0.9999, currentTime / duration));
    for (let i = 0; i < miniMushafAyahTimings.length; i += 1) {
      if (ratio < miniMushafAyahTimings[i].endRatio) {
        return miniMushafAyahTimings[i].numberInSurah;
      }
    }
    return miniMushafAyahTimings[miniMushafAyahTimings.length - 1].numberInSurah;
  }, [track, selectedSurah, miniMushafAyahTimings, currentTime, duration, bgIsPlaying]);

  // Gently keep the currently recited Ayah visible inside the Floating Mini Mushaf
  useEffect(() => {
    if (subPanel !== 'mushaf' || !activeMiniMushafAyah || !bgIsPlaying) return;
    const el = miniMushafAyahRefs.current[activeMiniMushafAyah];
    if (el) {
      try {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch {
        // ignore
      }
    }
  }, [subPanel, activeMiniMushafAyah, bgIsPlaying]);

  // Hydrate Floating Mini Mushaf Surah verses with instant offline built-ins + localStorage cache + live Uthmani fetch
  useEffect(() => {
    if (subPanel !== 'mushaf') return;
    let cancelled = false;
    const BUILTIN_SURAHS: Record<number, Array<{ numberInSurah: number; text: string }>> = {
      1: [
        { numberInSurah: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
        { numberInSurah: 2, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ' },
        { numberInSurah: 3, text: 'الرَّحْمَٰنِ الرَّحِيمِ' },
        { numberInSurah: 4, text: 'مَالِكِ يَوْمِ الدِّينِ' },
        { numberInSurah: 5, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ' },
        { numberInSurah: 6, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ' },
        { numberInSurah: 7, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ' },
      ],
      112: [
        { numberInSurah: 1, text: 'قُلْ هُوَ اللَّهُ أَحَدٌ' },
        { numberInSurah: 2, text: 'اللَّهُ الصَّمَدُ' },
        { numberInSurah: 3, text: 'لَمْ يَلِدْ وَلَمْ يُولَدْ' },
        { numberInSurah: 4, text: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ' },
      ],
      113: [
        { numberInSurah: 1, text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ' },
        { numberInSurah: 2, text: 'مِن شَرِّ مَا خَلَقَ' },
        { numberInSurah: 3, text: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ' },
        { numberInSurah: 4, text: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ' },
        { numberInSurah: 5, text: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ' },
      ],
      114: [
        { numberInSurah: 1, text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ' },
        { numberInSurah: 2, text: 'مَلِكِ النَّاسِ' },
        { numberInSurah: 3, text: 'إِلَٰهِ النَّاسِ' },
        { numberInSurah: 4, text: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ' },
        { numberInSurah: 5, text: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ' },
        { numberInSurah: 6, text: 'مِنَ الْجِنَّةِ وَالنَّاسِ' },
      ],
    };

    const cacheKey = `zahed_mini_mushaf_surah_${selectedSurah}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as Array<{ numberInSurah: number; text: string }>;
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMiniMushafAyahs(parsed);
          setMiniMushafLoading(false);
          return;
        }
      }
    } catch {
      // ignore cache errors
    }

    if (BUILTIN_SURAHS[selectedSurah]) {
      setMiniMushafAyahs(BUILTIN_SURAHS[selectedSurah]);
      setMiniMushafLoading(false);
      return;
    }

    setMiniMushafLoading(true);
    fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah}/quran-uthmani`)
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (cancelled) return;
        const ayahs = Array.isArray(payload?.data?.ayahs)
          ? (payload.data.ayahs as Array<{ numberInSurah?: number; text?: string }>)
              .filter((a) => typeof a.text === 'string' && a.text.trim())
              .map((a, idx) => ({
                numberInSurah: typeof a.numberInSurah === 'number' ? a.numberInSurah : idx + 1,
                text: String(a.text || '').trim(),
              }))
          : [];
        if (ayahs.length > 0) {
          setMiniMushafAyahs(ayahs);
          try {
            localStorage.setItem(cacheKey, JSON.stringify(ayahs));
          } catch {
            // ignore quota errors
          }
        } else {
          setMiniMushafAyahs([]);
        }
      })
      .catch(() => {
        if (!cancelled) setMiniMushafAyahs([]);
      })
      .finally(() => {
        if (!cancelled) setMiniMushafLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [subPanel, selectedSurah]);

  const wakeOrb = useCallback(() => {
    setIsIdleTucked(false);
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = window.setTimeout(() => {
      setIsIdleTucked(true);
    }, 2500);
  }, []);

  useEffect(() => {
    if (expanded || isDragging) {
      setIsIdleTucked(false);
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
      return;
    }
    idleTimerRef.current = window.setTimeout(() => {
      setIsIdleTucked(true);
    }, 2500);
    return () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, [expanded, isDragging]);

  // Auto-collapse the expanded capsule after 3 seconds if no sub-panel is open
  useEffect(() => {
    if (!expanded || subPanel !== 'none') return;
    const timer = window.setTimeout(() => {
      setExpanded(false);
      setIsIdleTucked(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [expanded, subPanel]);

  // Auto-collapse the compact mini radio panel 2 seconds after audio starts ONLY when NOT expanded to fullscreen
  useEffect(() => {
    const anyPlaying = bgIsPlaying || Boolean(worshipState.activeKind);
    if (!expanded || subPanel !== 'audio' || miniRadioExpanded || !anyPlaying) return;
    const timer = window.setTimeout(() => {
      setExpanded(false);
      setSubPanel('none');
      setIsIdleTucked(true);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [expanded, subPanel, miniRadioExpanded, bgIsPlaying, radioTrack, track?.surahNumber, worshipState.activeKind]);

  useEffect(() => {
    setExpanded(false);
    setSubPanel('none');
    setShowSleepRow(false);
  }, [
    route.view,
    route.view === 'encyclopedia' ? route.slug : '',
    route.view === 'encyclopedia' ? route.branchId : '',
  ]);

  const activeMode = useMemo<'quran' | 'radio' | 'adhkar' | null>(() => {
    if (track) return 'quran';
    if (radioTrack) return 'radio';
    if (worshipState.activeKind || worshipState.loadingKind) return 'adhkar';
    return null;
  }, [track, radioTrack, worshipState.activeKind, worshipState.loadingKind]);

  const surahMeta = useMemo(() => {
    const num = track?.surahNumber || selectedSurah;
    return QURAN_SURAHS.find((s) => s.number === num) || QURAN_SURAHS[0];
  }, [track, selectedSurah]);

  const activeTitle = useMemo(() => {
    if (activeMode === 'quran') {
      return isAr ? `سورة ${surahMeta.nameAr}` : `Surah ${surahMeta.nameEn}`;
    }
    if (activeMode === 'radio' && radioTrack) {
      return isAr ? radioTrack.nameAr : radioTrack.nameEn;
    }
    if (activeMode === 'adhkar') {
      return worshipState.title || (isAr ? 'الأذكار اليومية' : 'Daily Adhkar');
    }
    return '';
  }, [activeMode, surahMeta, radioTrack, worshipState.title, isAr]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      try {
        localStorage.setItem(NOTIF_LOG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const playSelectedQuran = useCallback(
    (surahNum: number, recChoice: ReciterChoice) => {
      unlockWorshipBackgroundAudio();
      setSelectedSurah(surahNum);
      setSelectedReciterId(recChoice.id);
      try {
        localStorage.setItem(ORB_SURAH_STORAGE_KEY, String(surahNum));
        localStorage.setItem(ORB_RECITER_STORAGE_KEY, recChoice.id);
      } catch {
        // ignore
      }
      startTrack({
        surahNumber: surahNum,
        reciterNameAr: recChoice.nameAr,
        reciterNameEn: recChoice.nameEn,
        baseServers: recChoice.baseServers,
      });
    },
    [startTrack]
  );

  const getAnchoredXY = useCallback((): { x: number; y: number } => {
    if (typeof window === 'undefined') return { x: 6, y: 520 };
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const orbSize = 52;
    const x = orbPos.side === 'left' ? 6 : Math.max(6, vw - orbSize - 6);
    // Allow dragging all the way from just under header down to bottom edge!
    const y = Math.max(58, Math.min(vh - 60, Math.round(orbPos.yRatio * vh)));
    return { x, y };
  }, [orbPos]);

  // SAFE conditional returns — strictly AFTER all hooks!
  if (!orbPrefs.enabled || orbPrefs.visibilityMode === 'background_only') {
    return null;
  }
  const isInsideQuranMushaf = route.view === 'encyclopedia' && route.slug === 'quran';
  if (isInsideQuranMushaf && !activeMode) {
    return null;
  }

  const isAnyPlaying =
    activeMode === 'adhkar'
      ? Boolean(worshipState.activeKind && !worshipState.isPaused)
      : bgIsPlaying;

  const isAnyLoading =
    activeMode === 'adhkar'
      ? Boolean(worshipState.loadingKind && !worshipState.activeKind)
      : bgIsLoading;

  const handlePlayAdhkarCategory = (cat: 'morning' | 'evening' | 'after_prayer') => {
    unlockWorshipBackgroundAudio();
    void startBackgroundAdhkarPlaylist(cat);
  };

  const handlePlayRadioStation = (stationId: string) => {
    unlockWorshipBackgroundAudio();
    const st = ALL_STATIONS.find((s) => s.id === stationId) || ALL_STATIONS[0];
    try {
      localStorage.setItem(UNIFIED_PREFS_KEY_MAP.radioStationId.webKey, st.id);
    } catch {
      // ignore
    }
    scheduleUnifiedPrefsNativeSync({ radioStationId: st.id }, 350);
    const urls = [st.url, st.backupUrl].filter((u): u is string => Boolean(u));
    startRadioTrack({
      stationId: st.id,
      nameAr: st.names.ar,
      nameEn: st.names.en,
      subtitleAr: 'بث إذاعي مباشر',
      subtitleEn: 'Live Quran Radio',
      streamUrls: urls,
      isLive: true,
    });
  };

  const handleToggleFavoriteStation = (stationId: string) => {
    const current = orbPrefs.favoriteRadioStationIds || [];
    const exists = current.includes(stationId);
    const nextIds = exists
      ? current.filter((id) => id !== stationId)
      : [stationId, ...current].slice(0, 24);
    saveZahidOrbPrefs({ ...orbPrefs, favoriteRadioStationIds: nextIds });
  };

  const playRareConcertFromList = (list: RareConcertTrack[], startIdx: number) => {
    if (list.length === 0) return;
    const safeIdx = ((startIdx % list.length) + list.length) % list.length;
    const target = list[safeIdx];
    unlockWorshipBackgroundAudio();
    const streamUrl = getRareConcertStreamUrl(target);
    startRadioTrack({
      stationId: `rare:${target.id}`,
      nameAr: target.titleAr,
      nameEn: target.titleEn,
      subtitleAr: target.masterAr,
      subtitleEn: target.masterEn,
      streamUrls: [streamUrl],
      isLive: false,
      onTrackEnded: () => playRareConcertFromList(list, safeIdx + 1),
      onNextTrack: () => playRareConcertFromList(list, safeIdx + 1),
      onPrevTrack: () => playRareConcertFromList(list, safeIdx - 1),
    });
  };

  const handlePlayRareConcert = (rareTrack: RareConcertTrack) => {
    const list = filteredRareTracks.length > 0 ? filteredRareTracks : RARE_CONCERT_TRACKS;
    const idx = list.findIndex((t) => t.id === rareTrack.id);
    if (idx >= 0) {
      playRareConcertFromList(list, idx);
    } else {
      playRareConcertFromList([rareTrack, ...list], 0);
    }
  };

  const resolveDhikrAudioUrl = (item: HisnAdhkarItem): string | undefined =>
    item.audioUrls.afasy ||
    item.audioUrls.jibril ||
    item.audioUrls.hisn ||
    item.audioUrls.shaarawy ||
    item.audioUrls.husary ||
    item.audioUrls.minshawi;

  const playAdhkarItemFromList = (list: HisnAdhkarItem[], startIdx: number) => {
    const playable = list.filter((entry) => Boolean(resolveDhikrAudioUrl(entry)));
    if (playable.length === 0) return;
    const safeIdx = ((startIdx % playable.length) + playable.length) % playable.length;
    const target = playable[safeIdx];
    const audioUrl = resolveDhikrAudioUrl(target);
    if (!audioUrl) return;
    unlockWorshipBackgroundAudio();
    startRadioTrack({
      stationId: `dhikr:${target.id}`,
      nameAr: target.title,
      nameEn: target.titleEn,
      subtitleAr: 'الأذكار اليومية (تشغيل متواصل)',
      subtitleEn: 'Daily Adhkar (Continuous)',
      streamUrls: [audioUrl],
      isLive: false,
      onTrackEnded: () => playAdhkarItemFromList(playable, safeIdx + 1),
      onNextTrack: () => playAdhkarItemFromList(playable, safeIdx + 1),
      onPrevTrack: () => playAdhkarItemFromList(playable, safeIdx - 1),
    });
  };

  const handlePlaySingleDhikr = (item: HisnAdhkarItem) => {
    unlockWorshipBackgroundAudio();
    const playable = activeAdhkarItems.filter((entry) => Boolean(resolveDhikrAudioUrl(entry)));
    const idx = playable.findIndex((entry) => entry.id === item.id);
    if (idx >= 0) {
      playAdhkarItemFromList(playable, idx);
    } else if (resolveDhikrAudioUrl(item)) {
      playAdhkarItemFromList([item, ...playable], 0);
    } else if (adhkarListCat === 'morning' || adhkarListCat === 'evening' || adhkarListCat === 'after_prayer') {
      void startBackgroundAdhkarPlaylist(adhkarListCat);
    }
  };

  const handlePrimaryPlayToggle = () => {
    if (activeMode === 'adhkar') {
      togglePauseWorshipAudio();
    } else if (activeMode) {
      togglePlayPause();
    } else {
      playSelectedQuran(selectedSurah, activeReciterChoice);
    }
  };

  const handleStopActiveAudio = () => {
    if (activeMode === 'adhkar') {
      stopAdhanAudio();
    } else {
      stopAndClose();
    }
    setShowSleepRow(false);
  };

  const handleOpenSourceScreen = () => {
    setExpanded(false);
    setSubPanel('none');
    if (activeMode === 'quran') {
      navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
    } else if (activeMode === 'radio') {
      navigate({ view: 'encyclopedia', slug: 'audio' });
    } else if (activeMode === 'adhkar') {
      navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' });
    }
  };

  const handleOrbPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    wakeOrb();
    const current = getAnchoredXY();
    dragStartRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: current.x,
      originY: current.y,
      moved: false,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const checkPointInDismissZone = (clientX: number, clientY: number): boolean => {
    if (typeof window === 'undefined') return false;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight - 68;
    return Math.hypot(clientX - cx, clientY - cy) <= 78;
  };

  const handleOrbPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const info = dragStartRef.current;
    if (!info || info.pointerId !== e.pointerId) return;
    const dx = e.clientX - info.startX;
    const dy = e.clientY - info.startY;
    if (!info.moved && Math.hypot(dx, dy) > 7) {
      info.moved = true;
      setIsDragging(true);
      setExpanded(false);
      setSubPanel('none');
    }
    if (info.moved) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const nextX = Math.max(4, Math.min(vw - 56, info.originX + dx));
      const nextY = Math.max(58, Math.min(vh - 60, info.originY + dy));
      setDragCoords({ x: nextX, y: nextY });

      const over = checkPointInDismissZone(e.clientX, e.clientY);
      if (over !== overDismissRef.current) {
        overDismissRef.current = over;
        setIsOverDismissZone(over);
        if (over && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try {
            navigator.vibrate(18);
          } catch {
            // ignore
          }
        }
      }
    }
  };

  const handleOrbPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const info = dragStartRef.current;
    if (!info || info.pointerId !== e.pointerId) return;
    dragStartRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (info.moved) {
      const droppedOnDismiss = overDismissRef.current || checkPointInDismissZone(e.clientX, e.clientY);
      overDismissRef.current = false;
      setIsOverDismissZone(false);
      setDragCoords(null);
      setIsDragging(false);

      if (droppedOnDismiss) {
        saveZahidOrbPrefs({ ...orbPrefs, enabled: false });
        if (isNativeAndroidApk()) {
          void loadNativeAndroidBridge().then((b) => b?.setNativeFloatingJewel(false));
        }
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const finalX = dragCoords ? dragCoords.x : info.originX;
      const finalY = dragCoords ? dragCoords.y : info.originY;
      const snappedSide: 'left' | 'right' = finalX + 20 < vw / 2 ? 'left' : 'right';
      const clampedRatio = Math.max(0.07, Math.min(0.95, finalY / Math.max(1, vh)));
      const nextPos: OrbPosition = { side: snappedSide, yRatio: clampedRatio };
      setOrbPos(nextPos);
      wakeOrb();
      try {
        localStorage.setItem(ORB_POS_STORAGE_KEY, JSON.stringify(nextPos));
      } catch {
        // ignore
      }
      return;
    }

    overDismissRef.current = false;
    setIsOverDismissZone(false);
    setIsDragging(false);
    setDragCoords(null);
    setExpanded((prev) => {
      const next = !prev;
      if (!next) setSubPanel('none');
      return next;
    });
  };

  const anchored = getAnchoredXY();
  const displayX = dragCoords ? dragCoords.x : anchored.x;
  const displayY = dragCoords ? dragCoords.y : anchored.y;
  // When idle, tuck 75% of the 52px luxury orb into the screen edge & keep its rotating golden crescent rim gleaming (~25% visible)!
  const tuckShiftPx =
    !isDragging && !expanded && isIdleTucked
      ? orbPos.side === 'left'
        ? -38
        : 38
      : 0;
  const orbOpacity = !isDragging && !expanded && isIdleTucked ? 0.30 : 1;

  const progressPct =
    activeMode === 'quran' && duration > 0
      ? Math.min(100, (currentTime / duration) * 100)
      : 0;

  const logoSrc = isAr ? OFFICIAL_LOGO_AR_SRC : OFFICIAL_LOGO_EN_SRC;

  // Active radio station index & vintage FM frequency calculation (88.0 - 108.0 MHz, Cairo = 98.2)
  const activeStationIdx = Math.max(
    0,
    topStations.findIndex((s) => s.id === radioTrack?.stationId)
  );
  const currentStation = topStations[activeStationIdx] || topStations[0];
  const dialRatio =
    topStations.length > 1 ? activeStationIdx / (topStations.length - 1) : 0.5;
  const displayMhz =
    currentStation?.id === 'cairo-quran-official'
      ? '98.2'
      : (88.4 + dialRatio * 19.2).toFixed(1);
  const needlePercent =
    currentStation?.id === 'cairo-quran-official'
      ? 51
      : Math.round(8 + dialRatio * 84);

  const activeRareIdx = radioTrack?.stationId?.startsWith('rare:')
    ? filteredRareTracks.findIndex((t) => `rare:${t.id}` === radioTrack.stationId)
    : -1;

  const handleTuneStationStep = (delta: -1 | 1) => {
    if (audioSourceTab === 'rare' || activeRareIdx >= 0) {
      if (filteredRareTracks.length === 0) return;
      const baseIdx = activeRareIdx >= 0 ? activeRareIdx : 0;
      const nextIdx = (baseIdx + delta + filteredRareTracks.length) % filteredRareTracks.length;
      handlePlayRareConcert(filteredRareTracks[nextIdx]);
      return;
    }
    if (topStations.length === 0) return;
    const nextIdx = (activeStationIdx + delta + topStations.length) % topStations.length;
    handlePlayRadioStation(topStations[nextIdx].id);
  };

  // Position the 6-icon capsule snugly RIGHT beside «جوهرة الزاهد» (exact 8px breathing gap, zero overlap!)
  const viewportH = typeof window !== 'undefined' ? window.innerHeight : 760;
  const capsuleTop = Math.max(62, Math.min(viewportH - 58, displayY + 2));
  const capsuleSideStyle: React.CSSProperties =
    orbPos.side === 'right'
      ? { right: '64px', top: `${capsuleTop}px` }
      : { left: '64px', top: `${capsuleTop}px` };

  // Place expanded sub-card (Mini Vintage Radio / Alerts) right above the capsule (or below if orb is near top)
  const showSubCardBelow = capsuleTop < 320;
  const subCardStyle: React.CSSProperties = showSubCardBelow
    ? { top: `${Math.min(viewportH - 260, capsuleTop + 56)}px` }
    : { bottom: `${Math.max(16, viewportH - capsuleTop + 10)}px` };

  return (
    <>

      {expanded && (
        <div
          aria-hidden="true"
          onClick={() => {
            setExpanded(false);
            setSubPanel('none');
            setShowSleepRow(false);
          }}
          className="fixed inset-0 z-[48] bg-black/15"
        />
      )}

      {/* ====================================================================
          SUB-CARDS: CUTE COMPACT VINTAGE RADIO RECEIVER / ALERTS
          Opens neatly right above (or below) the quick capsule on screen!
         ==================================================================== */}
      {expanded && subPanel !== 'none' && (() => {
        const isFullscreenSubCard =
          (subPanel === 'mushaf' && miniMushafExpanded) ||
          (subPanel === 'audio' && miniRadioExpanded);
        const isCenteredClampedCard = subPanel === 'tasbih';
        return (
        <div
          style={isFullscreenSubCard || isCenteredClampedCard ? undefined : subCardStyle}
          className={
            isFullscreenSubCard
              ? 'fixed inset-0 z-[100] flex items-stretch justify-center bg-black/55 pointer-events-auto'
              : isCenteredClampedCard
                ? 'fixed inset-0 z-50 flex items-center justify-center p-3 pointer-events-none'
                : 'fixed inset-x-3 z-50 flex justify-center pointer-events-none'
          }
        >
          {/* SUB-CARD A: AUTHENTIC VINTAGE WALNUT WOOD RADIO + RARE RECITATIONS + ADHKAR */}
          {subPanel === 'audio' && (
            <div
              role="region"
              aria-label={isAr ? 'راديو الزاهد الخشبي المصغّر' : 'Al-Zahid Vintage Wooden Radio'}
              dir={isAr ? 'rtl' : 'ltr'}
              style={{
                backgroundImage:
                  'repeating-linear-gradient(12deg, rgba(255,214,165,0.06) 0px, rgba(255,214,165,0.06) 2px, transparent 2px, transparent 9px), linear-gradient(160deg, #7e4b28 0%, #5b3117 34%, #42210d 72%, #2c1407 100%)',
              }}
              className={`pointer-events-auto text-[#fdf6e3] shadow-[0_24px_56px_rgba(0,0,0,0.62)] overflow-hidden transition-all duration-200 ${
                miniRadioExpanded
                  ? 'w-full h-full max-w-none rounded-none border-0 flex flex-col'
                  : 'w-full max-w-[332px] rounded-2xl border-[2.5px] border-[#d8b058]'
              }`}
            >
              {/* TOP VINTAGE WOODEN RADIO CABINET (Fixed at top in Fullscreen, Compact in Floating Mode) */}
              <div
                className={`shrink-0 ${
                  miniRadioExpanded
                    ? 'px-3.5 pt-3 pb-2.5 border-b-2 border-[#d8b058]/50 bg-[#2e1508]/65'
                    : 'p-2.5'
                } space-y-2`}
              >
                {/* Cabinet Brass Header Strip */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 border border-[#f5da8b]/60 ${
                        isAnyPlaying
                          ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]'
                          : 'bg-amber-400/70'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className={`${miniRadioExpanded ? 'text-sm' : 'text-[11px]'} font-extrabold text-[#f5da8b] leading-snug break-words`}>
                        {activeMode
                          ? activeTitle
                          : isAr
                            ? currentStation?.names.ar || 'راديو الزاهد التراثي'
                            : currentStation?.names.en || 'Al-Zahid Vintage Radio'}
                      </div>
                      {radioTrack?.subtitleAr && activeMode === 'radio' && (
                        <div className="text-[11px] text-[#FCEBB8] leading-snug break-words">
                          {isAr ? radioTrack.subtitleAr : radioTrack.subtitleEn}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {activeMode !== 'adhkar' && (
                      <button
                        type="button"
                        onClick={() => setShowSleepRow((v) => !v)}
                        title={isAr ? 'مؤقت النوم' : 'Sleep timer'}
                        aria-label={isAr ? 'مؤقت النوم' : 'Sleep timer'}
                        className={`w-7 h-7 rounded-lg inline-flex items-center justify-center cursor-pointer ${
                          sleepTimerMode !== 'off'
                            ? 'bg-[#d8b058] text-[#1c1108]'
                            : 'bg-black/30 hover:bg-black/45 border border-[#d8b058]/40 text-[#f5da8b]'
                        }`}
                      >
                        <Timer className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setExpanded(false);
                        setSubPanel('none');
                        setMiniRadioExpanded(false);
                        if (activeMode && activeMode !== 'radio') {
                          handleOpenSourceScreen();
                        } else {
                          navigate({ view: 'radio' });
                        }
                      }}
                      title={isAr ? 'فتح صفحة الراديو داخل التطبيق' : 'Open Radio in App'}
                      aria-label={isAr ? 'فتح صفحة الراديو داخل التطبيق' : 'Open Radio in App'}
                      className="w-7 h-7 rounded-lg border border-[#d8b058]/60 bg-emerald-700/50 hover:bg-emerald-700/75 text-[#fde68a] inline-flex items-center justify-center cursor-pointer"
                    >
                      <Radio className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMiniRadioExpanded((prev) => !prev)}
                      title={
                        miniRadioExpanded
                          ? isAr
                            ? 'تصغير النافذة'
                            : 'Shrink'
                          : isAr
                            ? 'تكبير بملء الشاشة'
                            : 'Expand Fullscreen'
                      }
                      aria-label={
                        miniRadioExpanded
                          ? isAr
                            ? 'تصغير النافذة'
                            : 'Shrink'
                          : isAr
                            ? 'تكبير بملء الشاشة'
                            : 'Expand Fullscreen'
                      }
                      className="w-7 h-7 rounded-lg bg-[#d8b058] hover:bg-[#e7c572] text-[#1c0e06] inline-flex items-center justify-center cursor-pointer shadow-sm"
                    >
                      {miniRadioExpanded ? (
                        <Minimize2 className="w-3.5 h-3.5" />
                      ) : (
                        <Maximize2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubPanel('none');
                        setMiniRadioExpanded(false);
                      }}
                      title={isAr ? 'إغلاق الراديو العائم' : 'Close Floating Radio'}
                      aria-label={isAr ? 'إغلاق الراديو العائم' : 'Close Floating Radio'}
                      className="w-7 h-7 rounded-lg bg-rose-600/55 hover:bg-rose-600/80 text-rose-50 inline-flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Vintage Wooden Speaker Louvers + Backlit Emerald/Brass FM Tuning Dial */}
                <div
                  dir="ltr"
                  className="relative rounded-xl border-2 border-[#d8b058]/75 bg-gradient-to-b from-[#2b1509] via-[#1f0f06] to-[#160a04] p-2 shadow-[inset_0_2px_12px_rgba(0,0,0,0.75)] space-y-1.5"
                >
                  {/* Decorative Brass Acoustic Grille Louvers */}
                  <div
                    aria-hidden="true"
                    className="h-2.5 w-full rounded-sm opacity-65"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(90deg, rgba(216,176,88,0.45) 0px, rgba(216,176,88,0.45) 2px, rgba(16,8,4,0.85) 2px, rgba(16,8,4,0.85) 6px)',
                    }}
                  />

                  {/* Glowing Backlit Vintage Frequency Scale */}
                  <div className="rounded-lg border border-[#d8b058]/55 bg-gradient-to-b from-[#0b2e23] via-[#0f3f30] to-[#081f18] px-2.5 py-2 shadow-[inset_0_2px_10px_rgba(0,0,0,0.65)]">
                    <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#FCEBB8] tabular-nums">
                      <span>88</span>
                      <span>92</span>
                      <span className="text-[#FFF0C2]">98.2</span>
                      <span>102</span>
                      <span>108</span>
                    </div>

                    <div className="relative h-4 mt-1 flex items-center">
                      <div className="w-full h-[1.5px] bg-[#d8b058]/45" />
                      <div className="absolute inset-x-0 flex justify-between px-0.5 pointer-events-none">
                        {Array.from({ length: 17 }).map((_, i) => (
                          <span
                            key={i}
                            className={`w-[1px] ${
                              i % 4 === 0 ? 'h-2.5 bg-[#f5da8b]/85' : 'h-1.5 bg-[#d8b058]/40'
                            }`}
                          />
                        ))}
                      </div>
                      <span
                        style={{ left: `${needlePercent}%` }}
                        className="absolute top-0 bottom-0 w-[2.5px] -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-300 via-rose-500 to-rose-600 shadow-[0_0_8px_rgba(244,63,94,0.95)] transition-[left] duration-300 ease-out"
                      />
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold text-[#FFF0C2] tabular-nums">
                        {activeMode === 'quran'
                          ? `${formatAudioClock(currentTime)} / ${formatAudioClock(duration)}`
                          : activeRareIdx >= 0
                            ? 'RARE ARCHIVE'
                            : activeMode === 'adhkar'
                              ? 'ADHKAR'
                              : `FM ${displayMhz} MHz`}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (activeMode === 'quran') {
                              playPrevSurah();
                            } else if (activeMode === 'adhkar') {
                              skipWorshipAudioPrev();
                            } else {
                              handleTuneStationStep(-1);
                            }
                          }}
                          aria-label={isAr ? 'الموجة السابقة' : 'Previous'}
                          className="w-7 h-7 rounded-full border border-[#d8b058]/80 bg-[#2b1509] hover:bg-[#3f200e] text-[#f5da8b] inline-flex items-center justify-center cursor-pointer active:scale-90"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (activeMode) {
                              handlePrimaryPlayToggle();
                            } else if (audioSourceTab === 'radio' && currentStation) {
                              handlePlayRadioStation(currentStation.id);
                            } else if (audioSourceTab === 'rare' && filteredRareTracks[0]) {
                              handlePlayRareConcert(filteredRareTracks[0]);
                            } else {
                              handlePlayAdhkarCategory('morning');
                            }
                          }}
                          aria-label={isAnyPlaying ? 'Pause' : 'Play'}
                          className="w-8 h-8 rounded-full bg-gradient-to-b from-[#f5da8b] to-[#c59624] text-[#1b1006] shadow-[0_2px_10px_rgba(216,176,88,0.5)] inline-flex items-center justify-center cursor-pointer active:scale-90"
                        >
                          {isAnyLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : isAnyPlaying ? (
                            <Pause className="w-4 h-4 fill-current" />
                          ) : (
                            <Play className="w-4 h-4 fill-current" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (activeMode === 'quran') {
                              playNextSurah();
                            } else if (activeMode === 'adhkar') {
                              skipWorshipAudioNext();
                            } else {
                              handleTuneStationStep(1);
                            }
                          }}
                          aria-label={isAr ? 'الموجة التالية' : 'Next'}
                          className="w-7 h-7 rounded-full border border-[#d8b058]/80 bg-[#2b1509] hover:bg-[#3f200e] text-[#f5da8b] inline-flex items-center justify-center cursor-pointer active:scale-90"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {((activeMode === 'quran' ||
                      (activeMode === 'radio' && radioTrack && !radioTrack.isLive)) &&
                      duration > 0) && (
                      <div className="mt-1.5 space-y-0.5" dir="ltr">
                        <input
                          type="range"
                          min={0}
                          max={duration || 100}
                          step={0.5}
                          value={Math.min(currentTime, duration || 100)}
                          onChange={(e) => seekTo(Number(e.target.value))}
                          aria-label={isAr ? 'شريط التقديم الصوتي' : 'Audio Seek Bar'}
                          className="w-full h-1.5 rounded-full accent-[#d8b058] cursor-pointer bg-white/20"
                          style={{
                            background: `linear-gradient(to right, #d8b058 ${progressPct}%, rgba(255,255,255,0.22) ${progressPct}%)`,
                          }}
                        />
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#FFF0C2] tabular-nums">
                          <span>
                            {`${String(Math.floor(currentTime / 60)).padStart(2, '0')}:${String(
                              Math.floor(currentTime % 60)
                            ).padStart(2, '0')}`}
                          </span>
                          <span>
                            {`${String(Math.floor(duration / 60)).padStart(2, '0')}:${String(
                              Math.floor(duration % 60)
                            ).padStart(2, '0')}`}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {errorMsg && activeMode !== 'adhkar' && (
                  <p className="text-[11px] text-[#FFF0C2] px-1">{errorMsg}</p>
                )}

                {showSleepRow && activeMode !== 'adhkar' && (
                  <div className="grid grid-cols-4 gap-1">
                    {SLEEP_OPTIONS.map((opt) => (
                      <button
                        key={opt.mode}
                        type="button"
                        onClick={() => {
                          setSleepTimer(opt.mode);
                          setShowSleepRow(false);
                        }}
                        className={`min-h-[26px] rounded-lg text-[11px] font-bold cursor-pointer ${
                          sleepTimerMode === opt.mode
                            ? 'bg-[#d8b058] text-[#1a1006]'
                            : 'bg-black/30 text-[#FFF0C2]'
                        }`}
                      >
                        {isAr ? opt.ar : opt.en}
                      </button>
                    ))}
                  </div>
                )}

                {/* 3-MODE BRASS TAB STRIP: الراديو | تلاوات نادرة | الأذكار */}
                <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() => setAudioSourceTab('radio')}
                    className={`min-h-[32px] rounded-lg text-[11px] font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      audioSourceTab === 'radio'
                        ? 'bg-[#d8b058] text-[#1a0d05] shadow'
                        : 'bg-black/30 border border-[#d8b058]/25 text-amber-100/85 hover:bg-black/45'
                    }`}
                  >
                    <Radio className="w-3.5 h-3.5 shrink-0" />
                    <span className="leading-snug break-words">{isAr ? 'الراديو' : 'Radio'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudioSourceTab('rare')}
                    className={`min-h-[32px] rounded-lg text-[11px] font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      audioSourceTab === 'rare'
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-black/30 border border-[#d8b058]/25 text-amber-100/85 hover:bg-black/45'
                    }`}
                  >
                    <Disc3 className="w-3.5 h-3.5 shrink-0" />
                    <span className="leading-snug break-words">{isAr ? 'تلاوات نادرة' : 'Rare Recitations'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudioSourceTab('adhkar')}
                    className={`min-h-[32px] rounded-lg text-[11px] font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      audioSourceTab === 'adhkar'
                        ? 'bg-teal-600 text-white shadow'
                        : 'bg-black/30 border border-[#d8b058]/25 text-amber-100/85 hover:bg-black/45'
                    }`}
                  >
                    <MoonStar className="w-3.5 h-3.5 shrink-0" />
                    <span className="leading-snug break-words">{isAr ? 'الأذكار' : 'Adhkar'}</span>
                  </button>
                </div>
              </div>

              {/* BOTTOM SCROLLABLE CONTENT AREA — Fills 100% of remaining space in Fullscreen (ZERO blank space!) */}
              <div
                className={`zahed-scroll-contain ${
                  miniRadioExpanded
                    ? 'flex-1 min-h-0 overflow-y-auto px-3.5 py-3 bg-[#1d0f07]/85'
                    : 'px-2.5 pb-2.5 max-h-[146px] overflow-y-auto'
                }`}
              >
                {/* TAB 1: RADIO STATIONS (User Favorites First + Interactive Star Toggle + All Stations when Expanded) */}
                {audioSourceTab === 'radio' && (
                  <div className={`grid ${miniRadioExpanded ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2' : 'grid-cols-2 gap-1.5'}`}>
                    {(miniRadioExpanded ? orderedStations : topStations).map((st) => {
                      const selected = radioTrack?.stationId === st.id;
                      const isFav = favoriteRadioIdSet.has(st.id);
                      return (
                        <div
                          key={st.id}
                          className={`${miniRadioExpanded ? 'min-h-[44px] px-2.5 py-1.5 text-xs' : 'min-h-[36px] px-2 text-[11px]'} rounded-xl border font-bold flex items-center justify-between gap-1 transition-colors ${
                            selected
                              ? 'border-[#f5da8b] bg-[#0e3f32] text-[#fde68a] shadow-sm'
                              : 'border-[#d8b058]/25 bg-black/30 hover:border-[#d8b058]/70 text-amber-50/95'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handlePlayRadioStation(st.id)}
                            className="flex-1 min-w-0 text-start flex items-center gap-1.5 cursor-pointer py-1"
                          >
                            <span className="leading-snug break-words">{isAr ? st.names.ar : st.names.en}</span>
                            {selected && isAnyPlaying && (
                              <Volume2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleFavoriteStation(st.id);
                            }}
                            title={
                              isFav
                                ? isAr
                                  ? 'إزالة من المفضلة'
                                  : 'Remove from favorites'
                                : isAr
                                  ? 'إضافة إلى المفضلة'
                                  : 'Add to favorites'
                            }
                            aria-label={
                              isFav
                                ? isAr
                                  ? 'إزالة من المفضلة'
                                  : 'Remove from favorites'
                                : isAr
                                  ? 'إضافة إلى المفضلة'
                                  : 'Add to favorites'
                            }
                            aria-pressed={isFav}
                            className="w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 hover:bg-white/10 cursor-pointer"
                          >
                            <Star
                              className={`w-3.5 h-3.5 transition-colors ${
                                isFav ? 'text-[#f5da8b] fill-[#f5da8b]' : 'text-[#e7cda0]/65'
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* TAB 2: RARE RECITATIONS (Golden-Age Master Reciters + Live Archive.org Tracks) */}
                {audioSourceTab === 'rare' && (
                  <div className="space-y-2">
                    {/* Master Reciter Filter Chips */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      <button
                        type="button"
                        onClick={() => setRareMasterFilter('all')}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold whitespace-nowrap cursor-pointer shrink-0 ${
                          rareMasterFilter === 'all'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-black/35 border border-[#d8b058]/25 text-amber-100/85 hover:border-[#d8b058]/60'
                        }`}
                      >
                        {isAr ? 'جميع الأعلام' : 'All Masters'}
                      </button>
                      {RARE_MASTER_PROFILES.slice(0, 14).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setRareMasterFilter(m.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer shrink-0 ${
                            rareMasterFilter === m.id
                              ? 'bg-emerald-600 text-white'
                              : 'bg-black/35 border border-[#d8b058]/25 text-amber-100/85 hover:border-[#d8b058]/60'
                          }`}
                        >
                          {isAr ? m.ar.replace(/^الشيخ\s+/, '') : m.en.replace(/^Sheikh\s+/, '')}
                        </button>
                      ))}
                    </div>

                    {/* Rare Recitations Track List */}
                    <div className={`grid ${miniRadioExpanded ? 'grid-cols-1 sm:grid-cols-2 gap-2' : 'grid-cols-1 gap-1.5'}`}>
                      {(miniRadioExpanded ? filteredRareTracks : filteredRareTracks.slice(0, 8)).map((rt) => {
                        const selected = radioTrack?.stationId === `rare:${rt.id}`;
                        return (
                          <button
                            key={rt.id}
                            type="button"
                            onClick={() => handlePlayRareConcert(rt)}
                            className={`w-full rounded-xl border px-3 py-2 text-start flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                              selected
                                ? 'border-[#f5da8b] bg-[#0e3f32] text-[#fde68a]'
                                : 'border-[#d8b058]/25 bg-black/30 hover:border-[#d8b058]/65 text-amber-50'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="text-[11px] font-extrabold leading-snug break-words">
                                {isAr ? rt.titleAr : rt.titleEn}
                              </div>
                              <div className="text-[11px] text-[#f0dab4] leading-snug break-words">
                                {isAr ? `${rt.masterAr} · ${rt.duration}` : `${rt.masterEn} · ${rt.duration}`}
                              </div>
                            </div>
                            <span className="w-7 h-7 rounded-full bg-[#d8b058]/20 border border-[#d8b058]/50 text-[#f5da8b] inline-flex items-center justify-center shrink-0">
                              {selected && isAnyPlaying ? (
                                <Pause className="w-3.5 h-3.5 fill-current" />
                              ) : (
                                <Play className="w-3.5 h-3.5 fill-current" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* TAB 3: ADHKAR (Category Strip + Full Scrollable Adhkar Cards + Interactive Decrementing Counter) */}
                {audioSourceTab === 'adhkar' && (
                  <div className="space-y-2">
                    <div className="grid grid-cols-4 gap-1">
                      {(
                        [
                          { id: 'morning' as const, ar: 'الصباح', en: 'Morning' },
                          { id: 'evening' as const, ar: 'المساء', en: 'Evening' },
                          { id: 'after_prayer' as const, ar: 'بعد الصلاة', en: 'Prayer' },
                          { id: 'sleep' as const, ar: 'النوم', en: 'Sleep' },
                        ] as const
                      ).map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setAdhkarListCat(cat.id);
                          }}
                          className={`min-h-[32px] px-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer transition-colors ${
                            adhkarListCat === cat.id
                              ? 'bg-teal-600 text-white'
                              : 'bg-black/35 border border-[#d8b058]/25 text-amber-100/90 hover:border-[#d8b058]'
                          }`}
                        >
                          {isAr ? cat.ar : cat.en}
                        </button>
                      ))}
                    </div>

                    {adhkarListCat !== 'sleep' && (
                      <button
                        type="button"
                        onClick={() => handlePlayAdhkarCategory(adhkarListCat)}
                        className="w-full min-h-[34px] px-3 rounded-xl bg-teal-600/85 hover:bg-teal-600 text-white text-[11px] font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>
                          {isAr
                            ? `تشغيل قائمة ${adhkarListCat === 'morning' ? 'أذكار الصباح' : adhkarListCat === 'evening' ? 'أذكار المساء' : 'أذكار بعد الصلاة'} صوتياً`
                            : 'Play Full Audio Playlist'}
                        </span>
                      </button>
                    )}

                    {/* Full Scrollable Adhkar Cards with Interactive Decrementing Counter */}
                    <div className="space-y-2">
                      {activeAdhkarItems.map((item) => {
                        const selected = radioTrack?.stationId === `dhikr:${item.id}`;
                        const remaining =
                          typeof adhkarRemaining[item.id] === 'number'
                            ? adhkarRemaining[item.id]
                            : item.repeatCount;
                        const isDone = remaining <= 0;
                        return (
                          <div
                            key={item.id}
                            className={`rounded-xl border p-2.5 space-y-1.5 transition-colors ${
                              isDone
                                ? 'border-emerald-400/70 bg-emerald-950/60'
                                : selected
                                  ? 'border-[#f5da8b] bg-[#0e3f32]/90'
                                  : 'border-[#d8b058]/25 bg-black/30'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-extrabold text-[#f5da8b] leading-snug break-words min-w-0">
                                {isAr ? item.title : item.titleEn}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    unlockAudioContext();
                                    playMisbahaBeadClack(1, 'wood');
                                    try {
                                      navigator.vibrate?.(12);
                                    } catch {
                                      // ignore
                                    }
                                    setAdhkarRemaining((prev) => {
                                      const cur =
                                        typeof prev[item.id] === 'number'
                                          ? prev[item.id]
                                          : item.repeatCount;
                                      return {
                                        ...prev,
                                        [item.id]: cur > 0 ? cur - 1 : item.repeatCount,
                                      };
                                    });
                                  }}
                                  title={
                                    isDone
                                      ? isAr
                                        ? 'اضغط لإعادة العدّ'
                                        : 'Tap to reset count'
                                      : isAr
                                        ? 'اضغط للعدّ التنازلي'
                                        : 'Tap to count down'
                                  }
                                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums inline-flex items-center gap-1 cursor-pointer transition-colors ${
                                    isDone
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-[#d8b058]/25 hover:bg-[#d8b058]/40 text-[#FFF4CC]'
                                  }`}
                                >
                                  {isDone ? (
                                    <>
                                      <Check className="w-3 h-3" />
                                      <span>{isAr ? 'تم' : 'Done'}</span>
                                    </>
                                  ) : (
                                    <span>
                                      {isAr
                                        ? `${formatDigits(String(remaining), true)}×`
                                        : `${remaining}x`}
                                    </span>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handlePlaySingleDhikr(item)}
                                  aria-label={isAr ? 'استماع للذكر' : 'Play Dhikr'}
                                  className="w-6 h-6 rounded-full bg-teal-600 hover:bg-teal-500 text-white inline-flex items-center justify-center cursor-pointer"
                                >
                                  <Play className="w-3 h-3 fill-current" />
                                </button>
                              </div>
                            </div>
                            <p
                              className={`text-xs leading-relaxed font-medium ${
                                isDone ? 'text-emerald-100/80' : 'text-[#faf3e3]'
                              }`}
                              style={{ fontFamily: 'var(--font-quran, "Amiri", serif)' }}
                            >
                              {item.arabicText}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SUB-CARD B: PRAYER TIMES COUNTDOWN + NOTIFICATIONS & DAILY FAITH */}
          {subPanel === 'alerts' && (
            <div
              role="region"
              aria-label={isAr ? 'مواقيت الصلاة والإشعارات' : 'Prayer Times & Alerts'}
              className="pointer-events-auto w-full max-w-[330px] rounded-2xl border border-[var(--zahed-gold)]/55 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_18px_40px_rgba(0,0,0,0.3)] p-3 space-y-2.5"
            >
              {/* Live Next Prayer + 5 Daily Prayer Times Strip */}
              {alertsPrayerCtx && (
                <div className="rounded-xl border border-[var(--zahed-gold)]/40 bg-[var(--zahed-petrol)] text-[#faf6ee] p-2.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#FCEBB8] leading-snug break-words">
                        {isAr
                          ? `الصلاة القادمة: ${alertsPrayerCtx.nextNameAr} · ${alertsPrayerCtx.cityLabel}`
                          : `Next: ${alertsPrayerCtx.nextNameEn} · ${alertsPrayerCtx.cityLabel}`}
                      </div>
                    </div>
                    <span
                      dir="ltr"
                      className="px-2 py-0.5 rounded-md bg-[#071f1a] border border-[#d8b058]/50 text-[#FFF4CC] text-[11px] font-mono font-extrabold tabular-nums shrink-0"
                    >
                      {formatDigits(alertsPrayerCtx.countdown, isAr)}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1 text-center">
                    {alertsPrayerCtx.prayers.map((p) => (
                      <div
                        key={p.key}
                        className={`rounded-lg py-1 px-0.5 border ${
                          p.isNext
                            ? 'bg-[#d8b058] text-[#140e05] border-[#FFF4CC]'
                            : 'bg-black/25 text-[#faf6ee] border-white/10'
                        }`}
                      >
                        <div className="text-[11px] font-extrabold leading-tight break-words">
                          {isAr ? p.nameAr : p.nameEn}
                        </div>
                        <div className="text-[11px] font-mono font-bold tabular-nums leading-tight">
                          {p.timeStr}
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setExpanded(false);
                      setSubPanel('none');
                      navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' });
                    }}
                    className="w-full min-h-[30px] rounded-lg bg-white/12 hover:bg-white/20 text-[#FFF4CC] text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{isAr ? 'مواقيت الصلاة وإعدادات الأذان' : 'Full Prayer Times & Adhan'}</span>
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setExpanded(false);
                    setSubPanel('none');
                    (window as unknown as { __zahedPendingDailyFaithOpen?: boolean }).__zahedPendingDailyFaithOpen = true;
                    window.dispatchEvent(new Event('zahed:open-daily-faith'));
                  }}
                  className="flex-1 min-h-[36px] px-2.5 rounded-xl bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CalendarHeart className="w-3.5 h-3.5" />
                  <span>{isAr ? 'بطاقة يومك الإيماني' : 'Daily Faith Card'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExpanded(false);
                    setSubPanel('none');
                    (window as unknown as { __zahedPendingPermissionsOpen?: boolean }).__zahedPendingPermissionsOpen = true;
                    window.dispatchEvent(new CustomEvent('zahed:open-permissions-setup'));
                  }}
                  title={isAr ? 'الإعدادات والأذونات' : 'Settings & Permissions'}
                  aria-label={isAr ? 'الإعدادات والأذونات' : 'Settings & Permissions'}
                  className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] inline-flex items-center justify-center cursor-pointer shrink-0"
                >
                  <Settings className="w-4 h-4 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
                </button>
              </div>

              {notifications.length === 0 ? (
                <p className="text-[11px] text-[var(--text-secondary)] text-center py-2">
                  {isAr ? 'لا توجد تنبيهات مسجّلة حالياً' : 'No recent alerts yet'}
                </p>
              ) : (
                <div className="divide-y divide-[var(--border-hairline)] max-h-[150px] overflow-y-auto zahed-scroll-contain rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50">
                  {notifications.slice(0, 6).map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="p-2 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold leading-snug break-words">{item.title}</div>
                        <div className="text-[11px] text-[var(--text-secondary)] leading-snug break-words">
                          {item.body}
                        </div>
                      </div>
                      {item.prayerKey && (
                        <button
                          type="button"
                          onClick={() => {
                            unlockWorshipBackgroundAudio();
                            const prefs = loadWorshipPrefs();
                            if (item.prayerKey === 'fajr') {
                              void playFajrAdhanVoice(prefs.fajrAdhanVoiceId, {
                                chainPostDua: prefs.postAdhanDuaAuto,
                              });
                            } else {
                              void playAdhanVoice(prefs.adhanVoiceId, {
                                chainPostDua: prefs.postAdhanDuaAuto,
                              });
                            }
                          }}
                          aria-label={isAr ? 'تشغيل الأذان' : 'Play Adhan'}
                          className="w-7 h-7 rounded-lg bg-emerald-700 text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SUB-CARD C: UNIFIED QUICK SHORTCUTS MENU (Merged from Native Jewel + Home + Daily Faith) */}
          {subPanel === 'menu' && (
            <div
              role="region"
              aria-label={isAr ? 'قائمة جوهرة الزاهد السريعة' : 'Al-Zahid Quick Menu'}
              className="pointer-events-auto w-full max-w-[292px] max-h-[calc(100dvh-24px)] flex flex-col overflow-hidden rounded-2xl border border-[#d4af37]/75 bg-[linear-gradient(160deg,#0f3b32_0%,#092622_65%,#061816_100%)] text-[#faf6ee] shadow-[0_20px_48px_rgba(0,0,0,0.5)]"
            >
              <div className="shrink-0 flex items-center justify-between gap-2 px-3.5 pt-3 pb-2 border-b border-white/10">
                <span className="text-xs font-extrabold text-[#f2d68a]">
                  {isAr ? 'جوهرة الزاهد — اختصارات سريعة' : 'Al-Zahid Quick Shortcuts'}
                </span>
                <button
                  type="button"
                  onClick={() => setSubPanel('none')}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="w-6 h-6 rounded-md hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto zahed-scroll-contain p-3 pt-2 space-y-1.5">

              {[
                {
                  icon: <Home className="w-4 h-4 text-[#f2d68a]" />,
                  labelAr: 'فتح موسوعة الزاهد (الرئيسية)',
                  labelEn: 'Al-Zahid Home',
                  action: () => navigate({ view: 'home' }),
                },
                {
                  icon: <BookOpen className="w-4 h-4 text-emerald-300" />,
                  labelAr: 'المصحف الشريف',
                  labelEn: 'Holy Quran Mushaf',
                  action: () => navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' }),
                },
                {
                  icon: <MoonStar className="w-4 h-4 text-teal-300" />,
                  labelAr: 'الأذكار اليومية',
                  labelEn: 'Daily Adhkar',
                  action: () =>
                    navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' }),
                },
                {
                  icon: <TriColorHeartBadge className="w-4 h-4" />,
                  labelAr: 'السبحة وتطهير القلب',
                  labelEn: 'Tasbih & Heart Purification',
                  action: () =>
                    navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' }),
                },
                {
                  icon: <Clock className="w-4 h-4 text-amber-300" />,
                  labelAr: 'مواقيت الصلاة والأذان',
                  labelEn: 'Prayer Times & Adhan',
                  action: () =>
                    navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' }),
                },
                {
                  icon: <Radio className="w-4 h-4 text-emerald-300" />,
                  labelAr: 'إذاعة القرآن والتلاوة',
                  labelEn: 'Quran Radio & Recitations',
                  action: () => navigate({ view: 'radio' }),
                },
                {
                  icon: <CalendarHeart className="w-4 h-4 text-rose-300" />,
                  labelAr: 'يومك الإيماني والورد اليومي',
                  labelEn: 'Your Daily Faith Card',
                  action: () => openDailyFaithModal(),
                },
                {
                  icon: <Trophy className="w-4 h-4 text-[#f2d68a]" />,
                  labelAr: 'تحدي المليون',
                  labelEn: 'Million Dhikr Challenge',
                  action: () => window.dispatchEvent(new Event('zahed:open-dhikr-challenge')),
                },
                {
                  icon: <Settings className="w-4 h-4 text-sky-300" />,
                  labelAr: 'إعدادات الأذان وأذونات الجوهرة',
                  labelEn: 'Adhan & Jewel Settings',
                  action: () => window.dispatchEvent(new Event('zahed:open-worship-onboarding')),
                },
              ].map((item) => (
                <button
                  key={item.labelEn}
                  type="button"
                  onClick={() => {
                    setExpanded(false);
                    setSubPanel('none');
                    item.action();
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-white/8 hover:bg-white/15 text-xs font-bold text-start flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <span className="shrink-0">{item.icon}</span>
                  <span className="min-w-0 leading-snug break-words">{isAr ? item.labelAr : item.labelEn}</span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setExpanded(false);
                  setSubPanel('none');
                  saveZahidOrbPrefs({ ...orbPrefs, enabled: false });
                }}
                className="w-full px-3 py-2 rounded-xl text-xs font-bold text-rose-300 hover:bg-rose-500/15 text-start flex items-center gap-2.5 transition-colors cursor-pointer"
              >
                <EyeOff className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'إخفاء الجوهرة مؤقتاً' : 'Temporarily Hide Jewel'}</span>
              </button>
              </div>
            </div>
          )}

          {/* SUB-CARD D: FLOATING MINI TASBIH OVERLAY (HEART MODE + BEADS MODE — CLAMPED INSIDE VIEWPORT!) */}
          {subPanel === 'tasbih' && (() => {
            const safeDhikrIdx =
              miniTasbih.dhikrIdx >= 0 && miniTasbih.dhikrIdx < allMiniPhrases.length
                ? miniTasbih.dhikrIdx
                : 0;
            const activeTarget = getAnyMiniTarget(miniTasbih.targetsMask, safeDhikrIdx);
            const activePhrase = allMiniPhrases[safeDhikrIdx] || allMiniPhrases[0];
            const isSalawatActive = isSalawatPhraseText(activePhrase.ar);
            const isIstighfarActive = !isSalawatActive && isIstighfarPhraseText(activePhrase.ar);
            const activeCustomSalawatOverrideId =
              activePhrase.isCustom && activePhrase.customItem?.id
                ? customSalawatOverrideById[activePhrase.customItem.id]
                : undefined;
            const useSalawatFormulaForDisplay =
              isSalawatActive &&
              (!activePhrase.isCustom || Boolean(activeCustomSalawatOverrideId));
            const effectiveSalawatId = activeCustomSalawatOverrideId || salawatFormulaId;
            const selectedSalawatObj =
              SALAWAT_FORMULAS.find((f) => f.id === effectiveSalawatId) || SALAWAT_FORMULAS[0];
            const selectedIstighfarObj =
              ISTIGHFAR_FORMULAS.find((f) => f.id === istighfarFormulaId) || ISTIGHFAR_FORMULAS[0];
            const displayedDhikrText = useSalawatFormulaForDisplay
              ? isAr
                ? selectedSalawatObj.textAr
                : selectedSalawatObj.shortLabelEn
              : isIstighfarActive
                ? isAr
                  ? selectedIstighfarObj.textAr
                  : selectedIstighfarObj.transliteration
                : isAr
                  ? activePhrase.ar
                  : activePhrase.en;

            const matchingChallenge = dhikrChallenges.find((ch) => {
              if (!ch.active) return false;
              if (isSalawatActive && ch.category === 'salawat') return true;
              if (isIstighfarActive && ch.category === 'istighfar') return true;
              if (ch.category === 'custom' && ch.phraseMatchAr) {
                const a = normalizeArabicForMatch(activePhrase.ar);
                const b = normalizeArabicForMatch(ch.phraseMatchAr);
                return Boolean(a && b && (a === b || a.includes(b) || b.includes(a)));
              }
              return false;
            });

            const enabledCount = allMiniPhrases.reduce(
              (acc, item, i) =>
                acc +
                (item.isCustom
                  ? item.customItem?.enabled
                    ? 1
                    : 0
                  : (miniTasbih.enabledMask & (1 << i)) !== 0
                    ? 1
                    : 0),
              0
            );
            const allEnabled = miniTasbih.enabledMask === DEFAULT_TASBIH_ENABLED_MASK;
            const filledBeads =
              miniTasbih.count <= 0
                ? 0
                : miniTasbih.count >= activeTarget
                  ? 33
                  : ((miniTasbih.count - 1) % 33) + 1;

            const activeMiniChallenge =
              dhikrChallenges.find((c) => c.id === miniChallengeId) || dhikrChallenges[0] || null;
            const isChallengeTab = miniTasbihTab === 'challenge' && Boolean(activeMiniChallenge);
            const activeChallengeIdx = activeMiniChallenge
              ? Math.max(
                  0,
                  dhikrChallenges.findIndex((c) => c.id === activeMiniChallenge.id)
                )
              : 0;
            const stepMiniChallenge = (step: 1 | -1) => {
              if (dhikrChallenges.length === 0) return;
              const nextIdx =
                (activeChallengeIdx + step + dhikrChallenges.length) % dhikrChallenges.length;
              const nextId = dhikrChallenges[nextIdx].id;
              setMiniChallengeId(nextId);
              setFormulaDrawerOpen(false);
              try {
                localStorage.setItem('zahed_mini_challenge_id_v1', nextId);
                navigator.vibrate?.(12);
              } catch {
                // ignore
              }
            };

            const effectiveIsSalawat = isChallengeTab
              ? activeMiniChallenge!.category === 'salawat'
              : isSalawatActive;
            const effectiveIsIstighfar = isChallengeTab
              ? activeMiniChallenge!.category === 'istighfar'
              : isIstighfarActive;
            const effectiveDisplayedDhikrText = isChallengeTab
              ? activeMiniChallenge!.category === 'salawat'
                ? isAr
                  ? selectedSalawatObj.textAr
                  : selectedSalawatObj.shortLabelEn
                : activeMiniChallenge!.category === 'istighfar'
                  ? isAr
                    ? selectedIstighfarObj.textAr
                    : selectedIstighfarObj.transliteration
                  : isAr
                    ? activeMiniChallenge!.phraseMatchAr || activeMiniChallenge!.titleAr
                    : activeMiniChallenge!.titleEn
              : displayedDhikrText;

            const effectiveCount = isChallengeTab ? activeMiniChallenge!.count : miniTasbih.count;
            const effectiveTarget = isChallengeTab ? activeMiniChallenge!.target : activeTarget;
            const challengeStarRemainder = 1000 - (effectiveCount % 1000);
            const effectiveProgressPct = isChallengeTab
              ? effectiveCount >= effectiveTarget
                ? 100
                : Math.min(100, Math.round(((effectiveCount % 1000) / 1000) * 100))
              : Math.min(100, Math.round((miniTasbih.count / activeTarget) * 100));
            const effectiveFilledBeads = isChallengeTab
              ? effectiveCount <= 0
                ? 0
                : ((effectiveCount - 1) % 33) + 1
              : filledBeads;

            const setTabSafe = (nextTab: 'wird' | 'challenge') => {
              setMiniTasbihTab(nextTab);
              setDhikrPickerOpen(false);
              setFormulaDrawerOpen(false);
              try {
                localStorage.setItem('zahed_mini_tasbih_tab_v1', nextTab);
              } catch {
                // ignore
              }
            };

            return (
              <div
                role="region"
                aria-label={isAr ? 'عداد الزاهد' : 'Al-Zahid Counter'}
                className="pointer-events-auto relative w-full max-w-[326px] max-h-[calc(100dvh-24px)] flex flex-col overflow-hidden rounded-2xl border-2 border-[#d4af37]/80 bg-[linear-gradient(160deg,#0f3b32_0%,#082722_65%,#061816_100%)] text-[#faf6ee] shadow-[0_20px_48px_rgba(0,0,0,0.5)]"
              >
                <div className="shrink-0 flex items-center justify-between gap-2 px-3 pt-3 pb-2 border-b border-[#d4af37]/25">
                  <span className="text-xs font-extrabold text-[#f2d68a]">
                    {isAr ? 'عداد الزاهد' : 'Al-Zahid Counter'}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setDhikrPickerOpen(false);
                        setFormulaDrawerOpen(false);
                        setExpanded(false);
                        setSubPanel('none');
                        navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
                      }}
                      title={isAr ? 'فتح صفحة السبحة الكاملة' : 'Open full Tasbih page'}
                      aria-label={isAr ? 'فتح صفحة السبحة الكاملة' : 'Open full Tasbih page'}
                      className="w-6 h-6 rounded-md bg-white/10 hover:bg-white/20 text-[#f2d68a] inline-flex items-center justify-center cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDhikrPickerOpen(false);
                        setFormulaDrawerOpen(false);
                        setSubPanel('none');
                      }}
                      aria-label={isAr ? 'إغلاق' : 'Close'}
                      className="w-6 h-6 rounded-md bg-rose-500/25 hover:bg-rose-500/40 text-rose-100 inline-flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-3 pt-2.5 space-y-2.5">
                {/* Wird | Challenge Switcher (matches full Tasbih page & native Android) */}
                <div className="grid grid-cols-2 gap-1 rounded-xl bg-black/30 p-0.5 border border-[#d4af37]/30">
                  <button
                    type="button"
                    onClick={() => setTabSafe('wird')}
                    className={`py-1 px-2 rounded-lg text-[11px] font-extrabold transition-colors cursor-pointer ${
                      !isChallengeTab
                        ? 'bg-[#d4af37] text-[#071e22] shadow-sm'
                        : 'text-[#fde68a] hover:bg-white/10'
                    }`}
                  >
                    {isAr ? 'ورد' : 'Wird'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTabSafe('challenge')}
                    className={`py-1 px-2 rounded-lg text-[11px] font-extrabold transition-colors cursor-pointer ${
                      isChallengeTab
                        ? 'bg-[#d4af37] text-[#071e22] shadow-sm'
                        : 'text-[#fde68a] hover:bg-white/10'
                    }`}
                  >
                    {isAr ? 'تحدي' : 'Challenge'}
                  </button>
                </div>

                {/* Mode Switcher: Heart Mode vs Beads Mode (Wird mode only) */}
                {!isChallengeTab && (
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateMiniTasbih((p) => ({ ...p, mode: 'heart' }))}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer ${
                        miniTasbih.mode === 'heart'
                          ? 'bg-[#d4af37] text-[#071e22] shadow'
                          : 'bg-white/10 text-[#fde68a] hover:bg-white/15'
                      }`}
                    >
                      {isAr ? '♥ القلب' : '♥ Heart'}
                    </button>
                    <button
                      type="button"
                      onClick={() => updateMiniTasbih((p) => ({ ...p, mode: 'beads' }))}
                      className={`py-1.5 px-2 rounded-xl text-[11px] font-extrabold transition-colors cursor-pointer ${
                        miniTasbih.mode === 'beads'
                          ? 'bg-emerald-600 text-white shadow'
                          : 'bg-white/10 text-[#fde68a] hover:bg-white/15'
                      }`}
                    >
                      {isAr ? '◉ السبحة' : '◉ Beads'}
                    </button>
                  </div>
                )}

                {/* Inline Clamped Multi-Select & Custom Tasbih Picker (Wird mode only) */}
                <div className="space-y-1.5">
                  {!isChallengeTab && dhikrPickerOpen && (
                    <div
                      role="dialog"
                      aria-label={isAr ? 'اختيار التسابيح' : 'Select Dhikr'}
                      className="rounded-xl border border-[#d4af37]/80 bg-[#07211b] shadow-[0_10px_24px_rgba(0,0,0,0.45)] p-2 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-1.5 pb-1 border-b border-white/10">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={handleToggleAllMiniDhikrs}
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-extrabold cursor-pointer transition-colors ${
                              allEnabled
                                ? 'bg-[#d4af37] text-[#071e22]'
                                : 'bg-white/10 text-[#fde68a] hover:bg-white/20'
                            }`}
                          >
                            <Check className="w-3 h-3" />
                            <span>{isAr ? 'الكل' : 'All'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowAddCustomInput((s) => !s)}
                            className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[10.5px] font-extrabold bg-emerald-600/80 hover:bg-emerald-600 text-white cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                            <span>{isAr ? 'إضافة تسبيح' : 'Add'}</span>
                          </button>
                        </div>
                        <span className="text-[10.5px] font-bold text-[#d9ceb8] tabular-nums">
                          {formatDigits(`${enabledCount}/${allMiniPhrases.length}`, isAr)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setDhikrPickerOpen(false);
                            setShowAddCustomInput(false);
                          }}
                          aria-label={isAr ? 'إغلاق القائمة' : 'Close list'}
                          className="w-5 h-5 rounded-md bg-white/10 hover:bg-white/20 text-[#fde68a] inline-flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>

                      {showAddCustomInput && (
                        <form
                          onSubmit={handleAddCustomMiniTasbih}
                          className="rounded-lg border border-emerald-400/35 bg-black/30 p-1.5 space-y-1.5"
                        >
                          <input
                            type="text"
                            value={newCustomPhrase}
                            onChange={(e) => setNewCustomPhrase(e.target.value)}
                            placeholder={isAr ? 'اكتب التسبيح المخصص هنا' : 'Enter custom dhikr'}
                            maxLength={120}
                            className="w-full h-8 px-2 rounded-md bg-[#0a2d24] border border-[#d4af37]/40 text-[11.5px] text-[#faf6ee] placeholder:text-[#d9ceb8]/60 focus:outline-none focus:border-[#fde68a]"
                          />
                          <div className="flex items-center justify-between gap-1.5">
                            <div className="inline-flex items-center rounded-md bg-black/40 border border-white/15 p-0.5">
                              {([33, 100] as const).map((t) => (
                                <button
                                  key={t}
                                  type="button"
                                  onClick={() => setNewCustomTarget(t)}
                                  className={`px-2 py-0.5 rounded text-[10px] font-extrabold cursor-pointer ${
                                    newCustomTarget === t
                                      ? 'bg-[#d4af37] text-[#071e22]'
                                      : 'text-[#d9ceb8]'
                                  }`}
                                >
                                  {formatDigits(String(t), isAr)}
                                </button>
                              ))}
                            </div>
                            <button
                              type="submit"
                              className="px-2.5 py-1 rounded-md bg-[#d4af37] text-[#071e22] text-[10.5px] font-extrabold cursor-pointer hover:opacity-95"
                            >
                              {isAr ? 'حفظ وإضافة' : 'Save'}
                            </button>
                          </div>
                        </form>
                      )}

                      <div className="space-y-1 max-h-[190px] overflow-y-auto">
                        {allMiniPhrases.map((item, idx) => {
                          const isEnabled = item.isCustom
                            ? Boolean(item.customItem?.enabled)
                            : (miniTasbih.enabledMask & (1 << idx)) !== 0;
                          const isActive = safeDhikrIdx === idx;
                          const itemTarget = getAnyMiniTarget(miniTasbih.targetsMask, idx);
                          return (
                            <div
                              key={item.id}
                              className={`flex items-center gap-1.5 px-1.5 py-1 rounded-lg border transition-colors ${
                                isActive
                                  ? 'border-[#d4af37]/75 bg-[#d4af37]/15'
                                  : 'border-white/10 bg-white/[0.04]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => handleToggleMiniDhikrEnabled(idx)}
                                aria-label={isAr ? `تحديد ${item.ar}` : `Toggle ${item.en}`}
                                aria-pressed={isEnabled}
                                className={`w-4 h-4 rounded-[5px] border shrink-0 inline-flex items-center justify-center cursor-pointer transition-colors ${
                                  isEnabled
                                    ? 'bg-emerald-500 border-emerald-300 text-[#051a14]'
                                    : 'border-white/35 bg-black/25 text-transparent hover:border-[#d4af37]/70'
                                }`}
                              >
                                <Check className="w-3 h-3 stroke-[3]" />
                              </button>

                              <button
                                type="button"
                                onClick={() => handleJumpToMiniDhikr(idx)}
                                className={`flex-1 min-w-0 text-start text-[11px] font-bold leading-snug whitespace-normal break-words cursor-pointer ${
                                  isEnabled ? 'text-[#faf6ee]' : 'text-[#faf6ee]/45'
                                }`}
                              >
                                {isAr
                                  ? idx === 5 && !item.isCustom
                                    ? selectedSalawatObj.textAr
                                    : item.ar
                                  : item.en}
                              </button>

                              <div className="inline-flex items-center rounded-md bg-black/35 border border-white/12 p-0.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleSetMiniDhikrTarget(idx, 33)}
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold tabular-nums cursor-pointer transition-colors ${
                                    itemTarget === 33
                                      ? 'bg-[#d4af37] text-[#071e22]'
                                      : 'text-[#d9ceb8] hover:text-white'
                                  }`}
                                >
                                  {formatDigits('33', isAr)}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleSetMiniDhikrTarget(idx, 100)}
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold tabular-nums cursor-pointer transition-colors ${
                                    itemTarget === 100
                                      ? 'bg-[#d4af37] text-[#071e22]'
                                      : 'text-[#d9ceb8] hover:text-white'
                                  }`}
                                >
                                  {formatDigits('100', isAr)}
                                </button>
                              </div>

                              {item.isCustom && item.customItem && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCustomMiniTasbih(item.customItem!.id)}
                                  aria-label={isAr ? 'حذف التسبيح' : 'Delete custom dhikr'}
                                  className="w-5 h-5 rounded-md bg-rose-500/20 hover:bg-rose-500/40 text-rose-200 inline-flex items-center justify-center shrink-0 cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Compact Dhikr / Challenge Selector Bar */}
                  {(() => {
                    const visibleLen = effectiveDisplayedDhikrText.replace(/[\u064B-\u065F\u0670]/g, '').length;
                    const adaptiveDhikrTextClass =
                      visibleLen > 130
                        ? 'text-[9.5px] leading-[1.6]'
                        : visibleLen > 65
                          ? 'text-[10.5px] leading-[1.55]'
                          : visibleLen > 36
                            ? 'text-[11.5px] leading-snug'
                            : 'text-[12.5px] leading-snug';
                    const isLongFormula = visibleLen >= 70;
                    if (isChallengeTab && activeMiniChallenge) {
                      return (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => stepMiniChallenge(-1)}
                              aria-label={isAr ? 'التحدي السابق' : 'Previous challenge'}
                              className="w-7 h-7 rounded-lg border border-[#d4af37]/45 bg-white/10 hover:bg-white/20 text-[#fde68a] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                            >
                              {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                            </button>
                            <div className="flex-1 min-w-0 py-1 px-2 rounded-lg border border-[#d4af37]/50 bg-[#d4af37]/15 text-[11px] font-extrabold text-[#fde68a] text-center truncate">
                              {isAr ? activeMiniChallenge.titleAr : activeMiniChallenge.titleEn}
                            </div>
                            <button
                              type="button"
                              onClick={() => stepMiniChallenge(1)}
                              aria-label={isAr ? 'التحدي التالي' : 'Next challenge'}
                              className="w-7 h-7 rounded-lg border border-[#d4af37]/45 bg-white/10 hover:bg-white/20 text-[#fde68a] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                            >
                              {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                            </button>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div
                              className={`flex-1 min-w-0 py-1.5 px-2 rounded-lg border border-white/15 bg-white/[0.07] font-extrabold text-[#faf6ee] whitespace-normal break-words text-center ${adaptiveDhikrTextClass}`}
                            >
                              {effectiveDisplayedDhikrText}
                            </div>
                            {isLongFormula && (
                              <button
                                type="button"
                                onClick={() =>
                                  showLongFormulaCard(
                                    effectiveIsSalawat && selectedSalawatObj.id === 'ibrahimiyyah'
                                      ? 'الصلاة الإبراهيمية'
                                      : isAr
                                        ? activeMiniChallenge.titleAr
                                        : activeMiniChallenge.titleEn,
                                    effectiveDisplayedDhikrText
                                  )
                                }
                                title={isAr ? 'عرض الصيغة مكبّرة' : 'Enlarge formula'}
                                aria-label={isAr ? 'عرض الصيغة مكبّرة' : 'Enlarge formula'}
                                className="w-7 h-7 rounded-lg border border-[#d4af37]/55 bg-[#d4af37]/15 hover:bg-[#d4af37]/30 text-[#fde68a] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    }
                    return (
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleStepMiniDhikr(-1)}
                          aria-label={isAr ? 'التسبيحة السابقة' : 'Previous dhikr'}
                          className="w-7 h-7 rounded-lg border border-[#d4af37]/45 bg-white/10 hover:bg-white/20 text-[#fde68a] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                        >
                          {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDhikrPickerOpen((o) => !o);
                            setFormulaDrawerOpen(false);
                          }}
                          aria-expanded={dhikrPickerOpen}
                          aria-label={isAr ? 'فتح قائمة التسابيح' : 'Open dhikr list'}
                          className={`flex-1 min-w-0 py-1.5 px-2 rounded-lg border font-extrabold text-[#faf6ee] whitespace-normal break-words text-center cursor-pointer transition-colors ${adaptiveDhikrTextClass} ${
                            dhikrPickerOpen
                              ? 'border-[#fde68a] bg-[#d4af37]/25'
                              : 'border-[#d4af37]/45 bg-white/10 hover:bg-white/15'
                          }`}
                        >
                          {effectiveDisplayedDhikrText}
                        </button>

                        {isLongFormula && (
                          <button
                            type="button"
                            onClick={() =>
                              showLongFormulaCard(
                                effectiveIsSalawat && selectedSalawatObj.id === 'ibrahimiyyah'
                                  ? 'الصلاة الإبراهيمية'
                                  : isAr
                                    ? 'الصلاة على النبي ﷺ'
                                    : 'Salawat Formula',
                                effectiveDisplayedDhikrText
                              )
                            }
                            title={isAr ? 'عرض الصيغة مكبّرة' : 'Enlarge formula'}
                            aria-label={isAr ? 'عرض الصيغة مكبّرة' : 'Enlarge formula'}
                            className="w-7 h-7 rounded-lg border border-[#d4af37]/55 bg-[#d4af37]/15 hover:bg-[#d4af37]/30 text-[#fde68a] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleStepMiniDhikr(1)}
                          aria-label={isAr ? 'التسبيحة التالية' : 'Next dhikr'}
                          className="w-7 h-7 rounded-lg border border-[#d4af37]/45 bg-white/10 hover:bg-white/20 text-[#fde68a] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                        >
                          {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        </button>
                      </div>
                    );
                  })()}

                  {/* Salawat / Istighfar Formula Selector Chip + Inline Clamped Picker */}
                  {(effectiveIsSalawat || effectiveIsIstighfar) && (
                    <div className="space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          setFormulaDrawerOpen((o) => !o);
                          setDhikrPickerOpen(false);
                        }}
                        className="w-full py-1 px-2.5 rounded-lg border border-[#d4af37]/35 bg-[#d4af37]/12 hover:bg-[#d4af37]/20 text-[10.5px] font-bold text-[#fde68a] flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="whitespace-normal break-words text-start leading-snug">
                          {effectiveIsSalawat
                            ? isAr
                              ? `صيغة الصلاة ﷺ: ${selectedSalawatObj.shortLabelAr}`
                              : `Salawat Formula: ${selectedSalawatObj.shortLabelEn}`
                            : isAr
                              ? 'تغيير صيغة الاستغفار'
                              : 'Change Istighfar Formula'}
                        </span>
                        <span className="shrink-0 text-[10px]">
                          {formulaDrawerOpen ? '▲' : '▾'}
                        </span>
                      </button>

                      {formulaDrawerOpen && (
                        <div className="rounded-xl border border-[#d4af37]/70 bg-[#061e19] p-1.5 space-y-1 max-h-[210px] overflow-y-auto">
                          {!isChallengeTab && effectiveIsSalawat && activePhrase.isCustom && activePhrase.customItem?.id && activeCustomSalawatOverrideId && (
                            <button
                              type="button"
                              onClick={() => {
                                const customId = activePhrase.customItem!.id;
                                setCustomSalawatOverrideById(setSalawatOverrideForItem(customId, null));
                                setFormulaDrawerOpen(false);
                              }}
                              className="w-full text-center px-2 py-1.5 rounded-lg border border-[#d4af37]/50 bg-white/10 text-[10px] font-extrabold text-[#fde68a] hover:bg-white/15 cursor-pointer"
                            >
                              {isAr ? 'استعادة النص الأصلي للبند' : 'Restore Original Item Text'}
                            </button>
                          )}
                          {effectiveIsSalawat
                            ? SALAWAT_FORMULAS.map((formula) => {
                                const selected = formula.id === selectedSalawatObj.id;
                                return (
                                  <button
                                    key={formula.id}
                                    type="button"
                                    onClick={() => {
                                      saveActiveSalawatFormulaId(formula.id);
                                      setSalawatFormulaId(formula.id);
                                      if (!isChallengeTab && activePhrase.isCustom && activePhrase.customItem?.id) {
                                        const customId = activePhrase.customItem.id;
                                        setCustomSalawatOverrideById(
                                          setSalawatOverrideForItem(customId, formula.id)
                                        );
                                      }
                                      setFormulaDrawerOpen(false);
                                      scheduleUnifiedPrefsNativeSync(undefined, 300);
                                    }}
                                    className={`w-full text-start px-2 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                                      selected
                                        ? 'border-[#fde68a] bg-[#d4af37]/20 text-[#faf6ee]'
                                        : 'border-white/10 bg-white/[0.04] text-[#e8dfcb] hover:bg-white/10'
                                    }`}
                                  >
                                    <div className="text-[10px] font-extrabold text-[#f2d68a]">
                                      {isAr ? formula.shortLabelAr : formula.shortLabelEn}
                                    </div>
                                    <div className="text-[11px] font-bold leading-relaxed whitespace-normal break-words mt-0.5">
                                      {formula.textAr}
                                    </div>
                                  </button>
                                );
                              })
                            : ISTIGHFAR_FORMULAS.map((formula) => {
                                const selected = formula.id === selectedIstighfarObj.id;
                                return (
                                  <button
                                    key={formula.id}
                                    type="button"
                                    onClick={() => {
                                      saveActiveIstighfarFormulaId(formula.id);
                                      setIstighfarFormulaId(formula.id);
                                      setFormulaDrawerOpen(false);
                                      scheduleUnifiedPrefsNativeSync(undefined, 300);
                                    }}
                                    className={`w-full text-start px-2 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                                      selected
                                        ? 'border-[#fde68a] bg-[#d4af37]/20 text-[#faf6ee]'
                                        : 'border-white/10 bg-white/[0.04] text-[#e8dfcb] hover:bg-white/10'
                                    }`}
                                  >
                                    <div className="text-[11px] font-bold leading-relaxed whitespace-normal break-words">
                                      {formula.textAr}
                                    </div>
                                  </button>
                                );
                              })}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Initial Large Readable Card for Long Salawat Formulas (appears clearly first, then settles smoothly back into its normal place!) */}
                {longFormulaCardText && (
                  <div
                    role="dialog"
                    aria-label={longFormulaCardText.title}
                    onClick={dismissLongFormulaCard}
                    className="rounded-2xl border-2 border-[#fde68a] bg-[linear-gradient(160deg,#0f4438_0%,#07251f_65%,#051915_100%)] p-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.55)] space-y-2.5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#d4af37]/35">
                      <span className="text-xs font-extrabold text-[#fde68a]">
                        {longFormulaCardText.title}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          dismissLongFormulaCard();
                        }}
                        className="px-2 py-0.5 rounded-md bg-[#d4af37] text-[#071e22] text-[10.5px] font-extrabold cursor-pointer"
                      >
                        {isAr ? 'ابدأ التسبيح' : 'Start'}
                      </button>
                    </div>
                    <p
                      dir="rtl"
                      className="font-arabic text-[15px] font-bold leading-[1.95] text-[#fffaf0] text-center whitespace-normal break-words"
                    >
                      {longFormulaCardText.body}
                    </p>
                  </div>
                )}

                {/* Interactive Centerpiece: Live ECG Heartbeat Monitor (Heart Mode) OR 33-Bead Circular Rosary Ring (Beads Mode) — Outer & Inner frames locked 100% steady via .zahed-steady-frame! */}
                {miniTasbih.mode === 'heart' ? (
                  <button
                    type="button"
                    onClick={() =>
                      isChallengeTab && activeMiniChallenge
                        ? handleMiniChallengeTap('heart', activeMiniChallenge.id, activeMiniChallenge.count)
                        : handleMiniTasbihTap('heart')
                    }
                    aria-label={isAr ? 'تسبيح بالقلب ونبض رسم القلب' : 'Tap Heart ECG Tasbih'}
                    className="zahed-steady-frame w-full rounded-2xl border-2 border-[#d4af37]/75 bg-[linear-gradient(160deg,#051a15_0%,#092b23_60%,#041410_100%)] p-2.5 shadow-[inset_0_0_24px_rgba(16,185,129,0.14),0_10px_26px_rgba(0,0,0,0.4)] cursor-pointer select-none space-y-2"
                  >
                    {/* Top telemetry bar */}
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <HeartPulse
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            ecgPulsing ? 'scale-125 text-rose-400' : 'text-emerald-300'
                          }`}
                        />
                        <span>
                          {isChallengeTab
                            ? isAr
                              ? `باقي ${formatDigits(challengeStarRemainder.toLocaleString('en-US'), isAr)} للنجمة`
                              : `${challengeStarRemainder.toLocaleString('en-US')} to star`
                            : isAr
                              ? 'نبض الذكر'
                              : 'Dhikr ECG'}
                        </span>
                      </span>
                      <span className="text-[#f5da8b] tabular-nums">
                        {isChallengeTab
                          ? formatDigits(effectiveCount.toLocaleString('en-US'), isAr)
                          : formatDigits(`${miniTasbih.count} / ${activeTarget}`, isAr)}
                      </span>
                    </div>

                    {/* Live Frame-by-Frame Rolling ECG Waveform Monitor Canvas */}
                    <div className="relative w-full h-[80px] rounded-xl bg-[#03120e] border border-emerald-400/25 overflow-hidden">
                      <MiniEcgCanvasMonitor
                        beatSeq={ecgBeatSeq}
                        isComplete={effectiveCount >= effectiveTarget}
                      />
                      {/* Subtle Heart Pulse Hint */}
                      <div
                        className={`absolute bottom-1.5 start-2 px-2 py-0.5 rounded-full text-[11px] font-extrabold backdrop-blur-xs border transition-colors duration-150 ${
                          ecgPulsing
                            ? 'bg-rose-500/30 border-rose-300/70 text-rose-100'
                            : 'bg-emerald-950/75 border-emerald-400/35 text-emerald-200'
                        }`}
                      >
                        ♥ {isAr ? 'اضغط للتسبيح' : 'Tap'}
                      </div>
                    </div>

                    {/* Progress strip */}
                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 transition-all duration-200"
                        style={{
                          width: `${effectiveProgressPct}%`,
                        }}
                      />
                    </div>
                  </button>
                ) : (
                  /* BEADS MODE: Circular 33-Bead Fixed-Position Rosary Ring (off-white -> selected material color per tap; outer & inner frames completely steady!) */
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() =>
                        isChallengeTab && activeMiniChallenge
                          ? handleMiniChallengeTap('beads', activeMiniChallenge.id, activeMiniChallenge.count)
                          : handleMiniTasbihTap('beads')
                      }
                      aria-label={isAr ? 'تسبيح بالسبحة الدائرية' : 'Tap Circular Tasbih'}
                      className="zahed-steady-frame w-full rounded-2xl border-2 border-[#d4af37]/75 bg-[radial-gradient(circle_at_50%_45%,#154f3d_0%,#09261d_72%,#051712_100%)] px-2 py-2 shadow-[0_10px_26px_rgba(0,0,0,0.42)] cursor-pointer select-none flex items-center justify-center"
                    >
                      <svg
                        viewBox="0 0 220 220"
                        className="w-[188px] h-[188px] overflow-visible"
                        aria-hidden="true"
                      >
                        <defs>
                          {UNIFIED_BEAD_MATERIALS.map((mat) => (
                            <radialGradient key={mat.id} id={mat.svgGradientId} cx="35%" cy="30%" r="65%">
                              <stop offset="0%" stopColor={mat.lightHex} />
                              <stop offset="48%" stopColor={mat.midHex} />
                              <stop offset="100%" stopColor={mat.darkHex} />
                            </radialGradient>
                          ))}
                          <radialGradient id="miniBeadOffWhite" cx="35%" cy="30%" r="65%">
                            <stop offset="0%" stopColor="#FFFDF7" />
                            <stop offset="55%" stopColor="#E6DEC9" />
                            <stop offset="100%" stopColor="#A9A08B" />
                          </radialGradient>
                          <radialGradient id="miniBeadGold" cx="35%" cy="30%" r="65%">
                            <stop offset="0%" stopColor="#fffbeb" />
                            <stop offset="45%" stopColor="#facc15" />
                            <stop offset="100%" stopColor="#854d0e" />
                          </radialGradient>
                        </defs>

                        {/* Circular braided golden silk thread */}
                        <circle
                          cx="110"
                          cy="110"
                          r="86"
                          fill="none"
                          stroke="#d4af37"
                          strokeWidth="2.2"
                          strokeOpacity="0.58"
                        />

                        {/* Subtle golden Imam clasp accent at 12 o'clock */}
                        <circle
                          cx="110"
                          cy="14"
                          r="3.2"
                          fill="url(#miniBeadGold)"
                          stroke="#fde68a"
                          strokeWidth="0.9"
                        />

                        {/* 33 Fixed Circular Beads: Off-White -> Selected Material Color one-by-one */}
                        {Array.from({ length: 33 }).map((_, idx) => {
                          const angle = -Math.PI / 2 + ((idx + 0.5) / 33) * Math.PI * 2;
                          const bx = 110 + 86 * Math.cos(angle);
                          const by = 110 + 86 * Math.sin(angle);
                          const isCounted = idx < effectiveFilledBeads;
                          const isLatest = effectiveFilledBeads > 0 && idx === effectiveFilledBeads - 1;
                          const r = isLatest ? 7.3 : 6.1;
                          const activeGradId = getBeadMaterialDef(miniBeadStyle).svgGradientId;
                          const fillId = isCounted ? `url(#${activeGradId})` : 'url(#miniBeadOffWhite)';

                          return (
                            <g key={idx}>
                              {isLatest && (
                                <circle
                                  cx={bx}
                                  cy={by}
                                  r={r + 2.4}
                                  fill="none"
                                  stroke="#fde68a"
                                  strokeWidth="1.4"
                                  strokeOpacity="0.85"
                                />
                              )}
                              <circle
                                cx={bx}
                                cy={by}
                                r={r}
                                fill={fillId}
                                stroke={
                                  isLatest
                                    ? '#fde68a'
                                    : isCounted
                                      ? 'rgba(212,175,55,0.65)'
                                      : 'rgba(255,253,245,0.45)'
                                }
                                strokeWidth={isLatest ? 1.5 : 0.85}
                              />
                              <ellipse
                                cx={bx - r * 0.28}
                                cy={by - r * 0.3}
                                rx={r * 0.28}
                                ry={r * 0.17}
                                fill={isCounted ? 'rgba(255,255,255,0.58)' : 'rgba(255,255,255,0.78)'}
                              />
                            </g>
                          );
                        })}

                        {/* Center Counter & Subtle Prompt inside the 33-Bead Ring */}
                        <circle
                          cx="110"
                          cy="110"
                          r="56"
                          fill="rgba(4, 22, 17, 0.55)"
                          stroke="rgba(212, 175, 55, 0.28)"
                          strokeWidth="1"
                        />
                        <text
                          x="110"
                          y="108"
                          textAnchor="middle"
                          fill="#faf6ee"
                          fontSize={
                            isChallengeTab
                              ? effectiveCount >= 100000
                                ? '18'
                                : effectiveCount >= 10000
                                  ? '21'
                                  : '24'
                              : activeTarget >= 100
                                ? '20'
                                : '24'
                          }
                          fontWeight="800"
                        >
                          {isChallengeTab
                            ? formatDigits(effectiveCount.toLocaleString('en-US'), isAr)
                            : formatDigits(`${miniTasbih.count} / ${activeTarget}`, isAr)}
                        </text>
                        <text
                          x="110"
                          y="128"
                          textAnchor="middle"
                          fill="#fde68a"
                          fontSize={isChallengeTab ? '10' : '11.5'}
                          fontWeight="700"
                        >
                          {isChallengeTab
                            ? isAr
                              ? `باقي ${formatDigits(challengeStarRemainder.toLocaleString('en-US'), isAr)} للنجمة`
                              : `${challengeStarRemainder.toLocaleString('en-US')} to star`
                            : miniTasbih.count >= activeTarget
                              ? isAr
                                ? 'تمّت ✓'
                                : 'Done ✓'
                              : isAr
                                ? 'اضغط للتسبيح'
                                : 'Tap to count'}
                        </text>
                      </svg>
                    </button>
                    {/* 6 Unified Gemstone & Wood Swatches (identical across Web & Android) */}
                    <div className="grid grid-cols-3 gap-1.5">
                      {UNIFIED_BEAD_MATERIALS.map((sw) => (
                        <button
                          key={sw.id}
                          type="button"
                          onClick={() => handleSelectMiniBeadStyle(sw.id)}
                          className={`px-2 py-1 rounded-full text-[11px] font-bold inline-flex items-center justify-center gap-1 border cursor-pointer transition-colors ${
                            miniBeadStyle === sw.id
                              ? 'border-[#fde68a] bg-white/15 text-[#fde68a]'
                              : 'border-white/15 bg-black/20 text-white/85 hover:bg-white/10'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                            style={{ backgroundColor: sw.swatchHex }}
                          />
                          <span className="leading-snug break-words">{isAr ? sw.labelAr : sw.labelEn}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Continuous Active Challenge Live Badge (Wird mode only — hidden in Challenge tab to avoid duplication) */}
                {!isChallengeTab && matchingChallenge && (
                  <div className="rounded-xl border border-[#d4af37]/45 bg-[#d4af37]/12 px-2.5 py-1.5 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-extrabold">
                      <span className="inline-flex items-center gap-1 text-[#fde68a] min-w-0">
                        <Trophy className="w-3 h-3 shrink-0" />
                        <span className="leading-snug break-words">
                          {isAr ? matchingChallenge.titleAr : matchingChallenge.titleEn}
                        </span>
                      </span>
                      <span className="text-[#faf6ee] tabular-nums shrink-0">
                        {formatDigits(
                          `${matchingChallenge.count.toLocaleString('en-US')} / ${matchingChallenge.target.toLocaleString('en-US')}`,
                          isAr
                        )}
                      </span>
                    </div>
                    <div className="h-1 rounded-full bg-black/35 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#d4af37] to-emerald-400 transition-all duration-200"
                        style={{
                          width: `${Math.min(100, (matchingChallenge.count / Math.max(1, matchingChallenge.target)) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Bottom Row */}
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  {isChallengeTab && activeMiniChallenge ? (
                    <>
                      <span className="font-bold text-[#d9ceb8] tabular-nums">
                        {isAr
                          ? `الهدف: ${formatDigits(activeMiniChallenge.target.toLocaleString('en-US'), isAr)}`
                          : `Target: ${activeMiniChallenge.target.toLocaleString('en-US')}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setDhikrPickerOpen(false);
                          setFormulaDrawerOpen(false);
                          setExpanded(false);
                          setSubPanel('none');
                          openDhikrChallengePage();
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white/12 hover:bg-white/20 text-[#fde68a] font-bold cursor-pointer"
                      >
                        {isAr ? 'كل التحديات' : 'All Challenges'}
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="font-bold text-[#d9ceb8]">
                        {isAr
                          ? `الإجمالي: ${formatDigits(String(miniTasbih.total), isAr)}`
                          : `Total: ${miniTasbih.total}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          clearTasbihAutoAdvance();
                          updateMiniTasbih((p) => ({ ...p, count: 0 }));
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white/12 hover:bg-white/20 text-[#fde68a] font-bold cursor-pointer"
                      >
                        {isAr ? 'تصفير' : 'Reset'}
                      </button>
                    </>
                  )}
                </div>
                </div>
              </div>
            );
          })()}

          {/* SUB-CARD E: FLOATING MINI MUSHAF — EMERALD MADINAH ORNATE DESIGN (DAY / NIGHT) */}
          {subPanel === 'mushaf' && (() => {
            const currentSurahMeta =
              QURAN_SURAHS.find((s) => s.number === selectedSurah) || QURAN_SURAHS[0];
            const isThisSurahPlaying =
              activeMode === 'quran' &&
              track?.surahNumber === selectedSurah &&
              bgIsPlaying;
            const isNightMushaf = orbPrefs.mushafThemeMode === 'night';
            const toggleMushafDayNight = () => {
              saveZahidOrbPrefs({
                ...orbPrefs,
                mushafThemeMode: isNightMushaf ? 'day' : 'night',
              });
            };
            const adjustMiniFont = (delta: number) => {
              setMiniMushafFontSize((prev) => {
                const next = Math.max(16, Math.min(32, prev + delta));
                try {
                  localStorage.setItem('zahed_mini_mushaf_font_v1', String(next));
                } catch {
                  // ignore
                }
                return next;
              });
            };
            const resetMiniFont = () => {
              setMiniMushafFontSize(20);
              try {
                localStorage.setItem('zahed_mini_mushaf_font_v1', '20');
              } catch {
                // ignore
              }
            };
            const fontScalePct = Math.round((miniMushafFontSize / 20) * 100);
            const stepSurah = (delta: number) => {
              const next = ((selectedSurah - 1 + delta + 114) % 114) + 1;
              setSelectedSurah(next);
              try {
                localStorage.setItem(ORB_SURAH_STORAGE_KEY, String(next));
              } catch {
                // ignore
              }
            };
            // Emerald-Green Authentic Madinah Floral Arabesque SVG Border (matching screenshot!)
            const emeraldFiligreeSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'>
              <rect width='40' height='40' fill='${isNightMushaf ? '#114A31' : '#1B7A50'}'/>
              <rect x='1.2' y='1.2' width='37.6' height='37.6' fill='none' stroke='${isNightMushaf ? '#08291B' : '#0D442B'}' stroke-width='1.4'/>
              <path d='M0 20 Q10 5 20 20 T40 20' fill='none' stroke='${isNightMushaf ? '#63C294' : '#B8ECD0'}' stroke-opacity='0.82' stroke-width='1.2'/>
              <path d='M20 0 Q5 10 20 20 T20 40' fill='none' stroke='${isNightMushaf ? '#63C294' : '#B8ECD0'}' stroke-opacity='0.82' stroke-width='1.2'/>
              <path d='M20 4 C24 12 28 16 36 20 C28 24 24 28 20 36 C16 28 12 24 4 20 C12 16 16 12 20 4 Z' fill='${isNightMushaf ? '#0B3523' : '#115336'}' stroke='${isNightMushaf ? '#89DDB3' : '#D3F4E1'}' stroke-width='1'/>
              <circle cx='20' cy='20' r='3.6' fill='${isNightMushaf ? '#165F3F' : '#EBF7F0'}' stroke='${isNightMushaf ? '#89DDB3' : '#0D442B'}' stroke-width='0.9'/>
              <circle cx='20' cy='20' r='1.5' fill='${isNightMushaf ? '#A7E3C3' : '#1B7A50'}'/>
            </svg>`;
            const emeraldBorderPattern = `url("data:image/svg+xml,${encodeURIComponent(emeraldFiligreeSvg)}")`;

            return (
              <div
                role="region"
                aria-label={isAr ? 'المصحف العائم' : 'Floating Mushaf'}
                dir="rtl"
                className={`pointer-events-auto flex flex-col shadow-[0_24px_58px_rgba(0,0,0,0.62)] overflow-hidden transition-all duration-200 ${
                  isNightMushaf ? 'bg-[#0b2319] text-[#f0eadb]' : 'bg-[#14583a] text-[#faf6ee]'
                } ${
                  miniMushafExpanded
                    ? 'w-full h-full max-w-none rounded-none border-0'
                    : 'w-full max-w-[356px] max-h-[450px] rounded-2xl border-2 border-[#2ca06c]'
                }`}
              >
                {/* Header (RTL): Surah Title | Day/Night Toggle | Open-Mushaf Book Icon | Expand/Shrink (Next to X) | Close X */}
                <div
                  className={`flex items-center justify-between gap-1.5 px-3 py-2 border-b shrink-0 ${
                    isNightMushaf
                      ? 'bg-[#081c14] border-emerald-500/30'
                      : 'bg-[#125236] border-[#9adbb9]/35'
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className={`${miniMushafExpanded ? 'text-sm' : 'text-xs'} font-extrabold text-[#e8f8ee] leading-snug break-words`}>
                      {isAr
                        ? `سورة ${currentSurahMeta?.nameAr || ''}`
                        : `Surah ${currentSurahMeta?.nameEn || ''}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {/* Day / Night Reading Toggle */}
                    <button
                      type="button"
                      onClick={toggleMushafDayNight}
                      title={
                        isNightMushaf
                          ? isAr
                            ? 'التبديل للوضع النهاري (ورق عاجي)'
                            : 'Switch to Day Mode'
                          : isAr
                            ? 'التبديل للوضع الليلي (زمردي داكن)'
                            : 'Switch to Night Mode'
                      }
                      aria-label={isNightMushaf ? 'Day Mode' : 'Night Mode'}
                      className={`h-7 px-2 rounded-lg border text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        isNightMushaf
                          ? 'bg-amber-400/20 border-amber-300/60 text-amber-200 hover:bg-amber-400/30'
                          : 'bg-white/15 border-[#b8ecd0]/50 text-[#e8f8ee] hover:bg-white/25'
                      }`}
                    >
                      {isNightMushaf ? (
                        <>
                          <Sun className="w-3.5 h-3.5" />
                          <span>{isAr ? 'نهاري' : 'Day'}</span>
                        </>
                      ) : (
                        <>
                          <Moon className="w-3.5 h-3.5" />
                          <span>{isAr ? 'ليلي' : 'Night'}</span>
                        </>
                      )}
                    </button>
                    {/* Open main Mushaf page inside the app */}
                    <button
                      type="button"
                      onClick={() => {
                        setExpanded(false);
                        setSubPanel('none');
                        setMiniMushafExpanded(false);
                        navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
                      }}
                      title={isAr ? 'فتح المصحف الرئيسي داخل التطبيق' : 'Open Main Mushaf in App'}
                      aria-label={isAr ? 'فتح المصحف الرئيسي داخل التطبيق' : 'Open Main Mushaf in App'}
                      className="w-7 h-7 rounded-lg border border-[#b8ecd0]/45 bg-emerald-700/60 hover:bg-emerald-700 text-[#e8f8ee] inline-flex items-center justify-center cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                    </button>
                    {/* Expand Fullscreen <-> Shrink RIGHT NEXT TO X */}
                    <button
                      type="button"
                      onClick={() => setMiniMushafExpanded((prev) => !prev)}
                      title={
                        miniMushafExpanded
                          ? isAr
                            ? 'تصغير النافذة'
                            : 'Shrink'
                          : isAr
                            ? 'تكبير بملء الشاشة'
                            : 'Expand Fullscreen'
                      }
                      aria-label={
                        miniMushafExpanded
                          ? isAr
                            ? 'تصغير النافذة'
                            : 'Shrink'
                          : isAr
                            ? 'تكبير بملء الشاشة'
                            : 'Expand Fullscreen'
                      }
                      className="w-7 h-7 rounded-lg bg-[#e8f8ee] hover:bg-white text-[#0d442b] inline-flex items-center justify-center cursor-pointer shadow-sm"
                    >
                      {miniMushafExpanded ? (
                        <Minimize2 className="w-3.5 h-3.5" />
                      ) : (
                        <Maximize2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                    {/* Close X */}
                    <button
                      type="button"
                      onClick={() => {
                        setSubPanel('none');
                        setMiniMushafExpanded(false);
                      }}
                      aria-label={isAr ? 'إغلاق المصحف العائم' : 'Close Floating Mushaf'}
                      className="w-7 h-7 rounded-lg bg-rose-600/65 hover:bg-rose-600 text-rose-50 inline-flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Toolbar Row 2: Surah Selector + Unified Oval Font Capsule [ − | ✎ 100% | + ] */}
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 border-b shrink-0 ${
                    isNightMushaf
                      ? 'bg-[#0b2319] border-emerald-500/20'
                      : 'bg-[#166241] border-[#9adbb9]/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => stepSurah(-1)}
                    aria-label={isAr ? 'السورة السابقة' : 'Previous Surah'}
                    className="w-7 h-7 rounded-lg bg-white/12 hover:bg-white/22 text-[#e8f8ee] inline-flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <select
                    value={selectedSurah}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      if (Number.isFinite(next) && next >= 1 && next <= 114) {
                        setSelectedSurah(next);
                        try {
                          localStorage.setItem(ORB_SURAH_STORAGE_KEY, String(next));
                        } catch {
                          // ignore
                        }
                      }
                    }}
                    aria-label={isAr ? 'اختر السورة' : 'Select Surah'}
                    className="flex-1 min-w-0 h-8 rounded-lg bg-[#0d3b27] border border-[#9adbb9]/45 px-2 text-xs font-bold text-[#f2faf5] focus:outline-none"
                  >
                    {QURAN_SURAHS.map((s) => (
                      <option key={s.number} value={s.number}>
                        {formatDigits(String(s.number), isAr)}. {s.nameAr}
                      </option>
                    ))}
                  </select>
                  {/* Unified Oval Font Zoom Pill: [ − | ✎ 100% | + ] */}
                  <div
                    dir="ltr"
                    className="inline-flex items-center h-8 rounded-full bg-[#0d3b27] border border-[#9adbb9]/55 overflow-hidden shrink-0"
                  >
                    <button
                      type="button"
                      onClick={() => adjustMiniFont(-2)}
                      title={isAr ? 'تصغير حجم الخط' : 'Smaller font'}
                      aria-label={isAr ? 'تصغير حجم الخط' : 'Smaller font'}
                      className="w-7 h-full inline-flex items-center justify-center text-sm font-black text-[#c7f2da] hover:bg-white/15 cursor-pointer"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      onClick={resetMiniFont}
                      title={isAr ? 'إعادة حجم الخط إلى ١٠٠٪' : 'Reset font size to 100%'}
                      className="px-2 h-full inline-flex items-center justify-center gap-1 border-x border-[#9adbb9]/30 text-[11px] font-extrabold text-[#f2faf5] tabular-nums hover:bg-white/10 cursor-pointer"
                    >
                      <PenLine className="w-3 h-3 text-[#a7e8c4]" />
                      <span>{fontScalePct}%</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustMiniFont(2)}
                      title={isAr ? 'تكبير حجم الخط' : 'Larger font'}
                      aria-label={isAr ? 'تكبير حجم الخط' : 'Larger font'}
                      className="w-7 h-full inline-flex items-center justify-center text-sm font-black text-[#c7f2da] hover:bg-white/15 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => stepSurah(1)}
                    aria-label={isAr ? 'السورة التالية' : 'Next Surah'}
                    className="w-7 h-7 rounded-lg bg-white/12 hover:bg-white/22 text-[#e8f8ee] inline-flex items-center justify-center cursor-pointer shrink-0"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>

                {/* EMERALD-GREEN ORNATE MADINAH MUSHAF PAGE SHELL (Matching User Screenshot!) */}
                <div
                  className="flex-1 min-h-0 flex flex-col overflow-hidden"
                  style={{
                    backgroundImage: emeraldBorderPattern,
                    backgroundRepeat: 'repeat',
                    padding: miniMushafExpanded ? '12px 14px' : '9px 10px',
                  }}
                >
                  {/* Top Ornamental Header Cartouches embedded inside the Emerald Frame */}
                  <div className="shrink-0 flex items-center justify-between gap-2 pb-1.5 px-1">
                    <span
                      className={`px-3 py-0.5 rounded-full border text-[11px] font-bold shadow-sm ${
                        isNightMushaf
                          ? 'bg-[#0e231b] border-[#3da876] text-[#d9f3e5]'
                          : 'bg-[#f4f2ea] border-[#135739] text-[#14201a]'
                      }`}
                      style={{ fontFamily: 'var(--font-quran, "Amiri", serif)' }}
                    >
                      {isAr ? `سُورَةُ ${currentSurahMeta?.nameAr || ''}` : `Surah ${currentSurahMeta?.nameEn || ''}`}
                    </span>
                    {activeMiniMushafAyah !== null ? (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-extrabold tabular-nums shadow-sm ${
                          isNightMushaf
                            ? 'bg-amber-400/20 border-amber-300/75 text-amber-200'
                            : 'bg-[#fff4cc] border-[#c89b2b] text-[#7a5209]'
                        }`}
                      >
                        <Volume2 className={`w-3 h-3 shrink-0 ${isThisSurahPlaying ? 'animate-pulse' : ''}`} />
                        <span>
                          {isAr
                            ? `الآية ${formatDigits(String(activeMiniMushafAyah), true)}`
                            : `Ayah ${activeMiniMushafAyah}`}
                        </span>
                      </span>
                    ) : (
                      <span
                        className={`px-3 py-0.5 rounded-full border text-[11px] font-bold shadow-sm ${
                          isNightMushaf
                            ? 'bg-[#0e231b] border-[#3da876] text-[#a7e3c3]'
                            : 'bg-[#f4f2ea] border-[#135739] text-[#155a3b]'
                        }`}
                        style={{ fontFamily: 'var(--font-quran, "Amiri", serif)' }}
                      >
                        {isAr
                          ? `${formatDigits(String(currentSurahMeta?.ayahCount || miniMushafAyahs.length || ''), true)} آية`
                          : `${currentSurahMeta?.ayahCount || miniMushafAyahs.length} Ayahs`}
                      </span>
                    )}
                  </div>

                  {/* Double-Ruled Inner Paper Page */}
                  <div
                    className={`flex-1 min-h-0 flex flex-col overflow-hidden rounded-sm border-2 ${
                      isNightMushaf
                        ? 'bg-[#0d1e17] border-[#34a874] shadow-[inset_0_0_0_2px_#0d1e17,inset_0_0_0_3.5px_#1d6b48]'
                        : 'bg-[#f4f2eb] border-[#135739] shadow-[inset_0_0_0_2px_#f4f2eb,inset_0_0_0_3.5px_#278e60]'
                    }`}
                  >
                    <div
                      ref={miniMushafScrollRef}
                      className={`flex-1 overflow-y-auto px-4 py-3.5 leading-[2.2] text-justify ${
                        isNightMushaf ? 'text-[#f1ebdc]' : 'text-[#141a16]'
                      }`}
                      style={{
                        fontSize: `${miniMushafFontSize}px`,
                        fontFamily: 'var(--font-quran, "Amiri", serif)',
                      }}
                    >
                      {selectedSurah !== 1 && selectedSurah !== 9 && (
                        <p
                          className={`text-center font-bold mb-2.5 text-[0.95em] pb-1.5 border-b ${
                            isNightMushaf
                              ? 'text-[#7fd9ad] border-emerald-500/25'
                              : 'text-[#145a3b] border-[#1b7a50]/25'
                          }`}
                        >
                          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                        </p>
                      )}
                      {miniMushafLoading ? (
                        <div className={`py-10 flex flex-col items-center justify-center gap-2 ${isNightMushaf ? 'text-emerald-300' : 'text-[#145a3b]'}`}>
                          <Loader2 className="w-6 h-6 animate-spin" />
                          <span className="text-xs font-sans font-bold">
                            {isAr ? 'جارٍ تحميل آيات السورة' : 'Loading verses'}
                          </span>
                        </div>
                      ) : miniMushafAyahs.length > 0 ? (
                        <div>
                          {miniMushafAyahs.map((a, idx) => {
                            const isActiveAyah = activeMiniMushafAyah === a.numberInSurah;
                            const timing = miniMushafAyahTimings[idx];
                            return (
                              <span
                                key={a.numberInSurah}
                                ref={(el) => {
                                  miniMushafAyahRefs.current[a.numberInSurah] = el;
                                }}
                                onClick={() => {
                                  if (
                                    timing &&
                                    activeMode === 'quran' &&
                                    track?.surahNumber === selectedSurah &&
                                    duration > 0
                                  ) {
                                    seekTo(timing.startRatio * duration);
                                  }
                                }}
                                className={`rounded-md transition-colors duration-300 ${
                                  isActiveAyah
                                    ? isNightMushaf
                                      ? 'bg-amber-400/24 text-[#fff8dc] px-1 py-0.5 ring-1 ring-amber-300/45 shadow-[0_0_12px_rgba(245,197,66,0.22)]'
                                      : 'bg-[#f8e7b2]/85 text-[#0b3322] px-1 py-0.5 ring-1 ring-[#c89b2b]/55'
                                    : activeMode === 'quran' && track?.surahNumber === selectedSurah && duration > 0
                                      ? 'cursor-pointer hover:bg-emerald-500/10'
                                      : ''
                                }`}
                              >
                                {a.text}{' '}
                                <span
                                  className={`inline-flex items-center justify-center min-w-[1.55em] h-[1.55em] px-1 mx-0.5 rounded-full border text-[0.60em] font-sans font-extrabold align-middle transition-colors ${
                                    isActiveAyah
                                      ? isNightMushaf
                                        ? 'bg-amber-400 border-amber-200 text-[#0c2419] shadow-sm'
                                        : 'bg-[#0f4d32] border-[#c89b2b] text-[#fff6d6] shadow-sm'
                                      : isNightMushaf
                                        ? 'bg-[#143728] border-[#42b883] text-[#d6f5e5]'
                                        : 'bg-[#e3efe8] border-[#1b7a50] text-[#114f34]'
                                  }`}
                                >
                                  {formatDigits(String(a.numberInSurah), isAr)}
                                </span>{' '}
                              </span>
                            );
                          })}
                        </div>
                      ) : (
                        <p className={`py-6 text-center text-xs font-sans font-bold ${isNightMushaf ? 'text-emerald-200/80' : 'text-[#4c5b52]'}`}>
                          {isAr
                            ? 'يتطلب تحميل هذه السورة اتصالاً بالإنترنت لأول مرة ثم تُحفظ تلقائياً.'
                            : 'Internet needed once to cache this Surah offline.'}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Bottom Ornate Page / Surah Cartouche (matching bottom medallion of screenshot!) */}
                  <div className="shrink-0 flex justify-center pt-1">
                    <span
                      className={`px-4 py-0.5 rounded-full border text-[11px] font-extrabold tabular-nums shadow-sm ${
                        isNightMushaf
                          ? 'bg-[#0e231b] border-[#3da876] text-[#c7f2da]'
                          : 'bg-[#f4f2ea] border-[#135739] text-[#135236]'
                      }`}
                    >
                      {formatDigits(String(selectedSurah), isAr)} · {currentSurahMeta?.nameAr || ''}
                      {activeMiniMushafAyah !== null
                        ? isAr
                          ? ` · الآية ${formatDigits(String(activeMiniMushafAyah), true)}`
                          : ` · Ayah ${activeMiniMushafAyah}`
                        : ''}
                    </span>
                  </div>
                </div>

                {/* Built-in Recitation Control Footer */}
                <div
                  className={`flex items-center justify-between gap-2 px-3 py-2 border-t shrink-0 ${
                    isNightMushaf
                      ? 'bg-[#081c14] border-emerald-500/30'
                      : 'bg-[#125236] border-[#9adbb9]/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (isThisSurahPlaying) {
                        togglePlayPause();
                      } else {
                        playSelectedQuran(selectedSurah, activeReciterChoice);
                      }
                    }}
                    className="h-8 px-3 rounded-lg bg-[#e8f8ee] hover:bg-white text-[#0d442b] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shrink-0 shadow-sm"
                  >
                    {isThisSurahPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إيقاف مؤقت' : 'Pause'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>{isAr ? 'استماع للتلاوة' : 'Listen'}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleRepeatMode}
                    title={
                      repeatMode === 'repeat_surah'
                        ? isAr
                          ? 'تكرار السورة الحالية — اضغط للتبديل إلى التلاوة المتواصلة'
                          : 'Repeat Current Surah — Tap for Continuous'
                        : isAr
                        ? 'تلاوة متواصلة — اضغط لتكرار السورة الحالية'
                        : 'Continuous Recitation — Tap to Repeat Surah'
                    }
                    className={`h-8 px-2 rounded-lg border text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer shrink-0 transition-colors ${
                      repeatMode === 'repeat_surah'
                        ? 'bg-[#d4af37] border-[#fde68a] text-[#0b261b]'
                        : 'bg-[#0c3925] border-[#9adbb9]/45 text-[#e8f8ee] hover:bg-[#135236]'
                    }`}
                  >
                    {repeatMode === 'repeat_surah' ? (
                      <>
                        <Repeat1 className="w-3.5 h-3.5 shrink-0" />
                        <span className="hidden sm:inline">{isAr ? 'تكرار' : 'Repeat'}</span>
                      </>
                    ) : (
                      <>
                        <Repeat className="w-3.5 h-3.5 shrink-0" />
                        <span className="hidden sm:inline">{isAr ? 'متواصل' : 'Auto'}</span>
                      </>
                    )}
                  </button>
                  <select
                    value={activeReciterChoice.id}
                    onChange={(e) => {
                      const found = reciterChoices.find((r) => r.id === e.target.value);
                      if (found) {
                        setSelectedReciterId(found.id);
                        try {
                          localStorage.setItem(ORB_RECITER_STORAGE_KEY, found.id);
                        } catch {
                          // ignore
                        }
                        if (isThisSurahPlaying) {
                          playSelectedQuran(selectedSurah, found);
                        }
                      }
                    }}
                    aria-label={isAr ? 'اختر القارئ' : 'Select Reciter'}
                    className="flex-1 min-w-0 h-8 rounded-lg bg-[#0c3925] border border-[#9adbb9]/40 px-2 text-[11px] font-bold text-[#e8f8ee] focus:outline-none"
                  >
                    {reciterChoices.slice(0, 16).map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.isFavorite ? '★ ' : ''}
                        {isAr ? r.nameAr : r.nameEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })()}
        </div>
        );
      })()}

      {/* ====================================================================
          COMPACT 6-ICON CAPSULE — SNUG RIGHT BESIDE «جوهرة الزاهد»
          Keeps Mushaf, Tasbih, Radio, Alerts, Home & 3-Lines Menu (≡) cleanly spaced!
         ==================================================================== */}
      {expanded && (
        <div
          role="toolbar"
          aria-label={isAr ? 'شريط جوهرة الزاهد السريع' : 'Al-Zahid Quick Bar'}
          style={capsuleSideStyle}
          className="fixed z-50 inline-flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-1.5 rounded-full border border-[var(--zahed-gold)]/70 bg-[var(--bg-surface)]/95 backdrop-blur-md shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
        >
          {/* 1. FLOATING MINI MUSHAF — Rich Emerald (Reads & Listens right over any page!) */}
          <button
            type="button"
            onClick={() =>
              setSubPanel((prev) => {
                if (prev === 'mushaf') {
                  setMiniMushafExpanded(false);
                  return 'none';
                }
                return 'mushaf';
              })
            }
            title={isAr ? 'المصحف العائم (قراءة وتلاوة)' : 'Floating Mushaf'}
            aria-label={isAr ? 'المصحف العائم (قراءة وتلاوة)' : 'Floating Mushaf'}
            className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
              subPanel === 'mushaf' ? 'ring-2 ring-[var(--zahed-gold)]' : ''
            }`}
          >
            <BookOpen className="w-4 h-4" />
          </button>

          {/* 2. FLOATING TASBIH OVERLAY (WIRD + CHALLENGE, HEART + BEADS — IDENTICAL TO ANDROID!) */}
          <button
            type="button"
            onClick={() =>
              setSubPanel((prev) => (prev === 'tasbih' ? 'none' : 'tasbih'))
            }
            title={isAr ? 'السبحة العائمة' : 'Floating Tasbih'}
            aria-label={isAr ? 'السبحة العائمة' : 'Floating Tasbih'}
            className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
              subPanel === 'tasbih' ? 'ring-2 ring-[var(--zahed-gold)]' : ''
            }`}
          >
            <Moon className="w-4 h-4" />
          </button>

          {/* 4. CUTE MINI VINTAGE RADIO (+ QURAN & ADHKAR UNDERNEATH) — Warm Brass/Amber */}
          <button
            type="button"
            onClick={() =>
              setSubPanel((prev) => (prev === 'audio' ? 'none' : 'audio'))
            }
            title={isAr ? 'راديو الزاهد المصغّر والصوتيات' : 'Mini Vintage Radio & Audio'}
            aria-label={isAr ? 'راديو الزاهد المصغّر والصوتيات' : 'Mini Vintage Radio & Audio'}
            className={`relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
              subPanel === 'audio' || activeMode
                ? 'bg-gradient-to-b from-amber-400 to-amber-600 text-[#1b1204] ring-2 ring-[var(--zahed-gold)]'
                : 'bg-amber-500 hover:bg-amber-400 text-[#1b1204]'
            }`}
          >
            {isAnyLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Radio className="w-4 h-4" />
            )}
            {isAnyPlaying && (
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -end-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border border-white flex items-center justify-center"
              >
                <Volume2 className="w-2 h-2 text-white" />
              </span>
            )}
          </button>

          {/* 5. NOTIFICATIONS & DAILY FAITH BELL — Vibrant Rose */}
          <button
            type="button"
            onClick={() => {
              markNotificationsRead();
              setSubPanel((prev) => (prev === 'alerts' ? 'none' : 'alerts'));
            }}
            title={isAr ? 'الإشعارات ويومك الإيماني' : 'Alerts & Daily Faith'}
            aria-label={isAr ? 'الإشعارات ويومك الإيماني' : 'Alerts & Daily Faith'}
            className={`relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
              subPanel === 'alerts'
                ? 'bg-rose-600 text-white ring-2 ring-[var(--zahed-gold)]'
                : 'bg-rose-500 hover:bg-rose-400 text-white'
            }`}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -end-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[var(--zahed-gold)] text-[#1a1204] text-[11px] font-extrabold flex items-center justify-center tabular-nums">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* 6. HOME — Direct Home Screen Button */}
          <button
            type="button"
            onClick={() => {
              setExpanded(false);
              setSubPanel('none');
              navigate({ view: 'home' });
            }}
            title={isAr ? 'الرئيسية' : 'Home'}
            aria-label={isAr ? 'الرئيسية' : 'Home'}
            className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full bg-[var(--zahed-petrol)] hover:bg-[#134c4e] text-[#f2d68a] border border-[#d4af37]/70 shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
          >
            <Home className="w-4 h-4" />
          </button>

          {/* 7. UNIFIED QUICK SHORTCUTS MENU (3-Lines ≡ right next to Home!) */}
          <button
            type="button"
            onClick={() =>
              setSubPanel((prev) => (prev === 'menu' ? 'none' : 'menu'))
            }
            title={isAr ? 'القائمة والاختصارات السريعة' : 'Quick Shortcuts Menu'}
            aria-label={isAr ? 'القائمة والاختصارات السريعة' : 'Quick Shortcuts Menu'}
            className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
              subPanel === 'menu'
                ? 'bg-[var(--zahed-gold)] text-[#181204] ring-2 ring-[#f2d68a]'
                : 'bg-[#124538] hover:bg-[#195a49] text-[#f2d68a] border border-[#d4af37]/70'
            }`}
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ====================================================================
          «جوهرة الزاهد» — UNIFIED LUXURY 52px GOLDEN MEDALLION ORB
          Vivid emerald-gold bezel + spinning dashed halo + 35% idle edge-tuck
         ==================================================================== */}
      <button
        type="button"
        onPointerDown={handleOrbPointerDown}
        onPointerMove={handleOrbPointerMove}
        onPointerUp={handleOrbPointerUp}
        onMouseEnter={wakeOrb}
        aria-expanded={expanded}
        aria-label={
          isAr
            ? 'جوهرة الزاهد العائمة — اضغط للقائمة السريعة أو اسحبها لأي جانب'
            : 'Al-Zahid Floating Orb — tap for quick icons or drag to move'
        }
        style={{
          left: `${displayX}px`,
          top: `${displayY}px`,
          transform: `translate3d(${tuckShiftPx}px, 0, 0)`,
          opacity: orbOpacity,
          touchAction: 'none',
        }}
        className={`fixed z-50 w-[52px] h-[52px] rounded-full select-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zahed-gold)] ${
          isDragging
            ? 'scale-105 shadow-[0_14px_30px_rgba(0,0,0,0.45)]'
            : 'transition-[left,top,transform,opacity] duration-500 ease-out shadow-[0_10px_24px_rgba(0,0,0,0.38)]'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[3.5px] rounded-full border-[1.75px] border-dashed border-[#f2d68a]/85 animate-[spin_50s_linear_infinite]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#d4af37] bg-[radial-gradient(circle_at_30%_25%,#1e7258_0%,#0c362a_62%,#061d17_100%)] shadow-[inset_0_2px_5px_rgba(255,245,204,0.42)]"
        />

        <span className="relative z-10 w-full h-full rounded-full overflow-hidden flex items-center justify-center p-1.5">
          <img
            src={logoSrc}
            alt={isAr ? 'جوهرة الزاهد' : 'Al-Zahid Orb'}
            draggable={false}
            className="w-full h-full object-contain pointer-events-none drop-shadow-[0_1px_4px_rgba(242,214,138,0.68)]"
          />
        </span>

        {activeMode && (
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 -end-0.5 z-20 w-4 h-4 rounded-full bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] border border-[#08251d] flex items-center justify-center shadow"
          >
            {isAnyLoading ? (
              <Loader2 className="w-2.5 h-2.5 animate-spin" />
            ) : isAnyPlaying ? (
              <Volume2 className="w-2.5 h-2.5" />
            ) : (
              <Pause className="w-2 h-2 fill-current" />
            )}
          </span>
        )}

        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -start-0.5 z-20 min-w-[17px] h-[17px] px-0.5 rounded-full bg-rose-600 text-white border border-white/80 text-[11px] font-extrabold flex items-center justify-center tabular-nums shadow"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Messenger-Style Drag-to-Bottom ✕ Dismiss Zone (ALL platforms: Android, iOS, Web, Desktop) */}
      {isDragging && (
        <div
          aria-hidden="true"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] pointer-events-none flex flex-col items-center gap-1.5"
        >
          <div
            className={`w-14 h-14 rounded-full border-2 flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-150 ${
              isOverDismissZone
                ? 'scale-125 bg-rose-600 border-white text-white'
                : 'scale-100 bg-rose-700/90 border-rose-200/80 text-white'
            }`}
          >
            <X className="w-7 h-7 stroke-[2.5]" />
          </div>
          <span className="px-3 py-1 rounded-full bg-black/75 text-white text-[11px] font-bold shadow">
            {isOverDismissZone
              ? isAr
                ? 'أفلت هنا لإخفاء الجوهرة'
                : 'Release to hide orb'
              : isAr
                ? 'اسحب هنا للإخفاء'
                : 'Drag here to hide'}
          </span>
        </div>
      )}
    </>
  );
};
