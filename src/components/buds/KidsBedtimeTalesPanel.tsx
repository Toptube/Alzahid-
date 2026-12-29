import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  Heart,
  Layers,
  List,
  MoonStar,
  Palette,
  Play,
  RotateCcw,
  ScrollText,
  Search,
  Share2,
  Star,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  BRAAEM_CHARACTERS,
  BRAAEM_GRANDPA_STORIES,
  BRAAEM_STORY_UI_9,
  type BraaemSpeakerId,
  type BraaemStoryBook,
} from '../../data/braaemAlZahidStories';
import {
  ALZAHID_BUDS_HERO_URL,
  BEDTIME_ILLUSTRATIONS,
  BEDTIME_TALES,
  BEDTIME_UI_9,
  GRANDPA_HEAD_ICON_URL,
  type BedtimeCategory,
  type BedtimeTaleItem,
} from '../../data/budsBedtimeTalesData';
import {
  HANDSFREE_PAGE_CONTROL_EVENT,
  type HandsFreePageControlDetail,
} from '../../lib/accessibleVoiceMode';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  type SpeechSegment,
} from '../../lib/offlineSpeechService';
import { stopStoryAmbience } from '../../lib/storyAmbienceEngine';
import { buildCleanPath, getPublicSiteOrigin } from '../../lib/cleanRoutes';
import type { ExportableStoryPayload } from '../../lib/storyMediaExporter';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { BedtimeSleepTimerControl } from './BedtimeSleepTimerControl';
import { BudsHeroCertificateModal } from './BudsHeroCertificateModal';
import { GrandpaStoriesPanel } from './GrandpaStoriesPanel';
import { StoryAmbienceToggleBar } from './StoryAmbienceToggleBar';
import { StoryMemoryQuizCard } from './StoryMemoryQuizCard';
import { StoryShareExportModal } from './StoryShareExportModal';
import { StoryVoiceRecorderBar } from './StoryVoiceRecorderBar';
import { scopedBudsKey, useBudsChildProfiles } from '../../lib/budsProfileService';
import {
  downloadKidsOfflinePack,
  formatStorageSize,
  getKidsOfflinePackStatus,
  STORAGE_UPDATED_EVENT,
  type KidsOfflinePackProgress,
  type KidsOfflinePackStatus,
} from '../../lib/dataSaverService';

const FINISHED_TALES_KEY = 'zahed_kids_bedtime_finished_v1';
const BRAAEM_DONE_KEY = 'zahed_braaem_grandpa_done_v1';
const FAVORITE_TALES_KEY = 'zahed_buds_story_favorites_v1';
const RESUME_TALE_KEY = 'zahed_kids_bedtime_resume_v1';
const MODE_KEY = 'zahed_kids_bedtime_viewmode_v2';

type ReaderViewMode = 'single' | 'book3d' | 'scroll';

type UnifiedCatalogEntry =
  | {
      kind: 'braaem';
      id: string;
      order: number;
      category: Exclude<BedtimeCategory, 'all'>;
      durationMin: number;
      coverImage: string;
      pagesCount: number;
      valueBadgeAr: string;
      valueBadgeEn: string;
      title: BraaemStoryBook['title'];
      teaserAr: string;
      teaserEn: string;
      keywords: string[];
      book: BraaemStoryBook;
    }
  | {
      kind: 'bedtime';
      id: string;
      order: number;
      category: Exclude<BedtimeCategory, 'all'>;
      durationMin: number;
      coverImage: string;
      pagesCount: number;
      valueBadgeAr: string;
      valueBadgeEn: string;
      title: BedtimeTaleItem['title'];
      teaserAr: string;
      teaserEn: string;
      keywords: string[];
      tale: BedtimeTaleItem;
    };

const UNIFIED_WORLD_TALES: UnifiedCatalogEntry[] = [
  ...BRAAEM_GRANDPA_STORIES.map(
    (book): UnifiedCatalogEntry => ({
      kind: 'braaem',
      id: book.id,
      order: book.order,
      category: 'nature',
      durationMin: book.durationMin,
      coverImage: book.coverImage,
      pagesCount: book.pages.length,
      valueBadgeAr: book.surahNameAr,
      valueBadgeEn: book.surahNameEn,
      title: book.title,
      teaserAr: book.subtitleAr,
      teaserEn: book.subtitleEn,
      keywords: book.keywords,
      book,
    })
  ),
  ...BEDTIME_TALES.map(
    (tale, idx): UnifiedCatalogEntry => ({
      kind: 'bedtime',
      id: tale.id,
      order: BRAAEM_GRANDPA_STORIES.length + idx + 1,
      category: tale.category,
      durationMin: tale.durationMin,
      coverImage: BEDTIME_ILLUSTRATIONS[tale.illustrationKey] || ALZAHID_BUDS_HERO_URL,
      pagesCount: tale.chapters.length,
      valueBadgeAr: tale.valueBadgeAr,
      valueBadgeEn: tale.valueBadgeEn,
      title: tale.title,
      teaserAr: tale.teaserAr,
      teaserEn: tale.teaserEn,
      keywords: tale.keywords,
      tale,
    })
  ),
].sort((a, b) => a.order - b.order);

const TOTAL_WORLD_TALES = UNIFIED_WORLD_TALES.length;

interface BedtimeResumeCheckpoint {
  taleId: string;
  chapterIndex: number;
  updatedAt: number;
}

function loadFinishedTales(childId?: string | null): string[] {
  const merged = new Set<string>();
  const keys = childId
    ? [scopedBudsKey(FINISHED_TALES_KEY, childId), scopedBudsKey(BRAAEM_DONE_KEY, childId)]
    : [FINISHED_TALES_KEY, BRAAEM_DONE_KEY];
  for (const key of keys) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (typeof item === 'string') merged.add(item);
        }
      }
    } catch {
      // ignore
    }
  }
  return Array.from(merged);
}

