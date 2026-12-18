import { YAQEEN_MASTERY_QUIZ } from './yaqeenDoubtDossiers';
import { CERTAINTY_QUIZ_QUESTIONS } from '../yaqeen-atlas/data/quizAndDialogue';
import type { CategoryId } from '../yaqeen-atlas/types/encyclopedia';

export interface StagedYaqeenQuizQuestion {
  id: string;
  stage: 1 | 2 | 3 | 4;
  categoryAr: string;
  categoryEn: string;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
  relatedArticleId?: string;
  relatedAtlasQuestionId?: string;
  relatedAtlasAxisId?: CategoryId;
}

export interface YaqeenQuizStageMeta {
  stage: 1 | 2 | 3 | 4;
  levelBadgeAr: string;
  levelBadgeEn: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  passPercent: number;
}

export const YAQEEN_QUIZ_STAGES: YaqeenQuizStageMeta[] = [
  {
    stage: 1,
    levelBadgeAr: 'المرحلة الأولى · التمهيدي',
    levelBadgeEn: 'Stage 1 · Foundation',
    titleAr: 'أصول اليقين ووجود الله والفطرة والقدر',
    titleEn: 'Foundations of Certainty, Existence of God, Fitrah & Qadar',
    descAr: 'ترسيخ البراهين العقلية الأولى: السببية، دليل التمانع، الفطرة والأخلاق، حكمة الابتلاء، ومعنى الحياة.',
    descEn: 'Core rational proofs: causality, divine oneness, moral conscience (Fitrah), wisdom of trials, and purpose of life.',
    passPercent: 70,
  },
  {
    stage: 2,
    levelBadgeAr: 'المرحلة الثانية · المتوسط',
    levelBadgeEn: 'Stage 2 · Intermediate',
    titleAr: 'دلائل النبوة وحفظ القرآن الكريم والسنة النبوية',
    titleEn: 'Proofs of Prophethood, Quran Preservation & Authentic Sunnah',
    descAr: 'براهين صدق النبي ﷺ، حفظ القرآن بالتواتر والقراءات، توثيق السنة بالإسناد، والسيرة النبوية بإنصاف تاريخي.',
    descEn: 'Prophetic truthfulness, mass-transmitted Quran preservation, isnad authentication, and fair historical Seerah.',
    passPercent: 70,
  },
  {
    stage: 3,
    levelBadgeAr: 'المرحلة الثالثة · المتقدم',
    levelBadgeEn: 'Stage 3 · Advanced',
    titleAr: 'العلم والكون والمرأة ومقاصد الشريعة',
    titleEn: 'Science, Cosmos, Women’s Justice & Objectives of Shariah',
    descAr: 'التناغم بين العلم والإيمان، الضبط الدقيق والفراغ الكمي، عدالة الميراث والأسرة، ومقاصد التشريع والرحمة.',
    descEn: 'Harmony of faith and science, cosmic fine-tuning, inheritance justice, family ethics, and Shariah objectives.',
    passPercent: 70,
  },
  {
    stage: 4,
    levelBadgeAr: 'المرحلة الرابعة · الإتقاني',
    levelBadgeEn: 'Stage 4 · Mastery',
    titleAr: 'التحصين الفكري، قضايا الشباب، والمناظرة الهادئة',
    titleEn: 'Intellectual Immunity, Youth Faith & Calm Dialogue Mastery',
    descAr: 'التعامل مع الفتور والوسواس ومقاطع التشكيك الرقمية، مقارنة الأديان بأدب، ومهارات الحوار الهادئ المقنع.',
    descEn: 'Navigating spiritual slumps, waswas, short-form doubt clips, respectful comparative religion, and calm dialogue.',
    passPercent: 70,
  },
];

