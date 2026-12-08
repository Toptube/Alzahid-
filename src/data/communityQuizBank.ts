import { getTodayKey } from '../lib/dailyTasksService';

export type CommunityTrackId = 'quran' | 'seerah' | 'hadith' | 'fiqh' | 'aqidah';

export interface CommunityTrackMeta {
  id: CommunityTrackId;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
}

export interface CommunityQuizQuestion {
  id: string;
  trackId: CommunityTrackId;
  difficulty: 'easy' | 'medium' | 'scholar';
  questionAr: string;
  questionEn: string;
  optionsAr: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationAr: string;
  explanationEn: string;
  sourceAr: string;
  sourceEn: string;
}

export const COMMUNITY_TRACKS: CommunityTrackMeta[] = [
  {
    id: 'quran',
    titleAr: 'علوم القرآن الكريم',
    titleEn: 'Quranic Sciences',
    subtitleAr: 'السور والآيات وأسباب النزول والتجويد',
    subtitleEn: 'Surahs, verses, revelation & recitation',
  },
  {
    id: 'seerah',
    titleAr: 'السيرة النبوية الشريفة',
    titleEn: 'Prophetic Seerah',
    subtitleAr: 'الأحداث الكبرى والغزوات وحياة النبي ﷺ',
    subtitleEn: 'Major milestones & life of the Prophet ﷺ',
  },
  {
    id: 'hadith',
    titleAr: 'السنة النبوية والحديث',
    titleEn: 'Hadith & Sunnah',
    subtitleAr: 'الصحاح والسنن وجوامع الكلم النبوي',
    subtitleEn: 'Canonical collections & authentic narrations',
  },
  {
    id: 'fiqh',
    titleAr: 'الفقه والعبادات',
    titleEn: 'Fiqh & Worship',
    subtitleAr: 'الطهارة والصلاة والصيام والزكاة والحج',
    subtitleEn: 'Purification, prayer, fasting, Zakah & Hajj',
  },
  {
    id: 'aqidah',
    titleAr: 'العقيدة والأخلاق',
    titleEn: 'Creed & Ethics',
    subtitleAr: 'أركان الإيمان وأسماء الله الحسنى والآداب',
    subtitleEn: 'Pillars of Iman, Divine Names & Islamic character',
  },
];

/**
 * 40 Strictly Authenticated Islamic Knowledge Questions (8 per track).
 * Every single answer is verified against the Noble Quran, Sahih al-Bukhari,
 * Sahih Muslim, or established scholarly consensus.
 */
