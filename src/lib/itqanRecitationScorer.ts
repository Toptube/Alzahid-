/**
 * Free Open-Source Quran Recitation Alignment, Phonetic & Tajweed Scorer
 * Inspired by IemProg/itqan (MIT) — adapted for Al-Zahid Web with real
 * Arabic phonetic alignment, 6 core Tajweed rule highlights, and word-level feedback.
 */

export type TajweedRuleId = 'ghunnah' | 'qalqalah' | 'madd' | 'idgham' | 'ikhfa' | 'iqlab';

export interface TajweedRuleMeta {
  id: TajweedRuleId;
  nameAr: string;
  nameEn: string;
  colorClass: string;
  tipAr: string;
  tipEn: string;
}

export const TAJWEED_RULES: Record<TajweedRuleId, TajweedRuleMeta> = {
  ghunnah: {
    id: 'ghunnah',
    nameAr: 'غُنّة',
    nameEn: 'Ghunnah',
    colorClass: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border-emerald-500/40',
    tipAr: 'أظهر صوت الغُنّة من الخيشوم بمقدار حركتين عند النون والميم المشدّدتَين.',
    tipEn: 'Hold the nasal sound (Ghunnah) for 2 counts on doubled Noon (نّ) or Meem (مّ).',
  },
  qalqalah: {
    id: 'qalqalah',
    nameAr: 'قلقلة',
    nameEn: 'Qalqalah',
    colorClass: 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border-sky-500/40',
    tipAr: 'قلقل حروف (ق ط ب ج د) الساكنة باهتزاز لطيف دون إمالة لحركة.',
    tipEn: 'Give a crisp echoing bounce on quiescent (ق ط ب ج د) letters without adding a vowel.',
  },
  madd: {
    id: 'madd',
    nameAr: 'مَدّ',
    nameEn: 'Madd',
    colorClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-500/40',
    tipAr: 'أتمّ زمن المد الطبيعي (حركتين) أو المد الفرعي (٤ إلى ٦ حركات عند الهمز أو السكون).',
    tipEn: 'Sustain the vowel elongation (2 counts natural, 4–6 counts before Hamzah or Sukoon).',
  },
  idgham: {
    id: 'idgham',
    nameAr: 'إدغام',
    nameEn: 'Idgham',
    colorClass: 'bg-indigo-500/15 text-indigo-800 dark:text-indigo-200 border-indigo-500/40',
    tipAr: 'أدغم النون الساكنة أو التنوين في حروف (يرملون) إدغاماً سلساً.',
    tipEn: 'Merge quiescent Noon or Tanween smoothly into the following (ي ر م ل و ن) letter.',
  },
  ikhfa: {
    id: 'ikhfa',
    nameAr: 'إخفاء',
    nameEn: 'Ikhfa',
    colorClass: 'bg-purple-500/15 text-purple-800 dark:text-purple-200 border-purple-500/40',
    tipAr: 'أخفِ النون الساكنة أو التنوين مع غنّة حركتين قبل حروف الإخفاء.',
    tipEn: 'Conceal quiescent Noon or Tanween lightly with 2-count nasalization before Ikhfa letters.',
  },
  iqlab: {
    id: 'iqlab',
    nameAr: 'إقلاب',
    nameEn: 'Iqlab',
    colorClass: 'bg-rose-500/15 text-rose-800 dark:text-rose-200 border-rose-500/40',
    tipAr: 'اقلب النون الساكنة أو التنوين ميماً مخفاة بغُنّة عند ملاقاتها حرف الباء.',
    tipEn: 'Convert quiescent Noon or Tanween into a light Meem with Ghunnah before Ba (ب).',
  },
};

export interface WordRecitationResult {
  index: number;
  expectedWord: string;
  matchedWord: string | null;
  score: number; // 0..100
  status: 'correct' | 'close' | 'missed';
  tajweedRules: TajweedRuleId[];
  hintAr: string;
  hintEn: string;
}

