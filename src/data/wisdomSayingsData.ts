import type { AppLocale } from '../i18n/languages';
import { normalizeArabicText } from '../lib/arabicSearch';
import {
  WISDOM_SAYINGS_PART1,
  type WisdomChapterId,
  type WisdomSaying,
  type WisdomSpeakerGroupId,
} from './wisdomSayingsPart1';
import { WISDOM_SAYINGS_PART2 } from './wisdomSayingsPart2';

export type { WisdomChapterId, WisdomSaying, WisdomSpeakerGroupId };

export const WISDOM_SAYINGS: WisdomSaying[] = [
  ...WISDOM_SAYINGS_PART1,
  ...WISDOM_SAYINGS_PART2,
];

export interface WisdomChapterMeta {
  id: WisdomChapterId;
  order: number;
  title: Record<AppLocale, string>;
  subtitleAr: string;
  subtitleEn: string;
  keywords: string[];
}

export const WISDOM_CHAPTERS: WisdomChapterMeta[] = [
  {
    id: 'zuhd-raqaiq',
    order: 1,
    title: {
      ar: 'الزهد والرقائق',
      en: 'Zuhd & Heart Softeners',
      fr: 'Zuhd & Douceur du Cœur',
      es: 'Zuhd y Suavidad del Corazón',
      de: 'Zuhd & Herzenssanftheit',
      nl: 'Zuhd & Hartverzachters',
      tr: 'Zühd ve Kalp İnceliği',
      id: 'Zuhud & Pelembut Hati',
      it: 'Zuhd e Dolcezza del Cuore',
    },
    subtitleAr: 'حرية القلب من أسر الدنيا، الإخلاص، الورع، ومحاسبة النفس.',
    subtitleEn: 'Freeing the heart from worldly attachment, sincerity, piety, and self-reflection.',
    keywords: ['الزهد', 'الرقائق', 'الإخلاص', 'الورع', 'القلب', 'zuhd', 'detachment'],
  },
  {
    id: 'rida-yaqeen',
    order: 2,
    title: {
      ar: 'الرضا واليقين والتوكل',
      en: 'Contentment, Yaqeen & Trust',
      fr: 'Satisfaction, Certitude & Confiance',
      es: 'Contentamiento, Certeza y Confianza',
      de: 'Zufriedenheit, Gewissheit & Vertrauen',
      nl: 'Tevredenheid, Zekerheid & Vertrouwen',
      tr: 'Rıza, Yakîn ve Tevekkül',
      id: 'Ridha, Yakin & Tawakal',
      it: 'Appagamento, Certezza e Fiducia',
    },
    subtitleAr: 'الطمأنينة بتدبير الله، حسن الظن، التسليم الجميل، وهدوء القلب.',
    subtitleEn: 'Serenity in Allah’s decree, thinking well of Him, and tranquil trust.',
    keywords: ['الرضا', 'اليقين', 'التوكل', 'حسن الظن', 'السكينة', 'contentment', 'yaqeen', 'tawakkul'],
  },
  {
    id: 'rizq-barakah',
    order: 3,
    title: {
      ar: 'الرزق والبركة والسعي',
      en: 'Sustenance, Barakah & Effort',
      fr: 'Subsistance, Barakah & Effort',
      es: 'Sustento, Barakah y Esfuerzo',
      de: 'Versorgung, Baraka & Einsatz',
      nl: 'Voorziening, Barakah & Inzet',
      tr: 'Rızık, Bereket ve Gayret',
      id: 'Rezeki, Berkah & Ikhtiar',
      it: 'Sostentamento, Barakah e Impegno',
    },
    subtitleAr: 'الكسب الحلال، إتقان العمل، أسرار البركة، والشكر الذي يضاعف النعم.',
    subtitleEn: 'Lawful earning, excellence in work, keys to Barakah, and gratitude.',
    keywords: ['الرزق', 'البركة', 'السعي', 'العمل', 'الحلال', 'الشكر', 'rizq', 'barakah', 'work'],
  },
  {
    id: 'dunya-akhirah',
    order: 4,
    title: {
      ar: 'الدنيا والآخرة وحقيقة العمر',
      en: 'This World, Eternity & Time',
      fr: 'Ce Monde, l’Au-delà & le Temps',
      es: 'Este Mundo, Eternidad y Tiempo',
      de: 'Diesseits, Jenseits & Zeit',
      nl: 'Deze Wereld, Eeuwigheid & Tijd',
      tr: 'Dünya, Ahiret ve Ömrün Kıymeti',
      id: 'Dunia, Akhirat & Hakikat Umur',
      it: 'Questo Mondo, Eternità e Tempo',
    },
    subtitleAr: 'قيمة الوقت والعمر، اليقظة من الغفلة، وترك الأثر الصالح الباقي.',
    subtitleEn: 'Honoring precious time, waking from heedlessness, and leaving a lasting legacy.',
    keywords: ['الدنيا', 'الآخرة', 'العمر', 'الوقت', 'الأثر', 'dunya', 'hereafter', 'time'],
  },
  {
    id: 'akhlaq-suhbah',
    order: 5,
    title: {
      ar: 'حسن الخلق والصحبة والرفق',
      en: 'Noble Character & Companionship',
      fr: 'Noble Caractère & Compagnie',
      es: 'Noble Carácter y Compañía',
      de: 'Edler Charakter & Gemeinschaft',
      nl: 'Edel Karakter & Vriendschap',
      tr: 'Güzel Ahlak, Dostluk ve Rıfk',
      id: 'Akhlak Mulia & Persahabatan',
      it: 'Nobile Carattere e Compagnia',
    },
    subtitleAr: 'أدب الكلمة، النصيحة برفق، التغافل الذكي، واختيار إخوان الصدق.',
    subtitleEn: 'Gentle speech, private counsel, gracious overlooking, and loyal friends.',
    keywords: ['الأخلاق', 'حسن الخلق', 'الصحبة', 'الرفق', 'الأصدقاء', 'التغافل', 'character', 'friendship'],
  },
  {
    id: 'sabr-faraj',
    order: 6,
    title: {
      ar: 'الصبر والفرج وجبر الخواطر',
      en: 'Patience, Relief & Healing Hearts',
      fr: 'Patience, Soulagement & Consolation',
      es: 'Paciencia, Alivio y Consuelo',
      de: 'Geduld, Erleichterung & Trost',
      nl: 'Geduld, Verlichting & Troost',
      tr: 'Sabır, Fereç ve Gönül Alma',
      id: 'Sabar, Kelapangan & Menjaga Hati',
      it: 'Pazienza, Sollievo e Conforto',
    },
    subtitleAr: 'الصبر الجميل، انتظار الفرج بحسن الظن، والمواساة وجبر القلوب.',
    subtitleEn: 'Beautiful patience, awaiting relief with hope, and mending wounded spirits.',
    keywords: ['الصبر', 'الفرج', 'جبر الخواطر', 'الأمل', 'المواساة', 'patience', 'relief', 'hope'],
  },
  {
    id: 'ilm-himmah',
    order: 7,
    title: {
      ar: 'العلم والعمل والهمة',
      en: 'Knowledge, Action & Aspiration',
      fr: 'Savoir, Action & Ambition',
      es: 'Conocimiento, Acción y Aspiración',
      de: 'Wissen, Tat & Streben',
      nl: 'Kennis, Daad & Ambitie',
      tr: 'İlim, Amel ve Yüksek Himmet',
      id: 'Ilmu, Amal & Semangat Tinggi',
      it: 'Conoscenza, Azione e Aspirazione',
    },
    subtitleAr: 'العلم النافع، الأدب قبل الحفظ، الإتقان، والاستمرار الهادئ في الطلب.',
    subtitleEn: 'Beneficial learning, manners before mastery, consistency, and lofty aims.',
    keywords: ['العلم', 'العمل', 'الهمة', 'التعلم', 'الكتاب', 'القراءة', 'knowledge', 'learning'],
  },
  {
    id: 'shaarawi-gems',
    order: 8,
    title: {
      ar: 'جواهر الشيخ محمد متولي الشعراوي',
      en: 'Gems of Sheikh Al-Shaarawi',
      fr: 'Perles de Cheikh Al-Shaarawi',
      es: 'Perlas del Sheij Al-Shaarawi',
      de: 'Perlen von Scheich Al-Shaarawi',
      nl: 'Parels van Sheikh Al-Shaarawi',
      tr: 'Şeyh Şaaravî’den İnciler',
      id: 'Mutiara Syekh Al-Sya’rawi',
      it: 'Perle dello Sceicco Al-Shaarawi',
    },
    subtitleAr: 'خواطر ولطائف مختارة من كلام فضيلة الإمام الشيخ محمد متولي الشعراوي رحمه الله.',
    subtitleEn: 'Selected spiritual gems and timeless reflections of Sheikh Muhammad Metwalli al-Shaarawi.',
    keywords: ['الشعراوي', 'الشيخ الشعراوي', 'خواطر الشعراوي', 'جواهر', 'shaarawi'],
  },
];

