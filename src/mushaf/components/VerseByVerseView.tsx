import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Loader2,
  Square,
  Volume2,
} from 'lucide-react';
import {
  getOfflineSpeechSnapshot,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
} from '../../lib/offlineSpeechService';
import { useMushafI18n } from '../data/mushafI18n';
import { SURAHS } from '../data/quranFallback';
import { getSajdahForVerse } from '../data/tajweedAndSajdah';
import { getReciterUiStrings } from '../services/mushafReciterCatalog';
import {
  fetchLocalizedAyahTafsir,
  fetchVerseTranslation,
} from '../services/quranApi';
import {
  MushafPageData,
  MushafTheme,
  QuranVerse,
} from '../types/mushaf';
import {
  AyahRosette,
  SajdahMarkGlyph,
  SurahBanner,
} from './MushafOrnament';

interface VerseByVerseViewProps {
  pageData: MushafPageData;
  theme: MushafTheme;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  weightVars: React.CSSProperties;
  activeVerseKey: string | null;
  playingVerseKey: string | null;
  isAudioPlaying?: boolean;
  bookmarkedKeys: Set<string>;
  renderVerseText: (verse: QuranVerse) => React.ReactNode;
  onSelectVerse: (verse: QuranVerse) => void;
  onPlayVerse?: (verse: QuranVerse) => void;
  onToggleBookmark: (verse: QuranVerse) => void;
  onOpenTafsir: (verse: QuranVerse) => void;
  onCopyVerse: (verse: QuranVerse) => void;
  copiedKey: string | null;
  onOpenTajweedRules?: (tab?: 'tajweed' | 'waqf' | 'sajdah') => void;
  onPrevAyah?: () => void;
  onNextAyah?: () => void;
  onSwitchToPageView?: () => void;
  pendingTafsirSpeechId?: string | null;
  onRequestTafsirSpeech?: (req: {
    id: string;
    text: string;
    lang: string;
    voiceStyle?: 'scholar';
  }) => void;
}

