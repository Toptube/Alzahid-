import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Code2,
  Copy,
  FileText,
  Globe,
  Image as ImageIcon,
  Link2,
  MessageCircle,
  Send,
  Share2,
  X,
} from 'lucide-react';
import {
  buildAbsoluteEmbedUrl,
  buildAbsoluteShareUrl,
  buildCleanPath,
  getCustomPublicShareOrigin,
  isDevPreviewOrigin,
  setCustomPublicShareOrigin,
} from '../../lib/cleanRoutes';
import type { AppRoute } from '../../types/zahed';

export interface ShareTargetPayload {
  route: AppRoute;
  title: string;
  description?: string;
}

const SHARE_EVENT_NAME = 'zahed:open-share-sheet';

export function openQuickShareSheet(payload: ShareTargetPayload): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<ShareTargetPayload>(SHARE_EVENT_NAME, { detail: payload }));
}

export async function copyPlainText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', 'true');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(input);
    return ok;
  } catch {
    return false;
  }
}

export async function copyCleanRouteUrl(route: AppRoute): Promise<{ ok: boolean; url: string }> {
  const url = buildAbsoluteShareUrl(route);
  const ok = await copyPlainText(url);
  return { ok, url };
}

interface QuickShareButtonsProps {
  route: AppRoute;
  title: string;
  description?: string;
  isAr: boolean;
  /** 'sidebar' = ultra-compact icons beside nav rows; 'bar' = crisp buttons in page action bar */
  variant?: 'sidebar' | 'bar';
  activeOnDark?: boolean;
}

