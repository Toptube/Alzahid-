import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Feather,
  History,
  List,
  Loader2,
  Maximize2,
  Minimize2,
  Palette,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  Square,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLiveTranslatedText } from '../../lib/liveTranslateClient';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { QuickTadabburDrawer } from '../library/QuickTadabburDrawer';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { formatDigits } from '../../lib/arabicDigits';
import {
  fetchCollectionChaptersCached,
  fetchHadithSectionCached,
  getDisplayGrade,
  HADITH_COLLECTIONS,
  HADITH_THEMATIC_SHORTCUTS,
  loadHadithBookmarks,
  loadHadithLastPosition,
  loadHadithOfflineStats,
  saveHadithLastPosition,
  toggleHadithBookmark,
  type HadithBookmark,
  type HadithChapterOption,
  type HadithCollectionId,
  type HadithLastPosition,
  type HadithOfflineStats,
  type LoadedHadithItem,
} from '../../lib/hadithOfflineService';
import {
  loadMushafPrefs,
  loadReaderPaperTone,
  saveMushafPrefs,
  saveReaderPaperTone,
  type MushafFontSize,
  type MushafPaperTheme,
  type ReaderPaperTone,
} from '../../lib/quranOfflineService';
import { extractMatchingGharibTerms } from '../../data/hadithCuratedData';
import {
  getOfflineSpeechSnapshot,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
  type OfflineSpeechSnapshot,
} from '../../lib/offlineSpeechService';
import { HadithInsightsPanel } from '../hadith/HadithInsightsPanel';
import { HadithQudsiWorkspace } from '../hadith/HadithQudsiWorkspace';
import { requireSignedInForFeature } from '../../lib/guestAuthGate';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

const READER_THEMES: Record<
  MushafPaperTheme,
  {
    labelAr: string;
    labelEn: string;
    swatch: string;
    bg: string;
    cardBg: string;
    border: string;
    text: string;
    muted: string;
    barBg: string;
  }
> = {
  parchment: {
    labelAr: 'ورق كتابي',
    labelEn: 'Parchment',
    swatch: 'bg-[#f7f0dc]',
    bg: 'bg-[#ebe1c7] text-[#172b36]',
    cardBg: 'bg-[#fbf6e9]',
    border: 'border-[#c5a467]/55',
    text: 'text-[#122631]',
    muted: 'text-[#5b6970]',
    barBg: 'bg-[#f4ebd3]/95 border-[#c5a467]/55 text-[#172b36]',
  },
  sepia: {
    labelAr: 'ورق دافئ (سيبيا)',
    labelEn: 'Warm Sepia',
    swatch: 'bg-[#ead8b4]',
    bg: 'bg-[#e3cfa6] text-[#2f1f11]',
    cardBg: 'bg-[#f5e7cb]',
    border: 'border-[#9e7438]/55',
    text: 'text-[#2b1c0f]',
    muted: 'text-[#6c5035]',
    barBg: 'bg-[#efe0c1]/95 border-[#9e7438]/55 text-[#2f1f11]',
  },
  ivory: {
    labelAr: 'أبيض نقي',
    labelEn: 'Pure Ivory',
    swatch: 'bg-white',
    bg: 'bg-[#f1f3f4] text-[#142530]',
    cardBg: 'bg-white',
    border: 'border-slate-300',
    text: 'text-[#0e202b]',
    muted: 'text-slate-500',
    barBg: 'bg-white/95 border-slate-300 text-[#142530]',
  },
  sage: {
    labelAr: 'أخضر هادئ',
    labelEn: 'Calm Sage',
    swatch: 'bg-[#e6efe8]',
    bg: 'bg-[#dbe7de] text-[#102924]',
    cardBg: 'bg-[#f0f6f1]',
    border: 'border-[#7da68d]/55',
    text: 'text-[#0e2923]',
    muted: 'text-[#48655c]',
    barBg: 'bg-[#e7f0e9]/95 border-[#7da68d]/55 text-[#102924]',
  },
  night: {
    labelAr: 'ليلي مريح',
    labelEn: 'Night Calm',
    swatch: 'bg-[#0f1d28]',
    bg: 'bg-[#09131c] text-[#edf3f5]',
    cardBg: 'bg-[#102230]',
    border: 'border-[#c5a467]/35',
    text: 'text-[#f2f6f8]',
    muted: 'text-slate-400',
    barBg: 'bg-[#0e1d29]/95 border-white/20 text-white',
  },
};

const FONT_SIZE_ORDER: MushafFontSize[] = ['sm', 'md', 'lg', 'xl'];
const FONT_SIZE_AR_CLASSES: Record<MushafFontSize, string> = {
  sm: 'text-xl sm:text-2xl leading-[2.1]',
  md: 'text-2xl sm:text-[28px] leading-[2.15]',
  lg: 'text-[27px] sm:text-3xl leading-[2.2]',
  xl: 'text-[30px] sm:text-4xl leading-[2.25]',
};

interface LiveHadithReaderProps {
  initialBranchId?: string;
  /** Render directly in full canonical books mode without inner Qudsi/Insights tabs */
  standaloneBooksMode?: boolean;
  /** Lock reader to a specific full book (e.g., bukhari, muslim, tirmidhi, ibnmajah) */
  lockedCollectionId?: HadithCollectionId;
  /** Optional subset of collections shown in dropdown (e.g. abudawud, nasai, malik) */
  allowedCollectionIds?: HadithCollectionId[];
}

