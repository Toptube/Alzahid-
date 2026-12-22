import { normalizeArabicText } from './arabicSearch';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import {
  AZHAR_BOOKS,
  AZHAR_ENCYCLOPEDIAS,
} from '../yaqeen-atlas/data/azharEncyclopedias';
import type { AppRoute } from '../types/zahed';
import type { AppLocale } from '../i18n/languages';

export const ACCESSIBLE_VOICE_KEY = 'zahed_rafiqi_accessible_voice_v1';
export const ACCESSIBLE_VOICE_EVENT = 'zahed:accessible-voice-changed';
export const HANDSFREE_PAGE_CONTROL_EVENT = 'zahed:handsfree-page-control';
export const ACCESSIBLE_SILENCE_MS = 3000; // Minimum 3 seconds silence before auto-send

export interface HandsFreePageControlDetail {
  action:
    | 'next_page'
    | 'prev_page'
    | 'goto_ayah'
    | 'goto_page'
    | 'read_current'
    | 'open_tafsir'
    | 'toggle_tajweed'
    | 'toggle_tahajjud'
    | 'toggle_fullscreen'
    | 'toggle_autoscroll'
    | 'set_riwayah'
    | 'open_offline'
    | 'open_tajweed_rules'
    | 'play_current_page'
    | 'pause_mushaf_audio';
  surahNumber?: number;
  fromAyah?: number;
  toAyah?: number;
  pageNumber?: number;
  tafsirEdition?: string;
  riwayah?: 'hafs' | 'warsh' | 'qaloon' | 'shubah' | 'doori';
  tajweedEnabled?: boolean;
  fullscreenEnabled?: boolean;
  autoScrollStop?: boolean;
  tajweedTab?: 'tajweed' | 'waqf' | 'sajdah';
}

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
      autoPlayAudio?: boolean;
      confirmAr: string;
      confirmEn: string;
    }
  | {
      kind: 'play_quran_audio';
      surahNumber?: number;
      reciter?: 'husary' | 'jibreel' | 'alafasy' | 'abdulbasit';
      confirmAr: string;
      confirmEn: string;
    }
  | {
      kind: 'control_quran_audio';
      control: 'pause' | 'resume' | 'next_surah' | 'prev_surah' | 'stop';
      confirmAr: string;
      confirmEn: string;
    }
  | {
      kind: 'read_adhkar_now';
      setKind: 'morning' | 'evening' | 'sleep' | 'after_prayer';
    }
  | {
      kind: 'read_prayer_times';
    }
  | {
      kind: 'read_story_now';
      storyType: 'grandpa-stories' | 'bedtime' | 'quran-stories';
      storyId?: 'namoula-toto' | 'bee-asoula' | 'brave-hudhud';
    }
  | {
      kind: 'mushaf_control';
      detail: HandsFreePageControlDetail;
      confirmAr: string;
      confirmEn: string;
    }
  | {
      kind: 'read_school_radio';
    }
  | {
      kind: 'recite_ayah_range';
      surahNumber: number;
      surahNameAr: string;
      surahNameEn: string;
      fromAyah: number;
      toAyah: number;
    }
  | {
      kind: 'pick_finding_by_index';
      index: number;
      openPage: boolean;
    }
  | {
      kind: 'reject_finding_show_other';
      refinedHint?: string;
    }
  | {
      kind: 'page_flip';
      direction: 'next' | 'prev';
    }
  | {
      kind: 'follow_up_read_here';
    }
  | {
      kind: 'follow_up_open_page';
    }
  | {
      kind: 'follow_up_next';
    }
  | {
      kind: 'app_control';
      control:
        | 'go_back'
        | 'go_forward'
        | 'scroll_down'
        | 'scroll_up'
        | 'scroll_top'
        | 'open_prayer_popup'
        | 'close_prayer_popup'
        | 'open_founder_letter'
        | 'close_founder_letter'
        | 'close_active_modal'
        | 'refresh_app'
        | 'dark_mode'
        | 'light_mode'
        | 'bigger_font'
        | 'smaller_font'
        | 'switch_locale';
      targetLocale?: AppLocale;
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

/**
 * Detects when a user asks to hear/read a specific Hadith, Story, or text directly
 * (e.g. "الحديث الفلاني بيقول إيه؟", "اقرأ لي حديث إنما الأعمال بالنيات", "احكي لي قصة..."),
 * so Rafiqi immediately resolves and reads the FULL content aloud instead of a brief teaser.
 */
export function hasDirectFullReadIntent(rawText: string): boolean {
  const norm = normalizeArabicText(rawText);
  const low = rawText.trim().toLowerCase();
  const triggers = [
    'بيقول ايه',
    'يقول ايه',
    'ماذا يقول',
    'نص الحديث',
    'اقرا لي',
    'اقرالي',
    'اقرأ لي',
    'اقراه',
    'اقراها',
    'سمعني',
    'اسمعني',
    'احكي لي',
    'احكيلي',
    'قولي الحديث',
    'قولي القصة',
    'قولي الحكاية',
    'كامل',
    'بالكامل',
    'read me',
    'read full',
    'tell me the story',
    'what does the hadith say',
    'read the hadith',
    'recite',
  ];
  return triggers.some(
    (t) => norm.includes(normalizeArabicText(t)) || low.includes(t.toLowerCase())
  );
}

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
        autoPlayAudio: wantsListen,
        confirmAr: wantsListen
          ? `حاضر، شغّلتلك تلاوة ${surahLabel} الآن وفتحتها في المصحف الشريف.`
          : `حاضر، فتحتلك ${surahLabel} الآن في المصحف الشريف.`,
        confirmEn: wantsListen
          ? `Playing Surah ${s.nameEn} now and opening it in the Holy Mushaf.`
          : `Opening Surah ${s.nameEn} in the Holy Mushaf now.`,
      };
    }
  }

  return null;
}

function normalizeDigitsAndSpokenNumbers(text: string): string {
  let out = text.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  const spoken: Array<[RegExp, string]> = [
    [/(?:^|\s)(?:الايه|الآية|ايه|آية)\s+(?:الاولى|الأولى|واحد)(?=$|\s)/g, ' اية 1'],
    [/(?:^|\s)من\s+(?:واحد|الاولى|الأولى)(?=$|\s)/g, ' من 1'],
    [/(?:^|\s)(?:ل|الى|إلى|لغاية|لحد)\s+(?:اتنين|اثنين|الثانية)(?=$|\s)/g, ' الى 2'],
    [/(?:^|\s)(?:ل|الى|إلى|لغاية|لحد)\s+(?:تلاتة|تلاته|ثلاثة|ثلاثه)(?=$|\s)/g, ' الى 3'],
    [/(?:^|\s)(?:ل|الى|إلى|لغاية|لحد)\s+(?:اربعة|اربعه|أربعة)(?=$|\s)/g, ' الى 4'],
    [/(?:^|\s)(?:ل|الى|إلى|لغاية|لحد)\s+(?:خمسة|خمسه)(?=$|\s)/g, ' الى 5'],
    [/(?:^|\s)(?:ل|الى|إلى|لغاية|لحد)\s+(?:ستة|سته)(?=$|\s)/g, ' الى 6'],
    [/(?:^|\s)(?:ل|الى|إلى|لغاية|لحد)\s+(?:سبعة|سبعه)(?=$|\s)/g, ' الى 7'],
    [/(?:^|\s)(?:ل|الى|إلى|لغاية|لحد)\s+(?:تمانية|تمانيه|ثمانية)(?=$|\s)/g, ' الى 8'],
    [/(?:^|\s)(?:ل|الى|إلى|لغاية|لحد)\s+(?:تسعة|تسعه)(?=$|\s)/g, ' الى 9'],
    [/(?:^|\s)(?:ل|الى|إلى|لغاية|لحد)\s+(?:عشرة|عشره)(?=$|\s)/g, ' الى 10'],
  ];
  for (const [re, rep] of spoken) {
    out = out.replace(re, rep);
  }
  return out;
}

/**
 * Matches exact Surah + Ayah or Ayah Range requests:
 * e.g. «سورة البقرة من آية ١ لآية ٥», «لا أنا أقصد سورة الكهف آية ١٠», «Surah Al-Baqarah verse 255»
 */
