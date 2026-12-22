import type { Language } from '../types/zahed';
import { CATALOG_STATS, toArabicDigits } from '../data/catalogStats';

const LIVE_ENC_EN = CATALOG_STATS.totalEncyclopedias;
const LIVE_BOOKS_EN = CATALOG_STATS.totalBooks;
const LIVE_CORE_EN = CATALOG_STATS.coreEncyclopedias;
const LIVE_SCHOLARS_EN = CATALOG_STATS.scholarEncyclopedias;
const LIVE_AZHAR_EN = CATALOG_STATS.azharYaqeenEncyclopedias;

const LIVE_ENC_AR = toArabicDigits(LIVE_ENC_EN);
const LIVE_BOOKS_AR = toArabicDigits(LIVE_BOOKS_EN);
const LIVE_CORE_AR = toArabicDigits(LIVE_CORE_EN);
const LIVE_SCHOLARS_AR = toArabicDigits(LIVE_SCHOLARS_EN);
const LIVE_AZHAR_AR = toArabicDigits(LIVE_AZHAR_EN);
const LIVE_HUMAN_EN = CATALOG_STATS.humanCoreCount;
const LIVE_HUMAN_AR = toArabicDigits(LIVE_HUMAN_EN);
const LIVE_TOOLS_EN = CATALOG_STATS.toolsCoreCount;
const LIVE_TOOLS_AR = toArabicDigits(LIVE_TOOLS_EN);

export interface UITranslations {
  brand: {
    name: string;
    englishName: string;
    subtitle: string;
    tagline: string;
    motto: string;
    mottoAttribution: string;
  };
  nav: {
    home: string;
    encyclopedias: string;
    methodology: string;
    search: string;
    myLibrary: string;
    openMenu: string;
    closeMenu: string;
    sidebarTitle: string;
    expandAll: string;
    collapseAll: string;
    expandSection: string;
    collapseSection: string;
    switchToOtherLang: string;
    switchToLight: string;
    switchToDark: string;
    lightMode: string;
    darkMode: string;
  };
  groups: {
    islamic: {
      title: string;
      description: string;
      countLabel: string;
    };
    human: {
      title: string;
      description: string;
      countLabel: string;
    };
    tools: {
      title: string;
      description: string;
      countLabel: string;
    };
  };
  home: {
    heroKicker: string;
    heroHeadline: string;
    heroLead: string;
    searchPlaceholder: string;
    searchButton: string;
    exploreEncyclopedias: string;
    readMethodology: string;
    gatewaysTitle: string;
    gatewaysSubtitle: string;
    viewAll21: string;
    branchesCount: string;
    enterEncyclopedia: string;
    integrityTitle: string;
    integritySubtitle: string;
    integrityCta: string;
    companionTitle: string;
    companionLead: string;
    companionCta: string;
    stageNoticeTitle: string;
    stageNoticeBody: string;
    stageNoticeItems: string[];
  };
  encyclopedia: {
    backToHome: string;
    saveEncyclopedia: string;
    savedInLibrary: string;
    saveBranch: string;
    savedBranch: string;
    whatYouWillFind: string;
    branchesHeading: string;
    branchesSubtitle: string;
    filterBranchesPlaceholder: string;
    noBranchesFound: string;
    clearFilter: string;
    focusTopicsLabel: string;
    requiredLayersLabel: string;
    registryTitle: string;
    registryBadge: string;
    registryEmptyBody: string;
    registrySchemaTitle: string;
    schemaFields: string[];
    relatedHeading: string;
    phaseLabel: string;
    stage1ReadyLabel: string;
    ageTracksTitle: string;
    ageTracksSubtitle: string;
    childSafetyCommitmentsTitle: string;
    childSafetyCommitments: string[];
  };
  layers: {
    scripture: { title: string; desc: string };
    tafsir_commentary: { title: string; desc: string };
    fiqh_opinion: { title: string; desc: string };
    editorial_summary: { title: string; desc: string };
    human_sciences: { title: string; desc: string };
  };
  reviewStates: {
    draft: string;
    in_review: string;
    approved: string;
    needs_update: string;
    suspended: string;
  };
  search: {
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    allGroups: string;
    resultsSummary: string;
    noResultsTitle: string;
    noResultsBody: string;
    suggestedQueriesLabel: string;
    suggestedQueries: string[];
    encyclopediaMatch: string;
    branchMatch: string;
    openPage: string;
    stageNote: string;
  };
  myLibrary: {
    title: string;
    subtitle: string;
    localStorageNoticeTitle: string;
    localStorageNoticeBody: string;
    savedEncyclopediasTitle: string;
    savedBranchesTitle: string;
    emptyEncyclopedias: string;
    emptyBranches: string;
    browseEncyclopedias: string;
    removeBookmark: string;
    readingPreferencesTitle: string;
    fontSizeLabel: string;
    fontNormal: string;
    fontLarge: string;
    themeLabel: string;
    languageLabel: string;
    privacyTitle: string;
    privacyBody: string;
    clearLocalData: string;
    confirmClearData: string;
    cancel: string;
    dataClearedMessage: string;
  };
  methodology: {
    title: string;
    subtitle: string;
    tabs: {
      layers: string;
      review: string;
      ethics: string;
      design: string;
    };
    layersHeading: string;
    layersIntro: string;
    reviewHeading: string;
    reviewIntro: string;
    reviewRolesHeading: string;
    reviewRoles: { role: string; scope: string }[];
    copyrightHeading: string;
    copyrightBody: string;
    ethicsHeading: string;
    ethicsIntro: string;
    ethicsCards: { title: string; body: string }[];
    designHeading: string;
    designIntro: string;
    designSwatchesTitle: string;
    designModesNote: string;
  };
  footer: {
    rightsNote: string;
    stageLabel: string;
    methodologyLink: string;
    designSystemLink: string;
    searchLink: string;
    libraryLink: string;
  };
}

