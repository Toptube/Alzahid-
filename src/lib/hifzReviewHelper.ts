export const HIFZ_PROGRESS_STORAGE_KEY = 'zahed_hifz_progress_v1';

export const SPACED_INTERVAL_DAYS = [1, 3, 7, 14, 30] as const;

export interface HifzSpacedRecord {
  surah: number;
  ayah: number;
  stage: number; // 0 -> +1d, 1 -> +3d, 2 -> +7d, 3 -> +14d, 4+ -> +30d
  lastReviewedAt: string; // YYYY-MM-DD
  nextReviewAt: string; // YYYY-MM-DD
}

export interface HifzProgressState {
  reviewedKeys: string[]; // "surah:ayah"
  reviewedByDay: Record<string, number>; // YYYY-MM-DD -> count
  reviewRecords?: Record<string, HifzSpacedRecord>;
  remindersEnabled?: boolean;
}

export function formatHifzDayKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addHifzDaysToDayKey(base: Date, days: number): string {
  const copy = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
  return formatHifzDayKey(copy);
}

export function loadHifzProgress(): HifzProgressState {
  try {
    const raw = localStorage.getItem(HIFZ_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return { reviewedKeys: [], reviewedByDay: {}, reviewRecords: {}, remindersEnabled: true };
    }
    const parsed = JSON.parse(raw) as Partial<HifzProgressState>;
    const reviewedKeys = Array.isArray(parsed.reviewedKeys)
      ? parsed.reviewedKeys.filter((x): x is string => typeof x === 'string')
      : [];
    const reviewRecords: Record<string, HifzSpacedRecord> =
      parsed.reviewRecords && typeof parsed.reviewRecords === 'object'
        ? (parsed.reviewRecords as Record<string, HifzSpacedRecord>)
        : {};
    return {
      reviewedKeys,
      reviewedByDay:
        parsed.reviewedByDay && typeof parsed.reviewedByDay === 'object'
          ? (parsed.reviewedByDay as Record<string, number>)
          : {},
      reviewRecords,
      remindersEnabled: parsed.remindersEnabled !== false,
    };
  } catch {
    return { reviewedKeys: [], reviewedByDay: {}, reviewRecords: {}, remindersEnabled: true };
  }
}

export function persistHifzProgress(next: HifzProgressState): void {
  try {
    localStorage.setItem(HIFZ_PROGRESS_STORAGE_KEY, JSON.stringify(next));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:hifz-changed', { detail: next }));
    }
  } catch {
    // ignore
  }
}

export function toggleHifzRemindersEnabled(enabled: boolean): HifzProgressState {
  const prev = loadHifzProgress();
  const next: HifzProgressState = { ...prev, remindersEnabled: enabled };
  persistHifzProgress(next);
  return next;
}

export function getDueHifzReviews(
  state?: HifzProgressState,
  now: Date = new Date()
): HifzSpacedRecord[] {
  const current = state || loadHifzProgress();
  const todayKey = formatHifzDayKey(now);
  const records = current.reviewRecords || {};
  return Object.values(records)
    .filter((rec) => rec && rec.nextReviewAt <= todayKey)
    .sort((a, b) => a.nextReviewAt.localeCompare(b.nextReviewAt));
}
