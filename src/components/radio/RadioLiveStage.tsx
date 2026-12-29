import React, { useEffect, useRef } from 'react';
import {
  Captions,
  Disc,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Share2,
  SkipBack,
  SkipForward,
  Square,
} from 'lucide-react';
import type { LangCode, UIStrings } from '../../data/radio/radioTranslations';
import { BrandMark } from '../BrandMark';

export interface RadioActiveTrackInfo {
  id: string;
  title: string;
  subtitle: string;
  source: string;
  isLive: boolean;
  canFavorite?: boolean;
  isFavorite?: boolean;
}

interface RadioLiveStageProps {
  track: RadioActiveTrackInfo;
  isPlaying: boolean;
  isBuffering: boolean;
  hasError: boolean;
  isRecording: boolean;
  recordingSec: number;
  liveMetaTitle: string;
  liveMetaNext: string;
  captionsActive: boolean;
  captionsLoading: boolean;
  captionHeader: string;
  captionText: string;
  captionError: string;
  lang: LangCode;
  t: UIStrings;
  dir: 'rtl' | 'ltr';
  totalStations: number;
  onTogglePlay: () => void;
  onRetry: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleRecord: () => void;
  onToggleCaptions: () => void;
  onToggleFavorite?: () => void;
  onShare: () => void;
}

export const RadioLiveStage: React.FC<RadioLiveStageProps> = ({
  track,
  isPlaying,
  isBuffering,
  hasError,
  isRecording,
  recordingSec,
  liveMetaTitle,
  liveMetaNext,
  captionsActive,
  captionsLoading,
  captionHeader,
  captionText,
  captionError,
  t,
  dir,
  totalStations,
  onTogglePlay,
  onRetry,
  onPrev,
  onNext,
  onToggleRecord,
  onToggleCaptions,
  onToggleFavorite,
  onShare,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const bars = 44;
    let phase = 0;
    const activeAudio = isPlaying && !isBuffering && !hasError;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const gap = 3;
      const barWidth = Math.max(2, (w - gap * (bars - 1)) / bars);
      phase += activeAudio ? 0.085 : 0.015;

      for (let i = 0; i < bars; i++) {
        let norm = isBuffering ? 0.14 : 0.08;
        if (activeAudio) {
          norm =
            0.22 +
            0.55 *
              Math.abs(Math.sin(phase + i * 0.28)) *
              Math.abs(Math.cos(phase * 0.6 + i * 0.15));
        }
        const barH = Math.max(3, norm * (h - 4));
        const x = i * (barWidth + gap);
        const y = (h - barH) / 2;
        ctx.fillStyle = activeAudio
          ? i % 3 === 0
            ? '#f0c674'
            : 'rgba(244, 239, 228, 0.72)'
          : 'rgba(244, 239, 228, 0.22)';
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, isBuffering, hasError]);

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-6 space-y-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Identity & Status */}
        <div className="flex items-start gap-3.5 min-w-0 flex-1">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[var(--zahed-midnight)] border border-[var(--zahed-gold)]/35 flex items-center justify-center shrink-0">
            <BrandMark variant="icon" size="sm" />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--zahed-gold)]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-bold shrink-0">
                  {hasError
                    ? t.streamError
                    : isBuffering
                      ? t.buffering
                      : isPlaying
                        ? track.isLive
                          ? t.playing
                          : t.nowPlaying
                        : t.paused}
                </span>
                <span aria-hidden="true">·</span>
                <span className="break-words leading-snug text-[var(--zahed-ivory)]/80">{track.subtitle}</span>
              </div>
              <span className="text-[var(--zahed-ivory)]/75 tabular-nums shrink-0">
                {totalStations} {t.stationsCountLabel}
              </span>
            </div>
            <h2 className="font-editorial text-lg sm:text-2xl font-bold leading-snug text-white">
              {track.title}
            </h2>
            {liveMetaTitle && (
              <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">
                <span className="text-[var(--zahed-gold)] font-semibold">
                  {t.liveStreamProgram}:{' '}
                </span>
                {liveMetaTitle}
                {liveMetaNext ? ` · ${t.nextProgram}: ${liveMetaNext}` : ''}
              </p>
            )}
          </div>
        </div>

        {/* Transport Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={dir === 'rtl' ? onNext : onPrev}
              aria-label={dir === 'rtl' ? t.nextStation : t.previousStation}
              title={dir === 'rtl' ? t.nextStation : t.previousStation}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {dir === 'rtl' ? (
                <SkipForward className="w-4 h-4" />
              ) : (
                <SkipBack className="w-4 h-4" />
              )}
            </button>

            {hasError ? (
              <button
                type="button"
                onClick={onRetry}
                aria-label={t.retryStream}
                className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? t.paused : t.playNow}
                className="w-12 h-12 rounded-full bg-[var(--zahed-gold)] hover:opacity-95 text-[var(--zahed-midnight)] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              >
                {isBuffering ? (
                  <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ms-0.5" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={dir === 'rtl' ? onPrev : onNext}
              aria-label={dir === 'rtl' ? t.previousStation : t.nextStation}
              title={dir === 'rtl' ? t.previousStation : t.nextStation}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {dir === 'rtl' ? (
                <SkipBack className="w-4 h-4" />
              ) : (
                <SkipForward className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {track.canFavorite && onToggleFavorite && (
              <button
                type="button"
                onClick={onToggleFavorite}
                aria-label={track.isFavorite ? t.removeFromFavorites : t.addToFavorites}
                className={`w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer ${
                  track.isFavorite ? 'text-[var(--zahed-gold)]' : 'text-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${track.isFavorite ? 'fill-current' : ''}`} />
              </button>
            )}
            <button
              type="button"
              onClick={onShare}
              aria-label={t.shareStation}
              title={t.shareStation}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Live Audio Frequency Visualizer */}
      <div className="pt-0.5">
        <canvas ref={canvasRef} aria-hidden="true" className="w-full h-12 sm:h-14 block" />
      </div>

      {/* Direct Internal MP3 Stream Recording + Microphone-Free Internal Stream Transcription */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/10">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleRecord}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isRecording
                ? 'bg-red-600 text-white hover:bg-red-700'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {isRecording ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>
                  {t.recordStopSave} ({formatDuration(recordingSec)})
                </span>
              </>
            ) : (
              <>
                <Disc className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
                <span>{t.recordStart}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleCaptions}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              captionsActive
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Captions className="w-3.5 h-3.5" />
            <span>{captionsActive ? t.liveCaptionStop : t.liveCaptionBtn}</span>
          </button>
        </div>
      </div>

      {/* Microphone-Free Internal Stream Transcription Box */}
      {captionsActive && (
        <div className="p-3.5 rounded-xl bg-[var(--zahed-midnight)] border border-[var(--zahed-gold)]/30 text-xs sm:text-sm leading-relaxed text-[var(--zahed-ivory)] space-y-2">
          {captionError ? (
            <p className="text-amber-300 font-medium">{captionError}</p>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--zahed-gold)]">
                <span>{captionHeader || t.liveCaptionListening}</span>
                {captionsLoading && (
                  <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin shrink-0" />
                )}
              </div>
              <p className="max-h-52 overflow-y-auto whitespace-pre-wrap leading-loose">
                {captionText || t.liveCaptionEmpty}
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
};