function matchSurahAyahRangeCommand(
  norm: string,
  rawLower: string
): Extract<VoiceCommandAction, { kind: 'recite_ayah_range' }> | null {
  const numNorm = normalizeDigitsAndSpokenNumbers(norm);
  const numRaw = rawLower.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

  // Extract either a range (from -> to) or a single ayah number
  let fromAyah: number | null = null;
  let toAyah: number | null = null;

  const rangeAr = numNorm.match(
    /(?:من\s+(?:الايه|ايه|الآية|آية)?\s*(\d{1,3})\s*(?:ل|لـ|للايه|للاية|لايه|لاية|الى|إلى|لغاية|لحد|-)\s*(?:الايه|ايه|الآية|آية)?\s*(\d{1,3}))/
  );
  const rangeEn = numRaw.match(
    /(?:verses?|ayahs?|ayat)\s*(\d{1,3})\s*(?:to|through|-)\s*(\d{1,3})/
  );
  const singleAr = numNorm.match(/(?:الايه|ايه|الآية|آية|رقم)\s*(\d{1,3})/);
  const singleEn = numRaw.match(/(?:verse|ayah|ayat)\s*(\d{1,3})/);
  const colonRef = numRaw.match(/(\d{1,3})\s*:\s*(\d{1,3})(?:\s*-\s*(\d{1,3}))?/);

  if (rangeAr) {
    fromAyah = Number(rangeAr[1]);
    toAyah = Number(rangeAr[2]);
  } else if (rangeEn) {
    fromAyah = Number(rangeEn[1]);
    toAyah = Number(rangeEn[2]);
  } else if (singleAr) {
    fromAyah = Number(singleAr[1]);
    toAyah = fromAyah;
  } else if (singleEn) {
    fromAyah = Number(singleEn[1]);
    toAyah = fromAyah;
  }

  // Handle numeric Surah:Ayah (e.g. 2:255 or 18:1-10)
  if (!fromAyah && colonRef) {
    const sNum = Number(colonRef[1]);
    const sMeta = QURAN_SURAHS.find((s) => s.number === sNum);
    if (sMeta) {
      const f = Math.max(1, Math.min(sMeta.ayahCount, Number(colonRef[2])));
      const t = colonRef[3]
        ? Math.max(f, Math.min(sMeta.ayahCount, Math.min(f + 24, Number(colonRef[3]))))
        : f;
      return {
        kind: 'recite_ayah_range',
        surahNumber: sMeta.number,
        surahNameAr: sMeta.nameAr.startsWith('سورة') ? sMeta.nameAr : `سورة ${sMeta.nameAr}`,
        surahNameEn: `Surah ${sMeta.nameEn}`,
        fromAyah: f,
        toAyah: t,
      };
    }
  }

  if (!fromAyah) return null;

  const sortedSurahs = [...QURAN_SURAHS].sort((a, b) => b.nameAr.length - a.nameAr.length);
  for (const s of sortedSurahs) {
    const cleanNameAr = normalizeArabicText(s.nameAr.replace(/^سورة\s+/, ''));
    const bareNameAr = cleanNameAr.replace(/^ال/, '');
    const cleanNameEn = s.nameEn.toLowerCase();

    const matchedAr =
      numNorm.includes(normalizeArabicText(`سورة ${cleanNameAr}`)) ||
      numNorm.includes(normalizeArabicText(`سوره ${cleanNameAr}`)) ||
      numNorm.includes(normalizeArabicText(`صورة ${cleanNameAr}`)) ||
      numNorm.includes(normalizeArabicText(`صوره ${cleanNameAr}`)) ||
      (bareNameAr.length >= 2 &&
        (numNorm.includes(normalizeArabicText(`سورة ${bareNameAr}`)) ||
          numNorm.includes(normalizeArabicText(`سوره ${bareNameAr}`)) ||
          numNorm.includes(normalizeArabicText(`صورة ${bareNameAr}`)) ||
          numNorm.includes(normalizeArabicText(`صوره ${bareNameAr}`)))) ||
      (cleanNameAr.length >= 3 &&
        new RegExp(`(?:^|\\s)(?:ال)?${bareNameAr}(?:$|\\s)`).test(numNorm));

    const matchedEn =
      numRaw.includes(`surah ${cleanNameEn}`) ||
      numRaw.includes(`sura ${cleanNameEn}`) ||
      numRaw.includes(cleanNameEn);

    if (matchedAr || matchedEn) {
      const safeFrom = Math.max(1, Math.min(s.ayahCount, fromAyah));
      const rawTo = toAyah && toAyah >= safeFrom ? toAyah : safeFrom;
      const safeTo = Math.min(s.ayahCount, Math.min(safeFrom + 24, rawTo));
      return {
        kind: 'recite_ayah_range',
        surahNumber: s.number,
        surahNameAr: s.nameAr.startsWith('سورة') ? s.nameAr : `سورة ${s.nameAr}`,
        surahNameEn: `Surah ${s.nameEn}`,
        fromAyah: safeFrom,
        toAyah: safeTo,
      };
    }
  }

  return null;
}

/**
 * Recognizes hands-free voice commands, natural conversational Egyptian/Arabic intents,
 * direct Surah/Ayah launches, source picking/rejection, page flipping, and numbered choices.
 *
 * Conversational hands-free-only controls (source rejection, short affirmative follow-ups,
 * live page flipping, and hands-free source picking) are strictly active when `handsFreeActive` is true!
 */
