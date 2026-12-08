/**
 * Al-Zahid 8-Language Registry & Certified Quran/Tafsir Translation Mapping
 * -------------------------------------------------------------------------
 * Order requested by owner:
 * AR (Primary) -> EN -> FR -> NL -> DE -> TR -> ID -> IT
 * Every Quran translation maps to an officially recognized scholarly edition
 * (Al-Azhar / King Fahd Complex / Diyanet / Kemenag RI / UCOII).
 */

export type AppLocale = 'ar' | 'en' | 'fr' | 'nl' | 'de' | 'tr' | 'id' | 'it';

export interface LocaleDefinition {
  code: AppLocale;
  shortCode: string;
  flag: string;
  nativeName: string;
  arabicName: string;
  dir: 'rtl' | 'ltr';
  quranEditionId: string;
  quranTranslatorAr: string;
  quranTranslatorNative: string;
  authorityAr: string;
  authorityNative: string;
  tafsirEditionId?: string;
}

export const SUPPORTED_LOCALES: LocaleDefinition[] = [
  {
    code: 'ar',
    shortCode: 'AR',
    flag: '🇪🇬',
    nativeName: 'العربية',
    arabicName: 'العربية (الأساسية)',
    dir: 'rtl',
    quranEditionId: 'ar.muyassar',
    quranTranslatorAr: 'التفسير الميسّر ومجمع البحوث الإسلامية بالأزهر الشريف',
    quranTranslatorNative: 'التفسير الميسّر — الأزهر الشريف',
    authorityAr: 'الأزهر الشريف ودار الإفتاء المصرية',
    authorityNative: 'الأزهر الشريف ودار الإفتاء المصرية',
    tafsirEditionId: 'ar.muyassar',
  },
  {
    code: 'en',
    shortCode: 'EN',
    flag: '🇬🇧',
    nativeName: 'English',
    arabicName: 'الإنجليزية',
    dir: 'ltr',
    quranEditionId: 'en.sahih',
    quranTranslatorAr: 'ترجمة معاني القرآن — صحيح إنترناشونال (معتمدة)',
    quranTranslatorNative: 'Sahih International (Verified Translation)',
    authorityAr: 'مجمع البحوث الإسلامية / ترجمة معتمدة',
    authorityNative: 'Al-Azhar & Recognized Scholarly Standard',
  },
  {
    code: 'fr',
    shortCode: 'FR',
    flag: '🇫🇷',
    nativeName: 'Français',
    arabicName: 'الفرنسية',
    dir: 'ltr',
    quranEditionId: 'fr.hamidullah',
    quranTranslatorAr: 'ترجمة د. محمد حميد الله (معتمدة من الأزهر ومجمع الملك فهد)',
    quranTranslatorNative: 'Dr. Muhammad Hamidullah (Traduction reconnue)',
    authorityAr: 'معتمدة من الأزهر الشريف ومجمع الملك فهد',
    authorityNative: 'Reconnue par Al-Azhar & Complexe du Roi Fahd',
  },
  {
    code: 'nl',
    shortCode: 'NL',
    flag: '🇳🇱',
    nativeName: 'Nederlands',
    arabicName: 'الهولندية',
    dir: 'ltr',
    quranEditionId: 'nl.siregar',
    quranTranslatorAr: 'ترجمة سفيان سيريجار الهولندية (معتمدة)',
    quranTranslatorNative: 'Sofian S. Siregar (Erkende Koranvertaling)',
    authorityAr: 'ترجمة إسلامية معتمدة بالهولندية',
    authorityNative: 'Erkende Islamitische Vertaling',
  },
  {
    code: 'de',
    shortCode: 'DE',
    flag: '🇩🇪',
    nativeName: 'Deutsch',
    arabicName: 'الألمانية',
    dir: 'ltr',
    quranEditionId: 'de.bubenheim',
    quranTranslatorAr: 'ترجمة بوبنهايم ونديم إلياس (معتمدة من مجمع الملك فهد والأزهر)',
    quranTranslatorNative: 'A. Bubenheim & N. Elyas (Anerkannte Übersetzung)',
    authorityAr: 'معتمدة من الأزهر ومجمع الملك فهد',
    authorityNative: 'Anerkannt (Al-Azhar / König-Fahd-Komplex)',
  },
  {
    code: 'tr',
    shortCode: 'TR',
    flag: '🇹🇷',
    nativeName: 'Türkçe',
    arabicName: 'التركية',
    dir: 'ltr',
    quranEditionId: 'tr.diyanet',
    quranTranslatorAr: 'ترجمة رئاسة الشؤون الدينية التركية (ديانت — معتمدة)',
    quranTranslatorNative: 'Diyanet İşleri Başkanlığı Meali (Resmî)',
    authorityAr: 'رئاسة الشؤون الدينية التركية (ديانت)',
    authorityNative: 'T.C. Diyanet İşleri Başkanlığı',
  },
  {
    code: 'id',
    shortCode: 'ID',
    flag: '🇮🇩',
    nativeName: 'Bahasa Indonesia',
    arabicName: 'الإندونيسية',
    dir: 'ltr',
    quranEditionId: 'id.indonesian',
    quranTranslatorAr: 'ترجمة وزارة الشؤون الدينية الإندونيسية + تفسير الجلالين',
    quranTranslatorNative: 'Kementerian Agama RI & Tafsir Al-Jalalayn',
    authorityAr: 'وزارة الشؤون الدينية الإندونيسية (معتمدة)',
    authorityNative: 'Kementerian Agama Republik Indonesia',
    tafsirEditionId: 'id.jalalayn',
  },
  {
    code: 'it',
    shortCode: 'IT',
    flag: '🇮🇹',
    nativeName: 'Italiano',
    arabicName: 'الإيطالية',
    dir: 'ltr',
    quranEditionId: 'it.piccardo',
    quranTranslatorAr: 'ترجمة حمزة روبرتو بيكاردو الإيطالية (معتمدة)',
    quranTranslatorNative: 'Hamza Roberto Piccardo (Traduzione Riconosciuta)',
    authorityAr: 'اتحاد الجاليات الإسلامية بإيطاليا (UCOII)',
    authorityNative: 'Riconosciuta UCOII / Standard Accademico',
  },
];

export const LOCALE_MAP: Record<AppLocale, LocaleDefinition> = SUPPORTED_LOCALES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<AppLocale, LocaleDefinition>
);

export function isSupportedLocale(val: string | null | undefined): val is AppLocale {
  return Boolean(val && val in LOCALE_MAP);
}

/**
 * Maps Prayer City / Country to a suggested AppLocale
 */
export function suggestLocaleFromCityId(cityId: string): AppLocale {
  const c = cityId.toLowerCase();
  if (c === 'paris') return 'fr';
  if (c === 'istanbul') return 'tr';
  if (c === 'london' || c === 'newyork') return 'en';
  return 'ar';
}
