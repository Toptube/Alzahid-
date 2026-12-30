import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ListChecks,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Settings,
  SlidersHorizontal,
  Sun,
  Sunrise,
  Sunset,
  Target,
  Trash2,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  formatCountDigits,
  getWirdItemsForPrayer,
  ISTIGHFAR_FORMULAS,
  isIstighfarWirdItem,
  isSalawatWirdItem,
  PRAYER_ORDER,
  SALAWAT_FORMULAS,
  TASBIH_UI_STRINGS,
  type CustomTasbihItem,
  type IstighfarFormulaOption,
  type PrayerKey,
  type SalawatFormulaOption,
  type WirdSectionId,
} from '../../data/dailyTasbihWirdData';
import {
  addSharedCustomTasbih,
  CUSTOM_TASBIH_UPDATED_EVENT,
  DHIKR_CHALLENGES_UPDATED_EVENT,
  FORMULA_UPDATED_EVENT,
  getChallengeBadges,
  getChallengeDailyPace,
  getChallengeEndDateIso,
  getChallengeRemainingCount,
  getChallengeRemainingDays,
  getChallengeTodayCount,
  getChallengeTodayRemaining,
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
  updateDhikrChallenge,
  type DhikrChallenge,
} from '../../lib/dhikrChallengeEngine';
import { scheduleUnifiedPrefsNativeSync } from '../../lib/unifiedPrefsMap';
import {
  loadWorshipPrefs,
  playCompletionChime,
  playHeartPurificationCompleteChime,
  playMercyWaterDroplet,
  playMisbahaBeadClack,
  playOrganicHeartbeat,
  playPrayerWirdCompleteChime,
  preloadHeartPurificationAudio,
  saveWorshipPrefs,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';
import {
  DEFAULT_TASBIH_SENSORY,
  HEART_TAP_TIMING,
  HeartPurificationStage,
  IstighfarFormulaModal,
  TasbihSensorySettingsContent,
  TriColorHeartBadge,
  type HeartSensorySettings,
} from './HeartPurificationStage';
import { SalawatFormulaModal } from './DhikrChallengesCard';
import { WorshipBottomNavBar } from './WorshipBottomNavBar';
import { OrnateSanctuaryCartouche, WorshipCitySettingsModal } from './WorshipSanctuaryShell';
import { DailyAchievementModal } from './DailyAchievementModal';
import { PreSleepSanctuaryModal } from './PreSleepSanctuaryModal';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';

const WIRD_STORAGE_KEY = 'zahed_tasbih_wird_v3';
const LEGACY_TASBIH_SYNC_KEY = 'zahed_tasbih_daily_v2';
const QUICK_TARGET_PRESETS = [33, 100, 1000, 10000] as const;

interface PersistedDailyWirdState {
  day: string;
  activePrayer: PrayerKey;
  activeItemByPrayer: Partial<Record<PrayerKey, string>>;
  countsByPrayer: Record<PrayerKey, Record<string, number>>;
  targetOverridesByPrayer: Record<PrayerKey, Record<string, number>>;
  prayedMap: Record<PrayerKey, boolean>;
  todayTotal: number;
  customItems: CustomTasbihItem[];
  autoAdvance: boolean;
}

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function detectDefaultPrayerByHour(): PrayerKey {
  const h = new Date().getHours();
  if (h >= 3 && h < 11) return 'fajr';
  if (h >= 11 && h < 15) return 'dhuhr';
  if (h >= 15 && h < 18) return 'asr';
  if (h >= 18 && h < 20) return 'maghrib';
  return 'isha';
}

function createEmptyPrayerRecord<T>(factory: () => T): Record<PrayerKey, T> {
  return {
    fajr: factory(),
    dhuhr: factory(),
    asr: factory(),
    maghrib: factory(),
    isha: factory(),
  };
}

function loadInitialWirdState(): PersistedDailyWirdState {
  const today = getTodayIso();
  const defaultState: PersistedDailyWirdState = {
    day: today,
    activePrayer: detectDefaultPrayerByHour(),
    activeItemByPrayer: {},
    countsByPrayer: createEmptyPrayerRecord(() => ({})),
    targetOverridesByPrayer: createEmptyPrayerRecord(() => ({})),
    prayedMap: createEmptyPrayerRecord(() => false),
    todayTotal: 0,
    customItems: [],
    autoAdvance: true,
  };

  try {
    const raw = localStorage.getItem(WIRD_STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PersistedDailyWirdState>;
    const savedCustom = Array.isArray(parsed.customItems) ? parsed.customItems : [];
    const autoAdvance = typeof parsed.autoAdvance === 'boolean' ? parsed.autoAdvance : true;

    // Daily automatic reset while preserving user's custom tasbihs & preferences
    if (parsed.day !== today) {
      return {
        ...defaultState,
        customItems: savedCustom,
        autoAdvance,
      };
    }

    return {
      day: today,
      activePrayer:
        parsed.activePrayer && PRAYER_ORDER.includes(parsed.activePrayer)
          ? parsed.activePrayer
          : defaultState.activePrayer,
      activeItemByPrayer: parsed.activeItemByPrayer || {},
      countsByPrayer: {
        ...createEmptyPrayerRecord(() => ({})),
        ...(parsed.countsByPrayer || {}),
      },
      targetOverridesByPrayer: {
        ...createEmptyPrayerRecord(() => ({})),
        ...(parsed.targetOverridesByPrayer || {}),
      },
      prayedMap: {
        ...createEmptyPrayerRecord(() => false),
        ...(parsed.prayedMap || {}),
      },
      todayTotal: typeof parsed.todayTotal === 'number' ? parsed.todayTotal : 0,
      customItems: savedCustom,
      autoAdvance,
    };
  } catch {
    return defaultState;
  }
}

function PrayerIcon({ prayer, className }: { prayer: PrayerKey; className?: string }) {
  switch (prayer) {
    case 'fajr':
      return <Sunrise className={className} aria-hidden="true" />;
    case 'dhuhr':
      return <Sun className={className} aria-hidden="true" />;
    case 'asr':
      return <Sun className={className} aria-hidden="true" />;
    case 'maghrib':
      return <Sunset className={className} aria-hidden="true" />;
    case 'isha':
      return <Moon className={className} aria-hidden="true" />;
  }
}

/** Subtle Islamic 8-point star arabesque watermark matching the sanctuary aesthetic */
function ArabesquePatternBg({ isDark }: { isDark: boolean }) {
  const stroke = isDark ? 'rgba(218, 185, 107, 0.08)' : 'rgba(22, 74, 57, 0.065)';
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-90"
    >
      <defs>
        <pattern id="zahed-tasbih-arabesque" width="96" height="96" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={stroke} strokeWidth="0.9">
            <rect x="20" y="20" width="56" height="56" />
            <rect x="20" y="20" width="56" height="56" transform="rotate(45 48 48)" />
            <circle cx="48" cy="48" r="16" />
            <circle cx="0" cy="0" r="14" />
            <circle cx="96" cy="0" r="14" />
            <circle cx="0" cy="96" r="14" />
            <circle cx="96" cy="96" r="14" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#zahed-tasbih-arabesque)" />
    </svg>
  );
}

/** Decorative geometric Islamic rosette badge */
function RosetteIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect
        x="6.5"
        y="6.5"
        width="15"
        height="15"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="6.5"
        y="6.5"
        width="15"
        height="15"
        rx="1.5"
        transform="rotate(45 14 14)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="14" cy="14" r="3.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Small Misbaha icon for the active Dhikr banner */
function SmallBeadsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <circle cx="12" cy="4.5" r="1.4" />
      <circle cx="16.5" cy="6.2" r="1.3" />
      <circle cx="18.6" cy="10.5" r="1.3" />
      <circle cx="17.2" cy="15" r="1.3" />
      <circle cx="13.5" cy="17.8" r="1.3" />
      <circle cx="9" cy="17.2" r="1.3" />
      <circle cx="5.8" cy="13.5" r="1.3" />
      <circle cx="5.6" cy="8.8" r="1.3" />
      <circle cx="8" cy="5.5" r="1.3" />
      <path d="M12 18.4v3.2" strokeLinecap="round" />
    </svg>
  );
}

const SECTION_ORDER: WirdSectionId[] = [
  'tasbih_hundred',
  'after_salam',
  'baqiyat_general',
  'quran_wird',
  'fajr_maghrib_extras',
  'custom_user',
];

