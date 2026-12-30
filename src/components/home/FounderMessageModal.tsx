import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Feather,
  Globe,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { LOCALE_MAP, SUPPORTED_LOCALES, type AppLocale } from '../../i18n/languages';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';

const FOUNDER_LETTER_SESSION_KEY = 'zahed_founder_letter_seen_v2';
const FOUNDER_LETTER_LOCAL_KEY = 'zahed_founder_letter_seen_v3';
const FOUNDER_LETTER_ZOOM_KEY = 'zahed_founder_letter_zoom_v1';
const MIN_CLOSE_DELAY_SECONDS = 3;
export const OPEN_FOUNDER_LETTER_EVENT = 'zahed:open-founder-letter';

export function openFounderLetterModal(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_FOUNDER_LETTER_EVENT));
  }
}

interface FounderLetterContent {
  headerTitle: string;
  headerSubtitle: string;
  dedicationHeading: string;
  dedicationSubheading: string;
  dedicationParagraphs: string[];
  dedicationPrayer: string;
  dedicationClosing: string;
  messageSectionTitle: string;
  quote: string;
  messageParagraphs: string[];
  parentsHeading: string;
  parentsParagraphs: string[];
  manhoodHeading: string;
  manhoodParagraphs: string[];
  womenHeading: string;
  womenParagraphs: string[];
  youthHeading: string;
  youthParagraphs: string[];
  childrenHeading: string;
  childrenParagraphs: string[];
  sharedHeading: string;
  sharedParagraphs: string[];
  willHeading: string;
  willParagraphs: string[];
  finalPrayer: string;
  closingLove: string;
  signatureMain: string;
  signatureBracket: string;
  enterBtn: string;
  waitLabel: (sec: number) => string;
  closeLabel: string;
  switchLangLabel: string;
  zoomInLabel: string;
  zoomOutLabel: string;
  zoomResetLabel: string;
}

