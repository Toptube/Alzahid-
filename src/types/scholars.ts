import type { AppLocale } from '../i18n/languages';

export type Localized8 = Record<AppLocale, string>;

export type ScholarCategoryId =
  | 'tafsir'
  | 'fiqh'
  | 'aqidah'
  | 'tazkiyah'
  | 'hadith-seerah'
  | 'science-miracles';

export interface ScholarProof {
  type: 'quran' | 'hadith' | 'scholarly';
  textAr: string;
  translationEn: string;
  sourceAr: string;
  sourceEn: string;
}

export interface ScholarChapter {
  id: string;
  category: ScholarCategoryId;
  title: Localized8;
  summary: Localized8;
  bodyAr: string;
  bodyEn: string;
  keyRulingsAr: string[];
  keyRulingsEn: string[];
  proof: ScholarProof;
  sourceCitationAr: string;
  sourceCitationEn: string;
  azharVerificationNoteAr: string;
  azharVerificationNoteEn: string;
  keywords: string[];
}

export interface ScholarVolume {
  id: string;
  number: number;
  title: Localized8;
  subtitle: Localized8;
  classification: ScholarCategoryId;
  chapters: ScholarChapter[];
}

export interface ScholarEncyclopedia {
  id: string;
  order: number;
  monogramAr: string;
  monogramLatin: string;
  name: Localized8;
  shortName: Localized8;
  epithet: Localized8;
  eraAr: string;
  eraEn: string;
  primaryCategory: ScholarCategoryId;
  categories: ScholarCategoryId[];
  azharAccreditation: Localized8;
  fatwaAlignmentNote: Localized8;
  biography: Localized8;
  signatureQuoteAr: string;
  signatureQuoteEn: string;
  landmarkWorksAr: string[];
  landmarkWorksEn: string[];
  volumes: ScholarVolume[];
}
