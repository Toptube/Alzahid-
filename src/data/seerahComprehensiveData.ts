import {
  COMPANION_IDENTITY_CARDS,
  EXTRA_PROPHETIC_SHAMAIL,
  EXTRA_SEERAH_BIOGRAPHIES,
  type CompanionIdentityCard,
} from './seerahExtendedBiographies';

export { COMPANION_IDENTITY_CARDS, type CompanionIdentityCard };

export interface SeerahQuranRef {
  surah: number;
  ayah: number;
  endAyah?: number;
  textAr: string;
  refAr: string;
  refEn: string;
}

export interface ShamailChapter {
  id: string;
  category: 'physical' | 'character' | 'interactions';
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  evidenceAr: string;
  evidenceEn: string;
  sourceAr: string;
  sourceEn: string;
  quranRef?: SeerahQuranRef;
}

export interface GhazwahRecord {
  id: string;
  yearAr: string;
  yearEn: string;
  nameAr: string;
  nameEn: string;
  locationAr: string;
  locationEn: string;
  summaryAr: string;
  summaryEn: string;
  lessonsAr: string[];
  lessonsEn: string[];
  sourceAr: string;
  sourceEn: string;
  quranRef?: SeerahQuranRef;
}

export interface BiographyProfile {
  id: string;
  group: 'sahabah' | 'khulafa' | 'mothers';
  nameAr: string;
  nameEn: string;
  epithetAr: string;
  epithetEn: string;
  eraAr: string;
  eraEn: string;
  summaryAr: string;
  summaryEn: string;
  biographyAr: string;
  biographyEn: string;
  highlightsAr: string[];
  highlightsEn: string[];
  quoteOrVirtueAr: string;
  quoteOrVirtueEn: string;
  sourceAr: string;
  sourceEn: string;
}

/**
 * Authenticated from Imam al-Tirmidhi's "Al-Shama'il al-Muhammadiyyah" (officially taught at Al-Azhar)
 * and Sahih al-Bukhari & Sahih Muslim — 12 complete chapters.
 */
const BASE_PROPHETIC_SHAMAIL: ShamailChapter[] = [
  {
    id: 'shamail-01-face-radiance',
    category: 'physical',
    titleAr: 'باب ما جاء في خَلْق رسول الله ﷺ ووجهه الشريف',
    titleEn: 'Chapter on the Noble Appearance & Countenance of the Prophet ﷺ',
    summaryAr:
      'كان رسول الله ﷺ أحسن الناس وجهاً وأحسنهم خَلقاً، ليس بالطويل البائن ولا بالقصير، ربعة من القوم، أزهر اللون ليس بالأبيض الأمهق ولا بالآدم، عريض الصدر والمنكبين، سواء البطن والصدر، ضخم الكراديس، أشكل العينين أهدب الأشفار، كثّ اللحية. إذا سُرّ استنار وجهه الشريف حتى كأنه قطعة قمر يُعرف ذلك في وجهه، وكان وجهه مثل الشمس والقمر ومستديراً.',
    summaryEn:
      'The Messenger of Allah (peace be upon him) had the most balanced stature and radiant countenance — medium height, broad shoulders, luminous complexion, and whenever pleased, his face shone brightly like a piece of the full moon.',
    evidenceAr: 'قال البراء بن عازب رضي الله عنه: «كان النبي ﷺ مربوعاً بعيد ما بين المنكبين، له شعر يبلغ شحمة أذنيه، رأيته في حلة حمراء لم أرَ شيئاً قط أحسن منه» (الشمائل المحمدية ٣، وصحيح البخاري ٣٥٥١).',
    evidenceEn: 'Al-Bara ibn Azib narrated: "I never saw anything more handsome than him" (Al-Shama’il al-Muhammadiyyah 3; Sahih al-Bukhari 3551).',
    sourceAr: 'الشمائل المحمدية للإمام الترمذي (باب ما جاء في خلق رسول الله ﷺ) وصحيح البخاري',
    sourceEn: 'Al-Shama’il al-Muhammadiyyah (Imam al-Tirmidhi, Ch. 1) & Sahih al-Bukhari',
  },
  {
    id: 'shamail-02-seal-hair',
    category: 'physical',
    titleAr: 'باب ما جاء في خاتم النبوة وشعره وترجّله وشيبه ﷺ',
    titleEn: 'Chapter on the Seal of Prophethood, His Hair & Grooming ﷺ',
    summaryAr:
      'كان بين كتفي رسول الله ﷺ «خاتم النبوة» عند ناغض كتفه اليسرى كزرّ الحجلة أو كبيضة الحمامة يُشبه جسده. وكان شعره الشريف رجِلاً ليس بالجعد القطط ولا بالسبط، يضرب إلى شحمة أذنيه أو إلى منكبيه، وكان يحب التيمن في ترجله وتنعله وطهوره وشأنه كله، ويحب الطيب والنظافة حتى عُرف برائحته الزكية التي هي أطيب من المسك والعنبر، ولم يبلغ الشيب في رأسه ولحيته عند وفاته عشرين شعرة بيضاء.',
    summaryEn:
      'Between his shoulders rested the Seal of Prophethood. His wavy dark hair reached between his earlobes and shoulders; he loved cleanliness, fragrance, beginning from the right, and passed away with fewer than twenty white hairs.',
    evidenceAr: 'عن أنس بن مالك رضي الله عنه: «ما شممت عنبراً قط ولا مسكاً ولا شيئاً أطيب من ريح رسول الله ﷺ، ولا مسست شيئاً قط ديباجاً ولا حريراً ألين مساً من رسول الله ﷺ» (صحيح مسلم ٢٣٣٠، والشمائل المحمدية).',
    evidenceEn: 'Anas ibn Malik said: "I never smelled ambergris or musk sweeter than his fragrance, nor touched silk softer than his palm" (Sahih Muslim 2330).',
    sourceAr: 'الشمائل المحمدية للإمام الترمذي (أبواب خاتم النبوة والشعر والشيب) وصحيح مسلم',
    sourceEn: 'Al-Shama’il al-Muhammadiyyah (Ch. 2–6) & Sahih Muslim',
  },
  {
    id: 'shamail-03-smile-walk-speech',
    category: 'physical',
    titleAr: 'باب ما جاء في مشيته وتبسّمه وكلامه ﷺ',
    titleEn: 'Chapter on His Dignified Walk, Smile & Lucid Speech ﷺ',
    summaryAr:
      'كان ﷺ إذا مشى تَقلّع كأنما ينحطّ من صبب في همة ووقار، وإذا التفت التفت بجميع جسده إقبالاً على محدّثه. وكان أكثر الناس تبسماً في وجوه أصحابه وجلّ ضحكه التبسم. أما كلامه ﷺ فكان فصلاً واضحاً لا يسرد الحديث سرداً، بل يتكلم بكلام بيّن لو عدّه العادّ لأحصاه، يُعيد الكلمة المهمة ثلاثاً لتُفهم عنه، وأُوتي جوامع الكلم.',
    summaryEn:
      'He walked with brisk dignity, turned his whole body attentively toward anyone speaking to him, greeted companions with a warm smile, and spoke with clear, measured eloquence — repeating key statements three times so listeners grasped them completely.',
    evidenceAr: 'قال جرير بن عبد الله رضي الله عنه: «ما حجبني النبي ﷺ منذ أسلمت، ولا رآني إلا تبسّم في وجهي» (متفق عليه)، وعن عائشة: «كان يحدث حديثاً لو عدّه العادّ لأحصاه» (الشمائل ٢٢٣).',
    evidenceEn: 'Jarir said: "He never saw me except that he smiled" (Agreed Upon); Aishah said his speech was so clear one could count its words (Al-Shama’il 223).',
    sourceAr: 'الشمائل المحمدية للإمام الترمذي (أبواب المشي والضحك والكلام) والصحيحان',
    sourceEn: 'Al-Shama’il al-Muhammadiyyah & Sahihayn',
  },
  {
    id: 'shamail-04-worship-devotion',
    category: 'character',
    titleAr: 'باب ما جاء في عبادته ﷺ وقيامه وبكائه وخشيته',
    titleEn: 'Chapter on His Worship, Night Prayer & Devotion ﷺ',
    summaryAr:
      'كان رسول الله ﷺ أعبد الناس وأخشاهم لله؛ يقوم من الليل حتى تتفطر قدماه الشريفتان، فإذا قيل له: أتصنع هذا وقد غفر الله لك ما تقدم من ذنبك وما تأخر؟ قال: «أفلا أكون عبداً شكوراً». وكان إذا صلى سُمع لصدره أزيز كأزيز المرجل من البكاء خشيةً لله وشوقاً إليه، ويذكر الله على كل أحيانه، ويلجأ إلى الصلاة عند كل أمر جلل: «أرحنا بها يا بلال».',
    summaryEn:
      'He stood in night prayer until his feet swelled — saying “Should I not be a deeply grateful servant?” — wept softly in awe during prayer, remembered Allah in every state, and found deep solace in prayer.',
    evidenceAr: 'عن المغيرة بن شعبة رضي الله عنه: «قام النبي ﷺ حتى تورمت قدماه، فقيل له: قد غفر الله لك... قال: أفلا أكون عبداً شكوراً» (صحيح البخاري ٤٨٣٦، والشمائل ٢٥٣).',
    evidenceEn: 'Al-Mughirah ibn Shu’bah (Sahih al-Bukhari 4836; Al-Shama’il 253).',
    sourceAr: 'الشمائل المحمدية للإمام الترمذي (باب عبادة رسول الله ﷺ) وصحيح البخاري',
    sourceEn: 'Al-Shama’il al-Muhammadiyyah (Ch. 41) & Sahih al-Bukhari',
  },
  {
    id: 'shamail-05-simplicity-generosity',
    category: 'character',
    titleAr: 'باب ما جاء في عيشه وزهده وطعامه وكرمه ﷺ',
    titleEn: 'Chapter on His Simplicity, Eating Etiquette & Generosity ﷺ',
    summaryAr:
      'عاش ﷺ في أسمى درجات الزهد مع قدرته على الدنيا؛ كان يمرّ الهلال ثم الهلال ثم الهلال لا يُوقد في أبياته نار وإنما طعامهم الأسودان التمر والماء، وما عاب طعاماً قط: إن اشتهاه أكله وإن كرهه تركه. وكان أجود الناس بالخير لا يُسأل شيئاً قط فيقول «لا»، يعطي عطاء من لا يخشى الفقر، وكان في رمضان أجود بالخير من الريح المرسلة.',
    summaryEn:
      'He lived with remarkable simplicity — months passed without a cooking fire in his household — never criticized any food, and gave with boundless generosity, never saying “no” to anyone in need.',
    evidenceAr: 'عن أبي هريرة رضي الله عنه: «ما عاب النبي ﷺ طعاماً قط، إن اشتهاه أكله وإن كرهه تركه» (الشمائل ١٨٩، متفق عليه)، وعن جابر: «ما سُئل رسول الله ﷺ شيئاً قط فقال: لا» (متفق عليه).',
    evidenceEn: 'Abu Hurayrah & Jabir ibn Abdullah (Al-Shama’il 189; Sahihayn).',
    sourceAr: 'الشمائل المحمدية للإمام الترمذي (أبواب العيش والخبز والكرم) والصحيحان',
    sourceEn: 'Al-Shama’il al-Muhammadiyyah & Sahihayn',
  },
  {
    id: 'shamail-06-gentleness-mercy',
    category: 'character',
    titleAr: 'باب ما جاء في خُلقه ﷺ وحلمه وعفوه وشجاعته',
    titleEn: 'Chapter on His Character, Forbearance, Mercy & Courage ﷺ',
    summaryAr:
      'سُئلت أم المؤمنين عائشة رضي الله عنها عن خُلقه ﷺ فقالت: «كان خُلقه القرآن». لم يكن فاحشاً ولا متفحشاً ولا صخّاباً في الأسواق، ولا يجزي بالسيئة السيئة ولكن يعفو ويصفح، وما خُيّر بين أمرين إلا اختار أيسرهما ما لم يكن إثماً، وما انتقم لنفسه قط إلا أن تُنتهك حرمة الله. وكان مع رحمته أشجع الناس قلباً؛ قال علي رضي الله عنه: «كنا إذا حمي البأس اتقينا برسول الله ﷺ فما يكون أحد أقرب إلى العدو منه».',
    summaryEn:
      'Lady Aishah summarized his character as “the living Quran.” Gentle, forgiving, never avenging himself personally, always choosing ease within what is lawful — yet paired with unmatched courage whenever the community faced danger.',
    evidenceAr: 'قوله تعالى: ﴿وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ﴾، وقول عائشة في صحيح مسلم (٧٤٦): «فإن خُلق نبي الله ﷺ كان القرآن»، والشمائل المحمدية (باب خلق رسول الله ﷺ).',
    evidenceEn: 'Quran (68:4) & Lady Aishah in Sahih Muslim (746) & Al-Shama’il.',
    sourceAr: 'القرآن الكريم، الشمائل المحمدية للإمام الترمذي (باب الخلق)، وصحيح مسلم',
    sourceEn: 'Noble Quran, Al-Shama’il al-Muhammadiyyah & Sahih Muslim',
    quranRef: {
      surah: 68,
      ayah: 4,
      textAr: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ',
      refAr: 'سورة القلم · الآية ٤',
      refEn: 'Surah Al-Qalam · 68:4',
    },
  },
  {
    id: 'shamail-07-humility-service',
    category: 'interactions',
    titleAr: 'باب ما جاء في تواضعه ﷺ في بيته ومع خدمه والضعفاء',
    titleEn: 'Chapter on His Humility at Home & Care for the Vulnerable ﷺ',
    summaryAr:
      'كان ﷺ أشد الناس تواضعاً وهو سيد ولد آدم؛ يكون في مهنة أهله يخصف نعله ويرقع ثوبه ويحلب شاته ويخدم نفسه، ويأكل مع الخادم ويجيب دعوة الفقير والعبد ولو على كراع، ويعود المريض ويشهد الجنازة، وتمشي معه الأمة الصغيرة في شوارع المدينة ليقضي لها حاجتها. خدمه أنس بن مالك عشر سنين فما قال له «أفّ» قط ولا عاتبه على شيء.',
    summaryEn:
      'At home he mended his own sandals and clothes, assisted his family, visited the sick, accepted invitations from the poor, walked across Madinah to help a young servant girl, and never once rebuked his attendant Anas over ten years.',
    evidenceAr: 'عن أنس رضي الله عنه: «خدمت النبي ﷺ عشر سنين فما قال لي أفّ قط، ولا لم صنعت كذا، ولا ألا صنعت كذا» (الشمائل ٣٤٤، متفق عليه).',
    evidenceEn: 'Anas ibn Malik (Al-Shama’il 344; Sahih al-Bukhari & Sahih Muslim).',
    sourceAr: 'الشمائل المحمدية للإمام الترمذي (باب التواضع) وصحيح البخاري (٦٠٣٨) ومسلم (٢٣٠٩)',
    sourceEn: 'Al-Shama’il al-Muhammadiyyah (Ch. 46) & Sahihayn',
  },
  {
    id: 'shamail-08-family-companions',
    category: 'interactions',
    titleAr: 'باب ما جاء في عشرته ﷺ لأهله وأحفاده وأصحابه وجيرانه',
    titleEn: 'Chapter on His Tenderness With Family, Children & Companions ﷺ',
    summaryAr:
      'كان ﷺ خير الناس لأهله؛ يستمع لزوجاته ويداعبهن ويسابق عائشة ويشاور أم سلمة في أخطر المواقف، ويُقبّل الحسن والحسين ويحملهما على عاتقه، ويُطيل السجود إذا ارتحله حفيده الصغير حتى ينزل، ويمسح على رؤوس الصبيان ويسلّم عليهم إذا مرّ بهم. وكان يُقبل على كل جليس بوجهه وحديثه حتى يظن كل واحد من أصحابه أنه أحبّ الناس إلى رسول الله ﷺ، وأوصى بالجار والرحم والرفق حتى بالحيوان.',
    summaryEn:
      'He raced playfully with Aishah, sought Umm Salamah’s counsel in decisive moments, kissed and carried his grandchildren, paused in prostration so a child would not be disturbed, greeted children warmly, and gave every companion such genuine presence that each felt most beloved to him.',
    evidenceAr: 'قوله ﷺ: «خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ وَأَنَا خَيْرُكُمْ لِأَهْلِي» (سنن الترمذي ٣٨٩٥ — صحيح)، والشمائل المحمدية (باب ما جاء في عشرة رسول الله ﷺ).',
    evidenceEn: '"The best of you are those who are best to their families, and I am the best of you to my family" (At-Tirmidhi 3895).',
    sourceAr: 'الشمائل المحمدية للإمام الترمذي وسنن الترمذي وصحيح البخاري ومسلم',
    sourceEn: 'Al-Shama’il al-Muhammadiyyah, Sunan at-Tirmidhi & Sahihayn',
  },
];

