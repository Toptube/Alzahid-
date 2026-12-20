/**
 * Al-Zahid Data Saver, Selective Offline Storage Manager & 1-Tap Kids Offline Pack
 * --------------------------------------------------------------------------------
 * 1. Data Saver Mode (`zahed_data_saver_v1`):
 *    - Honors both user toggle and browser Save-Data header (`navigator.connection.saveData`).
 *    - Stops silent background audio/TTS prefetching and prefers lightweight streams on cellular data.
 * 2. Selective Offline Storage Manager:
 *    - Inspects real Cache Storage buckets grouped into 4 clear categories
 *      (Quran & Tafsir, Audio Recitations, Kids Stories Art, Human Narrator Voice)
 *      with real MB/KB size calculation and 1-click selective clearing per category.
 * 3. 1-Tap Kids Stories Offline Pack:
 *    - Downloads all 31 Buds & Grandpa Hussam Pixar story artwork assets (~2.7 MB total)
 *      into `zahed-media-cache-v1` (preserved across app updates!) with live progress & abort.
 */

export const DATA_SAVER_PREF_KEY = 'zahed_data_saver_v1';
export const DATA_SAVER_EVENT = 'zahed:data-saver-changed';
export const STORAGE_UPDATED_EVENT = 'zahed:offline-storage-updated';

export type StorageCategoryId = 'quran_data' | 'audio' | 'kids_stories' | 'narrator_tts';

export interface StorageCategoryInfo {
  id: StorageCategoryId;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
  buckets: string[];
  count: number;
  bytes: number;
}

export interface OfflineStorageBreakdown {
  supported: boolean;
  totalBytes: number;
  totalCount: number;
  categories: StorageCategoryInfo[];
}

export interface KidsOfflinePackStatus {
  supported: boolean;
  cached: number;
  total: number;
  bytes: number;
  isComplete: boolean;
}

export interface KidsOfflinePackProgress {
  completed: number;
  total: number;
  bytesDownloaded: number;
  percent: number;
  done: boolean;
  cancelled?: boolean;
}

const STORAGE_CATEGORIES_META: Array<Omit<StorageCategoryInfo, 'count' | 'bytes'>> = [
  {
    id: 'quran_data',
    labelAr: 'القرآن الكريم والتفاسير',
    labelEn: 'Holy Quran & Tafsirs',
    descAr: 'نصوص السور والرسوم المصحفية والتفاسير المحفوظة أوفلاين',
    descEn: 'Saved Surah texts, scripts, and offline Tafsir books',
    buckets: ['zahed-quran-data-v1', 'zahed-quran-api-v1'],
  },
  {
    id: 'audio',
    labelAr: 'التلاوات والصوتيات',
    labelEn: 'Quran & Islamic Audio',
    descAr: 'التلاوات والابتهالات والأذان والحفلات النادرة المحفوظة',
    descEn: 'Cached recitations, Ibtihalat, Adhan, and rare recordings',
    buckets: [
      'zahed-quran-audio-v1',
      'zahid-mushaf-audio-v1',
      'zahed-auto-audio-v1',
      'zahed-ibtihalat-audio-v1',
      'zahed-rare-concerts-v1',
      'zahed-adhan-audio-v1',
    ],
  },
  {
    id: 'kids_stories',
    labelAr: 'حواديت وصور الأطفال',
    labelEn: 'Kids Stories & Artwork',
    descAr: 'رسومات حواديت قبل النوم وسلسلة جدّو حسام والبراعم',
    descEn: 'Illustrated bedtime stories and Al-Zahid Buds artwork',
    buckets: ['zahed-media-cache-v1'],
  },
  {
    id: 'narrator_tts',
    labelAr: 'صوت الراوي البشري',
    labelEn: 'Human Narrator Voice',
    descAr: 'مقاطع السرد الصوتي المصري المحفوظة للاستماع الفوري',
    descEn: 'Cached Egyptian narrator clips for instant offline replay',
    buckets: ['zahed-tts-audio-v1'],
  },
];

export const KIDS_MEDIA_CACHE_NAME = 'zahed-media-cache-v1';