export const DailyTasbihWorkspace: React.FC = () => {
  const { locale, theme, navigate } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const ui = TASBIH_UI_STRINGS[locale] || TASBIH_UI_STRINGS.en;

  const [state, setState] = useState<PersistedDailyWirdState>(loadInitialWirdState);
  const [prefs, setPrefs] = useState(loadWorshipPrefs);

  // Collapsible UI panels — all start closed and open one at a time
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [totalsOpen, setTotalsOpen] = useState(false);
  const [wirdListOpen, setWirdListOpen] = useState(false);
  const [detailsBoxOpen, setDetailsBoxOpen] = useState(false);
  const [openDetailSub, setOpenDetailSub] = useState<
    'style' | 'achievement' | 'presleep' | 'sound' | null
  >(null);
  const [wirdPaused, setWirdPaused] = useState(false);
  const [challengeResetConfirm, setChallengeResetConfirm] = useState(false);

  // Smooth Framer Motion imperative controls for Classic 33-Bead Misbaha (no abrupt CSS snaps)
  const [, setIsPressingTap] = useState(false);
  const [lastBeadPulse, setLastBeadPulse] = useState<number | null>(null);
  const [completedTapNotice, setCompletedTapNotice] = useState(false);
  const beadDialControls = useAnimationControls();
  const beadRingControls = useAnimationControls();
  const beadCountNumControls = useAnimationControls();
  const tasselSwayControls = useAnimationControls();

  // Preload real recorded water droplet & heartbeat MP3 buffers for instant 0ms playback
  useEffect(() => {
    preloadHeartPurificationAudio();
  }, []);

  // Interactive Misbaha Bead Color Themes (6 rich gemstone/wood palettes — manual pick only)
  type BeadThemeId = 'amethyst' | 'oud' | 'sapphire' | 'ruby' | 'amber' | 'emerald';
  const BEAD_THEME_STORAGE_KEY = 'zahed_tasbih_bead_theme_v1';
  const HEART_SENSORY_STORAGE_KEY = 'zahed_heart_purification_sensory_v1';
  const ISTIGHFAR_FORMULA_STORAGE_KEY = 'zahed_istighfar_formula_v1';
  const ISTIGHFAR_PROMPTED_STORAGE_KEY = 'zahed_istighfar_formula_prompted_v1';

  const BEAD_THEMES: ReadonlyArray<{
    id: BeadThemeId;
    labelAr: string;
    labelEn: string;
    swatch: string;
    darkStops: [string, string, string, string];
    lightStops: [string, string, string, string];
    strokeDark: string;
    strokeLight: string;
  }> = [
    {
      id: 'amethyst',
      labelAr: 'جمشت',
      labelEn: 'Amethyst',
      swatch: '#8B4BC4',
      darkStops: ['#E5BFFF', '#9654CC', '#54267A', '#280D3E'],
      lightStops: ['#CF9AF5', '#7E41AE', '#491E6D', '#230C36'],
      strokeDark: 'rgba(224, 184, 255, 0.42)',
      strokeLight: 'rgba(77, 34, 112, 0.45)',
    },
    {
      id: 'oud',
      labelAr: 'خشب العود',
      labelEn: 'Oud Wood',
      swatch: '#8C5835',
      darkStops: ['#E4B792', '#9C643C', '#59341A', '#2B1609'],
      lightStops: ['#D4A580', '#87532F', '#4F2D16', '#261308'],
      strokeDark: 'rgba(232, 189, 152, 0.4)',
      strokeLight: 'rgba(84, 49, 24, 0.48)',
    },
    {
      id: 'sapphire',
      labelAr: 'لازورد',
      labelEn: 'Sapphire',
      swatch: '#276AC7',
      darkStops: ['#A4CEFF', '#3179D9', '#164285', '#081D42'],
      lightStops: ['#82B6F7', '#2362B8', '#133970', '#091B3B'],
      strokeDark: 'rgba(166, 208, 255, 0.42)',
      strokeLight: 'rgba(20, 60, 122, 0.45)',
    },
    {
      id: 'ruby',
      labelAr: 'عقيق',
      labelEn: 'Ruby',
      swatch: '#D13B57',
      darkStops: ['#FFA6B7', '#D6415D', '#80192D', '#3D0814'],
      lightStops: ['#F78197', '#B82A45', '#6E1325', '#360711'],
      strokeDark: 'rgba(255, 179, 193, 0.42)',
      strokeLight: 'rgba(117, 21, 41, 0.45)',
    },
    {
      id: 'amber',
      labelAr: 'كهرمان',
      labelEn: 'Amber',
      swatch: '#E5A435',
      darkStops: ['#FFECA8', '#E6A63A', '#9E6114', '#4D2B06'],
      lightStops: ['#FFDC82', '#D18621', '#874D0C', '#422204'],
      strokeDark: 'rgba(255, 232, 166, 0.45)',
      strokeLight: 'rgba(130, 73, 11, 0.45)',
    },
    {
      id: 'emerald',
      labelAr: 'زمردي',
      labelEn: 'Emerald',
      swatch: '#25995B',
      darkStops: ['#92EAB5', '#32965E', '#135432', '#072B18'],
      lightStops: ['#73DA9F', '#247A4C', '#134A2D', '#092818'],
      strokeDark: 'rgba(182, 245, 207, 0.38)',
      strokeLight: 'rgba(20, 82, 50, 0.45)',
    },
  ];

  const [beadThemeId, setBeadThemeId] = useState<BeadThemeId>(() => {
    try {
      const raw = localStorage.getItem(BEAD_THEME_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { id?: BeadThemeId };
        if (parsed.id && ['emerald', 'amber', 'ruby', 'sapphire', 'oud', 'amethyst'].includes(parsed.id)) {
          return parsed.id;
        }
      }
    } catch {
      // ignore
    }
    return 'emerald';
  });

  useEffect(() => {
    try {
      localStorage.setItem(BEAD_THEME_STORAGE_KEY, JSON.stringify({ id: beadThemeId }));
    } catch {
      // ignore
    }
  }, [beadThemeId]);

  const activeBeadTheme =
    BEAD_THEMES.find((t) => t.id === beadThemeId) || BEAD_THEMES[BEAD_THEMES.length - 1];

  // Visual Mode: Classic 33-Bead Misbaha OR "Cloud of Mercy & Heart Purification" Mode
  const initialHeartLaunchRef = useRef<boolean | null>(null);
  if (initialHeartLaunchRef.current === null) {
    let launchHeart = false;
    try {
      if (typeof window !== 'undefined') {
        if (window.location.search.includes('mode=heart')) {
          launchHeart = true;
        }
        if (sessionStorage.getItem('zahed_tasbih_open_heart_mode') === '1') {
          launchHeart = true;
          sessionStorage.removeItem('zahed_tasbih_open_heart_mode');
        }
      }
    } catch {
      // ignore
    }
    initialHeartLaunchRef.current = launchHeart;
  }
  const [tasbihVisualMode, setTasbihVisualMode] = useState<'beads' | 'heart'>(() =>
    initialHeartLaunchRef.current ? 'heart' : 'beads'
  );
  const manualHeartOverrideRef = useRef<boolean>(Boolean(initialHeartLaunchRef.current));
  const [heartTapSeq, setHeartTapSeq] = useState(0);
  const [showHeartCompletionBanner, setShowHeartCompletionBanner] = useState(false);

  // Unified Tasbih & Heart Sensory Settings (persisted)
  const [heartSensory, setHeartSensory] = useState<HeartSensorySettings>(() => {
    try {
      const raw = localStorage.getItem(HEART_SENSORY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<HeartSensorySettings>;
        return {
          silentMode: typeof parsed.silentMode === 'boolean' ? parsed.silentMode : DEFAULT_TASBIH_SENSORY.silentMode,
          beadSound: typeof parsed.beadSound === 'boolean' ? parsed.beadSound : DEFAULT_TASBIH_SENSORY.beadSound,
          beadVoice:
            parsed.beadVoice === 'wood' || parsed.beadVoice === 'crystal' || parsed.beadVoice === 'amber'
              ? parsed.beadVoice
              : DEFAULT_TASBIH_SENSORY.beadVoice,
          waterDropSound:
            typeof parsed.waterDropSound === 'boolean'
              ? parsed.waterDropSound
              : DEFAULT_TASBIH_SENSORY.waterDropSound,
          waterDropVoice:
            parsed.waterDropVoice === 'cavern' || parsed.waterDropVoice === 'deep' || parsed.waterDropVoice === 'dew'
              ? parsed.waterDropVoice
              : DEFAULT_TASBIH_SENSORY.waterDropVoice,
          heartbeatSound:
            typeof parsed.heartbeatSound === 'boolean'
              ? parsed.heartbeatSound
              : DEFAULT_TASBIH_SENSORY.heartbeatSound,
          heartbeatVoice:
            parsed.heartbeatVoice === 'natural' ||
            parsed.heartbeatVoice === 'deep' ||
            parsed.heartbeatVoice === 'gentle'
              ? parsed.heartbeatVoice
              : DEFAULT_TASBIH_SENSORY.heartbeatVoice,
          gentleVibrate:
            typeof parsed.gentleVibrate === 'boolean'
              ? parsed.gentleVibrate
              : DEFAULT_TASBIH_SENSORY.gentleVibrate,
          countDirection:
            parsed.countDirection === 'down' || parsed.countDirection === 'up'
              ? parsed.countDirection
              : DEFAULT_TASBIH_SENSORY.countDirection,
        };
      }
    } catch {
      // ignore
    }
    return { ...DEFAULT_TASBIH_SENSORY };
  });

  useEffect(() => {
    try {
      localStorage.setItem(HEART_SENSORY_STORAGE_KEY, JSON.stringify(heartSensory));
    } catch {
      // ignore
    }
  }, [heartSensory]);

  // Istighfar Formula Picker state (persisted)
  const [istighfarFormulaId, setIstighfarFormulaId] = useState<IstighfarFormulaOption['id']>(() => {
    try {
      const raw = localStorage.getItem(ISTIGHFAR_FORMULA_STORAGE_KEY);
      if (raw === 'short' || raw === 'azim' || raw === 'hayy_qayyum') return raw;
    } catch {
      // ignore
    }
    return 'short';
  });
  const [istighfarModalOpen, setIstighfarModalOpen] = useState(false);

  const handleSelectIstighfarFormula = useCallback((id: IstighfarFormulaOption['id']) => {
    setIstighfarFormulaId(id);
    saveActiveIstighfarFormulaId(id);
    try {
      localStorage.setItem(ISTIGHFAR_FORMULA_STORAGE_KEY, id);
      localStorage.setItem(ISTIGHFAR_PROMPTED_STORAGE_KEY, '1');
    } catch {
      // ignore
    }
    scheduleUnifiedPrefsNativeSync(undefined, 300);
  }, []);

  const selectedIstighfarFormula = useMemo(
    () => ISTIGHFAR_FORMULAS.find((f) => f.id === istighfarFormulaId) || ISTIGHFAR_FORMULAS[0],
    [istighfarFormulaId]
  );

  // Salawat Formula Picker state (persisted & synced with Floating Jewel & Android!)
  const [salawatFormulaId, setSalawatFormulaId] = useState<SalawatFormulaOption['id']>(() =>
    loadActiveSalawatFormulaId()
  );
  const [salawatModalOpen, setSalawatModalOpen] = useState(false);
  const [salawatOverrideByItemId, setSalawatOverrideByItemId] = useState<
    Record<string, SalawatFormulaOption['id']>
  >(() => loadSalawatOverrideByItemMap());
  const activeItemIdRef = useRef<string | undefined>(undefined);

  const handleSelectSalawatFormula = useCallback((id: SalawatFormulaOption['id']) => {
    setSalawatFormulaId(id);
    saveActiveSalawatFormulaId(id);
    const currentItemId = activeItemIdRef.current;
    if (currentItemId) {
      setSalawatOverrideByItemId(setSalawatOverrideForItem(currentItemId, id));
    }
    scheduleUnifiedPrefsNativeSync(undefined, 300);
  }, []);

  const handleResetSalawatOverrideForActiveItem = useCallback(() => {
    const currentItemId = activeItemIdRef.current;
    if (!currentItemId) return;
    setSalawatOverrideByItemId(setSalawatOverrideForItem(currentItemId, null));
  }, []);

  const selectedSalawatFormula = useMemo(
    () => SALAWAT_FORMULAS.find((f) => f.id === salawatFormulaId) || SALAWAT_FORMULAS[0],
    [salawatFormulaId]
  );

  // Sync shared custom tasbihs, active formulas, and live dhikr challenges across Floating Jewel & Main Tasbih
  const [dhikrChallenges, setDhikrChallenges] = useState<DhikrChallenge[]>(() =>
    loadDhikrChallenges()
  );

  // Clean 2-mode switch inside Tasbih: 'wird' (default, untouched) vs 'challenge'
  const [tasbihMode, setTasbihMode] = useState<'wird' | 'challenge'>(() => {
    if (typeof window === 'undefined') return 'wird';
    const win = window as unknown as { __zahedPendingTasbihMode?: 'wird' | 'challenge' };
    if (win.__zahedPendingTasbihMode === 'challenge' || window.location.hash === '#challenge') {
      return 'challenge';
    }
    return 'wird';
  });
  const [activeChallengeId, setActiveChallengeId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { __zahedPendingTasbihChallengeId?: string };
      if (win.__zahedPendingTasbihChallengeId) return win.__zahedPendingTasbihChallengeId;
    }
    return 'million-salawat';
  });

  // Consume #challenge hash or pending challenge launch cleanly and clear URL hash
  useEffect(() => {
    const consumeChallengeLaunch = (requestedId?: string) => {
      const win = window as unknown as {
        __zahedPendingTasbihMode?: 'wird' | 'challenge';
        __zahedPendingTasbihChallengeId?: string;
      };
      const hasHash = window.location.hash === '#challenge';
      if (win.__zahedPendingTasbihMode === 'challenge' || hasHash || requestedId) {
        setTasbihMode('challenge');
      }
      const nextId = requestedId || win.__zahedPendingTasbihChallengeId;
      if (nextId) {
        setActiveChallengeId(nextId);
      }
      delete win.__zahedPendingTasbihMode;
      delete win.__zahedPendingTasbihChallengeId;
      if (hasHash) {
        try {
          window.history.replaceState(
            null,
            '',
            `${window.location.pathname}${window.location.search}`
          );
        } catch {
          // ignore history errors
        }
      }
    };

    consumeChallengeLaunch();

    const onEnterChallenge = (ev: Event) => {
      const detail = (ev as CustomEvent<{ challengeId?: string }>).detail;
      consumeChallengeLaunch(detail?.challengeId);
      setTasbihMode('challenge');
      middleScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const onHashChange = () => {
      if (window.location.hash === '#challenge') {
        consumeChallengeLaunch();
      }
    };
    window.addEventListener('zahed:tasbih-enter-challenge', onEnterChallenge);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('zahed:tasbih-enter-challenge', onEnterChallenge);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  // Contained scroll refs
  const middleScrollRef = useRef<HTMLDivElement | null>(null);
  const phraseDropdownScrollRef = useRef<HTMLDivElement | null>(null);
  const desktopWirdScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileWirdScrollRef = useRef<HTMLDivElement | null>(null);

  useBodyScrollLock(true);
  useContainedScroll(middleScrollRef, true);
  useContainedScroll(desktopWirdScrollRef, wirdListOpen);
  useContainedScroll(mobileWirdScrollRef, mobilePanelOpen && wirdListOpen);

  useEffect(() => {
    const syncSharedCustom = () => {
      const shared = loadSharedCustomTasbihs();
      if (shared.length === 0) return;
      setState((prev) => {
        const existingNorms = new Set(prev.customItems.map((c) => normalizeArabicForMatch(c.textAr)));
        const missing: CustomTasbihItem[] = shared
          .filter((s) => !existingNorms.has(normalizeArabicForMatch(s.ar)))
          .map((s) => ({
            id: s.id,
            textAr: s.ar,
            target: s.target,
            prayers: [...PRAYER_ORDER],
            createdAt: s.createdAt,
          }));
        if (missing.length === 0) return prev;
        return {
          ...prev,
          customItems: [...prev.customItems, ...missing],
        };
      });
    };
    const syncFormulas = () => {
      setSalawatFormulaId(loadActiveSalawatFormulaId());
      try {
        const raw = localStorage.getItem(ISTIGHFAR_FORMULA_STORAGE_KEY);
        if (raw === 'short' || raw === 'azim' || raw === 'hayy_qayyum') {
          setIstighfarFormulaId(raw);
        }
      } catch {
        // ignore
      }
    };
    const syncChallenges = () => setDhikrChallenges(loadDhikrChallenges());
    const syncSalawatOverrides = () => setSalawatOverrideByItemId(loadSalawatOverrideByItemMap());

    syncSharedCustom();
    window.addEventListener(CUSTOM_TASBIH_UPDATED_EVENT, syncSharedCustom);
    window.addEventListener(FORMULA_UPDATED_EVENT, syncFormulas);
    window.addEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, syncChallenges);
    window.addEventListener(SALAWAT_OVERRIDE_BY_ITEM_UPDATED_EVENT, syncSalawatOverrides);
    window.addEventListener('zahed:unified-prefs-hydrated', syncSharedCustom);
    window.addEventListener('zahed:unified-prefs-hydrated', syncChallenges);
    return () => {
      window.removeEventListener(CUSTOM_TASBIH_UPDATED_EVENT, syncSharedCustom);
      window.removeEventListener(FORMULA_UPDATED_EVENT, syncFormulas);
      window.removeEventListener(DHIKR_CHALLENGES_UPDATED_EVENT, syncChallenges);
      window.removeEventListener(SALAWAT_OVERRIDE_BY_ITEM_UPDATED_EVENT, syncSalawatOverrides);
      window.removeEventListener('zahed:unified-prefs-hydrated', syncSharedCustom);
      window.removeEventListener('zahed:unified-prefs-hydrated', syncChallenges);
    };
  }, []);

  // Custom Goal Modal
  const [customGoalModalOpen, setCustomGoalModalOpen] = useState(false);
  const [customGoalInput, setCustomGoalInput] = useState('');

  // Unified Worship Settings Modal
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Quick Tasbih Phrase Dropdown (opened by tapping the active Dhikr card)
  const [phraseDropdownOpen, setPhraseDropdownOpen] = useState(false);
  useContainedScroll(phraseDropdownScrollRef, phraseDropdownOpen);

  // Short localized labels for the compact header & Heart Mode pill (all 9 locales)
  const compactHeaderCopy = useMemo(() => {
    const map: Record<
      AppLocale,
      {
        shortWird: string;
        pickDhikr: string;
        heartMode: string;
        istighfarPageTitle: string;
        dailyWirdBadge: string;
        changeFormula: string;
      }
    > = {
      ar: {
        shortWird: 'أوراد الصلوات',
        pickDhikr: 'اختر التسبيح',
        heartMode: 'تطهير القلب',
        istighfarPageTitle: 'ورد الاستغفار اليومي',
        dailyWirdBadge: 'ورد اليوم',
        changeFormula: 'تغيير الصيغة',
      },
      en: {
        shortWird: 'Prayer Wird',
        pickDhikr: 'Choose Tasbih',
        heartMode: 'Heart Purification',
        istighfarPageTitle: 'Daily Istighfar Wird',
        dailyWirdBadge: 'Daily Wird',
        changeFormula: 'Change Formula',
      },
      fr: {
        shortWird: 'Wird prières',
        pickDhikr: 'Choisir Tasbih',
        heartMode: 'Purification du cœur',
        istighfarPageTitle: 'Wird Istighfar quotidien',
        dailyWirdBadge: 'Wird du jour',
        changeFormula: 'Changer formule',
      },
      es: {
        shortWird: 'Wird diario',
        pickDhikr: 'Elegir Tasbih',
        heartMode: 'Purificación del corazón',
        istighfarPageTitle: 'Wird de Istighfar',
        dailyWirdBadge: 'Wird diario',
        changeFormula: 'Cambiar fórmula',
      },
      de: {
        shortWird: 'Gebets-Wird',
        pickDhikr: 'Tasbih wählen',
        heartMode: 'Herzensreinigung',
        istighfarPageTitle: 'Tägliches Istighfar',
        dailyWirdBadge: 'Tages-Wird',
        changeFormula: 'Formel ändern',
      },
      tr: {
        shortWird: 'Namaz Virdleri',
        pickDhikr: 'Tesbih Seç',
        heartMode: 'Kalp Arındırma',
        istighfarPageTitle: 'Günlük İstiğfar Virdi',
        dailyWirdBadge: 'Günün Virdi',
        changeFormula: 'Sîgayı Değiştir',
      },
      id: {
        shortWird: 'Wirid Salat',
        pickDhikr: 'Pilih Tasbih',
        heartMode: 'Penyucian Hati',
        istighfarPageTitle: 'Wirid Istighfar Harian',
        dailyWirdBadge: 'Wirid Harian',
        changeFormula: 'Ganti Lafaz',
      },
      it: {
        shortWird: 'Wird preghiere',
        pickDhikr: 'Scegli Tasbih',
        heartMode: 'Purificazione del cuore',
        istighfarPageTitle: 'Wird Istighfar',
        dailyWirdBadge: 'Wird di oggi',
        changeFormula: 'Cambia formula',
      },
      nl: {
        shortWird: 'Gebeds-wird',
        pickDhikr: 'Kies Tasbih',
        heartMode: 'Hartzuivering',
        istighfarPageTitle: 'Dagelijkse Istighfar',
        dailyWirdBadge: 'Dagwird',
        changeFormula: 'Wijzig formule',
      },
    };
    return map[locale] || map.en;
  }, [locale]);

  // Custom Tasbih Modal & Unified Sanctuary Modals
  const [customTasbihModalOpen, setCustomTasbihModalOpen] = useState(false);
  const [achievementOpen, setAchievementOpen] = useState(false);
  const [preSleepOpen, setPreSleepOpen] = useState(false);
  const [newTasbihText, setNewTasbihText] = useState('');
  const [newTasbihTarget, setNewTasbihTarget] = useState('33');
  const [newTasbihPrayers, setNewTasbihPrayers] = useState<PrayerKey[]>([...PRAYER_ORDER]);

  const autoAdvanceTimerRef = useRef<number | null>(null);
  const completedNoticeTimerRef = useRef<number | null>(null);
  const heartTimersRef = useRef<number[]>([]);

  // Sync worship prefs across app
  useEffect(() => {
    const onPrefs = () => setPrefs(loadWorshipPrefs());
    window.addEventListener('zahed:worship-prefs-changed', onPrefs);
    return () => window.removeEventListener('zahed:worship-prefs-changed', onPrefs);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
      if (completedNoticeTimerRef.current !== null) {
        window.clearTimeout(completedNoticeTimerRef.current);
      }
      heartTimersRef.current.forEach((id) => window.clearTimeout(id));
      heartTimersRef.current = [];
    };
  }, []);

  // Active prayer's ordered wird items
  const activePrayerItems = useMemo(() => {
    const raw = getWirdItemsForPrayer(state.activePrayer, state.customItems);
    const seen = new Set<string>();
    return raw.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [state.activePrayer, state.customItems]);

  // Active item inside the active prayer
  const activeItemIndex = useMemo(() => {
    const savedId = state.activeItemByPrayer[state.activePrayer];
    if (savedId) {
      const idx = activePrayerItems.findIndex((item) => item.id === savedId);
      if (idx >= 0) return idx;
    }
    // Default to first uncompleted item, or SubhanAllah if none saved yet
    const firstPending = activePrayerItems.findIndex((item) => {
      const c = state.countsByPrayer[state.activePrayer]?.[item.id] ?? 0;
      const t =
        state.targetOverridesByPrayer[state.activePrayer]?.[item.id] ?? item.effectiveTarget;
      return c < t;
    });
    return firstPending >= 0 ? firstPending : 0;
  }, [
    activePrayerItems,
    state.activeItemByPrayer,
    state.activePrayer,
    state.countsByPrayer,
    state.targetOverridesByPrayer,
  ]);

  const activeItem = activePrayerItems[activeItemIndex] || activePrayerItems[0];
  const activeIsIstighfar = useMemo(() => isIstighfarWirdItem(activeItem), [activeItem]);
  const activeIsSalawat = useMemo(
    () => !activeIsIstighfar && isSalawatWirdItem(activeItem),
    [activeItem, activeIsIstighfar]
  );

  // Automatically activate Heart Purification Mode whenever an Istighfar dhikr is selected
  useEffect(() => {
    setShowHeartCompletionBanner(false);
    if (activeIsIstighfar) {
      setTasbihVisualMode('heart');
      try {
        const alreadyPrompted = localStorage.getItem(ISTIGHFAR_PROMPTED_STORAGE_KEY);
        if (!alreadyPrompted) {
          setIstighfarModalOpen(true);
          localStorage.setItem(ISTIGHFAR_PROMPTED_STORAGE_KEY, '1');
        }
      } catch {
        // ignore
      }
    } else if (!manualHeartOverrideRef.current) {
      setTasbihVisualMode('beads');
    }
  }, [activeItem?.id, activeIsIstighfar]);

  activeItemIdRef.current = activeItem?.id;

  const activeItemSalawatOverrideId = activeItem?.id
    ? salawatOverrideByItemId[activeItem.id]
    : undefined;
  const activeItemSalawatFormula = activeItemSalawatOverrideId
    ? SALAWAT_FORMULAS.find((f) => f.id === activeItemSalawatOverrideId) || selectedSalawatFormula
    : null;

  const displayDhikrText = activeIsIstighfar
    ? selectedIstighfarFormula.textAr
    : activeIsSalawat && activeItemSalawatFormula
      ? activeItemSalawatFormula.textAr
      : activeItem?.textAr || 'سُبْحَانَ اللَّهِ';

  const displayTransliteration = activeIsIstighfar
    ? selectedIstighfarFormula.transliteration
    : activeIsSalawat && activeItemSalawatFormula
      ? activeItemSalawatFormula.transliteration
      : activeItem?.transliteration || '';

  const activeMatchingChallenge = useMemo(() => {
    const phrase = activeItem?.textAr || displayDhikrText;
    return dhikrChallenges.find((ch) => {
      if (!ch.active) return false;
      if (activeIsSalawat && ch.category === 'salawat') return true;
      if (activeIsIstighfar && ch.category === 'istighfar') return true;
      if (ch.category === 'custom' && ch.phraseMatchAr) {
        const a = normalizeArabicForMatch(phrase);
        const b = normalizeArabicForMatch(ch.phraseMatchAr);
        return Boolean(a && b && (a === b || a.includes(b) || b.includes(a)));
      }
      return false;
    });
  }, [activeIsIstighfar, activeIsSalawat, activeItem?.textAr, dhikrChallenges, displayDhikrText]);

  const getItemTarget = useCallback(
    (prayer: PrayerKey, itemId: string, defaultTarget: number) => {
      const override = state.targetOverridesByPrayer[prayer]?.[itemId];
      return typeof override === 'number' && override > 0 ? override : defaultTarget;
    },
    [state.targetOverridesByPrayer]
  );

  const getItemCount = useCallback(
    (prayer: PrayerKey, itemId: string) => state.countsByPrayer[prayer]?.[itemId] ?? 0,
    [state.countsByPrayer]
  );

  const activeTarget = activeItem
    ? getItemTarget(state.activePrayer, activeItem.id, activeItem.effectiveTarget)
    : 33;
  const rawActiveCount = activeItem ? getItemCount(state.activePrayer, activeItem.id) : 0;
  // Strictly clamp displayed count so legacy over-counted records never display e.g. 45 / 1
  const activeCount = Math.min(rawActiveCount, activeTarget);
  const remaining = Math.max(0, activeTarget - activeCount);
  const progressRatio = activeTarget > 0 ? Math.min(1, activeCount / activeTarget) : 0;

  // Challenge Mode derived state (reads exclusively from dhikrChallengeEngine — never touches Wird)
  const isChallengeMode = tasbihMode === 'challenge';
  const selectedChallenge = useMemo(() => {
    return dhikrChallenges.find((c) => c.id === activeChallengeId) || dhikrChallenges[0];
  }, [dhikrChallenges, activeChallengeId]);

  const challengeStarBadge = useMemo(
    () => (selectedChallenge ? getChallengeBadges(selectedChallenge.count)[0] : null),
    [selectedChallenge]
  );
  const challengeRemainingToStar = Math.max(
    1,
    1000 - (challengeStarBadge?.remainder ?? 0)
  );
  const challengeStarProgressRatio = selectedChallenge
    ? (selectedChallenge.count % 1000) / 1000
    : 0;
  const challengePhraseText = useMemo(() => {
    if (!selectedChallenge) return 'سُبْحَانَ اللَّهِ';
    if (selectedChallenge.category === 'salawat') return selectedSalawatFormula.textAr;
    if (selectedChallenge.category === 'istighfar') return selectedIstighfarFormula.textAr;
    return selectedChallenge.phraseMatchAr || selectedChallenge.titleAr;
  }, [selectedChallenge, selectedSalawatFormula.textAr, selectedIstighfarFormula.textAr]);
  const challengeTransliteration = useMemo(() => {
    if (!selectedChallenge) return '';
    if (selectedChallenge.category === 'salawat') return selectedSalawatFormula.transliteration;
    if (selectedChallenge.category === 'istighfar') return selectedIstighfarFormula.transliteration;
    return '';
  }, [
    selectedChallenge,
    selectedSalawatFormula.transliteration,
    selectedIstighfarFormula.transliteration,
  ]);

  // Persist to localStorage & sync with legacy daily stats key
  useEffect(() => {
    try {
      localStorage.setItem(WIRD_STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(
        LEGACY_TASBIH_SYNC_KEY,
        JSON.stringify({
          day: state.day,
          current: activeCount,
          todayTotal: state.todayTotal,
          formulaId: activeItem?.id || 'wird-subhanallah',
          target: activeTarget,
        })
      );
      window.dispatchEvent(new CustomEvent('zahed-tasbih-updated'));
    } catch {
      // ignore quota errors
    }
  }, [state, activeCount, activeItem?.id, activeTarget]);

  // Compute per-prayer completion status
  const prayerStats = useMemo(() => {
    const result = {} as Record<
      PrayerKey,
      {
        totalItems: number;
        completedItems: number;
        allWirdDone: boolean;
        anyStarted: boolean;
        prayed: boolean;
        status: 'green' | 'yellow' | 'none';
      }
    >;

    for (const prayer of PRAYER_ORDER) {
      const items = getWirdItemsForPrayer(prayer, state.customItems);
      let completedItems = 0;
      let anyStarted = false;
      for (const item of items) {
        const c = state.countsByPrayer[prayer]?.[item.id] ?? 0;
        const t = state.targetOverridesByPrayer[prayer]?.[item.id] ?? item.effectiveTarget;
        if (c > 0) anyStarted = true;
        if (c >= t) completedItems++;
      }
      const allWirdDone = items.length > 0 && completedItems === items.length;
      const prayed = Boolean(state.prayedMap[prayer] || allWirdDone);
      const status: 'green' | 'yellow' | 'none' =
        prayed && allWirdDone ? 'green' : prayed || anyStarted ? 'yellow' : 'none';

      result[prayer] = {
        totalItems: items.length,
        completedItems,
        allWirdDone,
        anyStarted,
        prayed,
        status,
      };
    }

    return result;
  }, [state.countsByPrayer, state.targetOverridesByPrayer, state.prayedMap, state.customItems]);

  const completedPrayersCount = useMemo(
    () => PRAYER_ORDER.filter((p) => prayerStats[p].status === 'green').length,
    [prayerStats]
  );

  const allFiveDailyWirdCompleted = completedPrayersCount === 5;

  // Group active prayer's items by section for the collapsible side panel
  const groupedSections = useMemo(() => {
    return SECTION_ORDER.map((sectionId) => ({
      sectionId,
      title: ui.sections[sectionId],
      items: activePrayerItems.filter((item) => item.sectionId === sectionId),
    })).filter((g) => g.items.length > 0);
  }, [activePrayerItems, ui.sections]);

  // Select a specific dhikr item in current prayer
  const selectItem = useCallback((itemId: string) => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setState((prev) => ({
      ...prev,
      activeItemByPrayer: {
        ...prev.activeItemByPrayer,
        [prev.activePrayer]: itemId,
      },
    }));
  }, []);

  // Prev / Next dhikr inside active prayer
  const handleStepItem = useCallback(
    (direction: -1 | 1) => {
      if (activePrayerItems.length === 0) return;
      const nextIdx =
        (activeItemIndex + direction + activePrayerItems.length) % activePrayerItems.length;
      selectItem(activePrayerItems[nextIdx].id);
    },
    [activeItemIndex, activePrayerItems, selectItem]
  );

  // Switch active prayer
  const handleSelectPrayer = useCallback((prayer: PrayerKey) => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    setState((prev) => ({
      ...prev,
      activePrayer: prayer,
    }));
  }, []);

  // Toggle "Prayed" mark on a prayer card
  const handleTogglePrayed = useCallback((prayer: PrayerKey, e: React.MouseEvent) => {
    e.stopPropagation();
    setState((prev) => ({
      ...prev,
      prayedMap: {
        ...prev.prayedMap,
        [prayer]: !prev.prayedMap[prayer],
      },
    }));
  }, []);

  // Core Tap Handler — called from + button, beads ring, center dial, or Heart Purification centerpiece
  const handleIncrementCount = useCallback(() => {
    if (!activeItem) return;
    unlockAudioContext();

    const prayer = state.activePrayer;
    const itemId = activeItem.id;
    const rawVal = state.countsByPrayer[prayer]?.[itemId] ?? 0;
    const targetVal = getItemTarget(prayer, itemId, activeItem.effectiveTarget);
    const currentVal = Math.min(rawVal, targetVal);
    const inHeartMode = tasbihVisualMode === 'heart';

    const canPlaySound = prefs.soundEnabled && !heartSensory.silentMode;

    // STRICT LIMIT GUARD: Never increment past the target
    if (currentVal >= targetVal) {
      if (inHeartMode) {
        setShowHeartCompletionBanner(true);
        if (canPlaySound) playHeartPurificationCompleteChime();
        if (heartSensory.gentleVibrate) triggerGentleVibration(true, [18, 40, 18]);
        return;
      }

      // Classic Beads: if autoAdvance is enabled and another dhikr is pending, jump directly to it
      if (state.autoAdvance) {
        const afterCurrent = activePrayerItems.slice(activeItemIndex + 1);
        const beforeCurrent = activePrayerItems.slice(0, activeItemIndex);
        const nextPending = [...afterCurrent, ...beforeCurrent].find((it) => {
          const c = state.countsByPrayer[prayer]?.[it.id] ?? 0;
          const t = getItemTarget(prayer, it.id, it.effectiveTarget);
          return c < t;
        });
        if (nextPending) {
          if (canPlaySound && heartSensory.beadSound) {
            playMisbahaBeadClack(1, heartSensory.beadVoice);
          }
          setState((prev) => ({
            ...prev,
            activeItemByPrayer: {
              ...prev.activeItemByPrayer,
              [prayer]: nextPending.id,
            },
          }));
          return;
        }
      }

      // Already complete (and no pending item to jump to): gently notify without exceeding target
      if (canPlaySound) playCompletionChime();
      triggerGentleVibration(heartSensory.gentleVibrate, [15, 35, 15]);
      setCompletedTapNotice(true);
      if (completedNoticeTimerRef.current !== null) {
        window.clearTimeout(completedNoticeTimerRef.current);
      }
      completedNoticeTimerRef.current = window.setTimeout(() => setCompletedTapNotice(false), 1800);
      if (rawVal > targetVal) {
        setState((prev) => ({
          ...prev,
          countsByPrayer: {
            ...prev.countsByPrayer,
            [prayer]: {
              ...(prev.countsByPrayer[prayer] || {}),
              [itemId]: targetVal,
            },
          },
        }));
      }
      return;
    }

    const nextVal = Math.min(targetVal, currentVal + 1);

    // Check if this tap completes the current dhikr or the entire prayer's wird
    const justCompletedItem = currentVal < targetVal && nextVal >= targetVal;

    // Compute if this tap finishes all items of this prayer
    let willCompleteWholePrayer = false;
    if (justCompletedItem) {
      willCompleteWholePrayer = activePrayerItems.every((it) => {
        if (it.id === itemId) return true;
        const c = state.countsByPrayer[prayer]?.[it.id] ?? 0;
        const t = getItemTarget(prayer, it.id, it.effectiveTarget);
        return c >= t;
      });
    }

    if (inHeartMode) {
      // Trigger synchronized Framer Motion droplet -> wash -> lub-dub beat -> run-off -> earth absorption
      setHeartTapSeq((s) => s + 1);

      // IMPORTANT: Invoke navigator.vibrate SYNCHRONOUSLY inside the tap gesture
      // (Android Chrome blocks vibrate() inside setTimeout). The pattern fires a gentle
      // micro-touch immediately, pauses while the droplet falls, then pulses lub-dub at ~535ms!
      if (heartSensory.gentleVibrate) {
        triggerGentleVibration(
          true,
          justCompletedItem ? [18, 515, 42, 110, 32] : [14, 520, 34, 115, 26]
        );
      }

      // t = 320ms: Droplet actually lands on the heart crown -> play REAL natural water droplet!
      if (canPlaySound && heartSensory.waterDropSound) {
        const tDrop = window.setTimeout(() => {
          playMercyWaterDroplet(nextVal, heartSensory.waterDropVoice);
        }, HEART_TAP_TIMING.DROPLET_IMPACT_MS);
        heartTimersRef.current.push(tDrop);
      }

      // t = 540ms: AFTER the water lands and begins washing the heart -> play REAL loud human lub-dub heartbeat!
      if (canPlaySound && heartSensory.heartbeatSound) {
        const tHeartbeat = window.setTimeout(() => {
          playOrganicHeartbeat(nextVal, heartSensory.heartbeatVoice);
        }, HEART_TAP_TIMING.HEARTBEAT_START_MS);
        heartTimersRef.current.push(tHeartbeat);
      }

      if (justCompletedItem) {
        // Reveal golden completion banner smoothly after final water drop + lub-dub completes
        const tComplete = window.setTimeout(() => {
          if (canPlaySound) {
            if (willCompleteWholePrayer) {
              playPrayerWirdCompleteChime();
            } else {
              playHeartPurificationCompleteChime();
            }
          }
          setShowHeartCompletionBanner(true);
        }, 960);
        heartTimersRef.current.push(tComplete);
      }
    } else {
      // Classic 33-Bead Misbaha: silky Framer Motion spring pulse (zero jarring flash!)
      setLastBeadPulse(nextVal);
      window.setTimeout(() => setLastBeadPulse(null), 260);

      void beadDialControls.start({
        scale: [1, 0.968, 1.015, 1],
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
      });
      void beadCountNumControls.start({
        scale: [1, 1.11, 1],
        transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
      });
      void tasselSwayControls.start({
        rotate: [0, 5.8, -3.6, 1.9, 0],
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
      });

      if (canPlaySound) {
        if (willCompleteWholePrayer) {
          playPrayerWirdCompleteChime();
        } else if (justCompletedItem) {
          playCompletionChime();
        } else if (heartSensory.beadSound) {
          playMisbahaBeadClack(nextVal, heartSensory.beadVoice);
        }
      }
      triggerGentleVibration(heartSensory.gentleVibrate, justCompletedItem ? [20, 45, 25] : 14);
    }

    setState((prev) => {
      const prevPrayerCounts = prev.countsByPrayer[prayer] || {};
      const nextPrayerCounts = {
        ...prevPrayerCounts,
        [itemId]: nextVal,
      };

      return {
        ...prev,
        todayTotal: prev.todayTotal + 1,
        countsByPrayer: {
          ...prev.countsByPrayer,
          [prayer]: nextPrayerCounts,
        },
        prayedMap: willCompleteWholePrayer
          ? { ...prev.prayedMap, [prayer]: true }
          : prev.prayedMap,
      };
    });

    // Accumulate seamlessly onto continuous Dhikr Challenges (Million Salawat / Million Istighfar / Custom)
    recordDhikrTapForChallenges({
      category: activeIsSalawat ? 'salawat' : activeIsIstighfar ? 'istighfar' : undefined,
      phraseAr: activeItem.textAr || displayDhikrText,
      delta: 1,
    });
    scheduleUnifiedPrefsNativeSync(undefined, 600);

    // Classic Beads only: auto-advance smoothly to the next uncompleted dhikr
    // (In Heart Mode, keep the user on the radiant golden heart & Completion Banner until they click Repeat or Next Dhikr)
    if (justCompletedItem && state.autoAdvance && !inHeartMode) {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
      autoAdvanceTimerRef.current = window.setTimeout(() => {
        const afterCurrent = activePrayerItems.slice(activeItemIndex + 1);
        const beforeCurrent = activePrayerItems.slice(0, activeItemIndex);
        const orderedCandidates = [...afterCurrent, ...beforeCurrent];
        const nextPending = orderedCandidates.find((it) => {
          const c = state.countsByPrayer[prayer]?.[it.id] ?? 0;
          const t = getItemTarget(prayer, it.id, it.effectiveTarget);
          return c < t;
        });

        if (nextPending) {
          setState((prev) => ({
            ...prev,
            activeItemByPrayer: {
              ...prev.activeItemByPrayer,
              [prayer]: nextPending.id,
            },
          }));
        }
      }, 460);
    }
  }, [
    activeItem,
    activeItemIndex,
    activePrayerItems,
    beadCountNumControls,
    beadDialControls,
    getItemTarget,
    heartSensory.beadSound,
    heartSensory.beadVoice,
    heartSensory.gentleVibrate,
    heartSensory.heartbeatSound,
    heartSensory.heartbeatVoice,
    heartSensory.silentMode,
    heartSensory.waterDropSound,
    heartSensory.waterDropVoice,
    prefs.soundEnabled,
    prefs.vibrateEnabled,
    state.activePrayer,
    state.autoAdvance,
    state.countsByPrayer,
    tasbihVisualMode,
    tasselSwayControls,
  ]);

  // Challenge Mode Tap Handler — reuses exact same bead/heart feedback, increments ONLY selected challenge (never Wird!)
  const handleChallengeTap = useCallback(() => {
    if (!selectedChallenge) return;
    const updatedChallenges = recordDirectChallengeTap(selectedChallenge.id, 1);
    const freshChallenge = updatedChallenges.find((c) => c.id === selectedChallenge.id) || null;
    setDhikrChallenges(updatedChallenges);
    const nextCount = freshChallenge ? freshChallenge.count : selectedChallenge.count + 1;
    const earnedNewStar = nextCount > 0 && nextCount % 1000 === 0;
    unlockAudioContext();
    const inHeartMode = tasbihVisualMode === 'heart';
    const canPlaySound = prefs.soundEnabled && !heartSensory.silentMode;

    if (inHeartMode) {
      setHeartTapSeq((s) => s + 1);
      if (heartSensory.gentleVibrate) {
        triggerGentleVibration(
          true,
          earnedNewStar ? [18, 515, 42, 110, 32] : [14, 520, 34, 115, 26]
        );
      }
      if (canPlaySound && heartSensory.waterDropSound) {
        const tDrop = window.setTimeout(() => {
          playMercyWaterDroplet(nextCount, heartSensory.waterDropVoice);
        }, HEART_TAP_TIMING.DROPLET_IMPACT_MS);
        heartTimersRef.current.push(tDrop);
      }
      if (canPlaySound && heartSensory.heartbeatSound) {
        const tHeartbeat = window.setTimeout(() => {
          playOrganicHeartbeat(nextCount, heartSensory.heartbeatVoice);
        }, HEART_TAP_TIMING.HEARTBEAT_START_MS);
        heartTimersRef.current.push(tHeartbeat);
      }
      if (earnedNewStar && canPlaySound) {
        const tComplete = window.setTimeout(() => {
          playHeartPurificationCompleteChime();
        }, 960);
        heartTimersRef.current.push(tComplete);
      }
    } else {
      setLastBeadPulse(nextCount);
      window.setTimeout(() => setLastBeadPulse(null), 260);
      void beadDialControls.start({
        scale: [1, 0.968, 1.015, 1],
        transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
      });
      void beadCountNumControls.start({
        scale: [1, 1.11, 1],
        transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
      });
      void tasselSwayControls.start({
        rotate: [0, 5.8, -3.6, 1.9, 0],
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
      });
      if (canPlaySound) {
        if (earnedNewStar) {
          playCompletionChime();
        } else if (heartSensory.beadSound) {
          playMisbahaBeadClack(nextCount, heartSensory.beadVoice);
        }
      }
      triggerGentleVibration(heartSensory.gentleVibrate, earnedNewStar ? [20, 45, 25] : 14);
    }

    scheduleUnifiedPrefsNativeSync(undefined, 600);
  }, [
    beadCountNumControls,
    beadDialControls,
    heartSensory.beadSound,
    heartSensory.beadVoice,
    heartSensory.gentleVibrate,
    heartSensory.heartbeatSound,
    heartSensory.heartbeatVoice,
    heartSensory.silentMode,
    heartSensory.waterDropSound,
    heartSensory.waterDropVoice,
    prefs.soundEnabled,
    selectedChallenge,
    tasbihVisualMode,
    tasselSwayControls,
  ]);

  const handleWirdTapGuarded = useCallback(() => {
    if (wirdPaused) return;
    handleIncrementCount();
  }, [wirdPaused, handleIncrementCount]);

  const effectiveTapHandler = isChallengeMode ? handleChallengeTap : handleWirdTapGuarded;

  // Reset current dhikr count
  const handleResetCurrent = useCallback(() => {
    if (!activeItem) return;
    setShowHeartCompletionBanner(false);
    setState((prev) => ({
      ...prev,
      countsByPrayer: {
        ...prev.countsByPrayer,
        [prev.activePrayer]: {
          ...(prev.countsByPrayer[prev.activePrayer] || {}),
          [activeItem.id]: 0,
        },
      },
    }));
  }, [activeItem]);

  const handleChallengeReset = useCallback(() => {
    if (!selectedChallenge) return;
    setDhikrChallenges(updateDhikrChallenge(selectedChallenge.id, { count: 0, todayCount: 0 }));
    setChallengeResetConfirm(false);
    scheduleUnifiedPrefsNativeSync(undefined, 600);
  }, [selectedChallenge]);

  const handleStepChallenge = useCallback(
    (delta: number) => {
      if (dhikrChallenges.length <= 1) return;
      const idx = dhikrChallenges.findIndex((c) => c.id === selectedChallenge?.id);
      const nextIdx = (idx + delta + dhikrChallenges.length) % dhikrChallenges.length;
      const next = dhikrChallenges[nextIdx];
      if (next) {
        setActiveChallengeId(next.id);
        setChallengeResetConfirm(false);
      }
    },
    [dhikrChallenges, selectedChallenge?.id]
  );

  // Change target for current dhikr (preset or custom)
  const handleSetTarget = useCallback(
    (newTarget: number) => {
      if (!activeItem || !Number.isFinite(newTarget) || newTarget < 1) return;
      const clamped = Math.min(100000, Math.max(1, Math.floor(newTarget)));
      setState((prev) => ({
        ...prev,
        targetOverridesByPrayer: {
          ...prev.targetOverridesByPrayer,
          [prev.activePrayer]: {
            ...(prev.targetOverridesByPrayer[prev.activePrayer] || {}),
            [activeItem.id]: clamped,
          },
        },
      }));
    },
    [activeItem]
  );

  // Add custom tasbih assigned to selected prayers
  const handleSaveCustomTasbih = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = newTasbihText.trim();
      const parsedTarget = Math.max(1, Math.min(100000, parseInt(newTasbihTarget, 10) || 33));
      const prayersToUse = newTasbihPrayers.length > 0 ? newTasbihPrayers : [...PRAYER_ORDER];
      if (!trimmed) return;

      const sharedCreated = addSharedCustomTasbih(trimmed, parsedTarget >= 100 ? 100 : 33);
      const created: CustomTasbihItem = {
        id: sharedCreated?.id || `custom-${Date.now()}`,
        textAr: trimmed,
        target: parsedTarget,
        prayers: prayersToUse,
        createdAt: sharedCreated?.createdAt || new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        customItems: prev.customItems.some((c) => c.id === created.id)
          ? prev.customItems
          : [...prev.customItems, created],
        activePrayer: prayersToUse.includes(prev.activePrayer)
          ? prev.activePrayer
          : prayersToUse[0],
        activeItemByPrayer: {
          ...prev.activeItemByPrayer,
          [prayersToUse.includes(prev.activePrayer) ? prev.activePrayer : prayersToUse[0]]:
            created.id,
        },
      }));

      setNewTasbihText('');
      setNewTasbihTarget('33');
      setNewTasbihPrayers([...PRAYER_ORDER]);
      setCustomTasbihModalOpen(false);
      scheduleUnifiedPrefsNativeSync(undefined, 300);
    },
    [newTasbihText, newTasbihTarget, newTasbihPrayers]
  );

  const handleDeleteCustomTasbih = useCallback((customId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    removeSharedCustomTasbih(customId);
    setState((prev) => ({
      ...prev,
      customItems: prev.customItems.filter((c) => c.id !== customId),
    }));
    scheduleUnifiedPrefsNativeSync(undefined, 300);
  }, []);

  const toggleSound = useCallback(() => {
    const next = { ...prefs, soundEnabled: !prefs.soundEnabled };
    setPrefs(next);
    saveWorshipPrefs(next);
  }, [prefs]);

  const syncVibratePref = useCallback(
    (enabled: boolean) => {
      const next = { ...prefs, vibrateEnabled: enabled };
      setPrefs(next);
      saveWorshipPrefs(next);
    },
    [prefs]
  );

  // Tactile press-and-release pointer bindings (ONLY on +, beads ring, and center dial)
  const tapZonePointerHandlers = {
    onPointerDown: () => setIsPressingTap(true),
    onPointerUp: () => setIsPressingTap(false),
    onPointerLeave: () => setIsPressingTap(false),
    onPointerCancel: () => setIsPressingTap(false),
  };

  // Compute how many of the 33 beads on the circular Misbaha are emerald/olive (counted)
  const BEAD_COUNT = 33;
  const filledBeads = useMemo(() => {
    if (isChallengeMode) {
      const chCount = selectedChallenge?.count ?? 0;
      if (chCount <= 0) return 0;
      const mod = chCount % 33;
      return mod === 0 ? 33 : mod;
    }
    if (activeCount <= 0) return 0;
    if (activeTarget === 33) {
      return Math.min(33, activeCount);
    }
    if (activeTarget < 33) {
      if (activeCount >= activeTarget) return 33;
      return Math.max(1, Math.round((activeCount / activeTarget) * 33));
    }
    // For larger targets (100, 1000, 10000, etc.): physical 33-bead cycle
    const mod = activeCount % 33;
    return mod === 0 ? 33 : mod;
  }, [activeCount, activeTarget, isChallengeMode, selectedChallenge?.count]);

  // 33 full circular Misbaha beads — positioned symmetrically around the braided cord (cx=200, cy=184, r=146)
  // with a subtle 16° sliding space so each bead gently glides ("تنسدل") along the cord without leaving the ring.
  const MISBAHA_CX = 200;
  const MISBAHA_CY = 184;
  const MISBAHA_R = 146;
  const MISBAHA_START_DEG = 103; // Symmetrical just past the bottom Imam at 6 o'clock (90°)
  const MISBAHA_OPEN_GAP_DEG = 16; // Natural 1-bead sliding space along the cord
  const MISBAHA_BEAD_STEP_DEG = (360 - 26 - MISBAHA_OPEN_GAP_DEG) / (BEAD_COUNT - 1); // 9.9375°

  const beadsGeometry = useMemo(
    () => Array.from({ length: BEAD_COUNT }, (_, idx) => ({ index: idx })),
    []
  );

  const formatTargetBadge = (target: number) => {
    if (target === 1) return ui.onceUnit;
    if (target <= 10) return `${formatCountDigits(target, isAr)} ${ui.timesUnit}`;
    return formatCountDigits(target, isAr);
  };

  // Side Panel JSX (shared between desktop permanent column & mobile collapsible drawer)
  const renderWirdSidePanel = (listScrollRef: React.RefObject<HTMLDivElement | null>) => (
    <aside
      className={`rounded-3xl border backdrop-blur-md transition-colors overflow-hidden flex flex-col ${
        isDark
          ? 'bg-[#092921]/85 border-[#cfa958]/35 shadow-[0_18px_45px_rgba(0,0,0,0.45)]'
          : 'bg-[#fcf9f1]/92 border-[#a88233]/35 shadow-[0_14px_38px_rgba(20,66,51,0.10)]'
      }`}
    >
      {/* Side Panel Header */}
      <div
        className={`px-4 py-3.5 border-b flex items-center justify-between gap-2 ${
          isDark ? 'border-[#cfa958]/25 bg-[#0d352a]/70' : 'border-[#a88233]/20 bg-[#f3ead6]/80'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <RosetteIcon
            className={`w-6 h-6 shrink-0 ${isDark ? 'text-[#e3c071]' : 'text-[#8e6a1f]'}`}
          />
          <h2
            className={`font-editorial text-base sm:text-lg font-bold ${
              isDark ? 'text-[#f3dc9d]' : 'text-[#134232]'
            }`}
          >
            {ui.wirdPanelTitle}
          </h2>
        </div>

        {/* Mobile close button inside drawer */}
        <button
          type="button"
          onClick={() => setMobilePanelOpen(false)}
          className={`lg:hidden p-1.5 rounded-lg transition-colors cursor-pointer ${
            isDark
              ? 'text-[#dfc484] hover:bg-white/10'
              : 'text-[#1c4f3d] hover:bg-[#1c4f3d]/10'
          }`}
          aria-label={ui.closeWirdDrawer}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Collapsible Dropdown 1: Daily Totals (الإجماليات اليومية) */}
      <div
        className={`border-b ${isDark ? 'border-[#cfa958]/20' : 'border-[#a88233]/20'}`}
      >
        <button
          type="button"
          onClick={() =>
            setTotalsOpen((v) => {
              const next = !v;
              if (next) setWirdListOpen(false);
              return next;
            })
          }
          aria-expanded={totalsOpen}
          className={`w-full px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
            isDark
              ? 'text-[#e7cf93] hover:bg-white/5'
              : 'text-[#184b3a] hover:bg-[#184b3a]/5'
          }`}
        >
          <span className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#d6ae55]" />
            <span>{ui.dailyTotalsTitle}</span>
          </span>
          <span className="flex items-center gap-2 tabular-nums">
            <span
              className={`px-2 py-0.5 rounded-md text-xs font-extrabold ${
                isDark
                  ? 'bg-[#124536] text-[#f5dd9d] border border-[#cfa958]/30'
                  : 'bg-[#e6dec9] text-[#144333] border border-[#a88233]/30'
              }`}
            >
              {formatCountDigits(state.todayTotal, isAr)}
            </span>
            {totalsOpen ? (
              <ChevronUp className="w-4 h-4 opacity-75" />
            ) : (
              <ChevronDown className="w-4 h-4 opacity-75" />
            )}
          </span>
        </button>

        {totalsOpen && (
          <div
            className={`px-4 pb-3 pt-1 grid grid-cols-3 gap-2 text-center ${
              isDark ? 'bg-[#07211a]/60' : 'bg-[#f6efe0]/70'
            }`}
          >
            <div
              className={`rounded-xl p-2 border ${
                isDark
                  ? 'bg-[#0d3429]/80 border-[#cfa958]/25'
                  : 'bg-white/80 border-[#a88233]/25'
              }`}
            >
              <div
                className={`text-base font-extrabold tabular-nums ${
                  isDark ? 'text-[#f3d68b]' : 'text-[#144333]'
                }`}
              >
                {formatCountDigits(state.todayTotal, isAr)}
              </div>
              <div
                className={`text-[10px] leading-tight mt-0.5 ${
                  isDark ? 'text-[#c9be9e]' : 'text-[#4c5e53]'
                }`}
              >
                {ui.todayTotalLabel}
              </div>
            </div>

            <div
              className={`rounded-xl p-2 border ${
                isDark
                  ? 'bg-[#0d3429]/80 border-[#cfa958]/25'
                  : 'bg-white/80 border-[#a88233]/25'
              }`}
            >
              <div
                className={`text-base font-extrabold tabular-nums ${
                  isDark ? 'text-[#4ade80]' : 'text-[#15803d]'
                }`}
              >
                {formatCountDigits(completedPrayersCount, isAr)} / {formatCountDigits(5, isAr)}
              </div>
              <div
                className={`text-[10px] leading-tight mt-0.5 ${
                  isDark ? 'text-[#c9be9e]' : 'text-[#4c5e53]'
                }`}
              >
                {ui.prayersCompletedLabel}
              </div>
            </div>

            <div
              className={`rounded-xl p-2 border ${
                isDark
                  ? 'bg-[#0d3429]/80 border-[#cfa958]/25'
                  : 'bg-white/80 border-[#a88233]/25'
              }`}
            >
              <div
                className={`text-base font-extrabold tabular-nums ${
                  isDark ? 'text-[#f3d68b]' : 'text-[#8e6a1f]'
                }`}
              >
                {formatCountDigits(prayerStats[state.activePrayer].completedItems, isAr)} /{' '}
                {formatCountDigits(prayerStats[state.activePrayer].totalItems, isAr)}
              </div>
              <div
                className={`text-[10px] leading-tight mt-0.5 ${
                  isDark ? 'text-[#c9be9e]' : 'text-[#4c5e53]'
                }`}
              >
                {ui.activePrayerProgressLabel}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Dropdown 2: Active Post-Prayer Wird Header */}
      <div className="p-3 pb-2">
        <button
          type="button"
          onClick={() =>
            setWirdListOpen((v) => {
              const next = !v;
              if (next) setTotalsOpen(false);
              return next;
            })
          }
          aria-expanded={wirdListOpen}
          className={`w-full rounded-xl px-3.5 py-2.5 border flex items-center justify-between gap-2 font-bold text-sm transition-colors cursor-pointer ${
            isDark
              ? 'bg-gradient-to-b from-[#174b3b] to-[#0f382c] border-[#cfa958]/40 text-[#f3dc9d] hover:border-[#e6c474]'
              : 'bg-gradient-to-b from-[#1a523f] to-[#123c2e] border-[#a88233]/50 text-[#faf3df] hover:brightness-105'
          }`}
        >
          <span className="flex items-center gap-2">
            <PrayerIcon prayer={state.activePrayer} className="w-4 h-4 text-[#f0cf80]" />
            <span>
              {ui.afterPrayerPrefix} {ui.prayers[state.activePrayer]}
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-xs opacity-90 tabular-nums">
            <span>
              {formatCountDigits(prayerStats[state.activePrayer].completedItems, isAr)}/
              {formatCountDigits(prayerStats[state.activePrayer].totalItems, isAr)}
            </span>
            {wirdListOpen ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>
      </div>

      {/* Scrollable 5-Section Post-Prayer Checklist */}
      {wirdListOpen && (
        <div
          ref={listScrollRef}
          className="px-3 pb-3 space-y-3 max-h-[54vh] lg:max-h-[520px] overflow-y-auto zahed-scroll-contain custom-scrollbar"
        >
          {groupedSections.map((group) => (
            <div key={group.sectionId} className="space-y-1.5">
              <div
                className={`text-xs font-extrabold px-1.5 pt-1 flex items-center justify-between ${
                  isDark ? 'text-[#e3c172]' : 'text-[#8a641b]'
                }`}
              >
                <span>{group.title}</span>
              </div>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const count = getItemCount(state.activePrayer, item.id);
                  const target = getItemTarget(state.activePrayer, item.id, item.effectiveTarget);
                  const isDone = count >= target;
                  const isSelected = activeItem?.id === item.id;

                  return (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        selectItem(item.id);
                        setMobilePanelOpen(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectItem(item.id);
                          setMobilePanelOpen(false);
                        }
                      }}
                      className={`group w-full rounded-xl px-2.5 py-2 border flex items-center justify-between gap-2 transition-all cursor-pointer ${
                        isSelected
                          ? isDark
                            ? 'bg-[#174e3c]/95 border-[#e2be6c]/80 shadow-[0_0_16px_rgba(226,190,108,0.18)]'
                            : 'bg-[#e8dfc7] border-[#9c7322] shadow-sm'
                          : isDone
                          ? isDark
                            ? 'bg-[#0d3528]/70 border-emerald-500/35 hover:border-emerald-400/60'
                            : 'bg-emerald-50/90 border-emerald-600/30 hover:border-emerald-600/50'
                          : isDark
                          ? 'bg-[#0b2d24]/60 border-[#cfa958]/15 hover:bg-[#113d30]/75 hover:border-[#cfa958]/35'
                          : 'bg-white/75 border-[#a88233]/20 hover:bg-[#f4ebd6]'
                      }`}
                    >
                      {/* Check indicator + Dhikr title */}
                      <div className="flex items-start gap-2 min-w-0 flex-1">
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                            isDone
                              ? 'bg-emerald-500 border-emerald-400 text-white shadow-[0_0_8px_rgba(34,197,94,0.45)]'
                              : isSelected
                              ? isDark
                                ? 'border-[#e8c675] bg-[#e8c675]/15'
                                : 'border-[#8f691d] bg-[#8f691d]/10'
                              : isDark
                              ? 'border-[#cfa958]/45'
                              : 'border-[#8f691d]/40'
                          }`}
                        >
                          {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div
                            className={`text-xs sm:text-[13px] leading-snug font-semibold break-words ${
                              isSelected
                                ? isDark
                                  ? 'text-[#fbf0cf]'
                                  : 'text-[#10382a]'
                                : isDone
                                ? isDark
                                  ? 'text-emerald-200/90'
                                  : 'text-emerald-900'
                                : isDark
                                ? 'text-[#e8dfc7]'
                                : 'text-[#213b31]'
                            }`}
                          >
                            {isAr ? item.shortTitleAr : item.transliteration || item.shortTitleAr}
                          </div>
                          {count > 0 && !isDone && (
                            <div
                              className={`text-[10px] font-bold mt-0.5 tabular-nums ${
                                isDark ? 'text-[#e3c172]' : 'text-[#8e6a1f]'
                              }`}
                            >
                              {formatCountDigits(count, isAr)} / {formatCountDigits(target, isAr)}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Target badge + optional delete for custom items */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums border ${
                            isDone
                              ? isDark
                                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                                : 'bg-emerald-600/15 border-emerald-600/35 text-emerald-800'
                              : isDark
                              ? 'bg-[#124234] border-[#cfa958]/35 text-[#f0d58c]'
                              : 'bg-[#efe6d0] border-[#a88233]/35 text-[#144333]'
                          }`}
                        >
                          {formatTargetBadge(target)}
                        </span>

                        {item.isCustom && (
                          <button
                            type="button"
                            onClick={(e) => handleDeleteCustomTasbih(item.id, e)}
                            aria-label="Delete"
                            className={`p-1 rounded-md opacity-70 hover:opacity-100 transition-opacity cursor-pointer ${
                              isDark
                                ? 'text-rose-300 hover:bg-rose-500/15'
                                : 'text-rose-700 hover:bg-rose-500/10'
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Custom Tasbih Button at bottom of side panel */}
      <div
        className={`p-3 pt-2 border-t ${
          isDark ? 'border-[#cfa958]/20 bg-[#07211a]/50' : 'border-[#a88233]/20 bg-[#f3ead6]/60'
        }`}
      >
        <button
          type="button"
          onClick={() => setCustomTasbihModalOpen(true)}
          className={`w-full rounded-xl py-2.5 px-3 border flex items-center justify-center gap-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            isDark
              ? 'bg-[#134234]/90 border-[#d6b261]/55 text-[#f5dc99] hover:bg-[#195443] hover:border-[#f0cf80]'
              : 'bg-[#164a38] border-[#164a38] text-[#faf4e4] hover:bg-[#1e5f48]'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>{ui.addCustomTasbihBtn}</span>
        </button>
      </div>
    </aside>
  );

  // Steady luxury primary '+' button surface

  const plusButtonStyle = isDark
    ? 'bg-gradient-to-b from-[#f3d997] via-[#d7b05c] to-[#9b7427] border-[#fff1c7] text-[#113126] shadow-[0_8px_28px_rgba(218,180,94,0.42)] hover:brightness-105'
    : 'bg-gradient-to-b from-[#15523D] via-[#0F3D2E] to-[#0A2C21] border-[#C8A24A] text-[#FAF1D6] shadow-[0_8px_24px_rgba(15,61,46,0.34)] hover:brightness-105';

  return (
    <div
      className={`relative w-full h-[100dvh] rounded-none overflow-hidden flex flex-col justify-between transition-colors ${
        isDark
          ? 'bg-[radial-gradient(ellipse_at_top,_#144335_0%,_#0a2a21_48%,_#061c16_100%)] text-[#f3ebd7]'
          : 'bg-[radial-gradient(ellipse_at_top,_#F9F6EC_0%,_#F4EFE1_55%,_#EAE2CE_100%)] text-[#0F3D2E]'
      }`}
    >
      <ArabesquePatternBg isDark={isDark} />

      {/* Fixed Single-Row Top Header — Back Arrow + «السبحة» + Single Settings Gear */}
      <div className="relative z-10 shrink-0 w-full max-w-6xl mx-auto px-2.5 sm:px-5 pt-2 sm:pt-3 pb-1">
        <header className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-1.5 sm:gap-3">
          {/* Start Side: Back Arrow */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              title={isAr ? 'رجوع' : 'Back'}
              aria-label={isAr ? 'رجوع' : 'Back'}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#0c3026]/85 border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#134234]'
                  : 'bg-[#faf4e4]/92 border-[#C8A24A]/40 text-[#0F3D2E] hover:bg-[#efe4ca]'
              }`}
            >
              {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Center Proportional Mosque Dome Plaque — unified clean "السبحة" title */}
          <div className="min-w-0 flex justify-center">
            <OrnateSanctuaryCartouche
              title={isAr ? 'السبحة' : 'Tasbih'}
              isDark={isDark}
            />
          </div>

          {/* End Side: Single Settings Gear */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={isAr ? 'الإعدادات' : 'Settings'}
              title={isAr ? 'الإعدادات' : 'Settings'}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#0c3026]/85 border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#134234]'
                  : 'bg-[#faf4e4]/92 border-[#a88233]/35 text-[#144333] hover:bg-[#efe4ca]'
              }`}
            >
              <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </header>
        <WorshipBottomNavBar activeTab="tasbih" variant="desktopTop" />
      </div>

      {/* Scrollable Middle Workspace (fits cleanly between top header and pinned bottom bar) */}
      <div
        ref={middleScrollRef}
        className="relative z-10 flex-1 min-h-0 overflow-y-auto zahed-scroll-contain w-full max-w-6xl mx-auto px-2.5 sm:px-5 py-1.5 sm:py-2.5 flex flex-col gap-2 sm:gap-3"
      >

        {/* Celebratory Banner when all 5 prayers' daily wird are complete */}
        {allFiveDailyWirdCompleted && (
          <div
            role="status"
            className={`rounded-2xl border px-4 py-3 flex items-center justify-center gap-2.5 text-center font-bold text-xs sm:text-sm shadow-lg ${
              isDark
                ? 'bg-gradient-to-r from-emerald-900/90 via-[#1b5e43]/95 to-emerald-900/90 border-[#f2d382] text-[#fef3c7]'
                : 'bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-700 border-amber-300 text-amber-50'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
            <span>{ui.allDailyWirdBanner}</span>
          </div>
        )}

        {/* =================================================================
            MAIN 2-COLUMN WORKSPACE: Collapsible Side Panel + Center Misbaha
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[370px_minmax(0,1fr)] xl:grid-cols-[400px_minmax(0,1fr)] gap-4 items-start flex-1">
          {/* Desktop Permanent Side Panel */}
          <div className="hidden lg:block">{renderWirdSidePanel(desktopWirdScrollRef)}</div>

          {/* Center Interactive Tasbih / Heart Purification Stage */}
          <section className="flex flex-col items-center justify-center gap-2 sm:gap-2.5 py-0">
            {/* ===============================================================
                CLEAN 2-MODE SWITCHER: «ورد» (Default) | «تحدي» (Challenge Mode)
               =============================================================== */}
            <div
              role="tablist"
              aria-label={isAr ? 'وضع السبحة' : 'Tasbih Mode'}
              className={`inline-flex items-center p-1 rounded-full border ${
                isDark
                  ? 'bg-[#08221A]/90 border-[#C8A24A]/45'
                  : 'bg-[#F5EEDB] border-[#C8A24A]/50 shadow-xs'
              }`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isChallengeMode}
                onClick={() => {
                  setTasbihMode('wird');
                  setDetailsBoxOpen(false);
                  setOpenDetailSub(null);
                  setChallengeResetConfirm(false);
                }}
                className={`min-w-[84px] px-4 py-1 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  !isChallengeMode
                    ? isDark
                      ? 'bg-gradient-to-b from-[#DFBC66] to-[#B6892E] text-[#082018] shadow-sm'
                      : 'bg-[#0F3D2E] text-[#FAF3DD] shadow-sm'
                    : isDark
                      ? 'text-[#DFC88E] hover:text-[#FFF3CF]'
                      : 'text-[#284E3F] hover:text-[#0F3D2E]'
                }`}
              >
                {isAr ? 'ورد' : 'Wird'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isChallengeMode}
                onClick={() => {
                  setTasbihMode('challenge');
                  setDetailsBoxOpen(false);
                  setOpenDetailSub(null);
                  setPhraseDropdownOpen(false);
                }}
                className={`min-w-[84px] px-4 py-1 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  isChallengeMode
                    ? isDark
                      ? 'bg-gradient-to-b from-[#DFBC66] to-[#B6892E] text-[#082018] shadow-sm'
                      : 'bg-[#0F3D2E] text-[#FAF3DD] shadow-sm'
                    : isDark
                      ? 'text-[#DFC88E] hover:text-[#FFF3CF]'
                      : 'text-[#284E3F] hover:text-[#0F3D2E]'
                }`}
              >
                <span>{isAr ? 'تحدي' : 'Challenge'}</span>
              </button>
            </div>

            {isChallengeMode && selectedChallenge ? (
              /* ===============================================================
                  CLEAN CHALLENGE MODE HEADER: Single-line ← Current Challenge → + Dhikr
                 =============================================================== */
              <div className="relative w-full max-w-xl">
                <div
                  className={`relative rounded-3xl border overflow-hidden px-4 sm:px-6 py-3 space-y-2 transition-all ${
                    isDark
                      ? 'bg-[#0B2E24]/92 border-[#C8A24A]/50 shadow-[0_10px_28px_rgba(0,0,0,0.34)]'
                      : 'bg-[#FAF6EB]/95 border-[#C8A24A]/55 shadow-[0_8px_24px_rgba(15,61,46,0.08)]'
                  }`}
                >
                  {/* Single slim row: ← Current Challenge Name → */}
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleStepChallenge(-1)}
                      aria-label={isAr ? 'التحدي السابق' : 'Previous Challenge'}
                      className={`w-7 h-7 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                        isDark
                          ? 'bg-[#08221A]/85 border-[#C8A24A]/35 text-[#E8CB7D] hover:border-[#F0CF80]'
                          : 'bg-[#F0E8D4] border-[#C8A24A]/40 text-[#0F3D2E] hover:bg-[#E5D7B2]'
                      }`}
                    >
                      {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                    </button>

                    <span
                      className={`text-xs sm:text-[13px] font-extrabold truncate text-center ${
                        isDark ? 'text-[#F6DF9F]' : 'text-[#0F3D2E]'
                      }`}
                    >
                      {isAr ? selectedChallenge.titleAr : selectedChallenge.titleEn}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleStepChallenge(1)}
                      aria-label={isAr ? 'التحدي التالي' : 'Next Challenge'}
                      className={`w-7 h-7 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                        isDark
                          ? 'bg-[#08221A]/85 border-[#C8A24A]/35 text-[#E8CB7D] hover:border-[#F0CF80]'
                          : 'bg-[#F0E8D4] border-[#C8A24A]/40 text-[#0F3D2E] hover:bg-[#E5D7B2]'
                      }`}
                    >
                      {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Active Challenge Dhikr Text */}
                  <div className="text-center space-y-1">
                    <p
                      dir="rtl"
                      className={`font-arabic font-bold whitespace-normal break-words ${
                        challengePhraseText.length > 160
                          ? 'text-sm sm:text-base leading-relaxed'
                          : challengePhraseText.length > 70
                            ? 'text-base sm:text-lg leading-relaxed'
                            : 'text-xl sm:text-2xl leading-snug'
                      } ${isDark ? 'text-[#FCF3DA]' : 'text-[#0F3D2E]'}`}
                    >
                      {challengePhraseText}
                    </p>
                    {!isAr && challengeTransliteration && (
                      <p
                        dir="ltr"
                        className={`text-xs font-medium ${
                          isDark ? 'text-[#DFC278]' : 'text-[#9B7526]'
                        }`}
                      >
                        {challengeTransliteration}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
            /* ===============================================================
                SLEEK ORNATE DHIKR CARD — One Big Line + One Small «٠ / ٣٣» Line
                Tapping opens the Dhikr & Formula Switcher list
               =============================================================== */
            <div className="relative w-full max-w-xl">
              <div
                className={`relative rounded-3xl border overflow-hidden transition-all ${
                  isDark
                    ? 'bg-[#0B2E24]/92 border-[#C8A24A]/50 shadow-[0_10px_28px_rgba(0,0,0,0.38)]'
                    : 'bg-[#FAF6EB]/95 border-[#C8A24A]/55 shadow-[0_8px_24px_rgba(15,61,46,0.09)]'
                }`}
              >
                {/* Inner Delicate Filigree Border Frame */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-[5px] rounded-[19px] border ${
                    isDark ? 'border-[#C8A24A]/22' : 'border-[#C8A24A]/32'
                  }`}
                />
                <RosetteIcon
                  className={`pointer-events-none absolute top-1/2 -translate-y-1/2 start-1.5 w-4 h-4 opacity-50 ${
                    isDark ? 'text-[#DFC178]' : 'text-[#C8A24A]'
                  }`}
                />
                <RosetteIcon
                  className={`pointer-events-none absolute top-1/2 -translate-y-1/2 end-1.5 w-4 h-4 opacity-50 ${
                    isDark ? 'text-[#DFC178]' : 'text-[#C8A24A]'
                  }`}
                />

                {/* Clickable Dhikr Area -> Opens Formulas / Wird Switcher */}
                <button
                  type="button"
                  onClick={() => {
                    setPhraseDropdownOpen((v) => !v);
                    setMobilePanelOpen(false);
                  }}
                  aria-expanded={phraseDropdownOpen}
                  className="relative z-10 w-full px-6 sm:px-8 pt-3 pb-2.5 flex flex-col items-center text-center gap-1 cursor-pointer focus:outline-none group"
                >
                  <span
                    dir="rtl"
                    className={`font-arabic font-bold transition-colors whitespace-normal break-words ${
                      displayDhikrText.length > 180
                        ? 'text-sm sm:text-base leading-relaxed'
                        : displayDhikrText.length > 85
                          ? 'text-base sm:text-lg leading-relaxed'
                          : displayDhikrText.length > 42
                            ? 'text-lg sm:text-xl leading-snug'
                            : displayDhikrText.length > 24
                              ? 'text-xl sm:text-2xl leading-snug'
                              : 'text-2xl sm:text-3xl leading-snug'
                    } ${isDark ? 'text-[#FCF3DA] group-hover:text-[#FFF9E8]' : 'text-[#0F3D2E] group-hover:text-[#15523D]'}`}
                  >
                    {displayDhikrText}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold tabular-nums ${
                      isDark ? 'text-[#DFC278]' : 'text-[#6B5422]'
                    }`}
                  >
                    <span>
                      {formatCountDigits(activeCount, isAr)} / {formatCountDigits(activeTarget, isAr)}
                    </span>
                    {phraseDropdownOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
              </div>

              {/* Interactive Active Tasbih Quick-Switch Dropdown */}
              {phraseDropdownOpen && (
                <div
                  className={`mt-1.5 rounded-2xl border shadow-2xl max-h-[46vh] flex flex-col overflow-hidden ${
                    isDark
                      ? 'bg-[#08241d]/98 border-[#dfb967]/55'
                      : 'bg-[#fffdf8] border-[#C8A24A]/55'
                  }`}
                >
                  <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[#cfa958]/20">
                    <span className={`text-[11px] font-extrabold ${isDark ? 'text-[#e8c673]' : 'text-[#845f18]'}`}>
                      {compactHeaderCopy.pickDhikr} • {ui.prayers[state.activePrayer]}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {activeIsSalawat && (
                        <button
                          type="button"
                          onClick={() => {
                            setPhraseDropdownOpen(false);
                            setSalawatModalOpen(true);
                          }}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${
                            isDark
                              ? 'bg-[#124536] border-[#C8A24A]/55 text-[#F6E2A8]'
                              : 'bg-[#E5E7DC] border-[#C8A24A]/50 text-[#0F3D2E]'
                          }`}
                        >
                          <ListChecks className="w-3 h-3 text-[#C8A24A]" />
                          <span>{isAr ? 'صيغ الصلاة ﷺ' : 'Formulas'}</span>
                        </button>
                      )}
                      {activeIsIstighfar && (
                        <button
                          type="button"
                          onClick={() => {
                            setPhraseDropdownOpen(false);
                            setIstighfarModalOpen(true);
                          }}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${
                            isDark
                              ? 'bg-[#124536] border-[#C8A24A]/55 text-[#F6E2A8]'
                              : 'bg-[#E5E7DC] border-[#C8A24A]/50 text-[#0F3D2E]'
                          }`}
                        >
                          <ListChecks className="w-3 h-3 text-[#C8A24A]" />
                          <span>{compactHeaderCopy.changeFormula}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setPhraseDropdownOpen(false);
                          setCustomGoalInput(String(activeTarget));
                          setCustomGoalModalOpen(true);
                        }}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${
                          isDark
                            ? 'bg-[#0c3026] border-[#cfa958]/40 text-[#f0d693]'
                            : 'bg-[#F0E8D4] border-[#C8A24A]/45 text-[#0F3D2E]'
                        }`}
                      >
                        <Target className="w-3 h-3 text-[#C8A24A]" />
                        <span>{ui.goalBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPhraseDropdownOpen(false);
                          setMobilePanelOpen(true);
                        }}
                        className={`lg:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold border cursor-pointer ${
                          isDark
                            ? 'bg-[#0c3026] border-[#cfa958]/40 text-[#f0d693]'
                            : 'bg-[#F0E8D4] border-[#C8A24A]/45 text-[#0F3D2E]'
                        }`}
                      >
                        <ListChecks className="w-3 h-3 text-[#C8A24A]" />
                        <span>{compactHeaderCopy.shortWird}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPhraseDropdownOpen(false)}
                        className={`p-1 rounded-lg cursor-pointer ${
                          isDark ? 'text-[#e8c673] hover:bg-white/10' : 'text-[#0F3D2E] hover:bg-black/5'
                        }`}
                        aria-label={isAr ? 'إغلاق' : 'Close'}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Quick Prev / Next Dhikr Row inside Picker */}
                  <div className="flex items-center justify-between gap-2 px-1">
                    <button
                      type="button"
                      onClick={() => handleStepItem(-1)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                        isDark
                          ? 'bg-[#0c3026] border-[#cfa958]/30 text-[#ebd08e]'
                          : 'bg-[#faf4e4] border-[#C8A24A]/35 text-[#0F3D2E]'
                      }`}
                    >
                      {isAr ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
                      <span>{ui.prevBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStepItem(1)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                        isDark
                          ? 'bg-[#0c3026] border-[#cfa958]/30 text-[#ebd08e]'
                          : 'bg-[#faf4e4] border-[#C8A24A]/35 text-[#0F3D2E]'
                      }`}
                    >
                      <span>{ui.nextBtn}</span>
                      {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div
                    ref={phraseDropdownScrollRef}
                    className="flex-1 min-h-0 overflow-y-auto zahed-scroll-contain custom-scrollbar p-2 space-y-1"
                  >
                    {activePrayerItems.map((item) => {
                      const c = Math.min(
                        getItemCount(state.activePrayer, item.id),
                        getItemTarget(state.activePrayer, item.id, item.effectiveTarget)
                      );
                      const t = getItemTarget(state.activePrayer, item.id, item.effectiveTarget);
                      const isDone = c >= t;
                      const isSelected = activeItem?.id === item.id;
                      const itemIsIstighfar = isIstighfarWirdItem(item);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            selectItem(item.id);
                            setPhraseDropdownOpen(false);
                          }}
                          className={`w-full rounded-xl px-3 py-2 border flex items-center justify-between gap-2 text-start transition-all cursor-pointer ${
                            isSelected
                              ? isDark
                                ? 'bg-[#16503d] border-[#f2d382] text-[#fef3d1]'
                                : 'bg-[#0F3D2E] border-[#0F3D2E] text-[#faf3de]'
                              : isDark
                              ? 'bg-[#0b2f25]/85 border-[#cfa958]/20 text-[#ece3cb] hover:border-[#cfa958]/50'
                              : 'bg-[#fcf8ee] border-[#a88233]/20 text-[#143d2e] hover:bg-[#f2e8d2]'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            {itemIsIstighfar && <TriColorHeartBadge className="w-4 h-4 shrink-0" />}
                            <span className="font-editorial text-xs sm:text-sm font-bold leading-snug break-words">
                              {itemIsIstighfar ? selectedIstighfarFormula.textAr : item.textAr}
                            </span>
                          </span>
                          <span
                            className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-extrabold tabular-nums ${
                              isDone
                                ? isSelected
                                  ? 'bg-emerald-500/30 text-emerald-100'
                                  : isDark
                                  ? 'bg-emerald-900/70 text-emerald-300'
                                  : 'bg-emerald-100 text-emerald-800'
                                : isSelected
                                ? 'bg-black/20 text-[#f8e4ae]'
                                : isDark
                                ? 'bg-[#072019] text-[#d9c79b]'
                                : 'bg-[#ece2ca] text-[#144333]'
                            }`}
                          >
                            {isDone && <Check className="w-3 h-3" />}
                            <span>
                              {formatCountDigits(c, isAr)}/{formatCountDigits(t, isAr)}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Mobile Prayer Wird Drawer directly below Dhikr card */}
              {mobilePanelOpen && (
                <div className="lg:hidden mt-2">{renderWirdSidePanel(mobileWirdScrollRef)}</div>
              )}

              {/* Subtle paused or completion status notice */}
              {wirdPaused && (
                <p
                  role="status"
                  className={`mt-1 text-center text-[11px] font-bold ${
                    isDark ? 'text-amber-300' : 'text-amber-800'
                  }`}
                >
                  {isAr
                    ? 'متوقف مؤقتاً — اضغط «استئناف» للمتابعة'
                    : 'Paused — tap Resume to continue'}
                </p>
              )}
              {!wirdPaused && completedTapNotice && tasbihVisualMode === 'beads' && (
                <p
                  role="status"
                  className={`mt-1 text-center text-[11px] font-bold ${
                    isDark ? 'text-emerald-300' : 'text-emerald-700'
                  }`}
                >
                  {isAr
                    ? '✓ تم إتمام هذا الذكر — اضغط «تصفير» أو اختر تسبيحاً من القائمة'
                    : '✓ Completed! Tap Reset or pick another dhikr above.'}
                </p>
              )}
            </div>
            )}

            {/* ===============================================================
                CENTERPIECE: CLOUD OF MERCY & HEART PURIFICATION  OR  SLIDING 33-BEAD MISBAHA
                Smooth Framer Motion AnimatePresence transition between both modes
               =============================================================== */}
            <AnimatePresence mode="wait" initial={false}>
            {tasbihVisualMode === 'heart' ? (
              <HeartPurificationStage
                key="heart-purification-stage"
                dhikrId={
                  isChallengeMode && selectedChallenge
                    ? selectedChallenge.id
                    : activeItem?.id || 'default'
                }
                isIstighfar={
                  isChallengeMode && selectedChallenge
                    ? selectedChallenge.category === 'istighfar'
                    : activeIsIstighfar
                }
                isChallengeMode={isChallengeMode}
                dhikrCloudLabel={
                  isChallengeMode && selectedChallenge
                    ? challengePhraseText
                    : (displayDhikrText || '').trim() || 'سبحان الله'
                }
                currentCount={
                  isChallengeMode && selectedChallenge
                    ? selectedChallenge.count
                    : activeCount
                }
                targetCount={
                  isChallengeMode && selectedChallenge
                    ? selectedChallenge.target
                    : activeTarget
                }
                remaining={
                  isChallengeMode && selectedChallenge
                    ? challengeRemainingToStar
                    : remaining
                }
                countDirection={isChallengeMode ? 'up' : heartSensory.countDirection}
                tapSeq={heartTapSeq}
                isDark={isDark}
                isAr={isAr}
                ofWord={ui.ofWord}
                remainingWord={
                  isChallengeMode ? (isAr ? 'للنجمة' : 'to star') : ui.remainingWord
                }
                completedWord={ui.completedWord}
                showCompletionBanner={!isChallengeMode && showHeartCompletionBanner}
                onTapHeart={effectiveTapHandler}
                onRepeat={isChallengeMode ? handleChallengeReset : handleResetCurrent}
                onNextDhikr={() => {
                  setShowHeartCompletionBanner(false);
                  if (isChallengeMode) {
                    const list = dhikrChallenges;
                    const idx = list.findIndex((c) => c.id === selectedChallenge?.id);
                    const next = list[(idx + 1 + list.length) % list.length];
                    if (next) setActiveChallengeId(next.id);
                    return;
                  }
                  handleStepItem(1);
                }}
                onDismissCompletion={() => setShowHeartCompletionBanner(false)}
                tapZonePointerHandlers={tapZonePointerHandlers}
              />
            ) : (
            <motion.div
              key="classic-beads-stage"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 210, damping: 24 }}
              className="relative w-[308px] h-[354px] sm:w-[374px] sm:h-[428px] flex items-start justify-center select-none -mt-1"
            >
              <motion.svg
                viewBox="0 0 400 462"
                animate={beadRingControls}
                className="pointer-events-none w-full h-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.34)] will-change-transform overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  {/* Dynamic Active Gemstone/Wood Counted Bead Gradient */}
                  <radialGradient id="bead-active-dark" cx="34%" cy="28%" r="72%">
                    <stop offset="0%" stopColor={activeBeadTheme.darkStops[0]} />
                    <stop offset="28%" stopColor={activeBeadTheme.darkStops[1]} />
                    <stop offset="72%" stopColor={activeBeadTheme.darkStops[2]} />
                    <stop offset="100%" stopColor={activeBeadTheme.darkStops[3]} />
                  </radialGradient>
                  <radialGradient id="bead-active-light" cx="34%" cy="28%" r="72%">
                    <stop offset="0%" stopColor={activeBeadTheme.lightStops[0]} />
                    <stop offset="30%" stopColor={activeBeadTheme.lightStops[1]} />
                    <stop offset="75%" stopColor={activeBeadTheme.lightStops[2]} />
                    <stop offset="100%" stopColor={activeBeadTheme.lightStops[3]} />
                  </radialGradient>

                  {/* Pearl Off-White Uncounted Bead (Dark mode) */}
                  <radialGradient id="bead-pearl-dark" cx="35%" cy="28%" r="70%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="38%" stopColor="#f5ebd6" />
                    <stop offset="78%" stopColor="#cbb892" />
                    <stop offset="100%" stopColor="#84704c" />
                  </radialGradient>

                  {/* Warm Alabaster/Sand Uncounted Bead (Light mode) */}
                  <radialGradient id="bead-pearl-light" cx="35%" cy="28%" r="70%">
                    <stop offset="0%" stopColor="#fffdf8" />
                    <stop offset="45%" stopColor="#eadcc0" />
                    <stop offset="82%" stopColor="#c5ae7e" />
                    <stop offset="100%" stopColor="#8e7340" />
                  </radialGradient>

                  {/* Antique Gold Metallic Gradient for Imam & Woven Silk Tassel */}
                  <linearGradient id="gold-tassel" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fff1bf" />
                    <stop offset="35%" stopColor="#e3bd66" />
                    <stop offset="70%" stopColor="#b98d35" />
                    <stop offset="100%" stopColor="#7a5717" />
                  </linearGradient>

                  {/* Braided Silk Cord Gradient */}
                  <linearGradient id="cord-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f0d384" stopOpacity="0.82" />
                    <stop offset="50%" stopColor="#c89e44" stopOpacity="0.68" />
                    <stop offset="100%" stopColor="#8f6b24" stopOpacity="0.55" />
                  </linearGradient>
                </defs>

                {/* Visible Braided Silk String Loop (clearly visible across the 32° open counting gap!) */}
                <circle
                  cx={MISBAHA_CX}
                  cy={MISBAHA_CY}
                  r={MISBAHA_R}
                  fill="none"
                  stroke="url(#cord-gold)"
                  strokeWidth="4.2"
                />
                <circle
                  cx={MISBAHA_CX}
                  cy={MISBAHA_CY}
                  r={MISBAHA_R}
                  fill="none"
                  stroke={isDark ? 'rgba(255, 241, 194, 0.52)' : 'rgba(138, 100, 26, 0.42)'}
                  strokeWidth="1.6"
                  strokeDasharray="4.5 3.5"
                />

                {/* 33-BEAD RING — Each bead glides smoothly along the exact circular cord */}
                <g className="pointer-events-none">

                  {beadsGeometry.map((bead) => {
                    const isCounted = bead.index < filledBeads;
                    const isJustPulsed =
                      lastBeadPulse !== null && bead.index === filledBeads - 1;
                    // Counted beads sit snugly on the counted side; uncounted beads wait across a gentle 16° sliding gap.
                    // Compute explicit (bx, by) on the circle so ALL 33 beads always render cleanly around the full ring!
                    const targetAngleDeg =
                      MISBAHA_START_DEG +
                      bead.index * MISBAHA_BEAD_STEP_DEG +
                      (isCounted ? 0 : MISBAHA_OPEN_GAP_DEG);
                    const targetRad = (targetAngleDeg * Math.PI) / 180;
                    const bx = MISBAHA_CX + MISBAHA_R * Math.cos(targetRad);
                    const by = MISBAHA_CY + MISBAHA_R * Math.sin(targetRad);

                    const fillId = isCounted
                      ? isDark
                        ? 'url(#bead-active-dark)'
                        : 'url(#bead-active-light)'
                      : isDark
                      ? 'url(#bead-pearl-dark)'
                      : 'url(#bead-pearl-light)';

                    return (
                      <motion.g
                        key={bead.index}
                        initial={false}
                        animate={{
                          x: bx,
                          y: by,
                          scale: isJustPulsed ? 1.05 : 1,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 210,
                          damping: 24,
                          mass: 0.78,
                        }}
                      >
                        {/* Subtle drop shadow under each bead */}
                        <circle
                          cx={1.2}
                          cy={1.8}
                          r={12.0}
                          fill="rgba(0,0,0,0.24)"
                        />
                        {/* Rich 3D Gemstone / Wood / Pearl Bead */}
                        <circle
                          cx={0}
                          cy={0}
                          r={12.2}
                          fill={fillId}
                          stroke={
                            isCounted
                              ? isDark
                                ? activeBeadTheme.strokeDark
                                : activeBeadTheme.strokeLight
                              : isDark
                              ? activeBeadTheme.strokeDark
                              : 'rgba(200, 162, 74, 0.72)'
                          }
                          strokeOpacity={isCounted ? 0.95 : 0.45}
                          strokeWidth={isCounted ? 1.25 : 0.95}
                        />
                        {/* 3D Specular Gloss Highlight */}
                        <ellipse
                          cx={-3.5}
                          cy={-3.9}
                          rx="3.5"
                          ry="2.1"
                          transform="rotate(-28 -3.5 -3.9)"
                          fill="rgba(255,255,255,0.6)"
                        />
                        {/* Subtle warm rim reflection */}
                        <circle
                          cx={2.9}
                          cy={3.6}
                          r="1.2"
                          fill="rgba(255,244,210,0.34)"
                        />
                      </motion.g>
                    );
                  })}
                </g>

                {/* NATURAL HANGING IMAM CAP & WOVEN SILK TASSEL («الشاهد والشرابة») — Straight down from 6 o'clock with gentle sway */}
                <g
                  transform={`translate(${MISBAHA_CX} ${MISBAHA_CY + MISBAHA_R})`}
                  className="pointer-events-none"
                  aria-hidden="true"
                >
                  {/* Top gold knot ring joining both ends of the braided cord */}
                  <circle cx="0" cy="0" r="6.5" fill="url(#gold-tassel)" stroke="#fff0bf" strokeWidth="0.9" />
                  <motion.g
                    animate={tasselSwayControls}
                    style={{ originX: 0.5, originY: 0 }}
                  >
                    {/* Ornate Imam Separator Bead (الشاهد) */}
                    <ellipse
                      cx="0"
                      cy="14"
                      rx="8.2"
                      ry="12.5"
                      fill="url(#gold-tassel)"
                      stroke="#fff0bf"
                      strokeWidth="0.95"
                    />
                    {/* Gemstone Collar Bead matching selected bead theme */}
                    <circle
                      cx="0"
                      cy="31"
                      r="6.2"
                      fill={isDark ? 'url(#bead-active-dark)' : 'url(#bead-active-light)'}
                      stroke="#f0cf80"
                      strokeWidth="0.9"
                    />
                    {/* Braided Gold Tassel Cuff */}
                    <rect
                      x="-5.8"
                      y="38"
                      width="11.6"
                      height="9.5"
                      rx="3.5"
                      fill="url(#gold-tassel)"
                      stroke="#7a5717"
                      strokeWidth="0.7"
                    />
                    <line x1="-5.2" y1="41" x2="5.2" y2="41" stroke="#fff3c8" strokeWidth="0.7" opacity="0.75" />
                    <line x1="-5.2" y1="44.5" x2="5.2" y2="44.5" stroke="#7a5717" strokeWidth="0.7" opacity="0.65" />

                    {/* Flowing Woven Silk Tassel Strands (Straight down naturally) */}
                    <path
                      d="M-4.2 47.5 L-17.5 112 C-9 117.5, 9 117.5, 17.5 112 L4.2 47.5 Z"
                      fill="url(#gold-tassel)"
                      opacity="0.95"
                    />
                    {/* Individual Silk Thread Highlights */}
                    <line x1="-3.2" y1="49" x2="-13.5" y2="111" stroke="#fff2c2" strokeWidth="0.7" opacity="0.62" />
                    <line x1="-1.6" y1="49" x2="-7.5" y2="114" stroke="#7d5916" strokeWidth="0.75" opacity="0.65" />
                    <line x1="0" y1="49" x2="0" y2="115" stroke="#fff7d6" strokeWidth="0.95" opacity="0.82" />
                    <line x1="1.6" y1="49" x2="7.5" y2="114" stroke="#7d5916" strokeWidth="0.75" opacity="0.65" />
                    <line x1="3.2" y1="49" x2="13.5" y2="111" stroke="#fff2c2" strokeWidth="0.7" opacity="0.62" />

                    {/* Subtle Ambient Silky Golden Sparkle Pulse */}
                    <motion.ellipse
                      cx="0"
                      cy="74"
                      rx="7"
                      ry="20"
                      fill="rgba(255, 246, 212, 0.26)"
                      animate={{ opacity: [0.14, 0.36, 0.14] }}
                      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </motion.g>
                </g>
              </motion.svg>

              {/* CLEAN FULL-RING & CENTER HTML BUTTON — Captures taps on all 33 beads & center numerals cleanly */}
              <motion.button
                type="button"
                animate={beadDialControls}
                whileTap={{ scale: 0.985 }}
                onClick={effectiveTapHandler}
                {...tapZonePointerHandlers}
                aria-label={
                  isChallengeMode && selectedChallenge
                    ? `${ui.countBtn}: ${selectedChallenge.count} ${ui.ofWord} ${selectedChallenge.target}`
                    : `${ui.countBtn}: ${activeCount} ${ui.ofWord} ${activeTarget}`
                }
                className="zahed-motion-surface absolute inset-0 w-full h-full rounded-full bg-transparent border-0 flex flex-col items-center justify-start pt-[20%] sm:pt-[21%] gap-1 px-4 cursor-pointer touch-manipulation will-change-transform"
              >
                {/* Giant Gold/Emerald Numeral with subtle spring pop */}
                <motion.span
                  animate={beadCountNumControls}
                  className={`font-editorial ${
                    isChallengeMode && (selectedChallenge?.count ?? 0) >= 10000
                      ? 'text-4xl sm:text-5xl'
                      : 'text-6xl sm:text-7xl'
                  } font-extrabold leading-none tabular-nums ${
                    isDark
                      ? 'text-[#f5da8c] drop-shadow-[0_3px_14px_rgba(243,212,133,0.34)]'
                      : 'text-[#0F3D2E] drop-shadow-[0_2px_10px_rgba(15,61,46,0.12)]'
                  }`}
                >
                  {isChallengeMode && selectedChallenge
                    ? formatCountDigits(selectedChallenge.count, isAr)
                    : formatCountDigits(
                        heartSensory.countDirection === 'down' ? remaining : activeCount,
                        isAr
                      )}
                </motion.span>

                {/* Glowing Gold Progress Bar + Smooth Framer Motion Circular Knob */}
                <div
                  className={`relative w-28 sm:w-36 h-2 rounded-full overflow-visible border mt-1 ${
                    isDark
                      ? 'bg-[#071f18]/80 border-[#cfa958]/45'
                      : 'bg-[#dfd3b5]/85 border-[#C8A24A]/45'
                  }`}
                >
                  <motion.div
                    className={`h-full rounded-full ${
                      isDark
                        ? 'bg-gradient-to-r from-[#b88930] via-[#e7c470] to-[#fff1be]'
                        : 'bg-gradient-to-r from-[#174d3b] via-[#247052] to-[#39996f]'
                    }`}
                    initial={false}
                    animate={{
                      width: `${Math.round(
                        (isChallengeMode ? challengeStarProgressRatio : progressRatio) * 100
                      )}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 170, damping: 24 }}
                  />
                  <motion.span
                    aria-hidden="true"
                    className={`absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border shadow-sm ${
                      isDark
                        ? 'bg-[#f8e4ae] border-[#8c6419]'
                        : 'bg-[#0F3D2E] border-[#f3dc9d]'
                    }`}
                    initial={false}
                    animate={{
                      [isAr ? 'right' : 'left']: `calc(${Math.round(
                        (isChallengeMode ? challengeStarProgressRatio : progressRatio) * 100
                      )}% - 7px)`,
                    }}
                    transition={{ type: 'spring', stiffness: 170, damping: 24 }}
                  />
                </div>

                {/* Single Clean Subtitle Line */}
                <span
                  className={`text-xs sm:text-sm font-bold tabular-nums mt-0.5 ${
                    !isChallengeMode && remaining === 0
                      ? isDark
                        ? 'text-emerald-300'
                        : 'text-emerald-700'
                      : isDark
                        ? 'text-[#e5cfa0]'
                        : 'text-[#6e5218]'
                  }`}
                >
                  {isChallengeMode && selectedChallenge
                    ? isAr
                      ? `باقي ${formatCountDigits(challengeRemainingToStar, true)} للنجمة`
                      : `${challengeRemainingToStar.toLocaleString()} to star`
                    : remaining === 0
                      ? ui.completedWord
                      : heartSensory.countDirection === 'down'
                        ? `${isAr ? 'متبقي من' : 'left of'} ${formatCountDigits(activeTarget, isAr)}`
                        : `${ui.ofWord} ${formatCountDigits(activeTarget, isAr)}`}
                </span>
              </motion.button>
            </motion.div>
            )}
            </AnimatePresence>

            {/* ===============================================================
                PRIMARY CONTROLS ROW: Reset | Big + | Pause / Resume
               =============================================================== */}
            <div className="flex items-center justify-center gap-6 sm:gap-10 pb-0.5">
              {isChallengeMode && selectedChallenge ? (
                <>
                  {/* Reset Challenge (2-tap safe confirmation) */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.93 }}
                    onClick={() => {
                      if (challengeResetConfirm) {
                        handleChallengeReset();
                      } else {
                        setChallengeResetConfirm(true);
                      }
                    }}
                    className="zahed-motion-surface flex flex-col items-center gap-1.5 group cursor-pointer"
                  >
                    <span
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-colors ${
                        challengeResetConfirm
                          ? 'bg-rose-600 border-rose-400 text-white'
                          : isDark
                            ? 'bg-[#0e362a]/90 border-[#cfa958]/40 text-[#e7c97e] group-hover:border-[#f0cf80]'
                            : 'bg-[#fcf8ee] border-[#C8A24A]/45 text-[#0F3D2E] group-hover:bg-[#f0e5cb]'
                      }`}
                    >
                      <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-bold ${
                        challengeResetConfirm
                          ? 'text-rose-500 dark:text-rose-300'
                          : isDark
                            ? 'text-[#e7d4a5]'
                            : 'text-[#204437]'
                      }`}
                    >
                      {challengeResetConfirm
                        ? isAr
                          ? 'تأكيد التصفير؟'
                          : 'Confirm?'
                        : isAr
                          ? 'تصفير'
                          : 'Reset'}
                    </span>
                  </motion.button>

                  {/* Main + Count Button (Challenge Mode) */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                    onClick={() => {
                      if (challengeResetConfirm) setChallengeResetConfirm(false);
                      handleChallengeTap();
                    }}
                    {...tapZonePointerHandlers}
                    className="zahed-motion-surface flex flex-col items-center gap-1.5 cursor-pointer select-none touch-manipulation"
                  >
                    <span
                      className={`w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full border-2 flex items-center justify-center transition-shadow ${plusButtonStyle}`}
                    >
                      <Plus className="w-8 h-8 sm:w-9 sm:h-9 stroke-[2.6]" />
                    </span>
                    <span
                      className={`text-sm font-extrabold ${
                        isDark ? 'text-[#f6dfa2]' : 'text-[#0F3D2E]'
                      }`}
                    >
                      {ui.countBtn}
                    </span>
                  </motion.button>

                  {/* Pause / Resume Challenge Button */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.93 }}
                    onClick={() => {
                      setChallengeResetConfirm(false);
                      setDhikrChallenges(
                        updateDhikrChallenge(selectedChallenge.id, {
                          active: !selectedChallenge.active,
                        })
                      );
                      scheduleUnifiedPrefsNativeSync(undefined, 600);
                    }}
                    className="zahed-motion-surface flex flex-col items-center gap-1.5 group cursor-pointer"
                  >
                    <span
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-colors ${
                        isDark
                          ? 'bg-[#0e362a]/90 border-[#cfa958]/40 text-[#e7c97e] group-hover:border-[#f0cf80]'
                          : 'bg-[#fcf8ee] border-[#C8A24A]/45 text-[#0F3D2E] group-hover:bg-[#f0e5cb]'
                      }`}
                    >
                      {selectedChallenge.active ? (
                        <Pause className="w-5 h-5 sm:w-6 sm:h-6" />
                      ) : (
                        <Play className="w-5 h-5 sm:w-6 sm:h-6" />
                      )}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-bold ${
                        isDark ? 'text-[#e7d4a5]' : 'text-[#204437]'
                      }`}
                    >
                      {selectedChallenge.active
                        ? isAr
                          ? 'إيقاف مؤقت'
                          : 'Pause'
                        : isAr
                          ? 'استئناف'
                          : 'Resume'}
                    </span>
                  </motion.button>
                </>
              ) : (
                <>
                  {/* Reset Button */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.93 }}
                    onClick={handleResetCurrent}
                    className="zahed-motion-surface flex flex-col items-center gap-1.5 group cursor-pointer"
                  >
                    <span
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-colors ${
                        isDark
                          ? 'bg-[#0e362a]/90 border-[#cfa958]/40 text-[#e7c97e] group-hover:border-[#f0cf80]'
                          : 'bg-[#fcf8ee] border-[#C8A24A]/45 text-[#0F3D2E] group-hover:bg-[#f0e5cb]'
                      }`}
                    >
                      <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-bold ${
                        isDark ? 'text-[#e7d4a5]' : 'text-[#204437]'
                      }`}
                    >
                      {isAr ? 'تصفير' : ui.resetBtn}
                    </span>
                  </motion.button>

                  {/* Main + Count Button */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                    onClick={handleWirdTapGuarded}
                    {...tapZonePointerHandlers}
                    className={`zahed-motion-surface flex flex-col items-center gap-1.5 cursor-pointer select-none touch-manipulation ${
                      wirdPaused ? 'opacity-65' : ''
                    }`}
                  >
                    <span
                      className={`w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full border-2 flex items-center justify-center transition-shadow ${plusButtonStyle}`}
                    >
                      <Plus className="w-8 h-8 sm:w-9 sm:h-9 stroke-[2.6]" />
                    </span>
                    <span
                      className={`text-sm font-extrabold ${
                        isDark ? 'text-[#f6dfa2]' : 'text-[#0F3D2E]'
                      }`}
                    >
                      {ui.countBtn}
                    </span>
                  </motion.button>

                  {/* Pause / Resume Wird Button */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.93 }}
                    onClick={() => setWirdPaused((p) => !p)}
                    className="zahed-motion-surface flex flex-col items-center gap-1.5 group cursor-pointer"
                  >
                    <span
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-colors ${
                        wirdPaused
                          ? 'bg-emerald-600 border-emerald-400 text-white'
                          : isDark
                            ? 'bg-[#0e362a]/90 border-[#cfa958]/40 text-[#e7c97e] group-hover:border-[#f0cf80]'
                            : 'bg-[#fcf8ee] border-[#C8A24A]/45 text-[#0F3D2E] group-hover:bg-[#f0e5cb]'
                      }`}
                    >
                      {wirdPaused ? (
                        <Play className="w-5 h-5 sm:w-6 sm:h-6" />
                      ) : (
                        <Pause className="w-5 h-5 sm:w-6 sm:h-6" />
                      )}
                    </span>
                    <span
                      className={`text-xs sm:text-sm font-bold ${
                        isDark ? 'text-[#e7d4a5]' : 'text-[#204437]'
                      }`}
                    >
                      {wirdPaused
                        ? isAr
                          ? 'استئناف'
                          : 'Resume'
                        : isAr
                          ? 'إيقاف مؤقت'
                          : 'Pause'}
                    </span>
                  </motion.button>
                </>
              )}
            </div>

            {/* ===============================================================
                SINGLE COLLAPSIBLE «تفاصيل» BOX (Starts Closed; 1 Inner Section at a Time)
               =============================================================== */}
            <div className="w-full max-w-xl pt-1">
              <div
                className={`rounded-2xl border overflow-hidden transition-colors ${
                  isDark
                    ? 'bg-[#09261E]/90 border-[#C8A24A]/35'
                    : 'bg-[#FAF6EC]/95 border-[#C8A24A]/45'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={detailsBoxOpen}
                  onClick={() => {
                    setDetailsBoxOpen((v) => {
                      if (v) setOpenDetailSub(null);
                      return !v;
                    });
                  }}
                  className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-xs sm:text-[13px] font-extrabold cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8A24A]" />
                    <span>{isAr ? 'تفاصيل' : 'Details'}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C8A24A] transition-transform duration-200 ${
                      detailsBoxOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {detailsBoxOpen && (
                  <div
                    className={`border-t divide-y ${
                      isDark
                        ? 'border-[#C8A24A]/20 divide-[#C8A24A]/18'
                        : 'border-[#C8A24A]/25 divide-[#C8A24A]/20'
                    }`}
                  >
                    {isChallengeMode && selectedChallenge ? (
                      /* Challenge Mode Details (NO counter style or bead colors here) */
                      <div className="p-3.5 space-y-3 text-xs">
                        {(() => {
                          const endDateIso = getChallengeEndDateIso(selectedChallenge);
                          const daysLeft = getChallengeRemainingDays(selectedChallenge);
                          const remainingCount = getChallengeRemainingCount(selectedChallenge);
                          const dailyPace = getChallengeDailyPace(selectedChallenge);
                          const todayCount = getChallengeTodayCount(selectedChallenge);
                          const todayRemaining = getChallengeTodayRemaining(selectedChallenge);
                          return (
                            <>
                              <div className="grid grid-cols-2 gap-2 tabular-nums">
                                <div
                                  className={`rounded-xl border p-2.5 space-y-0.5 ${
                                    isDark
                                      ? 'bg-[#071F18] border-[#C8A24A]/25'
                                      : 'bg-white/80 border-[#C8A24A]/30'
                                  }`}
                                >
                                  <span className="text-[10.5px] opacity-75 inline-flex items-center gap-1">
                                    <Calendar className="w-3 h-3 text-[#C8A24A]" />
                                    {isAr ? 'البداية والنهاية' : 'Start & End'}
                                  </span>
                                  <div className="font-bold text-[11.5px]">
                                    {(isAr
                                      ? selectedChallenge.startDateIso
                                          .replace(/-/g, '/')
                                          .replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])
                                      : selectedChallenge.startDateIso.replace(/-/g, '/'))}{' '}
                                    →{' '}
                                    {isAr
                                      ? endDateIso
                                          .replace(/-/g, '/')
                                          .replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])
                                      : endDateIso.replace(/-/g, '/')}
                                  </div>
                                  <div className="text-[10.5px] opacity-75">
                                    {isAr
                                      ? `${formatCountDigits(daysLeft, true)} يوم متبقي · المتبقي ${formatCountDigits(remainingCount, true)}`
                                      : `${daysLeft}d left · ${remainingCount.toLocaleString()} left`}
                                  </div>
                                </div>

                                <div
                                  className={`rounded-xl border p-2.5 space-y-0.5 ${
                                    isDark
                                      ? 'bg-[#071F18] border-[#C8A24A]/25'
                                      : 'bg-white/80 border-[#C8A24A]/30'
                                  }`}
                                >
                                  <span className="text-[10.5px] opacity-75">
                                    {isAr ? 'المعدل اليومي واليوم' : 'Daily Pace & Today'}
                                  </span>
                                  <div className="font-bold text-[11.5px]">
                                    {isAr
                                      ? `${formatCountDigits(dailyPace, true)} / يوم`
                                      : `${dailyPace.toLocaleString()}/day`}
                                  </div>
                                  <div className="text-[10.5px] opacity-75">
                                    {isAr
                                      ? `اليوم: ${formatCountDigits(todayCount, true)} · ${
                                          todayRemaining === 0
                                            ? 'أتممت هدف اليوم ✓'
                                            : `باقي ${formatCountDigits(todayRemaining, true)}`
                                        }`
                                      : `Today: ${todayCount} · ${todayRemaining === 0 ? 'Done ✓' : `${todayRemaining} left`}`}
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                {selectedChallenge.category === 'salawat' && (
                                  <button
                                    type="button"
                                    onClick={() => setSalawatModalOpen(true)}
                                    className={`flex-1 min-h-[36px] px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                                      isDark
                                        ? 'bg-[#113D2F] border-[#C8A24A]/45 text-[#F6DF9F]'
                                        : 'bg-[#EFE4C7] border-[#C8A24A]/50 text-[#0F3D2E]'
                                    }`}
                                  >
                                    <ListChecks className="w-3.5 h-3.5 text-[#C8A24A]" />
                                    <span>{compactHeaderCopy.changeFormula}</span>
                                  </button>
                                )}

                                {selectedChallenge.category === 'istighfar' && (
                                  <button
                                    type="button"
                                    onClick={() => setIstighfarModalOpen(true)}
                                    className={`flex-1 min-h-[36px] px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                                      isDark
                                        ? 'bg-[#113D2F] border-[#C8A24A]/45 text-[#F6DF9F]'
                                        : 'bg-[#EFE4C7] border-[#C8A24A]/50 text-[#0F3D2E]'
                                    }`}
                                  >
                                    <ListChecks className="w-3.5 h-3.5 text-[#C8A24A]" />
                                    <span>{compactHeaderCopy.changeFormula}</span>
                                  </button>
                                )}

                                <button
                                  type="button"
                                  onClick={() => {
                                    setDhikrChallenges(
                                      updateDhikrChallenge(selectedChallenge.id, {
                                        active: !selectedChallenge.active,
                                      })
                                    );
                                    scheduleUnifiedPrefsNativeSync(undefined, 600);
                                  }}
                                  className={`min-h-[36px] px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                                    isDark
                                      ? 'bg-[#071F18] border-[#C8A24A]/35 text-[#E8CB7D]'
                                      : 'bg-white border-[#C8A24A]/40 text-[#0F3D2E]'
                                  }`}
                                >
                                  {selectedChallenge.active ? (
                                    <>
                                      <Pause className="w-3.5 h-3.5" />
                                      <span>{isAr ? 'إيقاف مؤقت' : 'Pause'}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Play className="w-3.5 h-3.5" />
                                      <span>{isAr ? 'استئناف' : 'Resume'}</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    window.dispatchEvent(new Event('zahed:open-dhikr-challenge'))
                                  }
                                  className={`flex-1 min-h-[36px] px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                                    isDark
                                      ? 'bg-[#164E3B] border-[#F0CF80]/55 text-[#FCF0C8]'
                                      : 'bg-[#0F3D2E] border-[#0F3D2E] text-[#FAF3DD]'
                                  }`}
                                >
                                  <Trophy className="w-3.5 h-3.5 text-[#DFBC66]" />
                                  <span>{isAr ? 'كل التحديات' : 'All Challenges'}</span>
                                </button>
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    ) : (
                      /* Wird Mode Details — Accordion Subsections (1 open at a time) */
                      <>
                        {/* 1. Counter Style + Bead Colors + Goal */}
                        <div>
                          <button
                            type="button"
                            aria-expanded={openDetailSub === 'style'}
                            onClick={() =>
                              setOpenDetailSub((prev) => (prev === 'style' ? null : 'style'))
                            }
                            className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold cursor-pointer"
                          >
                            <span>{isAr ? 'شكل العدّاد وألوان الخرز والهدف' : 'Counter Style, Colors & Goal'}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 opacity-75 transition-transform ${
                                openDetailSub === 'style' ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {openDetailSub === 'style' && (
                            <div className="px-4 pb-3 pt-1 space-y-2.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div
                                  role="tablist"
                                  aria-label={isAr ? 'شكل العدّاد' : 'Counter Style'}
                                  className={`inline-flex items-center p-0.5 rounded-full border ${
                                    isDark
                                      ? 'bg-[#071F18] border-[#C8A24A]/40'
                                      : 'bg-[#F0E8D4] border-[#C8A24A]/45'
                                  }`}
                                >
                                  <button
                                    type="button"
                                    role="tab"
                                    aria-selected={tasbihVisualMode === 'heart'}
                                    onClick={() => {
                                      manualHeartOverrideRef.current = true;
                                      setTasbihVisualMode('heart');
                                    }}
                                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer ${
                                      tasbihVisualMode === 'heart'
                                        ? isDark
                                          ? 'bg-[#164E3B] text-[#FCF0C8]'
                                          : 'bg-[#0F3D2E] text-[#FAF3DD]'
                                        : isDark
                                          ? 'text-[#D8CFAF]'
                                          : 'text-[#244A3C]'
                                    }`}
                                  >
                                    <TriColorHeartBadge className="w-3.5 h-3.5 shrink-0" />
                                    <span>{compactHeaderCopy.heartMode}</span>
                                  </button>
                                  <button
                                    type="button"
                                    role="tab"
                                    aria-selected={tasbihVisualMode === 'beads'}
                                    onClick={() => {
                                      manualHeartOverrideRef.current = false;
                                      setTasbihVisualMode('beads');
                                    }}
                                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer ${
                                      tasbihVisualMode === 'beads'
                                        ? isDark
                                          ? 'bg-[#164E3B] text-[#FCF0C8]'
                                          : 'bg-[#0F3D2E] text-[#FAF3DD]'
                                        : isDark
                                          ? 'text-[#D8CFAF]'
                                          : 'text-[#244A3C]'
                                    }`}
                                  >
                                    <SmallBeadsIcon className="w-3.5 h-3.5 shrink-0" />
                                    <span>{isAr ? 'السبحة' : 'Beads'}</span>
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setCustomGoalInput(String(activeTarget));
                                    setCustomGoalModalOpen(true);
                                  }}
                                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                                    isDark
                                      ? 'bg-[#0C3026] border-[#C8A24A]/40 text-[#F0D693]'
                                      : 'bg-white border-[#C8A24A]/45 text-[#0F3D2E]'
                                  }`}
                                >
                                  <Target className="w-3.5 h-3.5 text-[#C8A24A]" />
                                  <span>
                                    {ui.goalBtn} ({formatCountDigits(activeTarget, isAr)})
                                  </span>
                                </button>
                              </div>

                              {/* 6 Bead Color Swatches */}
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-[11px] font-bold opacity-80">
                                  {isAr ? 'ألوان الخرز:' : 'Bead colors:'}
                                </span>
                                {BEAD_THEMES.map((themeItem) => {
                                  const selected = beadThemeId === themeItem.id;
                                  return (
                                    <button
                                      key={themeItem.id}
                                      type="button"
                                      onClick={() => {
                                        setBeadThemeId(themeItem.id);
                                        if (tasbihVisualMode !== 'beads') {
                                          manualHeartOverrideRef.current = false;
                                          setTasbihVisualMode('beads');
                                        }
                                      }}
                                      title={isAr ? themeItem.labelAr : themeItem.labelEn}
                                      aria-label={isAr ? themeItem.labelAr : themeItem.labelEn}
                                      aria-pressed={selected}
                                      className={`w-6 h-6 rounded-full transition-transform cursor-pointer border ${
                                        selected
                                          ? 'scale-110 ring-2 ring-[#C8A24A] border-white shadow-sm'
                                          : 'opacity-85 hover:opacity-100 border-white/40'
                                      }`}
                                      style={{
                                        background: `radial-gradient(circle at 32% 28%, ${themeItem.darkStops[0]}, ${themeItem.swatch} 55%, ${themeItem.darkStops[3]})`,
                                      }}
                                    />
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* 2. Daily Achievement */}
                        <div>
                          <button
                            type="button"
                            aria-expanded={openDetailSub === 'achievement'}
                            onClick={() =>
                              setOpenDetailSub((prev) =>
                                prev === 'achievement' ? null : 'achievement'
                              )
                            }
                            className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold cursor-pointer"
                          >
                            <span>{isAr ? 'إنجازي اليومي' : 'My Daily Achievement'}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 opacity-75 transition-transform ${
                                openDetailSub === 'achievement' ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {openDetailSub === 'achievement' && (
                            <div className="px-4 pb-3 pt-1 flex items-center justify-between gap-2">
                              <span className="text-[11px] opacity-80 tabular-nums">
                                {isAr
                                  ? `إجمالي تسبيحات اليوم: ${formatCountDigits(state.todayTotal, true)}`
                                  : `Today's total: ${state.todayTotal}`}
                              </span>
                              <button
                                type="button"
                                onClick={() => setAchievementOpen(true)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                                  isDark
                                    ? 'bg-[#DFBC66] text-[#082018]'
                                    : 'bg-[#0F3D2E] text-[#FAF3DD]'
                                }`}
                              >
                                {isAr ? 'عرض بطاقة الإنجاز' : 'Open Summary'}
                              </button>
                            </div>
                          )}
                        </div>

                        {/* 3. Pre-Sleep Sanctuary */}
                        <div>
                          <button
                            type="button"
                            aria-expanded={openDetailSub === 'presleep'}
                            onClick={() =>
                              setOpenDetailSub((prev) => (prev === 'presleep' ? null : 'presleep'))
                            }
                            className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold cursor-pointer"
                          >
                            <span>{isAr ? 'الخشوع قبل النوم' : 'Pre-Sleep Sanctuary'}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 opacity-75 transition-transform ${
                                openDetailSub === 'presleep' ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {openDetailSub === 'presleep' && (
                            <div className="px-4 pb-3 pt-1 flex items-center justify-between gap-2">
                              <span className="text-[11px] opacity-80">
                                {isAr
                                  ? 'أذكار النوم والسكينة الهادئة قبل الخلود للنوم'
                                  : 'Calm bedtime remembrance & reflection'}
                              </span>
                              <button
                                type="button"
                                onClick={() => setPreSleepOpen(true)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0 ${
                                  isDark
                                    ? 'bg-[#DFBC66] text-[#082018]'
                                    : 'bg-[#0F3D2E] text-[#FAF3DD]'
                                }`}
                              >
                                {isAr ? 'فتح' : 'Open'}
                              </button>
                            </div>
                          )}
                        </div>

                        {/* 4. Sound & Vibration */}
                        <div>
                          <button
                            type="button"
                            aria-expanded={openDetailSub === 'sound'}
                            onClick={() =>
                              setOpenDetailSub((prev) => (prev === 'sound' ? null : 'sound'))
                            }
                            className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-bold cursor-pointer"
                          >
                            <span>{isAr ? 'الصوت والاهتزاز' : 'Sound & Vibration'}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 opacity-75 transition-transform ${
                                openDetailSub === 'sound' ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {openDetailSub === 'sound' && (
                            <div className="px-4 pb-3 pt-1 space-y-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold opacity-85">
                                  {prefs.soundEnabled ? ui.soundOnLabel : ui.soundOffLabel}
                                </span>
                                <button
                                  type="button"
                                  onClick={toggleSound}
                                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                                    prefs.soundEnabled
                                      ? isDark
                                        ? 'bg-[#134234] border-[#cfa958]/45 text-[#f2d68d]'
                                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                                      : isDark
                                        ? 'bg-[#09241c] border-white/15 text-[#9cb1a7]'
                                        : 'bg-[#efe6d0] border-[#a88233]/25 text-[#67776e]'
                                  }`}
                                >
                                  {prefs.soundEnabled ? (
                                    <Volume2 className="w-3.5 h-3.5" />
                                  ) : (
                                    <VolumeX className="w-3.5 h-3.5" />
                                  )}
                                  <span>{prefs.soundEnabled ? (isAr ? 'مفعّل' : 'On') : isAr ? 'صامت' : 'Muted'}</span>
                                </button>
                              </div>

                              <TasbihSensorySettingsContent
                                settings={heartSensory}
                                onChange={(next) => {
                                  setHeartSensory(next);
                                  if (
                                    !next.silentMode &&
                                    (next.beadSound || next.waterDropSound || next.heartbeatSound) &&
                                    !prefs.soundEnabled
                                  ) {
                                    const updatedPrefs = { ...prefs, soundEnabled: true };
                                    setPrefs(updatedPrefs);
                                    saveWorshipPrefs(updatedPrefs);
                                  }
                                }}
                                autoAdvance={state.autoAdvance}
                                onToggleAutoAdvance={() =>
                                  setState((prev) => ({ ...prev, autoAdvance: !prev.autoAdvance }))
                                }
                                onToggleVibrateExtra={syncVibratePref}
                                isDark={isDark}
                                isAr={isAr}
                              />
                            </div>
                          )}
                        </div>

                        {/* 5. All Challenges Link */}
                        <div className="px-4 py-2.5 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold inline-flex items-center gap-1.5">
                            <Trophy className="w-3.5 h-3.5 text-[#C8A24A]" />
                            <span>{isAr ? 'تحدي المليون والتحديات' : 'Million & Dhikr Challenges'}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              window.dispatchEvent(new Event('zahed:open-dhikr-challenge'))
                            }
                            className={`px-3 py-1 rounded-lg border text-[11px] font-extrabold cursor-pointer ${
                              isDark
                                ? 'bg-[#113D2F] border-[#C8A24A]/45 text-[#F6DF9F]'
                                : 'bg-[#EFE4C7] border-[#C8A24A]/50 text-[#0F3D2E]'
                            }`}
                          >
                            {isAr ? 'كل التحديات' : 'All Challenges'}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* =================================================================
            5 PRAYER STATUS ROW (Slim & Clean at Bottom — No Challenge Card, No Color Legend)
           ================================================================= */}
        <section className="pt-1">
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {PRAYER_ORDER.map((prayer) => {
              const info = prayerStats[prayer];
              const isActive = state.activePrayer === prayer;

              return (
                <div
                  key={prayer}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectPrayer(prayer)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectPrayer(prayer);
                    }
                  }}
                  className={`relative rounded-2xl border p-2 sm:p-2.5 flex flex-col items-center justify-between gap-1 transition-all cursor-pointer select-none ${
                    isActive
                      ? isDark
                        ? 'bg-gradient-to-b from-[#2f5b3a]/90 via-[#1b4a36]/95 to-[#123629]/95 border-[#f2cf7e] shadow-[0_0_22px_rgba(242,207,126,0.28)]'
                        : 'bg-gradient-to-b from-[#1a523f] to-[#123c2e] border-[#c49b46] text-[#faf3de] shadow-md'
                      : isDark
                      ? 'bg-[#0b2e24]/85 border-[#cfa958]/28 hover:border-[#cfa958]/55'
                      : 'bg-[#fcf8ee]/92 border-[#a88233]/30 hover:bg-[#f2e8d2]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => handleTogglePrayed(prayer, e)}
                    title={info.prayed ? ui.prayedDoneBtn : ui.markPrayedBtn}
                    aria-label={`${ui.prayers[prayer]} — ${
                      info.prayed ? ui.prayedDoneBtn : ui.markPrayedBtn
                    }`}
                    className={`absolute top-1.5 end-1.5 w-5 h-5 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      info.status === 'green'
                        ? 'bg-emerald-500 border-emerald-300 text-white shadow-[0_0_10px_rgba(34,197,94,0.65)]'
                        : info.status === 'yellow'
                        ? 'bg-amber-400 border-amber-200 text-[#2b1f00] shadow-[0_0_10px_rgba(251,191,36,0.55)]'
                        : isActive && !isDark
                        ? 'bg-white/15 border-white/40 text-white/75 hover:bg-white/25'
                        : isDark
                        ? 'bg-[#072019]/80 border-[#cfa958]/40 text-[#cfa958]/60 hover:border-[#f0cf80]'
                        : 'bg-[#efe6d0] border-[#a88233]/40 text-[#8a6820]/60 hover:border-[#8a6820]'
                    }`}
                  >
                    <Check className="w-3 h-3 stroke-[3]" />
                  </button>

                  <PrayerIcon
                    prayer={prayer}
                    className={`w-5 h-5 sm:w-6 sm:h-6 mt-0.5 ${
                      isActive
                        ? 'text-[#f8dc91]'
                        : isDark
                        ? 'text-[#e3c172]'
                        : 'text-[#8c6419]'
                    }`}
                  />

                  <div
                    className={`font-editorial text-xs sm:text-sm font-bold text-center ${
                      isActive
                        ? 'text-[#fef3d1]'
                        : isDark
                        ? 'text-[#f0e5c8]'
                        : 'text-[#143d2f]'
                    }`}
                  >
                    {ui.prayers[prayer]}
                  </div>

                  {isActive ? (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold border ${
                        isDark
                          ? 'bg-[#0b271e]/80 border-[#f0cf80]/60 text-[#f8e4ae]'
                          : 'bg-[#f8e4ae]/20 border-[#f8e4ae]/55 text-[#fef3d1]'
                      }`}
                    >
                      {ui.currentBadge}
                    </span>
                  ) : (
                    <span
                      className={`text-[10px] font-bold tabular-nums ${
                        info.status === 'green'
                          ? isDark
                            ? 'text-emerald-300'
                            : 'text-emerald-700'
                          : info.status === 'yellow'
                          ? isDark
                            ? 'text-amber-300'
                            : 'text-amber-700'
                          : isDark
                          ? 'text-[#a8b8af]'
                          : 'text-[#627369]'
                      }`}
                    >
                      {formatCountDigits(info.completedItems, isAr)}/
                      {formatCountDigits(info.totalItems, isAr)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* =================================================================
          PINNED 6-ICON BOTTOM WORSHIP NAVIGATION BAR
         ================================================================= */}
      <div className="lg:hidden relative z-10 shrink-0">
        <WorshipBottomNavBar activeTab="tasbih" />
      </div>

      {/* =================================================================
          MODAL 1: UNIFIED GOAL PRESETS (٣٣ · ١٠٠ · ١٠٠٠ · ١٠٠٠٠) + CUSTOM TARGET
         ================================================================= */}
      <AnimatePresence>
        {customGoalModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[75] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4 overflow-hidden"
            onClick={() => setCustomGoalModalOpen(false)}
          >
            <motion.form
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              dir={isAr ? 'rtl' : 'ltr'}
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = parseInt(customGoalInput, 10);
                if (Number.isFinite(parsed) && parsed >= 1) {
                  handleSetTarget(parsed);
                  setCustomGoalModalOpen(false);
                }
              }}
              className={`w-full max-w-sm max-h-[90dvh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
                isDark
                  ? 'bg-[#0b2d24] border-[#dfb967]/50 text-[#f6ebd1]'
                  : 'bg-[#fcf8ee] border-[#a88233]/50 text-[#133d2e]'
              }`}
            >
              <div className="shrink-0 flex items-center justify-between px-5 pt-4 pb-3 border-b border-[#cfa958]/20">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#C8A24A]" />
                  <h3 className="font-editorial text-base sm:text-lg font-bold">
                    {isAr ? 'تحديد هدف التسبيح' : ui.customGoalTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCustomGoalModalOpen(false)}
                  className="zahed-motion-surface p-1.5 rounded-lg hover:bg-black/10 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-4">
              {/* 4 Quick Presets */}
              <div className="grid grid-cols-4 gap-2">
                {QUICK_TARGET_PRESETS.map((preset) => {
                  const isCurrent = activeTarget === preset;
                  return (
                    <motion.button
                      key={preset}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        handleSetTarget(preset);
                        setCustomGoalModalOpen(false);
                      }}
                      className={`zahed-motion-surface py-2.5 rounded-2xl text-sm font-extrabold tabular-nums border transition-colors cursor-pointer ${
                        isCurrent
                          ? isDark
                            ? 'bg-[#175340] border-[#e7c572] text-[#fcf1d2] shadow-sm'
                            : 'bg-[#0F3D2E] border-[#0F3D2E] text-[#FAF4E3] shadow-sm'
                          : isDark
                          ? 'bg-[#071f18] border-[#cfa958]/30 text-[#d9c79b] hover:border-[#e7c572]'
                          : 'bg-white border-[#C8A24A]/35 text-[#0F3D2E] hover:bg-[#f2e8d2]'
                      }`}
                    >
                      {formatCountDigits(preset, isAr)}
                    </motion.button>
                  );
                })}
              </div>

              {/* Custom Goal Number Input */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold opacity-80">
                  {isAr ? 'أو أدخل عدداً مخصصاً:' : ui.customGoalPlaceholder}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    max={100000}
                    value={customGoalInput}
                    onChange={(e) => setCustomGoalInput(e.target.value)}
                    placeholder={ui.customGoalPlaceholder}
                    className={`flex-1 rounded-xl border px-3.5 py-2 text-base font-bold tabular-nums focus:outline-none ${
                      isDark
                        ? 'bg-[#071f18] border-[#cfa958]/45 text-[#f6dfa2] focus:border-[#f3d485]'
                        : 'bg-white border-[#a88233]/45 text-[#133d2e] focus:border-[#164a38]'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`zahed-motion-surface px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer shrink-0 ${
                      isDark
                        ? 'bg-[#dfc070] text-[#0b271f] hover:brightness-105'
                        : 'bg-[#0F3D2E] text-[#faf3de] hover:bg-[#17513D]'
                    }`}
                  >
                    {ui.applyBtn}
                  </button>
                </div>
              </div>

              {/* Counting Mode + Auto-Advance inside Goal Modal too */}
              <div
                className={`pt-3 border-t space-y-2 ${
                  isDark ? 'border-[#cfa958]/22' : 'border-[#C8A24A]/28'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setHeartSensory((prev) => ({
                      ...prev,
                      countDirection: prev.countDirection === 'down' ? 'up' : 'down',
                    }))
                  }
                  className="zahed-motion-surface w-full flex items-center justify-between gap-2 text-xs font-bold cursor-pointer py-1"
                >
                  <span>{isAr ? 'العد التنازلي نحو الصفر' : 'Countdown mode'}</span>
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                      heartSensory.countDirection === 'down'
                        ? 'bg-[#0F3D2E] border-[#D4AF37] text-[#F5DC93]'
                        : isDark
                        ? 'border-[#C8A24A]/40'
                        : 'border-[#9D7B2F]/45 bg-white'
                    }`}
                  >
                    {heartSensory.countDirection === 'down' && (
                      <Check className="w-3 h-3 stroke-[3.2]" />
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({ ...prev, autoAdvance: !prev.autoAdvance }))
                  }
                  className="zahed-motion-surface w-full flex items-center justify-between gap-2 text-xs font-bold cursor-pointer py-1"
                >
                  <span>{ui.autoAdvanceLabel}</span>
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                      state.autoAdvance
                        ? 'bg-[#0F3D2E] border-[#D4AF37] text-[#F5DC93]'
                        : isDark
                        ? 'border-[#C8A24A]/40'
                        : 'border-[#9D7B2F]/45 bg-white'
                    }`}
                  >
                    {state.autoAdvance && <Check className="w-3 h-3 stroke-[3.2]" />}
                  </span>
                </button>
              </div>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =================================================================
          MODAL 2: ADD CUSTOM TASBIH & ASSIGN TO SPECIFIC OR ALL 5 PRAYERS
         ================================================================= */}
      {customTasbihModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-hidden"
          onClick={() => setCustomTasbihModalOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveCustomTasbih}
            className={`w-full max-w-md max-h-[90dvh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
              isDark
                ? 'bg-[#0b2d24] border-[#dfb967]/50 text-[#f6ebd1]'
                : 'bg-[#fcf8ee] border-[#a88233]/50 text-[#133d2e]'
            }`}
          >
            <div className="shrink-0 flex items-center justify-between px-5 sm:px-6 pt-4 pb-3 border-b border-[#cfa958]/20">
              <h3 className="font-editorial text-lg sm:text-xl font-bold">
                {ui.addCustomModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setCustomTasbihModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-black/10 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">

            <div className="space-y-1.5">
              <label className="block text-xs font-bold opacity-85">{ui.customTextLabel}</label>
              <textarea
                rows={2}
                required
                value={newTasbihText}
                onChange={(e) => setNewTasbihText(e.target.value)}
                placeholder={ui.customTextPlaceholder}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-semibold focus:outline-none ${
                  isDark
                    ? 'bg-[#071f18] border-[#cfa958]/45 text-[#f6ebd1] focus:border-[#f3d485]'
                    : 'bg-white border-[#a88233]/45 text-[#133d2e] focus:border-[#164a38]'
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold opacity-85">{ui.customTargetLabel}</label>
              <input
                type="number"
                min={1}
                max={100000}
                required
                value={newTasbihTarget}
                onChange={(e) => setNewTasbihTarget(e.target.value)}
                className={`w-full rounded-xl border px-3.5 py-2 text-sm font-bold tabular-nums focus:outline-none ${
                  isDark
                    ? 'bg-[#071f18] border-[#cfa958]/45 text-[#f6dfa2]'
                    : 'bg-white border-[#a88233]/45 text-[#133d2e]'
                }`}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold opacity-85">{ui.assignPrayersLabel}</label>
                <button
                  type="button"
                  onClick={() => setNewTasbihPrayers([...PRAYER_ORDER])}
                  className={`text-[11px] font-bold underline cursor-pointer ${
                    isDark ? 'text-[#f0cf80]' : 'text-[#164a38]'
                  }`}
                >
                  {ui.allFivePrayersBtn}
                </button>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {PRAYER_ORDER.map((p) => {
                  const selected = newTasbihPrayers.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() =>
                        setNewTasbihPrayers((prev) =>
                          prev.includes(p)
                            ? prev.length > 1
                              ? prev.filter((x) => x !== p)
                              : prev
                            : [...prev, p]
                        )
                      }
                      className={`py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        selected
                          ? isDark
                            ? 'bg-[#1a5642] border-[#f0cf80] text-[#f8e4ae]'
                            : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                          : isDark
                          ? 'bg-[#071f18] border-[#cfa958]/25 text-[#a9bdb2]'
                          : 'bg-white border-[#a88233]/30 text-[#4c5e53]'
                      }`}
                    >
                      {ui.prayers[p]}
                    </button>
                  );
                })}
              </div>
            </div>

            </div>

            <div className="shrink-0 flex items-center justify-end gap-2 px-5 sm:px-6 py-3 border-t border-[#cfa958]/20">
              <button
                type="button"
                onClick={() => setCustomTasbihModalOpen(false)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                  isDark ? 'bg-white/10 hover:bg-white/15' : 'bg-black/5 hover:bg-black/10'
                }`}
              >
                {ui.cancelBtn}
              </button>
              <button
                type="submit"
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                  isDark
                    ? 'bg-[#dfc070] text-[#0b271f] hover:brightness-105'
                    : 'bg-[#164a38] text-[#faf3de] hover:bg-[#1e5f48]'
                }`}
              >
                {ui.saveCustomBtn}
              </button>
            </div>
          </form>
        </div>
      )}
      <IstighfarFormulaModal
        open={istighfarModalOpen}
        selectedId={istighfarFormulaId}
        onSelect={handleSelectIstighfarFormula}
        onClose={() => setIstighfarModalOpen(false)}
        isDark={isDark}
        isAr={isAr}
      />
      <SalawatFormulaModal
        open={salawatModalOpen}
        selectedId={activeItemSalawatOverrideId || salawatFormulaId}
        onSelect={handleSelectSalawatFormula}
        hasItemOverride={Boolean(activeItemSalawatOverrideId)}
        onResetToOriginal={handleResetSalawatOverrideForActiveItem}
        onClose={() => setSalawatModalOpen(false)}
        isDark={isDark}
        isAr={isAr}
      />
      <WorshipCitySettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        tasbihSensory={{
          settings: heartSensory,
          onChange: (next) => {
            setHeartSensory(next);
            if (
              !next.silentMode &&
              (next.beadSound || next.waterDropSound || next.heartbeatSound) &&
              !prefs.soundEnabled
            ) {
              const updatedPrefs = { ...prefs, soundEnabled: true };
              setPrefs(updatedPrefs);
              saveWorshipPrefs(updatedPrefs);
            }
          },
          autoAdvance: state.autoAdvance,
          onToggleAutoAdvance: () =>
            setState((prev) => ({ ...prev, autoAdvance: !prev.autoAdvance })),
          onToggleVibrateExtra: syncVibratePref,
        }}
        onOpenAchievement={() => setAchievementOpen(true)}
        onOpenPreSleep={() => setPreSleepOpen(true)}
      />
      <DailyAchievementModal
        open={achievementOpen}
        onClose={() => setAchievementOpen(false)}
        onOpenPreSleep={() => {
          setAchievementOpen(false);
          setPreSleepOpen(true);
        }}
      />
      <PreSleepSanctuaryModal open={preSleepOpen} onClose={() => setPreSleepOpen(false)} />
    </div>
  );
};