export const PROPHETIC_SHAMAIL: ShamailChapter[] = [
  ...BASE_PROPHETIC_SHAMAIL,
  ...EXTRA_PROPHETIC_SHAMAIL.map((ch) =>
    ch.id === 'shamail-11-mercy-children-creation'
      ? {
          ...ch,
          quranRef: {
            surah: 21,
            ayah: 107,
            textAr: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
            refAr: 'سورة الأنبياء · الآية ١٠٧',
            refEn: 'Surah Al-Anbiya · 21:107',
          },
        }
      : ch
  ),
  {
    id: 'shamail-13-love-of-prophet-shifa',
    category: 'character',
    titleAr: 'باب في حبّ رسول الله ﷺ وعلاماته وحقوقه (من كتاب «الشفا» للقاضي عياض)',
    titleEn: 'Loving the Prophet ﷺ, True Signs of Love & His Rights (From Qadi Iyad’s Al-Shifa)',
    summaryAr:
      'أوضح القاضي عياض في «الشفا بتعريف حقوق المصطفى» أن محبّة رسول الله ﷺ فوق النفس والوالد والولد أصلٌ من أصول الإيمان، وأن لها أربع علامات صادقة: اتباع هديه وسنّته، الإكثار من ذكره والصلاة والسلام عليه، محبّة القرآن وآل بيته وأصحابه، والشوق إلى لقائه ومرافقته في الجنة. فمن أراد أن يتذوّق حلاوة الإيمان فليتعرّف على شمائله ورحمته بأمّته.',
    summaryEn:
      'In “Al-Shifa,” Qadi Iyad explains that loving the Prophet ﷺ is a foundation of faith proven through four living signs: emulating his Sunnah and ethics, sending abundant Salawat upon him, loving the Quran and his household/Companions, and longing to meet him.',
    evidenceAr:
      'قوله ﷺ: «لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ» (صحيح البخاري ١٥ ومسلم ٤٤)، وقوله تعالى: ﴿قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ﴾.',
    evidenceEn:
      '“None of you truly believes until I am more beloved to him than his father, child, and all humanity” (Sahih al-Bukhari 15 & Sahih Muslim 44).',
    sourceAr: 'الشفا بتعريف حقوق المصطفى للقاضي عياض · صحيح البخاري ومسلم',
    sourceEn: 'Al-Shifa by Qadi Iyad · Sahih al-Bukhari & Sahih Muslim',
    quranRef: {
      surah: 3,
      ayah: 31,
      textAr: 'قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ',
      refAr: 'سورة آل عمران · الآية ٣١',
      refEn: 'Surah Aal-Imran · 3:31',
    },
  },
  {
    id: 'shamail-14-nadrat-naim-loyalty-forgiveness',
    category: 'interactions',
    titleAr: 'باب الوفاء وجبر الخواطر والعفو عند المقدرة (من موسوعة «نضرة النعيم»)',
    titleEn: 'Loyalty, Mending Hearts & Forgiving from Strength (From Nadrat al-Na’im)',
    summaryAr:
      'تُوثّق موسوعة «نضرة النعيم في مكارم أخلاق الرسول الكريم ﷺ» (١٢ مجلداً) أرقى طباعه الاجتماعية: الوفاء الدائم الذي ظلّ به يُكرم صديقات السيدة خديجة بعد وفاتها بسنين، وجبر خواطر الصغير والضعيف والغريب، والعفو الملكي العظيم يوم فتح مكة حين قال لمن آذوه وأخرجوه: «اذهبوا فأنتم الطلقاء»، فدخل الناس في دين الله أفواجاً بمكارم أخلاقه قبل أي شيء.',
    summaryEn:
      'The 12-volume encyclopedia “Nadrat al-Na’im” documents the Prophet’s ﷺ highest social graces: enduring loyalty honoring Lady Khadijah’s friends years after her passing, comforting the vulnerable, and his historic amnesty upon entering Makkah: “Go, for you are free.”',
    evidenceAr:
      'عن عائشة رضي الله عنها: «كان النبي ﷺ إذا ذبح الشاة يقول: أرسلوا بها إلى أصدقاء خديجة» (صحيح مسلم ٢٤٣٥)، وقوله تعالى: ﴿ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ﴾.',
    evidenceEn:
      'Lady Aishah narrated that whenever the Prophet ﷺ slaughtered a sheep, he would say: “Send some of it to the friends of Khadijah” (Sahih Muslim 2435).',
    sourceAr: 'موسوعة نضرة النعيم في مكارم أخلاق الرسول الكريم ﷺ · صحيح مسلم',
    sourceEn: 'Nadrat al-Na’im Encyclopedia of Prophetic Ethics · Sahih Muslim',
    quranRef: {
      surah: 41,
      ayah: 34,
      textAr: 'ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ',
      refAr: 'سورة فصلت · الآية ٣٤',
      refEn: 'Surah Fussilat · 41:34',
    },
  },
  {
    id: 'shamail-15-zad-maad-daily-rhythm',
    category: 'character',
    titleAr: 'باب هدي النبي ﷺ في يومه وليلته وأذكاره (من «زاد المعاد» لابن القيّم)',
    titleEn: 'The Prophet’s ﷺ Daily Rhythm, Devotions & Balance (From Zad al-Ma’ad)',
    summaryAr:
      'رسم الإمام ابن القيّم في «زاد المعاد في هدي خير العباد» صورةً متكاملةً ليوم النبي ﷺ: يبدأ بالسواك وذكر الاستيقاظ وصلاة الفجر والجلوس للذكر حتى الشروق، ثم قضاء حوائج الناس وتعليم الأمة والشورى، مع عناية بالنظافة والجمال وخدمة أهله في بيته، وإكرام الضيف وعيادة المريض، وختم الليل بالوتر والذكر؛ توازنٌ كاملٌ بين الروح والعمل والأسرة.',
    summaryEn:
      'In “Zad al-Ma’ad,” Ibn al-Qayyim traces the Prophet’s ﷺ harmonious daily rhythm: waking with gratitude and Siwak, Dawn prayer and quiet Dhikr, serving the community with wisdom, caring tenderly for family at home, visiting the sick, and closing the night in serene Witr prayer.',
    evidenceAr:
      'قوله تعالى: ﴿لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ﴾، وقوله ﷺ: «أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ» (متفق عليه).',
    evidenceEn:
      '“The most beloved deeds to Allah are those done consistently, even if small” (Sahih al-Bukhari & Sahih Muslim).',
    sourceAr: 'زاد المعاد في هدي خير العباد ﷺ (ج ١) — الإمام ابن القيّم · الصحيحان',
    sourceEn: 'Zad al-Ma’ad (Vol. 1) — Imam Ibn al-Qayyim · Sahihayn',
    quranRef: {
      surah: 33,
      ayah: 21,
      textAr: 'لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ لِّمَن كَانَ يَرْجُو اللَّهَ وَالْيَوْمَ الْآخِرَ وَذَكَرَ اللَّهَ كَثِيرًا',
      refAr: 'سورة الأحزاب · الآية ٢١',
      refEn: 'Surah Al-Ahzab · 33:21',
    },
  },
  {
    id: 'shamail-16-salawat-intercession',
    category: 'interactions',
    titleAr: 'باب رحمته ﷺ بأمّته وشفاعته وفضل الصلاة والسلام عليه',
    titleEn: 'His Deep Compassion for His Ummah, Intercession & Sending Salawat ﷺ',
    summaryAr:
      'بلغت رحمته ﷺ بأمّته مبلغاً أبكى قلوب العارفين؛ فقد رفع يديه وبكى وقال: «اللهم أمّتي أمّتي»، وادّخر دعوته المستجابة شفاعةً لأمّته يوم القيامة، واشتاق إلينا فقال: «وددتُ أنا قد رأينا إخواننا — الذين آمنوا بي ولم يروني». وأكرم ما نقابل به هذه الرحمة الإكثار من الصلاة والسلام عليه واتباع هديه ونشر أخلاقه.',
    summaryEn:
      'His compassion for his Ummah moved hearts across centuries: he wept praying “O Allah, my Ummah, my Ummah,” saved his answered supplication for intercession on Judgment Day, and longed for believers who love him without having seen him. Our finest response is abundant Salawat and living his mercy.',
    evidenceAr:
      'قوله ﷺ: «مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا» (صحيح مسلم ٤٠٨)، وقوله تعالى: ﴿بِالْمُؤْمِنِينَ رَءُوفٌ رَّحِيمٌ﴾.',
    evidenceEn:
      '“Whoever sends one blessing upon me, Allah sends ten blessings upon him” (Sahih Muslim 408).',
    sourceAr: 'صحيح مسلم · الشفا للقاضي عياض · نضرة النعيم',
    sourceEn: 'Sahih Muslim · Al-Shifa by Qadi Iyad · Nadrat al-Na’im',
    quranRef: {
      surah: 9,
      ayah: 128,
      textAr: 'لَقَدْ جَاءَكُمْ رَسُولٌ مِّنْ أَنفُسِكُمْ عَزِيزٌ عَلَيْهِ مَا عَنِتُّمْ حَرِيصٌ عَلَيْكُم بِالْمُؤْمِنِينَ رَءُوفٌ رَّحِيمٌ',
      refAr: 'سورة التوبة · الآية ١٢٨',
      refEn: 'Surah At-Tawbah · 9:128',
    },
  },
];

