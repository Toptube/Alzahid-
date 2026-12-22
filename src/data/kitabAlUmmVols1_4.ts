import type { Localized8 } from '../types/scholars';
import { loc8 } from './scholarsHelpers';

export interface ClassicalQuranProof {
  surah: number;
  ayah: number;
  endAyah?: number;
  surahNameAr: string;
  surahNameEn: string;
  textAr: string;
  translationEn: string;
}

export interface ClassicalHadithProof {
  narratorAr: string;
  narratorEn: string;
  textAr: string;
  translationEn: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
  gradeEn: string;
}

export interface ClassicalSectionBlock {
  headingAr: string;
  headingEn: string;
  bodyAr: string;
  bodyEn: string;
}

export interface ClassicalFiqhChapter {
  id: string;
  volumeId: string;
  order: number;
  readMinutes: number;
  title: Localized8;
  subtitle: Localized8;
  quranEvidence: ClassicalQuranProof[];
  hadithEvidence: ClassicalHadithProof;
  sections: ClassicalSectionBlock[];
  rulingsAr: string[];
  rulingsEn: string[];
  sourceCitationAr: string;
  sourceCitationEn: string;
  azharNoteAr: string;
  azharNoteEn: string;
  keywords: string[];
}

export interface ClassicalFiqhVolume {
  id: string;
  number: number;
  wingId?: 'ihya' | 'fiqh-trilogy';
  title: Localized8;
  subtitle: Localized8;
  overviewAr: string;
  overviewEn: string;
  chapters: ClassicalFiqhChapter[];
}

