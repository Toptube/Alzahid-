import type { AppLocale } from '../i18n/languages';
import { QURAN_SURAHS } from './quranSurahRegistry';
import { normalizeArabicText } from '../lib/arabicSearch';
import {
  ASMA_HEART_IMPACT_PART1,
  type AsmaHeartImpactItem,
} from './asmaUlHusnaHeartImpactPart1';
import { ASMA_HEART_IMPACT_PART2 } from './asmaUlHusnaHeartImpactPart2';

export type { AsmaHeartImpactItem };

export const ASMA_HEART_IMPACT_ALL: Record<number, AsmaHeartImpactItem> = {
  ...ASMA_HEART_IMPACT_PART1,
  ...ASMA_HEART_IMPACT_PART2,
};

export function getAsmaHeartImpact(num: number): AsmaHeartImpactItem {
  return (
    ASMA_HEART_IMPACT_ALL[num] || {
      heartImpactAr:
        'معرفة هذا الاسم الجليل تملأ القلب محبةً لله وطمأنينةً وأُنساً بقربه ورحمته.',
      heartImpactEn:
        'Knowing this Beautiful Name fills the heart with serene love for Allah and quiet intimacy with His mercy.',
      contemplationActionAr:
        'ادعُ الله بهذا الاسم اليوم بحضور قلبٍ واستشعر أثره في سلوكك مع من حولك.',
      contemplationActionEn:
        'Invoke Allah by this Name with presence of heart today and embody its beauty in how you treat others.',
      pairedWith: [1, 2],
    }
  );
}

export interface ParsedAsmaQuranRef {
  surah: number;
  ayah: number;
  endAyah?: number;
  surahNameAr: string;
  surahNameEn: string;
  verseTextAr: string;
}

const SURAH_BY_NORM_AR = new Map<
  string,
  { number: number; nameAr: string; nameEn: string }
>(
  QURAN_SURAHS.map((s) => [
    normalizeArabicText(s.nameAr).replace(/^سوره\s+/, '').trim(),
    { number: s.number, nameAr: s.nameAr, nameEn: s.nameEn },
  ])
);