export const PROPHETIC_GHAZAWAT: GhazwahRecord[] = [
  {
    id: 'ghazwah-badr',
    yearAr: '١٧ رمضان · ٢ هـ',
    yearEn: '17 Ramadan, 2 AH',
    nameAr: 'غزوة بدر الكبرى (يوم الفرقان)',
    nameEn: 'The Great Battle of Badr',
    locationAr: 'آبار بدر — بين مكة والمدينة',
    locationEn: 'Wells of Badr',
    summaryAr:
      'أول لقاء فاصل في تاريخ الإسلام؛ خرج المسلمون في نحو ٣١٣ رجلاً فواجهوا قريشاً في نحو ألف مقاتل. استشار النبي ﷺ المهاجرين والأنصار، ونزل على مشورة الحباب بن المنذر في اختيار موقع الماء، وبات ﷺ يناجي ربه حتى نزل النصر المؤزّر وتأييد الملائكة.',
    summaryEn:
      'The decisive first encounter where 313 believers stood firm through consultation, discipline, and heartfelt prayer, receiving divine victory.',
    lessonsAr: [
      'الشورى النبوية والأخذ برأي أهل الخبرة في التخطيط.',
      'أن النصر بالصدق والإخلاص والتوكل على الله لا بمجرد الكثرة.',
      'معاملة الأسرى بالرحمة وجعل فداء بعضهم تعليم أبناء المدينة القراءة والكتابة.',
    ],
    lessonsEn: [
      'Prophetic consultation and valuing expert strategic advice.',
      'Sincere reliance on Allah outweighs numerical superiority.',
      'Humane treatment of captives — ransoming literate captives by teaching children to read and write.',
    ],
    sourceAr: 'سورة الأنفال، وصحيح البخاري (كتاب المغازي)، وسيرة ابن هشام',
    sourceEn: 'Surah Al-Anfal, Sahih al-Bukhari (Book of Expeditions), Sirah Ibn Hisham',
    quranRef: {
      surah: 8,
      ayah: 9,
      textAr: 'إِذْ تَسْتَغِيثُونَ رَبَّكُمْ فَاسْتَجَابَ لَكُمْ أَنِّي مُمِدُّكُم بِأَلْفٍ مِّنَ الْمَلَائِكَةِ مُرْدِفِينَ',
      refAr: 'سورة الأنفال · الآية ٩',
      refEn: 'Surah Al-Anfal · 8:9',
    },
  },
  {
    id: 'ghazwah-uhud',
    yearAr: 'شوال · ٣ هـ',
    yearEn: 'Shawwal, 3 AH',
    nameAr: 'غزوة أُحُد',
    nameEn: 'Battle of Uhud',
    locationAr: 'جبل أُحُد — شمال المدينة المنورة',
    locationEn: 'Mount Uhud, North of Madinah',
    summaryAr:
      'انطلق النصر للمسلمين في أول المعركة حتى خالف أكثر الرماة أمر النبي ﷺ ونزلوا عن الجبل، فالتفّت خيل قريش وجُرح النبي ﷺ واستُشهد سبعون من خيرة الصحابة على رأسهم سيد الشهداء حمزة بن عبد المطلب ومصعب بن عمير رضي الله عنهما.',
    summaryEn:
      'Initial triumph turned into a severe test when archers left their post, teaching the timeless lesson of discipline, steadfastness, and mercy in leadership.',
    lessonsAr: [
      'طاعة القيادة والالتزام بالثغور أساس حفظ الجماعة.',
      'الرفق النبوي مع المخطئين: ﴿فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ﴾.',
      'استعادة التوازن سريعاً في غزوة حمراء الأسد في اليوم التالي.',
    ],
    lessonsEn: [
      'Steadfast obedience to assigned duties safeguards the community.',
      'Compassionate leadership when guiding people after a setback.',
    ],
    sourceAr: 'سورة آل عمران (١٢١-١٧٥) وصحيح البخاري (كتاب المغازي)',
    sourceEn: 'Surah Aal-E-Imran (3:121-175) & Sahih al-Bukhari',
    quranRef: {
      surah: 3,
      ayah: 159,
      textAr: 'فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ ۖ وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ',
      refAr: 'سورة آل عمران · الآية ١٥٩',
      refEn: 'Surah Aal-E-Imran · 3:159',
    },
  },
  {
    id: 'ghazwah-khandaq',
    yearAr: 'شوال · ٥ هـ',
    yearEn: 'Shawwal, 5 AH',
    nameAr: 'غزوة الخندق (الأحزاب)',
    nameEn: 'Battle of the Trench (Al-Ahzab)',
    locationAr: 'المدينة المنورة',
    locationEn: 'Madinah',
    summaryAr:
      'تحزّبت قبائل العرب في عشرة آلاف مقاتل لاستئصال المدينة؛ فأشار سلمان الفارسي بحفر الخندق شمال المدينة وشارك النبي ﷺ بنفسه في الحفر وهو يربط الحجر على بطنه من الجوع، وبشّر أصحابه بفتح الشام وفارس واليمن، ثم أرسل الله ريحاً فرّقت الأحزاب وردّهم خائبين.',
    summaryEn:
      'Ten thousand allied forces besieged Madinah; adopting Salman al-Farisi’s defensive trench, the Prophet labored shoulder to shoulder with his companions until Allah dispersed the coalition.',
    lessonsAr: [
      'الاستفادة من الأفكار المبتكرة والخبرات النافعة من كل ثقافة.',
      'مشاركة القائد لأصحابه في المشقة وزرع الأمل في أشد لحظات الحصار.',
    ],
    lessonsEn: [
      'Embracing creative defensive ideas regardless of origin.',
      'Servant leadership that inspires hope during intense hardship.',
    ],
    sourceAr: 'سورة الأحزاب وصحيح البخاري (٤١٠١)',
    sourceEn: 'Surah Al-Ahzab & Sahih al-Bukhari (4101)',
    quranRef: {
      surah: 33,
      ayah: 9,
      textAr: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا نِعْمَةَ اللَّهِ عَلَيْكُمْ إِذْ جَاءَتْكُمْ جُنُودٌ فَأَرْسَلْنَا عَلَيْهِمْ رِيحًا وَجُنُودًا لَّمْ تَرَوْهَا',
      refAr: 'سورة الأحزاب · الآية ٩',
      refEn: 'Surah Al-Ahzab · 33:9',
    },
  },
  {
    id: 'ghazwah-hudaybiyah',
    yearAr: 'ذو القعدة · ٦ هـ',
    yearEn: 'Dhul-Qa’dah, 6 AH',
    nameAr: 'صلح الحديبية (الفتح المبين)',
    nameEn: 'Treaty of Al-Hudaybiyah',
    locationAr: 'الحديبية — قرب مكة المكرمة',
    locationEn: 'Al-Hudaybiyah, near Makkah',
    summaryAr:
      'خرج النبي ﷺ معتمراً مع ١٤٠٠ من أصحابه، فعقد مع قريش هدنة عشر سنين رغم ظاهر شروطها الصعبة، فسمّاها القرآن ﴿فَتْحًا مُّبِينًا﴾؛ إذ عمّ الأمان فدخل في الإسلام خلال عامين أضعاف من دخلوا فيه طوال ثمانية عشر عاماً.',
    summaryEn:
      'A visionary ten-year peace accord named a "Clear Victory" in the Quran, creating peaceful openness through which Islam flourished across Arabia.',
    lessonsAr: [
      'السلم الاستراتيجي وبُعد النظر يفتحان للرسالة ما لا يفتحه الصدام.',
      'الحكمة في استشارة أم المؤمنين أم سلمة رضي الله عنها في أخطر المواقف.',
    ],
    lessonsEn: [
      'Farsighted peacebuilding opens hearts far wider than conflict.',
      'Valuing the wise counsel of Umm Salamah (may Allah be pleased with her).',
    ],
    sourceAr: 'سورة الفتح وصحيح البخاري (٢٧٣١)',
    sourceEn: 'Surah Al-Fath & Sahih al-Bukhari (2731)',
    quranRef: {
      surah: 48,
      ayah: 1,
      textAr: 'إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا',
      refAr: 'سورة الفتح · الآية ١',
      refEn: 'Surah Al-Fath · 48:1',
    },
  },
  {
    id: 'ghazwah-khaybar',
    yearAr: 'محرم · ٧ هـ',
    yearEn: 'Muharram, 7 AH',
    nameAr: 'غزوة خيبر',
    nameEn: 'Expedition of Khaybar',
    locationAr: 'حصون خيبر — شمال المدينة',
    locationEn: 'Khaybar Oasis',
    summaryAr:
      'أنهت الغزوة بؤرة التحريض التي حشدت الأحزاب ضد المدينة؛ وفيها أعطى النبي ﷺ الراية لعلي بن أبي طالب رضي الله عنه ففتح الله على يديه الحصون، ثم أقرّ النبي ﷺ أهل خيبر على زراعة أراضيهم بشطر ما يخرج منها في نظام مزارعة عادل.',
    summaryEn:
      'Secured Madinah’s northern flank under the banner handed to Ali ibn Abi Talib, followed by an equitable agricultural covenant.',
    lessonsAr: [
      'إعطاء كل ذي كفاءة مكانه المستحق.',
      'العدل الاقتصادي والوفاء بالعهود بعد النصر.',
    ],
    lessonsEn: [
      'Entrusting leadership to those proven in faith and courage.',
      'Post-victory economic fairness and honoring agreements.',
    ],
    sourceAr: 'صحيح البخاري (٤٢٠٩) وصحيح مسلم (٢٤٠٦)',
    sourceEn: 'Sahih al-Bukhari (4209) & Sahih Muslim (2406)',
  },
  {
    id: 'ghazwah-fath-makkah',
    yearAr: '٢٠ رمضان · ٨ هـ',
    yearEn: '20 Ramadan, 8 AH',
    nameAr: 'فتح مكة الأعظم (يوم المرحمة)',
    nameEn: 'The Peaceful Conquest of Makkah',
    locationAr: 'مكة المكرمة',
    locationEn: 'Makkah al-Mukarramah',
    summaryAr:
      'دخل النبي ﷺ مكة في عشرة آلاف مقاتل مطأطئ الرأس تواضعاً لله حتى كادت ذؤابة لحيته تمسّ رحله، وحطّم الأصنام حول الكعبة وهو يتلو ﴿وَقُلْ جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ﴾، ثم أعلن العفو التاريخي العام عن أهل مكة: «اذهبوا فأنتم الطلقاء».',
    summaryEn:
      'Entering Makkah bowed in humility with 10,000 believers, the Prophet cleared the Ka’bah of idols and declared a historic general amnesty: "Go, for you are free."',
    lessonsAr: [
      'العفو عند المقدرة أسمى صور الانتصار الأخلاقي.',
      'التواضع والانكسار لله عند ذروة التمكين والفتح.',
    ],
    lessonsEn: [
      'Forgiveness from a position of strength is the highest moral victory.',
      'Profound humility before Allah at the summit of success.',
    ],
    sourceAr: 'صحيح البخاري (٤٢٨٧) وسيرة ابن هشام',
    sourceEn: 'Sahih al-Bukhari (4287) & Sirah Ibn Hisham',
    quranRef: {
      surah: 17,
      ayah: 81,
      textAr: 'وَقُلْ جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ ۚ إِنَّ الْبَاطِلَ كَانَ زَهُوقًا',
      refAr: 'سورة الإسراء · الآية ٨١',
      refEn: 'Surah Al-Isra · 17:81',
    },
  },
  {
    id: 'ghazwah-hunayn-tabuk',
    yearAr: '٨ – ٩ هـ',
    yearEn: '8 – 9 AH',
    nameAr: 'غزوة حنين وغزوة تبوك (جيش العسرة)',
    nameEn: 'Hunayn & The Expedition of Tabuk',
    locationAr: 'وادي حنين وتبوك (شمال الجزيرة)',
    locationEn: 'Hunayn Valley & Tabuk',
    summaryAr:
      'في حنين ثبت النبي ﷺ وسط الميدان فنادى الأنصار وقلب الله الهزيمة نصراً، وعلّم الأمة ألا تغترّ بكثرتها. وفي تبوك قطع المسلمون مئات الكيلومترات في شدة الحر والعسرة، وتنافس أبو بكر وعمر وعثمان في البذل، فأمّن الله حدود الجزيرة بلا قتال وأقبلت وفود العرب تدخل في دين الله أفواجاً.',
    summaryEn:
      'Hunayn taught reliance on Allah over numbers, while Tabuk demonstrated unmatched generosity and steadfastness in intense heat, securing Arabia peacefully.',
    lessonsAr: [
      'عدم الاغترار بالأسباب مع إحسان الأخذ بها.',
      'الإنفاق في أوقات الشدة والعسرة يرفع الدرجات.',
    ],
    lessonsEn: [
      'Never let abundance breed complacency.',
      'Generosity during times of scarcity carries immense spiritual rank.',
    ],
    sourceAr: 'سورة التوبة (٢٥، ١١٧) وصحيح البخاري (٤٣١٥، ٤٤١٦)',
    sourceEn: 'Surah At-Tawbah (9:25, 117) & Sahih al-Bukhari',
    quranRef: {
      surah: 9,
      ayah: 25,
      textAr: 'لَقَدْ نَصَرَكُمُ اللَّهُ فِي مَوَاطِنَ كَثِيرَةٍ ۙ وَيَوْمَ حُنَيْنٍ',
      refAr: 'سورة التوبة · الآية ٢٥',
      refEn: 'Surah At-Tawbah · 9:25',
    },
  },
];

