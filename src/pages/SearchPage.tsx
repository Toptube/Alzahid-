import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Compass,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useContent } from '../context/ContentContext';
import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { SCHOLARS_ENCYCLOPEDIAS } from '../data/scholarsRegistry';
import {
  buildExcerptSnippet,
  extractArabicRoot,
  findDidYouMeanSuggestion,
  scoreDocumentAgainstQuery,
  tokenizeNormalized,
  type SearchMatchKind,
} from '../lib/arabicSearch';
import type { EncyclopediaGroupId } from '../types/zahed';
import { EncyclopediaIcon } from '../components/EncyclopediaIcon';

const GROUP_IDS: EncyclopediaGroupId[] = ['islamic', 'human', 'tools'];

const MATCH_KIND_LABELS: Record<SearchMatchKind, { ar: string; en: string }> = {
  exact: { ar: 'مطابقة دقيقة', en: 'Exact Match' },
  normalized: { ar: 'تطبيع عربي', en: 'Normalized Match' },
  root: { ar: 'جذر عربي تقريبي', en: 'Arabic Root Match' },
  fuzzy: { ar: 'تصحيح إملائي تلقائي', en: 'Typo-Tolerant Match' },
};

interface SearchResultItem {
  key: string;
  kind: 'entry' | 'encyclopedia' | 'branch';
  encyclopediaId: string;
  branchId?: string;
  entryId?: string;
  iconKey: string;
  group: EncyclopediaGroupId;
  title: string;
  parentTitle?: string;
  sourceLabel?: string;
  snippet: string;
  score: number;
  matchKind: SearchMatchKind;
}

interface SearchPageProps {
  initialQuery?: string;
}

