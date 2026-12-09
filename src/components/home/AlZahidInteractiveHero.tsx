import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Gamepad2,
  Headphones,
  Heart,
  Home,
  LayoutGrid,
  MailOpen,
  MessageCircle,
  Moon,
  Music,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ENCYCLOPEDIAS } from '../../data/encyclopedias';
import type { AppLocale } from '../../i18n/languages';
import type { AppRoute } from '../../types/zahed';
import { openFounderLetterModal } from './FounderMessageModal';

const FOUNDER_LETTER_TRIGGER_LABELS: Record<AppLocale, string> = {
  ar: 'رسالتي لكم',
  en: 'My Letter to You',
  fr: 'Ma lettre',
  nl: 'Mijn brief',
  de: 'Mein Brief',
  tr: 'Size mesajım',
  id: 'Pesan saya',
  it: 'La mia lettera',
};

interface HeroShellCopy {
  welcomeTitle: string;
  welcomeSubline: string;
  welcomeBody: string;
  tourHeading: string;
  tourHint: string;
  prevBtn: string;
  nextBtn: string;
  backBtn: string;
  homeBtn: string;
  exploreAllBtn: string;
  methodologyBtn: string;
  includedLabel: string;
  prayerBtn: string;
  fastingBtn: string;
  nextPrayerPrefix: string;
}

const HERO_SHELL_COPY: Record<AppLocale, HeroShellCopy> = {
  ar: {
    welcomeTitle: 'مرحباً بك في عالم الزاهد',
    welcomeSubline: 'أكثر من ٢٣ موسوعة إسلامية وإنسانية موثّقة · بالـ ٨ لغات · وتعمل أوفلاين',
    welcomeBody:
      'هنا لا تجد مجرد صفحات تقرؤها وتغادر، بل بيتاً معرفياً دافئاً يجمع لك القرآن والسنّة والتلاوات النادرة وفقه الحياة والتواشيح، مع أدوات يومية تعينك على العبادة، وعالم ألعاب وفيديوهات محبّب لأطفالك، ورفيق ذكي يمشي معك خطوة بخطوة.',
    tourHeading: 'جولة تفاعلية في كل أقسام عالم الزاهد',
    tourHint: 'اضغط على أي قسم لفتحه مباشرة في صفحة كاملة مع التنقّل بين الأقسام',
    prevBtn: 'السابق',
    nextBtn: 'التالي',
    backBtn: 'رجوع للجولة',
    homeBtn: 'الرئيسية',
    exploreAllBtn: 'تصفّح كل الموسوعات (٢٣+)',
    methodologyBtn: 'منهجية التوثيق والأمانة',
    includedLabel: 'الأقسام المرتبطة في هذه المحطة:',
    prayerBtn: 'المواقيت والقبلة',
    fastingBtn: 'متابع الصيام ورمضان',
    nextPrayerPrefix: 'الصلاة القادمة:',
  },
  en: {
    welcomeTitle: 'Welcome to the World of Al-Zahid',
    welcomeSubline: '23+ Verified Islamic & Human Encyclopedias · 8 Languages · Offline Ready',
    welcomeBody:
      'More than pages to browse — a calm, living sanctuary bringing together the Quran, authentic Sunnah, rare classic recitations, practical jurisprudence, daily worship trackers, joyful kids games & prophet cartoons, and your smart companion Rafiqi.',
    tourHeading: 'Interactive Tour of Every World in Al-Zahid',
    tourHint: 'Tap any section to open its full focused guide with Previous / Next navigation',
    prevBtn: 'Previous',
    nextBtn: 'Next',
    backBtn: 'Back to Tour',
    homeBtn: 'Home',
    exploreAllBtn: 'Browse All 23+ Encyclopedias',
    methodologyBtn: 'Verification Methodology',
    includedLabel: 'Encyclopedias in this world:',
    prayerBtn: 'Prayer & Qibla',
    fastingBtn: 'Fasting & Ramadan',
    nextPrayerPrefix: 'Next Prayer:',
  },
  fr: {
    welcomeTitle: 'Bienvenue dans l’univers d’Al-Zahid',
    welcomeSubline: '23+ Encyclopédies vérifiées · 8 Langues · Hors ligne',
    welcomeBody:
      'Un espace apaisant réunissant le Saint Coran, la Sunnah, les récitations rares, le Fiqh pratique, les invocations, des jeux & dessins animés pour enfants et votre compagnon Rafiqi.',
    tourHeading: 'Visite interactive de tous les espaces d’Al-Zahid',
    tourHint: 'Touchez une rubrique pour ouvrir son aperçu complet avec navigation Précédent / Suivant',
    prevBtn: 'Précédent',
    nextBtn: 'Suivant',
    backBtn: 'Retour',
    homeBtn: 'Accueil',
    exploreAllBtn: 'Explorer les 23+ encyclopédies',
    methodologyBtn: 'Méthodologie vérifiée',
    includedLabel: 'Sections incluses :',
    prayerBtn: 'Prières & Qibla',
    fastingBtn: 'Jeûne & Ramadan',
    nextPrayerPrefix: 'Prochaine prière :',
  },
  nl: {
    welcomeTitle: 'Welkom in de wereld van Al-Zahid',
    welcomeSubline: '23+ Geverifieerde Encyclopedieën · 8 Talen · Offline klaar',
    welcomeBody:
      'Een rustige kennisomgeving met de Edele Koran, authentieke Sunnah, zeldzame recitaties, praktisch Fiqh, kinderspellen & profetenverhalen en uw metgezel Rafiqi.',
    tourHeading: 'Interactieve rondleiding door alle onderdelen van Al-Zahid',
    tourHint: 'Tik op een onderdeel om direct het volledige overzicht te openen',
    prevBtn: 'Vorige',
    nextBtn: 'Volgende',
    backBtn: 'Terug',
    homeBtn: 'Start',
    exploreAllBtn: 'Bekijk alle 23+ encyclopedieën',
    methodologyBtn: 'Verificatiemethodologie',
    includedLabel: 'Onderdelen in dit gedeelte:',
    prayerBtn: 'Gebed & Qibla',
    fastingBtn: 'Vasten & Ramadan',
    nextPrayerPrefix: 'Volgend gebed:',
  },
  de: {
    welcomeTitle: 'Willkommen in der Welt von Al-Zahid',
    welcomeSubline: '23+ Geprüfte Enzyklopädien · 8 Sprachen · Offline bereit',
    welcomeBody:
      'Ein ruhiger Wissensraum für Koran, authentische Sunnah, seltene Rezitationen, praktisches Fiqh, Kinderspiele & Propheten-Videos sowie Ihren klugen Begleiter Rafiqi.',
    tourHeading: 'Interaktive Tour durch alle Bereiche von Al-Zahid',
    tourHint: 'Tippen Sie auf einen Bereich, um die vollständige Übersicht direkt zu öffnen',
    prevBtn: 'Zurück',
    nextBtn: 'Weiter',
    backBtn: 'Zurück',
    homeBtn: 'Startseite',
    exploreAllBtn: 'Alle 23+ Enzyklopädien entdecken',
    methodologyBtn: 'Prüfmethodik',
    includedLabel: 'Enthaltene Bereiche:',
    prayerBtn: 'Gebet & Qibla',
    fastingBtn: 'Fasten & Ramadan',
    nextPrayerPrefix: 'Nächstes Gebet:',
  },
  tr: {
    welcomeTitle: 'Al-Zahid Dünyasına Hoş Geldiniz',
    welcomeSubline: '23+ Doğrulanmış Ansiklopedi · 8 Dil · Çevrimdışı Hazır',
    welcomeBody:
      'Kur’an, sahih Sünnet, nadir tilavetler, pratik Fıkıh, Ramazan ibtihalleri, çocuk oyunları ve peygamber çizgi filmleri ile akıllı yol arkadaşınız Rafiqi tek çatıda.',
    tourHeading: 'Al-Zahid’in Tüm Bölümlerinde Etkileşimli Tur',
    tourHint: 'Tam sayfa rehberini açmak için herhangi bir bölüme dokunun',
    prevBtn: 'Önceki',
    nextBtn: 'Sonraki',
    backBtn: 'Geri',
    homeBtn: 'Ana Sayfa',
    exploreAllBtn: 'Tüm 23+ Ansiklopediyi Keşfet',
    methodologyBtn: 'Doğrulama Metodolojisi',
    includedLabel: 'Bu bölümdeki ansiklopediler:',
    prayerBtn: 'Namaz & Kıble',
    fastingBtn: 'Oruç & Ramazan',
    nextPrayerPrefix: 'Sonraki Vakit:',
  },
  id: {
    welcomeTitle: 'Selamat Datang di Dunia Al-Zahid',
    welcomeSubline: '23+ Ensiklopedia Terverifikasi · 8 Bahasa · Siap Offline',
    welcomeBody:
      'Rumah ilmu tenang yang memadukan Al-Qur’an, Sunnah shahih, tilawah langka, Fikih praktis, permainan & video kisah nabi anak, serta sahabat cerdas Rafiqi.',
    tourHeading: 'Tur Interaktif Lengkap di Dunia Al-Zahid',
    tourHint: 'Ketuk bagian mana saja untuk membuka tampilan penuh dengan tombol Sebelumnya / Berikutnya',
    prevBtn: 'Sebelumnya',
    nextBtn: 'Berikutnya',
    backBtn: 'Kembali',
    homeBtn: 'Beranda',
    exploreAllBtn: 'Jelajahi 23+ Ensiklopedia',
    methodologyBtn: 'Metodologi Verifikasi',
    includedLabel: 'Bagian terkait:',
    prayerBtn: 'Shalat & Kiblat',
    fastingBtn: 'Puasa & Ramadan',
    nextPrayerPrefix: 'Shalat Berikutnya:',
  },
  it: {
    welcomeTitle: 'Benvenuto nel mondo di Al-Zahid',
    welcomeSubline: '23+ Enciclopedie Verificate · 8 Lingue · Pronto Offline',
    welcomeBody:
      'Una casa serena che unisce Corano, Sunnah autentica, recitazioni rare, Fiqh pratico, giochi e cartoni dei Profeti per bambini e il compagno Rafiqi.',
    tourHeading: 'Tour interattivo di tutti i mondi di Al-Zahid',
    tourHint: 'Tocca una sezione per aprirla a schermo intero con navigazione Indietro / Avanti',
    prevBtn: 'Indietro',
    nextBtn: 'Avanti',
    backBtn: 'Torna al Tour',
    homeBtn: 'Home',
    exploreAllBtn: 'Esplora tutte le 23+ enciclopedie',
    methodologyBtn: 'Metodologia di verifica',
    includedLabel: 'Sezioni incluse:',
    prayerBtn: 'Preghiera & Qibla',
    fastingBtn: 'Digiuno & Ramadan',
    nextPrayerPrefix: 'Prossima Preghiera:',
  },
};

