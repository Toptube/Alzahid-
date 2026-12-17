/**
 * Rafiqi Multi-Book Tafsir Reader (9-Language Interactive Voice & Text Tafsir Engine)
 *
 * Powers natural conversational Tafsir requests inside Rafiqi ("فسر لي آية الكرسي",
 * "فسر لي الآية دي", "explain 2:255", "هات لي تفسير القرطبي", "Ibn Kathir", "Al-Saadi"):
 * 1. Detects Tafsir / Asbab al-Nuzul / I'rab intent in all 9 app languages.
 * 2. Resolves target Surah & Ayah from famous verse names, explicit surah:ayah,
 *    Surah name + Ayah number, OR the user's live active Mushaf verse (`zahid_mushaf_active_verse_v1`).
 * 3. Offers an interactive numbered + voice-selectable menu of authentic Tafsir books
 *    (Al-Muyassar, Ibn Kathir, Al-Qurtubi & Asbab al-Nuzul, Al-Saadi, Al-Jalalayn,
 *    Al-Waseet, Sheikh Al-Shaarawy, and Grammar/I'rab) localized in all 9 languages.
 * 4. Fetches the requested book's authentic Tafsir + verse text + native translation,
 *    translating smoothly into the active app language when non-Arabic, and builds
 *    ready-to-speak audio segments so Rafiqi reads the Tafsir aloud automatically.
 */

import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import type { AppLocale } from '../i18n/languages';
import type { RafiqiNumberedChoice } from './accessibleVoiceMode';
import { normalizeArabicText } from './arabicSearch';
import { translateTextsForLocale } from './liveTranslateClient';
import { loadLastQuranPosition } from './quranOfflineService';
import { fetchShaarawyWrittenTafsir } from './shaarawyService';
import {
  fetchLocalizedAyahTafsir,
  fetchVerseTranslation,
  type TafsirSourceId,
} from '../mushaf/services/quranApi';

export type RafiqiTafsirBookId =
  | 'muyassar'
  | 'ibn_kathir'
  | 'baghawi'
  | 'qurtubi'
  | 'saadi'
  | 'jalalayn'
  | 'waseet'
  | 'shaarawy'
  | 'irab';

export interface RafiqiTafsirBookMeta {
  id: RafiqiTafsirBookId;
  mushafEdition: TafsirSourceId;
  labels: Record<AppLocale, string>;
  keywords: string[];
}

