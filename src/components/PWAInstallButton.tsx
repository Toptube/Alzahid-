import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Smartphone, Share, WifiOff, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WORKSPACE_LOCALES } from '../i18n/workspaceLocales';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: 'ar' | 'en';
  variant?: 'sidebar' | 'footer';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  lang,
  variant = 'sidebar',
}) => {
  const { locale } = useApp();
  const isAr = lang === 'ar';
  const pwaCopy = WORKSPACE_LOCALES[locale].pwa;
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  // Only show in footer when installable or on iOS; in sidebar always available for easy discovery
  if (variant === 'footer' && !isInstallable && !isIOS) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'sidebar'
            ? 'w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] active:scale-[0.99] text-start transition-all cursor-pointer'
            : 'min-h-[36px] inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer whitespace-nowrap'
        }
      >
        <Smartphone className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
        {variant === 'sidebar' ? (
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-[var(--text-primary)] truncate">
              {pwaCopy.installTitle}
            </div>
            <div className="text-[11px] text-[var(--text-muted)] truncate">
              {pwaCopy.installSub}
            </div>
          </div>
        ) : (
          <span>{pwaCopy.installShort}</span>
        )}
      </button>

      {showGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'تثبيت تطبيق الزاهد' : 'Install Al-Zahid App'}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setShowGuide(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-editorial text-base font-bold">
                  {isAr ? 'تثبيت «الزاهد» على الشاشة الرئيسية' : 'Install Al-Zahid on Home Screen'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="w-8 h-8 rounded-lg hover:bg-[var(--bg-surface-subtle)] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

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
                <ol className="text-xs sm:text-sm text-[var(--text-secondary)] space-y-2.5 leading-relaxed list-decimal ps-5">
                  <li>
                    {isAr ? (
                      <>
                        افتح قائمة المتصفح (النقاط الثلاث أعلى المتصفح).
                      </>
                    ) : (
                      <>Open your browser menu (three dots at top corner).</>
                    )}
                  </li>
                  <li>
                    {isAr ? (
                      <>
                        اختر <strong>تثبيت التطبيق (Install App)</strong> أو{' '}
                        <strong>إضافة إلى الشاشة الرئيسية</strong>.
                      </>
                    ) : (
                      <>
                        Select <strong>Install App</strong> or <strong>Add to Home Screen</strong>.
                      </>
                    )}
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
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

export const OfflineStatusBanner: React.FC<{ lang: 'ar' | 'en' }> = () => {
  const { locale } = useApp();
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 start-4 z-[80] flex items-center gap-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border border-[var(--zahed-gold)]/50 px-3.5 py-2 text-xs font-semibold shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
      <span>{WORKSPACE_LOCALES[locale].pwa.offlineBanner}</span>
    </div>
  );
};
