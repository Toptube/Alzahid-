import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Loader2,
  Maximize2,
  Minimize2,
  Play,
  Square,
  X,
} from 'lucide-react';
import {
  loadMushafPrefs,
  saveMushafPrefs,
  type MushafFontSize,
  type MushafPaperTheme,
} from '../../lib/quranOfflineService';

export interface MushafAyahItem {
  number: number;
  numberInSurah: number;
  text: string;
  juz: number;
  page: number;
  tafsirMuyassar: string;
  tafsirJalalayn: string;
  tafsirWaseet: string;
  translationEn: string;
}

export interface MushafReciterOption {
  id: string;
  nameAr: string;
  nameEn: string;
}

interface MushafPageModalProps {
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  revelationType: 'makki' | 'madani';
  ayahs: MushafAyahItem[];
  activeAyahIndex: number;
  playingAyahGlobal: number | null;
  ayahAudioStatus: 'idle' | 'loading' | 'playing' | 'error';
  verseReciterId: string;
  verseReciters: MushafReciterOption[];
  onChangeReciter: (reciterId: string) => void;
  tafsirLabelAr: string;
  getTafsirTextForAyah: (ayah: MushafAyahItem) => string;
  onSelectAyah: (idx: number) => void;
  onPlayAyah: (idx: number, forcePlay?: boolean) => void;
  onStopAudio: () => void;
  isAyahBookmarked: (surahNum: number, ayahNum: number) => boolean;
  onToggleBookmark: (ayah: MushafAyahItem, idx: number) => void;
  onPrevSurah: () => void;
  onNextSurah: () => void;
  onClose: () => void;
  readOnly?: boolean;
  lang: 'ar' | 'en';
}

interface MushafPageGroup {
  pageNumber: number;
  juz: number;
  items: Array<{ ayah: MushafAyahItem; idx: number }>;
}

const PAPER_THEMES: Record<
  MushafPaperTheme,
  {
    labelAr: string;
    labelEn: string;
    swatch: string;
    outerBg: string;
    headerBg: string;
    pageBg: string;
    pageBorder: string;
    textCls: string;
    mutedCls: string;
    activeHighlight: string;
    medallionCls: string;
    footerBg: string;
    selectCls: string;
    floatBarCls: string;
  }
