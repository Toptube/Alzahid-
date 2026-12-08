/**
 * Al-Zahid Smart Reciter Classification, Chronological Era Ranking,
 * School Filtering, Rare & Mujawwad Detection, Arabic Letter Indexing & Verified Al-Mushaf Al-Muallim Directory.
 */

import { matchesArabicNameSmart, normalizeArabicText } from './arabicSearch';

export type ReciterSchoolId =
  | 'all'
  | 'rare'
  | 'egyptian'
  | 'muallim'
  | 'saudi'
  | 'gulf'
  | 'levant_maghreb';

export type ReciterSortId =
  | 'school_era_asc'  // Default: Egyptian legends first, oldest -> newest
  | 'era_asc'         // Global oldest -> newest
  | 'era_desc'        // Global newest -> oldest
  | 'alpha_asc';      // Alphabetical (أ -> ي)

export interface Mp3QuranReciterItem {
  id: number;
  uid: string;
  name: string;
  server: string;
  rewaya: string;
  surahSet: Set<number>;
  school: Exclude<ReciterSchoolId, 'all' | 'rare'>;
  isMuallim: boolean;
  isMujawwad: boolean;
  isRare: boolean;
  eraRank: number; // Lower = older / earlier generation (e.g., 1882..2020s)
  firstLetter: string;
}

export const RECITER_SCHOOL_TABS: Array<{
  id: ReciterSchoolId;
  ar: string;
  en: string;
}> = [
  { id: 'all', ar: 'الكل (مرتّب بالمدارس)', en: 'All (By School)' },
  { id: 'rare', ar: 'تلاوات نادرة وعمالقة مصر', en: 'Rare & Egyptian Masters' },
  { id: 'egyptian', ar: 'المدرسة المصرية', en: 'Egyptian School' },
  { id: 'muallim', ar: 'المصحف المعلم', en: 'Teaching (Muallim)' },
  { id: 'saudi', ar: 'السعودية والحرمين', en: 'Saudi & Haramain' },
  { id: 'gulf', ar: 'المدرسة الخليجية', en: 'Gulf School' },
  { id: 'levant_maghreb', ar: 'الشام والمغرب والعالم', en: 'Levant, Maghreb & World' },
];

export const ARABIC_ALPHABET_LETTERS = [
  'أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي',
];

const EGYPTIAN_GOLDEN_MASTERS = [
  'محمد رفعت',
  'refaat',
  'مصطفى اسماعيل',
  'mustafa ismail',
  'محمود خليل الحصري',
  'الحصري',
  'husary',
  'محمد صديق المنشاوي',
  'المنشاوي',
  'minshawi',
  'عبدالباسط عبدالصمد',
  'عبدالباسط',
  'abdulbasit',
  'abdul basit',
  'محمود علي البنا',
  'البنا',
  'mahmoud ali',
  'محمد محمود الطبلاوي',
  'الطبلاوي',
  'tablawi',
  'كامل يوسف البهتيمي',
  'البهتيمي',
  'ابو العينين شعيشع',
  'شعيشع',
  'عبدالفتاح الشعشاعي',
  'الشعشاعي',
  'عبدالعظيم زاهر',
  'علي محمود',
];

