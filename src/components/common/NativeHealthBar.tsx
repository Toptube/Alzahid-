import { useCallback, useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { isNativeAndroidApk } from '../../lib/nativeAndroidAdhanBridge';

type Health = {
  notifications: boolean;
  exactAlarms: boolean;
  batteryOptimizationIgnored: boolean;
  backgroundRestricted: boolean;
  minutesSinceServiceAlive?: number;
};

type HealthTarget = 'notifications' | 'alarms' | 'battery' | 'background' | 'autostart';

const DISMISS_STORAGE_KEY = 'zahed_health_bar_dismissed_at_v1';
const DISMISS_DURATION_MS = 24 * 60 * 60 * 1000;

const COPY_AR: Record<HealthTarget, { title: string; detail: string }> = {
  notifications: {
    title: 'تفعيل الإشعارات',
    detail: 'الإشعارات مقفولة من النظام — اسمح بها لتصلك تنبيهات الأذان والأذكار.',
  },
  alarms: {
    title: 'التنبيهات الدقيقة',
    detail: 'اسمح بالتنبيهات الدقيقة لضبط مواقيت الأذان في وقتها دون تأخير.',
  },
  battery: {
    title: 'استثناء توفير البطارية',
    detail: 'النظام يوقف التطبيق في الخلفية لتوفير البطارية — اسمح باستثنائه لثبات التنبيهات.',
  },
  background: {
    title: 'العمل في الخلفية',
    detail: 'التطبيق مقيّد في الخلفية — اسمح له بالعمل ليصل الأذان والفقاعة بانتظام.',
  },
  autostart: {
    title: 'التشغيل التلقائي',
    detail: 'اسمح بالتشغيل التلقائي حتى لا يتوقف التطبيق تلقائياً بعد قفل الشاشة.',
  },
};

const COPY_EN: Record<HealthTarget, { title: string; detail: string }> = {
  notifications: {
    title: 'Enable notifications',
    detail: 'System notifications are off — allow them to receive Adhan and Adhkar alerts.',
  },
  alarms: {
    title: 'Exact alarms',
    detail: 'Allow exact alarms so prayer times fire on schedule without delay.',
  },
  battery: {
    title: 'Battery exemption',
    detail: 'Battery optimization can pause the app in the background — allow exemption for reliable alerts.',
  },
  background: {
    title: 'Background activity',
    detail: 'Background activity is restricted — allow it so Adhan and the floating jewel stay active.',
  },
  autostart: {
    title: 'Auto-start permission',
    detail: 'Allow auto-start so the system does not stop worship alerts when the screen is off.',
  },
};

function isDismissedWithin24h(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(DISMISS_STORAGE_KEY);
    if (!raw) return false;
    const ts = Number(raw);
    if (!Number.isFinite(ts) || ts <= 0) return false;
    return Date.now() - ts < DISMISS_DURATION_MS;
  } catch {
    return false;
  }
}

export function NativeHealthBar({ isAr = true }: { isAr?: boolean }) {
  const [health, setHealth] = useState<Health | null>(null);
  const [busy, setBusy] = useState(false);
  const [dismissed, setDismissed] = useState<boolean>(() => isDismissedWithin24h());

  const load = useCallback(async () => {
    if (!isNativeAndroidApk()) return;
    if (isDismissedWithin24h()) {
      setDismissed(true);
      return;
    }
    setDismissed(false);
    try {
      const bridge = await import('../../lib/nativeAndroidAdhanBridge');
      setHealth((await bridge.getNativeHealthStatus()) as Health | null);
    } catch {
      setHealth(null);
    }
  }, []);

  useEffect(() => {
    void load();
    const onVisible = () => {
      if (document.visibilityState === 'visible') void load();
    };
    const onFocus = () => {
      void load();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onFocus);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onFocus);
    };
  }, [load]);

  const target: HealthTarget | null = !health
    ? null
    : !health.notifications
      ? 'notifications'
      : !health.exactAlarms
        ? 'alarms'
        : !health.batteryOptimizationIgnored
          ? 'battery'
          : health.backgroundRestricted
            ? 'background'
            : (health.minutesSinceServiceAlive ?? 0) > 45
              ? 'autostart'
              : null;

  if (!health || !target || dismissed) return null;

  const copy = (isAr ? COPY_AR : COPY_EN)[target];

  const handleAllow = async () => {
    setBusy(true);
    try {
      const bridge = await import('../../lib/nativeAndroidAdhanBridge');
      if (target === 'battery') {
        await bridge.requestBatteryExemption();
      } else {
        await bridge.openNativeHealthFix(target);
      }
      void load();
    } finally {
      setBusy(false);
    }
  };

  const handleLater = () => {
    try {
      window.localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()));
    } catch {
      // ignore storage errors
    }
    setDismissed(true);
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      role="region"
      aria-label={isAr ? 'تنبيه إعدادات التطبيق' : 'App permission reminder'}
      className="max-w-[1440px] w-full mx-auto px-3 sm:px-6 pt-2.5"
    >
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
        <div className="flex items-start gap-2.5 flex-1 min-w-0">
          <span className="mt-0.5 shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] border border-[var(--accent-gold-line)]">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug">
              {copy.title}
            </p>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-0.5">
              {copy.detail}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleAllow()}
            className="min-h-[36px] px-4 py-1.5 rounded-xl text-xs font-bold bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] border border-[var(--accent-gold-line)] hover:opacity-95 disabled:opacity-60 cursor-pointer"
          >
            {busy ? '...' : isAr ? 'اسمح' : 'Allow'}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={handleLater}
            className="min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {isAr ? 'بعدين' : 'Later'}
          </button>
        </div>
      </div>
    </div>
  );
}
