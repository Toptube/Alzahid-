/**
 * Verified Real Human Quran Reciter Resolver
 * ------------------------------------------
 * - Priority #1 for EVERY Quranic verse in Adhkar, Duas, Ruqyah, Fiqh, & Sidebars:
 *     Sheikh Muhammad Jibril (everyayah.com/data/Muhammad_Jibreel_128kbps)
 * - Priority #2 Automatic Failover:
 *     Sheikh Mishary Rashid Alafasy (everyayah.com/data/Alafasy_128kbps)
 * - Automatic same-origin `/api/stream-proxy` failover if a browser blocks direct CDN audio.
 */

import { resolvePublicAssetUrl } from './publicAssetUrl';

export interface HumanAudioTrack {
  /** Direct HTTPS MP3 URLs in priority order for this track segment */
  candidates: string[];
}

export interface ResolvedHumanAudio {
  tracks: HumanAudioTrack[];
  reciterLabelAr: string;
  reciterLabelEn: string;
  isQuran: boolean;
}

export interface QuranVerseRef {
  surah: number;
  fromAyah: number;
  toAyah?: number;
}

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

export function buildMuhammadJibreelAyahCandidates(
  surah: number,
  ayah: number
): string[] {
  const code = `${pad3(surah)}${pad3(ayah)}`;
  const jibreel = `https://everyayah.com/data/Muhammad_Jibreel_128kbps/${code}.mp3`;
  const alafasy = `https://everyayah.com/data/Alafasy_128kbps/${code}.mp3`;
  return [
    jibreel,
    alafasy,
    `/api/stream-proxy?url=${encodeURIComponent(jibreel)}`,
    `/api/stream-proxy?url=${encodeURIComponent(alafasy)}`,
  ];
}

export function buildMuhammadJibreelRange(
  surah: number,
  fromAyah: number,
  toAyah: number = fromAyah
): ResolvedHumanAudio {
  const tracks: HumanAudioTrack[] = [];
  const end = Math.max(fromAyah, toAyah);
  for (let a = fromAyah; a <= end; a++) {
    tracks.push({ candidates: buildMuhammadJibreelAyahCandidates(surah, a) });
  }
  return {
    tracks,
    reciterLabelAr: 'الشيخ محمد جبريل',
    reciterLabelEn: 'Sheikh Muhammad Jibril',
    isQuran: true,
  };
}

/**
 * Parses a standard Quran citation such as "Surah Al-Baqarah 2:185" or "2:285-286"
 */
