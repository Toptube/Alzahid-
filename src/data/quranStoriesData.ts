import type { AppLocale } from '../i18n/languages';
import { QURAN_STORIES_PART2 } from './quranStoriesDataPart2';
import { QURAN_STORIES_PART3 } from './quranStoriesDataPart3';

export type QuranStoryCategory = 'all' | 'faith' | 'wisdom' | 'women_family' | 'nations';

export function getQuranStoryCategory(storyId: string): Exclude<QuranStoryCategory, 'all'> {
  if (
    [
      'ashab-al-kahf',
      'ashab-al-ukhdud',
      'mumin-al-firaun',
      'mumin-al-yasin',
      'talut-and-jalut',
      'uzair-hundred-years-village',
    ].includes(storyId)
  ) {
    return 'faith';
  }
  if (
    [
      'luqman-al-hakim',
      'musa-and-al-khidr',
      'qarun-arrogance',
      'owner-of-two-gardens',
      'ashab-al-jannah-garden',
      'ant-and-hoopoe-of-sulayman',
    ].includes(storyId)
  ) {
    return 'wisdom';
  }
  if (
    [
      'lady-maryam',
      'asiyah-wife-of-pharaoh',
      'queen-of-saba-bilqis',
      'mother-and-sister-of-musa',
      'khawlah-bint-thalabah-mujadilah',
    ].includes(storyId)
  ) {
    return 'women_family';
  }
  return 'nations';
}

export interface QuranStoryEntry {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  surahRefAr: string;
  surahRefEn: string;
  surahNumber: number;
  ayahNumber: number;
  quranVerse: {
    arabicText: string;
    translationEn: string;
    referenceAr: string;
    referenceEn: string;
  };
  summaryAr: string;
  summaryEn: string;
  narrativeParagraphsAr: string[];
  narrativeParagraphsEn: string[];
  lessonsAr: string[];
  lessonsEn: string[];
  classicalSourceAr: string;
  classicalSourceEn: string;
  keywords: string[];
}

export interface QuranStoriesUiStrings {
  tabLabel: string;
  badge: string;
  heading: string;
  subheading: string;
  searchPlaceholder: string;
  backToStories: string;
  readStory: string;
  openInMushaf: string;
  listenFull: string;
  keyLessons: string;
  verifiedSource: string;
  studioCard: string;
}

