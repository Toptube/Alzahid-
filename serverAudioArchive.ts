/**
 * Live Verified Archive.org Master Catalog Resolver (Server-Side)
 * ----------------------------------------------------------------------------
 * Unlocks dozens to 100+ authentic, live-resolved Archive.org MP3 recordings
 * per Mubtahil (43 masters) and per Golden-Age Rare Reciter (20 masters),
 * strictly validating MP3 files > 80KB and caching results in memory for 6 hours.
 */

export interface ResolvedArchiveTrack {
  id: string;
  archiveId: string;
  fileName: string;
  titleAr: string;
  duration: string;
  streamUrl: string;
}

export interface MasterArchiveRecipe {
  /** Verified multi-MP3 Archive.org collection identifiers for instant bulk expansion */
  collections?: Array<{
    id: string;
    /** Optional substring filter inside multi-master collections (e.g. a214aaaaaaaaaaaaaaaaa) */
    includePattern?: RegExp;
  }>;
  /** Targeted Archive.org advancedsearch query returning single/multi MP3 items for this master */
  searchQuery: string;
  /** Optional regex to reject unrelated/spam titles */
  excludeTitle?: RegExp;
}

const IBTIHAL_RECIPES: Record<string, MasterArchiveRecipe> = {
  naqshabandi: {
    searchQuery: 'title:("النقشبندي" OR "سيد النقشبندي") AND NOT title:("أبو جمال" OR "أبو الدحداح" OR "حناجر") AND mediatype:audio',
    excludeTitle: /أبو جمال|أبو الدحداح|حناجر|military/i,
  },
  tobar: {
    collections: [
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /طوبار/i },
    ],
    searchQuery: 'title:("نصر الدين طوبار" OR "طوبار") AND mediatype:audio',
  },
  imran: {
    collections: [
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /محمد عمران/i },
    ],
    searchQuery: 'title:("محمد عمران") AND title:(ابتهال OR ابتهالات OR تواشيح OR فجر OR نادر) AND mediatype:audio',
  },
  fashni: {
    collections: [
      { id: 'www.arabp-2p.net_20240615_1052' },
    ],
    searchQuery: 'title:("طه الفشني") AND title:(ابتهال OR ابتهالات OR تواشيح OR مولد) AND mediatype:audio',
  },
  ali_mahmoud: {
    collections: [
      { id: 'httpsarchive.orgdetailsahmed_shaker638_20250210' },
    ],
    searchQuery: 'title:("علي محمود" OR "على محمود") AND mediatype:audio',
  },
  toukhi: {
    collections: [
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /الطوخ/i },
    ],
    searchQuery: 'title:("محمد الطوخي" OR "الطوخي") AND title:(ابتهال OR تواشيح OR فجر OR نادر) AND mediatype:audio',
  },
  bahtimi: {
    collections: [
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /البهتيم/i },
    ],
    searchQuery: 'title:("البهتيمي") AND title:(ابتهال OR تواشيح OR ابتهالات) AND mediatype:audio',
  },
  fayoumi: {
    collections: [
      { id: 'Sama3almelouk_yahoo_20160527' },
      { id: 'MedElFeyoumi-tessgilette-zemene' },
    ],
    searchQuery: 'title:("محمد الفيومي" OR "الفيومي") AND mediatype:audio',
  },
  kahlawi: {
    collections: [
      { id: 'kahlawi_tareek_el_noor_vinyl_lp' },
      { id: 'kahlawi_asdak_we_nawi_atob' },
      { id: 'kahlawi_khalik_maa_allah' },
    ],
    searchQuery: 'title:("محمد الكحلاوي" OR "الكحلاوي") AND mediatype:audio',
  },
  bayumi: {
    collections: [
      { id: '20251201_20251201_0114' },
      { id: 'Sheikh-Abdulsameem-Bayoumi-Ibtihalat' },
    ],
    searchQuery: 'title:("عبد السميع بيومي" OR "عبدالسميع بيومي") AND mediatype:audio',
  },
  helbawi: {
    collections: [
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /الهلباو/i },
      { id: 'naeemm888_yahoo_1434' },
    ],
    searchQuery: 'title:("محمد الهلباوي" OR "الهلباوي") AND title:(ابتهال OR تواشيح OR فجر OR نادر OR أذان) AND mediatype:audio',
  },
  samkari: {
    collections: [
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /السمكر/i },
    ],
    searchQuery: 'title:("إسماعيل السمكري" OR "اسماعيل السمكري") AND mediatype:audio',
  },
  hassan_qasim: {
    collections: [
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /حسن قاسم/i },
    ],
    searchQuery: 'title:("حسن قاسم") AND mediatype:audio',
  },
  ali_zawi: {
    collections: [
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /الزاو/i },
    ],
    searchQuery: 'title:("علي الزاوي" OR "على الزاوي") AND mediatype:audio',
  },
  mamdouh: {
    collections: [
      { id: 'MenTorathenaAlEzaey4112014' },
    ],
    searchQuery: 'title:("ممدوح عبد الجليل" OR "ممدوح عبدالجليل") AND mediatype:audio',
  },
  saeed_hafez: {
    collections: [
      { id: 'Sheikh-Saeed-Hafez-Ibtihalat' },
      { id: 'a214aaaaaaaaaaaaaaaaa', includePattern: /سعيد حافظ/i },
    ],
    searchQuery: 'title:("سعيد حافظ") AND mediatype:audio',
  },
  iskandarani: {
    collections: [
      { id: 'iskandrany_201705' },
      { id: '1991_20230927' },
    ],
    searchQuery: 'title:("إبراهيم الإسكندراني" OR "ابراهيم الاسكندراني" OR "الإسكندراني") AND mediatype:audio',
  },
  basatini: {
    collections: [
      { id: '20240309_20240309_1720' },
    ],
    searchQuery: 'title:("البساتيني" OR "عبد التواب البساتيني") AND mediatype:audio',
  },
  duwaidar: {
    searchQuery: 'title:("عبد الرحيم دويدار" OR "دويدار") AND mediatype:audio',
  },
  montaser_akrat: {
    searchQuery: 'title:("منتصر الأكرت" OR "منتصر الاكرت") AND mediatype:audio',
  },
  azab_wahdan: {
    searchQuery: 'title:("عبد اللطيف العزب" OR "العزب وهدان") AND mediatype:audio',
  },
  shaban_abdelgayyed: {
    searchQuery: 'title:("شعبان عبد الجيد") AND mediatype:audio',
  },
  abu_saree: {
    searchQuery: 'title:("أبو سريع" OR "ابو سريع") AND title:(ابتهال OR فجر OR أمسية) AND mediatype:audio',
  },
  diaa_nazer: {
    searchQuery: 'title:("ضياء الناظر") AND mediatype:audio',
  },
  omar_farhan: {
    searchQuery: 'title:("فرحان عبد المجيد" OR "عمر فرحان") AND mediatype:audio',
  },
  mahmoud_awadallah: {
    searchQuery: 'title:("محمود عوض الله") AND mediatype:audio',
  },
  hossam_saqr: {
    searchQuery: 'title:("حسام صقر") AND mediatype:audio',
  },
  ahmed_maraghi: {
    searchQuery: 'title:("المراغي" OR "تميم المراغي") AND mediatype:audio',
  },
  yahya_sharqawi: {
    searchQuery: 'title:("يحيى الشرقاوي" OR "محمد يحيى الشرقاوي") AND mediatype:audio',
  },
  ahmed_bashtili: {
    searchQuery: 'title:("البشتيلي") AND mediatype:audio',
  },
  belal_mokhtar: {
    searchQuery: 'title:("بلال مختار") AND mediatype:audio',
  },
  mahmoud_helal: {
    searchQuery: 'title:("محمود هلال") AND mediatype:audio',
  },
  ali_hazin: {
    searchQuery: 'title:("علي حزين" OR "على حزين") AND mediatype:audio',
  },
  yousry_matouk: {
    searchQuery: 'title:("يسري معتوق" OR "يسرى معتوق") AND mediatype:audio',
  },
  abdelmajeed_surayhi: {
    searchQuery: 'title:("السريحي") AND mediatype:audio',
  },
  yassin_tohamy: {
    collections: [
      { id: '20211215_20211215_0656' },
      { id: 'altohamy_taht_allail' },
    ],
    searchQuery: 'title:("ياسين التهامي") AND mediatype:audio',
  },
  mahmoud_tohamy: {
    searchQuery: 'title:("محمود التهامي") AND mediatype:audio',
  },
  ehab_younis: {
    searchQuery: 'title:("إيهاب يونس" OR "ايهاب يونس") AND mediatype:audio',
  },
  mostafa_atef: {
    collections: [
      { id: '20231005_20231005_1128' },
      { id: 'cleverman66_ymail_20141029' },
    ],
    searchQuery: 'title:("مصطفى عاطف") AND mediatype:audio',
  },
  tawfiq_munajjid: {
    collections: [
      { id: 'admin_tahasoft_Hdrt' },
    ],
    searchQuery: 'title:("توفيق المنجد") AND mediatype:audio',
  },
  halab_masters: {
    collections: [
      { id: 'sabri-moudallal-b-terza-rima' },
      { id: 'adibdayekh-yaman-hawaho' },
    ],
    searchQuery: 'title:("صبري مدلل" OR "أديب الدايخ") AND mediatype:audio',
  },
  jibril: {
    collections: [
      { id: 'mjibreeeel' },
      { id: '20230916_20230916_0158' },
    ],
    searchQuery: 'title:("محمد جبريل") AND title:(دعاء OR القنوت OR ليلة القدر) AND mediatype:audio',
  },
  khatm_duas: {
    searchQuery: 'title:("دعاء ختم القرآن") AND mediatype:audio',
  },
};

