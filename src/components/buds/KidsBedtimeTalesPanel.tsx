import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Heart,
  Layers,
  MoonStar,
  Palette,
  Play,
  RotateCcw,
  ScrollText,
  Search,
  Share2,
  Star,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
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
  GRANDPA_PORTRAIT_URL,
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
  subscribeOfflineSpeech,
  type SpeechSegment,
} from '../../lib/offlineSpeechService';
import { buildCleanPath, getPublicSiteOrigin } from '../../lib/cleanRoutes';
import type { ExportableStoryPayload } from '../../lib/storyMediaExporter';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { BedtimeSleepTimerControl } from './BedtimeSleepTimerControl';
import { BudsHeroCertificateModal } from './BudsHeroCertificateModal';
import { GrandpaStoriesPanel } from './GrandpaStoriesPanel';
import { StoryAmbienceToggleBar } from './StoryAmbienceToggleBar';
import { StoryMemoryQuizCard } from './StoryMemoryQuizCard';
import { StoryShareExportModal } from './StoryShareExportModal';
import { StoryVoiceRecorderBar } from './StoryVoiceRecorderBar';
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
const RESUME_TALE_KEY = 'zahed_kids_bedtime_resume_v1';
const MODE_KEY = 'zahed_kids_bedtime_viewmode_v1';
const PAGE_SIZE = 6;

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

