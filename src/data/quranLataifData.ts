import type { AppLocale } from '../i18n/languages';
import { QURAN_LATAIF_FACTS_PART2 } from './quranLataifDataPart2';

export type QuranLataifCategory =
  | 'surah_wonders'
  | 'numbers_structure'
  | 'sajdahs_revelation'
  | 'prophets_beings'
  | 'virtues_names';

export interface QuranLataifItem {
  id: string;
  category: QuranLataifCategory;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  detailAr: string;
  detailEn: string;
  verseRefAr?: string;
  verseRefEn?: string;
  surahNumber?: number;
  ayahNumber?: number;
  keywords: string[];
}

export interface LataifUiStrings {
  badge: string;
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  allCategories: string;
  openSurah: string;
  listen: string;
  resultsCount: string;
  noResults: string;
  categories: Record<QuranLataifCategory, string>;
}

export const LATAIF_UI_9: Record<AppLocale, LataifUiStrings> = {
  ar: {
    badge: 'التفسير وعلوم القرآن · لطائف وحقائق موثّقة',
    title: 'لطائف وحقائق القرآن الكريم (سؤال وجواب)',
    subtitle:
      '٩٠ حقيقة ولطيفة قرآنية موثّقة من علوم القرآن والتفسير المعتمد: خصائص السور، السجدات، الأرقام الثابتة، المكي والمدني، وفضائل السور.',
    searchPlaceholder: 'ابحث مثل: سورة فيها بسملتين، أطول آية، عدد السجدات، بدون بسملة...',
    allCategories: 'كل الأبواب',
    openSurah: 'افتح السورة في المصحف',
    listen: 'استمع للجواب',
    resultsCount: 'حقيقة ولطيفة موثّقة',
    noResults: 'لا توجد نتائج مطابقة لبحثك، جرّب كلمة أخرى.',
    categories: {
      surah_wonders: 'خصائص السور ولطائفها',
      numbers_structure: 'أرقام وبناء المصحف',
      sajdahs_revelation: 'السجدات والنزول',
      prophets_beings: 'الأنبياء والكائنات والأعلام',
      virtues_names: 'فضائل السور وأسماؤها',
    },
  },
  en: {
    badge: 'Tafsir & Quranic Sciences · Verified Q&A',
    title: 'Quranic Facts & Lataif (Q&A)',
    subtitle:
      '90 authenticated Quranic facts from classical Quranic sciences: unique Surah features, prostration verses, structure, revelation, and Surah virtues.',
    searchPlaceholder: 'Search e.g. two Basmalas, longest Ayah, no Basmala, Sajdah...',
    allCategories: 'All Categories',
    openSurah: 'Open Surah in Mushaf',
    listen: 'Listen to Answer',
    resultsCount: 'verified facts',
    noResults: 'No matching facts found. Try another keyword.',
    categories: {
      surah_wonders: 'Unique Surah Features',
      numbers_structure: 'Mushaf Structure & Numbers',
      sajdahs_revelation: 'Sajdahs & Revelation',
      prophets_beings: 'Prophets, Figures & Creation',
      virtues_names: 'Surah Names & Virtues',
    },
  },
  es: {
    badge: 'Tafsir y Ciencias del Corán · Preguntas y Respuestas',
    title: 'Hechos y Sutilidades del Corán',
    subtitle:
      '90 datos verificados de las ciencias coránicas: rasgos de suras, prosternaciones, estructura, revelación y virtudes.',
    searchPlaceholder: 'Buscar: dos Basmalas, aleya más larga, sin Basmala...',
    allCategories: 'Todas las categorías',
    openSurah: 'Abrir sura en el Mushaf',
    listen: 'Escuchar respuesta',
    resultsCount: 'hechos verificados',
    noResults: 'No se encontraron resultados.',
    categories: {
      surah_wonders: 'Rasgos únicos de suras',
      numbers_structure: 'Estructura y números',
      sajdahs_revelation: 'Prosternaciones y revelación',
      prophets_beings: 'Profetas y creación',
      virtues_names: 'Nombres y virtudes',
    },
  },
  fr: {
    badge: 'Tafsir & Sciences du Coran · Questions-Réponses',
    title: 'Faits et Subtilités du Coran',
    subtitle:
      '90 faits coraniques vérifiés : particularités des sourates, prosternations, structure, révélation et mérites.',
    searchPlaceholder: 'Rechercher : deux Basmalas, verset le plus long, sans Basmala...',
    allCategories: 'Toutes les catégories',
    openSurah: 'Ouvrir la sourate',
    listen: 'Écouter la réponse',
    resultsCount: 'faits vérifiés',
    noResults: 'Aucun résultat trouvé.',
    categories: {
      surah_wonders: 'Particularités des sourates',
      numbers_structure: 'Structure et chiffres',
      sajdahs_revelation: 'Prosternations & Révélation',
      prophets_beings: 'Prophètes et création',
      virtues_names: 'Noms et mérites',
    },
  },
  nl: {
    badge: 'Tafsir & Koranwetenschappen · Vraag & Antwoord',
    title: 'Koranfeiten & Bijzonderheden',
    subtitle:
      '90 geverifieerde Koranfeiten: unieke soera-kenmerken, neerknielingen, opbouw, openbaring en deugden.',
    searchPlaceholder: 'Zoek bijv. twee Basmala’s, langste vers, zonder Basmala...',
    allCategories: 'Alle categorieën',
    openSurah: 'Open soera in Mushaf',
    listen: 'Beluister antwoord',
    resultsCount: 'geverifieerde feiten',
    noResults: 'Geen resultaten gevonden.',
    categories: {
      surah_wonders: 'Unieke soera-kenmerken',
      numbers_structure: 'Opbouw & getallen',
      sajdahs_revelation: 'Sajdahs & openbaring',
      prophets_beings: 'Profeten & schepping',
      virtues_names: 'Namen & deugden',
    },
  },
  de: {
    badge: 'Tafsir & Koranwissenschaften · Frage & Antwort',
    title: 'Koran-Fakten & Feinheiten',
    subtitle:
      '90 geprüfte Koran-Fakten: Besonderheiten der Suren, Niederwerfungen, Aufbau, Offenbarung und Vorzüge.',
    searchPlaceholder: 'Suchen z. B. zwei Basmalas, längster Vers, ohne Basmala...',
    allCategories: 'Alle Kategorien',
    openSurah: 'Sure im Mushaf öffnen',
    listen: 'Antwort anhören',
    resultsCount: 'geprüfte Fakten',
    noResults: 'Keine Ergebnisse gefunden.',
    categories: {
      surah_wonders: 'Besonderheiten der Suren',
      numbers_structure: 'Aufbau & Zahlen',
      sajdahs_revelation: 'Niederwerfungen & Offenbarung',
      prophets_beings: 'Propheten & Geschöpfe',
      virtues_names: 'Namen & Vorzüge',
    },
  },
  tr: {
    badge: 'Tefsir ve Kur’an İlimleri · Soru-Cevap',
    title: 'Kur’an-ı Kerim Latifeleri ve Bilgileri',
    subtitle:
      'Kur’an ilimlerinden doğrulanmış 90 bilgi: sure özellikleri, secde ayetleri, tertip, nüzul ve sure faziletleri.',
    searchPlaceholder: 'Ara: iki besmele, en uzun ayet, besmelesiz sure...',
    allCategories: 'Tüm Kategoriler',
    openSurah: 'Sureyi Mushaf’ta Aç',
    listen: 'Cevabı Dinle',
    resultsCount: 'doğrulanmış bilgi',
    noResults: 'Sonuç bulunamadı.',
    categories: {
      surah_wonders: 'Surelerin Özellikleri',
      numbers_structure: 'Mushaf Yapısı ve Sayılar',
      sajdahs_revelation: 'Secdeler ve Nüzul',
      prophets_beings: 'Peygamberler ve Varlıklar',
      virtues_names: 'Sure İsimleri ve Faziletleri',
    },
  },
  it: {
    badge: 'Tafsir & Scienze del Corano · Domande e Risposte',
    title: 'Fatti e Sottigliezze del Corano',
    subtitle:
      '90 fatti coranici verificati: particolarità delle sure, prosternazioni, struttura del Mushaf, rivelazione e virtù.',
    searchPlaceholder: 'Cerca: due Basmala, versetto più lungo, senza Basmala...',
    allCategories: 'Tutte le categorie',
    openSurah: 'Apri sura nel Mushaf',
    listen: 'Ascolta risposta',
    resultsCount: 'fatti verificati',
    noResults: 'Nessun risultato trovato.',
    categories: {
      surah_wonders: 'Particolarità delle sure',
      numbers_structure: 'Struttura e numeri',
      sajdahs_revelation: 'Prosternazioni & rivelazione',
      prophets_beings: 'Profeti e creazione',
      virtues_names: 'Nomi e virtù',
    },
  },
  id: {
    badge: 'Tafsir & Ulumul Qur’an · Tanya Jawab',
    title: 'Fakta & Keindahan Al-Qur’an',
    subtitle:
      '90 fakta Al-Qur’an terverifikasi: keistimewaan surah, ayat sajadah, struktur mushaf, turunnya wahyu, dan keutamaan surah.',
    searchPlaceholder: 'Cari: dua basmalah, ayat terpanjang, tanpa basmalah...',
    allCategories: 'Semua Kategori',
    openSurah: 'Buka Surah di Mushaf',
    listen: 'Dengarkan Jawaban',
    resultsCount: 'fakta terverifikasi',
    noResults: 'Tidak ada hasil ditemukan.',
    categories: {
      surah_wonders: 'Keistimewaan Surah',
      numbers_structure: 'Struktur & Angka Mushaf',
      sajdahs_revelation: 'Sajadah & Wahyu',
      prophets_beings: 'Nabi & Makhluk',
      virtues_names: 'Nama & Keutamaan Surah',
    },
  },
};