> = {
  parchment: {
    labelAr: 'ورق المصحف',
    labelEn: 'Mushaf Paper',
    swatch: 'bg-[#f7f0dc]',
    outerBg: 'bg-[#ebe1c7] text-[#1a2c2e]',
    headerBg: 'bg-[#f4ebd3] border-[#c5a467]/45 text-[#172b36]',
    pageBg: 'bg-[#fbf6e9]',
    pageBorder: 'border-[#c5a467]/60',
    textCls: 'text-[#122631]',
    mutedCls: 'text-[#5b6970]',
    activeHighlight: 'bg-[#c5a467]/30 text-[#0d1f29] ring-1 ring-[#b8924f]/45',
    medallionCls: 'text-[#9e7731]',
    footerBg: 'bg-[#f4ebd3] border-[#c5a467]/45 text-[#172b36]',
    selectCls: 'bg-[#fbf6e9] border-[#c5a467]/50 text-[#172b36]',
    floatBarCls: 'bg-[#f4ebd3]/95 border-[#c5a467]/55 text-[#172b36]',
  },
  sepia: {
    labelAr: 'ورق دافئ (سيبيا)',
    labelEn: 'Warm Sepia',
    swatch: 'bg-[#ead8b4]',
    outerBg: 'bg-[#e3cfa6] text-[#2f1f11]',
    headerBg: 'bg-[#efe0c1] border-[#9e7438]/45 text-[#2f1f11]',
    pageBg: 'bg-[#f5e7cb]',
    pageBorder: 'border-[#9e7438]/55',
    textCls: 'text-[#2b1c0f]',
    mutedCls: 'text-[#6c5035]',
    activeHighlight: 'bg-[#b68943]/30 text-[#22150a] ring-1 ring-[#9c7231]/50',
    medallionCls: 'text-[#8c6323]',
    footerBg: 'bg-[#efe0c1] border-[#9e7438]/45 text-[#2f1f11]',
    selectCls: 'bg-[#f5e7cb] border-[#9e7438]/50 text-[#2f1f11]',
    floatBarCls: 'bg-[#efe0c1]/95 border-[#9e7438]/55 text-[#2f1f11]',
  },
  ivory: {
    labelAr: 'أبيض نقي',
    labelEn: 'Pure Ivory',
    swatch: 'bg-white',
    outerBg: 'bg-[#f1f3f4] text-[#142530]',
    headerBg: 'bg-white border-slate-200 text-[#142530]',
    pageBg: 'bg-white',
    pageBorder: 'border-slate-300',
    textCls: 'text-[#0e202b]',
    mutedCls: 'text-slate-500',
    activeHighlight: 'bg-amber-200/60 text-[#0a1a24] ring-1 ring-amber-400/60',
    medallionCls: 'text-[#9e7731]',
    footerBg: 'bg-white border-slate-200 text-[#142530]',
    selectCls: 'bg-slate-50 border-slate-300 text-[#142530]',
    floatBarCls: 'bg-white/95 border-slate-300 text-[#142530]',
  },
  sage: {
    labelAr: 'أخضر هادئ',
    labelEn: 'Calm Sage',
    swatch: 'bg-[#e6efe8]',
    outerBg: 'bg-[#dbe7de] text-[#102924]',
    headerBg: 'bg-[#e7f0e9] border-[#8eb19c]/45 text-[#102924]',
    pageBg: 'bg-[#f0f6f1]',
    pageBorder: 'border-[#7da68d]/55',
    textCls: 'text-[#0e2923]',
    mutedCls: 'text-[#48655c]',
    activeHighlight: 'bg-[#c5a467]/30 text-[#091f1a] ring-1 ring-[#a98541]/45',
    medallionCls: 'text-[#8c6b2a]',
    footerBg: 'bg-[#e7f0e9] border-[#8eb19c]/45 text-[#102924]',
    selectCls: 'bg-[#f0f6f1] border-[#8eb19c]/55 text-[#102924]',
    floatBarCls: 'bg-[#e7f0e9]/95 border-[#7da68d]/55 text-[#102924]',
  },
  night: {
    labelAr: 'ليلي مريح',
    labelEn: 'Night Calm',
    swatch: 'bg-[#0f1d28]',
    outerBg: 'bg-[#09131c] text-[#edf3f5]',
    headerBg: 'bg-[#0e1d29] border-white/15 text-[#edf3f5]',
    pageBg: 'bg-[#102230]',
    pageBorder: 'border-[#c5a467]/35',
    textCls: 'text-[#f2f6f8]',
    mutedCls: 'text-slate-400',
    activeHighlight: 'bg-[#c5a467]/28 text-white ring-1 ring-[#d6b676]/55',
    medallionCls: 'text-[#d8b774]',
    footerBg: 'bg-[#0e1d29] border-white/15 text-[#edf3f5]',
    selectCls: 'bg-[#0b1822] border-white/20 text-white',
    floatBarCls: 'bg-[#0e1d29]/95 border-white/20 text-white',
  },
};

const FONT_SIZE_ORDER: MushafFontSize[] = ['sm', 'md', 'lg', 'xl'];

const FONT_SIZE_CLASSES: Record<MushafFontSize, string> = {
  sm: 'text-xl sm:text-2xl leading-[2.3]',
  md: 'text-2xl sm:text-3xl leading-[2.35]',
  lg: 'text-[27px] sm:text-4xl leading-[2.4]',
  xl: 'text-[31px] sm:text-[42px] leading-[2.45]',
};

const BASMALAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

function toArabicIndicDigits(n: number): string {
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(n).replace(/\d/g, (d) => map[Number(d)] || d);
}

function cleanVerseTextForMushaf(text: string, surahNumber: number, ayahNumInSurah: number): string {
  if (surahNumber === 1 || surahNumber === 9 || ayahNumInSurah !== 1) {
    return text;
  }
  if (text.startsWith(BASMALAH)) {
    return text.slice(BASMALAH.length).trim();
  }
  const stripped = text
    .replace(/^بِ?سْمِ\s+ٱ?ا?للَّ?هِ\s+ٱ?ا?لرَّ?حْمَ?ٰ?نِ\s+ٱ?ا?لرَّ?حِيمِ\s*/u, '')
    .trim();
  return stripped || text;
}

