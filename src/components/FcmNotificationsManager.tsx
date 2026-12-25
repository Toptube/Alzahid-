import React, { useEffect, useState } from 'react';
import { Bell, BellRing, CheckCircle2, ExternalLink, Loader2, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { enableBackgroundWorkerAndNotifications } from '../lib/backgroundWorkerService';
import {
  isFcmPromptDismissed,
  requestFcmPermissionAndSyncToken,
  setFcmPromptDismissed,
  subscribeForegroundFcmMessages,
  syncExistingFcmTokenIfGranted,
  type ForegroundFcmMessage,
} from '../lib/fcmNotificationService';
import { sendSelfTestWebPush } from '../lib/offlinePrayerScheduleSync';

export const FcmNotificationsManager: React.FC = () => {
  const { lang, theme } = useApp();
  const { user, authReady } = useAuth();
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';

  const [showPromptBanner, setShowPromptBanner] = useState(false);
  const [busy, setBusy] = useState(false);
  const [testingPush, setTestingPush] = useState(false);
  const [activatedOk, setActivatedOk] = useState(false);
  const [statusNotice, setStatusNotice] = useState<{
    tone: 'success' | 'info' | 'warn';
    text: string;
  } | null>(null);
  const [activeToasts, setActiveToasts] = useState<ForegroundFcmMessage[]>([]);

  // 1) Subscribe to foreground push messages (FCM + built-in W3C Web Push)
  useEffect(() => {
    const unsub = subscribeForegroundFcmMessages((msg) => {
      setActiveToasts((prev) => [msg, ...prev].slice(0, 3));
      window.setTimeout(() => {
        setActiveToasts((prev) => prev.filter((item) => item.id !== msg.id));
      }, 9500);
    });
    return unsub;
  }, []);

  // 2) Auto-sync device push token to Firestore `fcm_tokens` when verified user signs in
  useEffect(() => {
    if (!authReady || !user?.uid || !user.emailVerified) return;
    void syncExistingFcmTokenIfGranted(lang);
  }, [authReady, user?.uid, user?.emailVerified, lang]);

  // 3) Listen for explicit trigger event (`zahed:open-fcm-prompt`) and show gentle prompt if permission is default
  useEffect(() => {
    const onOpenPrompt = () => {
      setStatusNotice(null);
      setActivatedOk(false);
      setShowPromptBanner(true);
    };
    window.addEventListener('zahed:open-fcm-prompt', onOpenPrompt);

    let timer: number | undefined;
    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'default' &&
      !isFcmPromptDismissed()
    ) {
      timer = window.setTimeout(() => {
        setShowPromptBanner(true);
      }, 6500);
    }

    return () => {
      window.removeEventListener('zahed:open-fcm-prompt', onOpenPrompt);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  const handleActivateNotifications = async () => {
    if (busy) return;
    setBusy(true);
    setStatusNotice(null);
    try {
      await enableBackgroundWorkerAndNotifications().catch(() => null);
      const res = await requestFcmPermissionAndSyncToken(lang);

      if (res.ok) {
        setFcmPromptDismissed(true);
        setActivatedOk(true);
        setStatusNotice({
          tone: 'success',
          text:
            res.reason === 'synced_to_cloud'
              ? isAr
                ? 'تم تفعيل الإشعارات الخارجية وربط جهازك سحابياً بنجاح!'
                : 'External push notifications enabled and synced to your account!'
              : isAr
                ? 'تم تفعيل الإشعارات الخارجية على جهازك بنجاح!'
                : 'External push notifications enabled on this device!',
        });
      } else if (res.reason === 'permission_denied') {
        setStatusNotice({
          tone: 'warn',
          text: isAr
            ? 'تم رفض الإذن من المتصفح. يمكنك تفعيل الإشعارات لاحقاً من إعدادات الموقع.'
            : 'Permission was declined. You can allow notifications from browser site settings.',
        });
      } else {
        setStatusNotice({
          tone: 'warn',
          text: isAr
            ? 'تعذّر تفعيل الدفع الفوري في هذا المتصفح حالياً.'
            : 'Push notifications are not available in this browser right now.',
        });
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSendTestPush = async () => {
    if (testingPush) return;
    setTestingPush(true);
    try {
      const testRes = await sendSelfTestWebPush(lang);
      if (testRes.ok) {
        setStatusNotice({
          tone: 'success',
          text: isAr
            ? 'تم إرسال إشعار خارجي تجريبي لجهازك الآن ✓'
            : 'Live external test push sent to your device ✓',
        });
      } else if (testRes.reason === 'rate_limited') {
        setStatusNotice({
          tone: 'info',
          text: isAr ? 'انتظر بضع ثوانٍ ثم جرّب مرة أخرى.' : 'Wait a few seconds before testing again.',
        });
      } else {
        setStatusNotice({
          tone: 'warn',
          text: isAr
            ? 'تعذّر إرسال الإشعار التجريبي — تأكد من تثبيت التطبيق أو فتحه خارج الإطار المصغّر.'
            : 'Could not deliver test push — try opening the app directly in your browser.',
        });
      }
    } finally {
      setTestingPush(false);
    }
  };

  const handleDismissPrompt = () => {
    setFcmPromptDismissed(true);
    setShowPromptBanner(false);
  };

  const handleToastNavigate = (toast: ForegroundFcmMessage) => {
    setActiveToasts((prev) => prev.filter((item) => item.id !== toast.id));
    if (toast.url && toast.url.startsWith('/')) {
      window.history.pushState({}, '', toast.url);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <>
      {/* Foreground Push Toast Stack */}
      {activeToasts.length > 0 && (
        <div
          dir={isAr ? 'rtl' : 'ltr'}
          role="region"
          aria-live="polite"
          aria-label={isAr ? 'إشعارات موسوعة الزاهد' : 'Al-Zahid Notifications'}
          className="fixed top-4 inset-x-3 sm:inset-x-auto sm:end-4 z-[85] flex flex-col gap-2.5 sm:w-[360px] pointer-events-none"
        >
          {activeToasts.map((toast) => (
            <div
              key={toast.id}
              className={`pointer-events-auto rounded-2xl border-2 p-3.5 shadow-2xl backdrop-blur-md transition-all ${
                isDark
                  ? 'bg-[#0b231b]/95 border-[#d6ae55]/65 text-[#f6efe0]'
                  : 'bg-[#fdfaf2]/95 border-[#b88f38]/65 text-[#14372a]'
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isDark
                      ? 'bg-[#174a39] text-[#f3d17c]'
                      : 'bg-[#e9dfc5] text-[#144735]'
                  }`}
                >
                  <BellRing className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs sm:text-sm font-extrabold leading-snug">
                      {toast.title}
                    </h4>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveToasts((prev) => prev.filter((item) => item.id !== toast.id))
                      }
                      aria-label={isAr ? 'إغلاق الإشعار' : 'Dismiss notification'}
                      className="p-1 rounded-lg opacity-70 hover:opacity-100 hover:bg-black/10 transition shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs opacity-85 leading-relaxed">{toast.body}</p>
                  {toast.url && toast.url.startsWith('/') && (
                    <button
                      type="button"
                      onClick={() => handleToastNavigate(toast)}
                      className={`mt-1 inline-flex items-center gap-1 text-[11px] font-bold underline underline-offset-2 ${
                        isDark ? 'text-[#f3d17c]' : 'text-[#15523c]'
                      }`}
                    >
                      <span>{isAr ? 'فتح الآن' : 'Open now'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Dignified User-Initiated Notification Permission Prompt */}
      {showPromptBanner && (
        <div
          dir={isAr ? 'rtl' : 'ltr'}
          className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:start-4 z-[80] sm:w-[360px]"
        >
          <div
            className={`rounded-2xl border-2 p-4 shadow-2xl backdrop-blur-md space-y-3 ${
              isDark
                ? 'bg-[#0a221b]/95 border-[#cfa958]/60 text-[#f5eee0]'
                : 'bg-[#fdfaf2]/95 border-[#b88f38]/60 text-[#13382b]'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isDark
                    ? 'bg-[#154838] text-[#f3d17c]'
                    : 'bg-[#ebe1c7] text-[#144b37]'
                }`}
              >
                <Bell className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-extrabold leading-snug">
                    {isAr ? 'تفعيل إشعارات موسوعة الزاهد' : 'Enable Al-Zahid Notifications'}
                  </h3>
                  <button
                    type="button"
                    onClick={handleDismissPrompt}
                    aria-label={isAr ? 'إغلاق' : 'Close'}
                    className="p-1 rounded-lg opacity-70 hover:opacity-100 hover:bg-black/10 transition shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs opacity-80 leading-relaxed mt-1">
                  {isAr
                    ? 'استقبل تنبيهات الأذان والأذكار والإشعارات الخارجية مباشرة على جهازك حتى مع إغلاق التطبيق.'
                    : 'Receive Adhan reminders, daily Adhkar, and external push alerts even when the app is closed.'}
                </p>
              </div>
            </div>

            {statusNotice && (
              <div
                className={`flex items-start gap-2 rounded-xl px-3 py-2 text-xs font-bold leading-relaxed ${
                  statusNotice.tone === 'success'
                    ? isDark
                      ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/40'
                      : 'bg-emerald-50 text-emerald-900 border border-emerald-300'
                    : statusNotice.tone === 'info'
                      ? isDark
                        ? 'bg-amber-950/60 text-amber-200 border border-amber-500/40'
                        : 'bg-amber-50 text-amber-900 border border-amber-300'
                      : isDark
                        ? 'bg-red-950/60 text-red-200 border border-red-500/40'
                        : 'bg-red-50 text-red-900 border border-red-300'
                }`}
              >
                {statusNotice.tone === 'success' && (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{statusNotice.text}</span>
              </div>
            )}

            <div className="flex items-center gap-2">
              {activatedOk ? (
                <button
                  type="button"
                  disabled={testingPush}
                  onClick={() => void handleSendTestPush()}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-white transition cursor-pointer disabled:opacity-60 bg-[#14533e] hover:bg-[#19674d] border border-[#d6ae55]/50 shadow-sm"
                >
                  {testingPush ? (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  ) : (
                    <Send className="w-3.5 h-3.5 shrink-0 text-[#f3d17c]" />
                  )}
                  <span>{isAr ? 'إرسال إشعار تجريبي الآن' : 'Send Test Push Now'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleActivateNotifications()}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-white transition cursor-pointer disabled:opacity-60 bg-[#14533e] hover:bg-[#19674d] border border-[#d6ae55]/50 shadow-sm"
                >
                  {busy ? (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  ) : (
                    <BellRing className="w-4 h-4 shrink-0 text-[#f3d17c]" />
                  )}
                  <span>{isAr ? 'تفعيل الإشعارات' : 'Enable Notifications'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleDismissPrompt}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  isDark
                    ? 'border-white/15 text-white/80 hover:bg-white/10'
                    : 'border-black/15 text-black/75 hover:bg-black/5'
                }`}
              >
                {activatedOk ? (isAr ? 'تم' : 'Done') : isAr ? 'لاحقاً' : 'Later'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