const RARE_RECITATION_RECIPES: Record<string, MasterArchiveRecipe> = {
  abdulbasit: {
    searchQuery: 'title:("عبد الباسط" OR "عبدالباسط") AND title:(نادرة OR نادر OR حفلة OR حفلات OR محفل OR الأقصى OR الأموي OR سوريا OR مجود) AND NOT title:("114") AND mediatype:audio',
    excludeTitle: /114|كامل.*مرتل/i,
  },
  rifaat: {
    searchQuery: 'title:("محمد رفعت") AND mediatype:audio',
  },
  mustafa: {
    searchQuery: 'title:("مصطفى إسماعيل" OR "مصطفى اسماعيل") AND title:(نادرة OR نادر OR حفلة OR الأقصى OR الإسكندرية OR محفل OR مجود) AND mediatype:audio',
  },
  minshawi: {
    searchQuery: 'title:("المنشاوي") AND title:(نادرة OR نادر OR حفلة OR محفل OR سوريا OR الأقصى OR ليبيا OR خارجي) AND mediatype:audio',
  },
  banna: {
    searchQuery: 'title:("محمود علي البنا" OR "علي البنا") AND title:(نادرة OR نادر OR حفلة OR محفل OR مجود OR خارجي) AND mediatype:audio',
  },
  shuaisha: {
    searchQuery: 'title:("شعيشع") AND mediatype:audio',
  },
  nuinaa: {
    searchQuery: 'title:("أحمد نعينع" OR "احمد نعينع" OR "نعينع") AND title:(نادرة OR حفلة OR محفل OR سورة OR مجود) AND mediatype:audio',
  },
  shahat: {
    searchQuery: 'title:("الشحات محمد أنور" OR "الشحات أنور" OR "الشحات انور") AND mediatype:audio',
  },
  laythi: {
    searchQuery: 'title:("محمد الليثي" OR "الليثي") AND title:(سورة OR حفلة OR نادرة OR مجود) AND mediatype:audio',
  },
  fashni: {
    searchQuery: 'title:("طه الفشني") AND title:(سورة OR تلاوة OR إذاعة OR نادرة) AND mediatype:audio',
  },
  husary_rare: {
    searchQuery: 'title:("الحصري") AND title:(نادرة OR نادر OR حفلة OR إذاعة OR خارجي OR ورش OR قالون) AND mediatype:audio',
  },
  tablawi_rare: {
    searchQuery: 'title:("الطبلاوي") AND title:(نادرة OR حفلة OR محفل OR مجود OR خارجي) AND mediatype:audio',
  },
  bahtimi_rare: {
    searchQuery: 'title:("البهتيمي") AND title:(سورة OR نادرة OR حفلة OR تلاوة) AND mediatype:audio',
  },
  shaashai_rare: {
    searchQuery: 'title:("الشعشاعي" OR "عبد الفتاح الشعشاعي") AND mediatype:audio',
  },
  gholosh_rare: {
    searchQuery: 'title:("غلوش" OR "راغب مصطفى غلوش") AND mediatype:audio',
  },
  zamel_rare: {
    searchQuery: 'title:("حمدي الزامل" OR "الزامل") AND mediatype:audio',
  },
  zaher_rare: {
    searchQuery: 'title:("عبد العظيم زاهر" OR "عبدالعظيم زاهر") AND mediatype:audio',
  },
  zanati_rare: {
    searchQuery: 'title:("الزناتي" OR "السعيد عبد الصمد الزناتي") AND mediatype:audio',
  },
  imran_rare: {
    searchQuery: 'title:("محمد عمران") AND title:(سورة OR تلاوة OR حفلة OR خارجي) AND mediatype:audio',
  },
  sayyad_rare: {
    searchQuery: 'title:("شعبان الصياد") AND mediatype:audio',
  },
};