export const KITAB_AL_UMM_VOLS_1_4: ClassicalFiqhVolume[] = [
  {
    id: 'umm-v1-taharah-salah',
    number: 1,
    title: loc8(
      'المجلد الأول: كتاب الطهارة والصلاة',
      'Volume 1: Book of Purification & Prayer',
      'Tome 1 : Livre de la Purification et de la Prière',
      'Deel 1: Boek van Reiniging en Gebed',
      'Band 1: Buch der Reinheit und des Gebets',
      '1. Cilt: Tahâret ve Namaz Kitabı',
      'Jilid 1: Kitab Thaharah dan Shalat',
      'Volume 1: Libro della Purificazione e della Preghiera'
    ),
    subtitle: loc8(
      'المياه والوضوء والتيمم، شروط وأركان الصلاة، الفاتحة، والجماعة والجمعة والسفر',
      'Waters, ablution, Tayammum, pillars of prayer, Al-Fatihah, congregation, Friday, and travel',
      'Eaux, ablutions, Tayammum, piliers de la prière, Al-Fâtiha, prière en commun et voyage',
      'Water, wudu, tayammum, gebedspilaren, Al-Fatihah, gezamenlijk gebed en reizen',
      'Wasser, Gebetswaschung, Tayammum, Gebetssäulen, Al-Fatihah, Gemeinschaftsgebet und Reise',
      'Sular, abdest, teyemmüm, namazın rükünleri, Fâtiha, cemaat, cuma ve sefer namazı',
      'Air, wudhu, tayamum, rukun shalat, Al-Fatihah, berjamaah, Jumat, dan safar',
      'Acque, abluzione, Tayammum, pilastri della preghiera, Al-Fatihah, congregazione e viaggio'
    ),
    overviewAr:
      'يفتتح الإمام محمد بن إدريس الشافعي موسوعته الكبرى «الأم» بفقه الطهارة والصلاة؛ فيُؤصّل أقسام المياه بالقرآن والسنّة، ويُفصّل أركان الوضوء والغسل والتيمم، ثم يبني فقه الصلاة على الدليل النبوي الصحيح مع ضبط أركانها كالنية وتكبيرة الإحرام وقراءة الفاتحة والطمأنينة، وأحكام الجماعة والجمعة والعيدين وقصر الصلاة وجمعها.',
    overviewEn:
      'Imam Muhammad ibn Idris al-Shafi‘i opens his monumental Kitab al-Umm with Purification and Prayer: classifying waters by Quran and Sunnah, detailing Wudu, Ghusl, and Tayammum, establishing the obligatory pillars of Salah including intention, Fatiha recitation, and composure, and setting out congregation, Friday, Eid, and travel rulings.',
    chapters: [
      {
        id: 'umm-v1-c1-taharah-waters',
        volumeId: 'umm-v1-taharah-salah',
        order: 1,
        readMinutes: 7,
        title: loc8(
          'فقه المياه والطهارة والوضوء والتيمم في «كتاب الأم»',
          'Jurisprudence of Waters, Purification, Ablution & Tayammum in Kitab al-Umm',
          'Jurisprudence des eaux, de la purification, des ablutions et du Tayammum',
          'Jurisprudentie van water, reiniging, wudu en tayammum in Kitab al-Umm',
          'Rechtslehre der Gewässer, Reinheit, Waschung und des Tayammum',
          'el-Ümm’de Sular, Tahâret, Abdest ve Teyemmüm Fıkhı',
          'Fikih Air, Thaharah, Wudhu, dan Tayamum dalam Kitab Al-Umm',
          'Giurisprudenza delle acque, purificazione, abluzione e Tayammum'
        ),
        subtitle: loc8(
          'أقسام المياه عند الإمام الشافعي، وحدّ القلّتين، وفرائض الوضوء الستة، ورخصة التيمم',
          'Al-Shafi‘i’s water taxonomy, the Qullatayn measure, six pillars of Wudu, and Tayammum',
          'Taxonomie des eaux, mesure des Qullatayn, six piliers des ablutions et Tayammum',
          'Waterindeling, de Qullatayn-maat, zes pilaren van wudu en tayammum',
          'Wasserkategorien, Qullatayn-Maß, sechs Säulen des Wudu und Tayammum',
          'İmam Şâfiî’ye göre suların kısımları, kulleteyn ölçüsü, abdestin farzları ve teyemmüm',
          'Klasifikasi air, ukuran dua qullah, enam rukun wudhu, dan rukhsah tayamum',
          'Classificazione delle acque, misura Qullatayn, sei pilastri del Wudu e Tayammum'
        ),
        quranEvidence: [
          {
            surah: 5,
            ayah: 6,
            surahNameAr: 'سورة المائدة',
            surahNameEn: 'Surah Al-Ma’idah',
            textAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ',
            translationEn:
              'O you who believe, when you rise for prayer, wash your faces and your forearms to the elbows and wipe over your heads and wash your feet to the ankles.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه قال: قال رسول الله ﷺ في البحر:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) regarding sea water:',
          textAr: '«هُوَ الطَّهُورُ مَاؤُهُ، الْحِلُّ مَيْتَتُهُ.»',
          translationEn: '“Its water is purifying, and its dead sea-creatures are lawful.”',
          sourceAr: 'سنن أبي داود (٨٣) والترمذي (٦٩) والنسائي (٥٩) — حديث صحيح',
          sourceEn: 'Sunan Abi Dawud (83), al-Tirmidhi (69), al-Nasa’i (59) — Sahih',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: الأصل في المياه وضابط الطهورية عند الشافعي',
            headingEn: 'First: Pure Waters & Al-Shafi‘i’s Standard of Purification',
            bodyAr:
              'يبدأ الإمام الشافعي في «الأم» بقاعدةٍ قرآنيةٍ محكمة: كل ماءٍ نزل من السماء أو نبع من الأرض على أصل خلقته فهو طاهرٌ في نفسه مطهّرٌ لغيره؛ لقوله تعالى: ﴿وَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً طَهُورًا﴾ ولقول النبي ﷺ في البحر: «هو الطهور ماؤه». ويميّز الشافعي بدقةٍ لغوية وفقهية بين الماء المطلق الطهور، والماء المستعمل في رفع حدث، والماء المتغيّر بمخالطٍ طاهرٍ تغيّراً يسلبه اسم الماء، والماء المتنجّس.\n\nويُقرّر الإمام في ضابط الماء الكثير استناداً إلى حديث القلّتين أن الماء إذا بلغ قلّتين (وهو ما يُقدّره الفقهاء المعاصرون بنحو ١٩٠–٢٠٠ لتر تقريباً) لم ينجس بوقوع النجاسة إلا إذا تغيّر طعمه أو لونه أو ريحه، فجمع بذلك بين ظاهر النصوص وحفظ صحة الناس ويسر الشريعة.',
            bodyEn:
              'Imam al-Shafi‘i begins Kitab al-Umm with a firm Quranic maxim: all water descending from the sky or springing from the earth in its natural state is pure and purifying, anchored in Surah al-Furqan (25:48) and the Prophetic statement on seawater. With linguistic precision, he distinguishes absolute purifying water, water already used to lift ritual impurity, water altered by pure substances until it loses the name of water, and impure water.\n\nDrawing on the Qullatayn narration (estimated by contemporary jurists at roughly 190–200 liters), he concludes that abundant water does not become impure merely through contact unless its taste, color, or odor changes—harmonizing textual evidence with hygiene and ease.',
          },
          {
            headingAr: 'ثانياً: فرائض الوضوء الستة والترتيب والتيمم',
            headingEn: 'Second: The Six Pillars of Wudu, Sequence & Tayammum',
            bodyAr:
              'استنبط الإمام الشافعي من آية المائدة (٦) وحديث «إنما الأعمال بالنيات» ستة فرائض لا يصح الوضوء إلا بها: النية عند غسل أول جزء من الوجه، وغسل الوجه، وغسل اليدين إلى المرفقين، ومسح بعض الرأس (لاقتصار الباء في «برءوسكم» على التبعيض مع استحباب استيعاب الرأس)، وغسل الرجلين إلى الكعبين، والترتيب بين الأعضاء لأن الله تعالى أدخل ممسوحاً (الرأس) بين مغسولاتٍ (اليدين والرجلين)، والعرب لا تقطع النظير عن نظيره إلا لفائدة وهي الترتيب.\n\nأما التيمم فيؤصّله الشافعي رخصةً ربانيةً عند فقد الماء أو العجز عن استعماله لمرضٍ أو بردٍ شديدٍ يُخشى منه الضرر؛ بضربتين على التراب الطاهر ذي الغبار: ضربة للوجه وضربة لليدين إلى المرفقين، مع النية، فيرفع به استباحة الصلاة من غير حرج.',
            bodyEn:
              'From Surah al-Ma’idah (5:6) and the Hadith of intention, Imam al-Shafi‘i establishes six obligatory pillars of Wudu: intention at the start of washing the face, washing the face, washing the arms to the elbows, wiping part of the head (while recommending wiping the entire head), washing the feet to the ankles, and observing proper sequence—noting that the verse places a wiped limb between washed limbs specifically to mandate sequence.\n\nTayammum is established as a merciful dispensation when water is unavailable or harmful due to illness or severe cold: two strikes upon pure earth, wiping the face and forearms with intention, permitting prayer without hardship.',
          },
        ],
        rulingsAr: [
          'فرائض الوضوء عند الشافعي ستة: النية، غسل الوجه، غسل اليدين للمرفقين، مسح بعض الرأس، غسل الرجلين للكعبين، والترتيب.',
          'الماء المطلق طهورٌ ما لم يتغيّر أحد أوصافه الثلاثة بالنجاسة، أو يكن قليلاً دون القلتين فخالطته نجاسة.',
          'المسح على الخفّين ثابتٌ بالسنّة المتواترة يوماً وليلةً للمقيم وثلاثة أيام بلياليهن للمسافر بشرط لبسهما على طهارةٍ كاملة.',
          'التيمم عند العجز أو فقد الماء يُبيح الصلاة المفروضة والنوافل مع تجديده لكل فريضة في المعتمد الشافعي.',
        ],
        rulingsEn: [
          'The six Shafi‘i pillars of Wudu are intention, washing face, washing arms to elbows, wiping part of the head, washing feet to ankles, and sequence.',
          'Natural water remains purifying unless altered in taste, color, or odor by impurity, or if a small volume below two Qullas contacts impurity.',
          'Wiping over leather socks (Khuffayn) is authentically established for one day for residents and three days for travelers when worn in full Wudu.',
          'Tayammum permits obligatory and voluntary prayers whenever water is absent or medically harmful.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام محمد بن إدريس الشافعي (المجلد الأول: كتاب الطهارة، أبواب المياه والوضوء والتيمم)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 1: Book of Purification)',
        azharNoteAr: 'معتمد في تدريس الفقه الشافعي بالأزهر الشريف مع عرض وجوه التيسير بين المذاهب الأربعة.',
        azharNoteEn: 'Standard Shafi‘i curriculum at Al-Azhar Al-Sharif, taught alongside balanced comparative Fiqh.',
        keywords: ['كتاب الأم', 'الشافعي', 'الطهارة', 'المياه', 'القلتين', 'فرائض الوضوء', 'التيمم', 'المسح على الخفين'],
      },
      {
        id: 'umm-v1-c2-salah-pillars',
        volumeId: 'umm-v1-taharah-salah',
        order: 2,
        readMinutes: 8,
        title: loc8(
          'أركان الصلاة وقراءة الفاتحة والطمأنينة في «كتاب الأم»',
          'Pillars of Prayer, Reciting Al-Fatihah & Composure in Kitab al-Umm',
          'Piliers de la prière, récitation d’Al-Fâtiha et sérénité dans Kitâb al-Umm',
          'Pilaren van het gebed, recitatie van Al-Fatihah en rust in Kitab al-Umm',
          'Säulen des Gebets, Rezitation der Al-Fatihah und Ruhe in Kitab al-Umm',
          'el-Ümm’de Namazın Rükünleri, Fâtiha Kıraati ve Tâdil-i Erkân',
          'Rukun Shalat, Kewajiban Al-Fatihah, dan Thuma’ninah dalam Kitab Al-Umm',
          'Pilastri della preghiera, recitazione di Al-Fatihah e compostezza'
        ),
        subtitle: loc8(
          'تحقيق وجوب الفاتحة في كل ركعة، والبسملة آية منها، والطمأنينة، والسنن القولية والفعلية',
          'Obligation of Al-Fatihah in every Rak‘ah, Basmalah as its opening verse, composure, and Sunnahs',
          'Obligation d’Al-Fâtiha dans chaque rak‘a, Basmala comme verset, sérénité et sunnas',
          'Verplichting van Al-Fatihah per rak‘ah, Basmalah als vers, rust en soenna’s',
          'Pflicht der Al-Fatihah in jeder Rak‘ah, Basmalah als Vers, Ruhe und Sunnas',
          'Her rekâtta Fâtiha’nın farziyeti, Besmele, tâdil-i erkân ve sünnetler',
          'Wajibnya Al-Fatihah tiap rakaat, Basmalah bagian darinya, dan thuma’ninah',
          'Obbligo di Al-Fatihah in ogni rak‘ah, Basmalah come versetto e compostezza'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 238,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ',
            translationEn: 'Maintain with care the obligatory prayers and the middle prayer, and stand before Allah devoutly obedient.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عبادة بن الصامت رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated ‘Ubadah ibn al-Samit (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الْكِتَابِ.»',
          translationEn: '“There is no prayer for the one who does not recite the Opening of the Book (Al-Fatihah).”',
          sourceAr: 'صحيح البخاري (٧٥٦) وصحيح مسلم (٣٩٤)',
          sourceEn: 'Sahih al-Bukhari (756) & Sahih Muslim (394)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: بناء الشافعي لأركان الصلاة على حديث المسيء صلاته',
            headingEn: 'First: Grounding Prayer Pillars in the Hadith of the Man Who Prayed Badly',
            bodyAr:
              'يُقيم الإمام الشافعي أركان الصلاة في «الأم» على الجمع الدقيق بين نصوص القرآن الكريم والأحاديث النبوية الصحيحة، وفي طليعتها حديث «المسيء صلاته» الذي علّمه النبي ﷺ فيه الطمأنينة في كل ركن. فيُثبت أن الطمأنينة — أي سكون الأعضاء بقدر تسبيحة في الركوع والاعتدال والسجود والجلوس بين السجدتين — ركنٌ أساس لا تصح الصلاة بتركه؛ لأن الصلاة مناجاةٌ لرب العالمين لا نقرٌ سريع يُذهب الخشوع.\n\nكما يُفرّق الشافعي بين «أركان الصلاة» التي لا تسقط سهواً ولا عمداً، وبين «الأبعاض» (كالتشهد الأول والقنوت في الصبح عند الشافعية) التي تُجبر بسجود السهو، وبين «الهيئات» (كدعاء الاستفتاح والتسبيحات والتكبيرات الانتقالية) التي يُثاب فاعلها ولا تبطل الصلاة بتركها.',
            bodyEn:
              'Imam al-Shafi‘i anchors the pillars of prayer in the synthesis of Quranic verses and Sahih Sunnah, foremost the Hadith of the man whom the Prophet ﷺ instructed to pray with full composure. Thus, Tuma’ninah—pausing calmly in bowing, standing upright, prostration, and sitting between prostrations—is an indispensable pillar without which prayer is invalid.\n\nHe further distinguishes between non-negotiable Pillars (Arkan), Major Sunnahs (Ab‘ad, such as the first Tashahhud) compensated by prostration of forgetfulness, and Refinements (Hay’at) that enrich reward without invalidating prayer if omitted.',
          },
          {
            headingAr: 'ثانياً: قراءة الفاتحة والبسملة ورفع اليدين وسجود السهو',
            headingEn: 'Second: Al-Fatihah, Basmalah, Raising the Hands & Prostration of Forgetfulness',
            bodyAr:
              'يرى الإمام الشافعي في قوله الجديد المستقر في «الأم» أن قراءة الفاتحة ركنٌ في كل ركعة على الإمام والمنفرد والمأموم؛ عملاً بعموم حديث عبادة بن الصامت المتفق عليه: «لا صلاة لمن لم يقرأ بفاتحة الكتاب»، ويعدّ «بسم الله الرحمن الرحيم» آيةً كاملة من سورة الفاتحة فيقرؤها المصلّي وجوباً معها، مع الجهر بها في الصلوات الجهرية.\n\nويُثبت الشافعي استحباب رفع اليدين حذو المنكبين في أربعة مواضع ثابتة في الصحيحين: عند تكبيرة الإحرام، وعند الركوع، وعند الرفع منه، وعند القيام من التشهد الأول. كما يضبط سجود السهو بسجدتين قبل السلام لجبر النقص أو الشك في عدد الركعات مع البناء على اليقين (الأقل).',
            bodyEn:
              'In his settled Egyptian position recorded in Kitab al-Umm, Imam al-Shafi‘i holds that reciting Al-Fatihah is obligatory in every Rak‘ah for the Imam, solo worshipper, and follower alike, counting “Bismillah al-Rahman al-Rahim” as its opening verse.\n\nHe also affirms the Sunnah of raising the hands to shoulder level at four points established in Sahih al-Bukhari and Muslim: opening Takbir, entering bowing, rising from bowing, and standing from the first Tashahhud, while regulating prostration of forgetfulness as two prostrations before Salam.',
          },
        ],
        rulingsAr: [
          'أركان الصلاة عند الشافعية تشمل النية وتكبيرة الإحرام والقيام مع القدرة وقراءة الفاتحة والركوع والاعتدال والسجود والجلوس بين السجدتين والطمأنينة في كلها والتشهد الأخير والصلاة على النبي ﷺ والتسليمة الأولى والترتيب.',
          'البسملة آيةٌ من سورة الفاتحة في المذهب الشافعي وتُقرأ معها في كل ركعة.',
          'من شكّ في عدد ركعاته بنى على اليقين وهو الأقل وأتمّ صلاته وسجد للسهو قبل السلام.',
          'الخلاف بين المذاهب في قراءة المأموم للفاتحة خلف الإمام الجهرية خلافٌ فقهي معتبر يُراعى فيه الأدب والائتلاف.',
        ],
        rulingsEn: [
          'Shafi‘i pillars include intention, opening Takbir, standing when able, Al-Fatihah, bowing, rising, prostrating, sitting between prostrations, composure in all, final Tashahhud, blessings on the Prophet ﷺ, first Salam, and sequence.',
          'The Basmalah is counted as a verse of Al-Fatihah in the Shafi‘i school.',
          'Anyone uncertain of the number of Rak‘ahs builds upon the lesser, certain count and performs prostration of forgetfulness before Salam.',
          'Juristic differences over the follower reciting Al-Fatihah in audible prayers are respected differences within Sunni Fiqh.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الأول: كتاب صفة الصلاة، باب القراءة وباب السهو)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 1: Description of Prayer)',
        azharNoteAr: 'متفق مع الفقه المعتمد في الأزهر الشريف، مع احترام سائر المذاهب الأربعة في فروع الصلاة.',
        azharNoteEn: 'Consistent with Al-Azhar curriculum while honoring all four Sunni Madhhabs.',
        keywords: ['الصلاة', 'أركان الصلاة', 'الفاتحة', 'البسملة', 'الطمأنينة', 'سجود السهو', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v1-c3-jamaah-jumuah-travel',
        volumeId: 'umm-v1-taharah-salah',
        order: 3,
        readMinutes: 7,
        title: loc8(
          'صلاة الجماعة والجمعة والعيدين وقصر الصلاة وجمعها في السفر',
          'Congregational, Friday, Eid & Travel Prayers in Kitab al-Umm',
          'Prière en commun, du vendredi, des deux Aïds et prière du voyageur',
          'Gezamenlijk gebed, vrijdaggebed, Eid-gebeden en reizigersgebed',
          'Gemeinschafts-, Freitags-, Eid- und Reisegebet in Kitab al-Umm',
          'Cemaat, Cuma, Bayram Namazları ve Seferde Kasr ile Cem',
          'Shalat Berjamaah, Jumat, Id, serta Qashar dan Jamak dalam Safar',
          'Preghiera in congregazione, del venerdì, delle feste e del viaggiatore'
        ),
        subtitle: loc8(
          'فقه الجماعة وإمامة الصلاة، وشروط الجمعة وخطبتيها، ورخص السفر والمطر في «الأم»',
          'Congregation and leadership, Friday prayer and sermons, and travel/rain dispensations',
          'Prière en groupe, conditions du vendredi et dispenses de voyage ou de pluie',
          'Gezamenlijk gebed, voorwaarden voor vrijdaggebed en reis-/regenverlichtingen',
          'Gemeinschaftsgebet, Freitagsbedingungen sowie Reise- und Regenerleichterungen',
          'Cemaat ve imamet, cuma şartları ile sefer ve yağmur ruhsatları',
          'Fikih jamaah, syarat Jumat dan khutbah, serta rukhsah safar dan hujan',
          'Congregazione, condizioni del venerdì e dispense per viaggio o pioggia'
        ),
        quranEvidence: [
          {
            surah: 62,
            ayah: 9,
            surahNameAr: 'سورة الجمعة',
            surahNameEn: 'Surah Al-Jumu‘ah',
            textAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ ۚ ذَٰلِكُمْ خَيْرٌ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ',
            translationEn:
              'O you who believe, when the call is proclaimed for the prayer on Friday, hasten earnestly to the remembrance of Allah and leave off trade.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن عبد الله بن عمر رضي الله عنهما أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abdullah ibn ‘Umar (may Allah be pleased with them) that the Prophet ﷺ said:',
          textAr: '«صَلَاةُ الْجَمَاعَةِ تَفْضُلُ صَلَاةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً.»',
          translationEn: '“Prayer in congregation is superior to praying alone by twenty-seven degrees.”',
          sourceAr: 'صحيح البخاري (٦٤٥) وصحيح مسلم (٦٥٠)',
          sourceEn: 'Sahih al-Bukhari (645) & Sahih Muslim (650)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: صلاة الجماعة والجمعة والعيدين والكسوف والاستسقاء',
            headingEn: 'First: Congregation, Friday, Eid, Eclipse & Rain Prayers',
            bodyAr:
              'يُفصّل الإمام الشافعي في «الأم» فضل صلاة الجماعة وآداب الائتمام، ويُقرّر أن الجماعة في الفرائض فرض كفاية على أهل المصر لئلا يتعطّل شعار الإسلام، وسنّة مؤكدة شديدة الفضل لآحاد المصلّين. كما يُبيّن شروط صلاة الجمعة وخطبتيها الخمس (حمد الله، والصلاة على النبي ﷺ، والوصية بالتقوى، وقراءة آية في إحداهما، والدعاء للمؤمنين في الثانية)، ويؤكّد على جمال التبكير والاغتسال والتطيّب.\n\nويفرد الشافعي أبواباً دقيقة لصلاة العيدين بالتكبيرات الزوائد (سبعاً في الأولى وخمساً في الثانية)، ولصلاة الكسوف بركوعين في كل ركعة على الهدي النبوي الصحيح، وصلاة الاستسقاء بالتوبة وردّ المظالم قبل الخروج للدعاء.',
            bodyEn:
              'Imam al-Shafi‘i details congregational prayer and leadership, classifying congregation for obligatory prayers as a communal obligation (Fard Kifayah) so the public symbol of Islam remains alive, and a deeply emphasized Sunnah for individuals. For Friday prayer, he outlines the five pillars of the two sermons: praising Allah, blessings upon the Prophet ﷺ, exhorting Taqwa, reciting a Quranic verse, and praying for the believers.\n\nHe likewise details Eid prayers with their extra Takbirs (seven in the first Rak‘ah, five in the second), the Eclipse prayer with two bowings per Rak‘ah, and the Rain prayer preceded by repentance and restoring rights.',
          },
          {
            headingAr: 'ثانياً: فقه المسافر — القصر والجمع ورخصة المطر',
            headingEn: 'Second: Traveler’s Prayer — Shortening, Combining & Rain Dispensation',
            bodyAr:
              'يؤصّل الإمام الشافعي رخصة قصر الصلاة الرباعية (الظهر والعصر والعشاء) إلى ركعتين في السفر المباح إذا بلغت مسافته مرحلتين (تُقدّر بنحو ٨١–٨٥ كم تقريباً)، ويبين جواز الجمع تقديماً أو تأخيراً بين الظهر والعصر، وبين المغرب والعشاء، في السفر الطويل دفعاً للمشقة، مع جواز الجمع تقديماً في المطر الشديد الذي يبلّ الثياب للحاضرين في المسجد.\n\nكما يُبيّن أن المسافر إذا نوى الإقامة أربعة أيام صحاح (سوى يومي الدخول والخروج) أتمّ صلاته، وإذا بقي متردداً لحاجة يتوقع قضاءها قصر حتى ثمانية عشر يوماً اقتداءً بمقام النبي ﷺ عام الفتح.',
            bodyEn:
              'Imam al-Shafi‘i establishes shortening four-unit prayers to two in lawful travel reaching two stages (approximately 81–85 km), along with combining Dhuhr with Asr and Maghrib with Isha either early or late to remove hardship—and combining early at the mosque during heavy rain.\n\nA traveler intending to stay four full days (excluding arrival and departure days) prays in full, whereas one awaiting an open-ended task may shorten up to eighteen days following the Prophet’s ﷺ stay during the Opening of Makkah.',
          },
        ],
        rulingsAr: [
          'صلاة الجماعة فرض كفاية لإظهار الشعيرة وسنّة مؤكدة بفضل سبع وعشرين درجة، وتُدرك الركعة بإدراك الركوع مطمئناً.',
          'تُقصر الصلاة الرباعية ويُباح الجمع في السفر المباح الطويل (نحو ٨١–٨٥ كم) بشرط نية القصر عند الإحرام.',
          'يُشرع الجمع تقديماً بسبب المطر الشديد المبلّل للثياب رفقاً بالمصلّين في المسجد.',
          'في صلاة الجنازة أربع تكبيرات: بعد الأولى الفاتحة، وبعد الثانية الصلاة الإبراهيمية، وبعد الثالثة الدعاء للميت، وبعد الرابعة الدعاء والسلام.',
        ],
        rulingsEn: [
          'Congregational prayer carries twenty-sevenfold reward; a Rak‘ah is caught by joining the Imam calmly in bowing.',
          'Shortening four-unit prayers and combining prayers are permitted on lawful journeys of ~81–85 km.',
          'Combining prayers early during heavy rain is a verified Shafi‘i dispensation for mosque attendees.',
          'Funeral prayer comprises four Takbirs: Al-Fatihah, Abrahamic blessings, supplication for the deceased, and closing supplication with Salam.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الأول: أبواب الجماعة والجمعة والعيدين وصلاة المسافر والجنائز)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 1: Congregation, Friday, Eid & Travel Prayers)',
        azharNoteAr: 'من أمهات مراجع الفقه المقررة بالأزهر ودار الإفتاء المصرية في أحكام الجمعة والسفر والجنائز.',
        azharNoteEn: 'Core Al-Azhar and Egyptian Dar al-Ifta reference for Friday, travel, and funeral Fiqh.',
        keywords: ['الجماعة', 'الجمعة', 'العيدين', 'قصر الصلاة', 'الجمع في السفر', 'الجنازة', 'الشافعي', 'كتاب الأم'],
      },
    ],
  },
  {
    id: 'umm-v2-zakah-sawm-hajj',
    number: 2,
    title: loc8(
      'المجلد الثاني: كتاب الزكاة والصيام والحج',
      'Volume 2: Book of Zakah, Fasting & Hajj',
      'Tome 2 : Livre de la Zakât, du Jeûne et du Pèlerinage',
      'Deel 2: Boek van Zakah, Vasten en Hadj',
      'Band 2: Buch der Zakah, des Fastens und der Pilgerfahrt',
      '2. Cilt: Zekât, Oruç ve Hac Kitabı',
      'Jilid 2: Kitab Zakat, Puasa, dan Haji',
      'Volume 2: Libro della Zakah, del Digiuno e del Pellegrinaggio'
    ),
    subtitle: loc8(
      'الأموال الزكوية والمصارف الثمانية، أحكام الصيام والاعتكاف، ومناسك الحج والعمرة',
      'Zakatable wealth and eight recipients, fasting and I‘tikaf rulings, and Hajj & Umrah rites',
      'Biens soumis à la Zakât, huit bénéficiaires, jeûne, I‘tikâf et rites du Hajj',
      'Zakah-vermogen en acht rechthebbenden, vasten, i‘tikaf en hadj-rituelen',
      'Zakah-Vermögen, acht Empfänger, Fasten, I‘tikaf sowie Hadsch- und Umra-Riten',
      'Zekât malları, sekiz sınıf, oruç ve itikâf hükümleri ile hac ve umre menâsiki',
      'Harta zakat, delapan asnaf, hukum puasa dan itikaf, serta manasik haji',
      'Beni soggetti a Zakah, otto categorie, digiuno, I‘tikaf e riti del Hajj'
    ),
    overviewAr:
      'يستعرض المجلد الثاني من «كتاب الأم» بقية أركان الإسلام العملية: فقه الزكاة وموازين التكافل الاجتماعي والمصارف الثمانية، وفقه الصيام والاعتكاف وأعذار الإفطار والكفارات، ومناسك الحج والعمرة والمواقيت وأحكام الإحرام والطواف والسعي والهدي بأسلوب الإمام الشافعي التأصيلي.',
    overviewEn:
      'Volume 2 of Kitab al-Umm expounds the remaining practical pillars of Islam: Zakah and its eight Quranic categories of social solidarity, Fasting and I‘tikaf with valid exemptions, and the complete rites of Hajj and Umrah from Miqat and Ihram to Tawaf, Sa‘y, and sacrifice.',
    chapters: [
      {
        id: 'umm-v2-c1-zakah',
        volumeId: 'umm-v2-zakah-sawm-hajj',
        order: 4,
        readMinutes: 7,
        title: loc8(
          'فقه الزكاة والأموال الزكوية والمصارف الثمانية وزكاة الفطر',
          'Jurisprudence of Zakah, Zakatable Assets, Eight Categories & Zakat al-Fitr',
          'Jurisprudence de la Zakât, biens imposables, huit catégories et Zakât al-Fitr',
          'Jurisprudentie van zakah, belastbare bezittingen, acht categorieën en zakat al-fitr',
          'Rechtslehre der Zakah, abgabepflichtiger Güter, acht Empfänger und Zakat al-Fitr',
          'Zekât Fıkhı, Zekâta Tabi Mallar, Sekiz Sınıf ve Fıtır Sadakası',
          'Fikih Zakat, Harta Wajib Zakat, Delapan Asnaf, dan Zakat Fitrah',
          'Giurisprudenza della Zakah, beni tassabili, otto categorie e Zakat al-Fitr'
        ),
        subtitle: loc8(
          'النصاب والحول، زكاة النقدين وعروض التجارة والزروع، وعدالة التوزيع على المصارف الثمانية',
          'Nisab and lunar year, currency, trade goods, crops, and equitable distribution',
          'Nisâb, année lunaire, numéraire, commerce, récoltes et répartition équitable',
          'Nisab en maanjaar, geld, handelswaar, oogsten en eerlijke verdeling',
          'Nisab und Mondjahr, Geld, Handelsware, Ernten und gerechte Verteilung',
          'Nisap ve havl, para, ticaret malları, mahsuller ve sekiz sınıfa dağıtım',
          'Nishab dan haul, uang, perdagangan, pertanian, serta distribusi adil delapan asnaf',
          'Nisab e anno lunare, denaro, merci commerciali, raccolti e distribuzione equa'
        ),
        quranEvidence: [
          {
            surah: 9,
            ayah: 60,
            surahNameAr: 'سورة التوبة',
            surahNameEn: 'Surah At-Tawbah',
            textAr: 'إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ ۖ فَرِيضَةً مِّنَ اللَّهِ ۗ وَاللَّهُ عَلِيمٌ حَكِيمٌ',
            translationEn:
              'Zakah expenditures are only for the poor and the needy, and for those employed to collect it, and for bringing hearts together, and for freeing captives, and for those in debt, and for the cause of Allah, and for the stranded traveler—an obligation imposed by Allah.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن ابن عباس رضي الله عنهما أن النبي ﷺ قال لمعاذ حين بعثه إلى اليمن:',
          narratorEn: 'Narrated Ibn ‘Abbas (may Allah be pleased with them) that the Prophet ﷺ instructed Mu‘adh:',
          textAr: '«فَأَعْلِمْهُمْ أَنَّ اللَّهَ افْتَرَضَ عَلَيْهِمْ صَدَقَةً فِي أَمْوَالِهِمْ تُؤْخَذُ مِنْ أَغْنِيَائِهِمْ وَتُرَدُّ عَلَى فُقَرَائِهِمْ.»',
          translationEn:
            '“Inform them that Allah has obligated charity upon their wealth, taken from their rich and returned to their poor.”',
          sourceAr: 'صحيح البخاري (١٣٩٥) وصحيح مسلم (١٩)',
          sourceEn: 'Sahih al-Bukhari (1395) & Sahih Muslim (19)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: فلسفة الزكاة ومقاديرها في «كتاب الأم»',
            headingEn: 'First: Philosophy & Thresholds of Zakah in Kitab al-Umm',
            bodyAr:
              'يعرض الإمام الشافعي الزكاة بوصفها حقاً معلوماً للفقراء والمحتاجين في مال الأغنياء، يطهّر نفس المزكّي من الشحّ ويحفظ توازن المجتمع. فيُبيّن أن الزكاة تجب في النقدين (الذهب ونصابه عشرون مثقالاً أي نحو ٨٥ جراماً، والفضة ونصابها مائتا درهم) وعروض التجارة بربع العشر (٢.٥٪) إذا بلغت النصاب وحال عليها الحول القمري.\n\nأما الزروع والثمار فيُخرج منها العشر (١٠٪) فيما سُقي بغير كلفةٍ كالأمطار والأنهار، ونصف العشر (٥٪) فيما سُقي بالآلة والكلفة، يوم حصاده دون اشتراط الحول، لقوله تعالى: ﴿وَآتُوا حَقَّهُ يَوْمَ حَصَادِهِ﴾.',
            bodyEn:
              'Imam al-Shafi‘i presents Zakah as a fixed right of the needy in the wealth of the affluent, purifying the giver from greed and sustaining social dignity. It is due at 2.5% on gold (85g threshold), silver, currencies, and commercial inventory after a lunar year.\n\nAgricultural produce is assessed at harvest without waiting a year: 10% when irrigated naturally by rain or rivers, and 5% when irrigated with labor or machinery, following Surah al-An‘am (6:141).',
          },
          {
            headingAr: 'ثانياً: المصارف الثمانية وكفاية الفقير وزكاة الفطر',
            headingEn: 'Second: Eight Quranic Categories, Sufficiency & Zakat al-Fitr',
            bodyAr:
              'يمتاز فقه الإمام الشافعي في باب المصارف برؤيةٍ تنمويةٍ رفيعة؛ إذ يُقرّر أن الفقير والمسكين يُعطيان من الزكاة ما يخرجهما من الفقر إلى «الكفاية» — كأدوات حرفةٍ لمن يُحسن صناعة، أو رأس مالٍ صغير لمن يُحسن التجارة — ليتحول الفقير من آخذٍ للزكاة إلى منتجٍ معيلٍ لأسرته.\n\nويُفصّل أحكام زكاة الفطر صاعاً من غالب قوت البلد عن كل مسلمٍ ومن يعوله، تُخرج قبل صلاة العيد طهرةً للصائم وطعمةً للمساكين، مع ملاحظة أن دار الإفتاء المصرية والأزهر الشريف يُجيزان إخراج قيمتها نقداً عند تحقق مصلحة الفقير أخذاً بمذهب الحنفية تيسيراً على الناس.',
            bodyEn:
              'Imam al-Shafi‘i’s Zakah jurisprudence carries a remarkable developmental insight: the poor should be given enough to achieve lasting sufficiency—such as tools of a trade or modest seed capital—lifting families from chronic need into self-reliance.\n\nHe also details Zakat al-Fitr as one Sa‘ of staple food per dependent paid before Eid prayer; Al-Azhar and Egyptian Dar al-Ifta note that paying its monetary value is likewise permitted following the Hanafi view when more beneficial to the poor.',
          },
        ],
        rulingsAr: [
          'تجب الزكاة في النقدين وعروض التجارة بنسبة ٢.٥٪ عند بلوغ النصاب (٨٥ جم ذهب عيار ٢٤) ومرور حولٍ قمري.',
          'يجوز عند الشافعي تمليك الفقير القادر على العمل أدوات مهنته من الزكاة لتحقيق الكفاية الدائمة.',
          'تُصرف الزكاة في مصارفها الثمانية المنصوصة في سورة التوبة، ولا تُصرف للأصول والفروع الذين تجب نفقتهم.',
          'زكاة الفطر واجبةٌ بغروب شمس آخر يوم من رمضان وتُؤدى قبل صلاة العيد، مع جواز القيمة نقداً وفق فتوى الأزهر ودار الإفتاء.',
        ],
        rulingsEn: [
          'Zakah on currency and trade goods is 2.5% upon reaching Nisab (~85g of 24k gold) and completing a lunar year.',
          'Al-Shafi‘i permits granting an able-bodied poor person tools of trade to achieve sustainable self-sufficiency.',
          'Zakah is restricted to the eight categories of Surah At-Tawbah and cannot replace mandatory support of parents or children.',
          'Zakat al-Fitr is due before Eid prayer, with cash equivalent permitted by Al-Azhar when better for recipients.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الثاني: كتاب الزكاة وكتاب قسم الصدقات)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 2: Book of Zakah & Distribution of Charity)',
        azharNoteAr: 'متوافق مع أحكام الزكاة في الأزهر الشريف ودار الإفتاء المصرية.',
        azharNoteEn: 'Aligned with Al-Azhar and Egyptian Dar al-Ifta Zakah rulings.',
        keywords: ['الزكاة', 'النصاب', 'المصارف الثمانية', 'زكاة الفطر', 'عروض التجارة', 'الكفاية', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v2-c2-sawm-itikaf',
        volumeId: 'umm-v2-zakah-sawm-hajj',
        order: 5,
        readMinutes: 7,
        title: loc8(
          'أحكام الصيام والنية والمفطرات وأعذار الإفطار والاعتكاف',
          'Rulings of Fasting, Intention, Nullifiers, Exemptions & I‘tikaf',
          'Règles du jeûne, intention, causes de rupture, dispenses et I‘tikâf',
          'Regels van vasten, intentie, verbrekers, vrijstellingen en i‘tikaf',
          'Regeln des Fastens, Absicht, Ungültigmacher, Befreiungen und I‘tikaf',
          'Oruç Hükümleri, Niyet, Orucu Bozanlar, Ruhsatlar ve İtikâf',
          'Hukum Puasa, Niat, Pembatal, Udzur Berbuka, dan Itikaf',
          'Norme del digiuno, intenzione, cause di rottura, dispense e I‘tikaf'
        ),
        subtitle: loc8(
          'تبييت النية، ضبط المفطرات، الفدية والقضاء للمريض والمسافر والحامل، وسنّة الاعتكاف',
          'Nighttime intention, nullifiers, ransom and make-up for illness/travel/pregnancy, and I‘tikaf',
          'Intention nocturne, ruptures, compensation, rattrapage et retraite spirituelle',
          'Nachtelijke intentie, verbrekers, fidyah, inhalen en i‘tikaf',
          'Nächtliche Absicht, Fastenbrecher, Fidyah, Nachholen und I‘tikaf',
          'Gece niyeti, orucu bozan haller, fidye, kaza ve itikâf sünneti',
          'Niat malam, pembatal puasa, fidyah dan qadha, serta sunnah itikaf',
          'Intenzione notturna, cause di rottura, riscatto, recupero e I‘tikaf'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 185,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'فَمَن شَهِدَ مِنكُمُ الشَّهْرَ فَلْيَصُمْهُ ۖ وَمَن كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ ۗ يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ',
            translationEn:
              'So whoever sights the month, let him fast it; and whoever is ill or on a journey—then an equal number of other days. Allah intends for you ease and does not intend for you hardship.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«مَنْ نَسِيَ وَهُوَ صَائِمٌ فَأَكَلَ أَوْ شَرِبَ فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ.»',
          translationEn:
            '“Whoever forgets while fasting and eats or drinks should complete his fast, for Allah has merely fed him and given him drink.”',
          sourceAr: 'صحيح البخاري (١٩٣٣) وصحيح مسلم (١١٥٥)',
          sourceEn: 'Sahih al-Bukhari (1933) & Sahih Muslim (1155)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: أركان الصيام وتبييت النية ورحمة الشرع بالناسي',
            headingEn: 'First: Pillars of Fasting, Nighttime Intention & Mercy for Forgetfulness',
            bodyAr:
              'يُقرّر الإمام الشافعي في كتاب الصيام من «الأم» أن للصوم ركنين أساسيين: النية (ويشترط تبييتها ليلاً لكل يوم في صوم الفرض لحديث حفصة، بينما يجوز إنشاؤها نهاراً قبل الزوال في صوم التطوّع)، والإمساك عن المفطرات من طلوع الفجر الصادق إلى غروب الشمس.\n\nويُبرز الشافعي سعة الرحمة النبوية في أن الأكل أو الشرب نسياناً لا يبطل الصيام مطلقاً لا في فرضٍ ولا في نفل، ويُفصّل أعذار الإفطار للمريض الذي يشق عليه الصوم أو يتأخر برؤه، وللمسافر، وللشيخ الكبير والمريض المزمن الذين يخرجون الفدية إطعام مسكين عن كل يوم دون قضاء، وللحامل والمرضع حفاظاً على حياتهما وحياة الطفل.',
            bodyEn:
              'Imam al-Shafi‘i establishes two pillars of fasting: intention (formed during the night for each obligatory day of Ramadan, while permissible before midday for voluntary fasts) and abstaining from nullifiers from true dawn to sunset.\n\nHe highlights Prophetic mercy: eating or drinking out of forgetfulness never invalidates any fast. Valid exemptions cover illness, travel, elderly or chronically ill individuals who give daily Fidyah instead of fasting, and pregnant or nursing mothers safeguarding their health or child.',
          },
          {
            headingAr: 'ثانياً: الاعتكاف في المسجد وصيام التطوّع',
            headingEn: 'Second: Spiritual Retreat (I‘tikaf) & Voluntary Fasts',
            bodyAr:
              'يُبين الإمام الشافعي أن الاعتكاف سنّةٌ مؤكدة في كل وقت، وآكدها في العشر الأواخر من رمضان التماساً لليلة القدر، ويصح عنده ولو لحظةً باللبث في المسجد مع النية؛ فيفتح بذلك باباً رحيباً للمسلم المعاصر أن ينوي الاعتكاف كلما دخل المسجد للصلاة وتلاوة القرآن.\n\nكما يُرغّب في صيام التطوّع الثابت في الصحيحين: ستة أيام من شوال، ويوم عرفة لغير الحاج، وعاشوراء مع تاسوعاء، والاثنين والخميس، والأيام البيض، مع النهي عن صيام يومي العيدين وأيام التشريق.',
            bodyEn:
              'Imam al-Shafi‘i teaches that I‘tikaf is a cherished Sunnah at all times—most strongly in the last ten nights of Ramadan—and is valid even for a brief stay in a mosque with intention, allowing busy believers to reap its reward whenever entering the mosque.\n\nHe likewise highlights authenticated voluntary fasts: six days of Shawwal, the Day of Arafah (for non-pilgrims), Ashura, Mondays and Thursdays, and the White Days, while noting the prohibition of fasting on the two Eids.',
          },
        ],
        rulingsAr: [
          'تُشترط النية من الليل في صوم الفرض، وتصح قبل الزوال في صوم التطوّع ما لم يتناول مفطراً.',
          'من أكل أو شرب ناسياً فصومه صحيحٌ تماماً ولا قضاء عليه ولا كفارة.',
          'المريض مرضاً مزمناً لا يُرجى برؤه والشيخ العاجز يُفطران ويُخرجان فدية إطعام مسكين عن كل يوم.',
          'يصح الاعتكاف في المذهب الشافعي بكل لبثٍ في المسجد مع النية، وآكده العشر الأواخر من رمضان.',
        ],
        rulingsEn: [
          'Obligatory fasts require nighttime intention; voluntary fasts may be intended before noon if nothing was consumed.',
          'Eating or drinking forgetfully does not invalidate the fast.',
          'Elderly or chronically ill persons unable to fast pay daily Fidyah feeding one needy person per day.',
          'In the Shafi‘i school, I‘tikaf is valid for any intentional stay in the mosque, especially the last ten nights of Ramadan.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الثاني: كتاب الصيام وكتاب الاعتكاف)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 2: Books of Fasting & I‘tikaf)',
        azharNoteAr: 'معتمد في فقه الصيام بالأزهر الشريف مع مراعاة فتاوى النوازل الطبية المعاصرة للصائم.',
        azharNoteEn: 'Standard Al-Azhar fasting Fiqh harmonized with contemporary medical fasting rulings.',
        keywords: ['الصيام', 'رمضان', 'النية', 'الاعتكاف', 'الفدية', 'المفطرات', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v2-c3-hajj-umrah',
        volumeId: 'umm-v2-zakah-sawm-hajj',
        order: 6,
        readMinutes: 8,
        title: loc8(
          'مناسك الحج والعمرة والمواقيت والطواف والسعي والهدي',
          'Rites of Hajj & Umrah, Miqats, Tawaf, Sa‘y & Sacrifice',
          'Rites du Hajj et de la ‘Omra, Mîqâts, Tawâf, Sa‘y et offrande',
          'Riten van Hadj en Umrah, miqats, tawaf, sa‘y en offer',
          'Riten der Hadsch und Umra, Miqats, Tawaf, Sa‘y und Opfertier',
          'Hac ve Umre Menâsiki, Mîkatlar, Tavaf, Sa‘y ve Hedy',
          'Manasik Haji dan Umrah, Miqat, Thawaf, Sa‘i, dan Hadyu',
          'Riti di Hajj e Umrah, Miqat, Tawaf, Sa‘y e sacrificio'
        ),
        subtitle: loc8(
          'أركان الحج الستة عند الشافعي، الفرق بين الركن والواجب، ومحظورات الإحرام والفدية',
          'Six Shafi‘i pillars of Hajj, pillars vs. obligations, Ihram prohibitions, and expiation',
          'Six piliers du Hajj, différence entre pilier et obligation, interdits de l’Ihrâm',
          'Zes pilaren van de hadj, pilaar versus verplichting en ihram-regels',
          'Sechs Säulen der Hadsch, Säule vs. Pflicht und Ihram-Regeln',
          'Şâfiî’de haccın altı rüknü, rükün-vacip farkı ve ihram yasakları',
          'Enam rukun haji menurut Syafi‘i, perbedaan rukun dan wajib, serta larangan ihram',
          'Sei pilastri del Hajj, differenza tra pilastro e obbligo, divieti dell’Ihram'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 197,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'الْحَجُّ أَشْهُرٌ مَّعْلُومَاتٌ ۚ فَمَن فَرَضَ فِيهِنَّ الْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ ۗ وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ ۗ وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ',
            translationEn:
              'Hajj is during well-known months, so whoever has made Hajj obligatory upon himself therein, let there be no sexual relations, no disobedience, and no disputing during Hajj. And take provisions, for indeed the best provision is Taqwa.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن جابر بن عبد الله رضي الله عنهما أن النبي ﷺ قال في حجة الوداع:',
          narratorEn: 'Narrated Jabir ibn Abdullah (may Allah be pleased with them) during the Farewell Pilgrimage:',
          textAr: '«لِتَأْخُذُوا مَنَاسِكَكُمْ، فَإِنِّي لَا أَدْرِي لَعَلِّي لَا أَحُجُّ بَعْدَ حَجَّتِي هَذِهِ.»',
          translationEn:
            '“Learn your pilgrimage rites from me, for I do not know whether I will perform Hajj after this pilgrimage of mine.”',
          sourceAr: 'صحيح مسلم (١٢٩٧)',
          sourceEn: 'Sahih Muslim (1297)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: أركان الحج وواجباته في «كتاب الأم»',
            headingEn: 'First: Pillars vs. Obligations of Hajj in Kitab al-Umm',
            bodyAr:
              'يضع الإمام الشافعي خريطةً هندسيةً محكمة لمناسك الحج والعمرة ترفع الحيرة عن الحاج؛ فيُميّز بين «أركان الحج» الستة التي لا يُجبر تركها بدم (الإحرام بالنية، والوقوف بعرفة، وطواف الإفاضة، والسعي بين الصفا والمروة، والحلق أو التقصير، والترتيب في معظمها)، وبين «واجبات الحج» التي يُجبر تركها لعذرٍ بدم (الإحرام من الميقات، والمبيت بمزدلفة، ورمي الجمار، والمبيت بمنى، وطواف الوداع).\n\nويُنبّه الإمام إلى أن العمرة واجبةٌ في العمر مرةً واحدةً كالحج على المستطيع في المذهب الشافعي، لقوله تعالى: ﴿وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ﴾.',
            bodyEn:
              'Imam al-Shafi‘i lays out a crystal-clear map of Hajj and Umrah that removes confusion for pilgrims. He distinguishes the six Pillars (Arkan)—which cannot be compensated by a sacrifice (Ihram intention, standing at Arafah, Tawaf al-Ifadah, Sa‘y between Safa and Marwah, shaving/trimming hair, and proper sequence)—from the Obligations (Wajibat) such as Ihram from the Miqat, staying in Muzdalifah and Mina, stoning the Jamarat, and Farewell Tawaf, which may be compensated if missed.\n\nIn the Shafi‘i school, Umrah is likewise obligatory once in a lifetime for those with ability, based on Surah al-Baqarah (2:196).',
          },
          {
            headingAr: 'ثانياً: التيسير في الترتيب يوم النحر وأدب الحج',
            headingEn: 'Second: Ease on the Day of Sacrifice & Ethics of Pilgrimage',
            bodyAr:
              'يستشهد الإمام الشافعي بحديث «افعل ولا حرج» في يوم النحر ليُقرّر أن الترتيب بين الرمي والنحر والحلق وطواف الإفاضة مستحبٌّ وليس شرطاً للصحة، فمن قدّم أو أخّر منها لا حرج عليه ولا دم؛ إظهاراً لسماحة الشريعة في أشد أيام الزحام.\n\nكما يُفصّل محظورات الإحرام كلبس المخيط للرجل والطيب وقص الشعر والأظافر، ويُوضّح أن من ارتكب شيئاً منها ناسياً أو جاهلاً فلا إثم عليه، وأن روح الحج المبرور هي ترك الجدال والرفث وإطعام الطعام وإفشاء السلام.',
            bodyEn:
              'Citing the Prophet’s ﷺ repeated reply on the Day of Sacrifice—“Do it, there is no harm”—Imam al-Shafi‘i affirms that performing the rites of stoning, sacrifice, shaving, and Tawaf in any sequence incurs no penalty, showcasing Sharia’s mercy during peak crowds.\n\nHe details the rules of Ihram while clarifying that forgetful violations carry no sin, and that the essence of an accepted Hajj is abandoning quarreling, feeding others, and spreading peace.',
          },
        ],
        rulingsAr: [
          'أركان الحج عند الشافعي: الإحرام، الوقوف بعرفة، طواف الإفاضة، السعي، الحلق أو التقصير، والترتيب في معظمها.',
          'التقديم والتأخير بين أعمال يوم النحر (الرمي والنحر والحلق والطواف) جائزٌ بلا حرج ولا فدية.',
          'العمرة واجبةٌ مرةً في العمر على المستطيع في المذهب الشافعي، وأركانها الإحرام والطواف والسعي والحلق والترتيب.',
          'المواقيت المكانية خمسة يُحرم منها الحاج والمعتمر بحسب جهته، وتجوز الإنابة في الحج عن العاجز المعضوب والمتوفّى.',
        ],
        rulingsEn: [
          'Shafi‘i pillars of Hajj: Ihram, Arafah, Tawaf al-Ifadah, Sa‘y, shaving/trimming, and core sequence.',
          'Reordering the four rites on the Day of Sacrifice (10th Dhul-Hijjah) carries no penalty.',
          'Umrah is obligatory once in a lifetime for the financially and physically able in the Shafi‘i school.',
          'Proxy Hajj is permitted on behalf of the permanently incapacitated or deceased.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الثاني: كتاب الحج والمناسك والهدي)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 2: Book of Hajj & Rites)',
        azharNoteAr: 'مرجع أساسي لبعثات الإفتاء الأزهرية في التيسير على الحجاج والمعتمرين.',
        azharNoteEn: 'Key reference for Al-Azhar Hajj guidance missions.',
        keywords: ['الحج', 'العمرة', 'الإحرام', 'عرفة', 'الطواف', 'السعي', 'المواقيت', 'الشافعي', 'كتاب الأم'],
      },
    ],
  },
  {
    id: 'umm-v3-buyu-muamalat',
    number: 3,
    title: loc8(
      'المجلد الثالث: كتاب البيوع والمعاملات المالية',
      'Volume 3: Book of Sales & Financial Transactions',
      'Tome 3 : Livre des Ventes et Transactions Financières',
      'Deel 3: Boek van Handel en Financiële Transacties',
      'Band 3: Buch des Handels und der Finanzgeschäfte',
      '3. Cilt: Alışveriş ve Malî Muâmelât Kitabı',
      'Jilid 3: Kitab Jual Beli dan Muamalah Keuangan',
      'Volume 3: Libro delle Vendite e Transazioni Finanziarie'
    ),
    subtitle: loc8(
      'أركان البيع وخيار المجلس والربا، السلم والرهن والوكالة والشفعة، الإجارة والوقف',
      'Pillars of sale, session option, Riba, Salam, pledge, agency, preemption, leasing, and Waqf',
      'Vente, option de séance, Riba, Salam, gage, mandat, préemption, location et Waqf',
      'Koop, zittingsoptie, riba, salam, pand, volmacht, voorkooprecht, huur en waqf',
      'Kaufvertrag, Sitzungsoption, Riba, Salam, Pfand, Vollmacht, Vorkaufsrecht, Miete und Waqf',
      'Satım, meclis muhayyerliği, faiz yasağı, selem, rehin, vekâlet, şuf‘a, icâre ve vakıf',
      'Jual beli, khiyar majelis, riba, salam, gadai, wakalah, syuf‘ah, ijarah, dan wakaf',
      'Vendita, opzione di seduta, Riba, Salam, pegno, mandato, prelazione, locazione e Waqf'
    ),
    overviewAr:
      'يُشكّل المجلد الثالث من «كتاب الأم» أعظم صرح فقهي مبكر في نظرية العقود والمعاملات المالية؛ حيث يؤصّل الإمام الشافعي مبدأ التراضي والصدق في البيع، وحرمة الربا والغرر، وإثبات خيار المجلس، وضوابط السلم والرهن والوكالة والشفعة، والإجارة والعارية واللقطة والوقف الخيري.',
    overviewEn:
      'Volume 3 of Kitab al-Umm stands as an early legal masterpiece on contract theory and finance: grounding trade in mutual consent, honesty, the prohibition of Riba and excessive ambiguity (Gharar), session options, forward sales (Salam), pledges, agency, preemption, leasing, and charitable endowments (Waqf).',
    chapters: [
      {
        id: 'umm-v3-c1-buyu-riba',
        volumeId: 'umm-v3-buyu-muamalat',
        order: 7,
        readMinutes: 8,
        title: loc8(
          'أركان البيع وخيار المجلس وتحريم الربا والغرر في «كتاب الأم»',
          'Pillars of Sale, Session Option & Prohibition of Riba and Gharar',
          'Piliers de la vente, option de séance et interdiction du Riba et du Gharar',
          'Pilaren van koop, zittingsoptie en verbod op riba en gharar',
          'Säulen des Kaufs, Sitzungsoption sowie Verbot von Riba und Gharar',
          'Satımın Rükünleri, Meclis Muhayyerliği, Faiz ve Garar Yasağı',
          'Rukun Jual Beli, Khiyar Majelis, serta Larangan Riba dan Gharar',
          'Pilastri della vendita, opzione di seduta e divieto di Riba e Gharar'
        ),
        subtitle: loc8(
          'الصيغة والتراضي، إثبات خيار المجلس بالحديث الصحيح، وعلّة الربا في النقدين والمطعومات',
          'Offer and consent, Prophetic session option, and the effective cause of Riba',
          'Offre et consentement, option de séance prophétique et cause juridique du Riba',
          'Aanbod en instemming, profetische zittingsoptie en juridische grond van riba',
          'Angebot und Einwilligung, Sitzungsoption und Rechtsgrund des Riba',
          'İcap-kabul ve rıza, meclis muhayyerliği ve ribânın illeti',
          'Shighat dan saling ridha, khiyar majelis, serta illat riba',
          'Offerta e consenso, opzione di seduta profetica e causa giuridica del Riba'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 275,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا',
            translationEn: 'Allah has permitted trade and has forbidden usury (Riba).',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن حكيم بن حزام رضي الله عنه أن رسول الله ﷺ قال:',
          narratorEn: 'Narrated Hakim ibn Hizam (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا.»',
          translationEn:
            '“The buyer and seller retain the option to cancel so long as they have not parted. If they speak truthfully and disclose defects, their sale is blessed; if they conceal and lie, the blessing of their sale is erased.”',
          sourceAr: 'صحيح البخاري (٢٠٧٩) وصحيح مسلم (١٥٣٢)',
          sourceEn: 'Sahih al-Bukhari (2079) & Sahih Muslim (1532)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: نظرية العقد وخيار المجلس عند الإمام الشافعي',
            headingEn: 'First: Contract Theory & the Session Option (Khiyar al-Majlis)',
            bodyAr:
              'يؤكّد الإمام الشافعي أن الأصل في المعاملات المالية هو الحلّ والتراضي الخالي من الظلم والغش؛ لقوله تعالى: ﴿إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ﴾. ويُشترط لصحة البيع ستة أركان: العاقدان (البالغان العاقلان الرشيدان)، والمعقود عليه (الثمن والمثمن الطاهر المنتفع به المملوك المقدور على تسليمه المعلوم)، والصيغة الدالة على الرضا (الإيجاب والقبول).\n\nويتمسّك الشافعي بحديث «البيّعان بالخيار ما لم يتفرقا» ليُثبت «خيار المجلس»، وهو حق كلٍّ من البائع والمشتري في فسخ العقد ما داما في مجلس التعاقد قبل التفرق بالأبدان؛ صيانةً للمتعاملين من التسرّع والندم، إلى جانب «خيار الشرط» حتى ثلاثة أيام و«خيار العيب» إذا تبيّن في السلعة عيبٌ خفيّ.',
            bodyEn:
              'Imam al-Shafi‘i grounds commerce in lawful mutual consent free of deceit (Surah al-Nisa 4:29). Valid sale requires competent contracting parties, lawful owned deliverable known counter-values, and clear offer and acceptance.\n\nHolding strictly to the Bukhari/Muslim narration, he affirms Khiyar al-Majlis—either party’s right to rescind while still in the contracting session—protecting people against hasty regret, alongside stipulated options (up to three days) and defect rescission (Khiyar al-‘Ayb).',
          },
          {
            headingAr: 'ثانياً: تحريم الربا والغرر وضوابط شفافية السوق',
            headingEn: 'Second: Prohibiting Riba & Gharar for Transparent Markets',
            bodyAr:
              'يُحلّل الشافعي علّة الربا في الأصناف الستة الواردة في حديث عبادة بن الصامت، فيرى أن العلّة في الذهب والفضة هي «جوهرية الثمنية» (ما يُقوّم به سائر الأشياء، وهو ما ينطبق اليوم على العملات النقدية)، والعلّة في البر والشعير والتمر والملح هي «الطعم» (كونها مطعومات للآدميين)؛ فلا يجوز بيع جنسٍ ربوي بمثله إلا مثلاً بمثلٍ يداً بيد.\n\nكما يمنع الإمام بيوع الغرر الفاحش والجهالة المفضية للنزاع — كبيع السمك في الماء أو الثمر قبل بدوّ صلاحه — ويُقرّر أن الغبن والغش والنجش (رفع السعر صورياً) محرّمةٌ شرعاً تذهب ببركة التجارة وتُوجب الضمان أو الرد.',
            bodyEn:
              'Analyzing the six Ribawi commodities, Imam al-Shafi‘i identifies the legal cause in gold and silver as currency-ness (applying directly to modern currencies) and in wheat, barley, dates, and salt as edibility—requiring equal spot exchange when trading the same genus.\n\nHe likewise prohibits excessive ambiguity (Gharar) such as selling unripe fruit or uncaptured fish, affirming that fraud, artificial bidding (Najsh), and concealed defects strip trade of blessing and warrant restitution.',
          },
        ],
        rulingsAr: [
          'الأصل في البيوع الإباحة ما توافر التراضي وانتفى الربا والغرر والغش والضرر.',
          'خيار المجلس ثابتٌ للعاقدين عند الشافعي ما لم يتفرقا بأبدانهما أو يتخايرا.',
          'يُشترط في الصرف (مبادلة العملات) التقابض الفوري في المجلس دون تأجيل، والتماثل عند اتحاد الجنس.',
          'كتمان العيب في السلعة محرّمٌ ويثبت للمشتري به خيار الردّ فوراً عند العلم.',
        ],
        rulingsEn: [
          'Trade is fundamentally permissible when grounded in consent and free from Riba, Gharar, and fraud.',
          'The Shafi‘i school affirms the session option until the parties physically part or mutually finalize.',
          'Currency exchange requires immediate spot delivery without deferment, and equality if the same currency.',
          'Concealing defects is forbidden and entitles the buyer to rescind upon discovery.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الثالث: كتاب البيوع، أبواب الخيار والربا والغرر)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 3: Book of Sales, Options & Riba)',
        azharNoteAr: 'أصلٌ مرجعي في فقه المعاملات المالية والمجامع الفقهية المعاصرة.',
        azharNoteEn: 'Foundational authority for modern Islamic finance academies and Al-Azhar Fiqh.',
        keywords: ['البيوع', 'خيار المجلس', 'الربا', 'الغرر', 'المعاملات المالية', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v3-c2-salam-rahn-shufah',
        volumeId: 'umm-v3-buyu-muamalat',
        order: 8,
        readMinutes: 7,
        title: loc8(
          'السلم والرهن والوكالة والصلح والشفعة في «كتاب الأم»',
          'Forward Sale (Salam), Pledge, Agency, Settlement & Preemption',
          'Vente Salam, gage, mandat, conciliation et droit de préemption',
          'Salam-koop, pandrecht, volmacht, schikking en voorkooprecht',
          'Salam-Vertrag, Pfand, Vollmacht, Vergleich und Vorkaufsrecht',
          'Selem, Rehin, Vekâlet, Sulh ve Şuf‘a Hükümleri',
          'Akad Salam, Gadai, Wakalah, Shulh, dan Syuf‘ah',
          'Contratto Salam, pegno, mandato, conciliazione e prelazione'
        ),
        subtitle: loc8(
          'ضوابط التمويل الزراعي والصناعي بالسلم، توثيق الديون بالرهن، وإصلاح ذات البين بالصلح',
          'Salam financing standards, securing debts with pledges, agency rules, and peaceful settlement',
          'Normes du Salam, garantie par gage, règles du mandat et règlement amiable',
          'Salam-voorwaarden, zekerheid via pand, volmacht en minnelijke schikking',
          'Salam-Regeln, Pfandsicherheit, Vollmacht und gütlicher Vergleich',
          'Selem finansmanı, rehin teminatı, vekâlet ve sulh ile uzlaşma',
          'Aturan akad salam, jaminan gadai, wakalah, dan perdamaian shulh',
          'Regole del Salam, garanzia di pegno, mandato e composizione pacifica'
        ),
        quranEvidence: [
          {
            surah: 2,
            ayah: 283,
            surahNameAr: 'سورة البقرة',
            surahNameEn: 'Surah Al-Baqarah',
            textAr: 'وَإِن كُنتُمْ عَلَىٰ سَفَرٍ وَلَمْ تَجِدُوا كَاتِبًا فَرِهَانٌ مَّقْبُوضَةٌ ۖ فَإِنْ أَمِنَ بَعْضُكُم بَعْضًا فَلْيُؤَدِّ الَّذِي اؤْتُمِنَ أَمَانَتَهُ وَلْيَتَّقِ اللَّهَ رَبَّهُ',
            translationEn:
              'And if you are on a journey and cannot find a scribe, then a security deposit taken in hand. And if one of you entrusts another, let him who is entrusted discharge his trust and fear Allah his Lord.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن ابن عباس رضي الله عنهما قال: قدم النبي ﷺ المدينة وهم يُسلفون في الثمار السنة والسنتين فقال:',
          narratorEn: 'Narrated Ibn ‘Abbas (may Allah be pleased with them) that the Prophet ﷺ said regarding forward sales:',
          textAr: '«مَنْ أَسْلَفَ فِي شَيْءٍ فَلْيُسْلِفْ فِي كَيْلٍ مَعْلُومٍ، وَوَزْنٍ مَعْلُومٍ، إِلَى أَجَلٍ مَعْلُومٍ.»',
          translationEn:
            '“Whoever pays in advance for anything, let him do so for a known measure, a known weight, and until a known date.”',
          sourceAr: 'صحيح البخاري (٢٢٤٠) وصحيح مسلم (١٦٠٤)',
          sourceEn: 'Sahih al-Bukhari (2240) & Sahih Muslim (1604)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: السلم والرهن لحماية التمويل وتوثيق الحقوق',
            headingEn: 'First: Salam Financing & Securing Obligations with Pledges',
            bodyAr:
              'يُقرّر الإمام الشافعي أن عقد «السَّلَم» — وهو تعجيل الثمن وتأجيل تسليم السلعة الموصوفة في الذمة — مشروعٌ بالقرآن والسنّة رحمةً بأهل الزراعة والصناعة ليحصلوا على سيولةٍ حلال بعيداً عن الربا؛ بشرط تسليم رأس المال في المجلس وضبط أوصاف السلعة ومقدارها وأجلها ومكان تسليمها ضبطاً يرفع النزاع.\n\nوفي باب «الرهن» يُبيّن الشافعي أن الرهن أمانةٌ بيد المرتهن لتوثيق الدين فقط، فلا يجوز للمرتهن الانتفاع بالعين المرهونة مقابل القرض لأنه قرضٌ جرّ نفعاً، بل يبقى ملكها ومنافعها للراهن، وإذا حلّ الأجل وعجز المدين بيعت العين بحقّ واستوفى الدائن حقه فقط وردّ الفاضل لصاحبها.',
            bodyEn:
              'Imam al-Shafi‘i affirms that Salam—paying the price upfront for clearly specified deferred goods—is an ethical financing instrument supporting farmers and producers without Riba, provided capital is paid at contract and specifications, quantity, date, and delivery place are unambiguous.\n\nIn pledges (Rahn), he insists the collateral is a trust strictly securing debt; the creditor may not exploit it for profit as a return on a loan. Ownership and yield remain with the debtor, and upon default only the exact debt is recovered from its fair sale.',
          },
          {
            headingAr: 'ثانياً: الوكالة والصلح والشفعة لدفع الضرر عن الشركاء',
            headingEn: 'Second: Agency, Amicable Settlement & Preemption',
            bodyAr:
              'يُفصّل الشافعي أحكام «الوكالة» بأنها عقدٌ جائزٌ مبني على الأمانة والتعاون، ويجب على الوكيل التقيّد بما أذن فيه الموكّل وبما يحقق مصلحته ولا يضمن إلا بالتعدّي أو التفريط. كما يُعظّم باب «الصلح» لقوله تعالى ﴿وَالصُّلْحُ خَيْرٌ﴾ باعتباره طريقاً حكيماً لحلّ المنازعات المالية بالتنازل الراضي بدلاً من الخصومة الطويلة.\n\nوفي «الشفعة» يُثبت الشافعي حق الشريك في العقار المشاع غير المقسوم في تملّك حصة شريكه إذا باعها لأجنبي بمثل الثمن؛ دفعاً لضرر القسمة ودخول شريكٍ جديد قد يؤذي الشريك الأول، مستدلاً بحديث جابر في صحيح البخاري: «قضى رسول الله ﷺ بالشفعة في كل ما لم يُقسم».',
            bodyEn:
              'Imam al-Shafi‘i sets out Agency (Wakalah) as a trust-based authorization requiring the agent to honor instructions and act in good faith, liable only for negligence or transgression. He elevates Amicable Settlement (Sulh) as a dignified alternative to prolonged litigation.\n\nIn Preemption (Shuf‘ah), citing Jabir’s narration in Sahih al-Bukhari, he grants a co-owner of undivided real estate the priority right to purchase a sold share at the same price to prevent harm from forced subdivision.',
          },
        ],
        rulingsAr: [
          'يصح عقد السلم في كل ما ينضبط بالوصف بشرط تسليم رأس المال كاملاً في مجلس العقد وتحديد الأجل والمقدار.',
          'الرهن أمانةٌ لتوثيق الدين ولا يحلّ للمرتهن استغلاله لنفسه في مقابل القرض.',
          'الوكيل أمينٌ لا يضمن ما تلف بيده إلا بالتعدي أو التقصير في الحفظ.',
          'الشفعة ثابتةٌ عند الشافعي للشريك في العقار المشاع غير المقسوم على الفور عند العلم بالبيع.',
        ],
        rulingsEn: [
          'Salam is valid for standardized goods when full price is paid upfront and terms are precisely defined.',
          'A pledge is a trust securing debt; the lender may not derive personal benefit from it as loan profit.',
          'An agent is a fiduciary not liable for accidental loss absent negligence or breach.',
          'Preemption belongs to a co-owner of undivided property upon learning of the sale.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الثالث: أبواب السلم والرهن والوكالة والصلح والشفعة)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 3: Salam, Pledge, Agency, Settlement & Preemption)',
        azharNoteAr: 'ركيزة فقهية معتمدة في التمويل الإسلامي المشروع وحفظ حقوق الشركاء.',
        azharNoteEn: 'Trusted pillar in ethical Islamic finance and partnership law.',
        keywords: ['السلم', 'الرهن', 'الوكالة', 'الصلح', 'الشفعة', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v3-c3-ijarah-waqf',
        volumeId: 'umm-v3-buyu-muamalat',
        order: 9,
        readMinutes: 7,
        title: loc8(
          'الإجارة والعارية واللقطة وأحكام الوقف الخيري في «كتاب الأم»',
          'Leasing, Lending, Lost Property & Charitable Endowments (Waqf)',
          'Location, prêt, objets trouvés et fondations pieuses (Waqf)',
          'Huur, bruikleen, gevonden voorwerpen en liefdadige stichtingen (waqf)',
          'Miete, Leihe, Fundsachen und gemeinnützige Stiftungen (Waqf)',
          'İcâre, Âriyet, Lukata ve Hayrî Vakıf Hükümleri',
          'Ijarah, Ariyah, Luqathah, dan Hukum Wakaf dalam Kitab Al-Umm',
          'Locazione, prestito, oggetti smarriti e fondazioni pie (Waqf)'
        ),
        subtitle: loc8(
          'حقوق الأجير والمستأجر، أمانة اللقطة، وتقعيد الوقف كصدقة جارية لبناء الحضارة',
          'Rights of workers and tenants, trust of lost items, and Waqf as civilizational charity',
          'Droits des travailleurs et locataires, objets trouvés et Waqf comme charité durable',
          'Rechten van werknemers en huurders, gevonden goed en waqf als blijvende liefdadigheid',
          'Rechte von Arbeitern und Mietern, Fundsachen und Waqf als bleibende Stiftung',
          'İşçi ve kiracı hakları, buluntu mal emaneti ve medeniyet kuran vakıf',
          'Hak pekerja dan penyewa, amanah barang temuan, serta wakaf pembangun peradaban',
          'Diritti di lavoratori e inquilini, oggetti smarriti e Waqf come carità duratura'
        ),
        quranEvidence: [
          {
            surah: 3,
            ayah: 92,
            surahNameAr: 'سورة آل عمران',
            surahNameEn: 'Surah Aal-‘Imran',
            textAr: 'لَن تَنَالُوا الْبِرَّ حَتَّىٰ تُنفِقُوا مِمَّا تُحِبُّونَ ۚ وَمَا تُنفِقُوا مِن شَيْءٍ فَإِنَّ اللَّهَ بِهِ عَلِيمٌ',
            translationEn:
              'Never will you attain righteousness until you spend from that which you love. And whatever you spend—indeed, Allah is Knowing of it.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن ابن عمر رضي الله عنهما أن عمر أصاب أرضاً بخيبر فأتى النبي ﷺ يستأمره فيها فقال:',
          narratorEn: 'Narrated Ibn ‘Umar (may Allah be pleased with them) when ‘Umar consulted the Prophet ﷺ about his land in Khaybar:',
          textAr: '«إِنْ شِئْتَ حَبَسْتَ أَصْلَهَا وَتَصَدَّقْتَ بِهَا.»',
          translationEn: '“If you wish, lock up the principal asset and give its produce in charity.”',
          sourceAr: 'صحيح البخاري (٢٧٣٧) وصحيح مسلم (١٦٣٢)',
          sourceEn: 'Sahih al-Bukhari (2737) & Sahih Muslim (1632)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: الإجارة والعارية وأمانة اللقطة',
            headingEn: 'First: Fair Leasing, Lending & Lost Property Ethics',
            bodyAr:
              'يُرسّخ الإمام الشافعي في «كتاب الإجارة» حماية حقوق العمال والمستأجرين؛ فالإجارة عقدٌ لازمٌ على منفعةٍ مباحةٍ معلومةٍ بعوضٍ معلوم، ويجب بيان العمل أو المدة والأجرة بوضوح تام قبل البدء لقول النبي ﷺ: «أعطوا الأجير أجره قبل أن يجف عرقه»، ولا تنفسخ الإجارة بموت أحد العاقدين عند الشافعي بل تستمر للمدة المتفق عليها استقراراً لحياة الناس ومصالحهم.\n\nوفي «اللقطة» يضبط أمانة التقاط الضائع بالتعريف بها حولاً كاملاً إذا كانت ذات قيمة، وحفظ أوصافها وردّها لمالكها متى ظهر، ترسيخاً للثقة والأمانة في المجتمع المسلم.',
            bodyEn:
              'In the Book of Leasing (Ijarah), Imam al-Shafi‘i safeguards workers and tenants: leasing is a binding contract over a known lawful benefit for a clearly stated wage or rent. Remarkably, in the Shafi‘i school a lease does not terminate upon the death of landlord or tenant, ensuring housing and business stability.\n\nIn Lost Property (Luqatah), valuable found items must be publicly announced for a full year and safely returned whenever the rightful owner appears.',
          },
          {
            headingAr: 'ثانياً: الوقف الإسلامي كما قعّده الإمام الشافعي',
            headingEn: 'Second: Charitable Endowments (Waqf) as Codified by Al-Shafi‘i',
            bodyAr:
              'يُعدّ باب «الأحباس» (الوقف) في «كتاب الأم» من أنفس ما صاغه الفقه الإسلامي؛ إذ يوثّق الشافعي أن أكثر من ثمانين من الصحابة — ومنهم أبو بكر وعمر وعثمان وعلي والزبير — أوقفوا أموالهم وصدقاتهم الجارية على الفقراء والعلم والذرية.\n\nويُقرّر أن الوقف يزيل ملك الواقف إلى حكم ملك الله تعالى، فيُحبس الأصل فلا يُباع ولا يُوهب ولا يُورث، وتُصرف ثمرته على الجهة الموقوف عليها كالمساجد والمدارس والمستشفيات ورعاية الأيتام وطلاب العلم، ويجب احترام شرط الواقف ما لم يُخالف شرعاً.',
            bodyEn:
              'The chapter on Endowments (Ahbas/Waqf) in Kitab al-Umm is a landmark of Islamic civilizational law. Imam al-Shafi‘i documents that scores of Companions—including Abu Bakr, ‘Umar, ‘Uthman, and ‘Ali—established perpetual endowments.\n\nOnce endowed, the principal asset cannot be sold, gifted, or inherited; its ongoing revenue perpetually funds mosques, schools, hospitals, orphans, and scholarship, honoring the founder’s lawful stipulations.',
          },
        ],
        rulingsAr: [
          'عقد الإجارة لازمٌ من الطرفين ولا ينفسخ بموت المؤجر أو المستأجر عند الشافعي صيانةً للاستقرار.',
          'الوقف صدقةٌ جاريةٌ يُحبس أصلها وتُسبّل ثمرتها في وجوه البر والعلم والكفالة الاجتماعية.',
          'شرط الواقف المباح واجب الاتباع كنصّ الشارع ما دام في حدود الطاعة والمصلحة.',
          'التقاط اللقطة ذات القيمة يوجب حفظها والتعريف بها سنةً كاملةً بنية ردّها لصاحبها.',
        ],
        rulingsEn: [
          'Leases are binding and survive the death of either party in the Shafi‘i school for social stability.',
          'Waqf preserves the principal permanently while dedicating its yield to charity, education, and care.',
          'Lawful stipulations of a Waqf founder must be faithfully honored.',
          'Valuable found property must be safeguarded and announced for a year with intent to return it.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الثالث والرابع: الإجارة والعارية واللقطة والأحباس/الوقف)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vols. 3–4: Leasing, Lending, Lost Property & Waqf)',
        azharNoteAr: 'الأساس التاريخي لتشريعات الأوقاف الخيرية التي قام عليها الأزهر الشريف لأكثر من ألف عام.',
        azharNoteEn: 'Historical foundation of the charitable Waqf system that sustained Al-Azhar for over a millennium.',
        keywords: ['الإجارة', 'الوقف', 'الصدقة الجارية', 'اللقطة', 'حقوق العمال', 'الشافعي', 'كتاب الأم'],
      },
    ],
  },
  {
    id: 'umm-v4-wasaya-faraid',
    number: 4,
    title: loc8(
      'المجلد الرابع: كتاب الوصايا والفرائض (المواريث)',
      'Volume 4: Book of Bequests & Inheritance (Fara’id)',
      'Tome 4 : Livre des Testaments et des Successions',
      'Deel 4: Boek van Testamenten en Erfrecht',
      'Band 4: Buch der Testamente und des Erbrechts',
      '4. Cilt: Vasiyetler ve Ferâiz (Miras) Kitabı',
      'Jilid 4: Kitab Wasiat dan Faraidh (Waris)',
      'Volume 4: Libro dei Testamenti e delle Successioni'
    ),
    subtitle: loc8(
      'الوصية بالثلث وضوابطها، فقه المواريث والفروض والعصبات والحجب، وأحكام مرض الموت',
      'One-third bequest rules, Quranic shares, residuaries, exclusion, and terminal-illness dispositions',
      'Legs du tiers, parts coraniques, héritiers universels et actes en maladie terminale',
      'Testament tot een derde, koranische erfdelen en beschikkingen bij sterfbed',
      'Drittel-Testament, koranische Erbteile, Ausschluss und Sterbebett-Verfügungen',
      'Üçte bir vasiyet sınırı, miras hisseleri, asabe, hacb ve ölüm hastalığı',
      'Wasiat sepertiga, bagian waris, ashabah, hijab, dan transaksi sakit parah',
      'Lascito del terzo, quote coraniche, esclusione e atti in malattia terminale'
    ),
    overviewAr:
      'يعالج المجلد الرابع من «الأم» منظومة انتقال الثروة بعد الوفاة بعدلٍ ربانيّ متوازن: أحكام الوصايا في حدود الثلث لغير الوارث، وعلم الفرائض والمواريث وتفصيل الفروض الستة والعصبات والحجب والردّ والعول، وأحكام التصرّفات المالية في مرض الموت حمايةً لحقوق الورثة جميعاً وخصوصاً النساء والأيتام.',
    overviewEn:
      'Volume 4 addresses the equitable transfer of wealth after death: bequests capped at one-third for non-heirs, the complete science of Fara’id (fixed Quranic shares, residuaries, exclusion, and proportional adjustment), and safeguards on terminal-illness transfers protecting all heirs—especially women and orphans.',
    chapters: [
      {
        id: 'umm-v4-c1-wasaya',
        volumeId: 'umm-v4-wasaya-faraid',
        order: 10,
        readMinutes: 7,
        title: loc8(
          'أحكام الوصية بالثلث و«لا وصية لوارث» والعدل بين الأولاد',
          'One-Third Bequest Limit, “No Bequest to an Heir” & Equity Among Children',
          'Limite du tiers testamentaire, « Pas de legs à un héritier » et équité',
          'Een-derde limiet voor testamenten, geen legaat aan erfgenaam en rechtvaardigheid',
          'Drittelgrenze für Testamente, kein Vermächtnis an Erben und Gerechtigkeit',
          'Üçte Bir Vasiyet Sınırı, Vârise Vasiyet Yasağı ve Evlatlar Arası Adalet',
          'Batas Wasiat Sepertiga, Larangan Wasiat untuk Ahli Waris, dan Keadilan Anak',
          'Limite del terzo, nessun lascito all’erede ed equità tra i figli'
        ),
        subtitle: loc8(
          'توازن الوصية بين عمل الخير وحفظ كفاية الورثة، وحكم الوصية للأقارب غير الوارثين',
          'Balancing charity with heirs’ security, and bequests for non-inheriting relatives',
          'Équilibre entre charité et sécurité des héritiers, legs aux proches non héritiers',
          'Balans tussen liefdadigheid en erfgenamen, en legaten aan niet-ervende familie',
          'Balance zwischen Wohltätigkeit und Erben sowie Vermächtnisse an nichterbende Verwandte',
          'Hayır ile mirasçıların hakkı arasında denge ve mirasçı olmayan akrabaya vasiyet',
          'Keseimbangan amal kebaikan dan hak ahli waris dalam wasiat',
          'Equilibrio tra beneficenza e tutela degli eredi nei testamenti'
        ),
        quranEvidence: [
          {
            surah: 4,
            ayah: 11,
            surahNameAr: 'سورة النساء',
            surahNameEn: 'Surah An-Nisa’',
            textAr: 'مِن بَعْدِ وَصِيَّةٍ يُوصِي بِهَا أَوْ دَيْنٍ ۗ آبَاؤُكُمْ وَأَبْنَاؤُكُمْ لَا تَدْرُونَ أَيُّهُمْ أَقْرَبُ لَكُمْ نَفْعًا ۚ فَرِيضَةً مِّنَ اللَّهِ',
            translationEn:
              'After any bequest he may have made or debt. Your parents or your children—you know not which of them are nearest to you in benefit. This is an obligation from Allah.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن سعد بن أبي وقاص رضي الله عنه أن النبي ﷺ قال له حين أراد أن يوصي بماله كله:',
          narratorEn: 'Narrated Sa‘d ibn Abi Waqqas (may Allah be pleased with him) when he wished to bequeath all his wealth:',
          textAr: '«الثُّلُثُ، وَالثُّلُثُ كَثِيرٌ، إِنَّكَ أَنْ تَذَرَ وَرَثَتَكَ أَغْنِيَاءَ خَيْرٌ مِنْ أَنْ تَذَرَهُمْ عَالَةً يَتَكَفَّفُونَ النَّاسَ.»',
          translationEn:
            '“One-third, and even one-third is much. Truly, to leave your heirs well-off is better than leaving them destitute begging from people.”',
          sourceAr: 'صحيح البخاري (١٢٩٥) وصحيح مسلم (١٦٢٨)',
          sourceEn: 'Sahih al-Bukhari (1295) & Sahih Muslim (1628)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: حكمة تقييد الوصية بالثلث وحفظ حقوق الأسرة',
            headingEn: 'First: Wisdom of the One-Third Cap & Protecting the Family',
            bodyAr:
              'يرسم الإمام الشافعي في «كتاب الوصايا» توازناً بديعاً بين برّ الإنسان بنفسه بعد موته (بالصدقة والوصية لذوي الرحم غير الوارثين وأبواب الخير) وبين حماية أسرته وذريته من الفقر؛ فلا تنفذ الوصية بأكثر من ثلث التركة بعد سداد الديون وتجهيز الميت إلا إذا أجازها سائر الورثة البالغون الراشدون عن طيب نفس بعد الوفاة.\n\nكما يُقرّر أنه لا وصية لوارث إلا بإجازة بقية الورثة؛ سدّاً لذريعة تفضيل بعض الأبناء أو حرمان البنات، ولئلا يُغيّر الإنسان قسمة الله العادلة التي فصّلها في سورة النساء.',
            bodyEn:
              'In the Book of Bequests, Imam al-Shafi‘i balances personal post-mortem charity with family welfare: bequests cannot exceed one-third of the net estate after funeral costs and debts unless adult heirs freely consent after death.\n\nLikewise, no bequest may favor one heir over others without the other heirs’ consent—preventing favoritism or circumvention of Allah’s equitable shares in Surah An-Nisa’.',
          },
          {
            headingAr: 'ثانياً: أولوية الديون والوصية للأقارب غير الوارثين',
            headingEn: 'Second: Priority of Debts & Bequests to Non-Inheriting Kin',
            bodyAr:
              'يؤصّل الشافعي ترتيب الحقوق المتعلقة بالتركة: يبدأ بمؤنة التجهيز والتكفين بالمعروف، ثم سداد الديون (ديون الله كالزكاة والحج المستقر وديون العباد)، ثم تنفيذ الوصايا الصحيحة في حدود الثلث، ثم تقسيم الباقي على الورثة.\n\nويستحبّ الوصية للأقارب الذين لا يرثون كالأحفاد المحجوبين أو ذوي الرحم المحتاجين، وهو الأصل الفقهي الذي استلهمت منه التشريعات الأزهرية المعاصرة نظام «الوصية الواجبة» لحماية أبناء الابن أو البنت الذين توفي والدهم في حياة الجدّ.',
            bodyEn:
              'Imam al-Shafi‘i orders estate obligations clearly: dignified burial costs first, then settling debts (both duties to Allah such as unpaid Zakah and debts to people), then lawful bequests up to one-third, and finally distributing the remainder to heirs.\n\nHe strongly recommends bequests to non-inheriting kin—a compassionate principle that later inspired Al-Azhar jurists in formulating the Obligatory Bequest for orphaned grandchildren.',
          },
        ],
        rulingsAr: [
          'تُقدّم الديون على الوصايا والمواريث، وتنفذ الوصية في حدود الثلث لغير الوارث.',
          'لا تجوز الوصية لوارثٍ تفضيلاً له على غيره إلا إذا رضي سائر الورثة الراشدين بعد الوفاة.',
          'يُستحب لمن كان له مالٌ كثيرٌ أن يوصي بشيءٍ للأقارب غير الوارثين أو في وجوه الخير والوقف.',
          'يُحرم التحايل بالوصية أو الهبة لإضرار الورثة أو حرمان البنات من نصيبهن الشرعي.',
        ],
        rulingsEn: [
          'Debts take precedence over bequests and inheritance; bequests are capped at one-third for non-heirs.',
          'Bequests to an existing heir require the free post-mortem consent of all other adult heirs.',
          'Bequeathing to needy non-inheriting relatives or charitable causes is recommended for the affluent.',
          'Using bequests or sham gifts to harm heirs or deprive daughters is strictly forbidden.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الرابع: كتاب الوصايا)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 4: Book of Bequests)',
        azharNoteAr: 'متسق تماماً مع قانون الوصية المصري والمعتمد بالأزهر الشريف.',
        azharNoteEn: 'Aligned with Al-Azhar jurisprudence and contemporary estate ethics.',
        keywords: ['الوصية', 'الثلث', 'لا وصية لوارث', 'الوصية الواجبة', 'الديون', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v4-c2-faraid',
        volumeId: 'umm-v4-wasaya-faraid',
        order: 11,
        readMinutes: 8,
        title: loc8(
          'علم الفرائض والمواريث: الفروض الستة والعصبات والحجب والعول',
          'Science of Inheritance (Fara’id): Fixed Shares, Residuaries, Exclusion & ‘Awl',
          'Science des successions (Farâ’id) : parts fixes, héritiers universels et ‘Awl',
          'Erfrecht (Fara’id): vaste delen, rest-erfgenamen, uitsluiting en ‘awl',
          'Erbrecht (Fara’id): feste Anteile, Resterben, Ausschluss und ‘Awl',
          'Ferâiz ve Miras İlmi: Altı Hisse, Asabe, Hacb ve Avl',
          'Ilmu Faraidh dan Waris: Enam Furudh, Ashabah, Hijab, dan Aul',
          'Scienza delle successioni: quote fisse, eredi residuali, esclusione e ‘Awl'
        ),
        subtitle: loc8(
          'ضبط الأنصبة القرآنية بدقة رياضية، وتكريم المرأة في الميراث، ومسائل الجد والإخوة والمشتركة',
          'Mathematical precision of Quranic shares, honoring women’s inheritance, and landmark cases',
          'Précision mathématique des parts coraniques, droits des femmes et cas célèbres',
          'Wiskundige precisie van koranische erfdelen, vrouwenrechten en klassieke vraagstukken',
          'Mathematische Präzision der Erbteile, Rechte der Frauen und klassische Fälle',
          'Kur’an hisselerinin matematiksel hassasiyeti, kadının miras hakkı ve meşhur meseleler',
          'Presisi matematis bagian waris, hak waris perempuan, serta masalah masyhurah',
          'Precisione matematica delle quote coraniche, diritti delle donne e casi classici'
        ),
        quranEvidence: [
          {
            surah: 4,
            ayah: 7,
            surahNameAr: 'سورة النساء',
            surahNameEn: 'Surah An-Nisa’',
            textAr: 'لِّلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ مِمَّا قَلَّ مِنْهُ أَوْ كَثُرَ ۚ نَصِيبًا مَّفْرُوضًا',
            translationEn:
              'For men is a share of what the parents and close relatives leave, and for women is a share of what the parents and close relatives leave, be it little or much—an obligatory share.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن ابن عباس رضي الله عنهما أن النبي ﷺ قال:',
          narratorEn: 'Narrated Ibn ‘Abbas (may Allah be pleased with them) that the Prophet ﷺ said:',
          textAr: '«أَلْحِقُوا الْفَرَائِضَ بِأَهْلِهَا، فَمَا بَقِيَ فَهُوَ لِأَوْلَى رَجُلٍ ذَكَرٍ.»',
          translationEn:
            '“Give the fixed shares to those who are entitled to them, and whatever remains goes to the nearest male relative.”',
          sourceAr: 'صحيح البخاري (٦٧٣٢) وصحيح مسلم (١٦١٥)',
          sourceEn: 'Sahih al-Bukhari (6732) & Sahih Muslim (1615)',
          gradeAr: 'متفق عليه',
          gradeEn: 'Agreed Upon (Muttafaq ‘Alayh)',
        },
        sections: [
          {
            headingAr: 'أولاً: منظومة الفروض الستة والعدل في ميراث المرأة',
            headingEn: 'First: The Six Fixed Shares & Justice in Women’s Inheritance',
            bodyAr:
              'يُفصّل الإمام الشافعي في «كتاب الفرائض» من «الأم» الفروض المقدّرة في كتاب الله تعالى وهي ستة: النصف والربع والثمن، والثلثان والثلث والسدس؛ ويُبيّن أن أغلب أصحاب الفروض المقدّرة في القرآن هنّ من النساء (البنت، بنت الابن، الأم، الجدة، الزوجة، الأخت الشقيقة، الأخت لأب، الأخت لأم) تثبيتاً لحقهنّ الأصيل وحمايةً لهن من الجاهلية التي كانت تحرمهن.\n\nكما يُفصّل قواعد «الحجب» (حجب النقصان وحجب الحرمان) و«العول» (عند ازدحام الفروض فيُنقص من كل ذي فرضٍ بنسبة فرضه كما قضى به الصحابة في عهد عمر رضي الله عنه)، مما يبرز دقة الميزان الرياضي في التشريع الإسلامي.',
            bodyEn:
              'Imam al-Shafi‘i lays out the six Quranic fixed fractions—1/2, 1/4, 1/8, 2/3, 1/3, and 1/6—highlighting that the vast majority of fixed-share recipients named in the Quran are women (daughter, granddaughter, mother, grandmother, wife, and sisters), permanently overturning pre-Islamic deprivation.\n\nHe further systematizes partial and total exclusion (Hajb) and proportional reduction (‘Awl) whenever fixed shares exceed unity, reflecting the extraordinary mathematical coherence of Islamic inheritance law.',
          },
          {
            headingAr: 'ثانياً: اجتهادات الشافعي في مسائل الجد والإخوة والمسألة المشتركة',
            headingEn: 'Second: Al-Shafi‘i on Grandfathers with Siblings & the Shared Case',
            bodyAr:
              'يأخذ الإمام الشافعي بقول زيد بن ثابت رضي الله عنه في ميراث الجدّ مع الإخوة الأشقاء أو لأب بمقاسمته لهم بالأحظّ له (المقاسمة أو ثلث الباقي أو السدس)؛ لأن الجدّ والإخوة يتقاربان في الإدلاء بالأب، وكذلك يأخذ بقضاء عمر رضي الله عنه في «المسألة المشتركة/الحمارية» فيُشرك الإخوة الأشقاء مع الإخوة لأم في الثلث لئلا يُحرم الشقيق لقرابته المضاعفة.\n\nوتؤكّد هذه المسائل كيف يجمع الإمام الشافعي بين صرامة النص القرآني وروح العدل والرحمة بين ذوي الأرحام.',
            bodyEn:
              'Following Zayd ibn Thabit, Imam al-Shafi‘i grants the paternal grandfather alongside full or paternal siblings the most favorable option (sharing, one-third of the remainder, or one-sixth). In the famous Shared Case (al-Mushtarakah), he follows Caliph ‘Umar in allowing full brothers to share the one-third with maternal siblings rather than being paradoxically excluded.\n\nThese rulings illustrate how Imam al-Shafi‘i unites strict scriptural fidelity with lived familial justice.',
          },
        ],
        rulingsAr: [
          'أسباب الإرث ثلاثة: النسب (القرابة) والنكاح الصحيح والولاء، وموانعه القتل والرق واختلاف الدين.',
          'حرمان المرأة أو البنات من الميراث بحجة العرف محرّمٌ شرعاً وأكلٌ لأموال الناس بالباطل.',
          'الفروض المقدرة في القرآن ستة: النصف والربع والثمن والثلثان والثلث والسدس.',
          'يُعالج تزاحم الفروض بالعول (تخفيض نسبي عادل للجميع) دون ظلمٍ لأحد من الورثة.',
        ],
        rulingsEn: [
          'Grounds of inheritance are kinship and valid marriage; impediments include homicide and differing faiths.',
          'Depriving daughters or women of their inheritance under custom is strictly forbidden.',
          'The six Quranic fixed shares are 1/2, 1/4, 1/8, 2/3, 1/3, and 1/6.',
          'Overlapping fixed shares are resolved equitably via proportional adjustment (‘Awl).',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الرابع: كتاب الفرائض)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vol. 4: Book of Inheritance)',
        azharNoteAr: 'مرجع أساسي لحاسبة المواريث ومناهج الفرائض في الأزهر الشريف.',
        azharNoteEn: 'Core reference for Al-Azhar Fara’id studies and Al-Zahid’s Estate Calculator.',
        keywords: ['المواريث', 'الفرائض', 'الفروض الستة', 'العصبات', 'الحجب', 'العول', 'ميراث المرأة', 'الشافعي', 'كتاب الأم'],
      },
      {
        id: 'umm-v4-c3-marad-mawt-wala',
        volumeId: 'umm-v4-wasaya-faraid',
        order: 12,
        readMinutes: 6,
        title: loc8(
          'التصرفات المالية في مرض الموت وأحكام اللقيط والعتق',
          'Financial Dispositions in Terminal Illness, Foundlings & Emancipation',
          'Actes en maladie terminale, enfants trouvés et affranchissement',
          'Beschikkingen bij terminale ziekte, vondelingen en vrijlating',
          'Verfügungen bei tödlicher Krankheit, Findelkinder und Freilassung',
          'Ölüm Hastalığındaki Tasarruflar, Buluntu Çocuk ve Özgürleştirme',
          'Transaksi saat Sakit Parah, Perlindungan Anak Terlantar, dan Kemerdekaan',
          'Atti in malattia terminale, trovatelli e affrancamento'
        ),
        subtitle: loc8(
          'حماية حقوق الورثة والدائنين في مرض الموت، ورعاية المجتمع للطفل اللقيط والضعفاء',
          'Protecting heirs and creditors during terminal illness, and communal duty toward foundlings',
          'Protection des héritiers en maladie terminale et devoir envers les enfants abandonnés',
          'Bescherming van erfgenamen bij sterfbed en zorgplicht voor vondelingen',
          'Schutz von Erben bei schwerer Krankheit und Fürsorgepflicht für Findelkinder',
          'Ölüm hastalığında mirasçı hakları ve terk edilmiş çocuğun korunması',
          'Perlindungan ahli waris saat sakit parah dan kewajiban menjaga anak terlantar',
          'Tutela degli eredi in malattia terminale e dovere verso i trovatelli'
        ),
        quranEvidence: [
          {
            surah: 90,
            ayah: 12,
            endAyah: 16,
            surahNameAr: 'سورة البلد',
            surahNameEn: 'Surah Al-Balad',
            textAr: 'وَمَا أَدْرَاكَ مَا الْعَقَبَةُ ۝ فَكُّ رَقَبَةٍ ۝ أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ ۝ يَتِيمًا ذَا مَقْرَبَةٍ ۝ أَوْ مِسْكِينًا ذَا مَتْرَبَةٍ',
            translationEn:
              'And what can make you know what the steep path is? It is the freeing of a slave, or feeding on a day of severe hunger an orphan of near relationship or a needy person in misery.',
          },
        ],
        hadithEvidence: {
          narratorAr: 'عن أبي هريرة رضي الله عنه أن النبي ﷺ قال في فضل التيسير على المعسر وحفظ الكرامة:',
          narratorEn: 'Narrated Abu Hurayrah (may Allah be pleased with him) that the Prophet ﷺ said:',
          textAr: '«مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ.»',
          translationEn:
            '“Whoever relieves a believer of a hardship of this world, Allah will relieve him of a hardship on the Day of Resurrection.”',
          sourceAr: 'صحيح مسلم (٢٦٩٩)',
          sourceEn: 'Sahih Muslim (2699)',
          gradeAr: 'حديث صحيح',
          gradeEn: 'Sahih (Authentic)',
        },
        sections: [
          {
            headingAr: 'أولاً: ضوابط العطايا والهبات في مرض الموت المخوف',
            headingEn: 'First: Safeguarding Estates During Terminal Illness',
            bodyAr:
              'يُرسّخ الإمام الشافعي قاعدةً عادلةً في تبرّعات المريض مرض الموت المخوف: فالهبة أو الصدقة أو الإبراء من دينٍ في مرض الموت المخوف تأخذ حكم «الوصية»، فلا تنفذ إلا في حدود ثلث التركة ولغير الوارث، ما لم يجزها الورثة؛ صيانةً لعدالة المواريث من المحاباة أو الإضرار بالزوجة والأولاد.\n\nأما تصرفات المريض بعوضٍ عادلٍ (كالبيع والشراء بثمن المثل لقضاء حاجته وعلاجه) فصحيحةٌ نافذةٌ ما لم تشتمل على محاباةٍ تزيد على الثلث.',
            bodyEn:
              'Imam al-Shafi‘i establishes a protective safeguard for terminal illness: gratuitous gifts, donations, or debt waivers made during a fatal illness are treated legally as bequests—capped at one-third and restricted from favoring one heir without others’ consent.\n\nBy contrast, fair market transactions needed for medical care and living expenses remain fully valid.',
          },
          {
            headingAr: 'ثانياً: كفالة اللقيط وتجفيف منابع الرقّ وتشجيع الحرية',
            headingEn: 'Second: Protecting Foundlings & Islamic Emancipation',
            bodyAr:
              'يُبيّن الإمام الشافعي في «كتاب اللقيط» أن التقاط الطفل المفقود أو المتروك وإنقاذ حياته ورعايته فرضُ كفايةٍ على المجتمع المسلم، ويُحكم بحريته وكرامته وإسلامه في دار الإسلام، وتكون نفقته من ماله إن وُجد معه مال وإلا فمن بيت مال المسلمين، مع حفظ نسبه إذا ادّعاه أبوه الصادق.\n\nوفي أبواب العتق والمكاتبة يُبرز الشافعي تشوّف الشريعة إلى الحرية؛ فجعلت الكفارات ومصرف «وفي الرقاب» والمكاتبة سبلاً متدرجةً لتجفيف منابع الرق وتحرير الإنسان، وهو ما انتهى بإجماع العالم الإسلامي اليوم إلى تحريم الاسترقاق تحريماً قاطعاً.',
            bodyEn:
              'In the chapter on Foundlings (Laqit), Imam al-Shafi‘i rules that rescuing and nurturing an abandoned child is a communal obligation: the child is legally free and honored, supported by the public treasury if without means, with dignity fully protected.\n\nIn the chapters on Emancipation, he highlights how Sharia systematically channeled expiations, Zakah, and freedom contracts toward liberty—culminating in today’s universal Islamic consensus abolishing slavery.',
          },
        ],
        rulingsAr: [
          'تبرعات المريض مرض الموت المخوف تُحسب من ثلث التركة كالوصية صيانةً لحقوق الورثة.',
          'إنقاذ الطفل اللقيط وكفالته فرضُ كفايةٍ، وله كامل حقوق الكرامة والحرية والرعاية.',
          'الشريعة الإسلامية متشوّفةٌ إلى الحرية والكرامة الإنسانية، وقد أجمع المسلمون المعاصرون على تحريم الرق.',
        ],
        rulingsEn: [
          'Gratuitous gifts during terminal illness are capped at one-third like bequests to protect heirs.',
          'Rescuing and caring for abandoned children is a binding communal duty with full rights to dignity.',
          'Islamic law steadily advanced human liberty, culminating in modern scholarly consensus forbidding slavery.',
        ],
        sourceCitationAr: 'كتاب الأم — الإمام الشافعي (المجلد الرابع والثامن: عطايا المريض واللقيط والعتق)',
        sourceCitationEn: 'Kitab al-Umm — Imam al-Shafi‘i (Vols. 4 & 8: Terminal Illness, Foundlings & Emancipation)',
        azharNoteAr: 'يؤصّل مقاصد حفظ النفس والمال والكرامة الإنسانية وفق منهج الأزهر.',
        azharNoteEn: 'Grounds preservation of life, property, and human dignity per Al-Azhar principles.',
        keywords: ['مرض الموت', 'الهبة', 'اللقيط', 'كفالة الطفل', 'الحرية', 'الشافعي', 'كتاب الأم'],
      },
    ],
  },
];
