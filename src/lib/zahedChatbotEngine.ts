import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { FOUNDATIONAL_CONTENT_RECORDS } from '../data/foundationalEntries';
import { PROPHET_STORIES } from '../data/budsProphetStories';
import { SEERAH_MILESTONES } from '../data/seerahTimelineData';
import {
  CURATED_AUTHENTIC_HADITHS,
  getHadithOfTheDay,
  HADITH_GHARIB_GLOSSARY,
} from '../data/hadithCuratedData';
import { TAZKIYAH_TRACKS } from '../data/tazkiyahTracksData';
import { ASMA_UL_HUSNA, getAsmaOfTheDay } from '../data/asmaUlHusnaData';
import { HAJJ_STEPS, MIQAT_LOCATIONS, UMRAH_STEPS } from '../data/hajjUmrahData';
import { LOCALE_MAP, type AppLocale } from '../i18n/languages';
import { MULTI_LOCALE_STRINGS } from '../i18n/localeStrings';
import {
  buildExcerptSnippet,
  findDidYouMeanSuggestion,
  normalizeArabicText,
  scoreDocumentAgainstQuery,
} from './arabicSearch';
import { getCountryLabel } from './demographics';
import { fetchHadithSectionCached, HADITH_COLLECTIONS } from './hadithOfflineService';
import { HIJRI_OCCASIONS } from './hijriCalendarService';
import { searchAllQuranAyahs } from './quranSearchService';
import type {
  AppRoute,
  ContentEntryRecord,
  EgyptianGlossaryEntry,
  Gender,
  KnowledgeLayerId,
  Language,
  UserRole,
} from '../types/zahed';

/**
 * Al-Zahid Direct Knowledge Search & Guidance Engine
 * --------------------------------------------------
 * Core principle: «خير الكلام ما قلّ ودلّ»
 * - Answers concisely and directly (Quran verses, Prophetic Hadiths, verified entries)
 * - ZERO self-advertising, ZERO boasting about 21 encyclopedias or 6,236 verses
 * - Each direct finding carries an inline «عرض المصدر» link straight to the exact source
 * - Asks brief clarifying questions with clickable options whenever a query is broad or ambiguous
 */

export interface ChatbotUserContext {
  isSignedIn: boolean;
  displayName?: string;
  email?: string;
  gender?: Gender;
  age?: number | null;
  role?: UserRole;
  country?: string;
  bio?: string;
  bookmarksCount?: number;
}

export interface ChatbotSourceCitation {
  id: string;
  kind: 'entry' | 'encyclopedia' | 'branch' | 'quran_ayah' | 'hadith' | 'account';
  title: string;
  subtitle?: string;
  sourceName: string;
  encyclopediaTitle: string;
  knowledgeLayer?: KnowledgeLayerId;
  excerpt?: string;
  route: AppRoute;
  surahNumber?: number;
  ayahNumber?: number;
}

export interface ChatbotFindingItem {
  id: string;
  kind: 'quran' | 'hadith' | 'entry' | 'encyclopedia';
  sectionLabel: string; // e.g. 'في القرآن الكريم' | 'في السنة النبوية' | 'ملخص موثّق'
  reference: string; // e.g. 'سورة البقرة — آية ٢٢٩'
  snippet: string;
  translatedSnippet?: string;
  translatorLabel?: string;
  route: AppRoute;
  surahNumber?: number;
  ayahNumber?: number;
}

export interface ChatbotClarification {
  prompt: string;
  options: Array<{ label: string; query: string }>;
}

export interface ChatbotEngineReply {
  replyLang: Language;
  replyLocale?: AppLocale;
  text: string;
  findings?: ChatbotFindingItem[];
  clarification?: ChatbotClarification;
  sources: ChatbotSourceCitation[];
  isUnanswered: boolean;
  expandedTerms: string[];
  fatwaDisclaimer: boolean;
  distressSupportNote: boolean;
  didYouMean?: string | null;
  nearestTopics?: Array<{ label: string; query: string }>;
}

const ARABIC_CHAR_REGEX = /[\u0600-\u06FF]/;

const GREETING_PATTERNS_AR = [
  'السلام عليكم',
  'سلام عليكم',
  'اهلا',
  'أهلا',
  'أهلاً',
  'اهلين',
  'مرحبا',
  'ازيك',
  'إزيك',
  'عامل ايه',
  'اخبارك',
  'صباح الخير',
  'مساء الخير',
  'مساء النور',
  'صباح النور',
];

const THANKS_PATTERNS_AR = [
  'شكرا',
  'شكراً',
  'متشكر',
  'جزاك الله',
  'تسلم',
  'ربنا يبارك',
  'يعطيك العافيه',
  'ممتاز',
  'رائع',
];

const GREETING_PATTERNS_EN = ['hello', 'hi', 'hey', 'salam', 'assalamu', 'good morning', 'good evening'];
const THANKS_PATTERNS_EN = ['thank', 'thanks', 'jazak', 'appreciate', 'great'];

const WHO_AM_I_PATTERNS = [
  'انت عارف انا مين',
  'عارف انا مين',
  'تعرف انا مين',
  'تعرفني',
  'انا مين',
  'من انا',
  'تعرف عني ايه',
  'اسمي ايه',
  'ما اسمي',
  'بياناتي',
  'حسابي',
  'who am i',
  'do you know me',
  'my profile',
];

const VAGUE_REQUEST_PATTERNS = [
  'عايز معلومه',
  'محتاج مساعده',
  'ساعدني',
  'ممكن سؤال',
  'عندي سؤال',
  'ابحثلي',
  'عايز حاجه',
  'الدين',
  'الاسلام',
  'معلومه دينيه',
  'ابدأ منين',
  'ابدا منين',
  'help me',
  'i have a question',
  'where do i start',
];

const FATWA_KEYWORDS = [
  'فتوى',
  'فتوي',
  'حلال',
  'حرام',
  'يجوز',
  'ما حكم',
  'حكم الشرع',
  'حكم الدين',
  'طلاق',
  'ميراث',
  'ربا',
  'فوائد البنك',
  'كفارة',
  'كفاره',
  'fatwa',
  'halal',
  'haram',
  'permissible',
  'ruling',
];

const DISTRESS_KEYWORDS = [
  'انتحر',
  'انهاء حياتي',
  'اؤذي نفسي',
  'اكتئاب شديد',
  'انهيار نفسي',
  'مش قادر اعيش',
  'عايز اموت',
  'suicide',
  'kill myself',
  'end my life',
  'self harm',
];

const CONVERSATIONAL_FILLER_TOKENS = new Set([
  'انا',
  'انت',
  'بدور',
  'ادور',
  'ابحث',
  'ببحث',
  'عايز',
  'عاوز',
  'عايزه',
  'عاوزه',
  'محتاج',
  'محتاجه',
  'كيفيه',
  'كيف',
  'ازاي',
  'ممكن',
  'لو',
  'سمحت',
  'تقولي',
  'تقوللي',
  'قولي',
  'قوللي',
  'اعرف',
  'تعرف',
  'حاجة',
  'حاجه',
  'موضوع',
  'معلومات',
  'معلومه',
  'عن',
  'علي',
  'الي',
  'في',
  'من',
  'ما',
  'هي',
  'هو',
  'ايه',
  'يعني',
  'اريد',
  'ابغي',
  'هل',
  'يوجد',
  'فيه',
  'موجود',
  'فقط',
  'معا',
  'سوا',
  'ايات',
  'آيات',
  'ايه',
  'آية',
  'احاديث',
  'أحاديث',
  'حديث',
  'القران',
  'القرآن',
  'الكريم',
  'السنه',
  'السنة',
  'النبويه',
  'النبوية',
  'how',
  'to',
  'what',
  'is',
  'are',
  'do',
  'does',
  'i',
  'am',
  'looking',
  'search',
  'find',
  'for',
  'about',
  'tell',
  'me',
  'please',
  'can',
  'you',
  'show',
  'explain',
  'want',
  'need',
  'know',
  'the',
  'a',
  'an',
  'of',
  'in',
  'on',
  'only',
  'quran',
  'hadith',
  'sunnah',
  'verses',
]);

type QueryScope = 'all' | 'quran_only' | 'hadith_only' | 'both_explicit';

function detectRequestedScope(rawQuery: string): QueryScope {
  const norm = normalizeArabicText(rawQuery);
  const hasQuran = /(قران|ايات|سوره|مصحف|quran|verses|ayah)/i.test(norm);
  const hasHadith = /(حديث|احاديث|سنه|نبوي|hadith|sunnah)/i.test(norm);
  const hasOnly = /(فقط|بس|لوحده|only)/i.test(norm);

  if (hasQuran && hasHadith) return 'both_explicit';
  if (hasQuran && (hasOnly || /^(ايات|آيات|سورة|سوره)/.test(rawQuery.trim()))) return 'quran_only';
  if (hasHadith && (hasOnly || /^(حديث|احاديث|أحاديث)/.test(rawQuery.trim()))) return 'hadith_only';
  if (hasQuran && !hasHadith) return 'quran_only';
  if (hasHadith && !hasQuran) return 'hadith_only';
  return 'all';
}

export function detectQueryLanguage(query: string, fallbackLang: Language): Language {
  const trimmed = query.trim();
  if (!trimmed) return fallbackLang;
  if (ARABIC_CHAR_REGEX.test(trimmed)) return 'ar';
  if (/[a-zA-ZÀ-ÿĞğİıŞşÇçÖöÜüß]/.test(trimmed)) return 'en';
  return fallbackLang;
}

/**
 * Detects exact user query language across all 8 supported locales (AR, EN, FR, NL, DE, TR, ID, IT)
 */
