import type { AppLocale } from '../i18n/languages';
import { VERIFIED_FATWAS_PART_2 } from './verifiedFatwasPart2';
import { VERIFIED_FATWAS_PART_3 } from './verifiedFatwasPart3';

export type FatwaAuthorityId =
  | 'grand_imam_tayeb'
  | 'dar_ifta'
  | 'azhar_fatwa'
  | 'international_academy'
  | 'abroad_minorities'
  | 'grand_scholars';

export type FatwaCategoryId =
  | 'worship'
  | 'fasting_itikaf'
  | 'hajj_umrah'
  | 'transactions'
  | 'medical'
  | 'family'
  | 'oaths_vows'
  | 'abroad'
  | 'contemporary';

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

export interface FatwaAuthorityMeta {
  id: FatwaAuthorityId | 'all';
  ar: string;
  en: string;
  labels: Record<AppLocale, string>;
  subtitleAr: string;
  subtitleEn: string;
}

export interface FatwaCategoryMeta {
  id: FatwaCategoryId | 'all';
  ar: string;
  en: string;
  labels: Record<AppLocale, string>;
}

export const FATWA_AUTHORITIES: FatwaAuthorityMeta[] = [
  {
    id: 'all',
    ar: 'جميع الموسوعات والجهات',
    en: 'All Authorities',
    labels: {
      ar: 'جميع الموسوعات والجهات',
      en: 'All Authorities',
      fr: 'Toutes les institutions',
      es: 'Todas las instituciones',
      de: 'Alle Gremien',
      tr: 'Tüm Kurumlar',
      id: 'Semua Lembaga',
      it: 'Tutte le istituzioni',
      nl: 'Alle instanties',
    },
    subtitleAr: 'الموسوعة الجامعة للفتاوى الموثّقة',
    subtitleEn: 'Complete Verified Fatwa Library',
  },
  {
    id: 'grand_imam_tayeb',
    ar: 'الإمام الأكبر أ.د. أحمد الطيب',
    en: 'Grand Imam Dr. Ahmed el-Tayeb',
    labels: {
      ar: 'الإمام الأكبر أ.د. أحمد الطيب',
      en: 'Grand Imam Dr. Ahmed el-Tayeb',
      fr: 'Grand Imam Dr Ahmed el-Tayeb',
      es: 'Gran Imán Dr. Ahmed el-Tayeb',
      de: 'Großimam Dr. Ahmed el-Tayeb',
      tr: 'Büyük İmam Dr. Ahmed et-Tayyib',
      id: 'Imam Besar Dr. Ahmed el-Tayeb',
      it: 'Grande Imam Dr. Ahmed el-Tayeb',
      nl: 'Grootimam Dr. Ahmed el-Tayeb',
    },
    subtitleAr: 'شيخ الأزهر الشريف — فتاوى وبيانات موثّقة',
    subtitleEn: 'Sheikh of Al-Azhar — Verified Rulings',
  },
  {
    id: 'dar_ifta',
    ar: 'دار الإفتاء المصرية وكبار المفتين',
    en: 'Dar al-Ifta al-Misriyyah',
    labels: {
      ar: 'دار الإفتاء المصرية وكبار المفتين',
      en: 'Dar al-Ifta al-Misriyyah',
      fr: 'Dar al-Ifta d’Égypte',
      es: 'Dar al-Ifta de Egipto',
      de: 'Dar al-Ifta Ägypten',
      tr: 'Mısır Darülifta Kurumu',
      id: 'Dar al-Ifta Mesir',
      it: 'Dar al-Ifta d’Egitto',
      nl: 'Dar al-Ifta Egypte',
    },
    subtitleAr: 'شلتوت، جاد الحق، طنطاوي، شوقي علام، نظير عياد',
    subtitleEn: 'Shaltout, Gad al-Haq, Tantawy, Shawki Allam, Nazir Ayyad',
  },
  {
    id: 'azhar_fatwa',
    ar: 'مركز الأزهر العالمي للفتوى',
    en: 'Al-Azhar Global Fatwa Center',
    labels: {
      ar: 'مركز الأزهر العالمي للفتوى',
      en: 'Al-Azhar Global Fatwa Center',
      fr: 'Centre Mondial de Fatwa d’Al-Azhar',
      es: 'Centro Global de Fatwa de Al-Azhar',
      de: 'Weltweites Fatwa-Zentrum Al-Azhar',
      tr: 'El-Ezher Küresel Fetva Merkezi',
      id: 'Pusat Fatwa Global Al-Azhar',
      it: 'Centro Globale Fatwa di Al-Azhar',
      nl: 'Al-Azhar Wereldwijd Fatwa-Centrum',
    },
    subtitleAr: 'ووحدة لمّ الشمل وفتاوى الشباب والفضاء الرقمي',
    subtitleEn: 'Family Unity, Youth & Digital Ethics',
  },
  {
    id: 'international_academy',
    ar: 'مجمع الفقه الإسلامي الدولي',
    en: 'International Islamic Fiqh Academy',
    labels: {
      ar: 'مجمع الفقه الإسلامي الدولي',
      en: 'International Islamic Fiqh Academy',
      fr: 'Académie Internationale du Fiqh (OCI)',
      es: 'Academia Internacional de Fiqh (OCI)',
      de: 'Internationale Fiqh-Akademie (OIC)',
      tr: 'Uluslararası İslam Fıkıh Akademisi',
      id: 'Akademi Fikih Islam Internasional',
      it: 'Accademia Internazionale di Fiqh (OIC)',
      nl: 'Internationale Islamitische Fiqh-Academie',
    },
    subtitleAr: 'قرارات منظمة التعاون الإسلامي (جدة)',
    subtitleEn: 'OIC Collective Resolutions (Jeddah)',
  },
  {
    id: 'abroad_minorities',
    ar: 'فقه المغتربين والأقليات بالخارج',
    en: 'Muslims Abroad & Minority Fiqh',
    labels: {
      ar: 'فقه المغتربين والأقليات بالخارج',
      en: 'Muslims Abroad & Minority Fiqh',
      fr: 'Fiqh des Musulmans en Occident',
      es: 'Fiqh de Musulmanes en el Exterior',
      de: 'Fiqh für Muslime im Ausland',
      tr: 'Yurt Dışındaki Müslümanlar Fıkhı',
      id: 'Fikih Muslim Rantau & Minoritas',
      it: 'Fiqh dei Musulmani all’Estero',
      nl: 'Fiqh voor Moslims in het Buitenland',
    },
    subtitleAr: 'المجلس الأوروبي للإفتاء ومجمع فقهاء أمريكا (AMJA)',
    subtitleEn: 'ECFR (Europe) & AMJA (North America)',
  },
  {
    id: 'grand_scholars',
    ar: 'هيئة كبار العلماء والأئمة',
    en: 'Council of Senior Scholars',
    labels: {
      ar: 'هيئة كبار العلماء والأئمة',
      en: 'Council of Senior Scholars',
      fr: 'Conseil des Grands Savants',
      es: 'Consejo de Grandes Eruditos',
      de: 'Rat der Obersten Gelehrten',
      tr: 'Büyük Âlimler Kurulu',
      id: 'Dewan Ulama Senior Al-Azhar',
      it: 'Consiglio dei Grandi Sapienti',
      nl: 'Raad van Grote Geleerden',
    },
    subtitleAr: 'مجمع البحوث الإسلامية وفقه السنّة والأئمة',
    subtitleEn: 'Al-Azhar Senior Scholars & Classical Imams',
  },
];

