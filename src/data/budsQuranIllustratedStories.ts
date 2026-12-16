import type { AppLocale } from '../i18n/languages';
import { KIDS_ILLUSTRATED_QURAN_STORIES_PART2 } from './budsQuranIllustratedStoriesPart2';

export type KidsAgeBand = 'all' | '4-7' | '7-10' | '10-13';

export type ScenicSvgTheme =
  | 'luqman_olive'
  | 'garden_generosity'
  | 'musa_basket_river'
  | 'maryam_palm'
  | 'uzair_sunrise'
  | 'ukhdud_dawn';

export interface IllustratedStorySpread {
  headingAr: string;
  headingEn: string;
  textAr: string;
  textEn: string;
  calloutAr: string;
  calloutEn: string;
}

export interface IllustratedStoryQuizItem {
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
}

export interface KidsIllustratedQuranStory {
  id: string;
  order: number;
  ageGroup: Exclude<KidsAgeBand, 'all'>;
  readMinutes: number;
  title: Record<AppLocale, string>;
  taglineAr: string;
  taglineEn: string;
  /** Generated high-resolution storybook art URL or undefined when using bespoke inline SVG scenic theme */
  imageUrl?: string;
  svgTheme?: ScenicSvgTheme;
  surah: number;
  ayah: number;
  surahNameAr: string;
  surahNameEn: string;
  verseAr: string;
  verseEn: string;
  spreads: IllustratedStorySpread[];
  moralAr: string;
  moralEn: string;
  heroMissionAr: string;
  heroMissionEn: string;
  quiz: IllustratedStoryQuizItem[];
  /** Optional link to matching Ramadan cartoon episode inside Kids Quran Cinema */
  cinemaEpisodeId?: string;
  keywords: string[];
}

export interface KidsIllustratedUiCopy {
  kicker: string;
  heading: string;
  subtitle: string;
  searchPlaceholder: string;
  allAges: string;
  agePrefix: string;
  minSuffix: string;
  openBook: string;
  backToLibrary: string;
  pageLabel: string;
  prevPage: string;
  nextPage: string;
  verseHeading: string;
  moralHeading: string;
  missionHeading: string;
  quizHeading: string;
  correctFeedback: string;
  tryAgainFeedback: string;
  completedBadge: string;
  watchCartoonBtn: string;
  certificateBtn: string;
  listenSpreadBtn: string;
}

export const KIDS_ILLUSTRATED_UI_9: Record<AppLocale, KidsIllustratedUiCopy> = {
  ar: {
    kicker: 'براعم الزاهد · مكتبة قصص القرآن المصوّرة',
    heading: 'قصص القرآن المصوّرة للأطفال',
    subtitle:
      '٢٠ قصة قرآنية مصوّرة بالصفحات السهلة والرسوم الهادئة المعبّرة، مع التلاوة الصوتية للآيات، ومهمة البطل الصغير، واختبار النجوم.',
    searchPlaceholder: 'ابحث عن قصة مصوّرة: أصحاب الكهف، الفيل، النملة، الحوت، لقمان...',
    allAges: 'كل الأعمار',
    agePrefix: 'للعمر',
    minSuffix: 'دقائق',
    openBook: 'افتح القصة المصوّرة',
    backToLibrary: 'العودة لمكتبة القصص المصوّرة',
    pageLabel: 'صفحة',
    prevPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    verseHeading: 'آية القصة من القرآن الكريم',
    moralHeading: 'ماذا تعلّمنا يا بطل؟',
    missionHeading: 'مهمّة البطل الصغير اليوم',
    quizHeading: 'تحدّي النجوم السريع (+٣ نجوم)',
    correctFeedback: 'أحسنت يا بطل! إجابة رائعة وموفّقة.',
    tryAgainFeedback: 'محاولة جميلة! جرّب إجابة أخرى يا صديقي.',
    completedBadge: 'أتممت هذه القصة ✓',
    watchCartoonBtn: 'شاهد حلقة الكرتون الرمضانية',
    certificateBtn: 'اصنع شهادة بطل القصة',
    listenSpreadBtn: 'استمع للقصة والآية',
  },
  en: {
    kicker: 'Al-Zahid Buds · Illustrated Quran Picture Books',
    heading: 'Illustrated Quran Stories for Kids',
    subtitle:
      '20 interactive page-by-page picture-book Quran stories with gentle artwork, Sheikh Jibril verse recitation, daily hero missions, and star quizzes.',
    searchPlaceholder: 'Search illustrated stories: Cave, Elephant, Ant, Whale, Luqman...',
    allAges: 'All Ages',
    agePrefix: 'Ages',
    minSuffix: 'min',
    openBook: 'Open Picture Book',
    backToLibrary: 'Back to Illustrated Library',
    pageLabel: 'Page',
    prevPage: 'Previous Page',
    nextPage: 'Next Page',
    verseHeading: 'Quran Verse of the Story',
    moralHeading: 'What Did We Learn?',
    missionHeading: 'Today’s Little Hero Mission',
    quizHeading: 'Quick Star Challenge (+3 Stars)',
    correctFeedback: 'Bravo, hero! That is the right answer.',
    tryAgainFeedback: 'Great try! Pick another answer.',
    completedBadge: 'Story Completed ✓',
    watchCartoonBtn: 'Watch Ramadan Cartoon Episode',
    certificateBtn: 'Create Hero Certificate',
    listenSpreadBtn: 'Listen to Story & Verse',
  },
  es: {
    kicker: 'Al-Zahid Infantil · Libros Ilustrados del Corán',
    heading: 'Historias Ilustradas del Corán para Niños',
    subtitle:
      '20 cuentos ilustrados página por página con recitación coránica, misiones diarias y preguntas con estrellas.',
    searchPlaceholder: 'Buscar cuento ilustrado...',
    allAges: 'Todas las edades',
    agePrefix: 'Edad',
    minSuffix: 'min',
    openBook: 'Abrir libro ilustrado',
    backToLibrary: 'Volver a la biblioteca',
    pageLabel: 'Página',
    prevPage: 'Página anterior',
    nextPage: 'Página siguiente',
    verseHeading: 'Aleya del Corán',
    moralHeading: '¿Qué aprendimos?',
    missionHeading: 'Misión del Pequeño Héroe',
    quizHeading: 'Reto de Estrellas (+3)',
    correctFeedback: '¡Excelente, campeón! Respuesta correcta.',
    tryAgainFeedback: '¡Buen intento! Prueba otra opción.',
    completedBadge: 'Historia completada ✓',
    watchCartoonBtn: 'Ver episodio animado',
    certificateBtn: 'Crear certificado',
    listenSpreadBtn: 'Escuchar historia y aleya',
  },
  fr: {
    kicker: 'Jeunes Pousses · Livres Illustrés du Coran',
    heading: 'Histoires Illustrées du Coran pour Enfants',
    subtitle:
      '20 albums illustrés page par page avec récitation coranique, mission du jour et quiz étoiles.',
    searchPlaceholder: 'Rechercher une histoire illustrée...',
    allAges: 'Tous les âges',
    agePrefix: 'Âge',
    minSuffix: 'min',
    openBook: 'Ouvrir l’album',
    backToLibrary: 'Retour aux albums',
    pageLabel: 'Page',
    prevPage: 'Précédente',
    nextPage: 'Suivante',
    verseHeading: 'Verset du Coran',
    moralHeading: 'La leçon du jour',
    missionHeading: 'Mission du Petit Héros',
    quizHeading: 'Défi Étoiles (+3)',
    correctFeedback: 'Bravo champion ! Bonne réponse.',
    tryAgainFeedback: 'Bel essai ! Choisis une autre réponse.',
    completedBadge: 'Histoire terminée ✓',
    watchCartoonBtn: 'Regarder le dessin animé',
    certificateBtn: 'Créer un diplôme',
    listenSpreadBtn: 'Écouter l’histoire et le verset',
  },
  nl: {
    kicker: 'Al-Zahid Kids · Geïllustreerde Koranverhalen',
    heading: 'Geïllustreerde Koranverhalen voor Kinderen',
    subtitle:
      '20 interactieve prentenboeken met Koranrecitatie, heldenmissies en sterrenquiz.',
    searchPlaceholder: 'Zoek een prentenboek...',
    allAges: 'Alle leeftijden',
    agePrefix: 'Leeftijd',
    minSuffix: 'min',
    openBook: 'Open prentenboek',
    backToLibrary: 'Terug naar bibliotheek',
    pageLabel: 'Pagina',
    prevPage: 'Vorige',
    nextPage: 'Volgende',
    verseHeading: 'Koranvers van het verhaal',
    moralHeading: 'Wat leren we?',
    missionHeading: 'Heldenmissie van vandaag',
    quizHeading: 'Sterrenquiz (+3)',
    correctFeedback: 'Knap gedaan! Helemaal goed.',
    tryAgainFeedback: 'Goede poging! Probeer nog eens.',
    completedBadge: 'Verhaal voltooid ✓',
    watchCartoonBtn: 'Bekijk tekenfilm-aflevering',
    certificateBtn: 'Maak certificaat',
    listenSpreadBtn: 'Luister naar verhaal & vers',
  },
  de: {
    kicker: 'Al-Zahid Kinder · Illustrierte Korangeschichten',
    heading: 'Illustrierte Korangeschichten für Kinder',
    subtitle:
      '20 liebevoll gestaltete Bilderbücher mit Koranrezitation, Tagesmission und Sterne-Quiz.',
    searchPlaceholder: 'Bilderbuch suchen...',
    allAges: 'Alle Altersgruppen',
    agePrefix: 'Alter',
    minSuffix: 'Min',
    openBook: 'Bilderbuch öffnen',
    backToLibrary: 'Zurück zur Bibliothek',
    pageLabel: 'Seite',
    prevPage: 'Zurück',
    nextPage: 'Weiter',
    verseHeading: 'Koranvers der Geschichte',
    moralHeading: 'Was lernen wir daraus?',
    missionHeading: 'Mission des kleinen Helden',
    quizHeading: 'Sterne-Quiz (+3)',
    correctFeedback: 'Super gemacht! Richtige Antwort.',
    tryAgainFeedback: 'Schöner Versuch! Probiere eine andere Antwort.',
    completedBadge: 'Geschichte abgeschlossen ✓',
    watchCartoonBtn: 'Zeichentrickfolge ansehen',
    certificateBtn: 'Urkunde erstellen',
    listenSpreadBtn: 'Geschichte & Vers anhören',
  },
  tr: {
    kicker: 'Al-Zahid Çocuk · Resimli Kur’an Hikayeleri',
    heading: 'Çocuklar İçin Resimli Kur’an Hikayeleri',
    subtitle:
      '20 resimli ve sayfalı Kur’an hikayesi: sesli okuma, ayet tilaveti, günlük görev ve yıldız testi.',
    searchPlaceholder: 'Resimli hikaye ara...',
    allAges: 'Tüm Yaşlar',
    agePrefix: 'Yaş',
    minSuffix: 'dk',
    openBook: 'Resimli Kitabı Aç',
    backToLibrary: 'Kitaplığa Dön',
    pageLabel: 'Sayfa',
    prevPage: 'Önceki',
    nextPage: 'Sonraki',
    verseHeading: 'Hikayenin Ayeti',
    moralHeading: 'Neler Öğrendik?',
    missionHeading: 'Küçük Kahramanın Görevi',
    quizHeading: 'Yıldız Testi (+3)',
    correctFeedback: 'Aferin kahraman! Doğru cevap.',
    tryAgainFeedback: 'Güzel deneme! Başka bir şık seç.',
    completedBadge: 'Hikaye Tamamlandı ✓',
    watchCartoonBtn: 'Çizgi Film Bölümünü İzle',
    certificateBtn: 'Başarı Belgesi Hazırla',
    listenSpreadBtn: 'Hikayeyi ve Ayeti Dinle',
  },
  id: {
    kicker: 'Al-Zahid Cilik · Buku Cerita Al-Qur’an Bergambar',
    heading: 'Cerita Al-Qur’an Bergambar untuk Anak',
    subtitle:
      '20 buku cerita bergambar interaktif dengan tilawah Al-Qur’an, misi harian, dan kuis bintang.',
    searchPlaceholder: 'Cari cerita bergambar...',
    allAges: 'Semua Usia',
    agePrefix: 'Usia',
    minSuffix: 'mnt',
    openBook: 'Buka Buku Cerita',
    backToLibrary: 'Kembali ke Perpustakaan',
    pageLabel: 'Halaman',
    prevPage: 'Sebelumnya',
    nextPage: 'Berikutnya',
    verseHeading: 'Ayat Al-Qur’an',
    moralHeading: 'Pelajaran Hari Ini',
    missionHeading: 'Misi Pahlawan Cilik',
    quizHeading: 'Kuis Bintang (+3)',
    correctFeedback: 'Hebat! Jawabanmu benar.',
    tryAgainFeedback: 'Usaha bagus! Coba pilihan lain ya.',
    completedBadge: 'Cerita Selesai ✓',
    watchCartoonBtn: 'Tonton Kartun Ramadan',
    certificateBtn: 'Buat Sertifikat',
    listenSpreadBtn: 'Dengar Cerita & Ayat',
  },
  it: {
    kicker: 'Al-Zahid Ragazzi · Libri Illustrati del Corano',
    heading: 'Storie Illustrate del Corano per Bambini',
    subtitle:
      '20 libri illustrati pagina per pagina con recitazione coranica, missione del giorno e quiz stelline.',
    searchPlaceholder: 'Cerca storia illustrata...',
    allAges: 'Tutte le età',
    agePrefix: 'Età',
    minSuffix: 'min',
    openBook: 'Apri libro illustrato',
    backToLibrary: 'Torna alla libreria',
    pageLabel: 'Pagina',
    prevPage: 'Precedente',
    nextPage: 'Successiva',
    verseHeading: 'Versetto del Corano',
    moralHeading: 'Cosa impariamo?',
    missionHeading: 'Missione del Piccolo Eroe',
    quizHeading: 'Sfida Stelline (+3)',
    correctFeedback: 'Bravissimo! Risposta esatta.',
    tryAgainFeedback: 'Bel tentativo! Prova un’altra risposta.',
    completedBadge: 'Storia completata ✓',
    watchCartoonBtn: 'Guarda il cartone animato',
    certificateBtn: 'Crea certificato',
    listenSpreadBtn: 'Ascolta storia e versetto',
  },
};

