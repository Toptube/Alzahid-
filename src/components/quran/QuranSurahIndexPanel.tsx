import React, { useMemo, useState } from 'react';
import { BookOpen, Layers, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QURAN_SURAHS } from '../../data/quranSurahRegistry';
import { normalizeArabicText } from '../../lib/arabicSearch';
import {
  getJuzPageRange,
  getJuzQuarters,
  JUZ_LIST,
  SURAHS,
  toArabicIndicDigits,
} from '../../mushaf/data/quranFallback';

interface QuranSurahIndexPanelProps {
  onSelectSurah: (surahNumber: number) => void;
  onSelectPage?: (pageNumber: number) => void;
}

type IndexBrowseMode = 'surahs' | 'juz' | 'quarters';

const QUARTER_EN_LABELS = [
  '1st Quarter',
  '2nd Quarter',
  '3rd Quarter',
  '4th Quarter',
  '5th Quarter',
  '6th Quarter',
  '7th Quarter',
  '8th Quarter',
];

export const QuranSurahIndexPanel: React.FC<QuranSurahIndexPanelProps> = ({
  onSelectSurah,
  onSelectPage,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [browseMode, setBrowseMode] = useState<IndexBrowseMode>('surahs');
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'makki' | 'madani'>('all');
  const [juzFilter, setJuzFilter] = useState<number>(0);
  const [selectedQuarterJuz, setSelectedQuarterJuz] = useState<number>(1);

  const surahPageLookup = useMemo(() => {
    const map = new Map<number, { startPage: number; endPage: number }>();
    for (const s of SURAHS) {
      map.set(s.id, { startPage: s.startPage, endPage: s.endPage });
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = normalizeArabicText(query).toLowerCase();
    const juzRange = juzFilter > 0 ? getJuzPageRange(juzFilter) : null;
    return QURAN_SURAHS.filter((s) => {
      if (filterType !== 'all' && s.revelationType !== filterType) return false;
      if (juzRange) {
        const bounds = surahPageLookup.get(s.number);
        if (bounds && (bounds.endPage < juzRange.startPage || bounds.startPage > juzRange.endPage)) {
          return false;
        }
      }
      if (!q) return true;
      const hay = normalizeArabicText(`${s.number} ${s.nameAr} ${s.nameEn}`).toLowerCase();
      return hay.includes(q);
    });
  }, [query, filterType, juzFilter, surahPageLookup]);

  const activeQuarters = useMemo(
    () => getJuzQuarters(selectedQuarterJuz),
    [selectedQuarterJuz],
  );

  const jumpToPage = (pageNum: number, fallbackSurahId: number) => {
    if (onSelectPage) {
      onSelectPage(pageNum);
    } else {
      onSelectSurah(fallbackSurahId);
    }
  };

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            {browseMode === 'surahs' ? (
              <BookOpen className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
            ) : (
              <Layers className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
            )}
            <span>
              {isAr
                ? 'فهرس القرآن الكريم (بالسور والأجزاء والأرباع)'
                : 'Quran Index (Surahs, Juz & Quarters)'}
            </span>
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            {isAr
              ? 'اختر طريقة التصفح من القائمة المنسدلة: بالسور (١١٤) أو بالأجزاء (٣٠) أو بالأرباع للانتقال المباشر في المصحف.'
              : 'Choose how to browse from the dropdown: by Surah (114), by Juz (30), or by Juz Quarters to jump straight into the Mushaf.'}
          </p>
        </div>

        {/* Unified Browse Mode Dropdown */}
        <select
          value={browseMode}
          onChange={(e) => setBrowseMode(e.target.value as IndexBrowseMode)}
          aria-label={isAr ? 'تصفية الفهرس حسب' : 'Browse index by'}
          className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--zahed-gold)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] focus:outline-none cursor-pointer shrink-0"
        >
          <option value="surahs">
            {isAr ? 'الفهرس بالسور (١١٤ سورة)' : 'By Surah (114 Surahs)'}
          </option>
          <option value="juz">
            {isAr ? 'الفهرس بالأجزاء (٣٠ جزءاً)' : 'By Juz (30 Parts)'}
          </option>
          <option value="quarters">
            {isAr ? 'الفهرس بالأرباع (الجزء والربع)' : "By Quarters (Juz & Rub')"}
          </option>
        </select>
      </div>

      {/* Mode 1: Surahs */}
      {browseMode === 'surahs' && (
        <>
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث باسم السورة أو رقمها (مثال: الكهف، ٣٦)...'
                    : 'Search Surah name or number (e.g. Al-Kahf, 36)...'
                }
                className="w-full min-h-[40px] ps-10 pe-9 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={isAr ? 'مسح البحث' : 'Clear search'}
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
              <select
                value={juzFilter}
                onChange={(e) => setJuzFilter(Number(e.target.value))}
                aria-label={isAr ? 'تصفية السور حسب الجزء' : 'Filter Surahs by Juz'}
                className="min-h-[40px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] cursor-pointer flex-1 sm:flex-none"
              >
                <option value={0}>
                  {isAr ? 'كل الأجزاء (٣٠)' : 'All 30 Juz'}
                </option>
                {JUZ_LIST.map((j) => (
                  <option key={j.juzNumber} value={j.juzNumber}>
                    {isAr ? j.nameAr : `Juz ${j.juzNumber}`}
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1 gap-1 shrink-0">
                {(
                  [
                    { id: 'all', labelAr: 'الكل', labelEn: 'All' },
                    { id: 'makki', labelAr: 'مكية', labelEn: 'Makki' },
                    { id: 'madani', labelAr: 'مدنية', labelEn: 'Madani' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilterType(tab.id)}
                    className={`min-h-[32px] px-2.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      filterType === tab.id
                        ? 'bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isAr ? tab.labelAr : tab.labelEn}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {filtered.map((surah) => {
              const bounds = surahPageLookup.get(surah.number);
              return (
                <button
                  key={surah.number}
                  type="button"
                  onClick={() => onSelectSurah(surah.number)}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] p-3 text-start flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-lg bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                    {isAr ? toArabicIndicDigits(surah.number) : surah.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                      {isAr ? `سورة ${surah.nameAr}` : surah.nameEn}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] tabular-nums break-words leading-snug">
                      {isAr ? toArabicIndicDigits(surah.ayahCount) : surah.ayahCount}{' '}
                      {isAr ? 'آية' : 'Ayahs'}
                      {bounds
                        ? ` · ${isAr ? `ص ${toArabicIndicDigits(bounds.startPage)}` : `p.${bounds.startPage}`}`
                        : ''}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Mode 2: 30 Juz */}
      {browseMode === 'juz' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {JUZ_LIST.map((j) => {
            const surah = SURAHS.find((s) => s.id === j.firstSurahId);
            return (
              <div
                key={j.juzNumber}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)] p-3 flex flex-col justify-between gap-2 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => jumpToPage(j.startPage, j.firstSurahId)}
                  className="text-start w-full flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                      {isAr ? j.nameAr : `Juz ${j.juzNumber}`}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                      {isAr
                        ? `يبدأ بسورة ${surah?.nameArabic || ''} (${j.firstVerseKey})`
                        : `Starts at ${surah?.nameSimple || ''} (${j.firstVerseKey})`}
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[var(--zahed-gold)] tabular-nums shrink-0">
                    {isAr ? `ص ${toArabicIndicDigits(j.startPage)}` : `p.${j.startPage}`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedQuarterJuz(j.juzNumber);
                    setBrowseMode('quarters');
                  }}
                  className="w-full py-1.5 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--zahed-gold)] cursor-pointer transition-colors"
                >
                  {isAr ? `تصفح أرباع ${j.nameAr} (٨ أرباع)` : `View 8 Quarters of Juz ${j.juzNumber}`}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Mode 3: Quarters (Rub' of selected Juz) */}
      {browseMode === 'quarters' && (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <select
              value={selectedQuarterJuz}
              onChange={(e) => setSelectedQuarterJuz(Number(e.target.value))}
              aria-label={isAr ? 'اختر الجزء لعرض أرباعه' : 'Select Juz to view its quarters'}
              className="min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] flex-1 cursor-pointer"
            >
              {JUZ_LIST.map((j) => (
                <option key={j.juzNumber} value={j.juzNumber}>
                  {isAr
                    ? `${j.nameAr} — يبدأ ص ${toArabicIndicDigits(j.startPage)}`
                    : `Juz ${j.juzNumber} — starts p.${j.startPage}`}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                const j = JUZ_LIST.find((x) => x.juzNumber === selectedQuarterJuz) || JUZ_LIST[0];
                jumpToPage(j.startPage, j.firstSurahId);
              }}
              className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer shrink-0"
            >
              {isAr ? 'فتح بداية الجزء' : 'Open Juz Start'}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {activeQuarters.map((q) => {
              const surahAtPage =
                SURAHS.find((s) => q.startPage >= s.startPage && q.startPage <= s.endPage) ||
                SURAHS[0];
              return (
                <button
                  key={q.rubNumber}
                  type="button"
                  onClick={() => jumpToPage(q.startPage, surahAtPage.id)}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] p-3 text-start flex flex-col justify-between gap-2 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      {isAr ? q.shortLabelAr : QUARTER_EN_LABELS[q.rubInJuz - 1]}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-0.5 break-words leading-snug">
                      {isAr
                        ? `الحزب ${toArabicIndicDigits(q.hizbNumber)} · سورة ${surahAtPage.nameArabic}`
                        : `Hizb ${q.hizbNumber} · ${surahAtPage.nameSimple}`}
                    </div>
                  </div>
                  <div className="pt-1.5 border-t border-[var(--border-hairline)] text-xs font-bold text-[var(--zahed-gold)] tabular-nums">
                    {isAr ? `صفحة ${toArabicIndicDigits(q.startPage)}` : `Page ${q.startPage}`}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
