import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  CircleDot,
  Clock,
  Flame,
  Image as ImageIcon,
  MoonStar,
  Share2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MORNING_ADHKAR_DATA } from '../../data/dailyAdhkarData';
import { IslamicShareCardModal } from './IslamicShareCardModal';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';

interface DailyAchievementStats {
  prayersCompleted: number;
  prayersGoal: number;
  quranPagesToday: number;
  quranGoalPages: number;
  quranLastPage: number;
  adhkarDoneCount: number;
  adhkarGoalCount: number;
  tasbihTodayTotal: number;
  tasbihGoal: number;
  overallPct: number;
}

function toLocalizedDigits(val: number | string, isAr: boolean): string {
  const s = String(val);
  if (!isAr) return s;
  const ar = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return s.replace(/\d/g, (d) => ar[Number(d)] ?? d);
}

function getTodayIso(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

interface WeeklyDayRecord {
  iso: string;
  labelAr: string;
  labelEn: string;
  pct: number;
  isToday: boolean;
}

const WEEKLY_STREAK_STORAGE_KEY = 'zahed_weekly_streak_v1';
const DAY_SHORT_AR = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
const DAY_SHORT_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function syncAndReadWeeklyStreak(todayPct: number): {
  days: WeeklyDayRecord[];
  streakCount: number;
} {
  let history: Record<string, number> = {};
  try {
    const raw = localStorage.getItem(WEEKLY_STREAK_STORAGE_KEY);
    if (raw) history = JSON.parse(raw) as Record<string, number>;
  } catch {
    history = {};
  }

  const todayIso = getTodayIso(0);
  const prevToday = typeof history[todayIso] === 'number' ? history[todayIso] : 0;
  history[todayIso] = Math.max(prevToday, todayPct);

  // Keep last 30 days trimmed
  const kept: Record<string, number> = {};
  for (let i = 0; i < 30; i++) {
    const k = getTodayIso(-i);
    if (typeof history[k] === 'number') kept[k] = history[k];
  }
  try {
    localStorage.setItem(WEEKLY_STREAK_STORAGE_KEY, JSON.stringify(kept));
  } catch {
    // ignore storage quota errors
  }

  // Last 7 days chronological (6 days ago -> today)
  const days: WeeklyDayRecord[] = [];
  for (let offset = -6; offset <= 0; offset++) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const iso = getTodayIso(offset);
    days.push({
      iso,
      labelAr: DAY_SHORT_AR[d.getDay()] ?? '',
      labelEn: DAY_SHORT_EN[d.getDay()] ?? '',
      pct: Math.min(100, Math.max(0, kept[iso] ?? 0)),
      isToday: offset === 0,
    });
  }

  // Compute consecutive active days (>= 15% progress counts as a blessed active day)
  let streakCount = 0;
  for (let offset = 0; offset >= -29; offset--) {
    const val = kept[getTodayIso(offset)] ?? 0;
    if (val >= 15) {
      streakCount++;
    } else if (offset === 0) {
      // If today isn't started yet, check consecutive days ending yesterday
      continue;
    } else {
      break;
    }
  }

  return { days, streakCount };
}

