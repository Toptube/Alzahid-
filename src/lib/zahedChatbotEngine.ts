import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { SCHOLARS_ENCYCLOPEDIAS } from '../data/scholarsRegistry';
import { CATALOG_STATS } from '../data/catalogStats';
import { FOUNDATIONAL_CONTENT_RECORDS } from '../data/foundationalEntries';

const CORE_ENC_COUNT = ENCYCLOPEDIAS.length;
const SCHOLARS_ENC_COUNT = SCHOLARS_ENCYCLOPEDIAS.length;
const TOTAL_ENC_COUNT = CATALOG_STATS.totalEncyclopedias;
const toArNum = (n: number) => n.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
import { PROPHET_STORIES } from '../data/budsProphetStories';
import { SEERAH_MILESTONES } from '../data/seerahTimelineData';
import {
  CURATED_AUTHENTIC_HADITHS,
  getHadithOfTheDay,
  HADITH_GHARIB_GLOSSARY,
} from '../data/hadithCuratedData';
import { TAZKIYAH_TRACKS } from '../data/tazkiyahTracksData';
import {
  HEART_HEALING_CARDS,
  SEVEN_SOUL_LEVELS,
  TAZKIYAH_DOSSIERS,
} from '../data/tazkiyahEncyclopediaData';
import { ASMA_UL_HUSNA, getAsmaOfTheDay } from '../data/asmaUlHusnaData';
import { getAsmaDeepProfile } from '../data/asmaUlHusnaDeepData';
import { YAQEEN_CHAPTERS } from '../data/yaqeenEncyclopediaData';
import { ALL_YAQEEN_ARTICLES } from '../data/yaqeenDeepExpansion';
import { searchRafiqiEncyclopediaBrain } from './rafiqiEncyclopediaBrain';
import { HAJJ_STEPS, MIQAT_LOCATIONS, UMRAH_STEPS } from '../data/hajjUmrahData';
import { LOCALE_MAP, type AppLocale } from '../i18n/languages';
import { MULTI_LOCALE_STRINGS } from '../i18n/localeStrings';
import { NEW_FEATURES_LOCALES } from '../i18n/newFeaturesLocales';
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
import {
  detectSchoolStageFromAge,
  getTodaySchoolRadioDayNumber,
  type SchoolStage,
} from '../data/schoolRadioBank';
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

const YOUTH_STRENGTHEN_ALLAH_PHRASES = [
  'اقوي علاقتي مع ربنا',
  'اقوى علاقتى مع ربنا',
  'اقوي علاقتي بالله',
  'تقوية العلاقة بالله',
  'تقويه العلاقه بالله',
  'تقوية علاقتي بربنا',
  'علاقتي مع ربنا',
  'علاقتي بربنا',
  'اقرب من ربنا',
  'اقرب لربنا',
  'اتقرب من ربنا',
  'اتقرب لربنا',
  'اتقرب الى الله',
  'التقرب الى الله',
  'كيف اتقرب الى الله',
  'ازاي اقرب من ربنا',
  'ازاي اقوي علاقتي بربنا',
  'ازاي اقوي علاقتي مع ربنا',
  'عايز ابدا التزم',
  'عاوز ابدا التزم',
  'عايز التزم',
  'عاوز التزم',
  'ابدا منين مع ربنا',
  'ابدا ازاي مع ربنا',
  'كيف ابدأ الالتزام',
  'كيف ابدا مع الله',
  'عايز ارجع لربنا',
  'ازاي ارجع لربنا',
  'نفسي اقرب من ربنا',
  'strengthen my relationship with allah',
  'closer to allah',
  'closer to god',
  'get closer to allah',
  'start practicing islam',
  'how to strengthen iman',
  'how to increase iman',
];

const YOUTH_DAILY_ROUTINE_PHRASES = [
  'انظم يومي',
  'تنظيم يومي',
  'ترتيب يومي',
  'جدول يومي',
  'جدول يوم المسلم',
  'انظم وقتي',
  'تنظيم الوقت',
  'اوازن بين المذاكرة والعبادة',
  'اوازن بين المذاكره والعباده',
  'اوازن بين الدراسة والعبادة',
  'ازاي انظم يومي',
  'كيف انظم يومي',
  'روتين المسلم',
  'روتيني اليومي',
  'يومي مع ربنا',
  'organize my day',
  'muslim daily routine',
  'balance study and worship',
  'daily schedule islam',
];

const YOUTH_PSYCHOLOGICAL_DISTRESS_PHRASES = [
  'تعبان نفسيا',
  'تعبانه نفسيا',
  'مخنوق',
  'مخنوقه',
  'حاسس بضيق',
  'حاسه بضيق',
  'صدري ضايق',
  'ضيق في الصدر',
  'مكتئب',
  'مكتئبه',
  'عندي اكتئاب',
  'قلقان جدا',
  'قلقان',
  'قلقانه',
  'حزين جدا',
  'حاسس بحزن',
  'مهموم',
  'مهمومه',
  'زهقان من الدنيا',
  'نفسي تعبانه',
  'متضايق جدا',
  'متضايق',
  'حاسس بوحدة',
  'حاسس بالوحده',
  'مضغوط نفسيا',
  'عندي هم',
  'feeling down',
  'feeling anxious',
  'i am anxious',
  'i feel depressed',
  'i am depressed',
  'heart hurts',
  'overwhelmed',
  'stressed out',
  'feeling lonely',
];

const YOUTH_EXAM_STRESS_PHRASES = [
  'عندي امتحان',
  'امتحان بكره',
  'امتحان بكرة',
  'امتحانات',
  'دعاء الامتحان',
  'ادعية الامتحان',
  'ادعيه الامتحان',
  'دعاء المذاكرة',
  'دعاء المذاكره',
  'ادعية المذاكرة',
  'خايف من الامتحان',
  'خايفه من الامتحان',
  'بنسي المذاكرة',
  'بنسى المذاكرة',
  'بنسى في الامتحان',
  'تسهيل الامتحان',
  'قبل الامتحان',
  'exam tomorrow',
  'have an exam',
  'exam dua',
  'study dua',
  'afraid of exam',
  'exam stress',
];

const YOUTH_SIN_REPENTANCE_PHRASES = [
  'عايز ابطل ذنب',
  'عاوز ابطل ذنب',
  'ابطل ذنب',
  'ابطل معصية',
  'ابطل معصيه',
  'وقعت في ذنب',
  'وقعت في معصية',
  'وقعت في معصيه',
  'عملت ذنب',
  'ربنا هيسامحني',
  'هل الله يغفر لي',
  'هل ربنا هيسامحني',
  'مش قادر ابطل ذنب',
  'بعيد عن ربنا',
  'حاسس اني بعيد عن ربنا',
  'برجع للذنب تاني',
  'انتكست',
  'توبة نصوح',
  'توبه نصوح',
  'ازاي اتوب',
  'كيف اتوب',
  'stop sinning',
  'repeated sin',
  'will allah forgive me',
  'how to repent',
  'far from allah',
];

