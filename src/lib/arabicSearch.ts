/**
 * Al-Zahid Arabic Scholarly Search Engine
 *
 * Features:
 * 1. Full Arabic normalization (Hamzat, Taa Marbuta, Alif Maqsura, Tashkeel,
 *    Quranic diacritical marks, Tatweel, Arabic-Indic numerals).
 * 2. Approximate Arabic Root Stemmer (ISRI-inspired prefix/suffix + morphological
 *    pattern reduction) so derivatives like (الرحمة / الرحيم / يرحم) share root "رحم".
 * 3. Damerau-Levenshtein typo tolerance & "Did you mean...?" suggestions.
 */

const ARABIC_INDIC_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

const ARABIC_STOP_WORDS = new Set([
  'في',
  'من',
  'علي',
  'الي',
  'عن',
  'مع',
  'هذا',
  'هذه',
  'ذلك',
  'تلك',
  'التي',
  'الذي',
  'الذين',
  'ما',
  'لا',
  'ان',
  'كان',
  'قد',
  'او',
  'ثم',
  'هو',
  'هي',
  'هم',
  'كما',
  'كل',
  'بين',
  'عند',
  'منذ',
  'the',
  'and',
  'for',
  'with',
  'from',
  'that',
  'this',
  'what',
  'is',
  'are',
  'was',
  'were',
  'of',
  'in',
  'to',
  'on',
  'at',
  'by',
  'it',
  'an',
  'as',
  'be',
  'or',
  'do',
  'does',
  'did',
  'how',
  'why',
  'who',
  'which',
  'when',
  'where',
  'can',
  'about',
  'into',
]);

/**
 * Full Arabic & English text normalization:
 * - Removes all Harakat / Tashkeel and Quranic pause/annotation marks
 * - Removes Tatweel (ـ)
 * - Unifies Alif forms (أ إ آ ٱ -> ا)
 * - Unifies Taa Marbuta (ة -> ه)
 * - Unifies Alif Maqsura (ى -> ي)
 * - Normalizes Hamza seats (ؤ -> و, ئ -> ي)
 * - Normalizes Arabic-Indic digits
 */
export function normalizeArabicText(input: string): string {
  if (!input) return '';
  return input
    .toLowerCase()
    .replace(/[٠-٩]/g, (d) => ARABIC_INDIC_MAP[d] || d)
    // Strip Arabic diacritics, superscript alif, Quranic annotation marks
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    // Strip Tatweel
    .replace(/\u0640/g, '')
    // Normalize Hamzat & Alif variants
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    // Normalize Taa Marbuta & Alif Maqsura
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    // Clean punctuation to single spaces
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeNormalized(input: string): string[] {
  const norm = normalizeArabicText(input);
  if (!norm) return [];
  return norm
    .split(' ')
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !ARABIC_STOP_WORDS.has(t));
}

const PREFIXES_3 = ['وال', 'بال', 'كال', 'فال', 'ولل', 'فلل', 'است', 'مست', 'تست', 'يست', 'نست'];
const PREFIXES_2 = ['ال', 'لل', 'وب', 'ول', 'وف', 'وك', 'سي', 'ست', 'سن', 'مت', 'من', 'ان', 'ات'];
const PREFIXES_1 = ['و', 'ف', 'ب', 'ك', 'ل', 'ي', 'ت', 'ن', 'ا', 'م'];

const SUFFIXES_3 = ['هما', 'كما', 'تكم', 'تهم', 'تان', 'تين', 'يون', 'يين', 'ايه'];
const SUFFIXES_2 = ['ون', 'ين', 'ات', 'ان', 'هم', 'هن', 'كم', 'كن', 'ها', 'نا', 'يه', 'تي', 'تم', 'تن', 'وا'];
const SUFFIXES_1 = ['ه', 'ي', 'ك', 'ت', 'ا', 'ن'];

/**
 * ISRI-inspired approximate Arabic triliteral root extractor.
 * Designed for high-recall Arabic scholarly search without external NLP APIs.
 */