export const LiveHadithReader: React.FC<LiveHadithReaderProps> = ({
  initialBranchId,
  standaloneBooksMode = false,
  lockedCollectionId,
  allowedCollectionIds,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const editionPrefix: 'ara' | 'eng' = isAr ? 'ara' : 'eng';

  const visibleCollections = useMemo(() => {
    if (lockedCollectionId) {
      return HADITH_COLLECTIONS.filter((c) => c.id === lockedCollectionId);
    }
    if (allowedCollectionIds && allowedCollectionIds.length > 0) {
      return HADITH_COLLECTIONS.filter((c) => allowedCollectionIds.includes(c.id));
    }
    return HADITH_COLLECTIONS;
  }, [lockedCollectionId, allowedCollectionIds]);

  const [hadithModeTab, setHadithModeTab] = useState<'qudsi' | 'insights' | 'books'>(() =>
    standaloneBooksMode
      ? 'books'
      : initialBranchId === 'hadith-qudsi'
        ? 'qudsi'
        : initialBranchId
          ? 'books'
          : 'qudsi'
  );
  useEffect(() => {
    if (standaloneBooksMode) {
      setHadithModeTab('books');
      return;
    }
    if (initialBranchId === 'hadith-qudsi') {
      setHadithModeTab('qudsi');
    } else if (initialBranchId === 'books') {
      setHadithModeTab('books');
    }
  }, [initialBranchId, standaloneBooksMode]);

  const defaultColId: HadithCollectionId =
    lockedCollectionId ||
    (allowedCollectionIds && allowedCollectionIds[0]) ||
    'bukhari';

  const [collectionId, setCollectionId] = useState<HadithCollectionId>(defaultColId);

  useEffect(() => {
    if (lockedCollectionId && collectionId !== lockedCollectionId) {
      setCollectionId(lockedCollectionId);
      setChapterNum(1);
    } else if (
      allowedCollectionIds &&
      allowedCollectionIds.length > 0 &&
      !allowedCollectionIds.includes(collectionId)
    ) {
      setCollectionId(allowedCollectionIds[0]);
      setChapterNum(1);
    }
  }, [lockedCollectionId, allowedCollectionIds, collectionId]);

  const [chapterNum, setChapterNum] = useState<number>(1);
  const [chapters, setChapters] = useState<HadithChapterOption[]>([]);
  const [hadiths, setHadiths] = useState<LoadedHadithItem[]>([]);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [pendingTargetHadithNum, setPendingTargetHadithNum] = useState<number | null>(null);

  const [loading, setLoading] = useState<boolean>(false);
  const [loadedFromCache, setLoadedFromCache] = useState<boolean>(false);
  const [offlineStats, setOfflineStats] = useState<HadithOfflineStats>(() => loadHadithOfflineStats());
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [speechSnap, setSpeechSnap] = useState<OfflineSpeechSnapshot>(() =>
    getOfflineSpeechSnapshot()
  );

  const [lastPos, setLastPos] = useState<HadithLastPosition | null>(() => loadHadithLastPosition());
  const [bookmarks, setBookmarks] = useState<HadithBookmark[]>(() => loadHadithBookmarks());
  const [showBookmarksPanel, setShowBookmarksPanel] = useState<boolean>(false);
  const [showIndexPanel, setShowIndexPanel] = useState<boolean>(false);
  const [tadabburOpen, setTadabburOpen] = useState<boolean>(false);

  // Fullscreen Calm Reading Modal state
  const [focusModalOpen, setFocusModalOpen] = useState<boolean>(false);
  useBodyScrollLock(focusModalOpen);
  const [focusExpanded, setFocusExpanded] = useState<boolean>(false);
  const focusStageRef = useRef<HTMLDivElement | null>(null);
  const enteredNativeFsRef = useRef<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const initialPrefs = useMemo(() => loadMushafPrefs(), []);
  const [paperTheme, setPaperTheme] = useState<MushafPaperTheme>(initialPrefs.paper);
  const [fontSize, setFontSize] = useState<MushafFontSize>(initialPrefs.fontSize);
  const [readerPaperTone, setReaderPaperTone] = useState<ReaderPaperTone>(() => loadReaderPaperTone());

  useEffect(() => {
    const onToneChange = () => setReaderPaperTone(loadReaderPaperTone());
    window.addEventListener('zahed:paper-tone-changed', onToneChange);
    return () => window.removeEventListener('zahed:paper-tone-changed', onToneChange);
  }, []);

  const activeCollection = useMemo(
    () => HADITH_COLLECTIONS.find((c) => c.id === collectionId) || HADITH_COLLECTIONS[0],
    [collectionId]
  );

  const activeChapter = useMemo(() => {
    if (!activeCollection.hasChapters) return null;
    return (
      chapters.find((ch) => ch.num === chapterNum) ||
      activeCollection.curatedChapters?.find((ch) => ch.num === chapterNum) ||
      chapters[0] ||
      null
    );
  }, [activeCollection, chapters, chapterNum]);

  useEffect(() => {
    saveMushafPrefs({ paper: paperTheme, fontSize });
  }, [paperTheme, fontSize]);

  // Subscribe to human voice playback engine and stop cleanly on unmount or navigation
  useEffect(() => subscribeOfflineSpeech(setSpeechSnap), []);

  const stopSpeech = () => {
    stopOfflineSpeech();
  };

  useEffect(() => {
    return () => {
      stopOfflineSpeech();
    };
  }, []);

  // Load dynamic chapters list for sectioned collections (cached offline)
  useEffect(() => {
    let cancelled = false;
    if (!activeCollection.hasChapters) {
      setChapters([]);
      return;
    }
    setChapters(activeCollection.curatedChapters || []);
    fetchCollectionChaptersCached(activeCollection).then((allChapters) => {
      if (!cancelled && allChapters.length > 0) {
        setChapters(allChapters);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeCollection]);

  const loadCurrentSection = async () => {
    stopSpeech();
    setLoading(true);
    setErrorMsg(null);
    try {
      const { items, fromCache, stats } = await fetchHadithSectionCached(
        editionPrefix,
        activeCollection,
        chapterNum
      );
      setHadiths(items);
      setLoadedFromCache(fromCache);
      setOfflineStats(stats);

      if (pendingTargetHadithNum !== null) {
        const matchIdx = items.findIndex((h) => h.hadithnumber === pendingTargetHadithNum);
        setActiveIdx(matchIdx >= 0 ? matchIdx : 0);
        setPendingTargetHadithNum(null);
      } else {
        setActiveIdx(0);
      }
    } catch {
      setErrorMsg(
        isAr
          ? 'تعذّر تحميل هذا الباب الآن. إذا كنت بدون إنترنت، اختر كتاباً سبق لك فتحه.'
          : 'Could not load this section right now. If offline, choose a previously opened book.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCurrentSection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collectionId, chapterNum, editionPrefix]);

  const filteredHadiths = useMemo(() => {
    const q = normalizeArabicText(searchQuery);
    if (!q) return hadiths;
    return hadiths.filter((h) => normalizeArabicText(`${h.hadithnumber} ${h.text}`).includes(q));
  }, [hadiths, searchQuery]);

  // Clamp active index safely whenever filter changes
  useEffect(() => {
    if (activeIdx >= filteredHadiths.length && filteredHadiths.length > 0) {
      setActiveIdx(0);
    }
  }, [filteredHadiths.length, activeIdx]);

  const currentHadith: LoadedHadithItem | null = filteredHadiths[activeIdx] || null;

  // Auto-save reading position whenever the user reads a Hadith
  useEffect(() => {
    if (!currentHadith) return;
    const pos: HadithLastPosition = {
      collectionId,
      chapterNum: activeCollection.hasChapters ? chapterNum : 0,
      hadithNumber: currentHadith.hadithnumber,
      collectionTitleAr: activeCollection.titleAr,
      chapterLabelAr: activeChapter?.ar || activeCollection.titleAr,
      savedAt: Date.now(),
    };
    saveHadithLastPosition(pos);
    setLastPos(pos);
  }, [currentHadith, collectionId, chapterNum, activeCollection, activeChapter]);

  // Lock body scroll when Focus Reading modal is open
  useEffect(() => {
    if (!focusModalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onFsChange = () => {
      if (!document.fullscreenElement && enteredNativeFsRef.current) {
        enteredNativeFsRef.current = false;
        setFocusExpanded(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [focusModalOpen]);

  const toggleFocusFullscreen = async () => {
    const next = !focusExpanded;
    setFocusExpanded(next);
    try {
      if (next && focusStageRef.current?.requestFullscreen) {
        await focusStageRef.current.requestFullscreen({ navigationUI: 'hide' });
        enteredNativeFsRef.current = true;
      } else if (!next && document.fullscreenElement) {
        enteredNativeFsRef.current = false;
        await document.exitFullscreen();
      }
    } catch {
      enteredNativeFsRef.current = false;
    }
  };

  const handleSelectCollection = (nextId: HadithCollectionId) => {
    const meta = HADITH_COLLECTIONS.find((c) => c.id === nextId) || HADITH_COLLECTIONS[0];
    setCollectionId(nextId);
    setSearchQuery('');
    if (meta.hasChapters && meta.curatedChapters && meta.curatedChapters.length > 0) {
      setChapterNum(meta.curatedChapters[0].num);
    } else {
      setChapterNum(1);
    }
  };

  const jumpToPosition = (colId: HadithCollectionId, chapNum: number, hadithNum?: number) => {
    setSearchQuery('');
    if (hadithNum !== undefined) {
      setPendingTargetHadithNum(hadithNum);
    }
    if (colId === collectionId && (chapNum === chapterNum || chapNum === 0)) {
      if (hadithNum !== undefined) {
        const idx = hadiths.findIndex((h) => h.hadithnumber === hadithNum);
        if (idx >= 0) setActiveIdx(idx);
      }
      return;
    }
    setCollectionId(colId);
    setChapterNum(chapNum > 0 ? chapNum : 1);
  };

  const goPrevHadith = () => {
    stopSpeech();
    setActiveIdx((i) => Math.max(0, i - 1));
  };

  const goNextHadith = () => {
    stopSpeech();
    setActiveIdx((i) => Math.min(Math.max(0, filteredHadiths.length - 1), i + 1));
  };

  const handleCopyHadith = async (item: LoadedHadithItem) => {
    const grade = getDisplayGrade(item, activeCollection, isAr);
    const sourceLine = isAr
      ? `${activeCollection.titleAr}${activeChapter ? ` — ${activeChapter.ar}` : ''} (حديث رقم ${item.hadithnumber}) · ${grade.label}`
      : `${activeCollection.titleEn}${activeChapter ? ` — ${activeChapter.en}` : ''} (Hadith #${item.hadithnumber}) · ${grade.label}`;
    const payload = `«${item.text}»\n— ${sourceLine}\n(من موسوعة الزاهد)`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(item.hadithnumber);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const handleShareHadith = async (item: LoadedHadithItem) => {
    const grade = getDisplayGrade(item, activeCollection, isAr);
    const text = `«${item.text}»\n— ${
      isAr
        ? `${activeCollection.titleAr} (حديث رقم ${item.hadithnumber}) · ${grade.label}`
        : `${activeCollection.titleEn} (Hadith #${item.hadithnumber}) · ${grade.label}`
    }`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: isAr ? activeCollection.titleAr : activeCollection.titleEn,
          text,
        });
        return;
      } catch {
        // fallback to copy
      }
    }
    handleCopyHadith(item);
  };

  const getHadithSpeechId = (hadithNum: number) =>
    `hadith_${collectionId}_${hadithNum}::${locale}`;

  const localizedHadithText = useLiveTranslatedText(
    currentHadith?.text || '',
    locale,
    locale === 'ar' || locale === 'en' || !currentHadith
  );

  const handleToggleSpeech = (item: LoadedHadithItem) => {
    const textToSpeak =
      currentHadith && currentHadith.hadithnumber === item.hadithnumber
        ? localizedHadithText || item.text
        : item.text;
    toggleSpeakArabicOffline(getHadithSpeechId(item.hadithnumber), textToSpeak, {
      voiceStyle: 'hadith',
      lang: locale,
    });
  };

  const handleToggleBookmark = (item: LoadedHadithItem) => {
    if (!requireSignedInForFeature('bookmark')) return;
    const grade = getDisplayGrade(item, activeCollection, true);
    const next = toggleHadithBookmark({
      collectionId,
      chapterNum: activeCollection.hasChapters ? chapterNum : 0,
      hadithNumber: item.hadithnumber,
      collectionTitleAr: activeCollection.titleAr,
      collectionTitleEn: activeCollection.titleEn,
      chapterLabelAr: activeChapter?.ar || activeCollection.titleAr,
      excerpt: item.text.slice(0, 120),
      gradeLabelAr: grade.label,
    });
    setBookmarks(next);
  };

  const isCurrentBookmarked = currentHadith
    ? bookmarks.some(
        (b) =>
          b.id ===
          `${collectionId}:${activeCollection.hasChapters ? chapterNum : 0}:${currentHadith.hadithnumber}`
      )
    : false;

  const isCurrentHadithSpeaking = currentHadith
    ? speechSnap.speakingId === getHadithSpeechId(currentHadith.hadithnumber)
    : false;
  const isCurrentHadithLoading = isCurrentHadithSpeaking && speechSnap.loading;
  const canUseSpeech = true;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const gradeInfo = currentHadith ? getDisplayGrade(currentHadith, activeCollection, isAr) : null;
  const gradeToneClass =
    gradeInfo?.tone === 'sahih'
      ? 'text-emerald-700 dark:text-emerald-400'
      : gradeInfo?.tone === 'hasan'
        ? 'text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)]'
        : gradeInfo?.tone === 'daif'
          ? 'text-amber-700 dark:text-amber-400'
          : 'text-[var(--text-secondary)]';

  const stepFontSize = (delta: 1 | -1) => {
    const idx = FONT_SIZE_ORDER.indexOf(fontSize);
    const nextIdx = Math.min(Math.max(0, idx + delta), FONT_SIZE_ORDER.length - 1);
    setFontSize(FONT_SIZE_ORDER[nextIdx]);
  };

  const focusTheme = READER_THEMES[paperTheme];

  const showResumeBanner =
    lastPos &&
    (lockedCollectionId
      ? lastPos.collectionId === collectionId &&
        activeCollection.hasChapters &&
        lastPos.chapterNum !== chapterNum
      : lastPos.collectionId !== collectionId ||
        (activeCollection.hasChapters && lastPos.chapterNum !== chapterNum));

  const matchedGharib = useMemo(
    () => (currentHadith ? extractMatchingGharibTerms(currentHadith.text) : []),
    [currentHadith]
  );

  return (
    <div className="space-y-4">
      {!standaloneBooksMode && (
        <div className="inline-flex flex-wrap rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 gap-1">
          <button
            type="button"
            onClick={() => setHadithModeTab('qudsi')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              hadithModeTab === 'qudsi'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isAr ? 'الأحاديث القدسية الصحيحة' : 'Authentic Hadith Qudsi'}
          </button>
          <button
            type="button"
            onClick={() => setHadithModeTab('insights')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              hadithModeTab === 'insights'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isAr ? 'حديث اليوم والمواضيع' : 'Hadith of the Day & Topics'}
          </button>
          <button
            type="button"
            onClick={() => setHadithModeTab('books')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              hadithModeTab === 'books'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isAr ? 'دواوين السنة التسعة' : 'Nine Canonical Books'}
          </button>
        </div>
      )}

      {!standaloneBooksMode && hadithModeTab === 'qudsi' ? (
        <HadithQudsiWorkspace />
      ) : !standaloneBooksMode && hadithModeTab === 'insights' ? (
        <HadithInsightsPanel />
      ) : (
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* =================================================================
          1. COMPACT PETROL CONTROL BAR (Clean Dropdowns — Zero Clutter!)
          ================================================================= */}
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[var(--zahed-gold)]">
              {isAr
                ? `${activeCollection.authorAr} · ${chapters.length > 0 ? `${formatDigits(chapters.length, true)} كتاباً وباباً موثّقاً` : 'قراءة موثّقة وتخزين أوفلاين'}`
                : `${activeCollection.authorEn} · ${chapters.length > 0 ? `${chapters.length} Verified Books` : 'Verified & Offline-Ready'}`}
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold mt-0.5 truncate">
              {isAr ? activeCollection.titleAr : activeCollection.titleEn}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[var(--zahed-ivory)]/85 tabular-nums">
            <WifiOff className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
            <span>
              {loadedFromCache
                ? isAr
                  ? `محفوظ أوفلاين (${offlineStats.cachedKeys.length} باب)`
                  : `Cached Offline (${offlineStats.cachedKeys.length})`
                : isAr
                  ? `تم حفظ ${offlineStats.cachedKeys.length} باب أوفلاين`
                  : `${offlineStats.cachedKeys.length} sections cached`}
            </span>
          </div>
        </div>

        {/* Clean Dropdown Selectors: Book (when multiple allowed) + Chapter */}
        <div
          className={`grid gap-2.5 ${
            !lockedCollectionId && activeCollection.hasChapters
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1'
          }`}
        >
          {!lockedCollectionId && (
            <div className="space-y-1">
              <label className="text-[11px] text-[var(--zahed-ivory)]/80 font-semibold block">
                {isAr ? 'اختر الكتاب / الديوان' : 'Select Collection'}
              </label>
              <select
                value={collectionId}
                onChange={(e) => handleSelectCollection(e.target.value as HadithCollectionId)}
                aria-label={isAr ? 'اختر كتاب الحديث' : 'Select Hadith Collection'}
                className="w-full h-11 px-3 rounded-xl border border-white/20 bg-[#0b232e] text-white text-xs sm:text-sm font-semibold"
              >
                {visibleCollections.map((col) => (
                  <option key={col.id} value={col.id}>
                    {isAr ? col.titleAr : col.titleEn}
                  </option>
                ))}
              </select>
            </div>
          )}

          {activeCollection.hasChapters && chapters.length > 0 && (
            <div className="space-y-1">
              <label className="text-[11px] text-[var(--zahed-ivory)]/80 font-semibold block">
                {isAr ? 'اختر الباب / الكتاب الفرعي' : 'Select Book / Chapter'}
              </label>
              <select
                value={chapterNum}
                onChange={(e) => {
                  setChapterNum(Number(e.target.value));
                  setSearchQuery('');
                }}
                aria-label={isAr ? 'اختر الباب' : 'Select Chapter'}
                className="w-full h-11 px-3 rounded-xl border border-white/20 bg-[#0b232e] text-white text-xs sm:text-sm font-semibold"
              >
                {chapters.map((ch) => (
                  <option key={ch.num} value={ch.num}>
                    {isAr ? ch.ar : `${ch.num}. ${ch.en}`}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Quiet Single-Line Thematic Quick Jumps (hidden when locked to a single collection) */}
        {!lockedCollectionId && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {HADITH_THEMATIC_SHORTCUTS.map((topic) => {
              const active =
                collectionId === topic.collectionId &&
                (topic.chapterNum === 0 || chapterNum === topic.chapterNum);
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => jumpToPosition(topic.collectionId, topic.chapterNum)}
                  className={`h-8 px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : 'bg-white/10 text-white/90 hover:bg-white/20'
                  }`}
                >
                  {isAr ? topic.labelAr : topic.labelEn}
                </button>
              );
            })}
          </div>
        )}

        {/* Search + Balanced 2 Primary Controls (Focus Reader + Bookmarks) */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-white/60 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveIdx(0);
              }}
              placeholder={
                isAr ? 'ابحث بكلمة أو رقم حديث داخل هذا الباب...' : 'Search keyword or Hadith #...'
              }
              className="w-full h-11 ps-9 pe-3 rounded-xl border border-white/20 bg-[#0b232e] text-sm text-white placeholder:text-white/55"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:w-auto shrink-0">
            <button
              type="button"
              disabled={!currentHadith}
              onClick={() => setFocusModalOpen(true)}
              className="h-11 px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <Maximize2 className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'وضع القراءة' : 'Focus Mode'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowBookmarksPanel((v) => !v)}
              className={`h-11 px-4 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                showBookmarksPanel
                  ? 'border-[var(--zahed-gold)] bg-white text-[var(--zahed-petrol)]'
                  : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Bookmark className="w-4 h-4 shrink-0" />
              <span>
                {isAr ? `المحفوظات (${bookmarks.length})` : `Saved (${bookmarks.length})`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* =================================================================
          2. MAIN READING BODY (Focused Single Hadith + Collapsible Drawers)
          ================================================================= */}
      <div className="p-4 sm:p-6 space-y-4">
        {/* Auto-Resume Bar when returning */}
        {showResumeBanner && lastPos && (
          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
            <div className="inline-flex items-center gap-2 min-w-0 text-[var(--text-primary)]">
              <History className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span className="truncate font-semibold">
                {isAr
                  ? `آخر توقّف: ${lastPos.collectionTitleAr} — حديث ${lastPos.hadithNumber}`
                  : `Last read: ${lastPos.collectionTitleAr} — #${lastPos.hadithNumber}`}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                jumpToPosition(lastPos.collectionId, lastPos.chapterNum, lastPos.hadithNumber)
              }
              className="h-8 px-3 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold shrink-0 cursor-pointer"
            >
              {isAr ? 'متابعة' : 'Resume'}
            </button>
          </div>
        )}

        {/* Collapsible Bookmarks Drawer */}
        {showBookmarksPanel && (
          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                <BookmarkCheck className="w-4 h-4 text-[var(--accent-secondary)]" />
                <span>{isAr ? 'الأحاديث المحفوظة على جهازك' : 'Your Saved Hadiths'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowBookmarksPanel(false)}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-8 h-8 rounded-lg hover:bg-[var(--bg-surface)] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {bookmarks.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)] py-2">
                {isAr
                  ? 'لم تحفظ أي حديث بعد. اضغط على أيقونة الحفظ فوق أي حديث للرجوع إليه سريعاً.'
                  : 'No saved Hadiths yet. Tap the bookmark icon on any narration to save it here.'}
              </p>
            ) : (
              <div className="max-h-56 overflow-y-auto space-y-2 pe-1">
                {bookmarks.map((bm) => (
                  <button
                    key={bm.id}
                    type="button"
                    onClick={() => {
                      jumpToPosition(bm.collectionId, bm.chapterNum, bm.hadithNumber);
                      setShowBookmarksPanel(false);
                    }}
                    className="w-full text-start p-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] transition-colors cursor-pointer space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--accent-secondary)]">
                      <span className="truncate">
                        {isAr ? bm.collectionTitleAr : bm.collectionTitleEn} — #{bm.hadithNumber}
                      </span>
                      <span className="text-[var(--text-muted)] shrink-0">{bm.gradeLabelAr}</span>
                    </div>
                    <p className="text-xs text-[var(--text-primary)] line-clamp-2">{bm.excerpt}...</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Loading / Error / Focused Hadith Card */}
        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-sm text-[var(--text-secondary)]">
            <Loader2 className="w-6 h-6 animate-spin text-[var(--accent-secondary)]" />
            <span>
              {isAr ? 'جارٍ تحميل الأحاديث الموثّقة...' : 'Loading authentic narrations...'}
            </span>
          </div>
        ) : errorMsg ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-sm text-[var(--status-alert)]">{errorMsg}</p>
            <button
              type="button"
              onClick={loadCurrentSection}
              className="h-10 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{isAr ? 'إعادة المحاولة' : 'Retry'}</span>
            </button>
          </div>
        ) : !currentHadith ? (
          <div className="py-12 text-center text-sm text-[var(--text-muted)]">
            {isAr
              ? 'لا توجد نتائج مطابقة لبحثك داخل هذا الباب.'
              : 'No narrations match your search in this chapter.'}
          </div>
        ) : (
          <>
            {/* Focused Single Hadith Card */}
            <article
              className={`rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-6 space-y-5 transition-colors ${
                readerPaperTone === 'sepia'
                  ? 'zahed-paper-sepia'
                  : readerPaperTone === 'night'
                    ? 'zahed-paper-night'
                    : ''
              }`}
            >
              {/* Quiet Unboxed Metadata Header + Paper Tone + Hadith Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isAr
                        ? `حديث رقم ${currentHadith.hadithnumber}`
                        : `Hadith #${currentHadith.hadithnumber}`}
                    </span>
                    {activeChapter && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{isAr ? activeChapter.ar : activeChapter.en}</span>
                      </>
                    )}
                  </div>
                  {gradeInfo && (
                    <div className={`inline-flex items-center gap-1.5 text-xs font-semibold ${gradeToneClass}`}>
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>{gradeInfo.label}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Inline Warm Sepia / Calm Night Paper Switcher */}
                  <div
                    role="group"
                    aria-label={isAr ? 'لون ورق القراءة' : 'Reading paper tone'}
                    className="inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                  >
                    {(
                      [
                        { id: 'default' as ReaderPaperTone, ar: 'عادي', en: 'Std' },
                        { id: 'sepia' as ReaderPaperTone, ar: 'ورق دافئ', en: 'Sepia' },
                        { id: 'night' as ReaderPaperTone, ar: 'ليلي هادئ', en: 'Calm' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setReaderPaperTone(opt.id);
                          saveReaderPaperTone(opt.id);
                        }}
                        className={`min-h-[30px] px-2 rounded-md text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                          readerPaperTone === opt.id
                            ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {isAr ? opt.ar : opt.en}
                      </button>
                    ))}
                  </div>

                  {/* Quick Hadith Number Picker */}
                  <select
                    value={activeIdx}
                    onChange={(e) => {
                      stopSpeech();
                      setActiveIdx(Number(e.target.value));
                    }}
                    aria-label={isAr ? 'انتقل لحديث محدد' : 'Jump to Hadith'}
                    className="h-9 px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] tabular-nums"
                  >
                    {filteredHadiths.map((h, i) => (
                      <option key={`${h.hadithnumber}-${i}`} value={i}>
                        {isAr
                          ? `حديث ${formatDigits(h.hadithnumber, true)} (${formatDigits(i + 1, true)}/${formatDigits(filteredHadiths.length, true)})`
                          : `#${h.hadithnumber} (${i + 1}/${filteredHadiths.length})`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* TOP Action & Navigation Toolbar — ALWAYS BEFORE Reading Text */}
              <div className="pb-3 border-b border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
                {/* Action Icons: Listen, Bookmark, Copy, Share, Card, Reflect */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {canUseSpeech && (
                    <button
                      type="button"
                      onClick={() => handleToggleSpeech(currentHadith)}
                      title={isAr ? 'استماع بصوت بشري' : 'Play Human Audio'}
                      aria-label={isAr ? 'استماع بصوت بشري' : 'Play Human Audio'}
                      className={`w-10 h-10 rounded-xl border inline-flex items-center justify-center shrink-0 cursor-pointer ${
                        isCurrentHadithSpeaking
                          ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                      }`}
                    >
                      {isCurrentHadithLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : isCurrentHadithSpeaking ? (
                        <Square className="w-4 h-4 fill-current" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleToggleBookmark(currentHadith)}
                    title={isAr ? 'حفظ الحديث' : 'Bookmark Hadith'}
                    aria-label={isAr ? 'حفظ الحديث' : 'Bookmark Hadith'}
                    className={`w-10 h-10 rounded-xl border inline-flex items-center justify-center cursor-pointer ${
                      isCurrentBookmarked
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                    }`}
                  >
                    {isCurrentBookmarked ? (
                      <BookmarkCheck className="w-4 h-4" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyHadith(currentHadith)}
                    title={isAr ? 'نسخ الحديث' : 'Copy Hadith'}
                    aria-label={isAr ? 'نسخ الحديث' : 'Copy Hadith'}
                    className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center justify-center cursor-pointer"
                  >
                    {copiedId === currentHadith.hadithnumber ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShareHadith(currentHadith)}
                    title={isAr ? 'مشاركة الحديث' : 'Share Hadith'}
                    aria-label={isAr ? 'مشاركة الحديث' : 'Share Hadith'}
                    className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center justify-center cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const grade = getDisplayGrade(currentHadith, activeCollection, isAr);
                      queueStudioCardAndNavigate(
                        {
                          kicker: isAr ? 'من هدي النبوة الشريف' : 'Authentic Prophetic Hadith',
                          mainText: `«${currentHadith.text}»`,
                          source: isAr
                            ? `${activeCollection.titleAr} (حديث رقم ${formatDigits(currentHadith.hadithnumber, true)}) · ${grade.label}`
                            : `${activeCollection.titleEn} (Hadith #${currentHadith.hadithnumber}) · ${grade.label}`,
                          isQuranText: false,
                        },
                        navigate
                      );
                    }}
                    title={isAr ? 'صمّم الحديث كبطاقة في الاستوديو' : 'Design as Card in Studio'}
                    aria-label={isAr ? 'صمّم كبطاقة' : 'Design as Card'}
                    className="h-10 px-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Palette className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                    <span className="hidden sm:inline">
                      {isAr ? 'صمّم كبطاقة' : 'Card'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTadabburOpen((v) => !v)}
                    aria-expanded={tadabburOpen}
                    title={isAr ? 'دوّن خاطرة أو فائدة على هذا الحديث' : 'Reflect on this Hadith'}
                    aria-label={isAr ? 'خاطرة' : 'Reflect'}
                    className={`h-10 px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      tadabburOpen
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                    }`}
                  >
                    <Feather className="w-4 h-4 shrink-0" />
                    <span className="hidden sm:inline">{isAr ? 'خاطرة' : 'Reflect'}</span>
                  </button>
                </div>

                {/* Top Prev / Next Navigation */}
                <div className="flex items-center gap-1.5 ms-auto">
                  <button
                    type="button"
                    disabled={activeIdx <= 0}
                    onClick={goPrevHadith}
                    title={isAr ? 'الحديث السابق' : 'Previous Hadith'}
                    aria-label={isAr ? 'الحديث السابق' : 'Previous Hadith'}
                    className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <PrevIcon className="w-5 h-5" />
                  </button>

                  <span className="text-xs font-bold text-[var(--text-muted)] tabular-nums px-1">
                    {formatDigits(activeIdx + 1, isAr)} / {formatDigits(filteredHadiths.length, isAr)}
                  </span>

                  <button
                    type="button"
                    disabled={activeIdx >= filteredHadiths.length - 1}
                    onClick={goNextHadith}
                    title={isAr ? 'الحديث التالي' : 'Next Hadith'}
                    aria-label={isAr ? 'الحديث التالي' : 'Next Hadith'}
                    className="w-10 h-10 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <NextIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Authentic Prophetic Text (Live 9-Language Translation) */}
              <p
                dir={isAr ? 'rtl' : 'ltr'}
                className={
                  isAr
                    ? 'font-scripture text-2xl sm:text-[28px] text-[var(--text-primary)] leading-[2.15]'
                    : 'text-base sm:text-lg text-[var(--text-primary)] leading-[1.85]'
                }
              >
                {isAr ? formatDigits(currentHadith.text, true) : localizedHadithText || currentHadith.text}
              </p>

              {/* Automatic Gharib-al-Hadith Vocabulary Notes when rare Prophetic terms appear */}
              {matchedGharib.length > 0 && (
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3.5 space-y-2">
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    {isAr ? 'شرح غريب الألفاظ في هذا الحديث:' : 'Key Vocabulary in This Hadith:'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matchedGharib.map((term, i) => (
                      <div key={i} className="text-xs leading-relaxed text-[var(--text-primary)]">
                        <strong className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                          {isAr ? term.wordAr : `${term.wordAr} (${term.wordEn})`}:{' '}
                        </strong>
                        <span className="text-[var(--text-secondary)]">
                          {isAr ? term.meaningAr : term.meaningEn}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Additional Scholarly Grades (if multiple scholars authenticated this narration) */}
              {!activeCollection.isSahihayn && currentHadith.grades.length > 1 && (
                <div className="pt-2 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)] flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-bold text-[var(--text-secondary)]">
                    {isAr ? 'أقوال المحققين:' : 'Scholarly Verification:'}
                  </span>
                  {currentHadith.grades.slice(0, 3).map((g, i) => (
                    <span key={`${g.name}-${i}`}>
                      {isAr ? `${g.name}: ${g.grade}` : `${g.name}: ${g.grade}`}
                      {i < Math.min(currentHadith.grades.length, 3) - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
              )}

              {/* Compact Bottom Prev / Next Pager for easy continuation after reading */}
              <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={activeIdx <= 0}
                  onClick={goPrevHadith}
                  className="min-h-[40px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-30 cursor-pointer"
                >
                  <PrevIcon className="w-4 h-4" />
                  <span>{isAr ? 'الحديث السابق' : 'Previous'}</span>
                </button>

                <span className="text-xs font-bold text-[var(--text-muted)] tabular-nums">
                  {formatDigits(activeIdx + 1, isAr)} / {formatDigits(filteredHadiths.length, isAr)}
                </span>

                <button
                  type="button"
                  disabled={activeIdx >= filteredHadiths.length - 1}
                  onClick={goNextHadith}
                  className="min-h-[40px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-30 cursor-pointer"
                >
                  <span>{isAr ? 'الحديث التالي' : 'Next'}</span>
                  <NextIcon className="w-4 h-4" />
                </button>
              </div>
            </article>

            {tadabburOpen && (
              <QuickTadabburDrawer
                kind="hadith"
                anchorKey={`hadith:${activeCollection.id}:${currentHadith.hadithnumber}`}
                referenceAr={`${activeCollection.titleAr} · حديث ${currentHadith.hadithnumber}`}
                referenceEn={`${activeCollection.titleEn} · Hadith #${currentHadith.hadithnumber}`}
                excerpt={currentHadith.text}
                hadithCollectionId={activeCollection.id}
                hadithNumber={currentHadith.hadithnumber}
                onClose={() => setTadabburOpen(false)}
              />
            )}

            {/* Collapsible Chapter Hadith Index (Keeps Page Clean & Short on Mobile!) */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/45 overflow-hidden">
              <button
                type="button"
                onClick={() => setShowIndexPanel((v) => !v)}
                className="w-full px-4 py-3 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-surface-subtle)]"
              >
                <span className="inline-flex items-center gap-2">
                  <List className="w-4 h-4 text-[var(--accent-secondary)]" />
                  <span>
                    {isAr
                      ? `فهرس أحاديث هذا الباب (${filteredHadiths.length} حديثاً)`
                      : `Browse All Narrations in This Chapter (${filteredHadiths.length})`}
                  </span>
                </span>
                {showIndexPanel ? (
                  <ChevronUp className="w-4 h-4 text-[var(--text-muted)]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
                )}
              </button>

              {showIndexPanel && (
                <div className="border-t border-[var(--border-hairline)] max-h-80 overflow-y-auto divide-y divide-[var(--border-hairline)]">
                  {filteredHadiths.slice(0, 120).map((h, idx) => {
                    const isSelected = idx === activeIdx;
                    return (
                      <button
                        key={`${h.hadithnumber}-${idx}`}
                        type="button"
                        onClick={() => {
                          stopSpeech();
                          setActiveIdx(idx);
                          setShowIndexPanel(false);
                        }}
                        className={`w-full text-start px-4 py-3 transition-colors cursor-pointer flex items-start gap-3 ${
                          isSelected
                            ? 'bg-[var(--zahed-gold)]/15'
                            : 'hover:bg-[var(--bg-surface)]'
                        }`}
                      >
                        <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums shrink-0 pt-0.5">
                          #{h.hadithnumber}
                        </span>
                        <span className="text-xs sm:text-sm text-[var(--text-primary)] line-clamp-2 leading-relaxed">
                          {h.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* =================================================================
          3. PORTALED EDGE-TO-EDGE FOCUS READING MODAL (Portrait-Safe Mobile!)
          ================================================================= */}
      {focusModalOpen &&
        currentHadith &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={focusStageRef}
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'وضع القراءة الهادئة للحديث' : 'Focused Hadith Reading Mode'}
            className={`fixed inset-0 z-[9999] w-screen h-[100dvh] flex items-center justify-center bg-black/85 ${
              focusExpanded ? 'p-0' : 'p-0 sm:p-4'
            }`}
          >
            <div
              className={`relative w-full flex flex-col overflow-hidden shadow-2xl ${
                focusExpanded
                  ? `h-[100dvh] w-[100vw] max-w-none rounded-none ${focusTheme.cardBg} ${focusTheme.text}`
                  : `h-[100dvh] sm:h-[92dvh] sm:max-w-3xl rounded-none sm:rounded-3xl sm:border ${focusTheme.bg} ${focusTheme.border}`
              }`}
            >
              {/* Standard Modal Header (hidden in full edge-to-edge mode) */}
              {!focusExpanded && (
                <header className={`px-3 sm:px-5 py-3 border-b shrink-0 space-y-2 ${focusTheme.barBg}`}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-editorial text-sm sm:text-base font-bold truncate">
                        {isAr ? activeCollection.titleAr : activeCollection.titleEn}
                      </h3>
                      <p className={`text-[11px] truncate tabular-nums ${focusTheme.muted}`}>
                        {isAr
                          ? `حديث رقم ${currentHadith.hadithnumber}${activeChapter ? ` · ${activeChapter.ar}` : ''}`
                          : `Hadith #${currentHadith.hadithnumber}${activeChapter ? ` · ${activeChapter.en}` : ''}`}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <div className="inline-flex items-center rounded-lg border border-current/20 overflow-hidden">
                        <button
                          type="button"
                          disabled={fontSize === 'sm'}
                          onClick={() => stepFontSize(-1)}
                          aria-label={isAr ? 'تصغير الخط' : 'Decrease Font'}
                          className="h-9 px-2.5 text-xs font-bold hover:bg-current/10 disabled:opacity-35 cursor-pointer"
                        >
                          أ-
                        </button>
                        <button
                          type="button"
                          disabled={fontSize === 'xl'}
                          onClick={() => stepFontSize(1)}
                          aria-label={isAr ? 'تكبير الخط' : 'Increase Font'}
                          className="h-9 px-2.5 text-xs font-bold border-s border-current/20 hover:bg-current/10 disabled:opacity-35 cursor-pointer"
                        >
                          أ+
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={toggleFocusFullscreen}
                        aria-label={isAr ? 'ملء الشاشة' : 'Fullscreen'}
                        className="w-9 h-9 rounded-lg border border-current/20 hover:border-[#c5a467] inline-flex items-center justify-center cursor-pointer"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (document.fullscreenElement) {
                            document.exitFullscreen().catch(() => {});
                          }
                          setFocusExpanded(false);
                          setFocusModalOpen(false);
                        }}
                        aria-label={isAr ? 'إغلاق' : 'Close'}
                        className="w-9 h-9 rounded-lg bg-current/10 hover:bg-current/20 inline-flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* 4 Paper Themes */}
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px]">
                    {(Object.keys(READER_THEMES) as MushafPaperTheme[]).map((k) => {
                      const t = READER_THEMES[k];
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setPaperTheme(k)}
                          className={`h-7 px-2 rounded-lg border inline-flex items-center gap-1.5 font-semibold shrink-0 cursor-pointer ${
                            paperTheme === k
                              ? 'border-[#b8924f] bg-[#c5a467]/20 font-bold'
                              : 'border-current/15 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <span className={`w-3 h-3 rounded-full border border-black/25 ${t.swatch}`} />
                          <span>{isAr ? t.labelAr : t.labelEn}</span>
                        </button>
                      );
                    })}
                  </div>
                </header>
              )}

              {/* Scrollable Hadith Reading Paper with Touch Swipe */}
              <div
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0]?.clientX ?? null;
                  touchStartYRef.current = e.touches[0]?.clientY ?? null;
                }}
                onTouchEnd={(e) => {
                  const startX = touchStartXRef.current;
                  const startY = touchStartYRef.current;
                  const endX = e.changedTouches[0]?.clientX ?? null;
                  const endY = e.changedTouches[0]?.clientY ?? null;
                  touchStartXRef.current = null;
                  touchStartYRef.current = null;
                  if (startX === null || endX === null || startY === null || endY === null) return;
                  const dx = endX - startX;
                  const dy = endY - startY;
                  if (Math.abs(dx) < 75 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
                  const goNext = isAr ? dx > 0 : dx < 0;
                  if (goNext) goNextHadith();
                  else goPrevHadith();
                }}
                className={`flex-1 overflow-y-auto ${
                  focusExpanded ? 'px-5 sm:px-10 pt-16 pb-24' : 'px-3 sm:px-6 py-4 sm:py-6'
                }`}
              >
                <div
                  className={
                    focusExpanded
                      ? 'max-w-3xl mx-auto space-y-5'
                      : `max-w-2xl mx-auto rounded-2xl border p-5 sm:p-8 space-y-5 shadow-xs ${focusTheme.cardBg} ${focusTheme.border}`
                  }
                >
                  <div className={`text-xs font-bold flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#c5a467]/35 ${focusTheme.muted}`}>
                    <span>
                      {isAr
                        ? `${activeCollection.titleAr} — حديث ${currentHadith.hadithnumber}`
                        : `${activeCollection.titleEn} — Hadith #${currentHadith.hadithnumber}`}
                    </span>
                    {gradeInfo && <span className="text-[#9e7731]">{gradeInfo.label}</span>}
                  </div>

                  <p
                    dir={isAr ? 'rtl' : 'ltr'}
                    className={
                      isAr
                        ? `font-scripture ${FONT_SIZE_AR_CLASSES[fontSize]} ${focusTheme.text}`
                        : `text-lg sm:text-xl leading-[1.9] ${focusTheme.text}`
                    }
                  >
                    {currentHadith.text}
                  </p>
                </div>
              </div>

              {/* Floating Exit Bar in Fullscreen */}
              {focusExpanded && (
                <div className="fixed top-3 inset-x-3 z-20 flex items-center justify-between pointer-events-none">
                  <span
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold backdrop-blur-md pointer-events-auto tabular-nums ${focusTheme.barBg}`}
                  >
                    {isAr
                      ? `حديث ${currentHadith.hadithnumber} (${activeIdx + 1}/${filteredHadiths.length})`
                      : `#${currentHadith.hadithnumber} (${activeIdx + 1}/${filteredHadiths.length})`}
                  </span>

                  <button
                    type="button"
                    onClick={toggleFocusFullscreen}
                    className="h-9 px-3 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 shadow-md pointer-events-auto cursor-pointer"
                  >
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تصغير' : 'Exit'}</span>
                  </button>
                </div>
              )}

              {/* Bottom Icon Transport Bar */}
              <footer
                className={
                  focusExpanded
                    ? 'fixed bottom-4 inset-x-0 z-20 flex justify-center px-4 pointer-events-none'
                    : `px-4 py-3 border-t shrink-0 flex items-center justify-center gap-3 ${focusTheme.barBg}`
                }
              >
                <div
                  className={
                    focusExpanded
                      ? `inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl border shadow-lg backdrop-blur-md pointer-events-auto ${focusTheme.barBg}`
                      : 'inline-flex items-center gap-3'
                  }
                >
                  <button
                    type="button"
                    disabled={activeIdx <= 0}
                    onClick={goPrevHadith}
                    aria-label={isAr ? 'الحديث السابق' : 'Previous Hadith'}
                    className="w-11 h-11 rounded-xl border border-current/20 inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <PrevIcon className="w-5 h-5" />
                  </button>

                  {canUseSpeech && (
                    <button
                      type="button"
                      onClick={() => handleToggleSpeech(currentHadith)}
                      aria-label={isAr ? 'استماع للحديث بصوت بشري' : 'Read Aloud'}
                      className="w-11 h-11 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] inline-flex items-center justify-center cursor-pointer"
                    >
                      {isCurrentHadithLoading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : isCurrentHadithSpeaking ? (
                        <Square className="w-4 h-4 fill-current" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => handleToggleBookmark(currentHadith)}
                    aria-label={isAr ? 'حفظ' : 'Bookmark'}
                    className={`w-11 h-11 rounded-xl border inline-flex items-center justify-center cursor-pointer ${
                      isCurrentBookmarked
                        ? 'border-[#c5a467] bg-[#c5a467] text-[#0c1d27]'
                        : 'border-current/20'
                    }`}
                  >
                    {isCurrentBookmarked ? (
                      <BookmarkCheck className="w-4 h-4" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={activeIdx >= filteredHadiths.length - 1}
                    onClick={goNextHadith}
                    aria-label={isAr ? 'الحديث التالي' : 'Next Hadith'}
                    className="w-11 h-11 rounded-xl border border-current/20 inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <NextIcon className="w-5 h-5" />
                  </button>
                </div>
              </footer>
            </div>
          </div>,
          document.body
        )}
        </section>
      )}
    </div>
  );
};