export const VERIFIED_QUIZ_BANK: CommunityQuizQuestion[] = [
  // ===================== 1. QURAN (8 Questions) =====================
  {
    id: 'q_quran_1',
    trackId: 'quran',
    difficulty: 'easy',
    questionAr: 'ما هي أعظم آية في كتاب الله عز وجل كما أخبر النبي ﷺ؟',
    questionEn: 'Which verse did the Prophet ﷺ identify as the greatest Ayah in the Book of Allah?',
    optionsAr: ['آية الدين', 'آية الكرسي', 'خواتيم سورة البقرة', 'أول سورة الإخلاص'],
    optionsEn: ['Verse of Debt (2:282)', 'Ayat al-Kursi (2:255)', 'Last verses of Al-Baqarah', 'First verse of Al-Ikhlas'],
    correctIndex: 1,
    explanationAr: 'سأل النبي ﷺ أُبيَّ بن كعب رضي الله عنه: «أي آية معك من كتاب الله أعظم؟» فقال: ﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ﴾، فضرب النبي ﷺ في صدره وقال: «ليهنِك العلم أبا المنذر».',
    explanationEn: 'The Prophet ﷺ asked Ubayy ibn Ka’b which verse in Allah’s Book is greatest, and approved his answer: Ayat al-Kursi (Surah Al-Baqarah 2:255).',
    sourceAr: 'صحيح مسلم (٨١٠) — سورة البقرة (٢٥٥)',
    sourceEn: 'Sahih Muslim (810) — Surah Al-Baqarah (2:255)',
  },
  {
    id: 'q_quran_2',
    trackId: 'quran',
    difficulty: 'easy',
    questionAr: 'ما هي السورة الوحيدة في القرآن الكريم التي تبدأ بدون «بسم الله الرحمن الرحيم»؟',
    questionEn: 'Which is the only Surah in the Noble Quran that does not begin with the Basmalah?',
    optionsAr: ['سورة الأنفال', 'سورة التوبة', 'سورة النمل', 'سورة الأحزاب'],
    optionsEn: ['Surah Al-Anfal', 'Surah At-Tawbah', 'Surah An-Naml', 'Surah Al-Ahzab'],
    correctIndex: 1,
    explanationAr: 'سورة التوبة (براءة) هي السورة الوحيدة التي لا تُستفتح بالبسملة، بينما وردت البسملة مرتين في سورة النمل (في مطلعها وفي كتاب سليمان عليه السلام).',
    explanationEn: 'Surah At-Tawbah (Chapter 9) begins without the Basmalah, whereas Surah An-Naml contains the Basmalah twice.',
    sourceAr: 'المصحف الشريف — سورة التوبة (السورة رقم ٩)',
    sourceEn: 'The Noble Quran — Surah At-Tawbah (Chapter 9)',
  },
  {
    id: 'q_quran_3',
    trackId: 'quran',
    difficulty: 'easy',
    questionAr: 'ما هي السورة التي أخبر النبي ﷺ أنها تعدل ثلث القرآن في الأجر والمعنى؟',
    questionEn: 'Which Surah did the Prophet ﷺ state equals one-third of the Quran?',
    optionsAr: ['سورة الفاتحة', 'سورة يس', 'سورة الإخلاص', 'سورة الملك'],
    optionsEn: ['Surah Al-Fatihah', 'Surah Ya-Sin', 'Surah Al-Ikhlas', 'Surah Al-Mulk'],
    correctIndex: 2,
    explanationAr: 'قال النبي ﷺ عن ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾: «والذي نفسي بيده إنها لتعدل ثلث القرآن»، لأن القرآن يشتمل على التوحيد والأحكام والقصص، وسورة الإخلاص خالصة للتوحيد.',
    explanationEn: 'The Prophet ﷺ confirmed that Surah Al-Ikhlas equals a third of the Quran because it encapsulates pure Tawhid (monotheism).',
    sourceAr: 'صحيح البخاري (٥٠١٣) وصحيح مسلم (٨١١)',
    sourceEn: 'Sahih al-Bukhari (5013) & Sahih Muslim (811)',
  },
  {
    id: 'q_quran_4',
    trackId: 'quran',
    difficulty: 'medium',
    questionAr: 'ما هي أطول آية في القرآن الكريم؟',
    questionEn: 'Which is the longest single verse (Ayah) in the Noble Quran?',
    optionsAr: ['آية الكرسي (البقرة ٢٥٥)', 'آية الدَّين (البقرة ٢٨٢)', 'آية المواريث (النساء ١١)', 'آية النور (النور ٣٥)'],
    optionsEn: ['Ayat al-Kursi (2:255)', 'Verse of Debt (2:282)', 'Verse of Inheritance (4:11)', 'Verse of Light (24:35)'],
    correctIndex: 1,
    explanationAr: 'آية الدَّين (الآية ٢٨٢ من سورة البقرة) هي أطول آية في كتاب الله، وتفصّل أحكام توثيق الديون والمعاملات المالية بالكتابة والإشهاد صيانةً للحقوق.',
    explanationEn: 'Surah Al-Baqarah verse 282 (the Verse of Debt) is the longest verse in the Quran, detailing documentation and witnessing of financial obligations.',
    sourceAr: 'سورة البقرة — الآية ٢٨٢',
    sourceEn: 'Surah Al-Baqarah — Ayah 282',
  },
  {
    id: 'q_quran_5',
    trackId: 'quran',
    difficulty: 'medium',
    questionAr: 'أي سورة في القرآن الكريم تشفع لصاحبها وتنجيه من عذاب القبر، وعدد آياتها ثلاثون آية؟',
    questionEn: 'Which 30-verse Surah intercedes for its reciter and protects from the punishment of the grave?',
    optionsAr: ['سورة السجدة', 'سورة الملك', 'سورة الواقعة', 'سورة الكهف'],
    optionsEn: ['Surah As-Sajdah', 'Surah Al-Mulk', 'Surah Al-Waqi’ah', 'Surah Al-Kahf'],
    correctIndex: 1,
    explanationAr: 'قال النبي ﷺ: «سورة من القرآن ثلاثون آية شفعت لرجل حتى غُفر له، وهي: تبارك الذي بيده الملك».',
    explanationEn: 'The Prophet ﷺ stated that Surah Al-Mulk (30 verses) intercedes for a person until they are forgiven.',
    sourceAr: 'سنن أبي داود (١٤٠٠) والترمذي (٢٨٩١) — حسن صحيح',
    sourceEn: 'Sunan Abi Dawud (1400) & Jami at-Tirmidhi (2891)',
  },
  {
    id: 'q_quran_6',
    trackId: 'quran',
    difficulty: 'medium',
    questionAr: 'كم عدد السور في القرآن الكريم، وكم عدد أجزائه؟',
    questionEn: 'How many Surahs and Juz’ (parts) make up the Noble Quran?',
    optionsAr: ['١١٠ سور و٣٠ جزءاً', '١١٤ سورة و٣٠ جزءاً', '١١٤ سورة و٢٠ جزءاً', '١٢٠ سورة و٣٠ جزءاً'],
    optionsEn: ['110 Surahs, 30 Juz’', '114 Surahs, 30 Juz’', '114 Surahs, 20 Juz’', '120 Surahs, 30 Juz’'],
    correctIndex: 1,
    explanationAr: 'يتألف المصحف الشريف من ١١٤ سورة، تبدأ بسورة الفاتحة وتُختم بسورة الناس، ومقسّم لتيسير القراءة والتلاوة إلى ٣٠ جزءاً (٦٠ حزباً).',
    explanationEn: 'The Quran consists of 114 Surahs from Al-Fatihah to An-Nas, traditionally divided into 30 Juz’ (60 Hizbs).',
    sourceAr: 'المصحف الشريف — إجماع الأمة',
    sourceEn: 'The Noble Quran — Unanimous Consensus',
  },
  {
    id: 'q_quran_7',
    trackId: 'quran',
    difficulty: 'scholar',
    questionAr: 'من هو الصحابي الجليل الذي كُلّف بجمع القرآن الكريم في مصحف واحد في عهد أبي بكر ثم نسخه في عهد عثمان رضي الله عنهم؟',
    questionEn: 'Which companion led the compilation of the Quran under Abu Bakr and its standardized copying under Uthman (may Allah be pleased with them)?',
    optionsAr: ['عبد الله بن مسعود', 'زيد بن ثابت', 'معاذ بن جبل', 'أبو موسى الأشعري'],
    optionsEn: ['Abdullah ibn Mas’ud', 'Zayd ibn Thabit', 'Mu’adh ibn Jabal', 'Abu Musa al-Ash’ari'],
    correctIndex: 1,
    explanationAr: 'اختار أبو بكر الصديق رضي الله عنه زيد بن ثابت رضي الله عنه لأنه كان شاباً عاقلاً يكتب الوحي لرسول الله ﷺ، وشهد العرضة الأخيرة.',
    explanationEn: 'Zayd ibn Thabit (may Allah be pleased with him) was chief scribe of revelation and was entrusted by both Abu Bakr and Uthman to compile and standardize the Mushaf.',
    sourceAr: 'صحيح البخاري (٤٩٨٦ و٤٩٨٧)',
    sourceEn: 'Sahih al-Bukhari (4986 & 4987)',
  },
  {
    id: 'q_quran_8',
    trackId: 'quran',
    difficulty: 'scholar',
    questionAr: 'في أي سورة ورد ذكر اسم الصحابي «زيد» صراحةً، وهو الصحابي الوحيد الذي سُمّي باسمه في القرآن؟',
    questionEn: 'In which Surah is the companion Zayd ibn Harithah explicitly mentioned by name—the only companion named in the Quran?',
    optionsAr: ['سورة النور', 'سورة الأحزاب', 'سورة الفتح', 'سورة التوبة'],
    optionsEn: ['Surah An-Nur', 'Surah Al-Ahzab', 'Surah Al-Fath', 'Surah At-Tawbah'],
    correctIndex: 1,
    explanationAr: 'ورد ذكر زيد بن حارثة رضي الله عنه في قوله تعالى: ﴿فَلَمَّا قَضَىٰ زَيْدٌ مِّنْهَا وَطَرًا زَوَّجْنَاكَهَا﴾ في الآية ٣٧ من سورة الأحزاب.',
    explanationEn: 'Zayd ibn Harithah is named explicitly in Surah Al-Ahzab, Ayah 37.',
    sourceAr: 'سورة الأحزاب — الآية ٣٧',
    sourceEn: 'Surah Al-Ahzab — Ayah 37',
  },

  // ===================== 2. SEERAH (8 Questions) =====================
  {
    id: 'q_seerah_1',
    trackId: 'seerah',
    difficulty: 'easy',
    questionAr: 'ما اسم الغار الذي كان النبي ﷺ يتعبّد فيه بمكة ونزل عليه فيه الوحي أول مرة؟',
    questionEn: 'What is the name of the cave near Makkah where the Prophet ﷺ received the first revelation?',
    optionsAr: ['غار ثور', 'غار حراء', 'غار أحد', 'غار عرفة'],
    optionsEn: ['Cave of Thawr', 'Cave of Hira', 'Cave of Uhud', 'Cave of Arafah'],
    correctIndex: 1,
    explanationAr: 'كان النبي ﷺ يتحنّث في غار حراء بجبل النور، فجاءه جبريل عليه السلام بأولى آيات الوحي: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾. أما غار ثور فاختبأ فيه مع أبي بكر أثناء الهجرة.',
    explanationEn: 'The first revelation came in the Cave of Hira on Jabal al-Noor, whereas Cave of Thawr sheltered the Prophet ﷺ and Abu Bakr during the Hijrah.',
    sourceAr: 'صحيح البخاري (٣) وصحيح مسلم (١٦٠)',
    sourceEn: 'Sahih al-Bukhari (3) & Sahih Muslim (160)',
  },
  {
    id: 'q_seerah_2',
    trackId: 'seerah',
    difficulty: 'easy',
    questionAr: 'ما هو أول مسجد بُني في الإسلام بعد هجرة النبي ﷺ إلى المدينة المنورة؟',
    questionEn: 'What was the very first mosque built in Islam upon the Prophet’s ﷺ arrival at Madinah?',
    optionsAr: ['المسجد النبوي', 'مسجد قباء', 'مسجد القبلتين', 'مسجد الغمامة'],
    optionsEn: ['Al-Masjid an-Nabawi', 'Masjid Quba', 'Masjid al-Qiblatayn', 'Masjid al-Ghamamah'],
    correctIndex: 1,
    explanationAr: 'أسّس النبي ﷺ مسجد قباء عند قدومه مهاجراً إلى أطراف المدينة، وفيه نزل قوله تعالى: ﴿لَّمَسْجِدٌ أُسِّسَ عَلَى التَّقْوَىٰ مِنْ أَوَّلِ يَوْمٍ﴾، والصلاة فيه تعدل أجر عمرة.',
    explanationEn: 'Masjid Quba was the first mosque established upon arrival in Madinah; praying two units there carries the reward of an Umrah.',
    sourceAr: 'صحيح البخاري (١١٩٣) وسنن ابن ماجه (١٤١٢)',
    sourceEn: 'Sahih al-Bukhari (1193) & Sunan Ibn Majah (1412)',
  },
  {
    id: 'q_seerah_3',
    trackId: 'seerah',
    difficulty: 'easy',
    questionAr: 'في أي سنة هجرية وقعت غزوة بدر الكبرى، وهي أول معركة فاصلة في الإسلام؟',
    questionEn: 'In which Hijri year did the decisive Battle of Badr take place?',
    optionsAr: ['السنة الأولى للهجرة', 'السنة الثانية للهجرة', 'السنة الثالثة للهجرة', 'السنة الخامسة للهجرة'],
    optionsEn: ['1st Year AH', '2nd Year AH', '3rd Year AH', '5th Year AH'],
    correctIndex: 1,
    explanationAr: 'وقعت غزوة بدر الكبرى في السابع عشر من شهر رمضان في السنة الثانية للهجرة، وسماها الله تعالى في القرآن «يوم الفرقان».',
    explanationEn: 'The Battle of Badr occurred on 17 Ramadan in the 2nd year AH, called Yawm al-Furqan (Day of Criterion) in Surah Al-Anfal.',
    sourceAr: 'سورة الأنفال (٤١) وصحيح البخاري — كتاب المغازي',
    sourceEn: 'Surah Al-Anfal (8:41) & Sahih al-Bukhari',
  },
  {
    id: 'q_seerah_4',
    trackId: 'seerah',
    difficulty: 'medium',
    questionAr: 'من هو الصحابي الذي أشار على النبي ﷺ بحفر الخندق حول المدينة في غزوة الأحزاب؟',
    questionEn: 'Which companion advised the Prophet ﷺ to dig a trench around Madinah in the Battle of the Trench?',
    optionsAr: ['خالد بن الوليد', 'سلمان الفارسي', 'سعد بن معاذ', 'عمرو بن العاص'],
    optionsEn: ['Khalid ibn al-Walid', 'Salman al-Farsi', 'Sa’d ibn Mu’adh', 'Amr ibn al-As'],
    correctIndex: 1,
    explanationAr: 'أشار سلمان الفارسي رضي الله عنه بحفر الخندق شمال المدينة في السنة الخامسة للهجرة، وكانت خطة دفاعية جديدة لم تعرفها العرب من قبل، وشارك النبي ﷺ بنفسه في الحفر.',
    explanationEn: 'Salman al-Farsi (may Allah be pleased with him) proposed digging the trench in 5 AH, a defensive strategy unfamiliar to Arabia at the time.',
    sourceAr: 'سيرة ابن هشام وصحيح البخاري (٤١٠٤)',
    sourceEn: 'Sirah Ibn Hisham & Sahih al-Bukhari (4104)',
  },
  {
    id: 'q_seerah_5',
    trackId: 'seerah',
    difficulty: 'medium',
    questionAr: 'في أي عام هجري تمّ فتح مكة المكرمة؟',
    questionEn: 'In which Hijri year did the peaceful Conquest of Makkah take place?',
    optionsAr: ['السنة السادسة للهجرة', 'السنة السابعة للهجرة', 'السنة الثامنة للهجرة', 'السنة العاشرة للهجرة'],
    optionsEn: ['6 AH', '7 AH', '8 AH', '10 AH'],
    correctIndex: 2,
    explanationAr: 'وقع فتح مكة الأعظم في شهر رمضان من السنة الثامنة للهجرة، ودخلها النبي ﷺ متواضعاً خاضعاً لله وقال لأهلها: «اذهبوا فأنتم الطلقاء».',
    explanationEn: 'The Conquest of Makkah took place in Ramadan of 8 AH, marked by the Prophet’s ﷺ humility and general amnesty.',
    sourceAr: 'صحيح البخاري (٤٢٧٩) — كتاب المغازي',
    sourceEn: 'Sahih al-Bukhari (4279) — Book of Expeditions',
  },
  {
    id: 'q_seerah_6',
    trackId: 'seerah',
    difficulty: 'medium',
    questionAr: 'من هو أول مؤذّن في الإسلام اختاره النبي ﷺ ليرفع الأذان بالمسجد النبوي؟',
    questionEn: 'Who was the very first Mu’adhdhin (caller to prayer) chosen by the Prophet ﷺ?',
    optionsAr: ['عبد الله بن أم مكتوم', 'بلال بن رباح', 'أبو محذورة', 'سعد القرظ'],
    optionsEn: ['Abdullah ibn Umm Maktum', 'Bilal ibn Rabah', 'Abu Mahdhurah', 'Sa’d al-Qaraz'],
    correctIndex: 1,
    explanationAr: 'اختار النبي ﷺ بلال بن رباح رضي الله عنه لنداوة صوته وثبات إيمانه، وقال لعبد الله بن زيد لما رأى رؤيا الأذان: «ألقِه على بلال فإنه أندى صوتاً منك».',
    explanationEn: 'The Prophet ﷺ chose Bilal ibn Rabah (may Allah be pleased with him) for his resonant voice and steadfast faith.',
    sourceAr: 'سنن أبي داود (٤٩٩) والترمذي (١٨٩) — صحيح',
    sourceEn: 'Sunan Abi Dawud (499) & Jami at-Tirmidhi (189)',
  },
  {
    id: 'q_seerah_7',
    trackId: 'seerah',
    difficulty: 'scholar',
    questionAr: 'ماذا سمّى القرآن الكريم «صلح الحديبية» الذي أُبرم في السنة السادسة للهجرة؟',
    questionEn: 'How did the Noble Quran describe the Treaty of Hudaybiyyah concluded in 6 AH?',
    optionsAr: ['يوم الفرقان', 'فتحاً مبيناً', 'أياماً معدودات', 'نصراً مؤزراً'],
    optionsEn: ['The Day of Criterion', 'A Clear Victory (Fathan Mubina)', 'Numbered Days', 'A Reinforced Aid'],
    correctIndex: 1,
    explanationAr: 'أنزل الله تعالى عقب صلح الحديبية: ﴿إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا﴾؛ فقد مهّد الصلح لانتشار الدعوة في الجزيرة العربية وإسلام أعداد غفيرة قبل فتح مكة.',
    explanationEn: 'Surah Al-Fath (48:1) was revealed immediately after Hudaybiyyah, naming it a “clear victory” that opened the path for widespread peaceful dawah.',
    sourceAr: 'سورة الفتح (١) وصحيح البخاري (٤١٧٢)',
    sourceEn: 'Surah Al-Fath (48:1) & Sahih al-Bukhari (4172)',
  },
  {
    id: 'q_seerah_8',
    trackId: 'seerah',
    difficulty: 'scholar',
    questionAr: 'من هو الصحابي الذي أرسله النبي ﷺ أول سفير ومعلّم للقرآن في المدينة قبل الهجرة؟',
    questionEn: 'Which companion did the Prophet ﷺ send as the first ambassador and teacher of the Quran to Madinah before the Hijrah?',
    optionsAr: ['معاذ بن جبل', 'مصعب بن عمير', 'أبو عبيدة بن الجراح', 'جعفر بن أبي طالب'],
    optionsEn: ['Mu’adh ibn Jabal', 'Mus’ab ibn Umayr', 'Abu Ubaydah ibn al-Jarrah', 'Ja’far ibn Abi Talib'],
    correctIndex: 1,
    explanationAr: 'أرسل النبي ﷺ مصعب بن عمير رضي الله عنه بعد بيعة العقبة الأولى ليعلم أهل المدينة القرآن والإسلام، فسمي «المقرئ» وأسلم على يديه سادة الأنصار.',
    explanationEn: 'Mus’ab ibn Umayr (may Allah be pleased with him) was sent after the First Pledge of Aqabah and taught Islam across Madinah with wisdom and gentleness.',
    sourceAr: 'صحيح البخاري (٣٩٢٥) وسيرة ابن هشام',
    sourceEn: 'Sahih al-Bukhari (3925) & Sirah Ibn Hisham',
  },

  // ===================== 3. HADITH (8 Questions) =====================
  {
    id: 'q_hadith_1',
    trackId: 'hadith',
    difficulty: 'easy',
    questionAr: 'بأي حديث عظيم افتتح الإمام البخاري رحمه الله كتابه «الجامع الصحيح»؟',
    questionEn: 'With which foundational Hadith did Imam al-Bukhari open his Sahih?',
    optionsAr: ['بُني الإسلام على خمس', 'إنما الأعمال بالنيات', 'الدين النصيحة', 'المسلم من سلم المسلمون من لسانه ويده'],
    optionsEn: ['Islam is built upon five', 'Actions are only by intentions', 'The religion is sincere advice', 'The Muslim is one from whose tongue and hand others are safe'],
    correctIndex: 1,
    explanationAr: 'افتتح الإمام البخاري صحيحه بحديث عمر بن الخطاب رضي الله عنه: «إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى»، تنبيهاً على أن الإخلاص أساس قبول كل عمل وعلم.',
    explanationEn: 'Imam al-Bukhari began his Sahih with Umar’s narration “Actions are judged by intentions” to remind every reader that sincerity comes first.',
    sourceAr: 'صحيح البخاري — الحديث رقم ١',
    sourceEn: 'Sahih al-Bukhari — Hadith #1',
  },
  {
    id: 'q_hadith_2',
    trackId: 'hadith',
    difficulty: 'easy',
    questionAr: 'ما هما الكلمتان الخفيفتان على اللسان، الثقيلتان في الميزان، الحبيبتان إلى الرحمن؟',
    questionEn: 'Which two phrases are light on the tongue, heavy on the scale, and beloved to the Most Merciful?',
    optionsAr: [
      'أستغفر الله، وأتوب إليه',
      'سبحان الله وبحمده، سبحان الله العظيم',
      'لا حول ولا قوة إلا بالله، والله أكبر',
      'الحمد لله، ولا إله إلا الله',
    ],
    optionsEn: [
      'Astaghfirullah, wa atubu ilayh',
      'SubhanAllahi wa bihamdihi, SubhanAllahil-Adhim',
      'La hawla wa la quwwata illa billah, Allahu Akbar',
      'Alhamdulillah, La ilaha illAllah',
    ],
    correctIndex: 1,
    explanationAr: 'هذا الحديث الشريف هو آخر حديث ختم به الإمام البخاري صحيحه، وفيه بيان عظيم فضل الذكر اليسير مع حضور القلب.',
    explanationEn: 'Imam al-Bukhari concluded his entire Sahih with this Hadith of Abu Hurayrah highlighting the immense reward of gentle, sincere remembrance.',
    sourceAr: 'صحيح البخاري (٦٤٠٦ و٧٥٦٣) وصحيح مسلم (٢٦٩٤)',
    sourceEn: 'Sahih al-Bukhari (6406 & 7563) & Sahih Muslim (2694)',
  },
  {
    id: 'q_hadith_3',
    trackId: 'hadith',
    difficulty: 'easy',
    questionAr: 'في حديث النبي ﷺ: «إذا مات ابن آدم انقطع عمله إلا من ثلاث» — أي مما يلي من هذه الثلاث؟',
    questionEn: 'In the Hadith “When a person dies, their deeds end except for three”—which of the following is among those three?',
    optionsAr: ['صدقة جارية أو علم ينتفع به أو ولد صالح يدعو له', 'كثرة المال والجاه والنسب', 'الصيام النافلة وحده', 'السفر والتجارة'],
    optionsEn: [
      'Ongoing charity, beneficial knowledge, or a righteous child who prays for them',
      'Wealth, social rank, and lineage',
      'Voluntary fasting alone',
      'Travel and commerce',
    ],
    correctIndex: 0,
    explanationAr: 'أخبر النبي ﷺ أن أثر المؤمن الصالح يمتد بعد وفاته بثلاث: صدقة جارية، أو علم ينتفع به الناس، أو ولد صالح يدعو له.',
    explanationEn: 'The Prophet ﷺ taught that ongoing charity, beneficial knowledge, and a righteous child’s supplication continue to reward a believer after death.',
    sourceAr: 'صحيح مسلم (١٦٣١)',
    sourceEn: 'Sahih Muslim (1631)',
  },
  {
    id: 'q_hadith_4',
    trackId: 'hadith',
    difficulty: 'medium',
    questionAr: 'من هو الصحابي الأكثر رواية للحديث النبوي الشريف عن رسول الله ﷺ؟',
    questionEn: 'Which companion narrated the largest number of Hadiths from the Prophet ﷺ?',
    optionsAr: ['عبد الله بن عمر', 'أنس بن مالك', 'أبو هريرة', 'جابر بن عبد الله'],
    optionsEn: ['Abdullah ibn Umar', 'Anas ibn Malik', 'Abu Hurayrah', 'Jabir ibn Abdullah'],
    correctIndex: 2,
    explanationAr: 'أبو هريرة عبد الرحمن بن صخر الدوسي رضي الله عنه لازم النبي ﷺ ليل نهار وتفرغ لطلب الحديث، ودعا له النبي ﷺ بالحفظ فلم ينسَ شيئاً سمعه.',
    explanationEn: 'Abu Hurayrah (may Allah be pleased with him) devoted himself full-time to accompanying the Prophet ﷺ and received his ﷺ special dua for memory.',
    sourceAr: 'صحيح البخاري (١١٨ و١١٩)',
    sourceEn: 'Sahih al-Bukhari (118 & 119)',
  },
  {
    id: 'q_hadith_5',
    trackId: 'hadith',
    difficulty: 'medium',
    questionAr: 'ما المقصود بمصطلح «متفق عليه» عند علماء الحديث؟',
    questionEn: 'What does the term “Muttafaqun Alayh” (Agreed Upon) mean in Hadith scholarship?',
    optionsAr: [
      'رواه الإمام أحمد ومالك فقط',
      'أخرجه البخاري ومسلم في صحيحيهما',
      'رواه الصحابي مرة واحدة',
      'حديث موقوف على تابعي',
    ],
    optionsEn: [
      'Narrated only by Ahmad and Malik',
      'Recorded by both al-Bukhari and Muslim in their Sahihs',
      'Narrated only once by a single companion',
      'A statement of a successor (Tabi’i)',
    ],
    correctIndex: 1,
    explanationAr: 'يطلق العلماء وصف «متفق عليه» على الحديث الذي اتفق الشيخان الإمام البخاري والإمام مسلم على إخراجه في صحيحيهما، وهو أعلى درجات الصحة.',
    explanationEn: '“Muttafaqun Alayh” denotes a Hadith authentically recorded in both Sahih al-Bukhari and Sahih Muslim, the highest grade of authenticity.',
    sourceAr: 'علوم الحديث لابن الصلاح ونزهة النظر لابن حجر',
    sourceEn: 'Classical Hadith Sciences (Ibn al-Salah & Ibn Hajar)',
  },
  {
    id: 'q_hadith_6',
    trackId: 'hadith',
    difficulty: 'medium',
    questionAr: 'كم عدد أحاديث كتاب «الأربعين النووية» التي جمعها الإمام النووي رحمه الله في جوامع الإسلام؟',
    questionEn: 'How many foundational Hadiths did Imam an-Nawawi actually include in his famous “Forty Hadith” collection?',
    optionsAr: ['٤٠ حديثاً بالضبط', '٤٢ حديثاً', '٥٠ حديثاً', '٣٥ حديثاً'],
    optionsEn: ['Exactly 40 Hadiths', '42 Hadiths', '50 Hadiths', '35 Hadiths'],
    correctIndex: 1,
    explanationAr: 'جمع الإمام يحيى بن شرف النووي رحمه الله ٤٢ حديثاً من جوامع الكلم وأصول الدين، وتُعرف اختصاراً بالأربعين النووية، ثم زاد عليها ابن رجب الحنبلي ٨ أحاديث في «جامع العلوم والحكم».',
    explanationEn: 'Imam an-Nawawi compiled 42 foundational Hadiths (commonly called the Forty Hadith), to which Ibn Rajab later added 8 in Jami al-Ulum wal-Hikam.',
    sourceAr: 'الأربعون النووية — الإمام يحيى بن شرف النووي',
    sourceEn: 'Al-Arba’un an-Nawawiyyah — Imam an-Nawawi',
  },
  {
    id: 'q_hadith_7',
    trackId: 'hadith',
    difficulty: 'scholar',
    questionAr: 'ما الفرق بين «الحديث القدسي» و«القرآن الكريم»؟',
    questionEn: 'What is a key difference between a Hadith Qudsi and the Noble Quran?',
    optionsAr: [
      'كلاهما يُتعبّد بتلاوته في الصلاة',
      'القرآن متعبّد بتلاوته ومعجز ومتواتر بلفظه ومعناه، أما الحديث القدسي فلا يُقرأ به في الصلاة كقرآن',
      'الحديث القدسي ليس منسوباً لله تعالى',
      'لا يوجد فرق بينهما',
    ],
    optionsEn: [
      'Both are recited as Quran during Salah',
      'The Quran is miraculous, mutawatir, and recited in Salah, while Hadith Qudsi is not recited as Quran in prayer',
      'Hadith Qudsi is not attributed to Allah',
      'There is no difference between them',
    ],
    correctIndex: 1,
    explanationAr: 'القرآن الكريم كلام الله المعجز المتواتر المتعبّد بتلاوته في الصلاة، أما الحديث القدسي فمعناه من الله ويُروى بلسان النبي ﷺ ولا يُتعبد بتلاوته في الصلاة.',
    explanationEn: 'The Quran is Allah’s verbatim miraculous Book recited in prayer and transmitted with mass tawatur, whereas Hadith Qudsi is narrated through the Prophet ﷺ and not recited as Quran in Salah.',
    sourceAr: 'مباحث في علوم القرآن ومصطلح الحديث',
    sourceEn: 'Ulum al-Quran & Mustalah al-Hadith',
  },
  {
    id: 'q_hadith_8',
    trackId: 'hadith',
    difficulty: 'scholar',
    questionAr: 'في حديث جبريل المشهور حين سأل النبي ﷺ عن «الإحسان»، ماذا كان جواب النبي ﷺ؟',
    questionEn: 'In the famous Hadith of Jibril, how did the Prophet ﷺ define “Ihsan” (spiritual excellence)?',
    optionsAr: [
      'أن تصلي خمس صلوات في اليوم',
      'أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك',
      'أن تؤمن بالقدر خيره وشره',
      'أن تصوم رمضان وتزكي مالك',
    ],
    optionsEn: [
      'To pray five daily prayers',
      'To worship Allah as though you see Him, and if you cannot see Him, know that He sees you',
      'To believe in Divine Decree',
      'To fast Ramadan and pay Zakah',
    ],
    correctIndex: 1,
    explanationAr: 'عرّف النبي ﷺ الإحسان بمقام المشاهدة والمراقبة: «أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك»، وهو أعلى مراتب الدين بعد الإسلام والإيمان.',
    explanationEn: 'The Prophet ﷺ defined Ihsan as constant spiritual awareness of Allah: worshipping Him as if seeing Him, knowing He always sees us.',
    sourceAr: 'صحيح مسلم (٨) وصحيح البخاري (٥٠)',
    sourceEn: 'Sahih Muslim (8) & Sahih al-Bukhari (50)',
  },

  // ===================== 4. FIQH & WORSHIP (8 Questions) =====================
  {
    id: 'q_fiqh_1',
    trackId: 'fiqh',
    difficulty: 'easy',
    questionAr: 'كم عدد ركعات السنن الرواتب المؤكدة في اليوم والليلة التي يُبنى لمن حافظ عليها بيت في الجنة؟',
    questionEn: 'How many rak’ahs of confirmed daily Sunnah (Rawatib) prayers earn a believer a house in Paradise?',
    optionsAr: ['٨ ركعات', '١٠ ركعات', '١٢ ركعة', '١٦ ركعة'],
    optionsEn: ['8 rak’ahs', '10 rak’ahs', '12 rak’ahs', '16 rak’ahs'],
    correctIndex: 2,
    explanationAr: 'قال النبي ﷺ: «ما من عبد مسلم يصلي لله كل يوم ثنتي عشرة ركعة تطوعاً غير فريضة، إلا بنى الله له بيتاً في الجنة»، وهي: ٤ قبل الظهر، و٢ بعدها، و٢ بعد المغرب، و٢ بعد العشاء، و٢ قبل الفجر.',
    explanationEn: 'The Prophet ﷺ promised a house in Paradise for consistently praying 12 daily Sunnah rak’ahs: 2 before Fajr, 4 before & 2 after Dhuhr, 2 after Maghrib, and 2 after Isha.',
    sourceAr: 'صحيح مسلم (٧٢٨) وسنن الترمذي (٤١٥)',
    sourceEn: 'Sahih Muslim (728) & Jami at-Tirmidhi (415)',
  },
  {
    id: 'q_fiqh_2',
    trackId: 'fiqh',
    difficulty: 'easy',
    questionAr: 'كم نسبة زكاة المال الواجبة في النقود والذهب والفضة إذا بلغت النصاب وحال عليها الحول؟',
    questionEn: 'What is the obligatory Zakah rate on eligible cash, gold, and silver held for one lunar year above Nisab?',
    optionsAr: ['١٪', '٢.٥٪ (ربع العشر)', '٥٪', '١٠٪'],
    optionsEn: ['1%', '2.5% (One-fortieth)', '5%', '10%'],
    correctIndex: 1,
    explanationAr: 'نسبة زكاة النقدين (الذهب والفضة وما يقوم مقامهما من العملات) هي ربع العُشر أي ٢.٥٪ (المال مقسوماً على ٤٠) إذا بلغ النصاب وحال عليه حول هجري كامل.',
    explanationEn: 'Zakah on savings, gold, and silver exceeding the Nisab for one full lunar year is 2.5% (1/40th).',
    sourceAr: 'صحيح البخاري (١٤٥٤) وسنن أبي داود (١٥٧٢)',
    sourceEn: 'Sahih al-Bukhari (1454) & Sunan Abi Dawud (1572)',
  },
  {
    id: 'q_fiqh_3',
    trackId: 'fiqh',
    difficulty: 'easy',
    questionAr: 'ما هو الركن الأعظم في الحج الذي قال عنه النبي ﷺ: «الحج عرفة»؟',
    questionEn: 'What is the supreme pillar of Hajj about which the Prophet ﷺ said, “Hajj is Arafah”?',
    optionsAr: ['المبيت بمزدلفة', 'الوقوف بعرفة', 'رمي الجمرات', 'السعي بين الصفا والمروة'],
    optionsEn: ['Staying overnight at Muzdalifah', 'Standing at Arafah', 'Stoning the Jamarat', 'Sa’i between Safa and Marwah'],
    correctIndex: 1,
    explanationAr: 'الوقوف بعرفة يوم التاسع من ذي الحجة هو أعظم أركان الحج، ومن أدركه ولو لحظة من زوال يوم عرفة حتى فجر يوم النحر فقد أدرك الحج.',
    explanationEn: 'Standing at the plain of Arafah on 9 Dhul-Hijjah is the essential pillar without which Hajj is not valid.',
    sourceAr: 'سنن الترمذي (٨٨٩) وأبي داود (١٩٤٩) — صحيح',
    sourceEn: 'Jami at-Tirmidhi (889) & Sunan Abi Dawud (1949)',
  },
  {
    id: 'q_fiqh_4',
    trackId: 'fiqh',
    difficulty: 'medium',
    questionAr: 'من أكل أو شرب ناسياً وهو صائم في نهار رمضان، ما حكم صيامه؟',
    questionEn: 'What is the ruling if a fasting person eats or drinks out of genuine forgetfulness during Ramadan?',
    optionsAr: [
      'بطل صومه وعليه القضاء والكفارة',
      'بطل صومه وعليه القضاء فقط',
      'صومه صحيح تام ويُتم صيامه، فإنما أطعمه الله وسقاه',
      'يكمل يومه ثم يطعم مسكيناً',
    ],
    optionsEn: [
      'Fast is broken; must make up and pay expiation',
      'Fast is broken; must make up the day',
      'Fast remains completely valid; they simply continue fasting',
      'Must feed a needy person',
    ],
    correctIndex: 2,
    explanationAr: 'قال النبي ﷺ: «من نسي وهو صائم فأكل أو شرب فليتم صومه، فإنما أطعمه الله وسقاه»، فصيامه صحيح ولا قضاء عليه ولا كفارة.',
    explanationEn: 'The Prophet ﷺ stated: “Whoever forgets while fasting and eats or drinks, let them complete their fast, for Allah has fed them and given them drink.”',
    sourceAr: 'صحيح البخاري (١٩٣٣) وصحيح مسلم (١١٥٥)',
    sourceEn: 'Sahih al-Bukhari (1933) & Sahih Muslim (1155)',
  },
  {
    id: 'q_fiqh_5',
    trackId: 'fiqh',
    difficulty: 'medium',
    questionAr: 'ما هي الفرائض الأربعة المذكورة صراحةً في آية الوضوء بسورة المائدة؟',
    questionEn: 'Which four limbs/actions are explicitly commanded in the Quranic verse of Wudu (Surah Al-Ma’idah 5:6)?',
    optionsAr: [
      'غسل الوجه، واليدين إلى المرفقين، ومسح الرأس، وغسل الرجلين إلى الكعبين',
      'المضمضة، والاستنشاق، وغسل الأذنين، ومسح الرقبة',
      'غسل الكفين، وغسل الوجه، ومسح الأذنين، وغسل القدمين',
      'النية فقط دون ترتيب',
    ],
    optionsEn: [
      'Washing the face, arms to elbows, wiping the head, and washing the feet to the ankles',
      'Rinsing mouth, nose, ears, and wiping the neck',
      'Washing hands, face, wiping ears, and washing feet',
      'Intention alone without washing',
    ],
    correctIndex: 0,
    explanationAr: 'قال تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ﴾.',
    explanationEn: 'Surah Al-Ma’idah 5:6 explicitly commands washing the face, washing arms up to the elbows, wiping the head, and washing the feet up to the ankles.',
    sourceAr: 'سورة المائدة — الآية ٦',
    sourceEn: 'Surah Al-Ma’idah — Ayah 6',
  },
  {
    id: 'q_fiqh_6',
    trackId: 'fiqh',
    difficulty: 'medium',
    questionAr: 'ما هي الصلاة التي تشتمل على ركوعين وسجدتين في كل ركعة؟',
    questionEn: 'Which special Islamic prayer includes two bowings (Ruku’) and two prostrations in each rak’ah?',
    optionsAr: ['صلاة الاستسقاء', 'صلاة الكسوف والخسوف', 'صلاة العيدين', 'صلاة الاستخارة'],
    optionsEn: ['Rain Prayer (Istisqa’)', 'Eclipse Prayer (Kusuf)', 'Eid Prayer', 'Istikharah Prayer'],
    correctIndex: 1,
    explanationAr: 'صلاة الكسوف والخسوف ركعتان، في كل ركعة قيامان طويلان وقراءتان وركوعان وسجدتان، كما ثبت في الصحيحين عن عائشة وابن عباس رضي الله عنهم.',
    explanationEn: 'The Solar/Lunar Eclipse prayer consists of two rak’ahs, each containing two standings, two recitations, two bowings, and two prostrations.',
    sourceAr: 'صحيح البخاري (١٠٤٦) وصحيح مسلم (٩٠١)',
    sourceEn: 'Sahih al-Bukhari (1046) & Sahih Muslim (901)',
  },
  {
    id: 'q_fiqh_7',
    trackId: 'fiqh',
    difficulty: 'scholar',
    questionAr: 'ما هي المدة المشروعة للمسح على الخفين أو الجوربين الساترين للمقيم وللمسافر؟',
    questionEn: 'What is the maximum permitted duration for wiping over leather socks (Khuffayn) for a resident vs. a traveler?',
    optionsAr: [
      'يوم واحد للمقيم ويومان للمسافر',
      'يوم وليلة للمقيم، وثلاثة أيام بلياليها للمسافر',
      'ثلاثة أيام للمقيم، وسبعة أيام للمسافر',
      'صلاة واحدة فقط للمقيم',
    ],
    optionsEn: [
      '1 day for resident, 2 days for traveler',
      '1 day & night (24h) for resident, 3 days & nights (72h) for traveler',
      '3 days for resident, 7 days for traveler',
      'One prayer only for resident',
    ],
    correctIndex: 1,
    explanationAr: 'ثبت عن علي بن أبي طالب رضي الله عنه أن رسول الله ﷺ جعل ثلاثة أيام ولياليهن للمسافر، ويوماً وليلة للمقيم، ويبدأ الحساب من أول مسح بعد الحدث.',
    explanationEn: 'Ali ibn Abi Talib narrated that the Prophet ﷺ appointed 1 day and night for a resident and 3 days and nights for a traveler.',
    sourceAr: 'صحيح مسلم (٢٧٦)',
    sourceEn: 'Sahih Muslim (276)',
  },
  {
    id: 'q_fiqh_8',
    trackId: 'fiqh',
    difficulty: 'scholar',
    questionAr: 'أين يُشرع التيمّم بالصعيد الطاهر بدلاً من الوضوء أو الغسل؟',
    questionEn: 'When is Tayammum (dry ablution with pure earth) legislated in place of Wudu or Ghusl?',
    optionsAr: [
      'عند الكسل عن استخدام الماء فقط',
      'عند فقد الماء أو العجز عن استعماله لمرض أو ضرر محقق',
      'في صلاة النوافل دون الفرائض',
      'أثناء السفر حتى مع وجود الماء الكافي',
    ],
    optionsEn: [
      'Whenever one feels lazy to use water',
      'When water is unavailable or using it would cause genuine medical harm',
      'Only for voluntary prayers',
      'During travel even when ample water is present',
    ],
    correctIndex: 1,
    explanationAr: 'شرع الله التيمم تيسيراً ورحمة عند عدم وجود الماء أو الخوف من الضرر باستعماله، قال تعالى: ﴿فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا﴾.',
    explanationEn: 'Allah legislated Tayammum out of mercy when water is absent or harmful to use due to illness or extreme cold.',
    sourceAr: 'سورة النساء (٤٣) وسورة المائدة (٦)',
    sourceEn: 'Surah An-Nisa (4:43) & Surah Al-Ma’idah (5:6)',
  },

  // ===================== 5. AQIDAH & AKHLAQ (8 Questions) =====================
  {
    id: 'q_aqidah_1',
    trackId: 'aqidah',
    difficulty: 'easy',
    questionAr: 'كم عدد أركان الإيمان الستة كما بيّنها النبي ﷺ في حديث جبريل؟',
    questionEn: 'How many pillars of Iman (faith) did the Prophet ﷺ teach in the Hadith of Jibril?',
    optionsAr: ['خمسة أركان', 'ستة أركان', 'سبعة أركان', 'أربعة أركان'],
    optionsEn: ['Five pillars', 'Six pillars', 'Seven pillars', 'Four pillars'],
    correctIndex: 1,
    explanationAr: 'أركان الإيمان ستة: الإيمان بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، وبالقدر خيره وشره. أما أركان الإسلام فخمسة.',
    explanationEn: 'The six pillars of Iman are belief in Allah, His angels, His books, His messengers, the Last Day, and Divine Decree (Qadar).',
    sourceAr: 'صحيح مسلم (٨)',
    sourceEn: 'Sahih Muslim (8)',
  },
  {
    id: 'q_aqidah_2',
    trackId: 'aqidah',
    difficulty: 'easy',
    questionAr: 'كم عدد أسماء الله الحسنى التي وعد النبي ﷺ من أحصاها وعمل بمقتضاها بدخول الجنة؟',
    questionEn: 'How many Beautiful Names of Allah did the Prophet ﷺ highlight with the promise of Paradise for whoever learns, understands, and lives by them?',
    optionsAr: ['٧٠ اسماً', '٩٩ اسماً', '١٢٠ اسماً', '٥٠ اسماً'],
    optionsEn: ['70 Names', '99 Names', '120 Names', '50 Names'],
    correctIndex: 1,
    explanationAr: 'قال النبي ﷺ: «إن لله تسعة وتسعين اسماً مائة إلا واحداً، من أحصاها دخل الجنة»؛ وإحصاؤها يعني حفظها وفهم معانيها والتعبد لله بمقتضاها.',
    explanationEn: 'The Prophet ﷺ said Allah has 99 Names—one hundred minus one—and whoever enumerates, comprehends, and lives by them enters Paradise.',
    sourceAr: 'صحيح البخاري (٢٧٣٦) وصحيح مسلم (٢٦٧٧)',
    sourceEn: 'Sahih al-Bukhari (2736) & Sahih Muslim (2677)',
  },
  {
    id: 'q_aqidah_3',
    trackId: 'aqidah',
    difficulty: 'easy',
    questionAr: 'ما هو أثقل شيء يوضع في ميزان العبد المؤمن يوم القيامة كما أخبر النبي ﷺ؟',
    questionEn: 'What did the Prophet ﷺ say will be the heaviest thing placed on the believer’s scale on the Day of Judgment?',
    optionsAr: ['كثرة الكلام والجدال', 'حُسن الخُلُق', 'كثرة المال والضياع', 'طول السفر'],
    optionsEn: ['Excessive debate', 'Good character (Husn al-Khuluq)', 'Abundant wealth', 'Frequent travel'],
    correctIndex: 1,
    explanationAr: 'قال النبي ﷺ: «ما من شيء أثقل في ميزان المؤمن يوم القيامة من خُلُقٍ حسن»، وقال: «إنما بُعثت لأتمم صالح الأخلاق».',
    explanationEn: 'The Prophet ﷺ taught that nothing is heavier on the scale of a believer on Judgment Day than noble character.',
    sourceAr: 'سنن الترمذي (٢٠٠٢) وأبي داود (٤٧٩٩) — صحيح',
    sourceEn: 'Jami at-Tirmidhi (2002) & Sunan Abi Dawud (4799)',
  },
  {
    id: 'q_aqidah_4',
    trackId: 'aqidah',
    difficulty: 'medium',
    questionAr: 'من هم «أولو العزم من الرسل» الخمسة المذكورون في القرآن الكريم؟',
    questionEn: 'Who are the five Prophets of Strong Resolve (Ulul-Azm) mentioned in the Quran?',
    optionsAr: [
      'آدم وهود وصالح ولوط وشعيب عليهم السلام',
      'نوح وإبراهيم وموسى وعيسى ومحمد عليهم الصلاة والسلام',
      'يوسف وداود وسليمان وأيوب ويونس عليهم السلام',
      'إسماعيل وإسحاق ويعقوب وهارون وزكريا عليهم السلام',
    ],
    optionsEn: [
      'Adam, Hud, Salih, Lut, and Shu’ayb',
      'Nuh, Ibrahim, Musa, Isa, and Muhammad (peace be upon them all)',
      'Yusuf, Dawud, Sulayman, Ayyub, and Yunus',
      'Isma’il, Ishaq, Ya’qub, Harun, and Zakariyya',
    ],
    correctIndex: 1,
    explanationAr: 'جاء ذكر أولي العزم الخمسة مجتمعين في سورة الأحزاب (٧) وسورة الشورى (١٣): نوح، وإبراهيم، وموسى، وعيسى، وخاتمهم محمد عليهم الصلاة والسلام.',
    explanationEn: 'The five Messengers of Strong Resolve are named together in Surah Al-Ahzab (33:7) and Surah Ash-Shura (42:13): Nuh, Ibrahim, Musa, Isa, and Muhammad ﷺ.',
    sourceAr: 'سورة الأحزاب (٧) وسورة الشورى (١٣)',
    sourceEn: 'Surah Al-Ahzab (33:7) & Surah Ash-Shura (42:13)',
  },
  {
    id: 'q_aqidah_5',
    trackId: 'aqidah',
    difficulty: 'medium',
    questionAr: 'في حديث النبي ﷺ: «ليس الشديد بالصُّرَعة»، فمن هو الشديد الحقيقي؟',
    questionEn: 'In the Hadith “The strong person is not the one who overcomes others in wrestling,” who is truly strong?',
    optionsAr: [
      'الذي يرفع أثقل الأوزان',
      'الذي يملك نفسه عند الغضب',
      'الذي يغلب خصومه بالجدال',
      'الذي يملك أكبر ثروة',
    ],
    optionsEn: [
      'The one who lifts the heaviest weight',
      'The one who controls himself in anger',
      'The one who wins every argument',
      'The one who owns the most wealth',
    ],
    correctIndex: 1,
    explanationAr: 'ربّى النبي ﷺ أصحابه على القوة النفسية وضبط الانفعال فقال: «إنما الشديد الذي يملك نفسه عند الغضب».',
    explanationEn: 'The Prophet ﷺ redefined true strength as inner self-mastery and restraint during anger.',
    sourceAr: 'صحيح البخاري (٦١١٤) وصحيح مسلم (٢٦٠٩)',
    sourceEn: 'Sahih al-Bukhari (6114) & Sahih Muslim (2609)',
  },
  {
    id: 'q_aqidah_6',
    trackId: 'aqidah',
    difficulty: 'medium',
    questionAr: 'ما هي الكتب السماوية الأربعة التي سُمّيت صراحةً في القرآن الكريم مع الصحف؟',
    questionEn: 'Which four revealed scriptures are explicitly named in the Noble Quran?',
    optionsAr: [
      'التوراة والزبور والإنجيل والقرآن الكريم',
      'التوراة والصحف فقط',
      'الإنجيل والقرآن فقط',
      'الزبور والقرآن فقط',
    ],
    optionsEn: [
      'The Tawrah, Zabur, Injil, and the Noble Quran',
      'Only the Tawrah and Scrolls',
      'Only the Injil and Quran',
      'Only the Zabur and Quran',
    ],
    correctIndex: 0,
    explanationAr: 'ذكر القرآن الكريم التوراة (على موسى)، والزبور (على داود)، والإنجيل (على عيسى)، والقرآن الكريم (على محمد ﷺ) مهيمناً عليها جميعاً، إلى جانب صحف إبراهيم وموسى.',
    explanationEn: 'The Quran explicitly names the Tawrah (Musa), Zabur (Dawud), Injil (Isa), and the Quran (Muhammad ﷺ), alongside the Scrolls of Ibrahim and Musa.',
    sourceAr: 'سورة النساء (١٦٣) وسورة المائدة (٤٦-٤٨)',
    sourceEn: 'Surah An-Nisa (4:163) & Surah Al-Ma’idah (5:46-48)',
  },
  {
    id: 'q_aqidah_7',
    trackId: 'aqidah',
    difficulty: 'scholar',
    questionAr: 'ما معنى اسم الله الحسنى «القيّوم» الذي ورد في آية الكرسي ومطلع آل عمران؟',
    questionEn: 'What does Allah’s Beautiful Name “Al-Qayyum” (in Ayat al-Kursi) signify?',
    optionsAr: [
      'القائم بنفسه الغني عن خلقه، والمقيم المدبّر لشؤون جميع المخلوقات',
      'القادر على العذاب فقط',
      'المختص برزق الإنسان وحده',
      'العالم بالماضي فقط',
    ],
    optionsEn: [
      'The Self-Subsisting who needs none, and the Sustainer who upholds all creation',
      'Capable of punishment only',
      'Provider for humans alone',
      'Knower of the past only',
    ],
    correctIndex: 0,
    explanationAr: '«القيّوم» صيغة مبالغة تجمع معنيين عظيمين: كمال غنى الله تعالى وقيامه بنفسه، وكمال قيامه بحفظ وتدبير السماوات والأرض ومن فيهن في كل لحظة.',
    explanationEn: 'Al-Qayyum combines absolute self-sufficiency with continuous, effortless sustenance and governance of the entire universe.',
    sourceAr: 'تفسير الطبري وابن كثير — سورة البقرة (٢٥٥)',
    sourceEn: 'Tafsir at-Tabari & Ibn Kathir — Al-Baqarah (2:255)',
  },
  {
    id: 'q_aqidah_8',
    trackId: 'aqidah',
    difficulty: 'scholar',
    questionAr: 'ما الصفة التي جعلها النبي ﷺ ميزاناً للإيمان في قوله: «لا يؤمن أحدكم حتى يحب لأخيه...»؟',
    questionEn: 'Complete the authentic Prophetic principle: “None of you truly believes until he loves for his brother...”',
    optionsAr: [
      'ما يحب لنفسه من الخير',
      'مثل ماله تماماً',
      'أن يوافق رأيه دائماً',
      'أن يسكن بجواره',
    ],
    optionsEn: [
      'What he loves for himself of good',
      'The exact same wealth',
      'To always agree with his opinion',
      'To live in the same neighborhood',
    ],
    correctIndex: 0,
    explanationAr: 'حديث أنس بن مالك رضي الله عنه: «لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه»، وهو أصل عظيم في سلامة الصدر وترابط المجتمع الإسلامي.',
    explanationEn: 'Narrated by Anas ibn Malik, this Hadith establishes purity of heart and genuine goodwill as hallmarks of complete faith.',
    sourceAr: 'صحيح البخاري (١٣) وصحيح مسلم (٤٥)',
    sourceEn: 'Sahih al-Bukhari (13) & Sahih Muslim (45)',
  },
];