export interface ItqanRecitationScore {
  overall: number;
  wordAccuracy: number;
  letterAccuracy: number;
  tajweedScore: number;
  fluencyScore: number;
  transcript: string;
  wordResults: WordRecitationResult[];
  summaryAr: string;
  summaryEn: string;
}

const ARABIC_DIACRITICS_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const NON_ARABIC_LETTERS_RE = /[^\u0621-\u064A\s]/g;

export function normalizeQuranWord(raw: string): string {
  return raw
    .replace(ARABIC_DIACRITICS_RE, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(NON_ARABIC_LETTERS_RE, '')
    .trim();
}

const SIMILAR_ARABIC_PAIRS: Array<[string, string]> = [
  ['ص', 'س'],
  ['ض', 'ظ'],
  ['ض', 'د'],
  ['ظ', 'ذ'],
  ['ذ', 'ز'],
  ['ط', 'ت'],
  ['ق', 'ك'],
  ['ح', 'ه'],
  ['ث', 'س'],
];

function isPhoneticallyClose(a: string, b: string): boolean {
  if (a === b) return true;
  return SIMILAR_ARABIC_PAIRS.some(
    ([x, y]) => (a === x && b === y) || (a === y && b === x)
  );
}

function phoneticDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const ca = a[i - 1];
      const cb = b[j - 1];
      const subCost = ca === cb ? 0 : isPhoneticallyClose(ca, cb) ? 0.45 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + subCost
      );
    }
  }
  return dp[m][n];
}

function wordSimilarity(expectedRaw: string, spokenRaw: string): number {
  const a = normalizeQuranWord(expectedRaw);
  const b = normalizeQuranWord(spokenRaw);
  if (!a || !b) return 0;
  if (a === b) return 100;
  // Handle Uthmani orthographic omissions like الرحمن vs الرحمان or الصلاه vs الصلوه
  const aNoAlif = a.replace(/ا/g, '');
  const bNoAlif = b.replace(/ا/g, '');
  if (aNoAlif.length >= 2 && aNoAlif === bNoAlif) return 96;

  const dist = phoneticDistance(a, b);
  const maxLen = Math.max(a.length, b.length);
  return Math.max(0, Math.round((1 - dist / maxLen) * 100));
}

export function detectTajweedRulesInWord(word: string, nextWord?: string): TajweedRuleId[] {
  const rules: TajweedRuleId[] = [];
  const nextNorm = nextWord ? normalizeQuranWord(nextWord) : '';
  const nextFirst = nextNorm[0] || '';

  // Ghunnah: Noon or Meem with Shaddah (ّ = \u0651)
  if (/[نم]\u0651/.test(word) || /[\u064E\u064F\u0650]?[نم]\u0651/.test(word)) {
    rules.push('ghunnah');
  }

  // Madd: Maddah sign (\u0653) or Alif Khanjariyah (\u0670) or vowel + hamzah
  if (/[\u0653\u0670]|آ/.test(word)) {
    rules.push('madd');
  }

  // Qalqalah: ق ط ب ج د with Sukoon (\u0652 or \u06E1)
  if (/[قطبجد][\u0652\u06E1]/.test(word)) {
    rules.push('qalqalah');
  }

  // Noon Sakinah / Tanween rules across word boundary or inside word
  const hasEndNoonOrTanween =
    /[\u064B\u064C\u064D]/.test(word) || /ن[\u0652\u06E1]?$/.test(word);

  if (/ن[\u0652\u06E1]?ب/.test(word) || (hasEndNoonOrTanween && nextFirst === 'ب')) {
    rules.push('iqlab');
  } else if (hasEndNoonOrTanween && 'يرملون'.includes(nextFirst)) {
    rules.push('idgham');
  } else if (
    /ن[\u0652\u06E1]?[تثجدذزسشصضطظفقك]/.test(word) ||
    (hasEndNoonOrTanween && 'تثجدذزسشصضطظفقك'.includes(nextFirst))
  ) {
    rules.push('ikhfa');
  }

  return rules;
}