function formatDurationSeconds(raw: unknown): string {
  if (!raw) return '—';
  const s = String(raw).trim();
  if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(s)) return s;
  const num = Number(s);
  if (!Number.isFinite(num) || num <= 0) return '—';
  const totalSec = Math.round(num);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const sec = totalSec % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function cleanTrackTitle(rawTitle: string, fileName: string): string {
  let candidate = (rawTitle || '').trim();
  // Prefer file basename when inside a large multi-track collection
  const baseFile = fileName
    .split('/')
    .pop()
    ?.replace(/\.(mp3|MP3)$/g, '')
    .replace(/\[[A-Za-z0-9_-]{8,15}\]/g, '')
    .replace(/ اشترك بالقناة.*$/g, '')
    .replace(/\(audio-joiner\.com\)/gi, '')
    .replace(/\bmp\s*3\b/gi, '')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (
    !candidate ||
    candidate.length < 4 ||
    /^track\s*\d+$/i.test(candidate) ||
    /^\d{1,3}[-_.]/.test(candidate)
  ) {
    candidate = baseFile || candidate;
  }

  candidate = candidate
    .replace(/ اشترك بالقناة.*$/g, '')
    .replace(/\.\.\s*حصريًا/g, '')
    .replace(/حصريًا/g, '')
    .replace(/\[www\.[^\]]+\]/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return candidate || baseFile || 'تسجيل صوتي نادر';
}