export const KIDS_OFFLINE_ASSET_URLS: string[] = [
  '/assets/buds/alzahid_buds_hero_6kids.webp',
  '/assets/buds/grandpa_alzahid_avatar.webp',
  '/assets/buds/grandpa_hussam_icon.webp',
  '/assets/buds/bedtime_ant_valley.webp',
  '/assets/buds/bedtime_courtyard_bakery.webp',
  '/assets/buds/bedtime_desert_stars.webp',
  '/assets/buds/bedtime_honeybee_garden.webp',
  '/assets/buds/bedtime_lantern_circle.webp',
  '/assets/buds/bedtime_treehouse_library.webp',
  '/assets/braaem/asoula_01.jpg',
  '/assets/braaem/asoula_02.jpg',
  '/assets/braaem/asoula_03.jpg',
  '/assets/braaem/asoula_04.jpg',
  '/assets/braaem/asoula_05.jpg',
  '/assets/braaem/asoula_06.jpg',
  '/assets/braaem/asoula_07.jpg',
  '/assets/braaem/hudhud_01.jpg',
  '/assets/braaem/hudhud_02.jpg',
  '/assets/braaem/hudhud_03.jpg',
  '/assets/braaem/hudhud_04.jpg',
  '/assets/braaem/hudhud_05.jpg',
  '/assets/braaem/hudhud_06.jpg',
  '/assets/braaem/hudhud_07.jpg',
  '/assets/braaem/namoula_01.jpg',
  '/assets/braaem/namoula_02.jpg',
  '/assets/braaem/namoula_03.jpg',
  '/assets/braaem/namoula_04.jpg',
  '/assets/braaem/namoula_05.jpg',
  '/assets/braaem/namoula_06.jpg',
  '/assets/braaem/namoula_07.jpg',
  '/assets/braaem/namoula_08.jpg',
  '/assets/braaem/jinn_01.jpg',
  '/assets/braaem/jinn_02.jpg',
  '/assets/braaem/jinn_03.jpg',
  '/assets/braaem/jinn_04.jpg',
  '/assets/braaem/jinn_05.jpg',
  '/assets/braaem/jinn_06.jpg',
  '/assets/braaem/jinn_07.jpg',
  '/assets/braaem/jinn_08.jpg',
  '/assets/braaem/whale_01.jpg',
  '/assets/braaem/whale_02.jpg',
  '/assets/braaem/whale_03.jpg',
  '/assets/braaem/whale_04.jpg',
  '/assets/braaem/whale_05.jpg',
  '/assets/braaem/whale_06.jpg',
  '/assets/braaem/whale_07.jpg',
  '/assets/braaem/elephant_01.jpg',
  '/assets/braaem/elephant_02.jpg',
  '/assets/braaem/elephant_03.jpg',
  '/assets/braaem/elephant_04.jpg',
  '/assets/braaem/elephant_05.jpg',
  '/assets/braaem/elephant_06.jpg',
  '/assets/braaem/crow_01.webp',
  '/assets/braaem/crow_02.webp',
  '/assets/braaem/crow_03.webp',
  '/assets/braaem/crow_04.webp',
  '/assets/braaem/crow_05.webp',
  '/assets/braaem/crow_06.webp',
  '/assets/braaem/crow_07.webp',
  '/assets/braaem/cow_01.webp',
  '/assets/braaem/cow_02.webp',
  '/assets/braaem/cow_03.webp',
  '/assets/braaem/cow_04.webp',
  '/assets/braaem/cow_05.webp',
  '/assets/braaem/cow_06.webp',
  '/assets/braaem/cow_07.webp',
  '/assets/braaem/camel_01.webp',
  '/assets/braaem/camel_02.webp',
  '/assets/braaem/camel_03.webp',
  '/assets/braaem/camel_04.webp',
  '/assets/braaem/camel_05.webp',
  '/assets/braaem/camel_06.webp',
  '/assets/braaem/camel_07.webp',
  '/assets/braaem/qitmir_01.webp',
  '/assets/braaem/qitmir_02.webp',
  '/assets/braaem/qitmir_03.webp',
  '/assets/braaem/qitmir_04.webp',
  '/assets/braaem/qitmir_05.webp',
  '/assets/braaem/qitmir_06.webp',
  '/assets/braaem/qitmir_07.webp',
  '/assets/braaem/wolf_01.webp',
  '/assets/braaem/wolf_02.webp',
  '/assets/braaem/wolf_03.webp',
  '/assets/braaem/wolf_04.webp',
  '/assets/braaem/wolf_05.webp',
  '/assets/braaem/wolf_06.webp',
  '/assets/braaem/wolf_07.webp',
  '/assets/braaem/wolf_08.webp',
  '/assets/braaem/spider_01.webp',
  '/assets/braaem/spider_02.webp',
  '/assets/braaem/spider_03.webp',
  '/assets/braaem/spider_04.webp',
  '/assets/braaem/spider_05.webp',
  '/assets/braaem/spider_06.webp',
  '/assets/braaem/musa_01.webp',
  '/assets/braaem/musa_02.webp',
  '/assets/braaem/musa_03.webp',
  '/assets/braaem/musa_04.webp',
  '/assets/braaem/musa_05.webp',
  '/assets/braaem/musa_06.webp',
  '/assets/braaem/musa_07.webp',
  '/assets/braaem/donkey_01.webp',
  '/assets/braaem/donkey_02.webp',
  '/assets/braaem/donkey_03.webp',
  '/assets/braaem/donkey_04.webp',
  '/assets/braaem/donkey_05.webp',
  '/assets/braaem/donkey_06.webp',
  '/assets/braaem/donkey_07.webp',
  '/assets/braaem/horses_01.webp',
  '/assets/braaem/horses_02.webp',
  '/assets/braaem/horses_03.webp',
  '/assets/braaem/horses_04.webp',
  '/assets/braaem/horses_05.webp',
  '/assets/braaem/horses_06.webp',
  '/assets/braaem/horses_07.webp',
  '/assets/braaem/mosquito_01.webp',
  '/assets/braaem/mosquito_02.webp',
  '/assets/braaem/mosquito_03.webp',
  '/assets/braaem/mosquito_04.webp',
  '/assets/braaem/mosquito_05.webp',
  '/assets/braaem/mosquito_06.webp',
  '/assets/braaem/mosquito_07.webp',
  '/assets/braaem/mosquito_08.webp',
  '/assets/braaem/fly_01.webp',
  '/assets/braaem/fly_02.webp',
  '/assets/braaem/fly_03.webp',
  '/assets/braaem/fly_04.webp',
  '/assets/braaem/fly_05.webp',
  '/assets/braaem/fly_06.webp',
  '/assets/braaem/fly_07.webp',
  '/assets/braaem/fly_08.webp',
  '/assets/braaem/camel_ship_01.webp',
  '/assets/braaem/camel_ship_02.webp',
  '/assets/braaem/camel_ship_03.webp',
  '/assets/braaem/camel_ship_04.webp',
  '/assets/braaem/camel_ship_05.webp',
  '/assets/braaem/camel_ship_06.webp',
  '/assets/braaem/camel_ship_07.webp',
  '/assets/braaem/ram_01.webp',
  '/assets/braaem/ram_02.webp',
  '/assets/braaem/ram_03.webp',
  '/assets/braaem/ram_04.webp',
  '/assets/braaem/ram_05.webp',
  '/assets/braaem/ram_06.webp',
  '/assets/braaem/ram_07.webp',
  '/assets/braaem/ram_08.webp',
  '/assets/braaem/locusts_01.webp',
  '/assets/braaem/locusts_02.webp',
  '/assets/braaem/locusts_03.webp',
  '/assets/braaem/locusts_04.webp',
  '/assets/braaem/locusts_05.webp',
  '/assets/braaem/locusts_06.webp',
  '/assets/braaem/locusts_07.webp',
  '/assets/braaem/locusts_08.webp',
  '/assets/braaem/locusts_09.webp',
  '/assets/braaem/locusts_10.webp',
  '/assets/braaem/locusts_11.webp',
  '/assets/braaem/locusts_12.webp',
  '/assets/braaem/manna_01.webp',
  '/assets/braaem/manna_02.webp',
  '/assets/braaem/manna_03.webp',
  '/assets/braaem/manna_04.webp',
  '/assets/braaem/manna_05.webp',
  '/assets/braaem/manna_06.webp',
  '/assets/braaem/manna_07.webp',
  '/assets/braaem/manna_08.webp',
  '/assets/braaem/manna_09.webp',
  '/assets/braaem/manna_10.webp',
  '/assets/braaem/manna_11.webp',
  '/assets/braaem/manna_12.webp',
];

