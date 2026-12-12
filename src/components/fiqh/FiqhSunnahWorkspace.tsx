import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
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
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { parseQuranRefFromSource } from '../../lib/humanAdhkarAudioService';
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
}

export const FiqhSunnahWorkspace: React.FC<FiqhSunnahWorkspaceProps> = ({
  initialMode = 'index',
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [workspaceMode, setWorkspaceMode] = useState<'index' | 'quiz'>(initialMode);

  // Nested dropdown expansion state (Volumes -> Books -> Chapters)
  const [openVolumes, setOpenVolumes] = useState<Record<FiqhVolumeId, boolean>>({
    1: true,
    2: false,
    3: false,
  });
  const [openBooks, setOpenBooks] = useState<Record<string, boolean>>({
    taharah: true,
  });

  // When non-null, displays the clean Dedicated Full-Width Chapter Reading Page!
  const [openedChapterId, setOpenedChapterId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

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

  const totalChaptersCount = flatChapters.length;
  const readCount = readChapters.length;
  const readPct = totalChaptersCount > 0 ? Math.round((readCount / totalChaptersCount) * 100) : 0;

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
    return flatChapters.filter(({ book, chapter }) => {
      if (showSavedOnly && !bookmarkedChapters.includes(chapter.id)) return false;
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
  }, [flatChapters, searchQuery, showSavedOnly, bookmarkedChapters, nf.fiqhBookLabels]);

  const isFiltering = Boolean(searchQuery.trim()) || showSavedOnly;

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
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      writeIdSet(FIQH_PROGRESS_KEY, next);
      return next;
    });
  };

  const toggleBookmark = (chapterId: string) => {
    setBookmarkedChapters((prev) => {
      const next = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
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
      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm"
    >
      {/* =====================================================================
          CLEAN BOOK HEADER + 2-TAB SWITCHER (Index | Interactive Quiz)
          ===================================================================== */}
      <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-4 py-4 sm:px-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--zahed-gold)]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{nf.fiqhBookAuthor}</span>
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
              <span>{nf.fiqhBookTitle}</span>
            </h2>
          </div>

          {/* Reading Progress Pill */}
          <div className="flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-xl px-3.5 py-2 shrink-0 self-start sm:self-auto">
            <CheckCircle2 className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
            <div className="text-xs font-bold whitespace-nowrap">
              {readCount}/{totalChaptersCount} ({readPct}%)
            </div>
          </div>
        </div>

        {/* Crisp 2-Tab Book Mode Switch — Zero Truncation */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-black/25 p-1">
          <button
            type="button"
            onClick={() => {
              setWorkspaceMode('index');
            }}
            className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              workspaceMode === 'index'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'text-[var(--zahed-ivory)]/85 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{nf.fiqhIndexTab}</span>
          </button>

          <button
            type="button"
            onClick={() => setWorkspaceMode('quiz')}
            className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              workspaceMode === 'quiz'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'text-[var(--zahed-ivory)]/85 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>{nf.fiqhQuizTab}</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          MODE 2: INTERACTIVE FIQH AL-SUNNAH QUIZ (Proposal #1)
          ===================================================================== */}
      {workspaceMode === 'quiz' ? (
        <FiqhSunnahQuizPanel />
      ) : activeEntry ? (
        /* ===================================================================
           DEDICATED FULL-WIDTH CHAPTER READING PAGE (Clean, Distraction-Free)
           =================================================================== */
        <div className="p-4 sm:p-6 space-y-5">
          {/* Top Navigation Bar: Back to Index + Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setOpenedChapterId(null)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[var(--accent-primary)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 hover:bg-[var(--accent-gold-soft)] cursor-pointer transition-colors"
            >
              <BackIcon className="w-4 h-4 shrink-0" />
              <span>{nf.fiqhBackToIndex}</span>
            </button>

            <div className="text-xs font-semibold text-[var(--text-secondary)]">
              {nf.fiqhVolumeLabels[activeEntry.volumeId]} ·{' '}
              <span className="text-[var(--accent-secondary)] font-bold">
                {nf.fiqhBookLabels[activeEntry.book.id] ||
                  (isAr ? activeEntry.book.titleAr : activeEntry.book.titleEn)}
              </span>
            </div>
          </div>

          {/* Chapter Hero Header + Actions */}
          <article className="space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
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
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      readChapters.includes(activeEntry.chapter.id)
                        ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {readChapters.includes(activeEntry.chapter.id)
                        ? nf.fiqhCompleted
                        : nf.fiqhMarkRead}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeEntry.chapter.id)}
                    aria-label={nf.fiqhSavedFilter}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      bookmarkedChapters.includes(activeEntry.chapter.id)
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--accent-secondary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {bookmarkedChapters.includes(activeEntry.chapter.id) ? (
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
                    className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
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
                    className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--accent-gold-soft)] text-[var(--accent-secondary)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{isAr ? 'بطاقة استوديو' : 'Studio Card'}</span>
                  </button>
                </div>
              </div>

              {/* Executive Ruling Summary */}
              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/75 p-4 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed font-medium">
                {isAr ? activeEntry.chapter.summaryAr : activeEntry.chapter.summaryEn}
              </div>
            </div>

            {/* Detailed Rulings & Pillars */}
            <div className="space-y-2.5">
              <h4 className="font-editorial text-base font-bold text-[var(--accent-primary)] flex items-center gap-2">
                <Scale className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                <span>{nf.fiqhRulingsHeading}</span>
              </h4>
              <ol className="space-y-2">
                {(isAr ? activeEntry.chapter.rulingsAr : activeEntry.chapter.rulingsEn).map(
                  (ruling, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/45 p-3.5 flex items-start gap-3 text-sm text-[var(--text-primary)] leading-relaxed"
                    >
                      <span className="w-6 h-6 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="flex-1">{ruling}</span>
                    </li>
                  )
                )}
              </ol>
            </div>

            {/* Verified Quranic & Hadith Evidences */}
            {activeEntry.chapter.evidences.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="font-editorial text-base font-bold text-[var(--accent-primary)] flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                  <span>{nf.fiqhEvidencesHeading}</span>
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {activeEntry.chapter.evidences.map((ev, idx) => {
                    const qRef =
                      ev.type === 'quran' ? parseQuranRefFromSource(ev.sourceEn) : undefined;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--accent-gold-soft)]/50 p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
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
                            ev.type === 'quran' ? 'font-quran text-lg sm:text-xl leading-loose' : 'text-sm sm:text-base leading-relaxed'
                          } text-[var(--text-primary)]`}
                        >
                          {isAr ? ev.textAr : ev.textEn}
                        </p>
                        <div className="text-xs font-semibold text-[var(--text-secondary)]">
                          {isAr ? ev.sourceAr : ev.sourceEn}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Comparative Madhhab Note & Practical Contemporary Tip */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-4 space-y-1.5">
                <div className="text-xs font-bold text-[var(--accent-primary)] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                  <span>{nf.fiqhMadhhabHeading}</span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {isAr ? activeEntry.chapter.madhhabNoteAr : activeEntry.chapter.madhhabNoteEn}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/60 p-4 space-y-1.5">
                <div className="text-xs font-bold text-[var(--accent-secondary)] flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  <span>{nf.fiqhPracticalHeading}</span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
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
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold-line)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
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
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{nf.fiqhNextChapter}</span>
                  <NextIcon className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpenedChapterId(null)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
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
           =================================================================== */
        <div className="p-4 sm:p-6 space-y-4">
          {/* Search + Saved Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={nf.fiqhSearchPlaceholder}
                className="w-full min-h-[44px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold-line)]"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowSavedOnly((v) => !v)}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                showSavedOnly
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--accent-secondary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Bookmark className="w-4 h-4 shrink-0" />
              <span>
                {nf.fiqhSavedFilter} ({bookmarkedChapters.length})
              </span>
            </button>
          </div>

          {/* Search / Saved Direct Results View */}
          {isFiltering ? (
            <div className="space-y-2.5">
              {filteredChapters.length === 0 ? (
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 p-6 text-center text-sm text-[var(--text-secondary)]">
                  {isAr ? 'لا توجد أبواب مطابقة حالياً.' : 'No matching chapters found.'}
                </div>
              ) : (
                filteredChapters.map(({ volumeId, book, chapter }) => {
                  const isRead = readChapters.includes(chapter.id);
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => openChapterPage(chapter.id)}
                      className="w-full text-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--accent-gold-line)] p-4 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                          {nf.fiqhVolumeLabels[volumeId]} ·{' '}
                          {nf.fiqhBookLabels[book.id] || (isAr ? book.titleAr : book.titleEn)}
                        </div>
                        <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                          {isAr ? chapter.titleAr : chapter.titleEn}
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                          {isAr ? chapter.summaryAr : chapter.summaryEn}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isRead && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        <ItemArrow className="w-4 h-4 text-[var(--text-muted)]" />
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
                          <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                            {isAr ? vol.subtitleAr : vol.subtitleEn}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[11px] font-bold text-[var(--text-secondary)] whitespace-nowrap">
                          {volChapterCount} {nf.fiqhChaptersCount}
                        </span>
                        {volOpen ? (
                          <ChevronUp className="w-5 h-5 text-[var(--accent-secondary)]" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[var(--text-muted)]" />
                        )}
                      </div>
                    </button>

                    {/* Level 2: Expandable Books inside this Volume */}
                    {volOpen && (
                      <div className="px-3 pb-3 sm:px-4 sm:pb-4 space-y-2 border-t border-[var(--border-hairline)] pt-3">
                        {volBooks.map((book) => {
                          const bookOpen = Boolean(openBooks[book.id]);
                          const bookReadCount = book.chapters.filter((ch) =>
                            readChapters.includes(ch.id)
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
                                  <div className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)]">
                                    {nf.fiqhBookLabels[book.id] ||
                                      (isAr ? book.titleAr : book.titleEn)}
                                  </div>
                                  <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                                    {isAr ? book.subtitleAr : book.subtitleEn}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="text-[11px] font-bold text-[var(--accent-secondary)] whitespace-nowrap">
                                    {bookReadCount}/{book.chapters.length}
                                  </span>
                                  {bookOpen ? (
                                    <ChevronUp className="w-4 h-4 text-[var(--accent-secondary)]" />
                                  ) : (
                                    <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
                                  )}
                                </div>
                              </button>

                              {/* Level 3: Clickable Chapters opening Dedicated Page */}
                              {bookOpen && (
                                <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] bg-[var(--bg-canvas)]/35">
                                  {book.chapters.map((chapter, chIdx) => {
                                    const isRead = readChapters.includes(chapter.id);
                                    const isSaved = bookmarkedChapters.includes(chapter.id);

                                    return (
                                      <button
                                        key={chapter.id}
                                        type="button"
                                        onClick={() => openChapterPage(chapter.id)}
                                        className="w-full text-start px-4 py-3 flex items-center justify-between gap-3 hover:bg-[var(--accent-gold-soft)]/55 transition-colors cursor-pointer"
                                      >
                                        <div className="flex items-start gap-2.5 min-w-0">
                                          <span className="w-5 h-5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[11px] font-bold text-[var(--accent-secondary)] inline-flex items-center justify-center shrink-0 mt-0.5">
                                            {chIdx + 1}
                                          </span>
                                          <div className="min-w-0">
                                            <div className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                                              {isAr ? chapter.titleAr : chapter.titleEn}
                                            </div>
                                            <div className="text-xs text-[var(--text-secondary)] line-clamp-1 mt-0.5">
                                              {isAr ? chapter.summaryAr : chapter.summaryEn}
                                            </div>
                                          </div>
                                        </div>

                                        <div className="flex items-center gap-1.5 shrink-0">
                                          {isSaved && (
                                            <BookmarkCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                                          )}
                                          {isRead && (
                                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                          )}
                                          <ItemArrow className="w-4 h-4 text-[var(--text-muted)]" />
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
