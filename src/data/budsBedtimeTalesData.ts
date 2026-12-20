import type { AppLocale } from '../i18n/languages';
import { BEDTIME_TALES_PART1_TREEHOUSE } from './budsBedtimeTalesPart1';
import { BEDTIME_TALES_PART2_NATURE } from './budsBedtimeTalesPart2';
import { BEDTIME_TALES_PART3_RADIO_DRAMA } from './budsBedtimeTalesPart3';
import { BEDTIME_TALES_PART4_HERITAGE } from './budsBedtimeTalesPart4';

/**
 * Compressed WebP brand artwork & Pixar-style storybook illustrations (stored in /public/assets/buds/)
 * Total size kept ultra-light (~25KB–131KB each) for instant mobile loading!
 */
export const ALZAHID_BUDS_HERO_URL = '/assets/buds/alzahid_buds_hero_6kids.webp';
export const GRANDPA_PORTRAIT_URL = '/assets/buds/grandpa_alzahid_avatar.webp';
export const GRANDPA_HEAD_ICON_URL = '/assets/buds/grandpa_hussam_icon.webp';

export type BedtimeIllustrationKey =
  | 'lantern_circle'
  | 'treehouse_library'
  | 'ant_valley'
  | 'honeybee_garden'
  | 'desert_stars'
  | 'courtyard_bakery';

export const BEDTIME_ILLUSTRATIONS: Record<BedtimeIllustrationKey, string> = {
  lantern_circle: '/assets/buds/bedtime_lantern_circle.webp',
  treehouse_library: '/assets/buds/bedtime_treehouse_library.webp',
  ant_valley: '/assets/buds/bedtime_ant_valley.webp',
  honeybee_garden: '/assets/buds/bedtime_honeybee_garden.webp',
  desert_stars: '/assets/buds/bedtime_desert_stars.webp',
  courtyard_bakery: '/assets/buds/bedtime_courtyard_bakery.webp',
};

export type BedtimeCategory =
  | 'all'
  | 'treehouse'
  | 'nature'
  | 'radio_drama'
  | 'heritage_illustrated';

export interface BedtimeStoryChapter {
  chapterTitleAr: string;
  chapterTitleEn: string;
  textAr: string;
  textEn: string;
  /** Optional custom human voice recording URL (MP3/WebM/OGG) played directly when present */
  humanAudioUrl?: string;
}

export interface BedtimeTaleItem {
  id: string;
  order: number;
  category: Exclude<BedtimeCategory, 'all'>;
  durationMin: number;
  illustrationKey: BedtimeIllustrationKey;
  valueBadgeAr: string;
  valueBadgeEn: string;
  title: Record<AppLocale, string>;
  teaserAr: string;
  teaserEn: string;
  /** Full 5-chapter dramatic story arc: Setup -> Adventure -> Conflict -> Resolution -> Warm Ending */
  chapters: BedtimeStoryChapter[];
  /** Warm, non-lecturing reflection question whispered before sleep */
  grandpaQuestionAr: string;
  grandpaQuestionEn: string;
  /** Gentle heartfelt takeaway discovered through the story */
  heartSparkAr: string;
  heartSparkEn: string;
  /** Optional sequential link to the next story in the 36-tale Grandpa Hussam series */
  nextStoryId?: string;
  nextStoryLabelAr?: string;
  nextStoryLabelEn?: string;
  keywords: string[];
}

export interface BedtimeUiCopy {
  kicker: string;
  heading: string;
  subtitle: string;
  resumeTitle: string;
  resumeBtn: string;
  resumeChapterPrefix: string;
  catAll: string;
  catTreehouse: string;
  catNature: string;
  catRadioDrama: string;
  catHeritage: string;
  searchPlaceholder: string;
  listenedCount: string;
  chaptersCountSuffix: string;
  openTaleBtn: string;
  backToTales: string;
  chapterLabel: string;
  prevChapter: string;
  nextChapter: string;
  listenFullTale: string;
  listenChapter: string;
  grandpaQuestionHeading: string;
  heartSparkHeading: string;
  markFinishedBtn: string;
  finishedBadge: string;
  certificateBtn: string;
  pageLabel: string;
  noResults: string;
  minSuffix: string;
}