export const FATWA_CATEGORIES: FatwaCategoryMeta[] = [
  {
    id: 'all',
    ar: 'كل الأبواب',
    en: 'All Topics',
    labels: {
      ar: 'كل الأبواب',
      en: 'All Topics',
      fr: 'Tous les thèmes',
      es: 'Todos los temas',
      de: 'Alle Themen',
      tr: 'Tüm Konular',
      id: 'Semua Topik',
      it: 'Tutti i temi',
      nl: 'Alle onderwerpen',
    },
  },
  {
    id: 'worship',
    ar: 'العبادات والطهارة',
    en: 'Worship & Prayer',
    labels: {
      ar: 'العبادات والطهارة',
      en: 'Worship & Prayer',
      fr: 'Adoration & Prière',
      es: 'Culto y Oración',
      de: 'Gebet & Reinigung',
      tr: 'İbadet ve Taharet',
      id: 'Ibadah & Thaharah',
      it: 'Culto e Preghiera',
      nl: 'Aanbidding & Gebed',
    },
  },
  {
    id: 'fasting_itikaf',
    ar: 'الصيام والاعتكاف والزكاة',
    en: 'Fasting, I’tikaf & Zakah',
    labels: {
      ar: 'الصيام والاعتكاف والزكاة',
      en: 'Fasting, I’tikaf & Zakah',
      fr: 'Jeûne, I’tikaf & Zakat',
      es: 'Ayuno, I’tikaf y Zakat',
      de: 'Fasten, I’tikaf & Zakat',
      tr: 'Oruç, İtikâf ve Zekât',
      id: 'Puasa, I’tikaf & Zakat',
      it: 'Digiuno, I’tikaf e Zakat',
      nl: 'Vasten, I’tikaf & Zakaat',
    },
  },
  {
    id: 'hajj_umrah',
    ar: 'الحج والعمرة والأضحية',
    en: 'Hajj, Umrah & Udhiyah',
    labels: {
      ar: 'الحج والعمرة والأضحية',
      en: 'Hajj, Umrah & Udhiyah',
      fr: 'Hajj, Omra & Sacrifice',
      es: 'Hayy, Umrah y Sacrificio',
      de: 'Hadsch, Umra & Opfer',
      tr: 'Hac, Umre ve Kurban',
      id: 'Haji, Umrah & Kurban',
      it: 'Hajj, Umrah e Sacrificio',
      nl: 'Hadj, Umrah & Offer',
    },
  },
  {
    id: 'transactions',
    ar: 'المعاملات والبنوك والعمل',
    en: 'Finance & Work',
    labels: {
      ar: 'المعاملات والبنوك والعمل',
      en: 'Finance & Work',
      fr: 'Finances & Travail',
      es: 'Finanzas y Trabajo',
      de: 'Finanzen & Arbeit',
      tr: 'Finans ve Ticaret',
      id: 'Keuangan & Kerja',
      it: 'Finanza e Lavoro',
      nl: 'Financiën & Werk',
    },
  },
  {
    id: 'medical',
    ar: 'الفقه الطبي والمرضى',
    en: 'Medical & Health',
    labels: {
      ar: 'الفقه الطبي والمرضى',
      en: 'Medical & Health',
      fr: 'Fiqh Médical',
      es: 'Fiqh Médico',
      de: 'Medizin-Fiqh',
      tr: 'Tıp ve Hasta Fıkhı',
      id: 'Fikih Medis',
      it: 'Fiqh Medico',
      nl: 'Medische Fiqh',
    },
  },
  {
    id: 'family',
    ar: 'الأسرة والمرأة والمواريث',
    en: 'Family, Women & Estates',
    labels: {
      ar: 'الأسرة والمرأة والمواريث',
      en: 'Family, Women & Estates',
      fr: 'Famille, Femme & Héritage',
      es: 'Familia, Mujer y Herencia',
      de: 'Familie, Frau & Erbe',
      tr: 'Aile, Kadın ve Miras',
      id: 'Keluarga, Wanita & Waris',
      it: 'Famiglia, Donna ed Eredità',
      nl: 'Gezin, Vrouw & Erfenis',
    },
  },
  {
    id: 'oaths_vows',
    ar: 'الأيمان والنذور والكفارات',
    en: 'Oaths, Vows & Kaffarah',
    labels: {
      ar: 'الأيمان والنذور والكفارات',
      en: 'Oaths, Vows & Kaffarah',
      fr: 'Serments, Vœux & Expiation',
      es: 'Juramentos y Votos',
      de: 'Eide, Gelübde & Sühne',
      tr: 'Yemin, Adak ve Kefaret',
      id: 'Sumpah, Nazar & Kafarat',
      it: 'Giuramenti e Voti',
      nl: 'Eed, Gelofte & Boete',
    },
  },
  {
    id: 'abroad',
    ar: 'فقه المغتربين والأقليات',
    en: 'Muslims Abroad',
    labels: {
      ar: 'فقه المغتربين والأقليات',
      en: 'Muslims Abroad',
      fr: 'Musulmans à l’étranger',
      es: 'Musulmanes en el exterior',
      de: 'Muslime im Ausland',
      tr: 'Yurt Dışı ve Gurbet',
      id: 'Muslim di Luar Negeri',
      it: 'Musulmani all’estero',
      nl: 'Moslims in het buitenland',
    },
  },
  {
    id: 'contemporary',
    ar: 'النوازل المعاصرة والرقمية',
    en: 'Contemporary & Digital',
    labels: {
      ar: 'النوازل المعاصرة والرقمية',
      en: 'Contemporary & Digital',
      fr: 'Enjeux contemporains',
      es: 'Temas contemporáneos',
      de: 'Zeitgenössisches & Digitales',
      tr: 'Güncel ve Dijital Meseleler',
      id: 'Isu Kontemporer & Digital',
      it: 'Temi contemporanei',
      nl: 'Hedendaags & Digitaal',
    },
  },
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
  {
    id: 'fatwa-11-installment-higher-price',
    authority: 'dar_ifta',
    category: 'transactions',
    questionAr: 'ما حكم البيع بالتقسيط بسعر أعلى من السعر النقدي (الكاش)؟',
    questionEn: 'Is it permissible to sell an item on installments at a higher price than the cash price?',
    rulingSummaryAr: 'نعم، جائز شرعاً باتفاق المذاهب الأربعة ودار الإفتاء ومجمع الفقه الإسلامي، بشرط تحديد السعر الإجمالي والأقساط بوضوح عند العقد دون فوائد تأخير مركّبة.',
    rulingSummaryEn: 'Yes, permissible by consensus of the four schools, Dar al-Ifta, and the Islamic Fiqh Academy, provided the final total price and schedule are fixed at signing without compounding late penalties.',
    detailsAr:
      'البيع بالتقسيط بزيادة معلومة مقابل الأجل من البيوع المشروعة التي توسع على الناس في امتلاك المسكن والسيارة والأجهزة الضرورية، لأن للأجل حصةً من الثمن في التجارة المباحة؛ ويشترط أن يُحسم الاختيار بين سعر الكاش أو سعر التقسيط قبل إتمام العقد.',
    detailsEn:
      'Deferred installment sales at an agreed fixed price ease access to housing, vehicles, and appliances; buyer and seller simply confirm the chosen total price and payment schedule before concluding the sale.',
    evidenceAr: 'قوله تعالى: ﴿وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا﴾ (سورة البقرة: ٢٧٥).',
    evidenceEn: 'Quran (2:275): Allah has permitted trade and forbidden usury.',
    sourceRefAr: 'دار الإفتاء المصرية ومجمع الفقه الإسلامي الدولي (قرار ٥١)',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah & International Islamic Fiqh Academy (Res. 51)',
  },
  {
    id: 'fatwa-12-credit-card-ruling',
    authority: 'dar_ifta',
    category: 'transactions',
    questionAr: 'ما حكم استخدام بطاقة الائتمان (الكريدت كارد) في الشراء والحجوزات؟',
    questionEn: 'What is the ruling on using credit cards for purchases and travel bookings?',
    rulingSummaryAr: 'يجوز استخدامها عند الحاجة بشرط الالتزام التام بسداد كامل المبلغ خلال فترة السماح المجانية دون الدخول في فوائد تأخير أو سحب نقدي بفائدة.',
    rulingSummaryEn: 'Permissible when needed provided the full statement is repaid within the interest-free grace period, avoiding late-payment interest and interest-bearing cash advances.',
    detailsAr:
      'الأفضل الاعتماد على بطاقات الخصم المباشر (Debit) ومسبقة الدفع، ومن احتاج لبطاقة ائتمان للحجوزات أو المشتريات جاز له استخدامها بضابط الوفاء الكامل قبل انتهاء فترة السماح، مع تجنب السحب النقدي الائتماني الذي تترتب عليه فائدة فورية.',
    detailsEn:
      'Debit and prepaid cards are preferred for everyday spending; credit cards may be used when needed only with full repayment before any interest accrues.',
    evidenceAr: 'قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ﴾ (سورة المائدة: ١).',
    evidenceEn: 'Quran (5:1): Fulfill your contractual obligations.',
    sourceRefAr: 'دار الإفتاء المصرية — باب المعاملات المصرفية الحديثة',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Modern Banking Rulings',
  },
  {
    id: 'fatwa-13-old-gold-swap',
    authority: 'azhar_fatwa',
    category: 'transactions',
    questionAr: 'ما الطريقة الشرعية الصحيحة لاستبدال الذهب القديم بذهب جديد مع دفع الفرق؟',
    questionEn: 'What is the correct Shariah way to exchange old gold for new gold plus cash difference?',
    rulingSummaryAr: 'يُباع الذهب القديم أولاً بثمن نقدي معلوم ومستقل، ثم يُشترى الذهب الجديد بالثمن المتفق عليه في عقد مستقل، وذلك تجنباً لربا الفضل.',
    rulingSummaryEn: 'First sell the old gold for an agreed cash price in an independent transaction, then buy the new gold in a separate contract.',
    detailsAr:
      'أرشد النبي ﷺ بلالاً رضي الله عنه في مثل هذه المسألة إلى بيع الصنف الأول بثمن نقدي ثم شراء الصنف الجديد بالثمن، فيكون التعامل نقياً وموافقاً للسنّة النبوية وبعيداً عن الشبهة، مع ملاحظة أن سبائك الذهب يشترط فيها التقابض الفوري ولا تُباع بالتقسيط.',
    detailsEn:
      'Following the Prophetic instruction to Bilal (RA), separating the sale of the old gold from the purchase of the new gold ensures complete compliance with the Sunnah.',
    evidenceAr: 'حديث أبي سعيد الخدري رضي الله عنه: «بِعِ الْجَمْعَ بِالدَّرَاهِمِ، ثُمَّ ابْتَعْ بِالدَّرَاهِمِ جَنِيبًا» (متفق عليه).',
    evidenceEn: 'Agreed Upon Hadith: “Sell the first for cash, then buy the other with the cash.”',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — أحكام بيع الذهب',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Gold Trade Rulings',
  },
  {
    id: 'fatwa-14-crypto-forex',
    authority: 'dar_ifta',
    category: 'transactions',
    questionAr: 'ما حكم التداول في العملات الرقمية المشفرة (البيتكوين والكريبتو) والفوركس بالهامش؟',
    questionEn: 'What is the ruling on trading cryptocurrencies and leveraged margin Forex?',
    rulingSummaryAr: 'أفتت دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى بعدم جواز التداول في العملات الرقمية غير المغطاة والفوركس بالرافعة المالية لما فيها من غرر فاحش ومقامرة وأضرار مالية.',
    rulingSummaryEn: 'Dar al-Ifta and Al-Azhar prohibit trading unregulated cryptocurrencies and leveraged margin Forex due to extreme Gharar, lack of real backing, and gambling-like risk.',
    detailsAr:
      'بينت دار الإفتاء والأزهر أن العملات الرقمية المشفرة تفتقر لغطاء أصولي حقيقي أو ضمانة جهة رقابية مركزية وتخضع لتقلبات حادة تُشبه الميسر، كما أن الفوركس بالهامش يجمع بين القرض الذي يجرّ نفعاً وتخلّف التقابض الشرعي في الصرف.',
    detailsEn:
      'Unregulated crypto lacks intrinsic backing and central oversight, while margin Forex combines interest-bearing leverage with deferred settlement.',
    evidenceAr: 'قوله ﷺ: «نَهَى رَسُولُ اللَّهِ ﷺ عَنْ بَيْعِ الْغَرَرِ» (صحيح مسلم: ١٥١٣).',
    evidenceEn: 'Sahih Muslim (1513): Prohibition of sales involving excessive uncertainty (Gharar).',
    sourceRefAr: 'دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى الإلكترونية',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah & Al-Azhar Global Fatwa Center',
  },
  {
    id: 'fatwa-15-affiliate-dropshipping',
    authority: 'azhar_fatwa',
    category: 'transactions',
    questionAr: 'ما حكم التسويق بالعمولة (الأفيلييت) والدروبشيبينغ عبر الإنترنت؟',
    questionEn: 'What is the ruling on affiliate marketing and dropshipping online?',
    rulingSummaryAr: 'التسويق بالعمولة جائز كسمسرة مباحة للسلع الحلال بصدق وأمانة؛ أما الدروبشيبينغ فيصح إذا عمل المسوّق وكيلاً بإذن المورّد أو بضوابط البيع الموصوف المضمون مع كامل حق الاسترجاع.',
    rulingSummaryEn: 'Affiliate marketing for halal goods is permissible brokerage; dropshipping is valid when conducted as an authorized agent for the supplier or as a guaranteed description-based sale with full return rights.',
    detailsAr:
      'يشترط في كل تجارة إلكترونية الصدق التام في مواصفات السلعة وجودتها، وتجنب الصور المضللة أو التقييمات المزيفة، وإثبات حق المشتري في الاسترجاع عند مخالفة الوصف.',
    detailsEn:
      'All online commerce requires accurate specifications, real photos, honest reviews, and clear return rights.',
    evidenceAr: 'قوله ﷺ: «فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا» (متفق عليه).',
    evidenceEn: 'Agreed Upon: “If both are truthful and transparent, their sale is blessed.”',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — ضوابط التجارة الإلكترونية',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — E-Commerce Guidelines',
  },
  {
    id: 'fatwa-16-savings-circle-jamiyyah',
    authority: 'dar_ifta',
    category: 'transactions',
    questionAr: 'ما حكم الاشتراك في «الجمعية الشهرية» بين الأهل وزملاء العمل؟',
    questionEn: 'What is the ruling on joining a rotating monthly savings circle (Jam’iyyah)?',
    rulingSummaryAr: 'جائزة شرعاً ومستحبة لما فيها من التعاون والتكافل وقضاء حوائج الناس بالقرض الحسن الخالي تماماً من أي زيادة ربوية.',
    rulingSummaryEn: 'Completely permissible and praiseworthy as mutual interest-free cooperative lending.',
    detailsAr:
      'اتفق علماء الأزهر ودار الإفتاء على جواز الجمعيات الشهرية بين الأهل والجيران والزملاء، بشرط الوفاء الصارم بسداد الأقساط بعد استلام الدور وتوثيق التواريخ والمبالغ حفظاً للحقوق.',
    detailsEn:
      'Al-Azhar and Dar al-Ifta affirm rotating savings circles as a valuable community alternative to interest-bearing loans, requiring punctual commitment from every member.',
    evidenceAr: 'قوله تعالى: ﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ﴾ (سورة المائدة: ٢).',
    evidenceEn: 'Quran (5:2): Cooperate in righteousness and piety.',
    sourceRefAr: 'دار الإفتاء المصرية — الفتاوى المعتمدة في التكافل المالي',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Financial Solidarity Fatwas',
  },
  {
    id: 'fatwa-17-copyright-piracy',
    authority: 'grand_scholars',
    category: 'transactions',
    questionAr: 'ما حكم قرصنة البرامج والكتب الإلكترونية والدورات المدفوعة وإعادة بيعها دون إذن؟',
    questionEn: 'What is the ruling on pirating paid software, ebooks, or courses without permission?',
    rulingSummaryAr: 'لا يجوز شرعاً؛ لأن حقوق الملكية الفكرية والتأليف والبرمجة حقوق مالية مصونة شرعاً وقانوناً لا يجوز الاعتداء عليها أو التربح منها بغير إذن أصحابها.',
    rulingSummaryEn: 'Not permissible; copyrights, software licenses, and digital courses are protected financial property rights under Shariah.',
    detailsAr:
      'قرر مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية أن للمؤلف والمبرمج والمخترع حقاً مالياً خاصاً في ثمرة جهده وعلمه، وأن نسخها بقصد البيع أو التداول التجاري بغير إذن أكل لأموال الناس بالباطل.',
    detailsEn:
      'Authors, developers, and educators own protected rights over their creations; unauthorized commercial copying or distribution violates Islamic property ethics.',
    evidenceAr: 'قوله ﷺ: «لَا يَحِلُّ مَالُ امْرِئٍ مُسْلِمٍ إِلَّا بِطِيبِ نَفْسٍ مِنْهُ» (مسند أحمد والبيهقي — صحيح).',
    evidenceEn: 'Sahih Hadith: “A person’s property is not lawful except with their willing consent.”',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (قرار ٤٣) ودار الإفتاء المصرية',
    sourceRefEn: 'International Islamic Fiqh Academy (Res. 43) & Dar al-Ifta',
  },
  {
    id: 'fatwa-18-zakah-certificates-pension',
    authority: 'dar_ifta',
    category: 'transactions',
    questionAr: 'كيف يُخرج صاحب المعاش الذي يعيش على عائد شهادات الاستثمار زكاة ماله؟',
    questionEn: 'How should a retiree living on investment certificate returns pay Zakah?',
    rulingSummaryAr: 'أجازت دار الإفتاء المصرية لمن يعتمد على عائد الشهادة في نفقته الأساسية أن يُخرج ١٠٪ من العائد فقط (قياساً على زكاة الزروع)، أما من يدّخرها ولا يحتاج لعائدها فيُخرج ٢.٥٪ من الأصل والعائد كل عام.',
    rulingSummaryEn: 'Dar al-Ifta permits retirees relying on monthly yields for basic living to pay 10% of the yield alone, whereas surplus savings not needed for daily expenses pay 2.5% of principal plus return annually.',
    detailsAr:
      'هذا التخفيف الفقهي المعتبر عند دار الإفتاء يحفظ لأصحاب المعاشات والأرامل أصل المال الذي يقتاتون من عائده مع أداء حق الفقراء من الثمرة الدورية، ومن أخرج ٢.٥٪ من المجموع فذلك هو الأصل العام المجزئ.',
    detailsEn:
      'This juristic relief preserves essential retirement principal while honoring the rights of the poor from periodic yield.',
    evidenceAr: 'قوله تعالى: ﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾ (سورة البقرة: ١٨٥).',
    evidenceEn: 'Quran (2:185): Allah intends ease for you.',
    sourceRefAr: 'دار الإفتاء المصرية — فتاوى الزكاة المعاصرة',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah — Contemporary Zakah Fatwas',
  },
  {
    id: 'fatwa-19-organ-donation',
    authority: 'international_academy',
    category: 'medical',
    questionAr: 'ما حكم التبرع بالأعضاء البشرية وزراعتها لإنقاذ حياة مريض؟',
    questionEn: 'What is the ruling on organ donation and transplantation to save a patient’s life?',
    rulingSummaryAr: 'جائز شرعاً بشروط صارمة: أن يكون تبرعاً محضاً بلا بيع أو متاجرة، وألا يضر بحياة المتبرع الحي، أو يكون بعد التحقق الطبي القاطع من الوفاة بإذن سابق أو موافقة الورثة، مع تحريم نقل الأعضاء التناسلية.',
    rulingSummaryEn: 'Permissible under strict conditions: purely charitable with zero sale, causing no fatal harm to a living donor, or after specialist-certified death with prior consent/family approval, excluding reproductive organs.',
    detailsAr:
      'أجاز مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية نقل الأعضاء المتجددة أو المزدوجة من الحي، وكذلك نقلها من المتوفى بوصية موثّقة ولجنة طبية مستقلة، لإنقاذ الأرواح البشرية، مع التأكيد القاطع على حرمة بيع الأعضاء والاتجار بها.',
    detailsEn:
      'Both the International Islamic Fiqh Academy and Dar al-Ifta permit strictly regulated altruistic organ donation to save lives while unanimously banning commercial organ trafficking.',
    evidenceAr: 'قوله تعالى: ﴿وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾ (سورة المائدة: ٣٢).',
    evidenceEn: 'Quran (5:32): Whoever saves one life, it is as if they had saved all of humanity.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (قرار ٢٦) ودار الإفتاء المصرية',
    sourceRefEn: 'International Islamic Fiqh Academy (Res. 26) & Dar al-Ifta',
  },
  {
    id: 'fatwa-20-cosmetic-vs-reconstructive',
    authority: 'international_academy',
    category: 'medical',
    questionAr: 'ما الفرق الشرعي بين الجراحة التجميلية الجائزة والممنوعة؟ وما حكم تقويم الأسنان؟',
    questionEn: 'What distinguishes permissible reconstructive surgery from prohibited cosmetic alteration, and what about braces?',
    rulingSummaryAr: 'الجراحة الترميمية لإزالة العيوب الخلقية أو آثار الحروق والحوادث وتقويم الأسنان المعوجة جائزة بالاتفاق؛ أما تغيير الخلقة السوية لمجرد الموضة والتشبه فممنوع.',
    rulingSummaryEn: 'Reconstructive surgery for congenital defects, burns, accidents, and orthodontic braces is unanimously permitted; altering healthy natural features purely for vanity is prohibited.',
    detailsAr:
      'أوضح مجمع الفقه الإسلامي ودار الإفتاء أن علاج الشفة الأرنبية، وآثار الحروق، واعوجاج الحاجز الأنفي، وتقويم الأسنان وزراعتها، وتكميم المعدة لعلاج السمنة المرضية المهددة للصحة من التداوي المباح، بخلاف عمليات العبث بالملامح السليمة.',
    detailsEn:
      'Correcting defects, scars, deviated septums, misaligned teeth, and medically necessary bariatric surgery are lawful treatments.',
    evidenceAr: 'حديث عرفجة بن أسعد رضي الله عنه حين أذن له النبي ﷺ باتخاذ أنف من ذهب بعد إصابته (أبو داود والترمذي — حسن).',
    evidenceEn: 'Hadith of Arfajah (RA), permitted by the Prophet ﷺ to wear a prosthetic nose after injury.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (قرار ١٧٣) ودار الإفتاء المصرية',
    sourceRefEn: 'International Islamic Fiqh Academy (Res. 173) & Dar al-Ifta',
  },
  {
    id: 'fatwa-21-psychiatric-medication',
    authority: 'azhar_fatwa',
    category: 'medical',
    questionAr: 'هل زيارة الطبيب النفسي وتناول أدوية الاكتئاب والوسواس القهري تتنافى مع الإيمان؟',
    questionEn: 'Does seeing a psychiatrist or taking medication for depression or OCD contradict Islamic faith?',
    rulingSummaryAr: 'كلا أبداً؛ المرض النفسي مرض عضوي-نفسي حقيقي كسائر الأمراض، وزيارة الطبيب النفسي وتناول العلاج الموصوف من التداوي المشروع الذي أمر به النبي ﷺ.',
    rulingSummaryEn: 'Not at all; clinical mental illness is a genuine medical condition, and consulting a psychiatrist and taking prescribed medication is encouraged prophetic care.',
    detailsAr:
      'أكد مركز الأزهر العالمي للفتوى أن الاكتئاب والقلق والوسواس القهري ليست علامة على ضعف الإيمان، ويجب الجمع بين العلاج الطبي النفسي الثقة وبين الذكر والصلاة والدعاء، مع التحذير من الدجالين والمشعوذين.',
    detailsEn:
      'Al-Azhar affirms that depression, anxiety, and OCD are medical illnesses rather than weak faith, advising combined clinical care and spiritual serenity while rejecting quackery.',
    evidenceAr: 'قوله ﷺ: «تَدَاوَوْا عِبَادَ اللَّهِ، فَإِنَّ اللَّهَ لَمْ يَضَعْ دَاءً إِلَّا وَضَعَ لَهُ دَوَاءً» (أبو داود والترمذي — صحيح).',
    evidenceEn: 'Sahih Hadith: “Seek medical treatment, O servants of Allah, for Allah created a cure for every disease.”',
    sourceRefAr: 'مركز الأزهر العالمي للفتوى الإلكترونية — وحدة الدعم النفسي والأسري',
    sourceRefEn: 'Al-Azhar Global Fatwa Center — Mental Health & Family Support',
  },
  {
    id: 'fatwa-22-dialysis-inhaler-fasting',
    authority: 'international_academy',
    category: 'medical',
    questionAr: 'ما حكم بخاخ الربو والغسيل الكلوي والمنظار الطبي أثناء الصيام؟',
    questionEn: 'What is the ruling on asthma inhalers, kidney dialysis, and endoscopy during fasting?',
    rulingSummaryAr: 'بخاخ الربو لا يُفطر عند كثير من العلماء المعاصرين لكونه رذاذاً يذهب للرئتين (ولا يُترك عند النوبة أبداً)؛ أما الغسيل الكلوي الذي تضاف فيه محاليل مغذية فيُفطر ويُخرج المريض المزمن فدية إطعام مسكين.',
    rulingSummaryEn: 'Asthma inhalers are ruled non-breaking by many contemporary scholars (and must never be withheld in emergencies); kidney dialysis using nutritive solutions breaks the fast, and chronic patients pay Fidyah.',
    detailsAr:
      'قرار مجمع الفقه الإسلامي رقم ٩٣ فصّل المفطرات الطبية بدقة: حقن الأنسولين والحقن العلاجية غير المغذية وتحاليل الدم وقطرة العين لا تُفطر، بينما المحاليل الوريدية المغذية ونقل الدم والغسيل الكلوي المغذّي تُفطر وتُراعى فيها رخصة المريض.',
    detailsEn:
      'Resolution #93 clarifies that insulin, non-nutritive injections, lab blood draws, and eye drops do not break the fast, whereas nutritive IV drips and nutritive dialysis do.',
    evidenceAr: 'قوله تعالى: ﴿يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ﴾ (سورة البقرة: ١٨٥).',
    evidenceEn: 'Quran (2:185): Allah intends ease for you.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (قرار ٩٣) ودار الإفتاء المصرية',
    sourceRefEn: 'International Islamic Fiqh Academy (Res. 93) & Dar al-Ifta',
  },
  {
    id: 'fatwa-23-ivf-icsi-ruling',
    authority: 'international_academy',
    category: 'medical',
    questionAr: 'ما ضابط جواز الحقن المجهري وأطفال الأنابيب لعلاج العقم؟',
    questionEn: 'Under what conditions are IVF and ICSI permissible for treating infertility?',
    rulingSummaryAr: 'جائز شرعاً بشرط قاطع: أن تكون النطفة من الزوج والبويضة من زوجته الشرعية وتُزرع في رحمها حال قيام الزوجية الفعلية، مع التحريم القطعي لأي طرف ثالث أو تأجير الأرحام.',
    rulingSummaryEn: 'Permissible strictly using the husband’s sperm and lawful wife’s egg implanted in her own womb during active marriage, with total prohibition of third-party donors or surrogacy.',
    detailsAr:
      'اتفق مجمع الفقه الإسلامي الدولي والأزهر ودار الإفتاء على جواز علاج العقم بالتلقيح المجهري بين الزوجين فقط مع أقصى درجات الأمانة المخبرية لحفظ الأنساب، وتحريم تجميد الأجنة لاستخدامها بعد الوفاة أو الطلاق البائن.',
    detailsEn:
      'All major councils approve spousal IVF/ICSI with strict laboratory lineage safeguards while forbidding post-mortem or post-divorce implantation and surrogacy.',
    evidenceAr: 'مقصد الشريعة القطعي في حفظ النسب، وقوله ﷺ: «تداووا عباد الله».',
    evidenceEn: 'Higher Shariah objective of preserving lineage alongside the command to seek medical treatment.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (قرار ١٦) والأزهر الشريف',
    sourceRefEn: 'International Islamic Fiqh Academy (Res. 16) & Al-Azhar',
  },
  {
    id: 'fatwa-24-brain-death-life-support',
    authority: 'international_academy',
    category: 'medical',
    questionAr: 'ما حكم رفع أجهزة الإنعاش الصناعي عن المريض المتوفى دماغياً؟ وما حكم القتل الرحيم؟',
    questionEn: 'When may life support be withdrawn in brain death, and what is the ruling on euthanasia?',
    rulingSummaryAr: 'يجوز رفع أجهزة الإنعاش فقط إذا قررت لجنة من ثلاثة أطباء اختصاصيين ثقات تعطل الدماغ وجذعه تعطلاً تاماً لا رجعة فيه؛ أما «القتل الرحيم» بإنهاء حياة مريض حي فحرام بالإجماع.',
    rulingSummaryEn: 'Life support may be discontinued only after three specialist physicians certify complete, irreversible brain/brainstem death; active euthanasia is unanimously forbidden.',
    detailsAr:
      'يفرّق الفقه الطبي بين إيقاف أجهزة لا تبقي إلا نبضاً آلياً بعد تحقق الموت التام بتقرير طبي معتمد، وبين إعطاء دواء قاتل لإنهاء حياة مريض حي، مع مشروعية المسكنات القوية لتخفيف آلام المريض التلطيفية.',
    detailsEn:
      'Islamic bioethics distinguishes stopping futile mechanical ventilation after certified death from active lethal intervention, while permitting palliative pain relief.',
    evidenceAr: 'قوله تعالى: ﴿وَمَا كَانَ لِنَفْسٍ أَن تَمُوتَ إِلَّا بِإِذْنِ اللَّهِ كِتَابًا مُّؤَجَّلًا﴾ (سورة آل عمران: ١٤٥).',
    evidenceEn: 'Quran (3:145): No soul dies except by Allah’s decree.',
    sourceRefAr: 'مجمع الفقه الإسلامي الدولي (قرار ١٧) ودار الإفتاء المصرية',
    sourceRefEn: 'International Islamic Fiqh Academy (Res. 17) & Dar al-Ifta',
  },
  {
    id: 'fatwa-25-medicine-gelatin-alcohol',
    authority: 'dar_ifta',
    category: 'medical',
    questionAr: 'ما حكم تناول دواء ضروري يحتوي على جيلاتين أو نسبة يسيرة من الكحول المذيب؟',
    questionEn: 'What is the ruling on essential medicine containing gelatin or trace alcohol as a solvent?',
    rulingSummaryAr: 'الأولى اختيار البديل الحلال الخالي منها؛ فإن لم يوجد بديل مكافئ جاز التداوي به لحفظ النفس ولتحول المادة الكيميائي (الاستحالة) وعدم الإسكار.',
    rulingSummaryEn: 'Choose halal alternatives when available; if no equivalent substitute exists, essential medicines with chemically transformed gelatin or trace non-intoxicating solvents are permitted.',
    detailsAr:
      'قررت المنظمة الإسلامية للعلوم الطبية ودار الإفتاء المصرية التيسير في الأدوية المصنّعة التي تستخدم نسبة كحول مذيبة لا تُسكر أو جيلاتيناً استحال كيميائياً عند الحاجة العلاجية وعدم البديل.',
    detailsEn:
      'The Islamic Organization for Medical Sciences and Dar al-Ifta grant clear ease for essential medications relying on transformed excipients or trace non-intoxicating preservatives.',
    evidenceAr: 'قوله تعالى: ﴿وَقَدْ فَصَّلَ لَكُم مَّا حَرَّمَ عَلَيْكُمْ إِلَّا مَا اضْطُرِرْتُمْ إِلَيْهِ﴾ (سورة الأنعام: ١١٩).',
    evidenceEn: 'Quran (6:119): Except that to which you are compelled by necessity.',
    sourceRefAr: 'دار الإفتاء المصرية والمنظمة الإسلامية للعلوم الطبية',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah & Islamic Organization for Medical Sciences',
  },
  {
    id: 'fatwa-26-abroad-halal-meat',
    authority: 'abroad_minorities',
    category: 'abroad',
    questionAr: 'ما ضابط أكل اللحوم والدواجن للمسلمين المغتربين في الدول غير الإسلامية؟',
    questionEn: 'What are the guidelines for halal meat and poultry for Muslims living abroad?',
    rulingSummaryAr: 'الأصل التحري التام بشراء اللحوم المذبوحة شرعاً (الحلال الموثّق) والمتوفرة اليوم على نطاق واسع في معظم المدن الأوروبية والغربية، ويجوز أكل المأكولات البحرية والنباتية بكل يسر.',
    rulingSummaryEn: 'Seek verified halal-slaughtered meat—widely available across Europe and the West today—while seafood and plant-based foods are freely permissible.',
    detailsAr:
      'تنصح دار الإفتاء والمجامع الفقهية المغتربين بالاعتماد على محلات اللحوم الحلال الموثّقة والشهادات المعتبرة التي تضمن التذكية الشرعية وعدم الخنق أو الصعق المميت، مع السعة الكاملة في الأسماك والألبان والطعام النباتي عند السفر.',
    detailsEn:
      'Dar al-Ifta and minority-fiqh councils advise relying on certified halal grocers ensuring proper slaughter without lethal stunning, alongside seafood and vegetarian meals while traveling.',
    evidenceAr: 'قوله تعالى: ﴿الْيَوْمَ أُحِلَّ لَكُمُ الطَّيِّبَاتُ﴾ (سورة المائدة: ٥).',
    evidenceEn: 'Quran (5:5): Today all good, pure foods have been made lawful for you.',
    sourceRefAr: 'ضوابط دار الإفتاء المصرية وفقه المغتربين والأقليات',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah & Muslims Abroad Fiqh Guidelines',
  },
  {
    id: 'fatwa-27-abroad-prayer-work',
    authority: 'abroad_minorities',
    category: 'worship',
    questionAr: 'كيف يصلي المسلم المغترب أو الموظف إذا ضاق وقت الظهر والعصر في الشتاء بالخارج؟',
    questionEn: 'How should a Muslim living abroad manage short winter prayer windows during work hours?',
    rulingSummaryAr: 'الأصل أداء كل صلاة في وقتها ولو في غرفة هادئة أو استراحة قصيرة؛ وعند وجود حرج شديد غير معتاد يتعذر معه الخروج من العمل جاز الجمع الصوري أو الجمع للحاجة بضابطه عند بعض الفقهاء رفعاً للمشقة.',
    rulingSummaryEn: 'Pray each prayer within its time during a short break whenever possible; in exceptional severe work hardship where leaving is impossible, scholars allow combining Dhuhr and Asr out of genuine need without making it a daily habit.',
    detailsAr:
      'استدل الفقهاء بحديث ابن عباس في صحيح مسلم في جواز الجمع أحياناً لرفع الحرج الشديد دون أن يتخذه المسلم عادةً دائمة؛ والأفضل دائماً التنسيق اللطيف مع جهة العمل لاستراحة ٥ دقائق لأداء الصلاة في وقتها.',
    detailsEn:
      'Based on Ibn Abbas’s narration in Sahih Muslim, occasional combining is permitted to remove genuine severe hardship—while politely arranging a five-minute break remains best.',
    evidenceAr: 'حديث ابن عباس رضي الله عنهما: «أَرَادَ أَلَّا يُحْرِجَ أُمَّتَهُ» (صحيح مسلم: ٧٠٥).',
    evidenceEn: 'Sahih Muslim (705): “He wished not to place hardship upon his Ummah.”',
    sourceRefAr: 'فقه المغتربين والأقليات — دار الإفتاء والأزهر الشريف',
    sourceRefEn: 'Muslims Abroad Fiqh — Dar al-Ifta & Al-Azhar',
  },
  {
    id: 'fatwa-28-abroad-high-latitude-fasting',
    authority: 'abroad_minorities',
    category: 'fasting_itikaf',
    questionAr: 'كيف يصوم ويصلي المسلمون في الدول الأوروبية والشمالية ذات النهار الطويل جداً (٢٠+ ساعة)؟',
    questionEn: 'How should Muslims fast and pray in high-latitude northern countries with 20+ hours of daylight?',
    rulingSummaryAr:
      'في البلاد التي يمتاز فيها الليل والنهار يُصام من الفجر للمغرب ما أمكن؛ فإن طال النهار طولاً شاقاً لا يُطاق (كفوق ١٨–٢٠ ساعة أو غياب العشاء والفجر) جاز الأخذ بفتوى دار الإفتاء والأزهر بالتقدير على توقيت مكة المكرمة أو أقرب بلد معتدل.',
    rulingSummaryEn:
      'Where day and night clearly alternate, fast from Fajr to Maghrib if bearable; in extreme high latitudes (18–20+ hours or absent twilight), Dar al-Ifta and Al-Azhar permit following Makkah timings or the nearest moderate latitude.',
    detailsAr:
      'اعتمدت دار الإفتاء المصرية ومجمع البحوث الإسلامية بالأزهر قياس هذه الحالات الاستثنائية على حديث الدجال («اقدروا له قدره») في صحيح مسلم رفعاً للحرج والضرر الصحي عن المسلمين في شمال أوروبا وإسكندنافيا.',
    detailsEn:
      'Al-Azhar and Dar al-Ifta apply the Prophetic principle of “estimating its measure” (Sahih Muslim) to protect health and ease worship in northern Europe and Scandinavia.',
    evidenceAr: 'قوله ﷺ في اليوم الطويل: «اقْدُرُوا لَهُ قَدْرَهُ» (صحيح مسلم: ٢٩٣٧).',
    evidenceEn: 'Sahih Muslim (2937): “Calculate and estimate its measure.”',
    sourceRefAr: 'دار الإفتاء المصرية ومجمع البحوث الإسلامية بالأزهر — فقه المغتربين',
    sourceRefEn: 'Dar al-Ifta al-Misriyyah & Al-Azhar — High-Latitude Fiqh',
  },
  ...VERIFIED_FATWAS_PART_2,
  ...VERIFIED_FATWAS_PART_3,
];
