import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  BookOpenText,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Moon,
  Palette,
  Play,
  RotateCcw,
  ScrollText,
  Share2,
  Star,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  BRAAEM_CHARACTERS,
  BRAAEM_GRANDPA_STORIES,
  BRAAEM_STORY_UI_9,
  type BraaemDialogueLine,
  type BraaemStoryBook,
} from '../../data/braaemAlZahidStories';
import { BEDTIME_TALES, GRANDPA_HEAD_ICON_URL } from '../../data/budsBedtimeTalesData';
import {
  HANDSFREE_PAGE_CONTROL_EVENT,
  type HandsFreePageControlDetail,
} from '../../lib/accessibleVoiceMode';
import { formatDigits } from '../../lib/arabicDigits';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  speakStructuredSegments,
  subscribeOfflineSpeech,
  type SpeechSegment,
} from '../../lib/offlineSpeechService';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import {
  isWarmBedtimeModeActive,
  loadBedtimeLightingPref,
  saveBedtimeLightingPref,
  subscribeBedtimeLighting,
  type BedtimeLightingPref,
} from '../../lib/budsBedtimeModeService';
import { buildCleanPath, getPublicSiteOrigin } from '../../lib/cleanRoutes';
import type { ExportableStoryPayload } from '../../lib/storyMediaExporter';
import { BedtimeSleepTimerControl } from './BedtimeSleepTimerControl';
import { BudsHeroCertificateModal } from './BudsHeroCertificateModal';
import { LittleTravelerJourneyMap } from './LittleTravelerJourneyMap';
import { StoryAmbienceToggleBar } from './StoryAmbienceToggleBar';
import { StoryMemoryQuizCard } from './StoryMemoryQuizCard';
import { StoryShareExportModal } from './StoryShareExportModal';
import { StoryVoiceRecorderBar } from './StoryVoiceRecorderBar';
import { StoryVoiceSelectControl } from './StoryVoiceSelectControl';
import { useBudsChildProfiles } from '../../lib/budsProfileService';

const DONE_KEY = 'zahed_braaem_grandpa_done_v1';
const RESUME_KEY = 'zahed_braaem_grandpa_resume_v1';
const MODE_KEY = 'zahed_braaem_grandpa_viewmode_v2';

type ReaderViewMode = 'single' | 'book3d' | 'scroll';

interface ResumeCheckpoint {
  storyId: BraaemStoryBook['id'];
  pageIdx: number;
}