const BASE_SEERAH_BIOGRAPHIES: BiographyProfile[] = [
  // ========================
  // 1. الخلفاء الراشدون (Khulafa — also accessible cleanly!)
  // ========================
  {
    id: 'abu-bakr',
    group: 'khulafa',
    nameAr: 'أبو بكر الصديق رضي الله عنه',
    nameEn: 'Abu Bakr as-Siddiq',
    epithetAr: 'أول الخلفاء الراشدين وصاحب الغار',
    epithetEn: 'First Rightly-Guided Caliph & Companion of the Cave',
    eraAr: 'خلافة ١١ – ١٣ هـ',
    eraEn: 'Caliphate 11 – 13 AH',
    summaryAr: 'أول من آمن من الرجال، ورفيق الهجرة في الغار، وحافظ وحدة الأمة وجامع القرآن الكريم في مصحف واحد.',
    summaryEn: 'First adult man to embrace Islam, companion in the Cave of Thawr, unifier of the Ummah, and compiler of the Quran.',
    biographyAr:
      'عبد الله بن أبي قحافة التيمي، أحب الرجال إلى رسول الله ﷺ وأقربهم إليه. أنفق ماله كله في نصرة الإسلام وعتق المستضعفين كبلال بن رباح. ثبت يوم وفاة النبي ﷺ بكلمته الخالدة: «من كان يعبد محمداً فإن محمداً قد مات، ومن كان يعبد الله فإن الله حي لا يموت». تولى الخلافة عام ١١ هـ، فأنفذ جيش أسامة، وحفظ وحدة الأمة في حروب الردة، وأمر بجمع القرآن الكريم بمشورة عمر بن الخطاب رضي الله عنهما.',
    biographyEn:
      'Abdullah ibn Abi Quhafah, the closest companion of the Prophet. He freed oppressed believers including Bilal, steadied the community upon the Prophet’s passing, preserved unity, and commissioned the first unified compilation of the Quran.',
    highlightsAr: [
      'أعتق سبعة من المستضعفين المعذبين في الله بمكة على رأسهم بلال.',
      'أمر زيد بن ثابت بجمع القرآن الكريم في صحف موثّقة.',
      'وضع أول دستور أخلاقي للجيوش في الإسلام: لا تقتلوا شيخاً ولا طفلاً ولا امرأة ولا تقطعوا شجراً مثمراً.',
    ],
    highlightsEn: [
      'Ransomed and freed persecuted believers in Makkah including Bilal.',
      'Commissioned Zayd ibn Thabit to compile the Noble Quran.',
      'Established historic ethical rules of warfare protecting civilians, elders, children, and trees.',
    ],
    quoteOrVirtueAr: 'قال ﷺ: «لو كنت متخذاً من أمتي خليلاً لاتخذت أبا بكر» (صحيح البخاري ٣٦٥٦).',
    quoteOrVirtueEn: 'The Prophet said: "Were I to take a closest friend from my Ummah, it would be Abu Bakr" (Sahih al-Bukhari).',
    sourceAr: 'صحيح البخاري (كتاب فضائل الصحابة) وتاريخ الخلفاء للسيوطي',
    sourceEn: 'Sahih al-Bukhari & Tarikh al-Khulafa',
  },
  {
    id: 'umar-ibn-khattab',
    group: 'khulafa',
    nameAr: 'عمر بن الخطاب رضي الله عنه',
    nameEn: 'Umar ibn al-Khattab',
    epithetAr: 'الفاروق وثاني الخلفاء الراشدين',
    epithetEn: 'Al-Faruq — Second Rightly-Guided Caliph',
    eraAr: 'خلافة ١٣ – ٢٣ هـ',
    eraEn: 'Caliphate 13 – 23 AH',
    summaryAr: 'أعزّ الله به الإسلام، ومؤسس الدواوين والتقويم الهجري، وصاحب العهدة العمرية في القدس ومضرب المثل في العدل.',
    summaryEn: 'Strengthened Islam, founded public administration and the Hijri calendar, and authored the Charter of Jerusalem.',
    biographyAr:
      'أبو حفص عمر بن الخطاب العدوي، فرّق الله بإسلامه بين الحق والباطل فسمّاه النبي ﷺ الفاروق. شهد المشاهد كلها مع رسول الله ﷺ، وتولى الخلافة عشر سنوات حافلة بالعدل والعمران؛ ففُتحت في عهده الشام ومصر وفارس والقدس التي دخلها متواضعاً وكتب لأهلها العهدة العمرية في حفظ الكنائس والأرواح. أنشأ بيت المال، وديوان الجند، والتقويم الهجري، وخصص رواتب للأرامل والأطفال والعجزة من المسلمين وغير المسلمين.',
    biographyEn:
      'Titled Al-Faruq for distinguishing truth from falsehood. During his ten-year caliphate, he established public treasuries, the Hijri calendar, stipends for the needy across all faiths, and entered Jerusalem humbly granting the Covenant of Umar.',
    highlightsAr: [
      'أرسى مبدأ المساءلة العادلة والرقابة الليلية على أحوال الرعية.',
      'أقرّ العهدة العمرية في بيت المقدس لضمان حرية العبادة والأمان.',
      'أسس التقويم الهجري والدواوين والقضاء المستقل.',
    ],
    highlightsEn: [
      'Personally patrolled Madinah at night to ensure no family went hungry.',
      'Authored the Covenant of Umar safeguarding churches and citizens in Jerusalem.',
      'Instituted the Hijri calendar and independent judicial administration.',
    ],
    quoteOrVirtueAr: '«متى استعبدتم الناس وقد ولدتهم أمهاتهم أحراراً؟».',
    quoteOrVirtueEn: '"Since when have you enslaved people when their mothers bore them free?"',
    sourceAr: 'صحيح البخاري (٣٦٨٥) وعبقرية عمر وتاريخ الطبري',
    sourceEn: 'Sahih al-Bukhari (3685) & Tarikh al-Tabari',
  },
  {
    id: 'uthman-ibn-affan',
    group: 'khulafa',
    nameAr: 'عثمان بن عفان رضي الله عنه',
    nameEn: 'Uthman ibn Affan',
    epithetAr: 'ذو النورين وثالث الخلفاء الراشدين',
    epithetEn: 'Dhun-Nurayn — Third Rightly-Guided Caliph',
    eraAr: 'خلافة ٢٣ – ٣٥ هـ',
    eraEn: 'Caliphate 23 – 35 AH',
    summaryAr: 'استحت منه الملائكة، وجهّز جيش العسرة واشترى بئر رومة للمسلمين، وجمع الأمة على المصحف الإمام العثماني.',
    summaryEn: 'Honored for supreme modesty and generosity; purchased the Well of Rumah, equipped Tabuk, and standardized the Uthmani Mushaf.',
    biographyAr:
      'أبو عبد الله عثمان بن عفان الأموي، لُقّب بذي النورين لزواجه من بنتي رسول الله ﷺ رقية ثم أم كلثوم. كان من السابقين الأولين وأعظم الصحابة بذلاً؛ اشترى بئر رومة وجعلها وقفاً دائماً للمسلمين، وجهّز جيش العسرة بألف دينار ومئات الإبل. وفي خلافته أنجز العمل التاريخي الخالد بنسخ المصحف الإمام وتوزيعه على الأمصار لحفظ القرآن الكريم من الاختلاف، وأنشأ أول أسطول بحري إسلامي، ووسّع المسجد الحرام والمسجد النبوي.',
    biographyEn:
      'Married two daughters of the Prophet, endowed the Well of Rumah as a perpetual charity, and unified the Muslim world around authenticated copies of the Uthmani Mushaf.',
    highlightsAr: [
      'جمع الأمة على المصحف الإمام بالرسم العثماني الذي نقرأ به حتى اليوم.',
      'أوقف بئر رومة ووسّع المسجد النبوي الشريف.',
      'صبر صبراً عظيماً وحقن دماء المسلمين في المحنة حتى استُشهد وهو يتلو القرآن.',
    ],
    highlightsEn: [
      'Unified and distributed authenticated copies of the Noble Quran across regions.',
      'Endowed the Well of Rumah and expanded the Prophet’s Mosque.',
      'Refused bloodshed among Muslims during turmoil, attaining martyrdom while reciting the Quran.',
    ],
    quoteOrVirtueAr: 'قال ﷺ: «أَلَا أَسْتَحِي مِنْ رَجُلٍ تَسْتَحِي مِنْهُ الْمَلَائِكَةُ» (صحيح مسلم ٢٤٠١).',
    quoteOrVirtueEn: '"Should I not show modesty before a man whom even the angels feel shy before?" (Sahih Muslim).',
    sourceAr: 'صحيح مسلم (٢٤٠١) وصحيح البخاري (٤٩٨٧)',
    sourceEn: 'Sahih Muslim (2401) & Sahih al-Bukhari (4987)',
  },
  {
    id: 'ali-ibn-abi-talib',
    group: 'khulafa',
    nameAr: 'علي بن أبي طالب رضي الله عنه',
    nameEn: 'Ali ibn Abi Talib',
    epithetAr: 'أبو الحسن ورابع الخلفاء الراشدين',
    epithetEn: 'Fourth Rightly-Guided Caliph & Scholar of Justice',
    eraAr: 'خلافة ٣٥ – ٤٠ هـ',
    eraEn: 'Caliphate 35 – 40 AH',
    summaryAr: 'أول من أسلم من الفتيان، وبات في فراش النبي ﷺ ليلة الهجرة، وبطل خيبر وأحد أعلم الصحابة بالقضاء والفقه.',
    summaryEn: 'First youth to accept Islam, slept in the Prophet’s bed on the night of Hijrah, hero of Khaybar, and master jurist.',
    biographyAr:
      'ابن عم رسول الله ﷺ وزوج ابنته السيدة فاطمة الزهراء ووالد الحسن والحسين رضي الله عنهم. تربّى في بيت النبوة منذ صغره، وبات في فراش النبي ﷺ ليلة الهجرة ليردّ الأمانات لأهل مكة. شهد بدراً وأحداً والخندق وفتح خيبر، وكان من أعظم فقهاء الأمة وقضاتها وخطبائها، وشهد له عمر بن الخطاب بقوله: «أقضانا علي». تولى الخلافة في مرحلة دقيقة فحرص على العدل والزهد وحماية الحقوق حتى استُشهد سنة ٤٠ هـ.',
    biographyEn:
      'Cousin and son-in-law of the Prophet, raised in the Prophetic household. Celebrated for extraordinary bravery, eloquence, asceticism, and judicial wisdom.',
    highlightsAr: [
      'فدى النبي ﷺ بنفسه ليلة الهجرة وأدّى أمانات قريش كاملة.',
      'فتح الله على يديه حصون خيبر ببشارة نبوية خالدة.',
      'أرسى قواعد النحو العربي بأمر أبي الأسود الدؤلي حفظاً للغة القرآن.',
    ],
    highlightsEn: [
      'Risked his life on the night of Hijrah and returned every entrusted item to Makkans.',
      'Led the decisive breakthrough at Khaybar.',
      'Initiated the codification of Arabic grammar to preserve Quranic recitation.',
    ],
    quoteOrVirtueAr: 'قال ﷺ يوم خيبر: «لأعطينّ الراية رجلاً يحب الله ورسوله ويحبه الله ورسوله» (متفق عليه).',
    quoteOrVirtueEn: '"I shall give the banner to a man who loves Allah and His Messenger, and whom Allah and His Messenger love" (Agreed Upon).',
    sourceAr: 'صحيح البخاري (٣٧٠١) وصحيح مسلم (٢٤٠٦)',
    sourceEn: 'Sahih al-Bukhari (3701) & Sahih Muslim (2406)',
  },
  {
    id: 'umar-ibn-abdul-aziz',
    group: 'khulafa',
    nameAr: 'عمر بن عبد العزيز رحمه الله',
    nameEn: 'Umar ibn Abd al-Aziz',
    epithetAr: 'خامس الخلفاء الراشدين والمجدد العادل',
    epithetEn: 'The Fifth Rightly-Guided Caliph & Great Reformer',
    eraAr: 'خلافة ٩٩ – ١٠١ هـ',
    eraEn: 'Caliphate 99 – 101 AH',
    summaryAr: 'حفيد عمر بن الخطاب لأمه؛ أعاد سيرة العدل الراشد خلال سنتين ونصف حتى لم يُوجد في دولته فقير يأخذ الزكاة، وأمر بتدوين السنة النبوية.',
    summaryEn: 'Great-grandson of Umar ibn al-Khattab who revived pure justice in just 30 months until poverty vanished and ordered the formal compilation of Hadith.',
    biographyAr:
      'أبو حفص عمر بن عبد العزيز الأموي، أمه أم عاصم بنت عاصم بن عمر بن الخطاب. لما بويع بالخلافة سنة ٩٩ هـ ردّ المظالم وبدأ بنفسه وأهل بيته، وباع مراكب الخلافة ووضع ثمنها في بيت المال، وأصلح القضاء وأكرم العلماء، وأمر الإمام الزهري بتدوين السنة النبوية رسمياً حفظاً لها من الضياع. فعمّ الرخاء والعدل أرجاء الدولة الإسلامية حتى فاضت أموال الزكاة وسُدّدت بها الديون وزُوّج الشباب.',
    biographyEn:
      'Immediately upon assuming office, he returned personal privileges to the public treasury, restored grievances, commissioned the official recording of Prophetic Hadith, and brought prosperity across the lands.',
    highlightsAr: [
      'أمر رسمياً بتدوين الحديث النبوي الشريف حفاظاً على السنة.',
      'ردّ المظالم وبدأ بنفسه وأسرته فأصبح قدوة خالدة في الحكم الرشيد.',
      'عمّ العدل والرخاء حتى سُدّدت ديون الغارمين وأُغني الفقراء.',
    ],
    highlightsEn: [
      'Commissioned the official written compilation of authentic Prophetic Hadith.',
      'Restored all misappropriated assets starting with his own household.',
      'Achieved widespread social welfare, settling debts and eradicating destitution.',
    ],
    quoteOrVirtueAr: '«إن الله بعث محمداً ﷺ هادياً ولم يبعثه جابياً».',
    quoteOrVirtueEn: '"Allah sent Muhammad as a guide, not as a tax collector."',
    sourceAr: 'سير أعلام النبلاء للذهبي وحلية الأولياء وطبقات ابن سعد',
    sourceEn: 'Siyar A’lam an-Nubala (Adh-Dhahabi) & Tabaqat Ibn Sa’d',
  },

  // ========================
  // 2. الصحابة الكرام (Sahabah)
  // ========================
  {
    id: 'abu-ubaydah',
    group: 'sahabah',
    nameAr: 'أبو عبيدة بن الجراح رضي الله عنه',
    nameEn: 'Abu Ubaydah ibn al-Jarrah',
    epithetAr: 'أمين هذه الأمة وأحد العشرة المبشرين بالجنة',
    epithetEn: 'The Trustworthy One of the Ummah',
    eraAr: 'توفي ١٨ هـ',
    eraEn: 'd. 18 AH',
    summaryAr: 'سماه النبي ﷺ أمين هذه الأمة؛ جمع بين الزهد الفريد والشجاعة والقيادة الحكيمة في فتوح الشام.',
    summaryEn: 'Titled "Trustworthy One of the Ummah" by the Prophet; led the opening of Greater Syria with extraordinary humility.',
    biographyAr:
      'عامر بن عبد الله بن الجراح، من السابقين الأولين وأحد العشرة المبشرين بالجنة. نزع الحلقتين من وجنة النبي ﷺ يوم أحد بثنيتيه فكان أهتمَ الثنايا في منظر جليل. بعثه النبي ﷺ معلماً وقاضياً لأهل نجران وقال: «لكل أمة أمين وأمين هذه الأمة أبو عبيدة». قاد فتوح الشام وتواضع في إمارته حتى دخل عليه عمر بن الخطاب فلم يجد في بيته إلا سيفه وترسه ورحله.',
    biographyEn:
      'Among the Ten Promised Paradise. Chosen by the Prophet to teach and judge in Najran, and later commanded the armies of Greater Syria while living in utter simplicity.',
    highlightsAr: [
      'شهادة النبي ﷺ له بأنه «أمين هذه الأمة».',
      'قيادته الحكيمة لفتوح الشام مع التآخي الفريد مع خالد بن الوليد.',
    ],
    highlightsEn: [
      'Designated directly by the Prophet as the Trustworthy One of the Ummah.',
      'Wise leadership in Greater Syria and noble brotherhood with Khalid ibn al-Walid.',
    ],
    quoteOrVirtueAr: '«لكل أمة أمين، وأمين هذه الأمة أبو عبيدة بن الجراح» (متفق عليه).',
    quoteOrVirtueEn: '"Every nation has a trustworthy guardian, and the trustworthy one of this nation is Abu Ubaydah" (Agreed Upon).',
    sourceAr: 'صحيح البخاري (٣٧٤٤) وصحيح مسلم (٢٤١٩)',
    sourceEn: 'Sahih al-Bukhari (3744) & Sahih Muslim (2419)',
  },
  {
    id: 'bilal-ibn-rabah',
    group: 'sahabah',
    nameAr: 'بلال بن رباح رضي الله عنه',
    nameEn: 'Bilal ibn Rabah',
    epithetAr: 'مؤذن رسول الله ﷺ ورمز الحرية والمساواة',
    epithetEn: 'Muezzin of the Prophet & Symbol of Steadfastness',
    eraAr: 'توفي ٢٠ هـ',
    eraEn: 'd. 20 AH',
    summaryAr: 'ثبت تحت صخرة الرمضاء بكلمة «أحدٌ أحد»، فشرّفه الله بأن يكون أول مؤذن في الإسلام وصعد فوق الكعبة يوم الفتح.',
    summaryEn: 'Endured severe torture in Makkah repeating "One, One," then became the first Muezzin in Islam, calling Adhan atop the Ka’bah.',
    biographyAr:
      'أبو عبد الله بلال بن رباح الحبشي، كان عبداً فأسلم مبكراً وعُذّب في صحراء مكة الملتهبة فلم يزد على «أحدٌ أحد»، فاشتراه أبو بكر الصديق وأعتقه. اختاره النبي ﷺ لنداء الصلاة لصوته النديّ وصدقه، وسمع ﷺ دفّ نعليه في الجنة لمحافظته على ركعتين عقب كل وضوء. وأمر النبي ﷺ يوم فتح مكة أن يصعد بلال فوق ظهر الكعبة ويؤذن، في أعظم إعلان إنساني للمساواة وكرامة الإنسان.',
    biographyEn:
      'Freed by Abu Bakr after enduring fierce persecution, Bilal became the beloved caller to prayer whose footsteps the Prophet heard in Paradise for his devotion after every Wudu.',
    highlightsAr: [
      'ثباته الأسطوري على التوحيد بكلمة «أحدٌ أحد».',
      'أول مؤذن في الإسلام ومؤذن يوم فتح مكة فوق الكعبة.',
    ],
    highlightsEn: [
      'Unbreakable perseverance under persecution.',
      'First Muezzin in Islam and caller to prayer atop the Ka’bah at the Conquest of Makkah.',
    ],
    quoteOrVirtueAr: 'قال عمر بن الخطاب: «أبو بكر سيدنا وأعتق سيدنا» يعني بلالاً (صحيح البخاري ٣٧٥٤).',
    quoteOrVirtueEn: 'Umar said: "Abu Bakr is our master, and he freed our master" — meaning Bilal (Sahih al-Bukhari).',
    sourceAr: 'صحيح البخاري (١١٤٩، ٣٧٥٤) وسير أعلام النبلاء',
    sourceEn: 'Sahih al-Bukhari & Siyar A’lam an-Nubala',
  },
  {
    id: 'khalid-ibn-walid',
    group: 'sahabah',
    nameAr: 'خالد بن الوليد رضي الله عنه',
    nameEn: 'Khalid ibn al-Walid',
    epithetAr: 'سيف الله المسلول',
    epithetEn: 'The Drawn Sword of Allah',
    eraAr: 'توفي ٢١ هـ',
    eraEn: 'd. 21 AH',
    summaryAr: 'العبقري العسكري الذي لم يُهزم في معركة قط؛ أنقذ جيش مؤتة وشارك في فتح مكة وقاد اليرموك بنزاهة وتجرد تام لله.',
    summaryEn: 'Undefeated military genius who rescued the army at Mu’tah and fought with complete sincerity whether commander or soldier.',
    biographyAr:
      'أبو سليمان خالد بن الوليد المخزومي، أسلم قبل فتح مكة، وفي غزوة مؤتة تكسّرت في يده تسعة أسياف فأنقذ جيش المسلمين بعبقرية فذة ولقّبه النبي ﷺ بـ«سيف الله المسلول». قاد فتوح العراق والشام وانتصر في اليرموك. ولما عزله عمر عن الإمارة وولّى أبا عبيدة قاتل خالد تحت رايته بكل صدق قائلاً: «أنا لا أقاتل من أجل عمر، وإنما أقاتل من أجل رب عمر».',
    biographyEn:
      'Named "The Drawn Sword of Allah" by the Prophet at Mu’tah. When reassigned under Abu Ubaydah’s command, he served wholeheartedly as a soldier, demonstrating pure sincerity.',
    highlightsAr: [
      'لقّبه النبي ﷺ بـ«سيف الله المسلول» يوم مؤتة.',
      'تجرده الخالد للهدف السامي حين عمل جندياً بعد الإمارة بلا تذمر.',
    ],
    highlightsEn: [
      'Honored with the title "Drawn Sword of Allah" by the Prophet.',
      'Exemplified selfless service by fighting gladly as a soldier after holding supreme command.',
    ],
    quoteOrVirtueAr: 'قال ﷺ: «نعم عبد الله خالد بن الوليد، سيف من سيوف الله» (مسند أحمد وصحيح البخاري ٣٧٥٧).',
    quoteOrVirtueEn: '"What an excellent servant of Allah is Khalid ibn al-Walid, a sword among Allah’s swords" (Sahih al-Bukhari).',
    sourceAr: 'صحيح البخاري (٣٧٥٧) وسير أعلام النبلاء',
    sourceEn: 'Sahih al-Bukhari (3757) & Siyar A’lam an-Nubala',
  },
  {
    id: 'salman-al-farisi',
    group: 'sahabah',
    nameAr: 'سلمان الفارسي رضي الله عنه',
    nameEn: 'Salman al-Farisi',
    epithetAr: 'الباحث عن الحقيقة وصاحب فكرة الخندق',
    epithetEn: 'The Seeker of Truth & Strategist of the Trench',
    eraAr: 'توفي ٣٦ هـ',
    eraEn: 'd. 36 AH',
    summaryAr: 'رحل من بلاد فارس سنوات طويلة بحثاً عن الحق حتى وجد النبي ﷺ في المدينة، فشرّفه بقوله: «سلمان منا آل البيت».',
    summaryEn: 'Journeyed for years from Persia in search of truth until meeting the Prophet in Madinah, honored as "one of our household."',
    biographyAr:
      'أبو عبد الله سلمان الفارسي، ترك ثراء أبيه في أصبهان وارتحل بين الشام والموصل وعمورية يبحث عن دين الحق حتى وصل المدينة وأسلم. أشار على النبي ﷺ بحفر الخندق يوم الأحزاب فأنقذ الله به المدينة. وتولى إمارة المدائن فكان يعيش من عمل يده في نسج الخوص ويتصدق بعطائه كله، نموذجاً للعلم والزهد وحسن التدبير.',
    biographyEn:
      'Left privilege in Persia on a lifelong quest for truth. Proposed the trench defense at Al-Ahzab, and even while governor of Al-Mada’in lived solely from weaving palm baskets and gave away his stipend.',
    highlightsAr: [
      'رحلته الطويلة الصادقة في طلب الحقيقة حتى لقي النبي ﷺ.',
      'ابتكاره لخطة الخندق في غزوة الأحزاب وزهده وهو أمير المدائن.',
    ],
    highlightsEn: [
      'Unwavering lifelong search for spiritual truth.',
      'Proposed the defensive trench and lived in pure humility as governor.',
    ],
    quoteOrVirtueAr: 'قال ﷺ يوم الخندق: «سلمان منا آل البيت» (المستدرك وسيرة ابن هشام).',
    quoteOrVirtueEn: 'The Prophet declared at the Trench: "Salman is one of us, the people of the household."',
    sourceAr: 'صحيح البخاري (٤٨٩٧) وسير أعلام النبلاء',
    sourceEn: 'Sahih al-Bukhari (4897) & Siyar A’lam an-Nubala',
  },
  {
    id: 'abdurrahman-ibn-awf',
    group: 'sahabah',
    nameAr: 'عبد الرحمن بن عوف رضي الله عنه',
    nameEn: 'Abdur-Rahman ibn Awf',
    epithetAr: 'التاجر الأمين وأحد العشرة المبشرين بالجنة',
    epithetEn: 'The Generous Merchant & One of the Ten Promised Paradise',
    eraAr: 'توفي ٣٢ هـ',
    eraEn: 'd. 32 AH',
    summaryAr: 'عفيف النفس يوم الهجرة («دلّني على السوق»)، فبارك الله له في تجارته الحلال حتى أنفق القوافل الكاملة في سبيل الله وأمهات المؤمنين.',
    summaryEn: 'Declined charity upon arriving in Madinah saying "Show me the marketplace," earning blessed wealth he generously spent for the needy.',
    biographyAr:
      'أبو محمد عبد الرحمن بن عوف الزهري، من الثمانية السابقين إلى الإسلام ومن العشرة المبشرين بالجنة. لما آخى النبي ﷺ بينه وبين سعد بن الربيع وعرض عليه سعد نصف ماله قال بعفة وهمة: «بارك الله لك في أهلك ومالك، دلّني على السوق». فصار من أغنى تجار المدينة بأمانته، وتصدق بقافلة من سبعمائة راحلة محملة بالخير لأهل المدينة، وأوصى بحدائق ومال عظيم لأمهات المؤمنين وأهل بدر.',
    biographyEn:
      'Emblem of dignified self-reliance and ethical entrepreneurship; donated an entire 700-camel caravan to Madinah and generously supported the Mothers of the Believers and veterans of Badr.',
    highlightsAr: [
      'مبدأ الكسب الحلال والعفة: «دلّني على السوق».',
      'كرمه الفائق وإنفاقه القوافل الكاملة في أوقات الشدة.',
    ],
    highlightsEn: [
      'Iconic dignity of self-reliance: "Show me the marketplace."',
      'Extraordinary philanthropy funding relief efforts and families.',
    ],
    quoteOrVirtueAr: '«بارك الله لك في أهلك ومالك، دلّني على السوق» (صحيح البخاري ٢٠٤٨).',
    quoteOrVirtueEn: '"May Allah bless your family and wealth — show me the way to the market" (Sahih al-Bukhari).',
    sourceAr: 'صحيح البخاري (٢٠٤٨) وسير أعلام النبلاء',
    sourceEn: 'Sahih al-Bukhari (2048) & Siyar A’lam an-Nubala',
  },
  {
    id: 'saad-ibn-abi-waqqas',
    group: 'sahabah',
    nameAr: 'سعد بن أبي وقاص رضي الله عنه',
    nameEn: 'Sa’d ibn Abi Waqqas',
    epithetAr: 'فارس الإسلام ومجاب الدعوة وأحد العشرة المبشرين بالجنة',
    epithetEn: 'Knight of Islam & One Whose Prayers Were Answered',
    eraAr: 'توفي ٥٥ هـ',
    eraEn: 'd. 55 AH',
    summaryAr: 'أول من رمى بسهم في سبيل الله، وفداه النبي ﷺ بأبويه يوم أحد، وقائد معركة القادسية وفاتح العراق ومؤسس الكوفة.',
    summaryEn: 'First to shoot an arrow in defense of Islam, commander at Al-Qadisiyyah, and founder of Kufah.',
    biographyAr:
      'أبو إسحاق سعد بن مالك الزهري، خال النبي ﷺ من جهة بني زهرة وأحد العشرة المبشرين بالجنة. أسلم شاباً في السابعة عشرة فثبت على إسلامه مع إحسانه البالغ لأمه. دعا له النبي ﷺ بقوله: «اللهم سدد رميته وأجب دعوته». قاد معركة القادسية الفاصلة وفتح المدائن وبنى مدينة الكوفة، ثم اعتزل الفتن وتفرغ للعبادة.',
    biographyEn:
      'Embraced Islam at seventeen, honored by the Prophet’s prayer that his arrows hit their mark and his supplications be answered. Led the decisive victory at Al-Qadisiyyah.',
    highlightsAr: [
      'جمع له النبي ﷺ أبويه يوم أحد: «ارمِ سعد فداك أبي وأمي».',
      'قائد الفتح العظيم في القادسية والمدائن.',
    ],
    highlightsEn: [
      'Honored uniquely by the Prophet at Uhud.',
      'Commander of the historic victory at Al-Qadisiyyah.',
    ],
    quoteOrVirtueAr: 'قال ﷺ يوم أحد: «ارْمِ فِدَاكَ أَبِي وَأُمِّي» (متفق عليه).',
    quoteOrVirtueEn: '"Shoot, may my father and mother be ransomed for you!" (Agreed Upon).',
    sourceAr: 'صحيح البخاري (٣٧٢٥) وصحيح مسلم (٢٤١٢)',
    sourceEn: 'Sahih al-Bukhari (3725) & Sahih Muslim (2412)',
  },
  {
    id: 'abdullah-ibn-masud',
    group: 'sahabah',
    nameAr: 'عبد الله بن مسعود رضي الله عنه',
    nameEn: 'Abdullah ibn Mas’ud',
    epithetAr: 'فقيه الأمة وأول من جهر بالقرآن في مكة',
    epithetEn: 'Master Jurist & First to Recite the Quran Publicly in Makkah',
    eraAr: 'توفي ٣٢ هـ',
    eraEn: 'd. 32 AH',
    summaryAr: 'أخذ من فم النبي ﷺ سبعين سورة مباشرة، وبكى النبي ﷺ حين استمع لتلاوته لسورة النساء، وأرسى مدرسة الفقه في الكوفة.',
    summaryEn: 'Learned seventy Surahs directly from the Prophet’s lips, moved the Prophet to tears with his recitation, and founded the Kufan school of jurisprudence.',
    biographyAr:
      'أبو عبد الرحمن عبد الله بن مسعود الهذلي، كان راعياً فقيراً فرفعه الله بالقرآن والعلم حتى صار من أكابر فقهاء الصحابة. أول من جهر بالقرآن عند الكعبة فقرأ سورة الرحمن أمام قريش. وأوصى النبي ﷺ بأخذ القرآن منه ومن أربعة معه، وعلّم أهل الكوفة القرآن والفقه حتى تخرّجت من مدرسته أجيال من الأئمة.',
    biographyEn:
      'Once a humble shepherd elevated by the Quran to become one of the foremost jurists and reciters in Islamic history.',
    highlightsAr: [
      'أوصى النبي ﷺ بقراءة القرآن على طريقة ابن مسعود.',
      'أسّس مدرسة الفقه والتفسير في العراق.',
    ],
    highlightsEn: [
      'Recommended by the Prophet as a premier teacher of the Quran.',
      'Laid the scholarly foundations of jurisprudence in Iraq.',
    ],
    quoteOrVirtueAr: 'قال ﷺ: «من أحب أن يقرأ القرآن غضّاً كما أنزل فليقرأه على قراءة ابن أم عبد» (مسند أحمد وابن ماجه — صحيح).',
    quoteOrVirtueEn: '"Whoever wishes to recite the Quran as freshly as it was revealed should recite it like Ibn Umm Abd" (Sahih).',
    sourceAr: 'صحيح البخاري (٣٧٦٠، ٤٥٨٢) وسير أعلام النبلاء',
    sourceEn: 'Sahih al-Bukhari (3760, 4582)',
  },
  {
    id: 'abu-hurairah',
    group: 'sahabah',
    nameAr: 'أبو هريرة رضي الله عنه',
    nameEn: 'Abu Hurairah',
    epithetAr: 'حافظ السنة النبوية وأكثر الصحابة روايةً للحديث',
    epithetEn: 'Preserver of the Prophetic Sunnah',
    eraAr: 'توفي ٥٩ هـ',
    eraEn: 'd. 59 AH',
    summaryAr: 'لازم النبي ﷺ أربع سنوات كاملة في الصفة لحفظ سنته، ودعا له النبي ﷺ بالحفظ فلم ينسَ حديثاً سمعه بعدها، واشتُهر ببرّه العظيم بأمه.',
    summaryEn: 'Dedicated himself completely to the Prophet’s company, blessed with extraordinary memory after a Prophetic prayer, and famous for devotion to his mother.',
    biographyAr:
      'عبد الرحمن بن صخر الدوسي، قدم المدينة عام خيبر (٧ هـ) فلزم رسول الله ﷺ على ملء بطنه وتفرغ لحفظ أحاديثه ونقلها للأمة. دعا النبي ﷺ لأمه فأسلمت، ودعا له بالحفظ فأصبح أعظم رواة السنة النبوية؛ وتعلّم على يديه أكثر من ثمانمائة من الصحابة والتابعين، وكان يجزئ الليل أثلاثاً بينه وبين أهله وخادمه للقيام والعبادة.',
    biographyEn:
      'Arrived during the year of Khaybar and devoted every waking hour to preserving the Prophet’s teachings, passing them on to over 800 students while maintaining deep devotion to his mother.',
    highlightsAr: [
      'حفظ ونقل للأمة أكثر من خمسة آلاف حديث نبوي شريف.',
      'مثاله الرائع في برّه بأمه وتقبيلها والدعاء لها كلما دخل وخرج.',
    ],
    highlightsEn: [
      'Preserved and transmitted over 5,000 Prophetic narrations.',
      'Celebrated for daily tenderness and gratitude toward his mother.',
    ],
    quoteOrVirtueAr: 'بسط رداءه فدعا له النبي ﷺ فضمّه إلى صدره قال: «فما نسيت شيئاً بعده» (صحيح البخاري ١١٩).',
    quoteOrVirtueEn: 'After the Prophet prayed for his memory, he reported: "I never forgot a single word after that" (Sahih al-Bukhari 119).',
    sourceAr: 'صحيح البخاري (١١٩) وصحيح مسلم (٢٤٩١)',
    sourceEn: 'Sahih al-Bukhari (119) & Sahih Muslim (2491)',
  },

  // ========================
  // 3. أمهات المؤمنين رضي الله عنهن (All 11 Mothers of the Believers)
  // ========================
  {
    id: 'mother-khadijah',
    group: 'mothers',
    nameAr: 'أم المؤمنين خديجة بنت خويلد رضي الله عنها',
    nameEn: 'Khadijah bint Khuwaylid',
    epithetAr: 'أولى أمهات المؤمنين وسيدة نساء العالمين',
    epithetEn: 'First Mother of the Believers & Pillar of Early Islam',
    eraAr: 'توفيت عام ١٠ للبعثة (عام الحزن)',
    eraEn: 'Passed in Year 10 of Prophethood',
    summaryAr: 'أول من آمن برسول الله ﷺ على الإطلاق، واستقبلت الوحي بكلمات الطمأنينة الخالدة، وساندت الدعوة بنفسها ومالها ربع قرن.',
    summaryEn: 'The very first person to believe in the Prophet, reassuring him at the dawn of revelation and supporting the mission for 25 years.',
    biographyAr:
      'الطاهرة خديجة بنت خويلد القرشية، تزوجها النبي ﷺ قبل البعثة بخمس عشرة سنة فكانت نعم السكن والوزير الصادق، وأنجبت له أبناءه جميعاً إلا إبراهيم. ولما نزل الوحي في غار حراء وعاد ﷺ يرجف فؤاده ثبتته بكلمتها الخالدة: «كلا والله ما يخزيك الله أبداً؛ إنك لتصل الرحم، وتحمل الكلّ، وتُكسب المعدوم، وتقري الضيف، وتعين على نوائب الحق». وأقرأها الله السلام بواسطة جبريل وبشّرها ببيت في الجنة من قصب لا صخب فيه ولا نصب.',
    biographyEn:
      'Known as Al-Tahirah (The Pure). She comforted the Prophet at the first revelation with timeless wisdom, stood beside him through the Makkan boycott, and received direct greetings of peace from Allah through Angel Jibril.',
    highlightsAr: [
      'أول من آمن بالإسلام من الرجال والنساء على الإطلاق.',
      'سلام الله تعالى عليها وبشارتها ببيت في الجنة لا صخب فيه ولا نصب.',
      'وفاء النبي ﷺ الدائم لذكراها وصلته لصديقاتها بعد وفاتها.',
    ],
    highlightsEn: [
      'First believer in Islam without hesitation.',
      'Greeted directly with peace from Allah and promised a tranquil palace in Paradise.',
      'Forever cherished by the Prophet who continued honoring her friends after her passing.',
    ],
    quoteOrVirtueAr: '«كلا والله ما يخزيك الله أبداً...» (صحيح البخاري ٣).',
    quoteOrVirtueEn: '"Never! By Allah, Allah will never disgrace you..." (Sahih al-Bukhari 3).',
    sourceAr: 'صحيح البخاري (٣، ٣٨١٨) وصحيح مسلم (٢٤٣٢)',
    sourceEn: 'Sahih al-Bukhari (3, 3818) & Sahih Muslim (2432)',
  },
  {
    id: 'mother-sawdah',
    group: 'mothers',
    nameAr: 'أم المؤمنين سودة بنت زمعة رضي الله عنها',
    nameEn: 'Sawdah bint Zam’ah',
    epithetAr: 'راعية بيت النبوة وأكثرهن صدقةً ومؤانسة',
    epithetEn: 'Caretaker of the Prophetic Home & Exemplary Charity',
    eraAr: 'توفيت ٥٤ هـ',
    eraEn: 'd. 54 AH',
    summaryAr: 'تزوجها النبي ﷺ بعد وفاة السيدة خديجة لتؤنس بناته وترعى بيت النبوة، وكانت سيدة جليلة رحيمة سخية بالصدقة.',
    summaryEn: 'Cared warmly for the Prophet’s daughters after Khadijah’s passing, remembered for joyfulness, generosity, and selflessness.',
    biographyAr:
      'من السابقات المهاجرات إلى الحبشة مع زوجها السكران بن عمرو الذي توفي بعد عودته، فتزوجها النبي ﷺ إكراماً لها ولترعى بناته في مكة بعد رحيل خديجة. كانت رضي الله عنها شديدة الكرم سريعة الصدقة، وكانت تضحك النبي ﷺ بطيبتها، ثم وهبت يومها للسيدة عائشة رضي الله عنها ابتغاء رضا رسول الله ﷺ.',
    biographyEn:
      'An early emigrant to Abyssinia who stepped lovingly into the Prophetic household to nurture the Prophet’s daughters and became renowned for her charitable hand.',
    highlightsAr: [
      'رعايتها الكريمة لبنات النبي ﷺ في أصعب سنوات مكة.',
      'سخاؤها الكبير بالصدقة على الفقراء وإيثارها الفريد.',
    ],
    highlightsEn: [
      'Devotedly nurtured the Prophet’s daughters during a difficult transition.',
      'Celebrated for immense charity and warm, gentle humor.',
    ],
    quoteOrVirtueAr: 'قالت السيدة عائشة: «ما من الناس أحد أحب إليّ أن أكون في مسلاخه من سودة بنت زمعة» (صحيح مسلم ١٤٦٣).',
    quoteOrVirtueEn: 'Aishah said: "There is no woman I wish to emulate more than Sawdah" (Sahih Muslim).',
    sourceAr: 'صحيح مسلم (١٤٦٣) وسير أعلام النبلاء',
    sourceEn: 'Sahih Muslim (1463) & Siyar A’lam an-Nubala',
  },
  {
    id: 'mother-aishah',
    group: 'mothers',
    nameAr: 'أم المؤمنين عائشة بنت أبي بكر رضي الله عنها',
    nameEn: 'Aishah bint Abi Bakr',
    epithetAr: 'الصديقة بنت الصديق وأفقه نساء الأمة',
    epithetEn: 'The Scholarly Jurist & Teacher of the Ummah',
    eraAr: 'توفيت ٥٨ هـ',
    eraEn: 'd. 58 AH',
    summaryAr: 'عالمة الإسلام الكبرى التي روت أكثر من ٢٢٠٠ حديث، واستفتاها أكابر الصحابة في الفقه والطب والأدب، وبرّأها الله من فوق سبع سماوات.',
    summaryEn: 'Foremost female jurist and narrator of over 2,200 Hadiths, consulted by senior Companions on law, medicine, and literature.',
    biographyAr:
      'عائشة بنت أبي بكر الصديق، أحب زوجات النبي ﷺ إليه بعد خديجة، وأعظم مدرسة للعلم والفقه في صدر الإسلام. روت تفاصيل حياة النبي ﷺ وعبادته في بيته، وكان أكابر الصحابة يرجعون إليها كلما أشكلت عليهم مسألة. أنزل الله براءتها في عشر آيات من سورة النور تُتلى إلى يوم القيامة، وكانت شديدة الكرم تتصدق بآلاف الدراهم وهي صائمة لا تبقي لنفسها إلا كسرة خبز.',
    biographyEn:
      'One of the greatest scholars in Islamic history, preserving intimate details of Prophetic worship and family life while mentoring generations of male and female jurists.',
    highlightsAr: [
      'نقلت للأمة أكثر من ٢٢١٠ أحاديث نبوية وأصول فقه الأسرة.',
      'مرجع الصحابة وكبار التابعين في الفتوى والعلم واللغة.',
    ],
    highlightsEn: [
      'Transmitted over 2,210 authentic narrations.',
      'Authoritative jurist consulted by leading Companions and successors.',
    ],
    quoteOrVirtueAr: 'قال أبو موسى الأشعري: «ما أشكل علينا أصحاب رسول الله ﷺ حديث قط فسألنا عائشة إلا وجدنا عندها منه علماً» (الترمذي — صحيح).',
    quoteOrVirtueEn: 'Abu Musa al-Ash’ari said: "Whenever a matter puzzled us Companions and we asked Aishah, we found knowledge of it with her."',
    sourceAr: 'صحيح البخاري (٣٧٧٠) وسنن الترمذي (٣٨٨٣)',
    sourceEn: 'Sahih al-Bukhari (3770) & Jami at-Tirmidhi (3883)',
  },
  {
    id: 'mother-hafsah',
    group: 'mothers',
    nameAr: 'أم المؤمنين حفصة بنت عمر بن الخطاب رضي الله عنها',
    nameEn: 'Hafsah bint Umar ibn al-Khattab',
    epithetAr: 'حارسة المصحف الشريف الصوّامة القوّامة',
    epithetEn: 'Custodian of the Compiled Quran',
    eraAr: 'توفيت ٤٥ هـ',
    eraEn: 'd. 45 AH',
    summaryAr: 'الابنة العالمة للفاروق عمر؛ ائتمنتها الأمة على النسخة الأم للقرآن الكريم التي جُمعت في عهد أبي بكر، وكانت قارئة كاتبة عابدة.',
    summaryEn: 'Literate, devout daughter of Umar entrusted with safeguarding the original compiled manuscript of the Noble Quran.',
    biographyAr:
      'حفصة بنت عمر بن الخطاب، هاجرت مع زوجها خنيس بن حذافة الذي استُشهد بعد بدر، فتزوجها النبي ﷺ. كانت قارئة كاتبة متفقهة، وحفظت عندها الصحف الأولى للقرآن الكريم بعد وفاة أبي بكر وعمر، ومن نسختها الأم اعتمد عثمان بن عفان رضي الله عنه نسخ المصاحف وإرسالها إلى الأمصار.',
    biographyEn:
      'Known for devotion in fasting and night prayer, and uniquely honored as the guardian of the master Quranic manuscript from which the Uthmani copies were transcribed.',
    highlightsAr: [
      'أمينـة النسخة الأولى المجمّعة للقرآن الكريم.',
      'شهادة جبريل لها بأنها صوّامة قوّامة.',
    ],
    highlightsEn: [
      'Trusted custodian of the master compiled Quran manuscript.',
      'Praised for steadfast fasting and night devotion.',
    ],
    quoteOrVirtueAr: 'قال جبريل للنبي ﷺ: «إنها صوّامة قوّامة وإنها زوجتك في الجنة» (سنن أبي داود — صحيح).',
    quoteOrVirtueEn: 'Described by Angel Jibril as devoted to fasting and night prayer.',
    sourceAr: 'صحيح البخاري (٤٩٨٧) وسنن أبي داود',
    sourceEn: 'Sahih al-Bukhari (4987) & Sunan Abi Dawud',
  },
  {
    id: 'mother-zaynab-khuzaymah',
    group: 'mothers',
    nameAr: 'أم المؤمنين زينب بنت خزيمة رضي الله عنها',
    nameEn: 'Zaynab bint Khuzaymah',
    epithetAr: 'أم المساكين',
    epithetEn: 'Mother of the Poor',
    eraAr: 'توفيت ٤ هـ',
    eraEn: 'd. 4 AH',
    summaryAr: 'لُقّبت بأم المساكين لشدة رأفتها بالفقراء وإطعامهم، وتزوجها النبي ﷺ تكريماً لها ولمكانتها فمكثت عنده شهوراً يسيرة ثم توفيت وصلى عليها ﷺ.',
    summaryEn: 'Known even before Islam as "Mother of the Poor" for her tireless compassion and feeding of the needy.',
    biographyAr:
      'زينب بنت خزيمة الهلالية، استُشهد زوجها عبيدة بن الحارث يوم بدر، فتزوجها النبي ﷺ سنة ٣ هـ، وكانت مضرب المثل في إطعام الفقراء وجبر خواطر المحتاجين، ولم تلبث في بيت النبوة إلا بضعة أشهر ثم توفيت فصلى عليها رسول الله ﷺ ودُفنت بالبقيع.',
    biographyEn:
      'Remembered forever by her noble title "Umm al-Masakin" for her heartfelt charity; she passed away just a few months after marriage and the Prophet personally led her funeral prayer.',
    highlightsAr: [
      'تفرغها الدائم لإطعام المساكين ومواساة الضعفاء.',
      'صلاة النبي ﷺ عليها بنفسه وإكرامها في حياتها ومماتها.',
    ],
    highlightsEn: [
      'Tireless devotion to feeding the poor.',
      'Personally honored by the Prophet in life and at her passing.',
    ],
    quoteOrVirtueAr: 'عُرفت في الجاهلية والإسلام بـ«أم المساكين» لرحمتها بالفقراء.',
    quoteOrVirtueEn: 'Celebrated throughout her life as the Mother of the Poor.',
    sourceAr: 'الإصابة لابن حجر وطبقات ابن سعد',
    sourceEn: 'Al-Isabah (Ibn Hajar) & Tabaqat Ibn Sa’d',
  },
  {
    id: 'mother-umm-salamah',
    group: 'mothers',
    nameAr: 'أم المؤمنين أم سلمة (هند بنت أبي أمية) رضي الله عنها',
    nameEn: 'Umm Salamah (Hind bint Abi Umayyah)',
    epithetAr: 'صاحبة الرأي السديد يوم الحديبية',
    epithetEn: 'Counselor of Wisdom at Al-Hudaybiyah',
    eraAr: 'توفيت ٦٢ هـ',
    eraEn: 'd. 62 AH',
    summaryAr: 'المهاجرة الصابرة التي أبدلها الله خيراً من مصيبتها، وصاحبة المشورة الحكيمة يوم صلح الحديبية، وراوية نحو ٣٧٨ حديثاً.',
    summaryEn: 'Emigrant of patience whose wise counsel resolved the crisis at Al-Hudaybiyah and who transmitted 378 authentic Hadiths.',
    biographyAr:
      'هند بنت أبي أمية المخزومية، هاجرت إلى الحبشة ثم المدينة وذاقت مرارة الفراق حتى توفي زوجها أبو سلمة رضي الله عنه فدعت بالدعاء النبوي: «اللهم أجرني في مصيبتي وأخلف لي خيراً منها»، فأكرمها الله بزواج رسول الله ﷺ. كانت من أعقل النساء رأياً وأغزرهن فقهاً؛ أشارت على النبي ﷺ يوم الحديبية أن يبدأ بنفسه في النحر والحلق فتبعه المسلمون جميعاً وانفرجت الأزمة.',
    biographyEn:
      'After enduring exile and widowhood with steadfast faith, she married the Prophet and provided pivotal strategic counsel at Al-Hudaybiyah, later mentoring scholars across Madinah.',
    highlightsAr: [
      'مشورتها الحكيمة التي أزالت حرج الصحابة يوم الحديبية.',
      'روايتها لمئات الأحاديث النبوية وفقهها الواسع.',
    ],
    highlightsEn: [
      'Resolved a historic impasse at Al-Hudaybiyah through insightful counsel.',
      'Transmitted 378 authentic narrations.',
    ],
    quoteOrVirtueAr: 'دعاء الصبر الذي علمته الأمة: «إنا لله وإنا إليه راجعون، اللهم أجرني في مصيبتي وأخلف لي خيراً منها» (صحيح مسلم ٩١٨).',
    quoteOrVirtueEn: '"O Allah, reward me in my affliction and replace it with something better" (Sahih Muslim 918).',
    sourceAr: 'صحيح البخاري (٢٧٣١) وصحيح مسلم (٩١٨)',
    sourceEn: 'Sahih al-Bukhari (2731) & Sahih Muslim (918)',
  },
  {
    id: 'mother-zaynab-jahsh',
    group: 'mothers',
    nameAr: 'أم المؤمنين زينب بنت جحش رضي الله عنها',
    nameEn: 'Zaynab bint Jahsh',
    epithetAr: 'أطولهن يداً في الصدقة وكسب الحلال',
    epithetEn: 'Most Generous Hand & Craftswoman of Charity',
    eraAr: 'توفيت ٢٠ هـ',
    eraEn: 'd. 20 AH',
    summaryAr: 'ابنة عمة النبي ﷺ؛ كانت صناع اليدين تدبغ وتخرز وتتصدق بجميع كسبها على الفقراء والأيتام.',
    summaryEn: 'Cousin of the Prophet who crafted leatherwork with her own hands and gave away every earning in charity.',
    biographyAr:
      'زينب بنت جحش الأسدية، كانت امرأة صالحة عابدة صوّامة قوّامة، كثيرة الصدقة؛ كانت تعمل بيديها وتنفق ما تكسبه على المساكين، ولما قال النبي ﷺ لنسائه: «أسرعكن لحاقاً بي أطولكن يداً» عرفت أمهات المؤمنين بعد وفاتها أن المقصود طول اليد في البذل والصدقة فكانت أول من لحق به ﷺ.',
    biographyEn:
      'Renowned for piety and industrious charity — working with her own hands specifically to support orphans and the destitute.',
    highlightsAr: [
      'كانت تعمل بيدها الشريفة وتتصدق بكل ربحها في سبيل الله.',
      'أول أمهات المؤمنين لحاقاً بالنبي ﷺ.',
    ],
    highlightsEn: [
      'Earned income by handcraft solely to donate to the needy.',
      'First of the Mothers of the Believers to reunite with the Prophet.',
    ],
    quoteOrVirtueAr: 'قالت عائشة: «كانت أطولنا يداً لأنها كانت تعمل بيدها وتصدق» (صحيح مسلم ٢٤٥٢).',
    quoteOrVirtueEn: '"She had the longest reach in charity because she worked with her hands and gave everything away" (Sahih Muslim).',
    sourceAr: 'صحيح مسلم (٢٤٥٢) وصحيح البخاري (١٤٢٠)',
    sourceEn: 'Sahih Muslim (2452) & Sahih al-Bukhari (1420)',
  },
  {
    id: 'mother-juwayriyah',
    group: 'mothers',
    nameAr: 'أم المؤمنين جويرية بنت الحارث رضي الله عنها',
    nameEn: 'Juwayriyah bint al-Harith',
    epithetAr: 'أعظم النساء بركةً على قومها',
    epithetEn: 'Greatest Blessing Upon Her People',
    eraAr: 'توفيت ٥٦ هـ',
    eraEn: 'd. 56 AH',
    summaryAr: 'بسبب زواج النبي ﷺ منها أعتق المسلمون مائة أهل بيت من بني المصطلق إكراماً لأصهار رسول الله، وكانت كثيرة الذكر والتسبيح.',
    summaryEn: 'Her marriage to the Prophet led directly to the immediate emancipation of a hundred households of her tribe; famous for deep remembrance of Allah.',
    biographyAr:
      'جويرية بنت الحارث الخزاعية، تزوجها النبي ﷺ بعد غزوة بني المصطلق، فما إن علم الصحابة بذلك حتى أطلقوا كل أسير لديهم من قومها قائلين: «أصهار رسول الله ﷺ!» فأسلم قومها جميعاً. وكانت رضي الله عنها تلازم مصلاها تذكر الله، وعلّمها النبي ﷺ الذكر المبارك: «سبحان الله وبحمده عدد خلقه ورضا نفسه وزنة عرشه ومداد كلماته».',
    biographyEn:
      'Aishah famously remarked that no woman brought greater blessing to her people than Juwayriyah; she also transmitted the cherished Prophetic remembrance of multiplied praise.',
    highlightsAr: [
      'أُعتق بسبب زواجها مائة بيت من قومها في يوم واحد.',
      'روايتها لذكر التسبيح المضاعف: «سبحان الله وبحمده عدد خلقه...».',
    ],
    highlightsEn: [
      'Her marriage sparked the immediate freeing of 100 captive families.',
      'Transmitted one of the most beloved daily remembrances in Islam.',
    ],
    quoteOrVirtueAr: 'قالت عائشة: «فما أعلم امرأة كانت أعظم على قومها بركة منها» (سنن أبي داود — حسن).',
    quoteOrVirtueEn: 'Aishah said: "I know of no woman who was a greater blessing to her people than her."',
    sourceAr: 'صحيح مسلم (٢٧٢٦) وسنن أبي داود (٣٩٣١)',
    sourceEn: 'Sahih Muslim (2726) & Sunan Abi Dawud (3931)',
  },
  {
    id: 'mother-umm-habibah',
    group: 'mothers',
    nameAr: 'أم المؤمنين أم حبيبة (رملة بنت أبي سفيان) رضي الله عنها',
    nameEn: 'Umm Habibah (Ramlah bint Abi Sufyan)',
    epithetAr: 'الصابرة في هجرة الحبشة والغيورة على فراش النبوة',
    epithetEn: 'Steadfast Emigrant to Abyssinia',
    eraAr: 'توفيت ٤٤ هـ',
    eraEn: 'd. 44 AH',
    summaryAr: 'ثبتت على إسلامها في غربة الحبشة، فبعث النبي ﷺ إلى النجاشي فخطبها له وأكرمها أعظم إكرام، وروت أحاديث جليلة منها فضل السنن الرواتب.',
    summaryEn: 'Remained steadfast in faith while exiled in Abyssinia; honored in marriage through the Negus and transmitted the Hadith of the twelve daily Sunnah prayers.',
    biographyAr:
      'رملة بنت أبي سفيان القرشية، هاجرت بدينها إلى الحبشة فثبتها الله في محنة الغربة، فأرسل النبي ﷺ يخطبها وأصدقها النجاشي عنه وأرسلها مكرّمة إلى المدينة، وكان زواجها جسراً لترقيق قلوب قريش قبل فتح مكة. وهي التي روت حديث: «ما من عبد مسلم يصلي لله كل يوم ثنتي عشرة ركعة تطوعاً غير فريضة إلا بنى الله له بيتاً في الجنة».',
    biographyEn:
      'Exemplified courage during exile in Abyssinia; her marriage also helped soften Makkan hostility prior to the peaceful Conquest of Makkah.',
    highlightsAr: [
      'ثباتها العظيم على الإيمان في الغربة.',
      'روايتها لحديث السنن الرواتب الاثنتي عشرة وبيت الجنة.',
    ],
    highlightsEn: [
      'Unwavering faith during exile in Abyssinia.',
      'Transmitted the Hadith promising a home in Paradise for the twelve daily Sunnah prayers.',
    ],
    quoteOrVirtueAr: 'روت ﷺ: «من صلى اثنتي عشرة ركعة في يوم وليلة بُني له بهن بيت في الجنة» (صحيح مسلم ٧٢٨).',
    quoteOrVirtueEn: 'Narrated the Hadith of the twelve voluntary daily prayers (Sahih Muslim 728).',
    sourceAr: 'صحيح مسلم (٧٢٨) وسير أعلام النبلاء',
    sourceEn: 'Sahih Muslim (728) & Siyar A’lam an-Nubala',
  },
  {
    id: 'mother-safiyyah',
    group: 'mothers',
    nameAr: 'أم المؤمنين صفية بنت حيي رضي الله عنها',
    nameEn: 'Safiyyah bint Huyayy',
    epithetAr: 'الحليمة الصادقة ذات النسب النبوي',
    epithetEn: 'The Forbearing & Wise Mother of the Believers',
    eraAr: 'توفيت ٥٠ هـ',
    eraEn: 'd. 50 AH',
    summaryAr: 'من ذرية نبي الله هارون عليه السلام؛ اعتنقَت الإسلام بصدق وأعتقها النبي ﷺ وتزوجها وأكرمها، وكانت مشهورة بالحلم والرحمة والوفاء.',
    summaryEn: 'Descendant of Prophet Harun (Aaron) who embraced Islam sincerely; renowned for dignity, gentleness, and wisdom.',
    biographyAr:
      'صفية بنت حيي بن أخطب، أسلمت بعد خيبر فأعتقها النبي ﷺ وتزوجها وجعل عتقها صداقها، وكان يواسيها بلطفه البالغ قائلاً: «إنك لابنة نبي، وإن عمك لنبي، وإنك لتحت نبي». كانت حليمة عاقلة فاضلة، تحب الصدقة والإحسان وتواسي الناس في الشدائد.',
    biographyEn:
      'Comforted gently by the Prophet regarding her noble lineage from Prophets Harun and Musa, she became beloved for grace, intelligence, and quiet generosity.',
    highlightsAr: [
      'شهادة النبي ﷺ بصدقها وإكرامه الدائم لمشاعرها.',
      'حلمها وورعها وتصدقها ببيتها في حياتها.',
    ],
    highlightsEn: [
      'Deeply honored and comforted by the Prophet.',
      'Known for forbearance, sincerity, and generous charity.',
    ],
    quoteOrVirtueAr: 'قال لها ﷺ: «فإنك ابنة نبي، وإن عمك لنبي، وإنك لتحت نبي» (سنن الترمذي ٣٨٩٤ — صحيح).',
    quoteOrVirtueEn: '"You are the daughter of a prophet, your uncle was a prophet, and you are married to a prophet" (At-Tirmidhi).',
    sourceAr: 'صحيح البخاري (٢٢٣٥) وسنن الترمذي (٣٨٩٤)',
    sourceEn: 'Sahih al-Bukhari & Jami at-Tirmidhi',
  },
  {
    id: 'mother-maymunah',
    group: 'mothers',
    nameAr: 'أم المؤمنين ميمونة بنت الحارث رضي الله عنها',
    nameEn: 'Maymunah bint al-Harith',
    epithetAr: 'أتقاهن لله وأوصلهن للرحم',
    epithetEn: 'Most Devoted to Piety & Family Ties',
    eraAr: 'توفيت ٥١ هـ',
    eraEn: 'd. 51 AH',
    summaryAr: 'آخر من تزوجها النبي ﷺ في عمرة القضاء (٧ هـ)، وخالة عبد الله بن عباس وخالد بن الوليد، وشهدت لها السيدة عائشة بالتقوى وصلة الرحم.',
    summaryEn: 'Last woman married by the Prophet during the Compensatory Umrah, aunt of Ibn Abbas and Khalid ibn al-Walid, praised for piety and family devotion.',
    biographyAr:
      'ميمونة بنت الحارث الهلالية، تزوجها النبي ﷺ عام ٧ هـ، وكانت من أكثر الناس تقوى لله وحرصاً على صلة الرحم. روت أحاديث مهمة في الطهارة والغسل والعبادة وتعلّم منها ابن أختها حبر الأمة عبد الله بن عباس رضي الله عنهما، وتوفيت بسرف في نفس الموضع الذي بنى بها فيه رسول الله ﷺ.',
    biographyEn:
      'Praised by Aishah as among the most God-conscious and devoted to kinship; mentored her nephew Ibn Abbas and transmitted key rulings on ritual purity.',
    highlightsAr: [
      'شهادة السيدة عائشة لها بأنها من أتقاهن لله وأوصلهن للرحم.',
      'روايتها الدقيقة لصفة وضوء وغسل النبي ﷺ.',
    ],
    highlightsEn: [
      'Eulogized by Aishah for deep piety and upholding family ties.',
      'Preserved precise Prophetic teachings on purification.',
    ],
    quoteOrVirtueAr: 'قالت عائشة عند وفاتها: «أما إنها كانت من أتقانا لله وأوصلنا للرحم» (المستدرك وسير أعلام النبلاء).',
    quoteOrVirtueEn: 'Aishah remarked: "She was among the most God-conscious of us and most devoted to family ties."',
    sourceAr: 'صحيح البخاري (٢٤٩) وسير أعلام النبلاء',
    sourceEn: 'Sahih al-Bukhari (249) & Siyar A’lam an-Nubala',
  },
];