export const BEDTIME_UI_9: Record<AppLocale, BedtimeUiCopy> = {
  ar: {
    kicker: 'عالم الحكايات · براعم الزاهد',
    heading: 'عالم الحكايات',
    subtitle: 'حواديت مصوّرة دافئة مع جدو حسام الزاهد وأحفاده الستة — اقرأ واستمع وقلّب الصفحات!',
    resumeTitle: 'أكمل حكايتك من حيث توقفت',
    resumeBtn: 'استكمل القراءة والاستماع',
    resumeChapterPrefix: 'ص',
    catAll: 'كل الحكايات',
    catTreehouse: 'بيت الشجرة',
    catNature: 'أصدقاء الغابة',
    catRadioDrama: 'ليالي الفانوس',
    catHeritage: 'كنوز الحكايات',
    searchPlaceholder: 'ابحث عن حكاية أو شخصية...',
    listenedCount: 'حكايات مكتملة',
    chaptersCountSuffix: 'صفحات مصوّرة',
    openTaleBtn: 'افتح الحدوتة المصوّرة',
    backToTales: 'العودة لعالم الحكايات',
    chapterLabel: 'ص',
    prevChapter: 'السابق',
    nextChapter: 'التالي',
    listenFullTale: 'استمع للحدوتة كاملة',
    listenChapter: 'استمع لهذه الصفحة',
    grandpaQuestionHeading: 'همسة جدو حسام الزاهد بعد الحدوتة',
    heartSparkHeading: 'المعنى الجميل في قلب الحدوتة',
    markFinishedBtn: 'أتممتُ الحدوتة (+٢ ★)',
    finishedBadge: 'أتممت هذه الحدوتة ★',
    certificateBtn: 'شهادة بطل براعم الزاهد',
    pageLabel: 'صفحة',
    noResults: 'لا توجد حكاية تطابق هذا البحث، جرّب كلمة أخرى.',
    minSuffix: 'دقائق',
  },
  en: {
    kicker: 'World of Tales',
    heading: 'World of Tales',
    subtitle: 'Pick a tale, flip the pages, and listen!',
    resumeTitle: 'Continue where you left off',
    resumeBtn: 'Resume Story',
    resumeChapterPrefix: 'p.',
    catAll: 'All Tales',
    catTreehouse: 'Treehouse',
    catNature: 'Forest Friends',
    catRadioDrama: 'Lantern Nights',
    catHeritage: 'Story Treasures',
    searchPlaceholder: 'Search a tale...',
    listenedCount: 'Tales Completed',
    chaptersCountSuffix: 'illustrated pages',
    openTaleBtn: 'Open Illustrated Tale',
    backToTales: 'Back to World of Tales',
    chapterLabel: 'p.',
    prevChapter: 'Prev',
    nextChapter: 'Next',
    listenFullTale: 'Listen to Full Story',
    listenChapter: 'Listen to Page',
    grandpaQuestionHeading: 'Grandpa’s Warm Question',
    heartSparkHeading: 'The Warm Heart of the Story',
    markFinishedBtn: 'Finish Tale (+2 ★)',
    finishedBadge: 'Completed ★',
    certificateBtn: 'World of Tales Certificate',
    pageLabel: 'Page',
    noResults: 'No story matches your search. Try another keyword.',
    minSuffix: 'min',
  },
  es: {
    kicker: 'Mundo de Cuentos',
    heading: 'Mundo de Cuentos',
    subtitle: '¡Elige tu cuento y disfruta con imágenes y voz!',
    resumeTitle: 'Continúa donde lo dejaste',
    resumeBtn: 'Reanudar cuento',
    resumeChapterPrefix: 'p.',
    catAll: 'Todos',
    catTreehouse: 'Casa del Árbol',
    catNature: 'Amigos del Bosque',
    catRadioDrama: 'Noches de Linterna',
    catHeritage: 'Tesoros de Cuento',
    searchPlaceholder: 'Buscar cuento...',
    listenedCount: 'Completados',
    chaptersCountSuffix: 'páginas',
    openTaleBtn: 'Abrir cuento',
    backToTales: 'Volver a cuentos',
    chapterLabel: 'p.',
    prevChapter: 'Anterior',
    nextChapter: 'Siguiente',
    listenFullTale: 'Escuchar historia',
    listenChapter: 'Escuchar página',
    grandpaQuestionHeading: 'Pregunta del Abuelo',
    heartSparkHeading: 'La chispa del corazón',
    markFinishedBtn: 'Completar (+2 ★)',
    finishedBadge: 'Completado ★',
    certificateBtn: 'Certificado',
    pageLabel: 'Página',
    noResults: 'No se encontró ningún cuento.',
    minSuffix: 'min',
  },
  fr: {
    kicker: 'Monde des Contes',
    heading: 'Monde des Contes',
    subtitle: 'Choisis ton histoire et écoute-la en images !',
    resumeTitle: 'Reprenez là où vous vous êtes arrêté',
    resumeBtn: 'Reprendre l’histoire',
    resumeChapterPrefix: 'p.',
    catAll: 'Tous les contes',
    catTreehouse: 'La Cabane',
    catNature: 'Amis de la Forêt',
    catRadioDrama: 'Nuits Lanterne',
    catHeritage: 'Trésors de Contes',
    searchPlaceholder: 'Chercher un conte...',
    listenedCount: 'Terminées',
    chaptersCountSuffix: 'pages',
    openTaleBtn: 'Ouvrir l’histoire',
    backToTales: 'Retour aux histoires',
    chapterLabel: 'p.',
    prevChapter: 'Précédente',
    nextChapter: 'Suivante',
    listenFullTale: 'Écouter tout le conte',
    listenChapter: 'Écouter cette page',
    grandpaQuestionHeading: 'Question douce du soir',
    heartSparkHeading: 'Le cœur de l’histoire',
    markFinishedBtn: 'Terminer (+2 ★)',
    finishedBadge: 'Terminé ★',
    certificateBtn: 'Certificat',
    pageLabel: 'Page',
    noResults: 'Aucune histoire trouvée.',
    minSuffix: 'min',
  },
  nl: {
    kicker: 'Verhalenwereld',
    heading: 'Verhalenwereld',
    subtitle: 'Kies een verhaal en luister mee met plaatjes!',
    resumeTitle: 'Ga verder waar je gebleven was',
    resumeBtn: 'Verder lezen',
    resumeChapterPrefix: 'p.',
    catAll: 'Alle verhalen',
    catTreehouse: 'Boomhut',
    catNature: 'Bosvriendjes',
    catRadioDrama: 'Lantaarnavonden',
    catHeritage: 'Verhalenschatten',
    searchPlaceholder: 'Zoek een verhaal...',
    listenedCount: 'Voltooid',
    chaptersCountSuffix: 'pagina’s',
    openTaleBtn: 'Open verhaal',
    backToTales: 'Terug naar verhalen',
    chapterLabel: 'p.',
    prevChapter: 'Vorige',
    nextChapter: 'Volgende',
    listenFullTale: 'Luister volledig verhaal',
    listenChapter: 'Luister pagina',
    grandpaQuestionHeading: 'Bedtijdvraag van Opa',
    heartSparkHeading: 'Het hart van het verhaal',
    markFinishedBtn: 'Voltooien (+2 ★)',
    finishedBadge: 'Voltooid ★',
    certificateBtn: 'Certificaat',
    pageLabel: 'Pagina',
    noResults: 'Geen verhaal gevonden.',
    minSuffix: 'min',
  },
  de: {
    kicker: 'Geschichtenwelt',
    heading: 'Geschichtenwelt',
    subtitle: 'Wähle eine Geschichte zum Lesen und Zuhören!',
    resumeTitle: 'Dort weitermachen, wo du aufgehört hast',
    resumeBtn: 'Weiterhören',
    resumeChapterPrefix: 'S.',
    catAll: 'Alle Geschichten',
    catTreehouse: 'Baumhaus',
    catNature: 'Waldfreunde',
    catRadioDrama: 'Laternennächte',
    catHeritage: 'Märchenschätze',
    searchPlaceholder: 'Geschichte suchen...',
    listenedCount: 'Abgeschlossen',
    chaptersCountSuffix: 'Seiten',
    openTaleBtn: 'Geschichte öffnen',
    backToTales: 'Zurück',
    chapterLabel: 'S.',
    prevChapter: 'Zurück',
    nextChapter: 'Weiter',
    listenFullTale: 'Ganze Geschichte hören',
    listenChapter: 'Seite hören',
    grandpaQuestionHeading: 'Opas Gute-Nacht-Frage',
    heartSparkHeading: 'Das Herz der Geschichte',
    markFinishedBtn: 'Abschließen (+2 ★)',
    finishedBadge: 'Abgeschlossen ★',
    certificateBtn: 'Urkunde',
    pageLabel: 'Seite',
    noResults: 'Keine Geschichte gefunden.',
    minSuffix: 'Min',
  },
  tr: {
    kicker: 'Masal Dünyası',
    heading: 'Masal Dünyası',
    subtitle: 'Masalını seç, resimlerle oku ve dinle!',
    resumeTitle: 'Kaldığın yerden devam et',
    resumeBtn: 'Hikayeye Devam Et',
    resumeChapterPrefix: 's.',
    catAll: 'Tüm Masallar',
    catTreehouse: 'Ağaç Ev',
    catNature: 'Orman Dostları',
    catRadioDrama: 'Fener Geceleri',
    catHeritage: 'Masal Hazinesi',
    searchPlaceholder: 'Masal ara...',
    listenedCount: 'Tamamlanan',
    chaptersCountSuffix: 'resimli sayfa',
    openTaleBtn: 'Masalı Aç',
    backToTales: 'Tüm Masallara Dön',
    chapterLabel: 's.',
    prevChapter: 'Önceki',
    nextChapter: 'Sonraki',
    listenFullTale: 'Tüm Masalı Dinle',
    listenChapter: 'Sayfayı Dinle',
    grandpaQuestionHeading: 'Dedenin Uyku Sorusu',
    heartSparkHeading: 'Hikayenin Güzel Özü',
    markFinishedBtn: 'Tamamladım (+2 ★)',
    finishedBadge: 'Tamamlandı ★',
    certificateBtn: 'Sertifika',
    pageLabel: 'Sayfa',
    noResults: 'Aramaya uygun masal bulunamadı.',
    minSuffix: 'dk',
  },
  id: {
    kicker: 'Dunia Kisah',
    heading: 'Dunia Kisah',
    subtitle: 'Pilih ceritamu, baca dan dengarkan bersama!',
    resumeTitle: 'Lanjutkan dari tempat terakhir',
    resumeBtn: 'Lanjutkan Cerita',
    resumeChapterPrefix: 'hal.',
    catAll: 'Semua Kisah',
    catTreehouse: 'Rumah Pohon',
    catNature: 'Sahabat Hutan',
    catRadioDrama: 'Malam Lentera',
    catHeritage: 'Harta Kisah',
    searchPlaceholder: 'Cari kisah...',
    listenedCount: 'Selesai',
    chaptersCountSuffix: 'halaman bergambar',
    openTaleBtn: 'Buka Kisah',
    backToTales: 'Kembali ke Daftar',
    chapterLabel: 'hal.',
    prevChapter: 'Sebelumnya',
    nextChapter: 'Berikutnya',
    listenFullTale: 'Dengar Cerita Penuh',
    listenChapter: 'Dengar Halaman Ini',
    grandpaQuestionHeading: 'Pertanyaan Hangat Kakek',
    heartSparkHeading: 'Makna Indah Cerita',
    markFinishedBtn: 'Selesai (+2 ★)',
    finishedBadge: 'Selesai ★',
    certificateBtn: 'Sertifikat',
    pageLabel: 'Halaman',
    noResults: 'Tidak ada cerita yang cocok.',
    minSuffix: 'mnt',
  },
  it: {
    kicker: 'Mondo delle Fiabe',
    heading: 'Mondo delle Fiabe',
    subtitle: 'Scegli una storia, sfoglia e ascolta!',
    resumeTitle: 'Riprendi da dove hai lasciato',
    resumeBtn: 'Riprendi storia',
    resumeChapterPrefix: 'p.',
    catAll: 'Tutte le fiabe',
    catTreehouse: 'Casa sull’Albero',
    catNature: 'Amici del Bosco',
    catRadioDrama: 'Notti Lanterna',
    catHeritage: 'Tesori di Fiabe',
    searchPlaceholder: 'Cerca una fiaba...',
    listenedCount: 'Completate',
    chaptersCountSuffix: 'pagine',
    openTaleBtn: 'Apri racconto',
    backToTales: 'Torna alle storie',
    chapterLabel: 'p.',
    prevChapter: 'Precedente',
    nextChapter: 'Successiva',
    listenFullTale: 'Ascolta tutta la storia',
    listenChapter: 'Ascolta pagina',
    grandpaQuestionHeading: 'Domanda della Buonanotte',
    heartSparkHeading: 'Il cuore della storia',
    markFinishedBtn: 'Completa (+2 ★)',
    finishedBadge: 'Completata ★',
    certificateBtn: 'Certificato',
    pageLabel: 'Pagina',
    noResults: 'Nessuna storia trovata.',
    minSuffix: 'min',
  },
};

export const BEDTIME_TALES: BedtimeTaleItem[] = [
  ...BEDTIME_TALES_PART1_TREEHOUSE,
  ...BEDTIME_TALES_PART2_NATURE,
  ...BEDTIME_TALES_PART3_RADIO_DRAMA,
  ...BEDTIME_TALES_PART4_HERITAGE,
];
