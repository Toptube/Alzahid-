/**
 * Verified Real Human Audio Resolver for Quranic Verses & Hisn Al-Muslim Adhkar
 * -----------------------------------------------------------------------------
 * - Priority #1 for EVERY Quranic verse in Adhkar / sidebars:
 *     Sheikh Muhammad Jibreel (everyayah.com/data/Muhammad_Jibreel_128kbps)
 *     with automatic fallback to Sheikh Mishary Rashid Alafasy (Alafasy_128kbps).
 * - Verified human studio recordings for Morning, Evening, Post-Prayer, Sleep,
 *   Waking, Travel/Karb, Ruqyah, and Tasbih Adhkar (Hisn Al-Muslim studio MP3s)
 *   with automatic same-origin `/api/stream-proxy` fallback if a browser blocks CORS.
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

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

function withProxyFallback(url: string): string[] {
  return [url, `/api/stream-proxy?url=${encodeURIComponent(url)}`];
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
  for (let a = fromAyah; a <= toAyah; a++) {
    tracks.push({ candidates: buildMuhammadJibreelAyahCandidates(surah, a) });
  }
  return {
    tracks,
    reciterLabelAr: 'الشيخ محمد جبريل',
    reciterLabelEn: 'Sheikh Muhammad Jibreel',
    isQuran: true,
  };
}

function hisnAudio(id: number): ResolvedHumanAudio {
  const direct = `https://www.hisnmuslim.com/audio/ar/${id}.mp3`;
  return {
    tracks: [{ candidates: withProxyFallback(direct) }],
    reciterLabelAr: 'تلاوة بشرية · حصن المسلم',
    reciterLabelEn: 'Human Voice · Hisn Al-Muslim',
    isQuran: false,
  };
}

/**
 * Exact verified real human audio mapping for EVERY Adhkar & Tasbih ID in Al-Zahid
 */
const DHIKR_ID_HUMAN_AUDIO: Record<string, () => ResolvedHumanAudio> = {
  // Morning Adhkar
  ayat_kursi_m: () => buildMuhammadJibreelRange(2, 255, 255),
  sayyid_istighfar_m: () => hisnAudio(79),
  asbahna_m: () => hisnAudio(77),
  raditu_billah_m: () => hisnAudio(87),
  bismillah_m: () => hisnAudio(86),
  subhanallah_m: () => hisnAudio(91),

  // Evening Adhkar
  amsayna_e: () => hisnAudio(77),
  sayyid_istighfar_e: () => hisnAudio(79),
  kalimat_tammat_e: () => hisnAudio(97),
  bismillah_e: () => hisnAudio(86),

  // After Prayer
  astaghfirullah_p: () => hisnAudio(66),
  allahumma_antas_salam: () => hisnAudio(66),
  tasbih_33: () => hisnAudio(240),
  tahmid_33: () => hisnAudio(69),
  takbir_33: () => hisnAudio(241),
  tahlil_end_p: () => hisnAudio(67),

  // Before Sleep
  bismika_sleep: () => hisnAudio(105),
  bismika_rabbi_sleep: () => hisnAudio(102),
  qini_adhabak_sleep: () => hisnAudio(104),
  tasbih_fatimah_sleep: () => hisnAudio(106),

  // Waking Up
  waking_main: () => hisnAudio(1),
  waking_afani: () => hisnAudio(3),

  // Travel & Relief from Distress
  dua_travel: () => hisnAudio(207),
  dua_karb: () => hisnAudio(122),
  dua_yunus: () => buildMuhammadJibreelRange(21, 87, 87),

  // Authentic Ruqyah
  ruqyah_fatiha: () => buildMuhammadJibreelRange(1, 1, 7),
  ruqyah_adhib_albas: () => hisnAudio(148),
  ruqyah_jibril: () => hisnAudio(147),
  ruqyah_taawudh: () => hisnAudio(146),

  // Tasbih formulas
  tasbih_subhan: () => hisnAudio(240),
  tasbih_hamd: () => hisnAudio(69),
  tasbih_akbar: () => hisnAudio(241),
  tasbih_tahlil: () => hisnAudio(92),
  tasbih_istighfar: () => hisnAudio(96),
  tasbih_salawat: () => hisnAudio(98),
  tasbih_hawqala: () => hisnAudio(68),
  tasbih_subhan_bihamd: () => hisnAudio(91),
};

