import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  BookOpenCheck,
  Compass,
  Globe,
  HeartPulse,
  Home,
  Palette,
  Scale,
  Search,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  MIRACLES_ARTICLES,
  MIRACLES_PILLARS,
  MIRACLES_UI_9,
  type MiracleArticle,
  type MiraclesPillar,
  type MiraclesPillarId,
} from '../../data/scientificMiraclesData';
import {
  getTreatiseById,
  QURAN_ENGINEERING_TREATISES,
  type QuranEngineeringTreatise,
} from '../../data/quranEngineeringData';
import {
  QuranEngineeringIndex,
  QuranEngineeringTreatiseReader,
} from './QuranEngineeringTreatiseView';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

type MiraclesViewState =
  | { kind: 'hub' }
  | { kind: 'pillar'; pillar: MiraclesPillar }
  | { kind: 'article'; pillar: MiraclesPillar; article: MiracleArticle }
  | { kind: 'treatise'; pillar: MiraclesPillar; treatise: QuranEngineeringTreatise };

function resolveMiraclesView(branchId?: string): MiraclesViewState {
  if (!branchId || branchId === 'all' || branchId === 'hub') return { kind: 'hub' };
  const directPillar = MIRACLES_PILLARS.find((p) => p.id === branchId);
  if (directPillar) return { kind: 'pillar', pillar: directPillar };
  const directTreatise = getTreatiseById(branchId);
  if (directTreatise) {
    const parent =
      MIRACLES_PILLARS.find((p) => p.id === 'miracles-quran-engineering') ||
      MIRACLES_PILLARS[MIRACLES_PILLARS.length - 1];
    return { kind: 'treatise', pillar: parent, treatise: directTreatise };
  }
  const directArticle = MIRACLES_ARTICLES.find((a) => a.id === branchId);
  if (directArticle) {
    const parent =
      MIRACLES_PILLARS.find((p) => p.id === directArticle.pillarId) || MIRACLES_PILLARS[0];
    return { kind: 'article', pillar: parent, article: directArticle };
  }
  return { kind: 'hub' };
}

function getPillarIcon(id: MiraclesPillarId) {
  switch (id) {
    case 'miracles-human':
      return HeartPulse;
    case 'miracles-cosmos':
      return Atom;
    case 'miracles-earth':
      return Globe;
    case 'miracles-history':
      return Compass;
    case 'miracles-numbers-ethics':
      return Scale;
    case 'miracles-sunnah':
      return BookOpenCheck;
    case 'miracles-quran-engineering':
      return Compass;
  }
}

interface MiraclesEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

