import React, { useEffect } from 'react';
import {
  calculatePrayerTimesOffline,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
  syncOfficialPrayerTimesIfOnline,
} from '../../lib/prayerTimesService';
import {
  getHijriFastingStatus,
  pickPreMaghribTrack,
  RAMADAN_IFTAR_DUA,
} from '../../lib/ramadanFastingEngine';
import {
  loadWorshipPrefs,
  playAdhanVoice,
  playFajrAdhanVoice,
  playIftarCannonAudio,
  playImsakCannonAudio,
  playIqamahVoice,
  playPreMaghribQuranTrack,
  showWorshipBackgroundNotification,
  startBackgroundAdhkarPlaylist,
  startBackgroundKeepAlive,
  stopBackgroundKeepAlive,
  triggerGentleVibration,
  unlockWorshipBackgroundAudio,
  type PrayerAlertKey,
} from '../../lib/worshipAudioEngine';
import { refreshExistingWebPushScheduleIfSubscribed } from '../../lib/offlinePrayerScheduleSync';
import {
  isNativeAndroidApk,
  loadNativeAndroidBridge,
} from '../../lib/nativeAndroidRuntime';

const FIRED_EVENTS_KEY = 'zahed_fired_worship_events_v1';

const PRAYER_NAMES_AR: Record<PrayerAlertKey, string> = {
  fajr: 'الفجر',
  dhuhr: 'الظهر',
  asr: 'العصر',
  maghrib: 'المغرب',
  isha: 'العشاء',
};

function getDayStamp(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function loadFiredMap(todayStamp: string): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(FIRED_EVENTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { day?: string; events?: Record<string, boolean> };
    if (parsed.day !== todayStamp) return {};
    return parsed.events || {};
  } catch {
    return {};
  }
}

function markEventFired(todayStamp: string, eventId: string): void {
  try {
    const current = loadFiredMap(todayStamp);
    current[eventId] = true;
    localStorage.setItem(FIRED_EVENTS_KEY, JSON.stringify({ day: todayStamp, events: current }));
  } catch {
    // ignore storage errors
  }
}

function parseHhMmToMinutes(hhmm: string): number | null {
  const parts = hhmm.split(':');
  if (parts.length !== 2) return null;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (!Number.isFinite(h) || !Number.isFinite(m) || h < 0 || h > 23 || m < 0 || m > 59) return null;
  return h * 60 + m;
}

function emitWorshipBanner(id: string, title: string, subtitle: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('zahed:worship-banner', {
      detail: { id, kind: 'adhan', title, subtitle },
    })
  );
}

/**
 * Launches Morning / Evening / Post-Prayer Adhkar automatically:
 * - If the user is already inside DailyAdhkarWorkspace, starts playback directly on screen.
 * - Otherwise (user is on Home/Quran/Radio OR browser is in background/screen locked),
 *   launches the headless background real-Sheikh Adhkar playlist with Lock-Screen controls!
 */
function triggerAutomaticAdhkarPlayback(
  category: 'morning' | 'evening' | 'after_prayer',
  prayerKey?: PrayerAlertKey
): void {
  const win = window as unknown as { __zahedAdhkarWorkspaceMounted?: boolean };
  if (win.__zahedAdhkarWorkspaceMounted) {
    window.dispatchEvent(
      new CustomEvent('zahed:auto-start-adhkar', {
        detail: { category, prayer: prayerKey },
      })
    );
  } else {
    void startBackgroundAdhkarPlaylist(category, prayerKey || 'fajr');
  }
}

/**
 * High-precision background-resilient worship scheduler:
 * 1. Uses an inline Blob Web Worker 1-second heartbeat (does NOT freeze in background tabs!).
 * 2. Activates silent background media keep-alive on first user gesture when enabled so Android/iOS
 *    keeps audio unlocked for Adhan -> Post-Adhan Dua -> Automatic Morning/Evening Adhkar.
 * 3. Fires Adhan on the exact displayed minute (:00s) and chains Sheikh Al-Shaarawi's Post-Adhan Dua
 *    immediately inside onended on the SAME unlocked audio element!
 * 4. Automatically launches Morning, Evening & Post-Prayer Adhkar in the background with real Sheikh voices!
 */
