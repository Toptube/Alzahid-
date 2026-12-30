/**
 * Al-Zahid Full Native Android APK Bridge (Capacitor)
 * ---------------------------------------------------
 * - Active ONLY when running inside the compiled Native Android APK (`Capacitor.isNativePlatform()`).
 * - Uses dynamic imports so Web/PWA boot bundle stays 0 KB heavier.
 * - Capabilities on Native Android APK:
 *   1. Schedules ALL offline exact alerts across 4 Android OS channels:
 *      - 5 Daily Adhan prayers (with bundled offline `adhan.mp3` & `adhan_fajr.mp3`)
 *      - Iqamah alerts per prayer
 *      - Morning Adhkar, Evening Adhkar & Post-Prayer Adhkar alerts
 *      - Ramadan & Active Fasting alerts (Pre-Maghrib Quran, Iftar Cannon, Suhoor, Imsak Cannon)
 *   2. Controls real Android Foreground Media Playback Service (`ZahedBackgroundAudioService`)
 *      so Quran recitation, Radio, and Adhkar continue seamlessly when screen locks.
 *   3. Controls real Android System Overlay (`ZahedFloatingJewelService` / `SYSTEM_ALERT_WINDOW`)
 *      to show «جوهرة الزاهد» above ALL Android apps even when Al-Zahid is closed.
 *   4. Queries & requests real Android OS permissions (Notifications, Exact Alarms,
 *      Battery Optimization Exemption, Display Over Other Apps).
 */

import { Capacitor, registerPlugin } from '@capacitor/core';
import {
  calculatePrayerTimesOffline,
  resolveActivePrayerContext,
  type SavedPrayerLocation,
} from './prayerTimesService';
import { getHijriFastingStatus } from './ramadanFastingEngine';
import type { PrayerAlertKey, WorshipPreferences } from './worshipAudioEngine';
import type { UnifiedNativePrefsPayload } from './unifiedPrefsMap';

const ADHAN_CHANNEL_ID = 'alzahid_adhan_v1';
const FAJR_CHANNEL_ID = 'alzahid_adhan_fajr_v1';
const IQAMAH_CHANNEL_ID = 'alzahid_iqamah_v1';
const ADHKAR_CHANNEL_ID = 'alzahid_adhkar_v1';
const NATIVE_ALERT_ID_BASE = 41000;
const MAX_ANDROID_PENDING_ALARMS = 120; // 54 كانت تغطي ~4 أيام فقط فتنتهي الإشعارات وحدها

export interface NativeAndroidStatus {
  notifications: boolean;
  exactAlarms: boolean;
  batteryOptimizationIgnored: boolean;
  powerSaveModeActive?: boolean;
  overlayPermission: boolean;
  location?: boolean;
  microphone?: boolean;
  backgroundServiceRunning: boolean;
  floatingJewelRunning: boolean;
  gentleDhikrEnabled?: boolean;
  gentleDhikrIntervalMin?: number;
  nativeVersionName?: string;
}

export interface NativeHealthStatus {
  notifications: boolean;
  exactAlarms: boolean;
  batteryOptimizationIgnored: boolean;
  backgroundRestricted: boolean;
  minutesSinceServiceAlive?: number;
}

