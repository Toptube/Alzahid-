import type { ScholarCategoryId, ScholarChapter, ScholarEncyclopedia, ScholarVolume } from '../types/scholars';
import { SCHOLARS_01_02 } from './scholars01_02';
import { SCHOLARS_03_04 } from './scholars03_04';
import { SCHOLARS_05_06 } from './scholars05_06';
import { SCHOLARS_07_08 } from './scholars07_08';
import { SCHOLARS_09_10 } from './scholars09_10';
import { SCHOLARS_11_12 } from './scholars11_12';
import { SCHOLAR_13_TAYEB } from './scholar13_tayeb';
import { SCHOLARS_14_15 } from './scholars14_15';
import { SCHOLARS_16_18 } from './scholars16_18';
import { IMAM_SHAFII_SCHOLAR_ENCYCLOPEDIA } from './kitabAlUmmData';
import { GHAZALI_EXTRA_SCHOLAR_VOLUMES } from './ghazaliCompleteEncyclopediaData';
import { loc8 } from './scholarsHelpers';

const ENRICHED_SCHOLARS_11_12: ScholarEncyclopedia[] = SCHOLARS_11_12.map((scholar) => {
  if (scholar.id !== 'abu-hamid-ghazali') return scholar;
  return {
    ...scholar,
    categories: Array.from(new Set([...scholar.categories, 'fiqh'])),
    epithet: loc8(
      'مجدّد القرن الخامس الهجري · صاحب «إحياء علوم الدين» وثلاثية الشافعية «البسيط والوسيط والوجيز» و«المستصفى»',
      'Reviver of the 5th Century AH · Author of “Ihya’ Ulum al-Din”, the Shafi‘i Trilogy “Al-Basit, Al-Wasit, Al-Wajiz” & “Al-Mustasfa”',
      'Rénovateur du Ve siècle · Auteur de « Ihyâ’ ‘Ulûm al-Dîn », de la trilogie « Al-Basît, Al-Wasît, Al-Wajîz » et d’« Al-Mustasfâ »',
      'Vernieuwer van de 5e eeuw H · Auteur van Ihya’ Ulum al-Din, Al-Basit, Al-Wasit, Al-Wajiz & Al-Mustasfa',
      'Erneuerer des 5. Jh. n. H. · Autor von Ihya’ Ulum al-Din, Al-Basit, Al-Wasit, Al-Wajiz & Al-Mustasfa',
      '5. Yüzyıl Müceddidi · İhyâu Ulûmi’d-Dîn, el-Basît/el-Vasît/el-Vecîz ve el-Mustasfâ Müellifi',
      'Mujaddid Abad ke-5 H · Penulis Ihya’ Ulumuddin, Al-Basith/Al-Wasith/Al-Wajiz & Al-Mustashfa',
      'Rinnovatore del V secolo · Autore di Ihya’ Ulum al-Din, Al-Basit, Al-Wasit, Al-Wajiz e Al-Mustasfa'
    ),
    landmarkWorksAr: [
      ...scholar.landmarkWorksAr,
      'البسيط والوسيط والوجيز في الفقه الشافعي (الثلاثية الفقهية الكبرى)',
    ],
    landmarkWorksEn: [
      ...scholar.landmarkWorksEn,
      'Al-Basit, Al-Wasit & Al-Wajiz in Shafi‘i Jurisprudence (The Great Fiqh Trilogy)',
    ],
    volumes: [...scholar.volumes, ...GHAZALI_EXTRA_SCHOLAR_VOLUMES],
  };
});

/**
 * Extensible Grand Scholars' Library Registry (19 Al-Azhar / Sunni verified encyclopedias).
 * Additional scholar modules can be appended here cleanly at any time.
 */
export const SCHOLARS_ENCYCLOPEDIAS: ScholarEncyclopedia[] = [
  ...SCHOLAR_13_TAYEB,
  ...SCHOLARS_01_02,
  ...SCHOLARS_03_04,
  ...SCHOLARS_05_06,
  ...SCHOLARS_07_08,
  ...SCHOLARS_09_10,
  IMAM_SHAFII_SCHOLAR_ENCYCLOPEDIA,
  ...ENRICHED_SCHOLARS_11_12,
  ...SCHOLARS_14_15,
  ...SCHOLARS_16_18,
].sort((a, b) => a.order - b.order);

export const SCHOLARS_MAP: Record<string, ScholarEncyclopedia> = Object.fromEntries(
  SCHOLARS_ENCYCLOPEDIAS.map((s) => [s.id, s])
);

export const SCHOLAR_CATEGORIES: ScholarCategoryId[] = [
  'tafsir',
  'fiqh',
  'aqidah',
  'tazkiyah',
  'hadith-seerah',
  'science-miracles',
];

export function getScholarById(id: string): ScholarEncyclopedia | undefined {
  return SCHOLARS_MAP[id];
}

export function getScholarAdjacent(id: string): {
  prev: ScholarEncyclopedia;
  next: ScholarEncyclopedia;
  index: number;
  total: number;
} {
  const total = SCHOLARS_ENCYCLOPEDIAS.length;
  const idx = SCHOLARS_ENCYCLOPEDIAS.findIndex((s) => s.id === id);
  const safeIdx = idx >= 0 ? idx : 0;
  const prev = SCHOLARS_ENCYCLOPEDIAS[(safeIdx - 1 + total) % total];
  const next = SCHOLARS_ENCYCLOPEDIAS[(safeIdx + 1) % total];
  return { prev, next, index: safeIdx, total };
}

export function getScholarAllChapters(scholar: ScholarEncyclopedia): Array<{
  volume: ScholarVolume;
  chapter: ScholarChapter;
}> {
  const list: Array<{ volume: ScholarVolume; chapter: ScholarChapter }> = [];
  for (const volume of scholar.volumes) {
    for (const chapter of volume.chapters) {
      list.push({ volume, chapter });
    }
  }
  return list;
}

export function getTotalScholarChaptersCount(): number {
  return SCHOLARS_ENCYCLOPEDIAS.reduce(
    (sum, s) => sum + s.volumes.reduce((vSum, v) => vSum + v.chapters.length, 0),
    0
  );
}

// Persistent localStorage state for chapter reading progress & bookmarks
const READ_STORAGE_KEY = 'zahed_scholars_read_chapters_v1';
const BOOKMARK_STORAGE_KEY = 'zahed_scholars_bookmarked_chapters_v1';

export function loadScholarReadChapters(): string[] {
  try {
    const raw = window.localStorage.getItem(READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveScholarReadChapters(ids: string[]): void {
  try {
    window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}

export function loadScholarBookmarkedChapters(): string[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveScholarBookmarkedChapters(ids: string[]): void {
  try {
    window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}