const STATION_SHORT_LOCALE: Record<string, Record<AppLocale, string>> = {
  quran: {
    ar: 'القرآن والتفسير',
    en: 'Quran & Tafsir',
    fr: 'Coran & Tafsir',
    nl: 'Koran & Tafsir',
    de: 'Koran & Tafsir',
    tr: 'Kur’an & Tefsir',
    id: 'Al-Qur’an & Tafsir',
    it: 'Corano & Tafsir',
  },
  'rare-audio': {
    ar: 'النوادر والتواشيح',
    en: 'Rare & Ibtihalat',
    fr: 'Récitations rares',
    nl: 'Zeldzame Audio',
    de: 'Seltene Rezitation',
    tr: 'Nadir & İbtihaller',
    id: 'Tilawah Langka',
    it: 'Recitazioni Rare',
  },
  hadith: {
    ar: 'الحديث الشريف',
    en: 'Hadith Books',
    fr: 'Hadith Authentique',
    nl: 'Hadith-boeken',
    de: 'Hadith-Werke',
    tr: 'Hadis Külliyatı',
    id: 'Kitab Hadis',
    it: 'Raccolte Hadith',
  },
  fiqh: {
    ar: 'فقه السنّة والمغترب',
    en: 'Fiqh & Traveler',
    fr: 'Fiqh & Voyageur',
    nl: 'Fiqh & Reiziger',
    de: 'Fiqh & Reisende',
    tr: 'Fıkıh & Yolcu',
    id: 'Fikih & Musafir',
    it: 'Fiqh & Viaggiatore',
  },
  aqidah: {
    ar: 'العقيدة وأسماء الله',
    en: 'Aqidah & 99 Names',
    fr: 'Foi & 99 Noms',
    nl: 'Geloofsleer & 99',
    de: 'Glaube & 99 Namen',
    tr: 'Akaid & Esma',
    id: 'Akidah & Asmaul Husna',
    it: 'Fede & 99 Nomi',
  },
  seerah: {
    ar: 'السيرة والتاريخ',
    en: 'Seerah & History',
    fr: 'Sîra & Histoire',
    nl: 'Sira & Geschiedenis',
    de: 'Sira & Geschichte',
    tr: 'Siyer & Tarih',
    id: 'Sirah & Sejarah',
    it: 'Sira & Storia',
  },
  adhkar: {
    ar: 'الأذكار والمواقيت',
    en: 'Adhkar & Prayer',
    fr: 'Adhkar & Prières',
    nl: 'Adhkar & Gebed',
    de: 'Adhkar & Gebet',
    tr: 'Zikir & Vakitler',
    id: 'Dzikir & Shalat',
    it: 'Adhkar & Preghiera',
  },
  tazkiyah: {
    ar: 'التزكية والأخلاق',
    en: 'Tazkiyah & Ethics',
    fr: 'Tazkiyah & Éthique',
    nl: 'Tazkiyah & Ethiek',
    de: 'Tazkiyah & Ethik',
    tr: 'Tezkiye & Ahlak',
    id: 'Tazkiyah & Akhlak',
    it: 'Tazkiyah & Etica',
  },
  kids: {
    ar: 'براعم الزاهد',
    en: 'Kids: Play & Videos',
    fr: 'Enfants & Vidéos',
    nl: 'Kinderen & Video’s',
    de: 'Kinder & Videos',
    tr: 'Çocuklar & Video',
    id: 'Anak & Video Nabi',
    it: 'Bambini & Video',
  },
  'family-community': {
    ar: 'الأسرة والمجتمع',
    en: 'Family & Community',
    fr: 'Famille & Communauté',
    nl: 'Familie & Gemeenschap',
    de: 'Familie & Gemeinschaft',
    tr: 'Aile & Topluluk',
    id: 'Keluarga & Komunitas',
    it: 'Famiglia & Comunità',
  },
  'library-studio': {
    ar: 'مكتبتي والاستوديو',
    en: 'Library & Studio',
    fr: 'Bibliothèque & Studio',
    nl: 'Bibliotheek & Studio',
    de: 'Bibliothek & Studio',
    tr: 'Kütüphane & Stüdyo',
    id: 'Perpustakaan & Studio',
    it: 'Libreria & Studio',
  },
  rafiqi: {
    ar: 'رفيقي والتنقل',
    en: 'Rafiqi & Navigation',
    fr: 'Rafiqi & Navigation',
    nl: 'Rafiqi & Navigatie',
    de: 'Rafiqi & Navigation',
    tr: 'Rafiqi & Gezinme',
    id: 'Rafiqi & Navigasi',
    it: 'Rafiqi & Navigazione',
  },
};

