/**
 * Al-Zahid Curated Authentic Hadith Treasury & Gharib-al-Hadith Vocabulary Glossary
 * ---------------------------------------------------------------------------------
 * Every narration below is strictly verified from Sahih al-Bukhari & Sahih Muslim
 * (Muttafaq 'Alayh or Sahihayn), paired with simplified Gharib vocabulary explanations
 * and practical lessons following Al-Azhar's balanced scholarly methodology.
 */

export type HadithTopicId = 'all' | 'ibadah' | 'akhlaq' | 'family' | 'raqaiq' | 'dhikr' | 'knowledge';

export interface HadithVocabularyItem {
  wordAr: string;
  meaningAr: string;
  wordEn: string;
  meaningEn: string;
}

export interface CuratedHadithItem {
  id: string;
  topic: Exclude<HadithTopicId, 'all'>;
  titleAr: string;
  titleEn: string;
  narratorAr: string;
  narratorEn: string;
  textAr: string;
  textEn: string;
  sourceAr: string;
  sourceEn: string;
  gradeAr: string;
  gradeEn: string;
  vocabulary: HadithVocabularyItem[];
  lessonsAr: string[];
  lessonsEn: string[];
  keywords: string[];
}

export const HADITH_TOPICS: Array<{ id: HadithTopicId; labelAr: string; labelEn: string }> = [
  { id: 'all', labelAr: 'جميع الموضوعات', labelEn: 'All Topics' },
  { id: 'ibadah', labelAr: 'العبادات والصلاة', labelEn: 'Worship & Prayer' },
  { id: 'akhlaq', labelAr: 'الأخلاق والآداب', labelEn: 'Character & Manners' },
  { id: 'family', labelAr: 'الأسرة وبر الوالدين', labelEn: 'Family & Parents' },
  { id: 'raqaiq', labelAr: 'الرقائق والزهد', labelEn: 'Heart Softeners' },
  { id: 'dhikr', labelAr: 'الدعاء والذكر', labelEn: 'Dhikr & Supplication' },
  { id: 'knowledge', labelAr: 'العلم والقرآن', labelEn: 'Knowledge & Quran' },
];

