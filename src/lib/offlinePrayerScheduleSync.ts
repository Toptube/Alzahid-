/**
 * 30-Day Offline Prayer Schedule Service Worker Sync, Real W3C Web Push Subscription,
 * and Native OS Calendar (.ics) 30-Day Prayer Alarm Export.
 */

import {
  calculatePrayerTimesOffline,
  resolveActivePrayerContext,
  type SavedPrayerLocation,
} from './prayerTimesService';
import type { PrayerAlertKey, WorshipPreferences } from './worshipAudioEngine';
import {
  isNativeAndroidApk,
  loadNativeAndroidBridge,
} from './nativeAndroidRuntime';

export interface ScheduledPrayerPushEvent {
  id: string;
  fireAtMs: number;
  prayerKey: PrayerAlertKey;
  title: string;
  body: string;
}

const PRAYER_SCHEDULE_CACHE = 'zahed-prayer-schedule-v1';
const PRAYER_SCHEDULE_KEY = '/__zahed_prayer_schedule_v1.json';
const PRAYER_SCHEDULE_META_KEY = 'zahed_prayer_schedule_meta_v1';
const PUSH_ENDPOINT_STORAGE_KEY = 'zahed_web_push_active_v1';

const PRAYER_LABELS: Record<PrayerAlertKey, { ar: string; en: string }> = {
  fajr: { ar: 'الفجر', en: 'Fajr' },
  dhuhr: { ar: 'الظهر', en: 'Dhuhr' },
  asr: { ar: 'العصر', en: 'Asr' },
  maghrib: { ar: 'المغرب', en: 'Maghrib' },
  isha: { ar: 'العشاء', en: 'Isha' },
};

function formatDateStamp(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

/**
 * Computes exact UTC timestamps for the next `days` (default 30) days of enabled prayers
 * using offline astronomical prayer calculation + device/city timezone offset.
 */
export function buildUpcomingPrayerEvents(
  loc: SavedPrayerLocation,
  prefs: WorshipPreferences,
  isAr: boolean,
  days = 30
): ScheduledPrayerPushEvent[] {
  const events: ScheduledPrayerPushEvent[] = [];
  const now = new Date();
  const nowMs = now.getTime();
  const keys: PrayerAlertKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

  for (let offsetDay = 0; offsetDay < days; offsetDay += 1) {
    const targetDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + offsetDay,
      12,
      0,
      0
    );
    const ctx = resolveActivePrayerContext(loc, targetDate);
    const sched = calculatePrayerTimesOffline(
      targetDate,
      ctx.lat,
      ctx.lng,
      ctx.tzOffset,
      ctx.method,
      ctx.asrSchool
    );
    const dayStamp = formatDateStamp(targetDate);

    // Midnight in the target timezone expressed as UTC ms
    const midnightUtcMs =
      Date.UTC(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate(), 0, 0, 0) -
      ctx.tzOffset * 3600 * 1000;

    for (const k of keys) {
      if (prefs.enabledPrayers[k] === false) continue;
      const totalMins = Math.round(sched[k] * 60);
      const fireAtMs = midnightUtcMs + totalMins * 60 * 1000;
      if (fireAtMs < nowMs - 2 * 60 * 1000) continue;

      const labelAr = PRAYER_LABELS[k].ar;
      const labelEn = PRAYER_LABELS[k].en;
      const title = isAr
        ? k === 'fajr'
          ? 'حان الآن أذان الفجر'
          : `حان الآن أذان صلاة ${labelAr}`
        : `Time for ${labelEn} Prayer`;
      const body = isAr
        ? k === 'fajr'
          ? `الصلاة خير من النوم — ${ctx.cityLabelAr} (اضغط لتشغيل الأذان)`
          : `حيّ على الصلاة، حيّ على الفلاح — ${ctx.cityLabelAr} (اضغط لتشغيل الأذان)`
        : `It is time for ${labelEn} in ${ctx.cityLabelEn} (Tap to play Adhan)`;

      events.push({
        id: `${dayStamp}_${k}`,
        fireAtMs,
        prayerKey: k,
        title,
        body,
      });
    }
  }

  return events;
}

