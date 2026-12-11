import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import { QURAN_SURAHS } from '../../data/quranSurahRegistry';
import {
  loadMushafPrefs,
  saveMushafPrefs,
  type MushafFontSize,
  type MushafPaperTheme,
} from '../../lib/quranOfflineService';
import type { MushafAyahItem } from './MushafPageModal';

interface InlineMushafBookViewProps {
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  revelationType: 'makki' | 'madani';
  ayahs: MushafAyahItem[];
  activeAyahIndex: number;
  onSelectAyah: (idx: number) => void;
  isAyahBookmarked: (surahNum: number, ayahNum: number) => boolean;
  onToggleBookmark: (ayah: MushafAyahItem, idx: number) => void;
  onSelectSurah: (surahNum: number) => void;
  onPrevSurah: () => void;
  onNextSurah: () => void;
  onExpandFullScreen?: () => void;
  lang: 'ar' | 'en';
}

interface PageGroup {
  pageNumber: number;
  juz: number;
  items: Array<{ ayah: MushafAyahItem; idx: number }>;
}

const PAPER_STYLES: Record<
  MushafPaperTheme,
  {
    labelAr: string;
    labelEn: string;
    swatch: string;
    wrapper: string;
    page: string;
    border: string;
    text: string;
    muted: string;
    medallion: string;
    selected: string;
    bookmarked: string;
    bar: string;
  }
> = {
  parchment: {
    labelAr: 'ورق مصحف',
    labelEn: 'Parchment',
    swatch: 'bg-[#f6edd6]',
    wrapper: 'bg-[#ebe1c7] text-[#172b36]',
    page: 'bg-[#fbf6e9]',
    border: 'border-[#c5a467]/65',
    text: 'text-[#122631]',
    muted: 'text-[#5b6970]',
    medallion: 'text-[#9e7731]',
    selected: 'bg-[#c5a467]/25 ring-1 ring-[#b8924f]/50',
    bookmarked: 'bg-amber-300/35 ring-1 ring-amber-600/60',
    bar: 'bg-[#f4ebd3] border-[#c5a467]/45 text-[#172b36]',
  },
  sepia: {
    labelAr: 'دافئ',
    labelEn: 'Sepia',
    swatch: 'bg-[#e8d4ad]',
    wrapper: 'bg-[#e2cca2] text-[#2f1f11]',
    page: 'bg-[#f5e7cb]',
    border: 'border-[#9e7438]/55',
    text: 'text-[#2b1c0f]',
    muted: 'text-[#6c5035]',
    medallion: 'text-[#8c6323]',
    selected: 'bg-[#b68943]/25 ring-1 ring-[#9c7231]/50',
    bookmarked: 'bg-amber-500/25 ring-1 ring-amber-700/60',
    bar: 'bg-[#efe0c1] border-[#9e7438]/45 text-[#2f1f11]',
  },
  ivory: {
    labelAr: 'أبيض',
    labelEn: 'Ivory',
    swatch: 'bg-white',
    wrapper: 'bg-[#eef1f3] text-[#142530]',
    page: 'bg-white',
    border: 'border-slate-300',
    text: 'text-[#0e202b]',
    muted: 'text-slate-500',
    medallion: 'text-[#9e7731]',
    selected: 'bg-amber-100/80 ring-1 ring-amber-400/60',
    bookmarked: 'bg-amber-200/75 ring-1 ring-amber-500/70',
    bar: 'bg-white border-slate-200 text-[#142530]',
  },
  sage: {
    labelAr: 'أخضر هادئ',
    labelEn: 'Sage',
    swatch: 'bg-[#e3efe8]',
    wrapper: 'bg-[#d8e7de] text-[#122b23]',
    page: 'bg-[#edf5f0]',
    border: 'border-[#5f8d79]/55',
    text: 'text-[#0e261e]',
    muted: 'text-[#486a5c]',
    medallion: 'text-[#2e6b54]',
    selected: 'bg-[#5f8d79]/25 ring-1 ring-[#3d765e]/50',
    bookmarked: 'bg-emerald-300/45 ring-1 ring-emerald-700/60',
    bar: 'bg-[#e1eee6] border-[#5f8d79]/45 text-[#122b23]',
  },
  night: {
    labelAr: 'ليلي',
    labelEn: 'Night',
    swatch: 'bg-[#122029]',
    wrapper: 'bg-[#09131a] text-[#efe8d8]',
    page: 'bg-[#0f1d26]',
    border: 'border-[#c5a467]/35',
    text: 'text-[#f3ecdc]',
    muted: 'text-[#9cb1be]',
    medallion: 'text-[#d9b86c]',
    selected: 'bg-[#c5a467]/25 ring-1 ring-[#c5a467]/55',
    bookmarked: 'bg-[#c5a467]/35 ring-1 ring-[#e2c27a]',
    bar: 'bg-[#11212b] border-[#c5a467]/30 text-[#efe8d8]',
  },
};