/**
 * Deterministic daily hash so everyone gets the exact same 5-question verified
 * Daily Challenge (1 question per track!) on any calendar day, rotating smoothly.
 */
function hashDateKey(dateKey: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    h ^= dateKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getDailyChallengeQuestions(dateKey = getTodayKey()): CommunityQuizQuestion[] {
  const seed = hashDateKey(dateKey);
  const picks: CommunityQuizQuestion[] = [];
  COMMUNITY_TRACKS.forEach((track, idx) => {
    const trackPool = VERIFIED_QUIZ_BANK.filter((q) => q.trackId === track.id);
    if (trackPool.length > 0) {
      const chosen = trackPool[(seed + idx * 3) % trackPool.length];
      picks.push(chosen);
    }
  });
  return picks;
}

export function getTrackQuestions(trackId: CommunityTrackId | 'mixed'): CommunityQuizQuestion[] {
  if (trackId === 'mixed') {
    // 10 balanced questions: 2 from each track, freshly shuffled
    const picks: CommunityQuizQuestion[] = [];
    COMMUNITY_TRACKS.forEach((track) => {
      const pool = VERIFIED_QUIZ_BANK.filter((q) => q.trackId === track.id);
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      picks.push(...shuffled.slice(0, 2));
    });
    return picks.sort(() => Math.random() - 0.5);
  }
  return VERIFIED_QUIZ_BANK.filter((q) => q.trackId === trackId);
}

// =========================================================================
// LOCAL PERSISTENCE FOR STREAKS, SCORES, RANKS & ACHIEVEMENTS
// =========================================================================
export interface DailyCompletionRecord {
  score: number;
  total: number;
  completedAt: number;
}

export interface CommunityProgressState {
  totalAnswered: number;
  totalCorrect: number;
  points: number;
  dailyStreak: number;
  lastDailyDate: string | null;
  dailyHistory: Record<string, DailyCompletionRecord>;
  trackBestScores: Record<string, { best: number; total: number }>;
  quizzesCompleted: number;
}

const COMMUNITY_STORAGE_KEY = 'zahed_community_progress_v1';

const DEFAULT_PROGRESS: CommunityProgressState = {
  totalAnswered: 0,
  totalCorrect: 0,
  points: 0,
  dailyStreak: 0,
  lastDailyDate: null,
  dailyHistory: {},
  trackBestScores: {},
  quizzesCompleted: 0,
};

export function loadCommunityProgress(): CommunityProgressState {
  try {
    const raw = localStorage.getItem(COMMUNITY_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<CommunityProgressState>;
    return {
      totalAnswered: Number(parsed.totalAnswered || 0),
      totalCorrect: Number(parsed.totalCorrect || 0),
      points: Number(parsed.points || 0),
      dailyStreak: Number(parsed.dailyStreak || 0),
      lastDailyDate: parsed.lastDailyDate || null,
      dailyHistory: parsed.dailyHistory || {},
      trackBestScores: parsed.trackBestScores || {},
      quizzesCompleted: Number(parsed.quizzesCompleted || 0),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveCommunityProgress(state: CommunityProgressState): void {
  try {
    localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function getYesterdayKey(todayStr: string): string {
  const [y, m, d] = todayStr.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) - 1);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function recordQuizResult(
  prev: CommunityProgressState,
  opts: {
    mode: 'daily' | 'track';
    trackKey: string;
    score: number;
    total: number;
    dateKey?: string;
  }
): CommunityProgressState {
  const today = opts.dateKey || getTodayKey();
  const earnedPoints = opts.score * 20 + (opts.score === opts.total ? 30 : 0);

  let nextStreak = prev.dailyStreak;
  let nextLastDaily = prev.lastDailyDate;
  const nextDailyHistory = { ...prev.dailyHistory };

  if (opts.mode === 'daily') {
    const alreadyDoneToday = Boolean(prev.dailyHistory[today]);
    nextDailyHistory[today] = {
      score: Math.max(opts.score, prev.dailyHistory[today]?.score ?? 0),
      total: opts.total,
      completedAt: Date.now(),
    };
    if (!alreadyDoneToday) {
      const yesterday = getYesterdayKey(today);
      nextStreak = prev.lastDailyDate === yesterday ? prev.dailyStreak + 1 : 1;
      nextLastDaily = today;
    }
  }

  const nextTrackBest = { ...prev.trackBestScores };
  if (opts.mode === 'track') {
    const prevBest = nextTrackBest[opts.trackKey]?.best ?? 0;
    nextTrackBest[opts.trackKey] = {
      best: Math.max(prevBest, opts.score),
      total: opts.total,
    };
  }

  const next: CommunityProgressState = {
    totalAnswered: prev.totalAnswered + opts.total,
    totalCorrect: prev.totalCorrect + opts.score,
    points: prev.points + earnedPoints,
    dailyStreak: nextStreak,
    lastDailyDate: nextLastDaily,
    dailyHistory: nextDailyHistory,
    trackBestScores: nextTrackBest,
    quizzesCompleted: prev.quizzesCompleted + 1,
  };
  saveCommunityProgress(next);
  return next;
}

export interface ScholarRankInfo {
  titleAr: string;
  titleEn: string;
  minPoints: number;
  nextPoints: number | null;
}

export const SCHOLAR_RANKS: ScholarRankInfo[] = [
  { titleAr: 'طالب معرفة', titleEn: 'Seeker of Knowledge', minPoints: 0, nextPoints: 150 },
  { titleAr: 'قارئ مثابر', titleEn: 'Steadfast Reader', minPoints: 150, nextPoints: 400 },
  { titleAr: 'باحث موثّق', titleEn: 'Verified Researcher', minPoints: 400, nextPoints: 800 },
  { titleAr: 'محقّق في التراث', titleEn: 'Heritage Scholar', minPoints: 800, nextPoints: 1400 },
  { titleAr: 'سفير الزاهد', titleEn: 'Al-Zahid Ambassador', minPoints: 1400, nextPoints: null },
];

export function getCurrentScholarRank(points: number): ScholarRankInfo {
  let active = SCHOLAR_RANKS[0];
  for (const r of SCHOLAR_RANKS) {
    if (points >= r.minPoints) active = r;
  }
  return active;
}