export const QURAN_STORIES_UI_9: Record<AppLocale, QuranStoriesUiStrings> = {
  ar: {
    tabLabel: 'قصص القرآن الكريم (٢٤ قصة)',
    badge: 'قصص القرآن الكريم الموثّقة · ٢٤ قصة خالدة',
    heading: 'موسوعة قصص القرآن الكريم',
    subheading:
      '٢٤ قصة قرآنية خالدة من كتاب الله وتفاسير ابن كثير والطبري والقرطبي: أصحاب الكهف، ذو القرنين، لقمان، السيدة مريم، السيدة آسيا، بلقيس، عُزير، أمّ موسى، النملة والهدهد، سيل العرم، المجادلة، موسى والخضر، قارون، الأخدود، الفيل، وغيرها.',
    searchPlaceholder: 'ابحث في ٢٤ قصة قرآنية: أصحاب الكهف، آسيا، بلقيس، عزير، لقمان، مريم، النملة...',
    backToStories: 'العودة لفهرس قصص القرآن',
    readStory: 'اقرأ القصة الكاملة',
    openInMushaf: 'افتح السورة في المصحف',
    listenFull: 'استمع للقصة والآية',
    keyLessons: 'أعظم الدروس والعبر التربوية',
    verifiedSource: 'المصدر التفسيري الموثّق',
    studioCard: 'صمّم بطاقة في الاستوديو',
  },
  en: {
    tabLabel: 'Quranic Stories (24)',
    badge: 'Authenticated Quranic Narratives · 24 Timeless Stories',
    heading: 'Encyclopedia of Quranic Stories',
    subheading:
      '24 timeless Quranic stories sourced from the Noble Quran, Ibn Kathir, Al-Tabari, and Al-Qurtubi: Companions of the Cave, Dhul-Qarnayn, Luqman, Lady Maryam, Lady Asiyah, Queen of Sheba, Uzair, Mother of Musa, the Ant & Hoopoe, Khawlah, and more.',
    searchPlaceholder: 'Search 24 Quranic stories: Cave, Asiyah, Bilqis, Luqman, Maryam, Ant...',
    backToStories: 'Back to Quranic Stories',
    readStory: 'Read Complete Story',
    openInMushaf: 'Open Surah in Mushaf',
    listenFull: 'Listen to Story & Verse',
    keyLessons: 'Key Spiritual & Life Lessons',
    verifiedSource: 'Verified Classical Source',
    studioCard: 'Create Studio Card',
  },
  es: {
    tabLabel: 'Relatos del Corán (24)',
    badge: 'Relatos Coránicos Verificados · 24 Historias',
    heading: 'Enciclopedia de Relatos del Corán',
    subheading:
      '24 relatos coránicos eternos: la Cueva, Dhul-Qarnayn, Luqman, María, Asiyah, la Reina de Saba, la Hormiga y la Abubilla, Uzair, Khawlah y más.',
    searchPlaceholder: 'Buscar entre 24 relatos del Corán...',
    backToStories: 'Volver a Relatos del Corán',
    readStory: 'Leer relato completo',
    openInMushaf: 'Abrir sura en el Mushaf',
    listenFull: 'Escuchar relato y aleya',
    keyLessons: 'Lecciones espirituales clave',
    verifiedSource: 'Fuente clásica verificada',
    studioCard: 'Crear tarjeta',
  },
  fr: {
    tabLabel: 'Récits du Coran (24)',
    badge: 'Récits Coraniques Authentifiés · 24 Récits',
    heading: 'Encyclopédie des Récits du Coran',
    subheading:
      '24 grands récits coraniques : Gens de la Caverne, Dhoul-Qarnayn, Louqman, Marie, Assia, Reine de Saba, la Fourmi et la Huppe, Uzayr, Khawla...',
    searchPlaceholder: 'Rechercher parmi 24 récits coraniques...',
    backToStories: 'Retour aux Récits du Coran',
    readStory: 'Lire le récit complet',
    openInMushaf: 'Ouvrir la sourate',
    listenFull: 'Écouter le récit',
    keyLessons: 'Leçons spirituelles essentielles',
    verifiedSource: 'Source classique authentifiée',
    studioCard: 'Créer une carte',
  },
  nl: {
    tabLabel: 'Koranverhalen (24)',
    badge: 'Geverifieerde Koranverhalen · 24 Verhalen',
    heading: 'Encyclopedie van Koranverhalen',
    subheading:
      '24 tijdloze Koranverhalen: de Grot, Dhul-Qarnayn, Luqman, Maryam, Asiyah, Koningin van Saba, de Mier en de Hop, Uzair en meer.',
    searchPlaceholder: 'Zoek in 24 Koranverhalen...',
    backToStories: 'Terug naar Koranverhalen',
    readStory: 'Lees volledig verhaal',
    openInMushaf: 'Open soera in Mushaf',
    listenFull: 'Beluister verhaal',
    keyLessons: 'Belangrijkste levenslessen',
    verifiedSource: 'Geverifieerde klassieke bron',
    studioCard: 'Maak kaart',
  },
  de: {
    tabLabel: 'Korangeschichten (24)',
    badge: 'Geprüfte Korangeschichten · 24 Geschichten',
    heading: 'Enzyklopädie der Korangeschichten',
    subheading:
      '24 zeitlose Korangeschichten: die Höhle, Dhul-Qarnayn, Luqman, Maryam, Asiya, Königin von Saba, Ameise & Wiedehopf, Uzair und mehr.',
    searchPlaceholder: '24 Korangeschichten durchsuchen...',
    backToStories: 'Zurück zu Korangeschichten',
    readStory: 'Vollständige Geschichte lesen',
    openInMushaf: 'Sure im Mushaf öffnen',
    listenFull: 'Geschichte anhören',
    keyLessons: 'Zentrale Lehren',
    verifiedSource: 'Geprüfte klassische Quelle',
    studioCard: 'Karte erstellen',
  },
  tr: {
    tabLabel: 'Kur’an Kıssaları (24)',
    badge: 'Doğrulanmış Kur’an Kıssaları · 24 Kıssa',
    heading: 'Kur’an Kıssaları Ansiklopedisi',
    subheading:
      'Ashab-ı Kehf, Zülkarneyn, Lokman, Hz. Meryem, Hz. Asiye, Sebe Melikesi Belkıs, Karınca ve Hüdhüd, Üzeyir ve daha fazlasını içeren 24 ibretli kıssa.',
    searchPlaceholder: '24 Kur’an kıssasında ara...',
    backToStories: 'Kur’an Kıssalarına Dön',
    readStory: 'Tam Kıssayı Oku',
    openInMushaf: 'Sureyi Mushaf’ta Aç',
    listenFull: 'Kıssayı ve Ayeti Dinle',
    keyLessons: 'Temel İbret ve Dersler',
    verifiedSource: 'Doğrulanmış Klasik Kaynak',
    studioCard: 'Kart Tasarla',
  },
  id: {
    tabLabel: 'Kisah Al-Qur’an (24)',
    badge: 'Kisah Al-Qur’an Terverifikasi · 24 Kisah',
    heading: 'Ensiklopedia Kisah-Kisah Al-Qur’an',
    subheading:
      '24 kisah abadi dalam Al-Qur’an: Ashabul Kahfi, Dzulqarnain, Luqman, Maryam, Asiyah, Ratu Balqis, Semut & Hudhud, Uzair, Khawlah, dan lainnya.',
    searchPlaceholder: 'Cari di 24 kisah Al-Qur’an...',
    backToStories: 'Kembali ke Daftar Kisah',
    readStory: 'Baca Kisah Lengkap',
    openInMushaf: 'Buka Surah di Mushaf',
    listenFull: 'Dengarkan Kisah & Ayat',
    keyLessons: 'Hikmah & Pelajaran Utama',
    verifiedSource: 'Sumber Tafsir Terpercaya',
    studioCard: 'Buat Kartu Studio',
  },
  it: {
    tabLabel: 'Racconti del Corano (24)',
    badge: 'Racconti Coranici Verificati · 24 Storie',
    heading: 'Enciclopedia dei Racconti del Corano',
    subheading:
      '24 grandi racconti coranici: la Caverna, Dhul-Qarnayn, Luqman, Maria, Asiya, Regina di Saba, la Formica e l’Upupa, Uzair, Khawla e altri.',
    searchPlaceholder: 'Cerca tra 24 racconti del Corano...',
    backToStories: 'Torna ai Racconti',
    readStory: 'Leggi racconto completo',
    openInMushaf: 'Apri sura nel Mushaf',
    listenFull: 'Ascolta racconto e versetto',
    keyLessons: 'Lezioni spirituali chiave',
    verifiedSource: 'Fonte classica verificata',
    studioCard: 'Crea scheda',
  },
};