function encodeStreamUrl(archiveId: string, fileName: string): string {
  const encodedPath = fileName
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `https://archive.org/download/${encodeURIComponent(archiveId)}/${encodedPath}`;
}

interface CacheEntry {
  expiresAt: number;
  totalAvailable: number;
  tracks: ResolvedArchiveTrack[];
  hasMore: boolean;
}

const ARCHIVE_CACHE = new Map<string, CacheEntry>();
const ARCHIVE_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

async function fetchCollectionMp3s(
  archiveId: string,
  includePattern?: RegExp,
  maxFiles = 80
): Promise<ResolvedArchiveTrack[]> {
  try {
    const res = await fetch(
      `https://archive.org/metadata/${encodeURIComponent(archiveId)}/files`,
      { signal: AbortSignal.timeout(6500) }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as { result?: Array<Record<string, unknown>> };
    const files = (data.result || []).filter((f) => {
      const name = String(f.name || '');
      const size = Number(f.size || 0);
      if (!/\.mp3$/i.test(name)) return false;
      if (size < 80000) return false;
      if (/windows-1256/i.test(name)) return false;
      if (includePattern && !includePattern.test(name)) return false;
      return true;
    });

    const seen = new Set<string>();
    const out: ResolvedArchiveTrack[] = [];
    for (const f of files) {
      if (out.length >= maxFiles) break;
      const fileName = String(f.name || '');
      const titleAr = cleanTrackTitle('', fileName);
      const dedupeKey = titleAr.toLowerCase();
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);
      out.push({
        id: `live:${archiveId}:${out.length}`,
        archiveId,
        fileName,
        titleAr,
        duration: formatDurationSeconds(f.length),
        streamUrl: encodeStreamUrl(archiveId, fileName),
      });
    }
    return out;
  } catch {
    return [];
  }
}

async function resolveFirstMp3OfItem(
  archiveId: string,
  itemTitle: string
): Promise<ResolvedArchiveTrack | null> {
  try {
    const res = await fetch(
      `https://archive.org/metadata/${encodeURIComponent(archiveId)}/files`,
      { signal: AbortSignal.timeout(4500) }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: Array<Record<string, unknown>> };
    const mp3s = (data.result || []).filter((f) => {
      const name = String(f.name || '');
      const size = Number(f.size || 0);
      return /\.mp3$/i.test(name) && size >= 80000 && !/windows-1256/i.test(name);
    });
    if (mp3s.length === 0) return null;
    // Prefer original MP3 (not _64kb derivative if original exists)
    const primary =
      mp3s.find((f) => String(f.source || '') === 'original') || mp3s[0];
    const fileName = String(primary.name || '');
    const titleAr = cleanTrackTitle(itemTitle, fileName);
    return {
      id: `live:${archiveId}`,
      archiveId,
      fileName,
      titleAr,
      duration: formatDurationSeconds(primary.length),
      streamUrl: encodeStreamUrl(archiveId, fileName),
    };
  } catch {
    return null;
  }
}

