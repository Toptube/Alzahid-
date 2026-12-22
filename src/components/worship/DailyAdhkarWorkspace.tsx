import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  Landmark,
  Moon,
  RotateCcw,
  Share2,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Type,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  VERIFIED_WORSHIP_ADHKAR,
  WORSHIP_SUITE_I18N,
  type AdhkarSuiteEntry,
} from '../../data/worshipSuiteI18n';
import {
  playCompletionChime,
  playMisbahaBeadClack,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';
import {
  isWorshipItemSaved,
  toggleSavedWorshipItem,
} from '../../lib/worshipSavedStore';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { WorshipCitySettingsModal, WorshipSanctuaryShell } from './WorshipSanctuaryShell';

type DhikrCategory = AdhkarSuiteEntry['category'];

function toArabicDigits(input: string, isAr: boolean): string {
  if (!isAr) return input;
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return input.replace(/\d/g, (d) => map[Number(d)] ?? d);
}

export const DailyAdhkarWorkspace: React.FC = () => {
  const { locale, theme, navigate } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;

  const [category, setCategory] = useState<DhikrCategory>('morning');
  const [index, setIndex] = useState(0);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [fontScale, setFontScale] = useState<0 | 1 | 2>(1);
  const [savedFlag, setSavedFlag] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const deck = useMemo(
    () => VERIFIED_WORSHIP_ADHKAR.filter((item) => item.category === category),
    [category]
  );

  const safeIndex = Math.min(index, Math.max(0, deck.length - 1));
  const current = deck[safeIndex] || VERIFIED_WORSHIP_ADHKAR[0];
  const currentCount = counts[current.id] || 0;
  const isDone = currentCount >= current.target;

  useEffect(() => {
    const syncSaved = () => setSavedFlag(isWorshipItemSaved(`dhikr-${current.id}`));
    syncSaved();
    window.addEventListener('zahed:worship-saved-changed', syncSaved);
    return () => window.removeEventListener('zahed:worship-saved-changed', syncSaved);
  }, [current.id]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2000);
  };

  const categoryLabel = useMemo(() => {
    switch (category) {
      case 'morning':
        return ui.dhikrTabs.morning;
      case 'evening':
        return ui.dhikrTabs.evening;
      case 'sleep':
        return ui.dhikrTabs.sleep;
      case 'wakeup':
        return ui.dhikrTabs.wakeup;
      case 'mosque':
        return ui.dhikrDirs.mosque;
      case 'travel':
        return ui.dhikrDirs.travel;
    }
  }, [category, ui]);

  const handleSelectCategory = (nextCat: DhikrCategory) => {
    setCategory(nextCat);
    setIndex(0);
  };

  const handleTapCounter = () => {
    unlockAudioContext();
    if (isDone) {
      if (safeIndex < deck.length - 1) {
        setIndex((i) => i + 1);
      }
      return;
    }
    const nextVal = currentCount + 1;
    setCounts((prev) => ({ ...prev, [current.id]: nextVal }));

    if (nextVal >= current.target) {
      playCompletionChime();
      triggerGentleVibration(true, 35);
      if (safeIndex < deck.length - 1) {
        window.setTimeout(() => {
          setIndex((i) => Math.min(deck.length - 1, i + 1));
        }, 420);
      }
    } else {
      playMisbahaBeadClack(1);
      triggerGentleVibration(true, 14);
    }
  };

  const handleResetCurrent = () => {
    setCounts((prev) => ({ ...prev, [current.id]: 0 }));
  };

  const handleToggleBookmark = () => {
    const nowSaved = toggleSavedWorshipItem({
      id: `dhikr-${current.id}`,
      category: 'adhkar',
      categoryLabelAr:
        category === 'morning'
          ? 'أذكار الصباح'
          : category === 'evening'
          ? 'أذكار المساء'
          : category === 'sleep'
          ? 'أذكار النوم'
          : category === 'wakeup'
          ? 'أذكار الاستيقاظ'
          : category === 'mosque'
          ? 'أذكار المسجد'
          : 'أذكار السفر',
      categoryLabelEn: categoryLabel,
      textAr: current.textAr,
      textEn: current.textEn,
      sourceAr: current.sourceAr,
      sourceEn: current.sourceEn,
    });
    setSavedFlag(nowSaved);
    showToast(nowSaved ? ui.savedToast : ui.removedToast);
  };

  const handleShare = async () => {
    const payload = `${current.textAr}\n— ${isAr ? current.sourceAr : current.sourceEn}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: categoryLabel, text: payload });
        showToast(ui.sharedToast);
        return;
      }
    } catch {
      // fall through to clipboard
    }
    try {
      await navigator.clipboard.writeText(payload);
      showToast(ui.copiedToast);
    } catch {
      // ignore
    }
  };

  const topTabs: Array<{ id: DhikrCategory; label: string; icon: React.ReactNode }> = [
    { id: 'morning', label: ui.dhikrTabs.morning, icon: <Sunrise className="w-4 h-4" /> },
    { id: 'evening', label: ui.dhikrTabs.evening, icon: <Sunset className="w-4 h-4" /> },
    { id: 'sleep', label: ui.dhikrTabs.sleep, icon: <Moon className="w-4 h-4" /> },
    { id: 'wakeup', label: ui.dhikrTabs.wakeup, icon: <Sun className="w-4 h-4" /> },
  ];

  const fontSizeClass =
    fontScale === 0
      ? 'text-xl sm:text-2xl leading-[2]'
      : fontScale === 1
      ? 'text-2xl sm:text-[1.75rem] leading-[2.05]'
      : 'text-3xl sm:text-[2.1rem] leading-[2.1]';

  const mosqueCount = VERIFIED_WORSHIP_ADHKAR.filter((x) => x.category === 'mosque').length;
  const travelCount = VERIFIED_WORSHIP_ADHKAR.filter((x) => x.category === 'travel').length;

  return (
    <>
      <WorshipSanctuaryShell
        activeTab="adhkar"
        title={ui.adhkarTitle}
        subtitlePill={ui.adhkarSubtitle}
        onOpenSettings={() => setSettingsOpen(true)}
      >
        <div className="max-w-md sm:max-w-2xl mx-auto w-full flex flex-col gap-2.5 sm:gap-3">
          {/* Toast Feedback */}
          {toast && (
            <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 rounded-full bg-[#134234] border border-[#f0cf80] text-[#fae6af] text-xs font-extrabold shadow-xl">
              {toast}
            </div>
          )}

          {/* 4 Top Horizontal Category Tabs in ONE row matching الاذكار.jpg */}
          <div className="grid grid-cols-4 gap-1 sm:gap-2">
            {topTabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border text-[10px] sm:text-xs font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? isDark
                        ? 'bg-gradient-to-b from-[#fff7df] to-[#e6c473] border-[#fff0bd] text-[#0c2b21] shadow'
                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de] shadow-md'
                      : isDark
                      ? 'bg-[#0b3126]/88 border-[#cfa958]/35 text-[#efe5cb] hover:border-[#f0cf80]/70'
                      : 'bg-[#fcf8ee]/92 border-[#a88233]/35 text-[#143d2e] hover:bg-[#efe4cc]'
                  }`}
                >
                  <span className="hidden sm:inline-flex">{tab.icon}</span>
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Featured Luminous Ivory Parchment Dhikr Card */}
          <div
            className={`relative rounded-2xl sm:rounded-3xl border-2 p-3.5 sm:p-5 shadow-[0_14px_30px_rgba(0,0,0,0.28)] transition-all ${
              isDark
                ? 'bg-gradient-to-b from-[#fffdf6] via-[#f9f1de] to-[#f0e3c3] border-[#dfb967] text-[#113d2e]'
                : 'bg-gradient-to-b from-[#ffffff] via-[#fdf9ee] to-[#f3e8ce] border-[#b48931] text-[#113d2e]'
            }`}
          >
            {/* Card Header Ribbon: Category · Dhikr X of Y + Prev/Next */}
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#b48931]/30">
              <button
                type="button"
                disabled={safeIndex <= 0}
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                aria-label="Previous"
                className="w-8 h-8 rounded-xl border border-[#b48931]/40 bg-[#f5ead0] text-[#144333] flex items-center justify-center disabled:opacity-35 hover:bg-[#ead8b0] transition-colors cursor-pointer"
              >
                {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>

              <div className="text-center">
                <div className="text-xs sm:text-sm font-extrabold text-[#164a38]">
                  {categoryLabel}
                  <span className="mx-1.5 opacity-55">·</span>
                  <span className="text-[#8a6014]">
                    {toArabicDigits(String(safeIndex + 1), isAr)} {ui.dhikrCounterOf}{' '}
                    {toArabicDigits(String(deck.length), isAr)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={safeIndex >= deck.length - 1}
                onClick={() => setIndex((i) => Math.min(deck.length - 1, i + 1))}
                aria-label="Next"
                className="w-8 h-8 rounded-xl border border-[#b48931]/40 bg-[#f5ead0] text-[#144333] flex items-center justify-center disabled:opacity-35 hover:bg-[#ead8b0] transition-colors cursor-pointer"
              >
                {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            </div>

            {/* Voweled Arabic Dhikr Text */}
            <div className="py-3.5 sm:py-5 text-center space-y-2.5">
              <p
                dir="rtl"
                className={`font-editorial font-bold text-[#10382a] ${fontSizeClass}`}
              >
                {current.textAr}
              </p>

              {!isAr && (
                <p className="text-xs sm:text-sm font-medium text-[#2c5244] max-w-2xl mx-auto leading-relaxed">
                  {current.textEn}
                </p>
              )}

              <div className="text-[11px] sm:text-xs font-bold text-[#2b5747]">
                <span>{isAr ? current.virtueAr : current.sourceEn}</span>
                {isAr && (
                  <>
                    <span className="mx-1.5 opacity-45">·</span>
                    <span className="text-[#8a6014]">{current.sourceAr}</span>
                  </>
                )}
              </div>
            </div>

            {/* Interactive Counter Pill + Utility Controls */}
            <div className="pt-2.5 border-t border-[#b48931]/30 flex flex-wrap items-center justify-between gap-2">
              {/* Primary Gold Counter Button */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleTapCounter}
                  className={`px-3.5 py-2 rounded-full border font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 transition-transform active:scale-95 cursor-pointer shadow-md ${
                    isDone
                      ? 'bg-emerald-700 border-emerald-500 text-white'
                      : 'bg-gradient-to-b from-[#eed186] to-[#be9238] border-[#9d721f] text-[#0e3024]'
                  }`}
                >
                  {isDone ? (
                    <Check className="w-4 h-4 stroke-[3]" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  <span className="tabular-nums">
                    {toArabicDigits(`${currentCount}/${current.target}`, isAr)}
                  </span>
                  <span className="text-xs opacity-85">
                    · {ui.repeatCountLabel}: {toArabicDigits(String(current.target), isAr)}
                  </span>
                </button>

                {currentCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetCurrent}
                    aria-label="Reset"
                    className="w-10 h-10 rounded-xl border border-[#b48931]/40 bg-[#f5ead0] text-[#144333] flex items-center justify-center hover:bg-[#ead8b0] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Audio, Font Scale A+, Share, Heart Bookmark */}
              <div className="flex items-center gap-1.5">
                <SpeakArabicButton
                  id={`worship-dhikr-${current.id}`}
                  textAr={current.textAr}
                  compact
                />
                <button
                  type="button"
                  onClick={() => setFontScale((s) => ((s + 1) % 3) as 0 | 1 | 2)}
                  aria-label="Text size"
                  title="A+"
                  className="h-9 px-2.5 rounded-xl border border-[#b48931]/40 bg-[#f5ead0] text-[#144333] text-xs font-extrabold inline-flex items-center gap-1 hover:bg-[#ead8b0] cursor-pointer"
                >
                  <Type className="w-3.5 h-3.5" />
                  <span>A+</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  aria-label="Share"
                  className="w-9 h-9 rounded-xl border border-[#b48931]/40 bg-[#f5ead0] text-[#144333] flex items-center justify-center hover:bg-[#ead8b0] cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleToggleBookmark}
                  aria-label="Bookmark"
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                    savedFlag
                      ? 'bg-[#164a38] border-[#164a38] text-[#f6dfa2]'
                      : 'border-[#b48931]/40 bg-[#f5ead0] text-[#144333] hover:bg-[#ead8b0]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${savedFlag ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          {/* 4 Bottom Emerald-Gold Directory Rows (matching mockup!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' })}
              className={`rounded-2xl border px-4 py-3.5 flex items-center justify-between gap-3 text-start transition-all cursor-pointer hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-[#0b3126]/90 border-[#cfa958]/35 text-[#f3ebd7] hover:border-[#f0cf80]/70'
                  : 'bg-[#fcf8ee]/95 border-[#a88233]/35 text-[#143d2e] hover:border-[#164a38]/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#e8c673]/18 border border-[#cfa958]/40 text-[#e8c673] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-editorial text-base font-extrabold">
                    {ui.dhikrDirs.afterPrayer}
                  </div>
                  <div className="text-xs opacity-75">
                    {toArabicDigits('16', isAr)} {ui.dhikrWord}
                  </div>
                </div>
              </div>
              {isAr ? <ChevronLeft className="w-4 h-4 opacity-70" /> : <ChevronRight className="w-4 h-4 opacity-70" />}
            </button>

            <button
              type="button"
              onClick={() => handleSelectCategory('mosque')}
              className={`rounded-2xl border px-4 py-3.5 flex items-center justify-between gap-3 text-start transition-all cursor-pointer hover:-translate-y-0.5 ${
                category === 'mosque'
                  ? isDark
                    ? 'bg-[#174d3c] border-[#f0cf80] text-[#fff6dc]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                  : isDark
                  ? 'bg-[#0b3126]/90 border-[#cfa958]/35 text-[#f3ebd7] hover:border-[#f0cf80]/70'
                  : 'bg-[#fcf8ee]/95 border-[#a88233]/35 text-[#143d2e] hover:border-[#164a38]/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#e8c673]/18 border border-[#cfa958]/40 text-[#e8c673] flex items-center justify-center shrink-0">
                  <Landmark className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-editorial text-base font-extrabold">{ui.dhikrDirs.mosque}</div>
                  <div className="text-xs opacity-75">
                    {toArabicDigits(String(mosqueCount), isAr)} {ui.dhikrWord}
                  </div>
                </div>
              </div>
              {isAr ? <ChevronLeft className="w-4 h-4 opacity-70" /> : <ChevronRight className="w-4 h-4 opacity-70" />}
            </button>

            <button
              type="button"
              onClick={() => handleSelectCategory('travel')}
              className={`rounded-2xl border px-4 py-3.5 flex items-center justify-between gap-3 text-start transition-all cursor-pointer hover:-translate-y-0.5 ${
                category === 'travel'
                  ? isDark
                    ? 'bg-[#174d3c] border-[#f0cf80] text-[#fff6dc]'
                    : 'bg-[#164a38] border-[#164a38] text-[#faf3de]'
                  : isDark
                  ? 'bg-[#0b3126]/90 border-[#cfa958]/35 text-[#f3ebd7] hover:border-[#f0cf80]/70'
                  : 'bg-[#fcf8ee]/95 border-[#a88233]/35 text-[#143d2e] hover:border-[#164a38]/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#e8c673]/18 border border-[#cfa958]/40 text-[#e8c673] flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-editorial text-base font-extrabold">{ui.dhikrDirs.travel}</div>
                  <div className="text-xs opacity-75">
                    {toArabicDigits(String(travelCount), isAr)} {ui.dhikrWord}
                  </div>
                </div>
              </div>
              {isAr ? <ChevronLeft className="w-4 h-4 opacity-70" /> : <ChevronRight className="w-4 h-4 opacity-70" />}
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'duas' })}
              className={`rounded-2xl border px-4 py-3.5 flex items-center justify-between gap-3 text-start transition-all cursor-pointer hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-[#0b3126]/90 border-[#cfa958]/35 text-[#f3ebd7] hover:border-[#f0cf80]/70'
                  : 'bg-[#fcf8ee]/95 border-[#a88233]/35 text-[#143d2e] hover:border-[#164a38]/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#e8c673]/18 border border-[#cfa958]/40 text-[#e8c673] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </span>
                <div>
                  <div className="font-editorial text-base font-extrabold">
                    {ui.dhikrDirs.quranicProphetic}
                  </div>
                  <div className="text-xs opacity-75">
                    {toArabicDigits('25', isAr)} {ui.duaWord}
                  </div>
                </div>
              </div>
              {isAr ? <ChevronLeft className="w-4 h-4 opacity-70" /> : <ChevronRight className="w-4 h-4 opacity-70" />}
            </button>
          </div>
        </div>
      </WorshipSanctuaryShell>

      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
