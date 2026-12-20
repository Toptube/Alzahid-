import React, { useEffect, useState } from 'react';
import { Bird, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  getStoryAmbienceSnapshot,
  setStoryAmbienceVolume,
  stopStoryAmbience,
  subscribeStoryAmbience,
  toggleGardenAmbience,
  type StoryAmbienceSnapshot,
} from '../../lib/storyAmbienceEngine';

interface StoryAmbienceToggleBarProps {
  compact?: boolean;
  className?: string;
}

const AMBIENCE_LABELS: Record<AppLocale, { short: string; full: string; title: string; volume: string }> = {
  ar: {
    short: 'خلفية',
    full: 'صوت خلفية',
    title: 'صوت خلفية هادئ: بلابل وعصافير وحفيف أوراق الشجر',
    volume: 'مستوى صوت الخلفية',
  },
  en: {
    short: 'Garden',
    full: 'Garden Sound',
    title: 'Peaceful garden soundscape: birds & rustling leaves',
    volume: 'Background volume',
  },
  es: {
    short: 'Jardín',
    full: 'Sonido de jardín',
    title: 'Sonido suave de pájaros y hojas',
    volume: 'Volumen de fondo',
  },
  fr: {
    short: 'Jardin',
    full: 'Son du jardin',
    title: 'Ambiance douce d’oiseaux et de feuilles',
    volume: 'Volume ambiant',
  },
  nl: {
    short: 'Tuin',
    full: 'Tuingeluid',
    title: 'Rustig vogelgezang en bladeren',
    volume: 'Achtergrondvolume',
  },
  de: {
    short: 'Garten',
    full: 'Gartenklang',
    title: 'Sanftes Vogelzwitschern und Blätterrascheln',
    volume: 'Hintergrundlautstärke',
  },
  tr: {
    short: 'Bahçe',
    full: 'Bahçe Sesi',
    title: 'Sakin kuş cıvıltısı ve yaprak hışırtısı',
    volume: 'Arka plan sesi',
  },
  id: {
    short: 'Taman',
    full: 'Suara Taman',
    title: 'Suara burung dan dedaunan yang tenang',
    volume: 'Volume latar',
  },
  it: {
    short: 'Giardino',
    full: 'Suono giardino',
    title: 'Suono rilassante di uccellini e foglie',
    volume: 'Volume di sottofondo',
  },
};

export const StoryAmbienceToggleBar: React.FC<StoryAmbienceToggleBarProps> = ({
  compact = true,
  className = '',
}) => {
  const { locale } = useApp();
  const labels = AMBIENCE_LABELS[locale] || AMBIENCE_LABELS.en;
  const [snap, setSnap] = useState<StoryAmbienceSnapshot>(() => getStoryAmbienceSnapshot());

  useEffect(() => {
    const unsub = subscribeStoryAmbience(setSnap);
    return () => {
      unsub();
      stopStoryAmbience();
    };
  }, []);

  const isOn = snap.mode === 'garden';

  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      aria-label={labels.full}
    >
      <button
        type="button"
        onClick={toggleGardenAmbience}
        aria-pressed={isOn}
        title={labels.title}
        className={`${
          compact ? 'min-h-[32px] px-2 py-1 text-[11px]' : 'min-h-[38px] px-3 py-1.5 text-xs'
        } rounded-lg border font-extrabold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0 whitespace-nowrap ${
          isOn
            ? 'bg-[#2D5A27] border-[#2D5A27] text-white dark:bg-[var(--zahed-gold)] dark:border-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
        }`}
      >
        <Bird className={`w-3.5 h-3.5 shrink-0 ${isOn ? 'animate-pulse' : ''}`} />
        <span className="sm:hidden">{labels.short}</span>
        <span className="hidden sm:inline">{labels.full}</span>
        {isOn ? (
          <Volume2 className="w-3 h-3 shrink-0 opacity-90" />
        ) : (
          <VolumeX className="w-3 h-3 shrink-0 opacity-55" />
        )}
      </button>

      {isOn && (
        <label className="hidden md:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90">
          <span className="sr-only">{labels.volume}</span>
          <input
            type="range"
            min={0.1}
            max={0.9}
            step={0.05}
            value={snap.volume}
            onChange={(e) => setStoryAmbienceVolume(Number(e.target.value))}
            aria-label={labels.volume}
            className="w-14 accent-[#2D5A27] dark:accent-[#C9A24B] cursor-pointer"
          />
        </label>
      )}
    </div>
  );
};