const QURAN_LATAIF_FACTS_PART1: QuranLataifItem[] = [
  {
    id: 'two-basmalas-naml',
    category: 'surah_wonders',
    questionAr: 'ما هي السورة التي ذُكرت فيها البسملة مرتين؟',
    questionEn: 'Which Surah contains the Basmala twice?',
    answerAr: 'سورة النمل (رقم ٢٧)',
    answerEn: 'Surah An-Naml (Chapter 27)',
    detailAr:
      'جاءت البسملة الأولى في مطلع سورة النمل كسائر السور، وجاءت البسملة الثانية في الآية ٣٠ في كتاب سيدنا سليمان عليه السلام إلى ملكة سبأ: ﴿إِنَّهُ مِن سُلَيْمَانَ وَإِنَّهُ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ﴾، وبذلك يكون مجموع البسملات في القرآن ١١٤ بسملة بعدد سوره رغم خلو سورة التوبة منها.',
    detailEn:
      'The first Basmala opens Surah An-Naml, and the second appears in verse 30 in Prophet Sulayman’s letter to the Queen of Sheba, balancing the total count of Basmalas in the Quran to 114.',
    verseRefAr: 'سورة النمل · الآية ٣٠',
    verseRefEn: 'Surah An-Naml 27:30',
    surahNumber: 27,
    ayahNumber: 30,
    keywords: [
      'بسملتين',
      'بسملتان',
      'البسملة مرتين',
      'فيها بسملتين',
      'سورة النمل',
      'الصورة اللي فيها بسملتين',
      'السورة اللي فيها بسملتين',
      'two basmalas',
      'basmala twice',
    ],
  },
  {
    id: 'no-basmala-tawbah',
    category: 'surah_wonders',
    questionAr: 'ما هي السورة الوحيدة التي لا تبدأ بالبسملة؟',
    questionEn: 'Which is the only Surah that does not begin with the Basmala?',
    answerAr: 'سورة التوبة (براءة · رقم ٩)',
    answerEn: 'Surah At-Tawbah (Chapter 9)',
    detailAr:
      'سورة التوبة هي السورة الوحيدة بين سور القرآن الـ ١١٤ التي لا تُفتتح بـ «بسم الله الرحمن الرحيم»، لأنها نزلت بالبراءة من نقض العهود، والبسملة أمان ورحمة، وقد أجمع الصحابة على كتابتها بلا بسملة في المصحف العثماني.',
    detailEn:
      'Surah At-Tawbah is the only chapter not opened with the Basmala because it opens with a declaration of disavowal from treaty-breakers, whereas the Basmala signifies peace and mercy.',
    verseRefAr: 'سورة التوبة · الآية ١',
    verseRefEn: 'Surah At-Tawbah 9:1',
    surahNumber: 9,
    ayahNumber: 1,
    keywords: [
      'بدون بسملة',
      'بلا بسملة',
      'لا تبدأ بالبسملة',
      'مفيهاش بسملة',
      'ما فيها بسملة',
      'سورة التوبة',
      'براءة',
      'no basmala',
      'without basmala',
    ],
  },
  {
    id: 'allah-in-every-ayah-mujadila',
    category: 'surah_wonders',
    questionAr: 'ما هي السورة التي ذُكر فيها لفظ الجلالة «الله» في كل آية من آياتها؟',
    questionEn: 'Which Surah mentions the name "Allah" in every single verse?',
    answerAr: 'سورة المجادلة (رقم ٥٨)',
    answerEn: 'Surah Al-Mujadila (Chapter 58)',
    detailAr:
      'تتكون سورة المجادلة من ٢٢ آية مدنية، ولا تخلو آية واحدة منها من ذكر اسم الله الأعظم «الله» (بل تكرر فيها لفظ الجلالة ٤٠ مرة)، وهو تفرد بديع يرسّخ استشعار معية الله وعلمه وسمعه.',
    detailEn:
      'Every single one of the 22 verses of Surah Al-Mujadila explicitly mentions the name "Allah" (40 times in total), reinforcing deep awareness of God’s all-hearing presence.',
    verseRefAr: 'سورة المجادلة · الآيات ١–٢٢',
    verseRefEn: 'Surah Al-Mujadila 58:1-22',
    surahNumber: 58,
    ayahNumber: 1,
    keywords: [
      'لفظ الجلالة في كل اية',
      'اسم الله في كل اية',
      'سورة المجادلة',
      'كل آية فيها لفظ الجلالة',
      'allah every verse',
    ],
  },
  {
    id: 'two-sajdahs-hajj',
    category: 'sajdahs_revelation',
    questionAr: 'ما هي السورة التي فيها سجدتان من سجدات التلاوة؟',
    questionEn: 'Which Surah contains two verses of prostration (Sajdah)?',
    answerAr: 'سورة الحج (رقم ٢٢)',
    answerEn: 'Surah Al-Hajj (Chapter 22)',
    detailAr:
      'انفردت سورة الحج بوجود سجدتي تلاوة: الأولى في الآية ١٨ ﴿أَلَمْ تَرَ أَنَّ اللَّهَ يَسْجُدُ لَهُ مَن فِي السَّمَاوَاتِ وَمَن فِي الْأَرْضِ...﴾، والثانية في الآية ٧٧ ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا ارْكَعُوا وَاسْجُدُوا...﴾، وقد روي عن عقبة بن عامر رضي الله عنه: «فضّلت سورة الحج بسجدتين».',
    detailEn:
      'Surah Al-Hajj uniquely contains two prostration verses: verse 18 and verse 77.',
    verseRefAr: 'سورة الحج · الآيتان ١٨ و٧٧',
    verseRefEn: 'Surah Al-Hajj 22:18 & 22:77',
    surahNumber: 22,
    ayahNumber: 18,
    keywords: ['سجدتين', 'سجدتان', 'فيها سجدتين', 'سورة الحج', 'two sajdahs'],
  },
  {
    id: 'longest-surah-baqarah',
    category: 'numbers_structure',
    questionAr: 'ما هي أطول سورة في القرآن الكريم وكم عدد آياتها؟',
    questionEn: 'What is the longest Surah in the Quran and how many verses does it have?',
    answerAr: 'سورة البقرة (٢٨٦ آية)',
    answerEn: 'Surah Al-Baqarah (286 verses)',
    detailAr:
      'سورة البقرة هي أطول سور المصحف الشريف، تبلغ ٢٨٦ آية وتمتد على جزأين ونصف تقريباً، وتضم أعظم آية في القرآن (آية الكرسي) وأطول آية فيه (آية الدَّين).',
    detailEn:
      'Surah Al-Baqarah is the longest chapter with 286 verses, spanning nearly two and a half Juz and containing both Ayat al-Kursi and the longest verse (Ayah of Debt).',
    verseRefAr: 'سورة البقرة · ٢٨٦ آية',
    verseRefEn: 'Surah Al-Baqarah (286 verses)',
    surahNumber: 2,
    ayahNumber: 1,
    keywords: ['اطول سورة', 'أطول سورة', 'سورة البقرة', 'عدد ايات البقرة', 'longest surah'],
  },
  {
    id: 'shortest-surah-kawthar',
    category: 'numbers_structure',
    questionAr: 'ما هي أقصر سورة في القرآن الكريم؟',
    questionEn: 'What is the shortest Surah in the Noble Quran?',
    answerAr: 'سورة الكوثر (٣ آيات · ١٠ كلمات)',
    answerEn: 'Surah Al-Kawthar (3 verses, 10 words)',
    detailAr:
      'سورة الكوثر هي أقصر سورة في كتاب الله من حيث عدد الكلمات والحروف (٣ آيات وعشر كلمات)، وتشاركها في عدد الآيات (٣ آيات) سورتا العصر والنصر لكنهما أطول منها في الكلمات.',
    detailEn:
      'Surah Al-Kawthar is the shortest chapter by words and letters (3 verses, 10 words). Al-Asr and An-Nasr also have 3 verses but more words.',
    verseRefAr: 'سورة الكوثر · ٣ آيات',
    verseRefEn: 'Surah Al-Kawthar (3 verses)',
    surahNumber: 108,
    ayahNumber: 1,
    keywords: ['اقصر سورة', 'أقصر سورة', 'سورة الكوثر', 'shortest surah'],
  },
  {
    id: 'longest-ayah-dayn',
    category: 'numbers_structure',
    questionAr: 'ما هي أطول آية في القرآن الكريم؟',
    questionEn: 'What is the longest verse (Ayah) in the Noble Quran?',
    answerAr: 'آية الدَّين (سورة البقرة · الآية ٢٨٢)',
    answerEn: 'The Verse of Debt (Surah Al-Baqarah 2:282)',
    detailAr:
      'تُعرف بآية الدَّين أو آية المداينة، وتغطي صفحة كاملة من المصحف الشريف، وفيها تشريع دقيق لتوثيق العقود والديون والكتابة والشهود حفظاً لحقوق الناس ومنعاً للنزاع.',
    detailEn:
      'Known as Ayat ad-Dayn (2:282), it spans a full page of the Mushaf and establishes ethical documentation, witnesses, and fairness in financial contracts.',
    verseRefAr: 'سورة البقرة · الآية ٢٨٢',
    verseRefEn: 'Surah Al-Baqarah 2:282',
    surahNumber: 2,
    ayahNumber: 282,
    keywords: ['اطول اية', 'أطول آية', 'اية الدين', 'آية الدين', 'البقرة 282', 'longest ayah', 'longest verse'],
  },
  {
    id: 'greatest-ayah-kursi',
    category: 'virtues_names',
    questionAr: 'ما هي أعظم آية في كتاب الله؟',
    questionEn: 'What is the greatest verse in the Book of Allah?',
    answerAr: 'آية الكرسي (سورة البقرة · الآية ٢٥٥)',
    answerEn: 'Ayat al-Kursi (Surah Al-Baqarah 2:255)',
    detailAr:
      'ثبت في صحيح مسلم أن النبي ﷺ سأل أُبيّ بن كعب رضي الله عنه: «أيُّ آية في كتاب الله أعظم؟» قال: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ﴾ فضرب النبي ﷺ في صدره وقال: «لِيَهْنِك العلم أبا المنذر»، لأنها جمعت أصول التوحيد والأسماء والصفات.',
    detailEn:
      'Authenticated in Sahih Muslim when the Prophet ﷺ affirmed Ubayy ibn Ka’b’s answer that Ayat al-Kursi is the greatest verse because it encapsulates God’s pure Oneness and Majesty.',
    verseRefAr: 'سورة البقرة · الآية ٢٥٥',
    verseRefEn: 'Surah Al-Baqarah 2:255',
    surahNumber: 2,
    ayahNumber: 255,
    keywords: ['اعظم اية', 'أعظم آية', 'اية الكرسي', 'آية الكرسي', 'greatest verse', 'ayat al kursi'],
  },
  {
    id: 'greatest-surah-fatihah',
    category: 'virtues_names',
    questionAr: 'ما هي أعظم سورة في القرآن الكريم؟',
    questionEn: 'What is the greatest Surah in the Noble Quran?',
    answerAr: 'سورة الفاتحة (أمّ الكتاب والسبع المثاني)',
    answerEn: 'Surah Al-Fatihah (The Opening)',
    detailAr:
      'قال النبي ﷺ لأبي سعيد بن المعلى في صحيح البخاري: «لأعلمنك أعظم سورة في القرآن... الحمد لله رب العالمين، هي السبع المثاني والقرآن العظيم الذي أوتيته».',
    detailEn:
      'In Sahih al-Bukhari, the Prophet ﷺ taught Abu Sa’id ibn al-Mu’alla that Al-Fatihah is the greatest Surah and the Seven Oft-Repeated Verses.',
    verseRefAr: 'سورة الفاتحة · الآيات ١–٧',
    verseRefEn: 'Surah Al-Fatihah 1:1-7',
    surahNumber: 1,
    ayahNumber: 1,
    keywords: ['اعظم سورة', 'أعظم سورة', 'سورة الفاتحة', 'السبع المثاني', 'ام الكتاب', 'greatest surah'],
  },
  {
    id: 'third-of-quran-ikhlas',
    category: 'virtues_names',
    questionAr: 'ما هي السورة التي تعدل ثلث القرآن الكريم؟',
    questionEn: 'Which Surah is equal in reward to one-third of the Quran?',
    answerAr: 'سورة الإخلاص ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾',
    answerEn: 'Surah Al-Ikhlas (Chapter 112)',
    detailAr:
      'ثبت في الصحيحين أن النبي ﷺ قال: «أيعجز أحدكم أن يقرأ في ليلة ثلث القرآن؟ ... ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾ تعدل ثلث القرآن»، لأن مقاصد القرآن ثلاثة: التوحيد والأحكام والقصص، وسورة الإخلاص خالصة للتوحيد.',
    detailEn:
      'Confirmed in Sahih al-Bukhari and Muslim: Surah Al-Ikhlas equals one-third of the Quran because the Quran’s core themes are monotheism, laws, and narratives, and Al-Ikhlas is pure monotheism.',
    verseRefAr: 'سورة الإخلاص · رقم ١١٢',
    verseRefEn: 'Surah Al-Ikhlas (112)',
    surahNumber: 112,
    ayahNumber: 1,
    keywords: ['ثلث القران', 'ثلث القرآن', 'سورة الاخلاص', 'قل هو الله احد', 'one third of quran'],
  },
  {
    id: 'shortest-ayah-mudhammatan',
    category: 'numbers_structure',
    questionAr: 'ما هي أقصر آية في القرآن الكريم؟',
    questionEn: 'What are the shortest verses in the Quran?',
    answerAr: 'آيات الحروف المقطّعة مثل ﴿طه﴾ و﴿يس﴾ و﴿حم﴾، ومن الكلمات التامة ﴿مُدْهَامَّتَانِ﴾ و﴿ثُمَّ نَظَرَ﴾',
    answerEn: 'Disconnected letters like "Ta-Ha" and "Ya-Sin"; among full words: "Mudhammatan" (55:64)',
    detailAr:
      'أقصر الآيات رسماً وحروفاً هي الحروف المقطّعة المعتبرة آية مستقلة في العدّ الكوفي مثل ﴿طه﴾ و﴿يس﴾ و﴿حم﴾، أما أقصر آية من كلمة واحدة ذات معنى تام فهي ﴿مُدْهَامَّتَانِ﴾ في سورة الرحمن (الآية ٦٤)، و﴿وَالضُّحَىٰ﴾ و﴿وَالْفَجْرِ﴾.',
    detailEn:
      'By letter count, standalone opening letters like Ta-Ha (20:1) and Ya-Sin (36:1) are shortest; as a single complete descriptive word, "Mudhammatan" (Surah Ar-Rahman 55:64) stands out.',
    verseRefAr: 'سورة الرحمن · الآية ٦٤',
    verseRefEn: 'Surah Ar-Rahman 55:64',
    surahNumber: 55,
    ayahNumber: 64,
    keywords: ['اقصر اية', 'أقصر آية', 'مدهامتان', 'طه', 'يس', 'shortest verse', 'shortest ayah'],
  },
  {
    id: 'total-surahs-114',
    category: 'numbers_structure',
    questionAr: 'كم عدد سور القرآن الكريم؟ وكم عدد أجزائه وأحزابه؟',
    questionEn: 'How many Surahs, Juz, and Hizbs are in the Noble Quran?',
    answerAr: '١١٤ سورة، و٣٠ جزءاً، و٦٠ حزباً (و٢٤٠ ربعاً)',
    answerEn: '114 Surahs, 30 Juz (parts), and 60 Hizbs',
    detailAr:
      'يتألف المصحف الشريف بالإجماع من ١١٤ سورة تبدأ بالفاتحة وتُختم بالناس، وقسّمه العلماء للتيسير في القراءة والختم الشهري إلى ٣٠ جزءاً، وكل جزء إلى حزبين (٦٠ حزباً)، وكل حزب إلى أربعة أرباع (٢٤٠ ربعاً).',
    detailEn:
      'The Mushaf unanimously consists of 114 chapters from Al-Fatihah to An-Nas, divided for monthly recitation into 30 Juz, 60 Hizbs, and 240 quarters.',
    surahNumber: 1,
    keywords: ['عدد السور', 'كم سورة', 'عدد الاجزاء', 'عدد الاحزاب', '114 سورة', 'how many surahs', 'juz'],
  },
  {
    id: 'total-ayahs-6236',
    category: 'numbers_structure',
    questionAr: 'كم عدد آيات القرآن الكريم؟',
    questionEn: 'How many verses (Ayahs) are in the Noble Quran?',
    answerAr: '٦٢٣٦ آية في العدّ الكوفي (مصحف المدينة والطبعة الأميرية المصرية)',
    answerEn: '6,236 verses (Kufic count used in standard Mushafs)',
    detailAr:
      'في العدّ الكوفي المروي عن الإمام علي بن أبي طالب رضي الله عنه — وهو المعتمد في مصحف القاهرة والمدينة المنورة برواية حفص عن عاصم — يبلغ عدد الآيات ٦٢٣٦ آية (غير البسملات في أوائل السور سوى الفاتحة)، علماً بأن النص القرآني واحد بإجماع الأمة وإنما يختلف موضع الوقف والعد بين مدارس العدّ الكوفي والمدني والمكي والشامي والبصري.',
    detailEn:
      'In the widely printed Kufic verse-numbering standard (Hafs an Asim), the count is 6,236 verses. All classical numbering schools agree on the exact same words and letters, differing only on verse-break markers.',
    keywords: ['عدد الايات', 'كم اية في القران', '6236', 'عدد آيات القرآن', 'how many verses'],
  },
  {
    id: 'makki-vs-madani',
    category: 'sajdahs_revelation',
    questionAr: 'كم عدد السور المكية والسور المدنية؟ وما الفرق بينهما؟',
    questionEn: 'How many Surahs are Makki vs. Madani, and what distinguishes them?',
    answerAr: '٨٦ سورة مكية و٢٨ سورة مدنية (وفق الراجح في ترتيب المصحف الشريف)',
    answerEn: '86 Makki Surahs and 28 Madani Surahs (standard classification)',
    detailAr:
      'الراجح عند جمهور علماء علوم القرآن أن المكي ما نزل قبل الهجرة النبوية الشريفة — ولو نزل بغير مكة — والمدني ما نزل بعد الهجرة — ولو نزل بمكة عام الفتح. والمكي يركّز على التوحيد واليوم الآخر وقصص الأنبياء، بينما المدني يفصّل التشريعات والعبادات وبناء المجتمع.',
    detailEn:
      'According to the majority scholarly definition, Makki verses were revealed before the Hijrah (migration) and focus on creed and accountability, while Madani verses were revealed after the Hijrah and detail laws and community ethics.',
    keywords: ['السور المكية', 'السور المدنية', 'كم سورة مكية', 'كم سورة مدنية', 'makki', 'madani'],
  },
  {
    id: 'total-sajdahs-15',
    category: 'sajdahs_revelation',
    questionAr: 'كم عدد سجدات التلاوة في القرآن الكريم؟',
    questionEn: 'How many verses of prostration (Sajdah at-Tilawah) are in the Quran?',
    answerAr: '١٥ سجدة (عند الشافعية والحنابلة والمثبتة في المصحف الشريف)، و١٤ عند الحنفية، و١١ عند المالكية',
    answerEn: '15 prostration places marked in standard Mushafs',
    detailAr:
      'السجدات الـ ١٥ المثبتة في المصحف هي في سور: الأعراف (٢٠٦)، الرعد (١٥)، النحل (٥٠)، الإسراء (١٠٩)، مريم (٥٨)، الحج (١٨ و٧٧)، الفرقان (٦٠)، النمل (٢٦)، السجدة (١٥)، ص (٢٤)، فصلت (٣٨)، النجم (٦٢)، الانشقاق (٢١)، والعلق (١٩).',
    detailEn:
      'The 15 prostrations occur in: Al-A’raf, Ar-Ra’d, An-Nahl, Al-Isra, Maryam, Al-Hajj (twice), Al-Furqan, An-Naml, As-Sajdah, Sad, Fussilat, An-Najm, Al-Inshiqaq, and Al-Alaq.',
    surahNumber: 32,
    ayahNumber: 15,
    keywords: ['عدد السجدات', 'كم سجدة في القران', 'سجدات التلاوة', '15 سجدة', 'sajdah count'],
  },
  {
    id: 'first-revealed-alaq',
    category: 'sajdahs_revelation',
    questionAr: 'ما أول ما نزل من القرآن الكريم على الإطلاق؟',
    questionEn: 'What were the very first verses revealed in the Quran?',
    answerAr: 'أول خمس آيات من سورة العلق ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ...﴾',
    answerEn: 'The first five verses of Surah Al-Alaq (96:1-5)',
    detailAr:
      'ثبت في الصحيحين عن أم المؤمنين عائشة رضي الله عنها أن أول ما نزل على النبي ﷺ في غار حراء هو صدر سورة العلق: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ...﴾، فكان مفتاح الرسالة الخاتمة العلم والقراءة باسم الله.',
    detailEn:
      'Confirmed in Sahih al-Bukhari and Muslim via Aisha (RA): the first revelation in Cave Hira was Surah Al-Alaq 96:1-5, opening the final message with "Read in the name of your Lord".',
    verseRefAr: 'سورة العلق · الآيات ١–٥',
    verseRefEn: 'Surah Al-Alaq 96:1-5',
    surahNumber: 96,
    ayahNumber: 1,
    keywords: ['اول ما نزل', 'أول ما نزل', 'اقرا', 'سورة العلق', 'first revealed'],
  },
  {
    id: 'last-revealed-baqarah-281',
    category: 'sajdahs_revelation',
    questionAr: 'ما آخر آية نزلت من القرآن الكريم على القول الراجح؟',
    questionEn: 'What is the last verse revealed in the Quran according to the strongest scholarly view?',
    answerAr: '﴿وَاتَّقُوا يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ...﴾ (سورة البقرة · الآية ٢٨١)',
    answerEn: 'Surah Al-Baqarah 2:281 ("And fear a Day when you will be returned to Allah...")',
    detailAr:
      'صحّ عن ابن عباس رضي الله عنهما أن آخر آية نزلت هي آية ٢٨١ من سورة البقرة، وعاش بعدها النبي ﷺ تسع ليالٍ (وقيل سبعاً أو إحدى وعشرين ليلة) ثم انتقل إلى الرفيق الأعلى. أما آخر سورة نزلت كاملة فهي سورة النصر ﴿إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ﴾.',
    detailEn:
      'Narrated authentically from Ibn Abbas: Al-Baqarah 2:281 was the final individual verse revealed shortly before the Prophet’s passing, while Surah An-Nasr was the last complete Surah revealed.',
    verseRefAr: 'سورة البقرة · الآية ٢٨١',
    verseRefEn: 'Surah Al-Baqarah 2:281',
    surahNumber: 2,
    ayahNumber: 281,
    keywords: ['اخر ما نزل', 'آخر آية نزلت', 'واتقوا يوما ترجعون فيه الى الله', 'اخر سورة نزلت', 'last revealed'],
  },
  {
    id: 'first-complete-surah-fatihah',
    category: 'sajdahs_revelation',
    questionAr: 'ما أول سورة نزلت كاملةً دفعة واحدة؟',
    questionEn: 'Which Surah was the first to be revealed completely in one instance?',
    answerAr: 'سورة الفاتحة (وقيل سورة المدثر، والأشهر عند الجمهور الفاتحة)',
    answerEn: 'Surah Al-Fatihah (majority scholarly view)',
    detailAr:
      'نزلت سورة العلق والمدثر والمزمل متفرقةً في بدايات الوحي، أما أول سورة نزلت كاملةً من أولها إلى آخرها فهي سورة الفاتحة، وكذلك نزلت سورة الأنعام في مكة جملةً واحدة يشيّعها سبعون ألف ملك.',
    detailEn:
      'While openings of Al-Alaq and Al-Muddaththir came first in parts, Al-Fatihah was the first Surah revealed completely from start to finish.',
    surahNumber: 1,
    keywords: ['اول سورة نزلت كاملة', 'نزلت كاملة', 'الفاتحة', 'الانعام', 'first complete surah'],
  },
  {
    id: 'revelation-duration-23',
    category: 'sajdahs_revelation',
    questionAr: 'كم استمرت مدة نزول القرآن الكريم؟',
    questionEn: 'Over how many years was the Noble Quran revealed?',
    answerAr: '٢٣ سنة (١٣ سنة في مكة المكرمة و١٠ سنوات في المدينة المنورة)',
    answerEn: '23 years (13 years in Makkah and 10 years in Madinah)',
    detailAr:
      'نزل القرآن الكريم منجّماً (مفرّقاً) على قلب النبي ﷺ خلال ثلاث وعشرين سنة ليثبت به فؤاده ويواكب تربية الأمة ووقائع الدعوة: ﴿وَقُرْآنًا فَرَقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ﴾.',
    detailEn:
      'The Quran was revealed gradually over 23 years—13 in Makkah and 10 in Madinah—to strengthen the Prophet’s heart and nurture the community step by step.',
    surahNumber: 17,
    ayahNumber: 106,
    keywords: ['مدة نزول القران', 'كم سنة نزل القران', '23 سنة', 'revelation duration'],
  },
  {
    id: 'surah-without-fa',
    category: 'surah_wonders',
    questionAr: 'ما هي السورة التي تخلو تماماً من حرف الفاء؟',
    questionEn: 'Which Surah contains zero occurrences of the Arabic letter Fa (ف)?',
    answerAr: 'سورة الفاتحة (تخلو من ٧ حروف: ث، ج، خ، ز، ش، ظ، ف)',
    answerEn: 'Surah Al-Fatihah (omits 7 letters including Fa)',
    detailAr:
      'من لطائف سورة الفاتحة أنها خلت من سبعة حروف عربية هي (الثاء، الجيم، الخاء، الزاي، الشين، الظاء، الفاء)، بينما تحتوي آيتا آل عمران (١٥٤) والفتح (٢٩) على جميع حروف الهجاء العربية الـ ٢٨!',
    detailEn:
      'Surah Al-Fatihah omits 7 Arabic letters (tha, jim, kha, zay, shin, za, fa), whereas two verses—Aal-Imran 3:154 and Al-Fath 48:29—contain every single one of the 28 Arabic letters.',
    surahNumber: 1,
    keywords: ['بدون حرف الفاء', 'تخلو من الفاء', 'حروف الهجاء كلها', 'جميع الحروف العربية', 'all arabic letters'],
  },
  {
    id: 'verses-all-28-letters',
    category: 'surah_wonders',
    questionAr: 'ما هما الآيتان اللتان جمعتا جميع حروف اللغة العربية الـ ٢٨؟',
    questionEn: 'Which two verses contain all 28 letters of the Arabic alphabet?',
    answerAr: 'آية ١٥٤ من سورة آل عمران، وآية ٢٩ (الأخيرة) من سورة الفتح',
    answerEn: 'Surah Aal-Imran 3:154 and Surah Al-Fath 48:29',
    detailAr:
      'أشار علماء علوم القرآن كالإمام السيوطي في «الإتقان» إلى أن آية ﴿ثُمَّ أَنزَلَ عَلَيْكُم مِّن بَعْدِ الْغَمِّ أَمَنَةً نُّعَاسًا...﴾ (آل عمران ١٥٤) وآية ﴿مُّحَمَّدٌ رَّسُولُ اللَّهِ وَالَّذِينَ مَعَهُ...﴾ (الفتح ٢٩) جمعت كل منهما حروف المعجم الثمانية والعشرين كاملةً.',
    detailEn:
      'Classical scholars such as Imam as-Suyuti noted in Al-Itqan that both Aal-Imran 3:154 and Al-Fath 48:29 contain all 28 letters of the Arabic alphabet.',
    verseRefAr: 'سورة الفتح · الآية ٢٩',
    verseRefEn: 'Surah Al-Fath 48:29',
    surahNumber: 48,
    ayahNumber: 29,
    keywords: ['جميع حروف اللغة العربية', '28 حرف', 'حروف الهجاء', 'الفتح 29', 'آل عمران 154'],
  },
  {
    id: 'surah-without-ra',
    category: 'surah_wonders',
    questionAr: 'ما هي السورة التي تخلو من حرف الميم؟ وما السورة التي تخلو من حرف الراء؟',
    questionEn: 'Which Surah has no letter Mim (م), and which has no letter Ra (ر)?',
    answerAr: 'سورة الكوثر تخلو من حرف الميم (م)، وسورة الإخلاص تخلو من حرف الراء (ر)',
    answerEn: 'Surah Al-Kawthar has no Mim (م); Surah Al-Ikhlas has no Ra (ر)',
    detailAr:
      'تخلو سورة الكوثر من حرف الميم تماماً مع قصرها وفصاحتها، وتخلو سورة الإخلاص من حرف الراء مع إخلاصها للتوحيد، كما تخلو سورة الإخلاص أيضاً من حرف الفاء والسين.',
    detailEn:
      'Surah Al-Kawthar contains no letter Mim, while Surah Al-Ikhlas contains no letter Ra.',
    surahNumber: 108,
    keywords: ['بدون حرف الميم', 'بدون حرف الراء', 'تخلو من الميم', 'الكوثر', 'الاخلاص'],
  },
  {
    id: 'surah-ends-with-letter-sin',
    category: 'surah_wonders',
    questionAr: 'ما هي السورة التي تنتهي جميع آياتها بحرف السين؟ والتي تنتهي جميعها بحرف الدال؟',
    questionEn: 'Which Surah ends every verse with Sin (س), and which with Dal (د)?',
    answerAr: 'سورة الناس تنتهي جميع آياتها بحرف السين، وسورتا الإخلاص والمسد تنتهيان بحرف الدال',
    answerEn: 'Surah An-Nas ends every verse with Sin; Al-Ikhlas & Al-Masad end with Dal',
    detailAr:
      'من جمال الفاصلة القرآنية أن سورة الناس تنتهي كل آياتها بالسين المهموسة المناسبة لدفع الوسوسة، وتنتهي سورة الإخلاص بالدال المقلقلة القوية المناسبة لإثبات التوحيد، كما تنتهي سورة القمر بجميع آياتها الـ ٥٥ بحرف الراء!',
    detailEn:
      'Every verse of An-Nas closes with the soft Sin, Al-Ikhlas with the resonant Dal, and all 55 verses of Surah Al-Qamar close with the letter Ra.',
    surahNumber: 54,
    keywords: ['تنتهي بحرف السين', 'تنتهي بحرف الراء', 'سورة القمر', 'سورة الناس', 'فواصل الايات'],
  },
  {
    id: 'surahs-named-after-animals',
    category: 'prophets_beings',
    questionAr: 'ما هي السور التي سُمّيت بأسماء حيوانات أو حشرات أو طيور؟',
    questionEn: 'Which Surahs are named after animals, insects, or birds?',
    answerAr: '٦ سور: البقرة، الأنعام، النحل، النمل، العنكبوت، والفيل',
    answerEn: '6 Surahs: Al-Baqarah, Al-An’am, An-Nahl, An-Naml, Al-Ankabut, and Al-Fil',
    detailAr:
      'سُمّيت ست سور في المصحف الشريف بأسماء كائنات حية لما فيها من العبر والآيات الكونية والقصصية: البقرة (٢)، الأنعام (٦)، النحل (١٦)، النمل (٢٧)، العنكبوت (٢٩)، والفيل (١٠٥).',
    detailEn:
      'Six Surahs bear animal or insect titles: The Cow (2), The Cattle (6), The Bee (16), The Ant (27), The Spider (29), and The Elephant (105).',
    surahNumber: 16,
    keywords: ['سور باسماء حيوانات', 'سورة الحيوانات', 'النحل', 'النمل', 'العنكبوت', 'الفيل', 'animals surahs'],
  },
  {
    id: 'surahs-named-after-prophets',
    category: 'prophets_beings',
    questionAr: 'ما هي السور التي سُمّيت بأسماء الأنبياء عليهم السلام؟',
    questionEn: 'Which Surahs are named directly after Prophets?',
    answerAr: '٦ سور: يونس، هود، يوسف، إبراهيم، محمد ﷺ، ونوح',
    answerEn: '6 Surahs: Yunus, Hud, Yusuf, Ibrahim, Muhammad ﷺ, and Nuh',
    detailAr:
      'سُمّيت ست سور بأسماء ستة أنبياء صراحةً: يونس (١٠)، هود (١١)، يوسف (١٢)، إبراهيم (١٤)، محمد (٤٧)، ونوح (٧١)، كما سُمّيت سورة باسم «الأنبياء» (٢١)، وسورة باسم «مريم» (١٩)، وسورة باسم «لقمان» (٣١).',
    detailEn:
      'Six chapters carry the personal names of Prophets: Yunus, Hud, Yusuf, Ibrahim, Muhammad ﷺ, and Nuh—in addition to Surah Al-Anbiya (The Prophets), Maryam, and Luqman.',
    surahNumber: 21,
    keywords: ['سور باسماء الانبياء', 'اسماء الانبياء سور', 'يونس هود يوسف ابراهيم محمد نوح', 'prophets surahs'],
  },
  {
    id: 'only-woman-named-maryam',
    category: 'prophets_beings',
    questionAr: 'من هي المرأة الوحيدة التي صُرّح باسمها في القرآن الكريم؟',
    questionEn: 'Who is the only woman mentioned explicitly by name in the Quran?',
    answerAr: 'السيدة مريم ابنة عمران عليها السلام (ذُكرت ٣٤ مرة، وسُمّيت سورة كاملة باسمها)',
    answerEn: 'Lady Maryam (Mary), mother of Prophet Isa (mentioned 34 times)',
    detailAr:
      'السيدة مريم عليها السلام هي المرأة الوحيدة التي ورد اسمها صريحاً في كتاب الله (٣٤ موضعاً)، بل سُمّيت السورة التاسعة عشرة باسمها تكريماً لطهرها واصطفائها: ﴿يَا مَرْيَمُ إِنَّ اللَّهَ اصْطَفَاكِ وَطَهَّرَكِ وَاصْطَفَاكِ عَلَىٰ نِسَاءِ الْعَالَمِينَ﴾.',
    detailEn:
      'Lady Maryam is the only woman named explicitly in the Quran (34 times) and has Surah 19 named after her in honor of her purity and devotion.',
    verseRefAr: 'سورة آل عمران · الآية ٤٢',
    verseRefEn: 'Surah Aal-Imran 3:42',
    surahNumber: 19,
    ayahNumber: 16,
    keywords: ['المرأة الوحيدة', 'المرأه الوحيده', 'السيدة مريم', 'اسم امرأة في القران', 'only woman named'],
  },
  {
    id: 'only-companion-named-zayd',
    category: 'prophets_beings',
    questionAr: 'من هو الصحابي الوحيد الذي صُرّح باسمه في القرآن الكريم؟',
    questionEn: 'Who is the only Companion (Sahabi) named explicitly in the Quran?',
    answerAr: 'زيد بن حارثة رضي الله عنه (سورة الأحزاب · الآية ٣٧)',
    answerEn: 'Zayd ibn Harithah (RA) in Surah Al-Ahzab 33:37',
    detailAr:
      'الصحابي الجليل زيد بن حارثة رضي الله عنه هو الوحيد من الصحابة الذي ذُكر اسمه صراحةً في القرآن الكريم في قوله تعالى: ﴿فَلَمَّا قَضَىٰ زَيْدٌ مِّنْهَا وَطَرًا زَوَّجْنَاكَهَا﴾ لإبطال التبني الجاهلي وبيان حكمه التشريعي.',
    detailEn:
      'Zayd ibn Harithah (RA) is the sole Companion mentioned by name in the Quran (33:37) in the context of abolishing pre-Islamic legal adoption practices.',
    verseRefAr: 'سورة الأحزاب · الآية ٣٧',
    verseRefEn: 'Surah Al-Ahzab 33:37',
    surahNumber: 33,
    ayahNumber: 37,
    keywords: ['الصحابي الوحيد', 'زيد بن حارثة', 'صحابي ذكر اسمه في القران', 'only companion named'],
  },
  {
    id: 'most-mentioned-prophet-musa',
    category: 'prophets_beings',
    questionAr: 'من هو أكثر الأنبياء ذكراً بالاسم في القرآن الكريم؟',
    questionEn: 'Which Prophet is mentioned by name the most times in the Quran?',
    answerAr: 'سيدنا موسى عليه السلام (ذُكر ١٣٦ مرة)',
    answerEn: 'Prophet Musa (Moses) — mentioned 136 times',
    detailAr:
      'يتصدر سيدنا موسى عليه السلام قائمة الأنبياء ذكراً في القرآن بـ ١٣٦ موضعاً، يليه سيدنا إبراهيم عليه السلام (٦٩ مرة)، ثم سيدنا نوح عليه السلام (٤٣ مرة)، ثم سيدنا يوسف عليه السلام (٢٧ مرة)، وسيدنا عيسى عليه السلام (٢٥ مرة بالاسم).',
    detailEn:
      'Prophet Musa is named 136 times, followed by Ibrahim (69), Nuh (43), Yusuf (27), and Isa (25 by name, plus titles like Al-Masih).',
    surahNumber: 28,
    ayahNumber: 3,
    keywords: ['اكثر نبي ذكر', 'أكثر الأنبياء ذكرا', 'سيدنا موسى', '136 مرة', 'most mentioned prophet'],
  },
  {
    id: 'prophets-count-25',
    category: 'prophets_beings',
    questionAr: 'كم عدد الأنبياء والرسل الذين ذُكرت أسماؤهم في القرآن الكريم؟',
    questionEn: 'How many Prophets are explicitly named in the Quran?',
    answerAr: '٢٥ نبياً ورسولاً (ذُكر ١٨ منهم في أربع آيات متتالية بسورة الأنعام)',
    answerEn: '25 Prophets (18 of them listed consecutively in Surah Al-An’am 6:83-86)',
    detailAr:
      'ذكر الله تعالى في سورة الأنعام (الآيات ٨٣–٨٦) ثمانية عشر نبياً في سياق واحد، وأُضيف إليهم السبعة الآخرون المذكورون في سور متفرقة: آدم، إدريس، هود، صالح، شعيب، ذو الكفل، وخاتم النبيين محمد ﷺ، فيكون المجموع ٢٥ نبياً، ولا يعني ذلك حصر أنبياء الله فيهم: ﴿وَرُسُلًا لَّمْ نَقْصُصْهُمْ عَلَيْكَ﴾.',
    detailEn:
      'Surah Al-An’am (6:83-86) names 18 Prophets together, and 7 others appear elsewhere (Adam, Idris, Hud, Salih, Shu’ayb, Dhul-Kifl, and Muhammad ﷺ), totaling 25 named Prophets.',
    verseRefAr: 'سورة الأنعام · الآيات ٨٣–٨٦',
    verseRefEn: 'Surah Al-An’am 6:83-86',
    surahNumber: 6,
    ayahNumber: 83,
    keywords: ['عدد الانبياء في القران', '25 نبي', 'كم نبي ذكر في القران', 'how many prophets'],
  },
  {
    id: 'muhammad-name-count',
    category: 'prophets_beings',
    questionAr: 'كم مرة ذُكر اسم النبي «محمد» و«أحمد» ﷺ في القرآن الكريم؟',
    questionEn: 'How many times are the names "Muhammad" and "Ahmad" ﷺ mentioned in the Quran?',
    answerAr: 'اسم «محمد» ٤ مرات، واسم «أحمد» مرة واحدة (المجموع ٥ مرات)',
    answerEn: '"Muhammad" 4 times and "Ahmad" once (5 times total)',
    detailAr:
      'ورد اسم «محمد ﷺ» أربع مرات في: آل عمران (١٤٤)، الأحزاب (٤٠)، محمد (٢)، والفتح (٢٩)، وورد اسم «أحمد ﷺ» مرة واحدة على لسان سيدنا عيسى عليه السلام في سورة الصف (٦)، بينما خوطب ﷺ بأوصاف النبوة والرسالة عشرات المرات تكريماً له.',
    detailEn:
      '"Muhammad" appears in Aal-Imran 3:144, Al-Ahzab 33:40, Muhammad 47:2, and Al-Fath 48:29; "Ahmad" appears in As-Saff 61:6.',
    verseRefAr: 'سورة الفتح · الآية ٢٩',
    verseRefEn: 'Surah Al-Fath 48:29',
    surahNumber: 47,
    ayahNumber: 2,
    keywords: ['كم مرة ذكر اسم محمد', 'اسم احمد في القران', 'محمد 4 مرات', 'muhammad mentioned'],
  },
  {
    id: 'surahs-opening-muqattaat',
    category: 'numbers_structure',
    questionAr: 'كم عدد السور التي تبدأ بالحروف المقطّعة (مثل ألم، حم، يس)؟',
    questionEn: 'How many Surahs begin with the Opening Letters (Al-Huruf al-Muqatta’at)?',
    answerAr: '٢٩ سورة تبدأ بـ ١٤ حرفاً من حروف الهجاء (نصف حروف العربية)',
    answerEn: '29 Surahs using 14 distinct Arabic letters (exactly half the alphabet)',
    detailAr:
      'تفتتح ٢٩ سورة بالحروف المقطّعة (أولها البقرة وآخرها القلم)، وعدد الحروف المستخدمة دون تكرار ١٤ حرفاً جمعها العلماء في جملة «صِلْهُ سُحَيْراً مَنْ قَطَعَكَ» أو «نَصٌّ حَكِيمٌ قَاطِعٌ لَهُ سِرٌّ»، وتُعدّ تحدياً بيانياً للعرب أن القرآن مؤلّف من جنس حروفهم التي يتكلمون بها ومع ذلك عجزوا عن الإتيان بمثله.',
    detailEn:
      '29 Surahs open with disconnected letters composed of 14 distinct letters—exactly half of the Arabic alphabet—highlighting the miraculous eloquence of the Quran.',
    surahNumber: 2,
    ayahNumber: 1,
    keywords: ['الحروف المقطعة', 'كم سورة تبدأ بالحروف المقطعة', '29 سورة', 'الم', 'حم', 'muqattaat'],
  },
  {
    id: 'surahs-opening-alhamdulillah',
    category: 'surah_wonders',
    questionAr: 'ما هي السور الخمس التي تبدأ بـ «الحمد لله»؟',
    questionEn: 'Which five Surahs begin with "Alhamdulillah" (Praise be to Allah)?',
    answerAr: 'الفاتحة، الأنعام، الكهف، سبأ، وفاطر',
    answerEn: 'Al-Fatihah, Al-An’am, Al-Kahf, Saba, and Fatir',
    detailAr:
      'افتُتحت خمس سور بالحمد لله عز وجل: الفاتحة (١) بحمد الربوبية، والأنعام (٦) بحمد خلق السماوات والأرض، والكهف (١٨) بحمد إنزال الكتاب، وسبأ (٣٤) بحمد الملك في السماوات والأرض والآخرة، وفاطر (٣٥) بحمد فطر السماوات والأرض وجعل الملائكة رسلاً.',
    detailEn:
      'Five Surahs open with praise of Allah: Al-Fatihah (1), Al-An’am (6), Al-Kahf (18), Saba (34), and Fatir (35).',
    surahNumber: 18,
    ayahNumber: 1,
    keywords: ['تبدأ بالحمد لله', 'الحمد لله', 'خمس سور', 'الفاتحة الانعام الكهف سبا فاطر'],
  },
  {
    id: 'surahs-opening-tasbih',
    category: 'surah_wonders',
    questionAr: 'ما هي السور السبع التي تبدأ بالتسبيح (المسبّحات)؟',
    questionEn: 'Which seven Surahs begin with Tasbih (glorifying Allah)?',
    answerAr: 'الإسراء، الحديد، الحشر، الصف، الجمعة، التغابن، والأعلى',
    answerEn: 'Al-Isra, Al-Hadid, Al-Hashr, As-Saff, Al-Jumu’ah, At-Taghabun, and Al-A’la',
    detailAr:
      'تنوعت صيغ التسبيح في مفتتح السور السبع: بالمصدر ﴿سُبْحَانَ﴾ في الإسراء، وبالماضي ﴿سَبَّحَ﴾ في الحديد والحشر والصف، وبالمضارع ﴿يُسَبِّحُ﴾ في الجمعة والتغابن، وبالأمر ﴿سَبِّحِ﴾ في الأعلى؛ استيعاباً لكل الأزمنة والأحوال.',
    detailEn:
      'Seven Surahs open with glorification across every tense: noun (Al-Isra), past (Al-Hadid, Al-Hashr, As-Saff), present (Al-Jumu’ah, At-Taghabun), and imperative (Al-A’la).',
    surahNumber: 57,
    ayahNumber: 1,
    keywords: ['المسبحات', 'تبدأ بالتسبيح', 'سبح لله', 'يسبح لله', 'سبحان'],
  },
  {
    id: 'surahs-opening-qul',
    category: 'surah_wonders',
    questionAr: 'ما هي السور الخمس التي تبدأ بالأمر «قُلْ»؟',
    questionEn: 'Which five Surahs begin with the command "Qul" (Say)?',
    answerAr: 'الجن، الكافرون، الإخلاص، الفلق، والناس',
    answerEn: 'Al-Jinn, Al-Kafirun, Al-Ikhlas, Al-Falaq, and An-Nas',
    detailAr:
      'تبدأ خمس سور بلفظ الأمر النبوي «قل» ليُعلن النبي ﷺ البلاغ والتوحيد والاستعاذة: الجن (٧٢)، الكافرون (١٠٩)، الإخلاص (١١٢)، الفلق (١١٣)، والناس (١١٤).',
    detailEn:
      'Five chapters open with "Qul" (Say): Al-Jinn (72), Al-Kafirun (109), Al-Ikhlas (112), Al-Falaq (113), and An-Nas (114).',
    surahNumber: 112,
    keywords: ['تبدأ بقل', 'القلاقل', 'خمس سور تبدأ بقل', 'الجن الكافرون الاخلاص الفلق الناس'],
  },
  {
    id: 'surahs-named-after-times',
    category: 'surah_wonders',
    questionAr: 'ما هي السور التي سُمّيت بأسماء الأوقات والأزمنة؟',
    questionEn: 'Which Surahs are named after times of day or days of the week?',
    answerAr: 'الفجر، الضحى، العصر، الليل، الجمعة، والدهر (الإنسان)',
    answerEn: 'Al-Fajr (Dawn), Ad-Duha (Morning), Al-Asr (Afternoon), Al-Layl (Night), Al-Jumu’ah (Friday)',
    detailAr:
      'أقسم الله تعالى بالزمان وتقلّب ساعاته في سور متعددة تنبيهاً لعظم قيمة الوقت وعمر الإنسان: الفجر (٨٩)، الليل (٩٢)، الضحى (٩٣)، العصر (١٠٣)، ويوم الجمعة (٦٢).',
    detailEn:
      'Multiple Surahs bear time names highlighting the sacredness of time: Dawn (89), Night (92), Forenoon (93), Afternoon/Time (103), and Friday (62).',
    surahNumber: 103,
    keywords: ['سور باسماء الاوقات', 'الفجر والضحى والعصر والليل', 'الجمعة', 'time surahs'],
  },
  {
    id: 'surah-heart-of-quran',
    category: 'virtues_names',
    questionAr: 'ما هي السورة الملقّبة بـ «قلب القرآن»؟ وما سورة «سنام القرآن»؟',
    questionEn: 'Which Surah is titled "Heart of the Quran" and which is "Summit of the Quran"?',
    answerAr: 'سورة يس (قلب القرآن) وسورة البقرة (سنام القرآن وذروته)',
    answerEn: 'Surah Ya-Sin (Heart of the Quran) and Surah Al-Baqarah (Summit of the Quran)',
    detailAr:
      'اشتُهرت سورة يس بلقب «قلب القرآن» لما فيها من براهين البعث والوحدانية والرسالة (وقد تكلّم المحدثون في إسناد الحديث المرفوع لكن معناها صحيح مقبول عند العلماء)، وثبت في الحديث عن سورة البقرة أنها «سنام القرآن وذروته» وأن الشيطان ينفر من البيت الذي تُقرأ فيه.',
    detailEn:
      'Surah Ya-Sin is widely celebrated for focusing on core creed and resurrection, while Surah Al-Baqarah is authentically honored as the summit of the Quran that brings blessing to the home.',
    surahNumber: 36,
    keywords: ['قلب القران', 'سورة يس', 'سنام القران', 'سورة البقرة', 'heart of quran'],
  },
  {
    id: 'surah-munjiyah-mulk',
    category: 'virtues_names',
    questionAr: 'ما هي السورة المانعة والمنجية من عذاب القبر؟',
    questionEn: 'Which Surah intercedes and protects from the punishment of the grave?',
    answerAr: 'سورة الملك (تبارك · ٣٠ آية)',
    answerEn: 'Surah Al-Mulk (Chapter 67 · 30 verses)',
    detailAr:
      'قال النبي ﷺ في الحديث الحسن الصحيح عند الترمذي وأبي داود: «إن سورة من القرآن ثلاثون آية شفعت لرجل حتى غُفر له، وهي سورة تبارك الذي بيده الملك»، وسمّيت المانعة والواقية.',
    detailEn:
      'In an authenticated narration in At-Tirmidhi and Abu Dawud, the Prophet ﷺ stated that a 30-verse Surah—Surah Al-Mulk—interceded for a person until they were forgiven.',
    surahNumber: 67,
    ayahNumber: 1,
    keywords: ['المانعة', 'المنجية', 'عذاب القبر', 'سورة الملك', 'تبارك', 'surah mulk'],
  },
  {
    id: 'surah-friday-kahf',
    category: 'virtues_names',
    questionAr: 'ما هي السورة التي يُستحب قراءتها كل يوم جمعة؟',
    questionEn: 'Which Surah is recommended to recite every Friday?',
    answerAr: 'سورة الكهف (رقم ١٨)',
    answerEn: 'Surah Al-Kahf (Chapter 18)',
    detailAr:
      'ثبت في الحديث الصحيح عن أبي سعيد الخدري رضي الله عنه: «من قرأ سورة الكهف يوم الجمعة أضاء له من النور ما بين الجمعتين»، كما ثبت أن حفظ أول عشر آيات منها عصمة من فتنة الدجال.',
    detailEn:
      'Authentically narrated: whoever recites Surah Al-Kahf on Friday will have a light shining for them until the next Friday, and its opening ten verses offer protection from trial.',
    surahNumber: 18,
    ayahNumber: 1,
    keywords: ['يوم الجمعة', 'سورة الكهف', 'نور ما بين الجمعتين', 'عشر ايات', 'surah kahf friday'],
  },
  {
    id: 'surahs-zahrawan',
    category: 'virtues_names',
    questionAr: 'ما هما السورتان الملقّبتان بـ «الزهراوين»؟',
    questionEn: 'Which two Surahs are called "Az-Zahrawan" (The Two Radiant Ones)?',
    answerAr: 'سورتا البقرة وآل عمران',
    answerEn: 'Surah Al-Baqarah and Surah Aal-Imran',
    detailAr:
      'قال النبي ﷺ في صحيح مسلم: «اقرؤوا الزهراوين: البقرة وسورة آل عمران، فإنهما تأتيان يوم القيامة كأنهما غمامتان أو غيايتان أو كأنهما فرقان من طير صوافّ تحاجّان عن أصحابهما».',
    detailEn:
      'In Sahih Muslim, the Prophet ﷺ encouraged reciting the Two Radiant Ones—Al-Baqarah and Aal-Imran—which will shade and advocate for their reciters on the Day of Judgment.',
    surahNumber: 3,
    keywords: ['الزهراوين', 'الزهراوان', 'البقرة وال عمران', 'zahrawan'],
  },
  {
    id: 'surahs-muawwidhatayn',
    category: 'virtues_names',
    questionAr: 'ما هما «المعوّذتان»؟ وما هي «السورة الكافية»؟',
    questionEn: 'What are Al-Mu’awwidhatayn (The Two Surahs of Refuge)?',
    answerAr: 'سورتا الفلق والناس (ولم ينزل مثلهما للاستعاذة)',
    answerEn: 'Surah Al-Falaq (113) and Surah An-Nas (114)',
    detailAr:
      'ثبت في صحيح مسلم أن النبي ﷺ قال لعقبة بن عامر: «ألم تر آيات أنزلت الليلة لم يُر مثلهن قط؟ قل أعوذ برب الفلق وقل أعوذ برب الناس»، ويُشرع قراءتهما مع الإخلاص في أذكار الصباح والمساء وعند النوم.',
    detailEn:
      'In Sahih Muslim, the Prophet ﷺ praised Al-Falaq and An-Nas as unmatched verses of seeking refuge in God, recited morning, evening, and before sleep.',
    surahNumber: 113,
    keywords: ['المعوذتين', 'المعوذتان', 'الفلق والناس', 'muawwidhatayn'],
  },
  {
    id: 'surah-bride-rahman',
    category: 'virtues_names',
    questionAr: 'ما هي السورة الملقّبة بـ «عروس القرآن»؟ وكم مرة تكررت آية ﴿فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ﴾؟',
    questionEn: 'Which Surah is known as "The Bride of the Quran" and how many times is its refrain repeated?',
    answerAr: 'سورة الرحمن (تكررت آية ﴿فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ﴾ ٣١ مرة)',
    answerEn: 'Surah Ar-Rahman (its famous refrain is repeated 31 times)',
    detailAr:
      'تنفرد سورة الرحمن بافتتاحها باسم الله «الرحمن» منفرداً في أول آية، وتكررت فيها الآية الكريمة ﴿فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ﴾ إحدى وثلاثين مرة تذكيراً للإنس والجن بنعم الله التي لا تُحصى.',
    detailEn:
      'Surah Ar-Rahman opens uniquely with the single Divine Name "Ar-Rahman" and repeats its rhythmic reminder of God’s favors 31 times.',
    surahNumber: 55,
    ayahNumber: 13,
    keywords: ['عروس القران', 'سورة الرحمن', 'فباي الاء ربكما تكذبان', '31 مرة', 'bride of quran'],
  },
  {
    id: 'surah-most-mercy-maryam',
    category: 'surah_wonders',
    questionAr: 'ما هي أكثر سورة تكرر فيها اسم الله «الرحمن»؟',
    questionEn: 'Which Surah repeats the Divine Name "Ar-Rahman" the most?',
    answerAr: 'سورة مريم (ذُكر فيها اسم «الرحمن» ١٦ مرة)',
    answerEn: 'Surah Maryam (mentions "Ar-Rahman" 16 times)',
    detailAr:
      'مع أن سورة الرحمن سُمّيت بهذا الاسم الجليل، إلا أن سورة مريم هي الأكثر تكراراً لاسم «الرحمن» في المصحف الشريف (١٦ مرة)، لأن سياقها كله في الرحمة بالعجوز زكريا، وبالبتول مريم، وبدعوة إبراهيم لأبيه.',
    detailEn:
      'Surah Maryam mentions "Ar-Rahman" 16 times—more than any other Surah—because its entire fabric revolves around tender divine mercy toward Zakariyya, Maryam, and Ibrahim.',
    surahNumber: 19,
    ayahNumber: 18,
    keywords: ['اسم الرحمن', 'اكثر سورة فيها الرحمن', 'سورة مريم', '16 مرة'],
  },
  {
    id: 'surah-half-quran-kahf',
    category: 'numbers_structure',
    questionAr: 'أين يقع منتصف القرآن الكريم تقريباً (من حيث الحروف والكلمات)؟',
    questionEn: 'Where is the approximate midpoint of the Noble Quran?',
    answerAr: 'عند كلمة ﴿وَلْيَتَلَطَّفْ﴾ في سورة الكهف (الآية ١٩)',
    answerEn: 'At the word "Wal-yatalattaf" ("and let him be gentle") in Surah Al-Kahf 18:19',
    detailAr:
      'نبّه كثير من أهل القراءات وعلوم المصاحف إلى أن كلمة ﴿وَلْيَتَلَطَّفْ﴾ في قصة أصحاب الكهف تقع في قلب المصحف تقريباً، وفي ذلك لطيفة معنوية جميلة أن اللطف والرفق يتوسطان كتاب الله.',
    detailEn:
      'Classical Mushaf scholars noted that the word "wal-yatalattaf" (be gentle and courteous) in Surah Al-Kahf 18:19 sits right at the midpoint of the Quran.',
    verseRefAr: 'سورة الكهف · الآية ١٩',
    verseRefEn: 'Surah Al-Kahf 18:19',
    surahNumber: 18,
    ayahNumber: 19,
    keywords: ['منتصف القران', 'نصف القران', 'وليتلطف', 'سورة الكهف 19', 'midpoint of quran'],
  },
  {
    id: 'longest-word-quran',
    category: 'surah_wonders',
    questionAr: 'ما هي أطول كلمة في القرآن الكريم رسماً؟',
    questionEn: 'What is the longest single Arabic word in the Quran?',
    answerAr: '﴿فَأَسْقَيْنَاكُمُوهُ﴾ في سورة الحجر (الآية ٢٢ · ١١ حرفاً)',
    answerEn: '"Fa-asqaynakumuhu" ("And We gave it to you to drink") in Surah Al-Hijr 15:22 (11 letters)',
    detailAr:
      'كلمة ﴿فَأَسْقَيْنَاكُمُوهُ﴾ في قوله تعالى: ﴿فَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً فَأَسْقَيْنَاكُمُوهُ﴾ تتألف من ١١ حرفاً (وهي جملة كاملة فيها الفاعل والمفعولان)، وتليها كلمات مثل ﴿أَنُلْزِمُكُمُوهَا﴾ في سورة هود (٢٨) و﴿فَسَيَكْفِيكَهُمُ﴾ في البقرة (١٣٧).',
    detailEn:
      'Composed of 11 Arabic letters, "Fa-asqaynakumuhu" (15:22) packs a complete sentence—verb, subject, and two objects—into one eloquent word.',
    verseRefAr: 'سورة الحجر · الآية ٢٢',
    verseRefEn: 'Surah Al-Hijr 15:22',
    surahNumber: 15,
    ayahNumber: 22,
    keywords: ['اطول كلمة في القران', 'أطول كلمة', 'فاسقيناكموه', 'انلزمكموها', 'longest word'],
  },
  {
    id: 'surahs-open-with-tabaraka',
    category: 'surah_wonders',
    questionAr: 'ما هما السورتان اللتان تبدآن بـ «تبارك»؟',
    questionEn: 'Which two Surahs begin with "Tabaraka" (Blessed is He)?',
    answerAr: 'سورة الفرقان (٢٥) وسورة الملك (٦٧)',
    answerEn: 'Surah Al-Furqan (25) and Surah Al-Mulk (67)',
    detailAr:
      'افتُتحت سورة الفرقان بـ ﴿تَبَارَكَ الَّذِي نَزَّلَ الْفُرْقَانَ عَلَىٰ عَبْدِهِ﴾ وسورة الملك بـ ﴿تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ﴾، ولفظ «تبارك» لا يُستعمل في القرآن إلا لله وحده.',
    detailEn:
      'Al-Furqan (25) and Al-Mulk (67) are the only two chapters opening with "Tabaraka", a verb reserved exclusively for Allah in the Quran.',
    surahNumber: 25,
    ayahNumber: 1,
    keywords: ['تبدأ بتبارك', 'تبارك', 'الفرقان والملك'],
  },
];

export const QURAN_LATAIF_FACTS: QuranLataifItem[] = [
  ...QURAN_LATAIF_FACTS_PART1,
  ...QURAN_LATAIF_FACTS_PART2,
];