const STATION_CTA_LOCALE: Record<string, Record<AppLocale, string>> = {
  quran: {
    ar: 'افتح المصحف الشريف',
    en: 'Open Noble Mushaf',
    fr: 'Ouvrir le Saint Coran',
    nl: 'Open de Edele Koran',
    de: 'Edlen Koran öffnen',
    tr: 'Mushaf-ı Şerif’i Aç',
    id: 'Buka Mushaf Al-Qur’an',
    it: 'Apri il Sacro Corano',
  },
  'rare-audio': {
    ar: 'ادخل النوادر والابتهالات',
    en: 'Open Rare Audio & Ibtihalat',
    fr: 'Ouvrir les récitations rares',
    nl: 'Open Zeldzame Audio',
    de: 'Seltene Rezitationen öffnen',
    tr: 'Nadir Tilavetleri Aç',
    id: 'Buka Tilawah Langka',
    it: 'Apri Recitazioni Rare',
  },
  hadith: {
    ar: 'تصفّح موسوعة الحديث',
    en: 'Open Hadith Encyclopedia',
    fr: 'Ouvrir l’Encyclopédie Hadith',
    nl: 'Open Hadith Encyclopedie',
    de: 'Hadith-Enzyklopädie öffnen',
    tr: 'Hadis Ansiklopedisini Aç',
    id: 'Buka Ensiklopedia Hadis',
    it: 'Apri Enciclopedia Hadith',
  },
  fiqh: {
    ar: 'ادخل الفقه والشريعة',
    en: 'Open Fiqh & Shariah',
    fr: 'Ouvrir Fiqh & Charia',
    nl: 'Open Fiqh & Shariah',
    de: 'Fiqh & Scharia öffnen',
    tr: 'Fıkıh & Şeriat’ı Aç',
    id: 'Buka Fikih & Syariah',
    it: 'Apri Fiqh & Shariah',
  },
  aqidah: {
    ar: 'افتح العقيدة وأسماء الله',
    en: 'Open Aqidah & 99 Names',
    fr: 'Ouvrir Foi & 99 Noms',
    nl: 'Open Geloofsleer & 99 Namen',
    de: 'Glaube & 99 Namen öffnen',
    tr: 'Akaid & Esmâ’yı Aç',
    id: 'Buka Akidah & Asmaul Husna',
    it: 'Apri Fede & 99 Nomi',
  },
  seerah: {
    ar: 'تصفّح السيرة النبوية',
    en: 'Explore Seerah Timeline',
    fr: 'Explorer la Sîra',
    nl: 'Verken de Sira-tijdlijn',
    de: 'Sira-Zeitstrahl öffnen',
    tr: 'Siyer Zaman Çizgisini Aç',
    id: 'Jelajahi Linimasa Sirah',
    it: 'Esplora la Sira',
  },
  adhkar: {
    ar: 'افتح الأذكار والمواقيت',
    en: 'Open Adhkar & Prayer Times',
    fr: 'Ouvrir Adhkar & Prières',
    nl: 'Open Adhkar & Gebedstijden',
    de: 'Adhkar & Gebetszeiten öffnen',
    tr: 'Zikir & Vakitleri Aç',
    id: 'Buka Dzikir & Waktu Shalat',
    it: 'Apri Adhkar & Preghiere',
  },
  tazkiyah: {
    ar: 'ابدأ مسار التزكية',
    en: 'Start Tazkiyah Track',
    fr: 'Commencer Tazkiyah',
    nl: 'Start Tazkiyah-pad',
    de: 'Tazkiyah-Pfad starten',
    tr: 'Tezkiye Yolculuğuna Başla',
    id: 'Mulai Jalur Tazkiyah',
    it: 'Inizia Percorso Tazkiyah',
  },
  kids: {
    ar: 'افتح عالم براعم الزاهد',
    en: 'Launch Al-Zahid Buds',
    fr: 'Ouvrir l’Espace Enfants',
    nl: 'Open Kinderwereld',
    de: 'Kinderwelt öffnen',
    tr: 'Çocuk Dünyasını Aç',
    id: 'Buka Dunia Anak',
    it: 'Apri Mondo Bambini',
  },
  'family-community': {
    ar: 'افتح الأسرة والمجتمع',
    en: 'Open Family & Community',
    fr: 'Ouvrir Famille & Communauté',
    nl: 'Open Familie & Gemeenschap',
    de: 'Familie & Gemeinschaft öffnen',
    tr: 'Aile & Topluluğu Aç',
    id: 'Buka Keluarga & Komunitas',
    it: 'Apri Famiglia & Comunità',
  },
  'library-studio': {
    ar: 'افتح مكتبتي والاستوديو',
    en: 'Open My Library & Studio',
    fr: 'Ouvrir Bibliothèque & Studio',
    nl: 'Open Bibliotheek & Studio',
    de: 'Bibliothek & Studio öffnen',
    tr: 'Kütüphane & Stüdyoyu Aç',
    id: 'Buka Perpustakaan & Studio',
    it: 'Apri Libreria & Studio',
  },
  rafiqi: {
    ar: 'تحدّث مع «رفيقي» الآن',
    en: 'Chat With Rafiqi Now',
    fr: 'Parler avec Rafiqi',
    nl: 'Praat met Rafiqi',
    de: 'Mit Rafiqi sprechen',
    tr: 'Rafiqi ile Konuş',
    id: 'Bicara dengan Rafiqi',
    it: 'Parla con Rafiqi',
  },
};

