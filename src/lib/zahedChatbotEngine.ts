import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { FOUNDATIONAL_CONTENT_RECORDS } from '../data/foundationalEntries';
import {
  buildExcerptSnippet,
  findDidYouMeanSuggestion,
  normalizeArabicText,
  scoreDocumentAgainstQuery,
} from './arabicSearch';
import { getCountryLabel } from './demographics';
import { fetchHadithSectionCached, HADITH_COLLECTIONS } from './hadithOfflineService';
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
  if (/[a-zA-Z]/.test(trimmed)) return 'en';
  return fallbackLang;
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
  publishedEntries: ContentEntryRecord[];
  glossary: EgyptianGlossaryEntry[];
  activeEncyclopediaId?: string;
  userName?: string;
  userContext?: ChatbotUserContext;
}): ChatbotEngineReply {
  const {
    userMessage,
    uiLang,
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

  const replyLang = detectQueryLanguage(userMessage, uiLang);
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

  // 3. Greeting
  if (
    (replyLang === 'ar' && isShortConversationalOnly(normRaw, GREETING_PATTERNS_AR)) ||
    (replyLang === 'en' && isShortConversationalOnly(normRaw, GREETING_PATTERNS_EN))
  ) {
    return {
      replyLang,
      text:
        replyLang === 'ar'
          ? `وعليكم السلام ورحمة الله وبركاته${addr.vocativeAr ? ` ${addr.vocativeAr}` : ''}. كيف أساعدك اليوم؟`
          : `Peace and greetings${addr.firstName ? `, ${addr.firstName}` : ''}. What are you looking for today?`,
      clarification: {
        prompt: replyLang === 'ar' ? 'اختر سريعاً أو اكتب سؤالك:' : 'Quick picks or type your question:',
        options:
          replyLang === 'ar'
            ? [
                { label: 'آيات عن الصبر', query: 'آيات عن الصبر في القرآن فقط' },
                { label: 'أحاديث الأخلاق', query: 'الأخلاق في السنة النبوية فقط' },
                { label: 'أحكام الوضوء', query: 'الوضوء والطهارة' },
              ]
            : [
                { label: 'Verses on patience', query: 'patience in quran only' },
                { label: 'Hadith on character', query: 'character in hadith only' },
                { label: 'Wudu guide', query: 'Purification Wudu' },
              ],
      },
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 4. Thanks
  if (
    (replyLang === 'ar' && isShortConversationalOnly(normRaw, THANKS_PATTERNS_AR)) ||
    (replyLang === 'en' && isShortConversationalOnly(normRaw, THANKS_PATTERNS_EN))
  ) {
    return {
      replyLang,
      text:
        replyLang === 'ar'
          ? 'وجزاك الله خيراً! تحت أمرك في أي سؤال آخر.'
          : 'You are most welcome! Ask anytime.',
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5. Vague / Ambiguous query -> ask clarifying options right away!
  const focusedQuery = extractFocusedSearchQuery(userMessage);
  const isVague =
    focusedQuery.length < 2 ||
    (normRaw.split(' ').length <= 4 && containsAnyPhrase(normRaw, VAGUE_REQUEST_PATTERNS));

  if (isVague) {
    return {
      replyLang,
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
                { label: 'أحاديث من السنة النبوية', query: 'أحاديث عن الأعمال بالنيات في السنة فقط' },
                { label: 'أذكار الصباح والمساء', query: 'أذكار الصباح والمساء' },
                { label: 'أحكام الصلاة والطهارة', query: 'الطهارة والوضوء' },
              ]
            : [
                { label: 'Quran Verses', query: 'mercy in quran only' },
                { label: 'Prophetic Hadiths', query: 'intentions in hadith only' },
                { label: 'Daily Adhkar', query: 'morning adhkar' },
                { label: 'Prayer & Wudu', query: 'Purification Wudu' },
              ],
      },
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 5b. Direct concise tool shortcuts (خطة ختم القرآن، حاسبة الزكاة، علم المواريث، الابتهالات والتواشيح، التلاوات النادرة)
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
  ];

  for (const tool of toolShortcuts) {
    if (containsAnyPhrase(normRaw, tool.patterns)) {
      return {
        replyLang,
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
  publishedEntries: ContentEntryRecord[];
  glossary: EgyptianGlossaryEntry[];
  activeEncyclopediaId?: string;
  userContext?: ChatbotUserContext;
}): Promise<ChatbotEngineReply> {
  const localReply = answerWithAlZahidEngine(params);
  const normRaw = normalizeArabicText(params.userMessage);

  // Return immediately for distress, identity, greeting, thanks, vague prompts, or direct tool shortcuts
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
  const replyLang = localReply.replyLang;

  const quranLimit = scope === 'quran_only' ? 4 : scope === 'hadith_only' ? 0 : 2;
  const hadithLimit = scope === 'hadith_only' ? 4 : scope === 'quran_only' ? 0 : 2;

  const [quranHits, hadithFindings] = await Promise.all([
    quranLimit > 0
      ? searchAllQuranAyahs(focused, replyLang, quranLimit).catch(() => [])
      : Promise.resolve([]),
    hadithLimit > 0
      ? searchQuickHadiths(focused, replyLang, hadithLimit).catch(() => [])
      : Promise.resolve([]),
  ]);

  const quranFindings: ChatbotFindingItem[] = quranHits.map((h) => ({
    id: `quran:${h.surahNumber}:${h.ayahNumber}`,
    kind: 'quran',
    sectionLabel: replyLang === 'ar' ? 'في القرآن الكريم' : 'In the Noble Quran',
    reference:
      replyLang === 'ar'
        ? `سورة ${h.surahNameAr} — آية ${h.ayahNumber}`
        : `Surah ${h.surahNameEn} — Ayah ${h.ayahNumber}`,
    snippet: replyLang === 'ar' ? `﴿ ${trimSnippet(h.text, 210)} ﴾` : `"${trimSnippet(h.text, 210)}"`,
    route: { view: 'encyclopedia', slug: 'quran' },
    surahNumber: h.surahNumber,
    ayahNumber: h.ayahNumber,
  }));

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
      text:
        replyLang === 'ar'
          ? `لم أجد نصاً مباشراً لـ «${focused}». هل تقصد البحث بطريقة أخرى؟`
          : `No direct result found for "${focused}". Could you clarify what you mean?`,
      clarification: {
        prompt: replyLang === 'ar' ? 'جرّب تحديد المجال:' : 'Try narrowing it down:',
        options:
          replyLang === 'ar'
            ? [
                { label: `البحث في القرآن عن: ${focused}`, query: `${focused} في القرآن فقط` },
                { label: `البحث في السنة عن: ${focused}`, query: `${focused} في السنة فقط` },
              ]
            : [
                { label: `Search Quran for: ${focused}`, query: `${focused} quran only` },
                { label: `Search Hadith for: ${focused}`, query: `${focused} hadith only` },
              ],
      },
      isUnanswered: true,
    };
  }

  // Concise direct 1-line intro (Zero boasting, Zero long presentations!)
  let intro = '';
  if (replyLang === 'ar') {
    if (scope === 'quran_only') {
      intro = `من آيات القرآن الكريم عن «${focused}»:`;
    } else if (scope === 'hadith_only') {
      intro = `مما ورد في السنة النبوية عن «${focused}»:`;
    } else {
      intro = `إليك أبرز ما ورد عن «${focused}»:`;
    }
    if (localReply.fatwaDisclaimer) {
      intro += '\n(للتوضيح العام فقط — وللفتوى في الحالات الخاصة يُرجع لدار الإفتاء أو الأزهر)';
    }
  } else {
    if (scope === 'quran_only') {
      intro = `Quran verses on "${focused}":`;
    } else if (scope === 'hadith_only') {
      intro = `Prophetic narrations on "${focused}":`;
    } else {
      intro = `Key results for "${focused}":`;
    }
  }

  // Offer concise clarifying follow-up when user asked a broad topic without specifying Quran vs Sunnah
  let clarification: ChatbotClarification | undefined;
  if (scope === 'all') {
    clarification = {
      prompt:
        replyLang === 'ar'
          ? 'هل تريد التخصيص أكثر؟'
          : 'Would you like to narrow this down?',
      options:
        replyLang === 'ar'
          ? [
              { label: 'في القرآن فقط', query: `${focused} في القرآن فقط` },
              { label: 'في السنة النبوية فقط', query: `${focused} في السنة فقط` },
              { label: 'القرآن والسنة معاً', query: `${focused} في القرآن والسنة` },
            ]
          : [
              { label: 'Quran only', query: `${focused} quran only` },
              { label: 'Sunnah only', query: `${focused} hadith only` },
              { label: 'Both together', query: `${focused} in quran and sunnah` },
            ],
    };
  }

  return {
    ...localReply,
    text: intro,
    findings: combinedFindings,
    clarification,
    sources: [],
    isUnanswered: false,
  };
}
