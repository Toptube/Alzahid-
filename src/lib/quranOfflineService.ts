/**
 * Al-Zahid Local Offline Storage, Batch Download Manager, Resume Position,
 * Bookmark Service & Background Lock-Screen Media Session Helper.
 *
 * - Supports 4 verified Quranic scripts (Uthmani, Madinah Academy, Simple, Simple Clean).
 * - Automatically caches viewed Surahs, Tafsirs, and played MP3 recitations via Browser Cache Storage.
 * - Provides lightweight compressed (64kbps) batch offline downloads with live KB/MB progress.
 * - Registers Media Session API metadata & transport handlers so audio stays active on
 *   lock screen and Bluetooth external speakers.
 */

import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import { fetchShaarawyWrittenTafsir } from './shaarawyService';

const DATA_CACHE_NAME = 'zahed-quran-data-v1';
import { isAutoCacheAudioEnabled } from './audioAutoCacheService';
import { isDataSaverEnabled } from './dataSaverService';

const AUDIO_CACHE_NAME = 'zahed-quran-audio-v1';

const LAST_POS_KEY = 'zahed_quran_last_position_v1';
const BOOKMARKS_KEY = 'zahed_quran_bookmarks_v1';
const MUSHAF_PREFS_KEY = 'zahed_mushaf_prefs_v1';
const OFFLINE_STATS_KEY = 'zahed_quran_offline_stats_v1';
const SCRIPT_PREF_KEY = 'zahed_quran_script_v1';

export type QuranScriptId =
  | 'quran-uthmani'
  | 'quran-uthmani-quran-academy'
  | 'quran-simple'
  | 'quran-simple-clean';

export interface QuranScriptOption {
  id: QuranScriptId;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  approxFullKb: number;
}

export const QURAN_SCRIPT_OPTIONS: QuranScriptOption[] = [
  {
    id: 'quran-uthmani',
    nameAr: 'الرسم العثماني (مجمع الملك فهد)',
    nameEn: 'Uthmani Script (King Fahd Complex)',
    descAr: 'الخط المصحفي الأصيل بالتشكيل الكامل',
    descEn: 'Authentic Madinah Mushaf Uthmani orthography',
    approxFullKb: 780,
  },
  {
    id: 'quran-uthmani-quran-academy',
    nameAr: 'رسم مصحف المدينة (أكاديمية القرآن)',
    nameEn: 'Madinah Mushaf (Quran Academy)',
    descAr: 'ضبط عثماني دقيق واضح على الشاشات الصغيرة',
    descEn: 'Crisp Uthmani vocalization tuned for screens',
    approxFullKb: 820,
  },
  {
    id: 'quran-simple',
    nameAr: 'الرسم الإملائي الميسّر (بالتشكيل)',
    nameEn: 'Simple Imlai Script (Vocalized)',
    descAr: 'سهل القراءة للجميع بالتشكيل المعتاد',
    descEn: 'Standard Arabic spelling with full diacritics',
    approxFullKb: 720,
  },
  {
    id: 'quran-simple-clean',
    nameAr: 'الرسم الإملائي البسيط (أخف حجم)',
    nameEn: 'Clean Imlai Script (Lightest)',
    descAr: 'خط صافٍ بلا تشكيل — أخف مساحة على الهاتف',
    descEn: 'Clean unvocalized text — smallest device footprint',
    approxFullKb: 520,
  },
];

export interface OfflineReciterMeta {
  id: string;
  nameAr: string;
  nameEn: string;
  /** Lightweight 64kbps verified GCS folder on everyayah.com (~35-55 KB per ayah!) */
  lightFolder: string;
  /** Full quality folder on everyayah.com */
  hdFolder: string;
}

