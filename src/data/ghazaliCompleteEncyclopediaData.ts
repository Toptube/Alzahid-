import type { AppLocale } from '../i18n/languages';
import type { ScholarVolume } from '../types/scholars';
import {
  convertClassicalVolumeToScholarVolume,
  type ClassicalFiqhChapter,
  type ClassicalFiqhVolume,
} from './kitabAlUmmData';
import { GHAZALI_IHYA_VOLS_1_4 } from './ghazaliIhyaVols1_4';
import { GHAZALI_FIQH_TRILOGY_VOLS_5_8 } from './ghazaliFiqhTrilogyVols5_8';

export const GHAZALI_COMPLETE_VOLUMES: ClassicalFiqhVolume[] = [
  ...GHAZALI_IHYA_VOLS_1_4,
  ...GHAZALI_FIQH_TRILOGY_VOLS_5_8,
];

export const GHAZALI_COMPLETE_CHAPTERS: ClassicalFiqhChapter[] =
  GHAZALI_COMPLETE_VOLUMES.flatMap((v) => v.chapters);

export function getGhazaliVolumeById(id: string): ClassicalFiqhVolume | undefined {
  return GHAZALI_COMPLETE_VOLUMES.find((v) => v.id === id);
}

export function getGhazaliChapterById(id: string): ClassicalFiqhChapter | undefined {
  return GHAZALI_COMPLETE_CHAPTERS.find((c) => c.id === id);
}

/**
 * The 4 Shafi‘i Fiqh Trilogy & Usul volumes (Al-Basit, Al-Wasit, Al-Wajiz & Al-Mustasfa)
 * appended to Imam Abu Hamid al-Ghazali's Grand Scholars Encyclopedia (volumes 8–11),
 * preserving all existing ghazali-hujjat-v1..v7 volume IDs intact.
 */
export const GHAZALI_EXTRA_SCHOLAR_VOLUMES: ScholarVolume[] =
  GHAZALI_FIQH_TRILOGY_VOLS_5_8.map((vol, idx) =>
    convertClassicalVolumeToScholarVolume(vol, 'fiqh', 8 + idx)
  );

export interface ClassicalBookUiCopy {
  bookTitleUmm: string;
  bookSubUmm: string;
  bookBadgeUmm: string;
  bookTitleGhazali: string;
  bookSubGhazali: string;
  bookBadgeGhazali: string;
  wingAll: string;
  wingIhya: string;
  wingFiqh: string;
  volumesWord: string;
  chaptersWord: string;
  volumePrefix: string;
  chapterPrefix: string;
  searchPlaceholder: string;
  openVolume: string;
  readChapter: string;
  backToBookHub: string;
  backToVolume: string;
  openScholarProfile: string;
  openUnifiedAudio: string;
  prevChapter: string;
  nextChapter: string;
  quranEvidenceHeading: string;
  hadithEvidenceHeading: string;
  rulingsHeading: string;
  sourceVerificationHeading: string;
  openInMushaf: string;
  copyText: string;
  copied: string;
  exportRowLabel: string;
  exportImage: string;
  exportPdf: string;
  openStudio: string;
  audioHint: string;
  bookmarkBtn: string;
  bookmarkedBtn: string;
  markRead: string;
  markedRead: string;
  noResults: string;
  resetSearch: string;
  showArabicOriginal: string;
  hideArabicOriginal: string;
}

