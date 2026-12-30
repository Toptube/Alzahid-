import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, Loader2, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getHadithOfTheDay } from '../../data/hadithCuratedData';
import { formatDigits } from '../../lib/arabicDigits';
import { renderDailyGreetingCardPng } from '../../lib/dailyCardExporter';
import { getTodayKey } from '../../lib/dailyTasksService';
import { getHijriDateInfo } from '../../lib/hijriCalendarService';
import { WorshipCardsGrid } from './WorshipCardsGrid';

const STORAGE_KEY = 'zahed_daily_wird_check_v1';

export type WirdItemId =
  | 'fajr'
  | 'dhuhr'
  | 'asr'
  | 'maghrib'
  | 'isha'
  | 'morning_adhkar'
  | 'evening_adhkar'
  | 'quran_wird';

export interface WirdItemOption {
  id: WirdItemId;
  ar: string;
  en: string;
  kind: 'prayer' | 'dhikr' | 'quran';
}

interface StoredWirdState {
  day: string;
  done: Record<string, boolean>;
}

const WIRD_ITEMS: Array<WirdItemOption> = [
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

  const [isOpen, setIsOpen] = useState(false);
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
      aria-label={isAr ? 'وردك اليومي' : 'Your Daily Wird'}
      className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-xs"
    >
      {/* Collapsed Single-Line Trigger: Title + 3/8 + Slim Progress Bar + Chevron */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="w-full px-4 py-3 flex items-center gap-3 text-start hover:bg-[var(--bg-canvas)]/55 transition-colors cursor-pointer"
      >
        <span className="w-7 h-7 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
          <Check className="w-3.5 h-3.5" />
        </span>

        <h2 className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)] whitespace-nowrap shrink-0">
          {isAr ? 'وردك اليومي' : 'Daily Wird'}
        </h2>

        <span className="text-xs font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums whitespace-nowrap shrink-0">
          {isAr
            ? `${formatDigits(completedCount, true)} / ${formatDigits(totalCount, true)}`
            : `${completedCount} / ${totalCount}`}
        </span>

        {/* Slim Progress Bar */}
        <div className="flex-1 min-w-[44px] h-1.5 rounded-full bg-[var(--bg-canvas)] border border-[var(--border-hairline)] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-l from-[var(--zahed-gold)] to-[var(--zahed-petrol)] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <ChevronDown
          className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Expandable 6-Card Worship Grid + 1-Tap Daily Card Share */}
      {isOpen && (
        <div className="px-4 pb-4 pt-3 border-t border-[var(--border-hairline)] space-y-3">
          <WorshipCardsGrid
            isAr={isAr}
            wirdItems={WIRD_ITEMS}
            doneMap={doneMap}
            completedCount={completedCount}
            totalCount={totalCount}
            toggleItem={toggleItem}
            navigate={navigate}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <p className="text-[11px] text-[var(--text-muted)]">
              {completedCount === totalCount
                ? isAr
                  ? 'ما شاء الله! أتممت وردك اليومي كاملاً — بارك الله في يومك وثبّتك.'
                  : 'MashaAllah! You completed your full daily wird today.'
                : isAr
                  ? 'علّم على ما أنجزته اليوم بضغطة واحدة (يتجدد تلقائياً كل يوم).'
                  : 'Tap each item as you complete it today (auto-resets daily).'}
            </p>

            <button
              type="button"
              disabled={sharingCard}
              onClick={handleShareTodayCard}
              className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors disabled:opacity-60"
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
        </div>
      )}
    </section>
  );
};
