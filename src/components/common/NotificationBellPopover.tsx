import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Bell, CheckCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useChatbot } from '../../context/ChatbotContext';
import {
  buildActiveNotifications,
  clearMultipleNotificationIdsToday,
  clearNotificationIdToday,
  getClearedNotificationIdsToday,
  type ZahidNotificationItem,
} from '../../lib/notificationsCenterService';
import { OPEN_RAFIQI_REPLY_EVENT } from '../ZahedChatbotWidget';

/**
 * Icon-Only Notification Bell + Crisp RTL Popover
 * -----------------------------------------------
 * - Compact icon-only trigger (NO "إشعارات" text label) so the top header
 *   stays balanced on 360px phones!
 * - Displays unread numeric badge (glowing red if Support has replied, gold otherwise).
 * - Clicking ANY notification performs its action AND immediately removes it.
 */
export const NotificationBellPopover: React.FC = () => {
  const { lang, navigate } = useApp();
  const { myUnreadReplies, markSupportReplyRead } = useChatbot();
  const isAr = lang === 'ar';

  const [open, setOpen] = useState(false);
  const [clearedIds, setClearedIds] = useState<Set<string>>(() => getClearedNotificationIdsToday());
  const containerRef = useRef<HTMLDivElement | null>(null);

  const notifications = useMemo(
    () => buildActiveNotifications(myUnreadReplies, clearedIds),
    [myUnreadReplies, clearedIds]
  );

  const hasSupportReply = useMemo(
    () => notifications.some((n) => n.kind === 'support_reply'),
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
        className={`relative w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg border shrink-0 cursor-pointer transition-colors ${
          open
            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
            : hasSupportReply
              ? 'border-red-500/70 bg-red-50/70 dark:bg-red-950/30 text-red-600 dark:text-red-300'
              : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
        }`}
      >
        <Bell className={`w-4 h-4 shrink-0 ${hasSupportReply ? 'animate-pulse' : ''}`} />
        {notifications.length > 0 && (
          <span
            className={`absolute -top-1 -end-1 min-w-[16px] h-[16px] px-1 rounded-full text-[10px] font-extrabold leading-none inline-flex items-center justify-center tabular-nums shadow-sm ${
              hasSupportReply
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
          className="fixed sm:absolute top-16 sm:top-12 end-2 sm:end-0 w-[min(340px,calc(100vw-1rem))] max-h-[75vh] flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden z-50"
        >
          <div className="px-3.5 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Bell className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <span className="text-xs sm:text-sm font-bold truncate">
                {isAr ? 'التنبيهات والردود' : 'Notifications & Replies'}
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

          <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-hairline)]">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center space-y-1.5">
                <p className="text-2xl">✨</p>
                <p className="text-xs font-bold text-[var(--text-primary)]">
                  {isAr ? 'لا توجد إشعارات جديدة الآن' : 'You are all caught up!'}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {isAr
                    ? 'ستصلك هنا ردود الدعم الفني والتذكيرات اليومية اللطيفة.'
                    : 'Support replies and gentle daily worship reminders appear here.'}
                </p>
              </div>
            ) : (
              notifications.map((item) => {
                const isSupport = item.kind === 'support_reply';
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
                      isSupport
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
                            isSupport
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
