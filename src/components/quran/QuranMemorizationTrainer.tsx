import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  BellOff,
  CalendarClock,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  Mic,
  Play,
  Repeat,
  RotateCcw,
  Shuffle,
  Award,
  Square,
  Trophy,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QURAN_SURAHS } from '../../data/quranSurahRegistry';
import type { AppLocale } from '../../i18n/languages';
import {
  loadWorshipPrefs,
  playBeadTick,
  playCompletionChime,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';
import {
  scoreQuranRecitation,
  TAJWEED_RULES,
  type ItqanRecitationScore,
  type WordRecitationResult,
} from '../../lib/itqanRecitationScorer';
import { transcribeBlobWithClientWhisper } from '../../lib/clientWhisperFallback';

export const HIFZ_PROGRESS_STORAGE_KEY = 'zahed_hifz_progress_v1';

export const SPACED_INTERVAL_DAYS = [1, 3, 7, 14, 30] as const;

export interface HifzSpacedRecord {
  surah: number;
  ayah: number;
  stage: number; // 0 -> +1d, 1 -> +3d, 2 -> +7d, 3 -> +14d, 4+ -> +30d
  lastReviewedAt: string; // YYYY-MM-DD
  nextReviewAt: string; // YYYY-MM-DD
}

export interface HifzProgressState {
  reviewedKeys: string[]; // "surah:ayah"
  reviewedByDay: Record<string, number>; // YYYY-MM-DD -> count
  reviewRecords?: Record<string, HifzSpacedRecord>;
  remindersEnabled?: boolean;
}

function formatDayKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDaysToDayKey(base: Date, days: number): string {
  const copy = new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
  return formatDayKey(copy);
}

export function loadHifzProgress(): HifzProgressState {
  try {
    const raw = localStorage.getItem(HIFZ_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return { reviewedKeys: [], reviewedByDay: {}, reviewRecords: {}, remindersEnabled: true };
    }
    const parsed = JSON.parse(raw) as Partial<HifzProgressState>;
    const reviewedKeys = Array.isArray(parsed.reviewedKeys)
      ? parsed.reviewedKeys.filter((x): x is string => typeof x === 'string')
      : [];
    const reviewRecords: Record<string, HifzSpacedRecord> =
      parsed.reviewRecords && typeof parsed.reviewRecords === 'object'
        ? (parsed.reviewRecords as Record<string, HifzSpacedRecord>)
        : {};
    return {
      reviewedKeys,
      reviewedByDay:
        parsed.reviewedByDay && typeof parsed.reviewedByDay === 'object'
          ? (parsed.reviewedByDay as Record<string, number>)
          : {},
      reviewRecords,
      remindersEnabled: parsed.remindersEnabled !== false,
    };
  } catch {
    return { reviewedKeys: [], reviewedByDay: {}, reviewRecords: {}, remindersEnabled: true };
  }
}

function persistHifzProgress(next: HifzProgressState): void {
  try {
    localStorage.setItem(HIFZ_PROGRESS_STORAGE_KEY, JSON.stringify(next));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:hifz-changed', { detail: next }));
    }
  } catch {
    // ignore
  }
}

export function toggleHifzRemindersEnabled(enabled: boolean): HifzProgressState {
  const prev = loadHifzProgress();
  const next: HifzProgressState = { ...prev, remindersEnabled: enabled };
  persistHifzProgress(next);
  return next;
}

export function getDueHifzReviews(
  state?: HifzProgressState,
  now: Date = new Date()
): HifzSpacedRecord[] {
  const current = state || loadHifzProgress();
  const todayKey = formatDayKey(now);
  const records = current.reviewRecords || {};
  return Object.values(records)
    .filter((rec) => rec && rec.nextReviewAt <= todayKey)
    .sort((a, b) => a.nextReviewAt.localeCompare(b.nextReviewAt));
}

export function markAyahReviewed(
  surahNumber: number,
  ayahNumber: number,
  quality: 'mastered' | 'needs_practice' = 'mastered'
): HifzProgressState {
  const prev = loadHifzProgress();
  const key = `${surahNumber}:${ayahNumber}`;
  const now = new Date();
  const today = formatDayKey(now);
  const exists = prev.reviewedKeys.includes(key);
  const nextKeys = exists ? prev.reviewedKeys : [...prev.reviewedKeys, key];

  const prevRecords = prev.reviewRecords || {};
  const existingRec = prevRecords[key];
  let nextStage = 0;
  if (quality === 'needs_practice') {
    nextStage = 0;
  } else if (existingRec) {
    // Advance spaced-repetition stage (1d -> 3d -> 7d -> 14d -> 30d)
    nextStage = Math.min(SPACED_INTERVAL_DAYS.length - 1, existingRec.stage + 1);
  } else {
    nextStage = 1; // First mastery schedules 3-day spaced check!
  }

  const intervalDays = SPACED_INTERVAL_DAYS[nextStage];
  const nextReviewAt = addDaysToDayKey(now, intervalDays);

  const countIncrement = !exists || (existingRec && existingRec.lastReviewedAt !== today) ? 1 : 0;
  const nextByDay = {
    ...prev.reviewedByDay,
    [today]: (prev.reviewedByDay[today] || 0) + countIncrement,
  };

  const next: HifzProgressState = {
    reviewedKeys: nextKeys,
    reviewedByDay: nextByDay,
    reviewRecords: {
      ...prevRecords,
      [key]: {
        surah: surahNumber,
        ayah: ayahNumber,
        stage: nextStage,
        lastReviewedAt: today,
        nextReviewAt,
      },
    },
    remindersEnabled: prev.remindersEnabled !== false,
  };
  persistHifzProgress(next);
  return next;
}

type HideMode = 'random_easy' | 'random_medium' | 'random_hard' | 'opening_only';

interface HifzCopy {
  title: string;
  subtitle: string;
  modeEasy: string;
  modeMedium: string;
  modeHard: string;
  modeOpening: string;
  revealNextWord: string;
  revealAll: string;
  hideAgain: string;
  shuffle: string;
  repeatLabel: string;
  stopRepeat: string;
  repeatProgress: (cur: number, target: number) => string;
  markReviewed: string;
  reviewedDone: string;
  totalReviewed: (n: number) => string;
  tapBlankHint: string;
}

