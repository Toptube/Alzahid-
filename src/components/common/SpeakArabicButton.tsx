import React, { useEffect, useState } from 'react';
import { Loader2, Play, RotateCcw, Square } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getOfflineSpeechSnapshot,
  getSavedSpeechCheckpoint,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
  type HumanVoiceStyle,
  type OfflineSpeechSnapshot,
  type SpeakArabicOptions,
  type SpeechSegment,
} from '../../lib/offlineSpeechService';

const BUTTON_LABELS: Record<
  AppLocale,
  { listen: string; resume: string; restart: string; stop: string; loading: string }
> = {
  ar: {
    listen: 'استماع بصوت بشري',
    resume: 'أكمل من حيث توقفت',
    restart: 'من البداية',
    stop: 'إيقاف الصوت',
    loading: 'جارٍ تجهيز الصوت...',
  },
  en: {
    listen: 'Play human audio',
    resume: 'Resume where you stopped',
    restart: 'Start from beginning',
    stop: 'Stop audio',
    loading: 'Preparing voice...',
  },
  es: {
    listen: 'Escuchar voz humana',
    resume: 'Continuar',
    restart: 'Desde el inicio',
    stop: 'Detener',
    loading: 'Preparando voz...',
  },
  fr: {
    listen: 'Écouter la voix',
    resume: 'Reprendre',
    restart: 'Depuis le début',
    stop: 'Arrêter',
    loading: 'Préparation...',
  },
  nl: {
    listen: 'Afspelen',
    resume: 'Hervatten',
    restart: 'Opnieuw',
    stop: 'Stop',
    loading: 'Laden...',
  },
  de: {
    listen: 'Abspielen',
    resume: 'Fortsetzen',
    restart: 'Von vorn',
    stop: 'Stopp',
    loading: 'Wird geladen...',
  },
  tr: {
    listen: 'Dinle',
    resume: 'Devam et',
    restart: 'Baştan',
    stop: 'Durdur',
    loading: 'Hazırlanıyor...',
  },
  id: {
    listen: 'Putar suara',
    resume: 'Lanjutkan',
    restart: 'Dari awal',
    stop: 'Henti',
    loading: 'Menyiapkan...',
  },
  it: {
    listen: 'Ascolta',
    resume: 'Riprendi',
    restart: 'Dall’inizio',
    stop: 'Ferma',
    loading: 'Caricamento...',
  },
};

interface SpeakArabicButtonProps {
  id: string;
  textAr: string;
  compact?: boolean;
  className?: string;
  quranRef?: SpeakArabicOptions['quranRef'];
  segments?: SpeechSegment[];
  humanAudioUrls?: string[];
  voiceStyle?: HumanVoiceStyle;
  speechLang?: string;
  noRobotFallback?: boolean;
}

export const SpeakArabicButton: React.FC<SpeakArabicButtonProps> = ({
  id,
  textAr,
  compact = false,
  className = '',
  quranRef,
  segments,
  humanAudioUrls,
  voiceStyle,
  speechLang,
  noRobotFallback,
}) => {
  const { locale } = useApp();
  const labels = BUTTON_LABELS[locale] || BUTTON_LABELS.ar;
  const [snap, setSnap] = useState<OfflineSpeechSnapshot>(() => getOfflineSpeechSnapshot());

  useEffect(() => subscribeOfflineSpeech(setSnap), []);

  // CRITICAL 9-LANGUAGE RULE:
  // 1. Pure Quranic verses (quranRef without narration segments) ALWAYS recite verbatim in Arabic by Sheikh Muhammad Jibril.
  // 2. All non-Quranic prose ALWAYS speaks in the user's active locale (unless a specialized Quran translation selector explicitly chose another non-ar/non-en language).
  const effectiveLang =
    quranRef && (!segments || segments.length === 0)
      ? 'ar'
      : speechLang && speechLang !== 'ar' && speechLang !== 'en'
        ? speechLang
        : locale;

  const scopedId = `${id}::${effectiveLang}`;
  const isActive = snap.speakingId === scopedId;
  const isLoading = isActive && snap.loading;
  const checkpoint = !isActive ? getSavedSpeechCheckpoint(scopedId) : null;
  const hasResume = Boolean(checkpoint && checkpoint.index > 0);

  const localizedSegments = segments
    ? segments.map((seg) =>
        seg.kind === 'tts'
          ? { ...seg, lang: effectiveLang }
          : seg
      )
    : undefined;

  const playOpts: SpeakArabicOptions = {
    quranRef,
    segments: localizedSegments,
    humanAudioUrls,
    voiceStyle,
    lang: effectiveLang,
    noRobotFallback,
  };

  if (hasResume) {
    return (
      <span className={`inline-flex items-center gap-1 shrink-0 ${className}`}>
        <button
          type="button"
          data-no-global-tick="true"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            toggleSpeakArabicOffline(scopedId, textAr, { ...playOpts, startFromBeginning: false });
          }}
          aria-label={labels.resume}
          title={labels.resume}
          className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-xl border border-emerald-500/60 bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
        >
          <Play className="w-3.5 h-3.5 fill-current shrink-0" />
          <span className="whitespace-nowrap">
            {locale === 'ar' ? 'أكمل' : labels.resume}
          </span>
        </button>

        <button
          type="button"
          data-no-global-tick="true"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            toggleSpeakArabicOffline(scopedId, textAr, { ...playOpts, startFromBeginning: true });
          }}
          aria-label={labels.restart}
          title={labels.restart}
          className="inline-flex items-center justify-center gap-1 h-9 px-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--zahed-petrol)] dark:hover:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)] shrink-0 cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          {!compact && (
            <span className="whitespace-nowrap">
              {locale === 'ar' ? 'من الأول' : labels.restart}
            </span>
          )}
        </button>
      </span>
    );
  }

  const activeStatusLabel = isLoading
    ? locale === 'ar'
      ? 'جارٍ التشغيل...'
      : labels.loading
    : isActive
      ? locale === 'ar'
        ? snap.activeReciterLabelAr?.includes('جبريل') || snap.activeReciterLabelAr?.includes('العفاسي')
          ? `إيقاف · ${snap.activeReciterLabelAr}`
          : 'إيقاف الاستماع'
        : labels.stop
      : locale === 'ar'
        ? 'استماع كامل'
        : labels.listen;

  return (
    <button
      type="button"
      data-no-global-tick="true"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        toggleSpeakArabicOffline(scopedId, textAr, playOpts);
      }}
      aria-label={isLoading ? labels.loading : isActive ? labels.stop : labels.listen}
      title={isLoading ? labels.loading : isActive ? labels.stop : labels.listen}
      className={`inline-flex items-center justify-center gap-1.5 h-9 rounded-xl border text-xs font-bold shrink-0 cursor-pointer transition-colors ${
        compact ? 'w-9 px-0' : 'px-3'
      } ${
        isActive
          ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
          : 'border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)]'
      } ${className}`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : isActive ? (
        <Square className="w-3.5 h-3.5 fill-current shrink-0" />
      ) : (
        <Play className="w-4 h-4 fill-current shrink-0" />
      )}
      {!compact && <span className="whitespace-nowrap">{activeStatusLabel}</span>}
    </button>
  );
};