export interface WisdomSpeakerGroupMeta {
  id: WisdomSpeakerGroupId | 'all' | 'favorites';
  label: Record<AppLocale, string>;
}

export const WISDOM_SPEAKER_GROUPS: WisdomSpeakerGroupMeta[] = [
  {
    id: 'all',
    label: {
      ar: 'الكل',
      en: 'All',
      fr: 'Tous',
      es: 'Todos',
      de: 'Alle',
      nl: 'Alle',
      tr: 'Tümü',
      id: 'Semua',
      it: 'Tutti',
    },
  },
  {
    id: 'caliphs',
    label: {
      ar: 'الخلفاء الراشدون',
      en: 'Rightly-Guided Caliphs',
      fr: 'Califes Bien-Guidés',
      es: 'Califas Bien Guiados',
      de: 'Rechtgeleitete Kalifen',
      nl: 'Rechtgeleide Kaliefen',
      tr: 'Hulefâ-yi Râşidîn',
      id: 'Khulafaur Rasyidin',
      it: 'Califfi Ben Guidati',
    },
  },
  {
    id: 'sahaba',
    label: {
      ar: 'الصحابة الكرام',
      en: 'Noble Companions',
      fr: 'Compagnons',
      es: 'Compañeros',
      de: 'Gefährten',
      nl: 'Metgezellen',
      tr: 'Sahabe-i Kiram',
      id: 'Para Sahabat',
      it: 'Compagni',
    },
  },
  {
    id: 'imams',
    label: {
      ar: 'الأئمة والتابعون',
      en: 'Imams & Early Scholars',
      fr: 'Imams & Savants',
      es: 'Imames y Sabios',
      de: 'Imame & Gelehrte',
      nl: 'Imams & Geleerden',
      tr: 'İmamlar ve Alimler',
      id: 'Para Imam & Ulama',
      it: 'Imam e Sapienti',
    },
  },
  {
    id: 'shaarawi',
    label: {
      ar: 'الشيخ الشعراوي',
      en: 'Sheikh Al-Shaarawi',
      fr: 'Cheikh Al-Shaarawi',
      es: 'Sheij Al-Shaarawi',
      de: 'Scheich Al-Shaarawi',
      nl: 'Sheikh Al-Shaarawi',
      tr: 'Şeyh Şaaravî',
      id: 'Syekh Al-Sya’rawi',
      it: 'Sceicco Al-Shaarawi',
    },
  },
  {
    id: 'wise',
    label: {
      ar: 'الحكماء والمأثور',
      en: 'Classical Wisdom',
      fr: 'Sagesse Classique',
      es: 'Sabiduría Clásica',
      de: 'Klassische Weisheit',
      nl: 'Klassieke Wijsheid',
      tr: 'Hikmet ve Özdeyişler',
      id: 'Hikmah & Kata Bijak',
      it: 'Saggezza Classica',
    },
  },
  {
    id: 'favorites',
    label: {
      ar: 'المفضلة',
      en: 'Favorites',
      fr: 'Favoris',
      es: 'Favoritos',
      de: 'Favoriten',
      nl: 'Favorieten',
      tr: 'Favoriler',
      id: 'Favorit',
      it: 'Preferiti',
    },
  },
];

