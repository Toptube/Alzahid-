/**
 * Al-Zahid Weekly Achievement Statistics & Harvest Ledger (100% Offline)
 * ----------------------------------------------------------------------
 * Maintains a lean rolling 30-day ledger of daily worship activity and
 * computes a 7-day Weekly Harvest summary (Tasbih, Adhkar, Tasks, Hifz, Fasting).
 */

import { getTodayKey, loadDailyTasksState } from './dailyTasksService';
import { isFastingTodayLogged, loadFastingTrackerState } from './fastingTrackerService';
import { loadHifzProgress } from '../components/quran/QuranMemorizationTrainer';
import type { AppLocale } from '../i18n/languages';

export const WEEKLY_ACTIVITY_STORAGE_KEY = 'zahed_weekly_activity_v1';

export interface DailyActivityRecord {
  tasbih: number;
  adhkar: number;
  tasks: number;
  hifz: number;
  fasted: boolean;
}

export interface WeeklyDayPoint {
  dateKey: string;
  weekdayLabel: string;
  isToday: boolean;
  record: DailyActivityRecord;
  score: number; // 0..100 normalized height for bar visualization
}

export interface WeeklyHarvestSummary {
  days: WeeklyDayPoint[];
  totals: {
    tasbih: number;
    adhkar: number;
    tasks: number;
    hifz: number;
    fastingDays: number;
    activeDays: number;
  };
}

function readLedger(): Record<string, DailyActivityRecord> {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(WEEKLY_ACTIVITY_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, DailyActivityRecord>;
  } catch {
    return {};
  }
}

function saveLedger(map: Record<string, DailyActivityRecord>): void {
  if (typeof localStorage === 'undefined') return;
  try {
    // Keep only last 30 days
    const keys = Object.keys(map).sort().slice(-30);
    const trimmed: Record<string, DailyActivityRecord> = {};
    for (const k of keys) trimmed[k] = map[k];
    localStorage.setItem(WEEKLY_ACTIVITY_STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore
  }
}

function readTodayLiveRecord(): DailyActivityRecord {
  const today = getTodayKey();
  let tasbih = 0;
  let adhkar = 0;

  try {
    const rawT = localStorage.getItem('zahed_tasbih_daily_v2');
    if (rawT) {
      const parsed = JSON.parse(rawT) as { day?: string; todayTotal?: number };
      if (parsed.day === today) tasbih = Number(parsed.todayTotal || 0);
    }
  } catch {
    // ignore
  }

  try {
    const rawA = localStorage.getItem('zahed_adhkar_daily_v2');
    if (rawA) {
      const parsed = JSON.parse(rawA) as { day?: string; counts?: Record<string, number> };
      if (parsed.day === today && parsed.counts && typeof parsed.counts === 'object') {
        adhkar = Object.values(parsed.counts).filter((n) => Number(n) > 0).length;
      }
    }
  } catch {
    // ignore
  }

  const tasksState = loadDailyTasksState();
  const tasks = tasksState.tasks.filter((t) => t.done).length;
  const hifzState = loadHifzProgress();
  const hifz = Number(hifzState.reviewedByDay[today] || 0);
  const fastingState = loadFastingTrackerState();
  const fasted = isFastingTodayLogged(fastingState);

  return { tasbih, adhkar, tasks, hifz, fasted };
}

export function syncTodayIntoWeeklyLedger(): Record<string, DailyActivityRecord> {
  const ledger = readLedger();
  const today = getTodayKey();
  const live = readTodayLiveRecord();
  const prev = ledger[today];

  ledger[today] = {
    tasbih: Math.max(live.tasbih, prev?.tasbih || 0),
    adhkar: Math.max(live.adhkar, prev?.adhkar || 0),
    tasks: Math.max(live.tasks, prev?.tasks || 0),
    hifz: Math.max(live.hifz, prev?.hifz || 0),
    fasted: live.fasted,
  };

  // Also backfill any fasting dates logged directly in fasting tracker within last 7 days
  const fastingState = loadFastingTrackerState();
  for (const d of fastingState.sunnahLoggedDates) {
    if (!ledger[d]) {
      ledger[d] = { tasbih: 0, adhkar: 0, tasks: 0, hifz: 0, fasted: true };
    } else {
      ledger[d].fasted = true;
    }
  }

  saveLedger(ledger);
  return ledger;
}

function formatDateKeyLocal(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getShortWeekday(d: Date, locale: AppLocale): string {
  const localeMap: Record<AppLocale, string> = {
    ar: 'ar-EG',
    en: 'en-US',
    es: 'es-ES',
    fr: 'fr-FR',
    nl: 'nl-NL',
    de: 'de-DE',
    tr: 'tr-TR',
    id: 'id-ID',
    it: 'it-IT',
  };
  try {
    return new Intl.DateTimeFormat(localeMap[locale] || 'ar-EG', { weekday: 'short' }).format(d);
  } catch {
    return d.toDateString().slice(0, 3);
  }
}

function computeRawPoints(r: DailyActivityRecord): number {
  return (
    Math.min(35, Math.round(r.tasbih / 3)) +
    r.adhkar * 6 +
    r.tasks * 10 +
    r.hifz * 8 +
    (r.fasted ? 30 : 0)
  );
}

export function getWeeklyHarvestSummary(locale: AppLocale): WeeklyHarvestSummary {
  const ledger = syncTodayIntoWeeklyLedger();
  const todayDate = new Date();
  const todayKey = getTodayKey();

  const rawDays: Array<{
    dateKey: string;
    weekdayLabel: string;
    isToday: boolean;
    record: DailyActivityRecord;
    rawPoints: number;
  }> = [];

  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(todayDate);
    d.setDate(todayDate.getDate() - offset);
    const key = formatDateKeyLocal(d);
    const record: DailyActivityRecord = ledger[key] || {
      tasbih: 0,
      adhkar: 0,
      tasks: 0,
      hifz: 0,
      fasted: false,
    };
    rawDays.push({
      dateKey: key,
      weekdayLabel: getShortWeekday(d, locale),
      isToday: key === todayKey,
      record,
      rawPoints: computeRawPoints(record),
    });
  }

  const maxPoints = Math.max(40, ...rawDays.map((x) => x.rawPoints));

  const days: WeeklyDayPoint[] = rawDays.map((item) => ({
    dateKey: item.dateKey,
    weekdayLabel: item.weekdayLabel,
    isToday: item.isToday,
    record: item.record,
    score: item.rawPoints === 0 ? 6 : Math.max(16, Math.round((item.rawPoints / maxPoints) * 100)),
  }));

  const totals = days.reduce(
    (acc, d) => {
      acc.tasbih += d.record.tasbih;
      acc.adhkar += d.record.adhkar;
      acc.tasks += d.record.tasks;
      acc.hifz += d.record.hifz;
      if (d.record.fasted) acc.fastingDays += 1;
      if (
        d.record.tasbih > 0 ||
        d.record.adhkar > 0 ||
        d.record.tasks > 0 ||
        d.record.hifz > 0 ||
        d.record.fasted
      ) {
        acc.activeDays += 1;
      }
      return acc;
    },
    { tasbih: 0, adhkar: 0, tasks: 0, hifz: 0, fastingDays: 0, activeDays: 0 }
  );

  return { days, totals };
}