// Curated chronological birth/era map (approximate year) so "الأقدم فالأحدث" is genuinely accurate!
const KNOWN_RECITER_ERA: Array<{ keywords: string[]; era: number; school: Exclude<ReciterSchoolId, 'all' | 'rare'> }> = [
  // Classic Egyptian Golden Era (Oldest -> Newest)
  { keywords: ['علي محمود', 'ali mahmoud'], era: 1878, school: 'egyptian' },
  { keywords: ['محمد رفعت', 'refaat'], era: 1882, school: 'egyptian' },
  { keywords: ['عبدالفتاح الشعشاعي', 'الشعشاعي'], era: 1890, school: 'egyptian' },
  { keywords: ['عبدالعظيم زاهر'], era: 1904, school: 'egyptian' },
  { keywords: ['مصطفى اسماعيل', 'mustafa ismail'], era: 1905, school: 'egyptian' },
  { keywords: ['محمود خليل الحصري', 'الحصري', 'husary'], era: 1917, school: 'egyptian' },
  { keywords: ['محمد صديق المنشاوي', 'المنشاوي', 'minshawi'], era: 1920, school: 'egyptian' },
  { keywords: ['كامل يوسف البهتيمي', 'البهتيمي'], era: 1922, school: 'egyptian' },
  { keywords: ['ابو العينين شعيشع', 'شعيشع'], era: 1922, school: 'egyptian' },
  { keywords: ['محمود علي البنا', 'mahmoud ali', 'البنا'], era: 1926, school: 'egyptian' },
  { keywords: ['عبدالباسط عبدالصمد', 'عبدالباسط', 'abdulbasit', 'abdul basit'], era: 1927, school: 'egyptian' },
  { keywords: ['محمد محمود الطبلاوي', 'الطبلاوي', 'tablawi'], era: 1934, school: 'egyptian' },
  { keywords: ['شعبان الصياد', 'الصياد'], era: 1940, school: 'egyptian' },
  { keywords: ['محمود صديق المنشاوي'], era: 1943, school: 'egyptian' },
  { keywords: ['سيد سعيد', 'الشيخ سيد سعيد'], era: 1943, school: 'egyptian' },
  { keywords: ['السيد متولي', 'متولي عبدالعال'], era: 1947, school: 'egyptian' },
  { keywords: ['شحات محمد انور', 'محمود الشحات'], era: 1950, school: 'egyptian' },
  { keywords: ['محمد الليثي', 'الليثي'], era: 1952, school: 'egyptian' },
  { keywords: ['احمد نعينع', 'نعينع', 'naina'], era: 1954, school: 'egyptian' },
  { keywords: ['صابر عبدالحكم', 'عبدالحكم'], era: 1955, school: 'egyptian' },
  { keywords: ['الحسيني العزازي', 'العزازي'], era: 1962, school: 'egyptian' },
  { keywords: ['محمد جبريل', 'جبريل', 'jibreel'], era: 1964, school: 'egyptian' },
  { keywords: ['مصطفى اللاهوني', 'اللاهوني'], era: 1968, school: 'egyptian' },
  { keywords: ['ياسر سلامه', 'محمود عبدالحكم', 'احمد عامر', 'محمد عبدالحكيم'], era: 1970, school: 'egyptian' },
  { keywords: ['اسلام صبحي', 'إسلام صبحي'], era: 1998, school: 'egyptian' },

  // Classic Saudi & Haramain School (Oldest -> Newest)
  { keywords: ['عبدالله خياط', 'خياط'], era: 1908, school: 'saudi' },
  { keywords: ['ابراهيم الاخضر', 'الاخضر', 'akhdar'], era: 1945, school: 'saudi' },
  { keywords: ['علي بن عبدالرحمن الحذيفي', 'علي الحذيفي', 'hudhaify', 'hudhaifi'], era: 1947, school: 'saudi' },
  { keywords: ['محمد ايوب', 'أيوب', 'ayyub', 'ayyoub'], era: 1952, school: 'saudi' },
  { keywords: ['علي جابر', 'ali jaber'], era: 1953, school: 'saudi' },
  { keywords: ['عادل الكلباني', 'الكلباني'], era: 1959, school: 'saudi' },
  { keywords: ['عبدالباري الثبيتي', 'الثبيتي'], era: 1960, school: 'saudi' },
  { keywords: ['عبدالرحمن السديس', 'السديس', 'sudais'], era: 1960, school: 'saudi' },
  { keywords: ['عبدالله بصفر', 'بصفر', 'basfar'], era: 1961, school: 'saudi' },
  { keywords: ['خالد الجليل', 'الجليل'], era: 1963, school: 'saudi' },
  { keywords: ['عبدالله المطرود', 'المطرود', 'matrood'], era: 1963, school: 'saudi' },
  { keywords: ['سعود الشريم', 'الشريم', 'shuraim'], era: 1964, school: 'saudi' },
  { keywords: ['سعد الغامدي', 'الغامدي', 'ghamdi'], era: 1967, school: 'saudi' },
  { keywords: ['عبدالمحسن القاسم', 'القاسم'], era: 1967, school: 'saudi' },
  { keywords: ['احمد بن علي العجمي', 'العجمي', 'ajmi', 'ajamy'], era: 1968, school: 'saudi' },
  { keywords: ['ماهر المعيقلي', 'المعيقلي', 'muaiqly'], era: 1969, school: 'saudi' },
  { keywords: ['ابو بكر الشاطري', 'الشاطري', 'shatri'], era: 1970, school: 'saudi' },
  { keywords: ['صلاح البدير', 'البدير'], era: 1970, school: 'saudi' },
  { keywords: ['خالد القحطاني', 'القحطاني'], era: 1973, school: 'saudi' },
  { keywords: ['هاني الرفاعي', 'الرفاعي', 'rifai'], era: 1974, school: 'saudi' },
  { keywords: ['توفيق الصايغ', 'الصايغ'], era: 1974, school: 'saudi' },
  { keywords: ['محمد اللحيدان', 'اللحيدان'], era: 1975, school: 'saudi' },
  { keywords: ['بندر بليله', 'بليلة'], era: 1975, school: 'saudi' },
  { keywords: ['ادريس ابكر', 'إدريس أبكر'], era: 1975, school: 'saudi' },
  { keywords: ['عبدالله عواد الجهني', 'الجهني'], era: 1976, school: 'saudi' },
  { keywords: ['ناصر القطامي', 'القطامي', 'qatami'], era: 1980, school: 'saudi' },
  { keywords: ['ياسر الدوسري', 'الدوسري', 'dosari'], era: 1980, school: 'saudi' },
  { keywords: ['احمد الحذيفي'], era: 1982, school: 'saudi' },
  { keywords: ['عبدالولي الاركاني', 'الاركاني'], era: 1983, school: 'saudi' },
  { keywords: ['بدر التركي', 'التركي'], era: 1984, school: 'saudi' },

  // Gulf School (Kuwait, UAE, Yemen, Qatar, Bahrain)
  { keywords: ['عبدالرشيد صوفي', 'صوفي'], era: 1964, school: 'gulf' },
  { keywords: ['صلاح بو خاطر', 'بوخاطر'], era: 1975, school: 'gulf' },
  { keywords: ['مشاري العفاسي', 'العفاسي', 'alafasy', 'afasy'], era: 1976, school: 'gulf' },
  { keywords: ['خليفة الطنيجي', 'الطنيجي'], era: 1979, school: 'gulf' },
  { keywords: ['فارس عباد', 'fares abbad'], era: 1980, school: 'gulf' },
  { keywords: ['صلاح الهاشم', 'الهاشم'], era: 1980, school: 'gulf' },
  { keywords: ['ياسر الفيلكاوي', 'الفيلكاوي'], era: 1980, school: 'gulf' },
  { keywords: ['عبدالله الكندري'], era: 1980, school: 'gulf' },
  { keywords: ['فهد الكندري', 'الكندري'], era: 1982, school: 'gulf' },
  { keywords: ['وديع اليمني', 'اليمني'], era: 1985, school: 'gulf' },
  { keywords: ['هزاع البلوشي', 'البلوشي'], era: 1995, school: 'gulf' },

  // Levant, Maghreb & World (Syria, Iraq, Morocco, Algeria, Sudan, etc.)
  { keywords: ['ايمن رشدي سويد', 'أيمن سويد', 'suwaid', 'sowaid'], era: 1955, school: 'levant_maghreb' },
  { keywords: ['العيون الكوشي', 'الكوشي'], era: 1967, school: 'levant_maghreb' },
  { keywords: ['ياسين الجزائري', 'الجزائري'], era: 1969, school: 'levant_maghreb' },
  { keywords: ['عمر القزابري', 'القزابري'], era: 1974, school: 'levant_maghreb' },
  { keywords: ['نورين محمد صديق', 'نورين'], era: 1982, school: 'levant_maghreb' },
  { keywords: ['الزين محمد احمد', 'الزين'], era: 1982, school: 'levant_maghreb' },
  { keywords: ['رعد محمد الكردي', 'رعد الكردي'], era: 1991, school: 'levant_maghreb' },
];