const FONT_SIZE_CLASSES: Record<MushafFontSize, string> = {
  sm: 'text-xl sm:text-2xl leading-[2.35]',
  md: 'text-2xl sm:text-[1.75rem] leading-[2.45]',
  lg: 'text-[1.65rem] sm:text-[2rem] leading-[2.55]',
  xl: 'text-[1.9rem] sm:text-[2.25rem] leading-[2.65]',
};

const FONT_ORDER: MushafFontSize[] = ['sm', 'md', 'lg', 'xl'];

function toArabicDigits(n: number): string {
  return String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}

function stripOpeningBasmalah(text: string, surahNumber: number, ayahNum: number): string {
  if (surahNumber === 1 || surahNumber === 9 || ayahNum !== 1) return text;
  const cleaned = text.replace(
    /^\s*بِسْمِ\s+اللَّهِ\s+الرَّحْمَٰ?نِ\s+الرَّحِيمِ\s*/u,
    ''
  );
  return cleaned.trim() ? cleaned.trim() : text;
}

/**
 * Pure Paper-Mushaf Reading Workspace («وضع القراءة العادي / الورد»).
 * Zero audio controls, zero reciter pickers, zero tafsir clutter —
 * just authentic Medina Mushaf pages you flip and bookmark your reading spot on.
 */
