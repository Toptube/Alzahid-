import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  HelpCircle,
  Home,
  Lightbulb,
  Palette,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  YAQEEN_ARTICLES,
  YAQEEN_CHAPTERS,
  YAQEEN_INTRO_COPY,
  type YaqeenArticle,
  type YaqeenChapter,
} from '../../data/yaqeenEncyclopediaData';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

interface YaqeenProofsWorkspaceProps {
  initialBranchId?: string;
}

export const YaqeenProofsWorkspace: React.FC<YaqeenProofsWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = YAQEEN_INTRO_COPY[locale] || YAQEEN_INTRO_COPY.en;

  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const topRef = useRef<HTMLDivElement | null>(null);

  // Support deep linking from Rafiqi directly to a chapter or article!
  useEffect(() => {
    if (!initialBranchId) return;
    const directArticle = YAQEEN_ARTICLES.find((a) => a.id === initialBranchId);
    if (directArticle) {
      setSelectedChapterId(directArticle.chapterId);
      setSelectedArticleId(directArticle.id);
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
    scrollToTop();
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return [];
    const normQ = normalizeArabicText(q).toLowerCase();
    return YAQEEN_ARTICLES.filter((a) => {
      const hay = normalizeArabicText(
        `${a.title.ar} ${a.title.en} ${a.title[locale]} ${a.question.ar} ${a.question[locale]} ${a.dialogueAnswer.ar} ${a.keywordsAr.join(' ')} ${a.keywordsEn.join(' ')}`
      ).toLowerCase();
      return hay.includes(normQ);
    });
  }, [searchQuery, locale]);

  const activeChapter: YaqeenChapter | null = useMemo(
    () => (selectedChapterId ? YAQEEN_CHAPTERS.find((c) => c.id === selectedChapterId) || null : null),
    [selectedChapterId]
  );

  const chapterArticles = useMemo(
    () =>
      selectedChapterId
        ? YAQEEN_ARTICLES.filter((a) => a.chapterId === selectedChapterId).sort(
            (a, b) => a.order - b.order
          )
        : [],
    [selectedChapterId]
  );

  const activeArticleIndex = useMemo(
    () => (selectedArticleId ? YAQEEN_ARTICLES.findIndex((a) => a.id === selectedArticleId) : -1),
    [selectedArticleId]
  );
  const activeArticle: YaqeenArticle | null =
    activeArticleIndex >= 0 ? YAQEEN_ARTICLES[activeArticleIndex] : null;
  const prevArticle = activeArticleIndex > 0 ? YAQEEN_ARTICLES[activeArticleIndex - 1] : null;
  const nextArticle =
    activeArticleIndex >= 0 && activeArticleIndex < YAQEEN_ARTICLES.length - 1
      ? YAQEEN_ARTICLES[activeArticleIndex + 1]
      : null;

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const ForwardIcon = isAr ? ArrowLeft : ArrowRight;

  // =========================================================================
  // VIEW 3: FULL-PAGE FOCUSED ARTICLE READER VIEW
  // =========================================================================
  if (activeArticle) {
    const parentChapter = YAQEEN_CHAPTERS.find((c) => c.id === activeArticle.chapterId);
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
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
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
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] cursor-pointer hover:border-[var(--accent-gold)]"
            >
              {copy.backToChapters}
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--accent-gold)]"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.homeBtn}</span>
            </button>
          </div>

          <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
            {activeArticleIndex + 1} / {YAQEEN_ARTICLES.length}
          </span>
        </div>

        {/* Article Main Card */}
        <article className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
          {/* Header Banner */}
          <div className="p-5 sm:p-7 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-2.5">
            {parentChapter && (
              <div className="text-xs font-bold text-[var(--zahed-gold)]">
                {parentChapter.eraBadge[locale]} · {parentChapter.title[locale]}
              </div>
            )}
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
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

            {/* 4. Quranic Evidence Box (Arabic Original + Selected-Language Meaning) */}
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

            {/* 5. Scholarly & Exegetical Insight */}
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-2">
              <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>{copy.scholarlyLabel}</span>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                {activeArticle.scholarlyInsight[locale]}
              </p>
            </div>

            {/* 6. Anchor of Certainty + Share in Studio */}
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
          </div>
        </article>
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
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BackIcon className="w-4 h-4 shrink-0" />
              <span>{copy.backToChapters}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.homeBtn}</span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-6 space-y-2">
          <div className="text-xs font-bold text-[var(--zahed-gold)]">
            {activeChapter.eraBadge[locale]}
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
            {activeChapter.title[locale]}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-3xl">
            {activeChapter.subtitle[locale]}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {chapterArticles.map((art) => (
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
              <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[var(--accent-secondary)]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>{art.sourceAttribution[locale]}</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    );
  }

  // =========================================================================
  // VIEW 1: ENCYCLOPEDIA OPENING MANIFESTO & CHRONOLOGICAL 7 CHAPTERS GRID
  // =========================================================================
  return (
    <section ref={topRef} className="space-y-6">
      {/* Opening Definition & Manifesto Card at Top of Page */}
      <div className="zahed-geo-surface rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-4 shadow-xs">
        <div className="space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
            {copy.title}
          </h2>
          <p className="text-sm sm:text-base font-semibold text-[var(--accent-secondary)] dark:text-[var(--zahed-gold)]">
            {copy.subtitle}
          </p>
          <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed pt-1">
            {copy.manifesto}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-700/30 bg-emerald-500/5 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300">
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{copy.authorityNote}</span>
        </div>

        {/* Instant Keyword Search Across All Chapters & Articles */}
        <div className="relative pt-1">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className="w-full min-h-[46px] ps-10 pe-4 py-2.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Live Search Results OR Chronological 7-Chapter Grid */}
      {searchQuery.trim() ? (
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
      ) : (
        <div className="space-y-4">
          <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] px-1">
            {copy.chaptersHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {YAQEEN_CHAPTERS.map((chapter) => {
              const count = YAQEEN_ARTICLES.filter((a) => a.chapterId === chapter.id).length;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => openChapter(chapter.id)}
                  className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 flex flex-col justify-between gap-3.5 transition-colors cursor-pointer shadow-xs"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {chapter.eraBadge[locale]}
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
                        {copy.articlesCount(count)}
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
    </section>
  );
};
