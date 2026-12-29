import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Download,
  FileBadge2,
  FileText,
  Heart,
  Home,
  MapPin,
  Palette,
  Search,
  Shield,
  Sun,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  SEERAH_ERAS,
  SEERAH_MILESTONES,
  type SeerahEraId,
  type SeerahMilestone,
} from '../../data/seerahTimelineData';
import {
  PROPHETIC_GHAZAWAT,
  PROPHETIC_SHAMAIL,
  SEERAH_BIOGRAPHIES,
  getCompanionIdentityCard,
  type BiographyProfile,
  type GhazwahRecord,
  type ShamailChapter,
} from '../../data/seerahComprehensiveData';
import { QURANIC_PROPHETS } from '../../data/prophetsEncyclopediaData';
import { PROPHETS_DEEP_RECORDS } from '../../data/prophetsDeepNarrativesPart2';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { formatDigits } from '../../lib/arabicDigits';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { recordReadingProgress } from '../../lib/readingProgressService';
import {
  downloadProphetIdentityCardPng,
  getProphetIdentityRows,
  printProphetIdentityCard,
} from '../../lib/prophetsExportUtils';
import {
  downloadCompanionCardPng,
  downloadSeerahEditorialPng,
  getCompanionIdentityRows,
  printCompanionDossier,
  printGhazwahRecord,
  printSeerahChapter,
  printShamailChapter,
} from '../../lib/biographyExportUtils';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { ContinueReadingBanner } from '../common/ContinueReadingBanner';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';

interface SeerahTimelineWorkspaceProps {
  initialBranchId?: string;
}

type SeerahSectionId = 'prophet_life' | 'shamail' | 'sahabah' | 'khulafa' | 'mothers' | 'ghazawat';

type SeerahViewState =
  | { kind: 'hub' }
  | { kind: 'section_list'; section: SeerahSectionId }
  | { kind: 'seerah_reader'; chapter: SeerahMilestone }
  | { kind: 'shamail_reader'; chapter: ShamailChapter }
  | { kind: 'bio_reader'; profile: BiographyProfile; origin: 'sahabah' | 'khulafa' | 'mothers' }
  | { kind: 'ghazwah_reader'; record: GhazwahRecord };

interface SeerahUiCopy {
  hubTitle: string;
  hubSubtitle: string;
  backToHub: string;
  homeBtn: string;
  openSection: string;
  openReader: string;
  searchPlaceholder: string;
  noResults: string;
  copyBtn: string;
  copiedBtn: string;
  exportLabel: string;
  imageBtn: string;
  pdfBtn: string;
  studioBtn: string;
  audioHintQuran: string;
  audioHintNarration: string;
  prevBtn: string;
  nextBtn: string;
  sourceLabel: string;
  identityCardTitle: string;
  fullBioHeading: string;
  highlightsHeading: string;
  testimonyHeading: string;
  lessonsHeading: string;
  evidenceHeading: string;
  secProphetTitle: string;
  secProphetDesc: string;
  secShamailTitle: string;
  secShamailDesc: string;
  secSahabahTitle: string;
  secSahabahDesc: string;
  secKhulafaTitle: string;
  secKhulafaDesc: string;
  secMothersTitle: string;
  secMothersDesc: string;
  secGhazawatTitle: string;
  secGhazawatDesc: string;
}

