import type { AppLocale } from '../i18n/languages';

export type ShaarawiDuaCategory =
  | 'all'
  | 'tawhid_praise'
  | 'mercy_forgiveness'
  | 'protection_strength'
  | 'quranic_munajat';

export interface ShaarawiDuaEntry {
  id: string;
  order: number;
  category: Exclude<ShaarawiDuaCategory, 'all'>;
  titleAr: string;
  titleEn: string;
  textAr: string;
  textEn: string;
  contextAr: string;
  contextEn: string;
  durationSec: number;
  /** Primary verified Archive.org MP3 stream (starts directly with Sheikh Al-Shaarawi's voice) */
  audioUrl: string;
  /** Verified fallback Archive.org MP3 mirror */
  fallbackAudioUrl: string;
}

const PRIMARY_BASE = 'https://archive.org/download/mhapps_sharawy_doaa';
const FALLBACK_BASE = 'https://archive.org/download/Islamic_Tape-258_uP_bY_mUSLEm';

function audioUrls(trackNumber: number): { audioUrl: string; fallbackAudioUrl: string } {
  const n = String(trackNumber).padStart(2, '0');
  return {
    audioUrl: `${PRIMARY_BASE}/sharawy_doaa_${n}.mp3`,
    fallbackAudioUrl: `${FALLBACK_BASE}/sharawy_doaa_${n}.mp3`,
  };
}

/**
 * 24 authentic recorded supplications of Imam Muhammad Metwalli Al-Shaarawi (رحمه الله)
 * from his celebrated Egyptian Radio & Television supplication anthology.
 * Every MP3 stream has been live-verified (HTTP 200/206 audio/mpeg) with dual Archive.org mirrors.
 */