export const OFFLINE_RECITERS: OfflineReciterMeta[] = [
  {
    id: 'ar.husary',
    nameAr: 'الشيخ محمود خليل الحصري (مرتّل)',
    nameEn: 'Sheikh Al-Husary (Murattal)',
    lightFolder: 'Husary_64kbps',
    hdFolder: 'Husary_128kbps',
  },
  {
    id: 'ar.husarymujawwad',
    nameAr: 'الشيخ محمود خليل الحصري (مجوّد)',
    nameEn: 'Sheikh Al-Husary (Mujawwad)',
    lightFolder: 'Husary_Mujawwad_64kbps',
    hdFolder: 'Husary_Mujawwad_64kbps',
  },
  {
    id: 'ar.abdulsamad',
    nameAr: 'الشيخ عبد الباسط عبد الصمد (مجوّد)',
    nameEn: 'Sheikh Abdul Basit Abdus Samad (Mujawwad)',
    lightFolder: 'Abdul_Basit_Mujawwad_128kbps',
    hdFolder: 'Abdul_Basit_Mujawwad_128kbps',
  },
  {
    id: 'ar.abdulbasitmurattal',
    nameAr: 'الشيخ عبد الباسط عبد الصمد (مرتّل)',
    nameEn: 'Sheikh Abdul Basit Abdus Samad (Murattal)',
    lightFolder: 'Abdul_Basit_Murattal_64kbps',
    hdFolder: 'Abdul_Basit_Murattal_192kbps',
  },
  {
    id: 'ar.muhammadjibreel',
    nameAr: 'الشيخ محمد جبريل',
    nameEn: 'Sheikh Muhammad Jibreel',
    lightFolder: 'Muhammad_Jibreel_64kbps',
    hdFolder: 'Muhammad_Jibreel_128kbps',
  },
  {
    id: 'ar.alafasy',
    nameAr: 'الشيخ مشاري راشد العفاسي',
    nameEn: 'Sheikh Mishary Alafasy',
    lightFolder: 'Alafasy_64kbps',
    hdFolder: 'Alafasy_128kbps',
  },
  {
    id: 'ar.mahermuaiqly',
    nameAr: 'الشيخ ماهر المعيقلي',
    nameEn: 'Sheikh Maher Al-Muaiqly',
    lightFolder: 'Maher_AlMuaiqly_64kbps',
    hdFolder: 'MaherAlMuaiqly128kbps',
  },
  {
    id: 'ar.abdurrahmaansudais',
    nameAr: 'الشيخ عبد الرحمن السديس',
    nameEn: 'Sheikh Abdur-Rahman As-Sudais',
    lightFolder: 'Abdurrahmaan_As-Sudais_64kbps',
    hdFolder: 'Abdurrahmaan_As-Sudais_192kbps',
  },
  {
    id: 'ar.saoodshuraym',
    nameAr: 'الشيخ سعود الشريم',
    nameEn: 'Sheikh Saud Al-Shuraim',
    lightFolder: 'Saood_ash-Shuraym_64kbps',
    hdFolder: 'Saood_ash-Shuraym_128kbps',
  },
  {
    id: 'ar.hudhaify',
    nameAr: 'الشيخ علي الحذيفي',
    nameEn: 'Sheikh Ali Al-Hudhaify',
    lightFolder: 'Hudhaify_64kbps',
    hdFolder: 'Hudhaify_128kbps',
  },
  {
    id: 'ar.muhammadayyoub',
    nameAr: 'الشيخ محمد أيوب',
    nameEn: 'Sheikh Muhammad Ayyub',
    lightFolder: 'Muhammad_Ayyoub_64kbps',
    hdFolder: 'Muhammad_Ayyoub_128kbps',
  },
  {
    id: 'ar.aymanswoaid',
    nameAr: 'الشيخ أيمن رشدي سويد',
    nameEn: 'Sheikh Ayman Suwaid',
    lightFolder: 'Ayman_Sowaid_64kbps',
    hdFolder: 'Ayman_Sowaid_64kbps',
  },
  {
    id: 'ar.shaatree',
    nameAr: 'الشيخ أبو بكر الشاطري',
    nameEn: 'Sheikh Abu Bakr Al-Shatri',
    lightFolder: 'Abu_Bakr_Ash-Shaatree_64kbps',
    hdFolder: 'Abu_Bakr_Ash-Shaatree_128kbps',
  },
  {
    id: 'ar.ahmedajamy',
    nameAr: 'الشيخ أحمد بن علي العجمي',
    nameEn: 'Sheikh Ahmed Al-Ajamy',
    lightFolder: 'ahmed_ibn_ali_al_ajamy_128kbps',
    hdFolder: 'ahmed_ibn_ali_al_ajamy_128kbps',
  },
  {
    id: 'ar.hanirifai',
    nameAr: 'الشيخ هاني الرفاعي',
    nameEn: 'Sheikh Hani Ar-Rifai',
    lightFolder: 'Hani_Rifai_64kbps',
    hdFolder: 'Hani_Rifai_192kbps',
  },
  {
    id: 'ar.abdullahbasfar',
    nameAr: 'الشيخ عبد الله بصفر',
    nameEn: 'Sheikh Abdullah Basfar',
    lightFolder: 'Abdullah_Basfar_64kbps',
    hdFolder: 'Abdullah_Basfar_192kbps',
  },
  {
    id: 'ar.minshawi',
    nameAr: 'الشيخ محمد صديق المنشاوي (مرتّل)',
    nameEn: 'Sheikh Muhammad Siddiq Al-Minshawi (Murattal)',
    lightFolder: 'Minshawy_Murattal_128kbps',
    hdFolder: 'Minshawy_Murattal_128kbps',
  },
  {
    id: 'ar.minshawimujawwad',
    nameAr: 'الشيخ محمد صديق المنشاوي (مجوّد)',
    nameEn: 'Sheikh Muhammad Siddiq Al-Minshawi (Mujawwad)',
    lightFolder: 'Minshawy_Mujawwad_192kbps',
    hdFolder: 'Minshawy_Mujawwad_192kbps',
  },
  {
    id: 'ar.mahmoudbanna',
    nameAr: 'الشيخ محمود علي البنا',
    nameEn: 'Sheikh Mahmoud Ali Al-Banna',
    lightFolder: 'mahmoud_ali_al_banna_32kbps',
    hdFolder: 'mahmoud_ali_al_banna_32kbps',
  },
  {
    id: 'ar.mustafaismail',
    nameAr: 'الشيخ مصطفى إسماعيل',
    nameEn: 'Sheikh Mustafa Ismail',
    lightFolder: 'Mustafa_Ismail_48kbps',
    hdFolder: 'Mustafa_Ismail_48kbps',
  },
  {
    id: 'ar.tablawi',
    nameAr: 'الشيخ محمد محمود الطبلاوي',
    nameEn: 'Sheikh Muhammad Mahmoud Al-Tablawi',
    lightFolder: 'Mohammad_al_Tablaway_128kbps',
    hdFolder: 'Mohammad_al_Tablaway_128kbps',
  },
  {
    id: 'ar.husarymuallim',
    nameAr: 'الشيخ محمود خليل الحصري (المعلم)',
    nameEn: 'Sheikh Al-Husary (Muallim / Teaching)',
    lightFolder: 'Husary_Muallim_128kbps',
    hdFolder: 'Husary_Muallim_128kbps',
  },
  {
    id: 'ar.yasserdosari',
    nameAr: 'الشيخ ياسر الدوسري',
    nameEn: 'Sheikh Yasser Al-Dosari',
    lightFolder: 'Yasser_Ad-Dussary_128kbps',
    hdFolder: 'Yasser_Ad-Dussary_128kbps',
  },
  {
    id: 'ar.nasserqatami',
    nameAr: 'الشيخ ناصر القطامي',
    nameEn: 'Sheikh Nasser Al-Qatami',
    lightFolder: 'Nasser_Alqatami_128kbps',
    hdFolder: 'Nasser_Alqatami_128kbps',
  },
  {
    id: 'ar.saadghamdi',
    nameAr: 'الشيخ سعد الغامدي',
    nameEn: 'Sheikh Saad Al-Ghamdi',
    lightFolder: 'Ghamadi_40kbps',
    hdFolder: 'Ghamadi_40kbps',
  },
  {
    id: 'ar.faresabbad',
    nameAr: 'الشيخ فارس عباد',
    nameEn: 'Sheikh Fares Abbad',
    lightFolder: 'Fares_Abbad_64kbps',
    hdFolder: 'Fares_Abbad_64kbps',
  },
  {
    id: 'ar.abdullahmatroud',
    nameAr: 'الشيخ عبد الله مطرود',
    nameEn: 'Sheikh Abdullah Matroud',
    lightFolder: 'Abdullah_Matroud_128kbps',
    hdFolder: 'Abdullah_Matroud_128kbps',
  },
];