export const CLASSICAL_BOOK_UI_9: Record<AppLocale, ClassicalBookUiCopy> = {
  ar: {
    bookTitleUmm: '«كتاب الأم» — الموسوعة الفقهية التأصيلية للإمام الشافعي',
    bookSubUmm:
      'الموسوعة الفقهية الأم للإمام أبي عبد الله محمد بن إدريس الشافعي (ت ٢٠٤ هـ) في ٨ مجلدات و٢٤ باباً موثّقاً بالقرآن والسنّة الصحيحة ومنهج «الرسالة» وأدب الخلاف.',
    bookBadgeUmm: 'الأم للإمام الشافعي · ٨ مجلدات · ٢٤ باباً',
    bookTitleGhazali: '«إحياء علوم الدين» — الإمام أبو حامد الغزالي',
    bookSubGhazali:
      'الموسوعة الجامعة لحجة الإسلام أبي حامد الغزالي (ت ٥٠٥ هـ): أرباع «إحياء علوم الدين» الأربعة مُنقّحة بتخريج الحافظ العراقي، إلى جانب ثلاثيته الشافعية الكبرى «البسيط والوسيط والوجيز» و«المستصفى».',
    bookBadgeGhazali: 'إحياء علوم الدين والفقه الشافعي · ٨ مجلدات · ٢٤ باباً',
    wingAll: 'الموسوعة الكاملة (٨ مجلدات)',
    wingIhya: 'إحياء علوم الدين (٤ أرباع)',
    wingFiqh: 'الفقه الشافعي: البسيط والوسيط والوجيز (٤ مجلدات)',
    volumesWord: 'مجلدات',
    chaptersWord: 'أبواب',
    volumePrefix: 'المجلد',
    chapterPrefix: 'الباب',
    searchPlaceholder: 'ابحث في المجلدات والأبواب والأحكام...',
    openVolume: 'افتح المجلد المستقل',
    readChapter: 'اقرأ الباب كاملاً',
    backToBookHub: 'فهرس المجلدات',
    backToVolume: 'العودة إلى المجلد',
    openScholarProfile: 'ملف الإمام في كبار العلماء',
    openUnifiedAudio: 'المكتبة الصوتية الموحّدة',
    prevChapter: 'الباب السابق',
    nextChapter: 'الباب التالي',
    quranEvidenceHeading: 'الأدلة من القرآن الكريم',
    hadithEvidenceHeading: 'الدليل من السنّة النبوية الصحيحة',
    rulingsHeading: 'القواعد والأحكام الفقهية المستخلصة',
    sourceVerificationHeading: 'التوثيق المصدري ومنهج الأزهر الشريف',
    openInMushaf: 'افتح الآية في المصحف',
    copyText: 'نسخ الباب',
    copied: 'تم النسخ',
    exportRowLabel: 'تصدير:',
    exportImage: 'بطاقة PNG',
    exportPdf: 'ملف PDF',
    openStudio: 'الاستوديو',
    audioHint: 'قراءة صوتية كاملة تُتلى فيها الآيات القرآنية بصوت الشيخ محمد جبريل مع الشرح العلمي.',
    bookmarkBtn: 'حفظ الباب',
    bookmarkedBtn: 'محفوظ',
    markRead: 'تحديد كمقروء',
    markedRead: 'تمت القراءة',
    noResults: 'لا توجد أبواب مطابقة لبحثك.',
    resetSearch: 'عرض جميع المجلدات',
    showArabicOriginal: 'عرض النص العربي الأصلي',
    hideArabicOriginal: 'إخفاء النص العربي',
  },
  en: {
    bookTitleUmm: '“Kitab al-Umm” — Foundational Fiqh Encyclopedia of Imam al-Shafi‘i',
    bookSubUmm:
      'The monumental 8-volume, 24-chapter Shafi‘i Fiqh & Usul encyclopedia by Imam Muhammad ibn Idris al-Shafi‘i (d. 204 AH), verified with Quranic verses, Sahih Hadith, Al-Risalah, and ethics of juristic disagreement.',
    bookBadgeUmm: 'Kitab al-Umm · 8 Volumes · 24 Chapters',
    bookTitleGhazali: '“Ihya’ Ulum al-Din” — Imam Abu Hamid al-Ghazali',
    bookSubGhazali:
      'Complete 8-volume, 24-chapter encyclopedia of Hujjat al-Islam Abu Hamid al-Ghazali (d. 505 AH): all four quarters of Ihya’ strictly verified via Al-Hafiz al-Iraqi, alongside his Shafi‘i Fiqh trilogy (Al-Basit, Al-Wasit, Al-Wajiz) & Al-Mustasfa.',
    bookBadgeGhazali: 'Complete Ghazali Encyclopedia · 8 Volumes · 24 Chapters',
    wingAll: 'Complete Encyclopedia (8 Vols)',
    wingIhya: 'Ihya’ Ulum al-Din (4 Quarters)',
    wingFiqh: 'Shafi‘i Fiqh: Basit, Wasit & Wajiz (4 Vols)',
    volumesWord: 'Volumes',
    chaptersWord: 'Chapters',
    volumePrefix: 'Volume',
    chapterPrefix: 'Chapter',
    searchPlaceholder: 'Search volumes, chapters & rulings...',
    openVolume: 'Open Independent Volume',
    readChapter: 'Read Full Chapter',
    backToBookHub: 'All Volumes',
    backToVolume: 'Back to Volume',
    openScholarProfile: 'Grand Scholars Profile',
    openUnifiedAudio: 'Unified Audio Library',
    prevChapter: 'Previous Chapter',
    nextChapter: 'Next Chapter',
    quranEvidenceHeading: 'Scriptural Evidence from the Holy Quran',
    hadithEvidenceHeading: 'Authentic Prophetic Sunnah Evidence',
    rulingsHeading: 'Extracted Fiqh Rules & Takeaways',
    sourceVerificationHeading: 'Primary Citation & Al-Azhar Verification',
    openInMushaf: 'Open in Mushaf',
    copyText: 'Copy Chapter',
    copied: 'Copied',
    exportRowLabel: 'Export:',
    exportImage: 'PNG Card',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    audioHint: 'Full structured audio combining Sheikh Jibril’s Quran recitation with scholarly narration.',
    bookmarkBtn: 'Bookmark',
    bookmarkedBtn: 'Saved',
    markRead: 'Mark as Read',
    markedRead: 'Read',
    noResults: 'No matching chapters found.',
    resetSearch: 'Show All Volumes',
    showArabicOriginal: 'Show Arabic Original',
    hideArabicOriginal: 'Hide Arabic Original',
  },
  es: {
    bookTitleUmm: '“Kitab al-Umm” — Enciclopedia de Fiqh del Imam al-Shafi‘i',
    bookSubUmm:
      'Enciclopedia fundacional en 8 tomos y 24 capítulos del Imam al-Shafi‘i (m. 204 H), verificada con el Corán, Hadices auténticos y Al-Risalah.',
    bookBadgeUmm: 'Kitab al-Umm · 8 Tomos · 24 Capítulos',
    bookTitleGhazali: '“Ihya’ Ulum al-Din” — Imam Abu Hamid al-Ghazali',
    bookSubGhazali:
      'Obra completa en 8 tomos y 24 capítulos de Abu Hamid al-Ghazali (m. 505 H): los cuatro cuartos del Ihya’ verificados por al-Iraqi y su trilogía de Fiqh shafi‘i.',
    bookBadgeGhazali: 'Enciclopedia de al-Ghazali · 8 Tomos · 24 Capítulos',
    wingAll: 'Enciclopedia Completa (8 Tomos)',
    wingIhya: 'Ihya’ Ulum al-Din (4 Cuartos)',
    wingFiqh: 'Fiqh Shafi‘i: Basit, Wasit y Wajiz (4 Tomos)',
    volumesWord: 'Tomos',
    chaptersWord: 'Capítulos',
    volumePrefix: 'Tomo',
    chapterPrefix: 'Capítulo',
    searchPlaceholder: 'Buscar tomos, capítulos y normas...',
    openVolume: 'Abrir Tomo',
    readChapter: 'Leer Capítulo',
    backToBookHub: 'Todos los Tomos',
    backToVolume: 'Volver al Tomo',
    openScholarProfile: 'Perfil en Grandes Sabios',
    openUnifiedAudio: 'Biblioteca de Audio Unificada',
    prevChapter: 'Capítulo Anterior',
    nextChapter: 'Siguiente Capítulo',
    quranEvidenceHeading: 'Pruebas del Sagrado Corán',
    hadithEvidenceHeading: 'Pruebas de la Sunnah Auténtica',
    rulingsHeading: 'Reglas y Conclusiones Jurídicas',
    sourceVerificationHeading: 'Fuente y Verificación de Al-Azhar',
    openInMushaf: 'Abrir en el Mushaf',
    copyText: 'Copiar',
    copied: 'Copiado',
    exportRowLabel: 'Exportar:',
    exportImage: 'Imagen PNG',
    exportPdf: 'PDF',
    openStudio: 'Estudio',
    audioHint: 'Lectura de audio completa con recitación coránica del Sheikh Jibril y narración.',
    bookmarkBtn: 'Guardar',
    bookmarkedBtn: 'Guardado',
    markRead: 'Marcar leído',
    markedRead: 'Leído',
    noResults: 'No se encontraron capítulos.',
    resetSearch: 'Mostrar todos los tomos',
    showArabicOriginal: 'Ver texto árabe original',
    hideArabicOriginal: 'Ocultar árabe',
  },
  fr: {
    bookTitleUmm: '« Kitâb al-Umm » — Encyclopédie de Fiqh de l’Imam al-Châfi‘î',
    bookSubUmm:
      'Encyclopédie fondatrice en 8 tomes et 24 chapitres de l’Imam al-Châfi‘î (m. 204 H), vérifiée par le Coran, les Hadiths authentiques et Al-Risâla.',
    bookBadgeUmm: 'Kitâb al-Umm · 8 Tomes · 24 Chapitres',
    bookTitleGhazali: '« Ihyâ’ ‘Ulûm al-Dîn » — Imam Abû Hâmid al-Ghazâlî',
    bookSubGhazali:
      'Œuvre complète en 8 tomes et 24 chapitres d’Abû Hâmid al-Ghazâlî (m. 505 H) : les quatre quarts de l’Ihyâ’ vérifiés par al-‘Irâqî et sa trilogie juridique châfi‘ite.',
    bookBadgeGhazali: 'Encyclopédie d’al-Ghazâlî · 8 Tomes · 24 Chapitres',
    wingAll: 'Encyclopédie Complète (8 Tomes)',
    wingIhya: 'Ihyâ’ ‘Ulûm al-Dîn (4 Quarts)',
    wingFiqh: 'Fiqh Châfi‘ite : Basît, Wasît & Wajîz (4 Tomes)',
    volumesWord: 'Tomes',
    chaptersWord: 'Chapitres',
    volumePrefix: 'Tome',
    chapterPrefix: 'Chapitre',
    searchPlaceholder: 'Rechercher tomes, chapitres et règles...',
    openVolume: 'Ouvrir le Tome',
    readChapter: 'Lire le Chapitre',
    backToBookHub: 'Tous les Tomes',
    backToVolume: 'Retour au Tome',
    openScholarProfile: 'Profil Grands Savants',
    openUnifiedAudio: 'Bibliothèque Audio Unifiée',
    prevChapter: 'Chapitre Précédent',
    nextChapter: 'Chapitre Suivant',
    quranEvidenceHeading: 'Preuves du Saint Coran',
    hadithEvidenceHeading: 'Preuve de la Sunna Authentique',
    rulingsHeading: 'Règles & Enseignements Juridiques',
    sourceVerificationHeading: 'Référence & Vérification d’Al-Azhar',
    openInMushaf: 'Ouvrir dans le Mushaf',
    copyText: 'Copier',
    copied: 'Copié',
    exportRowLabel: 'Exporter :',
    exportImage: 'Carte PNG',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    audioHint: 'Lecture audio complète mêlant récitation coranique du Cheikh Jibrîl et narration savante.',
    bookmarkBtn: 'Enregistrer',
    bookmarkedBtn: 'Enregistré',
    markRead: 'Marquer lu',
    markedRead: 'Lu',
    noResults: 'Aucun chapitre correspondant.',
    resetSearch: 'Afficher tous les tomes',
    showArabicOriginal: 'Afficher l’original arabe',
    hideArabicOriginal: 'Masquer l’arabe',
  },
  nl: {
    bookTitleUmm: '“Kitab al-Umm” — Grondleggende Fiqh-Encyclopedie van Imam al-Shafi‘i',
    bookSubUmm:
      'De 8-delige encyclopedie (24 hoofdstukken) van Imam al-Shafi‘i (ov. 204 H), geverifieerd met Koran, Sahih Hadith en Al-Risalah.',
    bookBadgeUmm: 'Kitab al-Umm · 8 Delen · 24 Hoofdstukken',
    bookTitleGhazali: '“Ihya’ Ulum al-Din” — Imam Abu Hamid al-Ghazali',
    bookSubGhazali:
      'Volledige 8-delige encyclopedie (24 hoofdstukken) van Imam al-Ghazali (ov. 505 H): alle vier kwartieren van Ihya’ en zijn Shafi‘i Fiqh-trilogie.',
    bookBadgeGhazali: 'Volledige Ghazali-Encyclopedie · 8 Delen · 24 Hoofdstukken',
    wingAll: 'Volledige Encyclopedie (8 Delen)',
    wingIhya: 'Ihya’ Ulum al-Din (4 Kwartieren)',
    wingFiqh: 'Shafi‘i Fiqh: Basit, Wasit & Wajiz (4 Delen)',
    volumesWord: 'Delen',
    chaptersWord: 'Hoofdstukken',
    volumePrefix: 'Deel',
    chapterPrefix: 'Hoofdstuk',
    searchPlaceholder: 'Zoek in delen en hoofdstukken...',
    openVolume: 'Open Deel',
    readChapter: 'Lees Hoofdstuk',
    backToBookHub: 'Alle Delen',
    backToVolume: 'Terug naar Deel',
    openScholarProfile: 'Profiel Grote Geleerden',
    openUnifiedAudio: 'Geünificeerde Audiobibliotheek',
    prevChapter: 'Vorig Hoofdstuk',
    nextChapter: 'Volgend Hoofdstuk',
    quranEvidenceHeading: 'Bewijzen uit de Heilige Koran',
    hadithEvidenceHeading: 'Bewijs uit de Authentieke Soenna',
    rulingsHeading: 'Belangrijkste Fiqh-Regels',
    sourceVerificationHeading: 'Bronvermelding & Al-Azhar Verificatie',
    openInMushaf: 'Open in Mushaf',
    copyText: 'Kopiëren',
    copied: 'Gekopieerd',
    exportRowLabel: 'Exporteer:',
    exportImage: 'PNG-kaart',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    audioHint: 'Volledige audiolezing met Koranrecitatie door Sheikh Jibril en uitleg.',
    bookmarkBtn: 'Opslaan',
    bookmarkedBtn: 'Opgeslagen',
    markRead: 'Markeer gelezen',
    markedRead: 'Gelezen',
    noResults: 'Geen hoofdstukken gevonden.',
    resetSearch: 'Toon alle delen',
    showArabicOriginal: 'Toon Arabisch origineel',
    hideArabicOriginal: 'Verberg Arabisch',
  },
  de: {
    bookTitleUmm: '„Kitab al-Umm“ — Grundlagen-Enzyklopädie von Imam al-Schafi‘i',
    bookSubUmm:
      'Das 8-bändige Werk (24 Kapitel) von Imam al-Schafi‘i (gest. 204 n. H.), belegt mit Koran, Sahih-Hadith und Al-Risalah.',
    bookBadgeUmm: 'Kitab al-Umm · 8 Bände · 24 Kapitel',
    bookTitleGhazali: '„Ihya’ Ulum al-Din“ — Imam Abu Hamid al-Ghazali',
    bookSubGhazali:
      'Vollständige 8-bändige Enzyklopädie (24 Kapitel) von Imam al-Ghazali (gest. 505 n. H.): alle vier Viertel des Ihya’ und die Schafi‘i-Fiqh-Trilogie.',
    bookBadgeGhazali: 'Ghazali-Enzyklopädie · 8 Bände · 24 Kapitel',
    wingAll: 'Gesamte Enzyklopädie (8 Bände)',
    wingIhya: 'Ihya’ Ulum al-Din (4 Viertel)',
    wingFiqh: 'Schafi‘i-Fiqh: Basit, Wasit & Wajiz (4 Bände)',
    volumesWord: 'Bände',
    chaptersWord: 'Kapitel',
    volumePrefix: 'Band',
    chapterPrefix: 'Kapitel',
    searchPlaceholder: 'Bände, Kapitel & Urteile durchsuchen...',
    openVolume: 'Band öffnen',
    readChapter: 'Kapitel lesen',
    backToBookHub: 'Alle Bände',
    backToVolume: 'Zurück zum Band',
    openScholarProfile: 'Gelehrtenprofil öffnen',
    openUnifiedAudio: 'Einheitliche Audiobibliothek',
    prevChapter: 'Vorheriges Kapitel',
    nextChapter: 'Nächstes Kapitel',
    quranEvidenceHeading: 'Belege aus dem Heiligen Koran',
    hadithEvidenceHeading: 'Beleg aus der authentischen Sunna',
    rulingsHeading: 'Zentrale Rechtsregeln & Lehren',
    sourceVerificationHeading: 'Quellennachweis & Al-Azhar-Prüfung',
    openInMushaf: 'Im Mushaf öffnen',
    copyText: 'Kopieren',
    copied: 'Kopiert',
    exportRowLabel: 'Export:',
    exportImage: 'PNG-Karte',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    audioHint: 'Vollständige Audiolesung mit Koranrezitation von Scheich Jibril und Erklärung.',
    bookmarkBtn: 'Merken',
    bookmarkedBtn: 'Gespeichert',
    markRead: 'Als gelesen markieren',
    markedRead: 'Gelesen',
    noResults: 'Keine passenden Kapitel gefunden.',
    resetSearch: 'Alle Bände anzeigen',
    showArabicOriginal: 'Arabisches Original anzeigen',
    hideArabicOriginal: 'Arabisch ausblenden',
  },
  tr: {
    bookTitleUmm: '«Kitâbü’l-Ümm» — İmam Şâfiî’nin Temel Fıkıh Ansiklopedisi',
    bookSubUmm:
      'İmam Muhammed b. İdrîs eş-Şâfiî’nin (ö. 204) 8 cilt ve 24 bölümden oluşan, Kur’an, sahih hadisler ve er-Risâle usulüyle tahkik edilmiş dev fıkıh külliyatı.',
    bookBadgeUmm: 'Kitâbü’l-Ümm · 8 Cilt · 24 Bölüm',
    bookTitleGhazali: '«İhyâu Ulûmi’d-Dîn» — İmam Ebû Hâmid el-Gazzâlî',
    bookSubGhazali:
      'Hüccetü’l-İslâm İmam Gazzâlî’nin (ö. 505) 8 cilt ve 24 bölümlük külliyatı: Hâfız Irâkî tahriçli 4 İhyâ bölümü ve Şâfiî fıkıh üçlemesi ile el-Mustasfâ.',
    bookBadgeGhazali: 'Gazzâlî Külliyatı · 8 Cilt · 24 Bölüm',
    wingAll: 'Tam Külliyat (8 Cilt)',
    wingIhya: 'İhyâu Ulûmi’d-Dîn (4 Bölüm)',
    wingFiqh: 'Şâfiî Fıkhı: el-Basît, el-Vasît, el-Vecîz (4 Cilt)',
    volumesWord: 'Cilt',
    chaptersWord: 'Bölüm',
    volumePrefix: 'Cilt',
    chapterPrefix: 'Bölüm',
    searchPlaceholder: 'Cilt, bölüm ve hükümlerde ara...',
    openVolume: 'Cildi Aç',
    readChapter: 'Bölümü Oku',
    backToBookHub: 'Tüm Ciltler',
    backToVolume: 'Cilde Dön',
    openScholarProfile: 'Büyük Âlimler Profili',
    openUnifiedAudio: 'Birleşik Sesli Kütüphane',
    prevChapter: 'Önceki Bölüm',
    nextChapter: 'Sonraki Bölüm',
    quranEvidenceHeading: 'Kur’ân-ı Kerîm Delilleri',
    hadithEvidenceHeading: 'Sahih Sünnet Delili',
    rulingsHeading: 'Temel Fıkıh Kaide ve Hükümleri',
    sourceVerificationHeading: 'Kaynak ve El-Ezher Tahkiki',
    openInMushaf: 'Mushaf’ta Aç',
    copyText: 'Kopyala',
    copied: 'Kopyalandı',
    exportRowLabel: 'Dışa Aktar:',
    exportImage: 'PNG Kart',
    exportPdf: 'PDF',
    openStudio: 'Stüdyo',
    audioHint: 'Şeyh Cibrîl’in Kur’an tilavetiyle birlikte tam sesli anlatım.',
    bookmarkBtn: 'Kaydet',
    bookmarkedBtn: 'Kaydedildi',
    markRead: 'Okundu İşaretle',
    markedRead: 'Okundu',
    noResults: 'Eşleşen bölüm bulunamadı.',
    resetSearch: 'Tüm Ciltleri Göster',
    showArabicOriginal: 'Arapça Aslını Göster',
    hideArabicOriginal: 'Arapçayı Gizle',
  },
  id: {
    bookTitleUmm: '“Kitab Al-Umm” — Ensiklopedia Fikih Induk Imam Asy-Syafi‘i',
    bookSubUmm:
      'Karya monumental 8 jilid dan 24 bab Imam Muhammad bin Idris Asy-Syafi‘i (w. 204 H), dilengkapi dalil Al-Qur’an, hadis sahih, dan kaidah Ar-Risalah.',
    bookBadgeUmm: 'Kitab Al-Umm · 8 Jilid · 24 Bab',
    bookTitleGhazali: '“Ihya’ Ulumuddin” — Imam Abu Hamid Al-Ghazali',
    bookSubGhazali:
      'Ensiklopedia lengkap 8 jilid dan 24 bab Hujjatul Islam Abu Hamid Al-Ghazali (w. 505 H): empat seperempat Ihya’ bertakhrij Al-Hafizh Al-Iraqi beserta trilogi fikih Syafi‘i & Al-Mustashfa.',
    bookBadgeGhazali: 'Ensiklopedia Al-Ghazali · 8 Jilid · 24 Bab',
    wingAll: 'Ensiklopedia Lengkap (8 Jilid)',
    wingIhya: 'Ihya’ Ulumuddin (4 Rubu‘)',
    wingFiqh: 'Fikih Syafi‘i: Basith, Wasith & Wajiz (4 Jilid)',
    volumesWord: 'Jilid',
    chaptersWord: 'Bab',
    volumePrefix: 'Jilid',
    chapterPrefix: 'Bab',
    searchPlaceholder: 'Cari jilid, bab & hukum fikih...',
    openVolume: 'Buka Jilid',
    readChapter: 'Baca Bab Lengkap',
    backToBookHub: 'Daftar Jilid',
    backToVolume: 'Kembali ke Jilid',
    openScholarProfile: 'Profil Ulama Besar',
    openUnifiedAudio: 'Perpustakaan Audio Terpadu',
    prevChapter: 'Bab Sebelumnya',
    nextChapter: 'Bab Berikutnya',
    quranEvidenceHeading: 'Dalil Al-Qur’an Al-Karim',
    hadithEvidenceHeading: 'Dalil Sunnah Nabawiyah Sahih',
    rulingsHeading: 'Kaidah & Hukum Fikih Utama',
    sourceVerificationHeading: 'Rujukan Primer & Verifikasi Al-Azhar',
    openInMushaf: 'Buka di Mushaf',
    copyText: 'Salin Bab',
    copied: 'Tersalin',
    exportRowLabel: 'Ekspor:',
    exportImage: 'Kartu PNG',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    audioHint: 'Bacaan audio lengkap memadukan tilawah Syekh Jibril dengan penjelasan ilmiah.',
    bookmarkBtn: 'Simpan',
    bookmarkedBtn: 'Tersimpan',
    markRead: 'Tandai Dibaca',
    markedRead: 'Sudah Dibaca',
    noResults: 'Tidak ada bab yang cocok.',
    resetSearch: 'Tampilkan Semua Jilid',
    showArabicOriginal: 'Tampilkan Teks Arab Asli',
    hideArabicOriginal: 'Sembunyikan Arab',
  },
  it: {
    bookTitleUmm: '“Kitab al-Umm” — Enciclopedia di Fiqh dell’Imam al-Shafi‘i',
    bookSubUmm:
      'Opera fondativa in 8 volumi e 24 capitoli dell’Imam al-Shafi‘i (m. 204 H), verificata con Corano, Hadith autentici e Al-Risalah.',
    bookBadgeUmm: 'Kitab al-Umm · 8 Volumi · 24 Capitoli',
    bookTitleGhazali: '“Ihya’ Ulum al-Din” — Imam Abu Hamid al-Ghazali',
    bookSubGhazali:
      'Enciclopedia completa in 8 volumi e 24 capitoli di Abu Hamid al-Ghazali (m. 505 H): i quattro quarti dell’Ihya’ verificati da al-Iraqi e la trilogia di Fiqh sciafiita.',
    bookBadgeGhazali: 'Enciclopedia di al-Ghazali · 8 Volumi · 24 Capitoli',
    wingAll: 'Enciclopedia Completa (8 Volumi)',
    wingIhya: 'Ihya’ Ulum al-Din (4 Quarti)',
    wingFiqh: 'Fiqh Sciafiita: Basit, Wasit e Wajiz (4 Volumi)',
    volumesWord: 'Volumi',
    chaptersWord: 'Capitoli',
    volumePrefix: 'Volume',
    chapterPrefix: 'Capitolo',
    searchPlaceholder: 'Cerca volumi, capitoli e norme...',
    openVolume: 'Apri Volume',
    readChapter: 'Leggi Capitolo',
    backToBookHub: 'Tutti i Volumi',
    backToVolume: 'Torna al Volume',
    openScholarProfile: 'Profilo Grandi Sapienti',
    openUnifiedAudio: 'Biblioteca Audio Unificata',
    prevChapter: 'Capitolo Precedente',
    nextChapter: 'Capitolo Successivo',
    quranEvidenceHeading: 'Prove dal Sacro Corano',
    hadithEvidenceHeading: 'Prova dalla Sunna Autentica',
    rulingsHeading: 'Regole e Insegnamenti Giuridici',
    sourceVerificationHeading: 'Fonte e Verifica di Al-Azhar',
    openInMushaf: 'Apri nel Mushaf',
    copyText: 'Copia',
    copied: 'Copiato',
    exportRowLabel: 'Esporta:',
    exportImage: 'Scheda PNG',
    exportPdf: 'PDF',
    openStudio: 'Studio',
    audioHint: 'Lettura audio completa con recitazione coranica dello Sceicco Jibril e narrazione.',
    bookmarkBtn: 'Salva',
    bookmarkedBtn: 'Salvato',
    markRead: 'Segna come letto',
    markedRead: 'Letto',
    noResults: 'Nessun capitolo trovato.',
    resetSearch: 'Mostra tutti i volumi',
    showArabicOriginal: 'Mostra originale arabo',
    hideArabicOriginal: 'Nascondi arabo',
  },
};