export async function resolveMasterArchivePage(
  kind: 'ibtihal' | 'rare',
  masterId: string,
  page = 1,
  pageSize = 36
): Promise<{
  ok: boolean;
  totalAvailable: number;
  tracks: ResolvedArchiveTrack[];
  hasMore: boolean;
}> {
  const safePage = Math.max(1, Math.min(8, Math.floor(page)));
  const safeLimit = Math.max(12, Math.min(80, Math.floor(pageSize)));
  const recipe =
    kind === 'ibtihal' ? IBTIHAL_RECIPES[masterId] : RARE_RECITATION_RECIPES[masterId];

  if (!recipe) {
    return { ok: true, totalAvailable: 0, tracks: [], hasMore: false };
  }

  const cacheKey = `${kind}|${masterId}|p${safePage}|l${safeLimit}`;
  const cached = ARCHIVE_CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return {
      ok: true,
      totalAvailable: cached.totalAvailable,
      tracks: cached.tracks,
      hasMore: cached.hasMore,
    };
  }

  const tracks: ResolvedArchiveTrack[] = [];
  const seenStreams = new Set<string>();
  const seenTitles = new Set<string>();

  const pushUnique = (t: ResolvedArchiveTrack) => {
    if (seenStreams.has(t.streamUrl)) return;
    const normTitle = t.titleAr.replace(/\s+/g, ' ').trim().toLowerCase();
    if (normTitle.length > 6 && seenTitles.has(normTitle)) return;
    seenStreams.add(t.streamUrl);
    seenTitles.add(normTitle);
    tracks.push(t);
  };

  // Page 1: First expand verified multi-MP3 collections instantaneously
  if (safePage === 1 && recipe.collections && recipe.collections.length > 0) {
    const colResults = await Promise.all(
      recipe.collections.map((c) => fetchCollectionMp3s(c.id, c.includePattern, 75))
    );
    for (const list of colResults) {
      for (const item of list) pushUnique(item);
    }
  }

  // Query Archive.org advancedsearch for additional verified items
  let totalSearchFound = 0;
  try {
    const searchUrl =
      'https://archive.org/advancedsearch.php?q=' +
      encodeURIComponent(recipe.searchQuery) +
      `&fl[]=identifier&fl[]=title&sort[]=downloads+desc&rows=${safeLimit}&page=${safePage}&output=json`;
    const searchRes = await fetch(searchUrl, { signal: AbortSignal.timeout(7000) });
    if (searchRes.ok) {
      const searchData = (await searchRes.json()) as {
        response?: { numFound?: number; docs?: Array<{ identifier?: string; title?: string }> };
      };
      totalSearchFound = Number(searchData?.response?.numFound || 0);
      const docs = (searchData?.response?.docs || []).filter((d) => {
        const id = String(d.identifier || '');
        const title = String(d.title || '');
        if (!id) return false;
        if (recipe.excludeTitle && recipe.excludeTitle.test(title)) return false;
        // Skip collections already expanded in full on page 1
        if (recipe.collections?.some((c) => c.id === id)) return false;
        return true;
      });

      // Resolve primary MP3 in controlled parallel chunks of 10 (fast & polite to Archive.org)
      const targetDocs = docs.slice(0, 30);
      for (let i = 0; i < targetDocs.length; i += 10) {
        const chunk = targetDocs.slice(i, i + 10);
        const resolved = await Promise.all(
          chunk.map((d) =>
            resolveFirstMp3OfItem(String(d.identifier || ''), String(d.title || ''))
          )
        );
        for (const item of resolved) {
          if (item) pushUnique(item);
        }
      }
    }
  } catch {
    // Graceful partial return if search times out
  }

  const totalAvailable = Math.max(tracks.length, totalSearchFound);
  const hasMore = safePage * safeLimit < totalSearchFound && safePage < 8;

  if (ARCHIVE_CACHE.size > 300) {
    const oldest = ARCHIVE_CACHE.keys().next().value;
    if (oldest) ARCHIVE_CACHE.delete(oldest);
  }
  ARCHIVE_CACHE.set(cacheKey, {
    expiresAt: Date.now() + ARCHIVE_CACHE_TTL_MS,
    totalAvailable,
    tracks,
    hasMore,
  });

  return { ok: true, totalAvailable, tracks, hasMore };
}
