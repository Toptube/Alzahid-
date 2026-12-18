import type { AppLocale } from '../../i18n/languages';
import { translateTextsForLocale } from '../../lib/liveTranslateClient';
import { FALLBACK_PAGES, SURAHS } from '../data/quranFallback';
import { RECITERS, RIWAYAT_OPTIONS } from '../data/themes';
import {
  AudioQualityMode,
  DownloadScope,
  MushafPageData,
  QuranVerse,
  QuranWord,
  RiwayahId,
  SearchResultItem,
} from '../types/mushaf';
import {
  cacheAudioUrlIfAllowed,
  getCachedPage,
  getCachedTafsir,
  saveCachedPage,
  saveCachedTafsir,
} from './offlineStorage';
import { resolveMushafReciterAudio } from './mushafReciterCatalog';

const pageCache = new Map<number, MushafPageData>();
const tafsirCache = new Map<string, string>();

const QURAN_COM_BASE = 'https://api.quran.com/api/v4';
const ALQURAN_CLOUD_BASE = 'https://api.alquran.cloud/v1';

/**
 * Strips any trailing end-of-ayah glyph (۝) or verse digits returned by APIs
 * so our ornate AyahRosette medallion never renders a duplicate number.
 */
function stripTrailingVerseNumber(text: string): string {
  if (!text) return '';
  return text
    .replace(/<(?:span|tajweed)\s+class=["']?end["']?[^>]*>[\s\S]*?<\/(?:span|tajweed)>/gi, '')
    .replace(/[\s\u06DD\u0660-\u0669\u06F0-\u06F90-9۝]+$/g, '')
    .trim();
}

interface QuranComWordRaw {
  id: number;
  position: number;
  char_type_name?: string;
  line_number?: number;
  text_uthmani?: string;
  text_imlaei?: string;
  text_indopak?: string;
  audio_url?: string;
  translation?: { text?: string };
  transliteration?: { text?: string };
}

interface QuranComVerseRaw {
  id: number;
  verse_key: string;
  page_number?: number;
  juz_number?: number;
  hizb_number?: number;
  rub_el_hizb_number?: number;
  text_uthmani?: string;
  text_imlaei?: string;
  text_indopak?: string;
  text_uthmani_tajweed?: string;
  words?: QuranComWordRaw[];
}

export async function fetchMushafPage(pageNumber: number): Promise<MushafPageData> {
  const safePage = Math.max(1, Math.min(604, Math.round(pageNumber)));
  if (pageCache.has(safePage)) {
    return pageCache.get(safePage)!;
  }

  // Check IndexedDB offline storage before hitting network
  const offlineHit = await getCachedPage(safePage);
  if (offlineHit && offlineHit.verses?.length > 0) {
    pageCache.set(safePage, offlineHit);
    return offlineHit;
  }

  try {
    const url = `${QURAN_COM_BASE}/verses/by_page/${safePage}?language=ar&words=true&word_fields=text_uthmani,text_imlaei,text_indopak,line_number,audio_url&fields=text_uthmani,text_imlaei,text_indopak,text_uthmani_tajweed,page_number,juz_number,hizb_number,rub_el_hizb_number&per_page=50`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Quran.com API error ${response.status}`);
    }
    const json = await response.json();
    const rawVerses: QuranComVerseRaw[] = json.verses || [];
    if (rawVerses.length === 0) {
      throw new Error('Empty verses returned');
    }

    const verses: QuranVerse[] = rawVerses.map((v) => {
      const [surahStr, ayahStr] = v.verse_key.split(':');
      const surahId = Number(surahStr);
      const verseNumber = Number(ayahStr);
      const words: QuranWord[] = (v.words || []).map((w) => ({
        id: w.id,
        position: w.position,
        charTypeName:
          w.char_type_name === 'end'
            ? 'end'
            : w.char_type_name === 'pause'
              ? 'pause'
              : 'word',
        lineNumber: w.line_number || 1,
        textUthmani: w.text_uthmani || '',
        textImlaei: w.text_imlaei || w.text_uthmani || '',
        textIndopak: w.text_indopak || w.text_uthmani || '',
        translationAr: w.translation?.text,
        transliteration: w.transliteration?.text,
        audioUrl: w.audio_url
          ? `https://audio.qurancdn.com/${w.audio_url}`
          : undefined,
        verseKey: v.verse_key,
      }));

      return {
        id: v.id,
        verseKey: v.verse_key,
        surahId,
        verseNumber,
        pageNumber: v.page_number || safePage,
        juzNumber: v.juz_number || 1,
        hizbNumber: v.hizb_number || 1,
        rubNumber: v.rub_el_hizb_number,
        textUthmani: stripTrailingVerseNumber(v.text_uthmani || ''),
        textImlaei: stripTrailingVerseNumber(v.text_imlaei || v.text_uthmani || ''),
        textIndopak: stripTrailingVerseNumber(v.text_indopak || v.text_uthmani || ''),
        textTajweed: v.text_uthmani_tajweed
          ? v.text_uthmani_tajweed.replace(
              /<(?:span|tajweed)\s+class=["']?end["']?[^>]*>[\s\S]*?<\/(?:span|tajweed)>/gi,
              '',
            )
          : undefined,
        words,
      };
    });

    const pageData: MushafPageData = {
      pageNumber: safePage,
      juzNumber: verses[0]?.juzNumber || 1,
      hizbNumber: verses[0]?.hizbNumber || 1,
      rubNumber: verses[0]?.rubNumber,
      verses,
      source: 'api',
    };
    pageCache.set(safePage, pageData);
    saveCachedPage(safePage, pageData).catch(() => {});
    return pageData;
  } catch {
    // Fallback to AlQuran Cloud API if Quran.com fails
    try {
      const res = await fetch(`${ALQURAN_CLOUD_BASE}/page/${safePage}/quran-uthmani`);
      if (!res.ok) throw new Error('AlQuran Cloud failed');
      const data = await res.json();
      const ayahs = data?.data?.ayahs || [];
      if (ayahs.length > 0) {
        const verses: QuranVerse[] = ayahs.map((a: any, idx: number) => {
          const surahId = a.surah?.number || 1;
          const verseNumber = a.numberInSurah || 1;
          const verseKey = `${surahId}:${verseNumber}`;
          const text = stripTrailingVerseNumber(a.text || '');
          const parts = text ? text.split(/\s+/) : [];
          return {
            id: a.number || idx + 1,
            verseKey,
            surahId,
            verseNumber,
            pageNumber: safePage,
            juzNumber: a.juz || 1,
            hizbNumber: Math.ceil((a.hizbQuarter || 1) / 4),
            rubNumber: a.hizbQuarter || undefined,
            textUthmani: text,
            textImlaei: text,
            textIndopak: text,
            words: parts.map((w: string, wIdx: number) => ({
              id: wIdx + 1,
              position: wIdx + 1,
              charTypeName: 'word' as const,
              lineNumber: Math.min(15, 1 + Math.floor((idx * 3 + wIdx / 7))),
              textUthmani: w,
              textImlaei: w,
              textIndopak: w,
              verseKey,
            })),
          };
        });
        const pageData: MushafPageData = {
          pageNumber: safePage,
          juzNumber: verses[0]?.juzNumber || 1,
          hizbNumber: verses[0]?.hizbNumber || 1,
          verses,
          source: 'api',
        };
        pageCache.set(safePage, pageData);
        saveCachedPage(safePage, pageData).catch(() => {});
        return pageData;
      }
    } catch {
      // ignore and fall through to built-in fallback
    }

    if (FALLBACK_PAGES[safePage]) {
      return FALLBACK_PAGES[safePage];
    }
    throw new Error('تعذر تحميل الصفحة حالياً، يرجى التحقق من الاتصال بالإنترنت.');
  }
}