const SAUDI_CLAN_HINTS = [
  'الغامدي', 'الدوسري', 'القحطاني', 'العتيبي', 'العنزي', 'الشمري', 'الزهراني', 'الشهري', 'الحربي', 'المطيري', 'الجهني', 'السديس', 'الشريم', 'المعيقلي', 'الحذيفي', 'القطامي', 'اللحيدان', 'العجمي', 'الشاطري', 'بصفر', 'بليله', 'الكلباني', 'البدير', 'السبيل', 'المطرود', 'الثبيتي', 'القاسم', 'السبيعي', 'الحقيل', 'العريفي', 'الشثري',
];

const GULF_CLAN_HINTS = [
  'العفاسي', 'الكندري', 'الطنيجي', 'البلوشي', 'اليمني', 'الكويت', 'القطري', 'المري', 'بوخاطر', 'عباد', 'الفيلكاوي', 'الحوسني', 'الهاشم',
];

const EGYPTIAN_CLAN_HINTS = [
  'الحصري', 'المنشاوي', 'عبدالباسط', 'عبد الباسط', 'مصطفى اسماعيل', 'البنا', 'الطبلاوي', 'جبريل', 'رفعت', 'نعينع', 'الصياد', 'البهتيمي', 'شعيشع', 'العزازي', 'عبدالحكم', 'الليثي', 'اللاهوني', 'الشعشاعي', 'اسلام صبحي', 'شحات',
];

