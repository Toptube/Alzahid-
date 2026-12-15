import type { VerifiedFatwaRecord } from './verifiedFatwasData';

/**
 * Part 2 of the Verified Fatwas Encyclopedia (38 authentic institutional Fatwas):
 * - 14 Verified Fatwas & Rulings by Grand Imam Dr. Ahmed el-Tayeb (Sheikh of Al-Azhar)
 * - 14 Verified Fatwas by Dar al-Ifta al-Misriyyah & Senior Muftis (Shaltout, Gad al-Haq, Tantawy, Shawki Allam, Nazir Ayyad)
 * - 10 Verified Fatwas by Al-Azhar Global Fatwa Center & Family Unity Unit
 */
export const VERIFIED_FATWAS_PART_2: VerifiedFatwaRecord[] = [
  // =========================================================================
  // A. GRAND IMAM DR. AHMED EL-TAYEB (SHEIKH OF AL-AZHAR) — 14 FATWAS
  // =========================================================================
  {
    id: 'fatwa-29-tayeb-women-inheritance',
    authority: 'grand_imam_tayeb',
    category: 'family',
    questionAr: 'ما حكم حرمان المرأة أو البنات من الميراث بحجة العرف أو الحفاظ على أرض العائلة؟',
    questionEn: 'What is the ruling on depriving women or daughters of inheritance due to custom or keeping land in the family?',
    rulingSummaryAr:
      'حرمان المرأة من ميراثها الشرعي من الكبائر وأكل لأموال الناس بالباطل وظلم بيّن، وتُعدّ الأعراف المخالفة لشرع الله باطلة ولا تجوز طاعتها.',
    rulingSummaryEn:
      'Depriving a woman of her Quranic inheritance is a major sin, unjust consumption of wealth, and blatant oppression; customs contradicting Allah’s law are void.',
    detailsAr:
      'أكد فضيلة الإمام الأكبر أ.د. أحمد الطيب شيخ الأزهر مراراً أن الله تعالى تولّى قسمة الميراث بنفسه في كتابه الكريم ولم يتركه لبشر، وجعل للمرأة نصيباً مفروضاً لا يملك أحد إسقاطه أو التحايل عليه بكتابة عقود صورية في حياة الأب بقصد الحرمان، ودعا إلى ردّ الحقوق لأصحابها والتوبة الصادقة.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb repeatedly affirmed that Allah Himself legislated inheritance shares in the Quran; no custom or sham lifetime deed intended to disinherit daughters is valid, and rightful shares must be restored.',
    evidenceAr: 'قوله تعالى: ﴿لِلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ﴾ (النساء: ٧).',
    evidenceEn: 'Quran (4:7): Both men and women have a divinely decreed share in what parents and relatives leave behind.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — شيخ الأزهر الشريف (بيانات وأحاديث الإمام في حقوق المرأة)',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb, Sheikh of Al-Azhar — Verified Rulings on Women’s Rights',
  },
  {
    id: 'fatwa-30-tayeb-domestic-violence',
    authority: 'grand_imam_tayeb',
    category: 'family',
    questionAr: 'ما حكم ضرب الزوجة أو إيذائها نفسياً ولفظياً داخل البيت؟',
    questionEn: 'What is the ruling on hitting or verbally and emotionally abusing one’s wife?',
    rulingSummaryAr:
      'الإيذاء البدني أو النفسي للزوجة حرام شرعاً ومنافٍ لهدي النبي ﷺ الذي لم يضرب امرأة قط، والأصل في العلاقة الزوجية المودة والرحمة والمعاشرة بالمعروف.',
    rulingSummaryEn:
      'Physical or emotional abuse of a wife is strictly prohibited and contradicts the Prophet’s ﷺ example, who never struck a woman; marriage rests on mercy, honor, and affection.',
    detailsAr:
      'أوضح الإمام الأكبر أ.د. أحمد الطيب أن القوامة في الإسلام تكليف بالرعاية والإنفاق والحماية وليست تسلطاً ولا إهانة، وأن النبي ﷺ هو القدوة العليا ولم يرفع يده على زوجة قط، بل وصف من يفعل ذلك بأنهم «ليسوا بخياركم»، وبيّن أن لولي الأمر تقييد ما يفضي للضرر حمايةً لكرامة المرأة والأسرة.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb clarified that Qiwamah means protection, care, and responsibility—never dominance or cruelty. The Prophet ﷺ never struck any wife and warned that those who harm their wives are not among the best of people.',
    evidenceAr: 'عن عائشة رضي الله عنها: «ما ضرب رسول الله ﷺ شيئاً قط بيده، ولا امرأةً ولا خادماً» (صحيح مسلم: ٢٣٢٨).',
    evidenceEn: 'Sahih Muslim (2328): Aishah narrated that the Messenger of Allah ﷺ never struck a woman or servant with his hand.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — شيخ الأزهر الشريف (حديث الإمام الطيب في فقه الأسرة)',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb, Sheikh of Al-Azhar — Family Jurisprudence Teachings',
  },
  {
    id: 'fatwa-31-tayeb-verbal-divorce-stability',
    authority: 'grand_imam_tayeb',
    category: 'family',
    questionAr: 'ما ضابط الطلاق الشفوي وهل يقع الطلاق في حال الغضب الشديد المغلق؟',
    questionEn: 'What is the ruling on verbal divorce and divorce uttered in extreme, blinding anger?',
    rulingSummaryAr:
      'الطلاق الشفوي المستوفي لأركانه وشروطه يقع ديانةً مع وجوب توثيقه حفظاً للحقوق، أما طلاق الغضبان الذي أُغلق عليه عقله ووعيه فلا يقع، وتُعرض كل حالة على لجان الفتوى للتحقق.',
    rulingSummaryEn:
      'Verbal divorce meeting full legal conditions takes effect religiously and must be officially documented to protect rights, whereas divorce uttered in blinding rage that clouds reason does not take effect; each case should be verified by scholars.',
    detailsAr:
      'بيّن فضيلة الإمام الأكبر وهيئة كبار العلماء بالأزهر أن التلاعب بألفاظ الطلاق والحلف به على أتفه الأسباب إثم وتفريط في الميثاق الغليظ، وأن توثيق الطلاق واجب شرعي وقانوني لصيانة حقوق المرأة والأولاد، مع اعتماد التيسير المعتبر في عدم وقوع طلاق المكره والمغلق عليه في الغضب الشديد بعد الاستماع للزوجين.',
    detailsEn:
      'The Grand Imam and Al-Azhar’s Council of Senior Scholars emphasize that using divorce casually as an oath violates the sacred marital covenant, official documentation is obligatory to safeguard rights, and severe blinding anger nullifies divorce upon scholarly review.',
    evidenceAr: 'قوله ﷺ: «لَا طَلَاقَ وَلَا عَتَاقَ فِي إِغْلَاقٍ» (رواه أبو داود وابن ماجه وصححه الحاكم).',
    evidenceEn: 'Prophetic Hadith: "There is no divorce in a state of mental closure (extreme anger or compulsion)" (Abu Dawud & Ibn Majah).',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب وهيئة كبار العلماء بالأزهر الشريف',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb & Al-Azhar Council of Senior Scholars',
  },
  {
    id: 'fatwa-32-tayeb-wife-kadd-saya',
    authority: 'grand_imam_tayeb',
    category: 'family',
    questionAr: 'ما حكم حق «الكدّ والسعاية» للزوجة التي ساهمت بعملها ومالها في بناء ثروة الزوج؟',
    questionEn: 'What is the ruling on the wife’s right of shared effort (al-Kadd wal-Si’ayah) when she helped build family wealth?',
    rulingSummaryAr:
      'للزوجة التي شاركت بعملها أو راتبها أو ذهبها في تنمية مال الزوج حقٌ مالي ثابت يُستوفى لها قبل تقسيم التركة أو عند الفراق، إحقاقاً للعدل وصيانةً لحقوقها.',
    rulingSummaryEn:
      'A wife who contributed her income, gold, or labor to building household assets holds a recognized financial right to her proportional share before estate division or upon separation.',
    detailsAr:
      'أحيا فضيلة الإمام الأكبر أ.د. أحمد الطيب هذا الأصل الفقهي العادل المعروف في التراث المالكي بـ«حق الكدّ والسعاية»، موضحاً أنه يضمن للمرأة التي كافحت مع زوجها بمالها أو عملها نصيبها المستحق من الثروة المشتركة دون هضم لحقها، زيادةً على نصيبها الشرعي من الميراث.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb revived the classical Maliki principle of al-Kadd wal-Si’ayah, affirming that a wife who actively helped build assets with her wealth or labor receives her earned share separately in addition to her Quranic inheritance.',
    evidenceAr: 'قوله تعالى: ﴿وَلَا تَبْخَسُوا النَّاسَ أَشْيَاءَهُمْ﴾ (الأعراف: ٨٥)، وقاعدة العدل والإنصاف في الفقه الإسلامي.',
    evidenceEn: 'Quran (7:85): Do not deprive people of their rightful dues.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — شيخ الأزهر الشريف (إحياء حق الكد والسعاية)',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Revival of Women’s Shared-Effort Right',
  },
  {
    id: 'fatwa-33-tayeb-forbidding-takfir',
    authority: 'grand_imam_tayeb',
    category: 'contemporary',
    questionAr: 'ما حكم تكفير المسلم بذنوبه أو بسبب اختلاف فقهي أو مذهبي؟',
    questionEn: 'What is the ruling on declaring a Muslim a disbeliever (Takfir) over sins or jurisprudential differences?',
    rulingSummaryAr:
      'يحرم تحريماً قاطعاً تكفير أي مسلم يشهد أن لا إله إلا الله وأن محمداً رسول الله ويصلي إلى قبلتنا؛ فالتكفير باب فتنة عظيم ومخالف لمنهج أهل السنة والأزهر الشريف.',
    rulingSummaryEn:
      'Declaring any Muslim who testifies to the Shahadah and prays toward the Qiblah a disbeliever is strictly forbidden; Takfir is a grave corruption contradicting mainstream Sunni and Al-Azhar methodology.',
    detailsAr:
      'يؤكد الإمام الأكبر أ.د. أحمد الطيب دائماً قاعدة الأئمة: «نحن لا نُكفّر أحداً من أهل القبلة بذنب ما لم يستحلّه»، وأن الخلاف بين المذاهب الفقهية المعتبرة رحمة وسعة للأمة، ولا يجوز لغير القضاء الشرعي الموثّق الخوض في إيمان الناس وبواطن قلوبهم.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb emphasizes the foundational Sunni creed: no person of the Qiblah is declared outside Islam over sins or juristic differences, and judging hearts belongs exclusively to Allah.',
    evidenceAr: 'قوله ﷺ: «إِذَا كَفَّرَ الرَّجُلُ أَخَاهُ فَقَدْ بَاءَ بِهَا أَحَدُهُمَا» (صحيح مسلم: ٦٠).',
    evidenceEn: 'Sahih Muslim (60): If a person calls his brother a disbeliever, it returns upon one of them.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — كتاب «القول الطيب» وبيانات الأزهر الشريف',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Al-Qawl al-Tayyib & Al-Azhar Declarations',
  },
  {
    id: 'fatwa-34-tayeb-peaceful-coexistence',
    authority: 'grand_imam_tayeb',
    category: 'contemporary',
    questionAr: 'ما حكم حسن معاملة غير المسلمين من الجيران والزملاء والبرّ والقسط إليهم؟',
    questionEn: 'What is the ruling on kindness, fairness, and peaceful coexistence with non-Muslim neighbors and colleagues?',
    rulingSummaryAr:
      'البرّ والقسط وحسن الجوار والتعاون على الخير مع غير المسلمين المسالمين مأمور به في القرآن الكريم، وهو من أصول الأخوة الإنسانية والمواطنة الكاملة في الإسلام.',
    rulingSummaryEn:
      'Kindness, justice, good neighborliness, and cooperating in goodness with peaceful non-Muslims are explicitly commanded in the Quran and lie at the heart of Islamic ethics and citizenship.',
    detailsAr:
      'أوضح الإمام الأكبر أ.د. أحمد الطيب أن القرآن الكريم شرع «البرّ» و«القسط» مع من لم يقاتلونا في الدين، وأن البرّ هو أعلى درجات الإحسان واللطف والهدية وعيادة المريض وتعزية المصاب، وأن المواطنة المتساوية في الحقوق والواجبات مستمدة من وثيقة المدينة المنورة التي وضعها النبي ﷺ.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb explained that the Quran commands Birr (utmost kindness) and Qist (fairness) toward peaceful non-Muslims—including visiting the sick, offering condolences, and full equal citizenship inspired by the Prophet’s ﷺ Charter of Madinah.',
    evidenceAr: 'قوله تعالى: ﴿لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ﴾ (الممتحنة: ٨).',
    evidenceEn: 'Quran (60:8): Allah does not forbid you from showing kindness and dealing justly with those who do not fight you over religion.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — وثيقة الأخوة الإنسانية وإعلان الأزهر للمواطنة',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Document on Human Fraternity & Al-Azhar Citizenship Declaration',
  },
  {
    id: 'fatwa-35-tayeb-monopoly-hoarding',
    authority: 'grand_imam_tayeb',
    category: 'transactions',
    questionAr: 'ما حكم احتكار السلع الأساسية ورفع الأسعار استغلالاً لحاجة الناس في الأزمات؟',
    questionEn: 'What is the ruling on hoarding essential goods and inflating prices during economic hardship?',
    rulingSummaryAr:
      'احتكار السلع الضرورية وإخفاؤها لرفع أسعارها والتضييق على الفقراء حرام شرعاً ومحقٌ للبركة وإثمٌ عظيم توعّد الله صاحبه بأشد الوعيد.',
    rulingSummaryEn:
      'Hoarding essential goods to drive up prices and exploit people’s hardship is strictly forbidden, removes blessing from wealth, and incurs severe divine warning.',
    detailsAr:
      'شدّد فضيلة الإمام الأكبر أ.د. أحمد الطيب على أن التاجر الصدوق الأمين يُحشر مع النبيين والصديقين، أما المحتكر المستغل لحاجة الناس في الغذاء والدواء فآثم ومعتدٍ على حق المجتمع، ودعا التجار إلى السماحة والتراحم وتخفيف العبء عن الأسر المستورة.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb emphasized that honest merchants earn immense honor, whereas hoarding food or medicine to exploit families is a grave social injustice that destroys blessing.',
    evidenceAr: 'قوله ﷺ: «لَا يَحْتَكِرُ إِلَّا خَاطِئٌ» (صحيح مسلم: ١٦٠٥).',
    evidenceEn: 'Sahih Muslim (1605): No one hoards goods except a sinner.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — شيخ الأزهر الشريف (أخلاق التجارة والتكافل)',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Ethics of Trade & Social Solidarity',
  },
  {
    id: 'fatwa-36-tayeb-polygamy-justice',
    authority: 'grand_imam_tayeb',
    category: 'family',
    questionAr: 'ما هو الأصل في الزواج في الإسلام: الاقتصار على زوجة واحدة أم التعدد؟',
    questionEn: 'What is the norm of marriage in Islam: monogamy or polygamy?',
    rulingSummaryAr:
      'الأصل في الزواج في الإسلام هو الزوجة الواحدة، والتعدد رخصة مقيّدة بالعدل التام والقدرة وبسبب معتبر، ومن خاف عدم العدل حَرُم عليه التعدد.',
    rulingSummaryEn:
      'Monogamy is the foundational norm in Islam; polygamy is a strictly bounded permission conditioned on complete justice, capability, and valid need, and is prohibited if unfairness is feared.',
    detailsAr:
      'أوضح الإمام الأكبر أ.د. أحمد الطيب أن قراءة آية التعدد كاملةً من سورة النساء تُظهر بوضوح أنها ربطت الأمر بالعدل التام ثم قررت ﴿فَإِنْ خِفْتُمْ أَلَّا تَعْدِلُوا فَوَاحِدَةً﴾، مؤكداً أن التعدد ليس مطلقاً للعبث أو ظلم الزوجة الأولى وتشريد الأبناء، بل هو رخصة مقيدة بضوابط العدل والمسؤولية.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb clarified that reading Surah al-Nisa (4:3) in full shows monogamy is the rule whenever fairness cannot be guaranteed, and polygamy may never be abused to oppress a wife or harm children.',
    evidenceAr: 'قوله تعالى: ﴿فَإِنْ خِفْتُمْ أَلَّا تَعْدِلُوا فَوَاحِدَةً﴾ (سورة النساء: ٣).',
    evidenceEn: 'Quran (4:3): If you fear that you will not be just, then marry only one.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — شيخ الأزهر الشريف (برنامج الإمام الطيب)',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Official Teachings on Marriage & Justice',
  },
  {
    id: 'fatwa-37-tayeb-zakah-medical-treatment',
    authority: 'grand_imam_tayeb',
    category: 'fasting_itikaf',
    questionAr: 'هل يجوز توجيه أموال الزكاة لعلاج المرضى الفقراء وإجراء العمليات الجراحية العاجلة؟',
    questionEn: 'Is it permissible to direct Zakah funds toward medical treatment and urgent surgeries for poor patients?',
    rulingSummaryAr:
      'نعم، يجوز بل هو من أفضل وجوه صرف الزكاة في زماننا لأن حفظ النفس من أعظم مقاصد الشريعة والمرضى الفقراء في مقدمة مصارف الفقراء والمساكين.',
    rulingSummaryEn:
      'Yes, funding life-saving treatment and surgeries for impoverished patients is among the noblest and highest-priority uses of Zakah today.',
    detailsAr:
      'أكد فضيلة الإمام الأكبر أ.د. أحمد الطيب أن إخراج الزكاة لسداد نفقات الدواء والعمليات الجراحية للفقراء والمستشفيات الخيرية التي تعالج غير القادرين مجاناً يقع في صميم مصرف «الفقراء والمساكين» ويحقق أعظم مقاصد التكافل الإسلامي.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb affirmed that dedicating Zakah to medicines, urgent surgeries, and charitable hospitals treating poor patients free of charge directly fulfills the Quranic category of the poor and needy.',
    evidenceAr: 'قوله تعالى: ﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ﴾ (التوبة: ٦٠)، و﴿وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾ (المائدة: ٣٢).',
    evidenceEn: 'Quran (9:60 & 5:32): Zakah is for the poor and needy, and saving one life is like saving all humanity.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — بيت الزكاة والصدقات المصري (الأزهر الشريف)',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Al-Azhar Bait al-Zakah & Sadaqat',
  },
  {
    id: 'fatwa-38-tayeb-women-work-leadership',
    authority: 'grand_imam_tayeb',
    category: 'family',
    questionAr: 'ما حكم تعليم المرأة وعملها وتوليها الوظائف العامة والمناصب القيادية؟',
    questionEn: 'What is the ruling on women pursuing higher education, careers, and public leadership roles?',
    rulingSummaryAr:
      'طلب العلم فريضة على المرأة كالرجل، ويجوز لها العمل وتولي الوظائف العامة والقيادية التي تُحسنها وتنفع بها مجتمعها مع مراعاة الآداب الشرعية والتوازن الأسري.',
    rulingSummaryEn:
      'Seeking knowledge is a duty for women as for men, and women may pursue careers and public leadership roles where they excel and benefit society while upholding Islamic ethics and family balance.',
    detailsAr:
      'أكد الإمام الأكبر أ.د. أحمد الطيب أن الإسلام كرّم المرأة وأذن لها بالإسهام العلمي والاجتماعي والطبي والتعليمي والتجاري منذ عهد النبوة كالسيدة خديجة والسيدة عائشة والشفاء بنت عبد الله رضي الله عنهن، وأن حرمان الفتاة من التعليم جهلٌ منافٍ لروح الإسلام.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb stressed that Islam honored women’s active scholarship, medicine, trade, and civic contribution since the Prophetic era, and denying girls education contradicts Islamic teachings.',
    evidenceAr: 'قوله ﷺ: «طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ» (رواه ابن ماجه وصححه السيوطي وغيره)، وقوله: «إِنَّمَا النِّسَاءُ شَقَائِقُ الرِّجَالِ» (أبو داود).',
    evidenceEn: 'Prophetic Hadiths: "Seeking knowledge is an obligation upon every Muslim" and "Women are the twin halves of men."',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — شيخ الأزهر الشريف (كرامة المرأة في الإسلام)',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Dignity & Empowerment of Women in Islam',
  },
  {
    id: 'fatwa-39-tayeb-respecting-parents-elderly',
    authority: 'grand_imam_tayeb',
    category: 'family',
    questionAr: 'ما حكم إيداع الوالدين المسنين في دور الرعاية مع قدرة الأبناء على رعايتهما في البيت؟',
    questionEn: 'What is the ruling on placing elderly parents in care homes when children are able to care for them?',
    rulingSummaryAr:
      'رعاية الوالدين عند الكبر والضعف من أعظم أبواب الجنة، ولا يجوز التقصير في حقهما أو إهمالهما؛ إلا إذا احتاج الوالد لرعاية طبية متخصصة لا تتوفر بالمنزل مع دوام الزيارة والبرّ.',
    rulingSummaryEn:
      'Caring for aging parents is a prime gateway to Paradise; neglecting them is sinful, though specialized medical care facilities are permissible if strictly needed medically alongside constant devotion and visits.',
    detailsAr:
      'نبّه الإمام الأكبر أ.د. أحمد الطيب على أن الله قرن عبادته بالإحسان للوالدين وخصّ مرحلة الكبر بالذكر الدقيق ﴿إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ﴾، وأن ترك الأبوين للوحدة والعقوق من أخطر أمراض العصر، بينما خدمتهما سبب لتفريج الكروب وسعة الرزق.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb highlighted how the Quran paired worshipping Allah with honoring aging parents, warning against abandoning them to loneliness while noting specialized nursing care is allowed when medically unavoidable.',
    evidenceAr: 'قوله تعالى: ﴿وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَا أُفٍّ﴾ (الإسراء: ٢٣).',
    evidenceEn: 'Quran (17:23): Show utmost kindness to parents, especially when one or both reach old age with you.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — شيخ الأزهر الشريف (فقه البر والأسرة)',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Jurisprudence of Filial Devotion',
  },
  {
    id: 'fatwa-40-tayeb-sanctity-human-life',
    authority: 'grand_imam_tayeb',
    category: 'contemporary',
    questionAr: 'ما موقف الإسلام من الاعتداء على الأبرياء واستحلال الدماء باسم الدين؟',
    questionEn: 'What is Islam’s ruling on harming innocent people or shedding blood in the name of religion?',
    rulingSummaryAr:
      'الاعتداء على نفس بريئة — أياً كان دينها أو جنسها — جريمة نكراء وكبيرة من أعظم الكبائر، والإسلام بريء تماماً من كل تطرف أو إرهاب أو استحلال للدماء.',
    rulingSummaryEn:
      'Harming any innocent human life—regardless of faith or background—is a heinous crime and major sin; Islam completely disavows extremism and bloodshed.',
    detailsAr:
      'قرّر الإمام الأكبر أ.د. أحمد الطيب في جميع بيانات الأزهر العالمية أن حفظ النفس البشرية مقصد شرعي كلي، وأن من يقتل بريئاً فقد حارب الله ورسوله، وأن الجهاد الشرعي له شروط وضوابط دولية وأخلاقية تحرم قتل المدنيين والنساء والأطفال والشيوخ وتدمير العمران.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb affirmed across global Al-Azhar declarations that preserving human life is a universal Shariah objective and attacking civilians, women, children, or places of worship is strictly forbidden.',
    evidenceAr: 'قوله تعالى: ﴿مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا﴾ (المائدة: ٣٢).',
    evidenceEn: 'Quran (5:32): Whoever kills a soul unjustly, it is as if they have slain all of humanity.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — مؤتمر الأزهر العالمي للسلام',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Al-Azhar Global Peace Conference',
  },
  {
    id: 'fatwa-41-tayeb-moderation-worship',
    authority: 'grand_imam_tayeb',
    category: 'worship',
    questionAr: 'ما حكم التشدد والغلو في الدين وتنفير الناس من العبادة؟',
    questionEn: 'What is the ruling on religious extremism, harshness, and driving people away from worship?',
    rulingSummaryAr:
      'الغلو والتشدد مذمومان شرعاً، ومنهج الإسلام الوسطية واليسر والرفق والتدرج، فلا يُكلّف الله نفساً إلا وسعها.',
    rulingSummaryEn:
      'Harshness and extremism are condemned in Islam; the Prophetic path is balance, ease, gentleness, and gradual growth within human capacity.',
    detailsAr:
      'بيّن فضيلة الإمام الأكبر أ.د. أحمد الطيب أن المنهج الأزهري الأصيل يقوم على الجمع بين النص والمقصد والواقع، وعلى تبشير الناس لا تنفيرهم، وأن التشدد يورث النفور أو الانقطاع عن الطاعة، بينما الرفق والاعتدال يثمران دوام العبادة وطمأنينة القلب.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb explained that authentic Al-Azhar scholarship unites scripture, higher objectives, and lived reality—giving glad tidings rather than alienation, as gentle consistency outlasts harshness.',
    evidenceAr: 'قوله ﷺ: «إِنَّ الدِّينَ يُسْرٌ، وَلَنْ يُشَادَّ الدِّينَ أَحَدٌ إِلَّا غَلَبَهُ، فَسَدِّدُوا وَقَارِبُوا وَأَبْشِرُوا» (صحيح البخاري: ٣٩).',
    evidenceEn: 'Sahih al-Bukhari (39): Religion is ease; whoever overburdens himself in it will be overcome—so be balanced and give glad tidings.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — منهج الوسطية الأزهرية',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Al-Azhar Methodology of Moderation',
  },
  {
    id: 'fatwa-42-tayeb-environmental-trust',
    authority: 'grand_imam_tayeb',
    category: 'contemporary',
    questionAr: 'ما حكم الإسراف في الماء وإتلاف البيئة وتلويث الشوارع والأنهار؟',
    questionEn: 'What is the ruling on wasting water and polluting the environment, streets, and rivers?',
    rulingSummaryAr:
      'حفظ البيئة وعدم الإسراف في الماء والطعام واجب شرعي وأخلاقي؛ فالإنسان مستخلف في الأرض لإعمارها لا لإفسادها وتلويثها.',
    rulingSummaryEn:
      'Protecting the environment and conserving water and food are religious trusts; humanity is appointed steward of the earth to cultivate it, not pollute or waste it.',
    detailsAr:
      'أوضح فضيلة الإمام الأكبر أ.د. أحمد الطيب أن النبي ﷺ نهى عن الإسراف في الماء ولو عند الوضوء على نهر جارٍ، وجعل إماطة الأذى عن الطريق شعبةً من الإيمان، وحذّر من تلويث موارد المياه والهواء لما فيه من إضرار بالأجيال القادمة وبسائر الكائنات.',
    detailsEn:
      'Grand Imam Dr. Ahmed el-Tayeb noted that the Prophet ﷺ forbade wasting water even at a flowing river and counted removing harm from paths as a branch of faith, making environmental stewardship a clear Islamic duty.',
    evidenceAr: 'قوله تعالى: ﴿وَلَا تُفْسِدُوا فِي الْأَرْضِ بَعْدَ إِصْلَاحِهَا﴾ (الأعراف: ٥٦)، و﴿وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا﴾ (الأعراف: ٣١).',
    evidenceEn: 'Quran (7:56 & 7:31): Do not spread corruption on earth after its order, and do not waste.',
    sourceRefAr: 'فضيلة الإمام الأكبر أ.د. أحمد الطيب — شيخ الأزهر الشريف (نداء الأزهر لحماية البيئة)',
    sourceRefEn: 'Grand Imam Dr. Ahmed el-Tayeb — Al-Azhar Call for Environmental Stewardship',
  },

  // =========================================================================
  // B. DAR AL-IFTA AL-MISRIYYAH & SENIOR MUFTIS — 14 FATWAS
  // (Shaltout, Gad al-Haq, Tantawy, Shawki Allam, Nazir Ayyad)
  // =========================================================================
  {
    id: 'fatwa-43-dar-ifta-hajj-by-proxy',
    authority: 'dar_ifta',
    category: 'hajj_umrah',
    questionAr: 'ما حكم الحج أو العمرة عن المتوفى أو المريض العاجز عجزاً دائماً؟',
    questionEn: 'What is the ruling on performing Hajj or Umrah on behalf of a deceased or permanently ill person?',
    rulingSummaryAr:
      'يجوز الحج والعمرة عن الميت أو المعضوب (العاجز بدنياً عجزاً لا يُرجى زواله)، بشرط أن يكون النائب قد أدى فريضة الحج عن نفسه أولاً.',
    rulingSummaryEn:
      'Performing Hajj or Umrah by proxy for a deceased or permanently incapacitated person is permissible, provided the proxy has already performed their own obligatory Hajj.',
    detailsAr:
      'قررت دار الإفتاء المصرية بفتاوى علمائها أن النيابة في الحج والعمرة جائزة عن الميت وعن الحي العاجز عجزاً مزمناً يمنعه من السفر والأداء، ويُشترط في الوكيل أن يكون قد حج عن نفسه من قبل، ويحرم من الميقات ناوياً النسك عن الموكِّل.',
    detailsEn:
      'Dar al-Ifta al-Misriyyah affirms that proxy Hajj or Umrah is valid for the deceased or permanently disabled, provided the delegate has previously completed their own obligatory Hajj and enters Ihram intending the rite for them.',
    evidenceAr: 'حديث الخثعمية حين سألت النبي ﷺ عن الحج عن أبيها الشيخ الكبير فقال: «نَعَمْ، حُجِّي عَنْهُ» (متفق عليه).',
    evidenceEn: 'Agreed Upon (Al-Bukhari & Muslim): The Prophet ﷺ told a woman asking about her elderly father, "Yes, perform Hajj on his behalf."',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى الحج والعمرة (الإمام جاد الحق وأ.د. شوقي علام)',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Verified Hajj & Umrah Fatwas',
  },
  {
    id: 'fatwa-44-dar-ifta-hajj-women-safe-company',
    authority: 'dar_ifta',
    category: 'hajj_umrah',
    questionAr: 'هل يجوز للمرأة السفر للحج أو العمرة مع رفقة آمنة دون محرم في عصرنا؟',
    questionEn: 'May a woman travel for Hajj or Umrah with a trustworthy group without a Mahram today?',
    rulingSummaryAr:
      'نعم، يجوز للمرأة السفر للحج والعمرة ضمن رفقة مأمونة أو رحلة منظمة آمنة عند الشافعية والمالكية والمختار للفتوى بدار الإفتاء المصرية متى تحقق الأمن في السفر والإقامة.',
    rulingSummaryEn:
      'Yes, following the Shafi’i and Maliki schools and Dar al-Ifta’s adopted ruling, a woman may perform Hajj or Umrah in safe, organized trustworthy company whenever travel and accommodation are secure.',
    detailsAr:
      'أوضحت دار الإفتاء المصرية أن علة اشتراط المحرم في السفر هي أمن الطريق وحماية المرأة، فإذا توفرت وسائل السفر الحديثة الآمنة والرفقة الصالحة المأمونة والفوج الرسمي المنظم جاز لها أداء الحج والعمرة دون حرج، وهو قول معتبر عند الشافعية والمالكية.',
    detailsEn:
      'Dar al-Ifta clarifies that the objective of the Mahram condition is safety; with modern secure travel, official groups, and trustworthy companionship, women may perform Hajj and Umrah without hardship per the Shafi’i and Maliki views.',
    evidenceAr: 'قوله ﷺ لعدي بن حاتم مبشراً بالأمن: «فَإِنْ طَالَتْ بِكَ حَيَاةٌ لَتَرَيَنَّ الظَّعِينَةَ تَرْتَحِلُ مِنَ الْحِيرَةِ حَتَّى تَطُوفَ بِالْكَعْبَةِ لَا تَخَافُ أَحَدًا إِلَّا اللَّهَ» (صحيح البخاري: ٣٥٩٥).',
    evidenceEn: 'Sahih al-Bukhari (3595): The Prophet ﷺ foretold a time of security when a woman would travel safely to Makkah fearing none but Allah.',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى المناسك (أ.د. شوقي علام وأ.د. نظير عياد)',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Verified Rulings on Hajj Travel',
  },
  {
    id: 'fatwa-45-dar-ifta-ramy-jamarat-proxy',
    authority: 'dar_ifta',
    category: 'hajj_umrah',
    questionAr: 'ما حكم التوكيل في رمي الجمرات لكبار السن والمرضى والنساء في الزحام الشديد؟',
    questionEn: 'Is it permissible for elderly, ill, or frail pilgrims to delegate stoning the Jamarat during heavy crowding?',
    rulingSummaryAr:
      'يجوز للعاجز والمريض وكبير السن ومن يخشى الضرر من الزحام توكيل غيره في رمي الجمرات عنه، كما يجوز الرمي ليلاً أو في أي وقت بعد الزوال رفعاً للحرج.',
    rulingSummaryEn:
      'Elderly, sick, or vulnerable pilgrims fearing harm from crowds may validly delegate stoning the Jamarat, and stoning is also valid during the night to avoid overcrowding.',
    detailsAr:
      'أفتت دار الإفتاء المصرية بجواز التوكيل في رمي الجمرات لأصحاب الأعذار والنساء عند شدة الزحام، كما أخذت بمذهب التيسير في توقيت الرمي بعد منتصف الليل يوم النحر وفي سائر اليوم والليلة بأيام التشريق حفظاً لأرواح الحجاج.',
    detailsEn:
      'Dar al-Ifta permits delegating stoning for those with valid excuses or crowding risk, and adopts the facilitating ruling allowing stoning throughout the night to protect pilgrims’ safety.',
    evidenceAr: 'قوله تعالى: ﴿وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ﴾ (الحج: ٧٨)، وفعل الصحابة في الرمي عن الصبيان والضعفة.',
    evidenceEn: 'Quran (22:78): He has placed no hardship upon you in religion, alongside the Companions’ practice of stoning on behalf of the weak.',
    sourceRefAr: 'دار الإفتاء المصرية — تيسير مناسك الحج',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Facilitated Hajj Rulings',
  },
  {
    id: 'fatwa-46-dar-ifta-udhiyah-voucher',
    authority: 'dar_ifta',
    category: 'hajj_umrah',
    questionAr: 'ما حكم شراء «صك الأضحية» من المؤسسات الخيرية الموثّقة لتوزيعها على الفقراء؟',
    questionEn: 'What is the ruling on purchasing an Udhiyah (Qurbani) voucher through trustworthy charitable institutions?',
    rulingSummaryAr:
      'صك الأضحية جائز شرعاً ومجزئ عن المضحي لأنه من باب الوكالة المشروعة في الذبح والتوزيع، بل يعظم أجره لوصوله إلى أشد الأسر فقراً وحاجةً.',
    rulingSummaryEn:
      'Purchasing an Udhiyah voucher from a reliable charity is completely permissible and valid as lawful agency (Wakalah), ensuring meat reaches the most deserving families.',
    detailsAr:
      'بيّنت دار الإفتاء المصرية أن صك الأضحية عقد توكيل صحيح تُنيب فيه المؤسسة الموثّقة عن المضحي في اختيار الأضحية المستوفية للشروط وذبحها في وقتها الشرعي (من بعد صلاة عيد الأضحى حتى غروب ثالث أيام التشريق) وتوزيعها على المستحقين في القرى والمناطق المحتاجة.',
    detailsEn:
      'Dar al-Ifta confirms that Udhiyah vouchers constitute valid Wakalah whereby a trusted organization selects a qualifying animal, slaughters it during Eid days, and distributes it directly to impoverished families.',
    evidenceAr: 'توكيل النبي ﷺ سيدنا علي بن أبي طالب رضي الله عنه في نحر بقية هديه وتوزيع لحومها (صحيح مسلم: ١٢١٨).',
    evidenceEn: 'Sahih Muslim (1218): The Prophet ﷺ delegated Ali ibn Abi Talib to slaughter and distribute part of his sacrificial animals.',
    sourceRefAr: 'دار الإفتاء المصرية — الفتوى المعتمدة في صكوك الأضاحي',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Verified Ruling on Udhiyah Vouchers',
  },
  {
    id: 'fatwa-47-dar-ifta-umrah-installments',
    authority: 'dar_ifta',
    category: 'hajj_umrah',
    questionAr: 'هل يجوز أداء العمرة أو الحج بالتقسيط؟',
    questionEn: 'Is it permissible to pay for Umrah or Hajj travel expenses in installments?',
    rulingSummaryAr:
      'يجوز تقسيط تكلفة رحلة العمرة أو الحج مع شركة السياحة أو جهة التمويل المباحة متى كان الشخص قادراً على السداد دون إرهاق لنفقة أسرته أو دخول في ربا محرم.',
    rulingSummaryEn:
      'Paying for Umrah or Hajj travel packages in lawful installments is permissible if one can comfortably afford the payments without neglecting family obligations or entering usury.',
    detailsAr:
      'أوضحت دار الإفتاء المصرية أن الحج لا يجب إلا على المستطيع مالياً وبدنياً، ومع ذلك فمن رغب في تقسيط تكلفة العمرة أو الحج عبر عقد مرابحة أو تقسيط خدمات مباح مع قدرته على الوفاء بالأقساط فعُمرته وحجّه صحيحان ومقبولان بإذن الله.',
    detailsEn:
      'Dar al-Ifta clarifies that while Hajj is only obligatory for the financially able, paying travel package costs through lawful installments or Murabaha does not affect the validity of one’s Hajj or Umrah.',
    evidenceAr: 'قوله تعالى: ﴿وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا﴾ (آل عمران: ٩٧).',
    evidenceEn: 'Quran (3:97): Pilgrimage to the House is a duty upon those able to find a way.',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى المناسك والمعاملات',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Pilgrimage & Travel Rulings',
  },
  {
    id: 'fatwa-48-dar-ifta-kaffarah-oath-cash',
    authority: 'dar_ifta',
    category: 'oaths_vows',
    questionAr: 'ما كفارة الحنث في اليمين بالله؟ وهل يجوز إخراجها مالاً؟',
    questionEn: 'What is the expiation (Kaffarah) for breaking a sworn oath, and may it be paid in cash?',
    rulingSummaryAr:
      'كفارة اليمين إطعام عشرة مساكين أو كسوتهم، ويجوز إخراج قيمة الإطعام نقداً للفقراء على مذهب الحنفية والمختار للفتوى بدار الإفتاء، ومن عجز مالياً صام ثلاثة أيام.',
    rulingSummaryEn:
      'Expiation for a broken oath is feeding or clothing ten people in need—permissible in cash value per the Hanafi school and Dar al-Ifta—or fasting three days only if financially unable.',
    detailsAr:
      'أوضحت دار الإفتاء المصرية أن من حلف يميناً منعقدة بالله ثم حنث فيها وجبت عليه الكفارة المذكورة في سورة المائدة: إطعام عشرة مساكين من أوسط الطعام أو إخراج قيمته نقداً لفقير أو عشرة فقراء، ولا يُنتقل إلى صيام الثلاثة أيام إلا عند العجز الفعلي عن الإطعام.',
    detailsEn:
      'Dar al-Ifta confirms that breaking a deliberate oath requires feeding or clothing ten needy persons (or paying the cash equivalent per Hanafi jurisprudence), and fasting three days applies only when financially unable to feed them.',
    evidenceAr: 'قوله تعالى: ﴿فَكَفَّارَتُهُ إِطْعَامُ عَشَرَةِ مَسَاكِينَ مِنْ أَوْسَطِ مَا تُطْعِمُونَ أَهْلِيكُمْ أَوْ كِسْوَتُهُمْ أَوْ تَحْرِيرُ رَقَبَةٍ ۖ فَمَن لَّمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ﴾ (المائدة: ٨٩).',
    evidenceEn: 'Quran (5:89): Its expiation is feeding ten needy persons from the average of what you feed your family, clothing them, or—if unable—fasting three days.',
    sourceRefAr: 'دار الإفتاء المصرية — باب الأيمان والكفارات',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Oaths & Expiations',
  },
  {
    id: 'fatwa-49-dar-ifta-laghw-oath',
    authority: 'dar_ifta',
    category: 'oaths_vows',
    questionAr: 'ما حكم قول «والله» كثيراً في الكلام العادي دون قصد الحلف (يمين اللغو)؟',
    questionEn: 'What is the ruling on habitually saying “Wallahi” in casual speech without intending a formal oath?',
    rulingSummaryAr:
      'ما يجري على اللسان عفوياً بغير قصد اليمين (مثل: لا والله، بلى والله) يُعدّ من «يمين اللغو» ولا كفارة فيه، لكن يُستحب صيانة اسم الله عن كثرة الحلف.',
    rulingSummaryEn:
      'Unintentional expressions like “No, by Allah” in everyday conversation are considered unintentional oaths (Laghw) requiring no expiation, though one should respect Allah’s Name and avoid frequent swearing.',
    detailsAr:
      'بيّنت دار الإفتاء أن الله عفا عن يمين اللغو التي تسبق اللسان بغير عقد قلب على الحلف، بينما اليمين التي يقصد بها المسلم تأكيد فعل أو ترك أمر مستقبلي هي اليمين المنعقدة التي توجب الكفارة عند الحنث. ويُستحب تعويد اللسان على حفظ الأيمان تعظيماً لله.',
    detailsEn:
      'Dar al-Ifta explains that Allah pardons unintentional casual oaths, whereas deliberate oaths regarding future actions require Kaffarah if broken; Muslims are encouraged to guard their tongues out of reverence for Allah.',
    evidenceAr: 'قوله تعالى: ﴿لَا يُؤَاخِذُكُمُ اللَّهُ بِاللَّغْوِ فِي أَيْمَانِكُمْ وَلَٰكِن يُؤَاخِذُكُم بِمَا عَقَّدتُّمُ الْأَيْمَانَ﴾ (المائدة: ٨٩).',
    evidenceEn: 'Quran (5:89): Allah does not hold you accountable for unintentional oaths, but for those you deliberately bind.',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى الأيمان والنذور',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Unintentional vs Binding Oaths',
  },
  {
    id: 'fatwa-50-dar-ifta-unfulfilled-vow',
    authority: 'dar_ifta',
    category: 'oaths_vows',
    questionAr: 'من نذر طاعةً (كصيام أو صدقة) ثم عجز عن الوفاء بنذره فماذا يفعل؟',
    questionEn: 'What should someone do if they made a vow (Nadhr) of obedience and later became unable to fulfill it?',
    rulingSummaryAr:
      'الوفاء بنذر الطاعة واجب عند القدرة، فإن عجز الناذر عجزاً حقيقياً عن الوفاء به أخرج كفارة يمين (إطعام عشرة مساكين) وبرئت ذمته بإذن الله.',
    rulingSummaryEn:
      'Fulfilling a lawful vow is obligatory when able; if genuinely unable to fulfill it, paying the expiation of an oath (feeding ten needy persons) discharges the obligation.',
    detailsAr:
      'قررت دار الإفتاء المصرية أن النذر المعلق على شفاء مريض أو نجاح ابن يجب الوفاء به متى تحقق الشرط وكان في طاعة مستطاعة؛ أما إذا عجز الشخص بدنياً أو مالياً عن الوفاء بما نذره، أو كان نذراً مطلقاً لم يُسمِّ فيه شيئاً، فعليه كفارة يمين، مع التنبيه إلى كراهة الإكثار من النذر المعلق.',
    detailsEn:
      'Dar al-Ifta notes that a conditional vow of worship must be fulfilled once able; if one is genuinely unable to carry it out—or left the vow unspecified—they pay the Kaffarah of an oath.',
    evidenceAr: 'قوله ﷺ: «مَنْ نَذَرَ نَذْرًا لَمْ يُسَمِّهِ فَكَفَّارَتُهُ كَفَّارَةُ يَمِينٍ، وَمَنْ نَذَرَ نَذْرًا لَا يُطِيقُهُ فَكَفَّارَتُهُ كَفَّارَةُ يَمِينٍ» (رواه أبو داود وابن ماجه).',
    evidenceEn: 'Prophetic Hadith (Abu Dawud & Ibn Majah): Whoever makes a vow they cannot bear owes the expiation of an oath.',
    sourceRefAr: 'دار الإفتاء المصرية — أحكام النذور والكفارات',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Rulings on Vows (Nadhr)',
  },
  {
    id: 'fatwa-51-dar-ifta-swearing-divorce',
    authority: 'dar_ifta',
    category: 'oaths_vows',
    questionAr: 'ما حكم الحلف بالطلاق على فعل شيء أو تركه (مثل: عليّ الطلاق لا تفعل كذا)؟',
    questionEn: 'What is the ruling on swearing by divorce to compel or prevent an action?',
    rulingSummaryAr:
      'الحلف بالطلاق منكر شرعاً لا يليق بالمسلم، والمختار للفتوى بدار الإفتاء والقانون المصري أنه إذا قصد به مجرد الحث أو المنع دون نية إيقاع الطلاق لم يقع طلاقاً ووجبت التوبة وكفارة اليمين عند الحنث.',
    rulingSummaryEn:
      'Swearing by divorce is sinful and disrespectful of marriage; per Dar al-Ifta’s adopted ruling, if intended merely to urge or deter without intending actual divorce, marriage remains intact and oath expiation applies upon breach.',
    detailsAr:
      'استقرت فتوى دار الإفتاء المصرية منذ عهد كبار المفتين على التفريق بين الطلاق المنجّز بقصد الفراق وبين الحلف بالطلاق بقصد التأكيد أو التهديد؛ فالأخير لا يقع به طلاق حفاظاً على البيوت، ويستغفر صاحبه ويكفّر كفارة يمين إذا حنث، ولا يعود لهذه العادة السيئة.',
    detailsEn:
      'Dar al-Ifta distinguishes deliberate divorce from swearing by divorce as emphasis or threat; the latter does not dissolve the marriage—preserving family stability—while requiring sincere repentance and Kaffarah if breached.',
    evidenceAr: 'قوله ﷺ: «إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ» (متفق عليه)، وقوله: «مَنْ كَانَ حَالِفًا فَلْيَحْلِفْ بِاللَّهِ أَوْ لِيَصْمُتْ» (متفق عليه).',
    evidenceEn: 'Agreed Upon: Actions are judged by intentions, and whoever swears should swear only by Allah or remain silent.',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى الإمام شلتوت وجاد الحق وأ.د. شوقي علام',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Senior Muftis’ Rulings on Divorce Oaths',
  },
  {
    id: 'fatwa-52-dar-ifta-obligatory-bequest',
    authority: 'dar_ifta',
    category: 'family',
    questionAr: 'ما حكم «الوصية الواجبة» لأولاد الابن أو البنت الذين توفي والدهم في حياة الجد؟',
    questionEn: 'What is the ruling on the “Obligatory Bequest” (Al-Wasiyyah al-Wajibah) for orphaned grandchildren?',
    rulingSummaryAr:
      'الوصية الواجبة للأحفاد الذين مات أبوهم أو أمهم في حياة الجد جائزة ومعمول بها شرعاً وقانوناً في حدود الثلث؛ رفعاً للضرر عن الأيتام وعملاً باجتهاد كبار فقهاء الأزهر ودار الإفتاء.',
    rulingSummaryEn:
      'The Obligatory Bequest for grandchildren whose parent predeceased the grandparent is valid within one-third of the estate, protecting orphaned grandchildren per Al-Azhar and Dar al-Ifta juristic consensus.',
    detailsAr:
      'أقرّ كبار علماء الأزهر ودار الإفتاء المصرية (ومنهم الإمام شلتوت والشيخ محمد أبو زهرة والشيخ جاد الحق) مشروعية الوصية الواجبة للأحفاد بمثل نصيب والدهم المتوفى بشرط ألا يزيد على ثلث التركة، استناداً إلى أصل الوصية للأقربين غير الوارثين وتحقيقاً للرحمة بالأيتام.',
    detailsEn:
      'Senior Al-Azhar and Dar al-Ifta jurists (including Imam Shaltout, Abu Zahrah, and Gad al-Haq) validated the Obligatory Bequest up to one-third of the estate to safeguard orphaned grandchildren from destitution.',
    evidenceAr: 'قوله تعالى: ﴿كُتِبَ عَلَيْكُمْ إِذَا حَضَرَ أَحَدَكُمُ الْمَوْتُ إِن تَرَكَ خَيْرًا الْوَصِيَّةُ لِلْوَالِدَيْنِ وَالْأَقْرَبِينَ بِالْمَعْرُوفِ﴾ (البقرة: ١٨٠).',
    evidenceEn: 'Quran (2:180): Equitable bequest for close kin not inheriting directly, up to the Prophetic limit of one-third.',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى المواريث والوصية الواجبة',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Inheritance & Obligatory Bequest Rulings',
  },
  {
    id: 'fatwa-53-dar-ifta-gifts-between-children',
    authority: 'dar_ifta',
    category: 'family',
    questionAr: 'هل يجوز للأب أن يكتب شقة أو مالاً لأحد أبنائه في حياته، أم يجب العدل بينهم؟',
    questionEn: 'May a parent gift property or wealth to one child during their lifetime, or must they treat children equally?',
    rulingSummaryAr:
      'الأصل والمستحب العدل والمساواة بين الأولاد في العطية منعاً للشحناء، ويجوز تفضيل أحدهم لسبب معتبر كمرض أو عجز أو حاجة حقيقية بشرط ألا يُقصد به حرمان بقية الورثة.',
    rulingSummaryEn:
      'Fairness and equality among children in lifetime gifts is strongly urged to preserve love; giving more to a child with genuine need (such as illness or disability) is permissible if not intended to disinherit others.',
    detailsAr:
      'بيّنت دار الإفتاء المصرية أن تصرف الإنسان في ماله حال حياته وصحته جائز شرعاً، لكن يُستحب له العدل بين أولاده لئلا يورث بينهم العداوة؛ فإذا خصّ ابنةً غير متزوجة أو ولداً مريضاً بمساعدة لسد حاجة حقيقية جاز بلا حرج، أما المحاباة بقصد حرمان البنات أو بعض الأبناء فمكروهة أو محرمة حسب قصد الإضرار.',
    detailsEn:
      'Dar al-Ifta explains that while a healthy owner may legally dispose of their property, justice among children prevents resentment; supporting a genuinely needy or ill child is fine, whereas favoring children to disinherit daughters is sinful.',
    evidenceAr: 'قوله ﷺ لبشير بن سعد: «اتَّقُوا اللَّهَ وَاعْدِلُوا بَيْنَ أَوْلَادِكُمْ» (متفق عليه).',
    evidenceEn: 'Agreed Upon (Al-Bukhari & Muslim): Fear Allah and be just among your children.',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى الهبة والعطية بين الأبناء',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Lifetime Gifts Among Children',
  },
  {
    id: 'fatwa-54-dar-ifta-engagement-gifts',
    authority: 'dar_ifta',
    category: 'family',
    questionAr: 'عند فسخ الخطبة: من يستحق الشبكة والهدايا المتبادلة بين الخاطبين؟',
    questionEn: 'If an engagement is called off, who is entitled to the engagement gold (Shabkah) and gifts?',
    rulingSummaryAr:
      'الشبكة جزء من المهر عرفاً فتُردّ كاملةً للخاطب عند فسخ الخطبة أياً كان سبب الفسخ، أما الهدايا العادية فيُردّ ما بقي قائماً بذاته منها، وما استُهلك كالأطعمة لا يُردّ.',
    rulingSummaryEn:
      'Engagement gold (Shabkah) is customarily part of the dowry and is returned to the fiancé upon cancellation; durable gifts remain returnable if intact, whereas consumed gifts are not repaid.',
    detailsAr:
      'أوضحت دار الإفتاء المصرية أن الخطبة وعد بالزواج وليست عقداً؛ ولذا فالشبكة — التي جرى العرف باعتبارها مقدماً للمهر — ترجع للخاطب إذا لم يتم الزواج، سواء كان العدول منه أو منها، مع استحباب الفضل والتسامح وحسن الخلق عند الانفصال.',
    detailsEn:
      'Dar al-Ifta clarifies that engagement is a promise, not a binding marriage contract; thus bridal gold given as part of Mahr returns to the fiancé regardless of who ended the engagement, alongside practicing dignity and kindness.',
    evidenceAr: 'قوله تعالى: ﴿وَلَا تَنسَوُا الْفَضْلَ بَيْنَكُمْ﴾ (البقرة: ٢٣٧)، وقاعدة: «المعروف عرفاً كالمشروط شرطاً».',
    evidenceEn: 'Quran (2:237): Do not forget grace and generosity among yourselves.',
    sourceRefAr: 'دار الإفتاء المصرية — الفتوى المعتمدة في أحكام الخطبة والشبكة',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Rulings on Engagement & Bridal Gold',
  },
  {
    id: 'fatwa-55-dar-ifta-aqiqah-ruling',
    authority: 'dar_ifta',
    category: 'hajj_umrah',
    questionAr: 'ما حكم العقيقة عن المولود ووقتها؟ وهل يجوز تأخيرها عند ضيق الحال؟',
    questionEn: 'What is the ruling and timing of Aqiqah for a newborn, and may it be delayed if finances are tight?',
    rulingSummaryAr:
      'العقيقة سنة مؤكدة عن المولود (شاتان عن الذكر أو شاة واحدة وتجزئ، وشاة عن الأنثى) وتُسنّ يوم السابع، ويجوز تأخيرها متى تيسر الحال ولا إثم على غير القادر.',
    rulingSummaryEn:
      'Aqiqah is a confirmed Sunnah (two sheep—or one suffices—for a boy, one for a girl), best offered on day seven, and may be delayed whenever finances permit with no sin on those unable.',
    detailsAr:
      'قررت دار الإفتاء المصرية أن العقيقة شكرٌ لله على نعمة الولد، ويُستحب ذبحها في اليوم السابع أو الرابع عشر أو الحادي والعشرين، ومن لم يقدر عليها وقت الولادة جاز له ذبحها في أي وقت لاحق متى أوسع الله عليه، ولا حرج في التصدق بلحمها أو دعوة الأهل والجيران إليها.',
    detailsEn:
      'Dar al-Ifta explains that Aqiqah expresses gratitude for a newborn; while day 7, 14, or 21 is recommended, parents experiencing financial difficulty may perform it later or skip it without sin.',
    evidenceAr: 'قوله ﷺ: «الْغُلَامُ مُرْتَهَنٌ بِعَقِيقَتِهِ، تُذْبَحُ عَنْهُ يَوْمَ السَّابِعِ، وَيُحْلَقُ رَأْسُهُ، وَيُسَمَّى» (رواه أبو داود والترمذي وصححه).',
    evidenceEn: 'Sunan Abi Dawud & At-Tirmidhi (Sahih): The newborn is celebrated with Aqiqah on the seventh day and given a good name.',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى المولود والعقيقة',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Newborn & Aqiqah Rulings',
  },
  {
    id: 'fatwa-56-dar-ifta-sadaqah-deceased',
    authority: 'dar_ifta',
    category: 'worship',
    questionAr: 'هل يجوز قراءة القرآن وإهداء ثوابه للميت، وهل يجوز الدعاء له جماعةً؟',
    questionEn: 'Is it permissible to recite the Quran and gift its reward to the deceased, or pray collectively for them?',
    rulingSummaryAr:
      'نعم، يصل ثواب قراءة القرآن والدعاء والصدقة الجارية إلى الميت بإذن الله، وهو مذهب الجمهور ودار الإفتاء المصرية والأزهر الشريف.',
    rulingSummaryEn:
      'Yes, the reward of Quran recitation, supplication, and ongoing charity reaches the deceased by Allah’s permission, according to the majority of scholars, Al-Azhar, and Dar al-Ifta.',
    detailsAr:
      'أوضحت دار الإفتاء المصرية (في فتاوى الإمام شلتوت والشيخ جاد الحق وأ.د. شوقي علام) أن إهداء ثواب تلاوة القرآن والاستغفار والصدقة للمتوفى عملٌ مشروع ونافع، شريطة ألا يكون فيه رياء أو مباهاة أو إسراف في سرادقات العزاء يرهق أهل الميت.',
    detailsEn:
      'Dar al-Ifta affirms that gifting the spiritual reward of Quran recitation, charity, and sincere prayer benefits the deceased, provided mourning avoids extravagance or burdening the bereaved family.',
    evidenceAr: 'قوله تعالى: ﴿وَالَّذِينَ جَاءُوا مِن بَعْدِهِمْ يَقُولُونَ رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ﴾ (الحشر: ١٠).',
    evidenceEn: 'Quran (59:10): Those who come after them pray, "Our Lord, forgive us and our brothers who preceded us in faith."',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى الإمام شلتوت والإمام جاد الحق وأ.د. شوقي علام',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Rulings on Benefiting the Deceased',
  },

  // =========================================================================
  // C. AL-AZHAR GLOBAL FATWA CENTER & FAMILY UNITY UNIT — 10 FATWAS
  // =========================================================================
  {
    id: 'fatwa-57-azhar-combining-prayers-work',
    authority: 'azhar_fatwa',
    category: 'worship',
    questionAr: 'هل يجوز للطبيب أو الجرّاح أو العامل في وردية حرجة الجمع بين صلاتين عند الحاجة؟',
    questionEn: 'May a surgeon or shift worker facing an urgent duty combine two prayers when genuinely needed?',
    rulingSummaryAr:
      'الأصل أداء كل صلاة في وقتها، لكن يجوز للطبيب أثناء عملية جراحية طويلة أو من يواجه حرجاً حقيقياً لا يمكن تفاديه الجمع الصوري أو جمع التأخير بين الظهر والعصر أو المغرب والعشاء دون اتخاذ ذلك عادة.',
    rulingSummaryEn:
      'Praying each prayer on time is obligatory, yet a surgeon during a long operation or someone facing unavoidable hardship may combine Dhuhr/Asr or Maghrib/Isha for that genuine need without making it a habit.',
    detailsAr:
      'بيّن مركز الأزهر العالمي للفتوى أن الشريعة رفعت الحرج في الحالات الاستثنائية كالعمليات الجراحية الممتدة وحفظ أرواح المرضى؛ فيجوز الجمع بين الظهر والعصر أو المغرب والعشاء عند الحاجة الحقيقية مع المحافظة على أداء الصلاة كاملة دون قصر للمقيم.',
    detailsEn:
      'Al-Azhar Global Fatwa Center clarifies that in genuine exceptional necessity—such as life-saving surgery—combining Dhuhr with Asr or Maghrib with Isha (in full Rak’ahs for residents) is permitted without hardship.',
    evidenceAr: 'حديث ابن عباس رضي الله عنهما: «جمع رسول الله ﷺ بين الظهر والعصر والمغرب والعشاء بالمدينة من غير خوف ولا مطر»، قيل: ما أراد؟ قال: «أراد أن لا يُحرج أمته» (صحيح مسلم: ٧٠٥).',
    evidenceEn: 'Sahih Muslim (705): Ibn Abbas reported the Prophet ﷺ combined prayers to remove undue hardship from his community.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — فقه الصلاة وأصحاب الأعذار',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Prayer Rulings for Urgent Duties',
  },
  {
    id: 'fatwa-58-azhar-praying-shoes-mosque-work',
    authority: 'azhar_fatwa',
    category: 'worship',
    questionAr: 'ما حكم الصلاة بالحذاء الطاهر في أماكن العمل أو السفر؟',
    questionEn: 'Is it permissible to pray wearing clean shoes at a workplace or while traveling?',
    rulingSummaryAr:
      'تصح الصلاة بالحذاء ما دام طاهراً خالياً من النجاسة، بشرط الحفاظ على نظافة المساجد والسجاد المعدّ للصلاة.',
    rulingSummaryEn:
      'Praying in shoes is completely valid so long as they are free of impurity, while keeping mosque carpets clean by removing shoes inside carpeted prayer halls.',
    detailsAr:
      'أوضح مركز الأزهر العالمي للفتوى أن الصلاة في النعلين الطاهرين ثابتة عن النبي ﷺ، وهي رخصة عملية نافعة في السفر والميادين وأماكن العمل الخارجية؛ أما في المساجد المفروشة بالسجاد فيُخلع الحذاء صيانةً لنظافة بيت الله.',
    detailsEn:
      'Al-Azhar clarifies that praying in clean footwear is authentically established in the Sunnah and helpful outdoors or during travel, while shoes should be removed in carpeted mosques out of respect and cleanliness.',
    evidenceAr: 'عن أنس بن مالك رضي الله عنه: سُئل أكان النبي ﷺ يصلي في نعليه؟ قال: «نعم» (متفق عليه).',
    evidenceEn: 'Agreed Upon (Al-Bukhari & Muslim): Anas confirmed that the Prophet ﷺ prayed in his sandals when clean.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — أحكام الطهارة والصلاة',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Purification & Prayer',
  },
  {
    id: 'fatwa-59-azhar-makeup-wudu-nailpolish',
    authority: 'azhar_fatwa',
    category: 'worship',
    questionAr: 'ما حكم الوضوء مع وجود طلاء الأظافر (المانيكير) أو مستحضرات التجميل على الوجه؟',
    questionEn: 'Is Wudu valid over nail polish or facial cosmetics?',
    rulingSummaryAr:
      'طلاء الأظافر الذي يكوّن طبقة عازلة تمنع وصول الماء إلى الظفر يجب إزالته قبل الوضوء، أما مستحضرات التجميل الخفيفة غير العازلة للماء (كالكحل والكريمات الممتصة) فلا تمنع صحة الوضوء.',
    rulingSummaryEn:
      'Waterproof nail polish that forms an impermeable barrier must be removed before Wudu, whereas light absorbed creams or non-barrier cosmetics that allow water to reach skin do not invalidate Wudu.',
    detailsAr:
      'فرّق مركز الأزهر العالمي للفتوى بين المواد ذات الجرم العازل للماء (مثل طلاء الأظافر المعتاد وبعض أنواع الكريمات الشمعية الثقيلة) فيلزم إزالتها قبل الوضوء والغسل، وبين ما يترك مجرد لون أو يمتصه الجلد ولا يمنع وصول الماء كالحناء والكريم المرطب العادي فيصح معه الوضوء.',
    detailsEn:
      'Al-Azhar distinguishes impermeable barriers like standard nail polish (which must be removed before Wudu/Ghusl) from stains like henna or regular absorbed moisturizers that do not block water.',
    evidenceAr: 'قوله تعالى: ﴿فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ﴾ (المائدة: ٦).',
    evidenceEn: 'Quran (5:6): Wash your faces and your hands up to the elbows.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — فتاوى المرأة والطهارة',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Women’s Purification Rulings',
  },
  {
    id: 'fatwa-60-azhar-reading-quran-phone',
    authority: 'azhar_fatwa',
    category: 'worship',
    questionAr: 'هل يجوز قراءة القرآن من الهاتف المحمول بدون وضوء، وهل للحائض قراءته من التطبيق؟',
    questionEn: 'May one read the Quran from a smartphone without Wudu, and may a menstruating woman read from a phone app?',
    rulingSummaryAr:
      'يجوز قراءة القرآن من الهاتف المحمول بدون وضوء لأن الشاشة ليست مصحفاً ورقياً، ويجوز للمرأة الحائض القراءة من الهاتف للتعلم أو المراجعة دون مسّ المصحف الورقي على مذهب المالكية والمختار تيسيراً.',
    rulingSummaryEn:
      'Reading Quran from a smartphone without Wudu is permissible as a screen is not a physical Mushaf; menstruating women may also read from apps for study or revision per the facilitating Maliki view.',
    detailsAr:
      'أوضح مركز الأزهر العالمي للفتوى أن مسّ المصحف الورقي يُشترط له الطهارة عند الجمهور، أما القراءة من شاشة الهاتف فتجوز على غير وضوء وإن كان الوضوء أفضل وأكمل أجراً، ويجوز للطالبة والحافظة مراجعة وردها من الهاتف أثناء العذر الشرعي أخذاً بمذهب المالكية تيسيراً وحفظاً للقرآن.',
    detailsEn:
      'Al-Azhar clarifies that while touching a physical Mushaf requires Wudu per the majority, reading from a phone screen is permissible without Wudu—and students or memorizers may revise during menstruation from apps.',
    evidenceAr: 'قوله ﷺ: «وَلَا يَمَسُّ الْقُرْآنَ إِلَّا طَاهِرٌ» (رواه مالك في الموطأ)، وقاعدة التيسير في التعلم والحفظ.',
    evidenceEn: 'Al-Muwatta: Only the purified touches the physical Quran, alongside facilitation for learning and retention.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — آداب المصحف والتطبيقات الرقمية',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Quran Etiquette & Digital Apps',
  },
  {
    id: 'fatwa-61-azhar-zakah-on-gold-jewelry',
    authority: 'azhar_fatwa',
    category: 'fasting_itikaf',
    questionAr: 'هل تجب الزكاة في الذهب الذي تلبسه المرأة للزينة، وما حكم السبائك والذهب المدّخر؟',
    questionEn: 'Is Zakah due on gold jewelry worn for adornment versus gold bars and saved gold?',
    rulingSummaryAr:
      'ذهب الزينة المعتاد الذي تلبسه المرأة لا زكاة فيه عند جمهور الفقهاء (المالكية والشافعية والحنابلة) والمختار للفتوى، أما السبائك والجنيهات والذهب المدّخر للاستثمار فتجب فيه الزكاة (٢.٥٪) إذا بلغ ٨٥ جراماً عيار ٢٤ وحال عليه الحول.',
    rulingSummaryEn:
      'Regular personal gold jewelry worn for adornment is exempt from Zakah per the majority (Maliki, Shafi’i, Hanbali) and Al-Azhar’s adopted view; gold bullion, coins, and investment gold are zakatable at 2.5% once reaching 85g of 24K gold for one lunar year.',
    detailsAr:
      'فرّق مركز الأزهر ودار الإفتاء بين الحلي المباح الذي تتزين به المرأة في المناسبات المعتادة فلا زكاة عليه عند الجمهور، وبين الذهب المقتنى للادخار أو التجارة أو حفظ القيمة (سبائك، جنيهات، حلي غير مستعمل بنية الاكتناز) فتجب زكاته بربع العشر (٢.٥٪) عند بلوغ النصاب ومرور عام هجري.',
    detailsEn:
      'Al-Azhar distinguishes everyday personal jewelry (exempt per the majority) from bullion, coins, or hoarded gold kept as savings or investment, which requires 2.5% annual Zakah above the 85g 24K threshold.',
    evidenceAr: 'ما ثبت عن عائشة وابن عمر وجابر وأنس رضي الله عنهم أنه لا زكاة في الحلي الملبوس للزينة (الموطأ والسنن الكبرى).',
    evidenceEn: 'Authentic reports from Aishah, Ibn Umar, Jabir, and Anas affirming no Zakah on regularly worn personal jewelry.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — فقه الزكاة وحلي المرأة',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Zakah on Jewelry & Gold',
  },
  {
    id: 'fatwa-62-azhar-makeup-fasting-ramadan',
    authority: 'azhar_fatwa',
    category: 'fasting_itikaf',
    questionAr: 'ما حكم من أخّرت قضاء أيام رمضان حتى دخل رمضان التالي؟',
    questionEn: 'What is the ruling for someone who delayed making up missed Ramadan fasts until the next Ramadan arrived?',
    rulingSummaryAr:
      'يجب عليها قضاء الأيام الفائتة بعد رمضان الثاني، فإن كان التأخير لعذر (كالحمل والرضاعة والمرض) فلا فدية عليها، وإن كان بغير عذر استُحب مع القضاء إطعام مسكين عن كل يوم خروجاً من الخلاف.',
    rulingSummaryEn:
      'Missed days must still be made up after the new Ramadan; if delayed for a valid excuse (illness, pregnancy, nursing), no penalty applies; if delayed without excuse, feeding one needy person per day alongside making up the fasts is recommended.',
    detailsAr:
      'أوضح مركز الأزهر العالمي للفتوى أن قضاء أيام رمضان واجب متسع الوقت طوال العام، ومن أدركها رمضان التالي بسبب عذر الحمل أو الرضاعة أو المرض فلا شيء عليها سوى القضاء عند القدرة، أما من أخّر القضاء كسلاً فعليه التوبة والقضاء، وإخراج فدية إطعام مسكين عن كل يوم عند الجمهور.',
    detailsEn:
      'Al-Azhar clarifies that valid excuses like pregnancy or illness carry no extra Fidyah—only making up the days when able—while negligent delay calls for repentance, making up the fasts, and feeding a needy person per day per the majority.',
    evidenceAr: 'عن عائشة رضي الله عنها: «كان يكون عليّ الصوم من رمضان فما أستطيع أن أقضي إلا في شعبان» (متفق عليه).',
    evidenceEn: 'Agreed Upon: Aishah narrated that she would make up missed Ramadan fasts before the next Ramadan arrived.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — أحكام القضاء والفدية',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Making Up Missed Fasts',
  },
  {
    id: 'fatwa-63-azhar-fasting-six-shawwal',
    authority: 'azhar_fatwa',
    category: 'fasting_itikaf',
    questionAr: 'هل يجوز صيام الست من شوال متفرقة، وهل يجوز صيامها قبل قضاء أيام رمضان للمرأة؟',
    questionEn: 'May the six days of Shawwal be fasted non-consecutively, or before making up missed Ramadan days?',
    rulingSummaryAr:
      'يجوز صيام الست من شوال متتابعة أو متفرقة طوال الشهر، والأفضل البداءة بقضاء رمضان؛ ومع ذلك أجاز كثير من الفقهاء والأزهر صيام شوال أولاً لمن ضاق عليها الشهر ثم قضاء رمضان بعده.',
    rulingSummaryEn:
      'The six days of Shawwal may be fasted consecutively or separately throughout the month. Making up Ramadan first is best, yet scholars and Al-Azhar permit fasting Shawwal first when time is short and completing missed Ramadan days afterward.',
    detailsAr:
      'بيّن مركز الأزهر العالمي للفتوى أن قضاء رمضان موسّع على مدار السنة بينما شوال شهر محدد؛ لذا يجوز للمرأة التي عليها أيام حيض من رمضان أن تصوم الست من شوال أولاً إن خشيت فوات الشهر ثم تقضي ما عليها من رمضان، والأكمل والأحوط البدء بالقضاء متى اتسع الوقت.',
    detailsEn:
      'Al-Azhar notes that because Shawwal is time-limited while Ramadan make-up extends all year, a woman may fast the six days of Shawwal first if needed and make up her missed Ramadan days later, though completing make-up fasts first is optimal.',
    evidenceAr: 'قوله ﷺ: «مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ كَانَ كَصِيَامِ الدَّهْرِ» (صحيح مسلم: ١١٦٤).',
    evidenceEn: 'Sahih Muslim (1164): Whoever fasts Ramadan and follows it with six days of Shawwal is as if they fasted the entire year.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — فقه الصيام التطوعي',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Voluntary Fasting Rulings',
  },
  {
    id: 'fatwa-64-azhar-spouses-phone-privacy',
    authority: 'azhar_fatwa',
    category: 'family',
    questionAr: 'ما حكم تفتيش أحد الزوجين في هاتف الآخر والتجسس على رسائله؟',
    questionEn: 'What is the ruling on a spouse secretly searching the other’s phone or spying on messages?',
    rulingSummaryAr:
      'التجسس وتتبّع العورات وتفتيش الهواتف خلسةً محرم شرعاً ويهدم الثقة ويفسد البيوت؛ والأصل في العلاقة الزوجية حسن الظن والشفافية والحوار الهادئ.',
    rulingSummaryEn:
      'Secretly spying on a spouse’s phone and hunting for faults is forbidden and destroys marital trust; healthy marriage relies on goodwill, honesty, and calm conversation.',
    detailsAr:
      'حذّرت وحدة «لمّ الشمل» بمركز الأزهر العالمي للفتوى من آفة التجسس الإلكتروني بين الزوجين باعتبارها من أسرع أسباب تفكك الأسر، وأوضحت أن الشريعة نهت عن التجسس مطلقاً، وأرشدت الزوجين إلى المصارحة الكريمة وبناء الثقة والابتعاد عن مواطن الشبهات.',
    detailsEn:
      'Al-Azhar’s Family Unity Unit warns that digital spying between spouses is a leading cause of marital breakdown; Islam forbids espionage and encourages transparency, avoiding suspicion, and respectful dialogue.',
    evidenceAr: 'قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ ۖ وَلَا تَجَسَّسُوا﴾ (الحجرات: ١٢).',
    evidenceEn: 'Quran (49:12): Avoid much suspicion, for some suspicion is sin, and do not spy on one another.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — وحدة لمّ الشمل',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Family Unity Division',
  },
  {
    id: 'fatwa-65-azhar-electronic-gambling-betting',
    authority: 'azhar_fatwa',
    category: 'contemporary',
    questionAr: 'ما حكم المراهنات الإلكترونية وألعاب القمار والتطبيقات التي تعتمد على الرهان المالي؟',
    questionEn: 'What is the ruling on online sports betting, gambling apps, and real-money wagering games?',
    rulingSummaryAr:
      'المراهنات الإلكترونية بجميع صورها وألعاب القمار حرام شرعاً ومن كبائر الذنوب، وما يُكسب منها مالٌ خبيث محرم يدمر البيوت ويمحق البركة.',
    rulingSummaryEn:
      'All forms of online betting and real-money gambling apps are strictly forbidden major sins; any winnings are unlawful wealth that destroys families and removes blessing.',
    detailsAr:
      'أصدر مركز الأزهر العالمي للفتوى تحذيرات حاسمة من تطبيقات المراهنات الرياضية وألعاب الحظ ذات المقابل المالي، مبيناً أنها صورة صريحة للميسر المحرم بالقرآن الكريم، وتقود للإدمان والديون والانتحار وتفكك الأسر، والواجب التوبة الفورية منها.',
    detailsEn:
      'Al-Azhar Global Fatwa Center issued firm warnings against online betting and cash-wager games as explicit Quranic gambling (Maysir) leading to addiction, debt, and family ruin.',
    evidenceAr: 'قوله تعالى: ﴿إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ﴾ (المائدة: ٩٠).',
    evidenceEn: 'Quran (5:90): Intoxicants and gambling are an abomination of Satan’s handiwork—avoid them so you may succeed.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — بيان تحريم المراهنات الإلكترونية',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Ruling on Online Betting & Gambling',
  },
  {
    id: 'fatwa-66-azhar-content-creation-earnings',
    authority: 'azhar_fatwa',
    category: 'transactions',
    questionAr: 'ما ضابط الكسب من صناعة المحتوى على يوتيوب ومنصات التواصل الاجتماعي؟',
    questionEn: 'What are the Islamic guidelines for earning income from content creation on YouTube and social platforms?',
    rulingSummaryAr:
      'الكسب من صناعة المحتوى الهادف والنافع (التعليمي، الثقافي، الديني، الترفيهي المباح) حلالٌ طيب، ويحرم الكسب من المحتوى القائم على الفضائح أو الكذب أو إشاعة الفاحشة أو الإضرار بالناس.',
    rulingSummaryEn:
      'Earning from beneficial educational, cultural, or wholesome entertainment content is lawful, whereas monetizing scandals, lies, indecency, or harm is strictly prohibited.',
    detailsAr:
      'أوضح مركز الأزهر العالمي للفتوى أن عوائد صناعة المحتوى الرقمي تأخذ حكم المحتوى نفسه: فإن كان نافعاً ملتزماً بالصدق والأخلاق والخصوصية الأسرية فالعائد حلال، مع السعي لتعطيل الإعلانات المخالفة قدر الإمكان؛ أما استغلال خصوصيات البيوت أو الأطفال أو ترويج الباطل لجلب المشاهدات فمحرم شرعاً.',
    detailsEn:
      'Al-Azhar clarifies that digital creator earnings follow the ruling of the content itself: honest, beneficial content (filtering improper ads where possible) is halal, while exploiting family privacy, children, or deceit for views is forbidden.',
    evidenceAr: 'قوله تعالى: ﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ﴾ (المائدة: ٢).',
    evidenceEn: 'Quran (5:2): Cooperate in righteousness and piety, and do not cooperate in sin and aggression.',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — ضوابط الكسب الرقمي',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Ethics of Digital Content Earnings',
  },
];
