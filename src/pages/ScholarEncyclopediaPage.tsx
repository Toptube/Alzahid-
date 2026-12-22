import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Home,
  ImageDown,
  Palette,
  Scale,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SpeakArabicButton } from '../components/common/SpeakArabicButton';
import { ShareDirectLinkButton } from '../components/common/ShareDirectLinkButton';
import {
  ScholarQuoteCardModal,
  type ScholarQuoteCardPayload,
} from '../components/scholars/ScholarQuoteCardModal';
import { useApp } from '../context/AppContext';
import { pickLoc8 } from '../data/scholarsHelpers';
import type { AppLocale } from '../i18n/languages';
import {
  getScholarAdjacent,
  getScholarAllChapters,
  getScholarById,
  loadScholarBookmarkedChapters,
  loadScholarReadChapters,
  saveScholarBookmarkedChapters,
  saveScholarReadChapters,
  SCHOLARS_ENCYCLOPEDIAS,
} from '../data/scholarsRegistry';
import { SCHOLARS_UI_I18N } from '../data/scholarsUiI18n';
import { parseQuranRefFromSource } from '../lib/humanAdhkarAudioService';
import { requireSignedInForFeature } from '../lib/guestAuthGate';
import { useLiveTranslatedBatch } from '../lib/liveTranslateClient';
import { stopOfflineSpeech } from '../lib/offlineSpeechService';
import { queueStudioCardAndNavigate } from '../lib/studioBridge';
import type { ScholarCategoryId } from '../types/scholars';

interface ScholarEncyclopediaPageProps {
  scholarId: string;
  initialVolumeId?: string;
  initialChapterId?: string;
}

const SCHOLAR_MEDIA_COPY: Record<
  AppLocale,
  { quoteCard: string; signatureCard: string; fullAudio: string }
> = {
  ar: { quoteCard: 'بطاقة اقتباس (PNG)', signatureCard: 'بطاقة كلمة العالِم', fullAudio: 'استماع للباب كاملاً' },
  en: { quoteCard: 'Quote Card (PNG)', signatureCard: 'Scholar Quote Card', fullAudio: 'Listen Full Chapter' },
  es: { quoteCard: 'Tarjeta de Cita (PNG)', signatureCard: 'Tarjeta del Sabio', fullAudio: 'Escuchar capítulo' },
  fr: { quoteCard: 'Carte Citation (PNG)', signatureCard: 'Carte du Savant', fullAudio: 'Écouter le chapitre' },
  nl: { quoteCard: 'Citaatkaart (PNG)', signatureCard: 'Citaatkaart Geleerde', fullAudio: 'Hoofdstuk luisteren' },
  de: { quoteCard: 'Zitatkarte (PNG)', signatureCard: 'Gelehrten-Zitatkarte', fullAudio: 'Kapitel anhören' },
  tr: { quoteCard: 'Alıntı Kartı (PNG)', signatureCard: 'Âlim Alıntı Kartı', fullAudio: 'Bölümü Dinle' },
  id: { quoteCard: 'Kartu Kutipan (PNG)', signatureCard: 'Kartu Kutipan Ulama', fullAudio: 'Dengar Bab Penuh' },
  it: { quoteCard: 'Scheda Citazione (PNG)', signatureCard: 'Scheda dello Studioso', fullAudio: 'Ascolta capitolo' },
};