export function isYouthGuidanceQuestion(rawMessage: string): boolean {
  const norm = normalizeArabicText(rawMessage).toLowerCase();
  const matchAny = (list: string[]) => list.some((p) => norm.includes(normalizeArabicText(p).toLowerCase()));
  if (
    matchAny(YOUTH_STRENGTHEN_ALLAH_PHRASES) ||
    matchAny(YOUTH_DAILY_ROUTINE_PHRASES) ||
    matchAny(YOUTH_PSYCHOLOGICAL_DISTRESS_PHRASES) ||
    matchAny(YOUTH_EXAM_STRESS_PHRASES) ||
    matchAny(YOUTH_SIN_REPENTANCE_PHRASES)
  ) {
    return true;
  }
  // Natural Arabic combinations (e.g., "اقوي علاقتي ... ربنا" or "ابدا ... ربنا ... اعمل ايه")
  const hasAllah = norm.includes('ربنا') || norm.includes('الله');
  if (
    hasAllah &&
    (norm.includes('علاقتي') ||
      norm.includes('اقرب') ||
      norm.includes('اتقرب') ||
      norm.includes('التزم') ||
      norm.includes('هيسامحني') ||
      norm.includes('يغفر لي'))
  ) {
    return true;
  }
  return false;
}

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
  route?: AppRoute;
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
  schoolRadioRequest?: { stage: SchoolStage; dayNumber: number; stageAutoDetected: boolean };
  openFounderModal?: boolean;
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
  { pattern: /\b(parents|padres|madre|padre|mère|père|eltern|ouders|anne|baba|orang tua|genitori)\b/i, englishTerm: 'parents', arabicTerm: 'الوالدين' },
  { pattern: /\b(gratitude|thankful|gratitud|agradecido|reconnaissance|dankbarkeit|dankbaarheid|şükür|syukur|gratitudine)\b/i, englishTerm: 'grateful', arabicTerm: 'الشكر' },
  { pattern: /\b(paradise|paraíso|paraiso|paradis|paradies|paradijs|cennet|surga|paradiso|jannah)\b/i, englishTerm: 'Paradise', arabicTerm: 'الجنة' },
  { pattern: /\b(peace|paz|paix|frieden|vrede|barış|damai|pace)\b/i, englishTerm: 'peace', arabicTerm: 'السلام' },
  { pattern: /\b(justice|justicia|gerechtigkeit|rechtvaardigheid|adalet|keadilan|giustizia)\b/i, englishTerm: 'justice', arabicTerm: 'العدل' },
  { pattern: /\b(truth|verdad|vérité|wahrheit|waarheid|doğruluk|kebenaran|verità)\b/i, englishTerm: 'truth', arabicTerm: 'الصدق' },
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
  es: {
    greeting: (name) =>
      `¡La paz sea contigo${name ? `, ${name}` : ''}! Soy tu compañero Rafiqi — ¿en qué puedo ayudarte hoy?`,
    thanks: '¡Con mucho gusto! Siempre estoy aquí como tu compañero para cualquier consulta.',
    vague: '¿Qué estás buscando exactamente?',
    intro: (topic) => `Resultados verificados sobre «${topic}»:`,
    noMatch: (topic) => `No encontré una coincidencia directa para «${topic}». ¿Podrías precisar tu pregunta?`,
    narrowPrompt: '¿Deseas acotar la búsqueda?',
    optQuran: 'Solo en el Corán',
    optSunnah: 'Solo en la Sunnah',
    optBoth: 'Corán y Sunnah juntos',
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

function foldTypoOrthography(text: string): string {
  return text
    .toLowerCase()
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىئ]/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ظ/g, 'ض')
    .replace(/ذ/g, 'ز')
    .replace(/ؤ/g, 'و')
    .replace(/[^\u0621-\u064Aa-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function boundedEditDistance(a: string, b: string, maxDist: number): number {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  let prev = new Array<number>(lb + 1);
  let curr = new Array<number>(lb + 1);
  for (let j = 0; j <= lb; j += 1) prev[j] = j;
  for (let i = 1; i <= la; i += 1) {
    curr[0] = i;
    let rowMin = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= lb; j += 1) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[lb];
}

function stripArabicPrefix(tok: string): string {
  if (tok.length >= 6 && tok.startsWith('وال')) return tok.slice(3);
  if (tok.length >= 6 && tok.startsWith('ال')) return tok.slice(2);
  if (tok.length >= 5 && tok.startsWith('و')) return tok.slice(1);
  return tok;
}

function fuzzyTokenMatch(queryTokens: string[], phraseToken: string): boolean {
  const pStem = stripArabicPrefix(phraseToken);
  if (pStem.length < 4) {
    return queryTokens.some((t) => t === phraseToken || stripArabicPrefix(t) === pStem);
  }
  const maxDist = pStem.length >= 6 ? 2 : 1;
  return queryTokens.some((t) => {
    const qStem = stripArabicPrefix(t);
    if (qStem === pStem || t === phraseToken) return true;
    if (qStem.length < 4) return false;
    return boundedEditDistance(qStem, pStem, maxDist) <= maxDist;
  });
}

function containsAnyPhrase(normText: string, phrases: string[]): boolean {
  const foldedText = foldTypoOrthography(normText);
  const queryTokens = foldedText.split(' ').filter(Boolean);

  return phrases.some((p) => {
    const np = normalizeArabicText(p);
    if (np.length < 2) return false;
    // 1. Exact fast path
    if (normText.includes(np)) return true;
    // 2. Arabic orthographic folding (catches ض/ظ, ذ/ز, ة/ه, ى/ي, أ/ا)
    const fp = foldTypoOrthography(np);
    if (fp.length >= 2 && foldedText.includes(fp)) return true;
    // 3. Typo-tolerant token match for words/phrases >= 4 chars (up to 4 tokens)
    const pTokens = fp.split(' ').filter(Boolean);
    if (pTokens.length >= 1 && pTokens.length <= 4 && fp.length >= 4) {
      // Single-word phrases require >= 5 chars for Levenshtein to prevent false hits on short words
      if (pTokens.length === 1 && pTokens[0].length < 5) return false;
      return pTokens.every((pt) => fuzzyTokenMatch(queryTokens, pt));
    }
    return false;
  });
}

const NON_GREETING_INTENT_TOKENS = [
  'اختبار',
  'امتحان',
  'مسابقة',
  'سؤال',
  'فتوى',
  'حكم',
  'قصة',
  'تفسير',
  'حديث',
  'احاديث',
  'دعاء',
  'سورة',
  'اداب',
  'اخلاق',
  'وضوء',
  'صلاة',
  'زكاة',
  'اركان',
  'اذاعة',
  'كرتون',
];

function isShortConversationalOnly(normText: string, phrases: string[]): boolean {
  const words = normText.split(' ').filter(Boolean);
  if (words.length > 5) return false;
  if (NON_GREETING_INTENT_TOKENS.some((kw) => normText.includes(kw))) return false;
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

  // 4b. 90-Day Age-Aware School Radio Generator («الإذاعة المدرسية»)
  const schoolRadioPatterns = [
    'اذاعة مدرسية',
    'اذاعه مدرسيه',
    'إذاعة مدرسية',
    'إذاعه مدرسيه',
    'اذاعة الصباح',
    'اذاعه الصباح',
    'إذاعة الصباح',
    'طابور الصباح',
    'اذاعة المدرسة',
    'اذاعه المدرسه',
    'إذاعة المدرسة',
    'عايز اذاعة',
    'عايز اذاعه',
    'محتاج اذاعة',
    'محتاج اذاعه',
    'مقترح اذاعة',
    'مقترح اذاعه',
    'برنامج اذاعي',
    'برنامج إذاعي',
    'فقرات اذاعة',
    'فقرات إذاعة',
    'تقترح علي ايه النهارده اذاعة',
    'تقترح عليا ايه اذاعة',
    'اذاعة النهاردة',
    'اذاعة النهارده',
    'اذاعه النهارده',
    'school radio',
    'morning broadcast',
    'school assembly',
  ];

  const hasSchoolRadioIntent =
    containsAnyPhrase(normRaw, schoolRadioPatterns) ||
    ((normRaw.includes('اذاعه') || normRaw.includes('اذاعة')) &&
      (normRaw.includes('مدرس') ||
        normRaw.includes('صباح') ||
        normRaw.includes('طابور') ||
        normRaw.includes('ابتدائي') ||
        normRaw.includes('اعدادي') ||
        normRaw.includes('ثانوي') ||
        normRaw.includes('فصل') ||
        normRaw.includes('طالب')));

  if (hasSchoolRadioIntent) {
    let stage: SchoolStage = 'primary';
    let stageAutoDetected = false;
    if (normRaw.includes('ثانوي') || normRaw.includes('secondary') || normRaw.includes('high school')) {
      stage = 'secondary';
    } else if (normRaw.includes('اعدادي') || normRaw.includes('إعدادي') || normRaw.includes('preparatory') || normRaw.includes('middle')) {
      stage = 'preparatory';
    } else if (normRaw.includes('ابتدائي') || normRaw.includes('primary') || normRaw.includes('elementary')) {
      stage = 'primary';
    } else {
      const fromAge = detectSchoolStageFromAge(userContext?.age);
      if (fromAge) {
        stage = fromAge;
        stageAutoDetected = true;
      }
    }

    // Check if user requested a specific day number (1..180)
    const dayNumMatch = userMessage.match(/\b(180|1[0-7][0-9]|[1-9][0-9]|[1-9])\b/);
    const dayNumber = dayNumMatch ? Number(dayNumMatch[1]) : getTodaySchoolRadioDayNumber();
    const stageArabic =
      stage === 'primary'
        ? 'المرحلة الابتدائية'
        : stage === 'preparatory'
          ? 'المرحلة الإعدادية'
          : 'المرحلة الثانوية';

    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `أبشر! جهّزتُ لك حلقة الإذاعة المدرسية الكاملة (${stageArabic}) من بنك ١٨٠ إذاعة متجددة لكل مرحلة (٥٤٠ إذاعة ثرية بالآيات والأحاديث والآداب النبوية وقصص القرآن) للمعاينة المباشرة، ويمكنك تبديل المرحلة أو طلب حلقة أخرى أو نسخها أو تحميلها كملف PDF أو صورة JPG جاهزة للطباعة:`
          : `Here is your complete fresh School Radio episode (from 180 unique broadcasts per stage — 540 total!) ready to preview, switch stage, copy, or download as printable PDF/JPG:`,
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
      schoolRadioRequest: { stage, dayNumber, stageAutoDetected },
    };
  }

  // 4c. HIGH-PRIORITY Youth & Everyday Spiritual Life Guidance Counselor
  // Handles natural Egyptian Arabic, MSA, and multilingual everyday life/faith questions
  // directly with warm, clear numbered action plans + verified Al-Zahid section links.
  const normLower = normRaw.toLowerCase();
  const hasGuidanceMatch = (list: string[]) =>
    list.some((p) => normLower.includes(normalizeArabicText(p).toLowerCase()));
  const mentionsAllah = normLower.includes('ربنا') || normLower.includes('الله');

  // 4c-1. Strengthening relationship with Allah / starting to commit
  if (
    hasGuidanceMatch(YOUTH_STRENGTHEN_ALLAH_PHRASES) ||
    (mentionsAllah &&
      (normLower.includes('علاقتي') ||
        normLower.includes('اقرب') ||
        normLower.includes('اتقرب') ||
        normLower.includes('التزم') ||
        (normLower.includes('ابدا') && (normLower.includes('اعمل ايه') || normLower.includes('منين')))))
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `ما أجمل هذه النية الطيبة! مجرد تفكيرك في تقوية علاقتك بالله هو أول خطوة توفيق منه سبحانه. ابدأ بهدوء وثبات بهذه الخطوات الخمس العملية (ولا تكلّف نفسك فوق طاقتك حتى تستمر):\n\n١. الصلاة الخمس في وقتها: اجعلها موعدك المقدّس مع الله يومياً؛ ولو بهدوء وبساطة دون إطالة شاقة في البداية.\n٢. وِرد قرآني صغير وثابت (٥ دقائق يومياً): اقرأ ولو صفحة واحدة بتدبّر كل يوم؛ فقد قال النبي ﷺ: «أحبّ الأعمال إلى الله أدومها وإن قلّ».\n٣. أذكار الصباح والمساء (٣ دقائق): حصنك اليومي وسكينتك النفسية في بداية اليوم ونهايته.\n٤. مناجاة صادقة في السجود: كلّم ربنا بكلامك العادي واطلب منه الهداية والثبات والعون على طاعته.\n٥. ٣ دقائق محاسبة قبل النوم وصحبة طيبة: اشكر الله على نعم اليوم، واستغفره من أي تقصير، واقترب من أصدقاء يعينونك على الخير.\n\nافتح الدليل الكامل وأدوات البداية المباشرة أدناه:`
          : `What a beautiful intention! Simply wanting to grow closer to Allah is already a sign of His guidance. Start calmly and sustainably with these 5 practical daily steps:\n\n1. Guard the five daily prayers on time — keep them calm and consistent.\n2. Read a small, fixed Quran portion (just 5 minutes / 1 page daily): "The most beloved deeds to Allah are the most consistent, even if small."\n3. Keep Morning & Evening Adhkar (3 minutes) as your daily spiritual shield.\n4. Speak honestly to Allah in Sujood in your own words — ask for steadfastness and guidance.\n5. Take 3 quiet minutes before sleep for gratitude, Istighfar, and keep good company.\n\nOpen the full practical guide and daily tools below:`,
      findings: [
        {
          id: 'guidance:daily-ascent-allah',
          kind: 'entry',
          sectionLabel:
            replyLang === 'ar'
              ? 'التزكية والأخلاق · خطتك العملية'
              : 'Tazkiyah & Ethics · Practical Blueprint',
          reference:
            replyLang === 'ar'
              ? 'كيف تقوّي علاقتك بالله يوماً بعد يوم؟'
              : 'How to Strengthen Your Relationship with Allah Day by Day',
          snippet:
            replyLang === 'ar'
              ? 'منهج متدرّج للشباب والمبتدئين يجمع الصلاة الخاشعة، والوِرد الصغير الدائم، والمناجاة الصادقة، والمحاسبة الهادئة.'
              : 'A gentle, realistic youth-friendly guide combining calm prayer, consistent small Quran portions, sincere Dua, and evening reflection.',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'daily-ascent-with-allah' },
        },
        {
          id: 'guidance:adhkar-daily',
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar'
              ? 'الأذكار والأدعية اليومية'
              : 'Daily Adhkar & Serenity',
          reference:
            replyLang === 'ar'
              ? 'أذكار الصباح والمساء والسكينة اليومية'
              : 'Morning & Evening Adhkar with Smart Counter',
          snippet:
            replyLang === 'ar'
              ? 'ابدأ بـ ٣ دقائق يومياً من الأذكار الصحيحة المأثورة مع العدّاد الذكي والاستماع الصوتي.'
              : 'Start with 3 calm minutes of verified Morning & Evening Adhkar with an interactive counter and audio.',
          route: { view: 'encyclopedia', slug: 'adhkar' },
        },
        {
          id: 'guidance:tazkiyah-tracks',
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar'
              ? 'مسارات التزكية العملية (٧ أيام)'
              : '7-Day Practical Tazkiyah Tracks',
          reference:
            replyLang === 'ar'
              ? 'خطة أسبوع واحد لبناء الخشوع وسلامة القلب'
              : 'One-Week Practical Habit Plans for Khushu & Heart Peace',
          snippet:
            replyLang === 'ar'
              ? 'اختر مساراً عملياً واحداً لمدة ٧ أيام بآية وموقف نبوي وتدريب عملي يومي واضح.'
              : 'Pick one focused 7-day track with a daily verse, Prophetic model, and actionable exercise.',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'tazkiyah-tracks' },
        },
      ],
      clarification: {
        prompt:
          replyLang === 'ar'
            ? 'تحب نكمّل في إيه دلوقتي؟'
            : 'What would you like to explore next?',
        options:
          replyLang === 'ar'
            ? [
                { label: 'إزاي أنظم يومي؟', query: 'إزاي أنظم يومي بين المذاكرة والعبادة؟' },
                { label: 'مراتب النفس السبع', query: 'ما هي مراتب النفس السبع؟' },
                { label: 'الزهد الحقيقي والتوكل', query: 'الفرق بين التوكل والتواكل' },
              ]
            : [
                { label: 'Organize my daily routine', query: 'How to organize my daily routine in Islam?' },
                { label: '7 Levels of the Soul', query: 'What are the seven levels of the soul?' },
                { label: 'Tawakkul vs Tawakul', query: 'Difference between Tawakkul and Tawakul' },
              ],
      },
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 4c-2. Organizing a Muslim's day (study, work, worship balance)
  if (hasGuidanceMatch(YOUTH_DAILY_ROUTINE_PHRASES)) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `سرّ البركة في يوم المسلم هو ترتيب اليوم حول الصلوات الخمس مع إتقان الدراسة أو العمل بنيّة صالحة. إليك خطة يوم متوازن:\n\n١. الفجر وبداية الصباح (وقت البركة): صلاة الفجر + أذكار الصباح + صفحة قرآن، ثم ابدأ أهم مهمة أو مذاكرة؛ ففي البكور بركة عظيمة.\n٢. الظهر والعصر (العمل والمذاكرة عبادة): انوِ بمذاكرتك أو عملك نفع أهلك وأمتك ليتحول كل جهد إلى حسنات، واجعل الصلاة فاصل راحة وتجديد نشاط.\n٣. المغرب (الأسرة والسكينة): أذكار المساء + جلسة دافئة مع الأهل + وقت للراحة أو الرياضة.\n٤. العشاء والوتر (الختام الهادئ): خطّط لـ ٣ مهام فقط لليوم التالي، وصلِّ ركعة وتر مع ٣ دقائق محاسبة وشكر.\n٥. النوم المبكر: لتحفظ صحة عقلك وجسدك وتقوم للفجر بنشاط.\n\nتصفّح المصادر العملية أدناه:`
          : `The secret to a blessed Muslim day is anchoring your schedule around the five prayers while turning study and work into sincere worship:\n\n1. Fajr & Early Morning: Pray Fajr, Morning Adhkar, 1 page of Quran, then tackle your hardest study or work task.\n2. Dhuhr & Asr: Renew your intention so every hour of honest effort counts as reward; use prayer as a calm mental reset.\n3. Maghrib: Evening Adhkar, warm family time, and healthy rest/exercise.\n4. Isha & Witr: Write down just 3 priorities for tomorrow, pray Witr, and spend 3 quiet minutes in gratitude.\n5. Early Sleep: Protects your focus and makes Fajr effortless.\n\nExplore these guides below:`,
      findings: [
        {
          id: 'guidance:worship-work-earth',
          kind: 'entry',
          sectionLabel: replyLang === 'ar' ? 'التزكية والأخلاق · التوازن الحضاري' : 'Tazkiyah · Balanced Living',
          reference:
            replyLang === 'ar'
              ? 'العبادة والعمل وعمارة الأرض (قصة الأخوين)'
              : 'Worship, Work & Building the Earth',
          snippet:
            replyLang === 'ar'
              ? 'كيف يجمع المسلم بين الخشوع في المسجد والتفوّق في الدراسة والعمل والكسب الحلال دون تعارض.'
              : 'How Islam unites devotion in prayer with excellence in study, work, and building the world.',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'worship-work-earth' },
        },
        {
          id: 'guidance:fiqh-daily',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'فقه المسلم · اليوم والليلة' : 'Muslim Fiqh · Daily Routine',
          reference: replyLang === 'ar' ? 'سنن وآداب اليوم والليلة' : 'Prophetic Sunnahs of Day & Night',
          snippet:
            replyLang === 'ar'
              ? 'آداب الاستيقاظ، الطعام، الخروج، التعامل مع الناس، والنوم وفق الهدي النبوي.'
              : 'Authentic daily etiquette from waking up to sleeping.',
          route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-daily' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 4c-3. Psychological distress, anxiety, heaviness, feeling down
  if (hasGuidanceMatch(YOUTH_PSYCHOLOGICAL_DISTRESS_PHRASES)) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `سلامة قلبك واطمئن؛ ما تشعر به من ضيق أو تعب نفسي أمر إنساني يمر به الصالحون والشباب، ولست وحدك — والله سبحانه أقرب إليك الآن من أي وقت مضى. خذ نفساً عميقاً وجرّب هذه الخطوات الهادئة الآن:\n\n١. دعاء تفريج الكرب: ردّد بهدوء وقلب حاضر: «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ»، و«اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الهَمِّ وَالحَزَنِ، وَالعَجْزِ وَالكَسَلِ، وَالجُبْنِ وَالبُخْلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ».\n٢. خطوة فورية للتهدئة: توضّأ بماء لطيف، وصلِّ ركعتين خفيفتين، واقرأ سورتَي «الشرح» و«الضحى» بتمهّل.\n٣. لا تحمل الثقل وحدك: تحدّث مع والديك أو صديق ثقة، وإذا استمر الضيق أو أثر على نومك وحياتك فلا تتردد في استشارة مختص نفسي — فالأخذ بالأسباب الطبية والنفسية من صميم التوكل على الله.\n\nافتح بطاقة علاج القلق وضيق الصدر والأذكار المأثورة أدناه:`
          : `Peace be upon your heart. Feeling heavy, anxious, or emotionally drained is deeply human — you are not alone, and Allah is closest to a hurting heart. Take a slow breath and try these gentle steps right now:\n\n1. Recite the Prophetic Duas of relief slowly: "La ilaha illa Anta Subhanaka inni kuntu minaz-zalimin" and "Allahumma inni a'udhu bika minal-hammi wal-hazan..."\n2. Calm your body and soul: Make Wudu, pray two light Rak'ahs, and recite Surah Ash-Sharh & Ad-Duha.\n3. Do not carry it alone: Share with a trusted loved one, and if distress persists, reaching out to a qualified counselor or doctor is part of Islamic Tawakkul.\n\nOpen the Heart Healing Card for Anxiety & Distress below:`,
      findings: [
        {
          id: 'guidance:cure-anxiety-distress',
          kind: 'entry',
          sectionLabel: replyLang === 'ar' ? 'بطاقة علاج أمراض القلوب' : 'Heart Healing Card',
          reference:
            replyLang === 'ar'
              ? 'علاج القلق وضيق الصدر والحزن'
              : 'Healing Anxiety, Heavy Chest & Sadness',
          snippet:
            replyLang === 'ar'
              ? 'العلاج القرآني والنبوي الموثّق مع تدريب عملي فوري للسكينة، قابل للتنزيل كصورة وPDF.'
              : 'Verified Quranic & Prophetic remedy with an immediate serenity exercise, exportable as PNG & PDF.',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'cure-anxiety-distress' },
        },
        {
          id: 'guidance:adhkar-relief',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'الأدعية والأذكار المأثورة' : 'Authentic Duas & Adhkar',
          reference: replyLang === 'ar' ? 'أذكار تفريج الكرب والسكينة' : 'Duas for Relief & Inner Peace',
          snippet:
            replyLang === 'ar'
              ? 'أدعية نبوية صحيحة لتفريج الهمّ والحزن مع الاستماع الصوتي.'
              : 'Authentic Prophetic supplications for easing worry and grief with audio.',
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

  // 4c-4. Upcoming exam, study stress, exam duas
  if (hasGuidanceMatch(YOUTH_EXAM_STRESS_PHRASES)) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `ربنا يوفقك ويفتح عليك فتوح العارفين! اطمئن؛ الله سبحانه لا يضيع أجر من أحسن عملاً، والتوتر الزائد هو عدو التركيز. إليك ٤ خطوات ذهبية للامتحان:\n\n١. أدعية المذاكرة والامتحان المأثورة:\n• «رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي».\n• «اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلاً، وَأَنْتَ تَجْعَلُ الحَزْنَ إِذَا شِئْتَ سَهْلاً».\n• «رَبِّ زِدْنِي عِلْماً».\n٢. المراجعة الهادئة والنوم الكافي: لا تسهر حتى الإرهاق؛ العقل المرتاح يستدعي المعلومات أسرع بكثير.\n٣. عند النسيان داخل اللجنة: خذ نفساً عميقاً، استغفر وصلِّ على النبي ﷺ، وتذكّر قوله تعالى: ﴿وَاذْكُر رَّبَّكَ إِذَا نَسِيتَ﴾، ثم ابدأ بالسؤال الأسهل.\n٤. اعقلها وتوكل: ابذل جهدك كاملاً ثم سلّم النتيجة لله بقلب مطمئن.\n\nافتح ملف التوكل الحقيقي والأدعية أدناه:`
          : `May Allah grant you clarity, calm, and excellence! Remember that Allah never wastes honest effort. Here are 4 practical exam keys:\n\n1. Authentic Duas before studying & entering the exam:\n• "Rabbi ishrah li sadri wa yassir li amri..." (Surah Taha 20:25–28)\n• "Allahumma la sahla illa ma ja'altahu sahlan..."\n• "Rabbi zidni 'ilma."\n2. Calm revision & proper sleep — a rested mind recalls far better than exhaustion.\n3. If you blank out: pause, breathe, make Istighfar & send Salawat on the Prophet ﷺ, and start with the easiest question.\n4. Do your absolute best, then place full Tawakkul in Allah.\n\nExplore the Tawakkul & Duas guides below:`,
      findings: [
        {
          id: 'guidance:tawakkul-exam',
          kind: 'entry',
          sectionLabel: replyLang === 'ar' ? 'التزكية والأخلاق · التوكل العملي' : 'Tazkiyah · Active Tawakkul',
          reference:
            replyLang === 'ar'
              ? 'الفرق بين التوكّل على الله والتواكل (اعقلها وتوكّل)'
              : 'Tawakkul vs. Tawakul: Maximum Effort with a Calm Heart',
          snippet:
            replyLang === 'ar'
              ? 'كيف تجمع بين تمام الأخذ بالأسباب في المذاكرة والعمل مع تمام طمأنينة القلب بالله.'
              : 'Combining full preparation and smart effort with serene trust in Allah.',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'tawakkul-vs-tawakul' },
        },
        {
          id: 'guidance:adhkar-exam',
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? 'الأذكار والأدعية' : 'Adhkar & Duas',
          reference: replyLang === 'ar' ? 'أذكار الصباح والأدعية الجامعة' : 'Daily Adhkar & Comprehensive Duas',
          snippet:
            replyLang === 'ar'
              ? 'الأذكار والأدعية الصحيحة للسكينة والبركة والتوفيق.'
              : 'Authentic daily supplications for peace, focus, and success.',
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

  // 4c-5. Overcoming sin, guilt, repeated relapse, will Allah forgive me?
  if (hasGuidanceMatch(YOUTH_SIN_REPENTANCE_PHRASES)) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `أبشر برحمة أرحم الراحمين؛ ندمك على الذنب ورغبتك في تركه علامة أكيدة على حياة قلبك! اقرأ هذا النداء الإلهي الدافئ: ﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَى أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعاً﴾ [الزمر: ٥٣]. وإليك ٤ خطوات عملية للتوبة والثبات:\n\n١. لا تيأس مهما تكرر الذنب: الشيطان يريدك أن تيأس فتترك الصلاة والدعاء؛ بل كلما زللت فعد وتُب فوراً، فالله لا يملّ من المغفرة.\n٢. شروط التوبة الصادقة: الإقلاع عن الذنب، الندم الصادق، والعزم على عدم العودة (ورد الحقوق إن تعلّق بالناس).\n٣. اقطع الأسباب وبدّل الفراغ: أغلق الأبواب والمثيرات التي تجرّك للمعصية، واملأ وقت فراغك بنشاط نافع أو صحبة طيبة.\n٤. «وأتبع السيئة الحسنة تمحها»: بعد أي زلّة توضّأ وصلِّ ركعتين وتصدّق ولو بشيء يسير لتجدد العهد مع الله.\n\nافتح بطاقة علاج اليأس من المغفرة وباب التوبة أدناه:`
          : `Rejoice in the mercy of the Most Merciful — your regret and desire to leave a sin prove your heart is alive! Remember Surah Az-Zumar (39:53): "Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins."\n\n1. Never despair even after relapse: Return to Allah immediately every single time.\n2. Fulfill sincere Tawbah: Stop the sin, feel genuine regret, and firmly resolve not to return.\n3. Cut triggers and replace idle time with healthy habits and good company.\n4. Follow any slip with a good deed right away (Wudu, 2 Rak'ahs, or small charity).\n\nOpen the Heart Healing Card & Repentance guide below:`,
      findings: [
        {
          id: 'guidance:cure-despair-sin',
          kind: 'entry',
          sectionLabel: replyLang === 'ar' ? 'بطاقة علاج أمراض القلوب' : 'Heart Healing Card',
          reference:
            replyLang === 'ar'
              ? 'علاج اليأس من المغفرة والانتكاس بعد التوبة'
              : 'Healing Despair of Forgiveness & Relapse',
          snippet:
            replyLang === 'ar'
              ? 'كيف تنهض بعد الزلّة وتكسر دائرة اليأس بالعلاج القرآني والنبوي والتدريب العملي.'
              : 'How to rise after slipping and break the cycle of guilt with Quranic hope and practical steps.',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'cure-despair-sin' },
        },
        {
          id: 'guidance:maqamat-tawbah',
          kind: 'entry',
          sectionLabel: replyLang === 'ar' ? 'التزكية والأخلاق · مقامات القلب' : 'Tazkiyah · Stations of the Heart',
          reference:
            replyLang === 'ar'
              ? 'مقامات القلب الأربعة: الإخلاص والتوبة والصبر والشكر'
              : 'The Four Stations of the Heart: Sincerity, Repentance, Patience & Gratitude',
          snippet:
            replyLang === 'ar'
              ? 'منهج عملي لتصحيح النية وتجديد التوبة الصادقة والثبات على الطاعة.'
              : 'A practical roadmap for renewing sincere repentance and building lasting steadfastness.',
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'maqamat-ikhlas-tawbah' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5. Direct concise tool shortcuts (خطة ختم القرآن، حاسبة الزكاة، علم المواريث، الابتهالات، التلاوات، التشغيل في الخلفية، الترجمات والتفاسير)
  const focusedQuery = extractFocusedSearchQuery(userMessage);
  const nfReply = NEW_FEATURES_LOCALES[replyLocale] || NEW_FEATURES_LOCALES.ar;
  const toolShortcuts: Array<{
    patterns: string[];
    id: string;
    sectionAr: string;
    sectionEn: string;
    sectionByLocale?: Partial<Record<AppLocale, string>>;
    refAr: string;
    refEn: string;
    snippetAr: string;
    snippetEn: string;
    replyAr: string;
    replyEn: string;
    replyByLocale?: Partial<Record<AppLocale, string>>;
    route: AppRoute;
  }> = [
    {
      patterns: [
        'يلا نلعب',
        'يلا نصلي',
        'ألعاب الأطفال',
        'العاب الاطفال',
        'العاب براعم',
        'ألعاب براعم',
        'لعبة الصلاة',
        'سباق الوضوء',
        'شجرة الحسنات',
        'صليت النهاردة',
        'صليت النهارده',
        'بطاقات الذكر',
        'تحدي الركعات',
        'اكمل السورة',
        'أكمل السورة',
        'مغامرة الانبياء',
        'مغامرة الأنبياء',
        'متسابق النور',
        'حارس التجويد',
        'حلبة المتشابهات',
        'محقق الفقه',
        'التاجر الصغير',
        'متاهة السيرة',
        'بناء الوقف',
        'سفينة الحروف',
        'شهادة بطل',
        'شهادة الاطفال',
        'yalla nalab',
        "let's play",
        'kids games',
        'kids certificate',
        'islamic kids arcade',
        'jeux islamiques',
        'kinderspiele',
        'çocuk oyunları',
        'permainan anak',
        'giochi islamici',
      ],
      id: 'tool:yalla-nalab',
      sectionAr: 'عالم «يلا نلعب» داخل براعم الزاهد (١٢ لعبة · ١٠ مستويات · أوسمة)',
      sectionEn: 'Interactive "Let’s Play" Kids Arcade inside Al-Zahid Buds (12 Games · 10 Levels · Badges)',
      refAr: 'براعم الزاهد · ١٢ لعبة بـ ٣ مراحل متدرّجة، ١٠ مستويات XP، ١٠ أوسمة وشهادة بطل HD',
      refEn: 'Al-Zahid Buds · 12 Multi-Stage Games, 10 XP Levels, 10 Badges & HD Certificate',
      snippetAr: 'عالم «يلا نلعب» المطوّر يضم ١٢ لعبة تعليمية تفاعلية (متسابق النور، حارس التجويد، حلبة المتشابهات المرتبطة بسور حفظ طفلك، محقق الفقه، التاجر الصغير، متاهة السيرة، بناء الوقف، سفينة الحروف، يلا نصلي، سباق الوضوء، شجرة الحسنات، بطاقات الذكر) بنظام ٣ مراحل و١٠ مستويات و١٠ أوسمة مرتبطة بالمكتبة الشخصية!',
      snippetEn: '12 joyful interactive Islamic games across 3 progressive stages, a 10-level XP ladder, coins, stars, 10 achievement badges, and integration with your child’s memorized Quran Surahs.',
      replyAr: 'افتح عالم «يلا نلعب» المطوّر داخل قائمة «براعم الزاهد» مباشرة! أصبح يضم ١٢ لعبة تفاعلية ممتعة (بنظام ٣ مراحل و١٠ مستويات و١٠ أوسمة وشهادة بطل HD ومربوط بسور حفظ طفلك ومكتبتك الشخصية):',
      replyEn: 'Open the upgraded "Let’s Play" arcade inside Al-Zahid Buds — now with 12 multi-stage interactive games, 10 XP levels, 10 achievement badges, and a printable HD Hero Certificate:',
      replyByLocale: {
        fr: 'Ouvrez « Jouons ! » dans Bourgeons d’Al-Zahid : désormais 12 jeux islamiques à niveaux, 10 badges et un certificat HD téléchargeable :',
        nl: 'Open "Spelen!" in Al-Zahid Knoppen: nu met 12 interactieve spellen met levels, badges en een deelbaar HD-certificaat:',
        de: 'Öffne „Spielen!“ in Al-Zahid Knospen: jetzt mit 12 mehrstufigen Kinderspielen, 10 Abzeichen und druckbarer HD-Urkunde:',
        tr: 'Ez-Zahid Filizleri içindeki «Oynayalım!» dünyasını açın: artık 12 oyun, 10 seviye, 10 rozet ve HD başarı sertifikası ile:',
        id: 'Buka "Ayo Bermain!" di Tunas Al-Zahid: kini hadir 12 permainan Islami bertingkat, 10 lencana, dan Sertifikat Juara HD:',
        it: 'Apri «Giochiamo!» in Germogli di Al-Zahid: ora con 12 giochi islamici a livelli, 10 distintivi e attestato HD scaricabile:',
      },
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'yalla-nalab' },
    },
    {
      patterns: [
        'كم موسوعة',
        'كام موسوعة',
        '35 موسوعة',
        '٣٥ موسوعة',
        'الخمسة وتلاتين موسوعة',
        'الخمسة والثلاثين موسوعة',
        'موسوعات الزاهد',
        'كل الموسوعات',
        'جميع الموسوعات',
        'أقسام الزاهد',
        'اقسام الزاهد',
        'فهرس الموسوعات',
        'how many encyclopedias',
        '35 encyclopedias',
        'all encyclopedias',
        'al-zahid sections',
      ],
      id: 'tool:all-35-encyclopedias',
      sectionAr: `منظومة الزاهد الشاملة (${toArNum(TOTAL_ENC_COUNT)} موسوعة موثّقة)`,
      sectionEn: `Complete Al-Zahid Ecosystem (${TOTAL_ENC_COUNT} Verified Encyclopedias)`,
      refAr: `${toArNum(CORE_ENC_COUNT)} موسوعة وقسماً رئيسياً + ${toArNum(SCHOLARS_ENC_COUNT)} موسوعة لكبار علماء الأزهر والأمة = ${toArNum(TOTAL_ENC_COUNT)} موسوعة`,
      refEn: `${CORE_ENC_COUNT} Living Core Encyclopedias & Modules + ${SCHOLARS_ENC_COUNT} Grand Scholars Encyclopedias = ${TOTAL_ENC_COUNT} Encyclopedias`,
      snippetAr: `يضم «الزاهد» ${toArNum(TOTAL_ENC_COUNT)} موسوعة متكاملة: ${toArNum(CORE_ENC_COUNT)} موسوعة وقسماً رئيسياً (القرآن الكريم، التفسير، الأحاديث القدسية والنبوية، شجرة الأنبياء، السيرة والتاريخ، العقيدة، الفقه والفتاوى والمواريث والزكاة، اليقين، الأذكار، الصوتيات، الأسرة، المرأة، الرجل، الشباب، براعم الزاهد، التزكية، وغيرها) + ${toArNum(SCHOLARS_ENC_COUNT)} موسوعة شاملة لكبار العلماء والمقارنة العلمية بينهم.`,
      snippetEn: `Al-Zahid unites ${TOTAL_ENC_COUNT} encyclopedias: ${CORE_ENC_COUNT} living interactive encyclopedias & modules (Quran, Tafsir, Hadith, Prophets Tree, Seerah, Creed, Fiqh & Fatwas, Yaqeen, Adhkar, Family, Woman, Youth, Buds, Tazkiyah & more) plus ${SCHOLARS_ENC_COUNT} Grand Scholars encyclopedias with side-by-side comparison.`,
      replyAr: `يضم «الزاهد» ${toArNum(TOTAL_ENC_COUNT)} موسوعة موثّقة في منظومة واحدة متكاملة: ${toArNum(CORE_ENC_COUNT)} موسوعة وقسماً رئيسياً تفاعلياً (القرآن، التفسير، الأحاديث القدسية والنبوية، شجرة الأنبياء، السيرة، العقيدة، الفقه والفتاوى، اليقين، الأذكار، الأسرة، الشباب، براعم الزاهد، وغيرها) + ${toArNum(SCHOLARS_ENC_COUNT)} موسوعة كاملة لكبار العلماء! يمكنك سؤالي عن أي موضوع داخل أي موسوعة منها، أو استعراض الدليل الشامل مباشرة:`,
      replyEn: `Al-Zahid brings together ${TOTAL_ENC_COUNT} verified encyclopedias in one unified ecosystem: ${CORE_ENC_COUNT} living interactive encyclopedias & modules plus ${SCHOLARS_ENC_COUNT} complete Grand Scholars encyclopedias! Ask me about any topic inside them or browse the full hub:`,
      route: { view: 'home' },
    },
    {
      patterns: [
        'الراديو الاسلامي',
        'الراديو الإسلامي',
        'راديو القران',
        'راديو القرآن',
        'اذاعة القران',
        'إذاعة القرآن',
        'محطات الراديو',
        'تسجيل الراديو',
        'تفريغ صوتي',
        'تفريغ البث',
        'بث مباشر اذاعة',
        'بث مباشر إذاعة',
        'islamic radio',
        'quran radio',
        'radio live',
        'record radio',
        'transcribe radio',
      ],
      id: 'tool:islamic-radio-live',
      sectionAr: 'الراديو الإسلامي المباشر (+١٥٣ محطة · تسجيل MP3 · تفريغ نصي)',
      sectionEn: 'Live Islamic Radio (153+ Stations · Direct Recording · Live Transcription)',
      refAr: 'موسوعة القرآن الكريم · بث مباشر مجاني مع تسجيل فوري وتفريغ نصي دون مايكروفون',
      refEn: 'Holy Quran · Free Live Streaming, Direct Recording & Mic-Free Transcription',
      snippetAr: 'استمع لأكثر من ١٥٣ إذاعة إسلامية وقرآنية موثّقة من مصر ومكة والمدينة والعالم الإسلامي، مع ميزة تسجيل أي مقطع صوتي وحفظه مباشرة، والتفريغ النصي المباشر للبث دون الحاجة لمايكروفون.',
      snippetEn: 'Tune into 153+ verified Quran and Islamic live radio stations worldwide, with instant audio recording and mic-free live transcription.',
      replyAr: 'افتح «الراديو الإسلامي» المباشر الآن — يضم أكثر من ١٥٣ محطة موثّقة مع ميزة تسجيل الصوت والتفريغ النصي المباشر للبث دون الحاجة لمايكروفون:',
      replyEn: 'Open Live Islamic Radio now — featuring 153+ verified stations with instant audio recording and mic-free live transcription:',
      route: { view: 'radio' },
    },
    {
      patterns: [
        'مشاركة الرابط',
        'نسخ الرابط',
        'رابط مباشر',
        'الروابط المباشرة',
        'مشاركة واتساب',
        'مشاركة فيسبوك',
        'ازاي اشارك',
        'إزاي أشارك',
        'كيف اشارك',
        'كيف أشارك',
        'ازاي انسخ الرابط',
        'share link',
        'copy link',
        'direct links',
        'share whatsapp',
        'share facebook',
      ],
      id: 'tool:direct-share-links',
      sectionAr: 'الروابط المباشرة والمشاركة الفورية (واتساب · فيسبوك · نسخ)',
      sectionEn: 'Clean Direct Links & Instant Sharing (WhatsApp · Facebook · Copy)',
      refAr: 'كل أداة وقسم في الزاهد له رابط مباشر نظيف جاهز للنشر الفوري',
      refEn: 'Every tool & encyclopedia in Al-Zahid has a clean direct URL ready to share',
      snippetAr: 'كل قسم وأداة في «الزاهد» له رابط مباشر نظيف مثل (/quran و /radio و /memorization و /inheritance و /zakah و /buds/yalla-nalab)، وبداخل كل صفحة تجد أيقونة «نسخ الرابط» وأيقونة «المشاركة» المباشرة على واتساب وفيسبوك.',
      snippetEn: 'Every section in Al-Zahid has a clean direct link (/quran, /radio, /memorization, /inheritance, /zakah, /buds/yalla-nalab) with sleek Copy Link and WhatsApp/Facebook share icons right inside the page.',
      replyAr: 'كل قسم وأداة في «الزاهد» أصبح لها رابط مباشر نظيف يعمل فوراً عند نشره على فيسبوك أو واتساب (مثل: المصحف `/quran`، الراديو `/radio`، مدرّب الحفظ `/memorization`، المواريث `/inheritance`، الزكاة `/zakah`، يلا نلعب `/buds/yalla-nalab`)، وستجد أيقونتَي النسخ والمشاركة الأنيقتين داخل كل صفحة:',
      replyEn: 'Every section in Al-Zahid now has a clean direct URL ready for Facebook or WhatsApp sharing (/quran, /radio, /memorization, /inheritance, /zakah, /buds/yalla-nalab), with sleek Copy & Share icons right inside each page:',
      route: { view: 'home' },
    },
    {
      patterns: [
        'جرس الاشعارات',
        'جرس الإشعارات',
        'الاشعارات',
        'الإشعارات',
        'تواصل مع الدعم',
        'الدعم الفني',
        'رد الدعم',
        'رسالة للدعم',
        'تذكرة دعم',
        'شكوى',
        'ابلاغ عن مشكلة',
        'إبلاغ عن مشكلة',
        'notifications bell',
        'contact support',
        'support reply',
      ],
      id: 'tool:notifications-and-support',
      sectionAr: 'جرس الإشعارات والتواصل المباشر مع الدعم الفني',
      sectionEn: 'Notification Bell & Direct Support Desk',
      refAr: 'تذكيرات العبادات اليومية وردود الدعم الفورية في شريط علوي أنيق',
      refEn: 'Daily Worship Reminders & Instant Support Replies in One Sleek Bell',
      snippetAr: 'يجمع «جرس الإشعارات» أعلى الصفحة تذكيراتك اليومية اللطيفة وردود فريق الدعم الفني فور وصولها وتختفي تلقائياً بمجرد قراءتها، كما يمكنك فتح رسالة مباشرة للدعم من زر «تواصل مع الدعم» هنا داخل رفيقي في أي وقت.',
      snippetEn: 'The top Notification Bell brings together your gentle daily worship reminders and instant replies from our Support Team (clearing automatically once viewed), and you can message Support anytime via the Support button right here in Rafiqi.',
      replyAr: 'يمكنك متابعة تذكيراتك اليومية وردود فريق الدعم من «جرس الإشعارات» أعلى الشاشة (ويختفي الإشعار تلقائياً فور فتحه)، ولإرسال رسالة أو اقتراح أو استفسار مباشر لفريق الزاهد اضغط على زر «تواصل مع الدعم» الظاهر هنا في نافذة رفيقي وسنردّ عليك فوراً:',
      replyEn: 'Check daily worship check-ins and instant Support replies from the Notification Bell in the top bar (they clear automatically once opened), or tap the Support button right here in Rafiqi to send a direct message anytime:',
      route: { view: 'home' },
    },
    {
      patterns: [
        'رفيق الصباح والنوم',
        'رفيق النوم',
        'وضع النوم',
        'مؤقت النوم',
        'مؤقت نوم',
        'سورة الملك قبل النوم',
        'سورة يس الصباح',
        'morning sleep companion',
        'sleep mode',
        'sleep timer',
      ],
      id: 'tool:companion-mode',
      sectionAr: 'رفيق الصباح والنوم (أذكار + تلاوة + مؤقّت نوم ذكي)',
      sectionEn: 'Morning & Sleep Companion (Adhkar + Recitation + Sleep Timer)',
      refAr: 'الأذكار والأدعية · وضع هادئ بضغطة واحدة للصباح وقبل المنام',
      refEn: 'Adhkar & Serenity · Calm One-Tap Morning & Bedtime Sanctuary',
      snippetAr: 'تجميعة هادئة بضغطة واحدة تجمع أهم أذكار الصباح والنوم المأثورة مع تلاوة سورة الملك أو السجدة أو يس ومؤقّت نوم ذكي يخفض الصوت ويُغلقه تلقائياً برفق.',
      snippetEn: 'One-tap sanctuary combining authentic Morning & Sleep Adhkar with Surah Al-Mulk, As-Sajdah, or Yasin and a gentle fade-out sleep timer.',
      replyAr: 'افتح «رفيق الصباح والنوم» مباشرة — مساحة هادئة تجمع أذكار الصباح والنوم مع تلاوة سورة الملك ويس ومؤقّت إغلاق تلقائي للصوت:',
      replyEn: 'Open the Morning & Sleep Companion directly — essential Adhkar, Surah Al-Mulk & Yasin recitation, and a gentle fade-out sleep timer:',
      route: { view: 'companion' },
    },
    {
      patterns: [
        'تحدي الاسرة',
        'تحدّي الأسرة',
        'تحدي العائلة',
        'مسابقة الاسرة',
        'مسابقة الأسرة',
        'مسابقة عائلية',
        'شهادة الاسرة',
        'شهادة الأسرة',
        'ختمة الاسرة',
        'family challenge',
        'family quiz',
        'family certificate',
      ],
      id: 'tool:family-challenge',
      sectionAr: 'تحدّي الأسرة الأسبوعي وشهادة التقدير',
      sectionEn: 'Weekly Family Challenge & Printable Certificate',
      refAr: 'الأسرة وبراعم الزاهد · مسابقة عائلية وورد أسبوعي مشترك وشهادة HD',
      refEn: 'Family & Buds · Weekly Quiz, Shared Worship Goals & HD Certificate',
      snippetAr: 'حلقة أسبوعية تجمع الوالدين والأولاد حول مسابقة معرفية موثّقة وورد قرآني عائلي مشترك، مع إمكانية تحميل شهادة تقدير عالية الدقة باسم الأسرة والمشاركين.',
      snippetEn: 'A weekly gathering uniting parents and children around a verified quiz, shared worship checklist, and a downloadable HD Family Certificate.',
      replyAr: 'افتح «تحدّي الأسرة الأسبوعي» الآن — يضم مسابقة عائلية متجددة وورد الأسرة الأسبوعي مع شهادة تقدير عالية الدقة باسم الأسرة:',
      replyEn: 'Open the Weekly Family Challenge now — with a rotating family quiz, shared weekly worship goals, and a downloadable HD Family Certificate:',
      route: { view: 'family_challenge' },
    },
    {
      patterns: [
        'بطاقات الدعاية',
        'بطاقة دعاية',
        'بطاقات النشر',
        'بوست فيسبوك',
        'تصميم بوست',
        'دعاية للموقع',
        'اعلان الزاهد',
        'إعلان الزاهد',
        'promo cards',
        'social cards',
        'promo generator',
      ],
      id: 'tool:promo-cards',
      sectionAr: 'بطاقات الدعاية الجاهزة للنشر (فيسبوك وواتساب)',
      sectionEn: 'Promo Social Cards Generator (Facebook & WhatsApp)',
      refAr: 'توليد صور عالية الدقة + نص منشور جاهز مع الرابط المباشر لكل قسم',
      refEn: 'HD 1080px Graphics + Ready-to-Paste Post Copy & Direct Link',
      snippetAr: 'اختر أي قسم من أقسام الزاهد (المصحف، المواريث، الزكاة، الراديو، براعم الزاهد…) لتوليد صورة دعائية أنيقة عالية الدقة ونسخ نص البوست مع الرابط المباشر فوراً.',
      snippetEn: 'Pick any Al-Zahid section to generate a crisp 1080px promotional graphic and copy ready-to-publish Facebook/WhatsApp post text with its direct link.',
      replyAr: 'افتح «بطاقات الدعاية الجاهزة للنشر» الآن — اختر القسم وحمّل الصورة بجودة عالية وانسخ نص البوست مع الرابط المباشر بضغطة واحدة:',
      replyEn: 'Open the Promo Social Cards Generator now — choose any section, download a crisp 1080px graphic, and copy ready-to-share post text with its direct link:',
      route: { view: 'promo_cards' },
    },
    {
      patterns: [
        'عرفني بالزاهد',
        'عرفني بموسوعة الزاهد',
        'ما هي موسوعة الزاهد',
        'ما هو الزاهد',
        'ايه هو الزاهد',
        'إيه هو الزاهد',
        'ايه هي موسوعة الزاهد',
        'مميزات الزاهد',
        'كل مميزات الزاهد',
        'اقسام الزاهد',
        'أقسام الزاهد',
        'كل اقسام الزاهد',
        'كل أقسام الزاهد',
        'شرح الزاهد',
        'شرح كامل للزاهد',
        'نبذة عن الزاهد',
        'نبذه عن الزاهد',
        'ملخص الزاهد',
        'دليل الزاهد الكامل',
        'about al-zahid',
        'about alzahid',
        'what is al-zahid',
        'what is alzahid',
        'al-zahid features',
        'full guide to al-zahid',
      ],
      id: 'tool:alzahid-full-overview',
      sectionAr: 'الدليل التعريفي الشامل لموسوعة الزاهد',
      sectionEn: 'Complete Overview of Al-Zahid Islamic Encyclopedia',
      refAr: `${toArNum(TOTAL_ENC_COUNT)} موسوعة علمية ومعرفية · ${toArNum(SCHOLARS_ENC_COUNT)} عالماً أزهرياً · ٩ لغات · يعمل أوفلاين ومجاناً ١٠٠٪`,
      refEn: `${TOTAL_ENC_COUNT} Verified Encyclopedias · ${SCHOLARS_ENC_COUNT} Al-Azhar Grand Scholars · 9 Languages · 100% Free & Offline-Ready`,
      snippetAr:
        'موسوعة الزاهد هي بيتك الرقمي المتكامل للعلم والعبادة والأسرة: المصحف الشريف بـ ٢٧٠+ قارئاً وميزة الترديد خلف القارئ و٦ تفاسير بـ ٩ لغات، الشجرة الموضوعية للتدبر، مدرب الحفظ والتسميع الصوتي المجاني بتقييم التجويد، خطة الختمة الفردية والختمة الجماعية بالرابط (٣٠ جزءاً بالمزامنة الفورية)، ١٥٣+ محطة راديو إسلامي مباشر مع تسجيل MP3، دواوين الحديث التسعة، مكتبة كبار العلماء الأزهريين (١٣ موسوعة مع مقارنة الآراء)، فقه السنّة الكامل، حاسبتا المواريث والزكاة المستقلتان، اليقين والبراهين مع شهادات الإتمام، العقيدة وأسماء الله الـ ٩٩، السيرة والتاريخ والحضارة، الأذكار والمسبحة ومواقيت الصلاة والقبلة وتنبيهات المتصفح الخارجية، وضع الرفيق اليومي، التزكية والأخلاق، الأسرة والمجتمع وشجرة العائلة وتحدّي الأسرة الأسبوعي، عالم براعم الزاهد بـ ٢٣ حلقة قصص أنبياء وألعاب «يلا نلعب» والإذاعة المدرسية المتجددة للطباعة، واستوديو البطاقات الدعائية بباقة الأسبوع الإيماني (٧ أيام) وميزة التضمين المباشر للمواقع.',
      snippetEn:
        'Al-Zahid is your complete digital sanctuary for Islamic knowledge, daily worship, and family growth: Holy Mushaf with 270+ reciters, Echo Repeat-After-Reciter & 6 Tafsirs in 9 languages; Thematic Quran Tree; Free Voice Hifz Trainer with Tajweed scoring; personal & Live 30-Juz Group Khatmah by link; 153+ Live Islamic Radio stations with direct MP3 recording; 9 authentic Hadith collections; 13 Al-Azhar Grand Scholars encyclopedias with side-by-side comparison; 3-volume Fiqh al-Sunnah; standalone Inheritance & Zakah calculators; Yaqeen & Rational Proofs with completion certificates; 99 Names of Allah; Seerah & Civilization; Adhkar, Tasbih, Prayer Times, Browser Notifications & Daily Companion Mode; Tazkiyah & Ethics; Family Tree, Private Family Chat & Weekly Family Challenge; Al-Zahid Buds (23 Prophet episodes, Let’s Play multi-stage games & printable daily School Radio); plus HD Promo Cards, 7-Day Weekly Faith Promo Bundles & Embeddable Widgets — 100% free & offline-ready.',
      replyAr:
        'أهلاً بك في «موسوعة الزاهد» — مشروع إنساني ومعرفي مجاني ١٠٠٪ يجمع بين أصالة المنهج الأزهري وتقنيات العصر في ٩ لغات ويعمل أوفلاين:\n\n📖 القرآن وعلومه: مصحف مريح للعين، ٢٧٠+ قارئاً مع الترديد خلف القارئ، ٦ تفاسير معتمدة، الشجرة الموضوعية للتدبر، خطة الختمة الفردية + الختمة الجماعية بالرابط (٣٠ جزءاً بالمزامنة الفورية)، مدرب الحفظ والتسميع الصوتي المجاني، و١٥٣+ محطة راديو إسلامي مباشر.\n📚 السنّة والعلم والعلماء: دواوين الحديث التسعة، مكتبة ١٣ من كبار العلماء الأزهريين مع مقارنة الآراء، فقه السنّة الكامل، حاسبتا المواريث والزكاة المستقلتان، اليقين والبراهين بشهادات إتمام، والعقيدة وأسماء الله الحسنى والسيرة.\n🕌 العبادة والأسرة والمجتمع: أذكار الصباح والمساء والمسبحة ومواقيت الصلاة والقبلة وتنبيهات المتصفح الخارجية ووضع الرفيق اليومي، شجرة العائلة والتواصل العائلي الخاص، وتحدّي الأسرة الأسبوعي بشهادة تقدير.\n🌱 براعم الزاهد والأدوات: ٢٣ حلقة مرئية لقصص الأنبياء، ألعاب «يلا نلعب» بالمستويات والأوسمة، الإذاعة المدرسية اليومية الجاهزة للطباعة PDF/JPG، واستوديو البطاقات الدعائية بباقة الأسبوع الإيماني الجاهزة للنشر (٧ أيام) وكود التضمين المباشر للمواقع.\n\nاضغط على البطاقة أدناه للعودة للبوابة الرئيسية واستكشاف كل قسم بروابط مباشرة جاهزة للمشاركة:',
      replyEn:
        'Welcome to Al-Zahid — a 100% free, offline-ready, 9-language Islamic knowledge & family sanctuary built on authentic Al-Azhar scholarship:\n\n📖 Quran & Audio: Eye-friendly Mushaf, 270+ reciters with Echo Repeat, 6 verified Tafsirs, Thematic Quran Tree, personal & Live 30-Juz Group Khatmah by link, Free Voice Hifz Trainer with Tajweed scoring, and 153+ Live Islamic Radio stations.\n📚 Sunnah, Fiqh & Scholars: 9 Hadith collections, 13 Al-Azhar Grand Scholars encyclopedias with side-by-side comparison, complete Fiqh al-Sunnah, standalone Inheritance & Zakah calculators, Yaqeen tracks with completion certificates, 99 Names of Allah, and Seerah.\n🕌 Worship & Family: Adhkar, Tasbih, Prayer Times, Browser/PWA Notifications, Daily Companion Mode, Interactive Family Tree, Private Family Chat, and Weekly Family Challenge with HD certificates.\n🌱 Kids & Studio: Al-Zahid Buds (23 Prophet episodes, Let’s Play multi-stage games & daily printable School Radio), plus HD Promo Cards, 7-Day Weekly Faith Promo Bundles & Embeddable Website Widgets.\n\nTap below to explore the main gateway:',
      route: { view: 'home' },
    },
    {
      patterns: [
        'السبحة',
        'السبحه',
        'المسبحة',
        'المسبحه',
        'ورد التسابيح',
        'التسابيح اليومي',
        'تسابيح بعد الصلاة',
        'تسبيح بعد الصلاة',
        'اذكار بعد الصلاة',
        'أذكار بعد الصلاة',
        'الباقيات الصالحات',
        'الصلاة الابراهيمية',
        'الصلاة الإبراهيمية',
        'اضافة تسبيحة',
        'إضافة تسبيحة',
        'tasbih',
        'misbaha',
        'tasbeeh',
        'daily tasbih',
        'post prayer dhikr',
        'after prayer adhkar',
        'subhanallah counter',
        'rosary',
      ],
      id: 'tool:daily-tasbih-wird',
      sectionAr: 'ورد التسابيح اليومي والسبحة التفاعلية (٣٣ خرزة)',
      sectionEn: 'Daily Tasbih Wird & Interactive 33-Bead Misbaha',
      refAr: '٥ أبواب لأذكار ما بعد الصلاة · صوت خرز واقعي · متابعة الصلوات الخمس · ٩ لغات · أوفلاين',
      refEn: '5 Post-Prayer Wird Sections · Realistic Bead Audio · 5-Prayer Tracker · 9 Languages · Offline',
      snippetAr:
        'سبحة الزاهد التفاعلية الجديدة بـ ٣٣ خرزة وصوت خبطة خرز واقعي تضم ورد ما بعد الصلوات الخمس كاملاً في ٥ أبواب موثّقة: ما بعد السلام، التسبيح المائة (٣٣×٣ + تمام المائة)، الباقيات الصالحات والصلاة الإبراهيمية (٣ مرات)، آية الكرسي والمعوذات، وإضافات الفجر والمغرب — مع انتقال تلقائي للذكر التالي، وإضافة تسابيح خاصة لأي صلاة، ومتابعة الصلوات الخمس باللون الأخضر والأصفر.',
      snippetEn:
        'Al-Zahid’s upgraded interactive 33-bead Misbaha with authentic bead-clack audio organizes the complete 5-section post-prayer Wird (After Salam, 100 Tasbih, Al-Baqiyat As-Salihat & Salawat Ibrahimiyyah 3x, Ayat al-Kursi & Mu’awwidhat, plus Fajr & Maghrib specials) with auto-advance, custom tasbihs per prayer, and Green/Yellow 5-prayer completion tracking.',
      replyAr:
        'أهلاً بك في «ورد التسابيح اليومي والسبحة التفاعلية» بموسوعة الزاهد — تعمل أوفلاين بالكامل وبـ ٩ لغات:\n\n📿 سبحة دائرية بـ ٣٣ خرزة بصوت خبطة خرز واقعي ولمسة تفاعلية عند الضغط على (+) أو الخرز أو العداد.\n🕌 ورد ما بعد كل صلاة في ٥ أبواب مرتّبة: (١) ما بعد السلام، (٢) التسبيح المائة، (٣) الباقيات الصالحات والاستغفار والصلاة الإبراهيمية ٣ مرات، (٤) آية الكرسي والمعوذات (٣ مرات بعد الفجر والمغرب ومرة بعد باقي الصلوات)، (٥) إضافات الفجر والمغرب الخاصة.\n✅ انتقال أوتوماتيكي للذكر التالي عند إتمام العدد، وإمكانية إضافة تسابيح خاصة وتعيينها لأي صلاة أو للصلوات الخمس، مع متابعة حالة كل صلاة (أخضر: صُلّيت وأُتمّت تسابيحها · أصفر: صُلّيت ولم تُتمّ التسابيح بعد).\n\nاضغط على البطاقة أدناه لفتح السبحة والورد اليومي مباشرة:',
      replyEn:
        'Welcome to the upgraded “Daily Tasbih Wird & Interactive 33-Bead Misbaha” in Al-Zahid — 100% offline-ready across 9 languages:\n\n📿 Circular 33-bead Misbaha with authentic physical bead-clack sound and tactile press-flash feedback.\n🕌 Complete 5-section Post-Prayer Wird: (1) After Salam, (2) 100 Tasbih, (3) Al-Baqiyat As-Salihat, Istighfar & Salawat Ibrahimiyyah (3x), (4) Ayat al-Kursi & Mu’awwidhat (3x Fajr/Maghrib, 1x Dhuhr/Asr/Isha), and (5) Fajr & Maghrib specials.\n✅ Automatic advance to the next dhikr upon completion, custom tasbih creation assigned to any prayer(s), and a 5-prayer completion tracker (Green: prayed & tasbih completed; Yellow: prayed, tasbih remaining).\n\nTap below to open the Daily Tasbih workspace directly:',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' },
    },
    {
      patterns: [
        'مواقيت الصلاة',
        'مواقيت الصلاه',
        'مواعيد الصلاة',
        'اوقات الصلاة',
        'أوقات الصلاة',
        'الصلاة القادمة',
        'الاذان',
        'الأذان',
        'prayer times',
        'salah times',
        'adhan',
        'namaz vakitleri',
        'jadwal shalat',
        'horaires de priere',
        'gebetszeiten',
      ],
      id: 'tool:worship-prayer-times',
      sectionAr: 'مواقيت الصلاة اليومية التفاعلية',
      sectionEn: 'Interactive Daily Prayer Times',
      refAr: 'قرص مواقيت دائري مذهّب · عدّ تنازلي مباشر · بحث المدن و GPS · أصوات الأذان · أوفلاين',
      refEn: 'Circular Golden Prayer Dial · Live Countdown · City Search & GPS · Adhan Voices · Offline',
      snippetAr:
        'شاشة مواقيت الصلاة المحدّثة في واحة العبادة بموسوعة الزاهد تضم قرصاً دائرياً مذهّباً للصلوات الست مع العد التنازلي للصلاة القادمة وإعدادات المدينة والموقع التلقائي (GPS) واختيار صوت الأذان — وتعمل أوفلاين بالكامل وبـ ٩ لغات.',
      snippetEn:
        'Al-Zahid’s upgraded Prayer Times screen features a golden 6-segment radial prayer dial, live countdown to the next prayer, city search & GPS detection, and Adhan voices — 100% offline in 9 languages.',
      replyAr:
        'أهلاً بك في شاشة «مواقيت الصلاة» الجديدة بواحة العبادة في موسوعة الزاهد (تعمل أوفلاين بالكامل وبـ ٩ لغات):\n\n🕌 قرص دائري إسلامي مذهّب يعرض الفجر والشروق والظهر والعصر والمغرب والعشاء حول عدّاد مباشر للصلاة القادمة.\n📍 تحديد تلقائي للموقع (GPS) أو البحث الفوري عن مدينتك، مع اختيار طريقة الحساب الفلكي وصوت الأذان.\n🔗 تنقّل فوري من الشريط السفلي إلى السبحة والأذكار وجدول الشهر واتجاه القبلة والمحفوظات.\n\nاضغط على البطاقة أدناه لفتح مواقيت الصلاة مباشرة:',
      replyEn:
        'Welcome to Al-Zahid’s upgraded Prayer Times Sanctuary (100% offline, 9 languages):\n\n🕌 Golden 6-segment Islamic radial dial with a live countdown to the next prayer.\n📍 Instant GPS location detection, city search, calculation method, and Adhan voices.\n🔗 Seamless bottom navigation to Tasbih, Adhkar, Monthly Schedule, Qibla, and Saved bookmarks.\n\nTap below to open Prayer Times directly:',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' },
    },
    {
      patterns: [
        'اتجاه القبلة',
        'اتجاه القبله',
        'القبلة',
        'القبله',
        'بوصلة القبلة',
        'بوصله القبله',
        'فين القبلة',
        'qibla',
        'qibla compass',
        'kible',
        'kiblat',
        'kaaba direction',
      ],
      id: 'tool:worship-qibla-compass',
      sectionAr: 'بوصلة اتجاه القبلة الدقيق',
      sectionEn: 'Accurate Qibla Compass',
      refAr: 'بوصلة مذهّبة تفاعلية · مستشعر الهاتف / تحريك يدوي / الشمس · المسافة إلى الكعبة · أوفلاين',
      refEn: 'Interactive Gold Compass · Live Sensor / Manual Drag / Sun Mode · Distance to Kaaba · Offline',
      snippetAr:
        'بوصلة اتجاه القبلة الدقيقة في موسوعة الزاهد تحسب زاوية القبلة والمسافة إلى الكعبة المشرفة بالكيلومتر وتعمل بمستشعر الهاتف أو السحب اليدوي أو موضع الشمس مع تنبيه صوتي عند المحاذاة الدقيقة.',
      snippetEn:
        'Al-Zahid’s precision Qibla Compass calculates exact bearing and distance to the Holy Kaaba in kilometers, supporting live sensor, manual touch-drag dial, and solar azimuth mode.',
      replyAr:
        'تفضّل بفتح «بوصلة اتجاه القبلة الدقيق» في موسوعة الزاهد (تعمل أوفلاين وبـ ٩ لغات):\n\n🧭 بوصلة مذهّبة تفاعلية تشير بدقة إلى الكعبة المشرفة مع عرض الزاوية بالدرجات والمسافة بالكيلومتر.\n☀️ تدعم مستشعر الهاتف الحي وخريطة الأقمار الصناعية لمطابقة المباني.\n✅ تنبيه لطيف وعلامة خضراء عند المحاذاة الدقيقة نحو القبلة.\n\nاضغط على البطاقة أدناه لفتح بوصلة القبلة الآن:',
      replyEn:
        'Open Al-Zahid’s precision Qibla Compass (100% offline, 9 languages):\n\n🧭 Interactive golden compass pointing toward the Holy Kaaba with exact bearing degrees and distance in km.\n☀️ Supports live compass sensors and interactive satellite map alignment.\n✅ Visual and audio alignment confirmation when facing Qibla.\n\nTap below to open Qibla Compass directly:',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'qibla' },
    },
    {
      patterns: [
        'جدول الشهر',
        'مواقيت الشهر',
        'امساكية الشهر',
        'إمساكية الشهر',
        'التقويم الهجري',
        'الايام البيض',
        'الأيام البيض',
        'monthly schedule',
        'monthly prayer',
        'prayer timetable',
        'hijri calendar',
        'ramadan schedule',
        'aylik imsakiye',
        'jadwal bulanan',
      ],
      id: 'tool:worship-monthly-schedule',
      sectionAr: 'جدول مواقيت الشهر والمواسم الهجرية',
      sectionEn: 'Monthly Prayer Timetable & Hijri Seasons',
      refAr: 'جدول ٣٠ يوماً أوفلاين · إبراز اليوم الحالي · تصدير CSV · المواسم والأيام البيض',
      refEn: '30-Day Offline Timetable · Today Highlight · CSV Export · Sacred Seasons & White Days',
      snippetAr:
        'جدول مواقيت الشهر الكامل في موسوعة الزاهد يعرض مواقيت الفجر والشروق والظهر والعصر والمغرب والعشاء لثلاثين يوماً أوفلاين مع إبراز اليوم الحالي بالذهبي، وإمكانية تصدير الجدول، وتبويب المواسم الهجرية والأيام البيض.',
      snippetEn:
        'Al-Zahid’s Monthly Schedule computes all 30 days of prayer times offline with today highlighted in gold, CSV export, and a Sacred Seasons & White Days tab.',
      replyAr:
        'يمكنك استعراض «جدول مواقيت الشهر والمواسم الهجرية» في موسوعة الزاهد (يعمل أوفلاين بالكامل):\n\n📅 جدول كامل لأيام الشهر بالمواقيت الستة مع إبراز اليوم الحالي بشريط ذهبي واضح.\n📥 إمكانية التنقّل بين الأشهر وتصدير الجدول كاملاً بضغطة واحدة.\n🌙 تبويب مدمج للمواسم الإسلامية والأيام البيض ورمضان.\n\nاضغط على البطاقة أدناه لفتح جدول الشهر مباشرة:',
      replyEn:
        'Explore Al-Zahid’s Monthly Prayer Timetable & Hijri Seasons (100% offline):\n\n📅 Complete 30-day schedule of all 6 daily times with today highlighted in gold.\n📥 Switch months freely and export the schedule to CSV in one tap.\n🌙 Includes a built-in Sacred Seasons & White Days tab.\n\nTap below to open Monthly Schedule directly:',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'monthly-schedule' },
    },
    {
      patterns: [
        'المحفوظات',
        'الاذكار المحفوظة',
        'الأذكار المحفوظة',
        'الادعية المحفوظة',
        'الأدعية المحفوظة',
        'saved adhkar',
        'saved duas',
        'worship bookmarks',
        'my saved prayers',
      ],
      id: 'tool:worship-saved-bookmarks',
      sectionAr: 'المحفوظات (الأذكار والأدعية والتسابيح)',
      sectionEn: 'Saved Adhkar, Duas & Tasbih',
      refAr: 'تصفية حسب الكل والأذكار والأدعية والتسابيح · نسخ ومشاركة واستماع · أوفلاين',
      refEn: 'Filter by All, Adhkar, Duas & Tasbih · Copy, Share & Audio · Offline',
      snippetAr:
        'قسم المحفوظات في واحة العبادة بموسوعة الزاهد يجمع كل الأذكار والأدعية والتسابيح التي حفظتها مع تاريخ الحفظ الهجري وأزرار الاستماع والنسخ والمشاركة الفورية.',
      snippetEn:
        'The Saved section in Al-Zahid’s Worship Sanctuary organizes all your bookmarked Adhkar, Duas, and Tasbih with Hijri save dates, audio playback, copy, and share.',
      replyAr:
        'تفضّل بفتح قسم «المحفوظات» في واحة العبادة بموسوعة الزاهد:\n\n🔖 يجمع كل الأذكار والأدعية والتسابيح التي حفظتها مصنّفة بوضوح (الكل · الأذكار · الأدعية · التسابيح).\n🔊 استماع صوتي ونسخ ومشاركة فورية لكل عنصر محفوظ مع تاريخ حفظه الهجري.\n\nاضغط على البطاقة أدناه لفتح المحفوظات:',
      replyEn:
        'Open your Saved Worship Bookmarks in Al-Zahid:\n\n🔖 Organizes all bookmarked Adhkar, Duas, and Tasbih with instant category filters.\n🔊 Includes audio playback, copy, share, and Hijri saved dates.\n\nTap below to open Saved Bookmarks:',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'saved-worship' },
    },
    {
      patterns: [
        'اذكار الصباح',
        'أذكار الصباح',
        'اذكار المساء',
        'أذكار المساء',
        'اذكار النوم',
        'أذكار النوم',
        'اذكار الاستيقاظ',
        'أذكار الاستيقاظ',
        'اذكار المسجد',
        'أذكار المسجد',
        'اذكار السفر',
        'أذكار السفر',
        'morning adhkar',
        'evening adhkar',
        'sleep adhkar',
        'daily adhkar',
      ],
      id: 'tool:worship-daily-adhkar',
      sectionAr: 'أذكار المسلم اليومية (الصباح والمساء والنوم والاستيقاظ)',
      sectionEn: 'Daily Muslim Adhkar (Morning, Evening, Sleep & Wake-Up)',
      refAr: 'عدّاد تفاعلي بصوت خرز · قراءة صوتية · تكبير الخط · حفظ في المحفوظات · ٩ لغات',
      refEn: 'Interactive Counter · Audio Playback · Font Scaling · Bookmarks · 9 Languages',
      snippetAr:
        'شاشة الأذكار اليومية المحدّثة في موسوعة الزاهد تضم أذكار الصباح والمساء والنوم والاستيقاظ والمسجد والسفر بالتشكيل الكامل والتوثيق الصحيح، مع عدّاد تفاعلي واستماع صوتي وحفظ مباشر في المحفوظات.',
      snippetEn:
        'Al-Zahid’s upgraded Daily Adhkar workspace presents verified Morning, Evening, Sleep, Wake-Up, Mosque & Travel remembrance cards with interactive counters, voice playback, font scaling, and bookmarks.',
      replyAr:
        'أهلاً بك في شاشة «أذكار المسلم اليومية» المحدّثة بموسوعة الزاهد (تعمل أوفلاين بالكامل وبـ ٩ لغات):\n\n☀️ تبويبات مباشرة لأذكار الصباح والمساء والنوم والاستيقاظ، بالإضافة إلى أذكار المسجد والسفر والربط المباشر بورد ما بعد الصلاة والأدعية القرآنية والنبوية.\n✅ بطاقة قراءة واضحة بالتشكيل والتوثيق مع عدّاد تفاعلي وانتقال تلقائي وتكبير الخط (A+) والاستماع الصوتي والحفظ في المحفوظات.\n\nاضغط على البطاقة أدناه لفتح الأذكار اليومية:',
      replyEn:
        'Welcome to Al-Zahid’s upgraded Daily Muslim Adhkar workspace (100% offline, 9 languages):\n\n☀️ Direct tabs for Morning, Evening, Sleep, and Waking Up Adhkar, plus Mosque, Travel, Post-Prayer Tasbih, and Quranic & Prophetic Duas.\n✅ Interactive counter with auto-advance, voice playback, font scaling (A+), sharing, and instant bookmarking.\n\nTap below to open Daily Adhkar:',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'adhkar-daily' },
    },
    {
      patterns: [
        'انت مين',
        'أنت مين',
        'مين انت',
        'مين أنت',
        'من انت',
        'من أنت',
        'انت ايه',
        'أنت إيه',
        'انت بتعمل ايه',
        'أنت بتعمل إيه',
        'تقدر تعمل ايه',
        'تقدر تساعدني في ايه',
        'تقدر تساعدني بايه',
        'عرفني بنفسك',
        'عرفني نفسك',
        'تبع مين',
        'انت تبع مين',
        'أنت تبع مين',
        'تبع شركة ايه',
        'تبع شركه ايه',
        'الشركة المصنعة',
        'الشركه المصنعه',
        'مين صممك',
        'مين اللي صممك',
        'من صممك',
        'مين طورك',
        'مين اللي طورك',
        'مين عملك',
        'مين اللي عملك',
        'مين صنعك',
        'من صنعك',
        'من برمجك',
        'مين برمجك',
        'مين المهندس',
        'المهندس المسؤول',
        'شركة تايجوس',
        'شركه تايجوس',
        'تايجوس',
        'شركة تايكوس',
        'شركه تايكوس',
        'تايكوس',
        'taygos',
        'taygos software',
        'who are you',
        'what are you',
        'what can you do',
        'introduce yourself',
        'who made you',
        'who designed you',
        'who built you',
        'which company',
        'what company',
        'who owns you',
        'who is your engineer',
        'who created rafiqi',
      ],
      id: 'tool:rafiqi-identity',
      sectionAr: 'رفيقي — رفيقك الذكي في موسوعة الزاهد الإسلامية',
      sectionEn: 'Rafiqi — Your Intelligent Companion in Al-Zahid Encyclopedia',
      refAr: 'موسوعة الزاهد الإسلامية الشاملة · تطوير شركة تايجوس للبرمجيات',
      refEn: 'Al-Zahid Comprehensive Islamic Encyclopedia · Developed by Taygos Software',
      snippetAr:
        'أنا «رفيقي»، المساعد الذكي الخاص بموسوعة الزاهد الإسلامية الشاملة (تطوير شركة تايجوس للبرمجيات لمؤسسها المهندس حسام بسيوني). أساعدك في القرآن والتفسير والحديث والفقه وبراهين اليقين والإعجاز العلمي وحاسبتي الزكاة والمواريث وفتح السور والراديو.',
      snippetEn:
        'I am Rafiqi, the intelligent companion of Al-Zahid Islamic Encyclopedia (developed by Taygos Software, founded by Engineer Hossam Bassiouni). I help you explore the Quran, Tafsir, Hadith, Fiqh, Yaqeen proofs, Zakah/Inheritance calculators, and live Radio.',
      replyAr:
        'أهلاً بك! أنا «رفيقي»، المساعد الذكي لموسوعة الزاهد الإسلامية الشاملة، من تطوير شركة تايجوس للبرمجيات لمؤسسها المهندس حسام بسيوني.\n\nيسعدني مساعدتك في أي سؤال أو بحث داخل الموسوعة:\n• القرآن الكريم وتفسير الآيات وفتح أي سورة للقراءة أو الاستماع\n• الحديث النبوي والسيرة وقصص الأنبياء والأذكار اليومية\n• الفقه والفتاوى وبراهين اليقين والإعجاز العلمي\n• حاسبة الزكاة والمواريث، والراديو الإسلامي والتلاوات النادرة\n\nاسألني أي سؤال أو اطلب فتح أي قسم وسأكون معك فوراً.',
      replyEn:
        'Welcome! I am Rafiqi, the intelligent companion of Al-Zahid Comprehensive Islamic Encyclopedia, developed by Taygos Software (founded by Engineer Hossam Bassiouni).\n\nI can help you across the entire encyclopedia:\n• Holy Quran, Tafsir, and opening any Surah to read or listen\n• Authentic Hadith, Seerah, Prophets’ stories, and Daily Adhkar\n• Fiqh, Fatwas, Yaqeen rational proofs, and Scientific Miracles\n• Zakah & Inheritance calculators, Islamic Radio, and Rare Recitations\n\nAsk me anything or tell me which section you would like to open.',
      route: { view: 'home' },
    },
    {
      patterns: [
        'ختمة جماعية',
        'ختمه جماعيه',
        'الختمة الجماعية',
        'الختمه الجماعيه',
        'ختمة بالرابط',
        'ختمه بالرابط',
        'ختمة مشتركة',
        'ختمه مشتركه',
        'ختمة صدقة جارية',
        'ختمه صدقه جاريه',
        'توزيع الاجزاء',
        'توزيع الأجزاء',
        'group khatmah',
        'shared khatmah',
        'khatmah link',
      ],
      id: 'tool:group-khatmah',
      sectionAr: 'الختمة الجماعية بالرابط (٣٠ جزءاً)',
      sectionEn: 'Live 30-Juz Group Khatmah by Link',
      refAr: 'مزامنة فورية · ٣٠ جزءاً · انتقال مباشر للمصحف · مشاركة واتساب وفيسبوك',
      refEn: 'Real-time Sync · 30 Juz · Direct Mushaf Jump · WhatsApp & Facebook Sharing',
      snippetAr:
        'أنشئ ختمة جماعية للقرآن الكريم لأسرتك أو أصدقائك أو كصدقة جارية على روح متوفى في ثوانٍ، وشارك رابطها المباشر ليحجز كل مشارك جزءه ويفتحه فوراً في المصحف الشريف مع عداد إنجاز حي من ٣٠ جزءاً.',
      snippetEn:
        'Create a live 30-Juz Group Khatmah for family, friends, or Sadaqah Jariyah in seconds, share its direct link so every participant reserves a Juz and opens it straight in the Holy Mushaf with live progress tracking.',
      replyAr:
        'يمكنك الآن إنشاء «ختمة جماعية بالرابط» (٣٠ جزءاً بالمزامنة الفورية) لأسرتك أو أصدقائك أو كصدقة جارية ومشاركة رابطها مباشرة على واتساب وفيسبوك — اضغط على البطاقة أدناه لفتح الختمة الجماعية:',
      replyEn:
        'You can launch a live 30-Juz Group Khatmah by Link for family, friends, or Sadaqah Jariyah and share it directly on WhatsApp or Facebook — tap below to open it:',
      route: { view: 'group_khatmah' },
    },
    {
      patterns: [
        'فيديوهات قصص الانبياء',
        'فيديوهات قصص الأنبياء',
        'فيديوهات الانبياء',
        'فيديوهات الأنبياء',
        'كرتون قصص الانبياء',
        'كرتون قصص الأنبياء',
        'قصص الانبياء بالصلصال',
        'قصص الأنبياء بالصلصال',
        'قصص الانبياء صلصال',
        'سينما براعم',
        'prophet videos',
        'prophet cartoons',
        'claymation prophets',
        'vidéos prophètes',
        'profetenvideos',
        'propheten videos',
        'peygamber videoları',
        'video kisah nabi',
        'video profeti',
      ],
      id: 'tool:kids-prophet-videos',
      sectionAr: 'حلقات قصص الأنبياء بالصلصال (٢٣ حلقة مرتّبة)',
      sectionEn: 'Prophet Stories — Classic Claymation Episodes (23 Episodes)',
      refAr: 'براعم الزاهد · حلقات الزمن الجميل · ٢٣ حلقة من سيدنا آدم إلى سيدنا محمد ﷺ',
      refEn: 'Al-Zahid Buds · Ramadan Classics · 23 Episodes from Adam (AS) to Muhammad ﷺ',
      snippetAr: 'جميع حلقات مسلسل قصص الأنبياء بالصلصال مراجعة الأزهر الشريف، مرتبة برقم الحلقة واسم النبي وتعمل مباشرة داخل الصفحة مع ملء الشاشة بالعرض وملخص تربوي بكل اللغات.',
      snippetEn: 'Complete chronological Claymation Prophet Story episodes playing directly inline with landscape fullscreen and kid-friendly translated story summaries & morals.',
      replyAr: 'افتح قسم «حلقات الزمن الجميل» ← «حلقات قصص الأنبياء» داخل «براعم الزاهد» — فيه ٢٣ حلقة مرتبة من سيدنا آدم إلى سيدنا محمد ﷺ تعمل مباشرة داخل الصفحة مع ملخص مترجم تحت كل حلقة:',
      replyEn: 'Open Ramadan Classics → Prophet Story Episodes inside Al-Zahid Buds — 23 chronological claymation episodes from Prophet Adam (AS) to Prophet Muhammad ﷺ with translated summaries:',
      replyByLocale: {
        es: 'Abre «Clásicos de Ramadán → Episodios de Profetas» en Brotes de Al-Zahid: 23 episodios cronológicos con resúmenes traducidos:',
        fr: 'Ouvrez « Classiques du Ramadan → Épisodes des Prophètes » dans Bourgeons d’Al-Zahid : 23 épisodes chronologiques avec résumés traduits :',
        nl: 'Open Ramadan Klassiekers → Profeten-afleveringen in Al-Zahid Kinderwereld: 23 chronologische afleveringen met vertaalde samenvattingen:',
        de: 'Öffne Ramadan-Klassiker → Propheten-Folgen in Al-Zahid Knospenwelt: 23 chronologische Folgen mit übersetzter Zusammenfassung:',
        tr: 'Al-Zahid Filizleri içindeki Ramazan Klasikleri → Peygamber Kıssaları bölümünü açın: 23 kronolojik bölüm ve Türkçe özetler:',
        id: 'Buka Klasik Ramadan → Episode Kisah Nabi di Dunia Tunas Al-Zahid: 23 episode berurutan dengan ringkasan bahasa Indonesia:',
        it: 'Apri Classici del Ramadan → Episodi dei Profeti in Mondo Germogli Al-Zahid: 23 episodi cronologici con riassunti in italiano:',
      },
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'videos' },
    },
    {
      patterns: [
        'نوادر الحفلات',
        'حفلات نادرة',
        'حفلات نادره',
        'تلاوات نادرة',
        'تلاوات نادره',
        'حفلات عبد الباسط',
        'حفلة عبد الباسط',
        'مصطفى اسماعيل',
        'مصطفى إسماعيل',
        'محمد رفعت',
        'احمد نعينع',
        'أحمد نعينع',
        'الشحات انور',
        'الشحات أنور',
        'ابو العينين شعيشع',
        'أبو العينين شعيشع',
        'اسطوانات فيليبس',
        'محمد الليثي',
        'محمود علي البنا',
        'rare concerts',
        'rare recitations',
        'vintage quran',
        'abdul basit live',
        'mustafa ismail',
        'muhammad rifaat',
        'concerts rares',
        'nadir tilavetler',
        'rekaman langka',
      ],
      id: 'tool:rare-concerts',
      sectionAr: 'مكتبة نوادر الحفلات والتسجيلات التاريخية (١٩٣٠–١٩٩٩)',
      sectionEn: 'Authentic Rare Live Concerts & Vintage Broadcast Archive (1930–1999)',
      refAr: 'موسوعة التلاوات النادرة · عبد الباسط، رفعت، مصطفى إسماعيل، المنشاوي، البنا، شعيشع، نعينع، الشحات أنور، الليثي',
      refEn: 'Rare Recitations · Golden-Age Live Concerts & Original Philips Vintage Recordings',
      snippetAr: 'حفلات خارجية حية وتسجيلات الأسطوانات الأصلية لعمالقة المدرسة المصرية — منفصلة تماماً عن المصحف الإذاعي العادي، مع الحفظ التلقائي أوفلاين ومؤقت النوم.',
      snippetEn: 'Authentic live concerts and vintage broadcasts by Egypt’s Golden-Age masters, completely separate from the standard Mushaf, with auto-offline caching and sleep timer.',
      replyAr: 'افتح مكتبة «نوادر الحفلات» الحقيقية — فيها حفلات خارجية وتسجيلات أسطوانات أصلية للشيخ عبد الباسط، محمد رفعت، مصطفى إسماعيل، المنشاوي، البنا، شعيشع، أحمد نعينع، الشحات أنور، والليثي:',
      replyEn: 'Open the authentic Rare Concerts archive — real historic live concerts and vintage broadcasts by Abdul Basit, Rifaat, Mustafa Ismail, Al-Minshawi, Al-Banna, Shuaisha, Nuinaa, and more:',
      replyByLocale: {
        fr: 'Ouvrez les Concerts Rares historiques : enregistrements authentiques d’Abdul Basit, Rifaat, Mustafa Ismail, Al-Minshawi et leurs pairs :',
        nl: 'Open het archief Zeldzame Concerten met authentieke historische live-opnames van grote Koran-meesters:',
        de: 'Öffne das Archiv Seltene Konzerte mit authentischen historischen Live-Aufnahmen der großen ägyptischen Rezitatoren:',
        tr: 'Gerçek Nadir Canlı Tilavetler arşivini açın: Abdülbasit, Rıfat, Mustafa İsmail, Minşavi ve altın çağın büyük hafızları:',
        id: 'Buka arsip Rekaman Langka & Konser Bersejarah dari para qari legendaris Mesir:',
        it: 'Apri l’archivio Concerti Rari con autentiche registrazioni storiche dei grandi maestri egiziani:',
      },
      route: { view: 'encyclopedia', slug: 'audio', branchId: 'rare-concerts' },
    },
    {
      patterns: [
        'محمد جبريل',
        'ادعية محمد جبريل',
        'أدعية محمد جبريل',
        'دعاء محمد جبريل',
        'دعاء ليلة القدر',
        'دعاء ختم القران',
        'دعاء ختم القرآن',
        'ادعية ختم القران',
        'ابتهالات رمضان',
        '٣٠ ابتهال رمضان',
        '30 ابتهال رمضان',
        'ليالي رمضان',
        'تواشيح رمضان',
        'muhammad jibril',
        'jibril dua',
        'khatm dua',
        'khatm al quran dua',
        'ramadan ibtihalat',
        '30 ramadan nights',
        'doua khatm',
        'hatim duası',
        'doa khatam quran',
      ],
      id: 'tool:jibril-ramadan-ibtihalat',
      sectionAr: '٣٠ ليالي رمضان · موسوعة أدعية محمد جبريل · أدعية ختم القرآن',
      sectionEn: '30 Ramadan Nights Ibtihalat · Sheikh Muhammad Jibril Duas · Khatm al-Quran Duas',
      refAr: 'الابتهالات والأدعية · أدعية مسجد عمرو بن العاص والتسعينات + ٣٠ ابتهالاً رمضانياً + أدعية ختم القرآن',
      refEn: 'Ibtihalat & Duas · Classic 1990s Jibril Qunoot, 30 Ramadan Nights & Makkah/Madinah Khatm Duas',
      snippetAr: 'مكتبة روحانية متكاملة تضم أدعية الشيخ محمد جبريل الشهيرة من التسعينات ومسجد عمرو بن العاص، و٣٠ ابتهالاً وتوشيحاً لليالي رمضان كاملة، وأدعية ختم القرآن للسديس والحذيفي وكبار القراء.',
      snippetEn: 'Complete spiritual audio collection featuring Sheikh Muhammad Jibril’s iconic 1990s Laylatul Qadr duas, 30 Ramadan Nights ibtihalat, and Khatm al-Quran duas from Makkah & Madinah.',
      replyAr: 'افتح استوديو «ابتهالات وأدعية» الآن — يضم موسوعة أدعية الشيخ محمد جبريل الشهيرة، و٣٠ ابتهالاً مرتّبة لليالي رمضان، وأدعية ختم القرآن لكبار القراء، مع الحفظ التلقائي أوفلاين:',
      replyEn: 'Open the expanded Ibtihalat & Duas Studio — featuring Sheikh Muhammad Jibril’s classic duas, 30 Ramadan Nights Ibtihalat, and Khatm al-Quran duas with automatic offline caching:',
      replyByLocale: {
        fr: 'Ouvrez le studio Ibtihalat & Douas : les douas de Cheikh Muhammad Jibril, 30 nuits de Ramadan et les douas du Khatm al-Quran :',
        nl: 'Open de Ibtihalat & Dua Studio met de smeekbeden van Sheikh Muhammad Jibril, 30 Ramadannachten en Khatm al-Quran:',
        de: 'Öffne das Ibtihalat & Dua Studio mit den Bittgebeten von Scheich Muhammad Jibril, 30 Ramadan-Nächten und Khatm-Duas:',
        tr: 'İbtihal & Dua Stüdyosunu açın: Şeyh Muhammed Cibril duaları, 30 Ramazan gecesi ibtihalleri ve Hatim duaları:',
        id: 'Buka Studio Ibtihal & Doa: koleksi doa Syekh Muhammad Jibril, 30 Malam Ramadan, dan doa Khatam Al-Qur’an:',
        it: 'Apri lo Studio Ibtihalat & Dua con le suppliche di Sheikh Muhammad Jibril, 30 Notti di Ramadan e Dua del Khatm:',
      },
      route: { view: 'encyclopedia', slug: 'audio', branchId: 'ibtihalat' },
    },
    {
      patterns: [
        'التحميل التلقائي',
        'الحفظ التلقائي للصوت',
        'توفير باقة الانترنت',
        'توفير الباقة',
        'مسح الصوتيات المحفوظة',
        'حفظ الصوتيات عند الاستماع',
        'auto save audio',
        'auto cache audio',
        'offline audio setting',
        'clear cached audio',
        'save mobile data',
      ],
      id: 'tool:auto-cache-audio',
      sectionAr: 'الحفظ التلقائي للصوتيات عند الاستماع (توفير الباقة)',
      sectionEn: 'Auto-Save Audio on Listen (Offline & Data Saver Setting)',
      refAr: 'الصفحة الشخصية · تشغيل/إيقاف الحفظ التلقائي وإدارة مساحة الصوتيات المحفوظة',
      refEn: 'Profile Settings · Toggle Auto-Save Audio & Clear Cached Files',
      snippetAr: 'أي تلاوة أو ابتهال أو دعاء تستمع إليه يُحفظ تلقائياً على جهازك لتشغيله لاحقاً بدون إنترنت وبدون استهلاك باقة — ويمكنك إيقاف الميزة أو تفريغ المساحة في أي لحظة من صفحتك الشخصية.',
      snippetEn: 'Every audio recitation, rare concert, or dua you listen to automatically saves for offline replay with zero extra data—toggle it ON/OFF or clear storage anytime in your Profile.',
      replyAr: 'يمكنك التحكم في ميزة «الحفظ التلقائي للصوتيات عند الاستماع» (تشغيل/إيقاف أو مسح الصوتيات لتوفير المساحة) من صفحتك الشخصية مباشرة:',
      replyEn: 'Manage the "Auto-Save Audio on Listen" setting (toggle ON/OFF or clear cached audio to free device storage) right from your Profile page:',
      replyByLocale: {
        fr: 'Gérez l’enregistrement automatique hors ligne de l’audio directement depuis votre profil :',
        nl: 'Beheer automatisch offline opslaan van audio direct vanuit je profiel:',
        de: 'Verwalte das automatische Offline-Speichern von Audio direkt in deinem Profil:',
        tr: 'Dinlerken otomatik ses kaydetme ayarını profil sayfandan kolayca yönetebilirsin:',
        id: 'Atur fitur Simpan Audio Otomatis saat diputar langsung dari halaman Profil:',
        it: 'Gestisci il salvataggio automatico offline dell’audio direttamente dal tuo profilo:',
      },
      route: { view: 'account', tab: 'profile' },
    },
    {
      patterns: [
        'شجرة العائلة',
        'شجرة العائله',
        'شجرة عائلتي',
        'دعوة عائلتي',
        'دعوة ابنائي',
        'دعوة اولادي',
        'رابط دعوة',
        'التواصل مع عائلتي',
        'دردشة العائلة',
        'عالم جدو الزاهد',
        'family tree',
        'invite family',
        'private family chat',
        'arbre familial',
        'familiestamboom',
        'stammbaum',
        'aile agaci',
        'pohon keluarga',
        'albero familiare',
      ],
      id: 'tool:family-tree',
      sectionAr: 'شجرة العائلة والتواصل الخاص',
      sectionEn: 'Family Tree & Private Family Chat',
      refAr: 'الحساب الشخصي · شجرة العائلة، روابط الدعوة الذكية حسب العمر، نجوم البراعم، والدردشة العائلية الخاصة ١٠٠٪',
      refEn: 'Account · Interactive Family Tree, Age-Smart Invite Links, Kids Stars & Private Family Chat',
      snippetAr: 'أضف والديك وأبناءك وأقاربك، وأرسل لكل فرد رابط دعوة ذكي يرحّب به باسمك ويفتح له القسم المناسب لعمره مع تحكم كامل للأهل ودردشة عائلية خاصة منفصلة تماماً عن المجتمع العام.',
      snippetEn: 'Add parents, children, and relatives, share personalized age-smart invite links, track Kids Stars, customize allowed sections, and chat privately with your family.',
      replyAr: 'افتح «شجرة العائلة والتواصل مع عائلتي» مباشرة من صفحتك الشخصية لإنشاء شجرتك وتوليد روابط الدعوة الذكية لكل عمر:',
      replyEn: 'Open your Interactive Family Tree & Private Family Chat right from your Account page to add relatives and create age-smart invite links:',
      replyByLocale: {
        fr: 'Ouvrez votre Arbre Familial et Chat Privé depuis votre espace compte pour inviter vos proches selon leur âge :',
        nl: 'Open je Familiestamboom en Privé Familiechat om familieleden toe te voegen met slimme links per leeftijd:',
        de: 'Öffne deinen Familienstammbaum und den privaten Familienchat, um Verwandte altersgerecht einzuladen:',
        tr: 'Aile Ağacını ve Özel Aile Sohbetini açarak her yaşa uygun akıllı davet bağlantıları oluştur:',
        id: 'Buka Pohon Keluarga & Obrolan Pribadi untuk mengundang kerabat dengan tautan ramah usia:',
        it: 'Apri il tuo Albero Familiare e la Chat Privata per invitare i tuoi cari con link adatti a ogni età:',
      },
      route: { view: 'account', tab: 'family' },
    },
    {
      patterns: [
        'وضع السيارة',
        'وضع القيادة',
        'تشغيل في السيارة',
        'القيادة',
        'سواقة',
        'driving mode',
        'car mode',
        'car audio',
        'mode voiture',
        'automodus',
        'fahrmodus',
        'surus modu',
        'mode berkendara',
        'modalita guida',
      ],
      id: 'tool:driving-audio-mode',
      sectionAr: 'وضع السيارة والقيادة الصوتي',
      sectionEn: 'Car & Driving Audio Mode',
      refAr: 'الصوتيات · مشغّل شاشة كاملة بأزرار كبيرة واضحة ومؤقت نوم للقيادة الآمنة',
      refEn: 'Audio · Distraction-Free Full-Screen Player with Oversized Touch Controls & Sleep Timer',
      snippetAr: 'شاشة صوتية داكنة عالية التباين بأزرار كبيرة للتشغيل والتنقل بين النوادر والابتهالات وقائمتك المفضّلة بأمان كامل أثناء القيادة.',
      snippetEn: 'High-contrast full-screen driving player with oversized controls to switch between your playlist, rare concerts, and ibtihalat safely.',
      replyAr: 'افتح قسم الصوتيات واضغط على زر «وضع السيارة» في أعلى المشغّل للاستماع الآمن بأزرار كبيرة ومؤقت نوم:',
      replyEn: 'Open the Audio library and tap "Driving Mode" at the top of the player for a distraction-free car listening experience:',
      replyByLocale: {
        fr: 'Ouvrez la médiathèque audio et appuyez sur « Mode Voiture » pour une écoute sécurisée :',
        nl: 'Open de audiobibliotheek en tik op "Automodus" voor veilig luisteren onderweg:',
        de: 'Öffne die Audiothek und tippe auf „Fahrmodus“ für sicheres Hören im Auto:',
        tr: 'Ses kütüphanesini aç ve güvenli sürüş için üstteki "Sürüş Modu" düğmesine dokun:',
        id: 'Buka perpustakaan audio dan ketuk "Mode Berkendara" untuk mendengarkan dengan aman:',
        it: 'Apri la libreria audio e tocca "Modalità Guida" per ascoltare in sicurezza:',
      },
      route: { view: 'encyclopedia', slug: 'audio', branchId: 'rare-concerts' },
    },
    {
      patterns: [
        'قائمتي المفضلة',
        'قائمتي الصوتية',
        'قائمة التشغيل',
        'المفضلة الصوتية',
        'my playlist',
        'audio playlist',
        'favorite recitations',
        'ma playlist',
        'mijn afspeellijst',
        'meine wiedergabeliste',
        'calma listem',
        'daftar putar saya',
        'la mia playlist',
      ],
      id: 'tool:custom-audio-playlist',
      sectionAr: 'قائمتي الصوتية المفضّلة',
      sectionEn: 'My Custom Audio Playlist',
      refAr: 'الصوتيات · اجمع نوادرك المفضلة وابتهالات رمضان وأدعية الشيخ محمد جبريل في قائمة واحدة متواصلة',
      refEn: 'Audio · Combine Your Favorite Rare Concerts, Ramadan Ibtihalat & Duas into One Continuous Playlist',
      snippetAr: 'اضغط على أيقونة النجمة ★ بجانب أي تلاوة نادرة أو ابتهال أو دعاء لإضافته فوراً إلى «قائمتي المفضّلة» وتشغيلها متواصلة حتى في وضع السيارة.',
      snippetEn: 'Tap the star ★ on any rare concert, Ramadan ibtihal, or dua to add it to your custom playlist and play continuously—even in Driving Mode.',
      replyAr: 'افتح مكتبة التلاوات النادرة أو الابتهالات واضغط على زر «قائمتي» لتشغيل مقاطعك المختارة بتسلسل متواصل:',
      replyEn: 'Open Rare Concerts or Ibtihalat & Duas and tap "My Playlist" to listen to your starred favorites continuously:',
      replyByLocale: {
        fr: 'Ouvrez la médiathèque et appuyez sur « Ma Playlist » pour écouter vos favoris en continu :',
        nl: 'Open de audiobibliotheek en tik op "Mijn lijst" om je favorieten achter elkaar af te spelen:',
        de: 'Öffne die Audiothek und tippe auf „Meine Liste“, um deine Favoriten fortlaufend zu hören:',
        tr: 'Ses kütüphanesini aç ve favorilerini kesintisiz dinlemek için "Listem" düğmesine dokun:',
        id: 'Buka perpustakaan audio dan ketuk "Daftar Saya" untuk memutar favorit Anda berurutan:',
        it: 'Apri la libreria audio e tocca "La mia lista" per ascoltare i tuoi preferiti di seguito:',
      },
      route: { view: 'encyclopedia', slug: 'audio', branchId: 'rare-concerts' },
    },
    {
      patterns: [
        'تحدي الكلمة المخفية',
        'تحدي الكلمه المخفيه',
        'الكلمة المخفية',
        'تسميع بالكلمة المخفية',
        'المدرب',
        'مدرب الحفظ',
        'اختبار الحفظ',
        'hidden word',
        'word challenge',
        'memorization trainer',
        'mot caché',
        'verborgen woord',
        'verstecktes wort',
        'gizli kelime',
        'kata tersembunyi',
        'parola nascosta',
      ],
      id: 'tool:hidden-word-hifz',
      sectionAr: 'مدرّب الحفظ والتكرار والتسميع الصوتي',
      sectionEn: 'Quran Hifz, Repetition & Voice Recitation Trainer',
      refAr: 'موسوعة القرآن الكريم · تسميع صوتي مجاني، إخفاء كلمات، و٤ اختيارات قرآنية بدقة فورية',
      refEn: 'Holy Quran · Free Voice Recitation Check, Word-Hide & 4-Choice Drills',
      snippetAr: 'احفظ وراجع أي سورة عبر «مدرّب الحفظ والتكرار والتسميع»: تسميع صوتي مجاني فوري، تكرار الآيات، إخفاء تدريجي للكلمات، و«تحدّي الكلمة المخفية» بـ ٤ اختيارات ونسبة دقة لحظية.',
      snippetEn: 'Memorize and test any Surah with free live voice recitation checking, verse repeat loops, progressive word-hide, and the 4-choice Hidden-Word Challenge.',
      replyAr: 'إليك «مدرّب الحفظ والتكرار والتسميع» في موسوعة القرآن الكريم — يدعم التسميع الصوتي المجاني المباشر، وتكرار الآيات، وتحدّي الكلمة المخفية لاختبار حفظك فوراً:',
      replyEn: 'Here is the Quran Hifz, Repetition & Voice Recitation Trainer with free voice checking, verse repeat loops, and the Hidden-Word Challenge:',
      replyByLocale: {
        fr: 'Voici l’entraîneur interactif de mémorisation du Coran avec le nouveau défi du mot caché :',
        nl: 'Hier is de interactieve Koran-memoriseertrainer met de nieuwe Verborgen Woord-uitdaging:',
        de: 'Hier ist der interaktive Koran-Auswendiglern-Trainer mit der neuen Verstecktes-Wort-Challenge:',
        tr: 'İşte yeni Gizli Kelime Meydan Okuması ile etkileşimli Kur’an Hıfz Eğitmeni:',
        id: 'Berikut Pelatih Hafalan Al-Qur’an interaktif dengan Tantangan Kata Tersembunyi yang baru:',
        it: 'Ecco il Trainer interattivo di memorizzazione del Corano con la nuova sfida della Parola Nascosta:',
      },
      route: { view: 'memorization' },
    },
    {
      patterns: [
        'حصاد الشهر',
        'بطاقة حصاد الشهر',
        'حصادي الشهري',
        'تقرير الشهر الايماني',
        'انجازاتي الشهرية',
        'monthly harvest',
        'spiritual harvest',
        'bilan mensuel',
        'maandoogst',
        'monatsbilanz',
        'aylık hasat',
        'panen bulanan',
        'bilancio mensile',
      ],
      id: 'tool:monthly-harvest',
      sectionAr: 'بطاقة حصاد الشهر الإيماني القابلة للمشاركة',
      sectionEn: 'Shareable Monthly Spiritual Harvest Card',
      refAr: 'مكتبتي · ملخص مصوّر عالي الدقة لإنجازك في القرآن والعبادات وفقه السنّة',
      refEn: 'My Library · High-Res Shareable Card of Your Monthly Quran, Habits & Fiqh Progress',
      snippetAr: 'تجمع تلقائياً إنجازاتك الشهرية من العادات الخمس والختمة وفقه السنّة والتدبّر في بطاقة بصرية فاخرة قابلة للحفظ والمشاركة بضغطة واحدة.',
      snippetEn: 'Automatically summarizes your Five Habits, Quran Khatmah, Fiqh chapters, and reflections into a high-resolution shareable image card.',
      replyAr: 'تجد «بطاقة حصاد الشهر الإيماني» جاهزة داخل «مكتبتي» — تجمع إنجازك الشهري تلقائياً مع زر تحميل ومشاركة فورية:',
      replyEn: 'Your Shareable Monthly Spiritual Harvest Card is ready inside My Library — download or share it with one tap:',
      replyByLocale: {
        fr: 'Votre carte Bilan Spirituel Mensuel partageable vous attend dans Ma Bibliothèque :',
        nl: 'Je deelbare Maandelijks Spiritueel Overzicht staat klaar in Mijn Bibliotheek:',
        de: 'Deine teilbare Monatliche Spirituelle Bilanz wartet in Meiner Bibliothek:',
        tr: 'Paylaşılabilir Aylık Manevi Hasat Kartın Kitaplığım bölümünde hazır:',
        id: 'Kartu Panen Ibadah Bulanan yang dapat dibagikan sudah siap di Perpustakaanku:',
        it: 'La tua scheda Bilancio Spirituale Mensile condivisibile è pronta nella Mia Biblioteca:',
      },
      route: { view: 'encyclopedia', slug: 'my-library' },
    },
    {
      patterns: [
        'المسافر والمغترب',
        'فقه المسافر',
        'فقه المغترب',
        'فتاوى المسافر',
        'الصلاة في الطائرة',
        'الصلاة في القطار',
        'صيام اوروبا',
        'صيام النهار الطويل',
        'الجيلاتين',
        'الاكل الحلال في اوروبا',
        'حلال في الغربة',
        'المسلمين في الغرب',
        'traveler fiqh',
        'muslims abroad',
        'prayer on plane',
        'gelatin halal',
        'voyageur musulman',
        'reiziger fiqh',
        'reisende fiqh',
        'yolcu fıkhı',
        'fikih musafir',
        'fiqh viaggiatore',
      ],
      id: 'tool:traveler-fiqh',
      sectionAr: 'دليل فقه المسافر والمغترب العملي',
      sectionEn: 'Practical Fiqh Guide for Travelers & Muslims Abroad',
      refAr: 'الفقه والشريعة · تبويب المسافر والمغترب (السفر، الطائرة، الصيام، الحلال، العمل والأسرة)',
      refEn: 'Fiqh & Shariah · Traveler & Abroad Tab (Flights, Long Fasting Days, Halal, Work & Family)',
      snippetAr: 'أحكام عملية ميسّرة للمسافر والمغترب في الصلاة بالطائرة والعمل، القصر والجمع، الصيام في البلاد ذات النهار الطويل، الجيلاتين واللحوم، الضرائب والزكاة بمرجعية الأزهر ودار الإفتاء والمجلس الأوروبي.',
      snippetEn: 'Verified practical rulings on praying during flights/work, shortening prayers, long-day fasting, halal food/gelatin, taxes & Zakah, and family life abroad.',
      replyAr: 'دليل «المسافر والمغترب» له تبويبه المستقل داخل «الفقه والشريعة» بأحكام عملية موثّقة للسفر والغربة:',
      replyEn: 'The Practical Guide for Travelers & Muslims Abroad has its own dedicated tab inside Fiqh & Shariah:',
      replyByLocale: {
        fr: 'Le Guide pratique du Voyageur et des Musulmans à l’étranger dispose de son onglet dédié sous Fiqh et Charia :',
        nl: 'De Praktische Gids voor Reizigers & Moslims in het Buitenland heeft een eigen tabblad onder Fiqh:',
        de: 'Der Praktische Leitfaden für Reisende & Muslime im Ausland hat einen eigenen Tab unter Fiqh:',
        tr: 'Yolcu ve Gurbetçiler İçin Pratik Fıkıh Rehberi, Fıkıh bölümünde kendi sekmesinde hazırdır:',
        id: 'Panduan Praktis Fikih Musafir & Rantau tersedia di tab khusus dalam bagian Fikih:',
        it: 'La Guida Pratica per Viaggiatori e Musulmani all’Estero ha una scheda dedicata nella sezione Fiqh:',
      },
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'traveler-fiqh' },
    },
    {
      patterns: [
        'اختبار فقه السنة',
        'اختبار فقه السنه',
        'مسابقة فقه السنة',
        'مسابقة فقه السنه',
        'اختبر نفسك في الفقه',
        'اختبار الفقه',
        'fiqh quiz',
        'fiqh al-sunnah quiz',
        'quiz fiqh',
        'fiqh-quiz',
        'fıkıh testi',
        'kuis fikih',
      ],
      id: 'tool:fiqh-quiz',
      sectionAr: 'اختبار ومسابقة فقه السنّة التفاعلي',
      sectionEn: 'Interactive Fiqh al-Sunnah Quiz',
      sectionByLocale: {
        ar: nfReply.quizTitle,
        en: nfReply.quizTitle,
        fr: nfReply.quizTitle,
        nl: nfReply.quizTitle,
        de: nfReply.quizTitle,
        tr: nfReply.quizTitle,
        id: nfReply.quizTitle,
        it: nfReply.quizTitle,
      },
      refAr: 'فقه السنّة · ١٥ سؤالاً عملياً مع الدليل الفوري من القرآن والسنّة',
      refEn: 'Fiqh al-Sunnah · 15 Practical Questions with Instant Quran & Hadith Proofs',
      snippetAr: 'اختبر معلوماتك الفقهية في الطهارة والصلاة والزكاة والصيام والأسرة والمعاملات مع تصحيح فوري بالدليل الشرعي وحفظ لأعلى نتيجة أوفلاين.',
      snippetEn: 'Test your practical Fiqh knowledge across worship, family, and transactions with instant scriptural proofs and offline score tracking.',
      replyAr: 'إليك «اختبار فقه السنّة» التفاعلي مباشرة (١٥ سؤالاً عملياً مع الدليل الفوري من الكتاب والسنّة وحفظ أفضل نتيجة أوفلاين):',
      replyEn: 'Here is the interactive Fiqh al-Sunnah Quiz (15 practical questions with instant Quran & Hadith proofs and offline score tracking):',
      replyByLocale: {
        fr: 'Voici le Quiz interactif Fiqh al-Sunnah (15 questions pratiques avec preuves du Coran et de la Sunnah, sauvegardé hors ligne) :',
        nl: 'Hier is de interactieve Fiqh al-Sunnah Quiz (15 praktische vragen met directe bewijzen uit Koran en Sunnah, offline opgeslagen):',
        de: 'Hier ist das interaktive Fiqh al-Sunnah Quiz (15 praktische Fragen mit sofortigen Koran- & Hadith-Belegen, offline gespeichert):',
        tr: 'İşte etkileşimli Fıkhü’s-Sünne Testi (Kur’an ve Sünnet delilleriyle 15 pratik soru, çevrimdışı skor kaydıyla):',
        id: 'Berikut Kuis Interaktif Fiqh as-Sunnah (15 soal praktis dengan dalil Al-Qur’an & Hadis serta skor tersimpan offline):',
        it: 'Ecco il Quiz interattivo di Fiqh al-Sunnah (15 domande pratiche con prove dal Corano e dalla Sunnah, salvato offline):',
      },
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-quiz' },
    },
    {
      patterns: [
        'فقه السنة',
        'فقه السنه',
        'السيد سابق',
        'موسوعة فقه السنة',
        'موسوعه فقه السنه',
        'كتاب الطهارة',
        'كتاب البيوع',
        'سجود السهو',
        'كفارة اليمين',
        'fiqh al-sunnah',
        'fiqh sunnah',
        'sayyid sabiq',
        'fıkhüs sünne',
        'fiqh as-sunnah',
      ],
      id: 'tool:fiqh-sunnah',
      sectionAr: 'موسوعة فقه السنّة الكاملة (٣ مجلدات)',
      sectionEn: 'Complete Fiqh al-Sunnah Encyclopedia (3 Volumes)',
      sectionByLocale: {
        ar: nfReply.fiqhBookTitle,
        en: nfReply.fiqhBookTitle,
        fr: nfReply.fiqhBookTitle,
        nl: nfReply.fiqhBookTitle,
        de: nfReply.fiqhBookTitle,
        tr: nfReply.fiqhBookTitle,
        id: nfReply.fiqhBookTitle,
        it: nfReply.fiqhBookTitle,
      },
      refAr: 'تبويب مستقل تحت الفقه والشريعة · فهرس منسدل للمجلدات والكتب والأبواب',
      refEn: 'Dedicated Tab under Fiqh & Shariah · Nested Collapsible Volumes, Books & Chapters',
      snippetAr: 'تصفح المجلدات الثلاثة و١٢ كتاباً بنظام القوائم المنسدلة، وافتح كل باب في صفحة قراءة مستقلة بالأدلة وأقوال المذاهب الأربعة مع اختبار تفاعلي.',
      snippetEn: 'Browse all 3 volumes and 12 books via nested collapsible menus, and open any chapter in a dedicated reading page with proofs and an interactive quiz.',
      replyAr: 'موسوعة «فقه السنّة» الكاملة لها تبويبها المستقل في أعلى «الفقه والشريعة» بفهرس منسدل للمجلدات والكتب وصفحة قراءة مستقلة لكل باب واختبار تفاعلي:',
      replyEn: 'The complete 3-volume Fiqh al-Sunnah encyclopedia now has its own dedicated tab under Fiqh & Shariah with nested collapsible indexes and full chapter reading pages:',
      replyByLocale: {
        fr: 'L’encyclopédie complète Fiqh al-Sunnah (3 volumes, 12 livres) dispose de son onglet dédié sous Fiqh avec un index déroulant et une page de lecture par chapitre :',
        nl: 'De complete Fiqh al-Sunnah encyclopedie (3 delen, 12 boeken) heeft een eigen tabblad onder Fiqh met uitklapbare inhoudsopgave en volledige leespagina per hoofdstuk:',
        de: 'Die vollständige Fiqh al-Sunnah Enzyklopädie (3 Bände, 12 Bücher) hat einen eigenen Tab unter Fiqh mit aufklappbarem Index und eigener Leseseite pro Kapitel:',
        tr: 'Tam Fıkhü’s-Sünne Ansiklopedisi (3 cilt, 12 kitap) Fıkıh bölümünde kendi sekmesi, açılır fihristi ve bağımsız bölüm okuma sayfasıyla hazırdır:',
        id: 'Ensiklopedia Fiqh as-Sunnah lengkap (3 jilid, 12 kitab) kini memiliki tab khusus di bawah Fikih dengan daftar isi lipat dan halaman baca khusus tiap bab:',
        it: 'L’enciclopedia completa Fiqh al-Sunnah (3 volumi, 12 libri) ha una scheda dedicata sotto Fiqh con indice espandibile e pagina di lettura per capitolo:',
      },
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' },
    },
    {
      patterns: [
        'حالة واتساب',
        'حاله واتساب',
        'حالات واتساب',
        'بطاقة اليوم',
        'بطاقة آية اليوم',
        'بطاقة اية اليوم',
        '9:16',
        'واتساب 9:16',
        'whatsapp status',
        'status card',
        'daily status',
        'statut whatsapp',
        'durum kartı',
        'status whatsapp',
        'stato whatsapp',
      ],
      id: 'tool:whatsapp-status-card',
      sectionAr: 'بطاقة آية وموعظة اليوم — حالة واتساب 9:16',
      sectionEn: 'Daily Verse & Reminder Card — 9:16 WhatsApp Status',
      sectionByLocale: {
        ar: nfReply.statusCardTitle,
        en: nfReply.statusCardTitle,
        fr: nfReply.statusCardTitle,
        nl: nfReply.statusCardTitle,
        de: nfReply.statusCardTitle,
        tr: nfReply.statusCardTitle,
        id: nfReply.statusCardTitle,
        it: nfReply.statusCardTitle,
      },
      refAr: 'استوديو الزاهد · تصميم عمودي فوري HD (1080×1920) جاهز للمشاركة',
      refEn: 'Al-Zahid Studio · Instant Vertical HD (1080×1920) Ready to Share',
      snippetAr: 'اختر آية اليوم أو حديث اليوم أو فائدة من فقه السنّة بثلاث ألوان هادئة، وحمّلها أو شاركها كحالة واتساب عمودية 9:16 بضغطة واحدة.',
      snippetEn: 'Pick Today’s Verse, Hadith, or Fiqh Gem in 3 serene themes and download or share as a crisp 9:16 vertical WhatsApp Status in one tap.',
      replyAr: 'إليك مولّد «بطاقة آية وموعظة اليوم» بحالة واتساب عمودية 9:16 في أعلى استوديو الزاهد للتنزيل والمشاركة الفورية:',
      replyEn: 'Here is the 9:16 Daily WhatsApp Status Card generator at the top of Al-Zahid Studio for instant HD download and sharing:',
      replyByLocale: {
        fr: 'Voici le générateur de carte quotidienne Statut WhatsApp 9:16 en haut du Studio Al-Zahid pour un téléchargement ou partage HD en un clic :',
        nl: 'Hier is de dagelijkse 9:16 WhatsApp Status kaartgenerator bovenaan Al-Zahid Studio voor direct HD downloaden en delen:',
        de: 'Hier ist der tägliche 9:16 WhatsApp-Status-Kartengenerator oben im Al-Zahid Studio zum sofortigen HD-Download und Teilen:',
        tr: 'İşte Al-Zahid Stüdyosu’nun üst kısmındaki günlük 9:16 WhatsApp Durum Kartı oluşturucu — tek dokunuşla HD indirin veya paylaşın:',
        id: 'Berikut pembuat Kartu Status WhatsApp 9:16 Harian di bagian atas Studio Al-Zahid untuk unduh dan bagikan HD sekali ketuk:',
        it: 'Ecco il generatore giornaliero di Card Stato WhatsApp 9:16 in cima allo Studio Al-Zahid per scaricare o condividere in HD con un tocco:',
      },
      route: { view: 'encyclopedia', slug: 'studio' },
    },
    {
      patterns: [
        'العادات الخمس',
        'العادات الإيمانية',
        'العادات الايمانية',
        'متتبع العادات',
        'مُتتبّع العادات',
        'عادات اليوم',
        'عاداتي الإيمانية',
        'عاداتي الايمانية',
        'جدول ٣٠ يوم',
        'جدول 30 يوم',
        'five habits',
        'daily habits',
        'worship habits',
        '5 habitudes',
        '5 gewoonten',
        '5 gewohnheiten',
        '5 alışkanlık',
        '5 kebiasaan',
        '5 abitudini',
      ],
      id: 'tool:five-habits',
      sectionAr: 'مُتتبّع العادات الإيمانية الخمس اليومية',
      sectionEn: 'Five Daily Worship Habits Tracker',
      sectionByLocale: {
        ar: nfReply.habitsTitle,
        en: nfReply.habitsTitle,
        fr: nfReply.habitsTitle,
        nl: nfReply.habitsTitle,
        de: nfReply.habitsTitle,
        tr: nfReply.habitsTitle,
        id: nfReply.habitsTitle,
        it: nfReply.habitsTitle,
      },
      refAr: 'مكتبتي · الصلوات، السنن، ورد القرآن، الأذكار، قيام الليل/الصدقة + تقويم ٣٠ يوماً',
      refEn: 'My Library · 5 Daily Worship Habits + 30-Day Calendar & Streak',
      snippetAr: 'تابع عاداتك الإيمانية الخمس يومياً مع خريطة التزام هادئة لآخر ٣٠ يوماً وعدّاد أيام الاستمرار، ومحفوظة تلقائياً في النسخة الاحتياطية.',
      snippetEn: 'Track your 5 core daily worship habits with a calm 30-day calendar strip and active streak counter, included automatically in offline backups.',
      replyAr: 'إليك «مُتتبّع العادات الإيمانية الخمس اليومية» داخل «مكتبتي» مع تقويم ٣٠ يوماً وعدّاد الاستمرار:',
      replyEn: 'Here is your Five Daily Worship Habits Tracker inside My Library with a calm 30-day calendar strip and streak counter:',
      replyByLocale: {
        fr: 'Voici votre Suivi des 5 Habitudes Quotidiennes dans Ma Bibliothèque, avec calendrier sur 30 jours et série active :',
        nl: 'Hier is uw 5 Dagelijkse Gewoonten-tracker in Mijn Bibliotheek met een rustige 30-dagenkalender en reeksteller:',
        de: 'Hier ist Ihr Tracker für die 5 täglichen Gewohnheiten in Meine Bibliothek mit 30-Tage-Kalender und Serien-Zähler:',
        tr: 'İşte Kitaplığım içindeki 5 Günlük İbadet Alışkanlığı Takipçisi (30 günlük takvim ve seri sayacıyla):',
        id: 'Berikut Pelacak 5 Kebiasaan Ibadah Harian Anda di Perpustakaan Saya lengkap dengan kalender 30 hari dan penghitung rentetan:',
        it: 'Ecco il Tracker delle 5 Abitudini Quotidiane nella Mia Biblioteca con calendario di 30 giorni e serie attiva:',
      },
      route: { view: 'encyclopedia', slug: 'my-library' },
    },
    {
      patterns: [
        'البحث الموضوعي',
        'شجرة موضوعات',
        'موضوعات القران',
        'موضوعات القرآن',
        'آيات الصبر',
        'ايات الصبر',
        'آيات الرزق',
        'ايات الرزق',
        'آيات السكينة',
        'ايات السكينة',
        'آيات بر الوالدين',
        'ايات بر الوالدين',
        'thematic quran',
        'thematic search',
        'quran themes',
        'verses by topic',
        'recherche thématique',
        'thematisch zoeken',
        'themensuche',
        'konulu arama',
        'pencarian tematis',
        'ricerca tematica',
      ],
      id: 'tool:quran-thematic',
      sectionAr: 'البحث الموضوعي في القرآن الكريم',
      sectionEn: 'Thematic Search Tree of the Holy Quran',
      sectionByLocale: {
        ar: nfReply.thematicTitle,
        en: nfReply.thematicTitle,
        fr: nfReply.thematicTitle,
        nl: nfReply.thematicTitle,
        de: nfReply.thematicTitle,
        tr: nfReply.thematicTitle,
        id: nfReply.thematicTitle,
        it: nfReply.thematicTitle,
      },
      refAr: 'موسوعة القرآن · ١٣ محوراً و٦١ آية منتقاة',
      refEn: 'Quran Encyclopedia · 13 Core Themes & Curated Verses',
      snippetAr: 'تصفح آيات القرآن حسب الموضوع (الصبر، السكينة، الرزق، بر الوالدين، التوكل، التوبة...) وانتقل مباشرة للآية في المصحف.',
      snippetEn: 'Explore verses by life theme (patience, peace, provision, parents, reliance, repentance) and jump straight to the Mushaf.',
      replyAr: 'إليك «البحث الموضوعي في القرآن الكريم» (شجرة موضوعات الآيات) داخل قسم القرآن الكريم للوصول السريع لآيات الصبر والرزق والسكينة وغيرها:',
      replyEn: 'Here is the Thematic Search Tree inside the Holy Quran section to browse verses by topic and jump straight to the Mushaf:',
      replyByLocale: {
        fr: 'Voici l’Arbre Thématique du Saint Coran pour explorer les versets par thème et ouvrir directement le Mushaf :',
        nl: 'Hier is de Thematische Koran-boom om verzen per thema te verkennen en direct naar de Mushaf te gaan:',
        de: 'Hier ist der Themenbaum des Edlen Korans, um Verse nach Themen zu erkunden und direkt zum Mushaf zu springen:',
        tr: 'İşte ayetleri konularına göre keşfetmek ve doğrudan Mushaf’a geçmek için Kur’an Konu Ağacı:',
        id: 'Berikut Pohon Tema Al-Qur’an untuk menjelajahi ayat berdasarkan tema dan langsung menuju Mushaf:',
        it: 'Ecco l’Albero Tematico del Nobile Corano per esplorare i versetti per tema e aprire subito il Mushaf:',
      },
      route: { view: 'encyclopedia', slug: 'quran', branchId: 'thematic' },
    },
    {
      patterns: [
        'دفتر الخواطر',
        'دفتر التدبر',
        'خواطر التدبر',
        'خواطري',
        'ملاحظات الايات',
        'ملاحظات الآيات',
        'tadabbur journal',
        'reflection journal',
        'my reflections',
        'journal de méditation',
        'reflectiedagboek',
        'reflexionstagebuch',
        'tefekkür günlüğü',
        'jurnal tadabbur',
        'diario di riflessione',
      ],
      id: 'tool:tadabbur-journal',
      sectionAr: 'دفتر الخواطر والتدبّر الشخصي',
      sectionEn: 'Personal Tadabbur & Reflection Journal',
      sectionByLocale: {
        ar: nfReply.journalTitle,
        en: nfReply.journalTitle,
        fr: nfReply.journalTitle,
        nl: nfReply.journalTitle,
        de: nfReply.journalTitle,
        tr: nfReply.journalTitle,
        id: nfReply.journalTitle,
        it: nfReply.journalTitle,
      },
      refAr: 'مكتبتي · مرتبط بآيات القرآن والأحاديث وفقه السنّة',
      refEn: 'My Library · Linked to Quran Verses, Hadiths & Fiqh',
      snippetAr: 'دوّن خواطرك الإيمانية بضغطة على زر «خاطرة» بجانب أي آية أو حديث أو مسألة فقهية وارجع إليها كلها مجتمعة في مكتبتك.',
      snippetEn: 'Record personal reflections on any Quran verse, Hadith, or Fiqh chapter and browse them all together inside My Library.',
      replyAr: 'يمكنك تدوين خواطرك الإيمانية مباشرة من زر «خاطرة» بجانب أي آية أو حديث أو مسألة في فقه السنّة، والرجوع لكل خواطرك مجتمعة في «دفتر الخواطر والتدبّر» داخل مكتبتك:',
      replyEn: 'Tap Reflect next to any Quran verse, Hadith, or Fiqh chapter — all your reflections are gathered offline inside your Personal Tadabbur Journal in My Library:',
      replyByLocale: {
        fr: 'Appuyez sur Méditer à côté de tout verset, hadith ou chapitre de Fiqh : toutes vos notes sont réunies hors ligne dans votre Journal de Méditation :',
        nl: 'Tik op Reflecteer naast elk vers, hadith of Fiqh-hoofdstuk — al uw notities worden offline verzameld in uw Reflectiedagboek:',
        de: 'Tippen Sie auf Reflexion neben jedem Vers, Hadith oder Fiqh-Kapitel — alle Notizen werden offline in Ihrem Reflexionstagebuch gesammelt:',
        tr: 'Herhangi bir ayet, hadis veya Fıkıh bölümünün yanındaki Tefekkür düğmesine dokunun — tüm notlarınız Kitaplığım’da çevrimdışı saklanır:',
        id: 'Ketuk Tadabbur di samping ayat, hadis, atau bab Fikih mana pun — semua catatan tersimpan offline di Jurnal Tadabbur Anda:',
        it: 'Tocca Rifletti accanto a qualsiasi versetto, hadith o capitolo di Fiqh: tutte le note sono salvate offline nel tuo Diario di Riflessione:',
      },
      route: { view: 'encyclopedia', slug: 'my-library' },
    },
    {
      patterns: [
        'مؤقت النوم',
        'مؤقّت النوم',
        'تلاوة قبل النوم',
        'ايقاف التلاوة تلقائيا',
        'إيقاف التلاوة تلقائيا',
        'sleep timer',
        'audio timer',
        'fade out',
        'minuterie',
        'slaaptimer',
        'schlaf-timer',
        'uyku zamanlayıcı',
        'timer tidur',
        'timer sonno',
      ],
      id: 'tool:sleep-timer',
      sectionAr: 'مؤقّت النوم الذكي للتلاوة الصوتية',
      sectionEn: 'Smart Audio Recitation Sleep Timer',
      refAr: 'المصحف الصوتي · ١٥ / ٣٠ / ٤٥ / ٦٠ د أو نهاية السورة',
      refEn: 'Quran Audio · 15 / 30 / 45 / 60 min or End of Surah',
      snippetAr: 'اضبط مؤقّت النوم من مشغّل التلاوة أو الشريط العائم ليخفض الصوت تدريجياً بنعومة خلال آخر ١٠ ثوانٍ ثم يتوقف تلقائياً.',
      snippetEn: 'Set a sleep timer in the Quran audio player or floating bar to gently fade out volume over the final 10 seconds and pause automatically.',
      replyAr: 'أضفنا «مؤقّت النوم الذكي» في مشغّل التلاوة والشريط الصوتي العائم: اختر ١٥ أو ٣٠ أو ٤٥ أو ٦٠ دقيقة أو «نهاية السورة»، فيخفض الصوت بنعومة تدريجية قبل الإيقاف التلقائي:',
      replyEn: 'The Smart Sleep Timer is built right into the Quran audio player and floating playback bar: pick 15, 30, 45, 60 min, or End of Surah with a smooth 10-second gentle fade-out:',
      route: { view: 'encyclopedia', slug: 'audio' },
    },
    {
      patterns: [
        'ختمة العائلة',
        'ختمه العائله',
        'حلقات العائلة',
        'حلقات العائله',
        'حلقة عائلية',
        'حلقه عائليه',
        'ختمة جماعية',
        'ختمه جماعيه',
        'كود دعوة',
        'كود الختمة',
        'دعوة واتساب',
        'family khatmah',
        'family circle',
        'family circles',
        'group khatmah',
        'invite code',
      ],
      id: 'tool:family-circles',
      sectionAr: 'حلقات العائلة والختمة المشتركة',
      sectionEn: 'Family Khatmah & Dhikr Circles',
      refAr: 'مجتمع الزاهد · ٣٠ جزءاً وكود دعوة واتساب',
      refEn: 'Al-Zahid Community · 30-Juz Grid & Invite Codes',
      snippetAr: 'أنشئ ختمة عائلية مشتركة (٣٠ جزءاً) أو تحدي ذكر أسبوعي وشارك كود الدعوة عبر واتساب أوفلاين.',
      snippetEn: 'Create a 30-Juz family Khatmah or weekly Dhikr challenge and share a WhatsApp invite code offline.',
      replyAr: 'في «مجتمع الزاهد ← حلقات العائلة» يمكنك إنشاء ختمة عائلية مشتركة (٣٠ جزءاً) أو تحدي ذكر أسبوعي مع أهلك وأصدقائك، وتوليد كود دعوة ورسالة واتساب جاهزة بضغطة واحدة:',
      replyEn: 'Inside Al-Zahid Community -> Family Circles you can create a 30-Juz Family Quran Khatmah or weekly Dhikr challenge and share a WhatsApp invite code in one tap:',
      route: { view: 'encyclopedia', slug: 'community', branchId: 'circles' },
    },
    {
      patterns: ['ختم القران', 'ختمة', 'ختمه', 'خطة ختم', 'ورد يومي', 'khatmah', 'khatma'],
      id: 'tool:khatmah',
      sectionAr: 'القرآن الكريم',
      sectionEn: 'Holy Quran',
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
      replyAr: 'تفضل حاسبة الزكاة الشرعية المستقلة المرتبطة ببلدك والجهة الشرعية المعتمدة (مع رابط مباشر سهل المشاركة):',
      replyEn: 'Here is the standalone Islamic Zakah calculator with a direct shareable link:',
      route: { view: 'zakah' },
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
      replyAr: 'تفضل حاسبة علم المواريث الشرعية المستقلة (الفرائض) برابط مباشر جاهز للمشاركة:',
      replyEn: 'Here is the standalone Islamic Inheritance Calculator with a direct shareable link:',
      route: { view: 'inheritance' },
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
      patterns: ['تلاوات نادره', 'تلاوات نادرة', 'عمالقة مصر', 'التلاوة المجودة', 'القران المجود', 'المصحف المجود', 'محمد رفعت', 'rare recitations'],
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
        'تفسير بالاسبانية',
        'تفسير بالإسبانية',
        'اللغة الاسبانية',
        'اللغه الاسبانيه',
        'اسباني',
        'إسباني',
        'تفسير بالفرنسية',
        'تفسير بالانجليزية',
        'تفسير بالتركية',
        'تفسير بالالمانية',
        'تفسير بالايطالية',
        'spanish',
        'español',
        'espanol',
        'translated tafsir',
        'tafsir translation',
      ],
      id: 'tool:multilingual-tafsir',
      sectionAr: 'التفسير وعلوم القرآن (٩ لغات)',
      sectionEn: 'Tafsir & Certified Translations (9 Languages)',
      refAr: 'التفاسير والترجمات المعتمدة بـ ٩ لغات (بما فيها الإسبانية)',
      refEn: 'Certified Quran Translations & Translated Tafsirs (9 Languages incl. Spanish)',
      snippetAr:
        'يدعم المصحف والتفسير الآن ٩ لغات عالمية (العربية، الإنجليزية، الإسبانية، الفرنسية، الهولندية، الألمانية، التركية، الإندونيسية، الإيطالية) مع عرض النص العربي وتحته الترجمة والتفسير المعتمد.',
      snippetEn:
        'Both the Quran reader and Tafsir panel support 9 certified languages (AR, EN, ES, FR, NL, DE, TR, ID, IT) showing Arabic script alongside certified translation and localized Tafsir.',
      replyAr: 'يمكنك اختيار أي لغة من اللغات الـ ٩ (بما فيها الإسبانية) مباشرة من قائمة الترجمة والتفسير داخل المصحف أو قسم التفسير:',
      replyEn: 'Choose any of the 9 certified languages (including Spanish) directly from the Translation & Tafsir selector:',
      replyByLocale: {
        es: 'Elige cualquiera de los 9 idiomas certificados (incluido el español) directamente en el lector del Corán y Tafsir:',
      },
      route: { view: 'encyclopedia', slug: 'tafsir' },
    },
    {
      patterns: [
        'رسالة حسام',
        'رساله حسام',
        'رسالة الزاهد',
        'رساله الزاهد',
        'مصطفى بسيوني',
        'مصطفي بسيوني',
        'حسام بسيوني',
        'المدينة الفاضلة',
        'المدينه الفاضله',
        'صاحب التطبيق',
        'مؤسس الزاهد',
        'مين عمل التطبيق',
        'مين مؤسس',
        'عن الزاهد',
        'قصة الزاهد',
        'قصه الزاهد',
        'صدقة جارية',
        'صدقه جاريه',
        'وقف لوجه الله',
        'mustafa basuony',
        'hossam basuony',
        'who made this app',
        'who founded al-zahid',
        'about al-zahid',
        'founder letter',
        'founder message',
        'carta del fundador',
      ],
      id: 'tool:founder-message',
      sectionAr: 'رسالة المؤسس حسام بسيوني (الزاهد) والإهداء',
      sectionEn: 'Founder & Mission — Hossam Basuony (Al-Zahid)',
      refAr: 'وقفٌ لوجه الله الكريم وصدقةٌ جاريةٌ عن والده الراحل مصطفى بسيوني وعن كل من ساهم فيه أو انتفع به',
      refEn: 'Endowment (Waqf) & Ongoing Charity for the Late Mustafa Basuony and All Contributors',
      snippetAr:
        'موسوعة «الزاهد» أعدّها وأسّسها حسام بسيوني (الزاهد) كوقفٍ لوجه الله الكريم وصدقةٍ جاريةٍ عن والده الراحل مصطفى بسيوني رحمه الله وعن كل من ساهم فيه أو انتفع به. ومن كلماته الخالدة في رسالته: «فإن كان أبي قد زرع الحلم، فأنا أحاول أن أسقيه، وأنتم جميعاً قادرون على أن تجعلوا منه شجرةً يستظل بها من يأتي بعدنا.»',
      snippetEn:
        'Al-Zahid was founded by Hossam Basuony (Al-Zahid) as a purely non-profit endowment (Waqf) and ongoing charity (Sadaqah Jariyah) dedicated to his late father Mustafa Basuony and everyone who contributes to or benefits from it: "If my father planted the dream, I am trying to water it, and all of you can turn it into a tree that shades those who come after us."',
      replyAr:
        'موسوعة «الزاهد» أسّسها حسام بسيوني (الزاهد) كوقفٍ لوجه الله الكريم وصدقةٍ جاريةٍ عن والده الراحل مصطفى بسيوني رحمه الله وعن كل من ساهم فيها أو انتفع بها.\n«فإن كان أبي قد زرع الحلم، فأنا أحاول أن أسقيه، وأنتم جميعاً قادرون على أن تجعلوا منه شجرةً يستظل بها من يأتي بعدنا.»\nيمكنك فتح رسالة المؤسس كاملة بملء الشاشة مباشرةً من الزر بالأسفل:',
      replyEn:
        'Al-Zahid was founded by Hossam Basuony (Al-Zahid) as an ongoing charity (Sadaqah Jariyah) dedicated to his late father Mustafa Basuony and everyone who contributes to or benefits from it. You can open the full Founder’s Letter directly below:',
      replyByLocale: {
        es: 'Al-Zahid fue fundado por Hossam Basuony (Al-Zahid) como caridad continua (Sadaqah Jariyah) dedicada a su difunto padre Mustafa Basuony y a todos los que se benefician de él. Abre la carta completa del fundador abajo:',
      },
      route: { view: 'home' },
    },
    {
      patterns: [
        'مقارنة العلماء',
        'مقارنه العلماء',
        'مقارنة الآراء',
        'مقارنه الاراء',
        'قارن بين العلماء',
        'مقارنة كبار العلماء',
        'compare scholars',
        'scholar comparison',
        'comparar sabios',
      ],
      id: 'tool:scholars-comparison',
      sectionAr: 'مقارنة الآراء والمنهج بين كبار العلماء',
      sectionEn: 'Grand Scholars Side-by-Side Comparison',
      refAr: 'مكتبة كبار العلماء · قارن ٢ إلى ٣ من كبار العلماء جنباً إلى جنب',
      refEn: 'Grand Scholars Library · Compare 2–3 Scholars Side-by-Side',
      snippetAr:
        'اختر من بين ٦ محاور علمية (العقيدة والوسطية، الفقه المقارن والمقاصد، التزكية والأخلاق، التفسير والإعجاز، السنّة والسيرة، الأسرة والمجتمع) وقارن بين أي ٢ أو ٣ من كبار العلماء الـ ١٣ جنباً إلى جنب مع الأدلة والضوابط الأزهرية.',
      snippetEn:
        'Select from 6 scholarly themes and compare any 2 or 3 of the 13 Grand Scholars side by side with Quran/Hadith proofs, key rulings, Al-Azhar verification, and direct links to full chapters.',
      replyAr: 'أداة «مقارنة الآراء والمنهج» جاهزة داخل «مكتبة كبار العلماء»! افتح المكتبة واضغط تبويب «مقارنة الآراء والمنهج» لتقارن ٢ إلى ٣ من كبار العلماء الـ ١٣ جنباً إلى جنب:',
      replyEn: 'Open the Grand Scholars Library and switch to the "Compare Scholars" tab to compare 2–3 of the 13 Grand Scholars side by side across 6 themes:',
      replyByLocale: {
        es: 'Abre la Biblioteca de Grandes Sabios y selecciona la pestaña «Comparar Sabios» para comparar entre 2 y 3 sabios lado a lado en 6 ejes temáticos:',
      },
      route: { view: 'encyclopedia', slug: 'library', branchId: 'compare' },
    },
    {
      patterns: [
        'بطاقة اقتباس',
        'بطاقات اقتباسات',
        'اقتباسات العلماء',
        'اقتباسات كبار العلماء',
        'صوتيات كبار العلماء',
        'quote card',
        'scholar quote',
        'tarjeta de cita',
      ],
      id: 'tool:scholar-quote-cards',
      sectionAr: 'بطاقات اقتباسات وصوتيات كبار العلماء',
      sectionEn: 'Grand Scholars HD Quote Cards & Audio',
      refAr: 'مكتبة كبار العلماء · بطاقات PNG فورية واستماع صوتي للأبواب',
      refEn: 'Grand Scholars Library · Instant HD PNG Cards & Chapter Audio',
      snippetAr:
        'داخل صفحة كل عالم من كبار العلماء الـ ١٣ يمكنك الآن الاستماع الصوتي لكلمته المضيئة وللباب كاملاً أوفلاين، وتحويل أي اقتباس أو دليل إلى بطاقة PNG عالية الدقة بتصميم بترولي وذهبي أو ورقي تراثي.',
      snippetEn:
        'Inside every Grand Scholar’s dedicated page you can play offline audio for their signature quote and full chapters, and generate instant HD PNG Quote Cards in Emerald-Gold or Archival Ivory.',
      replyAr: 'افتح أي موسوعة في «مكتبة كبار العلماء» لتجد زر «بطاقة اقتباس (PNG)» وزر الاستماع الصوتي المباشر على كلمة العالِم وفي كل باب من أبوابه:',
      replyEn: 'Open any of the 13 encyclopedias inside the Grand Scholars Library to generate instant HD Quote Cards (PNG) and listen to chapter audio:',
      replyByLocale: {
        es: 'Abre cualquiera de las 13 enciclopedias en la Biblioteca de Grandes Sabios para crear tarjetas de cita PNG en alta definición y escuchar cada capítulo:',
      },
      route: { view: 'encyclopedia', slug: 'library' },
    },
    {
      patterns: [
        'مسارات اليقين',
        'مسار اليقين',
        'شهادة اليقين',
        'شهاده اليقين',
        'مسارات القراءة',
        'مسارات القراءه',
        'شهادة اتمام',
        'شهادة إتمام',
        'yaqeen tracks',
        'guided tracks',
        'yaqeen certificate',
        'rutas guiadas',
        'certificado',
      ],
      id: 'tool:yaqeen-tracks',
      sectionAr: 'مسارات القراءة الموجّهة وشهادات الإتمام',
      sectionEn: 'Yaqeen Guided Reading Tracks & HD Certificates',
      refAr: 'اليقين والبراهين · ٣ مسارات متدرّجة مع شهادة إتمام باسمك',
      refEn: 'Certainty & Proofs · 3 Structured Tracks + Completion Certificate',
      snippetAr:
        'تضم موسوعة «اليقين والبراهين» ٣ مسارات موجّهة (للشباب والجامعيين، للأسرة والمربّين، وللتحقيق العلمي والمتشابهات)؛ ومع إتمام مقالات أي مسار يمكنك إصدار وتنزيل شهادة إتمام عالية الدقة باسمك.',
      snippetEn:
        'Certainty & Proofs offers 3 guided reading tracks (Youth & University, Family & Educators, Advanced Proofs & Textual Rigor). Completing a track unlocks a personalized HD Completion Certificate PNG.',
      replyAr: 'افتح «مسارات اليقين وشهادات الإتمام» مباشرةً لمتابعة المسارات الثلاثة ومعاينة أو إصدار شهادتك المعتمدة باسمك:',
      replyEn: 'Open Yaqeen Guided Tracks & Certificates directly to follow the 3 reading tracks and preview or download your HD certificate:',
      replyByLocale: {
        es: 'Abre directamente las Rutas Guiadas y Certificados de Certeza y Pruebas para seguir las 3 rutas y descargar tu certificado HD:',
      },
      route: { view: 'encyclopedia', slug: 'yaqeen', branchId: 'tracks' },
    },
    {
      patterns: [
        'بطاقة الشبهة',
        'بطاقات الشبهات',
        'بطاقه الشبهه',
        'الجواب الحاسم',
        'ملخص الشبهات',
        'فهرس الردود',
        'doubt cards',
        'doubt dossier',
        'quick refutations',
      ],
      id: 'tool:yaqeen-doubt-cards',
      sectionAr: 'بطاقة الشبهة والجواب الحاسم (٢٢ بطاقة)',
      sectionEn: 'Official Doubt & Answer Dossier Cards (22 Cards)',
      refAr: 'اليقين والرد على الشبهات · فهرس الردود الحاسمة القابلة للتنزيل',
      refEn: 'Yaqeen & Doubts · 22 Downloadable Official Proof Cards',
      snippetAr:
        'فهرس سريع وموحّد لـ ٢٢ بطاقة موثّقة تلخّص الشبهة، أصل المغالطة، الجواب العقلي والعلمي، الشاهد القرآني، وخلاصة اليقين — مع تنزيل كصورة وPDF.',
      snippetEn:
        'Searchable directory of 22 verified cards summarizing the doubt, logical fallacy, rational proof, Quranic verse, and certainty anchor—exportable as HD PNG & PDF.',
      replyAr: 'افتح فهرس «بطاقة الشبهة والجواب الحاسم» مباشرةً لتصفّح جميع البطاقات الـ ٢٢ وتنزيلها كصورة أو PDF:',
      replyEn: 'Open the Official Doubt & Answer Dossier Cards directory to browse all 22 cards and export them as HD PNG or PDF:',
      route: { view: 'encyclopedia', slug: 'yaqeen', branchId: 'doubt-cards' },
    },
    {
      patterns: [
        'اختبار اليقين',
        'اختبار ترسيخ اليقين',
        'اختبار الشبهات',
        'مسابقة اليقين',
        'مناظرة هادئة',
        'yaqeen quiz',
        'certainty quiz',
        'doubts quiz',
      ],
      id: 'tool:yaqeen-quiz',
      sectionAr: 'اختبار ترسيخ اليقين والمناظرة الهادئة',
      sectionEn: 'Yaqeen Mastery & Calm Dialogue Quiz',
      refAr: 'اليقين والرد على الشبهات · ١٢ سؤالاً تفاعلياً مع التفسير العلمي',
      refEn: 'Yaqeen & Doubts · 12 Interactive Questions with Instant Explanations',
      snippetAr:
        'اختبار تفاعلي في ١٢ سؤالاً يغطي براهين وجود الله والتوحيد والقدر والفطرة وإعجاز القرآن وتوثيق السنة ومقاصد الشريعة مع التفسير الفوري والانتقال للدليل الكامل.',
      snippetEn:
        '12 interactive questions covering existence of God, Tawheed, Qadar, Fitrah, Quranic preservation, Hadith Isnad, and Maqasid al-Shariah with instant scholarly feedback.',
      replyAr: 'افتح «اختبار ترسيخ اليقين والمناظرة الهادئة» مباشرةً لاختبار استيعابك في ١٢ سؤالاً تفاعلياً:',
      replyEn: 'Open the Yaqeen Mastery & Calm Dialogue Quiz directly to test your knowledge across 12 interactive questions:',
      route: { view: 'encyclopedia', slug: 'yaqeen', branchId: 'yaqeen-quiz' },
    },
    {
      patterns: [
        'بطاقات علاج القلوب',
        'علاج امراض القلوب',
        'علاج أمراض القلوب',
        'امراض القلوب',
        'أمراض القلوب',
        'بطاقة علاج القلب',
        'heart healing cards',
        'diseases of the heart',
        'heart cards',
      ],
      id: 'tool:tazkiyah-heart-cards',
      sectionAr: 'بطاقات علاج أمراض القلوب (١٠ بطاقات موثّقة)',
      sectionEn: 'Heart Healing Diagnosis & Cure Cards (10 Verified Cards)',
      refAr: 'التزكية والأخلاق · القلق، الغفلة، الحسد، الكبر، الغضب، التسويف، الغيبة، التعلّق، اليأس، الرياء',
      refEn: 'Tazkiyah & Ethics · Anxiety, Heedlessness, Envy, Pride, Anger, Procrastination & More',
      snippetAr:
        'فهرس عملي لـ ١٠ بطاقات موثّقة تشخّص أشهر أمراض القلوب وتعرض علاجها القرآني والنبوي وتمرينها اليومي مع تنزيل كصورة HD أو PDF.',
      snippetEn:
        'Directory of 10 verified cards diagnosing common spiritual ailments with Quranic remedies, Prophetic cures, daily exercises, and instant PNG/PDF export.',
      replyAr: 'افتح فهرس «بطاقات علاج أمراض القلوب» مباشرةً لتصفّح البطاقات الـ ١٠ وتنزيل أي بطاقة كصورة أو PDF:',
      replyEn: 'Open the Heart Healing Diagnosis & Cure Cards directory to browse all 10 cards and export them as HD PNG or PDF:',
      route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'heart-cards' },
    },
    {
      patterns: [
        'مراتب النفس السبع',
        'مراتب النفس',
        'درجات النفس',
        'انواع النفس',
        'أنواع النفس',
        'النفس الامارة',
        'النفس الأمارة',
        'النفس اللوامة',
        'النفس اللوّامة',
        'النفس الملهمة',
        'النفس المطمئنة',
        'النفس الراضية',
        'النفس المرضية',
        'النفس الكاملة',
        'seven levels of the soul',
        'levels of the nafs',
        'soul levels',
      ],
      id: 'tool:tazkiyah-soul-levels',
      sectionAr: 'مراتب النفس السبع وبناء العلاقة بالله',
      sectionEn: 'The 7 Levels of the Soul & Self-Mastery',
      refAr: 'التزكية والأخلاق · الأمارة، اللوّامة، الملهَمة، المطمئنة، الراضية، المرضية، الكاملة',
      refEn: 'Tazkiyah & Ethics · From Inciting Self to Tranquil, Content & Perfected Soul',
      snippetAr:
        'خريطة قرآنية واضحة لمراتب النفس السبع وعلامات كل مرتبة وكيف ترتقي بنفسك وتتحكم في الغضب والهوى وتقوّي علاقتك بالله يوماً بعد يوم.',
      snippetEn:
        'Clear Quranic map of the 7 stages of the Nafs, their signs, and practical steps for self-control and daily spiritual ascent.',
      replyAr:
        'مراتب النفس السبع في منهج التزكية الموثّق هي: ١- النفس الأمارة بالسوء · ٢- النفس اللوّامة · ٣- النفس الملهَمة · ٤- النفس المطمئنة · ٥- النفس الراضية · ٦- النفس المرضية · ٧- النفس الكاملة. افتح خريطة مراتب النفس السبع وملفات التحكم في النفس مباشرةً:',
      replyEn:
        'The 7 classical levels of the soul are: 1. Inciting (Ammarah), 2. Self-Reproaching (Lawwamah), 3. Inspired (Mulhamah), 4. Tranquil (Mutma’innah), 5. Content (Radiyah), 6. Pleasing to Allah (Mardiyyah), 7. Perfected (Kamilah). Open the full interactive map below:',
      route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'soul-levels' },
    },
    {
      patterns: [
        'اختبار التزكية',
        'اختبار التزكيه',
        'اختبار الاخلاق',
        'اختبار الأخلاق',
        'اختبار الوعي القلبي',
        'مسابقة التزكية',
        'tazkiyah quiz',
        'ethics quiz',
        'heart awareness quiz',
      ],
      id: 'tool:tazkiyah-quiz',
      sectionAr: 'اختبار الوعي القلبي والأخلاقي (١٢ سؤالاً)',
      sectionEn: 'Heart Awareness & Prophetic Ethics Quiz (12 Questions)',
      refAr: 'التزكية والأخلاق · ١٢ سؤالاً تطبيقياً مع التفسير الفوري والانتقال للملف الكامل',
      refEn: 'Tazkiyah & Ethics · 12 Practical Questions with Instant Scholarly Explanations',
      snippetAr:
        'اختبر فهمك في حقيقة الزهد، والفرق بين التوكل والتواكل، وأخلاق النبي والفرسان والصحابة، ومراتب النفس السبع في ١٢ سؤالاً تفاعلياً.',
      snippetEn:
        'Test your mastery of true Zuhd, Tawakkul vs. Tawakul, Prophetic & Sahabah ethics, and the 7 levels of the soul across 12 interactive questions.',
      replyAr: 'افتح «اختبار الوعي القلبي والأخلاقي» مباشرةً لاختبار وعيك في ١٢ سؤالاً تفاعلياً:',
      replyEn: 'Open the Heart Awareness & Prophetic Ethics Quiz directly to test your understanding across 12 interactive questions:',
      route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'tazkiyah-quiz' },
    },
    {
      patterns: [
        'موسوعة العقيدة',
        'العقيدة الوسطية',
        'اركان الايمان الستة',
        'أركان الإيمان الستة',
        'متون العقيدة',
        'العقيدة الازهرية',
        'العقيدة الأزهرية',
        'العقيدة الطحاوية',
        'جوهرة التوحيد',
        'حاشية الباجوري',
        'عقيدة المسلم',
        'القدر والابتلاء',
        'islamic creed',
        'six pillars of faith',
        'six pillars of iman',
        'al-azhar creed',
        'credo islamico',
        'croyance islamique',
      ],
      id: 'tool:aqidah-creed-encyclopedia',
      sectionAr: 'موسوعة العقيدة الوسطية وأركان الإيمان',
      sectionEn: 'Al-Azhar Balanced Creed & Six Pillars',
      refAr: 'العقيدة وعلوم الدين · ١٦ باباً موثّقاً + أسماء الله الـ ٩٩ + الأربعون النووية',
      refEn: 'Creed & Islamic Sciences · 16 Deep Chapters + 99 Names + 40 Nawawi',
      snippetAr:
        'تضم موسوعة العقيدة ٣ محاور كبرى: أركان الإيمان الستة كاملة، ومتون العقيدة الوسطية الأزهرية (الطحاوية، جوهرة التوحيد والباجوري، الغزالي، شلتوت، والإمام الطيب)، وباب القدر والابتلاء والأنس بالله وضوابط الوسطية، مع القراءة الصوتية الموحدة وتلاوة الشيخ محمد جبريل للآيات.',
      snippetEn:
        'Features 3 comprehensive modules: the Six Pillars of Iman, Al-Azhar moderate creed classics (Al-Tahawiyyah, Jawharat al-Tawhid, Al-Ghazali, Shaltout, Grand Imam Al-Tayeb), and Destiny, Trials & Intimacy with Allah — with unified audio and Sheikh Jibril Quran recitation.',
      replyAr:
        'تفضّل بالدخول مباشرةً إلى «موسوعة العقيدة الوسطية وأركان الإيمان» الموثّقة على منهج الأزهر الشريف (بثلاث طبقات علمية واضحة: الدليل النقلي، الدليل العقلي، والتبسيط التحريري):',
      replyEn:
        'Open the Al-Azhar Balanced Creed & Six Pillars Encyclopedia directly (with strict separation between Quran/Sunnah texts, rational proofs, and editorial summary):',
      replyByLocale: {
        es: 'Abre directamente la Enciclopedia de Credo Moderado de Al-Azhar y los Seis Pilares de la Fe:',
        fr: 'Ouvrez directement l’Encyclopédie de la Croyance Équilibrée d’Al-Azhar et des Six Piliers de la Foi :',
        de: 'Öffnen Sie direkt die Al-Azhar-Enzyklopädie der ausgewogenen Glaubenslehre und der sechs Säulen des Glaubens:',
        tr: 'El-Ezher Dengeli Akide ve İmanın Altı Esası Ansiklopedisini doğrudan açın:',
        id: 'Buka langsung Ensiklopedia Akidah Wasathiyyah Al-Azhar dan Rukun Iman:',
        nl: 'Open direct de Al-Azhar Encyclopedie van Evenwichtige Geloofsleer en de Zes Zuilen van Geloof:',
        it: 'Apri direttamente l’Enciclopedia del Credo Moderato di Al-Azhar e dei Sei Pilastri della Fede:',
      },
      route: { view: 'encyclopedia', slug: 'aqidah' },
    },
    {
      patterns: [
        'الراديو',
        'راديو',
        'الراديو الاسلامي',
        'الراديو الإسلامي',
        'اذاعة القران',
        'إذاعة القرآن',
        'اذاعه القران',
        'اذاعات اسلامية',
        'إذاعات إسلامية',
        'اذاعات القران',
        'بث مباشر القران',
        'islamic radio',
        'quran radio',
        'radio islamica',
        'radio islamique',
      ],
      id: 'tool:islamic-radio',
      sectionAr: 'الراديو الإسلامي',
      sectionEn: 'Islamic Radio',
      refAr: 'الراديو الإسلامي · +١٥٣ إذاعة مصرية وسعودية وعالمية',
      refEn: 'Islamic Radio · 153+ Verified Egyptian, Saudi & Global Stations',
      snippetAr:
        'استمع إلى إذاعة القرآن الكريم من القاهرة والرياض، والفتاوى والابتهالات والتفسير مع تسجيل البث المباشر بصيغة MP3 والتفريغ النصي المباشر بدون ميكروفون.',
      snippetEn:
        'Stream Quran Radio Cairo, Saudi Quran Radio, Fatwa, Tafsir & Ibtihalat live with direct MP3 stream recording and mic-free live transcription.',
      replyAr: 'تفضل صفحة «الراديو الإسلامي» المباشرة (+١٥٣ إذاعة مع التسجيل المباشر والتفريغ النصي):',
      replyEn: 'Open the live Islamic Radio page (153+ stations with direct MP3 recording and mic-free live transcription):',
      replyByLocale: {
        es: 'Abre la Radio Islámica en vivo (+153 emisoras verificadas con grabación MP3 directa y transcripción en vivo):',
      },
      route: { view: 'radio' },
    },
  ];

  for (const tool of toolShortcuts) {
    if (containsAnyPhrase(normRaw, tool.patterns)) {
      const localizedReply =
        replyLocale === 'ar'
          ? tool.replyAr
          : tool.replyByLocale?.[replyLocale] || tool.replyEn;
      const localizedSection =
        replyLocale === 'ar'
          ? tool.sectionAr
          : tool.sectionByLocale?.[replyLocale] || tool.sectionEn;
      return {
        replyLang,
        replyLocale,
        text: localizedReply,
        findings: [
          {
            id: tool.id,
            kind: 'encyclopedia',
            sectionLabel: localizedSection,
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
        openFounderModal: tool.id === 'tool:founder-message',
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

  // 5c-4. Text Zoom Controls (تكبير وتصغير النص في صفحات القراءة)
  if (
    containsAnyPhrase(normRaw, [
      'كبار السن',
      'وضع القراءة الميسرة',
      'القراءة الميسرة',
      'قراءة ميسرة',
      'تكبير الخط',
      'تكبير النص',
      'تصغير النص',
      'تصغير الخط',
      'حجم الخط',
      'حجم النص',
      'خط كبير',
      'تباين عالي',
      'تباين عال',
      'ضعاف البصر',
      'senior mode',
      'senior reading',
      'easy reading',
      'high contrast',
      'large text',
      'text zoom',
      'font size',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'يمكنك تكبير النص أو تصغيره في صفحات القراءة مباشرة بالضغط على أيقونة العدسة في الشريط العلوي، ثم الضغط على «+» أو «−» لاختيار الحجم المناسب من ٨٥٪ إلى ١٣٠٪، ويُحفظ اختيارك تلقائياً.'
          : 'You can resize text on reading pages directly by tapping the magnifier icon in the top bar, then using “+” or “−” from 85% to 130%. Your preference is saved automatically.',
      findings: [
        {
          id: 'tool:text-zoom',
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar' ? 'تكبير وتصغير النص' : 'Text Zoom Controls',
          reference:
            replyLang === 'ar'
              ? 'أيقونة العدسة في الشريط العلوي · ٨٥٪ إلى ١٣٠٪'
              : 'Top Bar Magnifier Icon · 85% to 130%',
          snippet:
            replyLang === 'ar'
              ? 'اضغط أيقونة العدسة في الشريط العلوي، ثم اختر «+» أو «−» للتحكم في حجم النص من ٨٥٪ إلى ١٣٠٪ مع الحفظ التلقائي.'
              : 'Tap the magnifier icon in the top bar, then tap “+” or “−” to adjust text size from 85% to 130% with automatic saving.',
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5c-4b. Spaced-Repetition Smart Hifz Review Reminders (المراجعة المتباعدة وتذكير تثبيت الحفظ — checked before generic Hifz)
  if (
    containsAnyPhrase(normRaw, [
      'المراجعة المتباعدة',
      'مراجعة متباعدة',
      'المراجعه المتباعده',
      'تذكير الحفظ',
      'تذكير المراجعة',
      'مراجعات اليوم',
      'جدول المراجعة',
      'تثبيت الحفظ',
      'spaced repetition',
      'hifz reminder',
      'review schedule',
      'due reviews',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'أضفنا نظام «المراجعة المتباعدة» الذكي داخل «مدرّب الحفظ»: كل آية تُتمّ مراجعتها تُجدول تلقائياً للتثبيت بعد ٣ أيام، ثم ٧ أيام، ثم ١٤ يوماً، ثم ٣٠ يوماً (مع زر «أعد غداً» لو احتاجت تثبيتاً إضافياً)، ويصلك تذكير لطيف يومياً بالآيات المستحقة:'
          : 'We added smart Spaced-Repetition scheduling inside the Quran Hifz Trainer: each mastered verse is automatically scheduled for review at 3, 7, 14, and 30 days (plus a 1-tap Review Tomorrow button), with gentle daily due-review alerts:',
      findings: [
        {
          id: 'tool:spaced-hifz',
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar' ? 'المراجعة المتباعدة لورد الحفظ' : 'Spaced-Repetition Hifz Review Reminders',
          reference:
            replyLang === 'ar'
              ? 'مدرّب الحفظ · جدول ١ · ٣ · ٧ · ١٤ · ٣٠ يوماً'
              : 'Hifz Trainer · 1 · 3 · 7 · 14 · 30-Day Intervals',
          snippet:
            replyLang === 'ar'
              ? 'افتح «مدرّب الحفظ» لمراجعة الآيات المستحقة اليوم بضغطة واحدة والتحكم في تنبيهات المراجعة.'
              : 'Open the Hifz Trainer to jump straight to today’s due verses and manage review reminders.',
          route: { view: 'memorization' },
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
          route: { view: 'memorization' },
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

  // 5c-7. Warm Sepia Paper & Calm Night Reading Mode (وضع الورق الدافئ / السيبيا للقراءة الطويلة)
  if (
    containsAnyPhrase(normRaw, [
      'ورق دافئ',
      'الورق الدافئ',
      'سيبيا',
      'السيبيا',
      'لون الورق',
      'مريح للعين',
      'ورق المصحف',
      'sepia',
      'warm paper',
      'paper tone',
      'eye comfort',
    ])
  ) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? 'يمكنك تفعيل وضع «الورق الدافئ (سيبيا)» أو «الليلي الهادئ» المريح للعين مباشرة من أعلى بطاقة الآية في المصحف، ومن أعلى بطاقة الحديث في دواوين السنة، وكذلك داخل وضع القراءة الكامل — ويُحفظ اختيارك تلقائياً:'
          : 'You can switch to the eye-comfort Warm Sepia Paper or Calm Night surface directly from the top of the Quran verse card, the Hadith reader card, or fullscreen Mushaf mode — your preference syncs automatically:',
      findings: [
        {
          id: 'tool:sepia-paper',
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar' ? 'الورق الدافئ (سيبيا) في المصحف الكريم' : 'Warm Sepia Paper in Holy Quran',
          reference:
            replyLang === 'ar'
              ? 'موسوعة القرآن · عادي / ورق دافئ / ليلي هادئ'
              : 'Quran Reader · Standard / Warm Sepia / Calm Night',
          snippet:
            replyLang === 'ar'
              ? 'افتح المصحف واختر «ورق دافئ» لتجربة قراءة هادئة بدون إجهاد للعين في الجلسات الطويلة.'
              : 'Open the Quran reader and pick Sepia for warm, glare-free long reading sessions.',
          route: { view: 'encyclopedia', slug: 'quran' },
        },
        {
          id: 'tool:sepia-paper:hadith',
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar' ? 'الورق الدافئ (سيبيا) في الحديث الشريف' : 'Warm Sepia Paper in Hadith Books',
          reference:
            replyLang === 'ar'
              ? 'موسوعة الحديث · قراءة هادئة لدواوين السنة'
              : 'Hadith Reader · Calm Sepia Reading',
          snippet:
            replyLang === 'ar'
              ? 'نفس وضع الورق الدافئ والليلي الهادئ يعمل متزامناً داخل دواوين السنة النبوية التسعة.'
              : 'The same Warm Sepia and Calm Night tones sync seamlessly across all nine Hadith collections.',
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

  // 5b-Human: Empathetic Human Emotional & Situational Intelligence (All 8 Languages)
  const humanSituations: Array<{
    id: string;
    patterns: string[];
    replyAr: string;
    replyEn: string;
    replyByLocale?: Partial<Record<AppLocale, string>>;
    proofRefAr: string;
    proofRefEn: string;
    proofTextAr: string;
    proofTextEn: string;
    route: AppRoute;
    destTitleAr: string;
    destTitleEn: string;
  }> = [
    {
      id: 'human:anxiety',
      patterns: [
        'حاسس بضيق', 'مخنوق', 'قلقان', 'عندي هم', 'مهموم', 'خايف', 'توتر نفسي', 'تعبان نفسيا', 'صدري ضايق',
        'feeling anxious', 'stressed out', 'overwhelmed', 'worried sick', 'anxieux', 'gestrest', 'ängstlich', 'kaygılı', 'cemas', 'ansioso',
      ],
      replyAr: `هوّن على قلبك${addr.vocativeAr ? ` ${addr.vocativeAr}` : ''}، فالله أرحم بك من نفسك، وكل ضيق له مخرج وفرج قريب. ابدأ بالتنفّس بهدوء واستحضر هذا الدعاء النبوي العظيم:`,
      replyEn: `Take a deep breath${addr.firstName ? `, ${addr.firstName}` : ''} — Allah is nearer and more merciful to you than any worry. Anchor your heart with this verified Quranic reminder and Prophetic supplication:`,
      replyByLocale: {
        fr: `Apaisez votre cœur${addr.firstName ? ` ${addr.firstName}` : ''} — Allah est plus proche et plus miséricordieux que toute inquiétude. Voici un rappel apaisant vérifié :`,
        nl: `Kom tot rust${addr.firstName ? `, ${addr.firstName}` : ''} — Allah is dichterbij en barmhartiger dan elke zorg. Vind kalmte in deze geverifieerde herinnering:`,
        de: `Beruhige dein Herz${addr.firstName ? `, ${addr.firstName}` : ''} — Allah ist dir näher als jede Sorge. Hier ist eine bewährte Erinnerung für inneren Frieden:`,
        tr: `Gönlünü ferah tut${addr.firstName ? ` ${addr.firstName}` : ''} — Allah sana her kaygıdan daha yakındır. İşte kalbine huzur verecek sahih bir zikir:`,
        id: `Tenangkan hatimu${addr.firstName ? `, ${addr.firstName}` : ''} — Allah lebih dekat dan lebih penyayang dari segala gelisah. Ini pengingat dan doa sahih untukmu:`,
        it: `Rasserena il tuo cuore${addr.firstName ? `, ${addr.firstName}` : ''} — Allah è più vicino e misericordioso di ogni preoccupazione. Ecco un conforto autentico:`,
      },
      proofRefAr: 'سورة الشرح (٥-٦) · وأذكار الكرب والهمّ',
      proofRefEn: 'Surah Ash-Sharh (94:5–6) · Adhkar for Relief',
      proofTextAr: '«فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا» — ومن دعاء النبي ﷺ عند الكرب: «لا إله إلا الله العظيم الحليم، لا إله إلا الله رب العرش العظيم».',
      proofTextEn: '"Indeed, with hardship comes ease. Indeed, with hardship comes ease." (94:5–6) — And open the verified Adhkar of relief for calm.',
      route: { view: 'encyclopedia', slug: 'adhkar' },
      destTitleAr: 'أذكار السكينة وتفريج الكرب',
      destTitleEn: 'Adhkar for Peace & Relief',
    },
    {
      id: 'human:grief',
      patterns: [
        'زعلان', 'حزين', 'فقدت غالي', 'مات شخص', 'وفاة', 'مكسور الخاطر', 'قلبي وجعني', 'ابكي',
        'grieving', 'lost someone', 'heartbroken', 'deep sadness', 'en deuil', 'verdrietig', 'trauer', 'üzgünüm', 'berduka', 'lutto',
      ],
      replyAr: `جبر الله قلبك${addr.vocativeAr ? ` ${addr.vocativeAr}` : ''} وربط عليه بالصبر والسكينة. الحزن والدمع رحمة إنسانية بكى بها النبي ﷺ نفسه، ومع الصبر والاحتساب يبدّل الله الكسر جبراً:`,
      replyEn: `May Allah comfort and heal your heart${addr.firstName ? `, ${addr.firstName}` : ''}. Tears and grief are human mercy — even the Prophet ﷺ wept — and with patience Allah grants strength and reunion in His mercy:`,
      proofRefAr: 'سورة البقرة (١٥٥-١٥٧) · مسار التزكية والسكينة',
      proofRefEn: 'Surah Al-Baqarah (2:155–157) · Tazkiyah & Inner Peace',
      proofTextAr: '«وَبَشِّرِ الصَّابِرِينَ ۝ الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ» — ردد «اللهم أجرني في مصيبتي واخلف لي خيراً منها».',
      proofTextEn: '"Give good tidings to the patient, who say: Indeed we belong to Allah, and to Him we return." (2:155–156).',
      route: { view: 'encyclopedia', slug: 'tazkiyah' },
      destTitleAr: 'التزكية والأخلاق · جبر الخاطر والصبر',
      destTitleEn: 'Tazkiyah · Patience & Healing',
    },
    {
      id: 'human:rizq',
      patterns: [
        'ضيق الرزق', 'ضايق عليا الرزق', 'عندي ديون', 'مش لاقي شغل', 'ازمة مالية', 'الفلوس مش مكفية', 'قلة الرزق',
        'financial stress', 'in debt', 'need rizq', 'lost my job', 'difficultés financières', 'geldsorgen', 'borç', 'rezeki sempit',
      ],
      replyAr: `وسّع الله رزقك${addr.vocativeAr ? ` ${addr.vocativeAr}` : ''} وقضى عنك كل دين وهمّ. اجمع دائماً بين الأخذ بالأسباب العملية بهدوء وبين الاستغفار وصلة الرحم ودعاء قضاء الدَّين المأثور:`,
      replyEn: `May Allah expand your provision and relieve every financial burden${addr.firstName ? `, ${addr.firstName}` : ''}. Pair practical effort with Istighfar and this authentic Prophetic supplication for debt and sufficiency:`,
      proofRefAr: 'سورة الطلاق (٢-٣) · ودعاء قضاء الدَّين (الترمذي)',
      proofRefEn: 'Surah At-Talaq (65:2–3) · Dua for Sufficiency',
      proofTextAr: '«وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ» — والدعاء النبوي: «اللهم اكفني بحلالك عن حرامك وأغنني بفضلك عمن سواك».',
      proofTextEn: '"Whoever fears Allah — He will make a way out and provide from where they never expected." (65:2–3).',
      route: { view: 'encyclopedia', slug: 'adhkar' },
      destTitleAr: 'أدعية الرزق وقضاء الدَّين المأثورة',
      destTitleEn: 'Verified Duas for Rizq & Relief',
    },
    {
      id: 'human:parenting_kids',
      patterns: [
        'اطفالي يحبوا الصلاة', 'ابني ما بيصليش', 'بنتي تحب الصلاة', 'اعلم طفلي الصلاة', 'تربية الاطفال على الاسلام', 'تحبيب الاطفال في الدين',
        'teach kids to pray', 'kids love islam', 'raising muslim kids', 'apprendre la prière aux enfants', 'kinder beten lernen', 'çocuğuma namaz',
      ],
      replyAr: `أجمل طريق لتحبيب طفلك في الصلاة والدين هو اللعب والقدوة الحنونة بدون ضغط أو توبيخ! جهّزنا لك داخل «براعم الزاهد» عالم «يلا نلعب» التفاعلي اللي بيعلّم الطفل الصلاة والوضوء والأخلاق بالتصفيق وباسمه:`,
      replyEn: `The most effective way to help children love Salah is gentle modeling and joyful play — never harsh pressure! Open the "Let’s Play" interactive arcade inside Al-Zahid Buds to teach prayer poses, Rakaat, and Wudu with voice cheers:`,
      proofRefAr: 'براعم الزاهد · عالم يلا نلعب وقصص الأنبياء',
      proofRefEn: 'Al-Zahid Buds · Interactive Let’s Play Arcade & Stories',
      proofTextAr: 'لعبة «يلا نصلي» لترتيب حركات الصلاة + تحدّي «صليت النهاردة؟» بالصوت والتصفيق + شجرة الحسنات وقصص الأنبياء المصوّرة.',
      proofTextEn: 'Includes the shuffled Prayer Poses puzzle, voice-guided Rakaat challenge, Wudu race, blooming Good Deeds Tree, and illustrated Prophet stories.',
      route: { view: 'encyclopedia', slug: 'buds' },
      destTitleAr: 'افتح عالم «يلا نلعب» للأطفال الآن',
      destTitleEn: 'Open Kids "Let’s Play" Arcade',
    },
    {
      id: 'human:prayer_consistency',
      patterns: [
        'مقصر في الصلاة', 'بكسل عن الصلاة', 'بقطع في الصلاة', 'عايز التزم بالصلاة', 'فتور في العبادة', 'قلبي قاسي',
        'lazy in prayer', 'struggling with salah', 'low iman', 'spiritually dry', 'paresse prière', 'gebet faul', 'namazda gevşeklik', 'malas shalat',
      ],
      replyAr: `مجرد ألمك من التقصير علامة حياة في قلبك وإيمانك${addr.vocativeAr ? ` ${addr.vocativeAr}` : ''}! لا تنتظر الكمال لتبدأ — ابدأ الآن بوضوء متقن وركعتين فقط، وتابع عاداتك الخمس خطوة بخطوة بدون قسوة على نفسك:`,
      replyEn: `Feeling bothered by inconsistency is itself a sign of a living heart${addr.firstName ? `, ${addr.firstName}` : ''}! Don’t wait for perfection — make Wudu right now, pray one focused prayer, and rebuild steadily with the Five Daily Habits tracker:`,
      proofRefAr: 'مكتبتي · متتبع العادات الإيمانية الخمس',
      proofRefEn: 'My Library · Five Daily Faith Habits Tracker',
      proofTextAr: 'قال النبي ﷺ: «أحبُّ الأعمال إلى الله أدومها وإن قلّ» (متفق عليه). ابدأ بقليل دائم وراقب تقدّمك الثابت يوماً بيوم.',
      proofTextEn: 'The Prophet ﷺ said: "The most beloved deeds to Allah are the most consistent, even if small." (Al-Bukhari & Muslim).',
      route: { view: 'encyclopedia', slug: 'my-library' },
      destTitleAr: 'ابدأ بخطوة صغيرة في متتبع العادات الخمس',
      destTitleEn: 'Start Small in Five Habits Tracker',
    },
    {
      id: 'human:abroad_loneliness',
      patterns: [
        'مغترب وحاسس بوحدة', 'الغربة صعبة', 'وحيد في الغربة', 'غربة في اوروبا', 'مشتاق لاهلي', 'حاسس بوحدة',
        'homesick abroad', 'lonely muslim abroad', 'feeling lonely', 'seul à l’étranger', 'einsam im ausland', 'gurbette yalnız', 'merantau sedih',
      ],
      replyAr: `الغربة اختبار صعب على القلب، ولكن الله معك أينما كنت، وكل خطوة تصبر فيها على دينك ورزقك الحلال في الغربة لها أجر عظيم. إليك دليل المسافر والمغترب العملي ليسهّل عبادتك يومياً:`,
      replyEn: `Living far from home can feel heavy, yet Allah is with you wherever you are, and staying grounded in faith abroad carries immense reward. Explore our practical guide built specifically for Muslims living or traveling abroad:`,
      proofRefAr: 'الفقه والشريعة · دليل المسافر والمغترب',
      proofRefEn: 'Fiqh & Shariah · Practical Guide for Travelers & Muslims Abroad',
      proofTextAr: '«وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ» (الحديد: ٤) — وتجد هنا أحكام الصلاة في العمل والسفر والصيام والحلال وحياة الأسرة في الغربة بمرجعية ميسّرة.',
      proofTextEn: '"And He is with you wherever you are." (57:4) — Includes practical rulings on prayer at work/flights, fasting, halal food, and family balance.',
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'traveler-fiqh' },
      destTitleAr: 'دليل فقه المسافر والمغترب',
      destTitleEn: 'Traveler & Muslims Abroad Guide',
    },
    {
      id: 'human:repentance',
      patterns: [
        'عملت ذنب', 'ندمان', 'ربنا هيسامحني', 'عايز اتوب', 'حاسس بالذنب', 'ذنوب كتير',
        'will allah forgive me', 'feel guilty', 'want to repent', 'committed a sin', 'repentir', 'reue', 'tövbe etmek', 'ingin taubat',
      ],
      replyAr: `باب التوبة مفتوح الآن ورحمة الله أوسع من كل ذنب مهما عظُم${addr.vocativeAr ? ` ${addr.vocativeAr}` : ''}! أقبل على الله بندم صادق وعزم على البداية الجديدة، وتذكّر هذه الآية التي هي أرجى آية في كتاب الله:`,
      replyEn: `Allah’s door of mercy is wide open right now — no sin is greater than His forgiveness${addr.firstName ? `, ${addr.firstName}` : ''}. Turn back sincerely and let this most hopeful verse in the Quran lift your heart:`,
      proofRefAr: 'سورة الزمر (٥٣) · باب التوبة وتجديد القلب',
      proofRefEn: 'Surah Az-Zumar (39:53) · Mercy & Renewal',
      proofTextAr: '«قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا».',
      proofTextEn: '"Say: O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins." (39:53).',
      route: { view: 'encyclopedia', slug: 'tazkiyah' },
      destTitleAr: 'مسار التوبة وتزكية القلب',
      destTitleEn: 'Tazkiyah & Heart Renewal Track',
    },
    {
      id: 'human:indecision',
      patterns: [
        'متردد', 'محتار اختار', 'مش عارف اخد قرار', 'صلاة الاستخارة', 'الاستخاره', 'محتار في قرار',
        'confused decision', 'istikhara', 'cannot decide', 'indécis', 'unentschlossen', 'istihare', 'bingung memilih',
      ],
      replyAr: `عند الحيرة في قرار مهم، اجمع بين استشارة أهل الخبرة وبين «صلاة الاستخارة» بركعتين خفيفتين ودعائها المأثور، ثم امضِ فيما ينشرح له صدرك متوكلاً على الله:`,
      replyEn: `When facing an important choice, combine wise consultation (Shura) with two calm Rakaat of Salat al-Istikhara and its Prophetic supplication, then move forward trusting Allah:`,
      proofRefAr: 'صحيح البخاري (١١٦٢) · دعاء الاستخارة',
      proofRefEn: 'Sahih al-Bukhari (1162) · Prayer of Istikhara',
      proofTextAr: '«اللهم إني أستخيرك بعلمك وأستقدرك بقدرتك وأسألك من فضلك العظيم…» — فإن كان خيراً يسّره الله لك، وإن كان غير ذلك صرفه عنك وقدّر لك الخير.',
      proofTextEn: '"O Allah, I seek Your counsel through Your knowledge and strength through Your power…" — Ask Allah to ease what is good and turn away what is not.',
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' },
      destTitleAr: 'أحكام صلاة الاستخارة في فقه السنّة',
      destTitleEn: 'Istikhara Guide in Fiqh al-Sunnah',
    },
    {
      id: 'human:family_peace',
      patterns: [
        'مشاكل زوجية', 'مشاكل زوجيه', 'خلاف مع زوجي', 'خلاف مع زوجتي', 'مشاكل في البيت', 'عصبية في البيت',
        'marriage problem', 'family conflict', 'arguing with spouse', 'conflit conjugal', 'eheprobleme', 'evlilik sorunu', 'masalah rumah tangga',
      ],
      replyAr: `البيت السعيد يُبنى بالمودّة والرحمة والكلمة الطيبة عند الغضب قبل أي شيء. خذ لحظة هدوء، تذكّر الفضل المشترك بينكما، وارجع لإرشادات الأسرة والسكينة الموثّقة في الزاهد:`,
      replyEn: `A peaceful home is built on mercy, calm listening, and gentle words especially during disagreement. Pause to let anger cool and revisit verified Prophetic guidance on family harmony:`,
      proofRefAr: 'سورة الروم (٢١) · الأسرة والمودة والرحمة',
      proofRefEn: 'Surah Ar-Rum (30:21) · Family Mercy & Harmony',
      proofTextAr: '«وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً» — وقال النبي ﷺ: «خيركم خيركم لأهله وأنا خيركم لأهلي» (الترمذي).',
      proofTextEn: '"And He placed between you affection and mercy." (30:21) — And the Prophet ﷺ said: "The best of you are the best to their families."',
      route: { view: 'encyclopedia', slug: 'family' },
      destTitleAr: 'موسوعة الأسرة والتربية الواعية',
      destTitleEn: 'Family & Parenting Encyclopedia',
    },
  ];

  const matchedSituation = humanSituations.find((s) => containsAnyPhrase(normRaw, s.patterns));
  if (matchedSituation) {
    return {
      replyLang,
      replyLocale,
      text:
        replyLocale === 'ar'
          ? matchedSituation.replyAr
          : matchedSituation.replyByLocale?.[replyLocale] || matchedSituation.replyEn,
      findings: [
        {
          id: matchedSituation.id,
          kind: 'encyclopedia',
          sectionLabel: replyLang === 'ar' ? matchedSituation.destTitleAr : matchedSituation.destTitleEn,
          reference: replyLang === 'ar' ? matchedSituation.proofRefAr : matchedSituation.proofRefEn,
          snippet: replyLang === 'ar' ? matchedSituation.proofTextAr : matchedSituation.proofTextEn,
          route: matchedSituation.route,
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5b-2. Deep Matching for «موسوعة اليقين والبراهين (الرد على الشبهات)» (All 7 Chapters & 13 Articles in 8 Languages)
  const yaqeenBroadPatterns = [
    'شبهة',
    'شبهه',
    'شبهات',
    'الرد على الشبهات',
    'رد الشبهات',
    'اليقين والبراهين',
    'موسوعة اليقين',
    'موسوعه اليقين',
    'عندي شك',
    'عندي شبهة',
    'عندي شبهه',
    'اسئلة الشك',
    'اسئله الشك',
    'doubts about islam',
    'have a doubt',
    'answering doubts',
    'certainty and proofs',
    'yaqeen',
    'certitude et preuves',
    'doutes islam',
    'zekerheid en bewijzen',
    'twijfels islam',
    'gewissheit und beweise',
    'zweifel am islam',
    'yakin ve deliller',
    'islam suphe',
    'keyakinan dan bukti',
    'keraguan islam',
    'certezza e prove',
    'dubbi islam',
    'دليل التمانع',
    'الفطرة والاخلاق',
    'اعجاز القران',
    'المعجزات والعلم',
    'مقاصد الشريعة',
  ];

  // Supercharged 8-Language Encyclopedia Brain (13 Grand Scholars, Fiqh al-Sunnah, Yaqeen Q&A)
  const highPriorityBrainHit = searchRafiqiEncyclopediaBrain({
    userMessage,
    replyLocale,
    replyLang,
    mode: 'high_priority',
  });
  if (highPriorityBrainHit) {
    return highPriorityBrainHit;
  }

  const rawLowerForYaqeen = userMessage.trim().toLowerCase();
  const scoredYaqeenArticles = ALL_YAQEEN_ARTICLES.map((art) => {
    const chapter = YAQEEN_CHAPTERS.find((c) => c.id === art.chapterId);
    let score = 0;

    // 1. Direct Arabic & English keyword hits (high precision)
    for (const kw of art.keywordsAr) {
      const nkw = normalizeArabicText(kw);
      if (nkw.length >= 3 && normRaw.includes(nkw)) {
        score += nkw.includes(' ') ? 36 : 22;
      }
    }
    for (const kw of art.keywordsEn) {
      const lkw = kw.toLowerCase();
      if (lkw.length >= 3 && rawLowerForYaqeen.includes(lkw)) {
        score += lkw.includes(' ') ? 36 : 22;
      }
    }

    // 2. Title & Question match in active locale + Arabic/English
    const titleMatch = scoreDocumentAgainstQuery(userMessage, {
      title: `${art.title.ar} ${art.title[replyLocale] || ''}`,
      subtitle: `${art.question.ar} ${art.question[replyLocale] || ''}`,
      tags: [...art.keywordsAr, ...art.keywordsEn],
    });
    if (titleMatch) {
      score += Math.min(35, titleMatch.score * 1.4);
    }

    // 3. Chapter keywords boost
    if (chapter) {
      for (const kw of chapter.keywordsAr) {
        const nkw = normalizeArabicText(kw);
        if (nkw.length >= 3 && normRaw.includes(nkw)) score += 10;
      }
      for (const kw of chapter.keywordsEn) {
        const lkw = kw.toLowerCase();
        if (lkw.length >= 3 && rawLowerForYaqeen.includes(lkw)) score += 10;
      }
    }

    return { art, chapter, score };
  })
    .filter((item) => item.score >= 22)
    .sort((a, b) => b.score - a.score);

  const asksBroadYaqeen = containsAnyPhrase(normRaw, yaqeenBroadPatterns);

  if (scoredYaqeenArticles.length > 0) {
    const top = scoredYaqeenArticles[0];
    const second = scoredYaqeenArticles[1];
    const loc = replyLocale;
    const isArabicReply = replyLang === 'ar';
    const chapterTitle = top.chapter?.title[loc] || top.chapter?.title.ar || '';

    const readFullLabels: Record<AppLocale, string> = {
      ar: `للمزيد اقرأ الباب كاملاً هنا — ${top.art.title.ar}`,
      en: `Read the full chapter & evidence here — ${top.art.title.en}`,
      es: `Lee el capítulo completo y sus pruebas aquí — ${top.art.title.es}`,
      fr: `Lire le chapitre complet ici — ${top.art.title.fr}`,
      nl: `Lees het volledige hoofdstuk hier — ${top.art.title.nl}`,
      de: `Vollständiges Kapitel hier lesen — ${top.art.title.de}`,
      tr: `Bölümün tamamını buradan okuyun — ${top.art.title.tr}`,
      id: `Baca bab lengkapnya di sini — ${top.art.title.id}`,
      it: `Leggi il capitolo completo qui — ${top.art.title.it}`,
    };

    const replyPrefixByLocale: Record<AppLocale, string> = {
      ar: `سؤال مهم جداً ويستحق بياناً واضحاً وموثّقاً${addr.vocativeAr ? ` ${addr.vocativeAr}` : ''}! إليك خلاصة الإجابة من موسوعة «اليقين والبراهين»:`,
      en: `That is a thoughtful question that deserves clear, grounded evidence. Here is the verified answer from our Certainty & Proofs encyclopedia:`,
      es: `Es una pregunta muy valiosa que merece evidencia clara y fundamentada. Aquí tienes la respuesta verificada de nuestra enciclopedia Certeza y Pruebas:`,
      fr: `Excellente question qui mérite une réponse claire et documentée. Voici la synthèse vérifiée de notre encyclopédie Certitude & Preuves :`,
      nl: `Een belangrijke vraag die een helder en onderbouwd antwoord verdient. Hier is de samenvatting uit Zekerheid & Bewijzen:`,
      de: `Eine wichtige Frage, die eine klare und fundierte Antwort verdient. Hier ist die Zusammenfassung aus Gewissheit & Beweise:`,
      tr: `Net ve delilli bir cevabı hak eden çok değerli bir soru. Yakîn ve Deliller ansiklopedimizden özet:`,
      id: `Pertanyaan yang sangat baik dan layak dijawab dengan dalil yang jernih. Berikut ringkasan dari ensiklopedia Keyakinan & Bukti:`,
      it: `Una domanda importante che merita una risposta chiara e documentata. Ecco la sintesi da Certezza e Prove:`,
    };

    const findings: ChatbotFindingItem[] = [
      {
        id: `yaqeen:art:${top.art.id}`,
        kind: 'entry',
        sectionLabel: readFullLabels[loc] || readFullLabels.en,
        reference: `${chapterTitle} · ${top.art.sourceAttribution[loc] || top.art.sourceAttribution.ar}`,
        snippet: `${top.art.dialogueAnswer[loc] || top.art.dialogueAnswer.ar}\n\n${top.art.takeaway[loc] || top.art.takeaway.ar}`,
        route: { view: 'encyclopedia', slug: 'yaqeen', branchId: top.art.id },
      },
      {
        id: `yaqeen:quran:${top.art.id}`,
        kind: 'quran',
        sectionLabel: isArabicReply ? 'الشاهد القرآني' : MULTI_LOCALE_STRINGS[loc].rafiqiQuranLabel,
        reference: top.art.quranRef[loc] || top.art.quranRef.ar,
        snippet: `«${top.art.quranVerseAr}»`,
        translatedSnippet: !isArabicReply ? top.art.quranMeaning[loc] || top.art.quranMeaning.en : undefined,
        route: { view: 'encyclopedia', slug: 'yaqeen', branchId: top.art.id },
      },
    ];

    if (second && second.score >= 22 && second.art.id !== top.art.id) {
      findings.push({
        id: `yaqeen:related:${second.art.id}`,
        kind: 'encyclopedia',
        sectionLabel: isArabicReply
          ? `مقال ذو صلة — اقرأه كاملاً`
          : `Related Proof — Read Full Chapter`,
        reference: second.art.title[loc] || second.art.title.ar,
        snippet: second.art.takeaway[loc] || second.art.takeaway.ar,
        route: { view: 'encyclopedia', slug: 'yaqeen', branchId: second.art.id },
      });
    }

    return {
      replyLang,
      replyLocale,
      text: `${replyPrefixByLocale[loc] || replyPrefixByLocale.en}\n\n${top.art.takeaway[loc] || top.art.takeaway.ar}`,
      findings,
      sources: [
        {
          id: `src:yaqeen:${top.art.id}`,
          kind: 'branch',
          title: top.art.title[loc] || top.art.title.ar,
          subtitle: chapterTitle,
          sourceName: top.art.sourceAttribution[loc] || top.art.sourceAttribution.ar,
          encyclopediaTitle: isArabicReply ? 'اليقين والبراهين (الرد على الشبهات)' : 'Certainty & Proofs',
          route: { view: 'encyclopedia', slug: 'yaqeen', branchId: top.art.id },
        },
      ],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  if (asksBroadYaqeen) {
    const loc = replyLocale;
    const isArabicReply = replyLang === 'ar';
    const clarifyPrompts: Record<AppLocale, string> = {
      ar: 'بكل سرور! أي باب أو موضوع تحديداً تريد أن نتحاور فيه الآن من موسوعة «اليقين والبراهين»؟ اختر الموضوع الأقرب لسؤالك أو اكتب سؤالك بالتفصيل:',
      en: 'Gladly! Which topic from Certainty & Proofs would you like to explore right now? Pick one below or type your specific question:',
      es: '¡Con gusto! ¿Qué tema de Certeza y Pruebas te gustaría explorar ahora? Elige uno abajo o escribe tu pregunta:',
      fr: 'Avec plaisir ! Quel thème de Certitude & Preuves souhaitez-vous explorer maintenant ?',
      nl: 'Graag! Welk onderwerp uit Zekerheid & Bewijzen wil je nu bespreken?',
      de: 'Sehr gerne! Welches Thema aus Gewissheit & Beweise möchtest du jetzt vertiefen?',
      tr: 'Memnuniyetle! Yakîn ve Deliller ansiklopedisinden hangi konuyu konuşmak istersin?',
      id: 'Dengan senang hati! Topik mana dari Keyakinan & Bukti yang ingin Anda bahas sekarang?',
      it: 'Volentieri! Quale argomento di Certezza e Prove desideri approfondire ora?',
    };

    const chapterQuickQueries: Record<string, { ar: string; en: string }> = {
      'origin-cosmos': { ar: 'كيف نثبت وجود الله ونشأة الكون؟', en: 'How do we prove the existence of God and cosmic origins?' },
      'adam-kaaba': { ar: 'ما هو تاريخ بناء الكعبة وإعادة بنائها؟', en: 'What is the full history of building the Kaaba?' },
      'isa-maryam': { ar: 'ما حقيقة سيدنا عيسى والسيدة مريم وآية النساء ١٥٧؟', en: 'What is the Quranic truth about Jesus and Mary and Surah An-Nisa 4:157?' },
      'quran-sunnah': { ar: 'كيف حُفظ القرآن الكريم والسنّة النبوية؟', en: 'How were the Quran and Sunnah preserved?' },
      mutashabihat: { ar: 'كيف نفهم الآيات المتشابهات وسياق آيات القتال؟', en: 'How do we understand Quranic Mutashabihat and context?' },
      'cosmic-verses': { ar: 'هل القرآن يقول إن الأرض مسطحة أم كروية؟', en: 'Does the Quran say the Earth is flat or spherical?' },
      'ethics-society': { ar: 'لماذا نصيب الذكر مثل حظ الأنثيين في الميراث وكيف يبني الإسلام المجتمع؟', en: 'What is the justice of women’s inheritance and Islamic ethics?' },
    };

    return {
      replyLang,
      replyLocale,
      text: isArabicReply
        ? `موسوعة «اليقين والرد على الشبهات» تضم ٢٢ ملفاً وبطاقة موثّقة، وفهرس «بطاقة الشبهة والجواب الحاسم»، واختبار ترسيخ اليقين (١٢ سؤالاً)، و٣ مسارات بشهادات إتمام؛ اختر الموضوع الذي يشغلك وسأعرض لك الحجة فوراً:`
        : `Our Yaqeen & Answering Doubts encyclopedia features 22 verified dossiers, Official Doubt & Answer Cards, a 12-question Mastery Quiz, and 3 Certified Tracks. Choose a topic below or open the full encyclopedia:`,
      findings: [
        {
          id: 'yaqeen:overview',
          kind: 'encyclopedia',
          sectionLabel: isArabicReply ? 'افتح موسوعة اليقين والرد على الشبهات كاملة' : 'Open Yaqeen & Answering Doubts Encyclopedia',
          reference: isArabicReply ? '٢٢ ملفاً وبطاقة موثّقة · اختبار ١٢ سؤالاً · ٣ مسارات بشهادات' : '22 Verified Dossiers & Cards · 12-Question Quiz · 3 Tracks',
          snippet: isArabicReply
            ? 'براهين وجود الله والتوحيد والفطرة · دلائل النبوة وإعجاز القرآن والسنة · الرد العلمي على الشبهات المعاصرة · بطاقات الشبهة والجواب الحاسم · اختبار اليقين.'
            : 'Proofs of God, Oneness & Fitrah · Prophethood, Quran & Sunnah · Scientific answers to modern doubts · Official Doubt Cards · Mastery Quiz.',
          route: { view: 'encyclopedia', slug: 'yaqeen' },
        },
      ],
      clarification: {
        prompt: clarifyPrompts[loc] || clarifyPrompts.en,
        options: YAQEEN_CHAPTERS.map((ch) => ({
          label: ch.title[loc] || ch.title.ar,
          query: isArabicReply
            ? chapterQuickQueries[ch.id]?.ar || ch.title.ar
            : chapterQuickQueries[ch.id]?.en || ch.title.en,
        })),
      },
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

  // 5d-2. Full Tazkiyah Encyclopedia Search (13 Dossiers: True Zuhd, Tawakkul vs Tawakul, Prophetic/Chivalry/Sahabah Ethics, Soul Levels + 10 Heart Healing Cards + 7-Day Tracks)
  const scoredTazkiyahDossiers = TAZKIYAH_DOSSIERS.map((d) => {
    let score = 0;
    const allKw = [...d.keywordsAr, ...d.keywordsEn];
    for (const kw of allKw) {
      const nkw = normalizeArabicText(kw).toLowerCase();
      if (nkw.length >= 3 && normRaw.toLowerCase().includes(nkw)) {
        score += nkw.length >= 6 ? 12 : 7;
      }
    }
    const normTitle = normalizeArabicText(d.titleAr).toLowerCase();
    if (normRaw.toLowerCase().includes(normTitle)) score += 18;
    const normTitleEn = d.titleEn.toLowerCase();
    if (normRaw.toLowerCase().includes(normTitleEn)) score += 18;
    return { dossier: d, score };
  })
    .filter((x) => x.score >= 7)
    .sort((a, b) => b.score - a.score);

  const scoredHeartCards = HEART_HEALING_CARDS.map((c) => {
    let score = 0;
    const allKw = [...c.keywordsAr, ...c.keywordsEn];
    for (const kw of allKw) {
      const nkw = normalizeArabicText(kw).toLowerCase();
      if (nkw.length >= 3 && normRaw.toLowerCase().includes(nkw)) {
        score += nkw.length >= 5 ? 11 : 6;
      }
    }
    return { card: c, score };
  })
    .filter((x) => x.score >= 10)
    .sort((a, b) => b.score - a.score);

  if (scoredTazkiyahDossiers.length > 0) {
    const top = scoredTazkiyahDossiers[0].dossier;
    const findings: ChatbotFindingItem[] = [
      {
        id: `tazkiyah:dossier:${top.id}`,
        kind: 'entry',
        sectionLabel: replyLang === 'ar' ? 'التزكية والأخلاق وبناء النفس' : 'Tazkiyah, Ethics & Soul Building',
        reference: replyLang === 'ar' ? top.titleAr : top.titleEn,
        snippet:
          replyLang === 'ar'
            ? `${top.summaryAr} — القاعدة الذهبية: «${top.goldenRuleAr}»`
            : `${top.summaryEn} — Golden Rule: "${top.goldenRuleEn}"`,
        route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: top.id },
      },
      {
        id: `tazkiyah:quran:${top.id}`,
        kind: 'quran',
        sectionLabel: replyLang === 'ar' ? 'الشاهد القرآني' : 'Quranic Proof',
        reference: replyLang === 'ar' ? top.quranRefAr : top.quranRefEn,
        snippet:
          replyLang === 'ar'
            ? `﴿${top.quranVerseAr}﴾ — ${top.quranMeaningAr}`
            : `﴿${top.quranVerseAr}﴾ — ${top.quranMeaningEn}`,
        route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: top.id },
        surahNumber: top.quranRef.surah,
        ayahNumber: top.quranRef.ayah,
      },
    ];
    if (scoredHeartCards.length > 0) {
      const hc = scoredHeartCards[0].card;
      findings.push({
        id: `tazkiyah:heartcard:${hc.id}`,
        kind: 'entry',
        sectionLabel: replyLang === 'ar' ? 'بطاقة علاج قلبية مرتبطة' : 'Related Heart Healing Card',
        reference: replyLang === 'ar' ? hc.diseaseAr : hc.diseaseEn,
        snippet: replyLang === 'ar' ? `${hc.propheticCureAr} · التدريب اليومي: ${hc.dailyExerciseAr}` : `${hc.propheticCureEn} · Daily Action: ${hc.dailyExerciseEn}`,
        route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: hc.id },
      });
    }
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `إليك الجواب الموثّق من موسوعة «التزكية والأخلاق وبناء النفس» حول «${top.titleAr}»:`
          : `Here is the verified answer from Al-Zahid’s Tazkiyah & Ethics Encyclopedia on "${top.titleEn}":`,
      findings,
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  if (scoredHeartCards.length > 0) {
    const hc = scoredHeartCards[0].card;
    return {
      replyLang,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `إليك بطاقة العلاج القلبي الموثّقة لـ «${hc.diseaseAr}» من موسوعة التزكية والأخلاق:`
          : `Here is the verified Heart Healing Card for "${hc.diseaseEn}":`,
      findings: [
        {
          id: `tazkiyah:heartcard:${hc.id}`,
          kind: 'entry',
          sectionLabel: replyLang === 'ar' ? 'بطاقات علاج أمراض القلوب' : 'Heart Healing Cards',
          reference: replyLang === 'ar' ? hc.diseaseAr : hc.diseaseEn,
          snippet:
            replyLang === 'ar'
              ? `العلاج القرآني: ${hc.quranCureAr} · العلاج النبوي: ${hc.propheticCureAr} · تدريب اليوم: ${hc.dailyExerciseAr}`
              : `Quranic Cure: ${hc.quranCureEn} · Prophetic Cure: ${hc.propheticCureEn} · Daily Exercise: ${hc.dailyExerciseEn}`,
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: hc.id },
          surahNumber: hc.quranRef.surah,
          ayahNumber: hc.quranRef.ayah,
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: hc.id === 'cure-anxiety-distress',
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
    'موسوعة التزكية',
    'التزكية والاخلاق',
    'التزكية والأخلاق',
    'tazkiyah track',
    '7 day track',
    'tazkiyah',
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
          ? `إليك «${tr.titleAr}» من موسوعة التزكية والأخلاق وبناء النفس (${SEVEN_SOUL_LEVELS.length} مراتب للنفس، ١٣ ملفاً، ١٠ بطاقات علاج قلبي، و٥ مسارات عملية):`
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
          route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: matchedTrack ? 'tazkiyah-tracks' : undefined },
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
    'حفظ اسماء الله',
    'اختبار اسماء الله',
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
    const deep = getAsmaDeepProfile(chosen);
    return {
      replyLang,
      replyLocale,
      text: matchedAsma
        ? replyLang === 'ar'
          ? `من موسوعة أسماء الله الحسنى الموسّعة — اسم الله «${chosen.arabic}» (${chosen.number}/٩٩):`
          : `${nativeCopy.intro(`${chosen.arabic} (${chosen.transliteration})`)}`
        : replyLang === 'ar'
          ? `من موسوعة أسماء الله الحسنى الموسّعة (٩٩ اسماً مع التدبّر ومسار الحفظ والاختبار) — اسم الله للتدبّر اليوم:`
          : `From the Expanded 99 Names of Allah Encyclopedia (Contemplation, Hifz Tracker & Quiz) — Name for Today:`,
      findings: [
        {
          id: `tool:asma:${chosen.number}`,
          kind: 'encyclopedia',
          sectionLabel:
            replyLang === 'ar'
              ? 'موسوعة أسماء الله الحسنى (٩٩ اسماً) · العقيدة'
              : '99 Names of Allah Encyclopedia · Islamic Creed',
          reference:
            replyLang === 'ar'
              ? `${chosen.arabic} (${chosen.number}/٩٩) — ${chosen.quranRefAr}`
              : `${chosen.arabic} (${chosen.transliteration} · #${chosen.number}/99)`,
          snippet:
            replyLang === 'ar'
              ? `${chosen.meaningAr} • حظّ العبد من الاسم: ${deep.servantShareAr} • متى تدعو به: ${deep.whenToInvokeAr} • الدعاء الجامع: «${deep.expandedDuaAr}»`
              : `${chosen.meaningEn} • Practical share: ${deep.servantShareEn} • When to invoke: ${deep.whenToInvokeEn} • Dua: "${deep.expandedDuaEn}"`,
          route: { view: 'encyclopedia', slug: 'aqidah', branchId: 'aqidah-asma' },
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
    // Deep typo-tolerant rescue across all 13 Grand Scholars (78 chapters), Fiqh al-Sunnah & Deep Yaqeen Q&A
    const rescueBrainHit = searchRafiqiEncyclopediaBrain({
      userMessage,
      replyLocale,
      replyLang,
      mode: 'deep_rescue',
    });
    if (rescueBrainHit) {
      return rescueBrainHit;
    }

    const vocabulary = [
      ...searchableEntries.map((e) => (replyLang === 'ar' ? e.titleAr : e.titleEn || e.titleAr)),
      ...ENCYCLOPEDIAS.map((e) => e.shortTitle[replyLang]),
    ];
    const didYouMean = findDidYouMeanSuggestion(focusedQuery, vocabulary);

    return {
      replyLang,
      text:
        replyLang === 'ar'
          ? `لم أجد إجابة موثّقة دقيقة لسؤالك «${focusedQuery}» — سيتم إيصال سؤالك للدعم الفني والفريق العلمي للرد عليك، هل أنت موافق؟`
          : `I couldn't find a verified answer for "${focusedQuery}" right now — would you like me to forward your question to Support and our scholarly team?`,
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
    localReply.schoolRadioRequest ||
    localReply.openFounderModal ||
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

  // Tier 1: High-signal Yaqeen / Doubts / Apologetics / Youth Faith / Debates / Azhar Library queries
  // (lazy dynamic import so the Yaqeen Atlas bundles stay split out of initial load)
  if (scope === 'all') {
    try {
      const yaqeenBridge = await import('./rafiqiYaqeenAtlasBridge');
      if (yaqeenBridge.isYaqeenPriorityQuery(params.userMessage, params.activeEncyclopediaId)) {
        const atlasMatch = await yaqeenBridge.queryYaqeenAtlasForRafiqi({
          userMessage: params.userMessage,
          uiLang: params.uiLang,
          uiLocale: replyLocale,
          activeEncyclopediaId: params.activeEncyclopediaId,
          allowBroadFallback: params.activeEncyclopediaId === 'yaqeen',
        });
        if (atlasMatch) {
          return atlasMatch.reply;
        }
      }
    } catch {
      // Non-fatal: continue with standard Quran + Sunnah + Entries search
    }
  }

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

  // Tier 2: Rescue unanswered queries OR enrich general queries with curated Yaqeen Atlas entries & Al-Azhar library
  if (scope === 'all') {
    try {
      const yaqeenBridge = await import('./rafiqiYaqeenAtlasBridge');
      const atlasRescue = await yaqeenBridge.queryYaqeenAtlasForRafiqi({
        userMessage: params.userMessage,
        uiLang: params.uiLang,
        uiLocale: replyLocale,
        activeEncyclopediaId: params.activeEncyclopediaId,
        allowBroadFallback: combinedFindings.length === 0,
      });
      if (atlasRescue) {
        if (combinedFindings.length === 0) {
          return atlasRescue.reply;
        }
        if (atlasRescue.isCuratedEntry && atlasRescue.findings.length > 0) {
          // Append the primary curated Yaqeen Atlas proof card alongside Quran & Sunnah hits
          combinedFindings.push(atlasRescue.findings[0]);
        }
      }
    } catch {
      // Non-fatal fallback
    }
  }

  // If nothing matched in Quran/Hadith/Entries/Yaqeen Atlas
  if (combinedFindings.length === 0) {
    return {
      ...localReply,
      replyLocale,
      text:
        replyLang === 'ar'
          ? `لم أجد إجابة موثّقة دقيقة لسؤالك «${focused}» — سيتم إيصال سؤالك للدعم الفني والفريق العلمي للرد عليك، هل أنت موافق؟`
          : `I couldn't find a verified answer for "${focused}" right now — would you like me to forward your question to Support and our scholarly team?`,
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
