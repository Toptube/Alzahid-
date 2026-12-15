import type { FiqhDailyChapter } from './fiqhDailyEncyclopediaData';

/**
 * Contemporary Islamic Financial Jurisprudence (فقه المعاملات المالية المعاصرة)
 * ----------------------------------------------------------------------------
 * 10 comprehensive, verified chapters grounded in the Noble Quran, Sahih Sunnah,
 * Al-Azhar Islamic Research Academy (مجمع البحوث الإسلامية), Dar al-Ifta al-Misriyyah,
 * and the International Islamic Fiqh Academy (مجمع الفقه الإسلامي الدولي).
 *
 * Strictly follows Al-Zahid's 3-layer methodology:
 * 1. Verbatim scriptural evidence (Quran with Surah/Ayah for Sheikh Jibril audio + Sahih Hadith)
 * 2. Step-by-step jurisprudence with fair presentation of respected scholarly consensus & differences
 * 3. Practical daily guidance, common pitfalls, and verified references across all 9 locales
 */
export const FIQH_CONTEMPORARY_FINANCE_CHAPTERS: FiqhDailyChapter[] = [
  {
    id: 'fiqh-fin-principles',
    order: 15,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'القواعد الكبرى للمعاملات المالية والفرق بين الربا والتمويل الحلال',
      en: 'Grand Principles of Islamic Finance: Lawful Trade vs. Riba',
      es: 'Principios de las Finanzas Islámicas: Comercio Lícito frente a la Riba',
      fr: 'Grands Principes de la Finance Islamique : Commerce Licite et Riba',
      nl: 'Hoofdbeginselen van Islamitische Financiën: Halal Handel vs. Riba',
      de: 'Grundprinzipien islamischer Finanzen: Erlaubter Handel vs. Riba',
      tr: 'İslami Finansın Temel İlkeleri: Helal Ticaret ve Faiz (Ribâ) Farkı',
      id: 'Kaidah Besar Fikih Muamalah: Beda Jual Beli Halal dan Riba',
      it: 'Principi della Finanza Islamica: Commercio Lecito e Riba',
    },
    subtitleAr:
      'الأصل في المعاملات الحلّ والإباحة ما خلت من الربا والغرر والغش والظلم — وميزان الشرع بين القرض والاستثمار.',
    subtitleEn:
      'The default ruling in commercial dealings is permissibility, free from usury (Riba), excessive ambiguity (Gharar), deceit, and injustice.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 275,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا',
        translationEn: 'Allah has permitted trade and has forbidden usury (Riba).',
      },
      {
        surah: 4,
        ayah: 29,
        surahNameAr: 'سورة النساء',
        surahNameEn: 'Surah An-Nisa',
        arabicText: 'يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ',
        translationEn: 'O you who believe, do not consume one another’s wealth unjustly, except through trade by mutual consent.',
      },
    ],
    hadithEvidence: {
      arabicText: '«إِنَّمَا الْبَيْعُ عَنْ تَرَاضٍ»',
      translationEn: '“Indeed, trade is valid only through mutual willing consent.”',
      narratorAr: 'عن أبي سعيد الخدري رضي الله عنه',
      narratorEn: 'Narrated by Abu Sa’id al-Khudri (RA)',
      sourceAr: 'سنن ابن ماجه (٢١٨٥) وصححه ابن حبان',
      sourceEn: 'Sunan Ibn Majah (2185), authenticated by Ibn Hibban',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih (Authentic)',
    },
    rulingTitleAr: 'الضوابط الخمسة الحاكمة لكل معاملة مالية معاصرة',
    rulingTitleEn: 'Five Governing Principles for Every Modern Financial Contract',
    steps: [
      {
        titleAr: '١. الأصل في المعاملات الحلّ والتيسير',
        titleEn: '1. Default Permissibility in Transactions',
        detailAr:
          'خلافاً للعبادات التي لا تُشرع إلا بنص، فالأصل في العقود والمعاملات المالية الحلّ ما لم يقم دليل على تحريمها، ولذلك يستوعب الفقه الإسلامي المستجدات المصرفية والتقنية إذا انضبطت بمقاصد العدل.',
        detailEn:
          'Unlike acts of worship which require textual prescription, commercial contracts are fundamentally permissible unless they violate a clear Shariah prohibition, enabling Islamic law to govern modern finance fairly.',
      },
      {
        titleAr: '٢. الفرق الجوهري بين القرض الربوي والتمويل الحقيقي',
        titleEn: '2. Usurious Loans vs. Real-Economy Financing',
        detailAr:
          'القرض الربوي المحرم بالإجماع هو مبادلة مال بمال مع زيادة مشروطة لأجل الأجل أو غرامة تأخير مركّبة على المعسر، بينما التمويل الحلال يرتبط بسلعة أو منفعة أو مشروع إنتاجي حقيقي (كالمرابحة والإجارة والمضاربة والاستثمار).',
        detailEn:
          'Prohibited Riba exchanges money for more money simply over time or imposes compounding penalties on distressed debtors, whereas lawful financing links capital to real goods, services, or productive enterprise.',
      },
      {
        titleAr: '٣. منع الغرر الفاحش والجهالة المفضية للنزاع',
        titleEn: '3. Avoiding Excessive Uncertainty (Gharar)',
        detailAr:
          'يجب أن يكون الثمن، والسلعة أو الخدمة، وموعد التسليم، والرسوم الإدارية معلومةً بوضوح تام قبل التوقيع، لأن الغموض المتعمد يفتح باب أكل أموال الناس بالباطل.',
        detailEn:
          'Price, deliverables, schedules, and all fees must be clearly disclosed before agreement; concealed clauses that lead to disputes invalidate ethical trade.',
      },
      {
        titleAr: '٤. منع الميسر والغش والاحتكار',
        titleEn: '4. Prohibiting Gambling, Fraud & Price Gouging',
        detailAr:
          'تحرم كل معاملة تقوم على الحظ الصرف والمقامرة أو التدليس في جودة المنتج أو حبس السلع الضرورية لرفع أسعارها على الناس.',
        detailEn:
          'Zero-sum gambling, deceptive marketing, concealing defects, and hoarding essential goods to manipulate prices are strictly prohibited.',
      },
    ],
    madhhabNoteAr:
      'تُقرّر القاعدة الفقهية المعتمدة عند الأئمة الأربعة ومجمع البحوث الإسلامية بالأزهر أن «العبرة في العقود بالمقاصد والمعاني لا بالألفاظ والمباني»، فلا يكفي تغيير اسم العقد لتحليل محرم، ولا يحرم عقد نافع لمجرد حداثة اسمه.',
    madhhabNoteEn:
      'All four schools and Al-Azhar’s Islamic Research Academy uphold the maxim: “In contracts, weight is given to substance and objectives, not mere labels.”',
    editorialSummaryAr:
      'قبل الدخول في أي عقد مالي جديد اسأل نفسك أربعة أسئلة: هل النشاط حلال؟ هل كل الشروط والرسوم واضحة؟ هل هناك ظلم أو غرر فاحش؟ وهل يوجد مقابل حقيقي من سلعة أو منفعة أو استثمار؟',
    editorialSummaryEn:
      'Before entering any financial agreement, verify four essentials: lawful activity, full transparency, absence of exploitation or gambling, and real economic value.',
    commonMistakesAr: [
      'التساهل في التوقيع على عقود مالية أو إلكترونية دون قراءة بند الشروط والغرامات.',
      'التسرع في تحريم كل معاملة حديثة دون الرجوع لأهل الاختصاص والمجامع الفقهية.',
      'تبرير الكسب المحرم بانتشاره بين الناس، فالحلال بيّن والحرام بيّن.',
    ],
    commonMistakesEn: [
      'Signing financial or digital agreements without reading fee and penalty clauses.',
      'Issuing hasty prohibitions on modern tools without consulting qualified scholars.',
      'Justifying unlawful earnings merely because they are widespread.',
    ],
    summaryByLocale: {
      ar: 'القواعد الشرعية الخمس الحاكمة للعقود المعاصرة، والفرق بين الربا والتمويل الحلال.',
      en: 'Five foundational principles governing modern finance and the distinction between Riba and lawful trade.',
      es: 'Cinco principios rectores de los contratos modernos y la diferencia entre riba y comercio lícito.',
      fr: 'Les cinq principes directeurs des contrats modernes et la distinction entre riba et financement licite.',
      nl: 'Vijf kernprincipes voor moderne contracten en het verschil tussen riba en halal handel.',
      de: 'Fünf Grundprinzipien moderner Verträge und der Unterschied zwischen Riba und erlaubtem Handel.',
      tr: 'Modern finans sözleşmelerini yöneten beş temel ilke ve helal ticaret ile faiz farkı.',
      id: 'Lima kaidah pokok transaksi modern serta perbedaan jelas antara jual beli halal dan riba.',
      it: 'Cinque principi fondamentali dei contratti moderni e differenza tra riba e commercio lecito.',
    },
    references: [
      {
        bookAr: 'المعاملات المالية المعاصرة في الفقه الإسلامي',
        bookEn: 'Contemporary Financial Transactions in Islamic Jurisprudence',
        authorAr: 'أ.د. وهبة الزحيلي — ومجمع البحوث الإسلامية بالأزهر',
        authorEn: 'Prof. Wahbah al-Zuhayli & Al-Azhar Islamic Research Academy',
      },
    ],
    linkedTool: 'zakah',
    studioQuoteAr: '﴿وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا﴾ — سورة البقرة: ٢٧٥',
    studioQuoteEn: '“Allah has permitted trade and has forbidden usury.” — Surah Al-Baqarah 2:275',
    keywords: ['المعاملات المالية', 'الربا', 'التمويل الحلال', 'الغرر', 'قواعد البيع', 'islamic finance', 'riba'],
  },
  {
    id: 'fiqh-fin-banks-certificates',
    order: 16,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'أحكام البنوك والشهادات الادخارية والودائع الاستثمارية',
      en: 'Banking, Savings Certificates & Investment Deposits',
      es: 'Banca, Certificados de Ahorro y Depósitos de Inversión',
      fr: 'Banques, Certificats d’Épargne et Dépôts d’Investissement',
      nl: 'Banken, Spaarcertificaten en Beleggingsdeposito’s',
      de: 'Banken, Sparzertifikate und Anlagekonten',
      tr: 'Bankalar, Tasarruf Sertifikaları ve Yatırım Mevduatları',
      id: 'Hukum Bank, Sertifikat Tabungan & Deposito Investasi',
      it: 'Banche, Certificati di Risparmio e Depositi di Investimento',
    },
    subtitleAr:
      'عرض أمين ومنصف لقرار مجمع البحوث الإسلامية بالأزهر ودار الإفتاء المصرية بجانب رأي مجمع الفقه الإسلامي الدولي.',
    subtitleEn:
      'A fair, documented presentation of Al-Azhar Islamic Research Academy and Dar al-Ifta rulings alongside the International Islamic Fiqh Academy.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 278,
        endAyah: 279,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَذَرُوا مَا بَقِيَ مِنَ الرِّبَا إِن كُنتُم مُّؤْمِنِينَ',
        translationEn: 'O you who believe, be mindful of Allah and give up what remains of usury if you are believers.',
      },
    ],
    hadithEvidence: {
      arabicText: '«دَعْ مَا يَرِيبُكَ إِلَى مَا لَا يَرِيبُكَ»',
      translationEn: '“Leave that which makes you doubt for that which does not make you doubt.”',
      narratorAr: 'عن الحسن بن علي رضي الله عنهما',
      narratorEn: 'Narrated by Al-Hasan ibn Ali (RA)',
      sourceAr: 'سنن الترمذي (٢٥١٨) والنسائي (٥٧١١) — حديث حسن صحيح',
      sourceEn: 'Sunan al-Tirmidhi (2518) & al-Nasa’i (5711)',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'التكييف الفقهي للحسابات والشهادات البنكية عند أهل العلم',
    rulingTitleEn: 'Jurisprudential Classification of Bank Accounts & Certificates',
    steps: [
      {
        titleAr: '١. الحسابات الجارية وحفظ الأموال والتحويلات (جائزة بالاتفاق)',
        titleEn: '1. Current Accounts, Safekeeping & Transfers (Unanimously Permitted)',
        detailAr:
          'اتفق العلماء المعاصرون على جواز فتح الحساب الجاري واستلام الراتب وتحويل الأموال وسداد الفواتير عبر البنوك لحفظ المال وتيسير المعاملات، ما دام دون فوائد ربوية.',
        detailEn:
          'Contemporary scholars unanimously agree that non-interest checking accounts, salary deposits, wire transfers, and bill payments via banks are permissible for safekeeping and convenience.',
      },
      {
        titleAr: '٢. شهادات الادخار والودائع الاستثمارية — رأي مجمع البحوث الإسلامية بالأزهر ودار الإفتاء المصرية',
        titleEn: '2. Savings Certificates — Al-Azhar & Dar al-Ifta View',
        detailAr:
          'أجاز مجمع البحوث الإسلامية بالأزهر الشريف ودار الإفتاء المصرية شهادات الاستثمار والودائع البنكية ذات العائد المحدد مسبقاً، وكيّفوها على أنها «عقد تمويل واستثمار مستحدث» لا قرضاً ربوياً، وأن تحديد نسبة العائد مبنيّ على دراسة الجدوى ومنع النزاع، وبخاصة لصغار المدخرين وأصحاب المعاشات والأرامل، وهو رأي معتبر يُفتى به في مصر ولا يُنكر على من قلّده.',
        detailEn:
          'Al-Azhar’s Islamic Research Academy and Dar al-Ifta al-Misriyyah permit investment certificates and bank deposits with pre-calculated returns, classifying them as a modern regulated investment-financing contract based on feasibility studies rather than an exploitative loan.',
      },
      {
        titleAr: '٣. رأي مجمع الفقه الإسلامي الدولي والبنوك الإسلامية',
        titleEn: '3. International Islamic Fiqh Academy & Islamic Banking View',
        detailAr:
          'ذهب مجمع الفقه الإسلامي الدولي بجدة وجمهور هيئات الرقابة الشرعية إلى تكييف الوديعة البنكية التقليدية على أنها قرض مضمون، فيرون حرمة الفائدة المحددة مسبقاً ويدعون إلى الاستثمار عبر البنوك الإسلامية (المضاربة والمرابحة والوكالة بالاستثمار) أو الصناديق الشرعية والأصول الحقيقية خروجاً من الخلاف.',
        detailEn:
          'The International Islamic Fiqh Academy (Jeddah) and Shariah supervisory boards classify conventional bank deposits as guaranteed loans, advising Muslims to use Islamic banking Mudarabah/Wakalah deposits or Shariah-compliant investment funds to avoid scholarly dispute.',
      },
      {
        titleAr: '٤. ضابط الأدب عند الخلاف الفقهي المعتبر',
        titleEn: '4. Scholarly Etiquette in Valid Jurisprudential Disagreement',
        detailAr:
          'القاعدة الشرعية: «لا يُنكر المختلف فيه، وإنما يُنكر المتفق عليه»؛ فمن أخذ بفتوى دار الإفتاء والأزهر فلا إثم عليه ولا يُطعن في دينه، ومن أخذ بالاحتياط وتوجه للبدائل الاستثمارية الإسلامية المتاحة فله أجر الورع والتحري.',
        detailEn:
          'Following the maxim “No condemnation in matters of valid juristic disagreement,” one who follows Dar al-Ifta and Al-Azhar is not blamed, and one who opts for Islamic banking alternatives out of caution is rewarded for conscientiousness.',
      },
    ],
    madhhabNoteAr:
      'الإنصاف العلمي يقتضي بيان القولين المعتبرين معاً: قول الأزهر ودار الإفتاء بالجواز وتكييفها تمويلاً استثمارياً، وقول مجمع الفقه الإسلامي الدولي بالتحريم والدعوة للبدائل الشرعية، مع إجماع الجميع على حرمة ربا القروض الاستغلالية.',
    madhhabNoteEn:
      'Scholarly honesty presents both recognized positions fairly: Al-Azhar/Dar al-Ifta’s investment-financing classification and the International Fiqh Academy’s insistence on Islamic profit-sharing instruments, while all unite against exploitative usury.',
    editorialSummaryAr:
      'في مسائل البنوك والشهادات يوجد اجتهاد مؤسسي معتبر بين الأزهر ودار الإفتاء من جهة ومجمع الفقه الإسلامي من جهة أخرى؛ فاستفتِ قلبك واختر الأوثق لدينك وحاجتك دون تكفير أو تبديع لمخالفك.',
    editorialSummaryEn:
      'Institutional scholarship holds two respected perspectives on savings certificates; act with sincerity and informed guidance without harshness toward those following another recognized council.',
    commonMistakesAr: [
      'إطلاق التكفير أو الاتهام بالفسق على من يقلّد فتوى دار الإفتاء والأزهر الشريف في الشهادات.',
      'نسيان إخراج زكاة المال الواجبة على أصل الوديعة أو عائدها (بضوابطها المقررة في باب الزكاة).',
      'أخذ قروض استهلاكية بفوائد مركبة لغير ضرورة ملجئة مما يُغرق الأسرة في الديون.',
    ],
    commonMistakesEn: [
      'Condemning Muslims who rely on Al-Azhar and Dar al-Ifta institutional fatwas.',
      'Forgetting to pay obligatory Zakah on savings deposits and certificates.',
      'Taking unnecessary high-interest consumer loans that burden family stability.',
    ],
    summaryByLocale: {
      ar: 'أحكام الحسابات الجارية والشهادات البنكية ببيان رأي الأزهر ودار الإفتاء ورأي مجمع الفقه الدولي.',
      en: 'Current accounts, savings certificates, and deposits presented fairly across Al-Azhar and International Fiqh Academy rulings.',
      es: 'Cuentas corrientes, certificados de ahorro y depósitos según Al-Azhar y la Academia Internacional de Fiqh.',
      fr: 'Comptes courants, certificats d’épargne et dépôts selon Al-Azhar et l’Académie Internationale du Fiqh.',
      nl: 'Betaalrekeningen, spaarcertificaten en deposito’s volgens Al-Azhar en de Internationale Fiqh-Academie.',
      de: 'Girokonten, Sparzertifikate und Einlagen nach Al-Azhar und der Internationalen Fiqh-Akademie.',
      tr: 'Vadesiz hesaplar, tasarruf sertifikaları ve mevduatlar hakkında El-Ezher ve Uluslararası Fıkıh Akademisi görüşleri.',
      id: 'Hukum rekening giro, sertifikat tabungan, dan deposito menurut Al-Azhar serta Akademi Fikih Internasional.',
      it: 'Conti correnti, certificati di risparmio e depositi secondo Al-Azhar e l’Accademia Internazionale di Fiqh.',
    },
    references: [
      {
        bookAr: 'قرارات مجمع البحوث الإسلامية بالأزهر وفتاوى دار الإفتاء المصرية في المعاملات المصرفية',
        bookEn: 'Resolutions of Al-Azhar Islamic Research Academy & Dar al-Ifta al-Misriyyah',
        authorAr: 'مجمع البحوث الإسلامية ودار الإفتاء المصرية',
        authorEn: 'Al-Azhar Islamic Research Academy & Dar al-Ifta',
      },
      {
        bookAr: 'قرارات مجمع الفقه الإسلامي الدولي بجدة (الدورة السادسة)',
        bookEn: 'Resolutions of the International Islamic Fiqh Academy (Jeddah)',
        authorAr: 'مجمع الفقه الإسلامي الدولي',
        authorEn: 'International Islamic Fiqh Academy',
      },
    ],
    linkedTool: 'zakah',
    studioQuoteAr: '«لا يُنكر المختلف فيه، وإنما يُنكر المتفق عليه» — قاعدة فقهية معتمدة',
    studioQuoteEn: '“There is no condemnation in matters of valid scholarly disagreement.” — Classical Legal Maxim',
    keywords: ['البنوك', 'شهادات الادخار', 'فوائد البنوك', 'الودائع', 'دار الإفتاء', 'الأزهر', 'banks', 'certificates'],
  },
  {
    id: 'fiqh-fin-installments-murabaha',
    order: 17,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'البيع بالتقسيط والمرابحة والتمويل العقاري وتمويل السيارات',
      en: 'Installment Sales, Murabaha & Real Estate / Auto Financing',
      es: 'Venta a Plazos, Murabaha y Financiación Inmobiliaria o de Vehículos',
      fr: 'Vente à Tempérament, Mourabaha et Financement Immobilier / Auto',
      nl: 'Verkoop op Afbetaling, Murabaha en Woning-/Autofinanciering',
      de: 'Ratenkauf, Murabaha sowie Immobilien- und Autofinanzierung',
      tr: 'Taksitli Satış, Murâbaha ve Konut / Araç Finansmanı',
      id: 'Jual Beli Kredit (Taqsith), Murabahah & Pembiayaan Rumah/Kendaraan',
      it: 'Vendita a Rate, Murabaha e Finanziamento Immobiliare e Auto',
    },
    subtitleAr:
      'ضوابط الشراء بالتقسيط بزيادة معلومة على سعر الكاش، وحكم المرابحة للآمر بالشراء، والتحذير من غرامات التأخير الربوية.',
    subtitleEn:
      'Rules for installment pricing above cash price, Murabaha home/auto financing, and avoiding compounding late-payment penalties.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 282,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰ أَجَلٍ مُّسَمًّى فَاكْتُبُوهُ',
        translationEn: 'O you who believe, when you contract a debt for a specified term, write it down.',
      },
    ],
    hadithEvidence: {
      arabicText: '«رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى»',
      translationEn: '“May Allah have mercy on a person who is gracious when selling, when buying, and when collecting a debt.”',
      narratorAr: 'عن جابر بن عبد الله رضي الله عنهما',
      narratorEn: 'Narrated by Jabir ibn Abdullah (RA)',
      sourceAr: 'صحيح البخاري (٢٠٧٦)',
      sourceEn: 'Sahih al-Bukhari (2076)',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'شروط صحة البيع بالتقسيط والمرابحة التمويلية',
    rulingTitleEn: 'Validity Conditions for Installments & Murabaha Financing',
    steps: [
      {
        titleAr: '١. جواز زيادة الثمن المؤجل على الثمن الحال (الكاش)',
        titleEn: '1. Permissibility of a Higher Deferred Price',
        detailAr:
          'أجمع جمهور الفقهاء من المذاهب الأربعة ومجمع الفقه الإسلامي ودار الإفتاء المصرية على جواز بيع السلعة بالتقسيط بسعر أعلى من سعرها النقدي الفوري، بشرط أن يُتفق في المجلس على سعر واحد محدد وأقساط معلومة قبل الافتراق.',
        detailEn:
          'The four schools, International Fiqh Academy, and Dar al-Ifta agree that selling goods on installments at a higher price than the cash price is lawful, provided one final total price and schedule are agreed upon at contract signing.',
      },
      {
        titleAr: '٢. ضابط المرابحة للآمر بالشراء (التمويل العقاري والسيارات)',
        titleEn: '2. Rules of Murabaha Home & Auto Financing',
        detailAr:
          'تصح المرابحة عبر البنك أو شركة التمويل إذا اشترت الجهة الممولة السلعة (الشقة أو السيارة) وتملكتها حقيقة أو حكماً ثم باعتها للعميل بربح معلوم وثمن مقسّط ثابت لا يزيد بتأخر السداد، وهو ما قررته دار الإفتاء والمجامع الفقهية.',
        detailEn:
          'Murabaha financing is sound when the financing institution genuinely acquires ownership of the home or vehicle first, then resells it to the buyer at an agreed fixed markup with clear installments.',
      },
      {
        titleAr: '٣. تحريم غرامات التأخير المركّبة التي ينتفع بها البائع',
        titleEn: '3. Prohibiting Compounding Late-Payment Interest',
        detailAr:
          'لا يجوز شرعاً اشتراط زيادة ربوية على أصل الدين عند تعثر المشتري المعسر؛ بل الواجب إنظار المعسر: ﴿وَإِن كَانَ ذُو عُسْرَةٍ فَنَظِرَةٌ إِلَىٰ مَيْسَرَةٍ﴾، ويجوز أخذ ضمانات (كالرهن أو الشيكات) لحفظ الحق من المماطل القادر.',
        detailEn:
          'Adding compounding interest to unpaid installments of a financially distressed buyer is prohibited; creditors may take lawful collateral to deter willful default while granting respite to genuine hardship.',
      },
      {
        titleAr: '٤. السداد المعجّل وقاعدة «ضع وتعجّل»',
        titleEn: '4. Early Settlement Discounts',
        detailAr:
          'إذا رغب المشتري في سداد الأقساط مبكراً وتنازل البائع أو الجهة الممولة عن جزء من الأرباح المستقبلية طواعية عند السداد (دون شرط مسبق في العقد)، جاز ذلك عند دار الإفتاء وجماعة من الفقهاء تيسيراً على الناس.',
        detailEn:
          'If a buyer settles early and the seller voluntarily waives part of the remaining profit upon settlement (without binding prior stipulation), Dar al-Ifta and many jurists permit it as an act of ease.',
      },
    ],
    madhhabNoteAr:
      'القاعدة الذهبية عند دار الإفتاء والمجامع الفقهية: «إذا توسطت السلعة فلا ربا»، ما دامت المعاملة بيعاً حقيقياً لسلعة مقصودة وليست حيلةً للحصول على نقد مقابل نقد أكثر (التورق الصوري أو العينة المحرمة).',
    madhhabNoteEn:
      'Dar al-Ifta highlights the guiding principle: “Where a real asset genuinely mediates the sale, it is lawful trade—not usury,” provided it is not a sham transaction masking a cash loan.',
    editorialSummaryAr:
      'الشراء بالتقسيط والمرابحة العقارية والسيارات حلال بشروط واضحة: سلعة حقيقية، ثمن إجمالي ثابت ومعلوم، والقدرة المتوقعة على السداد دون إرهاق الأسرة.',
    editorialSummaryEn:
      'Installment buying and genuine Murabaha financing are halal when tied to a real asset with a fixed total price and responsible household budgeting.',
    commonMistakesAr: [
      'شراء سلعة ثم بيعها فوراً لنفس البائع بسعر أقل للحصول على كاش (بيع العينة المحرم).',
      'الدخول في أقساط تفوق دخل الأسرة مما يوقع المسلم في التعثر والمماطلة.',
      'جهالة الثمن النهائي في العقد أو ربطه بفائدة متغيرة مجهولة غير منضبطة.',
    ],
    commonMistakesEn: [
      'Selling an item immediately back to the same vendor for less cash (prohibited Inah).',
      'Committing to installments beyond realistic household capacity.',
      'Signing contracts with an unknown final price or arbitrary variable interest hikes.',
    ],
    summaryByLocale: {
      ar: 'ضوابط البيع بالتقسيط والمرابحة والتمويل العقاري والسيارات وحكم السداد المعجّل.',
      en: 'Rules for installment sales, Murabaha home/auto financing, and early settlement.',
      es: 'Reglas de compra a plazos, Murabaha inmobiliaria y liquidación anticipada.',
      fr: 'Règles de vente à tempérament, Mourabaha immobilière et remboursement anticipé.',
      nl: 'Regels voor afbetaling, Murabaha woning-/autofinanciering en vervroegde aflossing.',
      de: 'Regeln für Ratenkauf, Murabaha-Finanzierung und vorzeitige Rückzahlung.',
      tr: 'Taksitli satış, murâbaha konut/araç finansmanı ve erken ödeme hükümleri.',
      id: 'Syarat sah jual beli kredit, murabahah properti/kendaraan, dan pelunasan dipercepat.',
      it: 'Regole per vendita a rate, Murabaha immobiliare e saldo anticipato.',
    },
    references: [
      {
        bookAr: 'قرار مجمع الفقه الإسلامي الدولي رقم ٥١ في البيع بالتقسيط، وفتاوى دار الإفتاء في المرابحة',
        bookEn: 'International Islamic Fiqh Academy Resolution #51 & Dar al-Ifta Murabaha Fatwas',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '«رَحِمَ اللَّهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى» — صحيح البخاري',
    studioQuoteEn: '“May Allah have mercy on one who is gracious when selling, buying, and collecting.” — Sahih al-Bukhari',
    keywords: ['التقسيط', 'المرابحة', 'التمويل العقاري', 'تقسيط السيارات', 'غرامة التأخير', 'installments', 'murabaha'],
  },
  {
    id: 'fiqh-fin-ecommerce-dropshipping',
    order: 18,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'التجارة الإلكترونية والدروبشيبينغ والتسويق بالعمولة (الأفيلييت)',
      en: 'E-Commerce, Online Stores, Dropshipping & Affiliate Marketing',
      es: 'Comercio Electrónico, Dropshipping y Marketing de Afiliados',
      fr: 'E-Commerce, Dropshipping et Marketing d’Affiliation',
      nl: 'E-Commerce, Dropshipping en Affiliate Marketing',
      de: 'E-Commerce, Dropshipping und Affiliate-Marketing',
      tr: 'E-Ticaret, Stoksuz Satış (Dropshipping) ve Satış Ortaklığı',
      id: 'E-Commerce, Toko Online, Dropshipping & Pemasaran Afiliasi',
      it: 'E-Commerce, Dropshipping e Affiliate Marketing',
    },
    subtitleAr:
      'أحكام البيع أونلاين، وصف السلعة وحق الاسترجاع، وضوابط الدروبشيبينغ والوساطة الإلكترونية بفتاوى الأزهر ودار الإفتاء.',
    subtitleEn:
      'Rules for online retail, honest descriptions, return policies, and permissible structuring of dropshipping and affiliate commissions.',
    quranEvidences: [
      {
        surah: 83,
        ayah: 1,
        endAyah: 3,
        surahNameAr: 'سورة المطففين',
        surahNameEn: 'Surah Al-Mutaffifin',
        arabicText: 'وَيْلٌ لِّلْمُطَفِّفِينَ ۝ الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ ۝ وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ',
        translationEn: 'Woe to those who give less than due—who demand full measure when receiving, yet shortchange others when measuring or weighing.',
      },
    ],
    hadithEvidence: {
      arabicText: '«الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا»',
      translationEn: '“Buyer and seller have the option to cancel until they part; if they are truthful and transparent, their sale is blessed; if they conceal and lie, its blessing is erased.”',
      narratorAr: 'عن حكيم بن حزام رضي الله عنه',
      narratorEn: 'Narrated by Hakim ibn Hizam (RA)',
      sourceAr: 'صحيح البخاري (٢٠٧٩) وصحيح مسلم (١٥٣٢)',
      sourceEn: 'Sahih al-Bukhari (2079) & Sahih Muslim (1532)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon (Muttafaq Alayh)',
    },
    rulingTitleAr: 'كيف تكون تجارتك الإلكترونية حلالاً ومباركة؟',
    rulingTitleEn: 'How to Keep Your Online Business Completely Halal',
    steps: [
      {
        titleAr: '١. البيع الإلكتروني المباشر (جائز بضوابط الوضوح)',
        titleEn: '1. Direct Online Retail (Permissible with Clarity)',
        detailAr:
          'البيع عبر المتاجر والتطبيقات جائز شرعاً، ويجب فيه ذكر المواصفات الحقيقية والمقاسات والعيوب إن وُجدت، واستخدام صور حقيقية لا تخدع المشتري، وإثبات حقه في خيار الرؤية والاسترجاع إذا خالف المنتج الوصف.',
        detailEn:
          'Selling through online stores and apps is lawful provided specifications, sizing, real photos, and clear return policies are disclosed so buyers receive exactly what was promised.',
      },
      {
        titleAr: '٢. التسويق بالعمولة (Affiliate Marketing) — جائز كسمسرة ووكالة',
        titleEn: '2. Affiliate Marketing (Permissible Brokerage)',
        detailAr:
          'التسويق بالعمولة جائز شرعاً باعتباره سمسرةً أو جعالةً مباحة، بشرط أن تكون السلعة أو الخدمة المُسوَّق لها حلالاً في ذاتها، وألا يستخدم المسوّق تقييمات وهمية أو وعوداً كاذبة لتضليل المشتري.',
        detailEn:
          'Affiliate marketing is a lawful brokerage/commission contract provided the promoted product is halal and the marketer avoids fake reviews or deceptive claims.',
      },
      {
        titleAr: '٣. حكم الدروبشيبينغ (Dropshipping) والبديل الشرعي السليم',
        titleEn: '3. Dropshipping & Its Shariah-Compliant Structure',
        detailAr:
          'نهى النبي ﷺ عن «بيع ما ليس عندك» (بأن تبيع سلعة معيّنة لا تملكها ولا تملك إذن بيعها). ويصح الدروبشيبينغ شرعاً بإحدى طريقتين معتمدتين: (أ) أن تعمل وكيلاً أو مسوّقاً بالعمولة بإذن المورّد وبعلم المشتري، أو (ب) أن يكون بيعاً بالوصف في الذمة (عقد السَّلَم المنضبط) مع ضمانك الكامل للتسليم والاسترجاع ومواصفات المنتج.',
        detailEn:
          'Because the Prophet ﷺ prohibited selling a specific item one neither owns nor is authorized to sell, dropshipping becomes fully halal either by (a) acting as an authorized agent/broker for the supplier transparently, or (b) structuring it as a well-defined Salam (description-based sale) where the seller guarantees specs and full return liability.',
      },
      {
        titleAr: '٤. تحريم التقييمات الوهمية وشراء المتابعين المزيفين',
        titleEn: '4. Prohibiting Fake Reviews & Deceptive Metrics',
        detailAr:
          'كتابة تعليقات مدح مزيفة لمتجرك أو إيهام العملاء بنفاد الكمية كذباً أو رفع السعر ثم ادعاء «خصم وهمي» يدخل في النجش والغش المحرم الذي يمحق بركة الرزق.',
        detailEn:
          'Posting fake customer reviews, fabricated scarcity timers, or fake markdown discounts constitute prohibited deception (Najsh and Ghish) that erodes blessing.',
      },
    ],
    madhhabNoteAr:
      'قررت دار الإفتاء المصرية ومجمع الفقه الإسلامي أن العقود عبر الإنترنت والتوقيع الإلكتروني لها كامل الأثر الشرعي والقانوني، ويُعدّ وقت تأكيد الطلب إلكترونياً بمنزلة الإيجاب والقبول في مجلس العقد.',
    madhhabNoteEn:
      'Dar al-Ifta and the Islamic Fiqh Academy affirm that digital contracts and online order confirmations constitute valid offer and acceptance with full legal and moral weight.',
    editorialSummaryAr:
      'الصدق في وصف المنتج، والوفاء بسياسة الاسترجاع، وتكييف الدروبشيبينغ كوكالة بإذن المورّد أو بيع موصوف مضمون في الذمة — هي مفاتيح البركة في التجارة الإلكترونية.',
    editorialSummaryEn:
      'Honest product descriptions, fair return policies, and transparent agency/guaranteed-delivery dropshipping are the keys to blessed e-commerce.',
    commonMistakesAr: [
      'عرض صور احترافية لمنتج فاخر ثم شحن نسخة رديئة مختلفة الجودة للمشتري.',
      'رفض استرجاع سلعة معيبة أو مخالفة للوصف رغم ضمان حق المشتري شرعاً وقانوناً.',
      'الترويج لمنتجات أو تطبيقات محرمة (كالمراهنات) مقابل عمولة تسويق.',
    ],
    commonMistakesEn: [
      'Displaying premium photos while shipping an inferior product.',
      'Refusing refunds for defective or misdescribed items.',
      'Promoting prohibited products or gambling apps for affiliate commissions.',
    ],
    summaryByLocale: {
      ar: 'ضوابط البيع أونلاين، التسويق بالعمولة (الأفيلييت)، والتكييف الشرعي الصحيح للدروبشيبينغ.',
      en: 'Online retail ethics, affiliate marketing rules, and Shariah-compliant dropshipping.',
      es: 'Comercio en línea, marketing de afiliados y estructura lícita del dropshipping.',
      fr: 'E-commerce, marketing d’affiliation et structuration licite du dropshipping.',
      nl: 'Online verkoop, affiliate marketing en Shariah-conforme dropshipping.',
      de: 'Online-Handel, Affiliate-Marketing und schariakonformes Dropshipping.',
      tr: 'E-ticaret, satış ortaklığı ve stoksuz satışın (dropshipping) helal çerçevesi.',
      id: 'Hukum toko online, pemasaran afiliasi, dan skema dropshipping yang sah.',
      it: 'Commercio online, affiliate marketing e dropshipping conforme alla Sharia.',
    },
    references: [
      {
        bookAr: 'فتاوى دار الإفتاء المصرية في التجارة الإلكترونية والتسويق بالعمولة',
        bookEn: 'Dar al-Ifta Fatwas on E-Commerce & Affiliate Marketing',
        authorAr: 'دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى',
        authorEn: 'Dar al-Ifta al-Misriyyah & Al-Azhar Fatwa Center',
      },
    ],
    studioQuoteAr: '«فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا» — متفق عليه',
    studioQuoteEn: '“If both buyer and seller are truthful and transparent, their sale is blessed.” — Agreed Upon',
    keywords: ['التجارة الإلكترونية', 'الدروبشيبينغ', 'التسويق بالعمولة', 'البيع أونلاين', 'الأفيلييت', 'ecommerce', 'dropshipping', 'affiliate'],
  },
  {
    id: 'fiqh-fin-credit-cards-wallets',
    order: 19,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'البطاقات البنكية (الخصم والائتمان) والمحافظ الإلكترونية والتحويلات الفورية',
      en: 'Debit & Credit Cards, Digital Wallets & Instant Transfers',
      es: 'Tarjetas de Débito/Crédito, Billeteras Digitales y Transferencias',
      fr: 'Cartes de Débit/Crédit, Portefeuilles Numériques et Virements',
      nl: 'Betaalpassen, Creditcards, Digitale Wallets en Directe Overboekingen',
      de: 'Debit- & Kreditkarten, digitale Geldbörsen und Sofortüberweisungen',
      tr: 'Banka/Kredi Kartları, Dijital Cüzdanlar ve Anlık Transferler',
      id: 'Kartu Debit/Kredit, Dompet Digital & Transfer Instan',
      it: 'Carte di Debito/Credito, Portafogli Digitali e Bonifici Istantanei',
    },
    subtitleAr:
      'الفرق الشرعي بين بطاقة الخصم المباشر وبطاقة الائتمان (الكريدت كارد)، وحكم عمولة المحافظ الإلكترونية.',
    subtitleEn:
      'Clear rulings distinguishing debit/prepaid cards from credit cards, grace-period settlement, and digital wallet transfer fees.',
    quranEvidences: [
      {
        surah: 5,
        ayah: 1,
        surahNameAr: 'سورة المائدة',
        surahNameEn: 'Surah Al-Ma’idah',
        arabicText: 'يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ',
        translationEn: 'O you who believe, fulfill your contracts and obligations.',
      },
    ],
    hadithEvidence: {
      arabicText: '«الْمُسْلِمُونَ عَلَى شُرُوطِهِمْ، إِلَّا شَرْطًا حَرَّمَ حَلَالًا أَوْ أَحَلَّ حَرَامًا»',
      translationEn: '“Muslims are bound by their stipulated conditions, except a condition that forbids the lawful or permits the unlawful.”',
      narratorAr: 'عن عمرو بن عوف المزني رضي الله عنه',
      narratorEn: 'Narrated by Amr ibn Awf al-Muzani (RA)',
      sourceAr: 'سنن الترمذي (١٣٥٢) وأبو داود (٣٥٩٤)',
      sourceEn: 'Sunan al-Tirmidhi (1352) & Abu Dawud (3594)',
      gradeAr: 'حسن صحيح',
      gradeEn: 'Hasan Sahih',
    },
    rulingTitleAr: 'تفصيل الأحكام للبطاقات والمحافظ المعاصرة',
    rulingTitleEn: 'Practical Rulings on Modern Cards & E-Wallets',
    steps: [
      {
        titleAr: '١. بطاقات الخصم المباشر (Debit) ومسبقة الدفع (Prepaid) — جائزة بلا إشكال',
        titleEn: '1. Debit & Prepaid Cards (Fully Permissible)',
        detailAr:
          'السحب والشراء ببطاقة الخصم من رصيدك الفعلي أو البطاقة مسبقة الدفع جائز بالإجماع؛ لأنها وسيلة دفع إلكترونية من مالك الخاص، والرسوم السنوية المعلومة عليها أجرة خدمة إدارية مباحة.',
        detailEn:
          'Debit and prepaid cards draw directly from your own deposited funds; their disclosed annual or service fees are lawful administrative charges.',
      },
      {
        titleAr: '٢. بطاقات الائتمان (Credit Cards) — الضابط الشرعي الحاسم',
        titleEn: '2. Credit Cards — The Decisive Shariah Condition',
        detailAr:
          'يُميّز الفقهاء المعاصرون ودار الإفتاء بين حالتين: (أ) البطاقة الائتمانية المغطاة من البنك الإسلامي أو المستخدمة عند الحاجة (كالحجوزات والسفر) مع التزام صارم بسداد كامل المبلغ خلال فترة السماح المجانية دون أي فائدة تأخير، وقد أجازتها دار الإفتاء بهذا الشرط. (ب) السحب النقدي بفائدة فورية أو تقسيط الرصيد بفوائد ربوية متراكمة فهذا محرم يجب تجنبه.',
        detailEn:
          'Scholars distinguish between using a credit card when needed (e.g., travel bookings) with strict full repayment inside the interest-free grace period (permitted by Dar al-Ifta under this condition) versus revolving balances or cash advances that accrue compounding interest, which must be avoided.',
      },
      {
        titleAr: '٣. المحافظ الإلكترونية والتحويلات الفورية (إنستاباي، فودافون كاش وغيرها)',
        titleEn: '3. Digital Wallets & Instant Bank Transfers',
        detailAr:
          'استخدام المحافظ الإلكترونية وتطبيقات التحويل الفوري جائز شرعاً، والرسوم الثابتة أو النسبية المنخفضة التي تأخذها الشركة مقابل خدمة التشغيل والتحويل ونقل المال أجرة وكالة وخدمة مشروعة، ويجب أن يتفق الطرفان مسبقاً على من يتحمل رسوم السحب.',
        detailEn:
          'Mobile wallets and instant payment networks are lawful; transparent platform service fees for transmission are permissible agency charges, provided sender and recipient agree on who covers withdrawal fees.',
      },
      {
        titleAr: '٤. نقاط المكافآت والاسترداد النقدي (Cashback)',
        titleEn: '4. Loyalty Points & Cashback Rewards',
        detailAr:
          'مكافآت الشراء أو الاسترداد النقدي الممنوحة على بطاقات الخصم أو البطاقات الملتزمة بالسداد دون فوائد تُعدّ هبةً وتخفيضاً ترويجياً مباحاً من البنك أو التاجر.',
        detailEn:
          'Cashback and reward points earned on debit cards or interest-free settled purchases are permissible promotional rebates from the merchant or issuer.',
      },
    ],
    madhhabNoteAr:
      'الخلاصة الميسّرة: اجعل بطاقة الخصم المباشر أو مسبقة الدفع هي الأصل في معاملاتك اليومية؛ وإن اضطررت لبطاقة ائتمان لحجز فندق أو تذكرة أو معاملة إلكترونية ففعّل السداد التلقائي الكامل قبل انتهاء فترة السماح حتى لا تقع في فائدة التأخير.',
    madhhabNoteEn:
      'Best practice: use debit/prepaid cards as your daily default, and if a credit card is necessary for bookings, enable automatic 100% repayment before the grace period ends.',
    editorialSummaryAr:
      'وسائل الدفع الرقمية نعمة وتيسير عظيم متى التزم المسلم بالإنفاق من رصيده وتجنّب فوائد التأخير والسحب النقدي الائتماني.',
    editorialSummaryEn:
      'Digital payment tools are a tremendous convenience when anchored to your own balance and free from late-payment interest.',
    commonMistakesAr: [
      'السحب النقدي من ماكينة الصراف ببطاقة الائتمان (الكريدت) لوجود فائدة فورية من اليوم الأول.',
      'الاكتفاء بدفع «الحد الأدنى» شهرياً مما يُدخل العميل في فوائد مركّبة متصاعدة.',
      'تحويل أموال عبر محفظة دون الاتفاق المسبق على رسوم السحب مما يسبب حرجاً وخلافاً.',
    ],
    commonMistakesEn: [
      'Taking ATM cash advances on a credit card, which accrue immediate interest.',
      'Paying only the minimum monthly statement balance and triggering compounding interest.',
      'Sending wallet transfers without clarifying withdrawal fees beforehand.',
    ],
    summaryByLocale: {
      ar: 'الفرق الشرعي بين بطاقات الخصم والائتمان، والمحافظ الإلكترونية، ونقاط الاسترداد النقدي.',
      en: 'Shariah guidance on debit vs. credit cards, digital wallets, and cashback rewards.',
      es: 'Guía sobre tarjetas de débito y crédito, billeteras digitales y recompensas.',
      fr: 'Règles sur cartes de débit/crédit, portefeuilles numériques et cashback.',
      nl: 'Richtlijnen voor betaalpassen, creditcards, digitale wallets en cashback.',
      de: 'Regeln zu Debit-/Kreditkarten, digitalen Wallets und Cashback.',
      tr: 'Banka ve kredi kartları, dijital cüzdanlar ve nakit iade (cashback) hükümleri.',
      id: 'Hukum kartu debit, kartu kredit, dompet digital, dan poin cashback.',
      it: 'Regole su carte di debito/credito, portafogli digitali e cashback.',
    },
    references: [
      {
        bookAr: 'قرار مجمع الفقه الإسلامي رقم ١٠٨ في بطاقات الائتمان، وفتاوى دار الإفتاء في المحافظ الإلكترونية',
        bookEn: 'International Fiqh Academy Resolution #108 & Dar al-Ifta E-Wallet Fatwas',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ﴾ — سورة المائدة: ١',
    studioQuoteEn: '“O you who believe, fulfill your contracts.” — Surah Al-Ma’idah 5:1',
    keywords: ['بطاقات الائتمان', 'الكريدت كارد', 'المحافظ الإلكترونية', 'فودافون كاش', 'إنستاباي', 'كاش باك', 'credit card', 'wallets'],
  },
  {
    id: 'fiqh-fin-stocks-funds-crypto',
    order: 20,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'الأسهم والبورصة وصناديق الاستثمار والعملات الرقمية (الكريبتو والفوركس)',
      en: 'Stocks, Equity Funds, Cryptocurrencies & Margin Forex',
      es: 'Acciones, Fondos de Inversión, Criptomonedas y Forex',
      fr: 'Actions, Fonds d’Investissement, Cryptomonnaies et Forex',
      nl: 'Aandelen, Beleggingsfondsen, Cryptovaluta en Forex',
      de: 'Aktien, Investmentfonds, Kryptowährungen und Forex',
      tr: 'Hisse Senetleri, Yatırım Fonları, Kripto Paralar ve Foreks',
      id: 'Saham, Reksa Dana Syariah, Kripto & Trading Forex',
      it: 'Azioni, Fondi di Investimento, Criptovalute e Forex',
    },
    subtitleAr:
      'ضوابط الاستثمار الحلال في أسهم الشركات والصناديق الشرعية، وفتوى دار الإفتاء والأزهر في العملات الرقمية والمضاربة بالهامش.',
    subtitleEn:
      'Shariah screening for halal stocks and funds, plus Dar al-Ifta and Al-Azhar rulings on unregulated crypto and leveraged Forex.',
    quranEvidences: [
      {
        surah: 5,
        ayah: 90,
        surahNameAr: 'سورة المائدة',
        surahNameEn: 'Surah Al-Ma’idah',
        arabicText: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ',
        translationEn: 'O you who believe, intoxicants and gambling are impurity from the work of Satan, so avoid them that you may succeed.',
      },
    ],
    hadithEvidence: {
      arabicText: '«نَهَى رَسُولُ اللَّهِ ﷺ عَنْ بَيْعِ الْغَرَرِ»',
      translationEn: '“The Messenger of Allah ﷺ prohibited sales involving excessive uncertainty (Gharar).”',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (RA)',
      sourceAr: 'صحيح مسلم (١٥١٣)',
      sourceEn: 'Sahih Muslim (1513)',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'الميزان الشرعي لأسواق المال المعاصرة',
    rulingTitleEn: 'Shariah Criteria for Modern Capital Markets',
    steps: [
      {
        titleAr: '١. الأسهم النقية وصناديق الاستثمار الشرعية (جائزة بشروط)',
        titleEn: '1. Shariah-Compliant Stocks & Funds (Permissible with Screening)',
        detailAr:
          'يجوز شرعاً شراء أسهم الشركات التي تعمل في أنشطة حلال (كالصناعة والزراعة والطب والتكنولوجيا والعقار والغذاء الحلال) وتلتزم بالضوابط المالية المعتمدة، وكذلك الصناديق الاستثمارية الخاضعة لهيئة رقابة شرعية، لأن السهم يمثل حصةً حقيقية في أصول الشركة وأرباحها.',
        detailEn:
          'Buying shares in companies engaged in lawful sectors (healthcare, manufacturing, technology, agriculture, halal food) that meet Shariah financial screens—as well as supervised Islamic equity funds—is permissible as real partial ownership.',
      },
      {
        titleAr: '٢. الأسهم المحرمة (الأنشطة غير المشروعة)',
        titleEn: '2. Prohibited Equities',
        detailAr:
          'يحرم شراء أسهم شركات الخمور، والمراهنات والقمار، والتبغ، والإعلام الهابط، أو المؤسسات التي يقوم أصل نشاطها على الإقراض الربوي المحض.',
        detailEn:
          'Investing in companies whose primary business involves alcohol, gambling, adult media, or pure usurious lending is strictly prohibited.',
      },
      {
        titleAr: '٣. حكم العملات الرقمية المشفرة (البيتكوين والكريبتو) عند دار الإفتاء والأزهر',
        titleEn: '3. Cryptocurrencies — Dar al-Ifta & Al-Azhar Ruling',
        detailAr:
          'أفتت دار الإفتاء المصرية ومشيخة الأزهر الشريف ومركز الأزهر العالمي للفتوى بتحريم التداول في العملات الرقمية المشفرة غير المغطاة وغير المعترف بها رسمياً (كالبيتكوين وأشباهها)، لما يكتنفها من غرر فاحش وجهالة وتذبذب شديد يُشبه المقامرة، وافتقارها لغطاء أصول حقيقي أو ضمانة بنك مركزي، وفتحها باب الاحتيال وغسل الأموال.',
        detailEn:
          'Dar al-Ifta al-Misriyyah and Al-Azhar Global Fatwa Center prohibit trading unregulated cryptocurrencies due to extreme Gharar, lack of real asset backing or central regulatory protection, gambling-like volatility, and high fraud risk.',
      },
      {
        titleAr: '٤. المضاربة بالرافعة المالية والفوركس بالهامش والخيارات الثنائية (محرمة)',
        titleEn: '4. Leveraged Margin Forex & Binary Options (Prohibited)',
        detailAr:
          'أجمعت المجامع الفقهية ودار الإفتاء على تحريم التداول بالرافعة المالية (الهامش/Margin) والخيارات الثنائية (Binary Options) لاشتمالها على قرض يجرّ نفعاً، وغياب التقابض الحقيقي في الصرف، وغلبة طابع المقامرة وتدمير مدخرات الشباب.',
        detailEn:
          'Fiqh academies and Dar al-Ifta uniformly prohibit leveraged margin Forex and binary options because they combine interest-bearing loans, lack real currency settlement, and operate as high-risk gambling.',
      },
    ],
    madhhabNoteAr:
      'الفرق بين الاستثمار والمقامرة واضح: المستثمر يشتري حصةً في مشروع حقيقي منتج ويدرس قيمته ويصبر على نمائه، أما المقامر فيراهن على صعود وهبوط أرقام وهمية بالرافعة المالية طمعاً في الثراء السريع فيخسر دينه وماله.',
    madhhabNoteEn:
      'True investing owns productive real-world enterprise with patience; gambling bets on leveraged price swings chasing quick windfalls.',
    editorialSummaryAr:
      'استثمر في الأسهم والصناديق الشرعية ذات الأنشطة الحلال والرقابة الموثوقة، وابتعد تماماً عن الفوركس بالهامش والخيارات الثنائية والعملات الرقمية المجهولة.',
    editorialSummaryEn:
      'Focus on Shariah-screened productive equities and funds while avoiding leveraged Forex, binary options, and unregulated speculative crypto.',
    commonMistakesAr: [
      'الانجراف خلف إعلانات «الأرباح اليومية المضمونة» ومجموعات التوصيات الوهمية على الإنترنت.',
      'تداول العملات بالرافعة المالية (١:١٠٠) ورسوم التبييت (Swap) الربوية.',
      'شراء أسهم شركات دون فحص طبيعة نشاطها الحلال أو نسب التطهير إن وُجدت.',
    ],
    commonMistakesEn: [
      'Falling for online “guaranteed daily profit” trading schemes.',
      'Using 1:100 leverage and overnight swap interest on Forex platforms.',
      'Buying stocks without screening the company’s core business for permissibility.',
    ],
    summaryByLocale: {
      ar: 'ضوابط الأسهم الحلال وصناديق الاستثمار الشرعية، وحكم الكريبتو والفوركس والرافعة المالية.',
      en: 'Halal stocks and Islamic funds alongside rulings on crypto, Forex, and leverage.',
      es: 'Acciones lícitas, fondos islámicos y dictámenes sobre cripto y Forex.',
      fr: 'Actions licites, fonds islamiques et avis sur cryptomonnaies et Forex.',
      nl: 'Halal aandelen, fondsen en uitspraken over crypto en Forex.',
      de: 'Halal-Aktien, islamische Fonds sowie Urteile zu Krypto und Forex.',
      tr: 'Helal hisse senetleri, İslami fonlar ve kripto/foreks hükümleri.',
      id: 'Panduan saham dan reksa dana syariah serta hukum kripto dan forex margin.',
      it: 'Azioni lecite, fondi islamici e pareri su criptovalute e Forex.',
    },
    references: [
      {
        bookAr: 'فتوى دار الإفتاء المصرية في تداول العملات الإلكترونية المشفرة والفوركس',
        bookEn: 'Dar al-Ifta Fatwas on Cryptocurrencies & Margin Forex',
        authorAr: 'دار الإفتاء المصرية ومجمع الفقه الإسلامي الدولي',
        authorEn: 'Dar al-Ifta al-Misriyyah & International Fiqh Academy',
      },
    ],
    studioQuoteAr: '«نَهَى رَسُولُ اللَّهِ ﷺ عَنْ بَيْعِ الْغَرَرِ» — صحيح مسلم',
    studioQuoteEn: '“The Messenger of Allah ﷺ prohibited sales involving excessive uncertainty.” — Sahih Muslim',
    keywords: ['البورصة', 'الأسهم', 'صناديق الاستثمار', 'الكريبتو', 'البيتكوين', 'العملات الرقمية', 'الفوركس', 'الرافعة المالية', 'stocks', 'crypto', 'forex'],
  },
  {
    id: 'fiqh-fin-gold-silver-currency',
    order: 21,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'أحكام بيع وشراء الذهب والفضة وتبادل العملات (الصرف)',
      en: 'Rulings on Buying & Selling Gold, Silver & Currency Exchange',
      es: 'Reglas sobre Compra y Venta de Oro, Plata y Cambio de Divisas',
      fr: 'Règles d’Achat et de Vente d’Or, d’Argent et de Change',
      nl: 'Regels voor Koop en Verkoop van Goud, Zilver en Valutawissel',
      de: 'Regeln für Gold-, Silberhandel und Geldwechsel (Sarf)',
      tr: 'Altın, Gümüş Alım Satımı ve Döviz Bozma (Sarf) Hükümleri',
      id: 'Hukum Jual Beli Emas, Perak & Penukaran Mata Uang (Sharf)',
      it: 'Regole su Acquisto/Vendita di Oro, Argento e Cambio Valuta',
    },
    subtitleAr:
      'شرط التقابض الفوري في السبائك والعملات، حكم استبدال الذهب القديم بالجديد، وشراء الذهب أونلاين، والذهب المصوغ.',
    subtitleEn:
      'Immediate settlement in bullion and currencies, exchanging old gold for new properly, online gold purchases, and crafted jewelry.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 275,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا',
        translationEn: 'Allah has permitted trade and has forbidden usury.',
      },
    ],
    hadithEvidence: {
      arabicText: '«الذَّهَبُ بِالذَّهَبِ، وَالْفِضَّةُ بِالْفِضَّةِ... مِثْلًا بِمِثْلٍ، سَوَاءً بِسَوَاءٍ، يَدًا بِيَدٍ، فَإِذَا اخْتَلَفَتْ هَذِهِ الْأَصْنَافُ فَبِيعُوا كَيْفَ شِئْتُمْ إِذَا كَانَ يَدًا بِيَدٍ»',
      translationEn: '“Gold for gold and silver for silver must be equal for equal, hand to hand; if the kinds differ, sell as you wish provided it is hand to hand.”',
      narratorAr: 'عن عبادة بن الصامت رضي الله عنه',
      narratorEn: 'Narrated by Ubadah ibn al-Samit (RA)',
      sourceAr: 'صحيح مسلم (١٥٨٧)',
      sourceEn: 'Sahih Muslim (1587)',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'الضوابط العملية لتجارة الذهب وتبادل العملات',
    rulingTitleEn: 'Practical Rules for Gold Trading & Currency Exchange',
    steps: [
      {
        titleAr: '١. شراء السبائك والجنيهات الذهبية بالمال النقدي',
        titleEn: '1. Buying Gold Bullion & Coins with Cash/Bank Transfer',
        detailAr:
          'يشترط في شراء سبائك الذهب أو الجنيهات الذهبية بالعملة الورقية تحقق «التقابض» في مجلس العقد (أي تسليم الثمن واستلام الذهب فوراً)، ويقوم التحويل البنكي الفوري أو الدفع بالبطاقة الذي يخصم فوراً مقام القبض الحكمي المعتبر عند المجامع الفقهية.',
        detailEn:
          'Buying gold bullion or coins requires spot settlement (immediate payment and delivery/allocation in the same session); instant bank transfer or debit settlement qualifies as valid constructive possession.',
      },
      {
        titleAr: '٢. الطريقة الشرعية الصحيحة لاستبدال الذهب القديم بالجديد',
        titleEn: '2. Properly Exchanging Old Gold for New Gold',
        detailAr:
          'لا يجوز مبادلة ذهب قديم بذهب جديد مع دفع فرق المصنعية مباشرة في عقد واحد عند الجمهور لنهي النبي ﷺ؛ بل الطريقة النبوية الصحيحة السهلة أن يبيع العميل ذهبه القديم للصائغ أولاً ويقبض ثمنه (حقيقةً أو بقيد واضح منفصل)، ثم يشتري الذهب الجديد بالثمن الذي يريده في عقد مستقل.',
        detailEn:
          'Rather than directly swapping old gold for new gold plus cash in one contract, follow the Prophetic guidance: first sell the old gold to the jeweler for its agreed cash price, then use the cash to purchase the new piece in a separate transaction.',
      },
      {
        titleAr: '٣. حكم شراء الذهب المصوغ (الحُليّ) بالتقسيط — بيان الخلاف المعتبر',
        titleEn: '3. Crafted Gold Jewelry on Installments — Fair Summary of Views',
        detailAr:
          'يرى جمهور العلماء والمجامع الفقهية أن الذهب لا يُباع بالتقسيط مطلقاً (سبائك كان أم حُليّاً) لاشتراط التقابض؛ بينما أجازت دار الإفتاء المصرية شراء الذهب المصوغ المعدّ للزينة بالتقسيط لخروجه بالصنعة عن كونه نقداً وثمناً ليصير سلعةً كسائر السلع، مع اتفاق الجميع على منع تقسيط السبائك والعملات الذهبية.',
        detailEn:
          'While the majority of scholars and Fiqh academies require spot payment for all gold, Dar al-Ifta al-Misriyyah permits installment sales strictly for crafted wearable jewelry (treating craftsmanship as transforming it into a commodity), while unanimously prohibiting installment sales of bullion or coins.',
      },
      {
        titleAr: '٤. تبادل العملات المختلفة (الصرف)',
        titleEn: '4. Currency Exchange (Sarf)',
        detailAr:
          'يجوز تبديل عملة بأخرى (كالدولار بالجنيه أو اليورو بالريال) بسعر الصرف المتفق عليه، بشرط التقابض الفوري في المجلس (يداً بيد أو بتحويل بنكي فوري غير مؤجل)، ويحرم صرف العملات بالآجل أو البيع المؤجل للعملات.',
        detailEn:
          'Exchanging different currencies is lawful at any mutually agreed rate provided both currencies are settled on the spot (physically or via instant transfer), with no deferred delivery.',
      },
    ],
    madhhabNoteAr:
      'شراء الذهب عبر الإنترنت والتطبيقات يصح فقط إذا تم الدفع وتعيين السبيكة المشتراة باسم العميل وفاتورتها فوراً مع استلامها أو حفظها أمانةً مفرزة له، أو أن يكون الطلب مجرد «وعد بالشراء» لا ينعقد البيع فيه إلا عند التسليم والدفع مع المندوب يداً بيد.',
    madhhabNoteEn:
      'Online gold purchases are valid either via immediate allocated ownership/invoice upon payment, or by treating the online checkout as a non-binding promise where the actual sale concludes hand-to-hand upon cash-on-delivery.',
    editorialSummaryAr:
      'في السبائك وتبديل العملات: التقابض الفوري هو الشرط الذهبي، وعند استبدال الذهب القديم بالجديد افصل بين عقد البيع الأول وعقد الشراء الثاني بخطوة بسيطة تحفظ بركة مالك.',
    editorialSummaryEn:
      'Spot settlement governs bullion and currency exchange, and separating the sale of old gold from buying new gold keeps every jewelry upgrade cleanly Sunnah-compliant.',
    commonMistakesAr: [
      'حجز سبائك ذهب بدفع عربون وتثبيت السعر مع تأجيل باقي الثمن والاستلام لأسابيع.',
      'تبديل ذهب قديم بذهب جديد ودفع الفرق في عملية واحدة دون فصل البيع عن الشراء.',
      'تبديل عملات أجنبية بالدين المؤجل بين الأصدقاء أو التجار.',
    ],
    commonMistakesEn: [
      'Locking in bullion prices with a partial deposit and deferring full payment/delivery.',
      'Swapping old gold for new gold plus cash in a single combined exchange.',
      'Exchanging foreign currencies on deferred credit terms.',
    ],
    summaryByLocale: {
      ar: 'ضوابط شراء سبائك الذهب، استبدال الذهب القديم بالجديد، الذهب أونلاين، وتبادل العملات.',
      en: 'Rules for gold bullion, swapping old gold for new, online gold, and currency exchange.',
      es: 'Reglas para lingotes de oro, cambio de oro viejo por nuevo y divisas.',
      fr: 'Règles pour l’or, l’échange d’ancien or contre du neuf et le change.',
      nl: 'Regels voor goudstaven, oud goud inruilen en valutawissel.',
      de: 'Regeln für Goldbarren, Altgold-Tausch und Geldwechsel.',
      tr: 'Külçe altın, eski altını yeniyle değiştirme ve döviz sarf hükümleri.',
      id: 'Hukum beli emas batangan, tukar tambah emas, emas online, dan valuta asing.',
      it: 'Regole su lingotti d’oro, permuta oro vecchio/nuovo e cambio valuta.',
    },
    references: [
      {
        bookAr: 'فتاوى دار الإفتاء المصرية في بيع الذهب وتبادل العملات، وصحيح مسلم كتاب المساقاة',
        bookEn: 'Dar al-Ifta Fatwas on Gold & Currency Exchange; Sahih Muslim',
        authorAr: 'دار الإفتاء المصرية والإمام مسلم',
        authorEn: 'Dar al-Ifta & Imam Muslim',
      },
    ],
    linkedTool: 'zakah',
    studioQuoteAr: '«فَإِذَا اخْتَلَفَتْ هَذِهِ الْأَصْنَافُ فَبِيعُوا كَيْفَ شِئْتُمْ إِذَا كَانَ يَدًا بِيَدٍ» — صحيح مسلم',
    studioQuoteEn: '“When the types differ, trade as you wish provided it is hand to hand.” — Sahih Muslim',
    keywords: ['الذهب', 'سبائك الذهب', 'استبدال الذهب', 'شراء الذهب أونلاين', 'الصرف', 'العملات', 'gold', 'currency exchange'],
  },
  {
    id: 'fiqh-fin-partnerships-mudarabah',
    order: 22,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'الشركات والمضاربة والمشاركة والعمل الحر (الفريلانس) وحقوق الملكية',
      en: 'Partnerships, Mudarabah, Freelancing & Intellectual Property',
      es: 'Sociedades, Mudarabah, Trabajo Freelance y Propiedad Intelectual',
      fr: 'Partenariats, Moudaraba, Freelance et Propriété Intellectuelle',
      nl: 'Vennootschappen, Mudarabah, Freelancen en Intellectueel Eigendom',
      de: 'Partnerschaften, Mudaraba, Freelancing und Urheberrecht',
      tr: 'Ortaklıklar, Mudârebe, Serbest Çalışma ve Fikri Mülkiyet',
      id: 'Kemitraan, Mudharabah, Kerja Lepas (Freelance) & Hak Cipta',
      it: 'Società, Mudarabah, Lavoro Freelance e Proprietà Intellettuale',
    },
    subtitleAr:
      'قاعدة تقاسم الربح والخسارة في الشراكات، منع ضمان رأس المال للشريك، وأحكام العمل عن بُعد وحقوق البرمجيات.',
    subtitleEn:
      'Fair profit-and-loss sharing in business partnerships, prohibiting guaranteed capital returns, remote freelance ethics, and copyright.',
    quranEvidences: [
      {
        surah: 38,
        ayah: 24,
        surahNameAr: 'سورة ص',
        surahNameEn: 'Surah Sad',
        arabicText: 'وَإِنَّ كَثِيرًا مِّنَ الْخُلَطَاءِ لَيَبْغِي بَعْضُهُمْ عَلَىٰ بَعْضٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَقَلِيلٌ مَّا هُمْ',
        translationEn: 'Indeed, many partners wrong one another—except those who believe and do righteous deeds, and how few they are.',
      },
    ],
    hadithEvidence: {
      arabicText: '«يَقُولُ اللَّهُ عَزَّ وَجَلَّ: أَنَا ثَالِثُ الشَّرِيكَيْنِ مَا لَمْ يَخُنْ أَحَدُهُمَا صَاحِبَهُ، فَإِذَا خَانَهُ خَرَجْتُ مِنْ بَيْنِهِمَا»',
      translationEn: '“Allah the Almighty says: I am the third partner of two partners as long as neither betrays the other; if one betrays, I depart from between them.”',
      narratorAr: 'عن أبي هريرة رضي الله عنه (حديث قدسي)',
      narratorEn: 'Narrated by Abu Hurayrah (RA) — Hadith Qudsi',
      sourceAr: 'سنن أبي داود (٣٣٨٣) وصححه الحاكم',
      sourceEn: 'Sunan Abu Dawud (3383), authenticated by al-Hakim',
      gradeAr: 'حسن صحيح',
      gradeEn: 'Hasan Sahih',
    },
    rulingTitleAr: 'أحكام الشراكات والمشاريع والعمل الحر المعاصر',
    rulingTitleEn: 'Rules for Business Partnerships & Modern Freelancing',
    steps: [
      {
        titleAr: '١. قاعدة المضاربة والشراكة: الربح بالاتفاق والخسارة على قدر رأس المال',
        titleEn: '1. Mudarabah & Partnership Rule: Agreed Profit Share, Pro-Rata Loss',
        detailAr:
          'في شركة المضاربة (مال من طرف وعمل من طرف آخر) يكون الربح نسبةً شائعة متفقاً عليها (مثل ٥٠٪ و٥٠٪ أو ٦٠٪ و٤٠٪)، وإذا وقعت خسارة بغير تعدٍّ ولا تفريط من العامل فتكون في رأس المال ويخسر العامل جهده، ولا يجوز اشتراط مبلغ مقطوع ثابت شهرياً للمموّل أو ضمان رأس ماله لأن ذلك يحوّل الشراكة لقرض ربوي.',
        detailEn:
          'In Mudarabah (capital from one side, management from the other), profits are split by agreed percentage ratios; non-negligent financial loss is borne by capital while the manager loses effort. Stipulating a guaranteed fixed monthly return or guaranteed capital principal turns partnership into prohibited Riba.',
      },
      {
        titleAr: '٢. توثيق عقد الشراكة ومحاسبة الشفافية',
        titleEn: '2. Written Contracts & Transparent Accounting',
        detailAr:
          'كتابة عقد الشراكة وتحديد اختصاصات كل شريك وراتب الشريك المدير ومواعيد الجرد السنوي وآلية التخارج تحفظ الأخوّة والمودة وتغلق أبواب النزاع.',
        detailEn:
          'Documenting partner roles, management compensation, periodic audits, and exit terms protects both relationships and mutual rights.',
      },
      {
        titleAr: '٣. العمل الحر (Freelancing) والعمل عن بُعد',
        titleEn: '3. Freelancing & Remote Work',
        detailAr:
          'العمل الحر في البرمجة والتصميم والترجمة والتدريس والتسويق حلال وطيب، بشرط الإتقان والوفاء بالمواعيد، وتجنب تصميم أو برمجة مشاريع محرمة (كمواقع القمار أو المحتوى الفاضح أو الربا الصريح).',
        detailEn:
          'Freelance programming, design, translation, teaching, and consulting are noble halal earnings provided work is delivered diligently and avoids directly building prohibited platforms (such as gambling or explicit sites).',
      },
      {
        titleAr: '٤. احترام حقوق الملكية الفكرية والبرمجيات',
        titleEn: '4. Respecting Intellectual Property & Software Licenses',
        detailAr:
          'قرّر مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية أن حقوق التأليف والاختراع والبرمجيات والمحتوى الرقمي حقوق مالية مصونة شرعاً، فلا يجوز سرقتها أو قرصنة البرامج والكتب والدورات المدفوعة لبيعها أو انتهاك حقوق أصحابها.',
        detailEn:
          'The International Islamic Fiqh Academy and Dar al-Ifta affirm that copyrights, patents, software, and paid digital courses are protected property; pirating or reselling them without permission violates Shariah property rights.',
      },
    ],
    madhhabNoteAr:
      'البركة في الشراكة مربوطة بالأمانة والشفافية؛ فكم من شريكين صدقا الله ووثّقا حقوقهما فبارك الله لهما، وكم من شراكة أُقيمت على الحياء دون كتابة فانتهت بالقطيعة.',
    madhhabNoteEn:
      'Partnership blessing rests on trustworthiness and clarity; written agreements are not distrust—they are Quranic wisdom that preserves brotherhood.',
    editorialSummaryAr:
      'وثّق شراكتك كتابةً، واجعل الربح نسبةً مئوية لا مبلغاً مضموناً، وأتقن عملك الحر، واحفظ حقوق الملكية الفكرية لأهلها.',
    editorialSummaryEn:
      'Write down partnership terms, share profits by percentage rather than guaranteed fixed sums, deliver freelance work with excellence, and respect intellectual property.',
    commonMistakesAr: [
      'إعطاء تاجر مالاً مقابل مبلغ شهري ثابت مضمون مع ضمان أصل المال (وهو من صور توظيف الأموال المحرمة).',
      'ترك كتابة عقد الشراكة مع الأقارب والأصدقاء بدعوى «العِشرة والثقة».',
      'استخدام برامج مقرصنة في مشاريع تجارية ربحية أو إعادة بيع دورات تعليمية مسروقة.',
    ],
    commonMistakesEn: [
      'Giving capital to a merchant in exchange for a guaranteed fixed monthly sum plus guaranteed principal.',
      'Skipping written contracts with family or friends out of embarrassment.',
      'Using pirated commercial software or reselling stolen digital courses.',
    ],
    summaryByLocale: {
      ar: 'أحكام الشركات والمضاربة، منع ضمان رأس المال، العمل الحر (الفريلانس)، وحقوق الملكية الفكرية.',
      en: 'Partnerships, Mudarabah profit-sharing, freelance ethics, and intellectual property rights.',
      es: 'Sociedades, Mudarabah, trabajo freelance y respeto a la propiedad intelectual.',
      fr: 'Partenariats, Moudaraba, travail indépendant et propriété intellectuelle.',
      nl: 'Vennootschappen, Mudarabah, freelancen en intellectueel eigendom.',
      de: 'Partnerschaften, Mudaraba, Freelancing und geistiges Eigentum.',
      tr: 'Ortaklıklar, mudârebe kâr-zarar paylaşımı, serbest çalışma ve telif hakları.',
      id: 'Hukum kemitraan, mudharabah, kerja freelance, dan perlindungan hak cipta.',
      it: 'Società, Mudarabah, lavoro freelance e diritti di proprietà intellettuale.',
    },
    references: [
      {
        bookAr: 'قرار مجمع الفقه الإسلامي الدولي رقم ٤٣ في الحقوق المعنوية، وفقه الشركات بالأزهر',
        bookEn: 'International Fiqh Academy Resolution #43 on Intellectual Property & Al-Azhar Partnership Fiqh',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '«أَنَا ثَالِثُ الشَّرِيكَيْنِ مَا لَمْ يَخُنْ أَحَدُهُمَا صَاحِبَهُ» — حديث قدسي (سنن أبي داود)',
    studioQuoteEn: '“I am the third partner of two partners as long as neither betrays the other.” — Hadith Qudsi',
    keywords: ['الشراكة', 'المضاربة', 'الفريلانس', 'العمل الحر', 'الملكية الفكرية', 'البرمجيات المقرصنة', 'partnership', 'freelance', 'copyright'],
  },
  {
    id: 'fiqh-fin-insurance-pensions',
    order: 23,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'التأمين التعاوني والتجاري والمعاشات والجمعيات الشهرية (الجمعية)',
      en: 'Cooperative & Commercial Insurance, Pensions & Savings Circles',
      es: 'Seguros Cooperativos y Comerciales, Pensiones y Cajas de Ahorro',
      fr: 'Assurance Coopérative/Commerciale, Retraites et Tontines Licites',
      nl: 'Coöperatieve & Commerciële Verzekeringen, Pensioenen en Spaarkringen',
      de: 'Genossenschaftliche & kommerzielle Versicherungen, Renten und Sparrunden',
      tr: 'Tekâfül ve Ticari Sigorta, Emeklilik ve Gün/Birikim Grupları',
      id: 'Asuransi Syariah/Konvensional, Pensiun & Arisan Halal',
      it: 'Assicurazione Cooperativa/Commerciale, Pensioni e Gruppi di Risparmio',
    },
    subtitleAr:
      'ضوابط التأمين الصحي وتأمين السيارات والمعاشات التقاعدية، وجواز الجمعية الشهرية بين الأهل والزملاء.',
    subtitleEn:
      'Rulings on health and auto insurance, retirement pensions, and the permissibility of rotating interest-free savings circles (Jam’iyyah).',
    quranEvidences: [
      {
        surah: 5,
        ayah: 2,
        surahNameAr: 'سورة المائدة',
        surahNameEn: 'Surah Al-Ma’idah',
        arabicText: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ',
        translationEn: 'And cooperate in righteousness and piety, but do not cooperate in sin and aggression.',
      },
    ],
    hadithEvidence: {
      arabicText: '«إِنَّ الْأَشْعَرِيِّينَ إِذَا أَرْمَلُوا فِي الْغَزْوِ، أَوْ قَلَّ طَعَامُ عِيَالِهِمْ بِالْمَدِينَةِ جَمَعُوا مَا كَانَ عِنْدَهُمْ فِي ثَوْبٍ وَاحِدٍ، ثُمَّ اقْتَسَمُوهُ بَيْنَهُمْ فِي إِنَاءٍ وَاحِدٍ بِالسَّوِيَّةِ، فَهُمْ مِنِّي وَأَنَا مِنْهُمْ»',
      translationEn: '“When the Ash’aris run low on provisions, they gather everything they have in one cloth and divide it equally among themselves; they are of me and I am of them.”',
      narratorAr: 'عن أبي موسى الأشعري رضي الله عنه',
      narratorEn: 'Narrated by Abu Musa al-Ash’ari (RA)',
      sourceAr: 'صحيح البخاري (٢٤٨٦) وصحيح مسلم (٢٥٠٠)',
      sourceEn: 'Sahih al-Bukhari (2486) & Sahih Muslim (2500)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon',
    },
    rulingTitleAr: 'التأصيل الفقهي للتأمين والمعاشات والجمعيات الشهرية',
    rulingTitleEn: 'Jurisprudential Foundations of Insurance, Pensions & Savings Circles',
    steps: [
      {
        titleAr: '١. التأمين التعاوني التكافلي والتأمينات الاجتماعية والمعاشات (جائزة بالاتفاق)',
        titleEn: '1. Cooperative Takaful, Social Security & Pensions (Unanimously Permitted)',
        detailAr:
          'أجمع العلماء على جواز التأمين التعاوني (التكافلي) القائم على التبرع والتعاون لدفع الأضرار، وكذلك التأمينات الاجتماعية الحكومية ومعاشات التقاعد وصناديق الزمالة لأنها من صور التكافل الاجتماعي المشروع الذي ترعاه الدولة والمؤسسات.',
        detailEn:
          'Scholars unanimously endorse cooperative Takaful insurance, public social security, retirement pensions, and employee solidarity funds as praiseworthy mutual assistance.',
      },
      {
        titleAr: '٢. التأمين التجاري (الصحي والسيارات والممتلكات) — بيان القولين المعتبرين',
        titleEn: '2. Commercial Health & Auto Insurance — Fair Overview',
        detailAr:
          'أجازت دار الإفتاء المصرية ومشيخة الأزهر الشريف التأمين التجاري بكل صوره (الصحي، السيارات، الممتلكات، والحياة) باعتباره عقد تكافل اجتماعي مستحدث خاضعاً لرقابة الدولة؛ بينما يرى مجمع الفقه الإسلامي الدولي أن الأصل هو التأمين التعاوني الإسلامي، ويجيز التجاري عند الإلزام القانوني أو الحاجة الماسة كالتأمين الصحي والسيارات عند عدم توفر البديل التكافلي.',
        detailEn:
          'Dar al-Ifta and Al-Azhar permit regulated commercial insurance as a modern solidarity contract, while the International Fiqh Academy prefers cooperative Takaful and permits commercial policies wherever legally mandated or genuinely needed (such as health and auto coverage).',
      },
      {
        titleAr: '٣. الجمعية الشهرية بين الأهل والزملاء (جائزة بإجماع المعاصرين)',
        titleEn: '3. Rotating Monthly Savings Circles / Jam’iyyah (Permissible)',
        detailAr:
          '«الجمعية» التي يتفق فيها مجموعة من الأهل أو الزملاء على دفع قسط شهري ثابت يأخذه أحدهم بالتناوب جائزة شرعاً بالإجماع المعاصر (دار الإفتاء والأزهر وهيئة كبار العلماء)، لأنها قرض حسن تعاوني بلا أي زيادة، وهي من أعظم صور قضاء حوائج المسلمين دون ديون ربوية.',
        detailEn:
          'Rotating savings circles among family or coworkers—where each member pays an equal monthly amount and takes turns receiving the pool with zero interest—are unanimously permitted as benevolent mutual lending.',
      },
      {
        titleAr: '٤. ضابط الجمعية: الأمانة والتوثيق وعدم أخذ عمولة غير معلومة',
        titleEn: '4. Integrity & Documentation in Savings Circles',
        detailAr:
          'يجب الوفاء الصارم بالأقساط الشهرية بعد استلام الدور، وكتابة الأسماء والتواريخ والمبالغ، ولا يجوز لمدير الجمعية اقتطاع نسبة غير متفق عليها أو تبديد أموال المشتركين.',
        detailEn:
          'Members must honor remaining installments strictly after receiving their turn; schedules should be written clearly and organizers may not deduct undisclosed fees.',
      },
    ],
    madhhabNoteAr:
      'الجمعيات التعاونية الخالية من الزيادة والوقوف بجانب المحتاجين في علاجهم وسكنهم من أرقى بدائل التمويل الاجتماعي في الإسلام، وتجسد حديث الأشعريين الذي أثنى عليه النبي ﷺ.',
    madhhabNoteEn:
      'Interest-free savings circles and mutual healthcare support embody the Prophetic solidarity praised in the Hadith of the Ash’aris.',
    editorialSummaryAr:
      'التأمين التعاوني والتأمينات الاجتماعية والمعاشات والجمعيات الشهرية كلها جائزة ونافعة، وفي التأمين الصحي وتأمين السيارات سعة معتبرة ترفع الحرج عن الناس.',
    editorialSummaryEn:
      'Cooperative Takaful, social pensions, and savings circles are fully lawful, and clear scholarly ease applies to needed health and auto insurance.',
    commonMistakesAr: [
      'التقاعس عن دفع الأقساط المتبقية بعد قبض الدور في الجمعية الشهرية — وهو من خيانة الأمانة.',
      'افتعال حوادث أو تقديم فواتير طبية مزوّرة للحصول على تعويض تأميني بغير حق.',
      'التشدد على الناس في التأمين الصحي الإلزامي أو الضروري لسلامة الأسرة.',
    ],
    commonMistakesEn: [
      'Defaulting on remaining installments after receiving one’s payout in a savings circle.',
      'Submitting fraudulent insurance claims or inflated medical invoices.',
      'Creating undue hardship regarding essential family health insurance.',
    ],
    summaryByLocale: {
      ar: 'أحكام التأمين التكافلي والتجاري والمعاشات التقاعدية وجواز الجمعية الشهرية بضوابطها.',
      en: 'Rulings on Takaful and commercial insurance, pensions, and rotating savings circles.',
      es: 'Seguros Takaful y comerciales, pensiones y círculos de ahorro sin intereses.',
      fr: 'Assurance Takaful/commerciale, retraites et cercles d’épargne sans intérêt.',
      nl: 'Takaful en commerciële verzekeringen, pensioenen en renteloze spaarkringen.',
      de: 'Takaful und Versicherungen, Renten sowie zinsfreie Sparrunden.',
      tr: 'Tekâfül ve ticari sigorta, emeklilik ve faizsiz birikim grupları.',
      id: 'Hukum asuransi takaful/konvensional, dana pensiun, dan arisan tanpa riba.',
      it: 'Assicurazioni Takaful e commerciali, pensioni e gruppi di risparmio.',
    },
    references: [
      {
        bookAr: 'فتاوى دار الإفتاء المصرية في التأمين والجمعيات الشهرية وصناديق المعاشات',
        bookEn: 'Dar al-Ifta Fatwas on Insurance, Pensions & Savings Circles',
        authorAr: 'دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى',
        authorEn: 'Dar al-Ifta & Al-Azhar Fatwa Center',
      },
    ],
    studioQuoteAr: '﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ﴾ — سورة المائدة: ٢',
    studioQuoteEn: '“Cooperate in righteousness and piety.” — Surah Al-Ma’idah 5:2',
    keywords: ['التأمين', 'التأمين الصحي', 'التأمين التكافلي', 'المعاشات', 'الجمعية الشهرية', 'insurance', 'pensions', 'savings circle'],
  },
  {
    id: 'fiqh-fin-modern-zakah',
    order: 24,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'زكاة المال المعاصرة: الرواتب، الشهادات، الأسهم، الإيجارات والديون',
      en: 'Contemporary Zakah: Salaries, Certificates, Stocks, Rentals & Debts',
      es: 'Zakat Contemporáneo: Salarios, Certificados, Acciones, Alquileres y Deudas',
      fr: 'Zakat Contemporaine : Salaires, Certificats, Actions, Loyers et Dettes',
      nl: 'Hedendaagse Zakaat: Salarissen, Certificaten, Aandelen, Huur en Schulden',
      de: 'Zeitgenössische Zakah: Gehälter, Zertifikate, Aktien, Mieten & Schulden',
      tr: 'Güncel Zekât: Maaşlar, Sertifikalar, Hisseler, Kiralar ve Borçlar',
      id: 'Zakat Kontemporer: Gaji, Sertifikat, Saham, Sewa Properti & Utang',
      it: 'Zakat Contemporanea: Stipendi, Certificati, Azioni, Affitti e Debiti',
    },
    subtitleAr:
      'دليل عملي دقيق لحساب زكاة مدخرات الراتب، شهادات الاستثمار، الأسهم، العقارات المؤجَّرة، والديون المرجوّة.',
    subtitleEn:
      'Clear practical guide to calculating Zakah on salary savings, certificates, stocks, rental real estate, and receivable debts.',
    quranEvidences: [
      {
        surah: 9,
        ayah: 103,
        surahNameAr: 'سورة التوبة',
        surahNameEn: 'Surah At-Tawbah',
        arabicText: 'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا',
        translationEn: 'Take from their wealth a charity by which you purify them and increase them in blessing.',
      },
    ],
    hadithEvidence: {
      arabicText: '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ»',
      translationEn: '“Charity never decreases wealth.”',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (RA)',
      sourceAr: 'صحيح مسلم (٢٥٨٨)',
      sourceEn: 'Sahih Muslim (2588)',
      gradeAr: 'صحيح',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'كيف تحسب زكاة أموالك المعاصرة بسهولة ويقين؟',
    rulingTitleEn: 'How to Calculate Modern Zakah Accurately',
    steps: [
      {
        titleAr: '١. زكاة الراتب والمدخرات البنكية',
        titleEn: '1. Salaries & Bank Savings',
        detailAr:
          'لا زكاة على ما يُنفق من الراتب في المعيشة؛ وإنما تجب الزكاة (٢.٥٪) على ما يتبقى ويدّخر منه إذا بلغ النصاب (قيمة ٨٥ جراماً من الذهب عيار ٢١) وحال عليه حول هجري كامل، والأيسر للموظف تحديد يوم سنوي ثابت (كأول رمضان) يزكّي فيه رصيده المدخر.',
        detailEn:
          'Living expenses from salaries are exempt; Zakah (2.5%) applies to net accumulated savings once they reach the Nisab (85g of 21k gold equivalent) for one lunar year. Setting one fixed annual date (e.g., 1st of Ramadan) simplifies calculation.',
      },
      {
        titleAr: '٢. زكاة الشهادات البنكية (تيسير دار الإفتاء لأصحاب المعاشات)',
        titleEn: '2. Savings Certificates (Dar al-Ifta Ruling for Pensioners)',
        detailAr:
          'الأصل في المال المدخر في شهادات أو ودائع إخراج ٢.٥٪ من أصل المال وعائده كل حول هجري؛ وأجازت دار الإفتاء المصرية لمن يعتمد كلياً على عائد الشهادة في نفقته ومعاشه أن يُخرج ١٠٪ من العائد فقط (قياساً على زكاة الزروع) تخفيفاً عنه وعدم استهلاك أصل معاشه.',
        detailEn:
          'Standard Zakah on investment certificates is 2.5% of total principal plus profit annually; however, for retirees living solely on the monthly yield, Dar al-Ifta permits paying 10% of the yield alone (by analogy to agricultural produce) to preserve their livelihood principal.',
      },
      {
        titleAr: '٣. زكاة الأسهم والعقارات المؤجَّرة',
        titleEn: '3. Stocks & Rental Real Estate',
        detailAr:
          'أسهم المضاربة اليومية تُزكّى ٢.٥٪ من قيمتها السوقية بالكامل عند الحول، أما الأسهم المقتناة للاستثمار طويل الأجل فتُزكّى عن الأصول المتداولة أو الأرباح الصافية. والعقار السكني الشخصي لا زكاة عليه، والعقار المؤجَّر لا زكاة على قيمته بل تُزكّى أجرته المتجمعة إذا بلغت النصاب وحال عليها الحول (٢.٥٪).',
        detailEn:
          'Actively traded stocks pay 2.5% on full market value; long-term dividend stocks pay on zakatable current assets/net dividends. Personal residences are exempt; rental properties are not taxed on building value—only net saved rental income reaching Nisab pays 2.5%.',
      },
      {
        titleAr: '٤. زكاة الديون (ما لك وما عليك)',
        titleEn: '4. Debts Owed to You & Debts You Owe',
        detailAr:
          'الدين المرجوّ سداده عند ميسور يُضم إلى مالك وتُخرج زكاته؛ أما الدين المتعثر الميئوس منه فلا زكاة عليه حتى تقبضه فتزكّيه لسنة واحدة عند المالكية ودار الإفتاء. والديون الحالة المستحقة عليك تُخصم من وعاء الزكاة قبل الحساب.',
        detailEn:
          'Strong receivable debts are included in your zakatable base; doubtful/defaulted debts pay Zakah only for one year upon actual recovery (Maliki school & Dar al-Ifta). Current due liabilities you owe are deducted first.',
      },
    ],
    madhhabNoteAr:
      'استخدم «حاسبة الزكاة الشرعية» المدمجة في تطبيق الزاهد لحساب زكاة النقد والذهب والأسهم والديون بدقة وفق سعر الذهب الحالي.',
    madhhabNoteEn:
      'Use Al-Zahid’s built-in Shariah Zakah Calculator to compute cash, gold, stock, and debt Zakah accurately against live Nisab values.',
    editorialSummaryAr:
      'الزكاة طهرة للمال ونماء للبركة، وتحديد يوم هجري سنوي لجرد المدخرات والأسهم والديون يجعل إخراجها يسيراً ومنضبطاً كل عام.',
    editorialSummaryEn:
      'Setting a fixed annual Hijri date to review savings, investments, and debts makes fulfilling Zakah effortless and exact.',
    commonMistakesAr: [
      'إخراج الزكاة على قيمة الشقة المؤجّرة نفسها مع أن الزكاة في صافي الإيجار المدخر فقط.',
      'عدم التفرقة بين العقار المقتنى للإيجار (لا زكاة على أصله) والعقار المقتنى للتجارة وإعادة البيع (عروض تجارة تُزكّى ٢.٥٪).',
      'نسيان خصم الأقساط والديون الحالة المستحقة عند حساب صافي وعاء الزكاة.',
    ],
    commonMistakesEn: [
      'Paying Zakah on the full value of a rental apartment rather than its saved net rent.',
      'Confusing rental property (exempt principal) with real estate held for resale (2.5% trade inventory).',
      'Forgetting to deduct immediate due liabilities before calculating net Zakah.',
    ],
    summaryByLocale: {
      ar: 'دليل عملي لحساب زكاة الرواتب والشهادات والأسهم والعقارات المؤجّرة والديون المعاصرة.',
      en: 'Practical calculation of Zakah on salaries, certificates, stocks, rentals, and debts.',
      es: 'Cálculo práctico del Zakat sobre salarios, certificados, acciones, alquileres y deudas.',
      fr: 'Calcul pratique de la Zakat sur salaires, certificats, actions, loyers et dettes.',
      nl: 'Praktische berekening van Zakaat op salarissen, certificaten, aandelen, huur en schulden.',
      de: 'Praktische Berechnung der Zakah auf Gehälter, Zertifikate, Aktien, Mieten und Schulden.',
      tr: 'Maaş, sertifika, hisse, kira ve borçların güncel zekât hesabı.',
      id: 'Panduan praktis menghitung zakat gaji, sertifikat, saham, sewa properti, dan piutang.',
      it: 'Calcolo pratico della Zakat su stipendi, certificati, azioni, affitti e debiti.',
    },
    references: [
      {
        bookAr: 'فتاوى دار الإفتاء المصرية في الزكاة المعاصرة، وفقه الزكاة',
        bookEn: 'Dar al-Ifta Fatwas on Contemporary Zakah',
        authorAr: 'دار الإفتاء المصرية ومجمع البحوث الإسلامية بالأزهر',
        authorEn: 'Dar al-Ifta & Al-Azhar Islamic Research Academy',
      },
    ],
    linkedTool: 'zakah',
    studioQuoteAr: '﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾ — سورة التوبة: ١٠٣',
    studioQuoteEn: '“Take from their wealth a charity by which you purify and bless them.” — Surah At-Tawbah 9:103',
    keywords: ['زكاة المال', 'زكاة الرواتب', 'زكاة الشهادات', 'زكاة الأسهم', 'زكاة الإيجار', 'زكاة الديون', 'zakah', 'modern zakah'],
  },
  {
    id: 'fiqh-fin-employment-salary',
    order: 25,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'أحكام الوظيفة والراتب وحقوق العامل وصاحب العمل والرشوة والهدايا',
      en: 'Employment Ethics, Fair Wages, Bribery & Workplace Gifts',
      es: 'Ética Laboral, Salarios Justos, Soborno y Regalos en el Trabajo',
      fr: 'Éthique Professionnelle, Salaires Justes, Corruption et Cadeaux',
      nl: 'Arbeidsethiek, Eerlijke Lonen, Omkoping en Werkgeschenken',
      de: 'Arbeitsethik, gerechte Löhne, Bestechung und Geschenke im Beruf',
      tr: 'İş Ahlakı, Adil Ücret, Rüşvet ve Görev Hediyeleri',
      id: 'Fikih Pekerjaan, Gaji Halal, Suap & Gratifikasi Kerja',
      it: 'Etica del Lavoro, Salari Giusti, Corruzione e Regali Aziendali',
    },
    subtitleAr:
      'أمانة وقت العمل، وجوب إعطاء الأجير حقه بلا مماطلة، والفرق بين الهدية المشروعة وهدايا العمال والرشوة المحرمة.',
    subtitleEn:
      'Honoring work hours, paying employees promptly without delay, and distinguishing legitimate appreciation from workplace bribery.',
    quranEvidences: [
      {
        surah: 28,
        ayah: 26,
        surahNameAr: 'سورة القصص',
        surahNameEn: 'Surah Al-Qasas',
        arabicText: 'إِنَّ خَيْرَ مَنِ اسْتَأْجَرْتَ الْقَوِيُّ الْأَمِينُ',
        translationEn: 'Indeed, the best one you can hire is the strong and the trustworthy.',
      },
    ],
    hadithEvidence: {
      arabicText: '«أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ»',
      translationEn: '“Give the worker their wages before their sweat dries.”',
      narratorAr: 'عن عبد الله بن عمر رضي الله عنهما',
      narratorEn: 'Narrated by Abdullah ibn Umar (RA)',
      sourceAr: 'سنن ابن ماجه (٢٤٤٣) — حديث حسن بشواهده',
      sourceEn: 'Sunan Ibn Majah (2443), Hasan with corroborating chains',
      gradeAr: 'حسن لغيره',
      gradeEn: 'Hasan',
    },
    rulingTitleAr: 'ميثاق الأمانة بين الموظف وصاحب العمل',
    rulingTitleEn: 'Mutual Trust Charter Between Employee and Employer',
    steps: [
      {
        titleAr: '١. أمانة ساعات العمل وأداء الواجب بإتقان',
        titleEn: '1. Honesty in Work Hours & Excellence',
        detailAr:
          'الموظف «أجير خاص» وقتُ عمله مملوك لجهة عمله مقابل الراتب؛ فلا يجوز التغيب بغير عذر أو الانشغال بعمل خاص على حساب مصالح الناس أو التوقيع بالحضور نيابةً عن الغائب.',
        detailEn:
          'Salaried time is a binding trust; skipping duties, conducting personal business on company hours, or falsifying attendance records undermines lawful income.',
      },
      {
        titleAr: '٢. حق العامل في الأجر العادل وصرفه في موعده',
        titleEn: '2. Timely, Fair Compensation',
        detailAr:
          'يحرم على صاحب العمل تأخير رواتب الموظفين مع القدرة أو اقتطاع خصومات تعسفية بغير لائحة عادلة أو تحميلهم فوق طاقتهم دون مقابل.',
        detailEn:
          'Employers may not delay wages when able to pay, impose arbitrary unfair deductions, or overwork staff without fair compensation.',
      },
      {
        titleAr: '٣. هدايا العمال والرشوة والإكراميات',
        titleEn: '3. Workplace Gifts, Bribery & Tips',
        detailAr:
          'هدايا المراجعين للموظف لأجل منصبه محرمة لحديث «هدايا العمال غلول»، أما الرشوة لأخذ حق غيرك أو تعطيل حق الناس فملعون فاعلها. وتجوز الإكرامية (البقشيش) في الأعمال الخدمية كالمطاعم والتوصيل إذا أعطاها العميل عن طيب نفس بعد تمام الخدمة ولم تمنعها لائحة العمل.',
        detailEn:
          'Gifts offered to officials or employees to influence decisions are prohibited bribery (“gifts to officials are misappropriation”), whereas voluntary tips in service industries after honest service are permissible when allowed by workplace policy.',
      },
    ],
    madhhabNoteAr:
      'إن الله يحب إذا عمل أحدكم عملاً أن يتقنه؛ وإطعام الأهل من راتب حلال أدّى فيه المسلم واجبه بأمانة يثمر استجابة الدعاء وبركة الذرية.',
    madhhabNoteEn:
      'Lawful wages earned through conscientious work nourish a household with answered prayers and lasting blessing.',
    editorialSummaryAr:
      'قوة الأداء وأمانة الوقت وحفظ المال العام ورفض الرشوة، يقابلها إنصاف العامل وإعطاؤه حقه كاملاً غير منقوص.',
    editorialSummaryEn:
      'Diligent, trustworthy work and rejecting bribery go hand-in-hand with fair, punctual wages.',
    commonMistakesAr: [
      'استخدام أدوات ومطبوعات أو سيارات جهة العمل في مصالح شخصية دون إذن.',
      'تسمية الرشوة «إكرامية» أو «هدية» لتمرير مخالفة أو تعطيل حق مواطن.',
      'المماطلة في دفع مستحقات العمال والفنيين والموظفين بعد إنجازهم العمل.',
    ],
    commonMistakesEn: [
      'Using workplace equipment or vehicles for personal errands without permission.',
      'Disguising bribes as “gifts” to bypass rules or delay others’ rights.',
      'Delaying payment to contractors or employees after they finish their work.',
    ],
    summaryByLocale: {
      ar: 'أمانة ساعات العمل، حقوق العمال والرواتب، وضابط الرشوة وهدايا الوظيفة والإكراميات.',
      en: 'Work-hour trust, timely fair wages, and rulings on bribery, office gifts, and tips.',
      es: 'Honestidad laboral, salarios justos y normas sobre soborno y propinas.',
      fr: 'Éthique au travail, salaires justes, corruption et pourboires.',
      nl: 'Eerlijkheid op werk, tijdige lonen, omkoping en fooien.',
      de: 'Arbeitsethik, pünktliche Löhne, Bestechung und Trinkgeld.',
      tr: 'Mesai emaneti, adil ücret, rüşvet ve hizmet bahşişi hükümleri.',
      id: 'Amanah jam kerja, hak gaji tepat waktu, suap, dan tips halal.',
      it: 'Onestà sul lavoro, salari puntuali, corruzione e mance.',
    },
    references: [
      {
        bookAr: 'فتاوى دار الإفتاء المصرية في أخلاقيات الوظيفة والرشوة وهدايا العمال',
        bookEn: 'Dar al-Ifta Fatwas on Workplace Ethics, Bribery & Wages',
        authorAr: 'دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى',
        authorEn: 'Dar al-Ifta & Al-Azhar Fatwa Center',
      },
    ],
    studioQuoteAr: '﴿إِنَّ خَيْرَ مَنِ اسْتَأْجَرْتَ الْقَوِيُّ الْأَمِينُ﴾ — سورة القصص: ٢٦',
    studioQuoteEn: '“Indeed, the best one you can hire is the strong and the trustworthy.” — Surah Al-Qasas 28:26',
    keywords: ['الوظيفة', 'الراتب', 'الرشوة', 'هدايا العمال', 'البقشيش', 'الإكرامية', 'حقوق العامل', 'salary', 'bribery', 'work ethics'],
  },
  {
    id: 'fiqh-fin-real-estate-rent',
    order: 26,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'أحكام الإيجار والعربون والسمسرة العقارية والوديعة السكنية',
      en: 'Rentals, Earnest Deposits (Urbun), Real Estate Brokerage & Security Deposits',
      es: 'Alquileres, Señal (Urbun), Corretaje Inmobiliario y Fianzas',
      fr: 'Locations, Arrhes (Urbun), Courtage Immobilier et Cautions',
      nl: 'Huur, Aanbetaling (Urbun), Makelaardij en Borgsommen',
      de: 'Miete, Anzahlung (Urbun), Immobilienmakler und Kaution',
      tr: 'Kira, Kapora (Urbûn), Emlak Komisyonculuğu ve Depozito',
      id: 'Hukum Sewa, Uang Muka (Urbun), Broker Properti & Deposit',
      it: 'Affitti, Caparra (Urbun), Mediazione Immobiliare e Deposito Cauzionale',
    },
    subtitleAr:
      'ضوابط عقود الإيجار السكني والتجاري، حكم العربون عند التراجع، عمولة السمسار، وتأمين الإيجار (الوديعة).',
    subtitleEn:
      'Rules for residential/commercial leases, earnest-money deposits upon cancellation, broker commissions, and security deposits.',
    quranEvidences: [
      {
        surah: 28,
        ayah: 27,
        surahNameAr: 'سورة القصص',
        surahNameEn: 'Surah Al-Qasas',
        arabicText: 'وَمَا أُرِيدُ أَنْ أَشُقَّ عَلَيْكَ ۚ سَتَجِدُنِي إِن شَاءَ اللَّهُ مِنَ الصَّالِحِينَ',
        translationEn: 'I do not wish to put hardship upon you; you will find me, if Allah wills, among the righteous.',
      },
    ],
    hadithEvidence: {
      arabicText: '«لَا ضَرَرَ وَلَا ضِرَارَ»',
      translationEn: '“There shall be neither harming nor reciprocating harm.”',
      narratorAr: 'عن أبي سعيد الخدري رضي الله عنه',
      narratorEn: 'Narrated by Abu Sa’id al-Khudri (RA)',
      sourceAr: 'سنن ابن ماجه (٢٣٤١) وموطأ مالك — حديث حسن صحيح',
      sourceEn: 'Sunan Ibn Majah (2341) & Muwatta Malik',
      gradeAr: 'صحيح بشواهده',
      gradeEn: 'Sahih',
    },
    rulingTitleAr: 'أبرز مسائل العقارات والإيجارات اليومية',
    rulingTitleEn: 'Key Everyday Real Estate & Leasing Rules',
    steps: [
      {
        titleAr: '١. ضوابط عقد الإيجار السكني والتجاري',
        titleEn: '1. Residential & Commercial Lease Essentials',
        detailAr:
          'يشترط لصحة الإيجار تحديد العين المؤجّرة، ومدة الإيجار، والأجرة الشهرية والزيادة السنوية (إن اتُفق عليها) بوضوح تام؛ وتقع الصيانة الأساسية للهيكل على المالك بينما تقع الصيانة الاستهلاكية اليومية على المستأجر ما لم ينص العقد والعرف على غير ذلك.',
        detailEn:
          'Valid leases specify the property, lease term, rent, and any agreed annual adjustment clearly; major structural maintenance falls on the landlord while routine wear-and-tear upkeep falls on the tenant unless custom/contract states otherwise.',
      },
      {
        titleAr: '٢. حكم العربون عند التراجع عن الشراء',
        titleEn: '2. Earnest Money (Urbun) Upon Cancellation',
        detailAr:
          'أجاز الإمام أحمد ومجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية «بيع العربون» إذا قُيّد بمدة انتظار محددة، فإذا أمضى المشتري العقد حُسب العربون من الثمن، وإن تراجع ضمن المدة جاز للبائع الاحتفاظ به تعويضاً عن حبس السلعة وتفويت الفرص، وإن تراجع البائع ردّ العربون للمشتري، ويُستحب الإقالة والمسامحة عند العذر.',
        detailEn:
          'Imam Ahmad, the International Fiqh Academy, and Dar al-Ifta permit Urbun (earnest deposit) when tied to a defined waiting period: if finalized it counts toward the price, and if the buyer withdraws the seller may keep it as compensation for holding the asset, though forgiving a genuine excuse is praiseworthy.',
      },
      {
        titleAr: '٣. عمولة السمسرة العقارية (الوساطة)',
        titleEn: '3. Real Estate Brokerage Commission',
        detailAr:
          'السمسرة العقارية حلال بشروط: الصدق التام في وصف العقار وعيوبه، والاتفاق المسبق على نسبة العمولة ومن يدفعها وفق العرف، وتحريم التواطؤ مع أحد الطرفين لرفع السعر سراً أو أخذ فرق السعر دون علم المالك.',
        detailEn:
          'Brokerage is halal when commissions are transparent and agreed upfront, property defects are disclosed honestly, and the broker never colludes secretly to inflate prices.',
      },
      {
        titleAr: '٤. مبلغ التأمين (الوديعة السكنية)',
        titleEn: '4. Rental Security Deposits',
        detailAr:
          'مبلغ التأمين أمانة في يد المالك؛ لا يجوز له حجزه بغير حق عند انتهاء الإيجار، وإنما يخصم منه فقط قيمة التلفيات الفعلية المثبتة أو الفواتير غير المسددة ثم يرد الباقي للمستأجر فوراً.',
        detailEn:
          'A security deposit is a trust held by the landlord; only documented damages or unpaid utility bills may be deducted upon move-out, and the balance must be refunded promptly.',
      },
    ],
    madhhabNoteAr:
      'الوفاء بموعد تسليم الشقق والعقارات المتعاقد عليها تحت الإنشاء (عقد الاستصناع) واجب شرعي، ويجوز اشتراط شرط جزائي معقول للتعويض عن الضرر الفعلي عند تأخر المقاول المفرّط.',
    madhhabNoteEn:
      'Meeting contracted delivery dates on off-plan properties (Istisna’) is obligatory, and reasonable liquidated damages for actual loss caused by negligent developer delay are permitted.',
    editorialSummaryAr:
      'الوضوح في عقد الإيجار وردّ التأمين بأمانة وصدق السمسار وبيان مدة العربون تحفظ حقوق المالك والمستأجر وتمنع النزاعات.',
    editorialSummaryEn:
      'Clear leases, honest security deposit refunds, transparent brokerage, and defined deposit terms protect landlords and tenants alike.',
    commonMistakesAr: [
      'مماطلة المالك في ردّ مبلغ التأمين رغم تسليم الشقة سليمة.',
      'إهمال المستأجر للشقة وإتلاف مرافقها أو التأخر في سداد الإيجار رغم قدرته.',
      'كتمان السمسار لعيوب جوهرية في العقار أو مشكلات قانونية في ترخيصه.',
    ],
    commonMistakesEn: [
      'Landlords unfairly withholding security deposits after a clean handover.',
      'Tenants damaging property or delaying rent despite financial ability.',
      'Brokers hiding major structural defects or licensing disputes.',
    ],
    summaryByLocale: {
      ar: 'ضوابط عقود الإيجار، حكم العربون عند التراجع، عمولة السمسرة العقارية، ومبلغ التأمين.',
      en: 'Lease contracts, earnest deposits (Urbun), brokerage ethics, and security deposit refunds.',
      es: 'Contratos de alquiler, arras (Urbun), corretaje inmobiliario y fianza.',
      fr: 'Baux, arrhes (Urbun), courtage immobilier et restitution de caution.',
      nl: 'Huurcontracten, aanbetalingen, makelaardij en terugbetaling van borg.',
      de: 'Mietverträge, Anzahlung (Urbun), Maklerprovision und Kaution.',
      tr: 'Kira sözleşmesi, kapora, emlak komisyonculuğu ve depozito iadesi.',
      id: 'Hukum sewa properti, uang muka (urbun), komisi broker, dan uang jaminan.',
      it: 'Contratti di affitto, caparra, mediazione immobiliare e cauzione.',
    },
    references: [
      {
        bookAr: 'قرار مجمع الفقه الإسلامي الدولي رقم ٧٢ في بيع العربون، وفتاوى دار الإفتاء في الإيجار والسمسرة',
        bookEn: 'International Fiqh Academy Resolution #72 on Urbun & Dar al-Ifta Leasing Fatwas',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '«لَا ضَرَرَ وَلَا ضِرَارَ» — قاعدة نبوية جامعة',
    studioQuoteEn: '“There shall be neither harming nor reciprocating harm.” — Prophetic Maxim',
    keywords: ['الإيجار', 'العربون', 'السمسرة', 'العقارات', 'التأمين السكني', 'الوديعة', 'rent', 'urbun', 'real estate'],
  },
  {
    id: 'fiqh-fin-debt-inflation-charity',
    order: 27,
    moduleId: 'contemporary_finance',
    title: {
      ar: 'أحكام القرض الحسن وسداد الديون عند التضخم والإعسار والصدقة الجارية',
      en: 'Benevolent Loans, Debt Repayment During Inflation & Ongoing Charity',
      es: 'Préstamos Benévolos, Deudas ante la Inflación y Caridad Continua',
      fr: 'Prêts Bienveillants, Dettes face à l’Inflation et Aumône Continue',
      nl: 'Renteloze Leningen, Schulden bij Inflatie en Doorlopende Liefdadigheid',
      de: 'Zinslose Darlehen, Schulden bei Inflation und fortwährende Wohltätigkeit',
      tr: 'Karz-ı Hasen, Enflasyon Karşısında Borç Ödeme ve Sadaka-i Câriye',
      id: 'Pinjaman Kebajikan, Pembayaran Utang Saat Inflasi & Sedekah Jariyah',
      it: 'Prestiti Benevoli, Debiti in Inflazione e Carità Continua',
    },
    subtitleAr:
      'فضل القرض الحسن وتوثيق الديون، حكم ردّ الدين عند تغيّر قيمة العملة، وآداب إنظار المعسر والوفاء للمقرض.',
    subtitleEn:
      'Virtues of benevolent loans, documenting debts, scholarly rules on repayment during currency inflation, and easing distressed debtors.',
    quranEvidences: [
      {
        surah: 2,
        ayah: 280,
        surahNameAr: 'سورة البقرة',
        surahNameEn: 'Surah Al-Baqarah',
        arabicText: 'وَإِن كَانَ ذُو عُسْرَةٍ فَنَظِرَةٌ إِلَىٰ مَيْسَرَةٍ ۚ وَأَن تَصَدَّقُوا خَيْرٌ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ',
        translationEn: 'And if someone is in hardship, then let there be postponement until a time of ease; and if you remit it as charity, it is better for you if you only knew.',
      },
    ],
    hadithEvidence: {
      arabicText: '«مَطْلُ الْغَنِيِّ ظُلْمٌ»',
      translationEn: '“Procrastination in repaying debt by one who is able is an act of injustice.”',
      narratorAr: 'عن أبي هريرة رضي الله عنه',
      narratorEn: 'Narrated by Abu Hurayrah (RA)',
      sourceAr: 'صحيح البخاري (٢٤٠٠) وصحيح مسلم (١٥٦٤)',
      sourceEn: 'Sahih al-Bukhari (2400) & Sahih Muslim (1564)',
      gradeAr: 'متفق عليه',
      gradeEn: 'Agreed Upon',
    },
    rulingTitleAr: 'فقه الديون والتعامل العادل مع تغير قيمة العملات',
    rulingTitleEn: 'Jurisprudence of Debts & Fair Handling of Currency Depreciation',
    steps: [
      {
        titleAr: '١. الأصل في سداد الديون: المثل العددي (لا يجوز اشتراط فائدة)',
        titleEn: '1. Default Debt Repayment: Equal Face Value',
        detailAr:
          'قرر مجمع الفقه الإسلامي الدولي وجمهور الفقهاء المعاصرين أن الأصل في الديون الثابتة بالعملة الورقية أن تُقضى بمثلها عدداً لا بقيمتها، سداً لباب الربا؛ ولذلك يُنصح عند القروض طويلة الأجل إما بربط المعاملة بشراكة حقيقية أو بإقراض ذهب بالوزن لمن أراد حفظ القيمة بضوابطها الشرعية.',
        detailEn:
          'The International Fiqh Academy rules that monetary debts are repaid at equal nominal value to block Riba; for long-term value preservation, parties may engage in real partnerships rather than interest-indexed cash loans.',
      },
      {
        titleAr: '٢. حالة الانهيار الحاد للعملة وحُسن القضاء بالتراضي',
        titleEn: '2. Severe Currency Collapse & Voluntary Generous Repayment',
        detailAr:
          'إذا انهارت العملة انهياراً شديداً فاحشاً (يفقد فيه النقد ثلث قيمته أو أكثر) جاز الصلح والتراضي بين الدائن والمدين على تقاسم الضرر، كما يُستحب للمدين القادر عند السداد أن يُحسن القضاء بهدية أو زيادة طوعية غير مشروطة ولا متعارف عليها كشرط؛ لقوله ﷺ: «إن خياركم أحسنكم قضاءً».',
        detailEn:
          'In cases of severe currency collapse, mutual reconciliation to share loss fairly is encouraged; moreover, a debtor voluntarily showing gratitude upon repayment without any prior stipulation follows the Prophetic Sunnah of gracious repayment.',
      },
      {
        titleAr: '٣. تحريم مماطلة القادر وفضل إنظار المعسر',
        titleEn: '3. Prohibiting Willful Delay & Honoring Genuine Hardship',
        detailAr:
          'من اقترض أموال الناس يريد أداءها أدّى الله عنه، ومن أخذها يريد إتلافها أتلفه الله؛ أما المعسر الحقيقي فله حق الإنظار حتى ييسر الله له، ومَن أنظر معسراً أو وضع عنه أظله الله في ظله يوم لا ظل إلا ظله.',
        detailEn:
          'Willfully delaying debt while able is grave injustice, whereas granting respite or forgiving a truly distressed debtor earns Allah’s shade on the Day of Judgment.',
      },
    ],
    madhhabNoteAr:
      'كتابة الديون في دفتر أو رسالة موثّقة بين الطرفين مع بيان المبلغ والعملة وموعد السداد وصية قرآنية عظيمة تحمي الورثة وتصون الودّ بين الأقارب والأصدقاء.',
    madhhabNoteEn:
      'Recording every loan’s amount, currency, and due date in writing fulfills Quranic guidance and protects heirs and friendships.',
    editorialSummaryAr:
      'لا تقترض إلا لحاجة حقيقية وبنية صادقة في السداد، ووثّق كل دين كتابةً، وأحسن القضاء عند التيسير، وارحم المعسر عند الضيق.',
    editorialSummaryEn:
      'Borrow only with sincere intent to repay, document every loan clearly, repay graciously, and show mercy to those in genuine hardship.',
    commonMistakesAr: [
      'الاستخفاف بالديون الصغيرة أو نسيانها دون تسجيلها في الوصية.',
      'مماطلة المقترض لصديقه المقرض رغم قدرته على السداد، مما يقتل روح التعاون في المجتمع.',
      'اشتراط زيادة عند الإقراض بدعوى «تعويض التضخم» في القروض العادية.',
    ],
    commonMistakesEn: [
      'Leaving small debts unrecorded in one’s financial notes or will.',
      'Delaying repayment to generous friends despite having the means.',
      'Stipulating fixed percentage markups on personal cash loans.',
    ],
    summaryByLocale: {
      ar: 'أحكام القرض الحسن، سداد الديون مع التضخم، تحريم المماطلة، وفضل إنظار المعسر.',
      en: 'Benevolent loans, debt repayment during inflation, avoiding delay, and easing hardship.',
      es: 'Préstamos sin interés, pago de deudas ante la inflación y alivio al necesitado.',
      fr: 'Prêts sans intérêt, remboursement face à l’inflation et délai pour le débiteur en difficulté.',
      nl: 'Renteloze leningen, schulden bij inflatie en uitstel bij financiële nood.',
      de: 'Zinslose Darlehen, Schulden bei Inflation und Aufschub bei Notlage.',
      tr: 'Karz-ı hasen, enflasyon durumunda borç ödeme ve darda kalana mühlet verme.',
      id: 'Hukum utang-piutang, pelunasan saat inflasi, larangan menunda, dan kelonggaran bagi yang kesulitan.',
      it: 'Prestiti benevoli, rimborso debiti in inflazione e dilazione per chi è in difficoltà.',
    },
    references: [
      {
        bookAr: 'قرار مجمع الفقه الإسلامي الدولي رقم ٤٢ في تغيّر قيمة العملة، وصحيح البخاري كتاب الاستقراض',
        bookEn: 'International Fiqh Academy Resolution #42 on Currency Depreciation & Sahih al-Bukhari',
        authorAr: 'مجمع الفقه الإسلامي الدولي ودار الإفتاء المصرية',
        authorEn: 'International Islamic Fiqh Academy & Dar al-Ifta',
      },
    ],
    studioQuoteAr: '﴿وَإِن كَانَ ذُو عُسْرَةٍ فَنَظِرَةٌ إِلَىٰ مَيْسَرَةٍ﴾ — سورة البقرة: ٢٨٠',
    studioQuoteEn: '“If someone is in hardship, grant postponement until a time of ease.” — Surah Al-Baqarah 2:280',
    keywords: ['القرض الحسن', 'الديون', 'التضخم', 'تغير العملة', 'المماطلة', 'المعسر', 'debt', 'inflation', 'loan'],
  },
];
