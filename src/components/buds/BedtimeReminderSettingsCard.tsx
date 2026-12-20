import React, { useEffect, useState } from 'react';
import { Bell, CheckCircle2, MoonStar } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  BEDTIME_REMINDER_UPDATED_EVENT,
  formatBedtimeTime,
  loadBedtimeReminderSettings,
  saveBedtimeReminderSettings,
  type BedtimeReminderSettings,
} from '../../lib/budsBedtimeReminderService';

export const BedtimeReminderSettingsCard: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [settings, setSettings] = useState<BedtimeReminderSettings>(() =>
    loadBedtimeReminderSettings()
  );
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const sync = () => setSettings(loadBedtimeReminderSettings());
    window.addEventListener(BEDTIME_REMINDER_UPDATED_EVENT, sync);
    return () => window.removeEventListener(BEDTIME_REMINDER_UPDATED_EVENT, sync);
  }, []);

  const updateSettings = (patch: Partial<BedtimeReminderSettings>) => {
    const next: BedtimeReminderSettings = {
      ...settings,
      ...patch,
      dismissedDateKey: undefined,
    };
    setSettings(next);
    saveBedtimeReminderSettings(next);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleToggle = async () => {
    const enabling = !settings.enabled;
    updateSettings({ enabled: enabling });
    if (
      enabling &&
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'default'
    ) {
      try {
        await Notification.requestPermission();
      } catch {
        // graceful fallback to in-app peaceful banner
      }
    }
  };

  const timeValue = `${String(settings.hour).padStart(2, '0')}:${String(settings.minute).padStart(2, '0')}`;

  return (
    <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-10 h-10 rounded-xl bg-[#2D5A27]/12 dark:bg-[#C9A24B]/18 text-[#2D5A27] dark:text-[#F0CB75] flex items-center justify-center shrink-0">
            <MoonStar className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <h4 className="font-editorial text-sm sm:text-base font-extrabold text-[var(--text-primary)]">
              {isAr ? 'تنبيه لطيف لميعاد حدوتة قبل النوم' : 'Gentle Bedtime Story Reminder'}
            </h4>
            <p className="text-xs text-[var(--text-secondary)]">
              {isAr
                ? 'حدّد وقت النوم ليظهر تنبيه هادئ يفتح آخر حدوتة بالوضع الليلي الدافئ'
                : 'Choose an evening time for a gentle reminder that opens your latest story in warm night mode'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handleToggle()}
          aria-pressed={settings.enabled}
          className={`min-h-[38px] px-4 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors shrink-0 ${
            settings.enabled
              ? 'bg-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
              : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
          }`}
        >
          <Bell className="w-3.5 h-3.5 shrink-0" />
          <span>
            {settings.enabled
              ? isAr
                ? 'التنبيه مفعّل'
                : 'Reminder On'
              : isAr
                ? 'تفعيل التنبيه'
                : 'Enable Reminder'}
          </span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[var(--border-hairline)]">
        <label className="inline-flex items-center gap-2.5 text-xs font-bold text-[var(--text-primary)]">
          <span>{isAr ? 'ميعاد الحدوتة اليومي:' : 'Daily story time:'}</span>
          <input
            type="time"
            value={timeValue}
            onChange={(e) => {
              const [hStr, mStr] = e.target.value.split(':');
              const h = Number(hStr);
              const m = Number(mStr);
              if (Number.isFinite(h) && Number.isFinite(m)) {
                updateSettings({ hour: h, minute: m, enabled: true });
              }
            }}
            className="min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[#C9A24B]"
          />
        </label>

        <div className="text-xs font-bold text-[var(--text-secondary)] inline-flex items-center gap-1.5">
          {savedNotice ? (
            <span className="text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              {isAr ? 'تم حفظ ميعاد الحدوتة!' : 'Bedtime saved!'}
            </span>
          ) : settings.enabled ? (
            <span>
              {isAr
                ? `موعدنا يومياً الساعة ${formatBedtimeTime(settings.hour, settings.minute, true)}`
                : `Scheduled daily at ${formatBedtimeTime(settings.hour, settings.minute, false)}`}
            </span>
          ) : (
            <span>{isAr ? 'اضغط «تفعيل التنبيه» لاختيار الوقت' : 'Tap Enable to set daily bedtime'}</span>
          )}
        </div>
      </div>
    </div>
  );
};