function isBrowserSaveDataActive(): boolean {
  if (typeof navigator === 'undefined') return false;
  const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
  return Boolean(conn?.saveData);
}

/** Returns whether the user explicitly toggled Data Saver ON inside Al-Zahid. */
export function getUserDataSaverPref(): boolean {
  try {
    return localStorage.getItem(DATA_SAVER_PREF_KEY) === 'true';
  } catch {
    return false;
  }
}

/** Returns true if either the user turned on Data Saver OR the browser signals Save-Data. */
export function isDataSaverEnabled(): boolean {
  return getUserDataSaverPref() || isBrowserSaveDataActive();
}

export function setDataSaverEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(DATA_SAVER_PREF_KEY, enabled ? 'true' : 'false');
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(DATA_SAVER_EVENT, { detail: { enabled } }));
    }
  } catch {
    // ignore storage errors
  }
}

export function subscribeDataSaver(cb: (enabled: boolean) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => cb(getUserDataSaverPref());
  window.addEventListener(DATA_SAVER_EVENT, handler);
  return () => window.removeEventListener(DATA_SAVER_EVENT, handler);
}

export function formatStorageSize(bytes: number, isAr: boolean): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return isAr ? '٠ م.ب' : '0 MB';
  }
  const kb = bytes / 1024;
  if (kb < 1024) {
    return isAr ? `${Math.max(1, Math.round(kb))} ك.ب` : `${Math.max(1, Math.round(kb))} KB`;
  }
  const mb = kb / 1024;
  if (mb < 10) {
    return isAr ? `${mb.toFixed(1)} م.ب` : `${mb.toFixed(1)} MB`;
  }
  return isAr ? `${Math.round(mb)} م.ب` : `${Math.round(mb)} MB`;
}