const SEERAH_UI_9: Record<AppLocale, SeerahUiCopy> = {
  ar: {
    hubTitle: 'موسوعة السيرة النبوية والشمائل والصحابة الكرام',
    hubSubtitle:
      'تصفّح كتاب السيرة النبوية ٦٣ عاماً، وأبواب الشمائل المحمدية للترمذي، والسير الفردية الكاملة بالبطاقة التعريفية الرسمية للخلفاء الراشدين والصحابة وأمهات المؤمنين والصحابيات الجليلات والغزوات الكبرى.',
    backToHub: 'فهرس السيرة والصحابة',
    homeBtn: 'الرئيسية',
    openSection: 'افتح القسم',
    openReader: 'افتح السيرة والبطاقة التعريفية',
    searchPlaceholder: 'ابحث بالاسم أو اللقب أو الحدث...',
    noResults: 'لا توجد نتائج مطابقة للبحث.',
    copyBtn: 'نسخ',
    copiedBtn: 'تم النسخ',
    exportLabel: 'حفظ وتصدير:',
    imageBtn: 'كصورة',
    pdfBtn: 'PDF',
    studioBtn: 'الاستوديو',
    audioHintQuran: 'الاستماع يقرأ الشرح باللغة المختارة ويتلو الآيات القرآنية تلقائياً بصوت الشيخ محمد جبريل.',
    audioHintNarration: 'استمع للسيرة والبطاقة التعريفية كاملة باللغة المختارة حالياً.',
    prevBtn: 'السابق',
    nextBtn: 'التالي',
    sourceLabel: 'المصدر المعتمد',
    identityCardTitle: 'البطاقة التعريفية الرسمية الموثّقة',
    fullBioHeading: 'قصة الحياة والسيرة الموثّقة',
    highlightsHeading: 'أبرز المواقف والمآثر الخالدة',
    testimonyHeading: 'الشهادة النبوية والفضيلة الموثّقة',
    lessonsHeading: 'الوقائع والدروس القيادية والشرعية',
    evidenceHeading: 'الشاهد الموثّق من السنة والشمائل',
    secProphetTitle: '١. كتاب السيرة النبوية (٦٣ عاماً)',
    secProphetDesc: '٢٠ فصلاً زمنياً مرتباً من المولد الشريف إلى الرفيق الأعلى مع البطاقة التعريفية الشريفة للنبي ﷺ.',
    secShamailTitle: '٢. الشمائل المحمدية للإمام الترمذي',
    secShamailDesc: '١٢ باباً موثّقاً في خَلْق رسول الله ﷺ وعبادته وزهده وتواضعه ورحمته وعشرته ووصاياه.',
    secSahabahTitle: '٣. سير الصحابة الكرام بالبطاقة التعريفية',
    secSahabahDesc: '٢٤ سيرة فردية كاملة للعشرة المبشرين بالجنة وأبي ذر وبلال وخالد وسلمان وحمزة وجعفر وعلماء الصحابة.',
    secKhulafaTitle: '٤. الخلفاء الراشدون',
    secKhulafaDesc: '٥ سير كاملة بالبطاقة التعريفية الرسمية لأبي بكر وعمر وعثمان وعلي وعمر بن عبد العزيز رضي الله عنهم.',
    secMothersTitle: '٥. أمهات المؤمنين والصحابيات الجليلات',
    secMothersDesc: '١٥ سيرة كاملة بالبطاقة التعريفية الرسمية لأمهات المؤمنين الإحدى عشرة وفاطمة الزهراء وأسماء ونسيبة وأم سليم.',
    secGhazawatTitle: '٦. الغزوات والمشاهد النبوية الكبرى',
    secGhazawatDesc: '٧ مشاهد كبرى من بدر وأحد والخندق والحديبية وخيبر وفتح مكة وتبوك بالآيات والدروس القيادية.',
  },
  en: {
    hubTitle: 'Prophetic Seerah, Al-Shama’il & Noble Companions',
    hubSubtitle:
      'Explore the 63-year Prophetic Seerah, Imam al-Tirmidhi’s Al-Shama’il al-Muhammadiyyah, individual biographies with official identity dossiers for Caliphs, Companions, Mothers of the Believers, Noble Sahabiyyat, and major expeditions.',
    backToHub: 'Seerah Hub',
    homeBtn: 'Home',
    openSection: 'Open Section',
    openReader: 'Open Dossier & Biography',
    searchPlaceholder: 'Search by name, title, or event...',
    noResults: 'No matching entries found.',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    exportLabel: 'Save & Export:',
    imageBtn: 'Image',
    pdfBtn: 'PDF',
    studioBtn: 'Studio',
    audioHintQuran: 'Audio narrates in your active language and automatically recites Quranic verses by Sheikh Muhammad Jibril.',
    audioHintNarration: 'Listen to the full verified biography and identity dossier in your active language.',
    prevBtn: 'Previous',
    nextBtn: 'Next',
    sourceLabel: 'Authenticated Source',
    identityCardTitle: 'Authenticated Official Identity Card',
    fullBioHeading: 'Verified Life & Biography',
    highlightsHeading: 'Enduring Highlights & Milestones',
    testimonyHeading: 'Prophetic Testimony & Recorded Virtue',
    lessonsHeading: 'Historical & Leadership Lessons',
    evidenceHeading: 'Authenticated Evidence',
    secProphetTitle: '1. Book of Prophetic Seerah (63 Years)',
    secProphetDesc: '20 chronological chapters from blessed birth to final counsels with the Prophet’s ﷺ Official Dossier.',
    secShamailTitle: '2. Al-Shama’il al-Muhammadiyyah',
    secShamailDesc: '12 authenticated chapters from Imam al-Tirmidhi on the Prophet’s ﷺ character, worship, humility, and mercy.',
    secSahabahTitle: '3. Noble Companions & Identity Cards',
    secSahabahDesc: '24 individual biographies with official dossiers: the Ten Promised Paradise, Abu Dharr, Bilal, Khalid, Salman, Hamzah & more.',
    secKhulafaTitle: '4. The Rightly-Guided Caliphs',
    secKhulafaDesc: '5 complete dossiers for Abu Bakr, Umar, Uthman, Ali, and Umar ibn Abd al-Aziz.',
    secMothersTitle: '5. Mothers of Believers & Sahabiyyat',
    secMothersDesc: '15 complete dossiers: all 11 Mothers of the Believers plus Fatimah al-Zahra, Asma, Nusaybah & Umm Sulaym.',
    secGhazawatTitle: '6. Major Expeditions & Treaties',
    secGhazawatDesc: '7 decisive historic milestones from Badr, Uhud, Trench & Hudaybiyah to Makkah & Tabuk with Quranic verses.',
  },
  fr: {
    hubTitle: 'Sîrah Prophétique, Shamâ’il & Nobles Compagnons',
    hubSubtitle:
      'Découvrez les 63 ans de la Sîrah, les Shamâ’il d’at-Tirmidhî et les biographies individuelles avec fiches d’identité officielles des Califes, Compagnons et Mères des Croyants.',
    backToHub: 'Index Sîrah',
    homeBtn: 'Accueil',
    openSection: 'Ouvrir',
    openReader: 'Ouvrir la fiche & biographie',
    searchPlaceholder: 'Rechercher par nom ou titre...',
    noResults: 'Aucun résultat trouvé.',
    copyBtn: 'Copier',
    copiedBtn: 'Copié',
    exportLabel: 'Exporter :',
    imageBtn: 'Image',
    pdfBtn: 'PDF',
    studioBtn: 'Studio',
    audioHintQuran: 'Lecture dans votre langue active avec récitation coranique par Cheikh Muhammad Jibril.',
    audioHintNarration: 'Écoutez la biographie complète dans votre langue active.',
    prevBtn: 'Précédent',
    nextBtn: 'Suivant',
    sourceLabel: 'Source authentifiée',
    identityCardTitle: 'Fiche d’identité officielle authentifiée',
    fullBioHeading: 'Biographie vérifiée',
    highlightsHeading: 'Hauts faits et leçons',
    testimonyHeading: 'Témoignage prophétique',
    lessonsHeading: 'Enseignements historiques',
    evidenceHeading: 'Preuve authentifiée',
    secProphetTitle: '1. Livre de la Sîrah (63 ans)',
    secProphetDesc: '20 chapitres chronologiques et la fiche officielle du Prophète ﷺ.',
    secShamailTitle: '2. Ash-Shamâ’il al-Muhammadiyyah',
    secShamailDesc: '12 chapitres authentifiés d’at-Tirmidhî sur les nobles qualités du Prophète ﷺ.',
    secSahabahTitle: '3. Les Nobles Compagnons',
    secSahabahDesc: '24 biographies individuelles avec fiches officielles : Dix promis au Paradis, Abû Dharr, Bilâl, Khâlid et plus.',
    secKhulafaTitle: '4. Les Califes Bien-Guidés',
    secKhulafaDesc: '5 fiches complètes : Abû Bakr, Umar, Uthmân, Alî et Umar ibn Abd al-Azîz.',
    secMothersTitle: '5. Mères des Croyants & Sahabiyyat',
    secMothersDesc: '15 fiches complètes : les 11 Mères des Croyants ainsi que Fâtimah, Asmâ, Nusaybah et Umm Sulaym.',
    secGhazawatTitle: '6. Grandes Expéditions & Traités',
    secGhazawatDesc: '7 jalons majeurs de Badr et Uhud jusqu’à la conquête de La Mecque et Tabûk.',
  },
  es: {
    hubTitle: 'Sirah Profética, Shama’il y Nobles Compañeros',
    hubSubtitle:
      'Explora los 63 años de la Sirah, Al-Shama’il de at-Tirmidhi y biografías individuales con ficha oficial de Califas, Compañeros y Madres de los Creyentes.',
    backToHub: 'Índice Sirah',
    homeBtn: 'Inicio',
    openSection: 'Abrir',
    openReader: 'Abrir ficha y biografía',
    searchPlaceholder: 'Buscar por nombre o título...',
    noResults: 'No se encontraron resultados.',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado',
    exportLabel: 'Exportar:',
    imageBtn: 'Imagen',
    pdfBtn: 'PDF',
    studioBtn: 'Estudio',
    audioHintQuran: 'Audio en tu idioma activo con recitación coránica del Sheij Muhammad Jibril.',
    audioHintNarration: 'Escucha la biografía completa en tu idioma activo.',
    prevBtn: 'Anterior',
    nextBtn: 'Siguiente',
    sourceLabel: 'Fuente verificada',
    identityCardTitle: 'Ficha Oficial de Identidad',
    fullBioHeading: 'Biografía Verificada',
    highlightsHeading: 'Hitos y Legado',
    testimonyHeading: 'Testimonio Profético',
    lessonsHeading: 'Lecciones Históricas',
    evidenceHeading: 'Evidencia Verificada',
    secProphetTitle: '1. Libro de la Sirah (63 años)',
    secProphetDesc: '20 capítulos cronológicos con la ficha oficial del Profeta ﷺ.',
    secShamailTitle: '2. Al-Shama’il al-Muhammadiyyah',
    secShamailDesc: '12 capítulos verificados sobre el carácter, adoración y misericordia del Profeta ﷺ.',
    secSahabahTitle: '3. Los Nobles Compañeros',
    secSahabahDesc: '24 biografías individuales con ficha oficial: los Diez del Paraíso, Abu Dharr, Bilal, Jalid y más.',
    secKhulafaTitle: '4. Califas Bien Guiados',
    secKhulafaDesc: '5 fichas completas: Abu Bakr, Umar, Uzman, Ali y Umar ibn Abd al-Aziz.',
    secMothersTitle: '5. Madres de los Creyentes y Sahabiyyat',
    secMothersDesc: '15 fichas completas: las 11 Madres de los Creyentes más Fátima, Asma, Nusaybah y Umm Sulaym.',
    secGhazawatTitle: '6. Grandes Expediciones y Tratados',
    secGhazawatDesc: '7 hitos históricos desde Badr y Uhud hasta la apertura de La Meca y Tabuk.',
  },
  de: {
    hubTitle: 'Prophetische Sirah, Schamâ’il & Gefährten',
    hubSubtitle:
      'Entdecke 63 Jahre Sirah, at-Tirmidhis Schamâ’il sowie Einzelbiografien mit offiziellen Steckbriefen der Kalifen, Gefährten und Mütter der Gläubigen.',
    backToHub: 'Sirah-Übersicht',
    homeBtn: 'Startseite',
    openSection: 'Öffnen',
    openReader: 'Steckbrief & Biografie öffnen',
    searchPlaceholder: 'Nach Name oder Titel suchen...',
    noResults: 'Keine Treffer gefunden.',
    copyBtn: 'Kopieren',
    copiedBtn: 'Kopiert',
    exportLabel: 'Exportieren:',
    imageBtn: 'Bild',
    pdfBtn: 'PDF',
    studioBtn: 'Studio',
    audioHintQuran: 'Audio in deiner Sprache mit Koranrezitation von Scheich Muhammad Jibril.',
    audioHintNarration: 'Höre die vollständige Biografie in deiner Sprache.',
    prevBtn: 'Zurück',
    nextBtn: 'Weiter',
    sourceLabel: 'Geprüfte Quelle',
    identityCardTitle: 'Offizieller Steckbrief',
    fullBioHeading: 'Vollständige Biografie',
    highlightsHeading: 'Besondere Verdienste',
    testimonyHeading: 'Prophetisches Zeugnis',
    lessonsHeading: 'Historische Lehren',
    evidenceHeading: 'Überlieferter Beleg',
    secProphetTitle: '1. Buch der Sirah (63 Jahre)',
    secProphetDesc: '20 chronologische Kapitel mit dem offiziellen Steckbrief des Propheten ﷺ.',
    secShamailTitle: '2. Asch-Schamâ’il al-Muhammadiyyah',
    secShamailDesc: '12 Kapitel von Imam at-Tirmidhi über Charakter, Demut und Barmherzigkeit ﷺ.',
    secSahabahTitle: '3. Die Edlen Gefährten',
    secSahabahDesc: '24 Einzelbiografien mit Steckbrief: die Zehn des Paradieses, Abu Dharr, Bilal, Chalid u.v.m.',
    secKhulafaTitle: '4. Rechtgeleitete Kalifen',
    secKhulafaDesc: '5 vollständige Steckbriefe: Abu Bakr, Umar, Uthman, Ali und Umar ibn Abd al-Aziz.',
    secMothersTitle: '5. Mütter der Gläubigen & Gefährtinnen',
    secMothersDesc: '15 Steckbriefe: alle 11 Mütter der Gläubigen sowie Fatima, Asma, Nusaybah & Umm Sulaym.',
    secGhazawatTitle: '6. Bedeutende Ereignisse & Verträge',
    secGhazawatDesc: '7 historische Meilensteine von Badr und Hudaybiyyah bis Mekka und Tabuk.',
  },
  tr: {
    hubTitle: 'Siyer-i Nebî, Şemâil ve Sahabe-i Kirâm',
    hubSubtitle:
      '63 yıllık Siyer-i Nebî, İmam Tirmizî’nin Şemâil-i Şerîfe’si, Hulefâ-yi Râşidîn, Sahabe, Müminlerin Anneleri ve hanım sahabilerin resmî kimlik kartlı biyografileri.',
    backToHub: 'Siyer Dizini',
    homeBtn: 'Ana Sayfa',
    openSection: 'Bölümü Aç',
    openReader: 'Kimlik Kartı & Biyografiyi Aç',
    searchPlaceholder: 'İsim veya unvan ara...',
    noResults: 'Eşleşen sonuç bulunamadı.',
    copyBtn: 'Kopyala',
    copiedBtn: 'Kopyalandı',
    exportLabel: 'Kaydet ve Dışa Aktar:',
    imageBtn: 'Görsel',
    pdfBtn: 'PDF',
    studioBtn: 'Stüdyo',
    audioHintQuran: 'Sesli anlatım seçili dilde okunur, Kur’an ayetleri Şeyh Muhammed Cibril tilavetiyle çalar.',
    audioHintNarration: 'Tam biyografiyi seçili dilde dinleyin.',
    prevBtn: 'Önceki',
    nextBtn: 'Sonraki',
    sourceLabel: 'Güvenilir Kaynak',
    identityCardTitle: 'Resmî Tanıtım ve Kimlik Kartı',
    fullBioHeading: 'Hayatı ve Biyografisi',
    highlightsHeading: 'Öne Çıkan Faziletleri',
    testimonyHeading: 'Nebevî Şehadet ve Övgü',
    lessonsHeading: 'Tarihî ve Liderlik Dersleri',
    evidenceHeading: 'Güvenilir Delil',
    secProphetTitle: '1. Siyer-i Nebî Kitabı (63 Yıl)',
    secProphetDesc: '20 kronolojik bölüm ve Peygamber Efendimizin ﷺ resmî tanıtım kartı.',
    secShamailTitle: '2. Şemâil-i Şerîfe (Tirmizî)',
    secShamailDesc: 'Peygamberimizin ﷺ ahlakı, ibadeti, tevazuu ve merhametini anlatan 12 bölüm.',
    secSahabahTitle: '3. Sahabe-i Kirâm Biyografileri',
    secSahabahDesc: 'Aşere-i Mübeşşere, Ebû Zer, Bilâl, Hâlid, Selmân ve diğer 24 sahabinin kimlik kartlı hayatı.',
    secKhulafaTitle: '4. Hulefâ-yi Râşidîn',
    secKhulafaDesc: 'Ebû Bekir, Ömer, Osman, Ali ve Ömer b. Abdülaziz’in 5 eksiksiz kimlik dosyası.',
    secMothersTitle: '5. Müminlerin Anneleri ve Hanım Sahabiler',
    secMothersDesc: '11 Müminlerin Annesi ile Hz. Fâtıma, Esma, Nesibe ve Ümmü Süleym’in 15 tam biyografisi.',
    secGhazawatTitle: '6. Büyük Gazveler ve Antlaşmalar',
    secGhazawatDesc: 'Bedir, Uhud, Hendek, Hudeybiye, Hayber, Mekke’nin Fethi ve Tebük (7 büyük olay).',
  },
  id: {
    hubTitle: 'Sirah Nabawiyah, Syamail & Para Sahabat',
    hubSubtitle:
      'Jelajahi 63 tahun Sirah Nabawiyah, Syamail Muhammadiyah Imam at-Tirmidzi, serta biografi individu lengkap dengan kartu identitas resmi Khulafaur Rasyidin, Sahabat, dan Ummahatul Mukminin.',
    backToHub: 'Beranda Sirah',
    homeBtn: 'Beranda',
    openSection: 'Buka Bagian',
    openReader: 'Buka Kartu & Biografi',
    searchPlaceholder: 'Cari nama atau gelar...',
    noResults: 'Tidak ada hasil yang cocok.',
    copyBtn: 'Salin',
    copiedBtn: 'Tersalin',
    exportLabel: 'Simpan & Ekspor:',
    imageBtn: 'Gambar',
    pdfBtn: 'PDF',
    studioBtn: 'Studio',
    audioHintQuran: 'Audio dibacakan dalam bahasa aktif dengan tilawah Al-Quran oleh Syaikh Muhammad Jibril.',
    audioHintNarration: 'Dengarkan biografi lengkap dalam bahasa aktif Anda.',
    prevBtn: 'Sebelumnya',
    nextBtn: 'Berikutnya',
    sourceLabel: 'Sumber Terverifikasi',
    identityCardTitle: 'Kartu Identitas Resmi Terverifikasi',
    fullBioHeading: 'Riwayat Hidup & Biografi',
    highlightsHeading: 'Keteladanan & Jasa Utama',
    testimonyHeading: 'Kesaksian Nabi ﷺ',
    lessonsHeading: 'Pelajaran Sejarah & Kepemimpinan',
    evidenceHeading: 'Dalil Terverifikasi',
    secProphetTitle: '1. Kitab Sirah Nabawiyah (63 Tahun)',
    secProphetDesc: '20 bab kronologis lengkap dengan Kartu Identitas Resmi Rasulullah ﷺ.',
    secShamailTitle: '2. Syamail Muhammadiyah (At-Tirmidzi)',
    secShamailDesc: '12 bab terverifikasi tentang akhlak, ibadah, tawadhu, dan kasih sayang Nabi ﷺ.',
    secSahabahTitle: '3. Biografi Para Sahabat Mulia',
    secSahabahDesc: '24 biografi lengkap dengan kartu identitas resmi: 10 Sahabat dijamin Surga, Abu Dzar, Bilal, Khalid & lainnya.',
    secKhulafaTitle: '4. Khulafaur Rasyidin',
    secKhulafaDesc: '5 berkas lengkap: Abu Bakar, Umar, Utsman, Ali, dan Umar bin Abdul Aziz.',
    secMothersTitle: '5. Ummahatul Mukminin & Sahabiyah',
    secMothersDesc: '15 biografi lengkap: 11 Ummahatul Mukminin ditambah Fatimah, Asma, Nusaibah & Ummu Sulaim.',
    secGhazawatTitle: '6. Ghazawat & Peristiwa Besar',
    secGhazawatDesc: '7 peristiwa besar dari Badar, Uhud, Khandaq & Hudaibiyah hingga Fathu Makkah & Tabuk.',
  },
  it: {
    hubTitle: 'Sirah Profetica, Shama’il & Nobili Compagni',
    hubSubtitle:
      'Esplora i 63 anni della Sirah, Al-Shama’il di at-Tirmidhi e le biografie individuali con schede ufficiali di Califfi, Compagni e Madri dei Credenti.',
    backToHub: 'Indice Sirah',
    homeBtn: 'Home',
    openSection: 'Apri',
    openReader: 'Apri scheda e biografia',
    searchPlaceholder: 'Cerca per nome o titolo...',
    noResults: 'Nessun risultato trovato.',
    copyBtn: 'Copia',
    copiedBtn: 'Copiato',
    exportLabel: 'Esporta:',
    imageBtn: 'Immagine',
    pdfBtn: 'PDF',
    studioBtn: 'Studio',
    audioHintQuran: 'Audio nella tua lingua con recitazione coranica dello Sceicco Muhammad Jibril.',
    audioHintNarration: 'Ascolta la biografia completa nella tua lingua.',
    prevBtn: 'Precedente',
    nextBtn: 'Successivo',
    sourceLabel: 'Fonte verificata',
    identityCardTitle: 'Scheda Ufficiale di Identità',
    fullBioHeading: 'Biografia Verificata',
    highlightsHeading: 'Meriti e Insegnamenti',
    testimonyHeading: 'Testimonianza Profetica',
    lessonsHeading: 'Lezioni Storiche',
    evidenceHeading: 'Testimonianza Autentica',
    secProphetTitle: '1. Libro della Sirah (63 anni)',
    secProphetDesc: '20 capitoli cronologici con la scheda ufficiale del Profeta ﷺ.',
    secShamailTitle: '2. Al-Shama’il al-Muhammadiyyah',
    secShamailDesc: '12 capitoli autentici di at-Tirmidhi sul carattere, umiltà e misericordia ﷺ.',
    secSahabahTitle: '3. I Nobili Compagni',
    secSahabahDesc: '24 biografie individuali con scheda ufficiale: i Dieci del Paradiso, Abu Dharr, Bilal, Khalid e altri.',
    secKhulafaTitle: '4. Califfi Ben Guidati',
    secKhulafaDesc: '5 schede complete: Abu Bakr, Umar, Uthman, Ali e Umar ibn Abd al-Aziz.',
    secMothersTitle: '5. Madri dei Credenti & Compagne',
    secMothersDesc: '15 schede complete: le 11 Madri dei Credenti più Fatima, Asma, Nusaybah e Umm Sulaym.',
    secGhazawatTitle: '6. Grandi Spedizioni e Trattati',
    secGhazawatDesc: '7 tappe storiche da Badr, Uhud e Hudaybiyah fino alla Mecca e Tabuk.',
  },
  nl: {
    hubTitle: 'Profetische Sirah, Shama’il & Metgezellen',
    hubSubtitle:
      'Verken de 63-jarige Sirah, Imam at-Tirmidhi’s Shama’il en individuele biografieën met officiële identiteitskaarten van Kaliefen, Metgezellen en Moeders der Gelovigen.',
    backToHub: 'Sirah Overzicht',
    homeBtn: 'Start',
    openSection: 'Openen',
    openReader: 'Open kaart & biografie',
    searchPlaceholder: 'Zoek op naam of titel...',
    noResults: 'Geen resultaten gevonden.',
    copyBtn: 'Kopiëren',
    copiedBtn: 'Gekopieerd',
    exportLabel: 'Exporteren:',
    imageBtn: 'Afbeelding',
    pdfBtn: 'PDF',
    studioBtn: 'Studio',
    audioHintQuran: 'Audio in jouw gekozen taal met Koranrecitatie door Sjeik Muhammad Jibril.',
    audioHintNarration: 'Luister naar de volledige biografie in jouw taal.',
    prevBtn: 'Vorige',
    nextBtn: 'Volgende',
    sourceLabel: 'Geverifieerde bron',
    identityCardTitle: 'Officiële Identiteitskaart',
    fullBioHeading: 'Geverifieerde Biografie',
    highlightsHeading: 'Belangrijkste Verdiensten',
    testimonyHeading: 'Profetisch Getuigenis',
    lessonsHeading: 'Historische Lessen',
    evidenceHeading: 'Authentiek Bewijs',
    secProphetTitle: '1. Boek van de Sirah (63 Jaar)',
    secProphetDesc: '20 chronologische hoofdstukken inclusief het officiële dossier van de Profeet ﷺ.',
    secShamailTitle: '2. Ash-Shama’il al-Muhammadiyyah',
    secShamailDesc: '12 authentieke hoofdstukken over het karakter, nederigheid en barmhartigheid ﷺ.',
    secSahabahTitle: '3. De Edele Metgezellen',
    secSahabahDesc: '24 individuele biografieën met identiteitskaart: de Tien van het Paradijs, Abu Dharr, Bilal, Khalid en meer.',
    secKhulafaTitle: '4. Rechtgeleide Kaliefen',
    secKhulafaDesc: '5 volledige dossiers: Abu Bakr, Umar, Uthman, Ali en Umar ibn Abd al-Aziz.',
    secMothersTitle: '5. Moeders der Gelovigen & Metgezellinnen',
    secMothersDesc: '15 volledige dossiers: alle 11 Moeders der Gelovigen plus Fatima, Asma, Nusaybah & Umm Sulaym.',
    secGhazawatTitle: '6. Grote Gebeurtenissen & Verdragen',
    secGhazawatDesc: '7 historische mijlpalen van Badr, Uhud en Hoedaybiyah tot Mekka en Taboek.',
  },
};

