import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Download,
  Laptop,
  Link2,
  Monitor,
  Share,
  ShieldCheck,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import {
  DEFAULT_ANDROID_APK_URL,
  DEFAULT_LINUX_APPIMAGE_URL,
  DEFAULT_LINUX_DEB_URL,
  DEFAULT_WINDOWS_EXE_URL,
  DEFAULT_WINDOWS_PORTABLE_URL,
  useCms,
} from '../context/CmsContext';
import { WORKSPACE_LOCALES } from '../i18n/workspaceLocales';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { isNativeAndroidApk } from '../lib/nativeAndroidAdhanBridge';

interface PWAInstallButtonProps {
  lang: 'ar' | 'en';
  variant?: 'sidebar' | 'footer' | 'header';
}

type DownloadPlatformTab = 'android' | 'windows' | 'linux' | 'ios';

function sanitizeSafeDownloadUrl(raw?: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') return parsed.href;
  } catch {
    return '';
  }
  return '';
}

function isRunningInDesktopApp(): boolean {
  if (typeof window === 'undefined') return false;
  const bridge = (window as unknown as { __ZAHED_DESKTOP__?: { isDesktopApp?: boolean } })
    .__ZAHED_DESKTOP__;
  return Boolean(bridge?.isDesktopApp);
}