/**
 * Curated honorific order across all 40 individual biographies:
 * - 5 Caliphs (Abu Bakr, Umar, Uthman, Ali, Umar ibn Abd al-Aziz)
 * - 20 Individual Sahabah (remaining 6 of Ten Promised Paradise -> Abu Dharr -> Bilal -> Khalid -> Salman -> Hamzah -> Ja'far -> Zayd -> Ibn Mas'ud -> Mus'ab -> Mu'adh -> Ibn Abbas -> Ibn Umar -> Abu Hurairah -> Anas -> Sa'd ibn Mu'adh -> Suhayb -> Ammar)
 * - 11 Mothers of the Believers + 4 Noble Sahabiyyat (Fatimah, Asma, Nusaybah, Umm Sulaym)
 */
const PREFERRED_BIO_ORDER = [
  'abu-bakr',
  'umar-ibn-khattab',
  'uthman-ibn-affan',
  'ali-ibn-abi-talib',
  'umar-ibn-abdul-aziz',
  'abu-ubaydah',
  'talhah-ibn-ubaydullah',
  'zubayr-ibn-awwam',
  'abdurrahman-ibn-awf',
  'saad-ibn-abi-waqqas',
  'said-ibn-zayd',
  'abu-dharr-al-ghifari',
  'bilal-ibn-rabah',
  'khalid-ibn-walid',
  'salman-al-farisi',
  'hamzah-ibn-abdul-muttalib',
  'jafar-ibn-abi-talib',
  'zayd-ibn-harithah',
  'abdullah-ibn-masud',
  'musab-ibn-umayr',
  'muadh-ibn-jabal',
  'abdullah-ibn-abbas',
  'abdullah-ibn-umar',
  'abu-hurairah',
  'anas-ibn-malik',
  'saad-ibn-muadh',
  'suhayb-ar-rumi',
  'ammar-ibn-yasir',
  'mother-khadijah',
  'mother-sawdah',
  'mother-aishah',
  'mother-hafsah',
  'mother-zaynab-khuzaymah',
  'mother-umm-salamah',
  'mother-zaynab-jahsh',
  'mother-juwayriyah',
  'mother-umm-habibah',
  'mother-safiyyah',
  'mother-maymunah',
  'sahabiyyah-fatimah',
  'sahabiyyah-asma-bint-abi-bakr',
  'sahabiyyah-nusaybah',
  'sahabiyyah-umm-sulaym',
];

