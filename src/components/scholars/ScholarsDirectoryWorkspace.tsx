import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Library,
  Scale,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { pickLoc8 } from '../../data/scholarsHelpers';
import {
  getTotalScholarChaptersCount,
  loadScholarReadChapters,
  SCHOLAR_CATEGORIES,
  SCHOLARS_ENCYCLOPEDIAS,
} from '../../data/scholarsRegistry';
import { SCHOLARS_UI_I18N } from '../../data/scholarsUiI18n';
import type { AppLocale } from '../../i18n/languages';
import type { ScholarCategoryId } from '../../types/scholars';
import { PageBriefTipCard } from '../common/PageBriefTipCard';
import { ScholarsComparisonPanel } from './ScholarsComparisonPanel';

const DIRECTORY_MODE_TABS: Record<AppLocale, { directory: string; compare: string }> = {
  ar: { directory: 'موسوعات كبار العلماء', compare: 'مقارنة الآراء والمنهج' },
  en: { directory: 'Grand Scholars Directory', compare: 'Compare Scholars' },
  es: { directory: 'Enciclopedias de Sabios', compare: 'Comparar Sabios' },
  fr: { directory: 'Annuaire des Savants', compare: 'Comparer les Savants' },
  nl: { directory: 'Overzicht Geleerden', compare: 'Vergelijk Geleerden' },
  de: { directory: 'Gelehrten-Verzeichnis', compare: 'Gelehrte Vergleichen' },
  tr: { directory: 'Büyük Âlimler Rehberi', compare: 'Âlimleri Karşılaştır' },
  id: { directory: 'Direktori Ulama Besar', compare: 'Bandingkan Ulama' },
  it: { directory: 'Elenco Grandi Studiosi', compare: 'Confronta Studiosi' },
};

interface ScholarsDirectoryWorkspaceProps {
  initialMode?: 'directory' | 'compare';
}