export interface WisdomUiStrings {
  kicker: string;
  heading: string;
  subheading: string;
  backToTazkiyah: string;
  backToChapters: string;
  homeLabel: string;
  dailyTitle: string;
  dailySub: string;
  searchPlaceholder: string;
  chaptersHeading: string;
  allChaptersBtn: string;
  reflectionLabel: string;
  saveCardBtn: string;
  shareBtn: string;
  copyBtn: string;
  copiedBtn: string;
  studioBtn: string;
  favoriteAdd: string;
  favoriteSaved: string;
  themeNight: string;
  themeGold: string;
  emptyFavorites: string;
  emptySearch: string;
  openChapter: string;
  sayingsUnit: string;
  chaptersUnit: string;
  prevChapter: string;
  nextChapter: string;
}

export const WISDOM_UI_9: Record<AppLocale, WisdomUiStrings> = {
  ar: {
    kicker: 'موسوعة التزكية والأخلاق · الزاهد',
    heading: 'حِكَم وأقوال مأثورة',
    subheading:
      'باقة مختارة وموثّقة من جواهر الخلفاء الراشدين والصحابة والأئمة والشيخ محمد متولي الشعراوي — بالاستماع الهادئ، وحفظ البطاقة، والمشاركة الفورية، والتصميم المباشر في الاستوديو.',
    backToTazkiyah: 'عودة للتزكية والأخلاق',
    backToChapters: 'كل الأبواب',
    homeLabel: 'الرئيسية',
    dailyTitle: 'حكمة اليوم',
    dailySub: 'تتجدد يومياً بقولٍ مأثورٍ يصفّي القلب ويضيء يومك',
    searchPlaceholder:
      'ابحث في جميع الحِكم (الزهد، الرزق، الرضا، الصبر، جبر الخواطر، الشعراوي، الشافعي، علي، عمر)...',
    chaptersHeading: 'أبواب الحِكم والأقوال المأثورة',
    allChaptersBtn: 'عرض الكل',
    reflectionLabel: 'إضاءة عملية:',
    saveCardBtn: 'حفظ البطاقة',
    shareBtn: 'مشاركة',
    copyBtn: 'نسخ',
    copiedBtn: 'تم النسخ',
    studioBtn: 'الاستوديو',
    favoriteAdd: 'حفظ بالمفضلة',
    favoriteSaved: 'بالمفضلة',
    themeNight: 'بطاقة ليلية زمردية',
    themeGold: 'بطاقة مخطوطة ذهبية',
    emptyFavorites: 'لم تحفظ أي حكمة في المفضلة بعد — اضغط على القلب بجانب أي قول مأثور لحفظه هنا.',
    emptySearch: 'لا توجد مقولات مطابقة للبحث — جرّب: الزهد، الرزق، الصبر، الرضا، الشعراوي، الشافعي.',
    openChapter: 'تصفّح الباب',
    sayingsUnit: 'مقولة موثّقة',
    chaptersUnit: 'أبواب موضوعية',
    prevChapter: 'الباب السابق',
    nextChapter: 'الباب التالي',
  },
  en: {
    kicker: 'Tazkiyah & Character · Al-Zahid',
    heading: 'Wisdom & Memorable Sayings',
    subheading:
      'A curated collection of timeless Islamic aphorisms from the Rightly-Guided Caliphs, Companions, Classical Imams, and Sheikh Al-Shaarawi—with calm audio, HD card saving, instant sharing, and direct Studio handoff.',
    backToTazkiyah: 'Back to Tazkiyah',
    backToChapters: 'All Chapters',
    homeLabel: 'Home',
    dailyTitle: 'Wisdom of the Day',
    dailySub: 'Refreshes daily with a verified saying to steady the heart',
    searchPlaceholder:
      'Search all sayings (Zuhd, sustenance, contentment, patience, Shaarawi, Shafi’i, Umar)...',
    chaptersHeading: 'Thematic Chapters',
    allChaptersBtn: 'View All',
    reflectionLabel: 'Practical Insight:',
    saveCardBtn: 'Save Card',
    shareBtn: 'Share',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    studioBtn: 'Studio',
    favoriteAdd: 'Bookmark',
    favoriteSaved: 'Saved',
    themeNight: 'Emerald Night Card',
    themeGold: 'Warm Gold Card',
    emptyFavorites: 'No bookmarked sayings yet — tap the heart icon on any saying to save it here.',
    emptySearch: 'No matching sayings — try: patience, Zuhd, sustenance, Shaarawi, contentment.',
    openChapter: 'Open Chapter',
    sayingsUnit: 'verified sayings',
    chaptersUnit: 'chapters',
    prevChapter: 'Previous Chapter',
    nextChapter: 'Next Chapter',
  },
  fr: {
    kicker: 'Tazkiyah & Éthique · Al-Zahid',
    heading: 'Sagesses & Paroles Mémorables',
    subheading:
      'Recueil authentifié de sagesses des Califes, Compagnons, Imams et Cheikh Al-Shaarawi — avec audio calme, sauvegarde HD, partage et Studio.',
    backToTazkiyah: 'Retour à Tazkiyah',
    backToChapters: 'Tous les chapitres',
    homeLabel: 'Accueil',
    dailyTitle: 'Sagesse du Jour',
    dailySub: 'Se renouvelle chaque jour pour apaiser le cœur',
    searchPlaceholder: 'Rechercher une sagesse (Zuhd, patience, subsistance, Shaarawi)...',
    chaptersHeading: 'Chapitres Thématiques',
    allChaptersBtn: 'Tout voir',
    reflectionLabel: 'Éclairage pratique :',
    saveCardBtn: 'Enregistrer',
    shareBtn: 'Partager',
    copyBtn: 'Copier',
    copiedBtn: 'Copié',
    studioBtn: 'Studio',
    favoriteAdd: 'Favori',
    favoriteSaved: 'Enregistré',
    themeNight: 'Carte Émeraude',
    themeGold: 'Carte Or Manuscrit',
    emptyFavorites: 'Aucun favori pour le moment.',
    emptySearch: 'Aucun résultat correspondant.',
    openChapter: 'Ouvrir',
    sayingsUnit: 'sagesses',
    chaptersUnit: 'chapitres',
    prevChapter: 'Chapitre précédent',
    nextChapter: 'Chapitre suivant',
  },
  es: {
    kicker: 'Tazkiyah y Ética · Al-Zahid',
    heading: 'Sabiduría y Dichos Memorables',
    subheading:
      'Colección verificada de sabidurías de los Califas, Compañeros, Imames y Sheij Al-Shaarawi, con audio, descarga HD y envío directo al Estudio.',
    backToTazkiyah: 'Volver a Tazkiyah',
    backToChapters: 'Todos los capítulos',
    homeLabel: 'Inicio',
    dailyTitle: 'Sabiduría del Día',
    dailySub: 'Se renueva cada día para iluminar el corazón',
    searchPlaceholder: 'Buscar sabiduría (Zuhd, paciencia, sustento, Shaarawi)...',
    chaptersHeading: 'Capítulos Temáticos',
    allChaptersBtn: 'Ver todos',
    reflectionLabel: 'Reflexión práctica:',
    saveCardBtn: 'Guardar tarjeta',
    shareBtn: 'Compartir',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado',
    studioBtn: 'Estudio',
    favoriteAdd: 'Favorito',
    favoriteSaved: 'Guardado',
    themeNight: 'Tarjeta Esmeralda',
    themeGold: 'Tarjeta Oro',
    emptyFavorites: 'Aún no tienes favoritos guardados.',
    emptySearch: 'No se encontraron coincidencias.',
    openChapter: 'Abrir',
    sayingsUnit: 'dichos',
    chaptersUnit: 'capítulos',
    prevChapter: 'Capítulo anterior',
    nextChapter: 'Capítulo siguiente',
  },
  de: {
    kicker: 'Tazkiya & Ethik · Al-Zahid',
    heading: 'Weisheiten & Denkwürdige Worte',
    subheading:
      'Authentische Sammlung von Weisheiten der Kalifen, Gefährten, Imame und Scheich Al-Shaarawi — mit Audio, HD-Karte und direktem Studio-Export.',
    backToTazkiyah: 'Zurück zu Tazkiya',
    backToChapters: 'Alle Kapitel',
    homeLabel: 'Startseite',
    dailyTitle: 'Weisheit des Tages',
    dailySub: 'Täglich neu zur Ruhe des Herzens',
    searchPlaceholder: 'Weisheiten durchsuchen (Zuhd, Geduld, Versorgung, Shaarawi)...',
    chaptersHeading: 'Thematische Kapitel',
    allChaptersBtn: 'Alle anzeigen',
    reflectionLabel: 'Praktischer Impuls:',
    saveCardBtn: 'Karte speichern',
    shareBtn: 'Teilen',
    copyBtn: 'Kopieren',
    copiedBtn: 'Kopiert',
    studioBtn: 'Studio',
    favoriteAdd: 'Merken',
    favoriteSaved: 'Gemerkt',
    themeNight: 'Smaragd-Karte',
    themeGold: 'Gold-Karte',
    emptyFavorites: 'Noch keine Favoriten gespeichert.',
    emptySearch: 'Keine passenden Weisheiten gefunden.',
    openChapter: 'Öffnen',
    sayingsUnit: 'Weisheiten',
    chaptersUnit: 'Kapitel',
    prevChapter: 'Vorheriges Kapitel',
    nextChapter: 'Nächstes Kapitel',
  },
  nl: {
    kicker: 'Tazkiyah & Ethiek · Al-Zahid',
    heading: 'Wijsheden & Gedenkwaardige Uitspraken',
    subheading:
      'Verzameling authentieke uitspraken van de Kaliefen, Metgezellen, Imams en Sheikh Al-Shaarawi — met audio, HD-kaart en Studio.',
    backToTazkiyah: 'Terug naar Tazkiyah',
    backToChapters: 'Alle hoofdstukken',
    homeLabel: 'Start',
    dailyTitle: 'Wijsheid van de Dag',
    dailySub: 'Vernieuwt dagelijks voor rust in het hart',
    searchPlaceholder: 'Zoek wijsheden (Zuhd, geduld, voorziening, Shaarawi)...',
    chaptersHeading: 'Thematische Hoofdstukken',
    allChaptersBtn: 'Alles tonen',
    reflectionLabel: 'Praktisch inzicht:',
    saveCardBtn: 'Kaart opslaan',
    shareBtn: 'Delen',
    copyBtn: 'Kopiëren',
    copiedBtn: 'Gekopieerd',
    studioBtn: 'Studio',
    favoriteAdd: 'Bewaren',
    favoriteSaved: 'Bewaard',
    themeNight: 'Smaragd-kaart',
    themeGold: 'Goud-kaart',
    emptyFavorites: 'Nog geen favorieten opgeslagen.',
    emptySearch: 'Geen overeenkomende wijsheden gevonden.',
    openChapter: 'Openen',
    sayingsUnit: 'wijsheden',
    chaptersUnit: 'hoofdstukken',
    prevChapter: 'Vorig hoofdstuk',
    nextChapter: 'Volgend hoofdstuk',
  },
  tr: {
    kicker: 'Tezkiye ve Ahlak · Ez-Zâhid',
    heading: 'Hikmetler ve Özlü Sözler',
    subheading:
      'Hulefâ-yi Râşidîn, Sahabe, İmamlar ve Şeyh Şaaravî’den seçkin hikmetler — sesli dinleme, HD kart indirme, paylaşım ve Stüdyo.',
    backToTazkiyah: 'Tezkiye’ye Dön',
    backToChapters: 'Tüm Bölümler',
    homeLabel: 'Ana Sayfa',
    dailyTitle: 'Günün Hikmeti',
    dailySub: 'Her gün kalbe ferahlık veren yeni bir hikmet',
    searchPlaceholder: 'Hikmetlerde ara (zühd, rızık, sabır, rıza, Şaaravî)...',
    chaptersHeading: 'Konulu Bölümler',
    allChaptersBtn: 'Tümü',
    reflectionLabel: 'Günlük Yansıma:',
    saveCardBtn: 'Kartı Kaydet',
    shareBtn: 'Paylaş',
    copyBtn: 'Kopyala',
    copiedBtn: 'Kopyalandı',
    studioBtn: 'Stüdyo',
    favoriteAdd: 'Favori',
    favoriteSaved: 'Kaydedildi',
    themeNight: 'Zümrüt Kart',
    themeGold: 'Altın Kart',
    emptyFavorites: 'Henüz favori eklemediniz.',
    emptySearch: 'Eşleşen hikmet bulunamadı.',
    openChapter: 'Bölümü Aç',
    sayingsUnit: 'hikmet',
    chaptersUnit: 'bölüm',
    prevChapter: 'Önceki Bölüm',
    nextChapter: 'Sonraki Bölüm',
  },
  id: {
    kicker: 'Tazkiyah & Akhlak · Al-Zahid',
    heading: 'Hikmah & Kata-Kata Mutiara',
    subheading:
      'Kumpulan hikmah pilihan dari Khulafaur Rasyidin, Sahabat, Para Imam, dan Syekh Al-Sya’rawi — dilengkapi audio, simpan kartu HD, berbagi, dan Studio.',
    backToTazkiyah: 'Kembali ke Tazkiyah',
    backToChapters: 'Semua Bab',
    homeLabel: 'Beranda',
    dailyTitle: 'Hikmah Hari Ini',
    dailySub: 'Berganti setiap hari untuk menenangkan hati',
    searchPlaceholder: 'Cari hikmah (zuhud, rezeki, sabar, ridha, Sya’rawi)...',
    chaptersHeading: 'Bab Tematik',
    allChaptersBtn: 'Lihat Semua',
    reflectionLabel: 'Renungan Praktis:',
    saveCardBtn: 'Simpan Kartu',
    shareBtn: 'Bagikan',
    copyBtn: 'Salin',
    copiedBtn: 'Tersalin',
    studioBtn: 'Studio',
    favoriteAdd: 'Simpan',
    favoriteSaved: 'Tersimpan',
    themeNight: 'Kartu Zamrud',
    themeGold: 'Kartu Emas',
    emptyFavorites: 'Belum ada hikmah favorit.',
    emptySearch: 'Tidak ditemukan hikmah yang cocok.',
    openChapter: 'Buka Bab',
    sayingsUnit: 'hikmah',
    chaptersUnit: 'bab',
    prevChapter: 'Bab Sebelumnya',
    nextChapter: 'Bab Berikutnya',
  },
  it: {
    kicker: 'Tazkiyah ed Etica · Al-Zahid',
    heading: 'Saggezze e Detti Memorabili',
    subheading:
      'Raccolta autenticata di saggezze dei Califfi, Compagni, Imam e Sceicco Al-Shaarawi — con audio, salvataggio scheda HD, condivisione e Studio.',
    backToTazkiyah: 'Torna a Tazkiyah',
    backToChapters: 'Tutti i capitoli',
    homeLabel: 'Home',
    dailyTitle: 'Saggezza del Giorno',
    dailySub: 'Si rinnova ogni giorno per illuminare il cuore',
    searchPlaceholder: 'Cerca saggezze (Zuhd, pazienza, sostentamento, Shaarawi)...',
    chaptersHeading: 'Capitoli Tematici',
    allChaptersBtn: 'Vedi tutto',
    reflectionLabel: 'Spunto pratico:',
    saveCardBtn: 'Salva scheda',
    shareBtn: 'Condividi',
    copyBtn: 'Copia',
    copiedBtn: 'Copiato',
    studioBtn: 'Studio',
    favoriteAdd: 'Salva',
    favoriteSaved: 'Salvato',
    themeNight: 'Scheda Smeraldo',
    themeGold: 'Scheda Oro',
    emptyFavorites: 'Nessun preferito salvato.',
    emptySearch: 'Nessun risultato trovato.',
    openChapter: 'Apri',
    sayingsUnit: 'detti',
    chaptersUnit: 'capitoli',
    prevChapter: 'Capitolo precedente',
    nextChapter: 'Capitolo successivo',
  },
};

