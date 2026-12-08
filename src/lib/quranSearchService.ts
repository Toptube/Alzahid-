import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import {
  damerauLevenshtein,
  normalizeArabicText,
  tokenizeNormalized,
} from './arabicSearch';
import type { Language } from '../types/zahed';

export interface QuranSearchHit {
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahNumber: number;
  globalNumber: number;
  text: string;
  score: number;
  matchType: 'reference' | 'exact' | 'normalized' | 'fuzzy';
}

interface CachedAyah {
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahNumber: number;
  globalNumber: number;
  rawText: string;
  normText: string;
  words: string[];
}

let cachedArabicAyahs: CachedAyah[] | null = null;
let cachedEnglishAyahs: CachedAyah[] | null = null;
let loadingArabicPromise: Promise<CachedAyah[]> | null = null;
let loadingEnglishPromise: Promise<CachedAyah[]> | null = null;

async function ensureCorpus(lang: Language): Promise<CachedAyah[]> {
  if (lang === 'ar') {
    if (cachedArabicAyahs) return cachedArabicAyahs;
    if (!loadingArabicPromise) {
      loadingArabicPromise = fetch('https://api.alquran.cloud/v1/quran/quran-simple-clean')
        .then((r) => {
          if (!r.ok) throw new Error('Failed to load Quran search index');
          return r.json();
        })
        .then((json) => {
          const surahs = json?.data?.surahs || [];
          const flat: CachedAyah[] = [];
          for (const s of surahs) {
            const meta = QURAN_SURAHS.find((m) => m.number === s.number);
            const sNameAr = meta?.nameAr || String(s.name || '');
            const sNameEn = meta?.nameEn || String(s.englishName || '');
            for (const a of s.ayahs || []) {
              const rawText = String(a.text || '').replace(/^\uFEFF/, '');
              const normText = normalizeArabicText(rawText);
              flat.push({
                surahNumber: Number(s.number),
                surahNameAr: sNameAr,
                surahNameEn: sNameEn,
                ayahNumber: Number(a.numberInSurah),
                globalNumber: Number(a.number),
                rawText,
                normText,
                words: normText.split(' ').filter((w) => w.length >= 2),
              });
            }
          }
          cachedArabicAyahs = flat;
          return flat;
        })
        .finally(() => {
          loadingArabicPromise = null;
        });
    }
    return loadingArabicPromise;
  }

  if (cachedEnglishAyahs) return cachedEnglishAyahs;
  if (!loadingEnglishPromise) {
    loadingEnglishPromise = fetch('https://api.alquran.cloud/v1/quran/en.sahih')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to load English Quran search index');
        return r.json();
      })
      .then((json) => {
        const surahs = json?.data?.surahs || [];
        const flat: CachedAyah[] = [];
        for (const s of surahs) {
          const meta = QURAN_SURAHS.find((m) => m.number === s.number);
          const sNameAr = meta?.nameAr || String(s.name || '');
          const sNameEn = meta?.nameEn || String(s.englishName || '');
          for (const a of s.ayahs || []) {
            const rawText = String(a.text || '');
            const normText = normalizeArabicText(rawText);
            flat.push({
              surahNumber: Number(s.number),
              surahNameAr: sNameAr,
              surahNameEn: sNameEn,
              ayahNumber: Number(a.numberInSurah),
              globalNumber: Number(a.number),
              rawText,
              normText,
              words: normText.split(' ').filter((w) => w.length >= 2),
            });
          }
        }
        cachedEnglishAyahs = flat;
        return flat;
      })
      .finally(() => {
        loadingEnglishPromise = null;
      });
  }
  return loadingEnglishPromise;
}

/**
 * Parses direct Surah:Ayah references such as:
 * - "2:255" or "2 255"
 * - "البقرة 255" or "سورة البقرة آية 255"
 * - "Al-Baqara 255"
 */
