import { showSystemNotification } from '../components/WorshipGlobalScheduler';

export type BrowserPushPermissionStatus = 'granted' | 'denied' | 'default' | 'unsupported';

export interface BrowserPushPreferences {
  enabled: boolean;
  supportAndAdminAlerts: boolean;
  worshipAndAdhanAlerts: boolean;
}

const PUSH_PREFS_KEY = 'zahed_browser_push_prefs_v1';

const DEFAULT_PREFS: BrowserPushPreferences = {
  enabled: true,
  supportAndAdminAlerts: true,
  worshipAndAdhanAlerts: true,
};

export function getBrowserPushPermissionStatus(): BrowserPushPermissionStatus {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export function loadBrowserPushPrefs(): BrowserPushPreferences {
  try {
    const raw = localStorage.getItem(PUSH_PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<BrowserPushPreferences>;
    return {
      enabled: parsed.enabled !== false,
      supportAndAdminAlerts: parsed.supportAndAdminAlerts !== false,
      worshipAndAdhanAlerts: parsed.worshipAndAdhanAlerts !== false,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function saveBrowserPushPrefs(next: BrowserPushPreferences): void {
  try {
    localStorage.setItem(PUSH_PREFS_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('zahed:browser-push-prefs-changed'));
  } catch {
    // ignore
  }
}

export async function requestBrowserPushPermission(isAr: boolean): Promise<{
  status: BrowserPushPermissionStatus;
  notified: boolean;
}> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return { status: 'unsupported', notified: false };
  }
  try {
    const res = await Notification.requestPermission();
    if (res === 'granted') {
      saveBrowserPushPrefs({
        enabled: true,
        supportAndAdminAlerts: true,
        worshipAndAdhanAlerts: true,
      });
      const notified = await showSystemNotification(
        isAr ? 'تم تفعيل إشعارات الزاهد بنجاح ✓' : 'Al-Zahid Notifications Enabled ✓',
        isAr
          ? 'ستصلك الآن تنبيهات مواقيت الصلاة، الورد اليومي، وردود الدعم والرسائل الجديدة.'
          : 'You will now receive Prayer Adhan alerts, daily reminders, and live support replies.',
        'zahed-push-welcome'
      );
      return { status: 'granted', notified };
    }
    return { status: res, notified: false };
  } catch {
    return { status: getBrowserPushPermissionStatus(), notified: false };
  }
}

export async function fireBrowserAlertIfEnabled(params: {
  kind: 'support_or_admin' | 'worship';
  title: string;
  body: string;
  tag: string;
}): Promise<boolean> {
  const status = getBrowserPushPermissionStatus();
  if (status !== 'granted') return false;
  const prefs = loadBrowserPushPrefs();
  if (!prefs.enabled) return false;
  if (params.kind === 'support_or_admin' && !prefs.supportAndAdminAlerts) return false;
  if (params.kind === 'worship' && !prefs.worshipAndAdhanAlerts) return false;
  return showSystemNotification(params.title, params.body, params.tag);
}