interface ZahedNativePluginInterface {
  getPermissionsStatus(): Promise<NativeAndroidStatus>;
  requestAllRuntimePermissions(): Promise<{
    ok: boolean;
    requestedCount?: number;
    alreadyGranted?: boolean;
  }>;
  setGentleDhikrConfig(opts: {
    enabled: boolean;
    intervalMinutes: number;
  }): Promise<{ ok: boolean; enabled?: boolean; intervalMinutes?: number }>;
  syncJewelPosition(opts: { onLeft: boolean; yRatio: number }): Promise<{ ok: boolean }>;
  syncFavoriteReciters(opts: { recitersJson: string }): Promise<{ ok: boolean }>;
  syncFavoriteRadioStations(opts: { stationsJson: string }): Promise<{ ok: boolean }>;
  syncAllNativePrefs(opts: UnifiedNativePrefsPayload): Promise<{ ok: boolean }>;
  readAllNativePrefs(): Promise<Partial<UnifiedNativePrefsPayload> & { ok?: boolean }>;
  requestBatteryOptimizationExemption(): Promise<{
    ok: boolean;
    openedDialog?: boolean;
    openedOemSettings?: boolean;
  }>;
  openOemBatterySettings(): Promise<{ ok: boolean }>;
  requestExactAlarmPermission(): Promise<{ ok: boolean }>;
  requestOverlayPermission(): Promise<{ granted: boolean; openedSettings: boolean }>;
  startBackgroundService(opts?: { title?: string; body?: string }): Promise<{ ok: boolean }>;
  stopBackgroundService(): Promise<{ ok: boolean }>;
  showFloatingJewel(): Promise<{ ok: boolean; needsPermission?: boolean }>;
  hideFloatingJewel(): Promise<{ ok: boolean }>;
  scheduleWorshipAlarms(opts: { itemsJson: string }): Promise<{ ok: boolean; count?: number }>;
  cancelWorshipAlarms(): Promise<{ ok: boolean }>;
  getHealthStatus(): Promise<NativeHealthStatus>;
  openHealthFix(opts: { target: string }): Promise<{ ok: boolean }>;
  requestBatteryExemption(): Promise<{ ok: boolean; alreadyGranted?: boolean }>;
  consumePendingRoute(): Promise<{ route: string }>;
  openExternalAuthUrl(opts: { url: string }): Promise<{ ok: boolean }>;
  consumePendingAuthCallback(): Promise<{ url: string }>;
  checkBiometricAvailable(): Promise<{ available: boolean }>;
  authenticateBiometric(opts?: {
    title?: string;
    subtitle?: string;
    negativeText?: string;
  }): Promise<{ ok: boolean; cancelled?: boolean; error?: string }>;
  getActiveOtaBuildId(): Promise<{
    buildId: string;
    nativeVersionName?: string;
    nativeVersionCode?: number;
  }>;
  applyLiveWebUpdate(opts: {
    bundleUrl: string;
    buildId: string;
  }): Promise<{ ok: boolean; buildId?: string; error?: string }>;
  downloadAndInstallApk(opts: {
    apkUrl: string;
  }): Promise<{ ok: boolean; needsInstallPermission?: boolean; error?: string }>;
  restartApp(): Promise<{ ok: boolean }>;
  reverseGeocode(opts: { lat: number; lng: number }): Promise<NativeReverseGeocodeResult>;
  addListener(
    eventName: 'nativeAuthCallback',
    listenerFunc: (data: { url?: string }) => void
  ): Promise<{ remove: () => Promise<void> }>;
  addListener(
    eventName: 'nativeMediaCommand',
    listenerFunc: (data: { command?: string }) => void
  ): Promise<{ remove: () => Promise<void> }>;
}

export interface NativeReverseGeocodeResult {
  ok?: boolean;
  labelAr?: string;
  labelEn?: string;
  streetAr?: string;
  streetEn?: string;
  districtAr?: string;
  districtEn?: string;
  cityAr?: string;
  cityEn?: string;
  source?: 'android_geocoder';
}

const ZahedNative = registerPlugin<ZahedNativePluginInterface>('ZahedNative');

