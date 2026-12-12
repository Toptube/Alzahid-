import { normalizeArabicText } from './arabicSearch';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import type { AppRoute } from '../types/zahed';

export const ACCESSIBLE_VOICE_KEY = 'zahed_rafiqi_accessible_voice_v1';
export const ACCESSIBLE_VOICE_EVENT = 'zahed:accessible-voice-changed';
export const ACCESSIBLE_SILENCE_MS = 3000; // Minimum 3 seconds silence before auto-send

export function loadAccessibleVoiceMode(): boolean {
  try {
    return localStorage.getItem(ACCESSIBLE_VOICE_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveAccessibleVoiceMode(enabled: boolean): void {
  try {
    localStorage.setItem(ACCESSIBLE_VOICE_KEY, enabled ? '1' : '0');
  } catch {
    // ignore storage quota errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent(ACCESSIBLE_VOICE_EVENT, { detail: { enabled } })
    );
  }
}

export interface RafiqiNumberedChoice {
  number: number;
  labelAr: string;
  labelEn: string;
  route?: AppRoute;
  launchMode?: 'read_only' | 'read_and_listen';
  surahNumber?: number;
  query?: string;
  confirmAr: string;
  confirmEn: string;
}

export type VoiceCommandAction =
  | {
      kind: 'navigate';
      route: AppRoute;
      launchMode?: 'read_only' | 'read_and_listen';
      confirmAr: string;
      confirmEn: string;
    }
  | {
      kind: 'open_surah';
      surahNumber: number;
      surahNameAr: string;
      surahNameEn: string;
      launchMode: 'read_only' | 'read_and_listen';
      confirmAr: string;
      confirmEn: string;
    }
  | {
      kind: 'disambiguate';
      promptAr: string;
      promptEn: string;
      choices: RafiqiNumberedChoice[];
    }
  | { kind: 'select_choice'; number: number }
  | { kind: 'open_finding'; index: number; confirmAr: string; confirmEn: string }
  | { kind: 'close_rafiqi'; confirmAr: string; confirmEn: string }
  | { kind: 'stop_speaking' };

const OPEN_INTENT_VERBS = [
  'افتح',
  'افتحلي',
  'افتح لي',
  'ادخل',
  'دخلني',
  'وديني',
  'روح',
  'اذهب',
  'انتقل',
  'ارجع',
  'رجعني',
  'عايز',
  'عاوز',
  'اريد',
  'أريد',
  'ابغى',
  'محتاج',
  'نفسي',
  'اقرا',
  'أقرأ',
  'اقرأ',
  'قراءة',
  'اسمع',
  'أسمع',
  'استمع',
  'استماع',
  'شغل',
  'شغّل',
  'وريني',
  'هات',
  'جيبلي',
  'ابدا',
  'ابدأ',
  'ممكن',
  'لو سمحت',
  'open',
  'go to',
  'navigate to',
  'take me to',
  'want to',
  'i want',
  'read',
  'listen',
  'play',
];

/** Questions that should ALWAYS go to the scholarly encyclopedia search engine instead of section jump */
const SCHOLARLY_QUESTION_GUARDS = [
  'ما حكم',
  'ايه حكم',
  'هل يجوز',
  'هل يبطل',
  'هل يفسد',
  'ما معنى',
  'ايه معنى',
  'تفسير',
  'سبب نزول',
  'اسباب نزول',
  'كم عدد',
  'من هو',
  'من هي',
  'لماذا',
  'ليه',
  'كيف',
  'ازاي',
  'حديث عن',
  'اية عن',
  'آية عن',
  'دليل على',
  'الفرق بين',
  'شروط',
  'اركان',
  'بطلان',
  'what is',
  'who is',
  'how to',
  'ruling on',
  'meaning of',
  'tafsir of',
  'explain',
];

const LISTEN_VERBS = [
  'اسمع',
  'أسمع',
  'استمع',
  'استماع',
  'شغل',
  'شغّل',
  'تلاوة',
  'بصوت',
  'listen',
  'play',
  'audio',
  'recite',
];

const READ_VERBS = [
  'اقرا',
  'أقرأ',
  'اقرأ',
  'قراءة',
  'قراءه',
  'ورد',
  'وردي',
  'تصفح',
  'read',
];

function hasOpenIntent(norm: string, rawLower: string): boolean {
  return OPEN_INTENT_VERBS.some(
    (v) => norm.includes(normalizeArabicText(v)) || rawLower.includes(v)
  );
}

function isScholarlyQuestion(norm: string, rawLower: string): boolean {
  return SCHOLARLY_QUESTION_GUARDS.some(
    (g) => norm.includes(normalizeArabicText(g)) || rawLower.includes(g)
  );
}

function hasListenIntent(norm: string, rawLower: string): boolean {
  return LISTEN_VERBS.some(
    (v) => norm.includes(normalizeArabicText(v)) || rawLower.includes(v)
  );
}

function hasReadIntent(norm: string, rawLower: string): boolean {
  return READ_VERBS.some(
    (v) => norm.includes(normalizeArabicText(v)) || rawLower.includes(v)
  );
}

/**
 * Strips explicit trailing "إرسال" / "ابعت" / "send" voice trigger from dictated text
 * and reports whether the user explicitly requested immediate send.
 */
export function extractExplicitSendTrigger(text: string): {
  triggered: boolean;
  cleaned: string;
} {
  const trimmed = text.trim();
  const reAr = /(?:\s+|^)(?:إرسال|ارسال|ابعت|أرسل|ارسل)[.!؟?]*$/i;
  const reEn = /(?:\s+|^)(?:send now|send message|send)[.!?]*$/i;
  if (reAr.test(trimmed)) {
    return { triggered: true, cleaned: trimmed.replace(reAr, '').trim() };
  }
  if (reEn.test(trimmed)) {
    return { triggered: true, cleaned: trimmed.replace(reEn, '').trim() };
  }
  return { triggered: false, cleaned: trimmed };
}

/**
 * Recognizes numbered choice replies ("1", "١", "واحد", "الأول", "رقم ٢", "ثاني اختيار", "two", etc.)
 */
function parseNumberedChoiceReply(rawText: string, norm: string): number | null {
  const trimmed = rawText.trim().replace(/[.!؟?،,]+$/g, '');
  const toWestern = trimmed.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  if (/^[1-5]$/.test(toWestern)) {
    return Number(toWestern);
  }

  const wordCount = norm.split(' ').filter(Boolean).length;
  if (wordCount > 4) return null;

  const numMap: Array<{ n: number; patterns: string[] }> = [
    {
      n: 1,
      patterns: [
        'واحد',
        'الاول',
        'الأول',
        'الاولى',
        'الأولى',
        'رقم 1',
        'رقم واحد',
        'اختار 1',
        'اختار واحد',
        'الاختيار الاول',
        'الخيار الاول',
        'one',
        'first',
        'option 1',
        'number 1',
      ],
    },
    {
      n: 2,
      patterns: [
        'اتنين',
        'اثنين',
        'اثنان',
        'التاني',
        'الثاني',
        'التانية',
        'الثانية',
        'رقم 2',
        'رقم اتنين',
        'رقم اثنين',
        'اختار 2',
        'اختار اتنين',
        'الاختيار الثاني',
        'الخيار الثاني',
        'two',
        'second',
        'option 2',
        'number 2',
      ],
    },
    {
      n: 3,
      patterns: [
        'تلاتة',
        'ثلاثة',
        'ثلاث',
        'التالت',
        'الثالث',
        'التالتة',
        'الثالثة',
        'رقم 3',
        'رقم تلاتة',
        'رقم ثلاثة',
        'اختار 3',
        'الاختيار الثالث',
        'الخيار الثالث',
        'three',
        'third',
        'option 3',
        'number 3',
      ],
    },
    {
      n: 4,
      patterns: ['اربعة', 'أربعة', 'الرابع', 'الرابعة', 'رقم 4', 'four', 'fourth', 'option 4'],
    },
    {
      n: 5,
      patterns: ['خمسة', 'الخامس', 'الخامسة', 'رقم 5', 'five', 'fifth', 'option 5'],
    },
  ];

  const normalizedDigits = norm.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  for (const entry of numMap) {
    if (
      entry.patterns.some((p) => {
        const pn = normalizeArabicText(p);
        return normalizedDigits === pn || normalizedDigits.includes(pn);
      })
    ) {
      return entry.n;
    }
  }
  return null;
}

/**
 * Matches direct Surah requests like «عايز أقرأ سورة الكهف», «شغّل سورة البقرة», «افتح سورة يس».
 */
function matchDirectSurahCommand(
  norm: string,
  rawLower: string
): Extract<VoiceCommandAction, { kind: 'open_surah' }> | null {
  const mentionsSurahWord =
    norm.includes(normalizeArabicText('سورة')) ||
    norm.includes(normalizeArabicText('سوره')) ||
    rawLower.includes('surah') ||
    rawLower.includes('sura');

  const wantsAction = hasOpenIntent(norm, rawLower) || mentionsSurahWord;
  if (!wantsAction) return null;

  // Sort longer Surah names first so "ال عمران" beats shorter substrings cleanly
  const sortedSurahs = [...QURAN_SURAHS].sort((a, b) => b.nameAr.length - a.nameAr.length);

  for (const s of sortedSurahs) {
    const cleanNameAr = normalizeArabicText(s.nameAr.replace(/^سورة\s+/, ''));
    const bareNameAr = cleanNameAr.replace(/^ال/, '');
    const cleanNameEn = s.nameEn.toLowerCase();

    const exactArMatch =
      norm.includes(normalizeArabicText(`سورة ${cleanNameAr}`)) ||
      norm.includes(normalizeArabicText(`سوره ${cleanNameAr}`)) ||
      (bareNameAr.length >= 2 &&
        (norm.includes(normalizeArabicText(`سورة ${bareNameAr}`)) ||
          norm.includes(normalizeArabicText(`سوره ${bareNameAr}`)))) ||
      (cleanNameAr.length >= 3 &&
        hasOpenIntent(norm, rawLower) &&
        new RegExp(`(?:^|\\s)(?:ال)?${bareNameAr}(?:$|\\s)`).test(norm));

    const exactEnMatch =
      rawLower.includes(`surah ${cleanNameEn}`) ||
      rawLower.includes(`sura ${cleanNameEn}`) ||
      (hasOpenIntent(norm, rawLower) && rawLower.includes(cleanNameEn));

    if (exactArMatch || exactEnMatch) {
      const wantsListen = hasListenIntent(norm, rawLower);
      const launchMode: 'read_only' | 'read_and_listen' = wantsListen
        ? 'read_and_listen'
        : 'read_only';
      const surahLabel = s.nameAr.startsWith('سورة') ? s.nameAr : `سورة ${s.nameAr}`;
      return {
        kind: 'open_surah',
        surahNumber: s.number,
        surahNameAr: surahLabel,
        surahNameEn: `Surah ${s.nameEn}`,
        launchMode,
        confirmAr: wantsListen
          ? `حاضر، فتحتلك ${surahLabel} الآن بوضع القراءة والاستماع.`
          : `حاضر، فتحتلك ${surahLabel} الآن بوضع القراءة الصافية. قراءة مباركة!`,
        confirmEn: wantsListen
          ? `Opening Surah ${s.nameEn} in Read & Listen mode now.`
          : `Opening Surah ${s.nameEn} in Pure Reading mode now.`,
      };
    }
  }

  return null;
}

/**
 * Recognizes hands-free voice commands, natural conversational Egyptian/Arabic intents,
 * direct Surah launches, and numbered choice disambiguation (1 / 2 / 3).
 */
export function resolveVoiceNavigationCommand(rawText: string): VoiceCommandAction | null {
  const norm = normalizeArabicText(rawText);
  const rawLower = rawText.trim().toLowerCase();
  if (!norm) return null;

  // 1. Stop speaking command
  if (
    /^(اسكت|توقف|اوقف الصوت|وقف الصوت|كفاية|بس|stop|quiet|silence)$/.test(norm) ||
    rawLower === 'stop speaking'
  ) {
    return { kind: 'stop_speaking' };
  }

  // 2. Close Rafiqi command
  if (
    /(اقفل|اغلق|قفل|غلق|close).*(رفيقي|المساعد|الشات|المحادثة|rafiqi|chat)/.test(norm) ||
    /^(اقفل|اغلق|اغلاق|close rafiqi)$/.test(norm)
  ) {
    return {
      kind: 'close_rafiqi',
      confirmAr: 'حاضر، هقفل نافذة رفيقي دلوقتي. تقدر تفتحني تاني في أي وقت.',
      confirmEn: 'Closing Rafiqi now. You can open me again anytime.',
    };
  }

  // 3. Numbered Choice Selection ("1", "١", "واحد", "الأول", "رقم ٢", etc.)
  const chosenNum = parseNumberedChoiceReply(rawText, norm);
  if (chosenNum !== null) {
    return { kind: 'select_choice', number: chosenNum };
  }

  // 4. Open Finding #1 / #2 / #3 from the latest answer
  if (/(افتح|اعرض|ادخل|open).*(المصدر الاول|المصدر الأول|اول مصدر|first source)/.test(norm)) {
    return {
      kind: 'open_finding',
      index: 0,
      confirmAr: 'حاضر، فتحتلك المصدر الأول مباشرة.',
      confirmEn: 'Opening the first source now.',
    };
  }
  if (/(افتح|اعرض|ادخل|open).*(المصدر الثاني|المصدر التاني|تاني مصدر|second source)/.test(norm)) {
    return {
      kind: 'open_finding',
      index: 1,
      confirmAr: 'حاضر، فتحتلك المصدر الثاني مباشرة.',
      confirmEn: 'Opening the second source now.',
    };
  }
  if (/(افتح|اعرض|ادخل|open).*(المصدر الثالث|المصدر التالت|تالت مصدر|third source)/.test(norm)) {
    return {
      kind: 'open_finding',
      index: 2,
      confirmAr: 'حاضر، فتحتلك المصدر الثالث مباشرة.',
      confirmEn: 'Opening the third source now.',
    };
  }

  // Never hijack genuine scholarly/fiqh/tafsir questions — let the verified search engine answer them!
  if (isScholarlyQuestion(norm, rawLower)) {
    return null;
  }

  // 5. Direct Surah Launch («عايز أقرأ سورة الكهف», «شغّل سورة البقرة», «افتح سورة يس»)
  const surahCmd = matchDirectSurahCommand(norm, rawLower);
  if (surahCmd) {
    return surahCmd;
  }

  // 6. Natural Conversational Intents & Direct Navigation
  const wordCount = norm.split(' ').filter(Boolean).length;
  const wantsNav = hasOpenIntent(norm, rawLower) || wordCount <= 3;
  if (!wantsNav) return null;

  // Special smart handling for Quran requests (Read vs Listen vs Ambiguous 1/2/3 choices)
  const mentionsQuran =
    ['قران', 'القران', 'مصحف', 'المصحف', 'quran', 'mushaf'].some(
      (k) => norm.includes(normalizeArabicText(k)) || rawLower.includes(k)
    );
  const mentionsRadio =
    ['راديو', 'اذاعة', 'إذاعة', 'radio'].some(
      (k) => norm.includes(normalizeArabicText(k)) || rawLower.includes(k)
    );
  const mentionsKhatmah =
    ['ختمة', 'ختمه', 'khatmah'].some(
      (k) => norm.includes(normalizeArabicText(k)) || rawLower.includes(k)
    );
  const mentionsMemorization =
    ['حفظ', 'تسميع', 'مدرب الحفظ', 'memorization'].some(
      (k) => norm.includes(normalizeArabicText(k)) || rawLower.includes(k)
    );

  if (mentionsQuran && !mentionsRadio && !mentionsKhatmah && !mentionsMemorization) {
    const wantsRead = hasReadIntent(norm, rawLower);
    const wantsListen = hasListenIntent(norm, rawLower);

    if (wantsRead && !wantsListen) {
      return {
        kind: 'navigate',
        route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
        launchMode: 'read_only',
        confirmAr: 'حاضر، فتحتلك المصحف الشريف بوضع القراءة الصافية الآن. قراءة مباركة ومريحة!',
        confirmEn: 'Opening the Noble Mushaf in Pure Reading mode now.',
      };
    }

    if (wantsListen && !wantsRead) {
      return {
        kind: 'disambiguate',
        promptAr: 'تحب تسمع القرآن الكريم منين دلوقتي؟ اختر الرقم أو قوله بصوتك:',
        promptEn: 'How would you like to listen to the Noble Quran? Pick or say a number:',
        choices: [
          {
            number: 1,
            labelAr: 'المصحف المرتّل (قراءة واستماع لأي سورة)',
            labelEn: 'Recited Mushaf (Read & Listen to any Surah)',
            route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
            launchMode: 'read_and_listen',
            confirmAr: 'حاضر، فتحتلك المصحف المرتّل بوضع القراءة والاستماع.',
            confirmEn: 'Opening the Recited Mushaf in Read & Listen mode.',
          },
          {
            number: 2,
            labelAr: 'الراديو الإسلامي وإذاعة القرآن الكريم المباشرة',
            labelEn: 'Live Islamic Radio & Quran Broadcast',
            route: { view: 'radio' },
            confirmAr: 'حاضر، فتحتلك الراديو الإسلامي وإذاعة القرآن الكريم المباشرة.',
            confirmEn: 'Opening Live Islamic Radio now.',
          },
        ],
      };
    }

    // Broad ambiguous Quran request («عايز قرآن», «القرآن», «محتاج حاجة في القرآن») -> 1 / 2 / 3!
    return {
      kind: 'disambiguate',
      promptAr: 'من عيوني! تحب نفتح إيه في قسم القرآن الكريم؟ اختر رقم ١ أو ٢ أو ٣:',
      promptEn: 'What would you like to open in the Noble Quran section? Pick 1, 2, or 3:',
      choices: [
        {
          number: 1,
          labelAr: 'قراءة المصحف الشريف الآن (قراءة صافية)',
          labelEn: 'Read the Noble Mushaf now (Pure Reading)',
          route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
          launchMode: 'read_only',
          confirmAr: 'حاضر، فتحتلك المصحف الشريف بوضع القراءة الصافية الآن.',
          confirmEn: 'Opening the Noble Mushaf in Pure Reading mode.',
        },
        {
          number: 2,
          labelAr: 'الاستماع للتلاوات (قراءة واستماع) أو الراديو المباشر',
          labelEn: 'Listen to Recitations (Read & Listen)',
          route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
          launchMode: 'read_and_listen',
          confirmAr: 'حاضر، فتحتلك المصحف بوضع القراءة والاستماع.',
          confirmEn: 'Opening the Mushaf in Read & Listen mode.',
        },
        {
          number: 3,
          labelAr: 'الراديو الإسلامي وإذاعة القرآن الكريم المباشرة',
          labelEn: 'Live Islamic Radio & Quran Broadcast',
          route: { view: 'radio' },
          confirmAr: 'حاضر، فتحتلك الراديو الإسلامي وإذاعة القرآن المباشرة.',
          confirmEn: 'Opening Live Islamic Radio.',
        },
      ],
    };
  }

  const routes: Array<{
    patterns: string[];
    route: AppRoute;
    confirmAr: string;
    confirmEn: string;
  }> = [
    {
      patterns: ['الرئيسية', 'الصفحة الرئيسية', 'البيت', 'home page', 'main page', 'home'],
      route: { view: 'home' },
      confirmAr: 'تم الرجوع إلى الصفحة الرئيسية لموسوعة الزاهد.',
      confirmEn: 'Returned to the Al-Zahid home page.',
    },
    {
      patterns: ['الاحاديث القدسية', 'احاديث قدسية', 'حديث قدسي', 'الحديث القدسي', 'hadith qudsi', 'qudsi'],
      route: { view: 'encyclopedia', slug: 'hadith', branchId: 'qudsi' },
      confirmAr: 'فتحتلك قسم الأحاديث القدسية الصحيحة من الصحيحين.',
      confirmEn: 'Opened the Authentic Hadith Qudsi section.',
    },
    {
      patterns: ['السنة النبوية', 'الحديث الشريف', 'كتب الحديث', 'البخاري', 'مسلم', 'احاديث', 'hadith', 'sunnah'],
      route: { view: 'encyclopedia', slug: 'hadith', branchId: 'books' },
      confirmAr: 'فتحتلك موسوعة السنة النبوية والدواوين التسعة.',
      confirmEn: 'Opened the Prophetic Sunnah & Hadith encyclopedia.',
    },
    {
      patterns: ['الدعاء المستجاب', 'الادعية المستجابة', 'مجلدات الدعاء', 'الادعية', 'دعاء', 'ادعية', 'ادعي', 'duas', 'supplications'],
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'duas' },
      confirmAr: 'فتحتلك مجلدات الدعاء المستجاب من القرآن والسنة الصحيحة.',
      confirmEn: 'Opened the Authentic Duas volumes.',
    },
    {
      patterns: ['اذكار الصباح', 'اذكار المساء', 'الاذكار', 'اذكار', 'حصن المسلم', 'السبحة', 'مواقيت الصلاة', 'adhkar', 'prayer times'],
      route: { view: 'encyclopedia', slug: 'adhkar' },
      confirmAr: 'فتحتلك حصن المسلم والأذكار ومواقيت الصلاة.',
      confirmEn: 'Opened Adhkar & Prayer Times.',
    },
    {
      patterns: ['الفتاوى', 'فتاوى', 'فتوى', 'فقه الصيام', 'الاعتكاف', 'دار الافتاء', 'fatwas', 'fatwa'],
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fatwas' },
      confirmAr: 'فتحتلك باب الفتاوى والأحكام الموثّقة وفقه الصيام والاعتكاف.',
      confirmEn: 'Opened Verified Fatwas & Fasting Fiqh.',
    },
    {
      patterns: ['المواريث', 'حاسبة المواريث', 'الميراث', 'ميراث', 'inheritance'],
      route: { view: 'inheritance' },
      confirmAr: 'فتحتلك حاسبة المواريث الشرعية.',
      confirmEn: 'Opened the Islamic Inheritance Calculator.',
    },
    {
      patterns: ['الزكاة', 'حاسبة الزكاة', 'زكاة', 'zakah', 'zakat'],
      route: { view: 'zakah' },
      confirmAr: 'فتحتلك حاسبة الزكاة الشرعية.',
      confirmEn: 'Opened the Zakah Calculator.',
    },
    {
      patterns: ['الفقه', 'فقه السنة', 'الحج والعمرة', 'fiqh', 'hajj'],
      route: { view: 'encyclopedia', slug: 'fiqh' },
      confirmAr: 'فتحتلك موسوعة الفقه والفتاوى والشريعة.',
      confirmEn: 'Opened the Fiqh & Shariah encyclopedia.',
    },
    {
      patterns: ['شجرة النبوة', 'شجرة الانبياء', 'شجره الانبياء', 'شجره النبوه', 'prophets tree', 'tree of prophethood'],
      route: { view: 'encyclopedia', slug: 'prophets', branchId: 'tree' },
      confirmAr: 'فتحتلك شجرة النبوة التفاعلية للأنبياء الـ ٢٥ الكرام.',
      confirmEn: 'Opened the Interactive Prophetic Lineage Tree.',
    },
    {
      patterns: ['اولو العزم', 'أولو العزم', 'اولي العزم', 'ulul azm', 'five messengers'],
      route: { view: 'encyclopedia', slug: 'prophets', branchId: 'ulul-azm' },
      confirmAr: 'فتحتلك قسم أولي العزم الخمسة من الرسل عليهم الصلاة والسلام.',
      confirmEn: 'Opened the Five Ulul-Azm Messengers section.',
    },
    {
      patterns: ['معجزات الانبياء', 'معجزات الرسل', 'مواطن الانبياء', 'prophets miracles'],
      route: { view: 'encyclopedia', slug: 'prophets', branchId: 'miracles-lessons' },
      confirmAr: 'فتحتلك دليل معجزات الأنبياء ومواطن بعثتهم.',
      confirmEn: 'Opened the Miracles & Prophetic Geography guide.',
    },
    {
      patterns: ['موسوعة الانبياء', 'الأنبياء والرسل', 'الانبياء والرسل', 'قصص الانبياء', 'الـ ٢٥ نبي', 'prophets encyclopedia'],
      route: { view: 'encyclopedia', slug: 'prophets', branchId: 'tree' },
      confirmAr: 'فتحتلك موسوعة الأنبياء والرسل الكرام وشجرة النبوة التفاعلية.',
      confirmEn: 'Opened the Encyclopedia of the Noble Prophets.',
    },
    {
      patterns: ['الغزوات', 'غزوات', 'الفتوحات', 'غزوات الرسول', 'غزوة بدر', 'غزوة احد', 'غزوة الخندق', 'فتح مكة', 'ghazawat', 'battles'],
      route: { view: 'encyclopedia', slug: 'seerah', branchId: 'ghazawat' },
      confirmAr: 'فتحتلك المجلد الثالث: الغزوات والفتوحات الكبرى في موسوعة السيرة.',
      confirmEn: 'Opened Volume 3: Major Ghazawat & Conquests.',
    },
    {
      patterns: ['الشمائل', 'شمائل', 'الشمائل المحمدية', 'وصف الرسول', 'shamail'],
      route: { view: 'encyclopedia', slug: 'seerah', branchId: 'shamail' },
      confirmAr: 'فتحتلك كتاب الشمائل المحمدية للإمام الترمذي.',
      confirmEn: 'Opened Al-Shama’il al-Muhammadiyyah.',
    },
    {
      patterns: ['امهات المؤمنين', 'زوجات النبي', 'mothers of believers'],
      route: { view: 'encyclopedia', slug: 'seerah', branchId: 'mothers' },
      confirmAr: 'فتحتلك سير أمهات المؤمنين رضي الله عنهن.',
      confirmEn: 'Opened the Mothers of the Believers section.',
    },
    {
      patterns: ['الخلفاء', 'الخلفاء الراشدين', 'الخلفاء الراشدون', 'caliphs', 'khulafa'],
      route: { view: 'encyclopedia', slug: 'seerah', branchId: 'khulafa' },
      confirmAr: 'فتحتلك سير الخلفاء الراشدين رضي الله عنهم.',
      confirmEn: 'Opened the Rightly-Guided Caliphs section.',
    },
    {
      patterns: ['الصحابة', 'سير الصحابة', 'صحابة', 'companions', 'sahabah'],
      route: { view: 'encyclopedia', slug: 'seerah', branchId: 'sahabah' },
      confirmAr: 'فتحتلك قسم سير الصحابة الكرام رضي الله عنهم.',
      confirmEn: 'Opened the Noble Companions section.',
    },
    {
      patterns: ['السيرة', 'السيرة النبوية', 'حياة الرسول', 'سيرة النبي', 'seerah'],
      route: { view: 'encyclopedia', slug: 'seerah' },
      confirmAr: 'فتحتلك موسوعة السيرة النبوية والغزوات الكاملة.',
      confirmEn: 'Opened the Prophetic Seerah & Ghazawat encyclopedia.',
    },
    {
      patterns: ['الاربعون النووية', 'الاربعين النووية', 'اربعون نووية', 'اربعين نووية', 'forty hadith', 'nawawi'],
      route: { view: 'encyclopedia', slug: 'aqidah', branchId: 'nawawi' },
      confirmAr: 'فتحتلك الأربعين النووية مشروحة بالكامل.',
      confirmEn: 'Opened Al-Nawawi’s Forty Hadith explained.',
    },
    {
      patterns: ['اسماء الله', 'العقيدة', 'aqidah', '99 names'],
      route: { view: 'encyclopedia', slug: 'aqidah' },
      confirmAr: 'فتحتلك قسم العقيدة وأسماء الله الحسنى والأربعين النووية.',
      confirmEn: 'Opened Aqidah & 99 Names of Allah.',
    },
    {
      patterns: ['الختمة', 'ختمة القران', 'ختمه', 'khatmah'],
      route: { view: 'encyclopedia', slug: 'quran', branchId: 'khatmah' },
      confirmAr: 'فتحتلك خطة ختم القرآن الكريم.',
      confirmEn: 'Opened the Quran Khatmah planner.',
    },
    {
      patterns: ['الحفظ', 'مدرب الحفظ', 'التسميع', 'احفظ قران', 'memorization'],
      route: { view: 'memorization' },
      confirmAr: 'فتحتلك مدرّب الحفظ والتسميع الصوتي.',
      confirmEn: 'Opened the Quran Memorization & Voice Trainer.',
    },
    {
      patterns: ['الراديو', 'اذاعة القران', 'راديو القران', 'radio'],
      route: { view: 'radio' },
      confirmAr: 'فتحتلك الراديو الإسلامي المباشر.',
      confirmEn: 'Opened Live Islamic Radio.',
    },
    {
      patterns: ['التزكية', 'الاخلاق', 'تزكية', 'tazkiyah', 'ethics'],
      route: { view: 'encyclopedia', slug: 'tazkiyah' },
      confirmAr: 'فتحتلك مسارات التزكية والأخلاق.',
      confirmEn: 'Opened Tazkiyah & Ethics.',
    },
    {
      patterns: ['كبار العلماء', 'المكتبة', 'العلماء', 'scholars', 'library'],
      route: { view: 'encyclopedia', slug: 'library' },
      confirmAr: 'فتحتلك مكتبة كبار العلماء الأزهريين.',
      confirmEn: 'Opened the Grand Scholars Library.',
    },
    {
      patterns: ['براعم', 'الاطفال', 'يلا نلعب', 'kids', 'buds'],
      route: { view: 'encyclopedia', slug: 'buds' },
      confirmAr: 'فتحتلك عالم براعم الزاهد للأطفال.',
      confirmEn: 'Opened Al-Zahid Buds for children.',
    },
  ];

  for (const item of routes) {
    if (
      item.patterns.some(
        (p) => norm.includes(normalizeArabicText(p)) || rawLower.includes(p.toLowerCase())
      )
    ) {
      return {
        kind: 'navigate',
        route: item.route,
        confirmAr: item.confirmAr,
        confirmEn: item.confirmEn,
      };
    }
  }

  return null;
}