export const WorshipBackgroundScheduler: React.FC = () => {
  useEffect(() => {
    let worker: Worker | null = null;
    let workerUrl: string | null = null;
    let userHasInteracted = false;

    const warmOfficialTimings = () => {
      const now = new Date();
      const loc = loadSavedPrayerLocation();
      const prefs = loadWorshipPrefs();
      const ctx = resolveActivePrayerContext(loc, now);
      void syncOfficialPrayerTimesIfOnline(
        now,
        ctx.lat,
        ctx.lng,
        ctx.tzOffset,
        ctx.method,
        ctx.asrSchool
      );
      const isArLang = (document.documentElement.lang || 'ar').startsWith('ar');
      void refreshExistingWebPushScheduleIfSubscribed(loc, prefs, isArLang);
    };

    const syncKeepAlivePreference = () => {
      const prefs = loadWorshipPrefs();
      const loc = loadSavedPrayerLocation();
      const isArLang = (document.documentElement.lang || 'ar').startsWith('ar');
      void refreshExistingWebPushScheduleIfSubscribed(loc, prefs, isArLang);
      if (isNativeAndroidApk()) {
        void loadNativeAndroidBridge().then((b) =>
          b?.setNativeBackgroundAudioService(Boolean(prefs.backgroundAudioKeepAlive))
        );
      }
      if (!userHasInteracted) return;
      if (prefs.backgroundAudioKeepAlive) {
        void startBackgroundKeepAlive();
      } else {
        stopBackgroundKeepAlive();
      }
    };

    const logAppNotification = (entry: {
      id: string;
      title: string;
      body: string;
      prayerKey?: string;
      createdAt?: number;
    }) => {
      try {
        const key = 'zahed_recent_notifications_v1';
        const prevRaw = localStorage.getItem(key);
        const prev = prevRaw
          ? (JSON.parse(prevRaw) as Array<{
              id: string;
              title: string;
              body: string;
              prayerKey?: string;
              createdAt: number;
              read?: boolean;
            }>)
          : [];
        const nextItem = {
          id: entry.id,
          title: entry.title,
          body: entry.body,
          prayerKey: entry.prayerKey,
          createdAt: entry.createdAt || Date.now(),
          read: false,
        };
        const merged = [nextItem, ...prev.filter((x) => x.id !== nextItem.id)].slice(0, 20);
        localStorage.setItem(key, JSON.stringify(merged));
        window.dispatchEvent(new CustomEvent('zahed:notification-logged', { detail: nextItem }));
      } catch {
        // ignore storage errors
      }
    };

    const triggerAdhanFromNotificationTap = (prayerKeyRaw: string) => {
      const validKeys: PrayerAlertKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
      const prayerKey = validKeys.includes(prayerKeyRaw as PrayerAlertKey)
        ? (prayerKeyRaw as PrayerAlertKey)
        : 'fajr';
      const prefs = loadWorshipPrefs();
      const prayerAr = PRAYER_NAMES_AR[prayerKey];
      const title =
        prayerKey === 'fajr' ? 'حان الآن أذان الفجر' : `حان الآن أذان صلاة ${prayerAr}`;
      const body =
        prayerKey === 'fajr'
          ? 'الصلاة خير من النوم'
          : 'حيّ على الصلاة، حيّ على الفلاح';
      const id = `notif_tap_${prayerKey}_${Date.now()}`;
      logAppNotification({ id, title, body, prayerKey });
      emitWorshipBanner(id, title, body);

      const startPlayback = async () => {
        const res =
          prayerKey === 'fajr'
            ? await playFajrAdhanVoice(prefs.fajrAdhanVoiceId, {
                chainPostDua: prefs.postAdhanDuaAuto,
              })
            : await playAdhanVoice(prefs.adhanVoiceId, {
                chainPostDua: prefs.postAdhanDuaAuto,
                prayerLabelAr: prayerAr,
              });
        // If browser autoplay policy blocked cold-start audio, arm immediate 1-tap play anywhere on screen
        if (res === 'blocked') {
          emitWorshipBanner(
            `${id}_tap`,
            title,
            'اضغط في أي مكان على الشاشة لتشغيل صوت الأذان فوراً'
          );
          const resumeOnTap = () => {
            unlockWorshipBackgroundAudio();
            if (prayerKey === 'fajr') {
              void playFajrAdhanVoice(prefs.fajrAdhanVoiceId, {
                chainPostDua: prefs.postAdhanDuaAuto,
              });
            } else {
              void playAdhanVoice(prefs.adhanVoiceId, {
                chainPostDua: prefs.postAdhanDuaAuto,
                prayerLabelAr: prayerAr,
              });
            }
          };
          window.addEventListener('pointerdown', resumeOnTap, { once: true, passive: true });
        }
      };

      void startPlayback();
    };

    const checkSchedule = () => {
      const prefs = loadWorshipPrefs();
      const now = new Date();
      const todayStamp = getDayStamp(now);
      const fired = loadFiredMap(todayStamp);

      const loc = loadSavedPrayerLocation();
      const ctx = resolveActivePrayerContext(loc, now);
      const sched = calculatePrayerTimesOffline(
        now,
        ctx.lat,
        ctx.lng,
        ctx.tzOffset,
        ctx.method,
        ctx.asrSchool
      );

      // Exact seconds since midnight for sub-second accuracy on the displayed HH:MM (:00s)
      const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
      const WINDOW_SEC = 180; // 3-minute catch-up window if phone just woke from deep sleep

      const prayerMap: Record<PrayerAlertKey, number> = {
        fajr: sched.fajr,
        dhuhr: sched.dhuhr,
        asr: sched.asr,
        maghrib: sched.maghrib,
        isha: sched.isha,
      };

      (Object.keys(prayerMap) as PrayerAlertKey[]).forEach((prayerKey) => {
        const prayerDisplayMin = Math.round(prayerMap[prayerKey] * 60);
        const prayerTargetSec = prayerDisplayMin * 60;
        const prayerAr = PRAYER_NAMES_AR[prayerKey];
        const prayerEnabled = prefs.enabledPrayers[prayerKey] !== false;

        // 1A. Adhan time (exact :00 second + automatic Post-Adhan Dua chaining)
        const adhanEventId = `adhan_${prayerKey}`;
        if (
          prefs.adhanEnabled &&
          prayerEnabled &&
          !fired[adhanEventId] &&
          nowSec >= prayerTargetSec &&
          nowSec < prayerTargetSec + WINDOW_SEC
        ) {
          markEventFired(todayStamp, adhanEventId);
          const title =
            prayerKey === 'fajr' ? 'حان الآن أذان الفجر' : `حان الآن أذان صلاة ${prayerAr}`;
          const body =
            prayerKey === 'fajr'
              ? `الصلاة خير من النوم — ${ctx.cityLabelAr}`
              : `حيّ على الصلاة، حيّ على الفلاح — ${ctx.cityLabelAr}`;

          emitWorshipBanner(adhanEventId, title, body);
          triggerGentleVibration(prefs.vibrateEnabled, [200, 100, 200, 100, 300]);

          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(title, body, '/adhkar/prayer');
          }
          if (prayerKey === 'fajr') {
            void playFajrAdhanVoice(prefs.fajrAdhanVoiceId, {
              chainPostDua: prefs.postAdhanDuaAuto,
            });
          } else {
            void playAdhanVoice(prefs.adhanVoiceId, {
              chainPostDua: prefs.postAdhanDuaAuto,
              prayerLabelAr: prayerAr,
            });
          }
        }

        // 1B. Iqamah time (exact prayer minute + per-prayer offset)
        const iqamahOffsetMin = prefs.iqamahMinutes?.[prayerKey] ?? 15;
        const iqamahTargetSec = (prayerDisplayMin + iqamahOffsetMin) * 60;
        const iqamahEventId = `iqamah_${prayerKey}`;
        if (
          prayerEnabled &&
          prefs.iqamahMode !== 'silent' &&
          !fired[iqamahEventId] &&
          nowSec >= iqamahTargetSec &&
          nowSec < iqamahTargetSec + WINDOW_SEC
        ) {
          markEventFired(todayStamp, iqamahEventId);
          const title = `إقامة صلاة ${prayerAr}`;
          const body = `حان الآن موعد إقامة صلاة ${prayerAr} — قد قامت الصلاة`;
          emitWorshipBanner(iqamahEventId, title, body);
          triggerGentleVibration(prefs.vibrateEnabled, [140, 80, 140]);
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(title, body, '/adhkar/prayer');
          }
          void playIqamahVoice(prefs.iqamahVoiceId, prefs.iqamahMode, prayerAr);
        }

        // 1C. Post-Prayer Adhkar auto-playback (real Sheikh audio in background!)
        const postDelayMin = prefs.postPrayerAdhkarDelayMin ?? 12;
        const postTargetSec = (prayerDisplayMin + iqamahOffsetMin + postDelayMin) * 60;
        const postEventId = `post_prayer_${prayerKey}`;
        if (
          prayerEnabled &&
          prefs.postPrayerAdhkarAuto &&
          !fired[postEventId] &&
          nowSec >= postTargetSec &&
          nowSec < postTargetSec + WINDOW_SEC
        ) {
          markEventFired(todayStamp, postEventId);
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(
              `أذكار ما بعد صلاة ${prayerAr}`,
              `بدء التشغيل التلقائي لأذكار ما بعد صلاة ${prayerAr}`,
              '/adhkar/adhkar-daily'
            );
          }
          triggerAutomaticAdhkarPlayback('after_prayer', prayerKey);
        }
      });

      // 2. Scheduled Morning Adhkar (automatic real-Sheikh playback in background!)
      if (prefs.morningAdhkarMode !== 'off') {
        const morningTargetMin =
          prefs.morningAdhkarMode === 'auto_after_fajr'
            ? Math.round(sched.fajr * 60) + 35
            : parseHhMmToMinutes(prefs.morningAdhkarTime);
        const morningEventId = 'scheduled_morning_adhkar';
        if (
          morningTargetMin !== null &&
          !fired[morningEventId] &&
          nowSec >= morningTargetMin * 60 &&
          nowSec < morningTargetMin * 60 + WINDOW_SEC
        ) {
          markEventFired(todayStamp, morningEventId);
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(
              'حان الآن وقت أذكار الصباح',
              prefs.includeYasinInMorning
                ? 'بدء التشغيل التلقائي لأذكار الصباح وسورة يس في الخلفية'
                : 'بدء التشغيل التلقائي لأذكار الصباح الكاملة في الخلفية',
              '/adhkar/adhkar-daily'
            );
          }
          triggerAutomaticAdhkarPlayback('morning');
        }
      }

      // 3. Scheduled Evening Adhkar (automatic real-Sheikh playback in background!)
      if (prefs.eveningAdhkarMode !== 'off') {
        const eveningTargetMin =
          prefs.eveningAdhkarMode === 'auto_after_asr'
            ? Math.round(sched.asr * 60) + 30
            : prefs.eveningAdhkarMode === 'auto_after_isha'
            ? Math.round(sched.isha * 60) + 30
            : parseHhMmToMinutes(prefs.eveningAdhkarTime);
        const eveningEventId = 'scheduled_evening_adhkar';
        if (
          eveningTargetMin !== null &&
          !fired[eveningEventId] &&
          nowSec >= eveningTargetMin * 60 &&
          nowSec < eveningTargetMin * 60 + WINDOW_SEC
        ) {
          markEventFired(todayStamp, eveningEventId);
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(
              'حان الآن وقت أذكار المساء',
              'بدء التشغيل التلقائي لأذكار المساء الكاملة في الخلفية',
              '/adhkar/adhkar-daily'
            );
          }
          triggerAutomaticAdhkarPlayback('evening');
        }
      }

      // 4. RAMADAN & ACTIVE FASTING DAY AUTOMATION (All 30 days of Ramadan + «أنا صائم اليوم»)
      const fasting = getHijriFastingStatus(now, prefs.manualFastingTodayDate);
      if (fasting.isFastingDayActive) {
        const maghribTargetSec = Math.round(sched.maghrib * 60) * 60;
        const fajrTargetSec = Math.round(sched.fajr * 60) * 60;

        // 4A. Auto 10-Minute Pre-Maghrib Golden-Age Quran Recitation
        const preMaghribTargetSec = maghribTargetSec - 600; // 10 minutes before Maghrib
        const preMaghribEventId = 'ramadan_pre_maghrib_quran';
        if (
          prefs.ramadanPreMaghribEnabled &&
          !fired[preMaghribEventId] &&
          nowSec >= preMaghribTargetSec &&
          nowSec < maghribTargetSec - 30
        ) {
          markEventFired(todayStamp, preMaghribEventId);
          const track = pickPreMaghribTrack(prefs.ramadanPreMaghribMode);
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(
              'قرآن ما قبل المغرب — بقي ١٠ دقائق على الإفطار',
              `${track.titleAr} — ${track.reciterAr}`,
              '/adhkar/prayer'
            );
          }
          void playPreMaghribQuranTrack(track);
        }

        // 4B. Authentic Egyptian Radio «مدفع الإفطار.. اضرب!» right before Maghrib Adhan (-12s)
        const iftarCannonTargetSec = maghribTargetSec - 12;
        const iftarCannonEventId = 'ramadan_iftar_cannon';
        if (
          prefs.ramadanIftarCannonEnabled &&
          !fired[iftarCannonEventId] &&
          nowSec >= iftarCannonTargetSec &&
          nowSec < maghribTargetSec + 20
        ) {
          markEventFired(todayStamp, iftarCannonEventId);
          emitWorshipBanner(
            iftarCannonEventId,
            'مدفع الإفطار.. اضرب! 🌙',
            RAMADAN_IFTAR_DUA.textAr
          );
          triggerGentleVibration(prefs.vibrateEnabled, [260, 90, 320]);
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(
              'مدفع الإفطار.. اضرب! تقبّل الله صيامكم',
              RAMADAN_IFTAR_DUA.textAr,
              '/adhkar/prayer'
            );
          }
          void playIftarCannonAudio();
        }

        // 4C. Suhoor Reminder (45 min before Fajr)
        const suhoorTargetSec = Math.max(0, fajrTargetSec - 45 * 60);
        const suhoorEventId = 'ramadan_suhoor_reminder';
        if (
          prefs.ramadanSuhoorImsakEnabled &&
          !fired[suhoorEventId] &&
          nowSec >= suhoorTargetSec &&
          nowSec < suhoorTargetSec + WINDOW_SEC
        ) {
          markEventFired(todayStamp, suhoorEventId);
          emitWorshipBanner(
            suhoorEventId,
            'وقت السحور المبارك — تسحروا فإن في السحور بركة',
            'بقي ٤٥ دقيقة على أذان الفجر — لا تنسَ السحور ونية الصيام'
          );
          triggerGentleVibration(prefs.vibrateEnabled, [140, 80, 140]);
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(
              'حان وقت السحور المبارك 🌙',
              '«تسحروا فإن في السحور بركة» — بقي ٤٥ دقيقة على أذان الفجر',
              '/adhkar/prayer'
            );
          }
        }

        // 4D. Cairo Citadel «مدفع الإمساك» (10 min before Fajr)
        const imsakTargetSec = Math.max(0, fajrTargetSec - 10 * 60);
        const imsakEventId = 'ramadan_imsak_cannon';
        if (
          prefs.ramadanSuhoorImsakEnabled &&
          !fired[imsakEventId] &&
          nowSec >= imsakTargetSec &&
          nowSec < imsakTargetSec + WINDOW_SEC
        ) {
          markEventFired(todayStamp, imsakEventId);
          emitWorshipBanner(
            imsakEventId,
            'مدفع الإمساك — استعد لصلاة الفجر 🌙',
            'بقي ١٠ دقائق على أذان الفجر — أعانكم الله على صيام اليوم وقيامه'
          );
          triggerGentleVibration(prefs.vibrateEnabled, [220, 90, 220]);
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(
              'مدفع الإمساك — بقي ١٠ دقائق على الفجر',
              'استعد للإمساك وصلاة الفجر — تقبّل الله طاعتكم',
              '/adhkar/prayer'
            );
          }
          void playImsakCannonAudio();
        }
      }
    };

    const handleUserGestureUnlock = () => {
      userHasInteracted = true;
      unlockWorshipBackgroundAudio();
      syncKeepAlivePreference();
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkSchedule();
      }
    };

    const handleSwMessage = (ev: MessageEvent) => {
      const data = ev.data as {
        type?: string;
        prayerKey?: string;
        title?: string;
        body?: string;
      } | null;
      if (data?.type === 'TRIGGER_ADHAN_NOW' && data.prayerKey) {
        triggerAdhanFromNotificationTap(data.prayerKey);
        return;
      }
      if (data?.type === 'ZAHED_PUSH_RECEIVED') {
        logAppNotification({
          id: `push_${Date.now()}`,
          title: data.title || 'موسوعة الزاهد الإسلامية',
          body: data.body || 'تنبيه جديد',
          prayerKey: data.prayerKey,
        });
        if (data.prayerKey && loadWorshipPrefs().adhanEnabled) {
          triggerAdhanFromNotificationTap(data.prayerKey);
        }
      }
    };

    // If user opened the PWA by tapping a background Prayer Notification (?triggerAdhan=...)
    try {
      const params = new URLSearchParams(window.location.search);
      const tappedPrayer = params.get('triggerAdhan');
      if (tappedPrayer) {
        params.delete('triggerAdhan');
        const nextSearch = params.toString();
        const cleanUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
        window.history.replaceState({}, '', cleanUrl);
        window.setTimeout(() => triggerAdhanFromNotificationTap(tappedPrayer), 450);
      }
    } catch {
      // ignore
    }

    warmOfficialTimings();
    window.addEventListener('pointerdown', handleUserGestureUnlock, { once: true, passive: true });
    window.addEventListener('keydown', handleUserGestureUnlock, { once: true, passive: true });
    window.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('zahed:prayer-location-changed', warmOfficialTimings);
    window.addEventListener('zahed:worship-prefs-changed', syncKeepAlivePreference);
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', handleSwMessage);
    }

    // Inline Blob Web Worker 1-second heartbeat (immune to main-thread background tab throttling!)
    try {
      const workerCode = `
        let timer = setInterval(() => self.postMessage('tick'), 1000);
        self.onmessage = (e) => { if (e.data === 'stop') clearInterval(timer); };
      `;
      const blob = new Blob([workerCode], { type: 'application/javascript' });
      workerUrl = URL.createObjectURL(blob);
      worker = new Worker(workerUrl);
      worker.onmessage = () => checkSchedule();
    } catch {
      worker = null;
    }

    let cleanupNativeBridge: (() => void) | null = null;
    if (isNativeAndroidApk()) {
      void loadNativeAndroidBridge().then((b) => {
        if (!b) return;
        if (loadWorshipPrefs().backgroundAudioKeepAlive) {
          void b.setNativeBackgroundAudioService(true);
        }
        void b
          .initNativeAndroidBridgeListeners({
            onNotificationTapped: ({ kind, prayerKey, route }) => {
              if (route) {
                window.dispatchEvent(new CustomEvent('zahed:native-navigate', { detail: { route } }));
              }
              if (kind === 'adhan' && prayerKey) {
                triggerAdhanFromNotificationTap(prayerKey);
              } else if (kind === 'morning_adhkar') {
                triggerAutomaticAdhkarPlayback('morning');
              } else if (kind === 'evening_adhkar') {
                triggerAutomaticAdhkarPlayback('evening');
              } else if (kind === 'post_prayer_adhkar') {
                const validKeys: PrayerAlertKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
                const pk = validKeys.includes(prayerKey as PrayerAlertKey)
                  ? (prayerKey as PrayerAlertKey)
                  : 'fajr';
                triggerAutomaticAdhkarPlayback('after_prayer', pk);
              }
            },
            onNativeRouteRequested: (route) => {
              window.dispatchEvent(new CustomEvent('zahed:native-navigate', { detail: { route } }));
            },
            onAppResumed: () => {
              warmOfficialTimings();
              checkSchedule();
            },
          })
          .then((cleanup) => {
            cleanupNativeBridge = cleanup;
          });
      });
    }

    // Main-thread fallback ticker (runs alongside or if Worker is blocked)
    const intervalId = window.setInterval(checkSchedule, worker ? 15000 : 1000);
    const bootTimer = window.setTimeout(checkSchedule, 1200);

    return () => {
      if (cleanupNativeBridge) {
        cleanupNativeBridge();
      }
      if (worker) {
        try {
          worker.postMessage('stop');
          worker.terminate();
        } catch {
          // ignore
        }
      }
      if (workerUrl) {
        try {
          URL.revokeObjectURL(workerUrl);
        } catch {
          // ignore
        }
      }
      window.clearInterval(intervalId);
      window.clearTimeout(bootTimer);
      window.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('zahed:prayer-location-changed', warmOfficialTimings);
      window.removeEventListener('zahed:worship-prefs-changed', syncKeepAlivePreference);
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', handleSwMessage);
      }
    };
  }, []);

  return null;
};
