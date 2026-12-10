import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Disc,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Share2,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { UIStrings } from '../../data/radio/radioTranslations';
import { BrandMark } from '../BrandMark';
import type { RadioActiveTrackInfo } from './RadioLiveStage';

interface RadioPlayerDockProps {
  track: RadioActiveTrackInfo | null;
  isPlaying: boolean;
  isBuffering: boolean;
  hasError: boolean;
  isRecording: boolean;
  recordingSec: number;
  volume: number;
  isMuted: boolean;
  sleepRemainingSec: number | null;
  t: UIStrings;
  dir: 'rtl' | 'ltr';
  onTogglePlay: () => void;
  onRetry: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleRecord: () => void;
  onChangeVolume: (v: number) => void;
  onToggleMute: () => void;
  onToggleFavorite?: () => void;
  onShare: () => void;
  onSetSleepTimer: (minutes: number | null) => void;
}

export const RadioPlayerDock: React.FC<RadioPlayerDockProps> = ({
  track,
  isPlaying,
  isBuffering,
  hasError,
  isRecording,
  recordingSec,
  volume,
  isMuted,
  sleepRemainingSec,
  t,
  dir,
  onTogglePlay,
  onRetry,
  onPrev,
  onNext,
  onToggleRecord,
  onChangeVolume,
  onToggleMute,
  onToggleFavorite,
  onShare,
  onSetSleepTimer,
}) => {
  const [timerMenuOpen, setTimerMenuOpen] = useState(false);
  const timerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (timerRef.current && !timerRef.current.contains(e.target as Node)) {
        setTimerMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const formatSec = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (!track) return null;

  return (
    <aside
      aria-label={t.nowPlaying}
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Track Identity */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className="w-9 h-9 rounded-lg bg-[var(--zahed-petrol)] flex items-center justify-center shrink-0">
            <BrandMark variant="icon" size="sm" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] line-clamp-1">
              {track.title}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] line-clamp-1">
              {hasError ? (
                <span className="text-red-600 dark:text-red-400 font-semibold">{t.streamError}</span>
              ) : isBuffering ? (
                <span className="text-[var(--zahed-gold)] font-semibold">{t.buffering}</span>
              ) : isPlaying ? (
                <span className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] font-semibold">
                  {track.isLive ? t.playing : t.nowPlaying}
                </span>
              ) : (
                <span>{t.paused}</span>
              )}
              {isRecording && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-red-600 dark:text-red-400 font-bold tabular-nums">
                    REC {formatSec(recordingSec)}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Center Transport */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={dir === 'rtl' ? onNext : onPrev}
            aria-label={dir === 'rtl' ? t.nextStation : t.previousStation}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] cursor-pointer"
          >
            {dir === 'rtl' ? <SkipForward className="w-4 h-4" /> : <SkipBack className="w-4 h-4" />}
          </button>

          {hasError ? (
            <button
              type="button"
              onClick={onRetry}
              aria-label={t.retryStream}
              className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? t.paused : t.playNow}
              className="w-10 h-10 rounded-full bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] flex items-center justify-center shadow-xs cursor-pointer"
            >
              {isBuffering ? (
                <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ms-0.5" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={dir === 'rtl' ? onPrev : onNext}
            aria-label={dir === 'rtl' ? t.previousStation : t.nextStation}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] cursor-pointer"
          >
            {dir === 'rtl' ? <SkipBack className="w-4 h-4" /> : <SkipForward className="w-4 h-4" />}
          </button>
        </div>

        {/* Right Utilities: Record, Sleep Timer, Volume, Favorite, Share */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onToggleRecord}
            aria-label={isRecording ? t.recordStopSave : t.recordStart}
            title={isRecording ? t.recordStopSave : t.recordStart}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              isRecording
                ? 'bg-red-600 text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]'
            }`}
          >
            {isRecording ? <Square className="w-3.5 h-3.5 fill-current" /> : <Disc className="w-4 h-4" />}
          </button>

          <div ref={timerRef} className="relative">
            <button
              type="button"
              onClick={() => setTimerMenuOpen((v) => !v)}
              aria-label={t.sleepTimer}
              title={t.sleepTimer}
              className={`h-9 px-2 rounded-lg flex items-center gap-1 text-xs font-semibold transition-colors cursor-pointer ${
                sleepRemainingSec !== null
                  ? 'bg-[var(--zahed-gold)]/20 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]'
              }`}
            >
              <Clock className="w-4 h-4" />
              {sleepRemainingSec !== null && (
                <span className="tabular-nums hidden sm:inline">{formatSec(sleepRemainingSec)}</span>
              )}
            </button>

            {timerMenuOpen && (
              <div className="absolute bottom-11 end-0 w-40 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-xl overflow-hidden z-50">
                <div className="px-3 py-2 text-[11px] font-bold text-[var(--text-muted)] border-b border-[var(--border-hairline)]">
                  {t.sleepTimer}
                </div>
                {[15, 30, 60, 90].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => {
                      onSetSleepTimer(mins);
                      setTimerMenuOpen(false);
                    }}
                    className="w-full text-start px-3 py-2 text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] tabular-nums cursor-pointer"
                  >
                    {mins} {t.minutes}
                  </button>
                ))}
                {sleepRemainingSec !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      onSetSleepTimer(null);
                      setTimerMenuOpen(false);
                    }}
                    className="w-full text-start px-3 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-[var(--bg-surface-subtle)] border-t border-[var(--border-hairline)] cursor-pointer"
                  >
                    {t.sleepOff}
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="hidden lg:flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={t.volume}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
              aria-label={t.volume}
              className="w-20 accent-[var(--zahed-petrol)] dark:accent-[var(--zahed-gold)] cursor-pointer"
            />
          </div>

          {track.canFavorite && onToggleFavorite && (
            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label={track.isFavorite ? t.removeFromFavorites : t.addToFavorites}
              className={`hidden sm:flex w-9 h-9 rounded-lg items-center justify-center transition-colors cursor-pointer ${
                track.isFavorite
                  ? 'text-[var(--zahed-gold)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Heart className={`w-4 h-4 ${track.isFavorite ? 'fill-current' : ''}`} />
            </button>
          )}

          <button
            type="button"
            onClick={onShare}
            aria-label={t.shareStation}
            className="hidden sm:flex w-9 h-9 rounded-lg items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