function loadFinishedTales(): string[] {
  const merged = new Set<string>();
  for (const key of [FINISHED_TALES_KEY, BRAAEM_DONE_KEY]) {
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

function loadViewMode(): ReaderViewMode {
  try {
    const raw = localStorage.getItem(MODE_KEY);
    if (raw === 'single' || raw === 'book3d' || raw === 'scroll') return raw;
  } catch {
    // ignore
  }
  return 'single';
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
  const { lang, locale, theme, navigate } = useApp();
  const { profile, user } = useAuth();
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const ui = BEDTIME_UI_9[locale] || BEDTIME_UI_9.en;
  const braaemUi = BRAAEM_STORY_UI_9[locale] || BRAAEM_STORY_UI_9.en;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;

  const topRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [category, setCategory] = useState<BedtimeCategory>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (!initialTaleId) return null;
    const clean = initialTaleId.replace(/^(bedtime|grandpa-stories):/, '');
    return UNIFIED_WORLD_TALES.some((t) => t.id === clean) ? clean : null;
  });
  const [chapterIdx, setChapterIdx] = useState(0);
  const [viewMode, setViewMode] = useState<ReaderViewMode>(() => loadViewMode());
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [finishedIds, setFinishedIds] = useState<string[]>(() => loadFinishedTales());
  const [resumeCp, setResumeCp] = useState<BedtimeResumeCheckpoint | null>(() =>
    loadResumeCheckpoint()
  );
  const [offlinePack, setOfflinePack] = useState<KidsOfflinePackStatus | null>(null);
  const [showTaleExportModal, setShowTaleExportModal] = useState(false);
  const [showTaleCertModal, setShowTaleCertModal] = useState(false);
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
    setPage(1);
  }, [category, search]);

  useEffect(() => {
    try {
      localStorage.setItem(FINISHED_TALES_KEY, JSON.stringify(finishedIds));
    } catch {
      // ignore
    }
  }, [finishedIds]);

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
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      const hay = normalizeArabicText(
        `${entry.title.ar} ${entry.title.en} ${entry.teaserAr} ${entry.teaserEn} ${entry.valueBadgeAr} ${entry.keywords.join(' ')}`
      );
      return hay.includes(q);
    });
  }, [category, search]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => filteredEntries.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredEntries, safePage]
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

  // Live translation batch for catalog cards in non-ar/en locales
  const catalogBatch = useMemo(() => {
    if (activeTale || activeBraaemBook || locale === 'ar' || locale === 'en') return [];
    return pageItems.flatMap((t) => [t.teaserEn, t.valueBadgeEn]);
  }, [activeTale, activeBraaemBook, locale, pageItems]);

  const translatedCatalog = useLiveTranslatedBatch(
    catalogBatch,
    locale,
    Boolean(activeTale || activeBraaemBook) || locale === 'ar' || locale === 'en'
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

  const childName =
    (profile?.displayName || user?.displayName || '').split(/\s+/)[0] ||
    (isAr ? 'بطل الزاهد' : 'Al-Zahid Hero');

  const renderStyledChapterText = (chapterText: string) => {
    const lines = chapterText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    return (
      <div className="space-y-3.5 max-w-4xl">
        {lines.map((rawLine, idx) => {
          const parsed = parseDialogueLine(rawLine);
          const charMeta = BRAAEM_CHARACTERS[parsed.speaker] || BRAAEM_CHARACTERS.narrator;
          const speakerColor = isDark ? charMeta.colorDark : charMeta.colorLight;

          return (
            <p
              key={idx}
              className="text-base sm:text-[18.5px] text-[var(--text-primary)] leading-[2.05]"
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
      <div ref={topRef} className="space-y-5 animate-fadeIn">
        {/* Top Navigation Row + 3 Reading Modes Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <PrevIcon className="w-4 h-4 shrink-0" />
            <span>{ui.backToTales}</span>
          </button>

          {/* 3 Reading Modes Switcher (Matches Braaem Books & Mushaf) */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
            {(
              [
                { id: 'single', label: braaemUi.modeSingle, icon: BookOpen },
                { id: 'book3d', label: braaemUi.modeBook3d, icon: Layers },
                { id: 'scroll', label: braaemUi.modeScroll, icon: ScrollText },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setViewMode(id)}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === id
                    ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
              {formatDigits(activeTale.order, isAr)} / {formatDigits(TOTAL_WORLD_TALES, isAr)}
            </span>
            <button
              type="button"
              onClick={() => setShowTaleExportModal(true)}
              className="min-h-[36px] px-3 py-1.5 rounded-xl bg-[var(--zahed-gold)] hover:opacity-95 text-[var(--zahed-midnight)] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-opacity shrink-0"
            >
              <Share2 className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'مشاركة وتصدير (فيديو / PDF)' : 'Share & Export (Video / PDF)'}</span>
            </button>
          </div>
        </div>

        {/* Full-Width Illustrated Storybook Stage */}
        <article
          className={`rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] overflow-hidden shadow-sm transition-transform duration-300 ${
            viewMode === 'book3d'
              ? flipDirection === 'next'
                ? 'scale-[0.985] -rotate-[0.6deg]'
                : flipDirection === 'prev'
                  ? 'scale-[0.985] rotate-[0.6deg]'
                  : 'scale-100 rotate-0'
              : ''
          }`}
          style={
            viewMode === 'book3d'
              ? {
                  boxShadow: isDark
                    ? 'inset 10px 0 24px -14px rgba(0,0,0,0.85), 0 12px 28px -12px rgba(0,0,0,0.55)'
                    : 'inset 12px 0 22px -14px rgba(45,90,39,0.22), 0 14px 28px -14px rgba(32,52,28,0.24)',
                }
              : undefined
          }
        >
          {/* Pixar-Style Storybook Banner with Measured Gradient Scrim */}
          <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-[#0d1f33]">
            <img
              src={storyArtworkUrl}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081726]/92 via-[#081726]/45 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end gap-3.5 text-white">
              <img
                src={GRANDPA_PORTRAIT_URL}
                alt={isAr ? 'جدو حسام الزاهد' : 'Grandpa Hussam Al-Zahid'}
                referrerPolicy="no-referrer"
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border-2 border-[var(--zahed-gold)] shadow-lg shrink-0"
              />
              <div className="space-y-1 min-w-0 flex-1">
                <div className="text-xs font-semibold text-[var(--zahed-gold)] flex flex-wrap items-center gap-2">
                  <span>{badge}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {formatDigits(activeTale.durationMin, isAr)} {ui.minSuffix}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-editorial text-lg sm:text-2xl font-bold leading-snug text-balance">
                    {title}
                  </h3>
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-lg bg-black/55 border border-[var(--zahed-gold)]/55 text-xs sm:text-sm font-bold text-[var(--zahed-gold)] tabular-nums shrink-0 whitespace-nowrap"
                    aria-live="polite"
                  >
                    {formatDigits(safeChapterIdx + 1, isAr)} /{' '}
                    {formatDigits(localizedChapters.length, isAr)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Reading Progress Hairline */}
          <div className="h-1.5 w-full bg-[var(--bg-surface)]">
            <div
              className="h-full bg-[var(--zahed-gold)] transition-all duration-300"
              style={{ width: `${viewMode === 'scroll' ? 100 : progressPct}%` }}
            />
          </div>

          <div className="p-4 sm:p-6 space-y-5">
            {/* Full-Tale Narration Bar & Quick Page Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[var(--border-hairline)]">
              {viewMode !== 'scroll' ? (
                <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 shrink-0">
                  <button
                    type="button"
                    disabled={safeChapterIdx <= 0}
                    onClick={() => goChapter(safeChapterIdx - 1, 'prev')}
                    aria-label={ui.prevChapter}
                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] disabled:opacity-35 cursor-pointer transition-colors"
                  >
                    <PrevIcon className="w-4 h-4" />
                  </button>
                  <span
                    className="px-2 text-xs font-bold text-[var(--text-primary)] tabular-nums whitespace-nowrap"
                    aria-live="polite"
                  >
                    {formatDigits(safeChapterIdx + 1, isAr)} /{' '}
                    {formatDigits(localizedChapters.length, isAr)}
                  </span>
                  <button
                    type="button"
                    disabled={safeChapterIdx >= localizedChapters.length - 1}
                    onClick={() => goChapter(safeChapterIdx + 1, 'next')}
                    aria-label={ui.nextChapter}
                    className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] disabled:opacity-35 cursor-pointer transition-colors"
                  >
                    <NextIcon className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <span className="text-xs font-bold text-[#2D5A27] dark:text-[var(--zahed-gold)]">
                  {braaemUi.motto}
                </span>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <SpeakArabicButton
                  id={`bedtime_full_${activeTale.id}_${locale}`}
                  textAr={`${activeTale.title.ar}. ${activeTale.chapters.map((c) => `${c.chapterTitleAr}. ${c.textAr}`).join(' ')}`}
                  segments={fullTaleSegments}
                  speechLang={locale}
                  voiceStyle="kids"
                />
                <BedtimeSleepTimerControl />
              </div>
            </div>

            {/* Grandpa / Parent Personal Voice Recorder + 1-Tap Video/PDF/Audio Export */}
            <StoryVoiceRecorderBar
              storyId={activeTale.id}
              storyTitle={title}
              onOpenExportHub={() => setShowTaleExportModal(true)}
            />

            {/* Soft Nature Soundscape Toggle (No Music, 100% Offline) */}
            <StoryAmbienceToggleBar />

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

            {viewMode === 'scroll' ? (
              /* Continuous Scroll Mode: All 5 Chapters in Clean Dialogue Cards */
              <div className="space-y-6">
                {localizedChapters.map((ch, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#2D5A27]/25 dark:border-emerald-500/20 bg-white dark:bg-[#0D1713] p-4 sm:p-5 space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
                      <h4 className="font-editorial text-base sm:text-xl font-bold text-[#2D5A27] dark:text-[var(--zahed-gold)]">
                        {formatDigits(idx + 1, isAr)}. {ch.heading}
                      </h4>
                      <SpeakArabicButton
                        id={`bedtime_ch_${activeTale.id}_${idx}_${locale}`}
                        textAr={`${activeTale.chapters[idx]?.chapterTitleAr || ''}. ${activeTale.chapters[idx]?.textAr || activeTale.title.ar}`}
                        segments={buildChapterSegments(idx)}
                        speechLang={locale}
                        voiceStyle="kids"
                        compact
                      />
                    </div>
                    {renderStyledChapterText(ch.text)}
                  </div>
                ))}
              </div>
            ) : (
              /* Single Page & 3D Book Flip Mode with Touch Swipe */
              <div
                className="space-y-4"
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
                <div className="rounded-xl border border-[#2D5A27]/25 dark:border-emerald-500/20 bg-white dark:bg-[#0D1713] p-4 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-editorial text-base sm:text-xl font-bold text-[#2D5A27] dark:text-[var(--zahed-gold)]">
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
                </div>

                {/* Clean Previous / Next Page Bar */}
                <div className="pt-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={safeChapterIdx <= 0}
                    onClick={() => goChapter(safeChapterIdx - 1, 'prev')}
                    className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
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
                    className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <span>{ui.nextChapter}</span>
                    <NextIcon className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Grandpa Hussam's Warm Question & Heart Spark */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 space-y-2">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <MoonStar className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <span>{ui.grandpaQuestionHeading}</span>
            </div>
            <p className="font-editorial text-base font-bold text-[var(--text-primary)] leading-relaxed">
              {grandpaQ}
            </p>
          </section>

          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2">
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
              <Heart className="w-4 h-4 shrink-0" />
              <span>{ui.heartSparkHeading}</span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-relaxed">
              {heartSpark}
            </p>
          </section>
        </div>

        {/* Grandpa's 3-Question Visual Memory Quiz (+3 Bonus Stars) */}
        <StoryMemoryQuizCard
          storyId={activeTale.id}
          storyTitle={title}
          moral={heartSpark}
          coverImage={storyArtworkUrl}
          onEarnStars={onEarnStars}
        />

        {/* Finish Tale, Hero Certificate, Studio Card & Next Tale in Series */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleMarkFinished(activeTale.id)}
            disabled={isFinished}
            className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors ${
              isFinished
                ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 cursor-default'
                : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 cursor-pointer shadow-sm'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{isFinished ? ui.finishedBadge : ui.markFinishedBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTaleCertModal(true)}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#C9A24B]/65 bg-[#C9A24B]/12 hover:bg-[#C9A24B]/20 text-xs sm:text-sm font-extrabold text-[#183C2B] dark:text-[#F5DFAA] inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Award className="w-4 h-4 text-[#C9A24B] shrink-0" />
            <span>{isAr ? 'شهادة البطل بصورة الطفل' : 'Hero Certificate (with Photo)'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr
                    ? 'عالم الحكايات — براعم الزاهد'
                    : 'World of Tales — Al-Zahid Buds',
                  mainText: isAr
                    ? `أحسنت يا ${childName}! أتممت قراءة واستماع حدوتة «${title}» وتعلّمت: ${heartSpark}`
                    : `Well done, ${childName}! Finished "${title}" — ${heartSpark}`,
                  source: braaemUi.motto,
                  isQuranText: false,
                },
                navigate
              )
            }
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
          >
            <Palette className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
            <span>{ui.certificateBtn}</span>
          </button>

          {nextEntry && (
            <button
              type="button"
              onClick={() => openEntryById(nextEntry.id, 0)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer ms-auto shadow-sm transition-colors"
            >
              <span>
                {braaemUi.nextStoryBtn}: {nextEntry.title[locale] || nextEntry.title.en}
              </span>
              <NextArrow className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>

        <BudsHeroCertificateModal
          open={showTaleCertModal}
          onClose={() => setShowTaleCertModal(false)}
          defaultChildName={childName}
          completedCount={finishedIds.length}
          totalStories={TOTAL_WORLD_TALES}
          latestStoryTitle={title}
        />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1: UNIFIED WORLD OF TALES CATALOG (ALL 36 GRANDPA HUSSAM STORIES)
  // =========================================================================
  const resumeEntry = resumeCp
    ? UNIFIED_WORLD_TALES.find((e) => e.id === resumeCp.taleId) || null
    : null;

  return (
    <div ref={topRef} className="space-y-6">
      {/* Sleek, Playful World of Tales Header (All 36 Illustrated Grandpa Hussam Stories) */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[#0d3532] text-white overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-4 relative h-[155px] sm:h-[190px] lg:h-auto lg:min-h-[185px] bg-[#0a2926]">
            <img
              src={BEDTIME_ILLUSTRATIONS.lantern_circle}
              alt={ui.heading}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d3532]/85 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0d3532]/35" />
          </div>

          <div className="lg:col-span-8 p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={GRANDPA_HEAD_ICON_URL}
                  alt={isAr ? 'جدو حسام الزاهد' : 'Grandpa Hussam Al-Zahid'}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-[var(--zahed-gold)]/75 bg-[#faf6ec] shadow-sm shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-editorial text-lg sm:text-xl font-bold leading-snug inline-flex items-center gap-2">
                    <span>{ui.heading}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-0.5">{ui.subtitle}</p>
                </div>
              </div>

              <div className="rounded-xl bg-white/10 px-3 py-1.5 text-center shrink-0">
                <div className="text-sm sm:text-base font-bold text-[var(--zahed-gold)] tabular-nums inline-flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>
                    {formatDigits(finishedIds.length, isAr)} /{' '}
                    {formatDigits(TOTAL_WORLD_TALES, isAr)}
                  </span>
                </div>
              </div>
            </div>

            {/* Auto-Resume Banner */}
            {resumeEntry && resumeCp && (
              <div className="rounded-xl border border-[var(--zahed-gold)]/55 bg-white/10 p-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] flex items-center justify-center shrink-0">
                    <RotateCcw className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                      {ui.resumeTitle}
                    </div>
                    <div className="font-editorial text-sm font-bold text-white truncate">
                      {resumeEntry.title[locale] || resumeEntry.title.ar}
                    </div>
                    <div className="text-[11px] text-white/80 tabular-nums">
                      {formatDigits(resumeCp.chapterIndex + 1, isAr)} /{' '}
                      {formatDigits(resumeEntry.pagesCount, isAr)}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openEntryById(resumeEntry.id, resumeCp.chapterIndex)}
                  className="min-h-[38px] px-4 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95 shrink-0 whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{ui.resumeBtn}</span>
                </button>
              </div>
            )}

            {/* Category Filter & Search */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
                {(
                  [
                    ['all', ui.catAll],
                    ['treehouse', ui.catTreehouse],
                    ['nature', ui.catNature],
                    ['radio_drama', ui.catRadioDrama],
                    ['heritage_illustrated', ui.catHeritage],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCategory(key)}
                    className={`min-h-[38px] min-w-0 px-2.5 py-1.5 rounded-xl text-xs font-bold text-center leading-tight transition-colors cursor-pointer ${
                      key === 'all' ? 'col-span-2 sm:col-span-1' : ''
                    } ${
                      category === key
                        ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] shadow-sm'
                        : 'bg-white/12 text-white/90 hover:bg-white/20'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-white/65 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={ui.searchPlaceholder}
                  className="w-full min-h-[38px] ps-9 pe-3 rounded-xl bg-white/12 border border-white/15 text-xs sm:text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-[var(--zahed-gold)]"
                />
              </div>

              {/* 1-Tap Kids Stories Offline Pack Strip */}
              {offlinePack?.supported && (
                <div className="rounded-xl border border-white/15 bg-white/8 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0 flex-1 space-y-1">
                    {offlinePack.isComplete && !downloadingPack ? (
                      <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#f4d78b]">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {isAr
                            ? `كل الحواديت والرسومات جاهزة أوفلاين بدون نت (${formatStorageSize(offlinePack.bytes, true)})`
                            : `All stories & illustrations saved offline (${formatStorageSize(offlinePack.bytes, false)})`}
                        </span>
                      </div>
                    ) : downloadingPack && packProgress ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-white/90 tabular-nums">
                          <span>
                            {isAr ? 'جارٍ تجهيز حزمة حواديت الأطفال أوفلاين...' : 'Saving Kids Stories offline...'}
                          </span>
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
                    ) : (
                      <div className="text-[11px] sm:text-xs text-white/85 font-medium">
                        {isAr
                          ? 'حزمة حواديت الأطفال أوفلاين: احفظ كل الرسومات بضغطة واحدة (~٢.٧ م.ب) للعمل بدون إنترنت.'
                          : 'Kids Offline Pack: Save all story artwork in one tap (~2.7 MB) for offline reading.'}
                      </div>
                    )}
                  </div>

                  {downloadingPack ? (
                    <button
                      type="button"
                      onClick={handleCancelKidsPack}
                      className="min-h-[32px] px-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>{isAr ? 'إيقاف' : 'Cancel'}</span>
                    </button>
                  ) : !offlinePack.isComplete ? (
                    <button
                      type="button"
                      onClick={() => void handleDownloadKidsPack()}
                      className="min-h-[32px] px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 text-[11px] font-extrabold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-opacity"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تحميل للحفظ أوفلاين' : 'Save Offline'}</span>
                    </button>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Unified Illustrated Picture-Book Grid (Stories #1 to #36) */}
      {pageItems.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {ui.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pageItems.map((entry, idx) => {
            const isFinished = finishedIds.includes(entry.id);
            const title = entry.title[locale] || entry.title.en;
            const teaser = isAr
              ? entry.teaserAr
              : locale === 'en'
                ? entry.teaserEn
                : translatedCatalog[idx * 2] || entry.teaserEn;
            const valueBadge = isAr
              ? entry.valueBadgeAr
              : locale === 'en'
                ? entry.valueBadgeEn
                : translatedCatalog[idx * 2 + 1] || entry.valueBadgeEn;

            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => openEntryById(entry.id, 0)}
                className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] overflow-hidden text-start transition-colors flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Rich Illustrated Storybook Cover */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d1f33]">
                    <img
                      src={entry.coverImage}
                      alt={title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[11px] font-bold text-white">
                      <span className="tabular-nums">
                        {formatDigits(entry.pagesCount, isAr)} {ui.chaptersCountSuffix}
                      </span>
                      {isFinished ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <span className="inline-flex items-center gap-1 tabular-nums text-white/90">
                          <Clock className="w-3 h-3" />
                          <span>
                            {formatDigits(entry.durationMin, isAr)} {ui.minSuffix}
                          </span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Clean Unboxed Metadata & Title */}
                  <div className="p-4 space-y-2">
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                      #{formatDigits(entry.order, isAr)} · {valueBadge}
                    </div>

                    <h4 className="font-editorial text-base font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)]">
                      {title}
                    </h4>

                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                      {teaser}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{ui.openTaleBtn}</span>
                  </span>
                  <NextIcon className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
          >
            <PrevIcon className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold text-[var(--text-secondary)] px-2 tabular-nums">
            {formatDigits(safePage, isAr)} / {formatDigits(totalPages, isAr)}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
          >
            <NextIcon className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