const QURAN_STORIES_PART1: QuranStoryEntry[] = [
  {
    id: 'ashab-al-kahf',
    order: 1,
    titleAr: 'أصحاب الكهف (فتية الإيمان والثبات)',
    titleEn: 'Companions of the Cave (Ashab al-Kahf)',
    subtitleAr: 'فتية آمنوا بربهم فحفظهم الله ٣٠٩ سنوات آيةً على البعث ونصرة التوحيد',
    subtitleEn: 'Youths who stood firm in faith and were protected by Allah for 309 lunar years',
    surahRefAr: 'سورة الكهف · الآيات ٩–٢٦',
    surahRefEn: 'Surah Al-Kahf 18:9-26',
    surahNumber: 18,
    ayahNumber: 13,
    quranVerse: {
      arabicText: 'إِنَّهُمْ فِتْيَةٌ آمَنُوا بِرَبِّهِمْ وَزِدْنَاهُمْ هُدًى ۝ وَرَبَطْنَا عَلَىٰ قُلُوبِهِمْ إِذْ قَامُوا فَقَالُوا رَبُّنَا رَبُّ السَّمَاوَاتِ وَالْأَرْضِ',
      translationEn: 'Indeed, they were youths who believed in their Lord, and We increased them in guidance and strengthened their hearts.',
      referenceAr: 'سورة الكهف · الآيتان ١٣–١٤',
      referenceEn: 'Surah Al-Kahf 18:13-14',
    },
    summaryAr:
      'شبابٌ صالحون عاشوا في مملكة وثنية قاهرة، فآثروا الفرار بدينهم إلى كهفٍ في الجبل، فألقى الله عليهم نوماً عميقاً استمر ٣٠٠ سنة شمسية (٣٠٩ سنوات قمرية) وهم محفوظون من البلى والوحوش ومعهم كلبهم، ثم بعثهم الله في زمنٍ آمنٍ ليبرهن للناس على صدق البعث.',
    summaryEn:
      'Righteous young believers fled religious persecution into a mountain cave; Allah placed them in miraculous protective sleep for 300 solar (309 lunar) years and awakened them in a believing era as a living sign of resurrection.',
    narrativeParagraphsAr: [
      'نشأ هؤلاء الفتية في مجتمعٍ سادته عبادة الأصنام واضطهاد الموحّدين، فربط الله على قلوبهم بالثبات والشجاعة فقاموا معلنين: ﴿رَبُّنَا رَبُّ السَّمَاوَاتِ وَالْأَرْضِ لَن نَّدْعُوَ مِن دُونِهِ إِلَٰهًا﴾.',
      'ولما خافوا الفتنة في دينهم لجأوا إلى كهف واسع في الجبل متوسّلين برحمة الله: ﴿رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا﴾، فضرب الله على آذانهم في الكهف سنين عدداً، وجعل الشمس تتزاور عن كهفهم يميناً وشمالاً فلا تؤذيهم، وكان يقلبهم ذات اليمين وذات الشمال كي لا تأكل الأرض أجسادهم.',
      'وبعد ثلاثمئة وتسع سنين قمرية أفاقوا يحسبون أنهم لبثوا يوماً أو بعض يوم، وبعثوا أحدهم بعملتهم الفضية القديمة ليشتري طعاماً زكياً ويتلطف في دخوله المدينة، فانكشف أمرهم للملك المؤمن وأهل عصرهم الذين كانوا يتجادلون في البعث، فكانوا آيةً باهرةً على قدرة الله ثم توفاهم الله بسلام.',
    ],
    narrativeParagraphsEn: [
      'Growing up under a tyrannical idolatrous regime, these noble youths stood together proclaiming the Oneness of the Creator of the heavens and earth.',
      'Seeking refuge in a mountain cave with their dog, they prayed for divine mercy and guidance. Allah sealed their ears in deep protective sleep for 309 lunar years, angling the sunlight gently around the cave and turning their bodies periodically to preserve them.',
      'Upon waking, thinking they had slept merely a day, one went to buy pure food with ancient silver coins—revealing their miraculous sign to a later generation debating resurrection.',
    ],
    lessonsAr: [
      'الشباب الصالح هم عماد النهضة والثبات على الحق مهما اشتدت الفتن.',
      'من ترك شيئاً لله وأخلص الدعاء هيّأ الله له من أمره رشداً ومخرجاً لم يحتسبه.',
      'التلطف والرفق والاحتياط (وليتلطف) منهج قرآني رفيع في التعامل مع الناس.',
      'ترك الجدال العقيم في التفاصيل غير النافعة (كعددهم الدقيق) والانشغال بجوهر العبرة.',
    ],
    lessonsEn: [
      'Principled youth are the cornerstone of moral courage in times of trial.',
      'Sincere reliance on Allah opens miraculous paths of mercy and protection.',
      'Gentleness and prudence ("wal-yatalattaf") reflect mature prophetic character.',
      'Focus on spiritual substance rather than fruitless debate over minor details.',
    ],
    classicalSourceAr: 'تفسير ابن كثير وتفسير القرطبي لسورة الكهف',
    classicalSourceEn: 'Tafsir Ibn Kathir & Tafsir Al-Qurtubi on Surah Al-Kahf',
    keywords: ['اصحاب الكهف', 'أصحاب الكهف', 'فتية الكهف', 'سورة الكهف', 'companions of the cave'],
  },
  {
    id: 'dhul-qarnayn',
    order: 2,
    titleAr: 'ذو القرنين ويأجوج ومأجوج',
    titleEn: 'Dhul-Qarnayn & the Barrier of Gog and Magog',
    subtitleAr: 'الملك الصالح العادل الذي طاف المشارق والمغارب وسخّر الهندسة لحماية الضعفاء',
    subtitleEn: 'The righteous global leader who upheld justice and engineered a protective iron-copper barrier',
    surahRefAr: 'سورة الكهف · الآيات ٨٣–٩٨',
    surahRefEn: 'Surah Al-Kahf 18:83-98',
    surahNumber: 18,
    ayahNumber: 84,
    quranVerse: {
      arabicText: 'إِنَّا مَكَّنَّا لَهُ فِي الْأَرْضِ وَآتَيْنَاهُ مِن كُلِّ شَيْءٍ سَبَبًا ۝ فَأَتْبَعَ سَبَبًا',
      translationEn: 'Indeed, We established him upon the earth and gave him to everything a way (means), so he followed a way.',
      referenceAr: 'سورة الكهف · الآيتان ٨٤–٨٥',
      referenceEn: 'Surah Al-Kahf 18:84-85',
    },
    summaryAr:
      'ملكٌ مؤمن صالح مكّن الله له في الأرض وأعطاه الأسباب والعلوم، فطاف في ثلاث رحلات كبرى نحو المغرب والمشرق وما بين السدّين، فحكم بالعدل والرحمة، واستجاب لاستغاثة قومٍ مستضعفين ببناء ردْمٍ عظيم من زُبر الحديد والنحاس المذاب صدّاً لإفساد يأجوج ومأجوج دون أن يأخذ منهم أجراً.',
    summaryEn:
      'A righteous sovereign granted vast means and wisdom by Allah who journeyed west, east, and between two mountains, establishing justice and freely constructing an iron-and-molten-copper rampart to shield a vulnerable people from Gog and Magog.',
    narrativeParagraphsAr: [
      'يقدّم القرآن نموذج القوة الرشيدة التي تأخذ بالأسباب العلمية والتنظيمية (فأتبع سبباً)، دون طغيان ولا استكبار؛ ففي رحلته الأولى إلى مغرب الشمس أعلن مبدأ العدالة: معاقبة الظالم المعتدي وإكرام المحسن المؤمن بيسرٍ ورفق.',
      'وفي رحلته الثانية إلى مطلع الشمس وجد قوماً بسطاء لا ستر لهم من الشمس فلم يتدخل في فطرتهم بظلم، بل تركهم على حالهم بعلم وحكمة.',
      'وفي رحلته الثالثة بين الجبلين استغاث به قومٌ من إفساد يأجوج ومأجوج وعرضوا عليه خراجاً (مالاً)، فتعفّف قائلاً: ﴿مَا مَكَّنِّي فِيهِ رَبِّي خَيْرٌ فَأَعِينُونِي بِقُوَّةٍ﴾، فأشركهم في العمل وبنى ردماً هندسياً محكماً من كتل الحديد المنفوخ عليها بالنار ثم صبّ عليها النحاس المذاب، فلما اكتمل نسب الفضل لله وحده: ﴿هَٰذَا رَحْمَةٌ مِّن رَّبِّي﴾.',
    ],
    narrativeParagraphsEn: [
      'The Quran presents Dhul-Qarnayn as the archetype of ethical leadership: he pursued practical means ("fa-atba’a sababa") and governed with fairness—restraining oppressors while honoring the righteous with ease.',
      'Between two towering mountain passes, a vulnerable community pleaded for protection against the raids of Gog and Magog and offered tribute.',
      'Declining payment, he mobilized their collective labor to forge a massive wall of heated iron blocks sealed with molten copper—then humbly attributed the triumph to Allah: "This is a mercy from my Lord."',
    ],
    lessonsAr: [
      'التمكين الحقيقي يقوم على الأخذ بالأسباب العلمية والعدل والرحمة لا على البطش.',
      'عفة القائد ونزاهته وإشراك المجتمع في البناء («فأعينوني بقوة») سر النجاح المستدام.',
      'ردّ كل إنجاز عظيم إلى رحمة الله وتواضع القوي أمام قدرة الخالق.',
    ],
    lessonsEn: [
      'True empowerment pairs scientific competence with justice and compassion.',
      'Noble leaders refuse exploitation and engage communities in building their own security.',
      'Every monumental achievement must be credited humbly to the mercy of Allah.',
    ],
    classicalSourceAr: 'تفسير الطبري وتفسير ابن كثير لسورة الكهف',
    classicalSourceEn: 'Tafsir Al-Tabari & Ibn Kathir on Surah Al-Kahf',
    keywords: ['ذو القرنين', 'ذي القرنين', 'يأجوج ومأجوج', 'السد', 'الردم', 'dhul qarnayn'],
  },
  {
    id: 'luqman-al-hakim',
    order: 3,
    titleAr: 'لقمان الحكيم ووصاياه الخالدة لابنه',
    titleEn: 'Luqman the Wise & His Timeless Counsels',
    subtitleAr: 'العبد الصالح الذي خلّد القرآن مدرسته التربوية في بناء العقيدة والبرّ والأخلاق',
    subtitleEn: 'The righteous sage whose gentle fatherly blueprint for faith, gratitude, and character is immortalized in Surah 31',
    surahRefAr: 'سورة لقمان · الآيات ١٢–١٩',
    surahRefEn: 'Surah Luqman 31:12-19',
    surahNumber: 31,
    ayahNumber: 12,
    quranVerse: {
      arabicText: 'وَلَقَدْ آتَيْنَا لُقْمَانَ الْحِكْمَةَ أَنِ اشْكُرْ لِلَّهِ ۚ وَمَن يَشْكُرْ فَإِنَّمَا يَشْكُرُ لِنَفْسِهِ',
      translationEn: 'And We had certainly given Luqman wisdom [and said], "Be grateful to Allah."',
      referenceAr: 'سورة لقمان · الآية ١٢',
      referenceEn: 'Surah Luqman 31:12',
    },
    summaryAr:
      'عبدٌ صالح آتاه الله الحكمة — وهو الراجح عند جمهور العلماء أنه لم يكن نبياً بل حكيماً تقياً — فجعل الله وصاياه الحانية لابنه «يا بنيّ» دستوراً تربوياً عالمياً يجمع بين التوحيد، شكر الله وبرّ الوالدين، استشعار رقابة الله، إقامة الصلاة، الصبر، والتواضع في المشي والصوت.',
    summaryEn:
      'Blessed with profound wisdom, Luqman addressed his son tenderly ("O my dear son") with ten enduring pillars of upbringing: pure monotheism, honoring parents, God-awareness, prayer, moral courage, patience, humility, and dignified speech.',
    narrativeParagraphsAr: [
      'يبدأ لقمان حواره التربوي بنداء المحبة والحنان ﴿يَا بُنَيَّ﴾ ليفتح قلب ابنه قبل عقله، فيؤسّس أولاً لصفاء التوحيد والبعد عن الشرك، ثم يربطه ببرّ الوالدين خصوصاً الأم التي حملته وهناً على وهن، مع أدب المصاحبة بالمعروف حتى لو اختلف الاعتقاد.',
      'ثم يغرس في قلبه الرقابة الذاتية المستمرة بأن مثقال حبة من خردل في صخرة أو في السماوات أو الأرض يأتي بها الله اللطيف الخبير، فيتربى الابن على الضمير الحي في السر والعلن.',
      'ويختم ببناء الشخصية المتوازنة القوية: إقامة الصلاة، والأمر بالمعروف والنهي عن المنكر، والصبر على الأذى، واجتناب الكِبر وتصعير الخد للناس، والاقتصاد والاعتدال في المشي وخفض الصوت.',
    ],
    narrativeParagraphsEn: [
      'Luqman opens with warm affection ("Ya Bunayya" — O my dear son), anchoring his child first in pure monotheism and deep gratitude to Allah and parents—especially honoring the mother’s sacrifice.',
      'He then cultivates living conscience: even the weight of a mustard seed hidden inside a rock is known to Allah, the Subtle and All-Aware.',
      'Finally, he shapes resilient social character: establish prayer, advocate good, endure hardship with patience, reject arrogance, walk with balanced dignity, and speak with a measured voice.',
    ],
    lessonsAr: [
      'التربية الناجحة تبدأ بالحب والرفق والحوار الدافئ («يا بنيّ») لا بالقسوة.',
      'أساس الحكمة شكر الله تعالى والجمع بين العقيدة الصحيحة والأخلاق اليومية.',
      'التواضع ولين الجانب وخفض الصوت علامات النضج الحقيقي للإنسان.',
    ],
    lessonsEn: [
      'Effective parenting flows from tenderness and respectful dialogue rather than harshness.',
      'True wisdom begins with gratitude to Allah and unites belief with daily courtesy.',
      'Humility, composure, and calm speech mark genuine human maturity.',
    ],
    classicalSourceAr: 'تفسير ابن كثير وتفسير السعدي لسورة لقمان',
    classicalSourceEn: 'Tafsir Ibn Kathir & Al-Sa’di on Surah Luqman',
    keywords: ['لقمان الحكيم', 'وصايا لقمان', 'يا بني', 'سورة لقمان', 'luqman'],
  },
  {
    id: 'lady-maryam',
    order: 4,
    titleAr: 'السيدة مريم البتول عليها السلام',
    titleEn: 'Lady Maryam (Mary), Peace Be Upon Her',
    subtitleAr: 'الصديقة الطاهرة المصطفاة على نساء العالمين وقصة كفالتها وميلاد المسيح المعجز',
    subtitleEn: 'The pure, truthful woman chosen above all women of the worlds and the miraculous birth of Prophet Isa',
    surahRefAr: 'سورة آل عمران (٣٥–٤٧) وسورة مريم (١٦–٣٤)',
    surahRefEn: 'Surah Aal-Imran 3:35-47 & Surah Maryam 19:16-34',
    surahNumber: 19,
    ayahNumber: 16,
    quranVerse: {
      arabicText: 'وَإِذْ قَالَتِ الْمَلَائِكَةُ يَا مَرْيَمُ إِنَّ اللَّهَ اصْطَفَاكِ وَطَهَّرَكِ وَاصْطَفَاكِ عَلَىٰ نِسَاءِ الْعَالَمِينَ',
      translationEn: 'And when the angels said, "O Maryam, indeed Allah has chosen you and purified you and chosen you above the women of the worlds."',
      referenceAr: 'سورة آل عمران · الآية ٤٢',
      referenceEn: 'Surah Aal-Imran 3:42',
    },
    summaryAr:
      'نذرتها أمها الصالحة لخدمة بيت المقدس فتقبلها الله بقبول حسن وأنبتها نباتاً حسناً وكفّلها نبي الله زكريا عليه السلام، فكانت عابدةً قنوتاً يُرزقها الله في محرابها، ثم ابتلاها الله بآية ميلاد سيدنا عيسى عليه السلام بكلمة منه من غير أب، فبرّأ الله طهارتها بمعجزة نطقه في المهد.',
    summaryEn:
      'Dedicated before birth to worship in Jerusalem under Prophet Zakariyya’s guardianship, Lady Maryam attained supreme devotion; Allah honored her with the miraculous virgin birth of Prophet Isa and vindicated her honor when the infant spoke from the cradle.',
    narrativeParagraphsAr: [
      'دعت امرأة عمران ربها بإخلاص أن يتقبل ما في بطنها محرراً لخدمة المسجد الأقصى، فلما وضعتها أنثى سمّتها مريم وأعاذتها وذريتها بالله، فأنبتها الله نباتاً حسناً وتولاها نبي الله زكريا عليه السلام، وكان كلما دخل عليها المحراب وجد عندها رزقاً عجيباً فتقول بيقين: ﴿هُوَ مِنْ عِندِ اللَّهِ ۖ إِنَّ اللَّهَ يَرْزُقُ مَن يَشَاءُ بِغَيْرِ حِسَابٍ﴾.',
      'ولما اعتزلت أهلها للعبادة في مكان شرقيّ، تمثّل لها جبريل عليه السلام بشراً سوياً فاستعاذت بالرحمن تقوىً وعفةً، فبشّرها بغلام زكيّ يكون آية للناس ورحمة من الله.',
      'وعند المخاض آوت إلى جذع النخلة مكلومة الخاطر، فناداها الفرج الإلهي بأن تشرب من السريّ العذب وتهزّ جذع النخلة فيتساقط عليها رطباً جنياً — تعليماً للأخذ بالسبب اليسير مع التوكل — ثم لما أتت قومها تحمله أنطق الله الرضيع عيسى في المهد ببراءتها وشرف رسالته.',
    ],
    narrativeParagraphsEn: [
      'Devoted by her mother to the sanctuary in Jerusalem and raised under Prophet Zakariyya’s care, Maryam’s sincerity brought miraculous sustenance to her prayer chamber.',
      'When Angel Jibril appeared to her in human form announcing the gift of a pure son, her immediate instinct was modesty and seeking refuge in the Most Merciful.',
      'During childbirth beside a palm tree, divine comfort surrounded her with a flowing stream and fresh ripe dates—teaching gentle effort paired with trust—and when she returned to her people, infant Isa spoke eloquently in the cradle declaring her purity.',
    ],
    lessonsAr: [
      'المرأة الصالحة العابدة تبلغ أعلى درجات الصدّيقية والتكريم عند الله.',
      'الجمع بين التوكل الكامل على الله والأخذ بالسبب ولو يسيراً («وهزي إليك بجذع النخلة»).',
      'دفاع الله عز وجل عن الصادقين الأطهار وكشف كربهم في أشد لحظات الضيق.',
    ],
    lessonsEn: [
      'A devout woman can reach the highest ranks of honor and truthfulness before Allah.',
      'Even in miracles, Allah teaches taking modest practical action ("shake the trunk of the palm").',
      'Allah Himself defends the honor of the pure and grants relief at the peak of hardship.',
    ],
    classicalSourceAr: 'تفسير ابن كثير والقرطبي لسورتي آل عمران ومريم',
    classicalSourceEn: 'Tafsir Ibn Kathir & Al-Qurtubi on Aal-Imran & Maryam',
    keywords: ['السيدة مريم', 'مريم العذراء', 'مريم ابنة عمران', 'سورة مريم', 'lady maryam'],
  },
  {
    id: 'musa-and-al-khidr',
    order: 5,
    titleAr: 'رحلة سيدنا موسى والخضر عليهما السلام',
    titleEn: 'Prophet Musa & Al-Khidr (The Journey for Knowledge)',
    subtitleAr: 'قصة التواضع في طلب العلم وحكمة القدر الإلهي الخفية خلف ظواهر الأحداث',
    subtitleEn: 'Humility in seeking knowledge and the hidden divine mercy behind perplexing events',
    surahRefAr: 'سورة الكهف · الآيات ٦٠–٨٢',
    surahRefEn: 'Surah Al-Kahf 18:60-82',
    surahNumber: 18,
    ayahNumber: 65,
    quranVerse: {
      arabicText: 'فَوَجَدَا عَبْدًا مِّنْ عِبَادِنَا آتَيْنَاهُ رَحْمَةً مِّنْ عِندِنَا وَعَلَّمْنَاهُ مِن لَّدُنَّا عِلْمًا',
      translationEn: 'And they found a servant from among Our servants to whom We had given mercy from Us and had taught him from Us a [certain] knowledge.',
      referenceAr: 'سورة الكهف · الآية ٦٥',
      referenceEn: 'Surah Al-Kahf 18:65',
    },
    summaryAr:
      'رحلة علمية مهيبة خاضها كليم الله موسى عليه السلام مع فتاه يوشع بن نون إلى مجمع البحرين ليلتقي العبد الصالح الخضر عليه السلام، فشاهد ثلاث وقائع ظاهرها محيّر (خرق السفينة، قتل الغلام، إقامة الجدار بلا أجر) ثم كُشفت له حكمتها البديعة التي تبيّن رحمة الله الخفية في أقداره.',
    summaryEn:
      'Prophet Musa traveled diligently to the meeting of the two seas to learn from Allah’s righteous servant Al-Khidr, witnessing three outwardly baffling acts—damaging a boat, a fateful decree, and repairing a wall freely—whose hidden wisdom revealed Allah’s encompassing mercy.',
    narrativeParagraphsAr: [
      'لما سُئل موسى عليه السلام: أي الناس أعلم؟ فأجاب أنه هو ولم يردّ العلم إلى الله، أوحى الله إليه أن بمجمع البحرين عبداً له عنده علم ليس عندك، فانطلق موسى بتواضع الكبار قائلاً: ﴿لَا أَبْرَحُ حَتَّىٰ أَبْلُغَ مَجْمَعَ الْبَحْرَيْنِ أَوْ أَمْضِيَ حُقُبًا﴾.',
      'ولما لقي الخضر استأذنه بأدب طالب العلم: ﴿هَلْ أَتَّبِعُكَ عَلَىٰ أَن تُعَلِّمَنِ مِمَّا عُلِّمْتَ رُشْدًا﴾، فاشترط عليه الصبر وعدم السؤال حتى يبيّن له التأويل، فمرّا بثلاثة مشاهد لم يطق قلب موسى الحيّ الصمت أمام ظاهرها.',
      'ثم كشف الخضر الحكمة بأدب رفيع مع الله: فالسفينة عابها لتنجو للمساكين من ملك غاصب يأخذ كل سفينة سليمة، والغلام كان سيُرهق أبويه المؤمنين طغياناً وكفراً فأبدلهما الله خيراً منه، والجدار كان تحته كنز لغلامين يتيمين وكان أبوهما صالحاً فأراد الله حفظ حقهما حتى يبلغا أشدهما.',
    ],
    narrativeParagraphsEn: [
      'Guided by revelation to learn humility in knowledge, Prophet Musa journeyed tirelessly to the confluence of the two seas and politely asked Al-Khidr for companionship and learning.',
      'Musa’s keen sense of justice made it hard to remain silent through three astonishing incidents: scuttling poor fishermen’s boat, a stark decree, and rebuilding a wall for inhospitable villagers.',
      'Al-Khidr then unveiled the mercy beneath each event: the boat was saved from a confiscating king, believing parents were spared severe grief, and the wall protected a buried inheritance for two orphans because "their father had been righteous."',
    ],
    lessonsAr: [
      'فوق كل ذي علم عليم؛ والتواضع والرحلة في طلب العلم شرف الأنبياء والعلماء.',
      'كم من ابتلاء ظاهره الشدة (كخرق السفينة) وفي باطنه النجاة والرحمة الخفية!',
      'صلاح الوالدين وتقواهما يحفظ الذرية من بعدهما («وكان أبوهما صالحاً»).',
    ],
    lessonsEn: [
      'Above every possessor of knowledge is one more knowing; humility is the soul of scholarship.',
      'What appears like a setback in the moment may be Allah’s unseen protection.',
      'The righteousness of parents becomes a lasting shield of blessing for their children.',
    ],
    classicalSourceAr: 'صحيح البخاري (كتاب العلم) وتفسير ابن كثير لسورة الكهف',
    classicalSourceEn: 'Sahih al-Bukhari (Book of Knowledge) & Tafsir Ibn Kathir',
    keywords: ['موسى والخضر', 'قصة الخضر', 'مجمع البحرين', 'وكان ابوهما صالحا', 'musa and khidr'],
  },
  {
    id: 'qarun-arrogance',
    order: 6,
    titleAr: 'قارون وفتنة الغرور بالمال',
    titleEn: 'Qarun & the Trial of Wealth and Arrogance',
    subtitleAr: 'كيف أفسد الكِبر وجحود نعمة الله أغنى رجل من قوم موسى فخسف الله به وبداره الأرض',
    subtitleEn: 'How arrogance and denial of God’s favor destroyed the wealthiest man of Musa’s people',
    surahRefAr: 'سورة القصص · الآيات ٧٦–٨٢',
    surahRefEn: 'Surah Al-Qasas 28:76-82',
    surahNumber: 28,
    ayahNumber: 77,
    quranVerse: {
      arabicText: 'وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا وَأَحْسِن كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ',
      translationEn: 'Seek, through that which Allah has given you, the home of the Hereafter; and do not forget your share of the world. And do good as Allah has done good to you.',
      referenceAr: 'سورة القصص · الآية ٧٧',
      referenceEn: 'Surah Al-Qasas 28:77',
    },
    summaryAr:
      'رجل من بني إسرائيل آتاه الله من الكنوز ما تعجز العصبة القوية عن حمل مفاتيحه، فنصحه العقلاء بالشكر والإحسان والعدل، فاغترّ وزعم أنه ناله بعلمه وحده وخرج في زينته متكبراً، فخسف الله به وبداره الأرض ليكون عبرةً لكل مغترّ بالثروة.',
    summaryEn:
      'Granted treasures whose keys weighed down a strong band of men, Qarun spurned wise advice to be humble and charitable, boasting it was solely from his own knowledge—until the earth swallowed him and his palace.',
    narrativeParagraphsAr: [
      'أرست نصيحة العقلاء لقارون منهج الإسلام الوسطي في المال: لا تحرم نفسك نصيبك الطيب من الدنيا، ولكن وجّه نعمتك لعمارة الآخرة والإحسان للناس وإياك والبطر والفساد في الأرض.',
      'لكن الغرور أعماه فقال بصلف: ﴿إِنَّمَا أُوتِيتُهُ عَلَىٰ عِلْمٍ عِندِي﴾، وخرج على قومه في موكبٍ مبهر فتمنى المفتونون بالدنيا مثله، بينما قال أهل العلم: ثواب الله خير لمن آمن وعمل صالحاً.',
      'فلما بلغ طغيانه منتهاه خسف الله به وبداره الأرض في لحظة واحدة فلم تغن عنه خزائنه شيئاً، فأصبح الذين تمنوا مكانه بالأمس يحمدون الله على السلامة والستر.',
    ],
    narrativeParagraphsEn: [
      'The wise among his people gave Qarun Islam’s balanced ethic of wealth: enjoy your lawful share in this world, invest in the Hereafter, do good as Allah has been good to you, and never spread corruption.',
      'Blinded by ego, he boasted that his fortune came purely from his own cleverness and paraded in dazzling pomp—sparking envy in shallow onlookers while people of knowledge remained serene.',
      'Suddenly, Allah caused the earth to swallow him and his mansion, turning yesterday’s envy into humbled gratitude among those who witnessed his end.',
    ],
    lessonsAr: [
      'المال نعمة وابتلاء؛ يُبارك بالشكر والإحسان ويهلك بالكبر وجحود المنعم.',
      'الانبهار بزينة الدنيا زائل، والميزان الحقيقي عند أهل العلم والإيمان.',
      'التوازن القرآني البديع بين عمارة الدنيا والسعي للآخرة دون رهبنة ولا جشع.',
    ],
    lessonsEn: [
      'Wealth is a trust: gratitude and charity turn it into blessing, while arrogance turns it into ruin.',
      'Glamour fades in an instant; true vision belongs to those grounded in faith and knowledge.',
      'The Quran champions harmony between ethical worldly living and eternal purpose.',
    ],
    classicalSourceAr: 'تفسير ابن كثير وتفسير الوسيط للشيخ طنطاوي (سورة القصص)',
    classicalSourceEn: 'Tafsir Ibn Kathir & Al-Waseet on Surah Al-Qasas',
    keywords: ['قارون', 'كنوز قارون', 'القصص 76', 'خسف الله به الارض', 'qarun'],
  },
  {
    id: 'ashab-al-ukhdud',
    order: 7,
    titleAr: 'أصحاب الأخدود وقصة الغلام المؤمن',
    titleEn: 'People of the Trench (Ashab al-Ukhdud)',
    subtitleAr: 'ملحمة الصمود الإيماني أمام الطغيان كما وردت في سورة البروج وصحيح مسلم',
    subtitleEn: 'The epic of steadfast faith in the face of persecution recounted in Surah Al-Buruj and Sahih Muslim',
    surahRefAr: 'سورة البروج · الآيات ٤–١١',
    surahRefEn: 'Surah Al-Buruj 85:4-11',
    surahNumber: 85,
    ayahNumber: 4,
    quranVerse: {
      arabicText: 'قُتِلَ أَصْحَابُ الْأُخْدُودِ ۝ النَّارِ ذَاتِ الْوَقُودِ ۝ إِذْ هُمْ عَلَيْهَا قُعُودٌ',
      translationEn: 'Cursed were the companions of the trench, [containing] the fire full of fuel, when they were sitting near it.',
      referenceAr: 'سورة البروج · الآيات ٤–٦',
      referenceEn: 'Surah Al-Buruj 85:4-6',
    },
    summaryAr:
      'قصة غلامٍ مؤمنٍ فطِنٍ من نجران باليمن تعلم التوحيد على يد راهبٍ صالح وصدع بالحق أمام ملكٍ طاغيةٍ فآمنت المدينة كلها، فشقّ الملك أخاديد في الأرض وأوقد فيها النيران ليفتن المؤمنين عن دينهم، فصبروا وثبتوا فخلّد الله ذكرهم وبشّرهم بالفوز الكبير.',
    summaryEn:
      'A brave believing youth learned pure monotheism and inspired an entire city to believe in Allah; when a tyrant king dug flaming trenches to force them to recant, the believers stood steadfast and won eternal triumph.',
    narrativeParagraphsAr: [
      'بيّن النبي ﷺ تفصيل هذه القصة في حديث طويل بصحيح مسلم: أن ملكاً ظالماً كان يقرّب ساحراً فأراد الساحر غلاماً يعلمه، فالتقى الغلام في طريقه براهبٍ موحّد تعلّم منه الإيمان والتوكل حتى أجرى الله على يديه شفاء الأكمه والأبرص بإذن الله.',
      'ولما حاول الملك قتل الغلام مراراً (من فوق الجبل وفي عرض البحر) نجّاه الله في كل مرة، فأخبره الغلام أنك لن تقتلني إلا إذا جمعت الناس وقلت: «باسم الله رب الغلام»، ففعل الملك، فهتف الناس جميعاً: «آمنا برب الغلام!» وانتصرت الفكرة والرسالة.',
      'فاستشاط الملك غضباً وشقّ الأخاديد وأضرم النيران، فصمد المؤمنون — حتى المرأة التي معها رضيعها فأنطقه الله يثبتها: «يا أماه اصبري فإنك على الحق» — فكانت أعظم شهادة في التاريخ على أن الفوز الحقيقي هو الثبات على الحق ورضوان الله.',
    ],
    narrativeParagraphsEn: [
      'Detailed by the Prophet ﷺ in Sahih Muslim, a clever youth sent to learn sorcery instead discovered true monotheism from a devout monk and healed people by Allah’s leave.',
      'Surviving every attempt on his life, the boy told the king he could only die if the king gathered the public and shot in the name of the Lord of the Boy—causing the entire crowd to embrace faith.',
      'Though the tyrant dug fiery trenches, the believers held firm—even a mother reassured by her infant’s miraculous words—proving that moral victory outlives tyranny.',
    ],
    lessonsAr: [
      'المقياس القرآني للفوز ليس غلبة القوة المادية بل الثبات على الحق والضمير الحر.',
      'قد يحيي شاب واحد صادق أمة كاملة بشجاعته وإخلاصه.',
      'الظلم مهما تجبّر يلعنه التاريخ ويخلّد الله ذكر الصابرين الصادقين.',
    ],
    lessonsEn: [
      'True victory is measured by integrity and eternal reward, not temporary brute force.',
      'One sincere young person can awaken an entire community to truth.',
      'Tyranny perishes in disgrace while steadfast faith lives forever.',
    ],
    classicalSourceAr: 'صحيح مسلم (كتاب الزهد) وتفسير ابن كثير لسورة البروج',
    classicalSourceEn: 'Sahih Muslim & Tafsir Ibn Kathir on Surah Al-Buruj',
    keywords: ['اصحاب الاخدود', 'أصحاب الأخدود', 'الغلام المؤمن', 'سورة البروج', 'people of the trench'],
  },
  {
    id: 'ashab-al-fil',
    order: 8,
    titleAr: 'أصحاب الفيل وحماية الكعبة المشرفة',
    titleEn: 'People of the Elephant & Defense of the Kaaba',
    subtitleAr: 'كيف حمى الله بيته الحرام من جيش أبرهة قبيل مولد النبي ﷺ بأسابيع قليلة',
    subtitleEn: 'How Allah protected the Sacred House from Abrahah’s army just before the birth of Prophet Muhammad ﷺ',
    surahRefAr: 'سورة الفيل · الآيات ١–٥',
    surahRefEn: 'Surah Al-Fil 105:1-5',
    surahNumber: 105,
    ayahNumber: 1,
    quranVerse: {
      arabicText: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ ۝ أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ ۝ وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ',
      translationEn: 'Have you not considered how your Lord dealt with the companions of the elephant? Did He not make their plan into misguidance? And He sent against them birds in flocks.',
      referenceAr: 'سورة الفيل · الآيات ١–٣',
      referenceEn: 'Surah Al-Fil 105:1-3',
    },
    summaryAr:
      'زحف أبرهة الأشرم من اليمن بجيش جرار يتقدمه فيلٌ عظيم لهدم الكعبة المشرفة، فأعلن عبد المطلب بيقين: «للبيت ربٌّ يحميه»، فأبرك الله الفيل وأرسل طيراً أبابيل ترميهم بحجارة من سجيل فجعلهم كعصف مأكول، وكان ذلك عام ٥٧١م تمهيداً لمولد خير البشر ﷺ.',
    summaryEn:
      'When Abrahah marched from Yemen with a war elephant to demolish the Kaaba, Abd al-Muttalib declared, "The House has a Lord who will protect it." Allah halted the elephant and routed the army with flocks of birds, preparing the world for the Prophet’s ﷺ birth.',
    narrativeParagraphsAr: [
      'بنى أبرهة كنيسة عظيمة في صنعاء أراد أن يصرف إليها حجيج العرب، فلما لم يتحقق مراده قاد جيشاً ضخماً تتقدمه الفيلة لهدم الكعبة المشرفة في مكة.',
      'ولما وصل إلى مشارف مكة سلب إبل عبد المطلب جدّ النبي ﷺ، فجاءه عبد المطلب يطلب إبله فقال أبرهة مستغرباً: تطلب إبلك وتترك بيت دينك؟ فقال عبد المطلب كلمته الخالدة: «أنا ربُّ الإبل، وللبيت ربٌّ يحميه!».',
      'فلما همّ الجيش بدخول مكة برك الفيل «محمود» وأبى التقدم نحو الكعبة، وأرسل الله من جهة البحر أسراباً متتابعة من الطير تحمل حجارة من طين متحجر فدمّرت الجيش المعتدي وحفظت البيت الحرام قبيل ميلاد النبي ﷺ بنحو خمسين يوماً.',
    ],
    narrativeParagraphsEn: [
      'Jealous of Makkah’s reverence, governor Abrahah marched a massive army led by a giant elephant to demolish the Sacred Kaaba.',
      'When asked why he requested only his seized camels instead of pleading for the Kaaba, Abd al-Muttalib answered calmly: "I am the owner of the camels, and the House has a Lord who will defend it."',
      'At the borders of Makkah, the lead elephant knelt and refused to advance toward the Sanctuary; flocks of birds then rained baked clay stones upon the invading army—just weeks before Prophet Muhammad ﷺ was born.',
    ],
    lessonsAr: [
      'للبيت الحرام ولدين الله ربٌّ يحفظه مهما تعاظمت قوى البغي والعدوان.',
      'قد يهزم الله أعتى الجيوش بأصغر جنده ليُري البشر حدود قوتهم.',
      'كانت حادثة الفيل إرهاصاً ومقدمةً تاريخية عظيمة لميلاد النبي الخاتم ﷺ.',
    ],
    lessonsEn: [
      'Allah protects His sacred sanctuaries regardless of how overwhelming an aggressor appears.',
      'The mightiest empires can be humbled by the smallest of Allah’s creatures.',
      'The Year of the Elephant heralded the imminent birth of the final Messenger ﷺ.',
    ],
    classicalSourceAr: 'سيرة ابن هشام وتفسير ابن كثير لسورة الفيل',
    classicalSourceEn: 'Seerah Ibn Hisham & Tafsir Ibn Kathir on Surah Al-Fil',
    keywords: ['اصحاب الفيل', 'أصحاب الفيل', 'ابرهة', 'عام الفيل', 'سورة الفيل', 'people of the elephant'],
  },
];

export const QURAN_STORIES: QuranStoryEntry[] = [
  ...QURAN_STORIES_PART1,
  ...QURAN_STORIES_PART2,
  ...QURAN_STORIES_PART3,
];