export function isNativeAndroidApk(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

export async function getNativeAndroidStatus(): Promise<NativeAndroidStatus | null> {
  if (!isNativeAndroidApk()) return null;
  try {
    return await ZahedNative.getPermissionsStatus();
  } catch {
    return null;
  }
}

export async function reverseGeocodeNativeAndroid(
  lat: number,
  lng: number
): Promise<NativeReverseGeocodeResult | null> {
  if (!isNativeAndroidApk()) return null;
  try {
    const res = await ZahedNative.reverseGeocode({ lat, lng });
    if (res && res.ok && (res.labelAr || res.labelEn || res.streetAr || res.districtAr)) {
      return { ...res, source: 'android_geocoder' };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getNativeHealthStatus(): Promise<NativeHealthStatus | null> {
  if (!isNativeAndroidApk()) return null;
  try {
    return await ZahedNative.getHealthStatus();
  } catch {
    return null;
  }
}

export async function openNativeHealthFix(target: string): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.openHealthFix({ target });
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

export async function requestBatteryExemption(): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.requestBatteryExemption();
    return Boolean(res?.ok);
  } catch {
    try {
      const fallback = await ZahedNative.requestBatteryOptimizationExemption();
      return Boolean(fallback?.ok);
    } catch {
      return false;
    }
  }
}

export async function requestAllNativeRuntimePermissions(): Promise<{
  ok: boolean;
  requestedCount: number;
  alreadyGranted: boolean;
}> {
  if (!isNativeAndroidApk()) return { ok: false, requestedCount: 0, alreadyGranted: false };
  try {
    const res = await ZahedNative.requestAllRuntimePermissions();
    return {
      ok: Boolean(res?.ok),
      requestedCount: typeof res?.requestedCount === 'number' ? res.requestedCount : 0,
      alreadyGranted: Boolean(res?.alreadyGranted),
    };
  } catch {
    return { ok: false, requestedCount: 0, alreadyGranted: false };
  }
}

export async function setNativeGentleDhikrConfig(
  enabled: boolean,
  intervalMinutes: number
): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.setGentleDhikrConfig({ enabled, intervalMinutes });
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

export async function syncNativeJewelPosition(onLeft: boolean, yRatio: number): Promise<void> {
  if (!isNativeAndroidApk()) return;
  try {
    await ZahedNative.syncJewelPosition({ onLeft, yRatio });
  } catch {
    // ignore
  }
}

export async function syncNativeFavoriteReciters(
  reciters: Array<{ name: string; server: string }>
): Promise<void> {
  if (!isNativeAndroidApk()) return;
  try {
    const clean = reciters
      .filter((r) => r && r.name && r.server && r.server.startsWith('http'))
      .slice(0, 12);
    await ZahedNative.syncFavoriteReciters({ recitersJson: JSON.stringify(clean) });
  } catch {
    // ignore
  }
}

export async function syncNativeFavoriteRadioStations(
  stations: Array<{ name: string; url: string; freq?: string }>
): Promise<void> {
  if (!isNativeAndroidApk()) return;
  try {
    const clean = stations
      .filter((s) => s && s.name && s.url && s.url.startsWith('http'))
      .slice(0, 16);
    await ZahedNative.syncFavoriteRadioStations({ stationsJson: JSON.stringify(clean) });
  } catch {
    // ignore
  }
}

export async function syncAllUnifiedPrefsToNative(
  payload: UnifiedNativePrefsPayload
): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.syncAllNativePrefs(payload);
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

export async function readAllUnifiedPrefsFromNative(): Promise<Partial<UnifiedNativePrefsPayload> | null> {
  if (!isNativeAndroidApk()) return null;
  try {
    const res = await ZahedNative.readAllNativePrefs();
    return res && typeof res === 'object' ? res : null;
  } catch {
    return null;
  }
}

let autoBatteryExemptionChecked = false;

export async function requestNativeBatteryExemption(): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.requestBatteryOptimizationExemption();
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

/**
 * Automatically checks battery optimization status once when audio starts playing on Android APK.
 * If battery optimization exemption is not yet granted, opens the Android system exemption dialog once.
 */
export async function ensureNativeBatteryExemptionOnce(): Promise<void> {
  if (!isNativeAndroidApk() || autoBatteryExemptionChecked) return;
  autoBatteryExemptionChecked = true;
  try {
    const status = await ZahedNative.getPermissionsStatus();
    if (status && status.batteryOptimizationIgnored === false) {
      await ZahedNative.requestBatteryOptimizationExemption();
    }
  } catch {
    // ignore
  }
}

export async function openNativeOemBatterySettings(): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.openOemBatterySettings();
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

export async function requestNativeExactAlarmPermission(): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.requestExactAlarmPermission();
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

export async function requestNativeOverlayPermission(): Promise<{
  granted: boolean;
  openedSettings: boolean;
}> {
  if (!isNativeAndroidApk()) return { granted: false, openedSettings: false };
  try {
    return await ZahedNative.requestOverlayPermission();
  } catch {
    return { granted: false, openedSettings: false };
  }
}

export async function setNativeBackgroundAudioService(
  enabled: boolean,
  meta?: { title?: string; body?: string }
): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    if (enabled) {
      const res = await ZahedNative.startBackgroundService(meta || {});
      return Boolean(res?.ok);
    }
    const res = await ZahedNative.stopBackgroundService();
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

export async function setNativeFloatingJewel(
  enabled: boolean
): Promise<{ ok: boolean; needsPermission?: boolean }> {
  if (!isNativeAndroidApk()) return { ok: false };
  try {
    if (enabled) {
      return await ZahedNative.showFloatingJewel();
    }
    const res = await ZahedNative.hideFloatingJewel();
    return { ok: Boolean(res?.ok) };
  } catch {
    return { ok: false };
  }
}

export async function consumePendingNativeRoute(): Promise<string> {
  if (!isNativeAndroidApk()) return '';
  try {
    const res = await ZahedNative.consumePendingRoute();
    return typeof res?.route === 'string' ? res.route.trim() : '';
  } catch {
    return '';
  }
}

export async function openNativeExternalAuthUrl(url: string): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.openExternalAuthUrl({ url });
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

export async function consumePendingNativeAuthCallback(): Promise<string> {
  if (!isNativeAndroidApk()) return '';
  try {
    const res = await ZahedNative.consumePendingAuthCallback();
    return typeof res?.url === 'string' ? res.url.trim() : '';
  } catch {
    return '';
  }
}

export async function addNativeAuthCallbackListener(
  callback: (url: string) => void
): Promise<() => void> {
  if (!isNativeAndroidApk()) return () => {};
  try {
    const handle = await ZahedNative.addListener('nativeAuthCallback', (data) => {
      const url = typeof data?.url === 'string' ? data.url.trim() : '';
      if (url) callback(url);
    });
    return () => {
      void handle.remove();
    };
  } catch {
    return () => {};
  }
}

export async function addNativeMediaCommandListener(
  callback: (command: 'play' | 'pause' | 'toggle' | 'stop') => void
): Promise<() => void> {
  if (!isNativeAndroidApk()) return () => {};
  try {
    const handle = await ZahedNative.addListener('nativeMediaCommand', (data) => {
      const cmd = typeof data?.command === 'string' ? data.command.trim().toLowerCase() : '';
      if (cmd === 'play' || cmd === 'pause' || cmd === 'toggle' || cmd === 'stop') {
        callback(cmd);
      }
    });
    return () => {
      void handle.remove();
    };
  } catch {
    return () => {};
  }
}

export async function checkNativeAndroidBiometricAvailable(): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.checkBiometricAvailable();
    return Boolean(res?.available);
  } catch {
    return false;
  }
}

