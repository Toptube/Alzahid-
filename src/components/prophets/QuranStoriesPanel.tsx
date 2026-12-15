import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Palette,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  QURAN_STORIES,
  QURAN_STORIES_UI_9,
  type QuranStoryEntry,
} from '../../data/quranStoriesData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

interface QuranStoriesPanelProps {
  initialStoryId?: string | null;
}

export const QuranStoriesPanel: React.FC<QuranStoriesPanelProps> = ({ initialStoryId }) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = QURAN_STORIES_UI_9[locale] || QURAN_STORIES_UI_9.en;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;

  const [openedStoryId, setOpenedStoryId] = useState<string | null>(initialStoryId || null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (initialStoryId) {
      setOpenedStoryId(initialStoryId);
    }
  }, [initialStoryId]);

  const openedStory = useMemo(
    () => (openedStoryId ? QURAN_STORIES.find((s) => s.id === openedStoryId) || null : null),
    [openedStoryId]
  );

  const filteredStories = useMemo(() => {
    const q = normalizeArabicText(search);
    if (!q) return QURAN_STORIES;
    return QURAN_STORIES.filter((s) => {
      const hay = normalizeArabicText(
        [s.titleAr, s.titleEn, s.subtitleAr, s.subtitleEn, s.summaryAr, s.summaryEn, ...s.keywords].join(' ')
      );
      return hay.includes(q);
    });
  }, [search]);

  // Translate directory titles/subtitles for non-ar/en locales
  const dirBatchSource = useMemo(() => {
    if (locale === 'ar' || locale === 'en' || openedStory) return [];
    const arr: string[] = [];
    for (const s of filteredStories) {
      arr.push(s.titleEn, s.subtitleEn, s.surahRefEn);
    }
    return arr;
  }, [locale, filteredStories, openedStory]);
  const dirTranslated = useLiveTranslatedBatch(
    dirBatchSource,
    locale,
    locale === 'ar' || locale === 'en' || Boolean(openedStory)
  );

  // Translate opened story full content for non-ar/en locales
  const readerBatchSource = useMemo(() => {
    if (!openedStory || locale === 'ar' || locale === 'en') return [];
    return [
      openedStory.titleEn,
      openedStory.subtitleEn,
      openedStory.surahRefEn,
      openedStory.quranVerse.translationEn,
      openedStory.summaryEn,
      openedStory.classicalSourceEn,
      ...openedStory.narrativeParagraphsEn,
      ...openedStory.lessonsEn,
    ];
  }, [openedStory, locale]);
  const readerTranslated = useLiveTranslatedBatch(
    readerBatchSource,
    locale,
    !openedStory || locale === 'ar' || locale === 'en'
  );

  const openStory = (story: QuranStoryEntry) => {
    setOpenedStoryId(story.id);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (openedStory) {
    const pCount = openedStory.narrativeParagraphsEn.length;
    const title = isAr
      ? openedStory.titleAr
      : locale === 'en'
        ? openedStory.titleEn
        : readerTranslated[0] || openedStory.titleEn;
    const subtitle = isAr
      ? openedStory.subtitleAr
      : locale === 'en'
        ? openedStory.subtitleEn
        : readerTranslated[1] || openedStory.subtitleEn;
    const surahRef = isAr
      ? openedStory.surahRefAr
      : locale === 'en'
        ? openedStory.surahRefEn
        : readerTranslated[2] || openedStory.surahRefEn;
    const verseTranslation =
      locale === 'en'
        ? openedStory.quranVerse.translationEn
        : readerTranslated[3] || openedStory.quranVerse.translationEn;
    const summary = isAr
      ? openedStory.summaryAr
      : locale === 'en'
        ? openedStory.summaryEn
        : readerTranslated[4] || openedStory.summaryEn;
    const sourceText = isAr
      ? openedStory.classicalSourceAr
      : locale === 'en'
        ? openedStory.classicalSourceEn
        : readerTranslated[5] || openedStory.classicalSourceEn;
    const paragraphs = isAr
      ? openedStory.narrativeParagraphsAr
      : locale === 'en'
        ? openedStory.narrativeParagraphsEn
        : openedStory.narrativeParagraphsEn.map((p, i) => readerTranslated[6 + i] || p);
    const lessons = isAr
      ? openedStory.lessonsAr
      : locale === 'en'
        ? openedStory.lessonsEn
        : openedStory.lessonsEn.map((l, i) => readerTranslated[6 + pCount + i] || l);

    const speechSegments: SpeechSegment[] = [
      { kind: 'tts', text: `${title}. ${summary}`, lang: locale, style: 'scholar' },
      { kind: 'quran', ref: { surah: openedStory.surahNumber, fromAyah: openedStory.ayahNumber } },
      {
        kind: 'tts',
        text: `${paragraphs.join(' ')} ${ui.keyLessons}: ${lessons.join('. ')}`,
        lang: locale,
        style: 'scholar',
      },
    ];

    const currentIdx = QURAN_STORIES.findIndex((s) => s.id === openedStory.id);
    const prevStory = currentIdx > 0 ? QURAN_STORIES[currentIdx - 1] : null;
    const nextStory =
      currentIdx >= 0 && currentIdx < QURAN_STORIES.length - 1
        ? QURAN_STORIES[currentIdx + 1]
        : null;

    return (
      <article className="space-y-5">
        {/* Top Navigation Bar */}
        <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setOpenedStoryId(null)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
          >
            <BackArrow className="w-4 h-4" />
            <span>{ui.backToStories}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <ShareDirectLinkButton
              route={{ view: 'encyclopedia', slug: 'prophets', branchId: `story:${openedStory.id}` }}
              title={isAr ? openedStory.titleAr : openedStory.titleEn}
              variant="surface"
              compact
            />
            <button
              type="button"
              onClick={() =>
                queueStudioCardAndNavigate(
                  {
                    kicker: isAr ? openedStory.titleAr : openedStory.titleEn,
                    mainText: isAr
                      ? openedStory.quranVerse.arabicText
                      : openedStory.quranVerse.translationEn,
                    source: isAr
                      ? openedStory.quranVerse.referenceAr
                      : openedStory.quranVerse.referenceEn,
                    isQuranText: isAr,
                    lockedContent: true,
                  },
                  navigate
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              <span>{ui.studioCard}</span>
            </button>
          </div>
        </div>

        {/* Hero Card */}
        <header className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--zahed-gold)]">
            <span>
              {formatDigits(openedStory.order, isAr)} / {formatDigits(QURAN_STORIES.length, isAr)} ·{' '}
              {surahRef}
            </span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">{title}</h2>
          <p className="text-sm sm:text-base text-[var(--zahed-ivory)]/85 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <SpeakArabicButton
              id={`quran_story_${openedStory.id}_${locale}`}
              textAr={`${title}. ${summary} ${paragraphs.join(' ')}`}
              segments={speechSegments}
              speechLang={locale}
              voiceStyle="scholar"
            />
            <button
              type="button"
              onClick={() => {
                try {
                  sessionStorage.setItem(
                    'zahed_quran_jump_target',
                    JSON.stringify({
                      surah: openedStory.surahNumber,
                      ayah: openedStory.ayahNumber || 1,
                      launchMode: 'read_only',
                    })
                  );
                } catch {
                  // ignore storage errors
                }
                navigate({
                  view: 'encyclopedia',
                  slug: 'quran',
                  branchId: 'mushaf',
                });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[var(--zahed-gold)]" />
              <span>{ui.openInMushaf}</span>
            </button>
          </div>
        </header>

        {/* Quranic Verse Block */}
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-3 text-center">
          <p className="text-xs font-bold text-[var(--accent-secondary)]">
            {isAr ? openedStory.quranVerse.referenceAr : openedStory.quranVerse.referenceEn}
          </p>
          <p
            dir="rtl"
            className="font-quran text-2xl sm:text-3xl leading-[2.2] text-[var(--text-primary)]"
          >
            ﴿{openedStory.quranVerse.arabicText}﴾
          </p>
          {!isAr && (
            <p className="text-sm text-[var(--text-secondary)] italic max-w-2xl mx-auto">
              {verseTranslation}
            </p>
          )}
        </section>

        {/* Full Story Narrative */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
          <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-[1.95] border-s-4 border-[var(--zahed-gold)] ps-4">
            {summary}
          </p>

          <div className="space-y-4">
            {paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[var(--text-secondary)] leading-[2.0]"
              >
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* Key Lessons & Classical Source */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[var(--accent-secondary)]" />
            <span>{ui.keyLessons}</span>
          </h3>
          <ul className="space-y-2.5">
            {lessons.map((lesson, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
              >
                <span className="font-bold text-[var(--zahed-gold)] mt-0.5">✦</span>
                <span>{lesson}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
            <span>
              <strong className="text-[var(--text-primary)]">{ui.verifiedSource}:</strong>{' '}
              {sourceText}
            </span>
          </div>
        </section>

        {/* Previous / Next Story Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevStory ? (
            <button
              type="button"
              onClick={() => openStory(prevStory)}
              className="text-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-4 cursor-pointer"
            >
              <span className="text-[11px] font-bold text-[var(--text-muted)] block">
                {isAr ? 'القصة السابقة' : 'Previous Story'}
              </span>
              <span className="font-editorial text-sm font-bold text-[var(--text-primary)]">
                {isAr ? prevStory.titleAr : prevStory.titleEn}
              </span>
            </button>
          ) : (
            <div />
          )}
          {nextStory && (
            <button
              type="button"
              onClick={() => openStory(nextStory)}
              className="text-end rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-4 cursor-pointer"
            >
              <span className="text-[11px] font-bold text-[var(--text-muted)] block">
                {isAr ? 'القصة التالية' : 'Next Story'}
              </span>
              <span className="font-editorial text-sm font-bold text-[var(--text-primary)]">
                {isAr ? nextStory.titleAr : nextStory.titleEn}
              </span>
            </button>
          )}
        </div>
      </article>
    );
  }

  // Directory View of All 16 Stories
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--zahed-gold)]">
          <ScrollText className="w-4 h-4" />
          <span>{ui.badge}</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">{ui.heading}</h2>
        <p className="text-sm text-[var(--zahed-ivory)]/85 max-w-3xl leading-relaxed">
          {ui.subheading}
        </p>

        <div className="pt-1 relative max-w-xl">
          <Search className="w-4 h-4 text-[var(--zahed-gold)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full min-h-[42px] ps-10 pe-4 py-2 rounded-xl border border-white/20 bg-[#0b232e] text-white placeholder:text-white/55 text-sm"
          />
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredStories.map((story, idx) => {
          const title = isAr
            ? story.titleAr
            : locale === 'en'
              ? story.titleEn
              : dirTranslated[idx * 3] || story.titleEn;
          const subtitle = isAr
            ? story.subtitleAr
            : locale === 'en'
              ? story.subtitleEn
              : dirTranslated[idx * 3 + 1] || story.subtitleEn;
          const surahRef = isAr
            ? story.surahRefAr
            : locale === 'en'
              ? story.surahRefEn
              : dirTranslated[idx * 3 + 2] || story.surahRefEn;

          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openStory(story)}
              className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--accent-secondary)]">
                  <span>
                    {formatDigits(story.order, isAr)}. {surahRef}
                  </span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                <span>{ui.readStory}</span>
                <ForwardArrow className="w-4 h-4 shrink-0" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
