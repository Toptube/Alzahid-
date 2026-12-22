import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Compass,
  FileText,
  Film,
  GitCompare,
  GraduationCap,
  Play,
  Settings,
  Share2,
  X,
} from 'lucide-react';
import { useMushafI18n } from '../data/mushafI18n';
import {
  getJuzForPage,
  getRubInfoForPage,
  getSurahForPage,
  SURAHS,
} from '../data/quranFallback';
import { getMutashabihatForVerse } from '../data/mutashabihat';
import { getSajdahForVerse } from '../data/tajweedAndSajdah';
import { QURAN_FONTS } from '../data/themes';
import { isQuranPauseOnlyToken, resolveMushafReciterAudio } from '../services/mushafReciterCatalog';
import {
  MushafPageData,
  MushafSettings,
  MushafTheme,
  QuranVerse,
  QuranWord,
} from '../types/mushaf';
import {
  AyahRosette,
  MushafPageFrame,
  MutashabihMarkGlyph,
  SajdahMarkGlyph,
  SurahBanner,
  TajweedLegendBar,
} from './MushafOrnament';
import { VerseByVerseView } from './VerseByVerseView';
import { MushafLiveRecitationBar } from './MushafLiveRecitationBar';
import {
  alignLiveTranscriptToAyah,
  auditAyahRecitationAudio,
  extractAyahRecitationWords,
  type AyahRecitationAuditResult,
  type LiveRecitationWordState,
} from '../../lib/liveRecitationService';
import {
  acquireSharedMicStream,
  muteSharedMicStream,
  releaseSharedMicStream,
} from '../../lib/persistentMic';
import { stopOfflineSpeech } from '../../lib/offlineSpeechService';
import { markAyahReviewed } from '../../components/quran/QuranMemorizationTrainer';
import {
  loadWorshipPrefs,
  playCompletionChime,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';

interface MushafPage2DProps {
  pageData: MushafPageData;
  theme: MushafTheme;
  settings: MushafSettings;
  activeVerseKey: string | null;
  playingVerseKey: string | null;
  activeWordPosition?: number | null;
  popoverVerseKey: string | null;
  bookmarkedKeys: Set<string>;
  riwayahTexts?: Record<string, string>;
  bookSpineSide?: 'right' | 'left' | 'none';
  showControlsInFrame?: boolean;
  hideFooterControls?: boolean;
  compact?: boolean;
  onSelectVerse: (verse: QuranVerse) => void;
  onDismissPopover: () => void;
  onOpenTafsir: (verse: QuranVerse) => void;
  onPlayVerse: (verse: QuranVerse) => void;
  onToggleBookmark: (verse: QuranVerse) => void;
  onInspectWord?: (word: QuranWord, verse: QuranVerse) => void;
  onOpenMutashabihat?: (verse: QuranVerse) => void;
  onOpenStudio?: (verse: QuranVerse) => void;
  onOpenTajweedRules?: (tab?: 'tajweed' | 'waqf' | 'sajdah') => void;
  onCycleAutoScroll?: () => void;
  onResetRiwayah?: () => void;
  onOpenSearch?: () => void;
  onOpenJuz?: () => void;
  onOpenMenu?: () => void;
  onOpenHifz?: () => void;
  onDisableHifz?: () => void;
  onPrevPage?: () => void;
  onNextPage?: () => void;
  onToggleFocus?: () => void;
  isFullScreen?: boolean;
  onToggleFullScreen?: () => void;
  activeUnifiedMode?: 'page' | 'verse-by-verse' | 'tajweed' | 'tahajjud';
  onSelectUnifiedMode?: (mode: 'page' | 'verse-by-verse' | 'tajweed' | 'tahajjud' | 'fullscreen') => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  isAudioPlaying?: boolean;
  onQuickToggleAudio?: () => void;
  onPrevAyah?: () => void;
  onNextAyah?: () => void;
  onSwitchToPageView?: () => void;
  disableAutoTurn?: boolean;
  pendingTafsirSpeechId?: string | null;
  onRequestTafsirSpeech?: (req: {
    id: string;
    text: string;
    lang: string;
    voiceStyle?: 'scholar';
  }) => void;
}

interface TajweedSegment {
  text: string;
  rule?: string;
}

const LEADING_ARABIC_MARKS_RE =
  /^([\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]+)/;
const TRAILING_ARABIC_GRAPHEME_RE =
  /([^\s\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED][\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]*)$/;

/**
 * Normalizes legacy Quran.com / KFGQPC codepoints that render as broken dotted
 * circles (◌) on Chrome/Android HarfBuzz without ever removing any Quranic letter:
 * - U+0672 (ٲ, legacy Tajweed dagger-alif hack) -> U+0670 (ٰ, standard superscript alef)
 * - U+066E (ٮ, dotless beh in التورٮٰة) -> U+0649 (ى, standard alef maksura)
 * - U+06DF / U+06E0 (۟ / ۠) on fonts where they draw a dotted-circle placeholder -> U+0652 (ْ)
 * - Strips any literal U+25CC dotted circle if returned by an upstream source
 */
function sanitizeQuranText(text: string, fontId?: string): string {
  if (!text) return '';
  let out = text
    .replace(/\u25CC/g, '')
    .replace(/\u0672/g, '\u0670')
    .replace(/\u066E/g, '\u0649')
    .replace(/\u06A9/g, '\u0643')
    .replace(/\u06CC/g, '\u064A')
    .replace(/\u06C1/g, '\u0647');

  // Amiri Quran and Scheherazade New natively anchor U+06DF/U+06E0;
  // KFGQPC v18 woff2 and general Arabic fonts render a dotted-circle placeholder on U+06DF/U+06E0.
  const supportsRoundedZero =
    fontId === 'amiri-quran' || fontId === 'scheherazade-new';
  if (!supportsRoundedZero) {
    out = out.replace(/[\u06DF\u06E0]/g, '\u0652');
  }
  return out;
}

function stripEndDigits(text: string): string {
  return text.replace(/[\s\u06DD\u0660-\u0669\u06F0-\u06F90-9۝]+$/g, '').trim();
}

/**
 * Parses Quran.com Tajweed markup while guaranteeing NO <span> ever starts with
 * an orphaned combining Arabic diacritic/mark (which triggers HarfBuzz dotted circles ◌).
 * Every combining mark stays attached to its base letter inside the same span.
 */
function parseTajweedMarkup(raw: string, fontId?: string): TajweedSegment[] {
  const rawSegments: TajweedSegment[] = [];
  const regex =
    /<tajweed\s+class=([^>\s]+)>([^<]*)<\/tajweed>|<span\s+class=([^>\s]+)>([^<]*)<\/span>/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      const plain = sanitizeQuranText(
        raw.slice(lastIndex, match.index).replace(/<[^>]+>/g, ''),
        fontId,
      );
      if (plain) rawSegments.push({ text: plain });
    }
    const rule = (match[1] || match[3] || '').replace(/["']/g, '');
    const text = sanitizeQuranText(match[2] || match[4] || '', fontId);
    if (text && rule.toLowerCase() !== 'end') {
      rawSegments.push({ text, rule });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < raw.length) {
    const rest = sanitizeQuranText(
      raw.slice(lastIndex).replace(/<[^>]+>/g, ''),
      fontId,
    );
    const cleaned = stripEndDigits(rest);
    if (cleaned) rawSegments.push({ text: cleaned });
  }

  // Re-anchor any segment beginning with combining marks so HarfBuzz never inserts ◌
  const segments: TajweedSegment[] = [];
  for (const seg of rawSegments) {
    if (!seg.text) continue;
    const leadMatch = seg.text.match(LEADING_ARABIC_MARKS_RE);
    if (leadMatch && segments.length > 0) {
      const marks = leadMatch[1];
      const rest = seg.text.slice(marks.length);
      const prev = segments[segments.length - 1];

      if (!rest) {
        // Entire segment is combining marks (e.g. dagger alif َٰ on ذَٰلِكَ or ٰ on ٱلصَّلَوٰةَ)
        if (seg.rule) {
          const prevGrapheme = prev.text.match(TRAILING_ARABIC_GRAPHEME_RE);
          if (prevGrapheme) {
            const baseCluster = prevGrapheme[1];
            prev.text = prev.text.slice(0, prev.text.length - baseCluster.length);
            if (!prev.text) segments.pop();
            segments.push({ text: baseCluster + marks, rule: seg.rule });
          } else {
            prev.text += marks;
          }
        } else {
          // Plain combining marks after a colored letter stay attached to that letter
          prev.text += marks;
        }
        continue;
      }

      // Segment starts with combining marks followed by base letters (e.g. بِم + َآ or نّ + َاسِ):
      // Attach leading marks back to the preceding base letter, keep base letters in current span.
      prev.text += marks;
      segments.push({ text: rest, rule: seg.rule });
      continue;
    }

    segments.push({ ...seg });
  }

  // Merge adjacent segments with identical rules & strip trailing verse digits
  const merged: TajweedSegment[] = [];
  for (const seg of segments) {
    if (!seg.text) continue;
    const prev = merged[merged.length - 1];
    if (prev && prev.rule === seg.rule) {
      prev.text += seg.text;
    } else {
      merged.push({ ...seg });
    }
  }

  if (merged.length > 0) {
    const lastIdx = merged.length - 1;
    merged[lastIdx] = {
      ...merged[lastIdx],
      text: stripEndDigits(merged[lastIdx].text),
    };
    if (!merged[lastIdx].text) merged.pop();
  }

  return merged;
}

function getTajweedRuleColor(rule: string, isDark: boolean): string | undefined {
  const r = rule.toLowerCase();
  if (r.includes('ghunnah') || r.includes('ikhfa') || r.includes('ikhafa')) {
    return isDark ? '#4ADE80' : '#15803D';
  }
  if (r.includes('qalqal') || r.includes('qalaq')) {
    return isDark ? '#38BDF8' : '#0369A1';
  }
  if (r.includes('madda_necessary') || r.includes('madda_obligatory')) {
    return isDark ? '#F87171' : '#B91C1C';
  }
  if (r.includes('madda')) {
    return isDark ? '#FB923C' : '#C2410C';
  }
  if (r.includes('idgham')) {
    return isDark ? '#C084FC' : '#7E22CE';
  }
  if (
    r.includes('lam_shams') ||
    r.includes('laam_shams') ||
    r.includes('ham_wasl') ||
    r.includes('silent') ||
    r === 'slnt'
  ) {
    return isDark ? '#94A3B8' : '#64748B';
  }
  if (r.includes('iqlab')) {
    return isDark ? '#FBBF24' : '#B45309';
  }
  return undefined;
}

const ARABIC_COMBINING_CLASS =
  '\\u0610-\\u061A\\u064B-\\u065F\\u0670\\u06D6-\\u06DC\\u06DF-\\u06E4\\u06E7\\u06E8\\u06EA-\\u06ED';
const GRAPHEME_CLUSTER_RE = new RegExp(
  `([^${ARABIC_COMBINING_CLASS}][${ARABIC_COMBINING_CLASS}]*)`,
  'g',
);
const VOWEL_MARKS_RE = /[\u064E\u064F\u0650\u064B\u064C\u064D\u0651]/;
const TANWEEN_RE = /[\u064B\u064C\u064D]/;
const SUKUN_RE = /[\u0652\u06E1]/;
const IKHFA_LETTERS = 'صذثكجشقسدطزفتضظ';
const IDGHAM_GHUNNAH_LETTERS = 'ينمو';
const QALQALAH_LETTERS = 'قطبجد';

/**
 * Applies authentic Tajweed coloring on plain Unicode Quranic text (used for
 * non-Hafs Riwayat such as Warsh, Qaloon, Shubah, and Doori where the API
 * returns untagged Unicode text). Operates strictly on complete grapheme clusters
 * so diacritics are never orphaned and no Quranic character is ever altered.
 */
function colorizePlainQuranTajweed(raw: string, fontId?: string): TajweedSegment[] {
  const clean = sanitizeQuranText(stripEndDigits(raw), fontId);
  if (!clean) return [];

  const clusters = clean.match(GRAPHEME_CLUSTER_RE) || [clean];
  const segments: TajweedSegment[] = [];

  const findNextLetter = (startIdx: number): { base: string; crossedSpace: boolean } | null => {
    let crossedSpace = false;
    for (let j = startIdx + 1; j < clusters.length; j++) {
      const ch = clusters[j][0];
      if (/\s/.test(ch)) {
        crossedSpace = true;
        continue;
      }
      if (ch === '\u0640' || ch === '\u200C') continue;
      // Skip waqf signs between words
      if (/[\u06D6-\u06ED]/.test(ch)) continue;
      return { base: ch, crossedSpace };
    }
    return null;
  };

  for (let i = 0; i < clusters.length; i++) {
    const cluster = clusters[i];
    const base = cluster[0];
    let rule: string | undefined;

    if (cluster.includes('\u0653') || base === '\u0622') {
      rule = 'madda_obligatory';
    } else if (cluster.includes('\u0670')) {
      rule = 'madda_normal';
    } else if (cluster.includes('\u06E2') || cluster.includes('\u06ED')) {
      rule = 'iqlab';
    } else if ((base === 'ن' || base === 'م') && cluster.includes('\u0651')) {
      rule = 'ghunnah';
    } else if (QALQALAH_LETTERS.includes(base) && SUKUN_RE.test(cluster)) {
      rule = 'qalaqah';
    } else if (base === '\u0671') {
      rule = 'ham_wasl';
    } else {
      const isNoonSakin =
        base === 'ن' && (SUKUN_RE.test(cluster) || !VOWEL_MARKS_RE.test(cluster));
      const hasTanween = TANWEEN_RE.test(cluster);
      const isMeemSakin =
        base === 'م' && (SUKUN_RE.test(cluster) || !VOWEL_MARKS_RE.test(cluster));

      if (isNoonSakin || hasTanween) {
        const next = findNextLetter(i);
        if (next) {
          if (next.base === 'ب') {
            rule = 'iqlab';
          } else if (IKHFA_LETTERS.includes(next.base)) {
            rule = 'ikhafa';
          } else if (next.crossedSpace && IDGHAM_GHUNNAH_LETTERS.includes(next.base)) {
            rule = 'idgham_ghunnah';
          }
        }
      } else if (isMeemSakin) {
        const next = findNextLetter(i);
        if (next && next.crossedSpace && next.base === 'ب') {
          rule = 'ikhafa_shafawi';
        } else if (next && next.crossedSpace && next.base === 'م') {
          rule = 'idgham_shafawi';
        }
      }
    }

    const prev = segments[segments.length - 1];
    if (prev && prev.rule === rule) {
      prev.text += cluster;
    } else {
      segments.push({ text: cluster, rule });
    }
  }

  return segments;
}

export const MushafPage2D: React.FC<MushafPage2DProps> = ({
  pageData,
  theme,
  settings,
  activeVerseKey,
  playingVerseKey,
  activeWordPosition = null,
  popoverVerseKey,
  bookmarkedKeys,
  riwayahTexts,
  bookSpineSide = 'none',
  showControlsInFrame = true,
  hideFooterControls = false,
  compact = false,
  onSelectVerse,
  onDismissPopover,
  onOpenTafsir,
  onPlayVerse,
  onToggleBookmark,
  onInspectWord,
  onOpenMutashabihat,
  onOpenStudio,
  onOpenTajweedRules,
  onCycleAutoScroll,
  onResetRiwayah,
  onOpenSearch,
  onOpenJuz,
  onOpenMenu,
  onOpenHifz,
  onDisableHifz,
  onPrevPage,
  onNextPage,
  onToggleFocus,
  isFullScreen = false,
  onToggleFullScreen,
  activeUnifiedMode,
  onSelectUnifiedMode,
  onZoomIn,
  onZoomOut,
  isAudioPlaying = false,
  onQuickToggleAudio,
  onPrevAyah,
  onNextAyah,
  onSwitchToPageView,
  disableAutoTurn = false,
  pendingTafsirSpeechId = null,
  onRequestTafsirSpeech,
}) => {
  const { isAr, dir, t, formatNum } = useMushafI18n();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredWord, setHoveredWord] = useState<{
    word: QuranWord;
    verse: QuranVerse;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [imlaeiVerse, setImlaeiVerse] = useState<QuranVerse | null>(null);
  // ===== LIVE BLANK-PAGE VOICE RECITATION STATE =====
  const isLiveRecite = settings.hifzMode === 'live-recite';
  const [liveVerseIdx, setLiveVerseIdx] = useState<number>(0);
  const [masteredVerseKeys, setMasteredVerseKeys] = useState<Set<string>>(() => new Set());
  const [livePhase, setLivePhase] = useState<'idle' | 'prompting' | 'listening' | 'auditing' | 'reviewed'>('idle');
  const [liveWordStates, setLiveWordStates] = useState<LiveRecitationWordState[]>([]);
  const [liveHeardPreview, setLiveHeardPreview] = useState<string>('');
  const [liveAuditResult, setLiveAuditResult] = useState<AyahRecitationAuditResult | null>(null);
  const [selectedLiveWordTip, setSelectedLiveWordTip] = useState<LiveRecitationWordState | null>(null);
  const [livePeeking, setLivePeeking] = useState<boolean>(false);
  const [liveErrorMsg, setLiveErrorMsg] = useState<string | null>(null);
  const [liveNeedsStandaloneTab, setLiveNeedsStandaloneTab] = useState<boolean>(false);
  const [liveMicLevel, setLiveMicLevel] = useState<number>(0);
  const [liveRecSec, setLiveRecSec] = useState<number>(0);
  const [autoPlayReciterOnError, setAutoPlayReciterOnError] = useState<boolean>(true);
  const [requireAllGreenToAdvance, setRequireAllGreenToAdvance] = useState<boolean>(true);
  const [singleAyahPlaying, setSingleAyahPlaying] = useState<boolean>(false);

  const liveSpeechRef = useRef<{ stop?: () => void } | null>(null);
  const liveSpeechActiveRef = useRef<boolean>(false);
  const liveFinalTranscriptRef = useRef<string>('');
  const liveRecorderRef = useRef<MediaRecorder | null>(null);
  const liveChunksRef = useRef<Blob[]>([]);
  const liveTranscriptRef = useRef<string>('');
  const liveRecTimerRef = useRef<number | null>(null);
  const liveRecStartMsRef = useRef<number>(0);
  const liveAudioCtxRef = useRef<AudioContext | null>(null);
  const liveMeterRafRef = useRef<number | null>(null);
  const liveAllWordsReachedRef = useRef<boolean>(false);
  const liveAutoStopFnRef = useRef<(() => void) | null>(null);
  const singleAyahAudioRef = useRef<HTMLAudioElement | null>(null);

  const activeLiveVerse: QuranVerse | null = useMemo(() => {
    if (!isLiveRecite || pageData.verses.length === 0) return null;
    const clamped = Math.max(0, Math.min(liveVerseIdx, pageData.verses.length - 1));
    return pageData.verses[clamped] || null;
  }, [isLiveRecite, pageData.verses, liveVerseIdx]);

  const activeLiveExpectedWords = useMemo(() => {
    if (!activeLiveVerse) return [];
    const raw =
      settings.scriptType === 'imlaei'
        ? stripEndDigits(activeLiveVerse.textImlaei)
        : stripEndDigits(activeLiveVerse.textUthmani);
    return extractAyahRecitationWords(raw);
  }, [activeLiveVerse, settings.scriptType]);

  const isAudioPlayingRef = useRef<boolean>(isAudioPlaying);
  isAudioPlayingRef.current = isAudioPlaying;
  const onQuickToggleAudioRef = useRef<(() => void) | undefined>(onQuickToggleAudio);
  onQuickToggleAudioRef.current = onQuickToggleAudio;

  const stopSingleAyahReciter = useCallback((alsoPauseMainAudio = false) => {
    const el = singleAyahAudioRef.current;
    if (el) {
      try {
        el.onended = null;
        el.onerror = null;
        el.pause();
        el.currentTime = 0;
        el.removeAttribute('src');
      } catch {
        // ignore
      }
    }
    setSingleAyahPlaying(false);
    if (alsoPauseMainAudio && isAudioPlayingRef.current && onQuickToggleAudioRef.current) {
      onQuickToggleAudioRef.current();
    }
  }, []);

  const playSingleAyahReciter = useCallback(
    (verse: QuranVerse, onComplete?: () => void) => {
      stopOfflineSpeech();
      if (isAudioPlayingRef.current && onQuickToggleAudioRef.current) {
        onQuickToggleAudioRef.current();
      }
      if (!singleAyahAudioRef.current) {
        singleAyahAudioRef.current = new Audio();
      }
      const el = singleAyahAudioRef.current;
      try {
        el.onended = null;
        el.onerror = null;
        el.pause();
        el.currentTime = 0;
      } catch {
        // ignore
      }

      const resolved = resolveMushafReciterAudio(
        verse.surahId,
        verse.verseNumber,
        settings.reciterId,
        false,
        'compact',
      );
      const sPad = String(verse.surahId).padStart(3, '0');
      const aPad = String(verse.verseNumber).padStart(3, '0');
      const fallbackUrl = `https://everyayah.com/data/Alafasy_128kbps/${sPad}${aPad}.mp3`;
      // Always play a single-ayah MP3 (never a continuous full-surah file that keeps running!)
      const primaryUrl = resolved.mode === 'ayah' && resolved.url ? resolved.url : fallbackUrl;

      let triedFallback = primaryUrl === fallbackUrl;
      let finished = false;
      const handleDone = () => {
        if (finished) return;
        finished = true;
        setSingleAyahPlaying(false);
        onComplete?.();
      };
      el.onended = handleDone;
      el.onerror = () => {
        if (!triedFallback) {
          triedFallback = true;
          el.src = fallbackUrl;
          el.play().catch(handleDone);
        } else {
          handleDone();
        }
      };
      el.src = primaryUrl;
      setSingleAyahPlaying(true);
      el.play().catch(handleDone);
    },
    [settings.reciterId],
  );

  const handleToggleSingleAyahReciter = useCallback(() => {
    if (!activeLiveVerse) return;
    if (singleAyahPlaying || isAudioPlayingRef.current) {
      stopSingleAyahReciter(true);
      return;
    }
    playSingleAyahReciter(activeLiveVerse);
  }, [activeLiveVerse, playSingleAyahReciter, singleAyahPlaying, stopSingleAyahReciter]);

  const cleanupLiveVoice = useCallback((releaseMic = false) => {
    liveSpeechActiveRef.current = false;
    if (liveRecTimerRef.current) {
      window.clearInterval(liveRecTimerRef.current);
      liveRecTimerRef.current = null;
    }
    if (liveMeterRafRef.current) {
      window.cancelAnimationFrame(liveMeterRafRef.current);
      liveMeterRafRef.current = null;
    }
    try {
      liveSpeechRef.current?.stop?.();
    } catch {
      // ignore
    }
    liveSpeechRef.current = null;
    if (liveAudioCtxRef.current) {
      liveAudioCtxRef.current.close().catch(() => {});
      liveAudioCtxRef.current = null;
    }
    if (liveRecorderRef.current && liveRecorderRef.current.state !== 'inactive') {
      try {
        liveRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    liveRecorderRef.current = null;
    if (releaseMic) {
      releaseSharedMicStream();
    } else {
      muteSharedMicStream();
    }
    setLiveMicLevel(0);
  }, []);

  useEffect(() => {
    return () => {
      cleanupLiveVoice(true);
      if (singleAyahAudioRef.current) {
        try {
          singleAyahAudioRef.current.pause();
        } catch {
          // ignore
        }
      }
    };
  }, [cleanupLiveVoice]);

  // Reset per-page recitation state when page changes or Live Recitation toggles
  useEffect(() => {
    cleanupLiveVoice(!isLiveRecite);
    stopSingleAyahReciter();
    setLiveVerseIdx(0);
    setMasteredVerseKeys(new Set());
    setLivePhase('idle');
    setLiveWordStates([]);
    setLiveHeardPreview('');
    setLiveAuditResult(null);
    setSelectedLiveWordTip(null);
    setLivePeeking(false);
    setLiveErrorMsg(null);
    liveTranscriptRef.current = '';
    liveFinalTranscriptRef.current = '';
  }, [pageData.pageNumber, settings.hifzMode, isLiveRecite, cleanupLiveVoice, stopSingleAyahReciter]);

  // Reset per-ayah recitation state when active ayah changes
  useEffect(() => {
    if (!isLiveRecite) return;
    cleanupLiveVoice(false);
    stopSingleAyahReciter();
    setLivePhase('idle');
    setLiveAuditResult(null);
    setSelectedLiveWordTip(null);
    setLivePeeking(false);
    setLiveErrorMsg(null);
    setLiveHeardPreview('');
    liveTranscriptRef.current = '';
    liveFinalTranscriptRef.current = '';
    setLiveWordStates(
      activeLiveExpectedWords.map((w, idx) => ({
        index: idx,
        expectedWord: w,
        color: 'hidden',
        tajweedRules: [],
      })),
    );
  }, [activeLiveVerse?.verseKey, isLiveRecite, activeLiveExpectedWords, cleanupLiveVoice, stopSingleAyahReciter]);

  const handleStartLiveReciting = useCallback(async () => {
    if (!activeLiveVerse) return;
    stopSingleAyahReciter();
    stopOfflineSpeech();
    cleanupLiveVoice(false);

    setLiveErrorMsg(null);
    setLiveNeedsStandaloneTab(false);
    setLiveAuditResult(null);
    setSelectedLiveWordTip(null);
    setLivePeeking(false);
    setLiveHeardPreview('');
    liveTranscriptRef.current = '';
    liveFinalTranscriptRef.current = '';
    liveChunksRef.current = [];
    setLiveRecSec(0);
    setLiveWordStates(
      activeLiveExpectedWords.map((w, idx) => ({
        index: idx,
        expectedWord: w,
        color: 'hidden',
        tajweedRules: [],
      })),
    );

    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    const startSpeechSafe = (): boolean => {
      if (!SpeechRecognitionCtor) return false;
      liveSpeechActiveRef.current = true;
      const launchRecognition = () => {
        if (!liveSpeechActiveRef.current) return;
        try {
          const sr = new SpeechRecognitionCtor() as {
            lang: string;
            continuous: boolean;
            interimResults: boolean;
            onresult: ((e: {
              resultIndex?: number;
              results: ArrayLike<{ isFinal?: boolean; 0: { transcript: string } }>;
            }) => void) | null;
            onerror: ((e?: { error?: string }) => void) | null;
            onend: (() => void) | null;
            start: () => void;
            stop: () => void;
          };
          sr.lang = 'ar-SA';
          sr.continuous = true;
          sr.interimResults = true;
          sr.onresult = (event) => {
            if (!liveSpeechActiveRef.current) return;
            let sessionFinal = '';
            let sessionInterim = '';
            for (let i = 0; i < event.results.length; i++) {
              const resItem = event.results[i];
              const seg = resItem?.[0]?.transcript?.trim();
              if (!seg) continue;
              if (resItem.isFinal) {
                sessionFinal = `${sessionFinal} ${seg}`.trim();
              } else {
                sessionInterim = `${sessionInterim} ${seg}`.trim();
              }
            }
            const combined = `${liveFinalTranscriptRef.current} ${sessionFinal} ${sessionInterim}`
              .replace(/\s+/g, ' ')
              .trim();
            liveTranscriptRef.current = combined;
            setLiveHeardPreview(combined);
            const aligned = alignLiveTranscriptToAyah(activeLiveExpectedWords, combined, false);
            setLiveWordStates(aligned);
            const touched = aligned.filter((w) => w.color !== 'hidden').length;
            if (activeLiveExpectedWords.length > 0 && touched >= activeLiveExpectedWords.length) {
              liveAllWordsReachedRef.current = true;
            }
          };
          sr.onerror = (err) => {
            const code = err?.error || '';
            if (code === 'not-allowed' || code === 'service-not-allowed') {
              liveSpeechActiveRef.current = false;
            }
          };
          sr.onend = () => {
            // Persist transcript accumulated so far and auto-restart if user is still reciting!
            if (liveTranscriptRef.current) {
              liveFinalTranscriptRef.current = liveTranscriptRef.current;
            }
            if (liveSpeechActiveRef.current) {
              window.setTimeout(() => {
                if (liveSpeechActiveRef.current) launchRecognition();
              }, 120);
            }
          };
          sr.start();
          liveSpeechRef.current = sr;
        } catch {
          // Recorded audio audit still runs cleanly
        }
      };
      launchRecognition();
      return true;
    };

    const inIframe = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();

    // Step 1: Acquire SINGLE session-persistent MediaStream FIRST (zero repeated permission popups!)
    let stream: MediaStream | null = null;
    try {
      stream = await acquireSharedMicStream();
    } catch (err) {
      cleanupLiveVoice(false);
      const errName = (err as { name?: string; message?: string })?.name || (err as { message?: string })?.message || '';
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError' || errName === 'SecurityError') {
        setLiveNeedsStandaloneTab(inIframe);
        setLiveErrorMsg(
          inIframe
            ? 'إطار المعاينة المدمج يمنع الميكروفون — اضغط «فتح في نافذة مستقلة» وسيعمل التسميع فوراً.'
            : 'اسمح للمتصفح باستخدام الميكروفون مرة واحدة من أيقونة القفل بالأعلى ثم أعد المحاولة.',
        );
        return;
      }
      if (startSpeechSafe()) {
        liveRecStartMsRef.current = Date.now();
        setLivePhase('listening');
        liveRecTimerRef.current = window.setInterval(() => {
          setLiveRecSec(Math.floor((Date.now() - liveRecStartMsRef.current) / 1000));
        }, 300);
        return;
      }
      setLiveErrorMsg('تعذّر تشغيل الميكروفون حالياً. تأكد من توصيله ثم أعد المحاولة.');
      return;
    }

    if (stream) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          liveAudioCtxRef.current = ctx;
          const src = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          src.connect(analyser);
          const dataArr = new Uint8Array(analyser.frequencyBinCount);
          let voiceStartMs = 0;
          let heardSpeech = false;
          let lastVoiceMs = Date.now();
          let autoStopTriggered = false;
          liveAllWordsReachedRef.current = false;
          const tick = () => {
            if (!liveAudioCtxRef.current) return;
            analyser.getByteTimeDomainData(dataArr);
            let sum = 0;
            for (let i = 0; i < dataArr.length; i++) {
              const v = (dataArr[i] - 128) / 128;
              sum += v * v;
            }
            const rms = Math.sqrt(sum / dataArr.length);
            setLiveMicLevel(Math.min(100, Math.round(rms * 380)));

            const now = Date.now();
            if (rms > 0.018) {
              if (!voiceStartMs) voiceStartMs = now;
              if (now - voiceStartMs >= 260) heardSpeech = true;
              lastVoiceMs = now;
            } else if (!heardSpeech && rms < 0.01) {
              voiceStartMs = 0;
            }

            // Generous silence grace (3.2s normal / 1.8s after all words reached) so we never cut off mid-breath
            if (heardSpeech && !autoStopTriggered) {
              const silentMs = now - lastVoiceMs;
              const thresholdMs = liveAllWordsReachedRef.current ? 1800 : 3200;
              if (silentMs >= thresholdMs) {
                autoStopTriggered = true;
                liveAutoStopFnRef.current?.();
                return;
              }
            }
            liveMeterRafRef.current = window.requestAnimationFrame(tick);
          };
          liveMeterRafRef.current = window.requestAnimationFrame(tick);
        }
      } catch {
        // non-fatal meter failure
      }

      if (typeof MediaRecorder !== 'undefined') {
        try {
          const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
          const chosen = preferredTypes.find((mt) => MediaRecorder.isTypeSupported?.(mt)) || '';
          const rec = chosen ? new MediaRecorder(stream, { mimeType: chosen }) : new MediaRecorder(stream);
          rec.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) liveChunksRef.current.push(ev.data);
          };
          rec.start(250);
          liveRecorderRef.current = rec;
        } catch {
          // SpeechRecognition still active
        }
      }
    }

    // Step 2: Start live Web Speech API AFTER getUserMedia has already succeeded (no double prompt!)
    startSpeechSafe();
    liveRecStartMsRef.current = Date.now();
    setLivePhase('listening');
    liveRecTimerRef.current = window.setInterval(() => {
      setLiveRecSec(Math.floor((Date.now() - liveRecStartMsRef.current) / 1000));
    }, 300);
  }, [activeLiveVerse, activeLiveExpectedWords, cleanupLiveVoice, stopSingleAyahReciter]);

  // Automatic 2-Stage Guided Flow:
  // Stage 0 (Reciter Prompt with visible verse) -> onended auto-hides verse & starts Stage 1 (Live Reciting) -> auto-runs Stage 2 (Audio Audit & Correction)
  const handleStartGuidedTwoStage = useCallback(() => {
    if (!activeLiveVerse) return;
    cleanupLiveVoice(false);
    stopOfflineSpeech();
    setLiveErrorMsg(null);
    setLiveNeedsStandaloneTab(false);
    setLiveAuditResult(null);
    setSelectedLiveWordTip(null);
    setLivePeeking(false);
    setLiveHeardPreview('');
    liveTranscriptRef.current = '';
    liveFinalTranscriptRef.current = '';
    setLiveWordStates(
      activeLiveExpectedWords.map((w, idx) => ({
        index: idx,
        expectedWord: w,
        color: 'hidden',
        tajweedRules: [],
      })),
    );
    setLivePhase('prompting');
    playSingleAyahReciter(activeLiveVerse, () => {
      void handleStartLiveReciting();
    });
  }, [
    activeLiveVerse,
    activeLiveExpectedWords,
    cleanupLiveVoice,
    playSingleAyahReciter,
    handleStartLiveReciting,
  ]);

  const handleStopAndAuditLiveRecitation = useCallback(async () => {
    if (!activeLiveVerse) return;
    liveSpeechActiveRef.current = false;
    setLivePhase('auditing');

    try {
      liveSpeechRef.current?.stop?.();
    } catch {
      // ignore
    }
    liveSpeechRef.current = null;

    if (liveRecTimerRef.current) {
      window.clearInterval(liveRecTimerRef.current);
      liveRecTimerRef.current = null;
    }
    if (liveMeterRafRef.current) {
      window.cancelAnimationFrame(liveMeterRafRef.current);
      liveMeterRafRef.current = null;
    }
    if (liveAudioCtxRef.current) {
      liveAudioCtxRef.current.close().catch(() => {});
      liveAudioCtxRef.current = null;
    }
    setLiveMicLevel(0);

    // Finalize MediaRecorder cleanly so last audio chunk flushes
    let recordedBlob: Blob | null = null;
    const rec = liveRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      recordedBlob = await new Promise<Blob | null>((resolve) => {
        const mime = rec.mimeType || 'audio/webm';
        const timer = window.setTimeout(() => {
          resolve(liveChunksRef.current.length > 0 ? new Blob(liveChunksRef.current, { type: mime }) : null);
        }, 700);
        rec.onstop = () => {
          window.clearTimeout(timer);
          resolve(liveChunksRef.current.length > 0 ? new Blob(liveChunksRef.current, { type: mime }) : null);
        };
        try {
          rec.stop();
        } catch {
          window.clearTimeout(timer);
          resolve(null);
        }
      });
    } else if (liveChunksRef.current.length > 0) {
      recordedBlob = new Blob(liveChunksRef.current, { type: 'audio/webm' });
    }
    liveRecorderRef.current = null;

    // Mute (do NOT destroy!) persistent mic stream so next ayah never re-prompts permission!
    muteSharedMicStream();

    const expectedAyahText =
      settings.scriptType === 'imlaei'
        ? stripEndDigits(activeLiveVerse.textImlaei)
        : stripEndDigits(activeLiveVerse.textUthmani);
    const expectedImlaeiText = stripEndDigits(activeLiveVerse.textImlaei);

    const result = await auditAyahRecitationAudio({
      audioBlob: recordedBlob,
      expectedAyah: expectedAyahText,
      expectedImlaei: expectedImlaeiText,
      surahNumber: activeLiveVerse.surahId,
      ayahNumber: activeLiveVerse.verseNumber,
      liveTranscript: liveTranscriptRef.current,
    });

    setLiveWordStates(result.words);
    setLiveAuditResult(result);
    setLivePhase('reviewed');

    if (result.allGreen) {
      setMasteredVerseKeys((prev) => {
        const next = new Set(prev);
        next.add(activeLiveVerse.verseKey);
        return next;
      });
      markAyahReviewed(activeLiveVerse.surahId, activeLiveVerse.verseNumber, 'mastered');
      const prefs = loadWorshipPrefs();
      unlockAudioContext();
      if (prefs.soundEnabled) playCompletionChime();
      triggerGentleVibration(prefs.vibrateEnabled, 25);
    } else {
      markAyahReviewed(activeLiveVerse.surahId, activeLiveVerse.verseNumber, 'needs_practice');
      const firstIssue = result.words.find((w) => w.color === 'red' || w.color === 'yellow') || null;
      setSelectedLiveWordTip(firstIssue);

      if (autoPlayReciterOnError) {
        playSingleAyahReciter(activeLiveVerse);
      }
    }
  }, [
    activeLiveVerse,
    autoPlayReciterOnError,
    playSingleAyahReciter,
    settings.scriptType,
  ]);

  useEffect(() => {
    liveAutoStopFnRef.current = () => {
      void handleStopAndAuditLiveRecitation();
    };
  }, [handleStopAndAuditLiveRecitation]);

  const handleResetLiveAyah = useCallback(() => {
    cleanupLiveVoice(false);
    stopSingleAyahReciter();
    setLivePhase('idle');
    setLiveAuditResult(null);
    setSelectedLiveWordTip(null);
    setLivePeeking(false);
    setLiveErrorMsg(null);
    setLiveHeardPreview('');
    liveTranscriptRef.current = '';
    liveFinalTranscriptRef.current = '';
    setLiveWordStates(
      activeLiveExpectedWords.map((w, idx) => ({
        index: idx,
        expectedWord: w,
        color: 'hidden',
        tajweedRules: [],
      })),
    );
  }, [activeLiveExpectedWords, cleanupLiveVoice, stopSingleAyahReciter]);

  const isActiveLiveVerseMastered = activeLiveVerse
    ? masteredVerseKeys.has(activeLiveVerse.verseKey)
    : false;
  const isNextLiveLocked =
    requireAllGreenToAdvance && !isActiveLiveVerseMastered;

  const handleNextLiveAyah = useCallback(
    (force = false) => {
      if (!force && isNextLiveLocked) return;
      if (liveVerseIdx < pageData.verses.length - 1) {
        setLiveVerseIdx((i) => Math.min(pageData.verses.length - 1, i + 1));
      }
    },
    [isNextLiveLocked, liveVerseIdx, pageData.verses.length],
  );

  const handlePrevLiveAyah = useCallback(() => {
    if (liveVerseIdx > 0) {
      setLiveVerseIdx((i) => Math.max(0, i - 1));
    }
  }, [liveVerseIdx]);

  const getLiveWordColorStyle = (
    color: 'hidden' | 'green' | 'yellow' | 'red',
    isDark: boolean,
  ): React.CSSProperties => {
    if (color === 'hidden') {
      return {
        color: 'transparent',
        borderBottom: isDark
          ? '2px dashed rgba(212, 175, 55, 0.35)'
          : '2px dashed rgba(15, 76, 58, 0.28)',
        borderRadius: '4px',
        userSelect: 'none',
      };
    }
    if (color === 'green') {
      return {
        color: isDark ? '#4ade80' : '#15803d',
        backgroundColor: isDark ? 'rgba(34, 197, 94, 0.14)' : 'rgba(22, 163, 74, 0.10)',
        borderRadius: '6px',
      };
    }
    if (color === 'yellow') {
      return {
        color: isDark ? '#fbbf24' : '#b45309',
        backgroundColor: isDark ? 'rgba(245, 158, 11, 0.16)' : 'rgba(245, 158, 11, 0.14)',
        borderBottom: isDark ? '2px dotted #fbbf24' : '2px dotted #d97706',
        borderRadius: '6px',
      };
    }
    return {
      color: isDark ? '#f87171' : '#dc2626',
      backgroundColor: isDark ? 'rgba(239, 68, 68, 0.18)' : 'rgba(220, 38, 38, 0.12)',
      borderBottom: isDark ? '2px solid #f87171' : '2px solid #dc2626',
      borderRadius: '6px',
    };
  };

  // Track viewport size so default font fits Phone / Tablet / Desktop smoothly
  const [vpSize, setVpSize] = useState<{ w: number; h: number }>(() =>
    typeof window !== 'undefined'
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1024, h: 800 },
  );

  useEffect(() => {
    const onResize = () =>
      setVpSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Auto-scroll active playing Ayah smoothly up to the TOP of the Mushaf inner paper box
  useEffect(() => {
    if (!playingVerseKey || !containerRef.current) return;
    const timer = window.setTimeout(() => {
      if (!containerRef.current) return;
      const escaped = playingVerseKey.replace(/:/g, '\\:');
      const target = containerRef.current.querySelector(
        `[data-verse-key="${escaped}"]`,
      ) as HTMLElement | null;
      if (!target) return;

      const scrollEl = containerRef.current.querySelector(
        '[data-mushaf-scroll="true"]',
      ) as HTMLElement | null;
      if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight + 8) {
        const targetRect = target.getBoundingClientRect();
        const scrollRect = scrollEl.getBoundingClientRect();
        const nextTop = Math.max(
          0,
          targetRect.top - scrollRect.top + scrollEl.scrollTop - 14,
        );
        scrollEl.scrollTo({ top: nextTop, behavior: 'smooth' });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 90);
    return () => window.clearTimeout(timer);
  }, [playingVerseKey, isAudioPlaying, pageData.pageNumber]);

  // Persist & restore exact inner scroll offset for the active Mushaf page
  const prevRenderedPageRef = useRef<number | null>(null);
  const autoScrollSpeedRef = useRef<number>(settings.autoScrollSpeed || 0);
  autoScrollSpeedRef.current = settings.autoScrollSpeed || 0;

  useEffect(() => {
    if (!showControlsInFrame || !containerRef.current) return;
    const scrollEl = containerRef.current.querySelector(
      '[data-mushaf-scroll="true"]',
    ) as HTMLElement | null;
    if (!scrollEl) return;

    const pageChanged =
      prevRenderedPageRef.current !== null &&
      prevRenderedPageRef.current !== pageData.pageNumber;
    prevRenderedPageRef.current = pageData.pageNumber;

    if (pageChanged) {
      scrollEl.scrollTop = 0;
    } else if ((settings.autoScrollSpeed || 0) === 0) {
      // Initial open of the saved page: restore exact scroll offset if saved
      try {
        const raw = localStorage.getItem('zahid_mushaf_scroll_v1');
        if (raw) {
          const parsed = JSON.parse(raw) as { page?: number; scrollTop?: number };
          if (
            parsed.page === pageData.pageNumber &&
            typeof parsed.scrollTop === 'number' &&
            parsed.scrollTop > 0
          ) {
            window.requestAnimationFrame(() => {
              if (scrollEl) scrollEl.scrollTop = parsed.scrollTop || 0;
            });
          }
        }
      } catch {
        // ignore storage errors
      }
    }

    let saveTimer: number | null = null;
    const onScroll = () => {
      if (saveTimer !== null) window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(() => {
        try {
          localStorage.setItem(
            'zahid_mushaf_scroll_v1',
            JSON.stringify({
              page: pageData.pageNumber,
              scrollTop: Math.round(scrollEl.scrollTop),
            }),
          );
        } catch {
          // ignore
        }
      }, 180);
    };

    scrollEl.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (saveTimer !== null) window.clearTimeout(saveTimer);
      scrollEl.removeEventListener('scroll', onScroll);
    };
  }, [pageData.pageNumber, showControlsInFrame]);

  // Smooth Continuous Auto-Scroll during Reading (live 4 calibrated speeds without jumping back to top!)
  const isAutoScrollOn = (settings.autoScrollSpeed || 0) > 0;
  useEffect(() => {
    if (!isAutoScrollOn || !containerRef.current) return;
    const scrollEl = containerRef.current.querySelector(
      '[data-mushaf-scroll="true"]',
    ) as HTMLElement | null;
    if (!scrollEl) return;

    let rafId = 0;
    let lastTime = performance.now();
    let userPausedUntil = 0;
    let accumulator = 0;
    let bottomReachedAt = 0;
    let noOverflowElapsedSec = 0;
    let turnFired = false;

    const pauseBriefly = () => {
      userPausedUntil = performance.now() + 2000;
      bottomReachedAt = 0;
    };

    scrollEl.addEventListener('wheel', pauseBriefly, { passive: true });
    scrollEl.addEventListener('touchstart', pauseBriefly, { passive: true });

    const canAutoTurn =
      !disableAutoTurn &&
      showControlsInFrame &&
      !playingVerseKey &&
      Boolean(onNextPage) &&
      pageData.pageNumber < 604;

    const step = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      const speed = autoScrollSpeedRef.current;
      if (speed <= 0) return;

      // Live speed read directly from ref: tapping 1x -> 2x -> 3x -> 4x accelerates seamlessly in place!
      const pxPerSec =
        speed === 1 ? 6.5 : speed === 2 ? 12.5 : speed === 3 ? 20 : 30;
      const endHoldMs =
        speed === 1 ? 1600 : speed === 2 ? 1200 : speed === 3 ? 900 : 650;
      const speedFactor =
        speed === 1 ? 1 : speed === 2 ? 1.45 : speed === 3 ? 2.0 : 2.7;
      const noOverflowTargetSec =
        Math.max(5, Math.min(26, (pageData.verses.length || 8) * 1.9)) /
        speedFactor;

      if (now >= userPausedUntil && !turnFired) {
        const hasOverflow = scrollEl.scrollHeight > scrollEl.clientHeight + 4;

        if (hasOverflow) {
          const atBottom =
            scrollEl.scrollTop + scrollEl.clientHeight >=
            scrollEl.scrollHeight - 2;

          if (!atBottom) {
            bottomReachedAt = 0;
            accumulator += pxPerSec * dt;
            if (accumulator >= 1) {
              const delta = Math.floor(accumulator);
              accumulator -= delta;
              scrollEl.scrollTop += delta;
            }
          } else if (canAutoTurn) {
            if (!bottomReachedAt) {
              bottomReachedAt = now;
            } else if (now - bottomReachedAt >= endHoldMs) {
              turnFired = true;
              onNextPage?.();
              return;
            }
          }
        } else if (canAutoTurn) {
          noOverflowElapsedSec += dt;
          if (noOverflowElapsedSec >= noOverflowTargetSec) {
            turnFired = true;
            onNextPage?.();
            return;
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      scrollEl.removeEventListener('wheel', pauseBriefly);
      scrollEl.removeEventListener('touchstart', pauseBriefly);
    };
  }, [
    isAutoScrollOn,
    pageData.pageNumber,
    pageData.verses.length,
    disableAutoTurn,
    showControlsInFrame,
    playingVerseKey,
    onNextPage,
  ]);

  // Long-press (~580ms) for contextual Ayah Popover & Double-tap/Double-click for playback jump
  const holdTimerRef = useRef<number | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const longPressFiredRef = useRef<boolean>(false);
  const lastTapRef = useRef<{ key: string; time: number } | null>(null);

  const clearHoldTimer = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  useEffect(() => () => clearHoldTimer(), []);

  const handleVersePointerDown = (
    e: React.PointerEvent,
    verse: QuranVerse,
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    clearHoldTimer();
    longPressFiredRef.current = false;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };

    holdTimerRef.current = window.setTimeout(() => {
      longPressFiredRef.current = true;
      onSelectVerse(verse);
    }, 580);
  };

  const handleVersePointerMove = (e: React.PointerEvent) => {
    if (!pointerStartRef.current) return;
    const dx = Math.abs(e.clientX - pointerStartRef.current.x);
    const dy = Math.abs(e.clientY - pointerStartRef.current.y);
    if (dx > 10 || dy > 10) {
      clearHoldTimer();
      pointerStartRef.current = null;
    }
  };

  const handleVersePointerUp = (
    e: React.PointerEvent,
    verse: QuranVerse,
  ) => {
    clearHoldTimer();
    pointerStartRef.current = null;

    if (longPressFiredRef.current) {
      longPressFiredRef.current = false;
      e.stopPropagation();
      return;
    }

    // Detect double-tap (touch/pen) within 320ms to jump audio reading to that Ayah
    if (e.pointerType !== 'mouse') {
      const now = Date.now();
      if (
        lastTapRef.current &&
        lastTapRef.current.key === verse.verseKey &&
        now - lastTapRef.current.time < 320
      ) {
        lastTapRef.current = null;
        e.stopPropagation();
        onPlayVerse(verse);
        return;
      }
      lastTapRef.current = { key: verse.verseKey, time: now };
    }

    if (isLiveRecite) {
      const clickedIdx = pageData.verses.findIndex((v) => v.verseKey === verse.verseKey);
      if (
        clickedIdx >= 0 &&
        (!requireAllGreenToAdvance ||
          clickedIdx <= liveVerseIdx ||
          masteredVerseKeys.has(verse.verseKey))
      ) {
        setLiveVerseIdx(clickedIdx);
      }
    }
  };

  const handleVerseDoubleClick = (
    e: React.MouseEvent,
    verse: QuranVerse,
  ) => {
    e.stopPropagation();
    clearHoldTimer();
    onPlayVerse(verse);
  };

  const handleVerseContextMenu = (
    e: React.MouseEvent,
    verse: QuranVerse,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    clearHoldTimer();
    onSelectVerse(verse);
  };

  const fontOption = useMemo(
    () => QURAN_FONTS.find((f) => f.id === settings.fontId) || QURAN_FONTS[0],
    [settings.fontId],
  );

  const primarySurah = useMemo(
    () => getSurahForPage(pageData.pageNumber),
    [pageData.pageNumber],
  );
  const juzInfo = useMemo(
    () => getJuzForPage(pageData.pageNumber),
    [pageData.pageNumber],
  );
  const rubInfo = useMemo(
    () =>
      getRubInfoForPage(
        pageData.pageNumber,
        pageData.rubNumber || pageData.verses[0]?.rubNumber,
      ),
    [pageData.pageNumber, pageData.rubNumber, pageData.verses],
  );

  const popoverVerse = useMemo(
    () =>
      popoverVerseKey
        ? pageData.verses.find((v) => v.verseKey === popoverVerseKey) || null
        : null,
    [pageData.verses, popoverVerseKey],
  );

  // Adaptive font & line-height scaling across Mobile, Tablet, and Desktop
  const responsiveScale = useMemo(() => {
    if (vpSize.w < 480) return 0.76;
    if (vpSize.w < 768) return 0.86;
    if (vpSize.w < 1024) return 0.94;
    return 1;
  }, [vpSize.w]);

  const computedFontSize = Math.round(
    (compact ? Math.max(16, settings.fontSize - 4) : settings.fontSize) *
      responsiveScale *
      settings.pageZoom,
  );

  const computedLineHeight =
    vpSize.h < 720
      ? Math.max(1.65, settings.lineHeight - 0.16)
      : settings.lineHeight;

  const activeWeight = settings.fontWeight || 500;
  const weightStrokePx = Math.max(0, ((activeWeight - 400) / 400) * 0.65);
  const weightVars = {
    fontWeight: activeWeight,
    '--quran-stroke': weightStrokePx > 0 ? `${weightStrokePx.toFixed(2)}px` : '0px',
  } as React.CSSProperties;

  const handleCopyVerse = (verse: QuranVerse) => {
    const text =
      settings.scriptType === 'imlaei'
        ? verse.textImlaei
        : settings.scriptType === 'indopak'
          ? verse.textIndopak
          : verse.textUthmani;
    const surah = SURAHS.find((s) => s.id === verse.surahId);
    const formatted = `﴿${text}﴾ [سورة ${surah?.nameArabic || ''}: ${verse.verseNumber}]`;
    if (navigator.share) {
      navigator.share({ text: formatted }).catch(() => {
        navigator.clipboard?.writeText(formatted);
      });
    } else {
      navigator.clipboard?.writeText(formatted);
    }
    setCopiedKey(verse.verseKey);
    window.setTimeout(() => setCopiedKey(null), 1500);
  };

  const renderWordText = (word: QuranWord) => {
    if (settings.scriptType === 'imlaei') {
      return sanitizeQuranText(word.textImlaei, settings.fontId);
    }
    return sanitizeQuranText(word.textUthmani, settings.fontId);
  };

  const renderVerseText = (verse: QuranVerse) => {
    if (isLiveRecite) {
      const rawText = sanitizeQuranText(
        settings.scriptType === 'imlaei'
          ? stripEndDigits(verse.textImlaei)
          : stripEndDigits(verse.textUthmani),
        settings.fontId,
      );
      const wordsArr = extractAyahRecitationWords(rawText);
      const isCurrent = activeLiveVerse?.verseKey === verse.verseKey;
      const isMastered = masteredVerseKeys.has(verse.verseKey);

      if (isMastered && !isCurrent) {
        return (
          <span style={{ color: theme.isDark ? '#4ade80' : '#15803d' }}>
            {rawText}
          </span>
        );
      }

      if (isCurrent) {
        return (
          <>
            {wordsArr.map((w, idx) => {
              const st = liveWordStates[idx];
              const color = livePeeking ? 'green' : st?.color || 'hidden';
              const clickable = st && (st.color === 'yellow' || st.color === 'red');
              return (
                <span
                  key={`${verse.verseKey}-live-${idx}`}
                  onClick={
                    clickable
                      ? (ev) => {
                          ev.stopPropagation();
                          setSelectedLiveWordTip(st);
                        }
                      : undefined
                  }
                  className={`inline-block px-1 mx-[1px] transition-all duration-150 ${
                    clickable ? 'cursor-pointer' : ''
                  }`}
                  style={
                    livePeeking
                      ? {
                          color: theme.inkColor,
                          opacity: 0.72,
                        }
                      : getLiveWordColorStyle(color, theme.isDark)
                  }
                  title={
                    st?.issueAr
                      ? st.issueAr
                      : undefined
                  }
                >
                  {w}
                </span>
              );
            })}
          </>
        );
      }

      // Upcoming unrecited verse on the blank Mushaf page (clean blank slots — ZERO blur!)
      return (
        <>
          {wordsArr.map((w, idx) => (
            <span
              key={`${verse.verseKey}-blank-${idx}`}
              className="inline-block px-1 mx-[1px] select-none"
              style={{
                color: 'transparent',
                borderBottom: theme.isDark
                  ? '1.5px dotted rgba(255,255,255,0.13)'
                  : '1.5px dotted rgba(15,76,58,0.14)',
              }}
            >
              {w}
            </span>
          ))}
        </>
      );
    }

    const isVersePlaying = playingVerseKey === verse.verseKey;
    const wordSyncActive = isVersePlaying && settings.wordSyncEnabled;

    const renderTajweedSegmentsWithWordHighlight = (segments: TajweedSegment[]) => {
      if (!wordSyncActive) {
        return (
          <>
            {segments.map((seg, idx) => {
              const color = seg.rule
                ? getTajweedRuleColor(seg.rule, theme.isDark)
                : undefined;
              return (
                <span key={idx} style={color ? { color } : undefined}>
                  {seg.text}
                </span>
              );
            })}
          </>
        );
      }

      // Group Tajweed segments into spoken words (1-indexed), keeping standalone Waqf/pause signs
      // attached to their preceding word so spoken word indices NEVER shift off-beat!
      const rawGroups: TajweedSegment[][] = [];
      let currentGroup: TajweedSegment[] = [];

      for (const seg of segments) {
        const tokens = seg.text.split(/(\s+)/);
        for (const tok of tokens) {
          if (!tok) continue;
          if (/^\s+$/.test(tok)) {
            if (currentGroup.length > 0) {
              rawGroups.push(currentGroup);
              currentGroup = [];
            }
          } else {
            currentGroup.push({ text: tok, rule: seg.rule });
          }
        }
      }
      if (currentGroup.length > 0) {
        rawGroups.push(currentGroup);
      }

      const spokenEntries: Array<{
        segments: TajweedSegment[];
        spokenIndex: number | null;
      }> = [];
      let spokenCounter = 0;
      for (const grp of rawGroups) {
        const combined = grp.map((g) => g.text).join('');
        if (isQuranPauseOnlyToken(combined)) {
          spokenEntries.push({ segments: grp, spokenIndex: null });
        } else {
          spokenCounter += 1;
          spokenEntries.push({ segments: grp, spokenIndex: spokenCounter });
        }
      }

      const activeWordGreen = theme.isDark ? '#34D399' : '#047857';
      const activeWordBg = theme.isDark
        ? 'rgba(52, 211, 153, 0.14)'
        : 'rgba(5, 150, 105, 0.12)';

      return (
        <>
          {spokenEntries.map((entry, idx) => {
            const isWordSpoken =
              entry.spokenIndex !== null &&
              activeWordPosition === entry.spokenIndex;
            return (
              <React.Fragment key={`${verse.verseKey}-tw-${idx}`}>
                <span
                  className="inline rounded px-[2px] transition-colors duration-150"
                  style={{
                    color: isWordSpoken ? activeWordGreen : undefined,
                    backgroundColor: isWordSpoken ? activeWordBg : undefined,
                  }}
                >
                  {entry.segments.map((seg, segIdx) => {
                    const color = isWordSpoken
                      ? activeWordGreen
                      : seg.rule
                        ? getTajweedRuleColor(seg.rule, theme.isDark)
                        : undefined;
                    return (
                      <span key={segIdx} style={color ? { color } : undefined}>
                        {seg.text}
                      </span>
                    );
                  })}
                </span>
                {idx + 1 < spokenEntries.length ? ' ' : ''}
              </React.Fragment>
            );
          })}
        </>
      );
    };

    const renderPlainTextWithWordHighlight = (text: string) => {
      if (!wordSyncActive) return text;
      const activeWordGreen = theme.isDark ? '#34D399' : '#047857';
      const activeWordBg = theme.isDark
        ? 'rgba(52, 211, 153, 0.14)'
        : 'rgba(5, 150, 105, 0.12)';
      const wordsArr = text.split(/\s+/).filter(Boolean);
      let spokenCounter = 0;
      return (
        <>
          {wordsArr.map((w, idx) => {
            const spokenIdx = isQuranPauseOnlyToken(w)
              ? null
              : (spokenCounter += 1);
            const isWordSpoken =
              spokenIdx !== null && activeWordPosition === spokenIdx;
            return (
              <React.Fragment key={`${verse.verseKey}-pw-${idx}`}>
                <span
                  className="inline rounded px-[2px] transition-colors duration-150"
                  style={{
                    color: isWordSpoken ? activeWordGreen : undefined,
                    backgroundColor: isWordSpoken ? activeWordBg : undefined,
                  }}
                >
                  {w}
                </span>
                {idx + 1 < wordsArr.length ? ' ' : ''}
              </React.Fragment>
            );
          })}
        </>
      );
    };

    const riwayahOverride =
      settings.riwayah !== 'hafs' ? riwayahTexts?.[verse.verseKey] : undefined;
    if (riwayahOverride) {
      if (settings.scriptType === 'tajweed') {
        const segments = colorizePlainQuranTajweed(riwayahOverride, settings.fontId);
        return renderTajweedSegmentsWithWordHighlight(segments);
      }
      return renderPlainTextWithWordHighlight(
        sanitizeQuranText(stripEndDigits(riwayahOverride), settings.fontId),
      );
    }

    if (settings.scriptType === 'tajweed') {
      const segments = verse.textTajweed
        ? parseTajweedMarkup(verse.textTajweed, settings.fontId)
        : colorizePlainQuranTajweed(verse.textUthmani, settings.fontId);
      return renderTajweedSegmentsWithWordHighlight(segments);
    }

    const shouldRenderWords =
      verse.words.length > 0 &&
      (settings.showWordMeaningsOnHover || wordSyncActive);

    if (shouldRenderWords) {
      const activeWordGreen = theme.isDark ? '#34D399' : '#047857';
      const activeWordBg = theme.isDark
        ? 'rgba(52, 211, 153, 0.14)'
        : 'rgba(5, 150, 105, 0.12)';
      let spokenCounter = 0;
      return (
        <>
          {verse.words
            .filter((w) => w.charTypeName !== 'end')
            .map((word) => {
              const renderedText = renderWordText(word);
              const isPauseToken =
                word.charTypeName === 'pause' ||
                isQuranPauseOnlyToken(word.textUthmani || renderedText);
              const spokenIdx = isPauseToken ? null : (spokenCounter += 1);
              const isWordHovered =
                hoveredWord?.word.id === word.id &&
                hoveredWord?.word.verseKey === word.verseKey;
              const isWordSpoken =
                wordSyncActive &&
                spokenIdx !== null &&
                activeWordPosition === spokenIdx;
              return (
                <span
                  key={`${verse.verseKey}-${word.position}`}
                  onMouseEnter={() =>
                    settings.showWordMeaningsOnHover &&
                    setHoveredWord({ word, verse })
                  }
                  onMouseLeave={() =>
                    settings.showWordMeaningsOnHover && setHoveredWord(null)
                  }
                  onClick={(e) => {
                    if (settings.hifzMode === 'off' && onInspectWord && e.altKey) {
                      e.stopPropagation();
                      onInspectWord(word, verse);
                    }
                  }}
                  className="inline rounded px-[2px] transition-colors duration-150 cursor-pointer"
                  style={{
                    color: isWordSpoken ? activeWordGreen : undefined,
                    backgroundColor: isWordSpoken
                      ? activeWordBg
                      : isWordHovered
                        ? theme.wordHighlight
                        : 'transparent',
                  }}
                >
                  {renderedText}{' '}
                </span>
              );
            })}
        </>
      );
    }

    if (settings.scriptType === 'imlaei') {
      return renderPlainTextWithWordHighlight(
        sanitizeQuranText(stripEndDigits(verse.textImlaei), settings.fontId),
      );
    }
    return renderPlainTextWithWordHighlight(
      sanitizeQuranText(stripEndDigits(verse.textUthmani), settings.fontId),
    );
  };

  const surahSections = useMemo(() => {
    const sections: {
      surahId: number;
      showHeader: boolean;
      verses: QuranVerse[];
    }[] = [];

    for (const v of pageData.verses) {
      const last = sections[sections.length - 1];
      if (!last || last.surahId !== v.surahId) {
        sections.push({
          surahId: v.surahId,
          showHeader: v.verseNumber === 1,
          verses: [v],
        });
      } else {
        last.verses.push(v);
      }
    }
    return sections;
  }, [pageData.verses]);

  // Strict containment 15-line Madinah Mushaf layout
  const renderMadinahLines = () => {
    if (
      surahSections.length > 1 ||
      settings.scriptType === 'tajweed' ||
      settings.riwayah !== 'hafs'
    ) {
      return renderFlowingSections();
    }

    const banners: React.ReactNode[] = [];
    const linesMap = new Map<
      number,
      { word: QuranWord; verse: QuranVerse }[]
    >();

    for (const v of pageData.verses) {
      if (v.verseNumber === 1) {
        const surah = SURAHS.find((s) => s.id === v.surahId);
        if (surah) {
          banners.push(
            <SurahBanner
              key={`banner-${v.surahId}`}
              surah={surah}
              theme={theme}
              fontFamily={fontOption.fontFamily}
              showBismillah={surah.bismillahPre}
            />,
          );
        }
      }

      for (const w of v.words) {
        const ln = w.lineNumber || 1;
        if (!linesMap.has(ln)) linesMap.set(ln, []);
        linesMap.get(ln)!.push({ word: w, verse: v });
      }
    }

    const sortedLineNumbers = Array.from(linesMap.keys()).sort((a, b) => a - b);
    const isFatihah = pageData.pageNumber === 1;

    // Precompute 1-based spoken-word index per verse (skipping end/pause marks)
    // so Madinah 15-line word highlighting matches App.tsx activeWordPosition 1-to-1!
    const spokenIndexByWordKey = new Map<string, number>();
    for (const v of pageData.verses) {
      let sc = 0;
      for (const w of v.words) {
        if (w.charTypeName === 'end' || w.charTypeName === 'pause') continue;
        const txt = (w.textUthmani || w.textImlaei || '').trim();
        if (!txt || isQuranPauseOnlyToken(txt)) continue;
        sc += 1;
        spokenIndexByWordKey.set(`${v.verseKey}:${w.position}`, sc);
      }
    }

    return (
      <div className="w-full max-w-full overflow-hidden space-y-1">
        {banners}
        <div
          className={`quran-weight-stroke w-full max-w-full flex flex-col ${
            isFatihah ? 'items-center text-center py-1' : 'items-stretch'
          }`}
          style={{
            fontFamily: fontOption.fontFamily,
            fontSize: `${computedFontSize}px`,
            lineHeight: computedLineHeight,
            ...weightVars,
          }}
        >
          {sortedLineNumbers.map((lineNo, lineIdx) => {
            const tokens = linesMap.get(lineNo) || [];
            const firstKey = tokens[0]?.verse.verseKey;
            return (
              <div
                key={`line-${lineNo}`}
                data-tour-id={lineIdx === 0 ? 'mushaf-verse-target' : undefined}
                className={`quran-text-render w-full max-w-full break-words ${
                  isFatihah ? 'text-center' : 'text-justify'
                }`}
                style={{
                  textAlignLast: isFatihah ? 'center' : 'justify',
                }}
              >
                {tokens.map(({ word, verse }, idx) => {
                  const isActive =
                    activeVerseKey === verse.verseKey ||
                    playingVerseKey === verse.verseKey;
                  const spokenIdx = spokenIndexByWordKey.get(
                    `${verse.verseKey}:${word.position}`,
                  );
                  const isWordSpoken =
                    playingVerseKey === verse.verseKey &&
                    settings.wordSyncEnabled &&
                    spokenIdx !== undefined &&
                    activeWordPosition === spokenIdx;
                  const isHovered =
                    hoveredWord?.word.id === word.id &&
                    hoveredWord?.word.verseKey === word.verseKey;

                  const attachKey =
                    idx === 0 || word.verseKey !== firstKey
                      ? verse.verseKey
                      : undefined;

                  if (word.charTypeName === 'end') {
                    const hasMutashabih =
                      settings.showMutashabihat &&
                      getMutashabihatForVerse(verse.verseKey).length > 0;
                    const isSajdah = Boolean(getSajdahForVerse(verse.verseKey));
                    return (
                      <span
                        key={`end-${verse.verseKey}-${idx}`}
                        className="inline-flex items-center whitespace-nowrap align-middle gap-1 mx-[2px]"
                      >
                        <button
                          type="button"
                          data-verse-key={attachKey}
                          onPointerDown={(e) => handleVersePointerDown(e, verse)}
                          onPointerMove={handleVersePointerMove}
                          onPointerUp={(e) => handleVersePointerUp(e, verse)}
                          onPointerCancel={clearHoldTimer}
                          onDoubleClick={(e) => handleVerseDoubleClick(e, verse)}
                          onContextMenu={(e) => handleVerseContextMenu(e, verse)}
                          className="inline-flex items-center align-middle focus-visible:outline-2 rounded cursor-pointer"
                        >
                          <AyahRosette
                            verseNumber={verse.verseNumber}
                            theme={theme}
                            isActive={isActive}
                          />
                        </button>
                        {isSajdah && (
                          <SajdahMarkGlyph
                            theme={theme}
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenTajweedRules?.('sajdah');
                            }}
                          />
                        )}
                        {hasMutashabih && onOpenMutashabihat && (
                          <MutashabihMarkGlyph
                            theme={theme}
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenMutashabihat(verse);
                            }}
                          />
                        )}
                      </span>
                    );
                  }

                  const nonEndWords = verse.words.filter(
                    (w) => w.charTypeName !== 'end',
                  );
                  const isLastWordOfVerse =
                    word.position === nonEndWords.length &&
                    !verse.words.some((w) => w.charTypeName === 'end');

                  const isLiveCurrent =
                    isLiveRecite && activeLiveVerse?.verseKey === verse.verseKey;
                  const isLiveMastered =
                    isLiveRecite && masteredVerseKeys.has(verse.verseKey);
                  const liveWordIdx = Math.max(0, word.position - 1);
                  const liveWordSt = isLiveCurrent ? liveWordStates[liveWordIdx] : undefined;
                  const liveWordStyle: React.CSSProperties = !isLiveRecite
                    ? {}
                    : isLiveMastered && !isLiveCurrent
                      ? { color: theme.isDark ? '#4ade80' : '#15803d' }
                      : isLiveCurrent
                        ? livePeeking
                          ? { color: theme.inkColor, opacity: 0.72 }
                          : getLiveWordColorStyle(liveWordSt?.color || 'hidden', theme.isDark)
                        : {
                            color: 'transparent',
                            borderBottom: theme.isDark
                              ? '1.5px dotted rgba(255,255,255,0.13)'
                              : '1.5px dotted rgba(15,76,58,0.14)',
                            userSelect: 'none',
                          };

                  return (
                    <React.Fragment
                      key={`w-${verse.verseKey}-${word.position}-${idx}`}
                    >
                      <span
                        data-verse-key={attachKey}
                        onClick={
                          liveWordSt && (liveWordSt.color === 'yellow' || liveWordSt.color === 'red')
                            ? (ev) => {
                                ev.stopPropagation();
                                setSelectedLiveWordTip(liveWordSt);
                              }
                            : undefined
                        }
                        onPointerDown={(e) => handleVersePointerDown(e, verse)}
                        onPointerMove={handleVersePointerMove}
                        onPointerUp={(e) => handleVersePointerUp(e, verse)}
                        onPointerCancel={clearHoldTimer}
                        onDoubleClick={(e) => handleVerseDoubleClick(e, verse)}
                        onContextMenu={(e) => handleVerseContextMenu(e, verse)}
                        onMouseEnter={() =>
                          !isLiveRecite &&
                          settings.showWordMeaningsOnHover &&
                          setHoveredWord({ word, verse })
                        }
                        onMouseLeave={() =>
                          !isLiveRecite &&
                          settings.showWordMeaningsOnHover &&
                          setHoveredWord(null)
                        }
                        className="cursor-pointer rounded transition-colors duration-150 select-none sm:select-text"
                        style={{
                          color: isWordSpoken
                            ? theme.isDark
                              ? '#34D399'
                              : '#047857'
                            : undefined,
                          backgroundColor: isWordSpoken
                            ? theme.isDark
                              ? 'rgba(52, 211, 153, 0.14)'
                              : 'rgba(5, 150, 105, 0.12)'
                            : playingVerseKey === verse.verseKey && settings.wordSyncEnabled
                              ? 'transparent'
                              : isHovered
                                ? theme.wordHighlight
                                : isActive
                                  ? theme.ayahHighlight
                                  : 'transparent',
                          ...liveWordStyle,
                        }}
                      >
                        {renderWordText(word)}
                      </span>{' '}
                      {isLastWordOfVerse && (
                        <span className="inline-flex items-center whitespace-nowrap align-middle gap-0.5 mx-[1px]">
                          <button
                            type="button"
                            onPointerDown={(e) => handleVersePointerDown(e, verse)}
                            onPointerMove={handleVersePointerMove}
                            onPointerUp={(e) => handleVersePointerUp(e, verse)}
                            onPointerCancel={clearHoldTimer}
                            onDoubleClick={(e) => handleVerseDoubleClick(e, verse)}
                            onContextMenu={(e) => handleVerseContextMenu(e, verse)}
                            className="inline-flex items-center align-middle cursor-pointer"
                          >
                            <AyahRosette
                              verseNumber={verse.verseNumber}
                              theme={theme}
                              isActive={isActive}
                            />
                          </button>
                          {Boolean(getSajdahForVerse(verse.verseKey)) && (
                            <SajdahMarkGlyph
                              theme={theme}
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenTajweedRules?.('sajdah');
                              }}
                            />
                          )}
                          {settings.showMutashabihat &&
                            getMutashabihatForVerse(verse.verseKey).length > 0 &&
                            onOpenMutashabihat && (
                              <MutashabihMarkGlyph
                                theme={theme}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenMutashabihat(verse);
                                }}
                              />
                            )}
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderFlowingSections = () => {
    const isFatihah = pageData.pageNumber === 1;
    return (
      <div className="w-full max-w-full overflow-hidden space-y-2">
        {surahSections.map((sec, sIdx) => {
          const surah = SURAHS.find((s) => s.id === sec.surahId);
          return (
            <div key={`${sec.surahId}-${sIdx}`} className="w-full max-w-full">
              {sec.showHeader && surah && (
                <SurahBanner
                  surah={surah}
                  theme={theme}
                  fontFamily={fontOption.fontFamily}
                  showBismillah={surah.bismillahPre}
                />
              )}
              <div
                className={`quran-text-render quran-weight-stroke w-full max-w-full break-words ${
                  isFatihah ? 'text-center' : 'text-justify'
                }`}
                style={{
                  fontFamily: fontOption.fontFamily,
                  fontSize: `${computedFontSize}px`,
                  lineHeight: computedLineHeight,
                  textAlignLast: isFatihah ? 'center' : 'right',
                  ...weightVars,
                }}
              >
                {sec.verses.map((verse, vIdx) => {
                  const isActive =
                    activeVerseKey === verse.verseKey ||
                    playingVerseKey === verse.verseKey;
                  const suppressWholeAyahBg =
                    playingVerseKey === verse.verseKey && settings.wordSyncEnabled;
                  const hasMutashabih =
                    settings.showMutashabihat &&
                    getMutashabihatForVerse(verse.verseKey).length > 0;
                  const isSajdah = Boolean(getSajdahForVerse(verse.verseKey));
                  return (
                    <React.Fragment key={verse.verseKey}>
                      <span
                        data-verse-key={verse.verseKey}
                        data-tour-id={
                          sIdx === 0 && vIdx === 0 ? 'mushaf-verse-target' : undefined
                        }
                        onPointerDown={(e) => handleVersePointerDown(e, verse)}
                        onPointerMove={handleVersePointerMove}
                        onPointerUp={(e) => handleVersePointerUp(e, verse)}
                        onPointerCancel={clearHoldTimer}
                        onDoubleClick={(e) => handleVerseDoubleClick(e, verse)}
                        onContextMenu={(e) => handleVerseContextMenu(e, verse)}
                        className="cursor-pointer ayah-highlight-glow transition-all duration-300 select-none sm:select-text"
                        style={{
                          backgroundColor:
                            isActive && !suppressWholeAyahBg
                              ? theme.ayahHighlight
                              : 'transparent',
                          boxShadow:
                            isActive && !suppressWholeAyahBg
                              ? theme.ayahGlow
                              : 'none',
                          textShadow:
                            isActive && !suppressWholeAyahBg
                              ? theme.isDark
                                ? '0 0 10px rgba(255, 240, 195, 0.34)'
                                : '0 0 8px rgba(197, 155, 56, 0.28)'
                              : 'none',
                        }}
                      >
                        {renderVerseText(verse)}
                      </span>
                      <span className="inline-flex items-center whitespace-nowrap align-middle gap-0.5 mx-[1px]">
                        <button
                          type="button"
                          onPointerDown={(e) => handleVersePointerDown(e, verse)}
                          onPointerMove={handleVersePointerMove}
                          onPointerUp={(e) => handleVersePointerUp(e, verse)}
                          onPointerCancel={clearHoldTimer}
                          onDoubleClick={(e) => handleVerseDoubleClick(e, verse)}
                          onContextMenu={(e) => handleVerseContextMenu(e, verse)}
                          className="inline-flex items-center align-middle cursor-pointer"
                        >
                          <AyahRosette
                            verseNumber={verse.verseNumber}
                            theme={theme}
                            isActive={isActive}
                          />
                        </button>
                        {isSajdah && (
                          <SajdahMarkGlyph
                            theme={theme}
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenTajweedRules?.('sajdah');
                            }}
                          />
                        )}
                        {hasMutashabih && onOpenMutashabihat && (
                          <MutashabihMarkGlyph
                            theme={theme}
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenMutashabihat(verse);
                            }}
                          />
                        )}
                      </span>{' '}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const popoverSurah = popoverVerse
    ? SURAHS.find((s) => s.id === popoverVerse.surahId)
    : null;
  const isPopoverBookmarked = popoverVerse
    ? bookmarkedKeys.has(popoverVerse.verseKey)
    : false;

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-full h-full flex flex-col overflow-hidden"
      onClick={() => {
        if (popoverVerseKey) onDismissPopover();
      }}
    >
      <MushafPageFrame
        borderId={settings.borderId}
        theme={theme}
        pageNumber={pageData.pageNumber}
        surahName={isAr ? primarySurah.nameArabic : primarySurah.nameSimple}
        juzName={
          isAr ? juzInfo.nameAr : `${t.juzPrefix} ${formatNum(juzInfo.juzNumber)}`
        }
        rubName={isAr ? rubInfo.shortLabelAr : rubInfo.shortLabelEn}
        rubTooltip={
          isAr
            ? `${juzInfo.nameAr} · ${rubInfo.hizbLabelAr} · ${rubInfo.shortLabelAr}`
            : `${t.juzPrefix} ${formatNum(juzInfo.juzNumber)} · ${rubInfo.shortLabelEn}`
        }
        pureFocusMode={settings.pureFocusMode}
        pageZoom={settings.pageZoom}
        autoScrollSpeed={settings.autoScrollSpeed}
        bookSpineSide={bookSpineSide}
        showControlsInFrame={showControlsInFrame}
        hideFooterControls={hideFooterControls}
        onOpenSearch={onOpenSearch}
        onOpenJuz={onOpenJuz}
        onOpenMenu={onOpenMenu}
        onOpenStudio={
          onOpenStudio && pageData.verses[0]
            ? () => onOpenStudio(pageData.verses[0])
            : undefined
        }
        onPrevPage={onPrevPage}
        onNextPage={onNextPage}
        onToggleFocus={onToggleFocus}
        isFullScreen={isFullScreen}
        onToggleFullScreen={onToggleFullScreen}
        activeUnifiedMode={activeUnifiedMode}
        onSelectUnifiedMode={onSelectUnifiedMode}
        onCycleAutoScroll={onCycleAutoScroll}
        onZoomIn={onZoomIn}
        onZoomOut={onZoomOut}
        isAudioPlaying={isAudioPlaying}
        onQuickToggleAudio={onQuickToggleAudio}
        onOpenHifz={onOpenHifz}
        compact={compact}
      >
        {isLiveRecite ? (
          <MushafLiveRecitationBar
            theme={theme}
            isRtl={dir === 'rtl'}
            fontFamily={fontOption.fontFamily}
            pageVerses={pageData.verses}
            activeVerse={activeLiveVerse}
            activeIndex={liveVerseIdx}
            totalVersesOnPage={pageData.verses.length}
            masteredVerseKeys={masteredVerseKeys}
            wordStates={liveWordStates}
            liveHeardPreview={liveHeardPreview}
            phase={livePhase}
            micLevel={liveMicLevel}
            recordingSec={liveRecSec}
            auditResult={liveAuditResult}
            selectedWordTip={selectedLiveWordTip}
            onSelectWordTip={setSelectedLiveWordTip}
            onDismissWordTip={() => setSelectedLiveWordTip(null)}
            errorMsg={liveErrorMsg}
            needsStandaloneTab={liveNeedsStandaloneTab}
            peeking={livePeeking}
            autoPlayReciterOnError={autoPlayReciterOnError}
            onToggleAutoPlayReciter={setAutoPlayReciterOnError}
            requireAllGreenToAdvance={requireAllGreenToAdvance}
            onToggleRequireAllGreen={setRequireAllGreenToAdvance}
            canGoNext={liveVerseIdx < pageData.verses.length - 1}
            isNextLocked={isNextLiveLocked}
            isReciterPlaying={singleAyahPlaying || isAudioPlaying}
            onStartGuidedTwoStage={handleStartGuidedTwoStage}
            onStartListening={() => void handleStartLiveReciting()}
            onStopAndAudit={() => void handleStopAndAuditLiveRecitation()}
            onResetAyah={handleResetLiveAyah}
            onTogglePeek={() => setLivePeeking((p) => !p)}
            onPlayReciter={handleToggleSingleAyahReciter}
            onPrevAyah={handlePrevLiveAyah}
            onNextAyah={handleNextLiveAyah}
            onJumpToAyahIndex={(idx) => setLiveVerseIdx(idx)}
            onDisableLiveMode={() => {
              stopSingleAyahReciter();
              cleanupLiveVoice(true);
              onDisableHifz?.();
            }}
          />
        ) : settings.layoutStyle === 'study' || settings.viewMode === '2d-study' ? (
          <VerseByVerseView
            pageData={pageData}
            theme={theme}
            fontFamily={fontOption.fontFamily}
            fontSize={computedFontSize}
            lineHeight={computedLineHeight}
            weightVars={weightVars}
            activeVerseKey={activeVerseKey}
            playingVerseKey={playingVerseKey}
            isAudioPlaying={isAudioPlaying}
            bookmarkedKeys={bookmarkedKeys}
            renderVerseText={renderVerseText}
            onSelectVerse={onSelectVerse}
            onPlayVerse={onPlayVerse}
            onToggleBookmark={onToggleBookmark}
            onOpenTafsir={onOpenTafsir}
            onCopyVerse={handleCopyVerse}
            copiedKey={copiedKey}
            onOpenTajweedRules={onOpenTajweedRules}
            onPrevAyah={onPrevAyah}
            onNextAyah={onNextAyah}
            onSwitchToPageView={onSwitchToPageView}
            pendingTafsirSpeechId={pendingTafsirSpeechId}
            onRequestTafsirSpeech={onRequestTafsirSpeech}
          />
        ) : settings.layoutStyle === 'lines' ? (
          renderMadinahLines()
        ) : (
          renderFlowingSections()
        )}

        {!settings.pureFocusMode && (
          <TajweedLegendBar
            theme={theme}
            showTajweedColors={settings.scriptType === 'tajweed'}
            onOpenRules={onOpenTajweedRules}
            onOpenMutashabihat={
              onOpenMutashabihat && pageData.verses[0]
                ? () => onOpenMutashabihat(pageData.verses[0])
                : undefined
            }
          />
        )}

        {settings.showWordMeaningsOnHover && hoveredWord && (
          <div
            dir={dir}
            className="mt-2 px-3 py-1.5 rounded-lg border flex flex-wrap items-center justify-between gap-2 text-xs"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.surfaceBorder,
              color: theme.uiText,
            }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="text-base font-semibold quran-text-render"
                style={{ fontFamily: fontOption.fontFamily, color: theme.accent }}
              >
                {hoveredWord.word.textUthmani}
              </span>
              <span style={{ color: theme.mutedText }}>·</span>
              <span className="truncate" style={{ color: theme.mutedText }}>
                {t.wordImlaeiLabel}:{' '}
                <strong style={{ color: theme.uiText }}>
                  {hoveredWord.word.textImlaei}
                </strong>
              </span>
            </div>
            {onInspectWord && (
              <button
                type="button"
                onClick={() => onInspectWord(hoveredWord.word, hoveredWord.verse)}
                className="px-2 py-0.5 rounded border text-[11px] font-bold cursor-pointer shrink-0"
                style={{ borderColor: theme.goldAccent, color: theme.accent }}
              >
                {t.popoverWordInspector}
              </button>
            )}
          </div>
        )}

      </MushafPageFrame>

      {/* Instant Visible Modal for Imlaei Script & Word-by-Word Breakdown */}
      {imlaeiVerse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55"
          onClick={() => setImlaeiVerse(null)}
        >
          <div
            dir={dir}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[82vh] flex flex-col rounded-2xl border-2 shadow-2xl overflow-hidden"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.goldAccent,
              color: theme.uiText,
            }}
          >
            <div
              className="px-4 py-3 flex items-center justify-between gap-2 border-b shrink-0"
              style={{ borderColor: theme.surfaceBorder, backgroundColor: theme.pageBg }}
            >
              <h3 className="text-sm font-bold" style={{ color: theme.accent }}>
                {t.imlaeiModalTitle} · {t.ayahLabel}{' '}
                {formatNum(imlaeiVerse.verseNumber)}
              </h3>
              <button
                type="button"
                onClick={() => setImlaeiVerse(null)}
                aria-label={t.close}
                className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer"
                style={{ borderColor: theme.surfaceBorder, color: theme.uiText }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <div
                className="p-3 rounded-xl border"
                style={{ backgroundColor: theme.pageBg, borderColor: theme.surfaceBorder }}
              >
                <div className="text-[11px] font-bold mb-1" style={{ color: theme.mutedText }}>
                  {t.wordImlaeiLabel}:
                </div>
                <p
                  dir="rtl"
                  className="text-base sm:text-lg leading-8 font-medium quran-text-render"
                >
                  {stripEndDigits(imlaeiVerse.textImlaei)}
                </p>
              </div>

              {imlaeiVerse.words.filter((w) => w.charTypeName !== 'end').length > 0 && (
                <div>
                  <div className="text-xs font-bold mb-2" style={{ color: theme.accent }}>
                    {t.popoverWordInspector}:
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {imlaeiVerse.words
                      .filter((w) => w.charTypeName !== 'end')
                      .map((w) => (
                        <button
                          key={`${imlaeiVerse.verseKey}-word-${w.position}`}
                          type="button"
                          onClick={() => {
                            if (onInspectWord) {
                              setImlaeiVerse(null);
                              onInspectWord(w, imlaeiVerse);
                            }
                          }}
                          className="p-2 rounded-xl border text-center cursor-pointer transition-transform hover:scale-[1.02]"
                          style={{
                            backgroundColor: theme.pageBg,
                            borderColor: theme.surfaceBorder,
                          }}
                        >
                          <div
                            dir="rtl"
                            className="text-base font-bold quran-text-render"
                            style={{ fontFamily: fontOption.fontFamily, color: theme.inkColor }}
                          >
                            {w.textUthmani}
                          </div>
                          <div
                            dir="rtl"
                            className="text-[11px] mt-0.5 pt-0.5 border-t quran-text-render"
                            style={{ borderColor: theme.surfaceBorder, color: theme.mutedText }}
                          >
                            {w.textImlaei}
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Long-Press Floating Contextual Ayah Action Popover */}
      {popoverVerse && settings.viewMode !== '2d-study' && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="fixed inset-x-0 bottom-24 z-40 flex justify-center px-4 pointer-events-none"
        >
          <div
            dir={dir}
            className="pointer-events-auto w-full max-w-[290px] rounded-2xl border-2 shadow-2xl overflow-hidden"
            style={{
              backgroundColor: theme.surfaceBg,
              borderColor: theme.accent,
              color: theme.uiText,
            }}
          >
            <div
              className="px-3.5 py-2 flex items-center justify-between text-xs font-bold border-b"
              style={{
                backgroundColor: theme.ayahHighlight,
                borderColor: theme.surfaceBorder,
                color: theme.accent,
              }}
            >
              <span>
                {t.surahPrefix}{' '}
                {isAr ? popoverSurah?.nameArabic : popoverSurah?.nameSimple} ·{' '}
                {t.ayahLabel} {formatNum(popoverVerse.verseNumber)}
              </span>
              <button
                type="button"
                onClick={onDismissPopover}
                aria-label={t.close}
                className="p-0.5 rounded cursor-pointer"
                style={{ color: theme.mutedText }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div
              className="divide-y text-xs sm:text-sm font-medium"
              style={{ borderColor: theme.surfaceBorder }}
            >
              <button
                type="button"
                onClick={() => {
                  onOpenTafsir(popoverVerse);
                  onDismissPopover();
                }}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
              >
                <span>{t.popoverTafsir}</span>
                <BookOpen className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setImlaeiVerse(popoverVerse);
                  onDismissPopover();
                }}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
              >
                <span>{t.popoverImlaei}</span>
                <FileText className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
              </button>

              {onInspectWord && popoverVerse.words.filter((w) => w.charTypeName !== 'end').length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const firstW = popoverVerse.words.find((w) => w.charTypeName !== 'end');
                    onDismissPopover();
                    if (firstW) onInspectWord(firstW, popoverVerse);
                  }}
                  className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
                >
                  <span>{t.popoverWordInspector}</span>
                  <Compass className="w-4 h-4 shrink-0" style={{ color: theme.goldAccent }} />
                </button>
              )}

              {onOpenMutashabihat &&
                getMutashabihatForVerse(popoverVerse.verseKey).length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onDismissPopover();
                      onOpenMutashabihat(popoverVerse);
                    }}
                    className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
                  >
                    <span>{t.popoverMutashabihat}</span>
                    <GitCompare className="w-4 h-4 shrink-0" style={{ color: theme.goldAccent }} />
                  </button>
                )}

              {onOpenStudio && (
                <button
                  type="button"
                  onClick={() => {
                    onDismissPopover();
                    onOpenStudio(popoverVerse);
                  }}
                  className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
                >
                  <span>{t.popoverStudio}</span>
                  <Film className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onToggleBookmark(popoverVerse);
                  onDismissPopover();
                }}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
              >
                <span>
                  {isPopoverBookmarked
                    ? t.popoverBookmarkRemove
                    : t.popoverBookmarkAdd}
                </span>
                <Bookmark
                  className="w-4 h-4 shrink-0"
                  style={{
                    color: isPopoverBookmarked ? theme.goldAccent : theme.accent,
                  }}
                  fill={isPopoverBookmarked ? 'currentColor' : 'none'}
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  onPlayVerse(popoverVerse);
                  onDismissPopover();
                }}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
              >
                <span>{t.popoverPlay}</span>
                <Play className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
              </button>

              <button
                type="button"
                onClick={() => {
                  handleCopyVerse(popoverVerse);
                  onDismissPopover();
                }}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
              >
                <span>
                  {copiedKey === popoverVerse.verseKey
                    ? t.popoverCopied
                    : t.popoverCopy}
                </span>
                <Share2 className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
              </button>

              {onOpenHifz && (
                <button
                  type="button"
                  onClick={() => {
                    onDismissPopover();
                    onOpenHifz();
                  }}
                  className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
                >
                  <span>{isAr ? 'التحفيظ والتسميع' : 'Memorization'}</span>
                  <GraduationCap className="w-4 h-4 shrink-0" style={{ color: theme.goldAccent }} />
                </button>
              )}

              {onOpenMenu && (
                <button
                  type="button"
                  onClick={() => {
                    onDismissPopover();
                    onOpenMenu();
                  }}
                  className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-start hover:opacity-80 cursor-pointer"
                >
                  <span>{t.settingsTitle}</span>
                  <Settings className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
