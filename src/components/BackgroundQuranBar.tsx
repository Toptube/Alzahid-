import React from 'react';
import {
  BookOpen,
  Loader2,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useBackgroundAudio } from '../context/BackgroundAudioContext';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export const BackgroundQuranBar: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const {
    track,
    isPlaying,
    isLoading,
    autoContinue,
    currentTime,
    duration,
    errorMsg,
    setAutoContinue,
    togglePlayPause,
    playNextSurah,
    playPrevSurah,
    seekTo,
    stopAndClose,
  } = useBackgroundAudio();

  if (!track) return null;

  const surahMeta = QURAN_SURAHS.find((s) => s.number === track.surahNumber) || QURAN_SURAHS[0];
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      role="region"
      aria-label={isAr ? 'مشغّل المصحف الصوتي المتواصل في الخلفية' : 'Continuous Background Quran Player'}
      className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:start-6 sm:w-[440px] z-40 rounded-2xl border border-[var(--zahed-gold)]/60 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] shadow-2xl overflow-hidden backdrop-blur-md"
    >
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

      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)]/15 border border-[var(--zahed-gold)]/40 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
            <Volume2 className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold truncate flex items-center gap-1.5">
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

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={playPrevSurah}
            aria-label={isAr ? 'السورة السابقة' : 'Previous Surah'}
            title={isAr ? 'السورة السابقة' : 'Previous Surah'}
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
            title={isAr ? 'السورة التالية' : 'Next Surah'}
            className="w-8 h-8 rounded-lg hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setAutoContinue(!autoContinue)}
            aria-pressed={autoContinue}
            title={
              isAr
                ? autoContinue
                  ? 'التشغيل المتواصل للسور: مفعّل'
                  : 'التشغيل المتواصل للسور: متوقف'
                : autoContinue
                  ? 'Continuous Auto-Next Surah: ON'
                  : 'Continuous Auto-Next Surah: OFF'
            }
            className={`w-8 h-8 rounded-lg inline-flex items-center justify-center cursor-pointer ${
              autoContinue
                ? 'bg-[var(--zahed-gold)]/20 text-[var(--zahed-gold)]'
                : 'text-white/50 hover:bg-white/10'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'quran' })}
            title={isAr ? 'فتح المصحف' : 'Open Mushaf'}
            aria-label={isAr ? 'فتح المصحف' : 'Open Mushaf'}
            className="w-8 h-8 rounded-lg hover:bg-white/15 inline-flex items-center justify-center cursor-pointer hidden sm:inline-flex"
          >
            <BookOpen className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={stopAndClose}
            aria-label={isAr ? 'إغلاق المشغّل' : 'Close Player'}
            title={isAr ? 'إغلاق المشغّل' : 'Close Player'}
            className="w-8 h-8 rounded-lg hover:bg-white/15 text-white/70 hover:text-white inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