/**
 * Syncs the full 30-day pre-calculated offline prayer schedule into Cache Storage
 * AND sends it to the active Service Worker so `periodicsync` and background wakes
 * know every upcoming prayer even completely offline!
 */
export async function sync30DayPrayerScheduleToSw(
  loc: SavedPrayerLocation,
  prefs: WorshipPreferences,
  isAr: boolean
): Promise<number> {
  if (typeof window === 'undefined') return 0;
  const events = buildUpcomingPrayerEvents(loc, prefs, isAr, 30);

  const nowMs = Date.now();
  const expiresAt = nowMs + 30 * 24 * 60 * 60 * 1000;
  const payload = {
    updatedAt: nowMs,
    expiresAt,
    adhanEnabled: prefs.adhanEnabled,
    events,
  };

  try {
    if ('caches' in window) {
      // Auto-clean any legacy prayer schedule caches so storage never accumulates
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((name) => name.startsWith('zahed-prayer-schedule-') && name !== PRAYER_SCHEDULE_CACHE)
          .map((name) => caches.delete(name))
      );

      const cache = await caches.open(PRAYER_SCHEDULE_CACHE);
      // Remove any old/stale keys inside the active cache before storing the fresh 30-day schedule
      const existingKeys = await cache.keys();
      await Promise.all(
        existingKeys
          .filter((req) => !req.url.endsWith(PRAYER_SCHEDULE_KEY))
          .map((req) => cache.delete(req))
      );

      await cache.put(
        PRAYER_SCHEDULE_KEY,
        new Response(JSON.stringify(payload), {
          headers: { 'content-type': 'application/json; charset=utf-8' },
        })
      );
    }
  } catch {
    // ignore cache errors in private mode
  }

  try {
    localStorage.setItem(
      PRAYER_SCHEDULE_META_KEY,
      JSON.stringify({ updatedAt: nowMs, expiresAt, count: events.length })
    );
  } catch {
    // ignore storage quota errors
  }

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      reg.active?.postMessage({
        type: 'SYNC_PRAYER_SCHEDULE',
        payload,
      });
    }
  } catch {
    // ignore
  }

  // When running inside the Native Android APK, schedule ALL exact OS-level offline alerts
  // (5 Adhan prayers + Iqamah + Morning/Evening/Post-Prayer Adhkar + Ramadan/Fasting alerts)
  if (isNativeAndroidApk()) {
    const bridge = await loadNativeAndroidBridge();
    if (bridge) {
      await bridge.syncAllNativeAndroidWorshipAlerts(loc, prefs, isAr);
    }
  }

  return events.length;
}

/**
 * Automatically rolls over & self-cleans the 30-day offline prayer schedule:
 * - Removes expired/old month cache entries automatically so files never pile up
 * - Regenerates a fresh 30-day schedule whenever < 3 days remain or `force` is true (e.g. on minimize)
 * - Silently updates the active Web Push schedule if notifications are granted
 */
export async function autoMaintainMonthlyPrayerSchedule(
  loc: SavedPrayerLocation,
  prefs: WorshipPreferences,
  isAr: boolean,
  force = false
): Promise<void> {
  if (typeof window === 'undefined') return;
  const nowMs = Date.now();
  const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;
  const SIX_HOURS_MS = 6 * 60 * 60 * 1000;

  let needsRefresh = force;
  try {
    const raw = localStorage.getItem(PRAYER_SCHEDULE_META_KEY);
    if (!raw) {
      needsRefresh = true;
    } else {
      const meta = JSON.parse(raw) as { updatedAt?: number; expiresAt?: number };
      const expiresAt = typeof meta.expiresAt === 'number' ? meta.expiresAt : 0;
      const updatedAt = typeof meta.updatedAt === 'number' ? meta.updatedAt : 0;
      // Avoid redundant writes if refreshed within last 6 hours unless expiring soon
      if (expiresAt - nowMs < THREE_DAYS_MS) {
        needsRefresh = true;
      } else if (force && nowMs - updatedAt < SIX_HOURS_MS) {
        needsRefresh = false;
      }
    }
  } catch {
    needsRefresh = true;
  }

  if (!needsRefresh) {
    if (isNativeAndroidApk()) {
      const bridge = await loadNativeAndroidBridge();
      if (bridge) {
        await bridge.syncAllNativeAndroidWorshipAlerts(loc, prefs, isAr, {
          allowPermissionPrompt: false,
        });
      }
    }
    return;
  }
  await refreshExistingWebPushScheduleIfSubscribed(loc, prefs, isAr);
}

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export async function getPrayerPushSubscriptionStatus(): Promise<{
  supported: boolean;
  permission: NotificationPermission | 'unsupported';
  subscribed: boolean;
}> {
  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    !('serviceWorker' in navigator) ||
    !('PushManager' in window)
  ) {
    return { supported: false, permission: 'unsupported', subscribed: false };
  }
  try {
    const reg = await navigator.serviceWorker.ready;
    const existing = await reg.pushManager.getSubscription();
    return {
      supported: true,
      permission: Notification.permission,
      subscribed: Boolean(existing),
    };
  } catch {
    return {
      supported: true,
      permission: Notification.permission,
      subscribed: false,
    };
  }
}

