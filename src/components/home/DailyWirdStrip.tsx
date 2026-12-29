import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Clock,
  Loader2,
  MoonStar,
  Share2,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getHadithOfTheDay } from '../../data/hadithCuratedData';
import { formatDigits } from '../../lib/arabicDigits';
import { renderDailyGreetingCardPng } from '../../lib/dailyCardExporter';
import { getTodayKey } from '../../lib/dailyTasksService';
import { getHijriDateInfo } from '../../lib/hijriCalendarService';
import { DhikrChallengesCard } from '../worship/DhikrChallengesCard';

const STORAGE_KEY = 'zahed_daily_wird_check_v1';

type WirdItemId =
  | 'fajr'
  | 'dhuhr'
  | 'asr'
  | 'maghrib'
  | 'isha'
  | 'morning_adhkar'
  | 'evening_adhkar'
  | 'quran_wird';

interface StoredWirdState {
  day: string;
  done: Record<string, boolean>;
}

const WIRD_ITEMS: Array<{
  id: WirdItemId;
  ar: string;
  en: string;
  kind: 'prayer' | 'dhikr' | 'quran';
}> = [
  { id: 'fajr', ar: 'الفجر', en: 'Fajr', kind: 'prayer' },
  { id: 'dhuhr', ar: 'الظهر', en: 'Dhuhr', kind: 'prayer' },
  { id: 'asr', ar: 'العصر', en: 'Asr', kind: 'prayer' },
  { id: 'maghrib', ar: 'المغرب', en: 'Maghrib', kind: 'prayer' },
  { id: 'isha', ar: 'العشاء', en: 'Isha', kind: 'prayer' },
  { id: 'morning_adhkar', ar: 'أذكار الصباح', en: 'Morning Adhkar', kind: 'dhikr' },
  { id: 'evening_adhkar', ar: 'أذكار المساء', en: 'Evening Adhkar', kind: 'dhikr' },
  { id: 'quran_wird', ar: 'ورد القرآن', en: 'Quran Wird', kind: 'quran' },
];

function loadTodayWird(): Record<string, boolean> {
  const today = getTodayKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredWirdState>;
      if (parsed.day === today && parsed.done && typeof parsed.done === 'object') {
        return parsed.done;
      }
    }
  } catch {
    // ignore
  }
  return {};
}

function saveTodayWird(done: Record<string, boolean>): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ day: getTodayKey(), done } satisfies StoredWirdState)
    );
  } catch {
    // ignore
  }
}