export function scoreQuranRecitation(
  referenceAyah: string,
  spokenTranscript: string,
  durationSec?: number
): ItqanRecitationScore {
  const refWords = referenceAyah.trim().split(/\s+/).filter(Boolean);
  const spokenWords = spokenTranscript
    .trim()
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => normalizeQuranWord(w).length > 0);

  if (refWords.length === 0) {
    return {
      overall: 0,
      wordAccuracy: 0,
      letterAccuracy: 0,
      tajweedScore: 0,
      fluencyScore: 0,
      transcript: spokenTranscript,
      wordResults: [],
      summaryAr: 'لم يتم العثور على نص للآية.',
      summaryEn: 'No verse text available.',
    };
  }

  if (spokenWords.length === 0) {
    const emptyResults: WordRecitationResult[] = refWords.map((w, i) => ({
      index: i,
      expectedWord: w,
      matchedWord: null,
      score: 0,
      status: 'missed',
      tajweedRules: detectTajweedRulesInWord(w, refWords[i + 1]),
      hintAr: 'لم يُسمع صوت واضح — قرّب الميكروفون وابدأ التلاوة بصوت هادئ وواضح.',
      hintEn: 'No clear recitation detected — speak clearly close to the microphone.',
    }));
    return {
      overall: 0,
      wordAccuracy: 0,
      letterAccuracy: 0,
      tajweedScore: 0,
      fluencyScore: 0,
      transcript: '',
      wordResults: emptyResults,
      summaryAr: 'لم يُلتقط صوت واضح للآية؛ جرّب التسميع مرة أخرى بصوت واضح وقريب من الميكروفون.',
      summaryEn: 'No clear recitation was captured. Please try again speaking clearly.',
    };
  }

  // Sliding-window monotonic alignment for each reference word
  let cursor = 0;
  const wordResults: WordRecitationResult[] = refWords.map((expectedWord, idx) => {
    const tajweedRules = detectTajweedRulesInWord(expectedWord, refWords[idx + 1]);
    let bestScore = 0;
    let bestSpokenIdx = -1;

    const searchStart = Math.max(0, cursor - 1);
    const searchEnd = Math.min(spokenWords.length - 1, cursor + 3);

    for (let j = searchStart; j <= searchEnd; j++) {
      const s = wordSimilarity(expectedWord, spokenWords[j]);
      if (s > bestScore) {
        bestScore = s;
        bestSpokenIdx = j;
      }
      // Also test merged adjacent spoken tokens (Whisper sometimes splits "يا أيها" or "فَإِنَّ")
      if (j + 1 <= searchEnd) {
        const mergedScore = wordSimilarity(expectedWord, spokenWords[j] + spokenWords[j + 1]);
        if (mergedScore > bestScore) {
          bestScore = mergedScore;
          bestSpokenIdx = j;
        }
      }
    }

    if (bestSpokenIdx >= cursor && bestScore >= 55) {
      cursor = bestSpokenIdx + 1;
    }

    const status: WordRecitationResult['status'] =
      bestScore >= 82 ? 'correct' : bestScore >= 52 ? 'close' : 'missed';

    const matchedWord = bestSpokenIdx >= 0 && bestScore >= 40 ? spokenWords[bestSpokenIdx] : null;
    const primaryRule = tajweedRules[0] ? TAJWEED_RULES[tajweedRules[0]] : null;

    let hintAr = 'أداء متقن — أحسنت في نطق هذه الكلمة.';
    let hintEn = 'Well recited — accurate pronunciation.';

    if (status === 'close') {
      hintAr = primaryRule
        ? `نطق قريب جداً (${matchedWord || ''}) — انتبه لحكم «${primaryRule.nameAr}» ومخارج الحروف.`
        : `نطق قريب (${matchedWord || ''}) — أعد قراءة الكلمة بوضوح مع العناية بمخارج الحروف.`;
      hintEn = primaryRule
        ? `Very close (${matchedWord || ''}) — pay attention to ${primaryRule.nameEn} and letter articulation.`
        : `Close match (${matchedWord || ''}) — recite clearly with crisp letter articulation.`;
    } else if (status === 'missed') {
      hintAr = `لم تُقرأ هذه الكلمة بوضوح («${expectedWord}») — استمع للقارئ ثم أعد تسميعها.`;
      hintEn = `Word missed or unclear ("${expectedWord}") — listen to the reciter and try again.`;
    } else if (primaryRule) {
      hintAr = `أحسنت! لاحظ وجود حكم «${primaryRule.nameAr}» في هذه الكلمة: ${primaryRule.tipAr}`;
      hintEn = `Great! Note the ${primaryRule.nameEn} rule here: ${primaryRule.tipEn}`;
    }

    return {
      index: idx,
      expectedWord,
      matchedWord,
      score: bestScore,
      status,
      tajweedRules,
      hintAr,
      hintEn,
    };
  });

  const correctCount = wordResults.filter((r) => r.status === 'correct').length;
  const closeCount = wordResults.filter((r) => r.status === 'close').length;

  const wordAccuracy = Math.round(((correctCount + closeCount * 0.55) / refWords.length) * 100);
  const letterAccuracy = Math.round(
    wordResults.reduce((acc, r) => acc + r.score, 0) / refWords.length
  );

  // Tajweed awareness score weighs words containing detected Tajweed rules
  const tajweedWords = wordResults.filter((r) => r.tajweedRules.length > 0);
  const tajweedScore =
    tajweedWords.length > 0
      ? Math.round(
          tajweedWords.reduce((acc, r) => acc + r.score, 0) / tajweedWords.length
        )
      : letterAccuracy;

  // Fluency score combines coverage ratio and natural pace if duration was measured
  const coverageRatio = Math.min(1, spokenWords.length / Math.max(1, refWords.length));
  let paceFactor = 1;
  if (durationSec && durationSec > 0.5) {
    const wordsPerSec = refWords.length / durationSec;
    // Comfortable Quranic Murattal recitation is roughly 0.45 to 2.8 words/sec
    if (wordsPerSec < 0.25 || wordsPerSec > 4.2) paceFactor = 0.85;
  }
  const fluencyScore = Math.min(
    100,
    Math.round((wordAccuracy * 0.65 + coverageRatio * 35) * paceFactor)
  );

  const overall = Math.round(
    wordAccuracy * 0.42 + letterAccuracy * 0.28 + tajweedScore * 0.15 + fluencyScore * 0.15
  );

  const summaryAr =
    overall >= 90
      ? 'ما شاء الله! تلاوة متقنة ومضبوطة — بارك الله في حفظك وثبّتك.'
      : overall >= 75
        ? 'أحسنت! تسميع جيد جداً؛ راجع الكلمات الملوّنة بالعنبر أو الأحمر لمزيد من الإتقان.'
        : overall >= 50
          ? 'بداية طيبة! اضغط على الكلمات المظللة لمعرفة مواضع الضبط، واستمع للقارئ ثم أعد المحاولة.'
          : 'تحتاج هذه الآية إلى مزيد من التكرار والاستماع للقارئ أولاً، ثم أعد التسميع بصوت واضح.';

  const summaryEn =
    overall >= 90
      ? 'MashaAllah! Accurate and steady recitation — may Allah bless your memorization.'
      : overall >= 75
        ? 'Very good recitation! Review any amber or red words for full mastery.'
        : overall >= 50
          ? 'Good start! Tap highlighted words for feedback, listen to the reciter, and try again.'
          : 'Listen to the reference reciter a couple of times, then recite again clearly.';

  return {
    overall,
    wordAccuracy,
    letterAccuracy,
    tajweedScore,
    fluencyScore,
    transcript: spokenTranscript,
    wordResults,
    summaryAr,
    summaryEn,
  };
}