export function prefetchAdjacentPages(pageNumber: number): void {
  const targets = [pageNumber + 1, pageNumber - 1].filter(
    (p) => p >= 1 && p <= 604 && !pageCache.has(p),
  );
  targets.forEach((p) => {
    fetchMushafPage(p).catch(() => {});
  });
}

export type TafsirSourceId =
  | 'ar.muyassar'
  | 'ar.jalalayn'
  | 'ar.baghawi'
  | 'ar.qurtubi'
  | 'ar.waseet'
  | 'irab';

const LOCALE_QURAN_TRANSLATION_EDITION: Record<string, string> = {
  en: 'en.sahih',
  fr: 'fr.hamidullah',
  es: 'es.cortes',
  de: 'de.bubenheim',
  nl: 'nl.siregar',
  tr: 'tr.diyanet',
  id: 'id.indonesian',
  it: 'it.piccardo',
};

const SPA5K_TAFSIR_BASE = 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir';
const spa5kSurahCache = new Map<string, Record<number, string>>();

async function fetchSpa5kAyahEntry(
  slug: string,
  surahId: number,
  ayahNum: number,
): Promise<string> {
  const cacheKey = `${slug}:${surahId}`;
  let map = spa5kSurahCache.get(cacheKey);
  if (!map) {
    try {
      const res = await fetch(`${SPA5K_TAFSIR_BASE}/${slug}/${surahId}.json`);
      if (!res.ok) return '';
      const raw = await res.json();
      const rows = Array.isArray(raw) ? raw : Array.isArray(raw?.ayahs) ? raw.ayahs : [];
      map = {};
      for (const r of rows) {
        const num = Number(r.ayah || r.numberInSurah || r.id);
        if (num >= 1 && typeof r.text === 'string' && r.text.trim()) {
          map[num] = r.text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        }
      }
      spa5kSurahCache.set(cacheKey, map);
    } catch {
      return '';
    }
  }
  return map[ayahNum] || '';
}

