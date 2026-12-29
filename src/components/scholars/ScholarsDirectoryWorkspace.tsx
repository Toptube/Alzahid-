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
import { formatDigits } from '../../lib/arabicDigits';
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

  const totalScholars = SCHOLARS_ENCYCLOPEDIAS.length;
  const totalScholarsStr = isRtl ? formatDigits(totalScholars, true) : String(totalScholars);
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
        scholar.signatureQuoteAr,
        scholar.signatureQuoteEn,
        ...scholar.landmarkWorksAr,
        ...scholar.landmarkWorksEn,
        ...scholar.volumes.flatMap((v) => [
          pickLoc8(v.title, locale),
          v.title.ar,
          ...v.chapters.flatMap((c) => [
            pickLoc8(c.title, locale),
            c.title.ar,
            pickLoc8(c.summary, locale),
            ...c.keywords,
          ]),
        ]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery, locale]);

  // Direct chapter-level & book-level search hits for instant navigation
  const directChapterHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const hits: Array<{
      scholarId: string;
      scholarName: string;
      volumeId: string;
      volumeTitle: string;
      chapterId: string;
      chapterTitle: string;
      chapterSummary: string;
    }> = [];
    for (const scholar of SCHOLARS_ENCYCLOPEDIAS) {
      if (activeCategory !== 'all' && !scholar.categories.includes(activeCategory)) continue;
      const scholarName = pickLoc8(scholar.name, locale);
      for (const vol of scholar.volumes) {
        const volumeTitle = pickLoc8(vol.title, locale);
        for (const ch of vol.chapters) {
          const chTitle = pickLoc8(ch.title, locale);
          const chSummary = pickLoc8(ch.summary, locale);
          const hay = [
            scholarName,
            scholar.name.ar,
            volumeTitle,
            vol.title.ar,
            chTitle,
            ch.title.ar,
            chSummary,
            ...ch.keywords,
          ]
            .join(' ')
            .toLowerCase();
          if (hay.includes(q)) {
            hits.push({
              scholarId: scholar.id,
              scholarName,
              volumeId: vol.id,
              volumeTitle,
              chapterId: ch.id,
              chapterTitle: chTitle,
              chapterSummary: chSummary,
            });
          }
          if (hits.length >= 12) return hits;
        }
      }
    }
    return hits;
  }, [searchQuery, activeCategory, locale]);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-5" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Unified Day/Night Scholar Header (Warm Cream in Day Mode, Petrol Emerald in Night Mode) */}
      <section className="rounded-2xl bg-[#F7F2E4] text-[#0F3D2E] dark:bg-[var(--zahed-petrol)] dark:text-white px-4 py-4 sm:px-6 sm:py-5 border border-[#C8A24A]/50 dark:border-[var(--zahed-gold)]/25 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
          <div className="min-w-0">
            <p className="text-[13px] font-bold tracking-wide text-[#7A5208] dark:text-[var(--zahed-gold-soft)]">
              {ui.sectionKicker}
            </p>
            <h2 className="mt-0.5 font-editorial text-xl sm:text-[24px] font-bold leading-[1.5] text-[#0F3D2E] dark:text-white">
              {ui.sectionTitle}
            </h2>
            <p className="mt-1 text-[13px] sm:text-sm text-[#2A4B3E] dark:text-white/85 leading-relaxed max-w-3xl">
              {isRtl
                ? `${totalScholarsStr} موسوعة علمية كاملة بالمجلدات والتصنيفات والأدلة الموثّقة على منهج الأزهر الشريف الوسطي — قابلة للزيادة والتوسّع المستمر.`
                : `${totalScholarsStr} complete multi-volume encyclopedias with structured classifications and authenticated proofs aligned with mainstream Al-Azhar scholarship.`}
            </p>
          </div>
          <div className="shrink-0 flex flex-col sm:items-end gap-1.5 border-t sm:border-t-0 border-[#C8A24A]/35 dark:border-white/15 pt-2.5 sm:pt-0">
            <div className="text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold-soft)] whitespace-nowrap">
              {totalScholarsStr} {isRtl ? 'موسوعة' : 'Encyclopedias'} ·{' '}
              {isRtl ? formatDigits(totalVolumes, true) : totalVolumes} {ui.volumesLabel} ·{' '}
              {isRtl ? formatDigits(totalChapters, true) : totalChapters} {ui.chaptersLabel}
            </div>
            <div className="w-full sm:w-48">
              <div className="flex items-center justify-between text-[13px] text-[#2A4B3E] dark:text-white/85 mb-1">
                <span>{ui.readingProgressLabel}</span>
                <span className="font-bold text-[#0F3D2E] dark:text-white tabular-nums">
                  {readCount}/{totalChapters} ({progressPct}%)
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[#0F3D2E]/15 dark:bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0F3D2E] dark:bg-[var(--zahed-gold)] transition-all duration-300"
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
        bodyAr={`تصفّح ${totalScholarsStr} موسوعة أزهرية كاملة بالمجلدات والأدلة، أو اضغط «مقارنة الآراء والمنهج» لمقارنة أي عالمَين جنباً إلى جنب في العقيدة والفقه والتفسير.`}
        bodyEn={`Browse ${totalScholars} complete Al-Azhar scholar encyclopedias or tap Compare Scholars to inspect two scholars side-by-side.`}
      />

      {/* Mode Switch: Unified Dynamic Count | Side-by-Side Comparison */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl border-2 border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-1.5">
        <button
          type="button"
          onClick={() => {
            setViewMode('directory');
            navigate({ view: 'encyclopedia', slug: 'library' });
          }}
          className={`min-h-[42px] px-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
            viewMode === 'directory'
              ? 'bg-[var(--zahed-petrol)] text-white shadow-xs'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Library className="w-4 h-4 shrink-0" />
          <span className="break-words leading-snug">
            {modeTabs.directory} ({totalScholarsStr})
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            setViewMode('compare');
            navigate({ view: 'encyclopedia', slug: 'library', branchId: 'compare' });
          }}
          className={`min-h-[42px] px-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
            viewMode === 'compare'
              ? 'bg-[var(--zahed-petrol)] text-white shadow-xs'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Scale className="w-4 h-4 shrink-0" />
          <span className="break-words leading-snug">{modeTabs.compare}</span>
        </button>
      </div>

      {viewMode === 'compare' ? (
        <ScholarsComparisonPanel />
      ) : (
        <>
          {/* Unified Live Search (Scholars + Volumes + Direct Chapters) & Category Filters */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 sm:p-4 space-y-3">
            <div className="relative">
              <Search
                className={`w-4 h-4 text-[var(--text-secondary)] absolute top-1/2 -translate-y-1/2 ${
                  isRtl ? 'right-3.5' : 'left-3.5'
                }`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isRtl
                    ? 'ابحث باسم العالِم أو الكتاب أو عنوان الباب والمبحث...'
                    : 'Search scholar, book, or chapter title...'
                }
                className={`w-full min-h-[44px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/75 focus:outline-none focus:border-[var(--zahed-gold)] ${
                  isRtl ? 'pr-10 pl-9' : 'pl-10 pr-9'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={ui.resetSearch}
                  className={`absolute top-1/2 -translate-y-1/2 p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer ${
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
                className={`min-h-[36px] px-3 rounded-xl text-[13px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors border ${
                  activeCategory === 'all'
                    ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                {ui.allCategories} ({totalScholarsStr})
              </button>
              {SCHOLAR_CATEGORIES.map((catId) => {
                const active = activeCategory === catId;
                return (
                  <button
                    key={catId}
                    type="button"
                    onClick={() => setActiveCategory(catId)}
                    className={`min-h-[36px] px-3 rounded-xl text-[13px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors border ${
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

            {/* Direct Chapter-Level Clickable Search Results */}
            {searchQuery.trim().length > 0 && directChapterHits.length > 0 && (
              <div className="pt-2 border-t border-[var(--border-hairline)] space-y-2">
                <div className="flex items-center justify-between text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold)]">
                  <span>
                    {isRtl
                      ? `أبواب ومباحث مطابقة لـ «${searchQuery.trim()}» (${formatDigits(directChapterHits.length, true)})`
                      : `Matching chapters (${directChapterHits.length})`}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {directChapterHits.map((hit) => (
                    <button
                      key={`${hit.scholarId}-${hit.chapterId}`}
                      type="button"
                      onClick={() =>
                        navigate({
                          view: 'scholar',
                          scholarId: hit.scholarId,
                          volumeId: hit.volumeId,
                          chapterId: hit.chapterId,
                        })
                      }
                      className="text-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] px-3.5 py-2.5 transition-colors cursor-pointer flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold-soft)] break-words leading-snug">
                          {hit.scholarName} · {hit.volumeTitle}
                        </div>
                        <div className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                          {hit.chapterTitle}
                        </div>
                      </div>
                      <ArrowIcon className="w-4 h-4 text-[#7A5208] dark:text-[var(--zahed-gold)] shrink-0 mt-1" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Editorial Scholar Cards Grid (Rich Era, Quote Excerpt & 3 Clickable Chapter Links — Zero Monogram Squares) */}
          {filteredScholars.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center space-y-3">
              <Library className="w-8 h-8 mx-auto text-[var(--text-secondary)]" />
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {ui.noSearchResults}
              </p>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredScholars.map((scholar, idx) => {
                const scholarChaptersList = scholar.volumes.flatMap((v) =>
                  v.chapters.map((ch) => ({ volumeId: v.id, ch }))
                );
                const scholarChapters = scholarChaptersList.length;
                const featuredChapters = scholarChaptersList.slice(0, 3);
                const scholarRead = scholarChaptersList.filter(({ ch }) =>
                  readSet.has(ch.id)
                ).length;
                const orderStr = String(idx + 1).padStart(2, '0');
                const classicalIds = new Set(['nawawi', 'abu-hamid-ghazali']);
                const rawDisplayName = pickLoc8(scholar.name, locale);
                const displayName =
                  locale === 'ar' &&
                  !rawDisplayName.startsWith('فضيلة ') &&
                  !classicalIds.has(scholar.id)
                    ? `فضيلة ${rawDisplayName}`
                    : rawDisplayName;
                const eraText = isRtl ? scholar.eraAr : scholar.eraEn;
                const quoteText = isRtl ? scholar.signatureQuoteAr : scholar.signatureQuoteEn;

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
                    className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 sm:p-5 flex flex-col justify-between gap-3.5 cursor-pointer transition-all shadow-xs hover:shadow-md"
                  >
                    <div className="space-y-2.5 min-w-0">
                      {/* Eyebrow: Order · Primary Category · Era/Lifespan */}
                      <div className="flex flex-wrap items-center justify-between gap-1.5 text-[13px]">
                        <span className="font-bold text-[#7A5208] dark:text-[var(--zahed-gold-soft)]">
                          {orderStr} · {ui.categories[scholar.primaryCategory]}
                        </span>
                        <span className="font-semibold text-[var(--text-secondary)]">
                          {eraText}
                        </span>
                      </div>

                      {/* Scholar Name */}
                      <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-[1.45] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] transition-colors">
                        {displayName}
                      </h3>

                      {/* Signature Quote / Scholarly Excerpt */}
                      <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed break-words leading-snug border-s-2 border-[#C8A24A]/65 ps-2.5">
                        {quoteText || pickLoc8(scholar.epithet, locale)}
                      </p>

                      {/* 3 Direct Clickable Chapters */}
                      {featuredChapters.length > 0 && (
                        <div className="pt-1 space-y-1.5">
                          <div className="text-[13px] font-bold text-[var(--text-secondary)]">
                            {isRtl ? 'أبرز الأبواب:' : 'Key Chapters:'}
                          </div>
                          <div className="space-y-1">
                            {featuredChapters.map(({ volumeId, ch }) => (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate({
                                    view: 'scholar',
                                    scholarId: scholar.id,
                                    volumeId,
                                    chapterId: ch.id,
                                  });
                                }}
                                className="w-full text-start px-2.5 py-1.5 rounded-lg bg-[var(--bg-canvas)] hover:bg-[#0F3D2E]/8 dark:hover:bg-white/10 border border-[var(--border-hairline)] hover:border-[var(--zahed-gold)]/70 text-[13px] font-semibold text-[var(--text-primary)] break-words leading-snug transition-colors cursor-pointer flex items-center justify-between gap-2"
                              >
                                <span className="break-words leading-snug">{pickLoc8(ch.title, locale)}</span>
                                <ArrowIcon className="w-3.5 h-3.5 text-[#7A5208] dark:text-[var(--zahed-gold)] shrink-0 opacity-75" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Footer Metadata + CTA */}
                    <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                      <div className="text-[13px] font-semibold text-[var(--text-secondary)] flex items-center gap-1.5">
                        <span>
                          {scholar.volumes.length} {ui.volumesLabel} · {scholarChapters}{' '}
                          {ui.chaptersLabel}
                        </span>
                        {scholarRead > 0 && (
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {scholarRead}/{scholarChapters}
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] shrink-0">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span>{ui.openEncyclopediaBtn}</span>
                        <ArrowIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 shrink-0" />
                      </span>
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
            <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
              {ui.azharSealBody}
            </p>
            <p className="text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold)] pt-0.5">
              {isRtl
                ? `${totalScholarsStr} موسوعة متكاملة حالياً · قابلة لإضافة المزيد من كبار العلماء مستقبلاً`
                : `${totalScholars} complete encyclopedias · Extensible for future scholars`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
