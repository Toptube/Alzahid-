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
  List,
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
  const [tocOpen, setTocOpen] = useState(false);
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
    setTocOpen(false);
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

          <span className="px-2 text-[13px] font-bold text-[var(--text-secondary)] whitespace-nowrap select-none">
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

      {/* Unified Day/Night Scholar Header */}
      <header className="rounded-2xl bg-[#F7F2E4] text-[#0F3D2E] dark:bg-[var(--zahed-petrol)] dark:text-white px-4 py-4 sm:px-6 sm:py-5 border border-[#C8A24A]/50 dark:border-[var(--zahed-gold)]/25 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
          <div className="min-w-0">
            <div className="text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold-soft)]">
              {String(scholar.order).padStart(2, '0')} · {ui.categories[scholar.primaryCategory]} ·{' '}
              {isRtl ? scholar.eraAr : scholar.eraEn}
            </div>
            <h1 className="mt-0.5 font-editorial text-xl sm:text-[26px] font-bold leading-[1.45] text-[#0F3D2E] dark:text-white">
              {pickLoc8(scholar.name, locale)}
            </h1>
            <p className="mt-0.5 text-[13px] sm:text-sm text-[#2A4B3E] dark:text-white/85 leading-relaxed">
              {pickLoc8(scholar.epithet, locale)}
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:items-end gap-2 border-t sm:border-t-0 border-[#C8A24A]/35 dark:border-white/15 pt-2.5 sm:pt-0">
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
                className="min-h-[34px] px-2.5 rounded-lg bg-[#0F3D2E]/10 hover:bg-[#0F3D2E]/15 dark:bg-white/12 dark:hover:bg-white/20 border border-[#C8A24A]/55 text-[13px] font-bold text-[#0F3D2E] dark:text-[var(--zahed-gold-soft)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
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
              />
            </div>
            <div className="text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold-soft)] whitespace-nowrap">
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
                className="min-h-[32px] px-3 rounded-lg bg-[#0F3D2E] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[13px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer hover:opacity-95"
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
            <div className="w-full sm:w-48">
              <div className="flex items-center justify-between text-[13px] text-[#2A4B3E] dark:text-white/85 mb-1">
                <span>{ui.readingProgressLabel}</span>
                <span className="font-bold text-[#0F3D2E] dark:text-white tabular-nums">
                  {scholarReadCount}/{allChapters.length} ({progressPct}%)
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
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                {ui.accreditationTitle} · {ui.biographyTitle}
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] break-words leading-snug">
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
          {/* Chapter Reader Top Bar (includes Collapsible TOC Toggle — Collapsed by Default in Reading Mode!) */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={closeChapterToVolumes}
                className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BackArrow className="w-3.5 h-3.5 shrink-0" />
                <span>{ui.backToVolumes}</span>
              </button>

              <button
                type="button"
                onClick={() => setTocOpen((prev) => !prev)}
                aria-expanded={tocOpen}
                className={`min-h-[38px] px-3 rounded-xl border text-[13px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  tocOpen
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                <List className="w-3.5 h-3.5 shrink-0" />
                <span>{isRtl ? 'فهرس الأبواب' : 'Chapters TOC'}</span>
              </button>
            </div>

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
                className={`min-h-[38px] px-3 rounded-xl border text-[13px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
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
                className={`min-h-[38px] px-3 rounded-xl border text-[13px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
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

          {/* Collapsible Reading TOC Panel (Collapsed by Default) */}
          {tocOpen && (
            <aside
              aria-label={isRtl ? 'فهرس أبواب الموسوعة' : 'Encyclopedia Chapters TOC'}
              className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 space-y-3 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
                <span className="text-sm font-bold text-[var(--text-primary)]">
                  {isRtl ? 'فهرس الأبواب والمجلدات' : 'Volumes & Chapters Index'}
                </span>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-[var(--bg-canvas)] text-[var(--text-secondary)] cursor-pointer"
                  aria-label={isRtl ? 'إغلاق الفهرس' : 'Close TOC'}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[320px] overflow-y-auto custom-scrollbar">
                {scholar.volumes.map((vol) => (
                  <div key={vol.id} className="space-y-1.5">
                    <div className="text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold-soft)]">
                      {ui.volumePrefix} {vol.number} · {pickLoc8(vol.title, locale)}
                    </div>
                    <div className="space-y-1">
                      {vol.chapters.map((ch) => {
                        const isCurrent = ch.id === activeEntry.chapter.id;
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => openChapter(vol.id, ch.id)}
                            className={`w-full text-start px-3 py-2 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                              isCurrent
                                ? 'bg-[var(--zahed-petrol)] text-white'
                                : 'bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] border border-transparent'
                            }`}
                          >
                            <span className="break-words leading-snug">{pickLoc8(ch.title, locale)}</span>
                            {readSet.has(ch.id) && (
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 opacity-85" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          )}

          {/* Chapter Content — Focused 700px Editorial Column (18px / line-height 1.9, Title 24px / line-height 1.55) */}
          <div className="max-w-[700px] mx-auto pt-2 space-y-6">
            {/* Chapter Heading & Unboxed Meta */}
            <div className="space-y-2 border-b border-[var(--border-hairline)] pb-5">
              <div className="text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold-soft)]">
                {ui.volumePrefix} {activeEntry.volume.number} ·{' '}
                {pickLoc8(activeEntry.volume.title, locale)} ·{' '}
                {ui.categories[activeEntry.chapter.category]}
              </div>
              <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold text-[var(--text-primary)] leading-[1.55]">
                {pickLoc8(activeEntry.chapter.title, locale)}
              </h2>
              <p className="text-[15px] text-[var(--text-secondary)] leading-[1.8]">
                {pickLoc8(activeEntry.chapter.summary, locale)}
              </p>
            </div>

            {/* Authenticated Proof Card */}
            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold)]">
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
                className="text-[19px] sm:text-[20px] font-bold text-[var(--text-primary)] leading-[1.95] text-right font-arabic"
              >
                {activeEntry.chapter.proof.textAr}
              </p>
              {!isRtl && (
                <p className="text-[15px] text-[var(--text-secondary)] italic leading-[1.8]">
                  {activeEntry.chapter.proof.translationEn}
                </p>
              )}
              <div className="text-[13px] font-semibold text-[var(--text-secondary)]">
                {isRtl ? activeEntry.chapter.proof.sourceAr : activeEntry.chapter.proof.sourceEn}
              </div>
            </div>

            {/* Scholarly Exposition */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#0F3D2E] dark:text-[var(--zahed-gold)]">
                  {ui.explanationHeading}
                </h3>
                <div className="flex items-center gap-2">
                  {!isRtl && (
                    <button
                      type="button"
                      onClick={() => setShowArabicOriginal((prev) => !prev)}
                      className="text-[13px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] underline cursor-pointer"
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

              <div className="space-y-4 text-[18px] text-[var(--text-primary)] leading-[1.9]">
                {activeTranslatedParas.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {!isRtl && showArabicOriginal && (
                <div
                  dir="rtl"
                  className="mt-3 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-4 space-y-3 text-[18px] text-[var(--text-primary)] leading-[1.9] text-right"
                >
                  {activeEntry.chapter.bodyAr.split('\n\n').map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Key Rulings & Practical Takeaways */}
            <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-4 sm:p-5 space-y-3">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {ui.rulingsHeading}
              </h3>
              <ol className="space-y-3">
                {activeTranslatedRulings.map((item, i) => (
                  <li
                    key={i}
                    className="text-[16px] sm:text-[17px] text-[var(--text-primary)] leading-[1.85] flex items-start gap-2.5"
                  >
                    <span className="w-6 h-6 rounded-md bg-[var(--zahed-petrol)] text-white text-[13px] font-bold flex items-center justify-center shrink-0 mt-1">
                      {i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Source & Al-Azhar Verification Box */}
            <div className="rounded-2xl border border-emerald-700/25 bg-emerald-700/5 p-4 sm:p-5 space-y-1.5">
              <div className="flex items-center gap-2 text-[13px] font-bold text-emerald-800 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{ui.sourceVerificationHeading}</span>
              </div>
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">
                {isRtl
                  ? activeEntry.chapter.sourceCitationAr
                  : activeEntry.chapter.sourceCitationEn}
              </p>
              <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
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
                        <div className="text-[13px] font-bold text-[#7A5208] dark:text-[var(--zahed-gold-soft)]">
                          {ui.volumePrefix} {vol.number} · {ui.categories[vol.classification]} ·{' '}
                          {vol.chapters.length} {ui.chaptersLabel}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                          {pickLoc8(vol.title, locale)}
                        </h3>
                        <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">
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
                                <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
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
              <span className="break-words leading-snug max-w-[140px] sm:max-w-[220px]">
                {pickLoc8(adjacent.prev.shortName, locale)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'scholar', scholarId: adjacent.next.id })}
              className="min-h-[42px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
            >
              <span className="break-words leading-snug max-w-[140px] sm:max-w-[220px]">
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
