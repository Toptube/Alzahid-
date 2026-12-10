import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Globe,
  Plane,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';

type TravelerCategoryId = 'all' | 'prayer' | 'fasting' | 'food' | 'finance' | 'family';

interface TravelerFiqhItem {
  id: string;
  category: Exclude<TravelerCategoryId, 'all'>;
  titleAr: string;
  titleEn: string;
  rulingAr: string;
  rulingEn: string;
  detailsAr: string[];
  detailsEn: string[];
  evidenceAr: string;
  evidenceEn: string;
  referenceAr: string;
  referenceEn: string;
}

const TRAVELER_FIQH_ITEMS: TravelerFiqhItem[] = [
  {
    id: 'trv-qasr-jam',
    category: 'prayer',
    titleAr: 'مسافة القصر والجمع في السفر ومُدّته',
    titleEn: 'Distance & Duration for Shortening and Combining Prayers While Traveling',
    rulingAr:
      'يُشرع القصر (الظهر والعصر والعشاء ركعتين) والجمع بين الظهر والعصر، وبين المغرب والعشاء، في السفر المباح إذا بلغ نحو 83 كم فأكثر، مع تيسير الشريعة ورفع الحرج.',
    rulingEn:
      'Shortening 4-rak‘ah prayers (Dhuhr, Asr, Isha to 2) and combining Dhuhr/Asr or Maghrib/Isha is legislated on lawful journeys of ~83 km or more.',
    detailsAr: [
      'يبدأ الترخص بمفارقة عمران البلد، ويستمر طوال الطريق وعند الإقامة المؤقتة (أربعة أيام فأقل عند الجمهور، وأكثر إن لم يعلم متى يرجع).',
      'الفجر تبقى ركعتين والمغرب ثلاثاً ولا تُقصران، ويجوز ترك السنن الرواتب في السفر عدا سنة الفجر والوتر.',
      'يجوز الجمع تقديماً أو تأخيراً بحسب الأرفق بالمسافر في المطار أو القطار أو الطريق.',
    ],
    detailsEn: [
      'Travel concessions begin once leaving your city limits and apply for temporary stays (up to 4 days by the majority, or longer if return date is uncertain).',
      'Fajr remains 2 rak‘ahs and Maghrib remains 3; Sunnah prayers may be omitted except Fajr Sunnah and Witr.',
      'Combining prayers earlier or later is permitted according to what is easiest during flights or transit.',
    ],
    evidenceAr: 'قوله تعالى: ﴿وَإِذَا ضَرَبْتُمْ فِي الْأَرْضِ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَن تَقْصُرُوا مِنَ الصَّلَاةِ﴾ [النساء: 101].',
    evidenceEn: 'Quran 4:101: "When you travel through the land, there is no blame upon you for shortening the prayer."',
    referenceAr: 'فقه السنّة · دار الإفتاء المصرية · المجمع الفقهي',
    referenceEn: 'Fiqh al-Sunnah · Dar al-Ifta · Fiqh Council',
  },
  {
    id: 'trv-plane-train',
    category: 'prayer',
    titleAr: 'الصلاة في الطائرة والقطار والعمل في بلاد الغرب',
    titleEn: 'Praying on Airplanes, Trains & at Workplaces Abroad',
    rulingAr:
      'إذا ضاق وقت الفريضة في الطائرة ولم يمكن تأخيرها بالجمع لما بعد الهبوط، صلّى المسلم في مكان مخصّص قائماً مستقبل القبلة ما أمكن؛ فإن تعذّر القيام أو استقبال القبلة صلى جالساً على مقعده ولا حرج عليه.',
    rulingEn:
      'If prayer time will expire mid-flight and cannot be combined after landing, pray standing facing Qiblah if space allows; otherwise pray seated facing your direction of travel with full validity.',
    detailsAr: [
      'في القطار أو العمل: يُستعان بتطبيق القبلة ومواقيت الصلاة، ويكفي الوضوء والمسح على الجوربين السميكين الملبوسين على طهارة.',
      'في الشتاء الأوروبي القصير حيث يتقارب الظهر والعصر والمغرب: إذا شقّ أداء كل صلاة بوقتها أثناء العمل، أجاز المجمع الفقهي والمجلس الأوروبي للإفتاء الجمع عند الحاجة والضرورة دون اتخاذها عادة دائمة.',
    ],
    detailsEn: [
      'At work or on trains: wiping over thick socks put on in Wudu makes daily purification effortless.',
      'During short European winter days with tight work schedules, combining Dhuhr/Asr or Maghrib/Isha when genuine hardship arises is permitted by European Fiqh councils without making it a casual habit.',
    ],
    evidenceAr: 'قوله تعالى: ﴿فَاتَّقُوا اللَّهَ مَا اسْتَطَعْتُمْ﴾ [التغابن: 16] وحديث «صلّ قائماً فإن لم تستطع فقاعداً» (البخاري).',
    evidenceEn: 'Quran 64:16: "Fear Allah as much as you are able" and Hadith: "Pray standing; if unable, then sitting" (Bukhari).',
    referenceAr: 'الأزهر الشريف · المجلس الأوروبي للإفتاء والبحوث',
    referenceEn: 'Al-Azhar · European Council for Fatwa & Research',
  },
  {
    id: 'trv-socks-wudu',
    category: 'prayer',
    titleAr: 'المسح على الجوارب العادية السميكة في العمل والبرد',
    titleEn: 'Wiping Over Thick Everyday Socks at Work & in Cold Weather',
    rulingAr:
      'يجوز المسح على الجوارب (الشراب) الطاهرة الساترة للكعبين إذا لُبست على وضوء كامل، يوماً وليلة للمقيم وثلاثة أيام بلياليها للمسافر.',
    rulingEn:
      'Wiping over clean socks covering the ankles after putting them on in complete Wudu is valid for 24 hours (resident) and 72 hours (traveler).',
    detailsAr: [
      'تبدأ المدة من أول مسح بعد الحدث، ويمسح ظاهر القدمين بيدٍ مبلولة مرة واحدة.',
      'يبطل المسح بالجنابة أو انتهاء المدة أو خلع الجورب، ولا ينقض الوضوء نفسه بمجرد الخلع على قول معتبر.',
    ],
    detailsEn: [
      'The duration begins from the first wiping after breaking Wudu; wipe the upper surface of both feet once with damp hands.',
      'Wiping ends upon major impurity, expiry of duration, or removing the socks.',
    ],
    evidenceAr: 'حديث المغيرة بن شعبة رضي الله عنه: «توضأ النبي ﷺ ومسح على الجوربين والنعلين» (أبو داود والترمذي وصححه).',
    evidenceEn: 'Hadith of Al-Mughirah (RA): "The Prophet ﷺ made Wudu and wiped over his socks" (Tirmidhi — Sahih).',
    referenceAr: 'فقه السنّة (الشيخ السيد سابق) · دار الإفتاء المصرية',
    referenceEn: 'Fiqh al-Sunnah · Dar al-Ifta',
  },
  {
    id: 'trv-fasting-long',
    category: 'fasting',
    titleAr: 'صيام رمضان في السفر وفي الدول ذات النهار الطويل جداً',
    titleEn: 'Fasting Ramadan While Traveling & in High-Latitude Long Summer Days',
    rulingAr:
      'للمسافر رخصة الفطر في رمضان وقضاء الأيام لاحقاً، وإن صام من غير مشقة فصيامه صحيح. أما المقيم في البلاد ذات الليل والنهار المتمايزين فيصوم من الفجر للمغرب ما لم يلحقه ضرر شديد.',
    rulingEn:
      'Travelers have the Quranic concession to break their fast and make up the days later. Residents in countries with clear dawn/sunset fast normally unless genuine medical harm occurs.',
    detailsAr: [
      'في أقصى الشمال (فوق خط عرض 48–66 حيث ينعدم الغروب أو يطول النهار لأكثر من 20 ساعة): أجاز الأزهر ودار الإفتاء والمجلس الأوروبي التقدير بأقرب بلد معتدل أو بمكة المكرمة عند اختفاء العلامات أو العجز.',
      'إذا بلغ الصائم في بلد طويل النهار مشقة شديدة تضر بصحته أو عمله الشاق، جاز له الفطر للضرورة والقضاء في أيام الشتاء القصيرة.',
    ],
    detailsEn: [
      'In extreme northern latitudes where dusk disappears or daylight exceeds ~20 hours, Al-Azhar and European scholars allow estimating by the nearest moderate city or Makkah when signs disappear.',
      'If extreme hardship threatens health or safety during heavy labor, breaking the fast and making it up in shorter winter days is permitted.',
    ],
    evidenceAr: 'قوله تعالى: ﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾ [البقرة: 185].',
    evidenceEn: 'Quran 2:185: "Allah intends for you ease and does not intend for you hardship."',
    referenceAr: 'دار الإفتاء المصرية · مجمع البحوث الإسلامية بالأزهر',
    referenceEn: 'Dar al-Ifta · Al-Azhar Islamic Research Academy',
  },
  {
    id: 'trv-food-halal',
    category: 'food',
    titleAr: 'الطعام والذبائح والمكونات (الجيلاتين والكحول) في الخارج',
    titleEn: 'Halal Food, Slaughtered Meat & Ingredients (Gelatin/Trace Alcohol) Abroad',
    rulingAr:
      'الأصل في الأطعمة النباتية والبحرية والألبان الحِلّ، ويُتحرّى في اللحوم الذبح الشرعي الحلال، ويُتجنّب الخنزير ومشتقاته والخمر المسكرة.',
    rulingEn:
      'Plant-based foods, seafood, and dairy are inherently lawful; for meat, seek verified Halal slaughter while avoiding pork and intoxicants.',
    detailsAr: [
      'الخلّ المستحيل من الخمر (الذي تحوّل كيميائياً ولم يعد مسكراً) حلال بالإجماع، وكذلك نسب الكحول الضئيلة جداً غير المسكرة الناتجة طبيعياً عن التخمير في الخبز أو الفاكهة.',
      'الجيلاتين المستخلص من مصادر نباتية أو سمكية أو ذبيحة حلال مباح، أما المستخلص من الخنزير فيُتجنّب احتياطاً وخروجاً من الخلاف.',
      'عند عدم توفر اللحم الحلال في المطاعم أو السفر: تتوفر خيارات الأسماك والأطعمة النباتية الواسعة بكل يسر.',
    ],
    detailsEn: [
      'Vinegar fully transformed from wine is lawful by consensus, as are natural non-intoxicating trace fermentations in bread or fruit.',
      'Plant, fish, or halal-beef gelatin is permissible; pork-derived gelatin should be avoided.',
      'When certified halal meat is unavailable while traveling, seafood and vegetarian options offer easy peace of mind.',
    ],
    evidenceAr: 'قوله تعالى: ﴿الْيَوْمَ أُحِلَّ لَكُمُ الطَّيِّبَاتُ﴾ [المائدة: 5].',
    evidenceEn: 'Quran 5:5: "This day all good and pure foods have been made lawful to you."',
    referenceAr: 'المجمع الفقهي الإسلامي · دار الإفتاء المصرية',
    referenceEn: 'Islamic Fiqh Academy · Dar al-Ifta',
  },
  {
    id: 'trv-finance-work',
    category: 'finance',
    titleAr: 'العمل والضرائب والتأمين وزكاة المال للمقيم بالخارج',
    titleEn: 'Work, Taxes, Insurance & Zakah for Muslims Living Abroad',
    rulingAr:
      'الالتزام بعقود العمل والقوانين العادلة وأداء الضرائب القانونية من الوفاء بالعهود، مع وجوب إخراج زكاة المال (2.5%) منفصلةً عن الضرائب إذا بلغ المدّخر النصاب وحال عليه الحول.',
    rulingEn:
      'Honoring employment contracts and lawful civic obligations is part of Islamic covenant-keeping; annual Zakah (2.5%) on net savings remains separate from civil taxes.',
    detailsAr: [
      'التأمين الإلزامي (الصحي والسيارات والسكن) جائز شرعاً للحاجة والنظام العام.',
      'يجوز نقل الزكاة من بلد الإقامة إلى الفقراء والأرحام في الوطن الأصلي، كما يجوز دفعها لمستحقيها وللمشاريع الخيرية الموثوقة في بلد الإقامة.',
      'في شراء السكن الأول بالمهجر عند غياب التمويل الإسلامي: يُستفتى أهل العلم والمجالس الموثوقة حسب تفاصيل كل حالة وعقد.',
    ],
    detailsEn: [
      'Mandatory health, auto, and home insurance required by law is permissible.',
      'Zakah may be sent to needy relatives/poor in one’s homeland or given to eligible recipients locally.',
      'For primary-home financing where Islamic alternatives are unavailable, consult recognized local scholars on your specific contract.',
    ],
    evidenceAr: 'قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ﴾ [المائدة: 1].',
    evidenceEn: 'Quran 5:1: "O you who believe, fulfill your contracts."',
    referenceAr: 'دار الإفتاء المصرية · المجلس الأوروبي للإفتاء',
    referenceEn: 'Dar al-Ifta · European Council for Fatwa',
  },
  {
    id: 'trv-neighbors-family',
    category: 'family',
    titleAr: 'حسن الجوار والتعايش وتربية الأبناء باعتزاز في المهجر',
    titleEn: 'Good Neighborliness, Civic Harmony & Raising Proud Muslim Children Abroad',
    rulingAr:
      'المسلم المقيم في أي بلد سفيرٌ لدينه بأخلاقه وصدقه وأمانته وإحسانه لجيرانه وزملائه، مع عناية خاصة بتربية أبنائه على حب الله واللغة العربية وهويتهم برحمة وحكمة.',
    rulingEn:
      'A Muslim abroad represents Islam through integrity, kindness to neighbors, and civic fairness, while nurturing children’s love for Allah, Arabic, and identity with warmth.',
    detailsAr: [
      'الإحسان للجيران غير المسلمين وتهنئتهم بالمناسبات الاجتماعية المباحة وعيادة مريضهم من مكارم الأخلاق النبوية.',
      'غرس الهوية في الأطفال يكون بالحب واللعب والقدوة الحسنة وقصص الأنبياء والأعياد البهيجة لا بالتخويف أو العزلة.',
    ],
    detailsEn: [
      'Kindness to neighbors of all backgrounds, visiting the sick, and courteous social greetings reflect Prophetic character.',
      'Raising confident children comes through joy, storytelling, playful learning, and loving example — never fear or harshness.',
    ],
    evidenceAr: 'قوله تعالى: ﴿لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ... أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ﴾ [الممتحنة: 8].',
    evidenceEn: 'Quran 60:8: "Allah does not forbid you from showing kindness and dealing justly with those who do not fight you."',
    referenceAr: 'الأزهر الشريف · فقه التعايش والمواطنة',
    referenceEn: 'Al-Azhar · Jurisprudence of Peaceful Coexistence',
  },
];