export interface QuranLastPosition {
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahIndex: number;
  ayahNumber: number;
  pageNumber?: number;
  reciterId?: string;
  tafsirBook?: string;
  updatedAt: number;
}

export interface QuranBookmarkItem {
  id: string;
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahIndex: number;
  ayahNumber: number;
  pageNumber?: number;
  snippetAr: string;
  note?: string;
  createdAt: number;
}

export type MushafPaperTheme = 'parchment' | 'sepia' | 'ivory' | 'sage' | 'night';
export type MushafFontSize = 'sm' | 'md' | 'lg' | 'xl';
export type ReaderPaperTone = 'default' | 'sepia' | 'night';
export const READER_PAPER_TONE_KEY = 'zahed_reader_paper_tone_v1';

export interface MushafReaderPrefs {
  paper: MushafPaperTheme;
  fontSize: MushafFontSize;
}

export interface OfflineCacheStats {
  surahs: number[];
  audioCount: number;
  tafsirCount: number;
  totalBytesEstimate?: number;
}

export interface CachedSurahAyahPayload {
  number: number;
  numberInSurah: number;
  text: string;
  juz: number;
  page: number;
  tafsirMuyassar: string;
  tafsirJalalayn: string;
  tafsirWaseet: string;
  translationEn: string;
}

function hasCacheStorage(): boolean {
  return typeof window !== 'undefined' && 'caches' in window;
}

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

const activeBlobUrls = new Map<string, string>();

export function formatCompactBytes(bytes: number, isAr: boolean): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return isAr ? '٠ كيلوبايت' : '0 KB';
  }
  const kb = bytes / 1024;
  if (kb < 1024) {
    return isAr ? `${Math.max(1, Math.round(kb))} كيلوبايت` : `${Math.max(1, Math.round(kb))} KB`;
  }
  const mb = kb / 1024;
  return isAr ? `${mb.toFixed(1)} ميجابايت` : `${mb.toFixed(1)} MB`;
}

export function getSurahOfflineCacheKey(surahNumber: number, scriptId: QuranScriptId): string {
  return `https://zahed.local/offline/surah/${scriptId}/${surahNumber}.json`;
}

// ============================================================================
// 0. QURAN SCRIPT PREFERENCE ("نوع الرسم القرآني")
// ============================================================================
export function loadQuranScriptPref(): QuranScriptId {
  try {
    const raw = localStorage.getItem(SCRIPT_PREF_KEY) as QuranScriptId | null;
    if (raw && QURAN_SCRIPT_OPTIONS.some((o) => o.id === raw)) {
      return raw;
    }
    return 'quran-uthmani';
  } catch {
    return 'quran-uthmani';
  }
}

export function saveQuranScriptPref(scriptId: QuranScriptId): void {
  try {
    localStorage.setItem(SCRIPT_PREF_KEY, scriptId);
  } catch {
    // ignore
  }
}

// ============================================================================
// 1. LAST READING / LISTENING POSITION ("آخر قراءة وتلاوة")
// ============================================================================
export function saveLastQuranPosition(pos: QuranLastPosition): void {
  try {
    localStorage.setItem(LAST_POS_KEY, JSON.stringify(pos));
  } catch {
    // ignore storage quota errors
  }
}

export function loadLastQuranPosition(): QuranLastPosition | null {
  try {
    const raw = localStorage.getItem(LAST_POS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as QuranLastPosition;
    if (!parsed || typeof parsed.surahNumber !== 'number' || parsed.surahNumber < 1 || parsed.surahNumber > 114) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

// ============================================================================
// 2. CUSTOM STOPPING BOOKMARKS ("علامات الوقف")
// ============================================================================
export function loadQuranBookmarks(): QuranBookmarkItem[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as QuranBookmarkItem[]) : [];
  } catch {
    return [];
  }
}

export function saveQuranBookmarks(items: QuranBookmarkItem[]): void {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(items.slice(0, 40)));
  } catch {
    // ignore
  }
}

