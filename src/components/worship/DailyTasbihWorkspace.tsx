import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Home,
  ListChecks,
  Moon,
  Plus,
  RotateCcw,
  Settings,
  Sun,
  Sunrise,
  Sunset,
  Target,
  Trash2,
  Vibrate,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  formatCountDigits,
  getWirdItemsForPrayer,
  PRAYER_ORDER,
  TASBIH_UI_STRINGS,
  type CustomTasbihItem,
  type PrayerKey,
  type WirdSectionId,
} from '../../data/dailyTasbihWirdData';
import {
  loadWorshipPrefs,
  playCompletionChime,
  playMisbahaBeadClack,
  playPrayerWirdCompleteChime,
  saveWorshipPrefs,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';
import { WorshipBottomNavBar } from './WorshipBottomNavBar';
import { OrnateSanctuaryCartouche, WorshipCitySettingsModal } from './WorshipSanctuaryShell';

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
  'after_salam',
  'tasbih_hundred',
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

  // Collapsible UI panels (Side panel on mobile, Daily Totals dropdown, Post-Prayer Wird dropdown)
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const [totalsOpen, setTotalsOpen] = useState(false);
  const [wirdListOpen, setWirdListOpen] = useState(true);
  const [goalBarHighlight, setGoalBarHighlight] = useState(false);

  // Press-and-release tactile color flash state (strictly on + button, beads ring, and center dial)
  const [isPressingTap, setIsPressingTap] = useState(false);
  const [lastBeadPulse, setLastBeadPulse] = useState<number | null>(null);
  const [completedTapNotice, setCompletedTapNotice] = useState(false);

  // Interactive Misbaha Bead Color Themes (6 rich gemstone/wood palettes + auto-cycle mode)
  type BeadThemeId = 'emerald' | 'amber' | 'ruby' | 'sapphire' | 'oud' | 'amethyst';
  const BEAD_THEME_STORAGE_KEY = 'zahed_tasbih_bead_theme_v1';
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
      id: 'emerald',
      labelAr: 'زمردي',
      labelEn: 'Emerald',
      swatch: '#228b54',
      darkStops: ['#8ce6b0', '#2f8f59', '#125030', '#072917'],
      lightStops: ['#6ed499', '#227348', '#12472b', '#092818'],
      strokeDark: 'rgba(182, 245, 207, 0.38)',
      strokeLight: 'rgba(20, 82, 50, 0.45)',
    },
    {
      id: 'amber',
      labelAr: 'كهرمان',
      labelEn: 'Amber',
      swatch: '#d99126',
      darkStops: ['#ffe9a6', '#e09d32', '#995b12', '#4a2805'],
      lightStops: ['#ffd77a', '#c97e1c', '#82490b', '#422204'],
      strokeDark: 'rgba(255, 232, 166, 0.45)',
      strokeLight: 'rgba(130, 73, 11, 0.45)',
    },
    {
      id: 'ruby',
      labelAr: 'عقيق',
      labelEn: 'Agate',
      swatch: '#b82942',
      darkStops: ['#ff9fb0', '#c7334e', '#751529', '#380712'],
      lightStops: ['#f2798f', '#ab243e', '#691223', '#360711'],
      strokeDark: 'rgba(255, 179, 193, 0.42)',
      strokeLight: 'rgba(117, 21, 41, 0.45)',
    },
    {
      id: 'sapphire',
      labelAr: 'لازورد',
      labelEn: 'Sapphire',
      swatch: '#2563b8',
      darkStops: ['#9ec8ff', '#2e72cf', '#143c7a', '#081b3d'],
      lightStops: ['#7eb2f5', '#215db0', '#12366b', '#091b3b'],
      strokeDark: 'rgba(166, 208, 255, 0.42)',
      strokeLight: 'rgba(20, 60, 122, 0.45)',
    },
    {
      id: 'oud',
      labelAr: 'خشب العود',
      labelEn: 'Oud Wood',
      swatch: '#7c4d2b',
      darkStops: ['#e0b089', '#945d36', '#543118', '#291509'],
      lightStops: ['#cfa07a', '#824f2c', '#4d2c15', '#261308'],
      strokeDark: 'rgba(232, 189, 152, 0.4)',
      strokeLight: 'rgba(84, 49, 24, 0.48)',
    },
    {
      id: 'amethyst',
      labelAr: 'جمشت',
      labelEn: 'Amethyst',
      swatch: '#7b3fa8',
      darkStops: ['#dfb3ff', '#8c4bbd', '#4d2270', '#240c38'],
      lightStops: ['#c994f0', '#773ca3', '#451d66', '#210b33'],
      strokeDark: 'rgba(224, 184, 255, 0.42)',
      strokeLight: 'rgba(77, 34, 112, 0.45)',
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

  const [autoCycleBeads, setAutoCycleBeads] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(BEAD_THEME_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { auto?: boolean };
        if (typeof parsed.auto === 'boolean') return parsed.auto;
      }
    } catch {
      // ignore
    }
    return true;
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        BEAD_THEME_STORAGE_KEY,
        JSON.stringify({ id: beadThemeId, auto: autoCycleBeads })
      );
    } catch {
      // ignore
    }
  }, [beadThemeId, autoCycleBeads]);

  const activeBeadTheme =
    BEAD_THEMES.find((t) => t.id === beadThemeId) || BEAD_THEMES[0];

  const cycleNextBeadTheme = useCallback(() => {
    const order: BeadThemeId[] = ['emerald', 'amber', 'ruby', 'sapphire', 'oud', 'amethyst'];
    setBeadThemeId((prev) => {
      const idx = order.indexOf(prev);
      return order[(idx + 1) % order.length];
    });
  }, []);

  // Custom Goal Modal
  const [customGoalModalOpen, setCustomGoalModalOpen] = useState(false);
  const [customGoalInput, setCustomGoalInput] = useState('');

  // Unified Worship Settings Modal
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Quick Tasbih Phrase Dropdown (opened by tapping the active Tasbih phrase pill)
  const [phraseDropdownOpen, setPhraseDropdownOpen] = useState(false);

  // Short localized labels for the compact side-by-side header row (all 9 locales)
  const compactHeaderCopy = useMemo(() => {
    const map: Record<AppLocale, { shortWird: string; autoColor: string; autoSwitch: string; pickDhikr: string }> = {
      ar: { shortWird: 'أوراد الصلوات', autoColor: 'تلوين تلقائي', autoSwitch: 'تبديل تلقائي', pickDhikr: 'اختر التسبيح' },
      en: { shortWird: 'Prayer Wird', autoColor: 'Auto Color', autoSwitch: 'Auto Switch', pickDhikr: 'Choose Tasbih' },
      fr: { shortWird: 'Wird prières', autoColor: 'Couleur auto', autoSwitch: 'Passage auto', pickDhikr: 'Choisir Tasbih' },
      es: { shortWird: 'Wird diario', autoColor: 'Color auto', autoSwitch: 'Cambio auto', pickDhikr: 'Elegir Tasbih' },
      de: { shortWird: 'Gebets-Wird', autoColor: 'Auto-Farbe', autoSwitch: 'Auto-Wechsel', pickDhikr: 'Tasbih wählen' },
      tr: { shortWird: 'Namaz Virdleri', autoColor: 'Oto Renk', autoSwitch: 'Oto Geçiş', pickDhikr: 'Tesbih Seç' },
      id: { shortWird: 'Wirid Salat', autoColor: 'Warna Oto', autoSwitch: 'Pindah Oto', pickDhikr: 'Pilih Tasbih' },
      it: { shortWird: 'Wird preghiere', autoColor: 'Colore auto', autoSwitch: 'Cambio auto', pickDhikr: 'Scegli Tasbih' },
      nl: { shortWird: 'Gebeds-wird', autoColor: 'Auto kleur', autoSwitch: 'Auto wissel', pickDhikr: 'Kies Tasbih' },
    };
    return map[locale] || map.en;
  }, [locale]);

  // Custom Tasbih Modal
  const [customTasbihModalOpen, setCustomTasbihModalOpen] = useState(false);
  const [newTasbihText, setNewTasbihText] = useState('');
  const [newTasbihTarget, setNewTasbihTarget] = useState('33');
  const [newTasbihPrayers, setNewTasbihPrayers] = useState<PrayerKey[]>([...PRAYER_ORDER]);

  const autoAdvanceTimerRef = useRef<number | null>(null);
  const completedNoticeTimerRef = useRef<number | null>(null);

  // Sync worship prefs across app
  useEffect(() => {
    const onPrefs = () => setPrefs(loadWorshipPrefs());
    window.addEventListener('zahed:worship-prefs-changed', onPrefs);
    return () => window.removeEventListener('zahed:worship-prefs-changed', onPrefs);
  }, []);

  // Cleanup auto-advance timer on unmount
  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, []);

  // Active prayer's ordered wird items
  const activePrayerItems = useMemo(
    () => getWirdItemsForPrayer(state.activePrayer, state.customItems),
    [state.activePrayer, state.customItems]
  );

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

  // Core Tap Handler — strictly called ONLY from + button, beads ring, or center dial
  const handleIncrementCount = useCallback(() => {
    if (!activeItem) return;
    unlockAudioContext();

    const prayer = state.activePrayer;
    const itemId = activeItem.id;
    const rawVal = state.countsByPrayer[prayer]?.[itemId] ?? 0;
    const targetVal = getItemTarget(prayer, itemId, activeItem.effectiveTarget);
    const currentVal = Math.min(rawVal, targetVal);

    // STRICT LIMIT GUARD: Never increment past the target (e.g. never count 2, 38, 45 on a 1-time dhikr!)
    if (currentVal >= targetVal) {
      // If autoAdvance is enabled and another dhikr in this prayer is still pending, jump directly to it
      if (state.autoAdvance) {
        const afterCurrent = activePrayerItems.slice(activeItemIndex + 1);
        const beforeCurrent = activePrayerItems.slice(0, activeItemIndex);
        const nextPending = [...afterCurrent, ...beforeCurrent].find((it) => {
          const c = state.countsByPrayer[prayer]?.[it.id] ?? 0;
          const t = getItemTarget(prayer, it.id, it.effectiveTarget);
          return c < t;
        });
        if (nextPending) {
          if (prefs.soundEnabled) playMisbahaBeadClack(1);
          if (autoCycleBeads) cycleNextBeadTheme();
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
      if (prefs.soundEnabled) playCompletionChime();
      triggerGentleVibration(prefs.vibrateEnabled, [15, 35, 15]);
      setCompletedTapNotice(true);
      if (completedNoticeTimerRef.current !== null) {
        window.clearTimeout(completedNoticeTimerRef.current);
      }
      completedNoticeTimerRef.current = window.setTimeout(() => setCompletedTapNotice(false), 1800);
      // Also sanitize legacy over-counted storage value back to targetVal if needed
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

    // Pulse animation on the newly flipped bead
    setLastBeadPulse(nextVal);
    window.setTimeout(() => setLastBeadPulse(null), 190);

    // Check if this tap completes the current dhikr or the entire prayer's wird
    const justCompletedItem = currentVal < targetVal && nextVal >= targetVal;
    const completedCycleOf33 = nextVal > 0 && nextVal % 33 === 0 && nextVal < targetVal;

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

    if (prefs.soundEnabled) {
      if (willCompleteWholePrayer) {
        playPrayerWirdCompleteChime();
      } else if (justCompletedItem) {
        playCompletionChime();
      } else {
        playMisbahaBeadClack(nextVal);
      }
    }

    triggerGentleVibration(prefs.vibrateEnabled, justCompletedItem ? [20, 45, 25] : 14);

    // Auto-cycle bead gemstone color smoothly on completing a 33-bead round
    if (autoCycleBeads && completedCycleOf33) {
      cycleNextBeadTheme();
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
        // Completing a prayer's post-prayer wird naturally marks that prayer as prayed
        prayedMap: willCompleteWholePrayer
          ? { ...prev.prayedMap, [prayer]: true }
          : prev.prayedMap,
      };
    });

    // Auto-advance smoothly to the next uncompleted dhikr in this prayer's wird
    if (justCompletedItem && state.autoAdvance) {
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
          if (autoCycleBeads) cycleNextBeadTheme();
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
    autoCycleBeads,
    cycleNextBeadTheme,
    getItemTarget,
    prefs.soundEnabled,
    prefs.vibrateEnabled,
    state.activePrayer,
    state.autoAdvance,
    state.countsByPrayer,
  ]);

  // Reset current dhikr count
  const handleResetCurrent = useCallback(() => {
    if (!activeItem) return;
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

      const created: CustomTasbihItem = {
        id: `custom-${Date.now()}`,
        textAr: trimmed,
        target: parsedTarget,
        prayers: prayersToUse,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        customItems: [...prev.customItems, created],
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
    },
    [newTasbihText, newTasbihTarget, newTasbihPrayers]
  );

  const handleDeleteCustomTasbih = useCallback((customId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setState((prev) => ({
      ...prev,
      customItems: prev.customItems.filter((c) => c.id !== customId),
    }));
  }, []);

  const toggleSound = useCallback(() => {
    const next = { ...prefs, soundEnabled: !prefs.soundEnabled };
    setPrefs(next);
    saveWorshipPrefs(next);
  }, [prefs]);

  const toggleVibrate = useCallback(() => {
    const next = { ...prefs, vibrateEnabled: !prefs.vibrateEnabled };
    setPrefs(next);
    saveWorshipPrefs(next);
  }, [prefs]);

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
  }, [activeCount, activeTarget]);

  // 33 circular bead coordinates around center (200, 200), starting from top-right (near the gold Imam) and flowing clockwise
  const beadsGeometry = useMemo(() => {
    const cx = 200;
    const cy = 200;
    const radius = 156;
    const startAngleDeg = -56; // Start right next to the ornate Imam & tassel at upper-right
    return Array.from({ length: BEAD_COUNT }, (_, idx) => {
      const angleDeg = startAngleDeg + (idx * 360) / BEAD_COUNT;
      const rad = (angleDeg * Math.PI) / 180;
      return {
        index: idx,
        x: cx + radius * Math.cos(rad),
        y: cy + radius * Math.sin(rad),
        angleDeg,
      };
    });
  }, []);

  const formatTargetBadge = (target: number) => {
    if (target === 1) return ui.onceUnit;
    if (target <= 10) return `${formatCountDigits(target, isAr)} ${ui.timesUnit}`;
    return formatCountDigits(target, isAr);
  };

  // Side Panel JSX (shared between desktop permanent column & mobile collapsible drawer)
  const renderWirdSidePanel = () => (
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
          onClick={() => setTotalsOpen((v) => !v)}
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
          onClick={() => setWirdListOpen((v) => !v)}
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
        <div className="px-3 pb-3 space-y-3 max-h-[54vh] lg:max-h-[520px] overflow-y-auto custom-scrollbar">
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
                            className={`text-xs sm:text-[13px] leading-snug font-semibold line-clamp-2 ${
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

  // Tactile Press-and-Release surface classes (Olive/Emerald <-> Warm Sand/Gold)
  const centerDialSurfaceStyle = isPressingTap
    ? isDark
      ? 'bg-gradient-to-b from-[#d8b464] via-[#c49b46] to-[#9b762a] border-[#fff0be] shadow-[0_0_38px_rgba(232,197,114,0.65)] scale-[0.985]'
      : 'bg-gradient-to-b from-[#174d3b] via-[#134031] to-[#0c2d22] border-[#e8c673] shadow-[0_0_28px_rgba(20,74,56,0.45)] scale-[0.985]'
    : isDark
    ? 'bg-gradient-to-b from-[#123d31] via-[#0c2e24] to-[#08221a] border-[#d9b667] shadow-[inset_0_2px_20px_rgba(0,0,0,0.5),0_12px_30px_rgba(0,0,0,0.45)]'
    : 'bg-gradient-to-b from-[#fcf8ee] via-[#f4ebd6] to-[#e8dcbf] border-[#9e7724] shadow-[inset_0_2px_14px_rgba(158,119,36,0.12),0_10px_28px_rgba(20,66,51,0.16)]';

  const plusButtonStyle = isPressingTap
    ? isDark
      ? 'bg-gradient-to-b from-[#1f6b47] to-[#12452d] border-[#6ee7b7] text-[#ecfdf5] shadow-[0_0_26px_rgba(52,211,153,0.55)] scale-95'
      : 'bg-gradient-to-b from-[#e4c274] to-[#be943d] border-[#8b6318] text-[#102d22] shadow-[0_0_24px_rgba(190,148,61,0.5)] scale-95'
    : isDark
    ? 'bg-gradient-to-b from-[#f3d997] via-[#d7b05c] to-[#9b7427] border-[#fff1c7] text-[#113126] shadow-[0_8px_28px_rgba(218,180,94,0.42)] hover:brightness-105'
    : 'bg-gradient-to-b from-[#1d5c45] via-[#154836] to-[#0f3427] border-[#cfa752] text-[#faf1d6] shadow-[0_8px_24px_rgba(21,72,54,0.32)] hover:brightness-105';

  return (
    <div
      className={`relative w-full h-[100dvh] rounded-none overflow-hidden flex flex-col justify-between transition-colors ${
        isDark
          ? 'bg-[radial-gradient(ellipse_at_top,_#144335_0%,_#0a2a21_48%,_#061c16_100%)] text-[#f3ebd7]'
          : 'bg-[radial-gradient(ellipse_at_top,_#fdfaf2_0%,_#f3ead6_55%,_#e8dcbf_100%)] text-[#14372b]'
      }`}
    >
      <ArabesquePatternBg isDark={isDark} />

      {/* Fixed Single-Row Top Header */}
      <div className="relative z-10 shrink-0 w-full max-w-6xl mx-auto px-2.5 sm:px-5 pt-2 sm:pt-3 pb-1">
        <header className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-1.5 sm:gap-3">
          {/* Start Side: Home + Prev */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              aria-label={isAr ? 'الرئيسية' : 'Home'}
              title={isAr ? 'الرئيسية' : 'Home'}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#0c3026]/85 border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#134234]'
                  : 'bg-[#faf4e4]/92 border-[#a88233]/35 text-[#144333] hover:bg-[#efe4ca]'
              }`}
            >
              <Home className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStepItem(-1)}
              title={ui.prevBtn}
              aria-label={ui.prevBtn}
              className={`h-8 sm:h-9 flex items-center gap-0.5 px-1.5 sm:px-2.5 rounded-xl border text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#0c3026]/85 border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#134234]'
                  : 'bg-[#faf4e4]/92 border-[#a88233]/35 text-[#144333] hover:bg-[#efe4ca]'
              }`}
            >
              {isAr ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{ui.prevBtn}</span>
            </button>
          </div>

          {/* Center Proportional Mosque Dome Plaque (NO redundant موسوعة الزاهد subtitle) */}
          <div className="min-w-0 flex justify-center">
            <OrnateSanctuaryCartouche title={ui.pageTitle} isDark={isDark} />
          </div>

          {/* End Side: Sound/Vibrate + Next */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={toggleSound}
              title={prefs.soundEnabled ? ui.soundOnLabel : ui.soundOffLabel}
              aria-label={prefs.soundEnabled ? ui.soundOnLabel : ui.soundOffLabel}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                prefs.soundEnabled
                  ? isDark
                    ? 'bg-[#134234]/85 border-[#cfa958]/45 text-[#f2d68d]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                  : isDark
                  ? 'bg-[#09241c]/80 border-white/10 text-[#9cb1a7]'
                  : 'bg-[#efe6d0] border-[#a88233]/25 text-[#67776e]'
              }`}
            >
              {prefs.soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleVibrate}
              title={ui.vibrateLabel}
              aria-label={ui.vibrateLabel}
              className={`hidden sm:flex w-8 h-8 sm:w-9 sm:h-9 rounded-xl border items-center justify-center transition-colors cursor-pointer ${
                prefs.vibrateEnabled
                  ? isDark
                    ? 'bg-[#134234]/85 border-[#cfa958]/45 text-[#f2d68d]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                  : isDark
                  ? 'bg-[#09241c]/80 border-white/10 text-[#9cb1a7]'
                  : 'bg-[#efe6d0] border-[#a88233]/25 text-[#67776e]'
              }`}
            >
              <Vibrate className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => handleStepItem(1)}
              title={ui.nextBtn}
              aria-label={ui.nextBtn}
              className={`h-8 sm:h-9 flex items-center gap-0.5 px-1.5 sm:px-2.5 rounded-xl border text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#0c3026]/85 border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#134234]'
                  : 'bg-[#faf4e4]/92 border-[#a88233]/35 text-[#144333] hover:bg-[#efe4ca]'
              }`}
            >
              <span className="hidden sm:inline">{ui.nextBtn}</span>
              {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>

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
      </div>

      {/* Scrollable Middle Workspace (fits cleanly between top header and pinned bottom bar) */}
      <div className="relative z-10 flex-1 min-h-0 overflow-y-auto overscroll-contain w-full max-w-6xl mx-auto px-2.5 sm:px-5 py-1.5 sm:py-2.5 flex flex-col gap-2 sm:gap-3">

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
          <div className="hidden lg:block">{renderWirdSidePanel()}</div>

          {/* Center Interactive Circular 33-Bead Misbaha Stage */}
          <section className="flex flex-col items-center justify-center gap-2 sm:gap-3 py-0">
            {/* COMPACT SIDE-BY-SIDE TOP ROW: Active Tasbih Phrase Dropdown (Start) + Shortened "أوراد الصلوات" Button (End) */}
            <div className="relative w-full max-w-xl">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 items-stretch">
                {/* Active Tasbih Phrase Button — ALWAYS clickable to show & pick from all Tasbihat */}
                <button
                  type="button"
                  onClick={() => {
                    setPhraseDropdownOpen((v) => !v);
                    setMobilePanelOpen(false);
                  }}
                  aria-expanded={phraseDropdownOpen}
                  className={`min-w-0 rounded-2xl border px-3 sm:px-4 py-2 flex items-center justify-between gap-2 text-start transition-all cursor-pointer ${
                    phraseDropdownOpen
                      ? isDark
                        ? 'bg-[#124536] border-[#f2d382] shadow-[0_6px_22px_rgba(0,0,0,0.4)]'
                        : 'bg-[#f4ebd4] border-[#164a38] shadow-md'
                      : isDark
                      ? 'bg-[#0d352a]/90 border-[#dfb967]/55 hover:border-[#f2d382] shadow-[0_6px_18px_rgba(0,0,0,0.3)]'
                      : 'bg-[#fcf8ee]/95 border-[#a88233]/50 hover:border-[#164a38] shadow-[0_4px_14px_rgba(20,66,51,0.10)]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <SmallBeadsIcon
                      className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${isDark ? 'text-[#e8c673]' : 'text-[#8f691d]'}`}
                    />
                    <span
                      className={`font-editorial text-sm sm:text-xl font-bold truncate ${
                        isDark ? 'text-[#f8e4ae]' : 'text-[#134232]'
                      }`}
                    >
                      {activeItem?.textAr || 'سبحان الله'}
                    </span>
                  </span>
                  <span className="flex items-center gap-1 shrink-0">
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold tabular-nums ${
                        isDark
                          ? 'bg-[#07211a]/80 text-[#e8c673] border border-[#cfa958]/30'
                          : 'bg-[#ebe0c6] text-[#144333]'
                      }`}
                    >
                      {formatCountDigits(activeCount, isAr)}/{formatCountDigits(activeTarget, isAr)}
                    </span>
                    {phraseDropdownOpen ? (
                      <ChevronUp className={`w-4 h-4 ${isDark ? 'text-[#e8c673]' : 'text-[#144333]'}`} />
                    ) : (
                      <ChevronDown className={`w-4 h-4 ${isDark ? 'text-[#e8c673]' : 'text-[#144333]'}`} />
                    )}
                  </span>
                </button>

                {/* Compact Shortened "أوراد الصلوات" Button (Side-by-side on mobile/tablet) */}
                <button
                  type="button"
                  onClick={() => {
                    setMobilePanelOpen((v) => !v);
                    setPhraseDropdownOpen(false);
                  }}
                  aria-expanded={mobilePanelOpen}
                  className={`lg:hidden rounded-2xl px-2.5 sm:px-3.5 py-2 border flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold whitespace-nowrap cursor-pointer transition-all ${
                    mobilePanelOpen
                      ? isDark
                        ? 'bg-[#195340] border-[#f2d382] text-[#fef3d1]'
                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                      : isDark
                      ? 'bg-[#0d352a]/90 border-[#cfa958]/45 text-[#f3dc9d] hover:border-[#f0cf80]'
                      : 'bg-[#fcf8ee] border-[#a88233]/45 text-[#144333] hover:bg-[#f2e8d2]'
                  }`}
                >
                  <ListChecks className="w-3.5 h-3.5 text-[#d6ae55] shrink-0" />
                  <span>{compactHeaderCopy.shortWird}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold tabular-nums ${
                      mobilePanelOpen
                        ? 'bg-black/20 text-[#fef3d1]'
                        : isDark
                        ? 'bg-[#07211a] text-[#e8c673]'
                        : 'bg-[#ebe0c6] text-[#144333]'
                    }`}
                  >
                    {formatCountDigits(prayerStats[state.activePrayer].completedItems, isAr)}/
                    {formatCountDigits(prayerStats[state.activePrayer].totalItems, isAr)}
                  </span>
                </button>
              </div>

              {/* Interactive Active Tasbih Quick-Switch Dropdown (Works whether Auto-Switch is ON or OFF) */}
              {phraseDropdownOpen && (
                <div
                  className={`mt-1.5 rounded-2xl border p-2 shadow-2xl space-y-1.5 max-h-[46vh] overflow-y-auto custom-scrollbar ${
                    isDark
                      ? 'bg-[#08241d]/98 border-[#dfb967]/55'
                      : 'bg-[#fffdf8] border-[#a88233]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 px-2 py-1 border-b border-[#cfa958]/20">
                    <span className={`text-[11px] font-extrabold ${isDark ? 'text-[#e8c673]' : 'text-[#845f18]'}`}>
                      {compactHeaderCopy.pickDhikr} • {ui.prayers[state.activePrayer]}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({ ...prev, autoAdvance: !prev.autoAdvance }))
                      }
                      className={`px-2 py-0.5 rounded-full border text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                        state.autoAdvance
                          ? isDark
                            ? 'bg-emerald-900/70 border-emerald-400/50 text-emerald-200'
                            : 'bg-emerald-700 border-emerald-700 text-white'
                          : isDark
                          ? 'bg-[#0c3127] border-white/15 text-[#9eb4a8]'
                          : 'bg-[#f4ebd8] border-[#a88233]/30 text-[#55665d]'
                      }`}
                    >
                      <Check className={`w-3 h-3 ${state.autoAdvance ? 'opacity-100' : 'opacity-30'}`} />
                      <span>{compactHeaderCopy.autoSwitch}</span>
                    </button>
                  </div>

                  <div className="space-y-1">
                    {activePrayerItems.map((item) => {
                      const c = Math.min(
                        getItemCount(state.activePrayer, item.id),
                        getItemTarget(state.activePrayer, item.id, item.effectiveTarget)
                      );
                      const t = getItemTarget(state.activePrayer, item.id, item.effectiveTarget);
                      const isDone = c >= t;
                      const isSelected = activeItem?.id === item.id;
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
                                : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                              : isDark
                              ? 'bg-[#0b2f25]/85 border-[#cfa958]/20 text-[#ece3cb] hover:border-[#cfa958]/50'
                              : 'bg-[#fcf8ee] border-[#a88233]/20 text-[#143d2e] hover:bg-[#f2e8d2]'
                          }`}
                        >
                          <span className="font-editorial text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                            {item.textAr}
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

              {/* Mobile Prayer Wird Drawer directly below compact top bar */}
              {mobilePanelOpen && <div className="lg:hidden mt-2">{renderWirdSidePanel()}</div>}

              {/* Subtle status / non-Arabic meaning line without taking extra height */}
              {completedTapNotice && (
                <p
                  role="status"
                  className={`mt-1 text-center text-[11px] font-bold ${
                    isDark ? 'text-emerald-300' : 'text-emerald-700'
                  }`}
                >
                  {isAr
                    ? '✓ تم إتمام هذا الذكر — اضغط «إعادة» أو اختر تسبيحاً من القائمة'
                    : '✓ Completed! Tap Reset or pick another dhikr above.'}
                </p>
              )}
              {!isAr && activeItem && !phraseDropdownOpen && !mobilePanelOpen && (
                <p
                  className={`mt-1 text-center text-[11px] truncate ${
                    isDark ? 'text-[#cdd8d0]' : 'text-[#3c5448]'
                  }`}
                >
                  {activeItem.transliteration ? `${activeItem.transliteration} — ` : ''}
                  {activeItem.meaningEn}
                </p>
              )}
            </div>

            {/* Compact Interactive Gemstone Bead Color Swatch Picker + Auto-Switch Tasbih Pill */}
            <div
              className={`flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-1 rounded-full border ${
                isDark
                  ? 'bg-[#092820]/85 border-[#cfa958]/30'
                  : 'bg-[#faf4e5]/90 border-[#a88233]/30'
              }`}
            >
              {BEAD_THEMES.map((themeItem) => {
                const selected = beadThemeId === themeItem.id;
                return (
                  <button
                    key={themeItem.id}
                    type="button"
                    onClick={() => setBeadThemeId(themeItem.id)}
                    title={isAr ? `لون الخرز: ${themeItem.labelAr}` : `Bead color: ${themeItem.labelEn}`}
                    aria-label={isAr ? themeItem.labelAr : themeItem.labelEn}
                    aria-pressed={selected}
                    className={`w-5 h-5 rounded-full transition-transform cursor-pointer border ${
                      selected
                        ? 'scale-115 ring-2 ring-[#f3d485] border-white'
                        : 'opacity-80 hover:opacity-100 hover:scale-105 border-white/30'
                    }`}
                    style={{
                      background: `radial-gradient(circle at 32% 28%, ${themeItem.darkStops[0]}, ${themeItem.swatch} 55%, ${themeItem.darkStops[3]})`,
                    }}
                  />
                );
              })}
              <span
                aria-hidden="true"
                className={`w-px h-3.5 mx-0.5 ${isDark ? 'bg-[#cfa958]/30' : 'bg-[#a88233]/30'}`}
              />
              <button
                type="button"
                onClick={() => setAutoCycleBeads((v) => !v)}
                className={`px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold transition-colors cursor-pointer ${
                  autoCycleBeads
                    ? isDark
                      ? 'bg-[#d8b464]/25 text-[#f8e4a8] border border-[#f0cf80]/55'
                      : 'bg-[#164a38] text-[#faf3de] border border-[#164a38]'
                    : isDark
                    ? 'text-[#a8b8af] hover:text-[#f3dc9d]'
                    : 'text-[#5a6c62] hover:text-[#144333]'
                }`}
              >
                {compactHeaderCopy.autoColor}
              </button>
              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({ ...prev, autoAdvance: !prev.autoAdvance }))
                }
                className={`px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold transition-colors cursor-pointer inline-flex items-center gap-1 ${
                  state.autoAdvance
                    ? isDark
                      ? 'bg-emerald-800/60 text-emerald-200 border border-emerald-400/50'
                      : 'bg-emerald-700 text-white border border-emerald-700'
                    : isDark
                    ? 'text-[#a8b8af] hover:text-[#f3dc9d]'
                    : 'text-[#5a6c62] hover:text-[#144333]'
                }`}
              >
                <Check className={`w-3 h-3 ${state.autoAdvance ? 'opacity-100' : 'opacity-35'}`} />
                <span>{compactHeaderCopy.autoSwitch}</span>
              </button>
            </div>

            {/* ===============================================================
                CIRCULAR 33-BEAD INTERACTIVE MISBAHA + GOLD TASSEL & CENTER DIAL
                STRICT TAP ZONES: Beads Ring + Center Dial ONLY
                ENLARGED LUXURY PROPORTIONS
               =============================================================== */}
            <div className="relative w-[316px] h-[316px] sm:w-[398px] sm:h-[398px] flex items-center justify-center select-none -mt-0.5">
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full drop-shadow-[0_16px_30px_rgba(0,0,0,0.42)]"
                aria-label={ui.pageTitle}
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

                  {/* Antique Gold Metallic Gradient for Imam & Tassel */}
                  <linearGradient id="gold-tassel" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fff1bf" />
                    <stop offset="35%" stopColor="#e3bd66" />
                    <stop offset="70%" stopColor="#b98d35" />
                    <stop offset="100%" stopColor="#7a5717" />
                  </linearGradient>

                  {/* Cord subtle gold line */}
                  <linearGradient id="cord-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#e4c271" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#8f6b24" stopOpacity="0.45" />
                  </linearGradient>
                </defs>

                {/* Subtle inner filigree halo behind the dial */}
                <circle
                  cx="200"
                  cy="200"
                  r="156"
                  fill="none"
                  stroke="url(#cord-gold)"
                  strokeWidth="3.2"
                />

                {/* CLICKABLE BEADS RING GROUP (Strict Tap Zone #1) */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={ui.countBtn}
                  onClick={handleIncrementCount}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleIncrementCount();
                    }
                  }}
                  {...tapZonePointerHandlers}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Transparent ring hit-target strictly around the beads */}
                  <circle
                    cx="200"
                    cy="200"
                    r="156"
                    fill="none"
                    stroke="transparent"
                    strokeWidth="36"
                  />

                  {beadsGeometry.map((bead) => {
                    const isCounted = bead.index < filledBeads;
                    const isJustPulsed =
                      lastBeadPulse !== null && bead.index === filledBeads - 1;
                    const fillId = isCounted
                      ? isDark
                        ? 'url(#bead-active-dark)'
                        : 'url(#bead-active-light)'
                      : isDark
                      ? 'url(#bead-pearl-dark)'
                      : 'url(#bead-pearl-light)';

                    return (
                      <g
                        key={bead.index}
                        style={{
                          transformOrigin: `${bead.x}px ${bead.y}px`,
                          transform: isJustPulsed ? 'scale(1.18)' : 'scale(1)',
                          transition: 'transform 160ms ease-out',
                        }}
                      >
                        <circle
                          cx={bead.x}
                          cy={bead.y}
                          r={14.8}
                          fill={fillId}
                          stroke={
                            isCounted
                              ? isDark
                                ? activeBeadTheme.strokeDark
                                : activeBeadTheme.strokeLight
                              : 'rgba(228, 195, 114, 0.65)'
                          }
                          strokeWidth="1.25"
                        />
                        {/* Luxurious 3D Specular Gloss Highlight */}
                        <ellipse
                          cx={bead.x - 4.6}
                          cy={bead.y - 5.0}
                          rx="4.2"
                          ry="2.6"
                          transform={`rotate(-30 ${bead.x - 4.6} ${bead.y - 5.0})`}
                          fill="rgba(255,255,255,0.56)"
                        />
                        {/* Subtle warm rim reflection */}
                        <circle
                          cx={bead.x + 3.6}
                          cy={bead.y + 4.4}
                          r="1.4"
                          fill="rgba(255,244,210,0.28)"
                        />
                      </g>
                    );
                  })}
                </g>

                {/* Ornate Golden Imam Separator & Silk Tassel ("الشاهد والشرابة") at top-right */}
                <g
                  transform="translate(274 74) rotate(-32)"
                  className="pointer-events-none"
                  aria-hidden="true"
                >
                  {/* Top gold cap & Imam bead */}
                  <ellipse cx="0" cy="0" rx="11" ry="14" fill="url(#gold-tassel)" stroke="#fff0bf" strokeWidth="0.9" />
                  <circle cx="0" cy="18" r="7.5" fill="url(#gold-tassel)" stroke="#8c6419" strokeWidth="0.8" />
                  <rect x="-5.5" y="25" width="11" height="10" rx="4" fill="url(#bead-active-dark)" stroke="#f0cf80" strokeWidth="1" />
                  <circle cx="0" cy="39" r="5" fill="url(#gold-tassel)" />
                  {/* Braided gold silk tassel threads */}
                  <path
                    d="M-3 43 L-16 102 C-8 106, 8 106, 16 102 L3 43 Z"
                    fill="url(#gold-tassel)"
                    opacity="0.94"
                  />
                  <line x1="-1.5" y1="45" x2="-9" y2="103" stroke="#7d5916" strokeWidth="0.7" opacity="0.65" />
                  <line x1="0" y1="45" x2="0" y2="104" stroke="#fff2c2" strokeWidth="0.8" opacity="0.7" />
                  <line x1="1.5" y1="45" x2="9" y2="103" stroke="#7d5916" strokeWidth="0.7" opacity="0.65" />
                  <line x1="-2.5" y1="45" x2="-13" y2="101" stroke="#fff2c2" strokeWidth="0.6" opacity="0.55" />
                  <line x1="2.5" y1="45" x2="13" y2="101" stroke="#fff2c2" strokeWidth="0.6" opacity="0.55" />
                </g>
              </svg>

              {/* CLICKABLE CENTER COUNTER DIAL (Strict Tap Zone #2 — Press-and-Release Flash!) */}
              <button
                type="button"
                onClick={handleIncrementCount}
                {...tapZonePointerHandlers}
                aria-label={`${ui.countBtn}: ${activeCount} ${ui.ofWord} ${activeTarget}`}
                className={`absolute w-[180px] h-[180px] sm:w-[230px] sm:h-[230px] rounded-full border-[3px] flex flex-col items-center justify-center gap-1 px-4 transition-all duration-100 cursor-pointer focus:outline-none ${centerDialSurfaceStyle}`}
              >
                {/* Giant Gold/Emerald Numeral */}
                <span
                  className={`font-editorial text-5xl sm:text-6xl font-extrabold leading-none tabular-nums transition-colors ${
                    isPressingTap
                      ? isDark
                        ? 'text-[#0c2920]'
                        : 'text-[#faf1d4]'
                      : isDark
                      ? 'text-[#f3d485] drop-shadow-[0_2px_10px_rgba(243,212,133,0.32)]'
                      : 'text-[#144333]'
                  }`}
                >
                  {formatCountDigits(activeCount, isAr)}
                </span>

                {/* "من ٣٣" */}
                <span
                  className={`text-sm sm:text-base font-bold tabular-nums ${
                    isPressingTap
                      ? isDark
                        ? 'text-[#13382c]'
                        : 'text-[#f5dfa0]'
                      : isDark
                      ? 'text-[#e9dcba]'
                      : 'text-[#395548]'
                  }`}
                >
                  {ui.ofWord} {formatCountDigits(activeTarget, isAr)}
                </span>

                {/* Glowing Gold Progress Bar + Circular Knob */}
                <div
                  className={`relative w-28 sm:w-36 h-2.5 rounded-full overflow-visible border ${
                    isDark
                      ? 'bg-[#071f18] border-[#cfa958]/45'
                      : 'bg-[#dfd3b5] border-[#a88233]/45'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-150 ${
                      isDark
                        ? 'bg-gradient-to-r from-[#b88930] via-[#e7c470] to-[#fff1be]'
                        : 'bg-gradient-to-r from-[#174d3b] via-[#247052] to-[#39996f]'
                    }`}
                    style={{ width: `${Math.round(progressRatio * 100)}%` }}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border shadow-sm transition-all duration-150 ${
                      isDark
                        ? 'bg-[#f8e4ae] border-[#8c6419]'
                        : 'bg-[#154836] border-[#f3dc9d]'
                    }`}
                    style={{
                      [isAr ? 'right' : 'left']: `calc(${Math.round(progressRatio * 100)}% - 7px)`,
                    }}
                  />
                </div>

                {/* Remaining / Completed Label */}
                <span
                  className={`text-xs sm:text-sm font-bold tabular-nums ${
                    remaining === 0
                      ? isPressingTap
                        ? isDark
                          ? 'text-[#0c2920]'
                          : 'text-emerald-200'
                        : isDark
                        ? 'text-emerald-300'
                        : 'text-emerald-700'
                      : isPressingTap
                      ? isDark
                        ? 'text-[#13382c]'
                        : 'text-[#f5dfa0]'
                      : isDark
                      ? 'text-[#e5cfa0]'
                      : 'text-[#6e5218]'
                  }`}
                >
                  {remaining === 0
                    ? ui.completedWord
                    : `${ui.remainingWord} ${formatCountDigits(remaining, isAr)}`}
                </span>
              </button>
            </div>

            {/* ===============================================================
                PRIMARY CONTROLS: Goal | + Count (Strict Tap Zone #3) | Reset
               =============================================================== */}
            <div className="flex items-center justify-center gap-6 sm:gap-10">
              {/* Goal Button */}
              <button
                type="button"
                onClick={() => setGoalBarHighlight((v) => !v)}
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
              >
                <span
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all ${
                    goalBarHighlight
                      ? isDark
                        ? 'bg-[#195340] border-[#f0cf80] text-[#f8e4ae]'
                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                      : isDark
                      ? 'bg-[#0e362a]/90 border-[#cfa958]/40 text-[#e7c97e] group-hover:border-[#f0cf80]'
                      : 'bg-[#fcf8ee] border-[#a88233]/40 text-[#154836] group-hover:bg-[#f0e5cb]'
                  }`}
                >
                  <Target className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
                <span
                  className={`text-xs sm:text-sm font-bold ${
                    isDark ? 'text-[#e7d4a5]' : 'text-[#204437]'
                  }`}
                >
                  {ui.goalBtn}
                </span>
              </button>

              {/* Main + Count Button (Strict Tap Zone #3 — Press-and-Release Color Flash!) */}
              <button
                type="button"
                onClick={handleIncrementCount}
                {...tapZonePointerHandlers}
                className="flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none select-none"
              >
                <span
                  className={`w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full border-2 flex items-center justify-center transition-all duration-100 ${plusButtonStyle}`}
                >
                  <Plus className="w-8 h-8 sm:w-9 sm:h-9 stroke-[2.6]" />
                </span>
                <span
                  className={`text-sm font-extrabold ${
                    isDark ? 'text-[#f6dfa2]' : 'text-[#134232]'
                  }`}
                >
                  {ui.countBtn}
                </span>
              </button>

              {/* Reset Button */}
              <button
                type="button"
                onClick={handleResetCurrent}
                className="flex flex-col items-center gap-1.5 group cursor-pointer"
              >
                <span
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all ${
                    isDark
                      ? 'bg-[#0e362a]/90 border-[#cfa958]/40 text-[#e7c97e] group-hover:border-[#f0cf80]'
                      : 'bg-[#fcf8ee] border-[#a88233]/40 text-[#154836] group-hover:bg-[#f0e5cb]'
                  }`}
                >
                  <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
                <span
                  className={`text-xs sm:text-sm font-bold ${
                    isDark ? 'text-[#e7d4a5]' : 'text-[#204437]'
                  }`}
                >
                  {ui.resetBtn}
                </span>
              </button>
            </div>

            {/* Quick Goal Preset Strip (٣٣ · ١٠٠ · ١٠٠٠ · ١٠٠٠٠) + Custom Goal */}
            <div className="w-full max-w-md flex flex-col items-center gap-2.5">
              <div
                className={`w-full rounded-2xl border p-1 grid grid-cols-4 items-center transition-all ${
                  goalBarHighlight
                    ? isDark
                      ? 'bg-[#0e392d] border-[#f0cf80] shadow-[0_0_20px_rgba(240,207,128,0.22)]'
                      : 'bg-[#f4ebd6] border-[#164a38] shadow-md'
                    : isDark
                    ? 'bg-[#0a2b22]/90 border-[#cfa958]/35'
                    : 'bg-[#fcf8ee]/90 border-[#a88233]/35'
                }`}
              >
                {QUICK_TARGET_PRESETS.map((preset) => {
                  const isCurrent = activeTarget === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleSetTarget(preset)}
                      className={`py-2 rounded-xl text-sm sm:text-base font-extrabold tabular-nums transition-all cursor-pointer ${
                        isCurrent
                          ? isDark
                            ? 'bg-gradient-to-b from-[#1e5e48] to-[#134233] text-[#f8e4ae] border border-[#e3c172]/55 shadow-sm'
                            : 'bg-[#164a38] text-[#faf3de] shadow-sm'
                          : isDark
                          ? 'text-[#d9c79b] hover:text-[#f8e4ae] hover:bg-white/5'
                          : 'text-[#315044] hover:text-[#123d2e] hover:bg-[#164a38]/5'
                      }`}
                    >
                      {formatCountDigits(preset, isAr)}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setCustomGoalInput(String(activeTarget));
                    setCustomGoalModalOpen(true);
                  }}
                  className={`rounded-full px-5 py-2 border flex items-center gap-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isDark
                      ? 'bg-[#0e362a]/90 border-[#dfb967]/65 text-[#f3dc9d] hover:bg-[#164a3a]'
                      : 'bg-[#fcf8ee] border-[#9e7724]/60 text-[#144333] hover:bg-[#efe4ca]'
                  }`}
                >
                  <span>{ui.customGoalBtn}</span>
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      isDark ? 'border-[#dfb967]/70' : 'border-[#9e7724]/60'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </span>
                </button>

                {/* Auto-advance subtle toggle */}
                <button
                  type="button"
                  onClick={() =>
                    setState((prev) => ({ ...prev, autoAdvance: !prev.autoAdvance }))
                  }
                  className={`rounded-full px-3.5 py-2 border text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    state.autoAdvance
                      ? isDark
                        ? 'bg-emerald-950/70 border-emerald-500/45 text-emerald-200'
                        : 'bg-emerald-50 border-emerald-600/35 text-emerald-800'
                      : isDark
                      ? 'bg-[#0a261e]/70 border-white/15 text-[#9eb4a8]'
                      : 'bg-[#f5eee0] border-[#a88233]/25 text-[#5a6c62]'
                  }`}
                >
                  <Check className={`w-3.5 h-3.5 ${state.autoAdvance ? 'opacity-100' : 'opacity-30'}`} />
                  <span>{ui.autoAdvanceLabel}</span>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* =================================================================
            5 PRAYER STATUS CARDS + EXPLICIT COLOR LEGEND (Green / Yellow)
           ================================================================= */}
        <section className="space-y-2.5 pt-1">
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
                  className={`relative rounded-2xl border p-2 sm:p-3 flex flex-col items-center justify-between gap-1.5 transition-all cursor-pointer select-none ${
                    isActive
                      ? isDark
                        ? 'bg-gradient-to-b from-[#2f5b3a]/90 via-[#1b4a36]/95 to-[#123629]/95 border-[#f2cf7e] shadow-[0_0_22px_rgba(242,207,126,0.28)]'
                        : 'bg-gradient-to-b from-[#1a523f] to-[#123c2e] border-[#c49b46] text-[#faf3de] shadow-md'
                      : isDark
                      ? 'bg-[#0b2e24]/85 border-[#cfa958]/28 hover:border-[#cfa958]/55'
                      : 'bg-[#fcf8ee]/92 border-[#a88233]/30 hover:bg-[#f2e8d2]'
                  }`}
                >
                  {/* Top-end Status Indicator Badge (Green = Prayed + Wird Complete, Yellow = Prayed Only) */}
                  <button
                    type="button"
                    onClick={(e) => handleTogglePrayed(prayer, e)}
                    title={info.prayed ? ui.prayedDoneBtn : ui.markPrayedBtn}
                    aria-label={`${ui.prayers[prayer]} — ${
                      info.prayed ? ui.prayedDoneBtn : ui.markPrayedBtn
                    }`}
                    className={`absolute top-1.5 end-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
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
                    <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
                  </button>

                  <PrayerIcon
                    prayer={prayer}
                    className={`w-6 h-6 sm:w-7 sm:h-7 mt-1 ${
                      isActive
                        ? 'text-[#f8dc91]'
                        : isDark
                        ? 'text-[#e3c172]'
                        : 'text-[#8c6419]'
                    }`}
                  />

                  <div
                    className={`font-editorial text-xs sm:text-base font-bold text-center ${
                      isActive
                        ? 'text-[#fef3d1]'
                        : isDark
                        ? 'text-[#f0e5c8]'
                        : 'text-[#143d2f]'
                    }`}
                  >
                    {ui.prayers[prayer]}
                  </div>

                  {/* Active badge or mini progress fraction */}
                  {isActive ? (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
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

          {/* Explicit Color Meaning Legend */}
          <div
            className={`rounded-xl border px-3.5 py-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11px] sm:text-xs font-medium ${
              isDark
                ? 'bg-[#08241d]/80 border-[#cfa958]/22 text-[#d9cfb5]'
                : 'bg-[#fcf8ee]/85 border-[#a88233]/25 text-[#304a3e]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-emerald-400/35 shrink-0"
              />
              <span>{ui.legendGreen}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full bg-amber-400 ring-2 ring-amber-300/35 shrink-0"
              />
              <span>{ui.legendYellow}</span>
            </span>
          </div>
        </section>
      </div>

      {/* =================================================================
          PINNED 6-ICON BOTTOM WORSHIP NAVIGATION BAR
         ================================================================= */}
      <div className="relative z-10 shrink-0">
        <WorshipBottomNavBar activeTab="tasbih" />
      </div>

      {/* =================================================================
          MODAL 1: CUSTOM GOAL TARGET FOR ACTIVE DHIKR
         ================================================================= */}
      {customGoalModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCustomGoalModalOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              const parsed = parseInt(customGoalInput, 10);
              if (Number.isFinite(parsed) && parsed >= 1) {
                handleSetTarget(parsed);
                setCustomGoalModalOpen(false);
              }
            }}
            className={`w-full max-w-sm rounded-3xl border p-5 space-y-4 shadow-2xl ${
              isDark
                ? 'bg-[#0b2d24] border-[#dfb967]/50 text-[#f6ebd1]'
                : 'bg-[#fcf8ee] border-[#a88233]/50 text-[#133d2e]'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-bold">{ui.customGoalTitle}</h3>
              <button
                type="button"
                onClick={() => setCustomGoalModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-black/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="number"
              min={1}
              max={100000}
              value={customGoalInput}
              onChange={(e) => setCustomGoalInput(e.target.value)}
              placeholder={ui.customGoalPlaceholder}
              autoFocus
              className={`w-full rounded-xl border px-3.5 py-2.5 text-base font-bold tabular-nums focus:outline-none ${
                isDark
                  ? 'bg-[#071f18] border-[#cfa958]/45 text-[#f6dfa2] focus:border-[#f3d485]'
                  : 'bg-white border-[#a88233]/45 text-[#133d2e] focus:border-[#164a38]'
              }`}
            />

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setCustomGoalModalOpen(false)}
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
                {ui.applyBtn}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =================================================================
          MODAL 2: ADD CUSTOM TASBIH & ASSIGN TO SPECIFIC OR ALL 5 PRAYERS
         ================================================================= */}
      {customTasbihModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCustomTasbihModalOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveCustomTasbih}
            className={`w-full max-w-md rounded-3xl border p-5 sm:p-6 space-y-4 shadow-2xl ${
              isDark
                ? 'bg-[#0b2d24] border-[#dfb967]/50 text-[#f6ebd1]'
                : 'bg-[#fcf8ee] border-[#a88233]/50 text-[#133d2e]'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg sm:text-xl font-bold">
                {ui.addCustomModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setCustomTasbihModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-black/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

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

            <div className="flex items-center justify-end gap-2 pt-2">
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
      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
};