const HIFZ_COPY: Record<AppLocale, HifzCopy> = {
  ar: {
    title: 'مدرّب حفظ ومراجعة القرآن الكريم (إخفاء الكلمات)',
    subtitle: 'اختبر حفظك بإخفاء كلمات من الآية واضغط على أي فراغ لكشفه كلمةً بكلمة، أو كرّر التلاوة للتثبيت.',
    modeEasy: 'خفيف (٣٥٪)',
    modeMedium: 'متوسط (٦٠٪)',
    modeHard: 'متقدم (٨٥٪)',
    modeOpening: 'بداية الآية فقط',
    revealNextWord: 'كشف الكلمة التالية',
    revealAll: 'إظهار الآية كاملة',
    hideAgain: 'إعادة الإخفاء',
    shuffle: 'إخفاء جديد',
    repeatLabel: 'تكرار التلاوة للتثبيت',
    stopRepeat: 'إيقاف التكرار',
    repeatProgress: (c, t) => `التكرار ${c} من ${t}`,
    markReviewed: 'أتممت مراجعة هذه الآية ✓',
    reviewedDone: 'تمت مراجعة الآية ✓',
    totalReviewed: (n) => `إجمالي الآيات المُراجَعة: ${n}`,
    tapBlankHint: 'اضغط على أي فراغ ذهبي لكشف الكلمة المخفية',
  },
  en: {
    title: 'Quran Memorization & Word-Hide Revision Trainer',
    subtitle: 'Test your memorization by hiding words, tap any blank slot to reveal word-by-word, or loop recitation.',
    modeEasy: 'Light (35%)',
    modeMedium: 'Medium (60%)',
    modeHard: 'Advanced (85%)',
    modeOpening: 'Opening Words Only',
    revealNextWord: 'Reveal Next Word',
    revealAll: 'Reveal Full Verse',
    hideAgain: 'Hide Again',
    shuffle: 'Shuffle Blanks',
    repeatLabel: 'Loop Recitation',
    stopRepeat: 'Stop Loop',
    repeatProgress: (c, t) => `Repeat ${c} of ${t}`,
    markReviewed: 'Mark Verse Reviewed ✓',
    reviewedDone: 'Verse Reviewed ✓',
    totalReviewed: (n) => `Total verses reviewed: ${n}`,
    tapBlankHint: 'Tap any golden blank slot to reveal the hidden word',
  },
  es: {
    title: 'Entrenador de Memorización del Corán (Palabras Ocultas)',
    subtitle: 'Pon a prueba tu memorización ocultando palabras o repitiendo la recitación.',
    modeEasy: 'Suave (35%)',
    modeMedium: 'Medio (60%)',
    modeHard: 'Avanzado (85%)',
    modeOpening: 'Solo inicio del versículo',
    revealNextWord: 'Mostrar siguiente palabra',
    revealAll: 'Mostrar versículo completo',
    hideAgain: 'Ocultar de nuevo',
    shuffle: 'Mezclar huecos',
    repeatLabel: 'Repetir recitación',
    stopRepeat: 'Detener repetición',
    repeatProgress: (c, t) => `Repetición ${c} de ${t}`,
    markReviewed: 'Marcar versículo repasado ✓',
    reviewedDone: 'Versículo repasado ✓',
    totalReviewed: (n) => `Total de versículos repasados: ${n}`,
    tapBlankHint: 'Toca cualquier espacio dorado para revelar la palabra oculta',
  },
  fr: {
    title: 'Entraîneur de Mémorisation du Coran (Mots Masqués)',
    subtitle: 'Testez votre mémorisation en masquant des mots ou en répétant la récitation.',
    modeEasy: 'Léger (35%)',
    modeMedium: 'Moyen (60%)',
    modeHard: 'Avancé (85%)',
    modeOpening: 'Début seulement',
    revealNextWord: 'Révéler le mot suivant',
    revealAll: 'Tout afficher',
    hideAgain: 'Masquer à nouveau',
    shuffle: 'Mélanger',
    repeatLabel: 'Répéter la récitation',
    stopRepeat: 'Arrêter',
    repeatProgress: (c, t) => `Répétition ${c}/${t}`,
    markReviewed: 'Marquer comme révisé ✓',
    reviewedDone: 'Verset révisé ✓',
    totalReviewed: (n) => `Versets révisés : ${n}`,
    tapBlankHint: 'Touchez une case dorée pour révéler le mot',
  },
  nl: {
    title: 'Koran Memorisatie & Woordverberg-Trainer',
    subtitle: 'Test je geheugen door woorden te verbergen of de recitatie te herhalen.',
    modeEasy: 'Licht (35%)',
    modeMedium: 'Gemiddeld (60%)',
    modeHard: 'Gevorderd (85%)',
    modeOpening: 'Alleen begin',
    revealNextWord: 'Volgend woord tonen',
    revealAll: 'Heel vers tonen',
    hideAgain: 'Opnieuw verbergen',
    shuffle: 'Husselen',
    repeatLabel: 'Herhaal recitatie',
    stopRepeat: 'Stop herhalen',
    repeatProgress: (c, t) => `Herhaling ${c}/${t}`,
    markReviewed: 'Vers gemarkeerd ✓',
    reviewedDone: 'Vers herhaald ✓',
    totalReviewed: (n) => `Herhaalde verzen: ${n}`,
    tapBlankHint: 'Tik op een gouden vak om het woord te onthullen',
  },
  de: {
    title: 'Koran-Auswendiglern-Trainer (Wort-Ausblendung)',
    subtitle: 'Prüfe dein Auswendiglernen durch Ausblenden von Wörtern oder Wiederholung der Rezitation.',
    modeEasy: 'Leicht (35%)',
    modeMedium: 'Mittel (60%)',
    modeHard: 'Stark (85%)',
    modeOpening: 'Nur Versanfang',
    revealNextWord: 'Nächstes Wort zeigen',
    revealAll: 'Ganzen Vers zeigen',
    hideAgain: 'Wieder ausblenden',
    shuffle: 'Neu mischen',
    repeatLabel: 'Rezitation wiederholen',
    stopRepeat: 'Stopp',
    repeatProgress: (c, t) => `Wiederholung ${c}/${t}`,
    markReviewed: 'Vers als geübt markieren ✓',
    reviewedDone: 'Vers geübt ✓',
    totalReviewed: (n) => `Geübte Verse: ${n}`,
    tapBlankHint: 'Tippe auf ein goldenes Feld, um das Wort aufzudecken',
  },
  tr: {
    title: 'Kur’an Ezber ve Kelime Gizleme Eğitmeni',
    subtitle: 'Ayet kelimelerini gizleyerek ezberini test et veya tilaveti tekrarlayarak pekiştir.',
    modeEasy: 'Hafif (%35)',
    modeMedium: 'Orta (%60)',
    modeHard: 'İleri (%85)',
    modeOpening: 'Sadece Başlangıç',
    revealNextWord: 'Sonraki Kelimeyi Aç',
    revealAll: 'Tüm Ayeti Göster',
    hideAgain: 'Tekrar Gizle',
    shuffle: 'Karıştır',
    repeatLabel: 'Tilavet Tekrarı',
    stopRepeat: 'Tekrarı Durdur',
    repeatProgress: (c, t) => `Tekrar ${c}/${t}`,
    markReviewed: 'Bu Ayeti Tekrar Ettim ✓',
    reviewedDone: 'Ayet Tekrar Edildi ✓',
    totalReviewed: (n) => `Tekrar edilen ayet: ${n}`,
    tapBlankHint: 'Gizli kelimeyi görmek için altın kutucuğa dokun',
  },
  id: {
    title: 'Pelatih Hafalan Al-Qur’an (Sembunyikan Kata)',
    subtitle: 'Uji hafalan dengan menyembunyikan kata ayat atau ulangi bacaan murottal.',
    modeEasy: 'Ringan (35%)',
    modeMedium: 'Sedang (60%)',
    modeHard: 'Lanjut (85%)',
    modeOpening: 'Awal Ayat Saja',
    revealNextWord: 'Buka Kata Berikutnya',
    revealAll: 'Tampilkan Penuh',
    hideAgain: 'Sembunyikan Lagi',
    shuffle: 'Acak Kata',
    repeatLabel: 'Ulangi Murottal',
    stopRepeat: 'Hentikan',
    repeatProgress: (c, t) => `Pengulangan ${c}/${t}`,
    markReviewed: 'Tandai Ayat Dihafal ✓',
    reviewedDone: 'Ayat Selesai Diulang ✓',
    totalReviewed: (n) => `Total ayat diulang: ${n}`,
    tapBlankHint: 'Ketuk kotak emas untuk membuka kata yang tersembunyi',
  },
  it: {
    title: 'Allenatore di Memorizzazione del Corano',
    subtitle: 'Metti alla prova la tua memoria nascondendo le parole o ripetendo la recitazione.',
    modeEasy: 'Leggero (35%)',
    modeMedium: 'Medio (60%)',
    modeHard: 'Avanzato (85%)',
    modeOpening: 'Solo inizio',
    revealNextWord: 'Rivela parola successiva',
    revealAll: 'Mostra tutto',
    hideAgain: 'Nascondi di nuovo',
    shuffle: 'Mescola',
    repeatLabel: 'Ripeti recitazione',
    stopRepeat: 'Ferma',
    repeatProgress: (c, t) => `Ripetizione ${c}/${t}`,
    markReviewed: 'Segna come ripassato ✓',
    reviewedDone: 'Versetto ripassato ✓',
    totalReviewed: (n) => `Versetti ripassati: ${n}`,
    tapBlankHint: 'Tocca uno spazio dorato per rivelare la parola',
  },
};