export function extractArabicRoot(rawWord: string): string {
  const norm = normalizeArabicText(rawWord);
  if (!norm || !/^[\u0621-\u064A]+$/.test(norm)) return norm;
  if (norm.length <= 3) return norm;

  let w = norm;

  // Step 1: Strip definite article & common multi-char prefixes
  for (const pre of PREFIXES_3) {
    if (w.startsWith(pre) && w.length - pre.length >= 3) {
      w = w.slice(pre.length);
      break;
    }
  }
  for (const pre of PREFIXES_2) {
    if (w.startsWith(pre) && w.length - pre.length >= 3) {
      w = w.slice(pre.length);
      break;
    }
  }

  // Step 2: Strip common suffixes
  for (const suf of SUFFIXES_3) {
    if (w.endsWith(suf) && w.length - suf.length >= 3) {
      w = w.slice(0, -suf.length);
      break;
    }
  }
  for (const suf of SUFFIXES_2) {
    if (w.endsWith(suf) && w.length - suf.length >= 3) {
      w = w.slice(0, -suf.length);
      break;
    }
  }
  if (w.length > 3) {
    for (const suf of SUFFIXES_1) {
      if (w.endsWith(suf) && w.length - 1 >= 3) {
        w = w.slice(0, -1);
        break;
      }
    }
  }

  // Step 3: Strip single-letter prefix if still > 3
  if (w.length > 3) {
    for (const pre of PREFIXES_1) {
      if (w.startsWith(pre) && w.length - 1 >= 3) {
        w = w.slice(1);
        break;
      }
    }
  }

  // Step 4: Reduce common 4-letter / 5-letter morphological infixes (فاعل، فعيل، فعول، فعال، افتعل)
  if (w.length === 4) {
    // Pattern فاعل (2nd letter ا): رحم <- راحـم، صبر <- صابر
    if (w[1] === 'ا') return w[0] + w[2] + w[3];
    // Pattern فعيل / فعول / فعال (3rd letter ي / و / ا): رحيم -> رحم، غفور -> غفر، سلام -> سلم
    if (w[2] === 'ي' || w[2] === 'و' || w[2] === 'ا') return w[0] + w[1] + w[3];
    // Pattern تفعيل / مفعل (starts with م or ت): مسجد -> سجد، تفسير -> فسر
    if (w[0] === 'م' || w[0] === 'ت') return w.slice(1);
  }

  if (w.length === 5) {
    // Pattern تفعيل (ت + C1 + C2 + ي + C3): تفسير -> فسر، توحيد -> وحد
    if (w[0] === 'ت' && w[3] === 'ي') return w[1] + w[2] + w[4];
    // Pattern مفعول (م + C1 + C2 + و + C3): مكتوب -> كتب، محفوظ -> حفظ
    if (w[0] === 'م' && w[3] === 'و') return w[1] + w[2] + w[4];
    // Pattern مفاعل (م + C1 + ا + C2 + C3)
    if (w[0] === 'م' && w[2] === 'ا') return w[1] + w[3] + w[4];
    // Pattern افتعل (ا + C1 + ت + C2 + C3) or C1 + ت + C2 + ا + C3
    if (w[1] === 'ت' && (w[3] === 'ا' || w[3] === 'ي')) return w[0] + w[2] + w[4];
    // Pattern فعالل / فعلان
    if (w[2] === 'ا' || w[3] === 'ا') {
      const stripped = w.replace('ا', '');
      if (stripped.length >= 3) return stripped.slice(0, 3);
    }
  }

  return w;
}

/**
 * Damerau-Levenshtein edit distance for Arabic & English typo tolerance.
 */
export function damerauLevenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (la === 0) return lb;
  if (lb === 0) return la;
  if (Math.abs(la - lb) > 3) return Math.abs(la - lb);

  const dp: number[][] = Array.from({ length: la + 1 }, () => new Array<number>(lb + 1).fill(0));
  for (let i = 0; i <= la; i++) dp[i][0] = i;
  for (let j = 0; j <= lb; j++) dp[0][j] = j;

  for (let i = 1; i <= la; i++) {
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[la][lb];
}

export type SearchMatchKind = 'exact' | 'normalized' | 'root' | 'fuzzy';

export interface SearchScoreResult {
  score: number;
  matchKind: SearchMatchKind;
  matchedTerms: string[];
}