export async function fetchVerseTranslation(
  verseKey: string,
  locale: AppLocale,
): Promise<string> {
  if (locale === 'ar') return '';
  const edition = LOCALE_QURAN_TRANSLATION_EDITION[locale] || 'en.sahih';
  const cacheKey = `tr:${edition}:${verseKey}`;
  if (tafsirCache.has(cacheKey)) return tafsirCache.get(cacheKey)!;

  const offlineHit = await getCachedTafsir(cacheKey);
  if (offlineHit) {
    tafsirCache.set(cacheKey, offlineHit);
    return offlineHit;
  }

  try {
    const res = await fetch(`${ALQURAN_CLOUD_BASE}/ayah/${verseKey}/${edition}`);
    if (res.ok) {
      const json = await res.json();
      const text = String(json?.data?.text || '').trim();
      if (text) {
        tafsirCache.set(cacheKey, text);
        saveCachedTafsir(cacheKey, text).catch(() => {});
        return text;
      }
    }
  } catch {
    // ignore
  }
  return '';
}

export async function fetchAyahTafsir(
  verseKey: string,
  edition: TafsirSourceId = 'ar.muyassar',
): Promise<string> {
  const apiEdition = edition === 'irab' ? 'ar.waseet' : edition;
  const cacheKey = `${edition}:${verseKey}`;
  if (tafsirCache.has(cacheKey)) {
    return tafsirCache.get(cacheKey)!;
  }

  const offlineHit = await getCachedTafsir(cacheKey);
  if (offlineHit) {
    tafsirCache.set(cacheKey, offlineHit);
    return offlineHit;
  }

  if (edition === 'irab') {
    // Combine linguistic/grammatical analysis from Al-Waseet & Al-Qurtubi
    try {
      const [waseetRes, qurtubiRes] = await Promise.all([
        fetch(`${ALQURAN_CLOUD_BASE}/ayah/${verseKey}/ar.waseet`).catch(() => null),
        fetch(`${ALQURAN_CLOUD_BASE}/ayah/${verseKey}/ar.qurtubi`).catch(() => null),
      ]);
      const parts: string[] = [];
      if (waseetRes?.ok) {
        const j = await waseetRes.json();
        const t = String(j?.data?.text || '').trim();
        if (t) parts.push(`البيان اللغوي والتفسير النحوي (الوسيط):\n${t}`);
      }
      if (qurtubiRes?.ok) {
        const j = await qurtubiRes.json();
        const t = String(j?.data?.text || '').trim();
        if (t) {
          const excerpt = t.length > 900 ? `${t.slice(0, 900)}...` : t;
          parts.push(`الفوائد الإعرابية وأسباب النزول (القرطبي):\n${excerpt}`);
        }
      }
      if (parts.length > 0) {
        const combined = parts.join('\n\n');
        tafsirCache.set(cacheKey, combined);
        saveCachedTafsir(cacheKey, combined).catch(() => {});
        return combined;
      }
    } catch {
      // fall through
    }
  }

  try {
    const res = await fetch(`${ALQURAN_CLOUD_BASE}/ayah/${verseKey}/${apiEdition}`);
    if (res.ok) {
      const json = await res.json();
      const text = json?.data?.text;
      if (text) {
        tafsirCache.set(cacheKey, text);
        saveCachedTafsir(cacheKey, text).catch(() => {});
        return text;
      }
    }
  } catch {
    // fallback below
  }

  // Try Quran.com tafsir Muyassar (id 16)
  try {
    const res = await fetch(`${QURAN_COM_BASE}/tafsirs/16/by_ayah/${verseKey}`);
    if (res.ok) {
      const json = await res.json();
      const rawText: string = json?.tafsir?.text || '';
      const clean = rawText.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (clean) {
        tafsirCache.set(cacheKey, clean);
        saveCachedTafsir(cacheKey, clean).catch(() => {});
        return clean;
      }
    }
  } catch {
    // ignore
  }

  return 'التفسير غير متاح حالياً دون اتصال؛ تصفح الآية بالرسم العثماني أو حمّل الصفحات من مدير العمل دون إنترنت.';
}

