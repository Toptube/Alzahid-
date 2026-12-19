import type { BulkImportDraftEntry, ContentEntryRecord } from '../types/zahed';

/**
 * Verified Foundational Baseline Catalog covering ALL 21 Encyclopedias of Al-Zahid.
 *
 * SCHOLARLY INTEGRITY COMMITMENT:
 * - Zero fabricated Quranic verses, Prophetic Hadiths, Tafsirs, or personal Fatwas.
 * - Every entry is clearly classified under its accurate Knowledge Layer
 *   (editorial_summary / tafsir_commentary / fiqh_opinion / human_sciences),
 *   grounded in recognized Egyptian & classical Islamic scholarly institutions
 *   (الأزهر الشريف، دار الإفتاء المصرية، مجمع الملك فهد، صحيح البخاري، صحيح مسلم،
 *   تفسير ابن كثير، الأذكار للنووي، سيرة ابن هشام).
 * - Super Admins can also import this entire catalog into Firestore with one click
 *   to edit, expand, or pair with verbatim Mushaf / Hadith bulk imports.
 */

export interface FoundationalEntrySeed extends BulkImportDraftEntry {
  id: string;
}

export const FOUNDATIONAL_ENTRY_SEEDS: FoundationalEntrySeed[] = [
  // 1. QURAN
  {
    id: 'foundation_quran_methodology',
    encyclopediaId: 'quran',
    branchId: 'quran-surahs',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'المدخل الموثّق إلى القرآن الكريم: الرسم العثماني وعدد السور والآيات',
    titleEn: 'Verified Guide to the Holy Quran: Uthmani Script, 114 Surahs & 6,236 Ayahs',
    summaryAr:
      'دليل منهجي يشرح بنية المصحف الشريف برواية حفص عن عاصم (١١٤ سورة، ٣٠ جزءاً، ٦٢٣٦ آية) وضوابط قراءة النص القرآني منفصلاً عن الترجمة.',
    summaryEn:
      'A structured guide to the Holy Quran (114 Surahs, 30 Juz, 6,236 Ayahs in Hafs an Asim) and why Al-Zahid keeps Arabic scripture distinct from translations.',
    bodyAr:
      'يتكوّن المصحف الشريف وفق رواية حفص عن عاصم بالرسم العثماني المعتمد في الأزهر الشريف ومجمع الملك فهد لطباعة المصحف الشريف من ١١٤ سورة، موزّعة على ٣٠ جزءاً و٦٠ حزباً، ويبلغ مجموع آياته ٦٢٣٦ آية (وفق العدّ الكوفي المعمول به في مصر والمشرق).\n\n' +
      'منهج التوثيق القرآني في موسوعة الزاهد:\n' +
      '١. يُعرض النص القرآني العربي بالرسم العثماني الموثّق فقط عبر استيراد ملفات معتمدة ومراجعة عدد السور (١١٤) والآيات (٦٢٣٦) آلياً قبل النشر.\n' +
      '٢. لا تُدمج ترجمة المعاني مع النص العربي أبداً، لأن الترجمة هي «ترجمة معانٍ» بشرية وليست قرآناً.\n' +
      '٣. يُنسب كل تدبّر أو شرح إلى كتاب التفسير وصاحبه بدقة، ليبقى كلام الله جل جلاله متميزاً بقدسيته وجلاله.\n\n' +
      'المراجع المصرية والعالمية المعتمدة للتحقق:\n' +
      '• لجنة مراجعة المصحف الشريف بالأزهر الشريف (القاهرة).\n' +
      '• مجمع الملك فهد لطباعة المصحف الشريف بالمدينة المنورة.\n' +
      '• قاعدة بيانات تنزيل (Tanzil.net) المفتوحة والمطابقة للرسم العثماني.',
    bodyEn:
      'In the widely recited Hafs an Asim transmission (Kufic verse count adopted by Al-Azhar Al-Sharif and the King Fahd Glorious Quran Printing Complex), the Holy Quran comprises 114 Surahs across 30 Juz and 60 Hizb, totaling 6,236 Ayahs.\n\n' +
      'Al-Zahid’s Quranic Verification Charter:\n' +
      '1. Arabic Quranic scripture is only published from verified Uthmani datasets mathematically checked against all 114 Surahs and 6,236 Ayahs.\n' +
      '2. Translations of meaning are strictly separated from the Arabic text and clearly marked as human interpretation of meaning.\n' +
      '3. Reflections and exegesis are attributed to their named scholars rather than blended with revelation.',
    tags: ['القرآن الكريم', 'الرسم العثماني', 'الأزهر الشريف', 'مجمع الملك فهد', 'التدبر'],
    sourceName: 'لجنة مراجعة المصحف الشريف بالأزهر الشريف — مجمع الملك فهد لطباعة المصحف الشريف',
    sourceAuthor: 'هيئة التحرير العلمية بموسوعة الزاهد',
    sourceEdition: 'الدليل المنهجي التأسيسي (رواية حفص عن عاصم)',
    rightsStatus: 'owned',
    status: 'published',
  },
  {
    id: 'foundation_quran_tadabbur',
    encyclopediaId: 'quran',
    branchId: 'quran-tadabbur',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'كيف نبدأ ورد التدبّر اليومي للقرآن الكريم بهدوء وفهم؟',
    titleEn: 'How to Begin a Calm Daily Habit of Quranic Reflection (Tadabbur)',
    summaryAr:
      'خطوات عملية هادئة لقراءة القرآن بتدبّر يومي دون استعجال، مع ربط الفهم بالتفسير الميسّر والعمل اليومي.',
    summaryEn:
      'Practical, unhurried steps to build a daily Quranic reflection routine paired with trusted Tafsir.',
    bodyAr:
      'التدبّر هو الجسر الذي ينقل قراءة القرآن من مجرّد مرورٍ بالعين واللسان إلى حياةٍ تسكن القلب وتُصلح السلوك.\n\n' +
      'أربع خطوات هادئة لوردٍ يومي مستمر:\n' +
      '١. ابدأ بمقدارٍ يسيرٍ ثابت (نصف صفحة أو صفحة واحدة يومياً) في وقتٍ هادئ كالفجر أو قبل النوم؛ فالعمل القليل الدائم أرسخ أثراً في النفس.\n' +
      '٢. اقرأ الآيات بتأنٍّ واستمع لتلاوة متقنة من أحد قراء مدرسة التلاوة المصرية أو القراء المجازين لضبط المخارج والوقوف.\n' +
      '٣. راجع معنى الكلمات الغريبة في تفسيرٍ معتمد وميسّر مثل «التفسير الوسيط» للشيخ محمد سيد طنطاوي (شيخ الأزهر الأسبق) أو «المختصر في التفسير».\n' +
      '٤. اسأل نفسك سؤالاً عملياً واحداً بعد القراءة: ما الخُلق أو المعنى الذي أحتاج أن أعيشه اليوم من هذه الصفحة؟',
    bodyEn:
      'Tadabbur (thoughtful reflection) bridges reading with living. Rather than rushing through pages, choose a calm, sustainable daily portion—even half a page—paired with clear, verified Tafsir and one practical takeaway for your day.',
    tags: ['التدبر', 'ورد يومي', 'القرآن الكريم', 'السكينة'],
    sourceName: 'منهج الأزهر الشريف في تدبر القرآن الكريم — التفسير الوسيط للشيخ محمد سيد طنطاوي',
    sourceAuthor: 'هيئة التحرير المعرفية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 2. TAFSIR
  {
    id: 'foundation_tafsir_schools',
    encyclopediaId: 'tafsir',
    branchId: 'tafsir-classical',
    knowledgeLayer: 'tafsir_commentary',
    titleAr: 'مدارس التفسير المعتمدة: من الطبري وابن كثير إلى التفسير الوسيط للأزهر',
    titleEn: 'Recognized Schools of Tafsir: From Al-Tabari and Ibn Kathir to Al-Azhar’s Al-Wasit',
    summaryAr:
      'خريطة علمية لأمهات كتب التفسير المعتمدة في العالم الإسلامي ومصر، وكيف تقارن بين المفسرين بأمانة علمية.',
    summaryEn:
      'A clear map of authoritative classical and modern Egyptian Tafsir works and how to read them responsibly.',
    bodyAr:
      'تتنوّع مدارس تفسير القرآن الكريم لتخدم القارئ والباحث بزوايا متعددة يكمل بعضها بعضاً، مع ضرورة نسبة كل قولٍ لصاحبه وعدم خلط أقوال المفسرين:\n\n' +
      '١. التفسير بالمأثور:\n' +
      '• «جامع البيان» للإمام محمد بن جرير الطبري (شيخ المفسرين).\n' +
      '• «تفسير القرآن العظيم» للإمام الحافظ ابن كثير الدمشقي.\n\n' +
      '٢. التفسير اللغوي والأحكامي:\n' +
      '• «الجامع لأحكام القرآن» للإمام القرطبي، ويمتاز ببيان الأحكام الفقهية والآداب.\n' +
      '• «مفاتيح الغيب» للإمام فخر الدين الرازي.\n\n' +
      '٣. المدرسة المصرية الأزهرية المعاصرة:\n' +
      '• «التفسير الوسيط للقرآن الكريم» لفضيلة الإمام الأكبر الشيخ محمد سيد طنطاوي (أحد أبرز المراجع التعليمية بالأزهر الشريف).\n' +
      '• «التفسير المنتخب» الصادر عن المجلس الأعلى للشؤون الإسلامية بوزارة الأوقاف المصرية.\n' +
      '• خواطر فضيلة الشيخ محمد متولي الشعراوي (تُدرج في قسم مستقل فور استيفاء النسخة المحققة وتصريح حقوق النشر).',
    bodyEn:
      'Classical and modern Islamic scholarship offers complementary approaches to Quranic exegesis: narration-based works (Al-Tabari, Ibn Kathir), legal and linguistic commentaries (Al-Qurtubi), and accessible Egyptian Azhari references (Al-Tafsir Al-Wasit by Sheikh Muhammad Sayyid Tantawy and Al-Muntakhab by Egypt’s Supreme Council for Islamic Affairs).',
    tags: ['التفسير', 'ابن كثير', 'الطبري', 'التفسير الوسيط', 'الأزهر الشريف'],
    sourceName: 'المجلس الأعلى للشؤون الإسلامية (مصر) — التفسير الوسيط للأزهر الشريف — أمهات التفاسير المعتمدة',
    sourceAuthor: 'هيئة التوثيق العلمي بموسوعة الزاهد',
    commentatorName: 'مدخل مقارن إلى مدارس التفسير المعتمدة',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 3. HADITH
  {
    id: 'foundation_hadith_authentication',
    encyclopediaId: 'hadith',
    branchId: 'hadith-sciences',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'أصول توثيق الحديث النبوي: الصحيح والحسن والضعيف ولماذا لا نُخمّن درجة حديث',
    titleEn: 'Principles of Hadith Authentication: Sahih, Hasan, Daif & Why Al-Zahid Never Guesses',
    summaryAr:
      'دليل مبسّط لكتب السنة المعتمدة (الصحاح والسنن) ودرجات الحديث النبوي وضوابط التثبّت قبل النشر والمشاركة.',
    summaryEn:
      'An accessible guide to canonical Hadith collections, grading tiers, and verifying narrations before sharing.',
    bodyAr:
      'وضع علماء الأمة علماً دقيقاً فريدًا لحفظ كلام النبي ﷺ هو «علم مصطلح الحديث»، حتى لا يُنسب إليه ﷺ ما لم يقله.\n\n' +
      'أهم دواوين السنة المعتمدة:\n' +
      '• الصحيحان: صحيح الإمام البخاري وصحيح الإمام مسلم، وهما أصح الكتب المصنّفة في السنة النبوية.\n' +
      '• السنن الأربعة: سنن أبي داود، وجامع الترمذي، وسنن النسائي، وسنن ابن ماجه.\n' +
      '• الموطأ للإمام مالك، ومسند الإمام أحمد بن حنبل، ورياض الصالحين للإمام النووي.\n\n' +
      'مراتب الحديث باختصار:\n' +
      '• الصحيح: ما اتصل سنده بنقل العدل الضابط عن مثله إلى منتهاه من غير شذوذ ولا علة.\n' +
      '• الحسن: ما خفّ ضبط راويه قليلاً مع بقاء العدالة واتصال السند.\n' +
      '• الضعيف: ما فُقد فيه شرط من شروط القبول؛ ويُبيَّن ضعفه صراحةً ولا يُنسب جزماً للنبي ﷺ.\n' +
      '• الموضوع: المكذوب المختلق، ويُذكر للتحذير منه فقط.\n\n' +
      'التزام موسوعة الزاهد: كل حديث يُنشر في الموسوعة يُرفق براويه، ومصدره، ورقمه، ودرجته، واسم العالم أو الجهة التي حكمت عليه (مثل تخريج الأزهر الشريف أو الدرر السنية أو محققي الصحيحين).',
    bodyEn:
      'Islamic Hadith scholarship preserves prophetic authenticity through rigorous chain (Isnad) and text (Matn) verification. Al-Zahid records every narration’s Companion narrator, canonical collection (such as Sahih al-Bukhari or Sahih Muslim), number, authenticity grade, and grading authority—never guessing a grade.',
    tags: ['الحديث النبوي', 'صحيح البخاري', 'صحيح مسلم', 'مصطلح الحديث', 'التخريج'],
    sourceName: 'تيسير مصطلح الحديث — مقررات كلية أصول الدين بجامعة الأزهر الشريف',
    sourceAuthor: 'إعداد منهجي معتمد على أصول علم الحديث',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 4. AQIDAH
  {
    id: 'foundation_aqidah_asma',
    encyclopediaId: 'aqidah',
    branchId: 'aqidah-asma',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'معرفة الله بأسمائه الحسنى: بوابة المحبة والرجاء والسكينة',
    titleEn: 'Knowing God Through His Beautiful Names: A Gateway to Love, Hope & Serenity',
    summaryAr:
      'كيف تصنع معرفة أسماء الله الحسنى (الرحمن، الرحيم، الودود، اللطيف، الوكيل) طمأنينة حقيقية في قلب المؤمن وسلوكه اليومي.',
    summaryEn:
      'How contemplating God’s Beautiful Names nurtures serenity, gratitude, and compassionate conduct in daily life.',
    bodyAr:
      'ليست العقيدة الإسلامية مجرد مسائل نظرية جافة، بل هي علاقة حيّة بين العبد وربه تقوم على المعرفة والمحبة والرجاء والخشية المتوازنة.\n\n' +
      'أثر تدبّر أسماء الله الحسنى في الحياة اليومية:\n' +
      '• «الرحمن الرحيم»: يُعلّم المؤمن أن رحمة الله أوسع من تقصيره، فيُقبل على التوبة بأمل لا بقنوط، ويرحم الناس من حوله.\n' +
      '• «اللطيف»: يُطمئن القلب في أوقات الضيق بأن الله يُدبّر الخير لعبده بأسباب خفية لطيفة قد لا يراها في لحظة الأزمة.\n' +
      '• «الوكيل»: يُحرّر النفس من القلق المرضي على المستقبل بعد الأخذ بالأسباب المتاحة.\n' +
      '• «الشكور»: يغرس في الإنسان يقيناً بأن أصغر عملٍ صالحٍ مخلصٍ لا يضيع عند الله أبداً.\n\n' +
      'مراجع موثّقة للاستزادة: كتاب «المقصد الأسنى في شرح معاني أسماء الله الحسنى» للإمام أبي حامد الغزالي، وإصدارات مجمع البحوث الإسلامية بالأزهر الشريف.',
    bodyEn:
      'Islamic creed (Aqidah) is a living relationship of mercy, trust, and awe. Contemplating God’s Beautiful Names—such as Al-Rahman (Most Compassionate), Al-Latif (Subtle and Gentle), and Al-Wakil (Trusted Disposer of Affairs)—grounds the heart in hope and ethical gentleness.',
    tags: ['العقيدة', 'أسماء الله الحسنى', 'السكينة', 'الرحمة', 'التوكل'],
    sourceName: 'مجمع البحوث الإسلامية بالأزهر الشريف — المقصد الأسنى للإمام الغزالي',
    sourceAuthor: 'هيئة التحرير المعرفية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 5. FIQH
  {
    id: 'foundation_fiqh_maqasid',
    encyclopediaId: 'fiqh',
    branchId: 'fiqh-maqasid',
    knowledgeLayer: 'fiqh_opinion',
    titleAr: 'مقاصد الشريعة الإسلامية وسعة المذاهب الفقهية الأربعة',
    titleEn: 'Objectives of Islamic Law (Maqasid) and the Breadth of the Four Legal Schools',
    summaryAr:
      'كيف تجمع الشريعة الإسلامية بين الثوابت الكلية واليسر ورفع الحرج، وكيف تعرض الموسوعة الخلاف الفقهي المعتبر بإنصاف دون إصدار فتاوى آلية.',
    summaryEn:
      'Understanding the five higher objectives of Sharia and the respectful diversity of the four classical legal schools.',
    bodyAr:
      'جاءت الشريعة الإسلامية لتحقيق مصالح العباد في الدنيا والآخرة، وقد لخّص العلماء كلياتها الخمس (مقاصد الشريعة) في: حفظ الدين، وحفظ النفس، وحفظ العقل، وحفظ النسل (والعرض)، وحفظ المال.\n\n' +
      'القواعد الفقهية الكبرى التي تقوم عليها رحمة الفقه:\n' +
      '١. الأمور بمقاصدها.\n' +
      '٢. اليقين لا يزول بالشك.\n' +
      '٣. المشقة تجلب التيسير.\n' +
      '٤. لا ضرر ولا ضرار.\n' +
      '٥. العادة محكَّمة (فيما لا يخالف نصاً قطعياً).\n\n' +
      'منهج موسوعة الزاهد في المسائل الفقهية:\n' +
      '• نعرض المتفق عليه بوضوح، وعند وجود خلاف فقهي معتبر بين المذاهب الأربعة (الحنفي، المالكي، الشافعي، الحنبلي) ننسب كل قول لمذهبه بأدب وإنصاف دون تعصّب.\n' +
      '• للفتاوى الشخصية والنوازل الخاصة، نوجه القارئ الكريم دائماً للرجوع إلى العلماء الثقات ودار الإفتاء المصرية ولجنة الفتوى بالأزهر الشريف.',
    bodyEn:
      'Islamic jurisprudence (Fiqh) aims to protect five universal necessities: faith, life, intellect, family lineage, and property, guided by core legal maxims such as easing hardship and preventing harm. Al-Zahid presents the respected views of the Hanafi, Maliki, Shafi’i, and Hanbali schools fairly and refers personal fatwa questions to qualified scholars such as Dar al-Ifta al-Misriyyah and Al-Azhar’s Fatwa Center.',
    tags: ['الفقه', 'مقاصد الشريعة', 'المذاهب الأربعة', 'دار الإفتاء المصرية', 'التيسير'],
    sourceName: 'دار الإفتاء المصرية — الموسوعة الفقهية ومناهج كلية الشريعة والقانون بجامعة الأزهر',
    sourceAuthor: 'إعداد فقهي موثّق',
    madhhabOrSchool: 'المذاهب الفقهية الأربعة المعتمدة (الحنفي، المالكي، الشافعي، الحنبلي)',
    rightsStatus: 'owned',
    status: 'published',
  },
  {
    id: 'foundation_fiqh_taharah',
    encyclopediaId: 'fiqh',
    branchId: 'fiqh-worship',
    knowledgeLayer: 'fiqh_opinion',
    titleAr: 'أحكام الطهارة والوضوء والغسل والتيمم — الدليل الفقهي الميسّر المعتمد',
    titleEn: 'Purification (Taharah), Wudu, Ghusl & Tayammum — Verified Worship Guide',
    summaryAr:
      'شرح واضح وموثّق لكيفية الطهارة الشرعية: خطوات الوضوء وفرائضه وسننه، وموجبات الغسل وكيفيته، وأحكام التيمم عند العذر وفق الفقه الميسّر.',
    summaryEn:
      'A clear, verified guide to Islamic purification (Taharah): step-by-step Wudu (ablution), Ghusl (ritual bath), and Tayammum (dry ablution) based on consensus jurisprudence.',
    bodyAr:
      'الطهارة هي مفتاح الصلاة وأول أبواب فقه العبادات، وتنقسم إلى نوعين رئيسيين: طهارة من الحَدَث (بالوضوء أو الغسل أو التيمم عند العذر)، وطهارة من الخَبَث (إزالة النجاسة عن البدن والثوب ومكان الصلاة بالماء الطهور).\n\n' +
      'أولاً: كيفية الوضوء الصحيح (الخطوات الميسّرة):\n' +
      '١. النية بالقلب (ومحلها القلب دون اشتراط التلفّظ) ثم التسمية «بسم الله».\n' +
      '٢. غسل الكفّين ثلاثاً (سنة).\n' +
      '٣. المضمضة والاستنشاق والاستنثار ثلاثاً.\n' +
      '٤. غسل الوجه كاملاً من منبت شعر الرأس إلى أسفل الذقن ومن الأذن إلى الأذن (فرض، ويُسنّ ثلاثاً).\n' +
      '٥. غسل اليدين مع المرفقين، بدءاً باليمنى ثم اليسرى (فرض).\n' +
      '٦. مسح الرأس (فرض) ومسح الأذنين ظاهرهما وباطنهما.\n' +
      '٧. غسل الرجلين مع الكعبين بدءاً باليمنى ثم اليسرى (فرض).\n\n' +
      'ثانياً: الغسل من الحدث الأكبر (كالجنابة والحيض والنفاس):\n' +
      '• فرضه المجزئ: النية بالقلب وتعميم سائر البدن بالماء الطهور مع المضمضة والاستنشاق.\n' +
      '• الغسل المسنون الكامل: غسل الكفين، ثم إزالة الأذى، ثم الوضوء الكامل، ثم إفاضة الماء على الرأس ثلاثاً، ثم غسل الشق الأيمن ثم الأيسر.\n\n' +
      'ثالثاً: التيمم (رخصة التيسير عند فقد الماء أو العجز عن استعماله لمرض):\n' +
      '• النية، ثم ضرب اليدين على صعيدٍ طاهر (تراب أو حجر)، ثم مسح الوجه ومسح اليدين.\n\n' +
      'ملحوظة فقهية: في المسائل التفصيلية الخاصة (مثل المسح على الجوربين أو الجبيرة أو الشك في الوضوء) تتسع المذاهب الأربعة برحمة، ويُرجع في الحالات الشخصية الخاصة إلى دار الإفتاء المصرية أو مركز الأزهر العالمي للفتوى الإلكترونية.',
    bodyEn:
      'Purification (Taharah) is the key to prayer and includes removing physical impurity (Najasah) from the body, clothes, and prayer space, as well as lifting ritual impurity through Wudu, Ghusl, or Tayammum.\n\n' +
      '1. Essential Steps of Wudu (Ablution):\n' +
      '• Make silent intention (Niyyah) in the heart and say Bismillah.\n' +
      '• Wash both hands up to the wrists (Sunnah), rinse the mouth and nose.\n' +
      '• Wash the entire face (obligatory).\n' +
      '• Wash both arms up to and including the elbows, right then left (obligatory).\n' +
      '• Wipe over the head (obligatory) and wipe the ears.\n' +
      '• Wash both feet up to and including the ankles, right then left (obligatory).\n\n' +
      '2. Ghusl (Full Ritual Bath): Requires intention and ensuring pure water reaches the entire body, ideally preceded by Wudu.\n' +
      '3. Tayammum (Dry Ablution): Permitted when water is unavailable or harmful due to illness—by intending purification, lightly striking clean earth, and wiping the face and hands.',
    tags: [
      'الطهارة',
      'كيفية الطهارة',
      'الوضوء',
      'الغسل',
      'التيمم',
      'النجاسة',
      'فقه العبادات',
      'الفقه',
      'دار الإفتاء المصرية',
      'wudu',
      'purification',
      'taharah',
    ],
    sourceName: 'الفقه الميسّر ومناهج الأزهر الشريف — دار الإفتاء المصرية',
    sourceAuthor: 'إعداد فقهي موثّق على المتفق عليه بين المذاهب الأربعة',
    madhhabOrSchool: 'المتفق عليه بين المذاهب الفقهية الأربعة مع الإشارة لليسر',
    rightsStatus: 'owned',
    status: 'published',
  },
  {
    id: 'foundation_fiqh_salah',
    encyclopediaId: 'fiqh',
    branchId: 'fiqh-worship',
    knowledgeLayer: 'fiqh_opinion',
    titleAr: 'صفة الصلاة وأركانها وشروطها وآداب الخشوع فيها',
    titleEn: 'How to Pray (Salah): Conditions, Pillars & Calm Presence',
    summaryAr:
      'بيان موثّق لشروط صحة الصلاة وأركانها وكيفيتها خطوة بخطوة، مع مفاتيح عملية للخشوع وحضور القلب.',
    summaryEn:
      'A clear, sourced guide to the prerequisites, essential pillars, step-by-step sequence, and peaceful focus (Khushu) of daily prayer.',
    bodyAr:
      'الصلاة هي عمود الدين وصلة العبد اليومية بربه في خمس مواقيت مباركة (الفجر، الظهر، العصر، المغرب، العشاء).\n\n' +
      'أولاً: شروط صحة الصلاة:\n' +
      '• دخول الوقت، والطهارة من الحدث والنجاسة، وستر العورة، واستقبال القبلة، والنية بالقلب.\n\n' +
      'ثانياً: أبرز أركان الصلاة:\n' +
      '١. القيام مع القدرة في الفريضة.\n' +
      '٢. تكبيرة الإحرام («الله أكبر»).\n' +
      '٣. قراءة سورة الفاتحة.\n' +
      '٤. الركوع والطمأنينة فيه، ثم الاعتدال منه.\n' +
      '٥. السجود على الأعضاء السبعة والطمأنينة فيه، والجلوس بين السجدتين.\n' +
      '٦. الجلوس للتشهد الأخير وقراءته، ثم التسليم.\n' +
      '٧. الترتيب بين الأركان والطمأنينة وعدم العجلة.\n\n' +
      'مفاتيح الخشوع في الصلاة:\n' +
      '• التهيؤ الهادئ قبل الصلاة بالوضوء المتقن وإبعاد الهاتف عن الانشغال.\n' +
      '• استحضار معنى كلمات سورة الفاتحة في كل ركعة، والتمهّل في الركوع والسجود.',
    bodyEn:
      'Salah is the daily spiritual anchor across five appointed times (Fajr, Dhuhr, Asr, Maghrib, and Isha). Its validity rests on time entry, purification, proper covering, facing the Qiblah, and intention.\n\n' +
      'Core Pillars: Standing if able, opening Takbir (Allahu Akbar), reciting Surah Al-Fatihah, bowing (Ruku) with serenity, rising upright, prostrating (Sujud) calmly, sitting between prostrations, the final Tashahhud, and concluding with Taslim.',
    tags: [
      'الصلاة',
      'كيفية الصلاة',
      'أركان الصلاة',
      'الخشوع',
      'فقه العبادات',
      'الفقه',
      'prayer',
      'salah',
      'salat',
    ],
    sourceName: 'مناهج الفقه الميسّر بالأزهر الشريف — دار الإفتاء المصرية',
    sourceAuthor: 'إعداد فقهي موثّق',
    madhhabOrSchool: 'المتفق عليه بين المذاهب الفقهية الأربعة',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 6. SEERAH
  {
    id: 'foundation_seerah_mercy',
    encyclopediaId: 'seerah',
    branchId: 'seerah-prophetic',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'الرحمة والحكمة في السيرة النبوية: كيف نقرأ سيرة النبي ﷺ لحياتنا اليوم؟',
    titleEn: 'Mercy and Wisdom in the Prophetic Seerah: Reading the Prophet’s Life Today',
    summaryAr:
      'مدخل موثّق لقراءة السيرة النبوية باعتبارها تطبيقاً حياً للرحمة وبناء الإنسان والأسرة والمجتمع، مع أهم مصادرها المعتمدة.',
    summaryEn:
      'An introductory lens on the Prophetic biography highlighting mercy, resilience, and human dignity, with classic sources.',
    bodyAr:
      'قراءة السيرة النبوية ليست مجرد استرجاع لتواريخ ومعارك قديمة، بل هي مدرسة يومية في القيادة الرحيمة، ومعاملة الأهل، وإدارة الأزمات، والثبات على المبادئ مع اللين في الخطاب.\n\n' +
      'أبرز المراحل الكبرى في السيرة النبوية:\n' +
      '١. قبل البعثة: أربعون عاماً من الصدق والأمانة والمروءة (حلف الفضول، ونصرة المظلوم، وبناء الكعبة).\n' +
      '٢. العهد المكي (١٣ عاماً): بناء الإنسان والعقيدة والصبر الجميل والثبات على القيم.\n' +
      '٣. العهد المدني (١٠ أعوام): بناء المسجد والمؤاخاة ووثيقة المدينة والتعايش والعدل وبناء الحضارة.\n\n' +
      'أهم مصادر السيرة النبوية المعتمدة:\n' +
      '• «السيرة النبوية» لابن هشام (تحقيق مصطفى السقا وإبراهيم الأبياري وعبد الحفيظ شلبي — مصر).\n' +
      '• «الشمائل المحمدية» للإمام الترمذي.\n' +
      '• «فقه السيرة» للشيخ محمد الغزالي، و«الرحيق المختوم» للشيخ صفي الرحمن المباركفوري.',
    bodyEn:
      'The Prophetic Seerah is a living school of ethical leadership, family tenderness, perseverance, and civic justice. Key verified references include Ibn Hisham’s Seerah (critically edited by Egyptian scholars), Al-Tirmidhi’s Al-Shama’il al-Muhammadiyyah, Sheikh Muhammad al-Ghazali’s Fiqh al-Seerah, and Al-Rahiq al-Makhtum.',
    tags: ['السيرة النبوية', 'الشمائل المحمدية', 'الرحمة', 'ابن هشام', 'التاريخ الإسلامي'],
    sourceName: 'السيرة النبوية لابن هشام — الشمائل المحمدية للترمذي — فقه السيرة للشيخ محمد الغزالي',
    sourceAuthor: 'هيئة التحرير التاريخية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 7. ADHKAR
  {
    id: 'foundation_adhkar_guide',
    encyclopediaId: 'adhkar',
    branchId: 'adhkar-daily',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'دليل الأذكار اليومية المأثورة وآداب الدعاء وطمأنينة القلب',
    titleEn: 'Guide to Authentic Daily Remembrance (Adhkar) & Etiquette of Supplication',
    summaryAr:
      'مقدمة عملية لأوقات الأذكار المأثورة (الصباح والمساء، النوم، بعد الصلاة) ومصادرها الموثّقة مثل كتاب «الأذكار» للإمام النووي.',
    summaryEn:
      'A serene guide to daily times of remembrance and authentic classical handbooks such as Imam al-Nawawi’s Al-Adhkar.',
    bodyAr:
      'الذكر والدعاء هما نافذة القلب اليومية على السكينة والطمأنينة؛ بهما يستفتح المسلم يومه بالثقة في الله، ويختمه بالتسليم والشكر.\n\n' +
      'أوقات الأذكار اليومية الأساسية:\n' +
      '• أذكار الصباح: تبدأ من بعد صلاة الفجر وتمتد حتى شروق الشمس أو الضحى.\n' +
      '• أذكار المساء: تبدأ من بعد صلاة العصر أو قبيل المغرب وتمتد في أول الليل.\n' +
      '• أذكار أدبار الصلوات المكتوبات، وأذكار النوم والاستيقاظ، وأذكار دخول المنزل والخروج منه.\n\n' +
      'آداب الدعاء المأثورة:\n' +
      '• حضور القلب والخشوع، وبدء الدعاء بحمد الله والثناء عليه والصلاة على النبي ﷺ، وحسن الظن بالله، والإلحاح دون استعجال.\n\n' +
      'أهم المراجع الموثّقة للأذكار:\n' +
      '• «الأذكار المنتخبة من كلام سيد الأبرار» للإمام يحيى بن شرف النووي.\n' +
      '• «الكلم الطيب» لابن تيمية و«الوابل الصيب» لابن القيم.\n' +
      '• «حصن المسلم من أذكار الكتاب والسنة» بتخريج أحاديثه الصحيحة.',
    bodyEn:
      'Daily remembrance (Adhkar) anchors the heart in gratitude and calm—morning, evening, after prayers, and before sleep. Al-Zahid draws strictly from authenticated classical compilations such as Imam al-Nawawi’s Al-Adhkar and verified editions of Hisn al-Muslim.',
    tags: ['الأذكار', 'الدعاء', 'أذكار الصباح والمساء', 'الإمام النووي', 'السكينة'],
    sourceName: 'كتاب الأذكار للإمام النووي — إصدارات الأزهر الشريف للأذكار المأثورة',
    sourceAuthor: 'هيئة التوثيق بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 8. AUDIO
  {
    id: 'foundation_audio_egyptian_school',
    encyclopediaId: 'audio',
    branchId: 'audio-recitations',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'مدرسة التلاوة المصرية الأصيلة وآداب الاستماع للقرآن الكريم',
    titleEn: 'The Classical Egyptian School of Quranic Recitation & Listening Etiquette',
    summaryAr:
      'تعريف بأعلام دولة التلاوة المصرية (الحصري، المنشاوي، عبد الباسط، مصطفى إسماعيل، البنا) ومكانة المصحف المرتّل والمجوّد في التعليم والخشوع.',
    summaryEn:
      'Celebrating the renowned Egyptian masters of Quranic recitation (Al-Husary, Al-Minshawi, Abdul Basit, Mustafa Ismail, Al-Banna).',
    bodyAr:
      'أنجبت مصر عبر القرن العشرين مدرسةً فريدة في تلاوة القرآن الكريم عُرفت عالمياً بـ«دولة التلاوة»، جمعت بين الإتقان الكامل لأحكام التجويد والأداء الخاشع الذي يفتح القلوب للتدبّر.\n\n' +
      'أبرز أعلام مدرسة التلاوة المصرية:\n' +
      '• فضيلة الشيخ محمود خليل الحصري: أول من سجّل المصحف المرتّل برواية حفص، ويُعد مرجعاً تعليمياً عالمياً في ضبط المخارج والتجويد.\n' +
      '• فضيلة الشيخ محمد صديق المنشاوي: صاحب الصوت الخاشع المؤثر الذي جمع بين الرهبة والسكينة.\n' +
      '• فضيلة الشيخ عبد الباسط عبد الصمد، والشيخ مصطفى إسماعيل، والشيخ محمود علي البنا.\n\n' +
      'الفرق بين الترتيل والتجويد:\n' +
      '• المصحف المرتّل: مثالي للمراجعة اليومية والحفظ والمتابعة السريعة.\n' +
      '• المصحف المجوّد: يُبرز الوقف والابتداء والتأمل العميق في معاني الآيات.\n' +
      '• التزام حقوق البث: لا تُنشر أي ملفات صوتية داخل الموسوعة إلا بمصادر مفتوحة أو تصاريح رسمية موثّقة.',
    bodyEn:
      'Egypt’s historic school of Quranic recitation gave the world unmatched clarity and reverence—led by masters such as Sheikh Mahmoud Khalil al-Husary (a global benchmark for Tajweed instruction), Sheikh Muhammad Siddiq al-Minshawi, Sheikh Abdul Basit Abdus Samad, Sheikh Mustafa Ismail, and Sheikh Mahmoud Ali al-Banna.',
    tags: ['التلاوات', 'دولة التلاوة المصرية', 'الحصري', 'المنشاوي', 'التجويد'],
    sourceName: 'إذاعة القرآن الكريم من القاهرة — توثيق نقابة القراء المصرية',
    sourceAuthor: 'هيئة التحرير التراثية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 9. LIBRARY
  {
    id: 'foundation_library_reading_path',
    encyclopediaId: 'library',
    branchId: 'library-classics',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'خريطة القراءة المتدرّجة في التراث الإسلامي والفكر المعتدل',
    titleEn: 'A Gradual Reading Roadmap Across Classical Islamic Heritage & Balanced Thought',
    summaryAr:
      'كيف يختار القارئ المبتدئ أو المتوسط كتبه الأولى في السيرة والأخلاق والتفسير والرقائق دون تشتّت.',
    summaryEn:
      'How readers can build a balanced, step-by-step Islamic reading list without overwhelm.',
    bodyAr:
      'القراءة المنهجية المتدرّجة تصنع وعياً راسخاً وتُغني القارئ عن التخبط بين الكتب المتخصصة قبل أوانها.\n\n' +
      'مقترح مسار قراءة متدرّج للمبتدئ والمتوسط:\n' +
      '١. في الأخلاق وتزكية النفس: مختصر منهاج القاصدين لابن قدامة، وتهذيب موعظة المؤمنين للقاسمي، وخُلق المسلم للشيخ محمد الغزالي.\n' +
      '٢. في السيرة والشمائل: الشمائل المحمدية للترمذي، وفقه السيرة، والرحيق المختوم.\n' +
      '٣. في فهم القرآن: التفسير الوسيط أو المختصر في التفسير.\n' +
      '٤. في الفكر والوعي الحضاري: كتب كبار علماء الأزهر المجددين (مثل الشيخ محمود شلتوت والشيخ محمد عبد الله دراز في «النبأ العظيم» و«دستور الأخلاق في القرآن»).\n\n' +
      'ضابط الحقوق في المكتبة: تُتاح الكتب التراثية ذات الملكية العامة كاملةً بعد التحقق من الطبعة والمحقق، بينما تُعرض للكتب المعاصرة بطاقات تعريفية وملخصات مأذون بها مع الإحالة للناشر الأصلي.',
    bodyEn:
      'Structured reading prevents confusion. Start with accessible works on character and Prophetic biography (such as Al-Shama’il al-Muhammadiyyah and Sheikh Muhammad al-Ghazali’s works), then advance to foundational Azhari scholarship like Sheikh Muhammad Abdullah Draz’s The Moral World of the Quran.',
    tags: ['المكتبة العامة', 'القراءة المنهجية', 'التراث الإسلامي', 'الأزهر الشريف'],
    sourceName: 'قائمة المراجع الأساسية — مكتبة الأزهر الشريف والمجلس الأعلى للشؤون الإسلامية',
    sourceAuthor: 'هيئة التحرير المعرفية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 10. HUMAN RELATIONS
  {
    id: 'foundation_hr_self_compassion',
    encyclopediaId: 'human-relations',
    branchId: 'hr-self',
    knowledgeLayer: 'human_sciences',
    titleAr: 'فهم النفس والتعامل مع القلق وضغوط الحياة بوعي ورحمة',
    titleEn: 'Self-Understanding: Navigating Anxiety and Life Pressures with Awareness & Compassion',
    summaryAr:
      'مبادئ نفسية وإيمانية متوازنة للتعامل مع القلق وجلد الذات، مع التمييز الصريح بين الدعم المعرفي والعلاج النفسي المتخصص.',
    summaryEn:
      'Balanced psychological and spiritual principles for managing stress and self-criticism, clearly distinguished from clinical therapy.',
    bodyAr:
      'يمرّ كل إنسان بفترات من الضيق أو القلق أو الإرهاق النفسي؛ وهذا جزء من طبيعتنا البشرية وليس علامة ضعف في الإيمان.\n\n' +
      'خطوات عملية للتوازن النفسي اليومي:\n' +
      '١. سمِّ شعورك بصدق دون قسوة على نفسك: الاعتراف بأنك مرهق أو قلق هو أول خطوة لتخفيف الضغط.\n' +
      '٢. فرّق بين ما تملكه (السعي، التنظيم، الدعاء، طلب العون) وما لا تملكه (النتائج البعيدة وأحكام الناس).\n' +
      '٣. ضع حدوداً صحية لطاقتك اليومية، ولا تُحمّل نفسك فوق وسعها.\n' +
      '٤. تحدّث مع شخصٍ أمين أو مختص؛ فطلب المساندة النفسية والطبية من كمال الأخذ بالأسباب.\n\n' +
      'تنبيه مهني مهم: هذه الإرشادات للتوعية العامة والتوازن اليومي، ولا تُغني عن استشارة طبيب أو معالج نفسي مختص في حالات الاكتئاب الشديد أو الأزمات النفسية الحادة.',
    bodyEn:
      'Experiencing stress or anxiety is part of being human—not a failure of faith. Name what you feel without harsh self-judgment, focus on the steps within your control, establish healthy boundaries, and seek qualified medical or psychological care whenever distress becomes heavy or persistent.',
    tags: ['علم النفس', 'القلق', 'السكينة', 'فهم النفس', 'العلاقات'],
    sourceName: 'مبادئ الإرشاد النفسي والتربوي المتوازن — موسوعة الزاهد للعلوم الإنسانية',
    sourceAuthor: 'هيئة التحرير الإنسانية والتربوية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },
  {
    id: 'foundation_hr_boundaries',
    encyclopediaId: 'human-relations',
    branchId: 'hr-communication',
    knowledgeLayer: 'human_sciences',
    titleAr: 'فن الاستماع والحدود الصحية في العلاقات دون قطيعة أو أذى',
    titleEn: 'Compassionate Listening and Healthy Boundaries Without Harshness',
    summaryAr:
      'كيف تحافظ على المودة والاحترام وتقول «لا» بأدب حين تحتاج ذلك، دون ذنب مصطنع أو جفاء.',
    summaryEn:
      'How to maintain warmth and respect while setting clear, dignified personal boundaries.',
    bodyAr:
      'العلاقات السوية تقوم على الوضوح واللطف معاً؛ فالحدود الصحية ليست جداراً للقطيعة، بل سياجٌ يحفظ المودة من الاستنزاف والضغينة.\n\n' +
      'أربعة مفاتيح للتواصل الرحيم:\n' +
      '١. أنصت لتفهم لا لتردّ سريعاً؛ فكثير من الخلافات يهدأ بمجرد أن يشعر الطرف الآخر أنه مسموع.\n' +
      '٢. عبّر عن احتياجك بلغة «أنا أشعر / أحتاج» بدل الاتهام واللوم.\n' +
      '٣. الاعتذار اللطيف عند عدم الاستطاعة («يسعدني مساعدتك، لكن وقتي اليوم لا يسمح») أصدق وأحفظ للود من وعدٍ لا تقدر عليه.\n' +
      '٤. اختر التوقيت المناسب للعتاب الهادئ، وتذكّر أن حفظ الكرامة أولى من كسب الجدال.',
    bodyEn:
      'Healthy boundaries protect affection rather than destroying it. Listen to understand, express needs calmly without accusation, decline politely when overextended, and choose calm timing for difficult conversations.',
    tags: ['العلاقات', 'الحدود الصحية', 'فن التواصل', 'الإنصات'],
    sourceName: 'مبادئ التواصل الإنساني الفعّال — موسوعة الزاهد للعلوم الإنسانية',
    sourceAuthor: 'هيئة التحرير الإنسانية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 11. MANHOOD
  {
    id: 'foundation_manhood_qiwamah',
    encyclopediaId: 'manhood',
    branchId: 'manhood-qiwamah',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'الرجولة والمروءة والقوامة: رعاية ومسؤولية وإنفاق لا قسوة ولا تسلّط',
    titleEn: 'Noble Manhood & Qiwamah: Care, Stewardship & Responsibility—Never Domination',
    summaryAr:
      'تحرير المفهوم الشرعي والإنساني للرجولة والقوامة باعتبارها أمانة حماية ورعاية وحسن عشرة وتواضع في البيت.',
    summaryEn:
      'Clarifying the authentic Islamic meaning of manhood (Muru’ah) and Qiwamah as protective stewardship and gentleness.',
    bodyAr:
      'تُقاس الرجولة في ميزان الإسلام والمروءة بقدر الرحمة وضبط النفس وتحمّل المسؤولية، لا بعلوّ الصوت أو التسلّط.\n\n' +
      'حقيقة القوامة في التصور الشرعي المعتدل:\n' +
      '• القوامة تكليفٌ ومسؤولية بالرعاية والإنفاق والحماية والقيام على مصالح الأسرة، وليست امتيازاً للقهر أو إلغاء رأي الزوجة.\n' +
      '• التشاور والتراحم والمشاركة في شؤون البيت من صميم الهدي النبوي في معاملة الأهل.\n' +
      '• الرجل الشهم يُكرم زوجته أمام أهله وأبنائه، ويتحكم في غضبه عند الخلاف، ويحفظ كرامة بيته في السر والعلن.\n\n' +
      'مراجع موثّقة: وثائق وبرامج تأهيل المقبلين على الزواج بدار الإفتاء المصرية ومركز الأزهر العالمي للفتوى الإلكترونية (وحدة لمّ الشمل).',
    bodyEn:
      'In Islamic ethics, true manhood (Muru’ah) is measured by self-restraint, accountability, and tenderness. Qiwamah is an obligation of care, financial stewardship, protection, and consultation—never coercion or harshness. Grounded in Al-Azhar’s Family Reconciliation & Pre-Marriage Guidance frameworks.',
    tags: ['الرجولة', 'المروءة', 'القوامة', 'الأسرة', 'الأزهر الشريف'],
    sourceName: 'مركز الأزهر العالمي للفتوى الإلكترونية (وحدة لمّ الشمل) — دار الإفتاء المصرية',
    sourceAuthor: 'هيئة التحرير الشرعية والتربوية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 12. WOMAN
  {
    id: 'foundation_woman_dignity',
    encyclopediaId: 'woman',
    branchId: 'woman-dignity-faith',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'كرامة المرأة في الإسلام: ذمة مالية مستقلة وعقل راجح وشراكة حضارية',
    titleEn: 'Women’s Dignity in Islam: Full Spiritual Worth, Financial Agency & Civic Contribution',
    summaryAr:
      'تأصيل هادئ وموثّق لمكانة المرأة في الإسلام وحقوقها الأصيلة في العلم والتملك والاختيار وبناء المجتمع.',
    summaryEn:
      'A dignified, sourced overview of women’s spiritual equality, independent financial rights, education, and historic contributions.',
    bodyAr:
      'كرّم الإسلام المرأة تكريماً أصيلاً مستقلاً؛ فساوى بينها وبين الرجل في أصل الخلق والتكليف والكرامة الإنسانية والجزاء عند الله.\n\n' +
      'ركائز مكانة المرأة وحقوقها المقررة شرعاً:\n' +
      '١. الذمة المالية المستقلة: للمرأة كامل الأهلية في التملّك والتصرف المالي والعمل المشروع، ولا يُلزمها الشرع بالإنفاق على البيت إلا تطوعاً وطيب نفس.\n' +
      '٢. حق العلم والاختيار: طلب العلم حقٌّ وفريضة لها، ورضاها شرط أساسي في عقد الزواج.\n' +
      '٣. نماذج نسائية رائدة في تاريخنا: أم المؤمنين خديجة بنت خويلد (السند والحكمة)، وأم المؤمنين عائشة رضي الله عنها (الفقيهة العالمة)، وفاطمة الفهرية مؤسسة جامع وجامعة القرويين.\n\n' +
      'هذه الموسوعة تخاطب المرأة باحترام كامل لعقلها وتجربتها وتوازنها بين طموحها ورسالتها.',
    bodyEn:
      'Islam affirms women’s full spiritual dignity, legal agency, independent financial ownership, right to education, and consent in marriage—exemplified throughout history by figures such as Khadijah, Aisha, and Fatima al-Fihri.',
    tags: ['المرأة', 'كرامة المرأة', 'الحقوق', 'الذمة المالية', 'رائدات'],
    sourceName: 'وثيقة الأزهر الشريف لحقوق المرأة — دار الإفتاء المصرية',
    sourceAuthor: 'هيئة التحرير العلمية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 13. FAMILY
  {
    id: 'foundation_family_harmony',
    encyclopediaId: 'family',
    branchId: 'family-marriage',
    knowledgeLayer: 'human_sciences',
    titleAr: 'بناء بيتٍ تسكنه المودة والرحمة: إدارة الخلاف الزوجي بهدوء',
    titleEn: 'Building a Home of Affection & Mercy: Navigating Marital Disagreements Calmly',
    summaryAr:
      'قواعد عملية مجرّبة لتحويل الخلاف الزوجي من خصومة مؤذية إلى تفاهم يحفظ كرامة الزوجين وأمان الأبناء.',
    summaryEn:
      'Practical principles for keeping disagreements respectful, private, and constructive for spouses and children.',
    bodyAr:
      'ليس البيت السعيد هو البيت الذي لا يختلف فيه الزوجان أبداً، بل هو البيت الذي يُحسن فيه الطرفان أدب الاختلاف وسرعة الجبر.\n\n' +
      'خمس قواعد ذهبية لحفظ سكينة البيت:\n' +
      '١. لا تجعل الخلاف أمام الأبناء ولا تنشر أسرار البيت خارج دائرته.\n' +
      '٢. ناقش «الموقف الحالي» ولا تفتح دفاتر الماضي القديمة كلها في لحظة غضب.\n' +
      '٣. إذا ارتفع الصوت، اتفقا مسبقاً على «استراحة هدوء» لمدة نصف ساعة قبل استكمال الحوار.\n' +
      '٤. المبادرة بالصلح وكلمة «حقّك عليّ» علامة نضج ومحبة وليست ضعفاً.\n' +
      '٥. خصّصا وقتاً أسبوعياً للحوار الودّي بعيداً عن ضغوط الفواتير والمهام اليومية.',
    bodyEn:
      'A peaceful home is not free from disagreements—it handles them with grace. Keep disputes away from children, focus on one issue at a time, pause when tempers rise, and treat gentle reconciliation as a sign of maturity.',
    tags: ['الأسرة', 'الزواج', 'المودة والرحمة', 'الخلافات الزوجية', 'التربية'],
    sourceName: 'دليل الإرشاد الأسري (وحدة لمّ الشمل بالأزهر الشريف — برنامج مودة المصري)',
    sourceAuthor: 'هيئة التحرير الأسرية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 14. AMBASSADOR
  {
    id: 'foundation_ambassador_workplace',
    encyclopediaId: 'ambassador',
    branchId: 'ambassador-workplace',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'سفير الزاهد: كيف يكون إتقانك لعملك وحُسن خُلقك أجمل رسالة عملية؟',
    titleEn: 'Al-Zahid Ambassador: Excellence at Work & Integrity as Living Testimony',
    summaryAr:
      'أخلاق المسلم في بيئة العمل والفضاء العام والعالم الرقمي: الأمانة، احترام الوقت، إتقان الصنعة، واللطف مع الجميع.',
    summaryEn:
      'Practical Islamic ethics in the workplace, civic spaces, and online life: honesty, punctuality, craftsmanship, and courtesy.',
    bodyAr:
      'أقوى دعوةٍ إلى القيم النبيلة هي السلوك الصادق الصامت الذي يراه الناس في تعاملاتك اليومية قبل أن يسمعوا منك خطبة واحدة.\n\n' +
      'ملامح «سفير الزاهد» في العمل والمجتمع:\n' +
      '١. الإتقان والأمانة: أن تُنجز عملك بأعلى جودة ممكنة سواء رآك المدير أو لم يرك.\n' +
      '٢. احترام المواعيد والعهود: الكلمة عند المؤمن عقدٌ وشرف.\n' +
      '٣. الأخلاق الرقمية: التثبّت قبل نشر الأخبار، وتجنّب السخرية والشتيمة والتنمر على منصات التواصل، وحفظ خصوصية الآخرين.\n' +
      '٤. اللطف العام: الابتسامة، وإماطة الأذى، وتقدير عمال النظافة والخدمات، وحُسن الجوار.',
    bodyEn:
      'The most persuasive testimony to noble values is quiet integrity: delivering excellent work, honoring commitments and deadlines, verifying news before sharing online, and treating every neighbor and coworker with kindness.',
    tags: ['سفير الزاهد', 'أخلاقيات العمل', 'الإتقان', 'الأخلاق الرقمية', 'الأمانة'],
    sourceName: 'ميثاق الأخلاق المهنية والرقمية — موسوعة الزاهد',
    sourceAuthor: 'هيئة التحرير المعرفية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 15. YOUTH
  {
    id: 'foundation_youth_hope',
    encyclopediaId: 'youth',
    branchId: 'youth-anxiety-god',
    knowledgeLayer: 'human_sciences',
    titleAr: 'للشباب: كيف تتعامل مع التشتّت والذنب والعودة إلى الله بلا يأس؟',
    titleEn: 'For Youth: Overcoming Distraction, Guilt & Returning to God Without Despair',
    summaryAr:
      'خطاب صادق هادئ للشباب حول الفتور والعودة، وإعادة بناء العلاقة مع الله على المحبة والصدق لا على الخوف وجلد الذات.',
    summaryEn:
      'An honest, encouraging guide for young people navigating spiritual lows, habits, and hopeful renewal.',
    bodyAr:
      'كثيرٌ من الشباب يحملون في قلوبهم محبةً حقيقية لله، لكنهم يشعرون أحياناً بالتشتت بين ضغط الدراسة أو العمل ومغريات الشاشات والفتور.\n\n' +
      'رسائل صادقة لك يا صديقي:\n' +
      '١. التقصير لا يعني أنك «مرفوض»؛ باب التوبة مفتوح ما دام في القلب نبض، والعودة بعد العثرة هي جوهر طريق السالكين.\n' +
      '٢. لا تنتظر «الكمال التام» لتبدأ؛ حافظ على صلاتك ولو تعثرت في غيرها، فالصلاة هي الحبل الذي يشدّك دائماً إلى النور.\n' +
      '٣. احمِ انتباهك: قلل ساعات التصفح العشوائي، وابحث عن صحبة طيبة تشجعك على العلم والرياضة وبناء مستقبلك.\n' +
      '٤. أسئلتك الصادقة مرحّب بها؛ الفهم الهادئ والبحث عند أهل العلم يصنع إيماناً أعمق وأقوى.',
    bodyEn:
      'Feeling distracted or inconsistent does not mean you are rejected. Never wait for perfection to begin—hold onto your prayers, reduce mindless screen fatigue, build supportive friendships, and bring your honest questions to calm, trustworthy learning.',
    tags: ['الشباب', 'التوبة', 'الأمل', 'التشتت', 'العلاقة مع الله'],
    sourceName: 'خطاب الشباب والتربية بالمحبة — موسوعة الزاهد للشباب',
    sourceAuthor: 'هيئة التحرير الشبابية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 16. BUDS
  {
    id: 'foundation_buds_parenting',
    encyclopediaId: 'buds',
    branchId: 'buds-guardian',
    knowledgeLayer: 'human_sciences',
    titleAr: 'دليل ولي الأمر في براعم الزاهد: غرس حب الله والقيم في الطفل بلا تخويف',
    titleEn: 'Guardian Guide in Al-Zahid Buds: Nurturing Faith & Values Without Fear',
    summaryAr:
      'كيف نُعرّف أطفالنا (من ٣ إلى ١٢ سنة) على الله والقيم الجميلة بالقصص والقدوة والحب، وفق ٤ مسارات عمرية آمنة، مع جسر سلس لشباب الزاهد (+١٣).',
    summaryEn:
      'How parents can introduce God, gratitude, and noble character to children ages 3–12 through stories and warmth—never fear—with a smooth bridge to Al-Zahid Youth (13+).',
    bodyAr:
      'أجمل هدية نقدمها لأطفالنا هي أن يرتبط ذكر الله في قلوبهم بالأمان والحب والجمال والامتنان، لا بالتخويف أو التهديد.\n\n' +
      'المسارات العمرية الأربعة في «براعم الزاهد»:\n' +
      '• ٣–٥ سنوات (بذور المحبة): حواديت مصوّرة قصيرة قبل النوم عن شكر النعم، والرفق بالحيوان، وحب الأسرة.\n' +
      '• ٦–٨ سنوات (خطوات النور): قصص أخلاق الصدق والأمانة وبر الوالدين والوضوء والصلاة بيسر.\n' +
      '• ٩–١٠ سنوات (أبطال القيم): قصص الأنبياء المصوّرة وسيرة الصحابة وبناء الشجاعة والاعتماد على النفس.\n' +
      '• ١١–١٢ سنة (نضج البراعم): ألعاب ذكاء وتحديات إيمانية وبداية الوعي الرقمي تمهيداً للانتقال إلى «شباب الزاهد» لمن هم ١٣ سنة فأكثر.\n\n' +
      'التزام الأمان في براعم الزاهد: خصوصية عالية، لا رسائل خاصة مع غرباء، ولا ألعاب إدمانية.',
    bodyEn:
      'Children flourish when faith is linked to warmth, wonder, and gratitude rather than fear. Al-Zahid Buds tailors stories and activities across four safe childhood tracks (3–5, 6–8, 9–10, and 11–12), with a seamless bridge to Al-Zahid Youth for ages 13+, strict privacy, and zero addictive mechanics.',
    tags: ['براعم الزاهد', 'تربية الأطفال', 'ولي الأمر', 'قصص الأطفال', 'الأمان الرقمي'],
    sourceName: 'الميثاق التربوي لحماية الطفل وبناء القيم — براعم الزاهد',
    sourceAuthor: 'هيئة التحرير التربوية بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 17. STUDIO
  {
    id: 'foundation_studio_guide',
    encyclopediaId: 'studio',
    branchId: 'studio-scripture',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'ضوابط تصميم البطاقات المعرفية الموثّقة في استوديو الزاهد',
    titleEn: 'Guidelines for Creating Verified Knowledge Cards in Al-Zahid Studio',
    summaryAr:
      'كيف تصمم وتشارك بطاقة معرفية جميلة تحمل التوثيق الصحيح للمصدر دون بترٍ للسياق أو خلطٍ بين النصوص.',
    summaryEn:
      'How to share graceful quote and scripture cards with complete, accurate source attribution.',
    bodyAr:
      'أصبحت البطاقات البصرية من أسرع وسائل نشر الخير على منصات التواصل، لكن كثيراً منها ينتشر بلا توثيق أو بمقولات منسوبة خطأً.\n\n' +
      'معايير البطاقة الموثّقة في استوديو الزاهد:\n' +
      '١. اعتماد النصوص المنشورة والمراجعة داخل الموسوعة فقط.\n' +
      '٢. إظهار بطاقة المصدر بوضوح أسفل التصميم (اسم السورة ورقم الآية، أو كتاب الحديث ودرجته، أو اسم المؤلف).\n' +
      '٣. اختيار خطوط عربية أصيلة مريحة للعين (مثل أميري وشهرزاد) وتباين لوني هادئ يناسب الذوق الإسلامي الراقي.',
    bodyEn:
      'Visual knowledge cards travel fast—so attribution matters. Al-Zahid Studio ensures every shared card draws only from verified entries, preserves full context, and prints clear source metadata with calm, legible typography.',
    tags: ['استوديو الزاهد', 'بطاقات موثقة', 'المشاركة', 'التصميم الإسلامي'],
    sourceName: 'دليل النشر البصري الموثّق — استوديو الزاهد',
    sourceAuthor: 'هيئة التصميم والتحرير بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 18. COMMUNITY
  {
    id: 'foundation_community_charter',
    encyclopediaId: 'community',
    branchId: 'community-charter',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'ميثاق الحوار الآمن وأدب الاختلاف في مجتمع الزاهد',
    titleEn: 'Charter of Safe, Respectful Dialogue in the Al-Zahid Community',
    summaryAr:
      'القواعد الأخلاقية التي تحفظ لمجتمع الزاهد دفء الحوار واحترام العقول، وتمنع الجدال العقيم والإساءة والفتاوى العشوائية.',
    summaryEn:
      'The ethical commitments keeping community discussions thoughtful, welcoming, and free from hostility or unverified rulings.',
    bodyAr:
      'مجتمع الزاهد مساحة هادئة لتبادل الفوائد والأسئلة النافعة وتجارب التعلّم، تحكمها أربع قيم راسخة:\n\n' +
      '١. الاحترام الكامل لكل إنسان، ومنع السخرية أو التجريح أو التصنيف.\n' +
      '٢. التثبّت عند نقل النصوص، وعدم إصدار فتاوى شخصية في التعليقات.\n' +
      '٣. حفظ الخصوصية، وعدم نشر معلومات شخصية حساسة للغير.\n' +
      '٤. التعاون على الخير ومساعدة الباحثين الجدد بلطفٍ وتواضع.',
    bodyEn:
      'The Al-Zahid Community fosters calm, mutually respectful exchange: kindness over harshness, verified sourcing over rumors, respect for privacy, and zero informal personal fatwas.',
    tags: ['مجتمع الزاهد', 'أدب الحوار', 'الاختلاف', 'القيم'],
    sourceName: 'ميثاق مجتمع الزاهد للحوار المعرفي الآمن',
    sourceAuthor: 'إدارة مجتمع الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 19. COMPANION (المساعد الزاهد)
  {
    id: 'foundation_companion_charter',
    encyclopediaId: 'companion',
    branchId: 'companion-boundaries',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'كيف يعمل «اسأل الزاهد»؟ بحثٌ موثّق بالعامية المصرية والفصحى دون أي اختلاق',
    titleEn: 'How Ask Al-Zahid Works: Direct Verified Search With Zero Fabrication',
    summaryAr:
      'تعرّف على منهج «اسأل الزاهد» الذي يبحث في القرآن والسنة والموسوعة الموثّقة فقط، ويجيبك باختصار ومباشرة مع رابط المصدر.',
    summaryEn:
      'Learn how Ask Al-Zahid searches strictly within verified encyclopedia entries with source links and zero fabrication.',
    bodyAr:
      '«اسأل الزاهد» رفيقك المباشر داخل الموسوعة؛ صُمم ليكون أميناً ومباشراً ومختصراً:\n\n' +
      '• يبحث داخل القرآن الكريم والسنة النبوية والمواد الموثّقة في موسوعة الزاهد فقط، ويُرفق مع كل إجابة زر «عرض المصدر» للانتقال المباشر.\n' +
      '• يفهم أسئلتك بالعامية المصرية وبالفصحى وبالإنجليزية، ويتعامل مع الأخطاء الإملائية البسيطة.\n' +
      '• إذا لم يجد إجابة موثّقة داخل الموسوعة، يخبرك بصدق ويتيح لك إرسال سؤالك مباشرة لفريق الإعداد.\n' +
      '• لا يختلق نصاً شرعياً أبداً، ولا يُصدر فتوى شخصية، ولا يحلّ محل العالم أو الطبيب المختص.',
    bodyEn:
      'Ask Al-Zahid searches exclusively inside verified Quran, Sunnah, and published encyclopedia records—never fabricating quotes or issuing personal fatwas. It understands Egyptian colloquial Arabic, Modern Standard Arabic, and English, always links its sources, and lets you forward unanswered questions to our editorial team.',
    tags: ['اسأل الزاهد', 'البحث الموثق', 'الأمانة العلمية', 'التوثيق'],
    sourceName: 'ميثاق «اسأل الزاهد» المعرفي — موسوعة الزاهد',
    sourceAuthor: 'فريق تطوير ومنهجية موسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 20. MY LIBRARY
  {
    id: 'foundation_mylibrary_guide',
    encyclopediaId: 'my-library',
    branchId: 'mylibrary-saved',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'كيف تنظّم رحلتك المعرفية وتذكيرات القراءة في «مكتبتي»؟',
    titleEn: 'Organizing Your Personal Study Journey & Reading Reminders in My Library',
    summaryAr:
      'استفد من حفظ الموسوعات والفروع وضبط حجم الخط والوضع الليلي والتذكيرات الشخصية المتزامنة مع حسابك.',
    summaryEn:
      'Bookmark encyclopedias, adjust comfortable reading typography, and sync study reminders across your devices.',
    bodyAr:
      'تمنحك «مكتبتي» مساحة هادئة لتنظيم قراءاتك اليومية:\n' +
      '• احفظ أي موسوعة أو قسم فرعي لتعود إليه بضغطة واحدة.\n' +
      '• أضف تذكيرات لوردك القرآني أو قراءاتك الأسبوعية مع تحديد الموعد.\n' +
      '• خصّص حجم الخط والوضع النهاري أو الليلي بما يريح عينيك؛ وعند تسجيل الدخول بحسابك تتزامن مكتبتك وتفضيلاتك تلقائياً عبر جميع أجهزتك.',
    bodyEn:
      'My Library keeps your favorite encyclopedias, branch bookmarks, study reminders, and Day/Night typography settings organized—saved locally for guests and synced securely when signed in.',
    tags: ['مكتبتي', 'تنظيم القراءة', 'التذكيرات', 'المفضلة'],
    sourceName: 'دليل الاستخدام الميسّر — موسوعة الزاهد',
    sourceAuthor: 'فريق تجربة القارئ بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 21. GLOBAL SEARCH
  {
    id: 'foundation_search_tips',
    encyclopediaId: 'global-search',
    branchId: 'search-directory',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'كيف تصل لأي معلومة في ثوانٍ عبر البحث الشامل الذكي؟',
    titleEn: 'Tips for Finding Verified Knowledge Quickly with Comprehensive Search',
    summaryAr:
      'يتعرّف البحث الشامل على العربية بدون تشكيل ويُعالج الهمزات والأخطاء الإملائية ويُصفّي النتائج حسب الموسوعة والطبقة المعرفية.',
    summaryEn:
      'Comprehensive Search handles diacritics, Arabic letter variants, typos, and encyclopedia/layer filters automatically.',
    bodyAr:
      'صُمم محرك البحث داخل موسوعة الزاهد خصيصاً للغة العربية والإنجليزية:\n' +
      '• اكتب بأي شكل دون قلق من الهمزات أو التاء المربوطة أو التشكيل (مثلاً: «قران» أو «القرآن»، «صلاه» أو «صلاة»).\n' +
      '• يدعم البحث الجذور العربية التقريبية وتصحيح الأخطاء الإملائية البسيطة مع اقتراح «هل تقصد...؟».\n' +
      '• يمكنك تصفية النتائج بحسب الموسوعة أو حسب نوع المعرفة (نص شرعي، تفسير، فقه، تلخيص، علوم إنسانية).',
    bodyEn:
      'Al-Zahid’s search engine normalizes Arabic diacritics and letter variants, supports approximate Arabic root matching and typo suggestions (“Did you mean?”), and filters cleanly by encyclopedia and knowledge layer.',
    tags: ['البحث الشامل', 'البحث العربي', 'دليل الاستخدام'],
    sourceName: 'دليل البحث المعرفي — موسوعة الزاهد',
    sourceAuthor: 'فريق تجربة القارئ بموسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 22. AUTHENTIC HADITH QUDSI (BEFORE PROPHETIC SUNNAH)
  {
    id: 'foundation_hadith_qudsi_sahihayn',
    encyclopediaId: 'hadith',
    branchId: 'qudsi',
    knowledgeLayer: 'scripture',
    titleAr: 'موسوعة الأحاديث القدسية الصحيحة من الصحيحين',
    titleEn: 'Authentic Hadith Qudsi from Sahih al-Bukhari & Sahih Muslim',
    summaryAr:
      'الأحاديث القدسية الصحيحة — كلام الله عز وجل المروي على لسان رسوله ﷺ في صحيح البخاري وصحيح مسلم مع الشرح والاستماع الصوتي.',
    summaryEn:
      'Strictly authenticated Hadith Qudsi from Sahih al-Bukhari & Sahih Muslim with commentary and narration.',
    bodyAr:
      'تجمع هذه الموسوعة الأحاديث القدسية الصحيحة التي يرويها النبي ﷺ عن ربه عز وجل، منتقاة حصرياً من صحيحي البخاري ومسلم دون أي روايات ضعيفة أو موضوعة؛ وتشمل أبواب الرحمة والمغفرة، والتوحيد والإخلاص، والقرب والذكر، وتحريم الظلم والبر، مع شرح ميسّر وقراءة صوتية بشرية وبطاقات للمشاركة.',
    bodyEn:
      'Presents strictly authenticated Sacred Hadiths from Sahih al-Bukhari and Sahih Muslim across mercy, sincerity, remembrance, and justice with accessible commentary and human narration.',
    tags: ['الأحاديث القدسية', 'صحيح البخاري', 'صحيح مسلم', 'الحديث الشريف'],
    sourceName: 'صحيح البخاري وصحيح مسلم — التحقيق الأزهري المعتمد',
    sourceAuthor: 'الإمام البخاري والإمام مسلم',
    hadithGrade: 'sahih',
    rightsStatus: 'public_domain',
    status: 'published',
  },

  // 23. COMPREHENSIVE VERIFIED DUAS VOLUMES
  {
    id: 'foundation_comprehensive_verified_duas',
    encyclopediaId: 'adhkar',
    branchId: 'duas',
    knowledgeLayer: 'scripture',
    titleAr: 'مجلدات الدعاء المستجاب — من القرآن والسنة الصحيحة فقط',
    titleEn: 'Comprehensive Authentic Duas Volumes (Quran & Sahih Sunnah)',
    summaryAr:
      '٧ مجلدات شاملة لأدعية القرآن وجوامع الدعاء النبوي والرزق والشفاء وتفريج الكرب والوالدين والصلاة الصحيحة على النبي ﷺ بلا أي أدعية موضوعة.',
    summaryEn:
      'Seven verified volumes of Quranic & Sahih Sunnah supplications for relief, healing, provision, family, and Salawat—zero fabricated litanies.',
    bodyAr:
      'يضم قسم «الدعاء المستجاب» داخل حصن المسلم الأدعية الثابتة في القرآن الكريم والسنة الصحيحة فقط؛ حيث تُتلى الآيات القرآنية بصوت الشيخ محمد جبريل، وتُقرأ الأدعية النبوية بالصوت البشري المصري الأصيل، موزّعة على مجلدات الرزق، والشفاء، وتفريج الكرب، والوالدين والأبناء، وجوامع الدعاء، والصلاة الإبراهيمية.',
    bodyEn:
      'Curates 100% authentic Quranic and Prophetic supplications across 7 practical volumes with Sheikh Muhammad Jibril reciting Quranic verses.',
    tags: ['الدعاء المستجاب', 'أدعية القرآن', 'جوامع الدعاء', 'الرزق', 'الشفاء'],
    sourceName: 'القرآن الكريم والصحيحان وحصن المسلم الموثّق',
    sourceAuthor: 'التوثيق الشرعي — موسوعة الزاهد',
    rightsStatus: 'public_domain',
    status: 'published',
  },

  // 24. VERIFIED FATWAS & FASTING FIQH (DAR AL-IFTA & AL-AZHAR)
  {
    id: 'foundation_verified_fatwas_azhar',
    encyclopediaId: 'fiqh',
    branchId: 'fatwas',
    knowledgeLayer: 'fiqh_opinion',
    titleAr: 'باب الفتاوى والأحكام الموثّقة وفقه الصيام والاعتكاف',
    titleEn: 'Verified Fatwas & Fasting/I’tikaf Fiqh (Dar al-Ifta & Al-Azhar)',
    summaryAr:
      'إجابات شرعية معتمدة من دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى وكبار العلماء في العبادات والصيام والاعتكاف والمعاملات والأسرة والنوازل المعاصرة.',
    summaryEn:
      'Authenticated rulings from Dar al-Ifta al-Misriyyah, Al-Azhar Global Fatwa Center & Grand Scholars covering worship, fasting, transactions, family, and modern issues.',
    bodyAr:
      'يقدّم باب الفتاوى داخل موسوعة الفقه أحكاماً واضحة وميسّرة موثّقة من دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى الإلكترونية وكبار العلماء؛ بما في ذلك فقه الصيام والمفطرات الطبية والاعتكاف وزكاة الفطر والمسح على الجوربين والمعاملات المالية المعاصرة مع ذكر الدليل الشرعي والجهة الصادرة عنها.',
    bodyEn:
      'Provides authoritative Al-Azhar & Dar al-Ifta rulings with scriptural proofs across fasting, medical exemptions, I’tikaf, worship, family, and contemporary finance.',
    tags: ['الفتاوى', 'دار الإفتاء المصرية', 'مركز الأزهر للفتوى', 'فقه الصيام', 'الاعتكاف'],
    sourceName: 'دار الإفتاء المصرية ومركز الأزهر العالمي للفتوى الإلكترونية',
    sourceAuthor: 'هيئة كبار العلماء والأزهر الشريف',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 25. PROPHETIC LIFE & GHAZAWAT
  {
    id: 'foundation_seerah_ghazawat_conquests',
    encyclopediaId: 'seerah',
    branchId: 'ghazawat',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'حياة الرسول ﷺ كاملة والغزوات والفتوحات الموثّقة',
    titleEn: 'Complete Life of the Prophet ﷺ & Major Ghazawat',
    summaryAr:
      'تغطية مرتّبة لسيرة النبي ﷺ وغزوات بدر وأحد والخندق وصلح الحديبية وخيبر وفتح مكة وحنين وتبوك مع الدروس والعِبر العملية.',
    summaryEn:
      'Chronological coverage of the Prophet’s life and major Ghazawat from Badr and Uhud to Hudaybiyah, Conquest of Makkah, and Tabuk.',
    bodyAr:
      'يتصدّر باب حياة الرسول ﷺ والغزوات موسوعة السيرة النبوية، متناولاً السيرة منذ المولد والبعثة والهجرة ثم الغزوات الكبرى والفتوحات ببيان أسبابها ومجرياتها الصحيحة ودروسها في القيادة والرحمة والعدل والتخطيط حتى حجة الوداع.',
    bodyEn:
      'Leads the Seerah encyclopedia with verified narratives of the Prophetic milestones and major Ghazawat, highlighting mercy, consultation, and steadfastness.',
    tags: ['السيرة النبوية', 'غزوات الرسول', 'غزوة بدر', 'فتح مكة', 'الفتوحات'],
    sourceName: 'الرحيق المختوم وصحيح البخاري وصحيح مسلم وسيرة ابن هشام',
    sourceAuthor: 'التحقيق التاريخي — موسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 26. AL-SHAMA'IL AL-MUHAMMADIYYAH (IMAM AL-TIRMIDHI)
  {
    id: 'foundation_seerah_shamail_tirmidhi',
    encyclopediaId: 'seerah',
    branchId: 'shamail',
    knowledgeLayer: 'scripture',
    titleAr: 'الشمائل المحمدية — وصف الرسول ﷺ وأخلاقه وتعاملاته',
    titleEn: 'Al-Shama’il al-Muhammadiyyah — Character & Portrait of the Prophet ﷺ',
    summaryAr:
      'صفات النبي ﷺ الخَلقية والخُلقية وتعامله مع أهله وأصحابه والأطفال، موثّقة من «الشمائل المحمدية» للإمام الترمذي والصحيحين.',
    summaryEn:
      'Authenticated portrait of the Prophet’s appearance, humility, gentleness, and family manners from Imam al-Tirmidhi’s Al-Shama’il.',
    bodyAr:
      'يعرض هذا الباب الموثّق من كتاب «الشمائل المحمدية» للإمام الترمذي المعتمد في الأزهر الشريف وصف النبي ﷺ الشريف، وتواضعه، وتبسّمه، ورفقه بأهله وأصحابه، ورحمته بالصغير والكبير، مع الشواهد الصحيحة والاستماع الصوتي.',
    bodyEn:
      'Draws directly on Imam al-Tirmidhi’s Al-Shama’il al-Muhammadiyyah (taught at Al-Azhar) to present the noble appearance, mercy, and daily manners of the Messenger of Allah ﷺ.',
    tags: ['الشمائل المحمدية', 'الإمام الترمذي', 'أخلاق النبي', 'وصف الرسول'],
    sourceName: 'الشمائل المحمدية للإمام الترمذي وصحيح البخاري ومسلم',
    sourceAuthor: 'الإمام أبو عيسى الترمذي',
    rightsStatus: 'public_domain',
    status: 'published',
  },

  // 27. NOBLE COMPANIONS (SAHABAH)
  {
    id: 'foundation_seerah_sahabah_profiles',
    encyclopediaId: 'seerah',
    branchId: 'sahabah',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'سير الصحابة الكرام رضي الله عنهم',
    titleEn: 'Biographies of the Noble Companions (Sahabah)',
    summaryAr:
      'تراجم موثّقة لكبار الصحابة كخالد بن الوليد وبلال بن رباح وسلمان الفارسي وأبي عبيدة ومعاذ بن جبل وعبد الرحمن بن عوف وأنس بن مالك.',
    summaryEn:
      'Verified biographies of leading Companions including Khalid ibn al-Walid, Bilal, Salman al-Farisi, Abu Ubaidah, Muadh, and Abd al-Rahman ibn Awf.',
    bodyAr:
      'يقدّم قسم الصحابة الكرام بطاقات تعريفية تفتح كل منها سيرة مفصّلة وموثّقة مع القراءة الصوتية وأبرز المواقف والفضائل الثابتة في الصحيحين وكتب التراجم المعتمدة كالإصابة وسير أعلام النبلاء.',
    bodyEn:
      'Interactive biography cards opening full verified profiles of the Companions with audio narration, virtues, and classical scholarly sources.',
    tags: ['الصحابة الكرام', 'سير الصحابة', 'التاريخ الإسلامي'],
    sourceName: 'الإصابة لابن حجر وأسد الغابة وسير أعلام النبلاء',
    sourceAuthor: 'التحقيق التاريخي — موسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 28. RIGHTLY-GUIDED CALIPHS (KHULAFA)
  {
    id: 'foundation_seerah_khulafa_rashidun',
    encyclopediaId: 'seerah',
    branchId: 'khulafa',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'سير الخلفاء الراشدين رضي الله عنهم وعمر بن عبد العزيز',
    titleEn: 'The Rightly-Guided Caliphs & Umar ibn Abd al-Aziz',
    summaryAr:
      'سير أبي بكر الصديق وعمر بن الخطاب وعثمان بن عفان وعلي بن أبي طالب والخليفة العادل عمر بن عبد العزيز رضي الله عنهم.',
    summaryEn:
      'Verified biographies of Abu Bakr, Umar, Uthman, Ali, and the fifth rightly-guided ruler Umar ibn Abd al-Aziz.',
    bodyAr:
      'يتناول هذا الباب سيرة الخلفاء الراشدين الأربعة ومعهم الإمام العادل عمر بن عبد العزيز، مبرزاً معالم الشورى والعدل وجمع القرآن وخدمة الرعية والزهد في الدنيا وفق المصادر الموثّقة.',
    bodyEn:
      'Explores the leadership, justice, Quranic preservation, and humility of the four Rightly-Guided Caliphs alongside Umar ibn Abd al-Aziz.',
    tags: ['الخلفاء الراشدون', 'أبو بكر الصديق', 'عمر بن الخطاب', 'عثمان بن عفان', 'علي بن أبي طالب'],
    sourceName: 'البداية والنهاية وتاريخ الخلفاء والصحيحان',
    sourceAuthor: 'التحقيق التاريخي — موسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 29. ALL 11 MOTHERS OF THE BELIEVERS
  {
    id: 'foundation_seerah_mothers_of_believers',
    encyclopediaId: 'seerah',
    branchId: 'mothers',
    knowledgeLayer: 'editorial_summary',
    titleAr: 'سير أمهات المؤمنين رضي الله عنهن (١١ سيرة كاملة)',
    titleEn: 'All 11 Mothers of the Believers (Complete Verified Biographies)',
    summaryAr:
      'سير جميع أمهات المؤمنين من السيدة خديجة وسودة وعائشة وحفصة حتى أم سلمة وزينب وصفية وميمونة رضي الله عنهن أجمعين.',
    summaryEn:
      'Complete verified biographies of all eleven Mothers of the Believers highlighting their scholarship, wisdom, generosity, and devotion.',
    bodyAr:
      'يجمع هذا الباب السير الموثّقة لجميع أمهات المؤمنين الأحد عشر رضي الله عنهن، مع إبراز أدوارهن العظيمة في نصرة الدعوة ورواية السنة النبوية وتعليم الأمة والإنفاق والزهد، في واجهة هادئة تدعم القراءة الصوتية وبطاقات المشاركة.',
    bodyEn:
      'Presents all eleven Mothers of the Believers with verified historical accounts, narration support, and Studio shareable cards.',
    tags: ['أمهات المؤمنين', 'خديجة بنت خويلد', 'عائشة بنت أبي بكر', 'السيرة النبوية'],
    sourceName: 'الطبقات الكبرى وسير أعلام النبلاء وصحيح البخاري ومسلم',
    sourceAuthor: 'التحقيق التاريخي — موسوعة الزاهد',
    rightsStatus: 'owned',
    status: 'published',
  },

  // 30. AL-NAWAWI'S FORTY HADITH EXPLAINED
  {
    id: 'foundation_aqidah_nawawi_forty',
    encyclopediaId: 'aqidah',
    branchId: 'nawawi',
    knowledgeLayer: 'scripture',
    titleAr: 'الأربعون النووية مشروحة بالكامل — للإمام النووي',
    titleEn: 'Imam al-Nawawi’s Forty Hadith Explained',
    summaryAr:
      'الأحاديث الجوامع التي يدور عليها الإسلام من «الأربعين النووية» للإمام يحيى بن شرف النووي مع شرح ميسّر وقراءة صوتية وبطاقات للاستوديو.',
    summaryEn:
      'Core foundational narrations of Imam al-Nawawi’s Forty Hadith with clear Al-Azhar commentary, human narration, and shareable cards.',
    bodyAr:
      'تُعدّ «الأربعون النووية» المدخل الأبرز لفهم أصول العقيدة والإيمان والإحسان والأخلاق؛ وتُعرض هنا داخل قسم العقيدة إلى جانب أسماء الله الحسنى مع تخريج كل حديث وشرحه التطبيقي الميسّر.',
    bodyEn:
      'Houses Imam al-Nawawi’s timeless collection of Islam’s foundational hadiths inside the Aqidah section alongside the 99 Names of Allah.',
    tags: ['الأربعون النووية', 'الإمام النووي', 'العقيدة', 'جوامع الكلم'],
    sourceName: 'الأربعون النووية — الإمام يحيى بن شرف النووي',
    sourceAuthor: 'الإمام النووي رحمه الله',
    hadithGrade: 'sahih',
    rightsStatus: 'public_domain',
    status: 'published',
  },
];

export const FOUNDATIONAL_CONTENT_RECORDS: ContentEntryRecord[] = FOUNDATIONAL_ENTRY_SEEDS.map(
  (seed) => ({
    ...seed,
    authorId: 'zahed_foundation',
    authorEmail: 'editorial@al-zahid.org',
    authorName: 'هيئة التحرير العلمية — موسوعة الزاهد',
    reviewerName: 'اعتماد منهجي تأسيسي — موسوعة الزاهد',
    approvedAt: '2026-01-01T00:00:00.000Z',
    publishedAt: '2026-01-01T00:00:00.000Z',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  })
);