export const DailyWirdStrip: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() => loadTodayWird());
  const [sharingCard, setSharingCard] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const completedCount = useMemo(
    () => WIRD_ITEMS.filter((item) => Boolean(doneMap[item.id])).length,
    [doneMap]
  );
  const totalCount = WIRD_ITEMS.length;
  const pct = Math.round((completedCount / totalCount) * 100);

  const toggleItem = (id: WirdItemId) => {
    setDoneMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      saveTodayWird(next);
      return next;
    });
  };

  const handleShareTodayCard = async () => {
    if (sharingCard) return;
    setSharingCard(true);
    setShareNote(null);
    try {
      const now = new Date();
      const hijri = getHijriDateInfo(now);
      const hadith = getHadithOfTheDay(now);
      const blob = await renderDailyGreetingCardPng({
        isAr,
        dateRibbon: isAr ? hijri.formattedAr : hijri.formattedEn,
        kicker: isAr ? 'بطاقة الزاهد اليومية — حديث شريف' : 'Al-Zahid Daily Card — Hadith',
        headline: isAr ? hadith.titleAr : hadith.titleEn,
        mainText: isAr ? hadith.textAr : hadith.textEn,
        subText: isAr ? hadith.lessonsAr[0] || '' : hadith.lessonsEn[0] || '',
        source: isAr
          ? `${hadith.narratorAr} · ${hadith.sourceAr}`
          : `${hadith.narratorEn} · ${hadith.sourceEn}`,
      });
      if (!blob) return;

      const fileName = 'al-zahid-daily-card.png';
      const file = new File([blob], fileName, { type: 'image/png' });
      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };

      if (nav.share && (!nav.canShare || nav.canShare({ files: [file] }))) {
        await nav.share({
          title: isAr ? 'بطاقة الزاهد اليومية' : 'Al-Zahid Daily Card',
          text: isAr ? 'من موسوعة الزاهد الإسلامية الشاملة' : 'From Al-Zahid Islamic Encyclopedia',
          files: [file],
        });
        setShareNote(isAr ? 'تمت المشاركة بنجاح ✓' : 'Shared ✓');
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
        setShareNote(isAr ? 'تم حفظ بطاقة اليوم كصورة ✓' : 'Daily card saved ✓');
      }
    } catch {
      // User cancelled share sheet or unsupported
    } finally {
      setSharingCard(false);
    }
  };

  return (
    <section
      aria-label={isAr ? 'متابع وردك اليومي السريع' : 'Daily Worship Checklist'}
      className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3.5 shadow-xs"
    >
      {/* Top Row: Title + Progress + Quick 1-Tap Daily Card Share */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] leading-tight">
                {isAr ? 'متابع وردك اليومي' : 'Your Daily Wird Tracker'}
              </h2>
              <span className="text-xs font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {isAr
                  ? `${formatDigits(completedCount, true)} / ${formatDigits(totalCount, true)} (${formatDigits(pct, true)}٪)`
                  : `${completedCount} / ${totalCount} (${pct}%)`}
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              {completedCount === totalCount
                ? isAr
                  ? 'ما شاء الله! أتممت وردك اليومي كاملاً — بارك الله في يومك وثبّتك.'
                  : 'MashaAllah! You completed your full daily wird today.'
                : isAr
                  ? 'علّم على ما أنجزته اليوم بضغطة واحدة (يتجدد تلقائياً كل يوم).'
                  : 'Tap each item as you complete it today (auto-resets daily).'}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={sharingCard}
          onClick={handleShareTodayCard}
          className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors disabled:opacity-60"
        >
          {sharingCard ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--accent-secondary)]" />
          ) : (
            <Share2 className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
          )}
          <span>
            {shareNote || (isAr ? 'مشاركة بطاقة اليوم كصورة' : 'Share Daily Card')}
          </span>
        </button>
      </div>

      {/* Slim Emerald-Gold Progress Bar */}
      <div className="w-full h-2 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-l from-[var(--zahed-gold)] to-[var(--zahed-petrol)] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Continuous Dhikr Challenges (Million Salawat ﷺ, Million Istighfar & Custom Dhikr Challenges) */}
      <DhikrChallengesCard
        isAr={isAr}
        onStartCounting={() =>
          navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' })
        }
      />

      {/* 8 Compact 1-Tap Daily Checklist Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {WIRD_ITEMS.map((item) => {
          const checked = Boolean(doneMap[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              role="checkbox"
              aria-checked={checked}
              onClick={() => toggleItem(item.id)}
              className={`min-h-[40px] px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
                checked
                  ? 'border-emerald-600 bg-emerald-700 text-white dark:border-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]/70'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0 ${
                  checked
                    ? 'bg-white/25 text-current'
                    : 'border border-[var(--border-strong)] text-transparent'
                }`}
              >
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span className="leading-snug break-words text-center">{isAr ? item.ar : item.en}</span>
            </button>
          );
        })}
      </div>

      {/* 4 Compact Daily Shortcuts for Immediate Mobile Access */}
      <div className="pt-1 border-t border-[var(--border-hairline)] grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-bold">
        <button
          type="button"
          onClick={() => navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' })}
          className="min-h-[34px] px-2.5 rounded-lg bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-[var(--zahed-gold)] shrink-0" />
          <span>{isAr ? 'فتح المصحف' : 'Open Mushaf'}</span>
        </button>
        <button
          type="button"
          onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' })}
          className="min-h-[34px] px-2.5 rounded-lg bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-[var(--zahed-gold)] shrink-0" />
          <span>{isAr ? 'مواقيت الصلاة' : 'Prayer Times'}</span>
        </button>
        <button
          type="button"
          onClick={() =>
            navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' })
          }
          className="min-h-[34px] px-2.5 rounded-lg bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <Sun className="w-3.5 h-3.5 text-teal-600 dark:text-[var(--zahed-gold)] shrink-0" />
          <span>{isAr ? 'أذكار الصباح والمساء' : 'Daily Adhkar'}</span>
        </button>
        <button
          type="button"
          onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' })}
          className="min-h-[34px] px-2.5 rounded-lg bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <MoonStar className="w-3.5 h-3.5 text-indigo-600 dark:text-[var(--zahed-gold)] shrink-0" />
          <span>{isAr ? 'السبحة الإلكترونية' : 'Tasbih Counter'}</span>
        </button>
      </div>
    </section>
  );
};
