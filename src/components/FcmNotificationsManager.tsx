import React, { useEffect, useState } from 'react';
import { BellRing, ExternalLink, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import {
  subscribeForegroundFcmMessages,
  syncExistingFcmTokenIfGranted,
  type ForegroundFcmMessage,
} from '../lib/fcmNotificationService';
import { refreshExistingWebPushScheduleIfSubscribed } from '../lib/offlinePrayerScheduleSync';
import { loadSavedPrayerLocation } from '../lib/prayerTimesService';
import { loadWorshipPrefs } from '../lib/worshipAudioEngine';

/**
 * Silent Foreground Toast & Auto-Sync Manager:
 * - Displays an accessible in-app Toast whenever a push arrives while browsing.
 * - Silently re-syncs the 30-day Prayer Web Push schedule + Firestore device token
 *   whenever Notification permission is already granted (zero duplicate popups —
 *   all permission prompts live strictly inside the unified Permissions Center).
 */
export const FcmNotificationsManager: React.FC = () => {
  const { lang, theme } = useApp();
  const { user, authReady } = useAuth();
  const isAr = lang === 'ar';
  const isDark = theme === 'dark';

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

  // 2) Silent auto-sync on boot when notifications are already granted
  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;
    const timer = window.setTimeout(() => {
      const loc = loadSavedPrayerLocation();
      const prefs = loadWorshipPrefs();
      void refreshExistingWebPushScheduleIfSubscribed(loc, prefs, isAr);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [isAr]);

  // 3) Auto-sync device push token to Firestore `fcm_tokens` when verified user signs in
  useEffect(() => {
    if (!authReady || !user?.uid || !user.emailVerified) return;
    void syncExistingFcmTokenIfGranted(lang);
  }, [authReady, user?.uid, user?.emailVerified, lang]);

  const handleToastNavigate = (toast: ForegroundFcmMessage) => {
    setActiveToasts((prev) => prev.filter((item) => item.id !== toast.id));
    if (toast.url && toast.url.startsWith('/')) {
      window.history.pushState({}, '', toast.url);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  if (activeToasts.length === 0) return null;

  return (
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
  );
};
