import React from 'react';
import { Heart, Pause, Play, Share2 } from 'lucide-react';
import type { RadioStation } from '../../data/radio/stations';
import type { LangCode, UIStrings } from '../../data/radio/radioTranslations';

interface RadioStationCardProps {
  station: RadioStation;
  lang: LangCode;
  t: UIStrings;
  isCurrent: boolean;
  isPlaying: boolean;
  isBuffering: boolean;
  isFavorite: boolean;
  onSelect: (station: RadioStation) => void;
  onToggleFavorite: (id: string) => void;
  onShare: (station: RadioStation) => void;
}

export const RadioStationCard: React.FC<RadioStationCardProps> = ({
  station,
  lang,
  t,
  isCurrent,
  isPlaying,
  isBuffering,
  isFavorite,
  onSelect,
  onToggleFavorite,
  onShare,
}) => {
  const originText = station.origin === 'egypt' ? t.originEgypt : t.originSaudi;
  const isActivePlaying = isCurrent && isPlaying;
  const isActiveBuffering = isCurrent && isBuffering;

  return (
    <article
      className={`group flex items-center justify-between gap-2.5 p-3 sm:p-3.5 rounded-xl border transition-colors duration-150 ${
        isCurrent
          ? 'bg-[var(--bg-surface)] border-[var(--zahed-petrol)] dark:border-[var(--zahed-gold)] shadow-xs'
          : 'bg-[var(--bg-surface)] border-[var(--border-hairline)] hover:border-[var(--accent-gold)]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(station)}
        className="flex-1 min-w-0 flex items-center gap-3 text-start rounded-lg cursor-pointer"
      >
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
            isCurrent
              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
              : 'bg-[var(--bg-surface-subtle)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] group-hover:bg-[var(--zahed-petrol)] group-hover:text-[var(--zahed-gold)] dark:group-hover:bg-[var(--zahed-gold)] dark:group-hover:text-[var(--zahed-midnight)]'
          }`}
        >
          {isActiveBuffering ? (
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : isActivePlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ms-0.5" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-1.5">
            <h3 className="text-[13px] sm:text-sm font-semibold leading-snug text-[var(--text-primary)] line-clamp-2">
              {station.names[lang] || station.names.ar}
            </h3>
            {isActivePlaying && (
              <span aria-hidden="true" className="inline-flex items-end gap-0.5 h-3 shrink-0 mt-1">
                <span className="w-0.5 h-full bg-[var(--zahed-gold)] eq-bar" />
                <span className="w-0.5 h-full bg-[var(--zahed-gold)] eq-bar eq-bar-2" />
                <span className="w-0.5 h-full bg-[var(--zahed-gold)] eq-bar eq-bar-3" />
              </span>
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] sm:text-xs text-[var(--text-muted)] line-clamp-1">
            <span className="shrink-0">{originText}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{station.subtitles[lang] || station.subtitles.ar}</span>
          </div>
        </div>
      </button>

      <div className="flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={() => onToggleFavorite(station.id)}
          aria-label={isFavorite ? t.removeFromFavorites : t.addToFavorites}
          title={isFavorite ? t.removeFromFavorites : t.addToFavorites}
          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
            isFavorite
              ? 'text-[var(--zahed-gold)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        <button
          type="button"
          onClick={() => onShare(station)}
          aria-label={t.shareStation}
          title={t.shareStation}
          className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] transition-colors cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
