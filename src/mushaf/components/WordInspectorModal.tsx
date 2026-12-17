import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Compass, Loader2, Square, Volume2, X } from 'lucide-react';
import {
  getOfflineSpeechSnapshot,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
} from '../../lib/offlineSpeechService';
import { useMushafI18n } from '../data/mushafI18n';
import { SURAHS } from '../data/quranFallback';
import {
  fetchLocalizedAyahTafsir,
  resolveVersePage,
  searchQuranText,
} from '../services/quranApi';
import {
  MushafTheme,
  QuranVerse,
  QuranWord,
  SearchResultItem,
} from '../types/mushaf';

interface WordInspectorModalProps {
  open: boolean;
  word: QuranWord | null;
  verse: QuranVerse | null;
  theme: MushafTheme;
  onClose: () => void;
  onNavigatePage: (pageNumber: number, verseKey?: string) => void;
}

function normalizeArabicForSearch(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .trim();
}

export const WordInspectorModal: React.FC<WordInspectorModalProps> = ({
  open,
  word,
  verse,
  theme,
  onClose,
  onNavigatePage,
}) => {
  const { locale, isAr, dir, t, formatNum } = useMushafI18n();
  const [waseetText, setWaseetText] = useState<string>('');
  const [muyassarText, setMuyassarText] = useState<string>('');
  const [loadingTafsir, setLoadingTafsir] = useState(false);

  const [occurrences, setOccurrences] = useState<SearchResultItem[]>([]);
  const [loadingOccurrences, setLoadingOccurrences] = useState(false);
  const [jumpingKey, setJumpingKey] = useState<string | null>(null);
  const [speechSnap, setSpeechSnap] = useState(() => getOfflineSpeechSnapshot());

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
    setLoadingTafsir(true);
    Promise.all([
      fetchLocalizedAyahTafsir(verse.verseKey, 'irab', locale),
      fetchLocalizedAyahTafsir(verse.verseKey, 'ar.muyassar', locale),
    ]).then(([waseet, muyassar]) => {
      if (cancelled) return;
      setWaseetText(waseet);
      setMuyassarText(muyassar);
      setLoadingTafsir(false);
    });
    return () => {
      cancelled = true;
    };
  }, [open, verse, locale]);

  useEffect(() => {
    if (!open || !word) return;
    let cancelled = false;
    const rawWord = word.textImlaei || word.textUthmani;
    const query = normalizeArabicForSearch(rawWord);
    if (query.length < 2) {
      setOccurrences([]);
      return;
    }
    setLoadingOccurrences(true);
    searchQuranText(query)
      .then((res) => {
        if (!cancelled) {
          setOccurrences(res);
          setLoadingOccurrences(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setOccurrences([]);
          setLoadingOccurrences(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [open, word]);

  if (!open || !word || !verse) return null;

  const surah = SURAHS.find((s) => s.id === verse.surahId);
  const surahDisplay = isAr
    ? `${t.surahPrefix} ${surah?.nameArabic || ''}`
    : `${t.surahPrefix} ${surah?.nameSimple || surah?.nameArabic || ''}`;
  const cleanRoot = normalizeArabicForSearch(word.textImlaei || word.textUthmani);

  const speechId = `mushaf-word-${verse.verseKey}-${cleanRoot}-${locale}`;
  const isSpeaking = speechSnap.speakingId === speechId;

  const handleToggleSpeak = () => {
    if (loadingTafsir || (!waseetText && !muyassarText)) return;
    toggleSpeakArabicOffline(
      speechId,
      `${muyassarText ? `${muyassarText}. ` : ''}${waseetText}`,
      { lang: locale, voiceStyle: 'scholar', startFromBeginning: true },
    );
  };

  const handleJump = async (item: SearchResultItem) => {
    stopOfflineSpeech();
    setJumpingKey(item.verseKey);
    const page = item.pageNumber || (await resolveVersePage(item.verseKey));
    setJumpingKey(null);
    onNavigatePage(page, item.verseKey);
    onClose();
  };

  return (
    <div
      dir={dir}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55"
      onClick={() => {
        stopOfflineSpeech();
        onClose();
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[85vh] flex flex-col rounded-2xl border-2 shadow-2xl overflow-hidden"
        style={{
          backgroundColor: theme.surfaceBg,
          borderColor: theme.goldAccent,
          color: theme.uiText,
        }}
      >
        {/* Header */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0"
          style={{ borderColor: theme.surfaceBorder, backgroundColor: theme.pageBg }}
        >
          <div className="min-w-0">
            <h3
              className="text-sm sm:text-base font-bold flex items-center gap-1.5 truncate"
              style={{ color: theme.accent }}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>{t.wordInspectorTitle}</span>
            </h3>
            <p className="text-[11px]" style={{ color: theme.mutedText }}>
              {surahDisplay} · {t.ayahLabel} {formatNum(verse.verseNumber)}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={loadingTafsir}
              onClick={handleToggleSpeak}
              title={isSpeaking ? t.tafsirStopListen : t.tafsirListen}
              className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer disabled:opacity-50"
              style={{
                backgroundColor: isSpeaking ? theme.accent : theme.surfaceBg,
                borderColor: theme.goldAccent,
                color: isSpeaking ? theme.pageBg : theme.accent,
              }}
            >
              {speechSnap.speakingId === speechId && speechSnap.loading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : isSpeaking ? (
                <Square className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                stopOfflineSpeech();
                onClose();
              }}
              aria-label={t.close}
              className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer"
              style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Word Card */}
          <div
            className="p-4 rounded-2xl border text-center space-y-1.5"
            style={{
              backgroundColor: theme.pageBg,
              borderColor: theme.goldAccent,
            }}
          >
            <div
              dir="rtl"
              className="text-3xl sm:text-4xl font-bold quran-text-render"
              style={{
                fontFamily: 'var(--font-quran-kfgqpc)',
                color: theme.inkColor,
              }}
            >
              {word.textUthmani}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs pt-1">
              <span
                className="px-2.5 py-0.5 rounded-lg border"
                style={{
                  backgroundColor: theme.surfaceBg,
                  borderColor: theme.surfaceBorder,
                }}
              >
                {t.wordImlaeiLabel}: <strong>{word.textImlaei}</strong>
              </span>
              {cleanRoot && (
                <span
                  className="px-2.5 py-0.5 rounded-lg border"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    borderColor: theme.surfaceBorder,
                  }}
                >
                  {t.wordRootLabel}: <strong>{cleanRoot}</strong>
                </span>
              )}
            </div>
          </div>

          {/* Meaning & Grammar (I'rab) Section */}
          <section className="space-y-2">
            <h4
              className="text-xs font-bold flex items-center gap-1.5"
              style={{ color: theme.accent }}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.wordMeaningSection}</span>
            </h4>
            <div
              className="p-3 rounded-xl border text-xs sm:text-sm leading-7 whitespace-pre-line"
              style={{
                backgroundColor: theme.ayahHighlight,
                borderColor: theme.surfaceBorder,
              }}
            >
              {loadingTafsir ? (
                <span style={{ color: theme.mutedText }}>{t.wordLoadingMeaning}</span>
              ) : (
                waseetText
              )}
            </div>
          </section>

          {/* Concise Verse Context (Al-Muyassar) */}
          <section className="space-y-2">
            <h4 className="text-xs font-bold" style={{ color: theme.accent }}>
              {t.wordMuyassarSection}
            </h4>
            <div
              className="p-3 rounded-xl border text-xs sm:text-sm leading-7 whitespace-pre-line"
              style={{
                backgroundColor: theme.pageBg,
                borderColor: theme.surfaceBorder,
              }}
            >
              {loadingTafsir ? (
                <span style={{ color: theme.mutedText }}>{t.wordLoadingMeaning}</span>
              ) : (
                muyassarText
              )}
            </div>
          </section>

          {/* Occurrences Across the Holy Quran */}
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold" style={{ color: theme.accent }}>
                {t.wordOccurrencesSection}
              </h4>
              <span className="text-[11px] font-bold" style={{ color: theme.mutedText }}>
                {formatNum(occurrences.length)}
              </span>
            </div>

            {loadingOccurrences ? (
              <p className="text-xs py-2" style={{ color: theme.mutedText }}>
                {t.wordLoadingOccurrences}
              </p>
            ) : occurrences.length === 0 ? (
              <p className="text-xs py-2" style={{ color: theme.mutedText }}>
                {t.wordNoOccurrences}
              </p>
            ) : (
              <div className="space-y-2">
                {occurrences.slice(0, 15).map((item) => {
                  const s = SURAHS.find((x) => x.id === item.surahId);
                  const sLabel = isAr
                    ? `${t.surahPrefix} ${s?.nameArabic || ''}`
                    : `${t.surahPrefix} ${s?.nameSimple || s?.nameArabic || ''}`;
                  return (
                    <button
                      key={item.verseKey}
                      type="button"
                      onClick={() => handleJump(item)}
                      className="w-full p-2.5 rounded-xl border text-start hover:opacity-90 transition-opacity cursor-pointer"
                      style={{
                        backgroundColor: theme.pageBg,
                        borderColor: theme.surfaceBorder,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className="text-[11px] font-bold"
                          style={{ color: theme.accent }}
                        >
                          {sLabel} · {t.ayahLabel} {formatNum(item.verseNumber)}
                        </span>
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-bold"
                          style={{ color: theme.goldAccent }}
                        >
                          {jumpingKey === item.verseKey ? '...' : t.wordJumpBtn}
                          <ArrowLeft className="w-3 h-3" />
                        </span>
                      </div>
                      <p
                        dir="rtl"
                        className="text-sm leading-7 text-right quran-text-render"
                        style={{
                          fontFamily: 'var(--font-quran-amiri)',
                          color: theme.inkColor,
                        }}
                      >
                        {item.text}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