interface TourStation {
  id: string;
  emoji: string;
  titleAr: string;
  titleEn: string;
  storyAr: string;
  storyEn: string;
  highlightsAr: [string, string, string];
  highlightsEn: [string, string, string];
  route?: AppRoute;
  openRafiqi?: boolean;
  slugs: string[];
}

const ALL_WORLD_STATIONS: TourStation[] = [
  {
    id: 'quran',
    emoji: '📖',
    titleAr: 'المصحف الشريف، التفسير بـ ٨ لغات، ومدرّب الكلمة المخفية',
    titleEn: 'Noble Mushaf, 8-Language Tafsir & Hidden-Word Hifz',
    storyAr: 'اقرأ المصحف بأوراق مريحة للعين مع بقاء الشاشة مضيئة أثناء القراءة، واستمع في الخلفية لأكثر من ٢٧٠ قارئاً مع حفظ تلقائي أوفلاين ومؤقّت النوم وتفسير الشعراوي والميسّر.',
    storyEn: 'Read the Mushaf on warm sepia pages with Wake-Lock, listen to 270+ reciters in the background with auto-offline caching, sleep timer, thematic index, and Hidden-Word Hifz.',
    highlightsAr: ['المصحف والتفسير بـ ٨ لغات', 'حفظ صوتي تلقائي أوفلاين', 'تحدّي الكلمة المخفية للحفظ'],
    highlightsEn: ['Certified Tafsir in 8 languages', 'Auto-save audio offline', 'Hidden-Word Hifz Challenge'],
    route: { view: 'encyclopedia', slug: 'quran' },
    slugs: ['quran', 'tafsir'],
  },
  {
    id: 'rare-audio',
    emoji: '🎙️',
    titleAr: 'نوادر الحفلات التاريخية، ٣٠ ابتهال رمضان، وأدعية محمد جبريل',
    titleEn: 'Vintage Concerts, 30 Ramadan Ibtihalat & Muhammad Jibril Duas',
    storyAr: 'استمتع بحفلات الزمن الجميل النادرة للشيخ عبد الباسط ومصطفى إسماعيل ومحمد رفعت والمنشاوي وأحمد نعينع، مع ٣٠ ابتهال وتوشيح رمضاني وموسوعة أدعية الشيخ محمد جبريل ووضع السيارة وقائمتك المفضّلة.',
    storyEn: 'Experience classic vintage concerts by Abdul Basit, Mustafa Ismail, Muhammad Rifaat, Al-Minshawi & Ahmad Nuinaa, plus 30 Ramadan Ibtihalat, Muhammad Jibril Duas, custom playlist & Driving Mode.',
    highlightsAr: ['حفلات الزمن الجميل النادرة', '٣٠ ابتهال رمضاني وأدعية جبريل', 'قائمتي المفضّلة + وضع السيارة'],
    highlightsEn: ['Historic vintage Quran concerts', '30 Ramadan Ibtihalat & Jibril Duas', 'Custom Playlist & Driving Mode'],
    route: { view: 'encyclopedia', slug: 'audio' },
    slugs: ['audio'],
  },
  {
    id: 'hadith',
    emoji: '📜',
    titleAr: 'موسوعة الحديث الشريف والدواوين التسعة الموثّقة',
    titleEn: 'Authentic Hadith Encyclopedia & Nine Major Collections',
    storyAr: 'تصفّح صحيح البخاري ومسلم وسنن أبي داود والترمذي والنسائي وابن ماجه والموطأ مع الشرح والتخريج وغريب الحديث ومختارات حديث اليوم.',
    storyEn: 'Browse Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Tirmidhi, Nasai, Ibn Majah, and Muwatta with verification grades, glossary, and daily curated Hadith.',
    highlightsAr: ['دواوين السنة النبوية التسعة', 'درجة الصحة ومعجم الغريب', 'بحث فوري ونسخ موثّق'],
    highlightsEn: ['Nine classic Hadith collections', 'Authenticity grades & glossary', 'Instant search & verified copy'],
    route: { view: 'encyclopedia', slug: 'hadith' },
    slugs: ['hadith'],
  },
  {
    id: 'fiqh',
    emoji: '⚖️',
    titleAr: 'موسوعة فقه السنّة (٣ مجلدات)، الزكاة والمواريث، ودليل المغترب',
    titleEn: '3-Volume Fiqh al-Sunnah, Zakah/Inheritance & Traveler Guide',
    storyAr: 'اقرأ كتاب «فقه السنّة» كاملاً بفهرس منسدل واختبار فقهي تفاعلي، واحسب زكاتك حسب بلدك والمواريث الشرعية ودليل الحج والعمرة، وارجع لدليل المسافر والمغترب.',
    storyEn: 'Read all 3 volumes of Fiqh al-Sunnah with collapsible menus and quiz, calculate country-linked Zakah & Inheritance, follow Hajj/Umrah steps, and consult the Traveler & Abroad Guide.',
    highlightsAr: ['فقه السنّة الكاملة + اختبار', 'حاسبة الزكاة والمواريث والحج', 'دليل المسافر والمغترب'],
    highlightsEn: ['Complete Fiqh al-Sunnah + Quiz', 'Zakah, Inheritance & Hajj tools', 'Traveler & Muslims Abroad Guide'],
    route: { view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' },
    slugs: ['fiqh', 'fatwa'],
  },
  {
    id: 'aqidah',
    emoji: '☀️',
    titleAr: 'أسماء الله الحسنى، العقيدة الصافية، واليقين والبراهين',
    titleEn: '99 Beautiful Names of Allah, Pure Creed & Certainty Proofs',
    storyAr: 'تدبّر في أسماء الله الحسنى التسعة والتسعين ومعانيها وأثرها الإيماني في حياتك اليومية مع أصول العقيدة الصافية وموسوعة اليقين والبراهين في الرد على الشبهات.',
    storyEn: 'Reflect on all 99 Beautiful Names of Allah with daily takeaways, clear foundations of creed, and the Certainty & Proofs encyclopedia answering doubts.',
    highlightsAr: ['أسماء الله الحسنى الـ ٩٩', 'اسم الله اليومي وتدبّره', 'موسوعة اليقين والبراهين (الرد على الشبهات)'],
    highlightsEn: ['All 99 Beautiful Names', 'Daily Name reflection', 'Certainty & Proofs (Answering Doubts)'],
    route: { view: 'encyclopedia', slug: 'yaqeen' },
    slugs: ['aqidah', 'yaqeen'],
  },
  {
    id: 'seerah',
    emoji: '🕌',
    titleAr: 'الخط الزمني التفاعلي للسيرة النبوية والحضارة الإسلامية',
    titleEn: 'Interactive Prophetic Seerah Timeline & Islamic Civilization',
    storyAr: 'عِش محطات السيرة النبوية بالترتيب الزمني من المولد والهجرة حتى حجة الوداع، وتعرّف على سير الصحابة وعلماء الحضارة الإسلامية عبر العصور.',
    storyEn: 'Walk chronologically through the life of the Prophet ﷺ from Makkah and Hijrah to the Farewell Pilgrimage, alongside biographies of the Companions and civilization milestones.',
    highlightsAr: ['خط زمني تفاعلي للسيرة', 'دروس وعِبر من كل محطة', 'سير الصحابة والتاريخ الإسلامي'],
    highlightsEn: ['Chronological Seerah timeline', 'Practical lessons per milestone', 'Companions & Civilization history'],
    route: { view: 'encyclopedia', slug: 'seerah' },
    slugs: ['seerah', 'history', 'civilization'],
  },
  {
    id: 'adhkar',
    emoji: '📿',
    titleAr: 'أذكار الصباح والمساء، المسبحة، مواقيت الصلاة، والتقويم الهجري',
    titleEn: 'Morning/Evening Adhkar, Tasbih, Prayer Times & Hijri Calendar',
    storyAr: 'حافظ على أذكارك اليومية بعدّاد ذكي وصوت مريح، وتابع مواقيت الصلاة واتجاه القبلة والأيام البيض وصيام الاثنين والخميس ومواسم رمضان والعيد.',
    storyEn: 'Keep daily Adhkar with a smart counter, accurate prayer times & Qibla compass, White Days & Ramadan fasting tracker, and automatic Hijri seasonal greetings.',
    highlightsAr: ['أذكار الصباح والمساء والمسبحة', 'مواقيت الصلاة وبوصلة القبلة', 'متابع الصيام والتقويم الهجري'],
    highlightsEn: ['Morning/Evening Adhkar & Tasbih', 'Prayer times & Qibla compass', 'Fasting & Hijri Calendar'],
    route: { view: 'encyclopedia', slug: 'adhkar' },
    slugs: ['adhkar', 'ramadan'],
  },
  {
    id: 'tazkiyah',
    emoji: '🌿',
    titleAr: 'مسارات التزكية العملية، سلامة الصدر، وأخلاق المسلم اليومية',
    titleEn: 'Guided Heart-Purification Tracks & Practical Islamic Ethics',
    storyAr: 'رحلات عملية مرتّبة لبناء الخشوع، جبر الخاطر، برّ الوالدين، الصبر، والأخلاق المهنية والاجتماعية بتمارين تطبيقية واضحة.',
    storyEn: 'Structured practical tracks for humility in prayer, emotional resilience, kindness to parents, patience, and workplace/social ethics.',
    highlightsAr: ['مسارات تزكية خطوة بخطوة', 'تمارين عملية لسلامة القلب', 'موسوعة الأخلاق والآداب'],
    highlightsEn: ['Step-by-step spiritual tracks', 'Practical heart exercises', 'Islamic manners & ethics'],
    route: { view: 'encyclopedia', slug: 'tazkiyah' },
    slugs: ['tazkiyah', 'ethics'],
  },
  {
    id: 'kids',
    emoji: '🎮',
    titleAr: '«يلا نلعب» للأطفال + فيديوهات قصص الأنبياء الكرتونية + شهادة البطل',
    titleEn: '“Let’s Play” Arcade + Prophet Story Cartoons + Kid Certificate',
    storyAr: 'عالم متكامل للأطفال: ٧ ألعاب متحركة ناطقة باسم الطفل + ٢٣ فيديو كرتوني لقصص الأنبياء مرتّبة بالأسماء + قصص مقروءة مصوّرة وشهادة تقدير قابلة للحفظ والمشاركة!',
    storyEn: 'A complete kids world: 7 voice-cheering games personalized by name + 23 chronological animated Prophet Story videos + illustrated stories & printable certificate!',
    highlightsAr: ['٧ ألعاب تفاعلية ناطقة باسم طفلك', 'فيديوهات قصص الأنبياء المرتّبة', 'شهادة تقدير قابلة للحفظ والمشاركة'],
    highlightsEn: ['7 voice-cheering kids games', 'Chronological Prophet cartoons', 'Printable Kids Certificate'],
    route: { view: 'encyclopedia', slug: 'buds' },
    slugs: ['buds'],
  },
  {
    id: 'family-community',
    emoji: '🏡',
    titleAr: 'شجرة العائلة التفاعلية، التواصل العائلي الخاص، والأسرة والمجتمع',
    titleEn: 'Interactive Family Tree, Private Family Chat & Community',
    storyAr: 'أنشئ شجرة عائلتك داخل حسابك، أرسل روابط دعوة ذكية حسب العمر، تواصل في مجموعة عائلتك الخاصة، وتابع نجوم أطفالك وحلقات الختمة العائلية ومجتمع الزاهد.',
    storyEn: 'Build your interactive Family Tree inside your profile, send age-smart invite links, chat privately with family, track your kids’ stars, and join Family Khatmah Circles.',
    highlightsAr: ['شجرة العائلة + دعوات ذكية بالعمر', 'التواصل العائلي الخاص', 'حِلَق الختمة العائلية والمجتمع'],
    highlightsEn: ['Family Tree & age-smart invites', 'Private family group chat', 'Family Khatmah & Community'],
    route: { view: 'encyclopedia', slug: 'community' },
    slugs: ['family', 'community', 'dawah', 'economics', 'science'],
  },
  {
    id: 'library-studio',
    emoji: '🎨',
    titleAr: 'العادات الخمس، حصاد الشهر، استوديو البطاقات، وحالات واتساب 9:16',
    titleEn: '5 Habits, Monthly Harvest, Card Studio & 9:16 WhatsApp Status',
    storyAr: 'تابع عاداتك الإيمانية الخمس لمدة ٣٠ يوماً، اكتب تأملاتك في دفتر التدبّر، اصنع بطاقات قرآنية وحديثية عالية الدقة، وشارك بطاقة حصاد شهرك بضغطة واحدة.',
    storyEn: 'Track 5 daily habits across 30 days, keep your Tadabbur journal, design HD Islamic cards & 9:16 WhatsApp statuses, and share your Monthly Harvest card.',
    highlightsAr: ['متتبع العادات الخمس + حصاد الشهر', 'استوديو البطاقات وحالات 9:16', 'نسخ احتياطي أوفلاين بملف واحد'],
    highlightsEn: ['5 Daily Habits + Monthly Harvest', 'HD Card & 9:16 Status Studio', '1-file Offline Backup & Restore'],
    route: { view: 'encyclopedia', slug: 'my-library' },
    slugs: ['my-library', 'studio'],
  },
  {
    id: 'rafiqi',
    emoji: '🧭',
    titleAr: 'رفيقك الذكي القابل للسحب لأي مكان + تنقّل سهل في كل الصفحات',
    titleEn: 'Draggable Smart Companion Rafiqi + Smooth Page Navigation',
    storyAr: 'اسحب أيقونة «رفيقي» بحرية لأي ركن في الشاشة عشان ما تغطيش على أي كلمة، واسأله حتى لو فيه أخطاء إملائية أو موقف إنساني — وبيرد عليك من داخل الموسوعات بالـ ٨ لغات مع شريط رجوع وللأمام في كل صفحة.',
    storyEn: 'Drag Rafiqi freely to any corner of the screen, ask even with typos or life feelings for instant verified answers in 8 languages, and move smoothly with Back/Forward/Home on every page.',
    highlightsAr: ['اسحب رفيقي بحرية في أي مكان', 'يفهم المشاعر والأخطاء الإملائية', 'أزرار رجوع وللأمام بكل صفحة'],
    highlightsEn: ['Freely draggable Rafiqi icon', 'Understands typos & life feelings', 'Back, Forward & Home everywhere'],
    openRafiqi: true,
    slugs: [],
  },
];

interface AlZahidInteractiveHeroProps {
  searchInput: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  searchPlaceholder: string;
  searchButtonLabel: string;
  livePrayer: {
    cityLabel: string;
    nextName: string;
    nextTime: string;
    countdown: string;
  };
  hijriFormatted: string;
  extraHeroButtons?: React.ReactNode;
}

export const AlZahidInteractiveHero: React.FC<AlZahidInteractiveHeroProps> = ({
  searchInput,
  onSearchChange,
  onSearchSubmit,
  searchPlaceholder,
  searchButtonLabel,
  livePrayer,
  hijriFormatted,
  extraHeroButtons,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = HERO_SHELL_COPY[locale] || HERO_SHELL_COPY.ar;

  const [focusedStationIdx, setFocusedStationIdx] = useState<number | null>(null);
  const station =
    focusedStationIdx !== null
      ? ALL_WORLD_STATIONS[focusedStationIdx] || ALL_WORLD_STATIONS[0]
      : null;

  const DirArrow = isAr ? ArrowLeft : ArrowRight;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  // Close station full-page sheet on Escape key
  useEffect(() => {
    if (focusedStationIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocusedStationIdx(null);
      else if (e.key === 'ArrowRight') {
        setFocusedStationIdx((i) =>
          i === null ? 0 : isAr ? (i - 1 + ALL_WORLD_STATIONS.length) % ALL_WORLD_STATIONS.length : (i + 1) % ALL_WORLD_STATIONS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setFocusedStationIdx((i) =>
          i === null ? 0 : isAr ? (i + 1) % ALL_WORLD_STATIONS.length : (i - 1 + ALL_WORLD_STATIONS.length) % ALL_WORLD_STATIONS.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focusedStationIdx, isAr]);

  const linkedEncyclopedias = useMemo(() => {
    if (!station || !station.slugs.length) return [];
    return station.slugs
      .map((s) => ENCYCLOPEDIAS.find((e) => e.id === s))
      .filter((e): e is NonNullable<typeof e> => Boolean(e));
  }, [station]);

  const getShortLabel = (id: string) =>
    STATION_SHORT_LOCALE[id]?.[locale] || STATION_SHORT_LOCALE[id]?.en || id;

  const getCtaLabel = (id: string) =>
    STATION_CTA_LOCALE[id]?.[locale] || STATION_CTA_LOCALE[id]?.en || copy.exploreAllBtn;

  const renderAnimatedStage = (stationId: string, st: TourStation) => {
    if (stationId === 'quran') {
      return (
        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isAr ? 'سورة الفاتحة · ٨ لغات' : 'Surah Al-Fatihah · 8 Languages'}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <Headphones className="w-3.5 h-3.5" />
              <span>270+</span>
            </span>
          </div>
          <p className="font-scripture text-xl sm:text-2xl text-center leading-loose py-1" dir="rtl">
            ﴿ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴾
          </p>
          <div className="flex items-center justify-center gap-1.5 pt-1">
            {[16, 26, 20, 30, 18, 28, 14, 24].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-full bg-[var(--zahed-gold)]/85"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'rare-audio') {
      return (
        <div className="rounded-2xl bg-gradient-to-br from-[#13353d] to-[#0a1f24] text-white p-4 sm:p-5 border border-[var(--zahed-gold)]/45 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <Music className="w-3.5 h-3.5" />
              <span>{getShortLabel('rare-audio')}</span>
            </span>
            <span>80+</span>
          </div>
          <div className="space-y-1.5 text-xs">
            {[
              isAr ? '🎙️ حفلات عبد الباسط ومصطفى إسماعيل ورفعت' : '🎙️ Abdul Basit, Mustafa Ismail & Rifaat Concerts',
              isAr ? '🌙 ٣٠ ابتهال وتوشيح رمضاني للنقشبندي وطوبار' : '🌙 30 Ramadan Ibtihalat (Naqshbandi & Toubar)',
              isAr ? '🚗 قائمتي المفضّلة + وضع الاستماع في السيارة' : '🚗 My Custom Playlist + Car Driving Mode',
            ].map((row, idx) => (
              <div key={idx} className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 font-semibold">
                {row}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'kids') {
      return (
        <div className="rounded-2xl bg-gradient-to-br from-[#0f4c45] via-[#135c52] to-[#1a6e60] text-white p-4 sm:p-5 border border-[var(--zahed-gold)]/50 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-amber-300">
            <span className="inline-flex items-center gap-1.5">
              <Gamepad2 className="w-4 h-4" />
              <span>{getShortLabel('kids')}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-300" />
              <span>7</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { emoji: '🕌', label: isAr ? 'يلا نصلي' : 'Let’s Pray' },
              { emoji: '🎬', label: isAr ? 'فيديو الأنبياء' : 'Videos' },
              { emoji: '🏆', label: isAr ? 'شهادة البطل' : 'Certificate' },
            ].map((card, i) => (
              <div key={i} className="rounded-xl bg-white/15 border border-white/20 p-2.5 space-y-1">
                <div className="text-2xl">{card.emoji}</div>
                <div className="text-[11px] font-bold">{card.label}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'fiqh') {
      return (
        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5" />
              <span>{getShortLabel('fiqh')}</span>
            </span>
            <span>12 {isAr ? 'كتاباً' : 'Books'}</span>
          </div>
          <div className="space-y-1.5 text-xs">
            {(isAr ? st.highlightsAr : st.highlightsEn).map((row, idx) => (
              <div key={idx} className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between gap-2">
                <span className="font-semibold">{row}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'library-studio') {
      return (
        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" />
              <span>{getShortLabel('library-studio')}</span>
            </span>
            <span>5/5 ✓</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {['🕌', '🌙', '📖', '📿', '❤️'].map((icon, i) => (
              <div key={i} className="h-11 rounded-xl bg-emerald-500/25 border border-emerald-400/50 flex items-center justify-center text-lg">
                {icon}
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (stationId === 'rafiqi') {
      return (
        <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{getShortLabel('rafiqi')}</span>
            </span>
            <MessageCircle className="w-3.5 h-3.5" />
          </div>
          <div className="space-y-2 text-xs">
            <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-start">
              {isAr ? '«حاسس بضيق وقلق ومحتاج آية ودعاء يطمّن قلبي...»' : '“I feel anxious and need a comforting verse and dua...”'}
            </div>
            <div className="rounded-xl bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/40 px-3 py-2 text-start text-[var(--zahed-ivory)]">
              {isAr
                ? 'رفيقي: «هوّن على قلبك 🤍 إليك آيات السكينة وأذكار الكرب من داخل الموسوعة...»'
                : 'Rafiqi: “Take heart 🤍 Here are verified verses of calm and calming Adhkar...”'}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-5 border border-[var(--zahed-gold)]/40 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--zahed-gold)]">
          <span className="inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5" />
            <span>{getShortLabel(stationId)}</span>
          </span>
          <span className="text-lg">{st.emoji}</span>
        </div>
        <div className="space-y-1.5 text-xs">
          {(isAr ? st.highlightsAr : st.highlightsEn).map((h, i) => (
            <div key={i} className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 flex items-center justify-between gap-2">
              <span className="font-semibold">{h}</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-5 sm:px-7 sm:py-7 space-y-6">
      {/* 1. Warm Story Welcome + Compact Delicate Founder's Letter Trigger */}
      <div className="space-y-2">
        <div className="flex flex-nowrap items-center justify-between gap-2">
          <h1 className="font-editorial text-[15px] sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-tight min-w-0 truncate">
            {copy.welcomeTitle}
          </h1>
          <button
            type="button"
            onClick={openFounderLetterModal}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/80 hover:border-[var(--zahed-gold)] text-[10.5px] sm:text-xs font-normal text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <MailOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[var(--zahed-gold)] shrink-0" />
            <span>{FOUNDER_LETTER_TRIGGER_LABELS[locale] || FOUNDER_LETTER_TRIGGER_LABELS.en}</span>
          </button>
        </div>
        <p className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
          {copy.welcomeSubline}
        </p>
        <p className="text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed pt-0.5">
          {copy.welcomeBody}
        </p>
      </div>

      {/* 2. Compact 2-Column Mobile Grid for All 12 Interactive Worlds (Tap opens Full-Page Station View!) */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-3.5 sm:p-5 space-y-3">
        <div className="space-y-1">
          <div className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
            <Compass className="w-4 h-4 shrink-0" />
            <span>{copy.tourHeading}</span>
          </div>
          <p className="text-[11px] sm:text-xs text-[var(--text-muted)]">
            {copy.tourHint}
          </p>
        </div>

        {/* 2 columns side-by-side on mobile, 3 on tablet, 4 on desktop — full complete labels, zero truncation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {ALL_WORLD_STATIONS.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setFocusedStationIdx(idx)}
              className="min-h-[44px] px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-bold border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] hover:bg-[var(--zahed-petrol)] hover:text-[var(--zahed-ivory)] dark:hover:bg-[var(--zahed-gold)] dark:hover:text-[var(--zahed-midnight)] transition-colors inline-flex items-center justify-start gap-1.5 text-start leading-snug cursor-pointer"
            >
              <span aria-hidden="true" className="text-sm sm:text-base shrink-0">
                {st.emoji}
              </span>
              <span className="min-w-0">{getShortLabel(st.id)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Global Instant Search Bar + Quick Links */}
      <div className="space-y-3">
        <form onSubmit={onSearchSubmit} className="max-w-3xl">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full min-h-[44px] ps-10 pe-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:bg-[var(--zahed-petrol-hover)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {searchButtonLabel}
            </button>
          </div>
        </form>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('encyclopedias-gateway')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
          >
            <span>{copy.exploreAllBtn}</span>
            <DirArrow className="w-3.5 h-3.5" />
          </button>
          <span aria-hidden="true" className="text-[var(--border-strong)]">
            |
          </span>
          <button
            type="button"
            onClick={() => navigate({ view: 'methodology', tab: 'layers' })}
            className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)]" />
            <span>{copy.methodologyBtn}</span>
          </button>
        </div>

        {extraHeroButtons}
      </div>

      {/* 4. Live Prayer Countdown & Hijri Date Strip (Guaranteed Single-Line Prayer Countdown on Mobile!) */}
      <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1.5 min-w-0 w-full sm:w-auto">
          <div className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-[11px] sm:text-sm tabular-nums whitespace-nowrap max-w-full overflow-x-auto no-scrollbar">
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>
              {copy.nextPrayerPrefix} {livePrayer.nextName} ({livePrayer.nextTime}) ·{' '}
              <span className="whitespace-nowrap">{livePrayer.countdown}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[var(--text-secondary)] tabular-nums">
            <Moon className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
            <span className="truncate">
              {hijriFormatted} · {livePrayer.cityLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' })}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)] whitespace-nowrap cursor-pointer"
          >
            {copy.prayerBtn}
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'fasting' })}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)] whitespace-nowrap cursor-pointer"
          >
            {copy.fastingBtn}
          </button>
        </div>
      </div>

      {/* FULL-PAGE FOCUSED STATION VIEW (Opens immediately on tap — Back / Home / Prev / Next!) */}
      {station && focusedStationIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={getShortLabel(station.id)}
          className="fixed inset-0 z-50 bg-[var(--bg-canvas)] overflow-y-auto flex flex-col"
        >
          {/* Sticky Focused Top Navigation Bar */}
          <div className="sticky top-0 z-10 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-4 py-3">
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFocusedStationIdx(null)}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
                >
                  <PrevIcon className="w-4 h-4 shrink-0" />
                  <span>{copy.backBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFocusedStationIdx(null)}
                  className="min-h-[40px] px-2.5 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer hover:text-[var(--text-primary)]"
                >
                  <Home className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{copy.homeBtn}</span>
                </button>
              </div>

              <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {focusedStationIdx + 1} / {ALL_WORLD_STATIONS.length}
              </div>

              <button
                type="button"
                onClick={() => setFocusedStationIdx(null)}
                aria-label={copy.backBtn}
                className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] inline-flex items-center justify-center text-[var(--text-primary)] cursor-pointer hover:border-[var(--zahed-gold)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Focused Full-Page Station Body */}
          <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--accent-secondary)]">
                <span className="text-xl" aria-hidden="true">
                  {station.emoji}
                </span>
                <span>{getShortLabel(station.id)}</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
                {isAr ? station.titleAr : station.titleEn}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {isAr ? station.storyAr : station.storyEn}
              </p>
            </div>

            {renderAnimatedStage(station.id, station)}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(isAr ? station.highlightsAr : station.highlightsEn).map((item, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] inline-flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {linkedEncyclopedias.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-[var(--text-muted)]">
                  {copy.includedLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {linkedEncyclopedias.map((enc) => (
                    <button
                      key={enc.id}
                      type="button"
                      onClick={() => {
                        setFocusedStationIdx(null);
                        navigate({ view: 'encyclopedia', slug: enc.id });
                      }}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[var(--zahed-gold)]/12 border border-[var(--zahed-gold)]/40 text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--zahed-gold)]/20 cursor-pointer"
                    >
                      {enc.title[lang]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary CTA + Prev / Next Station Bar */}
            <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const target = station;
                  setFocusedStationIdx(null);
                  if (target.openRafiqi) {
                    window.dispatchEvent(new CustomEvent('zahed:open-rafiqi'));
                  } else if (target.route) {
                    navigate(target.route);
                  }
                }}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer shadow-sm"
              >
                <span>{getCtaLabel(station.id)}</span>
                <DirArrow className="w-4 h-4 shrink-0" />
              </button>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFocusedStationIdx(
                      (focusedStationIdx - 1 + ALL_WORLD_STATIONS.length) % ALL_WORLD_STATIONS.length
                    )
                  }
                  className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
                >
                  <PrevIcon className="w-4 h-4 shrink-0" />
                  <span>{copy.prevBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFocusedStationIdx((focusedStationIdx + 1) % ALL_WORLD_STATIONS.length)
                  }
                  className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
                >
                  <span>{copy.nextBtn}</span>
                  <NextIcon className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