// Additional vetted Azhar questions to complete 4 full stages x 10 questions = 40 questions
const EXTRA_STAGED_QUESTIONS: StagedYaqeenQuizQuestion[] = [
  // Stage 1 additions (to reach 10)
  {
    id: 'stg1-deism',
    stage: 1,
    categoryAr: 'الربوبية والوحي',
    categoryEn: 'Deism & Revelation',
    questionAr: 'ما التناقض الداخلي في دعوى «الربوبية» (الإيمان بوجود خالق حكيم مع إنكار إرسال الرسل)؟',
    questionEn: 'What is the internal contradiction in Deism (believing in a Wise Creator while denying revelation)?',
    optionsAr: [
      'إثبات الحكمة والكمال للخالق يناقض القول بأنه خلق الإنسان العاقل ثم تركه هملاً بلا هداية ولا بيان لغاية وجوده',
      'لأن الربوبية تنكر وجود القوانين الفيزيائية',
      'لأن الرسل جاؤوا لتعليم الرياضيات فقط',
      'لا يوجد فرق بين الربوبية والإسلام',
    ],
    optionsEn: [
      'Affirming a Wise Creator contradicts claiming He created conscious humans and abandoned them without guidance or purpose',
      'Because Deism denies physical laws',
      'Because prophets only taught mathematics',
      'There is no difference between Deism and Islam',
    ],
    correctIndex: 0,
    explanationAr:
      'الحكيم الذي أتقن خلق العين للنور والأذن للصوت أولى ألا يترك العقل والقلب حائرين بلا وحي يعرّف الإنسان بربه وغايته.',
    explanationEn:
      'The Wise Creator who finely crafted eyes for light and ears for sound would not leave human intellect and conscience unguided without revelation.',
    relatedAtlasQuestionId: 'existential-11',
    relatedAtlasAxisId: 'existential',
  },
  {
    id: 'stg1-omnipotence',
    stage: 1,
    categoryAr: 'قدرة الله والمغالطات',
    categoryEn: 'Divine Omnipotence',
    questionAr: 'كيف نرد علمياً ومنطقياً على مغالطة «هل يقدر الله أن يخلق صخرة يعجز عن رفعها»؟',
    questionEn: 'How do we logically answer the paradox “Can God create a stone too heavy for Him to lift”?',
    optionsAr: [
      'القدرة الإلهية تتعلق بالممكنات لا بالممتنعات العقلية المتناقضة كـ«دائرة مربعة» أو «إله عاجز»؛ فالتناقض اللفظي ليس شيئاً أصلاً',
      'نعم يقدر ثم يفقد قدرته',
      'هذا السؤال يثبت محدودية القدرة الإلهية',
      'الفيزياء تمنع وجود الصخور الكبيرة',
    ],
    optionsEn: [
      'Omnipotence pertains to logically possible realities, not self-contradictory nonsense like a “square circle” or an “almighty being who is weak”',
      'Yes, and then He loses omnipotence',
      'The paradox proves divine power is limited',
      'Physics forbids large stones',
    ],
    correctIndex: 0,
    explanationAr:
      'قرر أئمة الكلام أن المستحيل لذاته (كاجتماع النقيضين) عدم محض لا يصح أن تتعلق به القدرة، فالسؤال خلل في صياغة العبارة لا في قدرة الله.',
    explanationEn:
      'Classical Islamic theology clarifies that logical contradictions are non-things; failing to make a “square circle” reflects linguistic absurdity, not a limit on God.',
    relatedAtlasQuestionId: 'existential-14',
    relatedAtlasAxisId: 'existential',
  },
  {
    id: 'stg1-worship-need',
    stage: 1,
    categoryAr: 'حكمة العبادة',
    categoryEn: 'Wisdom of Worship',
    questionAr: 'إذا كان الله غنياً عن العالمين، فلماذا أمرنا بالعبادة والصلاة؟',
    questionEn: 'If God is completely Self-Sufficient, why did He command humanity to worship Him?',
    optionsAr: [
      'لأن نفع العبادة يعود بالكامل على الإنسان نفسه تزكيةً لقلبه وطمأنينةً لنفسه وارتقاءً بروحه، لا احتياجاً من الخالق سبحانه',
      'لأن العبادة تزيد في ملك الله شيئاً',
      'لأن الصلاة مجرد عادة تاريخية بلا أثر',
      'لإشغال الناس عن العمل الدنيوي',
    ],
    optionsEn: [
      'Because worship benefits the human being entirely—purifying the heart, granting serenity, and elevating the soul—not out of any need from God',
      'Because worship adds to God’s dominion',
      'Because prayer is merely an old custom',
      'To distract people from productive work',
    ],
    correctIndex: 0,
    explanationAr:
      'قال تعالى: ﴿وَمَن يَشْكُرْ فَإِنَّمَا يَشْكُرُ لِنَفْسِهِ وَمَن كَفَرَ فَإِنَّ اللَّهَ غَنِيٌّ حَمِيدٌ﴾؛ فالطبيب حين يصف الدواء لا ينتفع به بل ينتفع المريض.',
    explanationEn:
      'Quran 31:12 affirms that gratitude benefits the grateful person alone—just as a doctor prescribing medicine benefits the patient, not himself.',
    relatedAtlasQuestionId: 'existential-05',
    relatedAtlasAxisId: 'existential',
  },
  // Stage 2 additions (to reach 10)
  {
    id: 'stg2-qiraat',
    stage: 2,
    categoryAr: 'القراءات والأحرف السبعة',
    categoryEn: 'Quranic Qira’at',
    questionAr: 'ما حقيقة اختلاف القراءات القرآنية المتواترة (مثل حفص وورش)؟',
    questionEn: 'What is the true nature of the mass-transmitted Quranic recitations (such as Hafs and Warsh)?',
    optionsAr: [
      'هي وجوه تيسير وثراء دلالي متواترة عن النبي ﷺ يصدق بعضها بعضاً ولا يوجد بينها أي تناقض في العقيدة أو المعنى',
      'هي أخطاء نساخ متأخرين',
      'هي نسخ متعارضة في الأحكام الأساسية',
      'هي ترجمات مختلفة لنص مفقود',
    ],
    optionsEn: [
      'They are authenticated prophetic modes of recitation offering ease and complementary depth of meaning with zero contradiction',
      'They are late scribal mistakes',
      'They are conflicting versions of core doctrines',
      'They are translations of a lost text',
    ],
    correctIndex: 0,
    explanationAr:
      'القراءات المتواترة نزل بها جبريل على النبي ﷺ للتيسير على قبائل العرب وإثراء المعاني (مثل: مَلك / مالك يوم الدين)، وكلها محفوظة بأسانيد متصلة.',
    explanationEn:
      'Authentic Qira’at were revealed to facilitate recitation across Arab dialects and enrich meaning (e.g., King/Owner of Judgment Day), all preserved by unbroken chains.',
    relatedAtlasQuestionId: 'quran-02',
    relatedAtlasAxisId: 'quran',
  },
  {
    id: 'stg2-isra-miraj',
    stage: 2,
    categoryAr: 'السيرة ودلائل النبوة',
    categoryEn: 'Seerah & Miracles',
    questionAr: 'لماذا لا تُعدّ معجزة الإسراء والمعراج مستحيلة عقلاً؟',
    questionEn: 'Why is the Night Journey (Al-Isra’ wal-Mi‘raj) not rationally impossible?',
    optionsAr: [
      'لأن المعجزة خرق للعادة بقدرة من وضع قوانين الزمان والمكان أصلاً، لا خرق للمستحيل العقلي كاجتماع النقيضين',
      'لأنها كانت مجرد حلم منامي فقط',
      'لأن المسافة بين مكة والقدس قصيرة جداً',
      'لأنها حدثت بوسائل نقل بشرية عادية',
    ],
    optionsEn: [
      'Because a miracle suspends habitual physical regularity by the power of the Creator of space and time—not a logical contradiction',
      'Because it was merely a dream',
      'Because Makkah and Jerusalem are very close',
      'Because ordinary human transport was used',
    ],
    correctIndex: 0,
    explanationAr:
      'الذي خلق الزمان والمكان والضوء قادر على طيّهما لنبيه ﷺ؛ وقد أيد ذلك بوصف النبي ﷺ الدقيق لبيت المقدس وإخباره عن قوافل قريش في الطريق.',
    explanationEn:
      'The Creator of time and space can fold them by His will; this was corroborated by the Prophet’s precise description of Jerusalem and approaching caravans.',
    relatedAtlasQuestionId: 'seerah-08',
    relatedAtlasAxisId: 'seerah',
  },
  {
    id: 'stg2-hadith-matn',
    stage: 2,
    categoryAr: 'توثيق السنة النبوية',
    categoryEn: 'Hadith Authentication',
    questionAr: 'هل اكتفى المحدّثون بنقد «السند» فقط أم شمل منهجهم نقد «المتن» أيضاً؟',
    questionEn: 'Did Hadith scholars only examine chains of transmission (Isnad), or did they also critique text content (Matn)?',
    optionsAr: [
      'جمعوا بين نقد السند بدقة بالغة ونقد المتن بعرضه على القرآن والأصول الصحيحة والوقائع وكشف الشذوذ والعلة الخفية',
      'اهتموا بأسماء الرواة فقط دون النظر للمعنى',
      'قبلوا كل حديث مكتوب دون تمحيص',
      'بدأ نقد المتن في القرن العشرين فقط',
    ],
    optionsEn: [
      'They combined rigorous Isnad scrutiny with Matn criticism—testing against the Quran, established principles, historical facts, and hidden defects (‘Ilal)',
      'They only checked narrator names without examining content',
      'They accepted every written narration indiscriminately',
      'Matn criticism only began in the 20th century',
    ],
    correctIndex: 0,
    explanationAr:
      'اشتراط انتفاء «الشذوذ والعلة» في تعريف الحديث الصحيح هو قمة النقد الداخلي للمتن والسند معاً، كما في مصنفات العلل للدارقطني وابن أبي حاتم.',
    explanationEn:
      'Requiring freedom from anomaly (Shudhudh) and hidden defects (‘Illah) proves that rigorous content criticism was built into classical Hadith science.',
    relatedAtlasQuestionId: 'sunnah-09',
    relatedAtlasAxisId: 'sunnah',
  },
  // Stage 3 additions (to reach 10)
  {
    id: 'stg3-quantum-vacuum',
    stage: 3,
    categoryAr: 'العلم والإلحاد المعاصر',
    categoryEn: 'Physics & Philosophy',
    questionAr: 'ما المغالطة الفلسفية في الزعم بأن «الفراغ الكمي» يُغني عن الخالق في نشأة الكون؟',
    questionEn: 'What is the philosophical fallacy in claiming the “quantum vacuum” replaces the Creator?',
    optionsAr: [
      'أن «الفراغ الكمي» ليس عدماً فلسفياً محضاً، بل هو كيان فيزيائي محكوم بقوانين رياضية وطاقة وحقول تحتاج هي ذاتها إلى موجِد',
      'أن فيزياء الكم لا تعترف بالرياضيات',
      'أن الفراغ الكمي أقدم من المنطق',
      'أن العلماء أنكروا وجود الذرات',
    ],
    optionsEn: [
      'The quantum vacuum is NOT philosophical nothingness—it is a structured physical reality governed by laws, fields, and energy that itself requires a Creator',
      'Quantum physics rejects mathematics',
      'The quantum vacuum predates logic',
      'Scientists deny the existence of atoms',
    ],
    correctIndex: 0,
    explanationAr:
      'تسمية الحقول الكمية المضطربة بـ«اللاشيء» تلاعب لفظي؛ فالعدم المحض لا يملك قوانين ولا طاقة ولا قدرة على إنتاج كون منظم.',
    explanationEn:
      'Calling structured quantum fields “nothing” is a wordplay; absolute nothingness has no laws, energy, or potential to produce an ordered universe.',
    relatedAtlasQuestionId: 'science-08',
    relatedAtlasAxisId: 'science',
  },
  {
    id: 'stg3-fine-tuning',
    stage: 3,
    categoryAr: 'الإعجاز والضبط الكوني',
    categoryEn: 'Cosmic Fine-Tuning',
    questionAr: 'على ماذا يدل «الضبط الدقيق» (Fine-Tuning) لثوابت الفيزياء الكونية كالجاذبية والقوة النووية؟',
    questionEn: 'What does the extreme “Fine-Tuning” of cosmic physical constants such as gravity and nuclear forces indicate?',
    optionsAr: [
      'يدل على قصد وتقدير وإحكام حكيم، وهو مصداق قوله تعالى ﴿وَخَلَقَ كُلَّ شَيْءٍ فَقَدَّرَهُ تَقْدِيرًا﴾',
      'يدل على أن الكون نتج عن فوضى عشوائية مطلقة',
      'يدل على أن الثوابت الفيزيائية تتغير كل ثانية',
      'لا علاقة له بنشأة الحياة إطلاقاً',
    ],
    optionsEn: [
      'It points decisively to purposeful wisdom and precise design—echoing Quran 25:2: “He created everything and determined it with exact measure”',
      'It proves absolute random chaos',
      'Physical constants change randomly every second',
      'It has no relation to life’s existence',
    ],
    correctIndex: 0,
    explanationAr:
      'أي تغير ضئيل جداً في ثوابت الكون كان سيمنع تكون النجوم أو الكربون أو الحياة؛ والهروب لفرضية «الأكوان المتعددة» بلا دليل تجريبي يؤكد قوة برهان الإتقان.',
    explanationEn:
      'Even minuscule shifts in universal constants would prevent stars, chemistry, or life; appealing to unobservable multiverses only underscores the force of the design argument.',
    relatedAtlasQuestionId: 'science-06',
    relatedAtlasAxisId: 'science',
  },
  {
    id: 'stg3-women-financial',
    stage: 3,
    categoryAr: 'المرأة والعدالة الإسلامية',
    categoryEn: 'Women’s Rights in Islam',
    questionAr: 'كيف كرّم الإسلام المرأة في ذمتها المالية قبل القوانين الغربية الحديثة بأكثر من ١٣ قرناً؟',
    questionEn: 'How did Islam honor women’s financial status more than 13 centuries before modern Western legal reforms?',
    optionsAr: [
      'أقرّ لها ذمة مالية مستقلة كاملة وحق التملك والتجارة والمهر والنفقة الواجبة دون إلزامها بالإنفاق من مالها',
      'جعل مالها ملكاً لزوجها فور الزواج',
      'منعها من البيع والشراء والوصية',
      'ألزمها بالنفقة الكاملة على الأسرة وحدها',
    ],
    optionsEn: [
      'It granted her complete independent financial legal capacity, full property ownership, mahr, and guaranteed maintenance without obligating her to spend her own wealth',
      'It transferred her wealth to her husband upon marriage',
      'It barred her from trade and contracts',
      'It required her alone to finance the household',
    ],
    correctIndex: 0,
    explanationAr:
      'فهم عدالة الميراث والأسرة لا يكتمل إلا برؤية المنظومة المالية الكاملة التي تحفظ للمرأة ذمتها المستقلة وتلزم الرجل بأعباء النفقة.',
    explanationEn:
      'Understanding Islamic family justice requires seeing the whole system: women retain independent property while financial obligations rest on men.',
    relatedAtlasQuestionId: 'women-09',
    relatedAtlasAxisId: 'women',
  },
  // Stage 4 additions (to reach 10)
  {
    id: 'stg4-waswas',
    stage: 4,
    categoryAr: 'التحصين النفسي للشباب',
    categoryEn: 'Youth Faith & Waswas',
    questionAr: 'إذا هاجمت المسلم خواطر ووساوس قهرية كريهة في العقيدة رغماً عنه وهو يكرهها ويدافعها، فما حكمها في هدي النبي ﷺ؟',
    questionEn: 'When intrusive, unwanted doubts (Waswas) assail a believer who hates and resists them, how did the Prophet ﷺ classify this?',
    optionsAr: [
      'كراهيتها ومدافعتها علامة «صريح الإيمان» ولا يُؤاخذ العبد بما لم يطمئن إليه قلبه، والعلاج بالإعراض عنها والاستعاذة والعلاج المختص عند الحاجة',
      'تُخرج صاحبها من الإيمان فوراً',
      'تعني أن يتوقف عن الصلاة تماماً',
      'يجب عليه الاسترسال في مناقشة كل وسواس لساعات',
    ],
    optionsEn: [
      'Disliking and rejecting intrusive thoughts is a sign of “clear faith” (Sarih al-Iman); the believer is not sinful for them and treats them by ignoring them, seeking refuge, and clinical care when needed',
      'They immediately nullify one’s faith',
      'They require stopping prayer completely',
      'One must argue with every intrusive thought for hours',
    ],
    correctIndex: 0,
    explanationAr:
      'لما اشتكى الصحابة من خواطر يكرهون النطق بها، قال النبي ﷺ: «ذاك صريح الإيمان»؛ لأن اللص لا يدخل إلا بيتاً فيه كنز، وكراهية القلب للوسواس دليل حياته وإيمانه.',
    explanationEn:
      'When Companions complained of hated intrusive thoughts, the Prophet ﷺ reassured them: “That is clear faith”—repulsion toward evil thoughts proves a living heart.',
    relatedAtlasQuestionId: 'youth-03',
    relatedAtlasAxisId: 'youth_faith',
  },
  {
    id: 'stg4-viral-clips',
    stage: 4,
    categoryAr: 'التحصين الرقمي للشباب',
    categoryEn: 'Digital Doubt Literacy',
    questionAr: 'ما المنهج العلمي الأصح عند مشاهدة مقطع قصير (٣٠ ثانية) يطرح شبهة سريعة على منصات التواصل؟',
    questionEn: 'What is the soundest methodology when encountering a 30-second viral clip raising a fast doubt on social media?',
    optionsAr: [
      'التثبّت أولاً من صحة النص وسياقه الكامل ثم الرجوع للرد العلمي الموثّق وعدم الحكم من لقطة مبتورة أو موسيقى مؤثرة',
      'تصديق المقطع فوراً بسبب كثرة المشاهدات',
      'نشر المقطع بين الأصدقاء مع تعليق غاضب قبل التحقق',
      'ترك الدين بالكامل بسبب شبهة غير محققة',
    ],
    optionsEn: [
      'Verify the exact text and full context first, consult documented scholarly answers, and never judge from a clipped quote or dramatic editing',
      'Believe it immediately due to high view counts',
      'Repost it angrily before verifying',
      'Abandon faith over an unverified clip',
    ],
    correctIndex: 0,
    explanationAr:
      'تعتمد مقاطع التشكيك السريعة على بتر السياق والتهويل العاطفي؛ وبمجرد إعادة الآية أو الحديث لسياقه وقراءة الرد الموثّق يتبخر الإشكال.',
    explanationEn:
      'Short doubt clips rely on stripped context and emotional framing; restoring full context and verified scholarship dissolves the illusion quickly.',
    relatedAtlasQuestionId: 'youth-08',
    relatedAtlasAxisId: 'youth_faith',
  },
  {
    id: 'stg4-spiritual-slump',
    stage: 4,
    categoryAr: 'فتور العبادة والإيمان',
    categoryEn: 'Spiritual Resilience',
    questionAr: 'حين يمر الشاب بفترة فتور ويشعر أنه يصلي بلا خشوع كامل كما كان سابقاً، ما الموقف الشرعي والتربوي الصحيح؟',
    questionEn: 'When a young Muslim experiences a spiritual slump and feels less khushu‘ in prayer, what is the right response?',
    optionsAr: [
      'الثبات على الفرائض وعدم ترك الصلاة أبداً، وتجديد الصلة بالقرآن والدعاء والتدرّج اللطيف؛ فالإيمان يزيد وينقص',
      'ترك الصلاة حتى يعود الخشوع الكامل',
      'الحكم على النفس بالنفاق واليأس من رحمة الله',
      'الانعزال التام عن المسجد والصحبة الصالحة',
    ],
    optionsEn: [
      'Stay steadfast on obligatory prayers, never abandon worship, and gently renew connection with the Quran and du‘a—faith naturally ebbs and flows',
      'Stop praying until full emotion returns',
      'Declare oneself a hypocrite and despair',
      'Isolate completely from good company',
    ],
    correctIndex: 0,
    explanationAr:
      'أرشد النبي ﷺ حنظلة رضي الله عنه بقوله «ساعةً وساعة»، وثبات العبد على الصلاة وقت الفتور أعظم أجراً لأنه عبادة لله لا لمجرد المشاعر العابرة.',
    explanationEn:
      'The Prophet ﷺ comforted Hanzalah with “an hour and an hour”; remaining faithful during dry seasons shows sincere devotion to God beyond passing moods.',
    relatedAtlasQuestionId: 'youth-01',
    relatedAtlasAxisId: 'youth_faith',
  },
  {
    id: 'stg4-calm-dialogue',
    stage: 4,
    categoryAr: 'قواعد الحوار الهادئ',
    categoryEn: 'Calm Dialogue Ethics',
    questionAr: 'ما القاعدة الذهبية الأولى في الحوار القرآني الهادئ مع من يطرح شبهة أو تساؤلاً عقدياً؟',
    questionEn: 'What is the golden first rule of Quranic calm dialogue when someone raises a doubt or question?',
    optionsAr: [
      'حسن الاستماع، وتحرير محل السؤال بدقة، والرد بالحكمة والموعظة الحسنة والبرهان الواضح دون سخرية أو اتهام للنوايا',
      'رفع الصوت ومقاطعة السائل لإسكاته سريعاً',
      'اتهام كل سائل بسوء النية والكفر قبل سماع سؤاله',
      'تأليف إجابات غير موثقة لإظهار الغلبة في النقاش',
    ],
    optionsEn: [
      'Listen attentively, define the exact question fairly, and respond with wisdom, kindness, and clear proof—without mockery or judging intentions',
      'Raise your voice and interrupt to silence them',
      'Accuse every questioner of bad faith before listening',
      'Invent unverified answers just to win the argument',
    ],
    correctIndex: 0,
    explanationAr:
      'قال تعالى: ﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ﴾؛ فالغاية هي الهداية وكشف الحق لا الانتصار للنفس.',
    explanationEn:
      'Quran 16:125 commands inviting with wisdom and arguing in the best manner—the goal is illuminating truth and guiding hearts, not ego-driven victory.',
    relatedAtlasQuestionId: 'existential-12',
    relatedAtlasAxisId: 'existential',
  },
];

