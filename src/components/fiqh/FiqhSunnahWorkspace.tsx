import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookmarkCheck,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Home,
  Lightbulb,
  PenLine,
  Scale,
  Search,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  FIQH_SUNNAH_BOOKS,
  FIQH_VOLUMES,
  type FiqhSunnahBook,
  type FiqhSunnahChapter,
  type FiqhVolumeId,
} from '../../data/fiqhSunnahData';
import { NEW_FEATURES_LOCALES } from '../../i18n/newFeaturesLocales';
import { formatDigits } from '../../lib/arabicDigits';
import { parseQuranRefFromSource } from '../../lib/humanAdhkarAudioService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { QuickTadabburDrawer } from '../library/QuickTadabburDrawer';
import { FiqhSunnahQuizPanel } from './FiqhSunnahQuizPanel';

const FIQH_PROGRESS_KEY = 'zahed_fiqh_sunnah_read_v1';
const FIQH_BOOKMARKS_KEY = 'zahed_fiqh_sunnah_bookmarks_v1';

function readIdSet(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeIdSet(key: string, ids: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}

interface FlatChapterEntry {
  volumeId: FiqhVolumeId;
  book: FiqhSunnahBook;
  chapter: FiqhSunnahChapter;
}

interface FiqhSunnahWorkspaceProps {
  initialMode?: 'index' | 'quiz';
  initialChapterId?: string;
  onBackToHub?: () => void;
  onGoHome?: () => void;
}

export const FiqhSunnahWorkspace: React.FC<FiqhSunnahWorkspaceProps> = ({
  initialMode = 'index',
  initialChapterId,
  onBackToHub,
  onGoHome,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [workspaceMode, setWorkspaceMode] = useState<'index' | 'saved' | 'quiz'>(initialMode);

  // Nested dropdown expansion state (Volumes -> Books -> Chapters)
  const [openVolumes, setOpenVolumes] = useState<Record<FiqhVolumeId, boolean>>({
    1: true,
    2: false,
    3: false,
  });
  const [openBooks, setOpenBooks] = useState<Record<string, boolean>>({
    taharah: true,
  });

  // Dedicated focused chapter reader
  const [openedChapterId, setOpenedChapterId] = useState<string | null>(initialChapterId || null);
  const [searchQuery, setSearchQuery] = useState('');

  const [readChapters, setReadChapters] = useState<string[]>(() => readIdSet(FIQH_PROGRESS_KEY));
  const [bookmarkedChapters, setBookmarkedChapters] = useState<string[]>(() =>
    readIdSet(FIQH_BOOKMARKS_KEY)
  );
  const [tadabburTarget, setTadabburTarget] = useState<{
    referenceAr: string;
    referenceEn: string;
    anchorKey: string;
    excerpt: string;
  } | null>(null);

  const flatChapters = useMemo<FlatChapterEntry[]>(() => {
    const out: FlatChapterEntry[] = [];
    for (const book of FIQH_SUNNAH_BOOKS) {
      for (const chapter of book.chapters) {
        out.push({ volumeId: book.volume, book, chapter });
      }
    }
    return out;
  }, []);

  // Single source of truth for ALL volume, book, chapter, read, and saved counts (ZERO conflicts!)
  const validChapterIdSet = useMemo(
    () => new Set(flatChapters.map((entry) => entry.chapter.id)),
    [flatChapters]
  );
  const validReadSet = useMemo(
    () => new Set(readChapters.filter((id) => validChapterIdSet.has(id))),
    [readChapters, validChapterIdSet]
  );
  const validSavedSet = useMemo(
    () => new Set(bookmarkedChapters.filter((id) => validChapterIdSet.has(id))),
    [bookmarkedChapters, validChapterIdSet]
  );

  const totalVolumesCount = FIQH_VOLUMES.length;
  const totalBooksCount = FIQH_SUNNAH_BOOKS.length;
  const totalChaptersCount = flatChapters.length;
  const readCount = validReadSet.size;
  const savedCount = validSavedSet.size;
  const readPct = totalChaptersCount > 0 ? Math.round((readCount / totalChaptersCount) * 100) : 0;

  const dynamicAuthorMeta = isAr
    ? `الشيخ السيد سابق · ${formatDigits(totalVolumesCount, true)} مجلدات · ${formatDigits(totalBooksCount, true)} كتاباً · ${formatDigits(totalChaptersCount, true)} باباً`
    : `Sheikh Sayyid Sabiq · ${totalVolumesCount} Volumes · ${totalBooksCount} Books · ${totalChaptersCount} Chapters`;

  const activeEntryIndex = useMemo(() => {
    if (!openedChapterId) return -1;
    return flatChapters.findIndex((item) => item.chapter.id === openedChapterId);
  }, [flatChapters, openedChapterId]);

  const activeEntry = activeEntryIndex >= 0 ? flatChapters[activeEntryIndex] : null;
  const prevEntry = activeEntryIndex > 0 ? flatChapters[activeEntryIndex - 1] : null;
  const nextEntry =
    activeEntryIndex >= 0 && activeEntryIndex < flatChapters.length - 1
      ? flatChapters[activeEntryIndex + 1]
      : null;

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const onlySaved = workspaceMode === 'saved';
    return flatChapters.filter(({ book, chapter }) => {
      if (onlySaved && !validSavedSet.has(chapter.id)) return false;
      if (!q) return true;
      const haystack = [
        book.titleAr,
        book.titleEn,
        nf.fiqhBookLabels[book.id] || '',
        chapter.titleAr,
        chapter.titleEn,
        chapter.summaryAr,
        chapter.summaryEn,
        ...chapter.keywords,
        ...chapter.rulingsAr,
        ...chapter.rulingsEn,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [flatChapters, searchQuery, workspaceMode, validSavedSet, nf.fiqhBookLabels]);

  const isFiltering = Boolean(searchQuery.trim()) || workspaceMode === 'saved';

  const openChapterPage = (chapterId: string) => {
    setOpenedChapterId(chapterId);
    setWorkspaceMode('index');
    requestAnimationFrame(() => {
      containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const toggleVolume = (volId: FiqhVolumeId) => {
    setOpenVolumes((prev) => ({ ...prev, [volId]: !prev[volId] }));
  };

  const toggleBook = (bookId: string) => {
    setOpenBooks((prev) => ({ ...prev, [bookId]: !prev[bookId] }));
  };

  const toggleRead = (chapterId: string) => {
    setReadChapters((prev) => {
      const cleaned = prev.filter((id) => validChapterIdSet.has(id));
      const next = cleaned.includes(chapterId)
        ? cleaned.filter((id) => id !== chapterId)
        : [...cleaned, chapterId];
      writeIdSet(FIQH_PROGRESS_KEY, next);
      return next;
    });
  };

  const toggleBookmark = (chapterId: string) => {
    setBookmarkedChapters((prev) => {
      const cleaned = prev.filter((id) => validChapterIdSet.has(id));
      const next = cleaned.includes(chapterId)
        ? cleaned.filter((id) => id !== chapterId)
        : [...cleaned, chapterId];
      writeIdSet(FIQH_BOOKMARKS_KEY, next);
      return next;
    });
  };

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;
  const ItemArrow = isAr ? ChevronLeft : ChevronRight;

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-[#C8A24A]/45 dark:border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm"
    >
      {/* =====================================================================
          UNIFIED DAY/NIGHT HERO HEADER (Matches Library!) + MERGED NAVIGATION
          + STREAMLINED 3-TAB BAR (Index | Saved | Interactive Quiz)
          ===================================================================== */}
      <div className="bg-[#F7F2E4] text-[#0F3D2E] dark:bg-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] border-b border-[#C8A24A]/40 dark:border-white/10 px-4 py-4 sm:px-6 space-y-4">
        {/* Merged Breadcrumb / Back Navigation inside Hero (replaces redundant stacked back-bar!) */}
        {(onBackToHub || onGoHome) && (
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#C8A24A]/30 dark:border-white/12">
            <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
              <span>{isAr ? 'الفقه والشريعة' : 'Fiqh & Shariah'}</span>
              <span>/</span>
              <span className="text-[#0F3D2E] dark:text-white">{nf.fiqhBookTitle}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {onBackToHub && (
                <button
                  type="button"
                  onClick={onBackToHub}
                  className="min-h-[34px] px-3 py-1 rounded-xl bg-[#0F3D2E] text-[#FAF4E3] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[13px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <BackIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'دليل الفقه' : 'Fiqh Hub'}</span>
                </button>
              )}
              {onGoHome && (
                <button
                  type="button"
                  onClick={onGoHome}
                  className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[#C8A24A]/50 bg-white/75 dark:bg-white/10 text-[#0F3D2E] dark:text-white text-[13px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'الرئيسية' : 'Home'}</span>
                </button>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{dynamicAuthorMeta}</span>
            </div>
            <h2 className="font-editorial text-[24px] sm:text-[26px] font-bold leading-[1.45] flex items-center gap-2 text-[#0F3D2E] dark:text-white">
              <BookMarked className="w-5 h-5 text-[#7A5208] dark:text-[var(--zahed-gold)] shrink-0" />
              <span>{nf.fiqhBookTitle}</span>
            </h2>
          </div>

          {/* Unified Reading Progress Pill */}
          <div className="flex items-center gap-2.5 bg-white/80 dark:bg-white/10 border border-[#C8A24A]/45 dark:border-white/15 rounded-xl px-3.5 py-2 shrink-0 self-start sm:self-auto">
            <CheckCircle2 className="w-4 h-4 text-[#0F5132] dark:text-[var(--zahed-gold)] shrink-0" />
            <div className="text-[13px] font-bold text-[#0F3D2E] dark:text-white whitespace-nowrap tabular-nums">
              {isAr
                ? `${formatDigits(readCount, true)}/${formatDigits(totalChaptersCount, true)} باباً (${formatDigits(readPct, true)}٪)`
                : `${readCount}/${totalChaptersCount} (${readPct}%)`}
            </div>
          </div>
        </div>

        {/* Streamlined 3-Tab Book Mode Switch (Index | Saved | Quiz — Zero Extra Filter Row!) */}
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#0F3D2E]/10 dark:bg-black/25 p-1">
          <button
            type="button"
            onClick={() => {
              setWorkspaceMode('index');
            }}
            className={`min-h-[42px] px-2.5 py-2 rounded-lg text-[13px] sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              workspaceMode === 'index'
                ? 'bg-[#0F3D2E] text-[#FAF4E3] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                : 'text-[#0F3D2E] dark:text-[var(--zahed-ivory)]/85 hover:bg-white/40 dark:hover:bg-white/10'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{nf.fiqhIndexTab}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setOpenedChapterId(null);
              setWorkspaceMode('saved');
            }}
            className={`min-h-[42px] px-2.5 py-2 rounded-lg text-[13px] sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              workspaceMode === 'saved'
                ? 'bg-[#0F3D2E] text-[#FAF4E3] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                : 'text-[#0F3D2E] dark:text-[var(--zahed-ivory)]/85 hover:bg-white/40 dark:hover:bg-white/10'
            }`}
          >
            <Bookmark className="w-4 h-4 shrink-0" />
            <span>
              {nf.fiqhSavedFilter} ({isAr ? formatDigits(savedCount, true) : savedCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setWorkspaceMode('quiz')}
            className={`min-h-[42px] px-2.5 py-2 rounded-lg text-[13px] sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              workspaceMode === 'quiz'
                ? 'bg-[#0F3D2E] text-[#FAF4E3] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                : 'text-[#0F3D2E] dark:text-[var(--zahed-ivory)]/85 hover:bg-white/40 dark:hover:bg-white/10'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>{nf.fiqhQuizTab}</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          MODE 3: INTERACTIVE FIQH AL-SUNNAH QUIZ
          ===================================================================== */}
      {workspaceMode === 'quiz' ? (
        <FiqhSunnahQuizPanel />
      ) : activeEntry ? (
        /* ===================================================================
           DEDICATED FOCUSED CHAPTER READING PAGE (max-w-700px · 18px / 1.8)
           =================================================================== */
        <div className="p-4 sm:p-6 space-y-5">
          {/* Top Navigation Bar: Back to Index + High-Contrast Breadcrumb */}
          <div className="max-w-[700px] mx-auto flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setOpenedChapterId(null)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[var(--accent-primary)] text-[13px] sm:text-sm font-bold inline-flex items-center gap-1.5 hover:bg-[var(--accent-gold-soft)] cursor-pointer transition-colors"
            >
              <BackIcon className="w-4 h-4 shrink-0" />
              <span>{nf.fiqhBackToIndex}</span>
            </button>

            <div className="text-[13px] font-semibold text-[var(--text-secondary)]">
              {nf.fiqhVolumeLabels[activeEntry.volumeId]} ·{' '}
              <span className="text-[#7A5208] dark:text-[#F0D27A] font-bold">
                {nf.fiqhBookLabels[activeEntry.book.id] ||
                  (isAr ? activeEntry.book.titleAr : activeEntry.book.titleEn)}
              </span>
            </div>
          </div>

          {/* Focused Editorial Article (max-w-[700px] mx-auto · 18px / leading-[1.8]) */}
          <article className="max-w-[700px] mx-auto space-y-6">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-editorial text-[24px] sm:text-[26px] font-bold text-[var(--text-primary)] leading-[1.55]">
                  {isAr ? activeEntry.chapter.titleAr : activeEntry.chapter.titleEn}
                </h3>

                <div className="flex flex-wrap items-center gap-2">
                  <SpeakArabicButton
                    id={`fiqh_chapter_${activeEntry.chapter.id}`}
                    textAr={`${activeEntry.chapter.titleAr}. ${activeEntry.chapter.summaryAr}. ${activeEntry.chapter.rulingsAr.join('. ')}`}
                    voiceStyle="scholar"
                  />
                  <button
                    type="button"
                    onClick={() => toggleRead(activeEntry.chapter.id)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      validReadSet.has(activeEntry.chapter.id)
                        ? 'border-emerald-600/60 bg-emerald-600/15 text-emerald-800 dark:text-emerald-300'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {validReadSet.has(activeEntry.chapter.id)
                        ? nf.fiqhCompleted
                        : nf.fiqhMarkRead}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeEntry.chapter.id)}
                    aria-label={nf.fiqhSavedFilter}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      validSavedSet.has(activeEntry.chapter.id)
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[#7A5208] dark:text-[#F0D27A]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {validSavedSet.has(activeEntry.chapter.id) ? (
                      <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{nf.fiqhSavedFilter}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setTadabburTarget({
                        referenceAr: `${activeEntry.book.titleAr} — ${activeEntry.chapter.titleAr}`,
                        referenceEn: `${activeEntry.book.titleEn} — ${activeEntry.chapter.titleEn}`,
                        anchorKey: `fiqh-sunnah:${activeEntry.chapter.id}`,
                        excerpt: isAr
                          ? activeEntry.chapter.summaryAr
                          : activeEntry.chapter.summaryEn,
                      })
                    }
                    className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <PenLine className="w-3.5 h-3.5 shrink-0" />
                    <span>{nf.fiqhAddNote}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      queueStudioCardAndNavigate(
                        {
                          kicker: `${nf.fiqhBookTitle} · ${
                            nf.fiqhBookLabels[activeEntry.book.id] || activeEntry.book.titleAr
                          }`,
                          mainText: isAr
                            ? activeEntry.chapter.summaryAr
                            : activeEntry.chapter.summaryEn,
                          source: isAr
                            ? `الشيخ السيد سابق — ${activeEntry.chapter.titleAr}`
                            : `Sheikh Sayyid Sabiq — ${activeEntry.chapter.titleEn}`,
                        },
                        navigate
                      )
                    }
                    className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#C8A24A]/65 bg-[#F7F2E4] dark:bg-[var(--accent-gold-soft)] text-[#7A5208] dark:text-[#F0D27A] text-[13px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{isAr ? 'بطاقة استوديو' : 'Studio Card'}</span>
                  </button>
                </div>
              </div>

              {/* Executive Ruling Summary — 18px / line-height 1.8 */}
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/75 p-4 sm:p-5 text-[18px] text-[var(--text-primary)] leading-[1.8] font-medium">
                {isAr ? activeEntry.chapter.summaryAr : activeEntry.chapter.summaryEn}
              </div>
            </div>

            {/* Detailed Rulings & Pillars — 18px / line-height 1.8 */}
            <div className="space-y-3">
              <h4 className="font-editorial text-lg font-bold text-[#0F3D2E] dark:text-[var(--zahed-gold)] flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#7A5208] dark:text-[#F0D27A] shrink-0" />
                <span>{nf.fiqhRulingsHeading}</span>
              </h4>
              <ol className="space-y-3">
                {(isAr ? activeEntry.chapter.rulingsAr : activeEntry.chapter.rulingsEn).map(
                  (ruling, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/45 p-4 flex items-start gap-3 text-[18px] text-[var(--text-primary)] leading-[1.8]"
                    >
                      <span className="w-6 h-6 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[13px] font-bold inline-flex items-center justify-center shrink-0 mt-1">
                        {idx + 1}
                      </span>
                      <span className="flex-1">{ruling}</span>
                    </li>
                  )
                )}
              </ol>
            </div>

            {/* Verified Quranic & Hadith Evidences (High-Contrast Day Mode Gold #7A5208 >= 6.5:1) */}
            {activeEntry.chapter.evidences.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-editorial text-lg font-bold text-[#0F3D2E] dark:text-[var(--zahed-gold)] flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[#7A5208] dark:text-[#F0D27A] shrink-0" />
                  <span>{nf.fiqhEvidencesHeading}</span>
                </h4>
                <div className="grid grid-cols-1 gap-3.5">
                  {activeEntry.chapter.evidences.map((ev, idx) => {
                    const qRef =
                      ev.type === 'quran' ? parseQuranRefFromSource(ev.sourceEn) : undefined;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-[#C8A24A]/55 bg-[#FBF6E8] dark:bg-[var(--accent-gold-soft)]/50 p-4 sm:p-5 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
                            {ev.type === 'quran' ? nf.fiqhQuranProof : nf.fiqhHadithProof}
                          </div>
                          <SpeakArabicButton
                            id={`fiqh_ev_${activeEntry.chapter.id}_${idx}`}
                            textAr={ev.textAr}
                            quranRef={qRef}
                            voiceStyle={ev.type === 'hadith' ? 'hadith' : 'scholar'}
                          />
                        </div>
                        <p
                          className={`${
                            ev.type === 'quran'
                              ? 'font-quran text-[20px] sm:text-[22px] leading-[2.05]'
                              : 'text-[18px] leading-[1.8]'
                          } text-[var(--text-primary)]`}
                        >
                          {isAr ? ev.textAr : ev.textEn}
                        </p>
                        <div className="text-[13px] font-semibold text-[#6A4A0A] dark:text-[var(--text-secondary)]">
                          {isAr ? ev.sourceAr : ev.sourceEn}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Comparative Madhhab Note & Practical Contemporary Tip */}
            <div className="grid grid-cols-1 gap-3.5">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-4 sm:p-5 space-y-1.5">
                <div className="text-[14px] font-bold text-[#0F3D2E] dark:text-[#F0D27A] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#7A5208] dark:text-[#F0D27A] shrink-0" />
                  <span>{nf.fiqhMadhhabHeading}</span>
                </div>
                <p className="text-[16px] sm:text-[17px] text-[var(--text-primary)] leading-[1.8]">
                  {isAr ? activeEntry.chapter.madhhabNoteAr : activeEntry.chapter.madhhabNoteEn}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/60 p-4 sm:p-5 space-y-1.5">
                <div className="text-[14px] font-bold text-[#7A5208] dark:text-[#F0D27A] flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  <span>{nf.fiqhPracticalHeading}</span>
                </div>
                <p className="text-[16px] sm:text-[17px] text-[var(--text-primary)] leading-[1.8]">
                  {isAr ? activeEntry.chapter.practicalTipAr : activeEntry.chapter.practicalTipEn}
                </p>
              </div>
            </div>

            {/* Bottom Chapter-to-Chapter Navigation Bar */}
            <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2.5">
              {prevEntry ? (
                <button
                  type="button"
                  onClick={() => openChapterPage(prevEntry.chapter.id)}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold-line)] text-[13px] sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <PrevIcon className="w-4 h-4 shrink-0" />
                  <span>{nf.fiqhPrevChapter}</span>
                </button>
              ) : (
                <div />
              )}

              {nextEntry ? (
                <button
                  type="button"
                  onClick={() => openChapterPage(nextEntry.chapter.id)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[13px] sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{nf.fiqhNextChapter}</span>
                  <NextIcon className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpenedChapterId(null)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-[13px] sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BackIcon className="w-4 h-4 shrink-0" />
                  <span>{nf.fiqhBackToIndex}</span>
                </button>
              )}
            </div>
          </article>
        </div>
      ) : (
        /* ===================================================================
           NESTED COLLAPSIBLE BOOK INDEX (Volumes -> Books -> Chapters)
           Single Clean Search Input (Saved lives inside the Hero 3-Tab Row!)
           =================================================================== */
        <div className="p-4 sm:p-6 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={nf.fiqhSearchPlaceholder}
              className="w-full min-h-[44px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/75 focus:outline-none focus:border-[var(--accent-gold-line)]"
            />
          </div>

          {/* Search / Saved Direct Results View */}
          {isFiltering ? (
            <div className="space-y-2.5">
              {filteredChapters.length === 0 ? (
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 p-6 text-center text-sm text-[var(--text-secondary)]">
                  {workspaceMode === 'saved' && !searchQuery.trim()
                    ? isAr
                      ? 'لا توجد أبواب محفوظة بعد — اضغط «المحفوظات» داخل أي باب لحفظه هنا.'
                      : 'No saved chapters yet — bookmark any chapter to read it here.'
                    : isAr
                    ? 'لا توجد أبواب مطابقة حالياً.'
                    : 'No matching chapters found.'}
                </div>
              ) : (
                filteredChapters.map(({ volumeId, book, chapter }) => {
                  const isRead = validReadSet.has(chapter.id);
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => openChapterPage(chapter.id)}
                      className="w-full text-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--accent-gold-line)] p-4 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A]">
                          {nf.fiqhVolumeLabels[volumeId]} ·{' '}
                          {nf.fiqhBookLabels[book.id] || (isAr ? book.titleAr : book.titleEn)}
                        </div>
                        <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                          {isAr ? chapter.titleAr : chapter.titleEn}
                        </div>
                        <p className="text-[13px] text-[var(--text-secondary)] line-clamp-2">
                          {isAr ? chapter.summaryAr : chapter.summaryEn}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isRead && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        <ItemArrow className="w-4 h-4 text-[var(--text-secondary)]" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          ) : (
            /* Nested Collapsible Volume -> Book -> Chapter Tree */
            <div className="space-y-3">
              {FIQH_VOLUMES.map((vol) => {
                const volBooks = FIQH_SUNNAH_BOOKS.filter((b) => b.volume === vol.id);
                const volChapterCount = volBooks.reduce((sum, b) => sum + b.chapters.length, 0);
                const volOpen = Boolean(openVolumes[vol.id]);

                return (
                  <div
                    key={vol.id}
                    className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/55 overflow-hidden"
                  >
                    {/* Level 1: Volume Collapsible Header */}
                    <button
                      type="button"
                      onClick={() => toggleVolume(vol.id)}
                      aria-expanded={volOpen}
                      className="w-full text-start px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 hover:bg-[var(--accent-gold-soft)]/40 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] font-editorial text-base font-bold inline-flex items-center justify-center shrink-0">
                          {vol.id}
                        </span>
                        <div className="min-w-0">
                          <div className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                            {nf.fiqhVolumeLabels[vol.id]}
                          </div>
                          <div className="text-[13px] text-[var(--text-secondary)] mt-0.5">
                            {isAr ? vol.subtitleAr : vol.subtitleEn}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A] whitespace-nowrap">
                          {isAr ? formatDigits(volChapterCount, true) : volChapterCount}{' '}
                          {nf.fiqhChaptersCount}
                        </span>
                        {volOpen ? (
                          <ChevronUp className="w-5 h-5 text-[#7A5208] dark:text-[#F0D27A]" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[var(--text-secondary)]" />
                        )}
                      </div>
                    </button>

                    {/* Level 2: Expandable Books inside this Volume */}
                    {volOpen && (
                      <div className="px-3 pb-3 sm:px-4 sm:pb-4 space-y-2 border-t border-[var(--border-hairline)] pt-3">
                        {volBooks.map((book) => {
                          const bookOpen = Boolean(openBooks[book.id]);
                          const bookReadCount = book.chapters.filter((ch) =>
                            validReadSet.has(ch.id)
                          ).length;

                          return (
                            <div
                              key={book.id}
                              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden"
                            >
                              <button
                                type="button"
                                onClick={() => toggleBook(book.id)}
                                aria-expanded={bookOpen}
                                className="w-full text-start px-3.5 py-3 flex items-center justify-between gap-2.5 hover:bg-[var(--bg-canvas)]/70 transition-colors cursor-pointer"
                              >
                                <div className="min-w-0">
                                  <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                                    {nf.fiqhBookLabels[book.id] ||
                                      (isAr ? book.titleAr : book.titleEn)}
                                  </div>
                                  <div className="text-[13px] text-[var(--text-secondary)] mt-0.5">
                                    {isAr ? book.subtitleAr : book.subtitleEn}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A] whitespace-nowrap tabular-nums">
                                    {bookReadCount}/{book.chapters.length}
                                  </span>
                                  {bookOpen ? (
                                    <ChevronUp className="w-4 h-4 text-[#7A5208] dark:text-[#F0D27A]" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 text-[var(--text-secondary)]" />
                                  )}
                                </div>
                              </button>

                              {/* Level 3: Clickable Chapters opening Dedicated Page */}
                              {bookOpen && (
                                <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] bg-[var(--bg-canvas)]/35">
                                  {book.chapters.map((chapter, chIdx) => {
                                    const isRead = validReadSet.has(chapter.id);
                                    const isSaved = validSavedSet.has(chapter.id);

                                    return (
                                      <button
                                        key={chapter.id}
                                        type="button"
                                        onClick={() => openChapterPage(chapter.id)}
                                        className="w-full text-start px-4 py-3 flex items-center justify-between gap-3 hover:bg-[var(--accent-gold-soft)]/55 transition-colors cursor-pointer"
                                      >
                                        <div className="flex items-start gap-2.5 min-w-0">
                                          <span className="w-6 h-6 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[13px] font-bold text-[#7A5208] dark:text-[#F0D27A] inline-flex items-center justify-center shrink-0 mt-0.5">
                                            {chIdx + 1}
                                          </span>
                                          <div className="min-w-0">
                                            <div className="text-[15px] font-bold text-[var(--text-primary)] leading-snug">
                                              {isAr ? chapter.titleAr : chapter.titleEn}
                                            </div>
                                            <div className="text-[13px] text-[var(--text-secondary)] line-clamp-1 mt-0.5">
                                              {isAr ? chapter.summaryAr : chapter.summaryEn}
                                            </div>
                                          </div>
                                        </div>

                                        <div className="flex items-center gap-1.5 shrink-0">
                                          {isSaved && (
                                            <BookmarkCheck className="w-3.5 h-3.5 text-[#7A5208] dark:text-[#F0D27A]" />
                                          )}
                                          {isRead && (
                                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                          )}
                                          <ItemArrow className="w-4 h-4 text-[var(--text-secondary)]" />
                                        </div>
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Personal Tadabbur Quick Reflection Drawer */}
      {tadabburTarget && (
        <QuickTadabburDrawer
          kind="fiqh"
          anchorKey={tadabburTarget.anchorKey}
          referenceAr={tadabburTarget.referenceAr}
          referenceEn={tadabburTarget.referenceEn}
          excerpt={tadabburTarget.excerpt}
          onClose={() => setTadabburTarget(null)}
        />
      )}
    </div>
  );
};