export function scoreDocumentAgainstQuery(
  rawQuery: string,
  fields: {
    title: string;
    subtitle?: string;
    body?: string;
    tags?: string[];
    source?: string;
  }
): SearchScoreResult | null {
  const normQuery = normalizeArabicText(rawQuery);
  if (!normQuery) return { score: 1, matchKind: 'exact', matchedTerms: [] };

  const normTitle = normalizeArabicText(fields.title);
  const normSub = normalizeArabicText(fields.subtitle || '');
  const normBody = normalizeArabicText(fields.body || '');
  const normTags = (fields.tags || []).map((t) => normalizeArabicText(t)).join(' ');
  const normSource = normalizeArabicText(fields.source || '');

  const fullHaystack = `${normTitle} ${normSub} ${normTags} ${normSource} ${normBody}`.trim();

  // 1. Direct exact / normalized phrase hit
  if (fields.title.toLowerCase().includes(rawQuery.trim().toLowerCase())) {
    return { score: 120, matchKind: 'exact', matchedTerms: [rawQuery.trim()] };
  }
  if (normTitle.includes(normQuery)) {
    return { score: 105, matchKind: 'normalized', matchedTerms: [normQuery] };
  }
  if (normTags.includes(normQuery) || normSource.includes(normQuery)) {
    return { score: 92, matchKind: 'normalized', matchedTerms: [normQuery] };
  }
  if (normSub.includes(normQuery) || normBody.includes(normQuery)) {
    return { score: 85, matchKind: 'normalized', matchedTerms: [normQuery] };
  }

  // 2. Token-by-token matching (Normalized, Approximate Root, Fuzzy Typo)
  const queryTokens = tokenizeNormalized(rawQuery);
  if (queryTokens.length === 0) return null;

  const docWords = Array.from(new Set(fullHaystack.split(' ').filter((w) => w.length >= 2)));
  const docRoots = new Set(docWords.map((w) => extractArabicRoot(w)));

  let totalScore = 0;
  let matchedCount = 0;
  let bestKind: SearchMatchKind = 'fuzzy';
  const matchedTerms: string[] = [];

  for (const qToken of queryTokens) {
    const qRoot = extractArabicRoot(qToken);

    if (normTitle.includes(qToken)) {
      totalScore += 35;
      matchedCount += 1;
      bestKind = 'normalized';
      matchedTerms.push(qToken);
      continue;
    }

    if (fullHaystack.includes(qToken)) {
      totalScore += 24;
      matchedCount += 1;
      bestKind = 'normalized';
      matchedTerms.push(qToken);
      continue;
    }

    // Approximate Arabic Root match
    if (qRoot.length >= 3 && docRoots.has(qRoot)) {
      totalScore += 18;
      matchedCount += 1;
      if (bestKind === 'fuzzy') bestKind = 'root';
      matchedTerms.push(qRoot);
      continue;
    }

    // Typo tolerance (edit distance <= 1 for 4..6 chars, <= 2 for 7+ chars)
    if (qToken.length >= 4) {
      const maxDist = qToken.length >= 7 ? 2 : 1;
      let bestFuzzyWord: string | null = null;
      let bestDist = maxDist + 1;

      for (const dw of docWords) {
        if (Math.abs(dw.length - qToken.length) > maxDist) continue;
        const dist = damerauLevenshtein(qToken, dw);
        if (dist <= maxDist && dist < bestDist) {
          bestDist = dist;
          bestFuzzyWord = dw;
        }
      }

      if (bestFuzzyWord) {
        totalScore += bestDist === 1 ? 14 : 9;
        matchedCount += 1;
        matchedTerms.push(bestFuzzyWord);
      }
    }
  }

  // Require at least 50% of query tokens to match
  const minRequired = Math.max(1, Math.ceil(queryTokens.length * 0.6));
  if (matchedCount < minRequired) return null;

  return {
    score: totalScore + (matchedCount === queryTokens.length ? 15 : 0),
    matchKind: bestKind,
    matchedTerms: Array.from(new Set(matchedTerms)),
  };
}

/**
 * Finds the closest "Did you mean...?" suggestion from a vocabulary of known
 * encyclopedia titles, branch titles, tags, and published entry titles.
 */
export function findDidYouMeanSuggestion(
  rawQuery: string,
  vocabulary: string[]
): string | null {
  const normQ = normalizeArabicText(rawQuery);
  if (normQ.length < 3) return null;

  let bestTerm: string | null = null;
  let bestDistance = 99;

  const seen = new Set<string>();
  for (const term of vocabulary) {
    const clean = term.trim();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);

    const normT = normalizeArabicText(clean);
    if (!normT || normT === normQ) return null; // exact match already exists

    const maxAllowed = normQ.length >= 7 ? 2 : 1;
    // Check whole term or individual words inside term
    const candidates = [normT, ...normT.split(' ').filter((w) => w.length >= 3)];
    for (const cand of candidates) {
      if (Math.abs(cand.length - normQ.length) > maxAllowed) continue;
      const d = damerauLevenshtein(normQ, cand);
      if (d > 0 && d <= maxAllowed && d < bestDistance) {
        bestDistance = d;
        bestTerm = clean;
      }
    }
  }

  return bestTerm;
}