const FOUNDER_LETTER_I18N: Record<AppLocale, FounderLetterContent> = {
  ar: {
    headerTitle: 'الزاهد',
    headerSubtitle: 'رسالة من قلب أب 🌹💚',
    dedicationHeading: 'إهداء إلى روح أبي الطاهرة',
    dedicationSubheading: 'إلى أبي، وأستاذي، ومعلمي الأول... إلى حبيبي الراحل مصطفى بسيوني.',
    dedicationParagraphs: [
      'إلى الروح التي لم تغب عن وجداني يوماً، وإلى الإنسان الذي لم يكن مجرد أبٍ أنجبني، بل كان مدرسةً تعلمت فيها معنى الرجولة، والفروسية، والأصول، والرحمة، وكيف يكون الإنسان كبيراً بأخلاقه قبل مقامه، وبأثره قبل اسمه.',
      'أبي الحبيب... لم يكن حلمك مجرد بناء أسرة، ولا تكوين عائلة، ولا حتى تأسيس مجتمع؛ بل كنت تحلم بما هو أكبر وأعمق من ذلك كله.',
      'كنت تحلم بـ «المدينة الفاضلة»؛ مجتمع يبدأ من الإنسان، ثم الأسرة، ثم العائلة، حتى يمتد ليصنع مجتمعاً متكاملاً، تسوده المحبة، وتجمعه الأخوة، وتحكمه المروءة، وتحفظه الأخلاق.',
      'مجتمع تكون فيه الفروسية خُلقاً لا مظهراً، والرجولة مسؤولية لا تسلطاً، والقوة رحمة لا قسوة. مجتمع يكون فيه الرجل أماناً، والمرأة حناناً، ويكون فيه البيت سكناً لأهله، لا ساحةً للخوف أو الخصام.',
      'مجتمع لا مكان فيه للغدر أو الخداع أو الحقد أو الضغينة؛ مجتمع يتسع للاختلاف، ويقوم على التسامح، ويعرف أفراده أن قيمة الإنسان الحقيقية فيما يقدمه لغيره، لا فيما يجمعه لنفسه.',
      'رحلت يا أبي، لكن حلمك لم يرحل معك. لقد تركت في قلبي شيئاً أكبر من الذكريات؛ تركت رؤيةً أؤمن بها، ورسالةً أشعر أنني مدين لك ولنفسي وللناس أن أسعى لتحقيقها.',
      'ومن هنا جاءت موسوعة الزاهد. ليست مشروعاً يحمل اسمي، ولا إنجازاً أبحث به عن تقدير أو ثناء، وإنما محاولة متواضعة لإحياء حلمك، وجمع كل ما يمكن أن يعين الإنسان على أن يكون أفضل مع ربه، ومع نفسه، ومع أسرته، ومع الناس.',
      'أسأل الله أن يجعل كل حرف فيها، وكل فكرة تُضاف إليها، وكل خير ينتفع به إنسان، نوراً ورحمةً تصل إليك، وصدقةً جاريةً في ميزان حسناتك.',
    ],
    dedicationPrayer:
      'اللهم ارحم أبي مصطفى بسيوني، واغفر له، وأنر قبره، واجعل مقامه في عليين، واجمعنا به في مستقر رحمتك.',
    dedicationClosing: 'إليك يا أبي... أهدي هذا الحلم، وأسأل الله أن أكون قد أحسنت حمل الأمانة.',
    messageSectionTitle: 'رسالتنا إلى كل إنسان',
    quote: '«الزهد ليس فراغ اليد من الدنيا، ولكن فراغ القلب منها.»',
    messageParagraphs: [
      'الزهد ليس أن نترك الحياة، ولا أن نحرم أنفسنا من متعها، ولا أن نتخلى عن أحلامنا وطموحاتنا؛ بل أن نعيش فيها دون أن تستعبدنا، وأن نملكها دون أن تملك قلوبنا، وأن نسعى فيها دون أن ننسى لماذا خُلقنا وإلى أين المصير.',
      'ومن هذا المعنى بدأت رسالة موسوعة الزاهد. نريدها أن تكون أكثر من مجرد نصوص تُقرأ، أو معلومات تُحفظ، أو شعائر تُؤدّى دون أن تنعكس على سلوكنا وحياتنا.',
      'نريدها بيتاً كبيراً يجمع القلوب قبل العقول، ومدرسةً للأخلاق قبل الكلمات، ومنارةً لكل من يبحث عن طريق يجمع بين الإيمان والعلم والعمل، وبين صلاح النفس وصلاح المجتمع.',
      'نريد أن نعيد الاعتبار لمعانٍ أصبحت الحياة في أمسّ الحاجة إليها: المحبة التي لا تنتظر مقابلاً، والأخوة التي لا تعرف مصلحة، والصدق الذي لا يتغير بتغير الظروف، والأمانة التي لا تتجزأ، والتسامح الذي لا يعني الضعف، والقلب الأبيض الذي لا يحمل حقداً ولا يتمنى زوال النعمة عن أحد.',
      'فالمسلم ليس بكثرة ما يقول عن دينه، وإنما بما يراه الناس منه من صدق وأمانة ورحمة وحسن معاملة. والمؤمن للمؤمن كالبنيان المرصوص، يشد بعضه بعضاً.',
    ],
    parentsHeading: 'إلى كل أب وأم',
    parentsParagraphs: [
      'أنتم أول مدرسة، وأعمق أثر، وأطول ذكرى في حياة أبنائكم. اعلموا أن أبناءكم وأحفادكم لا يتذكرون فقط ما قدمتموه لهم، بل يتذكرون كيف كنتم، وكيف عاملتم بعضكم، وكيف احتويتموهم، وكيف واجهتم الحياة.',
      'ابنوا في قلوبهم تمثالاً من ذهب، لا بالمال والمظاهر، وإنما بالمواقف والرحمة والعدل والاحتواء. كونوا قدوةً يفتخرون بها في حياتكم، ويدعون لها بالرحمة بعد رحيلكم.',
      'ولا تنسوا أن أعظم ميراث تتركه لأبنائك ليس ما تملكه أيديهم، وإنما ما يستقر في نفوسهم من قيم وأخلاق.',
    ],
    manhoodHeading: 'الرجل رجل لأهل بيته لا عليهم',
    manhoodParagraphs: [
      'الرجولة ليست صوتاً مرتفعاً، ولا قسوةً، ولا فرضاً للرأي، ولا قدرةً على إخافة من حولك. الفارس الحقيقي هو الذي يشعر أهل بيته بالأمان في وجوده، ويجدون في قربه السكينة، وفي قوته سنداً، وفي كلمته عدلاً، وفي قلبه رحمة.',
      'هو الذي يعرف أن بيته ليس ميداناً لإثبات السيطرة، بل أمانة تستحق الرعاية. ولنا في رسول الله ﷺ أعظم القدوة؛ في رحمته بأهله، وتواضعه، وحسن عشرته، ورفقه بالصغير والكبير.',
      'فما أجمل أن يكون الإنسان قوياً في الحق، رحيماً في بيته، كريماً في معاملته، متواضعاً مع الناس.',
    ],
    womenHeading: 'إلى نسائنا وأمهاتنا وبناتنا',
    womenParagraphs: [
      'أنتن لسن نصف المجتمع فحسب، بل أنتن صانعات أجياله، وحافظات دفء بيوته، وشريكات في بناء مستقبله.',
      'لكننا لا نريد لكن مجرد أدوار تؤدينها، بل نريد مجتمعاً يصون كرامتكن، ويحترم عقولكن، ويقدّر أحلامكن، ويحفظ حقوقكن.',
      'فالمرأة ليست مطالبة بأن تكون مصدر الحنان وحده، بل لها الحق في الأمان والاحترام والتقدير والمشاركة والنجاح. وما أجمل مجتمعاً يلتقي فيه الرجل والمرأة على المودة والرحمة، لا على الصراع والتسلط.',
    ],
    youthHeading: 'إلى شبابنا',
    youthParagraphs: [
      'أنتم أمل الحاضر وذخيرة المستقبل. لا تجعلوا أحلامكم صغيرة، ولا تسمحوا لأحد أن يقنعكم بأن النجاح لا يكون إلا على حساب الآخرين.',
      'تعلموا، وابحثوا، وأبدعوا، واعملوا، واختلفوا بأدب، وتنافسوا بشرف. اجعلوا العلم سلاحكم، والأخلاق ميزانكم، والإيمان بوصلتكم، والعمل طريقكم.',
      'لا تخجلوا من البدايات البسيطة، ولا من التعلم، ولا من الاعتراف بالخطأ؛ فالإنسان لا يكبر بما يعرفه فقط، بل يكبر أيضاً بقدرته على أن يتعلم ما لا يعرفه.',
    ],
    childrenHeading: 'إلى أطفالنا... براعم المستقبل',
    childrenParagraphs: [
      'أنتم الغرس الطيب الذي نرجو أن يكبر في أرض المحبة والخير. نريد لكم طفولةً آمنة، وقلوباً مطمئنة، وعقولاً حرةً تحب المعرفة، ونفوساً تعرف الفرق بين القوة والعدوان، وبين الشجاعة والتهور، وبين الحق والباطل.',
      'نريدكم أن تكبروا وأنتم تعلمون أن الإنسان يُحترم بأخلاقه، وأن مساعدة الضعيف شجاعة، وأن الاعتذار قوة، وأن الرحمة ليست ضعفاً. أنتم امتداد الحلم، وأنتم من سيحمل الراية من بعدنا.',
    ],
    sharedHeading: 'موسوعة الزاهد... مسؤولية نتشاركها',
    sharedParagraphs: [
      'هذه الموسوعة ليست ملكاً لفرد، ولا حكراً على صاحب فكرة أو اسم. إنها مساحة مفتوحة لكل من يحمل في قلبه نيةً صادقةً لنشر الخير والمعرفة، ولكل من لديه علم أو تجربة أو نصيحة أو فكرة يمكن أن تنفع إنساناً أو تصلح بيتاً أو تقرّب بين القلوب.',
      'كل مساهمة صادقة، وكل معلومة موثوقة، وكل فكرة بنّاءة، وكل كلمة طيبة، يمكن أن تكون لبنةً جديدة في هذا البناء. نريد أن نكبر معاً، ونتعلم معاً، ونتعاون معاً، وأن نترك لمن بعدنا شيئاً يستحق أن يُستكمل.',
      'فلا أحد يملك الحقيقة كلها، ولا أحد يستطيع أن يبني وحده مجتمعاً متكاملاً. هذه ليست موسوعة لنقرأ فيها فقط، بل رسالة لنتعلم كيف نعيش، وكيف نعامل بعضنا، وكيف نترك أثراً طيباً بعد رحيلنا.',
    ],
    willHeading: 'وصيتي ومحبتي',
    willParagraphs: [
      'إلى إخوتي وأخواتي، وأهلي وأحبائي، وأبنائي وأحفادي، وإلى كل من جمعتني به مودة أو موقف أو طريق... لا أطلب من أحد مدحاً، ولا أنتظر كلمات ثناء، ولا أبحث عن مكانة في قلوب الناس بالكلام.',
      'كل ما أرجوه أن نتذكر دائماً أن الدنيا مهما طالت قصيرة، وأن ما يبقى حقاً هو الأثر. فإن وجدت مني خيراً فاذكره، وإن أخطأت في حق أحد فليسامحني، وإن غبت يوماً عن هذه الدنيا فلا تحرموني من دعوة صادقة بظهر الغيب.',
      'وتذكروا أن وراء هذه الموسوعة إنساناً أحبكم بصدق، وتمنى لكم الخير في كل أوقاتكم وأحوالكم، وحلم أن يجمعكم دائماً على المحبة والصفاء.',
      'وأتمنى أن يأتي يوم لا يُذكر فيه اسم موسوعة الزاهد باعتبارها مشروع شخص، بل باعتبارها بيتاً جمع أناساً كثيرين على الخير، وترك في حياة كل واحد منهم أثراً طيباً. فإن كان أبي قد زرع الحلم، فأنا أحاول أن أسقيه، وأنتم جميعاً قادرون على أن تجعلوا منه شجرةً يستظل بها من يأتي بعدنا.',
    ],
    finalPrayer:
      'اللهم اجعل هذا العمل خالصاً لوجهك الكريم، واجعله صدقةً جاريةً عن أبي مصطفى بسيوني، وعن كل من ساهم فيه أو أعان عليه أو أضاف إليه علماً أو فكرةً أو عملاً صالحاً، واجعل ثوابه ونفعه في ميزان حسناتنا جميعاً، أحياءً وأمواتاً. اللهم ألّف بين قلوبنا، وأصلح ذات بيننا، واهدنا سبل السلام، واجعلنا مفاتيح للخير مغاليق للشر.',
    closingLove: 'أحبكم في الله 🌹💚',
    signatureMain: 'حسام بسيوني',
    signatureBracket: '( الزاهد )',
    enterBtn: 'الانتقال إلى الموسوعة',
    waitLabel: (sec) => `لحظة من فضلك (${sec})`,
    closeLabel: 'إغلاق الرسالة',
    switchLangLabel: 'تغيير اللغة',
    zoomInLabel: 'تكبير الخط',
    zoomOutLabel: 'تصغير الخط',
    zoomResetLabel: 'الحجم الافتراضي',
  },
  en: {
    headerTitle: 'Al-Zahid',
    headerSubtitle: 'From a father’s heart 🌹💚',
    dedicationHeading: 'Dedication to the Pure Soul of My Father',
    dedicationSubheading: 'To my father, my mentor, and my first teacher… to my beloved late father Mustafa Basuony.',
    dedicationParagraphs: [
      'To the soul that has never left my conscience for a single day, and to the man who was not merely a father who brought me into the world, but a school where I learned the meaning of true manhood, chivalry, honorable roots, and mercy—and how a person is made great by character before status, and by lasting impact before name.',
      'My beloved father… your dream was never merely to raise a household, form a family, or even establish a community; you dreamed of something far greater and deeper.',
      'You dreamed of the Virtuous City—a society that begins with the individual, then the home, then the extended family, until it grows into a complete society governed by love, united by brotherhood, guided by chivalry, and protected by ethics.',
      'A society where chivalry is character rather than appearance, manhood is responsibility rather than domination, and strength is mercy rather than cruelty; where a man is safety, a woman is warmth, and the home is a sanctuary of peace rather than an arena of fear or conflict.',
      'A society with no room for betrayal, deception, malice, or resentment—one that embraces difference, rests on forgiveness, and knows that a human being’s true worth lies in what they give to others, not what they hoard for themselves.',
      'You departed, my father, yet your dream never departed with you. You left inside my heart something far greater than memories: a vision I believe in, and a mission I owe to you, to myself, and to humanity to strive to fulfill.',
      'From that dream came Al-Zahid Encyclopedia—not a project bearing my name, nor an achievement seeking praise, but a humble endeavor to keep your dream alive and gather all that helps a person grow better with their Lord, with themselves, with their family, and with all people.',
      'I ask Allah to make every letter within it, every idea added to it, and every benefit a person gains from it a light and mercy reaching you, and an ongoing charity (Sadaqah Jariyah) in your scale of good deeds.',
    ],
    dedicationPrayer:
      'O Allah, have mercy on my father Mustafa Basuony, forgive him, illuminate his grave, elevate his station in the highest ranks of Paradise, and reunite us with him in the abode of Your mercy.',
    dedicationClosing: 'To you, my father… I dedicate this dream, praying to Allah that I have faithfully carried the trust.',
    messageSectionTitle: 'Our Message to Every Human Being',
    quote: '“True detachment (Zuhd) is not that your hand is empty of the world, but that your heart is free from being owned by it.”',
    messageParagraphs: [
      'Zuhd does not mean abandoning life, depriving ourselves of its lawful joys, or giving up our dreams and ambitions; it means living in the world without being enslaved by it, owning it without letting it own our hearts, and striving within it without forgetting why we were created and where we are heading.',
      'From this meaning began the mission of Al-Zahid Encyclopedia. We want it to be far more than texts to read, facts to memorize, or rituals performed without reflecting in our character and daily conduct.',
      'We want it to be a warm home gathering hearts before minds, a school of ethics before words, and a beacon for everyone seeking a path uniting faith, knowledge, and action—and uniting personal integrity with the betterment of society.',
      'We wish to restore values life urgently needs again: love that expects nothing in return, brotherhood free of self-interest, truthfulness unchanged by circumstance, indivisible honesty, forgiveness that is never weakness, and a pure white heart free of envy or malice.',
      'A Muslim is known not by how much they speak about their faith, but by the honesty, trustworthiness, mercy, and gracious conduct people witness in them—for the believer to another believer is like a solid structure, each part strengthening the other.',
    ],
    parentsHeading: 'To Every Father & Mother',
    parentsParagraphs: [
      'You are the first school, the deepest imprint, and the longest memory in your children’s lives. Know that your children and grandchildren remember not only what you gave them, but who you were, how you treated one another, how you embraced them, and how you faced life.',
      'Build a statue of gold in their hearts—not through wealth or appearances, but through noble stances, mercy, justice, and warmth. Be an example they are proud of in your life and pray for after your passing.',
      'Never forget that the greatest inheritance you leave your children is not what rests in their hands, but the values and ethics rooted in their souls.',
    ],
    manhoodHeading: 'A Man Stands FOR His Household, Never Against Them',
    manhoodParagraphs: [
      'Manhood is neither a raised voice, nor harshness, nor forcing opinions, nor intimidating those around you. The true knight is one whose family feels safe in his presence, finds tranquility near him, strength in his support, fairness in his word, and mercy in his heart.',
      'He knows his home is not a battlefield to prove dominance, but a sacred trust worthy of tender care. Our supreme role model is the Messenger of Allah ﷺ—in his mercy to his family, humility, gracious companionship, and gentleness toward young and old.',
      'How beautiful it is to be firm in truth, merciful at home, generous in dealings, and humble with all people.',
    ],
    womenHeading: 'To Our Women, Mothers & Daughters',
    womenParagraphs: [
      'You are not merely half of society; you are the nurturers of its generations, the keepers of its homes’ warmth, and full partners in building its future.',
      'We do not seek for you merely roles to fulfill, but a society that guards your dignity, respects your minds, honors your dreams, and protects your rights.',
      'A woman is not asked to be only a source of tenderness—she has every right to safety, respect, appreciation, participation, and success. How noble is a society where men and women meet upon affection and mercy, never conflict or domination.',
    ],
    youthHeading: 'To Our Youth',
    youthParagraphs: [
      'You are the hope of the present and the treasure of the future. Never shrink your dreams, and never let anyone convince you that success only comes at the expense of others.',
      'Learn, research, innovate, work hard, disagree with grace, and compete with honor. Make knowledge your strength, ethics your balance, faith your compass, and action your path.',
      'Never be ashamed of humble beginnings, of learning, or of admitting a mistake; a person grows not only by what they know, but by their willingness to learn what they do not yet know.',
    ],
    childrenHeading: 'To Our Children… The Buds of the Future',
    childrenParagraphs: [
      'You are the pure saplings we pray will flourish in soil of love and goodness. We want for you a safe childhood, tranquil hearts, free minds that love discovery, and souls that distinguish strength from aggression, courage from recklessness, and truth from falsehood.',
      'We want you to grow up knowing that a person is honored for their character, that helping the vulnerable is bravery, that apologizing is strength, and that mercy is never weakness. You are the continuation of the dream and the bearers of the banner after us.',
    ],
    sharedHeading: 'Al-Zahid Encyclopedia… A Responsibility We Share',
    sharedParagraphs: [
      'This encyclopedia belongs to no single individual and is monopolized by no single name. It is an open sanctuary for everyone carrying a sincere intention to spread goodness and knowledge—and anyone holding beneficial learning, experience, advice, or an idea that can uplift a soul, heal a home, or bring hearts closer.',
      'Every sincere contribution, verified insight, constructive idea, and kind word becomes a new stone in this edifice. We wish to grow together, learn together, cooperate together, and leave something worthy of being carried forward.',
      'No one possesses all truth alone, and no one can build a complete society alone. This is not merely an encyclopedia to read, but a message to learn how to live, how to treat one another, and how to leave a noble legacy behind.',
    ],
    willHeading: 'My Testament & Love',
    willParagraphs: [
      'To my brothers and sisters, my family and loved ones, my children and grandchildren, and everyone with whom affection, a moment, or a road ever united me… I ask no one for praise, expect no applause, and seek no status through words.',
      'All I hope is that we always remember that no matter how long this worldly life seems, it is brief—and what truly endures is our impact. If you found good in me, remember it; if I ever wronged anyone, forgive me; and when I depart this world one day, do not deprive me of a sincere prayer in my absence.',
      'Remember that behind this encyclopedia stands someone who truly loved you, wished you goodness in every season, and dreamed of always uniting you upon love and clarity of heart.',
      'I hope the day comes when Al-Zahid Encyclopedia is remembered not as one person’s project, but as a home that gathered countless souls upon goodness. If my father planted the dream and I try to water it, all of you together can turn it into a sheltering tree for generations to come.',
    ],
    finalPrayer:
      'O Allah, make this work purely for Your noble sake, make it an ongoing charity for my father Mustafa Basuony and for everyone who contributed, supported, or added beneficial knowledge or good deeds to it, and place its reward in all our scales—living and departed. O Allah, unite our hearts, reconcile our bonds, guide us to paths of peace, and make us keys to goodness and locks against evil.',
    closingLove: 'I love you all for the sake of Allah 🌹💚',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '( Al-Zahid )',
    enterBtn: 'Enter the Encyclopedia',
    waitLabel: (sec) => `Please wait (${sec}s)`,
    closeLabel: 'Close Letter',
    switchLangLabel: 'Language',
    zoomInLabel: 'Increase text size',
    zoomOutLabel: 'Decrease text size',
    zoomResetLabel: 'Reset text size',
  },
  es: {
    headerTitle: 'Al-Zahid',
    headerSubtitle: 'Del corazón de un padre 🌹💚',
    dedicationHeading: 'Dedicatoria al alma pura de mi padre',
    dedicationSubheading: 'A mi padre, mi maestro y mi primer guía… a mi amado difunto Mustafa Basuony.',
    dedicationParagraphs: [
      'Al alma que jamás se ausentó de mi conciencia ni un solo día, y al hombre que no solo fue un padre que me dio la vida, sino una escuela en la que aprendí el significado de la hombría noble, la caballerosidad, las raíces honorables y la misericordia; y cómo una persona es grande por su carácter antes que por su cargo, y por su huella antes que por su nombre.',
      'Padre amado… tu sueño nunca fue solo formar un hogar ni una familia, ni siquiera fundar una comunidad; soñabas con algo mucho más grande y profundo.',
      'Soñabas con la Ciudad Virtuosa: una sociedad que comienza en la persona, luego en el hogar y en la familia, hasta formar una comunidad íntegra regida por el amor, unida por la hermandad, guiada por la nobleza y protegida por la ética.',
      'Una sociedad donde la caballerosidad es virtud y no apariencia, la hombría es responsabilidad y no imposición, y la fuerza es misericordia y no dureza; donde el hombre es amparo, la mujer es ternura y el hogar es refugio de paz, nunca campo de miedo ni discordia.',
      'Una sociedad sin lugar para la traición, el engaño, el rencor o la envidia; abierta a la diversidad, cimentada en el perdón, y consciente de que el verdadero valor del ser humano está en lo que entrega a los demás y no en lo que acumula para sí.',
      'Partiste, padre mío, pero tu sueño no partió contigo. Dejaste en mi corazón algo mayor que los recuerdos: una visión en la que creo y una misión que siento deberte a ti, a mí mismo y a la humanidad.',
      'De allí nació la Enciclopedia Al-Zahid: no como un proyecto con mi nombre ni como un logro en busca de elogios, sino como un humilde esfuerzo por mantener vivo tu sueño y reunir todo lo que ayude al ser humano a ser mejor con su Señor, consigo mismo, con su familia y con la humanidad.',
      'Pido a Allah que haga de cada letra aquí escrita, de cada idea añadida y de cada bien del que alguien se beneficie una luz y misericordia que lleguen a ti, y una caridad continua (Sadaqah Jariyah) en tu balanza de buenas obras.',
    ],
    dedicationPrayer:
      'Oh Allah, ten misericordia de mi padre Mustafa Basuony, perdónalo, ilumina su tumba, eleva su morada en lo más alto del Paraíso y reúnenos con él en la sede de Tu misericordia.',
    dedicationClosing: 'A ti, padre mío… dedico este sueño, rogando a Allah haber sabido custodiar este legado.',
    messageSectionTitle: 'Nuestro mensaje a cada ser humano',
    quote: '«El verdadero desprendimiento (Zuhd) no consiste en tener las manos vacías del mundo, sino el corazón libre de ser esclavo de él.»',
    messageParagraphs: [
      'El Zuhd no significa abandonar la vida, privarnos de sus alegrías lícitas ni renunciar a nuestros sueños; significa vivir en el mundo sin que nos esclavice, poseerlo sin que posea nuestro corazón, y caminar en él sin olvidar por qué fuimos creados ni cuál es nuestro destino.',
      'Desde este sentido nació la misión de la Enciclopedia Al-Zahid. Queremos que sea mucho más que textos para leer o información para memorizar sin que transforme nuestra conducta diaria.',
      'Queremos que sea una gran casa que una los corazones antes que las mentes, una escuela de ética antes que de palabras, y un faro para todo aquel que busca unir la fe, el conocimiento y la acción, el bien interior y el bien de la sociedad.',
      'Queremos devolver su valor a virtudes que la vida necesita con urgencia: el amor desinteresado, la hermandad sin conveniencia, la verdad que no cambia según las circunstancias, la honradez íntegra, el perdón que no es debilidad y el corazón limpio que no guarda rencor ni desea que desaparezca el bien de nadie.',
      'El verdadero creyente no se reconoce por cuánto habla de su fe, sino por la sinceridad, la honradez, la misericordia y el buen trato que la gente ve en él; pues un creyente para otro es como un edificio sólido cuyas partes se sostienen mutuamente.',
    ],
    parentsHeading: 'A cada padre y cada madre',
    parentsParagraphs: [
      'Sois la primera escuela, la huella más profunda y el recuerdo más duradero en la vida de vuestros hijos. Sabed que vuestros hijos y nietos no recuerdan solo lo que les disteis, sino quiénes fuisteis, cómo os tratasteis y cómo los abrazasteis frente a la vida.',
      'Construid en sus corazones una estatua de oro, no con dinero ni apariencias, sino con gestos, misericordia, justicia y contención. Sed un ejemplo del que se enorgullezcan en vida y por el que rueguen tras vuestra partida.',
      'No olvidéis que la mayor herencia que dejáis a vuestros hijos no es lo que sostienen sus manos, sino los valores que arraigan en sus almas.',
    ],
    manhoodHeading: 'El hombre está PARA su hogar, nunca contra él',
    manhoodParagraphs: [
      'La verdadera hombría no es levantar la voz, ni la rudeza, ni imponer opiniones, ni infundir miedo. El verdadero caballero es aquel en cuya presencia su familia siente seguridad, calma, apoyo firme, justicia en su palabra y misericordia en su corazón.',
      'Sabe que su hogar no es un terreno para demostrar dominio, sino un encargo sagrado digno de cuidado. Nuestro máximo ejemplo es el Mensajero de Allah ﷺ por su ternura con su familia, su humildad y su gentileza con grandes y pequeños.',
      'Qué hermoso es ser firme en la verdad, misericordioso en el hogar, generoso en el trato y humilde con toda la gente.',
    ],
    womenHeading: 'A nuestras mujeres, madres e hijas',
    womenParagraphs: [
      'No sois simplemente la mitad de la sociedad; sois las forjadoras de sus generaciones, guardianas de la calidez del hogar y socias plenas en la construcción del futuro.',
      'No deseamos para vosotras solo papeles asignados, sino una sociedad que proteja vuestra dignidad, respete vuestras mentes, valore vuestros sueños y resguarde vuestros derechos.',
      'La mujer tiene pleno derecho a la seguridad, al respeto, al reconocimiento, a la participación y al éxito. Qué bella es una sociedad donde hombres y mujeres se encuentran en el afecto y la misericordia, jamás en el conflicto ni la imposición.',
    ],
    youthHeading: 'A nuestra juventud',
    youthParagraphs: [
      'Sois la esperanza del presente y el tesoro del mañana. No hagáis pequeños vuestros sueños ni permitáis que nadie os convenza de que el éxito llega a costa de los demás.',
      'Aprended, investigad, cread, trabajad, discrepando con respeto y compitiendo con honor. Haced del conocimiento vuestra fuerza, de la ética vuestra balanza, de la fe vuestra brújula y del trabajo vuestro camino.',
      'No os avergoncéis de los comienzos humildes, de aprender ni de reconocer un error: una persona crece tanto por lo que sabe como por su capacidad de aprender lo que aún desconoce.',
    ],
    childrenHeading: 'A nuestros niños… los brotes del futuro',
    childrenParagraphs: [
      'Sois la buena semilla que deseamos ver crecer en tierra de amor y bondad. Queremos para vosotros una infancia segura, corazones serenos, mentes libres que amen aprender y almas que sepan distinguir entre fuerza y agresión, valentía e imprudencia, verdad y falsedad.',
      'Queremos que crezcáis sabiendo que el ser humano se respeta por su carácter, que ayudar al débil es valentía, que pedir disculpas es fortaleza y que la misericordia nunca es debilidad. Vosotros sois la continuidad del sueño.',
    ],
    sharedHeading: 'Enciclopedia Al-Zahid… una responsabilidad compartida',
    sharedParagraphs: [
      'Esta enciclopedia no pertenece a una sola persona ni es patrimonio exclusivo de un nombre. Es un espacio abierto para todo aquel que guarde en su corazón la sincera intención de difundir el bien y el conocimiento útil.',
      'Cada aporte sincero, cada dato verificado, cada idea constructiva y cada buena palabra puede ser un nuevo ladrillo en esta obra. Queremos crecer, aprender y colaborar juntos para dejar a quienes vengan después algo digno de continuar.',
      'Nadie posee toda la verdad por sí solo, ni nadie construye solo una sociedad íntegra. No es solo una enciclopedia para leer, sino un mensaje para aprender a vivir, tratarnos con nobleza y dejar una huella luminosa.',
    ],
    willHeading: 'Mi legado y mi cariño',
    willParagraphs: [
      'A mis hermanos y hermanas, a mi familia y seres queridos, a mis hijos y nietos, y a todo aquel con quien el afecto o el camino me unió… no busco elogios ni palabras grandilocuentes.',
      'Solo deseo que recordemos siempre que esta vida, por larga que parezca, es breve, y que lo único que permanece es la huella que dejamos. Si hallaste bien en mí, recuérdalo; si ofendí a alguien, que me perdone; y el día que falte de este mundo, no me privéis de una oración sincera en mi ausencia.',
      'Recordad que detrás de esta enciclopedia hay un ser humano que os amó de verdad, os deseó siempre el bien y soñó con veros unidos en el amor y la pureza del corazón.',
      'Deseo que llegue el día en que la Enciclopedia Al-Zahid no se recuerde como el proyecto de una persona, sino como una casa que reunió a muchos en torno al bien. Si mi padre sembró el sueño y yo intento regarlo, juntos podemos convertirlo en un árbol que cobije a las generaciones futuras.',
    ],
    finalPrayer:
      'Oh Allah, haz esta obra pura por Tu noble rostro, hazla una caridad continua por mi padre Mustafa Basuony y por cada persona que haya contribuido, apoyado o aportado conocimiento o bien, y coloca su recompensa en nuestra balanza de buenas obras, vivos y difuntos. Oh Allah, une nuestros corazones, reconcilia nuestros lazos, guíanos por caminos de paz y haznos llaves del bien y cerrojos contra el mal.',
    closingLove: 'Os quiero por amor a Allah 🌹💚',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '( Al-Zahid )',
    enterBtn: 'Entrar en la Enciclopedia',
    waitLabel: (sec) => `Un momento (${sec}s)`,
    closeLabel: 'Cerrar carta',
    switchLangLabel: 'Idioma',
    zoomInLabel: 'Aumentar texto',
    zoomOutLabel: 'Reducir texto',
    zoomResetLabel: 'Tamaño normal',
  },
  fr: {
    headerTitle: 'Al-Zahid',
    headerSubtitle: 'Du cœur d’un père 🌹💚',
    dedicationHeading: 'Dédicace à l’âme pure de mon père',
    dedicationSubheading: 'À mon père, mon maître et mon premier éducateur… à mon cher défunt Mustafa Basuony.',
    dedicationParagraphs: [
      'À l’âme qui n’a jamais quitté ma conscience un seul jour, à l’homme qui fut pour moi une école où j’ai appris la vraie noblesse, la chevalerie, la miséricorde et comment l’être humain grandit par son caractère avant son rang.',
      'Mon père bien-aimé… tu rêvais de la Cité Vertueuse : une société qui commence par l’individu, puis la famille, jusqu’à former une communauté unie par l’amour, la fraternité, la droiture et les nobles valeurs.',
      'Une société où la chevalerie est un comportement, la force est miséricorde, l’homme est sécurité, la femme est tendresse et le foyer est un havre de paix, sans place pour la trahison ni la rancune.',
      'Tu es parti, mon père, mais ton rêve vit toujours en moi. De là est née l’Encyclopédie Al-Zahid : non un projet personnel, mais un humble effort pour faire vivre ton rêve et aider chacun à s’élever avec son Seigneur, sa famille et les autres.',
      'Je demande à Allah de faire de chaque lettre et de chaque bien utile de cette œuvre une lumière, une miséricorde et une aumône continue (Sadaqah Jariyah) en ta faveur.',
    ],
    dedicationPrayer:
      'Ô Allah, fais miséricorde à mon père Mustafa Basuony, pardonne-lui, illumine sa tombe, élève son rang au Paradis et réunis-nous auprès de Lui dans Ta miséricorde.',
    dedicationClosing: 'À toi, mon père… je dédie ce rêve, en priant Allah d’être fidèle à ce dépôt.',
    messageSectionTitle: 'Notre message à chaque être humain',
    quote: '« Le véritable renoncement (Zouhd) n’est pas d’avoir les mains vides de ce monde, mais d’en avoir le cœur libre. »',
    messageParagraphs: [
      'Le Zouhd ne signifie pas fuir la vie ni renoncer à nos rêves, mais vivre dans ce monde sans qu’il nous asservisse, en gardant nos cœurs libres et tournés vers notre véritable raison d’être.',
      'Nous voulons que cette encyclopédie soit une grande maison rassemblant les cœurs avant les esprits, une école d’éthique unissant foi, science et action, et redonnant vie à l’amour sincère, à la fraternité, à l’honnêteté et au pardon.',
      'Le véritable musulman rayonne par sa sincérité, sa droiture et sa bonté avant ses paroles ; et « les croyants sont entre eux comme un édifice solide dont les pierres se soutiennent mutuellement ».',
    ],
    parentsHeading: 'À chaque père et chaque mère',
    parentsParagraphs: [
      'Vous êtes la première école et l’empreinte la plus durable dans la vie de vos enfants. Sculptez dans leurs cœurs une statue d’or par la miséricorde, la justice et la tendresse ; le plus grand héritage demeure les valeurs enracinées dans leur âme.',
    ],
    manhoodHeading: 'L’homme véritable est un soutien pour sa famille, jamais contre elle',
    manhoodParagraphs: [
      'La vraie chevalerie réside dans la sécurité, la justice et la douceur au foyer, à l’exemple du Messager d’Allah ﷺ, si miséricordieux et humble envers sa famille.',
    ],
    womenHeading: 'À nos femmes, nos mères et nos filles',
    womenParagraphs: [
      'Vous êtes les bâtisseuses des générations et les gardiennes de la chaleur du foyer. Nous voulons une société qui honore votre dignité, votre intelligence, vos rêves et tous vos droits, dans l’affection et la miséricorde.',
    ],
    youthHeading: 'À notre jeunesse',
    youthParagraphs: [
      'Vous êtes l’espoir du présent et le trésor de demain. Faites du savoir votre force, de l’éthique votre balance et de la foi votre boussole ; apprenez avec humilité et concurrencez-vous avec honneur.',
    ],
    childrenHeading: 'À nos enfants… les bourgeons de demain',
    childrenParagraphs: [
      'Vous êtes la belle semence de l’avenir. Grandissez en sachant que l’être humain est honoré par sa noblesse, qu’aider le faible est courage, que s’excuser est force et que la miséricorde n’est jamais faiblesse.',
    ],
    sharedHeading: 'Encyclopédie Al-Zahid… une responsabilité partagée',
    sharedParagraphs: [
      'Cette encyclopédie n’appartient à personne en propre : elle est un espace ouvert à toute âme sincère souhaitant apporter un savoir utile, un conseil ou une idée qui répare un foyer et rapproche les cœurs.',
    ],
    willHeading: 'Mon vœu et mon affection',
    willParagraphs: [
      'À mes frères, sœurs, proches, enfants, petits-enfants et amis : je ne cherche aucun éloge. Si vous avez vu du bien en moi, rappelez-le ; si j’ai fauté, pardonnez-moi ; et ne me privez jamais d’une invocation sincère en mon absence.',
      'Si mon père a planté ce rêve et que j’essaie de l’arroser, vous tous ensemble pouvez en faire un arbre bienfaisant pour les générations à venir.',
    ],
    finalPrayer:
      'Ô Allah, rends cette œuvre sincère pour Toi seul, fais-en une aumône continue pour mon père Mustafa Basuony et pour tous ceux qui y contribuent, unis nos cœurs et guide-nous sur les chemins de la paix.',
    closingLove: 'Je vous aime en Allah 🌹💚',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '( Al-Zahid )',
    enterBtn: 'Accéder à l’Encyclopédie',
    waitLabel: (sec) => `Un instant (${sec}s)`,
    closeLabel: 'Fermer',
    switchLangLabel: 'Langue',
    zoomInLabel: 'Agrandir le texte',
    zoomOutLabel: 'Réduire le texte',
    zoomResetLabel: 'Taille normale',
  },
  nl: {
    headerTitle: 'Al-Zahid',
    headerSubtitle: 'Uit een vaderhart 🌹💚',
    dedicationHeading: 'Opgedragen aan de zuivere ziel van mijn vader',
    dedicationSubheading: 'Aan mijn vader, mijn leermeester en eerste leraar… aan mijn geliefde overleden vader Mustafa Basuony.',
    dedicationParagraphs: [
      'Aan de ziel die geen dag uit mijn hart is geweken, de man die een school was van oprechte ridderlijkheid, barmhartigheid en edel karakter.',
      'Geliefde vader… jij droomde van een deugdzame gemeenschap die begint bij het individu en het gezin, gedragen door liefde, broederschap, eerlijkheid en vergevingsgezindheid.',
      'Jij bent heengegaan, maar jouw droom leeft voort. Uit dat verlangen ontstond de Al-Zahid Encyclopedie — als bescheiden inspanning om jouw droom levend te houden en mensen te helpen groeien in geloof, karakter en naastenliefde.',
      'Moge Allah elke letter en elk profijt in dit werk een blijvende liefdadigheid (Sadaqah Jariyah) en licht voor jou laten zijn.',
    ],
    dedicationPrayer:
      'O Allah, wees mijn vader Mustafa Basuony barmhartig, vergeef hem, verlicht zijn graf, verhef zijn rang en verenig ons met hem in Uw barmhartigheid.',
    dedicationClosing: 'Aan jou, mijn vader… draag ik deze droom op.',
    messageSectionTitle: 'Onze boodschap aan ieder mens',
    quote: '“Ware onthechting (Zoehd) is niet dat je hand leeg is van de wereld, maar dat je hart er vrij van is.”',
    messageParagraphs: [
      'Zoehd betekent niet het leven verlaten, maar leven zonder door de wereld te worden geketend. Wij willen dat deze encyclopedie een warm huis is dat harten verbindt en waarden als liefde, eerlijkheid, betrouwbaarheid en vergevingsgezindheid herstelt.',
      'Een ware gelovige is herkenbaar aan zijn goede gedrag en barmhartigheid, en gelovigen steunen elkaar als één stevig bouwwerk.',
    ],
    parentsHeading: 'Aan iedere vader en moeder',
    parentsParagraphs: [
      'Jullie zijn de eerste school in het leven van jullie kinderen. Bouw in hun harten een gouden herinnering door rechtvaardigheid, warmte en goede waarden—de rijkste erfenis die blijft.',
    ],
    manhoodHeading: 'Een echte man is er VOOR zijn gezin, nooit tegen hen',
    manhoodParagraphs: [
      'Ware mannelijkheid is veiligheid, zachtmoedigheid en verantwoordelijkheid in huis, naar het schitterende voorbeeld van de Profeet ﷺ.',
    ],
    womenHeading: 'Aan onze vrouwen, moeders en dochters',
    womenParagraphs: [
      'Jullie bouwen generaties en bewaren de warmte van het gezin. Wij streven naar een samenleving die jullie waardigheid, verstand, dromen en rechten volledig beschermt.',
    ],
    youthHeading: 'Aan onze jeugd',
    youthParagraphs: [
      'Jullie zijn de hoop van vandaag en het kapitaal van morgen. Maak kennis tot jullie kracht, ethiek tot maatstaf en geloof tot kompas.',
    ],
    childrenHeading: 'Aan onze kinderen… de knoppen van de toekomst',
    childrenParagraphs: [
      'Groei op in het besef dat de zwakke helpen moed is, excuses aanbieden kracht is en barmhartigheid nooit zwakte betekent.',
    ],
    sharedHeading: 'Al-Zahid Encyclopedie… een gedeelde verantwoordelijkheid',
    sharedParagraphs: [
      'Deze encyclopedie is geen eigendom van één persoon, maar een open ruimte voor iedereen die oprecht kennis, goedheid en warmte wil delen.',
    ],
    willHeading: 'Mijn wens en liefde',
    willParagraphs: [
      'Aan mijn familie, geliefden, kinderen en kleinkinderen: ik zoek geen lof. Vergeef mijn tekortkomingen en gedenk mij met een oprechte smeekbede. Mijn vader plantte de droom; samen kunnen wij er een schaduwrijke boom van maken.',
    ],
    finalPrayer:
      'O Allah, maak dit werk zuiver voor Uw aangezicht en een doorlopende liefdadigheid voor mijn vader Mustafa Basuony en iedereen die eraan bijdraagt. Verenig onze harten op het pad van vrede.',
    closingLove: 'Ik houd van jullie omwille van Allah 🌹💚',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '( Al-Zahid )',
    enterBtn: 'Naar de Encyclopedie',
    waitLabel: (sec) => `Even geduld (${sec}s)`,
    closeLabel: 'Sluiten',
    switchLangLabel: 'Taal',
    zoomInLabel: 'Tekst vergroten',
    zoomOutLabel: 'Tekst verkleinen',
    zoomResetLabel: 'Normale grootte',
  },
  de: {
    headerTitle: 'Al-Zahid',
    headerSubtitle: 'Aus einem Vaterherzen 🌹💚',
    dedicationHeading: 'Widmung an die reine Seele meines Vaters',
    dedicationSubheading: 'Meinem Vater, meinem Lehrer und ersten Vorbild… meinem geliebten verstorbenen Vater Mustafa Basuony.',
    dedicationParagraphs: [
      'An die Seele, die mein Herz keinen einzigen Tag verlassen hat — den Mann, der mir wahre Ritterlichkeit, Würde, Verantwortung und Barmherzigkeit vorlebte.',
      'Geliebter Vater… du träumtest von einer tugendhaften Gesellschaft, die beim Einzelnen und der Familie beginnt und von Liebe, Geschwisterlichkeit, Fairness und Vergebung getragen wird.',
      'Du bist gegangen, doch dein Traum lebt weiter. Aus ihm entstand die Al-Zahid-Enzyklopädie als bescheidener Versuch, Menschen auf ihrem Weg zu Gott, zu sich selbst und zueinander zu stärken.',
      'Möge Allah jeden Buchstaben und jeden Nutzen dieses Werkes zu Licht und einer fortwährenden Wohltat (Sadaqah Jariyah) für dich machen.',
    ],
    dedicationPrayer:
      'O Allah, erbarme Dich meines Vaters Mustafa Basuony, vergib ihm, erleuchte sein Grab, erhöhe seinen Rang im Paradies und vereine uns mit ihm in Deiner Barmherzigkeit.',
    dedicationClosing: 'Dir, mein Vater… widme ich diesen Traum.',
    messageSectionTitle: 'Unsere Botschaft an jeden Menschen',
    quote: '„Wahre Genügsamkeit (Zuhd) bedeutet nicht, dass die Hand leer von der Welt ist, sondern dass das Herz frei von ihr ist.“',
    messageParagraphs: [
      'Zuhd heißt nicht, das Leben aufzugeben, sondern in der Welt zu leben, ohne ihr Sklave zu werden. Diese Enzyklopädie soll ein offenes Haus sein, das Herzen verbindet und Glaube, Wissen und edlen Charakter vereint.',
      'Ein Muslim zeigt seinen Glauben durch Ehrlichkeit, Verlässlichkeit und Barmherzigkeit, und die Gläubigen stützen einander wie ein festes Bauwerk.',
    ],
    parentsHeading: 'An jeden Vater und jede Mutter',
    parentsParagraphs: [
      'Ihr seid die erste Schule im Leben eurer Kinder. Hinterlasst in ihren Herzen ein goldenes Vorbild aus Güte, Gerechtigkeit und Geborgenheit—das kostbarste Erbe überhaupt.',
    ],
    manhoodHeading: 'Ein wahrer Mann steht FÜR seine Familie, niemals gegen sie',
    manhoodParagraphs: [
      'Wahre Ritterlichkeit schenkt dem Zuhause Sicherheit, Ruhe und Barmherzigkeit—nach dem erhabenen Vorbild des Propheten ﷺ.',
    ],
    womenHeading: 'An unsere Frauen, Mütter und Töchter',
    womenParagraphs: [
      'Ihr prägt ganze Generationen und schenkt dem Zuhause Wärme. Wir wünschen uns eine Gesellschaft, die eure Würde, euren Geist, eure Träume und Rechte uneingeschränkt schützt.',
    ],
    youthHeading: 'An unsere Jugend',
    youthParagraphs: [
      'Ihr seid die Hoffnung der Gegenwart und der Schatz von morgen. Macht Wissen zu eurer Stärke, Ethik zu eurem Maßstab und Glauben zu eurem Kompass.',
    ],
    childrenHeading: 'An unsere Kinder… die Knospen von morgen',
    childrenParagraphs: [
      'Wachst in dem Wissen auf, dass dem Schwachen zu helfen Mut ist, Entschuldigung Stärke zeigt und Barmherzigkeit niemals Schwäche ist.',
    ],
    sharedHeading: 'Al-Zahid-Enzyklopädie… eine gemeinsame Verantwortung',
    sharedParagraphs: [
      'Diese Enzyklopädie gehört keinem Einzelnen allein, sondern steht jedem offen, der aufrichtig Wissen, Güte und Frieden mit anderen teilen möchte.',
    ],
    willHeading: 'Mein Vermächtnis und meine Liebe',
    willParagraphs: [
      'An meine Geschwister, meine Familie, meine Kinder und Enkel: Ich erwarte kein Lob; vergibt mir etwaige Fehler und gedenkt meiner in einem aufrichtigen Bittgebet. Mein Vater pflanzte den Traum; gemeinsam lassen wir ihn zu einem schattenspendenden Baum wachsen.',
    ],
    finalPrayer:
      'O Allah, mache dieses Werk aufrichtig für Dich allein und zu einer bleibenden Wohltat für meinen Vater Mustafa Basuony und alle Mitwirkenden. Vereine unsere Herzen auf den Wegen des Friedens.',
    closingLove: 'Ich liebe euch um Allahs willen 🌹💚',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '( Al-Zahid )',
    enterBtn: 'Zur Enzyklopädie',
    waitLabel: (sec) => `Einen Moment (${sec}s)`,
    closeLabel: 'Schließen',
    switchLangLabel: 'Sprache',
    zoomInLabel: 'Text vergrößern',
    zoomOutLabel: 'Text verkleinern',
    zoomResetLabel: 'Standardgröße',
  },
  tr: {
    headerTitle: 'Al-Zahid',
    headerSubtitle: 'Bir babanın kalbinden 🌹💚',
    dedicationHeading: 'Babamın Pak Ruhuna İthaf',
    dedicationSubheading: 'Babama, üstadıma ve ilk muallimime… merhum sevgili babam Mustafa Basuony’ye.',
    dedicationParagraphs: [
      'Gönlümden bir gün bile ayrılmayan aziz ruha; bana gerçek yiğitliği, asaleti, merhameti ve insanın makamı değil ahlakı ve eseriyle büyüyeceğini öğreten o büyük okula…',
      'Sevgili babam… senin hayalin erdemli bir toplumdu: sevgi, kardeşlik, mertlik ve güzel ahlakla yükselen; erkeğin güven, kadının şefkat, evin huzur yuvası olduğu bir toplum.',
      'Sen aramızdan ayrıldın ama hayalin kalbimde yaşamaya devam ediyor. İşte Al-Zahid Ansiklopedisi bu hayali yaşatmak ve insanın Rabbiyle, ailesiyle ve toplumla daha güzel bir bağ kurmasına vesile olmak için doğdu.',
      'Allah’tan bu eserdeki her harfin ve her faydanın sana ulaşan bir nur ve sadaka-i cariye olmasını niyaz ediyorum.',
    ],
    dedicationPrayer:
      'Allah’ım, babam Mustafa Basuony’ye rahmet eyle, onu bağışla, kabrini nurlandır, makamını âlî eyle ve bizi rahmetinde buluştur.',
    dedicationClosing: 'Sana ithaf ediyorum babacığım… Rabbim bu emaneti hakkıyla taşımayı nasip etsin.',
    messageSectionTitle: 'Her İnsana Mesajımız',
    quote: '“Gerçek zühd, elin dünyadan boş olması değil; kalbin dünyadan azade olmasıdır.”',
    messageParagraphs: [
      'Zühd hayattan kopmak değil, dünyaya köle olmadan yaşayabilmektir. Bu ansiklopedinin imanı, ilmi ve güzel ahlakı birleştiren sıcak bir yuva olmasını; karşılıksız sevgi, doğruluk, emanet ve hoşgörüyü yeniden diriltmesini diliyoruz.',
      'Müslüman sözünden önce dürüstlüğü ve merhametiyle tanınır; müminler birbirini kenetleyen sağlam bir bina gibidir.',
    ],
    parentsHeading: 'Her Anne ve Babaya',
    parentsParagraphs: [
      'Sizler evlatlarınızın ilk okulusunuz. Onların kalplerinde merhamet, adalet ve güzel ahlakla altından bir hatıra bırakın; en büyük miras güzel değerlerdir.',
    ],
    manhoodHeading: 'Erkek, Ailesi İçin Erkektir; Ailesine Karşı Değil',
    manhoodParagraphs: [
      'Gerçek yiğitlik evde korku değil güven ve huzur vermektir. En yüce örneğimiz ailesine karşı son derece merhametli ve mütevazı olan Peygamberimizdir ﷺ.',
    ],
    womenHeading: 'Kadınlarımıza, Annelerimize ve Kızlarımıza',
    womenParagraphs: [
      'Sizler nesilleri yetiştiren ve yuvaları ısıtan en kıymetli ortaklarsınız. Onurunuzu, aklınızı, hayallerinizi ve tüm haklarınızı koruyan bir toplum istiyoruz.',
    ],
    youthHeading: 'Gençlerimize',
    youthParagraphs: [
      'Sizler bugünün umudu, yarının hazinesisiniz. İlmi gücünüz, ahlakı teraziniz, imanı pusulanız yapın ve şerefle çalışın.',
    ],
    childrenHeading: 'Çocuklarımıza… Yarının Filizlerine',
    childrenParagraphs: [
      'Zayıfa yardım etmenin cesaret, özür dilemenin güç ve merhametin asla zayıflık olmadığını bilerek büyüyün; bu hayalin bayrağını siz taşıyacaksınız.',
    ],
    sharedHeading: 'Al-Zahid Ansiklopedisi… Ortak Sorumluluğumuz',
    sharedParagraphs: [
      'Bu eser tek bir kişiye ait değil; hayır ve faydalı ilim yaymak isteyen her samimi kalbe açık ortak bir yuvadır.',
    ],
    willHeading: 'Vasiyetim ve Muhabbetim',
    willParagraphs: [
      'Kardeşlerime, aileme, evlatlarıma ve torunlarıma: övgü beklemiyorum; bir kusurum olduysa helal edin ve gıyabımda samimi bir duayı benden esirgemeyin. Babam bu hayali ekti, hep birlikte gölgesinde nesillerin dinleneceği bir çınara dönüştürebiliriz.',
    ],
    finalPrayer:
      'Allah’ım, bu çalışmayı rızan için halis kıl; babam Mustafa Basuony ve emeği geçen herkes için sadaka-i cariye eyle, kalplerimizi birleştir ve bizi esenlik yollarına ilet.',
    closingLove: 'Sizi Allah için seviyorum 🌹💚',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '( Al-Zahid )',
    enterBtn: 'Ansiklopediye Geç',
    waitLabel: (sec) => `Lütfen bekleyin (${sec}s)`,
    closeLabel: 'Kapat',
    switchLangLabel: 'Dil',
    zoomInLabel: 'Yazıyı büyüt',
    zoomOutLabel: 'Yazıyı küçült',
    zoomResetLabel: 'Normal boyut',
  },
  id: {
    headerTitle: 'Al-Zahid',
    headerSubtitle: 'Dari hati seorang ayah 🌹💚',
    dedicationHeading: 'Persembahan untuk Roh Suci Ayahandaku',
    dedicationSubheading: 'Untuk ayahku, guruku, dan pendidik pertamaku… almarhum tercinta Mustafa Basuony.',
    dedicationParagraphs: [
      'Untuk jiwa yang tak pernah pergi dari hatiku, sosok yang bukan sekadar ayah, melainkan sekolah kehidupan tempat aku belajar makna kesatriaan, akhlak mulia, dan kasih sayang.',
      'Ayah tercinta… engkau memimpikan masyarakat utama yang dimulai dari pribadi dan keluarga, dipenuhi kasih sayang, persaudaraan, kejujuran, dan pemaafan.',
      'Engkau telah berpulang, namun mimpimu hidup di hatiku. Dari sanalah Ensiklopedia Al-Zahid lahir—bukan demi pujian, melainkan ikhtiar tulus menghidupkan mimpimu agar setiap insan makin dekat dengan Tuhannya, keluarganya, dan sesama.',
      'Semoga Allah menjadikan setiap huruf dan kebaikan di dalamnya cahaya serta sedekah jariyah yang mengalir untukmu.',
    ],
    dedicationPrayer:
      'Ya Allah, rahmatilah ayahku Mustafa Basuony, ampunilah beliau, terangilah kuburnya, angkatlah derajatnya di surga tertinggi, dan pertemukan kami kembali dalam rahmat-Mu.',
    dedicationClosing: 'Untukmu, Ayah… kupersembahkan mimpi ini.',
    messageSectionTitle: 'Pesan Kami untuk Setiap Insan',
    quote: '“Zuhud bukanlah kosongnya tangan dari dunia, melainkan bebasnya hati dari diperbudak dunia.”',
    messageParagraphs: [
      'Zuhud bukan meninggalkan kehidupan, melainkan menjalani dunia tanpa diperbudak olehnya. Kami ingin ensiklopedia ini menjadi rumah besar yang menyatukan iman, ilmu, amal, serta menumbuhkan kejujuran, amanah, dan hati yang bersih.',
      'Seorang muslim dikenali dari akhlak dan kasih sayangnya sebelum ucapannya, dan kaum mukminin saling menguatkan bagai satu bangunan kokoh.',
    ],
    parentsHeading: 'Untuk Setiap Ayah dan Ibu',
    parentsParagraphs: [
      'Kalian adalah sekolah pertama bagi anak-anak. Ukir kenangan emas di hati mereka dengan keadilan, kelembutan, dan teladan mulia—warisan terbesar yang kekal.',
    ],
    manhoodHeading: 'Lelaki Sejati Hadir UNTUK Keluarganya, Bukan Menindas Mereka',
    manhoodParagraphs: [
      'Kesatria sejati menghadirkan rasa aman, tenang, adil, dan kasih sayang di dalam rumah, meneladani akhlak mulia Rasulullah ﷺ.',
    ],
    womenHeading: 'Untuk Perempuan, Ibu, dan Putri Kami',
    womenParagraphs: [
      'Kalian adalah pencetak generasi dan penjaga kehangatan rumah. Kami menginginkan masyarakat yang menjaga kehormatan, akal, cita-cita, dan seluruh hak kalian.',
    ],
    youthHeading: 'Untuk Pemuda-Pemudi Kami',
    youthParagraphs: [
      'Kalian adalah harapan hari ini dan masa depan. Jadikan ilmu sebagai kekuatan, akhlak sebagai timbangan, dan iman sebagai kompas.',
    ],
    childrenHeading: 'Untuk Anak-Anak Kami… Tunas Masa Depan',
    childrenParagraphs: [
      'Tumbuhlah dengan keyakinan bahwa menolong yang lemah adalah keberanian, meminta maaf adalah kekuatan, dan kasih sayang bukanlah kelemahan.',
    ],
    sharedHeading: 'Ensiklopedia Al-Zahid… Tanggung Jawab Bersama',
    sharedParagraphs: [
      'Ensiklopedia ini bukan milik satu orang, melainkan ruang terbuka bagi siapa pun yang tulus ingin berbagi ilmu, nasihat, dan kebaikan.',
    ],
    willHeading: 'Wasiat dan Kasih Sayangku',
    willParagraphs: [
      'Untuk seluruh keluarga, saudara, anak, dan cucu: aku tidak mencari pujian; maafkan khilafku dan jangan lupakan aku dalam doa tulus kalian. Ayahku menanam mimpi ini, dan bersama kita bisa menumbuhkannya menjadi pohon rindang bagi generasi mendatang.',
    ],
    finalPrayer:
      'Ya Allah, jadikan karya ini ikhlas karena-Mu, jadikan sedekah jariyah bagi ayahku Mustafa Basuony dan semua yang berkontribusi, satukan hati kami, dan bimbing kami ke jalan kedamaian.',
    closingLove: 'Aku mencintai kalian karena Allah 🌹💚',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '( Al-Zahid )',
    enterBtn: 'Masuk ke Ensiklopedia',
    waitLabel: (sec) => `Mohon tunggu (${sec}d)`,
    closeLabel: 'Tutup',
    switchLangLabel: 'Bahasa',
    zoomInLabel: 'Perbesar teks',
    zoomOutLabel: 'Perkecil teks',
    zoomResetLabel: 'Ukuran normal',
  },
  it: {
    headerTitle: 'Al-Zahid',
    headerSubtitle: 'Dal cuore di un padre 🌹💚',
    dedicationHeading: 'Dedica all’anima pura di mio padre',
    dedicationSubheading: 'A mio padre, mio maestro e prima guida… al mio amato defunto Mustafa Basuony.',
    dedicationParagraphs: [
      'All’anima che non ha mai lasciato la mia coscienza, all’uomo che è stato una scuola di vera nobiltà, cavalleria, rettitudine e misericordia.',
      'Padre amato… sognavi una società virtuosa che nasce dall’individuo e dalla famiglia, retta dall’amore, dalla fratellanza, dal perdono e dal rispetto reciproco.',
      'Te ne sei andato, ma il tuo sogno vive ancora in me. Da lì è nata l’Enciclopedia Al-Zahid: un umile impegno per tenere vivo il tuo sogno e aiutare ogni persona a crescere nella fede, nell’etica e nella bontà.',
      'Chiedo ad Allah di rendere ogni lettera e ogni beneficio di quest’opera una luce e una carità continua (Sadaqah Jariyah) per te.',
    ],
    dedicationPrayer:
      'Oh Allah, abbi misericordia di mio padre Mustafa Basuony, perdonalo, illumina la sua tomba, innalza il suo grado in Paradiso e riuniscici a lui nella Tua misericordia.',
    dedicationClosing: 'A te, padre mio… dedico questo sogno.',
    messageSectionTitle: 'Il nostro messaggio a ogni essere umano',
    quote: '«Il vero distacco (Zuhd) non è avere le mani vuote dal mondo, ma avere il cuore libero da esso.»',
    messageParagraphs: [
      'Zuhd non significa rinunciare alla vita, ma viverla senza diventarne schiavi. Vogliamo che questa enciclopedia sia una casa accogliente che unisce fede, sapere e opere, riscoprendo amore sincero, onestà, perdono e cuore puro.',
      'Il vero credente si riconosce dalla lealtà e dalla misericordia prima che dalle parole, e i credenti si sostengono come un edificio solido.',
    ],
    parentsHeading: 'A ogni padre e ogni madre',
    parentsParagraphs: [
      'Siete la prima scuola nella vita dei vostri figli. Costruite nei loro cuori un esempio d’oro fatto di giustizia, tenerezza e valori autentici: l’eredità più preziosa.',
    ],
    manhoodHeading: 'Un vero uomo sta PER la sua famiglia, mai contro di essa',
    manhoodParagraphs: [
      'La vera nobiltà offre sicurezza, serenità e misericordia in casa, seguendo il luminoso esempio del Profeta ﷺ.',
    ],
    womenHeading: 'Alle nostre donne, madri e figlie',
    womenParagraphs: [
      'Siete le artefici delle generazioni e il calore della casa. Desideriamo una società che custodisca la vostra dignità, il vostro intelletto, i vostri sogni e tutti i vostri diritti.',
    ],
    youthHeading: 'Ai nostri giovani',
    youthParagraphs: [
      'Siete la speranza di oggi e il tesoro di domani. Fate della conoscenza la vostra forza, dell’etica la vostra bilancia e della fede la vostra bussola.',
    ],
    childrenHeading: 'Ai nostri bambini… i germogli del futuro',
    childrenParagraphs: [
      'Crescete sapendo che aiutare i deboli è coraggio, chiedere scusa è forza e la misericordia non è mai debolezza.',
    ],
    sharedHeading: 'Enciclopedia Al-Zahid… una responsabilità condivisa',
    sharedParagraphs: [
      'Questa enciclopedia non appartiene a una sola persona: è uno spazio aperto a chiunque desideri condividere sapere sincero, bene e armonia.',
    ],
    willHeading: 'Il mio testamento e il mio affetto',
    willParagraphs: [
      'Ai miei fratelli, sorelle, familiari, figli e nipoti: non cerco elogi; perdonate ogni mio errore e ricordatemi con una preghiera sincera. Mio padre ha piantato questo sogno; insieme possiamo farne un albero che offra ombra alle generazioni future.',
    ],
    finalPrayer:
      'Oh Allah, rendi quest’opera pura per Te, rendila carità continua per mio padre Mustafa Basuony e per chiunque vi contribuisca, unisci i nostri cuori e guidaci sui sentieri della pace.',
    closingLove: 'Vi amo per amore di Allah 🌹💚',
    signatureMain: 'Hossam Basuony',
    signatureBracket: '( Al-Zahid )',
    enterBtn: 'Entra nell’Enciclopedia',
    waitLabel: (sec) => `Un momento (${sec}s)`,
    closeLabel: 'Chiudi',
    switchLangLabel: 'Lingua',
    zoomInLabel: 'Ingrandisci testo',
    zoomOutLabel: 'Riduci testo',
    zoomResetLabel: 'Dimensione normale',
  },
};