export async function authenticateNativeAndroidBiometric(opts?: {
  title?: string;
  subtitle?: string;
  negativeText?: string;
}): Promise<{ ok: boolean; cancelled?: boolean; error?: string }> {
  if (!isNativeAndroidApk()) return { ok: false };
  try {
    const res = await ZahedNative.authenticateBiometric(opts || {});
    return {
      ok: Boolean(res?.ok),
      cancelled: Boolean(res?.cancelled),
      error: typeof res?.error === 'string' ? res.error : undefined,
    };
  } catch {
    return { ok: false };
  }
}

export async function getActiveNativeOtaInfo(): Promise<{
  buildId: string;
  nativeVersionName: string;
  nativeVersionCode: number;
} | null> {
  if (!isNativeAndroidApk()) return null;
  try {
    const res = await ZahedNative.getActiveOtaBuildId();
    return {
      buildId: typeof res?.buildId === 'string' ? res.buildId.trim() : '',
      nativeVersionName: typeof res?.nativeVersionName === 'string' ? res.nativeVersionName.trim() : '',
      nativeVersionCode: typeof res?.nativeVersionCode === 'number' ? res.nativeVersionCode : 0,
    };
  } catch {
    return null;
  }
}

export async function applyNativeLiveWebUpdate(
  bundleUrl: string,
  buildId: string
): Promise<{ ok: boolean; error?: string }> {
  if (!isNativeAndroidApk()) return { ok: false, error: 'not_native' };
  try {
    const res = await ZahedNative.applyLiveWebUpdate({ bundleUrl, buildId });
    return {
      ok: Boolean(res?.ok),
      error: typeof res?.error === 'string' ? res.error : undefined,
    };
  } catch {
    return { ok: false, error: 'bridge_error' };
  }
}

export async function downloadAndInstallNativeApk(
  apkUrl: string
): Promise<{ ok: boolean; needsInstallPermission?: boolean; error?: string }> {
  if (!isNativeAndroidApk()) return { ok: false, error: 'not_native' };
  try {
    const res = await ZahedNative.downloadAndInstallApk({ apkUrl });
    return {
      ok: Boolean(res?.ok),
      needsInstallPermission: Boolean(res?.needsInstallPermission),
      error: typeof res?.error === 'string' ? res.error : undefined,
    };
  } catch {
    return { ok: false, error: 'unsupported' };
  }
}

export async function restartNativeAndroidApp(): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const res = await ZahedNative.restartApp();
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

/**
 * Fires an immediate real Android OS notification (works inside Capacitor APK where
 * browser WebView `window.Notification.permission` is never granted!).
 */
