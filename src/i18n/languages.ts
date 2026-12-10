/**
 * Al-Zahid 9-Language Registry & Certified Quran/Tafsir Translation Mapping
 * -------------------------------------------------------------------------
 * Supported locales:
 * AR (Primary) -> EN -> ES -> FR -> NL -> DE -> TR -> ID -> IT
 * Every Quran translation maps to an officially recognized scholarly edition
 * (Al-Azhar / King Fahd Complex / Diyanet / Kemenag RI / UCOII / Isa García).
 */

export type AppLocale = 'ar' | 'en' | 'es' | 'fr' | 'nl' | 'de' | 'tr' | 'id' | 'it';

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
  /** Optional Al-Quran Cloud edition for localized Tafsir/secondary scholarly translation */
  tafsirEditionId?: string;
  /** Optional spa5k/tafsir_api verified translated Tafsir slug (e.g. french-mokhtasar) */
  tafsirApiSlug?: string;
  /** Human-readable localized Tafsir title */
  tafsirNameAr: string;
  tafsirNameNative: string;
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
    tafsirNameAr: 'التفسير الميسّر والوسيط للأزهر الشريف',
    tafsirNameNative: 'التفسير الميسّر والوسيط — الأزهر الشريف',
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
    tafsirApiSlug: 'en-tafsir-al-mukhtasar',
    tafsirNameAr: 'المختصر في تفسير القرآن الكريم (مترجم للإنجليزية)',
    tafsirNameNative: 'Al-Mukhtasar fi Tafsir Al-Quran (English)',
  },
  {
    code: 'es',
    shortCode: 'ES',
    flag: '🇪🇸',
    nativeName: 'Español',
    arabicName: 'الإسبانية',
    dir: 'ltr',
    quranEditionId: 'es.garcia',
    quranTranslatorAr: 'ترجمة الشيخ محمد عيسى غارسيا لمعاني القرآن الكريم (معتمدة)',
    quranTranslatorNative: 'Sheikh Muhammad Isa García (Traducción Reconocida)',
    authorityAr: 'ترجمة إسلامية معاصرة معتمدة بالإسبانية',
    authorityNative: 'Traducción Islámica Contemporánea Reconocida',
    tafsirEditionId: 'es.asad',
    tafsirNameAr: 'بيان معاني القرآن الكريم بالإسبانية (غارسيا ومحمد أسد)',
    tafsirNameNative: 'Significado y Explicación del Corán (García & Asad)',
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
    tafsirApiSlug: 'french-mokhtasar',
    tafsirNameAr: 'المختصر في تفسير القرآن الكريم (مترجم للفرنسية)',
    tafsirNameNative: 'Al-Mukhtasar — Explication du Coran (Français)',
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
    tafsirEditionId: 'nl.leemhuis',
    tafsirNameAr: 'بيان معاني الآية بالهولندية (سيريجار وليمهويس)',
    tafsirNameNative: 'Verklarende Vertaling & Toelichting (Siregar & Leemhuis)',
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
    tafsirEditionId: 'de.khoury',
    tafsirNameAr: 'بيان المعاني المعتمد بالألمانية (بوبنهايم وخوري)',
    tafsirNameNative: 'Kommentierte Bedeutung (Bubenheim & Prof. Khoury)',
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
    tafsirApiSlug: 'turkish-mokhtasar',
    tafsirNameAr: 'المختصر في تفسير القرآن الكريم (مترجم للتركية)',
    tafsirNameNative: 'El-Muhtasar Kur’an Tefsiri (Türkçe)',
  },
  {
    code: 'id',
    shortCode: 'ID',
    flag: '🇮🇩',
    nativeName: 'Bahasa Indonesia',
    arabicName: 'الإندونيسية',
    dir: 'ltr',
    quranEditionId: 'id.indonesian',
    quranTranslatorAr: 'ترجمة وزارة الشؤون الدينية الإندونيسية + تفسير الجلالين والمختصر',
    quranTranslatorNative: 'Kementerian Agama RI & Tafsir Al-Mukhtasar',
    authorityAr: 'وزارة الشؤون الدينية الإندونيسية (معتمدة)',
    authorityNative: 'Kementerian Agama Republik Indonesia',
    tafsirEditionId: 'id.jalalayn',
    tafsirApiSlug: 'indonesian-mokhtasar',
    tafsirNameAr: 'المختصر في التفسير وتفسير الجلالين (بالإندونيسية)',
    tafsirNameNative: 'Tafsir Al-Mukhtasar & Al-Jalalayn (Bahasa Indonesia)',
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
    tafsirApiSlug: 'italian-mokhtasar',
    tafsirNameAr: 'المختصر في تفسير القرآن الكريم (مترجم للإيطالية)',
    tafsirNameNative: 'Al-Mukhtasar — Commento del Corano (Italiano)',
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
  if (c === 'madrid' || c === 'barcelona' || c === 'mexico' || c === 'bogota' || c === 'buenosaires') {
    return 'es';
  }
  if (c === 'london' || c === 'newyork') return 'en';
  return 'ar';
}
