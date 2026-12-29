import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Bell, BellRing, CheckCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useChatbot } from '../../context/ChatbotContext';
import { useContent } from '../../context/ContentContext';
import {
  FAMILY_TREE_STORAGE_KEY,
  type FamilyTreeState,
} from '../../lib/familyTreeService';
import {
  buildActiveNotifications,
  clearMultipleNotificationIdsToday,
  clearNotificationIdToday,
  getClearedNotificationIdsToday,
  type ZahidNotificationItem,
} from '../../lib/notificationsCenterService';
import {
  fireBrowserAlertIfEnabled,
  getBrowserPushPermissionStatus,
  loadBrowserPushPrefs,
  requestBrowserPushPermission,
  saveBrowserPushPrefs,
  type BrowserPushPermissionStatus,
} from '../../lib/browserPushService';
const OPEN_RAFIQI_REPLY_EVENT = 'zahed:open-rafiqi-reply';

function readRecentCommunityMessages(): Array<{ id: string; senderName: string; text: string }> {
  try {
    const raw = localStorage.getItem(FAMILY_TREE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Partial<FamilyTreeState>;
    const msgs = Array.isArray(parsed.chatMessages) ? parsed.chatMessages : [];
    const cutoff = Date.now() - 48 * 60 * 60 * 1000; // last 48 hours
    return msgs
      .filter((m) => m && typeof m.text === 'string' && m.text.trim() && Number(m.timestamp || 0) >= cutoff)
      .slice(-5)
      .reverse()
      .map((m) => ({
        id: String(m.id || m.timestamp),
        senderName: String(m.senderName || 'عضو'),
        text: String(m.text || ''),
      }));
  } catch {
    return [];
  }
}

/**
 * Icon-Only Notification Bell + Crisp RTL Popover
 * -----------------------------------------------
 * - Compact icon-only trigger (NO "إشعارات" text label) so the top header
 *   stays balanced on 360px phones!
 * - Displays unread numeric badge (glowing red if Support has replied OR Super Admin
 *   has pending incoming user tickets/messages, gold otherwise).
 * - Clicking ANY notification performs its action AND immediately removes it.
 */
export const NotificationBellPopover: React.FC = () => {
  const { lang, navigate } = useApp();
  const { isStaff } = useAuth();
  const { myUnreadReplies, markSupportReplyRead, pendingAdminQuestions } = useChatbot();
  const { allEntries } = useContent();
  const isAr = lang === 'ar';

  const [open, setOpen] = useState(false);
  const [clearedIds, setClearedIds] = useState<Set<string>>(() => getClearedNotificationIdsToday());
  const [recentCommMsgs, setRecentCommMsgs] = useState(() => readRecentCommunityMessages());
  const [pushStatus, setPushStatus] = useState<BrowserPushPermissionStatus>(() =>
    getBrowserPushPermissionStatus()
  );
  const [pushPrefs, setPushPrefs] = useState(() => loadBrowserPushPrefs());
  const [pushTestSent, setPushTestSent] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleEnableBrowserPush = async () => {
    const res = await requestBrowserPushPermission(isAr);
    setPushStatus(res.status);
    setPushPrefs(loadBrowserPushPrefs());
  };

  const handleToggleBrowserPushEnabled = () => {
    const next = { ...pushPrefs, enabled: !pushPrefs.enabled };
    saveBrowserPushPrefs(next);
    setPushPrefs(next);
  };

  const handleTestBrowserPush = async () => {
    const ok = await fireBrowserAlertIfEnabled({
      kind: 'support_or_admin',
      title: isAr ? 'اختبار إشعارات الزاهد 🔔' : 'Al-Zahid Notification Test 🔔',
      body: isAr
        ? 'الإشعارات الخارجية تعمل بنجاح! ستصلك تنبيهات الأذان والورد ورسائل الدعم فوراً.'
        : 'External browser alerts are active for Adhan, daily reminders, and support messages.',
      tag: `zahed-test-${Date.now()}`,
    });
    if (ok) {
      setPushTestSent(true);
      window.setTimeout(() => setPushTestSent(false), 2200);
    }
  };

  useEffect(() => {
    if (!isStaff) return;
    const syncComm = () => setRecentCommMsgs(readRecentCommunityMessages());
    window.addEventListener('storage', syncComm);
    const timer = window.setInterval(syncComm, 15000);
    return () => {
      window.removeEventListener('storage', syncComm);
      window.clearInterval(timer);
    };
  }, [isStaff]);

  const pendingReviewCount = useMemo(
    () => (isStaff ? allEntries.filter((e) => e.status === 'in_review').length : 0),
    [allEntries, isStaff]
  );

  const notifications = useMemo(
    () =>
      buildActiveNotifications(myUnreadReplies, clearedIds, new Date(), {
        isStaff,
        pendingQuestions: pendingAdminQuestions,
        pendingReviewCount,
        recentCommunityMessages: recentCommMsgs,
      }),
    [myUnreadReplies, clearedIds, isStaff, pendingAdminQuestions, pendingReviewCount, recentCommMsgs]
  );

  const hasUrgentAlert = useMemo(
    () =>
      notifications.some(
        (n) =>
          n.kind === 'support_reply' ||
          n.kind === 'admin_support_ticket' ||
          n.kind === 'admin_review_entry' ||
          n.kind === 'admin_community_msg'
      ),
    [notifications]
  );

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const dismissOne = (item: ZahidNotificationItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    clearNotificationIdToday(item.id);
    setClearedIds(new Set([...clearedIds, item.id]));
    if (item.kind === 'support_reply' && item.supportRecord) {
      void markSupportReplyRead(item.supportRecord.id);
    }
  };

  const handleNotificationClick = (item: ZahidNotificationItem) => {
    // Immediately clear/remove the notification on click!
    dismissOne(item);
    setOpen(false);

    if (item.kind === 'support_reply' && item.supportRecord) {
      window.dispatchEvent(
        new CustomEvent(OPEN_RAFIQI_REPLY_EVENT, {
          detail: { record: item.supportRecord },
        })
      );
      return;
    }

    if (item.route) {
      navigate(item.route);
    }
  };

  const handleClearAll = () => {
    const allIds = notifications.map((n) => n.id);
    clearMultipleNotificationIdsToday(allIds);
    setClearedIds(new Set([...clearedIds, ...allIds]));
    for (const item of notifications) {
      if (item.kind === 'support_reply' && item.supportRecord) {
        void markSupportReplyRead(item.supportRecord.id);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      {/* Strictly Icon-Only Bell Button (Zero text label!) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          notifications.length > 0
            ? isAr
              ? `الإشعارات (${notifications.length})`
              : `Notifications (${notifications.length})`
            : isAr
              ? 'الإشعارات'
              : 'Notifications'
        }
        title={isAr ? 'الإشعارات' : 'Notifications'}
        className={`relative w-8 h-8 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg border shrink-0 cursor-pointer transition-colors ${
          open
            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
            : hasUrgentAlert
              ? 'border-red-500/70 bg-red-50/70 dark:bg-red-950/30 text-red-600 dark:text-red-300'
              : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
        }`}
      >
        <Bell className={`w-4 h-4 shrink-0 ${hasUrgentAlert ? 'animate-pulse' : ''}`} />
        {notifications.length > 0 && (
          <span
            className={`absolute -top-1 -end-1 min-w-[16px] h-[16px] px-1 rounded-full text-[10px] font-extrabold leading-none inline-flex items-center justify-center tabular-nums shadow-sm ${
              hasUrgentAlert
                ? 'bg-red-600 text-white'
                : 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
            }`}
          >
            {notifications.length > 9 ? '9+' : notifications.length}
          </span>
        )}
      </button>

      {/* Crisp RTL Popover */}
      {open && (
        <div
          role="dialog"
          aria-label={isAr ? 'مركز الإشعارات' : 'Notifications Center'}
          className="fixed sm:absolute top-16 sm:top-12 end-2 sm:end-0 w-[min(350px,calc(100vw-1rem))] max-h-[75vh] flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden z-50"
        >
          <div className="px-3.5 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Bell className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <span className="text-xs sm:text-sm font-bold break-words leading-snug">
                {isStaff
                  ? isAr
                    ? 'إشعارات السوبر أدمن والتنبيهات'
                    : 'Super Admin Alerts & Notifications'
                  : isAr
                    ? 'التنبيهات والردود'
                    : 'Notifications & Replies'}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <CheckCheck className="w-3 h-3" />
                  <span>{isAr ? 'مسح الكل' : 'Clear all'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-7 h-7 inline-flex items-center justify-center rounded-md hover:bg-white/10 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Browser & PWA External Push Notifications Strip */}
          {pushStatus !== 'unsupported' && (
            <div className="px-3.5 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                  <BellRing className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
                  <span className="break-words leading-snug">
                    {isAr ? 'إشعارات المتصفح والتنبيهات الخارجية' : 'Browser & PWA Alerts'}
                  </span>
                </p>
                <p className="text-[10px] text-[var(--text-muted)] break-words leading-snug mt-0.5">
                  {pushStatus === 'granted' && pushPrefs.enabled
                    ? isAr
                      ? 'مفعّلة للأذان والورد ورسائل الدعم ✓'
                      : 'Active for Adhan, Wird & Support ✓'
                    : pushStatus === 'denied'
                      ? isAr
                        ? 'محظورة من إعدادات المتصفح'
                        : 'Blocked in browser settings'
                      : isAr
                        ? 'فعّلها لتصلك التنبيهات حتى خارج الصفحة'
                        : 'Enable OS alerts even outside this tab'}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {pushStatus === 'granted' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => void handleTestBrowserPush()}
                      className="px-2 py-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[10px] font-bold text-[var(--text-primary)] cursor-pointer"
                    >
                      {pushTestSent ? (isAr ? 'أُرسل ✓' : 'Sent ✓') : isAr ? 'تجربة' : 'Test'}
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleBrowserPushEnabled}
                      className={`px-2 py-1 rounded-md text-[10px] font-bold cursor-pointer ${
                        pushPrefs.enabled
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[var(--bg-surface-subtle)] text-[var(--text-muted)]'
                      }`}
                    >
                      {pushPrefs.enabled ? (isAr ? 'مفعّل' : 'On') : isAr ? 'متوقف' : 'Off'}
                    </button>
                  </>
                ) : pushStatus === 'default' ? (
                  <button
                    type="button"
                    onClick={() => void handleEnableBrowserPush()}
                    className="px-2.5 py-1 rounded-md bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[10px] font-bold cursor-pointer hover:opacity-90"
                  >
                    {isAr ? 'تفعيل الآن' : 'Enable'}
                  </button>
                ) : null}
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-hairline)]">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center space-y-1.5">
                <p className="text-2xl">🕌</p>
                <p className="text-xs font-bold text-[var(--text-primary)]">
                  {isAr ? 'لا توجد إشعارات جديدة الآن' : 'You are all caught up!'}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {isStaff
                    ? isAr
                      ? 'ستصلك هنا فوراً رسائل الزوار والأسئلة والمراجعات ورسائل المجتمع.'
                      : 'Incoming support tickets, reviews, and community messages appear here live.'
                    : isAr
                      ? 'ستصلك هنا ردود الدعم الفني والتذكيرات اليومية اللطيفة.'
                      : 'Support replies and gentle daily worship reminders appear here.'}
                </p>
              </div>
            ) : (
              notifications.map((item) => {
                const isSupport = item.kind === 'support_reply';
                const isAdminAlert =
                  item.kind === 'admin_support_ticket' ||
                  item.kind === 'admin_review_entry' ||
                  item.kind === 'admin_community_msg';
                return (
                  <div
                    key={item.id}
                    onClick={() => handleNotificationClick(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleNotificationClick(item);
                      }
                    }}
                    className={`px-3.5 py-3 transition-colors cursor-pointer flex items-start gap-2.5 ${
                      isAdminAlert
                        ? 'bg-amber-50/85 dark:bg-amber-950/35 hover:bg-amber-100/80 dark:hover:bg-amber-950/50'
                        : isSupport
                          ? 'bg-emerald-50/75 dark:bg-emerald-950/30 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/50'
                          : 'hover:bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <span className="text-lg leading-none mt-0.5 shrink-0" aria-hidden="true">
                      {item.emoji}
                    </span>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <p
                          className={`text-xs font-bold leading-snug ${
                            isAdminAlert
                              ? 'text-amber-800 dark:text-amber-200'
                              : isSupport
                                ? 'text-emerald-700 dark:text-emerald-300'
                                : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {isAr ? item.titleAr : item.titleEn}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => dismissOne(item, e)}
                          aria-label={isAr ? 'إزالة الإشعار' : 'Dismiss'}
                          className="w-5 h-5 inline-flex items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] shrink-0 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                        {isAr ? item.bodyAr : item.bodyEn}
                      </p>

                      <span className="inline-block text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {isAr ? item.ctaAr : item.ctaEn} ←
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
