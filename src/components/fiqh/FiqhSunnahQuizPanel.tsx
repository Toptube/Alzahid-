import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NEW_FEATURES_LOCALES } from '../../i18n/newFeaturesLocales';

export const FIQH_QUIZ_STATS_KEY = 'zahed_fiqh_quiz_stats_v1';

export interface FiqhQuizStats {
  bestScore: number;
  totalAttempts: number;
  lastScore: number;
  lastTotal: number;
  updatedAt: string;
}

interface FiqhQuizQuestion {
  id: string;
  category: 'worship' | 'family_transactions';
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
  evidenceAr: string;
  evidenceEn: string;
}

const FIQH_QUIZ_QUESTIONS: FiqhQuizQuestion[] = [
  {
    id: 'q1-water',
    category: 'worship',
    questionAr: 'ما حكم الوضوء بماءٍ خالطه طاهرٌ يسير لم يسلبه اسم الماء المطلق؟',
    questionEn: 'What is the ruling on performing Wudu with water mixed with a small amount of a pure substance that did not remove its nature as pure water?',
    optionsAr: [
      'يجوز الوضوء به وهو طهور مطهّر',
      'لا يجوز الوضوء به مطلقاً',
      'يُتيمّم معه احتياطاً',
      'يُستخدم في غسل الثياب فقط',
    ],
    optionsEn: [
      'Permissible; it remains pure and purifying',
      'Completely impermissible for Wudu',
      'One must also perform Tayammum as precaution',
      'Only valid for washing clothes',
    ],
    correctIndex: 0,
    explanationAr:
      'الماء المطلق يبقى طهوراً مطهّراً ما دام محتفظاً بوصف الماء ولم تغلبه نجاسة أو طاهر يسلبه اسم الماء.',
    explanationEn:
      'Pure natural water remains purifying as long as it retains its nature as water and is not altered by impurity or overwhelmed by another substance.',
    evidenceAr: 'قوله تعالى: ﴿وَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً طَهُورًا﴾ [الفرقان: 48] — فقه السنّة: كتاب الطهارة.',
    evidenceEn: 'Quran 25:48: "And We sent down from the sky pure purifying water" — Fiqh al-Sunnah, Book of Purification.',
  },
  {
    id: 'q2-khuff',
    category: 'worship',
    questionAr: 'كم مدة المسح على الخفين أو الجوربين للمقيم وللمسافر بعد لبسهما على طهارة؟',
    questionEn: 'What is the duration for wiping over leather socks (Khuff) or thick socks for a resident and a traveler after wearing them in purity?',
    optionsAr: [
      'يوم وليلة للمقيم، وثلاثة أيام بلياليها للمسافر',
      'ثلاثة أيام للمقيم، وسبعة أيام للمسافر',
      'صلاة واحدة فقط للمقيم ويوم للمسافر',
      'ليس للمسح مدة محددة عند الجمهور',
    ],
    optionsEn: [
      '1 day & night for a resident; 3 days & nights for a traveler',
      '3 days for a resident; 7 days for a traveler',
      'One prayer for a resident; 1 day for a traveler',
      'No time limit according to the majority',
    ],
    correctIndex: 0,
    explanationAr:
      'وقّت النبي ﷺ المسح للمقيم يوماً وليلة (24 ساعة)، وللمسافر ثلاثة أيام بلياليها (72 ساعة) تبدأ من أول مسح بعد الحدث.',
    explanationEn:
      'The Prophet ﷺ set 1 day and night for the resident and 3 days and nights for the traveler, starting from the first wiping after breaking Wudu.',
    evidenceAr: 'حديث علي بن أبي طالب رضي الله عنه: «جعل رسول الله ﷺ ثلاثة أيام ولياليهن للمسافر ويوماً وليلة للمقيم» (رواه مسلم).',
    evidenceEn: 'Hadith of Ali (RA): "The Messenger of Allah ﷺ set three days and nights for the traveler and one day and night for the resident" (Sahih Muslim).',
  },
  {
    id: 'q3-sujud-sahw',
    category: 'worship',
    questionAr: 'مَن نسي التشهد الأول في الصلاة الرباعية وقام للركعة الثالثة واستتمّ قائماً، ماذا يفعل؟',
    questionEn: 'If someone forgets the first Tashahhud in a 4-rak‘ah prayer and has fully stood up for the third rak‘ah, what should they do?',
    optionsAr: [
      'يستمر في صلاته ولا يرجع، ويسجد سجدتين للسهو قبل السلام',
      'يرجع فوراً للتشهد الأول حتى لو استتم قائماً',
      'يقطع الصلاة ويعيدها من البداية',
      'لا شيء عليه ولا يسجد للسهو',
    ],
    optionsEn: [
      'Continue standing without returning, and perform two prostrations of forgetfulness (Sujud al-Sahw)',
      'Sit back down immediately even after standing fully',
      'Break the prayer and restart it from the beginning',
      'Nothing is required and no prostration of forgetfulness is needed',
    ],
    correctIndex: 0,
    explanationAr:
      'التشهد الأول واجب يُجبر بسجود السهو؛ فإذا استتمّ المصلي قائماً للثالثة مضى في صلاته ولم يرجع، وسجد للسهو قبل التسليم.',
    explanationEn:
      'The first Tashahhud is compensated by Sujud al-Sahw; once fully upright in the third rak‘ah, continue the prayer and make two prostrations of forgetfulness.',
    evidenceAr: 'حديث عبد الله بن بحينة رضي الله عنه أن النبي ﷺ قام في الظهر ولم يجلس للتشهد الأول فسجد سجدتين قبل أن يسلم (متفق عليه).',
    evidenceEn: 'Hadith of Abdullah ibn Buhaynah (RA): The Prophet ﷺ stood up in Dhuhr skipping the first sitting and performed two prostrations before Taslim (Bukhari & Muslim).',
  },
  {
    id: 'q4-travel-qasr',
    category: 'worship',
    questionAr: 'ما الصلوات التي تُقصر في السفر من أربع ركعات إلى ركعتين؟',
    questionEn: 'Which prayers are shortened from four rak‘ahs to two during travel?',
    optionsAr: [
      'الظهر والعصر والعشاء فقط',
      'جميع الصلوات الخمس بما فيها الفجر والمغرب',
      'الظهر والمغرب والعشاء',
      'الظهر والعصر فقط دون العشاء',
    ],
    optionsEn: [
      'Dhuhr, Asr, and Isha only',
      'All five prayers including Fajr and Maghrib',
      'Dhuhr, Maghrib, and Isha',
      'Dhuhr and Asr only, excluding Isha',
    ],
    correctIndex: 0,
    explanationAr:
      'القصر يختص بالصلوات الرباعية (الظهر والعصر والعشاء) فتُصلّى ركعتين، أما الفجر فتبقى ركعتين والمغرب ثلاثاً.',
    explanationEn:
      'Shortening applies only to the 4-rak‘ah prayers (Dhuhr, Asr, Isha), while Fajr remains 2 and Maghrib remains 3.',
    evidenceAr: 'قوله تعالى: ﴿وَإِذَا ضَرَبْتُمْ فِي الْأَرْضِ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَن تَقْصُرُوا مِنَ الصَّلَاةِ﴾ [النساء: 101].',
    evidenceEn: 'Quran 4:101: "And when you travel throughout the land, there is no blame upon you for shortening the prayer."',
  },
  {
    id: 'q5-zakah-nisab',
    category: 'worship',
    questionAr: 'ما مقدار نصاب زكاة المال بالذهب الخالص (عيار 24) وما نسبة الزكاة الواجبة بعد حولان الحول؟',
    questionEn: 'What is the Nisab threshold for Zakah on wealth in pure 24k gold, and what percentage is due after one lunar year?',
    optionsAr: [
      '85 جراماً من الذهب الخالص، والنسبة الواجبة 2.5%',
      '50 جراماً من الذهب الخالص، والنسبة الواجبة 5%',
      '100 جرام من الذهب الخالص، والنسبة الواجبة 10%',
      '20 جراماً من الذهب الخالص، والنسبة الواجبة 2.5%',
    ],
    optionsEn: [
      '85 grams of pure gold, at a rate of 2.5%',
      '50 grams of pure gold, at a rate of 5%',
      '100 grams of pure gold, at a rate of 10%',
      '20 grams of pure gold, at a rate of 2.5%',
    ],
    correctIndex: 0,
    explanationAr:
      'نصاب الذهب عشرون مثقالاً، ويعادل 85 جراماً من الذهب عيار 24 (أو نحو 97 جراماً عيار 21)، وتُخرج ربع العشر أي 2.5% عند تمام الحول الهجري.',
    explanationEn:
      'The gold Nisab equals 20 Mithqal (~85g of 24k gold), and 2.5% (one-fortieth) is due once held for one full lunar year.',
    evidenceAr: 'حديث علي رضي الله عنه: «فإذا كانت لك عشرون ديناراً وحال عليها الحول ففيها نصف دينار» (رواه أبو داود وصححه الألباني).',
    evidenceEn: 'Hadith of Ali (RA): "If you possess 20 dinars and a lunar year passes over them, then half a dinar (2.5%) is due" (Abu Dawud).',
  },
  {
    id: 'q6-zakah-fitr',
    category: 'worship',
    questionAr: 'متى يكون أفضل وقت لإخراج زكاة الفطر؟',
    questionEn: 'When is the most recommended time to give Zakah al-Fitr?',
    optionsAr: [
      'قبل خروج الناس إلى صلاة العيد (ويجوز تعجيلها قبل العيد بيوم أو يومين)',
      'بعد صلاة العيد بأسبوع',
      'في اليوم الأول من شهر شعبان',
      'لا تجب إلا على الأغنياء الذين يملكون النصاب فقط',
    ],
    optionsEn: [
      'Before people go out to the Eid prayer (and permissible 1–2 days earlier)',
      'A week after the Eid prayer',
      'On the first day of Sha‘ban',
      'Only obligatory on those who hold the annual wealth Nisab',
    ],
    correctIndex: 0,
    explanationAr:
      'أمر النبي ﷺ بأداء زكاة الفطر قبل خروج الناس للصلاة، وجاز إخراجها قبل العيد بيومين (وعند الحنفية ودار الإفتاء يجوز إخراج قيمتها نقداً لمصلحة الفقير).',
    explanationEn:
      'The Prophet ﷺ commanded it be paid before Eid prayer; paying it 1–2 days ahead is established, and cash value for the poor’s benefit is permitted by the Hanafi school and Dar al-Ifta.',
    evidenceAr: 'حديث ابن عمر رضي الله عنهما: «وأمر بها أن تؤدى قبل خروج الناس إلى الصلاة» (متفق عليه).',
    evidenceEn: 'Hadith of Ibn Umar (RA): "He commanded that it be paid before people go out to the Eid prayer" (Bukhari & Muslim).',
  },
  {
    id: 'q7-fasting-forget',
    category: 'worship',
    questionAr: 'مَن أكل أو شرب ناسياً وهو صائم في نهار رمضان، ما حكم صيامه؟',
    questionEn: 'What is the ruling for a fasting person in Ramadan who eats or drinks purely out of forgetfulness?',
    optionsAr: [
      'صيامه صحيح ويُتمّ صومه ولا قضاء عليه ولا كفارة',
      'يفسد صومه وعليه القضاء فقط',
      'عليه القضاء والكفارة الكبرى',
      'يُفطر بقية اليوم ويقضيه لاحقاً',
    ],
    optionsEn: [
      'Their fast remains completely valid; they continue fasting with no makeup or expiation',
      'Their fast is broken and they must make up the day',
      'They owe both makeup and major expiation',
      'They should eat the rest of the day and make it up',
    ],
    correctIndex: 0,
    explanationAr:
      'من رحمة الله وتيسير الشريعة أن الأكل أو الشرب نسياناً لا يُبطل الصوم، سواء في الفرض أو التطوع، بل يُتمّ صومه.',
    explanationEn:
      'Out of Allah’s mercy, eating or drinking forgetfully does not invalidate an obligatory or voluntary fast; one simply resumes fasting.',
    evidenceAr: 'حديث أبي هريرة رضي الله عنه: «مَن نسي وهو صائم فأكل أو شرب فليتمّ صومه، فإنما أطعمه الله وسقاه» (متفق عليه).',
    evidenceEn: 'Hadith of Abu Hurayrah (RA): "Whoever forgets while fasting and eats or drinks, let them complete their fast, for Allah has fed and given them drink" (Bukhari & Muslim).',
  },
  {
    id: 'q8-hajj-pillar',
    category: 'worship',
    questionAr: 'أيّ ركن من أركان الحج قال عنه النبي ﷺ: «الحج عرفة» بحيث لا يصح الحج بفواته؟',
    questionEn: 'Which pillar of Hajj did the Prophet ﷺ emphasize by saying "Hajj is Arafah", without which Hajj is invalid?',
    optionsAr: [
      'الوقوف بعرفة',
      'المبيت في منى يوم التروية',
      'طواف الوداع',
      'رمي الجمرة الصغرى',
    ],
    optionsEn: [
      'Standing at Arafah',
      'Staying overnight in Mina on the 8th of Dhul-Hijjah',
      'The Farewell Tawaf',
      'Stoning the smallest pillar',
    ],
    correctIndex: 0,
    explanationAr:
      'الوقوف بعرفة هو أعظم أركان الحج الأربعة (الإحرام، الوقوف بعرفة، طواف الإفاضة، السعي بين الصفا والمروة)، ومن فاته فاته الحج.',
    explanationEn:
      'Standing at Arafah is the greatest of the four pillars of Hajj (Ihram, Arafah, Tawaf al-Ifadah, and Sa‘y); missing it invalidates that year’s Hajj.',
    evidenceAr: 'حديث عبد الرحمن بن يعمر رضي الله عنه عن النبي ﷺ: «الحج عرفة» (رواه الترمذي وأبو داود وصححه الألباني).',
    evidenceEn: 'Prophetic Hadith: "Hajj is Arafah" (Tirmidhi & Abu Dawud — Sahih).',
  },
  {
    id: 'q9-tayammum',
    category: 'worship',
    questionAr: 'متى يُشرع للمسلم التيمم بدلاً من الوضوء أو الغسل؟',
    questionEn: 'When is Tayammum (dry purification) legislated in place of Wudu or Ghusl?',
    optionsAr: [
      'عند فقد الماء أو العجز عن استعماله لمرض أو برد شديد يُخشى منه الضرر',
      'عند الكسل أو ضيق الوقت فقط رغم وجود الماء الدافئ',
      'في السفر فقط ولا يجوز في الحضر أبداً',
      'للوضوء فقط ولا يُجزئ عن الغسل',
    ],
    optionsEn: [
      'When water is unavailable or using it causes harm due to illness or severe cold',
      'Out of laziness even when warm water is readily available',
      'Only during travel and never while at home',
      'Only for Wudu and never for Ghusl',
    ],
    correctIndex: 0,
    explanationAr:
      'التيمم رخصة شرعية عند عدم وجود الماء أو وجود عذر حقيقي كمرض يضر معه الماء، ويقوم مقام الوضوء والغسل جميعاً.',
    explanationEn:
      'Tayammum is a divine concession when water is absent or medically harmful, and it suffices for both Wudu and Ghusl.',
    evidenceAr: 'قوله تعالى: ﴿فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا﴾ [المائدة: 6].',
    evidenceEn: 'Quran 5:6: "And you find no water, then seek clean earth and wipe over your faces and hands."',
  },
  {
    id: 'q10-nikah-consent',
    category: 'family_transactions',
    questionAr: 'ما حكم إجبار المرأة البالغة العاقلة على الزواج بمن لا ترضاه؟',
    questionEn: 'What is the ruling on forcing an adult woman to marry someone she does not consent to?',
    optionsAr: [
      'محرم شرعاً، ورضاها شرط لصحة العقد ولها حق الفسخ',
      'جائز للولي مطلقاً دون إذنها',
      'مكروه كراهة تنزيهية فقط',
      'يصح إن كان الخاطب من الأقارب',
    ],
    optionsEn: [
      'Strictly forbidden; her free consent is essential and she has the right to annul it',
      'Unconditionally permitted for the guardian',
      'Merely mildly disliked',
      'Valid if the suitor is a relative',
    ],
    correctIndex: 0,
    explanationAr:
      'كرّم الإسلام المرأة فجعل رضاها وإذنها ركناً أصيلاً في عقد النكاح، وردّ النبي ﷺ نكاح فتاة زوّجها أبوها وهي كارهة.',
    explanationEn:
      'Islam honors women by requiring their genuine consent in marriage; the Prophet ﷺ annulled a marriage contracted without the bride’s approval.',
    evidenceAr: 'حديث أبي هريرة رضي الله عنه: «لا تُنكح الأيّم حتى تُستأمر، ولا تُنكح البكر حتى تُستأذن» (متفق عليه).',
    evidenceEn: 'Hadith of Abu Hurayrah (RA): "A previously married woman shall not be married until consulted, nor a virgin until her permission is sought" (Bukhari & Muslim).',
  },
  {
    id: 'q11-mahr',
    category: 'family_transactions',
    questionAr: 'لِمن يكون الصداق (المهر) في عقد الزواج الإسلامي؟',
    questionEn: 'Who holds sole ownership over the Mahr (bridal gift) in an Islamic marriage?',
    optionsAr: [
      'حق خالص للزوجة تتصرف فيه كما تشاء إلا ما طابت به نفسها',
      'حق مشترك بين الأب والزوجة بالتساوي',
      'يعود للزوج بعد سنة من الزواج',
      'يُنفق إلزامياً في وليمة العرس',
    ],
    optionsEn: [
      'Exclusively the wife’s personal property unless she willingly gifts part of it',
      'Split equally between her father and herself',
      'Returns to the husband after one year',
      'Must be spent entirely on the wedding banquet',
    ],
    correctIndex: 0,
    explanationAr:
      'المهر عطية فريضة وتكريم للزوجة وحدها، ولا يحل لأبيها ولا لزوجها أخذ شيء منه إلا عن طيب نفس منها.',
    explanationEn:
      'The Mahr is an obligatory gift belonging solely to the wife; neither her father nor husband may take from it without her willing generosity.',
    evidenceAr: 'قوله تعالى: ﴿وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً﴾ [النساء: 4].',
    evidenceEn: 'Quran 4:4: "And give the women their bridal gifts graciously as a free gift."',
  },
  {
    id: 'q12-riba',
    category: 'family_transactions',
    questionAr: 'ما الفارق الجوهري بين البيع بالتقسيط المشروع وبين الربا المحرم؟',
    questionEn: 'What is the core difference between lawful installment sales and prohibited Riba (usury)?',
    optionsAr: [
      'في التقسيط تُباع سلعة حقيقية بسعر محدد ثابت لا يزيد عند التأخر، أما الربا فزيادة على قرض نقدي مقابل الأجل',
      'لا يوجد أي فرق بينهما فكلاهما محرم',
      'البيع بالتقسيط محرم إلا في العقارات فقط',
      'يجوز في التقسيط فرض غرامة تأخير مركّبة على المشتري',
    ],
    optionsEn: [
      'Installment sale exchanges a real good at a fixed agreed price without compounding late fees; Riba is interest charged on a monetary loan over time',
      'There is no difference; both are prohibited',
      'Installment sales are only allowed for real estate',
      'Compounding late interest penalties are permitted in installment sales',
    ],
    correctIndex: 0,
    explanationAr:
      'أجاز الجمهور بيع السلعة الحقيقية بثمن مؤجل معلوم ثابت عند العقد؛ أما فرض فائدة ربوية على القروض أو غرامة تأخير تزيد الدين فهي من الربا المحرم.',
    explanationEn:
      'Selling an actual commodity at a clearly fixed deferred price is lawful; charging interest on loans or compounding late-payment interest is forbidden Riba.',
    evidenceAr: 'قوله تعالى: ﴿وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا﴾ [البقرة: 275] — فقه السنّة: كتاب البيوع.',
    evidenceEn: 'Quran 2:275: "Allah has permitted trade and forbidden Riba" — Fiqh al-Sunnah, Book of Transactions.',
  },
  {
    id: 'q13-oath-kaffarah',
    category: 'family_transactions',
    questionAr: 'ما الترتيب الشرعي لكفارة اليمين المنعقدة لمن حنث فيها؟',
    questionEn: 'What is the Quranic sequence for expiation (Kaffarah) of a broken deliberate oath?',
    optionsAr: [
      'إطعام 10 مساكين أو كسوتهم (أو تحرير رقبة)، فإن عجز مالياً صام 3 أيام',
      'صيام 3 أيام مباشرة حتى لو كان قادراً على الإطعام',
      'إطعام 60 مسكيناً في كل يمين',
      'الاستغفار فقط ولا كفارة مالية عليه',
    ],
    optionsEn: [
      'Feed or clothe 10 needy people (or free a captive); only if financially unable, fast 3 days',
      'Fast 3 days immediately even if financially able to feed the poor',
      'Feed 60 needy people for every broken oath',
      'Merely seek forgiveness without expiation',
    ],
    correctIndex: 0,
    explanationAr:
      'يخطئ كثير من الناس باللجوء للصيام مباشرة مع القدرة على الإطعام؛ والصواب أن الصيام لا يُجزئ إلا عند العجز عن إطعام 10 مساكين أو كسوتهم.',
    explanationEn:
      'Many mistakenly jump straight to fasting despite being able to feed 10 needy people; fasting 3 days applies only when financially unable to feed or clothe them.',
    evidenceAr: 'قوله تعالى: ﴿فَكَفَّارَتُهُ إِطْعَامُ عَشَرَةِ مَسَاكِينَ... فَمَن لَّمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ﴾ [المائدة: 89].',
    evidenceEn: 'Quran 5:89: "Its expiation is feeding ten needy people... Whoever cannot afford it, then a fast of three days."',
  },
  {
    id: 'q14-iddah-widow',
    category: 'family_transactions',
    questionAr: 'ما مدة عدّة المرأة المتوفى عنها زوجها إذا لم تكن حاملاً؟',
    questionEn: 'What is the waiting period (Iddah) for a non-pregnant widow?',
    optionsAr: [
      'أربعة أشهر وعشرة أيام قمرية',
      'ثلاثة قروء (حيضات)',
      'شهر واحد فقط',
      'سنة هجرية كاملة',
    ],
    optionsEn: [
      'Four lunar months and ten days',
      'Three menstrual cycles',
      'One lunar month only',
      'One full lunar year',
    ],
    correctIndex: 0,
    explanationAr:
      'عدّة المتوفى عنها زوجها غير الحامل أربعة أشهر وعشرة أيام بالتقويم الهجري، أما إن كانت حاملاً فعدّتها بوضع حملها.',
    explanationEn:
      'A non-pregnant widow observes four lunar months and ten days; if pregnant, her waiting period concludes upon giving birth.',
    evidenceAr: 'قوله تعالى: ﴿يَتَرَبَّصْنَ بِأَنفُسِهِنَّ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا﴾ [البقرة: 234].',
    evidenceEn: 'Quran 2:234: "They shall wait concerning themselves for four months and ten days."',
  },
  {
    id: 'q15-sulh',
    category: 'family_transactions',
    questionAr: 'ما القاعدة النبوية الجامعة في الصلح وحل النزاعات بين الناس؟',
    questionEn: 'What is the comprehensive Prophetic principle regarding reconciliation (Sulh) between people?',
    optionsAr: [
      '«الصلح جائز بين المسلمين إلا صلحاً حرّم حلالاً أو أحلّ حراماً»',
      'لا يجوز الصلح في المعاملات المالية أبداً',
      'الصلح خاص بالنزاعات الأسرية فقط',
      'لا يصح الصلح إلا بحكم قضائي',
    ],
    optionsEn: [
      '"Reconciliation is permissible among Muslims except one that forbids the lawful or permits the forbidden"',
      'Reconciliation is never allowed in financial disputes',
      'Reconciliation applies only to marital disputes',
      'Reconciliation is invalid without a court verdict',
    ],
    correctIndex: 0,
    explanationAr:
      'رغّب الإسلام في الإصلاح والتراضي لحفظ المودة وتقليل الخصومات، ما دام الاتفاق منضبطاً بالعدل ولا يخالف نصاً شرعياً.',
    explanationEn:
      'Islam strongly encourages amicable settlement to preserve brotherhood and harmony, provided it remains fair and never violates sacred law.',
    evidenceAr: 'حديث عمرو بن عوف رضي الله عنه: «الصلح جائز بين المسلمين إلا صلحاً حرّم حلالاً أو أحلّ حراماً» (رواه الترمذي وصححه).',
    evidenceEn: 'Hadith of Amr ibn Awf (RA): "Reconciliation is permissible among Muslims except one that makes the lawful unlawful or the unlawful lawful" (Tirmidhi — Sahih).',
  },
];