function chunkTextForTranslation(text: string, maxLen = 360): string[] {
  const clean = text.replace(/\r/g, '').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const paragraphs = clean
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const chunks: string[] = [];

  for (const para of paragraphs) {
    if (para.length <= maxLen) {
      chunks.push(para);
      continue;
    }
    const sentences = para.split(/(?<=[.؟!؛،])\s+/u);
    let current = '';
    for (const s of sentences) {
      if (!s) continue;
      if (current && current.length + s.length + 1 > maxLen) {
        chunks.push(current.trim());
        current = s;
      } else {
        current = current ? `${current} ${s}` : s;
      }
      while (current.length > maxLen) {
        const cut = current.lastIndexOf(' ', maxLen);
        const idx = cut > maxLen * 0.5 ? cut : maxLen;
        chunks.push(current.slice(0, idx).trim());
        current = current.slice(idx).trim();
      }
    }
    if (current.trim()) chunks.push(current.trim());
  }

  return chunks;
}

function looksMostlyArabic(text: string): boolean {
  const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const latinChars = (text.match(/[A-Za-zÀ-ÖØ-öø-ÿğüşöçıİĞÜŞÖÇ]/g) || []).length;
  return arabicChars > 24 && arabicChars > latinChars * 2;
}

export async function fetchLocalizedAyahTafsir(
  verseKey: string,
  edition: TafsirSourceId,
  locale: AppLocale,
): Promise<string> {
  if (locale === 'ar') {
    return fetchAyahTafsir(verseKey, edition);
  }

  const localizedCacheKey = `v2:${edition}:${locale}:${verseKey}`;
  if (tafsirCache.has(localizedCacheKey)) {
    return tafsirCache.get(localizedCacheKey)!;
  }

  const offlineHit = await getCachedTafsir(localizedCacheKey);
  if (offlineHit && !looksMostlyArabic(offlineHit)) {
    tafsirCache.set(localizedCacheKey, offlineHit);
    return offlineHit;
  }

  const [sNum, aNum] = verseKey.split(':').map(Number);

  // Use verified native English editions directly when available for instant zero-latency reading
  if (locale === 'en' && sNum >= 1 && aNum >= 1) {
    if (edition === 'ar.jalalayn') {
      const enJal = await fetchSpa5kAyahEntry('en-al-jalalayn', sNum, aNum);
      if (enJal) {
        tafsirCache.set(localizedCacheKey, enJal);
        saveCachedTafsir(localizedCacheKey, enJal).catch(() => {});
        return enJal;
      }
    }
    if (edition === 'ar.qurtubi') {
      const asbab = await fetchSpa5kAyahEntry(
        'en-asbab-al-nuzul-by-al-wahidi',
        sNum,
        aNum,
      );
      if (asbab) {
        const formatted = `Asbab al-Nuzul (Al-Wahidi):\n${asbab}`;
        tafsirCache.set(localizedCacheKey, formatted);
        saveCachedTafsir(localizedCacheKey, formatted).catch(() => {});
        return formatted;
      }
    }
  }

  // For all other non-Arabic languages & editions (including Al-Baghawi, Asbab al-Nuzul & I'rab):
  // Fetch the authentic scholarly source, chunk into clean sentences, and translate reliably
  let sourceText = '';
  if (edition === 'ar.qurtubi' && sNum >= 1 && aNum >= 1) {
    const asbabEn = await fetchSpa5kAyahEntry(
      'en-asbab-al-nuzul-by-al-wahidi',
      sNum,
      aNum,
    );
    const arQurtubi = await fetchAyahTafsir(verseKey, 'ar.qurtubi');
    const trimmedQurtubi =
      arQurtubi.length > 1400 ? `${arQurtubi.slice(0, 1400)}...` : arQurtubi;
    sourceText = asbabEn
      ? `Reasons of Revelation (Asbab al-Nuzul):\n${asbabEn}\n\nAl-Qurtubi Commentary:\n${trimmedQurtubi}`
      : trimmedQurtubi;
  } else {
    let arText = await fetchAyahTafsir(verseKey, edition);
    // Ensure Al-Baghawi also falls back to spa5k ar-tafsir-al-baghawi if AlQuran.cloud is brief/unavailable
    if (edition === 'ar.baghawi' && (!arText || arText.length < 25) && sNum >= 1 && aNum >= 1) {
      const spaBaghawi = await fetchSpa5kAyahEntry('ar-tafsir-al-baghawi', sNum, aNum);
      if (spaBaghawi) arText = spaBaghawi;
    }
    sourceText = arText.length > 1800 ? `${arText.slice(0, 1800)}...` : arText;
  }

  try {
    const chunks = chunkTextForTranslation(sourceText, 360);
    if (chunks.length > 0) {
      const translatedChunks = await translateTextsForLocale(chunks, locale);
      // Retry any individual chunk that came back untranslated in Arabic
      const finalChunks = await Promise.all(
        translatedChunks.map(async (tr, idx) => {
          if (looksMostlyArabic(tr)) {
            try {
              const res = await fetch('/api/translate-batch', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ texts: [chunks[idx]], locale }),
              });
              if (res.ok) {
                const json = (await res.json()) as { translations?: string[] };
                const retryText = json?.translations?.[0]?.trim();
                if (retryText && !looksMostlyArabic(retryText)) {
                  return retryText;
                }
              }
            } catch {
              // ignore retry failure
            }
          }
          return tr;
        }),
      );

      const finalText = finalChunks.join('\n\n').trim();
      if (finalText && !looksMostlyArabic(finalText)) {
        tafsirCache.set(localizedCacheKey, finalText);
        saveCachedTafsir(localizedCacheKey, finalText).catch(() => {});
        return finalText;
      }
      if (finalText) {
        return finalText;
      }
    }
  } catch {
    // fallback gracefully
  }

  return sourceText;
}

