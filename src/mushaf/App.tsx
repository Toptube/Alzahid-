import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Compass,
  Heart,
  Layers,
  Share2,
  X,
} from 'lucide-react';
import { IslamicShareCardModal } from '../components/worship/IslamicShareCardModal';
import { HANDSFREE_PAGE_CONTROL_EVENT } from '../lib/accessibleVoiceMode';
import {
  getOfflineSpeechSnapshot,
  notifyExternalAudioStarted,
  stopOfflineSpeech,
  toggleSpeakArabicOffline,
} from '../lib/offlineSpeechService';
import { HifzModal } from './components/HifzModal';
import { IndexSearchModal } from './components/IndexSearchModal';
import { KhatmahModal } from './components/KhatmahModal';
import { MushafFlipBook3D } from './components/MushafFlipBook3D';
import { MushafGuidedTourModal } from './components/MushafGuidedTourModal';
import { MushafLocaleWrapper } from './components/MushafLocaleWrapper';
import { MushafPage2D } from './components/MushafPage2D';
import { MutashabihatModal } from './components/MutashabihatModal';
import {
  EchoPauseStatus,
  MiniAudioBar,
  TafsirBottomSheet,
} from './components/TafsirAudioBar';
import { TajweedRulesModal } from './components/TajweedRulesModal';
import { ThemeLabDrawer } from './components/ThemeLabDrawer';
import { VerseStudioModal } from './components/VerseStudioModal';
import { WordInspectorModal } from './components/WordInspectorModal';
import { useMushafI18n } from './data/mushafI18n';
import {
  FALLBACK_PAGES,
  SURAHS,
  toArabicIndicDigits,
} from './data/quranFallback';
import {
  BORDER_OPTIONS,
  DEFAULT_MUSHAF_SETTINGS,
  MUSHAF_THEMES,
  resolveActiveTheme,
} from './data/themes';
import { useOnlineStatus } from './hooks/usePWAInstall';
import {
  cacheAudioUrlIfAllowed,
  getCachedAudioBlobUrl,
  loadOfflineConfig,
  saveOfflineConfig,
} from './services/offlineStorage';
import {
  computeQuranWordAcousticWeight,
  fetchMp3QuranAyahTimings,
  fetchWeightedSurahAyahTimings,
  findUnifiedReciter,
  isQuranPauseOnlyToken,
  loadFavoriteReciterIds,
  Mp3QuranAyahTiming,
  resolveMushafReciterAudio,
  toggleFavoriteReciterId,
} from './services/mushafReciterCatalog';
import {
  fetchChapterWordSegments,
  fetchMushafPage,
  fetchSurahRiwayah,
  getAyahAudioUrl,
  getNextAyahCoordinates,
  getPreviousAyahCoordinates,
  prefetchAdjacentPages,
  resolveVersePage,
  TafsirSourceId,
  VerseWordTimingData,
} from './services/quranApi';
import {
  AudioLoopRange,
  BookmarkItem,
  BorderStyleId,
  HifzMaskMode,
  KhatmahState,
  MushafPageData,
  MushafSettings,
  OfflineConfig,
  QuranVerse,
  QuranWord,
  RiwayahId,
  ScriptType,
  ThemeId,
  ViewMode,
} from './types/mushaf';
import { playPageFlipSound } from './utils/pageSound';

const SETTINGS_STORAGE_KEY = 'zahid_mushaf_settings_v3';
const PAGE_STORAGE_KEY = 'zahid_mushaf_page_v1';
const BOOKMARKS_STORAGE_KEY = 'zahid_mushaf_bookmarks_v1';
const KHATMAH_STORAGE_KEY = 'zahid_mushaf_khatmah_v1';
const TOUR_SEEN_KEY = 'zahid_mushaf_tour_seen_v1';
const ACTIVE_VERSE_STORAGE_KEY = 'zahid_mushaf_active_verse_v1';
const VIEWMODE_MANUAL_AR_KEY = 'zahid_mushaf_viewmode_manual_ar_v1';
const VIEWMODE_MANUAL_INTL_KEY = 'zahid_mushaf_viewmode_manual_intl_v1';

function getTodayDateStr(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_KHATMAH: KhatmahState = {
  pagesRead: [],
  lastPage: 1,
  dailyGoalPages: 20,
  todayDate: getTodayDateStr(),
  pagesReadToday: 0,
  streakDays: 0,
};

function loadStoredKhatmah(): KhatmahState {
  const today = getTodayDateStr();
  try {
    const raw = localStorage.getItem(KHATMAH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const isNewDay = parsed.todayDate && parsed.todayDate !== today;
      return {
        ...DEFAULT_KHATMAH,
        ...parsed,
        pagesRead: Array.isArray(parsed.pagesRead) ? parsed.pagesRead : [],
        todayDate: today,
        pagesReadToday: isNewDay ? 0 : parsed.pagesReadToday || 0,
        streakDays:
          isNewDay && (parsed.pagesReadToday || 0) === 0
            ? 0
            : parsed.streakDays || 0,
      };
    }
  } catch {
    // ignore
  }
  return DEFAULT_KHATMAH;
}

function loadStoredSettings(): MushafSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const themeId: ThemeId = MUSHAF_THEMES[parsed.themeId as ThemeId]
        ? parsed.themeId
        : DEFAULT_MUSHAF_SETTINGS.themeId;
      const validModes: ViewMode[] = ['2d-single', '3d-flip', '2d-study'];
      const viewMode: ViewMode = validModes.includes(parsed.viewMode)
        ? parsed.viewMode
        : DEFAULT_MUSHAF_SETTINGS.viewMode;
      const borderId: BorderStyleId = BORDER_OPTIONS.some(
        (b) => b.id === parsed.borderId,
      )
        ? parsed.borderId
        : DEFAULT_MUSHAF_SETTINGS.borderId;
      const fontWeight =
        typeof parsed.fontWeight === 'number' &&
        parsed.fontWeight >= 400 &&
        parsed.fontWeight <= 800
          ? parsed.fontWeight
          : DEFAULT_MUSHAF_SETTINGS.fontWeight;
      const validHifz: HifzMaskMode[] = ['off', 'live-recite'];
      const hifzMode: HifzMaskMode = validHifz.includes(parsed.hifzMode)
        ? parsed.hifzMode
        : DEFAULT_MUSHAF_SETTINGS.hifzMode;
      const validRiwayat: RiwayahId[] = ['hafs', 'warsh', 'qaloon', 'shubah', 'doori'];
      const riwayah: RiwayahId = validRiwayat.includes(parsed.riwayah)
        ? parsed.riwayah
        : DEFAULT_MUSHAF_SETTINGS.riwayah;
      const validScripts: ScriptType[] = ['uthmani', 'imlaei', 'tajweed'];
      const scriptType: ScriptType = validScripts.includes(parsed.scriptType)
        ? parsed.scriptType
        : DEFAULT_MUSHAF_SETTINGS.scriptType;
      const fontId =
        parsed.fontId && parsed.fontId !== 'gulzar-indopak'
          ? parsed.fontId
          : DEFAULT_MUSHAF_SETTINGS.fontId;
      return {
        ...DEFAULT_MUSHAF_SETTINGS,
        ...parsed,
        themeId,
        viewMode,
        borderId,
        fontId,
        scriptType,
        fontWeight,
        hifzMode,
        riwayah,
        customTheme: parsed.customTheme
          ? { ...DEFAULT_MUSHAF_SETTINGS.customTheme, ...parsed.customTheme }
          : DEFAULT_MUSHAF_SETTINGS.customTheme,
      };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_MUSHAF_SETTINGS;
}

function loadStoredPage(): number {
  try {
    const raw = localStorage.getItem(PAGE_STORAGE_KEY);
    const parsed = Number(raw);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 604) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return 1;
}

function loadStoredBookmarks(): BookmarkItem[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return [];
}

function buildFallbackVerse(
  surahId: number,
  verseNumber: number,
  pageNumber: number,
): QuranVerse {
  const verseKey = `${surahId}:${verseNumber}`;
  return {
    id: surahId * 1000 + verseNumber,
    verseKey,
    surahId,
    verseNumber,
    pageNumber,
    juzNumber: 1,
    hizbNumber: 1,
    textUthmani: '',
    textImlaei: '',
    textIndopak: '',
    words: [],
  };
}

export interface ZahidMushafExperienceProps {
  initialPage?: number;
  initialSurah?: number;
  initialAyah?: number;
  initialLaunchMode?: 'read_only' | 'read_and_listen';
  initialOpenHifz?: boolean;
  initialHifzTab?: 'hifz' | 'khatmah';
  initialOpenOffline?: boolean;
  initialThemeId?: ThemeId;
  className?: string;
  embedded?: boolean;
  onBack?: () => void;
  onOpenGroupKhatmah?: () => void;
  backLabel?: string;
}

