import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BellRing, Volume2, VolumeX, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  calculatePrayerTimesOffline,
  getDatePartsInOffset,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
  type SavedPrayerLocation,
} from '../lib/prayerTimesService';
import { getTodayKey, loadDailyTasksState, type DailyTasksState } from '../lib/dailyTasksService';
import {
  getTodayHijriNotification,
  loadHijriNotifsEnabled,
} from '../lib/hijriCalendarService';
import { getHadithOfTheDay } from '../data/hadithCuratedData';
import { getAsmaOfTheDay } from '../data/asmaUlHusnaData';
import { getTodayFastingContext, loadFastingTrackerState } from '../lib/fastingTrackerService';
import { getDueHifzReviews, loadHifzProgress } from './quran/QuranMemorizationTrainer';
import type { AppLocale } from '../i18n/languages';
import { WORKSPACE_LOCALES } from '../i18n/workspaceLocales';
import {
  loadWorshipPrefs,
  playAdhanVoice,
  playReminderMelody,
  stopAdhanAudio,
  subscribeAdhanPlaying,
  triggerGentleVibration,
  type PrayerAlertKey,
  type WorshipPreferences,
} from '../lib/worshipAudioEngine';

const FIRED_ALERTS_KEY = 'zahed_fired_alerts_v1';

const PRAYER_LABELS: Record<PrayerAlertKey, { ar: string; en: string }> = {
  fajr: { ar: 'الفجر', en: 'Fajr' },
  dhuhr: { ar: 'الظهر', en: 'Dhuhr' },
  asr: { ar: 'العصر', en: 'Asr' },
  maghrib: { ar: 'المغرب', en: 'Maghrib' },
  isha: { ar: 'العشاء', en: 'Isha' },
};

function hasAlertFired(id: string): boolean {
  try {
    const raw = localStorage.getItem(FIRED_ALERTS_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { day?: string; ids?: string[] };
    if (parsed.day !== getTodayKey()) return false;
    return Array.isArray(parsed.ids) && parsed.ids.includes(id);
  } catch {
    return false;
  }
}

function markAlertFired(id: string): void {
  const today = getTodayKey();
  try {
    const raw = localStorage.getItem(FIRED_ALERTS_KEY);
    let ids: string[] = [];
    if (raw) {
      const parsed = JSON.parse(raw) as { day?: string; ids?: string[] };
      if (parsed.day === today && Array.isArray(parsed.ids)) {
        ids = parsed.ids;
      }
    }
    if (!ids.includes(id)) {
      ids.push(id);
      localStorage.setItem(FIRED_ALERTS_KEY, JSON.stringify({ day: today, ids }));
    }
  } catch {
    // ignore
  }
}

export async function showSystemNotification(
  title: string,
  body: string,
  tag: string
): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;

  const options: NotificationOptions & { vibrate?: number[]; renotify?: boolean } = {
    body,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag,
    dir: 'rtl',
    requireInteraction: true,
    silent: false,
    vibrate: [200, 100, 200, 100, 300],
  };

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, options);
        return true;
      }
    }
    new Notification(title, options);
    return true;
  } catch {
    try {
      new Notification(title, { body, icon: '/pwa-192x192.png', tag });
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * Schedules experimental Notification Triggers (TimestampTrigger) on supported mobile Chromium PWAs
 * so OS-level notifications can fire even while the app is closed.
 */
export async function syncScheduledSystemNotifications(
  prefs: WorshipPreferences,
  loc: SavedPrayerLocation,
  lang: 'ar' | 'en'
): Promise<void> {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted' || !prefs.adhanEnabled) return;

  const TriggerCtor = (window as unknown as { TimestampTrigger?: new (ts: number) => unknown })
    .TimestampTrigger;
  if (!TriggerCtor || !('serviceWorker' in navigator)) return;

  try {
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg || typeof reg.showNotification !== 'function') return;

    const now = new Date();
    const ctx = resolveActivePrayerContext(loc, now);
    const schedule = calculatePrayerTimesOffline(
      now,
      ctx.lat,
      ctx.lng,
      ctx.tzOffset,
      ctx.method,
      ctx.asrSchool
    );
    const { hoursFloat: nowHours } = getDatePartsInOffset(now, ctx.tzOffset);

    const keys: PrayerAlertKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    for (const k of keys) {
      if (!prefs.enabledPrayers[k]) continue;
      const diffHours = schedule[k] - nowHours;
      if (diffHours <= 0.01) continue;

      const fireAtMs = Date.now() + Math.round(diffHours * 3600 * 1000);
      const label = lang === 'ar' ? PRAYER_LABELS[k].ar : PRAYER_LABELS[k].en;

      await reg.showNotification(
        lang === 'ar' ? `حان الآن موعد أذان ${label}` : `Time for ${label} Prayer`,
        {
          body:
            lang === 'ar'
              ? `حيّ على الصلاة — ${ctx.cityLabelAr}`
              : `It is time for ${label} — ${ctx.cityLabelEn}`,
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          tag: `zahed-scheduled-adhan-${k}-${getTodayKey()}`,
          showTrigger: new TriggerCtor(fireAtMs),
        } as NotificationOptions
      );
    }
  } catch {
    // TimestampTrigger not supported on this browser — active scheduler handles it gracefully
  }
}

export function buildDailyReflectionPayload(locale: AppLocale, now: Date = new Date()): {
  title: string;
  body: string;
} {
  const isAr = locale === 'ar';
  const copy = WORKSPACE_LOCALES[locale].dailyReminder;
  const hadith = getHadithOfTheDay(now);
  const asma = getAsmaOfTheDay(now);
  const body = isAr
    ? `${copy.asmaPrefix}: «${asma.arabic}» (${asma.meaningAr}) · ${copy.hadithPrefix}: ${hadith.titleAr}`
    : `${copy.asmaPrefix}: ${asma.arabic} (${asma.transliteration}) · ${copy.hadithPrefix}: ${hadith.titleEn}`;
  return { title: copy.notifTitle, body };
}

export async function triggerDailyReflectionNotification(locale: AppLocale): Promise<boolean> {
  const payload = buildDailyReflectionPayload(locale, new Date());
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('zahed:daily-reflection-banner', { detail: payload }));
  }
  return showSystemNotification(payload.title, payload.body, `zahed-daily-reflection-${getTodayKey()}`);
}

