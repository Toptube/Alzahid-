import React, { useCallback, useEffect, useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  Clock,
  Loader2,
  Plus,
  RefreshCw,
  Send,
  Smartphone,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  fetchSuperAdminPushStats,
  sendSuperAdminPushBroadcast,
  type BroadcastLogItem,
} from '../../lib/offlinePrayerScheduleSync';

interface AdminPushBroadcastPanelProps {
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

const DESTINATION_OPTIONS = [
  { value: '/', ar: 'الصفحة الرئيسية', en: 'Home Page' },
  { value: '/quran/mushaf', ar: 'المصحف الشريف مباشرة', en: 'Holy Mushaf' },
  { value: '/adhkar/prayer', ar: 'مواقيت الصلاة والأذان', en: 'Prayer Times & Adhan' },
  { value: '/adhkar/adhkar-daily', ar: 'الأذكار اليومية', en: 'Daily Adhkar' },
  { value: '/adhkar/tasbih', ar: 'السبحة وتطهير القلب', en: 'Tasbih & Heart Purification' },
  { value: '/radio', ar: 'راديو الزاهد المباشر', en: 'Al-Zahid Quran Radio' },
] as const;

const QUICK_PRESETS = [
  {
    id: 'salawat',
    labelAr: 'الصلاة على النبي ﷺ',
    titleAr: 'صلِّ على الحبيب المصطفى ﷺ',
    bodyAr: 'اللهم صلِّ وسلِّم وبارك على سيدنا محمد وعلى آله وصحبه أجمعين.',
    url: '/adhkar/tasbih',
  },
  {
    id: 'evening',
    labelAr: 'أذكار المساء',
    titleAr: 'حان وقت أذكار المساء',
    bodyAr: 'حصّن نفسك بذكر الله وطمئن قلبك بأذكار المساء في موسوعة الزاهد.',
    url: '/adhkar/adhkar-daily',
  },
  {
    id: 'kahf',
    labelAr: 'تذكير سورة الكهف',
    titleAr: 'نور ما بين الجمعتين — سورة الكهف',
    bodyAr: 'اقرأ أو استمع إلى سورة الكهف الآن مباشرة في المصحف الشريف.',
    url: '/quran/mushaf',
  },
  {
    id: 'update',
    labelAr: 'تحديث جديد بالموسوعة',
    titleAr: 'تحديث جديد في موسوعة الزاهد',
    bodyAr: 'أضفنا تحسينات ومحتوى جديداً داخل الموسوعة — افتح التطبيق لاستكشافها الآن.',
    url: '/',
  },
] as const;

function formatBroadcastClock(timestampMs: number, isAr: boolean): string {
  try {
    const dt = new Date(timestampMs);
    if (Number.isNaN(dt.getTime())) return '';
    return dt.toLocaleString(isAr ? 'ar-EG' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export const AdminPushBroadcastPanel: React.FC<AdminPushBroadcastPanelProps> = ({ onNotify }) => {
  const { lang } = useApp();
  const { user, isSuperAdmin } = useAuth();
  const isAr = lang === 'ar';

  const [loadingStats, setLoadingStats] = useState(true);
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [recentBroadcasts, setRecentBroadcasts] = useState<BroadcastLogItem[]>([]);

  const [composerOpen, setComposerOpen] = useState(true);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [targetUrl, setTargetUrl] = useState<string>('/');
  const [targetScope, setTargetScope] = useState<'all' | 'self_only'>('all');
  const [sending, setSending] = useState(false);
  const [lastResult, setLastResult] = useState<{
    sentCount: number;
    totalTargets: number;
    failedCount: number;
    scope: 'all' | 'self_only';
  } | null>(null);

  const loadStats = useCallback(async () => {
    if (!user || !isSuperAdmin) return;
    setLoadingStats(true);
    try {
      const token = await user.getIdToken();
      const res = await fetchSuperAdminPushStats(token);
      if (res.ok) {
        setSubscriberCount(res.subscriberCount);
        setRecentBroadcasts(res.recentBroadcasts);
      }
    } finally {
      setLoadingStats(false);
    }
  }, [user, isSuperAdmin]);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  if (!isSuperAdmin || !user) {
    return (
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-center text-sm text-[var(--text-secondary)]">
        {isAr
          ? 'هذه الميزة مخصّصة لحساب السوبر أدمن فقط.'
          : 'This broadcast studio is restricted to Super Admin accounts.'}
      </section>
    );
  }

  const handleSendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (!cleanTitle || !cleanBody) {
      onNotify(
        'err',
        isAr ? 'يرجى كتابة عنوان الإشعار ونص الرسالة أولاً.' : 'Please enter both title and message.'
      );
      return;
    }

    setSending(true);
    setLastResult(null);
    try {
      const token = await user.getIdToken(true);
      const res = await sendSuperAdminPushBroadcast({
        idToken: token,
        title: cleanTitle,
        body: cleanBody,
        url: targetUrl,
        targetScope,
      });

      if (res.ok && res.broadcast) {
        const sentCount = res.broadcast.sentCount;
        const totalTargets = res.broadcast.totalTargets;
        const failedCount = res.broadcast.failedCount;
        setLastResult({
          sentCount,
          totalTargets,
          failedCount,
          scope: targetScope,
        });
        if (typeof res.subscriberCount === 'number') {
          setSubscriberCount(res.subscriberCount);
        }
        onNotify(
          'ok',
          isAr
            ? `تم بث الإشعار المباشر بنجاح إلى ${sentCount} جهاز (شامل جهازك) ✓`
            : `Live push broadcast delivered to ${sentCount} device(s) ✓`
        );
        setTitle('');
        setBody('');
        await loadStats();
      } else {
        const errLower = (res.error || '').toLowerCase();
        if (errLower.includes('wait') || errLower.includes('rate')) {
          onNotify(
            'err',
            isAr ? 'انتظر ٤ ثوانٍ قبل إرسال بث جديد.' : 'Please wait 4 seconds before sending another broadcast.'
          );
        } else if (errLower.includes('no subscribed') || errLower.includes('no_targets')) {
          onNotify(
            'err',
            isAr
              ? 'لا توجد أجهزة مشتركة حالياً. فعّل الإشعارات على جهازك من الإعدادات أولاً.'
              : 'No subscribed devices yet. Enable notifications on your device first.'
          );
        } else if (errLower.includes('forbidden') || errLower.includes('unauthorized') || errLower.includes('super admin')) {
          onNotify(
            'err',
            isAr
              ? 'تعذّر التحقق من صلاحية السوبر أدمن — أعد تسجيل الدخول وحاول مجدداً.'
              : 'Super Admin verification failed — please sign in again.'
          );
        } else {
          onNotify(
            'err',
            isAr
              ? 'تعذّر إرسال البث المباشر — تأكد من تفعيل الإشعارات واتصال الخادم.'
              : 'Failed to dispatch broadcast — verify notification permission and connection.'
          );
        }
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Executive Broadcast Header + Live Subscriber KPI */}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shrink-0 shadow-xs">
              <BellRing className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                {isAr ? 'استوديو بث الإشعارات المباشر' : 'Live Push Broadcast Studio'}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                {isAr
                  ? 'أرسل إشعارات خارجية فورية تصل لجميع المشتركين (ويشمل جهازك تلقائياً لتراها مباشرة عند الإرسال).'
                  : 'Send real-time external Web Push notifications to all subscribed users (automatically includes your own device).'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadStats()}
              disabled={loadingStats}
              className="min-h-[38px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingStats ? 'animate-spin' : ''}`} />
              <span>{isAr ? 'تحديث' : 'Refresh'}</span>
            </button>
            <button
              type="button"
              onClick={() => setComposerOpen((v) => !v)}
              className="min-h-[38px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>{isAr ? 'إنشاء إشعار بث مباشر' : 'Create Live Broadcast'}</span>
            </button>
          </div>
        </div>

        {/* Live Subscriber Count + Broadcast Count Strip */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                {isAr ? 'الأجهزة المشتركة النشطة' : 'Active Push Subscribers'}
              </div>
              <div className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums mt-0.5">
                {loadingStats ? '—' : subscriberCount}
              </div>
            </div>
            <Users className="w-6 h-6 text-[var(--zahed-gold)] opacity-80 shrink-0" />
          </div>

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                {isAr ? 'رسائل البث المُرسَلة' : 'Broadcasts Sent'}
              </div>
              <div className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums mt-0.5">
                {loadingStats ? '—' : recentBroadcasts.length}
              </div>
            </div>
            <Send className="w-5 h-5 text-[var(--zahed-gold)] opacity-80 shrink-0" />
          </div>
        </div>
      </section>

      {/* Live Push Broadcast Composer */}
      {composerOpen && (
        <form
          onSubmit={handleSendBroadcast}
          className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
              {isAr ? 'تحرير إشعار البث الفوري' : 'Compose Live Push Notification'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setTitle(preset.titleAr);
                    setBody(preset.bodyAr);
                    setTargetUrl(preset.url);
                  }}
                  className="px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
                >
                  {preset.labelAr}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                {isAr ? 'عنوان الإشعار' : 'Notification Title'}
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isAr ? 'مثال: تذكير بأذكار المساء أو تحديث جديد...' : 'e.g. Evening Adhkar Reminder...'}
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                {isAr ? 'نص الرسالة' : 'Notification Message'}
              </label>
              <textarea
                required
                rows={3}
                maxLength={280}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={
                  isAr
                    ? 'اكتب الرسالة التي ستظهر على شاشة هواتف المشتركين...'
                    : 'Write the message that will appear on subscribers’ lock screens...'
                }
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)] resize-y"
              />
              <div className="text-[10.5px] text-[var(--text-muted)] text-end tabular-nums mt-0.5">
                {body.length} / 280
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                  {isAr ? 'الصفحة التي تُفتح عند الضغط على الإشعار' : 'Target Page on Click'}
                </label>
                <select
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  className="w-full min-h-[42px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-xs sm:text-sm font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)]"
                >
                  {DESTINATION_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {isAr ? opt.ar : opt.en}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                  {isAr ? 'نطاق الإرسال' : 'Delivery Scope'}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTargetScope('all')}
                    className={`min-h-[42px] px-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      targetScope === 'all'
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    <span>{isAr ? 'الكل (شامل جهازي)' : 'All (+ My Device)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTargetScope('self_only')}
                    className={`min-h-[42px] px-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      targetScope === 'self_only'
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5 shrink-0" />
                    <span>{isAr ? 'جهازي فقط' : 'My Device Only'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {lastResult && (
            <div className="rounded-xl border border-emerald-500/45 bg-emerald-500/10 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? `تم توصيل الإشعار إلى ${lastResult.sentCount} من أصل ${lastResult.totalTargets} جهاز (${
                      lastResult.scope === 'all' ? 'البث العام شامل جهازك' : 'جهازك فقط'
                    }).`
                  : `Delivered to ${lastResult.sentCount} of ${lastResult.totalTargets} device(s).`}
              </span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="submit"
              disabled={sending}
              className="min-h-[44px] px-5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 disabled:opacity-60 shadow-sm"
            >
              {sending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isAr ? 'جارٍ البث الفوري...' : 'Broadcasting...'}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>
                    {targetScope === 'all'
                      ? isAr
                        ? 'بث الإشعار الآن لجميع المشتركين'
                        : 'Broadcast to All Subscribers Now'
                      : isAr
                        ? 'إرسال معاينة لجهازي الآن'
                        : 'Send Preview to My Device'}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* Recent Broadcasts Audit History */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
            <Clock className="w-4 h-4 text-[var(--zahed-gold)]" />
            <span>{isAr ? 'سجل آخر رسائل البث المباشر' : 'Recent Broadcast History'}</span>
          </h3>
        </div>

        {recentBroadcasts.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)] py-4 text-center">
            {isAr
              ? 'لم يتم إرسال أي بث مباشر بعد. أنشئ أول إشعار أعلاه ليصل فوراً لك وللمشتركين.'
              : 'No broadcasts sent yet. Compose your first live notification above.'}
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 overflow-hidden">
            {recentBroadcasts.map((item) => (
              <div
                key={item.id}
                className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                      {item.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[var(--zahed-gold)]/15 text-[10px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      {item.targetScope === 'self_only'
                        ? isAr
                          ? 'جهازي فقط'
                          : 'Self Only'
                        : isAr
                          ? 'بث عام'
                          : 'All Subscribers'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.body}
                  </p>
                </div>

                <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-1 text-[11px] text-[var(--text-muted)]">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    {isAr
                      ? `وصل لـ ${item.sentCount} / ${item.totalTargets}`
                      : `${item.sentCount} / ${item.totalTargets} delivered`}
                  </span>
                  <span dir="ltr" className="tabular-nums text-[10.5px]">
                    {formatBroadcastClock(item.createdAt, isAr)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