const SCHOOL_PRIORITY: Record<Exclude<ReciterSchoolId, 'all' | 'rare'>, number> = {
  egyptian: 1,
  saudi: 2,
  gulf: 3,
  levant_maghreb: 4,
  muallim: 1,
};

export function normalizeArabicFirstLetter(name: string): string {
  const clean = name.trim().replace(/^الشيخ\s+|^شيخ\s+/i, '');
  const ch = clean.charAt(0);
  if (!ch) return 'أ';
  if ('أإآٱا'.includes(ch)) return 'أ';
  if (ch === 'ة') return 'ه';
  if (ch === 'ى') return 'ي';
  return ch;
}

export function classifyMp3Reciter(
  id: number,
  name: string,
  moshafName: string
): {
  school: Exclude<ReciterSchoolId, 'all' | 'rare'>;
  isMuallim: boolean;
  isMujawwad: boolean;
  isRare: boolean;
  eraRank: number;
  firstLetter: string;
} {
  const combined = `${name} ${moshafName}`;
  const isMuallim = /معلم|المعلم|تعليم|muallim|teacher/i.test(combined);
  const isMujawwad = /مجود|المجود|المجوّد|تجويد|mujawwad/i.test(combined);
  const hasRareTag = /نادر|نادرة|1387|1967|تاريخ|الإذاعة|رفعت|refaat/i.test(combined);
  const isGoldenMaster = EGYPTIAN_GOLDEN_MASTERS.some((kw) => matchesArabicNameSmart(kw, name));
  const isRare = hasRareTag || isMujawwad || isGoldenMaster;
  const normName = normalizeArabicText(name);

  for (const entry of KNOWN_RECITER_ERA) {
    if (entry.keywords.some((kw) => matchesArabicNameSmart(kw, name))) {
      return {
        school: entry.school,
        isMuallim,
        isMujawwad,
        isRare,
        eraRank: entry.era,
        firstLetter: normalizeArabicFirstLetter(name),
      };
    }
  }

  let school: Exclude<ReciterSchoolId, 'all' | 'rare'> = 'levant_maghreb';
  if (EGYPTIAN_CLAN_HINTS.some((kw) => normName.includes(normalizeArabicText(kw)))) {
    school = 'egyptian';
  } else if (SAUDI_CLAN_HINTS.some((kw) => normName.includes(normalizeArabicText(kw)))) {
    school = 'saudi';
  } else if (GULF_CLAN_HINTS.some((kw) => normName.includes(normalizeArabicText(kw)))) {
    school = 'gulf';
  }

  // Fallback era approximation using mp3quran ID
  const fallbackEra = 1978 + Math.min(40, Math.floor(id / 8));
  return {
    school,
    isMuallim,
    isMujawwad,
    isRare,
    eraRank: fallbackEra,
    firstLetter: normalizeArabicFirstLetter(name),
  };
}

