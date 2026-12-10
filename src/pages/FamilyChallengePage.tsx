import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  Download,
  Plus,
  RotateCcw,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QuickShareButtons } from '../components/common/QuickShareControls';
import { getHijriDateInfo } from '../lib/hijriCalendarService';
import { playBeadTick, playCompletionChime } from '../lib/worshipAudioEngine';

interface FamilyQuizQuestion {
  id: string;
  weekIndex: number;
  promptAr: string;
  promptEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  noteAr: string;
  noteEn: string;
}

interface FamilyGoalItem {
  id: string;
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
}

interface StoredFamilyChallenge {
  familyName: string;
  members: string[];
  weekKey: string;
  completedGoals: string[];
  answeredQuiz: Record<string, number>;
}

const WEEKLY_THEMES = [
  { ar: 'الأسبوع الأول · نور القرآن والسور', en: 'Week 1 · Light of the Quran' },
  { ar: 'الأسبوع الثاني · السيرة والأخلاق النبوية', en: 'Week 2 · Prophetic Seerah & Character' },
  { ar: 'الأسبوع الثالث · قصص الأنبياء والحكمة', en: 'Week 3 · Stories of the Prophets' },
  { ar: 'الأسبوع الرابع · أعلام وحضارة الإسلام', en: 'Week 4 · Islamic Heritage & Scholars' },
];

