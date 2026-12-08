/**
 * Verified Sheikh Muhammad Metwalli Al-Shaarawy Service
 *
 * 1. Written Tafsir (تفسير الشعراوي مكتوباً — مطابع أخبار اليوم ٢٠ جزءاً):
 *    Fetched live via CORS-enabled Quranpedia API (book 27803 / fallback book 18)
 *    and safely sanitized into clean plain Arabic paragraphs (no raw HTML injection).
 *
 * 2. Direct In-App Video & Audio Streams (حلقات خواطر الشيخ الشعراوي المرئية والصوتية):
 *    Fetched via Archive.org open metadata API to extract direct HTML5 MP4 / MP3
 *    media streams that play reliably inside native <video> and <audio> players
 *    across mobile and desktop without broken third-party embeds.
 */

import { getCachedJson, putCachedJson } from './quranOfflineService';

export interface ShaarawyMediaEpisode {
  id: string;
  identifier: string;
  fileName?: string;
  title: string;
  mediaKind: 'video' | 'audio' | 'embed';
  streamUrl: string;
  embedUrl: string;
}

const writtenCache = new Map<string, string>();
const episodesCache = new Map<number, ShaarawyMediaEpisode[]>();

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

/**
 * Safely converts API HTML snippets into clean plain Arabic text with paragraph breaks.
 */
function sanitizeHtmlToPlainArabic(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|h[1-6])>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Fetches Sheikh Al-Shaarawy's authentic written Tafsir for a specific Surah & Ayah.
 * Automatically reads from and persists to local offline Cache Storage so visited verses
 * remain available offline anytime.
 */
export async function fetchShaarawyWrittenTafsir(
  surahNumber: number,
  ayahNumber: number
): Promise<string> {
  const key = `${surahNumber}:${ayahNumber}`;
  if (writtenCache.has(key)) {
    return writtenCache.get(key) || '';
  }

  const offlineCacheKey = `https://zahed.local/offline/shaarawy/${surahNumber}/${ayahNumber}.json`;
  const offlineCached = await getCachedJson<{ text: string }>(offlineCacheKey);
  if (offlineCached && typeof offlineCached.text === 'string' && offlineCached.text.length > 15) {
    writtenCache.set(key, offlineCached.text);
    return offlineCached.text;
  }

  const bookIds = [27803, 18];
  for (const bookId of bookIds) {
    try {
      const res = await fetch(
        `https://api.quranpedia.net/v1/ayah/${surahNumber}/${ayahNumber}/book/${bookId}`
      );
      if (!res.ok) continue;
      const json = (await res.json()) as {
        content?: Array<{ text?: string }>;
      };
      const items = Array.isArray(json?.content) ? json.content : [];
      const joined = items
        .map((c) => sanitizeHtmlToPlainArabic(String(c?.text || '')))
        .filter(Boolean)
        .join('\n\n')
        .trim();

      if (joined.length > 15) {
        writtenCache.set(key, joined);
        void putCachedJson(offlineCacheKey, { text: joined }, { isTafsir: true });
        return joined;
      }
    } catch {
      // try next bookId
    }
  }

  writtenCache.set(key, '');
  return '';
}

function buildFriendlyEpisodeTitle(
  fileName: string,
  surahNameAr: string,
  index: number,
  isAudioOnly: boolean
): string {
  const epMatch = fileName.match(/EP\s*0*(\d+)/i);
  const partMatch = fileName.match(/(\d+)\.(mp4|mp3)$/i);
  const labelPrefix = isAudioOnly ? 'الحلقة الصوتية' : 'الحلقة المرئية';
  if (epMatch) {
    return `خواطر سورة ${surahNameAr} — ${labelPrefix} ${index + 1} (رقم ${epMatch[1]})`;
  }
  if (partMatch && Number(partMatch[1]) < 400) {
    return `خواطر سورة ${surahNameAr} — ${labelPrefix} ${index + 1}`;
  }
  return `خواطر سورة ${surahNameAr} — ${labelPrefix} ${index + 1}`;
}