function stripDiacriticsSimple(s: string): string {
  return s
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Automatically detects Quranic verses or verified Hisn Al-Muslim Adhkar
 * from either the button ID or the Arabic text so they ALWAYS play with
 * Sheikh Muhammad Jibreel or authentic human studio audio (never a robot).
 */
export function resolveHumanAudioForIdOrText(
  id: string,
  textAr: string,
  quranRef?: { surah: number; fromAyah: number; toAyah?: number }
): ResolvedHumanAudio | null {
  if (quranRef) {
    return buildMuhammadJibreelRange(
      quranRef.surah,
      quranRef.fromAyah,
      quranRef.toAyah ?? quranRef.fromAyah
    );
  }

  const normalizedId = id.replace(/^dhikr_/, '');
  if (DHIKR_ID_HUMAN_AUDIO[normalizedId]) {
    return DHIKR_ID_HUMAN_AUDIO[normalizedId]();
  }
  if (DHIKR_ID_HUMAN_AUDIO[id]) {
    return DHIKR_ID_HUMAN_AUDIO[id]();
  }

  // Content-based automatic detection for embedded Quranic verses anywhere in the app
  const clean = stripDiacriticsSimple(textAr);
  if (clean.includes('الله لا اله الا هو الحي القيوم')) {
    return buildMuhammadJibreelRange(2, 255, 255);
  }
  if (clean.includes('الحمد لله رب العالمين') && clean.includes('غير المغضوب عليهم')) {
    return buildMuhammadJibreelRange(1, 1, 7);
  }
  if (clean.includes('قل هو الله احد') && clean.includes('الله الصمد')) {
    return buildMuhammadJibreelRange(112, 1, 4);
  }
  if (clean.includes('قل اعوذ برب الفلق')) {
    return buildMuhammadJibreelRange(113, 1, 5);
  }
  if (clean.includes('قل اعوذ برب الناس')) {
    return buildMuhammadJibreelRange(114, 1, 6);
  }
  if (clean.includes('لا اله الا انت سبحانك اني كنت من الظالمين')) {
    return buildMuhammadJibreelRange(21, 87, 87);
  }
  if (clean.includes('امن الرسول بما انزل اليه من ربه')) {
    return buildMuhammadJibreelRange(2, 285, 286);
  }

  // Content-based match for core Hisn Al-Muslim Adhkar
  if (clean.includes('اللهم انت ربي لا اله الا انت خلقتني')) return hisnAudio(79);
  if (clean.includes('اصبحنا واصبح الملك لله') || clean.includes('امسينا وامسى الملك لله')) {
    return hisnAudio(77);
  }
  if (clean.includes('رضيت بالله ربا وبالاسلام دينا')) return hisnAudio(87);
  if (clean.includes('بسم الله الذي لا يضر مع اسمه شيء')) return hisnAudio(86);
  if (clean.includes('اعوذ بكلمات الله التامات من شر ما خلق')) return hisnAudio(97);
  if (clean.includes('باسمك اللهم اموت واحيا')) return hisnAudio(105);
  if (clean.includes('باسمك ربي وضعت جنبي')) return hisnAudio(102);
  if (clean.includes('اللهم قني عذابك يوم تبعث عبادك')) return hisnAudio(104);
  if (clean.includes('الحمد لله الذي احيانا بعد ما اماتنا')) return hisnAudio(1);
  if (clean.includes('الحمد لله الذي عافاني في جسدي')) return hisnAudio(3);
  if (clean.includes('لا اله الا الله العظيم الحليم')) return hisnAudio(122);
  if (clean.includes('اللهم انت السلام ومنك السلام')) return hisnAudio(66);

  return null;
}