export async function fireInstantNativeNotification(
  title: string,
  body: string,
  channelId: string = ADHKAR_CHANNEL_ID
): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const granted = await ensureAllNativeChannelsAndPermission(false);
    if (!granted) return false;
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    const id = 50000 + Math.floor(Math.random() * 40000);
    await LocalNotifications.schedule({
      notifications: [
        {
          id,
          title,
          body,
          channelId,
          smallIcon: 'ic_stat_zahed',
          iconColor: '#C89B3C',
          schedule: { at: new Date(Date.now() + 800), allowWhileIdle: true },
        },
      ],
    });
    return true;
  } catch {
    return false;
  }
}

async function ensureAllNativeChannelsAndPermission(allowPrompt = true): Promise<boolean> {
  if (!isNativeAndroidApk()) return false;
  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    let perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted' && allowPrompt) {
      perm = await LocalNotifications.requestPermissions();
    }
    if (perm.display !== 'granted') {
      return false;
    }

    await LocalNotifications.createChannel({
      id: ADHAN_CHANNEL_ID,
      name: 'أذان الصلوات — موسوعة الزاهد',
      description: 'تنبيهات الأذان المجدولة بصوت الأذان الكامل دون إنترنت',
      importance: 5,
      visibility: 1,
      sound: 'adhan.mp3',
      vibration: true,
      lights: true,
      lightColor: '#C89B3C',
    });

    await LocalNotifications.createChannel({
      id: FAJR_CHANNEL_ID,
      name: 'أذان الفجر — موسوعة الزاهد',
      description: 'تنبيه أذان الفجر المجدول بصوت أذان الفجر دون إنترنت',
      importance: 5,
      visibility: 1,
      sound: 'adhan_fajr.mp3',
      vibration: true,
      lights: true,
      lightColor: '#C89B3C',
    });

    await LocalNotifications.createChannel({
      id: IQAMAH_CHANNEL_ID,
      name: 'الإقامة — موسوعة الزاهد',
      description: 'تنبيهات إقامة الصلاة بعد الأذان',
      importance: 4,
      visibility: 1,
      vibration: true,
      lights: true,
      lightColor: '#C89B3C',
    });

    await LocalNotifications.createChannel({
      id: ADHKAR_CHANNEL_ID,
      name: 'الأذكار والصيام — موسوعة الزاهد',
      description: 'تنبيهات أذكار الصباح والمساء وما بعد الصلاة وتنبيهات الصيام ورمضان',
      importance: 4,
      visibility: 1,
      vibration: true,
      lights: true,
      lightColor: '#10B981',
    });

    return true;
  } catch {
    return false;
  }
}