function mapAtlasCategoryToStage(cat: CategoryId): 1 | 2 | 3 | 4 {
  switch (cat) {
    case 'existential':
      return 1;
    case 'quran':
    case 'sunnah':
    case 'seerah':
      return 2;
    case 'science':
    case 'women':
    case 'governance':
      return 3;
    case 'youth_faith':
    case 'contemporary':
    default:
      return 4;
  }
}

function mapLegacyQuizIdToStage(id: string): 1 | 2 | 3 | 4 {
  if (['q-causality', 'q-tawheed', 'q-qadar', 'q-evil', 'q-fitrah'].includes(id)) return 1;
  if (['q-quran-ijaz', 'q-quran-preservation', 'q-sunnah-isnad', 'q-isa-maryam'].includes(id)) return 2;
  if (['q-miracles-science', 'q-inheritance', 'q-freedom-belief'].includes(id)) return 3;
  return 4;
}

const ATLAS_CATEGORY_LABEL_AR: Record<CategoryId, string> = {
  existential: 'الأسئلة الوجودية والإيمان',
  youth_faith: 'إيمان الشباب واليقين القلبي',
  science: 'العلم والكون والإعجاز',
  quran: 'القرآن الكريم وحفظه',
  sunnah: 'السنة النبوية وتوثيقها',
  seerah: 'السيرة النبوية والإنصاف التاريخي',
  women: 'المرأة والأسرة في الإسلام',
  governance: 'التشريع والعدل والحرية',
  contemporary: 'التحديات الفكرية المعاصرة',
};