export const MushafPageModal: React.FC<MushafPageModalProps> = ({
  surahNumber,
  surahNameAr,
  surahNameEn,
  revelationType,
  ayahs,
  activeAyahIndex,
  playingAyahGlobal,
  ayahAudioStatus,
  verseReciterId,
  verseReciters,
  onChangeReciter,
  tafsirLabelAr,
  getTafsirTextForAyah,
  onSelectAyah,
  onPlayAyah,
  onStopAudio,
  isAyahBookmarked,
  onToggleBookmark,
  onPrevSurah,
  onNextSurah,
  onClose,
  readOnly = false,
  lang,
}) => {
  const isAr = lang === 'ar';
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const verseSpanRefs = useRef<Record<number, HTMLSpanElement | null>>({});

  const initialPrefs = useMemo(() => loadMushafPrefs(), []);
  const [paperTheme, setPaperTheme] = useState<MushafPaperTheme>(initialPrefs.paper);
  const [fontSize, setFontSize] = useState<MushafFontSize>(initialPrefs.fontSize);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [showFloatingHud, setShowFloatingHud] = useState<boolean>(true);
  const [showTafsirPeek, setShowTafsirPeek] = useState<boolean>(false);
  const enteredNativeFsRef = useRef<boolean>(false);

  // Lock background page scroll cleanly so mobile viewport is 100% owned by Mushaf
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    saveMushafPrefs({ paper: paperTheme, fontSize });
  }, [paperTheme, fontSize]);

  const pages = useMemo<MushafPageGroup[]>(() => {
    const map = new Map<number, MushafPageGroup>();
    ayahs.forEach((ayah, idx) => {
      const pNum = ayah.page || 1;
      const existing = map.get(pNum);
      if (existing) {
        existing.items.push({ ayah, idx });
      } else {
        map.set(pNum, {
          pageNumber: pNum,
          juz: ayah.juz || 1,
          items: [{ ayah, idx }],
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.pageNumber - b.pageNumber);
  }, [ayahs]);

  const pageIdxOfActiveAyah = useMemo(() => {
    if (pages.length === 0) return 0;
    const found = pages.findIndex((p) => p.items.some((it) => it.idx === activeAyahIndex));
    return found >= 0 ? found : 0;
  }, [pages, activeAyahIndex]);

  const [currentPageIdx, setCurrentPageIdx] = useState<number>(pageIdxOfActiveAyah);

  useEffect(() => {
    setCurrentPageIdx(pageIdxOfActiveAyah);
  }, [pageIdxOfActiveAyah, surahNumber]);

  useEffect(() => {
    const active = ayahs[activeAyahIndex];
    if (!active) return;
    const el = verseSpanRefs.current[active.number];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeAyahIndex, currentPageIdx, ayahs]);

  const currentPage = pages[Math.min(currentPageIdx, Math.max(0, pages.length - 1))] || null;
  const activeAyah = ayahs[activeAyahIndex] || currentPage?.items[0]?.ayah || null;
  const isCurrentBookmarked = activeAyah ? isAyahBookmarked(surahNumber, activeAyah.numberInSurah) : false;

  const theme = PAPER_THEMES[paperTheme];
  const PrevPageIcon = isAr ? ChevronRight : ChevronLeft;
  const NextPageIcon = isAr ? ChevronLeft : ChevronRight;
  const PrevSurahIcon = isAr ? ChevronsRight : ChevronsLeft;
  const NextSurahIcon = isAr ? ChevronsLeft : ChevronsRight;

  const goToPage = (targetPageIdx: number) => {
    const clamped = Math.min(Math.max(0, targetPageIdx), Math.max(0, pages.length - 1));
    setCurrentPageIdx(clamped);
    const targetPage = pages[clamped];
    if (targetPage && targetPage.items.length > 0) {
      const firstIdx = targetPage.items[0].idx;
      if (!readOnly && playingAyahGlobal !== null) {
        onPlayAyah(firstIdx, true);
      } else {
        onSelectAyah(firstIdx);
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isExpanded) {
          setIsExpanded(false);
          if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
          }
          return;
        }
        onClose();
      } else if (e.key === 'ArrowLeft') {
        if (isAr && currentPageIdx < pages.length - 1) goToPage(currentPageIdx + 1);
        else if (!isAr && currentPageIdx > 0) goToPage(currentPageIdx - 1);
      } else if (e.key === 'ArrowRight') {
        if (isAr && currentPageIdx > 0) goToPage(currentPageIdx - 1);
        else if (!isAr && currentPageIdx < pages.length - 1) goToPage(currentPageIdx + 1);
      }
    };
    const onFsChange = () => {
      if (!document.fullscreenElement && enteredNativeFsRef.current) {
        enteredNativeFsRef.current = false;
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, [currentPageIdx, pages.length, isAr, isExpanded, onClose]);

  // TRUE Immersive Portrait-Safe Fullscreen (Mobile & Desktop):
  // Immediately fills 100dvh x 100vw edge-to-edge in document.body portal AND
  // safely requests native fullscreen with navigationUI: 'hide' WITHOUT ever locking landscape!
  const toggleFullscreen = async () => {
    const next = !isExpanded;
    setIsExpanded(next);
    setShowFloatingHud(true);
    try {
      if (next && stageRef.current?.requestFullscreen) {
        await stageRef.current.requestFullscreen({ navigationUI: 'hide' });
        enteredNativeFsRef.current = true;
      } else if (!next && document.fullscreenElement) {
        enteredNativeFsRef.current = false;
        await document.exitFullscreen();
      }
    } catch {
      // iFrame or iOS Safari gracefully keeps 100dvh x 100vw CSS edge-to-edge fullscreen
      enteredNativeFsRef.current = false;
    }
  };

  const stepFontSize = (delta: 1 | -1) => {
    const idx = FONT_SIZE_ORDER.indexOf(fontSize);
    const nextIdx = Math.min(Math.max(0, idx + delta), FONT_SIZE_ORDER.length - 1);
    setFontSize(FONT_SIZE_ORDER[nextIdx]);
  };

  const handleTogglePlayStop = () => {
    if (!activeAyah) return;
    if (playingAyahGlobal !== null) {
      onStopAudio();
    } else {
      onPlayAyah(activeAyahIndex, true);
    }
  };

  const showSurahBannerOnThisPage = currentPageIdx === 0;
  const showBasmalahOnThisPage = showSurahBannerOnThisPage && surahNumber !== 1 && surahNumber !== 9;

  const modalView = (
    <div
      ref={stageRef}
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'قراءة المصحف الشريف' : 'Full-Page Mushaf Reader'}
      className={`fixed inset-0 z-[9999] w-screen h-[100dvh] flex items-center justify-center bg-black/85 ${
        isExpanded ? 'p-0' : 'p-0 sm:p-3 md:p-5'
      }`}
    >
      <div
        className={`relative w-full flex flex-col overflow-hidden shadow-2xl transition-all ${
          isExpanded
            ? `h-[100dvh] w-[100vw] max-w-none rounded-none ${theme.pageBg} ${theme.textCls}`
            : `h-[100dvh] sm:h-[94dvh] sm:max-w-4xl rounded-none sm:rounded-3xl sm:border sm:border-[#c5a467]/45 ${theme.outerBg}`
        }`}
      >
        {/* =================================================================
            STANDARD HEADER (Completely hidden in True Fullscreen so verses fill 100%!)
            ================================================================= */}
        {!isExpanded && (
          <header className={`px-3 sm:px-5 py-2.5 border-b shrink-0 space-y-2 ${theme.headerBg}`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <BookOpen className="w-4 h-4 text-[#b8924f] shrink-0" />
                <div className="min-w-0">
                  <h2 className="font-editorial text-sm sm:text-base font-bold truncate leading-tight">
                    {isAr ? `سورة ${surahNameAr}` : `Surah ${surahNameEn}`}
                  </h2>
                  {currentPage && (
                    <p className={`text-[11px] truncate tabular-nums ${theme.mutedCls}`}>
                      {isAr
                        ? `صفحة ${toArabicIndicDigits(currentPage.pageNumber)} · الجزء ${toArabicIndicDigits(currentPage.juz)}`
                        : `Page ${currentPage.pageNumber} · Juz ${currentPage.juz}`}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {activeAyah && (
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(activeAyah, activeAyahIndex)}
                    title={isAr ? 'وضع أو إزالة علامة وقف' : 'Toggle Bookmark'}
                    aria-label={isAr ? 'علامة وقف' : 'Bookmark'}
                    className={`w-8 h-8 rounded-lg border inline-flex items-center justify-center cursor-pointer ${
                      isCurrentBookmarked
                        ? 'border-[#c5a467] bg-[#c5a467] text-[#0c1d27]'
                        : 'border-current/20 hover:border-[#c5a467]'
                    }`}
                  >
                    {isCurrentBookmarked ? (
                      <BookmarkCheck className="w-4 h-4" />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                )}

                <div className="inline-flex items-center rounded-lg border border-current/20 overflow-hidden">
                  <button
                    type="button"
                    disabled={fontSize === 'sm'}
                    onClick={() => stepFontSize(-1)}
                    aria-label={isAr ? 'تصغير الخط' : 'Decrease Font'}
                    className="h-8 px-2 text-xs font-bold hover:bg-current/10 disabled:opacity-35 cursor-pointer"
                  >
                    أ-
                  </button>
                  <button
                    type="button"
                    disabled={fontSize === 'xl'}
                    onClick={() => stepFontSize(1)}
                    aria-label={isAr ? 'تكبير الخط' : 'Increase Font'}
                    className="h-8 px-2 text-xs font-bold border-s border-current/20 hover:bg-current/10 disabled:opacity-35 cursor-pointer"
                  >
                    أ+
                  </button>
                </div>

                {/* TRUE Fullscreen Reading Toggle */}
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isAr ? 'ملء الشاشة للقراءة' : 'Fullscreen Reading'}
                  title={isAr ? 'ملء الشاشة للقراءة' : 'Fullscreen Reading'}
                  className="w-8 h-8 rounded-lg border border-current/20 hover:border-[#c5a467] inline-flex items-center justify-center cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (document.fullscreenElement) {
                      document.exitFullscreen().catch(() => {});
                    }
                    onClose();
                  }}
                  aria-label={isAr ? 'إغلاق المصحف' : 'Close Mushaf'}
                  className="w-8 h-8 rounded-lg bg-current/10 hover:bg-current/20 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Paper Theme Strip + Quick Tafsir Peek */}
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(Object.keys(PAPER_THEMES) as MushafPaperTheme[]).map((key) => {
                  const t = PAPER_THEMES[key];
                  const selected = paperTheme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPaperTheme(key)}
                      className={`h-7 px-2 rounded-lg border inline-flex items-center gap-1.5 font-semibold shrink-0 cursor-pointer transition-colors ${
                        selected
                          ? 'border-[#b8924f] bg-[#c5a467]/20 font-bold'
                          : 'border-current/15 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full border border-black/25 shrink-0 ${t.swatch}`} />
                      <span>{isAr ? t.labelAr : t.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              {!readOnly && isAr && activeAyah && (
                <button
                  type="button"
                  onClick={() => setShowTafsirPeek((v) => !v)}
                  className={`h-7 px-2.5 rounded-lg border font-bold shrink-0 cursor-pointer ${
                    showTafsirPeek
                      ? 'border-[#b8924f] bg-[#c5a467] text-[#0c1d27]'
                      : 'border-current/20 hover:border-[#b8924f]'
                  }`}
                >
                  {showTafsirPeek ? 'إخفاء التفسير' : `تفسير ${activeAyah.numberInSurah}`}
                </button>
              )}
            </div>
          </header>
        )}

        {/* =================================================================
            MAIN MUSHAF PAGE SURFACE
            - In Fullscreen: 100% edge-to-edge pure Mushaf paper (no bulky header/footer!)
            - Tap background in Fullscreen to show/hide whisper-thin floating controls
            ================================================================= */}
        <div
          onClick={(e) => {
            if (isExpanded && e.target === e.currentTarget) {
              setShowFloatingHud((v) => !v);
            }
          }}
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
            touchStartYRef.current = e.touches[0]?.clientY ?? null;
          }}
          onTouchEnd={(e) => {
            const startX = touchStartXRef.current;
            const startY = touchStartYRef.current;
            const endX = e.changedTouches[0]?.clientX ?? null;
            const endY = e.changedTouches[0]?.clientY ?? null;
            touchStartXRef.current = null;
            touchStartYRef.current = null;
            if (startX === null || endX === null || startY === null || endY === null) return;
            const dx = endX - startX;
            const dy = endY - startY;
            if (Math.abs(dx) < 75 || Math.abs(dx) < Math.abs(dy) * 1.8) return;
            const goNext = isAr ? dx > 0 : dx < 0;
            if (goNext && currentPageIdx < pages.length - 1) {
              goToPage(currentPageIdx + 1);
            } else if (!goNext && currentPageIdx > 0) {
              goToPage(currentPageIdx - 1);
            }
          }}
          className={`flex-1 overflow-y-auto ${
            isExpanded ? 'px-4 sm:px-10 pt-14 pb-24' : 'px-2.5 sm:px-6 py-3 sm:py-5'
          }`}
        >
          {currentPage ? (
            <div
              className={
                isExpanded
                  ? 'w-full max-w-4xl mx-auto space-y-5'
                  : `max-w-3xl mx-auto rounded-2xl border-2 p-3.5 sm:p-8 shadow-sm ${theme.pageBg} ${theme.pageBorder}`
              }
            >
              <div
                className={
                  isExpanded
                    ? 'space-y-5'
                    : `rounded-xl border p-3.5 sm:p-7 space-y-5 ${theme.pageBorder}`
                }
              >
                {/* Surah Crest on Page 1 of Surah */}
                {showSurahBannerOnThisPage && (
                  <div className="text-center space-y-3 pb-3 border-b border-[#c5a467]/40">
                    <div className="inline-flex flex-col items-center px-6 py-2 rounded-xl border border-[#c5a467]/60 bg-[#c5a467]/10">
                      <span className="font-editorial text-xl sm:text-2xl font-bold tracking-wide">
                        {`سُورَةُ ${surahNameAr}`}
                      </span>
                      <span className={`text-[11px] mt-0.5 ${theme.mutedCls}`}>
                        {revelationType === 'makki' ? 'مكية' : 'مدنية'} · {toArabicIndicDigits(ayahs.length)} آية
                      </span>
                    </div>

                    {showBasmalahOnThisPage && (
                      <p dir="rtl" className={`font-scripture text-xl sm:text-2xl ${theme.textCls}`}>
                        {BASMALAH}
                      </p>
                    )}
                  </div>
                )}

                {/* Flowing Authentic Mushaf Page Verses */}
                <div
                  dir="rtl"
                  className={`font-scripture text-justify ${FONT_SIZE_CLASSES[fontSize]} ${theme.textCls}`}
                >
                  {currentPage.items.map(({ ayah, idx }) => {
                    const isActive = idx === activeAyahIndex;
                    const isPlayingThis = playingAyahGlobal === ayah.number;
                    const bookmarked = isAyahBookmarked(surahNumber, ayah.numberInSurah);
                    const cleanedText = cleanVerseTextForMushaf(ayah.text, surahNumber, ayah.numberInSurah);

                    return (
                      <span
                        key={ayah.number}
                        ref={(el) => {
                          verseSpanRefs.current[ayah.number] = el;
                        }}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          if (!readOnly && playingAyahGlobal !== null) {
                            onPlayAyah(idx, true);
                          } else {
                            onSelectAyah(idx);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            if (readOnly) {
                              onSelectAyah(idx);
                            } else {
                              onPlayAyah(idx, true);
                            }
                          }
                        }}
                        title={
                          isAr
                            ? `الآية ${ayah.numberInSurah}`
                            : `Verse ${ayah.numberInSurah}`
                        }
                        className={`inline cursor-pointer rounded-lg px-1 py-0.5 transition-colors duration-200 ${
                          isActive || isPlayingThis
                            ? theme.activeHighlight
                            : 'hover:bg-[#c5a467]/12'
                        }`}
                      >
                        {cleanedText}{' '}
                        <span
                          className={`inline-flex items-center gap-0.5 font-sans text-[0.62em] align-middle mx-0.5 select-none ${theme.medallionCls}`}
                        >
                          <span>﴿{toArabicIndicDigits(ayah.numberInSurah)}﴾</span>
                          {bookmarked && (
                            <BookmarkCheck
                              className="w-3.5 h-3.5 inline text-[#b8924f]"
                              aria-label={isAr ? 'علامة وقف' : 'Bookmarked'}
                            />
                          )}
                        </span>{' '}
                      </span>
                    );
                  })}
                </div>

                {/* Quiet Mushaf Page Number Footer */}
                <div
                  className={`pt-3 border-t border-[#c5a467]/35 flex items-center justify-between text-xs tabular-nums ${theme.mutedCls}`}
                >
                  <span>{isAr ? `سورة ${surahNameAr}` : `Surah ${surahNameEn}`}</span>
                  <span className="font-bold text-[#9e7731]">
                    {isAr
                      ? `— ${toArabicIndicDigits(currentPage.pageNumber)} —`
                      : `— ${currentPage.pageNumber} —`}
                  </span>
                  <span>
                    {isAr
                      ? `الجزء ${toArabicIndicDigits(currentPage.juz)}`
                      : `Juz ${currentPage.juz}`}
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* Optional Compact Tafsir Peek Panel */}
          {!isExpanded && !readOnly && showTafsirPeek && isAr && activeAyah && (
            <div
              className={`max-w-3xl mx-auto mt-3 rounded-2xl border p-4 space-y-2 ${theme.pageBg} ${theme.pageBorder}`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#9e7731]">
                  {`تفسير الآية ${activeAyah.numberInSurah} — ${tafsirLabelAr}`}
                </span>
                <button
                  type="button"
                  onClick={() => setShowTafsirPeek(false)}
                  className="opacity-70 hover:opacity-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className={`text-sm leading-[1.9] max-h-44 overflow-y-auto whitespace-pre-line ${theme.textCls}`}>
                {getTafsirTextForAyah(activeAyah) || activeAyah.tafsirMuyassar}
              </p>
            </div>
          )}
        </div>

        {/* =================================================================
            FLOATING MINIMAL HUD IN TRUE FULLSCREEN MODE
            ================================================================= */}
        {isExpanded && (
          <>
            {/* Whisper-thin Floating Top Corner Exit & Page Info */}
            <div className="fixed top-3 inset-x-3 z-20 flex items-center justify-between pointer-events-none">
              <div
                className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold shadow-sm backdrop-blur-md pointer-events-auto tabular-nums ${theme.floatBarCls}`}
              >
                {currentPage
                  ? isAr
                    ? `سورة ${surahNameAr} · ص ${toArabicIndicDigits(currentPage.pageNumber)}`
                    : `Surah ${surahNameEn} · p.${currentPage.pageNumber}`
                  : surahNameAr}
              </div>

              <div className="flex items-center gap-1.5 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => stepFontSize(fontSize === 'xl' ? -1 : 1)}
                  aria-label={isAr ? 'حجم الخط' : 'Font Size'}
                  className={`h-9 px-2.5 rounded-xl border text-xs font-bold shadow-sm backdrop-blur-md cursor-pointer ${theme.floatBarCls}`}
                >
                  أ±
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isAr ? 'إنهاء ملء الشاشة' : 'Exit Fullscreen'}
                  title={isAr ? 'إنهاء ملء الشاشة' : 'Exit Fullscreen'}
                  className="h-9 px-3 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تصغير' : 'Exit'}</span>
                </button>
              </div>
            </div>

            {/* Whisper-thin Floating Bottom Icon Controls */}
            {showFloatingHud && (
              <div className="fixed bottom-4 inset-x-0 z-20 flex justify-center px-4 pointer-events-none">
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl border shadow-lg backdrop-blur-md pointer-events-auto ${theme.floatBarCls}`}
                >
                  <button
                    type="button"
                    disabled={surahNumber <= 1}
                    onClick={() => {
                      onStopAudio();
                      onPrevSurah();
                    }}
                    title={isAr ? 'السورة السابقة' : 'Previous Surah'}
                    aria-label={isAr ? 'السورة السابقة' : 'Previous Surah'}
                    className="w-10 h-10 rounded-xl inline-flex items-center justify-center hover:bg-current/10 disabled:opacity-30 cursor-pointer"
                  >
                    <PrevSurahIcon className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    disabled={currentPageIdx <= 0}
                    onClick={() => goToPage(currentPageIdx - 1)}
                    title={isAr ? 'الصفحة السابقة' : 'Previous Page'}
                    aria-label={isAr ? 'الصفحة السابقة' : 'Previous Page'}
                    className="w-10 h-10 rounded-xl inline-flex items-center justify-center hover:bg-current/10 disabled:opacity-30 cursor-pointer"
                  >
                    <PrevPageIcon className="w-5 h-5" />
                  </button>

                  {!readOnly ? (
                    <button
                      type="button"
                      onClick={handleTogglePlayStop}
                      title={playingAyahGlobal !== null ? (isAr ? 'إيقاف' : 'Stop') : (isAr ? 'تشغيل' : 'Play')}
                      aria-label={playingAyahGlobal !== null ? (isAr ? 'إيقاف' : 'Stop') : (isAr ? 'تشغيل' : 'Play')}
                      className="w-11 h-11 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] inline-flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      {ayahAudioStatus === 'loading' ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : playingAyahGlobal !== null ? (
                        <Square className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-5 h-5 fill-current" />
                      )}
                    </button>
                  ) : activeAyah ? (
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(activeAyah, activeAyahIndex)}
                      title={isAr ? 'وضع أو إزالة علامة وقف' : 'Toggle Bookmark'}
                      aria-label={isAr ? 'علامة وقف' : 'Bookmark'}
                      className={`w-10 h-10 rounded-xl border inline-flex items-center justify-center cursor-pointer ${
                        isCurrentBookmarked
                          ? 'border-[#c5a467] bg-[#c5a467] text-[#0c1d27]'
                          : 'border-current/20 hover:border-[#c5a467]'
                      }`}
                    >
                      {isCurrentBookmarked ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  ) : null}

                  <button
                    type="button"
                    disabled={currentPageIdx >= pages.length - 1}
                    onClick={() => goToPage(currentPageIdx + 1)}
                    title={isAr ? 'الصفحة التالية' : 'Next Page'}
                    aria-label={isAr ? 'الصفحة التالية' : 'Next Page'}
                    className="w-10 h-10 rounded-xl inline-flex items-center justify-center hover:bg-current/10 disabled:opacity-30 cursor-pointer"
                  >
                    <NextPageIcon className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    disabled={surahNumber >= 114}
                    onClick={() => {
                      onStopAudio();
                      onNextSurah();
                    }}
                    title={isAr ? 'السورة التالية' : 'Next Surah'}
                    aria-label={isAr ? 'السورة التالية' : 'Next Surah'}
                    className="w-10 h-10 rounded-xl inline-flex items-center justify-center hover:bg-current/10 disabled:opacity-30 cursor-pointer"
                  >
                    <NextSurahIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* =================================================================
            CLEAN STANDARD BOTTOM DOCK (Pure Crisp Media Icons — ZERO Truncated Text!)
            ================================================================= */}
        {!isExpanded && (
          <footer className={`px-3 sm:px-5 py-2.5 border-t shrink-0 space-y-2 ${theme.footerBg}`}>
            {/* Row 1: Reciter Picker (hidden in Pure Reading mode) + Direct Mushaf Page Picker */}
            {(!readOnly || pages.length > 1) && (
              <div className={`flex items-center gap-2 max-w-3xl mx-auto ${readOnly ? 'justify-center' : ''}`}>
                {!readOnly && (
                  <select
                    value={verseReciterId}
                    onChange={(e) => onChangeReciter(e.target.value)}
                    aria-label={isAr ? 'القارئ' : 'Reciter'}
                    className={`flex-1 min-w-0 h-9 px-2.5 rounded-xl border text-xs font-medium ${theme.selectCls}`}
                  >
                    {verseReciters.map((r) => (
                      <option key={r.id} value={r.id}>
                        {isAr ? r.nameAr : r.nameEn}
                      </option>
                    ))}
                  </select>
                )}

                {pages.length > 1 && (
                  <select
                    value={currentPageIdx}
                    onChange={(e) => goToPage(Number(e.target.value))}
                    aria-label={isAr ? 'اختر الصفحة' : 'Select Mushaf Page'}
                    className={`h-9 px-3 rounded-xl border text-xs font-bold tabular-nums shrink-0 ${theme.selectCls}`}
                  >
                    {pages.map((p, idx) => (
                      <option key={p.pageNumber} value={idx}>
                        {isAr ? `صفحة ${toArabicIndicDigits(p.pageNumber)}` : `Page ${p.pageNumber}`}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}

            {/* Row 2: Clean Transport Bar (Navigation-only in Pure Reading mode; Media Transport in Audio mode) */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 max-w-md mx-auto">
              <button
                type="button"
                disabled={surahNumber <= 1}
                onClick={() => {
                  if (!readOnly) onStopAudio();
                  onPrevSurah();
                }}
                title={isAr ? 'السورة السابقة' : 'Previous Surah'}
                aria-label={isAr ? 'السورة السابقة' : 'Previous Surah'}
                className="w-11 h-10 rounded-xl border border-current/20 hover:border-[#b8924f] inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
              >
                <PrevSurahIcon className="w-4 h-4" />
              </button>

              <button
                type="button"
                disabled={currentPageIdx <= 0}
                onClick={() => goToPage(currentPageIdx - 1)}
                title={isAr ? 'الصفحة السابقة' : 'Previous Page'}
                aria-label={isAr ? 'الصفحة السابقة' : 'Previous Page'}
                className="w-12 h-10 rounded-xl border border-current/25 hover:border-[#b8924f] inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
              >
                <PrevPageIcon className="w-5 h-5" />
              </button>

              {!readOnly ? (
                <button
                  type="button"
                  onClick={handleTogglePlayStop}
                  title={
                    playingAyahGlobal !== null
                      ? isAr
                        ? 'إيقاف التلاوة'
                        : 'Stop Recitation'
                      : isAr
                        ? 'تشغيل التلاوة المتزامنة'
                        : 'Play Synced Recitation'
                  }
                  aria-label={playingAyahGlobal !== null ? (isAr ? 'إيقاف' : 'Stop') : (isAr ? 'تشغيل' : 'Play')}
                  className="h-11 px-7 rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  {ayahAudioStatus === 'loading' ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : playingAyahGlobal !== null ? (
                    <Square className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-5 h-5 fill-current" />
                  )}
                </button>
              ) : (
                <span className={`px-3 text-xs font-bold tabular-nums select-none ${theme.mutedCls}`}>
                  {currentPage
                    ? isAr
                      ? `ص ${toArabicIndicDigits(currentPage.pageNumber)}`
                      : `p.${currentPage.pageNumber}`
                    : ''}
                </span>
              )}

              <button
                type="button"
                disabled={currentPageIdx >= pages.length - 1}
                onClick={() => goToPage(currentPageIdx + 1)}
                title={isAr ? 'الصفحة التالية' : 'Next Page'}
                aria-label={isAr ? 'الصفحة التالية' : 'Next Page'}
                className="w-12 h-10 rounded-xl border border-current/25 hover:border-[#b8924f] inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
              >
                <NextPageIcon className="w-5 h-5" />
              </button>

              <button
                type="button"
                disabled={surahNumber >= 114}
                onClick={() => {
                  onStopAudio();
                  onNextSurah();
                }}
                title={isAr ? 'السورة التالية' : 'Next Surah'}
                aria-label={isAr ? 'السورة التالية' : 'Next Surah'}
                className="w-11 h-10 rounded-xl border border-current/20 hover:border-[#b8924f] inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
              >
                <NextSurahIcon className="w-4 h-4" />
              </button>
            </div>
          </footer>
        )}
      </div>
    </div>
  );

  if (typeof document === 'undefined') return modalView;
  return createPortal(modalView, document.body);
};