export const KIDS_ILLUSTRATED_QURAN_STORIES: KidsIllustratedQuranStory[] = [
  {
    id: 'kids-cave-dog',
    order: 1,
    ageGroup: '7-10',
    readMinutes: 4,
    imageUrl: '/src/assets/images/buds_story_cave_1797441512481.jpg',
    title: {
      ar: 'فتية الكهف وكلبهم الوفيّ',
      en: 'The Brave Youths of the Cave & Their Loyal Dog',
      es: 'Los Jóvenes de la Cueva y su Perro Fiel',
      fr: 'Les Jeunes de la Caverne et leur Chien Fidèle',
      nl: 'De Jongeren van de Grot en hun Trouwe Hond',
      de: 'Die mutigen Jugendlichen der Höhle und ihr treuer Hund',
      tr: 'Ashab-ı Kehf ve Sadık Köpekleri Kıtmir',
      id: 'Pemuda Ashabul Kahfi & Anjing Setia',
      it: 'I Giovani della Caverna e il loro Cane Fedele',
    },
    taglineAr: 'كيف حفظ الله فتيةً شجعاناً ثلاثمائة وتسع سنوات لأنهم أحبّوا الله وحده',
    taglineEn: 'How Allah protected brave young friends for 309 years because they stood by truth',
    surah: 18,
    ayah: 10,
    surahNameAr: 'سورة الكهف',
    surahNameEn: 'Surah Al-Kahf',
    verseAr: 'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',
    verseEn: 'Our Lord, grant us from Yourself mercy and prepare for us from our affair right guidance.',
    spreads: [
      {
        headingAr: 'الصفحة ١: أصدقاء الخير والشجاعة',
        headingEn: 'Page 1: Friends of Truth and Courage',
        textAr:
          'في مدينةٍ قديمة كان الناس يعبدون الأصنام، لكن مجموعةً من الشباب الأذكياء فكّروا في السماء والنجوم والأرض وعرفوا أن خالق الكون هو الله وحده! اجتمعوا على الخير وأحبّوا الصدق ورفضوا أن يسجدوا لغير الله.',
        textEn:
          'Long ago in an ancient city, people worshipped statues. Yet a small circle of thoughtful young friends looked at the sky, sun, and mountains and realized only Allah created everything. They stayed united upon truth.',
        calloutAr: 'الصديق الصالح يعينك دائماً على حبّ الله وفعل الخير.',
        calloutEn: 'A good friend always helps you love Allah and do what is right.',
      },
      {
        headingAr: 'الصفحة ٢: اللجوء إلى الكهف الهادئ والدعاء الجميل',
        headingEn: 'Page 2: The Peaceful Mountain Cave & Prayer',
        textAr:
          'لما خافوا أن يجبرهم الملك الظالم على ترك عبادة الله، خرجوا إلى كهفٍ واسعٍ في الجبل ومعهم كلبُهم الوفيّ الذي جلس عند الباب يحرسهم، ورفعوا أيديهم يدعون الله: ﴿رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا﴾.',
        textEn:
          'When an unfair ruler threatened them, they walked peacefully to a sunlit mountain cave with their loyal dog resting by the entrance, and prayed together asking Allah for mercy and right guidance.',
        calloutAr: 'كلّما واجهت مشكلةً، ارفع يديك وادعُ الله بدعاء أهل الكهف.',
        calloutEn: 'Whenever a problem feels big, pray to Allah just as the youths of the cave did.',
      },
      {
        headingAr: 'الصفحة ٣: معجزة النوم الطويل والصحوة المدهشة',
        headingEn: 'Page 3: The Miracle Sleep & Joyful Awakening',
        textAr:
          'ألقى الله عليهم نوماً هادئاً عميقاً وحفظهم بقدرته ثلاثمائةٍ وتسع سنين! وكانت الشمس تميل عنهم بلطف حتى لا تؤذيهم. ولما استيقظوا ظنّوا أنهم ناموا يوماً واحداً، وعرف أهل المدينة أن الله قادرٌ على كل شيء وأن وعده حقٌّ!',
        textEn:
          'Allah granted them a peaceful, miraculous sleep for 309 years while gentle sunlight shifted past the cave so they stayed comfortable! When they woke, thinking it had only been a day, everyone marveled at Allah’s power.',
        calloutAr: 'من يحفظ أمر الله في قلبه، يحفظه الله ويرعاه دائماً.',
        calloutEn: 'Whoever guards Allah’s guidance in their heart, Allah guards and cares for them.',
      },
    ],
    moralAr: 'الله يحمي من يثبت على الحق، والصُحبة الصالحة أعظم كنزٍ للإنسان حتى الحيوان الوفيّ نال شرف الذكر في القرآن بصحبتهم!',
    moralEn: 'Allah protects those who stand for truth, and good companionship is a priceless treasure—even their loyal dog was honored in the Quran!',
    heroMissionAr: 'اقرأ أول ١٠ آيات من سورة الكهف يوم الجمعة، وادعُ بدعاء فتية الكهف قبل المذاكرة أو أي عمل مهم.',
    heroMissionEn: 'Recite or listen to the first 10 verses of Surah Al-Kahf on Friday and say their dua before studying.',
    quiz: [
      {
        questionAr: 'ما الحيوان الوفيّ الذي رافق فتية الكهف وجلس عند باب الكهف؟',
        questionEn: 'Which loyal animal accompanied the youths and rested at the cave entrance?',
        optionsAr: ['كلبٌ وفيّ', 'حصانٌ أبيض', 'عصفورٌ صغير'],
        optionsEn: ['A loyal dog', 'A white horse', 'A little sparrow'],
        correctIndex: 0,
      },
      {
        questionAr: 'كم سنةً قمريةً حفظ الله فيها أصحاب الكهف؟',
        questionEn: 'For how many lunar years did Allah protect the Companions of the Cave?',
        optionsAr: ['١٠ سنوات', '٣٠٩ سنوات', '٥٠ سنة'],
        optionsEn: ['10 years', '309 years', '50 years'],
        correctIndex: 1,
      },
    ],
    cinemaEpisodeId: 'animal-08-cave-dog',
    keywords: ['أصحاب الكهف', 'كلب أهل الكهف', 'سورة الكهف', 'قصص مصورة', 'cave', 'dog'],
  },
  {
    id: 'kids-elephant-birds',
    order: 2,
    ageGroup: '4-7',
    readMinutes: 3,
    imageUrl: '/src/assets/images/buds_story_elephant_1797441511827.jpg',
    title: {
      ar: 'أصحاب الفيل والطير الأبابيل وحماية الكعبة',
      en: 'The Army of the Elephant & the Protective Birds of Makkah',
      es: 'Los Compañeros del Elefante y las Aves Protectoras',
      fr: 'Les Gens de l’Éléphant et les Oiseaux Protecteurs',
      nl: 'Het Leger van de Olifant en de Beschermende Vogels',
      de: 'Das Heer des Elefanten und die schützenden Vögel',
      tr: 'Fil Vakası ve Kâbe’yi Koruyan Ebabil Kuşları',
      id: 'Pasukan Gajah & Burung Ababil Penjaga Ka’bah',
      it: 'L’Esercito dell’Elefante e gli Uccelli Protettori',
    },
    taglineAr: 'كيف حمى الله بيته الحرام بطيورٍ صغيرة قبل ميلاد نبينا محمد ﷺ بأسابيع',
    taglineEn: 'How Allah protected the sacred Ka’bah with small birds weeks before the Prophet ﷺ was born',
    surah: 105,
    ayah: 1,
    surahNameAr: 'سورة الفيل',
    surahNameEn: 'Surah Al-Fil',
    verseAr: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ ۝ أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ ۝ وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ',
    verseEn: 'Have you not considered how your Lord dealt with the companions of the elephant? Did He not make their plan into misguidance? And He sent against them birds in flocks.',
    spreads: [
      {
        headingAr: 'الصفحة ١: جيشٌ مغرور والفيل الذكي الذي رفض الأذى',
        headingEn: 'Page 1: A Proud Army & the Gentle Elephant Who Refused',
        textAr:
          'في عامٍ قديم أراد رجلٌ مغرور اسمه أبرهة أن يهدم الكعبة المشرفة، فجهّز جيشاً كبيراً وفيلًا ضخماً. لكن حين اقتربوا من مكة برك الفيلُ على الأرض ورفض أن يمشي خطوةً واحدة نحو بيت الله الحرام!',
        textEn:
          'Long ago, an arrogant ruler named Abrahah marched with a huge army and an elephant to harm the Ka’bah. Yet near Makkah, the elephant knelt down and refused to take a single step toward Allah’s sacred House!',
        calloutAr: 'حتى الفيلُ الضخم أطاع أمر الله ورفض أذية البيت الحرام.',
        calloutEn: 'Even the giant elephant obeyed Allah and refused to harm the Ka’bah.',
      },
      {
        headingAr: 'الصفحة ٢: ثقة عبد المطلب: «للبيت ربٌّ يحميه»',
        headingEn: 'Page 2: Pure Trust — "The House Has a Lord Who Protects It"',
        textAr:
          'لم يملك أهلُ مكة جيشاً يقاوم أبرهة، فرفع جدُّ النبي ﷺ عبدُ المطلب يديه وقال كلمته العظيمة: «للبيت ربٌّ يحميه». وهنا أرسل الله أسراباً متتابعةً من الطير الأبابيل تحلّق في السماء كالسحابة الذهبية!',
        textEn:
          'Makkah had no army to match Abrahah, so the Prophet’s grandfather Abdul-Muttalib trusted Allah completely and declared: "The House has a Lord who will protect it." Suddenly, flocks of small birds filled the golden sky!',
        calloutAr: 'القوة الحقيقية ليست بالكبر والغرور، بل بالتوكل على الله.',
        calloutEn: 'True strength is never arrogance—it is trusting in Allah.',
      },
      {
        headingAr: 'الصفحة ٣: نجاة الكعبة وبشارة مولد النبي ﷺ',
        headingEn: 'Page 3: The Ka’bah Saved & a Blessed Year',
        textAr:
          'حملت الطيورُ الصغيرةُ حصىً صغيراً من طينٍ متحجرٍ فأبطل الله به كيد الجيش المغرور، وعادت الكعبةُ آمنةً مطمئنة. وفي ذلك العام نفسه — عام الفيل — وُلد حبيبنا النبي محمد ﷺ رحمةً للعالمين!',
        textEn:
          'Those tiny birds carried baked clay pebbles that completely stopped the proud army, keeping the Ka’bah safe and peaceful. In that very same blessed Year of the Elephant, our beloved Prophet Muhammad ﷺ was born!',
        calloutAr: 'احفظ سورة الفيل الجميلة واقرأها في صلاتك بفرح وفهم.',
        calloutEn: 'Memorize short, rhythmic Surah Al-Fil and recite it in prayer with understanding.',
      },
    ],
    moralAr: 'الله يحفظ المقدّسات ويُبطل الغرور ولو بأصغر مخلوقاته، فالقوة كلها بيد الله وحده.',
    moralEn: 'Allah protects what is sacred and defeats arrogance with even the smallest of His creatures.',
    heroMissionAr: 'استمع لسورة الفيل بصوت الشيخ محمد جبريل ثم احكِ القصة لإخوتك أو والديك في دقيقتين.',
    heroMissionEn: 'Listen to Surah Al-Fil recited by Sheikh Jibril, then retell the story to your family.',
    quiz: [
      {
        questionAr: 'ماذا فعل الفيل عندما وجّهوه نحو الكعبة المشرفة؟',
        questionEn: 'What did the elephant do when pointed toward the Ka’bah?',
        optionsAr: ['جرى بسرعة نحوها', 'برك على الأرض ورفض المشي نحوها', 'سبح في البحر'],
        optionsEn: ['Ran fast toward it', 'Knelt down and refused to move toward it', 'Swam in the sea'],
        correctIndex: 1,
      },
      {
        questionAr: 'من وُلد في عام الفيل نفسه؟',
        questionEn: 'Who was born in that very same Year of the Elephant?',
        optionsAr: ['نبينا محمد ﷺ', 'قارون', 'أبرهة'],
        optionsEn: ['Our Prophet Muhammad ﷺ', 'Qarun', 'Abrahah'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'animal-10-elephant',
    keywords: ['أصحاب الفيل', 'فيل أبرهة', 'الطير الأبابيل', 'الكعبة', 'elephant', 'ababil'],
  },
  {
    id: 'kids-ant-hoopoe',
    order: 3,
    ageGroup: '4-7',
    readMinutes: 4,
    imageUrl: '/src/assets/images/buds_story_ant_hoopoe_1797441514691.jpg',
    title: {
      ar: 'النملة الذكية والهدهد الأمين مع سيدنا سليمان',
      en: 'The Clever Ant & the Honest Hoopoe With Prophet Sulayman',
      es: 'La Hormiga Inteligente y la Abubilla Fiel',
      fr: 'La Fourmi Prudente et la Huppe Fidèle',
      nl: 'De Slimme Mier en de Eerlijke Hop',
      de: 'Die kluge Ameise und der treue Wiedehopf',
      tr: 'Akıllı Karınca ve Sadık Hüdhüd Kuşu',
      id: 'Semut Cerdas & Burung Hudhud yang Amanah',
      it: 'La Formica Saggia e l’Upupa Fedele',
    },
    taglineAr: 'مخلوقان صغيران علّما العالم كلّه المسؤولية وحُسن الظنّ وحبّ الخير للآخرين',
    taglineEn: 'Two tiny creatures who taught the world responsibility, kindness, and caring for others',
    surah: 27,
    ayah: 18,
    surahNameAr: 'سورة النمل',
    surahNameEn: 'Surah An-Naml',
    verseAr: 'قَالَتْ نَمْلَةٌ يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ لَا يَحْطِمَنَّكُمْ سُلَيْمَانُ وَجُنُودُهُ وَهُمْ لَا يَشْعُرُونَ',
    verseEn: 'An ant said, "O ants, enter your dwellings that you not be crushed by Solomon and his soldiers while they perceive not."',
    spreads: [
      {
        headingAr: 'الصفحة ١: نداء النملة الحريصة على أصحابها',
        headingEn: 'Page 1: The Tiny Ant Who Protected Her Whole Valley',
        textAr:
          'وهب الله سيدنا سليمان عليه السلام معجزةَ فهم لغة الطير والنمل. وفي يومٍ مرّ بجيشه عند وادي النمل، فصاحت نملةٌ صغيرةٌ تنبّه جميع النملات: ادخلوا بيوتكم سريعاً حتى لا يدوسكم جيش سليمان دون قصد!',
        textEn:
          'Allah gifted Prophet Sulayman (AS) the miracle of understanding birds and ants. As his army approached the valley of ants, one tiny ant immediately warned her entire community to enter their homes safely—adding kindly, "for they do not realize!"',
        calloutAr: 'النملة الصغيرة أحسّت بالمسؤولية والتمست العذر للآخرين.',
        calloutEn: 'Even the tiniest ant felt responsible and assumed the best about others.',
      },
      {
        headingAr: 'الصفحة ٢: ابتسامة سليمان وشكره لله',
        headingEn: 'Page 2: Prophet Sulayman’s Warm Smile & Gratitude',
        textAr:
          'سمع سيدنا سليمان كلام النملة فتوقّف وابتسم ضاحكاً من ذكائها وأدبها الجميل، ولم يتكبّر بمُلكه العظيم، بل رفع يديه وشكر الله على نعمه ودعا أن يعمل صالحاً يرضى الله عنه.',
        textEn:
          'Prophet Sulayman heard her clearly and smiled warmly at her kindness and wisdom! Rather than feeling proud of his great kingdom, he immediately thanked Allah for His blessings.',
        calloutAr: 'الابتسامة وشكر الله عند النعم تجعل قلبك سعيداً ومباركاً.',
        calloutEn: 'Smiling gently and thanking Allah fills your heart with joy and blessing.',
      },
      {
        headingAr: 'الصفحة ٣: الهدهد الأمين ورسالة الخير لسبأ',
        headingEn: 'Page 3: The Honest Hoopoe & a Message of Truth',
        textAr:
          'وبعدها جاء الهدهدُ بعيونٍ يقظةٍ وأخبر سليمان عن مملكةٍ جميلةٍ اسمها سبأ، وحزن لأنهم كانوا يسجدون للشمس بدلاً من الله خالق الشمس! فحمل الهدهدُ رسالةَ سليمان بأمانةٍ وسرعة، وبسببه تعرّفت الملكة بلقيس وقومها على الله الواحد!',
        textEn:
          'Soon after, the observant hoopoe arrived with accurate news about the kingdom of Sheba, sad that its people worshipped the sun instead of the Creator of the sun. Carrying Sulayman’s letter faithfully, the tiny bird helped guide a whole kingdom to Allah!',
        calloutAr: 'مهما كان عمرك صغيراً، يمكنك أن تكون سبباً في خيرٍ كبير!',
        calloutEn: 'No matter how young or small you are, you can spark huge goodness!',
      },
    ],
    moralAr: 'لا تستصغر نفسك أبداً؛ فنملةٌ أنقذت وادياً بحرصها وأدبها، وهدهدٌ حمل رسالةً هدى الله بها مملكةً كاملة.',
    moralEn: 'Never underestimate your ability to do good: one ant saved a valley, and one hoopoe helped guide a kingdom.',
    heroMissionAr: 'انتبه اليوم لصديقٍ أو أخٍ أصغر يحتاج مساعدةً أو تنبيهاً لطيفاً، وبادر بمساعدته بابتسامة.',
    heroMissionEn: 'Spot someone today—a sibling or friend—who needs gentle help or a reminder, and step in with a smile.',
    quiz: [
      {
        questionAr: 'ماذا فعل سيدنا سليمان عندما سمع كلام النملة؟',
        questionEn: 'How did Prophet Sulayman react when he heard the ant?',
        optionsAr: ['غضب منها', 'ابتسم وشكر الله ودعاه', 'لم يهتم بها'],
        optionsEn: ['Got angry', 'Smiled warmly and thanked Allah', 'Ignored her'],
        correctIndex: 1,
      },
      {
        questionAr: 'ما اسم الطائر الأمين الذي حمل رسالة سليمان إلى مملكة سبأ؟',
        questionEn: 'Which faithful bird carried Sulayman’s letter to Sheba?',
        optionsAr: ['الهدهد', 'النسر', 'البطريق'],
        optionsEn: ['The Hoopoe', 'The Eagle', 'The Penguin'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'animal-06-ant-hoopoe',
    keywords: ['نملة سليمان', 'النملة', 'الهدهد', 'سورة النمل', 'ant', 'hoopoe'],
  },
  {
    id: 'kids-whale-yunus',
    order: 4,
    ageGroup: '4-7',
    readMinutes: 3,
    imageUrl: '/src/assets/images/buds_story_whale_sea_1797441514395.jpg',
    title: {
      ar: 'الحوت الكبير ودعاء الأمل في البحر',
      en: 'The Gentle Giant Whale & the Prayer of Hope at Sea',
      es: 'La Gran Ballena y la Súplica de Esperanza',
      fr: 'La Grande Baleine et l’Invocation d’Espoir',
      nl: 'De Grote Walvis en het Gebed van Hoop',
      de: 'Der große Wal und das Gebet der Hoffnung',
      tr: 'Büyük Balina ve Hz. Yunus’un Umut Duası',
      id: 'Ikan Paus Besar & Doa Harapan Nabi Yunus',
      it: 'La Grande Balena e la Preghiera di Speranza',
    },
    taglineAr: 'كيف أنجى الله سيدنا يونس من ظلمة البحر بفضل التسبيح والدعاء الصادق',
    taglineEn: 'How sincere remembrance and prayer brought rescue inside the dark sea',
    surah: 21,
    ayah: 87,
    surahNameAr: 'سورة الأنبياء',
    surahNameEn: 'Surah Al-Anbiya',
    verseAr: 'فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    verseEn: 'And he called out within the darknesses, "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers."',
    spreads: [
      {
        headingAr: 'الصفحة ١: سفينة البحر العاصف والحوت المطيع لأمر الله',
        headingEn: 'Page 1: The Stormy Sea & the Whale Who Obeyed Allah',
        textAr:
          'ركب سيدنا يونس عليه السلام سفينةً في البحر بعد أن استعجل وترك قومه قبل أن يأذن الله له. هاج الموجُ ووقعت القرعةُ عليه فأُلقِي في البحر، فأرسل الله حوتاً عظيماً ابتلعه برفقٍ دون أن يؤذي له عظماً أو يخدش له جلداً!',
        textEn:
          'Prophet Yunus (AS) boarded a ship after leaving his town too hastily. When storms rocked the sea and lots fell upon him, Allah commanded a gentle giant whale to swallow him safely without harming a single bone!',
        calloutAr: 'كل مخلوقات البحر والبرّ تطيع أمر الله الرحيم.',
        calloutEn: 'Every creature in sea and sky obeys Allah the Most Merciful.',
      },
      {
        headingAr: 'الصفحة ٢: دعاء النور داخل الظلمات الثلاث',
        headingEn: 'Page 2: A Glowing Prayer Inside Three Darknesses',
        textAr:
          'في ظلمة الليل وظلمة البحر وظلمة بطن الحوت، لم ييأس سيدنا يونس أبداً! بل سبّح الله واعترف باستعجاله ودعا بالدعاء الذهبي: ﴿لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ﴾، فسمعه الله من فوق سبع سماوات!',
        textEn:
          'In the darkness of night, deep water, and the whale’s belly, Prophet Yunus never gave up hope! He praised Allah sincerely with the golden prayer of repentance—and Allah heard him immediately!',
        calloutAr: 'التسبيح والدعاء يفتحان باب الفرج في أصعب الأوقات.',
        calloutEn: 'Praising Allah and praying sincerely open the door of relief in any hardship.',
      },
      {
        headingAr: 'الصفحة ٣: الشاطئ الآمن وشجرة اليقطين الرحيمة',
        headingEn: 'Page 3: Safe Shore & the Shading Gourd Vine',
        textAr:
          'أمر الله الحوتَ أن يضع سيدنا يونس بلطفٍ على الشاطئ، وأنبت الله له شجرةَ يقطينٍ أوراقُها عريضةٌ تظلّه من الشمس وتُطعمه حتى تعافى وعاد إلى قومه، فآمنوا كلّهم وعاشوا في سلام!',
        textEn:
          'Allah commanded the whale to bring Prophet Yunus gently to shore, and grew a broad-leafed gourd plant to shade and nourish him until he recovered and returned to his people, who all welcomed faith in peace!',
        calloutAr: 'لا تيأس أبداً عند أي خطأ؛ اعتذر واستغفر وابدأ من جديد.',
        calloutEn: 'Never lose hope after a mistake; ask forgiveness and start fresh.',
      },
    ],
    moralAr: 'دعاء سيدنا يونس «لا إله إلا أنت سبحانك إني كنت من الظالمين» مفتاحُ الفرج والأمل لكل مؤمن في كل زمان.',
    moralEn: 'The prayer of Prophet Yunus is a timeless key of hope and rescue for every believer.',
    heroMissionAr: 'احفظ دعاء سيدنا يونس وكرّره ٣ مرات اليوم كلّما شعرت بضيقٍ أو صعوبة في واجبٍ أو امتحان.',
    heroMissionEn: 'Memorize Prophet Yunus’s prayer and say it 3 times whenever something feels hard today.',
    quiz: [
      {
        questionAr: 'ماذا أنبت الله لسيدنا يونس على الشاطئ لتظلّه وتحميه؟',
        questionEn: 'What plant did Allah grow on the shore to shade Prophet Yunus?',
        optionsAr: ['شجرة اليقطين', 'شجرة صبّار', 'أعشاب البحر'],
        optionsEn: ['A shading gourd plant (Yaqtin)', 'A cactus', 'Seaweed'],
        correctIndex: 0,
      },
      {
        questionAr: 'ما الذي أنقذ سيدنا يونس من بطن الحوت بإذن الله؟',
        questionEn: 'What brought Allah’s rescue to Prophet Yunus?',
        optionsAr: ['السباحة السريعة', 'التسبيح والدعاء الصادق', 'قارب صيد'],
        optionsEn: ['Swimming fast', 'Sincere praise and prayer to Allah', 'A fishing boat'],
        correctIndex: 1,
      },
    ],
    cinemaEpisodeId: 'animal-05-whale-yunus',
    keywords: ['حوت يونس', 'سيدنا يونس', 'دعاء يونس', 'لا اله الا انت سبحانك', 'whale', 'yunus'],
  },
  {
    id: 'kids-two-gardens',
    order: 5,
    ageGroup: '7-10',
    readMinutes: 4,
    imageUrl: '/src/assets/images/buds_story_two_gardens_1797441515581.jpg',
    title: {
      ar: 'صاحب الجنتين ودرس «ما شاء الله لا قوة إلا بالله»',
      en: 'The Owner of Two Gardens & the Secret of Gratitude',
      es: 'El Dueño de los Dos Jardines y la Gratitud',
      fr: 'Le Propriétaire des Deux Jardins et la Gratitude',
      nl: 'De Eigenaar van de Twee Tuinen en Dankbaarheid',
      de: 'Der Besitzer der zwei Gärten und die Dankbarkeit',
      tr: 'İki Bahçe Sahibi ve Şükür Dersi',
      id: 'Pemilik Dua Kebun & Rahasia Rasa Syukur',
      it: 'Il Proprietario dei Due Giardini e la Gratitudine',
    },
    taglineAr: 'كيف تحفظ الكلمة الطيبة والتواضعُ نعمَ الله، وكيف يضيّع الغرور كلّ شيء',
    taglineEn: 'How humble gratitude protects blessings while showing off loses them',
    surah: 18,
    ayah: 39,
    surahNameAr: 'سورة الكهف',
    surahNameEn: 'Surah Al-Kahf',
    verseAr: 'وَلَوْلَا إِذْ دَخَلْتَ جَنَّتَكَ قُلْتَ مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ',
    verseEn: 'And why did you, when you entered your garden, not say, "What Allah willed has occurred; there is no power except in Allah"?',
    spreads: [
      {
        headingAr: 'الصفحة ١: البستانان الرائعان والنهر الجاري',
        headingEn: 'Page 1: Two Lush Gardens & a Sparkling River',
        textAr:
          'أعطى الله رجلاً بستانَين كبيرَين مليئَين بأشجار النخيل وعناقيد العنب والزرع الأخضر، وجعل بينهما نهراً صافياً يسقي الأشجار بلا تعب. وكانت هذه نعمةً عظيمةً تستحق الشكر لله كل يوم.',
        textEn:
          'Allah gifted a man two breathtaking gardens filled with date palms, grape vines, and fertile fields, with a sparkling river flowing right between them—a wonderful blessing meant for gratitude.',
        calloutAr: 'كل ما نملكه من ألعاب أو مال أو ذكاء هو هدية من الله الكريم.',
        calloutEn: 'Everything we enjoy—talents, home, and toys—is a gift from Allah.',
      },
      {
        headingAr: 'الصفحة ٢: نصيحة الصديق المتواضع',
        headingEn: 'Page 2: Advice From a Humble, Wise Friend',
        textAr:
          'لكنّ صاحب البستان اغترّ وقال لصديقه الفقير: «أنا أكثر منك مالاً وأقوى، ولن يخرب بستاني أبداً!». فنصحه صديقه المؤمن بلطف: لا تتكبّر! قل حين تدخل بستانك: ﴿مَا شَاءَ اللَّهُ لَا قُوَّةَ إِلَّا بِاللَّهِ﴾ واشكر الله الذي أعطاك.',
        textEn:
          'Sadly, the owner began bragging to his humble friend, claiming his gardens would never fade. His kind friend gently advised him: "Do not boast! Always say: Masha Allah, la quwwata illa billah, and thank Allah!"',
        calloutAr: 'الصديق الحقيقي ينصحك بلطف إذا نسيت شكر الله.',
        calloutEn: 'A true friend gently reminds you to stay humble and thankful.',
      },
      {
        headingAr: 'الصفحة ٣: الدرس الذي لا يُنسى',
        headingEn: 'Page 3: The Unforgettable Lesson',
        textAr:
          'رفض الرجل المغرور النصيحة، فجاءت عاصفةٌ بأمر الله وأفسدت الثمار والأشجار في ليلةٍ واحدة! فوقف يندم لأنه تكبّر ولم يشكر الله. وتعلّمنا منه أن التواضع والحمد هما سرّ البركة الدائمة.',
        textEn:
          'He ignored the kind advice, and overnight a storm ruined the orchards. Feeling deeply sorry, he realized too late that only Allah sustains our blessings—teaching us forever that humility and gratitude bring lasting barakah.',
        calloutAr: 'قل دائماً عند كل نعمة جميلة: ما شاء الله لا قوة إلا بالله، الحمد لله!',
        calloutEn: 'Whenever you admire something wonderful, say: Masha Allah, Alhamdulillah!',
      },
    ],
    moralAr: 'لا تتباهَ أبداً بما تملك على الآخرين؛ بل تواضع وقل «ما شاء الله لا قوة إلا بالله» وشارك الخير مع من حولك.',
    moralEn: 'Never brag over others; stay humble, say Masha Allah, and share kindness.',
    heroMissionAr: 'اكتب ٣ نعم جميلة في حياتك اليوم واشكر الله عليها بصوتٍ جميل، وشارك شيئاً تحبه مع أخيك أو صديقك.',
    heroMissionEn: 'Name 3 blessings in your life today, say Alhamdulillah, and share something kind with a friend.',
    quiz: [
      {
        questionAr: 'ما الكلمة الجميلة التي نصح الصديق المؤمن بقولها عند دخول البستان؟',
        questionEn: 'What humble phrase did the wise friend advise saying?',
        optionsAr: ['أنا الأفضل في العالم', 'ما شاء الله لا قوة إلا بالله', 'لا أحد مثلي'],
        optionsEn: ['I am the best in the world', 'Masha Allah, la quwwata illa billah', 'No one is like me'],
        correctIndex: 1,
      },
      {
        questionAr: 'لماذا خسر صاحب الجنتين بستانه؟',
        questionEn: 'Why did the garden owner lose his gardens?',
        optionsAr: ['بسبب الغرور والكِبر وعدم شكر الله', 'لأنه شارك الثمار مع الفقراء', 'لأنه كان متواضعاً'],
        optionsEn: ['Because of arrogance and ingratitude', 'Because he shared with the poor', 'Because he was humble'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'human-06-two-gardens',
    keywords: ['صاحب الجنتين', 'البستان', 'ما شاء الله لا قوة الا بالله', 'الشكر', 'two gardens'],
  },
  {
    id: 'kids-dhul-qarnayn',
    order: 6,
    ageGroup: '10-13',
    readMinutes: 4,
    imageUrl: '/src/assets/images/buds_story_saba_city_1797441515653.jpg',
    title: {
      ar: 'ذو القرنين وبناء السدّ العظيم للخير والعمران',
      en: 'Dhul-Qarnayn & Building the Great Barrier of Justice',
      es: 'Dhul-Qarnayn y la Gran Muralla de Justicia',
      fr: 'Dhoul-Qarnayn et le Grand Rempart de Justice',
      nl: 'Dhul-Qarnayn en de Grote Dam van Rechtvaardigheid',
      de: 'Dhul-Qarnayn und der große Schutzwall',
      tr: 'Zülkarneyn ve İyilik Seddi',
      id: 'Dzulqarnain & Tembok Besar Kebaikan',
      it: 'Dhul-Qarnayn e la Grande Diga di Giustizia',
    },
    taglineAr: 'القائد العادل الذي استعمل العلم والهندسة والتعاون لحماية الضعفاء دون مقابل',
    taglineEn: 'The just leader who used science, engineering, and teamwork to protect the vulnerable for free',
    surah: 18,
    ayah: 95,
    surahNameAr: 'سورة الكهف',
    surahNameEn: 'Surah Al-Kahf',
    verseAr: 'قَالَ مَا مَكَّنِّي فِيهِ رَبِّي خَيْرٌ فَأَعِينُونِي بِقُوَّةٍ أَجْعَلْ بَيْنَكُمْ وَبَيْنَهُمْ رَدْمًا',
    verseEn: 'He said, "That in which my Lord has established me is better, so assist me with strength; I will make between you and them a dam."',
    spreads: [
      {
        headingAr: 'الصفحة ١: رحلات الملك العادل في المشارق والمغارب',
        headingEn: 'Page 1: Journeys of a Just & Merciful Leader',
        textAr:
          'أعطى الله ذا القرنين علماً وقوةً وأسباباً للسفر بين الشرق والغرب، فلم يظلم أحداً بقوته، بل كان يكرم المحسنين وينصر المظلومين وينشر العدل والأمان في كل بلد يمرّ به.',
        textEn:
          'Allah blessed Dhul-Qarnayn with wisdom, resources, and travel across East and West. Instead of abusing power, he honored kind people, stopped injustice, and brought peace wherever he went.',
        calloutAr: 'البطل الحقيقي يستخدم قوته وعلمه لحماية الناس ومساعدتهم.',
        calloutEn: 'A real hero uses strength and knowledge to protect and help people.',
      },
      {
        headingAr: 'الصفحة ٢: العمل الجماعي وهندسة الحديد والنحاس',
        headingEn: 'Page 2: Teamwork & Brilliant Engineering',
        textAr:
          'وصل إلى قومٍ مسالمين بين جبلَين يشتكون من أذى يأجوج ومأجوج، وعرضوا عليه مالاً ليبني لهم سداً. فرفض المال وقال بعفّةٍ وكرم: «أعينوني بقوّة!» فجمعوا قطع الحديد وأشعلوا النار وصبّوا فوقها النحاس المذاب حتى صار سداً هندسياً لا يُخترق!',
        textEn:
          'He met peaceful villagers between two mountains seeking protection from raiders. Refusing their payment, he invited everyone to work together! Using stacked iron blocks heated and fused with molten copper, they engineered an unbreakable barrier.',
        calloutAr: 'العلم + التعاون + الإخلاص = إنجازات عظيمة تنفع الناس.',
        calloutEn: 'Knowledge + teamwork + sincerity create lasting good for everyone.',
      },
      {
        headingAr: 'الصفحة ٣: تواضع الناجحين بعد الإنجاز العظيم',
        headingEn: 'Page 3: Humility After a Huge Achievement',
        textAr:
          'بعد أن اكتمل السدّ المذهل، لم يقل ذو القرنين: «انظروا إلى عبقريتي!»، بل قال بتواضعٍ جميل: ﴿هَٰذَا رَحْمَةٌ مِّن رَّبِّي﴾. فالتواضع عند النجاح هو تاج العلماء والأبطال!',
        textEn:
          'When the mighty barrier stood complete, Dhul-Qarnayn did not boast of his genius. Instead, he said humbly: "This is a mercy from my Lord." Humility at the moment of success is the crown of true heroes!',
        calloutAr: 'عندما تنجح في مشروع أو امتحان، قل بقلبٍ شاكر: هذا من فضل ربي.',
        calloutEn: 'Whenever you succeed in a project or exam, say gratefully: This is from my Lord’s mercy.',
      },
    ],
    moralAr: 'العلم والعمل الجماعي ومساعدة الضعفاء بلا انتظار مقابل — مع التواضع لله بعد النجاح — هي صفات القائد المسلم الحقّ.',
    moralEn: 'Using knowledge and teamwork to protect others—and thanking Allah humbly afterward—makes a true leader.',
    heroMissionAr: 'تعاون اليوم مع أخيك أو صديقك في إنجاز مهمةٍ مفيدة في البيت أو المدرسة، وقل عند الانتهاء: «هذا من فضل ربي».',
    heroMissionEn: 'Team up with a sibling or friend to finish one helpful project today, and thank Allah together when done.',
    quiz: [
      {
        questionAr: 'بأي مادتين بنى ذو القرنين السدّ القوي بين الجبلين؟',
        questionEn: 'Which two metals did Dhul-Qarnayn fuse together to build the barrier?',
        optionsAr: ['الخشب والطين', 'الحديد والنحاس المذاب', 'الثلج والرمل'],
        optionsEn: ['Wood and clay', 'Iron and molten copper', 'Ice and sand'],
        correctIndex: 1,
      },
      {
        questionAr: 'ماذا قال ذو القرنين بعد أن أتمّ بناء السدّ العظيم؟',
        questionEn: 'What did Dhul-Qarnayn say after completing the great barrier?',
        optionsAr: ['هذا رحمة من ربي', 'أنا أذكى ملك في التاريخ', 'ادفعوا لي ذهباً كثيراً'],
        optionsEn: ['This is a mercy from my Lord', 'I am the smartest king ever', 'Pay me lots of gold'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'human-04-dhul-qarnayn',
    keywords: ['ذو القرنين', 'السد', 'يأجوج ومأجوج', 'الهندسة', 'dhul-qarnayn'],
  },
  {
    id: 'kids-luqman-wisdom',
    order: 7,
    ageGroup: '7-10',
    readMinutes: 4,
    svgTheme: 'luqman_olive',
    title: {
      ar: 'وصايا لقمان الحكيم العشر لابنه الحبيب',
      en: 'Luqman the Wise’s Golden Advice to His Beloved Son',
      es: 'Los Sabios Consejos de Luqman a su Hijo',
      fr: 'Les Précieux Conseils de Louqman à son Fils',
      nl: 'De Gouden Raad van Luqman aan zijn Zoon',
      de: 'Luqmans weise Ratschläge an seinen Sohn',
      tr: 'Lokman Hekim’in Oğluna Altın Öğütleri',
      id: 'Nasihat Emas Luqman Al-Hakim untuk Anaknya',
      it: 'I Saggi Consigli di Luqman a suo Figlio',
    },
    taglineAr: 'خريطة النجاح والأخلاق الراقية التي يحبّها الله والناس في كلماتٍ دافئة',
    taglineEn: 'A warm roadmap for faith, kindness to parents, prayer, and gentle manners',
    surah: 31,
    ayah: 17,
    surahNameAr: 'سورة لقمان',
    surahNameEn: 'Surah Luqman',
    verseAr: 'يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ',
    verseEn: 'O my son, establish prayer, enjoin what is right, forbid what is wrong, and be patient over what befalls you.',
    spreads: [
      {
        headingAr: 'الصفحة ١: نداء المحبّة «يا بُنيّ» وحبّ الله وبرّ الوالدين',
        headingEn: 'Page 1: "O My Dear Son" — Loving Allah & Honoring Parents',
        textAr:
          'كان لقمان رجلاً صالحاً أعطاه الله الحكمة، فجلس مع ابنه بكل حنانٍ وقال له: «يا بُنيّ!»؛ أوّل وصيةٍ هي أن تعبد الله وحده وتشكره، ثم تحبّ والديك وتبرّهما وتسمع كلامهما في الخير، فالأمّ تعبت كثيراً وهي تربيّك.',
        textEn:
          'Luqman was a wise, gentle father. Sitting warmly with his son, he called him "O my dear son!" First, love and worship Allah alone; next, honor and care for your mother and father with gratitude and respect.',
        calloutAr: 'الكلمة اللطيفة لوالديك تفتح لك أبواب رضا الله والجنة.',
        calloutEn: 'Speaking kindly to your parents opens the doors of Allah’s pleasure.',
      },
      {
        headingAr: 'الصفحة ٢: الله يرى كل خيرٍ ولو كان بحجم حبة خردل',
        headingEn: 'Page 2: Allah Sees Even a Mustard Seed of Good',
        textAr:
          'ثم علّمه لقمان سرّ المراقبة الجميل: أي عملٍ صغيرٍ تفعله — حتى لو كان صغيراً مثل حبة الخردل داخل صخرة — يعلمه الله ويكافئك عليه! ثم أوصاه بالمحافظة على الصلاة في وقتها والصبر عند المواقف الصعبة.',
        textEn:
          'Luqman shared a comforting secret: even a good deed as tiny as a mustard seed hidden inside a rock is known and rewarded by Allah! So pray on time, encourage goodness, and stay patient.',
        calloutAr: 'كل خيرٍ صغيرٍ تفعله في السرّ يراه الله ويكتب لك به حسنات.',
        calloutEn: 'Every small act of kindness—even unseen—is seen and rewarded by Allah.',
      },
      {
        headingAr: 'الصفحة ٣: أدب المشي والحديث والابتسامة',
        headingEn: 'Page 3: Gentle Voice, Humble Walk & Respect',
        textAr:
          'وفي ختام الوصايا، رسم لقمان صورةَ الطفل والبطل المهذّب: لا تتكبّر على الناس ولا تمشِ بغرور، وامشِ باعتدالٍ ووقار، واخفض صوتك وتكلّم بأدبٍ وهدوء؛ فالصوت الهادئ المهذّب يحبّه الله والناس!',
        textEn:
          'Finally, Luqman painted the portrait of a noble young Muslim: never look down on anyone, walk with calm balance, and lower your voice politely—because gentle manners win both Allah’s love and people’s hearts!',
        calloutAr: 'الصوت الهادئ والمشية المتواضعة علامة الذكاء والأدب الرفيع.',
        calloutEn: 'A calm voice and humble attitude show real strength and maturity.',
      },
    ],
    moralAr: 'وصايا لقمان تجمع سعادة الدنيا والآخرة: توحيد الله، برّ الوالدين، الصلاة، الصبر، التواضع، والصوت المهذّب.',
    moralEn: 'Luqman’s advice unites joy in this life and the next: faith, honoring parents, prayer, patience, and gentle speech.',
    heroMissionAr: 'قبّل يد والديك اليوم واشكرهما، وحافظ على صوتٍ هادئٍ ومهذّب طوال اليوم في البيت والمدرسة.',
    heroMissionEn: 'Thank your parents warmly today and practice speaking with a calm, polite voice all day.',
    quiz: [
      {
        questionAr: 'بماذا شبّه لقمان الحكيم صغر العمل الذي يعلمه الله؟',
        questionEn: 'What tiny thing did Luqman mention to show Allah sees every deed?',
        optionsAr: ['بحبة خردل صغيرة', 'بجبل كبير', 'بسفينة ضخمة'],
        optionsEn: ['A tiny mustard seed', 'A huge mountain', 'A giant ship'],
        correctIndex: 0,
      },
      {
        questionAr: 'كيف أوصى لقمان ابنه أن يتحدث مع الناس؟',
        questionEn: 'How did Luqman advise his son to speak to others?',
        optionsAr: ['بالصراخ والصوت العالي', 'بصوتٍ هادئٍ وأدبٍ وتواضع', 'بالسخرية منهم'],
        optionsEn: ['By shouting loudly', 'With a calm voice, politeness, and humility', 'By teasing them'],
        correctIndex: 1,
      },
    ],
    keywords: ['لقمان', 'وصايا لقمان', 'بر الوالدين', 'خفض الصوت', 'luqman'],
  },
  {
    id: 'kids-garden-poor',
    order: 8,
    ageGroup: '7-10',
    readMinutes: 3,
    svgTheme: 'garden_generosity',
    title: {
      ar: 'أصحاب البستان وحقّ الفقراء والمساكين',
      en: 'The Orchard Brothers & Sharing With Those in Need',
      es: 'Los Hermanos del Huerto y la Generosidad',
      fr: 'Les Propriétaires du Verger et le Partage',
      nl: 'De Broers van de Boomgaard en Delen',
      de: 'Die Brüder des Obstgartens und das Teilen',
      tr: 'Bahçe Sahipleri ve Paylaşmanın Bereketi',
      id: 'Pemilik Kebun & Keberkahan Berbagi',
      it: 'I Fratelli del Frutteto e la Generosità',
    },
    taglineAr: 'كيف يبارك الله في الرزق بالكرم والصدقة، ولماذا ينجح من يقول «إن شاء الله»',
    taglineEn: 'How generosity brings blessing—and why saying "Insha’Allah" and sharing matter',
    surah: 68,
    ayah: 28,
    surahNameAr: 'سورة القلم',
    surahNameEn: 'Surah Al-Qalam',
    verseAr: 'قَالَ أَوْسَطُهُمْ أَلَمْ أَقُل لَّكُمْ لَوْلَا تُسَبِّحُونَ ۝ قَالُوا سُبْحَانَ رَبِّنَا إِنَّا كُنَّا ظَالِمِينَ',
    verseEn: 'The most moderate of them said, "Did I not say to you, why do you not exalt Allah?" They said, "Exalted is our Lord! Indeed, we were wrongdoers."',
    spreads: [
      {
        headingAr: 'الصفحة ١: البستان الكريم الذي كان يفرح به الفقراء',
        headingEn: 'Page 1: A Generous Father’s Orchard',
        textAr:
          'كان لأبٍ صالحٍ بستانٌ كبيرٌ مليءٌ بالفواكه اللذيذة، وكان كل موسم حصادٍ يترك نصيباً وافراً للفقراء والمساكين، فبارك الله له في بستانه وأحبّه جميع الجيران.',
        textEn:
          'A kind father owned a bountiful orchard. Every harvest, he joyfully invited the poor to take generous shares of fruit, so Allah filled his garden with barakah and love.',
        calloutAr: 'الصدقة لا تنقص المال أبداً بل تزيده بركةً وسعادة.',
        calloutEn: 'Charity never decreases wealth—it multiplies joy and blessing.',
      },
      {
        headingAr: 'الصفحة ٢: الخطة الأنانية وصوت الأخ الحكيم',
        headingEn: 'Page 2: A Selfish Plan & One Wise Brother',
        textAr:
          'بعد وفاة الأب، قرر بعض الإخوة أن يذهبوا فجراً في الخفاء لقطف الثمار قبل استيقاظ الفقراء، ونسوا أن يقولوا «إن شاء الله»! لكن أخاهم الأوسط العاقل حذّرهم ونصحهم أن يشكروا الله ولا يمنعوا حق المحتاجين.',
        textEn:
          'Later, some brothers planned to sneak out at dawn to pick every fruit before the needy arrived—forgetting to say "Insha’Allah." Only their wise middle brother warned them to remember Allah and be generous.',
        calloutAr: 'كُن دائماً مثل الأخ الحكيم الذي ينصح بالخير والكرم.',
        calloutEn: 'Always be the wise voice that encourages kindness and fairness.',
      },
      {
        headingAr: 'الصفحة ٣: التوبة الصادقة تفتح باب العوض الجميل',
        headingEn: 'Page 3: Honest Repentance Brings a Fresh Start',
        textAr:
          'فلما وصلوا وجدوا البستان قد احترق ليلاً بأمر الله! فندموا فوراً وتابوا إلى الله بصدق وقالوا: ﴿سُبْحَانَ رَبِّنَا إِنَّا كُنَّا ظَالِمِينَ﴾، فذكر المفسّرون أن الله قبل توبتهم وعوّضهم خيراً منه حين تعلّموا الكرم!',
        textEn:
          'Arriving at dawn, they found the orchard scorched overnight! Immediately regretting their selfishness, they turned sincerely back to Allah in repentance—and scholars tell us Allah rewarded their newfound generosity with something even better!',
        calloutAr: 'أجمل ما في الخطأ أن نعترف به بسرعة ونصلحه بالخير.',
        calloutEn: 'The bravest step after a mistake is admitting it quickly and doing good.',
      },
    ],
    moralAr: 'البركةُ تنزل حيث يوجد الكرم ومشاركة المحتاجين، وقول «إن شاء الله» وتوبةُ القلب الصادق يفتحان أبواب الخير.',
    moralEn: 'Blessing grows where generosity lives, and sincere repentance opens a better future.',
    heroMissionAr: 'ضع اليوم صدقةً صغيرةً في حصالة الخير أو شارك طعاماً أو لعبةً جميلةً مع من يحتاجها، وقل «إن شاء الله» عند خططك.',
    heroMissionEn: 'Set aside a small charity coin or share a treat kindly today, and say "Insha’Allah" when making plans.',
    quiz: [
      {
        questionAr: 'ما الخطأ الذي وقع فيه الإخوة حين ذهبوا للبستان فجراً؟',
        questionEn: 'What mistake did the brothers make at dawn?',
        optionsAr: ['أرادوا حرمان الفقراء ونسوا شكر الله', 'أطعموا الطيور', 'سقوا الأشجار'],
        optionsEn: ['Wanted to deny the poor and forgot to thank Allah', 'Fed the birds', 'Watered the trees'],
        correctIndex: 0,
      },
      {
        questionAr: 'ماذا فعل الإخوة بعد أن عرفوا خطأهم؟',
        questionEn: 'What did they do after realizing their mistake?',
        optionsAr: ['استمروا في العناد', 'استغفروا الله وتابوا بصدق', 'تشاجروا مع الجيران'],
        optionsEn: ['Stayed stubborn', 'Repented sincerely to Allah', 'Argued with neighbors'],
        correctIndex: 1,
      },
    ],
    cinemaEpisodeId: 'human-05-orchard-garden',
    keywords: ['أصحاب الجنة', 'البستان', 'الصدقة', 'القلم', 'orchard', 'sharing'],
  },
  {
    id: 'kids-musa-basket',
    order: 9,
    ageGroup: '4-7',
    readMinutes: 3,
    svgTheme: 'musa_basket_river',
    title: {
      ar: 'سلة الرضيع موسى وشجاعة أخته الصغيرة',
      en: 'Baby Musa’s River Basket & His Brave Big Sister',
      es: 'La Canasta de Moisés y su Valiente Hermana',
      fr: 'Le Panier de Moïse et sa Courageuse Sœur',
      nl: 'Het Mandje van Moesa en zijn Dappere Zus',
      de: 'Das Körbchen von Musa und seine mutige Schwester',
      tr: 'Hz. Musa’nın Sepeti ve Cesur Ablası',
      id: 'Keranjang Bayi Musa & Kakak Pemberani',
      it: 'La Cesta del Piccolo Mosè e la Sorella Coraggiosa',
    },
    taglineAr: 'كيف حفظ الله الرضيع موسى في نهر النيل وأعاده لحضن أمّه بذكاء أخته',
    taglineEn: 'How Allah guarded baby Musa on the Nile and reunited him with his mother through his clever sister',
    surah: 28,
    ayah: 7,
    surahNameAr: 'سورة القصص',
    surahNameEn: 'Surah Al-Qasas',
    verseAr: 'وَلَا تَخَافِي وَلَا تَحْزَنِي ۖ إِنَّا رَادُّوهُ إِلَيْكِ وَجَاعِلُوهُ مِنَ الْمُرْسَلِينَ',
    verseEn: 'Do not fear and do not grieve. Indeed, We will return him to you and will make him one of the messengers.',
    spreads: [
      {
        headingAr: 'الصفحة ١: وعد الله المطمئن للأمّ الحنون',
        headingEn: 'Page 1: Allah’s Comforting Promise to a Loving Mother',
        textAr:
          'عندما وُلد سيدنا موسى عليه السلام كان فرعون ظالماً يؤذي الأطفال. فألهم الله أمَّ موسى أن تضعه في صندوقٍ صغيرٍ مريحٍ وتضعه في نهر النيل وتطمئن؛ لأن الله وعدها أنه سيحفظه ويردّه إلى حضنها!',
        textEn:
          'When baby Musa was born under Pharaoh’s cruel rule, Allah inspired his mother to place him gently in a cozy basket on the Nile—promising her not to fear or grieve because Allah would safely return him to her arms!',
        calloutAr: 'وعدُ الله حقٌّ، ومن يتوكل على الله يطمئن قلبه.',
        calloutEn: 'Allah always keeps His promise and calms trusting hearts.',
      },
      {
        headingAr: 'الصفحة ٢: الأخت الذكية تتبع السلة بهدوء',
        headingEn: 'Page 2: The Clever Sister Follows Quietly',
        textAr:
          'مشت أخت موسى بهدوءٍ وذكاءٍ تراقب السلة من بعيد حتى وصلت إلى حديقة قصر فرعون، فالتقطتها السيدة آسيا الطيبة وأحبّت الرضيع جداً وطلبت أن يبقى معهم آمناً!',
        textEn:
          'Musa’s big sister quietly followed the basket along the riverbank until it floated to the palace garden! There, kind Lady Asiyah lifted baby Musa lovingly and insisted he be kept safe.',
        calloutAr: 'الذكاء والهدوء وحبّ الإخوة تصنع معجزاتٍ جميلة.',
        calloutEn: 'Calm thinking and caring for your siblings can do amazing things.',
      },
      {
        headingAr: 'الصفحة ٣: عودة الرضيع لحضن أمّه في اليوم نفسه',
        headingEn: 'Page 3: Back in Mother’s Arms the Very Same Day',
        textAr:
          'رفض الرضيع موسى أن يشرب من أي مرضعة، فتقدّمت أخته بأدبٍ وقالت: «أعرف بيتاً طيباً يعتني به بحبّ!». وهكذا عاد موسى في اليوم نفسه إلى حضن أمّه آمناً سعيداً بفضل الله!',
        textEn:
          'Baby Musa refused every nurse until his sister stepped forward politely and suggested a loving family who could care for him—bringing baby Musa straight back to his mother’s warm embrace that very day!',
        calloutAr: 'الأخ والأخت سندٌ وحمايةٌ لبعضهما دائماً.',
        calloutEn: 'Brothers and sisters are a gift of love and support for one another.',
      },
    ],
    moralAr: 'من يتوكل على الله يرى عجائب حفظه، وذكاءُ البنت الصغيرة وحرصها على أخيها سببٌ في فرحة الأسرة كلها.',
    moralEn: 'Trusting Allah brings miraculous care, and a caring sister’s wisdom can bring joy to the whole family.',
    heroMissionAr: 'اعتنِ اليوم بأخيك أو أختك واسألهم بلطف كيف يمكنك مساعدتهم وإسعادهم.',
    heroMissionEn: 'Check in kindly on your brother or sister today and do one caring thing to make them smile.',
    quiz: [
      {
        questionAr: 'من التي تبعت سلة الرضيع موسى بذكاءٍ وهدوء؟',
        questionEn: 'Who quietly and cleverly followed baby Musa’s basket?',
        optionsAr: ['أخته الكبيرة', 'جندي فرعون', 'تاجر غريب'],
        optionsEn: ['His big sister', 'Pharaoh’s guard', 'A traveling merchant'],
        correctIndex: 0,
      },
      {
        questionAr: 'من السيدة الصالحة التي رحمت الرضيع موسى وحمته في القصر؟',
        questionEn: 'Which kind lady protected baby Musa inside the palace?',
        optionsAr: ['السيدة آسيا امرأة فرعون', 'ملكة الروم', 'ساحرة القصر'],
        optionsEn: ['Lady Asiyah, wife of Pharaoh', 'A distant queen', 'A palace magician'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'women-02-asiyah',
    keywords: ['أم موسى', 'أخت موسى', 'سلة موسى', 'السيدة آسيا', 'mother of musa', 'asiyah'],
  },
  {
    id: 'kids-maryam-palm',
    order: 10,
    ageGroup: '7-10',
    readMinutes: 4,
    svgTheme: 'maryam_palm',
    title: {
      ar: 'السيدة مريم ونخلة الرطب المعجزة',
      en: 'Lady Maryam & the Miraculous Date Palm Tree',
      es: 'María y la Palmera Milagrosa',
      fr: 'Marie et le Palmier Miraculeux',
      nl: 'Maryam en de Wonderlijke Dadelpalm',
      de: 'Maryam und die wunderbare Dattelpalme',
      tr: 'Hz. Meryem ve Taze Hurma Mucizesi',
      id: 'Siti Maryam & Mukjizat Pohon Kurma',
      it: 'Maria e la Palma Miracolosa',
    },
    taglineAr: 'قصة الطهارة والعبادة وكيف يرزق الله من يتوكل عليه ويأخذ بالأسباب',
    taglineEn: 'A story of pure devotion, taking practical steps, and receiving Allah’s gentle care',
    surah: 19,
    ayah: 25,
    surahNameAr: 'سورة مريم',
    surahNameEn: 'Surah Maryam',
    verseAr: 'وَهُزِّي إِلَيْكِ بِجِذْعِ النَّخْلَةِ تُسَاقِطْ عَلَيْكِ رُطَبًا جَنِيًّا',
    verseEn: 'And shake toward you the trunk of the palm tree; it will drop upon you ripe, fresh dates.',
    spreads: [
      {
        headingAr: 'الصفحة ١: الفتاة الطاهرة المحبّة للعبادة في المسجد',
        headingEn: 'Page 1: A Pure Heart Devoted to Allah',
        textAr:
          'نشأت السيدة مريم عليها السلام في بيتٍ صالحٍ يحبّ الله ويكثر من الذكر والدعاء. وكانت دائماً طاهرةَ القلب، متواضعةً، وصادقةً، حتى جعل الله رزقها من الفاكهة الجميلة يأتيها بفضله وكرمه.',
        textEn:
          'Lady Maryam (AS) grew up loving Allah, praying peacefully, and keeping her heart pure and grateful. Allah blessed her with special care and fresh fruit in her sanctuary.',
        calloutAr: 'طهارة القلب والصدق مع الله تجعل الإنسان قريباً من ربه.',
        calloutEn: 'A pure, truthful heart brings us closest to Allah.',
      },
      {
        headingAr: 'الصفحة ٢: هزّي جذع النخلة — درس الأخذ بالأسباب',
        headingEn: 'Page 2: Shake the Palm Trunk — Doing Your Part',
        textAr:
          'وحين تعبت السيدة مريم عند ولادة سيدنا عيسى عليه السلام، فجّر الله لها جدولَ ماءٍ عذبٍ تحت قدميها، وأمرها أن تهزّ جذع النخلة — مع أن النخلة ثقيلة — لتتعلّم الأمة كلها أن نعمل ونجتهد ولو بجهدٍ بسيط، والله يتمّ لنا البركة!',
        textEn:
          'When Lady Maryam felt tired beside a palm tree, Allah made a cool spring flow beneath her and told her to gently shake the trunk—teaching us that when we make our honest effort, Allah sends abundant fresh dates and relief!',
        calloutAr: 'اعمل ما تستطيعه باجتهاد، والله يبارك في جهدك الصغير.',
        calloutEn: 'Always do your honest part, and Allah blesses even small efforts.',
      },
      {
        headingAr: 'الصفحة ٣: معجزة الرضيع عيسى عليه السلام في المهد',
        headingEn: 'Page 3: Baby Isa’s Miraculous First Words',
        textAr:
          'وحين عادت إلى قومها، أنطق الله الرضيع عيسى عليه السلام في المهد بقدرته، فدافع عن أمّه الطاهرة وقال: ﴿إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا﴾، وعرف الجميع مكانة السيدة مريم العظيمة!',
        textEn:
          'By Allah’s miracle, baby Isa (AS) spoke clearly from the cradle to defend his noble mother, announcing he was Allah’s servant and prophet—showing everyone Lady Maryam’s honor!',
        calloutAr: 'الدعاء واليقين بالله يحولان اللحظات الصعبة إلى طمأنينةٍ وفرح.',
        calloutEn: 'Trusting Allah turns difficult moments into peace and relief.',
      },
    ],
    moralAr: 'التوكّل الحقيقي أن ندعو الله ونأخذ بالأسباب مثل «هزّ جذع النخلة»، والله يكافئ الصادقين بكرمه الواسع.',
    moralEn: 'Real Tawakkul means praying and taking action—just like shaking the palm trunk—while trusting Allah for the outcome.',
    heroMissionAr: 'اختر واجباً أو مهارةً تظنّها صعبة اليوم، وابدأ فيها بـ «بسم الله» وبذل جهدك الصادق.',
    heroMissionEn: 'Pick one school task that feels tricky today, say Bismillah, and give it your best effort.',
    quiz: [
      {
        questionAr: 'ماذا تساقط على السيدة مريم حين هزّت جذع النخلة بأمر الله؟',
        questionEn: 'What fell for Lady Maryam when she shook the palm trunk?',
        optionsAr: ['رطباً طازجاً لذيذاً', 'ثلجاً بارداً', 'أوراقاً جافة'],
        optionsEn: ['Fresh ripe dates', 'Cold snow', 'Dry leaves'],
        correctIndex: 0,
      },
      {
        questionAr: 'ماذا نتعلّم من أمر الله لها بهزّ جذع النخلة؟',
        questionEn: 'What lesson do we learn from Allah telling her to shake the trunk?',
        optionsAr: ['أن ننتظر بلا عمل', 'أن نجتهد ونأخذ بالأسباب مع التوكل على الله', 'أن نترك المحاولة'],
        optionsEn: ['Wait without trying', 'Make an effort while trusting Allah', 'Give up early'],
        correctIndex: 1,
      },
    ],
    cinemaEpisodeId: 'women-03-maryam',
    keywords: ['السيدة مريم', 'نخلة مريم', 'سورة مريم', 'الأخذ بالأسباب', 'maryam', 'dates'],
  },
  {
    id: 'kids-uzair-sunrise',
    order: 11,
    ageGroup: '10-13',
    readMinutes: 4,
    svgTheme: 'uzair_sunrise',
    title: {
      ar: 'قصة عُزَير والقرية التي عادت إلى الحياة بعد ١٠٠ عام',
      en: 'Uzair & the Village That Came Back to Life After 100 Years',
      es: 'Uzair y la Aldea que Volvió a la Vida',
      fr: 'Uzayr et le Village Revenu à la Vie',
      nl: 'Uzair en het Dorp dat na 100 Jaar Herleefde',
      de: 'Uzair und das Dorf nach 100 Jahren',
      tr: 'Hz. Üzeyir ve 100 Yıl Sonra Dirilen Şehir',
      id: 'Uzair & Desa yang Hidup Kembali Setelah 100 Tahun',
      it: 'Uzair e il Villaggio Tornato alla Vita',
    },
    taglineAr: 'كيف أرى الله رجلاً صالحاً آيةَ قدرته على البعث وتجديد الحياة',
    taglineEn: 'How Allah showed a thoughtful traveler His power over time and renewal',
    surah: 2,
    ayah: 259,
    surahNameAr: 'سورة البقرة',
    surahNameEn: 'Surah Al-Baqarah',
    verseAr: 'فَلَمَّا تَبَيَّنَ لَهُ قَالَ أَعْلَمُ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    verseEn: 'And when it became clear to him, he said, "I know that Allah is over all things competent."',
    spreads: [
      {
        headingAr: 'الصفحة ١: المسافر الصالح وتساؤل الدهشة',
        headingEn: 'Page 1: A Thoughtful Traveler’s Wonder',
        textAr:
          'مرّ رجلٌ صالحٌ على قريةٍ مهدمةٍ قد خلت من الناس، ومعه حماره وسلةُ طعامٍ وشراب. فوقف يتعجّب من عظمة الله: كيف يعيد الله الحياة والجمال لهذه القرية بعد أن أصبحت خربة؟',
        textEn:
          'A righteous traveler passed a quiet ruined village with his donkey and a basket of food and drink, wondering in awe how Allah would ever bring such a desolate place back to life.',
        calloutAr: 'التفكّر في عظمة خلق الله يزيد الإيمان في القلب.',
        calloutEn: 'Reflecting on Allah’s creation strengthens faith in our hearts.',
      },
      {
        headingAr: 'الصفحة ٢: مائةُ عامٍ كأنها يومٌ واحد!',
        headingEn: 'Page 2: A Whole Century Like a Single Day!',
        textAr:
          'أنام الله الرجل مائةَ عامٍ كاملة، ثم بعثه حيّاً فسأله: كم لبثت؟ فظنّ أنّه نام يوماً واحداً! ثم أراه الله معجزةً مزدوجة: طعامُه وشرابه ما زالا طازجَين لم يتغيّرا بعد ١٠٠ سنة، بينما أُعيد بناء حماره أمام عينيه!',
        textEn:
          'Allah caused him to rest for 100 full years and then revived him! Thinking only a day had passed, he looked at two astonishing signs: his food and drink were still completely fresh after a century, while Allah brought his donkey back to life right before his eyes!',
        calloutAr: 'الزمنُ كلّه بيد الله الخالق القدير.',
        calloutEn: 'Time itself obeys Allah, the Almighty Creator.',
      },
      {
        headingAr: 'الصفحة ٣: يقين القلب بأن الله على كل شيء قدير',
        headingEn: 'Page 3: Certainty in Allah’s Infinite Power',
        textAr:
          'نظر الرجل إلى القرية فرآها قد عادت خضراء عامرةً بالسكان، فامتلأ قلبه يقيناً وقال: ﴿أَعْلَمُ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ﴾. فلا مستحيل أبداً مع قدرة الله!',
        textEn:
          'Seeing the town flourishing again with people and green trees, his heart overflowed with certainty: "I know that Allah is able to do all things!" Nothing is ever impossible for Allah.',
        calloutAr: 'إذا شعرت أن حلمك الصالح بعيد، تذكّر أن الله على كل شيء قدير.',
        calloutEn: 'Whenever a good dream feels far away, remember Allah can do all things.',
      },
    ],
    moralAr: 'لا شيء يعجز الله في الأرض ولا في السماء؛ فهو القادر على إحياء الأرض الميتة وتبديل الحزن فرحاً.',
    moralEn: 'Nothing is beyond Allah’s power—He renews lifeless lands and turns sorrow into joy.',
    heroMissionAr: 'تأمّل اليوم نبتةً أو سحابةً في السماء وقل: «سبحان الله، إن الله على كل شيء قدير».',
    heroMissionEn: 'Look closely at a growing plant or clouds today and say: "SubhanAllah, Allah is able to do all things."',
    quiz: [
      {
        questionAr: 'كم سنةً أمات الله فيها ذلك الرجل الصالح ثم بعثه؟',
        questionEn: 'For how many years did Allah cause him to pass away before reviving him?',
        optionsAr: ['١٠ سنوات', '١٠٠ سنة', '٥ سنوات'],
        optionsEn: ['10 years', '100 years', '5 years'],
        correctIndex: 1,
      },
      {
        questionAr: 'كيف وجد طعامه وشرابه بعد مرور مائة عام؟',
        questionEn: 'How did he find his food and drink after 100 years?',
        optionsAr: ['طازجَين لم يتغيّرا بقدرة الله', 'فاسدَين بالكامل', 'اختفيا تماماً'],
        optionsEn: ['Completely fresh by Allah’s power', 'Spoiled', 'Vanished'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'animal-09-uzair-donkey',
    keywords: ['عزير', 'حمار العزير', 'مائة عام', 'البقرة', 'uzair'],
  },
  {
    id: 'kids-ukhdud-boy',
    order: 12,
    ageGroup: '10-13',
    readMinutes: 4,
    svgTheme: 'ukhdud_dawn',
    title: {
      ar: 'الغلام المؤمن الشجاع (قصة أصحاب الأخدود)',
      en: 'The Courageous Young Believer (Story of the Trench)',
      es: 'El Joven Valiente de la Historia del Foso',
      fr: 'Le Jeune Garçon Courageux du Fossé',
      nl: 'De Moedige Jongen van de Groeve',
      de: 'Der mutige Junge der Grube',
      tr: 'Ashab-ı Uhdud ve Cesur Genç',
      id: 'Pemuda Pemberani Ashabul Ukhdud',
      it: 'Il Giovane Coraggioso del Fossato',
    },
    taglineAr: 'كيف غيّر فتىً صغيرٌ صادقٌ مدينةً كاملةً بتمسّكه بالحقّ والرحمة والدعاء',
    taglineEn: 'How one honest, compassionate boy inspired an entire city with courage and faith',
    surah: 85,
    ayah: 11,
    surahNameAr: 'سورة البروج',
    surahNameEn: 'Surah Al-Buruj',
    verseAr: 'إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ لَهُمْ جَنَّاتٌ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ ۚ ذَٰلِكَ الْفَوْزُ الْكَبِيرُ',
    verseEn: 'Indeed, those who have believed and done righteous deeds will have gardens beneath which rivers flow. That is the great attainment.',
    spreads: [
      {
        headingAr: 'الصفحة ١: الفتى الذكي الباحث عن الحقّ',
        headingEn: 'Page 1: A Bright Boy Seeking What Is True',
        textAr:
          'في مملكةٍ قديمةٍ كان هناك غلامٌ ذكيٌّ نقيّ القلب، أراد أن يتعلّم الحقّ ويعبد الله وحده، فتعرّف على عابدٍ صالحٍ علّمه التوحيد والدعاء، وأحبّ الغلامُ أن ينفع الناس ويشفي المرضى بالدعاء بإذن الله.',
        textEn:
          'In an ancient kingdom, a bright, kind-hearted boy searched for truth and learned pure faith in Allah. Soon he became loved across the city for praying for the sick and helping people with Allah’s permission.',
        calloutAr: 'الشاب المسلم يبحث عن العلم النافع ويساعد الناس برحمة.',
        calloutEn: 'A young believer seeks beneficial knowledge and helps others kindly.',
      },
      {
        headingAr: 'الصفحة ٢: ثباتُ الغلام وحفظُ الله له',
        headingEn: 'Page 2: Unshakeable Courage & Allah’s Protection',
        textAr:
          'غضب الملكُ الظالمُ عندما عرف أن الغلام يدعو الناس إلى عبادة الله الواحد لا إلى عبادة الملك، فحاول إيذاءه فوق الجبل وفي البحر، لكن الغلام دعا: «اللهم اكفنيهم بما شئت» فحفظه الله في كل مرّة!',
        textEn:
          'The arrogant king tried to frighten the boy on a high mountain and out at sea, yet the boy stayed calm and prayed, "O Allah, protect me from them as You will"—and Allah rescued him every single time!',
        calloutAr: 'الصدقُ والشجاعةُ يجعلان قلب المؤمن أقوى من أي خوف.',
        calloutEn: 'Honesty and faith make a believer’s heart stronger than fear.',
      },
      {
        headingAr: 'الصفحة ٣: «باسم الله ربّ الغلام» — انتصار الحقّ',
        headingEn: 'Page 3: "In the Name of Allah, Lord of the Boy!"',
        textAr:
          'وعندما وقف أهل المدينة كلهم وسمعوا اسم الله الواحد يعلو على كل ظلم، أعلن الناسُ جميعاً إيمانهم بربّ الغلام! وخلّد القرآن شجاعتهم في سورة البروج وبشّرهم بجنّات تجري من تحتها الأنهار — ذلك الفوز الكبير!',
        textEn:
          'When the entire city witnessed the boy’s noble devotion, everyone joyfully proclaimed faith in the Lord of the Boy! The Quran honored their steadfastness forever in Surah Al-Buruj with the promise of Paradise.',
        calloutAr: 'صاحبُ الحقّ ثابتُ القلب، وذكرُه الطيب يبقى حيّاً للأبد.',
        calloutEn: 'Those who stand with truth leave a shining legacy forever.',
      },
    ],
    moralAr: 'قوةُ الإيمان والصدق في قلب فتىً صغير قد تنير مدينةً بأكملها، والفوز الحقيقي هو رضا الله والجنة.',
    moralEn: 'Sincere faith in one young heart can illuminate an entire city; the greatest success is Allah’s pleasure.',
    heroMissionAr: 'قف اليوم بشجاعةٍ وأدبٍ مع الحقّ: قل الصدق دائماً ودافع بلطفٍ عن أي زميلٍ يتعرّض للسخرية.',
    heroMissionEn: 'Stand gently for truth today: always be honest and kindly defend anyone being teased.',
    quiz: [
      {
        questionAr: 'في أي سورةٍ قرآنيةٍ وردت قصة أصحاب الأخدود؟',
        questionEn: 'In which Surah of the Quran is the story of the Trench mentioned?',
        optionsAr: ['سورة البروج', 'سورة الفلق', 'سورة المسد'],
        optionsEn: ['Surah Al-Buruj', 'Surah Al-Falaq', 'Surah Al-Masad'],
        correctIndex: 0,
      },
      {
        questionAr: 'ماذا قال أهل المدينة جميعاً حين رأوا صدق الغلام وشجاعته؟',
        questionEn: 'What did the whole city proclaim after witnessing the boy’s sincerity?',
        optionsAr: ['آمنّا بربّ الغلام', 'نسينا القصة', 'تركنا المدينة'],
        optionsEn: ['We believe in the Lord of the Boy!', 'We forgot the story', 'We left the city'],
        correctIndex: 0,
      },
    ],
    cinemaEpisodeId: 'human-01-ukhdud',
    keywords: ['الغلام المؤمن', 'أصحاب الأخدود', 'سورة البروج', 'الشجاعة', 'ukhdud', 'boy'],
  },
  ...KIDS_ILLUSTRATED_QURAN_STORIES_PART2,
];
