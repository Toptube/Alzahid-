import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BatteryCharging,
  Bell,
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Fingerprint,
  Loader2,
  LocateFixed,
  MapPin,
  MessageSquareQuote,
  Mic,
  PictureInPicture2,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useContainedScroll } from '../hooks/useContainedScroll';
import { isRunningInIframe } from '../hooks/useLiveCompass';
import {
  disableBiometricLogin,
  getBiometricWantedPreference,
  isBiometricEnabledOnDevice,
  isBiometricSupported,
  registerBiometricForAccount,
  setBiometricWantedPreference,
} from '../lib/biometricAuthService';
import { ZahedSwitch } from './common/ZahedSwitch';
import { enableBackgroundWorkerAndNotifications } from '../lib/backgroundWorkerService';
import {
  CALC_METHODS,
  detectUserLocationSmart,
  loadSavedPrayerLocation,
  PRAYER_CITIES,
  resolveActivePrayerContext,
  savePrayerLocation,
  type CalcMethodId,
  type SavedPrayerLocation,
} from '../lib/prayerTimesService';
import {
  cacheAdhanVoiceOffline,
  loadWorshipPrefs,
  playBeadTick,
  playCompletionChime,
  requestWorshipWakeLock,
  saveWorshipPrefs,
  startBackgroundKeepAlive,
  unlockWorshipBackgroundAudio,
} from '../lib/worshipAudioEngine';
import {
  acquireSharedMicStream,
  getMicrophonePermissionState,
  muteSharedMicStream,
} from '../lib/persistentMic';
import { showSystemNotification } from './WorshipGlobalScheduler';
import {
  download30DayPrayerCalendarIcs,
  subscribeDeviceToPrayerWebPush,
} from '../lib/offlinePrayerScheduleSync';
import { requestFcmPermissionAndSyncToken } from '../lib/fcmNotificationService';
import {
  loadZahidOrbPrefs,
  openZahidDesktopMiniWindow,
  saveZahidOrbPrefs,
  supportsDesktopFloatingOrb,
  type ZahidOrbPrefs,
} from '../lib/zahidOrbSettings';
import {
  getNativeAndroidStatus,
  isNativeAndroidApk,
  openNativeOemBatterySettings,
  requestAllNativeRuntimePermissions,
  requestNativeBatteryExemption,
  requestNativeExactAlarmPermission,
  requestNativeOverlayPermission,
  setNativeBackgroundAudioService,
  setNativeFloatingJewel,
  syncAllNativeAndroidWorshipAlerts,
  type NativeAndroidStatus,
} from '../lib/nativeAndroidAdhanBridge';
import {
  loadGentleScreenDhikrPrefs,
  saveGentleScreenDhikrPrefs,
  triggerGentleScreenDhikrPreview,
  type GentleDhikrInterval,
  type GentleScreenDhikrPrefs,
} from '../lib/gentleScreenDhikrService';

const ONBOARDING_STORAGE_KEY = 'zahed_onboarding_done_v1';
const POST_LOGIN_PERMS_KEY = 'zahed_post_login_perms_done_v1';

type StepStatus = 'idle' | 'working' | 'done' | 'limited';

interface DeviceOrientationWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export function openPermissionsSetupWizard(): void {
  if (typeof window !== 'undefined') {
    (window as unknown as { __zahedPendingPermissionsOpen?: boolean }).__zahedPendingPermissionsOpen = true;
    window.dispatchEvent(new CustomEvent('zahed:open-permissions-setup'));
  }
}

/**
 * Single Unified App Permissions Center ("الأذونات"):
 * Consolidates ALL app permissions cleanly into 4 sleek cards (zero clutter, zero duplicate settings):
 * 1. Location, GPS Auto-Lock, Live Qibla Compass & Prayer Calculation Method
 * 2. Adhan, Iqamah, Morning/Evening Adhkar Alerts & Background / Lock-Screen Audio
 * 3. Microphone (Quran Recitation & Voice Recording)
 * 4. Biometric Quick Sign-In
 */