function loadFavoriteTales(childId?: string | null): string[] {
  try {
    const raw = localStorage.getItem(scopedBudsKey(FAVORITE_TALES_KEY, childId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadViewMode(): ReaderViewMode {
  try {
    const raw = localStorage.getItem(MODE_KEY);
    if (raw === 'single' || raw === 'book3d' || raw === 'scroll') return raw;
  } catch {
    // ignore
  }
  return 'scroll';
}

function loadResumeCheckpoint(): BedtimeResumeCheckpoint | null {
  try {
    const raw = localStorage.getItem(RESUME_TALE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<BedtimeResumeCheckpoint & { sceneIndex?: number }>;
    if (typeof parsed.taleId !== 'string') return null;
    const entry = UNIFIED_WORLD_TALES.find((e) => e.id === parsed.taleId);
    if (!entry) return null;
    const rawIdx =
      typeof parsed.chapterIndex === 'number'
        ? parsed.chapterIndex
        : typeof parsed.sceneIndex === 'number'
          ? parsed.sceneIndex
          : 0;
    return {
      taleId: parsed.taleId,
      chapterIndex: Math.max(0, Math.min(rawIdx, entry.pagesCount - 1)),
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

function saveResumeCheckpoint(cp: BedtimeResumeCheckpoint): void {
  try {
    localStorage.setItem(RESUME_TALE_KEY, JSON.stringify(cp));
  } catch {
    // ignore storage quota errors
  }
}

const DIALOGUE_PREFIX_PATTERNS: Array<{ speaker: BraaemSpeakerId; regex: RegExp }> = [
  {
    speaker: 'grandpa',
    regex:
      /^(جدو حسام الزاهد(?:\s+[^\s،,:]+){0,3}[،,:]|Grandpa Hussam Al-Zahid(?:\s+[a-zA-Z]+){0,4}[,:])\s*/,
  },
  { speaker: 'dido', regex: /^(ديدو(?:\s+[^\s،,:]+){1,2}[،,:]|Dido(?:\s+[a-zA-Z]+){1,3}[,:])\s*/ },
  { speaker: 'lolo', regex: /^(لولو(?:\s+[^\s،,:]+){1,2}[،,:]|Lolo(?:\s+[a-zA-Z]+){1,3}[,:])\s*/ },
  { speaker: 'emy', regex: /^(إيمي(?:\s+[^\s،,:]+){1,2}[،,:]|Emy(?:\s+[a-zA-Z]+){1,3}[,:])\s*/ },
  { speaker: 'nana', regex: /^(نانا(?:\s+[^\s،,:]+){1,2}[،,:]|Nana(?:\s+[a-zA-Z]+){1,3}[,:])\s*/ },
  { speaker: 'mimo', regex: /^(ميمو(?:\s+[^\s،,:]+){1,2}[،,:]|Mimo(?:\s+[a-zA-Z]+){1,3}[,:])\s*/ },
  { speaker: 'mira', regex: /^(ميرا(?:\s+[^\s،,:]+){1,2}[،,:]|Mira(?:\s+[a-zA-Z]+){1,3}[,:])\s*/ },
];

function parseDialogueLine(rawLine: string): {
  speaker: BraaemSpeakerId;
  prefix: string;
  body: string;
} {
  const trimmed = rawLine.trim();
  for (const { speaker, regex } of DIALOGUE_PREFIX_PATTERNS) {
    const m = trimmed.match(regex);
    if (m) {
      return {
        speaker,
        prefix: m[1],
        body: trimmed.slice(m[0].length),
      };
    }
  }
  return { speaker: 'narrator', prefix: '', body: trimmed };
}

export interface KidsBedtimeTalesPanelProps {
  initialTaleId?: string | null;
  onEarnStars?: (delta: number) => void;
}

export const KidsBedtimeTalesPanel: React.FC<KidsBedtimeTalesPanelProps> = ({
  initialTaleId,
  onEarnStars,
}) => {
  const { lang, locale, theme } = useApp();
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const ui = BEDTIME_UI_9[locale] || BEDTIME_UI_9.en;
  const braaemUi = BRAAEM_STORY_UI_9[locale] || BRAAEM_STORY_UI_9.en;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;

  const { activeChild, activeChildId } = useBudsChildProfiles();
  const topRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [indexFilter, setIndexFilter] = useState<'all' | 'favorites'>('all');
  const [search, setSearch] = useState('');
  // Both index accordions start CLOSED by default; opening one automatically closes the other
  const [openGroup, setOpenGroup] = useState<'main' | 'bedtime' | null>(null);
  const [dismissedResumePrompt, setDismissedResumePrompt] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => loadFavoriteTales(activeChildId));
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (!initialTaleId) return null;
    const clean = initialTaleId.replace(/^(bedtime|grandpa-stories):/, '');
    return UNIFIED_WORLD_TALES.some((t) => t.id === clean) ? clean : null;
  });
  const [chapterIdx, setChapterIdx] = useState(0);
  const [viewMode, setViewMode] = useState<ReaderViewMode>(() => loadViewMode());
  const [textZoom, setTextZoom] = useState<number>(1);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [finishedIds, setFinishedIds] = useState<string[]>(() => loadFinishedTales(activeChildId));
  const [resumeCp, setResumeCp] = useState<BedtimeResumeCheckpoint | null>(() =>
    loadResumeCheckpoint()
  );
  const [offlinePack, setOfflinePack] = useState<KidsOfflinePackStatus | null>(null);
  const [showTaleExportModal, setShowTaleExportModal] = useState(false);

  useEffect(() => {
    setFavoriteIds(loadFavoriteTales(activeChildId));
    setFinishedIds(loadFinishedTales(activeChildId));
  }, [activeChildId]);

  // Always silence all audio when switching story, returning to index, or unmounting
  useEffect(() => {
    stopOfflineSpeech();
    stopStoryAmbience();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:stop-page-audio'));
    }
  }, [selectedId]);

  useEffect(() => {
    return () => {
      stopOfflineSpeech();
      stopStoryAmbience();
    };
  }, []);
  const [taleCertMode, setTaleCertMode] = useState<'quick' | 'designer' | null>(null);
  const [packProgress, setPackProgress] = useState<KidsOfflinePackProgress | null>(null);
  const [downloadingPack, setDownloadingPack] = useState(false);
  const packAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    let mounted = true;
    const refreshPack = async () => {
      const status = await getKidsOfflinePackStatus();
      if (mounted) setOfflinePack(status);
    };
    void refreshPack();
    const onStorageUpdated = () => void refreshPack();
    window.addEventListener(STORAGE_UPDATED_EVENT, onStorageUpdated);
    return () => {
      mounted = false;
      window.removeEventListener(STORAGE_UPDATED_EVENT, onStorageUpdated);
      packAbortRef.current?.abort();
    };
  }, []);

  const handleDownloadKidsPack = async () => {
    if (downloadingPack) return;
    const ctrl = new AbortController();
    packAbortRef.current = ctrl;
    setDownloadingPack(true);
    try {
      const result = await downloadKidsOfflinePack(
        (prog) => setPackProgress(prog),
        ctrl.signal
      );
      setOfflinePack(result);
    } finally {
      setDownloadingPack(false);
      packAbortRef.current = null;
    }
  };

  const handleCancelKidsPack = () => {
    packAbortRef.current?.abort();
  };

  useEffect(() => {
    if (initialTaleId) {
      const clean = initialTaleId.replace(/^(bedtime|grandpa-stories):/, '');
      if (UNIFIED_WORLD_TALES.some((t) => t.id === clean)) {
        setSelectedId(clean);
        setChapterIdx(0);
      }
    }
  }, [initialTaleId]);

  useEffect(() => {
    try {
      localStorage.setItem(scopedBudsKey(FAVORITE_TALES_KEY, activeChildId), JSON.stringify(favoriteIds));
    } catch {
      // ignore
    }
  }, [favoriteIds, activeChildId]);

  const toggleFavoriteTale = (id: string) => {
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  useEffect(() => {
    try {
      localStorage.setItem(scopedBudsKey(FINISHED_TALES_KEY, activeChildId), JSON.stringify(finishedIds));
    } catch {
      // ignore
    }
  }, [finishedIds, activeChildId]);

  useEffect(() => {
    try {
      localStorage.setItem(MODE_KEY, viewMode);
    } catch {
      // ignore
    }
  }, [viewMode]);

  const activeBraaemBook = useMemo(
    () => (selectedId ? BRAAEM_GRANDPA_STORIES.find((s) => s.id === selectedId) || null : null),
    [selectedId]
  );

  const activeTale = useMemo(
    () => (selectedId ? BEDTIME_TALES.find((t) => t.id === selectedId) || null : null),
    [selectedId]
  );

  // Auto-save checkpoint whenever the child opens a tale or turns to a chapter
  useEffect(() => {
    if (activeTale) {
      const safeIdx = Math.min(chapterIdx, Math.max(0, activeTale.chapters.length - 1));
      const cp: BedtimeResumeCheckpoint = {
        taleId: activeTale.id,
        chapterIndex: safeIdx,
        updatedAt: Date.now(),
      };
      saveResumeCheckpoint(cp);
      setResumeCp(cp);
    } else if (activeBraaemBook) {
      const cp: BedtimeResumeCheckpoint = {
        taleId: activeBraaemBook.id,
        chapterIndex: Math.min(chapterIdx, Math.max(0, activeBraaemBook.pages.length - 1)),
        updatedAt: Date.now(),
      };
      saveResumeCheckpoint(cp);
      setResumeCp(cp);
    }
  }, [activeTale, activeBraaemBook, chapterIdx]);

  const goChapter = (nextIndex: number, dir: 'next' | 'prev') => {
    if (!activeTale) return;
    const clamped = Math.max(0, Math.min(activeTale.chapters.length - 1, nextIndex));
    if (clamped === chapterIdx) return;
    setFlipDirection(dir);
    setChapterIdx(clamped);
    window.setTimeout(() => setFlipDirection(null), 320);
  };

  // Hands-Free live page flipping ("اقلب لي الصفحة" / "الصفحة اللي قبلها")
  useEffect(() => {
    if (!activeTale) return;
    const onPageControl = (e: Event) => {
      const detail = (e as CustomEvent<HandsFreePageControlDetail>).detail;
      if (!detail) return;
      if (detail.action === 'next_page') {
        setChapterIdx((prev) => Math.min(activeTale.chapters.length - 1, prev + 1));
      } else if (detail.action === 'prev_page') {
        setChapterIdx((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener(HANDSFREE_PAGE_CONTROL_EVENT, onPageControl);
    return () => window.removeEventListener(HANDSFREE_PAGE_CONTROL_EVENT, onPageControl);
  }, [activeTale]);

  // Zero-waste mobile data: audio is fetched on-demand only when user taps Listen,
  // and permanently cached in Cache Storage (zahed-tts-audio-v1) for 0-byte offline replay.

  // Synchronized auto-page-turn: automatically flip to the active chapter as the narrator moves forward (all 9 languages!)
  useEffect(() => {
    if (!activeTale) return;
    const expectedScopedId = `bedtime_full_${activeTale.id}_${locale}::${locale}`;
    const maxChapterIdx = Math.max(0, activeTale.chapters.length - 1);
    return subscribeOfflineSpeech((snap) => {
      if (
        snap.speakingId === expectedScopedId &&
        typeof snap.activePageIndex === 'number' &&
        snap.activePageIndex >= 0
      ) {
        const clamped = Math.min(snap.activePageIndex, maxChapterIdx);
        setChapterIdx((prev) => (prev === clamped ? prev : clamped));
      }
    });
  }, [activeTale, locale]);

  const filteredEntries = useMemo(() => {
    const q = normalizeArabicText(search);
    return UNIFIED_WORLD_TALES.filter((entry) => {
      if (indexFilter === 'favorites' && !favoriteIds.includes(entry.id)) return false;
      if (!q) return true;
      const hay = normalizeArabicText(
        `${entry.title.ar} ${entry.title.en} ${entry.teaserAr} ${entry.teaserEn} ${entry.valueBadgeAr} ${entry.keywords.join(' ')}`
      );
      return hay.includes(q);
    });
  }, [indexFilter, favoriteIds, search]);

  const mainSeriesEntries = useMemo(
    () => filteredEntries.filter((e) => e.order <= 12),
    [filteredEntries]
  );
  const moreTalesEntries = useMemo(
    () => filteredEntries.filter((e) => e.order > 12),
    [filteredEntries]
  );

  // Live translation batch for active bedtime tale in non-ar/en locales (es/fr/nl/de/tr/id/it)
  const readerBatch = useMemo(() => {
    if (!activeTale || locale === 'ar' || locale === 'en') return [];
    const arr: string[] = [
      activeTale.teaserEn,
      activeTale.valueBadgeEn,
      activeTale.grandpaQuestionEn,
      activeTale.heartSparkEn,
    ];
    for (const ch of activeTale.chapters) {
      arr.push(ch.chapterTitleEn, ch.textEn);
    }
    return arr;
  }, [activeTale, locale]);

  const translatedReader = useLiveTranslatedBatch(
    readerBatch,
    locale,
    !activeTale || locale === 'ar' || locale === 'en'
  );

  const openEntryById = (storyId: string, startChapter = 0) => {
    const match = UNIFIED_WORLD_TALES.find((e) => e.id === storyId);
    if (!match) return;
    setSelectedId(match.id);
    setChapterIdx(Math.min(startChapter, Math.max(0, match.pagesCount - 1)));
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleMarkFinished = (taleId: string) => {
    if (finishedIds.includes(taleId)) return;
    setFinishedIds((prev) => [...prev, taleId]);
    onEarnStars?.(2);
    if (loadWorshipPrefs().soundEnabled) {
      playCompletionChime();
    }
  };

  const syncExternalCompleted = (storyId: string) => {
    setFinishedIds((prev) => (prev.includes(storyId) ? prev : [...prev, storyId]));
  };

  const renderStyledChapterText = (chapterText: string) => {
    const lines = chapterText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const basePx = Math.round(18 * textZoom);

    return (
      <div className="space-y-3.5 max-w-3xl">
        {lines.map((rawLine, idx) => {
          const parsed = parseDialogueLine(rawLine);
          const charMeta = BRAAEM_CHARACTERS[parsed.speaker] || BRAAEM_CHARACTERS.narrator;
          const speakerColor = isDark ? charMeta.colorDark : charMeta.colorLight;

          return (
            <p
              key={idx}
              style={{ fontSize: `${basePx}px` }}
              className="text-[var(--text-primary)] leading-[2.05]"
            >
              {parsed.prefix && (
                <span className="font-extrabold me-1.5" style={{ color: speakerColor }}>
                  {parsed.prefix}
                </span>
              )}
              <span className={parsed.prefix ? 'font-semibold' : ''}>{parsed.body}</span>
            </p>
          );
        })}
      </div>
    );
  };

  // =========================================================================
  // LEVEL 2A: OFFICIAL PIXAR PICTURE-BOOKS (#1 NAMOULA, #2 ASOULA, #3 HUDHUD)
  // =========================================================================
  if (activeBraaemBook) {
    return (
      <div ref={topRef}>
        <GrandpaStoriesPanel
          key={activeBraaemBook.id}
          initialStoryId={activeBraaemBook.id}
          initialPageIdx={chapterIdx}
          onEarnStars={onEarnStars}
          onBackToWorld={() => setSelectedId(null)}
          onNavigateStoryId={(nextId) => openEntryById(nextId, 0)}
          onMarkStoryCompleted={syncExternalCompleted}
          totalSeriesCount={TOTAL_WORLD_TALES}
        />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2B: IMMERSIVE 5-CHAPTER GRANDPA HUSSAM STORYBOOK READER (#4 - #36)
  // =========================================================================
  if (activeTale) {
    const title = activeTale.title[locale] || activeTale.title.en;
    const teaser = isAr
      ? activeTale.teaserAr
      : locale === 'en'
        ? activeTale.teaserEn
        : translatedReader[0] || activeTale.teaserEn;
    const badge = isAr
      ? activeTale.valueBadgeAr
      : locale === 'en'
        ? activeTale.valueBadgeEn
        : translatedReader[1] || activeTale.valueBadgeEn;
    const grandpaQ = isAr
      ? activeTale.grandpaQuestionAr
      : locale === 'en'
        ? activeTale.grandpaQuestionEn
        : translatedReader[2] || activeTale.grandpaQuestionEn;
    const heartSpark = isAr
      ? activeTale.heartSparkAr
      : locale === 'en'
        ? activeTale.heartSparkEn
        : translatedReader[3] || activeTale.heartSparkEn;

    const localizedChapters = activeTale.chapters.map((ch, i) => {
      const base = 4 + i * 2;
      return {
        heading: isAr
          ? ch.chapterTitleAr
          : locale === 'en'
            ? ch.chapterTitleEn
            : translatedReader[base] || ch.chapterTitleEn,
        text: isAr
          ? ch.textAr
          : locale === 'en'
            ? ch.textEn
            : translatedReader[base + 1] || ch.textEn,
      };
    });

    const safeChapterIdx = Math.min(chapterIdx, localizedChapters.length - 1);
    const currentChapter = localizedChapters[safeChapterIdx];
    const isFinished = finishedIds.includes(activeTale.id);
    const storyArtworkUrl = BEDTIME_ILLUSTRATIONS[activeTale.illustrationKey];
    const progressPct = Math.round(((safeChapterIdx + 1) / localizedChapters.length) * 100);
    const nextEntry = activeTale.nextStoryId
      ? UNIFIED_WORLD_TALES.find((e) => e.id === activeTale.nextStoryId) || null
      : null;

    const lastChapterIdx = Math.max(0, localizedChapters.length - 1);
    const fullTaleSegments: SpeechSegment[] = [
      { kind: 'tts', text: `${title}. ${teaser}`, lang: locale, style: 'kids', pageIndex: 0 },
      ...localizedChapters.map((ch, idx): SpeechSegment => {
        const rawChapter = activeTale.chapters[idx];
        if (isAr && rawChapter?.humanAudioUrl) {
          return {
            kind: 'audio',
            urls: [rawChapter.humanAudioUrl],
            reciterLabelAr: 'صوت جدّو حسام الزاهد',
            reciterLabelEn: 'Grandpa Hussam Al-Zahid Voice',
            pageIndex: idx,
          };
        }
        return {
          kind: 'tts',
          text: `${ch.heading}. ${ch.text.replace(/\n+/g, '. ')}`,
          lang: locale,
          style: 'kids',
          pageIndex: idx,
        };
      }),
      {
        kind: 'tts',
        text: `${grandpaQ}. ${heartSpark}`,
        lang: locale,
        style: 'kids',
        pageIndex: lastChapterIdx,
      },
    ];

    const buildChapterSegments = (idx: number): SpeechSegment[] => {
      const rawCh = activeTale.chapters[idx];
      const locCh = localizedChapters[idx];
      if (isAr && rawCh?.humanAudioUrl) {
        return [
          {
            kind: 'audio',
            urls: [rawCh.humanAudioUrl],
            reciterLabelAr: 'صوت جدّو حسام الزاهد',
            reciterLabelEn: 'Grandpa Hussam Al-Zahid Voice',
            pageIndex: idx,
          },
        ];
      }
      return [
        {
          kind: 'tts',
          text: `${locCh.heading}. ${locCh.text.replace(/\n+/g, '. ')}`,
          lang: locale,
          style: 'kids',
          pageIndex: idx,
        },
      ];
    };

    return (
      <div ref={topRef} className="space-y-4 animate-fadeIn">
        {/* FLAT ZERO-OVERFLOW STORY HEADER: Row 1 (Back + Listen + Garden) -> Row 2 (Full Title) -> Row 3 (Compact Modes + Zoom + Sleep + Share) */}
        <div className="pb-3 border-b border-[var(--border-hairline)] space-y-2.5">
          {/* Row 1: Compact Navigation + Audio Controls — wraps cleanly on 340px screens */}
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => {
                stopOfflineSpeech();
                stopStoryAmbience();
                setSelectedId(null);
              }}
              className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <PrevIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'الفهرس' : 'Index'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              <SpeakArabicButton
                id={`bedtime_full_${activeTale.id}_${locale}`}
                textAr={`${activeTale.title.ar}. ${activeTale.chapters.map((c) => `${c.chapterTitleAr}. ${c.textAr}`).join(' ')}`}
                segments={fullTaleSegments}
                speechLang={locale}
                voiceStyle="kids"
                compact
              />
              <StoryAmbienceToggleBar compact />
            </div>
          </div>

          {/* Row 2: Full-Width Story Title */}
          <h2 className="font-editorial text-base sm:text-xl font-extrabold text-[var(--text-primary)] leading-snug">
            {title}
          </h2>

          {/* Row 3: Compact Mode Switcher + Compact Zoom + Sleep Timer + Share/Video */}
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                {(
                  [
                    { id: 'scroll', label: isAr ? 'متواصلة' : braaemUi.modeScroll, icon: ScrollText },
                    { id: 'single', label: isAr ? 'صفحة' : braaemUi.modeSingle, icon: BookOpen },
                    { id: 'book3d', label: isAr ? 'كتاب' : braaemUi.modeBook3d, icon: Layers },
                  ] as const
                ).map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewMode(id)}
                    className={`min-h-[28px] px-2 py-0.5 rounded-md text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      viewMode === id
                        ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="w-3 h-3 shrink-0" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] shrink-0">
                <button
                  type="button"
                  onClick={() => setTextZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
                  aria-label={isAr ? 'تصغير الخط' : 'Zoom out'}
                  className="w-6 h-6 rounded inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <ZoomOut className="w-3 h-3" />
                </button>
                <span className="px-1 text-[10px] font-extrabold text-[var(--text-secondary)] tabular-nums whitespace-nowrap">
                  {formatDigits(Math.round(textZoom * 100), isAr)}%
                </span>
                <button
                  type="button"
                  onClick={() => setTextZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))}
                  aria-label={isAr ? 'تكبير الخط' : 'Zoom in'}
                  className="w-6 h-6 rounded inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <ZoomIn className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <BedtimeSleepTimerControl />
              <button
                type="button"
                onClick={() => setShowTaleExportModal(true)}
                className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[var(--zahed-gold)] hover:opacity-95 text-[var(--zahed-midnight)] text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'مشاركة / فيديو' : 'Share / Video'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Grandpa / Parent Personal Voice Recorder */}
        <StoryVoiceRecorderBar
          storyId={activeTale.id}
          storyTitle={title}
          onOpenExportHub={() => setShowTaleExportModal(true)}
        />

        <StoryShareExportModal
          open={showTaleExportModal}
          onClose={() => setShowTaleExportModal(false)}
          payload={
            {
              id: activeTale.id,
              title,
              subtitle: teaser,
              seriesLabel: badge,
              motto: braaemUi.motto,
              moral: heartSpark,
              coverImage: storyArtworkUrl,
              shareUrl: `${getPublicSiteOrigin()}${buildCleanPath({
                view: 'encyclopedia',
                slug: 'buds',
                branchId: `bedtime:${activeTale.id}`,
              })}`,
              isAr,
              slides: localizedChapters.map((ch, idx) => ({
                pageNumber: idx + 1,
                imageUrl: storyArtworkUrl,
                heading: ch.heading,
                lines: ch.text
                  .split(/\n+/)
                  .map((p) => p.trim())
                  .filter(Boolean)
                  .map((p) => {
                    const parsed = parseDialogueLine(p);
                    return {
                      prefix: parsed.prefix || undefined,
                      prefixColor:
                        parsed.speaker !== 'narrator'
                          ? (BRAAEM_CHARACTERS[parsed.speaker] || BRAAEM_CHARACTERS.narrator)
                              .colorLight
                          : undefined,
                      text: parsed.body,
                    };
                  }),
              })),
            } satisfies ExportableStoryPayload
          }
        />

        {/* Seamless Flowing Storybook Stage matching exact page cream/dark theme */}
        <article
          className={`rounded-2xl bg-[var(--bg-canvas)] overflow-hidden transition-transform duration-300 ${
            viewMode === 'book3d'
              ? flipDirection === 'next'
                ? 'scale-[0.985] -rotate-[0.6deg]'
                : flipDirection === 'prev'
                  ? 'scale-[0.985] rotate-[0.6deg]'
                  : 'scale-100 rotate-0'
              : ''
          }`}
        >
          {/* Full-Bleed Storybook Illustration Banner */}
          <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-[#0d1f33]">
            <img
              src={storyArtworkUrl}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081726]/80 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3 text-white">
              <div className="space-y-0.5 min-w-0">
                <div className="text-[11px] font-bold text-[var(--zahed-gold)]">{badge}</div>
                <h3 className="font-editorial text-lg sm:text-2xl font-extrabold leading-snug">
                  {title}
                </h3>
              </div>
              {viewMode !== 'scroll' && (
                <span className="px-2.5 py-1 rounded-lg bg-black/55 border border-[var(--zahed-gold)]/55 text-xs font-bold text-[var(--zahed-gold)] tabular-nums shrink-0">
                  {formatDigits(safeChapterIdx + 1, isAr)} /{' '}
                  {formatDigits(localizedChapters.length, isAr)}
                </span>
              )}
            </div>
          </div>

          {viewMode !== 'scroll' && (
            <div className="h-1.5 w-full bg-[var(--bg-surface)]">
              <div
                className="h-full bg-[var(--zahed-gold)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}

          <div className="px-4 sm:px-8 py-5 sm:py-7 max-w-3xl mx-auto">
            {viewMode === 'scroll' ? (
              /* Seamless Continuous Flowing Storybook — No Boxed Chapter Clutter! */
              <div className="space-y-7">
                {localizedChapters.map((ch, idx) => (
                  <div key={idx} className="space-y-3">
                    <h4 className="font-editorial text-lg sm:text-xl font-extrabold text-[#2D5A27] dark:text-[var(--zahed-gold)]">
                      {ch.heading}
                    </h4>
                    {renderStyledChapterText(ch.text)}
                    {idx < localizedChapters.length - 1 && (
                      <div className="flex items-center justify-center gap-3 pt-2 opacity-40">
                        <span className="h-px w-14 bg-[#C9A24B]" />
                        <Star className="w-3 h-3 text-[#C9A24B] fill-current" />
                        <span className="h-px w-14 bg-[#C9A24B]" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              /* Single Page & 3D Book Flip Mode with Touch Swipe */
              <div
                className="space-y-5"
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartXRef.current === null) return;
                  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
                  touchStartXRef.current = null;
                  if (Math.abs(dx) < 42) return;
                  if (isAr) {
                    if (dx > 0) goChapter(safeChapterIdx + 1, 'next');
                    else goChapter(safeChapterIdx - 1, 'prev');
                  } else {
                    if (dx < 0) goChapter(safeChapterIdx + 1, 'next');
                    else goChapter(safeChapterIdx - 1, 'prev');
                  }
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-editorial text-lg sm:text-xl font-extrabold text-[#2D5A27] dark:text-[var(--zahed-gold)]">
                    {currentChapter.heading}
                  </h4>
                  <SpeakArabicButton
                    id={`bedtime_ch_${activeTale.id}_${safeChapterIdx}_${locale}`}
                    textAr={`${activeTale.chapters[safeChapterIdx]?.chapterTitleAr || ''}. ${activeTale.chapters[safeChapterIdx]?.textAr || activeTale.title.ar}`}
                    segments={buildChapterSegments(safeChapterIdx)}
                    speechLang={locale}
                    voiceStyle="kids"
                    compact
                  />
                </div>

                {renderStyledChapterText(currentChapter.text)}

                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={safeChapterIdx <= 0}
                    onClick={() => goChapter(safeChapterIdx - 1, 'prev')}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0"
                  >
                    <PrevIcon className="w-4 h-4 shrink-0" />
                    <span>{ui.prevChapter}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {localizedChapters.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => goChapter(idx, idx > safeChapterIdx ? 'next' : 'prev')}
                        aria-label={`${ui.pageLabel} ${idx + 1}`}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === safeChapterIdx
                            ? 'w-7 bg-[#2D5A27] dark:bg-[var(--zahed-gold)]'
                            : 'w-2.5 bg-[var(--border-hairline)] hover:bg-[#2D5A27]/45'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={safeChapterIdx >= localizedChapters.length - 1}
                    onClick={() => goChapter(safeChapterIdx + 1, 'next')}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0"
                  >
                    <span>{ui.nextChapter}</span>
                    <NextIcon className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-2.5 border-t border-[#2D5A27]/20 bg-[#2D5A27]/8 dark:bg-emerald-950/40 text-center text-xs font-extrabold text-[#2D5A27] dark:text-emerald-300">
            {braaemUi.motto}
          </div>
        </article>

        {/* UNIFIED INTERACTIVE STORY FINALE: Auto-Started Visual Quiz + Grandpa's Warm Takeaway */}
        <StoryMemoryQuizCard
          storyId={activeTale.id}
          storyTitle={title}
          moral={heartSpark}
          coverImage={storyArtworkUrl}
          onEarnStars={onEarnStars}
          autoStart
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-1.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <MoonStar className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <span>{ui.grandpaQuestionHeading}</span>
            </div>
            <p className="font-editorial text-base font-bold text-[var(--text-primary)] leading-relaxed">
              {grandpaQ}
            </p>
          </section>

          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-1.5">
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
              <Heart className="w-4 h-4 shrink-0" />
              <span>{ui.heartSparkHeading}</span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-relaxed">
              {heartSpark}
            </p>
          </section>
        </div>

        {/* Finish Tale + Two Side-by-Side Kid-Safe Certificate Buttons + Next Tale */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleMarkFinished(activeTale.id)}
            disabled={isFinished}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors ${
              isFinished
                ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 cursor-default'
                : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 cursor-pointer shadow-xs'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{isFinished ? ui.finishedBadge : ui.markFinishedBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setTaleCertMode('quick')}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-[#C9A24B]/65 bg-[#C9A24B]/12 hover:bg-[#C9A24B]/20 text-xs sm:text-sm font-extrabold text-[#183C2B] dark:text-[#F5DFAA] inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Award className="w-4 h-4 text-[#C9A24B] shrink-0" />
            <span>{isAr ? 'شهادة البطل' : 'Hero Certificate'}</span>
          </button>

          <button
            type="button"
            onClick={() => setTaleCertMode('designer')}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-extrabold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
          >
            <Palette className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
            <span>{isAr ? 'تخصيص وتصميم الشهادة' : 'Customize Certificate'}</span>
          </button>

          {nextEntry && (
            <button
              type="button"
              onClick={() => openEntryById(nextEntry.id, 0)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer ms-auto shadow-xs transition-colors"
            >
              <span>
                {braaemUi.nextStoryBtn}: {nextEntry.title[locale] || nextEntry.title.en}
              </span>
              <NextArrow className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>

        <BudsHeroCertificateModal
          isOpen={taleCertMode !== null}
          onClose={() => setTaleCertMode(null)}
          storyTitle={title}
          storyMoral={heartSpark}
          starsCount={finishedIds.length * 3}
          initialMode={taleCertMode || 'quick'}
        />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1: CLEAN STORY INDEX ("الفهرس") — WORLD OF TALES
  // =========================================================================
  const resumeEntry = resumeCp
    ? UNIFIED_WORLD_TALES.find((e) => e.id === resumeCp.taleId) || null
    : null;

  const renderIndexRow = (entry: UnifiedCatalogEntry) => {
    const isRead = finishedIds.includes(entry.id);
    const isFav = favoriteIds.includes(entry.id);
    const title = entry.title[locale] || entry.title.en;

    return (
      <div
        key={entry.id}
        className={`group rounded-xl border transition-all flex items-center gap-2.5 px-3 py-2.5 ${
          isRead
            ? 'border-emerald-600/40 bg-emerald-600/10 dark:bg-emerald-500/12'
            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[#C9A24B]'
        }`}
      >
        <button
          type="button"
          onClick={() => openEntryById(entry.id, 0)}
          className="flex-1 min-w-0 flex items-center gap-3 text-start cursor-pointer"
        >
          {/* Clean Book / Read Icon (No numeric clutter) */}
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              isRead
                ? 'bg-emerald-600 text-white'
                : 'bg-[#2D5A27]/12 dark:bg-[#C9A24B]/18 text-[#2D5A27] dark:text-[#F0CB75]'
            }`}
          >
            {isRead ? <CheckCircle2 className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
          </span>

          {/* Crisp Story Title + Read Badge */}
          <div className="min-w-0 flex-1 flex items-center gap-2">
            <span className="font-editorial text-sm sm:text-base font-extrabold text-[var(--text-primary)] group-hover:text-[#2D5A27] dark:group-hover:text-[var(--zahed-gold)] break-words leading-snug">
              {title}
            </span>
            {isRead && (
              <span
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold shrink-0"
                title={isAr ? 'تمت قراءتها' : 'Read'}
              >
                <span className="hidden sm:inline">{isAr ? 'مقروءة' : 'Read'}</span>
              </span>
            )}
          </div>
        </button>

        {/* Heart Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavoriteTale(entry.id);
          }}
          aria-pressed={isFav}
          aria-label={isAr ? 'إضافة للمفضلة' : 'Toggle favorite'}
          className={`w-9 h-9 rounded-lg inline-flex items-center justify-center cursor-pointer shrink-0 transition-colors ${
            isFav
              ? 'text-rose-500 bg-rose-500/12'
              : 'text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-500/8'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
        </button>
      </div>
    );
  };

  const isSearchingOrFav = Boolean(search.trim()) || indexFilter === 'favorites';

  return (
    <div ref={topRef} className="space-y-4">
      {/* Clean Slim Header: عالم الحكايات + الفهرس + المفضلة + Search (ZERO numeric counts) */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[#0f3528] text-white p-4 sm:p-5 space-y-3.5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={GRANDPA_HEAD_ICON_URL}
              alt={isAr ? 'جدّو حسام الزاهد' : 'Grandpa Hussam Al-Zahid'}
              className="w-11 h-11 rounded-full object-cover border-2 border-[var(--zahed-gold)]/75 bg-[#faf6ec] shrink-0"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-editorial text-lg sm:text-xl font-extrabold leading-snug">
                  {ui.heading}
                </h3>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg border border-white/30 text-[11px] font-bold text-[#F5DFAA]">
                  <List className="w-3.5 h-3.5 stroke-[1.75]" />
                  <span>{isAr ? 'الفهرس' : 'Index'}</span>
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-white/80 mt-0.5">
                {isAr
                  ? activeChild
                    ? `أهلاً يا ${activeChild.name} — اختر الحدوتة التي تحبها من الفهرس`
                    : 'اختر الحدوتة التي تحبها من الفهرس'
                  : activeChild
                    ? `Welcome, ${activeChild.name} — pick your story from the index`
                    : 'Pick any story you love from the index'}
              </p>
            </div>
          </div>

          {/* All vs Favorites Filter Toggle (No numbers!) */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/10 border border-white/15 shrink-0">
            <button
              type="button"
              onClick={() => setIndexFilter('all')}
              className={`min-h-[34px] px-3.5 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                indexFilter === 'all'
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {isAr ? 'الكل' : 'All'}
            </button>
            <button
              type="button"
              onClick={() => setIndexFilter('favorites')}
              className={`min-h-[34px] px-3.5 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap inline-flex items-center gap-1 cursor-pointer transition-colors ${
                indexFilter === 'favorites'
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>{isAr ? 'المفضلة' : 'Favorites'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Resume Question Prompt: "تحب نكمّل من مكان ما وقفنا؟" */}
        {resumeEntry && resumeCp && !dismissedResumePrompt && (
          <div className="rounded-xl border border-[var(--zahed-gold)]/60 bg-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] flex items-center justify-center shrink-0">
                <RotateCcw className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-[#F5DFAA]">
                  {isAr ? 'تحب نكمّل من مكان ما وقفنا؟' : 'Would you like to continue where you stopped?'}
                </div>
                <div className="font-editorial text-sm sm:text-base font-bold text-white break-words leading-snug">
                  {resumeEntry.title[locale] || resumeEntry.title.ar}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openEntryById(resumeEntry.id, resumeCp.chapterIndex)}
                className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95 whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isAr ? 'نعم، كمّل القصة' : 'Yes, Continue'}</span>
              </button>
              <button
                type="button"
                onClick={() => setDismissedResumePrompt(true)}
                className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                {isAr ? 'لأ، اعرض الفهرس' : 'Show Index'}
              </button>
            </div>
          </div>
        )}

        {/* Quick Search + Optional Offline Pack Strip */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-white/65 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isAr ? 'ابحث باسم الحدوتة في الفهرس...' : 'Search stories by title...'}
              className="w-full min-h-[38px] ps-9 pe-3 rounded-xl bg-white/12 border border-white/15 text-xs sm:text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-[var(--zahed-gold)]"
            />
          </div>

          {offlinePack?.supported && !offlinePack.isComplete && !downloadingPack && (
            <button
              type="button"
              onClick={() => void handleDownloadKidsPack()}
              className="min-h-[38px] px-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#F5DFAA]" />
              <span>{isAr ? 'حفظ الحواديت أوفلاين' : 'Save Offline'}</span>
            </button>
          )}
          {offlinePack?.supported && offlinePack.isComplete && !downloadingPack && (
            <span className="min-h-[38px] px-3 rounded-xl bg-white/10 border border-white/15 text-[#F5DFAA] text-[11px] font-bold inline-flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isAr
                  ? `جاهز أوفلاين (${formatStorageSize(offlinePack.bytes, true)})`
                  : `Offline Ready (${formatStorageSize(offlinePack.bytes, false)})`}
              </span>
            </span>
          )}
        </div>

        {downloadingPack && packProgress && (
          <div className="rounded-xl border border-white/15 bg-white/8 px-3 py-2 flex items-center justify-between gap-2">
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-bold text-white/90 tabular-nums">
                <span>{isAr ? 'جارٍ حفظ الرسومات أوفلاين...' : 'Saving illustrations offline...'}</span>
                <span>
                  {formatDigits(packProgress.completed, isAr)} / {formatDigits(packProgress.total, isAr)}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-[var(--zahed-gold)] transition-all duration-200"
                  style={{ width: `${packProgress.percent}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleCancelKidsPack}
              className="min-h-[30px] px-2.5 rounded-lg bg-white/15 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{isAr ? 'إيقاف' : 'Stop'}</span>
            </button>
          </div>
        )}
      </div>

      {/* CLEAN SINGLE-OPEN ACCORDION STORY INDEX (Both start CLOSED; zero numeric counts!) */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center space-y-2">
          <p className="text-sm font-bold text-[var(--text-secondary)]">
            {indexFilter === 'favorites'
              ? isAr
                ? 'لسه ما ضفتش حواديت للمفضلة — اضغط على القلب ♡ جنب أي حدوتة بتحبها!'
                : 'No favorite stories yet — tap the heart ♡ next to any story you love!'
              : ui.noResults}
          </p>
          {indexFilter === 'favorites' && (
            <button
              type="button"
              onClick={() => setIndexFilter('all')}
              className="min-h-[36px] px-4 rounded-xl bg-[#2D5A27] text-white text-xs font-extrabold cursor-pointer"
            >
              {isAr ? 'عرض كل الفهرس' : 'Show Full Index'}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {/* Group 1: عالم الحكايات (closed by default; opening closes Group 2) */}
          {mainSeriesEntries.length > 0 && (
            <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenGroup((prev) => (prev === 'main' ? null : 'main'))}
                aria-expanded={isSearchingOrFav || openGroup === 'main'}
                className="w-full min-h-[52px] px-4 py-3.5 flex items-center justify-between gap-2 bg-[var(--bg-canvas)]/90 hover:bg-[var(--bg-canvas)] text-start cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <BookOpen className="w-4 h-4 text-[#2D5A27] dark:text-[#F0CB75] shrink-0" />
                  <h4 className="font-editorial text-base font-extrabold text-[var(--text-primary)] break-words leading-snug">
                    {isAr ? 'عالم الحكايات' : 'World of Tales'}
                  </h4>
                </div>
                {isSearchingOrFav || openGroup === 'main' ? (
                  <ChevronUp className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
                )}
              </button>

              {(isSearchingOrFav || openGroup === 'main') && (
                <div className="p-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                  {mainSeriesEntries.map(renderIndexRow)}
                </div>
              )}
            </section>
          )}

          {/* Group 2: حواديت قبل النوم (closed by default; opening closes Group 1) */}
          {moreTalesEntries.length > 0 && (
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenGroup((prev) => (prev === 'bedtime' ? null : 'bedtime'))}
                aria-expanded={isSearchingOrFav || openGroup === 'bedtime'}
                className="w-full min-h-[52px] px-4 py-3.5 flex items-center justify-between gap-2 bg-[var(--bg-canvas)]/90 hover:bg-[var(--bg-canvas)] text-start cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MoonStar className="w-4 h-4 text-[#9A6F1C] dark:text-[#F0CB75] shrink-0" />
                  <h4 className="font-editorial text-base font-extrabold text-[var(--text-primary)] break-words leading-snug">
                    {isAr ? 'حواديت قبل النوم' : 'Bedtime Tales'}
                  </h4>
                </div>
                {isSearchingOrFav || openGroup === 'bedtime' ? (
                  <ChevronUp className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
                )}
              </button>

              {(isSearchingOrFav || openGroup === 'bedtime') && (
                <div className="p-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                  {moreTalesEntries.map(renderIndexRow)}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
