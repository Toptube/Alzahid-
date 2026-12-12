export type FatwaAuthorityId = 'dar_ifta' | 'azhar_fatwa' | 'grand_scholars';
export type FatwaCategoryId = 'worship' | 'transactions' | 'family' | 'contemporary' | 'fasting_itikaf';

export interface VerifiedFatwaRecord {
  id: string;
  authority: FatwaAuthorityId;
  category: FatwaCategoryId;
  questionAr: string;
  questionEn: string;
  rulingSummaryAr: string;
  rulingSummaryEn: string;
  detailsAr: string;
  detailsEn: string;
  evidenceAr: string;
  evidenceEn: string;
  sourceRefAr: string;
  sourceRefEn: string;
}

export const FATWA_AUTHORITIES: Array<{ id: FatwaAuthorityId | 'all'; ar: string; en: string }> = [
  { id: 'all', ar: 'جميع الجهات المعتمدة', en: 'All Authorities' },
  { id: 'dar_ifta', ar: 'دار الإفتاء المصرية', en: 'Dar al-Ifta al-Misriyyah' },
  { id: 'azhar_fatwa', ar: 'مركز الأزهر العالمي للفتوى', en: 'Al-Azhar Global Fatwa Center' },
  { id: 'grand_scholars', ar: 'فتاوى كبار العلماء', en: 'Grand Scholars’ Fatwas' },
];

export const FATWA_CATEGORIES: Array<{ id: FatwaCategoryId | 'all'; ar: string; en: string }> = [
  { id: 'all', ar: 'كل الأبواب', en: 'All Topics' },
  { id: 'worship', ar: 'العبادات والطهارة', en: 'Worship & Purification' },
  { id: 'fasting_itikaf', ar: 'فقه الصيام والاعتكاف', en: 'Fasting & I’tikaf' },
  { id: 'transactions', ar: 'المعاملات والبنوك والعمل', en: 'Finance & Work' },
  { id: 'family', ar: 'الأسرة والزواج والوالدين', en: 'Family & Marriage' },
  { id: 'contemporary', ar: 'النوازل المعاصرة', en: 'Contemporary Issues' },
];

/**
 * Verified scholarly rulings & concise Al-Azhar / Dar al-Ifta Fatwas across worship,
 * fasting/I'tikaf, transactions, family, and modern life.
 */
