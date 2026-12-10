import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Link2,
  MessageCircle,
  Send,
  Share2,
  X,
} from 'lucide-react';
import { buildAbsoluteShareUrl, buildCleanPath } from '../../lib/cleanRoutes';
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

export async function copyCleanRouteUrl(route: AppRoute): Promise<{ ok: boolean; url: string }> {
  const url = buildAbsoluteShareUrl(route);
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(url);
      return { ok: true, url };
    }
  } catch {
    // Fallback below
  }
  try {
    const input = document.createElement('textarea');
    input.value = url;
    input.setAttribute('readonly', 'true');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(input);
    return { ok, url };
  } catch {
    return { ok: false, url };
  }
}

interface QuickShareButtonsProps {
  route: AppRoute;
  title: string;
  description?: string;
  isAr: boolean;
  /** 'sidebar' = ultra-compact icons beside nav rows; 'bar' = pill-free crisp buttons in page action bar */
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
          title={isAr ? `مشاركة ${title} على واتساب وفيسبوك` : `Share ${title}`}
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
        title={isAr ? `مشاركة ${title} (واتساب / فيسبوك / نسخ)` : `Share ${title}`}
        aria-label={isAr ? `مشاركة ${title}` : `Share ${title}`}
        className={`w-7 h-7 rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${iconTone}`}
      >
        <Share2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export const QuickShareSheetModal: React.FC<{ isAr: boolean }> = ({ isAr }) => {
  const [target, setTarget] = useState<ShareTargetPayload | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const ce = e as CustomEvent<ShareTargetPayload>;
      if (ce.detail?.route) {
        setTarget(ce.detail);
        setCopied(false);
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
  const cleanPath = buildCleanPath(target.route);
  const shareText = isAr
    ? `${target.title} — موسوعة الزاهد\n${absoluteUrl}`
    : `${target.title} — Al-Zahid Encyclopedia\n${absoluteUrl}`;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    absoluteUrl
  )}&quote=${encodeURIComponent(
    isAr ? `${target.title} — موسوعة الزاهد` : `${target.title} — Al-Zahid`
  )}`;
  const telegramHref = `https://t.me/share/url?url=${encodeURIComponent(
    absoluteUrl
  )}&text=${encodeURIComponent(
    isAr ? `${target.title} — موسوعة الزاهد` : `${target.title} — Al-Zahid`
  )}`;
  const xHref = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
    absoluteUrl
  )}&text=${encodeURIComponent(
    isAr ? `${target.title} — موسوعة الزاهد` : `${target.title} — Al-Zahid`
  )}`;

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    const res = await copyCleanRouteUrl(target.route);
    if (res.ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: isAr ? `${target.title} | الزاهد` : `${target.title} | Al-Zahid`,
        text: target.description || target.title,
        url: absoluteUrl,
      });
    } catch {
      // User cancelled native share sheet
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? `مشاركة ${target.title}` : `Share ${target.title}`}
    >
      <div
        className="fixed inset-0 bg-[var(--zahed-midnight)]/60 backdrop-blur-[2px]"
        onClick={() => setTarget(null)}
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-3">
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

        {/* Body */}
        <div className="p-4 space-y-4">
          {/* Direct Clean URL Copy Box */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[var(--text-secondary)]">
              {isAr
                ? 'الرابط المباشر (يفتح هذا القسم مباشرة عند النشر):'
                : 'Direct Clean Link (opens this exact section):'}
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
                onClick={handleCopy}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] hover:opacity-90'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>
                  {copied
                    ? isAr
                      ? 'تم النسخ ✓'
                      : 'Copied ✓'
                    : isAr
                      ? 'نسخ الرابط'
                      : 'Copy'}
                </span>
              </button>
            </div>
          </div>

          {/* Direct Social Share Buttons */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-[var(--text-secondary)]">
              {isAr ? 'مشاركة مباشرة على المنصات:' : 'Share directly to:'}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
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
                <span>{isAr ? 'فيسبوك' : 'Facebook'}</span>
              </a>

              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-3 py-2 rounded-xl bg-[#229ED9] hover:bg-[#1c8cc2] text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'تيليجرام' : 'Telegram'}</span>
              </a>

              <a
                href={xHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span className="font-black text-sm leading-none" aria-hidden="true">
                  𝕏
                </span>
                <span>{isAr ? 'منصة إكس' : 'X / Twitter'}</span>
              </a>
            </div>
          </div>

          {canNativeShare && (
            <button
              type="button"
              onClick={() => void handleNativeShare()}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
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
