/**
 * Unified Free Live Word-by-Word Quran Recitation & Tashkeel/Tajweed Engine
 *
 * Layer 1 (Real-time, 0ms latency, 100% free in-browser):
 *   Uses Web Speech API (ar-SA) to match each spoken word against the hidden
 *   ayah words on a clean blank Mushaf canvas so words appear live as spoken
 *   (Green = matched, Yellow = close/needs check, Red = wrong/substituted/skipped).
 *
 * Layer 2 (Acoustic Tashkeel Audit, 100% free server-side — Blind Forensic Pipeline):
 *   Converts the recorded clip to clean 16kHz mono 16-bit WAV (with automatic
 *   silence-end detection) and sends ONLY the raw audio + expected ayah to
 *   `/api/quran/recitation-audit` (NEVER biasing the server with Chrome's
 *   auto-corrected transcript!). Server runs a silence gate -> blind phonetic
 *   transcription -> deterministic Arabic consonant & harakat diff.
 */

import {
  detectTajweedRulesInWord,
  normalizeQuranWord,
  scoreQuranRecitation,
  TAJWEED_RULES,
  type TajweedRuleId,
} from './itqanRecitationScorer';

export type RecitationWordColor = 'hidden' | 'green' | 'yellow' | 'red';

export interface LiveRecitationWordState {
  index: number;
  expectedWord: string;
  color: RecitationWordColor;
  heardWord?: string | null;
  issueAr?: string;
  issueEn?: string;
  tajweedRules: TajweedRuleId[];
}

export interface AyahRecitationAuditResult {
  words: LiveRecitationWordState[];
  allGreen: boolean;
  score: number;
  source: 'audio_ai' | 'local_offline';
  heardTranscript: string;
  summaryAr: string;
  summaryEn: string;
}

const END_DIGITS_RE = /[\u0660-\u0669\u06F0-\u06F9\u06DD\uFD3E\uFD3F0-9]+$/g;
const WAQF_MARKS_ONLY_RE = /^[\u06D6-\u06ED\u06DD\s]+$/;

export function extractAyahRecitationWords(ayahText: string): string[] {
  return ayahText
    .replace(END_DIGITS_RE, '')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !WAQF_MARKS_ONLY_RE.test(w));
}

function charSimilarity(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  const dist = dp[n];
  return Math.max(0, 1 - dist / Math.max(m, n));
}

function normalizeUthmaniPhonetic(raw: string): string {
  return raw
    .replace(/[او]\u06DF/g, '')
    .replace(/و[\u064E\u064B]?\u0670/g, 'ا')
    .replace(/ى[\u064E\u064B]?\u0670/g, 'ا')
    .replace(/\u0670/g, 'ا')
    .replace(/[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u0640\u06DD\uFD3E\uFD3F\u200C\u200D]/g, '')
    .replace(/ءا/g, 'ا')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/اا+/g, 'ا')
    .replace(/ى/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\u0621-\u064A]/g, '')
    .trim();
}

function liveWordSim(expectedRaw: string, spokenRaw: string): number {
  const e1 = normalizeQuranWord(expectedRaw);
  const s1 = normalizeQuranWord(spokenRaw);
  const e2 = normalizeUthmaniPhonetic(expectedRaw);
  const s2 = normalizeUthmaniPhonetic(spokenRaw);
  return Math.max(charSimilarity(e1, s1), charSimilarity(e2, s2));
}

/**
 * Real-time incremental alignment while the user is actively reciting an ayah.
 * Immediately surfaces matched words in GREEN, close words in YELLOW, and wrong/substituted words in RED.
 */