async function extractDirectFilesFromArchiveItem(
  identifier: string,
  surahNameAr: string
): Promise<ShaarawyMediaEpisode[]> {
  try {
    const res = await fetch(
      `https://archive.org/metadata/${encodeURIComponent(identifier)}/files`
    );
    if (!res.ok) return [];
    const json = (await res.json()) as {
      result?: Array<{ name?: string; format?: string; size?: string }>;
    };
    const files = Array.isArray(json?.result) ? json.result : [];

    // Prefer direct MP4 video files first
    const mp4Files = files
      .filter(
        (f) =>
          typeof f.name === 'string' &&
          f.name.toLowerCase().endsWith('.mp4') &&
          !f.name.toLowerCase().includes('.ia.')
      )
      .sort((a, b) => String(a.name).localeCompare(String(b.name), undefined, { numeric: true }));

    if (mp4Files.length > 0) {
      return mp4Files.slice(0, 40).map((f, idx) => {
        const fname = String(f.name);
        return {
          id: `${identifier}:${fname}`,
          identifier,
          fileName: fname,
          title: buildFriendlyEpisodeTitle(fname, surahNameAr, idx, false),
          mediaKind: 'video',
          streamUrl: `https://archive.org/download/${encodeURIComponent(identifier)}/${fname
            .split('/')
            .map(encodeURIComponent)
            .join('/')}`,
          embedUrl: `https://archive.org/embed/${encodeURIComponent(identifier)}`,
        };
      });
    }

    // Fallback to direct MP3 audio files if video is unavailable
    const mp3Files = files
      .filter((f) => typeof f.name === 'string' && f.name.toLowerCase().endsWith('.mp3'))
      .sort((a, b) => String(a.name).localeCompare(String(b.name), undefined, { numeric: true }));

    if (mp3Files.length > 0) {
      return mp3Files.slice(0, 40).map((f, idx) => {
        const fname = String(f.name);
        return {
          id: `${identifier}:${fname}`,
          identifier,
          fileName: fname,
          title: buildFriendlyEpisodeTitle(fname, surahNameAr, idx, true),
          mediaKind: 'audio',
          streamUrl: `https://archive.org/download/${encodeURIComponent(identifier)}/${fname
            .split('/')
            .map(encodeURIComponent)
            .join('/')}`,
          embedUrl: `https://archive.org/embed/${encodeURIComponent(identifier)}`,
        };
      });
    }

    return [];
  } catch {
    return [];
  }
}

/**
 * Fetches direct native HTML5 MP4/MP3 episodes of Sheikh Al-Shaarawy for a given Surah.
 */
export async function fetchShaarawySurahEpisodes(
  surahNumber: number,
  surahNameAr: string
): Promise<ShaarawyMediaEpisode[]> {
  if (episodesCache.has(surahNumber)) {
    return episodesCache.get(surahNumber) || [];
  }

  const cleanName = surahNameAr.replace(/^سورة\s+/, '').trim();
  const padded = pad3(surahNumber);

  // Ordered search strategies:
  // 1. Exact HD720p/320kbps numbered collection by Surah number (e.g. ELSHARAWY.TAFSER.ALQURAN_001*)
  // 2. Title search for Arabic Surah name + الشعراوي (movies first)
  // 3. Broad title search across movies + audio
  const queries = [
    `identifier:(ELSHARAWY.TAFSER.ALQURAN_${padded}*)`,
    `title:(الشعراوي ${cleanName}) AND mediatype:movies`,
    `title:(الشعراوي ${cleanName}) AND mediatype:(movies OR audio)`,
  ];

  const candidateIdentifiers: Array<{ id: string; preferVideo: boolean; title: string }> = [];
  const seen = new Set<string>();

  for (const q of queries) {
    try {
      const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(
        q
      )}&fl[]=identifier,title,mediatype&rows=8&output=json`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const json = (await res.json()) as {
        response?: { docs?: Array<{ identifier?: string; title?: string; mediatype?: string }> };
      };
      const docs = json.response?.docs || [];
      for (const d of docs) {
        if (!d.identifier || seen.has(d.identifier)) continue;
        seen.add(d.identifier);
        const isVid =
          d.mediatype === 'movies' || d.identifier.toUpperCase().includes('VIDEO');
        candidateIdentifiers.push({
          id: d.identifier,
          preferVideo: isVid,
          title: String(d.title || cleanName),
        });
      }
      if (candidateIdentifiers.some((c) => c.preferVideo)) break;
    } catch {
      // try next query
    }
  }

  // Sort video items ahead of audio items
  candidateIdentifiers.sort((a, b) => Number(b.preferVideo) - Number(a.preferVideo));

  // Extract real direct MP4 / MP3 streams from the best matching Archive item
  for (const cand of candidateIdentifiers.slice(0, 3)) {
    const directEpisodes = await extractDirectFilesFromArchiveItem(cand.id, cleanName);
    if (directEpisodes.length > 0) {
      episodesCache.set(surahNumber, directEpisodes);
      return directEpisodes;
    }
  }

  // Last-resort fallback to embed if metadata had no standard mp4/mp3 extension
  if (candidateIdentifiers.length > 0) {
    const fallbackList: ShaarawyMediaEpisode[] = candidateIdentifiers.slice(0, 6).map((c, idx) => ({
      id: c.id,
      identifier: c.id,
      title: `خواطر سورة ${cleanName} — الحلقة ${idx + 1}`,
      mediaKind: 'embed',
      streamUrl: '',
      embedUrl: `https://archive.org/embed/${encodeURIComponent(c.id)}`,
    }));
    episodesCache.set(surahNumber, fallbackList);
    return fallbackList;
  }

  episodesCache.set(surahNumber, []);
  return [];
}
