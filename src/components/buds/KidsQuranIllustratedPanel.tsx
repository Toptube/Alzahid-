import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Film,
  Palette,
  Search,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  KIDS_ILLUSTRATED_QURAN_STORIES,
  KIDS_ILLUSTRATED_UI_9,
  type KidsIllustratedQuranStory,
  type ScenicSvgTheme,
} from '../../data/budsQuranIllustratedStories';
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
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { BudsHeroCertificateModal } from './BudsHeroCertificateModal';

const DONE_ILLUSTRATED_KEY = 'zahed_kids_illustrated_quran_done_v1';
const PAGE_SIZE = 6;

function loadDoneIds(): string[] {
  try {
    const raw = localStorage.getItem(DONE_ILLUSTRATED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

/** Bespoke museum-grade scenic SVG storybook artworks for stories 7–12 (and resilient fallback for images) */
const ScenicStorybookArt: React.FC<{ theme: ScenicSvgTheme; title: string }> = ({ theme, title }) => {
  const palettes: Record<
    ScenicSvgTheme,
    { skyTop: string; skyBot: string; sun: string; hill1: string; hill2: string; accent: string }
  > = {
    luqman_olive: {
      skyTop: '#0f3947',
      skyBot: '#f0c97a',
      sun: '#fff4cf',
      hill1: '#235e4f',
      hill2: '#153d37',
      accent: '#d4af37',
    },
    garden_generosity: {
      skyTop: '#164558',
      skyBot: '#f4d38d',
      sun: '#fff2be',
      hill1: '#2e6f40',
      hill2: '#1b4730',
      accent: '#f59e0b',
    },
    musa_basket_river: {
      skyTop: '#0b2538',
      skyBot: '#3d8aa1',
      sun: '#fde68a',
      hill1: '#155e75',
      hill2: '#0e3a4c',
      accent: '#fbbf24',
    },
    maryam_palm: {
      skyTop: '#1c3b57',
      skyBot: '#e8b97c',
      sun: '#fff5d6',
      hill1: '#2c5f4b',
      hill2: '#1a3c32',
      accent: '#d97706',
    },
    uzair_sunrise: {
      skyTop: '#1a2e4c',
      skyBot: '#f5b971',
      sun: '#fef08a',
      hill1: '#3b6d5b',
      hill2: '#23423b',
      accent: '#eab308',
    },
    ukhdud_dawn: {
      skyTop: '#10243d',
      skyBot: '#d98a5f',
      sun: '#fde68a',
      hill1: '#28455c',
      hill2: '#16293b',
      accent: '#f59e0b',
    },
  };
  const p = palettes[theme];

  return (
    <svg
      viewBox="0 0 800 450"
      role="img"
      aria-label={title}
      className="w-full h-full object-cover block"
    >
      <defs>
        <linearGradient id={`sky-${theme}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.skyTop} />
          <stop offset="100%" stopColor={p.skyBot} />
        </linearGradient>
        <radialGradient id={`sun-${theme}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.sun} stopOpacity="1" />
          <stop offset="70%" stopColor={p.accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="450" fill={`url(#sky-${theme})`} />

      {/* Gentle stars & luminous sun/moon */}
      <circle cx="400" cy="170" r="115" fill={`url(#sun-${theme})`} />
      <circle cx="400" cy="170" r="46" fill={p.sun} opacity="0.92" />
      <circle cx="145" cy="78" r="2.5" fill="#fff" opacity="0.7" />
      <circle cx="240" cy="54" r="2" fill="#fff" opacity="0.55" />
      <circle cx="620" cy="68" r="2.5" fill="#fff" opacity="0.7" />
      <circle cx="690" cy="104" r="2" fill="#fff" opacity="0.6" />

      {/* Rolling hills */}
      <path d="M0 320 Q200 240 420 305 T800 285 L800 450 L0 450 Z" fill={p.hill1} />
      <path d="M0 365 Q240 300 500 355 T800 335 L800 450 L0 450 Z" fill={p.hill2} />

      {/* Theme-specific symbolic motif */}
      {theme === 'musa_basket_river' && (
        <g>
          <path d="M0 370 Q200 345 400 372 T800 368 L800 450 L0 450 Z" fill="#0d4a61" />
          <path d="M120 398 Q260 388 400 398 T680 398" stroke="#bae6fd" strokeWidth="3" fill="none" opacity="0.5" />
          <rect x="358" y="346" width="84" height="30" rx="12" fill="#b45309" stroke="#fde68a" strokeWidth="2.5" />
          <path d="M366 346 Q400 326 434 346" fill="#fef3c7" opacity="0.85" />
        </g>
      )}
      {theme === 'maryam_palm' && (
        <g transform="translate(560, 145)">
          <path d="M10 245 Q-8 140 22 45" stroke="#5c3a21" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M22 48 Q-45 20 -92 64" stroke="#166534" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M22 48 Q-30 -6 -76 16" stroke="#15803d" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M22 48 Q70 5 112 46" stroke="#166534" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M22 48 Q75 45 104 92" stroke="#15803d" strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="6" cy="70" r="6" fill="#b45309" />
          <circle cx="18" cy="78" r="6" fill="#d97706" />
          <circle cx="32" cy="72" r="6" fill="#b45309" />
        </g>
      )}
      {(theme === 'luqman_olive' || theme === 'garden_generosity') && (
        <g>
          <path d="M195 360 L195 270" stroke="#5c3a21" strokeWidth="12" strokeLinecap="round" />
          <circle cx="195" cy="245" r="46" fill="#2f7a53" />
          <circle cx="162" cy="260" r="32" fill="#236142" />
          <circle cx="228" cy="258" r="34" fill="#3a8a60" />
          <circle cx="185" cy="245" r="5" fill="#fbbf24" />
          <circle cx="212" cy="255" r="5" fill="#fbbf24" />
          <circle cx="168" cy="268" r="4.5" fill="#fbbf24" />
        </g>
      )}
      {theme === 'uzair_sunrise' && (
        <g opacity="0.9">
          <path d="M270 330 L270 265 Q300 235 330 265 L330 330 Z" fill="#c2945b" />
          <path d="M350 325 L350 250 Q400 205 450 250 L450 325 Z" fill="#d4a36a" />
          <path d="M470 330 L470 265 Q500 235 530 265 L530 330 Z" fill="#c2945b" />
          <path d="M385 325 L385 282 Q400 268 415 282 L415 325 Z" fill="#1a2e4c" />
        </g>
      )}
      {theme === 'ukhdud_dawn' && (
        <g>
          <path d="M295 340 L295 245 L330 225 L365 245 L365 340 Z" fill="#1e3a52" />
          <path d="M435 340 L435 235 L475 210 L515 235 L515 340 Z" fill="#244661" />
          <path d="M380 120 L400 85 L420 120 L455 140 L420 160 L400 195 L380 160 L345 140 Z" fill="#fde68a" opacity="0.45" />
        </g>
      )}

      {/* Subtle gold storybook frame */}
      <rect
        x="16"
        y="16"
        width="768"
        height="418"
        rx="18"
        fill="none"
        stroke="#d4af37"
        strokeOpacity="0.45"
        strokeWidth="2"
      />
    </svg>
  );
};

interface StoryArtworkProps {
  story: KidsIllustratedQuranStory;
  title: string;
  className?: string;
}

const StoryArtwork: React.FC<StoryArtworkProps> = ({ story, title, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (story.imageUrl && !imgFailed) {
    return (
      <img
        src={story.imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }
  return <ScenicStorybookArt theme={story.svgTheme || 'luqman_olive'} title={title} />;
};

interface KidsQuranIllustratedPanelProps {
  initialStoryId?: string | null;
  onEarnStars?: (delta: number) => void;
  onOpenCinemaEpisode?: (episodeId: string) => void;
}

export const KidsQuranIllustratedPanel: React.FC<KidsQuranIllustratedPanelProps> = ({
  initialStoryId,
  onEarnStars,
  onOpenCinemaEpisode,
}) => {
  const { lang, locale } = useApp();
  const { profile, user } = useAuth();
  const isAr = lang === 'ar';
  const ui = KIDS_ILLUSTRATED_UI_9[locale] || KIDS_ILLUSTRATED_UI_9.en;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (!initialStoryId) return null;
    const clean = initialStoryId.replace(/^quran-stories:/, '');
    return KIDS_ILLUSTRATED_QURAN_STORIES.some((s) => s.id === clean) ? clean : null;
  });
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [doneIds, setDoneIds] = useState<string[]>(() => loadDoneIds());
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [certInitialMode, setCertInitialMode] = useState<'quick' | 'designer'>('quick');
  const topRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialStoryId) {
      const clean = initialStoryId.replace(/^quran-stories:/, '');
      if (KIDS_ILLUSTRATED_QURAN_STORIES.some((s) => s.id === clean)) {
        setSelectedId(clean);
        setSpreadIdx(0);
      }
    }
  }, [initialStoryId]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  useEffect(() => {
    try {
      localStorage.setItem(DONE_ILLUSTRATED_KEY, JSON.stringify(doneIds));
    } catch {
      // ignore
    }
  }, [doneIds]);

  const activeStory = useMemo(
    () => (selectedId ? KIDS_ILLUSTRATED_QURAN_STORIES.find((s) => s.id === selectedId) || null : null),
    [selectedId]
  );

  // Hands-Free live page flipping ("اقلب لي الصفحة" / "الصفحة اللي قبلها")
  useEffect(() => {
    if (!activeStory) return;
    const onPageControl = (e: Event) => {
      const detail = (e as CustomEvent<HandsFreePageControlDetail>).detail;
      if (!detail) return;
      if (detail.action === 'next_page') {
        setSpreadIdx((prev) => Math.min(activeStory.spreads.length - 1, prev + 1));
      } else if (detail.action === 'prev_page') {
        setSpreadIdx((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener(HANDSFREE_PAGE_CONTROL_EVENT, onPageControl);
    return () => window.removeEventListener(HANDSFREE_PAGE_CONTROL_EVENT, onPageControl);
  }, [activeStory]);

  // Zero-waste mobile data: audio is fetched on-demand only when user taps Listen,
  // and permanently cached in Cache Storage (zahed-tts-audio-v1) for 0-byte offline replay.

  // Synchronized auto-page-turn: automatically flip spreads as the narrator reads the full picture book (all 9 languages!)
  useEffect(() => {
    if (!activeStory) return;
    const expectedScopedId = `kids_illus_full_${activeStory.id}_${locale}::${locale}`;
    const maxSpreadIdx = Math.max(0, activeStory.spreads.length - 1);
    return subscribeOfflineSpeech((snap) => {
      if (
        snap.speakingId === expectedScopedId &&
        typeof snap.activePageIndex === 'number' &&
        snap.activePageIndex >= 0
      ) {
        const clamped = Math.min(snap.activePageIndex, maxSpreadIdx);
        setSpreadIdx((prev) => (prev === clamped ? prev : clamped));
      }
    });
  }, [activeStory, locale]);

  const filteredStories = useMemo(() => {
    const q = normalizeArabicText(search);
    return KIDS_ILLUSTRATED_QURAN_STORIES.filter((st) => {
      if (!q) return true;
      const hay = normalizeArabicText(
        `${st.title.ar} ${st.title.en} ${st.taglineAr} ${st.taglineEn} ${st.keywords.join(' ')}`
      );
      return hay.includes(q);
    });
  }, [search]);

  const totalPages = Math.max(1, Math.ceil(filteredStories.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => filteredStories.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredStories, safePage]
  );

  // Live translation for non-ar/en locales on the opened story
  const readerBatch = useMemo(() => {
    if (!activeStory || locale === 'ar' || locale === 'en') return [];
    const arr: string[] = [
      activeStory.taglineEn,
      activeStory.verseEn,
      activeStory.moralEn,
      activeStory.heroMissionEn,
    ];
    for (const sp of activeStory.spreads) {
      arr.push(sp.headingEn, sp.textEn, sp.calloutEn);
    }
    for (const q of activeStory.quiz) {
      arr.push(q.questionEn, ...q.optionsEn);
    }
    return arr;
  }, [activeStory, locale]);

  const translatedReader = useLiveTranslatedBatch(
    readerBatch,
    locale,
    !activeStory || locale === 'ar' || locale === 'en'
  );

  // Live translation for visible catalog cards' taglines in non-ar/en locales
  const catalogTaglineBatch = useMemo(() => {
    if (activeStory || locale === 'ar' || locale === 'en') return [];
    return pageItems.map((st) => st.taglineEn);
  }, [activeStory, locale, pageItems]);

  const translatedCatalogTaglines = useLiveTranslatedBatch(
    catalogTaglineBatch,
    locale,
    Boolean(activeStory) || locale === 'ar' || locale === 'en'
  );

  const openBook = (st: KidsIllustratedQuranStory) => {
    setSelectedId(st.id);
    setSpreadIdx(0);
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleQuizSelect = (story: KidsIllustratedQuranStory, qIdx: number, optIdx: number, correctIdx: number) => {
    const key = `${story.id}:${qIdx}`;
    setQuizAnswers((prev) => ({ ...prev, [key]: optIdx }));
    if (optIdx === correctIdx) {
      if (loadWorshipPrefs().soundEnabled) {
        playCompletionChime();
      }
      const allRight = story.quiz.every((q, idx) =>
        idx === qIdx ? optIdx === q.correctIndex : quizAnswers[`${story.id}:${idx}`] === q.correctIndex
      );
      if (allRight && !doneIds.includes(story.id)) {
        setDoneIds((prev) => [...prev, story.id]);
        onEarnStars?.(3);
      }
    }
  };

  const childName =
    (profile?.displayName || user?.displayName || '').split(/\s+/)[0] ||
    (isAr ? 'بطل الزاهد' : 'Al-Zahid Hero');

  // =========================================================================
  // LEVEL 2: INTERACTIVE PAGE-BY-PAGE ILLUSTRATED PICTURE-BOOK READER
  // =========================================================================
  if (activeStory) {
    const title = activeStory.title[locale] || activeStory.title.en;
    const tagline = isAr
      ? activeStory.taglineAr
      : locale === 'en'
        ? activeStory.taglineEn
        : translatedReader[0] || activeStory.taglineEn;
    const verseTranslation =
      locale === 'en' ? activeStory.verseEn : translatedReader[1] || activeStory.verseEn;
    const moral = isAr
      ? activeStory.moralAr
      : locale === 'en'
        ? activeStory.moralEn
        : translatedReader[2] || activeStory.moralEn;
    const mission = isAr
      ? activeStory.heroMissionAr
      : locale === 'en'
        ? activeStory.heroMissionEn
        : translatedReader[3] || activeStory.heroMissionEn;

    const spreadsLoc = activeStory.spreads.map((sp, i) => {
      const base = 4 + i * 3;
      return {
        heading: isAr ? sp.headingAr : locale === 'en' ? sp.headingEn : translatedReader[base] || sp.headingEn,
        text: isAr ? sp.textAr : locale === 'en' ? sp.textEn : translatedReader[base + 1] || sp.textEn,
        callout: isAr
          ? sp.calloutAr
          : locale === 'en'
            ? sp.calloutEn
            : translatedReader[base + 2] || sp.calloutEn,
      };
    });

    const quizStartOffset = 4 + activeStory.spreads.length * 3;
    let qCursor = quizStartOffset;
    const quizLoc = activeStory.quiz.map((q) => {
      const qText = isAr ? q.questionAr : locale === 'en' ? q.questionEn : translatedReader[qCursor] || q.questionEn;
      qCursor += 1;
      const opts = q.optionsEn.map((oEn, idx) => {
        const res = isAr ? q.optionsAr[idx] : locale === 'en' ? oEn : translatedReader[qCursor + idx] || oEn;
        return res;
      });
      qCursor += q.optionsEn.length;
      return { question: qText, options: opts, correctIndex: q.correctIndex };
    });

    const safeSpreadIdx = Math.min(spreadIdx, spreadsLoc.length - 1);
    const currentSpread = spreadsLoc[safeSpreadIdx];
    const isCompleted = doneIds.includes(activeStory.id);
    const lastSpreadIdx = Math.max(0, spreadsLoc.length - 1);

    // Full picture-book narration across ALL spreads with synchronized auto-page-turn + Sheikh Muhammad Jibril Quran verse
    const fullStorySegments: SpeechSegment[] = [
      { kind: 'tts', text: `${title}. ${tagline}`, lang: locale, style: 'kids', pageIndex: 0 },
      ...spreadsLoc.map((sp, idx) => ({
        kind: 'tts' as const,
        text: `${sp.heading}. ${sp.text}`,
        lang: locale,
        style: 'kids' as const,
        pageIndex: idx,
      })),
      { kind: 'quran', ref: { surah: activeStory.surah, fromAyah: activeStory.ayah }, pageIndex: lastSpreadIdx },
      { kind: 'tts', text: `${ui.moralHeading}: ${moral}`, lang: locale, style: 'kids', pageIndex: lastSpreadIdx },
    ];

    const currentSpreadSegments: SpeechSegment[] = [
      {
        kind: 'tts',
        text: `${currentSpread.heading}. ${currentSpread.text}`,
        lang: locale,
        style: 'kids',
        pageIndex: safeSpreadIdx,
      },
    ];

    return (
      <div ref={topRef} className="space-y-5 animate-fadeIn">
        {/* Top Back & Share Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <PrevIcon className="w-4 h-4 shrink-0" />
            <span>{ui.backToLibrary}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <ShareDirectLinkButton
              route={{ view: 'encyclopedia', slug: 'buds', branchId: `quran-stories:${activeStory.id}` }}
              title={title}
              variant="surface"
              compact
            />
            {isCompleted && (
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>{ui.completedBadge}</span>
              </span>
            )}
          </div>
        </div>

        {/* Storybook Framed Illustrated Spread */}
        <article className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] overflow-hidden">
          {/* Illustrated Canvas Stage */}
          <div className="relative aspect-video max-h-[420px] w-full bg-[var(--zahed-midnight)] overflow-hidden">
            <StoryArtwork story={activeStory} title={title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-5 sm:p-7">
              <div className="text-xs font-bold text-[var(--zahed-gold)] tabular-nums mb-1">
                {formatDigits(activeStory.readMinutes, isAr)} {ui.minSuffix} ·{' '}
                {isAr ? activeStory.surahNameAr : activeStory.surahNameEn}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-xl sm:text-3xl font-bold text-white leading-snug text-balance">
                  {title}
                </h2>
                <span
                  className="inline-flex items-center px-2.5 py-1 rounded-lg bg-black/55 border border-[var(--zahed-gold)]/55 text-xs sm:text-sm font-bold text-[var(--zahed-gold)] tabular-nums shrink-0 whitespace-nowrap"
                  aria-live="polite"
                >
                  {formatDigits(safeSpreadIdx + 1, isAr)} /{' '}
                  {formatDigits(spreadsLoc.length, isAr)}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/85 mt-1 max-w-2xl">{tagline}</p>
            </div>
          </div>

          {/* Minimal Page Flipper (< 1 / 3 >) + Read-Aloud Audio */}
          <div className="p-4 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
              <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 shrink-0">
                <button
                  type="button"
                  disabled={safeSpreadIdx <= 0}
                  onClick={() => setSpreadIdx((s) => Math.max(0, s - 1))}
                  aria-label={ui.prevPage}
                  className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] disabled:opacity-35 cursor-pointer transition-colors"
                >
                  <PrevIcon className="w-4 h-4" />
                </button>
                <span
                  className="px-2 text-xs font-bold text-[var(--text-primary)] tabular-nums whitespace-nowrap"
                  aria-live="polite"
                >
                  {formatDigits(safeSpreadIdx + 1, isAr)} /{' '}
                  {formatDigits(spreadsLoc.length, isAr)}
                </span>
                <button
                  type="button"
                  disabled={safeSpreadIdx >= spreadsLoc.length - 1}
                  onClick={() => setSpreadIdx((s) => Math.min(spreadsLoc.length - 1, s + 1))}
                  aria-label={ui.nextPage}
                  className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] disabled:opacity-35 cursor-pointer transition-colors"
                >
                  <NextIcon className="w-4 h-4" />
                </button>
              </div>

              <SpeakArabicButton
                id={`kids_illus_full_${activeStory.id}_${locale}`}
                textAr={`${title}. ${activeStory.spreads.map((sp) => `${sp.headingAr}. ${sp.textAr}`).join(' ')}`}
                segments={fullStorySegments}
                speechLang={locale}
                voiceStyle="kids"
              />
            </div>

            {/* Active Story Page Content */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-lg sm:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {currentSpread.heading}
                </h3>
                <SpeakArabicButton
                  id={`kids_illus_p_${activeStory.id}_${safeSpreadIdx}_${locale}`}
                  textAr={`${activeStory.spreads[safeSpreadIdx]?.headingAr || ''}. ${activeStory.spreads[safeSpreadIdx]?.textAr || title}`}
                  segments={currentSpreadSegments}
                  speechLang={locale}
                  voiceStyle="kids"
                  compact
                />
              </div>
              <p className="text-base sm:text-lg text-[var(--text-primary)] leading-[2.05]">
                {currentSpread.text}
              </p>
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-gold)]/10 p-4 text-sm sm:text-base font-bold text-[var(--text-primary)]">
                {currentSpread.callout}
              </div>
            </div>

            {/* Clean 1-Word Page Flip Controls */}
            <div className="flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                disabled={spreadIdx <= 0}
                onClick={() => setSpreadIdx((s) => Math.max(0, s - 1))}
                className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
              >
                <PrevIcon className="w-4 h-4 shrink-0" />
                <span>{ui.prevPage}</span>
              </button>
              <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-bold text-[var(--text-primary)] tabular-nums whitespace-nowrap">
                {formatDigits(safeSpreadIdx + 1, isAr)} /{' '}
                {formatDigits(spreadsLoc.length, isAr)}
              </span>
              <button
                type="button"
                disabled={spreadIdx >= spreadsLoc.length - 1}
                onClick={() => setSpreadIdx((s) => Math.min(spreadsLoc.length - 1, s + 1))}
                className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span>{ui.nextPage}</span>
                <NextIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </article>

        {/* Story Quran Verse + Interactive Tafsir Button */}
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-3 text-center">
          <div className="text-xs font-bold text-[var(--accent-secondary)]">
            {ui.verseHeading} · {isAr ? activeStory.surahNameAr : activeStory.surahNameEn} (
            {formatDigits(activeStory.ayah, isAr)})
          </div>
          <p dir="rtl" className="font-quran text-2xl sm:text-3xl leading-[2.1] text-[var(--text-primary)]">
            ﴿{activeStory.verseAr}﴾
          </p>
          {!isAr && (
            <p className="text-sm italic text-[var(--text-secondary)] max-w-2xl mx-auto">
              {verseTranslation}
            </p>
          )}
          <div className="pt-1 flex justify-center">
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

        {/* Moral & Today's Little Hero Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-current" />
              <span>{ui.moralHeading}</span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-relaxed">
              {moral}
            </p>
          </section>

          <section className="rounded-2xl border border-emerald-600/30 bg-emerald-500/5 p-5 space-y-2">
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              <span>{ui.missionHeading}</span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-relaxed">
              {mission}
            </p>
          </section>
        </div>

        {/* Interactive 2-Question Kids Quiz */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
              <Award className="w-5 h-5 text-[var(--accent-secondary)]" />
              <span>{ui.quizHeading}</span>
            </h3>
          </div>

          <div className="space-y-4">
            {quizLoc.map((q, qIdx) => {
              const picked = quizAnswers[`${activeStory.id}:${qIdx}`];
              const isCorrect = picked === q.correctIndex;
              return (
                <div key={qIdx} className="space-y-2.5 pt-2 border-t border-[var(--border-hairline)] first:border-t-0 first:pt-0">
                  <p className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                    {formatDigits(qIdx + 1, isAr)}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const selected = picked === optIdx;
                      const style = selected
                        ? optIdx === q.correctIndex
                          ? 'border-emerald-600 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                          : 'border-amber-600 bg-amber-500/15 text-amber-800 dark:text-amber-200'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]';
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleQuizSelect(activeStory, qIdx, optIdx, q.correctIndex)}
                          className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold text-start transition-colors cursor-pointer ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <p
                      className={`text-xs font-bold ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {isCorrect ? ui.correctFeedback : ui.tryAgainFeedback}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Action Strip: Watch Matching Ramadan Cartoon + Design Hero Certificate */}
        <div className="flex flex-wrap items-center gap-3">
          {activeStory.cinemaEpisodeId && onOpenCinemaEpisode && (
            <button
              type="button"
              onClick={() => onOpenCinemaEpisode(activeStory.cinemaEpisodeId!)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Film className="w-4 h-4 shrink-0" />
              <span>{ui.watchCartoonBtn}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setCertInitialMode('quick');
              setCertModalOpen(true);
            }}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'شهادة البطل' : 'Hero Certificate'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCertInitialMode('designer');
              setCertModalOpen(true);
            }}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
          >
            <Palette className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
            <span>{isAr ? 'تخصيص وتصميم الشهادة' : 'Customize & Design'}</span>
          </button>
        </div>

        <BudsHeroCertificateModal
          isOpen={certModalOpen}
          onClose={() => setCertModalOpen(false)}
          storyTitle={title}
          storyMoral={moral}
          defaultChildName={childName}
          starsCount={doneIds.length * 3}
          initialMode={certInitialMode}
        />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1: PAGINATED ILLUSTRATED PICTURE-BOOK LIBRARY (6 PER PAGE)
  // =========================================================================
  return (
    <div ref={topRef} className="space-y-5">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[var(--accent-secondary)]">{ui.kicker}</div>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {ui.heading}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {ui.subtitle}
            </p>
          </div>
          <span className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1 tabular-nums">
            <Star className="w-4 h-4 fill-current" />
            <span>
              {formatDigits(doneIds.length, isAr)} / {formatDigits(KIDS_ILLUSTRATED_QURAN_STORIES.length, isAr)}
            </span>
          </span>
        </div>

        {/* Search Control */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full min-h-[40px] ps-9 pe-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
          />
        </div>
      </div>

      {/* Picture Book Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pageItems.map((story, idx) => {
          const title = story.title[locale] || story.title.en;
          const cardTagline = isAr
            ? story.taglineAr
            : locale === 'en'
              ? story.taglineEn
              : translatedCatalogTaglines[idx] || story.taglineEn;
          const isDone = doneIds.includes(story.id);
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openBook(story)}
              className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-start transition-colors overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="relative aspect-video w-full bg-[var(--zahed-midnight)] overflow-hidden">
                <StoryArtwork
                  story={story}
                  title={title}
                  className="group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 start-3 text-[11px] font-bold text-white/95 tabular-nums">
                  {formatDigits(story.order, isAr)}. {isAr ? story.surahNameAr : story.surahNameEn}
                </span>
                {isDone && (
                  <span className="absolute top-2.5 end-2.5 w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-[var(--text-muted)] tabular-nums">
                    {formatDigits(story.readMinutes, isAr)} {ui.minSuffix}
                  </div>
                  <h4 className="font-editorial text-base font-bold text-[var(--text-primary)] leading-snug">
                    {title}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                    {cardTagline}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{ui.openBook}</span>
                  </span>
                  <NextIcon className="w-4 h-4" />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <nav className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <PrevIcon className="w-4 h-4 shrink-0" />
            <span>{ui.prevPage}</span>
          </button>

          <span className="text-xs font-bold text-[var(--text-muted)] tabular-nums whitespace-nowrap">
            {formatDigits(safePage, isAr)} / {formatDigits(totalPages, isAr)}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="min-h-[40px] px-3 sm:px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>{ui.nextPage}</span>
            <NextIcon className="w-4 h-4 shrink-0" />
          </button>
        </nav>
      )}
    </div>
  );
};