export async function searchQuranText(query: string): Promise<SearchResultItem[]> {
  const clean = query.trim();
  if (!clean) return [];

  try {
    const res = await fetch(
      `${ALQURAN_CLOUD_BASE}/search/${encodeURIComponent(clean)}/all/quran-simple-clean`,
    );
    if (res.ok) {
      const json = await res.json();
      const matches = json?.data?.matches || [];
      return matches.slice(0, 30).map((m: any) => ({
        verseKey: `${m.surah?.number}:${m.numberInSurah}`,
        surahId: m.surah?.number || 1,
        verseNumber: m.numberInSurah || 1,
        text: m.text || '',
      }));
    }
  } catch {
    // fallback to Quran.com search
  }

  try {
    const res = await fetch(
      `${QURAN_COM_BASE}/search?q=${encodeURIComponent(clean)}&size=25&language=ar`,
    );
    if (res.ok) {
      const json = await res.json();
      const results = json?.search?.results || [];
      return results.map((r: any) => {
        const [s, a] = String(r.verse_key || '1:1').split(':');
        return {
          verseKey: r.verse_key,
          surahId: Number(s) || 1,
          verseNumber: Number(a) || 1,
          text: String(r.text || '').replace(/<[^>]+>/g, ''),
        };
      });
    }
  } catch {
    // ignore
  }

  return [];
}

export async function resolveVersePage(verseKey: string): Promise<number> {
  try {
    const res = await fetch(`${ALQURAN_CLOUD_BASE}/ayah/${verseKey}/quran-uthmani`);
    if (res.ok) {
      const json = await res.json();
      if (json?.data?.page) return Number(json.data.page);
    }
  } catch {
    // ignore
  }
  return 1;
}

export function getGlobalAyahNumber(surahId: number, verseNumber: number): number {
  let sum = 0;
  for (const s of SURAHS) {
    if (s.id < surahId) {
      sum += s.versesCount;
    } else {
      break;
    }
  }
  return sum + verseNumber;
}

export function getNextAyahCoordinates(
  surahId: number,
  verseNumber: number,
): { surahId: number; verseNumber: number; verseKey: string } | null {
  const surah = SURAHS.find((s) => s.id === surahId);
  if (!surah) return null;
  if (verseNumber < surah.versesCount) {
    const nextV = verseNumber + 1;
    return { surahId, verseNumber: nextV, verseKey: `${surahId}:${nextV}` };
  }
  const nextSurah = SURAHS.find((s) => s.id === surahId + 1);
  if (!nextSurah) return null;
  return { surahId: nextSurah.id, verseNumber: 1, verseKey: `${nextSurah.id}:1` };
}