const FAMILY_QUIZ_BANK: FamilyQuizQuestion[] = [
  // Week 0
  {
    id: 'w0_q1',
    weekIndex: 0,
    promptAr: 'ما السورة التي تُعرف بـ «قلب القرآن»؟',
    promptEn: 'Which Surah is famously known as the “Heart of the Quran”?',
    optionsAr: ['سورة يس', 'سورة الرحمن', 'سورة الملك', 'سورة الكهف'],
    optionsEn: ['Surah Yasin', 'Surah Ar-Rahman', 'Surah Al-Mulk', 'Surah Al-Kahf'],
    correctIndex: 0,
    noteAr: 'سورة يس مكية وعدد آياتها ٨٣ آية، وتتناول دلائل التوحيد والبعث والرسالة.',
    noteEn: 'Surah Yasin is a Makkan Surah of 83 verses highlighting monotheism, mercy, and resurrection.',
  },
  {
    id: 'w0_q2',
    weekIndex: 0,
    promptAr: 'ما السورة التي يُستحب قراءتها كل يوم جمعة فتُضيء لصاحبها ما بين الجمعتين؟',
    promptEn: 'Which Surah is Sunnah to recite every Friday as a light between two Fridays?',
    optionsAr: ['سورة مريم', 'سورة الكهف', 'سورة لقمان', 'سورة الواقعة'],
    optionsEn: ['Surah Maryam', 'Surah Al-Kahf', 'Surah Luqman', 'Surah Al-Waqi’ah'],
    correctIndex: 1,
    noteAr: 'قراءة سورة الكهف يوم الجمعة سنة ثابتة، وتجمع أربع قصص عظيمة في الفتن والنجاة منها.',
    noteEn: 'Reciting Surah Al-Kahf on Friday is an established Sunnah filled with timeless guidance.',
  },
  {
    id: 'w0_q3',
    weekIndex: 0,
    promptAr: 'ما أعظم آية في كتاب الله تعالى كما أخبر النبي ﷺ؟',
    promptEn: 'Which verse did the Prophet ﷺ identify as the greatest Ayah in the Quran?',
    optionsAr: ['آية الدين', 'آية الكرسي', 'خواتيم البقرة', 'أول سورة الفاتحة'],
    optionsEn: ['Ayah of Debt', 'Ayat al-Kursi', 'Ending of Al-Baqarah', 'First Ayah of Al-Fatihah'],
    correctIndex: 1,
    noteAr: 'آية الكرسي (البقرة: ٢٥٥) تضم أعظم صفات الله تعالى في التوحيد والقيومية.',
    noteEn: 'Ayat al-Kursi (Al-Baqarah 2:255) affirms Allah’s majesty, knowledge, and sovereignty.',
  },
  {
    id: 'w0_q4',
    weekIndex: 0,
    promptAr: 'كم عدد سور القرآن الكريم؟',
    promptEn: 'How many Surahs are in the Noble Quran?',
    optionsAr: ['١١٠ سورة', '١١٢ سورة', '١١٤ سورة', '١٢٠ سورة'],
    optionsEn: ['110 Surahs', '112 Surahs', '114 Surahs', '120 Surahs'],
    correctIndex: 2,
    noteAr: 'يضم المصحف الشريف ١١٤ سورة مرتّبة في ٣٠ جزءاً، أولها الفاتحة وآخرها الناس.',
    noteEn: 'The Noble Quran contains 114 Surahs organized across 30 Juz, from Al-Fatihah to An-Nas.',
  },
  // Week 1
  {
    id: 'w1_q1',
    weekIndex: 1,
    promptAr: 'بماذا كان يُلقّب النبي محمد ﷺ في مكة قبل البعثة؟',
    promptEn: 'What title was Prophet Muhammad ﷺ known by in Makkah before Prophethood?',
    optionsAr: ['الصادق الأمين', 'خطيب العرب', 'سيد القوافل', 'الشاعر الحكيم'],
    optionsEn: ['The Truthful & Trustworthy', 'Orator of Arabia', 'Leader of Caravans', 'The Wise Poet'],
    correctIndex: 0,
    noteAr: 'اشتهر ﷺ بالصدق والأمانة حتى كان أهل مكة يودعون عنده أماناتهم.',
    noteEn: 'He ﷺ was universally trusted as Al-Sadiq Al-Amin even before Revelation.',
  },
  {
    id: 'w1_q2',
    weekIndex: 1,
    promptAr: 'من هو الصحابي الذي رافق النبي ﷺ في الهجرة إلى المدينة المنورة؟',
    promptEn: 'Which companion accompanied the Prophet ﷺ during the Hijrah to Madinah?',
    optionsAr: ['عمر بن الخطاب رضي الله عنه', 'أبو بكر الصديق رضي الله عنه', 'عثمان بن عفان رضي الله عنه', 'علي بن أبي طالب رضي الله عنه'],
    optionsEn: ['Umar ibn al-Khattab', 'Abu Bakr as-Siddiq', 'Uthman ibn Affan', 'Ali ibn Abi Talib'],
    correctIndex: 1,
    noteAr: 'رافقه أبو بكر الصديق رضي الله عنه في غار ثور، وذكره القرآن بقوله: ثاني اثنين إذ هما في الغار.',
    noteEn: 'Abu Bakr as-Siddiq (RA) accompanied him in the Cave of Thawr.',
  },
  {
    id: 'w1_q3',
    weekIndex: 1,
    promptAr: 'ما أول عمل قام به النبي ﷺ عند وصوله إلى قباء ثم المدينة؟',
    promptEn: 'What was the very first institution the Prophet ﷺ built upon arriving in Madinah?',
    optionsAr: ['بناء المسجد', 'بناء السوق', 'حفر الخندق', 'كتابة الشعر'],
    optionsEn: ['Building the Mosque', 'Building the Market', 'Digging the Trench', 'Compiling Poetry'],
    correctIndex: 0,
    noteAr: 'بنى مسجد قباء ثم المسجد النبوي ليكون مركزاً للعبادة والتعلّم والتآخي.',
    noteEn: 'He built Masjid Quba and then the Prophet’s Mosque as a heart of worship and learning.',
  },
  {
    id: 'w1_q4',
    weekIndex: 1,
    promptAr: 'قال ﷺ: «تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ ...» — ما تكملة الحديث؟',
    promptEn: 'The Prophet ﷺ said: “Your smile in the face of your brother is ...”?',
    optionsAr: ['هدية', 'صدقة', 'أمانة', 'وصية'],
    optionsEn: ['A gift', 'Charity (Sadaqah)', 'A trust', 'A duty'],
    correctIndex: 1,
    noteAr: 'جعل الإسلام حسن الخلق وبشاشة الوجه عبادة وصدقة يؤجر عليها المسلم كل يوم.',
    noteEn: 'Islam honors warmth and kindness as daily acts of charity.',
  },
  // Week 2
  {
    id: 'w2_q1',
    weekIndex: 2,
    promptAr: 'من هو النبي الذي بنى الكعبة المشرفة بمساعدة ابنه إسماعيل عليهما السلام؟',
    promptEn: 'Which Prophet raised the foundations of the Kaabah with his son Ismail (AS)?',
    optionsAr: ['سيدنا نوح عليه السلام', 'سيدنا إبراهيم عليه السلام', 'سيدنا موسى عليه السلام', 'سيدنا داود عليه السلام'],
    optionsEn: ['Prophet Nuh (AS)', 'Prophet Ibrahim (AS)', 'Prophet Musa (AS)', 'Prophet Dawud (AS)'],
    correctIndex: 1,
    noteAr: 'رفع سيدنا إبراهيم وإسماعيل قواعد البيت ودعوا الله بالقبول والبركة لذريتهما.',
    noteEn: 'Prophets Ibrahim and Ismail (AS) raised the Kaabah and prayed for lasting peace and guidance.',
  },
  {
    id: 'w2_q2',
    weekIndex: 2,
    promptAr: 'من النبي الذي عُرف بجمال صبره وتأويل الرؤى وأصبح عزيزاً في مصر؟',
    promptEn: 'Which Prophet was known for noble patience, dream interpretation, and stewardship in Egypt?',
    optionsAr: ['سيدنا يوسف عليه السلام', 'سيدنا هود عليه السلام', 'سيدنا يونس عليه السلام', 'سيدنا شعيب عليه السلام'],
    optionsEn: ['Prophet Yusuf (AS)', 'Prophet Hud (AS)', 'Prophet Yunus (AS)', 'Prophet Shu’ayb (AS)'],
    correctIndex: 0,
    noteAr: 'سورة يوسف من أحسن القصص، وتعلّم الأسرة العفو وحسن الظن بالله عند الشدائد.',
    noteEn: 'Surah Yusuf teaches families patience, forgiveness, and steadfast trust in Allah.',
  },
  {
    id: 'w2_q3',
    weekIndex: 2,
    promptAr: 'من النبي الذي سخّر الله له الريح وعلّمه منطق الطير؟',
    promptEn: 'Which Prophet was taught the speech of birds and granted command over the wind?',
    optionsAr: ['سيدنا زكريا عليه السلام', 'سيدنا سليمان عليه السلام', 'سيدنا أيوب عليه السلام', 'سيدنا صالح عليه السلام'],
    optionsEn: ['Prophet Zakariyya (AS)', 'Prophet Sulayman (AS)', 'Prophet Ayyub (AS)', 'Prophet Salih (AS)'],
    correctIndex: 1,
    noteAr: 'ومع هذا الملك العظيم كان سيدنا سليمان شاكراً متواضعاً يتبسم من قول النملة.',
    noteEn: 'Despite his vast kingdom, Prophet Sulayman (AS) remained deeply grateful and humble.',
  },
  {
    id: 'w2_q4',
    weekIndex: 2,
    promptAr: 'ما الدعاء المشهور الذي دعا به سيدنا يونس عليه السلام في بطن الحوت؟',
    promptEn: 'What famous supplication did Prophet Yunus (AS) recite in distress?',
    optionsAr: [
      'لا إله إلا أنت سبحانك إني كنت من الظالمين',
      'رب زدني علماً',
      'رب اشرح لي صدري',
      'رب هب لي حكماً',
    ],
    optionsEn: [
      'None has the right to be worshipped but You, Glory be to You, indeed I was among the wrongdoers',
      'My Lord, increase me in knowledge',
      'My Lord, expand my chest for me',
      'My Lord, grant me wisdom',
    ],
    correctIndex: 0,
    noteAr: 'دعاء ذي النون من أعظم أسباب تفريج الكربات واللجوء الصادق إلى الله.',
    noteEn: 'The supplication of Prophet Yunus (AS) is cherished for seeking relief in hardship.',
  },
  // Week 3
  {
    id: 'w3_q1',
    weekIndex: 3,
    promptAr: 'من العالم المسلم الذي أسّس علم البصريات والمنهج العلمي التجريبي الحديث؟',
    promptEn: 'Which Muslim scientist pioneered optics and the modern experimental method?',
    optionsAr: ['الحسن بن الهيثم', 'ابن بطوطة', 'سيبويه', 'الإدريسي'],
    optionsEn: ['Ibn al-Haytham', 'Ibn Battuta', 'Sibawayh', 'Al-Idrisi'],
    correctIndex: 0,
    noteAr: 'أثبت ابن الهيثم في كتاب «المناظر» أن الرؤية تحدث بدخول الضوء إلى العين.',
    noteEn: 'In his Book of Optics, Ibn al-Haytham proved how light enters the eye to produce vision.',
  },
  {
    id: 'w3_q2',
    weekIndex: 3,
    promptAr: 'من مؤسس علم الجبر الذي أُخذت منه كلمة «الخوارزميات» (Algorithms)؟',
    promptEn: 'Which Muslim mathematician founded Algebra and inspired the word “Algorithm”?',
    optionsAr: ['الخوارزمي', 'ابن سينا', 'الرازي', 'الفارابي'],
    optionsEn: ['Al-Khwarizmi', 'Ibn Sina', 'Al-Razi', 'Al-Farabi'],
    correctIndex: 0,
    noteAr: 'محمد بن موسى الخوارزمي ألّف كتاب «الجبر والمقابلة» في بيت الحكمة ببغداد.',
    noteEn: 'Muhammad ibn Musa al-Khwarizmi authored the foundational treatise on Algebra.',
  },
  {
    id: 'w3_q3',
    weekIndex: 3,
    promptAr: 'ما أقدم جامعة لا تزال تعمل في العالم والتي أسستها السيدة فاطمة الفهرية؟',
    promptEn: 'What is the oldest continually operating university founded by Fatima al-Fihri?',
    optionsAr: ['جامعة القرويين بفاس', 'مدرسة قرطبة', 'مرصد سمرقند', 'مكتبة الإسكندرية'],
    optionsEn: ['University of al-Qarawiyyin (Fez)', 'School of Cordoba', 'Samarkand Observatory', 'Library of Alexandria'],
    correctIndex: 0,
    noteAr: 'أُسست جامعة القرويين في فاس بالمغرب عام ٨٥٩م وكانت منارة للعلماء من الشرق والغرب.',
    noteEn: 'Founded in Fez in 859 CE, al-Qarawiyyin became a beacon of scholarship worldwide.',
  },
  {
    id: 'w3_q4',
    weekIndex: 3,
    promptAr: 'من إمام أهل الحديث صاحب كتاب «الجامع الصحيح» أصحّ كتب السنة النبوية؟',
    promptEn: 'Who authored the most authentic collection of Prophetic Hadith, Sahih al-Bukhari?',
    optionsAr: ['الإمام البخاري رحمه الله', 'الإمام الشافعي رحمه الله', 'الإمام السيوطي رحمه الله', 'الإمام الطبري رحمه الله'],
    optionsEn: ['Imam al-Bukhari', 'Imam al-Shafi’i', 'Imam al-Suyuti', 'Imam al-Tabari'],
    correctIndex: 0,
    noteAr: 'أمضى الإمام البخاري ١٦ عاماً في جمع وتدقيق أحاديث صحيحه بمنهجية علمية فريدة.',
    noteEn: 'Imam al-Bukhari spent 16 years meticulously verifying each narration in his Sahih.',
  },
];