function uint8ArraysEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

/**
 * Ensures the browser has a valid W3C Web Push (RFC 8291 VAPID) subscription bound
 * to our server's current VAPID Public Key (automatically rotating stale subscriptions).
 */
export async function ensureActiveWebPushSubscription(): Promise<{
  ok: boolean;
  subscription: PushSubscription | null;
  reason?: string;
}> {
  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    !('serviceWorker' in navigator) ||
    !('PushManager' in window)
  ) {
    return { ok: false, subscription: null, reason: 'unsupported' };
  }

  if (Notification.permission === 'default') {
    const res = await Notification.requestPermission().catch(() => 'denied' as NotificationPermission);
    if (res !== 'granted') {
      return { ok: false, subscription: null, reason: 'permission_denied' };
    }
  } else if (Notification.permission !== 'granted') {
    return { ok: false, subscription: null, reason: 'permission_denied' };
  }

  try {
    const keyRes = await fetch('/api/push/vapid-public-key', { cache: 'no-store' });
    if (!keyRes.ok) {
      return { ok: false, subscription: null, reason: 'server_unavailable' };
    }
    const keyData = (await keyRes.json()) as { ok?: boolean; publicKey?: string };
    if (!keyData.ok || !keyData.publicKey) {
      return { ok: false, subscription: null, reason: 'missing_key' };
    }

    const expectedKey = urlBase64ToUint8Array(keyData.publicKey);
    const reg = await navigator.serviceWorker.ready;
    let subscription = await reg.pushManager.getSubscription();

    // If an old subscription exists from a previous VAPID key, rotate it cleanly
    if (subscription?.options?.applicationServerKey) {
      const currentKey = new Uint8Array(subscription.options.applicationServerKey);
      if (!uint8ArraysEqual(currentKey, expectedKey)) {
        await subscription.unsubscribe().catch(() => false);
        subscription = null;
      }
    }

    if (!subscription) {
      subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: expectedKey,
      });
    }

    return { ok: true, subscription };
  } catch {
    return { ok: false, subscription: null, reason: 'subscribe_error' };
  }
}

export interface BroadcastLogItem {
  id: string;
  title: string;
  body: string;
  url: string;
  targetScope: 'all' | 'self_only';
  sentByEmail: string;
  sentCount: number;
  failedCount: number;
  totalTargets: number;
  createdAt: number;
}

/**
 * Super Admin Only: Fetches active push subscriber count + recent broadcast history.
 */
export async function fetchSuperAdminPushStats(
  idToken: string
): Promise<{ ok: boolean; subscriberCount: number; recentBroadcasts: BroadcastLogItem[]; error?: string }> {
  try {
    const res = await fetch('/api/push/broadcast-stats', {
      headers: { Authorization: `Bearer ${idToken}` },
      cache: 'no-store',
    });
    const data = (await res.json()) as {
      ok?: boolean;
      subscriberCount?: number;
      recentBroadcasts?: BroadcastLogItem[];
      error?: string;
    };
    if (!res.ok || !data.ok) {
      return { ok: false, subscriberCount: 0, recentBroadcasts: [], error: data.error || 'unauthorized' };
    }
    return {
      ok: true,
      subscriberCount: data.subscriberCount || 0,
      recentBroadcasts: Array.isArray(data.recentBroadcasts) ? data.recentBroadcasts : [],
    };
  } catch {
    return { ok: false, subscriberCount: 0, recentBroadcasts: [], error: 'network_error' };
  }
}

