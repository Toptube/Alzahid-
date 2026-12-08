import React, { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getOfflineSpeechSnapshot,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
  type OfflineSpeechSnapshot,
} from '../../lib/offlineSpeechService';

const BUTTON_LABELS: Record<AppLocale, { listen: string; stop: string }> = {
  ar: { listen: 'استماع', stop: 'إيقاف' },
  en: { listen: 'Listen', stop: 'Stop' },
  fr: { listen: 'Écouter', stop: 'Arrêter' },
  nl: { listen: 'Luister', stop: 'Stop' },
  de: { listen: 'Anhören', stop: 'Stopp' },
  tr: { listen: 'Dinle', stop: 'Durdur' },
  id: { listen: 'Dengar', stop: 'Henti' },
  it: { listen: 'Ascolta', stop: 'Ferma' },
};

interface SpeakArabicButtonProps {
  id: string;
  textAr: string;
  compact?: boolean;
  className?: string;
}

export const SpeakArabicButton: React.FC<SpeakArabicButtonProps> = ({
  id,
  textAr,
  compact = false,
  className = '',
}) => {
  const { locale } = useApp();
  const labels = BUTTON_LABELS[locale] || BUTTON_LABELS.ar;
  const [snap, setSnap] = useState<OfflineSpeechSnapshot>(() => getOfflineSpeechSnapshot());

  useEffect(() => subscribeOfflineSpeech(setSnap), []);

  if (!snap.supported) return null;

  const isSpeaking = snap.speakingId === id;

  return (
    <button
      type="button"
      data-no-global-tick="true"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        toggleSpeakArabicOffline(id, textAr);
      }}
      aria-label={isSpeaking ? labels.stop : labels.listen}
      title={isSpeaking ? labels.stop : labels.listen}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
        compact ? 'min-w-[38px] min-h-[38px] px-2.5' : 'min-h-[38px] px-3 py-1.5'
      } ${
        isSpeaking
          ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
          : 'border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)]'
      } ${className}`}
    >
      {isSpeaking ? (
        <Square className="w-3.5 h-3.5 fill-current shrink-0" />
      ) : (
        <Volume2 className="w-3.5 h-3.5 shrink-0" />
      )}
      {!compact && <span>{isSpeaking ? labels.stop : labels.listen}</span>}
    </button>
  );
};