function readLiveDailyAchievementStats(): DailyAchievementStats {
  const todayIso = getTodayIso();
  const now = new Date();
  const adhkarKey = `zahed_hisn_counts_v2_${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

  // 1. Prayers & Tasbih from zahed_tasbih_wird_v3
  let prayersCompleted = 0;
  let tasbihTodayTotal = 0;
  try {
    const raw = localStorage.getItem('zahed_tasbih_wird_v3');
    if (raw) {
      const parsed = JSON.parse(raw) as {
        date?: string;
        todayTotal?: number;
        prayedMap?: Record<string, boolean>;
      };
      if (!parsed.date || parsed.date === todayIso) {
        tasbihTodayTotal = Math.max(0, Number(parsed.todayTotal) || 0);
        if (parsed.prayedMap && typeof parsed.prayedMap === 'object') {
          prayersCompleted = Object.values(parsed.prayedMap).filter(Boolean).length;
        }
      }
    }
  } catch {
    // ignore storage parse error
  }

  // 2. Quran Daily Wird & Last Page from zahid_mushaf_khatmah_v1 + zahid_mushaf_page_v1
  let quranPagesToday = 0;
  let quranGoalPages = 20;
  let quranLastPage = 1;
  try {
    const rawK = localStorage.getItem('zahid_mushaf_khatmah_v1');
    if (rawK) {
      const parsedK = JSON.parse(rawK) as {
        dailyGoalPages?: number;
        pagesReadToday?: number;
        lastReadDate?: string;
      };
      quranGoalPages = Math.max(1, Number(parsedK.dailyGoalPages) || 20);
      if (parsedK.lastReadDate === todayIso) {
        quranPagesToday = Math.max(0, Number(parsedK.pagesReadToday) || 0);
      }
    }
    const rawPage = Number(localStorage.getItem('zahid_mushaf_page_v1'));
    if (Number.isFinite(rawPage) && rawPage >= 1 && rawPage <= 604) {
      quranLastPage = rawPage;
    }
  } catch {
    // ignore
  }

  // 3. Daily Adhkar completed count from zahed_hisn_counts_v2_YYYY-M-D
  let adhkarDoneCount = 0;
  const adhkarGoalCount = MORNING_ADHKAR_DATA.length || 23;
  try {
    const rawA = localStorage.getItem(adhkarKey);
    if (rawA) {
      const counts = JSON.parse(rawA) as Record<string, number>;
      if (counts && typeof counts === 'object') {
        adhkarDoneCount = Object.values(counts).filter((v) => Number(v) > 0).length;
      }
    }
  } catch {
    // ignore
  }

  const prayersGoal = 5;
  const tasbihGoal = 100;

  const pRatio = Math.min(1, prayersCompleted / prayersGoal);
  const qRatio = Math.min(1, quranPagesToday / quranGoalPages);
  const aRatio = Math.min(1, adhkarDoneCount / Math.min(12, adhkarGoalCount));
  const tRatio = Math.min(1, tasbihTodayTotal / tasbihGoal);

  const overallPct = Math.round(((pRatio + qRatio + aRatio + tRatio) / 4) * 100);

  return {
    prayersCompleted: Math.min(5, prayersCompleted),
    prayersGoal,
    quranPagesToday,
    quranGoalPages,
    quranLastPage,
    adhkarDoneCount,
    adhkarGoalCount,
    tasbihTodayTotal,
    tasbihGoal,
    overallPct,
  };
}

export interface DailyAchievementModalProps {
  open: boolean;
  onClose: () => void;
  onOpenPreSleep?: () => void;
}

/**
 * لوحة «إنجازي اليومي» الموحدة (Unified Daily Achievement & Khushu Dashboard)
 * Aggregates live progress across Prayers, Quran Wird, Daily Adhkar, and Tasbih.
 */
export const DailyAchievementModal: React.FC<DailyAchievementModalProps> = ({
  open,
  onClose,
  onOpenPreSleep,
}) => {
  const { locale, theme, navigate } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';

  const [stats, setStats] = useState<DailyAchievementStats>(readLiveDailyAchievementStats);
  const [weeklyData, setWeeklyData] = useState(() =>
    syncAndReadWeeklyStreak(readLiveDailyAchievementStats().overallPct)
  );
  const [sharedFeedback, setSharedFeedback] = useState(false);
  const [shareCardOpen, setShareCardOpen] = useState(false);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(open);
  useContainedScroll(bodyScrollRef, open);

  useEffect(() => {
    if (!open) return;
    const live = readLiveDailyAchievementStats();
    setStats(live);
    setWeeklyData(syncAndReadWeeklyStreak(live.overallPct));
  }, [open]);

  const motivation = useMemo(() => {
    if (stats.overallPct >= 90) {
      return isAr
        ? 'ما شاء الله! يوم عامر بالذكر والقرآن والطاعة — تقبّل الله منك وثبّت قلبك.'
        : 'MashaAllah! A day filled with prayer, Quran, and remembrance — may Allah accept from you.';
    }
    if (stats.overallPct >= 45) {
      return isAr
        ? '﴿وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ﴾ — خطواتك اليومية مباركة، واصل بهدوء وخشوع.'
        : 'Steady blessed steps today — continue gently toward completing your daily wird.';
    }
    return isAr
      ? '«أحبُّ الأعمال إلى الله أدومُها وإن قلّ» — ابدأ الآن بدقائق قليلة تملأ قلبك سكينة.'
      : '"The most beloved deeds to Allah are the most consistent, even if small."';
  }, [stats.overallPct, isAr]);

  const handleShareAchievement = async () => {
    const shareText = isAr
      ? `إنجازي اليومي في موسوعة الزاهد الإسلامية (${toLocalizedDigits(stats.overallPct, true)}٪):\n` +
        `• الصلوات: ${toLocalizedDigits(stats.prayersCompleted, true)}/${toLocalizedDigits(stats.prayersGoal, true)}\n` +
        `• ورد القرآن: ${toLocalizedDigits(stats.quranPagesToday, true)}/${toLocalizedDigits(stats.quranGoalPages, true)} صفحة\n` +
        `• الأذكار المنجزة: ${toLocalizedDigits(stats.adhkarDoneCount, true)}\n` +
        `• التسبيح والاستغفار: ${toLocalizedDigits(stats.tasbihTodayTotal, true)} تسبيحة`
      : `My Daily Worship Progress in Al-Zahid Encyclopedia (${stats.overallPct}%):\n` +
        `• Prayers: ${stats.prayersCompleted}/${stats.prayersGoal}\n` +
        `• Quran Wird: ${stats.quranPagesToday}/${stats.quranGoalPages} pages\n` +
        `• Adhkar: ${stats.adhkarDoneCount}\n` +
        `• Tasbih: ${stats.tasbihTodayTotal}`;

    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: isAr ? 'إنجازي اليومي — موسوعة الزاهد' : 'My Daily Progress — Al-Zahid',
          text: shareText,
        });
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setSharedFeedback(true);
        window.setTimeout(() => setSharedFeedback(false), 2200);
      }
    } catch {
      // user cancelled share
    }
  };

  const ringRadius = 52;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - stats.overallPct / 100);

  const cards = [
    {
      id: 'prayers',
      title: isAr ? 'الصلوات الخمس' : 'Daily Prayers',
      value: `${toLocalizedDigits(stats.prayersCompleted, isAr)} / ${toLocalizedDigits(stats.prayersGoal, isAr)}`,
      pct: Math.min(100, Math.round((stats.prayersCompleted / stats.prayersGoal) * 100)),
      sub: isAr ? 'متابعة الصلوات والأذان' : 'Prayer times & tracker',
      icon: Clock,
      onClick: () => {
        onClose();
        navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' });
      },
    },
    {
      id: 'quran',
      title: isAr ? 'ورد القرآن الكريم' : 'Quran Daily Wird',
      value: `${toLocalizedDigits(stats.quranPagesToday, isAr)} / ${toLocalizedDigits(stats.quranGoalPages, isAr)}`,
      pct: Math.min(100, Math.round((stats.quranPagesToday / stats.quranGoalPages) * 100)),
      sub: isAr
        ? `توقفك عند صفحة ${toLocalizedDigits(stats.quranLastPage, true)}`
        : `Last read: Page ${stats.quranLastPage}`,
      icon: BookOpen,
      onClick: () => {
        onClose();
        navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
      },
    },
    {
      id: 'adhkar',
      title: isAr ? 'الأذكار اليومية' : 'Daily Adhkar',
      value: `${toLocalizedDigits(stats.adhkarDoneCount, isAr)} ${isAr ? 'ذكر' : 'done'}`,
      pct: Math.min(100, Math.round((stats.adhkarDoneCount / 12) * 100)),
      sub: isAr ? 'الصباح، المساء، وبعد الصلاة' : 'Morning, Evening & Post-Prayer',
      icon: MoonStar,
      onClick: () => {
        onClose();
        navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' });
      },
    },
    {
      id: 'tasbih',
      title: isAr ? 'التسبيح والاستغفار' : 'Tasbih & Istighfar',
      value: `${toLocalizedDigits(stats.tasbihTodayTotal, isAr)}`,
      pct: Math.min(100, Math.round((stats.tasbihTodayTotal / stats.tasbihGoal) * 100)),
      sub: isAr
        ? `الهدف اليومي ${toLocalizedDigits(stats.tasbihGoal, true)} تسبيحة`
        : `Daily goal: ${stats.tasbihGoal}`,
      icon: CircleDot,
      onClick: () => {
        onClose();
        navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
      },
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'إنجازي اليومي' : 'Daily Achievement'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[96] bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-2.5 sm:p-4"
        >
          <motion.div
            dir={isAr ? 'rtl' : 'ltr'}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 310, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg max-h-[88vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
              isDark
                ? 'bg-[#09271F] border-[#D4AF37]/50 text-[#FAF2DC]'
                : 'bg-[#F8F3E6] border-[#C8A24A]/60 text-[#0F3D2E]'
            }`}
          >
            {/* Header */}
            <div
              className={`px-4 py-3.5 border-b flex items-center justify-between gap-2 shrink-0 ${
                isDark
                  ? 'bg-[#0E372B] border-[#C8A24A]/25'
                  : 'bg-[#EFE7D2] border-[#C8A24A]/30'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37]">
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-editorial text-base sm:text-lg font-extrabold leading-tight">
                    {isAr ? 'لوحة إنجازي اليومي' : 'My Daily Worship Progress'}
                  </h2>
                  <p className="text-[11px] opacity-75 font-semibold">
                    {isAr ? 'ملخص حي لعباداتك اليوم في مكان واحد' : 'Live summary of your worship today'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="zahed-motion-surface w-8 h-8 rounded-xl hover:bg-black/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div ref={bodyScrollRef} className="p-4 space-y-3.5 overflow-y-auto zahed-scroll-contain flex-1">
              {/* Illuminated Overall Daily Ring + Motivation */}
              <div
                className={`rounded-2xl border p-3.5 flex items-center gap-4 ${
                  isDark
                    ? 'bg-gradient-to-br from-[#0F3D2E]/90 to-[#07211A] border-[#D4AF37]/35'
                    : 'bg-gradient-to-br from-[#FFFDF7] to-[#F3EAD3] border-[#C8A24A]/45'
                }`}
              >
                <div className="relative w-[112px] h-[112px] shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                    <circle
                      cx="60"
                      cy="60"
                      r={ringRadius}
                      fill="none"
                      stroke={isDark ? 'rgba(212,175,55,0.18)' : 'rgba(15,61,46,0.12)'}
                      strokeWidth="9"
                    />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r={ringRadius}
                      fill="none"
                      stroke={stats.overallPct >= 100 ? '#10B981' : '#D4AF37'}
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      initial={{ strokeDashoffset: ringCircumference }}
                      animate={{ strokeDashoffset: ringDashOffset }}
                      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-editorial text-2xl font-extrabold tabular-nums">
                      {toLocalizedDigits(stats.overallPct, isAr)}٪
                    </span>
                    <span className="text-[10px] font-bold opacity-75">
                      {isAr ? 'إنجاز اليوم' : 'Today'}
                    </span>
                  </div>
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <p className="text-xs sm:text-[13px] font-bold leading-relaxed">
                    {motivation}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleShareAchievement}
                      className={`zahed-motion-surface inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-extrabold cursor-pointer transition-colors ${
                        isDark
                          ? 'bg-[#154B3A] border-[#D4AF37]/60 text-[#FCF0C8] hover:bg-[#1B5C47]'
                          : 'bg-[#0F3D2E] border-[#0F3D2E] text-[#FAF4E3] hover:brightness-110'
                      }`}
                    >
                      {sharedFeedback ? (
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                      ) : (
                        <Share2 className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {sharedFeedback
                          ? isAr
                            ? 'تم النسخ للمشاركة'
                            : 'Copied!'
                          : isAr
                          ? 'مشاركة إنجازي'
                          : 'Share Progress'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShareCardOpen(true)}
                      className={`zahed-motion-surface inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-extrabold cursor-pointer transition-colors ${
                        isDark
                          ? 'bg-[#D4AF37]/20 border-[#D4AF37]/60 text-[#FCE7A2] hover:bg-[#D4AF37]/30'
                          : 'bg-[#F3E5C2] border-[#B88C32]/60 text-[#0F3D2E] hover:bg-[#EAD7A7]'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>{isAr ? 'بطاقة فخمة' : 'Share Card'}</span>
                    </button>

                    {onOpenPreSleep && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenPreSleep();
                        }}
                        className={`zahed-motion-surface inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-extrabold cursor-pointer transition-colors ${
                          isDark
                            ? 'bg-[#0B2A21] border-[#D4AF37]/40 text-[#E7CA7E] hover:bg-[#123D30]'
                            : 'bg-[#EFE6CF] border-[#C8A24A]/50 text-[#0F3D2E] hover:bg-[#E5D7B5]'
                        }`}
                      >
                        <MoonStar className="w-3.5 h-3.5" />
                        <span>{isAr ? 'خشوع قبل النوم' : 'Pre-Sleep'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* سِجل الثبات الأسبوعي (Weekly Blessed Consistency Streak) */}
              <div
                className={`rounded-2xl border p-3 space-y-2.5 ${
                  isDark
                    ? 'bg-[#0B2E24]/85 border-[#D4AF37]/30'
                    : 'bg-[#FFFDF7] border-[#C8A24A]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-xs font-extrabold">
                      {isAr ? 'سِجل الثبات الأسبوعي' : 'Weekly Consistency Streak'}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold tabular-nums ${
                      weeklyData.streakCount > 0
                        ? isDark
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-600/30'
                        : isDark
                        ? 'bg-white/10 text-[#D8CFAF]'
                        : 'bg-[#EFE6CF] text-[#5B685F]'
                    }`}
                  >
                    {weeklyData.streakCount > 0
                      ? isAr
                        ? `ثبات ${toLocalizedDigits(weeklyData.streakCount, true)} ${
                            weeklyData.streakCount === 1 ? 'يوم' : 'أيام'
                          }`
                        : `${weeklyData.streakCount}-day streak`
                      : isAr
                      ? 'ابدأ سلسلتك اليوم'
                      : 'Start today'}
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {weeklyData.days.map((day) => {
                    const completed = day.pct >= 65;
                    const active = day.pct >= 15;
                    return (
                      <div
                        key={day.iso}
                        className={`flex flex-col items-center gap-1 py-1.5 rounded-xl border transition-colors ${
                          day.isToday
                            ? isDark
                              ? 'bg-[#134737] border-[#D4AF37]/70'
                              : 'bg-[#F4E9CC] border-[#B88C32]/70'
                            : isDark
                            ? 'bg-[#07211A]/80 border-white/10'
                            : 'bg-[#FAF5E7] border-[#C8A24A]/22'
                        }`}
                      >
                        <span className="text-[10px] font-bold opacity-80">
                          {isAr ? day.labelAr : day.labelEn}
                        </span>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold ${
                            completed
                              ? 'bg-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.45)]'
                              : active
                              ? 'bg-[#D4AF37] text-[#09231B]'
                              : isDark
                              ? 'bg-white/10 text-white/40'
                              : 'bg-[#E5DAC0] text-[#7D6E4B]'
                          }`}
                        >
                          {completed ? (
                            <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                          ) : active ? (
                            '•'
                          ) : (
                            '–'
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4 Interactive Emerald-Gold Cards (tap to jump straight to that screen!) */}
              <div className="grid grid-cols-2 gap-2.5">
                {cards.map((card) => {
                  const Icon = card.icon;
                  const done = card.pct >= 100;
                  return (
                    <motion.button
                      key={card.id}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={card.onClick}
                      className={`zahed-motion-surface text-start rounded-2xl border p-3 flex flex-col gap-2 cursor-pointer transition-colors ${
                        done
                          ? isDark
                            ? 'bg-[#0F3F30] border-emerald-400/55'
                            : 'bg-[#ECF9F1] border-emerald-600/45'
                          : isDark
                          ? 'bg-[#0B2F25]/90 border-[#C8A24A]/30 hover:border-[#D4AF37]/70'
                          : 'bg-[#FFFDF8] border-[#C8A24A]/38 hover:border-[#C8A24A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                            done
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : isDark
                              ? 'bg-[#144737] text-[#E9CA7C]'
                              : 'bg-[#F2E9D2] text-[#0F3D2E]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        {done && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                      </div>

                      <div>
                        <div className="text-xs font-extrabold leading-tight">{card.title}</div>
                        <div className="font-editorial text-lg font-extrabold tabular-nums mt-0.5 text-[#D4AF37]">
                          {card.value}
                        </div>
                        <div className="text-[10.5px] opacity-75 font-semibold break-words leading-snug mt-0.5">
                          {card.sub}
                        </div>
                      </div>

                      <div
                        className={`w-full h-1.5 rounded-full overflow-hidden mt-auto ${
                          isDark ? 'bg-[#061B15]' : 'bg-[#E7DCC1]'
                        }`}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.max(card.pct > 0 ? 8 : 0, card.pct)}%`,
                            background: done
                              ? 'linear-gradient(90deg, #059669, #34d399)'
                              : 'linear-gradient(90deg, #B88B32, #E9C770)',
                          }}
                        />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      <IslamicShareCardModal
        open={shareCardOpen}
        onClose={() => setShareCardOpen(false)}
        payload={{
          badge: isAr
            ? `إنجازي اليومي • ${toLocalizedDigits(stats.overallPct, true)}٪`
            : `Daily Worship • ${stats.overallPct}%`,
          mainText: isAr
            ? `${motivation}\n\nالصلوات: ${toLocalizedDigits(stats.prayersCompleted, true)}/${toLocalizedDigits(stats.prayersGoal, true)}  •  ورد القرآن: ${toLocalizedDigits(stats.quranPagesToday, true)} صفحة\nالأذكار: ${toLocalizedDigits(stats.adhkarDoneCount, true)}  •  التسبيح: ${toLocalizedDigits(stats.tasbihTodayTotal, true)}`
            : `${motivation}\n\nPrayers: ${stats.prayersCompleted}/${stats.prayersGoal} • Quran: ${stats.quranPagesToday} pages\nAdhkar: ${stats.adhkarDoneCount} • Tasbih: ${stats.tasbihTodayTotal}`,
          sourceText:
            weeklyData.streakCount > 0
              ? isAr
                ? `سلسلة الثبات الأسبوعي: ${toLocalizedDigits(weeklyData.streakCount, true)} ${
                    weeklyData.streakCount === 1 ? 'يوم مبارك' : 'أيام متتالية'
                  }`
                : `Consistency Streak: ${weeklyData.streakCount} days`
              : isAr
              ? 'اللهم أعنّي على ذكرك وشكرك وحسن عبادتك'
              : 'O Allah, help me remember You, thank You, and worship You well',
        }}
      />
    </AnimatePresence>
  );
};