/**
 * Super Admin Only: Broadcasts a real external Web Push notification to ALL subscribed devices
 * (automatically ensuring the Super Admin's own device is subscribed too so they receive it live!)
 * or strictly to the Super Admin's own device (`self_only`).
 */
export async function sendSuperAdminPushBroadcast(params: {
  idToken: string;
  title: string;
  body: string;
  url: string;
  targetScope: 'all' | 'self_only';
}): Promise<{
  ok: boolean;
  broadcast?: BroadcastLogItem;
  subscriberCount?: number;
  error?: string;
}> {
  // Always try to register/refresh the Super Admin's own device so they receive their own live broadcast too!
  let selfSubscriptionJson: PushSubscriptionJSON | undefined;
  try {
    const ensured = await ensureActiveWebPushSubscription();
    if (ensured.ok && ensured.subscription) {
      selfSubscriptionJson = ensured.subscription.toJSON();
    }
  } catch {
    // Continue broadcasting to existing subscribers even if admin browser blocks notifications
  }

  try {
    const res = await fetch('/api/push/broadcast', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${params.idToken}`,
      },
      body: JSON.stringify({
        title: params.title,
        body: params.body,
        url: params.url,
        targetScope: params.targetScope,
        selfSubscription: selfSubscriptionJson,
      }),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      broadcast?: BroadcastLogItem;
      subscriberCount?: number;
      error?: string;
    };
    if (!res.ok) {
      return { ok: false, error: data.error || 'broadcast_failed' };
    }
    return {
      ok: Boolean(data.ok),
      broadcast: data.broadcast,
      subscriberCount: data.subscriberCount,
      error: data.ok ? undefined : data.error || 'delivery_failed',
    };
  } catch {
    return { ok: false, error: 'network_error' };
  }
}

/**
 * Triggers a REAL external server-sent Web Push notification directly to the current device.
 */
export async function sendSelfTestWebPush(
  locale: string
): Promise<{ ok: boolean; reason?: string }> {
  const sendOnce = async (subscription: PushSubscription) => {
    const res = await fetch('/api/push/send-test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscription: subscription.toJSON(),
        locale,
      }),
    });
    return res;
  };

  const ensured = await ensureActiveWebPushSubscription();
  if (!ensured.ok || !ensured.subscription) {
    return { ok: false, reason: ensured.reason || 'subscribe_error' };
  }

  try {
    let res = await sendOnce(ensured.subscription);
    if (res.status === 502) {
      await ensured.subscription.unsubscribe().catch(() => false);
      const refreshed = await ensureActiveWebPushSubscription();
      if (refreshed.ok && refreshed.subscription) {
        res = await sendOnce(refreshed.subscription);
      }
    }
    if (res.status === 429) return { ok: false, reason: 'rate_limited' };
    if (!res.ok) return { ok: false, reason: 'delivery_failed' };
    return { ok: true };
  } catch {
    return { ok: false, reason: 'network_error' };
  }
}

/**
 * Subscribes the installed PWA/browser to real W3C Web Push (VAPID) so prayer
 * notifications arrive on time while online even when the app is completely closed!
 */
export async function subscribeDeviceToPrayerWebPush(
  loc: SavedPrayerLocation,
  prefs: WorshipPreferences,
  isAr: boolean
): Promise<{ ok: boolean; subscribed: boolean; scheduledCount: number; reason?: string }> {
  await sync30DayPrayerScheduleToSw(loc, prefs, isAr);

  const ensured = await ensureActiveWebPushSubscription();
  if (!ensured.ok || !ensured.subscription) {
    return {
      ok: false,
      subscribed: false,
      scheduledCount: 0,
      reason: ensured.reason || 'subscribe_error',
    };
  }

  try {
    const subscription = ensured.subscription;
    const reg = await navigator.serviceWorker.ready;

    // Register Periodic Background Sync alongside Web Push when Chromium supports it
    try {
      const regWithPeriodic = reg as ServiceWorkerRegistration & {
        periodicSync?: {
          register: (tag: string, opts: { minInterval: number }) => Promise<void>;
        };
      };
      if (regWithPeriodic.periodicSync) {
        await regWithPeriodic.periodicSync.register('zahed-prayer-sync', {
          minInterval: 3 * 60 * 60 * 1000,
        });
      }
    } catch {
      // ignore if unsupported
    }

    const events = buildUpcomingPrayerEvents(loc, prefs, isAr, 30);
    const subRes = await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscription: subscription.toJSON(),
        events: prefs.adhanEnabled ? events : [],
      }),
    });

    if (!subRes.ok) {
      return { ok: false, subscribed: true, scheduledCount: 0, reason: 'sync_failed' };
    }

    const subJson = (await subRes.json()) as { scheduledCount?: number };
    try {
      localStorage.setItem(PUSH_ENDPOINT_STORAGE_KEY, '1');
    } catch {
      // ignore
    }
    return {
      ok: true,
      subscribed: true,
      scheduledCount: subJson.scheduledCount || events.length,
    };
  } catch {
    return { ok: false, subscribed: false, scheduledCount: 0, reason: 'subscribe_error' };
  }
}

/**
 * Silently refreshes the server-side Web Push schedule whenever the user already has
 * an active subscription and updates their location or prayer settings.
 */
export async function refreshExistingWebPushScheduleIfSubscribed(
  loc: SavedPrayerLocation,
  prefs: WorshipPreferences,
  isAr: boolean
): Promise<void> {
  await sync30DayPrayerScheduleToSw(loc, prefs, isAr);

  if (
    typeof window === 'undefined' ||
    !('Notification' in window) ||
    Notification.permission !== 'granted' ||
    !('serviceWorker' in navigator) ||
    !('PushManager' in window)
  ) {
    return;
  }

  try {
    const reg = await navigator.serviceWorker.ready;
    const existing = await reg.pushManager.getSubscription();
    if (!existing) return;

    const events = buildUpcomingPrayerEvents(loc, prefs, isAr, 30);
    await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscription: existing.toJSON(),
        events: prefs.adhanEnabled ? events : [],
      }),
    });
  } catch {
    // Offline or server busy — SW cache still holds the 30-day offline schedule cleanly
  }
}

function toIcsUtcStamp(ms: number): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
    d.getUTCHours()
  )}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

/**
 * Generates and downloads a standard RFC-5545 (.ics) 30-day Prayer Times calendar file
 * with native OS VALARM alerts so Android / iPhone / Desktop ring 100% OFFLINE even
 * when the browser and PWA are completely closed!
 */
export function download30DayPrayerCalendarIcs(
  loc: SavedPrayerLocation,
  prefs: WorshipPreferences,
  isAr: boolean
): number {
  const events = buildUpcomingPrayerEvents(loc, prefs, isAr, 30);
  const dtStamp = toIcsUtcStamp(Date.now());
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Al-Zahid Islamic Encyclopedia//30-Day Prayer Alarms//AR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${isAr ? 'مواقيت الصلاة — موسوعة الزاهد (٣٠ يوماً)' : 'Prayer Times — Al-Zahid (30 Days)'}`,
  ];

  for (const ev of events) {
    const start = toIcsUtcStamp(ev.fireAtMs);
    const end = toIcsUtcStamp(ev.fireAtMs + 5 * 60 * 1000);
    lines.push(
      'BEGIN:VEVENT',
      `UID:zahed-${ev.id}@alzahid.app`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${escapeIcsText(ev.title)}`,
      `DESCRIPTION:${escapeIcsText(ev.body)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcsText(ev.title)}`,
      'TRIGGER:PT0S',
      'END:VALARM',
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');
  const icsContent = `${lines.join('\r\n')}\r\n`;
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `zahed-prayer-times-30-days-${formatDateStamp(new Date())}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  return events.length;
}