async function measureBucket(bucketName: string): Promise<{ count: number; bytes: number }> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return { count: 0, bytes: 0 };
  }
  try {
    const existingKeys = await window.caches.keys();
    if (!existingKeys.includes(bucketName)) {
      return { count: 0, bytes: 0 };
    }
    const cache = await window.caches.open(bucketName);
    const reqs = await cache.keys();
    if (reqs.length === 0) return { count: 0, bytes: 0 };

    let totalBytes = 0;
    // Measure in small batches so mobile UI stays silky smooth
    const BATCH = 16;
    for (let i = 0; i < reqs.length; i += BATCH) {
      const slice = reqs.slice(i, i + BATCH);
      const sizes = await Promise.all(
        slice.map(async (req) => {
          try {
            const res = await cache.match(req);
            if (!res) return 0;
            const headerLen = Number(res.headers.get('content-length') || 0);
            if (headerLen > 0) return headerLen;
            // Opaque cross-origin responses have size 0 via blob; use conservative estimate
            if (res.type === 'opaque') return 65_000;
            const blob = await res.clone().blob();
            return blob.size || 0;
          } catch {
            return 0;
          }
        })
      );
      for (const s of sizes) totalBytes += s;
    }

    return { count: reqs.length, bytes: totalBytes };
  } catch {
    return { count: 0, bytes: 0 };
  }
}

