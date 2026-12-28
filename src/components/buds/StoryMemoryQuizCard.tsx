import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, Star, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GRANDPA_HEAD_ICON_URL } from '../../data/budsBedtimeTalesData';
import { formatDigits } from '../../lib/arabicDigits';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { resolvePublicAssetUrl } from '../../lib/publicAssetUrl';

export interface StoryQuizQuestion {
  qAr: string;
  qEn: string;
  optionsAr: [string, string, string];
  optionsEn: [string, string, string];
  correctIndex: 0 | 1 | 2;
  image?: string;
  praiseAr: string;
  praiseEn: string;
}

const QUIZ_DONE_STORAGE_KEY = 'zahed_buds_memory_quiz_done_v1';

function loadCompletedQuizIds(): string[] {
  try {
    const raw = localStorage.getItem(QUIZ_DONE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveCompletedQuizId(storyId: string): boolean {
  const prev = loadCompletedQuizIds();
  if (prev.includes(storyId)) return false;
  try {
    localStorage.setItem(QUIZ_DONE_STORAGE_KEY, JSON.stringify([...prev, storyId]));
  } catch {
    // ignore storage errors
  }
  return true;
}

const GRANDPA_STORY_QUIZZES: Record<string, StoryQuizQuestion[]> = {
  'namoula-toto': [
    {
      qAr: 'ليه النملة الذكية نادت على باقي النمل بسرعة؟',
      qEn: 'Why did the clever ant call out to all the other ants quickly?',
      optionsAr: ['عشان تحميهم وتنصحهم يدخلوا بيوتهم', 'عشان يلعبوا استغماية', 'عشان يناموا بدري'],
      optionsEn: ['To protect them and warn them to enter safely', 'To play hide and seek', 'To take a nap'],
      correctIndex: 0,
      image: '/assets/braaem/namoula_03.jpg',
      praiseAr: 'شاطر جداً! النملة بتحب الخير لغيرها وحمت أصحابها.',
      praiseEn: 'Bravo! The ant cared about others and kept her community safe.',
    },
    {
      qAr: 'سيدنا سليمان عليه السلام عمل إيه لما سمع كلام النملة؟',
      qEn: 'What did Prophet Sulayman (AS) do when he heard the ant?',
      optionsAr: ['اتجاهلها ومشي', 'ابتسم وشكر ربنا ووجّه جيشه يبعد عنها', 'زعل منها'],
      optionsEn: ['Ignored her and walked on', 'Smiled, thanked Allah, and guided his army gently', 'Got upset'],
      correctIndex: 1,
      image: '/assets/braaem/namoula_05.jpg',
      praiseAr: 'ممتاز! سيدنا سليمان شكر الله وكان رحيماً حتى بالنملة الصغيرة.',
      praiseEn: 'Wonderful! Prophet Sulayman thanked Allah and showed mercy to even a tiny ant.',
    },
    {
      qAr: 'إيه أجمل درس اتعلمناه من حدوتة النملة؟',
      qEn: 'What is the greatest lesson we learned from the ant’s story?',
      optionsAr: ['التكسل وتأجيل الشغل', 'التعاون والنصيحة بالخير وشكر الله', 'الأنانية واللعب لوحدنا'],
      optionsEn: ['Laziness and delaying tasks', 'Teamwork, kindness, and thanking Allah', 'Being selfish'],
      correctIndex: 1,
      image: '/assets/braaem/namoula_08.jpg',
      praiseAr: 'الله ينوّر عليك! نكبر بالعلم ونحلو بالأخلاق.',
      praiseEn: 'Amazing! Growing with knowledge and shining with good character.',
    },
  ],
  'bee-asoula': [
    {
      qAr: 'النحلة عسولة بتروح فين عشان تعمل العسل الجميل؟',
      qEn: 'Where does Asoula the bee go to make sweet honey?',
      optionsAr: ['للأزهار النضيفة الطيبة', 'للتراب والأماكن الوسخة', 'لقاع البحر'],
      optionsEn: ['Clean, fragrant flowers', 'Dust and dirty places', 'The bottom of the sea'],
      correctIndex: 0,
      image: '/assets/braaem/asoula_02.jpg',
      praiseAr: 'برافو عليك! النحلة ما بتختارش إلا الطيب النضيف.',
      praiseEn: 'Great job! The bee only chooses what is clean and pure.',
    },
    {
      qAr: 'ربنا قال في القرآن إن في العسل إيه للناس؟',
      qEn: 'What did Allah say honey brings to people in the Quran?',
      optionsAr: ['تعب ونوم', 'شفاء وبركة للناس', 'ملح وماء'],
      optionsEn: ['Sleepiness', 'Healing and blessing for people', 'Salt and water'],
      correctIndex: 1,
      image: '/assets/braaem/asoula_05.jpg',
      praiseAr: 'ممتاز يا بطل! ﴿فِيهِ شِفَاءٌ لِلنَّاسِ﴾.',
      praiseEn: 'Spot on! Allah placed healing for humanity inside honey.',
    },
    {
      qAr: 'إزاي النحل بيعيش جوه الخلية مع بعضه؟',
      qEn: 'How do bees live and work together inside their hive?',
      optionsAr: ['بنظام وتعاون وإتقان', 'بخناق وفوضى', 'كل واحد لوحده'],
      optionsEn: ['With order, teamwork, and excellence', 'With fighting and mess', 'Each one alone'],
      correctIndex: 0,
      image: '/assets/braaem/asoula_07.jpg',
      praiseAr: 'أحسنت! المؤمن زي النحلة منظم ومتعاون ومفيد لغيره.',
      praiseEn: 'Well done! A believer is organized, cooperative, and helpful like a bee.',
    },
  ],
  'brave-hudhud': [
    {
      qAr: 'ليه الهدهد الشجاع غاب شوية عن مجلس سيدنا سليمان؟',
      qEn: 'Why was the brave Hoopoe briefly absent from Prophet Sulayman’s gathering?',
      optionsAr: ['كان بيلعب وينام', 'شاف خبر مهم في مملكة سبأ وجاء يبلغه بأمانة', 'تاه في السحاب'],
      optionsEn: ['He was sleeping', 'He found important news in Sheba and reported it honestly', 'He got lost'],
      correctIndex: 1,
      image: '/assets/braaem/hudhud_03.jpg',
      praiseAr: 'رائع! الهدهد كان صادق وأمين ومهتم بالخير والتوحيد.',
      praiseEn: 'Awesome! The Hoopoe was truthful, loyal, and cared about truth.',
    },
    {
      qAr: 'سيدنا سليمان عمل إيه قبل ما يحكم على خبر الهدهد؟',
      qEn: 'What did Prophet Sulayman do before judging the Hoopoe’s report?',
      optionsAr: ['صدّق فوراً من غير تأكد', 'قال سنتأكد ونشوف صدق كلامك', 'طرد الهدهد'],
      optionsEn: ['Believed without checking', 'Verified the news carefully first', 'Sent the Hoopoe away'],
      correctIndex: 1,
      image: '/assets/braaem/hudhud_05.jpg',
      praiseAr: 'ذكي جداً! التثبت والتأكد من الأخبار صفة العظماء.',
      praiseEn: 'Super smart! Verifying news carefully is a noble habit.',
    },
    {
      qAr: 'إيه اللي اتعلمناه من الهدهد الشجاع؟',
      qEn: 'What did we learn from the brave Hoopoe?',
      optionsAr: ['الشجاعة في قول الحق والأمانة', 'الخوف والاختباء', 'الكذب عند الخطأ'],
      optionsEn: ['Courage to speak truth and honesty', 'Hiding in fear', 'Making up excuses'],
      correctIndex: 0,
      image: '/assets/braaem/hudhud_07.jpg',
      praiseAr: 'بطل براعم الزاهد! الشجاعة والصدق دايماً بيكسبوا.',
      praiseEn: 'True Buds hero! Courage and honesty always shine.',
    },
  ],
  'jinn-throne-bilqis': [
    {
      qAr: 'مين اللي قدّر يجيب عرش الملكة بلقيس في لمح البصر؟',
      qEn: 'Who brought Queen Bilqis’s throne in the blink of an eye?',
      optionsAr: ['العفريت القوي', 'العالِم الصالح اللي عنده علم من الكتاب', 'جنود الجيش'],
      optionsEn: ['The strong Ifrit', 'The righteous scholar who had knowledge of the Book', 'The soldiers'],
      correctIndex: 1,
      image: '/assets/braaem/jinn_04.jpg',
      praiseAr: 'ممتاز يا بطل! العلم والإيمان أقوى من العضلات.',
      praiseEn: 'Brilliant! True knowledge and faith are stronger than raw muscle.',
    },
    {
      qAr: 'سيدنا سليمان قال إيه أول ما شاف العرش قدامه؟',
      qEn: 'What did Prophet Sulayman say when he saw the throne before him?',
      optionsAr: ['أنا أعظم ملك في الدنيا', 'هذا من فضل ربي ليبلوني أأشكر أم أكفر', 'العرش ده بتاعي لوحدي'],
      optionsEn: ['I am the greatest king', 'This is by the favor of my Lord to test my gratitude', 'This belongs only to me'],
      correctIndex: 1,
      image: '/assets/braaem/jinn_05.jpg',
      praiseAr: 'ما شاء الله عليك! التواضع وشكر الله عند النعمة صفة الأنبياء.',
      praiseEn: 'MashaAllah! Humility and thanking Allah for blessings is the way of Prophets.',
    },
    {
      qAr: 'إيه سر التفوق الحقيقي اللي اتعلمناه من القصة؟',
      qEn: 'What is the true secret of excellence in this story?',
      optionsAr: ['العلم النافع مع التواضع وشكر الله', 'التفاخر والغرور', 'القوة البدنية فقط'],
      optionsEn: ['Beneficial knowledge with humility and gratitude', 'Boasting', 'Physical strength alone'],
      correctIndex: 0,
      image: '/assets/braaem/jinn_07.jpg',
      praiseAr: 'برافو عليك! نكبر بالعلم ونحلو بالأخلاق.',
      praiseEn: 'Bravo! We grow with knowledge and shine with character.',
    },
  ],
  'whale-yunus-book': [
    {
      qAr: 'إيه الدعاء الجميل اللي دعا بيه سيدنا يونس في بطن الحوت؟',
      qEn: 'What beautiful prayer did Prophet Yunus (AS) recite inside the whale?',
      optionsAr: ['لا إله إلا أنت سبحانك إني كنت من الظالمين', 'أين الطريق للبيت', 'يا حوت افتح فمك'],
      optionsEn: ['There is no deity except You; exalted are You, I was among the wrongdoers', 'Where is the way home?', 'Open your mouth'],
      correctIndex: 0,
      image: '/assets/braaem/whale_04.jpg',
      praiseAr: 'أحسنت يا بطل! ده دعاء تفريج الكروب اللي استجاب ربنا بيه.',
      praiseEn: 'Wonderful! That is the noble du’a of relief that Allah answered.',
    },
    {
      qAr: 'الحوت عمل إيه بسيدنا يونس بأمر ربنا؟',
      qEn: 'How did the whale treat Prophet Yunus by Allah’s command?',
      optionsAr: ['أذاه وكسر عظمه', 'حفظه برحمة وما أذاهوش لحد ما وصّله للشط بأمان', 'نسيه في البحر'],
      optionsEn: ['Hurt him', 'Kept him completely safe until placing him gently on the shore', 'Forgot him'],
      correctIndex: 1,
      image: '/assets/braaem/whale_05.jpg',
      praiseAr: 'ممتاز! كل المخلوقات بتسمع كلام ربنا وتنفذ أمره برحمة.',
      praiseEn: 'Great! Every creature obeys Allah’s merciful command.',
    },
    {
      qAr: 'لو وقعنا في مشكلة أو حسّينا بضيق نعمل إيه؟',
      qEn: 'What should we do when we face a hard moment or feel sad?',
      optionsAr: ['نستسلم ونزعل وبس', 'نلجأ لربنا بالدعاء والصبر والاستغفار', 'نغضب من اللي حوالينا'],
      optionsEn: ['Give up', 'Turn to Allah with du’a, patience, and seeking forgiveness', 'Get angry at everyone'],
      correctIndex: 1,
      image: '/assets/braaem/whale_07.jpg',
      praiseAr: 'شاطر جداً! ربنا قريب وبيسمع الدعاء دايماً.',
      praiseEn: 'Super! Allah is always near and answers sincere prayers.',
    },
  ],
  'elephant-mahmoud': [
    {
      qAr: 'الفيل «محمود» عمل إيه لما قرب من الكعبة المشرفة؟',
      qEn: 'What did Mahmoud the elephant do when he approached the Holy Kaaba?',
      optionsAr: ['جرى بسرعة ناحيتها', 'برك على الأرض ورفض يمشي ناحية بيت الله', 'نام في الطريق'],
      optionsEn: ['Ran toward it', 'Knelt down and refused to march against the House of Allah', 'Fell asleep'],
      correctIndex: 1,
      image: '/assets/braaem/elephant_04.jpg',
      praiseAr: 'برافو عليك! الفيل محمود عرف حرمة بيت الله ورفض الأذى.',
      praiseEn: 'Bravo! Mahmoud respected the House of Allah and refused to harm it.',
    },
    {
      qAr: 'ربنا حمى الكعبة المشرفة بإيه في عام الفيل؟',
      qEn: 'How did Allah protect the Holy Kaaba in the Year of the Elephant?',
      optionsAr: ['بطيور أبابيل شايلة حجارة من سجيل', 'بجيش ضخم من الجنود', 'بسور من الحديد'],
      optionsEn: ['Flocks of Ababil birds carrying stones of baked clay', 'A giant army', 'An iron wall'],
      correctIndex: 0,
      image: '/assets/braaem/elephant_05.jpg',
      praiseAr: 'ممتاز! ﴿وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ﴾ — للبيت رب يحميه.',
      praiseEn: 'Spot on! The House of Allah has a Lord who always protects it.',
    },
    {
      qAr: 'إيه الدرس اللي بنتعلمه من قصة الفيل محمود؟',
      qEn: 'What lesson do we learn from Mahmoud the elephant?',
      optionsAr: ['احترام المقدسات وأن الله يحمي الحق دائماً', 'القوة والغرور بينفعوا', 'مخالفة النصيحة'],
      optionsEn: ['Respecting sacred places and trusting Allah’s protection', 'Arrogance wins', 'Ignoring advice'],
      correctIndex: 0,
      image: '/assets/braaem/elephant_07.jpg',
      praiseAr: 'يا سلام عليك يا بطل براعم الزاهد!',
      praiseEn: 'You nailed it, Al-Zahid Buds champion!',
    },
  ],
  'crow-teacher': [
    {
      qAr: 'ربنا بعت الغراب المعلم عشان يعلّم قابيل إيه؟',
      qEn: 'What did Allah send the Crow Teacher to show Qabil?',
      optionsAr: ['إزاي يطير فوق الجبل', 'إزاي يحفر في الأرض ويدفن أخوه بكرامة', 'إزاي يصطاد سمك'],
      optionsEn: ['How to fly', 'How to dig the earth and bury his brother with dignity', 'How to fish'],
      correctIndex: 1,
      image: '/assets/braaem/crow_05.webp',
      praiseAr: 'شاطر جداً! الغراب حفر في الأرض بأمر ربنا عشان يعلّم الإنسان.',
      praiseEn: 'Great answer! The crow dug the earth to teach human dignity.',
    },
    {
      qAr: 'إيه الصفة الوحشة اللي خلّت قابيل يغلط في حق أخوه هابيل؟',
      qEn: 'Which bad feeling led Qabil to make a terrible mistake?',
      optionsAr: ['الغيرة والحسد والغضب', 'المحبة والتعاون', 'الصبر والهدوء'],
      optionsEn: ['Jealousy, envy, and anger', 'Love and kindness', 'Patience'],
      correctIndex: 0,
      image: '/assets/braaem/crow_03.webp',
      praiseAr: 'ممتاز يا بطل! لازم نحب الخير لإخواتنا ونبعد عن الغيرة والغضب.',
      praiseEn: 'Well done! We love good for our siblings and stay away from envy.',
    },
    {
      qAr: 'إيه أجمل حاجة نعملها لو حد نجح أو جاب حاجة حلوة؟',
      qEn: 'What is the best thing to do when someone succeeds or gets something nice?',
      optionsAr: ['نزعل منه ونغير', 'نفرح له ونقول له ما شاء الله ومبروك', 'نتخانق معاه'],
      optionsEn: ['Feel jealous', 'Be happy for them and say MashaAllah!', 'Argue with them'],
      correctIndex: 1,
      image: '/assets/braaem/crow_07.webp',
      praiseAr: 'برافو عليك! القلب النضيف بيفرح لغيره دايماً.',
      praiseEn: 'Bravo! A pure heart always rejoices for others.',
    },
  ],
  'yellow-cow': [
    {
      qAr: 'إيه لون البقرة اللي ربنا وصفها لقوم سيدنا موسى؟',
      qEn: 'What color was the cow Allah described to Prophet Musa’s people?',
      optionsAr: ['سوداء داكنة', 'صفرا فاقع لونها يفرح اللي يشوفها', 'بيضاء فيها بقع'],
      optionsEn: ['Dark black', 'Bright golden yellow that delights whoever sees it', 'Spotted white'],
      correctIndex: 1,
      image: '/assets/braaem/cow_06.webp',
      praiseAr: 'ممتاز! ﴿صَفْرَاءُ فَاقِعٌ لَّوْنُهَا تَسُرُّ النَّاظِرِينَ﴾.',
      praiseEn: 'Wonderful! A bright yellow cow pleasing to all who see her.',
    },
    {
      qAr: 'ليه قوم سيدنا موسى تعبوا جداً وهم بيدوروا على البقرة؟',
      qEn: 'Why did the people have such a hard time finding the cow?',
      optionsAr: ['عشان ما كانش في بقر', 'عشان كتروا الأسئلة وأخّروا الطاعة فصعّبوها على نفسهم', 'عشان ضاعوا في الليل'],
      optionsEn: ['There were no cows', 'Because they kept delaying and asking unnecessary questions', 'They got lost'],
      correctIndex: 1,
      image: '/assets/braaem/cow_05.webp',
      praiseAr: 'ذكي جداً! الطاعة السريعة بتسهل الدنيا وكتر التأخير بيصعّبها.',
      praiseEn: 'Super smart! Prompt obedience makes life easy, while stalling makes it hard.',
    },
    {
      qAr: 'لما ماما أو بابا يطلبوا مننا حاجة مفيدة نعمل إيه؟',
      qEn: 'When Mom or Dad asks us to do something helpful, what should we do?',
      optionsAr: ['نسمع الكلام بسرعة بابتسامة من أول مرة', 'نأجل ونقول بعدين', 'نسأل ميت سؤال عشان نهرب'],
      optionsEn: ['Listen right away with a smile', 'Delay and say later', 'Make excuses'],
      correctIndex: 0,
      image: '/assets/braaem/cow_07.webp',
      praiseAr: 'أحسنت يا بطل! هو ده كلام الشاطرين فعلاً.',
      praiseEn: 'Awesome! That is the exact way of smart, kind kids.',
    },
  ],
  'salih-camel': [
    {
      qAr: 'ناقة سيدنا صالح المعجزة طلعت منين بأمر ربنا؟',
      qEn: 'Where did Prophet Salih’s miraculous she-camel emerge from by Allah’s command?',
      optionsAr: ['من قلب الصخرة الكبيرة', 'من جوه البحر', 'من فوق السحاب'],
      optionsEn: ['From the heart of a giant solid rock', 'From the sea', 'From the clouds'],
      correctIndex: 0,
      image: '/assets/braaem/camel_03.webp',
      praiseAr: 'رائع! الصخرة اتشقت وطلع منها نور وناقة كبيرة آية من عند ربنا.',
      praiseEn: 'Amazing! The rock split open and the miraculous camel stepped out.',
    },
    {
      qAr: 'إزاي سيدنا صالح نظّم الشرب من البئر بين الناس والناقة؟',
      qEn: 'How did Prophet Salih organize drinking water from the well?',
      optionsAr: ['يوم تشرب هي ويوم يشربوا الناس بالعدل', 'الناقة ما تشربش خالص', 'الناس تسبق وتمنعها'],
      optionsEn: ['One day for the camel and one day for the people fairly', 'No water for the camel', 'No turns at all'],
      correctIndex: 0,
      image: '/assets/braaem/camel_04.webp',
      praiseAr: 'ممتاز يا بطل! ربنا بيعلمنا العدل وانتظار الدور.',
      praiseEn: 'Great! Allah teaches us fairness and taking turns patiently.',
    },
    {
      qAr: 'إيه الواجب علينا تجاه كل حيوان ضعيف نشوفه؟',
      qEn: 'How should we treat every animal we meet?',
      optionsAr: ['نرحمه ونطعمه ونسقيه وما نأذيهوش أبداً', 'نضايقه ونخوّفه', 'نهمله وهو عطشان'],
      optionsEn: ['Show mercy, feed/water it, and never harm it', 'Tease it', 'Ignore it when thirsty'],
      correctIndex: 0,
      image: '/assets/braaem/camel_07.webp',
      praiseAr: 'بارك الله فيك! الحيوان أمانة من ربنا نرحمه وما نأذيهوش.',
      praiseEn: 'Bless you! Animals are a trust from Allah to treat with mercy.',
    },
  ],
  'qitmir-cave': [
    {
      qAr: 'إيه الدعاء الجميل اللي دعا بيه أصحاب الكهف أول ما دخلوا الكهف؟',
      qEn: 'What beautiful prayer did the Companions of the Cave recite upon entering?',
      optionsAr: [
        'ربنا آتنا من لدنك رحمة وهيئ لنا من أمرنا رشدا',
        'يا رب ادينا قصر كبير',
        'يا رب ننام يوم واحد بس',
      ],
      optionsEn: [
        'Our Lord, grant us mercy from Yourself and guide us rightly in our affair',
        'Grant us a big palace',
        'Let us sleep just one hour',
      ],
      correctIndex: 0,
      image: '/assets/braaem/qitmir_03.webp',
      praiseAr: 'ممتاز يا بطل! دعاء أصحاب الكهف دعاء رائع نحفظه وندعي بيه دايماً.',
      praiseEn: 'Bravo! The du’a of the Cave is a wonderful prayer to memorize and recite.',
    },
    {
      qAr: 'الفتية ناموا في الكهف قد إيه بأمر ربنا، وقطمير كان فين؟',
      qEn: 'How long did the youths sleep in the cave, and where was Qitmir?',
      optionsAr: [
        'أسبوع واحد وكان قطمير في السوق',
        'تلتمية سنة وتسع سنين وقطمير نايم قدام الباب بيحرسهم بوفاء',
        'يوم واحد بس',
      ],
      optionsEn: [
        'One week while Qitmir was at the market',
        '309 years while loyal Qitmir guarded them at the entrance',
        'Just one single day',
      ],
      correctIndex: 1,
      image: '/assets/braaem/qitmir_04.webp',
      praiseAr: 'رائع! الصحبة الصالحة والوفاء رفعوا مكانة قطمير حتى اتذكر في القرآن.',
      praiseEn: 'Awesome! Loyalty and righteous company honored Qitmir in the Quran.',
    },
    {
      qAr: 'إزاي أهل المدينة عرفوا إن الفتية ناموا سنين طويلة جداً؟',
      qEn: 'How did the townspeople realize the youths had slept for centuries?',
      optionsAr: [
        'من العملة الفضة القديمة اللي من تلتمية سنة',
        'من صوت قطمير العالي',
        'من الجواب اللي كان معاهم',
      ],
      optionsEn: [
        'From the 300-year-old silver coin at the market',
        'From Qitmir barking loudly',
        'From a letter they carried',
      ],
      correctIndex: 0,
      image: '/assets/braaem/qitmir_06.webp',
      praiseAr: 'شاطر جداً! اختار دايماً الصحبة الصالحة اللي تقربك من ربنا.',
      praiseEn: 'Super smart! Always choose righteous friends who bring you closer to Allah.',
    },
  ],
  'innocent-wolf': [
    {
      qAr: 'إيه الحلم العجيب اللي شافه سيدنا يوسف وهو صغير؟',
      qEn: 'What wondrous dream did young Prophet Yusuf see in his sleep?',
      optionsAr: [
        'حداشر نجمة والشمس والقمر ساجدين له',
        'ذئب بيجري في الغابة',
        'سفينة كبيرة في البحر',
      ],
      optionsEn: [
        'Eleven stars, the sun, and the moon bowing to him',
        'A wolf running in the forest',
        'A giant ship at sea',
      ],
      correctIndex: 0,
      image: '/assets/braaem/wolf_02.webp',
      praiseAr: 'ممتاز يا بطل! حلم كبير يدل على خير عظيم في مستقبله.',
      praiseEn: 'Wonderful! A grand dream foretelling a great blessing.',
    },
    {
      qAr: 'هل الذئب فعلاً أذى سيدنا يوسف زي ما إخواته قالوا لباباهم؟',
      qEn: 'Did the wolf actually harm Prophet Yusuf as his brothers claimed?',
      optionsAr: [
        'أيوه الذئب جري وراه',
        'لأ الذئب بريء ما جاش أصلاً، وإخواته كدبوا بسبب الغيرة',
        'الذئب ساعدهم ينزلوه البير',
      ],
      optionsEn: [
        'Yes, the wolf chased him',
        'No! The wolf was innocent—his brothers lied out of jealousy',
        'The wolf went with them',
      ],
      correctIndex: 1,
      image: '/assets/braaem/wolf_06.webp',
      praiseAr: 'برافو عليك! الكدب والغيرة بيوجعوا والحقيقة دايماً بتنور في الآخر.',
      praiseEn: 'Spot on! Lying and jealousy hurt, and the truth always shines in the end.',
    },
    {
      qAr: 'سيدنا يعقوب عليه السلام قابل الابتلاء الصعب ده بإيه؟',
      qEn: 'How did Prophet Ya’qub (AS) respond to this painful test?',
      optionsAr: [
        'بالصبر الجميل والتوكل على الله وحده',
        'باليأس والغضب',
        'بترك الدعاء',
      ],
      optionsEn: [
        'With beautiful patience and trusting Allah alone',
        'With anger and despair',
        'By giving up hope',
      ],
      correctIndex: 0,
      image: '/assets/braaem/wolf_07.webp',
      praiseAr: 'الله ينوّر عليك! ﴿فَصَبْرٌ جَمِيلٌ ۖ وَاللَّهُ الْمُسْتَعَانُ﴾ — وربنا نجى سيدنا يوسف!',
      praiseEn: 'Amazing! Beautiful patience and trust in Allah always bring relief!',
    },
  ],
  'spider-cave': [
    {
      qAr: 'النبي ﷺ قال إيه لصاحبه سيدنا أبو بكر جوه غار ثور عشان يطمّن قلبه؟',
      qEn: 'What comforting words did the Prophet ﷺ say to Abu Bakr (RA) inside Cave Thawr?',
      optionsAr: [
        'لا تحزن إن الله معنا',
        'يلا نجري بسرعة',
        'الخيوط دي أقوى من الحديد',
      ],
      optionsEn: [
        'Do not grieve; indeed Allah is with us',
        'Let us run away quickly',
        'These threads are stronger than iron',
      ],
      correctIndex: 0,
      image: '/assets/braaem/spider_04.webp',
      praiseAr: 'ما شاء الله عليك! ﴿لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا﴾ — أجمل كلمة تطمّن القلب!',
      praiseEn: 'MashaAllah! "Do not grieve; indeed Allah is with us" brings peace to every heart.',
    },
    {
      qAr: 'ليه المشركين لما وصلوا لباب الغار مشيوا وما دخلوش جوه؟',
      qEn: 'Why did the pursuers walk away without entering the cave?',
      optionsAr: [
        'شافوا خيوط العنكبوتة سليمة على الباب فافتكروا الغار فاضي',
        'كانوا تعبانين وعايزين يناموا',
        'الدنيا مطرت عليهم',
      ],
      optionsEn: [
        'They saw the unbroken spider web and thought nobody had entered',
        'They got sleepy',
        'It started raining',
      ],
      correctIndex: 0,
      image: '/assets/braaem/spider_05.webp',
      praiseAr: 'رائع يا بطل! الخيوط ضعيفة لكن ربنا القوي الحفيظ جعلها سبب للحماية.',
      praiseEn: 'Awesome! The web is delicate, yet Allah Almighty used it as a means of protection.',
    },
    {
      qAr: 'إيه أجمل درس اتعلمناه من حدوتة العنكبوتة والغار؟',
      qEn: 'What is the greatest lesson we learned from the Little Spider and the Cave?',
      optionsAr: [
        'نعتمد على الخيوط الضعيفة',
        'نتوكل على ربنا القوي الحفيظ ونطمّن إن الله معنا دائماً',
        'نخاف لوحدنا في الضلمة',
      ],
      optionsEn: [
        'Rely on fragile webs',
        'Trust Allah the All-Strong Guardian and remember He is always with us',
        'Feel afraid in the dark',
      ],
      correctIndex: 1,
      image: '/assets/braaem/spider_06.webp',
      praiseAr: 'أحسنت يا بطل براعم الزاهد! نكبر بالعلم ونحلو بالأخلاق.',
      praiseEn: 'Well done, Al-Zahid Buds champion! Growing with knowledge and shining with character.',
    },
  ],
  'moses-staff': [
    {
      qAr: 'عصا سيدنا موسى الخشب اتحوّلت لإيه بأمر ربنا لما رماها على الأرض؟',
      qEn: 'What did Prophet Musa’s wooden staff turn into by Allah’s command?',
      optionsAr: [
        'حيّة كبيرة حقيقية بتسعى',
        'حبل طويل من القماش',
        'شجرة كبيرة',
      ],
      optionsEn: [
        'A real living, moving serpent',
        'A long rope',
        'A tall tree',
      ],
      correctIndex: 0,
      image: '/assets/braaem/musa_04.webp',
      praiseAr: 'ممتاز يا بطل! ﴿فَأَلْقَاهَا فَإِذَا هِيَ حَيَّةٌ تَسْعَىٰ﴾ — معجزة حقيقية من ربنا.',
      praiseEn: 'Bravo! It became a real serpent by Allah’s miraculous command.',
    },
    {
      qAr: 'ربنا طمّن سيدنا موسى قدام السحرة وقاله إيه؟',
      qEn: 'How did Allah comfort Prophet Musa in front of Pharaoh’s magicians?',
      optionsAr: [
        'لا تخف إنك أنت الأعلى',
        'اجري بسرعة بره القصر',
        'سيب العصاية وامشي',
      ],
      optionsEn: [
        'Do not fear; indeed, you will be victorious',
        'Run out of the palace',
        'Leave your staff behind',
      ],
      correctIndex: 0,
      image: '/assets/braaem/musa_06.webp',
      praiseAr: 'شاطر جداً! ﴿لَا تَخَفْ إِنَّكَ أَنتَ الْأَعْلَىٰ﴾ — الحق دايماً بيغلب الخداع!',
      praiseEn: 'Super smart! Truth always triumphs over tricks and illusions!',
    },
    {
      qAr: 'السحرة عملوا إيه أول ما شافوا معجزة عصا سيدنا موسى بلعت كل خدعهم؟',
      qEn: 'What did the magicians do as soon as Prophet Musa’s serpent swallowed their tricks?',
      optionsAr: [
        'وقعوا ساجدين وقالوا آمنا برب هارون وموسى',
        'عملوا سحر جديد',
        'سكتوا ومشيوا',
      ],
      optionsEn: [
        'Fell in prostration and declared faith in the Lord of Harun and Musa',
        'Tried another trick',
        'Walked away quietly',
      ],
      correctIndex: 0,
      image: '/assets/braaem/musa_07.webp',
      praiseAr: 'رائع يا بطل! عرفوا الحق وثبتوا عليه بشجاعة!',
      praiseEn: 'Awesome! They recognized the truth immediately and stood firmly by it!',
    },
  ],
  'donkey-100-years': [
    {
      qAr: 'الرجل الصالح نام ومات بأمر ربنا تحت الشجرة قد إيه قبل ما يصحى؟',
      qEn: 'How many years did the righteous man remain under the tree before Allah revived him?',
      optionsAr: [
        'يوم واحد بس',
        'مية سنة كاملة (١٠٠ عام)',
        'أسبوع واحد',
      ],
      optionsEn: [
        'Just one single day',
        'One hundred full years',
        'One week',
      ],
      correctIndex: 1,
      image: '/assets/braaem/donkey_04.webp',
      praiseAr: 'برافو عليك! ﴿فَأَمَاتَهُ اللَّهُ مِائَةَ عَامٍ ثُمَّ بَعَثَهُ﴾ — ومية سنة سهلة عند ربنا!',
      praiseEn: 'Spot on! A hundred full years passed effortlessly by Allah’s power.',
    },
    {
      qAr: 'لما الرجل الصالح صحي بعد مية سنة لقى طعامه وشرابه (العنب والتين) عاملين إزاي؟',
      qEn: 'When the righteous man woke up after 100 years, how was his food and drink?',
      optionsAr: [
        'طازة وسليم زي ما هو ما اتغيرش بأمر ربنا',
        'باظ واختفى',
        'وقع في النهر',
      ],
      optionsEn: [
        'Completely fresh and untouched by Allah’s protection',
        'Spoiled and gone',
        'Washed into the river',
      ],
      correctIndex: 0,
      image: '/assets/braaem/donkey_05.webp',
      praiseAr: 'ممتاز يا بطل! ربنا حفظ طعامه وشرابه مية سنة كاملة ﴿لَمْ يَتَسَنَّهْ﴾.',
      praiseEn: 'Wonderful! Allah preserved his food and drink completely fresh for 100 years.',
    },
    {
      qAr: 'إيه الجملة العظيمة اللي قالها الرجل الصالح لما شاف حماره عاش تاني قدام عينيه؟',
      qEn: 'What great words did the righteous man declare when he saw his donkey come back to life?',
      optionsAr: [
        'أعلم أن الله على كل شيء قدير',
        'ده حلم جميل بس',
        'أنا عايز أنام تاني',
      ],
      optionsEn: [
        'I know that Allah is over all things Able and All-Powerful',
        'This must just be a dream',
        'I want to go back to sleep',
      ],
      correctIndex: 0,
      image: '/assets/braaem/donkey_06.webp',
      praiseAr: 'الله ينوّر عليك! ﴿أَعْلَمُ أَنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ﴾.',
      praiseEn: 'Amazing! Allah is truly Able to do all things!',
    },
  ],
  'solomon-horses': [
    {
      qAr: 'ربنا سمّى خيل سيدنا سليمان الجميلة السريعة في القرآن إيه؟',
      qEn: 'What noble name did Allah give Prophet Sulaiman’s swift horses in the Quran?',
      optionsAr: [
        'الصافنات الجياد',
        'الخيل النايمة',
        'الخيل الصغيرة',
      ],
      optionsEn: [
        'Al-Safinat al-Jiyad (the poised, swift steeds)',
        'The sleepy horses',
        'The tiny horses',
      ],
      correctIndex: 0,
      image: '/assets/braaem/horses_02.webp',
      praiseAr: 'ممتاز يا بطل! «الصافنات الجياد» يعني واقفة بأدب وشياكة ومستعدة تجري بسرعة الريح!',
      praiseEn: 'Awesome! Al-Safinat al-Jiyad means poised, graceful, swift noble horses!',
    },
    {
      qAr: 'لما سيدنا سليمان رجّع الخيل تاني بعد غروب الشمس عمل معاها إيه؟',
      qEn: 'When Prophet Sulaiman had the horses brought back after sunset, what did he do?',
      optionsAr: [
        'طبطب على رقابها ورجليها بحب وحنية، ورجع يذكر ربنا',
        'زعل منها ومشاها',
        'نسيها ومعدش يأكلها',
      ],
      optionsEn: [
        'Gently patted their necks and legs with love, and returned to remembering Allah',
        'Got angry at the horses and sent them away',
        'Forgot to feed them',
      ],
      correctIndex: 0,
      image: '/assets/braaem/horses_05.webp',
      praiseAr: 'برافو عليك! ﴿فَطَفِقَ مَسْحًا بِالسُّوقِ وَالْأَعْنَاقِ﴾ — طبطب عليها بحب وعلم قلبه يرجع لربنا!',
      praiseEn: 'Spot on! He gently stroked their necks and legs with kindness and turned his heart right back to Allah!',
    },
    {
      qAr: 'لو بنلعب بالكورة أو الموبايل والأذان أذن نعمل إيه؟',
      qEn: 'If we are playing football or using the phone when the Adhan calls, what should we do?',
      optionsAr: [
        'نوقف اللعب ونصلي الأول وبعدين نرجع نلعب — اللعب يستنى والصلاة ما تستناش',
        'نكمل لعب وننسى الصلاة',
        'نسيب الكورة طول اليوم',
      ],
      optionsEn: [
        'Pause our play, pray first, then come back—play can wait, prayer never waits!',
        'Keep playing and forget prayer',
        'Never play again',
      ],
      correctIndex: 0,
      image: '/assets/braaem/horses_06.webp',
      praiseAr: 'هو ده التوازن يا بطل براعم الزاهد! حب الخير حلو وذكر ربنا والصلاة أحلى وأولى!',
      praiseEn: 'That’s true balance, Al-Zahid Buds hero! Prayer and remembering Allah always come first!',
    },
  ],
  'little-mosquito': [
    {
      qAr: 'ليه ربنا ضرب في القرآن مثل ببعوضة صغيرة جداً؟',
      qEn: 'Why did Allah give the parable of a tiny mosquito in the Quran?',
      optionsAr: [
        'عشان يبين إن أصغر مخلوق آية عظيمة على إبداع وقدرة ربنا',
        'عشان يخوّف الأطفال',
        'عشان البعوضة أكبر من الفيل',
      ],
      optionsEn: [
        'To show that even the tiniest creature is a wondrous sign of Allah’s power',
        'To scare children',
        'Because a mosquito is bigger than an elephant',
      ],
      correctIndex: 0,
      image: '/assets/braaem/mosquito_04.webp',
      praiseAr: 'ذكي جداً! أصغر مخلوق فيه قلب وجناحات وعيون بدقة عجيبة — سبحان الخالق المصور!',
      praiseEn: 'Super smart! Even the tiniest creature displays Allah’s astonishing craftsmanship!',
    },
    {
      qAr: 'الناس اللي قلبهم مفتوح بيقولوا إيه لما يتأملوا في مخلوقات ربنا الصغيرة؟',
      qEn: 'What do open-hearted believers say when they reflect on Allah’s tiny creatures?',
      optionsAr: [
        'سبحان الله ده حق وآية من ربنا',
        'دي حاجة ملهاش لازمة',
        'ما بنبصش عليها',
      ],
      optionsEn: [
        'SubhanAllah—this is truth and a sign from our Lord',
        'It has no value',
        'We ignore it',
      ],
      correctIndex: 0,
      image: '/assets/braaem/mosquito_06.webp',
      praiseAr: 'ما شاء الله عليك! القلب المفتوح دايماً بيشوف عظمة ربنا في كل حاجة.',
      praiseEn: 'MashaAllah! An open heart always sees Allah’s greatness in every detail.',
    },
    {
      qAr: 'إيه أجمل درس اتعلمناه من حدوتة البعوضة الصغيرة؟',
      qEn: 'What is the sweetest lesson we learned from the Little Mosquito?',
      optionsAr: [
        'ما نستهينش بأي صغير، وكلنا مهمين ودعاؤنا بيوصل لربنا',
        'الحجم الكبير بس هو المهم',
        'نأذي الحشرات الصغيرة في الجنينة',
      ],
      optionsEn: [
        'Never underestimate anyone small—every one of us is precious to Allah',
        'Only big things matter',
        'Chase tiny creatures away',
      ],
      correctIndex: 0,
      image: '/assets/braaem/mosquito_08.webp',
      praiseAr: 'أحسنت يا بطل براعم الزاهد! نكبر بالعلم ونحلو بالأخلاق.',
      praiseEn: 'Well done, Al-Zahid Buds hero! Growing with knowledge and shining with character.',
    },
  ],
  'little-fly': [
    {
      qAr: 'لو الناس كلهم اجتمعوا مع بعض يقدروا يخلقوا ذبابة حية واحدة؟',
      qEn: 'Even if everyone on earth gathered together, could they create a single living fly?',
      optionsAr: [
        'لأ أبداً، الله وحده هو الخالق الذي يهب الحياة',
        'أيوه يقدروا بسهولة',
        'ممكن لو استخدموا خشب وبلاستيك',
      ],
      optionsEn: [
        'Never! Only Allah the Almighty Creator gives real life',
        'Yes, easily',
        'Maybe with plastic parts',
      ],
      correctIndex: 0,
      image: '/assets/braaem/fly_05.webp',
      praiseAr: 'ممتاز يا بطل! ﴿لَن يَخْلُقُوا ذُبَابًا وَلَوِ اجْتَمَعُوا لَهُ﴾ — الله وحده هو الخالق.',
      praiseEn: 'Bravo! Nobody can create even a tiny living fly—Allah alone is the Creator!',
    },
    {
      qAr: 'ربنا قال إيه لو الذبابة خطفت حاجة صغيرة (فتفوتة) وطارت بيها؟',
      qEn: 'What does Allah say if a fly snatches a tiny thing and flies away with it?',
      optionsAr: [
        'لا يستنقذوه منه — يعني ما يقدروش يرجّعوا اللي خدته',
        'هي هترجعها لوحدها تاني يوم',
        'هيلحقوها بشبكة كبيرة',
      ],
      optionsEn: [
        'They could never recover it from her',
        'She brings it back the next day',
        'They catch it easily with a net',
      ],
      correctIndex: 0,
      image: '/assets/braaem/fly_04.webp',
      praiseAr: 'شاطر جداً! الآية دي بتعلّمنا التوحيد وأن لا معبود بحق إلا الله القوي.',
      praiseEn: 'Super smart! This verse teaches us Tawhid and Allah’s unmatched power.',
    },
    {
      qAr: 'إيه العادة الحلوة اللي لولو وميمو اتعلموها عشان نحافظ على أكلنا؟',
      qEn: 'What smart daily habit did Lolo and Mimo promise to practice with food?',
      optionsAr: [
        'نغطّي الأكل والكيكة على طول ونقول سبحان الخالق',
        'نسيب الأكل مكشوف في الجنينة',
        'نجري ورا الذبابة في الشارع',
      ],
      optionsEn: [
        'Keep food cleanly covered and say Subhan Al-Khaliq',
        'Leave food uncovered outside',
        'Chase the fly down the street',
      ],
      correctIndex: 0,
      image: '/assets/braaem/fly_08.webp',
      praiseAr: 'برافو عليك يا بطل براعم الزاهد! نكبر بالعلم ونحلو بالأخلاق.',
      praiseEn: 'Awesome! Growing with knowledge and shining with good habits.',
    },
  ],
  'camel-desert-ship': [
    {
      qAr: 'سنام الجمل اللي فوق ضهره مليان إيه في الحقيقة؟',
      qEn: 'What is actually stored inside the camel’s hump?',
      optionsAr: [
        'مية باردة بس',
        'دهن مخزّن للطاقة بيديله قوة لما يجوع في الصحرا',
        'رمل الصحرا',
      ],
      optionsEn: [
        'Only cold water',
        'Stored fat for energy that gives him strength across the desert',
        'Desert sand',
      ],
      correctIndex: 1,
      image: '/assets/braaem/camel_ship_01.webp',
      praiseAr: 'ذكي جداً! السنام مخزن دهن وطاقة — سبحان الذي أبدع خلقته!',
      praiseEn: 'Super smart! The hump is an amazing built-in energy store!',
    },
    {
      qAr: 'الجمل بيحمي عينيه ومناخيره إزاي لما تيجي عاصفة رمل في الصحرا؟',
      qEn: 'How does the camel protect himself when a desert sandstorm blows?',
      optionsAr: [
        'رموشه الطويلة تقفل ومناخيره تقفل ويبرك بهدوء وصبر',
        'يلبس نضارة شمس',
        'يجري بسرعة وسط الرمل',
      ],
      optionsEn: [
        'His long eyelashes and nostrils close tight while he kneels calmly',
        'He wears sunglasses',
        'He runs into the storm',
      ],
      correctIndex: 0,
      image: '/assets/braaem/camel_ship_05.webp',
      praiseAr: 'رائع يا بطل! ﴿أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ﴾.',
      praiseEn: 'Awesome! Allah crafted every detail of the camel for the desert!',
    },
    {
      qAr: 'إيه الدعاء الجميل اللي بنقوله لما نركب جمل أو أي وسيلة مواصلات؟',
      qEn: 'What beautiful prayer do we say when riding a camel or any vehicle?',
      optionsAr: [
        'سبحان الذي سخّر لنا هذا',
        'يلا بسرعة يا جمل',
        'أين الواحة',
      ],
      optionsEn: [
        'Glory to Him who has subjected this to us',
        'Hurry up, camel!',
        'Where is the oasis?',
      ],
      correctIndex: 0,
      image: '/assets/braaem/camel_ship_07.webp',
      praiseAr: 'ما شاء الله عليك! دعاء الركوب الجميل دايماً على لسان البطل المسلم.',
      praiseEn: 'MashaAllah! Remembering Allah when traveling fills our journey with blessings.',
    },
  ],
  'great-ram': [
    {
      qAr: 'سيدنا إسماعيل رد على باباه سيدنا إبراهيم بإيه لما حكى له الرؤيا؟',
      qEn: 'How did young Prophet Ismail respond when Prophet Ibrahim shared his dream?',
      optionsAr: [
        'يا أبتِ افعل ما تؤمر ستجدني إن شاء الله من الصابرين',
        'لا يا بابا أنا خايف وهرب',
        'استنى السنة الجاية',
      ],
      optionsEn: [
        'O my father, do as you are commanded—you will find me among the patient, inshaAllah',
        'No, I want to run away',
        'Wait until next year',
      ],
      correctIndex: 0,
      image: '/assets/braaem/ram_04.webp',
      praiseAr: 'ممتاز يا بطل! كان شجاعاً وطائعاً لربه وباراً بوالده.',
      praiseEn: 'Bravo! He was extraordinarily brave, patient, and dutiful.',
    },
    {
      qAr: 'ربنا برحمته فدى سيدنا إسماعيل بإيه لما نجح هو وباباه في الاختبار؟',
      qEn: 'What did Allah mercifully send to ransom Prophet Ismail after they passed the test?',
      optionsAr: [
        'كبش عظيم أبيض بقرون كبيرة ﴿وَفَدَيْنَاهُ بِذِبْحٍ عَظِيمٍ﴾',
        'جمل صغير',
        'كنز من الذهب',
      ],
      optionsEn: [
        'A magnificent white ram with grand horns',
        'A little camel',
        'A chest of gold',
      ],
      correctIndex: 0,
      image: '/assets/braaem/ram_07.webp',
      praiseAr: 'رائع! الطاعة والصبر يجيبوا رحمة ربنا وفرحته دايماً.',
      praiseEn: 'Wonderful! Obedience and patience always bring Allah’s mercy and joy.',
    },
    {
      qAr: 'بنعمل إيه في عيد الأضحى المبارك عشان نفرح كلنا ونشكر ربنا؟',
      qEn: 'What do we do on Eid al-Adha to celebrate and thank Allah together?',
      optionsAr: [
        'نضحي ونأكل ونطعم الفقراء والجيران ونقول الله أكبر',
        'نخبي الأكل كله لوحدنا',
        'ننام طول اليوم',
      ],
      optionsEn: [
        'Offer Udhiyah, share food with neighbors and the needy, and say Allahu Akbar',
        'Keep all the food only for ourselves',
        'Sleep all day long',
      ],
      correctIndex: 0,
      image: '/assets/braaem/ram_08.webp',
      praiseAr: 'أحسنت يا بطل براعم الزاهد! نكبر بالعلم ونحلو بالأخلاق.',
      praiseEn: 'Well done, Al-Zahid Buds hero! Growing with knowledge and shining with generosity.',
    },
  ],
  'locusts-pharaoh': [
    {
      qAr: 'ليه ربنا أرسل الجراد على أرض فرعون وقومه؟',
      qEn: 'Why did Allah send swarms of locusts over Pharaoh’s land?',
      optionsAr: [
        'آية من ربنا عشان فرعون تكبّر ورفض يسيب بني إسرائيل يمشوا',
        'عشان الجراد كان تايه وبس',
        'عشان يزرعوا شجر جديد',
      ],
      optionsEn: [
        'As a clear sign from Allah because Pharaoh stayed arrogant and refused to free the Children of Israel',
        'Because the locusts just got lost',
        'To plant new trees',
      ],
      correctIndex: 0,
      image: '/assets/braaem/locusts_06.webp',
      praiseAr: 'ممتاز يا بطل! الجراد كان آية عظيمة من ربنا، والكبر دايماً بيوقع صاحبه.',
      praiseEn: 'Bravo! The locusts were a mighty sign from Allah, and arrogance always leads to downfall.',
    },
    {
      qAr: 'إيه اللي حصل لبيوت بني إسرائيل وقت ما الجراد ملا أرض فرعون؟',
      qEn: 'What happened to the homes of the Children of Israel during the swarm of locusts?',
      optionsAr: [
        'ربنا حفظهم والجراد ما قربش من بيوتهم عشان فرعون يعرف إنها آية من الله',
        'الجراد أكل بيوتهم كلها',
        'هربوا فوق السطوح',
      ],
      optionsEn: [
        'Allah protected them and the locusts stayed away so Pharaoh knew it was a true sign',
        'The locusts ate their homes too',
        'They climbed onto the rooftops',
      ],
      correctIndex: 0,
      image: '/assets/braaem/locusts_09.webp',
      praiseAr: 'شاطر جداً! ربنا دايماً بيحفظ المؤمنين الصادقين.',
      praiseEn: 'Spot on! Allah always protects those who sincerely believe in Him.',
    },
    {
      qAr: 'إيه الفرق اللي اتعلمناه من فرعون بعد ما ربنا شال الجراد بالهوا الغربي؟',
      qEn: 'What important lesson did we learn when Pharaoh broke his promise after the wind swept the locusts away?',
      optionsAr: [
        'لازم نوفي بوعدنا، والتوبة الحقيقية إن القلب يتغير بجد مش الخوف وقت الشدة وبس',
        'عادي نخلف وعدنا لما الخطر يروح',
        'ننسى كلامنا بسرعة',
      ],
      optionsEn: [
        'We must keep our promises, and true repentance means genuinely changing our heart—not just fearing hardship',
        'It is fine to break promises once trouble ends',
        'Forget our promises quickly',
      ],
      correctIndex: 0,
      image: '/assets/braaem/locusts_11.webp',
      praiseAr: 'رائع يا بطل براعم الزاهد! الوعد أمانة والقلب الصادق يوفي بكلامه.',
      praiseEn: 'Wonderful! A promise is a trust, and a sincere heart always keeps its word.',
    },
  ],
  'manna-and-quails': [
    {
      qAr: 'إيه الرزقين اللي ربنا أنزلهم من السما لبني إسرائيل في قلب الصحرا؟',
      qEn: 'Which two wondrous foods did Allah send down for the Children of Israel in the desert?',
      optionsAr: [
        'المن الحلو زي العسل الصبح، وطيور السلوى على المغرب مع سحابة تظللهم',
        'بصل وثوم وعدس وبس',
        'كيك وشوكولاتة',
      ],
      optionsEn: [
        'Honey-sweet Manna in the morning and flocks of gentle quails at sunset, plus a shading cloud',
        'Only onions, garlic, and lentils',
        'Cake and chocolate',
      ],
      correctIndex: 0,
      image: '/assets/braaem/manna_06.webp',
      praiseAr: 'ما شاء الله عليك! ربنا الرزاق رزقهم المن والسلوى وظللهم بالغمام في قلب الصحرا.',
      praiseEn: 'MashaAllah! Allah Ar-Razzaq provided Manna, quails, and a shading cloud right in the desert.',
    },
    {
      qAr: 'إيه اللي حصل للمن اللي الراجل الخايف خزّنه في الجرة لبكرة؟',
      qEn: 'What happened to the extra Manna the fearful man hoarded overnight in his jar?',
      optionsAr: [
        'المن باظ وريحته بقت وحشة ودخل فيه الدود، واللي وثقوا في ربنا لقوا رزقهم جديد ونضيف',
        'اتحول لذهب وفضة',
        'فضل طازة سنة كاملة',
      ],
      optionsEn: [
        'It spoiled and filled with worms, while those who trusted Allah found fresh clean Manna in the morning',
        'It turned into gold and silver',
        'It stayed fresh for a whole year',
      ],
      correctIndex: 0,
      image: '/assets/braaem/manna_11.webp',
      praiseAr: 'ممتاز يا بطل! الطمع بيبوظ النعمة، والثقة في ربنا بتحفظها وتزود البركة.',
      praiseEn: 'Brilliant! Greed spoils blessings, while trusting Allah preserves them with barakah.',
    },
    {
      qAr: 'إيه أجمل حاجة اتعلمناها من جدو حسام في حدوتة المن والسلوى؟',
      qEn: 'What is the sweetest lesson we learned from Grandpa Hussam in Manna & Quails?',
      optionsAr: [
        'ناخد على قدنا، ونشكر ربنا على كل لقمة، ونثق إن رزق بكرة جاي من الله',
        'نخبي الأكل تحت المخدة',
        'نشتكي وما نقولش الحمد لله',
      ],
      optionsEn: [
        'Take just enough without waste, thank Allah for every bite, and trust Him for tomorrow',
        'Hide cake under the pillow',
        'Complain and forget to say Alhamdulillah',
      ],
      correctIndex: 0,
      image: '/assets/braaem/manna_08.webp',
      praiseAr: 'أحسنت يا بطل براعم الزاهد! القلب الشاكر القنوع دايماً مليان طمأنينة وبركة.',
      praiseEn: 'Well done, Al-Zahid Buds hero! A grateful, content heart is always filled with peace.',
    },
  ],
};

function buildFallbackQuestions(
  storyTitle: string,
  moral: string,
  coverImage?: string
): StoryQuizQuestion[] {
  return [
    {
      qAr: `إيه أجمل قيمة أخلاقية اتعلمناها من «${storyTitle}»؟`,
      qEn: `What is the main moral we learned from "${storyTitle}"?`,
      optionsAr: [moral, 'العناد وعدم سماع النصيحة', 'تأجيل الخير لبكرة'],
      optionsEn: [moral, 'Stubbornness and ignoring advice', 'Delaying good deeds'],
      correctIndex: 0,
      image: coverImage,
      praiseAr: 'ممتاز يا بطل! افتكرت العبرة الجميلة من الحدوتة صح.',
      praiseEn: 'Bravo! You remembered the heart of the story.',
    },
    {
      qAr: 'إيه شعارنا الجميل في «براعم الزاهد» مع جدّو حسام الزاهد؟',
      qEn: 'What is our Al-Zahid Buds motto with Grandpa Hussam?',
      optionsAr: ['نلعب وبس من غير ما نتعلم', 'نكبر بالعلم ونحلو بالأخلاق', 'نزعل من أصحابنا'],
      optionsEn: ['Just play without learning', 'Grow with Knowledge & Shine with Character', 'Get upset with friends'],
      correctIndex: 1,
      image: coverImage,
      praiseAr: 'الله ينوّر عليك! نكبر بالعلم ونحلو بالأخلاق دايماً.',
      praiseEn: 'Spot on! Grow with Knowledge & Shine with Character.',
    },
    {
      qAr: 'بعد ما نقرأ حدوتة حلوة، إيه أجمل حاجة نعملها في يومنا؟',
      qEn: 'After reading a great story, what is the best thing to do?',
      optionsAr: ['نطبّق الأخلاق الحلوة ونحكيها لإخواتنا وأصحابنا', 'ننساها على طول', 'ما نسمعش كلام بابا وماما'],
      optionsEn: ['Practice the good value and share it with family', 'Forget it right away', 'Ignore parents'],
      correctIndex: 0,
      image: coverImage,
      praiseAr: 'برافو يا بطل! التطبيق هو اللي بيخلي العلم نور.',
      praiseEn: 'Well done! Practicing kindness makes knowledge shine.',
    },
  ];
}

interface StoryMemoryQuizCardProps {
  storyId: string;
  storyTitle: string;
  moral: string;
  coverImage?: string;
  onEarnStars?: (delta: number) => void;
  /** Open the interactive questions right away (no extra click needed at story end!) */
  autoStart?: boolean;
}

const STORY_NOTE_PREFIX = 'zahed_buds_story_note_v1:';

export const StoryMemoryQuizCard: React.FC<StoryMemoryQuizCardProps> = ({
  storyId,
  storyTitle,
  moral,
  coverImage,
  onEarnStars,
  autoStart = false,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const questions = useMemo(
    () => GRANDPA_STORY_QUIZZES[storyId] || buildFallbackQuestions(storyTitle, moral, coverImage),
    [storyId, storyTitle, moral, coverImage]
  );

  const [started, setStarted] = useState(autoStart);
  const [stepIdx, setStepIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [alreadyRewarded, setAlreadyRewarded] = useState(() =>
    loadCompletedQuizIds().includes(storyId)
  );
  const [justAwarded, setJustAwarded] = useState(false);
  const [childNote, setChildNote] = useState(() => {
    try {
      return localStorage.getItem(`${STORY_NOTE_PREFIX}${storyId}`) || '';
    } catch {
      return '';
    }
  });
  const [noteSaved, setNoteSaved] = useState(false);

  // Reset quiz neatly when story changes
  React.useEffect(() => {
    setStarted(autoStart);
    setStepIdx(0);
    setPickedIdx(null);
    setScore(0);
    setFinished(false);
    setJustAwarded(false);
    setAlreadyRewarded(loadCompletedQuizIds().includes(storyId));
    setNoteSaved(false);
    try {
      setChildNote(localStorage.getItem(`${STORY_NOTE_PREFIX}${storyId}`) || '');
    } catch {
      setChildNote('');
    }
  }, [storyId, autoStart]);

  const currentQ = questions[stepIdx];

  const handlePickOption = (optIdx: number) => {
    if (pickedIdx !== null || !currentQ) return;
    setPickedIdx(optIdx);
    const isCorrect = optIdx === currentQ.correctIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
      if (loadWorshipPrefs().soundEnabled) {
        playCompletionChime();
      }
    }
  };

  const handleNext = () => {
    if (stepIdx < questions.length - 1) {
      setStepIdx((i) => i + 1);
      setPickedIdx(null);
      return;
    }
    setFinished(true);
    const finalScore = score;
    if (finalScore >= 2) {
      const newlySaved = saveCompletedQuizId(storyId);
      if (newlySaved) {
        setAlreadyRewarded(true);
        setJustAwarded(true);
        onEarnStars?.(3);
      }
    }
  };

  const handleRestart = () => {
    setStepIdx(0);
    setPickedIdx(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
  };

  return (
    <section className="rounded-2xl border border-[#C9A24B]/55 bg-gradient-to-br from-[#FBF7EC] via-[#F5EEDC] to-[#EFE5CC] dark:from-[#12261E] dark:via-[#142B22] dark:to-[#0E1E18] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={GRANDPA_HEAD_ICON_URL}
            alt={isAr ? 'جدّو حسام الزاهد' : 'Grandpa Hussam Al-Zahid'}
            className="w-11 h-11 rounded-full object-cover border-2 border-[#C9A24B] shadow-xs shrink-0"
          />
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#9A6F1C] dark:text-[#F0CB75]">
              <HelpCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'لعبة سريعة بالصور (+٣ نجوم)' : 'Quick Visual Quiz (+3 Stars)'}</span>
            </div>
            <h4 className="font-editorial text-base sm:text-lg font-extrabold text-[#183C2B] dark:text-[#F5E8CC]">
              {isAr ? 'تحدي: اختبر ذاكرتك مع جدّو' : 'Challenge: Test Your Memory with Grandpa'}
            </h4>
          </div>
        </div>

        {alreadyRewarded && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{isAr ? 'أحسنت! نلت ٣ نجوم التحدي' : '+3 Bonus Stars Earned'}</span>
          </span>
        )}
      </div>

      {!started ? (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs sm:text-sm font-semibold text-[#475B4F] dark:text-[#C5D2C9] leading-relaxed">
            {isAr
              ? '٣ أسئلة ممتعة بالصور من أحداث الحدوتة لتثبيت الأخلاق الجميلة وزيادة نجومك على خريطة الرحلة!'
              : '3 fun illustrated questions from this story to reinforce its moral and earn +3 bonus stars!'}
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer shrink-0 transition-colors"
          >
            <Star className="w-4 h-4 shrink-0" />
            <span>{alreadyRewarded ? (isAr ? 'العب التحدي مرة تانية' : 'Play Again') : isAr ? 'ابدأ التحدي الآن' : 'Start Challenge'}</span>
          </button>
        </div>
      ) : finished ? (
        <div className="rounded-xl border border-[#C9A24B]/45 bg-white/85 dark:bg-black/25 p-4 text-center space-y-3 animate-fadeIn">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#C9A24B]/20 text-[#9A6F1C] dark:text-[#F0CB75] flex items-center justify-center">
            <Award className="w-7 h-7" />
          </div>
          <div className="font-editorial text-lg font-extrabold text-[#183C2B] dark:text-[#F5E8CC]">
            {score === questions.length
              ? isAr
                ? `ما شاء الله! نتيجة كاملة (${formatDigits(score, true)} / ${formatDigits(questions.length, true)})`
                : `MashaAllah! Perfect Score (${score}/${questions.length})`
              : isAr
                ? `أحسنت يا بطل! أجبت ${formatDigits(score, true)} من ${formatDigits(questions.length, true)}`
                : `Great try! You scored ${score}/${questions.length}`}
          </div>
          {justAwarded && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#2D5A27] text-white text-xs font-extrabold">
              <Star className="w-3.5 h-3.5 fill-[#F2D58B] text-[#F2D58B]" />
              <span>{isAr ? 'تمت إضافة +٣ نجوم جديدة لرصيدك!' : '+3 Bonus Stars added to your journey!'}</span>
            </div>
          )}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleRestart}
              className="min-h-[38px] px-4 py-1.5 rounded-xl border border-[#2D5A27]/35 dark:border-[#C9A24B]/45 text-xs font-extrabold text-[#183C2B] dark:text-[#F5DFAA] inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#2D5A27]/10"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'أعد التحدي' : 'Try Again'}</span>
            </button>
          </div>
        </div>
      ) : (
        currentQ && (
          <div className="rounded-xl border border-[#2D5A27]/25 dark:border-[#C9A24B]/30 bg-white/90 dark:bg-[#0D1A15] p-4 space-y-3.5 animate-fadeIn">
            <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold text-[#55665B] dark:text-[#B5C6BC]">
              <span>
                {isAr
                  ? `السؤال ${formatDigits(stepIdx + 1, true)} من ${formatDigits(questions.length, true)}`
                  : `Question ${stepIdx + 1} of ${questions.length}`}
              </span>
              <span className="tabular-nums text-[#9A6F1C] dark:text-[#F0CB75]">
                ★ {formatDigits(score, isAr)} / {formatDigits(questions.length, isAr)}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3.5">
              {currentQ.image && (
                <img
                  src={
                    currentQ.image.startsWith('/')
                      ? resolvePublicAssetUrl(currentQ.image)
                      : currentQ.image
                  }
                  alt=""
                  loading="lazy"
                  className="w-full sm:w-36 h-28 sm:h-24 rounded-xl object-cover border border-[#C9A24B]/50 shrink-0"
                />
              )}
              <p className="font-editorial text-base sm:text-lg font-extrabold text-[#183C2B] dark:text-[#F5E8CC] leading-snug">
                {isAr ? currentQ.qAr : currentQ.qEn}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {(isAr ? currentQ.optionsAr : currentQ.optionsEn).map((opt, idx) => {
                const answered = pickedIdx !== null;
                const isSelected = pickedIdx === idx;
                const isRight = idx === currentQ.correctIndex;
                let styleClass =
                  'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[#C9A24B]';
                if (answered && isRight) {
                  styleClass =
                    'border-emerald-600 bg-emerald-600/15 text-emerald-900 dark:text-emerald-200';
                } else if (answered && isSelected && !isRight) {
                  styleClass = 'border-rose-500 bg-rose-500/12 text-rose-800 dark:text-rose-200';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => handlePickOption(idx)}
                    className={`min-h-[42px] px-3.5 py-2.5 rounded-xl border text-start text-xs sm:text-sm font-bold flex items-center justify-between gap-2 transition-colors ${
                      answered ? 'cursor-default' : 'cursor-pointer'
                    } ${styleClass}`}
                  >
                    <span>{opt}</span>
                    {answered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                    {answered && isSelected && !isRight && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {pickedIdx !== null && (
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[var(--border-hairline)]">
                <p className="text-xs font-bold text-[#2D5A27] dark:text-[#F0CB75]">
                  {pickedIdx === currentQ.correctIndex
                    ? isAr
                      ? currentQ.praiseAr
                      : currentQ.praiseEn
                    : isAr
                      ? `ولا يهمك يا بطل! الإجابة الصحيحة متعلّمة بالأخضر — ${currentQ.praiseAr}`
                      : `Nice try! Look at the green answer — ${currentQ.praiseEn}`}
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[36px] px-4 py-1.5 rounded-xl bg-[#2D5A27] dark:bg-[var(--zahed-gold)] text-white dark:text-[var(--zahed-midnight)] text-xs font-extrabold cursor-pointer shrink-0"
                >
                  {stepIdx < questions.length - 1
                    ? isAr
                      ? 'السؤال التالي'
                      : 'Next Question'
                    : isAr
                      ? 'اعرض النتيجة'
                      : 'See Result'}
                </button>
              </div>
            )}
          </div>
        )
      )}

      {/* Optional playful mini-reflection box where child/parent can type a short takeaway */}
      <div className="pt-2 border-t border-[#C9A24B]/30 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#183C2B] dark:text-[#F5E8CC]">
            {isAr
              ? 'اكتب فكرة حلوة اتعلمتها من الحدوتة (اختياري):'
              : 'Write one nice thing you learned (optional):'}
          </span>
          {noteSaved && (
            <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
              {isAr ? 'تم الحفظ ★' : 'Saved ★'}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={childNote}
            onChange={(e) => {
              setChildNote(e.target.value);
              setNoteSaved(false);
            }}
            maxLength={140}
            placeholder={
              isAr ? 'مثلاً: هساعد أصحابي وهقول الصدق دايماً...' : 'e.g., I will always be kind and truthful...'
            }
            className="flex-1 min-w-0 min-h-[38px] px-3 rounded-xl border border-[#C9A24B]/45 bg-white/90 dark:bg-[#0D1A15] text-xs sm:text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[#2D5A27]"
          />
          <button
            type="button"
            disabled={!childNote.trim()}
            onClick={() => {
              try {
                localStorage.setItem(`${STORY_NOTE_PREFIX}${storyId}`, childNote.trim());
                setNoteSaved(true);
              } catch {
                // ignore
              }
            }}
            className="min-h-[38px] px-3.5 rounded-xl bg-[#2D5A27] dark:bg-[var(--zahed-gold)] text-white dark:text-[var(--zahed-midnight)] text-xs font-extrabold cursor-pointer disabled:opacity-45 shrink-0"
          >
            {isAr ? 'حفظ' : 'Save'}
          </button>
        </div>
      </div>
    </section>
  );
};