export const WorshipOnboardingModal: React.FC = () => {
  const { lang, navigate } = useApp();
  const { user, profile } = useAuth();
  const isAr = lang === 'ar';
  const inIframe = isRunningInIframe();

  const [open, setOpen] = useState(false);
  const [busyAll, setBusyAll] = useState(false);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useBodyScrollLock(open);
  useContainedScroll(scrollBodyRef, open);

  // 0. «جوهرة الزاهد» Floating Orb & Gentle Screen Adhkar Preferences
  const [orbPrefs, setOrbPrefs] = useState<ZahidOrbPrefs>(() => loadZahidOrbPrefs());
  const [gentleDhikrPrefs, setGentleDhikrPrefs] = useState<GentleScreenDhikrPrefs>(() =>
    loadGentleScreenDhikrPrefs()
  );
  const [desktopPipNote, setDesktopPipNote] = useState<string | null>(null);
  const canUseDesktopPip = supportsDesktopFloatingOrb();

  const updateOrbPrefs = (patch: Partial<ZahidOrbPrefs>) => {
    const next: ZahidOrbPrefs = { ...orbPrefs, ...patch };
    setOrbPrefs(next);
    saveZahidOrbPrefs(next);
  };

  const updateGentleDhikrPrefs = (patch: Partial<GentleScreenDhikrPrefs>) => {
    const next: GentleScreenDhikrPrefs = { ...gentleDhikrPrefs, ...patch };
    setGentleDhikrPrefs(next);
    saveGentleScreenDhikrPrefs(next);
  };

  // 1. Unified Location + GPS + Compass + Calculation Method
  const [loc, setLoc] = useState<SavedPrayerLocation>(() => loadSavedPrayerLocation());
  const [locStatus, setLocStatus] = useState<StepStatus>('idle');
  const [locDetail, setLocDetail] = useState<string>('');
  const [locationDrawerOpen, setLocationDrawerOpen] = useState(false);
  const [cityQuery, setCityQuery] = useState('');

  // 2. Unified Notifications + Adhan/Iqamah/Adhkar + External Web Push + Background Keep-Alive Audio
  const [bgStatus, setBgStatus] = useState<StepStatus>('idle');
  const [bgDetail, setBgDetail] = useState<string>('');
  const [alertsDrawerOpen, setAlertsDrawerOpen] = useState(false);
  const [calendarExportNote, setCalendarExportNote] = useState<string | null>(null);

  // 3. Microphone
  const [micStatus, setMicStatus] = useState<StepStatus>('idle');
  const [micDetail, setMicDetail] = useState<string>('');

  // 4. Biometrics
  const [bioStatus, setBioStatus] = useState<StepStatus>('idle');
  const [bioDetail, setBioDetail] = useState<string>('');

  // 4b. Always-On & Power-Saver Survival (Android Battery Exemption + OEM Power Saver / Web Keep-Alive)
  const [powerStatus, setPowerStatus] = useState<StepStatus>(() => {
    try {
      const prefs = loadWorshipPrefs();
      return !isNativeAndroidApk() && (localStorage.getItem('zahed_always_on_power_v1') === '1' || prefs.backgroundAudioKeepAlive)
        ? 'done'
        : 'idle';
    } catch {
      return 'idle';
    }
  });
  const [powerDetail, setPowerDetail] = useState<string>('');

  // 5. Native Android APK Permissions & Services Status (active ONLY inside compiled Android APK)
  const isNativeApk = isNativeAndroidApk();
  const [nativeStatus, setNativeStatus] = useState<NativeAndroidStatus | null>(null);
  const [nativeNote, setNativeNote] = useState<string | null>(null);
  const [androidControlsOpen, setAndroidControlsOpen] = useState(false);
  const [allDoneBanner, setAllDoneBanner] = useState<string | null>(null);
  const sequentialQueueRef = useRef<Array<'overlay' | 'exactAlarms' | 'battery'>>([]);
  const sequentialRunningRef = useRef(false);

  const advanceAndroidSequentialToggle = async (st: NativeAndroidStatus) => {
    if (!sequentialRunningRef.current) return;

    // Auto-arm Floating Jewel the instant Overlay permission is granted!
    if (st.overlayPermission && !st.floatingJewelRunning) {
      await setNativeFloatingJewel(true);
    }

    // Filter out already-granted items from the queue
    const remaining = sequentialQueueRef.current.filter((step) => {
      if (step === 'overlay') return !st.overlayPermission;
      if (step === 'exactAlarms') return !st.exactAlarms;
      if (step === 'battery') return !st.batteryOptimizationIgnored;
      return false;
    });
    sequentialQueueRef.current = remaining;

    if (remaining.length === 0) {
      sequentialRunningRef.current = false;
      playCompletionChime();
      setAllDoneBanner(
        isAr
          ? 'تم تفعيل كل الأذونات وجوهرة الزاهد بنجاح ✓'
          : 'All permissions & Floating Jewel enabled ✓'
      );
      setNativeNote(
        isAr
          ? 'تم تفعيل كل صلاحيات أندرويد وجوهرة الزاهد تلقائياً ✓'
          : 'All Android permissions & Floating Jewel are active ✓'
      );
      return;
    }

    const nextStep = remaining[0];
    // Remove it from queue so if user cancels Settings we don't infinite-loop!
    sequentialQueueRef.current = remaining.slice(1);

    if (nextStep === 'overlay') {
      setNativeNote(
        isAr
          ? 'خطوة ١: فعّل إذن «الظهور فوق التطبيقات الأخرى» للزاهد ثم اضغط زر الرجوع وسنُكمل تلقائياً.'
          : 'Step 1: Allow "Display over other apps" then press Back to continue automatically.'
      );
      await requestNativeOverlayPermission();
    } else if (nextStep === 'exactAlarms') {
      setNativeNote(
        isAr
          ? 'خطوة ٢: فعّل إذن «المنبّه الدقيق» لضمان الأذان في موعده بالثانية ثم اضغط زر الرجوع.'
          : 'Step 2: Allow "Exact Alarms" then press Back to continue.'
      );
      await requestNativeExactAlarmPermission();
    } else if (nextStep === 'battery') {
      setNativeNote(
        isAr
          ? 'الخطوة الأخيرة: اسمح للزاهد بالعمل دون تقييد البطارية ثم اضغط زر الرجوع.'
          : 'Final step: Allow unrestricted battery usage then press Back.'
      );
      await requestNativeBatteryExemption();
    }
  };

  const refreshNativeStatus = () => {
    if (!isNativeApk) return;
    void getNativeAndroidStatus().then((st) => {
      if (!st) return;
      setNativeStatus(st);
      if (st.notifications || st.overlayPermission || st.location || st.microphone) {
        try {
          localStorage.setItem(ONBOARDING_STORAGE_KEY, '1');
          localStorage.setItem(POST_LOGIN_PERMS_KEY, '1');
        } catch {
          // ignore
        }
      }
      if (st.notifications) {
        setBgStatus('done');
        setBgDetail(
          isAr
            ? 'إشعارات الأذان والأذكار والعمل بالخلفية مفعّلة ✓'
            : 'Native Adhan, Adhkar & background alerts active ✓'
        );
      }
      if (st.location) {
        setLocStatus('done');
      }
      if (st.microphone) {
        setMicStatus('done');
        setMicDetail(isAr ? 'إذن الميكروفون مفعّل ✓' : 'Microphone permission granted ✓');
      }
      if (st.batteryOptimizationIgnored) {
        setPowerStatus('done');
        setPowerDetail(
          st.powerSaveModeActive
            ? isAr
              ? 'مستثنى من البطارية ✓ (وضع توفير الطاقة نشط — يمكنك ضبط «غير مقيد» من إعدادات الجهاز)'
              : 'Battery unrestricted ✓ (Power Saver is ON — check device power settings if needed)'
            : isAr
              ? 'يعمل في جميع الأوضاع وتوفير البطارية ✓'
              : 'Unrestricted in background & Power Saver ✓'
        );
      } else {
        setPowerStatus('idle');
        setPowerDetail(
          isAr
            ? 'اضغط «تفعيل» لمنع اختفاء الجوهرة أو توقف التنبيهات عند قفل الشاشة'
            : 'Tap Enable so the Jewel & alerts stay active when screen locks'
        );
      }
      if (sequentialRunningRef.current) {
        void advanceAndroidSequentialToggle(st);
      }
    });
  };

  useEffect(() => {
    if (!open) return;
    if (isNativeApk) {
      refreshNativeStatus();
    }
    let appStateRemove: (() => void) | null = null;
    let delayedTimer: number | null = null;

    const triggerRefresh = () => {
      if (document.visibilityState === 'hidden') return;
      refreshStatuses();
      if (isNativeApk) {
        refreshNativeStatus();
      }
      if (delayedTimer !== null) window.clearTimeout(delayedTimer);
      delayedTimer = window.setTimeout(() => {
        refreshStatuses();
        if (isNativeApk) {
          refreshNativeStatus();
        }
      }, 420);
    };

    window.addEventListener('focus', triggerRefresh);
    document.addEventListener('visibilitychange', triggerRefresh);

    if (isNativeApk) {
      void import('@capacitor/app')
        .then(({ App }) =>
          App.addListener('appStateChange', ({ isActive }) => {
            if (isActive) triggerRefresh();
          })
        )
        .then((handle) => {
          appStateRemove = () => {
            void handle.remove();
          };
        })
        .catch(() => {});
    }

    return () => {
      window.removeEventListener('focus', triggerRefresh);
      document.removeEventListener('visibilitychange', triggerRefresh);
      if (delayedTimer !== null) window.clearTimeout(delayedTimer);
      if (appStateRemove) appStateRemove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, isNativeApk]);

  const filteredCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) return PRAYER_CITIES.slice(0, 12);
    return PRAYER_CITIES.filter(
      (c) =>
        c.nameAr.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    ).slice(0, 18);
  }, [cityQuery]);

  const applyLocation = (next: SavedPrayerLocation) => {
    setLoc(next);
    savePrayerLocation(next);
    window.dispatchEvent(new Event('zahed:prayer-location-changed'));
  };

  const refreshStatuses = () => {
    const savedLoc = loadSavedPrayerLocation();
    setLoc(savedLoc);
    const ctx = resolveActivePrayerContext(savedLoc, new Date());
    if (savedLoc.customGps) {
      const weakAcc =
        savedLoc.customGps.weakAccuracyMeters && savedLoc.customGps.weakAccuracyMeters > 100
          ? savedLoc.customGps.weakAccuracyMeters
          : undefined;
      setLocStatus(weakAcc ? 'limited' : 'done');
      const acc = weakAcc
        ? isAr
          ? ` — دقة الموقع ضعيفة (±${weakAcc}م)`
          : ` — Weak accuracy (±${weakAcc}m)`
        : savedLoc.customGps.accuracyMeters
          ? isAr
            ? ` (±${savedLoc.customGps.accuracyMeters}م)`
            : ` (±${savedLoc.customGps.accuracyMeters}m)`
          : '';
      setLocDetail(`${isAr ? ctx.cityLabelAr : ctx.cityLabelEn}${acc}`);
    } else {
      setLocStatus('idle');
      setLocDetail(isAr ? `الحالي: ${ctx.cityLabelAr}` : `Current: ${ctx.cityLabelEn}`);
    }

    const prefs = loadWorshipPrefs();
    const notifPerm =
      typeof window !== 'undefined' && 'Notification' in window
        ? Notification.permission
        : 'unsupported';

    if (notifPerm === 'granted' && prefs.backgroundAudioKeepAlive) {
      setBgStatus('done');
      setBgDetail(
        isAr
          ? 'الأذان والأذكار والإشعارات والعمل في الخلفية مفعّلة ✓'
          : 'Adhan, Adhkar alerts & background audio active ✓'
      );
    } else if (notifPerm === 'denied') {
      setBgStatus('limited');
      setBgDetail(
        isAr
          ? 'الإشعارات محظورة من المتصفح — الصوت الخلفي يعمل عند التفعيل'
          : 'Notifications blocked in browser — background audio still works'
      );
    } else if (prefs.backgroundAudioKeepAlive && prefs.adhanEnabled) {
      setBgStatus('idle');
      setBgDetail(
        isAr ? 'اضغط لتفعيل الإشعارات والعمل في الخلفية' : 'Tap to activate alerts & background audio'
      );
    } else {
      setBgStatus('idle');
      setBgDetail('');
    }

    // On Native Android APK, Android OS permissions are the true source of truth
    // (WebView APIs often report 'default'/'prompt' after restart even when granted!)
    if (isNativeApk) {
      void getNativeAndroidStatus().then((st) => {
        if (!st) return;
        setNativeStatus(st);
        if (st.notifications) {
          setBgStatus('done');
          setBgDetail(
            isAr
              ? 'إشعارات الأذان والأذكار والعمل بالخلفية مفعّلة ✓'
              : 'Native Adhan, Adhkar & background alerts active ✓'
          );
        }
        if (st.location) {
          setLocStatus('done');
          setLocDetail(
            savedLoc.customGps
              ? `${isAr ? ctx.cityLabelAr : ctx.cityLabelEn}`
              : isAr
                ? `إذن الموقع مفعّل ✓ (${ctx.cityLabelAr})`
                : `Location permission granted ✓ (${ctx.cityLabelEn})`
          );
        }
        if (st.microphone) {
          setMicStatus('done');
          setMicDetail(isAr ? 'إذن الميكروفون مفعّل ✓' : 'Microphone permission granted ✓');
        }
      });
    } else {
      void getMicrophonePermissionState().then((permState) => {
        if (permState === 'granted') {
          setMicStatus('done');
          setMicDetail(isAr ? 'جاهز للتسميع والتسجيل الصوتي ✓' : 'Ready for recitation ✓');
        } else if (permState === 'denied') {
          setMicStatus('limited');
          setMicDetail(isAr ? 'محجوب — فعّله من إعدادات المتصفح' : 'Blocked in browser settings');
        } else {
          setMicStatus('idle');
          setMicDetail('');
        }
      });
    }

    if (isBiometricEnabledOnDevice()) {
      setBioStatus('done');
      setBioDetail(isAr ? 'البصمة مفعّلة ✓' : 'Biometrics active ✓');
    } else if (getBiometricWantedPreference()) {
      setBioStatus('done');
      setBioDetail(isAr ? 'سترتبط تلقائياً عند تسجيل الدخول ✓' : 'Links automatically on sign-in ✓');
    } else {
      isBiometricSupported()
        .then((supported) => {
          if (!supported) {
            setBioStatus('limited');
            setBioDetail(
              isNativeApk
                ? isAr
                  ? 'فعّل البصمة أو قفل الشاشة من إعدادات الهاتف'
                  : 'Enable fingerprint or screen lock in phone settings'
                : inIframe
                  ? isAr
                    ? 'تتطلب فتح التطبيق في المتصفح الكامل'
                    : 'Open in full browser to enable'
                  : isAr
                    ? 'غير مدعومة على هذا المتصفح'
                    : 'Unsupported on this browser'
            );
          } else {
            setBioStatus('idle');
            setBioDetail('');
          }
        })
        .catch(() => {});
    }
  };

  useEffect(() => {
    const onOpenManual = () => {
      delete (window as unknown as { __zahedPendingPermissionsOpen?: boolean }).__zahedPendingPermissionsOpen;
      setOrbPrefs(loadZahidOrbPrefs());
      refreshStatuses();
      setOpen(true);
    };
    const win = window as unknown as { __zahedPendingPermissionsOpen?: boolean };
    if (win.__zahedPendingPermissionsOpen) {
      delete win.__zahedPendingPermissionsOpen;
      setOrbPrefs(loadZahidOrbPrefs());
      refreshStatuses();
      setOpen(true);
    }
    window.addEventListener('zahed:open-permissions-setup', onOpenManual);
    window.addEventListener('zahed:open-worship-onboarding', onOpenManual);

    let timer: number | undefined;
    try {
      const done = localStorage.getItem(ONBOARDING_STORAGE_KEY);
      const isHomeRoot = (window.location.pathname || '/') === '/';
      const founderSeen =
        localStorage.getItem('zahed_founder_letter_seen_v3') === '1' ||
        sessionStorage.getItem('zahed_founder_letter_seen_v2') === '1' ||
        sessionStorage.getItem('zahed_founder_letter_seen_v1') === '1';
      if (!done && (!isHomeRoot || founderSeen)) {
        timer = window.setTimeout(() => {
          if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
          setOrbPrefs(loadZahidOrbPrefs());
          refreshStatuses();
          setOpen(true);
        }, 1200);
      }
    } catch {
      // ignore
    }

    return () => {
      window.removeEventListener('zahed:open-permissions-setup', onOpenManual);
      window.removeEventListener('zahed:open-worship-onboarding', onOpenManual);
      if (timer) window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Automatically present the All-In-One Permissions screen ONCE right after first sign-in on this device
  useEffect(() => {
    if (!user?.uid) return;
    try {
      if (
        localStorage.getItem(POST_LOGIN_PERMS_KEY) === '1' ||
        localStorage.getItem(ONBOARDING_STORAGE_KEY) === '1'
      ) {
        return;
      }
      const timer = window.setTimeout(() => {
        if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
        setOrbPrefs(loadZahidOrbPrefs());
        setGentleDhikrPrefs(loadGentleScreenDhikrPrefs());
        refreshStatuses();
        setOpen(true);
      }, 950);
      return () => window.clearTimeout(timer);
    } catch {
      return;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  const dismissModal = () => {
    sequentialRunningRef.current = false;
    sequentialQueueRef.current = [];
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, '1');
      localStorage.setItem(POST_LOGIN_PERMS_KEY, '1');
    } catch {
      // ignore
    }
    setOpen(false);
  };

  /** Unified Action 1: Auto GPS Pinpoint + Live Compass Sensor */
  const activateLocationAndCompass = async () => {
    setLocStatus('working');

    // Request iOS compass sensor permission synchronously inside user gesture when present
    if (!inIframe && typeof window !== 'undefined' && typeof DeviceOrientationEvent !== 'undefined') {
      const DOStatic = DeviceOrientationEvent as unknown as DeviceOrientationWithPermission;
      if (typeof DOStatic.requestPermission === 'function') {
        try {
          await DOStatic.requestPermission();
        } catch {
          // ignore
        }
      }
    }

    const result = await detectUserLocationSmart(loadSavedPrayerLocation());
    applyLocation(result.location);

    if (result.source === 'gps' && !result.weakAccuracy) {
      setLocStatus('done');
      setLocDetail(isAr ? result.noteAr : result.noteEn);
    } else if (result.weakAccuracy) {
      setLocStatus('limited');
      setLocDetail(isAr ? result.noteAr : result.noteEn);
    } else if (result.gpsErrorReason === 'permission_denied') {
      setLocStatus('limited');
      setLocDetail(
        isAr
          ? `تم ضبط الموقع عبر الشبكة (${result.labelAr}). لفتح GPS الدقيق اسمح للموقع من إعدادات المتصفح.`
          : `Network location set (${result.labelEn}). Allow Location in browser settings for exact GPS.`
      );
    } else {
      setLocStatus('done');
      setLocDetail(isAr ? result.noteAr : result.noteEn);
    }
  };

  /** Unified Action 2: Notifications + External Web Push (30-Day Prayer Sync) + Background Keep-Alive + Offline Cache */
  const activateAlertsAndBackground = async () => {
    setBgStatus('working');
    setCalendarExportNote(null);
    unlockWorshipBackgroundAudio();

    const currentPrefs = loadWorshipPrefs();
    const nextPrefs = {
      ...currentPrefs,
      soundEnabled: true,
      adhanEnabled: true,
      postAdhanDuaAuto: true,
      backgroundNotificationsEnabled: true,
      backgroundAudioKeepAlive: true,
    };
    saveWorshipPrefs(nextPrefs);
    playBeadTick('bead');

    await startBackgroundKeepAlive();
    void requestWorshipWakeLock();
    void enableBackgroundWorkerAndNotifications();
    void cacheAdhanVoiceOffline(nextPrefs.adhanVoiceId);

    if (isNativeApk) {
      const savedLoc = loadSavedPrayerLocation();
      await setNativeBackgroundAudioService(true);
      const scheduledNative = await syncAllNativeAndroidWorshipAlerts(savedLoc, nextPrefs, isAr, {
        allowPermissionPrompt: true,
      });
      const st = await getNativeAndroidStatus();
      if (st) {
        setNativeStatus(st);
        if (!st.exactAlarms) {
          await requestNativeExactAlarmPermission();
        }
        if (!st.batteryOptimizationIgnored) {
          await requestNativeBatteryExemption();
        }
      }
      setBgStatus('done');
      setBgDetail(
        isAr
          ? `تم تشغيل خدمة الخلفية وجدولة ${scheduledNative} تنبيهاً (الأذان والإقامة والأذكار) بدون إنترنت ✓`
          : `Native background service active & ${scheduledNative} offline alerts scheduled ✓`
      );
      return;
    }

    let notifPerm: NotificationPermission | 'unsupported' = 'unsupported';
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        notifPerm = await Notification.requestPermission();
      } catch {
        notifPerm = Notification.permission;
      }
    }

    if (notifPerm === 'granted') {
      const savedLoc = loadSavedPrayerLocation();
      const [pushRes] = await Promise.all([
        subscribeDeviceToPrayerWebPush(savedLoc, nextPrefs, isAr).catch(() => null),
        requestFcmPermissionAndSyncToken(lang).catch(() => null),
      ]);
      setBgStatus('done');
      setBgDetail(
        pushRes?.ok
          ? isAr
            ? `تم التفعيل ومزامنة ${pushRes.scheduledCount} صلاة للـ ٣٠ يوماً مع الإشعارات الخارجية ✓`
            : `Enabled & synced ${pushRes.scheduledCount} prayers (30 days) with external Push ✓`
          : isAr
            ? 'تم تفعيل الأذان والإقامة والأذكار والإشعارات والعمل في الخلفية ✓'
            : 'Adhan, Iqamah, Adhkar & background audio enabled ✓'
      );
      await showSystemNotification(
        isAr ? 'موسوعة الزاهد' : 'Al-Zahid',
        isAr
          ? 'تم تفعيل تنبيهات الأذان والإقامة والأذكار والإشعارات الخارجية.'
          : 'Adhan, Iqamah, Adhkar & external push alerts are now active.',
        'zahed-onboarding-welcome'
      );
    } else if (notifPerm === 'denied') {
      setBgStatus('limited');
      setBgDetail(
        isAr
          ? 'تم تفعيل الصوت الخلفي ✓ — الإشعارات محظورة من إعدادات المتصفح'
          : 'Background audio active ✓ — allow notifications in browser settings'
      );
    } else {
      setBgStatus('done');
      setBgDetail(
        isAr
          ? 'تم تفعيل الصوت في الخلفية وحفظ الأذان أوفلاين ✓'
          : 'Background audio & offline Adhan enabled ✓'
      );
    }
  };

  const handleExport30DayCalendar = () => {
    const savedLoc = loadSavedPrayerLocation();
    const prefs = loadWorshipPrefs();
    const count = download30DayPrayerCalendarIcs(savedLoc, prefs, isAr);
    setCalendarExportNote(
      isAr
        ? `تم تنزيل ملف التقويم (${count} تنبيه لـ ٣٠ يوماً) — افتحه لإضافته لمنبّه الهاتف بدون إنترنت ✓`
        : `Downloaded calendar file (${count} alerts for 30 days) — open for 100% offline alarms ✓`
    );
  };

  /** Unified Action 3: Microphone */
  const activateMicrophone = async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicStatus('limited');
      setMicDetail(isAr ? 'افتح التطبيق في المتصفح الكامل' : 'Open in full browser');
      return;
    }
    setMicStatus('working');
    try {
      await acquireSharedMicStream();
      muteSharedMicStream();
      setMicStatus('done');
      setMicDetail(isAr ? 'الميكروفون مفعّل للتسميع والتسجيل ✓' : 'Microphone enabled ✓');
    } catch {
      setMicStatus('limited');
      setMicDetail(isAr ? 'لم يُمنح الإذن — فعّله من إعدادات الموقع' : 'Permission not granted');
    }
  };

  /** Unified Action 4: Biometrics */
  const activateBiometrics = async () => {
    setBioStatus('working');
    const supported = await isBiometricSupported();
    if (!supported) {
      setBioStatus('limited');
      setBioDetail(
        isNativeApk
          ? isAr
            ? 'فعّل البصمة أو قفل الشاشة من إعدادات الهاتف'
            : 'Enable fingerprint or screen lock in phone settings'
          : inIframe
            ? isAr
              ? 'افتح التطبيق في المتصفح الكامل'
              : 'Open in full browser'
            : isAr
              ? 'غير مدعومة على هذا المتصفح'
              : 'Unsupported on this browser'
      );
      return;
    }

    if (user?.email) {
      const providerId = user.providerData?.[0]?.providerId;
      const res = await registerBiometricForAccount({
        email: user.email,
        displayName: profile?.displayName || user.displayName || user.email,
        provider: providerId === 'google.com' ? 'google' : 'password',
        refreshToken: providerId === 'google.com' ? user.refreshToken || undefined : undefined,
      });
      setBioStatus(res.ok ? 'done' : 'limited');
      setBioDetail(isAr ? res.messageAr : res.messageEn);
      return;
    }

    setBiometricWantedPreference(true);
    setBioStatus('done');
    setBioDetail(isAr ? 'سترتبط تلقائياً عند تسجيل الدخول ✓' : 'Links automatically on sign-in ✓');
  };

  /** Unified Action 5: Always-On & Power-Saver Survival (Android + Web/Desktop/iOS) */
  const activateAlwaysOnPower = async () => {
    setPowerStatus('working');
    unlockWorshipBackgroundAudio();
    const currentPrefs = loadWorshipPrefs();
    saveWorshipPrefs({
      ...currentPrefs,
      backgroundNotificationsEnabled: true,
      backgroundAudioKeepAlive: true,
    });
    try {
      localStorage.setItem('zahed_always_on_power_v1', '1');
    } catch {
      // ignore
    }

    if (isNativeApk) {
      await setNativeBackgroundAudioService(true);
      const stBefore = await getNativeAndroidStatus();
      if (stBefore?.overlayPermission && !stBefore.floatingJewelRunning) {
        await setNativeFloatingJewel(true);
      }
      if (stBefore && !stBefore.batteryOptimizationIgnored) {
        await requestNativeBatteryExemption();
      } else {
        await openNativeOemBatterySettings();
      }
      const stAfter = await getNativeAndroidStatus();
      if (stAfter) {
        setNativeStatus(stAfter);
        setPowerStatus(stAfter.batteryOptimizationIgnored ? 'done' : 'limited');
        setPowerDetail(
          stAfter.batteryOptimizationIgnored
            ? isAr
              ? 'يعمل في جميع الأوضاع وتوفير البطارية ✓'
              : 'Unrestricted in background & Power Saver ✓'
            : isAr
              ? 'اختر «السماح» أو «غير مقيد» في البطارية ليبقى الزاهد نشطاً دائماً'
              : 'Choose Allow / Unrestricted in Battery settings to stay active'
        );
      } else {
        setPowerStatus('done');
      }
      return;
    }

    await startBackgroundKeepAlive();
    void requestWorshipWakeLock();
    void enableBackgroundWorkerAndNotifications();
    setPowerStatus('done');
    setPowerDetail(
      isAr
        ? 'تم تفعيل وضع الاستمرار في الخلفية ومنع السكون ✓'
        : 'Always-on background keep-alive enabled ✓'
    );
  };

  const handleEnableAll = async () => {
    setBusyAll(true);
    setAllDoneBanner(null);
    unlockWorshipBackgroundAudio();

    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, '1');
      localStorage.setItem(POST_LOGIN_PERMS_KEY, '1');
    } catch {
      // ignore
    }

    // Ensure floating jewel is enabled globally across all platforms
    if (!orbPrefs.enabled) {
      updateOrbPrefs({ enabled: true });
    }

    if (isNativeApk) {
      // 1. Sequentially request ALL missing Android runtime permissions (Location + Mic + Notifications)
      //    and genuinely WAIT for user answers via Capacitor's ActivityResultLauncher!
      await requestAllNativeRuntimePermissions();

      // 2. Activate single unified background service + schedule 30-day offline Adhan/Iqamah/Adhkar
      const currentPrefs = loadWorshipPrefs();
      const nextPrefs = {
        ...currentPrefs,
        soundEnabled: true,
        adhanEnabled: true,
        postAdhanDuaAuto: true,
        backgroundNotificationsEnabled: true,
        backgroundAudioKeepAlive: true,
      };
      saveWorshipPrefs(nextPrefs);
      await setNativeBackgroundAudioService(true);
      const savedLoc = loadSavedPrayerLocation();
      const scheduledNative = await syncAllNativeAndroidWorshipAlerts(savedLoc, nextPrefs, isAr, {
        allowPermissionPrompt: true,
      });
      setBgStatus('done');
      setBgDetail(
        isAr
          ? `تم تشغيل خدمة الخلفية الموحدة وجدولة ${scheduledNative} تنبيهاً بدون إنترنت ✓`
          : `Unified background service active & ${scheduledNative} offline alerts scheduled ✓`
      );

      // 3. Pinpoint GPS location once
      if (locStatus !== 'done') {
        await activateLocationAndCompass();
      }

      // 4. Refresh real Android OS status & start clean sequential system-settings stepper if any toggle is still OFF
      const st = await getNativeAndroidStatus();
      setBusyAll(false);
      if (st) {
        setNativeStatus(st);
        if (st.microphone) {
          setMicStatus('done');
          setMicDetail(isAr ? 'إذن الميكروفون مفعّل ✓' : 'Microphone permission granted ✓');
        }
        if (st.location) {
          setLocStatus('done');
        }
        if (st.overlayPermission) {
          await setNativeFloatingJewel(true);
        }

        const pendingToggles: Array<'overlay' | 'exactAlarms' | 'battery'> = [];
        if (!st.overlayPermission) pendingToggles.push('overlay');
        if (!st.exactAlarms) pendingToggles.push('exactAlarms');
        if (!st.batteryOptimizationIgnored) pendingToggles.push('battery');

        if (pendingToggles.length > 0) {
          sequentialQueueRef.current = pendingToggles;
          sequentialRunningRef.current = true;
          await advanceAndroidSequentialToggle(st);
        } else {
          playCompletionChime();
          setAllDoneBanner(
            isAr
              ? 'تم تفعيل كل الأذونات وجوهرة الزاهد بنجاح ✓'
              : 'All permissions & Floating Jewel enabled ✓'
          );
          refreshNativeStatus();
        }
      }
      return;
    }

    // Web / iOS / Windows / Linux sequential one-tap flow
    if (bgStatus !== 'done') {
      await activateAlertsAndBackground();
    }
    if (powerStatus !== 'done') {
      await activateAlwaysOnPower();
    }
    if (locStatus !== 'done') {
      await activateLocationAndCompass();
    }
    if (micStatus !== 'done') {
      await activateMicrophone();
    }
    if (bioStatus !== 'done') {
      await activateBiometrics();
    }
    playCompletionChime();
    setAllDoneBanner(
      isAr ? 'تم تفعيل كل الأذونات بنجاح ✓' : 'All permissions activated ✓'
    );
    setBusyAll(false);
  };

  const handleToggleAlertsSwitch = async (next: boolean) => {
    if (next) {
      await activateAlertsAndBackground();
      return;
    }
    const currentPrefs = loadWorshipPrefs();
    saveWorshipPrefs({
      ...currentPrefs,
      adhanEnabled: false,
      backgroundNotificationsEnabled: false,
      backgroundAudioKeepAlive: false,
    });
    if (isNativeApk) {
      await setNativeBackgroundAudioService(false);
      refreshNativeStatus();
    }
    setBgStatus('idle');
    setBgDetail(isAr ? 'تم إيقاف تنبيهات الأذان والأذكار' : 'Adhan & Adhkar alerts paused');
  };

  const handleTogglePowerSwitch = async (next: boolean) => {
    if (next) {
      await activateAlwaysOnPower();
      return;
    }
    if (isNativeApk) {
      await openNativeOemBatterySettings();
      refreshNativeStatus();
      return;
    }
    try {
      localStorage.setItem('zahed_always_on_power_v1', '0');
    } catch {
      // ignore
    }
    const currentPrefs = loadWorshipPrefs();
    saveWorshipPrefs({ ...currentPrefs, backgroundAudioKeepAlive: false });
    setPowerStatus('idle');
    setPowerDetail(isAr ? 'متوقف — فعّله لمنع السكون' : 'Off — enable to prevent sleep');
  };

  const handleToggleMicSwitch = async (next: boolean) => {
    if (next) {
      await activateMicrophone();
      return;
    }
    setMicDetail(
      isAr
        ? 'لإلغاء إذن الميكروفون أغلقه من إعدادات النظام أو المتصفح'
        : 'Revoke microphone access from system or browser settings'
    );
    refreshStatuses();
  };

  const handleToggleBioSwitch = async (next: boolean) => {
    if (next) {
      await activateBiometrics();
      return;
    }
    disableBiometricLogin();
    setBiometricWantedPreference(false);
    setBioStatus('idle');
    setBioDetail(isAr ? 'تم إيقاف الدخول بالبصمة' : 'Biometric sign-in disabled');
  };

  const handleToggleLocSwitch = async (next: boolean) => {
    if (next) {
      await activateLocationAndCompass();
      return;
    }
    applyLocation({ ...loc, customGps: null });
    setLocStatus('idle');
    const ctx = resolveActivePrayerContext({ ...loc, customGps: null }, new Date());
    setLocDetail(isAr ? `الحالي: ${ctx.cityLabelAr}` : `Current: ${ctx.cityLabelEn}`);
  };

  if (!open) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '/';

  const groupHeadingClass =
    'px-1 text-[11px] font-extrabold text-[var(--text-muted)] tracking-wide';
  const groupCardClass =
    'rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 divide-y divide-[var(--border-hairline)]/65 overflow-hidden';

  const hasAndroidOverlayExtras = isNativeApk || (orbPrefs.enabled && canUseDesktopPip);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-2.5 sm:p-5 bg-[var(--zahed-midnight)]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'الإعدادات والأذونات' : 'Settings & Permissions'}
    >
      <div className="w-full max-w-lg max-h-[92vh] flex flex-col overflow-hidden rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl">
        {/* Compact Fixed Header */}
        <div className="px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/50 flex items-center justify-center shrink-0">
              <Settings className="w-4 h-4 text-[var(--zahed-gold)]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-editorial text-base font-bold leading-tight">
                  {isAr ? 'الإعدادات والأذونات' : 'Settings & Permissions'}
                </h2>
                <span className="px-1.5 py-0.5 rounded bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/45 text-[10px] font-bold text-[var(--zahed-gold)]">
                  {nativeStatus?.nativeVersionName
                    ? isAr
                      ? `الإصدار ${nativeStatus.nativeVersionName}`
                      : `v${nativeStatus.nativeVersionName}`
                    : isAr
                      ? 'الإصدار ٢.٧'
                      : 'v2.7'}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={dismissModal}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--zahed-ivory)]/80 hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable 5 Short Named Groups (Identical on Web & Android) */}
        <div ref={scrollBodyRef} className="flex-1 overflow-y-auto zahed-scroll-contain p-3 sm:p-4 space-y-3">
          {allDoneBanner && (
            <div className="rounded-xl border border-emerald-500/45 bg-emerald-500/12 px-3 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 text-center">
              {allDoneBanner}
            </div>
          )}

          {/* GROUP 1: الموقع والمواقيت */}
          <section className="space-y-1">
            <h3 className={groupHeadingClass}>
              {isAr ? 'الموقع والمواقيت' : 'Location & Prayer Times'}
            </h3>
            <div className={groupCardClass}>
              <div>
                <div className="px-3 py-2.5 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        locStatus === 'done'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[var(--bg-surface-subtle)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                      }`}
                    >
                      {locStatus === 'working' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : locStatus === 'done' ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <MapPin className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-tight break-words leading-snug">
                        {isAr ? 'الموقع (GPS) والقبلة والمواقيت' : 'Location (GPS), Qibla & Times'}
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                        {locDetail || (isAr ? 'ضبط المواقيت والقبلة تلقائياً' : 'Auto GPS & Qibla')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {locStatus === 'done' && (
                      <button
                        type="button"
                        onClick={() => void activateLocationAndCompass()}
                        title={isAr ? 'تحديث موقع GPS' : 'Refresh GPS'}
                        aria-label={isAr ? 'تحديث موقع GPS' : 'Refresh GPS'}
                        className="w-7 h-7 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
                      >
                        <LocateFixed className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setLocationDrawerOpen((v) => {
                          const next = !v;
                          if (next) {
                            setAlertsDrawerOpen(false);
                            setAndroidControlsOpen(false);
                          }
                          return next;
                        })
                      }
                      aria-expanded={locationDrawerOpen}
                      title={isAr ? 'المدينة وطريقة الحساب' : 'Manual City & Method'}
                      className="w-7 h-7 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          locationDrawerOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <ZahedSwitch
                      checked={locStatus === 'done'}
                      loading={locStatus === 'working'}
                      onChange={(next) => void handleToggleLocSwitch(next)}
                      ariaLabel={isAr ? 'الموقع (GPS) والقبلة والمواقيت' : 'Location & Qibla'}
                    />
                  </div>
                </div>

                {locationDrawerOpen && (
                  <div className="px-3 pb-3 pt-2 border-t border-[var(--border-hairline)]/60 space-y-2 bg-[var(--bg-surface)]/50">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute top-1/2 -translate-y-1/2 start-2.5 opacity-60 pointer-events-none" />
                      <input
                        type="search"
                        value={cityQuery}
                        onChange={(e) => setCityQuery(e.target.value)}
                        placeholder={isAr ? 'ابحث عن مدينتك...' : 'Search city...'}
                        className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] ps-8 pe-3 py-1.5 text-xs focus:outline-none focus:border-[var(--zahed-gold)]"
                      />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-28 overflow-y-auto">
                      {filteredCities.map((city) => {
                        const isSelected = !loc.customGps && loc.cityId === city.id;
                        return (
                          <button
                            key={city.id}
                            type="button"
                            onClick={() => {
                              applyLocation({
                                ...loc,
                                cityId: city.id,
                                customGps: null,
                                methodOverride: 'auto',
                              });
                              setLocStatus('done');
                              setLocDetail(isAr ? city.nameAr : city.nameEn);
                            }}
                            className={`px-2 py-1.5 rounded-lg border text-start text-[11px] font-bold break-words leading-snug cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-gold)]'
                                : 'bg-[var(--bg-surface)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]/60'
                            }`}
                          >
                            {isAr ? city.nameAr : city.nameEn}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-[11px] font-bold text-[var(--text-secondary)] shrink-0">
                        {isAr ? 'طريقة الحساب:' : 'Method:'}
                      </label>
                      <select
                        value={loc.methodOverride}
                        onChange={(e) =>
                          applyLocation({
                            ...loc,
                            methodOverride: e.target.value as CalcMethodId | 'auto',
                          })
                        }
                        className="flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold focus:outline-none"
                      >
                        <option value="auto">
                          {isAr ? 'تلقائي حسب الموقع' : 'Auto by Location'}
                        </option>
                        {CALC_METHODS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {isAr ? m.ar : m.en}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* GROUP 2: الأذان والأذكار */}
          <section className="space-y-1">
            <h3 className={groupHeadingClass}>
              {isAr ? 'الأذان والأذكار' : 'Adhan & Adhkar'}
            </h3>
            <div className={groupCardClass}>
              {/* Row 2A: Alerts & Background */}
              <div>
                <div className="px-3 py-2.5 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        bgStatus === 'done'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[var(--bg-surface-subtle)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                      }`}
                    >
                      {bgStatus === 'working' ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : bgStatus === 'done' ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <Bell className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-tight break-words leading-snug">
                        {isAr ? 'الأذان والأذكار والإشعارات' : 'Adhan, Adhkar & Alerts'}
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                        {bgDetail || (isAr ? 'تنبيهات الأذان والإقامة والأذكار' : 'Prayer & Adhkar notifications')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setAlertsDrawerOpen((v) => {
                          const next = !v;
                          if (next) {
                            setLocationDrawerOpen(false);
                            setAndroidControlsOpen(false);
                          }
                          return next;
                        })
                      }
                      aria-expanded={alertsDrawerOpen}
                      title={isAr ? 'تصدير التقويم ٣٠ يوماً' : '30-Day Calendar Export'}
                      className="w-7 h-7 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          alertsDrawerOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <ZahedSwitch
                      checked={bgStatus === 'done'}
                      loading={bgStatus === 'working'}
                      onChange={(next) => void handleToggleAlertsSwitch(next)}
                      ariaLabel={isAr ? 'الأذان والأذكار والإشعارات' : 'Adhan, Adhkar & Alerts'}
                    />
                  </div>
                </div>

                {alertsDrawerOpen && (
                  <div className="px-3 pb-2.5 pt-2 border-t border-[var(--border-hairline)]/60 space-y-1.5 bg-[var(--bg-surface)]/50">
                    {!isNativeApk && (
                      <p className="text-[11px] text-[var(--text-muted)] break-words leading-snug">
                        {isAr
                          ? 'لتنبيهات والشاشة مغلقة: صدّر التقويم أو استخدم تطبيق الأندرويد.'
                          : 'For closed-screen alerts on web, export the 30-day calendar.'}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={handleExport30DayCalendar}
                      className="w-full px-3 py-1.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-subtle)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                      <span>
                        {isAr
                          ? 'تصدير مواقيت ٣٠ يوماً للتقويم (.ics)'
                          : 'Export 30-Day Prayer Calendar (.ics)'}
                      </span>
                    </button>
                    {calendarExportNote && (
                      <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        {calendarExportNote}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Row 2B: Always-On Battery Survival (NO long yellow box) */}
              <div className="px-3 py-2.5 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      powerStatus === 'done'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[var(--bg-surface-subtle)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                    }`}
                  >
                    {powerStatus === 'working' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : powerStatus === 'done' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <BatteryCharging className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-tight break-words leading-snug">
                      {isAr ? 'العمل الدائم في توفير البطارية' : 'Always-On & Battery Mode'}
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                      {powerDetail ||
                        (isAr
                          ? 'يبقي الأذان والجوهرة نشطة دون توقف'
                          : 'Keeps Adhan & Jewel active in background')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {isNativeApk && (
                    <button
                      type="button"
                      onClick={async () => {
                        await openNativeOemBatterySettings();
                        refreshNativeStatus();
                      }}
                      className="px-2 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[10px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] cursor-pointer"
                    >
                      {isAr ? 'الطاقة' : 'Power'}
                    </button>
                  )}
                  <ZahedSwitch
                    checked={powerStatus === 'done'}
                    loading={powerStatus === 'working'}
                    onChange={(next) => void handleTogglePowerSwitch(next)}
                    ariaLabel={isAr ? 'العمل الدائم في توفير البطارية' : 'Always-On & Battery Mode'}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* GROUP 3: الصوت والتسميع */}
          <section className="space-y-1">
            <h3 className={groupHeadingClass}>
              {isAr ? 'الصوت والتسميع' : 'Audio & Recitation'}
            </h3>
            <div className={groupCardClass}>
              <div className="px-3 py-2.5 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      micStatus === 'done'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[var(--bg-surface-subtle)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                    }`}
                  >
                    {micStatus === 'working' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : micStatus === 'done' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Mic className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-tight break-words leading-snug">
                      {isAr ? 'الميكروفون والتسميع الصوتي' : 'Microphone & Voice Recitation'}
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                      {micDetail || (isAr ? 'لمدرّب الحفظ والتسميع الصوتي' : 'For Hifz recitation & voice')}
                    </p>
                  </div>
                </div>
                <ZahedSwitch
                  checked={micStatus === 'done'}
                  loading={micStatus === 'working'}
                  onChange={(next) => void handleToggleMicSwitch(next)}
                  ariaLabel={isAr ? 'الميكروفون والتسميع الصوتي' : 'Microphone & Voice Recitation'}
                />
              </div>
            </div>
          </section>

          {/* GROUP 4: الأمان */}
          <section className="space-y-1">
            <h3 className={groupHeadingClass}>
              {isAr ? 'الأمان' : 'Security'}
            </h3>
            <div className={groupCardClass}>
              <div className="px-3 py-2.5 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      bioStatus === 'done'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[var(--bg-surface-subtle)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                    }`}
                  >
                    {bioStatus === 'working' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : bioStatus === 'done' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Fingerprint className="w-3.5 h-3.5" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-tight break-words leading-snug">
                      {isAr ? 'الدخول السريع بالبصمة' : 'Biometric Quick Sign-In'}
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                      {bioDetail || (isAr ? 'دخول آمن ببصمة الإصبع أو الوجه' : 'Fingerprint or Face ID')}
                    </p>
                  </div>
                </div>
                <ZahedSwitch
                  checked={bioStatus === 'done'}
                  loading={bioStatus === 'working'}
                  onChange={(next) => void handleToggleBioSwitch(next)}
                  ariaLabel={isAr ? 'الدخول السريع بالبصمة' : 'Biometric Quick Sign-In'}
                />
              </div>
            </div>
          </section>

          {/* GROUP 5: الجوهرة والشاشة */}
          <section className="space-y-1">
            <h3 className={groupHeadingClass}>
              {isAr ? 'الجوهرة والشاشة' : 'Jewel & Screen'}
            </h3>
            <div className={groupCardClass}>
              {/* Row 5A: Floating Jewel Orb + Compact Inline Status Badges + Collapsible Android Controls */}
              <div>
                <div className="px-3 py-2.5 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        orbPrefs.enabled
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[var(--bg-surface-subtle)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-tight">
                          {isAr ? 'جوهرة الزاهد العائمة' : 'Al-Zahid Floating Jewel'}
                        </span>
                        {isNativeApk && nativeStatus && (
                          <div className="inline-flex items-center gap-1 flex-wrap">
                            {nativeStatus.overlayPermission && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold leading-none">
                                {isAr ? 'فوق التطبيقات ✓' : 'Overlay ✓'}
                              </span>
                            )}
                            {nativeStatus.backgroundServiceRunning && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold leading-none">
                                {isAr ? 'الخلفية ✓' : 'BG ✓'}
                              </span>
                            )}
                            {nativeStatus.exactAlarms && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold leading-none">
                                {isAr ? 'المنبّه ✓' : 'Alarms ✓'}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                        {isAr ? 'الاختصارات والسبحة والراديو السريع' : 'Quick bar, Tasbih & Mini Radio'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {hasAndroidOverlayExtras && (
                      <button
                        type="button"
                        onClick={() =>
                          setAndroidControlsOpen((v) => {
                            const next = !v;
                            if (next) {
                              setLocationDrawerOpen(false);
                              setAlertsDrawerOpen(false);
                            }
                            return next;
                          })
                        }
                        aria-expanded={androidControlsOpen}
                        title={
                          isAr
                            ? 'صلاحيات الأندرويد والنافذة العائمة'
                            : 'Advanced Overlay & Background Controls'
                        }
                        className="w-7 h-7 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            androidControlsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                    <ZahedSwitch
                      checked={orbPrefs.enabled}
                      onChange={(next) => updateOrbPrefs({ enabled: next })}
                      ariaLabel={isAr ? 'جوهرة الزاهد العائمة' : 'Al-Zahid Floating Jewel'}
                    />
                  </div>
                </div>

                {/* Collapsible Android Full App Controls & Desktop PiP (Collapsed by Default) */}
                {hasAndroidOverlayExtras && androidControlsOpen && (
                  <div className="px-3 pb-3 pt-2 border-t border-[var(--border-hairline)]/60 space-y-2 bg-[var(--bg-surface)]/50">
                    {orbPrefs.enabled && canUseDesktopPip && (
                      <div className="space-y-1">
                        <button
                          type="button"
                          onClick={async () => {
                            const ok = await openZahidDesktopMiniWindow({
                              isAr,
                              onNavigateShortcut: (target) => {
                                if (target === 'mushaf') {
                                  navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' });
                                } else if (target === 'adhkar') {
                                  navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' });
                                } else if (target === 'tasbih') {
                                  navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' });
                                } else if (target === 'radio') {
                                  navigate({ view: 'encyclopedia', slug: 'audio' });
                                } else {
                                  navigate({ view: 'home' });
                                }
                              },
                            });
                            setDesktopPipNote(
                              ok
                                ? isAr
                                  ? 'تم فتح النافذة العائمة فوق سطح المكتب ✓'
                                  : 'Floating desktop window opened ✓'
                                : isAr
                                  ? 'غير مدعومة على هذا المتصفح.'
                                  : 'Unsupported on this browser.'
                            );
                          }}
                          className="w-full px-3 py-1.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-subtle)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <PictureInPicture2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
                          <span>
                            {isAr ? 'فتح كنافذة عائمة على سطح المكتب' : 'Open Desktop Floating Window'}
                          </span>
                        </button>
                        {desktopPipNote && (
                          <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                            {desktopPipNote}
                          </p>
                        )}
                      </div>
                    )}

                    {isNativeApk && (
                      <div className="space-y-2">
                        <div className="text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                          {isAr ? 'صلاحيات تطبيق الأندرويد الكامل' : 'Native Android Full App Controls'}
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                            <span className="text-[11px] font-bold text-[var(--text-primary)]">
                              {isAr ? 'الجوهرة فوق كل التطبيقات' : 'Jewel Above All Apps'}
                            </span>
                            <ZahedSwitch
                              size="sm"
                              checked={Boolean(nativeStatus?.floatingJewelRunning)}
                              onChange={async (nextOn) => {
                                const res = await setNativeFloatingJewel(nextOn);
                                if (res.needsPermission) {
                                  setNativeNote(
                                    isAr
                                      ? 'فعّل «الظهور فوق التطبيقات» ثم عد واضغط مجدداً.'
                                      : 'Allow "Display over other apps", then return.'
                                  );
                                } else {
                                  setNativeNote(
                                    nextOn && res.ok
                                      ? isAr
                                        ? 'تم تفعيل الجوهرة فوق التطبيقات ✓'
                                        : 'Overlay Jewel active ✓'
                                      : isAr
                                        ? 'تم إخفاء الجوهرة فوق التطبيقات.'
                                        : 'Overlay Jewel hidden.'
                                  );
                                }
                                refreshNativeStatus();
                              }}
                              ariaLabel={isAr ? 'الجوهرة فوق كل التطبيقات' : 'Jewel Above All Apps'}
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                            <span className="text-[11px] font-bold text-[var(--text-primary)]">
                              {isAr ? 'القرآن والأذكار بالخلفية' : 'Background Audio Service'}
                            </span>
                            <ZahedSwitch
                              size="sm"
                              checked={Boolean(nativeStatus?.backgroundServiceRunning)}
                              onChange={async (nextOn) => {
                                await setNativeBackgroundAudioService(nextOn);
                                setNativeNote(
                                  nextOn
                                    ? isAr
                                      ? 'خدمة الخلفية مفعّلة ✓'
                                      : 'Background service active ✓'
                                    : isAr
                                      ? 'تم إيقاف خدمة الخلفية.'
                                      : 'Background service stopped.'
                                );
                                refreshNativeStatus();
                              }}
                              ariaLabel={isAr ? 'القرآن والأذكار بالخلفية' : 'Background Audio Service'}
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                            <span className="text-[11px] font-bold text-[var(--text-primary)]">
                              {isAr ? 'إذن المنبّه الدقيق' : 'Exact Alarms Permission'}
                            </span>
                            <ZahedSwitch
                              size="sm"
                              checked={Boolean(nativeStatus?.exactAlarms)}
                              onChange={async () => {
                                await requestNativeExactAlarmPermission();
                                refreshNativeStatus();
                              }}
                              ariaLabel={isAr ? 'إذن المنبّه الدقيق' : 'Exact Alarms Permission'}
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                            <span className="text-[11px] font-bold text-[var(--text-primary)]">
                              {isAr ? 'إذن الظهور فوق التطبيقات' : 'Display Over Other Apps'}
                            </span>
                            <ZahedSwitch
                              size="sm"
                              checked={Boolean(nativeStatus?.overlayPermission)}
                              onChange={async () => {
                                await requestNativeOverlayPermission();
                                refreshNativeStatus();
                              }}
                              ariaLabel={isAr ? 'إذن الظهور فوق التطبيقات' : 'Display Over Other Apps'}
                            />
                          </div>
                        </div>

                        {nativeNote && (
                          <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 leading-snug">
                            {nativeNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Row 5B: Gentle Screen Adhkar */}
              <div>
                <div className="px-3 py-2.5 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        gentleDhikrPrefs.enabled
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[var(--bg-surface-subtle)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                      }`}
                    >
                      <MessageSquareQuote className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-tight break-words leading-snug">
                        {isAr ? 'أذكار الشاشة الهادئة' : 'Gentle Screen Adhkar'}
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                        {isAr
                          ? 'تذكير قصير وهادئ أعلى الشاشة تلقائياً'
                          : 'Brief serene remembrance ribbon at top of screen'}
                      </p>
                    </div>
                  </div>
                  <ZahedSwitch
                    checked={gentleDhikrPrefs.enabled}
                    onChange={(next) => updateGentleDhikrPrefs({ enabled: next })}
                    ariaLabel={isAr ? 'أذكار الشاشة الهادئة' : 'Gentle Screen Adhkar'}
                  />
                </div>

                {gentleDhikrPrefs.enabled && (
                  <div className="px-3 pb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {([15, 30, 60] as GentleDhikrInterval[]).map((mins) => (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => updateGentleDhikrPrefs({ intervalMinutes: mins })}
                          className={`px-2 py-0.5 rounded-md text-[11px] font-bold cursor-pointer transition-colors ${
                            gentleDhikrPrefs.intervalMinutes === mins
                              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                              : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
                          }`}
                        >
                          {isAr ? `${mins === 15 ? '١٥' : mins === 30 ? '٣٠' : '٦٠'} د` : `${mins}m`}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => triggerGentleScreenDhikrPreview()}
                      className="px-2 py-0.5 rounded-md border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-subtle)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] cursor-pointer"
                    >
                      {isAr ? 'معاينة' : 'Preview'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {inIframe && (
            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)] px-3 py-2 flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[var(--text-primary)] break-words leading-snug">
                {isAr
                  ? 'افتح في المتصفح الكامل لـ GPS والبوصلة.'
                  : 'Open in full browser for GPS & sensors.'}
              </span>
              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
              >
                <ExternalLink className="w-3 h-3" />
                <span>{isAr ? 'فتح' : 'Open'}</span>
              </a>
            </div>
          )}
        </div>

        {/* Sticky Bottom Footer Actions */}
        <div className="px-4 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={busyAll}
            onClick={handleEnableAll}
            className="flex-1 h-10 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 disabled:opacity-60"
          >
            {busyAll ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isAr ? 'جارٍ التفعيل...' : 'Enabling...'}</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>{isAr ? 'تفعيل الكل الآن' : 'Enable All Now'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={dismissModal}
            className="h-10 px-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {isAr ? 'تم' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};
