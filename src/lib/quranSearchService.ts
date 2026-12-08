import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import {
  damerauLevenshtein,
  extractArabicRoot,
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

/**
 * Smart All-Quran Search across all 6,236 Ayahs:
 * - Handles Surah name + Ayah number
 * - Handles Arabic without diacritics, hamza differences, taa marbuta
 * - Handles spelling typos via Damerau-Levenshtein & approximate Arabic roots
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
    // If the user explicitly typed a Surah + Ayah number (like "البقرة 255" or "2:255"), return immediately
    if (directRef.ayahNumber && /\d/.test(trimmed)) {
      return results;
    }
  }

  const normQuery = normalizeArabicText(trimmed);
  const queryTokens = tokenizeNormalized(trimmed);
  if (!normQuery) return results;

  // Fast exact / normalized phrase scan across all 6,236 ayahs
  for (const ayah of corpus) {
    if (ayah.normText.includes(normQuery)) {
      results.push({
        surahNumber: ayah.surahNumber,
        surahNameAr: ayah.surahNameAr,
        surahNameEn: ayah.surahNameEn,
        ayahNumber: ayah.ayahNumber,
        globalNumber: ayah.globalNumber,
        text: ayah.rawText,
        score: 200,
        matchType: 'exact',
      });
    }
  }

  // If fewer than 12 exact phrase hits, run multi-token + Arabic root + fuzzy typo scan
  if (results.length < 12 && queryTokens.length > 0) {
    const seenGlobals = new Set(results.map((r) => r.globalNumber));
    const qRoots = queryTokens.map((qt) => extractArabicRoot(qt));
    const minNeeded = Math.max(1, Math.ceil(queryTokens.length * 0.65));

    for (const ayah of corpus) {
      if (seenGlobals.has(ayah.globalNumber)) continue;

      let matched = 0;
      let score = 0;
      let kind: 'normalized' | 'fuzzy' = 'normalized';

      for (let i = 0; i < queryTokens.length; i++) {
        const qt = queryTokens[i];
        const qr = qRoots[i];

        if (ayah.normText.includes(qt)) {
          matched += 1;
          score += 36;
          continue;
        }

        // Approximate Arabic root or typo match on words inside this ayah
        let wordHit = false;
        const maxDist = qt.length >= 6 ? 2 : qt.length >= 4 ? 1 : 0;

        for (const dw of ayah.words) {
          if (qr.length >= 3 && extractArabicRoot(dw) === qr) {
            matched += 1;
            score += 22;
            kind = 'fuzzy';
            wordHit = true;
            break;
          }
          if (maxDist > 0 && Math.abs(dw.length - qt.length) <= maxDist) {
            const dist = damerauLevenshtein(qt, dw);
            if (dist <= maxDist) {
              matched += 1;
              score += dist === 1 ? 18 : 11;
              kind = 'fuzzy';
              wordHit = true;
              break;
            }
          }
        }

        if (!wordHit && queryTokens.length - (i + 1) + matched < minNeeded) {
          break; // early exit for speed across 6,236 ayahs
        }
      }

      if (matched >= minNeeded) {
        results.push({
          surahNumber: ayah.surahNumber,
          surahNameAr: ayah.surahNameAr,
          surahNameEn: ayah.surahNameEn,
          ayahNumber: ayah.ayahNumber,
          globalNumber: ayah.globalNumber,
          text: ayah.rawText,
          score: score + (matched === queryTokens.length ? 20 : 0),
          matchType: kind,
        });
      }
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.globalNumber - b.globalNumber)
    .slice(0, maxResults);
}