function resolveSeerahView(branchId?: string): SeerahViewState {
  if (!branchId || branchId === 'all' || branchId === 'hub') return { kind: 'hub' };

  if (
    branchId === 'prophet_life' ||
    branchId === 'makkah' ||
    branchId === 'madinah' ||
    branchId === 'seerah-book'
  ) {
    return { kind: 'section_list', section: 'prophet_life' };
  }
  if (branchId === 'shamail') return { kind: 'section_list', section: 'shamail' };
  if (branchId === 'sahabah') return { kind: 'section_list', section: 'sahabah' };
  if (branchId === 'khulafa') return { kind: 'section_list', section: 'khulafa' };
  if (branchId === 'mothers') return { kind: 'section_list', section: 'mothers' };
  if (branchId === 'ghazawat') return { kind: 'section_list', section: 'ghazawat' };

  const exactChapter = SEERAH_MILESTONES.find((m) => m.id === branchId);
  if (exactChapter) return { kind: 'seerah_reader', chapter: exactChapter };

  const exactShamail = PROPHETIC_SHAMAIL.find((s) => s.id === branchId);
  if (exactShamail) return { kind: 'shamail_reader', chapter: exactShamail };

  const exactGhazwah = PROPHETIC_GHAZAWAT.find((g) => g.id === branchId);
  if (exactGhazwah) return { kind: 'ghazwah_reader', record: exactGhazwah };

  const exactBio = SEERAH_BIOGRAPHIES.find((b) => b.id === branchId);
  if (exactBio) {
    return {
      kind: 'bio_reader',
      profile: exactBio,
      origin: exactBio.group,
    };
  }

  return { kind: 'hub' };
}

