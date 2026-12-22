import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mic,
  RotateCcw,
  ShieldCheck,
  SkipForward,
  Square,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react';
import { useMushafI18n } from '../data/mushafI18n';
import type {
  AyahRecitationAuditResult,
  LiveRecitationWordState,
} from '../../lib/liveRecitationService';
import { TAJWEED_RULES } from '../../lib/itqanRecitationScorer';
import { getHifzKhatmahCopy } from '../data/hifzKhatmahI18n';
import { SURAHS, toArabicIndicDigits } from '../data/quranFallback';
import { fetchLocalizedAyahTafsir, fetchVerseTranslation } from '../services/quranApi';
import type { MushafTheme, QuranVerse } from '../types/mushaf';

export type LiveRecitationPhase = 'idle' | 'prompting' | 'listening' | 'auditing' | 'reviewed';

interface MushafLiveRecitationBarProps {
  theme: MushafTheme;
  isRtl: boolean;
  fontFamily: string;
  pageVerses: QuranVerse[];
  activeVerse: QuranVerse | null;
  activeIndex: number;
  totalVersesOnPage: number;
  masteredVerseKeys: Set<string>;
  wordStates: LiveRecitationWordState[];
  liveHeardPreview?: string;
  phase: LiveRecitationPhase;
  micLevel: number;
  recordingSec: number;
  auditResult: AyahRecitationAuditResult | null;
  selectedWordTip: LiveRecitationWordState | null;
  onSelectWordTip: (word: LiveRecitationWordState | null) => void;
  onDismissWordTip: () => void;
  errorMsg: string | null;
  needsStandaloneTab: boolean;
  peeking: boolean;
  autoPlayReciterOnError: boolean;
  onToggleAutoPlayReciter: (val: boolean) => void;
  requireAllGreenToAdvance: boolean;
  onToggleRequireAllGreen: (val: boolean) => void;
  canGoNext: boolean;
  isNextLocked: boolean;
  isReciterPlaying: boolean;
  onStartGuidedTwoStage?: () => void;
  onStartListening: () => void;
  onStopAndAudit: () => void;
  onResetAyah: () => void;
  onTogglePeek: () => void;
  onPlayReciter: () => void;
  onPrevAyah: () => void;
  onNextAyah: (force?: boolean) => void;
  onJumpToAyahIndex: (idx: number) => void;
  onDisableLiveMode: () => void;
}

