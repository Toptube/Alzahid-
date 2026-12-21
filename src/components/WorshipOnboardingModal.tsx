import React, { useEffect, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Compass,
  ExternalLink,
  Fingerprint,
  Loader2,
  MapPin,
  Mic,
  ShieldCheck,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { isRunningInIframe } from '../hooks/useLiveCompass';
import {
  getBiometricWantedPreference,
  isBiometricEnabledOnDevice,
  isBiometricSupported,
  registerBiometricForAccount,
  setBiometricWantedPreference,
} from '../lib/biometricAuthService';
import {
  detectUserLocationSmart,
  loadSavedPrayerLocation,
  resolveActivePrayerContext,
  savePrayerLocation,
} from '../lib/prayerTimesService';
import {
  cacheAdhanVoiceOffline,
  isAdhanCachedOffline,
  loadWorshipPrefs,
  playBeadTick,
  playCompletionChime,
  saveWorshipPrefs,
  unlockAudioContext,
} from '../lib/worshipAudioEngine';
import {
  acquireSharedMicStream,
  getMicrophonePermissionState,
  muteSharedMicStream,
} from '../lib/persistentMic';
import { showSystemNotification } from './WorshipGlobalScheduler';

const ONBOARDING_STORAGE_KEY = 'zahed_onboarding_done_v1';

type StepStatus = 'idle' | 'working' | 'done' | 'limited';

interface DeviceOrientationWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

export function openPermissionsSetupWizard(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('zahed:open-permissions-setup'));
  }
}