export const SeerahTimelineWorkspace: React.FC<SeerahTimelineWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = SEERAH_UI_9[locale] || SEERAH_UI_9.en;

  const [view, setView] = useState<SeerahViewState>(() => resolveSeerahView(initialBranchId));
  const [selectedEra, setSelectedEra] = useState<SeerahEraId>('all');
  const [shamailFilter, setShamailFilter] = useState<'all' | 'physical' | 'character' | 'interactions'>('all');
  const [bioSearch, setBioSearch] = useState('');
  const [bioSubFilter, setBioSubFilter] = useState<'all' | 'ten' | 'mothers_only' | 'sahabiyyat'>('all');
  const [showProphetIdentityCard, setShowProphetIdentityCard] = useState(false);
  const [exportingProphetPng, setExportingProphetPng] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setView(resolveSeerahView(initialBranchId));
    setBioSearch('');
    setBioSubFilter('all');
  }, [initialBranchId]);

  const scrollTopClean = () => {
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  // Automatic reading progress tracking across all 3 levels
  useEffect(() => {
    if (view.kind === 'seerah_reader') {
      recordReadingProgress({
        sectionId: 'seerah',
        titleAr: view.chapter.titleAr,
        titleEn: view.chapter.titleEn,
        subtitleAr: `كتاب السيرة النبوية · ${view.chapter.yearLabelAr}`,
        subtitleEn: `Prophetic Seerah · ${view.chapter.yearLabelEn}`,
        routePath: `/seerah?branch=${view.chapter.id}`,
        itemId: view.chapter.id,
      });
    } else if (view.kind === 'shamail_reader') {
      recordReadingProgress({
        sectionId: 'seerah',
        titleAr: view.chapter.titleAr,
        titleEn: view.chapter.titleEn,
        subtitleAr: 'كتاب الشمائل المحمدية للترمذي',
        subtitleEn: 'Al-Shama’il al-Muhammadiyyah',
        routePath: `/seerah?branch=${view.chapter.id}`,
        itemId: view.chapter.id,
      });
    } else if (view.kind === 'bio_reader') {
      recordReadingProgress({
        sectionId: 'seerah',
        titleAr: view.profile.nameAr,
        titleEn: view.profile.nameEn,
        subtitleAr: view.profile.epithetAr,
        subtitleEn: view.profile.epithetEn,
        routePath: `/seerah?branch=${view.profile.id}`,
        itemId: view.profile.id,
      });
    } else if (view.kind === 'ghazwah_reader') {
      recordReadingProgress({
        sectionId: 'seerah',
        titleAr: view.record.nameAr,
        titleEn: view.record.nameEn,
        subtitleAr: `الغزوات والمشاهد الكبرى · ${view.record.yearAr}`,
        subtitleEn: `Major Expeditions · ${view.record.yearEn}`,
        routePath: `/seerah?branch=${view.record.id}`,
        itemId: view.record.id,
      });
    }
  }, [view]);

  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;
  const PrevChev = isAr ? ChevronRight : ChevronLeft;
  const NextChev = isAr ? ChevronLeft : ChevronRight;

  const goToHub = () => {
    setView({ kind: 'hub' });
    navigate({ view: 'encyclopedia', slug: 'seerah' });
    scrollTopClean();
  };

  const goToSection = (section: SeerahSectionId) => {
    setBioSearch('');
    setBioSubFilter('all');
    setView({ kind: 'section_list', section });
    navigate({ view: 'encyclopedia', slug: 'seerah', branchId: section });
    scrollTopClean();
  };

  const openSeerahChapter = (chapter: SeerahMilestone) => {
    setView({ kind: 'seerah_reader', chapter });
    navigate({ view: 'encyclopedia', slug: 'seerah', branchId: chapter.id });
    scrollTopClean();
  };

  const openShamailChapter = (chapter: ShamailChapter) => {
    setView({ kind: 'shamail_reader', chapter });
    navigate({ view: 'encyclopedia', slug: 'seerah', branchId: chapter.id });
    scrollTopClean();
  };

  const openBiography = (profile: BiographyProfile, origin: 'sahabah' | 'khulafa' | 'mothers') => {
    setView({ kind: 'bio_reader', profile, origin });
    navigate({ view: 'encyclopedia', slug: 'seerah', branchId: profile.id });
    scrollTopClean();
  };

  const openGhazwah = (record: GhazwahRecord) => {
    setView({ kind: 'ghazwah_reader', record });
    navigate({ view: 'encyclopedia', slug: 'seerah', branchId: record.id });
    scrollTopClean();
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const muhammadEntry = useMemo(
    () => QURANIC_PROPHETS.find((p) => p.id === 'muhammad') || QURANIC_PROPHETS[QURANIC_PROPHETS.length - 1],
    []
  );
  const muhammadIdentity = PROPHETS_DEEP_RECORDS.muhammad?.identity;
  const muhammadIdentityRows = useMemo(
    () => (muhammadIdentity ? getProphetIdentityRows(muhammadEntry, muhammadIdentity, isAr) : []),
    [muhammadEntry, muhammadIdentity, isAr]
  );

  // Counts for Hub cards (always dynamic from live data!)
  const counts = useMemo(() => {
    const sahabahList = SEERAH_BIOGRAPHIES.filter(
      (b) => b.group === 'sahabah' || (b.group === 'khulafa' && b.id !== 'umar-ibn-abdul-aziz')
    );
    const khulafaList = SEERAH_BIOGRAPHIES.filter((b) => b.group === 'khulafa');
    const mothersList = SEERAH_BIOGRAPHIES.filter((b) => b.group === 'mothers');
    return {
      chapters: SEERAH_MILESTONES.length,
      shamail: PROPHETIC_SHAMAIL.length,
      sahabah: sahabahList.length,
      khulafa: khulafaList.length,
      mothers: mothersList.length,
      ghazawat: PROPHETIC_GHAZAWAT.length,
    };
  }, []);

  const TEN_PROMISED_IDS = useMemo(
    () =>
      new Set([
        'abu-bakr',
        'umar-ibn-khattab',
        'uthman-ibn-affan',
        'ali-ibn-abi-talib',
        'abu-ubaydah',
        'talhah-ibn-ubaydullah',
        'zubayr-ibn-awwam',
        'abdurrahman-ibn-awf',
        'saad-ibn-abi-waqqas',
        'said-ibn-zayd',
      ]),
    []
  );

  const getSectionLabel = (section: SeerahSectionId): string => {
    switch (section) {
      case 'prophet_life':
        return ui.secProphetTitle;
      case 'shamail':
        return ui.secShamailTitle;
      case 'sahabah':
        return ui.secSahabahTitle;
      case 'khulafa':
        return ui.secKhulafaTitle;
      case 'mothers':
        return ui.secMothersTitle;
      case 'ghazawat':
        return ui.secGhazawatTitle;
    }
  };

  /** Secondary Emerald Sub-Section Indicator Bar directly beneath the main Encyclopedia header */
  const renderEmeraldSubBar = (
    currentLabel: string,
    parentBack?: { label: string; onClick: () => void }
  ) => (
    <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
        <span className="text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-emerald-200 break-words leading-snug">
          {currentLabel}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
        {parentBack && (
          <button
            type="button"
            onClick={parentBack.onClick}
            className="min-h-[34px] px-3 py-1 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{parentBack.label}</span>
          </button>
        )}
        <button
          type="button"
          onClick={goToHub}
          className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
            parentBack
              ? 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
              : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
          }`}
        >
          {!parentBack && <BackIcon className="w-3.5 h-3.5 shrink-0" />}
          <span>{ui.backToHub}</span>
        </button>
        <button
          type="button"
          onClick={() => navigate({ view: 'home' })}
          className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer hover:border-[var(--zahed-gold)]"
        >
          <Home className="w-3.5 h-3.5 shrink-0" />
          <span>{ui.homeBtn}</span>
        </button>
      </div>
    </div>
  );

  // =========================================================================
  // LEVEL 1: CLEAN SEERAH, SHAMA'IL & COMPANIONS HUB (6 FOCUSED CARDS)
  // =========================================================================
  if (view.kind === 'hub') {
    const hubCards = [
      {
        id: 'prophet_life' as const,
        title: ui.secProphetTitle,
        desc: ui.secProphetDesc,
        meta: isAr
          ? `${formatDigits(counts.chapters, true)} فصلاً · ٦٣ عاماً`
          : `${counts.chapters} Chapters · 63 Years`,
        icon: BookOpen,
      },
      {
        id: 'shamail' as const,
        title: ui.secShamailTitle,
        desc: ui.secShamailDesc,
        meta: isAr
          ? `${formatDigits(counts.shamail, true)} باباً للترمذي`
          : `${counts.shamail} Chapters`,
        icon: Sun,
      },
      {
        id: 'sahabah' as const,
        title: ui.secSahabahTitle,
        desc: ui.secSahabahDesc,
        meta: isAr
          ? `${formatDigits(counts.sahabah, true)} سيرة بالبطاقة`
          : `${counts.sahabah} Profiles + Cards`,
        icon: Users,
      },
      {
        id: 'khulafa' as const,
        title: ui.secKhulafaTitle,
        desc: ui.secKhulafaDesc,
        meta: isAr
          ? `${formatDigits(counts.khulafa, true)} خلفاء بالبطاقة`
          : `${counts.khulafa} Caliphs + Cards`,
        icon: Crown,
      },
      {
        id: 'mothers' as const,
        title: ui.secMothersTitle,
        desc: ui.secMothersDesc,
        meta: isAr
          ? `${formatDigits(counts.mothers, true)} سيرة بالبطاقة`
          : `${counts.mothers} Profiles + Cards`,
        icon: Heart,
      },
      {
        id: 'ghazawat' as const,
        title: ui.secGhazawatTitle,
        desc: ui.secGhazawatDesc,
        meta: isAr
          ? `${formatDigits(counts.ghazawat, true)} مشاهد كبرى`
          : `${counts.ghazawat} Milestones`,
        icon: Shield,
      },
    ];

    return (
      <div className="space-y-5">
        <ContinueReadingBanner sectionId="seerah" />

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>
                {isAr
                  ? 'موثّق من الصحيحين · سيرة ابن هشام · الشمائل للترمذي · الإصابة وسير أعلام النبلاء'
                  : 'Authenticated from Sahihayn · Ibn Hisham · Al-Shama’il · Al-Isabah & Adh-Dhahabi'}
              </span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {ui.hubTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {ui.hubSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hubCards.map((card) => {
              const IconComp = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => goToSection(card.id)}
                  className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] p-5 transition-all cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                        <IconComp className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                        {card.meta}
                      </span>
                    </div>

                    <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] transition-colors leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span>{ui.openSection}</span>
                    <NextIcon className="w-4 h-4 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3A: STANDALONE SEERAH CHAPTER READER (ZERO SCROLLING CONFUSION)
  // =========================================================================
  if (view.kind === 'seerah_reader') {
    const chapter = view.chapter;
    const idx = SEERAH_MILESTONES.findIndex((m) => m.id === chapter.id);
    const prevChapter = idx > 0 ? SEERAH_MILESTONES[idx - 1] : null;
    const nextChapter = idx >= 0 && idx < SEERAH_MILESTONES.length - 1 ? SEERAH_MILESTONES[idx + 1] : null;
    const paragraphs = (isAr ? chapter.summaryAr : chapter.summaryEn).split('\n\n');

    const ttsLang = isAr ? 'ar' : locale;
    const speechSegments: SpeechSegment[] = [
      {
        kind: 'tts',
        lang: ttsLang,
        style: 'scholar',
        text: isAr
          ? `${chapter.titleAr}، ${chapter.yearLabelAr}. ${chapter.summaryAr.replace(/\n+/g, ' ')}`
          : `${chapter.titleEn}, ${chapter.yearLabelEn}. ${chapter.summaryEn}`,
      },
    ];
    if (chapter.quranVerse) {
      speechSegments.push({
        kind: 'quran',
        ref: {
          surah: chapter.quranVerse.surah,
          fromAyah: chapter.quranVerse.fromAyah,
          toAyah: chapter.quranVerse.toAyah,
        },
      });
    }
    speechSegments.push({
      kind: 'tts',
      lang: ttsLang,
      style: 'scholar',
      text: isAr
        ? `الوقائع والدروس المستفادة: ${chapter.lessonsAr.join('، ')}.`
        : `Key lessons: ${chapter.lessonsEn.join('. ')}.`,
    });

    return (
      <div className="space-y-4">
        {renderEmeraldSubBar(isAr ? chapter.titleAr : chapter.titleEn, {
          label: ui.secProphetTitle,
          onClick: () => goToSection('prophet_life'),
        })}

        <article className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
              <span>
                {isAr
                  ? `الفصل ${formatDigits(idx + 1, true)} من ${formatDigits(SEERAH_MILESTONES.length, true)}`
                  : `Chapter ${idx + 1} of ${SEERAH_MILESTONES.length}`}
              </span>
              <span>·</span>
              <span>{isAr ? chapter.yearLabelAr : chapter.yearLabelEn}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{isAr ? chapter.locationAr : chapter.locationEn}</span>
              </span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {isAr ? chapter.titleAr : chapter.titleEn}
            </h2>
          </div>

          <EditorialActionToolbar
            speechId={`seerah_ch_${chapter.id}_${locale}`}
            speechText={isAr ? chapter.summaryAr : chapter.summaryEn}
            speechSegments={speechSegments}
            speechLang={ttsLang}
            voiceStyle="scholar"
            onCopy={() =>
              handleCopy(
                chapter.id,
                isAr
                  ? `${chapter.titleAr} (${chapter.yearLabelAr})\n\n${chapter.summaryAr}\n\nالمصدر: ${chapter.sourceAr}`
                  : `${chapter.titleEn} (${chapter.yearLabelEn})\n\n${chapter.summaryEn}\n\nSource: ${chapter.sourceEn}`
              )
            }
            copied={copiedId === chapter.id}
            copyLabel={ui.copyBtn}
            copiedLabel={ui.copiedBtn}
            exportRowLabel={ui.exportLabel}
            onExportImage={() =>
              void downloadSeerahEditorialPng({
                filename: `alzahid-seerah-${chapter.id}.png`,
                kicker: isAr ? 'الزاهد · كتاب السيرة النبوية ٦٣ عاماً' : 'Al-Zahid · Prophetic Seerah',
                title: isAr ? chapter.titleAr : chapter.titleEn,
                subtitle: isAr
                  ? `${chapter.yearLabelAr} · ${chapter.locationAr}`
                  : `${chapter.yearLabelEn} · ${chapter.locationEn}`,
                quote: chapter.quranVerse ? `﴿${chapter.quranVerse.arabicText}﴾` : undefined,
                body: isAr ? chapter.summaryAr : chapter.summaryEn,
                source: isAr ? `المصدر: ${chapter.sourceAr}` : `Source: ${chapter.sourceEn}`,
                isAr,
              })
            }
            exportImageLabel={ui.imageBtn}
            onExportPdf={() => printSeerahChapter(chapter, isAr)}
            exportPdfLabel={ui.pdfBtn}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr
                    ? `من السيرة النبوية · ${chapter.yearLabelAr}`
                    : `Prophetic Seerah · ${chapter.yearLabelEn}`,
                  mainText: isAr ? chapter.cardQuoteAr : chapter.cardQuoteEn,
                  source: isAr ? chapter.sourceAr : chapter.sourceEn,
                  isQuranText: Boolean(chapter.quranVerse),
                  lockedContent: true,
                },
                navigate
              )
            }
            openStudioLabel={ui.studioBtn}
            audioHint={chapter.quranVerse ? ui.audioHintQuran : ui.audioHintNarration}
          />

          {chapter.dossierFacts && chapter.dossierFacts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {chapter.dossierFacts.map((fact) => (
                <div
                  key={fact.labelAr}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-3 space-y-0.5"
                >
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {isAr ? fact.labelAr : fact.labelEn}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-snug">
                    {isAr ? fact.valueAr : fact.valueEn}
                  </div>
                </div>
              ))}
            </div>
          )}

          {chapter.quranVerse && (
            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 text-center space-y-3">
              <p
                dir="rtl"
                className="font-scripture text-xl sm:text-2xl leading-[2.1] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] font-semibold"
              >
                ﴿{chapter.quranVerse.arabicText}﴾
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 border-t border-[var(--border-hairline)]">
                <span className="text-xs font-bold text-[var(--accent-secondary)]">
                  {isAr ? chapter.quranVerse.referenceAr : chapter.quranVerse.referenceEn}
                </span>
                <QuranVerseTafsirButton
                  surah={chapter.quranVerse.surah}
                  ayah={chapter.quranVerse.fromAyah}
                  endAyah={chapter.quranVerse.toAyah}
                  arabicText={chapter.quranVerse.arabicText}
                  compact
                />
              </div>
            </div>
          )}

          <div className="space-y-4">
            {paragraphs.map((para, i) => (
              <p key={i} className="text-sm sm:text-base text-[var(--text-primary)] leading-[2]">
                {para}
              </p>
            ))}
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <BookOpenCheck className="w-4 h-4" />
              <span>{ui.lessonsHeading}</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] list-disc ps-5 leading-relaxed">
              {(isAr ? chapter.lessonsAr : chapter.lessonsEn).map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>
                {ui.sourceLabel}:{' '}
                <strong className="text-[var(--text-secondary)]">
                  {isAr ? chapter.sourceAr : chapter.sourceEn}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!prevChapter}
                onClick={() => prevChapter && openSeerahChapter(prevChapter)}
                className="min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <PrevChev className="w-4 h-4" />
                <span>{ui.prevBtn}</span>
              </button>
              <button
                type="button"
                disabled={!nextChapter}
                onClick={() => nextChapter && openSeerahChapter(nextChapter)}
                className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <span>{ui.nextBtn}</span>
                <NextChev className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3B: STANDALONE SHAMA'IL CHAPTER READER
  // =========================================================================
  if (view.kind === 'shamail_reader') {
    const chapter = view.chapter;
    const idx = PROPHETIC_SHAMAIL.findIndex((s) => s.id === chapter.id);
    const prevCh = idx > 0 ? PROPHETIC_SHAMAIL[idx - 1] : null;
    const nextCh = idx >= 0 && idx < PROPHETIC_SHAMAIL.length - 1 ? PROPHETIC_SHAMAIL[idx + 1] : null;

    const ttsLang = isAr ? 'ar' : locale;
    const speechSegments: SpeechSegment[] = [
      {
        kind: 'tts',
        lang: ttsLang,
        style: 'scholar',
        text: isAr ? `${chapter.titleAr}. ${chapter.summaryAr}` : `${chapter.titleEn}. ${chapter.summaryEn}`,
      },
    ];
    if (chapter.quranRef) {
      speechSegments.push({
        kind: 'quran',
        ref: {
          surah: chapter.quranRef.surah,
          fromAyah: chapter.quranRef.ayah,
          toAyah: chapter.quranRef.endAyah,
        },
      });
    }
    speechSegments.push({
      kind: 'tts',
      lang: ttsLang,
      style: 'hadith',
      text: isAr
        ? `الشاهد الموثق: ${chapter.evidenceAr}`
        : `Authenticated evidence: ${chapter.evidenceEn}`,
    });

    return (
      <div className="space-y-4">
        {renderEmeraldSubBar(isAr ? chapter.titleAr : chapter.titleEn, {
          label: ui.secShamailTitle,
          onClick: () => goToSection('shamail'),
        })}

        <article className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
              {isAr
                ? `الباب ${formatDigits(idx + 1, true)} من ${formatDigits(PROPHETIC_SHAMAIL.length, true)} · الشمائل المحمدية للإمام الترمذي`
                : `Chapter ${idx + 1} of ${PROPHETIC_SHAMAIL.length} · Imam al-Tirmidhi`}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {isAr ? chapter.titleAr : chapter.titleEn}
            </h2>
          </div>

          <EditorialActionToolbar
            speechId={`shamail_ch_${chapter.id}_${locale}`}
            speechText={isAr ? `${chapter.titleAr}. ${chapter.summaryAr}` : `${chapter.titleEn}. ${chapter.summaryEn}`}
            speechSegments={speechSegments}
            speechLang={ttsLang}
            voiceStyle="scholar"
            onCopy={() =>
              handleCopy(
                chapter.id,
                isAr
                  ? `${chapter.titleAr}\n\n${chapter.summaryAr}\n\n${chapter.evidenceAr}\n\nالمصدر: ${chapter.sourceAr}`
                  : `${chapter.titleEn}\n\n${chapter.summaryEn}\n\n${chapter.evidenceEn}\n\nSource: ${chapter.sourceEn}`
              )
            }
            copied={copiedId === chapter.id}
            copyLabel={ui.copyBtn}
            copiedLabel={ui.copiedBtn}
            exportRowLabel={ui.exportLabel}
            onExportImage={() =>
              void downloadSeerahEditorialPng({
                filename: `alzahid-shamail-${chapter.id}.png`,
                kicker: isAr ? 'الزاهد · كتاب الشمائل المحمدية للترمذي' : 'Al-Zahid · Al-Shama’il al-Muhammadiyyah',
                title: isAr ? chapter.titleAr : chapter.titleEn,
                subtitle: isAr ? `الباب ${formatDigits(idx + 1, true)}` : `Chapter ${idx + 1}`,
                quote: chapter.quranRef ? `﴿${chapter.quranRef.textAr}﴾` : undefined,
                body: isAr ? `${chapter.summaryAr}\n\n${chapter.evidenceAr}` : `${chapter.summaryEn}\n\n${chapter.evidenceEn}`,
                source: isAr ? `المصدر: ${chapter.sourceAr}` : `Source: ${chapter.sourceEn}`,
                isAr,
              })
            }
            exportImageLabel={ui.imageBtn}
            onExportPdf={() => printShamailChapter(chapter, isAr)}
            exportPdfLabel={ui.pdfBtn}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr ? 'من الشمائل المحمدية · الزاهد' : 'Al-Shama’il al-Muhammadiyyah · Al-Zahid',
                  mainText: isAr ? chapter.evidenceAr : chapter.evidenceEn,
                  source: isAr ? chapter.sourceAr : chapter.sourceEn,
                  isQuranText: false,
                  lockedContent: true,
                },
                navigate
              )
            }
            openStudioLabel={ui.studioBtn}
            audioHint={chapter.quranRef ? ui.audioHintQuran : ui.audioHintNarration}
          />

          {chapter.quranRef && (
            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 text-center space-y-3">
              <p
                dir="rtl"
                className="font-scripture text-xl sm:text-2xl leading-[2.1] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] font-semibold"
              >
                ﴿{chapter.quranRef.textAr}﴾
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 border-t border-[var(--border-hairline)]">
                <span className="text-xs font-bold text-[var(--accent-secondary)]">
                  {isAr ? chapter.quranRef.refAr : chapter.quranRef.refEn}
                </span>
                <QuranVerseTafsirButton
                  surah={chapter.quranRef.surah}
                  ayah={chapter.quranRef.ayah}
                  endAyah={chapter.quranRef.endAyah}
                  arabicText={chapter.quranRef.textAr}
                  compact
                />
              </div>
            </div>
          )}

          <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[2]">
            {isAr ? chapter.summaryAr : chapter.summaryEn}
          </p>

          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-1.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)]">{ui.evidenceHeading}</div>
            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.9]">
              {isAr ? chapter.evidenceAr : chapter.evidenceEn}
            </p>
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>
                {ui.sourceLabel}:{' '}
                <strong className="text-[var(--text-secondary)]">
                  {isAr ? chapter.sourceAr : chapter.sourceEn}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!prevCh}
                onClick={() => prevCh && openShamailChapter(prevCh)}
                className="min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <PrevChev className="w-4 h-4" />
                <span>{ui.prevBtn}</span>
              </button>
              <button
                type="button"
                disabled={!nextCh}
                onClick={() => nextCh && openShamailChapter(nextCh)}
                className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <span>{ui.nextBtn}</span>
                <NextChev className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3C: STANDALONE BIOGRAPHY READER WITH OFFICIAL IDENTITY CARD!
  // (Caliphs · Noble Companions · Mothers of Believers · Noble Sahabiyyat)
  // =========================================================================
  if (view.kind === 'bio_reader') {
    const { profile, origin } = view;
    const identity = getCompanionIdentityCard(profile);
    const identityRows = getCompanionIdentityRows(identity, isAr);

    const groupPool =
      origin === 'khulafa'
        ? SEERAH_BIOGRAPHIES.filter((b) => b.group === 'khulafa')
        : origin === 'mothers'
          ? SEERAH_BIOGRAPHIES.filter((b) => b.group === 'mothers')
          : SEERAH_BIOGRAPHIES.filter(
              (b) => b.group === 'sahabah' || (b.group === 'khulafa' && b.id !== 'umar-ibn-abdul-aziz')
            );

    const idx = groupPool.findIndex((b) => b.id === profile.id);
    const prevBio = idx > 0 ? groupPool[idx - 1] : null;
    const nextBio = idx >= 0 && idx < groupPool.length - 1 ? groupPool[idx + 1] : null;

    const ttsLang = isAr ? 'ar' : locale;
    const speechText = isAr
      ? `${profile.nameAr}، ${profile.epithetAr}. البطاقة التعريفية: الاسم والنسب: ${identity.fullNameAr}. الكنية واللقب: ${identity.kunyahAndTitleAr}. المولد والوفاة: ${identity.birthDeathAr}. قصة الحياة: ${profile.biographyAr}. أبرز المآثر: ${profile.highlightsAr.join('، ')}. ${profile.quoteOrVirtueAr}`
      : `${profile.nameEn}, ${profile.epithetEn}. Identity Dossier: Full Name: ${identity.fullNameEn}. Birth and Passing: ${identity.birthDeathEn}. Biography: ${profile.biographyEn}. Highlights: ${profile.highlightsEn.join('. ')}. ${profile.quoteOrVirtueEn}`;

    return (
      <div className="space-y-4">
        {renderEmeraldSubBar(isAr ? profile.nameAr : profile.nameEn, {
          label: getSectionLabel(origin),
          onClick: () => goToSection(origin),
        })}

        <article className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          {/* Biography Masthead */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
              <span>{isAr ? profile.eraAr : profile.eraEn}</span>
              <span>·</span>
              <span>{isAr ? profile.epithetAr : profile.epithetEn}</span>
              {TEN_PROMISED_IDS.has(profile.id) && (
                <>
                  <span>·</span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {isAr ? 'أحد العشرة المبشرين بالجنة' : 'One of the Ten Promised Paradise'}
                  </span>
                </>
              )}
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {isAr ? profile.nameAr : profile.nameEn}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isAr ? profile.summaryAr : profile.summaryEn}
            </p>
          </div>

          {/* Unified Action Toolbar BEFORE reading text (9-language Play + Copy + Compact Export Row) */}
          <EditorialActionToolbar
            speechId={`bio_dossier_${profile.id}_${locale}`}
            speechText={speechText}
            speechLang={ttsLang}
            voiceStyle="scholar"
            onCopy={() =>
              handleCopy(
                profile.id,
                isAr
                  ? `${profile.nameAr} (${profile.epithetAr})\nالاسم والنسب: ${identity.fullNameAr}\nالمولد والوفاة: ${identity.birthDeathAr}\n\n${profile.biographyAr}\n\n${profile.quoteOrVirtueAr}\nالمصدر: ${profile.sourceAr}`
                  : `${profile.nameEn} (${profile.epithetEn})\nFull Name: ${identity.fullNameEn}\nBirth & Passing: ${identity.birthDeathEn}\n\n${profile.biographyEn}\n\n${profile.quoteOrVirtueEn}\nSource: ${profile.sourceEn}`
              )
            }
            copied={copiedId === profile.id}
            copyLabel={ui.copyBtn}
            copiedLabel={ui.copiedBtn}
            exportRowLabel={ui.exportLabel}
            onExportImage={() => void downloadCompanionCardPng(profile, identity, isAr)}
            exportImageLabel={ui.imageBtn}
            onExportPdf={() => printCompanionDossier(profile, identity, isAr)}
            exportPdfLabel={ui.pdfBtn}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr ? profile.nameAr : profile.nameEn,
                  mainText: isAr ? profile.quoteOrVirtueAr : profile.quoteOrVirtueEn,
                  source: isAr ? profile.sourceAr : profile.sourceEn,
                  isQuranText: false,
                  lockedContent: true,
                },
                navigate
              )
            }
            openStudioLabel={ui.studioBtn}
            audioHint={ui.audioHintNarration}
          />

          {/* MUSEUM-GRADE OFFICIAL IDENTITY CARD (البطاقة التعريفية الرسمية الموثّقة) */}
          <div className="rounded-2xl border-2 border-[var(--zahed-gold)]/85 bg-gradient-to-b from-[#FBF6E9] via-[#F7F1E2] to-[#F3E9D4] dark:from-[#0E1E21] dark:via-[#0B171A] dark:to-[#091316] p-1.5">
            <div className="rounded-[13px] border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/95 overflow-hidden">
              <div className="px-4 sm:px-5 py-3.5 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--zahed-gold)]">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl border border-[var(--zahed-gold)]/70 bg-[var(--zahed-gold)]/15 flex items-center justify-center shrink-0">
                    <FileBadge2 className="w-4 h-4 text-[var(--zahed-gold)]" />
                  </span>
                  <div>
                    <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                      {ui.identityCardTitle}
                    </div>
                    <div className="font-editorial text-sm sm:text-base font-bold text-white">
                      {isAr ? profile.nameAr : profile.nameEn}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-white/85 tabular-nums">
                  {isAr ? profile.eraAr : profile.eraEn}
                </span>
              </div>

              <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {identityRows.map((row) => (
                  <div
                    key={row.label}
                    className={`rounded-xl border border-[var(--accent-gold-line)]/75 bg-[var(--bg-surface)] px-3.5 py-3 flex flex-col gap-1 ${
                      row.wide ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                      {row.label}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                      {row.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Full Life & Biography */}
          <div className="space-y-2.5">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {ui.fullBioHeading}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[2]">
              {isAr ? profile.biographyAr : profile.biographyEn}
            </p>
          </div>

          {/* Enduring Highlights */}
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <BookOpenCheck className="w-4 h-4" />
              <span>{ui.highlightsHeading}</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] list-disc ps-5 leading-relaxed">
              {(isAr ? profile.highlightsAr : profile.highlightsEn).map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          {/* Prophetic Testimony Callout */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-1.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)]">
              {ui.testimonyHeading}
            </div>
            <p className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-relaxed">
              {isAr ? profile.quoteOrVirtueAr : profile.quoteOrVirtueEn}
            </p>
          </div>

          {/* Source & Prev / Next Companion Navigation */}
          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>
                {ui.sourceLabel}:{' '}
                <strong className="text-[var(--text-secondary)]">
                  {isAr ? profile.sourceAr : profile.sourceEn}
                </strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!prevBio}
                onClick={() => prevBio && openBiography(prevBio, origin)}
                className="min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <PrevChev className="w-4 h-4" />
                <span>{prevBio ? (isAr ? prevBio.nameAr.replace(/ رضي الله.*/, '') : prevBio.nameEn) : ui.prevBtn}</span>
              </button>
              <button
                type="button"
                disabled={!nextBio}
                onClick={() => nextBio && openBiography(nextBio, origin)}
                className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <span>{nextBio ? (isAr ? nextBio.nameAr.replace(/ رضي الله.*/, '') : nextBio.nameEn) : ui.nextBtn}</span>
                <NextChev className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3D: STANDALONE GHAZWAH READER
  // =========================================================================
  if (view.kind === 'ghazwah_reader') {
    const record = view.record;
    const idx = PROPHETIC_GHAZAWAT.findIndex((g) => g.id === record.id);
    const prevRec = idx > 0 ? PROPHETIC_GHAZAWAT[idx - 1] : null;
    const nextRec = idx >= 0 && idx < PROPHETIC_GHAZAWAT.length - 1 ? PROPHETIC_GHAZAWAT[idx + 1] : null;

    const ttsLang = isAr ? 'ar' : locale;
    const speechSegments: SpeechSegment[] = [
      {
        kind: 'tts',
        lang: ttsLang,
        style: 'scholar',
        text: isAr
          ? `${record.nameAr}، ${record.yearAr}، في ${record.locationAr}. ${record.summaryAr}`
          : `${record.nameEn}, ${record.yearEn}, at ${record.locationEn}. ${record.summaryEn}`,
      },
    ];
    if (record.quranRef) {
      speechSegments.push({
        kind: 'quran',
        ref: {
          surah: record.quranRef.surah,
          fromAyah: record.quranRef.ayah,
          toAyah: record.quranRef.endAyah,
        },
      });
    }
    speechSegments.push({
      kind: 'tts',
      lang: ttsLang,
      style: 'scholar',
      text: isAr
        ? `الدروس القيادية والتربوية: ${record.lessonsAr.join('، ')}.`
        : `Leadership and spiritual lessons: ${record.lessonsEn.join('. ')}.`,
    });

    return (
      <div className="space-y-4">
        {renderEmeraldSubBar(isAr ? record.nameAr : record.nameEn, {
          label: ui.secGhazawatTitle,
          onClick: () => goToSection('ghazawat'),
        })}

        <article className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
              <span>{isAr ? record.yearAr : record.yearEn}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{isAr ? record.locationAr : record.locationEn}</span>
              </span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
              {isAr ? record.nameAr : record.nameEn}
            </h2>
          </div>

          <EditorialActionToolbar
            speechId={`ghazwah_${record.id}_${locale}`}
            speechText={isAr ? record.summaryAr : record.summaryEn}
            speechSegments={speechSegments}
            speechLang={ttsLang}
            voiceStyle="scholar"
            onCopy={() =>
              handleCopy(
                record.id,
                isAr
                  ? `${record.nameAr} (${record.yearAr})\n\n${record.summaryAr}\n\nالمصدر: ${record.sourceAr}`
                  : `${record.nameEn} (${record.yearEn})\n\n${record.summaryEn}\n\nSource: ${record.sourceEn}`
              )
            }
            copied={copiedId === record.id}
            copyLabel={ui.copyBtn}
            copiedLabel={ui.copiedBtn}
            exportRowLabel={ui.exportLabel}
            onExportImage={() =>
              void downloadSeerahEditorialPng({
                filename: `alzahid-${record.id}.png`,
                kicker: isAr ? 'الزاهد · الغزوات والمشاهد النبوية الكبرى' : 'Al-Zahid · Major Expeditions',
                title: isAr ? record.nameAr : record.nameEn,
                subtitle: isAr
                  ? `${record.yearAr} · ${record.locationAr}`
                  : `${record.yearEn} · ${record.locationEn}`,
                quote: record.quranRef ? `﴿${record.quranRef.textAr}﴾` : undefined,
                body: isAr ? record.summaryAr : record.summaryEn,
                source: isAr ? `المصدر: ${record.sourceAr}` : `Source: ${record.sourceEn}`,
                isAr,
              })
            }
            exportImageLabel={ui.imageBtn}
            onExportPdf={() => printGhazwahRecord(record, isAr)}
            exportPdfLabel={ui.pdfBtn}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr ? record.nameAr : record.nameEn,
                  mainText: record.quranRef
                    ? `﴿${record.quranRef.textAr}﴾\n\n${isAr ? record.summaryAr : record.summaryEn}`
                    : isAr
                      ? record.summaryAr
                      : record.summaryEn,
                  source: isAr ? record.sourceAr : record.sourceEn,
                  isQuranText: Boolean(record.quranRef),
                  lockedContent: true,
                },
                navigate
              )
            }
            openStudioLabel={ui.studioBtn}
            audioHint={record.quranRef ? ui.audioHintQuran : ui.audioHintNarration}
          />

          {record.quranRef && (
            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 text-center space-y-3">
              <p
                dir="rtl"
                className="font-scripture text-xl sm:text-2xl leading-[2.1] text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] font-semibold"
              >
                ﴿{record.quranRef.textAr}﴾
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 border-t border-[var(--border-hairline)]">
                <span className="text-xs font-bold text-[var(--accent-secondary)]">
                  {isAr ? record.quranRef.refAr : record.quranRef.refEn}
                </span>
                <QuranVerseTafsirButton
                  surah={record.quranRef.surah}
                  ayah={record.quranRef.ayah}
                  endAyah={record.quranRef.endAyah}
                  arabicText={record.quranRef.textAr}
                  compact
                />
              </div>
            </div>
          )}

          <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[2]">
            {isAr ? record.summaryAr : record.summaryEn}
          </p>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <BookOpenCheck className="w-4 h-4" />
              <span>{ui.lessonsHeading}</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] list-disc ps-5 leading-relaxed">
              {(isAr ? record.lessonsAr : record.lessonsEn).map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>
                {ui.sourceLabel}:{' '}
                <strong className="text-[var(--text-secondary)]">
                  {isAr ? record.sourceAr : record.sourceEn}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!prevRec}
                onClick={() => prevRec && openGhazwah(prevRec)}
                className="min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <PrevChev className="w-4 h-4" />
                <span>{ui.prevBtn}</span>
              </button>
              <button
                type="button"
                disabled={!nextRec}
                onClick={() => nextRec && openGhazwah(nextRec)}
                className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1 disabled:opacity-40 cursor-pointer"
              >
                <span>{ui.nextBtn}</span>
                <NextChev className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2: STANDALONE SUB-SECTION LIST VIEWS
  // =========================================================================
  const section = view.section;

  // 2.1: BOOK OF PROPHETIC SEERAH (63 YEARS · 20 CHAPTERS + PROPHET OFFICIAL CARD)
  if (section === 'prophet_life') {
    const visibleMilestones =
      selectedEra === 'all'
        ? SEERAH_MILESTONES
        : SEERAH_MILESTONES.filter((m) => m.era === selectedEra);

    return (
      <div className="space-y-4">
        {renderEmeraldSubBar(ui.secProphetTitle)}

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          {/* Official Identity Card for Prophet Muhammad ﷺ */}
          {muhammadIdentity && (
            <div className="rounded-2xl border-2 border-[var(--zahed-gold)]/90 bg-gradient-to-b from-[#FBF6E9] via-[#F7F1E2] to-[#F3E9D4] dark:from-[#0E1E21] dark:via-[#0B171A] dark:to-[#091316] p-1.5">
              <div className="rounded-[13px] border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/95 overflow-hidden">
                <div className="px-4 sm:px-5 py-3.5 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--zahed-gold)]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl border border-[var(--zahed-gold)]/70 bg-[var(--zahed-gold)]/15 flex items-center justify-center shrink-0">
                      <FileBadge2 className="w-5 h-5 text-[var(--zahed-gold)]" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
                        {isAr ? 'البطاقة التعريفية الشريفة الموثّقة · ٦٣ عاماً كاملة' : 'Authenticated Official Dossier · 63 Years'}
                      </div>
                      <div className="font-editorial text-base sm:text-lg font-bold text-white">
                        {isAr ? 'النبي الخاتم محمد ﷺ' : 'The Seal of the Prophets Muhammad ﷺ'}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowProphetIdentityCard((v) => !v)}
                      className="min-h-[34px] px-3 rounded-lg bg-white/12 hover:bg-white/22 text-white text-xs font-bold cursor-pointer transition"
                    >
                      {showProphetIdentityCard
                        ? isAr
                          ? 'إخفاء البطاقة'
                          : 'Hide Card'
                        : isAr
                          ? 'عرض البطاقة'
                          : 'View Card'}
                    </button>

                    <div className="inline-flex items-center gap-1.5 rounded-xl bg-black/20 p-1 border border-white/10">
                      <button
                        type="button"
                        disabled={exportingProphetPng}
                        onClick={async () => {
                          setExportingProphetPng(true);
                          await downloadProphetIdentityCardPng(muhammadEntry, muhammadIdentity, isAr);
                          setExportingProphetPng(false);
                        }}
                        className="min-h-[32px] px-2.5 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        <Download className="w-3.5 h-3.5 shrink-0" />
                        <span>{exportingProphetPng ? '...' : ui.imageBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => printProphetIdentityCard(muhammadEntry, muhammadIdentity, isAr)}
                        className="min-h-[32px] px-2.5 rounded-lg bg-white/12 hover:bg-white/22 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span>{ui.pdfBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          queueStudioCardAndNavigate(
                            {
                              kicker: isAr
                                ? 'البطاقة التعريفية الشريفة · النبي محمد ﷺ'
                                : 'Official Dossier · Prophet Muhammad ﷺ',
                              mainText: isAr
                                ? `﴿${muhammadEntry.quranVerse.arabicText}﴾\n\n${muhammadEntry.summaryAr}`
                                : `“${muhammadEntry.quranVerse.translationEn}”\n\n${muhammadEntry.summaryEn}`,
                              source: isAr
                                ? `${muhammadEntry.quranVerse.referenceAr} · ${muhammadEntry.classicalSourceAr}`
                                : `${muhammadEntry.quranVerse.referenceEn} · ${muhammadEntry.classicalSourceEn}`,
                              isQuranText: true,
                              lockedContent: true,
                            },
                            navigate
                          )
                        }
                        className="min-h-[32px] px-2.5 rounded-lg border border-[var(--zahed-gold)]/55 bg-[var(--zahed-gold)]/12 hover:bg-[var(--zahed-gold)]/24 text-[var(--zahed-gold)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Palette className="w-3.5 h-3.5 shrink-0" />
                        <span>{ui.studioBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {showProphetIdentityCard && (
                  <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {muhammadIdentityRows.map((row) => (
                      <div
                        key={row.label}
                        className={`rounded-xl border border-[var(--accent-gold-line)]/75 bg-[var(--bg-surface)] px-3.5 py-3 flex flex-col gap-1 ${
                          row.wide ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                          {row.label}
                        </div>
                        <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                          {row.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Era Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {SEERAH_ERAS.map((era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setSelectedEra(era.id)}
                  className={`min-h-[36px] px-3.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    selectedEra === era.id
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isAr ? era.ar : era.en}
                </button>
              ))}
            </div>
            <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
              {isAr
                ? `${formatDigits(visibleMilestones.length, true)} فصلاً مرتبة زمنياً`
                : `${visibleMilestones.length} chronological chapters`}
            </span>
          </div>

          {/* 20 Chronological Chapter Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleMilestones.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => openSeerahChapter(m)}
                className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-3 transition-all cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                    {isAr
                      ? `الفصل ${formatDigits(idx + 1, true)} · ${m.yearLabelAr}`
                      : `Chapter ${idx + 1} · ${m.yearLabelEn}`}
                  </div>
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
                    {isAr ? m.titleAr : m.titleEn}
                  </h3>
                  <div className="text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{isAr ? m.locationAr : m.locationEn}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                    {isAr ? m.summaryAr.replace(/\n+/g, ' ') : m.summaryEn}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{isAr ? 'افتح الفصل مستقلاً' : 'Open Chapter'}</span>
                  <NextIcon className="w-4 h-4 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // 2.2: AL-SHAMA'IL AL-MUHAMMADIYYAH (12 CHAPTERS)
  if (section === 'shamail') {
    const visibleShamail =
      shamailFilter === 'all'
        ? PROPHETIC_SHAMAIL
        : PROPHETIC_SHAMAIL.filter((s) => s.category === shamailFilter);

    return (
      <div className="space-y-4">
        {renderEmeraldSubBar(ui.secShamailTitle)}

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                {ui.secShamailTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                {ui.secShamailDesc}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all' as const, ar: `الكل (${formatDigits(PROPHETIC_SHAMAIL.length, true)})`, en: `All (${PROPHETIC_SHAMAIL.length})` },
                { id: 'physical' as const, ar: 'صفاته الخَلْقية', en: 'Appearance' },
                { id: 'character' as const, ar: 'عبادته وزهده وأخلاقه', en: 'Worship & Character' },
                { id: 'interactions' as const, ar: 'تواضعه ورحمته وعشرته', en: 'Humility & Mercy' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setShamailFilter(f.id)}
                  className={`min-h-[34px] px-3 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    shamailFilter === f.id
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  {isAr ? f.ar : f.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleShamail.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openShamailChapter(item)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-3 transition-all cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                    {isAr ? `الباب ${formatDigits(idx + 1, true)}` : `Chapter ${idx + 1}`}
                  </div>
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                    {isAr ? item.summaryAr : item.summaryEn}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{isAr ? 'افتح الباب مستقلاً' : 'Open Chapter'}</span>
                  <NextIcon className="w-4 h-4 shrink-0" />
                </div>
              </button>
            ))}
          </div>

          {/* Direct Bridge to Complete Classical Volumes in Grand Scholars Library */}
          <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2.5">
            <div className="text-xs font-bold text-[var(--text-muted)]">
              {isAr
                ? 'المجلدات الكاملة المرتبطة في مكتبة كبار العلماء:'
                : 'Complete Classical Volumes in the Grand Scholars Library:'}
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => navigate({ view: 'scholar', scholarId: 'qadi-iyad-tirmidhi' })}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold hover:opacity-95 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? 'الشمائل المحمدية والشفا للقاضي عياض (٤ مجلدات)'
                    : 'Al-Shama’il & Al-Shifa (4 Volumes)'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate({ view: 'scholar', scholarId: 'nadrat-al-naim' })}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                <span>
                  {isAr
                    ? 'موسوعة نضرة النعيم في أخلاق الرسول ﷺ'
                    : 'Nadrat al-Na’im Prophetic Ethics'}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate({
                    view: 'scholar',
                    scholarId: 'ibn-qayyim',
                    volumeId: 'ibn-qayyim-v4-zad-maad',
                  })
                }
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
              >
                <BookOpenCheck className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                <span>
                  {isAr
                    ? 'زاد المعاد في هدي خير العباد ﷺ (ابن القيّم)'
                    : 'Zad al-Ma’ad (Imam Ibn al-Qayyim)'}
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // 2.3: GHAZAWAT & MAJOR EXPEDITIONS (7 MILESTONES)
  if (section === 'ghazawat') {
    return (
      <div className="space-y-4">
        {renderEmeraldSubBar(ui.secGhazawatTitle)}

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          <div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
              {ui.secGhazawatTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
              {ui.secGhazawatDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROPHETIC_GHAZAWAT.map((g, idx) => (
              <button
                key={g.id}
                type="button"
                onClick={() => openGhazwah(g)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-3 transition-all cursor-pointer"
              >
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                    {isAr
                      ? `المشهد ${formatDigits(idx + 1, true)} · ${g.yearAr}`
                      : `Milestone ${idx + 1} · ${g.yearEn}`}
                  </div>
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
                    {isAr ? g.nameAr : g.nameEn}
                  </h3>
                  <div className="text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{isAr ? g.locationAr : g.locationEn}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                    {isAr ? g.summaryAr : g.summaryEn}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{isAr ? 'افتح المشهد والدروس' : 'Open Milestone'}</span>
                  <NextIcon className="w-4 h-4 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // 2.4: BIOGRAPHIES DIRECTORY (SAHABAH / KHULAFA / MOTHERS & SAHABIYYAT)
  const bioOrigin: 'sahabah' | 'khulafa' | 'mothers' =
    section === 'khulafa' ? 'khulafa' : section === 'mothers' ? 'mothers' : 'sahabah';

  const baseList =
    bioOrigin === 'khulafa'
      ? SEERAH_BIOGRAPHIES.filter((b) => b.group === 'khulafa')
      : bioOrigin === 'mothers'
        ? SEERAH_BIOGRAPHIES.filter((b) => b.group === 'mothers')
        : SEERAH_BIOGRAPHIES.filter(
            (b) => b.group === 'sahabah' || (b.group === 'khulafa' && b.id !== 'umar-ibn-abdul-aziz')
          );

  const subFiltered = baseList.filter((b) => {
    if (bioOrigin === 'sahabah' && bioSubFilter === 'ten') {
      return TEN_PROMISED_IDS.has(b.id);
    }
    if (bioOrigin === 'mothers' && bioSubFilter === 'mothers_only') {
      return b.id.startsWith('mother-');
    }
    if (bioOrigin === 'mothers' && bioSubFilter === 'sahabiyyat') {
      return b.id.startsWith('sahabiyyah-');
    }
    return true;
  });

  const qNorm = normalizeArabicText(bioSearch.trim());
  const qLow = bioSearch.trim().toLowerCase();
  const visibleBios = !qNorm
    ? subFiltered
    : subFiltered.filter((b) => {
        const card = getCompanionIdentityCard(b);
        return (
          normalizeArabicText(b.nameAr).includes(qNorm) ||
          normalizeArabicText(b.epithetAr).includes(qNorm) ||
          normalizeArabicText(b.summaryAr).includes(qNorm) ||
          normalizeArabicText(card.fullNameAr).includes(qNorm) ||
          normalizeArabicText(card.kunyahAndTitleAr).includes(qNorm) ||
          b.nameEn.toLowerCase().includes(qLow) ||
          b.epithetEn.toLowerCase().includes(qLow) ||
          b.summaryEn.toLowerCase().includes(qLow)
        );
      });

  return (
    <div className="space-y-4">
      {renderEmeraldSubBar(getSectionLabel(bioOrigin))}

      <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
              {getSectionLabel(bioOrigin)}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
              {bioOrigin === 'khulafa'
                ? ui.secKhulafaDesc
                : bioOrigin === 'mothers'
                  ? ui.secMothersDesc
                  : ui.secSahabahDesc}
            </p>
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={bioSearch}
              onChange={(e) => setBioSearch(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[40px] ps-9 pe-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>

        {/* Clean sub-filters for Sahabah (All vs Ten Promised Paradise) & Mothers (All vs Mothers vs Sahabiyyat) */}
        {bioOrigin === 'sahabah' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setBioSubFilter('all')}
              className={`min-h-[34px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                bioSubFilter === 'all'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
              }`}
            >
              {isAr
                ? `جميع الصحابة (${formatDigits(baseList.length, true)})`
                : `All Companions (${baseList.length})`}
            </button>
            <button
              type="button"
              onClick={() => setBioSubFilter('ten')}
              className={`min-h-[34px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                bioSubFilter === 'ten'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? 'العشرة المبشرون بالجنة (١٠)' : 'The Ten Promised Paradise (10)'}
            </button>
          </div>
        )}

        {bioOrigin === 'mothers' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setBioSubFilter('all')}
              className={`min-h-[34px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                bioSubFilter === 'all'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? `الكل (${formatDigits(baseList.length, true)})` : `All (${baseList.length})`}
            </button>
            <button
              type="button"
              onClick={() => setBioSubFilter('mothers_only')}
              className={`min-h-[34px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                bioSubFilter === 'mothers_only'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? 'أمهات المؤمنين (١١)' : 'Mothers of Believers (11)'}
            </button>
            <button
              type="button"
              onClick={() => setBioSubFilter('sahabiyyat')}
              className={`min-h-[34px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                bioSubFilter === 'sahabiyyat'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? 'الصحابيات الجليلات (٤)' : 'Noble Sahabiyyat (4)'}
            </button>
          </div>
        )}

        {visibleBios.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center text-sm text-[var(--text-muted)]">
            {ui.noResults}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleBios.map((b, idx) => {
              const card = getCompanionIdentityCard(b);
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => openBiography(b, bioOrigin)}
                  className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-3 transition-all cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                      <span>
                        {formatDigits(idx + 1, isAr)} · {isAr ? b.eraAr : b.eraEn}
                      </span>
                      <FileBadge2 className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
                    </div>

                    <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] leading-snug">
                      {isAr ? b.nameAr : b.nameEn}
                    </h3>

                    <div className="text-xs font-semibold text-[var(--accent-secondary)] leading-snug">
                      {isAr ? b.epithetAr : b.epithetEn}
                    </div>

                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                      {isAr ? b.summaryAr : b.summaryEn}
                    </p>

                    <div className="pt-1 text-[11px] text-[var(--text-muted)] break-words leading-snug">
                      {isAr ? card.kunyahAndTitleAr : card.kunyahAndTitleEn}
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    <span>{ui.openReader}</span>
                    <NextIcon className="w-4 h-4 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