export const MushafLiveRecitationBar: React.FC<MushafLiveRecitationBarProps> = ({
  theme,
  fontFamily,
  pageVerses,
  activeVerse,
  activeIndex,
  totalVersesOnPage,
  masteredVerseKeys,
  wordStates,
  liveHeardPreview = '',
  phase,
  micLevel,
  recordingSec,
  auditResult,
  selectedWordTip,
  onSelectWordTip,
  onDismissWordTip,
  errorMsg,
  needsStandaloneTab,
  peeking,
  autoPlayReciterOnError,
  onToggleAutoPlayReciter,
  requireAllGreenToAdvance,
  onToggleRequireAllGreen,
  canGoNext,
  isNextLocked,
  isReciterPlaying,
  onStartGuidedTwoStage,
  onStartListening,
  onStopAndAudit,
  onResetAyah,
  onTogglePeek,
  onPlayReciter,
  onPrevAyah,
  onNextAyah,
  onJumpToAyahIndex,
  onDisableLiveMode,
}) => {
  const { locale, dir } = useMushafI18n();
  const isRtl = dir === 'rtl';
  const c = useMemo(() => getHifzKhatmahCopy(locale), [locale]);
  const formatNum = (n: number) => (locale === 'ar' ? toArabicIndicDigits(n) : String(n));
  const activeSurah = useMemo(
    () => (activeVerse ? SURAHS.find((s) => s.id === activeVerse.surahId) || null : null),
    [activeVerse],
  );

  // Optional Verse Meaning & Tafsir in all 9 languages
  const [showMeaning, setShowMeaning] = useState<boolean>(() => locale !== 'ar');
  const [meaningText, setMeaningText] = useState<string>('');
  const [tafsirText, setTafsirText] = useState<string>('');
  const [meaningLoading, setMeaningLoading] = useState<boolean>(false);

  const activeVerseKey = activeVerse?.verseKey || '';

  useEffect(() => {
    if (!showMeaning || !activeVerseKey) return;
    let cancelled = false;
    setMeaningLoading(true);
    setMeaningText('');
    setTafsirText('');

    Promise.all([
      locale !== 'ar' ? fetchVerseTranslation(activeVerseKey, locale).catch(() => '') : Promise.resolve(''),
      fetchLocalizedAyahTafsir(activeVerseKey, 'ar.muyassar', locale).catch(() => ''),
    ])
      .then(([tr, tf]) => {
        if (cancelled) return;
        setMeaningText(tr || '');
        setTafsirText(tf || '');
        setMeaningLoading(false);
      })
      .catch(() => {
        if (!cancelled) setMeaningLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [showMeaning, activeVerseKey, locale]);

  const isIdlePreview = phase === 'idle';
  const isPrompting = phase === 'prompting';
  const isListening = phase === 'listening';
  const isAuditing = phase === 'auditing';
  const isActiveMastered = activeVerse ? masteredVerseKeys.has(activeVerse.verseKey) : false;

  const getWordStyle = (color: LiveRecitationWordState['color']): React.CSSProperties => {
    // In idle Preview or Reciter Prompting state, show the full ayah clearly before hiding it for Stage 1!
    if (isIdlePreview || isPrompting) {
      return {
        color: theme.uiText,
        padding: '2px 5px',
      };
    }
    if (peeking && color === 'hidden') {
      return {
        color: theme.uiText,
        opacity: 0.78,
        backgroundColor: theme.isDark ? 'rgba(212,175,55,0.12)' : 'rgba(212,175,55,0.14)',
        borderRadius: '8px',
        padding: '2px 7px',
      };
    }
    if (color === 'hidden') {
      return {
        color: 'transparent',
        borderBottom: theme.isDark
          ? '2px dashed rgba(212, 175, 55, 0.42)'
          : '2px dashed rgba(15, 76, 58, 0.34)',
        borderRadius: '4px',
        padding: '2px 6px',
        userSelect: 'none',
      };
    }
    if (color === 'green') {
      return {
        color: theme.isDark ? '#4ade80' : '#15803d',
        backgroundColor: theme.isDark ? 'rgba(34, 197, 94, 0.16)' : 'rgba(22, 163, 74, 0.12)',
        borderRadius: '8px',
        padding: '2px 7px',
      };
    }
    if (color === 'yellow') {
      return {
        color: theme.isDark ? '#fbbf24' : '#b45309',
        backgroundColor: theme.isDark ? 'rgba(245, 158, 11, 0.18)' : 'rgba(245, 158, 11, 0.16)',
        borderBottom: theme.isDark ? '2px dotted #fbbf24' : '2px dotted #d97706',
        borderRadius: '8px',
        padding: '2px 7px',
      };
    }
    return {
      color: theme.isDark ? '#f87171' : '#dc2626',
      backgroundColor: theme.isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(220, 38, 38, 0.13)',
      borderBottom: theme.isDark ? '2px solid #f87171' : '2px solid #dc2626',
      borderRadius: '8px',
      padding: '2px 7px',
    };
  };

  const wordTipIssue = selectedWordTip
    ? locale === 'ar'
      ? selectedWordTip.issueAr || selectedWordTip.issueEn
      : selectedWordTip.issueEn || selectedWordTip.issueAr
    : null;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="w-full space-y-3"
      style={{ color: theme.uiText }}
    >
      {/* 1. Compact Header Strip: Surah Name + Ayah Counter + Mastered Progress + Exit */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border"
        style={{
          borderColor: theme.goldAccent,
          backgroundColor: theme.isDark ? 'rgba(212,175,55,0.08)' : 'rgba(212,175,55,0.09)',
        }}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold"
            style={{ color: theme.accent }}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>{c.tabLiveRecite}</span>
          </span>
          {activeVerse && (
            <span
              className="text-xs font-bold px-2.5 py-0.5 rounded-lg border"
              style={{ borderColor: theme.surfaceBorder, backgroundColor: theme.surfaceBg }}
            >
              {activeSurah ? (locale === 'ar' ? `سورة ${activeSurah.nameArabic}` : activeSurah.nameSimple) : ''} · {c.ayahCounter} {formatNum(activeVerse.verseNumber)} ({formatNum(activeIndex + 1)}/{formatNum(totalVersesOnPage)})
            </span>
          )}
          <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {formatNum(masteredVerseKeys.size)}/{formatNum(totalVersesOnPage)} {c.masteredBadge}
          </span>
        </div>

        <button
          type="button"
          onClick={onDisableLiveMode}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border hover:bg-black/5 transition"
          style={{ borderColor: theme.surfaceBorder }}
          title={c.liveExitBtn}
        >
          <X className="w-3.5 h-3.5" />
          <span>{c.close}</span>
        </button>
      </div>

      {/* 2. HERO AYAH CANVAS — SHOWS FULL VERSE IN PREVIEW FIRST, THEN HIDES CLEANLY WHEN RECITING */}
      <div
        className="rounded-2xl border-2 p-4 sm:p-6 shadow-sm transition-colors"
        style={{
          borderColor: isListening
            ? '#dc2626'
            : auditResult?.allGreen || isActiveMastered
              ? '#16a34a'
              : theme.goldAccent,
          backgroundColor: theme.pageBg,
          minHeight: '148px',
        }}
      >
        {/* Phase Step Indicator at Top of Canvas */}
        <div className="flex items-center justify-center mb-3">
          {isIdlePreview && (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border"
              style={{
                borderColor: theme.goldAccent,
                backgroundColor: theme.isDark ? 'rgba(212,175,55,0.12)' : 'rgba(212,175,55,0.14)',
                color: theme.accent,
              }}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>
                {locale === 'ar'
                  ? 'التسميع التلقائي بمرحلتين: استماع للشيخ ← إخفاء وكتابة حية ← تحليل وتصحيح تلقائي'
                  : 'Automatic 2-stage recitation: Reciter prompt → Hide & live write → Auto-audit'}
              </span>
            </span>
          )}
          {isPrompting && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-600/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40">
              <Volume2 className="w-3.5 h-3.5 animate-pulse" />
              <span>
                {locale === 'ar'
                  ? 'الشيخ يقرأ الآن — وبمجرد الانتهاء ستختفي الآية ويبدأ التسميع تلقائياً'
                  : 'Reciter reading now — verse will hide & live recitation starts automatically'}
              </span>
            </span>
          )}
          {isListening && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-red-600/12 text-red-700 dark:text-red-300 border border-red-500/40">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span>
                {locale === 'ar'
                  ? 'المرحلة ١: اقرأ الآن — تُكتب الكلمات حياً وتُعلَّم الأخطاء بالأحمر فوراً'
                  : 'Stage 1: Recite now — words write live with instant red error flags'}
              </span>
            </span>
          )}
        </div>

        {/* Ayah Word Canvas (Visible in Preview/Prompting, Hidden-to-Live while Listening, Colored in Review) */}
        <div
          dir="rtl"
          className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-3.5 leading-[2.3] text-center quran-text-render"
          style={{
            fontFamily,
            fontSize: 'clamp(24px, 3.6vw, 36px)',
          }}
        >
          {wordStates.map((ws) => {
            const isInteractive = !isIdlePreview && !isPrompting && (ws.color === 'yellow' || ws.color === 'red');
            const showLiveWrongHeard =
              !isIdlePreview &&
              !isPrompting &&
              ws.color === 'red' &&
              Boolean(ws.heardWord);
            return (
              <button
                key={`live-slot-${activeVerseKey}-${ws.index}`}
                type="button"
                disabled={!isInteractive}
                onClick={() => isInteractive && onSelectWordTip(ws)}
                className={`inline-flex flex-col items-center transition-all ${
                  isInteractive ? 'cursor-pointer hover:scale-[1.04]' : 'cursor-default'
                }`}
                style={getWordStyle(ws.color)}
                title={isInteractive ? c.tapWordHint : undefined}
              >
                <span>{ws.expectedWord}</span>
                {showLiveWrongHeard && (
                  <span
                    className="text-[11px] leading-tight font-sans font-bold mt-0.5 px-1.5 py-0.5 rounded bg-red-600/15 text-red-700 dark:text-red-300"
                    style={{ fontFamily: 'system-ui, sans-serif' }}
                  >
                    {locale === 'ar' ? `قُلْت: ${ws.heardWord}` : `Heard: ${ws.heardWord}`}
                  </span>
                )}
              </button>
            );
          })}
          {activeVerse && (
            <span
              className="inline-flex items-center justify-center text-base sm:text-lg font-bold px-2 py-0.5 rounded-full border mx-1"
              style={{
                borderColor: theme.goldAccent,
                color: theme.accent,
                fontFamily: 'inherit',
              }}
            >
              ﴿{toArabicIndicDigits(activeVerse.verseNumber)}﴾
            </span>
          )}
        </div>

        {/* Live Listening Waveform + Real-Time Spoken Transcript Preview */}
        {isListening && (
          <div className="mt-4 pt-3 border-t space-y-2" style={{ borderColor: theme.surfaceBorder }}>
            <div className="flex items-center justify-between text-xs font-bold text-red-600 dark:text-red-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                {c.listening} ({formatNum(recordingSec)}s)
              </span>
              <span className="text-[11px] font-medium opacity-80">{c.autoStopHint}</span>
            </div>
            <div className="h-1.5 w-full rounded-full overflow-hidden bg-black/10 dark:bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-75 bg-red-500"
                style={{ width: `${Math.max(8, Math.min(100, micLevel))}%` }}
              />
            </div>
            <div
              className="px-3 py-2 rounded-xl text-xs flex flex-wrap items-center gap-1.5"
              style={{
                backgroundColor: theme.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
              }}
            >
              <span className="font-bold opacity-70">
                {locale === 'ar' ? 'التفريغ الصوتي الحي:' : 'Live heard:'}
              </span>
              <span dir="rtl" className="font-semibold quran-text-render">
                {liveHeardPreview ||
                  (locale === 'ar' ? 'بانتظار صوتك الآن...' : 'Listening for your voice...')}
              </span>
            </div>
          </div>
        )}

        {/* Analyzing Spinner */}
        {isAuditing && (
          <div className="mt-4 pt-3 border-t flex items-center justify-center gap-2 text-xs font-bold" style={{ borderColor: theme.surfaceBorder, color: theme.accent }}>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{c.analyzing}</span>
          </div>
        )}

        {/* Audit Result Summary + Acoustic vs Offline Honesty Badge + What Was Heard + Mastered Next CTA */}
        {phase === 'reviewed' && auditResult && (
          <div
            className="mt-4 pt-3 border-t space-y-2.5 text-xs"
            style={{ borderColor: theme.surfaceBorder }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="font-bold flex items-center gap-1.5"
                style={{ color: auditResult.allGreen ? '#15803d' : '#b45309' }}
              >
                {auditResult.allGreen ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                )}
                <span>
                  {locale === 'ar'
                    ? auditResult.summaryAr
                    : auditResult.summaryEn || (auditResult.allGreen ? c.allGreenSuccess : c.needsReviewHint)}
                </span>
              </div>

              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold border shrink-0"
                style={{
                  borderColor: auditResult.source === 'audio_ai' ? '#16a34a55' : '#d9770655',
                  color: auditResult.source === 'audio_ai' ? '#15803d' : '#b45309',
                  backgroundColor:
                    auditResult.source === 'audio_ai'
                      ? 'rgba(22,163,74,0.08)'
                      : 'rgba(217,119,6,0.08)',
                }}
              >
                {auditResult.source === 'audio_ai' ? (
                  <ShieldCheck className="w-3 h-3" />
                ) : (
                  <WifiOff className="w-3 h-3" />
                )}
                <span>
                  {auditResult.source === 'audio_ai'
                    ? c.acousticVerifiedBadge
                    : c.offlineFallbackBadge}
                </span>
              </span>
            </div>

            {auditResult.heardTranscript && (
              <div
                className="px-3 py-1.5 rounded-lg text-[11px] flex flex-wrap items-center gap-1.5"
                style={{
                  backgroundColor: theme.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                }}
              >
                <span className="font-bold opacity-75">{c.heardLabel}</span>
                <span dir="rtl" className="font-semibold quran-text-render">
                  «{auditResult.heardTranscript}»
                </span>
              </div>
            )}

            {auditResult.allGreen && canGoNext && (
              <button
                type="button"
                onClick={() => onNextAyah(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {locale === 'ar' ? 'أحسنت! الانتقال إلى الآية التالية' : c.nextAyah}
                </span>
                {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            )}

            {!auditResult.allGreen && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-red-700 dark:text-red-300">
                  {locale === 'ar'
                    ? 'تفصيل الأخطاء والملاحظات في تلاوتك (المرحلة ٢):'
                    : 'Stage 2 Mistake Breakdown:'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {auditResult.words
                    .filter((w) => w.color === 'red' || w.color === 'yellow')
                    .map((w) => (
                      <button
                        key={`err-chip-${w.index}`}
                        type="button"
                        onClick={() => onSelectWordTip(w)}
                        className="px-2.5 py-1 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition hover:opacity-85"
                        style={{
                          borderColor: w.color === 'red' ? '#dc262666' : '#d9770666',
                          backgroundColor:
                            w.color === 'red'
                              ? 'rgba(220,38,38,0.09)'
                              : 'rgba(217,119,6,0.09)',
                          color: w.color === 'red' ? '#dc2626' : '#b45309',
                        }}
                      >
                        <span dir="rtl" className="quran-text-render text-sm">
                          {w.expectedWord}
                        </span>
                        <span className="opacity-80">
                          {w.heardWord
                            ? locale === 'ar'
                              ? `(قُلْت: ${w.heardWord})`
                              : `(heard: ${w.heardWord})`
                            : locale === 'ar'
                              ? '(لم تُقرأ / ناقصة)'
                              : '(missed)'}
                        </span>
                      </button>
                    ))}
                </div>
                <p className="text-[11px] opacity-70">{c.tapWordHint}</p>
              </div>
            )}
          </div>
        )}

        {/* Tapped Yellow/Red Word Detail Tip */}
        {selectedWordTip && (
          <div
            className="mt-3 p-3 rounded-xl border flex items-start justify-between gap-2 text-xs"
            style={{
              borderColor: selectedWordTip.color === 'red' ? '#dc2626' : '#d97706',
              backgroundColor:
                selectedWordTip.color === 'red'
                  ? 'rgba(220,38,38,0.08)'
                  : 'rgba(217,119,6,0.09)',
            }}
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-bold">
                <span
                  dir="rtl"
                  className="text-base quran-text-render"
                  style={{ fontFamily }}
                >
                  {selectedWordTip.expectedWord}
                </span>
                {selectedWordTip.heardWord && (
                  <span className="text-[11px] opacity-80">
                    ({c.heardLabel} «{selectedWordTip.heardWord}»)
                  </span>
                )}
              </div>
              {wordTipIssue && <p className="leading-relaxed font-semibold">{wordTipIssue}</p>}
              {selectedWordTip.tajweedRules.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {selectedWordTip.tajweedRules.map((rid) => {
                    const rule = TAJWEED_RULES[rid];
                    if (!rule) return null;
                    return (
                      <span
                        key={rid}
                        className="px-2 py-0.5 rounded text-[10px] font-bold border"
                        style={{ borderColor: theme.surfaceBorder }}
                      >
                        {locale === 'ar' ? rule.nameAr : rule.nameEn}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={onDismissWordTip}
              className="p-1 rounded-lg hover:bg-black/10 shrink-0"
              aria-label={c.close}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Error Notice */}
      {errorMsg && (
        <div className="p-3 rounded-xl border border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300 text-xs flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold">{errorMsg}</span>
          {needsStandaloneTab && (
            <a
              href={typeof window !== 'undefined' ? window.location.href : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 text-white font-bold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{locale === 'ar' ? 'فتح في نافذة مستقلة' : 'Open in new tab'}</span>
            </a>
          )}
        </div>
      )}

      {/* 3. CONTROLS DECK — CLEANLY UNDERNEATH THE VERSE */}
      <div
        className="rounded-2xl border p-3 sm:p-3.5 space-y-3"
        style={{
          borderColor: theme.surfaceBorder,
          backgroundColor: theme.surfaceBg,
        }}
      >
        {/* Primary Action Row */}
        <div className="flex flex-wrap items-center gap-2">
          {isPrompting ? (
            <button
              type="button"
              onClick={onStartListening}
              className="flex-1 min-w-[180px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white shadow-sm transition hover:opacity-95"
              style={{ backgroundColor: theme.accent }}
            >
              <Mic className="w-4 h-4" />
              <span>
                {locale === 'ar' ? 'تخطي الاستماع وابدأ التسميع فوراً' : 'Skip & Start Reciting Now'}
              </span>
            </button>
          ) : !isListening ? (
            <>
              {onStartGuidedTwoStage && (
                <button
                  type="button"
                  disabled={isAuditing}
                  onClick={onStartGuidedTwoStage}
                  className="flex-1 min-w-[180px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
                  style={{ backgroundColor: theme.accent }}
                >
                  {isAuditing ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  <span>
                    {isAuditing
                      ? c.analyzing
                      : locale === 'ar'
                        ? 'تسميع تلقائي (استمع ثم سمّع)'
                        : 'Guided 2-Stage (Listen → Recite)'}
                  </span>
                </button>
              )}
              <button
                type="button"
                disabled={isAuditing}
                onClick={onStartListening}
                className={`${onStartGuidedTwoStage ? '' : 'flex-1 min-w-[160px]'} flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-bold border transition hover:bg-black/5 disabled:opacity-60`}
                style={{
                  borderColor: theme.goldAccent,
                  color: theme.accent,
                  backgroundColor: theme.pageBg,
                }}
              >
                <Mic className="w-4 h-4" />
                <span>{locale === 'ar' ? 'سمّع فوراً' : c.reciteNow}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onStopAndAudit}
              className="flex-1 min-w-[160px] flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-red-600 shadow-sm hover:bg-red-700 transition"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>{c.stopAndAudit}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onPlayReciter}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold border transition hover:bg-black/5"
            style={{
              borderColor: isReciterPlaying ? theme.accent : theme.surfaceBorder,
              color: isReciterPlaying ? theme.accent : theme.uiText,
            }}
          >
            <Volume2 className="w-4 h-4 shrink-0" />
            <span>{isReciterPlaying ? c.stopAudio : c.listenReciter}</span>
          </button>

          <button
            type="button"
            onClick={onResetAyah}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold border transition hover:bg-black/5"
            style={{ borderColor: theme.surfaceBorder }}
            title={c.repeatAyah}
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">{c.repeatAyah}</span>
          </button>

          <button
            type="button"
            onClick={onTogglePeek}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold border transition hover:bg-black/5"
            style={{
              borderColor: peeking ? theme.goldAccent : theme.surfaceBorder,
              color: peeking ? theme.accent : theme.uiText,
            }}
          >
            {peeking ? <EyeOff className="w-4 h-4 shrink-0" /> : <Eye className="w-4 h-4 shrink-0" />}
            <span>{peeking ? c.hideVerse : c.peekVerse}</span>
          </button>
        </div>

        {/* Navigation + Tafsir Toggle Row */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t"
          style={{ borderColor: theme.surfaceBorder }}
        >
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={activeIndex <= 0}
              onClick={onPrevAyah}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border disabled:opacity-40 transition hover:bg-black/5"
              style={{ borderColor: theme.surfaceBorder }}
            >
              {isRtl ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
              <span>{c.prevAyah}</span>
            </button>

            <button
              type="button"
              disabled={!canGoNext || isNextLocked}
              onClick={() => onNextAyah(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border disabled:opacity-45 transition hover:bg-black/5"
              style={{ borderColor: theme.surfaceBorder }}
              title={isNextLocked ? c.reciteFirstToUnlock : undefined}
            >
              {isNextLocked && <Lock className="w-3 h-3" />}
              <span>{c.nextAyah}</span>
              {isRtl ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>

            {canGoNext && isNextLocked && (
              <button
                type="button"
                onClick={() => onNextAyah(true)}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold opacity-75 hover:opacity-100 transition"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>{c.skipAyah}</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowMeaning((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition"
            style={{
              borderColor: showMeaning ? theme.accent : theme.surfaceBorder,
              backgroundColor: showMeaning ? `${theme.accent}14` : 'transparent',
              color: showMeaning ? theme.accent : theme.uiText,
            }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{showMeaning ? c.hideMeaning : c.showMeaning}</span>
          </button>
        </div>

        {/* Smart Toggles */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px]">
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={requireAllGreenToAdvance}
              onChange={(e) => onToggleRequireAllGreen(e.target.checked)}
              className="accent-emerald-700"
            />
            <span>{c.requireAllGreen}</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoPlayReciterOnError}
              onChange={(e) => onToggleAutoPlayReciter(e.target.checked)}
              className="accent-emerald-700"
            />
            <span>{locale === 'ar' ? 'استماع للمقرئ تلقائياً عند وجود خطأ' : c.listenReciter}</span>
          </label>
        </div>

        {/* 4. Optional Localized Verse Meaning & Tafsir Card (All 9 Languages!) */}
        {showMeaning && (
          <div
            className="p-3 rounded-xl border space-y-1.5 text-xs"
            style={{
              borderColor: theme.goldAccent,
              backgroundColor: theme.isDark ? 'rgba(212,175,55,0.07)' : 'rgba(212,175,55,0.08)',
            }}
          >
            <div className="flex items-center gap-1.5 font-bold" style={{ color: theme.accent }}>
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{c.meaningCardTitle}</span>
            </div>
            {meaningLoading ? (
              <div className="flex items-center gap-1.5 opacity-75">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{c.meaningLoading}</span>
              </div>
            ) : meaningText || tafsirText ? (
              <div className="space-y-1.5 leading-relaxed">
                {meaningText && <p className="font-semibold">{meaningText}</p>}
                {tafsirText && (
                  <p className="opacity-85 whitespace-pre-line">{tafsirText}</p>
                )}
              </div>
            ) : (
              <p className="opacity-70">{c.meaningUnavailable}</p>
            )}
          </div>
        )}

        {/* 5. 3-Color Legend AT THE BOTTOM */}
        <div
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-2 border-t text-[11px] font-semibold"
          style={{ borderColor: theme.surfaceBorder }}
        >
          <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
            {c.legendGreen}
          </span>
          <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            {c.legendYellow}
          </span>
          <span className="inline-flex items-center gap-1.5 text-red-700 dark:text-red-400">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
            {c.legendRed}
          </span>
        </div>
      </div>

      {/* 6. Compact Page Ayahs Strip (Jump to any Ayah on this Page) */}
      {pageVerses.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
          {pageVerses.map((v, idx) => {
            const active = idx === activeIndex;
            const done = masteredVerseKeys.has(v.verseKey);
            return (
              <button
                key={v.verseKey}
                type="button"
                onClick={() => onJumpToAyahIndex(idx)}
                className="min-w-[34px] px-2 py-1 rounded-lg text-[11px] font-bold border transition"
                style={{
                  borderColor: active
                    ? theme.accent
                    : done
                      ? '#16a34a'
                      : theme.surfaceBorder,
                  backgroundColor: active
                    ? theme.accent
                    : done
                      ? 'rgba(22,163,74,0.12)'
                      : 'transparent',
                  color: active ? '#fff' : done ? '#15803d' : theme.uiText,
                }}
              >
                {done ? '✓ ' : ''}
                {formatNum(v.verseNumber)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
