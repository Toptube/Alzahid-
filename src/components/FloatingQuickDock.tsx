import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  BookOpen,
  CalendarHeart,
  ExternalLink,
  Headphones,
  Home,
  Loader2,
  Maximize2,
  MoonStar,
  Pause,
  Play,
  Radio,
  Settings,
  SkipBack,
  SkipForward,
  Star,
  Timer,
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
import { OFFICIAL_LOGO_AR_SRC, OFFICIAL_LOGO_EN_SRC } from './BrandMark';
import { openDailyFaithModal } from './home/DailyFaithHeroCard';
import { TriColorHeartBadge } from './worship/HeartPurificationStage';
import { openPermissionsSetupWizard } from './WorshipOnboardingModal';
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
  skipWorshipAudioNext,
  skipWorshipAudioPrev,
  startBackgroundAdhkarPlaylist,
  stopAdhanAudio,
  subscribeWorshipAudioState,
  togglePauseWorshipAudio,
  unlockWorshipBackgroundAudio,
  type WorshipAudioUiState,
} from '../lib/worshipAudioEngine';
import {
  exitMinimizedOrbMode,
  isMinimizedToOrb,
  loadZahidOrbPrefs,
  subscribeMinimizedOrbMode,
  subscribeZahidOrbPrefs,
  type ZahidOrbPrefs,
} from '../lib/zahidOrbSettings';
import { formatDigits } from '../lib/arabicDigits';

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
      'https://download.quranicaudio.com/quran/muhammad_jibreel/',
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
    servers.push('https://download.quranicaudio.com/quran/muhammad_jibreel/');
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
          ? Math.max(0.14, Math.min(0.84, parsed.yRatio))
          : 0.78;
      return { side, yRatio };
    }
  } catch {
    // ignore
  }
  return { side: defaultSide, yRatio: 0.78 };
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
    currentTime,
    duration,
    errorMsg,
    sleepTimerMode,
    sleepRemainingSec,
    setSleepTimer,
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
  const [subPanel, setSubPanel] = useState<'none' | 'audio' | 'alerts'>('none');
  const [audioSourceTab, setAudioSourceTab] = useState<'quran' | 'adhkar' | 'radio'>('quran');
  const [showSleepRow, setShowSleepRow] = useState(false);

  const [orbPos, setOrbPos] = useState<OrbPosition>(() => loadSavedOrbPos(defaultSide));
  const [isDragging, setIsDragging] = useState(false);
  const [dragCoords, setDragCoords] = useState<{ x: number; y: number } | null>(null);
  const [isIdleTucked, setIsIdleTucked] = useState(true);
  const idleTimerRef = useRef<number | null>(null);
  const dragStartRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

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
  const [minimizedToOrb, setMinimizedToOrb] = useState<boolean>(() => isMinimizedToOrb());
  const [standbyClock, setStandbyClock] = useState<Date>(() => new Date());

  const [notifications, setNotifications] = useState<LoggedNotificationItem[]>(() =>
    loadRecentNotifications()
  );

  // ALL HOOKS MUST RUN UNCONDITIONALLY ABOVE ANY EARLY RETURN!
  useEffect(() => {
    const unsubWorship = subscribeWorshipAudioState(setWorshipState);
    const unsubReciters = subscribeReciterCatalog(() => setCatalogTick((t) => t + 1));
    const unsubOrbPrefs = subscribeZahidOrbPrefs(setOrbPrefs);
    const unsubMinimized = subscribeMinimizedOrbMode((val) => {
      setMinimizedToOrb(val);
      if (val) {
        setExpanded(false);
        setSubPanel('none');
      }
    });
    void hydrateLiveMp3QuranReciters();

    const syncNotifs = () => setNotifications(loadRecentNotifications());
    window.addEventListener('zahed:notification-logged', syncNotifs);
    window.addEventListener('storage', syncNotifs);

    return () => {
      unsubWorship();
      unsubReciters();
      unsubOrbPrefs();
      unsubMinimized();
      window.removeEventListener('zahed:notification-logged', syncNotifs);
      window.removeEventListener('storage', syncNotifs);
    };
  }, []);

  useEffect(() => {
    if (!minimizedToOrb) return;
    setStandbyClock(new Date());
    const id = window.setInterval(() => setStandbyClock(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [minimizedToOrb]);

  const reciterChoices = useMemo<ReciterChoice[]>(() => {
    void catalogTick;
    const favIds = loadFavoriteReciterIds();
    const favSet = new Set(favIds);
    const unified = getUnifiedRecitersSync();
    const list: ReciterChoice[] = [];
    const seen = new Set<string>();

    for (const favId of favIds) {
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
  }, [catalogTick]);

  const activeReciterChoice = useMemo<ReciterChoice>(
    () =>
      reciterChoices.find((r) => r.id === selectedReciterId) ||
      reciterChoices[0] || { ...CLASSIC_BG_RECITERS[0], isFavorite: false },
    [reciterChoices, selectedReciterId]
  );

  // Verified live radio stations (Cairo Official + Makkah + top verified)
  const topStations = useMemo(() => {
    const cairo = ALL_STATIONS.find((s) => s.id === 'cairo-quran-official');
    const rest = ALL_STATIONS.filter((s) => s.id !== 'cairo-quran-official').slice(0, 3);
    return cairo ? [cairo, ...rest] : ALL_STATIONS.slice(0, 4);
  }, []);

  useEffect(() => {
    if (track?.surahNumber && track.surahNumber !== selectedSurah) {
      setSelectedSurah(track.surahNumber);
    }
  }, [track?.surahNumber, selectedSurah]);

  const wakeOrb = useCallback(() => {
    setIsIdleTucked(false);
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = window.setTimeout(() => {
      setIsIdleTucked(true);
    }, 4000);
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
    }, 4000);
    return () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, [expanded, isDragging]);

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

  const activeSubtitle = useMemo(() => {
    if (activeMode === 'quran' && track) {
      return isAr ? track.reciterNameAr : track.reciterNameEn;
    }
    if (activeMode === 'radio' && radioTrack) {
      return isAr
        ? radioTrack.subtitleAr || 'بث مباشر'
        : radioTrack.subtitleEn || 'Live Radio';
    }
    if (activeMode === 'adhkar') {
      return worshipState.subtitle || (isAr ? 'في الخلفية' : 'Background');
    }
    return '';
  }, [activeMode, track, radioTrack, worshipState.subtitle, isAr]);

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
    const orbSize = 40;
    const x = orbPos.side === 'left' ? 6 : Math.max(6, vw - orbSize - 6);
    const y = Math.max(76, Math.min(vh - 96, Math.round(orbPos.yRatio * vh)));
    return { x, y };
  }, [orbPos]);

  // SAFE conditional returns — strictly AFTER all hooks!
  if (!minimizedToOrb && !orbPrefs.enabled) {
    return null;
  }
  if (!minimizedToOrb && orbPrefs.visibilityMode === 'background_only' && !activeMode) {
    return null;
  }
  const isInsideQuranMushaf = route.view === 'encyclopedia' && route.slug === 'quran';
  if (!minimizedToOrb && isInsideQuranMushaf && !activeMode) {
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
    exitMinimizedOrbMode();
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
      const nextX = Math.max(4, Math.min(vw - 44, info.originX + dx));
      const nextY = Math.max(72, Math.min(vh - 88, info.originY + dy));
      setDragCoords({ x: nextX, y: nextY });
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
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const finalX = dragCoords ? dragCoords.x : info.originX;
      const finalY = dragCoords ? dragCoords.y : info.originY;
      const snappedSide: 'left' | 'right' = finalX + 20 < vw / 2 ? 'left' : 'right';
      const clampedRatio = Math.max(0.14, Math.min(0.84, finalY / Math.max(1, vh)));
      const nextPos: OrbPosition = { side: snappedSide, yRatio: clampedRatio };
      setOrbPos(nextPos);
      setDragCoords(null);
      setIsDragging(false);
      wakeOrb();
      try {
        localStorage.setItem(ORB_POS_STORAGE_KEY, JSON.stringify(nextPos));
      } catch {
        // ignore
      }
      return;
    }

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
  // When idle, tuck 50% of the 40px orb outside the screen edge (6px margin + 20px half-orb = 26px shift)
  // so only its glowing rotating golden rim peeks out cleanly without obstructing any content.
  const tuckShiftPx =
    !isDragging && !expanded && isIdleTucked
      ? orbPos.side === 'left'
        ? -26
        : 26
      : 0;
  const orbOpacity = !isDragging && !expanded && isIdleTucked ? 0.56 : 1;

  const progressPct =
    activeMode === 'quran' && duration > 0
      ? Math.min(100, (currentTime / duration) * 100)
      : 0;

  const logoSrc = isAr ? OFFICIAL_LOGO_AR_SRC : OFFICIAL_LOGO_EN_SRC;

  const standbyHours = standbyClock.getHours();
  const standbyMinutes = standbyClock.getMinutes();
  const standbyHour12 = standbyHours % 12 || 12;
  const standbySuffix = isAr ? (standbyHours >= 12 ? 'م' : 'ص') : standbyHours >= 12 ? 'PM' : 'AM';
  const standbyTimeLabel = `${String(standbyHour12).padStart(2, '0')}:${String(standbyMinutes).padStart(2, '0')} ${standbySuffix}`;

  // Keep the expanded toolbar strictly clear of «جوهرة الزاهد» on narrow phones (zero overlap!).
  const isOrbNearBottom =
    typeof window !== 'undefined' && displayY > window.innerHeight - 108;
  const dockClearanceClass =
    orbPos.side === 'right'
      ? 'pr-[58px] pl-2.5 items-start sm:px-4 sm:items-center'
      : 'pl-[58px] pr-2.5 items-end sm:px-4 sm:items-center';

  return (
    <>
      {/* ====================================================================
          MINIMIZED-TO-ORB STANDBY SANCTUARY (Triggered via top header «—» button)
          Keeps audio & alerts alive while letting «جوهرة الزاهد» float cleanly.
          Tapping the orb opens its quick-icon toolbar WITHOUT restoring full screen.
         ==================================================================== */}
      {minimizedToOrb && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'وضع السكون — جوهرة الزاهد' : 'Al-Zahid Standby Mode'}
          className="fixed inset-0 z-[45] bg-[radial-gradient(circle_at_50%_22%,#103e32_0%,#061c16_62%,#030e0b_100%)] text-white flex flex-col items-center justify-center p-6 text-center select-none"
        >
          <div className="max-w-xs w-full space-y-5">
            <div className="mx-auto w-20 h-20 rounded-full border border-[#d4af37]/50 bg-[#0b2e25]/80 p-3 shadow-[0_0_40px_rgba(212,175,55,0.18)] flex items-center justify-center">
              <img
                src={logoSrc}
                alt={isAr ? 'موسوعة الزاهد' : 'Al-Zahid'}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="space-y-1.5">
              <div
                dir="ltr"
                className="text-4xl font-extrabold tracking-tight text-[#f3dca0] tabular-nums"
              >
                {standbyTimeLabel}
              </div>
              <p className="text-xs font-bold text-emerald-100/90">
                {isAr
                  ? 'التطبيق مصغّر في «جوهرة الزاهد» — الصوت والتنبيهات يعملان بالخلفية'
                  : 'Minimized to Al-Zahid Orb — audio & alerts stay active'}
              </p>
              <p className="text-[11px] text-white/60 leading-relaxed">
                {isAr
                  ? 'اضغط على الجوهرة العائمة لفتح الاختصارات السريعة دون توسيع الشاشة، أو اضغط الزر أدناه للعودة للتطبيق.'
                  : 'Tap the floating orb for quick shortcuts without leaving standby, or restore the full app below.'}
              </p>
            </div>

            {activeMode && (
              <div className="rounded-2xl border border-[#d4af37]/35 bg-white/8 backdrop-blur-sm px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-start">
                <button
                  type="button"
                  onClick={handlePrimaryPlayToggle}
                  aria-label={isAnyPlaying ? 'Pause' : 'Play'}
                  className="w-9 h-9 rounded-full bg-[#d4af37] text-[#0c1d18] inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  {isAnyLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isAnyPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-white truncate">{activeTitle}</div>
                  <div className="text-[10.5px] text-[#ecd084] truncate">{activeSubtitle}</div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => exitMinimizedOrbMode()}
              className="w-full min-h-[44px] px-4 rounded-xl bg-[#d4af37] hover:bg-[#e1be52] text-[#0b1f19] text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
              <span>{isAr ? 'توسيع والعودة للتطبيق' : 'Restore Full App'}</span>
            </button>
          </div>
        </div>
      )}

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
          ULTRA-LIGHT COMPACT ICON-FIRST DOCK + ON-DEMAND SUB-CARDS
          (Opens small & nimble — strictly cleared from the orb on all screens!)
         ==================================================================== */}
      {expanded && (
        <div
          className={`fixed inset-x-0 z-50 flex flex-col gap-2 pointer-events-none ${
            isOrbNearBottom ? 'bottom-[70px]' : 'bottom-4'
          } ${dockClearanceClass}`}
        >
          {/* OPTIONAL SUB-CARD A: AUDIO CONTROLLER (Only shown when Headphones icon tapped) */}
          {subPanel === 'audio' && (
            <div
              role="region"
              aria-label={isAr ? 'التحكم الصوتي في الخلفية' : 'Background Audio'}
              className="pointer-events-auto w-full max-w-[336px] rounded-2xl border border-[var(--zahed-gold)]/55 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_20px_44px_rgba(0,0,0,0.34)] overflow-hidden"
            >
              {/* Active Track Mini Header (only if something is playing/loaded) */}
              {activeMode && (
                <div className="p-3 bg-gradient-to-br from-[#0e3f32] via-[#0b3127] to-[#08221b] text-white space-y-2.5 border-b border-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handlePrimaryPlayToggle}
                      aria-label={isAnyPlaying ? 'Pause' : 'Play'}
                      className="w-9 h-9 rounded-full bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] inline-flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      {isAnyLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : isAnyPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate">{activeTitle}</div>
                      <div className="text-[10.5px] text-[var(--zahed-gold)] truncate">
                        {activeSubtitle}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {(activeMode === 'quran' || activeMode === 'adhkar') && (
                        <>
                          <button
                            type="button"
                            onClick={
                              activeMode === 'quran' ? playPrevSurah : skipWorshipAudioPrev
                            }
                            aria-label={isAr ? 'السابق' : 'Prev'}
                            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                          >
                            <SkipForward className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={
                              activeMode === 'quran' ? playNextSurah : skipWorshipAudioNext
                            }
                            aria-label={isAr ? 'التالي' : 'Next'}
                            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                          >
                            <SkipBack className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                      {activeMode !== 'adhkar' && (
                        <button
                          type="button"
                          onClick={() => setShowSleepRow((v) => !v)}
                          aria-label={isAr ? 'مؤقت النوم' : 'Sleep timer'}
                          className={`w-7 h-7 rounded-lg inline-flex items-center justify-center cursor-pointer ${
                            sleepTimerMode !== 'off'
                              ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                              : 'bg-white/10 hover:bg-white/20 text-white'
                          }`}
                        >
                          <Timer className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleOpenSourceScreen}
                        aria-label={isAr ? 'فتح الصفحة' : 'Open'}
                        className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleStopActiveAudio}
                        aria-label={isAr ? 'إيقاف' : 'Stop'}
                        className="w-7 h-7 rounded-lg bg-rose-500/30 hover:bg-rose-500/45 text-rose-100 inline-flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {activeMode === 'quran' && (
                    <div className="space-y-0.5">
                      <input
                        type="range"
                        min={0}
                        max={duration || 100}
                        value={currentTime}
                        onChange={(e) => seekTo(Number(e.target.value))}
                        aria-label={isAr ? 'شريط التلاوة' : 'Seek'}
                        className="w-full h-1 rounded-full accent-[var(--zahed-gold)] cursor-pointer bg-white/20"
                        style={{
                          background: `linear-gradient(to right, #d4af37 ${progressPct}%, rgba(255,255,255,0.2) ${progressPct}%)`,
                        }}
                      />
                      <div
                        dir="ltr"
                        className="flex justify-between text-[9.5px] text-white/75 tabular-nums"
                      >
                        <span>{formatAudioClock(currentTime)}</span>
                        <span>
                          {sleepRemainingSec !== null
                            ? `⏱ ${formatAudioClock(sleepRemainingSec)}`
                            : formatAudioClock(duration)}
                        </span>
                      </div>
                    </div>
                  )}

                  {errorMsg && activeMode !== 'adhkar' && (
                    <p className="text-[10.5px] text-amber-200">{errorMsg}</p>
                  )}

                  {showSleepRow && activeMode !== 'adhkar' && (
                    <div className="grid grid-cols-4 gap-1 pt-1">
                      {SLEEP_OPTIONS.map((opt) => (
                        <button
                          key={opt.mode}
                          type="button"
                          onClick={() => {
                            setSleepTimer(opt.mode);
                            setShowSleepRow(false);
                          }}
                          className={`min-h-[28px] rounded-lg text-[10px] font-bold cursor-pointer ${
                            sleepTimerMode === opt.mode
                              ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                              : 'bg-white/10 text-white/85'
                          }`}
                        >
                          {isAr ? opt.ar : opt.en}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Compact 3-Icon Audio Source Selector */}
              <div className="p-2.5 space-y-2">
                <div className="grid grid-cols-3 gap-1">
                  <button
                    type="button"
                    onClick={() => setAudioSourceTab('quran')}
                    className={`min-h-[34px] rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      audioSourceTab === 'quran'
                        ? 'bg-emerald-700 text-white'
                        : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isAr ? 'القرآن' : 'Quran'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudioSourceTab('adhkar')}
                    className={`min-h-[34px] rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      audioSourceTab === 'adhkar'
                        ? 'bg-teal-700 text-white'
                        : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <MoonStar className="w-3.5 h-3.5" />
                    <span>{isAr ? 'الأذكار' : 'Adhkar'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAudioSourceTab('radio')}
                    className={`min-h-[34px] rounded-xl text-[11px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      audioSourceTab === 'radio'
                        ? 'bg-amber-600 text-white'
                        : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Radio className="w-3.5 h-3.5" />
                    <span>{isAr ? 'الراديو' : 'Radio'}</span>
                  </button>
                </div>

                {audioSourceTab === 'quran' && (
                  <div className="space-y-1.5">
                    <div className="grid grid-cols-2 gap-1.5">
                      <select
                        aria-label={isAr ? 'اختر السورة' : 'Select Surah'}
                        value={selectedSurah}
                        onChange={(e) => {
                          const nextNum = Number(e.target.value);
                          setSelectedSurah(nextNum);
                          if (activeMode === 'quran') {
                            playSelectedQuran(nextNum, activeReciterChoice);
                          }
                        }}
                        className="w-full min-h-[34px] px-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[11.5px] font-bold text-[var(--text-primary)]"
                      >
                        {QURAN_SURAHS.map((s) => (
                          <option key={s.number} value={s.number}>
                            {isAr
                              ? `${formatDigits(s.number, true)}. ${s.nameAr}`
                              : `${s.number}. ${s.nameEn}`}
                          </option>
                        ))}
                      </select>

                      <select
                        aria-label={isAr ? 'اختر القارئ' : 'Select Reciter'}
                        value={activeReciterChoice.id}
                        onChange={(e) => {
                          const found =
                            reciterChoices.find((r) => r.id === e.target.value) ||
                            activeReciterChoice;
                          setSelectedReciterId(found.id);
                          if (activeMode === 'quran') {
                            playSelectedQuran(selectedSurah, found);
                          }
                        }}
                        className="w-full min-h-[34px] px-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[11.5px] font-bold text-[var(--text-primary)]"
                      >
                        {reciterChoices.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.isFavorite ? '★ ' : ''}
                            {isAr ? r.nameAr : r.nameEn}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() => playSelectedQuran(selectedSurah, activeReciterChoice)}
                      className="w-full min-h-[36px] px-3 rounded-xl bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>
                        {isAr ? `تشغيل سورة ${surahMeta.nameAr}` : `Play ${surahMeta.nameEn}`}
                      </span>
                      {activeReciterChoice.isFavorite && (
                        <Star className="w-3 h-3 fill-current opacity-85" />
                      )}
                    </button>
                  </div>
                )}

                {audioSourceTab === 'adhkar' && (
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePlayAdhkarCategory('morning')}
                      className="min-h-[36px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[11px] font-bold cursor-pointer"
                    >
                      {isAr ? 'الصباح' : 'Morning'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePlayAdhkarCategory('evening')}
                      className="min-h-[36px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[11px] font-bold cursor-pointer"
                    >
                      {isAr ? 'المساء' : 'Evening'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePlayAdhkarCategory('after_prayer')}
                      className="min-h-[36px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[11px] font-bold cursor-pointer"
                    >
                      {isAr ? 'بعد الصلاة' : 'After Prayer'}
                    </button>
                  </div>
                )}

                {audioSourceTab === 'radio' && (
                  <div className="grid grid-cols-2 gap-1.5">
                    {topStations.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => handlePlayRadioStation(st.id)}
                        className="min-h-[36px] px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-start truncate cursor-pointer"
                      >
                        {isAr ? st.names.ar : st.names.en}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* OPTIONAL SUB-CARD B: NOTIFICATIONS & DAILY FAITH (Only shown when Bell icon tapped) */}
          {subPanel === 'alerts' && (
            <div
              role="region"
              aria-label={isAr ? 'الإشعارات ويومك الإيماني' : 'Alerts & Daily Faith'}
              className="pointer-events-auto w-full max-w-[330px] rounded-2xl border border-[var(--zahed-gold)]/55 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_18px_40px_rgba(0,0,0,0.3)] p-3 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setExpanded(false);
                    setSubPanel('none');
                    exitMinimizedOrbMode();
                    openDailyFaithModal();
                  }}
                  className="flex-1 min-h-[36px] px-2.5 rounded-xl bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CalendarHeart className="w-3.5 h-3.5" />
                  <span>{isAr ? 'فتح بطاقة يومك الإيماني' : 'Open Daily Faith'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExpanded(false);
                    setSubPanel('none');
                    openPermissionsSetupWizard();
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
                <div className="divide-y divide-[var(--border-hairline)] max-h-[160px] overflow-y-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50">
                  {notifications.slice(0, 6).map((item) => (
                    <div key={item.id} className="p-2 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold truncate">{item.title}</div>
                        <div className="text-[10px] text-[var(--text-secondary)] truncate">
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

          {/* MAIN COMPACT VIBRANT ICON-ONLY CAPSULE (Cleared from orb on all viewports!) */}
          <div
            role="toolbar"
            aria-label={isAr ? 'شريط جوهرة الزاهد السريع' : 'Al-Zahid Quick Bar'}
            className="pointer-events-auto inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 sm:py-2 max-w-full overflow-x-auto no-scrollbar rounded-full border border-[var(--zahed-gold)]/65 bg-[var(--bg-surface)]/95 backdrop-blur-md shadow-[0_14px_34px_rgba(0,0,0,0.28)]"
          >
            {/* 1. MUSHAF DIRECT (FIRST!) — Rich Emerald */}
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setSubPanel('none');
                exitMinimizedOrbMode();
                navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
              }}
              title={isAr ? 'المصحف الشريف مباشرة' : 'Open Mushaf'}
              aria-label={isAr ? 'المصحف الشريف مباشرة' : 'Open Mushaf'}
              className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
            >
              <BookOpen className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* 2. ADHKAR — Vibrant Teal */}
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setSubPanel('none');
                exitMinimizedOrbMode();
                navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' });
              }}
              title={isAr ? 'الأذكار اليومية' : 'Daily Adhkar'}
              aria-label={isAr ? 'الأذكار اليومية' : 'Daily Adhkar'}
              className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full bg-teal-600 hover:bg-teal-500 text-white shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
            >
              <MoonStar className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* 3. TASBIH & HEART PURIFICATION — Authentic 3-Heart Anatomical + Tasbih Beads */}
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setSubPanel('none');
                exitMinimizedOrbMode();
                navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
              }}
              title={isAr ? 'السبحة وتطهير القلب' : 'Tasbih & Heart Purification'}
              aria-label={isAr ? 'السبحة وتطهير القلب' : 'Tasbih & Heart Purification'}
              className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full bg-[#0d4a3a] hover:bg-[#125d49] border border-[#d4af37]/70 shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
            >
              <TriColorHeartBadge className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* 4. RADIO — Warm Amber */}
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setSubPanel('none');
                exitMinimizedOrbMode();
                navigate({ view: 'encyclopedia', slug: 'audio' });
              }}
              title={isAr ? 'راديو الزاهد المباشر' : 'Islamic Radio'}
              aria-label={isAr ? 'راديو الزاهد المباشر' : 'Islamic Radio'}
              className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full bg-amber-500 hover:bg-amber-400 text-[#1b1204] shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
            >
              <Radio className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* 5. BACKGROUND AUDIO TOGGLE — Vibrant Sky Blue */}
            <button
              type="button"
              onClick={() =>
                setSubPanel((prev) => (prev === 'audio' ? 'none' : 'audio'))
              }
              title={isAr ? 'تشغيل الصوت بالخلفية' : 'Background Audio'}
              aria-label={isAr ? 'تشغيل الصوت بالخلفية' : 'Background Audio'}
              className={`relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
                subPanel === 'audio' || activeMode
                  ? 'bg-sky-600 text-white ring-2 ring-[var(--zahed-gold)]'
                  : 'bg-sky-500 hover:bg-sky-400 text-white'
              }`}
            >
              {isAnyLoading ? (
                <Loader2 className="w-4 h-4 sm:w-4.5 sm:h-4.5 animate-spin" />
              ) : (
                <Headphones className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              )}
              {isAnyPlaying && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -end-0.5 w-3.5 h-3.5 rounded-full bg-[var(--zahed-gold)] border border-white flex items-center justify-center"
                >
                  <Volume2 className="w-2 h-2 text-[#111]" />
                </span>
              )}
            </button>

            {/* 6. NOTIFICATIONS & DAILY FAITH BELL — Vibrant Rose */}
            <button
              type="button"
              onClick={() => {
                markNotificationsRead();
                setSubPanel((prev) => (prev === 'alerts' ? 'none' : 'alerts'));
              }}
              title={isAr ? 'الإشعارات ويومك الإيماني' : 'Alerts & Daily Faith'}
              aria-label={isAr ? 'الإشعارات ويومك الإيماني' : 'Alerts & Daily Faith'}
              className={`relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
                subPanel === 'alerts'
                  ? 'bg-rose-600 text-white ring-2 ring-[var(--zahed-gold)]'
                  : 'bg-rose-500 hover:bg-rose-400 text-white'
              }`}
            >
              <Bell className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -end-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[var(--zahed-gold)] text-[#1a1204] text-[9px] font-extrabold flex items-center justify-center tabular-nums">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* 7. HOME — Royal Indigo/Gold */}
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setSubPanel('none');
                exitMinimizedOrbMode();
                navigate({ view: 'home' });
              }}
              title={isAr ? 'الصفحة الرئيسية' : 'Home'}
              aria-label={isAr ? 'الصفحة الرئيسية' : 'Home'}
              className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm inline-flex items-center justify-center cursor-pointer transition-transform active:scale-90"
            >
              <Home className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          «جوهرة الزاهد» — DRAGGABLE GOLDEN MEDALLION ORB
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
        className={`fixed z-50 w-10 h-10 rounded-full select-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zahed-gold)] ${
          isDragging
            ? 'scale-105 shadow-[0_12px_28px_rgba(0,0,0,0.42)]'
            : 'transition-[left,top,transform,opacity] duration-500 ease-out shadow-[0_8px_22px_rgba(0,0,0,0.34)]'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[2.5px] rounded-full border-[1.5px] border-dashed border-[#f2d68a]/90 animate-[spin_18s_linear_infinite]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border-[1.5px] border-[#d4af37] bg-[radial-gradient(circle_at_30%_25%,#1b634e_0%,#0c3227_68%,#061b15_100%)] shadow-[inset_0_1px_3px_rgba(255,244,200,0.35)]"
        />

        <span className="relative z-10 w-full h-full flex items-center justify-center p-1.5">
          <img
            src={logoSrc}
            alt={isAr ? 'جوهرة الزاهد' : 'Al-Zahid Orb'}
            draggable={false}
            className="w-full h-full object-contain pointer-events-none drop-shadow-[0_1px_3px_rgba(212,175,55,0.55)]"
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
            className="absolute -top-1 -start-0.5 z-20 min-w-[15px] h-[15px] px-0.5 rounded-full bg-rose-600 text-white border border-white/80 text-[9px] font-extrabold flex items-center justify-center tabular-nums shadow"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>
    </>
  );
};
