import { ENCYCLOPEDIAS } from './encyclopedias';
import { SCHOLARS_SUMMARIES } from './scholarsSummary';
import { FIQH_SUNNAH_BOOKS } from './fiqhSunnahData';
import { RIYAD_SALIHIN_BOOKS } from './riyadSalihinData';
import {
  AZHAR_BOOKS,
  AZHAR_ENCYCLOPEDIAS,
} from '../yaqeen-atlas/data/azharEncyclopedias';

export const CATALOG_STATS = {
  coreEncyclopedias: ENCYCLOPEDIAS.length,
  scholarEncyclopedias: SCHOLARS_SUMMARIES.length,
  azharYaqeenEncyclopedias: AZHAR_ENCYCLOPEDIAS.length,
  /** Total distinct encyclopedias across core, Grand Scholars, and Al-Azhar/Yaqeen collections */
  totalEncyclopedias:
    ENCYCLOPEDIAS.length + SCHOLARS_SUMMARIES.length + AZHAR_ENCYCLOPEDIAS.length,
  azharYaqeenBooks: AZHAR_BOOKS.length,
  fiqhBooks: FIQH_SUNNAH_BOOKS.length,
  riyadBooks: RIYAD_SALIHIN_BOOKS.length,
  hadithCollections: 9,
  tafsirBooks: 6,
  /** Total readable books & volumes integrated across Yaqeen/Azhar, Fiqh, Hadith & Tafsir */
  totalBooks:
    AZHAR_BOOKS.length +
    FIQH_SUNNAH_BOOKS.length +
    RIYAD_SALIHIN_BOOKS.length +
    9 +
    6,
} as const;

export function toArabicDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}