export const RAFIQI_TAFSIR_BOOKS: RafiqiTafsirBookMeta[] = [
  {
    id: 'muyassar',
    mushafEdition: 'ar.muyassar',
    labels: {
      ar: 'التفسير الميسر',
      en: 'Al-Muyassar (Concise Tafsir)',
      fr: 'Al-Muyassar (Tafsir simplifié)',
      es: 'Al-Muyassar (Tafsir conciso)',
      de: 'Al-Muyassar (Kompakt-Tafsir)',
      nl: 'Al-Muyassar (Beknopte Tafsir)',
      tr: 'El-Müyesser (Kısa Tefsir)',
      id: 'Al-Muyassar (Tafsir Ringkas)',
      it: 'Al-Muyassar (Tafsir conciso)',
    },
    keywords: ['الميسر', 'ميسر', 'مبسط', 'مختصر', 'muyassar', 'muyasar', 'concise', 'simple'],
  },
  {
    id: 'ibn_kathir',
    mushafEdition: 'ar.baghawi',
    labels: {
      ar: 'تفسير ابن كثير',
      en: 'Tafsir Ibn Kathir',
      fr: 'Tafsir Ibn Kathir',
      es: 'Tafsir Ibn Kazir',
      de: 'Tafsir Ibn Kathir',
      nl: 'Tafsir Ibn Kathir',
      tr: 'İbn Kesîr Tefsiri',
      id: 'Tafsir Ibnu Katsir',
      it: 'Tafsir Ibn Kathir',
    },
    keywords: [
      'ابن كثير',
      'بن كثير',
      'كثير',
      'ibn kathir',
      'ibn kasir',
      'ibn kazir',
      'ibnu katsir',
      'ibn kesir',
      'kathir',
      'katsir',
    ],
  },
  {
    id: 'baghawi',
    mushafEdition: 'ar.baghawi',
    labels: {
      ar: 'تفسير البغوي (معالم التنزيل)',
      en: 'Tafsir Al-Baghawi (Ma’alim al-Tanzil)',
      fr: 'Tafsir Al-Baghawi',
      es: 'Tafsir Al-Baghawi',
      de: 'Tafsir Al-Baghawi',
      nl: 'Tafsir Al-Baghawi',
      tr: 'Begavî Tefsiri',
      id: 'Tafsir Al-Baghawi',
      it: 'Tafsir Al-Baghawi',
    },
    keywords: [
      'البغوي',
      'بغوي',
      'معالم التنزيل',
      'baghawi',
      'bagawi',
      'begavi',
      'baghavi',
    ],
  },
  {
    id: 'qurtubi',
    mushafEdition: 'ar.qurtubi',
    labels: {
      ar: 'القرطبي وأسباب النزول',
      en: 'Al-Qurtubi & Asbab al-Nuzul',
      fr: 'Al-Qurtubi & Causes de révélation',
      es: 'Al-Qurtubi y Asbab al-Nuzul',
      de: 'Al-Qurtubi & Offenbarungsgründe',
      nl: 'Al-Qurtubi & Openbaringsredenen',
      tr: 'Kurtubî ve Nüzul Sebepleri',
      id: 'Al-Qurtubi & Asbabun Nuzul',
      it: 'Al-Qurtubi e Asbab al-Nuzul',
    },
    keywords: [
      'القرطبي',
      'قرطبي',
      'اسباب النزول',
      'سبب النزول',
      'النزول',
      'qurtubi',
      'kurtubi',
      'asbab',
      'revelation',
      'nuzul',
    ],
  },
  {
    id: 'saadi',
    mushafEdition: 'ar.muyassar',
    labels: {
      ar: 'تفسير السعدي',
      en: 'Tafsir Al-Saadi',
      fr: 'Tafsir Al-Saadi',
      es: 'Tafsir Al-Saadi',
      de: 'Tafsir As-Saadi',
      nl: 'Tafsir Al-Saadi',
      tr: 'Es-Sa‘dî Tefsiri',
      id: 'Tafsir As-Sa‘di',
      it: 'Tafsir Al-Saadi',
    },
    keywords: ['السعدي', 'سعدي', 'saadi', 'saddi', 'sadi', 'sa di'],
  },
  {
    id: 'jalalayn',
    mushafEdition: 'ar.jalalayn',
    labels: {
      ar: 'تفسير الجلالين',
      en: 'Tafsir Al-Jalalayn',
      fr: 'Tafsir Al-Jalalayn',
      es: 'Tafsir Al-Yalalayn',
      de: 'Tafsir Al-Dschalalain',
      nl: 'Tafsir Al-Jalalayn',
      tr: 'Celâleyn Tefsiri',
      id: 'Tafsir Al-Jalalain',
      it: 'Tafsir Al-Jalalayn',
    },
    keywords: ['الجلالين', 'جلالين', 'jalalayn', 'jalalain', 'yalalayn', 'celaleyn'],
  },
  {
    id: 'waseet',
    mushafEdition: 'ar.waseet',
    labels: {
      ar: 'التفسير الوسيط',
      en: 'Al-Waseet (Tantawi)',
      fr: 'Al-Waseet',
      es: 'Al-Wasit',
      de: 'Al-Wasit',
      nl: 'Al-Waseet',
      tr: 'El-Vasît Tefsiri',
      id: 'Tafsir Al-Wasith',
      it: 'Al-Waseet',
    },
    keywords: ['الوسيط', 'وسيط', 'طنطاوي', 'waseet', 'wasit', 'wasith', 'tantawi'],
  },
  {
    id: 'shaarawy',
    mushafEdition: 'ar.muyassar',
    labels: {
      ar: 'خواطر الشيخ الشعراوي',
      en: 'Sheikh Al-Shaarawy Reflections',
      fr: 'Réflexions de Cheikh Al-Shaarawy',
      es: 'Reflexiones del Sheij Al-Shaarawi',
      de: 'Scheich Asch-Schaarawi Gedanken',
      nl: 'Sjeik Al-Shaarawy Reflecties',
      tr: 'Şeyh Şa‘râvî Tefsir Notları',
      id: 'Renungan Syekh Asy-Sya‘rawi',
      it: 'Riflessioni di Sceicco Al-Shaarawy',
    },
    keywords: [
      'الشعراوي',
      'شعراوي',
      'خواطر',
      'shaarawy',
      'shaarawi',
      'sharawi',
      'sharawy',
      'syarawi',
    ],
  },
  {
    id: 'irab',
    mushafEdition: 'irab',
    labels: {
      ar: 'الإعراب والبيان اللغوي',
      en: "Grammar & Linguistic Analysis (I'rab)",
      fr: "Grammaire et Analyse (I'rab)",
      es: "Gramática y Análisis (I'rab)",
      de: "Grammatik & Analyse (I'rab)",
      nl: "Grammatica & Analyse (I'rab)",
      tr: 'İrab ve Dilbilgisi Analizi',
      id: 'I’rab & Analisis Bahasa',
      it: "Grammatica e Analisi (I'rab)",
    },
    keywords: [
      'اعراب',
      'الاعراب',
      'نحو',
      'غريب الكلمات',
      'بيان لغوي',
      'irab',
      "i'rab",
      'grammar',
      'grammaire',
      'gramatica',
      'grammatik',
      'grammatica',
      'dilbilgisi',
    ],
  },
];