export const TRANSLATIONS: Record<Language, UITranslations> = {
  ar: {
    brand: {
      name: 'الزاهد',
      englishName: 'Al-Zahid',
      subtitle: 'موسوعة المعرفة الإسلامية',
      tagline: 'اقرأ • تدبّر • تعلّم • شارك',
      motto: '«الزهد ليس فراغ اليد من الدنيا، ولكن فراغ القلب منها»',
      mottoAttribution: 'الفكرة المركزية لمنصة الزاهد',
    },
    nav: {
      home: 'الرئيسية',
      encyclopedias: 'الموسوعات',
      methodology: 'منهج التوثيق',
      search: 'البحث الشامل',
      myLibrary: 'مكتبتي',
      openMenu: 'فتح قائمة الموسوعات',
      closeMenu: 'إغلاق القائمة',
      sidebarTitle: 'دليل الموسوعات والأقسام',
      expandAll: 'فتح الكل',
      collapseAll: 'إغلاق الكل',
      expandSection: 'عرض الأقسام الفرعية',
      collapseSection: 'إخفاء الأقسام الفرعية',
      switchToOtherLang: 'English',
      switchToLight: 'التبديل إلى الوضع النهاري',
      switchToDark: 'التبديل إلى الوضع الليلي',
      lightMode: 'نهاري',
      darkMode: 'ليلي',
    },
    groups: {
      islamic: {
        title: 'موسوعة المعرفة الإسلامية',
        description: 'القرآن الكريم والسنة النبوية والتفسير والعقيدة والفقه والسيرة والأذكار والتلاوات والمكتبة الموثّقة.',
        countLabel: 'المعرفة الإسلامية',
      },
      human: {
        title: 'الموسوعة الإنسانية والتربوية',
        description: 'فهم النفس والعلاقات والمروءة ومكانة المرأة في الإسلام ومكانة الأم وبرّ الوالدين والأسرة والسفير والشباب وبراعم الزاهد.',
        countLabel: 'الإنسانية والتربوية',
      },
      tools: {
        title: 'الأدوات والتجارب المعرفية',
        description: 'استوديو البطاقات الموثّقة، مجتمع الحوار الآمن، رفيق الزاهد المعرفي، مكتبتي الشخصية، والبحث الشامل.',
        countLabel: 'الأدوات المعرفية',
      },
    },
    home: {
      heroKicker: 'موسوعة المعرفة الإسلامية الإنسانية',
      heroHeadline: 'معرفة إسلامية موثّقة، وخطاب إنساني رحيم يلامس الحياة',
      heroLead:
        'الزاهد عالم معرفي هادئ يساعدك على القرب من الله بالمحبة والرجاء والفهم، وربط العلم الشرعي الأصيل بالنفس والعلاقات والأسرة والعمل، بأمانة علمية تفصل النص عن الشرح والرأي.',
      searchPlaceholder: `ابحث في ${LIVE_ENC_AR} موسوعة و${LIVE_BOOKS_AR}+ كتاب وفروعها (مثل: التفسير، الأنبياء، فقه السنة، براعم)...`,
      searchButton: 'بحث',
      exploreEncyclopedias: 'تصفّح الموسوعات',
      readMethodology: 'منهج التوثيق والمراجعة',
      gatewaysTitle: 'بوابات الزاهد المعرفية',
      gatewaysSubtitle:
        'لكل موسوعة صفحة هبوط مستقلة تعرّف برسالتها وأقسامها وضوابطها العلمية قبل الانتقال إلى قوائم المواد الموثّقة.',
      viewAll21: `${LIVE_ENC_AR} موسوعة و${LIVE_BOOKS_AR}+ كتاب (${LIVE_CORE_AR} رئيسية + ${LIVE_SCHOLARS_AR} لكبار العلماء + ${LIVE_AZHAR_AR} أزهرية ويقينية)`,
      branchesCount: 'أقسام فرعية',
      enterEncyclopedia: 'استكشاف الموسوعة',
      integrityTitle: 'الأمانة العلمية والفصل المنهجي',
      integritySubtitle:
        'في الزاهد لا تُخلَط الآية بترجمة معناها، ولا يُعرَض الشرح البشري على أنه نص نبوي، ولا تُنسَب مقولة دون مصدر علمي معتمد.',
      integrityCta: 'استعراض مركز المصادر والمراجعة العلمية',
      companionTitle: 'رفيقي — إجابة موثّقة ومباشرة',
      companionLead:
        'يبحث لك مباشرة داخل القرآن الكريم والسنة النبوية وأدوات الزاهد والمواد الموثّقة، مع رابط المصدر لكل نتيجة دون إطالة.',
      companionCta: 'تحدّث مع رفيقي',
      stageNoticeTitle: 'ميثاق القراءة في موسوعة الزاهد',
      stageNoticeBody:
        'بُنيت موسوعة الزاهد لتكون بيتاً معرفياً هادئاً يجمع بين أصالة المراجع الإسلامية المعتمدة والخطاب الإنساني الرحيم الذي يلامس حياتك وأسرتك ويومك.',
      stageNoticeItems: [
        'كل نص منسوب لمصدره المعتمد مع فصل تام بين النص الشرعي والشرح والرأي.',
        'تجربة قراءة مريحة نهاراً وليلاً باللغتين العربية والإنجليزية وبحث ذكي شامل.',
        'مكتبة شخصية لحفظ الموسوعات والفروع والتذكيرات ومتابعة رحلتك المعرفية.',
      ],
    },
    encyclopedia: {
      backToHome: 'العودة إلى الرئيسية',
      saveEncyclopedia: 'حفظ في مكتبتي',
      savedInLibrary: 'محفوظة في مكتبتي',
      saveBranch: 'حفظ القسم',
      savedBranch: 'محفوظ',
      whatYouWillFind: 'ماذا ستجد في هذه الموسوعة؟',
      branchesHeading: 'الأقسام والفروع',
      branchesSubtitle: 'اختر أي قسم للاطلاع على نطاقه المعرفي وطبقات التوثيق المطلوبة فيه قبل إدراج المواد.',
      filterBranchesPlaceholder: 'تصفية أقسام هذه الموسوعة...',
      noBranchesFound: 'لا توجد أقسام مطابقة لعبارة البحث الحالية.',
      clearFilter: 'مسح التصفية',
      focusTopicsLabel: 'المحاور المخطط تغطيتها',
      requiredLayersLabel: 'طبقات الفصل المنهجي المطلوبة',
      registryTitle: 'المواد الموثّقة في هذه الموسوعة',
      registryBadge: 'قيد التحديث والإثراء المستمر',
      registryEmptyBody:
        'تُوثّق كل مادة قبل نشرها من المراجع المعتمدة، وتُرفق ببطاقة مصدر واضحة تضم:',
      registrySchemaTitle: 'معايير التوثيق لكل مادة',
      schemaFields: [
        'النص الأصلي وتوثيقه (السورة/الآية أو بيانات الحديث ودرجته)',
        'المصدر والكتاب والمؤلف والمحقق والطبعة',
        'التمييز الصريح بين النص والشرح والرأي الفقهي والتلخيص',
        'المرجع العلمي المعتمد وتوثيق التراجم والأقوال',
      ],
      relatedHeading: 'موسوعات ذات صلة',
      phaseLabel: 'موسوعة معرفية موثّقة',
      stage1ReadyLabel: 'خدمة تفاعلية متاحة الآن',
      ageTracksTitle: 'المسارات العمرية في براعم الزاهد',
      ageTracksSubtitle: 'محتوى متدرّج يراعي النضج النفسي والمعرفي لكل فئة عمرية دون تخويف أو أساليب إدمانية.',
      childSafetyCommitmentsTitle: 'ميثاق خصوصية وسلامة الطفل',
      childSafetyCommitments: [
        'تقليل جمع البيانات لأدنى حد ممكن وعدم مشاركتها مع أي طرف ثالث.',
        'منع الرسائل الخاصة أو أي تواصل غير مراقب بين الأطفال والغرباء تماماً.',
        'توفير وضع إشراف ولي الأمر لمراجعة المحتوى وتقارير التقدم والإبلاغ الفوري.',
        'خلو التجربة من المحفزات الإدمانية أو المكافآت المضللة أو المحتوى الصادم.',
      ],
    },
    layers: {
      scripture: {
        title: '١. النص الشرعي الأصلي',
        desc: 'آية قرآنية برسمها وتوثيق سورتها وآيتها، أو حديث نبوي براويه ومصدره ورقمه ودرجته ومصدر الحكم عليها.',
      },
      tafsir_commentary: {
        title: '٢. التفسير والشرح المنقول',
        desc: 'شرح مفسّر أو عالم محدّد باسم الكتاب والطبعة والمحقق، مع الفصل الكامل بين أقوال المفسرين وعدم دمجها.',
      },
      fiqh_opinion: {
        title: '٣. الرأي الفقهي والاجتهادي',
        desc: 'عرض المتفق عليه والخلاف المعتبر بإنصاف ونسبة كل قول لمذهبه أو قائله، دون إصدار فتاوى شخصية آلية.',
      },
      editorial_summary: {
        title: '٤. التحرير والتبسيط المعرفي',
        desc: 'الصياغة التمهيدية أو التلخيص التحريري الذي تعدّه منصة الزاهد لتقريب المعنى، مميّزاً بوضوح عن النص والشرح.',
      },
      human_sciences: {
        title: '٥. المعرفة النفسية والتربوية والعلمية',
        desc: 'مبادئ التربية وعلم النفس والتواصل الإنساني بمرجع مناسب، مع التمييز الصارم بين الإرشاد العام والعلاج المتخصص.',
      },
    },
    reviewStates: {
      draft: 'مسودة',
      in_review: 'قيد المراجعة',
      approved: 'معتمد',
      needs_update: 'يحتاج تحديثاً',
      suspended: 'موقوف',
    },
    search: {
      title: 'البحث الشامل',
      subtitle: `ابحث بالعربية أو الإنجليزية في فهرس ${LIVE_ENC_AR} موسوعة و${LIVE_BOOKS_AR}+ كتاب وأقسامها وفروعها ومحاورها، مع معالجة تلقائية لهمزات العربية وتاء التأنيث.`,
      inputPlaceholder: 'اكتب كلمة البحث (مثلاً: القرآن، القوامة، المرأة، القلق، الاستوديو)...',
      allGroups: 'جميع المجموعات',
      resultsSummary: 'نتيجة مطابقة',
      noResultsTitle: 'لم نجد تطابقاً لعبارة البحث',
      noResultsBody: 'جرّب كلمة أوسع أو تصفّح إحدى الموسوعات المقترحة أدناه.',
      suggestedQueriesLabel: 'اقتراحات بحث سريعة',
      suggestedQueries: ['القرآن', 'التفسير', 'القوامة', 'المرأة', 'الشباب', 'براعم', 'رفيق الزاهد', 'الاستوديو'],
      encyclopediaMatch: 'موسوعة',
      branchMatch: 'قسم فرعي',
      openPage: 'فتح الصفحة',
      stageNote: `ابحث في جميع الموسوعات الـ ${LIVE_ENC_AR} و${LIVE_BOOKS_AR}+ كتاباً وفروعها والمواد الموثّقة المنشورة مع مراعاة الهمزات والتشكيل والأخطاء الإملائية.`,
    },
    myLibrary: {
      title: 'مكتبتي ومساحتي الشخصية',
      subtitle: 'احفظ الموسوعات والأقسام التي تود الرجوع إليها، واضبط إعدادات القراءة والخصوصية بما يريحك.',
      localStorageNoticeTitle: 'حفظ خاص وآمن لمكتبتك',
      localStorageNoticeBody:
        'تُحفظ العلامات المرجعية وتفضيلات القراءة تلقائياً على جهازك للزوار، وتتزامن سحابياً عبر جميع أجهزتك فور تسجيل الدخول بحسابك.',
      savedEncyclopediasTitle: 'الموسوعات المحفوظة',
      savedBranchesTitle: 'الأقسام والفروع المحفوظة',
      emptyEncyclopedias: 'لم تحفظ أي موسوعة بعد. يمكنك حفظ أي موسوعة من صفحتها لتصل إليها بسرعة من هنا.',
      emptyBranches: 'لم تحفظ أي قسم فرعي بعد. افتح أي موسوعة واحفظ الفروع التي تهمك.',
      browseEncyclopedias: 'تصفّح الموسوعات',
      removeBookmark: 'إزالة',
      readingPreferencesTitle: 'إعدادات القراءة والمظهر',
      fontSizeLabel: 'حجم خط القراءة',
      fontNormal: 'قياسي مريح',
      fontLarge: 'كبير للقراءة المطوّلة',
      themeLabel: 'المظهر اللوني',
      languageLabel: 'لغة الواجهة',
      privacyTitle: 'الخصوصية والتحكم في بياناتك',
      privacyBody: 'بيانات مكتبتك محفوظة محلياً على جهازك فقط. يمكنك مسح جميع العلامات المرجعية المحلية في أي لحظة.',
      clearLocalData: 'مسح المحفوظات المحلية',
      confirmClearData: 'تأكيد المسح النهائي',
      cancel: 'إلغاء',
      dataClearedMessage: 'تم مسح جميع المحفوظات المحلية بنجاح.',
    },
    methodology: {
      title: 'مركز المصادر والمراجعة العلمية ومنهج الزاهد',
      subtitle: 'القواعد العلمية والتربوية والحقوقية ونظام التصميم التي تحكم كل كلمة تُنشر داخل منصة الزاهد.',
      tabs: {
        layers: 'طبقات التوثيق الخمس',
        review: 'المراجعة والحقوق',
        ethics: 'الخطاب والأخلاقيات',
        design: 'نظام التصميم والهوية',
      },
      layersHeading: 'الفصل الصارم بين طبقات المعرفة الخمس',
      layersIntro:
        'لا يجوز في الزاهد خلط النص الشرعي بالترجمة أو التفسير أو الرأي الفقهي أو الاجتهاد التربوي. كل طبقة لها موضعها المستقل وتوثيقها الظاهر:',
      reviewHeading: 'حالات المراجعة والاعتماد العلمي',
      reviewIntro:
        'تمر كل مادة بدورة مراجعة موثّقة وتظهر حالتها بوضوح، ولا يعتمد «رفيق الزاهد» أو «استوديو الزاهد» إلا على المواد التي بلغت حالة «معتمد».',
      reviewRolesHeading: 'أدوار الحوكمة والصلاحيات (المخطط تفعيلها في الخلفية)',
      reviewRoles: [
        { role: 'مدير النظام', scope: 'إدارة الإعدادات العليا والصلاحيات وسجل التدقيق (Audit Log).' },
        { role: 'مدير المحتوى', scope: 'تنظيم الموسوعات والأقسام ومسارات النشر ومتابعة جدول التحديث.' },
        { role: 'المراجع الشرعي', scope: 'التحقق من النصوص والدرجات والتخريج والأمانة الفقهية واعتماد المادة.' },
        { role: 'المحرر المعرفي', scope: 'إعداد المسودات والملخصات التربوية وربطها بمصادرها الأولية.' },
        { role: 'المراجع اللغوي', scope: 'مراجعة سلامة العربية والإنجليزية ودقة المصطلحات الشرعية.' },
        { role: 'المشرف المجتمعي', scope: 'حماية حوار مجتمع الزاهد ومعالجة البلاغات ومنع الانتحال والإساءة.' },
      ],
      copyrightHeading: 'سياسة حقوق النشر والمصادر الخاصة',
      copyrightBody:
        'وجود كتاب أو تفسير أو تلاوة على الإنترنت لا يعني السماح بإعادة نشرها أو ترجمتها. يُخطّط لإدراج تفسير الشيخ محمد متولي الشعراوي عند توافر نسخة موثوقة وتصريح حقوق مناسب، كما لن يُدرج كتاب «الدر النظيم» قبل تحديد نسخته ومؤلفه وطبعته بدقة من مالك المشروع.',
      ethicsHeading: 'ميثاق الخطاب الإنساني وعلم النفس والتربية',
      ethicsIntro: 'الزاهد رفيق معرفة وأخ أكبر، لا واعظ متعالٍ ولا منصة تخويف أو وصم.',
      ethicsCards: [
        {
          title: 'خطاب الشباب والمروءة',
          body: 'نبدأ من الموقف والسؤال الواقعي، ونستثمر القصص والحوار والأسئلة التأملية ليكتشف الشاب معاني القوة وضبط النفس والرحمة دون تلقين أو أحكام مسبقة.',
        },
        {
          title: 'المرأة وكرامتها والقوامة',
          body: 'للمرأة موسوعة مستقلة تحترم عقلها وتجربتها، وتُعالَج القوامة بمراجعة شرعية متخصصة تبيّن أنها رعاية وإنفاق وحسن معاشرة وليست قهراً أو امتلاكاً.',
        },
        {
          title: 'التمييز بين الإرشاد والعلاج النفسي',
          body: 'لا نُشخّص اضطرابات نفسية عبر محادثة أو اختبار مبسط، وفي الحالات الحساسة أو الخطرة نوجّه المستخدم بوضوح إلى مساعدة بشرية متخصصة.',
        },
        {
          title: 'حماية الأطفال في براعم الزاهد',
          body: 'أربع فئات عمرية آمنة بخصوصية عالية، دون رسائل خاصة مع الغرباء، مع إشراف ولي الأمر ومنع الأساليب الإدمانية.',
        },
      ],
      designHeading: 'نظام التصميم الموحد — الهوية البصرية الرسمية',
      designIntro:
        'لوحة ألوان واحدة تحكم جميع موسوعات الزاهد في الوضعين النهاري والليلي، مشتقة من الشعار الرسمي للزاهد، دون ألوان عشوائية أو قلب آلي يفسد التباين.',
      designSwatchesTitle: 'الألوان المرجعية المعتمدة',
      designModesNote: 'يمكنك اختبار التبديل بين الوضعين النهاري والليلي ولغتي العربية والإنجليزية من الشريط العلوي مع حفظ اختيارك تلقائياً.',
    },
    footer: {
      rightsNote: 'الزاهد — موسوعة المعرفة الإسلامية. معرفة شرعية وإنسانية موثّقة من مصادرها المعتمدة.',
      stageLabel: 'اقرأ • تدبّر • تعلّم • شارك',
      methodologyLink: 'منهج التوثيق',
      designSystemLink: 'نظام التصميم',
      searchLink: 'البحث الشامل',
      libraryLink: 'مكتبتي',
    },
  },
  en: {
    brand: {
      name: 'Al-Zahid',
      englishName: 'Al-Zahid',
      subtitle: 'The Islamic Knowledge Encyclopedia',
      tagline: 'Read • Reflect • Learn • Share',
      motto: '“Asceticism is not having empty hands of the world, but an empty heart of it.”',
      mottoAttribution: 'The Guiding Principle of Al-Zahid',
    },
    nav: {
      home: 'Home',
      encyclopedias: 'Encyclopedias',
      methodology: 'Methodology',
      search: 'Search',
      myLibrary: 'My Library',
      openMenu: 'Open encyclopedias directory',
      closeMenu: 'Close navigation drawer',
      sidebarTitle: 'Encyclopedias Directory',
      expandAll: 'Expand all',
      collapseAll: 'Collapse all',
      expandSection: 'Show sub-sections',
      collapseSection: 'Hide sub-sections',
      switchToOtherLang: 'العربية',
      switchToLight: 'Switch to Day Mode',
      switchToDark: 'Switch to Night Mode',
      lightMode: 'Day',
      darkMode: 'Night',
    },
    groups: {
      islamic: {
        title: 'Islamic Knowledge Encyclopedia',
        description: 'The Holy Quran, Tafsir, Prophetic Sunnah, Creed, Jurisprudence, Seerah, Supplications, Audio Recitations, and the General Library.',
        countLabel: 'Islamic Knowledge',
      },
      human: {
        title: 'Human & Educational Encyclopedia',
        description: 'Self-understanding, Relationships, Manhood & Chivalry, Status of Women in Islam, Status of Mothers & Filial Piety, Family Life, Ambassador, Youth, and Al-Zahid Buds.',
        countLabel: 'Human & Family',
      },
      tools: {
        title: 'Tools & Knowledge Spaces',
        description: 'Verified Design Studio, Safe Knowledge Community, Al-Zahid Knowledge Companion, Personal Library, and Comprehensive Search.',
        countLabel: 'Knowledge Tools',
      },
    },
    home: {
      heroKicker: 'The Islamic Knowledge Encyclopedia',
      heroHeadline: 'Verified Islamic scholarship paired with calm, compassionate human guidance',
      heroLead:
        'Al-Zahid is a thoughtful sanctuary of learning built to draw hearts closer to God through mercy, hope, and understanding—connecting authentic Islamic knowledge with inner life, relationships, family, and character.',
      searchPlaceholder: `Search across ${LIVE_ENC_EN} encyclopedias & ${LIVE_BOOKS_EN}+ books (e.g., Tafsir, Prophets, Fiqh, Buds)...`,
      searchButton: 'Search',
      exploreEncyclopedias: 'Explore Encyclopedias',
      readMethodology: 'Verification Methodology',
      gatewaysTitle: 'Knowledge Gateways',
      gatewaysSubtitle:
        'Every encyclopedia opens with an independent landing page introducing its mission, sections, and scholarly standards before listing verified entries.',
      viewAll21: `${LIVE_ENC_EN} Verified Encyclopedias & ${LIVE_BOOKS_EN}+ Books (${LIVE_CORE_EN} Core + ${LIVE_SCHOLARS_EN} Grand Scholars + ${LIVE_AZHAR_EN} Al-Azhar & Yaqeen)`,
      branchesCount: 'sections',
      enterEncyclopedia: 'Explore Encyclopedia',
      integrityTitle: 'Scholarly Integrity & Five-Layer Separation',
      integritySubtitle:
        'Al-Zahid never blends Quranic revelation with translation, never presents human commentary as prophetic text, and never attributes a claim without verifiable sourcing and review status.',
      integrityCta: 'Explore the Sources & Review Center',
      companionTitle: 'Rafiqi — Direct Verified Companion',
      companionLead:
        'Searches directly across the Holy Quran, Sunnah, Al-Zahid tools, and verified encyclopedia entries with direct source links—concise and honest.',
      companionCta: 'Open Rafiqi',
      stageNoticeTitle: 'Our Reader Promise at Al-Zahid',
      stageNoticeBody:
        'Al-Zahid is crafted as a serene home of learning uniting authentic classical Islamic scholarship with compassionate human guidance for daily life and family.',
      stageNoticeItems: [
        'Every entry is attributed to its recognized source, separating scripture from commentary and opinion.',
        'Comfortable Day & Night reading in Arabic and English with intelligent bilingual search.',
        'Your personal library to save encyclopedias, branches, and reading reminders across devices.',
      ],
    },
    encyclopedia: {
      backToHome: 'Back to Home',
      saveEncyclopedia: 'Save to My Library',
      savedInLibrary: 'Saved in My Library',
      saveBranch: 'Save section',
      savedBranch: 'Saved',
      whatYouWillFind: 'What You Will Find Here',
      branchesHeading: 'Sections & Branches',
      branchesSubtitle: 'Select any branch to inspect its thematic scope and required scholarly verification layers.',
      filterBranchesPlaceholder: 'Filter sections in this encyclopedia...',
      noBranchesFound: 'No sections match your current filter.',
      clearFilter: 'Clear filter',
      focusTopicsLabel: 'Core Topics Covered',
      requiredLayersLabel: 'Scholarly Verification Layers',
      registryTitle: 'Verified Entries in This Encyclopedia',
      registryBadge: 'Continuously Enriched',
      registryEmptyBody:
        'Every entry published here follows rigorous scholarly verification and is accompanied by a clear citation card:',
      registrySchemaTitle: 'Verification Standards Per Entry',
      schemaFields: [
        'Primary source text & citation (Surah/Ayah or Hadith narrator, collection, number & authenticated grade)',
        'Reference book, author, editor/verifier, and edition details',
        'Clear separation between scripture, scholarly commentary, juristic opinion, and editorial summary',
        'Recognized scholarly source attribution and accurate reference linking',
      ],
      relatedHeading: 'Related Encyclopedias',
      phaseLabel: 'Verified Knowledge Encyclopedia',
      stage1ReadyLabel: 'Interactive Experience',
      ageTracksTitle: 'Age-Tailored Learning Tracks',
      ageTracksSubtitle: 'Age-appropriate stories, values, and gentle reflection designed without fear or addictive hooks.',
      childSafetyCommitmentsTitle: 'Child Privacy & Guardian Oversight Charter',
      childSafetyCommitments: [
        'Strict data minimization with zero third-party tracking or commercial profiling.',
        'No private messaging or unsupervised contact between children and strangers.',
        'Dedicated guardian oversight for content review, age-tier selection, and reporting.',
        'Free from addictive engagement loops, manipulative points, or distressing imagery.',
      ],
    },
    layers: {
      scripture: {
        title: '1. Original Scriptural Text',
        desc: 'The Arabic Quranic verse with Surah and Ayah citation, or Prophetic Hadith with narrator, source book, chapter, number, grade, and grading authority.',
      },
      tafsir_commentary: {
        title: '2. Attributed Scholarly Commentary',
        desc: 'Exegesis or explanation attributed to a named scholar, book, edition, and verifier—kept distinct when comparing multiple exegetes.',
      },
      fiqh_opinion: {
        title: '3. Juristic Opinion & Legal Schools',
        desc: 'Clearly differentiates scholarly consensus from respected differences of opinion, attributing each view fairly without issuing automated personal fatwas.',
      },
      editorial_summary: {
        title: '4. Editorial Simplification',
        desc: 'Introductory framing and plain-language summaries authored by Al-Zahid editors, clearly marked as platform editorial guidance.',
      },
      human_sciences: {
        title: '5. Psychology, Education & Human Sciences',
        desc: 'Evidence-informed educational, psychological, and communication insights with proper attribution—distinct from clinical psychotherapy.',
      },
    },
    reviewStates: {
      draft: 'Draft',
      in_review: 'Under Review',
      approved: 'Approved',
      needs_update: 'Needs Update',
      suspended: 'Suspended',
    },
    search: {
      title: 'Comprehensive Search',
      subtitle: `Search in English or Arabic across all ${LIVE_ENC_EN} encyclopedias, ${LIVE_BOOKS_EN}+ books, structured sections, and thematic focus areas.`,
      inputPlaceholder: 'Search encyclopedias, branches, or topics (e.g., Quran, Qiwamah, Woman, Youth, Studio)...',
      allGroups: 'All Groups',
      resultsSummary: 'matching results',
      noResultsTitle: 'No matching entries found',
      noResultsBody: 'Try a broader keyword or select one of the suggested topics below.',
      suggestedQueriesLabel: 'Quick search suggestions',
      suggestedQueries: ['Quran', 'Tafsir', 'Qiwamah', 'Woman', 'Youth', 'Buds', 'Companion', 'Studio'],
      encyclopediaMatch: 'Encyclopedia',
      branchMatch: 'Section',
      openPage: 'Open',
      stageNote: `Search across all ${LIVE_ENC_EN} encyclopedias, ${LIVE_BOOKS_EN}+ books, branches, and published verified entries with Arabic normalization and typo tolerance.`,
    },
    myLibrary: {
      title: 'My Library & Personal Space',
      subtitle: 'Keep your saved encyclopedias and sections close at hand, and tailor your reading comfort and privacy preferences.',
      localStorageNoticeTitle: 'Private & Synced Personal Library',
      localStorageNoticeBody:
        'Your bookmarks and reading settings are saved automatically on this device for guests, and synced securely across all your devices whenever you sign in.',
      savedEncyclopediasTitle: 'Saved Encyclopedias',
      savedBranchesTitle: 'Saved Sections & Branches',
      emptyEncyclopedias: 'No saved encyclopedias yet. Use “Save to My Library” on any encyclopedia landing page.',
      emptyBranches: 'No saved sections yet. Open any encyclopedia to bookmark individual branches.',
      browseEncyclopedias: 'Browse Encyclopedias',
      removeBookmark: 'Remove',
      readingPreferencesTitle: 'Reading & Display Preferences',
      fontSizeLabel: 'Reading text size',
      fontNormal: 'Standard comfortable',
      fontLarge: 'Large for extended reading',
      themeLabel: 'Color theme',
      languageLabel: 'Interface language',
      privacyTitle: 'Privacy & Data Control',
      privacyBody: 'Your Stage 1 bookmarks stay exclusively on your device. You can erase all local library bookmarks at any time.',
      clearLocalData: 'Clear local bookmarks',
      confirmClearData: 'Confirm permanent clear',
      cancel: 'Cancel',
      dataClearedMessage: 'All local bookmarks have been cleared.',
    },
    methodology: {
      title: 'Sources, Scholarly Review & Editorial Charter',
      subtitle: 'The verification standards, ethical commitments, copyright discipline, and unified Design System governing Al-Zahid.',
      tabs: {
        layers: 'Five Knowledge Layers',
        review: 'Review & Licensing',
        ethics: 'Voice & Ethics',
        design: 'Design System',
      },
      layersHeading: 'Strict Separation of Five Knowledge Layers',
      layersIntro:
        'Al-Zahid never merges scriptural revelation with translation, human commentary, juristic opinion, or modern educational notes. Each layer occupies its own clearly labeled record:',
      reviewHeading: 'Scholarly Review Lifecycle',
      reviewIntro:
        'Every piece of knowledge progresses through transparent review states. Al-Zahid Companion and Al-Zahid Studio draw strictly from Approved entries.',
      reviewRolesHeading: 'Governance Roles (Backend-Enforced RBAC Architecture)',
      reviewRoles: [
        { role: 'System Administrator', scope: 'Platform security, role assignments, configuration, and immutable Audit Log oversight.' },
        { role: 'Content Manager', scope: 'Encyclopedia taxonomy, editorial calendar, and update scheduling.' },
        { role: 'Scholarly Reviewer', scope: 'Verifies primary texts, Hadith gradings, juristic attribution, and final approval.' },
        { role: 'Knowledge Editor', scope: 'Drafts accessible summaries and links every claim to verifiable citations.' },
        { role: 'Linguistic Reviewer', scope: 'Ensures natural, dignified Arabic and English expression and accurate Islamic terminology.' },
        { role: 'Community Moderator', scope: 'Safeguards respectful dialogue, handles reports, and prevents impersonation or spam.' },
      ],
      copyrightHeading: 'Copyright & Special Source Policy',
      copyrightBody:
        'Availability of a book, commentary, or recitation online never implies permission to republish or translate. Sheikh Muhammad Metwalli Al-Shaarawi’s Tafsir is planned only once a verified edition and proper licensing are confirmed. Similarly, no text titled “Al-Durr al-Nazim” will be added until the project owner confirms the exact edition, author, and publication details.',
      ethicsHeading: 'Human Voice, Psychology & Educational Ethics',
      ethicsIntro: 'Al-Zahid speaks as a calm, honest companion and elder sibling—never with intimidation, shaming, or condescending preaching.',
      ethicsCards: [
        {
          title: 'Youth & Noble Manhood',
          body: 'Begins from real questions and lived moments—using stories, dialogue, and reflective prompts so young people discover strength, self-restraint, and mercy for themselves.',
        },
        {
          title: 'Women’s Dignity & Qiwamah',
          body: 'An independent encyclopedia honoring women’s intellect, spirituality, and agency—paired with a scholar-reviewed Qiwamah dossier clarifying care and responsibility rather than domination.',
        },
        {
          title: 'Guidance vs. Clinical Therapy',
          body: 'Never diagnoses psychological conditions from chat or simple quizzes, and directs users facing sensitive or urgent distress to qualified human professionals and emergency care.',
        },
        {
          title: 'Child Safety in Al-Zahid Buds',
          body: 'Four age-calibrated tracks built around high privacy, guardian oversight, zero unsupervised stranger messaging, and zero addictive reward mechanics.',
        },
      ],
      designHeading: 'Unified Design System & Official Visual Identity',
      designIntro:
        'One disciplined palette derived directly from the official Al-Zahid emblem governs every encyclopedia across both Day and Night modes—ensuring visual unity and WCAG AA legibility.',
      designSwatchesTitle: 'Approved Brand Color Tokens',
      designModesNote: 'Use the top navigation controls to toggle Day/Night mode or Arabic (RTL)/English (LTR); your choices persist automatically.',
    },
    footer: {
      rightsNote: 'Al-Zahid — The Islamic Knowledge Encyclopedia. Authentic Islamic and human knowledge from verified scholarly sources.',
      stageLabel: 'Read • Reflect • Learn • Share',
      methodologyLink: 'Methodology',
      designSystemLink: 'Design System',
      searchLink: 'Search',
      libraryLink: 'My Library',
    },
  },
};