export const FounderMessageModal: React.FC = () => {
  const { locale, setLocale } = useApp();
  const [open, setOpen] = useState<boolean>(false);
  const [langMenuOpen, setLangMenuOpen] = useState<boolean>(false);
  const [lockSeconds, setLockSeconds] = useState<number>(MIN_CLOSE_DELAY_SECONDS);
  const [zoomScale, setZoomScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(FOUNDER_LETTER_ZOOM_KEY));
      if (!Number.isNaN(saved) && saved >= 0.85 && saved <= 1.5) return saved;
    } catch {
      // ignore
    }
    return 1;
  });

  const { user, authReady } = useAuth();
  const isAr = locale === 'ar';
  const copy = FOUNDER_LETTER_I18N[locale] || FOUNDER_LETTER_I18N.en;
  const activeLocaleDef = LOCALE_MAP[locale];
  const EnterArrow = isAr ? ArrowLeft : ArrowRight;
  const isLocked = lockSeconds > 0;

  const updateZoom = (next: number) => {
    const clamped = Math.round(Math.min(1.5, Math.max(0.85, next)) * 100) / 100;
    setZoomScale(clamped);
    try {
      localStorage.setItem(FOUNDER_LETTER_ZOOM_KEY, String(clamped));
    } catch {
      // ignore
    }
  };

  // Auto-open ONLY for brand-new first-time visitors who have NOT signed in yet,
  // and ONLY on the root home page (/). Never bother signed-in or returning users!
  // Manual reopen via the compact envelope-with-green-heart icon always works anytime.
  useEffect(() => {
    if (!authReady) return;
    try {
      if (user) {
        localStorage.setItem(FOUNDER_LETTER_LOCAL_KEY, '1');
        sessionStorage.setItem(FOUNDER_LETTER_SESSION_KEY, '1');
        return;
      }
      const pathname = window.location.pathname || '/';
      const params = new URLSearchParams(window.location.search || '');
      const isEmbed = params.get('embed') === '1' || params.get('embed') === 'true';
      const isHomeRoot = pathname === '/' || pathname === '';
      if (isEmbed || !isHomeRoot) {
        return;
      }
      const seenLocally = localStorage.getItem(FOUNDER_LETTER_LOCAL_KEY) === '1';
      const seenSession = sessionStorage.getItem(FOUNDER_LETTER_SESSION_KEY) === '1';
      if (!seenLocally && !seenSession) {
        setLockSeconds(MIN_CLOSE_DELAY_SECONDS);
        setOpen(true);
      }
    } catch {
      // ignore
    }
  }, [authReady, user]);

  // Reopen or close at any time via the compact envelope icon or Rafiqi Hands-Free voice control
  useEffect(() => {
    const handleOpen = () => {
      setLangMenuOpen(false);
      setLockSeconds(0);
      setOpen(true);
    };
    const handleForceClose = () => {
      setOpen(false);
      setLangMenuOpen(false);
      setLockSeconds(0);
    };
    window.addEventListener(OPEN_FOUNDER_LETTER_EVENT, handleOpen);
    window.addEventListener('zahed:close-founder-letter', handleForceClose);
    window.addEventListener('zahed:close-active-modal', handleForceClose);
    return () => {
      window.removeEventListener(OPEN_FOUNDER_LETTER_EVENT, handleOpen);
      window.removeEventListener('zahed:close-founder-letter', handleForceClose);
      window.removeEventListener('zahed:close-active-modal', handleForceClose);
    };
  }, []);

  // Minimum 3-second display lock before allowing dismissal on first auto-open
  useEffect(() => {
    if (!open || lockSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setLockSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [open, lockSeconds]);

  const markLetterSeen = () => {
    try {
      sessionStorage.setItem(FOUNDER_LETTER_SESSION_KEY, '1');
      localStorage.setItem(FOUNDER_LETTER_LOCAL_KEY, '1');
    } catch {
      // ignore
    }
  };

  const handleClose = () => {
    if (lockSeconds > 0) return;
    setOpen(false);
    setLangMenuOpen(false);
    markLetterSeen();
    window.dispatchEvent(new CustomEvent('zahed:founder-modal-closed'));
  };

  const letterScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(open);
  useContainedScroll(letterScrollRef, open);

  // Support Escape key (only after 3-second delay)
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lockSeconds === 0) {
        setOpen(false);
        setLangMenuOpen(false);
        markLetterSeen();
        window.dispatchEvent(new CustomEvent('zahed:founder-modal-closed'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, lockSeconds]);

  if (!open) return null;

  const bodyFontPx = Math.round(14.5 * zoomScale * 10) / 10;
  const headingFontPx = Math.round(17 * zoomScale * 10) / 10;
  const quoteFontPx = Math.round(16 * zoomScale * 10) / 10;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="founder-letter-title"
      className="fixed inset-0 z-[100] flex items-stretch justify-center bg-[var(--zahed-petrol)]/90 backdrop-blur-xs p-1.5 sm:p-3 animate-fadeIn"
    >
      <div
        dir={activeLocaleDef.dir}
        className="relative w-full h-full max-w-5xl rounded-2xl border-2 border-[var(--zahed-gold)]/80 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Top Refined Emerald Header with Zoom Controls, Icon-Only 9-Language Picker & 3s-Guarded Close Button */}
        <div className="px-3 py-2.5 sm:px-5 sm:py-3 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-b border-[var(--zahed-gold)]/45 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/50 text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
              <Feather className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2
                id="founder-letter-title"
                className="font-editorial text-sm sm:text-base font-bold text-[var(--zahed-ivory)] leading-tight"
              >
                {copy.headerTitle}
              </h2>
              <p className="text-[11px] sm:text-xs text-[var(--zahed-gold)]/95 leading-snug">
                {copy.headerSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {/* Font Zoom Out / Reset / Zoom In Controls */}
            <div className="inline-flex items-center rounded-lg border border-white/25 bg-white/10 overflow-hidden">
              <button
                type="button"
                onClick={() => updateZoom(zoomScale - 0.1)}
                disabled={zoomScale <= 0.85}
                aria-label={copy.zoomOutLabel}
                title={copy.zoomOutLabel}
                className="w-7 h-8 sm:w-8 sm:h-8 inline-flex items-center justify-center text-[var(--zahed-ivory)] hover:bg-white/15 disabled:opacity-40 cursor-pointer transition-colors"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => updateZoom(1)}
                aria-label={copy.zoomResetLabel}
                title={copy.zoomResetLabel}
                className="px-1.5 h-8 text-[11px] font-bold text-[var(--zahed-gold)] hover:bg-white/15 inline-flex items-center justify-center tabular-nums cursor-pointer transition-colors"
              >
                {zoomScale === 1 ? '100%' : <RotateCcw className="w-3 h-3" />}
              </button>
              <button
                type="button"
                onClick={() => updateZoom(zoomScale + 0.1)}
                disabled={zoomScale >= 1.5}
                aria-label={copy.zoomInLabel}
                title={copy.zoomInLabel}
                className="w-7 h-8 sm:w-8 sm:h-8 inline-flex items-center justify-center text-[var(--zahed-ivory)] hover:bg-white/15 disabled:opacity-40 cursor-pointer transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Compact Icon-Only 9-Language Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-label={`${copy.switchLangLabel}: ${activeLocaleDef.nativeName}`}
                title={`${copy.switchLangLabel}: ${activeLocaleDef.nativeName}`}
                aria-expanded={langMenuOpen}
                className="w-8 h-8 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <Globe className="w-4 h-4 text-[var(--zahed-gold)]" />
              </button>

              {langMenuOpen && (
                <div className="absolute end-0 mt-1.5 w-48 max-h-72 overflow-y-auto rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xl py-1 z-30">
                  {SUPPORTED_LOCALES.map((loc) => {
                    const active = loc.code === locale;
                    return (
                      <button
                        key={loc.code}
                        type="button"
                        onClick={() => {
                          setLocale(loc.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          active
                            ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                            : 'hover:bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <span>{loc.flag}</span>
                          <span>{loc.nativeName}</span>
                        </span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3-Second Guarded Close Button */}
            <button
              type="button"
              onClick={handleClose}
              disabled={isLocked}
              aria-label={isLocked ? copy.waitLabel(lockSeconds) : copy.closeLabel}
              title={isLocked ? copy.waitLabel(lockSeconds) : copy.closeLabel}
              className={`w-8 h-8 rounded-lg inline-flex items-center justify-center font-bold text-xs tabular-nums transition-colors ${
                isLocked
                  ? 'bg-white/10 text-[var(--zahed-gold)] border border-[var(--zahed-gold)]/45 cursor-not-allowed'
                  : 'bg-white/15 hover:bg-white/25 text-[var(--zahed-ivory)] cursor-pointer'
              }`}
            >
              {isLocked ? <span>{lockSeconds}</span> : <X className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Full-Screen Scrollable Archival Letter Body */}
        <div
          ref={letterScrollRef}
          className="flex-1 overflow-y-auto zahed-scroll-contain px-4 py-5 sm:px-8 sm:py-7"
          style={{ fontSize: `${bodyFontPx}px` }}
        >
          <div className="max-w-3xl mx-auto space-y-6">
            {/* 1. Dedication to the Pure Soul of Father Mustafa Basuony */}
            <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-gold)]/8 p-4 sm:p-6 space-y-3.5">
              <div className="text-center space-y-1.5 border-b border-[var(--zahed-gold)]/35 pb-3">
                <h3
                  className="font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]"
                  style={{ fontSize: `${headingFontPx + 2}px` }}
                >
                  {copy.dedicationHeading}
                </h3>
                <p
                  className="font-editorial font-semibold text-[var(--text-primary)] leading-relaxed"
                  style={{ fontSize: `${bodyFontPx + 0.5}px` }}
                >
                  {copy.dedicationSubheading}
                </p>
              </div>

              <div className="space-y-3 leading-relaxed text-[var(--text-primary)]">
                {copy.dedicationParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="rounded-xl border border-[var(--zahed-gold)]/50 bg-[var(--bg-surface)]/85 px-4 py-3 text-center space-y-1.5">
                <p
                  className="font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-relaxed"
                  style={{ fontSize: `${bodyFontPx + 1}px` }}
                >
                  {copy.dedicationPrayer}
                </p>
                <p className="text-[var(--text-secondary)] italic">{copy.dedicationClosing}</p>
              </div>
            </section>

            {/* 2. Core Mission & Zuhd Pull Quote */}
            <section className="space-y-3.5">
              <h3
                className="font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-center"
                style={{ fontSize: `${headingFontPx + 2}px` }}
              >
                {copy.messageSectionTitle}
              </h3>

              <div className="py-3 px-4 rounded-xl border-y border-[var(--zahed-gold)]/55 bg-[var(--zahed-gold)]/10 text-center">
                <p
                  className="font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-snug"
                  style={{ fontSize: `${quoteFontPx}px` }}
                >
                  {copy.quote}
                </p>
              </div>

              <div className="space-y-3 leading-relaxed text-[var(--text-primary)]">
                {copy.messageParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            <hr className="border-[var(--border-hairline)]" />

            {/* 3. Addressed Sections: Parents, Manhood, Women, Youth, Children */}
            <div className="space-y-5">
              {[
                { heading: copy.parentsHeading, paragraphs: copy.parentsParagraphs, framed: false },
                { heading: copy.manhoodHeading, paragraphs: copy.manhoodParagraphs, framed: true },
                { heading: copy.womenHeading, paragraphs: copy.womenParagraphs, framed: false },
                { heading: copy.youthHeading, paragraphs: copy.youthParagraphs, framed: true },
                { heading: copy.childrenHeading, paragraphs: copy.childrenParagraphs, framed: false },
              ].map((sec, sIdx) => (
                <section
                  key={sIdx}
                  className={
                    sec.framed
                      ? 'rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/75 p-4 sm:p-5 space-y-2.5'
                      : 'space-y-2.5 px-1'
                  }
                >
                  <h3
                    className="font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]"
                    style={{ fontSize: `${headingFontPx}px` }}
                  >
                    {sec.heading}
                  </h3>
                  <div className="space-y-2.5 leading-relaxed text-[var(--text-secondary)]">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <hr className="border-[var(--border-hairline)]" />

            {/* 4. Shared Responsibility */}
            <section className="space-y-2.5 px-1">
              <h3
                className="font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]"
                style={{ fontSize: `${headingFontPx}px` }}
              >
                {copy.sharedHeading}
              </h3>
              <div className="space-y-2.5 leading-relaxed text-[var(--text-primary)]">
                {copy.sharedParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>

            {/* 5. Testament, Love & Final Prayer */}
            <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-gold)]/10 p-4 sm:p-6 space-y-3.5">
              <h3
                className="font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]"
                style={{ fontSize: `${headingFontPx + 1}px` }}
              >
                {copy.willHeading}
              </h3>
              <div className="space-y-2.5 leading-relaxed text-[var(--text-primary)]">
                {copy.willParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="rounded-xl border border-[var(--zahed-gold)]/45 bg-[var(--bg-surface)]/85 p-3.5 text-center">
                <p className="font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] leading-relaxed">
                  {copy.finalPrayer}
                </p>
              </div>
            </section>

            {/* 6. Closing Love & Handwritten Calligraphic Signature */}
            <div className="pt-2 pb-3 text-center space-y-1.5">
              <p
                className="font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]"
                style={{ fontSize: `${headingFontPx}px` }}
              >
                {copy.closingLove}
              </p>
              <div className="inline-flex flex-col items-center">
                <span
                  className={`${
                    isAr
                      ? 'font-signature-ar text-3xl sm:text-4xl'
                      : 'font-signature-latin text-3xl sm:text-4xl'
                  } text-[var(--text-primary)] leading-snug`}
                >
                  {copy.signatureMain}
                </span>
                <span
                  className={`${
                    isAr
                      ? 'font-signature-ar text-base sm:text-lg'
                      : 'font-signature-latin text-lg sm:text-xl'
                  } text-[var(--accent-secondary)] dark:text-[var(--zahed-gold)]`}
                >
                  {copy.signatureBracket}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Footer: Enter the Encyclopedia (Unlocked after 3 seconds) */}
        <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/90 flex items-center justify-center shrink-0">
          <button
            type="button"
            onClick={handleClose}
            disabled={isLocked}
            className={`w-full sm:w-auto min-w-[230px] min-h-[42px] px-6 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs tabular-nums ${
              isLocked
                ? 'bg-[var(--zahed-petrol)]/50 text-[var(--zahed-ivory)]/80 cursor-not-allowed'
                : 'bg-[var(--zahed-petrol)] hover:bg-[var(--zahed-petrol-hover)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] cursor-pointer'
            }`}
          >
            <span>{isLocked ? copy.waitLabel(lockSeconds) : copy.enterBtn}</span>
            {!isLocked && <EnterArrow className="w-4 h-4 shrink-0" />}
          </button>
        </div>
      </div>
    </div>
  );
};