function loadQuizStats(): FiqhQuizStats {
  try {
    const raw = localStorage.getItem(FIQH_QUIZ_STATS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<FiqhQuizStats>;
      if (typeof parsed.bestScore === 'number') {
        return {
          bestScore: parsed.bestScore,
          totalAttempts: parsed.totalAttempts || 0,
          lastScore: parsed.lastScore || 0,
          lastTotal: parsed.lastTotal || FIQH_QUIZ_QUESTIONS.length,
          updatedAt: parsed.updatedAt || new Date().toISOString(),
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return {
    bestScore: 0,
    totalAttempts: 0,
    lastScore: 0,
    lastTotal: FIQH_QUIZ_QUESTIONS.length,
    updatedAt: '',
  };
}

function saveQuizStats(stats: FiqhQuizStats): void {
  try {
    localStorage.setItem(FIQH_QUIZ_STATS_KEY, JSON.stringify(stats));
  } catch {
    // ignore storage quota errors
  }
}

export const FiqhSunnahQuizPanel: React.FC = () => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;

  const [category, setCategory] = useState<'all' | 'worship' | 'family_transactions'>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [stats, setStats] = useState<FiqhQuizStats>(() => loadQuizStats());

  const activeQuestions = useMemo(() => {
    if (category === 'all') return FIQH_QUIZ_QUESTIONS;
    return FIQH_QUIZ_QUESTIONS.filter((q) => q.category === category);
  }, [category]);

  useEffect(() => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  }, [category]);

  const currentQuestion = activeQuestions[currentIdx] || activeQuestions[0];
  const isAnswered = selectedOption !== null;
  const isCorrect = isAnswered && selectedOption === currentQuestion.correctIndex;

  const handleChoose = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optIdx);
    const nextScore = optIdx === currentQuestion.correctIndex ? score + 1 : score;
    setScore(nextScore);

    if (currentIdx === activeQuestions.length - 1) {
      const updated: FiqhQuizStats = {
        bestScore: Math.max(stats.bestScore, nextScore),
        totalAttempts: stats.totalAttempts + 1,
        lastScore: nextScore,
        lastTotal: activeQuestions.length,
        updatedAt: new Date().toISOString(),
      };
      setStats(updated);
      saveQuizStats(updated);
    }
  };

  const handleNext = () => {
    if (currentIdx < activeQuestions.length - 1) {
      setCurrentIdx((v) => v + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const progressPct = Math.round(((currentIdx + (isAnswered ? 1 : 0)) / activeQuestions.length) * 100);
  const NextArrow = isAr ? ChevronLeft : ChevronRight;

  return (
    <div className="p-4 sm:p-6 space-y-5">
      {/* Header Banner + Category Switcher */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Award className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
              <span>{nf.quizTitle}</span>
            </h3>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{nf.quizSubtitle}</p>
          </div>

          {stats.totalAttempts > 0 && (
            <div className="px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>
                {nf.quizScoreLabel}: {stats.bestScore}/{FIQH_QUIZ_QUESTIONS.length}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              category === 'all'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {isAr ? `الكل (${FIQH_QUIZ_QUESTIONS.length})` : `All (${FIQH_QUIZ_QUESTIONS.length})`}
          </button>
          <button
            type="button"
            onClick={() => setCategory('worship')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              category === 'worship'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {isAr ? 'فقه العبادات' : 'Worship'}
          </button>
          <button
            type="button"
            onClick={() => setCategory('family_transactions')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              category === 'family_transactions'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {isAr ? 'الأسرة والمعاملات' : 'Family & Finance'}
          </button>
        </div>

        {/* Clean Progress Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-secondary)]">
            <span>
              {currentIdx + 1} / {activeQuestions.length}
            </span>
            <span>
              {nf.quizScoreLabel}: {score}
            </span>
          </div>
          <div className="h-2 rounded-full bg-[var(--border-hairline)] overflow-hidden">
            <div
              className="h-full bg-[var(--zahed-gold)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Finished Summary Screen OR Active Question Card */}
      {finished ? (
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-6 sm:p-8 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--zahed-gold)]/15 border border-[var(--accent-gold-line)] text-[var(--accent-secondary)] inline-flex items-center justify-center">
            <Award className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-[var(--accent-secondary)]">{nf.quizScoreLabel}</div>
            <div className="font-editorial text-3xl font-bold text-[var(--text-primary)]">
              {score} / {activeQuestions.length} ({Math.round((score / activeQuestions.length) * 100)}%)
            </div>
            <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto pt-1">
              {score / activeQuestions.length >= 0.8
                ? isAr
                  ? 'ما شاء الله! حصيلة فقهية طيبة ومباركة، زادك الله علماً وفهماً في الدين.'
                  : 'MashaAllah! Strong grounded knowledge in Fiqh al-Sunnah.'
                : isAr
                  ? 'بداية جميلة! مراجعة أبواب فقه السنّة وأدلتها ستثبّت هذه الأحكام بسهولة.'
                  : 'Great start! Reviewing the chapters and evidences will quickly solidify these rulings.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRestart}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{nf.quizRestartBtn}</span>
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-5">
          <h4 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-relaxed">
            {isAr ? currentQuestion.questionAr : currentQuestion.questionEn}
          </h4>

          <div className="space-y-2.5">
            {(isAr ? currentQuestion.optionsAr : currentQuestion.optionsEn).map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isRightOpt = idx === currentQuestion.correctIndex;
              let cardStyle =
                'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 hover:border-[var(--accent-gold-line)] text-[var(--text-primary)]';

              if (isAnswered) {
                if (isRightOpt) {
                  cardStyle =
                    'border-emerald-500/70 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 font-bold';
                } else if (isSelected && !isRightOpt) {
                  cardStyle =
                    'border-rose-500/70 bg-rose-500/10 text-rose-900 dark:text-rose-200';
                } else {
                  cardStyle = 'border-[var(--border-hairline)] opacity-60 text-[var(--text-secondary)]';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleChoose(idx)}
                  className={`w-full text-start px-4 py-3.5 rounded-xl border text-sm leading-relaxed flex items-start justify-between gap-3 transition-all ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${cardStyle}`}
                >
                  <span className="flex-1">{opt}</span>
                  {isAnswered && isRightOpt && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isSelected && !isRightOpt && (
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className={`rounded-xl border p-4 space-y-2.5 ${
                isCorrect
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-amber-500/40 bg-amber-500/10'
              }`}
            >
              <div className="text-sm font-bold flex items-center gap-2 text-[var(--text-primary)]">
                {isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                )}
                <span>{isCorrect ? nf.quizCorrect : nf.quizWrong}</span>
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {isAr ? currentQuestion.explanationAr : currentQuestion.explanationEn}
              </p>
              <div className="pt-2 border-t border-current/10 text-xs text-[var(--text-secondary)] flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[var(--accent-secondary)]">{nf.quizEvidenceLabel}:</strong>{' '}
                  {isAr ? currentQuestion.evidenceAr : currentQuestion.evidenceEn}
                </span>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[42px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>
                    {currentIdx < activeQuestions.length - 1
                      ? nf.quizNextBtn
                      : nf.quizScoreLabel}
                  </span>
                  <NextArrow className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
