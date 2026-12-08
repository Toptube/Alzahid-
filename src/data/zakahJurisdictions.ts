/**
 * Country-Linked Official Zakah Jurisdictions & Fatwa Authorities
 * ---------------------------------------------------------------
 * Automatically maps the user's chosen Prayer City to their country's
 * recognized Islamic Fatwa Authority, Nisab gold karat standard, currency,
 * and authoritative scholarly guidance.
 */

export type ZakahCountryId =
  | 'EG'
  | 'SA'
  | 'AE'
  | 'KW'
  | 'QA'
  | 'JO'
  | 'MA'
  | 'GLOBAL';

export interface ZakahJurisdiction {
  id: ZakahCountryId;
  countryAr: string;
  countryEn: string;
  authorityAr: string;
  authorityEn: string;
  currencyCode: string;
  currencyAr: string;
  nisabKarat: 21 | 24;
  nisabGrams: number; // 85g gold standard
  defaultGold24Price: number; // Approximate editable price per gram in local currency
  defaultGold21Price: number; // Approximate editable price per gram in local currency
  rulingSummaryAr: string;
  rulingSummaryEn: string;
  jewelryNoteAr: string;
  jewelryNoteEn: string;
}

export const ZAKAH_JURISDICTIONS: Record<ZakahCountryId, ZakahJurisdiction> = {
  EG: {
    id: 'EG',
    countryAr: 'مصر',
    countryEn: 'Egypt',
    authorityAr: 'الأزهر الشريف ودار الإفتاء المصرية',
    authorityEn: 'Al-Azhar Al-Sharif & Dar Al-Ifta Al-Misriyyah',
    currencyCode: 'EGP',
    currencyAr: 'ج.م',
    nisabKarat: 21,
    nisabGrams: 85,
    defaultGold24Price: 4680,
    defaultGold21Price: 4100,
    rulingSummaryAr:
      'تعتمد دار الإفتاء المصرية والأزهر الشريف نصاب زكاة المال بقيمة ٨٥ جراماً من الذهب عيار ٢١، وتجب الزكاة بنسبة ٢.٥٪ (ربع العشر) بعد بلوغ النصاب وحولان الحول القمري.',
    rulingSummaryEn:
      'Dar Al-Ifta Al-Misriyyah & Al-Azhar calculate the Zakah Nisab as 85 grams of 21-karat gold, due at 2.5% after one lunar year.',
    jewelryNoteAr:
      'وفق فتوى دار الإفتاء المصرية: لا زكاة على حُليّ المرأة الذهبي المعدّ للزينة المعتادة، وتجب الزكاة في السبائك والجنيهات الذهبية والذهب المدّخر للاستثمار.',
    jewelryNoteEn:
      'Per Dar Al-Ifta Al-Misriyyah: Personal-wear gold jewelry is exempt; gold bullion, coins, and investment gold are zakatable.',
  },
  SA: {
    id: 'SA',
    countryAr: 'المملكة العربية السعودية',
    countryEn: 'Saudi Arabia',
    authorityAr: 'هيئة كبار العلماء واللجنة الدائمة للإفتاء',
    authorityEn: 'Council of Senior Scholars & Permanent Committee (KSA)',
    currencyCode: 'SAR',
    currencyAr: 'ر.س',
    nisabKarat: 24,
    nisabGrams: 85,
    defaultGold24Price: 355,
    defaultGold21Price: 311,
    rulingSummaryAr:
      'يُحتسب نصاب الذهب الخالص في المملكة بـ ٨٥ جراماً من الذهب عيار ٢٤، وتُخرج الزكاة بمقدار ٢.٥٪ عن المال المدّخر وعروض التجارة والذهب إذا بلغ النصاب وحال عليه الحول الهجري.',
    rulingSummaryEn:
      'The Permanent Committee sets Nisab at 85g of pure 24k gold, with 2.5% due on savings, gold, and trade goods held for one Hijri year.',
    jewelryNoteAr:
      'تُفتي اللجنة الدائمة بوجوب الزكاة في حُليّ الذهب إذا بلغ النصاب (٨٥ جراماً خالصاً) احتياطاً وإبراءً للذمة، وإن كان فيه خلاف معتبر بين المذاهب.',
    jewelryNoteEn:
      'The Permanent Committee advises paying Zakah on gold jewelry reaching 85g pure gold as a precaution.',
  },
  AE: {
    id: 'AE',
    countryAr: 'الإمارات العربية المتحدة',
    countryEn: 'United Arab Emirates',
    authorityAr: 'مجلس الإمارات للإفتاء الشرعي وصندوق الزكاة',
    authorityEn: 'UAE Fatwa Council & Zakat Fund',
    currencyCode: 'AED',
    currencyAr: 'د.إ',
    nisabKarat: 24,
    nisabGrams: 85,
    defaultGold24Price: 348,
    defaultGold21Price: 305,
    rulingSummaryAr:
      'يعتمد صندوق الزكاة ومجلس الإمارات للإفتاء نصاب ٨٥ جراماً من الذهب الخالص (عيار ٢٤) وبنسبة ٢.٥٪ عند تمام الحول القمري.',
    rulingSummaryEn:
      'UAE Fatwa Council & Zakat Fund use 85g of pure 24k gold as the Nisab benchmark at 2.5% per lunar year.',
    jewelryNoteAr:
      'لا زكاة على الحليّ المعدّ للاستعمال الشخصي المعتاد عند جمهور المالكية والشافعية والحنابلة، وتجب في الذهب المدّخر.',
    jewelryNoteEn:
      'Regular personal-wear jewelry is exempt per majority opinion; stored bullion/coins are zakatable.',
  },
  KW: {
    id: 'KW',
    countryAr: 'دولة الكويت',
    countryEn: 'Kuwait',
    authorityAr: 'بيت الزكاة الكويتي والهيئة الشرعية',
    authorityEn: 'Kuwait Zakat House Sharia Board',
    currencyCode: 'KWD',
    currencyAr: 'د.ك',
    nisabKarat: 24,
    nisabGrams: 85,
    defaultGold24Price: 29,
    defaultGold21Price: 25.4,
    rulingSummaryAr:
      'يعتمد بيت الزكاة الكويتي نصاب ٨٥ جراماً من الذهب الخالص عيار ٢٤ بنسبة ٢.٥٪ للحول الهجري (أو ٢.٥٧٧٪ للحول الميلادي).',
    rulingSummaryEn:
      'Kuwait Zakat House sets Nisab at 85g pure 24k gold at 2.5% per Hijri year.',
    jewelryNoteAr:
      'لا زكاة في الحليّ المباح المعدّ للزينة، وتجب في السبائك والمدخرات.',
    jewelryNoteEn: 'Personal jewelry is exempt; savings and bullion are zakatable.',
  },
  QA: {
    id: 'QA',
    countryAr: 'دولة قطر',
    countryEn: 'Qatar',
    authorityAr: 'صندوق الزكاة — وزارة الأوقاف القطرية',
    authorityEn: 'Qatar Zakat Fund (Awqaf)',
    currencyCode: 'QAR',
    currencyAr: 'ر.ق',
    nisabKarat: 24,
    nisabGrams: 85,
    defaultGold24Price: 345,
    defaultGold21Price: 302,
    rulingSummaryAr:
      'يعتمد صندوق الزكاة القطري نصاب ٨٥ جراماً من الذهب عيار ٢٤ وتُخرج الزكاة بواقع ٢.٥٪ بعد حولان الحول.',
    rulingSummaryEn: 'Qatar Zakat Fund sets Nisab at 85g 24k gold at 2.5% annually.',
    jewelryNoteAr:
      'تجب الزكاة في الذهب المدّخر والسبائك، ويُعفى حليّ الاستعمال المعتاد.',
    jewelryNoteEn: 'Bullion & investment gold are zakatable; everyday jewelry is exempt.',
  },
  JO: {
    id: 'JO',
    countryAr: 'المملكة الأردنية الهاشمية',
    countryEn: 'Jordan',
    authorityAr: 'دائرة الإفتاء العام الأردنية',
    authorityEn: 'General Iftaa Department of Jordan',
    currencyCode: 'JOD',
    currencyAr: 'د.أ',
    nisabKarat: 24,
    nisabGrams: 85,
    defaultGold24Price: 67,
    defaultGold21Price: 58.6,
    rulingSummaryAr:
      'تعتمد دائرة الإفتاء العام الأردنية نصاب ٨٥ جراماً من الذهب الخالص عيار ٢٤ بنسبة ٢.٥٪ بعد مرور حول قمري كامل.',
    rulingSummaryEn: 'Jordan Iftaa Department uses 85g pure 24k gold at 2.5% per lunar year.',
    jewelryNoteAr:
      'حليّ المرأة المعتاد للزينة لا زكاة فيه وفق المعتمد في دائرة الإفتاء الأردنية.',
    jewelryNoteEn: 'Standard personal-wear jewelry is exempt per Jordan Iftaa Department.',
  },
  MA: {
    id: 'MA',
    countryAr: 'المملكة المغربية',
    countryEn: 'Morocco',
    authorityAr: 'المجلس العلمي الأعلى بالمغرب',
    authorityEn: 'Higher Council of Ulema (Morocco)',
    currencyCode: 'MAD',
    currencyAr: 'د.م',
    nisabKarat: 24,
    nisabGrams: 85,
    defaultGold24Price: 930,
    defaultGold21Price: 814,
    rulingSummaryAr:
      'يعتمد المجلس العلمي الأعلى (وفق المذهب المالكي) نصاب ٨٥ جراماً من الذهب بنسبة ربع العشر (٢.٥٪) بعد تمام الحول.',
    rulingSummaryEn: 'Morocco Higher Council of Ulema (Maliki school) uses 85g gold at 2.5%.',
    jewelryNoteAr:
      'وفق المذهب المالكي المعتمد: لا زكاة في حليّ المرأة المباح المعدّ للزينة.',
    jewelryNoteEn: 'Per the Maliki school, personal-wear jewelry is exempt.',
  },
  GLOBAL: {
    id: 'GLOBAL',
    countryAr: 'دولي (بالدولار الأمريكي)',
    countryEn: 'International (USD)',
    authorityAr: 'مجمع الفقه الإسلامي الدولي',
    authorityEn: 'International Islamic Fiqh Academy (IIFA)',
    currencyCode: 'USD',
    currencyAr: '$',
    nisabKarat: 24,
    nisabGrams: 85,
    defaultGold24Price: 95,
    defaultGold21Price: 83,
    rulingSummaryAr:
      'يعتمد مجمع الفقه الإسلامي الدولي نصاب ٨٥ جراماً من الذهب الخالص (عيار ٢٤) وتُخرج الزكاة بنسبة ٢.٥٪ بعد مرور حول قمري.',
    rulingSummaryEn: 'IIFA sets Nisab at 85g pure 24k gold at 2.5% per lunar year.',
    jewelryNoteAr:
      'تجب الزكاة في الذهب المدّخر والاستثماري، وتُراجع فتوى بلدك في حُليّ الزينة المعتاد.',
    jewelryNoteEn: 'Investment gold is zakatable; follow your local authority for personal jewelry.',
  },
};

