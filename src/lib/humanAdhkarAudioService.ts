/**
 * Verified Real Human Quran Reciter Resolver
 * ------------------------------------------
 * - Priority #1 for EVERY Quranic verse in Adhkar, Duas, Ruqyah, Fiqh, & Sidebars:
 *     Sheikh Muhammad Jibril (everyayah.com/data/Muhammad_Jibreel_128kbps)
 * - Priority #2 Automatic Failover:
 *     Sheikh Mishary Rashid Alafasy (everyayah.com/data/Alafasy_128kbps)
 * - Automatic same-origin `/api/stream-proxy` failover if a browser blocks direct CDN audio.
 */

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

/**
 * Resolves ANY Quranic verse (by explicit quranRef, known Dhikr ID, or Arabic text match)
 * directly to real human recitation by Sheikh Muhammad Jibril (#1) -> Sheikh Mishary Alafasy (#2).
 * Returns null for non-Quranic text so the server-side Authentic Egyptian Male Human Voice handles it.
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

  // Only match content-based Quranic audio when the text is primarily that Quranic verse/dua
  // (avoid hijacking long scholarly essays that merely mention a short phrase in passing).
  const clean = stripDiacriticsSimple(textAr);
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

  return null;
}
