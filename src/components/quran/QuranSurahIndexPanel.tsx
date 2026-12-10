import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QURAN_SURAHS } from '../../data/quranSurahRegistry';
import { normalizeArabicText } from '../../lib/arabicSearch';

interface QuranSurahIndexPanelProps {
  onSelectSurah: (surahNumber: number) => void;
}

export const QuranSurahIndexPanel: React.FC<QuranSurahIndexPanelProps> = ({ onSelectSurah }) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'makki' | 'madani'>('all');

  const filtered = useMemo(() => {
    const q = normalizeArabicText(query).toLowerCase();
    return QURAN_SURAHS.filter((s) => {
      if (filterType !== 'all' && s.revelationType !== filterType) return false;
      if (!q) return true;
      const hay = normalizeArabicText(`${s.number} ${s.nameAr} ${s.nameEn}`).toLowerCase();
      return hay.includes(q);
    });
  }, [query, filterType]);

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
            <span>{isAr ? 'فهرس سور القرآن الكريم (١١٤ سورة)' : 'Index of the 114 Noble Surahs'}</span>
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            {isAr
              ? 'ابحث بالاسم أو الرقم أو صفّ حسب المكي والمدني واضغط على أي سورة لفتحها مباشرة في المصحف.'
              : 'Search by name or number, filter Makki/Madani, and tap any Surah to open it immediately in the Mushaf.'}
          </p>
        </div>
        <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums shrink-0">
          {filtered.length} / 114
        </span>
      </div>

      {/* Search + Makki/Madani Filter Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? 'ابحث باسم السورة أو رقمها (مثال: الكهف، ٣٦)...' : 'Search Surah name or number (e.g. Al-Kahf, 36)...'}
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
              className={`min-h-[34px] px-3 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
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

      {/* 114-Surah Clean Compact Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {filtered.map((surah) => (
          <button
            key={surah.number}
            type="button"
            onClick={() => onSelectSurah(surah.number)}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] p-3 text-start flex items-center gap-2.5 transition-colors cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
              {surah.number}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                {isAr ? `سورة ${surah.nameAr}` : surah.nameEn}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] tabular-nums truncate">
                {surah.ayahCount} {isAr ? 'آية' : 'Ayahs'} ·{' '}
                {surah.revelationType === 'makki'
                  ? isAr
                    ? 'مكية'
                    : 'Makki'
                  : isAr
                    ? 'مدنية'
                    : 'Madani'}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