/**
 * Extracts a concise relevant excerpt around the first matched term.
 */
export function buildExcerptSnippet(text: string, rawQuery: string, maxLen = 200): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;

  const qTokens = tokenizeNormalized(rawQuery);
  if (qTokens.length === 0) return `${clean.slice(0, maxLen)}…`;

  const words = clean.split(' ');
  const hitIndex = words.findIndex((w) => {
    const nw = normalizeArabicText(w);
    return qTokens.some((qt) => nw.includes(qt) || extractArabicRoot(nw) === extractArabicRoot(qt));
  });

  if (hitIndex <= 6) {
    return `${clean.slice(0, maxLen)}…`;
  }

  const start = Math.max(0, hitIndex - 6);
  const excerpt = words.slice(start, start + 34).join(' ');
  return `…${excerpt.slice(0, maxLen)}…`;
}

/**
 * Space-insensitive, Hamza-agnostic, and typo-tolerant Arabic/English name matcher.
 * Examples that all match accurately:
 * - "عبد الباسط" <-> "عبدالباسط عبدالصمد"
 * - "احمد العجمي" / "إحمد" <-> "أحمد بن علي العجمي"
 * - "الحصرى" / "الحصري" <-> "محمود خليل الحصري"
 * - "المنشوى" <-> "محمد صديق المنشاوي"
 */
export function matchesArabicNameSmart(rawQuery: string, rawTarget: string): boolean {
  const normQ = normalizeArabicText(rawQuery);
  if (!normQ) return true;
  const normT = normalizeArabicText(rawTarget);
  if (!normT) return false;

  // 1. Direct normalized substring match
  if (normT.includes(normQ)) return true;

  // 2. Space-collapsed match (solves "عبد الباسط" vs "عبدالباسط", "عبد الله" vs "عبدالله", "أبو بكر" vs "ابوبكر")
  const compactQ = normQ.replace(/\s+/g, '');
  const compactT = normT.replace(/\s+/g, '');
  if (compactQ.length >= 2 && compactT.includes(compactQ)) return true;

  // 3. Compound prefix merge ("عبد ال..." -> "عبدال...", "ابو ال..." -> "ابوال...")
  const mergeCompounds = (s: string) =>
    s
      .replace(/\bعبد\s+(ال)?/g, 'عبد$1')
      .replace(/\bابو\s+(ال)?/g, 'ابو$1')
      .replace(/\bابن\s+(ال)?/g, 'ابن$1');

  const mergedQ = mergeCompounds(normQ);
  const mergedT = mergeCompounds(normT);
  if (mergedT.includes(mergedQ)) return true;

  // 4. Token-by-token check with fuzzy Damerau-Levenshtein typo tolerance
  const qTokens = mergedQ.split(' ').filter((t) => t.length >= 2);
  if (qTokens.length === 0) return compactT.includes(compactQ);
  const tTokens = mergedT.split(' ').filter((t) => t.length >= 2);

  const stripDefinite = (w: string) => (w.startsWith('ال') && w.length > 3 ? w.slice(2) : w);

  for (const qt of qTokens) {
    const qtBare = stripDefinite(qt);
    let tokenMatched = false;

    if (mergedT.includes(qt) || compactT.includes(qt) || (qtBare.length >= 3 && compactT.includes(qtBare))) {
      tokenMatched = true;
    } else {
      const maxDist = qtBare.length >= 7 ? 2 : qtBare.length >= 4 ? 1 : 0;
      if (maxDist > 0) {
        for (const tt of tTokens) {
          const ttBare = stripDefinite(tt);
          if (Math.abs(ttBare.length - qtBare.length) <= maxDist) {
            if (damerauLevenshtein(qtBare, ttBare) <= maxDist) {
              tokenMatched = true;
              break;
            }
          }
          if (Math.abs(tt.length - qt.length) <= maxDist && damerauLevenshtein(qt, tt) <= maxDist) {
            tokenMatched = true;
            break;
          }
        }
      }
    }

    if (!tokenMatched) return false;
  }

  return true;
}