const _allBiosMap = new Map<string, BiographyProfile>();
for (const b of [...BASE_SEERAH_BIOGRAPHIES, ...EXTRA_SEERAH_BIOGRAPHIES]) {
  _allBiosMap.set(b.id, b);
}

export const SEERAH_BIOGRAPHIES: BiographyProfile[] = [
  ...PREFERRED_BIO_ORDER.map((id) => _allBiosMap.get(id)).filter(
    (b): b is BiographyProfile => Boolean(b)
  ),
  ...Array.from(_allBiosMap.values()).filter((b) => !PREFERRED_BIO_ORDER.includes(b.id)),
];

export function getCompanionIdentityCard(profile: BiographyProfile): CompanionIdentityCard {
  const exact = COMPANION_IDENTITY_CARDS[profile.id];
  if (exact) return exact;
  return {
    fullNameAr: profile.nameAr,
    fullNameEn: profile.nameEn,
    kunyahAndTitleAr: profile.epithetAr,
    kunyahAndTitleEn: profile.epithetEn,
    birthDeathAr: profile.eraAr,
    birthDeathEn: profile.eraEn,
    islamMilestoneAr: profile.summaryAr,
    islamMilestoneEn: profile.summaryEn,
    majorRoleAr: profile.highlightsAr[0] || profile.epithetAr,
    majorRoleEn: profile.highlightsEn[0] || profile.epithetEn,
    prophetTestimonyAr: profile.quoteOrVirtueAr,
    prophetTestimonyEn: profile.quoteOrVirtueEn,
  };
}