const WEEKLY_FAMILY_GOALS: FamilyGoalItem[] = [
  {
    id: 'goal_kahf',
    titleAr: 'سورة الكهف يوم الجمعة',
    titleEn: 'Friday Surah Al-Kahf',
    detailAr: 'قراءة أو استماع سورة الكهف جماعياً أو فردياً يوم الجمعة.',
    detailEn: 'Read or listen to Surah Al-Kahf together on Friday.',
  },
  {
    id: 'goal_khatmah',
    titleAr: 'ورد التلاوة العائلي (حزبان هذا الأسبوع)',
    titleEn: 'Family Quran Reading (2 Hizbs)',
    detailAr: 'توزيع صفحات الورد الأسبوعي بين أفراد الأسرة ومناقشة معنى آية واحدة.',
    detailEn: 'Share weekly Quran pages across family members and discuss one verse.',
  },
  {
    id: 'goal_adhkar',
    titleAr: 'جلسة أذكار ودعاء جماعية',
    titleEn: 'Shared Remembrance & Dua',
    detailAr: 'تخصيص ٥ دقائق هادئة للدعاء للوالدين والأبناء والبركة في البيت.',
    detailEn: 'Spend 5 peaceful minutes making dua together for the home and loved ones.',
  },
  {
    id: 'goal_story',
    titleAr: 'قصة نبي أو قدوة لصغار البيت',
    titleEn: 'Prophet Story Night',
    detailAr: 'حكاية قصة قصيرة من «براعم الزاهد» ومناقشة العبرة المستفادة منها.',
    detailEn: 'Share a Prophet story from Al-Zahid Buds and talk about its lesson.',
  },
  {
    id: 'goal_sadaqah',
    titleAr: 'صدقة وجبر خاطر الأسبوع',
    titleEn: 'Weekly Act of Charity',
    detailAr: 'مساهمة بسيطة يشارك فيها الأولاد لتعلّم قيمة العطاء والرحمة.',
    detailEn: 'A small act of giving involving the children to nurture generosity.',
  },
  {
    id: 'goal_silah',
    titleAr: 'صلة رحم أو اتصال بالأقارب',
    titleEn: 'Family Ties & Kindness',
    detailAr: 'اتصال دافئ بالجدّين أو الأقارب وإدخال السرور على قلوبهم.',
    detailEn: 'A warm call or visit to grandparents or extended family.',
  },
];