const ATLAS_CATEGORY_LABEL_EN: Record<CategoryId, string> = {
  existential: 'Existential Questions & Faith',
  youth_faith: 'Youth Faith & Spiritual Certainty',
  science: 'Science & Cosmos',
  quran: 'The Holy Quran',
  sunnah: 'Prophetic Sunnah',
  seerah: 'Prophetic Seerah',
  women: 'Women & Family Justice',
  governance: 'Shariah & Governance',
  contemporary: 'Contemporary Challenges',
};

/**
 * Unified 40-question progressive quiz across 4 structured stages (10 questions per stage),
 * merging Al-Zahid's 12 foundational mastery questions + Yaqeen Atlas's 15 immunity questions
 * + 13 additional vetted Azhar questions.
 */
export const ALL_STAGED_YAQEEN_QUIZ: StagedYaqeenQuizQuestion[] = (() => {
  const fromLegacy: StagedYaqeenQuizQuestion[] = YAQEEN_MASTERY_QUIZ.map((q) => ({
    id: q.id,
    stage: mapLegacyQuizIdToStage(q.id),
    categoryAr: q.categoryAr,
    categoryEn: q.categoryEn,
    questionAr: q.questionAr,
    questionEn: q.questionEn,
    optionsAr: q.optionsAr,
    optionsEn: q.optionsEn,
    correctIndex: q.correctIndex,
    explanationAr: q.explanationAr,
    explanationEn: q.explanationEn,
    relatedArticleId: q.relatedArticleId,
  }));

  const fromAtlas: StagedYaqeenQuizQuestion[] = CERTAINTY_QUIZ_QUESTIONS.map((q) => ({
    id: `atlas-${q.id}`,
    stage: mapAtlasCategoryToStage(q.categoryId),
    categoryAr: ATLAS_CATEGORY_LABEL_AR[q.categoryId],
    categoryEn: ATLAS_CATEGORY_LABEL_EN[q.categoryId],
    questionAr: q.questionByLang.ar,
    questionEn: q.questionByLang.en,
    optionsAr: [...q.optionsByLang.ar],
    optionsEn: [...q.optionsByLang.en],
    correctIndex: q.correctIndex,
    explanationAr: q.explanationByLang.ar,
    explanationEn: q.explanationByLang.en,
    relatedAtlasQuestionId: q.relatedQuestionId,
    relatedAtlasAxisId: q.categoryId,
  }));

  const pool = [...fromLegacy, ...fromAtlas, ...EXTRA_STAGED_QUESTIONS];

  // Balance neatly into exactly 10 questions per stage (total 40)
  const buckets: Record<1 | 2 | 3 | 4, StagedYaqeenQuizQuestion[]> = {
    1: [],
    2: [],
    3: [],
    4: [],
  };
  const overflow: StagedYaqeenQuizQuestion[] = [];

  for (const q of pool) {
    if (buckets[q.stage].length < 10) {
      buckets[q.stage].push(q);
    } else {
      overflow.push(q);
    }
  }

  for (const stageNum of [4, 3, 2, 1] as const) {
    while (buckets[stageNum].length < 10 && overflow.length > 0) {
      const moved = overflow.shift()!;
      buckets[stageNum].push({ ...moved, stage: stageNum });
    }
  }

  return [...buckets[1], ...buckets[2], ...buckets[3], ...buckets[4]];
})();

export function getQuestionsForStage(stage: 1 | 2 | 3 | 4): StagedYaqeenQuizQuestion[] {
  return ALL_STAGED_YAQEEN_QUIZ.filter((q) => q.stage === stage);
}