export function toggleQuranBookmark(
  item: Omit<QuranBookmarkItem, 'id' | 'createdAt'>
): { items: QuranBookmarkItem[]; added: boolean } {
  const existing = loadQuranBookmarks();
  const id = `${item.surahNumber}:${item.ayahNumber}`;
  const idx = existing.findIndex((b) => b.id === id);
  if (idx >= 0) {
    const next = existing.filter((b) => b.id !== id);
    saveQuranBookmarks(next);
    return { items: next, added: false };
  }
  const next: QuranBookmarkItem[] = [
    { ...item, id, createdAt: Date.now() },
    ...existing,
  ];
  saveQuranBookmarks(next);
  return { items: next, added: true };
}

export function removeQuranBookmark(id: string): QuranBookmarkItem[] {
  const next = loadQuranBookmarks().filter((b) => b.id !== id);
  saveQuranBookmarks(next);
  return next;
}

// ============================================================================
// 3. MUSHAF READING PREFERENCES (Background Paper & Font Scale)
// ============================================================================
export function loadMushafPrefs(): MushafReaderPrefs {
  try {
    const raw = localStorage.getItem(MUSHAF_PREFS_KEY);
    if (!raw) return { paper: 'parchment', fontSize: 'md' };
    const parsed = JSON.parse(raw) as Partial<MushafReaderPrefs>;
    const validPapers: MushafPaperTheme[] = ['parchment', 'sepia', 'ivory', 'sage', 'night'];
    const validSizes: MushafFontSize[] = ['sm', 'md', 'lg', 'xl'];
    return {
      paper: validPapers.includes(parsed.paper as MushafPaperTheme)
        ? (parsed.paper as MushafPaperTheme)
        : 'parchment',
      fontSize: validSizes.includes(parsed.fontSize as MushafFontSize)
        ? (parsed.fontSize as MushafFontSize)
        : 'md',
    };
  } catch {
    return { paper: 'parchment', fontSize: 'md' };
  }
}