const GUIDE_LOCALES: Record<
  AppLocale,
  {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    categories: Record<TravelerCategoryId, string>;
    evidenceLabel: string;
    referenceLabel: string;
  }
> = {
  ar: {
    badge: 'فقه التيسير ورفع الحرج · مرجعية الأزهر ودار الإفتاء والمجلس الأوروبي',
    title: 'دليل الفتاوى اليومية الميسّرة للمسافر والمغترب',
    subtitle: 'مرجع عملي سريع لأهم مسائل الصلاة في الطائرة والعمل، الصيام، الطعام الحلال، المعاملات، والأسرة في السفر والمهجر.',
    searchPlaceholder: 'ابحث: الطائرة، القصر، الشراب، رمضان، الجيلاتين، الجيران...',
    categories: {
      all: 'الكل',
      prayer: 'الصلاة والطهارة',
      fasting: 'الصيام',
      food: 'الطعام الحلال',
      finance: 'العمل والمال',
      family: 'الأسرة والتعايش',
    },
    evidenceLabel: 'الدليل الشرعي',
    referenceLabel: 'المرجع',
  },
  en: {
    badge: 'Jurisprudence of Ease · Al-Azhar, Dar al-Ifta & European Fiqh Council',
    title: 'Practical Daily Fiqh Guide for Travelers & Muslims Abroad',
    subtitle: 'Quick, grounded guidance on praying on flights/at work, long summer fasts, Halal ingredients, work/Zakah, and family life abroad.',
    searchPlaceholder: 'Search: flight, socks, Ramadan, gelatin, taxes, neighbors...',
    categories: {
      all: 'All',
      prayer: 'Prayer & Wudu',
      fasting: 'Fasting',
      food: 'Halal Food',
      finance: 'Work & Finance',
      family: 'Family & Society',
    },
    evidenceLabel: 'Scriptural Evidence',
    referenceLabel: 'Reference',
  },
  es: {
    badge: 'Fiqh de la facilidad · Al-Azhar y Consejo Europeo de Fatwa',
    title: 'Guía Práctica de Fiqh para Viajeros y Musulmanes en el Extranjero',
    subtitle: 'Respuestas claras sobre oración en vuelo/trabajo, ayuno en días largos, comida Halal, finanzas y familia.',
    searchPlaceholder: 'Buscar: vuelo, calcetines, Ramadán, halal, vecinos...',
    categories: {
      all: 'Todos',
      prayer: 'Oración y Wudu',
      fasting: 'Ayuno',
      food: 'Comida Halal',
      finance: 'Trabajo y Finanzas',
      family: 'Familia y Sociedad',
    },
    evidenceLabel: 'Prueba escritural',
    referenceLabel: 'Referencia',
  },
  fr: {
    badge: 'Fiqh de la facilité · Al-Azhar & Conseil Européen de la Fatwa',
    title: 'Guide Pratique du Voyageur et du Musulman à l’Étranger',
    subtitle: 'Réponses claires sur la prière en avion/au travail, le jeûne, l’alimentation Halal, la Zakat et la vie familiale.',
    searchPlaceholder: 'Rechercher : avion, prière, jeûne, halal, voisins...',
    categories: {
      all: 'Tous',
      prayer: 'Prière & Ablutions',
      fasting: 'Jeûne',
      food: 'Alimentation Halal',
      finance: 'Travail & Finance',
      family: 'Famille & Société',
    },
    evidenceLabel: 'Preuve scripturaire',
    referenceLabel: 'Référence',
  },
  nl: {
    badge: 'Fiqh van Gemak · Al-Azhar & Europese Fatwaraad',
    title: 'Praktische Fiqh-gids voor Reizigers & Moslims in het Buitenland',
    subtitle: 'Duidelijke richtlijnen over bidden op reis/werk, vasten, halal voeding, werk/Zakah en gezinsleven.',
    searchPlaceholder: 'Zoek: vlucht, sokken, Ramadan, halal, buren...',
    categories: {
      all: 'Alle',
      prayer: 'Gebed & Wudu',
      fasting: 'Vasten',
      food: 'Halal Voeding',
      finance: 'Werk & Financiën',
      family: 'Gezin & Samenleving',
    },
    evidenceLabel: 'Bewijs',
    referenceLabel: 'Referentie',
  },
  de: {
    badge: 'Fiqh der Erleichterung · Al-Azhar & Europäischer Fatwa-Rat',
    title: 'Praxis-Ratgeber für Reisende & Muslime im Ausland',
    subtitle: 'Klare Antworten zu Gebet im Flugzeug/bei der Arbeit, Fasten im Sommer, Halal-Speisen, Finanzen und Familie.',
    searchPlaceholder: 'Suche: Flug, Socken, Ramadan, Halal, Nachbarn...',
    categories: {
      all: 'Alle',
      prayer: 'Gebet & Wudu',
      fasting: 'Fasten',
      food: 'Halal-Essen',
      finance: 'Arbeit & Finanzen',
      family: 'Familie & Alltag',
    },
    evidenceLabel: 'Beleg',
    referenceLabel: 'Referenz',
  },
  tr: {
    badge: 'Kolaylık Fıkhı · Ezher ve Avrupa Fetva Konseyi',
    title: 'Yolcular ve Yurt Dışındaki Müslümanlar İçin Pratik Fıkıh Rehberi',
    subtitle: 'Uçakta/işte namaz, uzun yaz oruçları, helal gıda, çalışma ve aile hayatına dair doğrulanmış rehber.',
    searchPlaceholder: 'Ara: uçak, mest, Ramazan, helal, komşu...',
    categories: {
      all: 'Tümü',
      prayer: 'Namaz & Abdest',
      fasting: 'Oruç',
      food: 'Helal Gıda',
      finance: 'İş & Finans',
      family: 'Aile & Toplum',
    },
    evidenceLabel: 'Delil',
    referenceLabel: 'Kaynak',
  },
  id: {
    badge: 'Fikih Kemudahan · Al-Azhar & Dewan Fatwa Eropa',
    title: 'Panduan Fikih Harian Praktis untuk Musafir & Perantau',
    subtitle: 'Panduan cepat salat di pesawat/kantor, puasa siang panjang, makanan halal, zakat perantau, dan keluarga.',
    searchPlaceholder: 'Cari: pesawat, kaus kaki, Ramadan, halal, tetangga...',
    categories: {
      all: 'Semua',
      prayer: 'Salat & Wudu',
      fasting: 'Puasa',
      food: 'Makanan Halal',
      finance: 'Kerja & Keuangan',
      family: 'Keluarga & Sosial',
    },
    evidenceLabel: 'Dalil',
    referenceLabel: 'Rujukan',
  },
  it: {
    badge: 'Fiqh della Facilità · Al-Azhar & Consiglio Europeo della Fatwa',
    title: 'Guida Pratica di Fiqh per Viaggiatori e Residenti all’Estero',
    subtitle: 'Risposte chiare su preghiera in volo/al lavoro, digiuno estivo, cibo Halal, lavoro/Zakah e famiglia.',
    searchPlaceholder: 'Cerca: volo, calze, Ramadan, halal, vicini...',
    categories: {
      all: 'Tutti',
      prayer: 'Preghiera & Wudu',
      fasting: 'Digiuno',
      food: 'Cibo Halal',
      finance: 'Lavoro & Finanza',
      family: 'Famiglia & Società',
    },
    evidenceLabel: 'Prova scritturale',
    referenceLabel: 'Riferimento',
  },
};

