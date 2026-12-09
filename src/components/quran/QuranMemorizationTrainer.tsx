import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  BellOff,
  CalendarClock,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Play,
  Repeat,
  RotateCcw,
  Shuffle,
  Award,
  Square,
  Trophy,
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
  onPlayActiveAyah: () => void;
  onJumpToAyah?: (surahNumber: number, ayahNumber: number) => void;
}

export const QuranMemorizationTrainer: React.FC<QuranMemorizationTrainerProps> = ({
  surahNumber,
  ayahNumber,
  ayahText,
  isAyahPlaying,
  onPlayActiveAyah,
  onJumpToAyah,
}) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const copy = HIFZ_COPY[locale] || HIFZ_COPY.ar;

  const [hideMode, setHideMode] = useState<HideMode>('random_medium');
  const [seed, setSeed] = useState<number>(1);
  const [revealedIndices, setRevealedIndices] = useState<number[]>([]);
  const [challengeMode, setChallengeMode] = useState<boolean>(false);
  const [challengeWrongIdx, setChallengeWrongIdx] = useState<string | null>(null);
  const [challengeHits, setChallengeHits] = useState<number>(0);
  const [challengeMistakes, setChallengeMistakes] = useState<number>(0);
  const [hifzState, setHifzState] = useState<HifzProgressState>(() => loadHifzProgress());

  // Audio loop repeat state (x3 / x5 / x7)
  const [repeatTarget, setRepeatTarget] = useState<number>(0);
  const [repeatDone, setRepeatDone] = useState<number>(0);
  const prevPlayingRef = useRef<boolean>(isAyahPlaying);

  const words = useMemo(
    () => ayahText.trim().split(/\s+/).filter(Boolean),
    [ayahText]
  );

  // Reset reveals & repeat when switching verse
  useEffect(() => {
    setRevealedIndices([]);
    setChallengeWrongIdx(null);
    setChallengeHits(0);
    setChallengeMistakes(0);
    setRepeatTarget(0);
    setRepeatDone(0);
  }, [surahNumber, ayahNumber]);

  // Trigger next repeat cycle cleanly when ayah audio finishes playing
  useEffect(() => {
    const wasPlaying = prevPlayingRef.current;
    prevPlayingRef.current = isAyahPlaying;

    if (wasPlaying && !isAyahPlaying && repeatTarget > 0) {
      if (repeatDone < repeatTarget) {
        const nextCount = repeatDone + 1;
        setRepeatDone(nextCount);
        const timer = window.setTimeout(() => {
          onPlayActiveAyah();
        }, 450);
        return () => window.clearTimeout(timer);
      } else {
        setRepeatTarget(0);
        setRepeatDone(0);
      }
    }
  }, [isAyahPlaying, repeatTarget, repeatDone, onPlayActiveAyah]);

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

      {/* Mode Switcher: Tap-to-Reveal vs Interactive Missing-Word Recitation Challenge */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--bg-canvas)] border border-[var(--accent-gold-line)]">
        <button
          type="button"
          onClick={() => {
            setChallengeMode(false);
            setChallengeWrongIdx(null);
          }}
          className={`min-h-[38px] px-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            !challengeMode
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
            setChallengeMode(true);
            setRevealedIndices([]);
            setChallengeHits(0);
            setChallengeMistakes(0);
            setChallengeWrongIdx(null);
          }}
          className={`min-h-[38px] px-2.5 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            challengeMode
              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Trophy className="w-3.5 h-3.5 shrink-0" />
          <span>{isAr ? 'تحدّي الكلمة المخفية' : 'Word Challenge'}</span>
        </button>
      </div>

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

      {/* Audio Repetition Loop + Mark Verse Reviewed */}
      <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 me-1">
            <Repeat className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>{copy.repeatLabel}:</span>
          </span>
          {repeatTarget > 0 ? (
            <button
              type="button"
              onClick={() => {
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
          ) : (
            [3, 5, 7].map((times) => (
              <button
                key={times}
                type="button"
                onClick={() => startRepeatLoop(times)}
                className="min-h-[36px] px-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 tabular-nums cursor-pointer"
              >
                <Play className="w-3 h-3" />
                <span>×{times}</span>
              </button>
            ))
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
