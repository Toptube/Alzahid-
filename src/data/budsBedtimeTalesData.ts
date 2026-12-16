import type { AppLocale } from '../i18n/languages';
import { BEDTIME_TALES_PART1_TREEHOUSE } from './budsBedtimeTalesPart1';
import { BEDTIME_TALES_PART2_NATURE } from './budsBedtimeTalesPart2';
import { BEDTIME_TALES_PART3_RADIO_DRAMA } from './budsBedtimeTalesPart3';
import { BEDTIME_TALES_PART4_HERITAGE } from './budsBedtimeTalesPart4';

/**
 * Compressed WebP brand artwork & Pixar-style storybook illustrations (stored in /public/assets/buds/)
 * Total size kept ultra-light (~25KB–131KB each) for instant mobile loading!
 */
export const ALZAHID_BUDS_HERO_URL = '/assets/buds/alzahid_buds_hero.webp';
export const GRANDPA_PORTRAIT_URL = '/assets/buds/grandpa_alzahid_avatar.webp';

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
    kicker: 'عالم الحكايات',
    heading: 'عالم الحكايات',
    subtitle: 'اختر حكايتك… واقرأ واستمع بالصور!',
    resumeTitle: 'أكمل حكايتك من حيث توقفت',
    resumeBtn: 'استكمل القراءة والاستماع',
    resumeChapterPrefix: 'الفصل',
    catAll: 'كل الحكايات',
    catTreehouse: 'حكايات بيت الشجرة',
    catNature: 'مغامرات الطبيعة والغابة',
    catRadioDrama: 'حواديت الإذاعة الدافئة',
    catHeritage: 'موسوعة التراث المصوّرة',
    searchPlaceholder: 'ابحث عن حكاية... مثل: الفانوس، النملة، النحلة، بائعة اللبن، السحابة، الصدق...',
    listenedCount: 'حكايات مكتملة',
    chaptersCountSuffix: 'فصول مصوّرة',
    openTaleBtn: 'افتح الحكاية المصوّرة',
    backToTales: 'العودة لعالم الحكايات',
    chapterLabel: 'فصل',
    prevChapter: 'الفصل السابق',
    nextChapter: 'الفصل التالي',
    listenFullTale: 'استمع للحكاية كاملة',
    listenChapter: 'استمع لهذا الفصل',
    grandpaQuestionHeading: 'همسة الجدّ الحكيم بعد الحكاية',
    heartSparkHeading: 'المعنى الجميل في قلب الحكاية',
    markFinishedBtn: 'أتممتُ الحكاية (+٢ ★)',
    finishedBadge: 'أتممت هذه الحكاية ★',
    certificateBtn: 'شهادة بطل الحكايات',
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
    resumeChapterPrefix: 'Chapter',
    catAll: 'All Tales',
    catTreehouse: 'Treehouse Stories',
    catNature: 'Nature & Forest Tales',
    catRadioDrama: 'Warm Radio-Style Tales',
    catHeritage: 'Illustrated Heritage',
    searchPlaceholder: 'Search a story... lantern, ant, bee, milk seller, cloud, honesty...',
    listenedCount: 'Tales Completed',
    chaptersCountSuffix: 'illustrated chapters',
    openTaleBtn: 'Open Illustrated Tale',
    backToTales: 'Back to World of Tales',
    chapterLabel: 'Chapter',
    prevChapter: 'Previous Chapter',
    nextChapter: 'Next Chapter',
    listenFullTale: 'Listen to Full Story',
    listenChapter: 'Listen to Chapter',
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
    resumeChapterPrefix: 'Capítulo',
    catAll: 'Todos',
    catTreehouse: 'Casa del Árbol',
    catNature: 'Naturaleza y Bosque',
    catRadioDrama: 'Relatos Cálidos',
    catHeritage: 'Tesoro Ilustrado',
    searchPlaceholder: 'Buscar cuento: linterna, hormiga, abeja, honestidad...',
    listenedCount: 'Completados',
    chaptersCountSuffix: 'capítulos',
    openTaleBtn: 'Abrir cuento',
    backToTales: 'Volver a cuentos',
    chapterLabel: 'Capítulo',
    prevChapter: 'Anterior',
    nextChapter: 'Siguiente',
    listenFullTale: 'Escuchar historia',
    listenChapter: 'Escuchar capítulo',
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
    resumeChapterPrefix: 'Chapitre',
    catAll: 'Toutes',
    catTreehouse: 'Cabane dans l’Arbre',
    catNature: 'Nature et Forêt',
    catRadioDrama: 'Contes Chaleureux',
    catHeritage: 'Trésors Illustrés',
    searchPlaceholder: 'Rechercher : lanterne, fourmi, abeille, honnêteté...',
    listenedCount: 'Terminées',
    chaptersCountSuffix: 'chapitres',
    openTaleBtn: 'Ouvrir l’histoire',
    backToTales: 'Retour aux histoires',
    chapterLabel: 'Chapitre',
    prevChapter: 'Précédent',
    nextChapter: 'Suivant',
    listenFullTale: 'Écouter tout le conte',
    listenChapter: 'Écouter ce chapitre',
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
    resumeChapterPrefix: 'Hoofdstuk',
    catAll: 'Alle verhalen',
    catTreehouse: 'Boomhutverhalen',
    catNature: 'Natuur & Bos',
    catRadioDrama: 'Warme Luisterverhalen',
    catHeritage: 'Erfgoed Prentenboeken',
    searchPlaceholder: 'Zoek verhaal: lantaarn, mier, bij, eerlijkheid...',
    listenedCount: 'Voltooid',
    chaptersCountSuffix: 'hoofdstukken',
    openTaleBtn: 'Open verhaal',
    backToTales: 'Terug naar verhalen',
    chapterLabel: 'Hoofdstuk',
    prevChapter: 'Vorige',
    nextChapter: 'Volgende',
    listenFullTale: 'Luister volledig verhaal',
    listenChapter: 'Luister hoofdstuk',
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
    resumeChapterPrefix: 'Kapitel',
    catAll: 'Alle Geschichten',
    catTreehouse: 'Baumhaus-Geschichten',
    catNature: 'Natur & Wald',
    catRadioDrama: 'Warme Hörgeschichten',
    catHeritage: 'Illustrierte Schätze',
    searchPlaceholder: 'Suchen: Laterne, Ameise, Biene, Ehrlichkeit...',
    listenedCount: 'Abgeschlossen',
    chaptersCountSuffix: 'Kapitel',
    openTaleBtn: 'Geschichte öffnen',
    backToTales: 'Zurück',
    chapterLabel: 'Kapitel',
    prevChapter: 'Zurück',
    nextChapter: 'Weiter',
    listenFullTale: 'Ganze Geschichte hören',
    listenChapter: 'Kapitel hören',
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
    resumeChapterPrefix: 'Bölüm',
    catAll: 'Tüm Masallar',
    catTreehouse: 'Ağaç Ev Hikayeleri',
    catNature: 'Doğa ve Orman',
    catRadioDrama: 'Sıcak Dinleti Masalları',
    catHeritage: 'Resimli Miras Hazinesi',
    searchPlaceholder: 'Masal ara: fener, karınca, arı, dürüstlük...',
    listenedCount: 'Tamamlanan',
    chaptersCountSuffix: 'resimli bölüm',
    openTaleBtn: 'Masalı Aç',
    backToTales: 'Tüm Masallara Dön',
    chapterLabel: 'Bölüm',
    prevChapter: 'Önceki',
    nextChapter: 'Sonraki',
    listenFullTale: 'Tüm Masalı Dinle',
    listenChapter: 'Bölümü Dinle',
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
    resumeChapterPrefix: 'Bab',
    catAll: 'Semua Kisah',
    catTreehouse: 'Kisah Rumah Pohon',
    catNature: 'Petualangan Alam',
    catRadioDrama: 'Dongeng Hangat',
    catHeritage: 'Khazanah Bergambar',
    searchPlaceholder: 'Cari kisah: lentera, semut, lebah, kejujuran...',
    listenedCount: 'Selesai',
    chaptersCountSuffix: 'bab bergambar',
    openTaleBtn: 'Buka Kisah',
    backToTales: 'Kembali ke Daftar',
    chapterLabel: 'Bab',
    prevChapter: 'Sebelumnya',
    nextChapter: 'Berikutnya',
    listenFullTale: 'Dengar Cerita Penuh',
    listenChapter: 'Dengar Bab Ini',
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
    resumeChapterPrefix: 'Capitolo',
    catAll: 'Tutte le storie',
    catTreehouse: 'Casa sull’Albero',
    catNature: 'Natura e Bosco',
    catRadioDrama: 'Racconti Caldi',
    catHeritage: 'Tesori Illustrati',
    searchPlaceholder: 'Cerca: lanterna, formica, ape, onestà...',
    listenedCount: 'Completate',
    chaptersCountSuffix: 'capitoli',
    openTaleBtn: 'Apri racconto',
    backToTales: 'Torna alle storie',
    chapterLabel: 'Capitolo',
    prevChapter: 'Precedente',
    nextChapter: 'Successivo',
    listenFullTale: 'Ascolta tutta la storia',
    listenChapter: 'Ascolta capitolo',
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
