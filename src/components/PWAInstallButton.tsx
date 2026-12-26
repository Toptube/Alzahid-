import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Download,
  Link2,
  Share,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useCms } from '../context/CmsContext';
import { WORKSPACE_LOCALES } from '../i18n/workspaceLocales';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { isNativeAndroidApk } from '../lib/nativeAndroidAdhanBridge';

interface PWAInstallButtonProps {
  lang: 'ar' | 'en';
  variant?: 'sidebar' | 'footer';
}

function sanitizeSafeApkUrl(raw?: string): string {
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

  const [showModal, setShowModal] = useState(false);
  const [adminUrlInput, setAdminUrlInput] = useState('');
  const [adminSaving, setAdminSaving] = useState(false);
  const [adminSavedMsg, setAdminSavedMsg] = useState<string | null>(null);

  const inNativeApk = isNativeAndroidApk();

  const envApkUrl = sanitizeSafeApkUrl(
    (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_ANDROID_APK_URL
  );
  const cmsApkUrl = sanitizeSafeApkUrl(settings.theme.androidApkUrl);
  const activeApkUrl = cmsApkUrl || envApkUrl;

  const isAndroidDevice = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    return /Android/i.test(navigator.userAgent || '');
  }, []);

  // Already running inside the full Native Android APK -> hide download button cleanly
  if (inNativeApk) return null;

  // On iOS when already added to Home Screen as standalone PWA -> hide cleanly
  if (isIOS && isInstalled) return null;

  const openDownloadModal = () => {
    setAdminUrlInput(activeApkUrl);
    setAdminSavedMsg(null);
    setShowModal(true);
  };

  const handleSaveApkUrl = async () => {
    const cleaned = sanitizeSafeApkUrl(adminUrlInput);
    if (adminUrlInput.trim() && !cleaned) {
      setAdminSavedMsg(
        isAr
          ? 'يرجى إدخال رابط HTTPS صحيح لملف Al-Zahid-Android.apk'
          : 'Please enter a valid HTTPS link for Al-Zahid-Android.apk'
      );
      return;
    }
    setAdminSaving(true);
    setAdminSavedMsg(null);
    try {
      await saveSiteSettings(
        {
          ...settings,
          theme: {
            ...settings.theme,
            androidApkUrl: cleaned,
          },
        },
        'Update Android APK direct download URL'
      );
      setAdminSavedMsg(
        cleaned
          ? isAr
            ? 'تم حفظ وربط رابط تحميل تطبيق الأندرويد لجميع الزوار بنجاح ✓'
            : 'Android APK link saved & live for all visitors ✓'
          : isAr
            ? 'تم مسح رابط التحميل.'
            : 'APK link cleared.'
      );
    } finally {
      setAdminSaving(false);
    }
  };

  const sidebarTitle = isIOS
    ? pwaCopy.installTitle
    : isAr
      ? 'تحميل تطبيق الزاهد (APK)'
      : 'Download Al-Zahid App (APK)';

  const sidebarSub = isIOS
    ? pwaCopy.installSub
    : isAr
      ? 'تطبيق أندرويد الكامل: الأذان والجوهرة بالخلفية'
      : 'Full Android APK: Offline Adhan & Floating Jewel';

  const footerLabel = isIOS
    ? pwaCopy.installShort
    : isAr
      ? 'تحميل تطبيق الأندرويد (APK)'
      : 'Download Android APK';

  return (
    <>
      <button
        type="button"
        onClick={openDownloadModal}
        className={
          variant === 'sidebar'
            ? 'w-full min-h-[46px] flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] active:scale-[0.99] text-start transition-all cursor-pointer'
            : 'min-h-[36px] inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer whitespace-nowrap'
        }
      >
        {isIOS ? (
          <Smartphone className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
        ) : (
          <Download className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
        )}
        {variant === 'sidebar' ? (
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-[var(--text-primary)] truncate">
              {sidebarTitle}
            </div>
            <div className="text-[11px] text-[var(--text-muted)] truncate">{sidebarSub}</div>
          </div>
        ) : (
          <span>{footerLabel}</span>
        )}
      </button>

      {showModal &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'تحميل تطبيق الزاهد' : 'Download Al-Zahid App'}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
            onClick={() => setShowModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] p-5 shadow-2xl space-y-4"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-editorial text-base font-bold leading-tight">
                      {isIOS
                        ? isAr
                          ? 'تثبيت «الزاهد» على الآيفون'
                          : 'Install Al-Zahid on iPhone'
                        : isAr
                          ? 'تحميل تطبيق «الزاهد» الكامل للأندرويد'
                          : 'Download Full Al-Zahid Android App'}
                    </h3>
                    <p className="text-[11px] text-[var(--text-muted)] truncate">
                      {isIOS
                        ? isAr
                          ? 'نسخة الآيفون السريعة عبر Safari'
                          : 'iPhone & iPad Safari Home Screen App'
                        : isAr
                          ? 'أذان أوفلاين + القرآن والأذكار بالخلفية + جوهرة الزاهد'
                          : 'Offline Adhan + Background Quran & Adhkar + Floating Jewel'}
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

              {/* Android Full APK Section */}
              {!isIOS && (
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/80 p-3.5 space-y-3">
                  <ul className="text-xs text-[var(--text-secondary)] space-y-1.5 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'تشغيل الأذان والإقامة وأذكار الصباح والمساء أوفلاين حتى والتطبيق مغلق.'
                          : 'Offline Adhan, Iqamah & Daily Adhkar even when app is closed.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'استمرار القرآن والراديو والأذكار في الخلفية عند قفل الشاشة.'
                          : 'Continuous background Quran, Radio & Adhkar with locked screen.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'جوهرة الزاهد العائمة فوق جميع تطبيقات الهاتف للوصول السريع.'
                          : 'Real floating Al-Zahid Jewel overlay above all Android apps.'}
                      </span>
                    </li>
                  </ul>

                  {activeApkUrl ? (
                    <>
                      <a
                        href={activeApkUrl}
                        download="Al-Zahid-Android.apk"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[46px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
                      >
                        <Download className="w-4 h-4 shrink-0" />
                        <span>
                          {isAr
                            ? 'تحميل تطبيق الأندرويد المباشر (Al-Zahid.apk)'
                            : 'Download Android APK Now'}
                        </span>
                      </a>
                      <ol className="text-[11px] text-[var(--text-muted)] space-y-1 list-decimal ps-4 leading-relaxed">
                        <li>
                          {isAr
                            ? 'بعد انتهاء التحميل افتح ملف Al-Zahid-Android.apk واضغط تثبيت.'
                            : 'Open Al-Zahid-Android.apk once downloaded and tap Install.'}
                        </li>
                        <li>
                          {isAr
                            ? 'إذا طلب الهاتف إذن «التثبيت من هذا المصدر»، اسمح به ثم أكمل التثبيت.'
                            : 'Allow "Install from this source" if prompted by Android.'}
                        </li>
                        <li>
                          {isAr
                            ? 'افتح التطبيق واضغط «تفعيل الكل الآن» من الإعدادات لتشغيل الأذان والجوهرة.'
                            : 'Open the app and tap "Enable All Now" in Settings.'}
                        </li>
                      </ol>
                    </>
                  ) : (
                    <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-2.5 text-[11px] text-[var(--text-secondary)] leading-relaxed">
                      {isAr
                        ? 'ملف الأندرويد المباشر (APK) جاهز للبناء والربط — فور رفع النسخة من GitHub سيظهر زر التحميل المباشر هنا لجميع المستخدمين.'
                        : 'Direct Android APK link is not linked yet. Once published via GitHub Releases, the direct download button activates automatically.'}
                    </div>
                  )}
                </div>
              )}

              {/* Super Admin Instant APK Link Binder */}
              {isSuperAdmin && !isIOS && (
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/5 p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isAr
                        ? 'إعداد السوبر أدمن: ربط رابط تحميل ملف APK المباشر'
                        : 'Super Admin: Bind Direct Android APK Link'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="url"
                      dir="ltr"
                      value={adminUrlInput}
                      onChange={(e) => setAdminUrlInput(e.target.value)}
                      placeholder="https://github.com/USER/REPO/releases/download/android-latest/Al-Zahid-Android.apk"
                      className="flex-1 min-w-0 h-9 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] text-[var(--text-primary)]"
                    />
                    <button
                      type="button"
                      disabled={adminSaving}
                      onClick={handleSaveApkUrl}
                      className="h-9 px-3 rounded-lg bg-emerald-700 text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0 disabled:opacity-60"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>{adminSaving ? '...' : isAr ? 'حفظ' : 'Save'}</span>
                    </button>
                  </div>
                  {adminSavedMsg && (
                    <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {adminSavedMsg}
                    </p>
                  )}
                </div>
              )}

              {/* iPhone / iPad Safari Guide OR Secondary Web Install Fallback */}
              {isIOS ? (
                <ol className="text-xs sm:text-sm text-[var(--text-secondary)] space-y-2.5 leading-relaxed list-decimal ps-5">
                  <li>
                    {isAr ? (
                      <>
                        اضغط على زر <strong>المشاركة</strong>{' '}
                        <Share className="w-3.5 h-3.5 inline mx-0.5" /> أسفل متصفح Safari.
                      </>
                    ) : (
                      <>
                        Tap the <strong>Share</strong>{' '}
                        <Share className="w-3.5 h-3.5 inline mx-0.5" /> button in Safari.
                      </>
                    )}
                  </li>
                  <li>
                    {isAr ? (
                      <>
                        اختر <strong>إضافة إلى الشاشة الرئيسية (Add to Home Screen)</strong> ثم اضغط{' '}
                        <strong>إضافة</strong>.
                      </>
                    ) : (
                      <>
                        Scroll down and tap <strong>Add to Home Screen</strong>, then tap{' '}
                        <strong>Add</strong>.
                      </>
                    )}
                  </li>
                </ol>
              ) : (
                !isInstalled && (
                  <div className="pt-1 border-t border-[var(--border-hairline)] space-y-2">
                    {isInstallable ? (
                      <button
                        type="button"
                        onClick={async () => {
                          setShowModal(false);
                          await install();
                        }}
                        className="w-full min-h-[38px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface-subtle)] text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
                      >
                        {isAr
                          ? isAndroidDevice
                            ? 'أو تثبيت نسخة المتصفح السريعة (بدون APK)'
                            : 'أو تثبيت اختصار المتصفح على الكمبيوتر (PWA)'
                          : 'Or install lightweight Web App (PWA)'}
                      </button>
                    ) : (
                      <p className="text-[11px] text-[var(--text-muted)] text-center">
                        {isAr
                          ? 'ملاحظة: على هواتف آيفون يتم التثبيت من متصفح Safari → مشاركة → إضافة للشاشة الرئيسية.'
                          : 'Note: On iPhone/iPad, install via Safari → Share → Add to Home Screen.'}
                      </p>
                    )}
                  </div>
                )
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
