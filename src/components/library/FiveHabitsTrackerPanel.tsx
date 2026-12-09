import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Flame,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NEW_FEATURES_LOCALES } from '../../i18n/newFeaturesLocales';

export const FIVE_HABITS_STORAGE_KEY = 'zahed_five_habits_v1';

/**
 * Stored map: { "YYYY-MM-DD": [0, 1, 2, 3, 4] } where each number is a completed habit index (0..4)
 */
type FiveHabitsHistory = Record<string, number[]>;

function formatDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function loadFiveHabits(): FiveHabitsHistory {
  try {
    const raw = localStorage.getItem(FIVE_HABITS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as FiveHabitsHistory;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

function saveFiveHabits(data: FiveHabitsHistory): void {
  try {
    localStorage.setItem(FIVE_HABITS_STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('zahed:five-habits-changed'));
  } catch {
    // ignore quota errors
  }
}

export const FiveHabitsTrackerPanel: React.FC = () => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;

  const [history, setHistory] = useState<FiveHabitsHistory>(() => loadFiveHabits());
  const todayKey = useMemo(() => formatDateKey(new Date()), []);

  useEffect(() => {
    const onRefresh = () => setHistory(loadFiveHabits());
    window.addEventListener('zahed:backup-restored', onRefresh);
    window.addEventListener('storage', onRefresh);
    return () => {
      window.removeEventListener('zahed:backup-restored', onRefresh);
      window.removeEventListener('storage', onRefresh);
    };
  }, []);

  const todayDone = history[todayKey] || [];

  const toggleHabit = (idx: number) => {
    setHistory((prev) => {
      const current = prev[todayKey] || [];
      const nextDay = current.includes(idx)
        ? current.filter((x) => x !== idx)
        : [...current, idx].sort((a, b) => a - b);
      const next: FiveHabitsHistory = { ...prev, [todayKey]: nextDay };
      saveFiveHabits(next);
      return next;
    });
  };

  // Build calm 30-day calendar strip (oldest -> today)
  const last30Days = useMemo(() => {
    const list: Array<{ key: string; dayNum: number; count: number; isToday: boolean }> = [];
    const base = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(base);
      d.setDate(base.getDate() - i);
      const key = formatDateKey(d);
      const count = (history[key] || []).length;
      list.push({ key, dayNum: d.getDate(), count, isToday: i === 0 });
    }
    return list;
  }, [history]);

  // Compute current active streak (consecutive days with >= 3 habits completed)
  const streakDays = useMemo(() => {
    let streak = 0;
    const base = new Date();
    for (let i = 0; i < 90; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() - i);
      const count = (history[formatDateKey(d)] || []).length;
      if (count >= 3) {
        streak++;
      } else if (i === 0) {
        // Don't break streak early today if user hasn't checked off today yet
        continue;
      } else {
        break;
      }
    }
    return streak;
  }, [history]);

  const monthCompletionPct = useMemo(() => {
    const totalPossible = 30 * 5;
    const completed = last30Days.reduce((sum, d) => sum + d.count, 0);
    return Math.round((completed / totalPossible) * 100);
  }, [last30Days]);

  return (
    <section
      id="five-habits-tracker"
      className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-sm"
    >
      {/* Clean Header */}
      <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-4 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--zahed-gold)]">
            <Sun className="w-3.5 h-3.5 shrink-0" />
            <span>{isAr ? 'أحبُّ الأعمال إلى الله أدومُها وإن قلّ' : 'Consistent Daily Devotion'}</span>
          </div>
          <h2 className="font-editorial text-lg sm:text-xl font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
            <span>{nf.habitsTitle}</span>
          </h2>
          <p className="text-xs text-[var(--zahed-ivory)]/80">{nf.habitsSubtitle}</p>
        </div>

        {/* 3 Compact Metrics */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-center">
            <div className="text-[10px] text-[var(--zahed-ivory)]/75">{nf.habitsTodayLabel}</div>
            <div className="text-sm font-bold text-[var(--zahed-gold)] tabular-nums">
              {todayDone.length}/5
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-center">
            <div className="text-[10px] text-[var(--zahed-ivory)]/75 inline-flex items-center gap-1">
              <Flame className="w-3 h-3 text-[var(--zahed-gold)]" />
              <span>{nf.habitsStreakLabel}</span>
            </div>
            <div className="text-sm font-bold text-white tabular-nums">{streakDays}</div>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-center">
            <div className="text-[10px] text-[var(--zahed-ivory)]/75">{nf.habitsMonthLabel}</div>
            <div className="text-sm font-bold text-white tabular-nums">{monthCompletionPct}%</div>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Today's 5 Interactive Worship Habit Toggles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {nf.habitsItems.map((label, idx) => {
            const done = todayDone.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleHabit(idx)}
                aria-pressed={done}
                className={`min-h-[60px] p-3.5 rounded-xl border text-start flex items-center justify-between gap-2.5 transition-all cursor-pointer ${
                  done
                    ? 'border-emerald-500/60 bg-emerald-500/12 text-emerald-900 dark:text-emerald-200 shadow-xs'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--accent-gold-line)] text-[var(--text-primary)]'
                }`}
              >
                <span className="text-xs sm:text-sm font-bold leading-snug">{label}</span>
                <span
                  className={`w-6 h-6 rounded-lg border inline-flex items-center justify-center shrink-0 transition-colors ${
                    done
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Calm 30-Day Habit Consistency Grid */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 p-3.5 sm:p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4 text-[var(--accent-secondary)]" />
              <span>{nf.habitsMonthLabel}</span>
            </span>
            <div className="flex items-center gap-1.5 text-[10px]">
              <span className="w-3 h-3 rounded-xs bg-[var(--border-hairline)] inline-block" />
              <span>0</span>
              <span className="w-3 h-3 rounded-xs bg-[var(--zahed-gold)]/45 inline-block ms-1" />
              <span>1–3</span>
              <span className="w-3 h-3 rounded-xs bg-emerald-600 inline-block ms-1" />
              <span>4–5</span>
            </div>
          </div>

          <div className="grid grid-cols-10 sm:grid-cols-15 gap-1.5">
            {last30Days.map((day) => {
              const tone =
                day.count >= 4
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : day.count >= 1
                    ? 'bg-[var(--zahed-gold)]/45 text-[var(--text-primary)] border-[var(--zahed-gold)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-hairline)]';
              return (
                <div
                  key={day.key}
                  title={`${day.key}: ${day.count}/5`}
                  className={`h-7 rounded-md border text-[10px] font-bold flex items-center justify-center tabular-nums ${tone} ${
                    day.isToday ? 'ring-2 ring-[var(--zahed-gold)] ring-offset-1 ring-offset-[var(--bg-canvas)]' : ''
                  }`}
                >
                  {day.dayNum}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