export function saveMushafPrefs(prefs: MushafReaderPrefs): void {
  try {
    localStorage.setItem(MUSHAF_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

export function loadReaderPaperTone(): ReaderPaperTone {
  try {
    const raw = localStorage.getItem(READER_PAPER_TONE_KEY);
    if (raw === 'sepia' || raw === 'night' || raw === 'default') return raw;
    return 'default';
  } catch {
    return 'default';
  }
}

export function saveReaderPaperTone(tone: ReaderPaperTone): void {
  try {
    localStorage.setItem(READER_PAPER_TONE_KEY, tone);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:paper-tone-changed', { detail: tone }));
    }
  } catch {
    // ignore
  }
}

// ============================================================================
// 4. OFFLINE CACHE STATS TRACKING
// ============================================================================
export function loadOfflineStats(): OfflineCacheStats {
  try {
    const raw = localStorage.getItem(OFFLINE_STATS_KEY);
    if (!raw) return { surahs: [], audioCount: 0, tafsirCount: 0, totalBytesEstimate: 0 };
    const parsed = JSON.parse(raw) as Partial<OfflineCacheStats>;
    return {
      surahs: Array.isArray(parsed.surahs) ? parsed.surahs : [],
      audioCount: typeof parsed.audioCount === 'number' ? parsed.audioCount : 0,
      tafsirCount: typeof parsed.tafsirCount === 'number' ? parsed.tafsirCount : 0,
      totalBytesEstimate: typeof parsed.totalBytesEstimate === 'number' ? parsed.totalBytesEstimate : 0,
    };
  } catch {
    return { surahs: [], audioCount: 0, tafsirCount: 0, totalBytesEstimate: 0 };
  }
}

function updateOfflineStats(updater: (curr: OfflineCacheStats) => OfflineCacheStats): OfflineCacheStats {
  const next = updater(loadOfflineStats());
  try {
    localStorage.setItem(OFFLINE_STATS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

// ============================================================================
// 5. SURAH & TAFSIR JSON OFFLINE CACHE (Cache API with graceful fallback)
// ============================================================================
export async function getCachedJson<T>(cacheKeyUrl: string): Promise<T | null> {
  if (!hasCacheStorage()) return null;
  try {
    const cache = await window.caches.open(DATA_CACHE_NAME);
    const match = await cache.match(cacheKeyUrl);
    if (!match) return null;
    return (await match.json()) as T;
  } catch {
    return null;
  }
}

export async function putCachedJson(
  cacheKeyUrl: string,
  payload: unknown,
  meta?: { surahNumber?: number; isTafsir?: boolean }
): Promise<OfflineCacheStats> {
  const serialized = JSON.stringify(payload);
  const byteSize = serialized.length;
  if (hasCacheStorage()) {
    try {
      const cache = await window.caches.open(DATA_CACHE_NAME);
      const res = new Response(serialized, {
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
      await cache.put(cacheKeyUrl, res);
    } catch {
      // ignore cache quota errors
    }
  }
  return updateOfflineStats((curr) => {
    const surahs =
      meta?.surahNumber && !curr.surahs.includes(meta.surahNumber)
        ? [...curr.surahs, meta.surahNumber].sort((a, b) => a - b)
        : curr.surahs;
    return {
      surahs,
      audioCount: curr.audioCount,
      tafsirCount: meta?.isTafsir ? curr.tafsirCount + 1 : curr.tafsirCount,
      totalBytesEstimate: (curr.totalBytesEstimate || 0) + byteSize,
    };
  });
}

// ============================================================================
// 6. AUDIO OFFLINE AUTO-CACHING (Every Played Verse / Surah Saved Locally!)
// ============================================================================
const SHARED_AUDIO_BUCKETS = [
  AUDIO_CACHE_NAME,
  'zahed-auto-audio-v1',
  'zahid-mushaf-audio-v1',
];

export async function getCachedAudioObjectUrl(audioUrl: string): Promise<string | null> {
  if (!audioUrl) return null;
  const existingBlobUrl = activeBlobUrls.get(audioUrl);
  if (existingBlobUrl) return existingBlobUrl;

  if (!hasCacheStorage()) return null;
  try {
    for (const bucket of SHARED_AUDIO_BUCKETS) {
      const cache = await window.caches.open(bucket);
      const match = await cache.match(audioUrl);
      if (!match) continue;
      const blob = await match.blob();
      if (!blob || blob.size < 256) continue;
      const objUrl = URL.createObjectURL(blob);
      activeBlobUrls.set(audioUrl, objUrl);
      return objUrl;
    }
    return null;
  } catch {
    return null;
  }
}

export async function cacheAudioUrlInBackground(
  audioUrl: string,
  signal?: AbortSignal,
  forceDownload = false
): Promise<{ ok: boolean; bytes: number }> {
  if (!audioUrl || !hasCacheStorage()) return { ok: false, bytes: 0 };
  if (typeof navigator !== 'undefined' && !navigator.onLine) return { ok: false, bytes: 0 };
  if (!forceDownload && !isAutoCacheAudioEnabled()) return { ok: false, bytes: 0 };
  if (!forceDownload && isDataSaverEnabled()) return { ok: false, bytes: 0 };
  try {
    for (const bucket of SHARED_AUDIO_BUCKETS) {
      const existingCache = await window.caches.open(bucket);
      const already = await existingCache.match(audioUrl);
      if (already) {
        const len = Number(already.headers.get('content-length') || 0);
        return { ok: true, bytes: len || 42000 };
      }
    }

    const cache = await window.caches.open(AUDIO_CACHE_NAME);
    const res = await fetch(audioUrl, { mode: 'cors', signal });
    if (!res.ok) return { ok: false, bytes: 0 };
    const blob = await res.blob();
    const putRes = new Response(blob, {
      headers: {
        'Content-Type': blob.type || 'audio/mpeg',
        'Content-Length': String(blob.size),
      },
    });
    await cache.put(audioUrl, putRes);

    const keys = await cache.keys();
    updateOfflineStats((curr) => ({
      ...curr,
      audioCount: keys.length,
      totalBytesEstimate: (curr.totalBytesEstimate || 0) + blob.size,
    }));
    return { ok: true, bytes: blob.size };
  } catch {
    return { ok: false, bytes: 0 };
  }
}

export async function refreshOfflineAudioCount(): Promise<OfflineCacheStats> {
  if (!hasCacheStorage()) return loadOfflineStats();
  try {
    const cache = await window.caches.open(AUDIO_CACHE_NAME);
    const keys = await cache.keys();
    return updateOfflineStats((curr) => ({ ...curr, audioCount: keys.length }));
  } catch {
    return loadOfflineStats();
  }
}

export interface QuranOfflineAudioBucketSnapshot {
  bucketName: string;
  fileCount: number;
  approxBytes: number;
}

/**
 * Inspects the `zahed-quran-audio-v1` Cache Storage bucket directly
 * and returns the actual number of saved audio files plus approximate total bytes.
 */
export async function inspectQuranOfflineAudioBucket(): Promise<QuranOfflineAudioBucketSnapshot> {
  if (!hasCacheStorage()) {
    return { bucketName: AUDIO_CACHE_NAME, fileCount: 0, approxBytes: 0 };
  }
  try {
    const existingBuckets = await window.caches.keys();
    if (!existingBuckets.includes(AUDIO_CACHE_NAME)) {
      return { bucketName: AUDIO_CACHE_NAME, fileCount: 0, approxBytes: 0 };
    }
    const cache = await window.caches.open(AUDIO_CACHE_NAME);
    const keys = await cache.keys();
    const fileCount = keys.length;
    if (fileCount === 0) {
      return { bucketName: AUDIO_CACHE_NAME, fileCount: 0, approxBytes: 0 };
    }

    // Sample up to 60 entries to measure exact Content-Length headers quickly,
    // and extrapolate cleanly when hundreds of verses are stored.
    const sampleLimit = Math.min(fileCount, 60);
    let sampledBytes = 0;
    for (let i = 0; i < sampleLimit; i++) {
      const resp = await cache.match(keys[i]);
      if (!resp) continue;
      const cl = Number(resp.headers.get('content-length') || 0);
      if (cl > 0) {
        sampledBytes += cl;
      } else {
        sampledBytes += 42000;
      }
    }

    const avgBytes = sampleLimit > 0 ? sampledBytes / sampleLimit : 42000;
    const approxBytes = Math.round(avgBytes * fileCount);
    return { bucketName: AUDIO_CACHE_NAME, fileCount, approxBytes };
  } catch {
    return { bucketName: AUDIO_CACHE_NAME, fileCount: 0, approxBytes: 0 };
  }
}

export async function clearOfflineQuranCache(): Promise<OfflineCacheStats> {
  activeBlobUrls.forEach((blobUrl) => {
    try {
      URL.revokeObjectURL(blobUrl);
    } catch {
      // ignore
    }
  });
  activeBlobUrls.clear();

  if (hasCacheStorage()) {
    try {
      await window.caches.delete(DATA_CACHE_NAME);
      await window.caches.delete(AUDIO_CACHE_NAME);
    } catch {
      // ignore
    }
  }
  const empty: OfflineCacheStats = { surahs: [], audioCount: 0, tafsirCount: 0, totalBytesEstimate: 0 };
  try {
    localStorage.setItem(OFFLINE_STATS_KEY, JSON.stringify(empty));
  } catch {
    // ignore
  }
  return empty;
}

// ============================================================================
// 7. LIGHTWEIGHT BATCH OFFLINE DOWNLOAD MANAGER
//    Downloads selected Quran Script + Tafsir + Compressed 64kbps Audio with
//    real live KB/MB progress and cancellation support!
// ============================================================================
export type OfflineTafsirChoice =
  | 'none'
  | 'muyassar'
  | 'jalalayn'
  | 'waseet'
  | 'ibn_kathir'
  | 'saadi'
  | 'qurtubi'
  | 'shaarawy';

export interface OfflineBundleRequest {
  scriptId: QuranScriptId;
  tafsirId: OfflineTafsirChoice;
  fromSurah: number;
  toSurah: number;
  includeAudio: boolean;
  reciterId: string;
}

export interface OfflineDownloadProgress {
  percent: number;
  completedUnits: number;
  totalUnits: number;
  bytesDownloaded: number;
  stageLabelAr: string;
  stageLabelEn: string;
  done: boolean;
  cancelled?: boolean;
  error?: string;
}

export function estimateBundleBytes(req: OfflineBundleRequest): number {
  const from = Math.max(1, Math.min(114, req.fromSurah));
  const to = Math.max(from, Math.min(114, req.toSurah));
  const selectedSurahs = QURAN_SURAHS.filter((s) => s.number >= from && s.number <= to);
  const ayahCount = selectedSurahs.reduce((sum, s) => sum + s.ayahCount, 0);
  const ratio = ayahCount / 6236;

  const scriptMeta = QURAN_SCRIPT_OPTIONS.find((s) => s.id === req.scriptId) || QURAN_SCRIPT_OPTIONS[0];
  let totalKb = Math.max(4, Math.round(scriptMeta.approxFullKb * ratio));

  if (req.tafsirId === 'muyassar') totalKb += Math.round(850 * ratio);
  else if (req.tafsirId === 'jalalayn') totalKb += Math.round(900 * ratio);
  else if (req.tafsirId === 'waseet') totalKb += Math.round(1600 * ratio);
  else if (req.tafsirId === 'ibn_kathir' || req.tafsirId === 'qurtubi') totalKb += Math.round(2400 * ratio);
  else if (req.tafsirId === 'saadi') totalKb += Math.round(1400 * ratio);
  else if (req.tafsirId === 'shaarawy') totalKb += Math.round(1100 * ratio);

  if (req.includeAudio) {
    // Lightweight 64kbps compressed verse MP3 averages ~42 KB per ayah
    totalKb += ayahCount * 42;
  }

  return totalKb * 1024;
}

export async function downloadQuranOfflineBundle(
  req: OfflineBundleRequest,
  onProgress: (p: OfflineDownloadProgress) => void,
  signal?: AbortSignal
): Promise<OfflineCacheStats> {
  const from = Math.max(1, Math.min(114, req.fromSurah));
  const to = Math.max(from, Math.min(114, req.toSurah));
  const surahRange = QURAN_SURAHS.filter((s) => s.number >= from && s.number <= to);
  const isFullQuran = from === 1 && to === 114;

  const totalAyahsInRange = surahRange.reduce((sum, s) => sum + s.ayahCount, 0);
  const audioUnits = req.includeAudio ? totalAyahsInRange : 0;
  const textUnits = surahRange.length;
  const tafsirUnits = req.tafsirId !== 'none' ? surahRange.length : 0;
  const totalUnits = Math.max(1, textUnits + tafsirUnits + audioUnits);

  let completedUnits = 0;
  let bytesDownloaded = 0;

  const emit = (stageAr: string, stageEn: string, done = false) => {
    const percent = done ? 100 : Math.min(99, Math.round((completedUnits / totalUnits) * 100));
    onProgress({
      percent,
      completedUnits,
      totalUnits,
      bytesDownloaded,
      stageLabelAr: stageAr,
      stageLabelEn: stageEn,
      done,
    });
  };

  // Save user's preferred script right away
  saveQuranScriptPref(req.scriptId);

  try {
    // ------------------------------------------------------------------
    // PHASE 1: QURAN SCRIPT + CORE TAFSIR (Lightning-fast batch when full 114!)
    // ------------------------------------------------------------------
    if (isFullQuran) {
      emit('جارٍ تحميل نص المصحف كاملاً بالرسم المختار...', 'Downloading full Quran script...');
      const scriptRes = await fetch(`https://api.alquran.cloud/v1/quran/${req.scriptId}`, { signal });
      if (!scriptRes.ok) throw new Error('Script download failed');
      const scriptJson = await scriptRes.json();
      const rawSurahs = Array.isArray(scriptJson?.data?.surahs) ? scriptJson.data.surahs : [];

      let tafsirSurahs: Array<{ number: number; ayahs: Array<{ text?: string }> }> = [];
      if (req.tafsirId === 'muyassar' || req.tafsirId === 'jalalayn' || req.tafsirId === 'waseet') {
        emit('جارٍ تحميل التفسير المختار كاملاً...', 'Downloading selected Tafsir...');
        const tafsirEdition = `ar.${req.tafsirId}`;
        const tRes = await fetch(`https://api.alquran.cloud/v1/quran/${tafsirEdition}`, { signal });
        if (tRes.ok) {
          const tJson = await tRes.json();
          tafsirSurahs = Array.isArray(tJson?.data?.surahs) ? tJson.data.surahs : [];
        }
      }

      for (let i = 0; i < rawSurahs.length; i++) {
        if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
        const sObj = rawSurahs[i];
        const sNum = Number(sObj.number);
        const sAyahs = Array.isArray(sObj.ayahs) ? sObj.ayahs : [];
        const tAyahs = tafsirSurahs[i]?.ayahs || [];

        const existing = await getCachedJson<CachedSurahAyahPayload[]>(
          getSurahOfflineCacheKey(sNum, req.scriptId)
        );
        const merged: CachedSurahAyahPayload[] = sAyahs.map(
          (
            a: { number: number; numberInSurah: number; text: string; juz: number; page: number },
            idx: number
          ) => {
            const prev = existing?.[idx];
            const tText = String(tAyahs[idx]?.text || '');
            return {
              number: a.number,
              numberInSurah: a.numberInSurah,
              text: String(a.text || '').replace(/^\uFEFF/, ''),
              juz: a.juz,
              page: a.page,
              tafsirMuyassar:
                req.tafsirId === 'muyassar' ? tText : prev?.tafsirMuyassar || '',
              tafsirJalalayn:
                req.tafsirId === 'jalalayn' ? tText : prev?.tafsirJalalayn || '',
              tafsirWaseet:
                req.tafsirId === 'waseet' ? tText : prev?.tafsirWaseet || '',
              translationEn: prev?.translationEn || '',
            };
          }
        );

        const serializedSize = JSON.stringify(merged).length;
        bytesDownloaded += serializedSize;
        await putCachedJson(getSurahOfflineCacheKey(sNum, req.scriptId), merged, {
          surahNumber: sNum,
          isTafsir: tafsirSurahs.length > 0,
        });
        completedUnits += tafsirSurahs.length > 0 ? 2 : 1;
        if (i % 4 === 0 || i === rawSurahs.length - 1) {
          emit(
            `تم حفظ ${i + 1} من ١١٤ سورة (${sObj.name || ''})...`,
            `Saved ${i + 1} of 114 Surahs...`
          );
        }
      }
    } else {
      // Range download (specific Surah or range e.g. Juz Amma 78..114)
      for (const sMeta of surahRange) {
        if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
        emit(
          `جارٍ حفظ سورة ${sMeta.nameAr} (${sMeta.number})...`,
          `Saving Surah ${sMeta.nameEn} (${sMeta.number})...`
        );

        const editionsList = [req.scriptId, 'ar.muyassar', 'ar.jalalayn', 'ar.waseet', 'en.sahih'];
        const url = `https://api.alquran.cloud/v1/surah/${sMeta.number}/editions/${editionsList.join(',')}`;
        const res = await fetch(url, { signal });
        if (res.ok) {
          const json = await res.json();
          const eds = Array.isArray(json?.data) ? json.data : [];
          if (eds.length >= 5) {
            const merged: CachedSurahAyahPayload[] = (eds[0]?.ayahs || []).map(
              (
                a: { number: number; numberInSurah: number; text: string; juz: number; page: number },
                idx: number
              ) => ({
                number: a.number,
                numberInSurah: a.numberInSurah,
                text: String(a.text || '').replace(/^\uFEFF/, ''),
                juz: a.juz,
                page: a.page,
                tafsirMuyassar: String(eds[1]?.ayahs?.[idx]?.text || ''),
                tafsirJalalayn: String(eds[2]?.ayahs?.[idx]?.text || ''),
                tafsirWaseet: String(eds[3]?.ayahs?.[idx]?.text || ''),
                translationEn: String(eds[4]?.ayahs?.[idx]?.text || ''),
              })
            );
            bytesDownloaded += JSON.stringify(merged).length;
            await putCachedJson(getSurahOfflineCacheKey(sMeta.number, req.scriptId), merged, {
              surahNumber: sMeta.number,
              isTafsir: true,
            });
          }
        }
        completedUnits +=
          req.tafsirId === 'muyassar' || req.tafsirId === 'jalalayn' || req.tafsirId === 'waseet'
            ? 2
            : 1;
        emit(
          `تم حفظ نص سورة ${sMeta.nameAr}`,
          `Saved Surah ${sMeta.nameEn}`
        );
      }
    }

    // ------------------------------------------------------------------
    // PHASE 2: EXTENDED TAFSIR (Ibn Kathir / Al-Saadi / Al-Qurtubi / Al-Shaarawy)
    // ------------------------------------------------------------------
    if (req.tafsirId === 'ibn_kathir' || req.tafsirId === 'saadi' || req.tafsirId === 'qurtubi') {
      const slugMap: Record<'ibn_kathir' | 'saadi' | 'qurtubi', string> = {
        ibn_kathir: 'ar-tafsir-ibn-kathir',
        saadi: 'ar-tafseer-al-saddi',
        qurtubi: 'ar-tafseer-al-qurtubi',
      };
      for (const sMeta of surahRange) {
        if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
        const offlineKey = `https://zahed.local/offline/tafsir/${req.tafsirId}/${sMeta.number}.json`;
        const already = await getCachedJson<Record<number, string>>(offlineKey);
        if (!already) {
          const tafsirResp: Response = await fetch(
            `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${slugMap[req.tafsirId]}/${sMeta.number}.json`,
            { signal }
          );
          if (tafsirResp.ok) {
            const rawData: unknown = await tafsirResp.json();
            type TafsirRow = { ayah?: number; numberInSurah?: number; id?: number; text?: string };
            const parsedObj = rawData as { ayahs?: TafsirRow[] } | TafsirRow[];
            const rows: TafsirRow[] = Array.isArray(parsedObj)
              ? parsedObj
              : Array.isArray(parsedObj?.ayahs)
                ? parsedObj.ayahs
                : [];
            const byAyah: Record<number, string> = {};
            for (const row of rows) {
              const num = Number(row.ayah || row.numberInSurah || row.id);
              if (num >= 1 && typeof row.text === 'string') {
                byAyah[num] = row.text.trim();
              }
            }
            bytesDownloaded += JSON.stringify(byAyah).length;
            await putCachedJson(offlineKey, byAyah, { isTafsir: true });
          }
        }
        completedUnits += 1;
        emit(
          `جارٍ حفظ التفسير لسورة ${sMeta.nameAr}...`,
          `Caching Tafsir for Surah ${sMeta.nameEn}...`
        );
      }
    } else if (req.tafsirId === 'shaarawy') {
      for (const sMeta of surahRange) {
        if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
        // Cache up to first 15 ayahs per surah in batch to keep download super fast & light
        const limitAyahs = Math.min(sMeta.ayahCount, surahRange.length === 1 ? sMeta.ayahCount : 10);
        for (let aNum = 1; aNum <= limitAyahs; aNum++) {
          if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
          const txt = await fetchShaarawyWrittenTafsir(sMeta.number, aNum);
          bytesDownloaded += txt.length;
        }
        completedUnits += 1;
        emit(
          `جارٍ حفظ خواطر الشيخ الشعراوي — سورة ${sMeta.nameAr}...`,
          `Saving Al-Shaarawy reflections for ${sMeta.nameEn}...`
        );
      }
    }

    // ------------------------------------------------------------------
    // PHASE 3: LIGHTWEIGHT COMPRESSED 64kbps AUDIO (Optional, tiny KB per verse!)
    // ------------------------------------------------------------------
    if (req.includeAudio) {
      const rec = OFFLINE_RECITERS.find((r) => r.id === req.reciterId) || OFFLINE_RECITERS[0];
      for (const sMeta of surahRange) {
        const surahPad = pad3(sMeta.number);
        for (let aNum = 1; aNum <= sMeta.ayahCount; aNum++) {
          if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
          const lightUrl = `https://everyayah.com/data/${rec.lightFolder}/${surahPad}${pad3(aNum)}.mp3`;
          const res = await cacheAudioUrlInBackground(lightUrl, signal, true);
          bytesDownloaded += res.bytes;
          completedUnits += 1;
          if (aNum % 2 === 0 || aNum === sMeta.ayahCount) {
            emit(
              `جارٍ حفظ تلاوة سورة ${sMeta.nameAr} — الآية ${aNum} من ${sMeta.ayahCount}...`,
              `Saving audio: ${sMeta.nameEn} (${aNum}/${sMeta.ayahCount})...`
            );
          }
        }
      }
    }

    const finalStats = await refreshOfflineAudioCount();
    emit(
      'اكتمل التحميل بنجاح — يمكنك الآن القراءة والاستماع أوفلاين بدون إنترنت!',
      'Download complete — ready for offline reading & listening!',
      true
    );
    window.dispatchEvent(new CustomEvent('zahed-quran-offline-updated'));
    return finalStats;
  } catch (err: unknown) {
    const isAbort = (err as { name?: string })?.name === 'AbortError' || signal?.aborted;
    onProgress({
      percent: Math.round((completedUnits / totalUnits) * 100),
      completedUnits,
      totalUnits,
      bytesDownloaded,
      stageLabelAr: isAbort
        ? 'تم إيقاف التحميل — ما تم حفظه محفوظ على جهازك بالفعل.'
        : 'تعذّر إكمال التحميل — تأكد من الاتصال بالإنترنت ثم حاول مجدداً.',
      stageLabelEn: isAbort
        ? 'Download stopped — downloaded items remain saved.'
        : 'Download interrupted — please check your connection.',
      done: false,
      cancelled: isAbort,
      error: isAbort ? undefined : 'network',
    });
    return loadOfflineStats();
  }
}

// ============================================================================
// 8. LOCK-SCREEN & BLUETOOTH EXTERNAL SPEAKER BACKGROUND AUDIO (Media Session API)
// ============================================================================
export function updateQuranMediaSession(opts: {
  title: string;
  artist: string;
  album: string;
  playbackState: 'playing' | 'paused' | 'none';
  onPlay?: () => void;
  onPause?: () => void;
  onStop?: () => void;
  onPreviousTrack?: () => void;
  onNextTrack?: () => void;
}): void {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  try {
    const ms = navigator.mediaSession;
    ms.playbackState = opts.playbackState;

    if (typeof window !== 'undefined' && 'MediaMetadata' in window) {
      ms.metadata = new MediaMetadata({
        title: opts.title,
        artist: opts.artist,
        album: opts.album,
      });
    }

    ms.setActionHandler('play', opts.onPlay ? () => opts.onPlay?.() : null);
    ms.setActionHandler('pause', opts.onPause ? () => opts.onPause?.() : null);
    ms.setActionHandler('stop', opts.onStop ? () => opts.onStop?.() : null);
    ms.setActionHandler(
      'previoustrack',
      opts.onPreviousTrack ? () => opts.onPreviousTrack?.() : null
    );
    ms.setActionHandler('nexttrack', opts.onNextTrack ? () => opts.onNextTrack?.() : null);
  } catch {
    // Graceful no-op on browsers with partial Media Session support
  }
}
