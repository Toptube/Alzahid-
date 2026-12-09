import React, { useState } from 'react';
import {
  BookOpen,
  Loader2,
  Moon,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useBackgroundAudio, type SleepTimerMode } from '../context/BackgroundAudioContext';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import { NEW_FEATURES_LOCALES } from '../i18n/newFeaturesLocales';

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export const BackgroundQuranBar: React.FC = () => {
  const { lang, locale, route, navigate } = useApp();
  const isAr = lang === 'ar';
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;
  const [sleepMenuOpen, setSleepMenuOpen] = useState(false);

  const {
    track,
    isPlaying,
    isLoading,
    autoContinue,
    currentTime,
    duration,
    errorMsg,
    sleepTimerMode,
    sleepRemainingSec,
    setSleepTimer,
    setAutoContinue,
    togglePlayPause,
    playNextSurah,
    playPrevSurah,
    seekTo,
    stopAndClose,
  } = useBackgroundAudio();

  // Only show the floating mini-bar while actively playing/loading, OR while on Quran/Audio pages.
  // Prevents a paused zombie bar from haunting unrelated pages!
  const isAudioRoute =
    route.view === 'encyclopedia' && (route.slug === 'quran' || route.slug === 'audio');
  if (!track) return null;
  if (!isPlaying && !isLoading && !isAudioRoute) return null;

  const surahMeta = QURAN_SURAHS.find((s) => s.number === track.surahNumber) || QURAN_SURAHS[0];
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const sleepOptions: Array<{ mode: SleepTimerMode; label: string }> = [
    { mode: '15', label: isAr ? '١٥ د' : '15m' },
    { mode: '30', label: isAr ? '٣٠ د' : '30m' },
    { mode: '45', label: isAr ? '٤٥ د' : '45m' },
    { mode: '60', label: isAr ? '٦٠ د' : '60m' },
    { mode: 'end_of_surah', label: nf.sleepEndSurah },
    { mode: 'off', label: isAr ? 'إيقاف' : 'Off' },
  ];

  return (
    <div
      role="region"
      aria-label={isAr ? 'مشغّل المصحف الصوتي في الخلفية' : 'Background Quran Player'}
      className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:start-6 sm:w-[420px] z-40 rounded-2xl border border-[var(--zahed-gold)]/70 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] shadow-2xl backdrop-blur-md overflow-hidden"
    >
      {/* Sleep Timer Quick Popover */}
      {sleepMenuOpen && (
        <div className="px-3.5 py-2.5 border-b border-white/15 bg-[#0a1f2c]/95 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span>{nf.sleepTimerShort}</span>
            <button
              type="button"
              onClick={() => setSleepMenuOpen(false)}
              aria-label={isAr ? 'إغلاق' : 'Close'}
              className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {sleepOptions.map((opt) => (
              <button
                key={opt.mode}
                type="button"
                onClick={() => {
                  setSleepTimer(opt.mode);
                  setSleepMenuOpen(false);
                }}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  sleepTimerMode === opt.mode
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/90 hover:bg-white/20'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Slim interactive seek bar */}
      <div
        className="h-1.5 w-full bg-white/15 cursor-pointer"
        onClick={(e) => {
          if (!duration) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          seekTo(ratio * duration);
        }}
      >
        <div
          className="h-full bg-[var(--zahed-gold)] transition-all duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Row 1: Always-visible Surah Name + Reciter + Prominent Close (X) */}
      <div className="px-3 pt-2 pb-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Volume2 className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
          <div className="min-w-0">
            <div className="text-xs font-bold truncate flex items-center gap-1.5">
              <span className="truncate">
                {isAr ? `سورة ${surahMeta.nameAr}` : `Surah ${surahMeta.nameEn}`}
              </span>
              <span className="text-[10px] font-normal text-[var(--zahed-gold)] shrink-0 tabular-nums">
                {formatClock(currentTime)} / {formatClock(duration)}
              </span>
            </div>
            <p className="text-[11px] text-white/75 truncate">
              {errorMsg || (isAr ? track.reciterNameAr : track.reciterNameEn)}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={stopAndClose}
          aria-label={isAr ? 'إيقاف وإغلاق المشغّل' : 'Stop and Close Player'}
          title={isAr ? 'إيقاف وإغلاق المشغّل' : 'Stop and Close Player'}
          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-rose-500/80 text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Row 2: Clean Compact Playback & Sleep Timer Controls */}
      <div className="px-3 pb-2.5 flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={playPrevSurah}
            aria-label={isAr ? 'السورة السابقة' : 'Previous Surah'}
            className="w-8 h-8 rounded-lg hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? (isAr ? 'إيقاف مؤقت' : 'Pause') : isAr ? 'تشغيل' : 'Play'}
            className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] inline-flex items-center justify-center cursor-pointer shadow"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={playNextSurah}
            aria-label={isAr ? 'السورة التالية' : 'Next Surah'}
            className="w-8 h-8 rounded-lg hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSleepMenuOpen((v) => !v)}
            aria-expanded={sleepMenuOpen}
            className={`h-8 px-2.5 rounded-lg inline-flex items-center gap-1 text-[11px] font-bold whitespace-nowrap cursor-pointer ${
              sleepTimerMode !== 'off'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'bg-white/10 text-white/85 hover:bg-white/20'
            }`}
          >
            <Moon className="w-3.5 h-3.5 shrink-0" />
            <span className="tabular-nums">
              {sleepRemainingSec !== null
                ? formatClock(sleepRemainingSec)
                : sleepTimerMode === 'end_of_surah'
                  ? nf.sleepEndSurah
                  : nf.sleepTimerShort}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setAutoContinue(!autoContinue)}
            aria-pressed={autoContinue}
            title={nf.autoNextSurah}
            className={`w-8 h-8 rounded-lg inline-flex items-center justify-center cursor-pointer ${
              autoContinue
                ? 'bg-[var(--zahed-gold)]/20 text-[var(--zahed-gold)]'
                : 'text-white/55 hover:bg-white/10'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'quran' })}
            title={nf.mushafShort}
            aria-label={nf.mushafShort}
            className="w-8 h-8 rounded-lg hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
