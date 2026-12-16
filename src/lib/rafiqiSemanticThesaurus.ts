import { normalizeArabicText } from './arabicSearch';

/**
 * Al-Zahid Rafiqi Universal Semantic Word & Meaning Thesaurus
 *
 * Maps single words, colloquial Arabic/Egyptian phrases, emotions, book names,
 * and English concepts to canonical Islamic knowledge terms across all encyclopedias.
 * Enables Rafiqi to understand intent from a single word or everyday expression and
 * surface the closest verified answers across Al-Zahid.
 */
export interface SemanticConceptCluster {
  id: string;
  labelAr: string;
  labelEn: string;
  triggers: string[];
  expandedTermsAr: string[];
  expandedTermsEn: string[];
}

export const RAFIQI_SEMANTIC_CLUSTERS: SemanticConceptCluster[] = [
  {
    id: 'love_of_allah',
    labelAr: 'محبّة الله والطريق إلى الله',
    labelEn: 'Love of Allah & Path to Allah',
    triggers: [
      'حب الله',
      'محبة الله',
      'أحب ربنا',
      'احب ربنا',
      'الطريق الى الله',
      'الطريق إلى الله',
      'القرب من الله',
      'اقرب من ربنا',
      'قريب من ربنا',
      'حلاوة الإيمان',
      'حلاوة الايمان',
      'love of allah',
      'loving allah',
      'path to allah',
      'closeness to allah',
      'sweetness of faith',
    ],
    expandedTermsAr: ['محبة الله', 'الطريق إلى الله', 'مدارج السالكين', 'الودود', 'الأنس بالله', 'الشوق', 'الرضا'],
    expandedTermsEn: ['love of allah', 'path to allah', 'al-wadud', 'intimacy', 'madarij'],
  },
  {
    id: 'intimacy_loneliness',
    labelAr: 'الأُنس بالله وعلاج الوحشة والقلق',
    labelEn: 'Intimacy With Allah, Loneliness & Anxiety Relief',
    triggers: [
      'الأنس',
      'الانس',
      'وحشة',
      'وحيد',
      'وحدة',
      'مخنوق',
      'متضايق',
      'تعبان نفسيا',
      'مهموم',
      'هم',
      'ضيق',
      'قلق',
      'اكتئاب',
      'خوف',
      'طمأنينة',
      'سكينة',
      'خلوة',
      'مناجاة',
      'loneliness',
      'lonely',
      'anxious',
      'anxiety',
      'depressed',
      'stressed',
      'inner peace',
      'intimacy with allah',
      'uns',
    ],
    expandedTermsAr: ['الأنس بالله', 'طمأنينة القلب', 'علاج القلق', 'السجود', 'الذكر', 'المناجاة'],
    expandedTermsEn: ['intimacy', 'serenity', 'anxiety cure', 'remembrance', 'tranquility'],
  },
  {
    id: 'longing_hope',
    labelAr: 'الشوق وحُسن الظنّ بالله',
    labelEn: 'Longing & Thinking Well of Allah',
    triggers: [
      'الشوق',
      'شوق',
      'مشتاق',
      'حسن الظن',
      'متفائل',
      'تفاؤل',
      'أمل',
      'امل',
      'رجاء',
      'لقاء الله',
      'longing',
      'shawq',
      'hope',
      'optimism',
      'husn al zann',
    ],
    expandedTermsAr: ['الشوق إلى لقاء الله', 'حسن الظن بالله', 'الرجاء', 'أنا عند ظن عبدي بي'],
    expandedTermsEn: ['longing', 'good expectations of allah', 'hope'],
  },
  {
    id: 'contentment_rida',
    labelAr: 'الرضا والقناعة والتسليم',
    labelEn: 'Contentment & Inner Peace With Decree',
    triggers: [
      'الرضا',
      'رضا',
      'راضي',
      'قناعة',
      'القناعة',
      'تسليم',
      'مكتوب',
      'قدر',
      'الابتلاء',
      'ابتلاء',
      'بلاء',
      'مصيبة',
      'contentment',
      'rida',
      'acceptance',
      'decree',
      'hardship',
      'trial',
    ],
    expandedTermsAr: ['الرضا عن الله', 'القناعة', 'الصبر الجميل', 'القدر', 'السكينة'],
    expandedTermsEn: ['contentment', 'rida', 'patience', 'decree'],
  },
  {
    id: 'tawbah_repentance',
    labelAr: 'التوبة والإنابة ومغفرة الذنوب',
    labelEn: 'Repentance, Return & Forgiveness',
    triggers: [
      'توبة',
      'التوبة',
      'أتوب',
      'اتوب',
      'ذنب',
      'ذنوب',
      'معصية',
      'غلطت',
      'ندمان',
      'ندم',
      'استغفار',
      'مغفرة',
      'إنابة',
      'انابة',
      'يأس',
      'قنوط',
      'repentance',
      'tawbah',
      'forgiveness',
      'sin',
      'guilt',
      'despair',
    ],
    expandedTermsAr: ['التوبة والإنابة', 'التوبة النصوح', 'الغفور الرحيم', 'التواب', 'العفو', 'مغفرة الذنوب'],
    expandedTermsEn: ['repentance', 'tawbah', 'forgiveness', 'al-ghafur', 'al-tawwab'],
  },
  {
    id: 'tawakkul_sustenance',
    labelAr: 'التوكّل والرزق والعمل',
    labelEn: 'Tawakkul, Provision & Work',
    triggers: [
      'توكل',
      'التوكل',
      'تواكل',
      'رزق',
      'الرزق',
      'الفلوس',
      'الشغل',
      'العمل',
      'فقر',
      'الافتقار',
      'الوكيل',
      'حسبي الله',
      'tawakkul',
      'reliance',
      'trust in allah',
      'provision',
      'rizq',
      'sustenance',
    ],
    expandedTermsAr: ['التوكل والافتقار إلى الله', 'طريق الهجرتين', 'التوكل مقابل التواكل', 'الرزاق', 'الوكيل'],
    expandedTermsEn: ['tawakkul', 'reliance on allah', 'al-razzaq', 'al-wakil'],
  },
  {
    id: 'sincerity_khushu',
    labelAr: 'الإخلاص والخشوع والحياء',
    labelEn: 'Sincerity, Khushu’ & Modesty',
    triggers: [
      'إخلاص',
      'اخلاص',
      'مخلص',
      'رياء',
      'الرياء',
      'خشوع',
      'الخشوع',
      'سرحان في الصلاة',
      'سرحت في الصلاة',
      'حياء',
      'الحياء',
      'مراقبة',
      'إحسان',
      'احسان',
      'ikhlas',
      'sincerity',
      'khushu',
      'focus in prayer',
      'haya',
      'modesty',
      'ihsan',
    ],
    expandedTermsAr: ['الإخلاص والمراقبة والإحسان', 'الحياء والخشوع', 'أسرار الصلاة', 'الرياء'],
    expandedTermsEn: ['sincerity', 'ikhlas', 'khushu', 'ihsan', 'haya'],
  },
  {
    id: 'love_prophet_shamail',
    labelAr: 'حبّ رسول الله ﷺ والشمائل والأخلاق',
    labelEn: 'Love of the Prophet ﷺ, Shama’il & Character',
    triggers: [
      'حب الرسول',
      'حب النبي',
      'في حب رسول الله',
      'وصف الرسول',
      'وصف النبي',
      'شكل النبي',
      'طباع الرسول',
      'اخلاق الرسول',
      'أخلاق الرسول',
      'الشمائل',
      'الشمائل المحمدية',
      'الشفا',
      'نضرة النعيم',
      'زاد المعاد',
      'الصلاة على النبي',
      'ابتسامة النبي',
      'تواضع النبي',
      'love of the prophet',
      'shamail',
      'al-shifa',
      'nadrat al-naim',
      'zad al-maad',
      'prophet character',
      'salawat',
    ],
    expandedTermsAr: ['الشمائل المحمدية', 'الشفا بتعريف حقوق المصطفى', 'نضرة النعيم', 'زاد المعاد', 'حب رسول الله', 'الصلاة على النبي'],
    expandedTermsEn: ['shamail', 'al-shifa', 'nadrat al-naim', 'zad al-maad', 'love of prophet'],
  },
  {
    id: 'ihya_classical_books',
    labelAr: 'إحياء علوم الدين وكتب التزكية الكبرى',
    labelEn: 'Ihya’ Ulum al-Din & Classical Heart Books',
    triggers: [
      'إحياء علوم الدين',
      'احياء علوم الدين',
      'الإحياء',
      'الاحياء',
      'ربع العبادات',
      'ربع العادات',
      'ربع المهلكات',
      'ربع المنجيات',
      'مدارج السالكين',
      'طريق الهجرتين',
      'الداء والدواء',
      'الجواب الكافي',
      'الطب النبوي',
      'لأنك الله',
      'لانك الله',
      'كيف نعامل الله',
      'ihya',
      'ihya ulum al din',
      'madarij',
      'tariq al hijratayn',
      'daa wa dawaa',
      'prophetic medicine',
    ],
    expandedTermsAr: ['إحياء علوم الدين', 'ربع المنجيات', 'مدارج السالكين', 'طريق الهجرتين', 'الداء والدواء', 'زاد المعاد'],
    expandedTermsEn: ['ihya', 'madarij al-salikin', 'tariq al-hijratayn', 'al-daa wa al-dawaa', 'zad al-maad'],
  },
  {
    id: 'heart_diseases_emotions',
    labelAr: 'أمراض القلوب (الحسد، الغضب، الكبر، الغيبة)',
    labelEn: 'Heart Ailments (Envy, Anger, Pride, Backbiting)',
    triggers: [
      'حسد',
      'الحسد',
      'محسود',
      'عين',
      'غضب',
      'الغضب',
      'عصبي',
      'متعصب',
      'كبر',
      'الكبر',
      'غرور',
      'غيبة',
      'الغيبة',
      'نميمة',
      'تسويف',
      'كسل',
      'غفلة',
      'حقد',
      'سلامة الصدر',
      'envy',
      'jealousy',
      'anger',
      'pride',
      'arrogance',
      'backbiting',
      'procrastination',
      'heedlessness',
    ],
    expandedTermsAr: ['علاج الحسد', 'علاج الغضب', 'علاج الكبر', 'آفات اللسان', 'الغيبة', 'التسويف', 'سلامة الصدر'],
    expandedTermsEn: ['envy cure', 'anger cure', 'pride', 'backbiting', 'heart healing'],
  },
  {
    id: 'everyday_etiquette',
    labelAr: 'الآداب النبوية اليومية والتعاملات',
    labelEn: 'Everyday Prophetic Etiquette & Social Manners',
    triggers: [
      'أدب',
      'ادب',
      'آداب',
      'اداب',
      'الأكل',
      'الطعام',
      'الجار',
      'جيران',
      'الضيف',
      'الضيافة',
      'الاستئذان',
      'السوشيال ميديا',
      'الإنترنت',
      'النت',
      'مريض',
      'عيادة المريض',
      'الحيوان',
      'الرفق',
      'جبر الخواطر',
      'table manners',
      'neighbors',
      'hospitality',
      'visiting the sick',
      'digital etiquette',
      'animals',
      'etiquette',
    ],
    expandedTermsAr: ['الآداب النبوية', 'آداب الطعام', 'حق الجار', 'الضيافة', 'عيادة المريض', 'التواصل الرقمي', 'الرفق بالحيوان'],
    expandedTermsEn: ['prophetic etiquette', 'dining', 'neighbors', 'hospitality', 'digital etiquette'],
  },
  {
    id: 'family_parents_marriage',
    labelAr: 'الأسرة وبرّ الوالدين والزواج',
    labelEn: 'Family, Parents & Marriage',
    triggers: [
      'بر الوالدين',
      'أمي',
      'امي',
      'أبي',
      'ابي',
      'الوالدين',
      'زوجتي',
      'زوجي',
      'الزواج',
      'الأسرة',
      'الأبناء',
      'تربية الأولاد',
      'صلة الرحم',
      'parents',
      'mother',
      'father',
      'marriage',
      'family',
      'children',
      'kinship',
    ],
    expandedTermsAr: ['بر الوالدين', 'آداب النكاح', 'المودة والرحمة', 'الأسرة المسلمة', 'صلة الرحم'],
    expandedTermsEn: ['honoring parents', 'marriage', 'family', 'raising children'],
  },
  {
    id: 'patience_gratitude',
    labelAr: 'الصبر والشكر والبركة',
    labelEn: 'Patience, Gratitude & Blessing',
    triggers: [
      'صبر',
      'الصبر',
      'صابر',
      'شكر',
      'الشكر',
      'الحمد',
      'نعمة',
      'النعم',
      'بركة',
      'البركة',
      'patience',
      'sabr',
      'gratitude',
      'shukr',
      'thankfulness',
      'blessing',
    ],
    expandedTermsAr: ['الشكر والصبر', 'نصفا الإيمان', 'الصبر الجميل', 'الشكور', 'الحمد'],
    expandedTermsEn: ['gratitude', 'patience', 'shukr', 'sabr'],
  },
];