export function alignLiveTranscriptToAyah(
  expectedWords: string[],
  liveTranscript: string,
  finalize = false
): LiveRecitationWordState[] {
  const rawSpoken = liveTranscript
    .trim()
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => normalizeQuranWord(w).length > 0);

  const states: LiveRecitationWordState[] = expectedWords.map((w, idx) => ({
    index: idx,
    expectedWord: w,
    color: 'hidden',
    heardWord: null,
    tajweedRules: detectTajweedRulesInWord(w, expectedWords[idx + 1]),
  }));

  if (rawSpoken.length === 0) {
    if (finalize) {
      return states.map((s) => ({
        ...s,
        color: 'red',
        issueAr: 'لم يُسمع نطق هذه الكلمة',
        issueEn: 'Word was not heard',
      }));
    }
    return states;
  }

  let sCursor = 0;
  let lastMatchedExpIdx = -1;

  for (let eIdx = 0; eIdx < expectedWords.length; eIdx++) {
    const expWord = expectedWords[eIdx];
    const expNorm = normalizeQuranWord(expWord);
    if (!expNorm) {
      states[eIdx].color = 'green';
      continue;
    }

    if (sCursor >= rawSpoken.length) {
      break;
    }

    const curRaw = rawSpoken[sCursor];
    const curSim = liveWordSim(expWord, curRaw);

    // Check 1 Uthmani word matching 2 spoken tokens (e.g. يَٰٓأَيُّهَا <-> يا أيها)
    if (curSim < 0.8 && sCursor + 1 < rawSpoken.length) {
      const mergedTwo = `${rawSpoken[sCursor]}${rawSpoken[sCursor + 1]}`;
      const mergedSim = liveWordSim(expWord, mergedTwo);
      if (mergedSim >= 0.8) {
        states[eIdx].color = 'green';
        states[eIdx].heardWord = `${rawSpoken[sCursor]} ${rawSpoken[sCursor + 1]}`;
        sCursor += 2;
        lastMatchedExpIdx = eIdx;
        continue;
      }
    }

    if (curSim >= 0.8) {
      states[eIdx].color = 'green';
      states[eIdx].heardWord = curRaw;
      sCursor += 1;
      lastMatchedExpIdx = eIdx;
      continue;
    }

    if (curSim >= 0.6) {
      states[eIdx].color = 'yellow';
      states[eIdx].heardWord = curRaw;
      states[eIdx].issueAr = `تحقق من الحروف والتشكيل (سُمعت: «${curRaw}»)`;
      states[eIdx].issueEn = `Check letters & vowels (heard: «${curRaw}»)`;
      sCursor += 1;
      lastMatchedExpIdx = eIdx;
      continue;
    }

    // Check if the user skipped expectedWords[eIdx] and recited expectedWords[eIdx + 1]
    if (eIdx + 1 < expectedWords.length && liveWordSim(expectedWords[eIdx + 1], curRaw) >= 0.78) {
      states[eIdx].color = 'red';
      states[eIdx].issueAr = 'كلمة منسية أو متخطاة';
      states[eIdx].issueEn = 'Skipped or missed word';
      continue;
    }

    // Otherwise the user spoke a WRONG/SUBSTITUTED word right at this position -> mark RED immediately!
    const hasFollowingToken = rawSpoken.length > sCursor + 1;
    if (finalize || hasFollowingToken || normalizeQuranWord(curRaw).length >= 2) {
      states[eIdx].color = 'red';
      states[eIdx].heardWord = curRaw;
      states[eIdx].issueAr = `نطق مختلف: «${curRaw}» بدلاً من «${expWord}»`;
      states[eIdx].issueEn = `Different word: «${curRaw}» instead of «${expWord}»`;
      sCursor += 1;
      lastMatchedExpIdx = eIdx;
    } else {
      break;
    }
  }

  for (let i = 0; i < lastMatchedExpIdx; i++) {
    if (states[i].color === 'hidden') {
      states[i].color = 'red';
      states[i].issueAr = 'كلمة منسية';
      states[i].issueEn = 'Missed word';
    }
  }

  if (finalize) {
    for (let i = 0; i < states.length; i++) {
      if (states[i].color === 'hidden') {
        states[i].color = 'red';
        states[i].issueAr = 'لم تُقرأ هذه الكلمة';
        states[i].issueEn = 'Word not recited';
      }
    }
  }

  return states;
}

