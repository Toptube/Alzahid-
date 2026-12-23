import React, { useEffect } from 'react';
import {
  calculatePrayerTimesOffline,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
  syncOfficialPrayerTimesIfOnline,
} from '../../lib/prayerTimesService';
import {
  loadWorshipPrefs,
  playAdhanVoice,
  playFajrAdhanVoice,
  playHumanArabicAnnouncement,
  playIqamahVoice,
  showWorshipBackgroundNotification,
  unlockAudioContext,
  type PrayerAlertKey,
} from '../../lib/worshipAudioEngine';

const FIRED_EVENTS_KEY = 'zahed_fired_worship_events_v1';

const PRAYER_NAMES_AR: Record<PrayerAlertKey, string> = {
  fajr: 'الفجر',
  dhuhr: 'الظهر',
  asr: 'العصر',
  maghrib: 'المغرب',
  isha: 'العشاء',
};

function getDayStamp(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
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

/**
 * High-precision 1-second headless worship scheduler:
 * 1. Syncs exact official Egyptian Survey / Umm al-Qura / MWL / ISNA prayer times when online.
 * 2. Fires Adhan on the EXACT displayed minute (:00 seconds) — zero 1-minute lag!
 * 3. Automatically chains Sheikh Al-Shaarawi's Post-Adhan Dua right after every Adhan finishes!
 * 4. Fires Iqamah (Muezzin / Warm Human Voice / Silent) & Post-Prayer / Morning / Evening Adhkar.
 * 5. Unlocks AudioContext on first user gesture and re-checks on visibilitychange when returning from background.
 */
export const WorshipBackgroundScheduler: React.FC = () => {
  useEffect(() => {
    const warmOfficialTimings = () => {
      const now = new Date();
      const loc = loadSavedPrayerLocation();
      const ctx = resolveActivePrayerContext(loc, now);
      void syncOfficialPrayerTimesIfOnline(
        now,
        ctx.lat,
        ctx.lng,
        ctx.tzOffset,
        ctx.method,
        ctx.asrSchool
      );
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
      const WINDOW_SEC = 90; // 90s catch-up window if device just woke from sleep

      const prayerMap: Record<PrayerAlertKey, number> = {
        fajr: sched.fajr,
        dhuhr: sched.dhuhr,
        asr: sched.asr,
        maghrib: sched.maghrib,
        isha: sched.isha,
      };

      (Object.keys(prayerMap) as PrayerAlertKey[]).forEach((prayerKey) => {
        // Align strictly with the exact displayed rounded minute (HH:MM:00)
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
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(
              prayerKey === 'fajr' ? 'حان الآن أذان الفجر' : `حان الآن أذان صلاة ${prayerAr}`,
              prayerKey === 'fajr'
                ? 'الصلاة خير من النوم — حيّ على الصلاة'
                : `حيّ على الصلاة، حيّ على الفلاح (${ctx.cityLabelAr})`,
              '/adhkar/prayer'
            );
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
          if (prefs.backgroundNotificationsEnabled) {
            void showWorshipBackgroundNotification(
              `إقامة صلاة ${prayerAr}`,
              `حان الآن موعد إقامة صلاة ${prayerAr} — قد قامت الصلاة`,
              '/adhkar/prayer'
            );
          }
          void playIqamahVoice(prefs.iqamahVoiceId, prefs.iqamahMode, prayerAr);
        }

        // 1C. Post-Prayer Adhkar alert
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
              `اضغط لفتح أذكار ما بعد صلاة ${prayerAr} والتسبيح`,
              '/adhkar/adhkar-daily'
            );
          }
          void playHumanArabicAnnouncement(`حان الآن وقت أذكار ما بعد صلاة ${prayerAr}.`);
          window.dispatchEvent(
            new CustomEvent('zahed:auto-start-adhkar', {
              detail: { category: 'after_prayer', prayer: prayerKey },
            })
          );
        }
      });

      // 2. Scheduled Morning Adhkar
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
                ? 'ابدأ يومك بحصن المسلم وأذكار الصباح وسورة يس'
                : 'ابدأ يومك بحصن المسلم وأذكار الصباح الكاملة',
              '/adhkar/adhkar-daily'
            );
          }
          void playHumanArabicAnnouncement('صباح الخير والبركة، حان الآن وقت أذكار الصباح.');
          window.dispatchEvent(
            new CustomEvent('zahed:auto-start-adhkar', { detail: { category: 'morning' } })
          );
        }
      }

      // 3. Scheduled Evening Adhkar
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
              'حصّن نفسك وأهلك بأذكار المساء الكاملة',
              '/adhkar/adhkar-daily'
            );
          }
          void playHumanArabicAnnouncement('مساء الطمأنينة والسكينة، حان الآن وقت أذكار المساء.');
          window.dispatchEvent(
            new CustomEvent('zahed:auto-start-adhkar', { detail: { category: 'evening' } })
          );
        }
      }
    };

    const handleUserGestureUnlock = () => {
      unlockAudioContext();
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkSchedule();
      }
    };

    warmOfficialTimings();
    window.addEventListener('pointerdown', handleUserGestureUnlock, { once: true, passive: true });
    window.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('zahed:prayer-location-changed', warmOfficialTimings);

    // 1-second exact ticker so Adhan fires right at :00 seconds!
    const intervalId = window.setInterval(checkSchedule, 1000);
    const bootTimer = window.setTimeout(checkSchedule, 1500);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(bootTimer);
      window.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('zahed:prayer-location-changed', warmOfficialTimings);
    };
  }, []);

  return null;
};