export const VERIFIED_FATWAS: VerifiedFatwaRecord[] = [
  {
    id: 'fatwa-01-wiping-socks',
    authority: 'dar_ifta',
    category: 'worship',
    questionAr: 'ما حكم المسح على الجورب (الشراب) العادي في الوضوء؟',
    questionEn: 'What is the ruling on wiping over modern socks during Wudu?',
    rulingSummaryAr: 'يجوز المسح على الجورب الساتر لمحل الفرض إذا لُبس على طهارة كاملة، يوماً وليلة للمقيم وثلاثة أيام بلياليها للمسافر.',
    rulingSummaryEn: 'Permissible when worn in a state of complete ritual purity covering the ankles: 24 hours for residents, 72 hours for travelers.',
    detailsAr:
      'قررت دار الإفتاء المصرية جواز المسح على الجورب (الشراب) المتعارف عليه اليوم سواء كان من القطن أو الصوف أو غيرهما ما دام يستر القدم إلى الكعبين ولا يشفّ عن البشرة، وذلك تيسيراً ورفعاً للحرج، وتبدأ المدة من أول مسح بعد الحدث.',
    detailsEn:
      'Dar al-Ifta al-Misriyyah affirms the permissibility of wiping over regular opaque cotton or wool socks covering the ankles when put on after full Wudu, beginning from the first wipe after minor impurity.',
    evidenceAr: 'حديث المغيرة بن شعبة رضي الله عنه: «أنه ﷺ توضأ ومسح على الجوربين والنعلين» (رواه الترمذي وصححه).',
    evidenceEn: 'Hadith of Al-Mughirah ibn Shu’bah (At-Tirmidhi, Sahih).',
    sourceRefAr: 'دار الإفتاء المصرية — الفتوى المعتمدة في المسح على الجوربين',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Verified Ruling on Wiping Over Socks',
  },
  {
    id: 'fatwa-02-missed-prayers',
    authority: 'azhar_fatwa',
    category: 'worship',
    questionAr: 'كيف يقضي المسلم الصلوات الفائتة لسنوات سابقة؟',
    questionEn: 'How should a Muslim make up missed prayers from previous years?',
    rulingSummaryAr: 'يتوب إلى الله توبة نصوحاً ويبدأ بقضاء الصلوات الفائتة تدريجياً مع كل صلاة حاضرة قدر استطاعته دون مشقة.',
    rulingSummaryEn: 'Repent sincerely and steadily make up missed prayers alongside current daily prayers according to capacity without undue hardship.',
    detailsAr:
      'أوضح مركز الأزهر العالمي للفتوى الإلكترونية أن من فاتته صلوات كثيرة لا يعلم عددها بدقة يجتهد في تقديرها، ثم يصلي مع كل فرض حاضر فرضاً فائتاً (أو أكثر حسب طاقته) بنية القضاء حتى يغلب على ظنه براءة ذمته، مع الاستكثار من الاستغفار.',
    detailsEn:
      'Al-Azhar Global Fatwa Center advises estimating missed prayers reasonably and praying one missed prayer alongside each current obligatory prayer until one feels confident the obligation is fulfilled.',
    evidenceAr: 'قوله ﷺ: «فَدَيْنُ اللَّهِ أَحَقُّ أَنْ يُقْضَى» (متفق عليه).',
    evidenceEn: 'Prophetic Hadith: "Allah’s right is most deserving of fulfillment" (Agreed Upon).',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — باب قضاء الفوائت',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Making Up Missed Prayers',
  },
  {
    id: 'fatwa-03-fasting-medical',
    authority: 'dar_ifta',
    category: 'fasting_itikaf',
    questionAr: 'ما هي المفطرات الطبية وما الذي لا يُفطر الصائم (القطرة، الحقن، معجون الأسنان، بخاخ الربو)؟',
    questionEn: 'Which medical treatments break or do not break the fast?',
    rulingSummaryAr: 'الحقن العلاجية (عضل أو وريد غير المغذية)، قطرة العين، تحليل الدم، ومعجون الأسنان دون بلعه لا تُفطر الصائم.',
    rulingSummaryEn: 'Non-nutritive injections, eye drops, blood tests, and brushing teeth without swallowing do not invalidate the fast.',
    detailsAr:
      'أقرت دار الإفتاء المصرية ومجمع البحوث الإسلامية بالأزهر أن الحقن العلاجية (العضلية والوريدية وتحت الجلد كالأنسولين)، وسحب عينة الدم، وقطرة العين، وفرشاة ومعجون الأسنان مع الاحتراز من البلع لا تُفسد الصوم. أما الحقن المغذية فتُفطر، وكذلك تعمد ابتلاع شيء يصل إلى الجوف. وبخصوص بخاخ الربو فالأحوط القضاء عند الاستطاعة، ومن كان مرضه مزمناً لا يُرجى برؤه يُفطر ويُخرج الفدية إطعام مسكين عن كل يوم.',
    detailsEn:
      'Dar al-Ifta and Al-Azhar confirm that non-nutritive injections (including insulin), blood tests, eye drops, and toothpaste (without swallowing) do not break the fast. Patients with chronic conditions unable to fast pay the Fidyah (feeding one person in need per missed day).',
    evidenceAr: 'قوله تعالى: ﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾ (سورة البقرة: ١٨٥).',
    evidenceEn: 'Quran (2:185): Allah intends ease for you and does not intend hardship.',
    sourceRefAr: 'دار الإفتاء المصرية ومجمع البحوث الإسلامية بالأزهر الشريف',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah & Al-Azhar Islamic Research Academy',
  },
  {
    id: 'fatwa-04-itikaf-laylat-qadr',
    authority: 'azhar_fatwa',
    category: 'fasting_itikaf',
    questionAr: 'ما ضوابط الاعتكاف في العشر الأواخر من رمضان وهل يجوز الاعتكاف لوقت قصير؟',
    questionEn: 'What are the rules of I’tikaf in the last ten nights of Ramadan?',
    rulingSummaryAr: 'الاعتكاف سنة مؤكدة في العشر الأواخر، ويجوز الاعتكاف بأي مدة ولو لساعة أو ليلة في المسجد عند الجمهور تيسيراً على أصحاب الأعمال.',
    rulingSummaryEn: 'I’tikaf is a confirmed Sunnah in the last ten nights, and per the majority of scholars, even brief periods (hours or a single night) in the mosque are valid with intention.',
    detailsAr:
      'يُشترط للاعتكاف النية والمكث في المسجد والتفرغ للذكر وتلاوة القرآن والصلاة. ومن لم يستطع التفرغ العشر الأواخر كاملة بسبب عمله أو أسرته جاز له نية الاعتكاف عند دخوله المسجد للقيام أو لصلاة التراويح أو التهجد، فيُكتب له أجر الاعتكاف طوال بقائه في المسجد.',
    detailsEn:
      'Those with work or family responsibilities can intend I’tikaf for any portion of time spent in the mosque during Ramadan nights and earn its full spiritual reward.',
    evidenceAr: 'عن عائشة رضي الله عنها أن النبي ﷺ كان يعتكف العشر الأواخر من رمضان حتى توفاه الله (متفق عليه).',
    evidenceEn: 'Narrated by Aishah (Sahih al-Bukhari & Muslim).',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى — فقه الصيام والاعتكاف',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Jurisprudence of Fasting & I’tikaf',
  },
  {
    id: 'fatwa-05-zakat-fitr-cash',
    authority: 'dar_ifta',
    category: 'fasting_itikaf',
    questionAr: 'هل يجوز إخراج زكاة الفطر نقداً (مالاً) بدلاً من الحبوب؟',
    questionEn: 'Is it permissible to pay Zakat al-Fitr in cash?',
    rulingSummaryAr: 'نعم، يجوز إخراج زكاة الفطر قيمةً نقدية وهو الأوفق لحاجة الفقراء في عصرنا، على مذهب الإمام أبي حنيفة ودار الإفتاء والأزهر.',
    rulingSummaryEn: 'Yes, paying Zakat al-Fitr in cash is valid and often more beneficial for those in need today, following the Hanafi school, Al-Azhar, and Dar al-Ifta.',
    detailsAr:
      'أخذت دار الإفتاء المصرية ومشيخة الأزهر الشريف بقول الإمام أبي حنيفة وجماعة من التابعين بجواز إخراج زكاة الفطر مالاً بقيمة صاع من غالب قوت البلد، لأن المقصود الأساسي هو إغناء الفقير يوم العيد وسدّ حاجته الفعلية من طعام أو دواء أو كساء، ويجوز إخراجها من أول يوم في رمضان حتى قبيل صلاة العيد.',
    detailsEn:
      'Al-Azhar and Dar al-Ifta adopt the Hanafi view permitting cash payment equivalent to the staple food measure so recipients can meet their most pressing needs for Eid, payable anytime from the start of Ramadan until Eid prayer.',
    evidenceAr: 'قوله ﷺ: «أَغْنُوهُمْ عَنِ الطَّوَافِ فِي هَذَا الْيَوْمِ» (رواه الدارقطني والبيهقي).',
    evidenceEn: 'Prophetic objective: "Spare them from having to ask on this day" (Al-Bayhaqi).',
    sourceRefAr: 'دار الإفتاء المصرية ومشيخة الأزهر الشريف',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah & Al-Azhar Al-Sharif',
  },
  {
    id: 'fatwa-06-bank-certificates',
    authority: 'dar_ifta',
    category: 'transactions',
    questionAr: 'ما ضابط المعاملات المصرفية والعمل بالبنوك والتجارة الإلكترونية؟',
    questionEn: 'What are the scholarly principles for banking, investment, and e-commerce?',
    rulingSummaryAr: 'الأصل في المعاملات الحلّ والتراضي ما لم تتضمن غرراً فاحشاً أو غشاً أو ظلماً؛ وللعلماء المعتبرين ضوابط في التمويل الاستثماري المباح.',
    rulingSummaryEn: 'Commercial transactions are fundamentally permissible when built on mutual consent, transparency, and real economic value without deceit or harm.',
    detailsAr:
      'تُفرّق المجامع الفقهية ودار الإفتاء بين القرض الربوي المحرم وبين عقود الاستثمار والتمويل التنموي والمرابحة والإجارة المنتهية بالتمليك، كما تؤكد في التجارة الإلكترونية على وجوب الصدق في وصف السلعة وبيان السعر وحق المشتري في الاسترجاع عند ظهور العيب، وتحريم الاحتكار والتدليس.',
    detailsEn:
      'Verified jurisprudence distinguishes prohibited exploitative usury from productive investment, Murabaha, and transparent e-commerce, mandating honest product descriptions and fair return policies.',
    evidenceAr: 'قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ﴾ (النساء: ٢٩).',
    evidenceEn: 'Quran (4:29): Trade based on mutual goodwill and justice.',
    sourceRefAr: 'دار الإفتاء المصرية وفتاوى الإمام الأكبر محمود شلتوت',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah & Fatwas of Grand Imam Mahmoud Shaltout',
  },
  {
    id: 'fatwa-07-honoring-parents-after-passing',
    authority: 'grand_scholars',
    category: 'family',
    questionAr: 'كيف يبرّ الإنسان والديه بعد وفاتهما؟ وما أفضل الأعمال التي تصل إليهما؟',
    questionEn: 'How can one continue honoring parents after they pass away?',
    rulingSummaryAr: 'يصل ثواب الدعاء والاستغفار والصدقة الجارية وصلة رحمهما وإكرام أصدقائهما وقراءة القرآن وهبة ثوابه عند جمهور العلماء والأزهر.',
    rulingSummaryEn: 'Supplication, seeking forgiveness, ongoing charity (Sadaqah Jariyah), upholding their family ties, honoring their friends, and gifting Quran recitation reward.',
    detailsAr:
      'اتفق أئمة الأزهر ودار الإفتاء وجمهور الفقهاء على أن برّ الوالدين لا ينقطع بالموت، بل يستمر بالدعاء لهما في كل صلاة، وإخراج الصدقات الجارية عنهما (كالمساهمة في علم نافع أو سقيا ماء أو علاج مريض)، وإنفاذ عهدهما، وصلة أرحامهما وإكرام أصدقائهما، وهبة ثواب تلاوة القرآن الكريم لهما.',
    detailsEn:
      'Al-Azhar scholars emphasize that devotion to parents continues perpetually through prayer, ongoing charity (such as spreading beneficial knowledge or helping the needy), maintaining family bonds, and honoring their lifelong friends.',
    evidenceAr: 'قوله ﷺ: «إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ» (صحيح مسلم: ١٦٣١).',
    evidenceEn: 'Sahih Muslim (1631): Ongoing charity, beneficial knowledge, and a righteous child who prays for them.',
    sourceRefAr: 'فتاوى كبار علماء الأزهر ودار الإفتاء المصرية',
    sourceRefEn: 'Fatwas of Al-Azhar Grand Scholars & Dar al-Ifta',
  },
  {
    id: 'fatwa-08-wife-financial-independence',
    authority: 'azhar_fatwa',
    category: 'family',
    questionAr: 'هل للمرأة ذمة مالية مستقلة في الإسلام؟ وهل يجب عليها الإنفاق من راتبها؟',
    questionEn: 'Does a Muslim woman have independent financial ownership in Islam?',
    rulingSummaryAr: 'للمرأة ذمة مالية مستقلة كاملة، وراتبها ومالها حق خالص لها، والنفقة واجبة على الزوج، وما تشارك به من مالها فهو تفضل وإحسان ومودة.',
    rulingSummaryEn: 'A woman holds full independent financial ownership; household maintenance is the husband’s duty, and any contribution she makes is an act of generosity.',
    detailsAr:
      'يؤكد مركز الأزهر العالمي للفتوى أن الشريعة الإسلامية كفلت للمرأة استقلال ذمتها المالية قبل أربعة عشر قرناً؛ فلا يحق لأحد أخذ مالها بغير طيب نفس منها، وإذا شاركت برضاها في نفقات البيت فلها أجر الصدقة والصلة مضاعفاً.',
    detailsEn:
      'Al-Azhar affirms that Islamic law guaranteed women complete financial independence over fourteen centuries ago; voluntary sharing in family expenses brings doubled charitable reward.',
    evidenceAr: 'قوله تعالى: ﴿لِلرِّجَالِ نَصِيبٌ مِّمَّا اكْتَسَبُوا ۖ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا اكْتَسَبْنَ﴾ (سورة النساء: ٣٢).',
    evidenceEn: 'Quran (4:32): Equal right to what men and women lawfully earn.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — وحدة لمّ الشمل',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Family Unity Division',
  },
  {
    id: 'fatwa-09-digital-ethics-rumors',
    authority: 'azhar_fatwa',
    category: 'contemporary',
    questionAr: 'ما حكم نشر الأخبار غير الموثّقة أو مقاطع التشهير والتنمر عبر وسائل التواصل الاجتماعي؟',
    questionEn: 'What is the ruling on sharing unverified rumors or online defamation?',
    rulingSummaryAr: 'يحرم شرعاً نشر الشائعات أو التشهير أو السخرية بالناس إلكترونياً، ويُعدّ التثبت قبل المشاركة فريضة شرعية وأخلاقية.',
    rulingSummaryEn: 'Spreading rumors, cyberbullying, or public shaming is strictly forbidden; verifying information before sharing is a religious duty.',
    detailsAr:
      'بيّن مركز الأزهر ودار الإفتاء أن الكلمة المكتوبة أو المنشورة على وسائل التواصل لها حكم الشهادة واللسان؛ فمشاركة مقطع يسيء لسمعة بريء أو ينشر فتنة تُعدّ إثماً جارياً، والواجب التثبت والستر ونشر الكلمة الطيبة.',
    detailsEn:
      'Al-Azhar clarifies that digital posts carry the same moral accountability as spoken testimony: verifying facts and protecting dignity are obligatory.',
    evidenceAr: 'قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا﴾ (سورة الحجرات: ٦).',
    evidenceEn: 'Quran (49:6): Verify news before acting or spreading it.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — أخلاقيات الفضاء الرقمي',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Digital Ethics Charter',
  },
  {
    id: 'fatwa-10-ai-ethics-knowledge',
    authority: 'grand_scholars',
    category: 'contemporary',
    questionAr: 'ما حكم استخدام التكنولوجيا والذكاء الاصطناعي في التعليم والدعوة والعمل؟',
    questionEn: 'What is the ruling on using modern technology and AI for education and work?',
    rulingSummaryAr: 'جائز ومندوب إليه إذا استُخدم في العلم النافع وخدمة الناس وتيسير الخير، مع تحريم التزوير والغش وانتهاك الخصوصية.',
    rulingSummaryEn: 'Permissible and encouraged when serving beneficial knowledge and human welfare, while strictly prohibiting fraud, forgery, and privacy violations.',
    detailsAr:
      'الوسائل التكنولوجية الحديثة لها أحكام المقاصد؛ فاستخدامها في نشر القرآن الكريم والسنّة الصحيحة وتيسير وصول العلم لضعاف البصر والباحثين من أعظم أبواب الصدقة الجارية، مع وجوب الأمانة العلمية في نسب الأقوال لمصادرها الموثّقة وعدم التزييف.',
    detailsEn:
      'Technology takes the moral ruling of its purpose: employing it to serve the Quran, verified scholarship, and accessibility is praiseworthy, provided strict honesty and attribution are maintained.',
    evidenceAr: 'قوله ﷺ: «خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ» (حسن — المعجم الأوسط للطبراني).',
    evidenceEn: 'Prophetic Hadith: "The best of people are those most beneficial to humanity."',
    sourceRefAr: 'ضوابط الأزهر الشريف ودار الإفتاء في النوازل التقنية المعاصرة',
    sourceRefEn: 'Al-Azhar & Dar al-Ifta Principles on Contemporary Technology',
  },
];