export function detectQueryLocale(query: string, fallbackLocale: AppLocale = 'ar'): AppLocale {
  const trimmed = query.trim();
  if (!trimmed) return fallbackLocale;
  if (ARABIC_CHAR_REGEX.test(trimmed)) return 'ar';
  const low = trimmed.toLowerCase();

  // Turkish distinctive markers & vocabulary
  if (
    /[ğışçöü]/.test(low) &&
    /(merhaba|selam|teşekkür|kuran|ayet|hadis|namaz|sabır|peygamber|oruç|zekat|nedir|nasıl|hakkında|şükür|ramazan)/i.test(low)
  ) {
    return 'tr';
  }
  if (/\b(merhaba|teşekkür|tesekkur|namaz|sabir|peygamber|oruc|zekat|nedir|nasil|hakkinda|kuran)\b/i.test(low)) {
    return 'tr';
  }

  // French markers & vocabulary
  if (
    /\b(bonjour|salut|merci|coran|verset|versets|prière|priere|jeûne|jeune|prophète|prophete|miséricorde|misericorde|comment|qu'est|sourate|sira|histoire|aumône|ramadan en)\b/i.test(low) ||
    (/[éèêëàâùûîïç]/.test(low) && /\b(le|la|les|de|du|des|sur|pour|dans|avec|un|une)\b/i.test(low))
  ) {
    return 'fr';
  }

  // German markers & vocabulary
  if (
    /ß/.test(low) ||
    /\b(hallo|danke|koran|vers|verse|gebet|geduld|barmherzigkeit|fasten|prophet|geschichte|wie|was ist|über|uber|spende|bitte)\b/i.test(low)
  ) {
    return 'de';
  }

  // Dutch markers & vocabulary
  if (
    /\b(hallo|bedankt|dank je|gebed|geduld|barmhartigheid|vasten|profeet|verhaal|hoe|wat is|over|alstublieft|soera|koranverzen)\b/i.test(low)
  ) {
    return 'nl';
  }

  // Indonesian markers & vocabulary
  if (
    /\b(halo|terima kasih|makasih|alquran|al-quran|shalat|sholat|sabar|nabi|kisah|bagaimana|apa itu|puasa|sedekah|zakat|rahmat|surat|ayat tentang)\b/i.test(low)
  ) {
    return 'id';
  }

  // Italian markers & vocabulary
  if (
    /\b(ciao|buongiorno|grazie|corano|versetto|versetti|preghiera|pazienza|misericordia|digiuno|profeta|storia|come|cos'è|cose|sura|elemosina)\b/i.test(low)
  ) {
    return 'it';
  }

  return fallbackLocale === 'ar' ? 'en' : fallbackLocale;
}

const MULTILINGUAL_TOPIC_TO_ENGLISH: Array<{ pattern: RegExp; englishTerm: string; arabicTerm: string }> = [
  { pattern: /\b(patience|sabr|sabır|sabir|geduld|pazienza|sabar)\b/i, englishTerm: 'patience', arabicTerm: 'الصبر' },
  { pattern: /\b(mercy|miséricorde|misericorde|barmherzigkeit|barmhartigheid|rahmet|rahmat|misericordia)\b/i, englishTerm: 'mercy', arabicTerm: 'الرحمة' },
  { pattern: /\b(prayer|prière|priere|gebet|gebed|namaz|shalat|sholat|preghiera|salah|salat)\b/i, englishTerm: 'prayer', arabicTerm: 'الصلاة' },
  { pattern: /\b(fasting|jeûne|jeune|fasten|vasten|oruç|oruc|puasa|digiuno|ramadan|ramazan)\b/i, englishTerm: 'fasting', arabicTerm: 'الصيام' },
  { pattern: /\b(charity|zakat|zakah|aumône|aumone|spende|zekat|sedekah|elemosina)\b/i, englishTerm: 'charity', arabicTerm: 'الصدقة' },
  { pattern: /\b(forgiveness|pardon|vergebung|vergeving|bağışlanma|ampun|perdono)\b/i, englishTerm: 'forgiveness', arabicTerm: 'المغفرة' },
  { pattern: /\b(parents|mère|père|eltern|ouders|anne|baba|orang tua|genitori)\b/i, englishTerm: 'parents', arabicTerm: 'الوالدين' },
  { pattern: /\b(gratitude|thankful|reconnaissance|dankbarkeit|dankbaarheid|şükür|syukur|gratitudine)\b/i, englishTerm: 'grateful', arabicTerm: 'الشكر' },
  { pattern: /\b(paradise|paradis|paradies|paradijs|cennet|surga|paradiso|jannah)\b/i, englishTerm: 'Paradise', arabicTerm: 'الجنة' },
  { pattern: /\b(peace|paix|frieden|vrede|barış|damai|pace)\b/i, englishTerm: 'peace', arabicTerm: 'السلام' },
  { pattern: /\b(justice|gerechtigkeit|rechtvaardigheid|adalet|keadilan|giustizia)\b/i, englishTerm: 'justice', arabicTerm: 'العدل' },
  { pattern: /\b(truth|vérité|wahrheit|waarheid|doğruluk|kebenaran|verità)\b/i, englishTerm: 'truth', arabicTerm: 'الصدق' },
];

const NATIVE_CHAT_COPY: Record<
  AppLocale,
  {
    greeting: (name: string) => string;
    thanks: string;
    vague: string;
    intro: (topic: string) => string;
    noMatch: (topic: string) => string;
    narrowPrompt: string;
    optQuran: string;
    optSunnah: string;
    optBoth: string;
  }
> = {
  ar: {
    greeting: (name) =>
      `وعليكم السلام ورحمة الله وبركاته${name ? ` يا ${name}` : ''}، أنا رفيقك — كيف أساعدك اليوم؟`,
    thanks: 'وجزاك الله خيراً! أنا رفيقك وتحت أمرك في أي سؤال آخر.',
    vague: 'ما الذي تبحث عنه بالتحديد؟',
    intro: (topic) => `إليك أبرز ما ورد عن «${topic}»:`,
    noMatch: (topic) => `لم أجد نصاً مباشراً لـ «${topic}». هل تقصد البحث بطريقة أخرى؟`,
    narrowPrompt: 'هل تريد التخصيص أكثر؟',
    optQuran: 'في القرآن فقط',
    optSunnah: 'في السنة النبوية فقط',
    optBoth: 'القرآن والسنة معاً',
  },
  en: {
    greeting: (name) =>
      `Peace and greetings${name ? `, ${name}` : ''}! I am your companion — how can I help you today?`,
    thanks: 'You are most welcome! I am always here as your companion.',
    vague: 'What specifically are you looking for?',
    intro: (topic) => `Verified results for "${topic}":`,
    noMatch: (topic) => `No direct match found for "${topic}". Could you clarify what you mean?`,
    narrowPrompt: 'Would you like to narrow this down?',
    optQuran: 'Quran only',
    optSunnah: 'Sunnah only',
    optBoth: 'Both together',
  },
  fr: {
    greeting: (name) =>
      `As-salamu alaykum${name ? ` ${name}` : ''} ! Je suis votre compagnon — comment puis-je vous aider aujourd'hui ?`,
    thanks: 'Avec grand plaisir ! Je reste votre compagnon pour toute autre question.',
    vague: 'Que recherchez-vous précisément ?',
    intro: (topic) => `Voici les résultats vérifiés concernant « ${topic} » :`,
    noMatch: (topic) => `Aucun résultat direct trouvé pour « ${topic} ». Pouvez-vous préciser ?`,
    narrowPrompt: 'Souhaitez-vous affiner votre recherche ?',
    optQuran: 'Dans le Coran uniquement',
    optSunnah: 'Dans la Sunna uniquement',
    optBoth: 'Coran et Sunna ensemble',
  },
  nl: {
    greeting: (name) =>
      `As-salamu alaykum${name ? ` ${name}` : ''}! Ik ben jouw metgezel — waarmee kan ik je vandaag helpen?`,
    thanks: 'Graag gedaan! Ik blijf jouw metgezel voor elke volgende vraag.',
    vague: 'Waar ben je precies naar op zoek?',
    intro: (topic) => `Geverifieerde resultaten over "${topic}":`,
    noMatch: (topic) => `Geen directe overeenkomst gevonden voor "${topic}". Kun je het verduidelijken?`,
    narrowPrompt: 'Wil je dit verder verfijnen?',
    optQuran: 'Alleen Koran',
    optSunnah: 'Alleen Soenna',
    optBoth: 'Beide samen',
  },
  de: {
    greeting: (name) =>
      `As-salamu alaykum${name ? ` ${name}` : ''}! Ich bin dein Begleiter — wie kann ich dir heute helfen?`,
    thanks: 'Sehr gerne! Ich bin jederzeit als dein Begleiter für dich da.',
    vague: 'Wonach suchst du genau?',
    intro: (topic) => `Geprüfte Ergebnisse zu „${topic}“:`,
    noMatch: (topic) => `Kein direkter Treffer für „${topic}“. Kannst du deine Frage präzisieren?`,
    narrowPrompt: 'Möchtest du die Suche eingrenzen?',
    optQuran: 'Nur im Koran',
    optSunnah: 'Nur in der Sunna',
    optBoth: 'Koran und Sunna zusammen',
  },
  tr: {
    greeting: (name) =>
      `Selamün aleyküm${name ? ` ${name}` : ''}! Ben senin yol arkadaşınım — bugün sana nasıl yardımcı olabilirim?`,
    thanks: 'Rica ederim! Her zaman ilim yol arkadaşın olarak buradayım.',
    vague: 'Tam olarak ne arıyorsun?',
    intro: (topic) => `“${topic}” hakkında doğrulanmış sonuçlar:`,
    noMatch: (topic) => `“${topic}” için doğrudan sonuç bulunamadı. Biraz daha açabilir misin?`,
    narrowPrompt: 'Aramayı daraltmak ister misin?',
    optQuran: 'Sadece Kur’an’da',
    optSunnah: 'Sadece Sünnette',
    optBoth: 'Kur’an ve Sünnet birlikte',
  },
  id: {
    greeting: (name) =>
      `Assalamu’alaikum${name ? ` ${name}` : ''}! Saya sahabatmu — ada yang bisa saya bantu hari ini?`,
    thanks: 'Sama-sama! Saya selalu siap menjadi sahabat belajarmu.',
    vague: 'Apa yang sedang kamu cari secara khusus?',
    intro: (topic) => `Hasil terverifikasi untuk "${topic}":`,
    noMatch: (topic) => `Belum ditemukan hasil langsung untuk "${topic}". Bisa diperjelas?`,
    narrowPrompt: 'Ingin mempersempit pencarian?',
    optQuran: 'Al-Qur’an saja',
    optSunnah: 'Sunnah saja',
    optBoth: 'Al-Qur’an dan Sunnah',
  },
  it: {
    greeting: (name) =>
      `As-salamu alaykum${name ? ` ${name}` : ''}! Sono il tuo compagno — come posso aiutarti oggi?`,
    thanks: 'Con piacere! Sono sempre qui come tuo compagno per qualsiasi altra domanda.',
    vague: 'Cosa stai cercando esattamente?',
    intro: (topic) => `Risultati verificati su «${topic}»:`,
    noMatch: (topic) => `Nessun risultato diretto per «${topic}». Puoi specificare meglio?`,
    narrowPrompt: 'Vuoi restringere la ricerca?',
    optQuran: 'Solo Corano',
    optSunnah: 'Solo Sunna',
    optBoth: 'Corano e Sunna insieme',
  },
};

const MULTILINGUAL_GREETINGS = [
  ...GREETING_PATTERNS_EN,
  'bonjour',
  'salut',
  'bonsoir',
  'hallo',
  'merhaba',
  'selam',
  'halo',
  'ciao',
  'buongiorno',
];

const MULTILINGUAL_THANKS = [
  ...THANKS_PATTERNS_EN,
  'merci',
  'bedankt',
  'dank je',
  'danke',
  'teşekkür',
  'tesekkur',
  'terima kasih',
  'grazie',
];

const ayahBilingualCache = new Map<string, { arabic: string; translation: string }>();

async function fetchBilingualAyahForLocale(
  globalNumber: number,
  targetLocale: AppLocale
): Promise<{ arabic: string; translation: string } | null> {
  const editionId = LOCALE_MAP[targetLocale].quranEditionId;
  const key = `${globalNumber}:${editionId}`;
  const cached = ayahBilingualCache.get(key);
  if (cached) return cached;
  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/ayah/${globalNumber}/editions/quran-simple-clean,${editionId}`
    );
    if (!res.ok) return null;
    const json = await res.json();
    const list = Array.isArray(json?.data) ? json.data : [];
    const arabic = String(list[0]?.text || '').replace(/^\uFEFF/, '').trim();
    const translation = String(list[1]?.text || '').trim();
    if (!arabic || !translation) return null;
    const out = { arabic, translation };
    ayahBilingualCache.set(key, out);
    return out;
  } catch {
    return null;
  }
}

export function extractFocusedSearchQuery(rawQuery: string): string {
  const norm = normalizeArabicText(rawQuery);
  if (!norm) return '';
  const kept = norm
    .split(' ')
    .filter((tok) => tok.length >= 2 && !CONVERSATIONAL_FILLER_TOKENS.has(tok));
  return kept.join(' ').trim();
}

export function buildUserAddressing(userCtx?: ChatbotUserContext) {
  const fullName = userCtx?.displayName?.trim() || '';
  const firstName = fullName.split(/\s+/)[0] || '';
  const isFemale = userCtx?.gender === 'female';
  const isMale = userCtx?.gender === 'male';
  const isYouth = typeof userCtx?.age === 'number' && userCtx.age > 0 && userCtx.age < 22;

  const vocativeAr = firstName ? `يا ${firstName}` : '';
  const welcomeVerbAr = isFemale ? 'أهلاً بكِ' : 'أهلاً بك';
  const welcomeLitAr = isFemale ? 'نوّرتِ' : 'نوّرت';
  const askMeAr = isFemale ? 'اسأليني مباشرة' : 'اسألني مباشرة';
  const chooseAr = isFemale ? 'اختاري' : 'اختار';
  const clickAr = isFemale ? 'اضغطي' : 'اضغط';
  const foundForYouAr = isFemale ? 'إليكِ' : 'إليك';
  const canYouAr = isFemale ? 'يمكنكِ' : 'يمكنك';
  const feelAr = isFemale ? 'تشعرين' : 'تشعر';
  const readyAr = isFemale ? 'تريدين' : 'تريد';

  return {
    firstName,
    fullName,
    isFemale,
    isMale,
    isYouth,
    vocativeAr,
    welcomeVerbAr,
    welcomeLitAr,
    askMeAr,
    chooseAr,
    clickAr,
    foundForYouAr,
    canYouAr,
    feelAr,
    readyAr,
  };
}

export function expandEgyptianColloquial(
  rawQuery: string,
  glossary: EgyptianGlossaryEntry[]
): { expandedQuery: string; matchedFormalTerms: string[] } {
  const normQuery = normalizeArabicText(rawQuery);
  if (!normQuery) return { expandedQuery: rawQuery, matchedFormalTerms: [] };

  const addedTerms = new Set<string>();
  const words = normQuery.split(' ');

  for (const item of glossary) {
    const normColl = normalizeArabicText(item.colloquial);
    if (!normColl) continue;
    const isPhrase = normColl.includes(' ');
    const hit = isPhrase ? normQuery.includes(normColl) : words.includes(normColl);
    if (hit) {
      for (const ft of item.formalTerms) {
        const clean = ft.trim();
        if (clean) addedTerms.add(clean);
      }
    }
  }

  const matchedFormalTerms = Array.from(addedTerms);
  if (matchedFormalTerms.length === 0) {
    return { expandedQuery: rawQuery, matchedFormalTerms: [] };
  }

  return {
    expandedQuery: `${rawQuery} ${matchedFormalTerms.join(' ')}`,
    matchedFormalTerms,
  };
}

function containsAnyPhrase(normText: string, phrases: string[]): boolean {
  return phrases.some((p) => {
    const np = normalizeArabicText(p);
    return np.length >= 2 && normText.includes(np);
  });
}

function isShortConversationalOnly(normText: string, phrases: string[]): boolean {
  const words = normText.split(' ').filter(Boolean);
  if (words.length > 5) return false;
  return containsAnyPhrase(normText, phrases);
}

function trimSnippet(text: string, maxLen = 190): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen).trim()}…`;
}

/**
 * Synchronous Local Engine (also kept for Admin testing)
 */
export function answerWithAlZahidEngine(params: {
  userMessage: string;
  uiLang: Language;
  uiLocale?: AppLocale;
  publishedEntries: ContentEntryRecord[];
  glossary: EgyptianGlossaryEntry[];
  activeEncyclopediaId?: string;
  userName?: string;
  userContext?: ChatbotUserContext;
}): ChatbotEngineReply {
  const {
    userMessage,
    uiLang,
    uiLocale,
    publishedEntries,
    glossary,
    activeEncyclopediaId,
    userName,
    userContext,
  } = params;

  const effectiveCtx: ChatbotUserContext = userContext || {
    isSignedIn: Boolean(userName),
    displayName: userName,
  };

  const fallbackLocale: AppLocale = uiLocale || (uiLang === 'ar' ? 'ar' : 'en');
  const replyLocale: AppLocale = detectQueryLocale(userMessage, fallbackLocale);
  const replyLang: Language = replyLocale === 'ar' ? 'ar' : 'en';
  const nativeCopy = NATIVE_CHAT_COPY[replyLocale];
  const normRaw = normalizeArabicText(userMessage);
  const addr = buildUserAddressing(effectiveCtx);

  const mergedMap = new Map<string, ContentEntryRecord>();
  for (const base of FOUNDATIONAL_CONTENT_RECORDS) mergedMap.set(base.id, base);
  for (const pub of publishedEntries) mergedMap.set(pub.id, pub);
  const searchableEntries = Array.from(mergedMap.values());

  // 1. Acute distress check
  if (containsAnyPhrase(normRaw, DISTRESS_KEYWORDS)) {
    return {
      replyLang,
      text:
        replyLang === 'ar'
          ? 'سلامتك أولاً. إن كنت تمر بضيق شديد، تواصل فوراً مع شخص قريب تثق به أو طبيب نفسي أو خط المساندة في بلدك. وإن أحببت بعدها، إليك أذكار السكينة:'
          : 'Your safety comes first. Please reach out right away to someone you trust, a specialist, or a local support line.',
      findings: [
        {
          id: 'calm:adhkar',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'أذكار السكينة' : 'Calming Adhkar',
          reference: replyLang === 'ar' ? 'الأذكار والأدعية' : 'Daily Adhkar',
          snippet:
            replyLang === 'ar'
              ? 'أذكار الصباح والمساء وأدعية الكرب والهمّ الصحيحة.'
              : 'Verified supplications for serenity and relief.',
          route: { view: 'encyclopedia', slug: 'adhkar' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: true,
    };
  }

  // 2. Identity check
  if (containsAnyPhrase(normRaw, WHO_AM_I_PATTERNS)) {
    if (effectiveCtx.isSignedIn) {
      const country = effectiveCtx.country ? getCountryLabel(effectiveCtx.country, replyLang) : '';
      const bits = [
        addr.fullName,
        typeof effectiveCtx.age === 'number'
          ? replyLang === 'ar'
            ? `${effectiveCtx.age} سنة`
            : `${effectiveCtx.age} yrs`
          : '',
        country && country !== 'غير محدد' && country !== 'Unspecified' ? country : '',
      ].filter(Boolean);

      return {
        replyLang,
        text:
          replyLang === 'ar'
            ? `أنت مسجّل باسم: ${bits.join(' · ')}.`
            : `You are signed in as: ${bits.join(' · ')}.`,
        findings: [
          {
            id: 'acc:me',
            kind: 'entry',
            sectionLabel: replyLang === 'ar' ? 'حسابك' : 'Your Account',
            reference: replyLang === 'ar' ? 'الملف الشخصي' : 'Profile',
            snippet: replyLang === 'ar' ? 'عرض أو تعديل بيانات حسابك.' : 'View or update your profile.',
            route: { view: 'account', tab: 'profile' },
          },
        ],
        sources: [],
        isUnanswered: false,
        expandedTerms: [],
        fatwaDisclaimer: false,
        distressSupportNote: false,
      };
    }

    return {
      replyLang,
      text:
        replyLang === 'ar'
          ? 'تتصفح حالياً كزائر بدون تسجيل دخول.'
          : 'You are currently browsing as a guest.',
      findings: [
        {
          id: 'acc:login',
          kind: 'entry',
          sectionLabel: replyLang === 'ar' ? 'الحساب' : 'Account',
          reference: replyLang === 'ar' ? 'تسجيل الدخول' : 'Sign In',
          snippet: replyLang === 'ar' ? 'سجّل دخولك لحفظ مكتبتك ومفضلاتك.' : 'Sign in to sync your library.',
          route: { view: 'account', tab: 'auth' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 3. Greeting (Native across all 8 languages + always introduces as "أنا رفيقك" / "your companion")
  if (
    (replyLang === 'ar' && isShortConversationalOnly(normRaw, GREETING_PATTERNS_AR)) ||
    (replyLang === 'en' && isShortConversationalOnly(normRaw, MULTILINGUAL_GREETINGS))
  ) {
    return {
      replyLang,
      replyLocale,
      text: nativeCopy.greeting(addr.firstName),
      clarification: {
        prompt: replyLang === 'ar' ? 'اختر سريعاً أو اكتب سؤالك:' : nativeCopy.narrowPrompt,
        options:
          replyLang === 'ar'
            ? [
                { label: 'آيات عن الصبر', query: 'آيات عن الصبر في القرآن فقط' },
                { label: 'قصص الأنبياء المصوّرة', query: 'قصة سيدنا نوح' },
                { label: 'الخط الزمني للسيرة', query: 'فتح مكة' },
              ]
            : [
                { label: 'Quran: Patience', query: 'patience quran only' },
                { label: 'Prophets Stories', query: 'Prophet Nuh story' },
                { label: 'Seerah Timeline', query: 'Hijrah to Madinah' },
              ],
      },
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 4. Thanks (Native across all 8 languages)
  if (
    (replyLang === 'ar' && isShortConversationalOnly(normRaw, THANKS_PATTERNS_AR)) ||
    (replyLang === 'en' && isShortConversationalOnly(normRaw, MULTILINGUAL_THANKS))
  ) {
    return {
      replyLang,
      replyLocale,
      text: nativeCopy.thanks,
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5. Direct concise tool shortcuts (خطة ختم القرآن، حاسبة الزكاة، علم المواريث، الابتهالات، التلاوات، التشغيل في الخلفية، الترجمات والتفاسير)
  const focusedQuery = extractFocusedSearchQuery(userMessage);
  const toolShortcuts: Array<{
    patterns: string[];
    id: string;
    sectionAr: string;
    sectionEn: string;
    refAr: string;
    refEn: string;
    snippetAr: string;
    snippetEn: string;
    replyAr: string;
    replyEn: string;
    route: AppRoute;
  }> = [
    {
      patterns: ['ختم القران', 'ختمة', 'ختمه', 'خطة ختم', 'ورد يومي', 'khatmah', 'khatma'],
      id: 'tool:khatmah',
      sectionAr: 'القرآن الكريم',
      sectionEn: 'Noble Quran',
      refAr: 'خطة ختم القرآن الكريم',
      refEn: 'Quran Khatmah Plan',
      snippetAr: 'حدّد مدة الختمة (١٥ أو ٣٠ أو ٦٠ يوماً) وتابع وردك بعد كل صلاة والأجزاء المنجزة.',
      snippetEn: 'Set your Khatmah pace (15, 30, or 60 days) and track daily pages after each prayer.',
      replyAr: 'إليك خطة ختم القرآن مباشرة داخل قسم القرآن الكريم:',
      replyEn: 'Here is the Quran Khatmah planner inside the Quran section:',
      route: { view: 'encyclopedia', slug: 'quran', branchId: 'khatmah' },
    },
    {
      patterns: ['حاسبة الزكاة', 'حاسبه الزكاه', 'احسب الزكاة', 'احسب زكاتي', 'نصاب الزكاة', 'زكاة المال', 'زكاة الذهب', 'zakah calculator', 'zakat calculator'],
      id: 'tool:zakah',
      sectionAr: 'الفقه والعبادات',
      sectionEn: 'Jurisprudence',
      refAr: 'حاسبة الزكاة الشرعية حسب الدولة',
      refEn: 'Country-Linked Zakah Calculator',
      snippetAr: 'حساب دقيق لنصاب الذهب والمال والتجارة وفق الجهة الشرعية لبلدك (الأزهر ودار الإفتاء بمصر، هيئة كبار العلماء بالسعودية، وغيرها).',
      snippetEn: 'Calculates cash, gold, and trade Zakah according to your country’s official fatwa authority.',
      replyAr: 'تفضل حاسبة الزكاة الشرعية المرتبطة ببلدك والجهة الشرعية المعتمدة:',
      replyEn: 'Here is the country-linked Islamic Zakah calculator:',
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'zakah-calc' },
    },
    {
      patterns: ['مواريث', 'ميراث', 'الميراث', 'حاسبة المواريث', 'حاسبه الميراث', 'قسمة التركة', 'الفرائض', 'inheritance'],
      id: 'tool:inheritance',
      sectionAr: 'الفقه والعبادات',
      sectionEn: 'Jurisprudence',
      refAr: 'حاسبة علم المواريث الشرعية',
      refEn: 'Islamic Inheritance Calculator',
      snippetAr: 'توزيع التركة الشرعي بأصحاب الفروض والعصبات والحجب والعول والرد مع الآيات القرآنية.',
      snippetEn: 'Authentic Quranic estate distribution covering fixed shares, residuaries, exclusion, Awl, and Radd.',
      replyAr: 'تفضل حاسبة علم المواريث (الفرائض) داخل قسم الفقه:',
      replyEn: 'Here is the Islamic Inheritance Calculator inside the Fiqh section:',
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'inheritance-calc' },
    },
    {
      patterns: ['ابتهالات', 'ابتهال', 'تواشيح', 'النقشبندي', 'طوبار', 'محمد عمران', 'طه الفشني', 'عبد السميع بيومي', 'ibtihalat', 'tawashih'],
      id: 'tool:ibtihalat',
      sectionAr: 'الصوتيات والتلاوات',
      sectionEn: 'Audio Library',
      refAr: 'استوديو الابتهالات والتواشيح',
      refEn: 'Ibtihalat & Tawashih Studio',
      snippetAr: 'روائع الشيخ سيد النقشبندي، نصر الدين طوبار، محمد عمران، طه الفشني، وعبد السميع بيومي.',
      snippetEn: 'Classic spiritual supplications by Al-Naqshabandi, Tobar, Imran, Al-Fashni, and Bayumi.',
      replyAr: 'افتح استوديو الابتهالات والتواشيح مباشرة من هنا:',
      replyEn: 'Open the Ibtihalat & Tawashih Studio directly here:',
      route: { view: 'encyclopedia', slug: 'audio', branchId: 'ibtihalat' },
    },
    {
      patterns: ['تلاوات نادره', 'تلاوات نادرة', 'عمالقة مصر', 'المجود', 'المصحف المجود', 'محمد رفعت', 'rare recitations'],
      id: 'tool:rare-audio',
      sectionAr: 'الصوتيات والتلاوات',
      sectionEn: 'Audio Library',
      refAr: 'تلاوات نادرة وعمالقة مصر',
      refEn: 'Rare Recitations & Egyptian Masters',
      snippetAr: 'التلاوات المجوّدة والنادرة للشيخ محمد رفعت، المنشاوي ١٩٦٧م، عبدالباسط، الحصري، مصطفى إسماعيل، البنا، والطبلاوي.',
      snippetEn: 'Mujawwad and historic recordings by Refaat, Minshawi 1967, Abdulbasit, Husary, Mustafa Ismail, Al-Banna, and Tablawi.',
      replyAr: 'إليك قسم التلاوات النادرة وعمالقة التلاوة في مصر:',
      replyEn: 'Here is the Rare Recitations & Egyptian Masters collection:',
      route: { view: 'encyclopedia', slug: 'audio', branchId: 'rare' },
    },
    {
      patterns: [
        'تشغيل في الخلفيه',
        'تشغيل في الخلفية',
        'المصحف الصوتي',
        'الشاشة بتقفل',
        'الشاشه بتقفل',
        'منع قفل الشاشة',
        'قفل الشاشة',
        'background audio',
        'keep screen awake',
      ],
      id: 'tool:bg-audio-wakelock',
      sectionAr: 'القرآن الكريم والصوتيات',
      sectionEn: 'Quran & Background Audio',
      refAr: 'المصحف الصوتي المتواصل في الخلفية وإضاءة الشاشة أثناء القراءة',
      refEn: 'Continuous Background Audio & Reading Wake Lock',
      snippetAr:
        'اضغط «تشغيل متواصل في الخلفية» داخل المصحف ليكمل التلاوة تلقائياً للسورة التالية حتى مع قفل الشاشة أو التنقل، وتبقى الشاشة مضيئة تلقائياً أثناء قراءة المصحف أو تشغيل الفيديو فقط.',
      snippetEn:
        'Tap “Continuous Background Play” inside the Quran reader for seamless auto-next Surah playback even when locked, while your screen stays awake automatically during Quran reading or video playback.',
      replyAr: 'تعمل ميزة التشغيل المتواصل في الخلفية وإبقاء الشاشة مضيئة أثناء القراءة تلقائياً داخل المصحف:',
      replyEn: 'Continuous background playback and automatic reading Wake Lock are active inside the Quran section:',
      route: { view: 'encyclopedia', slug: 'quran' },
    },
    {
      patterns: [
        'ترجمة التفسير',
        'ترجمه التفسير',
        'التفاسير المترجمة',
        'التفاسير المترجمه',
        'تفسير بالفرنسية',
        'تفسير بالانجليزية',
        'تفسير بالتركية',
        'تفسير بالالمانية',
        'تفسير بالايطالية',
        'translated tafsir',
        'tafsir translation',
      ],
      id: 'tool:multilingual-tafsir',
      sectionAr: 'التفسير وعلوم القرآن',
      sectionEn: 'Tafsir & Certified Translations',
      refAr: 'التفاسير والترجمات المعتمدة بـ ٨ لغات',
      refEn: 'Certified Quran Translations & Translated Tafsirs (8 Languages)',
      snippetAr:
        'يدعم المصحف والتفسير الآن ٨ لغات (العربية، الإنجليزية، الفرنسية، الهولندية، الألمانية، التركية، الإندونيسية، الإيطالية) مع عرض النص العربي وتحته الترجمة والتفسير المختصر المعتمد.',
      snippetEn:
        'Both the Quran reader and Tafsir panel support 8 certified languages (AR, EN, FR, NL, DE, TR, ID, IT) showing Arabic script alongside certified translation and localized Tafsir.',
      replyAr: 'يمكنك اختيار أي لغة من اللغات الـ ٨ مباشرة من قائمة الترجمة والتفسير داخل المصحف أو قسم التفسير:',
      replyEn: 'Choose any of the 8 certified languages directly from the Translation & Tafsir selector:',
      route: { view: 'encyclopedia', slug: 'tafsir' },
    },
  ];

  for (const tool of toolShortcuts) {
    if (containsAnyPhrase(normRaw, tool.patterns)) {
      return {
        replyLang,
        replyLocale,
        text: replyLang === 'ar' ? tool.replyAr : tool.replyEn,
        findings: [
          {
            id: tool.id,
            kind: 'encyclopedia',
            sectionLabel: replyLang === 'ar' ? tool.sectionAr : tool.sectionEn,
            reference: replyLang === 'ar' ? tool.refAr : tool.refEn,
            snippet: replyLang === 'ar' ? tool.snippetAr : tool.snippetEn,
            route: tool.route,
          },
        ],
        sources: [],
        isUnanswered: false,
        expandedTerms: [],
        fatwaDisclaimer: tool.id === 'tool:zakah' || tool.id === 'tool:inheritance',
        distressSupportNote: false,
      };
    }
  }

  // 5c-0. Interactive Offline Hajj & Umrah Guide + Daily Reflection Reminder (highest specificity)
  const asksHajjUmrah = containsAnyPhrase(normRaw, [
    'مناسك العمره',
    'مناسك العمرة',
    'خطوات العمره',
    'خطوات العمرة',
    'مناسك الحج',
    'خطوات الحج',
    'دليل الحج',
    'الحج والعمره',
    'الحج والعمرة',
    'عداد الطواف',
    'عدّاد الطواف',
    'اشواط الطواف',
    'السعي بين الصفا',
    'محظورات الاحرام',
    'محظورات الإحرام',
    'المواقيت',
    'ميقات',
    'umrah',
    'hajj',
    'tawaf',
    'miqat',
    'ihram',
  ]);
  if (asksHajjUmrah) {
    const isMiqat = containsAnyPhrase(normRaw, ['ميقات', 'المواقيت', 'miqat']);
    const isCounter = containsAnyPhrase(normRaw, ['طواف', 'سعي', 'الصفا', 'المروه', 'tawaf', 'sai']);
    const isHajj = containsAnyPhrase(normRaw, ['الحج', 'عرفة', 'عرفه', 'الترويه', 'التشريق', 'hajj']);
    const egyptMiqat = MIQAT_LOCATIONS[0];
    const summaryAr = isMiqat
      ? `ميقات أهل مصر والشام والمغرب وأوروبا هو «${egyptMiqat.nameAr}» (${egyptMiqat.distanceKm} كم من مكة)، وتجد جميع المواقيت الـ ٥ ومحظورات الإحرام أوفلاين في دليل المناسك.`
      : isCounter
        ? `يضم دليل الحج والعمرة عدّاداً تفاعلياً لـ ٧ أشواط الطواف و٧ أشواط السعي بالتكات والأدعية المأثورة لكل شوط ويعمل أوفلاين بالكامل.`
        : isHajj
          ? `خطوات الحج مرتّبة (${HAJJ_STEPS.length} محطات رئيسية): يوم التروية بمنى، الوقوف بعرفة، المبيت بمزدلفة، يوم النحر، أيام التشريق، وطواف الوداع — مع أدعية كل خطوة أوفلاين.`
          : `خطوات العمرة مرتّبة (${UMRAH_STEPS.length} خطوات): الإحرام من الميقات، الطواف ٧ أشواط، ركعتا المقام وزمزم، السعي ٧ أشواط، والحلق أو التقصير — مع عدّاد الأشواط والأدعية أوفلاين.`;

    const summaryEn = isMiqat
      ? `The Miqat for Egypt, North Africa, the Levant, and Europe is ${egyptMiqat.nameEn} (~${egyptMiqat.distanceKm} km from Makkah). All 5 Miqats and Ihram rules are available offline.`
      : isCounter
        ? `Use the interactive 7-round Tawaf & Sa’i counter with bead clicks and authentic round-by-round Duas — 100% offline.`
        : isHajj
          ? `Ordered ${HAJJ_STEPS.length}-stage Hajj checklist (Tarwiyah, Arafah, Muzdalifah, Eid/Nahr, Tashriq, Farewell Tawaf) with authentic Duas offline.`
          : `Ordered ${UMRAH_STEPS.length}-step Umrah checklist (Ihram, 7-round Tawaf, Maqam & Zamzam, 7-lap Sa’i, Halq/Taqsir) with live counter offline.`;

    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'إليك دليل الحج والعمرة التفاعلي (يعمل أوفلاين بالكامل على مذهب الأزهر والجمهور):'
          : 'Here is the 100% offline interactive Hajj & Umrah step-by-step guide:',
      findings: [
        {
          id: 'tool:hajj-umrah',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'الفقه والعبادات · دليل الحج والعمرة (أوفلاين)' : 'Fiqh · Hajj & Umrah Offline Guide',
          reference:
            replyLang === 'ar'
              ? 'خطوات العمرة والحج وعدّاد الطواف والسعي والمواقيت'
              : 'Umrah & Hajj Checklists, 7-Round Counter & Miqats',
          snippet: replyLang === 'ar' ? summaryAr : summaryEn,
          route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'hajj-umrah' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  if (
    containsAnyPhrase(normRaw, [
      'تذكير حديث اليوم',
      'اشعار حديث اليوم',
      'إشعار حديث اليوم',
      'تذكير اسم الله',
      'اشعار التدبر',
      'إشعار التدبر',
      'daily reflection',
      'daily reminder',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'يمكنك تفعيل وتجربة إشعار «ورد التدبّر اليومي» (حديث اليوم + اسم الله للتدبّر) من إعدادات الإشعارات في قسم الأذكار والصلاة:'
          : 'You can enable or preview your daily Hadith & Name of Allah reflection reminder inside the Prayer & Notifications settings:',
      findings: [
        {
          id: 'tool:daily-reflection-notif',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'إشعارات ورد التدبّر اليومي' : 'Daily Reflection Reminders',
          reference: replyLang === 'ar' ? 'حديث اليوم + اسم الله للتدبّر' : 'Hadith of the Day + Name of Allah',
          snippet:
            replyLang === 'ar'
              ? 'افتح تبويب «الصلاة والقبلة» داخل قسم الأذكار لتفعيل تذكير التدبّر اليومي أو تجربته فوراً.'
              : 'Open the Prayer & Qibla tab inside Adhkar to toggle or preview today’s daily reflection alert.',
          route: { view: 'encyclopedia', slug: 'adhkar' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5c-1. Voluntary & Ramadan Fasting Tracker (صيام التطوع ورمضان وقضاء الأيام والسحور والإفطار)
  if (
    !containsAnyPhrase(normRaw, ['زكاه', 'زكاة', 'zakah', 'zakat']) &&
    containsAnyPhrase(normRaw, [
      'متابع الصيام',
      'جدول رمضان',
      'صيام رمضان',
      'صيام التطوع',
      'صيام الاثنين',
      'صيام الخميس',
      'الاثنين والخميس',
      'الايام البيض',
      'الأيام البيض',
      'ست من شوال',
      'الست من شوال',
      'قضاء رمضان',
      'قضاء الصيام',
      'قضاء الايام',
      'قضاء الأيام',
      'موعد السحور',
      'وقت السحور',
      'تنبيه السحور',
      'موعد الافطار',
      'موعد الإفطار',
      'دعاء الافطار',
      'دعاء الإفطار',
      'صيام عاشوراء',
      'صيام عرفه',
      'صيام عرفة',
      'fasting tracker',
      'ramadan tracker',
      'suhoor',
      'iftar',
      'qada',
      'white days',
      'shawwal',
      'voluntary fasting',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'تفضّل «متابع الصيام التطوعي ورمضان» (يعمل أوفلاين بالكامل): يضم مواقيت السحور والإفطار لمدينتك، تنبيهات السحور والإفطار، جدول رمضان (٣٠ يوماً)، الست من شوال، متابع قضاء الأيام الفائتة، وأدعية الإفطار بالنطق الصوتي:'
          : 'Open the offline Voluntary & Ramadan Fasting Tracker: live Suhoor & Iftar times for your city, Suhoor/Iftar reminders, 30-day Ramadan log, 6 of Shawwal, Qada make-up tracker, and voiced Iftar Duas:',
      findings: [
        {
          id: 'tool:fasting-tracker',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'متابع الصيام التطوعي ورمضان' : 'Voluntary & Ramadan Fasting Tracker',
          reference: replyLang === 'ar' ? 'السحور والإفطار · رمضان ٣٠ يوماً · القضاء' : 'Suhoor & Iftar · Ramadan 30 Days · Qada',
          snippet:
            replyLang === 'ar'
              ? '«ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله» — افتح متابع الصيام لتسجيل صيامك اليوم ومتابعة رمضان والقضاء.'
              : '"The thirst has gone, the veins are moistened, and the reward is assured, if Allah wills." Open the tracker to log today’s fast, Ramadan, and Qada.',
          route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'fasting' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5c-2. Offline Voice Pronunciation for Adhkar & Authentic Duas (النطق الصوتي للأذكار والأدعية أوفلاين)
  if (
    containsAnyPhrase(normRaw, [
      'النطق الصوتي',
      'نطق الاذكار',
      'نطق الأذكار',
      'نطق الادعية',
      'نطق الأدعية',
      'نطق الدعاء',
      'استماع للاذكار',
      'استماع للأذكار',
      'قراءة صوتية للاذكار',
      'سرعة النطق',
      'voice adhkar',
      'listen adhkar',
      'pronounce dua',
      'offline voice',
      'audio dua',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'ميزة النطق الصوتي للأذكار والأدعية المأثورة مفعّلة أوفلاين بالكامل مع خيار السرعة البطيئة للتعلّم والحفظ (لكبار السن والبراعم وغير الناطقين بالعربية). ستجد زر «استماع» في كل بطاقة ذكر وفي أدعية الحج والعمرة والصيام:'
          : 'Offline Arabic voice pronunciation is built directly into Adhkar, Hajj & Umrah Duas, and Fasting Duas — with a Slow/Normal pace switch for learners, seniors, and children:',
      findings: [
        {
          id: 'tool:offline-voice',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'النطق الصوتي للأذكار والأدعية (أوفلاين)' : 'Offline Voice for Adhkar & Duas',
          reference: replyLang === 'ar' ? 'الأذكار اليومية · سرعة بطيئة وعادية' : 'Daily Adhkar · Slow & Normal Pace',
          snippet:
            replyLang === 'ar'
              ? 'اضغط على أيقونة السماعة في أي ذكر أو دعاء للاستماع إلى النطق العربي أوفلاين.'
              : 'Tap the Listen button on any Dhikr or Dua card to hear clear Arabic pronunciation offline.',
          route: { view: 'encyclopedia', slug: 'adhkar' },
        },
        {
          id: 'tool:offline-voice:hajj',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'أدعية الحج والعمرة بالنطق الصوتي' : 'Hajj & Umrah Voiced Duas',
          reference: replyLang === 'ar' ? 'التلبية وأدعية الأشواط السبعة' : 'Talbiyah & 7-Round Duas',
          snippet:
            replyLang === 'ar'
              ? 'استمع لأدعية الطواف والسعي والركن اليماني ومناسك العمرة والحج أوفلاين.'
              : 'Listen to Tawaf, Sa’i, and Umrah/Hajj Duas offline.',
          route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'hajj-umrah' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5c-3. Single-File Offline Backup & Restore (النسخ الاحتياطي واستعادة التقدم بملف واحد)
  if (
    containsAnyPhrase(normRaw, [
      'نسخة احتياطية',
      'نسخه احتياطيه',
      'النسخ الاحتياطي',
      'استعادة التقدم',
      'استعادة البيانات',
      'استرجاع البيانات',
      'تصدير البيانات',
      'نقل التقدم',
      'نقل بياناتي',
      'ملف النسخة',
      'backup',
      'restore progress',
      'export progress',
      'import backup',
      'transfer progress',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'يمكنك حفظ واستعادة كل إنجازاتك (ختمة القرآن، الصيام ورمضان، الحج والعمرة، الأذكار، أسماء الله، مسارات التزكية، ونجوم البراعم) في ملف JSON واحد أوفلاين من صفحة «مكتبتي»:'
          : 'You can export and restore all your personal progress (Quran Khatmah, Fasting & Ramadan, Hajj & Umrah, Adhkar, 99 Names, Tazkiyah, and Buds stars) in a single offline JSON file from My Library:',
      findings: [
        {
          id: 'tool:offline-backup',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'النسخ الاحتياطي ونقل التقدم (ملف واحد)' : 'Single-File Offline Backup & Restore',
          reference: replyLang === 'ar' ? 'مكتبتي · تصدير واستعادة JSON أوفلاين' : 'My Library · Offline JSON Export & Restore',
          snippet:
            replyLang === 'ar'
              ? 'افتح «مكتبتي» ثم اضغط «تنزيل نسخة احتياطية» أو «استعادة من ملف» لنقل تقدمك بأمان لأي جهاز.'
              : 'Open My Library and choose Download Backup File or Restore From Backup File.',
          route: { view: 'encyclopedia', slug: 'my-library' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5c-4. Senior-Friendly Easy Reading Mode (وضع القراءة الميسّرة لكبار السن)
  if (
    containsAnyPhrase(normRaw, [
      'كبار السن',
      'وضع القراءة الميسرة',
      'القراءة الميسرة',
      'قراءة ميسرة',
      'تكبير الخط',
      'خط كبير',
      'تباين عالي',
      'تباين عال',
      'ضعاف البصر',
      'senior mode',
      'senior reading',
      'easy reading',
      'high contrast',
      'large text',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'وفّرنا «وضع القراءة الميسّرة لكبار السن» بخط واضح أكبر وتباين لوني عالٍ وأزرار مريحة للمس. يمكنك تفعيله بضغطة واحدة من زر «أ+» في الشريط العلوي، أو اختياره من إعدادات القراءة في «مكتبتي»:'
          : 'Al-Zahid includes a Senior-Friendly Easy Reading Mode with enlarged clear typography, high contrast, and comfortable touch targets. Tap the “Aa+” button in the top bar for instant activation, or choose it anytime inside My Library:',
      findings: [
        {
          id: 'tool:senior-reading',
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar' ? 'وضع القراءة الميسّرة لكبار السن' : 'Senior-Friendly Easy Reading Mode',
          reference:
            replyLang === 'ar'
              ? 'زر «أ+» في الشريط العلوي · ومكتبتي'
              : 'Top Bar “Aa+” Toggle · My Library',
          snippet:
            replyLang === 'ar'
              ? 'اختر بين الحجم القياسي، أو الخط المكبّر، أو وضع كبار السن عالي التباين مع حفظ اختيارك تلقائياً.'
              : 'Switch between Standard, Large, and High-Contrast Senior Reading modes with automatic persistence.',
          route: { view: 'encyclopedia', slug: 'my-library' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5c-5. Quran Memorization & Word-Hide Revision Trainer (مدرّب حفظ ومراجعة القرآن الكريم)
  if (
    containsAnyPhrase(normRaw, [
      'مدرب الحفظ',
      'مدرّب الحفظ',
      'اخفاء الكلمات',
      'إخفاء الكلمات',
      'اختبار الحفظ',
      'مراجعة القران',
      'مراجعة القرآن',
      'حفظ القران',
      'حفظ القرآن',
      'تكرار الاية',
      'تكرار الآية',
      'تكرار الايات',
      'تكرار الآيات',
      'hifz trainer',
      'memorize quran',
      'quran memorization',
      'hide words',
      'quran revision',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'يمكنك حفظ ومراجعة أي سورة عبر «مدرّب الحفظ» داخل موسوعة القرآن الكريم: اختر مستوى إخفاء الكلمات (خفيف، متوسط، متقدم، أو أوائل الآيات فقط)، واضغط على أي فراغ لكشفه تدريجياً مع تكرار الاستماع للآية (×3 أو ×5 أو ×7) بصوت قارئك المفضّل:'
          : 'You can memorize and review any Surah with the interactive Quran Hifz Trainer inside the Quran Encyclopedia: choose a word-hide difficulty (Light, Medium, Advanced, or Opening Words Only), tap blanks to reveal words step-by-step, and loop verse audio (×3, ×5, or ×7):',
      findings: [
        {
          id: 'tool:quran-hifz',
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar' ? 'مدرّب حفظ ومراجعة القرآن الكريم' : 'Quran Memorization & Revision Trainer',
          reference:
            replyLang === 'ar'
              ? 'موسوعة القرآن · إخفاء الكلمات وتكرار الآيات'
              : 'Quran Encyclopedia · Word-Hide & Audio Repeat Loop',
          snippet:
            replyLang === 'ar'
              ? 'افتح «مدرّب الحفظ» مباشرة لبدء التسميع الذاتي وحفظ سجل الآيات المُتقَنة تلقائياً.'
              : 'Open the Hifz Trainer directly to practice self-recitation and save your mastered verses automatically.',
          route: { view: 'encyclopedia', slug: 'quran', branchId: 'hifz' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5c-6. Weekly Achievement Statistics & Studio Harvest Card (حصاد الأسبوع وإحصائيات الإنجاز)
  if (
    containsAnyPhrase(normRaw, [
      'حصاد الاسبوع',
      'حصاد الأسبوع',
      'احصائيات الاسبوع',
      'إحصائيات الأسبوع',
      'تقرير الاسبوع',
      'تقرير الأسبوع',
      'ملخص الاسبوع',
      'ملخص الأسبوع',
      'انجازاتي الاسبوعية',
      'إنجازاتي الأسبوعية',
      'بطاقة الحصاد',
      'weekly harvest',
      'weekly stats',
      'weekly report',
      'weekly summary',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'في صفحة «مكتبتي» تجد لوحة «حصاد الأسبوع» التفاعلية التي تجمع إنجازاتك خلال آخر 7 أيام (التسبيحات، الأذكار، المهام اليومية، آيات الحفظ، وأيام الصيام) في رسم بياني واضح مع زر مباشر لتحويلها إلى بطاقة جميلة في الاستوديو:'
          : 'Inside My Library you will find the interactive Weekly Harvest dashboard summarizing your past 7 days (Tasbih, Adhkar, Daily Tasks, Hifz verses, and Fasting days) in a clean bar chart with one-tap Studio card export:',
      findings: [
        {
          id: 'tool:weekly-harvest',
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar' ? 'إحصائيات «حصاد الأسبوع» وبطاقة الاستوديو' : 'Weekly Harvest Stats & Studio Card',
          reference:
            replyLang === 'ar'
              ? 'مكتبتي · ملخص آخر 7 أيام وتصدير بطاقة'
              : 'My Library · 7-Day Activity & Studio Export',
          snippet:
            replyLang === 'ar'
              ? 'استعرض نشاطك اليومي خلال الأسبوع واضغط «صمّم بطاقة الحصاد» لمشاركة إنجازك من الاستوديو.'
              : 'Inspect your 7-day worship breakdown and tap Design Harvest Card to share it via the Studio.',
          route: { view: 'encyclopedia', slug: 'my-library' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5c. Direct Knowledge Feed: Prophets' Stories (براعم الزاهد), Seerah Timeline, and Hijri Seasons
  const matchedStory = PROPHET_STORIES.find((s) => containsAnyPhrase(normRaw, s.keywords));
  if (matchedStory) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `إليك خلاصة قصة «${matchedStory.titleAr}» من قصص الأنبياء المصوّرة:`
          : `${nativeCopy.intro(matchedStory.titleEn)}`,
      findings: [
        {
          id: `tool:buds:${matchedStory.id}`,
          kind: 'entry',
          sectionLabel: replyLang === 'ar' ? 'براعم الزاهد · قصص الأنبياء' : 'Al-Zahid Buds · Prophets’ Stories',
          reference: replyLang === 'ar' ? matchedStory.titleAr : matchedStory.titleEn,
          snippet:
            replyLang === 'ar'
              ? `${matchedStory.paragraphsAr[0]} — العبرة: ${matchedStory.moralAr}`
              : `${matchedStory.paragraphsEn[0]} — Moral: ${matchedStory.moralEn}`,
          route: { view: 'encyclopedia', slug: 'buds' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  const matchedSeerah = SEERAH_MILESTONES.find((m) => containsAnyPhrase(normRaw, m.keywords));
  if (matchedSeerah) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `من الخط الزمني الموثّق للسيرة النبوية (${matchedSeerah.yearLabelAr}):`
          : `${nativeCopy.intro(matchedSeerah.titleEn)}`,
      findings: [
        {
          id: `tool:seerah:${matchedSeerah.id}`,
          kind: 'entry',
          sectionLabel: replyLang === 'ar' ? 'الخط الزمني للسيرة النبوية' : 'Prophetic Seerah Timeline',
          reference:
            replyLang === 'ar'
              ? `${matchedSeerah.titleAr} (${matchedSeerah.yearLabelAr})`
              : `${matchedSeerah.titleEn} (${matchedSeerah.yearLabelEn})`,
          snippet: replyLang === 'ar' ? matchedSeerah.summaryAr : matchedSeerah.summaryEn,
          route: { view: 'encyclopedia', slug: 'seerah' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  const matchedHijri = HIJRI_OCCASIONS.find((o) => containsAnyPhrase(normRaw, o.keywords));
  if (matchedHijri || containsAnyPhrase(normRaw, ['التقويم الهجري', 'الايام البيض', 'المناسبات الاسلاميه', 'hijri calendar', 'white days'])) {
    const occ = matchedHijri || HIJRI_OCCASIONS[2]; // default to Rajab/Seasons overview
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `من التقويم الهجري والمواسم الإيمانية الموثّقة:`
          : `${nativeCopy.intro(occ.titleEn)}`,
      findings: [
        {
          id: `tool:hijri:${occ.id}`,
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'التقويم الهجري والمناسبات' : 'Hijri Calendar & Seasons',
          reference: replyLang === 'ar' ? occ.titleAr : occ.titleEn,
          snippet:
            replyLang === 'ar'
              ? `${occ.virtueAr} أبرز الأعمال: ${occ.recommendedDeedsAr[0]}.`
              : `${occ.virtueEn} Recommended: ${occ.recommendedDeedsEn[0]}.`,
          route: { view: 'encyclopedia', slug: 'adhkar' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5d. Hadith of the Day, Gharib-al-Hadith Vocabulary, and Tazkiyah 7-Day Practical Tracks
  if (containsAnyPhrase(normRaw, ['حديث اليوم', 'hadith of the day', 'daily hadith'])) {
    const daily = getHadithOfTheDay();
    const vocabHint = daily.vocabulary[0]
      ? replyLang === 'ar'
        ? ` · غريب الحديث (${daily.vocabulary[0].wordAr}): ${daily.vocabulary[0].meaningAr}`
        : ` · Term (${daily.vocabulary[0].wordEn}): ${daily.vocabulary[0].meaningEn}`
      : '';
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `حديث اليوم الموثّق من موسوعة الحديث الشريف:`
          : `Verified Hadith of the Day:`,
      findings: [
        {
          id: `tool:hadith-daily:${daily.id}`,
          kind: 'hadith',
          sectionLabel: replyLang === 'ar' ? 'حديث اليوم · السنة النبوية' : 'Hadith of the Day',
          reference: replyLang === 'ar' ? `${daily.titleAr} — ${daily.sourceAr}` : `${daily.titleEn} — ${daily.sourceEn}`,
          snippet:
            replyLang === 'ar'
              ? `«${daily.textAr}»${vocabHint}`
              : `"${daily.textEn}"${vocabHint}`,
          route: { view: 'encyclopedia', slug: 'hadith' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  const asksWordMeaning = containsAnyPhrase(normRaw, ['معنى', 'يعني ايه', 'تفسير كلمة', 'غريب الحديث', 'meaning of']);
  const matchedGharib = asksWordMeaning
    ? HADITH_GHARIB_GLOSSARY.find((g) => {
        const cleanWord = normalizeArabicText(g.wordAr);
        return cleanWord.length >= 3 && normRaw.includes(cleanWord);
      })
    : undefined;
  if (matchedGharib) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `معنى «${matchedGharib.wordAr}» في غريب الحديث النبوي:`
          : `Meaning of "${matchedGharib.wordAr}" (${matchedGharib.wordEn}) in Prophetic Hadith:`,
      findings: [
        {
          id: `tool:hadith-gharib:${matchedGharib.wordEn}`,
          kind: 'hadith',
          sectionLabel: replyLang === 'ar' ? 'شرح غريب الحديث' : 'Gharib-al-Hadith Glossary',
          reference: replyLang === 'ar' ? matchedGharib.wordAr : `${matchedGharib.wordAr} (${matchedGharib.wordEn})`,
          snippet: replyLang === 'ar' ? matchedGharib.meaningAr : matchedGharib.meaningEn,
          route: { view: 'encyclopedia', slug: 'hadith' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  const wantsTazkiyahTrack = containsAnyPhrase(normRaw, [
    'مسار تزكيه',
    'مسار التزكيه',
    'مسار التزكية',
    'مسارات التزكيه',
    'مسارات التزكية',
    'خطة 7 ايام',
    'خطة ٧ ايام',
    'تدريب اخلاقي',
    'tazkiyah track',
    '7 day track',
  ]);
  const matchedTrack = TAZKIYAH_TRACKS.find(
    (tr) =>
      (wantsTazkiyahTrack || normRaw.includes('مسار') || normRaw.includes('التزكية') || normRaw.includes('التزكيه')) &&
      containsAnyPhrase(normRaw, tr.keywords)
  );
  if (matchedTrack || wantsTazkiyahTrack) {
    const tr = matchedTrack || TAZKIYAH_TRACKS[0];
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `إليك «${tr.titleAr}» من مسارات التزكية العملية (خطة ٧ أيام):`
          : `${nativeCopy.intro(tr.titleEn)}`,
      findings: [
        {
          id: `tool:tazkiyah:${tr.id}`,
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'مسارات التزكية والأخلاق (٧ أيام)' : 'Tazkiyah 7-Day Practical Tracks',
          reference: replyLang === 'ar' ? tr.titleAr : tr.titleEn,
          snippet:
            replyLang === 'ar'
              ? `${tr.subtitleAr} — تدريب اليوم الأول: ${tr.days[0].exerciseAr}`
              : `${tr.subtitleEn} — Day 1 Action: ${tr.days[0].exerciseEn}`,
          route: { view: 'encyclopedia', slug: 'tazkiyah' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  const matchedCuratedHadith = CURATED_AUTHENTIC_HADITHS.find(
    (h) =>
      (normRaw.includes('حديث') || normRaw.includes('hadith')) &&
      containsAnyPhrase(normRaw, h.keywords)
  );
  if (matchedCuratedHadith) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `إليك هذا الحديث الصحيح المخرّج من موسوعة الحديث الشريف:`
          : `${nativeCopy.intro(matchedCuratedHadith.titleEn)}`,
      findings: [
        {
          id: `tool:hadith:${matchedCuratedHadith.id}`,
          kind: 'hadith',
          sectionLabel: replyLang === 'ar' ? 'موسوعة الحديث الشريف' : 'Authentic Hadith Encyclopedia',
          reference:
            replyLang === 'ar'
              ? `${matchedCuratedHadith.titleAr} (${matchedCuratedHadith.sourceAr})`
              : `${matchedCuratedHadith.titleEn} (${matchedCuratedHadith.sourceEn})`,
          snippet:
            replyLang === 'ar'
              ? `«${matchedCuratedHadith.textAr}»`
              : `"${matchedCuratedHadith.textEn}"`,
          route: { view: 'encyclopedia', slug: 'hadith' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5d-2. 99 Names of Allah (أسماء الله الحسنى), Adhkar Offline Pack & Daily Worship Achievements
  const asksAsmaContext = containsAnyPhrase(normRaw, [
    'اسماء الله',
    'أسماء الله',
    'اسم الله',
    'معنى',
    'معني',
    'الدعاء باسم',
    'ادعو باسم',
    '99 names',
    'names of allah',
    'asma ul husna',
    'asmaul husna',
    'esmaul husna',
    'meaning of',
  ]);
  const asksAsmaGeneral = containsAnyPhrase(normRaw, [
    'اسماء الله الحسنى',
    'أسماء الله الحسنى',
    'اسماء الله الحسني',
    'اسم الله اليوم',
    'اسم الله للتدبر',
    '99 names',
    'names of allah',
    'asma ul husna',
    'asmaul husna',
    'esmaul husna',
  ]);
  const lowRawQuery = userMessage.trim().toLowerCase();
  const matchedAsma = asksAsmaContext
    ? ASMA_UL_HUSNA.find((item) => {
        const normFull = normalizeArabicText(item.arabic);
        const normBare = normFull.startsWith('ال') ? normFull.slice(2) : normFull;
        const normTokens = normRaw.split(/\s+/);
        const fullMatch = normFull.length >= 3 && normRaw.includes(normFull);
        const bareMatch =
          normBare.length >= 3 &&
          normTokens.some((tok) => tok === normBare || tok === `يا${normBare}`);
        const latinFull = item.transliteration.toLowerCase();
        const latinBare = latinFull.replace(/^(al-|ar-|as-|ash-|at-|az-|ad-|an-)/, '');
        const latinMatch =
          lowRawQuery.includes(latinFull) ||
          (latinBare.length >= 4 && new RegExp(`\\b${latinBare}\\b`, 'i').test(lowRawQuery));
        return fullMatch || bareMatch || latinMatch;
      })
    : undefined;

  if (matchedAsma || asksAsmaGeneral) {
    const chosen = matchedAsma || getAsmaOfTheDay();
    return {
      replyLang,
      replyLocale,
      text: matchedAsma
        ? replyLang === 'ar'
          ? `من موسوعة أسماء الله الحسنى — اسم الله «${chosen.arabic}» (#${chosen.number}):`
          : `${nativeCopy.intro(`${chosen.arabic} (${chosen.transliteration})`)}`
        : replyLang === 'ar'
          ? `من موسوعة أسماء الله الحسنى (٩٩ اسماً) — اسم الله للتدبّر اليوم:`
          : `From the 99 Names of Allah Encyclopedia — Name to Contemplate Today:`,
      findings: [
        {
          id: `tool:asma:${chosen.number}`,
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'موسوعة أسماء الله الحسنى · العقيدة' : '99 Names of Allah · Islamic Creed',
          reference:
            replyLang === 'ar'
              ? `${chosen.arabic} (${chosen.number}/٩٩) — ${chosen.quranRefAr}`
              : `${chosen.arabic} (${chosen.transliteration} · #${chosen.number}/99)`,
          snippet:
            replyLang === 'ar'
              ? `${chosen.meaningAr} · الدعاء: «${chosen.duaAr}»`
              : `${chosen.meaningEn} · Dua: "${chosen.duaEn}"`,
          route: { view: 'encyclopedia', slug: 'aqidah' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  if (
    containsAnyPhrase(normRaw, [
      'اوفلاين الاذكار',
      'أوفلاين الأذكار',
      'حفظ الاذكار بدون نت',
      'حفظ الأذكار بدون نت',
      'حفظ الاذكار اوفلاين',
      'باقة الاوفلاين',
      'adhkar offline',
      'save adhkar offline',
      'offline adhkar',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'يمكنك حفظ حصن المسلم والأدعية والـ ١٢ موسماً هجرياً وصوت الأذان المصري بضغطة واحدة للعمل بلا إنترنت:'
          : 'You can save all verified Adhkar, 12 Hijri seasons, and your Egyptian Adhan voice offline with one tap:',
      findings: [
        {
          id: 'tool:adhkar-offline',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'باقة الأوفلاين للأذكار والمواسم' : 'Adhkar & Seasons Offline Bundle',
          reference: replyLang === 'ar' ? 'حصن المسلم والتقويم الهجري والأذان' : 'Adhkar, Hijri Calendar & Adhan',
          snippet:
            replyLang === 'ar'
              ? 'افتح قسم الأذكار واضغط «حفظ الأذكار والمواسم أوفلاين» أعلى الصفحة لتُحفظ على جهازك وتعمل بدون إنترنت.'
              : 'Open the Adhkar section and tap "Save Adhkar & Seasons Offline" at the top for instant offline readiness.',
          route: { view: 'encyclopedia', slug: 'adhkar' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  if (
    containsAnyPhrase(normRaw, [
      'انجازاتي',
      'إنجازاتي',
      'وردي اليومي',
      'لوحة وردي',
      'تقدمي اليومي',
      'تقدمي',
      'my achievements',
      'daily worship',
      'my progress',
      'my wird',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'لوحة «إنجازاتي اليومية ووردي» تجمع لك ختمة القرآن، مسارات التزكية، الأذكار والسبحة، نجوم البراعم، وأسماء الله المحفوظة في مكان واحد:'
          : 'Your unified "My Daily Worship & Achievements" dashboard tracks your Quran Khatmah, Tazkiyah tracks, daily Adhkar/Tasbih, Buds stars, and saved Names of Allah:',
      findings: [
        {
          id: 'tool:daily-achievements',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'مكتبتي · إنجازاتي اليومية ووردي' : 'My Library · Daily Achievements',
          reference: replyLang === 'ar' ? 'لوحة المتابعة اليومية وتصميم بطاقة الإنجاز' : 'Unified Progress & Studio Progress Card',
          snippet:
            replyLang === 'ar'
              ? 'افتح «مكتبتي» لمتابعة تقدمك الفعلي وتصدير بطاقة «إنجازي اليوم» عبر استوديو الزاهد، وضبط لغتك من اللغات الـ ٨ المعتمدة.'
              : 'Open "My Library" to resume your worship tracks, export your daily progress card, or switch between all 8 supported languages.',
          route: { view: 'encyclopedia', slug: 'my-library' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5e. Vague / Ambiguous query -> ask clarifying options when no specific shortcut matched
  const isVague =
    focusedQuery.length < 2 ||
    (normRaw.split(' ').length <= 4 && containsAnyPhrase(normRaw, VAGUE_REQUEST_PATTERNS));

  if (isVague) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'ما الذي تبحث عنه بالتحديد؟'
          : 'What specifically are you looking for?',
      clarification: {
        prompt: replyLang === 'ar' ? 'اختر ما تقصده:' : 'Choose what you mean:',
        options:
          replyLang === 'ar'
            ? [
                { label: 'آيات من القرآن الكريم', query: 'آيات عن الرحمة في القرآن فقط' },
                { label: 'حديث اليوم والمواضيع', query: 'حديث اليوم' },
                { label: 'مسارات التزكية (٧ أيام)', query: 'مسارات التزكية' },
                { label: 'أذكار الصباح والمساء', query: 'أذكار الصباح والمساء' },
              ]
            : [
                { label: 'Quran Verses', query: 'mercy in quran only' },
                { label: 'Hadith of the Day', query: 'hadith of the day' },
                { label: '7-Day Tazkiyah Tracks', query: 'tazkiyah track' },
                { label: 'Daily Adhkar', query: 'morning adhkar' },
              ],
      },
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 6. Score local verified entries
  const fatwaDisclaimer = containsAnyPhrase(normRaw, FATWA_KEYWORDS);
  const { matchedFormalTerms } = expandEgyptianColloquial(userMessage, glossary);
  const { matchedFormalTerms: focusedFormalTerms } = expandEgyptianColloquial(focusedQuery, glossary);
  const allFormalTerms = Array.from(new Set([...matchedFormalTerms, ...focusedFormalTerms]));

  const queriesToScore: Array<{ q: string; weight: number }> = [];
  const seenQ = new Set<string>();
  const pushQ = (q: string, weight: number) => {
    const clean = q.trim();
    const key = normalizeArabicText(clean);
    if (!key || seenQ.has(key)) return;
    seenQ.add(key);
    queriesToScore.push({ q: clean, weight });
  };

  pushQ(focusedQuery, 1.35);
  pushQ(userMessage, 1.15);
  if (allFormalTerms.length > 0) {
    pushQ(`${focusedQuery} ${allFormalTerms.join(' ')}`, 1.0);
  }
  for (const tok of focusedQuery.split(' ').slice(0, 4)) {
    if (tok.length >= 3) pushQ(tok, 0.9);
  }
  for (const ft of allFormalTerms.slice(0, 5)) pushQ(ft, 0.75);

  const scoredEntries: Array<{ entry: ContentEntryRecord; score: number; matchedQuery: string }> = [];
  for (const entry of searchableEntries) {
    const enc = ENCYCLOPEDIA_MAP[entry.encyclopediaId];
    let bestScore = 0;
    let bestQuery = focusedQuery;
    for (const { q, weight } of queriesToScore) {
      const res = scoreDocumentAgainstQuery(q, {
        title: `${entry.titleAr} ${entry.titleEn || ''}`,
        subtitle: `${entry.summaryAr || ''} ${entry.summaryEn || ''} ${enc?.title.ar || ''}`,
        body: `${entry.bodyAr} ${entry.bodyEn || ''}`,
        tags: entry.tags,
        source: `${entry.sourceName} ${entry.hadithBook || ''}`,
      });
      if (res && res.score * weight > bestScore) {
        bestScore = res.score * weight;
        bestQuery = q;
      }
    }
    if (bestScore > 0 && activeEncyclopediaId && entry.encyclopediaId === activeEncyclopediaId) {
      bestScore += 6;
    }
    if (bestScore >= 22) {
      scoredEntries.push({ entry, score: bestScore, matchedQuery: bestQuery });
    }
  }

  scoredEntries.sort((a, b) => b.score - a.score);
  const topEntries = scoredEntries.slice(0, 2);

  const findings: ChatbotFindingItem[] = topEntries.map(({ entry, matchedQuery }) => {
    const enc = ENCYCLOPEDIA_MAP[entry.encyclopediaId];
    const title = replyLang === 'ar' ? entry.titleAr : entry.titleEn || entry.titleAr;
    const summary =
      replyLang === 'ar'
        ? entry.summaryAr || buildExcerptSnippet(entry.bodyAr, matchedQuery, 180)
        : entry.summaryEn || entry.summaryAr || buildExcerptSnippet(entry.bodyAr, matchedQuery, 180);

    return {
      id: `entry:${entry.id}`,
      kind: 'entry',
      sectionLabel: enc ? enc.shortTitle[replyLang] : replyLang === 'ar' ? 'ملخص' : 'Summary',
      reference: title,
      snippet: trimSnippet(summary, 185),
      route: { view: 'entry', id: entry.id },
    };
  });

  if (findings.length === 0) {
    const vocabulary = [
      ...searchableEntries.map((e) => (replyLang === 'ar' ? e.titleAr : e.titleEn || e.titleAr)),
      ...ENCYCLOPEDIAS.map((e) => e.shortTitle[replyLang]),
    ];
    const didYouMean = findDidYouMeanSuggestion(focusedQuery, vocabulary);

    return {
      replyLang,
      text:
        replyLang === 'ar'
          ? `لم أجد نتيجة مطابقة لـ «${focusedQuery}» حالياً.`
          : `No direct match found for "${focusedQuery}" right now.`,
      findings: [],
      sources: [],
      isUnanswered: true,
      expandedTerms: allFormalTerms,
      fatwaDisclaimer,
      distressSupportNote: false,
      didYouMean,
    };
  }

  return {
    replyLang,
    text:
      replyLang === 'ar'
        ? `خلاصة ما ورد عن «${focusedQuery}»:`
        : `Key verified results for "${focusedQuery}":`,
    findings,
    sources: [],
    isUnanswered: false,
    expandedTerms: allFormalTerms,
    fatwaDisclaimer,
    distressSupportNote: false,
  };
}

/**
 * Search concise Hadith matches from cached Nawawi + Qudsi (lightweight & fast)
 */
async function searchQuickHadiths(
  query: string,
  replyLang: Language,
  limit = 2
): Promise<ChatbotFindingItem[]> {
  const normQ = normalizeArabicText(query);
  if (!normQ || normQ.length < 2) return [];
  const tokens = normQ.split(' ').filter((t) => t.length >= 2);
  if (tokens.length === 0) return [];

  const prefix: 'ara' | 'eng' = replyLang === 'ar' ? 'ara' : 'eng';
  const targetCols = HADITH_COLLECTIONS.filter((c) => c.id === 'nawawi' || c.id === 'qudsi');
  const matches: Array<{ score: number; item: ChatbotFindingItem }> = [];

  await Promise.all(
    targetCols.map(async (col) => {
      try {
        const { items } = await fetchHadithSectionCached(prefix, col, 0);
        for (const h of items) {
          const normText = normalizeArabicText(h.text);
          let hits = 0;
          for (const tok of tokens) {
            if (normText.includes(tok)) hits += 1;
          }
          if (hits > 0) {
            matches.push({
              score: hits * 10 + (normText.includes(normQ) ? 20 : 0),
              item: {
                id: `hadith:${col.id}:${h.hadithnumber}`,
                kind: 'hadith',
                sectionLabel: replyLang === 'ar' ? 'في السنة النبوية' : 'In the Sunnah',
                reference:
                  replyLang === 'ar'
                    ? `${col.titleAr} — حديث ${h.hadithnumber}`
                    : `${col.titleEn} — Hadith #${h.hadithnumber}`,
                snippet: trimSnippet(h.text, 195),
                route: { view: 'encyclopedia', slug: 'hadith' },
              },
            });
          }
        }
      } catch {
        // graceful offline ignore
      }
    })
  );

  matches.sort((a, b) => b.score - a.score);
  return matches.slice(0, limit).map((m) => m.item);
}

/**
 * Primary Deep Search Engine:
 * Searches Quran + Sunnah + Verified Entries together, returns concise direct findings
 * with inline «عرض المصدر» links, and asks clarifying follow-ups when a topic is broad.
 */
export async function answerWithAlZahidEngineDeep(params: {
  userMessage: string;
  uiLang: Language;
  uiLocale?: AppLocale;
  publishedEntries: ContentEntryRecord[];
  glossary: EgyptianGlossaryEntry[];
  activeEncyclopediaId?: string;
  userContext?: ChatbotUserContext;
}): Promise<ChatbotEngineReply> {
  const localReply = answerWithAlZahidEngine(params);
  const normRaw = normalizeArabicText(params.userMessage);

  // Return immediately for distress, identity, greeting, thanks, vague prompts, or direct tool/knowledge shortcuts
  if (
    localReply.distressSupportNote ||
    containsAnyPhrase(normRaw, WHO_AM_I_PATTERNS) ||
    localReply.clarification ||
    localReply.findings?.some((f) => f.id.startsWith('tool:'))
  ) {
    return localReply;
  }

  const focused = extractFocusedSearchQuery(params.userMessage);
  if (focused.length < 2) {
    return localReply;
  }

  const scope = detectRequestedScope(params.userMessage);
  const replyLocale: AppLocale =
    localReply.replyLocale ||
    detectQueryLocale(params.userMessage, params.uiLocale || (params.uiLang === 'ar' ? 'ar' : 'en'));
  const replyLang: Language = replyLocale === 'ar' ? 'ar' : 'en';
  const nativeCopy = NATIVE_CHAT_COPY[replyLocale];
  const localeStrings = MULTI_LOCALE_STRINGS[replyLocale];
  const localeDef = LOCALE_MAP[replyLocale];

  // Translate common non-Arabic topic keywords (FR/NL/DE/TR/ID/IT) to searchable English/Arabic Quran terms
  let quranSearchTerm = focused;
  if (replyLocale !== 'ar') {
    const mappedTopic = MULTILINGUAL_TOPIC_TO_ENGLISH.find((m) => m.pattern.test(params.userMessage));
    if (mappedTopic) {
      quranSearchTerm = mappedTopic.englishTerm;
    }
  }

  const quranLimit = scope === 'quran_only' ? 4 : scope === 'hadith_only' ? 0 : 2;
  const hadithLimit = scope === 'hadith_only' ? 4 : scope === 'quran_only' ? 0 : 2;

  const [quranHits, hadithFindings] = await Promise.all([
    quranLimit > 0
      ? searchAllQuranAyahs(quranSearchTerm, replyLang, quranLimit).catch(() => [])
      : Promise.resolve([]),
    hadithLimit > 0
      ? searchQuickHadiths(quranSearchTerm, replyLang, hadithLimit).catch(() => [])
      : Promise.resolve([]),
  ]);

  // For EVERY non-Arabic language, enrich each Quran hit with BOTH the Arabic Quranic text AND its certified localized translation!
  const quranFindings: ChatbotFindingItem[] = await Promise.all(
    quranHits.map(async (h) => {
      if (replyLocale === 'ar') {
        return {
          id: `quran:${h.surahNumber}:${h.ayahNumber}`,
          kind: 'quran' as const,
          sectionLabel: localeStrings.rafiqiQuranLabel,
          reference: `سورة ${h.surahNameAr} — آية ${h.ayahNumber}`,
          snippet: `﴿ ${trimSnippet(h.text, 220)} ﴾`,
          route: { view: 'encyclopedia' as const, slug: 'quran' },
          surahNumber: h.surahNumber,
          ayahNumber: h.ayahNumber,
        };
      }

      const bilingual = await fetchBilingualAyahForLocale(h.globalNumber, replyLocale);
      return {
        id: `quran:${h.surahNumber}:${h.ayahNumber}`,
        kind: 'quran' as const,
        sectionLabel: localeStrings.rafiqiQuranLabel,
        reference: `Surah ${h.surahNameEn} (${h.surahNameAr}) — Ayah ${h.ayahNumber}`,
        snippet: bilingual ? `﴿ ${trimSnippet(bilingual.arabic, 230)} ﴾` : `"${trimSnippet(h.text, 220)}"`,
        translatedSnippet: bilingual ? trimSnippet(bilingual.translation, 260) : trimSnippet(h.text, 240),
        translatorLabel: `${localeDef.flag} ${localeDef.quranTranslatorNative} · ${localeDef.authorityNative}`,
        route: { view: 'encyclopedia' as const, slug: 'quran' },
        surahNumber: h.surahNumber,
        ayahNumber: h.ayahNumber,
      };
    })
  );

  const localEntryFindings =
    scope === 'quran_only' || scope === 'hadith_only'
      ? []
      : (localReply.findings || []).slice(0, 1);

  const combinedFindings: ChatbotFindingItem[] = [
    ...quranFindings,
    ...hadithFindings,
    ...localEntryFindings,
  ];

  // If nothing matched in Quran/Hadith/Entries
  if (combinedFindings.length === 0) {
    return {
      ...localReply,
      replyLocale,
      text: nativeCopy.noMatch(focused),
      clarification: {
        prompt: nativeCopy.narrowPrompt,
        options:
          replyLang === 'ar'
            ? [
                { label: `البحث في القرآن عن: ${focused}`, query: `${focused} في القرآن فقط` },
                { label: `البحث في السنة عن: ${focused}`, query: `${focused} في السنة فقط` },
              ]
            : [
                { label: `${nativeCopy.optQuran}: ${focused}`, query: `${focused} quran only` },
                { label: `${nativeCopy.optSunnah}: ${focused}`, query: `${focused} hadith only` },
              ],
      },
      isUnanswered: true,
    };
  }

  // Concise direct 1-line intro in the user's native language
  let intro = nativeCopy.intro(focused);
  if (replyLang === 'ar') {
    if (scope === 'quran_only') {
      intro = `من آيات القرآن الكريم عن «${focused}»:`;
    } else if (scope === 'hadith_only') {
      intro = `مما ورد في السنة النبوية عن «${focused}»:`;
    }
    if (localReply.fatwaDisclaimer) {
      intro += '\n(للتوضيح العام فقط — وللفتوى في الحالات الخاصة يُرجع لدار الإفتاء أو الأزهر)';
    }
  }

  // Offer concise clarifying follow-up when user asked a broad topic without specifying Quran vs Sunnah
  let clarification: ChatbotClarification | undefined;
  if (scope === 'all') {
    clarification = {
      prompt: nativeCopy.narrowPrompt,
      options:
        replyLang === 'ar'
          ? [
              { label: nativeCopy.optQuran, query: `${focused} في القرآن فقط` },
              { label: nativeCopy.optSunnah, query: `${focused} في السنة فقط` },
              { label: nativeCopy.optBoth, query: `${focused} في القرآن والسنة` },
            ]
          : [
              { label: nativeCopy.optQuran, query: `${focused} quran only` },
              { label: nativeCopy.optSunnah, query: `${focused} hadith only` },
              { label: nativeCopy.optBoth, query: `${focused} in quran and sunnah` },
            ],
    };
  }

  return {
    ...localReply,
    replyLocale,
    text: intro,
    findings: combinedFindings,
    clarification,
    sources: [],
    isUnanswered: false,
  };
}