export const QuickShareButtons: React.FC<QuickShareButtonsProps> = ({
  route,
  title,
  description,
  isAr,
  variant = 'sidebar',
  activeOnDark = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const res = await copyCleanRouteUrl(route);
    if (res.ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    openQuickShareSheet({ route, title, description });
  };

  const cleanPath = buildCleanPath(route);

  if (variant === 'bar') {
    return (
      <div className="inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleCopy}
          title={
            isAr
              ? `نسخ الرابط المباشر (${cleanPath})`
              : `Copy direct link (${cleanPath})`
          }
          aria-label={isAr ? `نسخ رابط ${title}` : `Copy link for ${title}`}
          className={`min-h-[36px] px-2.5 sm:px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
            copied
              ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
          }`}
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Link2 className="w-3.5 h-3.5 shrink-0 text-[var(--accent-secondary)]" />
          )}
          <span className="hidden sm:inline">
            {copied
              ? isAr
                ? 'تم النسخ'
                : 'Copied'
              : isAr
                ? 'نسخ الرابط'
                : 'Copy Link'}
          </span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          title={isAr ? `مشاركة ${title} على واتساب وفيسبوك وتضمينه` : `Share ${title}`}
          aria-label={isAr ? `مشاركة ${title}` : `Share ${title}`}
          className="min-h-[36px] px-2.5 sm:px-3 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] hover:opacity-90 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-opacity"
        >
          <Share2 className="w-3.5 h-3.5 shrink-0" />
          <span>{isAr ? 'مشاركة' : 'Share'}</span>
        </button>
      </div>
    );
  }

  const iconTone = activeOnDark
    ? 'text-[var(--zahed-ivory)]/80 hover:text-[var(--zahed-gold)] hover:bg-white/10 dark:text-[var(--zahed-gold)]/90 dark:hover:bg-white/10'
    : 'text-[var(--text-muted)] hover:text-[var(--zahed-petrol)] dark:hover:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-elevated)]';

  return (
    <div className="inline-flex items-center gap-0.5 shrink-0 pe-1">
      <button
        type="button"
        onClick={handleCopy}
        title={
          copied
            ? isAr
              ? 'تم نسخ الرابط المباشر ✓'
              : 'Direct link copied ✓'
            : isAr
              ? `نسخ الرابط المباشر (${cleanPath})`
              : `Copy direct link (${cleanPath})`
        }
        aria-label={isAr ? `نسخ رابط ${title}` : `Copy direct link for ${title}`}
        className={`w-7 h-7 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${
          copied
            ? 'text-emerald-500 bg-emerald-500/15'
            : iconTone
        }`}
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
      </button>

      <button
        type="button"
        onClick={handleShare}
        title={isAr ? `مشاركة ${title} (واتساب / فيسبوك / منشور جاهز)` : `Share ${title}`}
        aria-label={isAr ? `مشاركة ${title}` : `Share ${title}`}
        className={`w-7 h-7 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${iconTone}`}
      >
        <Share2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export const QuickShareSheetModal: React.FC<{
  isAr: boolean;
  onOpenPromoStudio?: () => void;
}> = ({ isAr, onOpenPromoStudio }) => {
  const [target, setTarget] = useState<ShareTargetPayload | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [showEmbedBox, setShowEmbedBox] = useState(false);
  const [publicOrigin, setPublicOrigin] = useState<string>(() => getCustomPublicShareOrigin());
  const [originDraft, setOriginDraft] = useState<string>(() => getCustomPublicShareOrigin());
  const [originSavedToast, setOriginSavedToast] = useState(false);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const ce = e as CustomEvent<ShareTargetPayload>;
      if (ce.detail?.route) {
        setTarget(ce.detail);
        setCopiedUrl(false);
        setCopiedPost(false);
        setCopiedEmbed(false);
        setShowEmbedBox(false);
        const saved = getCustomPublicShareOrigin();
        setPublicOrigin(saved);
        setOriginDraft(saved);
        setOriginSavedToast(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTarget(null);
    };
    window.addEventListener(SHARE_EVENT_NAME, onOpen);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(SHARE_EVENT_NAME, onOpen);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (!target) return null;

  const absoluteUrl = buildAbsoluteShareUrl(target.route);
  const embedUrl = buildAbsoluteEmbedUrl(target.route);
  const cleanPath = buildCleanPath(target.route);
  const safeDesc =
    target.description?.trim() ||
    (isAr
      ? 'افتح الأداة مباشرة الآن مجاناً بدون إعلانات — موسوعة الزاهد الإسلامية الشاملة.'
      : 'Open this live interactive tool directly for free on Al-Zahid Islamic Encyclopedia.');

  const readyPostText = isAr
    ? `🌿 ${target.title}\n\n${safeDesc}\n\n👇 افتح الأداة مباشرة الآن:\n${absoluteUrl}\n\n#الزاهد #موسوعة_الزاهد`
    : `🌿 ${target.title}\n\n${safeDesc}\n\n👇 Open directly now:\n${absoluteUrl}\n\n#AlZahid`;

  const embedCode = `<iframe src="${embedUrl}" title="${target.title.replace(/"/g, '')}" width="100%" height="680" style="border:1px solid #d4af37;border-radius:16px;overflow:hidden;" loading="lazy" allow="autoplay; microphone"></iframe>`;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(readyPostText)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    absoluteUrl
  )}&quote=${encodeURIComponent(`${target.title}\n${safeDesc}`)}`;
  const telegramHref = `https://t.me/share/url?url=${encodeURIComponent(
    absoluteUrl
  )}&text=${encodeURIComponent(`${target.title} — ${safeDesc}`)}`;
  const xHref = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
    absoluteUrl
  )}&text=${encodeURIComponent(`${target.title}`)}`;

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopyUrl = async () => {
    const res = await copyCleanRouteUrl(target.route);
    if (res.ok) {
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    }
  };

  const handleCopyPost = async () => {
    const ok = await copyPlainText(readyPostText);
    if (ok) {
      setCopiedPost(true);
      window.setTimeout(() => setCopiedPost(false), 2200);
    }
  };

  const handleCopyEmbed = async () => {
    const ok = await copyPlainText(embedCode);
    if (ok) {
      setCopiedEmbed(true);
      window.setTimeout(() => setCopiedEmbed(false), 2200);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: isAr ? `${target.title} | الزاهد` : `${target.title} | Al-Zahid`,
        text: safeDesc,
        url: absoluteUrl,
      });
    } catch {
      // User cancelled native share sheet
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? `مشاركة ${target.title}` : `Share ${target.title}`}
    >
      <div
        className="fixed inset-0 bg-[var(--zahed-midnight)]/65 backdrop-blur-[2px]"
        onClick={() => setTarget(null)}
      />

      <div className="relative z-10 w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Share2 className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <h3 className="text-sm font-bold truncate">
                {isAr ? `مشاركة: ${target.title}` : `Share: ${target.title}`}
              </h3>
            </div>
            <p className="text-[11px] text-[var(--zahed-ivory)]/75 mt-0.5 truncate" dir="ltr">
              {cleanPath}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setTarget(null)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--zahed-ivory)]/80 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 space-y-4 overflow-y-auto">
          {/* Private Dev Preview Warning (explains Facebook "Cookie check" clearly) */}
          {isDevPreviewOrigin() && (
            <div className="rounded-xl border border-amber-500/50 bg-amber-500/10 p-3 space-y-2">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-[11px] sm:text-xs text-[var(--text-primary)] leading-relaxed">
                  {publicOrigin ? (
                    isAr ? (
                      <>
                        يتم استخدام رابط موقعك العام المنشور (<span className="font-mono" dir="ltr">{publicOrigin}</span>) تلقائياً في كل أزرار المشاركة بدلاً من رابط المعاينة.
                      </>
                    ) : (
                      <>
                        Using your published public domain (<span className="font-mono" dir="ltr">{publicOrigin}</span>) for all share links.
                      </>
                    )
                  ) : isAr ? (
                    <>
                      <strong>تنبيه مهم قبل النشر على فيسبوك:</strong> أنت الآن على رابط المعاينة التطويرية (<span className="font-mono" dir="ltr">ais-dev</span>) الخاص بحسابك فقط، لذلك يظهر على فيسبوك باسم <strong>Cookie check</strong>. للنشر للناس وظهور بطاقة «الزاهد» وشعارها: اضغط <strong>Publish / Deploy</strong> في AI Studio ثم الصق رابط التطبيق المنشور هنا مرة واحدة:
                    </>
                  ) : (
                    <>
                      <strong>Important before posting to Facebook:</strong> You are on a private dev preview URL (<span className="font-mono" dir="ltr">ais-dev</span>), which shows &ldquo;Cookie check&rdquo; on Facebook. Deploy/Publish your app first, then paste your public URL below once:
                    </>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <input
                  type="url"
                  dir="ltr"
                  value={originDraft}
                  onChange={(e) => setOriginDraft(e.target.value)}
                  placeholder="https://your-published-app.run.app"
                  className="flex-1 min-w-0 h-8 px-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[11px] font-mono text-[var(--text-primary)] outline-none focus:border-[var(--zahed-gold)]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const saved = setCustomPublicShareOrigin(originDraft);
                    setPublicOrigin(saved);
                    setOriginDraft(saved);
                    setOriginSavedToast(true);
                    window.setTimeout(() => setOriginSavedToast(false), 2000);
                  }}
                  className="h-8 px-2.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[11px] font-bold shrink-0 cursor-pointer"
                >
                  {originSavedToast ? (isAr ? 'تم الحفظ ✓' : 'Saved ✓') : isAr ? 'حفظ' : 'Save'}
                </button>
              </div>
            </div>
          )}

          {/* Rich Preview Card showing what opens directly */}
          <div className="rounded-xl border border-[var(--accent-gold-line)]/60 bg-[var(--bg-canvas)] p-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {isAr ? 'بطاقة المعاينة المباشرة (يفتح الأداة فوراً بدون شاشة ترحيب)' : 'Direct Tool Preview (Launches immediately)'}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-snug">
              {target.title}
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
              {safeDesc}
            </p>
          </div>

          {/* Direct Social Share Buttons */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-[var(--text-secondary)]">
              {isAr ? '١. مشاركة مباشرة مع وصف جذاب ورابط الأداة:' : '1. Share directly with rich caption:'}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'مشاركة واتساب' : 'WhatsApp'}</span>
              </a>

              <a
                href={facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[#1877F2] hover:bg-[#1465d0] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <span className="font-black text-base leading-none" aria-hidden="true">
                  f
                </span>
                <span>{isAr ? 'مشاركة فيسبوك' : 'Facebook'}</span>
              </a>

              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#229ED9] hover:bg-[#1c8cc2] text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'تيليجرام' : 'Telegram'}</span>
              </a>

              <a
                href={xHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span className="font-black text-sm leading-none" aria-hidden="true">
                  𝕏
                </span>
                <span>{isAr ? 'منصة إكس' : 'X / Twitter'}</span>
              </a>
            </div>
          </div>

          {/* Ready Post Copy + Promo Card Studio */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => void handleCopyPost()}
              className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                copiedPost
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] hover:opacity-95'
              }`}
            >
              {copiedPost ? <Check className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
              <span>
                {copiedPost
                  ? isAr
                    ? 'تم نسخ المنشور الجاهز ✓'
                    : 'Ready Post Copied ✓'
                  : isAr
                    ? 'نسخ منشور جاهز لفيسبوك'
                    : 'Copy Ready Social Post'}
              </span>
            </button>

            {onOpenPromoStudio && (
              <button
                type="button"
                onClick={() => {
                  setTarget(null);
                  onOpenPromoStudio();
                }}
                className="min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
                <span>{isAr ? 'تحميل بطاقة صورة HD' : 'Download HD Promo Card'}</span>
              </button>
            )}
          </div>

          {/* Direct Clean URL Copy Box */}
          <div className="space-y-1.5 pt-1 border-t border-[var(--border-hairline)]">
            <label className="block text-[11px] font-bold text-[var(--text-muted)]">
              {isAr ? 'الرابط المباشر للأداة:' : 'Direct Tool URL:'}
            </label>
            <div className="flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-1.5">
              <input
                type="text"
                readOnly
                dir="ltr"
                value={absoluteUrl}
                onFocus={(e) => e.currentTarget.select()}
                className="flex-1 min-w-0 bg-transparent px-2 py-1 text-xs font-mono text-[var(--text-primary)] outline-none"
              />
              <button
                type="button"
                onClick={() => void handleCopyUrl()}
                className={`min-h-[32px] px-2.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors ${
                  copiedUrl
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? (isAr ? 'تم ✓' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Website Embed Widget (iframe) */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3 space-y-2">
            <button
              type="button"
              onClick={() => setShowEmbedBox((prev) => !prev)}
              className="w-full flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-primary)] cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-[var(--zahed-gold)]" />
                <span>
                  {isAr
                    ? 'كود تضمين الأداة حية داخل موقعك أو مدونتك (Embed)'
                    : 'Embed Live Interactive Widget (iframe)'}
                </span>
              </span>
              <span className="text-[11px] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {showEmbedBox ? (isAr ? 'إخفاء' : 'Hide') : isAr ? 'عرض الكود' : 'Show Code'}
              </span>
            </button>

            {showEmbedBox && (
              <div className="space-y-2 pt-1">
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                  {isAr
                    ? 'يعمل هذا الكود لتشغيل الأداة مباشرة داخل أي موقع أو مدونة بدون قوائم. أما على فيسبوك وواتساب فسياساتهم تمنع تشغيل التطبيقات داخل المنشور نفسه، لذلك تظهر بطاقة أنيقة وبضغطة واحدة تُفتح الأداة فوراً.'
                    : 'Use this snippet to run the live interactive tool inside any website or blog. On Facebook & WhatsApp, tapping the rich preview card launches the tool directly.'}
                </p>
                <textarea
                  readOnly
                  dir="ltr"
                  rows={3}
                  value={embedCode}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full p-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-mono text-[var(--text-primary)] resize-none outline-none"
                />
                <button
                  type="button"
                  onClick={() => void handleCopyEmbed()}
                  className={`w-full min-h-[36px] px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                    copiedEmbed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  }`}
                >
                  {copiedEmbed ? <Check className="w-3.5 h-3.5" /> : <Code2 className="w-3.5 h-3.5" />}
                  <span>
                    {copiedEmbed
                      ? isAr
                        ? 'تم نسخ كود التضمين ✓'
                        : 'Embed Code Copied ✓'
                      : isAr
                        ? 'نسخ كود التضمين (iframe)'
                        : 'Copy Embed Snippet'}
                  </span>
                </button>
              </div>
            )}
          </div>

          {canNativeShare && (
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              <span>
                {isAr ? 'مشاركة عبر تطبيقات الجهاز الأخرى...' : 'More device share options...'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