export function getPreviousAyahCoordinates(
  surahId: number,
  verseNumber: number,
): { surahId: number; verseNumber: number; verseKey: string } | null {
  if (verseNumber > 1) {
    const prevV = verseNumber - 1;
    return { surahId, verseNumber: prevV, verseKey: `${surahId}:${prevV}` };
  }
  const prevSurah = SURAHS.find((s) => s.id === surahId - 1);
  if (!prevSurah) return null;
  return {
    surahId: prevSurah.id,
    verseNumber: prevSurah.versesCount,
    verseKey: `${prevSurah.id}:${prevSurah.versesCount}`,
  };
}

export function getAyahAudioUrl(
  surahId: number,
  verseNumber: number,
  reciterId: string,
  useBackupCdn = false,
  quality: AudioQualityMode = 'standard',
): string {
  return resolveMushafReciterAudio(
    surahId,
    verseNumber,
    reciterId,
    useBackupCdn,
    quality,
  ).url;
}

export interface OfflineBatchProgress {
  completedPages: number;
  totalPages: number;
  completedAudios: number;
  totalAudios: number;
  currentLabel: string;
}

export async function downloadPagesBatch(
  pageNumbers: number[],
  options: {
    scope: DownloadScope;
    reciterId: string;
    audioQuality: AudioQualityMode;
  },
  onProgress: (p: OfflineBatchProgress) => void,
  signal?: AbortSignal,
): Promise<{ ok: boolean; cancelled: boolean }> {
  const totalPages = pageNumbers.length;
  let completedPages = 0;
  let completedAudios = 0;
  let totalAudios = 0;

  for (const pNum of pageNumbers) {
    if (signal?.aborted) {
      return { ok: false, cancelled: true };
    }
    onProgress({
      completedPages,
      totalPages,
      completedAudios,
      totalAudios,
      currentLabel: `جاري حفظ صفحة ${pNum}...`,
    });

    const pageData = await fetchMushafPage(pNum);
    await saveCachedPage(pNum, pageData);
    completedPages += 1;

    if (options.scope === 'pages-and-audio') {
      totalAudios += pageData.verses.length;
      for (const verse of pageData.verses) {
        if (signal?.aborted) {
          return { ok: false, cancelled: true };
        }
        const primaryUrl = getAyahAudioUrl(
          verse.surahId,
          verse.verseNumber,
          options.reciterId,
          false,
          options.audioQuality,
        );
        let saved = await cacheAudioUrlIfAllowed(
          primaryUrl,
          {
            verseKey: verse.verseKey,
            reciterId: options.reciterId,
            quality: options.audioQuality,
          },
          true,
        );
        if (!saved) {
          const backupUrl = getAyahAudioUrl(
            verse.surahId,
            verse.verseNumber,
            options.reciterId,
            true,
            options.audioQuality,
          );
          saved = await cacheAudioUrlIfAllowed(
            backupUrl,
            {
              verseKey: verse.verseKey,
              reciterId: options.reciterId,
              quality: options.audioQuality,
            },
            true,
          );
        }
        completedAudios += 1;
        onProgress({
          completedPages,
          totalPages,
          completedAudios,
          totalAudios,
          currentLabel: `صفحة ${pNum} · آية ${verse.verseNumber}`,
        });
      }
    } else {
      onProgress({
        completedPages,
        totalPages,
        completedAudios,
        totalAudios,
        currentLabel: `تم حفظ صفحة ${pNum}`,
      });
    }
  }

  return { ok: true, cancelled: false };
}