export function filterAndSortReciters(
  reciters: Mp3QuranReciterItem[],
  opts: {
    search: string;
    school: ReciterSchoolId;
    letter: string; // '' for all
    sort: ReciterSortId;
  }
): Mp3QuranReciterItem[] {
  let list = reciters;

  if (opts.school === 'muallim') {
    list = list.filter((r) => r.isMuallim);
  } else if (opts.school === 'rare') {
    list = list.filter((r) => r.isRare);
  } else if (opts.school !== 'all') {
    list = list.filter((r) => r.school === opts.school);
  }

  if (opts.letter) {
    list = list.filter((r) => r.firstLetter === opts.letter);
  }

  if (opts.search.trim()) {
    list = list.filter((r) => matchesArabicNameSmart(opts.search, `${r.name} ${r.rewaya}`));
  }

  const sorted = [...list];
  sorted.sort((a, b) => {
    if (opts.sort === 'alpha_asc') {
      return a.name.localeCompare(b.name, 'ar');
    }
    if (opts.sort === 'era_desc') {
      if (b.eraRank !== a.eraRank) return b.eraRank - a.eraRank;
      return a.name.localeCompare(b.name, 'ar');
    }
    if (opts.sort === 'era_asc') {
      if (a.eraRank !== b.eraRank) return a.eraRank - b.eraRank;
      return a.name.localeCompare(b.name, 'ar');
    }

    // For Rare tab, highlight historic/Mujawwad & oldest Egyptian masters first
    if (opts.school === 'rare') {
      const rankBoost = (r: Mp3QuranReciterItem) =>
        /رفعت|refaat|1967|1387/i.test(`${r.name} ${r.rewaya}`)
          ? 0
          : r.isMujawwad
            ? 1
            : 2;
      const bA = rankBoost(a);
      const bB = rankBoost(b);
      if (bA !== bB) return bA - bB;
      if (a.eraRank !== b.eraRank) return a.eraRank - b.eraRank;
      return a.name.localeCompare(b.name, 'ar');
    }

    // Default: school_era_asc -> Egyptian legends first (oldest -> newest), then Saudi, Gulf, Levant/Maghreb
    const spA = SCHOOL_PRIORITY[a.school] ?? 4;
    const spB = SCHOOL_PRIORITY[b.school] ?? 4;
    if (spA !== spB) return spA - spB;
    if (a.eraRank !== b.eraRank) return a.eraRank - b.eraRank;
    // Within the same reciter, keep Murattal then Mujawwad then Muallim
    const styleOrder = (r: Mp3QuranReciterItem) => (r.isMuallim ? 2 : r.isMujawwad ? 1 : 0);
    if (a.id === b.id && styleOrder(a) !== styleOrder(b)) {
      return styleOrder(a) - styleOrder(b);
    }
    return a.name.localeCompare(b.name, 'ar');
  });

  return sorted;
}