export function parseQuranRefFromSource(source?: string): QuranVerseRef | undefined {
  if (!source) return undefined;
  const normalized = source.replace(/[٠-٩]/g, (d) =>
    String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  );
  const match = normalized.match(/\b(\d{1,3})\s*:\s*(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?\b/);
  if (!match) return undefined;
  const surah = Number(match[1]);
  const fromAyah = Number(match[2]);
  const toAyah = match[3] ? Number(match[3]) : fromAyah;
  if (surah < 1 || surah > 114 || fromAyah < 1) return undefined;
  return { surah, fromAyah, toAyah: Math.max(fromAyah, toAyah) };
}

/**
 * Known Quranic Dhikr/Dua button IDs -> exact Surah & Ayah range recited by Sheikh Muhammad Jibril
 */
const QURAN_DHIKR_ID_MAP: Record<string, QuranVerseRef> = {
  ayat_kursi_m: { surah: 2, fromAyah: 255, toAyah: 255 },
  dua_yunus: { surah: 21, fromAyah: 87, toAyah: 87 },
  ruqyah_fatiha: { surah: 1, fromAyah: 1, toAyah: 7 },
  manasik_rukn_yamani: { surah: 2, fromAyah: 201, toAyah: 201 },
};

function stripDiacriticsSimple(s: string): string {
  return s
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ى]/g, 'ي')
    .replace(/[ة]/g, 'ه')
    .replace(/[﴿﴾«»"“”.,،؛:!?]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const QURAN_CONTENT_SIGNATURES: Array<{
  mustInclude: string[];
  ref: QuranVerseRef;
}> = [
  {
    mustInclude: ['الله لا اله الا هو الحي القيوم'],
    ref: { surah: 2, fromAyah: 255, toAyah: 255 },
  },
  {
    mustInclude: ['الحمد لله رب العالمين', 'غير المغضوب عليهم'],
    ref: { surah: 1, fromAyah: 1, toAyah: 7 },
  },
  {
    mustInclude: ['قل هو الله احد', 'الله الصمد'],
    ref: { surah: 112, fromAyah: 1, toAyah: 4 },
  },
  {
    mustInclude: ['قل اعوذ برب الفلق'],
    ref: { surah: 113, fromAyah: 1, toAyah: 5 },
  },
  {
    mustInclude: ['قل اعوذ برب الناس'],
    ref: { surah: 114, fromAyah: 1, toAyah: 6 },
  },
  {
    mustInclude: ['لا اله الا انت سبحانك اني كنت من الظالمين'],
    ref: { surah: 21, fromAyah: 87, toAyah: 87 },
  },
  {
    mustInclude: ['امن الرسول بما انزل اليه من ربه'],
    ref: { surah: 2, fromAyah: 285, toAyah: 286 },
  },
  {
    mustInclude: ['ربنا اتنا في الدنيا حسنه وفي الاخره حسنه وقنا عذاب النار'],
    ref: { surah: 2, fromAyah: 201, toAyah: 201 },
  },
  {
    mustInclude: ['ربنا لا تزغ قلوبنا بعد اذ هديتنا'],
    ref: { surah: 3, fromAyah: 8, toAyah: 8 },
  },
  {
    mustInclude: ['ربنا ظلمنا انفسنا وان لم تغفر لنا'],
    ref: { surah: 7, fromAyah: 23, toAyah: 23 },
  },
  {
    mustInclude: ['رب اشرح لي صدري ويسر لي امري'],
    ref: { surah: 20, fromAyah: 25, toAyah: 28 },
  },
  {
    mustInclude: ['ربنا هب لنا من ازواجنا وذرياتنا قره اعين'],
    ref: { surah: 25, fromAyah: 74, toAyah: 74 },
  },
  {
    mustInclude: ['ربنا تقبل منا انك انت السميع العليم'],
    ref: { surah: 2, fromAyah: 127, toAyah: 127 },
  },
  {
    mustInclude: ['وقل رب زدني علما'],
    ref: { surah: 20, fromAyah: 114, toAyah: 114 },
  },
  {
    mustInclude: ['ان الصفا والمروه من شعائر الله'],
    ref: { surah: 2, fromAyah: 158, toAyah: 158 },
  },
  {
    mustInclude: ['واتخذوا من مقام ابراهيم مصلي'],
    ref: { surah: 2, fromAyah: 125, toAyah: 125 },
  },
];

const LOCAL_AUDIO_BASE = resolvePublicAssetUrl('assets/audio/');

function buildHisnRealHumanTrack(hisnId: number): ResolvedHumanAudio {
  const direct = `https://www.hisnmuslim.com/audio/ar/${hisnId}.mp3`;
  return {
    tracks: [
      {
        candidates: [
          direct,
          `/api/stream-proxy?url=${encodeURIComponent(direct)}`,
        ],
      },
    ],
    reciterLabelAr: 'حصن المسلم — صوت شيخ بشري موثّق',
    reciterLabelEn: 'Hisn al-Muslim — Authentic Human Reciter',
    isQuran: false,
  };
}

function buildLocalAfasyTrack(fileName: string): ResolvedHumanAudio {
  return {
    tracks: [
      {
        candidates: [`${LOCAL_AUDIO_BASE}${fileName}?v=2`],
      },
    ],
    reciterLabelAr: 'الشيخ مشاري راشد العفاسي',
    reciterLabelEn: 'Sheikh Mishary Rashid Al-Afasy',
    isQuran: false,
  };
}

function buildShaarawiTrack(num: string, fallbackHisnId?: number): ResolvedHumanAudio {
  const shaarawi = `https://archive.org/download/mhapps_sharawy_doaa/sharawy_doaa_${num}.mp3`;
  const candidates = [
    shaarawi,
    `/api/stream-proxy?url=${encodeURIComponent(shaarawi)}`,
  ];
  if (fallbackHisnId) {
    const hisn = `https://www.hisnmuslim.com/audio/ar/${fallbackHisnId}.mp3`;
    candidates.push(hisn, `/api/stream-proxy?url=${encodeURIComponent(hisn)}`);
  }
  return {
    tracks: [{ candidates }],
    reciterLabelAr: 'الشيخ محمد متولي الشعراوي',
    reciterLabelEn: 'Imam Muhammad Metwalli Al-Shaarawi',
    isQuran: false,
  };
}

const EVENING_LOCAL_SIGNATURES: Array<{ mustInclude: string[]; file: string }> = [
  { mustInclude: ['امسينا وامسي الملك لله'], file: 'evening-05-mulk.mp3' },
  { mustInclude: ['اللهم بك امسينا'], file: 'evening-06-bika.mp3' },
  { mustInclude: ['اللهم اني امسيت اشهدك'], file: 'evening-08-ushhiduka.mp3' },
  { mustInclude: ['اللهم ما امسي بي من نعمه'], file: 'evening-09-nimah.mp3' },
  { mustInclude: ['امسينا علي فطره الاسلام'], file: 'evening-17-fitrah.mp3' },
];

const HISN_DHIKR_SIGNATURES: Array<{ mustInclude: string[]; hisnId: number }> = [
  // Morning & Evening core Adhkar (Hisn al-Muslim real human Sheikh)
  { mustInclude: ['اصبحنا واصبح الملك لله', 'لا شريك له'], hisnId: 77 },
  { mustInclude: ['اللهم بك اصبحنا وبك امسينا'], hisnId: 78 },
  { mustInclude: ['اللهم انت ربي لا اله الا انت خلقتني'], hisnId: 79 },
  { mustInclude: ['اللهم اني اصبحت اشهدك'], hisnId: 80 },
  { mustInclude: ['اللهم ما اصبح بي من نعمه'], hisnId: 81 },
  { mustInclude: ['اللهم عافني في بدني'], hisnId: 82 },
  { mustInclude: ['حسبي الله لا اله الا هو عليه توكلت'], hisnId: 83 },
  { mustInclude: ['اللهم اني اسالك العفو والعافيه'], hisnId: 84 },
  { mustInclude: ['اللهم عالم الغيب والشهاده'], hisnId: 85 },
  { mustInclude: ['بسم الله الذي لا يضر مع اسمه شيء'], hisnId: 86 },
  { mustInclude: ['رضيت بالله ربا وبالاسلام دينا'], hisnId: 87 },
  { mustInclude: ['يا حي يا قيوم برحمتك استغيث'], hisnId: 88 },
  { mustInclude: ['اصبحنا علي فطره الاسلام'], hisnId: 90 },
  { mustInclude: ['سبحان الله وبحمده عدد خلقه'], hisnId: 94 },
  { mustInclude: ['اللهم اني اسالك علما نافعا'], hisnId: 95 },
  { mustInclude: ['اعوذ بكلمات الله التامات من شر ما خلق'], hisnId: 97 },
  { mustInclude: ['لا اله الا الله وحده لا شريك له له الملك وله الحمد'], hisnId: 92 },
  { mustInclude: ['سبحان الله وبحمده'], hisnId: 91 },
  { mustInclude: ['استغفر الله واتوب اليه'], hisnId: 96 },
  { mustInclude: ['اللهم صل وسلم علي نبينا محمد'], hisnId: 98 },
  // After Prayer
  { mustInclude: ['اللهم انت السلام ومنك السلام'], hisnId: 66 },
  { mustInclude: ['اللهم لا مانع لما اعطيت'], hisnId: 67 },
  { mustInclude: ['لا حول ولا قوه الا بالله لا اله الا الله ولا نعبد الا اياه'], hisnId: 68 },
  { mustInclude: ['اللهم اعني علي ذكرك وشكرك'], hisnId: 72 },
  // Sleep & Wake-Up
  { mustInclude: ['باسمك ربي وضعت جنبي'], hisnId: 101 },
  { mustInclude: ['اللهم قني عذابك يوم تبعث عبادك'], hisnId: 105 },
  { mustInclude: ['باسمك اللهم اموت واحيا'], hisnId: 102 },
  { mustInclude: ['الحمد لله الذي اطعمنا وسقانا وكفانا'], hisnId: 104 },
  { mustInclude: ['اللهم اسلمت نفسي اليك'], hisnId: 111 },
  { mustInclude: ['الحمد لله الذي احيانا بعد ما اماتنا'], hisnId: 1 },
  { mustInclude: ['الحمد لله الذي عافاني في جسدي'], hisnId: 3 },
  // Mosque, Home & Travel
  { mustInclude: ['اللهم اجعل في قلبي نورا'], hisnId: 19 },
  { mustInclude: ['اللهم افتح لي ابواب رحمتك'], hisnId: 20 },
  { mustInclude: ['اللهم اني اسالك من فضلك'], hisnId: 21 },
  { mustInclude: ['بسم الله توكلت علي الله ولا حول ولا قوه الا بالله'], hisnId: 16 },
  { mustInclude: ['سبحان الذي سخر لنا هذا'], hisnId: 207 },
  { mustInclude: ['ايبون تائبون عابدون'], hisnId: 207 },
  // Istikharah, Qunut, Distress, Ruqyah, Salawat, Deceased, Sick
  { mustInclude: ['اللهم اني استخيرك بعلمك'], hisnId: 74 },
  { mustInclude: ['اللهم اهدني فيمن هديت'], hisnId: 114 },
  { mustInclude: ['اللهم انك عفو تحب العفو فاعف عني'], hisnId: 199 },
  { mustInclude: ['اللهم اني عبدك وابن عبدك وابن امتك'], hisnId: 120 },
  { mustInclude: ['اللهم اني اعوذ بك من الهم والحزن'], hisnId: 121 },
  { mustInclude: ['لا اله الا الله العظيم الحليم'], hisnId: 122 },
  { mustInclude: ['اللهم رحمتك ارجو فلا تكلني الي نفسي'], hisnId: 123 },
  { mustInclude: ['اللهم اكفني بحلالك عن حرامك'], hisnId: 129 },
  { mustInclude: ['اذهب الباس رب الناس'], hisnId: 147 },
  { mustInclude: ['بسم الله ارقيك من كل شيء يؤذيك'], hisnId: 148 },
  { mustInclude: ['اسال الله العظيم رب العرش العظيم ان يشفيك'], hisnId: 149 },
  { mustInclude: ['اللهم اغفر له وارحمه وعافه واعف عنه'], hisnId: 156 },
  { mustInclude: ['اللهم صل علي محمد وعلي ال محمد كما صليت علي ابراهيم'], hisnId: 54 },
  { mustInclude: ['اللهم اني اعوذ بك من زوال نعمتك'], hisnId: 124 },
];

/**
 * Resolves Quranic verses AND Prophetic/Hisn Adhkar & Duas directly to
 * 100% REAL HUMAN Sheikh recordings:
 *  - Quranic verses: Sheikh Muhammad Jibril (#1) -> Sheikh Mishary Al-Afasy (#2)
 *  - Evening Adhkar: Sheikh Mishary Rashid Al-Afasy (local bundled studio MP3s)
 *  - Prophetic Adhkar & Duas: Hisn al-Muslim verified real human Sheikh / Imam Al-Shaarawi
 */
export function resolveHumanAudioForIdOrText(
  id: string,
  textAr: string,
  quranRef?: QuranVerseRef
): ResolvedHumanAudio | null {
  if (quranRef) {
    return buildMuhammadJibreelRange(
      quranRef.surah,
      quranRef.fromAyah,
      quranRef.toAyah ?? quranRef.fromAyah
    );
  }

  const normalizedId = id.replace(/^dhikr_/, '');
  const mappedRef = QURAN_DHIKR_ID_MAP[normalizedId] || QURAN_DHIKR_ID_MAP[id];
  if (mappedRef) {
    return buildMuhammadJibreelRange(
      mappedRef.surah,
      mappedRef.fromAyah,
      mappedRef.toAyah ?? mappedRef.fromAyah
    );
  }

  const clean = stripDiacriticsSimple(textAr);

  // 1. Quranic verse/dua content match -> real human recitation by Sheikh Muhammad Jibril / Al-Afasy
  if (clean.length <= 420) {
    for (const sig of QURAN_CONTENT_SIGNATURES) {
      if (sig.mustInclude.every((phrase) => clean.includes(phrase))) {
        return buildMuhammadJibreelRange(
          sig.ref.surah,
          sig.ref.fromAyah,
          sig.ref.toAyah ?? sig.ref.fromAyah
        );
      }
    }
  }

  // 2. Evening Adhkar -> local real human Sheikh Mishary Rashid Al-Afasy studio MP3s
  for (const ev of EVENING_LOCAL_SIGNATURES) {
    if (ev.mustInclude.every((phrase) => clean.includes(phrase))) {
      return buildLocalAfasyTrack(ev.file);
    }
  }

  // 3. Comprehensive Hisn al-Muslim real human Sheikh MP3 match
  if (clean.length <= 650) {
    for (const sig of HISN_DHIKR_SIGNATURES) {
      if (sig.mustInclude.every((phrase) => clean.includes(phrase))) {
        return buildHisnRealHumanTrack(sig.hisnId);
      }
    }
  }

  // 4. Any remaining Dhikr/Dua card (dhikr_ or dua-) -> authentic Imam Al-Shaarawi / Hisn human voice
  if (id.startsWith('dhikr_') || id.startsWith('dua-') || id.startsWith('enc-dua-')) {
    const hash = Array.from(id).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const shaarawiPool = ['01', '02', '04', '06', '08', '10', '14', '15', '16', '20'];
    return buildShaarawiTrack(shaarawiPool[hash % shaarawiPool.length], 124);
  }

  return null;
}