export const ScholarsDirectoryWorkspace: React.FC<ScholarsDirectoryWorkspaceProps> = ({
  initialMode = 'directory',
}) => {
  const { locale, navigate } = useApp();
  const isRtl = locale === 'ar';
  const ui = SCHOLARS_UI_I18N[locale] || SCHOLARS_UI_I18N.ar;

  const [viewMode, setViewMode] = useState<'directory' | 'compare'>(initialMode);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ScholarCategoryId | 'all'>('all');
  const [readChapters] = useState<string[]>(() => loadScholarReadChapters());
  const modeTabs = DIRECTORY_MODE_TABS[locale] || DIRECTORY_MODE_TABS.en;

  useEffect(() => {
    setViewMode(initialMode);
  }, [initialMode]);

  const totalChapters = useMemo(() => getTotalScholarChaptersCount(), []);
  const totalVolumes = useMemo(
    () => SCHOLARS_ENCYCLOPEDIAS.reduce((sum, s) => sum + s.volumes.length, 0),
    []
  );

  const readSet = useMemo(() => new Set(readChapters), [readChapters]);
  const readCount = useMemo(() => {
    let count = 0;
    for (const s of SCHOLARS_ENCYCLOPEDIAS) {
      for (const v of s.volumes) {
        for (const c of v.chapters) {
          if (readSet.has(c.id)) count += 1;
        }
      }
    }
    return count;
  }, [readSet]);

  const progressPct = totalChapters > 0 ? Math.round((readCount / totalChapters) * 100) : 0;

  const filteredScholars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SCHOLARS_ENCYCLOPEDIAS.filter((scholar) => {
      if (activeCategory !== 'all' && !scholar.categories.includes(activeCategory)) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        scholar.name.ar,
        scholar.name.en,
        pickLoc8(scholar.name, locale),
        pickLoc8(scholar.epithet, locale),
        pickLoc8(scholar.biography, locale),
        ...scholar.landmarkWorksAr,
        ...scholar.landmarkWorksEn,
        ...scholar.volumes.flatMap((v) => [
          pickLoc8(v.title, locale),
          ...v.chapters.flatMap((c) => [pickLoc8(c.title, locale), ...c.keywords]),
        ]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery, locale]);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-5" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Compact Refined Emerald Header */}
      <section className="rounded-2xl bg-[var(--zahed-petrol)] text-white px-4 py-4 sm:px-6 sm:py-5 border border-[var(--zahed-gold)]/25 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wide text-[var(--zahed-gold-soft)]">
              {ui.sectionKicker}
            </p>
            <h2 className="mt-0.5 text-lg sm:text-2xl font-bold leading-snug text-white">
              {ui.sectionTitle}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-white/85 leading-relaxed max-w-3xl">
              {ui.sectionSubtitle}
            </p>
          </div>
          <div className="shrink-0 flex flex-col sm:items-end gap-1.5 border-t sm:border-t-0 border-white/15 pt-2.5 sm:pt-0">
            <div className="text-xs font-bold text-[var(--zahed-gold-soft)] whitespace-nowrap">
              {SCHOLARS_ENCYCLOPEDIAS.length} · {totalVolumes} {ui.volumesLabel} · {totalChapters}{' '}
              {ui.chaptersLabel}
            </div>
            <div className="w-full sm:w-44">
              <div className="flex items-center justify-between text-[11px] text-white/80 mb-1">
                <span>{ui.readingProgressLabel}</span>
                <span className="font-bold text-white">
                  {readCount}/{totalChapters} ({progressPct}%)
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--zahed-gold)] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageBriefTipCard
        pageKey="scholars_directory"
        titleAr="مكتبة كبار العلماء والمقارنة المنهجية"
        titleEn="Grand Scholars Library & Methodology Comparison"
        bodyAr="تصفّح ١٣ موسوعة أزهرية كاملة بالمجلدات والأدلة، أو اضغط «مقارنة الآراء والمنهج» لمقارنة أي عالمَين جنباً إلى جنب في العقيدة والفقه والتفسير."
        bodyEn="Browse 13 complete Al-Azhar scholar encyclopedias or tap Compare Scholars to inspect two scholars side-by-side."
      />

      {/* Mode Switch: 13 Encyclopedias Directory | Side-by-Side Comparison */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border-2 border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-1.5">
        <button
          type="button"
          onClick={() => {
            setViewMode('directory');
            navigate({ view: 'encyclopedia', slug: 'library' });
          }}
          className={`min-h-[40px] px-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
            viewMode === 'directory'
              ? 'bg-[var(--zahed-petrol)] text-white shadow-xs'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Library className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {modeTabs.directory} ({SCHOLARS_ENCYCLOPEDIAS.length})
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            setViewMode('compare');
            navigate({ view: 'encyclopedia', slug: 'library', branchId: 'compare' });
          }}
          className={`min-h-[40px] px-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
            viewMode === 'compare'
              ? 'bg-[var(--zahed-petrol)] text-white shadow-xs'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Scale className="w-4 h-4 shrink-0" />
          <span className="truncate">{modeTabs.compare}</span>
        </button>
      </div>

      {viewMode === 'compare' ? (
        <ScholarsComparisonPanel />
      ) : (
        <>
          {/* Search & Category Filters */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 sm:p-4 space-y-3">
        <div className="relative">
          <Search
            className={`w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 ${
              isRtl ? 'right-3.5' : 'left-3.5'
            }`}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={ui.searchDirectoryPlaceholder}
            className={`w-full min-h-[42px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)] ${
              isRtl ? 'pr-10 pl-9' : 'pl-10 pr-9'
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={ui.resetSearch}
              className={`absolute top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer ${
                isRtl ? 'left-2.5' : 'right-2.5'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`min-h-[36px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors border ${
              activeCategory === 'all'
                ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)]'
                : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--zahed-gold)]'
            }`}
          >
            {ui.allCategories} ({SCHOLARS_ENCYCLOPEDIAS.length})
          </button>
          {SCHOLAR_CATEGORIES.map((catId) => {
            const active = activeCategory === catId;
            return (
              <button
                key={catId}
                type="button"
                onClick={() => setActiveCategory(catId)}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors border ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                {ui.categories[catId]}
              </button>
            );
          })}
        </div>
      </section>

      {/* 12-Scholar Editorial Grid */}
      {filteredScholars.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center space-y-3">
          <Library className="w-8 h-8 mx-auto text-[var(--text-muted)]" />
          <p className="text-sm font-semibold text-[var(--text-primary)]">{ui.noSearchResults}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold cursor-pointer"
          >
            {ui.resetSearch}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredScholars.map((scholar, idx) => {
            const scholarChapters = scholar.volumes.reduce((sum, v) => sum + v.chapters.length, 0);
            const scholarRead = scholar.volumes.reduce(
              (sum, v) => sum + v.chapters.filter((c) => readSet.has(c.id)).length,
              0
            );
            const orderStr = String(idx + 1).padStart(2, '0');
            const classicalIds = new Set(['nawawi', 'abu-hamid-ghazali']);
            const rawDisplayName = pickLoc8(scholar.name, locale);
            const displayName =
              locale === 'ar' &&
              !rawDisplayName.startsWith('فضيلة ') &&
              !classicalIds.has(scholar.id)
                ? `فضيلة ${rawDisplayName}`
                : rawDisplayName;

            return (
              <article
                key={scholar.id}
                onClick={() => navigate({ view: 'scholar', scholarId: scholar.id })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate({ view: 'scholar', scholarId: scholar.id });
                  }
                }}
                className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 flex flex-col justify-between gap-3 cursor-pointer transition-all shadow-xs hover:shadow-md"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold-soft)] border border-[var(--zahed-gold)]/40 flex items-center justify-center shrink-0 font-bold text-lg shadow-xs">
                    {isRtl ? scholar.monogramAr : scholar.monogramLatin}
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                      {orderStr} · {ui.categories[scholar.primaryCategory]}
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] transition-colors">
                      {displayName}
                    </h3>
                    <div className="text-[11px] text-[var(--text-muted)] flex flex-wrap items-center gap-x-2 gap-y-0.5 pt-0.5">
                      <span className="font-semibold text-[var(--text-secondary)]">
                        {scholar.volumes.length} {ui.volumesLabel} · {scholarChapters}{' '}
                        {ui.chaptersLabel}
                      </span>
                      {scholarRead > 0 && (
                        <>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-3 h-3" />
                            {scholarRead}/{scholarChapters}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Action Row */}
                <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{ui.openEncyclopediaBtn}</span>
                  </span>
                  <ArrowIcon className="w-4 h-4 text-[var(--zahed-gold)] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 shrink-0" />
                </div>
              </article>
            );
          })}
        </div>
      )}
        </>
      )}

      {/* Al-Azhar Accreditation & Extensibility Footer Card */}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-700/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">{ui.azharSealTitle}</h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {ui.azharSealBody}
            </p>
            <p className="text-[11px] font-semibold text-[var(--zahed-gold)] pt-0.5">
              {ui.extensibleNote}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