export async function getOfflineStorageBreakdown(): Promise<OfflineStorageBreakdown> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return {
      supported: false,
      totalBytes: 0,
      totalCount: 0,
      categories: STORAGE_CATEGORIES_META.map((m) => ({ ...m, count: 0, bytes: 0 })),
    };
  }

  const categories: StorageCategoryInfo[] = await Promise.all(
    STORAGE_CATEGORIES_META.map(async (meta) => {
      const stats = await Promise.all(meta.buckets.map((b) => measureBucket(b)));
      const count = stats.reduce((sum, s) => sum + s.count, 0);
      const bytes = stats.reduce((sum, s) => sum + s.bytes, 0);
      return { ...meta, count, bytes };
    })
  );

  const totalBytes = categories.reduce((sum, c) => sum + c.bytes, 0);
  const totalCount = categories.reduce((sum, c) => sum + c.count, 0);

  return {
    supported: true,
    totalBytes,
    totalCount,
    categories,
  };
}

export async function clearStorageCategory(categoryId: StorageCategoryId): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) return false;
  const meta = STORAGE_CATEGORIES_META.find((c) => c.id === categoryId);
  if (!meta) return false;

  try {
    let deletedAny = false;
    for (const bucket of meta.buckets) {
      const ok = await window.caches.delete(bucket);
      if (ok) deletedAny = true;
    }

    // Keep Quran offline summary stats in sync if Quran text or audio was cleared
    if (categoryId === 'quran_data') {
      try {
        const raw = localStorage.getItem('zahed_quran_offline_stats_v1');
        if (raw) {
          const parsed = JSON.parse(raw);
          localStorage.setItem(
            'zahed_quran_offline_stats_v1',
            JSON.stringify({ ...parsed, surahs: [], tafsirCount: 0 })
          );
        }
      } catch {
        // ignore
      }
      window.dispatchEvent(new CustomEvent('zahed-quran-offline-updated'));
    } else if (categoryId === 'audio') {
      try {
        const raw = localStorage.getItem('zahed_quran_offline_stats_v1');
        if (raw) {
          const parsed = JSON.parse(raw);
          localStorage.setItem(
            'zahed_quran_offline_stats_v1',
            JSON.stringify({ ...parsed, audioCount: 0 })
          );
        }
      } catch {
        // ignore
      }
      window.dispatchEvent(new CustomEvent('zahed-quran-offline-updated'));
    }

    window.dispatchEvent(new CustomEvent(STORAGE_UPDATED_EVENT, { detail: { categoryId } }));
    return deletedAny;
  } catch {
    return false;
  }
}

export async function getKidsOfflinePackStatus(): Promise<KidsOfflinePackStatus> {
  const total = KIDS_OFFLINE_ASSET_URLS.length;
  if (typeof window === 'undefined' || !('caches' in window)) {
    return { supported: false, cached: 0, total, bytes: 0, isComplete: false };
  }
  try {
    const cache = await window.caches.open(KIDS_MEDIA_CACHE_NAME);
    let cached = 0;
    let bytes = 0;
    await Promise.all(
      KIDS_OFFLINE_ASSET_URLS.map(async (url) => {
        const match = await cache.match(url);
        if (match) {
          cached += 1;
          const headerLen = Number(match.headers.get('content-length') || 0);
          if (headerLen > 0) {
            bytes += headerLen;
          } else {
            try {
              const b = await match.clone().blob();
              bytes += b.size;
            } catch {
              // ignore
            }
          }
        }
      })
    );
    return {
      supported: true,
      cached,
      total,
      bytes,
      isComplete: cached >= total,
    };
  } catch {
    return { supported: false, cached: 0, total, bytes: 0, isComplete: false };
  }
}