export function resolveVoiceNavigationCommand(
  rawText: string,
  options?: { handsFreeActive?: boolean }
): VoiceCommandAction | null {
  const handsFreeActive = Boolean(options?.handsFreeActive);
  const norm = normalizeArabicText(rawText);
  const rawLower = rawText.trim().toLowerCase();
  if (!norm) return null;

  // 0. Exact Surah + Ayah / Ayah Range («سورة البقرة من آية 1 لآية 5», «سورة يس آية 36»)
  // Works reliably in BOTH Hands-Free and normal mode (also handles speech-to-text "صورة" instead of "سورة"!)
  const ayahRangeCmd = matchSurahAyahRangeCommand(norm, rawLower);
  if (ayahRangeCmd) {
    return ayahRangeCmd;
  }

  // 1. Stop speaking command
  if (
    /^(اسكت|توقف|اوقف الصوت|وقف الصوت|كفاية|بس|استنى|لحظة|stop|quiet|silence|wait|hold on|pause)$/.test(
      norm
    ) ||
    rawLower === 'stop speaking'
  ) {
    return { kind: 'stop_speaking' };
  }

  // 1b. Quran Background Audio Transport Controls (Pause / Resume / Next Surah / Prev Surah / Stop)
  if (
    /(وقف|ايقاف|أوقف|اسكت|pause).*(التلاوة|التلاوه|القران|القرآن|القراءة|المصحف|quran|recitation|audio)/.test(
      norm
    ) ||
    /^(pause quran|pause recitation|وقف التلاوة|وقف القران)$/.test(norm)
  ) {
    return {
      kind: 'control_quran_audio',
      control: 'pause',
      confirmAr: 'حاضر، وقّفت التلاوة مؤقتاً. قل لي كمّل التلاوة وقت ما تحب.',
      confirmEn: 'Paused the Quran recitation. Say resume recitation anytime.',
    };
  }
  if (
    /(كمل|استمر|استئناف|شغل تاني|اعيد|resume|continue).*(التلاوة|التلاوه|القران|القرآن|المصحف|quran|recitation|audio)/.test(
      norm
    ) ||
    /^(كمل التلاوة|شغل تاني|resume quran|resume recitation)$/.test(norm)
  ) {
    return {
      kind: 'control_quran_audio',
      control: 'resume',
      confirmAr: 'حاضر، كمّلت التلاوة الآن.',
      confirmEn: 'Resuming Quran recitation now.',
    };
  }
  if (
    /(السورة اللي بعدها|السوره اللي بعدها|السورة التالية|السوره التاليه|سورة تانية|next surah)/.test(
      norm
    )
  ) {
    return {
      kind: 'control_quran_audio',
      control: 'next_surah',
      confirmAr: 'حاضر، انتقلت للسورة التالية الآن.',
      confirmEn: 'Playing the next Surah now.',
    };
  }
  if (
    /(السورة اللي قبلها|السوره اللي قبلها|السورة السابقة|السوره السابقه|previous surah|prev surah)/.test(
      norm
    )
  ) {
    return {
      kind: 'control_quran_audio',
      control: 'prev_surah',
      confirmAr: 'حاضر، رجعت للسورة السابقة الآن.',
      confirmEn: 'Playing the previous Surah now.',
    };
  }
  if (
    /(اقفل|اغلق|انهي|stop|close).*(التلاوة|التلاوه|القران|القرآن|المصحف|quran|recitation)/.test(
      norm
    )
  ) {
    return {
      kind: 'control_quran_audio',
      control: 'stop',
      confirmAr: 'حاضر، أغلقت مشغّل التلاوة.',
      confirmEn: 'Stopped the Quran audio player.',
    };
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

  // =========================================================================
  // HANDS-FREE-ONLY CONVERSATIONAL CONTROLS (Strictly active ONLY when Hands-Free Mode is ON!)
  // =========================================================================
  const shortWordCount = norm.split(' ').filter(Boolean).length;

  if (handsFreeActive) {
    // 2a-1. Live Page Flipping ("اقلب لي الصفحة", "الصفحة اللي بعدها", "الصفحة اللي قبلها")
    if (
      /(اقلب الصفحة|اقلب الصفحه|اقلب لي الصفحة|اقلبلي الصفحه|اقلبلي الصفحة|الصفحة اللي بعدها|الصفحه اللي بعدها|الصفحة التالية|الصفحه التاليه|الصفحة الجاية|الصفحه الجايه|next page|turn the page|flip page)/.test(
        norm
      )
    ) {
      return { kind: 'page_flip', direction: 'next' };
    }
    if (
      /(الصفحة اللي قبلها|الصفحه اللي قبلها|الصفحة السابقة|الصفحه السابقه|ارجع صفحة|ارجع صفحه|الصفحة اللي فاتت|previous page|prev page|page back)/.test(
        norm
      )
    ) {
      return { kind: 'page_flip', direction: 'prev' };
    }

    // 2a-1b. Complete Hands-Free Mushaf Al-Zahid & Active Page Controls (Strictly Hands-Free ONLY!)
    // Read current page aloud (works for both Baraem Al-Zahid storybooks and Mushaf Al-Zahid)
    if (
      /(اقرا الصفحة الحالية|اقرأ الصفحة الحالية|اقرا الصفحة دي|اقرأ الصفحة دي|اقرا هذه الصفحة|اقرأ هذه الصفحة|اسمع الصفحة الحالية|اسمع الصفحة دي|read current page|read this page)/.test(
        norm
      )
    ) {
      return {
        kind: 'mushaf_control',
        detail: { action: 'read_current' },
        confirmAr: 'حاضر، بشغّلك قراءة الصفحة الحالية الآن.',
        confirmEn: 'Reading the current page aloud now.',
      };
    }

    // Jump to exact Mushaf page (1..604): "افتح صفحة 250 في المصحف", "روح صفحة ١٠٠"
    const westernDigitsText = rawText.replace(/[٠-٩]/g, (d) =>
      String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    );
    const pageNumMatch = westernDigitsText.match(
      /(?:صفحة|صفحه|page)\s*(?:رقم\s*)?(\d{1,3})/i
    );
    if (pageNumMatch) {
      const pNum = parseInt(pageNumMatch[1], 10);
      if (pNum >= 1 && pNum <= 604) {
        return {
          kind: 'mushaf_control',
          detail: { action: 'goto_page', pageNumber: pNum },
          confirmAr: `حاضر، فتحتلك صفحة ${pNum} في مصحف الزاهد الميسر الآن.`,
          confirmEn: `Opened page ${pNum} in Mushaf Al-Zahid.`,
        };
      }
    }

    // Toggle / enable / disable Tajweed Colored Mushaf (works across all 5 Riwayat!)
    if (
      /(مصحف التجويد|المصحف الملون|التجويد الملون|تلوين التجويد|الوان التجويد|tajweed mode|color tajweed|colored mushaf)/.test(
        norm
      )
    ) {
      const wantsDisable = /(اقفل|اغلق|الغي|إلغاء|وقف|اطفي|disable|turn off|off)/.test(norm);
      const wantsEnable = /(شغل|افتح|فعل|فعّل|enable|turn on|on)/.test(norm);
      const tajweedEnabled = wantsDisable ? false : wantsEnable ? true : undefined;
      return {
        kind: 'mushaf_control',
        detail: { action: 'toggle_tajweed', tajweedEnabled },
        confirmAr:
          tajweedEnabled === false
            ? 'حاضر، رجّعتلك المصحف للرسم العثماني العادي بدون تلوين.'
            : 'حاضر، فعّلتلك مصحف التجويد الملون بالرسم العثماني الواضح.',
        confirmEn:
          tajweedEnabled === false
            ? 'Switched back to standard Uthmani script.'
            : 'Enabled Color-Coded Tajweed Mushaf.',
      };
    }

    // Switch Riwayah (Hafs / Warsh / Qaloon / Shubah / Doori)
    if (/(رواية|روايه|ريواية|قراءة|riwayah|warsh|qaloon|shubah|doori|hafs)/.test(norm)) {
      const riwayahMap: Array<{
        id: 'hafs' | 'warsh' | 'qaloon' | 'shubah' | 'doori';
        re: RegExp;
        ar: string;
        en: string;
      }> = [
        { id: 'warsh', re: /(ورش|warsh)/i, ar: 'رواية ورش عن نافع', en: 'Warsh an Nafi' },
        { id: 'qaloon', re: /(قالون|qaloon|qalun)/i, ar: 'رواية قالون عن نافع', en: 'Qaloon an Nafi' },
        { id: 'shubah', re: /(شعبة|شعبه|shubah|shuba)/i, ar: 'رواية شعبة عن عاصم', en: 'Shubah an Asim' },
        { id: 'doori', re: /(الدوري|دوري|doori|duri)/i, ar: 'رواية الدوري عن أبي عمرو', en: 'Ad-Doori an Abi Amr' },
        { id: 'hafs', re: /(حفص|hafs)/i, ar: 'رواية حفص عن عاصم', en: 'Hafs an Asim' },
      ];
      for (const r of riwayahMap) {
        if (r.re.test(norm) || r.re.test(rawLower)) {
          return {
            kind: 'mushaf_control',
            detail: { action: 'set_riwayah', riwayah: r.id },
            confirmAr: `حاضر، حوّلتلك مصحف الزاهد إلى ${r.ar} الآن.`,
            confirmEn: `Switched Mushaf Al-Zahid to ${r.en}.`,
          };
        }
      }
    }

    // Tahajjud / Qiyam Al-Layl Night Reading Mode
    if (/(وضع التهجد|التهجد|قيام الليل|مصحف التهجد|tahajjud mode|qiyam mode)/.test(norm)) {
      return {
        kind: 'mushaf_control',
        detail: { action: 'toggle_tahajjud' },
        confirmAr: 'حاضر، بدّلتلك وضع التهجد وقيام الليل المريح للعين في المصحف.',
        confirmEn: 'Toggled Tahajjud Night Reading mode in the Mushaf.',
      };
    }

    // Fullscreen / Expand / Minimize Mushaf
    if (/(كبر المصحف|كبّر المصحف|ملء الشاشة|شاشة كاملة|ملي الشاشة|fullscreen mushaf|expand mushaf)/.test(norm)) {
      return {
        kind: 'mushaf_control',
        detail: { action: 'toggle_fullscreen', fullscreenEnabled: true },
        confirmAr: 'حاضر، فتحتلك المصحف بملء الشاشة للقراءة المريحة.',
        confirmEn: 'Expanded the Mushaf to full screen.',
      };
    }
    if (/(صغر المصحف|صغّر المصحف|اخرج من ملء الشاشة|الغاء ملء الشاشة|exit fullscreen|minimize mushaf)/.test(norm)) {
      return {
        kind: 'mushaf_control',
        detail: { action: 'toggle_fullscreen', fullscreenEnabled: false },
        confirmAr: 'حاضر، خرجتلك من وضع ملء الشاشة في المصحف.',
        confirmEn: 'Exited full-screen Mushaf view.',
      };
    }

    // 4-Speed Auto-Scroll inside Mushaf
    if (/(وقف التمرير|اوقف التمرير|اقفل التمرير|ايقاف التمرير|stop auto scroll|stop scrolling)/.test(norm)) {
      return {
        kind: 'mushaf_control',
        detail: { action: 'toggle_autoscroll', autoScrollStop: true },
        confirmAr: 'حاضر، وقّفتلك التمرير التلقائي في المصحف.',
        confirmEn: 'Stopped Mushaf auto-scroll.',
      };
    }
    if (/(التمرير التلقائي|شغل التمرير|سرع التمرير|سرّع التمرير|تحريك الصفحة تلقائي|auto scroll)/.test(norm)) {
      return {
        kind: 'mushaf_control',
        detail: { action: 'toggle_autoscroll' },
        confirmAr: 'حاضر، غيّرتلك سرعة التمرير التلقائي في المصحف من موضعك الحالي.',
        confirmEn: 'Adjusted Mushaf auto-scroll speed from your current position.',
      };
    }

    // Mushaf Tajweed / Sajdah / Waqf Guides & Offline Downloads
    if (/(سجدات التلاوة|مواضع السجود|السجدات في المصحف|sajdah verses|sajdah guide)/.test(norm)) {
      return {
        kind: 'mushaf_control',
        detail: { action: 'open_tajweed_rules', tajweedTab: 'sajdah' },
        confirmAr: 'حاضر، فتحتلك دليل سجدات التلاوة الـ ١٥ داخل المصحف.',
        confirmEn: 'Opened the 15 Sajdah verses guide inside the Mushaf.',
      };
    }
    if (/(احكام التلاوة|احكام التجويد|دليل التجويد|tajweed rules|tajweed guide)/.test(norm)) {
      return {
        kind: 'mushaf_control',
        detail: { action: 'open_tajweed_rules', tajweedTab: 'tajweed' },
        confirmAr: 'حاضر، فتحتلك دليل أحكام التلاوة والتجويد داخل المصحف.',
        confirmEn: 'Opened the Tajweed rules guide inside the Mushaf.',
      };
    }
    if (/(تحميل المصحف|اوفلاين المصحف|تحميلات المصحف|التحميلات الاوفلاين|mushaf offline|download mushaf)/.test(norm)) {
      return {
        kind: 'mushaf_control',
        detail: { action: 'open_offline' },
        confirmAr: 'حاضر، فتحتلك نافذة التحميل والأوفلاين داخل مصحف الزاهد.',
        confirmEn: 'Opened Offline Downloads inside Mushaf Al-Zahid.',
      };
    }

    // 2a-2. Source Rejection / Correction ("لا مش هو ده شوف لي غيره", "لا أنا أقصد [كذا]")
    const meantMatch = rawText
      .trim()
      .match(
        /(?:لا\s+)?(?:انا\s+|أنا\s+)?(?:اقصد|أقصد|قصدي|قاصد|عايز|عاوز|i meant|i mean)\s+(.{3,})/i
      );
    if (
      meantMatch &&
      /(?:لا|مش|أقصد|اقصد|قصدي|i meant|i mean)/i.test(rawText) &&
      shortWordCount <= 14
    ) {
      const refined = meantMatch[1].trim();
      if (refined && !/^(ده|دا|دي|هذا|هذه|that|this)$/i.test(refined)) {
        return { kind: 'reject_finding_show_other', refinedHint: refined };
      }
    }

    if (
      /(مش هو ده|مش ده اللي عايزه|مش ده اللي اقصده|مش قصدي ده|لا مش ده|لأ مش ده|لا غيره|غيره|شوف لي حاجة تانية|شوفلي حاجه تانيه|شوف لي غيره|دور تاني|هات غيره|مصدر تاني|مصادر تانية|not this one|wrong one|something else|show me another|try another)/.test(
        norm
      )
    ) {
      return { kind: 'reject_finding_show_other' };
    }

    // 2a-3. Natural Source Picking ("لا هات لي الأولاني", "هات الثاني", "اقرأ الثالث", "افتح التاني")
    if (shortWordCount <= 8) {
      const wantsOpen = /(افتح|وريني|وديني|اعرض|open|show)/.test(norm);
      if (
        /(الاولاني|الأولاني|المصدر الاول|المصدر الأول|اول واحد|أول واحد|هات الاول|هات الأول|لا الاول|لا الأول|اقرا الاول|اقرأ الأول|افتح الاول|افتح الأول|first one|first source|the first)/.test(
          norm
        )
      ) {
        return { kind: 'pick_finding_by_index', index: 0, openPage: wantsOpen };
      }
      if (
        /(التاني|الثاني|المصدر التاني|المصدر الثاني|تاني واحد|ثاني واحد|هات التاني|هات الثاني|لا التاني|لا الثاني|اقرا التاني|اقرأ الثاني|افتح التاني|افتح الثاني|second one|second source|the second)/.test(
          norm
        )
      ) {
        return { kind: 'pick_finding_by_index', index: 1, openPage: wantsOpen };
      }
      if (
        /(التالت|الثالث|المصدر التالت|المصدر الثالث|تالت واحد|ثالث واحد|هات التالت|هات الثالث|لا التالت|لا الثالث|اقرا التالت|اقرأ الثالث|افتح التالت|افتح الثالث|third one|third source|the third)/.test(
          norm
        )
      ) {
        return { kind: 'pick_finding_by_index', index: 2, openPage: wantsOpen };
      }
      if (/(الرابع|المصدر الرابع|رابع واحد|fourth one|fourth source)/.test(norm)) {
        return { kind: 'pick_finding_by_index', index: 3, openPage: wantsOpen };
      }
      if (/(الخامس|المصدر الخامس|خامس واحد|fifth one|fifth source)/.test(norm)) {
        return { kind: 'pick_finding_by_index', index: 4, openPage: wantsOpen };
      }
    }

    // 2b. Conversational Follow-Up Commands (ALL 9 Languages — Hands-Free Mode ONLY!)
    if (shortWordCount <= 7) {
      // Open page / show source follow-up
      if (
        /^(افتحه|افتحها|افتحلي|افتح لي|افتح الصفحة|افتح الصفحه|افتح المصدر|افتحه لي|وديني|وديني هناك|وريني|روح لها|روح ليها|open it|open page|open source|show me|take me there|ouvrir|abrir|offnen|öffnen|ac|aç|buka|apri)$/.test(
          norm
        ) ||
        /(افتحها في الصفحة|افتحه في الصفحة|افتح في الصفحة|افتح المصدر|open in page|open the page)/.test(
          norm
        )
      ) {
        return { kind: 'follow_up_open_page' };
      }

      // Next item / another story / continue follow-up
      if (
        /^(اللي بعده|الي بعده|اللي بعدها|التالي|التاليه|التالي من فضلك|حاجة تانية|حاجه تانيه|شيء اخر|قصة تانية|قصه تانيه|حكاية تانية|حكايه تانيه|حديث تاني|كمل اللي بعده|هات اللي بعده|next|next one|another|another one|something else|suivant|siguiente|weiter|nächste|sonraki|berikutnya|avanti|volgende)$/.test(
          norm
        )
      ) {
        return { kind: 'follow_up_next' };
      }

      // Read here / affirmative follow-up ("أيوه", "آه ماشي اقرأ لي هنا", "تمام", "yes read it here", etc.)
      if (
        /^(ايوه|ايوة|ايوا|اه|آه|نعم|ماشي|تمام|يلا|حاضر|طبعا|طبعاً|اكيد|أكيد|موافق|اقرا|اقرأ|اقراه|اقراها|اقرأه|اقرأها|اقرا لي|اقرالي|اقرا هنا|اقرا لي هنا|اقرالي هنا|اقرأ هنا|اقرأ لي هنا|هنا|قوله|قولهولي|سمعني|اسمعه|اسمعه هنا|كمل|كمل قراءة|ابدأ|ابدا|yes|yeah|yep|yup|sure|ok|okay|read|read it|read here|read to me|read it here|here|go ahead|please|oui|ouais|d accord|lis|lire|si|sí|claro|lee|leer|ja|bitte|lies|lesen|evet|tamam|oku|ya|iya|baca|sì|leggi|lees)$/.test(
          norm
        ) ||
        /^(ايوه|ايوة|ايوا|اه|آه|نعم|طب|طيب|ماشي|تمام|yes|yeah|ok|sure)\s+(ماشي|تمام|اقرا|اقرأ|اقرالي|اقرا لي|اقرا هنا|اقرا لي هنا|اقراه|اقراها|سمعني|قولهولي|يلا|هنا|كمل|read|please|go ahead)/.test(
          norm
        ) ||
        /(اقرا لي هنا|اقرالي هنا|اقرأ لي هنا|اقرا هنا|اقرأ هنا|اسمعها هنا|اسمعه هنا|read it here|read here)/.test(
          norm
        )
      ) {
        return { kind: 'follow_up_read_here' };
      }
    }
  }

  // 2c. Complete Hands-Free App Controls (Back / Forward / Scroll / Popups / Modals / Refresh / Theme / Font Size / Language Switch)
  if (/^(ارجع|رجوع|ارجع ورا|الخطوة اللي قبلها|الصفحة اللي فاتت|go back|back)$/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'go_back',
      confirmAr: 'حاضر، رجعتلك للخطوة السابقة.',
      confirmEn: 'Going back to the previous page.',
    };
  }
  if (/^(تقدم|اطلع قدام|الخطوة اللي بعدها|قدام|go forward|forward)$/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'go_forward',
      confirmAr: 'حاضر، انتقلتلك للخطوة التالية.',
      confirmEn: 'Going forward to the next page.',
    };
  }
  if (/(انزل لتحت|انزل تحت|انزل شوية|مرر لاسفل|scroll down)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'scroll_down',
      confirmAr: 'حاضر، نزلتلك في الصفحة شوية.',
      confirmEn: 'Scrolling down the page.',
    };
  }
  if (/(اطلع لفوق|اطلع فوق|اطلع شوية|مرر لاعلى|scroll up)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'scroll_up',
      confirmAr: 'حاضر، طلعتلك لفوق في الصفحة.',
      confirmEn: 'Scrolling up the page.',
    };
  }
  if (/(اول الصفحة|اعلى الصفحة|اطلع فوق خالص|فوق خالص|scroll to top|top of page)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'scroll_top',
      confirmAr: 'حاضر، رجعتلك لأول الصفحة.',
      confirmEn: 'Scrolled to the top of the page.',
    };
  }
  if (/(اقفل|اغلق|قفل|close).*(مواقيت الصلاة|سجادة الصلاة|نافذة الصلاة|prayer popup|prayer times)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'close_prayer_popup',
      confirmAr: 'حاضر، أغلقتلك نافذة مواقيت الصلاة.',
      confirmEn: 'Closed the Prayer Times popup.',
    };
  }
  if (/(افتح|اعرض|وريني|اضغط على|دوس على|open|show).*(سجادة الصلاة|نافذة مواقيت|مواقيت الصلاة اليوم|مواقيت اليوم|prayer popup)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'open_prayer_popup',
      confirmAr: 'حاضر، فتحتلك نافذة مواقيت الصلاة لليوم.',
      confirmEn: 'Opened today’s Prayer Times popup.',
    };
  }
  if (/(اقفل|اغلق|قفل|close).*(رسالة الزاهد|رسالتي|الرسالة|الظرف|founder letter|letter)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'close_founder_letter',
      confirmAr: 'حاضر، أغلقتلك رسالة الزاهد.',
      confirmEn: 'Closed the Al-Zahid message.',
    };
  }
  if (/(افتح|اعرض|اقرا|وريني|open|read).*(رسالة الزاهد|رسالتي|رسالة المؤسس|الظرف|founder letter)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'open_founder_letter',
      confirmAr: 'حاضر، فتحتلك رسالة الزاهد.',
      confirmEn: 'Opened the message from Al-Zahid.',
    };
  }
  if (/(اقفل النافذة|اغلق النافذة|اقفل المودال|اقفل الشاشة المنبثقة|close modal|close popup|dismiss)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'close_active_modal',
      confirmAr: 'حاضر، أغلقتلك النافذة المفتوحة.',
      confirmEn: 'Closed the active window.',
    };
  }
  if (/(حدث التطبيق|تحديث التطبيق|امسح الكاش|مسح الكاش|ريفريش|اعمل تحديث|refresh app|clear cache|update app)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'refresh_app',
      confirmAr: 'حاضر، جاري مسح الكاش القديم وتحديث التطبيق بأحدث نسخة الآن.',
      confirmEn: 'Clearing cache and refreshing to the latest version now.',
    };
  }
  if (/(الوضع الليلي|الوضع المظلم|دارك مود|خليه ليل|dark mode|night mode)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'dark_mode',
      confirmAr: 'حاضر، فعّلتلك الوضع الليلي المريح للعين.',
      confirmEn: 'Switched to calm Dark Mode.',
    };
  }
  if (/(الوضع النهاري|الوضع الفاتح|لايت مود|خليه نهار|light mode|day mode)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'light_mode',
      confirmAr: 'حاضر، فعّلتلك الوضع النهاري.',
      confirmEn: 'Switched to Light Mode.',
    };
  }
  if (/(كبر الخط|كبّر الخط|الخط صغير|تكبير الخط|bigger font|larger text|increase font)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'bigger_font',
      confirmAr: 'حاضر، كبّرتلك حجم الخط علشان القراءة تبقى أريح.',
      confirmEn: 'Increased the reading text size for comfort.',
    };
  }
  if (/(صغر الخط|صغّر الخط|الخط كبير|تصغير الخط|smaller font|decrease font)/.test(norm)) {
    return {
      kind: 'app_control',
      control: 'smaller_font',
      confirmAr: 'حاضر، صغّرتلك حجم الخط.',
      confirmEn: 'Decreased the reading text size.',
    };
  }
  const localeSwitches: Array<{ target: AppLocale; patterns: string[]; ar: string; en: string }> = [
    {
      target: 'en',
      patterns: ['حول انجليزي', 'للانجليزي', 'اللغة الانجليزية', 'switch to english', 'english mode'],
      ar: 'Switched to English.',
      en: 'Switched the app language to English.',
    },
    {
      target: 'ar',
      patterns: ['حول عربي', 'للعربي', 'اللغة العربية', 'switch to arabic', 'arabic mode'],
      ar: 'حاضر، حولتلك لغة التطبيق إلى العربية.',
      en: 'حاضر، حولتلك لغة التطبيق إلى العربية.',
    },
    {
      target: 'fr',
      patterns: ['حول فرنسي', 'للغة الفرنسية', 'switch to french', 'en français'],
      ar: 'Passé en français.',
      en: 'Switched to French.',
    },
    {
      target: 'es',
      patterns: ['حول اسباني', 'switch to spanish', 'en español'],
      ar: 'Cambiado a español.',
      en: 'Switched to Spanish.',
    },
    {
      target: 'de',
      patterns: ['حول الماني', 'switch to german', 'auf deutsch'],
      ar: 'Auf Deutsch umgestellt.',
      en: 'Switched to German.',
    },
    {
      target: 'tr',
      patterns: ['حول تركي', 'switch to turkish', 'türkçe'],
      ar: 'Türkçe diline geçildi.',
      en: 'Switched to Turkish.',
    },
    {
      target: 'id',
      patterns: ['حول اندونيسي', 'switch to indonesian', 'bahasa indonesia'],
      ar: 'Beralih ke Bahasa Indonesia.',
      en: 'Switched to Indonesian.',
    },
    {
      target: 'it',
      patterns: ['حول ايطالي', 'switch to italian', 'in italiano'],
      ar: 'Passato in italiano.',
      en: 'Switched to Italian.',
    },
    {
      target: 'nl',
      patterns: ['حول هولندي', 'switch to dutch', 'in het nederlands'],
      ar: 'Overgeschakeld naar Nederlands.',
      en: 'Switched to Dutch.',
    },
  ];
  for (const sw of localeSwitches) {
    if (
      sw.patterns.some(
        (p) => norm.includes(normalizeArabicText(p)) || rawLower.includes(p.toLowerCase())
      )
    ) {
      return {
        kind: 'app_control',
        control: 'switch_locale',
        targetLocale: sw.target,
        confirmAr: sw.ar,
        confirmEn: sw.en,
      };
    }
  }

  // 2d. Direct Live Prayer Times Voice Request
  if (
    /(مواقيت الصلاة|مواعيد الصلاة|فاضل قد ايه علي الصلاة|فاضل كام علي الصلاة|الصلاة الجاية امتى|الصلاة القادمة|الاذان امتى|الفجر امتى|الظهر امتى|العصر امتى|المغرب امتى|العشاء امتى|prayer times|next prayer|when is fajr|when is dhuhr|when is asr|when is maghrib|when is isha)/.test(
      norm
    ) ||
    /(prayer times|next prayer)/.test(rawLower)
  ) {
    return { kind: 'read_prayer_times' };
  }

  // 2e. Direct Live Adhkar Reading Request (Morning / Evening / Sleep / After Prayer)
  if (
    /(اقرا|اقرأ|سمعني|شغل|قولي|هات|read|recite|play|listen)/.test(norm) ||
    shortWordCount <= 3
  ) {
    if (/(اذكار الصباح|أذكار الصباح|morning adhkar|morning remembrance)/.test(norm) || rawLower.includes('morning adhkar')) {
      return { kind: 'read_adhkar_now', setKind: 'morning' };
    }
    if (/(اذكار المساء|أذكار المساء|evening adhkar|evening remembrance)/.test(norm) || rawLower.includes('evening adhkar')) {
      return { kind: 'read_adhkar_now', setKind: 'evening' };
    }
    if (/(اذكار النوم|أذكار النوم|sleep adhkar|bedtime adhkar)/.test(norm) || rawLower.includes('sleep adhkar')) {
      return { kind: 'read_adhkar_now', setKind: 'sleep' };
    }
    if (/(اذكار بعد الصلاة|أذكار بعد الصلاة|اذكار الصلاة|after prayer adhkar)/.test(norm)) {
      return { kind: 'read_adhkar_now', setKind: 'after_prayer' };
    }
  }

  // 2f. Direct Story / Grandpa Hussam Baraem Al-Zahid / School Radio Reading Request
  if (/(نمولة وتوتو|نموله وتوتو|حدوتة نمولة|حدوته نموله|قصة نمولة|قصه نموله|حكاية نمولة|namoula|toto)/.test(norm) || /(namoula|toto)/i.test(rawLower)) {
    return { kind: 'read_story_now', storyType: 'grandpa-stories', storyId: 'namoula-toto' };
  }
  if (/(النحلة عسولة|النحله عسوله|حدوتة عسولة|حدوته عسوله|قصة عسولة|قصه عسوله|حدوتة النحلة|حدوته النحله|قصة النحلة|asoula|bee asoula)/.test(norm) || /(asoula|bee asoula)/i.test(rawLower)) {
    return { kind: 'read_story_now', storyType: 'grandpa-stories', storyId: 'bee-asoula' };
  }
  if (/(الهدهد الشجاع|حدوتة الهدهد|حدوته الهدهد|قصة الهدهد|قصه الهدهد|حكاية الهدهد|brave hudhud|hudhud story)/.test(norm) || /(brave hudhud|hudhud)/i.test(rawLower)) {
    return { kind: 'read_story_now', storyType: 'grandpa-stories', storyId: 'brave-hudhud' };
  }
  if (/(حواديت جدو|حدوتة جدو|حدوته جدو|قصص جدو|جدو حسام|grandpa hussam|grandpa stories)/.test(norm) || /(grandpa hussam|grandpa stories)/i.test(rawLower)) {
    return { kind: 'read_story_now', storyType: 'grandpa-stories' };
  }
  if (
    /(احكي لي حدوتة|احكيلي حدوتة|احكيلي حدوته|احكي لي حكاية|احكيلي حكاية|احكي لي قصة|احكيلي قصة|اقرا لي حكاية|اقرأ لي حكاية|اقرا لي قصة|اقرأ لي قصة|tell me a story|read me a story|bedtime story)/.test(
      norm
    ) &&
    !norm.includes('نبي') &&
    !norm.includes('سيدنا') &&
    !norm.includes('موسى') &&
    !norm.includes('يوسف')
  ) {
    const isQuranStory = norm.includes('قران') || norm.includes('القران') || rawLower.includes('quran');
    const isHadouta = /(حدوتة|حدوته|براعم|جدو)/.test(norm);
    return {
      kind: 'read_story_now',
      storyType: isHadouta ? 'grandpa-stories' : isQuranStory ? 'quran-stories' : 'bedtime',
    };
  }
  if (
    /(اقرا لي اذاعة|اقرأ لي اذاعة|اذاعة اليوم|اذاعة مدرسية|الإذاعة المدرسية|الاذاعة المدرسية|school radio)/.test(
      norm
    )
  ) {
    return { kind: 'read_school_radio' };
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
        confirmEn: 'Opening the Holy Mushaf in Pure Reading mode now.',
      };
    }

    if (wantsListen) {
      // IMMEDIATELY play verified Quran recitation (zero annoying 1/2 disambiguation prompt!)
      const reciter = norm.includes('جبريل')
        ? 'jibreel'
        : norm.includes('العفاسي') || norm.includes('مشاري')
          ? 'alafasy'
          : norm.includes('عبد الباسط') || norm.includes('عبدالباسط')
            ? 'abdulbasit'
            : 'husary';
      return {
        kind: 'play_quran_audio',
        reciter,
        confirmAr: 'حاضر، شغّلتلك تلاوة القرآن الكريم الآن مباشرة. استماعاً طيباً ومباركاً!',
        confirmEn: 'Starting Holy Quran recitation right now.',
      };
    }

    // Broad ambiguous Quran request («عايز قرآن», «القرآن», «محتاج حاجة في القرآن») -> 1 / 2 / 3!
    return {
      kind: 'disambiguate',
      promptAr: 'من عيوني! تحب نفتح إيه في قسم القرآن الكريم؟ اختر رقم ١ أو ٢ أو ٣:',
      promptEn: 'What would you like to open in the Holy Quran section? Pick 1, 2, or 3:',
      choices: [
        {
          number: 1,
          labelAr: 'قراءة المصحف الشريف الآن (قراءة صافية)',
          labelEn: 'Read the Holy Mushaf now (Pure Reading)',
          route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
          launchMode: 'read_only',
          confirmAr: 'حاضر، فتحتلك المصحف الشريف بوضع القراءة الصافية الآن.',
          confirmEn: 'Opening the Holy Mushaf in Pure Reading mode.',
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

  // 5b. Direct Global Word Search Voice Command ("ابحث عن ...", "دور على ...", "search for ...")
  const searchMatch = rawText
    .trim()
    .match(/^(?:ابحث عن|ابحث لي عن|دور على|دور لي على|دورلي على|اعمل بحث عن|افتح البحث عن|search for|search about|find in encyclopedia)\s+(.{2,})$/i);
  if (searchMatch) {
    const searchQuery = searchMatch[1].trim();
    return {
      kind: 'navigate',
      route: { view: 'search', query: searchQuery },
      confirmAr: `حاضر، فتحتلك البحث الشامل في الموسوعة عن «${searchQuery}».`,
      confirmEn: `Opened Global Encyclopedia Search for "${searchQuery}".`,
    };
  }

  // 5c. Direct Voice Launch of ANY of the 62 Al-Azhar Encyclopedias or 85 Full Books
  if (hasOpenIntent(norm, rawLower) && /(كتاب|موسوعة|موسوعه|مجلد|book|encyclopedia)/.test(norm)) {
    for (const azEnc of AZHAR_ENCYCLOPEDIAS) {
      const cleanTitle = normalizeArabicText(azEnc.titleByLang.ar || '');
      if (cleanTitle.length >= 6 && norm.includes(cleanTitle)) {
        const firstBookId = azEnc.volumeIds[0];
        return {
          kind: 'navigate',
          route: {
            view: 'encyclopedia',
            slug: 'yaqeen',
            branchId: firstBookId ? `book:${firstBookId}:0` : 'encyclopedias',
          },
          confirmAr: `حاضر، فتحتلك «${azEnc.titleByLang.ar}» الآن.`,
          confirmEn: `Opened "${azEnc.titleByLang.en || azEnc.titleByLang.ar}" now.`,
        };
      }
    }
    for (const book of AZHAR_BOOKS) {
      const cleanBook = normalizeArabicText(book.titleByLang.ar || '');
      if (cleanBook.length >= 6 && norm.includes(cleanBook)) {
        return {
          kind: 'navigate',
          route: {
            view: 'encyclopedia',
            slug: 'yaqeen',
            branchId: `book:${book.id}:0`,
          },
          confirmAr: `حاضر، فتحتلك كتاب «${book.titleByLang.ar}» الآن.`,
          confirmEn: `Opened "${book.titleByLang.en || book.titleByLang.ar}" now.`,
        };
      }
    }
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
    // Yaqeen & Al-Azhar Encyclopedias / Books / 100 Q&As / Academy / Immunity Tracks
    {
      patterns: ['الموسوعات الازهرية', 'موسوعات الازهر', 'موسوعة الكتب الازهرية', 'كتب الازهر', 'بيان الاسلام', 'مكتبة اليقين', 'azhar encyclopedias', 'azhar books'],
      route: { view: 'encyclopedia', slug: 'yaqeen', branchId: 'encyclopedias' },
      confirmAr: 'فتحتلك قسم الموسوعات والكتب الأزهرية الكاملة في اليقين والبراهين.',
      confirmEn: 'Opened Al-Azhar Full Encyclopedias & Books in Certainty & Proofs.',
    },
    {
      patterns: ['المائة سؤال', 'الـ 100 سؤال', '100 سؤال', 'مئة سؤال', 'مية سؤال', 'الاسئلة الشاملة', 'اسئلة اليقين', '100 questions'],
      route: { view: 'encyclopedia', slug: 'yaqeen', branchId: 'all-questions' },
      confirmAr: 'فتحتلك موسوعة الـ ١٠٠ سؤال وجواب في اليقين والبراهين.',
      confirmEn: 'Opened the 100 Q&As in Certainty & Proofs.',
    },
    {
      patterns: ['اكاديمية المناظرات', 'المناظرات المرئية', 'المناظرات', 'ديدات', 'ذاكر نايك', 'debates academy', 'visual debates'],
      route: { view: 'encyclopedia', slug: 'yaqeen', branchId: 'academy' },
      confirmAr: 'فتحتلك أكاديمية المناظرات المرئية في اليقين والبراهين.',
      confirmEn: 'Opened the Visual Debates Academy.',
    },
    {
      patterns: ['اختبار اليقين', 'ترسيخ اليقين', 'مسارات اليقين', 'الحصانة الفكرية', 'شهادات اليقين', 'الحوار الهادئ', 'yaqeen quiz', 'certainty tracks'],
      route: { view: 'encyclopedia', slug: 'yaqeen', branchId: 'immunity' },
      confirmAr: 'فتحتلك اختبار ترسيخ اليقين ومسارات الحصانة الفكرية.',
      confirmEn: 'Opened the Certainty Quiz & Intellectual Immunity tracks.',
    },
    {
      patterns: ['اليقين والبراهين', 'موسوعة اليقين', 'اليقين', 'الرد على الشبهات', 'الشبهات', 'yaqeen', 'certainty', 'doubts'],
      route: { view: 'encyclopedia', slug: 'yaqeen' },
      confirmAr: 'فتحتلك موسوعة اليقين والبراهين والرد على الشبهات.',
      confirmEn: 'Opened the Certainty & Proofs Encyclopedia.',
    },
    // All 18 Grand Scholars by name!
    {
      patterns: ['احمد الطيب', 'الامام الاكبر', 'شيخ الازهر', 'ahmed el tayeb'],
      route: { view: 'scholar', scholarId: 'ahmed-el-tayeb' },
      confirmAr: 'فتحتلك موسوعة فضيلة الإمام الأكبر أ.د. أحمد الطيب.',
      confirmEn: 'Opened Grand Imam Prof. Dr. Ahmed El-Tayeb’s encyclopedia.',
    },
    {
      patterns: [
        'ادعية الشيخ الشعراوي',
        'أدعية الشيخ الشعراوي',
        'ادعية الشعراوي',
        'أدعية الشعراوي',
        'دعاء الشعراوي',
        'دعاء الشيخ الشعراوي',
        'shaarawi duas',
        'shaarawi dua',
      ],
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'shaarawi-duas' },
      confirmAr: 'فتحتلك باب أدعية الشيخ الشعراوي بالصوت والنص.',
      confirmEn: 'Opened Sheikh Al-Shaarawi Duas (Voice & Text).',
    },
    {
      patterns: [
        'هندسة القران',
        'هندسة وإحكام القرآن',
        'هندسة واحكام القران',
        'إحكام القرآن',
        'احكام القران الكريم',
        'الوحدة العضوية للقران',
        'علم المناسبات',
        'quran engineering',
        'architecture of the quran',
      ],
      route: { view: 'encyclopedia', slug: 'miracles', branchId: 'miracles-quran-engineering' },
      confirmAr: 'فتحتلك باب هندسة وإحكام القرآن الكريم داخل موسوعة الإعجاز العلمي والكوني.',
      confirmEn: 'Opened Architecture & Precision of the Holy Quran inside Scientific & Cosmic Signs.',
    },
    {
      patterns: [
        'علامات يوم القيامة',
        'علامات الساعة',
        'علامات الساعة الكبرى',
        'علامات الساعة الصغرى',
        'اشراط الساعة',
        'أشراط الساعة',
        'موسوعة علامات يوم القيامة',
        'signs of the hour',
        'judgment day signs',
      ],
      route: { view: 'encyclopedia', slug: 'signs-of-hour' },
      confirmAr: 'فتحتلك موسوعة علامات يوم القيامة الكبرى والصغرى بالصوت والنص.',
      confirmEn: 'Opened the Major & Minor Signs of the Hour Encyclopedia.',
    },
    {
      patterns: [
        'أحداث النهاية',
        'احداث النهاية',
        'محمد حسان',
        'الشيخ محمد حسان',
        'سلسلة احداث النهاية',
        'ahdath al nihaya',
        'muhammad hassan',
      ],
      route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'hassan-ahdath' },
      confirmAr: 'فتحتلك سلسلة أحداث النهاية للشيخ محمد حسان بالصوت والنص.',
      confirmEn: 'Opened Sheikh Muhammad Hassan’s Ahdath Al-Nihaya series.',
    },
    {
      patterns: [
        'الوعد الحق',
        'الدار الآخرة',
        'الدار الاخرة',
        'عمر عبد الكافي',
        'الدكتور عمر عبد الكافي',
        'al waad al haq',
        'omar abdel kafy',
      ],
      route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'kafi-akhira' },
      confirmAr: 'فتحتلك مكتبة الدكتور عمر عبد الكافي الكاملة (٩٥ محاضرة صوتية ونصية).',
      confirmEn: 'Opened Dr. Omar Abdel-Kafy’s complete 95-lecture library.',
    },
    {
      patterns: [
        'الخريطة الزمنية لعلامات الساعة',
        'الخريطة الزمنية ليوم القيامة',
        'خريطة علامات الساعة',
        'ترتيب علامات الساعة',
        'signs timeline',
        'timeline of the hour',
      ],
      route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'timeline' },
      confirmAr: 'فتحتلك الخريطة الزمنية البصرية التفاعلية لعلامات يوم القيامة.',
      confirmEn: 'Opened the Interactive Visual Timeline of the Signs of the Hour.',
    },
    {
      patterns: [
        'صحيح ام شائعة',
        'صحيح أم شائعة',
        'شائعات علامات الساعة',
        'خرافات يوم القيامة',
        'أحاديث ضعيفة في علامات الساعة',
        'myths signs of the hour',
        'authentic or myth',
      ],
      route: { view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'myths' },
      confirmAr: 'فتحتلك موسوعة صحيح أم شائعة في علامات الساعة.',
      confirmEn: 'Opened the Authentic or Myth fact-check reference on the Signs of the Hour.',
    },
    {
      patterns: [
        'مكانة الأم وبر الوالدين',
        'مكانه الام وبر الوالدين',
        'مكانة الأم',
        'مكانه الام',
        'موسوعة الأم',
        'موسوعه الام',
        'الأم في الإسلام',
        'بر الأم',
        'بر الام',
        'بر الوالدين',
        'حق الأم',
        'status of mothers',
        'filial piety',
        'encyclopedia of the mother',
        'mother encyclopedia',
      ],
      route: { view: 'encyclopedia', slug: 'mother' },
      confirmAr: 'فتحتلك قسم مكانة الأم وبرّ الوالدين بكل محاوره وأحكامه وأدعيته.',
      confirmEn: 'Opened Status of Mothers & Filial Piety.',
    },
    {
      patterns: [
        'أدعية للأم',
        'ادعيه للام',
        'دعاء للأم',
        'دعاء للام',
        'دعاء للأم المتوفاة',
        'دعاء للام المتوفاه',
        'dua for mother',
        'mother duas',
      ],
      route: { view: 'encyclopedia', slug: 'mother', branchId: 'mother-duas' },
      confirmAr: 'فتحتلك قسم أدعية الأم الحية والمريضة والمتوفاة في مكانة الأم وبرّ الوالدين.',
      confirmEn: 'Opened the verified Duas for the Mother section.',
    },
    {
      patterns: ['الشعراوي', 'الشيخ الشعراوي', 'الامام الشعراوي', 'خواطر الشعراوي', 'shaarawi'],
      route: { view: 'scholar', scholarId: 'shaarawi' },
      confirmAr: 'فتحتلك موسوعة الإمام محمد متولي الشعراوي.',
      confirmEn: 'Opened Imam Muhammad Metwalli Al-Shaarawi’s encyclopedia.',
    },
    {
      patterns: ['مصطفى محمود', 'دكتور مصطفى محمود', 'العلم والايمان', 'mustafa mahmoud'],
      route: { view: 'scholar', scholarId: 'mustafa-mahmoud' },
      confirmAr: 'فتحتلك موسوعة الدكتور مصطفى محمود.',
      confirmEn: 'Opened Dr. Mustafa Mahmoud’s encyclopedia.',
    },
    {
      patterns: ['الشيخ محمد الغزالي', 'محمد الغزالي', 'muhammad ghazali'],
      route: { view: 'scholar', scholarId: 'muhammad-ghazali' },
      confirmAr: 'فتحتلك موسوعة الشيخ محمد الغزالي.',
      confirmEn: 'Opened Sheikh Muhammad Al-Ghazali’s encyclopedia.',
    },
    {
      patterns: ['السيد سابق', 'الشيخ السيد سابق', 'sayyid sabiq'],
      route: { view: 'scholar', scholarId: 'sayyid-sabiq' },
      confirmAr: 'فتحتلك موسوعة الشيخ السيد سابق.',
      confirmEn: 'Opened Sheikh Sayyid Sabiq’s encyclopedia.',
    },
    {
      patterns: ['محمود شلتوت', 'الامام شلتوت', 'شلتوت', 'shaltout'],
      route: { view: 'scholar', scholarId: 'shaltout' },
      confirmAr: 'فتحتلك موسوعة الإمام الأكبر محمود شلتوت.',
      confirmEn: 'Opened Grand Imam Mahmoud Shaltout’s encyclopedia.',
    },
    {
      patterns: ['ابو زهرة', 'الامام ابو زهرة', 'محمد ابو زهرة', 'abu zahra'],
      route: { view: 'scholar', scholarId: 'abu-zahra' },
      confirmAr: 'فتحتلك موسوعة الإمام محمد أبو زهرة.',
      confirmEn: 'Opened Imam Muhammad Abu Zahra’s encyclopedia.',
    },
    {
      patterns: ['عبد الحليم محمود', 'الامام عبد الحليم محمود', 'abdel halim mahmoud'],
      route: { view: 'scholar', scholarId: 'abdelhalim-mahmoud' },
      confirmAr: 'فتحتلك موسوعة الإمام الأكبر عبد الحليم محمود.',
      confirmEn: 'Opened Grand Imam Abdel-Halim Mahmoud’s encyclopedia.',
    },
    {
      patterns: ['سيد طنطاوي', 'الامام طنطاوي', 'الوسيط في التفسير', 'tantawi'],
      route: { view: 'scholar', scholarId: 'tantawi' },
      confirmAr: 'فتحتلك موسوعة الإمام الأكبر محمد سيد طنطاوي.',
      confirmEn: 'Opened Grand Imam Muhammad Sayyid Tantawi’s encyclopedia.',
    },
    {
      patterns: ['عبد الله دراز', 'الشيخ دراز', 'النبا العظيم', 'draz'],
      route: { view: 'scholar', scholarId: 'draz' },
      confirmAr: 'فتحتلك موسوعة الشيخ محمد عبد الله دراز.',
      confirmEn: 'Opened Sheikh Muhammad Abdullah Draz’s encyclopedia.',
    },
    {
      patterns: ['الامام النووي', 'موسوعة النووي', 'يحيى بن شرف النووي', 'imam nawawi'],
      route: { view: 'scholar', scholarId: 'nawawi' },
      confirmAr: 'فتحتلك موسوعة الإمام يحيى بن شرف النووي.',
      confirmEn: 'Opened Imam Al-Nawawi’s encyclopedia.',
    },
    {
      patterns: ['احياء علوم الدين', 'ابو حامد الغزالي', 'الامام الغزالي', 'حجة الاسلام الغزالي', 'الغزالي', 'ihya', 'abu hamid ghazali', 'ghazali'],
      route: { view: 'scholar', scholarId: 'abu-hamid-ghazali' },
      confirmAr: 'فتحتلك موسوعة حجة الإسلام أبي حامد الغزالي وإحياء علوم الدين.',
      confirmEn: 'Opened Imam Abu Hamid Al-Ghazali & Ihya Ulum al-Din.',
    },
    {
      patterns: ['زغلول النجار', 'دكتور زغلول النجار', 'zaghloul naggar'],
      route: { view: 'scholar', scholarId: 'zaghloul-naggar' },
      confirmAr: 'فتحتلك موسوعة الدكتور زغلول النجار.',
      confirmEn: 'Opened Dr. Zaghloul El-Naggar’s encyclopedia.',
    },
    {
      patterns: ['راتب النابلسي', 'محمد راتب النابلسي', 'النابلسي', 'nabulsi'],
      route: { view: 'scholar', scholarId: 'ratib-nabulsi' },
      confirmAr: 'فتحتلك موسوعة الأستاذ الدكتور محمد راتب النابلسي.',
      confirmEn: 'Opened Dr. Muhammad Ratib Al-Nabulsi’s encyclopedia.',
    },
    {
      patterns: ['فاضل السامرائي', 'السامرائي', 'لمسات بيانية', 'samarrai'],
      route: { view: 'scholar', scholarId: 'fadel-samarrai' },
      confirmAr: 'فتحتلك موسوعة الأستاذ الدكتور فاضل صالح السامرائي.',
      confirmEn: 'Opened Dr. Fadel Al-Samarrai’s encyclopedia.',
    },
    {
      patterns: ['ابن القيم', 'ابن قيم الجوزية', 'مدارج السالكين', 'الداء والدواء', 'ibn qayyim'],
      route: { view: 'scholar', scholarId: 'ibn-qayyim' },
      confirmAr: 'فتحتلك موسوعة الإمام ابن قيّم الجوزية.',
      confirmEn: 'Opened Imam Ibn al-Qayyim’s encyclopedia.',
    },
    {
      patterns: ['القاضي عياض', 'الشفا بتعريف حقوق المصطفى', 'الشمائل والشفا', 'qadi iyad'],
      route: { view: 'scholar', scholarId: 'qadi-iyad-tirmidhi' },
      confirmAr: 'فتحتلك موسوعة الشمائل والشفا للإمام الترمذي والقاضي عياض.',
      confirmEn: 'Opened Al-Shama’il & Al-Shifa Encyclopedia.',
    },
    {
      patterns: ['نضرة النعيم', 'مكارم اخلاق الرسول', 'nadrat al naim'],
      route: { view: 'scholar', scholarId: 'nadrat-al-naim' },
      confirmAr: 'فتحتلك موسوعة نضرة النعيم في مكارم أخلاق الرسول الكريم ﷺ.',
      confirmEn: 'Opened Nadrat al-Na’im Encyclopedia.',
    },
    // Core Islamic & Human Encyclopedias
    {
      patterns: ['التفسير', 'موسوعة التفسير', 'علوم القران', 'اسباب النزول', 'tafsir'],
      route: { view: 'encyclopedia', slug: 'tafsir' },
      confirmAr: 'فتحتلك موسوعة التفسير وعلوم القرآن.',
      confirmEn: 'Opened the Tafsir & Quranic Sciences encyclopedia.',
    },
    {
      patterns: ['الاعجاز العلمي', 'اعجاز القران', 'الاعجاز', 'scientific miracles', 'miracles'],
      route: { view: 'encyclopedia', slug: 'miracles' },
      confirmAr: 'فتحتلك موسوعة الإعجاز العلمي في القرآن والسنّة.',
      confirmEn: 'Opened the Scientific Miracles encyclopedia.',
    },
    {
      patterns: [
        'المكتبة الصوتية الموحدة',
        'المكتبة الصوتية',
        'الكتب المسموعة',
        'موسوعات مسموعة',
        'unified audio library',
        'audiobooks',
      ],
      route: { view: 'encyclopedia', slug: 'audio', branchId: 'unified-library' },
      confirmAr: 'فتحتلك المكتبة الصوتية الموحّدة للموسوعات والكتب المسموعة والأدعية.',
      confirmEn: 'Opened the Unified Audio Library for audiobooks, encyclopedias, and duas.',
    },
    {
      patterns: ['النوادر', 'الابتهالات', 'التواشيح', 'النقشبندي', 'نصر الدين طوبار', 'التلاوات النادرة', 'حفلات القران', 'rare audio', 'ibtihalat'],
      route: { view: 'encyclopedia', slug: 'audio', branchId: 'rare-concerts' },
      confirmAr: 'فتحتلك مكتبة النوادر والتلاوات الخالدة والابتهالات.',
      confirmEn: 'Opened Rare Recitations & Ibtihalat Audio Library.',
    },
    {
      patterns: ['الاحاديث القدسية', 'احاديث قدسية', 'حديث قدسي', 'الحديث القدسي', 'hadith qudsi', 'qudsi'],
      route: { view: 'encyclopedia', slug: 'hadith', branchId: 'qudsi' },
      confirmAr: 'فتحتلك قسم الأحاديث القدسية الصحيحة من الصحيحين.',
      confirmEn: 'Opened the Authentic Hadith Qudsi section.',
    },
    {
      patterns: ['رياض الصالحين', 'riyad salihin', 'riyad al salihin'],
      route: { view: 'encyclopedia', slug: 'hadith', branchId: 'riyad' },
      confirmAr: 'فتحتلك كتاب رياض الصالحين للإمام النووي.',
      confirmEn: 'Opened Riyad al-Salihin.',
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
      patterns: [
        'كتاب الام',
        'الام للشافعي',
        'الامام الشافعي',
        'الرسالة للشافعي',
        'kitab al-umm',
        'kitab al umm',
        'imam shafii',
      ],
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'kitab-al-umm' },
      confirmAr: 'فتحتلك موسوعة «كتاب الأم» للإمام محمد بن إدريس الشافعي في ٨ مجلدات كاملة.',
      confirmEn: 'Opened Imam al-Shafi‘i’s 8-volume “Kitab al-Umm” Fiqh Encyclopedia.',
    },
    {
      patterns: [
        'احياء علوم الدين',
        'البسيط والوسيط والوجيز',
        'فقه الغزالي',
        'الوجيز للغزالي',
        'الوسيط للغزالي',
        'البسيط للغزالي',
        'المستصفى للغزالي',
        'ihya ulum',
        'basit wasit wajiz',
      ],
      route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'ghazali-ihya-fiqh' },
      confirmAr: 'فتحتلك موسوعة «إحياء علوم الدين» و«البسيط والوسيط والوجيز» للإمام الغزالي في ٨ مجلدات كاملة.',
      confirmEn: 'Opened Imam al-Ghazali’s 8-volume Ihya’ Ulum al-Din & Shafi‘i Fiqh Trilogy.',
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
      patterns: ['الختمة الجماعية', 'ختمة جماعية', 'group khatmah'],
      route: { view: 'group_khatmah' },
      confirmAr: 'فتحتلك الختمة الجماعية مع العائلة والأصدقاء.',
      confirmEn: 'Opened Group Khatmah.',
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
      patterns: ['الطريق الى الله', 'حب الله', 'path to allah'],
      route: { view: 'encyclopedia', slug: 'tazkiyah', branchId: 'path-allah' },
      confirmAr: 'فتحتلك موسوعة الطريق إلى الله وحبّ الله.',
      confirmEn: 'Opened the Path & Love of Allah encyclopedia.',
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
    // Human Suite & Tools
    {
      patterns: ['العلاقات الانسانية', 'فن العلاقات', 'human relations'],
      route: { view: 'encyclopedia', slug: 'human-relations' },
      confirmAr: 'فتحتلك موسوعة العلاقات الإنسانية.',
      confirmEn: 'Opened the Human Relations Encyclopedia.',
    },
    {
      patterns: ['فقه الرجولة', 'الرجولة', 'موسوعة الرجل', 'manhood'],
      route: { view: 'encyclopedia', slug: 'manhood' },
      confirmAr: 'فتحتلك موسوعة الرجولة والقوامة الرشيدة.',
      confirmEn: 'Opened the Manhood & Responsibility Encyclopedia.',
    },
    {
      patterns: [
        'مكانة المرأة في الإسلام',
        'مكانه المراه في الاسلام',
        'مكانة المرأة',
        'مكانه المراه',
        'تكريم المرأة',
        'حكمة الحجاب',
        'رفقا بالقوارير',
        'المرأة',
        'موسوعة المرأة',
        'فقه المرأة',
        'status of women in islam',
        'status of women',
        'hijab wisdom',
        'woman',
      ],
      route: { view: 'encyclopedia', slug: 'woman' },
      confirmAr: 'فتحتلك قسم مكانة المرأة في الإسلام برسالته التأسيسية وفصوله الموثّقة.',
      confirmEn: 'Opened Status of Women in Islam.',
    },
    {
      patterns: ['الاسرة', 'البيت المسلم', 'التربية', 'الزواج', 'family'],
      route: { view: 'encyclopedia', slug: 'family' },
      confirmAr: 'فتحتلك موسوعة الأسرة والبيت المسلم.',
      confirmEn: 'Opened the Family & Muslim Home Encyclopedia.',
    },
    {
      patterns: ['الشباب', 'موسوعة الشباب', 'youth'],
      route: { view: 'encyclopedia', slug: 'youth' },
      confirmAr: 'فتحتلك موسوعة الشباب والرسالة.',
      confirmEn: 'Opened the Youth Encyclopedia.',
    },
    {
      patterns: ['سفير الزاهد', 'السفير', 'ambassador'],
      route: { view: 'encyclopedia', slug: 'ambassador' },
      confirmAr: 'فتحتلك قسم سفير الزاهد والدعوة بالحكمة.',
      confirmEn: 'Opened Al-Zahid Ambassador.',
    },
    {
      patterns: ['استوديو البطاقات', 'استوديو', 'بطاقات دعوية', 'تصميم بطاقة', 'studio', 'card studio'],
      route: { view: 'encyclopedia', slug: 'studio' },
      confirmAr: 'فتحتلك استوديو بطاقات الزاهد الدعوية.',
      confirmEn: 'Opened Al-Zahid Card Studio.',
    },
    {
      patterns: ['تحدي العائلة', 'مسابقة العائلة', 'family challenge'],
      route: { view: 'family_challenge' },
      confirmAr: 'فتحتلك تحدي العائلة الإيماني.',
      confirmEn: 'Opened the Family Challenge.',
    },
    {
      patterns: ['الرفيق اليومي', 'ورد اليوم', 'المتابعة اليومية', 'daily companion', 'companion'],
      route: { view: 'encyclopedia', slug: 'companion' },
      confirmAr: 'فتحتلك الرفيق اليومي لمتابعة أورادك وعباداتك.',
      confirmEn: 'Opened the Daily Companion.',
    },
    {
      patterns: ['مكتبتي', 'المحفوظات', 'المفضلة', 'my library', 'bookmarks'],
      route: { view: 'encyclopedia', slug: 'my-library' },
      confirmAr: 'فتحتلك مكتبتي ومحفوظاتك الخاصة.',
      confirmEn: 'Opened My Library & Bookmarks.',
    },
    {
      patterns: ['حسابي', 'الملف الشخصي', 'اعداداتي', 'تسجيل الدخول', 'my account', 'account', 'profile'],
      route: { view: 'account' },
      confirmAr: 'فتحتلك صفحة حسابي والملف الشخصي.',
      confirmEn: 'Opened your Account page.',
    },
    {
      patterns: ['البحث الشامل', 'صفحة البحث', 'البحث', 'global search', 'search'],
      route: { view: 'search' },
      confirmAr: 'فتحتلك صفحة البحث الشامل في كل أركان الموسوعة.',
      confirmEn: 'Opened Global Encyclopedia Search.',
    },
    {
      patterns: ['منهجية التوثيق', 'المنهجية', 'التوثيق', 'methodology'],
      route: { view: 'methodology' },
      confirmAr: 'فتحتلك صفحة منهجية التوثيق العلمي في موسوعة الزاهد.',
      confirmEn: 'Opened the Verification Methodology page.',
    },
    {
      patterns: ['حواديت جدو حسام', 'حواديت جدو', 'جدو حسام', 'حدوتة نمولة', 'النحلة عسولة', 'الهدهد الشجاع', 'عالم الحكايات', 'حكايات قبل النوم', 'حواديت', 'world of tales', 'bedtime tales', 'grandpa stories'],
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'bedtime' },
      confirmAr: 'فتحتلك عالم الحكايات المصوّر في براعم الزاهد.',
      confirmEn: 'Opened the World of Tales in Al-Zahid Buds.',
    },
    {
      patterns: ['قصص القران المصورة', 'قصص القران للاطفال', 'illustrated quran stories'],
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'quran-stories' },
      confirmAr: 'فتحتلك قصص القرآن المصوّرة للأطفال.',
      confirmEn: 'Opened Illustrated Quran Stories for children.',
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