export const SearchPage: React.FC<SearchPageProps> = ({ initialQuery = '' }) => {
  const { lang, t, navigate } = useApp();
  const { publishedEntries } = useContent();
  const [query, setQuery] = useState(initialQuery);
  const [groupFilter, setGroupFilter] = useState<'all' | EncyclopediaGroupId>('all');
  const [kindFilter, setKindFilter] = useState<'all' | 'entries' | 'structure'>('all');

  const isAr = lang === 'ar';

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  // Build vocabulary for "Did you mean...?" suggestions
  const suggestionVocabulary = useMemo(() => {
    const terms: string[] = [];
    for (const enc of ENCYCLOPEDIAS) {
      terms.push(enc.title.ar, enc.shortTitle.ar, enc.title.en);
      for (const b of enc.branches) {
        terms.push(b.title.ar, ...b.focusTopics.ar);
      }
    }
    for (const entry of publishedEntries) {
      terms.push(entry.titleAr, entry.sourceName, ...(entry.tags || []));
    }
    return terms;
  }, [publishedEntries]);

  const activeRoots = useMemo(() => {
    return tokenizeNormalized(query)
      .map((tok) => extractArabicRoot(tok))
      .filter((r) => r.length >= 3);
  }, [query]);

  const results = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];
    const trimmed = query.trim();

    // 1. Search Published Verified Content Entries (highest priority when matching)
    if (kindFilter === 'all' || kindFilter === 'entries') {
      for (const entry of publishedEntries) {
        const enc = ENCYCLOPEDIA_MAP[entry.encyclopediaId];
        if (!enc) continue;
        if (groupFilter !== 'all' && enc.group !== groupFilter) continue;

        const scored = trimmed
          ? scoreDocumentAgainstQuery(trimmed, {
              title: `${entry.titleAr} ${entry.titleEn || ''}`,
              subtitle: `${entry.summaryAr || ''} ${entry.summaryEn || ''} ${entry.surahNameAr || ''} ${entry.hadithNarrator || ''}`,
              body: `${entry.bodyAr} ${entry.bodyEn || ''}`,
              tags: entry.tags,
              source: `${entry.sourceName} ${entry.sourceAuthor || ''} ${entry.commentatorName || ''}`,
            })
          : { score: 60, matchKind: 'exact' as const, matchedTerms: [] };

        if (scored) {
          items.push({
            key: `entry-${entry.id}`,
            kind: 'entry',
            encyclopediaId: entry.encyclopediaId,
            entryId: entry.id,
            iconKey: enc.iconKey,
            group: enc.group,
            title: isAr ? entry.titleAr : entry.titleEn || entry.titleAr,
            parentTitle: enc.shortTitle[lang],
            sourceLabel: entry.sourceName,
            snippet: buildExcerptSnippet(
              isAr ? entry.summaryAr || entry.bodyAr : entry.summaryEn || entry.bodyEn || entry.bodyAr,
              trimmed,
              190
            ),
            score: scored.score + 25,
            matchKind: scored.matchKind,
          });
        }
      }
    }

    // 2. Search All 21 Encyclopedias & Branches
    if (kindFilter === 'all' || kindFilter === 'structure') {
      for (const enc of ENCYCLOPEDIAS) {
        if (groupFilter !== 'all' && enc.group !== groupFilter) continue;

        const encScored = trimmed
          ? scoreDocumentAgainstQuery(trimmed, {
              title: `${enc.title.ar} ${enc.title.en}`,
              subtitle: `${enc.subtitle.ar} ${enc.subtitle.en}`,
              body: `${enc.mission.ar} ${enc.mission.en}`,
            })
          : { score: 50 - enc.order * 0.1, matchKind: 'exact' as const, matchedTerms: [] };

        if (encScored) {
          items.push({
            key: `enc-${enc.id}`,
            kind: 'encyclopedia',
            encyclopediaId: enc.id,
            iconKey: enc.iconKey,
            group: enc.group,
            title: enc.title[lang],
            snippet: enc.subtitle[lang],
            score: encScored.score,
            matchKind: encScored.matchKind,
          });
        }

        if (trimmed) {
          for (const branch of enc.branches) {
            const branchScored = scoreDocumentAgainstQuery(trimmed, {
              title: `${branch.title.ar} ${branch.title.en}`,
              subtitle: `${branch.summary.ar} ${branch.summary.en}`,
              tags: [...branch.focusTopics.ar, ...branch.focusTopics.en],
            });
            if (branchScored) {
              items.push({
                key: `branch-${enc.id}-${branch.id}`,
                kind: 'branch',
                encyclopediaId: enc.id,
                branchId: branch.id,
                iconKey: enc.iconKey,
                group: enc.group,
                title: branch.title[lang],
                parentTitle: enc.shortTitle[lang],
                snippet: branch.summary[lang],
                score: branchScored.score - 4,
                matchKind: branchScored.matchKind,
              });
            }
          }
        }
      }
    }

    return items.sort((a, b) => b.score - a.score);
  }, [query, groupFilter, kindFilter, lang, isAr, publishedEntries]);

  const didYouMean = useMemo(() => {
    if (!query.trim()) return null;
    if (results.some((r) => r.matchKind === 'exact' || r.matchKind === 'normalized')) {
      return null;
    }
    return findDidYouMeanSuggestion(query, suggestionVocabulary);
  }, [query, results, suggestionVocabulary]);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header & Search Input */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
            {t.search.title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
            {isAr
              ? `محرك بحث عربي متقدم يدعم تطبيع الهمزات والتاء المربوطة والألف المقصورة، تجاهل التشكيل، البحث بالجذر التقريبي، وتصحيح الأخطاء الإملائية عبر ${(ENCYCLOPEDIAS.length + SCHOLARS_ENCYCLOPEDIAS.length).toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])} موسوعة وكل المحتوى الموثّق المنشور.`
              : `Advanced Arabic & English search with hamza/diacritic normalization, approximate Arabic root matching, and typo tolerance across all ${ENCYCLOPEDIAS.length + SCHOLARS_ENCYCLOPEDIAS.length} encyclopedias and published verified entries.`}
          </p>
        </div>

        <div className="relative">
          <Search
            className="w-5 h-5 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.inputPlaceholder}
            aria-label={t.search.title}
            className="w-full min-h-[50px] ps-12 pe-12 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t.encyclopedia.clearFilter}
              className="min-w-[40px] min-h-[40px] absolute top-1/2 -translate-y-1/2 end-1.5 inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Active Arabic Root Analysis & Did You Mean */}
        {(activeRoots.length > 0 || didYouMean) && (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {activeRoots.length > 0 && (
              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <Compass className="w-3.5 h-3.5 text-[var(--zahed-gold-deep)]" />
                <span>{isAr ? 'الجذور العربية المكتشفة:' : 'Detected Arabic roots:'}</span>
                <strong className="text-[var(--text-primary)]">
                  {Array.from(new Set(activeRoots)).join(' · ')}
                </strong>
              </span>
            )}
            {didYouMean && (
              <span className="inline-flex items-center gap-1.5 text-amber-800 dark:text-amber-200">
                <span>{isAr ? 'هل تقصد:' : 'Did you mean:'}</span>
                <button
                  type="button"
                  onClick={() => setQuery(didYouMean)}
                  className="font-bold underline cursor-pointer"
                >
                  {didYouMean}
                </button>
              </span>
            )}
          </div>
        )}

        {/* Suggested Quick Queries */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[var(--text-muted)] font-medium">
            {t.search.suggestedQueriesLabel}:
          </span>
          {t.search.suggestedQueries.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label={t.search.allGroups}
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={groupFilter === 'all'}
                onClick={() => setGroupFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === 'all'
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.search.allGroups}
              </button>
              {GROUP_IDS.map((gid) => (
                <button
                  key={gid}
                  type="button"
                  role="tab"
                  aria-selected={groupFilter === gid}
                  onClick={() => setGroupFilter(gid)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    groupFilter === gid
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.groups[gid].title}
                </button>
              ))}
            </div>

            {publishedEntries.length > 0 && (
              <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs">
                {(
                  [
                    { id: 'all', ar: 'الكل', en: 'All' },
                    { id: 'entries', ar: `المحتوى الموثّق (${publishedEntries.length})`, en: `Verified Entries (${publishedEntries.length})` },
                    { id: 'structure', ar: 'الموسوعات والفروع', en: 'Encyclopedias' },
                  ] as const
                ).map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setKindFilter(k.id)}
                    className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
                      kindFilter === k.id
                        ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? k.ar : k.en}
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="text-xs text-[var(--text-muted)] tabular-nums">
            {results.length} {t.search.resultsSummary}
          </span>
        </div>
      </section>

      {/* Results List */}
      {results.length === 0 ? (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center space-y-3">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {t.search.noResultsTitle}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            {t.search.noResultsBody}
          </p>
          {didYouMean && (
            <p className="text-sm text-[var(--text-primary)]">
              {isAr ? 'هل تقصد: ' : 'Did you mean: '}
              <button
                type="button"
                onClick={() => setQuery(didYouMean)}
                className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] underline cursor-pointer"
              >
                {didYouMean}
              </button>
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setGroupFilter('all');
              setKindFilter('all');
            }}
            className="mt-2 px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
          >
            {t.encyclopedia.clearFilter}
          </button>
        </section>
      ) : (
        <section className="space-y-3">
          {results.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                if (item.kind === 'entry' && item.entryId) {
                  navigate({ view: 'entry', id: item.entryId });
                } else {
                  navigate({
                    view: 'encyclopedia',
                    slug: item.encyclopediaId,
                    branchId: item.branchId,
                  });
                }
              }}
              className="w-full text-start p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  {item.kind === 'entry' ? (
                    <BookOpenCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : (
                    <EncyclopediaIcon
                      iconKey={item.iconKey}
                      className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0"
                    />
                  )}
                  <span className={item.kind === 'entry' ? 'font-semibold text-emerald-700 dark:text-emerald-300' : ''}>
                    {item.kind === 'entry'
                      ? isAr
                        ? 'عنصر موثّق منشور'
                        : 'Verified Entry'
                      : item.kind === 'encyclopedia'
                        ? t.search.encyclopediaMatch
                        : t.search.branchMatch}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{t.groups[item.group].title}</span>
                  {item.parentTitle && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[var(--text-secondary)] font-medium">
                        {item.parentTitle}
                      </span>
                    </>
                  )}
                  {query.trim() && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="px-2 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[11px]">
                        {MATCH_KIND_LABELS[item.matchKind][lang]}
                      </span>
                    </>
                  )}
                </div>

                <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {item.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.snippet}
                </p>
                {item.sourceLabel && (
                  <div className="text-xs text-[var(--text-muted)]">
                    {isAr ? 'المصدر: ' : 'Source: '}
                    <strong className="text-[var(--text-secondary)]">{item.sourceLabel}</strong>
                  </div>
                )}
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] whitespace-nowrap shrink-0">
                <span>{t.search.openPage}</span>
                <DirArrow className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </section>
      )}
    </div>
  );
};