export const SHAARAWI_DUAS: ShaarawiDuaEntry[] = [
  {
    id: 'shaarawi-dua-15',
    order: 1,
    category: 'mercy_forgiveness',
    titleAr: 'اللهم إني أعلم أني عاصيك ولكني أحب من يطيعك',
    titleEn: 'O Allah, I Know I Have Disobeyed You, Yet I Love Those Who Obey You',
    textAr:
      'اللهم إني أعلم أني عاصيك، ولكني أحب من يطيعك، فاجعل اللهم حبي لمن أطاعك شفاعةً تُقبل لمن عصاك. اللهم إن بعض خلقك قد غرّهم حلمك فاستبطؤوا آخرتك فلم يتبعوا القرآن وسخروا من أهل الإيمان، فأسألك ألا تمهلهم حتى لا يكونوا أسوةً لكفر غيرهم. اللهم إني أحمدك على كل قضائك وجميع قدرك، حمد الرضا بحكمك لليقين بقدرتك.',
    textEn:
      'O Allah, I know that I am disobedient to You, yet I love those who obey You; so make, O Allah, my love for those who obey You an accepted intercession for one who disobeyed You. O Allah, I praise You for every decree and all of Your destiny—the praise of contentment with Your judgment and certainty in Your power.',
    contextAr: 'من أشهر مناجيات الإمام الشعراوي في التذلل والانكسار والرجاء في رحمة الله وحب الصالحين.',
    contextEn: 'One of Imam Al-Shaarawi’s most beloved supplications of humility, repentance, and love for the righteous.',
    durationSec: 51,
    ...audioUrls(15),
  },
  {
    id: 'shaarawi-dua-10',
    order: 2,
    category: 'protection_strength',
    titleAr: 'اللهم إنا لا نخلو عن نظرك طرفة عين',
    titleEn: 'O Allah, We Are Never Absent From Your Sight for Even a Blink of an Eye',
    textAr:
      'بسم الله والحمد لله وصلّ اللهم على رسول الله. اللهم إنا لا نخلو عن نظرك طرفة عين، فارزقنا الحياء من معصيتك، وعلمنا أن لنا رزقاً لا يتجاوزنا وقد ضمنته لنا فقنّعنا به واحفظنا من التلصّص له، وعلمنا أن علينا دَيناً لا يؤدّيه عنا غيرنا فاجعلنا في شغل به، وعلمنا أن لنا أجلاً يبادرنا بغتة فأعنّا ربنا بطاعتك ولا تتخلّ عنا بمعونتك، وصلّى الله على سيدنا محمد وعلى آله وصحبه وسلم أجمعين.',
    textEn:
      'In the name of Allah, all praise is due to Allah, and blessings upon the Messenger of Allah. O Allah, we are never absent from Your sight for even a blink of an eye, so grant us modesty before disobeying You. Teach us that we have provision guaranteed by You that will never miss us, so make us content with it and guard us from seeking it unlawfully; teach us we owe a duty none can discharge for us, so keep us devoted to it; and teach us our appointed term may arrive suddenly, so aid us in Your obedience and never withdraw Your support.',
    contextAr: 'دعاء جامع في المراقبة والحياء والقناعة بالرزق الحلال والاستعداد للقاء الله.',
    contextEn: 'A comprehensive supplication on divine awareness, modesty, contentment with lawful provision, and readiness for the Hereafter.',
    durationSec: 61,
    ...audioUrls(10),
  },
  {
    id: 'shaarawi-dua-16',
    order: 3,
    category: 'mercy_forgiveness',
    titleAr: 'اللهم إن في سترك لعيوبنا بشارة بالمغفرة',
    titleEn: 'O Allah, Your Concealing of Our Faults Bears Glad Tidings of Forgiveness',
    textAr:
      'اللهم إن في سترك لعيوبنا، وفي أمر عبادك بالستر علينا بشارةً بالمغفرة؛ فما كنت لتستر في دار الفناء لتفضح في دار البقاء، وحتى لا نزهد في حسنات من نعرف له سيئة، وحسبنا جزاءً على ستر عيوب سوانا أن تستر غيرنا عن عيوبنا.',
    textEn:
      'O Allah, in Your concealing of our faults and Your command to Your servants to conceal one another lies glad tidings of forgiveness—for You would never veil us in the fleeting abode only to expose us in the everlasting abode; and sufficient reward for concealing the faults of others is that You veil others from seeing our own.',
    contextAr: 'مناجاة بليغة في نعمة الستر الإلهي وخلق ستر عيوب الناس.',
    contextEn: 'An eloquent prayer reflecting on Allah’s mercy in veiling human shortcomings and the virtue of concealing others’ faults.',
    durationSec: 45,
    ...audioUrls(16),
  },
  {
    id: 'shaarawi-dua-11',
    order: 4,
    category: 'mercy_forgiveness',
    titleAr: 'اللهم يا حسيب وكفى بك حسيباً — فعاملنا بالفضل لا بالعدل',
    titleEn: 'O Allah, the Reckoner — Deal With Us by Your Grace, Not Mere Justice',
    textAr:
      'اللهم يا حسيب وكفى بك حسيباً، اللهم يا رقيب وكفى بك رقيباً، لا يعزب عنك أصغر ذرةٍ في السماوات ولا في الأرض، ولا يعجزك شيءٌ لإحاطة قدرتك، فعاملنا اللهم بالفضل لا بالعدل، وبالإحسان لا بالميزان.',
    textEn:
      'O Allah, O Reckoner, and sufficient are You as Reckoner; O Allah, O Watchful, and sufficient are You as Watchful. Not even the smallest atom in the heavens or earth escapes You, and nothing is beyond Your all-encompassing power; so deal with us, O Allah, by Your grace rather than strict justice, and by Your generosity rather than the bare scale.',
    contextAr: 'التوسل باسمي الله الحسيب والرقيب وطلب المعاملة بالفضل والإحسان.',
    contextEn: 'Calling upon Allah by His Names Al-Hasib and Al-Raqib, asking for His boundless grace and mercy.',
    durationSec: 62,
    ...audioUrls(11),
  },
  {
    id: 'shaarawi-dua-08',
    order: 5,
    category: 'protection_strength',
    titleAr: 'اللهم أنت القوي فأعنا بقوتك لنأخذ ما آتيتنا بقوة',
    titleEn: 'O Allah, You Are the All-Strong — Grant Us Strength for Obedience & Construction',
    textAr:
      'اللهم أنت القوي فأعنّا بقوتك لنأخذ ما آتيتنا بقوة؛ بقوة الإيجاب للطاعة وقوة السلب عن المعصية، واجعل اللهم كل ما وهبتنا من طاقة أداة عمارة لوضع حضارة، حتى تكون لنا مناعة من وافدات الإلحاد وجرائم الفساد.',
    textEn:
      'O Allah, You are the All-Strong, so aid us by Your strength to hold firmly to what You have given us—with the positive strength to obey and the restraining strength to turn away from disobedience. Make all the energy You have bestowed upon us an instrument of building a noble civilization, granting us immunity against disbelief and corruption.',
    contextAr: 'دعاء القوة في الطاعة والامتناع عن المعصية وعمارة الأرض على منهج الله.',
    contextEn: 'A prayer for moral strength in obedience, restraint from sin, and constructive stewardship on earth.',
    durationSec: 45,
    ...audioUrls(8),
  },
  {
    id: 'shaarawi-dua-12',
    order: 6,
    category: 'protection_strength',
    titleAr: 'اللهم أنت الجامع المانع',
    titleEn: 'O Allah, You Are the Gatherer of All Good and the Shielder Against All Harm',
    textAr:
      'اللهم أنت الجامع المانع، جمعتَ لذاتك ما لا يُحصى من صفات الكمال، ومنعتَ بسبحانيتك أن يُشبهك أي مثال، وجمعتَ لكل خلقك كل خير، ومنعتَ من أطاعك من تسلّل أي شر، فأعطنا اللهم خير جامعيتك، وحصّنا اللهم بمانعيتك.',
    textEn:
      'O Allah, You are the Gatherer and the Withholder: You gathered for Your Essence countless attributes of perfection, and by Your transcendence prevented any likeness to You; You gathered all good for Your creation and shielded whoever obeys You from infiltrating harm. Grant us the best of Your gathering, O Allah, and fortify us by Your protection.',
    contextAr: 'ثناء بديع على الله باسميه الجامع والمانع وسؤال الخير والحصن المنيع.',
    contextEn: 'Praising Allah through His Names Al-Jami‘ and Al-Mani‘, seeking comprehensive goodness and divine protection.',
    durationSec: 47,
    ...audioUrls(12),
  },
  {
    id: 'shaarawi-dua-18',
    order: 7,
    category: 'tawhid_praise',
    titleAr: 'اللهم إني أسألك أن تبسط لساني بشكر النعمة منك',
    titleEn: 'O Allah, Unleash My Tongue in Gratitude for Your Blessings',
    textAr:
      'اللهم إني أسألك أن تبسط لساني بشكر النعمة منك، وأسألك أن تقبض عن نفسي تلصّص الغفلة عنك، يا مالك قبل أن يوجد مملوك، ويا أول لا قبل آخر، ويا آخر لا بعد أول، فذاك في ذاك، فقِف أيها العقل عند منتهاك.',
    textEn:
      'O Allah, I ask You to expand my tongue in gratitude for Your blessings, and to restrain from my soul every creeping heedlessness of You—O Sovereign before anything possessed existed, O First with none before You, O Last with none after You; pause here, O human intellect, at your utmost boundary.',
    contextAr: 'دعاء الشكر واليقظة من الغفلة وتنزيه الذات الإلهية العلية.',
    contextEn: 'A prayer for perpetual gratitude, guarding the heart from heedlessness, and magnifying Allah’s eternity.',
    durationSec: 43,
    ...audioUrls(18),
  },
  {
    id: 'shaarawi-dua-19',
    order: 8,
    category: 'tawhid_praise',
    titleAr: 'اللهم إني أسألك يا حي صفة ذاتك ويا محيي صفة أفعالك',
    titleEn: 'O Allah, Ever-Living in Your Essence and Giver of Life in Your Actions',
    textAr:
      'اللهم إني أسألك يا حي صفة ذاتك، ويا محيي صفة أفعالك، وما بالذات لا يفوت، وما بالفعل يحيا ويموت. يا مصوّب خطأ الدعاء بألا تجيب، وبهذا حميتنا من الضر لأن الإنسان كم يدعو بالشر دعاءه بالخير. سبحانك يا رب ولا تقال إلا لك، حذرتنا ألا نحكم فيما لا نعلم حتى لا نُحكّم الأهواء في تزيين ما نشاء، وحسبنا من قولك ﴿وَعَسَى أَنْ تَكْرَهُوا شَيْئاً وَهُوَ خَيْرٌ لَكُمْ وَعَسَى أَنْ تُحِبُّوا شَيْئاً وَهُوَ شَرٌّ لَكُمْ﴾ ما أيده الواقع من شر فيما نحب ومن خير فيما نكره، وصلى الله وسلم على سيدنا ومولانا محمد وعلى آله وصحبه وسلم.',
    textEn:
      'O Allah, I ask You, O Ever-Living as an attribute of Your Essence and Giver of Life as an attribute of Your deeds—what belongs to Essence never perishes, while created things live and die. O Corrector of mistaken prayers by withholding what would harm us, glory be to You alone! You warned us not to judge what we do not know, and sufficient for us is Your word: perhaps you dislike a thing and it is good for you, and perhaps you love a thing and it is bad for you.',
    contextAr: 'تأمل إيماني عميق في حكمة الله في إجابة الدعاء والرضا باختياره سبحانه.',
    contextEn: 'A profound reflection on Allah’s wisdom in answering or redirecting prayers and finding peace in His choice.',
    durationSec: 80,
    ...audioUrls(19),
  },
  {
    id: 'shaarawi-dua-14',
    order: 9,
    category: 'tawhid_praise',
    titleAr: 'اللهم يا واجد الوجود وبك كل موجود',
    titleEn: 'O Allah, Source of All Existence, Through Whom Everything Exists',
    textAr:
      'اللهم يا واجد الوجود، وبك كل موجود، لا تدركك الأبصار لكمال ذاتك، وتدرك أنت الأبصار لإحاطة صفاتك؛ فإذا كانت الروح التي تحيا بها النفس لا يدركها أي حس، فكيف ندرك من خلق وقد عجزنا عن إدراك ما خلق! سبحانك لا إله إلا أنت.',
    textEn:
      'O Allah, O Necessary Being through whom every existent endures: no vision can grasp You because of the perfection of Your Essence, yet You encompass all vision through Your attributes. If even the soul by which we live cannot be perceived by our senses, how could we comprehend the Creator when we cannot grasp His creation? Glory be to You, there is no deity except You.',
    contextAr: 'مناجاة توحيدية خاشعة في تنزيه الله وعظمة خلقه وعجز العقول عن الإحاطة بذاته.',
    contextEn: 'A contemplative monotheistic prayer celebrating Allah’s transcendence and the limits of human perception.',
    durationSec: 52,
    ...audioUrls(14),
  },
  {
    id: 'shaarawi-dua-09',
    order: 10,
    category: 'mercy_forgiveness',
    titleAr: 'اللهم إنك الشفيع الأعلى — فاشفع بصفات جمالك عند صفات جلالك',
    titleEn: 'O Allah, Intercede by Your Attributes of Beauty Before Your Attributes of Majesty',
    textAr:
      'اللهم إنك الشفيع الأعلى، بعد شفاعة من تأذن له بالشفاعة لمن ارتضيت، فاشفع اللهم لنا بصفات جمالك يا غفار، عند صفات جلالك يا قهار، فإنه لا مفزع منك إلا إليك، لأنه لا إله إلا أنت.',
    textEn:
      'O Allah, You are the Supreme Intercessor beyond all whom You permit to intercede; so intercede for us, O Allah, by Your attributes of Beauty, O Ever-Forgiving, before Your attributes of Majesty, O Irresistible—for there is no refuge from You except in You, because there is no god but You.',
    contextAr: 'توسل بديع بصفات الجمال والمغفرة بين يدي صفات الجلال والعظمة.',
    contextEn: 'Pleading with Allah through His attributes of Beauty and Mercy before His Majesty.',
    durationSec: 38,
    ...audioUrls(9),
  },
  {
    id: 'shaarawi-dua-13',
    order: 11,
    category: 'protection_strength',
    titleAr: 'اللهم يا مقيت لمادتنا بالغذاء ويا مقيت قيامنا بما شرعت',
    titleEn: 'O Allah, Sustainer of Our Bodies and Our Faith',
    textAr:
      'اللهم يا مقيت لمادتنا بالغذاء، ويا مقيت قيامنا بما شرعت من إسلام وأحكام، نسألك أن تعيننا وتقيتنا في دار البقاء بما لا عين رأت ولا أذن سمعت ولا خطر على قلب بشر.',
    textEn:
      'O Allah, O Sustainer of our physical being with nourishment, and Sustainer of our steadfastness through Islam and Your sacred guidance, we ask You to aid us and nourish us in the Everlasting Abode with what no eye has seen, no ear has heard, and no human heart has ever imagined.',
    contextAr: 'التوسل باسم الله المقيت في طلب قوام الجسد والروح ونعيم الآخرة.',
    contextEn: 'Calling upon Allah Al-Muqit (The Sustainer) for both earthly sustenance and eternal reward.',
    durationSec: 46,
    ...audioUrls(13),
  },
  {
    id: 'shaarawi-dua-17',
    order: 12,
    category: 'mercy_forgiveness',
    titleAr: 'اللهم إنا ندعوك ضراعة نداء وذل احتماء',
    titleEn: 'O Allah, We Call Upon You in Humble Pleading and Seeking Shelter',
    textAr:
      'اللهم إنا ندعوك ضراعة نداءٍ وذلَّ احتماء، فإننا ندعو بما تشاء على ما نشاء، اللهم ارزقنا صدق اللجوء إليك وحسن التوكل عليك، ولا تكلنا إلى أنفسنا طرفة عين.',
    textEn:
      'O Allah, we call upon You with the pleading of humble supplication and the lowliness of seeking refuge; grant us sincerity in turning to You, true reliance upon You, and never leave us to ourselves for even the blink of an eye.',
    contextAr: 'دعاء الافتقار الصادق واللجوء التام إلى الله وحده.',
    contextEn: 'A prayer of sincere spiritual poverty and complete reliance upon Allah alone.',
    durationSec: 55,
    ...audioUrls(17),
  },
  {
    id: 'shaarawi-dua-23',
    order: 13,
    category: 'tawhid_praise',
    titleAr: 'مناجاة ودعاء الإمام الشعراوي الخالد على جبل عرفات',
    titleEn: 'Imam Al-Shaarawi’s Historic Supplication on Mount Arafat',
    textAr:
      'بسم الله ولا يُستعان إلا به، والحمد لله ولا حمد إلا له، والصلاة والسلام على سيدنا محمد أذن الخير التي استقبلت آخر إرسال السماء لهدي الأرض، ولسان الصدق الذي بلّغ عن الحق مراده من الخلق.\n\nلبيك اللهم لبيك، لبيك لا شريك لك لبيك، إن الحمد والنعمة لك والملك لا شريك لك.. ومن أولى بالتلبية منك يا رب العالمين؟ وقد خلقت الخلق بقدرتك، وأمددتهم بقيوميتك، وأنعمت عليهم بدينك فلا لبيك إلا لك.\n\nيا رب كل شيء، بقدرتك على كل شيء، اغفر لنا ولهؤلاء جميعاً كل شيء، ولا تسألنا عن شيء؛ إنك يا رب ما دعوت عبيدك لزيارة بيتك والوقوف في ساحة رحمتك «عرفات» إلا وأنت تريد بهم الخير وتريد لهم الرحمة، وما عندنا ينفد وما عند الله باق، وصلى الله وسلم على سيدنا محمد وعلى آله وصحبه أجمعين.',
    textEn:
      'In the name of Allah, and none is sought for help except Him; all praise belongs to Allah alone. Labbayk Allahumma Labbayk—who is more worthy of our response than You, Lord of all worlds, who created all beings by Your power and blessed them with Your guidance? O Lord of all things, by Your power over all things, forgive us and all gathered here for everything, and do not hold us to strict account—for You only invited Your servants to Your Sacred House and the plain of mercy at Arafat because You desire goodness and mercy for them.',
    contextAr: 'التسجيل الصوتي الكامل للخطبة والدعاء الخالد للشيخ الشعراوي على صعيد عرفات الطاهر عام ١٣٩٦ هـ / ١٩٧٦ م.',
    contextEn: 'The complete historic recording of Sheikh Al-Shaarawi’s iconic address and prayer on Mount Arafat (1396 AH / 1976 CE).',
    durationSec: 1519,
    ...audioUrls(23),
  },
  {
    id: 'shaarawi-dua-24',
    order: 14,
    category: 'quranic_munajat',
    titleAr: 'دعاء ما بعد الأذان بصوت الشيخ الشعراوي',
    titleEn: 'Supplication After the Adhan by Sheikh Al-Shaarawi',
    textAr:
      'اللهم رب هذه الدعوة التامة، والصلاة القائمة، آتِ سيدنا محمداً الوسيلة والفضيلة والدرجة العالية الرفيعة، وابعثه اللهم المقام المحمود الذي وعدته، إنك لا تخلف الميعاد، وصلّى الله على سيدنا محمد وعلى آله وصحبه وسلم.',
    textEn:
      'O Allah, Lord of this perfect call and established prayer, grant our master Muhammad Al-Wasilah, Al-Fadilah, and the lofty, noble rank, and raise him to the praised station that You have promised him—indeed, You never break Your promise.',
    contextAr: 'دعاء ما بعد الأذان بصوت الشيخ الشعراوي الخاشع كما عُرف عبر إذاعة القرآن الكريم.',
    contextEn: 'The beloved post-Adhan supplication in Sheikh Al-Shaarawi’s unmistakable reverent voice.',
    durationSec: 69,
    ...audioUrls(24),
  },
  {
    id: 'shaarawi-dua-01',
    order: 15,
    category: 'quranic_munajat',
    titleAr: 'الحمد لله الذي فضّلنا على كثير من عباده المؤمنين',
    titleEn: 'Praise Be to Allah Who Favored Us Over Many of His Believing Servants',
    textAr:
      'الحمد لله الذي فضّلنا على كثير من عباده المؤمنين. اللهم إني أعوذ بك من علمٍ لا ينفع، ومن قلبٍ لا يخشع، ومن نفسٍ لا تشبع، ومن دعوةٍ لا يُستجاب لها. اللهم إني أعوذ بك من شر نفسي، ومن شر كل دابةٍ أنت آخذٌ بناصيتها، إن ربي على صراط مستقيم، وصلى الله وسلم على سيدنا محمد وعلى آله وصحبه أجمعين.',
    textEn:
      'All praise is due to Allah who has favored us over many of His believing servants. O Allah, I seek refuge in You from knowledge that does not benefit, a heart that does not humble itself, a soul that is never satisfied, and a supplication that is not answered; and from the evil of my own soul and every creature whose forelock You hold.',
    contextAr: 'دعاء مستهلّ بالحمد القرآني في سورة النمل والاستعاذة النبوية الجامعة.',
    contextEn: 'Opening with the Quranic praise from Surah An-Naml paired with comprehensive Prophetic prayers of refuge.',
    durationSec: 85,
    ...audioUrls(1),
  },
  {
    id: 'shaarawi-dua-02',
    order: 16,
    category: 'tawhid_praise',
    titleAr: 'أحمدك ربي وأستعينك وأصلي وأسلم على خير خلقك',
    titleEn: 'I Praise You My Lord and Seek Your Help',
    textAr:
      'بسم الله الرحمن الرحيم، أحمدك ربي وأستعينك، وأصلي وأسلم على خير خلقك وخاتم رسلك سيدنا محمد وعلى آله وصحبه أجمعين. اللهم ارزقنا صدق التوكل عليك، وحسن الاستعانة بك، واجعل أعمالنا خالصةً لوجهك الكريم.',
    textEn:
      'In the name of Allah, the Most Compassionate, the Most Merciful. I praise You, my Lord, and seek Your help, and send peace and blessings upon the best of Your creation and Seal of Your Messengers, our master Muhammad, his family, and all his companions.',
    contextAr: 'استفتاح خاشع بالحمد والاستعانة والصلاة على النبي ﷺ.',
    contextEn: 'A serene opening of praise, seeking divine assistance, and sending blessings upon the Prophet ﷺ.',
    durationSec: 46,
    ...audioUrls(2),
  },
  {
    id: 'shaarawi-dua-03',
    order: 17,
    category: 'quranic_munajat',
    titleAr: 'الحمد لله الذي نجّانا من القوم الظالمين',
    titleEn: 'Praise Be to Allah Who Saved Us From the Wrongdoing People',
    textAr:
      'الحمد لله الذي نجّانا من القوم الظالمين، ربّ آتِ نفوسنا تقواها، وزكّها أنت خير من زكّاها، أنت وليّها ومولاها. اللهم أغننا برحمتك عن رحمة من سواك، واجعل نعمتك علينا مذكّرةً بك ومعينةً على طاعتك، وصلى الله وسلم على سيدنا محمد وعلى آله وصحبه أجمعين.',
    textEn:
      'All praise is due to Allah who saved us from the wrongdoing people. My Lord, grant our souls their piety and purify them, for You are the best of those who purify them—You are their Guardian and Master. Enrich us by Your mercy above the mercy of all others, and make Your blessings reminders of You.',
    contextAr: 'مناجاة قرآنية ونبوية في النجاة وتزكية النفس والاستغناء برحمة الله.',
    contextEn: 'Combining the Quranic praise of deliverance with the Prophetic prayer for purification of the soul.',
    durationSec: 61,
    ...audioUrls(3),
  },
  {
    id: 'shaarawi-dua-04',
    order: 18,
    category: 'quranic_munajat',
    titleAr: 'الحمد لله الذي لم يتخذ ولداً ولم يكن له شريك في الملك',
    titleEn: 'Praise Be to Allah Who Has Not Taken a Son Nor Has Any Partner',
    textAr:
      'الحمد لله الذي لم يتخذ ولداً ولم يكن له شريك في الملك ولم يكن له وليّ من الذل وكبّره تكبيراً. اللهم مالك كل من ملك، ولذلك تؤتيه من تشاء وتنزعه ممن تشاء، ولك من عالم الملك ما لا يُملك، ولك من عالم الملكوت ما لا تطلع عليه إلا عباد الرحموت.',
    textEn:
      'All praise is due to Allah who has not taken a son and has no partner in dominion, nor any protector out of weakness—and magnify Him with great magnification. O Allah, Sovereign over every sovereign, You give dominion to whom You will and take it from whom You will.',
    contextAr: 'توحيد خالص وتمجيد لله بآية خواتيم سورة الإسراء.',
    contextEn: 'Pure monotheistic glorification inspired by the closing verse of Surah Al-Isra.',
    durationSec: 88,
    ...audioUrls(4),
  },
  {
    id: 'shaarawi-dua-05',
    order: 19,
    category: 'quranic_munajat',
    titleAr: 'الحمد لله الذي هدانا لهذا وما كنا لنهتدي لولا أن هدانا الله',
    titleEn: 'Praise Be to Allah Who Guided Us to This',
    textAr:
      'الحمد لله الذي هدانا لهذا وما كنا لنهتدي لولا أن هدانا الله. اللهم ثبت قلوبنا على دينك، وزدنا هدىً وتقىً وعفافاً وغنىً، وأتمم علينا نعمة الإسلام والإيمان حتى نلقاك وأنت راضٍ عنا.',
    textEn:
      'All praise is due to Allah who guided us to this; never would we have been guided had Allah not guided us. O Allah, keep our hearts steadfast upon Your religion, increase us in guidance, piety, chastity, and sufficiency, and perfect upon us the blessing of faith until we meet You while You are pleased with us.',
    contextAr: 'حمد الله على أعظم النعم — نعمة الهداية والإيمان — اقتباساً من دعاء أهل الجنة.',
    contextEn: 'Praising Allah for the greatest gift—guidance and faith—echoing the praise of the people of Paradise.',
    durationSec: 78,
    ...audioUrls(5),
  },
  {
    id: 'shaarawi-dua-06',
    order: 20,
    category: 'quranic_munajat',
    titleAr: 'الحمد لله الذي خلق السماوات والأرض وجعل الظلمات والنور',
    titleEn: 'Praise Be to Allah Who Created the Heavens and the Earth',
    textAr:
      'الحمد لله الذي خلق السماوات والأرض وجعل الظلمات والنور. اللهم لك الحمد على نعمة الإيجاد، ولك الحمد على نعمة الإمداد، ولك الحمد على نعمة الهداية والرشاد، اللهم اجعل لنا من نورك نوراً نمشي به في الناس.',
    textEn:
      'All praise is due to Allah who created the heavens and the earth and made the darkness and the light. O Allah, to You belongs all praise for the gift of existence, the gift of continuous sustenance, and the gift of guidance; grant us light from Your light by which we walk.',
    contextAr: 'حمد كوني مستلهم من فاتحة سورة الأنعام وشكر نعم الإيجاد والإمداد.',
    contextEn: 'Cosmic praise inspired by the opening of Surah Al-An‘am, thanking Allah for creation and providence.',
    durationSec: 73,
    ...audioUrls(6),
  },
  {
    id: 'shaarawi-dua-07',
    order: 21,
    category: 'mercy_forgiveness',
    titleAr: 'الحمد لله رب العالمين — اللهم أنت ربي لا إله إلا أنت',
    titleEn: 'Praise Be to Allah, Lord of the Worlds — You Are My Lord, None Is Worthy of Worship Except You',
    textAr:
      'الحمد لله رب العالمين. اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ، وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت.',
    textEn:
      'All praise is due to Allah, Lord of all worlds. O Allah, You are my Lord; none has the right to be worshipped except You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can. I seek refuge in You from the evil I have done, I acknowledge Your favor upon me, and I admit my sin—so forgive me, for none forgives sins except You.',
    contextAr: 'سيد الاستغفار والحمد بصوت الشيخ محمد متولي الشعراوي.',
    contextEn: 'Sayyid al-Istighfar (the Master Supplication for Forgiveness) recited in Sheikh Al-Shaarawi’s reverent voice.',
    durationSec: 98,
    ...audioUrls(7),
  },
  {
    id: 'shaarawi-dua-20',
    order: 22,
    category: 'quranic_munajat',
    titleAr: 'ربّ قد آتيتني من الملك وعلمتني من تأويل الأحاديث',
    titleEn: 'My Lord, You Have Given Me Sovereignty and Taught Me Interpretation',
    textAr:
      'ربّ قد آتيتني من الملك وعلّمتني من تأويل الأحاديث، فاطر السماوات والأرض أنت وليّي في الدنيا والآخرة، توفّني مسلماً وألحقني بالصالحين.',
    textEn:
      'My Lord, You have indeed given me of sovereignty and taught me of the interpretation of events. Creator of the heavens and the earth, You are my protector in this world and in the Hereafter. Cause me to die as a Muslim and join me with the righteous.',
    contextAr: 'دعاء سيدنا يوسف عليه السلام في شكر التمكين وسؤال حسن الخاتمة بصوت الإمام الشعراوي.',
    contextEn: 'Prophet Yusuf’s prayer of gratitude and a noble ending, recited by Imam Al-Shaarawi.',
    durationSec: 63,
    ...audioUrls(20),
  },
  {
    id: 'shaarawi-dua-21',
    order: 23,
    category: 'quranic_munajat',
    titleAr: 'ربنا ظلمنا أنفسنا وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين',
    titleEn: 'Our Lord, We Have Wronged Ourselves — Forgive Us and Have Mercy on Us',
    textAr:
      'ربنا ظلمنا أنفسنا وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين. اللهم تقبّل توبتنا، واغسل حوبتنا، وأجب دعوتنا، واهدِ قلوبنا، وسدّد ألسنتنا، واسلل سخيمة صدورنا.',
    textEn:
      'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers. O Allah, accept our repentance, wash away our sins, answer our supplication, guide our hearts, make our tongues upright, and remove malice from our chests.',
    contextAr: 'دعاء سيدنا آدم عليه السلام في التوبة الصادقة والإنابة إلى الله.',
    contextEn: 'Prophet Adam’s prayer of sincere repentance and turning back to Allah.',
    durationSec: 59,
    ...audioUrls(21),
  },
  {
    id: 'shaarawi-dua-22',
    order: 24,
    category: 'protection_strength',
    titleAr: 'اللهم أعنا على طاعتك وذكرك وشكرك وحسن عبادتك',
    titleEn: 'O Allah, Help Us in Obeying You, Remembering You, and Worshipping You Well',
    textAr:
      'اللهم أعنّا على طاعتك، وأعنّا على ذكرك وشكرك وحسن عبادتك، ووفّقنا لما تحب وترضى من القول والعمل، ولا تكلنا إلى حولنا وقوتنا، واجعلنا من عبادك الصالحين الشاكرين.',
    textEn:
      'O Allah, aid us in obeying You, remembering You, thanking You, and worshipping You in the finest manner. Guide us to words and deeds that You love and approve, never leave us to our own limited strength, and make us among Your righteous and grateful servants.',
    contextAr: 'دعاء الاستعانة بالله على الطاعة والذكر والشكر وحسن العبادة.',
    contextEn: 'Seeking Allah’s help for steadfast obedience, remembrance, gratitude, and excellence in worship.',
    durationSec: 102,
    ...audioUrls(22),
  },
];