export function getDailyWisdomSaying(date: Date = new Date()): WisdomSaying {
  const dayIndex = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  );
  const idx = ((dayIndex % WISDOM_SAYINGS.length) + WISDOM_SAYINGS.length) % WISDOM_SAYINGS.length;
  return WISDOM_SAYINGS[idx];
}

export function getWisdomChapterById(id: WisdomChapterId): WisdomChapterMeta {
  return WISDOM_CHAPTERS.find((c) => c.id === id) || WISDOM_CHAPTERS[0];
}

export function searchWisdomSayings(query: string, limit = 8): WisdomSaying[] {
  const norm = normalizeArabicText(query.trim()).toLowerCase();
  if (!norm) return [];
  const tokens = norm.split(/\s+/).filter((t) => t.length >= 2);
  if (tokens.length === 0) return [];

  const scored: Array<{ saying: WisdomSaying; score: number }> = [];
  for (const s of WISDOM_SAYINGS) {
    const ch = getWisdomChapterById(s.chapterId);
    const hay = normalizeArabicText(
      `${s.textAr} ${s.textEn} ${s.authorAr} ${s.authorEn} ${s.sourceAr} ${s.reflectionAr} ${ch.title.ar} ${ch.title.en} ${s.keywords.join(' ')} ${ch.keywords.join(' ')}`
    ).toLowerCase();

    let score = 0;
    if (hay.includes(norm)) score += 30;
    const kwNorm = normalizeArabicText(s.keywords.join(' ')).toLowerCase();
    const authorNorm = normalizeArabicText(`${s.authorAr} ${s.authorEn}`).toLowerCase();
    const chNorm = normalizeArabicText(`${ch.title.ar} ${ch.title.en}`).toLowerCase();

    for (const tk of tokens) {
      if (authorNorm.includes(tk)) score += 16;
      if (kwNorm.includes(tk)) score += 14;
      if (chNorm.includes(tk)) score += 10;
      if (hay.includes(tk)) score += 6;
    }

    if (score > 0) {
      scored.push({ saying: s, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.saying);
}