export async function downloadKidsOfflinePack(
  onProgress: (p: KidsOfflinePackProgress) => void,
  signal?: AbortSignal
): Promise<KidsOfflinePackStatus> {
  const total = KIDS_OFFLINE_ASSET_URLS.length;
  if (typeof window === 'undefined' || !('caches' in window)) {
    return { supported: false, cached: 0, total, bytes: 0, isComplete: false };
  }

  const cache = await window.caches.open(KIDS_MEDIA_CACHE_NAME);
  let completed = 0;
  let bytesDownloaded = 0;

  // First count already-cached URLs so re-running only fetches missing assets
  const missing: string[] = [];
  for (const url of KIDS_OFFLINE_ASSET_URLS) {
    const existing = await cache.match(url);
    if (existing) {
      completed += 1;
      const len = Number(existing.headers.get('content-length') || 0);
      bytesDownloaded += len;
    } else {
      missing.push(url);
    }
  }

  onProgress({
    completed,
    total,
    bytesDownloaded,
    percent: Math.round((completed / total) * 100),
    done: missing.length === 0,
  });

  if (missing.length === 0) {
    window.dispatchEvent(new CustomEvent(STORAGE_UPDATED_EVENT, { detail: { categoryId: 'kids_stories' } }));
    return getKidsOfflinePackStatus();
  }

  // Concurrency 4 so all ~2.7 MB finish in ~2 seconds on Wi-Fi without stalling the UI
  const CONCURRENCY = 4;
  let cursor = 0;
  let cancelled = false;

  const worker = async () => {
    while (cursor < missing.length) {
      if (signal?.aborted) {
        cancelled = true;
        return;
      }
      const idx = cursor++;
      const url = missing[idx];
      try {
        const res = await fetch(url, { signal, cache: 'force-cache' });
        if (res.ok) {
          const blob = await res.blob();
          const stored = new Response(blob, {
            headers: {
              'Content-Type': blob.type || (url.endsWith('.webp') ? 'image/webp' : 'image/jpeg'),
              'Content-Length': String(blob.size),
            },
          });
          await cache.put(url, stored);
          bytesDownloaded += blob.size;
        }
      } catch (err: unknown) {
        if ((err as { name?: string })?.name === 'AbortError' || signal?.aborted) {
          cancelled = true;
          return;
        }
      }
      completed += 1;
      onProgress({
        completed,
        total,
        bytesDownloaded,
        percent: Math.min(99, Math.round((completed / total) * 100)),
        done: false,
      });
    }
  };

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, missing.length) }, () => worker()));

  const finalStatus = await getKidsOfflinePackStatus();
  onProgress({
    completed: finalStatus.cached,
    total: finalStatus.total,
    bytesDownloaded: finalStatus.bytes || bytesDownloaded,
    percent: cancelled ? Math.round((finalStatus.cached / finalStatus.total) * 100) : 100,
    done: !cancelled && finalStatus.isComplete,
    cancelled,
  });

  window.dispatchEvent(new CustomEvent(STORAGE_UPDATED_EVENT, { detail: { categoryId: 'kids_stories' } }));
  return finalStatus;
}

// ============================================================================
// 4. 1-TAP TRAVEL & FLIGHT OFFLINE MODE (Juz Amma + Adhkar + Kids Stories)
// ============================================================================

export const TRAVEL_MODE_READY_KEY = 'zahed_travel_mode_ready_v1';

export interface TravelModeStatus {
  juzAmmaReady: boolean;
  kidsStoriesReady: boolean;
  adhkarReady: boolean;
  isFullyReady: boolean;
  totalBytes: number;
}

export interface TravelModeProgress {
  percent: number;
  stageAr: string;
  stageEn: string;
  bytesDownloaded: number;
  done: boolean;
  cancelled?: boolean;
}

export async function getTravelModeStatus(): Promise<TravelModeStatus> {
  const kids = await getKidsOfflinePackStatus();
  let juzAmmaReady = false;
  let quranBytes = 0;

  try {
    const raw = localStorage.getItem('zahed_quran_offline_stats_v1');
    if (raw) {
      const parsed = JSON.parse(raw) as { surahs?: number[] };
      const savedSet = new Set(Array.isArray(parsed.surahs) ? parsed.surahs : []);
      let countJuzAmma = 0;
      for (let s = 78; s <= 114; s += 1) {
        if (savedSet.has(s)) countJuzAmma += 1;
      }
      juzAmmaReady = countJuzAmma >= 35;
    }
    const qStat = await measureBucket('zahed-quran-data-v1');
    quranBytes = qStat.bytes;
  } catch {
    // ignore
  }

  const isFullyReady = juzAmmaReady && kids.isComplete;
  return {
    juzAmmaReady,
    kidsStoriesReady: kids.isComplete,
    adhkarReady: true, // Morning & evening adhkar are bundled natively offline
    isFullyReady,
    totalBytes: kids.bytes + quranBytes,
  };
}