export async function downloadSurahAyahRange(
  surahId: number,
  fromAyah: number,
  toAyah: number,
  options: {
    scope: DownloadScope;
    reciterId: string;
    audioQuality: AudioQualityMode;
  },
  onProgress: (p: OfflineBatchProgress) => void,
  signal?: AbortSignal,
): Promise<{ ok: boolean; cancelled: boolean }> {
  const surah = SURAHS.find((s) => s.id === surahId) || SURAHS[0];
  const safeFrom = Math.max(1, Math.min(surah.versesCount, Math.round(fromAyah)));
  const safeTo = Math.max(safeFrom, Math.min(surah.versesCount, Math.round(toAyah)));

  // Resolve exact start/end pages for the chosen ayah range (fast fallback to full surah bounds)
  let startPage = surah.startPage;
  let endPage = surah.endPage;
  if (safeFrom > 1 || safeTo < surah.versesCount) {
    try {
      const [pStart, pEnd] = await Promise.all([
        resolveVersePage(`${surah.id}:${safeFrom}`),
        resolveVersePage(`${surah.id}:${safeTo}`),
      ]);
      startPage = Math.max(surah.startPage, Math.min(surah.endPage, pStart));
      endPage = Math.max(startPage, Math.min(surah.endPage, pEnd));
    } catch {
      startPage = surah.startPage;
      endPage = surah.endPage;
    }
  }

  const pageNumbers: number[] = [];
  for (let p = startPage; p <= endPage; p++) pageNumbers.push(p);

  const totalPages = pageNumbers.length;
  const totalAudios = options.scope === 'pages-and-audio' ? safeTo - safeFrom + 1 : 0;
  let completedPages = 0;
  let completedAudios = 0;

  for (const pNum of pageNumbers) {
    if (signal?.aborted) return { ok: false, cancelled: true };
    onProgress({
      completedPages,
      totalPages,
      completedAudios,
      totalAudios,
      currentLabel: `جاري حفظ سورة ${surah.nameArabic} · صفحة ${pNum}...`,
    });
    const pageData = await fetchMushafPage(pNum);
    await saveCachedPage(pNum, pageData);
    completedPages += 1;

    if (options.scope === 'pages-and-audio') {
      const matchingVerses = pageData.verses.filter(
        (v) =>
          v.surahId === surah.id &&
          v.verseNumber >= safeFrom &&
          v.verseNumber <= safeTo,
      );
      for (const verse of matchingVerses) {
        if (signal?.aborted) return { ok: false, cancelled: true };
        const primaryUrl = getAyahAudioUrl(
          verse.surahId,
          verse.verseNumber,
          options.reciterId,
          false,
          options.audioQuality,
        );
        let saved = await cacheAudioUrlIfAllowed(
          primaryUrl,
          {
            verseKey: verse.verseKey,
            reciterId: options.reciterId,
            quality: options.audioQuality,
          },
          true,
        );
        if (!saved) {
          const backupUrl = getAyahAudioUrl(
            verse.surahId,
            verse.verseNumber,
            options.reciterId,
            true,
            options.audioQuality,
          );
          saved = await cacheAudioUrlIfAllowed(
            backupUrl,
            {
              verseKey: verse.verseKey,
              reciterId: options.reciterId,
              quality: options.audioQuality,
            },
            true,
          );
        }
        completedAudios += 1;
        onProgress({
          completedPages,
          totalPages,
          completedAudios,
          totalAudios,
          currentLabel: `سورة ${surah.nameArabic} · آية ${verse.verseNumber}`,
        });
      }
    } else {
      onProgress({
        completedPages,
        totalPages,
        completedAudios,
        totalAudios,
        currentLabel: `تم حفظ صفحة ${pNum} من سورة ${surah.nameArabic}`,
      });
    }
  }

  return { ok: true, cancelled: false };
}

const riwayahCache = new Map<string, Record<string, string>>();

export async function fetchSurahRiwayah(
  surahId: number,
  riwayah: RiwayahId,
): Promise<Record<string, string>> {
  if (riwayah === 'hafs') return {};
  const option = RIWAYAT_OPTIONS.find((r) => r.id === riwayah);
  if (!option?.editionSlug) return {};

  const cacheKey = `riwayah:${riwayah}:${surahId}`;
  if (riwayahCache.has(cacheKey)) {
    return riwayahCache.get(cacheKey)!;
  }

  const offlineRaw = await getCachedTafsir(cacheKey);
  if (offlineRaw) {
    try {
      const parsed = JSON.parse(offlineRaw) as Record<string, string>;
      riwayahCache.set(cacheKey, parsed);
      return parsed;
    } catch {
      // ignore corrupted entry
    }
  }

  try {
    const url = `https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/${option.editionSlug}/${surahId}.min.json`;
    const res = await fetch(url);
    if (!res.ok) return {};
    const json = await res.json();
    const rows: { chapter: number; verse: number; text: string }[] =
      json?.chapter || [];
    const map: Record<string, string> = {};
    for (const row of rows) {
      map[`${row.chapter}:${row.verse}`] = stripTrailingVerseNumber(
        row.text || '',
      );
    }
    riwayahCache.set(cacheKey, map);
    saveCachedTafsir(cacheKey, JSON.stringify(map)).catch(() => {});
    return map;
  } catch {
    return {};
  }
}

export interface WordTimingSegment {
  pos: number;
  fromMs: number;
  toMs: number;
}

export interface VerseWordTimingData {
  totalMs: number;
  segments: WordTimingSegment[];
}

const wordSegmentsCache = new Map<string, Record<string, VerseWordTimingData>>();

