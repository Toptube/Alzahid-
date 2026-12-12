import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  Copy,
  Heart,
  Palette,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  ASMA_CATEGORY_LABELS,
  ASMA_UI_COPY,
  ASMA_UL_HUSNA,
  getAsmaOfTheDay,
  loadFavoriteAsmaIds,
  toggleFavoriteAsmaId,
  type AsmaCategory,
  type AsmaUlHusnaItem,
} from '../../data/asmaUlHusnaData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { requireSignedInForFeature } from '../../lib/guestAuthGate';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

type FilterValue = 'all' | 'favorites' | AsmaCategory;

const CATEGORIES_ORDER: AsmaCategory[] = [
  'mercy_love',
  'majesty_power',
  'knowledge_wisdom',
  'provision_care',
  'forgiveness_peace',
  'creation_sovereignty',
];

export const AsmaUlHusnaWorkspace: React.FC = () => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = ASMA_UI_COPY[locale] || ASMA_UI_COPY.ar;

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterValue>('all');
  const [favorites, setFavorites] = useState<number[]>(() => loadFavoriteAsmaIds());
  const [selectedName, setSelectedName] = useState<AsmaUlHusnaItem | null>(null);
  const [justSavedNum, setJustSavedNum] = useState<number | null>(null);
  const [copiedNum, setCopiedNum] = useState<number | null>(null);

  useBodyScrollLock(Boolean(selectedName));

  const nameOfTheDay = useMemo(() => getAsmaOfTheDay(new Date()), []);

  const filteredNames = useMemo(() => {
    let list = ASMA_UL_HUSNA;
    if (filter === 'favorites') {
      const favSet = new Set(favorites);
      list = list.filter((item) => favSet.has(item.number));
    } else if (filter !== 'all') {
      list = list.filter((item) => item.category === filter);
    }

    const cleanQ = query.trim();
    if (!cleanQ) return list;

    const normQ = normalizeArabicText(cleanQ);
    const lowQ = cleanQ.toLowerCase();

    return list.filter((item) => {
      const normAr = normalizeArabicText(item.arabic);
      const normMeaningAr = normalizeArabicText(item.meaningAr);
      return (
        normAr.includes(normQ) ||
        normMeaningAr.includes(normQ) ||
        item.transliteration.toLowerCase().includes(lowQ) ||
        item.meaningEn.toLowerCase().includes(lowQ) ||
        String(item.number) === cleanQ
      );
    });
  }, [filter, favorites, query]);

  const handleToggleFavorite = (num: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!requireSignedInForFeature('bookmark')) return;
    const { ids, savedNow } = toggleFavoriteAsmaId(num);
    setFavorites(ids);
    if (savedNow) {
      setJustSavedNum(num);
      window.setTimeout(() => setJustSavedNum((curr) => (curr === num ? null : curr)), 1800);
    }
  };

  const handleCopyDua = async (item: AsmaUlHusnaItem) => {
    const text = isAr
      ? `${item.arabic} — ${item.meaningAr}\nالدعاء: ${item.duaAr}\n(${item.quranRefAr})`
      : `${item.arabic} (${item.transliteration}) — ${item.meaningEn}\nDua: ${item.duaEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNum(item.number);
      window.setTimeout(() => setCopiedNum((curr) => (curr === item.number ? null : curr)), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleDesignCard = (item: AsmaUlHusnaItem) => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr
          ? `من أسماء الله الحسنى (${item.number}/٩٩) · الزاهد`
          : `99 Names of Allah (${item.number}/99) · Al-Zahid`,
        mainText: isAr
          ? `${item.arabic}\n${item.meaningAr}\n«${item.duaAr}»`
          : `${item.arabic} — ${item.transliteration}\n${item.meaningEn}\n"${item.duaEn}"`,
        source: item.quranRefAr,
        isQuranText: false,
      },
      navigate
    );
  };

  const isDayFav = favorites.includes(nameOfTheDay.number);
  const isDayJustSaved = justSavedNum === nameOfTheDay.number;

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* Compact Header + Name of the Day */}
      <div className="px-4 py-3.5 sm:px-5 sm:py-4 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5 min-w-0">
            <h2 className="font-editorial text-lg sm:text-xl font-bold leading-snug">
              {copy.title}
            </h2>
            <p className="text-[11px] sm:text-xs text-[var(--zahed-ivory)]/80 leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <div className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold inline-flex items-center gap-1.5 shrink-0">
            <Heart className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
            <span>
              {copy.favoritesOnly}: <strong className="tabular-nums text-[var(--zahed-gold)]">{favorites.length}</strong>
            </span>
          </div>
        </div>

        {/* Name of the Day Contemplation Card */}
        <div className="rounded-xl border border-[var(--zahed-gold)]/45 bg-black/20 p-3.5 sm:p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--zahed-gold)]">
              {copy.ofTheDayLabel} · #{nameOfTheDay.number}
            </span>
            <span className="text-[11px] text-[var(--zahed-ivory)]/75">
              {ASMA_CATEGORY_LABELS[nameOfTheDay.category][locale]}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--zahed-gold)]" dir="rtl">
                  {nameOfTheDay.arabic}
                </span>
                <span className="text-sm font-semibold text-[var(--zahed-ivory)]/85">
                  {nameOfTheDay.transliteration}
                </span>
              </div>
              <p className="text-sm text-[var(--zahed-ivory)]/95 leading-relaxed">
                {isAr ? nameOfTheDay.meaningAr : nameOfTheDay.meaningEn}
              </p>
              <p className="text-xs text-[var(--zahed-gold)]/90 leading-relaxed">
                {copy.duaLabel}: {isAr ? nameOfTheDay.duaAr : nameOfTheDay.duaEn}
              </p>
              <p className="text-[11px] text-[var(--zahed-ivory)]/70" dir="rtl">
                {nameOfTheDay.quranRefAr}
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
              <SpeakArabicButton
                id={`asma-day-${nameOfTheDay.number}-${locale}`}
                textAr={
                  isAr
                    ? `${nameOfTheDay.arabic}. ${nameOfTheDay.meaningAr}. الدعاء: ${nameOfTheDay.duaAr}`
                    : `${nameOfTheDay.transliteration}. ${nameOfTheDay.meaningEn}. Dua: ${nameOfTheDay.duaEn}`
                }
                speechLang={isAr ? 'ar' : locale}
                voiceStyle="dua"
                compact
              />
              <button
                type="button"
                onClick={() => handleToggleFavorite(nameOfTheDay.number)}
                className={`min-h-[38px] px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  isDayJustSaved
                    ? 'border-emerald-400 bg-emerald-600 text-white shadow-md'
                    : isDayFav
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : 'border-white/25 bg-white/10 text-[var(--zahed-ivory)] hover:bg-white/20'
                }`}
              >
                {isDayJustSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{copy.savedToast}</span>
                  </>
                ) : isDayFav ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    <span>{copy.savedFavorite}</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{copy.saveFavorite}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleDesignCard(nameOfTheDay)}
                className="min-h-[38px] px-3.5 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-95"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>{copy.designCard}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Clean Dropdown Filter Bar */}
      <div className="p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="relative sm:col-span-7">
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full min-h-[42px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="sm:col-span-5">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as FilterValue)}
              aria-label={copy.allCategories}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              <option value="all">{copy.allCategories}</option>
              <option value="favorites">
                {copy.favoritesOnly} ({favorites.length})
              </option>
              {CATEGORIES_ORDER.map((cat) => (
                <option key={cat} value={cat}>
                  {ASMA_CATEGORY_LABELS[cat][locale]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>{copy.showingCount(filteredNames.length, ASMA_UL_HUSNA.length)}</span>
          {(query.trim() || filter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
              className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
            >
              {copy.resetFilter}
            </button>
          )}
        </div>

        {/* Focused Full-Page Selected Name Contemplation View (Opens immediately on tap!) */}
        {selectedName && (() => {
          const idxInList = filteredNames.findIndex((n) => n.number === selectedName.number);
          const prevName = idxInList > 0 ? filteredNames[idxInList - 1] : null;
          const nextName =
            idxInList >= 0 && idxInList < filteredNames.length - 1
              ? filteredNames[idxInList + 1]
              : null;
          return (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={selectedName.arabic}
              className="fixed inset-0 z-50 bg-[var(--bg-canvas)] overflow-y-auto flex flex-col"
            >
              <div className="sticky top-0 z-10 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-4 py-3">
                <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedName(null)}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <X className="w-4 h-4 shrink-0" />
                    <span>{copy.close}</span>
                  </button>
                  <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                    #{selectedName.number} / {ASMA_UL_HUSNA.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedName(null);
                      navigate({ view: 'home' });
                    }}
                    className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] cursor-pointer hover:border-[var(--zahed-gold)]"
                  >
                    {isAr ? 'الرئيسية' : 'Home'}
                  </button>
                </div>
              </div>

              <div className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    #{selectedName.number} · {ASMA_CATEGORY_LABELS[selectedName.category][locale]}
                  </div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" dir="rtl">
                      {selectedName.arabic}
                    </h3>
                    <span className="text-base font-semibold text-[var(--text-secondary)]">
                      {selectedName.transliteration}
                    </span>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
                  {isAr ? selectedName.meaningAr : selectedName.meaningEn}
                </p>
                {!isAr && (
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed" dir="rtl">
                    {selectedName.meaningAr}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-1.5">
                    <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" />
                      <span>{copy.quranEvidence}</span>
                    </div>
                    <p className="font-editorial text-base text-[var(--text-primary)] leading-relaxed" dir="rtl">
                      {selectedName.quranRefAr}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 space-y-1.5">
                    <div className="text-xs font-bold text-[var(--accent-secondary)]">
                      {copy.duaLabel}
                    </div>
                    <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                      {isAr ? selectedName.duaAr : selectedName.duaEn}
                    </p>
                    {!isAr && (
                      <p className="text-xs text-[var(--text-muted)]" dir="rtl">
                        {selectedName.duaAr}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <SpeakArabicButton
                    id={`asma-detail-${selectedName.number}-${locale}`}
                    textAr={
                      isAr
                        ? `${selectedName.arabic}. ${selectedName.meaningAr}. الدعاء: ${selectedName.duaAr}`
                        : `${selectedName.transliteration}. ${selectedName.meaningEn}. Dua: ${selectedName.duaEn}`
                    }
                    speechLang={isAr ? 'ar' : locale}
                    voiceStyle="dua"
                  />
                  <button
                    type="button"
                    onClick={() => handleToggleFavorite(selectedName.number)}
                    className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                      justSavedNum === selectedName.number
                        ? 'border-emerald-500 bg-emerald-600 text-white'
                        : favorites.includes(selectedName.number)
                          ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    }`}
                  >
                    {justSavedNum === selectedName.number ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{copy.savedToast}</span>
                      </>
                    ) : favorites.includes(selectedName.number) ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" />
                        <span>{copy.savedFavorite}</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" />
                        <span>{copy.saveFavorite}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyDua(selectedName)}
                    className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--accent-gold)]"
                  >
                    {copiedNum === selectedName.number ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{copy.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copy.copyDua}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedName;
                      setSelectedName(null);
                      handleDesignCard(target);
                    }}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>{copy.designCard}</span>
                  </button>
                </div>

                {/* Prev / Next Name Navigation */}
                <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={!prevName}
                    onClick={() => prevName && setSelectedName(prevName)}
                    className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
                  >
                    {prevName ? `${isAr ? 'السابق:' : 'Prev:'} ${prevName.arabic}` : isAr ? 'السابق' : 'Prev'}
                  </button>
                  <button
                    type="button"
                    disabled={!nextName}
                    onClick={() => nextName && setSelectedName(nextName)}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    {nextName ? `${isAr ? 'التالي:' : 'Next:'} ${nextName.arabic}` : isAr ? 'التالي' : 'Next'}
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* 99 Names Grid */}
        {filteredNames.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredNames.map((item) => {
              const isFav = favorites.includes(item.number);
              const isSelected = selectedName?.number === item.number;
              const isJustSaved = justSavedNum === item.number;

              return (
                <div
                  key={item.number}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedName(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedName(item);
                    }
                  }}
                  className={`text-start p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] shadow-md'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--accent-gold)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[11px] font-bold tabular-nums ${
                        isSelected ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      #{item.number}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => handleToggleFavorite(item.number, e)}
                      aria-label={isFav ? copy.savedFavorite : copy.saveFavorite}
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        isJustSaved
                          ? 'bg-emerald-600 text-white'
                          : isFav
                            ? 'text-[var(--zahed-gold)]'
                            : isSelected
                              ? 'text-white/60 hover:text-white'
                              : 'text-[var(--text-muted)] hover:text-[var(--accent-secondary)]'
                      }`}
                    >
                      {isJustSaved ? (
                        <span>{copy.savedToast}</span>
                      ) : isFav ? (
                        <BookmarkCheck className="w-3.5 h-3.5" />
                      ) : (
                        <Bookmark className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div
                      className={`font-editorial text-xl sm:text-2xl font-bold leading-snug ${
                        isSelected
                          ? 'text-[var(--zahed-gold)]'
                          : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]'
                      }`}
                      dir="rtl"
                    >
                      {item.arabic}
                    </div>
                    <div
                      className={`text-[11px] font-semibold ${
                        isSelected ? 'text-[var(--zahed-ivory)]/80' : 'text-[var(--accent-secondary)]'
                      }`}
                    >
                      {item.transliteration}
                    </div>
                    <p
                      className={`text-xs line-clamp-2 leading-relaxed ${
                        isSelected ? 'text-[var(--zahed-ivory)]/90' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {isAr ? item.meaningAr : item.meaningEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 text-center space-y-2">
            <p className="text-sm text-[var(--text-secondary)]">{copy.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
              className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
            >
              {copy.resetFilter}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