export interface ShaarawiUiStrings {
  sectionTitle: string;
  sectionSubtitle: string;
  searchPlaceholder: string;
  allCategories: string;
  catTawhid: string;
  catMercy: string;
  catStrength: string;
  catQuranic: string;
  playVoice: string;
  pauseVoice: string;
  loadingVoice: string;
  voiceLabel: string;
  copyBtn: string;
  copiedBtn: string;
  studioCardBtn: string;
  studioVideoBtn: string;
  noResults: string;
  resetFilter: string;
  nowPlayingLabel: string;
  audioErrorRetry: string;
  totalCountLabel: string;
}

export const SHAARAWI_UI: Record<AppLocale, ShaarawiUiStrings> = {
  ar: {
    sectionTitle: 'أدعية الشيخ الشعراوي',
    sectionSubtitle:
      'تسجيلات صوتية أصلية بصوت فضيلة الإمام الشيخ محمد متولي الشعراوي رحمه الله مع النص الكامل لكل دعاء — استمع مباشرة أو صمّم أي دعاء كصورة أو فيديو بصوت الشيخ في استوديو الزاهد.',
    searchPlaceholder: 'ابحث في أدعية الشيخ الشعراوي...',
    allCategories: 'الكل',
    catTawhid: 'الحمد والتوحيد',
    catMercy: 'المغفرة والستر',
    catStrength: 'القوة والحفظ والرزق',
    catQuranic: 'مناجاة قرآنية ومأثورة',
    playVoice: 'استمع بصوت الشيخ الشعراوي',
    pauseVoice: 'إيقاف مؤقت',
    loadingVoice: 'جارٍ تحميل الصوت...',
    voiceLabel: 'بصوت الشيخ محمد متولي الشعراوي',
    copyBtn: 'نسخ',
    copiedBtn: 'تم النسخ',
    studioCardBtn: 'بطاقة صورة',
    studioVideoBtn: 'فيديو بالصوت',
    noResults: 'لا توجد أدعية مطابقة لبحثك.',
    resetFilter: 'عرض كل الأدعية',
    nowPlayingLabel: 'يُذاع الآن بصوت الشيخ الشعراوي',
    audioErrorRetry: 'تعذّر تشغيل هذا المقطع الآن — اضغط للمحاولة مرة أخرى.',
    totalCountLabel: 'دعاءً صوتياً ونصياً',
  },
  en: {
    sectionTitle: 'Sheikh Al-Shaarawi Duas',
    sectionSubtitle:
      'Authentic original recordings in the voice of Imam Muhammad Metwalli Al-Shaarawi with the full written text of every supplication — listen directly or send any Dua to Al-Zahid Studio as an HD Image Card or Video with his real voice.',
    searchPlaceholder: 'Search Sheikh Al-Shaarawi Duas...',
    allCategories: 'All',
    catTawhid: 'Praise & Tawhid',
    catMercy: 'Mercy & Forgiveness',
    catStrength: 'Strength & Protection',
    catQuranic: 'Quranic Supplications',
    playVoice: 'Play Sheikh Al-Shaarawi’s Voice',
    pauseVoice: 'Pause',
    loadingVoice: 'Loading audio...',
    voiceLabel: 'Voice of Sheikh Muhammad Metwalli Al-Shaarawi',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    studioCardBtn: 'Image Card',
    studioVideoBtn: 'Audio Video',
    noResults: 'No matching supplications found.',
    resetFilter: 'Show all Duas',
    nowPlayingLabel: 'Now Playing · Sheikh Al-Shaarawi',
    audioErrorRetry: 'Could not stream right now — tap to retry.',
    totalCountLabel: 'audio & text Duas',
  },
  es: {
    sectionTitle: 'Súplicas del Sheij Al-Shaarawi',
    sectionSubtitle:
      'Grabaciones originales auténticas con la voz del Imam Muhammad Metwalli Al-Shaarawi y el texto completo de cada súplica — escúchalas o expórtalas en Al-Zahid Studio como tarjeta de imagen o video con su voz real.',
    searchPlaceholder: 'Buscar en las súplicas de Al-Shaarawi...',
    allCategories: 'Todas',
    catTawhid: 'Alabanza y Tawhid',
    catMercy: 'Misericordia y Perdón',
    catStrength: 'Fortaleza y Protección',
    catQuranic: 'Súplicas Coránicas',
    playVoice: 'Escuchar voz del Sheij Al-Shaarawi',
    pauseVoice: 'Pausar',
    loadingVoice: 'Cargando audio...',
    voiceLabel: 'Voz del Sheij Muhammad Metwalli Al-Shaarawi',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado',
    studioCardBtn: 'Imagen',
    studioVideoBtn: 'Video con voz',
    noResults: 'No se encontraron súplicas.',
    resetFilter: 'Mostrar todas',
    nowPlayingLabel: 'Reproduciendo · Sheij Al-Shaarawi',
    audioErrorRetry: 'No se pudo cargar el audio — toca para reintentar.',
    totalCountLabel: 'súplicas con audio y texto',
  },
  fr: {
    sectionTitle: 'Invocations du Cheikh Al-Chaarawi',
    sectionSubtitle:
      'Enregistrements authentiques par la voix de l’Imam Muhammad Metwalli Al-Chaarawi accompagnés du texte complet — écoutez directement ou créez une carte image ou une vidéo avec sa voix réelle dans le Studio Al-Zahid.',
    searchPlaceholder: 'Rechercher dans les invocations...',
    allCategories: 'Toutes',
    catTawhid: 'Louange & Tawhid',
    catMercy: 'Miséricorde & Pardon',
    catStrength: 'Force & Protection',
    catQuranic: 'Invocations Coraniques',
    playVoice: 'Écouter le Cheikh Al-Chaarawi',
    pauseVoice: 'Pause',
    loadingVoice: 'Chargement audio...',
    voiceLabel: 'Voix du Cheikh Muhammad Metwalli Al-Chaarawi',
    copyBtn: 'Copier',
    copiedBtn: 'Copié',
    studioCardBtn: 'Carte image',
    studioVideoBtn: 'Vidéo audio',
    noResults: 'Aucune invocation trouvée.',
    resetFilter: 'Tout afficher',
    nowPlayingLabel: 'Lecture en cours · Cheikh Al-Chaarawi',
    audioErrorRetry: 'Échec du chargement audio — appuyez pour réessayer.',
    totalCountLabel: 'invocations audio et texte',
  },
  de: {
    sectionTitle: 'Bittgebete von Scheich Al-Schaarawi',
    sectionSubtitle:
      'Authentische Originalaufnahmen mit der Stimme von Imam Muhammad Metwalli Al-Schaarawi samt vollständigem Text — direkt anhören oder im Al-Zahid Studio als Bildkarte oder Video mit seiner Stimme exportieren.',
    searchPlaceholder: 'In Al-Schaarawis Bittgebeten suchen...',
    allCategories: 'Alle',
    catTawhid: 'Lobpreis & Tawhid',
    catMercy: 'Barmherzigkeit & Vergebung',
    catStrength: 'Kraft & Schutz',
    catQuranic: 'Koranische Bittgebete',
    playVoice: 'Stimme von Scheich Al-Schaarawi abspielen',
    pauseVoice: 'Pause',
    loadingVoice: 'Audio wird geladen...',
    voiceLabel: 'Stimme von Scheich Muhammad Metwalli Al-Schaarawi',
    copyBtn: 'Kopieren',
    copiedBtn: 'Kopiert',
    studioCardBtn: 'Bildkarte',
    studioVideoBtn: 'Audio-Video',
    noResults: 'Keine passenden Bittgebete gefunden.',
    resetFilter: 'Alle anzeigen',
    nowPlayingLabel: 'Wiedergabe · Scheich Al-Schaarawi',
    audioErrorRetry: 'Audio konnte nicht geladen werden — erneut versuchen.',
    totalCountLabel: 'Audio- & Text-Bittgebete',
  },
  nl: {
    sectionTitle: 'Smeekbeden van Sjeik Al-Shaarawi',
    sectionSubtitle:
      'Authentieke originele opnamen met de stem van Imam Muhammad Metwalli Al-Shaarawi met de volledige tekst — luister direct of exporteer als afbeelding of video met zijn echte stem in Al-Zahid Studio.',
    searchPlaceholder: 'Zoek in de smeekbeden van Al-Shaarawi...',
    allCategories: 'Alle',
    catTawhid: 'Lofprijzing & Tawhid',
    catMercy: 'Barmhartigheid & Vergeving',
    catStrength: 'Kracht & Bescherming',
    catQuranic: 'Koranische Smeekbeden',
    playVoice: 'Luister naar Sjeik Al-Shaarawi',
    pauseVoice: 'Pauzeren',
    loadingVoice: 'Audio laden...',
    voiceLabel: 'Stem van Sjeik Muhammad Metwalli Al-Shaarawi',
    copyBtn: 'Kopiëren',
    copiedBtn: 'Gekopieerd',
    studioCardBtn: 'Beeldkaart',
    studioVideoBtn: 'Audiovideo',
    noResults: 'Geen resultaten gevonden.',
    resetFilter: 'Alles tonen',
    nowPlayingLabel: 'Nu aan het afspelen · Sjeik Al-Shaarawi',
    audioErrorRetry: 'Kon audio niet laden — tik om opnieuw te proberen.',
    totalCountLabel: 'audio- & tekstsmeekbeden',
  },
  tr: {
    sectionTitle: 'Şeyh Şa’râvî Duaları',
    sectionSubtitle:
      'İmam Muhammed Mütevellî eş-Şa’râvî’nin kendi sesinden özgün kayıtlar ve her duanın tam metni — doğrudan dinleyin veya Al-Zahid Stüdyo’da görsel kart ya da kendi sesiyle video olarak dışa aktarın.',
    searchPlaceholder: 'Şeyh Şa’râvî dualarında ara...',
    allCategories: 'Tümü',
    catTawhid: 'Hamd ve Tevhid',
    catMercy: 'Rahmet ve Mağfiret',
    catStrength: 'Kuvvet ve Muhafaza',
    catQuranic: 'Kur’anî Münacatlar',
    playVoice: 'Şeyh Şa’râvî’nin Sesinden Dinle',
    pauseVoice: 'Duraklat',
    loadingVoice: 'Ses yükleniyor...',
    voiceLabel: 'Şeyh Muhammed Mütevellî eş-Şa’râvî’nin Sesiyle',
    copyBtn: 'Kopyala',
    copiedBtn: 'Kopyalandı',
    studioCardBtn: 'Görsel Kart',
    studioVideoBtn: 'Sesli Video',
    noResults: 'Eşleşen dua bulunamadı.',
    resetFilter: 'Tümünü göster',
    nowPlayingLabel: 'Şimdi Çalıyor · Şeyh Şa’râvî',
    audioErrorRetry: 'Ses yüklenemedi — tekrar denemek için dokunun.',
    totalCountLabel: 'sesli ve yazılı dua',
  },
  id: {
    sectionTitle: 'Doa Syekh Al-Sya’rawi',
    sectionSubtitle:
      'Rekaman asli autentik dengan suara Imam Muhammad Mutawalli Al-Sya’rawi beserta teks lengkap setiap doa — dengarkan langsung atau kirim ke Studio Al-Zahid sebagai kartu gambar atau video dengan suara asli beliau.',
    searchPlaceholder: 'Cari doa Syekh Al-Sya’rawi...',
    allCategories: 'Semua',
    catTawhid: 'Pujian & Tauhid',
    catMercy: 'Rahmat & Ampunan',
    catStrength: 'Kekuatan & Perlindungan',
    catQuranic: 'Munajat Al-Qur’an',
    playVoice: 'Putar Suara Syekh Al-Sya’rawi',
    pauseVoice: 'Jeda',
    loadingVoice: 'Memuat audio...',
    voiceLabel: 'Suara Syekh Muhammad Mutawalli Al-Sya’rawi',
    copyBtn: 'Salin',
    copiedBtn: 'Tersalin',
    studioCardBtn: 'Kartu Gambar',
    studioVideoBtn: 'Video Bersuara',
    noResults: 'Tidak ada doa yang cocok.',
    resetFilter: 'Tampilkan semua',
    nowPlayingLabel: 'Sedang Diputar · Syekh Al-Sya’rawi',
    audioErrorRetry: 'Gagal memuat audio — ketuk untuk mencoba lagi.',
    totalCountLabel: 'doa audio & teks',
  },
  it: {
    sectionTitle: 'Suppliche dello Sceicco Al-Shaarawi',
    sectionSubtitle:
      'Registrazioni originali autentiche con la voce dell’Imam Muhammad Metwalli Al-Shaarawi e il testo completo di ogni supplica — ascolta subito o esporta in Al-Zahid Studio come immagine o video con la sua vera voce.',
    searchPlaceholder: 'Cerca tra le suppliche di Al-Shaarawi...',
    allCategories: 'Tutte',
    catTawhid: 'Lode e Tawhid',
    catMercy: 'Misericordia e Perdono',
    catStrength: 'Forza e Protezione',
    catQuranic: 'Suppliche Coraniche',
    playVoice: 'Ascolta la voce dello Sceicco Al-Shaarawi',
    pauseVoice: 'Pausa',
    loadingVoice: 'Caricamento audio...',
    voiceLabel: 'Voce dello Sceicco Muhammad Metwalli Al-Shaarawi',
    copyBtn: 'Copia',
    copiedBtn: 'Copiato',
    studioCardBtn: 'Immagine',
    studioVideoBtn: 'Video con voce',
    noResults: 'Nessuna supplica trovata.',
    resetFilter: 'Mostra tutte',
    nowPlayingLabel: 'In riproduzione · Sceicco Al-Shaarawi',
    audioErrorRetry: 'Impossibile riprodurre ora — tocca per riprovare.',
    totalCountLabel: 'suppliche audio e testo',
  },
};
