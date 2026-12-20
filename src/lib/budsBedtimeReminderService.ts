/**
 * Gentle Bedtime Story Reminder Service (تنبيه حدوتة قبل النوم)
 * -------------------------------------------------------------
 * Parents configure a preferred evening bedtime hour/minute (default 20:00).
 * When evening bedtime arrives, displays a peaceful in-app bedtime banner
 * (and optional browser Notification if permitted) that opens the last-read
 * story in warm bedtime lighting.
 */

export interface BedtimeReminderSettings {
  enabled: boolean;
  hour: number; // 0-23, default 20 (8:00 PM)
  minute: number; // 0-59, default 0
  dismissedDateKey?: string; // YYYY-MM-DD so dismissing today doesn't nag again tonight
}

const REMINDER_KEY = 'zahed_buds_bedtime_reminder_v1';
export const BEDTIME_REMINDER_UPDATED_EVENT = 'zahed:buds-bedtime-reminder-updated';

const DEFAULT_SETTINGS: BedtimeReminderSettings = {
  enabled: false,
  hour: 20,
  minute: 0,
};

export function loadBedtimeReminderSettings(): BedtimeReminderSettings {
  try {
    const raw = localStorage.getItem(REMINDER_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<BedtimeReminderSettings>;
    return {
      enabled: Boolean(parsed.enabled),
      hour:
        typeof parsed.hour === 'number' && parsed.hour >= 0 && parsed.hour <= 23
          ? parsed.hour
          : 20,
      minute:
        typeof parsed.minute === 'number' && parsed.minute >= 0 && parsed.minute <= 59
          ? parsed.minute
          : 0,
      dismissedDateKey:
        typeof parsed.dismissedDateKey === 'string' ? parsed.dismissedDateKey : undefined,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveBedtimeReminderSettings(next: BedtimeReminderSettings): void {
  try {
    localStorage.setItem(REMINDER_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(BEDTIME_REMINDER_UPDATED_EVENT));
  }
}

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function dismissBedtimeReminderForToday(): void {
  const current = loadBedtimeReminderSettings();
  saveBedtimeReminderSettings({ ...current, dismissedDateKey: getTodayDateKey() });
}

/** Returns true if bedtime reminder is enabled and current local time is within [-5m, +90m] of target time */
export function isBedtimeReminderDueNow(settings: BedtimeReminderSettings): boolean {
  if (!settings.enabled) return false;
  if (settings.dismissedDateKey === getTodayDateKey()) return false;
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const targetMins = settings.hour * 60 + settings.minute;
  const diff = nowMins - targetMins;
  return diff >= -5 && diff <= 90;
}

export function formatBedtimeTime(hour: number, minute: number, isAr: boolean): string {
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const mm = String(minute).padStart(2, '0');
  const suffix = isAr ? (hour >= 12 ? 'م' : 'ص') : hour >= 12 ? 'PM' : 'AM';
  const raw = `${h12}:${mm} ${suffix}`;
  if (!isAr) return raw;
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return raw.replace(/\d/g, (d) => arabicDigits[Number(d)] || d);
}
