import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  GraduationCap,
  Loader2,
  Pause,
  Play,
  Repeat,
  Settings,
  Share2,
  SkipBack,
  SkipForward,
  Square,
  Star,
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
import {
  getReciterUiStrings,
  getUnifiedRecitersSync,
  hydrateLiveMp3QuranReciters,
  subscribeReciterCatalog,
  UnifiedMushafReciter,
} from '../services/mushafReciterCatalog';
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
  pendingTafsirSpeechId?: string | null;
  onRequestTafsirSpeech?: (req: {
    id: string;
    text: string;
    lang: string;
    voiceStyle?: 'scholar';
  }) => void;
}

export const TafsirBottomSheet: React.FC<TafsirBottomSheetProps> = ({
  open,
  verse,
  theme,
  initialEdition,
  onClose,
  pendingTafsirSpeechId = null,
  onRequestTafsirSpeech,
}) => {
  const { locale, isAr, dir, t, formatNum } = useMushafI18n();
  const recUi = useMemo(() => getReciterUiStrings(locale), [locale]);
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
  const isWaitingForAyah = pendingTafsirSpeechId === speechId;
  const isThisSpeaking = speechSnap.speakingId === speechId;
  const isThisLoadingAudio = speechSnap.speakingId === speechId && speechSnap.loading;

  const handleToggleListen = () => {
    if (loading || !tafsirText) return;
    const combinedToSpeak =
      !isAr && verseTranslation
        ? `${verseTranslation}. ${tafsirText}`
        : tafsirText;
    if (onRequestTafsirSpeech) {
      onRequestTafsirSpeech({
        id: speechId,
        text: combinedToSpeak,
        lang: locale,
        voiceStyle: 'scholar',
      });
      return;
    }
    if (isThisSpeaking) {
      stopOfflineSpeech();
      return;
    }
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
                backgroundColor: isThisSpeaking
                  ? theme.accent
                  : isWaitingForAyah
                    ? theme.ayahHighlight
                    : theme.pageBg,
                borderColor: theme.goldAccent,
                color: isThisSpeaking ? theme.pageBg : theme.accent,
              }}
            >
              {isWaitingForAyah ? (
                <Clock className="w-3.5 h-3.5 shrink-0 animate-pulse" />
              ) : isThisLoadingAudio ? (
                <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin" />
              ) : isThisSpeaking ? (
                <Square className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>
                {isWaitingForAyah
                  ? recUi.waitingForAyahEnd
                  : isThisSpeaking
                    ? recUi.listeningNow
                    : t.tafsirListen}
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

export interface EchoPauseStatus {
  currentRep: number;
  totalReps: number; // 0 means infinite
  remainingSec: number;
}

interface MiniAudioBarProps {
  open: boolean;
  theme: MushafTheme;
  isPlaying: boolean;
  playingVerse?: QuranVerse | null;
  reciterId: string;
  favoriteReciterIds?: string[];
  playbackRate: number;
  repeatVerse: boolean;
  ayahRepeatCount?: number;
  onCycleAyahRepeat?: () => void;
  echoPauseStatus?: EchoPauseStatus | null;
  isSurahModeReciter?: boolean;
  audioLoop?: AudioLoopRange | null;
  onClearLoop?: () => void;
  onOpenHifz?: () => void;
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
  playingVerse = null,
  reciterId,
  favoriteReciterIds = [],
  playbackRate,
  repeatVerse,
  ayahRepeatCount = 1,
  onCycleAyahRepeat,
  echoPauseStatus,
  isSurahModeReciter = false,
  audioLoop,
  onClearLoop,
  onOpenHifz,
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
  const { locale, isAr, dir, t, formatNum } = useMushafI18n();
  const recUi = useMemo(() => getReciterUiStrings(locale), [locale]);
  const [reciters, setReciters] = useState<UnifiedMushafReciter[]>(() =>
    getUnifiedRecitersSync(),
  );
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const pickerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const unsub = subscribeReciterCatalog(() =>
      setReciters(getUnifiedRecitersSync()),
    );
    void hydrateLiveMp3QuranReciters();
    return unsub;
  }, []);

  useEffect(() => {
    if (!pickerOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPickerOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, [pickerOpen]);

  const activeReciter = useMemo(
    () => reciters.find((r) => r.id === reciterId) || reciters[0],
    [reciters, reciterId],
  );

  const favoriteRecitersList = useMemo(() => {
    if (!favoriteReciterIds.length) return [];
    const map = new Map(reciters.map((r) => [r.id, r]));
    const picked: UnifiedMushafReciter[] = [];
    for (const id of favoriteReciterIds) {
      const found = map.get(id);
      if (found) picked.push(found);
    }
    // Keep currently active reciter visible if temporarily switched (e.g. Husary Muallim in Hifz)
    if (activeReciter && !picked.some((r) => r.id === activeReciter.id)) {
      picked.unshift(activeReciter);
    }
    return picked;
  }, [reciters, favoriteReciterIds, activeReciter]);

  const playingSurahMeta = useMemo(
    () => (playingVerse ? SURAHS.find((s) => s.id === playingVerse.surahId) : null),
    [playingVerse],
  );

  const effectiveRepeat = repeatVerse ? 0 : ayahRepeatCount;
  const isRepeatActive = effectiveRepeat !== 1;
  const repeatLabel =
    effectiveRepeat === 0
      ? '∞'
      : effectiveRepeat === 1
        ? '1×'
        : `${formatNum(effectiveRepeat)}×`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mushaf-mini-audio-bar"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="w-full shrink-0 px-2 pb-1.5 pt-0.5 flex justify-center"
        >
          <div
            className="w-full max-w-[760px] rounded-2xl border px-3 py-1.5 shadow-xl relative backdrop-blur-md"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.goldAccent,
              color: theme.uiText,
              boxShadow: isPlaying
                ? `0 10px 26px -8px rgba(15, 61, 46, 0.38), 0 0 0 1px ${theme.goldAccent}55`
                : undefined,
            }}
          >
        {echoPauseStatus && (
          <div
            className="mb-1 px-2.5 py-1 rounded-lg border flex items-center justify-between gap-2 text-[11px] font-bold"
            style={{
              backgroundColor: theme.ayahHighlight,
              borderColor: theme.accent,
              color: theme.accent,
            }}
          >
            <span className="truncate">
              {isAr
                ? `دورك للترديد خلف القارئ (${formatNum(echoPauseStatus.currentRep)}/${echoPauseStatus.totalReps === 0 ? '∞' : formatNum(echoPauseStatus.totalReps)}) · ${formatNum(echoPauseStatus.remainingSec)} ث`
                : `Your turn to repeat (${echoPauseStatus.currentRep}/${echoPauseStatus.totalReps === 0 ? '∞' : echoPauseStatus.totalReps}) · ${echoPauseStatus.remainingSec}s`}
            </span>
            <button
              type="button"
              onClick={onNextAyah}
              className="text-[10px] underline cursor-pointer shrink-0"
              style={{ color: theme.accent }}
            >
              {isAr ? 'تخطي' : 'Skip'}
            </button>
          </div>
        )}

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

        {isSurahModeReciter && (
          <div
            className="mb-1 text-center text-[10px] font-semibold"
            style={{ color: theme.mutedText }}
          >
            {recUi.audioFullSurahHint}
          </div>
        )}

        {/* Ultra-compact Row 1: Close | Smart Reciter Picker | Hifz + Settings */}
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

          {/* Smart Favorite Reciter Selector (No 369-item native dump!) */}
          <div ref={pickerRef} className="relative flex-1 max-w-[270px] min-w-0">
            <button
              type="button"
              onClick={() => setPickerOpen((v) => !v)}
              aria-expanded={pickerOpen}
              className="zahed-motion-surface w-full h-7 px-2.5 rounded-full border text-[11px] font-bold flex items-center justify-between gap-1.5 cursor-pointer transition-colors"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: pickerOpen ? theme.goldAccent : theme.accent,
                color: theme.uiText,
              }}
            >
              {isPlaying && (
                <span className="inline-flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
                  {[0, 1, 2].map((bar) => (
                    <motion.span
                      key={bar}
                      className="w-[2px] rounded-full"
                      style={{ backgroundColor: theme.goldAccent }}
                      animate={{ height: ['30%', '100%', '40%'] }}
                      transition={{
                        duration: 0.68 + bar * 0.14,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: bar * 0.1,
                      }}
                    />
                  ))}
                </span>
              )}
              <span className="truncate flex-1 text-center">
                {activeReciter?.nameAr || 'محمد جبريل'}
                {playingVerse && playingSurahMeta
                  ? ` · ${isAr ? playingSurahMeta.nameArabic : playingSurahMeta.nameSimple} (${formatNum(playingVerse.verseNumber)})`
                  : ''}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                  pickerOpen ? 'rotate-180' : ''
                }`}
                style={{ color: theme.accent }}
              />
            </button>

            {pickerOpen && (
              <div
                dir={dir}
                className="absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 w-[min(300px,88vw)] rounded-2xl border shadow-2xl p-2 z-50"
                style={{
                  backgroundColor: theme.surfaceBg,
                  borderColor: theme.goldAccent,
                  color: theme.uiText,
                }}
              >
                {favoriteReciterIds.length === 0 ? (
                  <div className="p-2 text-center space-y-2">
                    <p
                      className="text-xs font-semibold leading-5"
                      style={{ color: theme.uiText }}
                    >
                      {recUi.audioPickFavoritesTitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setPickerOpen(false);
                        onOpenAudioSettings();
                      }}
                      className="w-full min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-transform active:scale-[0.98]"
                      style={{
                        backgroundColor: theme.accent,
                        color: theme.pageBg,
                      }}
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>{recUi.audioPickFavoritesAction}</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div
                      className="flex items-center justify-between px-2 pb-1.5 border-b"
                      style={{ borderColor: theme.surfaceBorder }}
                    >
                      <span
                        className="text-[11px] font-bold inline-flex items-center gap-1"
                        style={{ color: theme.accent }}
                      >
                        <Star
                          className="w-3 h-3"
                          fill={theme.goldAccent}
                          style={{ color: theme.goldAccent }}
                        />
                        <span>
                          {recUi.audioFavoritesHeader} (
                          {formatNum(favoriteReciterIds.length)})
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setPickerOpen(false);
                          onOpenAudioSettings();
                        }}
                        className="text-[11px] font-bold underline cursor-pointer"
                        style={{ color: theme.secondaryAccent }}
                      >
                        {recUi.audioManageFavorites}
                      </button>
                    </div>

                    <div className="max-h-[220px] overflow-y-auto space-y-1">
                      {favoriteRecitersList.map((r) => {
                        const isSelected = r.id === reciterId;
                        return (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => {
                              onChangeReciter(r.id);
                              setPickerOpen(false);
                            }}
                            className="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl border flex items-center justify-between gap-2 text-xs font-bold cursor-pointer transition-colors"
                            style={{
                              backgroundColor: isSelected
                                ? theme.ayahHighlight
                                : theme.pageBg,
                              borderColor: isSelected
                                ? theme.accent
                                : theme.surfaceBorder,
                              color: theme.uiText,
                            }}
                          >
                            <span className="truncate">{r.nameAr}</span>
                            {isSelected && (
                              <Check
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: theme.accent }}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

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
            {onOpenHifz && (
              <button
                type="button"
                onClick={onOpenHifz}
                title={isAr ? 'التحفيظ والتسميع' : 'Memorization'}
                className="w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: theme.pageBg,
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                }}
              >
                <GraduationCap className="w-3.5 h-3.5" />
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
            onClick={onCycleAyahRepeat || onToggleRepeat}
            title={
              isRepeatActive
                ? `${t.audioRepeatOn} (${repeatLabel})`
                : t.audioRepeatOff
            }
            className="h-7 px-2 rounded-full border inline-flex items-center justify-center gap-1 text-[10px] font-bold tabular-nums cursor-pointer shrink-0"
            style={{
              backgroundColor: isRepeatActive ? theme.accent : theme.pageBg,
              borderColor: isRepeatActive ? theme.accent : theme.surfaceBorder,
              color: isRepeatActive ? theme.pageBg : theme.mutedText,
            }}
          >
            <Repeat className="w-3 h-3" />
            <span>{repeatLabel}</span>
          </button>
        </div>
      </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