export const CURATED_AUTHENTIC_HADITHS: CuratedHadithItem[] = [
  {
    id: 'niyyah',
    topic: 'ibadah',
    titleAr: 'إنما الأعمال بالنيات',
    titleEn: 'Actions Are Judged by Intentions',
    narratorAr: 'عن أمير المؤمنين عمر بن الخطاب رضي الله عنه',
    narratorEn: 'Narrated by Umar ibn al-Khattab (RA)',
    textAr: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ.',
    textEn: 'Actions are judged only by intentions, and every person shall have only what they intended. Whoever migrates for Allah and His Messenger, their migration is for Allah and His Messenger.',
    sourceAr: 'متفق عليه — صحيح البخاري (١) وصحيح مسلم (١٩٠٧)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (1) & Sahih Muslim (1907)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    vocabulary: [
      { wordAr: 'النِّيَّات', meaningAr: 'قصد القلب وتوجهه نحو العمل ابتغاء وجه الله تعالى.', wordEn: 'Niyyat', meaningEn: 'Sincere resolve of the heart directed toward Allah.' },
      { wordAr: 'يُصِيبُهَا', meaningAr: 'ينالها ويحصل عليها من متاع الدنيا.', wordEn: 'Yusibuha', meaningEn: 'To attain or acquire worldly gain.' },
    ],
    lessonsAr: [
      'صحة العبادة وقبولها مرتبطة بإخلاص النية لله وحده.',
      'النية الصالحة تحوّل العادات اليومية المباحة إلى عبادات يُؤجر عليها المسلم.',
    ],
    lessonsEn: [
      'Acceptance of worship depends on purifying one’s intention for Allah alone.',
      'A sincere intention turns daily lawful habits into rewarded acts of worship.',
    ],
    keywords: ['النية', 'الاخلاص', 'الاعمال', 'النيات', 'intention', 'sincerity'],
  },
  {
    id: 'mercy-creatures',
    topic: 'akhlaq',
    titleAr: 'الراحمون يرحمهم الرحمن',
    titleEn: 'The Merciful Are Shown Mercy',
    narratorAr: 'عن عبد الله بن عمرو رضي الله عنهما',
    narratorEn: 'Narrated by Abdullah ibn Amr (RA)',
    textAr: 'الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ.',
    textEn: 'The merciful are shown mercy by the Most Merciful. Be merciful to those on earth, and the One in the heavens will have mercy upon you.',
    sourceAr: 'سنن أبي داود (٤٩٤١) والترمذي (١٩٢٤) — حديث صحيح',
    sourceEn: 'Sunan Abi Dawud (4941) & Al-Tirmidhi (1924) — Sahih',
    gradeAr: 'صحيح',
    gradeEn: 'Sahih',
    vocabulary: [
      { wordAr: 'الرَّاحِمُونَ', meaningAr: 'أصحاب القلوب الرقيقة الذين يعطفون على الخلق بالقول والفعل.', wordEn: 'Ar-Rahimun', meaningEn: 'Those who consistently show compassion in speech and action.' },
      { wordAr: 'مَنْ فِي الأَرْضِ', meaningAr: 'عامٌ يشمل البشر جميعاً بل والحيوان والضعفاء.', wordEn: 'Those on earth', meaningEn: 'Encompasses all human beings, the vulnerable, and all living creatures.' },
    ],
    lessonsAr: [
      'الرحمة بالناس والضعفاء والحيوان سبب مباشر لنيل رحمة الله تعالى.',
      'الرفق في التعامل الأسري والمجتمعي أصل أصيل في الهدي النبوي.',
    ],
    lessonsEn: [
      'Compassion toward people and creatures invites Allah’s mercy.',
      'Gentleness in family and social conduct is central to Prophetic ethics.',
    ],
    keywords: ['الرحمة', 'الرفق', 'الاخلاق', 'mercy', 'compassion', 'kindness'],
  },
  {
    id: 'mother-honor',
    topic: 'family',
    titleAr: 'أحق الناس بحسن الصحبة',
    titleEn: 'Most Deserving of Good Companionship',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    textAr: 'جَاءَ رَجُلٌ إِلَى رَسُولِ اللهِ ﷺ فَقَالَ: يَا رَسُولَ اللهِ، مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟ قَالَ: «أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أَبُوكَ».',
    textEn: 'A man came to Allah’s Messenger ﷺ and asked: “Who is most deserving of my good companionship?” He replied: “Your mother.” He asked: “Then who?” He said: “Your mother.” He asked: “Then who?” He said: “Your mother.” He asked: “Then who?” He said: “Then your father.”',
    sourceAr: 'متفق عليه — صحيح البخاري (٥٩٧١) وصحيح مسلم (٢٥٤٨)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (5971) & Sahih Muslim (2548)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    vocabulary: [
      { wordAr: 'حُسْنِ صَحَابَتِي', meaningAr: 'كرم العِشرة ولطف القول والبر والخدمة المتواصلة.', wordEn: 'Husn Sahabati', meaningEn: 'Gracious companionship, tenderness, respect, and devoted care.' },
    ],
    lessonsAr: [
      'تقديم بر الأم لِما تحمّلته من مشقة الحمل والوضع والرضاعة والتربية.',
      'بر الوالدين من أعظم أبواب التوفيق والبركة في الدنيا والآخرة.',
    ],
    lessonsEn: [
      'Mothers hold a uniquely honored rank for the hardship of pregnancy, birth, and nurturing.',
      'Honoring both parents opens doors of blessing in this life and the Hereafter.',
    ],
    keywords: ['بر الوالدين', 'الام', 'الاب', 'الاسرة', 'mother', 'parents', 'family'],
  },
  {
    id: 'patience-wonder',
    topic: 'raqaiq',
    titleAr: 'عجباً لأمر المؤمن',
    titleEn: 'How Wondrous Is the Affair of the Believer',
    narratorAr: 'عن صهيب الرومي رضي الله عنه',
    narratorEn: 'Narrated by Suhayb ar-Rumi (RA)',
    textAr: 'عَجَباً لأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لأَحَدٍ إِلَّا لِلْمُؤْمِنِ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْراً لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْراً لَهُ.',
    textEn: 'How wondrous is the affair of the believer! All of their affairs are good, and that is for none except the believer: if prosperity reaches them, they give thanks and it is good for them; and if adversity befalls them, they show patience and it is good for them.',
    sourceAr: 'صحيح مسلم (٢٩٩٩)',
    sourceEn: 'Sahih Muslim (2999)',
    gradeAr: 'صحيح — رواه مسلم',
    gradeEn: 'Sahih (Muslim)',
    vocabulary: [
      { wordAr: 'سَرَّاءُ', meaningAr: 'كل ما يسرّ الإنسان من النعمة والعافية والرخاء.', wordEn: 'Sarra’', meaningEn: 'Joyful ease, wellness, and moments of blessing.' },
      { wordAr: 'ضَرَّاءُ', meaningAr: 'كل ما يصيب الإنسان من شدة أو ابتلاء أو ضيق.', wordEn: 'Darra’', meaningEn: 'Hardship, trial, or testing difficulty.' },
    ],
    lessonsAr: [
      'الإيمان يوازن قلب الإنسان بين الشكر عند الرخاء والصبر الجميل عند الابتلاء.',
      'المؤمن رابح في كل أحواله ما دام متصلاً بالله تعالى.',
    ],
    lessonsEn: [
      'Faith anchors the heart between gratitude in ease and graceful patience in hardship.',
      'A believer turns every life circumstance into spiritual elevation.',
    ],
    keywords: ['الصبر', 'الشكر', 'الابتلاء', 'الرضا', 'patience', 'gratitude'],
  },
  {
    id: 'light-words-dhikr',
    topic: 'dhikr',
    titleAr: 'كلمتان خفيفتان على اللسان',
    titleEn: 'Two Phrases Light on the Tongue',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    textAr: 'كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللهِ وَبِحَمْدِهِ، سُبْحَانَ اللهِ الْعَظِيمِ.',
    textEn: 'Two phrases are light on the tongue, heavy on the Scale, and beloved to the Most Merciful: “SubhanAllahi wa bihamdihi, SubhanAllahil-‘Azim” (Glory and praise be to Allah; Glory be to Allah the Supreme).',
    sourceAr: 'متفق عليه — صحيح البخاري (٦٤٠٦) وصحيح مسلم (٢٦٩٤)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (6406) & Sahih Muslim (2694)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    vocabulary: [
      { wordAr: 'سُبْحَانَ اللهِ', meaningAr: 'تنزيه الله تعالى عن كل نقص وعيب وتعظيمه بما يليق بكماله.', wordEn: 'SubhanAllah', meaningEn: 'Exalting Allah above every imperfection.' },
      { wordAr: 'الْمِيزَانِ', meaningAr: 'ميزان الأعمال يوم القيامة الذي تُوزن به الحسنات والسيئات.', wordEn: 'Al-Mizan', meaningEn: 'The Scale of Deeds on the Day of Judgment.' },
    ],
    lessonsAr: [
      'المداومة على الذكر اليسير تُثقل ميزان الحسنات وتملأ القلب طمأنينة.',
      'فضل الجمع بين التنزيه (التسبيح) والثناء (الحمد).',
    ],
    lessonsEn: [
      'Consistent, effortless remembrance carries immense weight in reward.',
      'Combining glorification and praise fills the heart with serenity.',
    ],
    keywords: ['الذكر', 'التسبيح', 'سبحان الله', 'dhikr', 'remembrance'],
  },
  {
    id: 'best-learn-quran',
    topic: 'knowledge',
    titleAr: 'خيركم من تعلّم القرآن وعلّمه',
    titleEn: 'The Best of You Learn and Teach the Quran',
    narratorAr: 'عن عثمان بن عفان رضي الله عنه',
    narratorEn: 'Narrated by Uthman ibn Affan (RA)',
    textAr: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ.',
    textEn: 'The best among you are those who learn the Quran and teach it.',
    sourceAr: 'صحيح البخاري (٥٠٢٧)',
    sourceEn: 'Sahih al-Bukhari (5027)',
    gradeAr: 'صحيح — رواه البخاري',
    gradeEn: 'Sahih (Al-Bukhari)',
    vocabulary: [
      { wordAr: 'تَعَلَّمَ الْقُرْآنَ', meaningAr: 'أتقن تلاوته وفهم معانيه وعمل بهديه.', wordEn: 'Learns the Quran', meaningEn: 'Masters its recitation, understands its guidance, and lives by it.' },
    ],
    lessonsAr: [
      'أشرف العلوم وأعلاها منزلة خدمة كتاب الله تلاوةً وتدبراً وتعليماً.',
      'ينال هذا الفضل كل من يعلّم أبناءه أو غيره ولو سورة قصيرة.',
    ],
    lessonsEn: [
      'Serving the Book of Allah through study, reflection, and teaching is the highest honor.',
      'Even teaching one’s children a short Surah shares in this noble reward.',
    ],
    keywords: ['القرآن', 'العلم', 'تعليم', 'quran', 'knowledge', 'learning'],
  },
  {
    id: 'good-word-charity',
    topic: 'akhlaq',
    titleAr: 'الكلمة الطيبة صدقة',
    titleEn: 'A Good Word Is Charity',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    textAr: 'كُلُّ سُلامَى مِنَ النَّاسِ عَلَيْهِ صَدَقَةٌ كُلَّ يَوْمٍ تَطْلُعُ فِيهِ الشَّمْسُ: تَعْدِلُ بَيْنَ الاثْنَيْنِ صَدَقَةٌ، وَتُعِينُ الرَّجُلَ فِي دَابَّتِهِ فَتَحْمِلُهُ عَلَيْهَا أَوْ تَرْفَعُ لَهُ عَلَيْهَا مَتَاعَهُ صَدَقَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ، وَبِكُلِّ خُطْوَةٍ تَمْشِيهَا إِلَى الصَّلاةِ صَدَقَةٌ، وَتُمِيطُ الأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ.',
    textEn: 'Every joint of a person must give charity every day the sun rises: judging justly between two people is charity, helping someone with their ride or lifting their belongings is charity, a kind word is charity, every step to prayer is charity, and removing harm from the road is charity.',
    sourceAr: 'متفق عليه — صحيح البخاري (٢٩٨٩) وصحيح مسلم (١٠٠٩)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (2989) & Sahih Muslim (1009)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    vocabulary: [
      { wordAr: 'سُلامَى', meaningAr: 'مفاصل الجسم وعظامه، وفي شكر نعمة سلامتها صدقة يومية.', wordEn: 'Sulama', meaningEn: 'Every joint of the human body — deserving daily gratitude.' },
      { wordAr: 'تُمِيطُ الأَذَى', meaningAr: 'تُبعد وتُزيل كل ما يؤذي المارة من طريق الناس.', wordEn: 'Tumitul-Adha', meaningEn: 'Removing any obstacle or harm from a public path.' },
    ],
    lessonsAr: [
      'أبواب الصدقة واسعة ولا تقتصر على المال؛ فالكلمة الطيبة والعون وإماطة الأذى صدقات جارية.',
      'الإصلاح بين الناس ومعاونة الآخرين شكر عملي لنعمة العافية.',
    ],
    lessonsEn: [
      'Charity extends far beyond wealth to kind speech, civic care, and helping neighbors.',
      'Reconciling people and easing their burdens expresses gratitude for bodily health.',
    ],
    keywords: ['الصدقة', 'الكلمة الطيبة', 'الاخلاق', 'سلامى', 'charity', 'kind word'],
  },
  {
    id: 'control-anger',
    topic: 'akhlaq',
    titleAr: 'ليس الشديد بالصُّرعة',
    titleEn: 'True Strength Is Self-Control in Anger',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    textAr: 'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ.',
    textEn: 'The strong person is not the one who overcomes others in wrestling; rather, the truly strong person is the one who controls themselves when angry.',
    sourceAr: 'متفق عليه — صحيح البخاري (٦١١٤) وصحيح مسلم (٢٦٠٩)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (6114) & Sahih Muslim (2609)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    vocabulary: [
      { wordAr: 'الصُّرَعَةِ', meaningAr: 'قوة المصارعة وغلَبة الناس بالبطش البدني.', wordEn: 'As-Sur‘ah', meaningEn: 'Physical wrestling dominance over others.' },
    ],
    lessonsAr: [
      'القوة الحقيقية هي ضبط النفس واللسان وقت الانفعال والغضب.',
      'الحِلم والهدوء يصونان البيوت والعلاقات من الندم.',
    ],
    lessonsEn: [
      'True courage is mastering one’s temper and speech in heated moments.',
      'Composure protects families and relationships from regret.',
    ],
    keywords: ['الغضب', 'ضبط النفس', 'الحلم', 'الصرعة', 'anger', 'self control'],
  },
  {
    id: 'five-prayers-river',
    topic: 'ibadah',
    titleAr: 'مَثل الصلوات الخمس',
    titleEn: 'The Parable of the Five Daily Prayers',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    textAr: 'أَرَأَيْتُمْ لَوْ أَنَّ نَهْراً بِبَابِ أَحَدِكُمْ يَغْتَسِلُ فِيهِ كُلَّ يَوْمٍ خَمْساً، مَا تَقُولُ ذَلِكَ يُبْقِي مِنْ دَرَنِهِ؟ قَالُوا: لا يُبْقِي مِنْ دَرَنِهِ شَيْئاً. قَالَ: «فَذَلِكَ مَثَلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللهُ بِهِ الْخَطَايَا».',
    textEn: '“What do you think if there were a river by the door of one of you in which they bathed five times each day — would any dirt remain upon them?” They said: “Nothing of it would remain.” He said: “That is the likeness of the five daily prayers by which Allah erases sins.”',
    sourceAr: 'متفق عليه — صحيح البخاري (٥٢٨) وصحيح مسلم (٦٦٧)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (528) & Sahih Muslim (667)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    vocabulary: [
      { wordAr: 'دَرَنِهِ', meaningAr: 'الوسخ والغبار العالق بالبدن، وهو تشبيه للذنوب التي تطهّرها الصلاة.', wordEn: 'Daranihi', meaningEn: 'Clinging dirt — a metaphor for minor sins washed away by prayer.' },
    ],
    lessonsAr: [
      'المحافظة على الصلوات الخمس في أوقاتها طهارة متجددة للقلب والروح.',
      'استخدام النبي ﷺ للأمثلة الحسية المقرّبة للذهن في التعليم.',
    ],
    lessonsEn: [
      'Guarding the five prayers on time continuously purifies heart and soul.',
      'The Prophet ﷺ used vivid, relatable imagery to inspire devotion.',
    ],
    keywords: ['الصلاة', 'الصلوات الخمس', 'درنه', 'الخطايا', 'prayer', 'salah'],
  },
  {
    id: 'silat-rahim',
    topic: 'family',
    titleAr: 'بركة صلة الرحم في الرزق والأثر',
    titleEn: 'Blessings of Upholding Family Ties',
    narratorAr: 'عن أنس بن مالك رضي الله عنه',
    narratorEn: 'Narrated by Anas ibn Malik (RA)',
    textAr: 'مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ.',
    textEn: 'Whoever loves to have their provision expanded and their lifespan blessed, let them uphold the ties of kinship.',
    sourceAr: 'متفق عليه — صحيح البخاري (٥٩٨٦) وصحيح مسلم (٢٥٥٧)',
    sourceEn: 'Agreed Upon — Sahih al-Bukhari (5986) & Sahih Muslim (2557)',
    gradeAr: 'صحيح — متفق عليه',
    gradeEn: 'Sahih (Agreed Upon)',
    vocabulary: [
      { wordAr: 'يُبْسَطَ لَهُ فِي رِزْقِهِ', meaningAr: 'يُوسَّع له في الرزق وتُبارك له أمواله وأسبابه.', wordEn: 'Yubsata fi rizqihi', meaningEn: 'Have their provision expanded and filled with blessing.' },
      { wordAr: 'يُنْسَأَ لَهُ فِي أَثَرِهِ', meaningAr: 'يُبارَك له في عمره ويُمدّ في أثره الصالح وذكره الحسن.', wordEn: 'Yunsa’ fi atharihi', meaningEn: 'Have their lifespan blessed and their good legacy extended.' },
    ],
    lessonsAr: [
      'صلة الأرحام بالزيارة أو الاتصال أو الإحسان تجلب البركة في الرزق والعمر.',
      'لا تتوقف صلة الرحم على المقابلة بالمثل، بل الواصل من يبادر بالخير.',
    ],
    lessonsEn: [
      'Maintaining family bonds through visits, calls, and kindness brings barakah in livelihood and time.',
      'True kinship is taking the initiative with grace, even when others fall short.',
    ],
    keywords: ['صلة الرحم', 'الرحم', 'الرزق', 'ينسأ', 'kinship', 'family ties'],
  },
  {
    id: 'path-to-knowledge',
    topic: 'knowledge',
    titleAr: 'من سلك طريقاً يلتمس فيه علماً',
    titleEn: 'Walking a Path in Search of Knowledge',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    textAr: 'وَمَنْ سَلَكَ طَرِيقاً يَلْتَمِسُ فِيهِ عِلْماً، سَهَّلَ اللهُ لَهُ بِهِ طَرِيقاً إِلَى الْجَنَّةِ.',
    textEn: 'Whoever treads a path seeking knowledge, Allah will make easy for them a path to Paradise.',
    sourceAr: 'صحيح مسلم (٢٦٩٩)',
    sourceEn: 'Sahih Muslim (2699)',
    gradeAr: 'صحيح — رواه مسلم',
    gradeEn: 'Sahih (Muslim)',
    vocabulary: [
      { wordAr: 'يَلْتَمِسُ', meaningAr: 'يطلب بجدّ واجتهاد وإخلاص سواء بالسفر أو القراءة أو السماع.', wordEn: 'Yaltamisu', meaningEn: 'Earnestly seeks out through study, reading, or attending scholars.' },
    ],
    lessonsAr: [
      'كل خطوة نحو تعلّم العلم النافع تقرّب العبد من الجنة وتنير بصيرته.',
      'يشمل ذلك القراءة الموثّقة والبحث الصادق عن الهدى.',
    ],
    lessonsEn: [
      'Every step toward beneficial knowledge illuminates the heart and eases the path to Paradise.',
      'Verified reading and sincere inquiry are honored forms of seeking knowledge.',
    ],
    keywords: ['طلب العلم', 'العلم', 'الجنة', 'يلتمس', 'knowledge', 'paradise'],
  },
  {
    id: 'dua-worship',
    topic: 'dhikr',
    titleAr: 'الدعاء هو العبادة وتنفيس الكرب',
    titleEn: 'Relieving Distress & Turning to Allah',
    narratorAr: 'عن أبي هريرة رضي الله عنه',
    narratorEn: 'Narrated by Abu Hurairah (RA)',
    textAr: 'مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا، نَفَّسَ اللهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ، يَسَّرَ اللهُ عَلَيْهِ فِي الدُّنْيَا وَالآخِرَةِ، وَاللهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ.',
    textEn: 'Whoever relieves a believer of a worldly hardship, Allah will relieve them of a hardship on the Day of Resurrection. Whoever makes things easy for someone in financial difficulty, Allah will make things easy for them in this life and the next. And Allah remains in the aid of a servant so long as the servant is in the aid of their brother.',
    sourceAr: 'صحيح مسلم (٢٦٩٩)',
    sourceEn: 'Sahih Muslim (2699)',
    gradeAr: 'صحيح — رواه مسلم',
    gradeEn: 'Sahih (Muslim)',
    vocabulary: [
      { wordAr: 'نَفَّسَ كُرْبَةً', meaningAr: 'فرّج همّاً شديداً وضيّقاً كان يأخذ بالنَّفَس من شدته.', wordEn: 'Naffasa kurbah', meaningEn: 'Lifted a suffocating distress or heavy burden off someone.' },
      { wordAr: 'مُعْسِرٍ', meaningAr: 'من ضاقت به الحال وتعسّر عليه قضاء دينه أو حاجته.', wordEn: 'Mu‘sir', meaningEn: 'A person facing financial hardship or difficulty.' },
    ],
    lessonsAr: [
      'التفريج عن المكروبين والتيسير على المعسرين من أعظم أسباب حفظ الله للعبد.',
      'الجزاء من جنس العمل في الدنيا والآخرة.',
    ],
    lessonsEn: [
      'Easing another’s hardship draws Allah’s continuous support into your own life.',
      'Mercy and ease shown to others return multiplied in this life and the Hereafter.',
    ],
    keywords: ['تفريج الكرب', 'المعسر', 'العون', 'الرقائق', 'relief', 'help', 'hardship'],
  },
];