export const MiraclesEncyclopediaWorkspace: React.FC<MiraclesEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = MIRACLES_UI_9[locale] || MIRACLES_UI_9.en;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [view, setView] = useState<MiraclesViewState>(() => resolveMiraclesView(initialBranchId));
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setView(resolveMiraclesView(initialBranchId));
  }, [initialBranchId]);

  const openRoute = (nextBranch?: string) => {
    setView(resolveMiraclesView(nextBranch));
    navigate({ view: 'encyclopedia', slug: 'miracles', branchId: nextBranch });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Search across all articles AND book-anchored Quran Engineering treatises on Hub
  const searchResults = useMemo(() => {
    const q = normalizeArabicText(searchQuery);
    if (!q) return [];
    return MIRACLES_ARTICLES.filter((a) => {
      const hay = normalizeArabicText(
        [a.titleAr, a.titleEn, a.subtitleAr, a.subtitleEn, a.scientificFactAr, ...a.keywords].join(' ')
      );
      return hay.includes(q);
    });
  }, [searchQuery]);

  const treatiseSearchResults = useMemo(() => {
    const q = normalizeArabicText(searchQuery);
    if (!q) return [];
    return QURAN_ENGINEERING_TREATISES.filter((t) => {
      const hay = normalizeArabicText(
        [
          t.titleAr,
          t.titleEn,
          t.subtitleAr,
          t.subtitleEn,
          t.bookProvenance.bookTitleAr,
          t.bookProvenance.authorAr,
          t.executiveSummaryAr,
          ...t.keywords,
        ].join(' ')
      );
      return hay.includes(q);
    });
  }, [searchQuery]);

  // Translate pillar titles & summaries on Hub / Pillar views for non-ar/en locales
  const pillarBatchSource = useMemo(() => {
    if (locale === 'ar' || locale === 'en') return [];
    const arr: string[] = [];
    for (const p of MIRACLES_PILLARS) {
      arr.push(p.titleEn, p.summaryEn);
    }
    return arr;
  }, [locale]);
  const pillarTranslated = useLiveTranslatedBatch(
    pillarBatchSource,
    locale,
    locale === 'ar' || locale === 'en'
  );

  const getPillarText = (p: MiraclesPillar) => {
    const idx = MIRACLES_PILLARS.findIndex((item) => item.id === p.id);
    if (isAr) return { title: p.titleAr, summary: p.summaryAr };
    if (locale === 'en') return { title: p.titleEn, summary: p.summaryEn };
    return {
      title: pillarTranslated[idx * 2] || p.titleEn,
      summary: pillarTranslated[idx * 2 + 1] || p.summaryEn,
    };
  };

  // Translate pillar articles list for non-ar/en locales
  const visibleListArticles = useMemo(() => {
    if (view.kind === 'pillar') {
      return MIRACLES_ARTICLES.filter((a) => a.pillarId === view.pillar.id);
    }
    return searchResults;
  }, [view, searchResults]);

  const listBatchSource = useMemo(() => {
    if (locale === 'ar' || locale === 'en' || view.kind === 'article') return [];
    const arr: string[] = [];
    for (const a of visibleListArticles) {
      arr.push(a.titleEn, a.subtitleEn);
    }
    return arr;
  }, [locale, visibleListArticles, view.kind]);
  const listTranslated = useLiveTranslatedBatch(
    listBatchSource,
    locale,
    locale === 'ar' || locale === 'en' || view.kind === 'article'
  );

  // Translate active article for non-ar/en locales
  const articleBatchSource = useMemo(() => {
    if (view.kind !== 'article' || locale === 'ar' || locale === 'en') return [];
    const a = view.article;
    return [
      a.titleEn,
      a.subtitleEn,
      a.quranVerse.translationEn,
      a.scientificFactEn,
      a.azharRuleNoteEn,
      ...a.reflectionParagraphsEn,
    ];
  }, [view, locale]);
  const articleTranslated = useLiveTranslatedBatch(
    articleBatchSource,
    locale,
    view.kind !== 'article' || locale === 'ar' || locale === 'en'
  );

  // =========================================================================
  // LEVEL 1: GATEWAY HUB
  // =========================================================================
  if (view.kind === 'hub') {
    return (
      <div className="space-y-5">
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
                <Sun className="w-4 h-4 shrink-0" />
                <span>{ui.badge}</span>
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
                {ui.hubTitle}
              </h2>
              <p className="text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">
                {ui.hubSubtitle}
              </p>
            </div>
            <ShareDirectLinkButton
              route={{ view: 'encyclopedia', slug: 'miracles' }}
              title={ui.hubTitle}
              variant="onDark"
            />
          </div>

          <div className="rounded-xl border border-[var(--zahed-gold)]/35 bg-[#0a212a] p-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--zahed-gold)]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{ui.methodologyBannerTitle}</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">
              {ui.methodologyBannerBody}
            </p>
          </div>

          <div className="relative max-w-2xl">
            <Search className="w-4 h-4 text-[var(--zahed-gold)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[44px] ps-10 pe-4 py-2 rounded-xl border border-white/20 bg-[#0b232e] text-white placeholder:text-white/55 text-sm"
            />
          </div>
        </section>

        {/* Live Search Results (when user types a query) */}
        {searchQuery.trim() ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {treatiseSearchResults.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => openRoute(tr.id)}
                className="text-start rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {isAr ? tr.bookProvenance.bookTitleAr : tr.bookProvenance.bookTitleEn}
                  </span>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                    {isAr ? tr.titleAr : tr.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                    {isAr ? tr.executiveSummaryAr : tr.executiveSummaryEn}
                  </p>
                </div>
                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{isAr ? 'اقرأ المجلد المرجعي' : 'Read Reference Monograph'}</span>
                  <ForwardArrow className="w-4 h-4" />
                </div>
              </button>
            ))}
            {searchResults.map((article, idx) => (
              <button
                key={article.id}
                type="button"
                onClick={() => openRoute(article.id)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {isAr ? article.quranVerse.referenceAr : article.quranVerse.referenceEn}
                  </span>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                    {isAr
                      ? article.titleAr
                      : locale === 'en'
                        ? article.titleEn
                        : listTranslated[idx * 2] || article.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isAr
                      ? article.subtitleAr
                      : locale === 'en'
                        ? article.subtitleEn
                        : listTranslated[idx * 2 + 1] || article.subtitleEn}
                  </p>
                </div>
                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{ui.readArticle}</span>
                  <ForwardArrow className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Pillars Gateway Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MIRACLES_PILLARS.map((pillar) => {
              const Icon = getPillarIcon(pillar.id);
              const isEngineeringPillar = pillar.id === 'miracles-quran-engineering';
              const count = isEngineeringPillar
                ? QURAN_ENGINEERING_TREATISES.length
                : MIRACLES_ARTICLES.filter((a) => a.pillarId === pillar.id).length;
              const txt = getPillarText(pillar);
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => openRoute(pillar.id)}
                  className={`text-start rounded-2xl border bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 sm:p-6 transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                    isEngineeringPillar
                      ? 'border-[var(--accent-gold-line)] md:col-span-2'
                      : 'border-[var(--border-hairline)]'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--accent-secondary)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{ui.homeLabel}</span>
                      </span>
                      <span className="text-[var(--text-muted)]">
                        {formatDigits(count, isAr)}{' '}
                        {isEngineeringPillar
                          ? isAr
                            ? 'مجلدات مرجعية'
                            : 'reference monographs'
                          : ui.articlesCount}
                      </span>
                    </div>
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                      {txt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {txt.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span>
                      {isEngineeringPillar
                        ? isAr
                          ? 'تصفح المجلدات المرجعية'
                          : 'Explore Reference Monographs'
                        : ui.explorePillar}
                    </span>
                    <ForwardArrow className="w-4 h-4 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // SHARED BREADCRUMB BAR (LEVEL 2 & LEVEL 3)
  // =========================================================================
  const pillarTxt = getPillarText(view.pillar);
  const currentTitle =
    view.kind === 'pillar'
      ? pillarTxt.title
      : view.kind === 'treatise'
        ? isAr
          ? view.treatise.titleAr
          : view.treatise.titleEn
        : isAr
          ? view.article.titleAr
          : locale === 'en'
            ? view.article.titleEn
            : articleTranslated[0] || view.article.titleEn;

  const isLeafView = view.kind === 'article' || view.kind === 'treatise';

  return (
    <div className="space-y-5">
      <nav
        aria-label={ui.homeLabel}
        className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
          <button
            type="button"
            onClick={() => openRoute(undefined)}
            className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{ui.homeLabel}</span>
          </button>
          {isLeafView && (
            <>
              <span className="text-[var(--text-muted)]">/</span>
              <button
                type="button"
                onClick={() => openRoute(view.pillar.id)}
                className="font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer break-words leading-snug max-w-[200px]"
              >
                {pillarTxt.title}
              </button>
            </>
          )}
          <span className="text-[var(--text-muted)]">/</span>
          <span className="font-semibold text-[var(--text-primary)] break-words leading-snug">{currentTitle}</span>
        </div>

        <button
          type="button"
          onClick={() =>
            isLeafView ? openRoute(view.pillar.id) : openRoute(undefined)
          }
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer shrink-0"
        >
          <BackArrow className="w-3.5 h-3.5" />
          <span>{isLeafView ? ui.backToPillar : ui.backToHub}</span>
        </button>
      </nav>

      {/* LEVEL 2: PILLAR INDEX (Book-Anchored Monographs for Quran Engineering OR Standard Pillar Articles) */}
      {view.kind === 'pillar' && view.pillar.id === 'miracles-quran-engineering' && (
        <QuranEngineeringIndex onSelectTreatise={(id) => openRoute(id)} />
      )}

      {view.kind === 'pillar' && view.pillar.id !== 'miracles-quran-engineering' && (
        <div className="space-y-5">
          <header className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 space-y-2">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold">{pillarTxt.title}</h2>
            <p className="text-sm text-[var(--zahed-ivory)]/85 max-w-3xl leading-relaxed">
              {pillarTxt.summary}
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleListArticles.map((article, idx) => (
              <button
                key={article.id}
                type="button"
                onClick={() => openRoute(article.id)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-xs font-bold text-[var(--accent-secondary)]">
                    {isAr ? article.quranVerse.referenceAr : article.quranVerse.referenceEn}
                  </span>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {isAr
                      ? article.titleAr
                      : locale === 'en'
                        ? article.titleEn
                        : listTranslated[idx * 2] || article.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isAr
                      ? article.subtitleAr
                      : locale === 'en'
                        ? article.subtitleEn
                        : listTranslated[idx * 2 + 1] || article.subtitleEn}
                  </p>
                </div>
                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{ui.readArticle}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* LEVEL 3A: BOOK-ANCHORED MONOGRAPH READER (QURAN ENGINEERING) */}
      {view.kind === 'treatise' && (
        <QuranEngineeringTreatiseReader
          treatise={view.treatise}
          onSelectTreatise={(id) => openRoute(id)}
        />
      )}

      {/* LEVEL 3: FULL DOSSIER READER */}
      {view.kind === 'article' && (() => {
        const a = view.article;
        const title = isAr
          ? a.titleAr
          : locale === 'en'
            ? a.titleEn
            : articleTranslated[0] || a.titleEn;
        const subtitle = isAr
          ? a.subtitleAr
          : locale === 'en'
            ? a.subtitleEn
            : articleTranslated[1] || a.subtitleEn;
        const verseTranslation =
          locale === 'en'
            ? a.quranVerse.translationEn
            : articleTranslated[2] || a.quranVerse.translationEn;
        const sciFact = isAr
          ? a.scientificFactAr
          : locale === 'en'
            ? a.scientificFactEn
            : articleTranslated[3] || a.scientificFactEn;
        const azharNote = isAr
          ? a.azharRuleNoteAr
          : locale === 'en'
            ? a.azharRuleNoteEn
            : articleTranslated[4] || a.azharRuleNoteEn;
        const reflections = isAr
          ? a.reflectionParagraphsAr
          : locale === 'en'
            ? a.reflectionParagraphsEn
            : a.reflectionParagraphsEn.map((p, i) => articleTranslated[5 + i] || p);

        const hasQuranVerse = a.surahNumber > 0 && a.ayahNumber > 0;
        const speechSegments: SpeechSegment[] = hasQuranVerse
          ? [
              { kind: 'tts', text: `${title}. ${subtitle}`, lang: locale, style: 'scholar' },
              { kind: 'quran', ref: { surah: a.surahNumber, fromAyah: a.ayahNumber } },
              {
                kind: 'tts',
                text: `${ui.scientificFactHeading}: ${sciFact} ${reflections.join(' ')} ${ui.azharNoteHeading}: ${azharNote}`,
                lang: locale,
                style: 'scholar',
              },
            ]
          : [
              {
                kind: 'tts',
                text: `${title}. ${isAr ? a.quranVerse.arabicText : verseTranslation}. ${ui.scientificFactHeading}: ${sciFact} ${reflections.join(' ')} ${ui.azharNoteHeading}: ${azharNote}`,
                lang: locale,
                style: 'scholar',
              },
            ];

        return (
          <article className="space-y-5">
            <header className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2 max-w-3xl">
                  <p className="text-xs font-bold text-[var(--zahed-gold)]">{pillarTxt.title}</p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
                    {title}
                  </h2>
                  <p className="text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">{subtitle}</p>
                </div>
                <ShareDirectLinkButton
                  route={{ view: 'encyclopedia', slug: 'miracles', branchId: a.id }}
                  title={title}
                  variant="onDark"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <SpeakArabicButton
                  id={`miracle_${a.id}_${locale}`}
                  textAr={`${title}. ${sciFact} ${reflections.join(' ')}`}
                  segments={speechSegments}
                  speechLang={locale}
                  voiceStyle="scholar"
                />
                {hasQuranVerse && (
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        sessionStorage.setItem(
                          'zahed_quran_jump_target',
                          JSON.stringify({
                            surah: a.surahNumber,
                            ayah: a.ayahNumber || 1,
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
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[var(--zahed-gold)]" />
                    <span>{ui.openInMushaf}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    queueStudioCardAndNavigate(
                      {
                        kicker: title,
                        mainText: isAr ? a.quranVerse.arabicText : a.quranVerse.translationEn,
                        source: isAr ? a.quranVerse.referenceAr : a.quranVerse.referenceEn,
                        isQuranText: isAr,
                        lockedContent: true,
                      },
                      navigate
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
                >
                  <Palette className="w-4 h-4 text-[var(--zahed-gold)]" />
                  <span>{ui.studioCard}</span>
                </button>
              </div>
            </header>

            {/* Quranic Verse Block */}
            <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-3 text-center">
              <p className="text-xs font-bold text-[var(--accent-secondary)]">
                {isAr ? a.quranVerse.referenceAr : a.quranVerse.referenceEn}
              </p>
              <p
                dir="rtl"
                className={
                  hasQuranVerse
                    ? 'font-quran text-2xl sm:text-3xl leading-[2.2] text-[var(--text-primary)]'
                    : 'font-editorial text-xl sm:text-2xl leading-[2.0] text-[var(--text-primary)]'
                }
              >
                {hasQuranVerse ? `﴿${a.quranVerse.arabicText}﴾` : `«${a.quranVerse.arabicText}»`}
              </p>
              {!isAr && (
                <p className="text-sm text-[var(--text-secondary)] italic max-w-2xl mx-auto">
                  {verseTranslation}
                </p>
              )}
            </section>

            {/* Established Scientific Fact */}
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {ui.scientificFactHeading}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[2.0] whitespace-pre-line">
                {sciFact}
              </p>

              <div className="space-y-3 pt-2">
                {reflections.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-[var(--text-secondary)] leading-[2.0]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </section>

            {/* Al-Azhar Rule & Sources */}
            <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-6 space-y-4">
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-[var(--accent-secondary)] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{ui.azharNoteHeading}</span>
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                  {azharNote}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] space-y-1.5">
                <p className="text-xs font-bold text-[var(--text-muted)]">{ui.sourcesHeading}</p>
                <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {(isAr ? a.sourcesAr : a.sourcesEn).map((src, idx) => (
                    <li key={idx}>• {src}</li>
                  ))}
                </ul>
              </div>
            </section>
          </article>
        );
      })()}
    </div>
  );
};