const ACTIVE_MUSHAF_VERSE_KEY = 'zahid_mushaf_active_verse_v1';

export interface ActiveMushafVerseInfo {
  surahNumber: number;
  ayahNumber: number;
  pageNumber?: number;
}

export function readCurrentMushafActiveVerse(): ActiveMushafVerseInfo | null {
  try {
    const raw = localStorage.getItem(ACTIVE_MUSHAF_VERSE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        surahId?: number;
        verseNumber?: number;
        pageNumber?: number;
      };
      if (
        typeof parsed.surahId === 'number' &&
        parsed.surahId >= 1 &&
        parsed.surahId <= 114
      ) {
        return {
          surahNumber: parsed.surahId,
          ayahNumber:
            typeof parsed.verseNumber === 'number' && parsed.verseNumber >= 1
              ? parsed.verseNumber
              : 1,
          pageNumber: parsed.pageNumber,
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  const fallback = loadLastQuranPosition();
  if (fallback?.surahNumber) {
    return {
      surahNumber: fallback.surahNumber,
      ayahNumber: fallback.ayahNumber || 1,
    };
  }
  return null;
}

function normalizeDigits(text: string): string {
  return text.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

export function detectRequestedTafsirBook(query: string): RafiqiTafsirBookId | null {
  const normAr = normalizeArabicText(normalizeDigits(query));
  const lower = normalizeDigits(query).toLowerCase();

  for (const book of RAFIQI_TAFSIR_BOOKS) {
    for (const kw of book.keywords) {
      const nKw = normalizeArabicText(kw);
      if (
        (nKw.length >= 3 && normAr.includes(nKw)) ||
        (kw.length >= 3 && lower.includes(kw.toLowerCase()))
      ) {
        return book.id;
      }
    }
  }
  return null;
}

export function isTafsirExplainIntent(query: string): boolean {
  const norm = normalizeArabicText(normalizeDigits(query));
  const lower = normalizeDigits(query).toLowerCase();

  const arPatterns = [
    'فسر',
    'تفسير',
    'اشرح',
    'شرح الايه',
    'معني الايه',
    'معنى الايه',
    'معاني الايه',
    'اسباب النزول',
    'سبب نزول',
    'اعراب الايه',
    'اعراب سوره',
    'اعرب لي',
    'ماذا تعني الايه',
    'يعني ايه الايه',
    'خواطر الشعراوي',
    'تفسير ابن كثير',
    'تفسير القرطبي',
    'تفسير السعدي',
    'تفسير الجلالين',
    'تفسير الميسر',
    'تفسير الوسيط',
  ];
  if (arPatterns.some((p) => norm.includes(normalizeArabicText(p)))) {
    return true;
  }

  const latinRegex =
    /\b(tafsir|tafseer|tefsir|exegesis|explain\s+(?:this\s+|the\s+)?(?:verse|ayah|surah|ayat)|meaning\s+of\s+(?:this\s+|the\s+)?(?:verse|ayah|surah)|asbab\s+al[- ]?nuzul|i'?rab|explique\s+(?:ce\s+|le\s+)?verset|explica\s+(?:esta\s+|la\s+)?aleya|erkl[äa]re\s+(?:diesen\s+|den\s+)?vers|jelaskan\s+ayat|spiega\s+(?:il\s+|questo\s+)?versetto|leg\s+(?:dit\s+|het\s+)?vers\s+uit)\b/i;

  if (latinRegex.test(lower)) return true;

  // If user named a known Tafsir book AND referenced a verse/surah/ayah
  if (
    detectRequestedTafsirBook(query) &&
    /(?:ايه|سوره|الكرسي|الفاتحه|البقره|الاخلاص|ayah|verse|surah|sura|sourate|verset|aleya|ayet|\d+:\d+)/i.test(
      norm + ' ' + lower,
    )
  ) {
    return true;
  }

  return false;
}

const FAMOUS_VERSES: Array<{ patterns: string[]; surahNumber: number; ayahNumber: number }> = [
  {
    patterns: ['ايه الكرسي', 'الكرسي', 'ayat al kursi', 'ayatul kursi', 'ayat kursi', 'kursi'],
    surahNumber: 2,
    ayahNumber: 255,
  },
  {
    patterns: ['ايه النور', 'ayat al nur', 'verse of light'],
    surahNumber: 24,
    ayahNumber: 35,
  },
  {
    patterns: ['ايه الدين', 'verse of debt'],
    surahNumber: 2,
    ayahNumber: 282,
  },
  {
    patterns: ['خواتيم البقره', 'اخر البقره', 'امن الرسول'],
    surahNumber: 2,
    ayahNumber: 285,
  },
  {
    patterns: ['ايه الكرسى'],
    surahNumber: 2,
    ayahNumber: 255,
  },
];

export function resolveTafsirTargetVerse(
  query: string,
): { surahNumber: number; ayahNumber: number; fromActiveMushaf: boolean } | null {
  const digitNorm = normalizeDigits(query);
  const normAr = normalizeArabicText(digitNorm);
  const lower = digitNorm.toLowerCase();

  // 1. Explicit `surah:ayah` (e.g., 2:255 or 36:1)
  const colonMatch = digitNorm.match(/\b(\d{1,3})\s*[:/]\s*(\d{1,3})\b/);
  if (colonMatch) {
    const s = Number(colonMatch[1]);
    const a = Number(colonMatch[2]);
    if (s >= 1 && s <= 114 && a >= 1) {
      const surah = QURAN_SURAHS.find((item) => item.number === s);
      const safeAyah = surah ? Math.min(a, surah.ayahCount) : a;
      return { surahNumber: s, ayahNumber: safeAyah, fromActiveMushaf: false };
    }
  }

  // 2. Famous verse shortcuts
  for (const fv of FAMOUS_VERSES) {
    if (
      fv.patterns.some(
        (p) => normAr.includes(normalizeArabicText(p)) || lower.includes(p.toLowerCase()),
      )
    ) {
      return {
        surahNumber: fv.surahNumber,
        ayahNumber: fv.ayahNumber,
        fromActiveMushaf: false,
      };
    }
  }

  // 3. Match Surah name (Arabic or English) + optional Ayah number
  let matchedSurah: (typeof QURAN_SURAHS)[number] | null = null;
  // Sort longest names first to avoid short prefix collisions
  const sortedSurahs = [...QURAN_SURAHS].sort(
    (a, b) => b.nameAr.length - a.nameAr.length,
  );

  for (const surah of sortedSurahs) {
    const arClean = normalizeArabicText(
      surah.nameAr.replace(/^سورة\s+/u, ''),
    );
    const enClean = surah.nameEn.toLowerCase().replace(/^al[- ]/i, '');
    if (
      (arClean.length >= 2 && normAr.includes(arClean)) ||
      (surah.nameEn.length >= 3 &&
        (lower.includes(surah.nameEn.toLowerCase()) ||
          (enClean.length >= 4 && lower.includes(enClean))))
    ) {
      matchedSurah = surah;
      break;
    }
  }

  if (matchedSurah) {
    const numMatch = digitNorm.match(
      /(?:آية|آيه|ايه|اية|رقم|ayah|aya|verse|verset|aleya|vers|ayet)\s*(\d{1,3})/i,
    ) || digitNorm.match(/\b(\d{1,3})\b/);
    const ayahNum = numMatch ? Math.max(1, Math.min(matchedSurah.ayahCount, Number(numMatch[1]))) : 1;
    return {
      surahNumber: matchedSurah.number,
      ayahNumber: ayahNum,
      fromActiveMushaf: false,
    };
  }

  // 4. Contextual reference ("الآية دي" / "this verse" / active Mushaf verse)
  const active = readCurrentMushafActiveVerse();
  if (active) {
    return {
      surahNumber: active.surahNumber,
      ayahNumber: active.ayahNumber,
      fromActiveMushaf: true,
    };
  }

  return null;
}

export function getBookLabel(bookId: RafiqiTafsirBookId, locale: AppLocale): string {
  const found = RAFIQI_TAFSIR_BOOKS.find((b) => b.id === bookId);
  return found ? found.labels[locale] || found.labels.en : bookId;
}

export function getSurahDisplayTitle(surahNumber: number, locale: AppLocale): string {
  const surah = QURAN_SURAHS.find((s) => s.number === surahNumber);
  if (!surah) return String(surahNumber);
  return locale === 'ar' ? `سورة ${surah.nameAr}` : `Surah ${surah.nameEn}`;
}

const MENU_PROMPTS: Record<
  AppLocale,
  (surahTitle: string, ayah: number, booksList: string) => { heading: string; spoken: string }
> = {
  ar: (s, a, list) => ({
    heading: `تحت أمرك! لتفسير ${s} (الآية ${a})، أي كتاب تفسير تحب أقرأه لك بصوت واضح؟`,
    spoken: `لتفسير ${s}، الآية ${a}، اختر كتاب التفسير الذي تحب أن أقرأه لك: ${list}. فقط قل اسم الكتاب أو رقمه.`,
  }),
  en: (s, a, list) => ({
    heading: `Sure! For ${s} (Ayah ${a}), which Tafsir book would you like me to read aloud?`,
    spoken: `For ${s}, Ayah ${a}, choose the Tafsir book you would like me to read aloud: ${list}. Just say or tap the book name or number.`,
  }),
  fr: (s, a, list) => ({
    heading: `Avec plaisir ! Pour ${s} (Verset ${a}), quel livre de Tafsir souhaitez-vous écouter ?`,
    spoken: `Pour ${s}, verset ${a}, choisissez le Tafsir à écouter : ${list}. Dites ou touchez votre choix.`,
  }),
  es: (s, a, list) => ({
    heading: `¡Con gusto! Para ${s} (Aleya ${a}), ¿qué libro de Tafsir quieres que lea en voz alta?`,
    spoken: `Para ${s}, aleya ${a}, elige el Tafsir que deseas escuchar: ${list}. Di o toca el nombre o número.`,
  }),
  de: (s, a, list) => ({
    heading: `Gerne! Für ${s} (Vers ${a}) — welchen Tafsir soll ich Ihnen vorlesen?`,
    spoken: `Für ${s}, Vers ${a}, wählen Sie bitte einen Tafsir: ${list}. Nennen oder tippen Sie Ihre Wahl.`,
  }),
  nl: (s, a, list) => ({
    heading: `Graag! Voor ${s} (Vers ${a}), welk Tafsir-boek wil je dat ik voorlees?`,
    spoken: `Voor ${s}, vers ${a}, kies een Tafsir-boek: ${list}. Zeg of tik je keuze.`,
  }),
  tr: (s, a, list) => ({
    heading: `Memnuniyetle! ${s} (${a}. Ayet) için hangi tefsir kitabını sesli okumamı istersiniz?`,
    spoken: `${s}, ${a}. ayet için dinlemek istediğiniz tefsiri seçin: ${list}. Kitap adını veya numarasını söyleyin.`,
  }),
  id: (s, a, list) => ({
    heading: `Dengan senang hati! Untuk ${s} (Ayat ${a}), kitab tafsir mana yang ingin saya bacakan?`,
    spoken: `Untuk ${s}, ayat ${a}, pilih kitab tafsir yang ingin didengarkan: ${list}. Sebutkan atau ketuk pilihan Anda.`,
  }),
  it: (s, a, list) => ({
    heading: `Volentieri! Per ${s} (Versetto ${a}), quale libro di Tafsir vuoi che legga ad alta voce?`,
    spoken: `Per ${s}, versetto ${a}, scegli il Tafsir da ascoltare: ${list}. Di' o tocca la tua scelta.`,
  }),
};

function buildSpokenBooksList(locale: AppLocale): string {
  return RAFIQI_TAFSIR_BOOKS.map((book, idx) => {
    const label = book.labels[locale] || book.labels.en;
    return locale === 'ar' ? `رقم ${idx + 1} ${label}` : `${idx + 1} ${label}`;
  }).join(locale === 'ar' ? '، ' : ', ');
}

export function buildTafsirBookMenuPrompt(
  surahNumber: number,
  ayahNumber: number,
  locale: AppLocale,
): {
  text: string;
  spokenIntro: string;
  numberedChoices: RafiqiNumberedChoice[];
} {
  const surahTitle = getSurahDisplayTitle(surahNumber, locale);
  const prompt = (MENU_PROMPTS[locale] || MENU_PROMPTS.en)(
    surahTitle,
    ayahNumber,
    buildSpokenBooksList(locale),
  );

  const numberedChoices: RafiqiNumberedChoice[] = RAFIQI_TAFSIR_BOOKS.map(
    (book, idx) => ({
      number: idx + 1,
      labelAr: book.labels.ar,
      labelEn: book.labels[locale] || book.labels.en,
      query: `__RAFIQI_TAFSIR__:${surahNumber}:${ayahNumber}:${book.id}`,
      confirmAr: `جاري قراءة ${book.labels.ar}...`,
      confirmEn: `Reading ${book.labels[locale] || book.labels.en}...`,
    }),
  );

  return {
    text: prompt.heading,
    spokenIntro: prompt.spoken,
    numberedChoices,
  };
}

export function parseInternalTafsirCommand(
  raw: string,
): { surahNumber: number; ayahNumber: number; bookId: RafiqiTafsirBookId } | null {
  const m = raw.trim().match(/^__RAFIQI_TAFSIR__:(\d+):(\d+):([a-z_]+)$/);
  if (!m) return null;
  const surahNumber = Number(m[1]);
  const ayahNumber = Number(m[2]);
  const bookId = m[3] as RafiqiTafsirBookId;
  if (!RAFIQI_TAFSIR_BOOKS.some((b) => b.id === bookId)) return null;
  return { surahNumber, ayahNumber, bookId };
}

async function fetchSpa5kTafsir(
  slug: string,
  surahNumber: number,
  ayahNumber: number,
): Promise<string> {
  try {
    const res = await fetch(
      `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${slug}/${surahNumber}/${ayahNumber}.json`,
    );
    if (!res.ok) return '';
    const json = (await res.json()) as { text?: string };
    return (json?.text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  } catch {
    return '';
  }
}

async function fetchArabicVerseText(
  surahNumber: number,
  ayahNumber: number,
): Promise<string> {
  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/ayah/${surahNumber}:${ayahNumber}/quran-uthmani`,
    );
    if (!res.ok) return '';
    const json = (await res.json()) as { data?: { text?: string } };
    return (json?.data?.text || '').trim();
  } catch {
    return '';
  }
}

async function localizeLongText(text: string, locale: AppLocale): Promise<string> {
  if (!text || locale === 'ar') return text;
  const trimmed = text.length > 2600 ? `${text.slice(0, 2600)}…` : text;
  const chunks = trimmed
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (chunks.length === 0) return trimmed;
  try {
    const translated = await translateTextsForLocale(chunks, locale);
    return translated.join('\n\n').trim() || trimmed;
  } catch {
    return trimmed;
  }
}

export interface RafiqiTafsirResult {
  surahNumber: number;
  ayahNumber: number;
  bookId: RafiqiTafsirBookId;
  mushafEdition: TafsirSourceId;
  bookTitle: string;
  surahTitle: string;
  verseArabic: string;
  verseTranslation: string;
  tafsirText: string;
  displayText: string;
  spokenText: string;
  followUpChoices: RafiqiNumberedChoice[];
}

export async function fetchRafiqiTafsirText(
  surahNumber: number,
  ayahNumber: number,
  bookId: RafiqiTafsirBookId,
  locale: AppLocale,
): Promise<RafiqiTafsirResult> {
  const verseKey = `${surahNumber}:${ayahNumber}`;
  const bookMeta =
    RAFIQI_TAFSIR_BOOKS.find((b) => b.id === bookId) || RAFIQI_TAFSIR_BOOKS[0];
  const bookTitle = bookMeta.labels[locale] || bookMeta.labels.en;
  const surahTitle = getSurahDisplayTitle(surahNumber, locale);

  const [verseArabic, verseTranslation] = await Promise.all([
    fetchArabicVerseText(surahNumber, ayahNumber),
    locale === 'ar' ? Promise.resolve('') : fetchVerseTranslation(verseKey, locale),
  ]);

  let tafsirText = '';

  if (bookId === 'ibn_kathir') {
    if (locale === 'en') {
      tafsirText = await fetchSpa5kTafsir('en-tafisr-ibn-kathir', surahNumber, ayahNumber);
    }
    if (!tafsirText) {
      const arText = await fetchSpa5kTafsir('ar-tafsir-ibn-kathir', surahNumber, ayahNumber);
      tafsirText = arText
        ? await localizeLongText(arText, locale)
        : await fetchLocalizedAyahTafsir(verseKey, 'ar.baghawi', locale);
    }
  } else if (bookId === 'saadi') {
    const arText = await fetchSpa5kTafsir('ar-tafseer-al-saddi', surahNumber, ayahNumber);
    tafsirText = arText
      ? await localizeLongText(arText, locale)
      : await fetchLocalizedAyahTafsir(verseKey, 'ar.muyassar', locale);
  } else if (bookId === 'shaarawy') {
    const arText = await fetchShaarawyWrittenTafsir(surahNumber, ayahNumber);
    tafsirText = arText
      ? await localizeLongText(arText, locale)
      : await fetchLocalizedAyahTafsir(verseKey, 'ar.muyassar', locale);
  } else {
    tafsirText = await fetchLocalizedAyahTafsir(
      verseKey,
      bookMeta.mushafEdition,
      locale,
    );
  }

  // Keep spoken & chat output readable without truncation overload
  const cleanTafsir =
    tafsirText.length > 2200 ? `${tafsirText.slice(0, 2200)}…` : tafsirText;

  const isAr = locale === 'ar';
  const headerLine = isAr
    ? `📖 ${bookTitle} — ${surahTitle} (الآية ${ayahNumber})`
    : `📖 ${bookTitle} — ${surahTitle} (${surahNumber}:${ayahNumber})`;

  const lines: string[] = [headerLine];
  if (verseArabic) lines.push(`﴿ ${verseArabic} ﴾`);
  if (verseTranslation && !isAr) lines.push(`“${verseTranslation}”`);
  lines.push('');
  lines.push(cleanTafsir);

  const switchHint = isAr
    ? '\n\nيمكنك طلب كتاب آخر لنفس الآية (مثل: القرطبي، ابن كثير، السعدي، الشعراوي، أو الإعراب).'
    : '\n\nYou can ask for another Tafsir book for this same verse anytime.';

  const displayText = `${lines.join('\n')}${switchHint}`;

  const spokenParts: string[] = [
    isAr
      ? `${bookTitle}، ${surahTitle}، الآية ${ayahNumber}.`
      : `${bookTitle}, ${surahTitle}, verse ${ayahNumber}.`,
  ];
  if (verseTranslation && !isAr) {
    spokenParts.push(verseTranslation);
  }
  spokenParts.push(cleanTafsir);

  // Quick follow-up chips to compare with 3 other popular books right away
  const otherBooks = RAFIQI_TAFSIR_BOOKS.filter((b) => b.id !== bookId).slice(0, 3);
  const followUpChoices: RafiqiNumberedChoice[] = otherBooks.map((b, i) => ({
    number: i + 1,
    labelAr: b.labels.ar,
    labelEn: b.labels[locale] || b.labels.en,
    query: `__RAFIQI_TAFSIR__:${surahNumber}:${ayahNumber}:${b.id}`,
    confirmAr: `جاري قراءة ${b.labels.ar}...`,
    confirmEn: `Reading ${b.labels[locale] || b.labels.en}...`,
  }));

  return {
    surahNumber,
    ayahNumber,
    bookId,
    mushafEdition: bookMeta.mushafEdition,
    bookTitle,
    surahTitle,
    verseArabic,
    verseTranslation,
    tafsirText: cleanTafsir,
    displayText,
    spokenText: spokenParts.join(' '),
    followUpChoices,
  };
}
