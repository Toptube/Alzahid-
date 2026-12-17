import React, { useEffect, useState } from 'react';
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Film,
  Loader2,
  Pause,
  Play,
  Repeat,
  Settings,
  Share2,
  SkipBack,
  SkipForward,
  Square,
  Type,
  Volume2,
  X,
} from 'lucide-react';
import {
  getOfflineSpeechSnapshot,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
} from '../../lib/offlineSpeechService';
import { useMushafI18n } from '../data/mushafI18n';
import { SURAHS } from '../data/quranFallback';
import { RECITERS } from '../data/themes';
import {
  fetchLocalizedAyahTafsir,
  fetchVerseTranslation,
  TafsirSourceId,
} from '../services/quranApi';
import { AudioLoopRange, MushafTheme, QuranVerse } from '../types/mushaf';

interface TafsirBottomSheetProps {
  open: boolean;
  verse: QuranVerse | null;
  theme: MushafTheme;
  initialEdition?: TafsirSourceId;
  onClose: () => void;
}

export const TafsirBottomSheet: React.FC<TafsirBottomSheetProps> = ({
  open,
  verse,
  theme,
  initialEdition,
  onClose,
}) => {
  const { locale, isAr, dir, t, formatNum } = useMushafI18n();
  const [tafsirEdition, setTafsirEdition] = useState<TafsirSourceId>(
    initialEdition || 'ar.muyassar',
  );
  const [verseTranslation, setVerseTranslation] = useState<string>('');
  const [tafsirText, setTafsirText] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [textSizeIdx, setTextSizeIdx] = useState<number>(1);
  const [speechSnap, setSpeechSnap] = useState(() => getOfflineSpeechSnapshot());

  const textSizes = ['text-sm leading-7', 'text-base leading-8', 'text-lg leading-9'];

  useEffect(() => {
    if (initialEdition) {
      setTafsirEdition(initialEdition);
    }
  }, [initialEdition]);

  useEffect(() => {
    return subscribeOfflineSpeech(setSpeechSnap);
  }, []);

  useEffect(() => {
    if (!open) {
      stopOfflineSpeech();
    }
  }, [open]);

  useEffect(() => {
    if (!open || !verse) return;
    let cancelled = false;
    setLoading(true);
    stopOfflineSpeech();

    Promise.all([
      fetchLocalizedAyahTafsir(verse.verseKey, tafsirEdition, locale),
      locale !== 'ar'
        ? fetchVerseTranslation(verse.verseKey, locale)
        : Promise.resolve(''),
    ]).then(([text, tr]) => {
      if (!cancelled) {
        setTafsirText(text);
        setVerseTranslation(tr);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [open, verse, tafsirEdition, locale]);

  if (!open || !verse) return null;

  const surah = SURAHS.find((s) => s.id === verse.surahId);
  const surahDisplay = isAr
    ? `${t.surahPrefix} ${surah?.nameArabic || ''}`
    : `${t.surahPrefix} ${surah?.nameSimple || surah?.nameArabic || ''}`;

  const speechId = `mushaf-tafsir-${verse.verseKey}-${tafsirEdition}-${locale}`;
  const isThisSpeaking = speechSnap.speakingId === speechId;
  const isThisLoadingAudio = speechSnap.speakingId === speechId && speechSnap.loading;

  const handleToggleListen = () => {
    if (loading || !tafsirText) return;
    const combinedToSpeak =
      !isAr && verseTranslation
        ? `${verseTranslation}. ${tafsirText}`
        : tafsirText;
    toggleSpeakArabicOffline(speechId, combinedToSpeak, {
      lang: locale,
      voiceStyle: 'scholar',
      startFromBeginning: true,
    });
  };

  const handleShare = () => {
    const trLine =
      !isAr && verseTranslation ? `\n${verseTranslation}\n` : '\n';
    const body = `﴿${verse.textUthmani}﴾ [${surahDisplay}: ${formatNum(verse.verseNumber)}]${trLine}\n${t.tafsirTitle}: ${tafsirText}`;
    if (navigator.share) {
      navigator.share({ text: body }).catch(() => {
        navigator.clipboard?.writeText(body);
      });
    } else {
      navigator.clipboard?.writeText(body);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const editions: { id: TafsirSourceId; label: string }[] = [
    { id: 'ar.muyassar', label: t.tafsirMuyassar },
    { id: 'ar.jalalayn', label: t.tafsirJalalayn },
    { id: 'ar.baghawi', label: t.tafsirBaghawi },
    { id: 'ar.qurtubi', label: t.tafsirQurtubiAsbab },
    { id: 'ar.waseet', label: t.tafsirWaseet },
    { id: 'irab', label: t.tafsirIrab },
  ];

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45"
      onClick={() => {
        stopOfflineSpeech();
        onClose();
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[84vh] flex flex-col rounded-t-3xl border-t-2 shadow-2xl overflow-hidden"
        style={{
          backgroundColor: theme.surfaceBg,
          borderColor: theme.goldAccent,
          color: theme.uiText,
        }}
      >
        <div className="pt-2 pb-1 flex justify-center">
          <span
            className="w-10 h-1 rounded-full opacity-40"
            style={{ backgroundColor: theme.mutedText }}
          />
        </div>

        <div
          className="px-4 py-2 flex items-center justify-between border-b"
          style={{ borderColor: theme.surfaceBorder }}
        >
          <button
            type="button"
            onClick={() => {
              stopOfflineSpeech();
              onClose();
            }}
            aria-label={t.close}
            className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: theme.pageBg,
              borderColor: theme.surfaceBorder,
              color: theme.uiText,
            }}
          >
            <X className="w-4 h-4" />
          </button>

          <div className="text-center min-w-0 px-2">
            <h3 className="text-sm font-bold truncate" style={{ color: theme.accent }}>
              {t.tafsirTitle} · {surahDisplay} ({formatNum(verse.verseNumber)})
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setTextSizeIdx((i) => (i + 1) % textSizes.length)}
            title={t.tafsirFontSizeTip}
            className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: theme.pageBg,
              borderColor: theme.surfaceBorder,
              color: theme.accent,
            }}
          >
            <Type className="w-3.5 h-3.5" />
          </button>
        </div>

        <div
          className="px-3 py-2 flex flex-wrap items-center justify-center gap-1.5 border-b"
          style={{ borderColor: theme.surfaceBorder, backgroundColor: theme.pageBg }}
        >
          {editions.map((ed) => {
            const active = tafsirEdition === ed.id;
            return (
              <button
                key={ed.id}
                type="button"
                onClick={() => setTafsirEdition(ed.id)}
                className="px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold border inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? theme.accent : theme.surfaceBg,
                  color: active ? theme.pageBg : theme.uiText,
                  borderColor: active ? theme.accent : theme.surfaceBorder,
                }}
              >
                {active && <Check className="w-3 h-3" />}
                <span>{ed.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {/* Authentic Arabic Quranic Ayah */}
          <div
            dir="rtl"
            className="p-3 rounded-xl border text-right"
            style={{
              backgroundColor: theme.pageBg,
              borderColor: theme.surfaceBorder,
            }}
          >
            <p
              className="text-lg sm:text-xl quran-text-render leading-relaxed"
              style={{
                fontFamily: 'var(--font-quran-kfgqpc)',
                color: theme.inkColor,
              }}
            >
              {verse.textUthmani.replace(/[\s\u06DD\u0660-\u0669\u06F0-\u06F90-9۝]+$/g, '')}{' '}
              <span
                className="text-xs font-bold px-1.5 py-0.5 rounded-full border align-middle"
                style={{
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                  fontFamily: 'var(--font-quran-amiri)',
                }}
              >
                {formatNum(verse.verseNumber)}
              </span>
            </p>
          </div>

          {/* Native-language Quran Verse Translation for non-Arabic locales */}
          {!isAr && verseTranslation && (
            <div
              dir={dir}
              className="p-3 rounded-xl border text-sm leading-relaxed"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.goldAccent,
                color: theme.uiText,
              }}
            >
              <div
                className="text-[11px] font-bold mb-1"
                style={{ color: theme.accent }}
              >
                {t.tafsirTranslationHeader}
              </div>
              <p className="italic">{verseTranslation}</p>
            </div>
          )}

          {/* Action Row: Audio Listen Button (ALL 9 LANGUAGES) + Share */}
          <div className="flex flex-wrap items-center justify-start gap-2">
            <button
              type="button"
              disabled={loading || !tafsirText}
              onClick={handleToggleListen}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-bold cursor-pointer disabled:opacity-50 transition-colors"
              style={{
                backgroundColor: isThisSpeaking ? theme.accent : theme.pageBg,
                borderColor: theme.goldAccent,
                color: isThisSpeaking ? theme.pageBg : theme.accent,
              }}
            >
              {isThisLoadingAudio ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isThisSpeaking ? (
                <Square className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>
                {isThisSpeaking ? t.tafsirStopListen : t.tafsirListen}
              </span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.accent,
                color: theme.accent,
              }}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Share2 className="w-3.5 h-3.5" />
              )}
              <span>{copied ? t.tafsirCopied : t.tafsirShare}</span>
            </button>
          </div>

          <div
            dir={dir}
            className={`p-3.5 rounded-2xl border whitespace-pre-line ${textSizes[textSizeIdx]}`}
            style={{
              backgroundColor: theme.ayahHighlight,
              borderColor: theme.surfaceBorder,
              color: theme.uiText,
            }}
          >
            {loading ? (
              <span style={{ color: theme.mutedText }}>
                {isAr ? t.tafsirLoading : t.tafsirTranslating}
              </span>
            ) : (
              tafsirText
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface MiniAudioBarProps {
  open: boolean;
  theme: MushafTheme;
  isPlaying: boolean;
  reciterId: string;
  playbackRate: number;
  repeatVerse: boolean;
  audioLoop?: AudioLoopRange | null;
  onClearLoop?: () => void;
  onOpenHifzKhatmah?: () => void;
  onOpenStudio?: () => void;
  onChangeReciter: (id: string) => void;
  onCycleSpeed: () => void;
  onToggleRepeat: () => void;
  onTogglePlay: () => void;
  onNextAyah: () => void;
  onPrevAyah: () => void;
  onNextPage: () => void;
  onPrevPage: () => void;
  onOpenAudioSettings: () => void;
  onClose: () => void;
}

export const MiniAudioBar: React.FC<MiniAudioBarProps> = ({
  open,
  theme,
  isPlaying,
  reciterId,
  playbackRate,
  repeatVerse,
  audioLoop,
  onClearLoop,
  onOpenHifzKhatmah,
  onOpenStudio,
  onChangeReciter,
  onCycleSpeed,
  onToggleRepeat,
  onTogglePlay,
  onNextAyah,
  onPrevAyah,
  onNextPage,
  onPrevPage,
  onOpenAudioSettings,
  onClose,
}) => {
  const { t, formatNum } = useMushafI18n();
  if (!open) return null;

  return (
    <div className="w-full shrink-0 px-2 pb-1.5 pt-0.5 flex justify-center">
      <div
        className="w-full max-w-[760px] rounded-2xl border px-3 py-1.5 shadow-lg"
        style={{
          backgroundColor: theme.surfaceBg,
          borderColor: theme.goldAccent,
          color: theme.uiText,
        }}
      >
        {audioLoop && (
          <div
            className="mb-1 px-2.5 py-0.5 rounded-lg border flex items-center justify-between gap-2 text-[10px] font-bold"
            style={{
              backgroundColor: theme.ayahHighlight,
              borderColor: theme.goldAccent,
              color: theme.accent,
            }}
          >
            <span className="truncate">
              {t.audioLoopPrefix}: {audioLoop.fromVerseKey} → {audioLoop.toVerseKey} (
              {audioLoop.repeatCount === 0
                ? t.audioLoopOpen
                : `${formatNum(audioLoop.repeatCount)}×`}
              )
            </span>
            {onClearLoop && (
              <button
                type="button"
                onClick={onClearLoop}
                aria-label={t.close}
                className="cursor-pointer shrink-0"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        )}

        {/* Ultra-compact Row 1: Close | Reciter Select | Hifz + Settings */}
        <div className="flex items-center justify-between gap-1.5">
          <button
            type="button"
            onClick={onClose}
            aria-label={t.audioClose}
            className="w-6 h-6 rounded-full border flex items-center justify-center shrink-0 cursor-pointer"
            style={{
              backgroundColor: theme.pageBg,
              borderColor: theme.surfaceBorder,
              color: theme.uiText,
            }}
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <select
            value={reciterId}
            onChange={(e) => onChangeReciter(e.target.value)}
            className="flex-1 max-w-[220px] h-7 px-2.5 rounded-full border text-[11px] font-bold text-center cursor-pointer truncate"
            style={{
              backgroundColor: theme.pageBg,
              borderColor: theme.accent,
              color: theme.uiText,
            }}
          >
            {RECITERS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.nameAr}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 shrink-0">
            {onOpenStudio && (
              <button
                type="button"
                onClick={onOpenStudio}
                title={t.audioStudioTip}
                className="w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                  color: theme.accent,
                }}
              >
                <Film className="w-3.5 h-3.5" />
              </button>
            )}
            {onOpenHifzKhatmah && (
              <button
                type="button"
                onClick={onOpenHifzKhatmah}
                title={t.audioHifzTip}
                className="w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.surfaceBorder,
                  color: theme.goldAccent,
                }}
              >
                <Award className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onOpenAudioSettings}
              title={t.audioSettingsTip}
              className="w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.surfaceBorder,
                color: theme.accent,
              }}
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Ultra-compact Row 2: Speed | Page Prev · Ayah Prev · Play/Pause · Ayah Next · Page Next | Repeat */}
        <div className="flex items-center justify-between gap-1.5 mt-1.5 px-0.5">
          <button
            type="button"
            onClick={onCycleSpeed}
            title={t.audioSpeedTip}
            className="px-2 py-0.5 rounded-full border text-[10px] font-bold tabular-nums cursor-pointer shrink-0"
            style={{
              backgroundColor: theme.pageBg,
              borderColor: theme.goldAccent,
              color: theme.accent,
            }}
          >
            {playbackRate}x
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onPrevPage}
              title={t.audioPrevPage}
              className="w-7 h-7 rounded-full border flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.goldAccent,
                color: theme.accent,
              }}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onPrevAyah}
              title={t.audioPrevAyah}
              className="w-7 h-7 rounded-full border flex items-center justify-center cursor-pointer"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.surfaceBorder,
                color: theme.uiText,
              }}
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className="w-8 h-8 rounded-full flex items-center justify-center shadow-sm cursor-pointer transition-transform hover:scale-105"
              style={{
                backgroundColor: theme.accent,
                color: theme.pageBg,
              }}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onNextAyah}
              title={t.audioNextAyah}
              className="w-7 h-7 rounded-full border flex items-center justify-center cursor-pointer"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.surfaceBorder,
                color: theme.uiText,
              }}
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onNextPage}
              title={t.audioNextPage}
              className="w-7 h-7 rounded-full border flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.goldAccent,
                color: theme.accent,
              }}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleRepeat}
            title={repeatVerse ? t.audioRepeatOn : t.audioRepeatOff}
            className="w-7 h-7 rounded-full border flex items-center justify-center cursor-pointer shrink-0"
            style={{
              backgroundColor: repeatVerse ? theme.accent : theme.pageBg,
              borderColor: repeatVerse ? theme.accent : theme.surfaceBorder,
              color: repeatVerse ? theme.pageBg : theme.mutedText,
            }}
          >
            <Repeat className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
