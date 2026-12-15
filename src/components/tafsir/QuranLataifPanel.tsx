import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Search, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  LATAIF_UI_9,
  QURAN_LATAIF_FACTS,
  type QuranLataifCategory,
  type QuranLataifItem,
} from '../../data/quranLataifData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

const CATEGORY_ORDER: QuranLataifCategory[] = [
  'surah_wonders',
  'numbers_structure',
  'sajdahs_revelation',
  'prophets_beings',
  'virtues_names',
];

const PAGE_SIZE = 12;

function normalizeLataifQuery(raw: string): string {
  return normalizeArabicText(raw)
    .replace(/\bالصوره\b|\bالصورة\b/g, 'السوره')
    .replace(/\bصوره\b|\bصورة\b/g, 'سوره')
    .replace(/\bبسملتين\b/g, 'بسملتين بسملتان البسملة مرتين')
    .trim();
}

export const QuranLataifPanel: React.FC = () => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = LATAIF_UI_9[locale] || LATAIF_UI_9.en;

  const [category, setCategory] = useState<QuranLataifCategory | 'all'>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = normalizeLataifQuery(search);
    const tokens = q.split(/\s+/).filter((t) => t.length >= 2);
    return QURAN_LATAIF_FACTS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      const haystack = normalizeArabicText(
        [
          item.questionAr,
          item.questionEn,
          item.answerAr,
          item.answerEn,
          item.detailAr,
          item.detailEn,
          ...item.keywords,
        ].join(' ')
      );
      if (haystack.includes(normalizeArabicText(search))) return true;
      return tokens.some((tok) => haystack.includes(tok));
    });
  }, [category, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  // Live 9-language translation for the visible page when locale is non-Arabic/non-English
  const batchSource = useMemo(() => {
    if (locale === 'ar' || locale === 'en') return [];
    const out: string[] = [];
    for (const item of pageItems) {
      out.push(item.questionEn, item.answerEn, item.detailEn);
    }
    return out;
  }, [locale, pageItems]);

  const translatedBatch = useLiveTranslatedBatch(
    batchSource,
    locale,
    locale === 'ar' || locale === 'en'
  );

  const getLocalizedItem = (item: QuranLataifItem, idx: number) => {
    if (isAr) {
      return {
        question: item.questionAr,
        answer: item.answerAr,
        detail: item.detailAr,
        verseRef: item.verseRefAr,
      };
    }
    if (locale === 'en') {
      return {
        question: item.questionEn,
        answer: item.answerEn,
        detail: item.detailEn,
        verseRef: item.verseRefEn,
      };
    }
    const base = idx * 3;
    return {
      question: translatedBatch[base] || item.questionEn,
      answer: translatedBatch[base + 1] || item.answerEn,
      detail: translatedBatch[base + 2] || item.detailEn,
      verseRef: item.verseRefEn,
    };
  };

  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--zahed-gold)]">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{ui.badge}</span>
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
          {ui.title}
        </h2>
        <p className="text-sm text-[var(--zahed-ivory)]/85 max-w-3xl leading-relaxed">
          {ui.subtitle}
        </p>

        {/* Search Input */}
        <div className="pt-1 relative max-w-2xl">
          <Search className="w-4 h-4 text-[var(--zahed-gold)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={ui.searchPlaceholder}
            className="w-full min-h-[44px] ps-10 pe-4 py-2 rounded-xl border border-white/20 bg-[#0b232e] text-white placeholder:text-white/55 text-sm"
          />
        </div>
      </section>

      {/* Category Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setPage(1);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              category === 'all'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-gold)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-gold)]'
            }`}
          >
            {ui.allCategories} ({formatDigits(QURAN_LATAIF_FACTS.length, isAr)})
          </button>
          {CATEGORY_ORDER.map((cat) => {
            const count = QURAN_LATAIF_FACTS.filter((f) => f.category === cat).length;
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-gold)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {ui.categories[cat]} ({formatDigits(count, isAr)})
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold text-[var(--text-muted)]">
          {formatDigits(filtered.length, isAr)} {ui.resultsCount}
        </p>
      </div>

      {/* Q&A Cards Grid */}
      {pageItems.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
          {ui.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pageItems.map((item, idx) => {
            const loc = getLocalizedItem(item, idx);
            const speechText = `${loc.question} ${loc.answer}. ${loc.detail}`;
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-gold-line)] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--accent-secondary)]">
                    <span>{ui.categories[item.category]}</span>
                    {loc.verseRef && (
                      <span className="text-[var(--text-muted)] font-semibold">
                        {loc.verseRef}
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {loc.question}
                  </h3>

                  <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] px-4 py-3">
                    <p className="text-sm sm:text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-relaxed">
                      {loc.answer}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {loc.detail}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
                  <SpeakArabicButton
                    id={`lataif_${item.id}_${locale}`}
                    textAr={speechText}
                    segments={(() => {
                      const segs: SpeechSegment[] = [
                        { kind: 'tts', text: speechText, lang: locale, style: 'scholar' },
                      ];
                      if (item.surahNumber && item.ayahNumber) {
                        segs.push({
                          kind: 'quran',
                          ref: { surah: item.surahNumber, fromAyah: item.ayahNumber },
                        });
                      }
                      return segs;
                    })()}
                    speechLang={locale}
                    voiceStyle="scholar"
                    compact
                  />

                  {item.surahNumber && (
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          sessionStorage.setItem(
                            'zahed_quran_jump_target',
                            JSON.stringify({
                              surah: item.surahNumber,
                              ayah: item.ayahNumber || 1,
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                      <span>{ui.openSurah}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
          >
            <PrevIcon className="w-4 h-4" />
            <span>{isAr ? 'السابق' : 'Prev'}</span>
          </button>

          <span className="px-3 py-2 text-xs font-bold text-[var(--text-secondary)]">
            {formatDigits(safePage, isAr)} / {formatDigits(totalPages, isAr)}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
          >
            <span>{isAr ? 'التالي' : 'Next'}</span>
            <NextIcon className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
