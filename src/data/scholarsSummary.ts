import type { AppLocale } from '../i18n/languages';
import type { Localized8, ScholarCategoryId } from '../types/scholars';

export function pickScholarLoc8(map: Localized8, locale: AppLocale): string {
  return map[locale] || map.en || map.ar;
}

export interface ScholarSummaryItem {
  id: string;
  order: number;
  name: { ar: string; en: string };
  shortName: Localized8;
  epithet: { ar: string; en: string };
  monogramAr: string;
  monogramLatin: string;
  primaryCategory: ScholarCategoryId;
  volumesCount: number;
  chaptersCount: number;
}

export const SCHOLARS_SUMMARIES: ScholarSummaryItem[] = [
  {
    "id": "ahmed-el-tayeb",
    "order": 0,
    "name": {
      "ar": "فضيلة الإمام الأكبر أ.د. أحمد الطيب",
      "en": "Grand Imam Prof. Dr. Ahmed Al-Tayeb"
    },
    "shortName": {
      "ar": "الإمام الأكبر أحمد الطيب",
      "en": "Grand Imam Al-Tayeb",
      "es": "Grand Imam Al-Tayeb",
      "fr": "Grand Imam Al-Tayeb",
      "nl": "Grootimam Al-Tayeb",
      "de": "Großimam Al-Tayeb",
      "tr": "Büyük İmam et-Tayyib",
      "id": "Imam Besar Ath-Thayyib",
      "it": "Grande Imam Al-Tayeb"
    },
    "epithet": {
      "ar": "شيخ الأزهر الشريف · رئيس مجلس حكماء المسلمين وأستاذ العقيدة والفلسفة",
      "en": "Grand Imam of Al-Azhar Al-Sharif · Chairman of the Muslim Council of Elders & Professor of Creed & Philosophy"
    },
    "monogramAr": "ط",
    "monogramLatin": "AT",
    "primaryCategory": "aqidah",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "shaarawi",
    "order": 1,
    "name": {
      "ar": "الإمام محمد متولي الشعراوي",
      "en": "Imam Muhammad Metwalli Al-Shaarawi"
    },
    "shortName": {
      "ar": "الإمام الشعراوي",
      "en": "Imam Al-Shaarawi",
      "es": "Imam Al-Shaarawi",
      "fr": "Imam Al-Shaarawi",
      "nl": "Imam Al-Shaarawi",
      "de": "Imam Al-Shaarawi",
      "tr": "İmam eş-Şa‘râvî",
      "id": "Imam Asy-Sya’rawi",
      "it": "Imam Al-Shaarawi"
    },
    "epithet": {
      "ar": "إمام الدعاة · عالم الأزهر الشريف وعضو مجمع البحوث الإسلامية",
      "en": "Imam of Callers · Al-Azhar Scholar & Islamic Research Academy Member"
    },
    "monogramAr": "ش",
    "monogramLatin": "MS",
    "primaryCategory": "tafsir",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "mustafa-mahmoud",
    "order": 2,
    "name": {
      "ar": "الدكتور مصطفى محمود",
      "en": "Dr. Mustafa Mahmoud"
    },
    "shortName": {
      "ar": "د. مصطفى محمود",
      "en": "Dr. Mustafa Mahmoud",
      "es": "Dr. Mustafa Mahmoud",
      "fr": "Dr Mustafa Mahmoud",
      "nl": "Dr. Mustafa Mahmoud",
      "de": "Dr. Mustafa Mahmoud",
      "tr": "Dr. Mustafa Mahmûd",
      "id": "Dr. Mustafa Mahmud",
      "it": "Dott. Mustafa Mahmoud"
    },
    "epithet": {
      "ar": "مفكّر «العلم والإيمان» · الطبيب والفيلسوف والأديب",
      "en": "Thinker of “Science & Faith” · Physician, Philosopher & Author"
    },
    "monogramAr": "م",
    "monogramLatin": "MM",
    "primaryCategory": "science-miracles",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "muhammad-ghazali",
    "order": 3,
    "name": {
      "ar": "الشيخ محمد الغزالي",
      "en": "Sheikh Muhammad Al-Ghazali"
    },
    "shortName": {
      "ar": "الشيخ محمد الغزالي",
      "en": "Sh. Muhammad Al-Ghazali",
      "es": "Sh. Muhammad Al-Ghazali",
      "fr": "Ch. M. Al-Ghazali",
      "nl": "Sh. M. Al-Ghazali",
      "de": "Sch. M. Al-Ghazali",
      "tr": "Muhammed el-Gazâlî",
      "id": "Syekh M. Al-Ghazali",
      "it": "Sh. M. Al-Ghazali"
    },
    "epithet": {
      "ar": "عالم الأزهر وأديب الدعوة ومجدّد الفكر والأخلاق",
      "en": "Al-Azhar Scholar · Master of Ethics, Seerah & Renewal"
    },
    "monogramAr": "غ",
    "monogramLatin": "MG",
    "primaryCategory": "tazkiyah",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "sayyid-sabiq",
    "order": 4,
    "name": {
      "ar": "الشيخ السيد سابق",
      "en": "Sheikh Sayyid Sabiq"
    },
    "shortName": {
      "ar": "الشيخ السيد سابق",
      "en": "Sh. Sayyid Sabiq",
      "es": "Sh. Sayyid Sabiq",
      "fr": "Ch. Sayyid Sabiq",
      "nl": "Sh. Sayyid Sabiq",
      "de": "Sch. Sayyid Sabiq",
      "tr": "Seyyid Sâbık",
      "id": "Syekh Sayyid Sabiq",
      "it": "Sh. Sayyid Sabiq"
    },
    "epithet": {
      "ar": "عالم الأزهر ومؤلف موسوعة «فقه السنّة»",
      "en": "Al-Azhar Jurist · Author of “Fiqh al-Sunnah”"
    },
    "monogramAr": "س",
    "monogramLatin": "SS",
    "primaryCategory": "fiqh",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "shaltout",
    "order": 5,
    "name": {
      "ar": "الإمام الأكبر محمود شلتوت",
      "en": "Grand Imam Mahmoud Shaltout"
    },
    "shortName": {
      "ar": "الإمام محمود شلتوت",
      "en": "Imam M. Shaltout",
      "es": "Imam M. Shaltout",
      "fr": "Imam M. Chaltout",
      "nl": "Imam M. Shaltout",
      "de": "Imam M. Schaltut",
      "tr": "Mahmûd Şeltût",
      "id": "Imam M. Syaltut",
      "it": "Imam M. Shaltout"
    },
    "epithet": {
      "ar": "شيخ الأزهر الأسبق ومجدّد الفقه المقارن والتفسير الموضوعي",
      "en": "Former Grand Imam of Al-Azhar · Pioneer of Comparative Fiqh & Renewal"
    },
    "monogramAr": "م",
    "monogramLatin": "MS",
    "primaryCategory": "fiqh",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "abu-zahra",
    "order": 6,
    "name": {
      "ar": "الإمام محمد أبو زهرة",
      "en": "Imam Muhammad Abu Zahra"
    },
    "shortName": {
      "ar": "الإمام أبو زهرة",
      "en": "Imam Abu Zahra",
      "es": "Imam Abu Zahra",
      "fr": "Imam Abu Zahra",
      "nl": "Imam Abu Zahra",
      "de": "Imam Abu Zahra",
      "tr": "Muhammed Ebû Zehre",
      "id": "Imam Abu Zahrah",
      "it": "Imam Abu Zahra"
    },
    "epithet": {
      "ar": "شيخ الفقهاء والأصوليين · عضو مجمع البحوث الإسلامية بالأزهر",
      "en": "Dean of Jurists & Usul Scholars · Al-Azhar Research Academy"
    },
    "monogramAr": "ز",
    "monogramLatin": "AZ",
    "primaryCategory": "fiqh",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "abdelhalim-mahmoud",
    "order": 7,
    "name": {
      "ar": "الإمام الأكبر عبد الحليم محمود",
      "en": "Grand Imam Abdel-Halim Mahmoud"
    },
    "shortName": {
      "ar": "الإمام عبد الحليم محمود",
      "en": "Imam A. Mahmoud",
      "es": "Imam A. Mahmoud",
      "fr": "Imam A. Mahmoud",
      "nl": "Imam A. Mahmoud",
      "de": "Imam A. Mahmoud",
      "tr": "Abdülhalîm Mahmûd",
      "id": "Imam A. Mahmud",
      "it": "Imam A. Mahmoud"
    },
    "epithet": {
      "ar": "شيخ الأزهر الأسبق · إمام التزكية والفلسفة الإسلامية والعقيدة الراسخة",
      "en": "Former Grand Imam of Al-Azhar · Master of Spiritual Purification & Islamic Thought"
    },
    "monogramAr": "ح",
    "monogramLatin": "AM",
    "primaryCategory": "tazkiyah",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "tantawi",
    "order": 8,
    "name": {
      "ar": "الإمام الأكبر محمد سيد طنطاوي",
      "en": "Grand Imam Muhammad Sayyid Tantawi"
    },
    "shortName": {
      "ar": "الإمام سيد طنطاوي",
      "en": "Imam M. S. Tantawi",
      "es": "Imam M. S. Tantawi",
      "fr": "Imam M. S. Tantawi",
      "nl": "Imam M. S. Tantawi",
      "de": "Imam M. S. Tantawi",
      "tr": "M. Seyyid Tantâvî",
      "id": "Imam M. S. Thanthawi",
      "it": "Imam M. S. Tantawi"
    },
    "epithet": {
      "ar": "شيخ الأزهر ومفتي الديار المصرية الأسبق · صاحب التفسير الوسيط للقرآن الكريم",
      "en": "Former Grand Imam of Al-Azhar & Grand Mufti · Author of Al-Tafsir Al-Wasit"
    },
    "monogramAr": "ط",
    "monogramLatin": "MT",
    "primaryCategory": "tafsir",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "draz",
    "order": 9,
    "name": {
      "ar": "الشيخ محمد عبد الله دراز",
      "en": "Sheikh Dr. Muhammad Abdullah Draz"
    },
    "shortName": {
      "ar": "الشيخ محمد دراز",
      "en": "Sheikh M. A. Draz",
      "es": "Sheikh M. A. Draz",
      "fr": "Cheikh M. A. Draz",
      "nl": "Sheikh M. A. Draz",
      "de": "Scheich M. A. Draz",
      "tr": "M. Abdullah Draz",
      "id": "Syekh M. A. Darraz",
      "it": "Sceicco M. A. Draz"
    },
    "epithet": {
      "ar": "عضو هيئة كبار العلماء بالأزهر · صاحب «النبأ العظيم» و«دستور الأخلاق في القرآن»",
      "en": "Al-Azhar Senior Scholar · Author of “The Eternal Challenge” & “The Moral World of the Quran”"
    },
    "monogramAr": "د",
    "monogramLatin": "MD",
    "primaryCategory": "tafsir",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "nawawi",
    "order": 10,
    "name": {
      "ar": "الإمام يحيى بن شرف النووي",
      "en": "Imam Yahya ibn Sharaf al-Nawawi"
    },
    "shortName": {
      "ar": "الإمام النووي",
      "en": "Imam al-Nawawi",
      "es": "Imam al-Nawawi",
      "fr": "Imam al-Nawawî",
      "nl": "Imam al-Nawawi",
      "de": "Imam al-Nawawi",
      "tr": "İmam Nevevî",
      "id": "Imam An-Nawawi",
      "it": "Imam al-Nawawi"
    },
    "epithet": {
      "ar": "محيي الدين · شيخ المحدّثين والفقهاء وصاحب رياض الصالحين والأربعين النووية",
      "en": "Muhyi al-Din · Master of Hadith & Shafi‘i Fiqh, Author of Riyad al-Salihin & 40 Hadith"
    },
    "monogramAr": "ن",
    "monogramLatin": "IN",
    "primaryCategory": "hadith-seerah",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "imam-shafii",
    "order": 10.5,
    "name": {
      "ar": "الإمام محمد بن إدريس الشافعي",
      "en": "Imam Muhammad ibn Idris al-Shafi‘i"
    },
    "shortName": {
      "ar": "الإمام الشافعي",
      "en": "Imam al-Shafi‘i",
      "es": "Imam al-Shafi‘i",
      "fr": "Imam al-Châfi‘î",
      "nl": "Imam al-Shafi‘i",
      "de": "Imam al-Schafi‘i",
      "tr": "İmam Şâfiî",
      "id": "Imam Asy-Syafi‘i",
      "it": "Imam al-Shafi‘i"
    },
    "epithet": {
      "ar": "ناصر الحديث ومؤسّس علم أصول الفقه · صاحب موسوعة «كتاب الأم» و«الرسالة»",
      "en": "Defender of Hadith & Founder of Usul al-Fiqh · Author of “Kitab al-Umm” & “Al-Risalah”"
    },
    "monogramAr": "ش",
    "monogramLatin": "IS",
    "primaryCategory": "fiqh",
    "volumesCount": 8,
    "chaptersCount": 24
  },
  {
    "id": "abu-hamid-ghazali",
    "order": 11,
    "name": {
      "ar": "حجة الإسلام أبو حامد الغزالي",
      "en": "Hujjat al-Islam Abu Hamid al-Ghazali"
    },
    "shortName": {
      "ar": "أبو حامد الغزالي",
      "en": "Imam al-Ghazali",
      "es": "Imam al-Ghazali",
      "fr": "Imam al-Ghazâlî",
      "nl": "Imam al-Ghazali",
      "de": "Imam al-Ghazali",
      "tr": "İmam Gazzâlî",
      "id": "Imam Al-Ghazali",
      "it": "Imam al-Ghazali"
    },
    "epithet": {
      "ar": "مجدّد القرن الخامس الهجري · صاحب «إحياء علوم الدين» و«البسيط والوسيط والوجيز» و«المستصفى»",
      "en": "Reviver of the 5th Century AH · Author of “Ihya’ Ulum al-Din”, “Al-Basit, Al-Wasit, Al-Wajiz” & “Al-Mustasfa”"
    },
    "monogramAr": "ح",
    "monogramLatin": "AG",
    "primaryCategory": "tazkiyah",
    "volumesCount": 11,
    "chaptersCount": 22
  },
  {
    "id": "zaghloul-naggar",
    "order": 12,
    "name": {
      "ar": "الدكتور زغلول النجار",
      "en": "Prof. Dr. Zaghloul El-Naggar"
    },
    "shortName": {
      "ar": "د. زغلول النجار",
      "en": "Dr. Z. El-Naggar",
      "es": "Dr. Z. El-Naggar",
      "fr": "Dr Z. El-Naggar",
      "nl": "Dr. Z. El-Naggar",
      "de": "Dr. Z. El-Naggar",
      "tr": "Dr. Zağlûl en-Neccâr",
      "id": "Dr. Z. An-Najjar",
      "it": "Dr. Z. El-Naggar"
    },
    "epithet": {
      "ar": "عالم الجيولوجيا ورائد الإعجاز العلمي في القرآن الكريم والسنّة النبوية",
      "en": "Renowned Geologist & Pioneer of Scientific Signs in the Quran & Sunnah"
    },
    "monogramAr": "ز",
    "monogramLatin": "ZN",
    "primaryCategory": "science-miracles",
    "volumesCount": 4,
    "chaptersCount": 8
  },
  {
    "id": "ratib-nabulsi",
    "order": 13,
    "name": {
      "ar": "الأستاذ الدكتور محمد راتب النابلسي",
      "en": "Prof. Dr. Muhammad Ratib al-Nabulsi"
    },
    "shortName": {
      "ar": "د. راتب النابلسي",
      "en": "Dr. R. al-Nabulsi",
      "es": "Dr. R. al-Nabulsi",
      "fr": "Dr R. al-Nabulsi",
      "nl": "Dr. R. al-Nabulsi",
      "de": "Dr. R. al-Nabulsi",
      "tr": "Dr. Ratib en-Nablusi",
      "id": "Dr. R. An-Nabulsi",
      "it": "Dr. R. al-Nabulsi"
    },
    "epithet": {
      "ar": "عالم الإعجاز العلمي والتربية الإيمانية وشرح أسماء الله الحسنى",
      "en": "Scholar of Scientific Reflections, Faith-Based Education & the Beautiful Names of Allah"
    },
    "monogramAr": "ن",
    "monogramLatin": "RN",
    "primaryCategory": "science-miracles",
    "volumesCount": 4,
    "chaptersCount": 7
  },
  {
    "id": "fadel-samarrai",
    "order": 14,
    "name": {
      "ar": "الأستاذ الدكتور فاضل صالح السامرائي",
      "en": "Prof. Dr. Fadel Saleh Al-Samarrai"
    },
    "shortName": {
      "ar": "د. فاضل السامرائي",
      "en": "Dr. F. Al-Samarrai",
      "es": "Dr. F. Al-Samarrai",
      "fr": "Dr F. Al-Samarrai",
      "nl": "Dr. F. Al-Samarrai",
      "de": "Dr. F. Al-Samarrai",
      "tr": "Dr. Fâdıl es-Sâmerrâî",
      "id": "Dr. F. As-Samarra’i",
      "it": "Dr. F. Al-Samarrai"
    },
    "epithet": {
      "ar": "عالم النحو والبيان القرآني وصاحب «التعبير القرآني» و«لمسات بيانية»",
      "en": "Master of Quranic Rhetoric, Arabic Syntax & Author of “Al-Ta‘bir al-Qur’ani”"
    },
    "monogramAr": "س",
    "monogramLatin": "FS",
    "primaryCategory": "tafsir",
    "volumesCount": 3,
    "chaptersCount": 6
  },
  {
    "id": "ibn-qayyim",
    "order": 15,
    "name": {
      "ar": "الإمام شمس الدين ابن قيّم الجوزية",
      "en": "Imam Shams al-Din Ibn Qayyim al-Jawziyyah"
    },
    "shortName": {
      "ar": "الإمام ابن القيّم",
      "en": "Imam Ibn al-Qayyim",
      "es": "Imam Ibn al-Qayyim",
      "fr": "Imam Ibn al-Qayyim",
      "nl": "Imam Ibn al-Qayyim",
      "de": "Imam Ibn al-Qayyim",
      "tr": "İbn Kayyim",
      "id": "Imam Ibnul Qayyim",
      "it": "Imam Ibn al-Qayyim"
    },
    "epithet": {
      "ar": "طبيب القلوب ومُحرّر منازل السائرين · صاحب «مدارج السالكين» و«طريق الهجرتين» و«الداء والدواء» و«زاد المعاد»",
      "en": "Physician of Hearts · Author of Madarij al-Salikin, Tariq al-Hijratayn, Al-Da’ wa al-Dawa’ & Zad al-Ma’ad"
    },
    "monogramAr": "ق",
    "monogramLatin": "IQ",
    "primaryCategory": "tazkiyah",
    "volumesCount": 4,
    "chaptersCount": 6
  },
  {
    "id": "qadi-iyad-tirmidhi",
    "order": 16,
    "name": {
      "ar": "الإمام الترمذي والقاضي عياض — الشمائل والشفا",
      "en": "Imam al-Tirmidhi & Qadi Iyad — Al-Shama’il & Al-Shifa"
    },
    "shortName": {
      "ar": "الشمائل والشفا",
      "en": "Shama’il & Shifa",
      "es": "Shama’il y Shifa",
      "fr": "Shamâ’il & Shifâ",
      "nl": "Shama’il & Shifa",
      "de": "Schama’il & Schifa",
      "tr": "Şemâil ve Şifâ",
      "id": "Syamail & Syifa",
      "it": "Shama’il e Shifa"
    },
    "epithet": {
      "ar": "أعظم مصدرين في وصف رسول الله ﷺ وحبّه وحقوقه · «الشمائل المحمدية» و«الشفا بتعريف حقوق المصطفى»",
      "en": "The Two Foremost Classics on Describing & Loving the Prophet ﷺ — Al-Shama’il al-Muhammadiyyah & Al-Shifa"
    },
    "monogramAr": "ش",
    "monogramLatin": "ST",
    "primaryCategory": "hadith-seerah",
    "volumesCount": 4,
    "chaptersCount": 4
  },
  {
    "id": "nadrat-al-naim",
    "order": 17,
    "name": {
      "ar": "موسوعة «نضرة النعيم في مكارم أخلاق الرسول الكريم ﷺ»",
      "en": "Encyclopedia “Nadrat al-Na’im” on the Noble Character of the Prophet ﷺ"
    },
    "shortName": {
      "ar": "نضرة النعيم",
      "en": "Nadrat al-Na’im",
      "es": "Nadrat al-Na’im",
      "fr": "Nadrat al-Na‘îm",
      "nl": "Nadrat al-Na’im",
      "de": "Nadrat an-Na’im",
      "tr": "Nadretü’n-Naîm",
      "id": "Nadratun Na’im",
      "it": "Nadrat al-Na’im"
    },
    "epithet": {
      "ar": "أضخم موسوعة علمية في أخلاق الرسول ﷺ (١٢ مجلداً) · خلاصة منهجية شاملة للتخلية والتحلية والطباع النبوية",
      "en": "The Monumental 12-Volume Encyclopedia of Prophetic Ethics — Complete Thematic Synthesis of Noble Virtues & Moral Refinement"
    },
    "monogramAr": "ن",
    "monogramLatin": "NN",
    "primaryCategory": "hadith-seerah",
    "volumesCount": 4,
    "chaptersCount": 4
  }
];
