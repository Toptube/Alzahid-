import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MoonStar,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getAdhkarListForTab } from '../../data/dailyAdhkarData';
import {
  playCompletionChime,
  triggerGentleVibration,
  unlockWorshipBackgroundAudio,
} from '../../lib/worshipAudioEngine';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';

type SleepTimerOption = 0 | 15 | 30 | 45 | 60;

interface MulkReciter {
  id: string;
  nameAr: string;
  nameEn: string;
  url: string;
}

const SURAH_MULK_RECITERS: readonly MulkReciter[] = [
  {
    id: 'afasy',
    nameAr: 'الشيخ مشاري راشد العفاسي',
    nameEn: 'Sheikh Mishary Al-Afasy',
    url: 'https://server8.mp3quran.net/afs/067.mp3',
  },
  {
    id: 'maher',
    nameAr: 'الشيخ ماهر المعيقلي',
    nameEn: 'Sheikh Maher Al-Muaiqly',
    url: 'https://server12.mp3quran.net/maher/067.mp3',
  },
  {
    id: 'dosari',
    nameAr: 'الشيخ ياسر الدوسري',
    nameEn: 'Sheikh Yasser Al-Dosari',
    url: 'https://server11.mp3quran.net/yasser/067.mp3',
  },
];

function getTodayCountsKey(): string {
  const now = new Date();
  return `zahed_hisn_counts_v2_${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

function toArabicDigits(val: number | string, isAr: boolean): string {
  const s = String(val);
  if (!isAr) return s;
  const ar = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return s.replace(/\d/g, (d) => ar[Number(d)] ?? d);
}

function formatClock(sec: number, isAr: boolean): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  const raw = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return toArabicDigits(raw, isAr);
}

export interface PreSleepSanctuaryModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * وضع «الخشوع قبل النوم» (Pre-Sleep Sanctuary Mode)
 * Serene, eye-comfort deep night sanctuary combining:
 * 1) Full interactive أذكار النوم synced to daily counts
 * 2) Authentic Surah Al-Mulk (تبارك) MP3 recitation with reciter switch
 * 3) Auto-off Sleep Timer (15/30/45/60 min or end of Surah) with gentle fade-out
 */
export const PreSleepSanctuaryModal: React.FC<PreSleepSanctuaryModalProps> = ({
  open,
  onClose,
}) => {
  const { locale } = useApp();
  const isAr = locale === 'ar';

  const sleepItems = useMemo(() => getAdhkarListForTab('sleep'), []);
  const [activeIdx, setActiveIdx] = useState(0);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(open);
  useContainedScroll(bodyScrollRef, open);

  // Surah Al-Mulk Audio Engine
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [reciterIdx, setReciterIdx] = useState(0);
  const [audioStatus, setAudioStatus] = useState<'idle' | 'loading' | 'playing' | 'paused'>('idle');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Auto-Off Sleep Timer
  const [timerOption, setTimerOption] = useState<SleepTimerOption>(30);
  const [remainingTimerSec, setRemainingTimerSec] = useState<number | null>(null);

  // Sync sleep adhkar daily counts on open
  useEffect(() => {
    if (!open) return;
    try {
      const raw = localStorage.getItem(getTodayCountsKey());
      setCounts(raw ? (JSON.parse(raw) as Record<string, number>) : {});
    } catch {
      setCounts({});
    }
  }, [open]);

  // Cleanup audio cleanly on modal close or unmount
  useEffect(() => {
    if (!open && audioRef.current) {
      audioRef.current.pause();
      setAudioStatus('idle');
      setRemainingTimerSec(null);
    }
  }, [open]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  // Sleep timer live countdown + smooth 4-second volume fade-out at end
  useEffect(() => {
    if (remainingTimerSec === null || audioStatus !== 'playing') return;
    if (remainingTimerSec <= 0) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.volume = 1;
      }
      setAudioStatus('paused');
      setRemainingTimerSec(null);
      return;
    }
    if (remainingTimerSec <= 4 && audioRef.current) {
      audioRef.current.volume = Math.max(0.08, remainingTimerSec / 4);
    }
    const id = window.setTimeout(() => {
      setRemainingTimerSec((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [remainingTimerSec, audioStatus]);

  const currentItem = sleepItems[activeIdx] || sleepItems[0];
  const currentReciter = SURAH_MULK_RECITERS[reciterIdx] || SURAH_MULK_RECITERS[0];

  const itemCount = currentItem ? counts[currentItem.id] || 0 : 0;
  const itemTarget = currentItem ? currentItem.repeatCount : 1;
  const itemDone = itemCount >= itemTarget;
  const completedTotal = useMemo(
    () => sleepItems.filter((it) => (counts[it.id] || 0) >= it.repeatCount).length,
    [sleepItems, counts]
  );

  const persistCounts = (next: Record<string, number>) => {
    setCounts(next);
    try {
      localStorage.setItem(getTodayCountsKey(), JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleTapSleepDhikr = () => {
    if (!currentItem) return;
    if (itemCount >= itemTarget) {
      if (activeIdx < sleepItems.length - 1) {
        setActiveIdx((i) => i + 1);
      }
      return;
    }
    const nextVal = itemCount + 1;
    const nextCounts = { ...counts, [currentItem.id]: nextVal };
    persistCounts(nextCounts);
    triggerGentleVibration(true, nextVal >= itemTarget ? [18, 40, 22] : 12);
    if (nextVal >= itemTarget) {
      playCompletionChime();
      if (activeIdx < sleepItems.length - 1) {
        window.setTimeout(() => setActiveIdx((i) => Math.min(sleepItems.length - 1, i + 1)), 420);
      }
    }
  };

  const startSurahMulk = (targetReciterIdx = reciterIdx) => {
    unlockWorshipBackgroundAudio();
    const reciter = SURAH_MULK_RECITERS[targetReciterIdx] || SURAH_MULK_RECITERS[0];
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'auto';
    }
    const el = audioRef.current;
    el.volume = 1;
    setAudioStatus('loading');

    const trySrc = (src: string, fallbackSrc?: string) => {
      el.onended = () => {
        setAudioStatus('idle');
        setCurrentTime(0);
        setRemainingTimerSec(null);
      };
      el.ontimeupdate = () => {
        setCurrentTime(el.currentTime || 0);
        if (Number.isFinite(el.duration) && el.duration > 0) {
          setDuration(el.duration);
        }
      };
      el.onerror = () => {
        if (fallbackSrc) {
          trySrc(fallbackSrc);
        } else {
          setAudioStatus('idle');
        }
      };
      el.src = src;
      el.play()
        .then(() => {
          setAudioStatus('playing');
          if (timerOption > 0) {
            setRemainingTimerSec(timerOption * 60);
          } else {
            setRemainingTimerSec(null);
          }
        })
        .catch(() => {
          if (fallbackSrc) {
            trySrc(fallbackSrc);
          } else {
            setAudioStatus('idle');
          }
        });
    };

    const proxyFallback =
      typeof window !== 'undefined' && !window.location.hostname.endsWith('github.io')
        ? `/api/stream-proxy?url=${encodeURIComponent(reciter.url)}`
        : undefined;
    trySrc(reciter.url, proxyFallback);
  };

  const handleToggleMulkPlay = () => {
    if (audioStatus === 'playing' && audioRef.current) {
      audioRef.current.pause();
      setAudioStatus('paused');
      return;
    }
    if (audioStatus === 'paused' && audioRef.current && audioRef.current.src) {
      audioRef.current.volume = 1;
      audioRef.current
        .play()
        .then(() => {
          setAudioStatus('playing');
          if (timerOption > 0 && remainingTimerSec === null) {
            setRemainingTimerSec(timerOption * 60);
          }
        })
        .catch(() => startSurahMulk(reciterIdx));
      return;
    }
    startSurahMulk(reciterIdx);
  };

  const handleSelectTimer = (opt: SleepTimerOption) => {
    setTimerOption(opt);
    if (audioStatus === 'playing') {
      setRemainingTimerSec(opt > 0 ? opt * 60 : null);
      if (audioRef.current) audioRef.current.volume = 1;
    }
  };

  const audioProgressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'وضع الخشوع قبل النوم' : 'Pre-Sleep Sanctuary Mode'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[97] bg-[#020806]/85 backdrop-blur-md flex items-end sm:items-center justify-center p-2 sm:p-4"
        >
          <motion.div
            dir={isAr ? 'rtl' : 'ltr'}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 290, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-3xl border border-[#C8A24A]/35 bg-gradient-to-b from-[#071813] via-[#05120E] to-[#030B08] text-[#EDE3C8] shadow-[0_28px_80px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            {/* Calm Night Header */}
            <div className="px-4 py-3.5 border-b border-[#C8A24A]/20 bg-[#0A221B]/75 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#EAD086]">
                  <MoonStar className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-editorial text-base sm:text-lg font-extrabold text-[#F5E4B0] leading-tight">
                    {isAr ? 'وضع الخشوع قبل النوم' : 'Pre-Sleep Sanctuary'}
                  </h2>
                  <p className="text-[11px] text-[#A8BFB4] font-semibold">
                    {isAr
                      ? 'إضاءة ليلية مريحة للعين · أذكار النوم + سورة الملك'
                      : 'Eye-comfort night sanctuary · Sleep Adhkar + Surah Al-Mulk'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="zahed-motion-surface w-8 h-8 rounded-xl hover:bg-white/10 text-[#DFC57C] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div ref={bodyScrollRef} className="p-3.5 sm:p-4 space-y-3.5 overflow-y-auto zahed-scroll-contain flex-1">
              {/* 1. SURAH AL-MULK RECITATION + SLEEP TIMER CARD */}
              <div className="rounded-2xl border border-[#C8A24A]/28 bg-[#0A2019]/85 p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <Volume2 className="w-4 h-4 text-[#DFC070] shrink-0" />
                      <h3 className="font-editorial text-sm sm:text-base font-extrabold text-[#F4E1A6] break-words leading-snug">
                        {isAr ? 'سورة الملك (المانعة من عذاب القبر)' : 'Surah Al-Mulk (Nightly Recitation)'}
                      </h3>
                    </div>
                    <p className="text-[11px] text-[#A9C0B5] font-semibold mt-0.5 break-words leading-snug">
                      {isAr ? currentReciter.nameAr : currentReciter.nameEn}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={handleToggleMulkPlay}
                    className="zahed-motion-surface w-11 h-11 rounded-2xl bg-gradient-to-b from-[#DFC070] to-[#A9812D] text-[#071A14] flex items-center justify-center shadow-[0_6px_20px_rgba(212,175,55,0.3)] cursor-pointer shrink-0"
                    aria-label={audioStatus === 'playing' ? 'Pause' : 'Play'}
                  >
                    {audioStatus === 'loading' ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : audioStatus === 'playing' ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current" />
                    )}
                  </motion.button>
                </div>

                {/* Reciter Selector Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {SURAH_MULK_RECITERS.map((rec, idx) => {
                    const active = idx === reciterIdx;
                    return (
                      <button
                        key={rec.id}
                        type="button"
                        onClick={() => {
                          setReciterIdx(idx);
                          if (audioStatus === 'playing' || audioStatus === 'loading') {
                            startSurahMulk(idx);
                          }
                        }}
                        className={`zahed-motion-surface px-2.5 py-1 rounded-xl border text-[10.5px] font-bold cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#174837] border-[#DFC070]/75 text-[#FAF0CE]'
                            : 'bg-[#061510] border-[#C8A24A]/20 text-[#9FB7AC] hover:border-[#C8A24A]/45'
                        }`}
                      >
                        {isAr ? rec.nameAr.replace('الشيخ ', '') : rec.nameEn.replace('Sheikh ', '')}
                      </button>
                    );
                  })}
                </div>

                {/* Audio Scrub Bar */}
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded-full bg-[#04100C] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#B88B32] to-[#F0D384] transition-all duration-300"
                      style={{ width: `${audioProgressPct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-bold text-[#95B0A4] tabular-nums">
                    <span>{formatClock(currentTime, isAr)}</span>
                    {remainingTimerSec !== null && (
                      <span className="text-[#E9CB7D] inline-flex items-center gap-1">
                        <Timer className="w-3 h-3" />
                        {isAr ? 'إطفاء بعد' : 'Off in'} {formatClock(remainingTimerSec, isAr)}
                      </span>
                    )}
                    <span>{duration > 0 ? formatClock(duration, isAr) : isAr ? 'سورة كاملة' : 'Full Surah'}</span>
                  </div>
                </div>

                {/* Sleep Auto-Off Timer Selector */}
                <div className="pt-2 border-t border-[#C8A24A]/18 flex flex-wrap items-center justify-between gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#CBB888]">
                    <Timer className="w-3.5 h-3.5 text-[#DFC070]" />
                    {isAr ? 'مؤقت الإطفاء:' : 'Sleep Timer:'}
                  </span>
                  <div className="flex items-center gap-1">
                    {([15, 30, 45, 60, 0] as SleepTimerOption[]).map((opt) => {
                      const active = timerOption === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectTimer(opt)}
                          className={`zahed-motion-surface px-2 py-1 rounded-lg border text-[10.5px] font-extrabold tabular-nums cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#DFC070] border-[#FFF1C4] text-[#061812]'
                              : 'bg-[#061510] border-[#C8A24A]/25 text-[#B4C6BC] hover:border-[#DFC070]/50'
                          }`}
                        >
                          {opt === 0
                            ? isAr
                              ? 'نهاية السورة'
                              : 'End'
                            : `${toArabicDigits(opt, isAr)}${isAr ? 'د' : 'm'}`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 2. INTERACTIVE SLEEP ADHKAR CARD */}
              {currentItem && (
                <div className="rounded-2xl border border-[#C8A24A]/28 bg-[#091D16]/90 overflow-hidden">
                  <div className="px-3.5 py-2.5 border-b border-[#C8A24A]/18 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="px-2 py-0.5 rounded-lg bg-[#143F30] border border-[#DFC070]/35 text-[10.5px] font-extrabold text-[#F3DB98] tabular-nums shrink-0">
                        {toArabicDigits(activeIdx + 1, isAr)}/{toArabicDigits(sleepItems.length, isAr)}
                      </span>
                      <span className="text-xs font-extrabold text-[#F0DFB0] break-words leading-snug">
                        {isAr ? currentItem.title : currentItem.titleEn}
                      </span>
                    </div>
                    <span className="text-[10.5px] font-bold text-emerald-300 inline-flex items-center gap-1 shrink-0 tabular-nums">
                      <Check className="w-3 h-3" />
                      {toArabicDigits(completedTotal, isAr)}/{toArabicDigits(sleepItems.length, isAr)}
                    </span>
                  </div>

                  {/* Tap-to-count Sleep Dhikr Body */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={handleTapSleepDhikr}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleTapSleepDhikr();
                      }
                    }}
                    className="zahed-motion-surface p-4 text-center space-y-3 cursor-pointer select-none"
                  >
                    <p
                      dir="rtl"
                      className="font-editorial text-lg sm:text-xl font-bold leading-loose text-[#F3E9CE]"
                    >
                      {currentItem.arabicText}
                    </p>
                    <p className="text-[11px] text-[#9EB7AC] font-semibold">
                      {isAr ? currentItem.virtueAndSource : currentItem.virtueAndSourceEn}
                    </p>

                    <div className="flex items-center justify-center gap-2 pt-1">
                      <span
                        className={`px-4 py-1.5 rounded-full border text-xs font-extrabold tabular-nums transition-colors ${
                          itemDone
                            ? 'bg-emerald-700/80 border-emerald-400/60 text-white'
                            : 'bg-[#123A2C] border-[#DFC070]/50 text-[#F7E3A8]'
                        }`}
                      >
                        {itemDone
                          ? isAr
                            ? '✓ اكتمل الذكر'
                            : '✓ Completed'
                          : `${toArabicDigits(itemCount, isAr)} / ${toArabicDigits(itemTarget, isAr)} ${
                              isAr ? '— المس للعد' : '— Tap'
                            }`}
                      </span>
                    </div>
                  </div>

                  {/* Prev / Reset / Next Footer */}
                  <div className="px-3.5 py-2 border-t border-[#C8A24A]/18 bg-[#061410] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={activeIdx <= 0}
                      onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                      className="zahed-motion-surface px-3 py-1.5 rounded-xl border border-[#C8A24A]/25 text-xs font-bold text-[#E5CF92] inline-flex items-center gap-1 cursor-pointer disabled:opacity-35"
                    >
                      {isAr ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
                      <span>{isAr ? 'السابق' : 'Prev'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (!currentItem) return;
                        persistCounts({ ...counts, [currentItem.id]: 0 });
                      }}
                      className="zahed-motion-surface p-1.5 rounded-xl border border-[#C8A24A]/25 text-[#B4C6BC] hover:text-[#F5E0A4] cursor-pointer"
                      aria-label={isAr ? 'تصفير' : 'Reset'}
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      disabled={activeIdx >= sleepItems.length - 1}
                      onClick={() => setActiveIdx((i) => Math.min(sleepItems.length - 1, i + 1))}
                      className="zahed-motion-surface px-3 py-1.5 rounded-xl border border-[#C8A24A]/25 text-xs font-bold text-[#E5CF92] inline-flex items-center gap-1 cursor-pointer disabled:opacity-35"
                    >
                      <span>{isAr ? 'التالي' : 'Next'}</span>
                      {isAr ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