export function buildLocalOfflineAudit(
  expectedAyah: string,
  transcript: string
): AyahRecitationAuditResult {
  const expectedWords = extractAyahRecitationWords(expectedAyah);
  const scored = scoreQuranRecitation(expectedAyah, transcript);

  const words: LiveRecitationWordState[] = expectedWords.map((w, idx) => {
    const r = scored.wordResults[idx];
    if (!r) {
      return {
        index: idx,
        expectedWord: w,
        color: 'red',
        issueAr: 'لم تُسمع هذه الكلمة',
        issueEn: 'Word not heard',
        tajweedRules: detectTajweedRulesInWord(w, expectedWords[idx + 1]),
      };
    }
    const color: RecitationWordColor =
      r.status === 'correct' ? 'green' : r.status === 'close' ? 'yellow' : 'red';
    return {
      index: idx,
      expectedWord: w,
      color,
      heardWord: r.matchedWord,
      issueAr: color === 'green' ? undefined : r.hintAr,
      issueEn: color === 'green' ? undefined : r.hintEn,
      tajweedRules: r.tajweedRules,
    };
  });

  const allGreen = words.length > 0 && words.every((w) => w.color === 'green');
  return {
    words,
    allGreen,
    score: scored.overall,
    source: 'local_offline',
    heardTranscript: transcript,
    summaryAr: allGreen
      ? 'تدقيق محلي (بدون إنترنت): الكلمات مطابقة — تدقيق التشكيل الصوتي يعمل عند الاتصال.'
      : scored.summaryAr,
    summaryEn: allGreen
      ? 'Offline check: words matched — acoustic tashkeel audit runs when online.'
      : scored.summaryEn,
  };
}

/**
 * Converts a browser-recorded audio Blob (webm/ogg/mp4) into a standard
 * 16kHz mono 16-bit PCM WAV Blob so the server silence gate and acoustic
 * analyzer always receive clean, universally decodable PCM audio.
 */
export async function convertAudioBlobToWav16k(blob: Blob): Promise<Blob> {
  if (typeof window === 'undefined') return blob;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return blob;

  let ctx: AudioContext | null = null;
  try {
    const arrayBuf = await blob.arrayBuffer();
    ctx = new AudioCtx();
    const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
    const targetRate = 16000;
    const targetLength = Math.max(1, Math.round(decoded.duration * targetRate));
    const offline = new OfflineAudioContext(1, targetLength, targetRate);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    src.connect(offline.destination);
    src.start(0);
    const rendered = await offline.startRendering();
    const samples = rendered.getChannelData(0);

    const dataLen = samples.length * 2;
    const wavBuf = new ArrayBuffer(44 + dataLen);
    const view = new DataView(wavBuf);

    const writeAscii = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeAscii(0, 'RIFF');
    view.setUint32(4, 36 + dataLen, true);
    writeAscii(8, 'WAVE');
    writeAscii(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, targetRate, true);
    view.setUint32(28, targetRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeAscii(36, 'data');
    view.setUint32(40, dataLen, true);

    let offset = 44;
    for (let i = 0; i < samples.length; i++) {
      const clamped = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
      offset += 2;
    }

    return new Blob([wavBuf], { type: 'audio/wav' });
  } catch {
    return blob;
  } finally {
    if (ctx) {
      ctx.close().catch(() => {});
    }
  }
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = res.indexOf(',');
      resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
    };
    reader.onerror = () => reject(new Error('Failed to encode audio blob'));
    reader.readAsDataURL(blob);
  });
}

/**
 * Sends the recorded ayah audio clip (encoded as clean 16kHz WAV when possible)
 * to `/api/quran/recitation-audit` for BLIND forensic acoustic word & Tashkeel verification.
 * NEVER sends Chrome's biased liveTranscript to the server!
 */