export const TravelerFiqhGuidePanel: React.FC = () => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const copy = GUIDE_LOCALES[locale] || GUIDE_LOCALES.ar;

  const [category, setCategory] = useState<TravelerCategoryId>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>(TRAVELER_FIQH_ITEMS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRAVELER_FIQH_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return `${item.titleAr} ${item.titleEn} ${item.rulingAr} ${item.rulingEn} ${item.detailsAr.join(' ')} ${item.detailsEn.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [category, query]);

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
      <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-4 py-4 sm:px-6 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--zahed-gold)]">
          <Globe className="w-3.5 h-3.5 shrink-0" />
          <span>{copy.badge}</span>
        </div>
        <h2 className="font-editorial text-lg sm:text-xl font-bold flex items-center gap-2">
          <Plane className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
          <span>{copy.title}</span>
        </h2>
        <p className="text-xs text-[var(--zahed-ivory)]/80 leading-relaxed">{copy.subtitle}</p>
      </div>

      <div className="p-4 sm:p-6 space-y-4">
        {/* Search + Category Filters */}
        <div className="space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full min-h-[42px] ps-10 pe-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-gold-line)]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['all', 'prayer', 'fasting', 'food', 'finance', 'family'] as TravelerCategoryId[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    category === cat
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {copy.categories[cat]}
                </button>
              )
            )}
          </div>
        </div>

        {/* Collapsible Rulings List */}
        <div className="space-y-2.5">
          {filtered.map((item) => {
            const expanded = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? '' : item.id)}
                  aria-expanded={expanded}
                  className="w-full text-start px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[var(--accent-gold-soft)]/35 cursor-pointer transition-colors"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                      {copy.categories[item.category]}
                    </div>
                    <div className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)]">
                      {isAr ? item.titleAr : item.titleEn}
                    </div>
                  </div>
                  {expanded ? (
                    <ChevronUp className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  )}
                </button>

                {expanded && (
                  <div className="px-4 pb-4 pt-2 border-t border-[var(--border-hairline)] space-y-3 bg-[var(--bg-surface)]">
                    <p className="text-sm font-medium text-[var(--text-primary)] leading-relaxed rounded-xl bg-[var(--bg-canvas)]/70 p-3 border border-[var(--accent-gold-line)]">
                      {isAr ? item.rulingAr : item.rulingEn}
                    </p>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {(isAr ? item.detailsAr : item.detailsEn).map((d, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[var(--accent-secondary)] font-bold">•</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--accent-gold-soft)]/45 p-3 space-y-1 text-xs">
                      <div className="font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span>{copy.evidenceLabel}:</span>
                      </div>
                      <p className="text-[var(--text-primary)] leading-relaxed">
                        {isAr ? item.evidenceAr : item.evidenceEn}
                      </p>
                      <div className="text-[11px] text-[var(--text-secondary)] inline-flex items-center gap-1 pt-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                        <span>
                          {copy.referenceLabel}: {isAr ? item.referenceAr : item.referenceEn}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