function parseHhMmToMinutes(hhmm: string): number | null {
  const parts = (hhmm || '').split(':');
  if (parts.length !== 2) return null;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (!Number.isFinite(h) || !Number.isFinite(m) || h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

const PRAYER_NAMES: Record<PrayerAlertKey, { ar: string; en: string }> = {
  fajr: { ar: 'الفجر', en: 'Fajr' },
  dhuhr: { ar: 'الظهر', en: 'Dhuhr' },
  asr: { ar: 'العصر', en: 'Asr' },
  maghrib: { ar: 'المغرب', en: 'Maghrib' },
  isha: { ar: 'العشاء', en: 'Isha' },
};

interface NativeWorshipAlertItem {
  fireAtMs: number;
  title: string;
  body: string;
  channelId: string;
  sound?: string;
  kind: 'adhan' | 'iqamah' | 'morning_adhkar' | 'evening_adhkar' | 'post_prayer_adhkar' | 'ramadan';
  prayerKey?: PrayerAlertKey;
  route: string;
}

/**
 * Schedules ALL upcoming offline worship alerts directly in Android OS AlarmManager:
 * - 5 Daily Adhan prayers (bundled offline Adhan sound)
 * - Iqamah alerts
 * - Morning & Evening Adhkar
 * - Post-Prayer Adhkar
 * - Ramadan & active Fasting Day reminders (Suhoor, Imsak, Pre-Maghrib Quran, Iftar)
 */
export async function syncAllNativeAndroidWorshipAlerts(
  loc: SavedPrayerLocation,
  prefs: WorshipPreferences,
  isAr: boolean,
  opts?: { allowPermissionPrompt?: boolean }
): Promise<number> {
  if (!isNativeAndroidApk()) return 0;

  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    const granted = await ensureAllNativeChannelsAndPermission(opts?.allowPermissionPrompt ?? false);
    if (!granted) return 0;

    const pending = await LocalNotifications.getPending();
    const existingIds = (pending.notifications || [])
      .filter((n) => n.id >= NATIVE_ALERT_ID_BASE && n.id < NATIVE_ALERT_ID_BASE + 800)
      .map((n) => ({ id: n.id }));

    if (existingIds.length > 0) {
      await LocalNotifications.cancel({ notifications: existingIds });
    }

    const now = new Date();
    const nowMs = now.getTime();
    const keys: PrayerAlertKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const allAlerts: NativeWorshipAlertItem[] = [];

    // Compute next 10 days of all enabled worship schedules, then pick nearest 54 exact OS alarms
    for (let offsetDay = 0; offsetDay < 10; offsetDay += 1) {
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
      const midnightUtcMs =
        Date.UTC(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate(), 0, 0, 0) -
        ctx.tzOffset * 3600 * 1000;

      const pushIfFuture = (item: NativeWorshipAlertItem) => {
        if (item.fireAtMs > nowMs + 5_000) {
          allAlerts.push(item);
        }
      };

      // 1. Adhan + Iqamah + Post-Prayer Adhkar
      for (const k of keys) {
        if (prefs.enabledPrayers[k] === false) continue;
        const prayerMin = Math.round(sched[k] * 60);
        const adhanMs = midnightUtcMs + prayerMin * 60 * 1000;
        const pLabel = PRAYER_NAMES[k];

        if (prefs.adhanEnabled) {
          const isFajr = k === 'fajr';
          pushIfFuture({
            fireAtMs: adhanMs,
            title: isAr
              ? isFajr
                ? 'حان الآن أذان الفجر'
                : `حان الآن أذان صلاة ${pLabel.ar}`
              : `Time for ${pLabel.en} Prayer`,
            body: isAr
              ? isFajr
                ? `الصلاة خير من النوم — ${ctx.cityLabelAr}`
                : `حيّ على الصلاة، حيّ على الفلاح — ${ctx.cityLabelAr}`
              : `It is time for ${pLabel.en} in ${ctx.cityLabelEn}`,
            channelId: isFajr ? FAJR_CHANNEL_ID : ADHAN_CHANNEL_ID,
            sound: isFajr ? 'adhan_fajr.mp3' : 'adhan.mp3',
            kind: 'adhan',
            prayerKey: k,
            route: '/adhkar/prayer',
          });
        }

        const iqamahOffset = prefs.iqamahMinutes?.[k] ?? 15;
        if (prefs.iqamahMode !== 'silent') {
          pushIfFuture({
            fireAtMs: midnightUtcMs + (prayerMin + iqamahOffset) * 60 * 1000,
            title: isAr ? `إقامة صلاة ${pLabel.ar}` : `${pLabel.en} Iqamah`,
            body: isAr
              ? `حان الآن موعد إقامة صلاة ${pLabel.ar} — قد قامت الصلاة`
              : `Time for ${pLabel.en} Iqamah`,
            channelId: IQAMAH_CHANNEL_ID,
            kind: 'iqamah',
            prayerKey: k,
            route: '/adhkar/prayer',
          });
        }

        if (prefs.postPrayerAdhkarAuto) {
          const postDelay = prefs.postPrayerAdhkarDelayMin ?? 12;
          pushIfFuture({
            fireAtMs: midnightUtcMs + (prayerMin + iqamahOffset + postDelay) * 60 * 1000,
            title: isAr ? `أذكار ما بعد صلاة ${pLabel.ar}` : `Post-${pLabel.en} Adhkar`,
            body: isAr
              ? 'اضغط للاستماع وقراءة أذكار ما بعد الصلاة'
              : 'Tap to listen and recite post-prayer Adhkar',
            channelId: ADHKAR_CHANNEL_ID,
            kind: 'post_prayer_adhkar',
            prayerKey: k,
            route: '/adhkar/adhkar-daily',
          });
        }
      }

      // 2. Morning Adhkar
      if (prefs.morningAdhkarMode !== 'off') {
        const morningMin =
          prefs.morningAdhkarMode === 'auto_after_fajr'
            ? Math.round(sched.fajr * 60) + 35
            : parseHhMmToMinutes(prefs.morningAdhkarTime);
        if (morningMin !== null) {
          pushIfFuture({
            fireAtMs: midnightUtcMs + morningMin * 60 * 1000,
            title: isAr ? 'حان الآن وقت أذكار الصباح' : 'Time for Morning Adhkar',
            body: isAr
              ? prefs.includeYasinInMorning
                ? 'ابدأ يومك بأذكار الصباح وسورة يس — اضغط للتشغيل'
                : 'ابدأ يومك بأذكار الصباح الكاملة — اضغط للتشغيل'
              : 'Start your morning with authentic Adhkar',
            channelId: ADHKAR_CHANNEL_ID,
            kind: 'morning_adhkar',
            route: '/adhkar/adhkar-daily',
          });
        }
      }

      // 3. Evening Adhkar
      if (prefs.eveningAdhkarMode !== 'off') {
        const eveningMin =
          prefs.eveningAdhkarMode === 'auto_after_asr'
            ? Math.round(sched.asr * 60) + 30
            : prefs.eveningAdhkarMode === 'auto_after_isha'
              ? Math.round(sched.isha * 60) + 30
              : parseHhMmToMinutes(prefs.eveningAdhkarTime);
        if (eveningMin !== null) {
          pushIfFuture({
            fireAtMs: midnightUtcMs + eveningMin * 60 * 1000,
            title: isAr ? 'حان الآن وقت أذكار المساء' : 'Time for Evening Adhkar',
            body: isAr
              ? 'حصّن مساءك بأذكار المساء الكاملة — اضغط للتشغيل'
              : 'Recite and listen to Evening Adhkar',
            channelId: ADHKAR_CHANNEL_ID,
            kind: 'evening_adhkar',
            route: '/adhkar/adhkar-daily',
          });
        }
      }

      // 4. Ramadan & Active Fasting Day Alerts
      const fasting = getHijriFastingStatus(targetDate, prefs.manualFastingTodayDate);
      if (fasting.isFastingDayActive) {
        const maghribMin = Math.round(sched.maghrib * 60);
        const fajrMin = Math.round(sched.fajr * 60);

        if (prefs.ramadanPreMaghribEnabled) {
          pushIfFuture({
            fireAtMs: midnightUtcMs + (maghribMin - 10) * 60 * 1000,
            title: isAr ? 'قرآن ما قبل المغرب — بقي ١٠ دقائق على الإفطار' : 'Pre-Maghrib Quran (10 min)',
            body: isAr ? 'استمع لتلاوة ما قبل الإفطار والدعاء المستجاب' : 'Listen to pre-Iftar Quran recitation',
            channelId: ADHKAR_CHANNEL_ID,
            kind: 'ramadan',
            route: '/adhkar/prayer',
          });
        }
        if (prefs.ramadanIftarCannonEnabled) {
          pushIfFuture({
            fireAtMs: midnightUtcMs + maghribMin * 60 * 1000 - 12_000,
            title: isAr ? 'مدفع الإفطار.. اضرب! تقبّل الله صيامكم' : 'Iftar Time — Maghrib',
            body: isAr
              ? 'ذهب الظمأ وابتلّت العروق وثبت الأجر إن شاء الله'
              : 'May Allah accept your fasting',
            channelId: ADHAN_CHANNEL_ID,
            kind: 'ramadan',
            route: '/adhkar/prayer',
          });
        }
        if (prefs.ramadanSuhoorImsakEnabled) {
          pushIfFuture({
            fireAtMs: midnightUtcMs + Math.max(0, fajrMin - 45) * 60 * 1000,
            title: isAr ? 'وقت السحور المبارك' : 'Blessed Suhoor Time',
            body: isAr
              ? '«تسحروا فإن في السحور بركة» — بقي ٤٥ دقيقة على الفجر'
              : '45 minutes remaining until Fajr',
            channelId: ADHKAR_CHANNEL_ID,
            kind: 'ramadan',
            route: '/adhkar/prayer',
          });
          pushIfFuture({
            fireAtMs: midnightUtcMs + Math.max(0, fajrMin - 10) * 60 * 1000,
            title: isAr ? 'مدفع الإمساك — بقي ١٠ دقائق على الفجر' : 'Imsak Alert (10 min before Fajr)',
            body: isAr ? 'استعد للإمساك وصلاة الفجر' : 'Prepare for Fajr prayer',
            channelId: ADHKAR_CHANNEL_ID,
            kind: 'ramadan',
            route: '/adhkar/prayer',
          });
        }
      }
    }

    allAlerts.sort((a, b) => a.fireAtMs - b.fireAtMs);
    const batch = allAlerts.slice(0, MAX_ANDROID_PENDING_ALARMS);
    if (batch.length === 0) {
      try {
        await ZahedNative.cancelWorshipAlarms();
      } catch {
        // ignore on older APK
      }
      return 0;
    }

    // المسار الأصلي: إنذارات أندرويد حقيقية، الحرجة منها setAlarmClock — لا تعتمد على WebView ولا على أي خدمة
    try {
      const nativeItems = batch.map((ev, idx) => ({
        id: NATIVE_ALERT_ID_BASE + idx,
        fireAtMs: ev.fireAtMs,
        title: ev.title,
        body: ev.body,
        channelId: ev.channelId,
        route: ev.route,
        critical: ev.kind === 'adhan' || ev.kind === 'iqamah' || ev.kind === 'ramadan',
      }));
      const nativeRes = await ZahedNative.scheduleWorshipAlarms({
        itemsJson: JSON.stringify(nativeItems),
      });
      if (nativeRes?.ok) return nativeRes.count ?? nativeItems.length;
    } catch {
      // نسخة APK قديمة أو منصة غير أندرويد: نكمل بالمسار القديم كما هو
    }

    try {
      await LocalNotifications.schedule({
        notifications: batch.map((ev, idx) => ({
          id: NATIVE_ALERT_ID_BASE + idx,
          title: ev.title,
          body: ev.body,
          channelId: ev.channelId,
          sound: ev.sound,
          smallIcon: 'ic_stat_zahed',
          iconColor: '#C89B3C',
          schedule: {
            at: new Date(ev.fireAtMs),
            allowWhileIdle: true,
          },
          extra: {
            kind: ev.kind,
            prayerKey: ev.prayerKey || '',
            route: ev.route,
          },
        })),
      });
    } catch {
      // Fallback: schedule without custom sound field in case OEM rejects custom raw sound URI
      await LocalNotifications.schedule({
        notifications: batch.map((ev, idx) => ({
          id: NATIVE_ALERT_ID_BASE + idx,
          title: ev.title,
          body: ev.body,
          channelId: ev.channelId,
          smallIcon: 'ic_stat_zahed',
          iconColor: '#C89B3C',
          schedule: {
            at: new Date(ev.fireAtMs),
            allowWhileIdle: true,
          },
          extra: {
            kind: ev.kind,
            prayerKey: ev.prayerKey || '',
            route: ev.route,
          },
        })),
      });
    }

    return batch.length;
  } catch {
    return 0;
  }
}

/**
 * Registers native Android listeners for:
 * - Tapping any scheduled Adhan / Iqamah / Adhkar / Ramadan notification
 * - Tapping any shortcut on the native floating «جوهرة الزاهد» overlay above other apps
 * - App resume (re-syncs schedules & pending routes)
 * - Hardware Android Back button navigation
 */
export async function initNativeAndroidBridgeListeners(callbacks: {
  onNotificationTapped: (payload: { kind: string; prayerKey?: string; route?: string }) => void;
  onNativeRouteRequested: (route: string) => void;
  onAppResumed: () => void;
}): Promise<() => void> {
  if (!isNativeAndroidApk()) {
    return () => {};
  }

  const cleanups: Array<() => void> = [];

  // Check if the app was launched via a shortcut on the floating Al-Zahid Jewel
  const initialRoute = await consumePendingNativeRoute();
  if (initialRoute) {
    callbacks.onNativeRouteRequested(initialRoute);
  }

  try {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    const actionHandle = await LocalNotifications.addListener(
      'localNotificationActionPerformed',
      (action) => {
        const extra = (action.notification?.extra || {}) as {
          kind?: string;
          prayerKey?: string;
          route?: string;
        };
        callbacks.onNotificationTapped({
          kind: extra.kind || 'adhan',
          prayerKey: extra.prayerKey,
          route: extra.route,
        });
      }
    );
    cleanups.push(() => {
      void actionHandle.remove();
    });
  } catch {
    // ignore listener errors
  }

  try {
    const { App } = await import('@capacitor/app');
    const resumeHandle = await App.addListener('appStateChange', ({ isActive }) => {
      if (isActive) {
        void consumePendingNativeRoute().then((route) => {
          if (route) callbacks.onNativeRouteRequested(route);
        });
        callbacks.onAppResumed();
      }
    });
    const backHandle = await App.addListener('backButton', () => {
      const detail = { handled: false };
      window.dispatchEvent(new CustomEvent('zahed:native-back', { detail }));
      if (!detail.handled) {
        void App.minimizeApp();
      }
    });
    cleanups.push(() => {
      void resumeHandle.remove();
      void backHandle.remove();
    });
  } catch {
    // ignore listener errors
  }

  return () => {
    for (const fn of cleanups) {
      try {
        fn();
      } catch {
        // ignore
      }
    }
  };
}
