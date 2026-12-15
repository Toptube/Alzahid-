import React, { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Heart,
  HelpCircle,
  Palette,
  RefreshCw,
  Search,
  Sparkles,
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
import {
  ASMA_DEEP_UI,
  ASMA_SITUATIONS_ORDER,
  ASMA_SITUATION_LABELS,
  generateAsmaQuiz,
  getAsmaDeepProfile,
  loadMemorizedAsmaIds,
  toggleMemorizedAsmaId,
  type AsmaQuizQuestion,
  type AsmaSituationTag,
} from '../../data/asmaUlHusnaDeepData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { formatDigits } from '../../lib/arabicDigits';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { requireSignedInForFeature } from '../../lib/guestAuthGate';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';

type FilterValue = 'all' | 'favorites' | AsmaCategory;
type WorkspaceTab = 'encyclopedia' | 'memorization' | 'quiz';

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
  const deepUi = ASMA_DEEP_UI[locale] || ASMA_DEEP_UI.en;

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('encyclopedia');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterValue>('all');
  const [situationFilter, setSituationFilter] = useState<AsmaSituationTag | 'all'>('all');
  const [favorites, setFavorites] = useState<number[]>(() => loadFavoriteAsmaIds());
  const [memorized, setMemorized] = useState<number[]>(() => loadMemorizedAsmaIds());
  const [showUnmemorizedOnly, setShowUnmemorizedOnly] = useState(false);
  const [selectedName, setSelectedName] = useState<AsmaUlHusnaItem | null>(null);
  const [justSavedNum, setJustSavedNum] = useState<number | null>(null);
  const [copiedNum, setCopiedNum] = useState<number | null>(null);

  // Interactive Quiz State
  const [quizQuestions, setQuizQuestions] = useState<AsmaQuizQuestion[]>(() =>
    generateAsmaQuiz(ASMA_UL_HUSNA, 10)
  );
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPickedNum, setQuizPickedNum] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useBodyScrollLock(Boolean(selectedName));

  const nameOfTheDay = useMemo(() => getAsmaOfTheDay(new Date()), []);
  const nameOfTheDayProfile = useMemo(() => getAsmaDeepProfile(nameOfTheDay), [nameOfTheDay]);

  const filteredNames = useMemo(() => {
    let list = ASMA_UL_HUSNA;
    if (filter === 'favorites') {
      const favSet = new Set(favorites);
      list = list.filter((item) => favSet.has(item.number));
    } else if (filter !== 'all') {
      list = list.filter((item) => item.category === filter);
    }

    if (situationFilter !== 'all') {
      list = list.filter((item) => getAsmaDeepProfile(item).situations.includes(situationFilter));
    }

    const cleanQ = query.trim();
    if (!cleanQ) return list;

    const normQ = normalizeArabicText(cleanQ);
    const lowQ = cleanQ.toLowerCase();

    return list.filter((item) => {
      const profile = getAsmaDeepProfile(item);
      return (
        normalizeArabicText(item.arabic).includes(normQ) ||
        normalizeArabicText(item.meaningAr).includes(normQ) ||
        normalizeArabicText(profile.linguisticsAndFaithAr).includes(normQ) ||
        normalizeArabicText(profile.servantShareAr).includes(normQ) ||
        normalizeArabicText(profile.whenToInvokeAr).includes(normQ) ||
        item.transliteration.toLowerCase().includes(lowQ) ||
        item.meaningEn.toLowerCase().includes(lowQ) ||
        profile.linguisticsAndFaithEn.toLowerCase().includes(lowQ) ||
        profile.whenToInvokeEn.toLowerCase().includes(lowQ) ||
        String(item.number) === cleanQ
      );
    });
  }, [filter, situationFilter, favorites, query]);

  const hifzList = useMemo(() => {
    if (!showUnmemorizedOnly) return ASMA_UL_HUSNA;
    const memSet = new Set(memorized);
    return ASMA_UL_HUSNA.filter((item) => !memSet.has(item.number));
  }, [memorized, showUnmemorizedOnly]);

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

  const handleToggleMemorized = (num: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const { ids } = toggleMemorizedAsmaId(num);
    setMemorized(ids);
  };

  const handleCopyDua = async (item: AsmaUlHusnaItem) => {
    const profile = getAsmaDeepProfile(item);
    const text = isAr
      ? `${item.arabic} — ${item.meaningAr}\nالبيان: ${profile.linguisticsAndFaithAr}\nحظّ العبد: ${profile.servantShareAr}\nالدعاء: ${profile.expandedDuaAr}\n(${item.quranRefAr})`
      : `${item.arabic} (${item.transliteration}) — ${item.meaningEn}\nReflection: ${profile.linguisticsAndFaithEn}\nLiving the Name: ${profile.servantShareEn}\nDua: ${profile.expandedDuaEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNum(item.number);
      window.setTimeout(() => setCopiedNum((curr) => (curr === item.number ? null : curr)), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleDesignCard = (item: AsmaUlHusnaItem) => {
    const profile = getAsmaDeepProfile(item);
    queueStudioCardAndNavigate(
      {
        kicker: isAr
          ? `من أسماء الله الحسنى (${item.number}/٩٩) · الزاهد`
          : `99 Names of Allah (${item.number}/99) · Al-Zahid`,
        mainText: isAr
          ? `${item.arabic}\n${item.meaningAr}\n«${profile.expandedDuaAr}»`
          : `${item.arabic} — ${item.transliteration}\n${item.meaningEn}\n"${profile.expandedDuaEn}"`,
        source: item.quranRefAr,
        isQuranText: false,
      },
      navigate
    );
  };

  const handleRestartQuiz = () => {
    setQuizQuestions(generateAsmaQuiz(ASMA_UL_HUSNA, 10));
    setQuizIdx(0);
    setQuizPickedNum(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const handlePickQuizOption = (num: number) => {
    if (quizPickedNum !== null) return;
    setQuizPickedNum(num);
    if (num === quizQuestions[quizIdx].target.number) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuizQuestion = () => {
    if (quizIdx + 1 >= quizQuestions.length) {
      setQuizFinished(true);
    } else {
      setQuizIdx((i) => i + 1);
      setQuizPickedNum(null);
    }
  };

  const isDayFav = favorites.includes(nameOfTheDay.number);
  const isDayJustSaved = justSavedNum === nameOfTheDay.number;
  const memPercent = Math.round((memorized.length / ASMA_UL_HUSNA.length) * 100);

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* Compact Header + Progress + Name of the Day + 3 Clean Mode Tabs */}
      <div className="px-4 py-4 sm:px-6 sm:py-5 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
              {copy.title}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 leading-relaxed max-w-2xl">
              {copy.subtitle}
            </p>
            <p className="text-[11px] text-[var(--zahed-gold)]/90">{deepUi.scholarlyRefNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>
                {formatDigits(memorized.length, isAr)}/{formatDigits(ASMA_UL_HUSNA.length, isAr)} (
                {formatDigits(memPercent, isAr)}%)
              </span>
            </div>
            <div className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-[11px] font-semibold inline-flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
              <span>
                {copy.favoritesOnly}:{' '}
                <strong className="tabular-nums text-[var(--zahed-gold)]">
                  {formatDigits(favorites.length, isAr)}
                </strong>
              </span>
            </div>
          </div>
        </div>

        {/* 3 Clean Primary Mode Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('encyclopedia')}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'encyclopedia'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'bg-white/10 text-white/90 hover:bg-white/20'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{deepUi.tabEncyclopedia}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('memorization')}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'memorization'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'bg-white/10 text-white/90 hover:bg-white/20'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{deepUi.tabMemorization}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              activeTab === 'quiz'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'bg-white/10 text-white/90 hover:bg-white/20'
            }`}
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>{deepUi.tabQuiz}</span>
          </button>
        </div>

        {/* Name of the Day Contemplation Card (shown in Encyclopedia tab) */}
        {activeTab === 'encyclopedia' && (
          <div className="rounded-xl border border-[var(--zahed-gold)]/45 bg-black/20 p-3.5 sm:p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--zahed-gold)]">
                {copy.ofTheDayLabel} · #{formatDigits(nameOfTheDay.number, isAr)}
              </span>
              <span className="text-[11px] text-[var(--zahed-ivory)]/75">
                {ASMA_CATEGORY_LABELS[nameOfTheDay.category][locale]}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedName(nameOfTheDay)}
                    className="font-editorial text-3xl sm:text-4xl font-bold text-[var(--zahed-gold)] hover:underline cursor-pointer"
                    dir="rtl"
                  >
                    {nameOfTheDay.arabic}
                  </button>
                  <span className="text-sm font-semibold text-[var(--zahed-ivory)]/85">
                    {nameOfTheDay.transliteration}
                  </span>
                </div>
                <p className="text-sm text-[var(--zahed-ivory)]/95 leading-relaxed">
                  {isAr ? nameOfTheDayProfile.linguisticsAndFaithAr : nameOfTheDayProfile.linguisticsAndFaithEn}
                </p>
                <p className="text-xs text-[var(--zahed-gold)]/95 leading-relaxed">
                  <strong>{deepUi.servantShareTitle}:</strong>{' '}
                  {isAr ? nameOfTheDayProfile.servantShareAr : nameOfTheDayProfile.servantShareEn}
                </p>
                <p className="text-xs text-[var(--zahed-ivory)]/85 leading-relaxed">
                  {copy.duaLabel}: {isAr ? nameOfTheDayProfile.expandedDuaAr : nameOfTheDayProfile.expandedDuaEn}
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                <SpeakArabicButton
                  id={`asma-day-${nameOfTheDay.number}-${locale}`}
                  textAr={
                    isAr
                      ? `${nameOfTheDay.arabic}. ${nameOfTheDayProfile.linguisticsAndFaithAr}. حظ العبد من الاسم: ${nameOfTheDayProfile.servantShareAr}. الدعاء: ${nameOfTheDayProfile.expandedDuaAr}`
                      : `${nameOfTheDay.transliteration}. ${nameOfTheDayProfile.linguisticsAndFaithEn}. Living the name: ${nameOfTheDayProfile.servantShareEn}. Dua: ${nameOfTheDayProfile.expandedDuaEn}`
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
        )}
      </div>

      {/* Focused Full-Page Selected Name Contemplation View */}
      {selectedName && (() => {
        const profile = getAsmaDeepProfile(selectedName);
        const sourceList = activeTab === 'memorization' ? hifzList : filteredNames;
        const idxInList = sourceList.findIndex((n) => n.number === selectedName.number);
        const prevName = idxInList > 0 ? sourceList[idxInList - 1] : null;
        const nextName =
          idxInList >= 0 && idxInList < sourceList.length - 1 ? sourceList[idxInList + 1] : null;
        const isMem = memorized.includes(selectedName.number);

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
                  #{formatDigits(selectedName.number, isAr)} / {formatDigits(ASMA_UL_HUSNA.length, isAr)}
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
              {/* Standardized 2-Row Top Action Toolbar BEFORE Reading Text */}
              <EditorialActionToolbar
                speechId={`asma-detail-deep-${selectedName.number}-${locale}`}
                speechText={
                  isAr
                    ? `${selectedName.arabic}. ${profile.linguisticsAndFaithAr}. حظ العبد من الاسم: ${profile.servantShareAr}. متى تدعو بهذا الاسم: ${profile.whenToInvokeAr}. الدعاء: ${profile.expandedDuaAr}`
                    : `${selectedName.transliteration}. ${profile.linguisticsAndFaithEn}. Living the Name: ${profile.servantShareEn}. When to invoke: ${profile.whenToInvokeEn}. Dua: ${profile.expandedDuaEn}`
                }
                speechLang={isAr ? 'ar' : locale}
                voiceStyle="dua"
                onCopy={() => handleCopyDua(selectedName)}
                copied={copiedNum === selectedName.number}
                copyLabel={copy.copyDua}
                copiedLabel={copy.copied}
                exportRowLabel={isAr ? 'حفظ وتصدير:' : 'Export:'}
                onOpenStudio={() => {
                  const target = selectedName;
                  setSelectedName(null);
                  handleDesignCard(target);
                }}
                openStudioLabel={copy.designCard}
                extraRow1Action={
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleMemorized(selectedName.number)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all ${
                        isMem
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-emerald-500'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isMem ? deepUi.memorizedDone : deepUi.markMemorized}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleFavorite(selectedName.number)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all ${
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
                  </div>
                }
              />

              {/* Heading */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                  #{formatDigits(selectedName.number, isAr)} · {ASMA_CATEGORY_LABELS[selectedName.category][locale]}
                </div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3
                    className="font-editorial text-4xl sm:text-5xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]"
                    dir="rtl"
                  >
                    {selectedName.arabic}
                  </h3>
                  <span className="text-base font-semibold text-[var(--text-secondary)]">
                    {selectedName.transliteration}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)] leading-relaxed">
                  {isAr ? selectedName.meaningAr : selectedName.meaningEn}
                </p>
              </div>

              {/* 1. Linguistic & Spiritual Exposition */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-2">
                <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{deepUi.deepExpositionTitle}</span>
                </div>
                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                  {isAr ? profile.linguisticsAndFaithAr : profile.linguisticsAndFaithEn}
                </p>
                {!isAr && (
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed pt-1 border-t border-[var(--border-hairline)]" dir="rtl">
                    {profile.linguisticsAndFaithAr}
                  </p>
                )}
              </div>

              {/* 2. Servant's Share (Practical Daily Ethics) & When to Invoke */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-emerald-700/30 bg-emerald-950/5 dark:bg-emerald-950/25 p-4 space-y-2">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>{deepUi.servantShareTitle}</span>
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {isAr ? profile.servantShareAr : profile.servantShareEn}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 space-y-2">
                  <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                    <Compass className="w-4 h-4 shrink-0" />
                    <span>{deepUi.whenToInvokeTitle}</span>
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    {isAr ? profile.whenToInvokeAr : profile.whenToInvokeEn}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {profile.situations.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-hairline)] text-[11px] font-semibold text-[var(--text-secondary)]"
                      >
                        {ASMA_SITUATION_LABELS[s][locale]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Quran Evidence & Expanded Devotional Dua */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-1.5">
                  <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" />
                    <span>{copy.quranEvidence}</span>
                  </div>
                  <p className="font-editorial text-base text-[var(--text-primary)] leading-relaxed" dir="rtl">
                    {selectedName.quranRefAr}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 space-y-1.5">
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    {deepUi.expandedDuaTitle}
                  </div>
                  <p className="font-scripture text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
                    {isAr ? profile.expandedDuaAr : profile.expandedDuaEn}
                  </p>
                  {!isAr && (
                    <p className="text-xs text-[var(--text-muted)]" dir="rtl">
                      {profile.expandedDuaAr}
                    </p>
                  )}
                </div>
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

      {/* TAB 1: FULL 99 NAMES ENCYCLOPEDIA */}
      {activeTab === 'encyclopedia' && (
        <div className="p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            <div className="relative sm:col-span-5">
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

            <div className="sm:col-span-4">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as FilterValue)}
                aria-label={copy.allCategories}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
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

            <div className="sm:col-span-3">
              <select
                value={situationFilter}
                onChange={(e) => setSituationFilter(e.target.value as AsmaSituationTag | 'all')}
                aria-label={deepUi.situationFilterLabel}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
              >
                <option value="all">{deepUi.situationFilterAll}</option>
                {ASMA_SITUATIONS_ORDER.map((sit) => (
                  <option key={sit} value={sit}>
                    {ASMA_SITUATION_LABELS[sit][locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>{copy.showingCount(filteredNames.length, ASMA_UL_HUSNA.length)}</span>
            {(query.trim() || filter !== 'all' || situationFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setFilter('all');
                  setSituationFilter('all');
                }}
                className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
              >
                {copy.resetFilter}
              </button>
            )}
          </div>

          {/* 99 Names Grid */}
          {filteredNames.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {filteredNames.map((item) => {
                const isFav = favorites.includes(item.number);
                const isMem = memorized.includes(item.number);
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
                        : isMem
                          ? 'border-emerald-600/45 bg-emerald-950/5 dark:bg-emerald-950/20 hover:border-[var(--accent-gold)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-[11px] font-bold tabular-nums inline-flex items-center gap-1 ${
                          isSelected ? 'text-[var(--zahed-gold)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        <span>#{formatDigits(item.number, isAr)}</span>
                        {isMem && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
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
                  setSituationFilter('all');
                }}
                className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
              >
                {copy.resetFilter}
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: INTERACTIVE HIFZ & REFLECTION TRACKER */}
      {activeTab === 'memorization' && (
        <div className="p-4 sm:p-6 space-y-5">
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3">
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {deepUi.hifzTrackIntro}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {deepUi.memorizedCountText(memorized.length, ASMA_UL_HUSNA.length)}
              </span>
              <span className="tabular-nums text-emerald-700 dark:text-emerald-400">
                {formatDigits(memPercent, isAr)}%
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[var(--border-hairline)] overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${memPercent}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowUnmemorizedOnly(false)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                  !showUnmemorizedOnly
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                }`}
              >
                {deepUi.showAllNames}
              </button>
              <button
                type="button"
                onClick={() => setShowUnmemorizedOnly(true)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-bold cursor-pointer ${
                  showUnmemorizedOnly
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                }`}
              >
                {deepUi.showUnmemorizedOnly} ({formatDigits(ASMA_UL_HUSNA.length - memorized.length, isAr)})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {hifzList.map((item) => {
              const isMem = memorized.includes(item.number);
              const profile = getAsmaDeepProfile(item);
              return (
                <div
                  key={item.number}
                  className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-colors ${
                    isMem
                      ? 'border-emerald-600/50 bg-emerald-950/5 dark:bg-emerald-950/20'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedName(item)}
                      className="text-start space-y-0.5 cursor-pointer group"
                    >
                      <div className="text-[11px] font-bold text-[var(--text-muted)] tabular-nums">
                        #{formatDigits(item.number, isAr)} · {item.transliteration}
                      </div>
                      <div
                        className="font-editorial text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] group-hover:underline"
                        dir="rtl"
                      >
                        {item.arabic}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleToggleMemorized(item.number, e)}
                      className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0 ${
                        isMem
                          ? 'bg-emerald-600 text-white'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-emerald-500'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isMem ? deepUi.memorizedDone : deepUi.markMemorized}</span>
                    </button>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {isAr ? profile.servantShareAr : profile.servantShareEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE 10-QUESTION QUIZ */}
      {activeTab === 'quiz' && (
        <div className="p-4 sm:p-6 space-y-5">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {deepUi.quizTitle}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">{deepUi.quizSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{deepUi.quizRestart}</span>
              </button>
            </div>

            {quizFinished ? (
              <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-6 text-center space-y-4">
                <Award className="w-12 h-12 mx-auto text-[var(--zahed-gold)]" />
                <div className="font-editorial text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {deepUi.quizScoreLabel(quizScore, quizQuestions.length)}
                </div>
                <button
                  type="button"
                  onClick={handleRestartQuiz}
                  className="min-h-[42px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold cursor-pointer"
                >
                  {deepUi.quizRestart}
                </button>
              </div>
            ) : (
              (() => {
                const q = quizQuestions[quizIdx];
                const isCorrect = quizPickedNum === q.target.number;
                const targetProfile = getAsmaDeepProfile(q.target);
                return (
                  <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs font-bold text-[var(--accent-secondary)]">
                      <span>
                        {isAr ? 'سؤال' : 'Question'} {formatDigits(quizIdx + 1, isAr)} /{' '}
                        {formatDigits(quizQuestions.length, isAr)}
                      </span>
                      <span>{deepUi.quizScoreLabel(quizScore, quizQuestions.length)}</span>
                    </div>

                    <p className="text-xs font-bold text-[var(--text-muted)]">
                      {q.mode === 'meaning'
                        ? deepUi.quizQuestionPrefixMeaning
                        : deepUi.quizQuestionPrefixServant}
                    </p>

                    <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 text-sm sm:text-base font-medium text-[var(--text-primary)] leading-relaxed">
                      {isAr ? q.promptAr : q.promptEn}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt) => {
                        const picked = quizPickedNum === opt.number;
                        const right = opt.number === q.target.number;
                        let style =
                          'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)]';
                        if (quizPickedNum !== null) {
                          if (right) {
                            style = 'border-emerald-600 bg-emerald-600 text-white';
                          } else if (picked && !right) {
                            style = 'border-rose-600 bg-rose-600 text-white';
                          } else {
                            style = 'border-[var(--border-hairline)] bg-[var(--bg-surface)] opacity-60';
                          }
                        }
                        return (
                          <button
                            key={opt.number}
                            type="button"
                            disabled={quizPickedNum !== null}
                            onClick={() => handlePickQuizOption(opt.number)}
                            className={`min-h-[52px] px-4 py-2.5 rounded-xl border text-center cursor-pointer transition-all ${style}`}
                          >
                            <div className="font-editorial text-xl font-bold" dir="rtl">
                              {opt.arabic}
                            </div>
                            <div className="text-[11px] opacity-85">{opt.transliteration}</div>
                          </button>
                        );
                      })}
                    </div>

                    {quizPickedNum !== null && (
                      <div
                        className={`rounded-xl border p-3.5 space-y-2 text-xs sm:text-sm ${
                          isCorrect
                            ? 'border-emerald-600/40 bg-emerald-950/10 text-[var(--text-primary)]'
                            : 'border-amber-600/40 bg-amber-950/10 text-[var(--text-primary)]'
                        }`}
                      >
                        <div className="font-bold">
                          {isCorrect ? deepUi.quizCorrect : deepUi.quizIncorrect}
                        </div>
                        <p className="leading-relaxed">
                          <strong className="font-editorial text-base">{q.target.arabic}</strong> —{' '}
                          {isAr ? targetProfile.linguisticsAndFaithAr : targetProfile.linguisticsAndFaithEn}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setSelectedName(q.target)}
                            className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                          >
                            {isAr ? 'فتح الشرح الكامل لهذا الاسم' : 'Open full lesson for this Name'}
                          </button>
                          <button
                            type="button"
                            onClick={handleNextQuizQuestion}
                            className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
                          >
                            {deepUi.quizNext}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()
            )}
          </div>
        </div>
      )}
    </section>
  );
};