export async function downloadTravelOfflinePack(
  onProgress: (p: TravelModeProgress) => void,
  signal?: AbortSignal
): Promise<TravelModeStatus> {
  let quranBytes = 0;
  let kidsBytes = 0;

  // Stage 1: Juz Amma (Surahs 78..114) Uthmani text + Tafsir Muyassar (lightweight ~140 KB!)
  onProgress({
    percent: 5,
    stageAr: 'جارٍ حفظ جزء عمّ كاملاً بالتفسير الميسّر...',
    stageEn: 'Saving Juz Amma (Surahs 78–114) + Tafsir...',
    bytesDownloaded: 0,
    done: false,
  });

  try {
    const { downloadQuranOfflineBundle, loadQuranScriptPref } = await import('./quranOfflineService');
    await downloadQuranOfflineBundle(
      {
        scriptId: loadQuranScriptPref(),
        tafsirId: 'muyassar',
        fromSurah: 78,
        toSurah: 114,
        includeAudio: false,
        reciterId: 'ar.husary',
      },
      (qp) => {
        quranBytes = qp.bytesDownloaded;
        onProgress({
          percent: Math.max(5, Math.min(48, Math.round(qp.percent * 0.45) + 3)),
          stageAr: qp.stageLabelAr,
          stageEn: qp.stageLabelEn,
          bytesDownloaded: quranBytes,
          done: false,
          cancelled: qp.cancelled,
        });
      },
      signal
    );
  } catch {
    // Continue to kids pack even if a network hiccup happens on Juz Amma
  }

  if (signal?.aborted) {
    const status = await getTravelModeStatus();
    onProgress({
      percent: 48,
      stageAr: 'تم إيقاف تجهيز وضع السفر — ما تم حفظه محفوظ على جهازك.',
      stageEn: 'Travel pack stopped — downloaded items remain saved.',
      bytesDownloaded: quranBytes,
      done: false,
      cancelled: true,
    });
    return status;
  }

  // Stage 2: All Kids Stories Illustrated Artwork (~3.2 MB)
  onProgress({
    percent: 52,
    stageAr: 'جارٍ حفظ حواديت براعم الزاهد المصوّرة...',
    stageEn: 'Saving Al-Zahid Buds illustrated stories...',
    bytesDownloaded: quranBytes,
    done: false,
  });

  await downloadKidsOfflinePack((kp) => {
    kidsBytes = kp.bytesDownloaded;
    onProgress({
      percent: Math.min(99, 50 + Math.round(kp.percent * 0.49)),
      stageAr: `جارٍ حفظ حواديت الأطفال (${kp.completed}/${kp.total})...`,
      stageEn: `Saving kids story art (${kp.completed}/${kp.total})...`,
      bytesDownloaded: quranBytes + kidsBytes,
      done: false,
      cancelled: kp.cancelled,
    });
  }, signal);

  const finalStatus = await getTravelModeStatus();
  if (finalStatus.isFullyReady) {
    try {
      localStorage.setItem(TRAVEL_MODE_READY_KEY, String(Date.now()));
    } catch {
      // ignore
    }
  }

  onProgress({
    percent: signal?.aborted ? 75 : 100,
    stageAr: finalStatus.isFullyReady
      ? 'وضع السفر والطيران جاهز ١٠٠٪ — أذكار + جزء عمّ + حواديت الأطفال بدون إنترنت!'
      : 'تم حفظ أغلب حزمة السفر على جهازك.',
    stageEn: finalStatus.isFullyReady
      ? 'Travel & Flight Mode 100% ready offline!'
      : 'Travel pack partially cached.',
    bytesDownloaded: finalStatus.totalBytes || quranBytes + kidsBytes,
    done: !signal?.aborted,
    cancelled: signal?.aborted,
  });

  window.dispatchEvent(new CustomEvent(STORAGE_UPDATED_EVENT, { detail: { categoryId: 'travel_mode' } }));
  return finalStatus;
}

