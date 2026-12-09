import React, { useEffect, useState } from 'react';
import { Play, Square } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getOfflineSpeechSnapshot,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
  type OfflineSpeechSnapshot,
} from '../../lib/offlineSpeechService';

const BUTTON_LABELS: Record<AppLocale, { listen: string; stop: string }> = {
  ar: { listen: 'تشغيل الصوت', stop: 'إيقاف الصوت' },
  en: { listen: 'Play audio', stop: 'Stop audio' },
  fr: { listen: 'Lire l’audio', stop: 'Arrêter' },
  nl: { listen: 'Afspelen', stop: 'Stop' },
  de: { listen: 'Abspielen', stop: 'Stopp' },
  tr: { listen: 'Oynat', stop: 'Durdur' },
  id: { listen: 'Putar', stop: 'Henti' },
  it: { listen: 'Riproduci', stop: 'Ferma' },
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
      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border text-xs font-bold shrink-0 cursor-pointer transition-colors ${
        isSpeaking
          ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
          : 'border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)]'
      } ${className}`}
    >
      {isSpeaking ? (
        <Square className="w-3.5 h-3.5 fill-current shrink-0" />
      ) : (
        <Play className="w-4 h-4 fill-current shrink-0" />
      )}
    </button>
  );
};