export const ScholarEncyclopediaPage: React.FC<ScholarEncyclopediaPageProps> = ({
  scholarId,
  initialVolumeId,
  initialChapterId,
}) => {
  const { locale, navigate, goBack, goHome, canGoBack } = useApp();
  const isRtl = locale === 'ar';
  const ui = SCHOLARS_UI_I18N[locale] || SCHOLARS_UI_I18N.ar;

  const scholar = useMemo(
    () => getScholarById(scholarId) || SCHOLARS_ENCYCLOPEDIAS[0],
    [scholarId]
  );

  const adjacent = useMemo(() => getScholarAdjacent(scholar.id), [scholar.id]);
  const allChapters = useMemo(() => getScholarAllChapters(scholar), [scholar]);

  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(
    initialChapterId || null
  );
  const [expandedVolumes, setExpandedVolumes] = useState<Record<string, boolean>>({});
  const [showOverview, setShowOverview] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ScholarCategoryId | 'all'>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [showArabicOriginal, setShowArabicOriginal] = useState(false);
  const [quoteModalPayload, setQuoteModalPayload] = useState<ScholarQuoteCardPayload | null>(null);
  const mediaUi = SCHOLAR_MEDIA_COPY[locale] || SCHOLAR_MEDIA_COPY.en;

  const [readChapters, setReadChapters] = useState<string[]>(() => loadScholarReadChapters());
  const [bookmarkedChapters, setBookmarkedChapters] = useState<string[]>(() =>
    loadScholarBookmarkedChapters()
  );

  // Strict Stop-On-Leave: stop speech immediately on unmount or when switching scholar/chapter
  useEffect(() => {
    return () => {
      stopOfflineSpeech();
    };
  }, []);

  useEffect(() => {
    stopOfflineSpeech();
  }, [scholar.id, selectedChapterId]);

  // Sync state when switching between scholars (Prev/Next navigation)
  useEffect(() => {
    setSelectedChapterId(initialChapterId || null);
    setSearchQuery('');
    setCategoryFilter('all');
    setSavedOnly(false);
    setShowOverview(false);
    const initialExpanded: Record<string, boolean> = {};
    scholar.volumes.forEach((v, idx) => {
      initialExpanded[v.id] = initialVolumeId ? v.id === initialVolumeId : idx === 0 || true;
    });
    setExpandedVolumes(initialExpanded);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [scholar.id, initialVolumeId, initialChapterId, scholar.volumes]);

  const readSet = useMemo(() => new Set(readChapters), [readChapters]);
  const bookmarkSet = useMemo(() => new Set(bookmarkedChapters), [bookmarkedChapters]);

  const scholarReadCount = useMemo(
    () => allChapters.filter(({ chapter }) => readSet.has(chapter.id)).length,
    [allChapters, readSet]
  );

  const toggleRead = (chapterId: string) => {
    setReadChapters((prev) => {
      const exists = prev.includes(chapterId);
      const next = exists ? prev.filter((id) => id !== chapterId) : [...prev, chapterId];
      saveScholarReadChapters(next);
      return next;
    });
  };

  const toggleBookmark = (chapterId: string) => {
    if (!requireSignedInForFeature('bookmark')) return;
    setBookmarkedChapters((prev) => {
      const exists = prev.includes(chapterId);
      const next = exists ? prev.filter((id) => id !== chapterId) : [...prev, chapterId];
      saveScholarBookmarkedChapters(next);
      return next;
    });
  };

  const openChapter = (volumeId: string, chapterId: string) => {
    setSelectedChapterId(chapterId);
    navigate({
      view: 'scholar',
      scholarId: scholar.id,
      volumeId,
      chapterId,
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeChapterToVolumes = () => {
    setSelectedChapterId(null);
    navigate({ view: 'scholar', scholarId: scholar.id });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (selectedChapterId) {
      closeChapterToVolumes();
      return;
    }
    if (canGoBack) {
      goBack();
    } else {
      navigate({ view: 'encyclopedia', slug: 'library' });
    }
  };

  const handleCloseToDirectory = () => {
    navigate({ view: 'encyclopedia', slug: 'library' });
  };

  const activeChapterIndex = useMemo(
    () =>
      selectedChapterId
        ? allChapters.findIndex((item) => item.chapter.id === selectedChapterId)
        : -1,
    [allChapters, selectedChapterId]
  );

  const activeEntry = activeChapterIndex >= 0 ? allChapters[activeChapterIndex] : null;
  const prevChapterEntry = activeChapterIndex > 0 ? allChapters[activeChapterIndex - 1] : null;
  const nextChapterEntry =
    activeChapterIndex >= 0 && activeChapterIndex < allChapters.length - 1
      ? allChapters[activeChapterIndex + 1]
      : null;

  // Live 9-language translation for chapter exposition & rulings when locale is outside ar/en
  const needsLiveChapterTr = Boolean(activeEntry) && locale !== 'ar' && locale !== 'en';
  const activeChapterTrInputs = useMemo(() => {
    if (!needsLiveChapterTr || !activeEntry) return [];
    const ch = activeEntry.chapter;
    return [
      ...ch.bodyEn.split('\n\n'),
      ...ch.keyRulingsEn,
      ch.proof.translationEn,
      ch.sourceCitationEn,
      ch.azharVerificationNoteEn,
    ];
  }, [needsLiveChapterTr, activeEntry]);
  const activeChapterTrOutputs = useLiveTranslatedBatch(
    activeChapterTrInputs,
    locale,
    !needsLiveChapterTr
  );

  const activeTranslatedParas = useMemo(() => {
    if (!activeEntry) return [];
    if (isRtl) return activeEntry.chapter.bodyAr.split('\n\n');
    const enParas = activeEntry.chapter.bodyEn.split('\n\n');
    if (!needsLiveChapterTr) return enParas;
    return enParas.map((p, i) => activeChapterTrOutputs[i] || p);
  }, [activeEntry, isRtl, needsLiveChapterTr, activeChapterTrOutputs]);

  const activeTranslatedRulings = useMemo(() => {
    if (!activeEntry) return [];
    if (isRtl) return activeEntry.chapter.keyRulingsAr;
    const enRulings = activeEntry.chapter.keyRulingsEn;
    if (!needsLiveChapterTr) return enRulings;
    const offset = activeEntry.chapter.bodyEn.split('\n\n').length;
    return enRulings.map((r, i) => activeChapterTrOutputs[offset + i] || r);
  }, [activeEntry, isRtl, needsLiveChapterTr, activeChapterTrOutputs]);

  const filteredVolumes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scholar.volumes
      .map((vol) => {
        const chapters = vol.chapters.filter((ch) => {
          if (categoryFilter !== 'all' && ch.category !== categoryFilter) return false;
          if (savedOnly && !bookmarkSet.has(ch.id)) return false;
          if (!q) return true;
          const hay = [
            pickLoc8(ch.title, locale),
            pickLoc8(ch.summary, locale),
            ch.title.ar,
            ch.title.en,
            ch.bodyAr,
            ch.bodyEn,
            ...ch.keywords,
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        });
        return { ...vol, chapters };
      })
      .filter((vol) => vol.chapters.length > 0);
  }, [scholar.volumes, searchQuery, categoryFilter, savedOnly, bookmarkSet, locale]);

  const progressPct =
    allChapters.length > 0 ? Math.round((scholarReadCount / allChapters.length) * 100) : 0;

  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const PrevChevron = isRtl ? ChevronRight : ChevronLeft;
  const NextChevron = isRtl ? ChevronLeft : ChevronRight;

  return (
    <div className="max-w-5xl mx-auto space-y-5" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Dedicated Top Navigation Bar: Back, Prev/Next Scholar, Home, Close */}
      <nav
        aria-label={pickLoc8(scholar.name, locale)}
        className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-2 sm:px-3.5 flex flex-wrap items-center justify-between gap-2 shadow-xs"
      >
        {/* Start group: Back + Home */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleBack}
            className="min-h-[38px] px-2.5 sm:px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <BackArrow className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.navBack}</span>
          </button>

          <button
            type="button"
            onClick={goHome}
            className="min-h-[38px] px-2.5 sm:px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <Home className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.navHome}</span>
          </button>
        </div>

        {/* Center/End group: Prev Scholar, Counter, Next Scholar, Close */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => navigate({ view: 'scholar', scholarId: adjacent.prev.id })}
            title={pickLoc8(adjacent.prev.name, locale)}
            className="min-h-[38px] px-2.5 sm:px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <PrevChevron className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.navPrevScholar}</span>
          </button>

          <span className="px-2 text-[11px] font-bold text-[var(--text-muted)] whitespace-nowrap select-none">
            {adjacent.index + 1} / {adjacent.total}
          </span>

          <button
            type="button"
            onClick={() => navigate({ view: 'scholar', scholarId: adjacent.next.id })}
            title={pickLoc8(adjacent.next.name, locale)}
            className="min-h-[38px] px-2.5 sm:px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <span>{ui.navNextScholar}</span>
            <NextChevron className="w-3.5 h-3.5 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleCloseToDirectory}
            aria-label={ui.navClose}
            title={ui.navClose}
            className="min-h-[38px] px-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-red-400 hover:text-red-600 dark:hover:text-red-400 text-xs font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{ui.navClose}</span>
          </button>
        </div>
      </nav>

      {/* Compact Emerald Scholar Header */}
      <header className="rounded-2xl bg-[var(--zahed-petrol)] text-white px-4 py-4 sm:px-6 sm:py-5 border border-[var(--zahed-gold)]/25 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 border border-[var(--zahed-gold)]/45 text-[var(--zahed-gold-soft)] flex items-center justify-center font-bold text-xl sm:text-2xl shrink-0">
              {isRtl ? scholar.monogramAr : scholar.monogramLatin}
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-[var(--zahed-gold-soft)]">
                {String(scholar.order).padStart(2, '0')} · {ui.categories[scholar.primaryCategory]} ·{' '}
                {isRtl ? scholar.eraAr : scholar.eraEn}
              </div>
              <h1 className="mt-0.5 text-lg sm:text-2xl font-bold leading-snug text-white">
                {pickLoc8(scholar.name, locale)}
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85 leading-relaxed">
                {pickLoc8(scholar.epithet, locale)}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:items-end gap-2 border-t sm:border-t-0 border-white/15 pt-2.5 sm:pt-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setQuoteModalPayload({
                    scholarName: pickLoc8(scholar.name, locale),
                    scholarEpithet: pickLoc8(scholar.epithet, locale),
                    quoteText: isRtl ? scholar.signatureQuoteAr : scholar.signatureQuoteEn,
                    quoteTextAr: scholar.signatureQuoteAr,
                    sourceLine: pickLoc8(scholar.azharAccreditation, locale),
                  })
                }
                className="min-h-[32px] px-2.5 rounded-lg bg-white/12 hover:bg-white/20 border border-[var(--zahed-gold)]/45 text-[11px] font-bold text-[var(--zahed-gold-soft)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
              >
                <ImageDown className="w-3.5 h-3.5 shrink-0" />
                <span>{mediaUi.signatureCard}</span>
              </button>
              <SpeakArabicButton
                id={`scholar-sig-header-${scholar.id}`}
                textAr={`${scholar.name.ar}. ${scholar.signatureQuoteAr}`}
                compact
              />
              <ShareDirectLinkButton
                route={{ view: 'scholar', scholarId: scholar.id }}
                title={`${pickLoc8(scholar.name, locale)} — الزاهد`}
                description={pickLoc8(scholar.epithet, locale)}
                compact
                variant="onDark"
              />
            </div>
            <div className="text-xs font-bold text-[var(--zahed-gold-soft)] whitespace-nowrap">
              {scholar.volumes.length} {ui.volumesLabel} · {allChapters.length} {ui.chaptersLabel}
            </div>
            {(scholar.id === 'imam-shafii' || scholar.id === 'abu-hamid-ghazali') && (
              <button
                type="button"
                onClick={() =>
                  navigate({
                    view: 'encyclopedia',
                    slug: 'fiqh',
                    branchId: scholar.id === 'imam-shafii' ? 'kitab-al-umm' : 'ghazali-ihya-fiqh',
                  })
                }
                className="min-h-[30px] px-2.5 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer hover:opacity-95"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {scholar.id === 'imam-shafii'
                    ? isRtl
                      ? 'افتح موسوعة «كتاب الأم»'
                      : 'Open Kitab al-Umm'
                    : isRtl
                      ? 'افتح موسوعة الإحياء والبسيط والوسيط والوجيز'
                      : 'Open Ihya’ & Fiqh Trilogy'}
                </span>
              </button>
            )}
            <div className="w-full sm:w-44">
              <div className="flex items-center justify-between text-[11px] text-white/80 mb-1">
                <span>{ui.readingProgressLabel}</span>
                <span className="font-bold text-white">
                  {scholarReadCount}/{allChapters.length} ({progressPct}%)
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
      </header>

      {/* Collapsible Biography, Landmark Works & Al-Azhar Accreditation Bar */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowOverview((prev) => !prev)}
          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-start cursor-pointer hover:bg-[var(--bg-canvas)]/60 transition-colors"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                {ui.accreditationTitle} · {ui.biographyTitle}
              </div>
              <p className="text-[11px] text-[var(--text-muted)] truncate">
                {pickLoc8(scholar.fatwaAlignmentNote, locale)}
              </p>
            </div>
          </div>
          {showOverview ? (
            <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          )}
        </button>

        {showOverview && (
          <div className="px-4 pb-4 pt-2 border-t border-[var(--border-hairline)] space-y-4">
            {/* Signature Quote with Audio & Quote Card */}
            <blockquote className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--accent-gold-line)] px-4 py-3 text-center space-y-2.5">
              <p className="text-sm sm:text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold-soft)] leading-relaxed">
                {isRtl ? scholar.signatureQuoteAr : scholar.signatureQuoteEn}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <SpeakArabicButton
                  id={`scholar-sig-${scholar.id}`}
                  textAr={`${scholar.name.ar}. ${scholar.signatureQuoteAr}`}
                  compact
                />
                <button
                  type="button"
                  onClick={() =>
                    setQuoteModalPayload({
                      scholarName: pickLoc8(scholar.name, locale),
                      scholarEpithet: pickLoc8(scholar.epithet, locale),
                      quoteText: isRtl ? scholar.signatureQuoteAr : scholar.signatureQuoteEn,
                      quoteTextAr: scholar.signatureQuoteAr,
                      sourceLine: pickLoc8(scholar.azharAccreditation, locale),
                    })
                  }
                  className="min-h-[32px] px-3 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ImageDown className="w-3.5 h-3.5 shrink-0" />
                  <span>{mediaUi.quoteCard}</span>
                </button>
              </div>
            </blockquote>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Biography + Works */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {ui.biographyTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pickLoc8(scholar.biography, locale)}
                </p>
                <div className="pt-1">
                  <h4 className="text-xs font-bold text-[var(--text-primary)] mb-1.5">
                    {ui.landmarkWorksTitle}
                  </h4>
                  <ul className="space-y-1">
                    {(isRtl ? scholar.landmarkWorksAr : scholar.landmarkWorksEn).map((work, i) => (
                      <li
                        key={i}
                        className="text-xs text-[var(--text-secondary)] flex items-start gap-2"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0 mt-0.5" />
                        <span>{work}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Al-Azhar Accreditation + Fatwa Verification */}
              <div className="space-y-3">
                <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{ui.accreditationTitle}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {pickLoc8(scholar.azharAccreditation, locale)}
                  </p>
                </div>

                <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <Scale className="w-4 h-4 shrink-0" />
                    <span>{ui.fatwaReviewTitle}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {pickLoc8(scholar.fatwaAlignmentNote, locale)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Main Content: Either Dedicated Chapter Reader View OR Complete Volumes Index */}
      {activeEntry ? (
        <article className="space-y-4">
          {/* Chapter Reader Top Bar */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={closeChapterToVolumes}
              className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BackArrow className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.backToVolumes}</span>
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              <SpeakArabicButton
                id={`scholar-full-chapter-${activeEntry.chapter.id}-${locale}`}
                textAr={
                  isRtl
                    ? [
                        activeEntry.chapter.title.ar,
                        activeEntry.chapter.summary.ar,
                        activeEntry.chapter.proof.textAr,
                        activeEntry.chapter.bodyAr,
                        ...activeEntry.chapter.keyRulingsAr,
                      ].join('. ')
                    : [
                        pickLoc8(activeEntry.chapter.title, locale),
                        pickLoc8(activeEntry.chapter.summary, locale),
                        activeEntry.chapter.proof.translationEn,
                        activeEntry.chapter.bodyEn,
                        ...activeEntry.chapter.keyRulingsEn,
                      ].join('. ')
                }
                speechLang={isRtl ? 'ar' : locale}
                voiceStyle="scholar"
                compact
              />
              <button
                type="button"
                onClick={() => toggleBookmark(activeEntry.chapter.id)}
                className={`min-h-[38px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  bookmarkSet.has(activeEntry.chapter.id)
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                }`}
              >
                {bookmarkSet.has(activeEntry.chapter.id) ? (
                  <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Bookmark className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>
                  {bookmarkSet.has(activeEntry.chapter.id) ? ui.bookmarkedBtn : ui.bookmarkBtn}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleRead(activeEntry.chapter.id)}
                className={`min-h-[38px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  readSet.has(activeEntry.chapter.id)
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-emerald-600'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {readSet.has(activeEntry.chapter.id) ? ui.markedRead : ui.markRead}
                </span>
              </button>
            </div>
          </div>

          {/* Chapter Content — Open Editorial Flow (Zero Nested Box-in-Box) */}
          <div className="pt-2 space-y-5">
            {/* Chapter Heading & Unboxed Meta */}
            <div className="space-y-1.5 border-b border-[var(--border-hairline)] pb-4">
              <div className="text-xs font-bold text-[var(--zahed-gold)]">
                {ui.volumePrefix} {activeEntry.volume.number} ·{' '}
                {pickLoc8(activeEntry.volume.title, locale)} ·{' '}
                {ui.categories[activeEntry.chapter.category]}
              </div>
              <h2 className="text-lg sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                {pickLoc8(activeEntry.chapter.title, locale)}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {pickLoc8(activeEntry.chapter.summary, locale)}
              </p>
            </div>

            {/* Authenticated Proof Card */}
            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {ui.proofHeading}
                </span>
                <SpeakArabicButton
                  id={`scholar-proof-${activeEntry.chapter.id}`}
                  textAr={activeEntry.chapter.proof.textAr}
                  quranRef={
                    activeEntry.chapter.proof.type === 'quran'
                      ? parseQuranRefFromSource(activeEntry.chapter.proof.sourceAr) || undefined
                      : undefined
                  }
                />
              </div>
              <p
                dir="rtl"
                className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-loose text-right font-arabic"
              >
                {activeEntry.chapter.proof.textAr}
              </p>
              {!isRtl && (
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] italic leading-relaxed">
                  {activeEntry.chapter.proof.translationEn}
                </p>
              )}
              <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                {isRtl ? activeEntry.chapter.proof.sourceAr : activeEntry.chapter.proof.sourceEn}
              </div>
            </div>

            {/* Scholarly Exposition */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {ui.explanationHeading}
                </h3>
                <div className="flex items-center gap-2">
                  {!isRtl && (
                    <button
                      type="button"
                      onClick={() => setShowArabicOriginal((prev) => !prev)}
                      className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] underline cursor-pointer"
                    >
                      {showArabicOriginal ? 'Hide Arabic' : 'Read Arabic Original'}
                    </button>
                  )}
                  <SpeakArabicButton
                    id={`scholar-body-${activeEntry.chapter.id}-${locale}`}
                    textAr={
                      isRtl
                        ? `${activeEntry.chapter.title.ar}. ${activeEntry.chapter.bodyAr}`
                        : `${pickLoc8(activeEntry.chapter.title, locale)}. ${activeEntry.chapter.bodyEn}`
                    }
                    speechLang={isRtl ? 'ar' : locale}
                    voiceStyle="scholar"
                  />
                </div>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[var(--text-primary)] leading-loose">
                {activeTranslatedParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {!isRtl && showArabicOriginal && (
                <div
                  dir="rtl"
                  className="mt-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-4 space-y-2 text-sm text-[var(--text-primary)] leading-loose text-right"
                >
                  {activeEntry.chapter.bodyAr.split('\n\n').map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Key Rulings & Practical Takeaways */}
            <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-4 space-y-2.5">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                {ui.rulingsHeading}
              </h3>
              <ol className="space-y-2">
                {activeTranslatedRulings.map((item, i) => (
                  <li
                    key={i}
                    className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-md bg-[var(--zahed-petrol)] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Source & Al-Azhar Verification Box */}
            <div className="rounded-2xl border border-emerald-700/25 bg-emerald-700/5 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{ui.sourceVerificationHeading}</span>
              </div>
              <p className="text-xs font-semibold text-[var(--text-primary)]">
                {isRtl
                  ? activeEntry.chapter.sourceCitationAr
                  : activeEntry.chapter.sourceCitationEn}
              </p>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {isRtl
                  ? activeEntry.chapter.azharVerificationNoteAr
                  : activeEntry.chapter.azharVerificationNoteEn}
              </p>
            </div>

            {/* Action & Chapter Navigation Footer */}
            <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setQuoteModalPayload({
                      scholarName: pickLoc8(scholar.name, locale),
                      scholarEpithet: pickLoc8(scholar.epithet, locale),
                      quoteText: isRtl
                        ? activeEntry.chapter.proof.textAr
                        : activeEntry.chapter.proof.translationEn,
                      quoteTextAr: activeEntry.chapter.proof.textAr,
                      sourceLine: `${
                        isRtl ? activeEntry.chapter.proof.sourceAr : activeEntry.chapter.proof.sourceEn
                      } · ${isRtl ? activeEntry.chapter.sourceCitationAr : activeEntry.chapter.sourceCitationEn}`,
                      isQuranText: activeEntry.chapter.proof.type === 'quran',
                    })
                  }
                  className="min-h-[40px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95"
                >
                  <ImageDown className="w-3.5 h-3.5 shrink-0" />
                  <span>{mediaUi.quoteCard}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    queueStudioCardAndNavigate(
                      {
                        kicker: isRtl ? scholar.name.ar : pickLoc8(scholar.name, locale),
                        mainText: activeEntry.chapter.proof.textAr,
                        source: `${
                          isRtl ? activeEntry.chapter.proof.sourceAr : activeEntry.chapter.proof.sourceEn
                        } — ${isRtl ? activeEntry.chapter.sourceCitationAr : activeEntry.chapter.sourceCitationEn}`,
                        isQuranText: activeEntry.chapter.proof.type === 'quran',
                      },
                      navigate
                    )
                  }
                  className="min-h-[40px] px-3.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 shrink-0" />
                  <span>{ui.designCardBtn}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {prevChapterEntry && (
                  <button
                    type="button"
                    onClick={() =>
                      openChapter(prevChapterEntry.volume.id, prevChapterEntry.chapter.id)
                    }
                    className="min-h-[40px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <PrevChevron className="w-4 h-4 shrink-0" />
                    <span>{ui.prevChapter}</span>
                  </button>
                )}

                {nextChapterEntry && (
                  <button
                    type="button"
                    onClick={() =>
                      openChapter(nextChapterEntry.volume.id, nextChapterEntry.chapter.id)
                    }
                    className="min-h-[40px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95"
                  >
                    <span>{ui.nextChapter}</span>
                    <NextChevron className="w-4 h-4 shrink-0" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </article>
      ) : (
        <div className="space-y-4">
          {/* In-Scholar Search & Classification Filters */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 space-y-3">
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
                placeholder={ui.searchScholarPlaceholder}
                className={`w-full min-h-[40px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)] ${
                  isRtl ? 'pr-10 pl-9' : 'pl-10 pr-9'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={ui.resetSearch}
                  className={`absolute top-1/2 -translate-y-1/2 p-1 text-[var(--text-muted)] cursor-pointer ${
                    isRtl ? 'left-2.5' : 'right-2.5'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border ${
                  categoryFilter === 'all'
                    ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                {ui.allCategories}
              </button>

              {scholar.categories.map((catId) => (
                <button
                  key={catId}
                  type="button"
                  onClick={() => setCategoryFilter(catId)}
                  className={`min-h-[34px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border ${
                    categoryFilter === catId
                      ? 'bg-[var(--zahed-petrol)] text-white border-[var(--zahed-petrol)]'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                  }`}
                >
                  {ui.categories[catId]}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setSavedOnly((prev) => !prev)}
                className={`min-h-[34px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border inline-flex items-center gap-1.5 ${
                  savedOnly
                    ? 'bg-[var(--zahed-gold)]/20 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] border-[var(--zahed-gold)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 shrink-0" />
                <span>{ui.savedOnlyFilter}</span>
              </button>
            </div>
          </section>

          {/* Volumes & Chapters Index */}
          <section className="space-y-3">
            <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)] px-1">
              {ui.volumesIndexTitle}
            </h2>

            {filteredVolumes.length === 0 ? (
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 text-center space-y-2.5">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {ui.noSearchResults}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('all');
                    setSavedOnly(false);
                  }}
                  className="min-h-[38px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold cursor-pointer"
                >
                  {ui.resetSearch}
                </button>
              </div>
            ) : (
              filteredVolumes.map((vol) => {
                const isOpen = expandedVolumes[vol.id] !== false;
                return (
                  <div
                    key={vol.id}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedVolumes((prev) => ({ ...prev, [vol.id]: !isOpen }))
                      }
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-start cursor-pointer hover:bg-[var(--bg-canvas)]/60 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                          {ui.volumePrefix} {vol.number} · {ui.categories[vol.classification]} ·{' '}
                          {vol.chapters.length} {ui.chaptersLabel}
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                          {pickLoc8(vol.title, locale)}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">
                          {pickLoc8(vol.subtitle, locale)}
                        </p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                        {vol.chapters.map((ch, idx) => {
                          const isRead = readSet.has(ch.id);
                          const isSaved = bookmarkSet.has(ch.id);
                          return (
                            <div
                              key={ch.id}
                              onClick={() => openChapter(vol.id, ch.id)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  openChapter(vol.id, ch.id);
                                }
                              }}
                              className="px-4 py-3.5 hover:bg-[var(--bg-canvas)]/70 flex items-start justify-between gap-3 cursor-pointer transition-colors"
                            >
                              <div className="min-w-0 space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-[11px] font-bold text-[var(--zahed-gold)]">
                                    {vol.number}.{idx + 1}
                                  </span>
                                  <h4 className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                                    {pickLoc8(ch.title, locale)}
                                  </h4>
                                </div>
                                <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                                  {pickLoc8(ch.summary, locale)}
                                </p>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                                {isSaved && (
                                  <BookmarkCheck className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                                )}
                                {isRead && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                )}
                                <NextChevron className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </section>

          {/* Bottom Prev / Next Scholar Footer Strip ("مروح ومجيء") */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => navigate({ view: 'scholar', scholarId: adjacent.prev.id })}
              className="min-h-[42px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <PrevChevron className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-[140px] sm:max-w-[220px]">
                {pickLoc8(adjacent.prev.shortName, locale)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'scholar', scholarId: adjacent.next.id })}
              className="min-h-[42px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
            >
              <span className="truncate max-w-[140px] sm:max-w-[220px]">
                {pickLoc8(adjacent.next.shortName, locale)}
              </span>
              <NextChevron className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      )}

      {/* Instant HD Scholar Quote Card Modal */}
      <ScholarQuoteCardModal
        payload={quoteModalPayload}
        onClose={() => setQuoteModalPayload(null)}
      />
    </div>
  );
};
