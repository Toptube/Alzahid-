import { useCallback, useEffect, useState } from 'react';
import { isNativeAndroidApk } from '../../lib/nativeAndroidAdhanBridge';

type Health = {
  notifications: boolean;
  exactAlarms: boolean;
  batteryOptimizationIgnored: boolean;
  backgroundRestricted: boolean;
  minutesSinceServiceAlive?: number;
};

const LABELS: Record<string, string> = {
  notifications: 'الإشعارات مقفولة من النظام — التنبيهات مش هتوصل',
  alarms: 'التنبيهات الدقيقة مقفولة — الأذان ممكن يتأخر',
  battery: 'النظام بيوقف التطبيق لتوفير البطارية',
  background: 'التطبيق مقيّد في الخلفية',
  autostart: 'التطبيق بيتوقف لوحده — محتاج إذن التشغيل التلقائي',
};

export function NativeHealthBar({ isAr = true }: { isAr?: boolean }) {
  const [health, setHealth] = useState<Health | null>(null);
  const [busy, setBusy] = useState(false);
  const [hidden, setHidden] = useState(false);

  const load = useCallback(async () => {
    if (!isNativeAndroidApk()) return;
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
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [load]);

  const target = !health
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

  if (!health || !target || hidden) return null;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 10px',
        background: '#7a1f1f',
        color: '#fff',
        fontSize: 13,
        lineHeight: 1.4,
      }}
    >
      <span style={{ flex: 1 }}>{LABELS[target]}</span>
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          try {
            const bridge = await import('../../lib/nativeAndroidAdhanBridge');
            await bridge.openNativeHealthFix(target);
            setHidden(true);
            window.setTimeout(() => {
              setHidden(false);
              void load();
            }, 5000);
          } finally {
            setBusy(false);
          }
        }}
        style={{
          border: '1px solid #fff',
          borderRadius: 8,
          padding: '4px 12px',
          background: 'transparent',
          color: '#fff',
          fontWeight: 700,
        }}
      >
        {busy ? '...' : 'ظبّطها'}
      </button>
      <button
        type="button"
        aria-label="إغلاق"
        onClick={() => setHidden(true)}
        style={{ background: 'transparent', border: 0, color: '#fff', fontSize: 16 }}
      >
        ✕
      </button>
    </div>
  );
}
