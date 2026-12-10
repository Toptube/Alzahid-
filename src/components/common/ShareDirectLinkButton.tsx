import React, { useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { buildAbsoluteShareUrl } from '../../lib/cleanRoutes';
import type { AppRoute } from '../../types/zahed';

const SHARE_LABELS: Record<AppLocale, { copy: string; copied: string; share: string }> = {
  ar: { copy: 'نسخ الرابط المباشر', copied: 'تم نسخ الرابط', share: 'مشاركة الرابط' },
  en: { copy: 'Copy Direct Link', copied: 'Link Copied', share: 'Share Link' },
  es: { copy: 'Copiar enlace directo', copied: 'Enlace copiado', share: 'Compartir enlace' },
  fr: { copy: 'Copier le lien direct', copied: 'Lien copié', share: 'Partager le lien' },
  nl: { copy: 'Kopieer directe link', copied: 'Link gekopieerd', share: 'Deel link' },
  de: { copy: 'Direktlink kopieren', copied: 'Link kopiert', share: 'Link teilen' },
  tr: { copy: 'Doğrudan Bağlantıyı Kopyala', copied: 'Bağlantı Kopyalandı', share: 'Bağlantıyı Paylaş' },
  id: { copy: 'Salin Tautan Langsung', copied: 'Tautan Disalin', share: 'Bagikan Tautan' },
  it: { copy: 'Copia link diretto', copied: 'Link copiato', share: 'Condividi link' },
};

interface ShareDirectLinkButtonProps {
  route: AppRoute;
  title?: string;
  description?: string;
  compact?: boolean;
  variant?: 'onDark' | 'surface';
}

export const ShareDirectLinkButton: React.FC<ShareDirectLinkButtonProps> = ({
  route,
  title,
  description,
  compact = false,
  variant = 'onDark',
}) => {
  const { locale } = useApp();
  const labels = SHARE_LABELS[locale] || SHARE_LABELS.en;
  const [copied, setCopied] = useState(false);

  const handleAction = async () => {
    const shareUrl = buildAbsoluteShareUrl(route);
    let copiedOk = false;

    try {
      await navigator.clipboard.writeText(shareUrl);
      copiedOk = true;
    } catch {
      try {
        const input = document.createElement('input');
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        copiedOk = true;
      } catch {
        // ignore
      }
    }

    if (copiedOk) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }

    if (!compact && navigator.share && title) {
      try {
        await navigator.share({
          title,
          text: description || title,
          url: shareUrl,
        });
      } catch {
        // Clipboard copy already succeeded
      }
    }
  };

  const baseClass =
    variant === 'onDark'
      ? copied
        ? 'border-emerald-400 bg-emerald-600 text-white'
        : 'border-white/20 bg-white/10 text-[var(--zahed-ivory)] hover:bg-white/20'
      : copied
        ? 'border-emerald-500 bg-emerald-600 text-white'
        : 'border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)]';

  return (
    <button
      type="button"
      onClick={handleAction}
      title={`${labels.copy}: ${buildAbsoluteShareUrl(route)}`}
      aria-label={labels.copy}
      className={`min-h-[30px] px-2.5 py-1 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ${baseClass}`}
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 shrink-0" />
      ) : compact ? (
        <Link2 className="w-3.5 h-3.5 shrink-0" />
      ) : (
        <Share2 className="w-3.5 h-3.5 shrink-0" />
      )}
      <span className={compact ? (copied ? 'inline' : 'hidden sm:inline') : 'inline'}>
        {copied ? labels.copied : labels.copy}
      </span>
    </button>
  );
};