export const WorshipOnboardingModal: React.FC = () => {
  const { lang } = useApp();
  const { user, profile } = useAuth();
  const isAr = lang === 'ar';
  const inIframe = isRunningInIframe();

  const [open, setOpen] = useState(false);
  const [busyAll, setBusyAll] = useState(false);

  const [locStatus, setLocStatus] = useState<StepStatus>('idle');
  const [locDetail, setLocDetail] = useState<string>('');

  const [notifStatus, setNotifStatus] = useState<StepStatus>('idle');
  const [notifDetail, setNotifDetail] = useState<string>('');

  const [audioStatus, setAudioStatus] = useState<StepStatus>('idle');
  const [audioDetail, setAudioDetail] = useState<string>('');

  const [compassStatus, setCompassStatus] = useState<StepStatus>('idle');
  const [compassDetail, setCompassDetail] = useState<string>('');

  const [micStatus, setMicStatus] = useState<StepStatus>('idle');
  const [micDetail, setMicDetail] = useState<string>('');

  const [bioStatus, setBioStatus] = useState<StepStatus>('idle');
  const [bioDetail, setBioDetail] = useState<string>('');

  // Sync current permissions whenever the modal opens
  const refreshStatuses = () => {
    const savedLoc = loadSavedPrayerLocation();
    if (savedLoc.customGps) {
      const ctx = resolveActivePrayerContext(savedLoc, new Date());
      setLocStatus('done');
      setLocDetail(isAr ? ctx.cityLabelAr : ctx.cityLabelEn);
    } else {
      setLocStatus('idle');
      setLocDetail('');
    }

    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        setNotifStatus('done');
        setNotifDetail(isAr ? 'مفعّلة وجاهزة للتنبيه' : 'Enabled and ready');
      } else if (Notification.permission === 'denied') {
        setNotifStatus('limited');
        setNotifDetail(
          isAr ? 'محظورة من المتصفح — فعّلها من إعدادات الموقع' : 'Blocked in browser site settings'
        );
      } else {
        setNotifStatus('idle');
        setNotifDetail('');
      }
    } else {
      setNotifStatus('limited');
      setNotifDetail(isAr ? 'غير مدعومة في هذا العرض' : 'Unavailable in this view');
    }

    const prefs = loadWorshipPrefs();
    isAdhanCachedOffline(prefs.adhanVoiceId)
      .then((cached) => {
        if (cached && prefs.soundEnabled) {
          setAudioStatus('done');
          setAudioDetail(isAr ? 'الأصوات والأذان محفوظان أوفلاين' : 'Audio & Adhan ready offline');
        }
      })
      .catch(() => {});

    if (inIframe) {
      setCompassStatus('limited');
      setCompassDetail(
        isAr
          ? 'تحتاج فتح التطبيق في المتصفح الكامل'
          : 'Requires opening in the full mobile browser'
      );
    }

    void getMicrophonePermissionState().then((permState) => {
      if (permState === 'granted') {
        setMicStatus('done');
        setMicDetail(
          isAr ? 'الميكروفون مفعّل للتسميع والتسجيل الصوتي ✓' : 'Microphone ready for recitation ✓'
        );
      } else if (permState === 'denied') {
        setMicStatus('limited');
        setMicDetail(
          isAr ? 'محجوب من المتصفح — فعّله من إعدادات الموقع' : 'Blocked in browser site settings'
        );
      } else {
        setMicStatus('idle');
        setMicDetail('');
      }
    });
    if (isBiometricEnabledOnDevice()) {
      setBioStatus('done');
      setBioDetail(isAr ? 'البصمة مفعّلة للدخول السريع ✓' : 'Biometric quick sign-in active ✓');
    } else if (getBiometricWantedPreference()) {
      setBioStatus('done');
      setBioDetail(
        isAr ? 'مفعّلة — سترتبط تلقائياً فور تسجيل الدخول ✓' : 'Ready — links automatically on sign-in ✓'
      );
    } else {
      isBiometricSupported()
        .then((supported) => {
          if (!supported) {
            setBioStatus('limited');
            setBioDetail(
              inIframe
                ? isAr
                  ? 'افتح التطبيق في المتصفح الكامل لتفعيل البصمة'
                  : 'Open in full browser to enable biometrics'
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
      refreshStatuses();
      setOpen(true);
    };
    window.addEventListener('zahed:open-permissions-setup', onOpenManual);

    // First-launch auto-prompt (only when Founder dedication modal has already been seen and no other modal is open)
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
          // Never overlap with another open dialog (e.g., Founder Letter or Sign-In modal)
          if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
          refreshStatuses();
          setOpen(true);
        }, 900);
      }
    } catch {
      // ignore storage errors
    }

    return () => {
      window.removeEventListener('zahed:open-permissions-setup', onOpenManual);
      if (timer) window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dismissModal = () => {
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, '1');
    } catch {
      // ignore
    }
    setOpen(false);
  };

  const activateLocation = async () => {
    setLocStatus('working');
    const result = await detectUserLocationSmart(loadSavedPrayerLocation());
    savePrayerLocation(result.location);
    setLocStatus('done');
    setLocDetail(isAr ? result.noteAr : result.noteEn);
  };

  const activateNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifStatus('limited');
      setNotifDetail(isAr ? 'الإشعارات غير متاحة في هذا الإطار' : 'Notifications unavailable here');
      return;
    }
    setNotifStatus('working');
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        setNotifStatus('done');
        setNotifDetail(isAr ? 'تم تفعيل تنبيهات الأذان والمهام ✓' : 'Prayer & task alerts active ✓');
        await showSystemNotification(
          isAr ? 'مرحباً بك في الزاهد' : 'Welcome to Al-Zahid',
          isAr
            ? 'تم تفعيل إشعارات الأذان والمهام اليومية بنجاح.'
            : 'Adhan and daily worship notifications are now active.',
          'zahed-onboarding-welcome'
        );
      } else {
        setNotifStatus('limited');
        setNotifDetail(
          inIframe
            ? isAr
              ? 'افتح التطبيق في المتصفح الكامل لتفعيل الإشعارات'
              : 'Open in full browser to allow notifications'
            : isAr
              ? 'لم يُمنح الإذن — يمكنك تفعيله من إعدادات المتصفح'
              : 'Permission not granted — enable in browser settings'
        );
      }
    } catch {
      setNotifStatus('limited');
      setNotifDetail(
        isAr ? 'افتح التطبيق في المتصفح الكامل لتفعيل الإشعارات' : 'Open in full browser for alerts'
      );
    }
  };

  const activateAudioAndAdhan = async () => {
    setAudioStatus('working');
    unlockAudioContext();
    const prefs = loadWorshipPrefs();
    saveWorshipPrefs({ ...prefs, soundEnabled: true, adhanEnabled: true });
    playBeadTick('bead');
    const cached = await cacheAdhanVoiceOffline(prefs.adhanVoiceId);
    setAudioStatus('done');
    setAudioDetail(
      cached
        ? isAr
          ? 'الأصوات مفعّلة وصوت الأذان محفوظ للعمل أوفلاين ✓'
          : 'Sounds active & Adhan cached offline ✓'
        : isAr
          ? 'تم تفعيل أصوات التكات والتنبيهات ✓'
          : 'Tactile clicks & chimes active ✓'
    );
  };

  const activateCompass = async () => {
    if (inIframe) {
      setCompassStatus('limited');
      setCompassDetail(
        isAr
          ? 'إطار المعاينة يمنع حساس البوصلة — افتح التطبيق في المتصفح الكامل'
          : 'Preview frame blocks compass sensor — open in full browser'
      );
      return;
    }
    if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
      setCompassStatus('limited');
      setCompassDetail(isAr ? 'هذا الجهاز لا يحتوي على حساس بوصلة' : 'No compass sensor on device');
      return;
    }
    setCompassStatus('working');
    const DOStatic = DeviceOrientationEvent as unknown as DeviceOrientationWithPermission;
    if (typeof DOStatic.requestPermission === 'function') {
      try {
        const res = await DOStatic.requestPermission();
        if (res === 'granted') {
          setCompassStatus('done');
          setCompassDetail(isAr ? 'حساس البوصلة الحية مفعّل ✓' : 'Live compass sensor enabled ✓');
        } else {
          setCompassStatus('limited');
          setCompassDetail(isAr ? 'تم رفض إذن الحساس' : 'Sensor permission denied');
        }
      } catch {
        setCompassStatus('limited');
        setCompassDetail(isAr ? 'تعذّر تفعيل الحساس في هذا الإطار' : 'Could not enable sensor here');
      }
    } else {
      setCompassStatus('done');
      setCompassDetail(isAr ? 'حساس البوصلة جاهز للعمل تلقائياً ✓' : 'Compass sensor ready ✓');
    }
  };

  const activateMicrophone = async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicStatus('limited');
      setMicDetail(
        isAr
          ? 'الميكروفون غير متاح في هذا العرض — افتح التطبيق في المتصفح الكامل'
          : 'Microphone unavailable here — open in full browser'
      );
      return;
    }
    setMicStatus('working');
    try {
      // Acquire via the shared session mic manager and mute immediately (keeps permission warm across Hifz, Mushaf & Voice Recording with ZERO second prompt!)
      await acquireSharedMicStream();
      muteSharedMicStream();
      setMicStatus('done');
      setMicDetail(
        isAr
          ? 'تم تفعيل الميكروفون للتسميع الصوتي والتسجيل (لن يطلب الإذن مجدداً) ✓'
          : 'Microphone enabled for recitation & voice recording (no repeat prompt) ✓'
      );
    } catch {
      setMicStatus('limited');
      setMicDetail(
        inIframe
          ? isAr
            ? 'افتح التطبيق في المتصفح الكامل لمنح إذن الميكروفون'
            : 'Open in full browser to grant microphone access'
          : isAr
            ? 'لم يُمنح إذن الميكروفون — فعّله من إعدادات الموقع في المتصفح'
            : 'Microphone permission denied — enable in site settings'
      );
    }
  };

  const activateBiometrics = async () => {
    setBioStatus('working');
    const supported = await isBiometricSupported();
    if (!supported) {
      setBioStatus('limited');
      setBioDetail(
        inIframe
          ? isAr
            ? 'افتح التطبيق في المتصفح الكامل لتفعيل البصمة'
            : 'Open in full browser to enable biometrics'
          : isAr
            ? 'هذا المتصفح لا يدعم البصمة حالياً'
            : 'Biometrics unavailable on this browser'
      );
      return;
    }

    if (user?.email) {
      const providerId = user.providerData?.[0]?.providerId;
      const res = await registerBiometricForAccount({
        email: user.email,
        displayName: profile?.displayName || user.displayName || user.email,
        provider: providerId === 'google.com' ? 'google' : 'password',
      });
      if (res.ok) {
        setBioStatus('done');
        setBioDetail(isAr ? res.messageAr : res.messageEn);
      } else {
        setBioStatus('limited');
        setBioDetail(isAr ? res.messageAr : res.messageEn);
      }
      return;
    }

    // Guest user: arm biometric preference so it auto-enables on sign-in / sign-up
    setBiometricWantedPreference(true);
    setBioStatus('done');
    setBioDetail(
      isAr ? 'مفعّلة — سترتبط تلقائياً فور تسجيل الدخول ✓' : 'Enabled — links automatically on sign-in ✓'
    );
  };

  const handleEnableAll = async () => {
    setBusyAll(true);
    // Step 1: Synchronous audio unlock & offline Adhan preparation (no OS popup collision)
    unlockAudioContext();
    if (audioStatus !== 'done') {
      await activateAudioAndAdhan();
    }

    // Step 2: Request browser permissions SEQUENTIALLY one-by-one (skipping already-granted ones)
    // so browsers NEVER collide, drop, or double-prompt permissions!
    if (micStatus !== 'done') {
      await activateMicrophone();
    }
    if (locStatus !== 'done') {
      await activateLocation();
    }
    if (notifStatus !== 'done') {
      await activateNotifications();
    }
    if (compassStatus !== 'done' && !inIframe) {
      await activateCompass();
    }
    if (bioStatus !== 'done') {
      await activateBiometrics();
    }

    playCompletionChime();
    setBusyAll(false);
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, '1');
    } catch {
      // ignore
    }
  };

  if (!open) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '/';

  const rows = [
    {
      id: 'loc',
      icon: MapPin,
      title: isAr ? 'تحديد الموقع ومواقيت الصلاة' : 'Location & Accurate Prayer Times',
      desc: isAr
        ? 'لضبط مواقيت الصلاة الخمس واتجاه القبلة حسب مدينتك تلقائياً.'
        : 'Sets your local prayer schedule and exact Qibla angle automatically.',
      status: locStatus,
      detail: locDetail,
      onRun: activateLocation,
    },
    {
      id: 'notif',
      icon: Bell,
      title: isAr ? 'الإشعارات والتشغيل في الخلفية والأذان' : 'Background Alerts, Adhan & Adhkar',
      desc: isAr
        ? 'لتنبيهك بالأذان والأذكار ومهامك اليومية وأيام الصيام الفعلية حتى والتطبيق في الخلفية بعد التثبيت.'
        : 'Delivers Adhan, Adhkar, daily tasks, and fasting reminders in the background after install.',
      status: notifStatus,
      detail: notifDetail,
      onRun: activateNotifications,
    },
    {
      id: 'mic',
      icon: Mic,
      title: isAr ? 'الميكروفون والتسميع الصوتي والتسجيل' : 'Microphone & Voice Recitation',
      desc: isAr
        ? 'لتشغيل مدرّب الحفظ والتسميع الصوتي والتسجيل الصوتي الداخلي بسلاسة.'
        : 'Enables Quran voice recitation checking and audio recording smoothly.',
      status: micStatus,
      detail: micDetail,
      onRun: activateMicrophone,
    },
    {
      id: 'audio',
      icon: Volume2,
      title: isAr ? 'الأصوات وتجهيز الأذان أوفلاين' : 'Sounds & Offline Adhan Cache',
      desc: isAr
        ? 'لتفعيل تكة السبحة وحفظ صوت الأذان على جهازك ليعمل بدون إنترنت.'
        : 'Enables tactile clicks and saves the Adhan voice for offline playback.',
      status: audioStatus,
      detail: audioDetail,
      onRun: activateAudioAndAdhan,
    },
    {
      id: 'compass',
      icon: Compass,
      title: isAr ? 'حساس البوصلة الحية للقبلة' : 'Live Qibla Compass Sensor',
      desc: isAr
        ? 'لتوجيه مؤشر الكعبة مباشرة مع حركة هاتفك في أي اتجاه.'
        : 'Rotates the Kaaba pointer smoothly as you turn your phone.',
      status: compassStatus,
      detail: compassDetail,
      onRun: activateCompass,
    },
    {
      id: 'biometric',
      icon: Fingerprint,
      title: isAr ? 'تسجيل الدخول بالبصمة' : 'Biometric Quick Sign-In',
      desc: isAr
        ? 'لتسجيل دخولك السريع ببصمة الإصبع أو الوجه بكل أمان.'
        : 'Sign in quickly and securely with Fingerprint or Face ID.',
      status: bioStatus,
      detail: bioDetail,
      onRun: activateBiometrics,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-[var(--zahed-midnight)]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'تجهيز أذونات تطبيق الزاهد' : 'Al-Zahid Permissions Setup'}
    >
      <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/50 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5 text-[var(--zahed-gold)]" />
            </div>
            <div>
              <h2 className="font-editorial text-lg sm:text-xl font-bold leading-snug">
                {isAr ? 'تجهيز أذونات الزاهد' : 'Set Up Al-Zahid Permissions'}
              </h2>
              <p className="text-xs text-[var(--zahed-ivory)]/80 mt-0.5 leading-relaxed">
                {isAr
                  ? 'فعّل الموقع والميكروفون والإشعارات بالخلفية والأصوات والبوصلة من البداية ليعمل الأذان والتسميع والقبلة بأعلى دقة.'
                  : 'Enable location, microphone, background alerts, audio, and compass upfront for accurate Adhan, recitation, and Qibla.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={dismissModal}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[var(--zahed-ivory)]/80 hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-3">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <div
                key={row.id}
                className={`rounded-xl border p-3.5 flex items-start justify-between gap-3 transition-colors ${
                  row.status === 'done'
                    ? 'border-emerald-500/45 bg-emerald-500/10'
                    : row.status === 'limited'
                      ? 'border-amber-500/40 bg-amber-500/5'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      row.status === 'done'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[var(--bg-surface-subtle)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                    }`}
                  >
                    {row.status === 'working' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : row.status === 'done' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--text-primary)]">{row.title}</div>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                      {row.desc}
                    </p>
                    {row.detail && (
                      <p
                        className={`text-[11px] font-semibold mt-1 ${
                          row.status === 'done'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {row.detail}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={row.status === 'working'}
                  onClick={row.onRun}
                  className={`h-8 px-3 rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors disabled:opacity-60 ${
                    row.status === 'done'
                      ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                      : 'bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  {row.status === 'done'
                    ? isAr
                      ? 'تم ✓'
                      : 'Done ✓'
                    : isAr
                      ? 'تفعيل'
                      : 'Enable'}
                </button>
              </div>
            );
          })}

          {/* Clear note + one-tap breakout link when previewing inside an iframe */}
          {inIframe && (
            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)] p-3.5 space-y-2.5">
              <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                {isAr
                  ? 'ملاحظة مهمة: أنت تتصفح التطبيق حالياً داخل إطار معاينة مُقيّد، والمتصفح يمنع حساس البوصلة وGPS المباشر والإشعارات في الخلفية داخل الإطارات. للحصول على البوصلة الحية وتثبيت التطبيق على هاتفك، افتحه في المتصفح الكامل:'
                  : 'Important: You are viewing inside an embedded preview frame, which restricts live compass sensors, native GPS, and background notifications. Open in your full mobile browser for full hardware access and app install:'}
              </p>
              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-10 px-4 rounded-xl border border-[var(--zahed-gold)] bg-[var(--bg-surface)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-[var(--zahed-gold)]/10 transition-colors"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>
                  {isAr ? 'فتح التطبيق في المتصفح الكامل' : 'Open App in Full Browser'}
                </span>
              </a>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-4 sm:px-5 py-3.5 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <button
            type="button"
            disabled={busyAll}
            onClick={handleEnableAll}
            className="flex-1 h-11 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 disabled:opacity-60"
          >
            {busyAll ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isAr ? 'جارٍ تفعيل الأذونات...' : 'Enabling permissions...'}</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>{isAr ? 'تفعيل جميع الأذونات الآن' : 'Enable All Permissions Now'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={dismissModal}
            className="h-11 px-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {locStatus === 'done' || audioStatus === 'done'
              ? isAr
                ? 'المتابعة للتطبيق'
                : 'Continue to App'
              : isAr
                ? 'لاحقاً'
                : 'Later'}
          </button>
        </div>
      </div>
    </div>
  );
};