export default function App({
  initialPage,
  initialSurah,
  initialAyah,
  initialLaunchMode,
  initialOpenHifz,
  initialHifzTab = 'hifz',
  initialOpenOffline,
  initialThemeId,
  className = '',
  embedded = false,
  onBack,
  onOpenGroupKhatmah,
  backLabel,
}: ZahidMushafExperienceProps = {}) {
  const { locale, isAr, dir, t, formatNum } = useMushafI18n();
  const isEmbeddedContainer = useMemo(() => {
    if (embedded) return true;
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('embedded') === '1';
    }
    return false;
  }, [embedded]);
  const isOnline = useOnlineStatus();
  const [settings, setSettings] = useState<MushafSettings>(() => {
    const base = loadStoredSettings();
    if (initialThemeId && MUSHAF_THEMES[initialThemeId]) {
      return { ...base, themeId: initialThemeId };
    }
    return base;
  });
  const [offlineConfig, setOfflineConfig] = useState<OfflineConfig>(loadOfflineConfig);
  const [khatmah, setKhatmah] = useState<KhatmahState>(loadStoredKhatmah);
  const [currentPage, setCurrentPage] = useState<number>(() =>
    initialPage && initialPage >= 1 && initialPage <= 604
      ? initialPage
      : loadStoredPage(),
  );
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(loadStoredBookmarks);

  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );

  useEffect(() => {
    const onResize = () => setIsDesktopViewport(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const [primaryPageData, setPrimaryPageData] = useState<MushafPageData | null>(
    () => FALLBACK_PAGES[currentPage] || FALLBACK_PAGES[1] || null,
  );
  const [partnerPageData, setPartnerPageData] = useState<MushafPageData | null>(
    null,
  );
  const [riwayahTexts, setRiwayahTexts] = useState<Record<string, string>>({});
  const [loadingPage, setLoadingPage] = useState<boolean>(false);
  const [pageError, setPageError] = useState<string | null>(null);

  const [selectedVerse, setSelectedVerse] = useState<QuranVerse | null>(null);
  const [popoverVerseKey, setPopoverVerseKey] = useState<string | null>(null);
  const [tafsirOpen, setTafsirOpen] = useState<boolean>(false);
  const [tafsirInitialEdition, setTafsirInitialEdition] =
    useState<TafsirSourceId>('ar.muyassar');
  const [tourOpen, setTourOpen] = useState<boolean>(() => {
    if (initialOpenHifz || initialOpenOffline) return false;
    try {
      return localStorage.getItem(TOUR_SEEN_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [showTourBanner, setShowTourBanner] = useState<boolean>(() => {
    if (initialOpenHifz || initialOpenOffline) return false;
    try {
      return localStorage.getItem(TOUR_SEEN_KEY) === '1';
    } catch {
      return false;
    }
  });
  const handleCloseTour = useCallback(() => {
    try {
      localStorage.setItem(TOUR_SEEN_KEY, '1');
    } catch {
      // ignore
    }
    setTourOpen(false);
    setShowTourBanner(false);
  }, []);

  // Auto-dismiss the top "Show Guided Tour" banner after 4 seconds if untouched
  useEffect(() => {
    if (tourOpen || !showTourBanner) return;
    const timer = window.setTimeout(() => {
      setShowTourBanner(false);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [tourOpen, showTourBanner]);

  const [playingVerse, setPlayingVerse] = useState<QuranVerse | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeWordPosition, setActiveWordPosition] = useState<number | null>(null);
  const [audioBarOpen, setAudioBarOpen] = useState<boolean>(false);
  const [repeatVerse, setRepeatVerse] = useState<boolean>(false);
  const [ayahRepeatCount, setAyahRepeatCount] = useState<number>(1);
  const [echoPauseEnabled, setEchoPauseEnabled] = useState<boolean>(false);
  const [echoPauseMode, setEchoPauseMode] = useState<'natural' | 'custom'>('natural');
  const [echoExtraSec, setEchoExtraSec] = useState<number>(0);
  const [echoCustomSec, setEchoCustomSec] = useState<number>(5);
  const [echoPauseStatus, setEchoPauseStatus] = useState<EchoPauseStatus | null>(null);
  const [audioLoop, setAudioLoop] = useState<AudioLoopRange | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerInitialTab, setDrawerInitialTab] = useState<
    'appearance' | 'fonts' | 'audio' | 'offline'
  >('appearance');
  const [indexOpen, setIndexOpen] = useState(false);
  const [indexInitialTab, setIndexInitialTab] = useState<
    'surahs' | 'juz' | 'search' | 'bookmarks'
  >('surahs');
  const [hifzModalOpen, setHifzModalOpen] = useState(false);
  const [khatmahModalOpen, setKhatmahModalOpen] = useState(false);
  const [pendingTafsirSpeech, setPendingTafsirSpeech] = useState<{
    id: string;
    text: string;
    lang: string;
    voiceStyle?: 'scholar';
  } | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const [mutashabihatVerse, setMutashabihatVerse] = useState<QuranVerse | null>(null);
  const [mutashabihatOpen, setMutashabihatOpen] = useState(false);
  const [inspectedTarget, setInspectedTarget] = useState<{
    word: QuranWord;
    verse: QuranVerse;
  } | null>(null);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioVerse, setStudioVerse] = useState<QuranVerse | null>(null);
  const [royalCardOpen, setRoyalCardOpen] = useState(false);
  const [tajweedModalTab, setTajweedModalTab] = useState<
    'tajweed' | 'waqf' | 'sajdah' | null
  >(null);

  const [favoriteReciterIds, setFavoriteReciterIds] = useState<string[]>(() =>
    loadFavoriteReciterIds(),
  );
  const handleToggleFavoriteReciter = useCallback((reciterId: string) => {
    setFavoriteReciterIds((prev) => toggleFavoriteReciterId(prev, reciterId));
  }, []);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const preloadAudioRef = useRef<HTMLAudioElement | null>(null);
  const triedBackupCdnRef = useRef<boolean>(false);
  const loadedReciterRef = useRef<string>(settings.reciterId);
  const activeObjectUrlRef = useRef<string | null>(null);
  const playSeqRef = useRef<number>(0);
  const loopIterationRef = useRef<number>(1);
  const ayahRepeatDoneRef = useRef<number>(1);
  const echoPauseTimerRef = useRef<number | null>(null);
  const echoCountdownRef = useRef<number | null>(null);
  const hifzAutoSwitchedRef = useRef<boolean>(false);
  const wordTimingsMapRef = useRef<Record<string, VerseWordTimingData>>({});
  const pageChangeFromAudioRef = useRef<boolean>(false);
  const pendingHighlightVerseRef = useRef<string | null>(null);
  const surahTimingsRef = useRef<{
    reciterId: string;
    surahId: number;
    timings: Mp3QuranAyahTiming[];
  } | null>(null);
  const pendingSurahSeekVerseRef = useRef<{
    surahId: number;
    verseNumber: number;
  } | null>(null);
  const loadedSurahUrlRef = useRef<string>('');
  const lastSurahSyncAyahRef = useRef<string>('');
  const surahEchoBoundaryRef = useRef<string>('');
  const pendingTafsirSpeechRef = useRef<{
    id: string;
    text: string;
    lang: string;
    voiceStyle?: 'scholar';
  } | null>(null);

  // Separate Hifz & Khatmah modals — handled directly via initialOpenHifz + initialHifzTab below

  const activeReciterMeta = useMemo(
    () => findUnifiedReciter(settings.reciterId),
    [settings.reciterId],
  );
  const isSurahModeReciter = activeReciterMeta.playbackMode === 'surah';

  const clearEchoPause = useCallback(() => {
    if (echoPauseTimerRef.current !== null) {
      window.clearTimeout(echoPauseTimerRef.current);
      echoPauseTimerRef.current = null;
    }
    if (echoCountdownRef.current !== null) {
      window.clearInterval(echoCountdownRef.current);
      echoCountdownRef.current = null;
    }
    setEchoPauseStatus(null);
  }, []);

  const clearPendingTafsirSpeech = useCallback(() => {
    pendingTafsirSpeechRef.current = null;
    setPendingTafsirSpeech(null);
  }, []);

  const triggerQueuedTafsirSpeechIfAny = useCallback((): boolean => {
    const queued = pendingTafsirSpeechRef.current;
    if (!queued) return false;
    pendingTafsirSpeechRef.current = null;
    setPendingTafsirSpeech(null);
    clearEchoPause();
    if (audioRef.current) {
      try {
        audioRef.current.pause();
      } catch {
        // ignore
      }
    }
    setIsPlaying(false);
    toggleSpeakArabicOffline(queued.id, queued.text, {
      lang: queued.lang,
      voiceStyle: queued.voiceStyle || 'scholar',
      startFromBeginning: true,
    });
    return true;
  }, [clearEchoPause]);

  const handleRequestTafsirSpeech = useCallback(
    (req: { id: string; text: string; lang: string; voiceStyle?: 'scholar' }) => {
      if (pendingTafsirSpeechRef.current?.id === req.id) {
        clearPendingTafsirSpeech();
        return;
      }
      if (getOfflineSpeechSnapshot().speakingId === req.id) {
        stopOfflineSpeech();
        return;
      }
      const audio = audioRef.current;
      const quranActivelyReciting =
        isPlaying && Boolean(audio && !audio.paused && !audio.ended);
      if (quranActivelyReciting) {
        stopOfflineSpeech();
        pendingTafsirSpeechRef.current = req;
        setPendingTafsirSpeech(req);
        return;
      }
      clearEchoPause();
      clearPendingTafsirSpeech();
      toggleSpeakArabicOffline(req.id, req.text, {
        lang: req.lang,
        voiceStyle: req.voiceStyle || 'scholar',
        startFromBeginning: true,
      });
    },
    [isPlaying, clearEchoPause, clearPendingTafsirSpeech],
  );

  useEffect(() => clearEchoPause, [clearEchoPause]);

  const theme = useMemo(() => resolveActiveTheme(settings), [settings]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme.isDark);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings, theme]);

  // URL Deep Linking for Encyclopedia Embedding (?page=&surah=&ayah=&theme=)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tParam = params.get('theme') as ThemeId | null;
    if (tParam && MUSHAF_THEMES[tParam]) {
      setSettings((prev) => ({
        ...prev,
        themeId: tParam,
        borderId: MUSHAF_THEMES[tParam].defaultBorderId,
      }));
    }
    const pParam = Number(params.get('page'));
    if (!Number.isNaN(pParam) && pParam >= 1 && pParam <= 604) {
      setCurrentPage(pParam);
      return;
    }
    const sParam = Number(params.get('surah'));
    const aParam = Number(params.get('ayah') || 1);
    if (!Number.isNaN(sParam) && sParam >= 1 && sParam <= 114) {
      resolveVersePage(`${sParam}:${aParam}`).then((p) => {
        setCurrentPage(p);
      });
    }
  }, []);

  const handleUpdateOfflineConfig = useCallback((next: OfflineConfig) => {
    setOfflineConfig(next);
    saveOfflineConfig(next);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KHATMAH_STORAGE_KEY, JSON.stringify(khatmah));
    } catch {
      // ignore
    }
  }, [khatmah]);

  const markPageRead = useCallback((pageNum: number) => {
    const today = getTodayDateStr();
    setKhatmah((prev) => {
      const alreadyRead = prev.pagesRead.includes(pageNum);
      const isNewDay = prev.todayDate !== today;
      const baseTodayCount = isNewDay ? 0 : prev.pagesReadToday;
      const nextPagesReadToday = alreadyRead ? baseTodayCount : baseTodayCount + 1;
      const nextStreak =
        baseTodayCount === 0 && nextPagesReadToday > 0
          ? prev.streakDays + 1
          : prev.streakDays;

      return {
        ...prev,
        lastPage: pageNum,
        todayDate: today,
        pagesRead: alreadyRead ? prev.pagesRead : [...prev.pagesRead, pageNum],
        pagesReadToday: nextPagesReadToday,
        streakDays: nextStreak,
      };
    });
  }, []);

  // Automatically record reading progress after 8 seconds on a Mushaf page
  useEffect(() => {
    const timer = window.setTimeout(() => {
      markPageRead(currentPage);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [currentPage, markPageRead]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = settings.playbackRate || 1;
    }
  }, [settings.playbackRate, playingVerse]);

  useEffect(() => {
    try {
      localStorage.setItem(PAGE_STORAGE_KEY, String(currentPage));
    } catch {
      // ignore
    }
    setKhatmah((prev) =>
      prev.lastPage === currentPage ? prev : { ...prev, lastPage: currentPage },
    );
  }, [currentPage]);

  useEffect(() => {
    if (initialPage && initialPage >= 1 && initialPage <= 604) {
      setCurrentPage(initialPage);
    }
  }, [initialPage]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  const updateSettings = useCallback(
    (partial: Partial<MushafSettings>) => {
      if (partial.viewMode) {
        try {
          localStorage.setItem(
            locale === 'ar' ? VIEWMODE_MANUAL_AR_KEY : VIEWMODE_MANUAL_INTL_KEY,
            partial.viewMode,
          );
        } catch {
          // ignore
        }
      }
      setSettings((prev) => {
        const next: MushafSettings = { ...prev, ...partial };
        // Keep reading modes strictly consistent: picking a non-Tahajjud theme clears Tahajjud
        if (partial.themeId && partial.tahajjudMode !== true) {
          next.tahajjudMode = false;
        }
        return next;
      });
    },
    [locale],
  );

  // Auto-default Verse-by-Verse reading mode for non-Arabic locales; keep standard Mushaf page for Arabic
  useEffect(() => {
    try {
      if (locale !== 'ar') {
        const manualIntl = localStorage.getItem(VIEWMODE_MANUAL_INTL_KEY) as ViewMode | null;
        if (manualIntl) {
          setSettings((prev) =>
            prev.viewMode === manualIntl
              ? prev
              : {
                  ...prev,
                  viewMode: manualIntl,
                  layoutStyle: manualIntl === '2d-study' ? 'study' : 'flowing',
                },
          );
        } else {
          setSettings((prev) =>
            prev.viewMode === '2d-study'
              ? prev
              : { ...prev, viewMode: '2d-study', layoutStyle: 'study' },
          );
        }
      } else {
        const manualAr = localStorage.getItem(VIEWMODE_MANUAL_AR_KEY) as ViewMode | null;
        if (!manualAr) {
          setSettings((prev) =>
            prev.viewMode === '2d-study'
              ? { ...prev, viewMode: '2d-single', layoutStyle: 'flowing' }
              : prev,
          );
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  const ensureHusaryMuallimForHifz = useCallback(() => {
    if (hifzAutoSwitchedRef.current) return;
    hifzAutoSwitchedRef.current = true;
    setSettings((prev) =>
      prev.reciterId === 'husary-muallim'
        ? prev
        : { ...prev, reciterId: 'husary-muallim' },
    );
  }, []);

  const restorePreTahajjudSnapshot = (
    prev: MushafSettings,
    nextScript?: ScriptType,
  ): MushafSettings => {
    const SNAPSHOT_KEY = 'zahid_mushaf_pre_tahajjud_v1';
    try {
      const raw = localStorage.getItem(SNAPSHOT_KEY);
      if (raw) {
        const snap = JSON.parse(raw) as Partial<MushafSettings>;
        return {
          ...prev,
          tahajjudMode: false,
          themeId: snap.themeId || 'royal-zahid-olive',
          borderId: snap.borderId || 'royal-madinah',
          fontSize: snap.fontSize || 26,
          fontWeight: snap.fontWeight || 500,
          lineHeight: snap.lineHeight || 2.02,
          pageZoom: snap.pageZoom || 1,
          ...(nextScript ? { scriptType: nextScript } : {}),
        };
      }
    } catch {
      // ignore
    }
    return {
      ...prev,
      tahajjudMode: false,
      themeId: 'royal-zahid-olive',
      borderId: 'royal-madinah',
      fontSize: 26,
      fontWeight: 500,
      lineHeight: 2.02,
      pageZoom: 1,
      ...(nextScript ? { scriptType: nextScript } : {}),
    };
  };

  // Mutually exclusive Reading Mode selector: Normal vs Tajweed Colored vs Tahajjud
  const handleSelectReadingMode = useCallback(
    (mode: 'normal' | 'tajweed' | 'tahajjud') => {
      const SNAPSHOT_KEY = 'zahid_mushaf_pre_tahajjud_v1';
      setSettings((prev) => {
        if (mode === 'tahajjud') {
          if (!prev.tahajjudMode) {
            try {
              localStorage.setItem(
                SNAPSHOT_KEY,
                JSON.stringify({
                  themeId: prev.themeId,
                  borderId: prev.borderId,
                  fontSize: prev.fontSize,
                  fontWeight: prev.fontWeight,
                  lineHeight: prev.lineHeight,
                  pageZoom: prev.pageZoom,
                }),
              );
            } catch {
              // ignore
            }
          }
          return {
            ...prev,
            tahajjudMode: true,
            scriptType: 'uthmani',
            themeId: 'night-zayti-amber',
            borderId: 'minimal-focus',
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 2.15,
            pageZoom: 1.15,
            viewMode: prev.viewMode === '2d-study' ? '2d-single' : prev.viewMode,
          };
        }

        const targetScript: ScriptType = mode === 'tajweed' ? 'tajweed' : 'uthmani';
        if (prev.tahajjudMode) {
          return restorePreTahajjudSnapshot(prev, targetScript);
        }
        return {
          ...prev,
          tahajjudMode: false,
          scriptType: targetScript,
        };
      });
    },
    [],
  );

  const activeUnifiedMode: 'page' | 'verse-by-verse' | 'tajweed' | 'tahajjud' =
    settings.tahajjudMode
      ? 'tahajjud'
      : settings.viewMode === '2d-study' || settings.layoutStyle === 'study'
        ? 'verse-by-verse'
        : settings.scriptType === 'tajweed'
          ? 'tajweed'
          : 'page';

  const handleSelectUnifiedMode = useCallback(
    (mode: 'page' | 'verse-by-verse' | 'tajweed' | 'tahajjud' | 'fullscreen') => {
      if (mode === 'fullscreen') {
        setIsFullScreen((f) => !f);
        return;
      }
      if (mode === 'tahajjud') {
        handleSelectReadingMode('tahajjud');
        return;
      }
      if (mode === 'tajweed') {
        handleSelectReadingMode('tajweed');
        updateSettings({ viewMode: '2d-single', layoutStyle: 'flowing' });
        return;
      }
      if (mode === 'verse-by-verse') {
        handleSelectReadingMode('normal');
        updateSettings({ viewMode: '2d-study', layoutStyle: 'study' });
        return;
      }
      handleSelectReadingMode('normal');
      updateSettings({ viewMode: '2d-single', layoutStyle: 'flowing' });
    },
    [handleSelectReadingMode, updateSettings],
  );

  // Tahajjud / Qiyam Al-Layl Mushaf Mode toggle (always mutually exclusive with Tajweed)
  const handleToggleTahajjud = useCallback(() => {
    setSettings((prev) => {
      if (!prev.tahajjudMode) {
        const SNAPSHOT_KEY = 'zahid_mushaf_pre_tahajjud_v1';
        try {
          localStorage.setItem(
            SNAPSHOT_KEY,
            JSON.stringify({
              themeId: prev.themeId,
              borderId: prev.borderId,
              fontSize: prev.fontSize,
              fontWeight: prev.fontWeight,
              lineHeight: prev.lineHeight,
              pageZoom: prev.pageZoom,
            }),
          );
        } catch {
          // ignore
        }
        return {
          ...prev,
          tahajjudMode: true,
          scriptType: 'uthmani',
          themeId: 'night-zayti-amber',
          borderId: 'minimal-focus',
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 2.15,
          pageZoom: 1.15,
          viewMode: prev.viewMode === '2d-study' ? '2d-single' : prev.viewMode,
        };
      }
      return restorePreTahajjudSnapshot(prev);
    });
  }, []);

  const handleChangeHifzMode = useCallback(
    (mode: HifzMaskMode) => {
      if (mode === 'live-recite') {
        clearEchoPause();
        clearPendingTafsirSpeech();
        stopOfflineSpeech();
        if (audioRef.current) {
          try {
            audioRef.current.pause();
          } catch {
            // ignore
          }
        }
        setIsPlaying(false);
        setAudioBarOpen(false);
        ensureHusaryMuallimForHifz();
      }
      updateSettings({ hifzMode: mode });
    },
    [clearEchoPause, clearPendingTafsirSpeech, ensureHusaryMuallimForHifz, updateSettings],
  );

  // Keep device screen awake while Tahajjud mode is active
  useEffect(() => {
    if (!settings.tahajjudMode) return;
    let wakeLock: { release?: () => Promise<void> } | null = null;
    let active = true;

    const acquire = async () => {
      try {
        const nav = navigator as Navigator & {
          wakeLock?: { request: (type: 'screen') => Promise<{ release?: () => Promise<void> }> };
        };
        if (nav.wakeLock && active) {
          wakeLock = await nav.wakeLock.request('screen');
        }
      } catch {
        // Wake Lock not supported or blocked; fail silently
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === 'visible') acquire();
    };

    acquire();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      document.removeEventListener('visibilitychange', onVisibility);
      wakeLock?.release?.().catch(() => {});
    };
  }, [settings.tahajjudMode]);

  const adjustZoom = useCallback((delta: number) => {
    setSettings((prev) => {
      const next = Math.max(
        0.75,
        Math.min(1.75, Number((prev.pageZoom + delta).toFixed(2))),
      );
      return { ...prev, pageZoom: next };
    });
  }, []);

  const isFlipSpread = settings.viewMode === '3d-flip' && isDesktopViewport;
  const rightSpreadPageNum = useMemo(() => {
    if (!isFlipSpread) return currentPage;
    return currentPage % 2 === 1 ? currentPage : Math.max(1, currentPage - 1);
  }, [currentPage, isFlipSpread]);

  const leftSpreadPageNum = useMemo(() => {
    if (!isFlipSpread) return null;
    const candidate = rightSpreadPageNum + 1;
    return candidate <= 604 ? candidate : null;
  }, [rightSpreadPageNum, isFlipSpread]);

  useEffect(() => {
    let cancelled = false;
    setLoadingPage(true);
    setPageError(null);

    const targetPrimary = isFlipSpread ? rightSpreadPageNum : currentPage;

    Promise.all([
      fetchMushafPage(targetPrimary),
      leftSpreadPageNum ? fetchMushafPage(leftSpreadPageNum) : Promise.resolve(null),
    ])
      .then(([p1, p2]) => {
        if (cancelled) return;
        setPrimaryPageData(p1);
        setPartnerPageData(p2);
        setLoadingPage(false);
        prefetchAdjacentPages(targetPrimary);
      })
      .catch((err) => {
        if (cancelled) return;
        setPageError(
          err instanceof Error
            ? err.message
            : 'تعذر تحميل الصفحة، تأكد من الاتصال بالإنترنت.',
        );
        setLoadingPage(false);
      });

    return () => {
      cancelled = true;
    };
  }, [currentPage, isFlipSpread, rightSpreadPageNum, leftSpreadPageNum]);

  const goToPage = useCallback((page: number, highlightVerseKey?: string) => {
    const safe = Math.max(1, Math.min(604, page));
    pageChangeFromAudioRef.current = false;
    pendingHighlightVerseRef.current = highlightVerseKey || null;
    setCurrentPage(safe);
    setPopoverVerseKey(null);
    if (highlightVerseKey) {
      fetchMushafPage(safe)
        .then((pData) => {
          const found = pData.verses.find(
            (v) => v.verseKey === highlightVerseKey,
          );
          if (found) setSelectedVerse(found);
        })
        .catch(() => {});
    }
  }, []);

  const handleNextPage = useCallback(() => {
    const step = isFlipSpread ? 2 : 1;
    pageChangeFromAudioRef.current = false;
    pendingHighlightVerseRef.current = null;
    setPopoverVerseKey(null);
    if (settings.viewMode !== '3d-flip' && settings.pageFlipSound) {
      playPageFlipSound();
    }
    setCurrentPage((p) => Math.min(604, p + step));
  }, [isFlipSpread, settings.viewMode, settings.pageFlipSound]);

  const handlePrevPage = useCallback(() => {
    const step = isFlipSpread ? 2 : 1;
    pageChangeFromAudioRef.current = false;
    pendingHighlightVerseRef.current = null;
    setPopoverVerseKey(null);
    if (settings.viewMode !== '3d-flip' && settings.pageFlipSound) {
      playPageFlipSound();
    }
    setCurrentPage((p) => Math.max(1, p - step));
  }, [isFlipSpread, settings.viewMode, settings.pageFlipSound]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        handleNextPage();
      } else if (e.key === 'ArrowRight') {
        handlePrevPage();
      } else if (e.key === 'Escape') {
        if (popoverVerseKey) setPopoverVerseKey(null);
        else if (tafsirOpen) setTafsirOpen(false);
        else if (isFullScreen) setIsFullScreen(false);
        else if (settings.pureFocusMode) updateSettings({ pureFocusMode: false });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleNextPage,
    handlePrevPage,
    popoverVerseKey,
    tafsirOpen,
    isFullScreen,
    settings.pureFocusMode,
    updateSettings,
  ]);

  const bookmarkedKeys = useMemo(
    () => new Set(bookmarks.map((b) => b.verseKey)),
    [bookmarks],
  );

  const toggleBookmark = useCallback(
    (verse: QuranVerse) => {
      setBookmarks((prev) => {
        const exists = prev.find((b) => b.verseKey === verse.verseKey);
        if (exists) {
          return prev.filter((b) => b.verseKey !== verse.verseKey);
        }
        const surah = SURAHS.find((s) => s.id === verse.surahId);
        const newItem: BookmarkItem = {
          id: `${verse.verseKey}-${Date.now()}`,
          verseKey: verse.verseKey,
          pageNumber: verse.pageNumber || currentPage,
          surahName: surah?.nameArabic || '',
          excerpt: verse.textUthmani,
          createdAt: Date.now(),
        };
        return [newItem, ...prev];
      });
    },
    [currentPage],
  );

  const removeBookmark = useCallback((id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const allVisibleVerses = useMemo(() => {
    const list: QuranVerse[] = [];
    if (primaryPageData) list.push(...primaryPageData.verses);
    if (isFlipSpread && partnerPageData) list.push(...partnerPageData.verses);
    return list;
  }, [primaryPageData, partnerPageData, isFlipSpread]);

  // Keep playingVerse enriched with full verse object once new page data arrives
  useEffect(() => {
    if (!playingVerse) return;
    const matched = allVisibleVerses.find(
      (v) => v.verseKey === playingVerse.verseKey,
    );
    if (matched && (!playingVerse.textUthmani || playingVerse.words.length === 0)) {
      setPlayingVerse(matched);
      setSelectedVerse(matched);
    }
  }, [allVisibleVerses, playingVerse]);

  // Load authentic Riwayat text per Surah whenever non-Hafs riwayah is selected
  useEffect(() => {
    if (settings.riwayah === 'hafs') {
      setRiwayahTexts({});
      return;
    }
    const surahIds = Array.from(new Set(allVisibleVerses.map((v) => v.surahId)));
    if (surahIds.length === 0) return;

    let cancelled = false;
    Promise.all(
      surahIds.map((sId) => fetchSurahRiwayah(sId, settings.riwayah)),
    ).then((maps) => {
      if (cancelled) return;
      const merged: Record<string, string> = {};
      for (const m of maps) Object.assign(merged, m);
      setRiwayahTexts(merged);
    });
    return () => {
      cancelled = true;
    };
  }, [settings.riwayah, allVisibleVerses]);

  // Fetch & sync active word position during live recitation (supports BOTH ayah-mode & surah-mode reciters!)
  useEffect(() => {
    if (!playingVerse || !isPlaying || !settings.wordSyncEnabled) {
      setActiveWordPosition(null);
      return;
    }
    let cancelled = false;
    let rafId = 0;
    const activeReciterId = settings.reciterId;

    if (!isSurahModeReciter) {
      fetchChapterWordSegments(activeReciterId, playingVerse.surahId).then(
        (map) => {
          if (cancelled || Object.keys(map).length === 0) return;
          const keyed: Record<string, VerseWordTimingData> = {};
          for (const [vKey, timing] of Object.entries(map)) {
            keyed[`${activeReciterId}:${vKey}`] = timing;
          }
          wordTimingsMapRef.current = { ...wordTimingsMapRef.current, ...keyed };
        },
      );
    }

    // Build spoken-word acoustic weights (skipping Waqf/pause-only signs & ayah-end markers)
    // so index (1..N) matches MushafPage2D's spoken word numbering 1-to-1!
    const spokenWords = playingVerse.words.filter((w) => {
      if (w.charTypeName === 'end' || w.charTypeName === 'pause') return false;
      const txt = (w.textUthmani || w.textImlaei || '').trim();
      return Boolean(txt) && !isQuranPauseOnlyToken(txt);
    });
    const fallbackTokens =
      spokenWords.length === 0
        ? (playingVerse.textUthmani || '')
            .trim()
            .split(/\s+/)
            .filter((tok) => Boolean(tok) && !isQuranPauseOnlyToken(tok))
        : [];
    const wordWeights =
      spokenWords.length > 0
        ? spokenWords.map((w) =>
            computeQuranWordAcousticWeight(w.textUthmani || w.textImlaei || ''),
          )
        : fallbackTokens.map((tok) => computeQuranWordAcousticWeight(tok));
    const spokenCount = wordWeights.length;
    const totalWordWeight = wordWeights.reduce((sum, n) => sum + n, 0) || 1;

    const computeWordPositionFromProgress = (progress01: number): number | null => {
      if (spokenCount === 0) return null;
      const clamped = Math.max(0, Math.min(0.9999, progress01));
      const target = clamped * totalWordWeight;
      let acc = 0;
      for (let i = 0; i < spokenCount; i += 1) {
        acc += wordWeights[i];
        if (target <= acc) return i + 1;
      }
      return spokenCount;
    };

    const tick = () => {
      if (cancelled) return;
      const audio = audioRef.current;
      if (audio && Number.isFinite(audio.duration) && audio.duration > 0 && !audio.paused) {
        const audioCurrentMs = audio.currentTime * 1000;
        const audioDurationMs = audio.duration * 1000;

        if (isSurahModeReciter) {
          const timingData = surahTimingsRef.current;
          const ayahSlice =
            timingData && timingData.surahId === playingVerse.surahId
              ? timingData.timings.find((t) => t.ayah === playingVerse.verseNumber)
              : undefined;
          let progress = 0;
          if (ayahSlice && ayahSlice.endMs > ayahSlice.startMs) {
            const sliceDur = ayahSlice.endMs - ayahSlice.startMs;
            const margin = Math.min(140, sliceDur * 0.05);
            progress =
              (audioCurrentMs - (ayahSlice.startMs + margin)) /
              Math.max(300, sliceDur - margin * 2);
          } else {
            const surah = SURAHS.find((s) => s.id === playingVerse.surahId);
            const totalVerses = Math.max(1, surah?.versesCount || 1);
            const sliceMs = audioDurationMs / totalVerses;
            const startMs = (playingVerse.verseNumber - 1) * sliceMs;
            progress = (audioCurrentMs - startMs) / Math.max(350, sliceMs);
          }
          const pos = computeWordPositionFromProgress(progress);
          if (pos !== null) setActiveWordPosition(pos);
        } else {
          const timing =
            wordTimingsMapRef.current[`${activeReciterId}:${playingVerse.verseKey}`];
          if (timing && timing.segments.length > 0) {
            const scale = timing.totalMs / audioDurationMs;
            const mappedMs = audioCurrentMs * scale;
            let matched = timing.segments.find(
              (s) => mappedMs >= s.fromMs && mappedMs <= s.toMs,
            );
            if (!matched) {
              // Hold the most recent spoken word smoothly across brief inter-word breath gaps
              for (let i = timing.segments.length - 1; i >= 0; i -= 1) {
                if (mappedMs >= timing.segments[i].fromMs) {
                  matched = timing.segments[i];
                  break;
                }
              }
              if (!matched) matched = timing.segments[0];
            }
            if (matched) {
              const clampedPos =
                spokenCount > 0
                  ? Math.max(1, Math.min(spokenCount, matched.pos))
                  : matched.pos;
              setActiveWordPosition(clampedPos);
            }
          } else {
            // Trim leading & trailing silence from per-ayah MP3 before acoustic word interpolation
            const leadMs = Math.min(260, audioDurationMs * 0.045);
            const tailMs = Math.min(420, audioDurationMs * 0.09);
            const effectiveDur = Math.max(300, audioDurationMs - leadMs - tailMs);
            const progress = (audioCurrentMs - leadMs) / effectiveDur;
            const pos = computeWordPositionFromProgress(progress);
            if (pos !== null) setActiveWordPosition(pos);
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [
    playingVerse,
    isPlaying,
    isSurahModeReciter,
    settings.wordSyncEnabled,
    settings.reciterId,
  ]);

  const preloadNextAyahAudio = useCallback(
    (surahId: number, verseNumber: number, reciterId: string) => {
      const resolved = resolveMushafReciterAudio(
        surahId,
        verseNumber,
        reciterId,
        false,
        offlineConfig.audioQuality,
      );
      if (resolved.mode === 'surah') {
        const nextSurah = surahId < 114 ? surahId + 1 : null;
        if (!nextSurah) return;
        const nextSurahAudio = resolveMushafReciterAudio(
          nextSurah,
          1,
          reciterId,
          false,
          offlineConfig.audioQuality,
        );
        if (!preloadAudioRef.current) {
          preloadAudioRef.current = new Audio();
          preloadAudioRef.current.preload = 'metadata';
        }
        preloadAudioRef.current.src = nextSurahAudio.url;
        return;
      }

      const next = getNextAyahCoordinates(surahId, verseNumber);
      if (!next) return;
      const nextUrl = getAyahAudioUrl(
        next.surahId,
        next.verseNumber,
        reciterId,
        false,
        offlineConfig.audioQuality,
      );
      if (!preloadAudioRef.current) {
        preloadAudioRef.current = new Audio();
        preloadAudioRef.current.preload = 'auto';
      }
      preloadAudioRef.current.src = nextUrl;

      if (offlineConfig.mode !== 'online-only') {
        cacheAudioUrlIfAllowed(nextUrl, {
          verseKey: next.verseKey,
          reciterId,
          quality: offlineConfig.audioQuality,
        }).catch(() => {});
      }
    },
    [offlineConfig.audioQuality, offlineConfig.mode],
  );

  const applySurahSeekForVerse = useCallback(
    (audio: HTMLAudioElement, surahId: number, verseNumber: number) => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
      if (verseNumber <= 1) {
        try {
          audio.currentTime = 0;
        } catch {
          // ignore
        }
        return;
      }
      const timingData = surahTimingsRef.current;
      if (timingData && timingData.surahId === surahId && timingData.timings.length > 0) {
        const match = timingData.timings.find((item) => item.ayah === verseNumber);
        if (match) {
          const targetSec = Math.max(
            0,
            Math.min(audio.duration - 0.3, match.startMs / 1000),
          );
          try {
            audio.currentTime = targetSec;
          } catch {
            // ignore
          }
          return;
        }
      }
      const surah = SURAHS.find((s) => s.id === surahId);
      const totalVerses = Math.max(1, surah?.versesCount || 1);
      const ratio = Math.min(0.98, Math.max(0, (verseNumber - 1) / totalVerses));
      try {
        audio.currentTime = ratio * audio.duration;
      } catch {
        // ignore
      }
    },
    [],
  );

  const loadAndPlayVerseAudio = useCallback(
    async (verse: QuranVerse, reciterId: string, useBackup: boolean) => {
      const seq = ++playSeqRef.current;
      const audio = audioRef.current;
      if (!audio) return;

      const quality = offlineConfig.audioQuality;
      const resolved = resolveMushafReciterAudio(
        verse.surahId,
        verse.verseNumber,
        reciterId,
        useBackup,
        quality,
      );
      const remoteUrl = resolved.url;

      if (resolved.mode === 'surah') {
        pendingSurahSeekVerseRef.current = {
          surahId: verse.surahId,
          verseNumber: verse.verseNumber,
        };
        lastSurahSyncAyahRef.current = verse.verseKey;

        // Fetch exact MP3Quran ayah timings when moshafId is available
        if (
          resolved.reciter.mp3QuranMoshafId &&
          (!surahTimingsRef.current ||
            surahTimingsRef.current.reciterId !== reciterId ||
            surahTimingsRef.current.surahId !== verse.surahId)
        ) {
          const fetchedTimings = await fetchMp3QuranAyahTimings(
            verse.surahId,
            resolved.reciter.mp3QuranMoshafId,
          );
          if (seq !== playSeqRef.current) return;
          surahTimingsRef.current = {
            reciterId,
            surahId: verse.surahId,
            timings: fetchedTimings,
          };
        }

        // If the exact same surah MP3 is already loaded, seek directly to the target verse!
        if (
          loadedSurahUrlRef.current === remoteUrl &&
          audio.readyState >= 1 &&
          Number.isFinite(audio.duration) &&
          audio.duration > 0
        ) {
          applySurahSeekForVerse(audio, verse.surahId, verse.verseNumber);
          pendingSurahSeekVerseRef.current = null;
          audio.playbackRate = settings.playbackRate || 1;
          notifyExternalAudioStarted('quran');
          audio.play().catch((err: unknown) => {
            const name = (err as { name?: string })?.name;
            if (name !== 'AbortError') setIsPlaying(false);
          });
          return;
        }
      } else {
        loadedSurahUrlRef.current = '';
        pendingSurahSeekVerseRef.current = null;
      }

      let blobUrl =
        resolved.mode === 'ayah' ? await getCachedAudioBlobUrl(remoteUrl) : null;
      if (!blobUrl && !useBackup && resolved.mode === 'ayah') {
        const backupUrl = getAyahAudioUrl(
          verse.surahId,
          verse.verseNumber,
          reciterId,
          true,
          quality,
        );
        blobUrl = await getCachedAudioBlobUrl(backupUrl);
      }

      if (seq !== playSeqRef.current) {
        if (blobUrl) URL.revokeObjectURL(blobUrl);
        return;
      }

      if (activeObjectUrlRef.current) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
        activeObjectUrlRef.current = null;
      }

      try {
        audio.pause();
      } catch {
        // ignore
      }

      if (blobUrl) {
        activeObjectUrlRef.current = blobUrl;
        audio.src = blobUrl;
      } else {
        audio.src = remoteUrl;
        if (resolved.mode === 'surah') {
          loadedSurahUrlRef.current = remoteUrl;
        }
        if (resolved.mode === 'ayah' && offlineConfig.mode !== 'online-only') {
          cacheAudioUrlIfAllowed(remoteUrl, {
            verseKey: verse.verseKey,
            reciterId,
            quality,
          }).catch(() => {});
        }
      }

      audio.load();
      audio.playbackRate = settings.playbackRate || 1;
      notifyExternalAudioStarted('quran');
      audio.play().catch((err: unknown) => {
        const name = (err as { name?: string })?.name;
        if (name !== 'AbortError') {
          setIsPlaying(false);
        }
      });
    },
    [
      offlineConfig.audioQuality,
      offlineConfig.mode,
      settings.playbackRate,
      applySurahSeekForVerse,
    ],
  );

  const startPlayingVerse = useCallback(
    (verse: QuranVerse, reciterOverride?: string, resetRepCounter = true) => {
      clearEchoPause();
      clearPendingTafsirSpeech();
      stopOfflineSpeech();
      surahEchoBoundaryRef.current = '';
      if (resetRepCounter) {
        ayahRepeatDoneRef.current = 1;
      }
      const activeReciter = reciterOverride || settings.reciterId;
      triedBackupCdnRef.current = false;
      loadedReciterRef.current = activeReciter;
      setPlayingVerse(verse);
      setSelectedVerse(verse);
      setAudioBarOpen(true);
      setIsPlaying(true);

      loadAndPlayVerseAudio(verse, activeReciter, false);
      preloadNextAyahAudio(verse.surahId, verse.verseNumber, activeReciter);
    },
    [
      clearEchoPause,
      clearPendingTafsirSpeech,
      settings.reciterId,
      loadAndPlayVerseAudio,
      preloadNextAyahAudio,
    ],
  );

  // CRITICAL SYNC: Whenever the user manually turns a page (or jumps to a Surah/Juz/Search),
  // lock selection and audio strictly to the visible page so audio and page NEVER desync!
  useEffect(() => {
    if (allVisibleVerses.length === 0) return;

    if (pageChangeFromAudioRef.current) {
      pageChangeFromAudioRef.current = false;
      return;
    }

    const pendingKey = pendingHighlightVerseRef.current;
    pendingHighlightVerseRef.current = null;
    const pendingMatch = pendingKey
      ? allVisibleVerses.find((v) => v.verseKey === pendingKey)
      : null;

    const selectedOnPage = selectedVerse
      ? allVisibleVerses.find((v) => v.verseKey === selectedVerse.verseKey)
      : null;
    const targetVerse = pendingMatch || selectedOnPage || allVisibleVerses[0];

    if (!selectedOnPage || pendingMatch) {
      setSelectedVerse(targetVerse);
    }

    const playingOnPage = playingVerse
      ? allVisibleVerses.some((v) => v.verseKey === playingVerse.verseKey)
      : false;

    if (playingVerse && !playingOnPage) {
      if (isPlaying) {
        // User turned pages while listening: immediately jump recitation to the new visible page!
        startPlayingVerse(targetVerse);
      } else {
        // Paused on an earlier page: clear stale playingVerse so pressing Play starts on THIS page!
        clearEchoPause();
        clearPendingTafsirSpeech();
        setPlayingVerse(null);
        loadedSurahUrlRef.current = '';
        pendingSurahSeekVerseRef.current = null;
        if (audioRef.current) {
          try {
            audioRef.current.pause();
            audioRef.current.removeAttribute('src');
            audioRef.current.load();
          } catch {
            // ignore
          }
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [primaryPageData?.pageNumber, partnerPageData?.pageNumber]);

  // Immediately reload audio whenever reciter changes
  useEffect(() => {
    if (loadedReciterRef.current === settings.reciterId) return;
    loadedReciterRef.current = settings.reciterId;
    triedBackupCdnRef.current = false;
    loadedSurahUrlRef.current = '';
    clearEchoPause();

    const target =
      (playingVerse &&
      allVisibleVerses.some((v) => v.verseKey === playingVerse.verseKey)
        ? playingVerse
        : null) ||
      (selectedVerse &&
      allVisibleVerses.some((v) => v.verseKey === selectedVerse.verseKey)
        ? selectedVerse
        : null) ||
      allVisibleVerses[0];
    if (!target) return;

    if ((isPlaying || audioBarOpen) && settings.hifzMode !== 'live-recite') {
      setPlayingVerse(target);
      setSelectedVerse(target);
      setIsPlaying(true);
      loadAndPlayVerseAudio(target, settings.reciterId, false);
    }
    preloadNextAyahAudio(target.surahId, target.verseNumber, settings.reciterId);
  }, [
    settings.reciterId,
    settings.hifzMode,
    playingVerse,
    selectedVerse,
    allVisibleVerses,
    isPlaying,
    audioBarOpen,
    clearEchoPause,
    loadAndPlayVerseAudio,
    preloadNextAyahAudio,
  ]);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying || echoPauseStatus) {
      clearEchoPause();
      audio.pause();
      setIsPlaying(false);
      return;
    }

    const playingOnPage = playingVerse
      ? allVisibleVerses.find((v) => v.verseKey === playingVerse.verseKey)
      : null;
    const selectedOnPage = selectedVerse
      ? allVisibleVerses.find((v) => v.verseKey === selectedVerse.verseKey)
      : null;
    const target = playingOnPage || selectedOnPage || allVisibleVerses[0];

    if (target) {
      clearPendingTafsirSpeech();
      stopOfflineSpeech();
      const canResumeCurrent =
        Boolean(audio.src) &&
        !audio.error &&
        audio.readyState >= 1 &&
        Boolean(playingOnPage) &&
        playingOnPage?.verseKey === target.verseKey;

      if (canResumeCurrent) {
        audio.playbackRate = settings.playbackRate || 1;
        setAudioBarOpen(true);
        notifyExternalAudioStarted('quran');
        setIsPlaying(true);
        audio.play().catch((err: unknown) => {
          const name = (err as { name?: string })?.name;
          if (name !== 'AbortError') {
            startPlayingVerse(target);
          }
        });
      } else {
        startPlayingVerse(target);
      }
    }
  }, [
    isPlaying,
    echoPauseStatus,
    clearEchoPause,
    clearPendingTafsirSpeech,
    playingVerse,
    selectedVerse,
    allVisibleVerses,
    settings.playbackRate,
    startPlayingVerse,
  ]);

  const handleQuickToggleAudio = useCallback(() => {
    setAudioBarOpen(true);
    handleTogglePlay();
  }, [handleTogglePlay]);

  const jumpToSurahStart = useCallback(
    (targetSurahId: number, autoPlay: boolean) => {
      const clamped = Math.max(1, Math.min(114, targetSurahId));
      const surah = SURAHS.find((s) => s.id === clamped);
      const targetPage = surah?.startPage || 1;
      const placeholder = buildFallbackVerse(clamped, 1, targetPage);
      pageChangeFromAudioRef.current = true;
      setCurrentPage(targetPage);
      if (autoPlay) {
        startPlayingVerse(placeholder);
      } else {
        setSelectedVerse(placeholder);
      }
      fetchMushafPage(targetPage)
        .then((pData) => {
          const match =
            pData.verses.find((v) => v.verseKey === `${clamped}:1`) ||
            pData.verses[0];
          if (match) {
            setSelectedVerse(match);
            if (autoPlay) setPlayingVerse(match);
          }
        })
        .catch(() => {});
    },
    [startPlayingVerse],
  );

  const advanceToNextAyah = useCallback(
    (autoPlay = true) => {
      clearEchoPause();
      ayahRepeatDoneRef.current = 1;

      const playingOnPage = playingVerse
        ? allVisibleVerses.find((v) => v.verseKey === playingVerse.verseKey)
        : null;
      const selectedOnPage = selectedVerse
        ? allVisibleVerses.find((v) => v.verseKey === selectedVerse.verseKey)
        : null;
      const active = playingOnPage || selectedOnPage || allVisibleVerses[0];
      if (!active) {
        if (autoPlay) setIsPlaying(false);
        return;
      }

      // Handle active Hifz Audio Loop Range
      if (autoPlay && audioLoop && active.verseKey === audioLoop.toVerseKey) {
        if (
          audioLoop.repeatCount === 0 ||
          loopIterationRef.current < audioLoop.repeatCount
        ) {
          loopIterationRef.current += 1;
          const [fromS, fromA] = audioLoop.fromVerseKey.split(':').map(Number);
          const targetVerse = buildFallbackVerse(fromS, fromA, currentPage);
          resolveVersePage(audioLoop.fromVerseKey)
            .then((p) => {
              pageChangeFromAudioRef.current = true;
              setCurrentPage(p);
              startPlayingVerse({ ...targetVerse, pageNumber: p });
            })
            .catch(() => startPlayingVerse(targetVerse));
          return;
        }
        setAudioLoop(null);
        setIsPlaying(false);
        return;
      }

      const currentIdx = allVisibleVerses.findIndex(
        (v) => v.verseKey === active.verseKey,
      );

      // Next Ayah is already visible on current page/spread
      if (currentIdx >= 0 && currentIdx + 1 < allVisibleVerses.length) {
        const nextVerse = allVisibleVerses[currentIdx + 1];
        if (
          !isFlipSpread &&
          nextVerse.pageNumber &&
          nextVerse.pageNumber !== currentPage
        ) {
          pageChangeFromAudioRef.current = true;
          setCurrentPage(nextVerse.pageNumber);
        }
        if (autoPlay) {
          startPlayingVerse(nextVerse);
        } else {
          setSelectedVerse(nextVerse);
        }
        return;
      }

      // Reached end of visible page: advance synchronously to next Ayah AND turn the page!
      const nextCoords = getNextAyahCoordinates(active.surahId, active.verseNumber);
      if (!nextCoords) {
        if (autoPlay) setIsPlaying(false);
        return;
      }

      const targetPageNum = isFlipSpread
        ? Math.min(604, rightSpreadPageNum + 2)
        : Math.min(604, currentPage + 1);

      if (targetPageNum !== currentPage && settings.pageFlipSound) {
        playPageFlipSound();
      }

      const placeholder = buildFallbackVerse(
        nextCoords.surahId,
        nextCoords.verseNumber,
        targetPageNum,
      );
      pageChangeFromAudioRef.current = true;
      if (autoPlay) {
        startPlayingVerse(placeholder);
      } else {
        setSelectedVerse(placeholder);
      }
      setCurrentPage(targetPageNum);

      fetchMushafPage(targetPageNum)
        .then((pData) => {
          const match = pData.verses.find(
            (v) => v.verseKey === nextCoords.verseKey,
          );
          if (match) {
            if (autoPlay) setPlayingVerse(match);
            setSelectedVerse(match);
          } else {
            resolveVersePage(nextCoords.verseKey)
              .then((resolvedPage) => {
                if (resolvedPage !== targetPageNum) {
                  pageChangeFromAudioRef.current = true;
                  setCurrentPage(resolvedPage);
                }
              })
              .catch(() => {});
          }
        })
        .catch(() => {});
    },
    [
      clearEchoPause,
      isSurahModeReciter,
      jumpToSurahStart,
      audioLoop,
      playingVerse,
      selectedVerse,
      allVisibleVerses,
      currentPage,
      isFlipSpread,
      rightSpreadPageNum,
      settings.pageFlipSound,
      startPlayingVerse,
    ],
  );

  const computeEchoPauseMs = useCallback(
    (naturalAyahSec: number): number => {
      if (echoPauseMode === 'custom') {
        return Math.max(2000, Math.min(30000, Math.round(echoCustomSec * 1000)));
      }
      const adjustedSec = Math.max(1, naturalAyahSec + echoExtraSec);
      return Math.max(1000, Math.min(45000, Math.round(adjustedSec * 1000)));
    },
    [echoPauseMode, echoCustomSec, echoExtraSec],
  );

  // Audio Element onEnded: supports respectful queued Tafsir + per-ayah repeat (1x..7x, ∞) + adjustable echo pause
  const handleAudioEnded = useCallback(() => {
    if (triggerQueuedTafsirSpeechIfAny()) {
      return;
    }

    const active = playingVerse || allVisibleVerses[0];
    if (!active) {
      setIsPlaying(false);
      return;
    }

    if (isSurahModeReciter) {
      if (active.surahId < 114) {
        jumpToSurahStart(active.surahId + 1, true);
      } else {
        setIsPlaying(false);
      }
      return;
    }

    const effectiveRepeat = repeatVerse
      ? 0
      : (audioLoop?.ayahRepeatCount ?? ayahRepeatCount);
    const shouldRepeatSameAyah =
      effectiveRepeat === 0 || ayahRepeatDoneRef.current < effectiveRepeat;

    const useEchoPause = Boolean(
      audioLoop && typeof audioLoop.echoPauseEnabled === 'boolean'
        ? audioLoop.echoPauseEnabled
        : echoPauseEnabled,
    );

    const performNextStep = () => {
      clearEchoPause();
      if (shouldRepeatSameAyah) {
        ayahRepeatDoneRef.current += 1;
        startPlayingVerse(active, undefined, false);
      } else {
        ayahRepeatDoneRef.current = 1;
        advanceToNextAyah(true);
      }
    };

    if (useEchoPause) {
      const audio = audioRef.current;
      const rawSec =
        audio && Number.isFinite(audio.duration) && audio.duration > 0
          ? audio.duration / (settings.playbackRate || 1)
          : 4;
      const echoMs = computeEchoPauseMs(rawSec);
      const endAt = Date.now() + echoMs;
      const repNumber = ayahRepeatDoneRef.current;

      clearEchoPause();
      setIsPlaying(false);
      setEchoPauseStatus({
        currentRep: repNumber,
        totalReps: effectiveRepeat,
        remainingSec: Math.max(1, Math.ceil(echoMs / 1000)),
      });

      echoCountdownRef.current = window.setInterval(() => {
        const rem = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
        setEchoPauseStatus((prev) =>
          prev ? { ...prev, remainingSec: Math.max(1, rem) } : null,
        );
      }, 250);

      echoPauseTimerRef.current = window.setTimeout(() => {
        performNextStep();
      }, echoMs);
      return;
    }

    if (shouldRepeatSameAyah) {
      clearEchoPause();
      echoPauseTimerRef.current = window.setTimeout(() => {
        performNextStep();
      }, 500);
      return;
    }

    performNextStep();
  }, [
    playingVerse,
    allVisibleVerses,
    isSurahModeReciter,
    jumpToSurahStart,
    repeatVerse,
    audioLoop,
    ayahRepeatCount,
    echoPauseEnabled,
    settings.playbackRate,
    computeEchoPauseMs,
    clearEchoPause,
    triggerQueuedTafsirSpeechIfAny,
    startPlayingVerse,
    advanceToNextAyah,
  ]);

  const handleNextAyah = useCallback(() => {
    const shouldPlay = isPlaying || Boolean(echoPauseStatus) || audioBarOpen;
    advanceToNextAyah(shouldPlay);
  }, [isPlaying, echoPauseStatus, audioBarOpen, advanceToNextAyah]);

  const handlePrevAyah = useCallback(() => {
    clearEchoPause();
    ayahRepeatDoneRef.current = 1;
    const shouldPlay = isPlaying || Boolean(echoPauseStatus) || audioBarOpen;
    const playingOnPage = playingVerse
      ? allVisibleVerses.find((v) => v.verseKey === playingVerse.verseKey)
      : null;
    const selectedOnPage = selectedVerse
      ? allVisibleVerses.find((v) => v.verseKey === selectedVerse.verseKey)
      : null;
    const active = playingOnPage || selectedOnPage || allVisibleVerses[0];
    if (!active) return;

    const currentIdx = allVisibleVerses.findIndex(
      (v) => v.verseKey === active.verseKey,
    );
    if (currentIdx > 0) {
      const prevVerse = allVisibleVerses[currentIdx - 1];
      if (shouldPlay) {
        startPlayingVerse(prevVerse);
      } else {
        setSelectedVerse(prevVerse);
      }
      return;
    }

    const prevCoords = getPreviousAyahCoordinates(active.surahId, active.verseNumber);
    if (!prevCoords) return;

    const targetPageNum = Math.max(1, currentPage - (isFlipSpread ? 2 : 1));
    const placeholder = buildFallbackVerse(
      prevCoords.surahId,
      prevCoords.verseNumber,
      targetPageNum,
    );
    pageChangeFromAudioRef.current = true;
    if (shouldPlay) {
      startPlayingVerse(placeholder);
    } else {
      setSelectedVerse(placeholder);
    }
    setCurrentPage(targetPageNum);

    fetchMushafPage(targetPageNum)
      .then((pData) => {
        const match = pData.verses.find(
          (v) => v.verseKey === prevCoords.verseKey,
        );
        if (match) {
          if (shouldPlay) setPlayingVerse(match);
          setSelectedVerse(match);
        } else {
          resolveVersePage(prevCoords.verseKey)
            .then((resolvedPage) => {
              if (resolvedPage !== targetPageNum) {
                pageChangeFromAudioRef.current = true;
                setCurrentPage(resolvedPage);
              }
            })
            .catch(() => {});
        }
      })
      .catch(() => {});
  }, [
    clearEchoPause,
    isPlaying,
    echoPauseStatus,
    audioBarOpen,
    playingVerse,
    selectedVerse,
    allVisibleVerses,
    currentPage,
    isFlipSpread,
    startPlayingVerse,
  ]);

  const handleAudioLoadedMetadata = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !isSurahModeReciter) return;
    const pending = pendingSurahSeekVerseRef.current;
    const targetSurahId = pending?.surahId ?? playingVerse?.surahId;
    const targetVerseNum = pending?.verseNumber ?? playingVerse?.verseNumber ?? 1;

    if (
      targetSurahId &&
      Number.isFinite(audio.duration) &&
      audio.duration > 0 &&
      (!surahTimingsRef.current ||
        surahTimingsRef.current.reciterId !== settings.reciterId ||
        surahTimingsRef.current.surahId !== targetSurahId ||
        surahTimingsRef.current.timings.length === 0)
    ) {
      const reciterIdSnapshot = settings.reciterId;
      const moshafIdSnapshot = activeReciterMeta.mp3QuranMoshafId;
      const durationSnapshot = audio.duration;
      fetchWeightedSurahAyahTimings(
        targetSurahId,
        durationSnapshot,
        moshafIdSnapshot,
      )
        .then((timings) => {
          if (timings.length === 0) return;
          surahTimingsRef.current = {
            reciterId: reciterIdSnapshot,
            surahId: targetSurahId,
            timings,
          };
          if (pendingSurahSeekVerseRef.current?.surahId === targetSurahId) {
            applySurahSeekForVerse(
              audio,
              targetSurahId,
              pendingSurahSeekVerseRef.current.verseNumber,
            );
            pendingSurahSeekVerseRef.current = null;
          }
        })
        .catch(() => {});
    }

    if (pending && surahTimingsRef.current?.timings.length) {
      applySurahSeekForVerse(audio, pending.surahId, targetVerseNum);
      pendingSurahSeekVerseRef.current = null;
    }
  }, [
    isSurahModeReciter,
    playingVerse?.surahId,
    playingVerse?.verseNumber,
    settings.reciterId,
    activeReciterMeta.mp3QuranMoshafId,
    applySurahSeekForVerse,
  ]);

  const handleAudioTimeUpdate = useCallback(() => {
    const audio = audioRef.current;
    if (
      !audio ||
      !isSurahModeReciter ||
      !isPlaying ||
      !playingVerse ||
      !Number.isFinite(audio.duration) ||
      audio.duration <= 0
    ) {
      return;
    }

    const currentMs = audio.currentTime * 1000;
    const timingData = surahTimingsRef.current;

    // Surah-mode Echo Pause & Per-Ayah Repeat at ayah boundary
    if (
      timingData &&
      timingData.surahId === playingVerse.surahId &&
      timingData.timings.length > 0
    ) {
      const activeSlice = timingData.timings.find(
        (item) => item.ayah === playingVerse.verseNumber,
      );

      // Respectful Quran-priority queue: pause right as the current ayah completes and speak queued Tafsir
      if (
        pendingTafsirSpeechRef.current &&
        activeSlice &&
        currentMs >= activeSlice.endMs - 140
      ) {
        if (triggerQueuedTafsirSpeechIfAny()) return;
      }

      const effectiveRepeat = repeatVerse
        ? 0
        : (audioLoop?.ayahRepeatCount ?? ayahRepeatCount);
      const shouldRepeatSameAyah =
        effectiveRepeat === 0 || ayahRepeatDoneRef.current < effectiveRepeat;
      const useEchoPause = Boolean(
        audioLoop && typeof audioLoop.echoPauseEnabled === 'boolean'
          ? audioLoop.echoPauseEnabled
          : echoPauseEnabled,
      );

      if (
        activeSlice &&
        (useEchoPause || shouldRepeatSameAyah) &&
        currentMs >= activeSlice.endMs - 140
      ) {
        const boundaryToken = `${playingVerse.verseKey}:${ayahRepeatDoneRef.current}`;
        if (surahEchoBoundaryRef.current !== boundaryToken) {
          surahEchoBoundaryRef.current = boundaryToken;
          audio.pause();
          const naturalSec =
            Math.max(1.2, (activeSlice.endMs - activeSlice.startMs) / 1000) /
            (settings.playbackRate || 1);
          const waitMs = useEchoPause ? computeEchoPauseMs(naturalSec) : 450;
          const repNum = ayahRepeatDoneRef.current;
          const endAt = Date.now() + waitMs;

          clearEchoPause();
          setIsPlaying(false);
          if (useEchoPause) {
            setEchoPauseStatus({
              currentRep: repNum,
              totalReps: effectiveRepeat,
              remainingSec: Math.max(1, Math.ceil(waitMs / 1000)),
            });
            echoCountdownRef.current = window.setInterval(() => {
              const rem = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
              setEchoPauseStatus((prev) =>
                prev ? { ...prev, remainingSec: Math.max(1, rem) } : null,
              );
            }, 250);
          }

          echoPauseTimerRef.current = window.setTimeout(() => {
            clearEchoPause();
            const a = audioRef.current;
            if (!a) return;
            if (shouldRepeatSameAyah) {
              ayahRepeatDoneRef.current += 1;
              try {
                a.currentTime = Math.max(0, activeSlice.startMs / 1000);
              } catch {
                // ignore
              }
            } else {
              ayahRepeatDoneRef.current = 1;
            }
            a.playbackRate = settings.playbackRate || 1;
            setIsPlaying(true);
            a.play().catch(() => setIsPlaying(false));
          }, waitMs);
          return;
        }
      }
    }

    const hasVerifiedTimings = Boolean(
      timingData &&
        timingData.surahId === playingVerse.surahId &&
        timingData.timings.length > 0,
    );

    let computedAyah = playingVerse.verseNumber;
    let matchedStartMs = 0;
    if (hasVerifiedTimings && timingData) {
      let matchedItem = timingData.timings[0];
      for (const item of timingData.timings) {
        if (currentMs >= item.startMs) {
          matchedItem = item;
        } else {
          break;
        }
      }
      computedAyah = matchedItem.ayah;
      matchedStartMs = matchedItem.startMs;
    } else {
      // Without real verified per-ayah timings, NEVER guess page flips using crude linear division!
      // Keep highlighting steady on the current verse until timings load or audio ends naturally.
      return;
    }

    const nextKey = `${playingVerse.surahId}:${computedAyah}`;
    if (nextKey === lastSurahSyncAyahRef.current) return;

    const visibleMatch = allVisibleVerses.find((v) => v.verseKey === nextKey);
    if (visibleMatch) {
      if (pendingTafsirSpeechRef.current && nextKey !== playingVerse.verseKey) {
        if (triggerQueuedTafsirSpeechIfAny()) return;
      }
      lastSurahSyncAyahRef.current = nextKey;
      ayahRepeatDoneRef.current = 1;
      surahEchoBoundaryRef.current = '';
      setPlayingVerse(visibleMatch);
      setSelectedVerse(visibleMatch);
      return;
    }

    // Crossing onto the next Mushaf page: wait +240ms past the new ayah's startMs so the reciter
    // completely finishes the final word on the current page before turning!
    if (currentMs < matchedStartMs + 240) {
      return;
    }

    if (pendingTafsirSpeechRef.current && nextKey !== playingVerse.verseKey) {
      if (triggerQueuedTafsirSpeechIfAny()) return;
    }
    lastSurahSyncAyahRef.current = nextKey;
    ayahRepeatDoneRef.current = 1;
    surahEchoBoundaryRef.current = '';

    // Recitation crossed onto the next Mushaf page: sync visible page automatically!
    resolveVersePage(nextKey)
      .then((resolvedPage) => {
        pageChangeFromAudioRef.current = true;
        setCurrentPage(resolvedPage);
        fetchMushafPage(resolvedPage)
          .then((pData) => {
            const match = pData.verses.find((v) => v.verseKey === nextKey);
            if (match) {
              setPlayingVerse(match);
              setSelectedVerse(match);
            }
          })
          .catch(() => {});
      })
      .catch(() => {});
  }, [
    isSurahModeReciter,
    isPlaying,
    playingVerse,
    allVisibleVerses,
    repeatVerse,
    audioLoop,
    ayahRepeatCount,
    echoPauseEnabled,
    settings.playbackRate,
    computeEchoPauseMs,
    clearEchoPause,
    triggerQueuedTafsirSpeechIfAny,
  ]);

  const handleAudioError = useCallback(() => {
    if (playingVerse && !triedBackupCdnRef.current) {
      triedBackupCdnRef.current = true;
      loadAndPlayVerseAudio(playingVerse, settings.reciterId, true);
      return;
    }
    // If a surah-mode reciter lacks a specific surah (e.g. a reciter with 109/114 surahs),
    // seamlessly fall back to Sheikh Muhammad Jibril ayah-by-ayah audio so recitation never breaks!
    if (
      playingVerse &&
      isSurahModeReciter &&
      loadedReciterRef.current !== 'muhammad-jibreel'
    ) {
      loadedReciterRef.current = 'muhammad-jibreel';
      triedBackupCdnRef.current = false;
      loadAndPlayVerseAudio(playingVerse, 'muhammad-jibreel', false);
      return;
    }
    setIsPlaying(false);
  }, [playingVerse, settings.reciterId, isSurahModeReciter, loadAndPlayVerseAudio]);

  const handleStartAudioLoop = useCallback(
    (loop: AudioLoopRange | null) => {
      clearEchoPause();
      setAudioLoop(loop);
      loopIterationRef.current = 1;
      ayahRepeatDoneRef.current = 1;
      if (!loop) return;
      ensureHusaryMuallimForHifz();
      if (typeof loop.ayahRepeatCount === 'number') {
        setAyahRepeatCount(loop.ayahRepeatCount);
        setRepeatVerse(loop.ayahRepeatCount === 0);
      }
      if (typeof loop.echoPauseEnabled === 'boolean') {
        setEchoPauseEnabled(loop.echoPauseEnabled);
      }
      const [fromS, fromA] = loop.fromVerseKey.split(':').map(Number);
      const startPlaceholder = buildFallbackVerse(fromS, fromA, currentPage);
      const reciterForLoop = hifzAutoSwitchedRef.current
        ? settings.reciterId
        : 'husary-muallim';
      resolveVersePage(loop.fromVerseKey)
        .then((p) => {
          pageChangeFromAudioRef.current = true;
          setCurrentPage(p);
          startPlayingVerse({ ...startPlaceholder, pageNumber: p }, reciterForLoop);
        })
        .catch(() => startPlayingVerse(startPlaceholder, reciterForLoop));
    },
    [clearEchoPause, ensureHusaryMuallimForHifz, currentPage, settings.reciterId, startPlayingVerse],
  );

  const handleCycleAyahRepeat = useCallback(() => {
    const cycle = [1, 2, 3, 4, 5, 7, 0];
    const current = repeatVerse ? 0 : ayahRepeatCount;
    const idx = cycle.indexOf(current);
    const next = cycle[(idx + 1) % cycle.length];
    setAyahRepeatCount(next);
    setRepeatVerse(next === 0);
    ayahRepeatDoneRef.current = 1;
    if (next !== 1) {
      setEchoPauseEnabled(true);
    }
  }, [repeatVerse, ayahRepeatCount]);

  const handleChangeAyahRepeatCount = useCallback(
    (count: number) => {
      setAyahRepeatCount(count);
      setRepeatVerse(count === 0);
      ayahRepeatDoneRef.current = 1;
      if (count !== 1) {
        ensureHusaryMuallimForHifz();
        setEchoPauseEnabled(true);
      }
      setAudioLoop((prev) => (prev ? { ...prev, ayahRepeatCount: count } : prev));
    },
    [ensureHusaryMuallimForHifz],
  );

  const handleChangeReciter = (reciterId: string) => {
    hifzAutoSwitchedRef.current = true;
    updateSettings({ reciterId });
  };

  const handleCycleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5];
    const idx = speeds.indexOf(settings.playbackRate);
    const next = speeds[(idx + 1) % speeds.length];
    updateSettings({ playbackRate: next });
  };

  const handleSelectVerse = useCallback((verse: QuranVerse) => {
    setSelectedVerse(verse);
    setPopoverVerseKey((prev) =>
      prev === verse.verseKey ? null : verse.verseKey,
    );
  }, []);

  const handleOpenTafsir = useCallback((verse: QuranVerse) => {
    setSelectedVerse(verse);
    setTafsirOpen(true);
  }, []);

  // Lock background page scroll & hide outer floating widgets while Mushaf is open full-screen
  useEffect(() => {
    if (!onBack || isEmbeddedContainer) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.dataset.mushafOpen = 'true';
    window.dispatchEvent(
      new CustomEvent('zahed:mushaf-visibility', { detail: { open: true } }),
    );
    return () => {
      document.body.style.overflow = prevOverflow;
      delete document.body.dataset.mushafOpen;
      window.dispatchEvent(
        new CustomEvent('zahed:mushaf-visibility', { detail: { open: false } }),
      );
    };
  }, [onBack, isEmbeddedContainer]);

  // Honor initialOpenHifz prop & open the dedicated Hifz OR Khatmah modal separately
  useEffect(() => {
    if (initialOpenHifz) {
      if (initialHifzTab === 'khatmah') {
        setKhatmahModalOpen(true);
      } else {
        setHifzModalOpen(true);
        ensureHusaryMuallimForHifz();
      }
    }
  }, [initialOpenHifz, initialHifzTab, ensureHusaryMuallimForHifz]);

  useEffect(() => {
    if (hifzModalOpen) {
      ensureHusaryMuallimForHifz();
    }
  }, [hifzModalOpen, ensureHusaryMuallimForHifz]);

  // Honor initialOpenOffline prop (opens unified Mushaf Offline tab directly)
  useEffect(() => {
    if (initialOpenOffline) {
      setDrawerInitialTab('offline');
      setDrawerOpen(true);
    }
  }, [initialOpenOffline]);

  // Honor initialSurah / initialAyah / initialLaunchMode jumps (from Surah Index, Thematic Tree, Khatmah, or Rafiqi)
  useEffect(() => {
    if (!initialSurah || initialSurah < 1 || initialSurah > 114) return;
    const targetAyah = initialAyah && initialAyah >= 1 ? initialAyah : 1;
    const verseKey = `${initialSurah}:${targetAyah}`;
    let cancelled = false;
    resolveVersePage(verseKey)
      .then((pageNum) => {
        if (cancelled) return;
        setCurrentPage(pageNum);
        fetchMushafPage(pageNum)
          .then((pData) => {
            if (cancelled) return;
            const match =
              pData.verses.find((v) => v.verseKey === verseKey) ||
              pData.verses.find((v) => v.surahId === initialSurah) ||
              pData.verses[0];
            if (match) {
              setSelectedVerse(match);
              if (initialLaunchMode === 'read_and_listen') {
                startPlayingVerse(match);
              }
            }
          })
          .catch(() => {});
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [initialSurah, initialAyah, initialLaunchMode, startPlayingVerse]);

  // Keep active verse/page synced so Rafiqi knows what the user is currently reading
  useEffect(() => {
    const active = selectedVerse || playingVerse || primaryPageData?.verses[0];
    if (!active) return;
    try {
      localStorage.setItem(
        ACTIVE_VERSE_STORAGE_KEY,
        JSON.stringify({
          surahId: active.surahId,
          verseNumber: active.verseNumber,
          verseKey: active.verseKey,
          pageNumber: active.pageNumber || currentPage,
          updatedAt: Date.now(),
        }),
      );
    } catch {
      // ignore
    }
  }, [selectedVerse, playingVerse, primaryPageData, currentPage]);

  // Connect Rafiqi Hands-Free Mode live page, ayah, Riwayah, Tajweed, Tahajjud, fullscreen, auto-scroll & Tafsir controls to the Mushaf
  useEffect(() => {
    const onHandsFreeControl = (evt: Event) => {
      const detail = (evt as CustomEvent<{
        action?:
          | 'next_page'
          | 'prev_page'
          | 'goto_ayah'
          | 'goto_page'
          | 'read_current'
          | 'open_tafsir'
          | 'toggle_tajweed'
          | 'toggle_tahajjud'
          | 'toggle_fullscreen'
          | 'toggle_autoscroll'
          | 'set_riwayah'
          | 'open_offline'
          | 'open_tajweed_rules'
          | 'play_current_page'
          | 'pause_mushaf_audio';
        surahNumber?: number;
        fromAyah?: number;
        toAyah?: number;
        pageNumber?: number;
        autoplay?: boolean;
        tafsirEdition?: TafsirSourceId;
        riwayah?: RiwayahId;
        tajweedEnabled?: boolean;
        fullscreenEnabled?: boolean;
        autoScrollStop?: boolean;
        tajweedTab?: 'tajweed' | 'waqf' | 'sajdah';
      }>).detail;
      if (!detail?.action) return;

      if (detail.action === 'next_page') {
        handleNextPage();
        return;
      }
      if (detail.action === 'prev_page') {
        handlePrevPage();
        return;
      }
      if (
        detail.action === 'goto_page' &&
        typeof detail.pageNumber === 'number' &&
        detail.pageNumber >= 1 &&
        detail.pageNumber <= 604
      ) {
        setCurrentPage(Math.min(604, Math.max(1, Math.round(detail.pageNumber))));
        return;
      }
      if (detail.action === 'toggle_tajweed') {
        setSettings((prev) => {
          const nextScript: ScriptType =
            detail.tajweedEnabled === false
              ? 'uthmani'
              : detail.tajweedEnabled === true
                ? 'tajweed'
                : prev.scriptType === 'tajweed'
                  ? 'uthmani'
                  : 'tajweed';
          return { ...prev, scriptType: nextScript };
        });
        return;
      }
      if (detail.action === 'toggle_tahajjud') {
        handleToggleTahajjud();
        return;
      }
      if (detail.action === 'toggle_fullscreen') {
        setIsFullScreen((prev) =>
          typeof detail.fullscreenEnabled === 'boolean' ? detail.fullscreenEnabled : !prev,
        );
        return;
      }
      if (detail.action === 'toggle_autoscroll') {
        setSettings((prev) => ({
          ...prev,
          autoScrollSpeed: detail.autoScrollStop
            ? 0
            : ((prev.autoScrollSpeed || 0) + 1) % 5,
        }));
        return;
      }
      if (detail.action === 'set_riwayah' && detail.riwayah) {
        const validRiwayat: RiwayahId[] = ['hafs', 'warsh', 'qaloon', 'shubah', 'doori'];
        if (validRiwayat.includes(detail.riwayah)) {
          updateSettings({ riwayah: detail.riwayah });
        }
        return;
      }
      if (detail.action === 'open_offline') {
        setDrawerInitialTab('offline');
        setDrawerOpen(true);
        return;
      }
      if (detail.action === 'open_tajweed_rules') {
        setTajweedModalTab(detail.tajweedTab || 'tajweed');
        return;
      }
      if (detail.action === 'read_current' || detail.action === 'play_current_page') {
        const target = selectedVerse || playingVerse || primaryPageData?.verses[0] || null;
        if (target) {
          setSelectedVerse(target);
          startPlayingVerse(target);
        }
        return;
      }
      if (detail.action === 'pause_mushaf_audio') {
        if (audioRef.current) {
          audioRef.current.pause();
        }
        setIsPlaying(false);
        return;
      }
      if (detail.action === 'open_tafsir') {
        if (detail.tafsirEdition) {
          setTafsirInitialEdition(detail.tafsirEdition);
        }
        if (
          typeof detail.surahNumber === 'number' &&
          detail.surahNumber >= 1 &&
          detail.surahNumber <= 114
        ) {
          const ayahNum =
            typeof detail.fromAyah === 'number' && detail.fromAyah >= 1
              ? detail.fromAyah
              : 1;
          const verseKey = `${detail.surahNumber}:${ayahNum}`;
          resolveVersePage(verseKey)
            .then((pageNum) => {
              setCurrentPage(pageNum);
              fetchMushafPage(pageNum)
                .then((pData) => {
                  const match =
                    pData.verses.find((v) => v.verseKey === verseKey) ||
                    pData.verses.find((v) => v.surahId === detail.surahNumber) ||
                    pData.verses[0];
                  if (match) {
                    setSelectedVerse(match);
                    setTafsirOpen(true);
                  }
                })
                .catch(() => {});
            })
            .catch(() => {});
        } else {
          const fallbackVerse =
            selectedVerse || playingVerse || primaryPageData?.verses[0] || null;
          if (fallbackVerse) {
            setSelectedVerse(fallbackVerse);
            setTafsirOpen(true);
          }
        }
        return;
      }
      if (
        detail.action === 'goto_ayah' &&
        typeof detail.surahNumber === 'number' &&
        detail.surahNumber >= 1 &&
        detail.surahNumber <= 114
      ) {
        const fromAyah =
          typeof detail.fromAyah === 'number' && detail.fromAyah >= 1
            ? detail.fromAyah
            : 1;
        const verseKey = `${detail.surahNumber}:${fromAyah}`;
        resolveVersePage(verseKey)
          .then((pageNum) => {
            setCurrentPage(pageNum);
            fetchMushafPage(pageNum)
              .then((pData) => {
                const match =
                  pData.verses.find((v) => v.verseKey === verseKey) ||
                  pData.verses.find((v) => v.surahId === detail.surahNumber) ||
                  pData.verses[0];
                if (match) {
                  setSelectedVerse(match);
                  if (detail.autoplay) {
                    startPlayingVerse(match);
                  }
                }
              })
              .catch(() => {});
          })
          .catch(() => {});
      }
    };

    window.addEventListener(HANDSFREE_PAGE_CONTROL_EVENT, onHandsFreeControl);
    return () =>
      window.removeEventListener(
        HANDSFREE_PAGE_CONTROL_EVENT,
        onHandsFreeControl,
      );
  }, [
    handleNextPage,
    handlePrevPage,
    handleToggleTahajjud,
    updateSettings,
    startPlayingVerse,
    selectedVerse,
    playingVerse,
    primaryPageData,
  ]);

  const handleOpenSearch = useCallback(() => {
    setIndexInitialTab('surahs');
    setIndexOpen(true);
  }, []);

  const handleOpenJuz = useCallback(() => {
    setIndexInitialTab('juz');
    setIndexOpen(true);
  }, []);

  const handleOpenMenu = useCallback(() => {
    setDrawerInitialTab('appearance');
    setDrawerOpen(true);
  }, []);

  const handleCycleAutoScroll = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      autoScrollSpeed: ((prev.autoScrollSpeed || 0) + 1) % 5,
    }));
  }, []);

  const handleExportBackup = useCallback(() => {
    const payload = {
      app: 'zahid-mushaf',
      version: 1,
      exportedAt: new Date().toISOString(),
      currentPage,
      khatmah,
      bookmarks,
      settings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zahid-mushaf-backup-${getTodayDateStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [currentPage, khatmah, bookmarks, settings]);

  const handleImportBackup = useCallback(
    async (file: File): Promise<{ ok: boolean; message: string }> => {
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (!data || typeof data !== 'object' || data.app !== 'zahid-mushaf') {
          return {
            ok: false,
            message: 'الملف المحدد غير صالح كنسخة احتياطية لمصحف الزاهد.',
          };
        }
        if (data.khatmah && Array.isArray(data.khatmah.pagesRead)) {
          setKhatmah({
            ...DEFAULT_KHATMAH,
            ...data.khatmah,
            todayDate: getTodayDateStr(),
          });
        }
        if (Array.isArray(data.bookmarks)) {
          setBookmarks(data.bookmarks);
        }
        if (data.settings && typeof data.settings === 'object') {
          setSettings((prev) => ({
            ...prev,
            ...data.settings,
            themeId: MUSHAF_THEMES[data.settings.themeId as ThemeId]
              ? data.settings.themeId
              : prev.themeId,
          }));
        }
        if (
          typeof data.currentPage === 'number' &&
          data.currentPage >= 1 &&
          data.currentPage <= 604
        ) {
          setCurrentPage(data.currentPage);
        }
        return {
          ok: true,
          message: 'تمت استعادة الختمة والعلامات والإعدادات بنجاح.',
        };
      } catch {
        return {
          ok: false,
          message: 'تعذر قراءة الملف؛ يرجى اختيار ملف JSON صحيح.',
        };
      }
    },
    [],
  );

  const currentSurahId = primaryPageData?.verses[0]?.surahId || 1;
  const singlePageMaxWidth = Math.round(760 * Math.max(0.85, settings.pageZoom));

  const prevPageRef = useRef<number>(currentPage);
  const pageTurnDir = currentPage >= prevPageRef.current ? 1 : -1;
  useEffect(() => {
    prevPageRef.current = currentPage;
  }, [currentPage]);

  const dailyGoal = Math.max(1, khatmah.dailyGoalPages || 20);
  const dailyRead = Math.max(0, khatmah.pagesReadToday || 0);
  const dailyWirdPct = Math.min(100, Math.round((dailyRead / dailyGoal) * 100));

  return (
    <div
      className={`zahid-mushaf-shell ${isEmbeddedContainer ? 'h-full min-h-[540px]' : 'h-[100dvh]'} w-full max-w-full overflow-hidden flex flex-col transition-colors duration-300 ${className}`}
      style={{
        backgroundColor: theme.canvasBg,
        color: theme.uiText,
      }}
    >
      {/* Hidden Real Audio Element with Offline Cache, Backup CDN Failover & Surah Sync */}
      <audio
        ref={audioRef}
        onLoadedMetadata={handleAudioLoadedMetadata}
        onTimeUpdate={handleAudioTimeUpdate}
        onEnded={handleAudioEnded}
        onError={handleAudioError}
      />

      {/* Minimalist Full-Screen Top Return Strip with Live Daily Wird Progress (visible on mobile, tablet & desktop) */}
      {onBack && !isFullScreen && (
        <div
          dir={dir}
          className="relative shrink-0 border-b"
          style={{
            backgroundColor: theme.surfaceBg,
            borderColor: theme.surfaceBorder,
          }}
        >
          <div className="px-2.5 sm:px-4 py-1.5 flex items-center justify-between gap-2">
            <button
              type="button"
              data-tour-id="mushaf-back-btn"
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.pause();
                }
                setIsPlaying(false);
                onBack();
              }}
              className="zahed-motion-surface inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full border text-[11px] sm:text-xs font-bold cursor-pointer transition-transform hover:scale-[1.02] shrink-0"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.goldAccent,
                color: theme.accent,
              }}
            >
              <ArrowRight
                className={`w-3.5 h-3.5 shrink-0 ${isAr ? '' : 'rotate-180'}`}
              />
              <span>
                {backLabel && (isAr || backLabel !== 'رجوع للموسوعة')
                  ? backLabel
                  : t.backToEncyclopedia}
              </span>
            </button>

            <div className="min-w-0 flex items-center justify-center gap-1.5">
              <span
                className="text-[11px] sm:text-xs font-extrabold truncate"
                style={{ color: theme.uiText }}
              >
                {t.appTitle}
              </span>
              <span
                className="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold tabular-nums shrink-0 border"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                  color: theme.accent,
                }}
              >
                {isAr ? `ص ${formatNum(currentPage)}` : `P.${formatNum(currentPage)}`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setRoyalCardOpen(true)}
                title={isAr ? 'مشاركة بطاقة آية من هذه الصفحة' : 'Share Verse Card'}
                aria-label={isAr ? 'بطاقة آية' : 'Share Verse Card'}
                className="zahed-motion-surface inline-flex items-center gap-1 px-2 py-1 rounded-full border text-[10.5px] font-extrabold cursor-pointer transition-transform hover:scale-[1.03] shrink-0"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <Share2 className="w-3 h-3 shrink-0" />
                <span className="hidden sm:inline">{isAr ? 'بطاقة آية' : 'Card'}</span>
              </button>
              <button
                type="button"
                onClick={() => setKhatmahModalOpen(true)}
                title={isAr ? 'ختمة القرآن الكريم والورد اليومي' : 'Quran Khatmah & Daily Wird'}
                className="zahed-motion-surface inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold cursor-pointer transition-transform hover:scale-[1.03] shrink-0"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[10.5px] font-extrabold">
                  {isAr ? 'الورد' : 'Wird'}
                </span>
                <span className="tabular-nums text-[10.5px] font-extrabold">
                  {formatNum(dailyRead)}/{formatNum(dailyGoal)}
                </span>
                <span
                  className="w-10 sm:w-12 h-1.5 rounded-full overflow-hidden shrink-0 inline-block"
                  style={{ backgroundColor: theme.surfaceBorder }}
                >
                  <span
                    className="block h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(dailyRead > 0 ? 8 : 0, dailyWirdPct)}%`,
                      background:
                        dailyWirdPct >= 100
                          ? 'linear-gradient(90deg, #10b981, #34d399)'
                          : `linear-gradient(90deg, ${theme.goldAccent}, ${theme.accent})`,
                    }}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Continuous 2.5px Illuminated Daily Wird Progress Thread across full width */}
          <div
            className="w-full h-[2.5px] overflow-hidden"
            style={{ backgroundColor: theme.surfaceBorder }}
          >
            <div
              className="h-full transition-all duration-500"
              style={{
                width: `${dailyWirdPct}%`,
                background:
                  dailyWirdPct >= 100
                    ? 'linear-gradient(90deg, #059669, #34d399)'
                    : `linear-gradient(90deg, ${theme.goldAccent}, ${theme.accent})`,
              }}
            />
          </div>
        </div>
      )}

      {/* Dismissible Re-Open Guided Tour Banner (auto-hides after 4s) */}
      {!tourOpen && showTourBanner && !settings.pureFocusMode && !isFullScreen && (
        <div
          dir={dir}
          className="px-2.5 sm:px-4 py-1 flex items-center justify-center gap-2 text-[11px] border-b shrink-0"
          style={{
            backgroundColor: theme.ayahHighlight,
            borderColor: theme.surfaceBorder,
            color: theme.uiText,
          }}
        >
          <Compass className="w-3.5 h-3.5 shrink-0" style={{ color: theme.goldAccent }} />
          <span className="truncate font-medium">{t.tourBannerText}</span>
          <button
            type="button"
            onClick={() => setTourOpen(true)}
            className="px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer shrink-0 transition-transform hover:scale-[1.03]"
            style={{
              backgroundColor: theme.accent,
              color: theme.pageBg,
            }}
          >
            {t.showTour}
          </button>
          <button
            type="button"
            onClick={() => setShowTourBanner(false)}
            aria-label={t.close}
            className="p-0.5 rounded-full cursor-pointer opacity-75 hover:opacity-100 shrink-0"
            style={{ color: theme.mutedText }}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Fit-to-Viewport Mushaf Canvas Stage */}
      <main
        className={`flex-1 min-h-0 w-full max-w-full mx-auto flex flex-col justify-center ${
          isFullScreen
            ? 'p-0'
            : settings.pageZoom >= 1.2
              ? 'p-1 sm:p-1.5'
              : 'p-1.5 sm:p-3'
        }`}
      >
        {pageError && (
          <div
            dir={dir}
            className="max-w-xl mx-auto mb-2 px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-3 shrink-0"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.goldAccent,
              color: theme.uiText,
            }}
          >
            <span>{pageError}</span>
            <button
              type="button"
              onClick={() => setCurrentPage((p) => p)}
              className="px-3 py-1 rounded-full text-xs font-bold cursor-pointer shrink-0"
              style={{ backgroundColor: theme.accent, color: theme.pageBg }}
            >
              {t.retry}
            </button>
          </div>
        )}

        {loadingPage && !primaryPageData ? (
          <div
            dir={dir}
            className="max-w-[760px] w-full h-full mx-auto rounded-2xl border flex flex-col items-center justify-center gap-3"
            style={{
              backgroundColor: theme.pageBg,
              borderColor: theme.surfaceBorder,
              color: theme.mutedText,
            }}
          >
            <BookOpen className="w-6 h-6" style={{ color: theme.goldAccent }} />
            <p className="text-sm font-medium">
              {t.loadingPage} {formatNum(currentPage)}...
            </p>
          </div>
        ) : settings.viewMode === '3d-flip' ? (
          <MushafFlipBook3D
            rightPageData={primaryPageData}
            leftPageData={partnerPageData}
            rightPageNumber={rightSpreadPageNum}
            leftPageNumber={leftSpreadPageNum}
            isDesktopSpread={isDesktopViewport}
            theme={theme}
            settings={settings}
            activeVerseKey={selectedVerse?.verseKey || null}
            playingVerseKey={playingVerse?.verseKey || null}
            activeWordPosition={activeWordPosition}
            popoverVerseKey={popoverVerseKey}
            bookmarkedKeys={bookmarkedKeys}
            riwayahTexts={riwayahTexts}
            hideFooterControls={audioBarOpen}
            onSelectVerse={handleSelectVerse}
            onDismissPopover={() => setPopoverVerseKey(null)}
            onOpenTafsir={handleOpenTafsir}
            onPlayVerse={(v) => startPlayingVerse(v)}
            onToggleBookmark={toggleBookmark}
            onInspectWord={(w, v) => setInspectedTarget({ word: w, verse: v })}
            onOpenMutashabihat={(v) => {
              setMutashabihatVerse(v);
              setMutashabihatOpen(true);
            }}
            onOpenStudio={(v) => {
              setStudioVerse(v);
              setStudioOpen(true);
            }}
            onOpenTajweedRules={(tab = 'tajweed') => setTajweedModalTab(tab)}
            onCycleAutoScroll={handleCycleAutoScroll}
            onResetRiwayah={() => updateSettings({ riwayah: 'hafs' })}
            onNextSpread={handleNextPage}
            onPrevSpread={handlePrevPage}
            onOpenSearch={handleOpenSearch}
            onOpenJuz={handleOpenJuz}
            onOpenMenu={handleOpenMenu}
            onOpenHifz={() => {
              ensureHusaryMuallimForHifz();
              setHifzModalOpen(true);
            }}
            onDisableHifz={() => updateSettings({ hifzMode: 'off' })}
            onToggleFocus={() =>
              updateSettings({ pureFocusMode: !settings.pureFocusMode })
            }
            isFullScreen={isFullScreen}
            onToggleFullScreen={() => setIsFullScreen((f) => !f)}
            activeUnifiedMode={activeUnifiedMode}
            onSelectUnifiedMode={handleSelectUnifiedMode}
            onZoomIn={() => adjustZoom(0.1)}
            onZoomOut={() => adjustZoom(-0.1)}
            isAudioPlaying={isPlaying}
            onQuickToggleAudio={handleQuickToggleAudio}
          />
        ) : (
          <div
            className="mx-auto transition-all duration-200 w-full h-full min-h-0"
            style={{
              maxWidth: isFullScreen
                ? '100%'
                : `min(100%, ${singlePageMaxWidth}px)`,
            }}
          >
            {primaryPageData && (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`mushaf-page-${primaryPageData.pageNumber}-${settings.viewMode}`}
                  initial={{ opacity: 0.35, x: (isAr ? -1 : 1) * pageTurnDir * 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0.25, x: (isAr ? 1 : -1) * pageTurnDir * 16 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full min-h-0"
                >
                  <MushafPage2D
                    pageData={primaryPageData}
                    theme={theme}
                    settings={settings}
                    activeVerseKey={selectedVerse?.verseKey || null}
                    playingVerseKey={playingVerse?.verseKey || null}
                    activeWordPosition={activeWordPosition}
                    popoverVerseKey={popoverVerseKey}
                    bookmarkedKeys={bookmarkedKeys}
                    riwayahTexts={riwayahTexts}
                    hideFooterControls={audioBarOpen}
                    onSelectVerse={handleSelectVerse}
                    onDismissPopover={() => setPopoverVerseKey(null)}
                    onOpenTafsir={handleOpenTafsir}
                    onPlayVerse={(v) => startPlayingVerse(v)}
                    onToggleBookmark={toggleBookmark}
                    onInspectWord={(w, v) => setInspectedTarget({ word: w, verse: v })}
                    onOpenMutashabihat={(v) => {
                      setMutashabihatVerse(v);
                      setMutashabihatOpen(true);
                    }}
                    onOpenStudio={(v) => {
                      setStudioVerse(v);
                      setStudioOpen(true);
                    }}
                    onOpenTajweedRules={(tab = 'tajweed') => setTajweedModalTab(tab)}
                    onCycleAutoScroll={handleCycleAutoScroll}
                    onResetRiwayah={() => updateSettings({ riwayah: 'hafs' })}
                    onOpenSearch={handleOpenSearch}
                    onOpenJuz={handleOpenJuz}
                    onOpenMenu={handleOpenMenu}
                    onOpenHifz={() => {
                      ensureHusaryMuallimForHifz();
                      setHifzModalOpen(true);
                    }}
                    onDisableHifz={() => updateSettings({ hifzMode: 'off' })}
                    onPrevPage={handlePrevPage}
                    onNextPage={handleNextPage}
                    onToggleFocus={() =>
                      updateSettings({ pureFocusMode: !settings.pureFocusMode })
                    }
                    isFullScreen={isFullScreen}
                    onToggleFullScreen={() => setIsFullScreen((f) => !f)}
                    activeUnifiedMode={activeUnifiedMode}
                    onSelectUnifiedMode={handleSelectUnifiedMode}
                    onZoomIn={() => adjustZoom(0.1)}
                    onZoomOut={() => adjustZoom(-0.1)}
                    isAudioPlaying={isPlaying}
                    onQuickToggleAudio={handleQuickToggleAudio}
                    onPrevAyah={handlePrevAyah}
                    onNextAyah={handleNextAyah}
                    onSwitchToPageView={() =>
                      updateSettings({ viewMode: '2d-single', layoutStyle: 'flowing' })
                    }
                    pendingTafsirSpeechId={pendingTafsirSpeech?.id || null}
                    onRequestTafsirSpeech={handleRequestTafsirSpeech}
                  />
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        )}
      </main>

      {/* Docked Compact Floating Audio Player */}
      <MiniAudioBar
        open={audioBarOpen}
        theme={theme}
        isPlaying={isPlaying}
        playingVerse={playingVerse}
        reciterId={settings.reciterId}
        favoriteReciterIds={favoriteReciterIds}
        playbackRate={settings.playbackRate}
        repeatVerse={repeatVerse}
        ayahRepeatCount={ayahRepeatCount}
        onCycleAyahRepeat={handleCycleAyahRepeat}
        echoPauseStatus={echoPauseStatus}
        isSurahModeReciter={isSurahModeReciter}
        audioLoop={audioLoop}
        onClearLoop={() => {
          clearEchoPause();
          setAudioLoop(null);
        }}
        onOpenHifz={() => {
          ensureHusaryMuallimForHifz();
          setHifzModalOpen(true);
        }}
        onOpenStudio={() => {
          setStudioVerse(selectedVerse || allVisibleVerses[0] || null);
          setStudioOpen(true);
        }}
        onChangeReciter={handleChangeReciter}
        onCycleSpeed={handleCycleSpeed}
        onToggleRepeat={() => setRepeatVerse((r) => !r)}
        onTogglePlay={handleTogglePlay}
        onNextAyah={handleNextAyah}
        onPrevAyah={handlePrevAyah}
        onNextPage={handleNextPage}
        onPrevPage={handlePrevPage}
        onOpenAudioSettings={() => {
          setDrawerInitialTab('audio');
          setDrawerOpen(true);
        }}
        onClose={() => {
          clearEchoPause();
          if (audioRef.current) audioRef.current.pause();
          setIsPlaying(false);
          setAudioBarOpen(false);
        }}
      />

      {/* Contextual Tafsir Bottom Sheet (Native 9-Language + Audio Playback) */}
      <TafsirBottomSheet
        open={tafsirOpen}
        verse={selectedVerse}
        theme={theme}
        initialEdition={tafsirInitialEdition}
        pendingTafsirSpeechId={pendingTafsirSpeech?.id || null}
        onRequestTafsirSpeech={handleRequestTafsirSpeech}
        onClose={() => setTafsirOpen(false)}
      />

      {/* Word Gharib & Occurrences Inspector Modal (Native 9-Language + Audio Playback) */}
      <WordInspectorModal
        open={Boolean(inspectedTarget)}
        word={inspectedTarget?.word || null}
        verse={inspectedTarget?.verse || null}
        theme={theme}
        onClose={() => setInspectedTarget(null)}
        onNavigatePage={goToPage}
      />

      {/* Interactive 9-Language Guided Onboarding Tour */}
      <MushafGuidedTourModal
        open={tourOpen}
        theme={theme}
        onClose={handleCloseTour}
      />

      {/* Quran-Script-Safe 9-Language Wrapper for Drawers, Modals & Verse Studio */}
      <MushafLocaleWrapper locale={locale}>
        {/* Tabbed Settings, Themes & Offline Manager Drawer */}
        <ThemeLabDrawer
          open={drawerOpen}
          initialTab={drawerInitialTab}
          onClose={() => setDrawerOpen(false)}
          settings={settings}
          theme={theme}
          currentPage={currentPage}
          offlineConfig={offlineConfig}
          favoriteReciterIds={favoriteReciterIds}
          onToggleFavoriteReciter={handleToggleFavoriteReciter}
          onUpdate={updateSettings}
          onToggleTahajjud={handleToggleTahajjud}
          onSelectReadingMode={handleSelectReadingMode}
          onChangeHifzMode={handleChangeHifzMode}
          onUpdateOfflineConfig={handleUpdateOfflineConfig}
          onOpenHifz={() => {
            ensureHusaryMuallimForHifz();
            setHifzModalOpen(true);
          }}
          onOpenKhatmah={() => {
            setKhatmahModalOpen(true);
          }}
          onOpenStudio={() => {
            setStudioVerse(selectedVerse || allVisibleVerses[0] || null);
            setStudioOpen(true);
          }}
          onOpenMutashabihat={() => {
            setMutashabihatVerse(selectedVerse || null);
            setMutashabihatOpen(true);
          }}
          onOpenTajweedRules={() => setTajweedModalTab('tajweed')}
          onOpenAbout={() => setAboutOpen(true)}
        />

        {/* Dedicated Memorization & Live Voice Recitation Modal */}
        <HifzModal
          open={hifzModalOpen}
          onClose={() => setHifzModalOpen(false)}
          theme={theme}
          currentSurahId={currentSurahId}
          hifzMode={settings.hifzMode}
          onChangeHifzMode={handleChangeHifzMode}
          ayahRepeatCount={repeatVerse ? 0 : ayahRepeatCount}
          onChangeAyahRepeatCount={handleChangeAyahRepeatCount}
          echoPauseEnabled={echoPauseEnabled}
          onToggleEchoPause={(enabled) => {
            setEchoPauseEnabled(enabled);
            setAudioLoop((prev) =>
              prev ? { ...prev, echoPauseEnabled: enabled } : prev,
            );
          }}
          echoPauseMode={echoPauseMode}
          onChangeEchoPauseMode={setEchoPauseMode}
          echoExtraSec={echoExtraSec}
          onChangeEchoExtraSec={setEchoExtraSec}
          echoCustomSec={echoCustomSec}
          onChangeEchoCustomSec={setEchoCustomSec}
          activeReciterName={activeReciterMeta.nameAr}
          onOpenReciters={() => {
            setDrawerInitialTab('audio');
            setDrawerOpen(true);
          }}
          audioLoop={audioLoop}
          onStartAudioLoop={handleStartAudioLoop}
        />

        {/* Dedicated Personal & Group Quran Khatmah Modal */}
        <KhatmahModal
          open={khatmahModalOpen}
          onClose={() => setKhatmahModalOpen(false)}
          theme={theme}
          currentPage={currentPage}
          khatmah={khatmah}
          onMarkCurrentPageRead={() => markPageRead(currentPage)}
          onChangeDailyGoal={(pages) =>
            setKhatmah((prev) => ({ ...prev, dailyGoalPages: pages }))
          }
          onResetKhatmah={() =>
            setKhatmah({
              ...DEFAULT_KHATMAH,
              todayDate: getTodayDateStr(),
            })
          }
          onResumePage={(p) => goToPage(p)}
          onExportBackup={handleExportBackup}
          onImportBackup={handleImportBackup}
          onOpenGroupKhatmah={onOpenGroupKhatmah}
        />

        {/* Mutashabihat Assistant Modal */}
        <MutashabihatModal
          open={mutashabihatOpen}
          verse={mutashabihatVerse}
          theme={theme}
          onClose={() => setMutashabihatOpen(false)}
          onNavigatePage={goToPage}
        />

        {/* Verse Card Image & Recitation Video Studio */}
        <VerseStudioModal
          open={studioOpen}
          initialVerse={studioVerse}
          currentSurahId={currentSurahId}
          theme={theme}
          fontId={settings.fontId}
          reciterId={settings.reciterId}
          onClose={() => setStudioOpen(false)}
        />

        {/* Tajweed, Waqf & Sajdah Rules Guide Modal */}
        <TajweedRulesModal
          open={Boolean(tajweedModalTab)}
          initialTab={tajweedModalTab || 'tajweed'}
          theme={theme}
          onClose={() => setTajweedModalTab(null)}
          onNavigatePage={goToPage}
        />

        {/* Surah, Juz, Search & Bookmarks Modal */}
        <IndexSearchModal
          open={indexOpen}
          onClose={() => setIndexOpen(false)}
          initialTab={indexInitialTab}
          theme={theme}
          currentPage={currentPage}
          bookmarks={bookmarks}
          onNavigatePage={goToPage}
          onRemoveBookmark={removeBookmark}
        />

        {/* Respectful About & Dedication Modal */}
        {aboutOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55"
            onClick={() => setAboutOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border p-6 shadow-2xl"
              style={{
                backgroundColor: theme.surfaceBg,
                borderColor: theme.goldAccent,
                color: theme.uiText,
              }}
            >
              <div
                className="flex items-center justify-between pb-3 mb-4 border-b"
                style={{ borderColor: theme.surfaceBorder }}
              >
                <h2 className="text-lg font-bold" style={{ color: theme.accent }}>
                  {t.appTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setAboutOpen(false)}
                  className="p-1.5 rounded-full border cursor-pointer"
                  style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-sm leading-7">
                <p>
                  واجهة قرآنية مجانية بالكامل لوجه الله تعالى ضمن{' '}
                  <strong>موسوعة الزاهد</strong>، تمنح القارئ تجربة مصحف حقيقي
                  بخط مجمع الملك فهد وزخارف تذهيبية متكاملة.
                </p>

                <div
                  className="p-3.5 rounded-xl border space-y-1.5 text-xs"
                  style={{
                    backgroundColor: theme.pageBg,
                    borderColor: theme.surfaceBorder,
                  }}
                >
                  <div
                    className="font-bold flex items-center gap-1.5"
                    style={{ color: theme.accent }}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>المزايا المتوفرة مجاناً للجميع:</span>
                  </div>
                  <p>• ضغطة مطوّلة على أي آية للتفسير والرسم الإملائي والغريب والمتشابهات.</p>
                  <p>• نقرتان على أي آية لبدء التلاوة مع تظليل الكلمات لحظياً وتقليب الصفحات.</p>
                  <p>
                    • {toArabicIndicDigits(Object.keys(MUSHAF_THEMES).length)} سمة معمارية وحرة،{' '}
                    {toArabicIndicDigits(BORDER_OPTIONS.length)} زخارف، ١٠ خطوط، ٥ روايات، واستوديو
                    فيديو.
                  </p>
                </div>

                <div
                  className="p-3.5 rounded-xl border text-xs leading-6"
                  style={{
                    backgroundColor: theme.bannerBg,
                    borderColor: theme.goldAccent,
                    color: '#FAF4E4',
                  }}
                >
                  <div className="font-bold flex items-center gap-1.5 mb-1">
                    <Heart className="w-3.5 h-3.5" style={{ color: theme.goldAccent }} />
                    <span>إهداء وصدقة جارية</span>
                  </div>
                  <p>
                    رحمةٌ ونورٌ على روح الوالد <strong>مصطفى بسيوني</strong> رحمه الله
                    وغفر له، وذخرٌ وبركةٌ لأولاده، نسأل الله أن ينفع به في الدارين.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        <IslamicShareCardModal
          open={royalCardOpen}
          onClose={() => setRoyalCardOpen(false)}
          payload={(() => {
            const targetVerse =
              playingVerse || primaryPageData?.verses[0] || null;
            const surahMeta = SURAHS.find(
              (s) => s.id === (targetVerse?.surahId || currentSurahId)
            );
            const surahLabel = surahMeta ? `سورة ${surahMeta.nameArabic}` : 'القرآن الكريم';
            const ayahNum = targetVerse?.verseNumber
              ? toArabicIndicDigits(targetVerse.verseNumber)
              : '';
            return {
              badge: `${surahLabel} • صفحة ${toArabicIndicDigits(currentPage)}`,
              mainText: targetVerse?.textUthmani
                ? `﴿ ${targetVerse.textUthmani} ﴾`
                : '﴿ إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ ﴾',
              sourceText: ayahNum ? `${surahLabel} — الآية ${ayahNum}` : surahLabel,
            };
          })()}
        />
      </MushafLocaleWrapper>
    </div>
  );
}
