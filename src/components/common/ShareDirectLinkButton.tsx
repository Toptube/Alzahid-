import React, { useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { buildAbsoluteShareUrl, buildCleanPath } from '../../lib/cleanRoutes';
import type { AppRoute } from '../../types/zahed';
import { copyCleanRouteUrl, openQuickShareSheet } from './QuickShareControls';

const SHARE_LABELS: Record<AppLocale, { copy: string; copied: string; share: string }> = {
  ar: { copy: 'نسخ الرابط المباشر', copied: 'تم نسخ الرابط ✓', share: 'مشاركة (واتساب / فيسبوك)' },
  en: { copy: 'Copy Direct Link', copied: 'Link Copied ✓', share: 'Share (WhatsApp / Facebook)' },
  es: { copy: 'Copiar enlace directo', copied: 'Enlace copiado ✓', share: 'Compartir' },
  fr: { copy: 'Copier le lien direct', copied: 'Lien copié ✓', share: 'Partager' },
  nl: { copy: 'Kopieer directe link', copied: 'Link gekopieerd ✓', share: 'Delen' },
  de: { copy: 'Direktlink kopieren', copied: 'Link kopiert ✓', share: 'Teilen' },
  tr: { copy: 'Doğrudan Bağlantıyı Kopyala', copied: 'Bağlantı Kopyalandı ✓', share: 'Paylaş' },
  id: { copy: 'Salin Tautan Langsung', copied: 'Tautan Disalin ✓', share: 'Bagikan' },
  it: { copy: 'Copia link diretto', copied: 'Link copiato ✓', share: 'Condividi' },
};

interface ShareDirectLinkButtonProps {
  route: AppRoute;
  title?: string;
  description?: string;
  compact?: boolean;
  variant?: 'onDark' | 'surface';
}

/**
 * Clean, icon-only Copy Direct Link + Share (WhatsApp / Facebook / Copy) pair
 * designed to sit neatly inside each screen header beside the title and bookmark icon.
 */
export const ShareDirectLinkButton: React.FC<ShareDirectLinkButtonProps> = ({
  route,
  title,
  description,
  variant = 'onDark',
}) => {
  const { locale } = useApp();
  const labels = SHARE_LABELS[locale] || SHARE_LABELS.en;
  const [copied, setCopied] = useState(false);

  const cleanPath = buildCleanPath(route);
  const fullUrl = buildAbsoluteShareUrl(route);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const res = await copyCleanRouteUrl(route);
    if (res.ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    openQuickShareSheet({
      route,
      title: title || cleanPath,
      description,
    });
  };

  const btnTone =
    variant === 'onDark'
      ? 'border-white/20 bg-white/10 text-[var(--zahed-ivory)] hover:bg-white/20'
      : 'border-[#1F3A2E]/25 bg-white/85 text-[#1F3A2E] hover:border-[#7A5208] hover:bg-white dark:border-white/20 dark:bg-white/10 dark:text-[var(--zahed-ivory)] dark:hover:bg-white/20';

  const copiedTone =
    variant === 'onDark'
      ? 'border-emerald-400 bg-emerald-600 text-white'
      : 'border-emerald-500 bg-emerald-600 text-white';

  return (
    <div className="inline-flex items-center gap-1 shrink-0">
      <button
        type="button"
        onClick={handleCopy}
        title={copied ? labels.copied : `${labels.copy} (${fullUrl})`}
        aria-label={copied ? labels.copied : labels.copy}
        className={`w-8 h-8 rounded-lg border inline-flex items-center justify-center shrink-0 cursor-pointer transition-all duration-150 ${
          copied ? copiedTone : btnTone
        }`}
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <Link2 className="w-3.5 h-3.5 shrink-0" />
        )}
      </button>

      <button
        type="button"
        onClick={handleShare}
        title={labels.share}
        aria-label={labels.share}
        className={`w-8 h-8 rounded-lg border inline-flex items-center justify-center shrink-0 cursor-pointer transition-all duration-150 ${btnTone}`}
      >
        <Share2 className="w-3.5 h-3.5 shrink-0" />
      </button>
    </div>
  );
};