const STORAGE_KEY = 'zahed_family_challenge_v1';

function getCurrentWeekKey(): string {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diffDays = Math.floor((now.getTime() - start.getTime()) / (24 * 60 * 60 * 1000));
  const weekNum = Math.floor(diffDays / 7) + 1;
  return `${now.getFullYear()}-W${weekNum}`;
}

function getDefaultWeekIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diffDays = Math.floor((now.getTime() - start.getTime()) / (24 * 60 * 60 * 1000));
  return Math.floor(diffDays / 7) % WEEKLY_THEMES.length;
}

function loadFamilyState(): StoredFamilyChallenge {
  const weekKey = getCurrentWeekKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredFamilyChallenge>;
      const sameWeek = parsed.weekKey === weekKey;
      return {
        familyName: parsed.familyName || '',
        members: Array.isArray(parsed.members) ? parsed.members : [],
        weekKey,
        completedGoals: sameWeek && Array.isArray(parsed.completedGoals) ? parsed.completedGoals : [],
        answeredQuiz: sameWeek && parsed.answeredQuiz ? parsed.answeredQuiz : {},
      };
    }
  } catch {
    // ignore
  }
  return {
    familyName: '',
    members: [],
    weekKey,
    completedGoals: [],
    answeredQuiz: {},
  };
}