export const InlineMushafBookView: React.FC<InlineMushafBookViewProps> = ({
  surahNumber,
  surahNameAr,
  surahNameEn,
  revelationType,
  ayahs,
  activeAyahIndex,
  onSelectAyah,
  isAyahBookmarked,
  onToggleBookmark,
  onSelectSurah,
  onPrevSurah,
  onNextSurah,
  onExpandFullScreen,
  lang,
}) => {
  const isAr = lang === 'ar';
  const [prefs, setPrefs] = useState(() => loadMushafPrefs());
  const [currentPageIdx, setCurrentPageIdx] = useState(0);
  const [justMarkedMsg, setJustMarkedMsg] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const lastSurahRef = useRef<number>(surahNumber);

  const paper = PAPER_STYLES[prefs.paper] || PAPER_STYLES.parchment;

  const pages = useMemo<PageGroup[]>(() => {
    const map = new Map<number, PageGroup>();
    ayahs.forEach((ayah, idx) => {
      const pNum = ayah.page || 1;
      const existing = map.get(pNum);
      if (existing) {
        existing.items.push({ ayah, idx });
      } else {
        map.set(pNum, { pageNumber: pNum, juz: ayah.juz || 1, items: [{ ayah, idx }] });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.pageNumber - b.pageNumber);
  }, [ayahs]);

  // Keep page synced when jumping to a Surah or specific Ayah
  useEffect(() => {
    if (pages.length === 0) return;
    if (lastSurahRef.current !== surahNumber) {
      lastSurahRef.current = surahNumber;
    }
    const targetIdx = pages.findIndex((p) => p.items.some((it) => it.idx === activeAyahIndex));
    if (targetIdx >= 0) {
      setCurrentPageIdx(targetIdx);
    } else {
      setCurrentPageIdx(0);
    }
  }, [surahNumber, activeAyahIndex, pages]);

  const safePageIdx = Math.min(currentPageIdx, Math.max(0, pages.length - 1));
  const currentPage = pages[safePageIdx];

  const activeAyahOnPage = useMemo(() => {
    if (!currentPage) return null;
    const exact = currentPage.items.find((it) => it.idx === activeAyahIndex);
    return exact || currentPage.items[0] || null;
  }, [currentPage, activeAyahIndex]);

  const updatePaper = (paperTheme: MushafPaperTheme) => {
    const next = { ...prefs, paper: paperTheme };
    setPrefs(next);
    saveMushafPrefs(next);
  };

  const stepFont = (dir: -1 | 1) => {
    const idx = FONT_ORDER.indexOf(prefs.fontSize);
    const nextIdx = Math.max(0, Math.min(FONT_ORDER.length - 1, idx + dir));
    const next = { ...prefs, fontSize: FONT_ORDER[nextIdx] };
    setPrefs(next);
    saveMushafPrefs(next);
  };

  const goNextPage = () => {
    if (safePageIdx < pages.length - 1) {
      const nextP = pages[safePageIdx + 1];
      setCurrentPageIdx(safePageIdx + 1);
      if (nextP?.items[0]) onSelectAyah(nextP.items[0].idx);
    } else if (surahNumber < 114) {
      onNextSurah();
    }
  };

  const goPrevPage = () => {
    if (safePageIdx > 0) {
      const prevP = pages[safePageIdx - 1];
      setCurrentPageIdx(safePageIdx - 1);
      if (prevP?.items[0]) onSelectAyah(prevP.items[0].idx);
    } else if (surahNumber > 1) {
      onPrevSurah();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 55) return;
    // In Arabic Mushaf (RTL), swiping right->left or left->right flips naturally
    if (isAr) {
      if (delta > 0) goNextPage();
      else goPrevPage();
    } else {
      if (delta < 0) goNextPage();
      else goPrevPage();
    }
  };

  const handleMarkCurrentSpot = () => {
    if (!activeAyahOnPage) return;
    onToggleBookmark(activeAyahOnPage.ayah, activeAyahOnPage.idx);
    setJustMarkedMsg(true);
    window.setTimeout(() => setJustMarkedMsg(false), 1800);
  };

  if (!currentPage) return null;

  const isFirstPageOfSurah = safePageIdx === 0;
  const activeBookmarked = activeAyahOnPage
    ? isAyahBookmarked(surahNumber, activeAyahOnPage.ayah.numberInSurah)
    : false;
  const canGoPrev = safePageIdx > 0 || surahNumber > 1;
  const canGoNext = safePageIdx < pages.length - 1 || surahNumber < 114;

  return (
    <div className={`rounded-b-2xl transition-colors ${paper.wrapper}`}>
      {/* Minimal Calm Reading Toolbar (Surah + Paper Tone + Font + Mark Spot ONLY) */}
      <div className={`px-3 sm:px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 ${paper.bar}`}>
        <div className="flex items-center gap-1.5 min-w-0">
          <select
            value={surahNumber}
            onChange={(e) => onSelectSurah(Number(e.target.value))}
            aria-label={isAr ? 'اختر السورة' : 'Select Surah'}
            className={`h-8 px-2.5 rounded-lg border text-xs font-bold max-w-[155px] sm:max-w-[200px] ${paper.page} ${paper.border} ${paper.text}`}
          >
            {QURAN_SURAHS.map((s) => (
              <option key={s.number} value={s.number}>
                {isAr ? `${s.number}. ${s.nameAr}` : `${s.number}. ${s.nameEn}`}
              </option>
            ))}
          </select>

          <span className={`text-[11px] font-bold tabular-nums whitespace-nowrap ${paper.muted}`}>
            {isAr
              ? `ص ${toArabicDigits(currentPage.pageNumber)} · ج ${toArabicDigits(currentPage.juz)}`
              : `P.${currentPage.pageNumber} · Juz ${currentPage.juz}`}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Paper tone swatches */}
          <div className="inline-flex items-center gap-1 px-1.5 py-1 rounded-lg border border-black/10 dark:border-white/10">
            {(['parchment', 'sepia', 'ivory', 'sage', 'night'] as MushafPaperTheme[]).map((themeId) => (
              <button
                key={themeId}
                type="button"
                onClick={() => updatePaper(themeId)}
                title={isAr ? PAPER_STYLES[themeId].labelAr : PAPER_STYLES[themeId].labelEn}
                aria-label={isAr ? PAPER_STYLES[themeId].labelAr : PAPER_STYLES[themeId].labelEn}
                className={`w-4 h-4 rounded-full border cursor-pointer transition-transform ${
                  PAPER_STYLES[themeId].swatch
                } ${
                  prefs.paper === themeId
                    ? 'border-[#b8924f] ring-2 ring-[#b8924f]/60 scale-110'
                    : 'border-black/25'
                }`}
              />
            ))}
          </div>

          {/* Font step */}
          <div className="inline-flex items-center rounded-lg border border-black/15 dark:border-white/15 overflow-hidden">
            <button
              type="button"
              onClick={() => stepFont(-1)}
              disabled={prefs.fontSize === 'sm'}
              aria-label={isAr ? 'تصغير الخط' : 'Smaller font'}
              className="w-7 h-7 text-[11px] font-bold inline-flex items-center justify-center disabled:opacity-35 cursor-pointer hover:bg-black/5"
            >
              {isAr ? 'أ-' : 'A-'}
            </button>
            <button
              type="button"
              onClick={() => stepFont(1)}
              disabled={prefs.fontSize === 'xl'}
              aria-label={isAr ? 'تكبير الخط' : 'Larger font'}
              className="w-7 h-7 text-[11px] font-bold inline-flex items-center justify-center border-s border-black/15 dark:border-white/15 disabled:opacity-35 cursor-pointer hover:bg-black/5"
            >
              {isAr ? 'أ+' : 'A+'}
            </button>
          </div>

          {/* Bookmark / Mark Stopping Place */}
          <button
            type="button"
            onClick={handleMarkCurrentSpot}
            title={
              isAr
                ? 'علّم موضع القراءة (فاصل الورد)'
                : 'Mark reading spot'
            }
            className={`h-8 px-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
              activeBookmarked
                ? 'bg-[#c5a467] text-[#0d1f29] shadow-xs'
                : 'border border-[#c5a467]/60 hover:bg-[#c5a467]/20'
            }`}
          >
            {activeBookmarked ? (
              <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Bookmark className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>
              {justMarkedMsg
                ? isAr
                  ? 'تم الحفظ'
                  : 'Marked'
                : activeBookmarked
                  ? isAr
                    ? 'معلّم'
                    : 'Marked'
                  : isAr
                    ? 'علّم هنا'
                    : 'Mark'}
            </span>
          </button>

          {onExpandFullScreen && (
            <button
              type="button"
              onClick={onExpandFullScreen}
              title={isAr ? 'ملء الشاشة' : 'Full Screen'}
              aria-label={isAr ? 'ملء الشاشة' : 'Full Screen'}
              className="w-8 h-8 rounded-lg border border-black/15 dark:border-white/15 inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Authentic Paper Mushaf Page Surface */}
      <div
        className="p-3 sm:p-6"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <article
          className={`mx-auto max-w-3xl rounded-2xl border-2 p-4 sm:p-8 shadow-md transition-colors ${paper.page} ${paper.border}`}
        >
          {/* Ornamental Surah Banner on Page 1 of Surah */}
          {isFirstPageOfSurah && (
            <div className="mb-5 text-center space-y-2.5">
              <div
                className={`py-2 px-4 rounded-xl border-y-2 border-x ${paper.border} bg-[#c5a467]/10 flex items-center justify-between gap-2`}
              >
                <span className={`text-[11px] font-bold ${paper.muted}`}>
                  {isAr
                    ? revelationType === 'makki'
                      ? 'مكية'
                      : 'مدنية'
                    : revelationType === 'makki'
                      ? 'Meccan'
                      : 'Medinan'}
                </span>
                <h3 className={`font-quran text-xl sm:text-2xl font-bold ${paper.text}`}>
                  {isAr ? `سُورَةُ ${surahNameAr}` : `Surah ${surahNameEn}`}
                </h3>
                <span className={`text-[11px] font-bold tabular-nums ${paper.muted}`}>
                  {isAr
                    ? `${toArabicDigits(ayahs.length)} آية`
                    : `${ayahs.length} Ayahs`}
                </span>
              </div>

              {surahNumber !== 1 && surahNumber !== 9 && (
                <p
                  dir="rtl"
                  className={`font-quran text-xl sm:text-2xl leading-relaxed pt-1 ${paper.text}`}
                >
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
              )}
            </div>
          )}

          {/* Continuous Authentic Flowing Mushaf Lines */}
          <div
            dir="rtl"
            className={`font-quran text-justify ${FONT_SIZE_CLASSES[prefs.fontSize]} ${paper.text}`}
            style={{ textAlignLast: 'center' }}
          >
            {currentPage.items.map(({ ayah, idx }) => {
              const isSelected = idx === activeAyahIndex;
              const isMarked = isAyahBookmarked(surahNumber, ayah.numberInSurah);
              const displayText = stripOpeningBasmalah(
                ayah.text,
                surahNumber,
                ayah.numberInSurah
              );

              return (
                <span
                  key={ayah.number}
                  onClick={() => onSelectAyah(idx)}
                  onDoubleClick={() => {
                    onSelectAyah(idx);
                    onToggleBookmark(ayah, idx);
                    setJustMarkedMsg(true);
                    window.setTimeout(() => setJustMarkedMsg(false), 1800);
                  }}
                  title={
                    isAr
                      ? `الآية ${ayah.numberInSurah} — اضغط لتحديدها ثم «علّم هنا» لحفظ موضع القراءة`
                      : `Ayah ${ayah.numberInSurah} — Tap to select and bookmark`
                  }
                  className={`inline rounded-lg px-1 py-0.5 cursor-pointer transition-colors ${
                    isMarked
                      ? paper.bookmarked
                      : isSelected
                        ? paper.selected
                        : 'hover:bg-[#c5a467]/12'
                  }`}
                >
                  <span>{displayText}</span>{' '}
                  <span
                    className={`inline-block font-sans text-[0.72em] font-bold select-none align-middle mx-0.5 ${paper.medallion}`}
                  >
                    ﴿{toArabicDigits(ayah.numberInSurah)}﴾
                    {isMarked && (
                      <span
                        className="inline-block ms-0.5 text-[0.75em] align-top"
                        aria-label={isAr ? 'موضع محفوظ' : 'Bookmarked'}
                      >
                        🔖
                      </span>
                    )}
                  </span>{' '}
                </span>
              );
            })}
          </div>

          {/* Classic Page Footer Number */}
          <div className={`mt-6 pt-3 border-t ${paper.border} flex items-center justify-between text-xs ${paper.muted}`}>
            <span>
              {isAr ? `الجزء ${toArabicDigits(currentPage.juz)}` : `Juz ${currentPage.juz}`}
            </span>
            <span className={`font-bold tabular-nums px-3 py-0.5 rounded-full border ${paper.border}`}>
              {isAr
                ? toArabicDigits(currentPage.pageNumber)
                : currentPage.pageNumber}
            </span>
            <span>
              {isAr
                ? `صفحة ${toArabicDigits(safePageIdx + 1)} / ${toArabicDigits(pages.length)}`
                : `${safePageIdx + 1} / ${pages.length}`}
            </span>
          </div>
        </article>

        {/* Bottom Page Flipping Navigation (Previous / Next Page) */}
        <div className="mx-auto max-w-3xl mt-3 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={goPrevPage}
            className={`min-h-[42px] px-4 rounded-xl border font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 disabled:opacity-35 cursor-pointer transition-colors ${paper.bar}`}
          >
            {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span>{isAr ? 'الصفحة السابقة' : 'Previous Page'}</span>
          </button>

          <p className={`text-[11px] text-center hidden sm:block ${paper.muted}`}>
            {isAr
              ? 'اضغط على أي آية ثم «علّم هنا» لحفظ موضع توقفك'
              : 'Tap any verse then Mark to save your spot'}
          </p>

          <button
            type="button"
            disabled={!canGoNext}
            onClick={goNextPage}
            className="min-h-[42px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 disabled:opacity-35 cursor-pointer hover:opacity-95 transition-opacity"
          >
            <span>{isAr ? 'الصفحة التالية' : 'Next Page'}</span>
            {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