interface QuranMemorizationTrainerProps {
  surahNumber: number;
  ayahNumber: number;
  ayahText: string;
  isAyahPlaying: boolean;
  lastAyahDurationMs?: number;
  onPlayActiveAyah: () => void;
  onStopActiveAyah?: () => void;
  onJumpToAyah?: (surahNumber: number, ayahNumber: number) => void;
  defaultTab?: 'reveal' | 'challenge' | 'voice';
}

export const QuranMemorizationTrainer: React.FC<QuranMemorizationTrainerProps> = ({
  surahNumber,
  ayahNumber,
  ayahText,
  isAyahPlaying,
  lastAyahDurationMs = 4000,
  onPlayActiveAyah,
  onStopActiveAyah,
  onJumpToAyah,
  defaultTab = 'reveal',
}) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const copy = HIFZ_COPY[locale] || HIFZ_COPY.ar;

  const [activeTab, setActiveTab] = useState<'reveal' | 'challenge' | 'voice'>(defaultTab);
  const challengeMode = activeTab === 'challenge';
  const [hideMode, setHideMode] = useState<HideMode>('random_medium');
  const [seed, setSeed] = useState<number>(1);
  const [revealedIndices, setRevealedIndices] = useState<number[]>([]);
  const [challengeWrongIdx, setChallengeWrongIdx] = useState<string | null>(null);
  const [challengeHits, setChallengeHits] = useState<number>(0);
  const [challengeMistakes, setChallengeMistakes] = useState<number>(0);
  const [hifzState, setHifzState] = useState<HifzProgressState>(() => loadHifzProgress());

  // Itqan Free Voice Recitation Check state
  const [voicePhase, setVoicePhase] = useState<'idle' | 'recording' | 'analyzing' | 'result'>('idle');
  const [voiceHideVerse, setVoiceHideVerse] = useState<boolean>(false);
  const [voiceLiveTranscript, setVoiceLiveTranscript] = useState<string>('');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceScore, setVoiceScore] = useState<ItqanRecitationScore | null>(null);
  const [selectedWordTip, setSelectedWordTip] = useState<WordRecitationResult | null>(null);
  const [recordingSec, setRecordingSec] = useState<number>(0);
  const [micLevel, setMicLevel] = useState<number>(0);
  const [voiceNeedsNewTab, setVoiceNeedsNewTab] = useState<boolean>(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const speechRecRef = useRef<{ stop?: () => void } | null>(null);
  const liveTranscriptRef = useRef<string>('');
  const recStartMsRef = useRef<number>(0);
  const recTimerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafLevelRef = useRef<number | null>(null);

  // Audio loop repeat state (1x / 2x / 3x / 4x / 5x / 7x) + Ayah-duration echo pause
  const [repeatTarget, setRepeatTarget] = useState<number>(0);
  const [repeatDone, setRepeatDone] = useState<number>(0);
  const [echoPauseEnabled, setEchoPauseEnabled] = useState<boolean>(true);
  const [echoRemainingSec, setEchoRemainingSec] = useState<number | null>(null);
  const prevPlayingRef = useRef<boolean>(isAyahPlaying);
  const echoTimerRef = useRef<number | null>(null);
  const echoTickRef = useRef<number | null>(null);

  const words = useMemo(
    () => ayahText.trim().split(/\s+/).filter(Boolean),
    [ayahText]
  );

  const cleanupVoiceResources = useCallback(() => {
    if (recTimerRef.current !== null) {
      window.clearInterval(recTimerRef.current);
      recTimerRef.current = null;
    }
    if (rafLevelRef.current !== null) {
      window.cancelAnimationFrame(rafLevelRef.current);
      rafLevelRef.current = null;
    }
    setMicLevel(0);
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    try {
      speechRecRef.current?.stop?.();
    } catch {
      // ignore
    }
    speechRecRef.current = null;
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupVoiceResources();
    };
  }, [cleanupVoiceResources]);

  // Reset reveals, voice score & repeat when switching verse
  useEffect(() => {
    setRevealedIndices([]);
    setChallengeWrongIdx(null);
    setChallengeHits(0);
    setChallengeMistakes(0);
    setRepeatTarget(0);
    setRepeatDone(0);
    setVoicePhase('idle');
    setVoiceScore(null);
    setVoiceLiveTranscript('');
    setVoiceError(null);
    setSelectedWordTip(null);
    liveTranscriptRef.current = '';
    cleanupVoiceResources();
  }, [surahNumber, ayahNumber, cleanupVoiceResources]);

  const startVoiceRecitation = async () => {
    setVoiceError(null);
    setVoiceNeedsNewTab(false);
    setVoiceScore(null);
    setSelectedWordTip(null);
    setVoiceLiveTranscript('');
    liveTranscriptRef.current = '';
    recordedChunksRef.current = [];
    setRecordingSec(0);
    setMicLevel(0);

    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    const startSpeechRecognitionSafe = (): boolean => {
      if (!SpeechRecognitionCtor) return false;
      try {
        const sr = new SpeechRecognitionCtor() as {
          lang: string;
          continuous: boolean;
          interimResults: boolean;
          onresult: ((e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
          onerror: (() => void) | null;
          start: () => void;
          stop: () => void;
        };
        sr.lang = 'ar-SA';
        sr.continuous = true;
        sr.interimResults = true;
        sr.onresult = (event) => {
          const parts: string[] = [];
          for (let i = 0; i < event.results.length; i++) {
            const seg = event.results[i]?.[0]?.transcript;
            if (seg) parts.push(seg.trim());
          }
          const joined = parts.join(' ').trim();
          liveTranscriptRef.current = joined;
          setVoiceLiveTranscript(joined);
        };
        sr.onerror = () => {
          // Silently handled — recorded audio fallback remains active
        };
        sr.start();
        speechRecRef.current = sr;
        return true;
      } catch {
        return false;
      }
    };

    const inIframe = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();

    let stream: MediaStream | null = null;
    try {
      if (navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function') {
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true,
            },
          });
        } catch (constraintErr) {
          const errName = (constraintErr as { name?: string })?.name || '';
          if (errName === 'OverconstrainedError' || errName === 'TypeError') {
            stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          } else {
            throw constraintErr;
          }
        }
      } else if (!SpeechRecognitionCtor) {
        setVoiceNeedsNewTab(inIframe);
        setVoiceError(
          isAr
            ? 'المتصفح الحالي لا يتيح الوصول للميكروفون في هذا العرض. افتح الموقع في Chrome أو Safari الحديث على HTTPS.'
            : 'Microphone access is unavailable in this view. Open the site in Chrome or Safari over HTTPS.'
        );
        return;
      }
    } catch (err) {
      cleanupVoiceResources();
      setVoicePhase('idle');
      const errName = (err as { name?: string })?.name || '';
      const errMsg = (err as { message?: string })?.message || '';

      if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
        setVoiceError(
          isAr
            ? 'لم يتم العثور على ميكروفون متصل بهذا الجهاز. تأكد من توصيل الميكروفون ثم أعد المحاولة.'
            : 'No microphone was detected on this device.'
        );
        return;
      }

      if (errName === 'NotReadableError' || errName === 'TrackStartError' || errName === 'AbortError') {
        setVoiceError(
          isAr
            ? 'الميكروفون مستخدم حالياً في تطبيق أو تبويب آخر (مثل مكالمة أو مسجّل صوت). أغلقه ثم جرّب مرة أخرى.'
            : 'Your microphone is busy in another app or tab. Close it and try again.'
        );
        return;
      }

      if (
        errName === 'NotAllowedError' ||
        errName === 'PermissionDeniedError' ||
        errName === 'SecurityError' ||
        /permission|denied|policy|not allowed/i.test(errMsg)
      ) {
        setVoiceNeedsNewTab(inIframe);
        setVoiceError(
          inIframe
            ? isAr
              ? 'إطار المعاينة المدمج يمنع الميكروفون حتى لو منحت الإذن للمتصفح. اضغط «فتح في نافذة مستقلة» بالأسفل وسيعمل التسجيل فوراً.'
              : 'The embedded preview frame blocks the microphone even when granted. Open in a standalone tab below to record immediately.'
            : isAr
              ? 'المتصفح ما زال يحجب الميكروفون لهذا الموقع — اضغط على أيقونة القفل/الإعدادات بجانب عنوان الموقع بالأعلى، غيّر الميكروفون إلى «سماح»، ثم أعد تحميل الصفحة.'
              : 'Your browser is still blocking the microphone for this site. Tap the lock/site-settings icon in the address bar, set Microphone to Allow, then reload.'
        );
        return;
      }

      // If getUserMedia threw an unexpected error, try pure SpeechRecognition fallback before failing
      if (startSpeechRecognitionSafe()) {
        recStartMsRef.current = Date.now();
        setVoicePhase('recording');
        recTimerRef.current = window.setInterval(() => {
          setRecordingSec(Math.floor((Date.now() - recStartMsRef.current) / 1000));
        }, 300);
        return;
      }

      setVoiceError(
        isAr
          ? `تعذّر بدء التسجيل الصوتي (${errName || 'خطأ غير متوقع'}). أعد تحميل الصفحة وجرّب مرة أخرى.`
          : `Could not start voice recording (${errName || 'unexpected error'}). Reload and try again.`
      );
      return;
    }

    if (stream) {
      mediaStreamRef.current = stream;

      // Live microphone input level meter so the user immediately sees voice capture working
      try {
        const AudioCtxCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtxCtor) {
          const ctx = new AudioCtxCtor();
          if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
          }
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          source.connect(analyser);
          audioCtxRef.current = ctx;
          const dataArr = new Uint8Array(analyser.frequencyBinCount);
          const pumpLevel = () => {
            if (!audioCtxRef.current) return;
            analyser.getByteTimeDomainData(dataArr);
            let sumSq = 0;
            for (let i = 0; i < dataArr.length; i++) {
              const v = (dataArr[i] - 128) / 128;
              sumSq += v * v;
            }
            const rms = Math.sqrt(sumSq / dataArr.length);
            setMicLevel(Math.min(100, Math.round(rms * 380)));
            rafLevelRef.current = window.requestAnimationFrame(pumpLevel);
          };
          rafLevelRef.current = window.requestAnimationFrame(pumpLevel);
        }
      } catch {
        // Non-fatal: meter is optional
      }

      // Isolated MediaRecorder initialization with safe fallback (never triggers fake permission error)
      if (typeof MediaRecorder !== 'undefined') {
        const mimeCandidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
        const supportedMime = mimeCandidates.find((m) => {
          try {
            return MediaRecorder.isTypeSupported?.(m);
          } catch {
            return false;
          }
        });
        try {
          const recorder = supportedMime
            ? new MediaRecorder(stream, { mimeType: supportedMime })
            : new MediaRecorder(stream);
          recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) {
              recordedChunksRef.current.push(ev.data);
            }
          };
          mediaRecorderRef.current = recorder;
          try {
            recorder.start(250);
          } catch {
            recorder.start();
          }
        } catch {
          mediaRecorderRef.current = null;
        }
      }
    }

    // Parallel browser Arabic SpeechRecognition for instant live transcript preview & zero-latency scoring
    startSpeechRecognitionSafe();

    recStartMsRef.current = Date.now();
    setVoicePhase('recording');
    recTimerRef.current = window.setInterval(() => {
      setRecordingSec(Math.floor((Date.now() - recStartMsRef.current) / 1000));
    }, 300);
  };

  const stopAndScoreVoiceRecitation = async () => {
    const durationSec = Math.max(0.8, (Date.now() - recStartMsRef.current) / 1000);
    setVoicePhase('analyzing');

    try {
      speechRecRef.current?.stop?.();
    } catch {
      // ignore
    }

    const recorder = mediaRecorderRef.current;
    const blobPromise = new Promise<Blob | null>((resolve) => {
      if (!recorder || recorder.state === 'inactive') {
        const b = recordedChunksRef.current.length
          ? new Blob(recordedChunksRef.current, { type: recorder?.mimeType || 'audio/webm' })
          : null;
        resolve(b);
        return;
      }
      recorder.onstop = () => {
        const b = recordedChunksRef.current.length
          ? new Blob(recordedChunksRef.current, { type: recorder.mimeType || 'audio/webm' })
          : null;
        resolve(b);
      };
      try {
        recorder.stop();
      } catch {
        resolve(null);
      }
    });

    const audioBlob = await blobPromise;
    cleanupVoiceResources();

    let finalTranscript = liveTranscriptRef.current.trim();

    // Send recorded audio to lightweight server endpoint or fallback seamlessly to runtime CDN Whisper
    if (audioBlob && audioBlob.size > 400) {
      let needClientWhisper = false;
      try {
        const res = await fetch('/api/verify-recitation', {
          method: 'POST',
          headers: { 'Content-Type': audioBlob.type || 'audio/webm' },
          body: audioBlob,
        });
        if (res.ok) {
          const data = (await res.json()) as {
            ok?: boolean;
            transcript?: string;
            useClientAsr?: boolean;
          };
          if (data.ok && typeof data.transcript === 'string' && data.transcript.trim().length > 0) {
            const serverText = data.transcript.trim();
            if (!finalTranscript || serverText.length >= finalTranscript.length * 0.6) {
              finalTranscript = serverText;
            }
          } else if (data.useClientAsr && !finalTranscript) {
            needClientWhisper = true;
          }
        } else if (!finalTranscript) {
          needClientWhisper = true;
        }
      } catch {
        if (!finalTranscript) needClientWhisper = true;
      }

      if (needClientWhisper && !finalTranscript) {
        try {
          const clientText = await transcribeBlobWithClientWhisper(audioBlob);
          if (clientText) finalTranscript = clientText;
        } catch {
          // ignore if offline or CDN blocked
        }
      }
    }

    const scored = scoreQuranRecitation(ayahText, finalTranscript, durationSec);
    setVoiceScore(scored);
    setVoicePhase('result');

    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    if (scored.overall >= 80) {
      if (prefs.soundEnabled) playCompletionChime();
      triggerGentleVibration(prefs.vibrateEnabled, [20, 40, 20]);
    } else if (prefs.soundEnabled) {
      playBeadTick('soft');
    }
  };

  const clearEchoTimers = useCallback(() => {
    if (echoTimerRef.current !== null) {
      window.clearTimeout(echoTimerRef.current);
      echoTimerRef.current = null;
    }
    if (echoTickRef.current !== null) {
      window.clearInterval(echoTickRef.current);
      echoTickRef.current = null;
    }
    setEchoRemainingSec(null);
  }, []);

  // Reset active repeat loop cleanly whenever verse changes
  useEffect(() => {
    clearEchoTimers();
    setRepeatTarget(0);
    setRepeatDone(0);
  }, [surahNumber, ayahNumber, clearEchoTimers]);

  useEffect(() => clearEchoTimers, [clearEchoTimers]);

  // Trigger next repeat cycle cleanly with an ayah-duration echo pause for student recitation
  useEffect(() => {
    const wasPlaying = prevPlayingRef.current;
    prevPlayingRef.current = isAyahPlaying;

    if (wasPlaying && !isAyahPlaying && repeatTarget > 0) {
      const waitMs = echoPauseEnabled
        ? Math.max(1800, Math.min(30000, Math.round(lastAyahDurationMs || 4000)))
        : 600;

      if (repeatDone < repeatTarget) {
        clearEchoTimers();
        if (echoPauseEnabled) {
          const endAt = Date.now() + waitMs;
          setEchoRemainingSec(Math.max(1, Math.ceil(waitMs / 1000)));
          echoTickRef.current = window.setInterval(() => {
            const rem = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
            setEchoRemainingSec(rem > 0 ? rem : null);
          }, 250);
        }
        echoTimerRef.current = window.setTimeout(() => {
          clearEchoTimers();
          setRepeatDone((prev) => prev + 1);
          onPlayActiveAyah();
        }, waitMs);
      } else {
        // Final echo pause after the last repetition so learner finishes reciting aloud
        clearEchoTimers();
        if (echoPauseEnabled) {
          const endAt = Date.now() + waitMs;
          setEchoRemainingSec(Math.max(1, Math.ceil(waitMs / 1000)));
          echoTickRef.current = window.setInterval(() => {
            const rem = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
            setEchoRemainingSec(rem > 0 ? rem : null);
          }, 250);
          echoTimerRef.current = window.setTimeout(() => {
            clearEchoTimers();
            setRepeatTarget(0);
            setRepeatDone(0);
          }, waitMs);
        } else {
          setRepeatTarget(0);
          setRepeatDone(0);
        }
      }
    }
  }, [
    isAyahPlaying,
    repeatTarget,
    repeatDone,
    echoPauseEnabled,
    lastAyahDurationMs,
    onPlayActiveAyah,
    clearEchoTimers,
  ]);

  // Compute which word indices are hidden for the current mode & seed
  const hiddenSet = useMemo(() => {
    const set = new Set<number>();
    if (words.length <= 1) return set;

    if (hideMode === 'opening_only') {
      const keepCount = words.length <= 3 ? 1 : 2;
      for (let i = keepCount; i < words.length; i++) set.add(i);
      return set;
    }

    const ratio = hideMode === 'random_easy' ? 0.35 : hideMode === 'random_medium' ? 0.6 : 0.85;
    const targetCount = Math.max(1, Math.round(words.length * ratio));

    // Deterministic seeded order so UI stays stable until Shuffle is tapped
    const scored = words.map((_, idx) => {
      const hash = ((idx + 1) * 2654435761 + seed * 1013904223 + surahNumber * 31 + ayahNumber * 17) >>> 0;
      return { idx, hash };
    });
    scored.sort((a, b) => a.hash - b.hash);
    for (let i = 0; i < Math.min(targetCount, scored.length); i++) {
      set.add(scored[i].idx);
    }
    return set;
  }, [words, hideMode, seed, surahNumber, ayahNumber]);

  const unrevealedHiddenIndices = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < words.length; i++) {
      if (hiddenSet.has(i) && !revealedIndices.includes(i)) {
        arr.push(i);
      }
    }
    return arr;
  }, [words.length, hiddenSet, revealedIndices]);

  const revealIndex = (idx: number) => {
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    if (prefs.soundEnabled) playBeadTick('soft');
    triggerGentleVibration(prefs.vibrateEnabled, 12);
    setRevealedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const revealNextWord = () => {
    if (unrevealedHiddenIndices.length === 0) return;
    revealIndex(unrevealedHiddenIndices[0]);
  };

  // Build 4 smart word options for the next unrevealed blank in Challenge Mode
  const activeBlankIdx = unrevealedHiddenIndices.length > 0 ? unrevealedHiddenIndices[0] : null;
  const challengeChoices = useMemo(() => {
    if (activeBlankIdx === null) return [];
    const correctWord = words[activeBlankIdx];
    const fallbackPool = ['اللَّهِ', 'رَبِّ', 'الْعَالَمِينَ', 'الرَّحْمَٰنِ', 'الْمُسْتَقِيمَ', 'الْحَمْدُ', 'إِيَّاكَ', 'نَعْبُدُ', 'يَوْمِ', 'الدِّينِ'];
    const distractorCandidates = Array.from(
      new Set([...words.filter((w) => w !== correctWord), ...fallbackPool.filter((w) => w !== correctWord)])
    );
    const picked: string[] = [correctWord];
    let step = (activeBlankIdx * 7 + seed * 3 + ayahNumber) % Math.max(1, distractorCandidates.length);
    for (let i = 0; i < distractorCandidates.length && picked.length < 4; i++) {
      const candidate = distractorCandidates[(step + i) % distractorCandidates.length];
      if (!picked.includes(candidate)) picked.push(candidate);
    }
    return picked
      .map((w, i) => ({
        w,
        order: ((i + 1) * 1103515245 + activeBlankIdx * 12345 + seed * 97) >>> 0,
      }))
      .sort((a, b) => a.order - b.order)
      .map((x) => x.w);
  }, [activeBlankIdx, words, seed, ayahNumber]);

  const handlePickChallengeWord = (pickedWord: string) => {
    if (activeBlankIdx === null) return;
    const correctWord = words[activeBlankIdx];
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    if (pickedWord === correctWord) {
      setChallengeWrongIdx(null);
      setChallengeHits((c) => c + 1);
      const nextRevealed = [...revealedIndices, activeBlankIdx];
      setRevealedIndices(nextRevealed);
      if (nextRevealed.length >= hiddenSet.size) {
        if (prefs.soundEnabled) playCompletionChime();
        triggerGentleVibration(prefs.vibrateEnabled, [20, 40, 20]);
      } else {
        if (prefs.soundEnabled) playBeadTick('bead');
        triggerGentleVibration(prefs.vibrateEnabled, 14);
      }
    } else {
      setChallengeMistakes((m) => m + 1);
      setChallengeWrongIdx(pickedWord);
      triggerGentleVibration(prefs.vibrateEnabled, [35, 25, 35]);
    }
  };

  const startRepeatLoop = (times: number) => {
    clearEchoTimers();
    setRepeatTarget(times);
    setRepeatDone(1);
    if (!isAyahPlaying) {
      onPlayActiveAyah();
    }
  };

  const verseKey = `${surahNumber}:${ayahNumber}`;
  const isReviewed = hifzState.reviewedKeys.includes(verseKey);
  const activeRecord = hifzState.reviewRecords?.[verseKey] || null;
  const dueReviews = useMemo(() => getDueHifzReviews(hifzState), [hifzState]);
  const remindersEnabled = hifzState.remindersEnabled !== false;

  const handleMarkReviewed = (quality: 'mastered' | 'needs_practice' = 'mastered') => {
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    if (prefs.soundEnabled) {
      if (quality === 'mastered') playCompletionChime();
      else playBeadTick('soft');
    }
    triggerGentleVibration(prefs.vibrateEnabled, quality === 'mastered' ? [20, 40, 20] : 14);
    const updated = markAyahReviewed(surahNumber, ayahNumber, quality);
    setHifzState(updated);
  };

  const handleToggleReminders = () => {
    const updated = toggleHifzRemindersEnabled(!remindersEnabled);
    setHifzState(updated);
  };

  return (
    <div className="rounded-2xl border border-[var(--zahed-gold)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>{copy.title}</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">{copy.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleReminders}
            className={`min-h-[34px] px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              remindersEnabled
                ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)]'
            }`}
          >
            {remindersEnabled ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
            <span>
              {isAr
                ? remindersEnabled
                  ? 'تذكير المراجعة: مفعّل'
                  : 'تذكير المراجعة: متوقف'
                : remindersEnabled
                  ? 'Review Alerts: On'
                  : 'Review Alerts: Off'}
            </span>
          </button>
          <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
            {copy.totalReviewed(hifzState.reviewedKeys.length)}
          </span>
        </div>
      </div>

      {/* Spaced Repetition Smart Due-Review Queue (1d -> 3d -> 7d -> 14d -> 30d) */}
      {dueReviews.length > 0 && (
        <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/90 p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <CalendarClock className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? `مراجعات الحفظ المستحقة اليوم (${dueReviews.length})`
                  : `Due Spaced-Repetition Reviews Today (${dueReviews.length})`}
              </span>
            </span>
            <span className="text-[11px] text-[var(--text-muted)]">
              {isAr ? 'نظام التثبيت: ١ · ٣ · ٧ · ١٤ · ٣٠ يوماً' : 'Intervals: 1 · 3 · 7 · 14 · 30d'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {dueReviews.slice(0, 6).map((rec) => {
              const sMeta = QURAN_SURAHS.find((s) => s.number === rec.surah);
              const label = isAr
                ? `${sMeta?.nameAr || `سورة ${rec.surah}`} : ${rec.ayah}`
                : `${sMeta?.nameEn || `Surah ${rec.surah}`} : ${rec.ayah}`;
              const isCurrent = rec.surah === surahNumber && rec.ayah === ayahNumber;
              return (
                <button
                  key={`${rec.surah}:${rec.ayah}`}
                  type="button"
                  onClick={() => onJumpToAyah?.(rec.surah, rec.ayah)}
                  className={`min-h-[34px] px-2.5 rounded-lg border text-xs font-bold tabular-nums cursor-pointer transition-colors ${
                    isCurrent
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode Switcher: Tap-to-Reveal | Missing-Word Challenge | Itqan Free Voice Recitation Check */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--bg-canvas)] border border-[var(--accent-gold-line)]">
        <button
          type="button"
          onClick={() => {
            setActiveTab('voice');
            setChallengeWrongIdx(null);
          }}
          className={`min-h-[40px] px-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeTab === 'voice'
              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Mic className="w-3.5 h-3.5 shrink-0" />
          <span>{isAr ? 'التسميع الصوتي' : 'Voice Check'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('reveal');
            setChallengeWrongIdx(null);
          }}
          className={`min-h-[40px] px-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeTab === 'reveal'
              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Eye className="w-3.5 h-3.5 shrink-0" />
          <span>{isAr ? 'كشف الكلمات' : 'Tap to Reveal'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('challenge');
            setRevealedIndices([]);
            setChallengeHits(0);
            setChallengeMistakes(0);
            setChallengeWrongIdx(null);
          }}
          className={`min-h-[40px] px-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeTab === 'challenge'
              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Trophy className="w-3.5 h-3.5 shrink-0" />
          <span>{isAr ? 'تحدّي الكلمة المخفية' : 'Word Challenge'}</span>
        </button>
      </div>

      {activeTab === 'voice' ? (
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/80 p-4 sm:p-5 space-y-4">
          {/* Reference Ayah Display (Optionally Hidden for Blind Recitation Test!) */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {isAr
                ? 'تسميع صوتي مجاني ١٠٠٪ بتقييم الكلمات والمخارج وأحكام التجويد'
                : '100% Free Voice Recitation Check (Words, Articulation & Tajweed)'}
            </span>
            <button
              type="button"
              onClick={() => setVoiceHideVerse((v) => !v)}
              className="h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              {voiceHideVerse ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>
                {voiceHideVerse
                  ? isAr
                    ? 'إظهار الآية'
                    : 'Show Verse'
                  : isAr
                    ? 'إخفاء الآية للتسميع غيباً'
                    : 'Hide Verse (Recite from Memory)'}
              </span>
            </button>
          </div>

          <div
            dir="rtl"
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-center"
          >
            {voiceHideVerse && voicePhase !== 'result' ? (
              <p className="text-sm text-[var(--text-secondary)] py-3">
                {isAr
                  ? 'الآية مخفية الآن لاختبار الحفظ غيباً — ابدأ التسميع بصوتك وستظهر نتيجتك كلمة بكلمة.'
                  : 'Verse hidden for blind recitation — start reciting and your word-by-word score will appear.'}
              </p>
            ) : voicePhase === 'result' && voiceScore ? (
              <div className="space-y-3">
                <div className="font-scripture text-2xl sm:text-3xl leading-[2.4] flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
                  {voiceScore.wordResults.map((wr) => {
                    const toneCls =
                      wr.status === 'correct'
                        ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border-emerald-500/45'
                        : wr.status === 'close'
                          ? 'bg-amber-500/20 text-amber-900 dark:text-amber-200 border-amber-500/50'
                          : 'bg-rose-500/15 text-rose-800 dark:text-rose-200 border-rose-500/45';
                    const isSelected = selectedWordTip?.index === wr.index;
                    return (
                      <button
                        key={wr.index}
                        type="button"
                        onClick={() => setSelectedWordTip(wr)}
                        className={`px-2 py-0.5 rounded-lg border transition-all cursor-pointer ${toneCls} ${
                          isSelected ? 'ring-2 ring-[var(--zahed-gold)] scale-105' : ''
                        }`}
                      >
                        {wr.expectedWord}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-[var(--text-muted)] font-sans">
                  {isAr
                    ? 'اضغط على أي كلمة لمعرفة درجة ضبطها وأحكام التجويد فيها (أخضر: متقن · أصفر: قريب · أحمر: أعد قراءتها)'
                    : 'Tap any word for accuracy & Tajweed guidance (Green: Accurate · Amber: Close · Red: Retry)'}
                </p>
              </div>
            ) : (
              <p className="font-scripture text-2xl sm:text-3xl leading-[2.3] text-[var(--text-primary)]">
                {ayahText}
              </p>
            )}
          </div>

          {/* Primary Voice Controls: Listen to Reference | Start/Stop Recitation */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onPlayActiveAyah}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>{isAr ? 'استمع للقارئ أولاً' : 'Listen First'}</span>
            </button>

            {voicePhase === 'recording' ? (
              <button
                type="button"
                onClick={() => void stopAndScoreVoiceRecitation()}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <Square className="w-4 h-4 fill-current" />
                <span>
                  {isAr
                    ? `إيقاف وتقييم التلاوة (${recordingSec} ث)`
                    : `Stop & Score Recitation (${recordingSec}s)`}
                </span>
              </button>
            ) : voicePhase === 'analyzing' ? (
              <div className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold inline-flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[var(--zahed-gold)]" />
                <span>{isAr ? 'جارٍ تحليل تلاوتك ومطابقة الكلمات والتجويد...' : 'Analyzing your recitation...'}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void startVoiceRecitation()}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[var(--zahed-petrol)] hover:opacity-95 text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <Mic className="w-4 h-4" />
                <span>
                  {voicePhase === 'result'
                    ? isAr
                      ? 'إعادة التسميع بصوتك'
                      : 'Recite Again'
                    : isAr
                      ? 'ابدأ التسميع بصوتك'
                      : 'Start Voice Recitation'}
                </span>
              </button>
            )}
          </div>

          {/* Live Transcript Preview & Live Mic Meter While Recording */}
          {voicePhase === 'recording' && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/30 px-3.5 py-2.5 text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-200">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" aria-hidden="true" />
                <span>
                  {isAr ? 'جارٍ الاستماع لتلاوتك الآن... اقرأ الآية بوضوح' : 'Listening now... recite the verse clearly'}
                </span>
              </div>
              <div className="max-w-xs mx-auto h-1.5 rounded-full bg-emerald-900/15 dark:bg-emerald-100/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400 transition-all duration-75"
                  style={{ width: `${Math.max(8, micLevel)}%` }}
                />
              </div>
              {voiceLiveTranscript && (
                <p dir="rtl" className="text-sm font-semibold text-[var(--text-primary)]">
                  «{voiceLiveTranscript}»
                </p>
              )}
            </div>
          )}

          {voiceError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-50 dark:bg-rose-950/30 px-3.5 py-3 text-xs font-semibold text-rose-700 dark:text-rose-200 text-center space-y-2">
              <p>{voiceError}</p>
              {voiceNeedsNewTab && typeof window !== 'undefined' && (
                <div className="pt-0.5">
                  <a
                    href={window.location.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold hover:opacity-90 transition-opacity"
                  >
                    <span>{isAr ? 'فتح في نافذة المتصفح المستقلة' : 'Open in Standalone Browser Tab'}</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Itqan Score Ring + 4-Metric Breakdown + Word Tip Inspector */}
          {voicePhase === 'result' && voiceScore && (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-4">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                {/* Circular Score Ring */}
                <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                  <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="9"
                      className="text-[var(--border-hairline)]"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke={
                        voiceScore.overall >= 85
                          ? '#10b981'
                          : voiceScore.overall >= 60
                            ? '#d97706'
                            : '#e11d48'
                      }
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={264}
                      strokeDashoffset={264 - (264 * voiceScore.overall) / 100}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
                    <span className="text-xl font-black text-[var(--text-primary)]">
                      {voiceScore.overall}%
                    </span>
                    <span className="text-[10px] font-bold text-[var(--text-muted)]">
                      {isAr ? 'الإتقان' : 'Itqan'}
                    </span>
                  </div>
                </div>

                {/* Summary + 4 Sub-Metrics */}
                <div className="flex-1 space-y-2.5 w-full">
                  <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                    {isAr ? voiceScore.summaryAr : voiceScore.summaryEn}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { ar: 'دقة الكلمات', en: 'Words', val: voiceScore.wordAccuracy },
                      { ar: 'المخارج والحروف', en: 'Letters', val: voiceScore.letterAccuracy },
                      { ar: 'أحكام التجويد', en: 'Tajweed', val: voiceScore.tajweedScore },
                      { ar: 'الطلاقة', en: 'Fluency', val: voiceScore.fluencyScore },
                    ].map((m) => (
                      <div
                        key={m.en}
                        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-2 text-center"
                      >
                        <div className="text-sm font-extrabold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                          {m.val}%
                        </div>
                        <div className="text-[10px] font-semibold text-[var(--text-secondary)]">
                          {isAr ? m.ar : m.en}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Selected Word Detailed Feedback & Tajweed Rule Pills */}
              {selectedWordTip && (
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-3 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-scripture text-xl font-bold text-[var(--text-primary)]">
                      {selectedWordTip.expectedWord}
                    </span>
                    <span className="text-xs font-bold tabular-nums text-[var(--accent-secondary)]">
                      {isAr ? `الدقة: ${selectedWordTip.score}٪` : `Match: ${selectedWordTip.score}%`}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {isAr ? selectedWordTip.hintAr : selectedWordTip.hintEn}
                  </p>
                  {selectedWordTip.tajweedRules.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedWordTip.tajweedRules.map((rid) => {
                        const r = TAJWEED_RULES[rid];
                        return (
                          <span
                            key={rid}
                            className={`px-2 py-0.5 rounded-md border text-[11px] font-bold ${r.colorClass}`}
                          >
                            {isAr ? `${r.nameAr}: ${r.tipAr}` : `${r.nameEn}: ${r.tipEn}`}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Difficulty Switcher (Zero Truncation) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
        {[
          { id: 'random_easy' as HideMode, label: copy.modeEasy },
          { id: 'random_medium' as HideMode, label: copy.modeMedium },
          { id: 'random_hard' as HideMode, label: copy.modeHard },
          { id: 'opening_only' as HideMode, label: copy.modeOpening },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setHideMode(m.id);
              setRevealedIndices([]);
              setChallengeHits(0);
              setChallengeMistakes(0);
              setChallengeWrongIdx(null);
            }}
            className={`min-h-[38px] px-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              hideMode === m.id
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Interactive Word-Hide Verse Canvas */}
      <div
        dir="rtl"
        className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/80 p-4 sm:p-5 text-center space-y-3"
      >
        <div className="font-scripture text-2xl sm:text-3xl leading-[2.4] flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
          {words.map((word, idx) => {
            const isHidden = hiddenSet.has(idx) && !revealedIndices.includes(idx);
            if (!isHidden) {
              const wasRevealed = hiddenSet.has(idx) && revealedIndices.includes(idx);
              return (
                <span
                  key={`${idx}_${word}`}
                  className={
                    wasRevealed
                      ? 'text-emerald-700 dark:text-emerald-300 underline decoration-[var(--zahed-gold)] underline-offset-8'
                      : 'text-[var(--text-primary)]'
                  }
                >
                  {word}
                </span>
              );
            }
            const isCurrentTarget = challengeMode && idx === activeBlankIdx;
            return (
              <button
                key={`${idx}_blank`}
                type="button"
                data-no-global-tick="true"
                onClick={() => {
                  if (!challengeMode) revealIndex(idx);
                }}
                aria-label={copy.revealNextWord}
                className={`min-w-[56px] min-h-[40px] px-3 rounded-lg border-2 border-dashed text-xs font-sans font-bold inline-flex items-center justify-center transition-all ${
                  isCurrentTarget
                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 ring-2 ring-emerald-500/40 scale-105'
                    : 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 hover:bg-[var(--zahed-gold)]/25 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] cursor-pointer'
                }`}
              >
                {isCurrentTarget ? '؟' : '•••'}
              </button>
            );
          })}
        </div>

        {/* Interactive 4-Choice Missing Word Picker when Challenge Mode is Active */}
        {challengeMode ? (
          activeBlankIdx !== null ? (
            <div className="pt-2 border-t border-[var(--border-hairline)] space-y-2.5 font-sans">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                  <Award className="w-3.5 h-3.5" />
                  <span>{isAr ? 'اختر الكلمة الصحيحة للفراغ المظلّل (؟):' : 'Pick the missing word for (?):'}</span>
                </span>
                <span className="tabular-nums">
                  {challengeHits}/{hiddenSet.size} ✓
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {challengeChoices.map((choice, cIdx) => {
                  const isWrong = challengeWrongIdx === choice;
                  return (
                    <button
                      key={`${activeBlankIdx}_${cIdx}_${choice}`}
                      type="button"
                      onClick={() => handlePickChallengeWord(choice)}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border font-scripture text-lg font-bold cursor-pointer transition-all ${
                        isWrong
                          ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                          : 'border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] hover:bg-[var(--accent-gold-soft)] text-[var(--text-primary)]'
                      }`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="pt-2 border-t border-emerald-500/30 font-sans flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <Trophy className="w-4 h-4" />
              <span>
                {isAr
                  ? `أحسنت! أتممت تسميع الآية بنجاح (${challengeHits} صحيحة${challengeMistakes > 0 ? ` · ${challengeMistakes} محاولة` : ' بدون أخطاء!'})`
                  : `Excellent! Verse completed (${challengeHits} right${challengeMistakes > 0 ? ` · ${challengeMistakes} retries` : ' — flawless!'})`}
              </span>
            </div>
          )
        ) : (
          <p className="text-[11px] text-[var(--text-muted)] font-sans">{copy.tapBlankHint}</p>
        )}
      </div>

      {/* Controls: Reveal Next / Reveal All / Hide Again / Shuffle */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={unrevealedHiddenIndices.length === 0}
          onClick={revealNextWord}
          className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-45 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{copy.revealNextWord}</span>
        </button>

        {unrevealedHiddenIndices.length > 0 ? (
          <button
            type="button"
            onClick={() => setRevealedIndices(Array.from(hiddenSet))}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>{copy.revealAll}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setRevealedIndices([])}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <EyeOff className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>{copy.hideAgain}</span>
          </button>
        )}

        {hideMode !== 'opening_only' && (
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1);
              setRevealedIndices([]);
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>{copy.shuffle}</span>
          </button>
        )}
      </div>
        </>
      )}

      {/* Audio Repetition Loop + Mark Verse Reviewed */}
      <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 me-1">
            <Repeat className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>{copy.repeatLabel}:</span>
          </span>
          {repeatTarget > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  clearEchoTimers();
                  onStopActiveAyah?.();
                  setRepeatTarget(0);
                  setRepeatDone(0);
                }}
                className="min-h-[36px] px-3 rounded-xl bg-rose-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>
                  {copy.stopRepeat} ({copy.repeatProgress(repeatDone, repeatTarget)})
                </span>
              </button>
              {echoRemainingSec !== null && (
                <span className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {isAr
                    ? `دورك للترديد الآن... (${echoRemainingSec} ث)`
                    : `Your turn to repeat... (${echoRemainingSec}s)`}
                </span>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              {[1, 2, 3, 4, 5, 7].map((times) => (
                <button
                  key={times}
                  type="button"
                  onClick={() => startRepeatLoop(times)}
                  className="min-h-[36px] px-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 tabular-nums cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  <span>{times}x</span>
                </button>
              ))}
              <label className="ms-1 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={echoPauseEnabled}
                  onChange={(e) => setEchoPauseEnabled(e.target.checked)}
                  className="w-3.5 h-3.5 accent-emerald-700 cursor-pointer"
                />
                <span>
                  {isAr ? 'مهلة ترديد بنفس مدة الآية' : 'Echo pause (ayah length)'}
                </span>
              </label>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeRecord && (
            <span className="text-[11px] font-semibold text-[var(--text-muted)] tabular-nums">
              {isAr
                ? `المراجعة القادمة: ${activeRecord.nextReviewAt} (+${SPACED_INTERVAL_DAYS[activeRecord.stage] || 3} ي)`
                : `Next review: ${activeRecord.nextReviewAt} (+${SPACED_INTERVAL_DAYS[activeRecord.stage] || 3}d)`}
            </span>
          )}
          {isReviewed && (
            <button
              type="button"
              onClick={() => handleMarkReviewed('needs_practice')}
              title={isAr ? 'أعد جدولتها للمراجعة غداً للتثبيت' : 'Schedule again for tomorrow'}
              className="min-h-[38px] px-2.5 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'أعد غداً' : 'Review Tomorrow'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => handleMarkReviewed('mastered')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              isReviewed
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-emerald-600/50 bg-emerald-600/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white'
            }`}
          >
            {isReviewed ? <CheckCircle2 className="w-4 h-4" /> : <Check className="w-4 h-4" />}
            <span>{isReviewed ? copy.reviewedDone : copy.markReviewed}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
