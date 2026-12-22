import { ENCYCLOPEDIAS } from './encyclopedias';
import { SCHOLARS_SUMMARIES } from './scholarsSummary';

// Verified catalog counts (kept static here so Home boot never downloads heavy book datasets just to read .length)
const AZHAR_ENCYCLOPEDIAS_COUNT = 66;
const AZHAR_BOOKS_COUNT = 89;
const FIQH_SUNNAH_BOOKS_COUNT = 16;
const RIYAD_SALIHIN_BOOKS_COUNT = 10;

const ISLAMIC_CORE_COUNT = ENCYCLOPEDIAS.filter((e) => e.group === 'islamic').length;
const HUMAN_CORE_COUNT = ENCYCLOPEDIAS.filter((e) => e.group === 'human').length;
const TOOLS_CORE_COUNT = ENCYCLOPEDIAS.filter((e) => e.group === 'tools').length;

export const CATALOG_STATS = {
  coreEncyclopedias: ENCYCLOPEDIAS.length,
  islamicCoreCount: ISLAMIC_CORE_COUNT,
  humanCoreCount: HUMAN_CORE_COUNT,
  toolsCoreCount: TOOLS_CORE_COUNT,
  scholarEncyclopedias: SCHOLARS_SUMMARIES.length,
  azharYaqeenEncyclopedias: AZHAR_ENCYCLOPEDIAS_COUNT,
  /** Total distinct encyclopedias across core, Grand Scholars, and Al-Azhar/Yaqeen collections */
  totalEncyclopedias:
    ENCYCLOPEDIAS.length + SCHOLARS_SUMMARIES.length + AZHAR_ENCYCLOPEDIAS_COUNT,
  azharYaqeenBooks: AZHAR_BOOKS_COUNT,
  fiqhBooks: FIQH_SUNNAH_BOOKS_COUNT,
  riyadBooks: RIYAD_SALIHIN_BOOKS_COUNT,
  hadithCollections: 9,
  tafsirBooks: 6,
  /** Total readable books & volumes integrated across Yaqeen/Azhar, Fiqh, Hadith & Tafsir */
  totalBooks:
    AZHAR_BOOKS_COUNT +
    FIQH_SUNNAH_BOOKS_COUNT +
    RIYAD_SALIHIN_BOOKS_COUNT +
    9 +
    6,
} as const;

export function toArabicDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}