function detectInitialPlatform(isIOS: boolean): DownloadPlatformTab {
  if (isIOS) return 'ios';
  if (typeof navigator === 'undefined') return 'android';
  const ua = navigator.userAgent || '';
  if (/Android/i.test(ua)) return 'android';
  if (/Windows/i.test(ua)) return 'windows';
  if (/Linux|X11/i.test(ua) && !/Android/i.test(ua)) return 'linux';
  return 'android';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  lang,
  variant = 'sidebar',
}) => {
  const { locale } = useApp();
  const { isSuperAdmin } = useAuth();
  const { settings, saveSiteSettings } = useCms();
  const isAr = lang === 'ar';
  const pwaCopy = WORKSPACE_LOCALES[locale].pwa;
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const defaultTab = useMemo(() => detectInitialPlatform(isIOS), [isIOS]);
  const [selectedTab, setSelectedTab] = useState<DownloadPlatformTab>(defaultTab);
  const [showModal, setShowModal] = useState(false);

  const [adminAndroidInput, setAdminAndroidInput] = useState('');
  const [adminWindowsInput, setAdminWindowsInput] = useState('');
  const [adminLinuxInput, setAdminLinuxInput] = useState('');
  const [adminSaving, setAdminSaving] = useState(false);
  const [adminSavedMsg, setAdminSavedMsg] = useState<string | null>(null);

  const inNativeApk = isNativeAndroidApk();
  const inDesktopApp = isRunningInDesktopApp();

  const envApkUrl = sanitizeSafeDownloadUrl(
    (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_ANDROID_APK_URL
  );
  const activeAndroidUrl =
    sanitizeSafeDownloadUrl(settings.theme.androidApkUrl) || envApkUrl || DEFAULT_ANDROID_APK_URL;
  const activeWindowsUrl =
    sanitizeSafeDownloadUrl(settings.theme.windowsExeUrl) || DEFAULT_WINDOWS_EXE_URL;
  const activeWindowsPortableUrl =
    sanitizeSafeDownloadUrl(settings.theme.windowsPortableUrl) || DEFAULT_WINDOWS_PORTABLE_URL;
  const activeLinuxAppImageUrl =
    sanitizeSafeDownloadUrl(settings.theme.linuxAppImageUrl) || DEFAULT_LINUX_APPIMAGE_URL;
  const activeLinuxDebUrl =
    sanitizeSafeDownloadUrl(settings.theme.linuxDebUrl) || DEFAULT_LINUX_DEB_URL;

  // Hide sidebar/footer promo if already inside installed native app (except for Super Admin),
  // while keeping the compact top-header download hub always accessible for downloading other platforms.
  if (variant !== 'header' && !isSuperAdmin && (inNativeApk || inDesktopApp)) return null;

  const openDownloadModal = () => {
    setSelectedTab(detectInitialPlatform(isIOS));
    setAdminAndroidInput(activeAndroidUrl);
    setAdminWindowsInput(activeWindowsUrl);
    setAdminLinuxInput(activeLinuxAppImageUrl);
    setAdminSavedMsg(null);
    setShowModal(true);
  };

  const handleSaveAdminLinks = async () => {
    const cleanAndroid = sanitizeSafeDownloadUrl(adminAndroidInput) || DEFAULT_ANDROID_APK_URL;
    const cleanWindows = sanitizeSafeDownloadUrl(adminWindowsInput) || DEFAULT_WINDOWS_EXE_URL;
    const cleanLinux = sanitizeSafeDownloadUrl(adminLinuxInput) || DEFAULT_LINUX_APPIMAGE_URL;

    setAdminSaving(true);
    setAdminSavedMsg(null);
    try {
      await saveSiteSettings(
        {
          ...settings,
          theme: {
            ...settings.theme,
            androidApkUrl: cleanAndroid,
            windowsExeUrl: cleanWindows,
            linuxAppImageUrl: cleanLinux,
          },
        },
        'Update multi-platform app download URLs'
      );
      setAdminSavedMsg(
        isAr
          ? 'تم حفظ روابط التحميل لجميع الأنظمة بنجاح ✓'
          : 'All platform download links saved ✓'
      );
    } finally {
      setAdminSaving(false);
    }
  };

  const sidebarTitle = isAr ? 'تحميل تطبيق الزاهد' : 'Download Al-Zahid App';
  const sidebarSub = isAr
    ? 'أندرويد • ويندوز • لينكس • آيفون وآيباد'
    : 'Android • Windows • Linux • iOS';
  const footerLabel = isAr ? 'تحميل التطبيق (لكل الأجهزة)' : 'Download App (All Devices)';

  const tabs: Array<{
    id: DownloadPlatformTab;
    labelAr: string;
    labelEn: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'android',
      labelAr: 'أندرويد وتابلت',
      labelEn: 'Android',
      icon: <Smartphone className="w-3.5 h-3.5 shrink-0" />,
    },
    {
      id: 'windows',
      labelAr: 'ويندوز',
      labelEn: 'Windows',
      icon: <Monitor className="w-3.5 h-3.5 shrink-0" />,
    },
    {
      id: 'linux',
      labelAr: 'لينكس',
      labelEn: 'Linux',
      icon: <Terminal className="w-3.5 h-3.5 shrink-0" />,
    },
    {
      id: 'ios',
      labelAr: 'آيفون وآيباد',
      labelEn: 'iPhone & iPad',
      icon: <Laptop className="w-3.5 h-3.5 shrink-0" />,
    },
  ];

  return (
    <>
      <button
        type="button"
        onClick={openDownloadModal}
        aria-label={
          isAr
            ? 'تحميل تطبيق الزاهد (أندرويد، ويندوز، لينكس، آيفون)'
            : 'Download Al-Zahid App (Android, Windows, Linux, iOS)'
        }
        title={
          isAr
            ? 'تحميل التطبيق (أندرويد • ويندوز • لينكس • آيفون)'
            : 'Download App (Android • Windows • Linux • iOS)'
        }
        className={
          variant === 'header'
            ? 'w-8 h-8 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-[var(--accent-secondary)] hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)] active:scale-95 transition-all shrink-0 cursor-pointer'
            : variant === 'sidebar'
              ? 'w-full min-h-[46px] flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] active:scale-[0.99] text-start transition-all cursor-pointer'
              : 'min-h-[36px] inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer whitespace-nowrap'
        }
      >
        <Download className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
        {variant === 'sidebar' ? (
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-[var(--text-primary)] truncate">
              {sidebarTitle}
            </div>
            <div className="text-[11px] text-[var(--text-muted)] truncate">{sidebarSub}</div>
          </div>
        ) : variant === 'footer' ? (
          <span>{footerLabel}</span>
        ) : null}
      </button>

      {showModal &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'تحميل تطبيق الزاهد لجميع الأجهزة' : 'Download Al-Zahid App'}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-xs p-3 sm:p-4"
            onClick={() => setShowModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] p-5 shadow-2xl space-y-4"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                    <Download className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-editorial text-base font-bold leading-tight">
                      {isAr ? 'تحميل تطبيق «الزاهد» لجميع الأجهزة' : 'Download Al-Zahid for All Devices'}
                    </h3>
                    <p className="text-[11px] text-[var(--text-muted)] truncate">
                      {isAr
                        ? 'اختر نوع جهازك للتحميل المباشر والتثبيت'
                        : 'Select your device platform for direct download'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="w-8 h-8 rounded-lg hover:bg-[var(--bg-surface-subtle)] inline-flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* 4 Platform Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                {tabs.map((tab) => {
                  const active = selectedTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedTab(tab.id)}
                      className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab.icon}
                      <span className="truncate">{isAr ? tab.labelAr : tab.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: ANDROID & ANDROID TABLETS */}
              {selectedTab === 'android' && (
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/80 p-3.5 space-y-3">
                  <ul className="text-xs text-[var(--text-secondary)] space-y-1.5 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'يعمل على جميع هواتف أندرويد وأجهزة التابلت (سامسونج وهواوي ولينوفو وشاومي).'
                          : 'Works natively on all Android phones and Android tablets.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'أذان وإقامة وأذكار أوفلاين + استمرار القرآن بالخلفية + جوهرة الزاهد فوق التطبيقات.'
                          : 'Offline Adhan & Adhkar + Background Quran + Floating Al-Zahid Jewel.'}
                      </span>
                    </li>
                  </ul>

                  <a
                    href={activeAndroidUrl}
                    download="Al-Zahid-Android.apk"
                    rel="noopener noreferrer"
                    className="w-full min-h-[46px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr ? 'تحميل تطبيق الأندرويد والتابلت مباشرة' : 'Download Android APK'}
                    </span>
                  </a>

                  <ol className="text-[11px] text-[var(--text-muted)] space-y-1 list-decimal ps-4 leading-relaxed">
                    <li>
                      {isAr
                        ? 'بعد التحميل افتح الملف واضغط تثبيت.'
                        : 'Open the downloaded APK file and tap Install.'}
                    </li>
                    <li>
                      {isAr
                        ? 'إذا طلب الهاتف إذن التثبيت من هذا المصدر، اسمح به ثم أكمل التثبيت.'
                        : 'Allow installing from this source if prompted by Android.'}
                    </li>
                    <li>
                      {isAr
                        ? 'افتح التطبيق واضغط تفعيل الأذونات لتشغيل الأذان والجوهرة العائمة.'
                        : 'Open the app and grant permissions for Adhan and Floating Jewel.'}
                    </li>
                  </ol>
                </div>
              )}

              {/* TAB 2: WINDOWS DESKTOP & WINDOWS TABLETS */}
              {selectedTab === 'windows' && (
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/80 p-3.5 space-y-3">
                  <ul className="text-xs text-[var(--text-secondary)] space-y-1.5 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'تطبيق سطح مكتب مستقل لأجهزة الكمبيوتر واللابتوب وتابلت ويندوز (٦٤ بت).'
                          : 'Standalone desktop app for Windows PCs, laptops, and Surface tablets (64-bit).'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'يتصغّر في شريط المهام بجوار الساعة عند الإغلاق ليستمر الأذان والقرآن والأذكار في الخلفية.'
                          : 'Minimizes cleanly to the System Tray so Adhan, Quran, and Adhkar keep running.'}
                      </span>
                    </li>
                  </ul>

                  <div className="space-y-2">
                    <a
                      href={activeWindowsUrl}
                      download="Al-Zahid-Windows-Setup.exe"
                      rel="noopener noreferrer"
                      className="w-full min-h-[46px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr ? 'تحميل نسخة التثبيت لويندوز (الموصى بها)' : 'Download Windows Installer (.exe)'}
                      </span>
                    </a>

                    <a
                      href={activeWindowsPortableUrl}
                      download="Al-Zahid-Windows-Portable.exe"
                      rel="noopener noreferrer"
                      className="w-full min-h-[40px] px-4 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold text-xs inline-flex items-center justify-center gap-2 hover:border-[var(--accent-gold)] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {isAr
                          ? 'أو تحميل النسخة المحمولة (تعمل فوراً بدون تثبيت)'
                          : 'Or Download Portable Windows App (.exe)'}
                      </span>
                    </a>
                  </div>

                  <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                    {isAr
                      ? 'ملاحظة عند أول تشغيل: إذا ظهرت رسالة حماية ويندوز، اضغط «معلومات إضافية» ثم «التشغيل على أي حال».'
                      : 'First launch note: if Windows SmartScreen appears, click "More info" then "Run anyway".'}
                  </p>
                </div>
              )}

              {/* TAB 3: LINUX DESKTOP */}
              {selectedTab === 'linux' && (
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/80 p-3.5 space-y-3">
                  <ul className="text-xs text-[var(--text-secondary)] space-y-1.5 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'تطبيق سطح مكتب كامل لأنظمة لينكس مع أيقونة في شريط المهام وتشغيل بالخلفية.'
                          : 'Full Linux desktop app with System Tray icon and background audio/notifications.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'نسخة شاملة تعمل على جميع توزيعات لينكس، بالإضافة إلى حزمة تثبيت رسمية لأوبونتو وديبيان.'
                          : 'Universal AppImage for all distros plus native DEB package for Ubuntu/Debian.'}
                      </span>
                    </li>
                  </ul>

                  <div className="space-y-2">
                    <a
                      href={activeLinuxAppImageUrl}
                      download="Al-Zahid-Linux.AppImage"
                      rel="noopener noreferrer"
                      className="w-full min-h-[46px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr ? 'تحميل نسخة لينكس الشاملة (لكل التوزيعات)' : 'Download Linux Universal (.AppImage)'}
                      </span>
                    </a>

                    <a
                      href={activeLinuxDebUrl}
                      download="Al-Zahid-Linux.deb"
                      rel="noopener noreferrer"
                      className="w-full min-h-[40px] px-4 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold text-xs inline-flex items-center justify-center gap-2 hover:border-[var(--accent-gold)] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {isAr ? 'تحميل حزمة أوبونتو وديبيان ومينت' : 'Download Ubuntu / Debian Package (.deb)'}
                      </span>
                    </a>
                  </div>
                </div>
              )}

              {/* TAB 4: IPHONE & IPAD (iOS / iPadOS) */}
              {selectedTab === 'ios' && (
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/80 p-3.5 space-y-3">
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isAr
                      ? 'لأن شركة أبل تمنع تثبيت التطبيقات من خارج متجرها الرسمي، يمكنك تثبيت «الزاهد» على الآيفون والآيباد مجاناً وبأيقونة مستقلة على الشاشة الرئيسية خلال ثوانٍ:'
                      : 'Because Apple restricts direct file installs outside the App Store, install Al-Zahid on iPhone & iPad directly via Safari in seconds:'}
                  </p>
                  <ol className="text-xs sm:text-sm text-[var(--text-primary)] space-y-2.5 leading-relaxed list-decimal ps-5">
                    <li>
                      {isAr ? (
                        <>
                          افتح الموقع من متصفح سفاري واضغط على زر <strong>المشاركة</strong>{' '}
                          <Share className="w-3.5 h-3.5 inline mx-0.5" /> بالأسفل.
                        </>
                      ) : (
                        <>
                          Open in Safari and tap the <strong>Share</strong>{' '}
                          <Share className="w-3.5 h-3.5 inline mx-0.5" /> button.
                        </>
                      )}
                    </li>
                    <li>
                      {isAr ? (
                        <>
                          اختر <strong>إضافة إلى الشاشة الرئيسية</strong> ثم اضغط <strong>إضافة</strong>.
                        </>
                      ) : (
                        <>
                          Tap <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.
                        </>
                      )}
                    </li>
                    <li>
                      {isAr
                        ? 'سيظهر التطبيق بأيقونته الكاملة على شاشة الآيفون والآيباد ويعمل بملء الشاشة.'
                        : 'The app icon will appear on your Home Screen and run full-screen.'}
                    </li>
                  </ol>
                </div>
              )}

              {/* Super Admin Quick Links Control */}
              {isSuperAdmin && (
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/5 p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isAr
                        ? 'إعداد السوبر أدمن: روابط التحميل المباشرة لكل الأنظمة'
                        : 'Super Admin: Multi-Platform Direct Download URLs'}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <input
                      type="url"
                      dir="ltr"
                      value={adminAndroidInput}
                      onChange={(e) => setAdminAndroidInput(e.target.value)}
                      placeholder={DEFAULT_ANDROID_APK_URL}
                      className="w-full h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] text-[var(--text-primary)]"
                    />
                    <input
                      type="url"
                      dir="ltr"
                      value={adminWindowsInput}
                      onChange={(e) => setAdminWindowsInput(e.target.value)}
                      placeholder={DEFAULT_WINDOWS_EXE_URL}
                      className="w-full h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] text-[var(--text-primary)]"
                    />
                    <input
                      type="url"
                      dir="ltr"
                      value={adminLinuxInput}
                      onChange={(e) => setAdminLinuxInput(e.target.value)}
                      placeholder={DEFAULT_LINUX_APPIMAGE_URL}
                      className="w-full h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] text-[var(--text-primary)]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    {adminSavedMsg ? (
                      <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        {adminSavedMsg}
                      </p>
                    ) : (
                      <span className="text-[10px] text-[var(--text-muted)]">
                        {isAr ? 'مربوط تلقائياً بإصدارات المشروع الرسمية' : 'Auto-linked to official releases'}
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={adminSaving}
                      onClick={handleSaveAdminLinks}
                      className="h-8 px-3 rounded-lg bg-emerald-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0 disabled:opacity-60"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>{adminSaving ? '...' : isAr ? 'حفظ الروابط' : 'Save Links'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Optional Browser Quick Install Fallback */}
              {!isIOS && !isInstalled && isInstallable && (
                <div className="pt-1 border-t border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={async () => {
                      setShowModal(false);
                      await install();
                    }}
                    className="w-full min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface-subtle)] text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
                  >
                    {isAr
                      ? 'أو تثبيت اختصار المتصفح السريع بدون تحميل ملفات'
                      : 'Or install lightweight Browser Web App'}
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-full min-h-[40px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                {pwaCopy.gotIt}
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