function saveFamilyState(state: StoredFamilyChallenge): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

function downloadFamilyCertificatePng(opts: {
  isAr: boolean;
  familyName: string;
  members: string[];
  quizCorrect: number;
  quizTotal: number;
  goalsDone: number;
  goalsTotal: number;
  weekTheme: string;
  hijriDate: string;
}) {
  const W = 1240;
  const H = 880;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Archival parchment background
  ctx.fillStyle = '#f8f4ec';
  ctx.fillRect(0, 0, W, H);

  // Outer Petrol frame
  ctx.strokeStyle = '#0d2f3b';
  ctx.lineWidth = 14;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  // Inner Gold hairline frame
  ctx.strokeStyle = '#b6924a';
  ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  // Top header ribbon
  ctx.fillStyle = '#0d2f3b';
  ctx.fillRect(48, 48, W - 96, 118);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#d9b978';
  ctx.font = '600 22px "IBM Plex Sans Arabic", "Amiri", sans-serif';
  ctx.fillText(
    opts.isAr ? 'موسوعة الزاهد للمعرفة الإسلامية · حلقة الأسرة الأسبوعية' : 'Al-Zahid Islamic Knowledge Encyclopedia · Weekly Family Circle',
    W / 2,
    92
  );

  ctx.fillStyle = '#faf7f0';
  ctx.font = '700 40px "Amiri", "IBM Plex Sans Arabic", serif';
  ctx.fillText(
    opts.isAr ? 'شهادة تقدير للأسرة المتميّزة' : 'Family Excellence Certificate',
    W / 2,
    144
  );

  // Body presentation
  ctx.fillStyle = '#5c6669';
  ctx.font = '500 24px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText(
    opts.isAr ? 'تُمنح هذه الشهادة بكل فخر واعتزاز إلى' : 'Proudly presented to',
    W / 2,
    245
  );

  const displayName = opts.familyName.trim()
    ? opts.isAr
      ? `أسرة ${opts.familyName.trim()}`
      : `The ${opts.familyName.trim()} Family`
    : opts.isAr
      ? 'الأسرة الكريمة'
      : 'Our Blessed Family';

  ctx.fillStyle = '#0d2f3b';
  ctx.font = '700 54px "Amiri", serif';
  ctx.fillText(displayName, W / 2, 322);

  // Gold horizontal rule
  ctx.strokeStyle = '#b6924a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 220, 352);
  ctx.lineTo(W / 2 + 220, 352);
  ctx.stroke();

  // Participating members
  if (opts.members.length > 0) {
    ctx.fillStyle = '#334145';
    ctx.font = '600 24px "IBM Plex Sans Arabic", sans-serif';
    const joined = opts.members.join('  ·  ');
    ctx.fillText(
      opts.isAr ? `المشاركون: ${joined}` : `Participants: ${joined}`,
      W / 2,
      405
    );
  }

  // Theme & Achievement Summary
  ctx.fillStyle = '#475559';
  ctx.font = '500 24px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText(opts.weekTheme, W / 2, 472);

  // Two clean metric blocks
  const drawStatBox = (cx: number, label: string, val: string) => {
    const bw = 340;
    const bh = 116;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - bw / 2, 515, bw, bh);
    ctx.strokeStyle = 'rgba(13, 47, 59, 0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - bw / 2, 515, bw, bh);

    ctx.fillStyle = '#64748b';
    ctx.font = '600 20px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText(label, cx, 555);

    ctx.fillStyle = '#0d2f3b';
    ctx.font = '700 36px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText(val, cx, 606);
  };

  drawStatBox(
    W / 2 - 200,
    opts.isAr ? 'نتيجة المسابقة الأسبوعية' : 'Weekly Quiz Score',
    `${opts.quizCorrect} / ${opts.quizTotal}`
  );
  drawStatBox(
    W / 2 + 200,
    opts.isAr ? 'أوراد وعبادات الأسرة' : 'Family Goals Completed',
    `${opts.goalsDone} / ${opts.goalsTotal}`
  );

  // Footer
  ctx.fillStyle = '#5c6669';
  ctx.font = '500 20px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText(
    opts.isAr
      ? `بارك الله في بيتكم وجمعكم دوماً على القرآن والعلم النافع · ${opts.hijriDate}`
      : `May Allah bless your home with faith, love, and beneficial knowledge · ${opts.hijriDate}`,
    W / 2,
    725
  );

  ctx.fillStyle = '#0d2f3b';
  ctx.font = '700 22px "Amiri", serif';
  ctx.fillText(opts.isAr ? 'منصة الزاهد — Al-Zahid' : 'Al-Zahid Islamic Platform', W / 2, 785);

  const link = document.createElement('a');
  link.download = `al-zahid-family-certificate.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export const FamilyChallengePage: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [state, setState] = useState<StoredFamilyChallenge>(() => loadFamilyState());
  const [newMember, setNewMember] = useState('');
  const [activeTab, setActiveTab] = useState<'quiz' | 'goals'>('quiz');
  const [weekIdx, setWeekIdx] = useState<number>(() => getDefaultWeekIndex());

  const weekQuestions = useMemo(
    () => FAMILY_QUIZ_BANK.filter((q) => q.weekIndex === weekIdx),
    [weekIdx]
  );

  const updateState = (updater: (prev: StoredFamilyChallenge) => StoredFamilyChallenge) => {
    setState((prev) => {
      const next = updater(prev);
      saveFamilyState(next);
      return next;
    });
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newMember.trim();
    if (!cleaned || state.members.length >= 8) return;
    if (state.members.includes(cleaned)) {
      setNewMember('');
      return;
    }
    updateState((prev) => ({ ...prev, members: [...prev.members, cleaned] }));
    setNewMember('');
  };

  const handleRemoveMember = (name: string) => {
    updateState((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m !== name),
    }));
  };

  const handleAnswerQuestion = (q: FamilyQuizQuestion, optionIdx: number) => {
    if (state.answeredQuiz[q.id] !== undefined) return;
    updateState((prev) => ({
      ...prev,
      answeredQuiz: { ...prev.answeredQuiz, [q.id]: optionIdx },
    }));
    if (optionIdx === q.correctIndex) {
      playCompletionChime();
    } else {
      playBeadTick();
    }
  };

  const handleToggleGoal = (goalId: string) => {
    const exists = state.completedGoals.includes(goalId);
    updateState((prev) => ({
      ...prev,
      completedGoals: exists
        ? prev.completedGoals.filter((id) => id !== goalId)
        : [...prev.completedGoals, goalId],
    }));
    if (!exists) playBeadTick();
  };

  const handleResetWeekQuiz = () => {
    updateState((prev) => {
      const nextQuiz = { ...prev.answeredQuiz };
      for (const q of weekQuestions) delete nextQuiz[q.id];
      return { ...prev, answeredQuiz: nextQuiz };
    });
  };

  const quizAnsweredCount = weekQuestions.filter((q) => state.answeredQuiz[q.id] !== undefined).length;
  const quizCorrectCount = weekQuestions.filter(
    (q) => state.answeredQuiz[q.id] === q.correctIndex
  ).length;
  const goalsDoneCount = state.completedGoals.length;
  const hijri = getHijriDateInfo(new Date());
  const currentTheme = WEEKLY_THEMES[weekIdx] || WEEKLY_THEMES[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      {/* Editorial Header */}
      <header className="border-b border-[var(--border-hairline)] pb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>{isAr ? 'الأسرة وبراعم الزاهد' : 'Family & Buds'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? currentTheme.ar : currentTheme.en}</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {isAr ? 'تحدّي الأسرة الأسبوعي' : 'Weekly Family Challenge'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {isAr
              ? 'حلقة أسبوعية دافئة تجمع الوالدين والأولاد حول مسابقة معرفية موثّقة وورد عائلي مشترك، مع شهادة تقدير باسم الأسرة جاهزة للطباعة والمشاركة.'
              : 'A warm weekly gathering bringing parents and children together for a verified quiz, shared worship goals, and a printable Family Certificate.'}
          </p>
        </div>

        <QuickShareButtons
          route={{ view: 'family_challenge' }}
          title={isAr ? 'تحدّي الأسرة الأسبوعي — موسوعة الزاهد' : 'Weekly Family Challenge — Al-Zahid'}
          description={
            isAr
              ? 'مسابقة أسبوعية وورد قرآني عائلي مع شهادة تقدير باسم الأسرة.'
              : 'Weekly family quiz, shared Quran goals, and printable certificate.'
          }
          isAr={isAr}
          variant="bar"
        />
      </header>

      {/* Quiet Family Roster Bar */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <Users className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>{isAr ? 'بيانات الأسرة للشهادة' : 'Family Profile for Certificate'}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] tabular-nums">
            <span>
              {isAr ? 'المسابقة:' : 'Quiz:'}{' '}
              <strong className="text-[var(--text-primary)]">
                {quizCorrectCount}/{weekQuestions.length}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr ? 'الورد الأسبوعي:' : 'Goals:'}{' '}
              <strong className="text-[var(--text-primary)]">
                {goalsDoneCount}/{WEEKLY_FAMILY_GOALS.length}
              </strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            value={state.familyName}
            onChange={(e) => updateState((prev) => ({ ...prev, familyName: e.target.value }))}
            placeholder={isAr ? 'اسم الأسرة (مثال: آل عبد الرحمن)' : 'Family name (e.g., Al-Rahman)'}
            className="min-h-[42px] px-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
          />

          <form onSubmit={handleAddMember} className="flex items-center gap-2">
            <input
              type="text"
              value={newMember}
              onChange={(e) => setNewMember(e.target.value)}
              placeholder={isAr ? 'أضف اسم فرد من الأسرة…' : 'Add family member name…'}
              className="flex-1 min-h-[42px] px-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
            />
            <button
              type="submit"
              className="min-h-[42px] px-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-sm font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>{isAr ? 'إضافة' : 'Add'}</span>
            </button>
          </form>
        </div>

        {state.members.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-[var(--text-secondary)]">
            {state.members.map((m) => (
              <span key={m} className="inline-flex items-center gap-1.5">
                <span className="font-semibold text-[var(--text-primary)]">{m}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveMember(m)}
                  aria-label={isAr ? `حذف ${m}` : `Remove ${m}`}
                  className="text-[var(--text-muted)] hover:text-rose-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Clean Segmented Tabs + Week Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'quiz'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isAr ? 'مسابقة الأسرة الأسبوعية' : 'Weekly Family Quiz'}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('goals')}
            className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'goals'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isAr ? 'ورد وختمة الأسرة' : 'Family Worship Goals'}
          </button>
        </div>

        {activeTab === 'quiz' && (
          <div className="flex items-center gap-2">
            <select
              aria-label={isAr ? 'اختر محور الأسبوع' : 'Select Week Theme'}
              value={weekIdx}
              onChange={(e) => setWeekIdx(Number(e.target.value))}
              className="min-h-[40px] px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-gold)]"
            >
              {WEEKLY_THEMES.map((th, idx) => (
                <option key={th.ar} value={idx}>
                  {isAr ? th.ar : th.en}
                </option>
              ))}
            </select>

            {quizAnsweredCount > 0 && (
              <button
                type="button"
                onClick={handleResetWeekQuiz}
                className="min-h-[40px] px-3 rounded-lg border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'إعادة' : 'Reset'}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tab 1: Weekly Family Quiz */}
      {activeTab === 'quiz' && (
        <section className="space-y-4">
          {weekQuestions.map((q, qIndex) => {
            const chosen = state.answeredQuiz[q.id];
            const isAnswered = chosen !== undefined;
            const opts = isAr ? q.optionsAr : q.optionsEn;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4"
              >
                <div className="space-y-1">
                  <div className="text-xs text-[var(--text-muted)] tabular-nums">
                    {isAr ? `السؤال ${qIndex + 1} من ${weekQuestions.length}` : `Question ${qIndex + 1} of ${weekQuestions.length}`}
                  </div>
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {isAr ? q.promptAr : q.promptEn}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {opts.map((opt, idx) => {
                    const isCorrect = idx === q.correctIndex;
                    const isPicked = chosen === idx;
                    let styleClass =
                      'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]';
                    if (isAnswered) {
                      if (isCorrect) {
                        styleClass =
                          'border-emerald-600/50 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200 font-semibold';
                      } else if (isPicked) {
                        styleClass =
                          'border-rose-500/50 bg-rose-500/10 text-rose-800 dark:text-rose-200';
                      } else {
                        styleClass =
                          'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/40 text-[var(--text-muted)]';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleAnswerQuestion(q, idx)}
                        className={`min-h-[44px] px-4 py-2.5 rounded-xl border text-start text-sm transition-colors cursor-pointer disabled:cursor-default flex items-center justify-between gap-2 ${styleClass}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isCorrect && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] pt-2 border-t border-[var(--border-hairline)] leading-relaxed">
                    {isAr ? q.noteAr : q.noteEn}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Tab 2: Family Weekly Worship Goals */}
      {activeTab === 'goals' && (
        <section className="divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
          {WEEKLY_FAMILY_GOALS.map((goal) => {
            const done = state.completedGoals.includes(goal.id);
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => handleToggleGoal(goal.id)}
                className="w-full text-start p-5 hover:bg-[var(--bg-canvas)]/50 transition-colors cursor-pointer flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div
                    className={`text-sm sm:text-base font-bold ${
                      done
                        ? 'text-[var(--text-muted)] line-through'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {isAr ? goal.titleAr : goal.titleEn}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {isAr ? goal.detailAr : goal.detailEn}
                  </p>
                </div>

                <div
                  className={`w-7 h-7 rounded-lg border shrink-0 flex items-center justify-center transition-colors ${
                    done
                      ? 'bg-[var(--zahed-petrol)] border-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:border-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  {done && <Check className="w-4 h-4" />}
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* Family Certificate Export Strip */}
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-xl">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <Award className="w-4 h-4 text-[var(--accent-secondary)]" />
            <span>{isAr ? 'شهادة تقدير الأسرة الأسبوعية' : 'Weekly Family Certificate'}</span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {isAr
              ? 'حمّل شهادة تقدير عالية الدقة باسم الأسرة والمشاركين ونتيجة هذا الأسبوع لحفظها أو مشاركتها في مجموعة العائلة.'
              : 'Download a crisp high-resolution certificate featuring your family name, participants, and this week’s achievements.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              downloadFamilyCertificatePng({
                isAr,
                familyName: state.familyName,
                members: state.members,
                quizCorrect: quizCorrectCount,
                quizTotal: weekQuestions.length,
                goalsDone: goalsDoneCount,
                goalsTotal: WEEKLY_FAMILY_GOALS.length,
                weekTheme: isAr ? currentTheme.ar : currentTheme.en,
                hijriDate: isAr ? hijri.formattedAr : hijri.formattedEn,
              })
            }
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold inline-flex items-center gap-2 hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>{isAr ? 'تحميل شهادة الأسرة (PNG)' : 'Download Certificate (PNG)'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              navigate({ view: 'encyclopedia', slug: 'buds', branchId: 'yalla-nalab' })
            }
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            <span>{isAr ? 'ألعاب يلا نلعب' : 'Let’s Play Games'}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