function toWesternDigits(input: string): string {
  return input.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

/**
 * Resolves every one of the 99 Names' quranRefAr strings (e.g. "﴿...﴾ — طه: ٥")
 * into exact (surah, ayah, endAyah) metadata for Sheikh Muhammad Jibril recitation
 * and the interactive 9-language QuranVerseTafsirButton.
 */
export function parseAsmaQuranRef(quranRefAr: string): ParsedAsmaQuranRef | null {
  const western = toWesternDigits(quranRefAr);
  const m = western.match(/—\s*([^:]+):\s*(\d+)(?:\s*[-–]\s*(\d+))?/);
  if (!m) return null;
  const surahKey = normalizeArabicText(m[1].trim()).replace(/^سوره\s+/, '').trim();
  const surahMeta = SURAH_BY_NORM_AR.get(surahKey);
  if (!surahMeta) return null;
  const verseMatch = quranRefAr.match(/﴿([^﴾]+)﴾/);
  return {
    surah: surahMeta.number,
    ayah: Number(m[2]),
    endAyah: m[3] ? Number(m[3]) : undefined,
    surahNameAr: surahMeta.nameAr,
    surahNameEn: surahMeta.nameEn,
    verseTextAr: verseMatch ? verseMatch[1].trim() : quranRefAr,
  };
}

export interface AsmaPairedDossier {
  id: string;
  nameNumbers: [number, number];
  pairTitleAr: string;
  pairTitleEn: string;
  surah: number;
  ayah: number;
  surahNameAr: string;
  surahNameEn: string;
  verseAr: string;
  verseEn: string;
  secretAr: string;
  secretEn: string;
  heartFruitAr: string;
  heartFruitEn: string;
  duaAr: string;
  duaEn: string;
  keywords: string[];
}

export const ASMA_PAIRED_DOSSIERS: AsmaPairedDossier[] = [
  {
    id: 'pair-ghafur-rahim',
    nameNumbers: [34, 2],
    pairTitleAr: 'الْغَفُورُ الرَّحِيمُ — المغفرة المتبوعة بالإكرام والرحمة',
    pairTitleEn: 'Al-Ghafur Ar-Rahim — Forgiveness Crowned with Tender Mercy',
    surah: 39,
    ayah: 53,
    surahNameAr: 'الزمر',
    surahNameEn: 'Az-Zumar',
    verseAr: 'إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ',
    verseEn: 'Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.',
    secretAr:
      'أكثر اقترانٍ ورد في القرآن الكريم (أكثر من سبعين موضعاً)؛ لأن المغفرة تدفع عنك أذى العقوبة وتستر الذنب، والرحمة تجلب لك الخير والسكينة والنعيم، فلا يُعاقَب التائب بل يُكرم ويُحبّ.',
    secretEn:
      'The most frequent pairing in the Quran (over 70 times): forgiveness removes harm and conceals fault, while mercy pours active goodness and closeness onto the returning believer.',
    heartFruitAr:
      'يُطفئ اليأس نهائياً ويفتح باب العودة السريعة إلى الله بعد كل زلّة بثقةٍ ومحبة.',
    heartFruitEn:
      'Extinguishes despair and invites immediate, loving return to Allah after every stumble.',
    duaAr: 'اللهم يا غفور يا رحيم، اغفر لي ذنبي كله وارحمني برحمتك التي وسعت كل شيء.',
    duaEn: 'O All-Forgiving, Especially Merciful, forgive all my sins and embrace me in Your all-encompassing mercy.',
    keywords: ['الغفور الرحيم', 'اقتران الغفور الرحيم', 'مقترنات', 'توبة', 'مغفرة', 'ghafur rahim'],
  },
  {
    id: 'pair-aziz-hakim',
    nameNumbers: [8, 46],
    pairTitleAr: 'الْعَزِيزُ الْحَكِيمُ — العزّة والقدرة المضبوطة بكمال الحكمة',
    pairTitleEn: 'Al-Aziz Al-Hakim — Invincible Power Guided by Perfect Wisdom',
    surah: 59,
    ayah: 24,
    surahNameAr: 'الحشر',
    surahNameEn: 'Al-Hashr',
    verseAr: 'يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ',
    verseEn: 'Whatever is in the heavens and earth exalts Him. And He is the Exalted in Might, the Wise.',
    secretAr:
      'اقترانٌ بديع يعلّمك أن قوة الله المطلقة لا يعتريها ظلمٌ ولا عبث، بل كل ما يقدّره ويشرعه صادرٌ عن عزّةٍ لا تُغلب وحكمةٍ بالغة تضع كل شيءٍ في موضعه الأتم.',
    secretEn:
      'Teaches that Allah’s absolute power is never arbitrary: every decree and law flows from unconquerable might wedded to flawless wisdom.',
    heartFruitAr:
      'يورث الرضا العميق عند التشريعات والأقدار التي قد لا تدرك حكمتها في اللحظة الأولى.',
    heartFruitEn:
      'Cultivates deep trust in divine laws and decrees even before their full wisdom unfolds.',
    duaAr: 'يا عزيز يا حكيم، أعزّني بطاعتك وارزقني الحكمة وحسن الرضا بتدبيرك.',
    duaEn: 'O Almighty, All-Wise, honor me through obedience and grant me wisdom and serene trust in Your decree.',
    keywords: ['العزيز الحكيم', 'اقتران العزيز الحكيم', 'القوة والحكمة', 'aziz hakim'],
  },
  {
    id: 'pair-ghafur-wadud',
    nameNumbers: [34, 47],
    pairTitleAr: 'الْغَفُورُ الْوَدُودُ — يعفو عنك ثم يتودّد إليك ويحبّك',
    pairTitleEn: 'Al-Ghafur Al-Wadud — Forgiving You and Still Loving You Warmly',
    surah: 85,
    ayah: 14,
    surahNameAr: 'البروج',
    surahNameEn: 'Al-Buruj',
    verseAr: 'وَهُوَ الْغَفُورُ الْوَدُودُ',
    verseEn: 'And He is the Forgiving, the Affectionate.',
    secretAr:
      'البشر قد يغفر أحدهم لمن أخطأ في حقه لكنه لا يعود يحبّه كما كان، أما الله «الغفور الودود» فيغفر للتائب ثم يقبله بمحبةٍ وودٍّ يفرح بتوبته كأنه لم يذنب قط!',
    secretEn:
      'Humans may forgive yet stay cold; Allah Al-Ghafur Al-Wadud forgives the repentant servant and immediately embraces them with fresh affection.',
    heartFruitAr:
      'يُشعل في القلب أعظم حبٍّ لله ويجعل التوبة لحظة شوقٍ ودفءٍ لا لحظة خجلٍ وانقطاع.',
    heartFruitEn:
      'Ignites deep love for Allah, turning repentance into a warm homecoming rather than shame.',
    duaAr: 'يا غفور يا ودود، اغفر لي وتودّد إليّ برضاك واجعل حبك أحبّ إليّ من كل شيء.',
    duaEn: 'O Forgiving, Loving Lord, forgive me, wrap me in Your affection, and make loving You dearest to my heart.',
    keywords: ['الغفور الودود', 'حب الله', 'محبة الله', 'الودود', 'ghafur wadud'],
  },
  {
    id: 'pair-latif-khabir',
    nameNumbers: [30, 31],
    pairTitleAr: 'اللَّطِيفُ الْخَبِيرُ — تدبيرٌ خفيٌّ رقيقٌ مبنيٌّ على علمٍ بالبواطن',
    pairTitleEn: 'Al-Latif Al-Khabir — Subtle Kindness Grounded in All-Awareness',
    surah: 67,
    ayah: 14,
    surahNameAr: 'الملك',
    surahNameEn: 'Al-Mulk',
    verseAr: 'أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ',
    verseEn: 'Does He who created not know, while He is the Subtle, the Acquainted?',
    secretAr:
      'اللطيف يوصل إليك الخير بأسبابٍ دقيقةٍ خفية لا تنتبه لها، والخبير يعلم ما في أعماق نفسك وما يصلحها؛ فاجتماعهما يعني أن تدبير الله لحياتك أدقّ وأرحم مما تتصوّر.',
    secretEn:
      'Al-Latif guides goodness to you through hidden channels, while Al-Khabir knows the exact blueprint of your soul—together ensuring exquisitely tailored mercy.',
    heartFruitAr:
      'يهدّئ القلق من المجهول ويعلّمك أن ترى اللطف الخفي حتى وسط المنعطفات المفاجئة.',
    heartFruitEn:
      'Quiets fear of the unknown and helps you spot hidden kindness inside unexpected turns.',
    duaAr: 'يا لطيف يا خبير، الطف بي فيما جرت به المقادير واختر لي من الخير ما تعلمه ولا أعلمه.',
    duaEn: 'O Subtle, All-Aware, deal gently with me in all decrees and choose for me what You know is best.',
    keywords: ['اللطيف الخبير', 'اللطف الخفي', 'لطيف خبير', 'latif khabir'],
  },
  {
    id: 'pair-sami-basir',
    nameNumbers: [26, 27],
    pairTitleAr: 'السَّمِيعُ الْبَصِيرُ — معيّةٌ تامةٌ تسمع همسك وترى حالك',
    pairTitleEn: 'As-Sami’ Al-Basir — Complete Presence Hearing Your Whisper & Seeing Your State',
    surah: 42,
    ayah: 11,
    surahNameAr: 'الشورى',
    surahNameEn: 'Ash-Shura',
    verseAr: 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ',
    verseEn: 'There is nothing like unto Him, and He is the Hearing, the Seeing.',
    secretAr:
      'اقترانُ السمع بالبصر يؤكد الإحاطة الكاملة بظاهرك وباطنك، وهو في الوقت ذاته سلوةٌ للمظلوم والمهموم حين يوقن أن الله يسمع شكواه ويرى دمعته.',
    secretEn:
      'Pairing perfect hearing with perfect sight conveys total presence—guarding integrity in solitude and consoling the burdened heart.',
    heartFruitAr:
      'يُشعرك بأُنس معيّة الله في خلوتك ويُنقّي كلامك ونظرك من كل ما لا يرضيه.',
    heartFruitEn:
      'Turns solitude into comforting companionship with Allah and refines speech and gaze.',
    duaAr: 'يا سميع يا بصير، اسمع دعائي وارحم حالي واصرف عن سمعي وبصري كل ما يغضبك.',
    duaEn: 'O All-Hearing, All-Seeing, hear my quiet prayer, see my need, and purify my hearing and sight.',
    keywords: ['السميع البصير', 'مراقبة الله', 'الاحسان', 'sami basir'],
  },
  {
    id: 'pair-hayy-qayyum',
    nameNumbers: [62, 63],
    pairTitleAr: 'الْحَيُّ الْقَيُّومُ — قِوام الحياة والكون والاسم الأعظم الجامع',
    pairTitleEn: 'Al-Hayy Al-Qayyum — Eternal Life & Sustaining Power (The Greatest Name)',
    surah: 2,
    ayah: 255,
    surahNameAr: 'البقرة',
    surahNameEn: 'Al-Baqarah',
    verseAr: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ',
    verseEn: 'Allah—there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep.',
    secretAr:
      'قال الإمام ابن القيم: «الحيّ القيّوم عليهما مدار الأسماء الحسنى كلها»؛ فـ «الحيّ» يجمع صفات الكمال الذاتي، و«القيّوم» يجمع صفات الأفعال والتدبير للكون كله.',
    secretEn:
      'Ibn al-Qayyim noted that all Beautiful Names revolve around Al-Hayy (perfection of Divine Essence) and Al-Qayyum (perfection of Divine Action sustaining every atom).',
    heartFruitAr:
      'أقوى مفتاح للفرج عند الكرب الشديد واستمداد الحياة للقلب المنهك.',
    heartFruitEn:
      'The strongest anchor in severe distress and spiritual exhaustion.',
    duaAr: 'يا حيّ يا قيّوم برحمتك أستغيث، أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.',
    duaEn: 'O Ever-Living, O Sustainer, in Your mercy I seek relief—rectify all my affairs and never leave me to myself even for a blink.',
    keywords: ['الحي القيوم', 'آية الكرسي', 'الاسم الأعظم', 'hayy qayyum'],
  },
  {
    id: 'pair-afuww-qadir',
    nameNumbers: [82, 69],
    pairTitleAr: 'الْعَفُوُّ الْقَدِيرُ — عفوُ المقتدر الذي يمحو الذنب عن كرمٍ لا عن عجز',
    pairTitleEn: 'Al-Afuww Al-Qadir — Pardon Out of Pure Generosity, Never Weakness',
    surah: 4,
    ayah: 149,
    surahNameAr: 'النساء',
    surahNameEn: 'An-Nisa',
    verseAr: 'إِن تُبْدُوا خَيْرًا أَوْ تُخْفُوهُ أَوْ تَعْفُوا عَن سُوءٍ فَإِنَّ اللَّهَ كَانَ عَفُوًّا قَدِيرًا',
    verseEn: 'If you show good or conceal it or pardon an offense—indeed, Allah is ever Pardoning and Competent.',
    secretAr:
      'أسمى صور العفو هو العفو مع كمال القدرة على المؤاخذة؛ فالله يعفو وهو القدير، ويدعوك لتتخلّق بهذا الجمال فتعفو عمّن ظلمك وأنت قادر.',
    secretEn:
      'The highest form of pardon is forgiving while fully able to retaliate—Allah pardons from total power and invites believers to reflect that nobility.',
    heartFruitAr:
      'يحرّر قلبك من ثقل الانتقام والضغينة ويفتح لك باب العفو الإلهي الواسع.',
    heartFruitEn:
      'Frees the heart from bitter grudges and opens the door to Allah’s complete erasure of faults.',
    duaAr: 'اللهم إنك عفوٌّ قدير تحب العفو فاعفُ عني وعن والديّ ومن له حقٌ عليّ.',
    duaEn: 'O Allah, You are Pardoning and All-Powerful, loving to pardon—so pardon me and those dear to me.',
    keywords: ['العفو القدير', 'العفو عند المقدرة', 'ليلة القدر', 'afuww qadir'],
  },
  {
    id: 'pair-tawwab-rahim',
    nameNumbers: [80, 2],
    pairTitleAr: 'التَّوَّابُ الرَّحِيمُ — يوفّقك للتوبة ثم يحتضنك بالرحمة',
    pairTitleEn: 'At-Tawwab Ar-Rahim — Guiding You to Repent & Embracing You in Mercy',
    surah: 2,
    ayah: 37,
    surahNameAr: 'البقرة',
    surahNameEn: 'Al-Baqarah',
    verseAr: 'فَتَلَقَّىٰ آدَمُ مِن رَّبِّهِ كَلِمَاتٍ فَتَابَ عَلَيْهِ ۚ إِنَّهُ هُوَ التَّوَّابُ الرَّحِيمُ',
    verseEn: 'Then Adam received from his Lord words, and He accepted his repentance. Indeed, it is He who is the Accepting of Repentance, the Merciful.',
    secretAr:
      'توبة الله على عبده توبتان: توبةٌ قبل توبتك بأن يوقظ قلبك ويلهمك الندم، وتوبةٌ بعد توبتك بأن يقبلها ويغمرك بالرحمة والسكينة.',
    secretEn:
      'Allah’s turning to the servant happens twice: first awakening the heart to repent, then accepting it and bathing the soul in mercy.',
    heartFruitAr:
      'يجعل الندم على المعصية دافعاً للأمل والنهوض لا سبباً في القنوط وجلد الذات.',
    heartFruitEn:
      'Turns remorse into hopeful renewal rather than paralyzing self-condemnation.',
    duaAr: 'ربّ اغفر لي وتب عليّ إنك أنت التواب الرحيم.',
    duaEn: 'My Lord, forgive me and accept my repentance—indeed You are the Accepter of Repentance, the Merciful.',
    keywords: ['التواب الرحيم', 'قبول التوبة', 'آدم', 'tawwab rahim'],
  },
  {
    id: 'pair-qawiyy-aziz',
    nameNumbers: [53, 8],
    pairTitleAr: 'الْقَوِيُّ الْعَزِيزُ — سندٌ لا يُهزم للمستضعف والثابت على الحق',
    pairTitleEn: 'Al-Qawiyy Al-Aziz — Unconquerable Anchor for the Steadfast',
    surah: 58,
    ayah: 21,
    surahNameAr: 'المجادلة',
    surahNameEn: 'Al-Mujadila',
    verseAr: 'كَتَبَ اللَّهُ لَأَغْلِبَنَّ أَنَا وَرُسُلِي ۚ إِنَّ اللَّهَ قَوِيٌّ عَزِيزٌ',
    verseEn: 'Allah has written: “I will surely overcome, I and My messengers.” Indeed, Allah is Powerful and Exalted in Might.',
    secretAr:
      'القوة كمالُ القدرة الذاتية، والعزةُ كمالُ الغلبة والامتناع؛ فحين تستمدّ ثباتك من القوي العزيز لا يكسرك بلاءٌ ولا يخيفك تهديد.',
    secretEn:
      'Power signifies limitless intrinsic strength, while Might signifies invincibility—together giving believers serene courage in trials.',
    heartFruitAr:
      'يملأ القلب شجاعةً هادئةً واعتماداً على الله عند الأزمات والشدائد.',
    heartFruitEn:
      'Fills the chest with calm courage and reliance on Allah in adversity.',
    duaAr: 'يا قوي يا عزيز، قوِّ ضعفي وثبّت قلبي على الحق وانصرني على نفسي وهواي.',
    duaEn: 'O Strong, O Almighty, strengthen my weakness, steady my heart on truth, and help me master my ego.',
    keywords: ['القوي العزيز', 'الثبات', 'القوة', 'qawiyy aziz'],
  },
  {
    id: 'pair-rauf-rahim',
    nameNumbers: [83, 2],
    pairTitleAr: 'الرَّؤُوفُ الرَّحِيمُ — رِقّةُ الحنان وسَعةُ التيسير للعباد',
    pairTitleEn: 'Ar-Ra’uf Ar-Rahim — Deepest Tenderness & Gentle Ease for Servants',
    surah: 16,
    ayah: 7,
    surahNameAr: 'النحل',
    surahNameEn: 'An-Nahl',
    verseAr: 'إِنَّ رَبَّكُمْ لَرَءُوفٌ رَّحِيمٌ',
    verseEn: 'Indeed, your Lord is Kind and Merciful.',
    secretAr:
      'الرأفة هي أرقّ الرحمة وأشدّها شفقةً لدفع المشقة والألم، والرحمة أعمّها لإيصال النعم؛ فالله يتعامل مع عباده بالرأفة والتخفيف لا بالمشقة.',
    secretEn:
      'Ra’fah is the tenderest pity that lifts hardship, while Rahmah brings abundant care—showing that Allah’s way with servants is ease and compassion.',
    heartFruitAr:
      'يجعلك تحب الله حبّاً حانياً دافئاً وتستشعر يسر الدين ورحمته في كل تكليف.',
    heartFruitEn:
      'Awakens warm, affectionate love for Allah and reveals the gentle ease of faith.',
    duaAr: 'يا رؤوف يا رحيم، خفّف عني ما أثقلني وارفق بي وبأهلي في الدنيا والآخرة.',
    duaEn: 'O Most Kind, Most Merciful, lighten what weighs upon me and treat me and my family with gentleness.',
    keywords: ['الرؤوف الرحيم', 'الرأفة', 'التيسير', 'rauf rahim'],
  },
];

export interface AsmaFoundationRule {
  id: string;
  number: number;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  evidenceAr: string;
  evidenceEn: string;
}

export const ASMA_FOUNDATION_RULES: AsmaFoundationRule[] = [
  {
    id: 'rule-ihsa-4-levels',
    number: 1,
    titleAr: 'مراتب «إحصاء» الأسماء الحسنى الأربع الموصلة للجنة',
    titleEn: 'The 4 Levels of “Enumerating” the 99 Names That Lead to Paradise',
    bodyAr:
      'بيّن الإمام النووي وابن القيم أن قوله ﷺ «من أحصاها دخل الجنة» لا يقتصر على مجرد العدّ باللسان، بل يشمل أربع مراتب متكاملة: (١) حفظ ألفاظها وتعدادها، (٢) فهم معانيها ومراد الله بها، (٣) الدعاء بها ثناءً ومسألةً ﴿فَادْعُوهُ بِهَا﴾، (٤) التخلّق بمقتضاها في القلب والسلوك كالرحمة والعدل والحلم والعفو.',
    bodyEn:
      'Imam al-Nawawi and Ibn al-Qayyim explained that “enumerating” the 99 Names comprises four stages: (1) memorizing them, (2) understanding their meanings, (3) invoking Allah through them in praise and Dua, and (4) embodying their ethical beauty in daily character.',
    evidenceAr: 'متفق عليه (البخاري ٢٧٣٦، ومسلم ٢٦٧٧)',
    evidenceEn: 'Agreed Upon (Sahih al-Bukhari 2736 & Sahih Muslim 2677)',
  },
  {
    id: 'rule-love-gateway',
    number: 2,
    titleAr: 'أسماء الله الحسنى هي أوسع بوابةٍ إلى «محبة الله» لذاته',
    titleEn: 'The Beautiful Names Are the Widest Gateway to Loving Allah for Himself',
    bodyAr:
      'القلب مفطورٌ على حبّ الكمال والجمال والإحسان؛ فكلما ازدادت معرفتك بأسماء الله — الرحمن، الودود، اللطيف، الكريم، البرّ، الشكور، العفوّ — امتلأ قلبك محبةً خالصةً لله وشوقاً إلى مناجاته، فتعبده حبّاً وتعظيماً لا مجرد أداءٍ روتينيّ.',
    bodyEn:
      'Hearts naturally love perfection, beauty, and kindness. The deeper you know Ar-Rahman, Al-Wadud, Al-Latif, Al-Karim, and Al-Barr, the more worship shifts from routine obligation into joyful, heartfelt love.',
    evidenceAr: '﴿وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِّلَّهِ﴾ — البقرة: ١٦٥',
    evidenceEn: '“But those who believe are stronger in love for Allah” (Al-Baqarah 2:165)',
  },
  {
    id: 'rule-tawqifiyyah',
    number: 3,
    titleAr: 'الأسماء الحسنى توقيفيةٌ على القرآن والسنّة الصحيحة',
    titleEn: 'Divine Names Are Grounded Strictly in Authentic Revelation',
    bodyAr:
      'لا يُسمّى الله تعالى إلّا بما سمّى به نفسه في كتابه أو صحّ عن نبيه ﷺ، مع تنزيهه المطلق عن مشابهة المخلوقين ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾، وأسماء الله غير محصورةٍ في التسعة والتسعين بل له أسماءٌ استأثر بها في علم الغيب عنده.',
    bodyEn:
      'Allah is named only by what He revealed in the Quran or authentic Sunnah, upholding absolute transcendence (“There is nothing like unto Him”). The 99 Names are a special blessed set, while Allah’s perfection has Names beyond human count.',
    evidenceAr: 'حديث «أو استأثرتَ به في علم الغيب عندك» — مسند أحمد (صحيح)',
    evidenceEn: 'Hadith of Distress: “...or kept exclusively in the knowledge of the Unseen with You” (Ahmad, Sahih)',
  },
  {
    id: 'rule-all-husna',
    number: 4,
    titleAr: 'كل أسماء الله «حسنى» بالغةٌ في الجمال والكمال غايته',
    titleEn: 'Every Name of Allah Is “Al-Husna”—Supremely Beautiful',
    bodyAr:
      'وصف الله أسماءه بـ «الحُسنى» أي أبلغ درجات الحُسن؛ فليس فيها اسمٌ يدل على نقصٍ أو قسوةٍ، بل حتى أسماء الجلال كـ «القابض» و«الضارّ» لا تُفرد وحدها في الذكر بل تُقرن بمقابلها كـ «الباسط» و«النافع» لتدلّ على كمال الحكمة والعدل.',
    bodyEn:
      'Allah calls His Names “Al-Husna” (most beautiful). Names of majesty like Al-Qabid or Ad-Darr are always paired with Al-Basit and An-Nafi’ to display complete balance, justice, and wisdom.',
    evidenceAr: '﴿وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا﴾ — الأعراف: ١٨٠',
    evidenceEn: '“To Allah belong the Most Beautiful Names, so invoke Him by them” (Al-A’raf 7:180)',
  },
  {
    id: 'rule-matching-dua',
    number: 5,
    titleAr: 'فنّ اختيار الاسم المناسب لحالك في الدعاء',
    titleEn: 'Matching the Right Divine Name to Your Moment in Dua',
    bodyAr:
      'من أعظم آداب الدعاء وإجابته أن تتوسل إلى الله بالاسم الموافق لحاجتك: فتقول عند طلب الرزق «يا رزّاق يا وهّاب»، وعند التوبة «يا غفور يا توّاب يا عفوّ»، وعند الكرب «يا حيّ يا قيّوم يا لطيف»، وعند الحيرة «يا عليم يا حكيم يا هادي».',
    bodyEn:
      'A beautiful Prophetic etiquette of Dua is calling upon Allah by the Name matching your need: Ar-Razzaq for provision, Al-Ghafur for forgiveness, Al-Hayy Al-Qayyum in distress, and Al-Hadi when seeking clarity.',
    evidenceAr: '﴿قُلِ ادْعُوا اللَّهَ أَوِ ادْعُوا الرَّحْمَٰنَ ۖ أَيًّا مَّا تَدْعُوا فَلَهُ الْأَسْمَاءُ الْحُسْنَىٰ﴾ — الإسراء: ١١٠',
    evidenceEn: '“Call upon Allah or call upon Ar-Rahman; whichever you call, to Him belong the Best Names” (Al-Isra 17:110)',
  },
  {
    id: 'rule-servant-share',
    number: 6,
    titleAr: 'التخلّق بأثر الأسماء دون تجاوز حدّ العبودية',
    titleEn: 'Reflecting Divine Ethics While Honoring Human Humility',
    bodyAr:
      'كما حرّر الإمام الغزالي في «المقصد الأسنى»: أسماء الرحمة والعفو والكرم والحِلم والعدل والصدق يتخلّق بها العبد بما يليق ببشريته، وأما أسماء الكبرياء والعظمة والخلق والمُلك المطلق فحظّ العبد منها أن يشهدها لله وحده فيتواضع ويعظّمه ويفتقر إليه.',
    bodyEn:
      'As Imam al-Ghazali clarified in Al-Maqsad al-Asna: believers reflect mercy, pardon, generosity, patience, and fairness within human measure, while majesty, creation, and sovereignty inspire pure humility and awe before Allah alone.',
    evidenceAr: 'المقصد الأسنى للإمام أبي حامد الغزالي · منهج الأزهر الشريف',
    evidenceEn: 'Imam al-Ghazali’s Al-Maqsad al-Asna · Al-Azhar Sunni Creed',
  },
];

export interface GreatestNameHighlight {
  id: string;
  namesAr: string;
  namesEn: string;
  relatedNumbers: number[];
  summaryAr: string;
  summaryEn: string;
  sourceAr: string;
  sourceEn: string;
}

export const ASMA_GREATEST_NAME_CARDS: GreatestNameHighlight[] = [
  {
    id: 'ism-hayy-qayyum',
    namesAr: 'اللَّهُ · الْحَيُّ · الْقَيُّومُ',
    namesEn: 'Allah · Al-Hayy · Al-Qayyum',
    relatedNumbers: [62, 63],
    summaryAr:
      'أشارت أحاديث حسنة وصحّحها جمعٌ من العلماء إلى أن اسم الله الأعظم في آية الكرسي وفاتحة آل عمران وطه، حيث يجتمع اسم الجلالة «الله» مع «الحيّ القيّوم».',
    summaryEn:
      'Authentic narrations point to the Greatest Name appearing in Ayat al-Kursi, the opening of Al-Imran, and Surah Ta-Ha—uniting Allah, Al-Hayy, and Al-Qayyum.',
    sourceAr: 'سنن أبي داود والترمذي وابن ماجه (حسّنه الألباني وغيره)',
    sourceEn: 'Sunan Abi Dawud, al-Tirmidhi & Ibn Majah',
  },
  {
    id: 'ism-ahad-samad',
    namesAr: 'الْوَاحِدُ · الْأَحَدُ · الصَّمَدُ',
    namesEn: 'Al-Wahid · Al-Ahad · As-Samad',
    relatedNumbers: [66, 67, 68],
    summaryAr:
      'سمع النبي ﷺ رجلاً يدعو: «اللهم إني أسألك بأني أشهد أنك أنت الله لا إله إلا أنت الأحد الصمد الذي لم يلد ولم يولد ولم يكن له كفواً أحد»، فقال ﷺ: «لقد سأل الله بالاسم الأعظم الذي إذا دُعي به أجاب».',
    summaryEn:
      'The Prophet ﷺ heard a man supplicating by Al-Ahad As-Samad and said: “He has indeed asked Allah by His Greatest Name, by which when called He answers.”',
    sourceAr: 'سنن أبي داود (١٤٩٣) والترمذي (٣٤٧٥) — حديث صحيح',
    sourceEn: 'Sunan Abi Dawud 1493 & al-Tirmidhi 3475 (Sahih)',
  },
  {
    id: 'ism-dhul-jalal',
    namesAr: 'الْمَنَّانُ · بَدِيعُ السَّمَاوَاتِ وَالْأَرْضِ · ذُو الْجَلَالِ وَالْإِكْرَامِ',
    namesEn: 'Al-Mannan · Badi’us-Samawati wal-Ard · Dhul-Jalali wal-Ikram',
    relatedNumbers: [95, 85],
    summaryAr:
      'دعا رجلٌ في المسجد بـ «يا منّان يا بديع السماوات والأرض يا ذا الجلال والإكرام يا حيّ يا قيّوم»، فقال ﷺ: «لقد دعا الله باسمه العظيم الذي إذا دُعي به أجاب وإذا سُئل به أعطى».',
    summaryEn:
      'When a Companion invoked Al-Mannan, Originator of the heavens and earth, Possessor of Majesty and Honor, the Prophet ﷺ confirmed he had invoked Allah by His Greatest Name.',
    sourceAr: 'سنن أبي داود (١٤٩٥) والنسائي (١٣٠٠) — حديث صحيح',
    sourceEn: 'Sunan Abi Dawud 1495 & al-Nasa’i 1300 (Sahih)',
  },
];

export interface AsmaExpansionUiStrings {
  tabPairingsAndRules: string;
  heartImpactTitle: string;
  contemplationActionTitle: string;
  pairedNamesLabel: string;
  jibrilRecitationNote: string;
  exportImage: string;
  exportPdf: string;
  pageLabel: (current: number, total: number) => string;
  prevPage: string;
  nextPage: string;
  pairingsSectionTitle: string;
  pairingsSectionSubtitle: string;
  rulesSectionTitle: string;
  rulesSectionSubtitle: string;
  greatestNameTitle: string;
  greatestNameSubtitle: string;
  openGreatestNameDuasBtn: string;
  openNameBtn: string;
  pairingSecretLabel: string;
  pairingHeartFruitLabel: string;
}

export const ASMA_EXPANSION_UI_9: Record<AppLocale, AsmaExpansionUiStrings> = {
  ar: {
    tabPairingsAndRules: 'مقترنات الأسماء وقواعد الفهم',
    heartImpactTitle: 'أثر الاسم في القلب ومحبة الله',
    contemplationActionTitle: 'وقفة التدبّر والعمل اليومي',
    pairedNamesLabel: 'أسماء مقترنة ومقاربة — انتقل للتدبّر:',
    jibrilRecitationNote: 'التشغيل الصوتي يتلو الشاهد القرآني بصوت الشيخ محمد جبريل ثم يقرأ الشرح والأثر الإيماني والدعاء.',
    exportImage: 'بطاقة HD',
    exportPdf: 'حفظ PDF',
    pageLabel: (c, t) => `صفحة ${c} من ${t}`,
    prevPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    pairingsSectionTitle: 'مقترنات أسماء الله الحسنى في القرآن الكريم (١٠ ملفات)',
    pairingsSectionSubtitle:
      'أسرار اقتران اسمين من أسماء الله في الآيات القرآنية: كيف يوازن القرآن بين القوة والحكمة، والمغفرة والمحبة، واللطف والخبرة.',
    rulesSectionTitle: 'القواعد الست لفهم وإحصاء أسماء الله الحسنى',
    rulesSectionSubtitle:
      'ضوابط منهجية محرّرة وفق الأزهر الشريف و«المقصد الأسنى» للغزالي ومنهج ابن القيم.',
    greatestNameTitle: 'الاسم الأعظم لله تعالى وصلته بالأسماء الحسنى',
    greatestNameSubtitle:
      'الأحاديث الصحيحة التي بشّر فيها النبي ﷺ بالاسم الأعظم الذي إذا دُعي الله به أجاب.',
    openGreatestNameDuasBtn: 'افتح أدعية الاسم الأعظم الكاملة في قسم الأذكار',
    openNameBtn: 'افتح تدبّر الاسم',
    pairingSecretLabel: 'سرّ الاقتران القرآني',
    pairingHeartFruitLabel: 'أثره في القلب ومحبة الله',
  },
  en: {
    tabPairingsAndRules: 'Paired Names & Rules',
    heartImpactTitle: 'Impact on the Heart & Love of Allah',
    contemplationActionTitle: 'Today’s Contemplation & Worship Step',
    pairedNamesLabel: 'Paired & Related Names — Explore Next:',
    jibrilRecitationNote: 'Audio recites the Quranic verse with Sheikh Muhammad Jibril, followed by the explanation, heart reflection, and Dua.',
    exportImage: 'HD Card',
    exportPdf: 'Save PDF',
    pageLabel: (c, t) => `Page ${c} of ${t}`,
    prevPage: 'Previous Page',
    nextPage: 'Next Page',
    pairingsSectionTitle: 'Quranic Pairings of the Beautiful Names (10 Studies)',
    pairingsSectionSubtitle:
      'Discover why the Quran pairs two Names together—balancing power with wisdom, forgiveness with love, and subtlety with awareness.',
    rulesSectionTitle: '6 Golden Rules for Understanding & Living the 99 Names',
    rulesSectionSubtitle:
      'Scholarly principles grounded in Al-Azhar creed, Imam al-Ghazali’s Al-Maqsad al-Asna, and Ibn al-Qayyim.',
    greatestNameTitle: 'Allah’s Greatest Name (Al-Ism al-A’zam)',
    greatestNameSubtitle:
      'Authentic Prophetic narrations highlighting the Greatest Name by which supplications are answered.',
    openGreatestNameDuasBtn: 'Open Full Greatest Name Duas in Adhkar',
    openNameBtn: 'Explore Name',
    pairingSecretLabel: 'Secret of the Quranic Pairing',
    pairingHeartFruitLabel: 'Fruit in the Heart & Love of Allah',
  },
  es: {
    tabPairingsAndRules: 'Nombres Pareados y Reglas',
    heartImpactTitle: 'Impacto en el Corazón y Amor a Allah',
    contemplationActionTitle: 'Reflexión y Acción Diaria',
    pairedNamesLabel: 'Nombres relacionados — Explorar:',
    jibrilRecitationNote: 'El audio recita el versículo coránico con el Sheij Muhammad Jibril seguido de la explicación y súplica.',
    exportImage: 'Tarjeta HD',
    exportPdf: 'Guardar PDF',
    pageLabel: (c, t) => `Página ${c} de ${t}`,
    prevPage: 'Página anterior',
    nextPage: 'Página siguiente',
    pairingsSectionTitle: 'Parejas Coránicas de los Nombres de Allah (10 Estudios)',
    pairingsSectionSubtitle: 'El secreto espiritual de emparejar dos Nombres Divinos en el Corán.',
    rulesSectionTitle: '6 Reglas de Oro para Comprender los 99 Nombres',
    rulesSectionSubtitle: 'Principios académicos de Al-Azhar, al-Ghazali e Ibn al-Qayyim.',
    greatestNameTitle: 'El Nombre Más Grande de Allah (Al-Ism al-A’zam)',
    greatestNameSubtitle: 'Narraciones proféticas auténticas sobre el Nombre Supremo.',
    openGreatestNameDuasBtn: 'Abrir Súplicas del Nombre Supremo',
    openNameBtn: 'Explorar Nombre',
    pairingSecretLabel: 'Secreto del emparejamiento coránico',
    pairingHeartFruitLabel: 'Fruto en el corazón',
  },
  fr: {
    tabPairingsAndRules: 'Noms Associés & Règles',
    heartImpactTitle: 'Impact sur le Cœur & Amour d’Allah',
    contemplationActionTitle: 'Action & Méditation du Jour',
    pairedNamesLabel: 'Noms associés — Explorer ensuite :',
    jibrilRecitationNote: 'L’audio récite le verset avec Cheikh Muhammad Jibril puis lit l’explication et l’invocation.',
    exportImage: 'Carte HD',
    exportPdf: 'Exporter PDF',
    pageLabel: (c, t) => `Page ${c} sur ${t}`,
    prevPage: 'Page précédente',
    nextPage: 'Page suivante',
    pairingsSectionTitle: 'Couples Coraniques des Beaux Noms (10 Études)',
    pairingsSectionSubtitle: 'Le secret de l’association de deux Noms d’Allah dans le Coran.',
    rulesSectionTitle: '6 Règles d’Or pour Comprendre et Vivre les 99 Noms',
    rulesSectionSubtitle: 'Principes d’Al-Azhar, d’al-Ghazali et d’Ibn al-Qayyim.',
    greatestNameTitle: 'Le Plus Grand Nom d’Allah (Al-Ism al-A’zam)',
    greatestNameSubtitle: 'Récits prophétiques authentiques sur le Nom Suprême.',
    openGreatestNameDuasBtn: 'Ouvrir les Invocations du Nom Suprême',
    openNameBtn: 'Explorer ce Nom',
    pairingSecretLabel: 'Secret de l’association coranique',
    pairingHeartFruitLabel: 'Fruit dans le cœur',
  },
  nl: {
    tabPairingsAndRules: 'Gepaarde Namen & Regels',
    heartImpactTitle: 'Effect op het Hart & Liefde voor Allah',
    contemplationActionTitle: 'Dagelijkse Reflectie & Actie',
    pairedNamesLabel: 'Verwante Namen — Bekijk ook:',
    jibrilRecitationNote: 'Audio reciteert het Koranvers met Sheikh Muhammad Jibril gevolgd door de uitleg en smeekbede.',
    exportImage: 'HD-Kaart',
    exportPdf: 'PDF Opslaan',
    pageLabel: (c, t) => `Pagina ${c} van ${t}`,
    prevPage: 'Vorige pagina',
    nextPage: 'Volgende pagina',
    pairingsSectionTitle: 'Koranische Paren van de Schone Namen (10 Studies)',
    pairingsSectionSubtitle: 'De wijsheid achter het samen noemen van twee Namen van Allah in de Koran.',
    rulesSectionTitle: '6 Gouden Regels voor de 99 Namen',
    rulesSectionSubtitle: 'Geleerdenprincipes van Al-Azhar, al-Ghazali en Ibn al-Qayyim.',
    greatestNameTitle: 'De Grootste Naam van Allah (Al-Ism al-A’zam)',
    greatestNameSubtitle: 'Authentieke overleveringen over de Grootste Naam.',
    openGreatestNameDuasBtn: 'Open Smeekbeden van de Grootste Naam',
    openNameBtn: 'Open Naam',
    pairingSecretLabel: 'Geheim van de koppeling',
    pairingHeartFruitLabel: 'Vrucht voor het hart',
  },
  de: {
    tabPairingsAndRules: 'Namenspaare & Regeln',
    heartImpactTitle: 'Wirkung aufs Herz & Liebe zu Allah',
    contemplationActionTitle: 'Tägliche Besinnung & Praxis',
    pairedNamesLabel: 'Verwandte Namen — Weiterlesen:',
    jibrilRecitationNote: 'Audio rezitiert den Koranvers mit Scheich Muhammad Jibril gefolgt von Erklärung und Bittgebet.',
    exportImage: 'HD-Karte',
    exportPdf: 'PDF Speichern',
    pageLabel: (c, t) => `Seite ${c} von ${t}`,
    prevPage: 'Vorherige Seite',
    nextPage: 'Nächste Seite',
    pairingsSectionTitle: 'Koranische Namenspaare Allahs (10 Studien)',
    pairingsSectionSubtitle: 'Die Weisheit hinter gepaarten Namen wie Al-Ghafur Ar-Rahim und Al-Aziz Al-Hakim.',
    rulesSectionTitle: '6 Goldene Regeln zum Verständnis der 99 Namen',
    rulesSectionSubtitle: 'Grundlagen nach Al-Azhar, al-Ghazali und Ibn al-Qayyim.',
    greatestNameTitle: 'Der Größte Name Allahs (Al-Ism al-A’zam)',
    greatestNameSubtitle: 'Authentische Überlieferungen zum Höchsten Namen.',
    openGreatestNameDuasBtn: 'Bittgebete des Größten Namens öffnen',
    openNameBtn: 'Namen öffnen',
    pairingSecretLabel: 'Geheimnis der koranischen Paarung',
    pairingHeartFruitLabel: 'Frucht im Herzen',
  },
  tr: {
    tabPairingsAndRules: 'İkili İsimler ve Kurallar',
    heartImpactTitle: 'Kalpteki Etkisi ve Allah Sevgisi',
    contemplationActionTitle: 'Günlük Tefekkür ve Uygulama',
    pairedNamesLabel: 'Birlikte Anılan İsimler — Keşfet:',
    jibrilRecitationNote: 'Seslendirme önce Şeyh Muhammed Cibril ile ayeti tilavet eder, ardından açıklama ve duayı okur.',
    exportImage: 'HD Kart',
    exportPdf: 'PDF Kaydet',
    pageLabel: (c, t) => `Sayfa ${c} / ${t}`,
    prevPage: 'Önceki Sayfa',
    nextPage: 'Sonraki Sayfa',
    pairingsSectionTitle: 'Kur’an’da Birlikte Geçen Esmâ İkilileri (10 İnceleme)',
    pairingsSectionSubtitle: 'Gafûr-Rahîm, Azîz-Hakîm, Latîf-Habîr gibi ikili isimlerin hikmeti.',
    rulesSectionTitle: 'Esmâü’l-Hüsnâ’yı Anlamanın 6 Altın Kuralı',
    rulesSectionSubtitle: 'El-Ezher, İmam Gazâlî ve İbnü’l-Kayyim metodolojisine göre.',
    greatestNameTitle: 'İsm-i A’zam ve Esmâü’l-Hüsnâ İlişkisi',
    greatestNameSubtitle: 'Kendisiyle dua edildiğinde kabul olunan İsm-i A’zam hadisleri.',
    openGreatestNameDuasBtn: 'İsm-i A’zam Dualarını Aç',
    openNameBtn: 'İsmi İncele',
    pairingSecretLabel: 'Kur’an’daki Birliktelik Sırrı',
    pairingHeartFruitLabel: 'Kalpteki Meyvesi',
  },
  id: {
    tabPairingsAndRules: 'Pasangan Asma & Kaidah',
    heartImpactTitle: 'Pengaruh di Hati & Cinta kepada Allah',
    contemplationActionTitle: 'Langkah Tadabbur & Amal Hari Ini',
    pairedNamesLabel: 'Asma yang Berkaitan — Pelajari:',
    jibrilRecitationNote: 'Audio melantunkan ayat Al-Quran oleh Syekh Muhammad Jibril dilanjutkan penjelasan dan doa.',
    exportImage: 'Kartu HD',
    exportPdf: 'Simpan PDF',
    pageLabel: (c, t) => `Halaman ${c} dari ${t}`,
    prevPage: 'Halaman Sebelumnya',
    nextPage: 'Halaman Berikutnya',
    pairingsSectionTitle: 'Pasangan Asmaul Husna dalam Al-Quran (10 Kajian)',
    pairingsSectionSubtitle: 'Rahasia indahnya penyandingan dua Asma seperti Al-Ghafur Ar-Rahim dan Al-Aziz Al-Hakim.',
    rulesSectionTitle: '6 Kaidah Emas Memahami & Mengamalkan 99 Asmaul Husna',
    rulesSectionSubtitle: 'Disusun berdasarkan manhaj Al-Azhar, Imam al-Ghazali, dan Ibnul Qayyim.',
    greatestNameTitle: 'Ismul A’zham (Nama Allah yang Paling Agung)',
    greatestNameSubtitle: 'Hadis-hadis sahih tentang Nama Agung yang mengabulkan doa.',
    openGreatestNameDuasBtn: 'Buka Doa Ismul A’zham Lengkap',
    openNameBtn: 'Buka Kajian Asma',
    pairingSecretLabel: 'Rahasia Penyandingan Ayat',
    pairingHeartFruitLabel: 'Buah Iman di Hati',
  },
  it: {
    tabPairingsAndRules: 'Nomi Associati e Regole',
    heartImpactTitle: 'Effetto sul Cuore e Amore per Allah',
    contemplationActionTitle: 'Riflessione e Azione Quotidiana',
    pairedNamesLabel: 'Nomi correlati — Esplora:',
    jibrilRecitationNote: 'L’audio recita il versetto coranico con lo Sceicco Muhammad Jibril seguito dalla spiegazione e supplica.',
    exportImage: 'Scheda HD',
    exportPdf: 'Salva PDF',
    pageLabel: (c, t) => `Pagina ${c} di ${t}`,
    prevPage: 'Pagina precedente',
    nextPage: 'Pagina successiva',
    pairingsSectionTitle: 'Coppie Coraniche dei Nomi di Allah (10 Studi)',
    pairingsSectionSubtitle: 'La saggezza nell’abbinare due Nomi Divini nel Corano.',
    rulesSectionTitle: '6 Regole d’Oro per Comprendere i 99 Nomi',
    rulesSectionSubtitle: 'Principi secondo Al-Azhar, al-Ghazali e Ibn al-Qayyim.',
    greatestNameTitle: 'Il Nome Più Grande di Allah (Al-Ism al-A’zam)',
    greatestNameSubtitle: 'Narrazioni profetiche autentiche sul Nome Supremo.',
    openGreatestNameDuasBtn: 'Apri le Suppliche del Nome Supremo',
    openNameBtn: 'Esplora Nome',
    pairingSecretLabel: 'Segreto dell’abbinamento coranico',
    pairingHeartFruitLabel: 'Frutto nel cuore',
  },
};