export const ZAKAH_COUNTRY_LIST: ZakahJurisdiction[] = [
  ZAKAH_JURISDICTIONS.EG,
  ZAKAH_JURISDICTIONS.SA,
  ZAKAH_JURISDICTIONS.AE,
  ZAKAH_JURISDICTIONS.KW,
  ZAKAH_JURISDICTIONS.QA,
  ZAKAH_JURISDICTIONS.JO,
  ZAKAH_JURISDICTIONS.MA,
  ZAKAH_JURISDICTIONS.GLOBAL,
];

export function detectCountryFromPrayerCity(cityId?: string, ianaTz?: string): ZakahCountryId {
  const c = (cityId || '').toLowerCase();
  const tz = (ianaTz || '').toLowerCase();
  if (
    ['cairo', 'giza', 'alexandria', 'mansoura', 'tanta', 'assiut', 'aswan'].includes(c) ||
    tz.includes('cairo')
  ) {
    return 'EG';
  }
  if (['makkah', 'madinah', 'riyadh', 'jeddah'].includes(c) || tz.includes('riyadh')) {
    return 'SA';
  }
  if (c === 'dubai' || tz.includes('dubai')) return 'AE';
  if (c === 'kuwait' || tz.includes('kuwait')) return 'KW';
  if (c === 'doha' || tz.includes('qatar')) return 'QA';
  if (c === 'amman' || tz.includes('amman')) return 'JO';
  if (c === 'casablanca' || tz.includes('casablanca')) return 'MA';
  return 'EG';
}