export interface SemanticExpansionResult {
  matchedConcepts: Array<{ id: string; labelAr: string; labelEn: string }>;
  expandedQueryAr: string;
  expandedQueryEn: string;
  allExpandedTerms: string[];
  isShortWordQuery: boolean;
}

/**
 * Analyzes any user query (including a single Arabic/English word or colloquial phrase)
 * and enriches it with semantically aligned Islamic concepts and synonyms.
 */
export function expandRafiqiSemanticQuery(rawQuery: string): SemanticExpansionResult {
  const norm = normalizeArabicText(rawQuery);
  const low = rawQuery.trim().toLowerCase();
  const tokens = norm.split(/\s+/).filter(Boolean);
  const isShortWordQuery = tokens.length >= 1 && tokens.length <= 3;

  const matchedConcepts: Array<{ id: string; labelAr: string; labelEn: string }> = [];
  const termsAr = new Set<string>();
  const termsEn = new Set<string>();

  for (const cluster of RAFIQI_SEMANTIC_CLUSTERS) {
    const hit = cluster.triggers.some((tr) => {
      const ntr = normalizeArabicText(tr);
      const ltr = tr.toLowerCase();
      if (!ntr && !ltr) return false;
      if (ntr.length >= 3 && (norm === ntr || norm.includes(ntr))) return true;
      if (ltr.length >= 3 && low.includes(ltr)) return true;
      // Single-word exact token match for short triggers like "هم" or "حب"
      if (tokens.includes(ntr)) return true;
      return false;
    });

    if (hit) {
      matchedConcepts.push({
        id: cluster.id,
        labelAr: cluster.labelAr,
        labelEn: cluster.labelEn,
      });
      cluster.expandedTermsAr.forEach((t) => termsAr.add(t));
      cluster.expandedTermsEn.forEach((t) => termsEn.add(t));
    }
  }

  const expandedArList = Array.from(termsAr);
  const expandedEnList = Array.from(termsEn);

  return {
    matchedConcepts,
    expandedQueryAr: [rawQuery, ...expandedArList].join(' '),
    expandedQueryEn: [rawQuery, ...expandedEnList].join(' '),
    allExpandedTerms: [...expandedArList, ...expandedEnList],
    isShortWordQuery,
  };
}