function loadDoneIds(): string[] {
  try {
    const raw = localStorage.getItem(DONE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadResume(): ResumeCheckpoint | null {
  try {
    const raw = localStorage.getItem(RESUME_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ResumeCheckpoint>;
    if (!parsed.storyId) return null;
    const st = BRAAEM_GRANDPA_STORIES.find((s) => s.id === parsed.storyId);
    if (!st) return null;
    return {
      storyId: st.id,
      pageIdx: Math.max(0, Math.min(Number(parsed.pageIdx || 0), st.pages.length - 1)),
    };
  } catch {
    return null;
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

export interface GrandpaStoriesPanelProps {
  initialStoryId?: string | null;
  initialPageIdx?: number;
  onEarnStars?: (delta: number) => void;
  onBackToWorld?: () => void;
  onNavigateStoryId?: (nextStoryId: string) => void;
  onMarkStoryCompleted?: (storyId: string) => void;
  totalSeriesCount?: number;
}

export const GrandpaStoriesPanel: React.FC<GrandpaStoriesPanelProps> = ({
  initialStoryId,
  initialPageIdx = 0,
  onEarnStars,
  onBackToWorld,
  onNavigateStoryId,
  onMarkStoryCompleted,
  totalSeriesCount,
}) => {
  const { lang, locale, theme } = useApp();
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';
  const ui = BRAAEM_STORY_UI_9[locale] || BRAAEM_STORY_UI_9.en;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;

  const topRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const [selectedId, setSelectedId] = useState<BraaemStoryBook['id'] | null>(() => {
    if (!initialStoryId) return null;
    const clean = initialStoryId.replace(/^(grandpa-stories|bedtime):/, '');
    const found = BRAAEM_GRANDPA_STORIES.find((s) => s.id === clean);
    return found ? found.id : null;
  });
  const [pageIdx, setPageIdx] = useState(initialPageIdx);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [viewMode, setViewMode] = useState<ReaderViewMode>(() => loadViewMode());
  const [textZoom, setTextZoom] = useState<number>(1);
  const [doneIds, setDoneIds] = useState<string[]>(() => loadDoneIds());
  const [resumeCp, setResumeCp] = useState<ResumeCheckpoint | null>(() => loadResume());
  const [showExportModal, setShowExportModal] = useState(false);
  const [certModalMode, setCertModalMode] = useState<'quick' | 'designer' | null>(null);
  const [bedtimePref, setBedtimePref] = useState<BedtimeLightingPref>(() =>
    loadBedtimeLightingPref()
  );
  const warmNightMode = isWarmBedtimeModeActive(bedtimePref);

  useEffect(() => {
    return subscribeBedtimeLighting(setBedtimePref);
  }, []);

  const handleToggleWarmBedtime = () => {
    const next: BedtimeLightingPref = warmNightMode ? 'off' : 'on';
    setBedtimePref(next);
    saveBedtimeLightingPref(next);
  };

  useEffect(() => {
    if (!initialStoryId) return;
    const clean = initialStoryId.replace(/^(grandpa-stories|bedtime):/, '');
    const found = BRAAEM_GRANDPA_STORIES.find((s) => s.id === clean);
    if (found) {
      setSelectedId(found.id);
      setPageIdx(Math.max(0, Math.min(initialPageIdx, found.pages.length - 1)));
    }
  }, [initialStoryId, initialPageIdx]);

  useEffect(() => {
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(doneIds));
    } catch {
      // ignore
    }
  }, [doneIds]);

  useEffect(() => {
    try {
      localStorage.setItem(MODE_KEY, viewMode);
    } catch {
      // ignore
    }
  }, [viewMode]);

  const activeStory = useMemo(
    () => (selectedId ? BRAAEM_GRANDPA_STORIES.find((s) => s.id === selectedId) || null : null),
    [selectedId]
  );

  useEffect(() => {
    if (!activeStory) return;
    const safeIdx = Math.max(0, Math.min(pageIdx, activeStory.pages.length - 1));
    const cp: ResumeCheckpoint = { storyId: activeStory.id, pageIdx: safeIdx };
    setResumeCp(cp);
    try {
      localStorage.setItem(RESUME_KEY, JSON.stringify(cp));
    } catch {
      // ignore
    }
  }, [activeStory, pageIdx]);

  const goPage = (nextIndex: number, dir: 'next' | 'prev') => {
    if (!activeStory) return;
    const clamped = Math.max(0, Math.min(activeStory.pages.length - 1, nextIndex));
    if (clamped === pageIdx) return;
    setFlipDirection(dir);
    setPageIdx(clamped);
    window.setTimeout(() => setFlipDirection(null), 320);
  };

  // Keyboard arrow navigation when reading in Single or 3D Book Flip mode
  useEffect(() => {
    if (!activeStory || viewMode === 'scroll') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') {
        if (isAr) goPage(pageIdx + 1, 'next');
        else goPage(pageIdx - 1, 'prev');
      } else if (e.key === 'ArrowRight') {
        if (isAr) goPage(pageIdx - 1, 'prev');
        else goPage(pageIdx + 1, 'next');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeStory, viewMode, pageIdx, isAr]);

  // Synchronized auto-page-turn during full-story narration
  useEffect(() => {
    if (!activeStory) return;
    const expectedScopedId = `braaem_full_${activeStory.id}_${locale}::${locale}`;
    const maxIdx = Math.max(0, activeStory.pages.length - 1);
    return subscribeOfflineSpeech((snap) => {
      if (
        snap.speakingId === expectedScopedId &&
        typeof snap.activePageIndex === 'number' &&
        snap.activePageIndex >= 0
      ) {
        const clamped = Math.min(snap.activePageIndex, maxIdx);
        setPageIdx((prev) => (prev === clamped ? prev : clamped));
      }
    });
  }, [activeStory, locale]);

  // Live translation batch for non-ar/en locales (fr/es/de/nl/tr/id/it)
  const readerBatch = useMemo(() => {
    if (!activeStory || locale === 'ar' || locale === 'en') return [];
    const arr: string[] = [
      activeStory.subtitleEn,
      activeStory.moralEn,
      activeStory.verseEn,
      activeStory.nextTeaserLabelEn,
    ];
    for (const pg of activeStory.pages) {
      for (const ln of pg.lines) {
        arr.push(ln.prefixEn ? `${ln.prefixEn} ${ln.textEn}` : ln.textEn);
      }
      if (pg.kind === 'activity') {
        arr.push(pg.activityHeadingEn || '');
        for (const p of pg.activityPromptsEn || []) arr.push(p);
        arr.push(pg.drawingMissionEn || '', pg.closingNoteEn || '');
      }
    }
    return arr;
  }, [activeStory, locale]);

  const translatedReader = useLiveTranslatedBatch(
    readerBatch,
    locale,
    !activeStory || locale === 'ar' || locale === 'en'
  );

  const catalogBatch = useMemo(() => {
    if (activeStory || locale === 'ar' || locale === 'en') return [];
    return BRAAEM_GRANDPA_STORIES.flatMap((s) => [s.subtitleEn, s.moralEn]);
  }, [activeStory, locale]);

  const translatedCatalog = useLiveTranslatedBatch(
    catalogBatch,
    locale,
    Boolean(activeStory) || locale === 'ar' || locale === 'en'
  );

  // Build localized pages array for the open story
  const localizedStory = useMemo(() => {
    if (!activeStory) return null;
    let cursor = 4;
    const pages = activeStory.pages.map((pg) => {
      const lines = pg.lines.map((ln) => {
        const idx = cursor;
        cursor += 1;
        if (isAr) {
          return {
            ...ln,
            displayPrefix: ln.prefixAr || '',
            displayText: ln.textAr,
          };
        }
        if (locale === 'en') {
          return {
            ...ln,
            displayPrefix: ln.prefixEn || '',
            displayText: ln.textEn,
          };
        }
        const translatedFull = translatedReader[idx] || (ln.prefixEn ? `${ln.prefixEn} ${ln.textEn}` : ln.textEn);
        return {
          ...ln,
          displayPrefix: '',
          displayText: translatedFull,
        };
      });

      if (pg.kind === 'activity') {
        const headingIdx = cursor;
        cursor += 1;
        const promptIndices: number[] = [];
        for (let i = 0; i < (pg.activityPromptsEn?.length || 0); i++) {
          promptIndices.push(cursor);
          cursor += 1;
        }
        const drawingIdx = cursor;
        cursor += 1;
        const closingIdx = cursor;
        cursor += 1;

        return {
          ...pg,
          locLines: lines,
          locHeading: isAr
            ? pg.activityHeadingAr || ''
            : locale === 'en'
              ? pg.activityHeadingEn || ''
              : translatedReader[headingIdx] || pg.activityHeadingEn || '',
          locPrompts: (isAr ? pg.activityPromptsAr || [] : pg.activityPromptsEn || []).map((p, i) =>
            isAr || locale === 'en' ? p : translatedReader[promptIndices[i]] || p
          ),
          locDrawing: isAr
            ? pg.drawingMissionAr || ''
            : locale === 'en'
              ? pg.drawingMissionEn || ''
              : translatedReader[drawingIdx] || pg.drawingMissionEn || '',
          locClosing: isAr
            ? pg.closingNoteAr || ''
            : locale === 'en'
              ? pg.closingNoteEn || ''
              : translatedReader[closingIdx] || pg.closingNoteEn || '',
        };
      }

      return {
        ...pg,
        locLines: lines,
        locHeading: '',
        locPrompts: [] as string[],
        locDrawing: '',
        locClosing: '',
      };
    });

    return {
      title: activeStory.title[locale] || activeStory.title.en,
      subtitle: isAr
        ? activeStory.subtitleAr
        : locale === 'en'
          ? activeStory.subtitleEn
          : translatedReader[0] || activeStory.subtitleEn,
      moral: isAr
        ? activeStory.moralAr
        : locale === 'en'
          ? activeStory.moralEn
          : translatedReader[1] || activeStory.moralEn,
      verseTranslation:
        locale === 'en' ? activeStory.verseEn : translatedReader[2] || activeStory.verseEn,
      nextTeaserLabel: isAr
        ? activeStory.nextTeaserLabelAr
        : locale === 'en'
          ? activeStory.nextTeaserLabelEn
          : translatedReader[3] || activeStory.nextTeaserLabelEn,
      pages,
    };
  }, [activeStory, isAr, locale, translatedReader]);

  const buildPageSpokenText = (
    pg: NonNullable<typeof localizedStory>['pages'][number]
  ): string => {
    if (pg.kind === 'activity') {
      return [pg.locHeading, ...pg.locPrompts, pg.locDrawing, pg.locClosing]
        .filter(Boolean)
        .join('. ');
    }
    return pg.locLines
      .map((l) => (l.displayPrefix ? `${l.displayPrefix} ${l.displayText}` : l.displayText))
      .join('. ');
  };

  // Zero-waste mobile data: audio is fetched on-demand only when user taps Listen,
  // and permanently cached in Cache Storage (zahed-tts-audio-v1) for 0-byte offline replay.

  // Hands-Free Voice Control Listener ("اقلب الصفحة" / "الصفحة اللي قبلها" / "اقرأ الصفحة")
  useEffect(() => {
    if (!activeStory || !localizedStory) return;
    const onHandsFree = (e: Event) => {
      const detail = (e as CustomEvent<HandsFreePageControlDetail>).detail;
      if (!detail) return;
      if (detail.action === 'next_page') {
        setPageIdx((prev) => Math.min(activeStory.pages.length - 1, prev + 1));
      } else if (detail.action === 'prev_page') {
        setPageIdx((prev) => Math.max(0, prev - 1));
      } else if (detail.action === 'read_current') {
        const pg = localizedStory.pages[Math.min(pageIdx, localizedStory.pages.length - 1)];
        if (pg) {
          const spoken = buildPageSpokenText(pg);
          if (spoken) {
            speakStructuredSegments(
              `braaem_hf_${activeStory.id}_${pageIdx}_${locale}`,
              [{ kind: 'tts', text: spoken, lang: locale, style: 'kids', pageIndex: pageIdx }],
              { startFromBeginning: true }
            );
          }
        }
      }
    };
    window.addEventListener(HANDSFREE_PAGE_CONTROL_EVENT, onHandsFree);
    return () => window.removeEventListener(HANDSFREE_PAGE_CONTROL_EVENT, onHandsFree);
  }, [activeStory, localizedStory, pageIdx, locale]);

  const openStory = (story: BraaemStoryBook, startPage = 0) => {
    setSelectedId(story.id);
    setPageIdx(Math.max(0, Math.min(startPage, story.pages.length - 1)));
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleCompleteStory = (storyId: string) => {
    if (doneIds.includes(storyId)) return;
    setDoneIds((prev) => [...prev, storyId]);
    onMarkStoryCompleted?.(storyId);
    onEarnStars?.(3);
    if (loadWorshipPrefs().soundEnabled) {
      playCompletionChime();
    }
  };

  const resolveNextTarget = (nextId?: string) => {
    if (!nextId) return null;
    const braaemMatch = BRAAEM_GRANDPA_STORIES.find((s) => s.id === nextId);
    if (braaemMatch) {
      return {
        id: braaemMatch.id,
        title: braaemMatch.title[locale] || braaemMatch.title.en,
        braaemBook: braaemMatch,
      };
    }
    const bedtimeMatch = BEDTIME_TALES.find((t) => t.id === nextId);
    if (bedtimeMatch) {
      return {
        id: bedtimeMatch.id,
        title: bedtimeMatch.title[locale] || bedtimeMatch.title.en,
        braaemBook: null,
      };
    }
    return null;
  };

  const handleOpenNextStory = (nextId: string) => {
    if (onNavigateStoryId) {
      onNavigateStoryId(nextId);
      return;
    }
    const braaemMatch = BRAAEM_GRANDPA_STORIES.find((s) => s.id === nextId);
    if (braaemMatch) {
      openStory(braaemMatch, 0);
    }
  };

  const { activeChild } = useBudsChildProfiles();
  const childName = activeChild?.name || (isAr ? 'بطل الزاهد' : 'Al-Zahid Hero');

  const renderDialogueLine = (
    line: BraaemDialogueLine & { displayPrefix: string; displayText: string },
    idx: number
  ) => {
    const charMeta = BRAAEM_CHARACTERS[line.speaker] || BRAAEM_CHARACTERS.narrator;
    const speakerColor = warmNightMode || isDark ? charMeta.colorDark : charMeta.colorLight;

    const basePx = Math.round(18 * textZoom);

    return (
      <p
        key={idx}
        style={{ fontSize: `${basePx}px` }}
        className={`leading-[1.95] ${
          line.isTeaser
            ? warmNightMode
              ? 'rounded-xl px-3.5 py-2 bg-[#C9A24B]/12 border border-[#C9A24B]/35'
              : 'rounded-xl px-3.5 py-2 bg-[#2D5A27]/8 dark:bg-emerald-400/10 border border-[#2D5A27]/25 dark:border-emerald-400/25'
            : ''
        }`}
      >
        {line.displayPrefix && (
          <span className="font-extrabold me-1.5" style={{ color: speakerColor }}>
            {line.displayPrefix}
          </span>
        )}
        <span
          className={
            warmNightMode
              ? 'text-[#F3E5C8] font-semibold'
              : 'text-[var(--text-primary)] font-semibold'
          }
        >
          {line.displayText}
        </span>
      </p>
    );
  };

  const renderPageCard = (
    pg: NonNullable<typeof localizedStory>['pages'][number],
    idx: number,
    story: BraaemStoryBook,
    isScrollMode = false
  ) => {
    const pageSpoken = buildPageSpokenText(pg);
    const pageSegments: SpeechSegment[] = [
      { kind: 'tts', text: pageSpoken, lang: locale, style: 'kids', pageIndex: idx },
    ];
    const nextTarget = resolveNextTarget(story.nextStoryId);
    const normalLines = pg.locLines.filter((l) => !l.isTeaser);
    const teaserLines = pg.locLines.filter((l) => l.isTeaser);

    return (
      <article
        key={pg.pageNumber}
        className={`rounded-2xl overflow-hidden border-2 shadow-sm transition-all duration-300 ${
          warmNightMode
            ? 'border-[#C9A24B]/50 bg-[#231B13] text-[#F3E5C8]'
            : 'border-[#2D5A27]/35 dark:border-[var(--accent-gold-line)] bg-[#FFFDF5] dark:bg-[#111E19]'
        } ${
          !isScrollMode && viewMode === 'book3d'
            ? flipDirection === 'next'
              ? 'scale-[0.985] -rotate-[0.6deg]'
              : flipDirection === 'prev'
                ? 'scale-[0.985] rotate-[0.6deg]'
                : 'scale-100 rotate-0'
            : ''
        }`}
        style={
          !isScrollMode && viewMode === 'book3d'
            ? {
                boxShadow:
                  warmNightMode || isDark
                    ? 'inset 10px 0 24px -14px rgba(0,0,0,0.85), 0 12px 28px -12px rgba(0,0,0,0.55)'
                    : 'inset 12px 0 22px -14px rgba(45,90,39,0.22), 0 14px 28px -14px rgba(32,52,28,0.24)',
              }
            : undefined
        }
      >
        {/* Top Forest-Green / Warm-Sepia Storybook Header Band */}
        <div
          className={`px-4 py-2 flex items-center justify-between gap-2 text-xs font-bold transition-colors ${
            warmNightMode
              ? 'bg-[#362819] text-[#F5DFAA]'
              : 'bg-[#2D5A27] text-[#FFFDF5]'
          }`}
        >
          <span>{isAr ? 'براعم الزاهد' : 'Al-Zahid Buds'}</span>
          <div className="flex items-center gap-2">
            <span className="tabular-nums opacity-95">
              {ui.pageLabel} {formatDigits(pg.pageNumber, isAr)} /{' '}
              {formatDigits(story.pages.length, isAr)}
            </span>
            <SpeakArabicButton
              id={`braaem_pg_${story.id}_${idx}_${locale}`}
              textAr={pageSpoken}
              segments={pageSegments}
              speechLang={locale}
              voiceStyle="kids"
              compact
            />
          </div>
        </div>

        {/* Full-Bleed Crisp Pixar Storybook Scene */}
        <div className="p-3 sm:p-4 pb-0">
          <div className="relative aspect-[960/448] w-full rounded-xl overflow-hidden border border-[#C9A24B]/55 bg-[#12261E] shadow-xs">
            <img
              src={pg.image}
              alt={`${localizedStory?.title || story.title.ar} — ${pg.pageNumber}`}
              loading={idx <= 1 ? 'eager' : 'lazy'}
              className={`w-full h-full object-cover block transition-all duration-300 ${
                warmNightMode ? 'brightness-[0.86] sepia-[0.14]' : ''
              }`}
            />
          </div>
        </div>

        {/* Framed Dialogue / Activity Card */}
        <div className="p-3 sm:p-4">
          <div
            className={`rounded-xl border p-4 sm:p-6 space-y-3.5 transition-colors ${
              warmNightMode
                ? 'border-[#C9A24B]/30 bg-[#1B140E] text-[#F3E5C8]'
                : 'border-[#2D5A27]/35 dark:border-emerald-500/25 bg-white dark:bg-[#0D1713]'
            }`}
          >
            {pg.kind === 'story' ? (
              <>
                <div className="space-y-3">
                  {normalLines.map((line, lIdx) => renderDialogueLine(line, lIdx))}
                </div>

                {teaserLines.length > 0 && (
                  <div className="pt-3 mt-3 border-t border-dashed border-[#C9A24B]/60 space-y-2.5">
                    <div
                      className={`text-xs font-extrabold ${
                        warmNightMode
                          ? 'text-[#E8C87A]'
                          : 'text-[#2D5A27] dark:text-[var(--zahed-gold)]'
                      }`}
                    >
                      {isAr ? 'وقبل ما نختم الحكاية...' : 'And right before we wrap up...'}
                    </div>
                    {teaserLines.map((line, lIdx) =>
                      renderDialogueLine(line, normalLines.length + lIdx)
                    )}
                    {nextTarget && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => handleOpenNextStory(nextTarget.id)}
                          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
                        >
                          <BookOpen className="w-4 h-4 shrink-0" />
                          <span>
                            {ui.nextStoryBtn}: {nextTarget.title}
                          </span>
                          <NextArrow className="w-4 h-4 shrink-0" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              /* Friendly Finale Bridge inside Page-by-Page Mode (Replaces passive checkboxes!) */
              <div className="space-y-3 text-center py-2">
                <h3 className="font-editorial text-xl sm:text-2xl font-extrabold text-[#2D5A27] dark:text-[var(--zahed-gold)]">
                  {pg.locHeading || (isAr ? 'أحسنت يا بطل! وصلت لنهاية الحدوتة' : 'Well done! You finished the story!')}
                </h3>
                <p className="text-sm sm:text-base font-bold text-[var(--text-secondary)] leading-relaxed">
                  {isAr
                    ? 'انزل لتحت مباشرة عشان تلعب تحدي الأسئلة وتكسب النجوم وتسمع الآية الكريمة وتطبع شهادة البطل!'
                    : 'Scroll down right below to play the fun visual quiz, earn stars, listen to the Quranic verse, and create your Hero Certificate!'}
                </p>
                {pg.locClosing && (
                  <p className="font-editorial text-sm sm:text-base font-bold text-[#2D5A27] dark:text-[var(--zahed-gold)]">
                    {pg.locClosing}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Forest-Green / Warm-Sepia Motto Footer Band */}
        <div
          className={`px-4 py-2 border-t text-center text-xs font-extrabold transition-colors ${
            warmNightMode
              ? 'bg-[#2C2115] border-[#C9A24B]/30 text-[#E8C87A]'
              : 'bg-[#2D5A27]/10 dark:bg-emerald-950/50 border-[#2D5A27]/20 text-[#2D5A27] dark:text-emerald-300'
          }`}
        >
          {ui.motto}
        </div>
      </article>
    );
  };

  // =========================================================================
  // LEVEL 2: INTERACTIVE STORYBOOK READER (3 VIEW MODES + AUTO-TURN AUDIO)
  // =========================================================================
  if (activeStory && localizedStory) {
    const safeIdx = Math.max(0, Math.min(pageIdx, localizedStory.pages.length - 1));
    const currentPage = localizedStory.pages[safeIdx];
    const isDone = doneIds.includes(activeStory.id);
    const nextTarget = resolveNextTarget(activeStory.nextStoryId);
    const displaySeriesTotal = totalSeriesCount || BRAAEM_GRANDPA_STORIES.length;

    // Build synchronized full-story audio segments (auto-turns pages + Sheikh Jibril Quran verse!)
    const fullStorySegments: SpeechSegment[] = [
      {
        kind: 'tts',
        text: `${localizedStory.title}. ${isAr ? activeStory.seriesAr : activeStory.seriesEn}.`,
        lang: locale,
        style: 'kids',
        pageIndex: 0,
      },
      ...localizedStory.pages.map((pg, idx): SpeechSegment => ({
        kind: 'tts',
        text: buildPageSpokenText(pg),
        lang: locale,
        style: 'kids',
        pageIndex: idx,
      })),
      {
        kind: 'quran',
        ref: { surah: activeStory.surah, fromAyah: activeStory.ayah },
        pageIndex: localizedStory.pages.length - 1,
      },
    ];

    const fullTextAr = activeStory.pages
      .map((pg) =>
        pg.kind === 'story'
          ? pg.lines.map((l) => `${l.prefixAr || ''} ${l.textAr}`).join('. ')
          : `${pg.activityHeadingAr || ''}. ${(pg.activityPromptsAr || []).join('. ')}`
      )
      .join(' ');

    const storyContentPages = localizedStory.pages.filter((p) => p.kind === 'story');

    return (
      <div ref={topRef} className="space-y-4 animate-fadeIn">
        {/* MOBILE-SAFE CLEAN STORY HEADER: Row 1 (Back + Listen + Garden Sound) -> Row 2 (Full-Width Title) -> Row 3 (Utilities) */}
        <div className="rounded-2xl border border-[#2D5A27]/30 dark:border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] px-3.5 py-3 space-y-3 shadow-xs">
          {/* Row 1: Navigation + Audio Controls — never squeezes title on mobile */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                if (onBackToWorld) onBackToWorld();
                else setSelectedId(null);
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <PrevIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'الفهرس' : 'Index'}</span>
            </button>

            <div className="flex items-center gap-1.5 shrink-0">
              <SpeakArabicButton
                id={`braaem_full_${activeStory.id}_${locale}`}
                textAr={fullTextAr}
                segments={fullStorySegments}
                speechLang={locale}
                voiceStyle="kids"
                compact
              />
              <StoryAmbienceToggleBar compact />
            </div>
          </div>

          {/* Row 2: Full-Width Story Title — always crisp, legible, zero vertical squeezing */}
          <h2 className="font-editorial text-lg sm:text-xl font-extrabold text-[var(--text-primary)] leading-snug">
            {localizedStory.title}
          </h2>

          {/* Row 3: Compact Single-Line Reading Utility Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-hairline)]">
            <div className="flex flex-wrap items-center gap-1.5">
              {/* Reading Mode Toggle */}
              <div className="inline-flex items-center gap-0.5 p-0.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                {(
                  [
                    { id: 'scroll', label: isAr ? 'متواصلة' : ui.modeScroll, icon: ScrollText },
                    { id: 'single', label: isAr ? 'صفحة' : ui.modeSingle, icon: BookOpen },
                    { id: 'book3d', label: isAr ? 'كتاب' : ui.modeBook3d, icon: Layers },
                  ] as const
                ).map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewMode(id)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      viewMode === id
                        ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {/* Zoom Out / Zoom In for Comfortable Reading */}
              <div className="inline-flex items-center gap-0.5 p-0.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shrink-0">
                <button
                  type="button"
                  onClick={() => setTextZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
                  aria-label={isAr ? 'تصغير الخط' : 'Zoom out'}
                  className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="px-1.5 text-[11px] font-extrabold text-[var(--text-secondary)] tabular-nums whitespace-nowrap">
                  {formatDigits(Math.round(textZoom * 100), isAr)}%
                </span>
                <button
                  type="button"
                  onClick={() => setTextZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))}
                  aria-label={isAr ? 'تكبير الخط' : 'Zoom in'}
                  className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <StoryVoiceSelectControl />
              <BedtimeSleepTimerControl />
              <button
                type="button"
                onClick={handleToggleWarmBedtime}
                aria-pressed={warmNightMode}
                title={isAr ? 'إضاءة دافئة قبل النوم' : 'Warm bedtime lighting'}
                className={`min-h-[32px] px-2.5 py-1 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  warmNightMode
                    ? 'border-[#C9A24B] bg-[#362819] text-[#F5DFAA]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                {warmNightMode ? (
                  <Moon className="w-3.5 h-3.5 text-[#E8C87A] shrink-0" />
                ) : (
                  <Sun className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="hidden sm:inline">{isAr ? 'إضاءة النوم' : 'Warm'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowExportModal(true)}
                className="min-h-[32px] px-3 py-1 rounded-xl bg-[var(--zahed-gold)] hover:opacity-95 text-[var(--zahed-midnight)] text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'مشاركة / فيديو' : 'Share / Video'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Optional Grandpa / Parent Personal Voice Recording Studio (100% Offline) */}
        <StoryVoiceRecorderBar
          storyId={activeStory.id}
          storyTitle={localizedStory.title}
          onOpenExportHub={() => setShowExportModal(true)}
        />

        {/* Universal Story Share & Export Hub (Video + PDF + Audio + Social) */}
        <StoryShareExportModal
          open={showExportModal}
          onClose={() => setShowExportModal(false)}
          payload={
            {
              id: activeStory.id,
              title: localizedStory.title,
              subtitle: localizedStory.subtitle,
              seriesLabel: isAr ? activeStory.seriesAr : activeStory.seriesEn,
              motto: ui.motto,
              moral: localizedStory.moral,
              coverImage: activeStory.coverImage,
              shareUrl: `${getPublicSiteOrigin()}${buildCleanPath({
                view: 'encyclopedia',
                slug: 'buds',
                branchId: `bedtime:${activeStory.id}`,
              })}`,
              verseAr: activeStory.verseAr,
              verseRef: `${isAr ? activeStory.surahNameAr : activeStory.surahNameEn} (${formatDigits(activeStory.ayah, isAr)})`,
              isAr,
              slides: localizedStory.pages.map((pg) => ({
                pageNumber: pg.pageNumber,
                imageUrl: pg.image,
                heading: pg.kind === 'activity' ? pg.locHeading : undefined,
                lines:
                  pg.kind === 'activity'
                    ? [
                        ...pg.locPrompts.map((pr) => ({ text: `• ${pr}` })),
                        ...(pg.locDrawing ? [{ prefix: `${ui.drawingMissionLabel}:`, text: pg.locDrawing }] : []),
                      ]
                    : pg.locLines.map((ln) => ({
                        prefix: ln.displayPrefix || undefined,
                        prefixColor: (BRAAEM_CHARACTERS[ln.speaker] || BRAAEM_CHARACTERS.narrator).colorLight,
                        text: ln.displayText,
                      })),
              })),
            } satisfies ExportableStoryPayload
          }
        />

        {/* Storybook Content Stage: Seamless Continuous Flowing Storybook (Default) OR Page-by-Page */}
        {viewMode === 'scroll' ? (
          <article
            className={`rounded-3xl border-2 overflow-hidden shadow-sm transition-colors ${
              warmNightMode
                ? 'border-[#C9A24B]/50 bg-[#211911] text-[#F3E5C8]'
                : 'border-[#2D5A27]/30 dark:border-[var(--accent-gold-line)] bg-[#FFFDF5] dark:bg-[#101D18]'
            }`}
          >
            {/* Opening Storybook Cover Ribbon */}
            <div
              className={`px-5 py-3 text-center text-xs font-extrabold tracking-wide ${
                warmNightMode
                  ? 'bg-[#342617] text-[#F5DFAA]'
                  : 'bg-[#1D4428] text-[#FAF3DC]'
              }`}
            >
              {isAr ? activeStory.seriesAr : activeStory.seriesEn} ·{' '}
              {formatDigits(activeStory.order, isAr)} / {formatDigits(displaySeriesTotal, isAr)}
            </div>

            {/* Seamless Flowing Scenes (Illustration -> Dialogue -> Illustration -> Dialogue — Zero Box Clutter!) */}
            <div className="px-4 sm:px-8 py-5 sm:py-7 space-y-6 max-w-3xl mx-auto">
              {storyContentPages.map((pg, idx) => {
                const prevImg = idx > 0 ? storyContentPages[idx - 1].image : null;
                const showSceneImage = idx === 0 || pg.image !== prevImg;
                const normalLines = pg.locLines.filter((l) => !l.isTeaser);
                const teaserLines = pg.locLines.filter((l) => l.isTeaser);

                return (
                  <div key={pg.pageNumber} className="space-y-4">
                    {showSceneImage && (
                      <div className="relative aspect-[960/448] w-full rounded-2xl overflow-hidden border border-[#C9A24B]/50 bg-[#12261E] shadow-xs">
                        <img
                          src={pg.image}
                          alt={`${localizedStory.title} — ${pg.pageNumber}`}
                          loading={idx <= 1 ? 'eager' : 'lazy'}
                          className={`w-full h-full object-cover block transition-all duration-300 ${
                            warmNightMode ? 'brightness-[0.86] sepia-[0.14]' : ''
                          }`}
                        />
                      </div>
                    )}

                    <div className="space-y-3 px-0.5 sm:px-2">
                      {normalLines.map((line, lIdx) => renderDialogueLine(line, lIdx))}
                    </div>

                    {teaserLines.length > 0 && (
                      <div className="pt-3 border-t border-dashed border-[#C9A24B]/55 space-y-2.5 px-0.5 sm:px-2">
                        <div
                          className={`text-xs font-extrabold ${
                            warmNightMode
                              ? 'text-[#E8C87A]'
                              : 'text-[#2D5A27] dark:text-[var(--zahed-gold)]'
                          }`}
                        >
                          {isAr ? 'وقبل ما نختم الحكاية...' : 'And right before we wrap up...'}
                        </div>
                        {teaserLines.map((line, lIdx) =>
                          renderDialogueLine(line, normalLines.length + lIdx)
                        )}
                      </div>
                    )}

                    {idx < storyContentPages.length - 1 &&
                      storyContentPages[idx + 1].image !== pg.image && (
                        <div className="flex items-center justify-center gap-3 pt-1 opacity-45">
                          <span className="h-px w-14 bg-[#C9A24B]" />
                          <Star className="w-3 h-3 text-[#C9A24B] fill-current" />
                          <span className="h-px w-14 bg-[#C9A24B]" />
                        </div>
                      )}
                  </div>
                );
              })}
            </div>

            <div
              className={`px-4 py-2.5 border-t text-center text-xs font-extrabold ${
                warmNightMode
                  ? 'bg-[#2C2115] border-[#C9A24B]/30 text-[#E8C87A]'
                  : 'bg-[#2D5A27]/10 dark:bg-emerald-950/50 border-[#2D5A27]/20 text-[#2D5A27] dark:text-emerald-300'
              }`}
            >
              {ui.motto}
            </div>
          </article>
        ) : (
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
                if (dx > 0) goPage(safeIdx + 1, 'next');
                else goPage(safeIdx - 1, 'prev');
              } else {
                if (dx < 0) goPage(safeIdx + 1, 'next');
                else goPage(safeIdx - 1, 'prev');
              }
            }}
          >
            {renderPageCard(currentPage, safeIdx, activeStory, false)}

            {/* Page Navigation Bar + Quick Page Progress Dots */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={safeIdx <= 0}
                onClick={() => goPage(safeIdx - 1, 'prev')}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer shrink-0"
              >
                <PrevIcon className="w-4 h-4 shrink-0" />
                <span>{ui.prevPage}</span>
              </button>

              <div className="flex items-center gap-1.5 overflow-x-auto max-w-full py-1">
                {localizedStory.pages.map((p, idx) => (
                  <button
                    key={p.pageNumber}
                    type="button"
                    onClick={() => goPage(idx, idx > safeIdx ? 'next' : 'prev')}
                    aria-label={`${ui.pageLabel} ${p.pageNumber}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === safeIdx
                        ? 'w-7 bg-[#2D5A27] dark:bg-[var(--zahed-gold)]'
                        : 'w-2.5 bg-[var(--border-hairline)] hover:bg-[#2D5A27]/45'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                disabled={safeIdx >= localizedStory.pages.length - 1}
                onClick={() => goPage(safeIdx + 1, 'next')}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer shrink-0"
              >
                <span>{ui.nextPage}</span>
                <NextIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        )}

        {/* UNIFIED INTERACTIVE STORY FINALE: Auto-Started Visual Quiz -> Recitable Quran Verse -> Dual Kid-Safe Certificates */}
        <StoryMemoryQuizCard
          storyId={activeStory.id}
          storyTitle={localizedStory.title}
          moral={localizedStory.moral}
          coverImage={activeStory.coverImage}
          onEarnStars={onEarnStars}
          autoStart
        />

        {/* Linked Quranic Verse Card with Direct 1-Tap Recitation (Sheikh Jibril) + Tafsir */}
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-3 text-center">
          <div className="text-xs font-bold text-[var(--accent-secondary)]">
            {ui.quranVerseHeading} · {isAr ? activeStory.surahNameAr : activeStory.surahNameEn} (
            {formatDigits(activeStory.ayah, isAr)})
          </div>
          <p
            dir="rtl"
            className="font-quran text-xl sm:text-2xl leading-[2.1] text-[var(--text-primary)]"
          >
            ﴿{activeStory.verseAr}﴾
          </p>
          {!isAr && (
            <p className="text-sm italic text-[var(--text-secondary)] max-w-2xl mx-auto">
              {localizedStory.verseTranslation}
            </p>
          )}
          <div className="pt-1 flex flex-wrap items-center justify-center gap-2">
            <SpeakArabicButton
              id={`braaem_ayah_${activeStory.id}`}
              textAr={activeStory.verseAr}
              quranRef={{ surah: activeStory.surah, fromAyah: activeStory.ayah }}
              compact
            />
            <QuranVerseTafsirButton
              surah={activeStory.surah}
              ayah={activeStory.ayah}
              surahNameAr={activeStory.surahNameAr}
              surahNameEn={activeStory.surahNameEn}
              arabicText={activeStory.verseAr}
              fallbackTranslationEn={activeStory.verseEn}
            />
          </div>
        </section>

        {/* Bottom Moral + Completion + Side-by-Side Kid-Safe Certificates + Next Story */}
        <div className="rounded-2xl border border-[#2D5A27]/30 dark:border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-extrabold text-[#2D5A27] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <BookOpenText className="w-4 h-4 shrink-0" />
              <span>{ui.moralHeading}</span>
            </div>
            <p className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] leading-relaxed">
              {localizedStory.moral}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[var(--border-hairline)]">
            <button
              type="button"
              disabled={isDone}
              onClick={() => handleCompleteStory(activeStory.id)}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors ${
                isDone
                  ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 cursor-default'
                  : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 cursor-pointer shadow-xs'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{isDone ? ui.completedLabel : ui.markCompleted}</span>
            </button>

            {/* Two side-by-side kid-safe Certificate Studio buttons (NEVER redirects to adult studio!) */}
            <button
              type="button"
              onClick={() => setCertModalMode('quick')}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[#C9A24B]/65 bg-[#C9A24B]/12 hover:bg-[#C9A24B]/20 text-xs sm:text-sm font-extrabold text-[#183C2B] dark:text-[#F5DFAA] inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Award className="w-4 h-4 text-[#C9A24B] shrink-0" />
              <span>{isAr ? 'شهادة البطل' : 'Hero Certificate'}</span>
            </button>

            <button
              type="button"
              onClick={() => setCertModalMode('designer')}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-extrabold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
            >
              <Palette className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>{isAr ? 'تخصيص وتصميم الشهادة' : 'Customize Certificate'}</span>
            </button>

            {nextTarget ? (
              <button
                type="button"
                onClick={() => handleOpenNextStory(nextTarget.id)}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer ms-auto"
              >
                <span>
                  {ui.nextStoryBtn}: {nextTarget.title}
                </span>
                <NextArrow className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <span className="text-xs font-bold text-[var(--accent-secondary)] ms-auto">
                {localizedStory.nextTeaserLabel}
              </span>
            )}
          </div>
        </div>

        <BudsHeroCertificateModal
          isOpen={certModalMode !== null}
          onClose={() => setCertModalMode(null)}
          storyTitle={localizedStory.title}
          storyMoral={localizedStory.moral}
          starsCount={doneIds.length * 3}
          initialMode={certModalMode || 'quick'}
        />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1: BRAAEM AL-ZAHID STORYBOOK SHELF (1. NAMOULA -> 2. ASOULA -> 3. HUDHUD)
  // =========================================================================
  const resumeStory = resumeCp
    ? BRAAEM_GRANDPA_STORIES.find((s) => s.id === resumeCp.storyId) || null
    : null;

  return (
    <div ref={topRef} className="space-y-6">
      {/* Series Flagship Header */}
      <div className="rounded-2xl border border-[#2D5A27]/35 dark:border-[var(--accent-gold-line)] bg-gradient-to-br from-[#1B3D1A] via-[#244E21] to-[#173317] text-white overflow-hidden shadow-sm">
        <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 max-w-2xl">
            <img
              src={GRANDPA_HEAD_ICON_URL}
              alt={isAr ? 'جدو حسام الزاهد' : 'Grandpa Hussam Al-Zahid'}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-[var(--zahed-gold)]/75 bg-[#faf6ec] shadow-sm shrink-0 mt-0.5"
            />
            <div className="space-y-1.5 min-w-0">
              <div className="text-xs font-bold text-[var(--zahed-gold)]">{ui.kicker}</div>
              <h3 className="font-editorial text-xl sm:text-2xl font-extrabold leading-snug">
                {ui.heading}
              </h3>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">{ui.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="rounded-xl bg-white/10 border border-[var(--zahed-gold)]/45 px-3.5 py-2 text-center">
              <div className="text-sm sm:text-base font-extrabold text-[var(--zahed-gold)] tabular-nums inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-current" />
                <span>
                  {formatDigits(doneIds.length, isAr)} /{' '}
                  {formatDigits(BRAAEM_GRANDPA_STORIES.length, isAr)}
                </span>
              </div>
              <div className="text-[11px] font-semibold text-white/80 mt-0.5">{ui.motto}</div>
            </div>
          </div>
        </div>

        {/* Resume Last Story Banner */}
        {resumeStory && resumeCp && (
          <div className="px-5 pb-4">
            <div className="rounded-xl border border-[var(--zahed-gold)]/50 bg-black/20 p-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] flex items-center justify-center shrink-0">
                  <RotateCcw className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                    {ui.resumeLabel}
                  </div>
                  <div className="font-editorial text-sm font-bold text-white truncate">
                    {resumeStory.title[locale] || resumeStory.title.en} ·{' '}
                    {formatDigits(resumeCp.pageIdx + 1, isAr)} /{' '}
                    {formatDigits(resumeStory.pages.length, isAr)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openStory(resumeStory, resumeCp.pageIdx)}
                className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{ui.resumeBtn}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Little Traveler Journey Map (مسار المسافر الصغير) */}
      <LittleTravelerJourneyMap
        stories={BRAAEM_GRANDPA_STORIES}
        doneIds={doneIds}
        onSelectStory={(st) => openStory(st, 0)}
        onOpenCertificate={() => setCertModalMode('quick')}
      />

      <BudsHeroCertificateModal
        isOpen={certModalMode !== null}
        onClose={() => setCertModalMode(null)}
        storyTitle={isAr ? 'سلسلة حواديت جدّو حسام الزاهد' : "Grandpa Hussam's Storybook Series"}
        starsCount={doneIds.length * 3}
        initialMode={certModalMode || 'quick'}
      />

      {/* Ordered 3-Book Illustrated Shelf (1. Namoula -> 2. Bee Asoula -> 3. Brave Hudhud) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {BRAAEM_GRANDPA_STORIES.map((story, idx) => {
          const title = story.title[locale] || story.title.en;
          const subtitle = isAr
            ? story.subtitleAr
            : locale === 'en'
              ? story.subtitleEn
              : translatedCatalog[idx * 2] || story.subtitleEn;
          const isDone = doneIds.includes(story.id);

          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openStory(story, 0)}
              className="group rounded-2xl border-2 border-[#2D5A27]/25 dark:border-[var(--border-hairline)] hover:border-[#2D5A27] dark:hover:border-[var(--zahed-gold)] bg-[#FFFDF5] dark:bg-[var(--bg-canvas)] overflow-hidden text-start transition-all flex flex-col justify-between cursor-pointer shadow-xs hover:shadow-md"
            >
              <div>
                {/* Full-Bleed Book Cover Artwork */}
                <div className="relative aspect-[960/448] w-full overflow-hidden bg-[#173317]">
                  <img
                    src={story.coverImage}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute top-2.5 start-2.5 px-2.5 py-1 rounded-lg bg-[#2D5A27]/95 text-white text-xs font-extrabold tabular-nums shadow">
                    {isAr
                      ? `الحدوتة ${formatDigits(story.order, true)}`
                      : `Story #${story.order}`}
                  </div>
                  {isDone && (
                    <span className="absolute top-2.5 end-2.5 w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                  <div className="absolute bottom-2 inset-x-3 flex items-center justify-between text-[11px] font-bold text-white/95">
                    <span className="tabular-nums">
                      {formatDigits(story.pages.length, isAr)} {ui.pagesSuffix}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3 h-3" />
                      <span>
                        {formatDigits(story.durationMin, isAr)} {ui.minSuffix}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Story Title & Warm Description */}
                <div className="p-4 space-y-2">
                  <div className="text-[11px] font-bold text-[#2D5A27] dark:text-[var(--zahed-gold)]">
                    {isAr ? story.surahNameAr : story.surahNameEn}
                  </div>
                  <h4 className="font-editorial text-lg font-extrabold text-[var(--text-primary)] leading-snug group-hover:text-[#2D5A27] dark:group-hover:text-[var(--zahed-gold)]">
                    {title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {subtitle}
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[var(--border-hairline)] bg-[#2D5A27]/5 dark:bg-white/[0.02] flex items-center justify-between text-xs sm:text-sm font-extrabold text-[#2D5A27] dark:text-[var(--zahed-gold)]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  <span>{ui.openBook}</span>
                </span>
                <NextIcon className="w-4 h-4" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
