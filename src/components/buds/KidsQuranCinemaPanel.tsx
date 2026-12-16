import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Film,
  Languages,
  Play,
  Search,
  Sparkles,
  Star,
  Subtitles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  QURAN_CINEMA_EPISODES,
  QURAN_CINEMA_UI_9,
  getQuranCinemaEmbedUrl,
  getQuranCinemaPosterUrl,
  type QuranCinemaEpisode,
  type QuranCinemaSeries,
} from '../../data/budsQuranCinemaData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

const WATCHED_CINEMA_KEY = 'zahed_kids_quran_cinema_watched_v1';
const PAGE_SIZE = 6;

function loadWatchedIds(): string[] {
  try {
    const raw = localStorage.getItem(WATCHED_CINEMA_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export interface KidsQuranCinemaPanelProps {
  initialEpisodeId?: string;
  onEarnStars?: (delta: number) => void;
  onOpenIllustratedStory?: (storyId: string) => void;
}

export const KidsQuranCinemaPanel: React.FC<KidsQuranCinemaPanelProps> = ({
  initialEpisodeId,
  onEarnStars,
  onOpenIllustratedStory,
}) => {
  const { locale } = useApp();
  const isAr = locale === 'ar';
  const ui = QURAN_CINEMA_UI_9[locale] || QURAN_CINEMA_UI_9.ar;
  const topRef = useRef<HTMLDivElement>(null);

  const [seriesFilter, setSeriesFilter] = useState<QuranCinemaSeries>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (initialEpisodeId && QURAN_CINEMA_EPISODES.some((e) => e.id === initialEpisodeId)) {
      return initialEpisodeId;
    }
    return null;
  });
  const [activePart, setActivePart] = useState<1 | 2>(1);
  const [showCaptions, setShowCaptions] = useState(true);
  const [showDualArabic, setShowDualArabic] = useState(locale !== 'ar');
  const [watchedIds, setWatchedIds] = useState<string[]>(() => loadWatchedIds());
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialEpisodeId && QURAN_CINEMA_EPISODES.some((e) => e.id === initialEpisodeId)) {
      setSelectedId(initialEpisodeId);
      setActivePart(1);
    }
  }, [initialEpisodeId]);

  useEffect(() => {
    setPage(1);
  }, [seriesFilter, search]);

  useEffect(() => {
    try {
      localStorage.setItem(WATCHED_CINEMA_KEY, JSON.stringify(watchedIds));
    } catch {
      // ignore storage errors
    }
  }, [watchedIds]);

  const activeEpisode = useMemo(
    () => (selectedId ? QURAN_CINEMA_EPISODES.find((e) => e.id === selectedId) || null : null),
    [selectedId]
  );

  const filteredEpisodes = useMemo(() => {
    const q = normalizeArabicText(search);
    return QURAN_CINEMA_EPISODES.filter((ep) => {
      if (seriesFilter !== 'all' && ep.series !== seriesFilter) return false;
      if (!q) return true;
      const hay = normalizeArabicText(
        `${ep.title.ar} ${ep.title.en} ${ep.synopsisAr} ${ep.synopsisEn} ${ep.surahNameAr} ${ep.keywords.join(' ')}`
      );
      return hay.includes(q);
    });
  }, [seriesFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filteredEpisodes.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => filteredEpisodes.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredEpisodes, safePage]
  );

  // Live translation batch for active episode when user is on es/fr/nl/de/tr/id/it
  const theaterBatch = useMemo(() => {
    if (!activeEpisode || locale === 'ar' || locale === 'en') return [];
    return [
      activeEpisode.synopsisEn,
      activeEpisode.verseEn,
      activeEpisode.moralEn,
      ...activeEpisode.transcriptScenesEn,
    ];
  }, [activeEpisode, locale]);

  const translatedTheater = useLiveTranslatedBatch(
    theaterBatch,
    locale,
    !activeEpisode || locale === 'ar' || locale === 'en'
  );

  // Live translation batch for visible catalog cards' synopses in non-ar/en locales
  const catalogBatch = useMemo(() => {
    if (activeEpisode || locale === 'ar' || locale === 'en') return [];
    return pageItems.map((ep) => ep.synopsisEn);
  }, [activeEpisode, locale, pageItems]);

  const translatedCatalog = useLiveTranslatedBatch(
    catalogBatch,
    locale,
    Boolean(activeEpisode) || locale === 'ar' || locale === 'en'
  );

  const openEpisode = (ep: QuranCinemaEpisode) => {
    setSelectedId(ep.id);
    setActivePart(1);
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleMarkWatched = (epId: string) => {
    if (watchedIds.includes(epId)) return;
    setWatchedIds((prev) => [...prev, epId]);
    onEarnStars?.(2);
    if (loadWorshipPrefs().soundEnabled) {
      playCompletionChime();
    }
  };

  const seriesLabel = (s: Exclude<QuranCinemaSeries, 'all'>) => {
    if (s === 'animals') return ui.seriesAnimals.replace(/\s*\([^)]*\)/, '');
    if (s === 'humans') return ui.seriesHumans.replace(/\s*\([^)]*\)/, '');
    if (s === 'women') return ui.seriesWomen.replace(/\s*\([^)]*\)/, '');
    if (s === 'wonders') return ui.seriesWonders.replace(/\s*\([^)]*\)/, '');
    if (s === 'clay_prophets') return ui.seriesClayProphets.replace(/\s*\([^)]*\)/, '');
    if (s === 'clay_sahaba') return ui.seriesClaySahaba.replace(/\s*\([^)]*\)/, '');
    if (s === 'habib_allah') return ui.seriesHabibAllah.replace(/\s*\([^)]*\)/, '');
    if (s === 'kaleem_khaleel') return ui.seriesKaleemKhaleel.replace(/\s*\([^)]*\)/, '');
    if (s === 'little_muslim') return ui.seriesLittleMuslim.replace(/\s*\([^)]*\)/, '');
    return ui.seriesMuslimScholars.replace(/\s*\([^)]*\)/, '');
  };

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  // =========================================================================
  // LEVEL 2: INLINE CINEMA THEATER + SCENE-BY-SCENE WRITTEN SCRIPT
  // =========================================================================
  if (activeEpisode) {
    const activeIdx = QURAN_CINEMA_EPISODES.findIndex((e) => e.id === activeEpisode.id);
    const prevEp = activeIdx > 0 ? QURAN_CINEMA_EPISODES[activeIdx - 1] : null;
    const nextEp =
      activeIdx < QURAN_CINEMA_EPISODES.length - 1 ? QURAN_CINEMA_EPISODES[activeIdx + 1] : null;
    const isWatched = watchedIds.includes(activeEpisode.id);

    const currentYoutubeId =
      activePart === 2 && activeEpisode.youtubeIdPart2
        ? activeEpisode.youtubeIdPart2
        : activeEpisode.youtubeId;

    const localizedSynopsis = isAr
      ? activeEpisode.synopsisAr
      : locale === 'en'
        ? activeEpisode.synopsisEn
        : translatedTheater[0] || activeEpisode.synopsisEn;

    const localizedVerse = isAr
      ? activeEpisode.verseAr
      : locale === 'en'
        ? activeEpisode.verseEn
        : translatedTheater[1] || activeEpisode.verseEn;

    const localizedMoral = isAr
      ? activeEpisode.moralAr
      : locale === 'en'
        ? activeEpisode.moralEn
        : translatedTheater[2] || activeEpisode.moralEn;

    const localizedScenes = isAr
      ? activeEpisode.transcriptScenesAr
      : locale === 'en'
        ? activeEpisode.transcriptScenesEn
        : activeEpisode.transcriptScenesEn.map(
            (fallback, i) => translatedTheater[3 + i] || fallback
          );

    const speechSegments: SpeechSegment[] = isAr
      ? [
          {
            kind: 'tts',
            text: `${activeEpisode.title.ar}. ${activeEpisode.synopsisAr}`,
            lang: 'ar',
            style: 'kids',
          },
          {
            kind: 'quran',
            ref: { surah: activeEpisode.surah, fromAyah: activeEpisode.ayah },
          },
          {
            kind: 'tts',
            text: `${activeEpisode.transcriptScenesAr.join(' ')} العبرة من الحلقة: ${activeEpisode.moralAr}`,
            lang: 'ar',
            style: 'kids',
          },
        ]
      : [
          {
            kind: 'tts',
            text: `${activeEpisode.title[locale] || activeEpisode.title.en}. ${localizedSynopsis}`,
            lang: locale,
            style: 'kids',
          },
          {
            kind: 'quran',
            ref: { surah: activeEpisode.surah, fromAyah: activeEpisode.ayah },
          },
          {
            kind: 'tts',
            text: `${localizedScenes.join(' ')} ${localizedMoral}`,
            lang: locale,
            style: 'kids',
          },
        ];

    return (
      <div ref={topRef} className="space-y-5 animate-fadeIn">
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
          >
            <PrevIcon className="w-4 h-4 shrink-0" />
            <span>{ui.backToCatalog}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
              {formatDigits(activeEpisode.order, isAr)} /{' '}
              {formatDigits(QURAN_CINEMA_EPISODES.length, isAr)}
            </span>
            <ShareDirectLinkButton
              route={{
                view: 'encyclopedia',
                slug: 'buds',
                branchId: `quran-cinema:${activeEpisode.id}`,
              }}
              title={activeEpisode.title[locale] || activeEpisode.title.ar}
              variant="surface"
              compact
            />
          </div>
        </div>

        {/* Theater Header + Part Switcher */}
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[var(--zahed-midnight)] via-[var(--zahed-petrol)] to-[#123d46] text-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {seriesLabel(activeEpisode.series)} · {ui.azharBadge}
                </span>
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {activeEpisode.youtubeIdPart2 && (
                  <div className="inline-flex rounded-lg bg-white/12 p-0.5">
                    <button
                      type="button"
                      onClick={() => setActivePart(1)}
                      className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        activePart === 1
                          ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                          : 'text-white/90 hover:bg-white/10'
                      }`}
                    >
                      {ui.part1Label}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePart(2)}
                      className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        activePart === 2
                          ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                          : 'text-white/90 hover:bg-white/10'
                      }`}
                    >
                      {ui.part2Label}
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowCaptions((v) => !v)}
                  className="px-2.5 py-1.5 rounded-lg bg-white/12 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Subtitles className="w-3.5 h-3.5 shrink-0" />
                  <span>{showCaptions ? ui.captionsOn : ui.captionsOff}</span>
                </button>
              </div>
            </div>

            <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
              {activeEpisode.title[locale] || activeEpisode.title.ar}
            </h3>
          </div>

          {/* Direct Inline Embedded YouTube Player (No external redirect) */}
          <div className="relative aspect-video w-full bg-black">
            <iframe
              key={`${activeEpisode.id}-p${activePart}`}
              src={getQuranCinemaEmbedUrl(currentYoutubeId, true)}
              title={activeEpisode.title[locale] || activeEpisode.title.ar}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          {/* Live Translated Subtitle / Summary Strip directly below video */}
          {showCaptions && (
            <div className="px-4 sm:px-5 py-3.5 bg-[var(--zahed-midnight)] text-[var(--zahed-ivory)] border-t border-white/10 space-y-1">
              <p className="text-xs sm:text-sm leading-relaxed text-white/95">
                {localizedSynopsis}
              </p>
              <p className="text-xs font-bold text-[var(--zahed-gold)]">
                ★ {localizedMoral}
              </p>
            </div>
          )}

          {/* Action Row: Mark Watched + Voice Reader + Matching Illustrated Book */}
          <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleMarkWatched(activeEpisode.id)}
                disabled={isWatched}
                className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors ${
                  isWatched
                    ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 cursor-default'
                    : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-95 cursor-pointer shadow-sm'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{isWatched ? ui.alreadyWatched : ui.markWatched}</span>
              </button>

              <SpeakArabicButton
                id={`kids_cinema_${activeEpisode.id}_${locale}`}
                textAr={`${activeEpisode.title.ar}. ${activeEpisode.synopsisAr}`}
                segments={speechSegments}
                speechLang={locale}
                voiceStyle="kids"
              />
            </div>

            {activeEpisode.illustratedStoryId && onOpenIllustratedStory && (
              <button
                type="button"
                onClick={() => onOpenIllustratedStory(activeEpisode.illustratedStoryId!)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                <span>{ui.readIllustratedBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Quranic Verse & Sheikh Muhammad Jibril Audio + Tafsir Button */}
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[var(--accent-secondary)]">
              {ui.verseLabel} —{' '}
              {isAr ? activeEpisode.surahNameAr : activeEpisode.surahNameEn} (
              {formatDigits(activeEpisode.surah, isAr)}:
              {formatDigits(activeEpisode.ayah, isAr)})
            </span>
            <QuranVerseTafsirButton
              surah={activeEpisode.surah}
              ayah={activeEpisode.ayah}
              surahNameAr={activeEpisode.surahNameAr}
              surahNameEn={activeEpisode.surahNameEn}
              arabicText={activeEpisode.verseAr}
              fallbackTranslationEn={activeEpisode.verseEn}
            />
          </div>
          <p
            dir="rtl"
            className="font-quran text-xl sm:text-2xl leading-[2.1] text-[var(--text-primary)]"
          >
            ﴿ {activeEpisode.verseAr} ﴾
          </p>
          {!isAr && (
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              “{localizedVerse}”
            </p>
          )}
        </div>

        {/* Full Scene-by-Scene Written Script & 9-Language Translation */}
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
            <div className="space-y-1">
              <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
                <Languages className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
                <span>{ui.scriptHeading}</span>
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {ui.scriptSubnote}
              </p>
            </div>

            {!isAr && (
              <button
                type="button"
                onClick={() => setShowDualArabic((v) => !v)}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] cursor-pointer"
              >
                {showDualArabic ? ui.dualLangOn : ui.dualLangOff}
              </button>
            )}
          </div>

          <ol className="space-y-3">
            {localizedScenes.map((sceneText, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3.5 sm:p-4 space-y-2"
              >
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    {formatDigits(idx + 1, isAr)}
                  </span>
                  <div className="space-y-1.5 flex-1">
                    <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                      {sceneText}
                    </p>
                    {!isAr && showDualArabic && activeEpisode.transcriptScenesAr[idx] && (
                      <p
                        dir="rtl"
                        className="text-sm text-[var(--text-secondary)] leading-relaxed pt-1.5 border-t border-[var(--border-hairline)]/70"
                      >
                        {activeEpisode.transcriptScenesAr[idx]}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          {/* Golden Moral Box */}
          <div className="rounded-xl border border-[var(--zahed-gold)]/50 bg-[var(--zahed-gold)]/10 p-4 space-y-1">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <span>{ui.moralLabel}</span>
            </div>
            <p className="font-editorial text-base font-bold text-[var(--text-primary)] leading-relaxed">
              {localizedMoral}
            </p>
          </div>
        </div>

        {/* Previous / Next Episode Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <button
            type="button"
            disabled={!prevEp}
            onClick={() => prevEp && openEpisode(prevEp)}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-[var(--zahed-gold)]"
          >
            <PrevIcon className="w-4 h-4 shrink-0" />
            <span>{prevEp ? prevEp.title[locale] || prevEp.title.ar : ui.prevEpisode}</span>
          </button>

          <button
            type="button"
            disabled={!nextEp}
            onClick={() => nextEp && openEpisode(nextEp)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95"
          >
            <span>{nextEp ? nextEp.title[locale] || nextEp.title.ar : ui.nextEpisode}</span>
            <NextIcon className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1: PAGINATED 24-EPISODE RAMADAN CINEMA CATALOG
  // =========================================================================
  return (
    <div ref={topRef} className="space-y-5">
      {/* Header Card */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-gradient-to-br from-[var(--zahed-midnight)] via-[var(--zahed-petrol)] to-[#123d46] text-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <Film className="w-4 h-4 shrink-0" />
              <span>{ui.kicker}</span>
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
              {ui.heading}
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">{ui.subtitle}</p>
          </div>

          <div className="rounded-xl bg-white/12 px-3.5 py-2.5 text-center shrink-0">
            <div className="text-lg font-bold text-[var(--zahed-gold)] tabular-nums inline-flex items-center gap-1">
              <Star className="w-4 h-4 fill-current" />
              <span>
                {formatDigits(watchedIds.length, isAr)} /{' '}
                {formatDigits(QURAN_CINEMA_EPISODES.length, isAr)}
              </span>
            </div>
            <div className="text-[11px] text-white/80">{ui.watchedCount}</div>
          </div>
        </div>

        {/* Series Filter Bar & Search */}
        <div className="flex flex-col gap-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1.5">
            {(
              [
                ['all', ui.seriesAll],
                ['animals', ui.seriesAnimals],
                ['humans', ui.seriesHumans],
                ['women', ui.seriesWomen],
                ['wonders', ui.seriesWonders],
                ['clay_prophets', ui.seriesClayProphets],
                ['clay_sahaba', ui.seriesClaySahaba],
                ['habib_allah', ui.seriesHabibAllah],
                ['kaleem_khaleel', ui.seriesKaleemKhaleel],
                ['little_muslim', ui.seriesLittleMuslim],
                ['muslim_scholars', ui.seriesMuslimScholars],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSeriesFilter(key)}
                className={`min-h-[38px] min-w-0 px-2.5 py-1.5 rounded-xl text-xs font-bold text-center leading-tight transition-colors cursor-pointer ${
                  key === 'all' ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  seriesFilter === key
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] shadow-sm'
                    : 'bg-white/12 text-white/90 hover:bg-white/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative sm:max-w-md">
            <Search className="w-4 h-4 text-white/65 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[38px] ps-9 pe-3 rounded-xl bg-white/12 border border-white/15 text-xs sm:text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-[var(--zahed-gold)]"
            />
          </div>
        </div>
      </div>

      {/* Episode Grid */}
      {pageItems.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {ui.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pageItems.map((ep, idx) => {
            const isWatched = watchedIds.includes(ep.id);
            const cardSynopsis = isAr
              ? ep.synopsisAr
              : locale === 'en'
                ? ep.synopsisEn
                : translatedCatalog[idx] || ep.synopsisEn;
            const thumbFailed = failedThumbs[ep.id];

            return (
              <article
                key={ep.id}
                onClick={() => openEpisode(ep)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openEpisode(ep);
                  }
                }}
                className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] overflow-hidden flex flex-col cursor-pointer transition-all hover:shadow-md text-start"
              >
                {/* Thumbnail with Graceful Fallback */}
                <div className="relative aspect-video w-full bg-gradient-to-br from-[var(--zahed-midnight)] to-[var(--zahed-petrol)] overflow-hidden">
                  {!thumbFailed ? (
                    <img
                      src={getQuranCinemaPosterUrl(ep.youtubeId)}
                      alt={ep.title[locale] || ep.title.ar}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedThumbs((prev) => ({ ...prev, [ep.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-white/90">
                      <Film className="w-10 h-10 text-[var(--zahed-gold)] mb-2" />
                      <span className="font-editorial text-sm font-bold">
                        {ep.title[locale] || ep.title.ar}
                      </span>
                    </div>
                  )}

                  {/* Center Play Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ms-0.5" />
                    </span>
                  </div>

                  {/* Episode Number & Completion Mark */}
                  <div className="absolute bottom-2 inset-x-2.5 flex items-center justify-between text-[11px] font-bold text-white">
                    <span className="bg-black/65 px-2 py-0.5 rounded-md tabular-nums">
                      #{formatDigits(ep.order, isAr)} · {seriesLabel(ep.series)}
                    </span>
                    {isWatched ? (
                      <span className="bg-emerald-600/90 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> ★
                      </span>
                    ) : ep.youtubeIdPart2 ? (
                      <span className="bg-[var(--zahed-midnight)]/85 text-[var(--zahed-gold)] px-2 py-0.5 rounded-md">
                        {ui.twoPartsTag}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                      {isAr ? ep.surahNameAr : ep.surahNameEn} ({formatDigits(ep.surah, isAr)}:
                      {formatDigits(ep.ayah, isAr)})
                    </div>
                    <h4 className="font-editorial text-base font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)]">
                      {ep.title[locale] || ep.title.ar}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                      {cardSynopsis}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span className="inline-flex items-center gap-1">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{ui.watchEpisode}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-secondary)]">
                      <Languages className="w-3.5 h-3.5" />
                      <span>9</span>
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] disabled:opacity-40 cursor-pointer hover:border-[var(--zahed-gold)] inline-flex items-center gap-1"
          >
            <PrevIcon className="w-4 h-4" />
          </button>

          <span className="text-xs font-bold text-[var(--text-secondary)] px-2 tabular-nums">
            {ui.pageLabel} {formatDigits(safePage, isAr)} / {formatDigits(totalPages, isAr)}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] disabled:opacity-40 cursor-pointer hover:border-[var(--zahed-gold)] inline-flex items-center gap-1"
          >
            <NextIcon className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