export async function auditAyahRecitationAudio(params: {
  audioBlob: Blob | null;
  expectedAyah: string;
  expectedImlaei?: string;
  surahNumber: number;
  ayahNumber: number;
  liveTranscript: string;
}): Promise<AyahRecitationAuditResult> {
  const { audioBlob, expectedAyah, expectedImlaei, surahNumber, ayahNumber, liveTranscript } = params;
  const expectedWords = extractAyahRecitationWords(expectedAyah);
  const expectedImlaeiWords = expectedImlaei ? extractAyahRecitationWords(expectedImlaei) : [];

  const canCallServer =
    typeof navigator !== 'undefined' &&
    navigator.onLine !== false &&
    audioBlob &&
    audioBlob.size >= 800 &&
    audioBlob.size <= 4_500_000;

  if (canCallServer && audioBlob) {
    try {
      const wavOrOriginal = await convertAudioBlobToWav16k(audioBlob);
      const audioBase64 = await blobToBase64(wavOrOriginal);
      const rawMime = (wavOrOriginal.type || 'audio/wav').split(';')[0].trim().toLowerCase();
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 22000);

      const response = await fetch('/api/quran/recitation-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          audioBase64,
          mimeType: rawMime || 'audio/wav',
          expectedAyah,
          expectedImlaei: expectedImlaei || undefined,
          expectedWords,
          expectedImlaeiWords: expectedImlaeiWords.length > 0 ? expectedImlaeiWords : undefined,
          surahNumber,
          ayahNumber,
        }),
      });
      window.clearTimeout(timeout);

      if (response.ok) {
        const payload = (await response.json()) as {
          ok?: boolean;
          audit?: {
            heardTranscript?: string;
            score?: number;
            summaryAr?: string;
            summaryEn?: string;
            words?: Array<{
              index?: number;
              status?: 'green' | 'yellow' | 'red';
              heardWord?: string;
              issueAr?: string;
              issueEn?: string;
              tajweedRule?: string;
            }>;
          };
        };

        if (payload?.ok && payload.audit && Array.isArray(payload.audit.words) && payload.audit.words.length > 0) {
          const validRuleIds = new Set<string>(Object.keys(TAJWEED_RULES));
          const mapped: LiveRecitationWordState[] = expectedWords.map((w, idx) => {
            const found =
              payload.audit?.words?.find((item) => item.index === idx) ||
              payload.audit?.words?.[idx];
            const status: RecitationWordColor =
              found?.status === 'green' || found?.status === 'yellow' || found?.status === 'red'
                ? found.status
                : 'red';
            const baseRules = detectTajweedRulesInWord(w, expectedWords[idx + 1]);
            const extraRule =
              found?.tajweedRule && validRuleIds.has(found.tajweedRule)
                ? (found.tajweedRule as TajweedRuleId)
                : null;
            const mergedRules =
              extraRule && !baseRules.includes(extraRule)
                ? [extraRule, ...baseRules]
                : baseRules;

            return {
              index: idx,
              expectedWord: w,
              color: status,
              heardWord: found?.heardWord || null,
              issueAr: status === 'green' ? undefined : found?.issueAr || undefined,
              issueEn: status === 'green' ? undefined : found?.issueEn || undefined,
              tajweedRules: mergedRules,
            };
          });

          const allGreen = mapped.length > 0 && mapped.every((w) => w.color === 'green');
          const greenCount = mapped.filter((w) => w.color === 'green').length;
          const yellowCount = mapped.filter((w) => w.color === 'yellow').length;
          const computedScore = Math.round(
            ((greenCount + yellowCount * 0.55) / Math.max(1, mapped.length)) * 100
          );

          return {
            words: mapped,
            allGreen,
            score:
              typeof payload.audit.score === 'number'
                ? Math.max(0, Math.min(100, Math.round(payload.audit.score)))
                : computedScore,
            source: 'audio_ai',
            heardTranscript: payload.audit.heardTranscript ?? '',
            summaryAr:
              payload.audit.summaryAr ||
              (allGreen
                ? 'ما شاء الله! الكلمات والتشكيل سليمة ١٠٠٪.'
                : 'راجع الكلمات الملوّنة بالأصفر (التشكيل) أو الأحمر ثم أعد التسميع.'),
            summaryEn:
              payload.audit.summaryEn ||
              (allGreen
                ? 'MashaAllah! Words and tashkeel are 100% accurate.'
                : 'Review highlighted yellow (tashkeel) or red words, then recite again.'),
          };
        }
      }
    } catch {
      // Fall through cleanly to local offline scoring
    }
  }

  return buildLocalOfflineAudit(expectedAyah, liveTranscript);
}
