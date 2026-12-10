import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  GraduationCap,
  HelpCircle,
  Home,
  Landmark,
  Lightbulb,
  Palette,
  Scale,
  ScrollText,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { PageBriefTipCard } from '../common/PageBriefTipCard';
import { useApp } from '../../context/AppContext';
import {
  ALL_YAQEEN_ARTICLES,
  getYaqeenUiExtras,
  loadYaqeenBookmarks,
  loadYaqeenReadIds,
  saveYaqeenBookmarks,
  saveYaqeenReadIds,
  YAQEEN_DEEP_MODULES,
  YAQEEN_GUIDED_TRACKS,
  type YaqeenGuidedTrack,
} from '../../data/yaqeenDeepExpansion';
import {
  YAQEEN_CHAPTERS,
  YAQEEN_INTRO_COPY,
  type YaqeenArticle,
  type YaqeenChapter,
} from '../../data/yaqeenEncyclopediaData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { YaqeenCertificateModal } from './YaqeenCertificateModal';

interface YaqeenProofsWorkspaceProps {
  initialBranchId?: string;
}

export const YaqeenProofsWorkspace: React.FC<YaqeenProofsWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = YAQEEN_INTRO_COPY[locale] || YAQEEN_INTRO_COPY.en;
  const uiExtra = useMemo(() => getYaqeenUiExtras(locale), [locale]);

  const [homeTab, setHomeTab] = useState<'chapters' | 'tracks'>('chapters');
  const [certTrack, setCertTrack] = useState<YaqeenGuidedTrack | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [openQaIndex, setOpenQaIndex] = useState<number | null>(0);
  const [readIds, setReadIds] = useState<string[]>(() => loadYaqeenReadIds());
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => loadYaqeenBookmarks());
  const topRef = useRef<HTMLDivElement | null>(null);

  const readSet = useMemo(() => new Set(readIds), [readIds]);
  const bookmarkSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const toggleRead = (articleId: string) => {
    setReadIds((prev) => {
      const next = prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId];
      saveYaqeenReadIds(next);
      return next;
    });
  };

  const toggleBookmark = (articleId: string) => {
    setBookmarkedIds((prev) => {
      const next = prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId];
      saveYaqeenBookmarks(next);
      return next;
    });
  };

  // Support deep linking from Rafiqi & Sidebar directly to tracks, a chapter, or an article!
  useEffect(() => {
    if (!initialBranchId) return;
    if (initialBranchId === 'tracks') {
      setHomeTab('tracks');
      setSelectedChapterId(null);
      setSelectedArticleId(null);
      return;
    }
    const directArticle = ALL_YAQEEN_ARTICLES.find((a) => a.id === initialBranchId);
    if (directArticle) {
      setSelectedChapterId(directArticle.chapterId);
      setSelectedArticleId(directArticle.id);
      setOpenQaIndex(0);
      return;
    }
    const directChapter = YAQEEN_CHAPTERS.find((c) => c.id === initialBranchId);
    if (directChapter) {
      setSelectedChapterId(directChapter.id);
      setSelectedArticleId(null);
    }
  }, [initialBranchId]);

  const scrollToTop = () => {
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const openChapter = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setSelectedArticleId(null);
    scrollToTop();
  };

  const openArticle = (article: YaqeenArticle) => {
    setSelectedChapterId(article.chapterId);
    setSelectedArticleId(article.id);
    setOpenQaIndex(0);
    scrollToTop();
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim();
    if (!q && !savedOnly) return [];
    const normQ = normalizeArabicText(q).toLowerCase();
    return ALL_YAQEEN_ARTICLES.filter((a) => {
      if (savedOnly && !bookmarkSet.has(a.id)) return false;
      if (!normQ) return true;
      const deep = YAQEEN_DEEP_MODULES[a.id];
      const deepHay = deep
        ? [
            ...deep.deepSections.map((s) => `${s.headingAr} ${s.headingEn} ${s.bodyAr} ${s.bodyEn}`),
            ...deep.subObjections.map((qa) => `${qa.qAr} ${qa.aAr} ${qa.qEn} ${qa.aEn}`),
          ].join(' ')
        : '';
      const hay = normalizeArabicText(
        `${a.title.ar} ${a.title.en} ${a.title[locale]} ${a.question.ar} ${a.question[locale]} ${a.dialogueAnswer.ar} ${a.keywordsAr.join(' ')} ${a.keywordsEn.join(' ')} ${deepHay}`
      ).toLowerCase();
      return hay.includes(normQ);
    });
  }, [searchQuery, savedOnly, bookmarkSet, locale]);

  const activeChapter: YaqeenChapter | null = useMemo(
    () => (selectedChapterId ? YAQEEN_CHAPTERS.find((c) => c.id === selectedChapterId) || null : null),
    [selectedChapterId]
  );

  const chapterArticles = useMemo(
    () =>
      selectedChapterId
        ? ALL_YAQEEN_ARTICLES.filter((a) => a.chapterId === selectedChapterId).sort(
            (a, b) => a.order - b.order
          )
        : [],
    [selectedChapterId]
  );

  const activeArticleIndex = useMemo(
    () => (selectedArticleId ? ALL_YAQEEN_ARTICLES.findIndex((a) => a.id === selectedArticleId) : -1),
    [selectedArticleId]
  );
  const activeArticle: YaqeenArticle | null =
    activeArticleIndex >= 0 ? ALL_YAQEEN_ARTICLES[activeArticleIndex] : null;
  const prevArticle = activeArticleIndex > 0 ? ALL_YAQEEN_ARTICLES[activeArticleIndex - 1] : null;
  const nextArticle =
    activeArticleIndex >= 0 && activeArticleIndex < ALL_YAQEEN_ARTICLES.length - 1
      ? ALL_YAQEEN_ARTICLES[activeArticleIndex + 1]
      : null;

  const progressPct =
    ALL_YAQEEN_ARTICLES.length > 0
      ? Math.round((readIds.filter((id) => ALL_YAQEEN_ARTICLES.some((a) => a.id === id)).length / ALL_YAQEEN_ARTICLES.length) * 100)
      : 0;

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const ForwardIcon = isAr ? ArrowLeft : ArrowRight;

  // =========================================================================
  // VIEW 3: FULL-PAGE DEEP ENCYCLOPEDIC ARTICLE READER VIEW
  // =========================================================================
  if (activeArticle) {
    const parentChapter = YAQEEN_CHAPTERS.find((c) => c.id === activeArticle.chapterId);
    const deep = YAQEEN_DEEP_MODULES[activeArticle.id];
    const isRead = readSet.has(activeArticle.id);
    const isBookmarked = bookmarkSet.has(activeArticle.id);

    const speakText = [
      activeArticle.title.ar,
      activeArticle.question.ar,
      activeArticle.dialogueAnswer.ar,
      ...(deep ? deep.deepSections.map((s) => `${s.headingAr}. ${s.bodyAr}`) : []),
      activeArticle.takeaway.ar,
    ].join('\n');

    return (
      <section ref={topRef} className="space-y-5 animate-fadeIn">
        {/* Top Navigation Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedArticleId(null);
                scrollToTop();
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BackIcon className="w-4 h-4 shrink-0" />
              <span>{copy.backToList}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedArticleId(null);
                setSelectedChapterId(null);
                scrollToTop();
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer hover:border-[var(--accent-gold)]"
            >
              {copy.backToChapters}
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer hover:border-[var(--accent-gold)]"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.homeBtn}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <SpeakArabicButton id={`yaqeen-${activeArticle.id}`} textAr={speakText} compact />
            <button
              type="button"
              onClick={() => toggleBookmark(activeArticle.id)}
              className={`min-h-[36px] px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isBookmarked
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
              <span>{isBookmarked ? uiExtra.bookmarked : uiExtra.bookmark}</span>
            </button>
            <button
              type="button"
              onClick={() => toggleRead(activeArticle.id)}
              className={`min-h-[36px] px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isRead
                  ? 'border-emerald-600/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-emerald-600/40'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isRead ? uiExtra.markedRead : uiExtra.markRead}</span>
            </button>
            <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums px-1">
              {activeArticleIndex + 1}/{ALL_YAQEEN_ARTICLES.length}
            </span>
          </div>
        </div>

        {/* Article Main Card */}
        <article className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
          {/* Compact Emerald Header Banner */}
          <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-1">
            {parentChapter && (
              <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                {parentChapter.eraBadge[locale]} · {parentChapter.title[locale]}
              </div>
            )}
            <h2 className="font-editorial text-lg sm:text-2xl font-bold leading-snug">
              {activeArticle.title[locale]}
            </h2>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            {/* 1. The Question / Doubt */}
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2">
              <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>{copy.questionLabel}</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-relaxed">
                {activeArticle.question[locale]}
              </p>
            </div>

            {/* 2. Origin of the Confusion */}
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-4 sm:p-5 space-y-2">
              <div className="text-xs font-bold text-[var(--text-muted)] inline-flex items-center gap-1.5">
                <Compass className="w-4 h-4 shrink-0 text-[var(--accent-gold)]" />
                <span>{copy.originLabel}</span>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {activeArticle.doubtOrigin[locale]}
              </p>
            </div>

            {/* 3. Mature Intellectual Dialogue & Clear Proofs */}
            <div className="space-y-3">
              <div className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-2">
                <Scale className="w-4 h-4 shrink-0" />
                <span>{copy.dialogueLabel}</span>
              </div>
              <div className="space-y-3.5 text-base sm:text-lg text-[var(--text-primary)] leading-[2] whitespace-pre-line">
                {activeArticle.dialogueAnswer[locale]}
              </div>
            </div>

            {/* 4. Deep Multi-Section Rational, Historical & Scientific Proofs */}
            {deep && deep.deepSections.length > 0 && (
              <div className="space-y-3.5 pt-2 border-t border-[var(--border-hairline)]">
                <div className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-2">
                  <ScrollText className="w-4 h-4 shrink-0" />
                  <span>{uiExtra.deepProofsLabel}</span>
                </div>
                <div className="grid grid-cols-1 gap-3.5">
                  {deep.deepSections.map((sec, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 p-4 sm:p-5 space-y-2"
                    >
                      <h3 className="text-sm sm:text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {isAr ? sec.headingAr : sec.headingEn}
                      </h3>
                      <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.95]">
                        {isAr ? sec.bodyAr : sec.bodyEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Quranic Evidence Box (Arabic Original + Selected-Language Meaning) */}
            <div className="rounded-2xl border-2 border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--accent-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{copy.quranLabel}</span>
                </span>
                <span>{activeArticle.quranRef[locale]}</span>
              </div>
              <p
                dir="rtl"
                className="font-quran text-xl sm:text-2xl text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-[2.2] text-center"
              >
                {activeArticle.quranVerseAr}
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed text-center pt-2 border-t border-[var(--border-hairline)]">
                {activeArticle.quranMeaning[locale]}
              </p>
            </div>

            {/* 6. Authenticated Prophetic Hadith Proof (when available) */}
            {deep?.hadithProof && (
              <div className="rounded-2xl border border-emerald-700/25 bg-emerald-500/5 p-4 sm:p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{uiExtra.hadithLabel}</span>
                  </span>
                  <span>{isAr ? deep.hadithProof.refAr : deep.hadithProof.refEn}</span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-relaxed">
                  {isAr ? deep.hadithProof.textAr : deep.hadithProof.textEn}
                </p>
              </div>
            )}

            {/* 7. Interactive Sub-Objections Q&A Accordion */}
            {deep && deep.subObjections.length > 0 && (
              <div className="space-y-3 pt-1">
                <div className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  <span>{uiExtra.subObjectionsLabel}</span>
                </div>
                <div className="space-y-2">
                  {deep.subObjections.map((qa, idx) => {
                    const isOpen = openQaIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenQaIndex(isOpen ? null : idx)}
                          className="w-full px-4 py-3 text-start flex items-center justify-between gap-3 cursor-pointer hover:bg-[var(--bg-surface)]/70 transition-colors"
                        >
                          <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug">
                            {isAr ? qa.qAr : qa.qEn}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 border-t border-[var(--border-hairline)] text-xs sm:text-sm text-[var(--text-secondary)] leading-[1.9]">
                            {isAr ? qa.aAr : qa.aEn}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 8. Scholarly & Exegetical Insight */}
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-2">
              <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>{copy.scholarlyLabel}</span>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                {activeArticle.scholarlyInsight[locale]}
              </p>
            </div>

            {/* 9. Recommended Grand Scholar Direct Bridge */}
            {deep && (
              <div
                onClick={() => navigate({ view: 'scholar', scholarId: deep.recommendedScholarId })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate({ view: 'scholar', scholarId: deep.recommendedScholarId });
                  }
                }}
                className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold-soft)] flex items-center justify-center shrink-0">
                    <Landmark className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                      {uiExtra.scholarBridgeKicker}
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug">
                      {isAr ? deep.recommendedScholarLabelAr : deep.recommendedScholarLabelEn}
                    </p>
                  </div>
                </div>
                <span className="min-h-[36px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 self-start sm:self-center">
                  <span>{uiExtra.openScholarBtn}</span>
                  <ForwardIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            )}

            {/* 10. Anchor of Certainty + Share in Studio */}
            <div className="rounded-2xl border-2 border-[var(--zahed-gold)]/60 bg-[var(--zahed-gold)]/10 p-4 sm:p-5 flex flex-col gap-3.5">
              <div className="space-y-1.5">
                <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{copy.takeawayLabel}</span>
                </div>
                <p className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] leading-relaxed">
                  {activeArticle.takeaway[locale]}
                </p>
              </div>
              <div className="pt-2 border-t border-[var(--zahed-gold)]/25 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] sm:text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span>
                    {copy.sourceLabel}: {activeArticle.sourceAttribution[locale]}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    queueStudioCardAndNavigate(
                      {
                        kicker: copy.title,
                        mainText: activeArticle.takeaway[locale],
                        source: activeArticle.quranRef[locale],
                        isQuranText: false,
                      },
                      navigate
                    )
                  }
                  className="w-full sm:w-auto min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 shrink-0" />
                  <span>{copy.shareQuoteBtn}</span>
                </button>
              </div>
            </div>

            {/* Previous / Next Article Controls */}
            <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={!prevArticle}
                onClick={() => prevArticle && openArticle(prevArticle)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
              >
                <BackIcon className="w-4 h-4 shrink-0" />
                <span>{copy.prevArticle}</span>
              </button>

              <button
                type="button"
                disabled={!nextArticle}
                onClick={() => nextArticle && openArticle(nextArticle)}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
              >
                <span>{copy.nextArticle}</span>
                <ForwardIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {/* Track Completion Celebration Notice (if current article belongs to a completed track) */}
            {(() => {
              const completedBelongingTrack = YAQEEN_GUIDED_TRACKS.find(
                (tr) =>
                  tr.articleIds.includes(activeArticle.id) &&
                  tr.articleIds.every((id) => readSet.has(id))
              );
              if (!completedBelongingTrack) return null;
              return (
                <div className="rounded-2xl border border-emerald-700/35 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Award className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
                    <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug">
                      {uiExtra.trackCompletedBanner}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCertTrack(completedBelongingTrack)}
                    className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Award className="w-4 h-4 shrink-0" />
                    <span>{uiExtra.issueCertBtn}</span>
                  </button>
                </div>
              );
            })()}
          </div>
        </article>

        <YaqeenCertificateModal track={certTrack} onClose={() => setCertTrack(null)} />
      </section>
    );
  }

  // =========================================================================
  // VIEW 2: FULL-PAGE CHAPTER ARTICLES LIST
  // =========================================================================
  if (activeChapter) {
    return (
      <section ref={topRef} className="space-y-5 animate-fadeIn">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSelectedChapterId(null);
                scrollToTop();
              }}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BackIcon className="w-4 h-4 shrink-0" />
              <span>{copy.backToChapters}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.homeBtn}</span>
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-4 py-3 sm:px-5 sm:py-3.5 space-y-1">
          <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
            {activeChapter.eraBadge[locale]}
          </div>
          <h2 className="font-editorial text-lg sm:text-xl font-bold">
            {activeChapter.title[locale]}
          </h2>
          <p className="text-xs text-white/85 leading-relaxed max-w-3xl">
            {activeChapter.subtitle[locale]}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {chapterArticles.map((art) => {
            const isRead = readSet.has(art.id);
            const isSaved = bookmarkSet.has(art.id);
            const deep = YAQEEN_DEEP_MODULES[art.id];
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => openArticle(art)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 space-y-2.5 transition-colors cursor-pointer shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                    {art.title[locale]}
                  </h3>
                  <ForwardIcon className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-1" />
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {art.question[locale]}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-[var(--accent-secondary)]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>{art.sourceAttribution[locale]}</span>
                  </span>
                  {deep && (
                    <span className="text-[var(--text-muted)]">
                      · {deep.subObjections.length} {isAr ? 'س وج' : 'Q&A'}
                    </span>
                  )}
                  {isRead && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {uiExtra.markedRead}
                    </span>
                  )}
                  {isSaved && (
                    <span className="inline-flex items-center gap-1 text-[var(--zahed-gold)]">
                      <BookmarkCheck className="w-3.5 h-3.5" />
                      {uiExtra.bookmarked}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  // =========================================================================
  // VIEW 1: ENCYCLOPEDIA OPENING — TOP TRACKS/CERTIFICATES BAR + MANIFESTO
  // =========================================================================
  return (
    <section ref={topRef} className="space-y-4">
      <PageBriefTipCard
        pageKey="yaqeen_proofs"
        titleAr="اليقين والبراهين وشهادات الإتمام"
        titleEn="Certainty & Proofs · Guided Tracks & Certificates"
        bodyAr="يمكنك تصفّح الأبواب السبعة أو اختيار «مسارات القراءة وشهادات الإتمام» لمتابعة مسار متدرّج للشباب أو الأسرة وإصدار شهادة إتمام عالية الدقة باسمك."
        bodyEn="Explore all 7 chapters or switch to Guided Tracks & Certificates to complete a structured reading path and download your personalized HD certificate."
      />

      {/* TOP PRIMARY SWITCH: Immediately visible above the fold (Zero scrolling needed!) */}
      <div className="rounded-2xl border-2 border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-2 space-y-2 shadow-xs">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSavedOnly(false);
              setHomeTab('chapters');
              navigate({ view: 'encyclopedia', slug: 'yaqeen' });
            }}
            className={`min-h-[42px] px-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              homeTab === 'chapters' && !searchQuery.trim() && !savedOnly
                ? 'bg-[var(--zahed-petrol)] text-white shadow-xs'
                : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {uiExtra.tabChapters} ({YAQEEN_CHAPTERS.length})
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSavedOnly(false);
              setHomeTab('tracks');
              navigate({ view: 'encyclopedia', slug: 'yaqeen', branchId: 'tracks' });
            }}
            className={`min-h-[42px] px-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              homeTab === 'tracks' && !searchQuery.trim() && !savedOnly
                ? 'bg-[var(--zahed-petrol)] text-white shadow-xs'
                : 'bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--zahed-gold)]/25'
            }`}
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {uiExtra.tabTracks} ({YAQEEN_GUIDED_TRACKS.length})
            </span>
          </button>
        </div>

        {/* Instant 1-tap HD Certificate Preview strip */}
        {YAQEEN_GUIDED_TRACKS[0] && (
          <div className="px-2.5 py-2 rounded-xl bg-[var(--zahed-gold)]/10 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] sm:text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <span>
                {isAr
                  ? '٣ مسارات موجّهة (للشباب والجامعيين · للأسرة والمربّين · للتحقيق العلمي) بشهادة إتمام باسمك'
                  : '3 Guided Tracks (Youth, Family, Advanced Proofs) with personalized HD Certificate'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setCertTrack(YAQEEN_GUIDED_TRACKS[0])}
              className="min-h-[32px] px-3 rounded-lg bg-[var(--zahed-petrol)] text-white text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:opacity-95"
            >
              <Award className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold-soft)]" />
              <span>{isAr ? 'معاينة شهادة الإتمام' : 'Preview Certificate'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Compact Opening Manifesto, Reading Progress & Instant Search */}
      <div className="zahed-geo-surface rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {copy.subtitle}
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
              {copy.manifesto}
            </p>
          </div>
          <div className="shrink-0 sm:w-44 space-y-1 pt-1 sm:pt-0">
            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              <span>{uiExtra.progressLabel}</span>
              <span className="font-bold text-[var(--text-primary)] tabular-nums">
                {readIds.filter((id) => ALL_YAQEEN_ARTICLES.some((a) => a.id === id)).length}/
                {ALL_YAQEEN_ARTICLES.length}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--zahed-gold)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-700/25 bg-emerald-500/5 px-3 py-2 flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-emerald-800 dark:text-emerald-300">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>{copy.authorityNote}</span>
        </div>

        {/* Instant Keyword Search + Saved Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full min-h-[42px] ps-10 pe-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`min-h-[42px] px-3.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              savedOnly
                ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)]'
                : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-strong)] hover:border-[var(--zahed-gold)]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 shrink-0" />
            <span>
              {uiExtra.savedOnlyLabel} ({bookmarkedIds.length})
            </span>
          </button>
        </div>
      </div>

      {/* Live Search / Saved Results OR Guided Tracks OR Chronological 7-Chapter Grid */}
      {searchQuery.trim() || savedOnly ? (
        <div className="space-y-3">
          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-center text-sm text-[var(--text-secondary)]">
              {copy.noResults}
            </div>
          ) : (
            filteredArticles.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => openArticle(art)}
                className="w-full text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-4 sm:p-5 space-y-2 cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {art.title[locale]}
                  </h3>
                  <ForwardIcon className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-1" />
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {art.question[locale]}
                </p>
              </button>
            ))
          )}
        </div>
      ) : homeTab === 'tracks' ? (
        <div className="space-y-4">
          {YAQEEN_GUIDED_TRACKS.map((track) => {
            const trackArticles = track.articleIds
              .map((id) => ALL_YAQEEN_ARTICLES.find((a) => a.id === id))
              .filter((a): a is YaqeenArticle => Boolean(a));
            const doneCount = trackArticles.filter((a) => readSet.has(a.id)).length;
            const total = trackArticles.length;
            const trackPct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
            const isComplete = total > 0 && doneCount === total;
            const nextUnread = trackArticles.find((a) => !readSet.has(a.id)) || trackArticles[0];

            return (
              <article
                key={track.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-xs"
              >
                {/* Track Header */}
                <div className="px-4 py-4 sm:px-5 bg-[var(--zahed-petrol)] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="text-[11px] font-bold text-[var(--zahed-gold-soft)]">
                      {track.audienceBadge[locale] || track.audienceBadge.en}
                    </div>
                    <h3 className="font-editorial text-base sm:text-xl font-bold text-white leading-snug">
                      {track.title[locale] || track.title.en}
                    </h3>
                    <p className="text-xs text-white/85 leading-relaxed max-w-3xl">
                      {track.subtitle[locale] || track.subtitle.en}
                    </p>
                  </div>

                  <div className="shrink-0 sm:w-44 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-white/85">
                      <span className="font-bold text-[var(--zahed-gold-soft)] tabular-nums">
                        {doneCount}/{total}
                      </span>
                      <span className="font-bold tabular-nums">{trackPct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--zahed-gold)] transition-all duration-300"
                        style={{ width: `${trackPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Track Reading Steps */}
                <div className="p-4 sm:p-5 space-y-3">
                  <ol className="divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 overflow-hidden">
                    {trackArticles.map((art, idx) => {
                      const done = readSet.has(art.id);
                      return (
                        <li key={art.id}>
                          <button
                            type="button"
                            onClick={() => openArticle(art)}
                            className="w-full px-3.5 py-2.5 text-start flex items-center justify-between gap-3 hover:bg-[var(--bg-surface)] cursor-pointer transition-colors"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                                  done
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-[var(--zahed-petrol)]/10 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                                }`}
                              >
                                {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                                {art.title[locale] || art.title.en}
                              </span>
                            </div>
                            <ForwardIcon className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                          </button>
                        </li>
                      );
                    })}
                  </ol>

                  {/* Track Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                    {isComplete ? (
                      <button
                        type="button"
                        onClick={() => setCertTrack(track)}
                        className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:opacity-95 shadow-xs"
                      >
                        <Award className="w-4 h-4 shrink-0" />
                        <span>{uiExtra.issueCertBtn}</span>
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-[var(--text-muted)] inline-flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                          <span>{uiExtra.remainingToCert(total - doneCount)}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setCertTrack(track)}
                          className="min-h-[32px] px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer hover:border-[var(--zahed-gold)]"
                        >
                          <Award className="w-3.5 h-3.5 shrink-0" />
                          <span>{isAr ? 'معاينة الشهادة' : 'Preview Certificate'}</span>
                        </button>
                      </div>
                    )}

                    {nextUnread && (
                      <button
                        type="button"
                        onClick={() => openArticle(nextUnread)}
                        className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:opacity-95"
                      >
                        <span>{doneCount > 0 ? uiExtra.continueTrackBtn : uiExtra.startTrackBtn}</span>
                        <ForwardIcon className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 px-1">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              {copy.chaptersHeading}
            </h3>
            <span className="text-xs font-bold text-[var(--zahed-gold)] tabular-nums">
              {copy.articlesCount(ALL_YAQEEN_ARTICLES.length)}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {YAQEEN_CHAPTERS.map((chapter) => {
              const items = ALL_YAQEEN_ARTICLES.filter((a) => a.chapterId === chapter.id);
              const chapterRead = items.filter((a) => readSet.has(a.id)).length;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => openChapter(chapter.id)}
                  className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 flex flex-col justify-between gap-3.5 transition-colors cursor-pointer shadow-xs"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {chapter.eraBadge[locale]}
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
                        {copy.articlesCount(items.length)}
                        {chapterRead > 0 ? ` · ${chapterRead}/${items.length}` : ''}
                      </span>
                    </div>
                    <h4 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                      {chapter.title[locale]}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {chapter.subtitle[locale]}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span>{copy.openChapter}</span>
                    <ForwardIcon className="w-4 h-4 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <YaqeenCertificateModal track={certTrack} onClose={() => setCertTrack(null)} />
    </section>
  );
};