export const VerseByVerseView: React.FC<VerseByVerseViewProps> = ({
  pageData,
  theme,
  fontFamily,
  fontSize,
  lineHeight,
  weightVars,
  activeVerseKey,
  playingVerseKey,
  isAudioPlaying = false,
  bookmarkedKeys,
  renderVerseText,
  onSelectVerse,
  onToggleBookmark,
  onOpenTafsir,
  onCopyVerse,
  copiedKey,
  onOpenTajweedRules,
  onPrevAyah,
  onNextAyah,
  pendingTafsirSpeechId = null,
  onRequestTafsirSpeech,
}) => {
  const { locale, isAr, dir, t } = useMushafI18n();
  const recUi = useMemo(() => getReciterUiStrings(locale), [locale]);
  const [localIndex, setLocalIndex] = useState<number>(0);
  const [translationText, setTranslationText] = useState<string>('');
  const [conciseTafsir, setConciseTafsir] = useState<string>('');
  const [loadingNotes, setLoadingNotes] = useState<boolean>(false);
  const [speechSnap, setSpeechSnap] = useState(() => getOfflineSpeechSnapshot());
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    return subscribeOfflineSpeech(setSpeechSnap);
  }, []);

  useEffect(() => {
    return () => {
      stopOfflineSpeech();
    };
  }, []);

  // Keep localIndex synced with playingVerseKey / activeVerseKey when on this page
  useEffect(() => {
    const targetKey = playingVerseKey || activeVerseKey;
    if (targetKey) {
      const idx = pageData.verses.findIndex((v) => v.verseKey === targetKey);
      if (idx >= 0) {
        setLocalIndex(idx);
        return;
      }
    }
    setLocalIndex((prev) =>
      prev < pageData.verses.length ? prev : 0,
    );
  }, [playingVerseKey, activeVerseKey, pageData.pageNumber, pageData.verses]);

  const activeVerse = useMemo(() => {
    if (pageData.verses.length === 0) return null;
    return (
      pageData.verses[Math.min(localIndex, pageData.verses.length - 1)] ||
      pageData.verses[0]
    );
  }, [pageData.verses, localIndex]);

  // Fetch separated concise tafsir (and native translation for non-Arabic locales)
  useEffect(() => {
    if (!activeVerse) return;
    let cancelled = false;
    setLoadingNotes(true);
    stopOfflineSpeech();

    Promise.all([
      fetchLocalizedAyahTafsir(activeVerse.verseKey, 'ar.muyassar', locale),
      locale !== 'ar'
        ? fetchVerseTranslation(activeVerse.verseKey, locale)
        : Promise.resolve(''),
    ])
      .then(([tafsir, tr]) => {
        if (!cancelled) {
          setConciseTafsir(tafsir || '');
          setTranslationText(tr || '');
          setLoadingNotes(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadingNotes(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeVerse?.verseKey, locale]);

  if (!activeVerse) return null;

  const surah = SURAHS.find((s) => s.id === activeVerse.surahId);
  const isBookmarked = bookmarkedKeys.has(activeVerse.verseKey);
  const isThisPlaying = isAudioPlaying && playingVerseKey === activeVerse.verseKey;

  const translationSpeechId = `mushaf-vbv-tr-${activeVerse.verseKey}-${locale}`;
  const tafsirSpeechId = `mushaf-vbv-tafsir-${activeVerse.verseKey}-${locale}`;
  const isWaitingTranslation = pendingTafsirSpeechId === translationSpeechId;
  const isWaitingTafsir = pendingTafsirSpeechId === tafsirSpeechId;
  const isSpeakingTranslation = speechSnap.speakingId === translationSpeechId;
  const isLoadingTranslationAudio = isSpeakingTranslation && speechSnap.loading;
  const isSpeakingTafsir = speechSnap.speakingId === tafsirSpeechId;
  const isLoadingTafsirAudio = isSpeakingTafsir && speechSnap.loading;

  const handleStepPrev = () => {
    stopOfflineSpeech();
    if (localIndex > 0) {
      const nextIdx = localIndex - 1;
      setLocalIndex(nextIdx);
      onSelectVerse(pageData.verses[nextIdx]);
    } else if (onPrevAyah) {
      onPrevAyah();
    }
  };

  const handleStepNext = () => {
    stopOfflineSpeech();
    if (localIndex + 1 < pageData.verses.length) {
      const nextIdx = localIndex + 1;
      setLocalIndex(nextIdx);
      onSelectVerse(pageData.verses[nextIdx]);
    } else if (onNextAyah) {
      onNextAyah();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    if (startX === null || startY === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    // Arabic Mushaf swipe direction: swipe right -> next verse, swipe left -> prev verse
    if (dx > 0) {
      handleStepNext();
    } else {
      handleStepPrev();
    }
  };

  const handleSpeakTranslation = () => {
    if (!translationText) return;
    if (onRequestTafsirSpeech) {
      onRequestTafsirSpeech({
        id: translationSpeechId,
        text: translationText,
        lang: locale,
        voiceStyle: 'scholar',
      });
      return;
    }
    if (isSpeakingTranslation) {
      stopOfflineSpeech();
      return;
    }
    toggleSpeakArabicOffline(translationSpeechId, translationText, {
      lang: locale,
      voiceStyle: 'scholar',
      startFromBeginning: true,
    });
  };

  const handleSpeakTafsir = () => {
    if (!conciseTafsir) return;
    if (onRequestTafsirSpeech) {
      onRequestTafsirSpeech({
        id: tafsirSpeechId,
        text: conciseTafsir,
        lang: locale,
        voiceStyle: 'scholar',
      });
      return;
    }
    if (isSpeakingTafsir) {
      stopOfflineSpeech();
      return;
    }
    toggleSpeakArabicOffline(tafsirSpeechId, conciseTafsir, {
      lang: locale,
      voiceStyle: 'scholar',
      startFromBeginning: true,
    });
  };

  // Adaptive responsive font size so both the Ayah and its Tafsir sit cleanly above the fold
  const maxResponsiveFont = Math.min(Math.max(fontSize + 4, 24), 34);
  const clampedFontSize = `clamp(22px, 5.4vw, ${maxResponsiveFont}px)`;

  return (
    <div
      className="w-full max-w-full flex flex-col gap-2 py-0.5"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <style>{`
        @keyframes zahidVerseSlideIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .zahid-verse-enter {
          animation: zahidVerseSlideIn 260ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .zahid-verse-enter {
            animation: none;
          }
        }
      `}</style>

      {/* Open, Frameless Mushaf Recitation Stage (No Box-Inside-Box, No Redundant Play Button) */}
      <div
        key={activeVerse.verseKey}
        data-verse-key={activeVerse.verseKey}
        className="zahid-verse-enter flex flex-col gap-2.5"
      >
        {activeVerse.verseNumber === 1 && surah && (
          <SurahBanner
            surah={surah}
            theme={theme}
            fontFamily={fontFamily}
            showBismillah={surah.bismillahPre}
          />
        )}

        {/* Open Typography Stage Directly on the Mushaf Paper */}
        <div
          dir="rtl"
          className="relative px-8 py-4 sm:px-11 sm:py-5 text-center transition-colors duration-300"
          style={{
            backgroundImage: isThisPlaying
              ? `radial-gradient(ellipse 80% 70% at 50% 45%, ${theme.goldAccent}18 0%, transparent 74%)`
              : undefined,
          }}
        >
          {/* Discreet Edge Navigation Chevrons (RTL: Right = Prev, Left = Next) */}
          <button
            type="button"
            onClick={handleStepPrev}
            aria-label={t.audioPrevAyah}
            title={t.audioPrevAyah}
            className="absolute right-0.5 top-1/2 -translate-y-1/2 min-w-[30px] min-h-[44px] rounded-xl flex items-center justify-center cursor-pointer opacity-55 hover:opacity-100 active:scale-95 transition-all"
            style={{ color: theme.accent }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleStepNext}
            aria-label={t.audioNextAyah}
            title={t.audioNextAyah}
            className="absolute left-0.5 top-1/2 -translate-y-1/2 min-w-[30px] min-h-[44px] rounded-xl flex items-center justify-center cursor-pointer opacity-55 hover:opacity-100 active:scale-95 transition-all"
            style={{ color: theme.accent }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Pure Authentic Quranic Verse */}
          <p
            className="quran-text-render quran-weight-stroke break-words"
            style={{
              fontFamily,
              fontSize: clampedFontSize,
              lineHeight: Math.max(lineHeight, 1.9),
              color: theme.inkColor,
              ...weightVars,
            }}
          >
            {renderVerseText(activeVerse)}{' '}
            <span className="inline-flex items-center align-middle gap-1">
              <AyahRosette
                verseNumber={activeVerse.verseNumber}
                theme={theme}
                isActive={isThisPlaying}
              />
              {Boolean(getSajdahForVerse(activeVerse.verseKey)) && (
                <SajdahMarkGlyph
                  theme={theme}
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenTajweedRules?.('sajdah');
                  }}
                />
              )}
            </span>
          </p>

          {/* Quiet Micro-Actions (Icon-Only: Bookmark, Copy, Full Tafsir) */}
          <div
            dir={dir}
            className="mt-3 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => onToggleBookmark(activeVerse)}
              aria-label={
                isBookmarked ? t.popoverBookmarkRemove : t.popoverBookmarkAdd
              }
              title={
                isBookmarked ? t.popoverBookmarkRemove : t.popoverBookmarkAdd
              }
              className="w-9 h-9 rounded-full border inline-flex items-center justify-center cursor-pointer transition-colors active:scale-95"
              style={{
                backgroundColor: isBookmarked ? theme.ayahHighlight : 'transparent',
                borderColor: isBookmarked
                  ? theme.goldAccent
                  : `${theme.surfaceBorder}cc`,
                color: isBookmarked ? theme.goldAccent : theme.mutedText,
              }}
            >
              <Bookmark
                className="w-4 h-4"
                fill={isBookmarked ? 'currentColor' : 'none'}
              />
            </button>

            <button
              type="button"
              onClick={() => onCopyVerse(activeVerse)}
              aria-label={
                copiedKey === activeVerse.verseKey ? t.popoverCopied : t.popoverCopy
              }
              title={
                copiedKey === activeVerse.verseKey ? t.popoverCopied : t.popoverCopy
              }
              className="w-9 h-9 rounded-full border inline-flex items-center justify-center cursor-pointer transition-colors active:scale-95"
              style={{
                backgroundColor: 'transparent',
                borderColor: `${theme.surfaceBorder}cc`,
                color:
                  copiedKey === activeVerse.verseKey ? theme.accent : theme.mutedText,
              }}
            >
              {copiedKey === activeVerse.verseKey ? (
                <Check className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenTafsir(activeVerse)}
              aria-label={recUi.sixTafsirs}
              title={recUi.sixTafsirs}
              className="w-9 h-9 rounded-full border inline-flex items-center justify-center cursor-pointer transition-colors active:scale-95"
              style={{
                backgroundColor: 'transparent',
                borderColor: `${theme.surfaceBorder}cc`,
                color: theme.accent,
              }}
            >
              <BookOpen className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Subtle Golden Hairline Divider */}
        <div
          aria-hidden="true"
          className="h-px w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.goldAccent}66 25%, ${theme.goldAccent}66 75%, transparent)`,
          }}
        />

        {/* Clean, Breathable Editorial Tafsir & Translation Section Directly Visible Underneath */}
        <section
          dir={dir}
          className="px-2 py-1.5 sm:px-3 sm:py-2 space-y-3"
          style={{ color: theme.uiText }}
        >
          {/* Non-Arabic Translation with Prominent Audio Playback */}
          {!isAr && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3
                  className="text-xs font-bold tracking-tight"
                  style={{ color: theme.accent }}
                >
                  {t.tafsirTranslationHeader}
                </h3>
                <button
                  type="button"
                  disabled={loadingNotes || !translationText}
                  onClick={handleSpeakTranslation}
                  className="min-h-[32px] px-2.5 py-1 rounded-full border text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors shrink-0 max-w-[75%]"
                  style={{
                    backgroundColor: isSpeakingTranslation
                      ? theme.accent
                      : isWaitingTranslation
                        ? theme.ayahHighlight
                        : theme.surfaceBg,
                    borderColor: theme.goldAccent,
                    color: isSpeakingTranslation ? theme.pageBg : theme.accent,
                  }}
                >
                  {isWaitingTranslation ? (
                    <Clock className="w-3.5 h-3.5 shrink-0 animate-pulse" />
                  ) : isLoadingTranslationAudio ? (
                    <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin" />
                  ) : isSpeakingTranslation ? (
                    <Square className="w-3 h-3 shrink-0" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span className="truncate">
                    {isWaitingTranslation
                      ? recUi.waitingForAyahEnd
                      : isSpeakingTranslation
                        ? recUi.listeningNow
                        : recUi.listenTranslation}
                  </span>
                </button>
              </div>
              <p
                className="text-[13.5px] sm:text-sm leading-relaxed"
                style={{ color: theme.uiText }}
              >
                {loadingNotes
                  ? t.tafsirTranslating
                  : translationText || t.tafsirLoading}
              </p>
            </div>
          )}

          {/* Concise Tafsir */}
          <div
            className={!isAr ? 'pt-2.5 border-t space-y-1.5' : 'space-y-1.5'}
            style={!isAr ? { borderColor: `${theme.surfaceBorder}aa` } : undefined}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                className="text-xs font-bold tracking-tight"
                style={{ color: theme.accent }}
              >
                {recUi.conciseTafsirTitle}
              </h3>
              <button
                type="button"
                disabled={loadingNotes || !conciseTafsir}
                onClick={handleSpeakTafsir}
                className="min-h-[32px] px-2.5 py-1 rounded-full border text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors shrink-0 max-w-full"
                style={{
                  backgroundColor: isSpeakingTafsir
                    ? theme.accent
                    : isWaitingTafsir
                      ? theme.ayahHighlight
                      : theme.surfaceBg,
                  borderColor: theme.goldAccent,
                  color: isSpeakingTafsir ? theme.pageBg : theme.accent,
                }}
              >
                {isWaitingTafsir ? (
                  <Clock className="w-3.5 h-3.5 shrink-0 animate-pulse" />
                ) : isLoadingTafsirAudio ? (
                  <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin" />
                ) : isSpeakingTafsir ? (
                  <Square className="w-3 h-3 shrink-0" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>
                  {isWaitingTafsir
                    ? recUi.waitingForAyahEnd
                    : isSpeakingTafsir
                      ? recUi.listeningNow
                      : t.tafsirListen}
                </span>
              </button>
            </div>
            <p
              className="text-[13.5px] sm:text-sm leading-7 whitespace-pre-line"
              style={{ color: theme.uiText }}
            >
              {loadingNotes
                ? isAr
                  ? t.tafsirLoading
                  : t.tafsirTranslating
                : conciseTafsir}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