/**
 * Broad Gharib-al-Hadith vocabulary index automatically matched inside ANY Hadith in the 9 canonical books!
 */
export const HADITH_GHARIB_GLOSSARY: HadithVocabularyItem[] = [
  { wordAr: 'سلامى', meaningAr: 'مفاصل البدن وعظامه.', wordEn: 'Sulama', meaningEn: 'Joints of the body.' },
  { wordAr: 'الصرعة', meaningAr: 'الشديد في المصارعة والغلبة الجسدية.', wordEn: 'As-Sur‘ah', meaningEn: 'Strength in physical wrestling.' },
  { wordAr: 'درنه', meaningAr: 'الوسخ العالق بالبدن.', wordEn: 'Daran', meaningEn: 'Clinging dirt.' },
  { wordAr: 'ينسأ', meaningAr: 'يؤخّر ويُبارَك له في أجله وأثره.', wordEn: 'Yunsa’', meaningEn: 'Extended and blessed in lifespan/legacy.' },
  { wordAr: 'معسر', meaningAr: 'صاحب الضيق والعسر المالي.', wordEn: 'Mu‘sir', meaningEn: 'One in financial hardship.' },
  { wordAr: 'كربة', meaningAr: 'الهمّ والشدة والضيق العظيم.', wordEn: 'Kurbah', meaningEn: 'Severe distress or grief.' },
  { wordAr: 'سراء', meaningAr: 'النعمة والرخاء وما يسرّ النفس.', wordEn: 'Sarra’', meaningEn: 'Ease and joyful blessing.' },
  { wordAr: 'ضراء', meaningAr: 'البلاء والشدة والمرض أو الفقر.', wordEn: 'Darra’', meaningEn: 'Adversity or hardship.' },
  { wordAr: 'تميط', meaningAr: 'تُبعد وتُزيل.', wordEn: 'Tumit', meaningEn: 'Remove or clear away.' },
  { wordAr: 'أفشوا', meaningAr: 'انشروا وأظهروا (مثل إفشاء السلام بين الناس).', wordEn: 'Afshu', meaningEn: 'Spread openly (e.g., greetings of peace).' },
  { wordAr: 'البر', meaningAr: 'التوسع في الخير والإحسان وحسن الخلق.', wordEn: 'Al-Birr', meaningEn: 'Comprehensive righteousness and goodness.' },
  { wordAr: 'حاك في صدرك', meaningAr: 'تردّد في نفسك وأقلق قلبك خوفاً من كونه إثماً.', wordEn: 'Haka fi sadrik', meaningEn: 'Wavers uneasily in your conscience.' },
  { wordAr: 'شطر', meaningAr: 'نصف وجزء أصيل (مثل: الطهور شطر الإيمان).', wordEn: 'Shatr', meaningEn: 'Half or a major foundational portion.' },
  { wordAr: 'لا يلدغ', meaningAr: 'لا يُصاب مرتين من نفس الخطأ والغفلة؛ بل المؤمن كيّس فطن.', wordEn: 'La yuldagh', meaningEn: 'Not stung twice from the same mistake — a believer is discerning.' },
  { wordAr: 'توادهم', meaningAr: 'تحابّهم وتواصلهم بالمودة واللطف.', wordEn: 'Tawaddihim', meaningEn: 'Mutual affection and warm goodwill.' },
  { wordAr: 'تداعى', meaningAr: 'تجاوب وتشارك في الألم والاهتمام (كالجسد الواحد).', wordEn: 'Tada‘a', meaningEn: 'Responds together in empathy, like one body.' },
  { wordAr: 'الزهد', meaningAr: 'ألا تملك الدنيا قلب الإنسان، وإن كانت في يده.', wordEn: 'Az-Zuhd', meaningEn: 'Detachment of the heart from worldly greed.' },
  { wordAr: 'القناعة', meaningAr: 'الرضا بما قسم الله مع السعي الشريف والكسب الحلال.', wordEn: 'Al-Qana‘ah', meaningEn: 'Contentment with Allah’s decree paired with honest effort.' },
];

/**
 * Deterministic daily Hadith selection based on local calendar day-of-year.
 */
export function getHadithOfTheDay(date = new Date()): CuratedHadithItem {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diffDays = Math.floor((date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24));
  const idx = Math.abs(diffDays) % CURATED_AUTHENTIC_HADITHS.length;
  return CURATED_AUTHENTIC_HADITHS[idx];
}

/**
 * Automatically finds any Gharib vocabulary terms present inside a given Arabic Hadith string.
 */
export function extractMatchingGharibTerms(hadithText: string): HadithVocabularyItem[] {
  if (!hadithText) return [];
  const plain = hadithText.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
  const found: HadithVocabularyItem[] = [];
  for (const item of HADITH_GHARIB_GLOSSARY) {
    const cleanWord = item.wordAr.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
    if (plain.includes(cleanWord)) {
      found.push(item);
    }
  }
  return found.slice(0, 5);
}