export async function fetchChapterWordSegments(
  reciterId: string,
  surahId: number,
): Promise<Record<string, VerseWordTimingData>> {
  const reciter = RECITERS.find((r) => r.id === reciterId);
  if (!reciter) {
    return {};
  }
  const recId = reciter.quranComRecitationId;
  if (!recId || recId <= 0) {
    return {};
  }
  const cacheKey = `${recId}:${surahId}`;
  if (wordSegmentsCache.has(cacheKey)) {
    return wordSegmentsCache.get(cacheKey)!;
  }

  try {
    const url = `${QURAN_COM_BASE}/chapter_recitations/${recId}/${surahId}?segments=true`;
    const res = await fetch(url);
    if (!res.ok) return {};
    const json = await res.json();
    const timestamps = json?.audio_file?.timestamps || [];
    const map: Record<string, VerseWordTimingData> = {};

    for (const item of timestamps) {
      const key = String(item.verse_key || '');
      if (!key) continue;
      const base = Number(item.timestamp_from) || 0;
      const end = Number(item.timestamp_to) || base;
      const totalMs = Math.max(1, end - base);
      const rawSegments: number[][] = Array.isArray(item.segments)
        ? item.segments
        : [];
      const segments: WordTimingSegment[] = [];
      for (const s of rawSegments) {
        if (!Array.isArray(s) || s.length < 3) continue;
        // Support both [wordPos, fromMs, toMs] and [wordPos, endWordPos, fromMs, toMs]
        const pos = Number(s[0]);
        const fromRaw = s.length >= 4 ? Number(s[2]) : Number(s[1]);
        const toRaw = s.length >= 4 ? Number(s[3]) : Number(s[2]);
        if (!Number.isFinite(pos) || pos < 1 || !Number.isFinite(fromRaw) || !Number.isFinite(toRaw)) {
          continue;
        }
        const isChapterAbsolute = base > 200 && fromRaw >= base - 250;
        const fromMs = Math.max(0, isChapterAbsolute ? fromRaw - base : fromRaw);
        const toMs = Math.max(fromMs + 40, isChapterAbsolute ? toRaw - base : toRaw);
        segments.push({ pos, fromMs, toMs });
      }
      if (segments.length > 0) {
        map[key] = { totalMs, segments };
      }
    }
    wordSegmentsCache.set(cacheKey, map);
    return map;
  } catch {
    return {};
  }
}

export async function fetchVersesRange(
  surahId: number,
  fromVerse: number,
  toVerse: number,
): Promise<QuranVerse[]> {
  const start = Math.max(1, Math.min(fromVerse, toVerse));
  const end = Math.max(start, Math.max(fromVerse, toVerse));

  try {
    const res = await fetch(`${ALQURAN_CLOUD_BASE}/surah/${surahId}/quran-uthmani`);
    if (res.ok) {
      const json = await res.json();
      const ayahs = json?.data?.ayahs || [];
      const sliced = ayahs.filter(
        (a: any) => a.numberInSurah >= start && a.numberInSurah <= end,
      );
      if (sliced.length > 0) {
        return sliced.map((a: any, idx: number) => {
          const verseNumber = Number(a.numberInSurah);
          const verseKey = `${surahId}:${verseNumber}`;
          const text = stripTrailingVerseNumber(a.text || '');
          const parts = text ? text.split(/\s+/) : [];
          return {
            id: a.number || idx + 1,
            verseKey,
            surahId,
            verseNumber,
            pageNumber: a.page || 1,
            juzNumber: a.juz || 1,
            hizbNumber: Math.ceil((a.hizbQuarter || 1) / 4),
            textUthmani: text,
            textImlaei: text,
            textIndopak: text,
            words: parts.map((w: string, wIdx: number) => ({
              id: wIdx + 1,
              position: wIdx + 1,
              charTypeName: 'word' as const,
              lineNumber: 1,
              textUthmani: w,
              textImlaei: w,
              textIndopak: w,
              verseKey,
            })),
          };
        });
      }
    }
  } catch {
    // fallback to page-by-page fetch
  }

  const surah = SURAHS.find((s) => s.id === surahId);
  if (!surah) return [];
  const results: QuranVerse[] = [];
  for (let p = surah.startPage; p <= surah.endPage; p++) {
    try {
      const page = await fetchMushafPage(p);
      for (const v of page.verses) {
        if (
          v.surahId === surahId &&
          v.verseNumber >= start &&
          v.verseNumber <= end
        ) {
          results.push(v);
        }
      }
    } catch {
      // continue
    }
  }
  return results;
}