export function parseDirectQuranReference(
  rawQuery: string
): { surahNumber: number; ayahNumber?: number } | null {
  const norm = normalizeArabicText(rawQuery);
  if (!norm) return null;

  // Pattern 1: "2:255" or "2 255"
  const numericPair = norm.match(/^(\d{1,3})\s+(\d{1,3})$/);
  if (numericPair) {
    const sNum = Number(numericPair[1]);
    const aNum = Number(numericPair[2]);
    const meta = QURAN_SURAHS.find((s) => s.number === sNum);
    if (meta && aNum >= 1 && aNum <= meta.ayahCount) {
      return { surahNumber: sNum, ayahNumber: aNum };
    }
  }

  // Pattern 2: single number 1..114 -> surah
  if (/^\d{1,3}$/.test(norm)) {
    const sNum = Number(norm);
    if (sNum >= 1 && sNum <= 114) {
      return { surahNumber: sNum, ayahNumber: 1 };
    }
  }

  // Pattern 3: Surah name + optional Ayah number (e.g., "البقره 255", "سورة الكهف 10", "يوسف")
  const cleaned = norm
    .replace(/\b(سوره|ايه|آيه|رقم|surah|ayah|verse)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const numMatch = cleaned.match(/(\d{1,3})/);
  const extractedAyah = numMatch ? Number(numMatch[1]) : undefined;
  const textPart = cleaned.replace(/\d+/g, '').trim();

  if (textPart.length >= 2) {
    for (const s of QURAN_SURAHS) {
      const sAr = normalizeArabicText(s.nameAr);
      const sEn = normalizeArabicText(s.nameEn);
      if (
        sAr === textPart ||
        sEn === textPart ||
        (textPart.length >= 3 && (sAr.includes(textPart) || sEn.includes(textPart)))
      ) {
        if (extractedAyah && extractedAyah >= 1 && extractedAyah <= s.ayahCount) {
          return { surahNumber: s.number, ayahNumber: extractedAyah };
        }
        if (!extractedAyah) {
          return { surahNumber: s.number, ayahNumber: 1 };
        }
      }
    }
  }

  return null;
}

const ATTACHED_AR_PREFIXES = ['وال', 'بال', 'فال', 'كال', 'ولل', 'فلل', 'ال', 'لل', 'وب', 'ول', 'وف', 'وك', 'و', 'ف', 'ب', 'ل', 'ك'];

function stripSingleQuranPrefix(word: string): string {
  for (const pre of ATTACHED_AR_PREFIXES) {
    if (word.startsWith(pre) && word.length - pre.length >= 3) {
      return word.slice(pre.length);
    }
  }
  return word;
}

/**
 * Checks whether a Quranic word strictly matches a query token:
 * - Exact normalized match (e.g. الطلاق === الطلاق)
 * - Prefix-stripped exact match (e.g. والطلاق / فالطلاق / طلاق === الطلاق)
 * - Direct derived stem match ONLY when the query bare stem is at the START of the word stem
 *   (e.g. طلقتم / طلقها / طلاقه match طلاق, while انطلقوا starts with انط -> REJECTED!)
 */
function matchesQuranWordPrecisely(ayahWord: string, qToken: string, qBare: string): 'exact' | 'stem' | null {
  if (ayahWord === qToken) return 'exact';
  const wBare = stripSingleQuranPrefix(ayahWord);
  if (wBare === qBare || ayahWord === qBare || wBare === qToken) return 'exact';

  // Allow direct suffix/possessive inflection (e.g. طلاق -> طلاقهن / طلاقها, صبر -> صبرهم / صبروا)
  // NEVER allow unrelated verb form prefixes like انطلقوا (starts with ان-)!
  if (qBare.length >= 3 && wBare.startsWith(qBare)) {
    return 'stem';
  }
  return null;
}

/**
 * Smart All-Quran Search across all 6,236 Ayahs:
 * - Handles Surah name + Ayah number
 * - Handles Arabic without diacritics, hamza differences, taa marbuta
 * - Precisely matches exact words and attached Arabic prefixes (و/ف/ب/ل/ك/ال)
 *   WITHOUT pulling in unrelated roots/verb forms (e.g. "الطلاق" never matches "انطلقوا")
 * - Applies strict spelling-typo tolerance (edit distance 1) only when exact hits are scarce
 */
export async function searchAllQuranAyahs(
  rawQuery: string,
  lang: Language,
  maxResults = 35
): Promise<QuranSearchHit[]> {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];

  const corpus = await ensureCorpus(lang);
  const results: QuranSearchHit[] = [];

  // 1. Direct Surah / Ayah reference hit goes FIRST
  const directRef = parseDirectQuranReference(trimmed);
  if (directRef) {
    const targetAyahNum = directRef.ayahNumber || 1;
    const hit = corpus.find(
      (a) => a.surahNumber === directRef.surahNumber && a.ayahNumber === targetAyahNum
    );
    if (hit) {
      results.push({
        surahNumber: hit.surahNumber,
        surahNameAr: hit.surahNameAr,
        surahNameEn: hit.surahNameEn,
        ayahNumber: hit.ayahNumber,
        globalNumber: hit.globalNumber,
        text: hit.rawText,
        score: 500,
        matchType: 'reference',
      });
    }
    if (directRef.ayahNumber && /\d/.test(trimmed)) {
      return results;
    }
  }

  const normQuery = normalizeArabicText(trimmed);
  const queryTokens = tokenizeNormalized(trimmed);
  if (!normQuery) return results;

  const seenGlobals = new Set(results.map((r) => r.globalNumber));
  const queryIsMultiWord = queryTokens.length > 1;
  const queryBareTokens = queryTokens.map((qt) => stripSingleQuranPrefix(qt));

  // 2. Precise exact phrase & whole-word/prefix scan across all 6,236 ayahs
  for (const ayah of corpus) {
    if (seenGlobals.has(ayah.globalNumber)) continue;

    // Multi-word exact phrase check
    if (queryIsMultiWord && ayah.normText.includes(normQuery)) {
      seenGlobals.add(ayah.globalNumber);
      results.push({
        surahNumber: ayah.surahNumber,
        surahNameAr: ayah.surahNameAr,
        surahNameEn: ayah.surahNameEn,
        ayahNumber: ayah.ayahNumber,
        globalNumber: ayah.globalNumber,
        text: ayah.rawText,
        score: 260,
        matchType: 'exact',
      });
      continue;
    }

    // Word-by-word precise matching (no unrelated substrings or loose triliteral roots!)
    let exactHits = 0;
    let stemHits = 0;
    for (let i = 0; i < queryTokens.length; i++) {
      const qt = queryTokens[i];
      const qb = queryBareTokens[i];
      let best: 'exact' | 'stem' | null = null;
      for (const dw of ayah.words) {
        const m = matchesQuranWordPrecisely(dw, qt, qb);
        if (m === 'exact') {
          best = 'exact';
          break;
        }
        if (m === 'stem') {
          best = 'stem';
        }
      }
      if (best === 'exact') exactHits += 1;
      else if (best === 'stem') stemHits += 1;
    }

    const totalPrecise = exactHits + stemHits;
    const minNeeded = queryIsMultiWord ? Math.ceil(queryTokens.length * 0.75) : 1;
    if (totalPrecise >= minNeeded) {
      seenGlobals.add(ayah.globalNumber);
      results.push({
        surahNumber: ayah.surahNumber,
        surahNameAr: ayah.surahNameAr,
        surahNameEn: ayah.surahNameEn,
        ayahNumber: ayah.ayahNumber,
        globalNumber: ayah.globalNumber,
        text: ayah.rawText,
        score: exactHits * 110 + stemHits * 75 + (totalPrecise === queryTokens.length ? 40 : 0),
        matchType: exactHits === queryTokens.length ? 'exact' : 'normalized',
      });
    }
  }

  // 3. Strict Typo Tolerance ONLY when exact matches are very few (< 5)
  // Distance <= 1 on same-start bare stems (e.g. "الطلااق" -> "الطلاق", "الرحماان" -> "الرحمن")
  // NEVER matches unrelated forms like "انطلقوا" for "الطلاق"!
  if (results.length < 5 && queryTokens.length > 0) {
    const minNeeded = Math.max(1, Math.ceil(queryTokens.length * 0.75));

    for (const ayah of corpus) {
      if (seenGlobals.has(ayah.globalNumber)) continue;

      let matched = 0;
      let score = 0;

      for (let i = 0; i < queryTokens.length; i++) {
        const qt = queryTokens[i];
        const qb = queryBareTokens[i];
        if (qb.length < 4) continue;

        let wordHit = false;
        for (const dw of ayah.words) {
          const wb = stripSingleQuranPrefix(dw);
          // Require matching first letter AND length difference <= 1 so spelling typos match
          // without matching completely different Arabic words/verbs!
          if (wb.length < 3 || wb[0] !== qb[0]) continue;
          if (Math.abs(wb.length - qb.length) > 1) continue;

          const dist = damerauLevenshtein(qb, wb);
          if (dist === 1) {
            matched += 1;
            score += 24;
            wordHit = true;
            break;
          }
          if (qt.length >= 5 && Math.abs(dw.length - qt.length) <= 1 && damerauLevenshtein(qt, dw) === 1) {
            matched += 1;
            score += 24;
            wordHit = true;
            break;
          }
        }

        if (!wordHit && queryTokens.length - (i + 1) + matched < minNeeded) {
          break;
        }
      }

      if (matched >= minNeeded) {
        seenGlobals.add(ayah.globalNumber);
        results.push({
          surahNumber: ayah.surahNumber,
          surahNameAr: ayah.surahNameAr,
          surahNameEn: ayah.surahNameEn,
          ayahNumber: ayah.ayahNumber,
          globalNumber: ayah.globalNumber,
          text: ayah.rawText,
          score,
          matchType: 'fuzzy',
        });
      }
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.globalNumber - b.globalNumber)
    .slice(0, maxResults);
}