interface ActiveBanner {
  id: string;
  kind: 'adhan' | 'pre_prayer' | 'task' | 'hijri' | 'reflection';
  title: string;
  subtitle: string;
}

export const WorshipGlobalScheduler: React.FC = () => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';

  const [prefs, setPrefs] = useState<WorshipPreferences>(() => loadWorshipPrefs());
  const [loc, setLoc] = useState<SavedPrayerLocation>(() => loadSavedPrayerLocation());
  const [tasksState, setTasksState] = useState<DailyTasksState>(() => loadDailyTasksState());
  const [banner, setBanner] = useState<ActiveBanner | null>(null);
  const [adhanPlaying, setAdhanPlaying] = useState<boolean>(false);

  const prefsRef = useRef(prefs);
  const locRef = useRef(loc);
  const tasksRef = useRef(tasksState);
  prefsRef.current = prefs;
  locRef.current = loc;
  tasksRef.current = tasksState;

  useEffect(() => {
    const unsubAudio = subscribeAdhanPlaying(setAdhanPlaying);
    const onPrefs = () => setPrefs(loadWorshipPrefs());
    const onLoc = () => setLoc(loadSavedPrayerLocation());
    const onTasks = () => setTasksState(loadDailyTasksState());
    const onReflectionBanner = (ev: Event) => {
      const detail = (ev as CustomEvent<{ title: string; body: string }>).detail;
      if (detail?.title) {
        setBanner({
          id: `reflection_preview_${Date.now()}`,
          kind: 'reflection',
          title: detail.title,
          subtitle: detail.body,
        });
      }
    };

    window.addEventListener('zahed:worship-prefs-changed', onPrefs);
    window.addEventListener('zahed:prayer-location-changed', onLoc);
    window.addEventListener('zahed:tasks-changed', onTasks);
    window.addEventListener('zahed:daily-reflection-banner', onReflectionBanner);
    window.addEventListener('storage', onPrefs);
    window.addEventListener('storage', onLoc);
    window.addEventListener('storage', onTasks);

    return () => {
      unsubAudio();
      window.removeEventListener('zahed:worship-prefs-changed', onPrefs);
      window.removeEventListener('zahed:prayer-location-changed', onLoc);
      window.removeEventListener('zahed:tasks-changed', onTasks);
      window.removeEventListener('zahed:daily-reflection-banner', onReflectionBanner);
      window.removeEventListener('storage', onPrefs);
      window.removeEventListener('storage', onLoc);
      window.removeEventListener('storage', onTasks);
    };
  }, []);

  // Keep TimestampTrigger scheduled notifications synced when supported
  useEffect(() => {
    syncScheduledSystemNotifications(prefs, loc, lang).catch(() => {});
  }, [prefs, loc, lang]);

  const checkSchedulesNow = useCallback(() => {
    const now = new Date();
    const curPrefs = prefsRef.current;
    const curLoc = locRef.current;
    const curTasks = tasksRef.current;

    // 1. Check Prayer Adhan & Pre-Prayer Reminders
    if (curPrefs.adhanEnabled) {
      const ctx = resolveActivePrayerContext(curLoc, now);
      const schedule = calculatePrayerTimesOffline(
        now,
        ctx.lat,
        ctx.lng,
        ctx.tzOffset,
        ctx.method,
        ctx.asrSchool
      );
      const { hoursFloat: nowHours } = getDatePartsInOffset(now, ctx.tzOffset);
      const keys: PrayerAlertKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

      for (const k of keys) {
        if (!curPrefs.enabledPrayers[k]) continue;

        const diffMinutes = (nowHours - schedule[k]) * 60;
        // Exact Adhan window: within 0 .. +1.5 minutes of prayer time
        if (diffMinutes >= 0 && diffMinutes < 1.5) {
          const alertId = `adhan_${k}`;
          if (!hasAlertFired(alertId)) {
            markAlertFired(alertId);
            const label = isAr ? PRAYER_LABELS[k].ar : PRAYER_LABELS[k].en;
            const title = isAr ? `حان الآن موعد أذان ${label}` : `Time for ${label} Adhan`;
            const subtitle = isAr
              ? `حيّ على الصلاة — ${ctx.cityLabelAr}`
              : `Prayer time in ${ctx.cityLabelEn}`;

            setBanner({ id: alertId, kind: 'adhan', title, subtitle });
            triggerGentleVibration(curPrefs.vibrateEnabled, [200, 100, 200, 100, 300]);
            playAdhanVoice(curPrefs.adhanVoiceId).catch(() => {});
            showSystemNotification(title, subtitle, `zahed-adhan-${k}`).catch(() => {});
          }
        }

        // Pre-prayer reminder window
        if (curPrefs.prePrayerMinutes > 0) {
          const minsUntil = (schedule[k] - nowHours) * 60;
          if (minsUntil <= curPrefs.prePrayerMinutes && minsUntil > curPrefs.prePrayerMinutes - 1.5) {
            const preId = `pre_${k}_${curPrefs.prePrayerMinutes}`;
            if (!hasAlertFired(preId)) {
              markAlertFired(preId);
              const label = isAr ? PRAYER_LABELS[k].ar : PRAYER_LABELS[k].en;
              const title = isAr
                ? `اقترب موعد صلاة ${label}`
                : `${label} Prayer Approaching`;
              const subtitle = isAr
                ? `متبقي ${curPrefs.prePrayerMinutes} دقائق — استعد للوضوء والصلاة`
                : `${curPrefs.prePrayerMinutes} minutes remaining`;

              setBanner({ id: preId, kind: 'pre_prayer', title, subtitle });
              triggerGentleVibration(curPrefs.vibrateEnabled, [120, 80, 120]);
              if (curPrefs.soundEnabled) playReminderMelody();
              showSystemNotification(title, subtitle, `zahed-pre-${k}`).catch(() => {});
            }
          }
        }
      }
    }

    // 2. Check Daily Worship Task Reminders (local device HH:MM)
    if (curPrefs.taskRemindersEnabled) {
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentHHMM = `${hh}:${mm}`;

      for (const task of curTasks.tasks) {
        if (task.done || !task.reminderTime) continue;
        if (task.reminderTime === currentHHMM) {
          const tAlertId = `task_${task.id}_${currentHHMM}`;
          if (!hasAlertFired(tAlertId)) {
            markAlertFired(tAlertId);
            const title = isAr ? 'تذكير بمهمتك اليومية' : 'Daily Worship Task Reminder';
            const subtitle = isAr ? task.titleAr : task.titleEn || task.titleAr;

            setBanner({ id: tAlertId, kind: 'task', title, subtitle });
            triggerGentleVibration(curPrefs.vibrateEnabled, [100, 60, 100]);
            if (curPrefs.soundEnabled) playReminderMelody();
            showSystemNotification(title, subtitle, `zahed-task-${task.id}`).catch(() => {});
          }
        }
      }
    }

    // 3. Automatic Hijri Seasonal Occasions & White Days Greeting (Rajab, Sha'ban, Ramadan, etc.)
    if (loadHijriNotifsEnabled()) {
      const todayHijriAlert = getTodayHijriNotification(now);
      if (todayHijriAlert && !hasAlertFired(todayHijriAlert.id)) {
        markAlertFired(todayHijriAlert.id);
        const title = isAr ? todayHijriAlert.titleAr : todayHijriAlert.titleEn;
        const subtitle = isAr ? todayHijriAlert.bodyAr : todayHijriAlert.bodyEn;
        setBanner({ id: todayHijriAlert.id, kind: 'hijri', title, subtitle });
        showSystemNotification(title, subtitle, todayHijriAlert.id).catch(() => {});
      }
    }

    // 4. Smart Daily Reflection Reminder (Hadith of the Day + Name of Allah of the Day, once/day >= 08:00)
    if (
      curPrefs.dailyReflectionNotifs &&
      now.getHours() >= 8 &&
      typeof Notification !== 'undefined' &&
      Notification.permission === 'granted' &&
      !hasAlertFired('daily_reflection_v1')
    ) {
      markAlertFired('daily_reflection_v1');
      const payload = buildDailyReflectionPayload(locale, now);
      showSystemNotification(payload.title, payload.body, `zahed-daily-reflection-${getTodayKey()}`).catch(() => {});
    }

    // 5. Voluntary & Ramadan Fasting Suhoor (45 min before Fajr) & Iftar (at Maghrib) Reminders
    // ONLY fires on actual fasting days (Ramadan, Shawwal 6, 1st Rajab, Arafah/Ashura, White Days, or user's opted-in Mon/Thu / logged fast)
    const fastingState = loadFastingTrackerState();
    const fastingCtx = getTodayFastingContext(fastingState, now);
    if (
      fastingCtx.isFastingDay &&
      (fastingState.suhoorAlertEnabled || fastingState.iftarAlertEnabled)
    ) {
      const ctx = resolveActivePrayerContext(curLoc, now);
      const schedule = calculatePrayerTimesOffline(
        now,
        ctx.lat,
        ctx.lng,
        ctx.tzOffset,
        ctx.method,
        ctx.asrSchool
      );
      const { hoursFloat: nowHours } = getDatePartsInOffset(now, ctx.tzOffset);

      if (fastingState.suhoorAlertEnabled) {
        const minsBeforeFajr = (schedule.fajr - nowHours) * 60;
        if (minsBeforeFajr <= 45 && minsBeforeFajr > 43.5 && !hasAlertFired('fasting_suhoor_v1')) {
          markAlertFired('fasting_suhoor_v1');
          const title = isAr
            ? `تذكير السحور — ${fastingCtx.reasonAr}`
            : `Suhoor Reminder — ${fastingCtx.reasonEn}`;
          const subtitle = isAr
            ? '«تسحّروا فإن في السحور بركة» — متبقي ٤٥ دقيقة على أذان الفجر.'
            : '45 minutes remaining before Fajr — take your Suhoor meal.';
          setBanner({ id: 'fasting_suhoor_v1', kind: 'hijri', title, subtitle });
          if (curPrefs.soundEnabled) playReminderMelody();
          showSystemNotification(title, subtitle, `zahed-suhoor-${getTodayKey()}`).catch(() => {});
        }
      }

      if (fastingState.iftarAlertEnabled) {
        const minsAfterMaghrib = (nowHours - schedule.maghrib) * 60;
        if (minsAfterMaghrib >= 0 && minsAfterMaghrib < 1.5 && !hasAlertFired('fasting_iftar_v1')) {
          markAlertFired('fasting_iftar_v1');
          const title = isAr
            ? `حان وقت الإفطار (${fastingCtx.reasonAr}) — تقبّل الله صيامك`
            : `Time for Iftar (${fastingCtx.reasonEn}) — May Allah Accept Your Fast`;
          const subtitle = isAr
            ? '«ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله»'
            : '"The thirst has gone, the veins are moistened, and the reward is assured, if Allah wills."';
          setBanner({ id: 'fasting_iftar_v1', kind: 'hijri', title, subtitle });
          showSystemNotification(title, subtitle, `zahed-iftar-${getTodayKey()}`).catch(() => {});
        }
      }
    }

    // 6. Spaced-Repetition Quran Hifz Due-Review Reminder (once/day >= 09:00)
    const hifzState = loadHifzProgress();
    if (
      hifzState.remindersEnabled !== false &&
      now.getHours() >= 9 &&
      !hasAlertFired('hifz_spaced_review_v1')
    ) {
      const due = getDueHifzReviews(hifzState, now);
      if (due.length > 0) {
        markAlertFired('hifz_spaced_review_v1');
        const title = isAr ? 'تذكير المراجعة المتباعدة للقرآن الكريم' : 'Quran Hifz Spaced-Repetition Review';
        const subtitle = isAr
          ? `لديك ${due.length} آيات مستحقة للمراجعة والتثبيت اليوم داخل «مدرّب الحفظ».`
          : `You have ${due.length} memorized verses scheduled for review today in the Hifz Trainer.`;
        setBanner({ id: 'hifz_spaced_review_v1', kind: 'task', title, subtitle });
        showSystemNotification(title, subtitle, `zahed-hifz-${getTodayKey()}`).catch(() => {});
      }
    }
  }, [isAr, locale]);

  useEffect(() => {
    checkSchedulesNow();
    const intervalId = window.setInterval(checkSchedulesNow, 15000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkSchedulesNow();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [checkSchedulesNow]);

  if (!banner && !adhanPlaying) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 sm:top-20 inset-x-3 sm:inset-x-auto sm:end-5 z-[95] sm:w-[380px] rounded-2xl border border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 shadow-2xl flex items-start gap-3"
    >
      <div className="w-10 h-10 rounded-xl bg-[var(--zahed-gold)]/20 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
        {adhanPlaying ? (
          <Volume2 className="w-5 h-5 animate-pulse" />
        ) : (
          <BellRing className="w-5 h-5" />
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="font-editorial text-sm sm:text-base font-bold leading-snug">
          {banner?.title || (isAr ? 'جاري تشغيل الأذان...' : 'Adhan Playing...')}
        </div>
        {banner?.subtitle && (
          <p className="text-xs text-[var(--zahed-ivory)]/85 leading-relaxed">
            {banner.subtitle}
          </p>
        )}

        <div className="pt-1.5 flex items-center gap-2">
          {adhanPlaying && (
            <button
              type="button"
              onClick={() => stopAdhanAudio()}
              className="h-8 px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>{isAr ? 'إيقاف الصوت' : 'Stop Adhan'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              stopAdhanAudio();
              setBanner(null);
            }}
            className="h-8 px-3 rounded-lg border border-white/25 text-xs font-semibold text-white/90 hover:bg-white/10 cursor-pointer"
          >
            {isAr ? 'إغلاق' : 'Dismiss'}
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          stopAdhanAudio();
          setBanner(null);
        }}
        aria-label={isAr ? 'إغلاق' : 'Close'}
        className="w-7 h-7 rounded-lg hover:bg-white/10 inline-flex items-center justify-center shrink-0 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
