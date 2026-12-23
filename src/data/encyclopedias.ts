import type { EncyclopediaDefinition } from '../types/zahed';

export const ENCYCLOPEDIAS: EncyclopediaDefinition[] = [
  // =========================================================================
  // GROUP 1: ISLAMIC KNOWLEDGE ENCYCLOPEDIAS (1–9)
  // =========================================================================
  {
    id: 'quran',
    order: 1,
    group: 'islamic',
    iconKey: 'book-open',
    title: { ar: 'القرآن الكريم', en: 'The Holy Quran' },
    shortTitle: { ar: 'القرآن الكريم', en: 'Holy Quran' },
    subtitle: {
      ar: 'تلاوة وتدبّر وبحث موثّق بالرسم العثماني مع فصل النص القرآني عن الترجمة والتفسير',
      en: 'Reflective reading, Surah exploration, and verified reference linking—keeping scripture distinct from translation and commentary',
    },
    mission: {
      ar: 'مساحة مهيبة ومريحة لقراءة كتاب الله وتدبّره والوقوف على مقاصد السور، مع حفظ موضع القراءة وربط كل آية بتفسيرها الموثّق وعرض ترجمة المعاني مستقلة تماماً عن النص القرآني.',
      en: 'A dignified sanctuary for reading and reflecting upon the Book of God, preserving reading progress, linking verses to attributed exegesis, and keeping meaning translations strictly separate from the Arabic text.',
    },
    whatYouWillFind: {
      ar: [
        'تصفح السور والأجزاء والانتقال السلس بين الآيات مع بيانات السورة المكية والمدنية.',
        'فصل كامل بين النص القرآني العربي وترجمة المعاني الإنجليزية الموثّقة.',
        'علامات مرجعية وحفظ تلقائي لموضع التوقف وإعدادات خط مريحة للقراءة الليلية والنهارية.',
        'الاستماع للتلاوات عند توافر مصادر صوتية مرخّصة ومعتمدة فقط.',
      ],
      en: [
        'Structured browsing by Surah and Ayah with Makki/Madani context and direct navigation.',
        'Strict visual and structural separation between the Arabic Quranic text and English meaning translations.',
        'Bookmarks, automatic reading-position memory, and restful Day/Night typography controls.',
        'Audio recitation playback exclusively from verified, properly licensed sources.',
      ],
    },
    branches: [
      {
        id: 'mushaf',
        title: { ar: 'المصحف الشريف والقراءة المباشرة', en: 'Holy Mushaf & Direct Reading' },
        summary: {
          ar: 'تلاوة مريحة بالرسم العثماني مع الاستماع، التفسير، العلامات المرجعية، والوضع الليلي.',
          en: 'Comfortable Uthmani script reading with verse audio, attributed Tafsir, bookmarks, and night mode.',
        },
        focusTopics: {
          ar: ['القراءة بالرسم العثماني', 'تفسير الآيات الموثّق', 'العلامات المرجعية', 'حفظ موضع التوقف'],
          en: ['Uthmani Mushaf script', 'Attributed verse Tafsir', 'Personal bookmarks', 'Auto-saved position'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'surah-index',
        title: { ar: 'فهرس السور الـ ١١٤ والبحث الفوري', en: '114 Surahs Directory & Quick Search' },
        summary: {
          ar: 'تصفح جميع سور القرآن الكريم الـ ١١٤ مصنّفة بالمكي والمدني وعدد الآيات مع فتح أي سورة فوراً.',
          en: 'Browse all 114 Surahs by Makki/Madani classification and verse counts with instant navigation.',
        },
        focusTopics: {
          ar: ['السور المكية والمدنية', 'عدد الآيات والترتيب', 'البحث السريع بالاسم أو الرقم'],
          en: ['Makki & Madani filter', 'Verse counts & order', 'Instant Surah jump'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'hifz',
        title: { ar: 'مدرّب الحفظ والتكرار والتسميع', en: 'Hifz Memorization & Voice Recitation Trainer' },
        summary: {
          ar: 'تسميع صوتي حي على صفحة فاضية مع فحص التشكيل، وتكرار الآيات، ومراجعة الورد اليومي بتركيز.',
          en: 'Live blank-page voice recitation with tashkeel checking, verse repetition loops, and daily review.',
        },
        focusTopics: {
          ar: ['التسميع الصوتي الحي', 'فحص التشكيل والحروف', 'تكرار الآيات والتثبيت'],
          en: ['Live voice recitation', 'Tashkeel & word audit', 'Verse repetition loops'],
        },
        requiredLayers: ['scripture'],
      },
      {
        id: 'thematic',
        title: { ar: 'الشجرة الموضوعية والتدبّر القرآني', en: 'Quranic Thematic Tree & Tadabbur' },
        summary: {
          ar: 'استكشاف موضوعات القرآن الكبرى كالتوحيد والرحمة والأسرة والأخلاق مرتبطةً بآياتها المباشرة.',
          en: 'Explore major Quranic themes—mercy, certainty, family, and ethics—linked directly to their verses.',
        },
        focusTopics: {
          ar: ['العقيدة واليقين', 'الأخلاق والرحمة', 'السكينة والطمأنينة', 'القصص القرآني'],
          en: ['Creed & certainty', 'Mercy & ethics', 'Inner serenity', 'Quranic narratives'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'khatmah',
        title: { ar: 'خطة ختم القرآن الذكية', en: 'Smart Quran Khatmah Planner' },
        summary: {
          ar: 'تنظيم وردك اليومي لختم القرآن الكريم في ٣٠ أو ٦٠ يوماً أو حسب وقتك مع تتبع الأجزاء.',
          en: 'Plan a personalized 30-day, 60-day, or custom Quran completion schedule with Juz tracking.',
        },
        focusTopics: {
          ar: ['جدول الأجزاء الثلاثين', 'الورد اليومي المنتظم', 'تتبع نسبة الختمة'],
          en: ['30-Juz tracker', 'Daily reading target', 'Completion progress'],
        },
        requiredLayers: ['scripture'],
      },
    ],
    relatedIds: ['tafsir', 'audio', 'adhkar'],
    targetPhase: 3,
  },
  {
    id: 'tafsir',
    order: 2,
    group: 'islamic',
    iconKey: 'scroll-text',
    title: { ar: 'التفسير وعلوم القرآن', en: 'Tafsir & Quranic Sciences' },
    shortTitle: { ar: 'التفسير وعلوم القرآن', en: 'Tafsir & Sciences' },
    subtitle: {
      ar: 'ربط الآيات بأقوال المفسرين الموثّقة مع المقارنة المنهجية وعلوم القرآن',
      en: 'Attributed Quranic exegesis, side-by-side exegetical comparison, and Quranic sciences',
    },
    mission: {
      ar: 'تقديم فهم أصيل وموثّق لكتاب الله عبر ربط كل آية أو مقطع بمصادر التفسير المعتمدة، مع عرض اسم المفسر والكتاب والطبعة وفصل الأقوال وعدم دمجها، وإتاحة المقارنة العلمية الواعية.',
      en: 'Deliver authentic, clearly attributed Quranic commentary linking verses to named scholars, books, and editions—keeping each exegete’s voice distinct and enabling thoughtful comparison.',
    },
    whatYouWillFind: {
      ar: [
        'ربط مباشر بين كل آية أو مجموعة آيات وشروح المفسرين المنسوبة لمصادرها الدقيقة.',
        'مقارنة منظمة بين مدارس التفسير (بالمأثور، اللغوي، المقاصدي، والتربوي).',
        'مقدمة واضحة لعلوم القرآن: أسباب النزول، المكي والمدني، المحكم والمتشابه، والبلاغة.',
        'تخصيص مسار مستقل لتفسير الشيخ محمد متولي الشعراوي فور التحقق من النسخة وحقوق الاستخدام.',
      ],
      en: [
        'Direct verse-to-commentary linking with scholar name, work title, verifier, and edition.',
        'Structured comparison across exegetical traditions without ever blending authors.',
        'Accessible introductions to Quranic sciences: occasions of revelation, linguistic nuance, and coherence.',
        'Dedicated architecture for Sheikh Muhammad Metwalli Al-Shaarawi’s commentary once licensing and verified text are secured.',
      ],
    },
    branches: [
      {
        id: 'tafsir-classical',
        title: { ar: 'أمهات كتب التفسير الموثّقة', en: 'Classical Attributed Exegesis' },
        summary: {
          ar: 'عرض نصوص التفاسير المعتمدة مفصولة بأسماء مؤلفيها وطبعاتها المحققة.',
          en: 'Classical Tafsir works presented with explicit author, edition, and source verification.',
        },
        focusTopics: {
          ar: ['التفسير بالمأثور', 'التفسير اللغوي والبياني', 'التفسير التحليلي', 'التوثيق بالطبعة والمحقق'],
          en: ['Narration-based Tafsir', 'Linguistic analysis', 'Analytical exegesis', 'Edition provenance'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'tafsir-shaarawi',
        title: { ar: 'خواطر الشيخ محمد متولي الشعراوي', en: 'Sheikh Muhammad Metwalli Al-Shaarawi’s Reflections' },
        summary: {
          ar: 'مسار مستقل لخواطر فضيلة الشيخ محمد متولي الشعراوي حول آيات القرآن الكريم، مرتباً حسب السور والآيات ومفصولاً بوضوح عن التفاسير الأخرى.',
          en: 'A dedicated track for Sheikh Muhammad Metwalli Al-Shaarawi’s verse reflections, organized by Surah and Ayah and distinctly labeled.',
        },
        focusTopics: {
          ar: ['الخواطر الإيمانية والبيانية', 'الربط الدقيق بالسور والآيات', 'تقريب معاني القرآن للقلوب'],
          en: ['Faith & rhetorical reflections', 'Surah and verse linkage', 'Accessible Quranic insights'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'tafsir-compare',
        title: { ar: 'مقارنة التفاسير', en: 'Comparative Tafsir View' },
        summary: {
          ar: 'استعراض أكثر من مفسر للآية نفسها جنباً إلى جنب مع بيان منهج كل مفسر وزاوية نظره.',
          en: 'Compare multiple exegetes on the same passage while highlighting each scholar’s methodology.',
        },
        focusTopics: {
          ar: ['فصل أقوال المفسرين', 'بيان منهج كل كتاب', 'الجمع والترجيح المنسوب لأهله'],
          en: ['Distinct scholar attributions', 'Methodology notes', 'Attributed scholarly synthesis'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'tafsir-sciences',
        title: { ar: 'علوم القرآن وأسباب النزول', en: 'Quranic Sciences & Contexts of Revelation' },
        summary: {
          ar: 'مدخل منهجي ميسّر لفهم الوحي وتاريخ الجمع وأسباب النزول الصحيحة وقواعد التفسير.',
          en: 'Structured foundations on revelation history, authenticated contexts of revelation, and principles of exegesis.',
        },
        focusTopics: {
          ar: ['أسباب النزول الصحيحة', 'جمع القرآن ورسمه', 'قواعد التفسير', 'الإعجاز البياني'],
          en: ['Authenticated occasions of revelation', 'Preservation & script', 'Rules of Tafsir', 'Rhetorical beauty'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'tafsir-lataif',
        title: { ar: 'لطائف وحقائق القرآن الكريم (سؤال وجواب)', en: 'Quranic Facts & Lataif (Q&A)' },
        summary: {
          ar: '٩٠ حقيقة ولطيفة قرآنية موثّقة من علوم القرآن: خصائص السور، السجدات، الأرقام الثابتة، وفضائل السور.',
          en: '90 verified Quranic facts: unique Surah traits, prostration verses, Mushaf structure, and Surah virtues.',
        },
        focusTopics: {
          ar: ['سورة النمل ذات البسملتين', 'سورة التوبة بلا بسملة', 'أطول وأقصر السور والآيات', 'السجدات والمكي والمدني'],
          en: ['Two Basmalas (An-Naml)', 'No Basmala (At-Tawbah)', 'Longest & shortest verses', '15 Sajdahs & revelation'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
    ],
    specialNotice: {
      type: 'licensing',
      title: { ar: 'ضابط حقوق النشر لتفسير الشيخ الشعراوي', en: 'Licensing Standard for Sheikh Al-Shaarawi’s Tafsir' },
      body: {
        ar: 'توفّر نسخة متداولة على الإنترنت لا يعني الإذن بإعادة النشر أو الترجمة. صُمّم هذا القسم لاحتضان خواطر الشيخ الشعراوي بشكل مميّز وموثّق فور تأكيد المصدر الموثوق وحقوق الاستخدام المناسبة.',
        en: 'Online availability does not grant republication or translation rights. This section’s architecture is prepared to host Sheikh Al-Shaarawi’s commentary distinctly as soon as an authoritative, properly licensed edition is confirmed.',
      },
    },
    relatedIds: ['quran', 'hadith', 'library'],
    targetPhase: 3,
  },
  {
    id: 'hadith',
    order: 3,
    group: 'islamic',
    iconKey: 'shield-check',
    title: { ar: 'الأحاديث القدسية والسنّة النبوية', en: 'Hadith Qudsi & Prophetic Sunnah' },
    shortTitle: { ar: 'الأحاديث القدسية والنبوية', en: 'Hadith Qudsi & Sunnah' },
    subtitle: {
      ar: 'الأحاديث القدسية الصحيحة من الصحيحين، ودواوين السنة النبوية التسعة بالتخريج ودرجة الحديث ومعجم الغريب',
      en: 'Authentic Hadith Qudsi & Nine Major Sunnah Collections with explicit grading and commentary',
    },
    mission: {
      ar: 'عرض الأحاديث القدسية الصحيحة وهدي النبي ﷺ بأمانة حديثية صارمة تبيّن نص الحديث، الراوي، المصدر، الكتاب والباب، الرقم، ودرجة الحديث ومصدر الحكم عليها، مع التصريح الفوري إذا كانت الدرجة غير متحققة.',
      en: 'Present Authentic Hadith Qudsi and the Prophetic tradition with rigorous authenticity—displaying narrator, collection, book, chapter, number, grade, and grading scholar.',
    },
    whatYouWillFind: {
      ar: [
        'موسوعة الأحاديث القدسية الصحيحة المنتقاة من صحيح البخاري وصحيح مسلم فقط مع الشرح والاستماع.',
        'بطاقة توثيق حديثية كاملة لكل رواية (الراوي، الكتاب، الباب، الرقم، الدرجة، والحاكم عليها).',
        'عدم عرض الحديث الضعيف أو الموضوع على أنه صحيح مطلقاً، وعدم تخمين الدرجة.',
        'ربط الحديث بشروحه المعتمدة ومعجم غريب الحديث وتخريج الروايات ذات الصلة.',
      ],
      en: [
        'Authentic Hadith Qudsi strictly verified from Sahih al-Bukhari & Sahih Muslim with narration.',
        'Complete Hadith provenance cards: narrator, collection, chapter, number, grade, and grading authority.',
        'Strict prohibition against presenting weak or fabricated reports as authentic—or guessing grades.',
        'Attributed classical commentaries and Gharib-al-Hadith vocabulary notes.',
      ],
    },
    branches: [
      {
        id: 'qudsi',
        title: { ar: 'الأحاديث القدسية الصحيحة', en: 'Authentic Hadith Qudsi' },
        summary: {
          ar: 'كلام الله عز وجل المروي على لسان رسوله ﷺ في صحيح البخاري وصحيح مسلم فقط مع الشرح والاستماع.',
          en: 'Sacred Words of Allah narrated by the Prophet ﷺ strictly from Sahih al-Bukhari & Sahih Muslim.',
        },
        focusTopics: {
          ar: ['الرحمة والمغفرة', 'التوحيد والإخلاص', 'القرب والذكر', 'تحريم الظلم والبر'],
          en: ['Mercy & forgiveness', 'Monotheism & sincerity', 'Nearness & Dhikr', 'Justice & kindness'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'bukhari',
        title: { ar: 'صحيح الإمام البخاري (٩٧ كتاباً)', en: 'Sahih al-Bukhari (97 Books)' },
        summary: {
          ar: 'الجامع المسند الصحيح المختصر كاملاً بجميع كتبه السبعة والتسعين وبأبوابه العربية المحققة والقراءة أوفلاين.',
          en: 'Complete Sahih al-Bukhari across all 97 authenticated books with offline caching and narration.',
        },
        focusTopics: {
          ar: ['بدء الوحي والإيمان', 'العلم والطهارة والصلاة', 'التفسير والمغازي', 'الرقاق والأدب والتوحيد'],
          en: ['Revelation & Faith', 'Knowledge & Worship', 'Tafsir & Seerah', 'Heart-softeners & Ethics'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'muslim',
        title: { ar: 'صحيح الإمام مسلم (٥٦ كتاباً)', en: 'Sahih Muslim (56 Books)' },
        summary: {
          ar: 'المسند الصحيح للإمام مسلم بن الحجاج كاملاً في ٥٦ كتاباً بأدق ترتيب موضوعي للأحاديث الصحيحة.',
          en: 'Complete Sahih Muslim across all 56 thematically ordered books with full verification.',
        },
        focusTopics: {
          ar: ['الإيمان والطهارة', 'الصلاة والزكاة والصيام', 'البر والصلة والآداب', 'الذكر والدعاء والزهد'],
          en: ['Faith & Purification', 'Prayer & Fasting', 'Kindness & Manners', 'Dhikr, Dua & Zuhd'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'tirmidhi',
        title: { ar: 'جامع الإمام الترمذي (٤٩ كتاباً)', en: 'Jami’ at-Tirmidhi (49 Books)' },
        summary: {
          ar: 'سنن وجامع الإمام الترمذي كاملاً في ٤٩ كتاباً شاملاً الفقه والزهد والبر والصلة والمناقب والتفسير.',
          en: 'Complete Jami’ at-Tirmidhi across all 49 books of jurisprudence, manners, asceticism, and Tafsir.',
        },
        focusTopics: {
          ar: ['أبواب الفقه والعبادات', 'البر والصلة والزهد', 'الدعوات والمناقب', 'تفسير القرآن'],
          en: ['Jurisprudence', 'Kindness & Zuhd', 'Supplications & Virtues', 'Quranic Tafsir'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'ibnmajah',
        title: { ar: 'سنن ابن ماجه (٣٧ كتاباً)', en: 'Sunan Ibn Majah (37 Books)' },
        summary: {
          ar: 'سنن الإمام ابن ماجه القزويني كاملاً في ٣٧ كتاباً شاملاً المقدمة في اتباع السنة والعبادات والتجارات والزهد.',
          en: 'Complete Sunan Ibn Majah across all 37 books from following the Sunnah to ethics and Zuhd.',
        },
        focusTopics: {
          ar: ['اتباع السنة', 'العبادات والمعاملات', 'التجارات والطب', 'الأدب والزهد'],
          en: ['Following the Sunnah', 'Worship & Trade', 'Manners & Medicine', 'Detachment (Zuhd)'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'nawawi',
        title: { ar: 'الأربعون النووية مشروحة (٤٢ حديثاً)', en: 'Al-Nawawi’s 40 Hadith Explained' },
        summary: {
          ar: 'جوامع الكلم وأصول الدين التي جمعها الإمام يحيى بن شرف النووي رحمه الله مشروحة وموثّقة مع القراءة الصوتية.',
          en: 'All 42 foundational Hadiths compiled by Imam al-Nawawi with full explanations and narration.',
        },
        focusTopics: {
          ar: ['الإخلاص والنية', 'أركان الإسلام والإيمان والإحسان', 'جوامع الأخلاق والزهد'],
          en: ['Sincerity & intention', 'Islam, Iman & Ihsan', 'Comprehensive ethics'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'riyad',
        title: { ar: 'رياض الصالحين للإمام النووي', en: 'Riyad as-Salihin (Imam al-Nawawi)' },
        summary: {
          ar: 'أبواب الإخلاص والتوبة والصبر واليقين والتوكل وحسن الخلق والرحمة وبر الوالدين والذكر من الصحيحين.',
          en: 'Structured chapters of Riyad as-Salihin on sincerity, patience, Tawakkul, character, and remembrance.',
        },
        focusTopics: {
          ar: ['الإخلاص والتوبة', 'الصبر واليقين والتوكل', 'حسن الخلق والرحمة', 'الزهد وذكر الله'],
          en: ['Sincerity & Repentance', 'Patience & Tawakkul', 'Good Character & Mercy', 'Zuhd & Dhikr'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'sunan-others',
        title: { ar: 'سنن أبي داود والنسائي وموطأ مالك', en: 'Abu Dawud, Nasa’i & Muwatta Malik' },
        summary: {
          ar: 'بقية الدواوين الكبرى: سنن أبي داود (٤٣ كتاباً)، وسنن النسائي (٥١ كتاباً)، وموطأ الإمام مالك (٦١ كتاباً).',
          en: 'Sunan Abi Dawud (43 books), Sunan an-Nasa’i (51 books), and Muwatta Imam Malik (61 books).',
        },
        focusTopics: {
          ar: ['سنن أبي داود', 'سنن النسائي', 'موطأ الإمام مالك', 'التخريج والحكم'],
          en: ['Sunan Abi Dawud', 'Sunan an-Nasa’i', 'Muwatta Malik', 'Grading & references'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'hadith-ethics',
        title: { ar: 'حديث اليوم والأحاديث الجامعة في الأخلاق', en: 'Daily Hadith & Prophetic Character' },
        summary: {
          ar: 'حديث اليوم المتجدد وباقة موضوعية موثّقة في الرحمة والرفق والصدق وحسن الخلق وبرّ الوالدين والإنصاف.',
          en: 'Daily Hadith plus authenticated thematic gems on mercy, gentleness, honesty, and character.',
        },
        focusTopics: {
          ar: ['حديث اليوم', 'الرحمة والرفق', 'أخلاق المعاملة', 'صفاء القلب'],
          en: ['Daily Hadith', 'Mercy & gentleness', 'Interpersonal ethics', 'Purity of heart'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'hadith-sciences',
        title: { ar: 'مصطلح الحديث ومناهج الأئمة', en: 'Hadith Sciences & Methodologies' },
        summary: {
          ar: 'تعريف مبسّط بالإسناد والمتن ومراتب القبول (الصحيح والحسن والضعيف والموضوع) ومناهج البخاري ومسلم والسنن.',
          en: 'Accessible guide to Isnad preservation, authenticity grades, and the methodologies of the Six Imams.',
        },
        focusTopics: {
          ar: ['الإسناد والمتن', 'مراتب القبول والرد', 'منهج البخاري ومسلم', 'مناهج السنن الأربعة والموطأ'],
          en: ['Isnad & Matn', 'Grading criteria', 'Bukhari & Muslim method', 'Four Sunan & Muwatta'],
        },
        requiredLayers: ['tafsir_commentary', 'editorial_summary'],
      },
    ],
    specialNotice: {
      type: 'scholarly',
      title: { ar: 'قاعدة عدم التخمين في درجات الأحاديث', en: 'Zero-Guessing Authenticity Rule' },
      body: {
        ar: 'لا يُنشر أي حديث في الزاهد بدرجة مخمّنة. إذا لم تتوفر درجة موثّقة من مصدر حديثي معتبر يُصرَّح بذلك بوضوح، وتُفصل شروح العلماء تماماً عن اللفظ النبوي.',
        en: 'No narration on Al-Zahid is ever assigned a guessed grade. Whenever an authoritative grading citation is absent, it is disclosed explicitly, and human commentary is strictly separated from prophetic wording.',
      },
    },
    relatedIds: ['seerah', 'fiqh', 'adhkar'],
    targetPhase: 3,
  },
  {
    id: 'aqidah',
    order: 4,
    group: 'islamic',
    iconKey: 'compass',
    title: { ar: 'العقيدة وعلوم الدين', en: 'Creed & Islamic Sciences' },
    shortTitle: { ar: 'العقيدة وعلوم الدين', en: 'Creed & Theology' },
    subtitle: {
      ar: 'بناء الإيمان ومحبة الله ومعرفة أسمائه وصفاته بتدرّج يطمئن به القلب والعقل',
      en: 'Faith, love of God, and foundational Islamic theology presented with clarity, depth, and warmth',
    },
    mission: {
      ar: 'تقديم أصول الإيمان ومعرفة الله بروح المحبة والرجاء والتعظيم والأنس بالله، مع تدرّج معرفي يحترم العقل ويجيب عن التساؤلات العميقة بالأدلة الموثّقة دون جدل قاسٍ أو إقصاء.',
      en: 'Illuminate the foundations of faith and knowing God through love, hope, reverence, and serenity—addressing deep questions with sound evidence rather than harsh polemics.',
    },
    whatYouWillFind: {
      ar: [
        'أركان الإيمان الستة كاملة غير مختصرة بالآيات القرآنية والأحاديث الصحيحة والبراهين العقلية.',
        'متون ومراجع العقيدة الوسطية الأزهرية: العقيدة الطحاوية، جوهرة التوحيد وحاشية الباجوري، قواعد العقائد للغزالي، وعقيدة المسلم والوسطية.',
        'فقه القدر والابتلاء والمحبة والأنس بالله وضوابط الوسطية ورفض التكفير.',
        'أسماء الله الحسنى الـ ٩٩ مشروحة بالصوت الموحد وتلاوة الشيخ محمد جبريل.',
      ],
      en: [
        'All Six Pillars of Iman in depth with verbatim Quranic verses, Sahih Hadiths, and rational proofs.',
        'Al-Azhar moderate creed classics: Al-Tahawiyyah, Jawharat al-Tawhid & Al-Bajuri, Al-Ghazali, Shaltout, and Grand Imam Al-Tayeb.',
        'Wisdom of trials, harmony of Divine decree and free will, intimacy with Allah, and firm rejection of extremism.',
        'The 99 Beautiful Names of Allah with unified audio and Sheikh Jibril recitation.',
      ],
    },
    branches: [
      {
        id: 'aqidah-pillars',
        title: { ar: 'أركان الإيمان الستة الكاملة', en: 'The Six Pillars of Faith (Complete)' },
        summary: {
          ar: 'عرض منهجي كامل للإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره بثلاث طبقات علمية.',
          en: 'Complete structured exposition of belief in Allah, Angels, Scriptures, Messengers, the Last Day, and Divine Decree.',
        },
        focusTopics: {
          ar: ['التوحيد والفطرة', 'الملائكة والكتب السماوية', 'النبوة والعصمة', 'اليوم الآخر ومراتب القدر'],
          en: ['Monotheism & Fitrah', 'Angels & Scriptures', 'Prophethood', 'Hereafter & Qadar'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'aqidah-texts',
        title: { ar: 'متون العقيدة الوسطية الأزهرية', en: 'Al-Azhar Moderate Creed Texts' },
        summary: {
          ar: 'العقيدة الطحاوية، وجوهرة التوحيد وحاشية الباجوري، وقواعد العقائد للغزالي، وعقيدة المسلم، ووسطية الأزهر الشريف.',
          en: 'Al-Tahawiyyah, Jawharat al-Tawhid & Al-Bajuri, Imam al-Ghazali, Shaltout, and Al-Azhar balanced methodology.',
        },
        focusTopics: {
          ar: ['العقيدة الطحاوية', 'جوهرة التوحيد والباجوري', 'حجة الإسلام الغزالي', 'الوسطية ووثيقة الأزهر'],
          en: ['Al-Tahawiyyah', 'Jawharat al-Tawhid', 'Imam al-Ghazali', 'Al-Azhar Moderation'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'aqidah-questions',
        title: { ar: 'القدر والابتلاء والأنس بالله', en: 'Destiny, Trials & Intimacy with Allah' },
        summary: {
          ar: 'حكمة الابتلاء، والتوفيق بين القدر وحرية الاختيار، والمحبة والأنس بالله، وضوابط الوسطية ورفض التكفير.',
          en: 'Wisdom of hardship, Qadar and human responsibility, love and intimacy with Allah, and rejecting takfir.',
        },
        focusTopics: {
          ar: ['حكمة الابتلاء', 'القدر وحرية الاختيار', 'المحبة والأنس بالله', 'ضوابط الوسطية ورفض التكفير'],
          en: ['Wisdom of trials', 'Qadar & free will', 'Love & nearness', 'Rejecting extremism'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'aqidah-asma',
        title: { ar: 'موسوعة أسماء الله الحسنى الـ ٩٩ الموسّعة', en: 'Expanded 99 Beautiful Names of Allah' },
        summary: {
          ar: 'البيان اللغوي والإيماني للأسماء الـ ٩٩، أثر كل اسم في القلب ومحبة الله، وقفة التدبّر اليومية، حظّ العبد، مقترنات الأسماء الـ ١٠، القواعد الست، والاسم الأعظم بالتلاوة والتفسير والتصدير HD/PDF.',
          en: 'All 99 Names with linguistic & spiritual depth, Heart Impact & Love of Allah, daily contemplation step, 10 Quranic pairings, 6 golden rules, Greatest Name, Tafsir, Sheikh Jibril audio, and HD/PDF export.',
        },
        focusTopics: {
          ar: ['أثر الأسماء في محبة الله', 'مقترنات الأسماء في القرآن', 'القواعد الست والاسم الأعظم', 'مسار الحفظ والاختبار'],
          en: ['Heart Impact & Love of Allah', 'Quranic Name Pairings', '6 Golden Rules & Greatest Name', 'Hifz Track & Quiz'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
    ],
    relatedIds: ['quran', 'fiqh', 'yaqeen', 'library'],
    targetPhase: 3,
  },
  {
    id: 'fiqh',
    order: 5,
    group: 'islamic',
    iconKey: 'scale',
    title: { ar: 'الفقه والشريعة', en: 'Fiqh & Shariah' },
    shortTitle: { ar: 'الفقه والشريعة', en: 'Fiqh & Shariah' },
    subtitle: {
      ar: 'فقه المسلم في يومه وليلته، أحكام الطهارة والاغتسال والصلاة، فقه الجنائز، الأسرة والمعاملات، الفتاوى المعتمدة وفقه السنّة',
      en: 'Daily Muslim Fiqh, purification & Ghusl, Funeral Fiqh, family & halal trade, verified Fatwas, Fiqh al-Sunnah & calculators',
    },
    mission: {
      ar: 'تيسير فهم فقه المسلم اليومي والفتاوى والأحكام الموثّقة وأبواب الطهارة والاغتسال والصلاة والجنائز والأسرة والمعاملات بإنصاف علمي ينسب الأقوال لمصادرها، ويحيل المسائل الشخصية الخاصة إلى دار الإفتاء ولجان الفتوى بالأزهر.',
      en: 'Make daily Muslim jurisprudence and verified rulings accessible and fair—covering purification, Ghusl, prayer, funerals, family, and trade while referring complex personal cases to qualified scholars.',
    },
    whatYouWillFind: {
      ar: [
        'فقه المسلم في يومه وليلته: من الفجر للنوم، الطهارة والوضوء، أحكام الاغتسال الكامل والمجزئ، التيمّم، الصلاة وسجود السهو، وسنن الفطرة.',
        'فقه الجنائز كاملاً: عيادة المريض، تغسيل الميت وتكفينه خطوة بخطوة، صلاة الجنازة بالتكبيرات الأربع، الدفن والتعزية والصدقة الجارية.',
        'فقه الأسرة والمعاملات والعبادات الكبرى: الزواج وحقوق الزوجين، البيع الحلال والديون، الزكاة ومصارفها، الصيام والاعتكاف.',
        'باب الفتاوى الموثّقة من دار الإفتاء والأزهر، وفقه السنّة الكاملة، وحاسبات الزكاة والمواريث ودليل الحج والمسافر.',
      ],
      en: [
        'Daily Muslim Fiqh: day & night rhythm, Wudu, complete & sufficient Ghusl, Tayammum, prayer & Sujud al-Sahw, and Fitrah manners.',
        'Complete Funeral Fiqh: visiting the sick, washing & shrouding step by step, 4-Takbir Janazah prayer, burial & ongoing charity.',
        'Family, Halal Trade & Worship: marriage rights, ethical trade & debts, Zakah & Nisab, and Fasting & I’tikaf.',
        'Verified Fatwas from Dar al-Ifta & Al-Azhar, complete Fiqh al-Sunnah, Zakah/Inheritance calculators, Hajj & Traveler guides.',
      ],
    },
    branches: [
      {
        id: 'fiqh-daily',
        title: { ar: 'فقه المسلم في يومه وليلته', en: 'Daily Muslim Fiqh (Day & Night)' },
        summary: {
          ar: 'يوم المسلم من الفجر إلى النوم، الطهارة والوضوء، أحكام الاغتسال، التيمم، الصلاة وسجود السهو، وسنن الفطرة.',
          en: 'Daily schedule, Wudu, complete & sufficient Ghusl, Tayammum, prayer & Sujud al-Sahw, and Fitrah manners.',
        },
        focusTopics: {
          ar: ['يوم المسلم', 'الوضوء والمسح', 'أحكام الاغتسال', 'التيمم وسجود السهو'],
          en: ['Daily routine', 'Wudu & wiping', 'Complete Ghusl', 'Tayammum & Salah'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'fiqh-janazah',
        title: { ar: 'فقه الجنائز وأحكام الموتى', en: 'Funeral Fiqh (Janazah & Condolences)' },
        summary: {
          ar: 'عيادة المريض وتلقين المحتضر، تغسيل الميت وتكفينه خطوة بخطوة، صلاة الجنازة بالتكبيرات الأربع، والدفن والتعزية.',
          en: 'Visiting the sick, washing & shrouding, 4-Takbir Janazah prayer, burial, condolences & ongoing charity.',
        },
        focusTopics: {
          ar: ['تغسيل الميت وتكفينه', 'صلاة الجنازة بالتكبيرات الأربع', 'الدفن والتعزية', 'ما ينفع الميت'],
          en: ['Washing & shrouding', '4-Takbir Janazah prayer', 'Burial & solace', 'Ongoing charity'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'fiqh-transactions',
        title: { ar: 'فقه المعاملات المالية المعاصرة', en: 'Contemporary Financial Fiqh' },
        summary: {
          ar: 'أحكام البنوك والشهادات، التقسيط والمرابحة، التجارة الإلكترونية، البطاقات والمحافظ، الأسهم والكريبتو، الذهب، الشراكات، والتأمين والجمعية وزكاة المال المعاصرة.',
          en: 'Banking & certificates, installments & Murabaha, e-commerce, cards & wallets, stocks & crypto, gold, partnerships, insurance & modern Zakah.',
        },
        focusTopics: {
          ar: ['البنوك والشهادات', 'التقسيط والمرابحة', 'التجارة الإلكترونية', 'الأسهم والذهب والزكاة'],
          en: ['Banking & finance', 'Murabaha & installments', 'E-commerce', 'Stocks, gold & Zakah'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'fiqh-medical',
        title: { ar: 'الفقه الطبي المعاصر وفقه المريض', en: 'Contemporary Medical & Patient Fiqh' },
        summary: {
          ar: 'طهارة وصلاة المريض والجبيرة، الصيام والمفطرات الطبية والغسيل الكلوي، التداوي واللقاحات، التبرع بالدم وزراعة الأعضاء، الجراحات التجميلية، الطب النفسي، الحمل والحقن المجهري، وموت الدماغ.',
          en: 'Patient purification & prayer, medical fasting rulings & dialysis, medicines & vaccines, blood & organ donation, cosmetic surgery, psychiatry, pregnancy & IVF, and end-of-life care.',
        },
        focusTopics: {
          ar: ['صلاة المريض والمفطرات', 'زراعة الأعضاء والتبرع بالدم', 'الطب النفسي والوسواس', 'الحقن المجهري وموت الدماغ'],
          en: ['Patient prayer & fasting', 'Blood & organ donation', 'Psychiatry & mental health', 'IVF & end-of-life'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'fiqh-family',
        title: { ar: 'فقه الأسرة والمعاملات والعبادات الكبرى', en: 'Family, Halal Trade & Major Worship' },
        summary: {
          ar: 'أحكام الزواج وحقوق الزوجين، البيع والشراء الحلال والديون، فقه الزكاة ومصارفها، والصيام والاعتكاف.',
          en: 'Marriage rights, ethical trade & debts, Zakah & recipients, and Fasting & I’tikaf.',
        },
        focusTopics: {
          ar: ['الزواج وحقوق الزوجين', 'الكسب الحلال والديون', 'الزكاة ومصارفها', 'الصيام وزكاة الفطر'],
          en: ['Marriage & home', 'Halal trade', 'Zakah rules', 'Fasting & I’tikaf'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'fatwas',
        title: { ar: 'الفتاوى والأحكام الموثّقة (دار الإفتاء والأزهر والمجامع)', en: 'Verified Fatwas (Dar al-Ifta, Al-Azhar & Councils)' },
        summary: {
          ar: 'فتاوى معتمدة من دار الإفتاء المصرية ومركز الأزهر للفتوى ومجمع الفقه الإسلامي الدولي وفقه المغتربين في العبادات والصيام والمعاملات والفقه الطبي والأسرة.',
          en: 'Verified rulings from Dar al-Ifta, Al-Azhar Global Fatwa Center, International Fiqh Academy & Muslims Abroad guidance.',
        },
        focusTopics: {
          ar: ['دار الإفتاء والأزهر', 'مجمع الفقه الدولي', 'الفقه الطبي والمغتربين', 'المعاملات والصيام والأسرة'],
          en: ['Dar al-Ifta & Al-Azhar', 'International Fiqh Academy', 'Medical & Abroad Fiqh', 'Finance, Fasting & Family'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'fiqh-sunnah',
        title: { ar: 'موسوعة فقه السنّة الكاملة واختبار الفقه', en: 'Complete Fiqh al-Sunnah & Quiz' },
        summary: {
          ar: 'الموسوعة الفقهية الميسّرة للشيخ السيد سابق في ٣ مجلدات و١٢ كتاباً بالأدلة من الكتاب والسنّة مع اختبار تفاعلي.',
          en: 'Sheikh Sayyid Sabiq’s 3-volume encyclopedia of jurisprudence with an interactive quiz.',
        },
        focusTopics: {
          ar: ['المجلد الأول: العبادات', 'المجلد الثاني: الأسرة', 'المجلد الثالث: المعاملات', 'اختبار فقه السنّة'],
          en: ['Vol 1: Worship', 'Vol 2: Family', 'Vol 3: Finance', 'Interactive Quiz'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'kitab-al-umm',
        title: { ar: '«كتاب الأم» — الإمام الشافعي', en: '“Kitab al-Umm” — Imam al-Shafi‘i' },
        summary: {
          ar: 'الموسوعة الفقهية التأصيلية الكبرى للإمام محمد بن إدريس الشافعي في ٨ مجلدات و٢٤ باباً بالصوت والنص.',
          en: 'Imam al-Shafi‘i’s monumental 8-volume, 24-chapter foundational Fiqh & Usul encyclopedia with audio.',
        },
        focusTopics: {
          ar: ['العبادات والمعاملات', 'الأسرة والقضاء', 'الرسالة وأصول الفقه', 'أدب الخلاف'],
          en: ['Worship & Trade', 'Family & Judiciary', 'Al-Risalah & Usul', 'Ethics of Disagreement'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'ghazali-ihya-fiqh',
        title: {
          ar: '«إحياء علوم الدين» — الإمام أبو حامد الغزالي',
          en: '“Ihya’ Ulum al-Din” — Imam al-Ghazali',
        },
        summary: {
          ar: 'أرباع إحياء علوم الدين الأربعة مُنقّحة بتخريج العراقي مع الثلاثية الشافعية الكبرى البسيط والوسيط والوجيز والمستصفى.',
          en: 'Complete 4 quarters of Ihya’ strictly verified via al-Iraqi alongside the Shafi‘i Fiqh trilogy & Al-Mustasfa.',
        },
        focusTopics: {
          ar: ['الأرباع الأربعة للإحياء', 'البسيط والوسيط والوجيز', 'المستصفى والمقاصد', 'المكتبة الصوتية'],
          en: ['Four Quarters of Ihya’', 'Basit, Wasit & Wajiz', 'Al-Mustasfa & Maqasid', 'Audio Library'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'fiqh-tools',
        title: { ar: 'الحاسبات الشرعية ودليل الحج والمسافر', en: 'Calculators, Hajj & Traveler Guides' },
        summary: {
          ar: 'حاسبة الزكاة الشرعية، حاسبة المواريث، دليل الحج والعمرة خطوة بخطوة، ودليل فقه المسافر والمغترب.',
          en: 'Zakah & Inheritance calculators, Hajj/Umrah guide, and Traveler & Abroad guide.',
        },
        focusTopics: {
          ar: ['حاسبة الزكاة', 'حاسبة المواريث', 'الحج والعمرة', 'المسافر والمغترب'],
          en: ['Zakah calculator', 'Inheritance calculator', 'Hajj & Umrah', 'Traveler Fiqh'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
    ],
    specialNotice: {
      type: 'scholarly',
      title: { ar: 'تنبيه منهجي: لا فتوى شخصية آلية', en: 'Scholarly Boundary: No Automated Personal Fatwas' },
      body: {
        ar: 'يعرض هذا القسم العلم الفقهي العام والمذاهب المعتبرة بإنصاف وتوثيق. أما الوقائع الشخصية والأسرية والمالية الخاصة فتحتاج إلى سؤال عالم أو جهة إفتاء مؤهلة تطلع على كامل تفاصيل الحالة.',
        en: 'This encyclopedia presents verified general jurisprudence and respected scholarly schools. Complex personal, marital, or financial cases require direct consultation with a qualified mufti or recognized fatwa council.',
      },
    },
    relatedIds: ['hadith', 'yaqeen', 'family', 'woman'],
    targetPhase: 3,
  },
  {
    id: 'yaqeen',
    order: 5.5,
    group: 'islamic',
    iconKey: 'compass',
    title: { ar: 'اليقين والبراهين (الرد على الشبهات)', en: 'Certainty & Proofs (Answering Doubts)' },
    shortTitle: { ar: 'اليقين والبراهين', en: 'Certainty & Proofs' },
    subtitle: {
      ar: 'موسوعة حوارية موثّقة لبناء اليقين والإجابة بالحجة والعقل والعلم عن الشبهات من الأقدم إلى المعاصر',
      en: 'A documented dialogue encyclopedia answering doubts with reason, scholarship, and evidence from earliest origins to modern questions',
    },
    mission: {
      ar: 'الإجابة على التساؤلات والشبهات المثارة حول الإسلام والقرآن والأنبياء والكون والحياة المعاصرة بلسان العقل والعلم والإنصاف، بالاعتماد على كبار علماء الأزهر الشريف ودار الإفتاء المصرية.',
      en: 'Address questions and misconceptions around Islam, revelation, the Prophets, cosmology, and contemporary life with intellectual honesty, clear evidence, and recognized Al-Azhar scholarship.',
    },
    whatYouWillFind: {
      ar: [
        '٢٢ ملفاً ودليلاً موثّقاً في براهين وجود الله والتوحيد والفطرة، ودلائل النبوة وإعجاز القرآن والسنة، والرد العلمي على أبرز الشبهات المعاصرة.',
        'بطاقة الشبهة والجواب الحاسم لكل ملف (الشبهة · أصل المغالطة · الجواب العقلي والعلمي · الشاهد القرآني · خلاصة اليقين) قابلة للحفظ كصورة وPDF.',
        'اختبار ترسيخ اليقين والمناظرة الهادئة (١٢ سؤالاً تفاعلياً مع التفسير العلمي والانتقال المباشر للدليل الكامل).',
        '٣ مسارات قراءة منهجية بشهادة إتمام عالية الدقة، مع القراءة الصوتية بـ ٩ لغات وتلاوة الآيات وتفسيرها الفوري.',
      ],
      en: [
        '22 verified dossiers covering proofs of God, Oneness & Fitrah, Prophethood, Quranic preservation & inimitability, and calm answers to contemporary doubts.',
        'Official Doubt & Answer Dossier Card for every topic (Doubt · Fallacy Origin · Rational Proof · Quranic Evidence · Anchor of Certainty) with HD PNG & PDF export.',
        'Interactive 12-question Yaqeen Mastery & Calm Dialogue Quiz with instant scholarly explanations and direct proof links.',
        '3 structured Guided Reading Tracks with downloadable HD Completion Certificates, 9-language narration, and instant verse Tafsir.',
      ],
    },
    branches: [
      {
        id: 'origin-cosmos',
        title: { ar: '١. نشأة الكون ووجود الله', en: '1. Cosmic Origins & Existence of God' },
        summary: {
          ar: 'البراهين العقلية والعلمية على وجود الخالق الحكيم وغاية الحياة الإنسانية.',
          en: 'Rational and scientific proofs of a Wise Creator and the purpose of human life.',
        },
        focusTopics: {
          ar: ['الصدفة والانفجار العظيم', 'الإتقان والضبط الدقيق', 'لماذا خُلقنا؟'],
          en: ['Big Bang & fine-tuning', 'Design & purpose', 'Why do we exist?'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'adam-kaaba',
        title: { ar: '٢. سيدنا آدم وتاريخ بناء الكعبة', en: '2. Prophet Adam & History of the Kaaba' },
        summary: {
          ar: 'قصة أول إنسان والتسلسل التاريخي الموثّق لبناء الكعبة المشرفة وإعادة بنائها عبر العصور.',
          en: 'Human dignity from Adam and the documented historical timeline of the Kaaba across the ages.',
        },
        focusTopics: {
          ar: ['تكريم آدم عليه السلام', 'إبراهيم وإسماعيل عليهما السلام', 'مراحل إعادة بناء الكعبة'],
          en: ['Honor of Adam', 'Abraham & Ishmael', 'Rebuilding stages of the Kaaba'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'isa-maryam',
        title: { ar: '٣. سيدنا عيسى والسيدة مريم عليها السلام', en: '3. Prophet Jesus & Lady Mary' },
        summary: {
          ar: 'المكانة الرفيعة للسيدة مريم وسيدنا عيسى في القرآن وحقيقة آية سورة النساء (١٥٧).',
          en: 'The exalted status of Mary and Jesus in the Quran and the clarity of Surah An-Nisa 4:157.',
        },
        focusTopics: {
          ar: ['تكريم السيدة مريم', 'معجزة ميلاد عيسى', 'توضيح آية النساء ١٥٧'],
          en: ['Honor of Mary', 'Miraculous birth of Jesus', 'Understanding Surah An-Nisa 4:157'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'quran-sunnah',
        title: { ar: '٤. حفظ القرآن الكريم وتوثيق السنّة', en: '4. Preservation of Quran & Sunnah' },
        summary: {
          ar: 'كيف حُفظ القرآن الكريم بالتواتر القطعي وجمع المصحف، وكيف أسّس المسلمون علم الإسناد.',
          en: 'How the Quran was preserved through mass transmission and how Hadith scholars built Isnad science.',
        },
        focusTopics: {
          ar: ['التواتر وجمع المصحف', 'علم الجرح والتعديل', 'صحيح البخاري ومسلم'],
          en: ['Mass transmission', 'Isnad verification science', 'Sahih Al-Bukhari & Muslim'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'mutashabihat',
        title: { ar: '٥. توضيح الآيات المتشابهات والسياق', en: '5. Context & Mutashabihat Verses' },
        summary: {
          ar: 'ردّ الآيات المتشابهات إلى المحكم وبيان خطر اقتطاع الآيات من سياقها التاريخي واللغوي.',
          en: 'Reading verses within their complete linguistic and historical context alongside clear principles.',
        },
        focusTopics: {
          ar: ['المحكم والمتشابه', 'سياق آيات القتال والبرّ', 'الإحسان إلى غير المسلمين'],
          en: ['Clear & contextual verses', 'Context of defensive verses', 'Kindness & justice to all'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'cosmic-verses',
        title: { ar: '٦. الآيات الكونية وشكل الأرض والعلم', en: '6. Cosmic Verses, Earth & Science' },
        summary: {
          ar: 'توضيح آيات بسط الأرض وتكوير الليل والنهار وإجماع علماء الإسلام على كروية الأرض.',
          en: 'Clarifying Quranic expressions on the Earth and classical Muslim consensus on Earth’s sphericity.',
        },
        focusTopics: {
          ar: ['كروية الأرض عند علماء الإسلام', 'معنى دحاها وسطحت', 'التكامل بين الوحي والعلم'],
          en: ['Classical consensus on sphericity', 'Arabic linguistic precision', 'Harmony of revelation & science'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'ethics-society',
        title: { ar: '٧. التساؤلات المعاصرة والمرأة وبناء المجتمع', en: '7. Contemporary Ethics, Women & Society' },
        summary: {
          ar: 'العدالة الحقيقية في ميراث المرأة، والصدق ومكارم الأخلاق أساساً لبناء المجتمع المتكامل.',
          en: 'True justice in Islamic inheritance law and building an integrated society upon truthfulness and noble character.',
        },
        focusTopics: {
          ar: ['حالات ميراث المرأة', 'الصدق والمؤاخاة', 'بناء الإنسان والمجتمع'],
          en: ['Women’s inheritance justice', 'Honesty & brotherhood', 'Building character & society'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
    ],
    specialNotice: {
      type: 'scholarly',
      title: { ar: 'منهجية التوثيق المعتمدة في موسوعة اليقين', en: 'Verified Scholarly Standard' },
      body: {
        ar: 'تعتمد جميع مواد هذه الموسوعة على المنهج الأزهري الوسطي ودار الإفتاء المصرية وكبار العلماء الموثّقين، بلسان الحوار العلمي الرصين والإنصاف دون تجريح أو تعصّب.',
        en: 'All articles draw upon mainstream Al-Azhar and recognized classical and contemporary scholarship, presented with intellectual fairness and dignity.',
      },
    },
    relatedIds: ['aqidah', 'miracles', 'fiqh', 'quran', 'seerah'],
    targetPhase: 3,
  },
  {
    id: 'miracles',
    order: 5.6,
    group: 'islamic',
    iconKey: 'globe',
    title: {
      ar: 'الإعجاز العلمي والكوني في القرآن الكريم',
      en: 'Scientific & Cosmic Signs in the Holy Quran',
    },
    shortTitle: {
      ar: 'الإعجاز العلمي والكوني',
      en: 'Scientific Miracles',
    },
    subtitle: {
      ar: 'الحقائق العلمية القطعية الثابتة في الإنسان والكون والأرض والتاريخ والبيان بالمنهج الأزهري المنضبط',
      en: 'Settled scientific facts across human biology, cosmology, earth sciences, history, and balanced numerical ethics',
    },
    mission: {
      ar: 'عرض أوجه الإعجاز العلمي والكوني والتاريخي والبياني في كتاب الله بالمنهج الأزهري الوسطي: ربط الآيات بالحقائق العلمية القطعية الثابتة فقط، والابتعاد التام عن النظريات الظنية وتكلّف الإعجاز الرقمي.',
      en: 'Present verified scientific, cosmic, historical, and linguistic signs in the Quran using mainstream Al-Azhar discipline—strictly linking verses to established facts and avoiding speculative numerology.',
    },
    whatYouWillFind: {
      ar: [
        'الإعجاز في الإنسان والطب والأجنّة: أطوار الجنين، بصمة البنان، مراكز الألم بالجلد، الناصية، وتقديم السمع على البصر.',
        'الإعجاز في الكون والفلك: الرتق والفتق، توسّع الكون «وإنا لموسعون»، مدارات الشمس والقمر، والسقف المحفوظ.',
        'الإعجاز في الأرض والبحار والطبيعة: الجبال أوتاداً، البرزخ بين البحرين، ظلمات البحر اللجي، الرياح اللواقح، وعالم النحل.',
        'الإعجاز التاريخي والبياني وضوابط الإعجاز الرقمي: نجاة بدن فرعون، الملك وفرعون، غلبة الروم، وموقف الأزهر المتوازن من الأرقام.',
      ],
      en: [
        'Human Biology & Medicine: embryology, unique fingerprints, skin pain receptors, prefrontal cortex, and hearing before sight.',
        'Cosmology & Astronomy: unified cosmic origin, expanding universe, solar/lunar orbits, and protective sky.',
        'Earth & Oceans: mountain pegs, sea barriers, deep-ocean darkness & internal waves, fertilizing winds, and honeybees.',
        'Historical Precision & Balanced Numerical Ethics: Pharaoh’s body, King vs. Pharaoh, Roman victory, and Al-Azhar’s stance against forced numerology.',
      ],
    },
    branches: [
      {
        id: 'miracles-human',
        title: { ar: '١. الإعجاز في الإنسان والطب والأجنّة', en: '1. Human Biology & Medicine' },
        summary: {
          ar: 'أطوار الجنين، البنان، الجلد ومراكز الألم، الناصية، وتقديم السمع على البصر.',
          en: 'Embryology, fingerprints, skin pain receptors, prefrontal cortex, and hearing before sight.',
        },
        focusTopics: {
          ar: ['أطوار الجنين', 'بصمة البنان', 'الناصية والجلد'],
          en: ['Embryology', 'Fingerprints', 'Neuroanatomy'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'miracles-cosmos',
        title: { ar: '٢. الإعجاز في الكون والفلك والسماء', en: '2. Cosmology & Astronomy' },
        summary: {
          ar: 'الرتق والفتق، توسّع الكون، مدارات الأجرام السماوية، والسقف المحفوظ.',
          en: 'Cosmic origin, expansion of space, celestial orbits, and Earth’s protective shield.',
        },
        focusTopics: {
          ar: ['الرتق والفتق', 'توسع الكون', 'مدارات الشمس والقمر'],
          en: ['Cosmic origin', 'Expanding universe', 'Celestial orbits'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'miracles-earth',
        title: { ar: '٣. الإعجاز في الأرض والبحار والطبيعة', en: '3. Earth, Seas & Nature' },
        summary: {
          ar: 'الجبال أوتاداً، البرزخ بين البحرين، أمواج البحر اللجي، الرياح اللواقح، والنحل.',
          en: 'Mountain roots, oceanic barriers, deep-sea waves, hydrological cycle, and honeybees.',
        },
        focusTopics: {
          ar: ['الجبال أوتاداً', 'البرزخ والبحر اللجي', 'النحل ودورة الماء'],
          en: ['Mountains as pegs', 'Oceanography', 'Bees & water cycle'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'miracles-history',
        title: { ar: '٤. الإعجاز التاريخي والغيبي والبياني', en: '4. Historical & Linguistic Precision' },
        summary: {
          ar: 'نجاة بدن فرعون، الملك وفرعون، غلبة الروم في أدنى الأرض، ودقة الألفاظ القرآنية.',
          en: 'Preservation of Pharaoh’s body, King vs. Pharaoh, Roman victory, and unmatched Arabic precision.',
        },
        focusTopics: {
          ar: ['بدن فرعون', 'الملك وفرعون', 'غلبت الروم والبيان'],
          en: ['Pharaoh’s body', 'King vs. Pharaoh', 'Prophecy & rhetoric'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'miracles-numbers-ethics',
        title: { ar: '٥. الإعجاز البياني والتناسق القرآني وضوابط الأرقام', en: '5. Rhetorical Harmony & Numerical Ethics' },
        summary: {
          ar: 'روائع «النبأ العظيم» لدراز و«التعبير القرآني» للسامرائي، مع التفريق الأزهري المنضبط والتحذير من التكلّف العددي.',
          en: 'Draz & Al-Samarrai’s rhetorical insights paired with Al-Azhar’s firm guard against forced numerology.',
        },
        focusTopics: {
          ar: ['النبأ العظيم', 'التعبير القرآني', 'ضوابط الإعجاز الرقمي'],
          en: ['Rhetorical harmony', 'Surah coherence', 'Numerical discipline'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'miracles-sunnah',
        title: { ar: '٦. الإعجاز العلمي والطبي في السنة النبوية الشريفة', en: '6. Scientific & Medical Signs in Authentic Sunnah' },
        summary: {
          ar: 'مفاصل الإنسان الـ ٣٦٠، سبق الحجر الصحي، السواك، عجب الذنب، عودة أرض العرب مروجاً وأنهاراً، والطب الوقائي.',
          en: '360 joints, quarantine in plagues, Miswak oral health, tailbone embryology, Green Arabia, and preventive nutrition.',
        },
        focusTopics: {
          ar: ['٣٦٠ مفصلاً', 'الحجر الصحي', 'السواك وأرض العرب'],
          en: ['360 joints', 'Quarantine', 'Preventive health'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'miracles-quran-engineering',
        title: { ar: '٧. هندسة وإحكام القرآن الكريم', en: '7. Architecture & Precision of the Holy Quran' },
        summary: {
          ar: 'مجلدات مرجعية موثّقة من أمهات كتب النظم والمناسبات والبيان: دراز، البقاعي، الجرجاني، الإسكافي، العسكري والراغب والسامرائي، ابن جني والزركشي، والسيوطي وضوابط الأزهر.',
          en: 'Book-anchored scholarly treatises on Quranic structural unity, ring symmetry, Al-Nazm, lexical precision, and Al-Azhar verification rules.',
        },
        focusTopics: {
          ar: ['النبأ العظيم لدراز', 'نظم الدرر للبقاعي', 'دلائل الإعجاز للجرجاني', 'المتشابه والفروق اللغوية'],
          en: ['Surah organic unity', 'Ring symmetry', 'Al-Nazm theory', 'Lexical precision'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
    ],
    specialNotice: {
      type: 'scholarly',
      title: { ar: 'المنهج الأزهري المنضبط في الإعجاز العلمي', en: 'Disciplined Al-Azhar Methodology' },
      body: {
        ar: 'نقتصر على الحقائق العلمية القطعية الثابتة فقط، ولا نعلّق كتاب الله بالنظريات الظنية القابلة للتغيير ولا بالحسابات العددية المتكلّفة.',
        en: 'We cite settled empirical facts only—never tying eternal scripture to speculative hypotheses or contrived numerology.',
      },
    },
    relatedIds: ['yaqeen', 'tafsir', 'quran', 'aqidah'],
    targetPhase: 3,
  },
  {
    id: 'signs-of-hour',
    order: 3.15,
    group: 'islamic',
    iconKey: 'hourglass',
    title: {
      ar: 'علامات يوم القيامة',
      en: 'Signs of the Hour',
    },
    shortTitle: {
      ar: 'علامات يوم القيامة',
      en: 'Signs of the Hour',
    },
    subtitle: {
      ar: '١٤٢ محاضرة صوتية ونصية: الإمام الشعراوي (١٨)، والشيخ محمد حسان (٢٩)، والدكتور عمر عبد الكافي (٩٥)، مع الخريطة الزمنية التفاعلية و«صحيح أم شائعة؟»',
      en: '142 voice & text lectures: Imam Al-Shaarawi (18), Sheikh Muhammad Hassan (29), and Dr. Omar Abdel-Kafy (95), plus Interactive Timeline & Fact-Check',
    },
    mission: {
      ar: 'تقديم موسوعة صوتية ونصية متكاملة في أشراط الساعة الصغرى والكبرى وأحداث القبر والبعث والميزان والصراط والجنة والنار، تجمع بالصوت الحقيقي والنص المطابق مكتبة الإمام الشعراوي (١٨ فصلاً)، وسلسلة أحداث النهاية للشيخ محمد حسان (٢٩ حلقة)، ومكتبة الدكتور عمر عبد الكافي الكاملة (٩٥ محاضرة)، إلى جانب الخريطة الزمنية التفاعلية وموسوعة «صحيح أم شائعة؟».',
      en: 'A comprehensive voice & text encyclopedia of Islamic eschatology featuring Imam Al-Shaarawi (18 chapters), Sheikh Muhammad Hassan (29 episodes), and Dr. Omar Abdel-Kafy (95 lectures), paired with an Interactive Timeline and Authentic-or-Myth reference.',
    },
    whatYouWillFind: {
      ar: [
        '١. الإمام الشيخ محمد متولي الشعراوي: ١٨ فصلاً صوتياً ونصياً من خواطره الموثّقة في آيات الساعة والقيامة.',
        '٢. الشيخ محمد حسان: سلسلة «أحداث النهاية» الكاملة (٢٩ حلقة صوتية ونصية).',
        '٣. الدكتور عمر عبد الكافي: ٩٥ محاضرة صوتية ونصية كاملة («الوعد الحق» ٤٠ + «الدار الآخرة» ٣٢ + «أشراط الساعة ولقاءات اليوم الآخر» ٢٣).',
        'الخريطة الزمنية البصرية التفاعلية (٣٠ علامة مرتّبة زمنياً) وموسوعة «صحيح أم شائعة؟» (١٦ تحقيقاً علمياً).',
      ],
      en: [
        '1. Imam Al-Shaarawi: 18 verified audio & text chapters from his Khawatir on the Signs of the Hour and the Hereafter.',
        '2. Sheikh Muhammad Hassan: Complete 29-episode Ahdath Al-Nihaya voice & text series.',
        '3. Dr. Omar Abdel-Kafy: Complete 95-lecture library combining Al-Waad Al-Haq (40), Al-Dar Al-Akhira (32), and Signs of the Hour Lectures (23).',
        'Interactive Visual Timeline (30 chronological signs) and “Authentic or Myth?” fact-check encyclopedia (16 verified dossiers).',
      ],
    },
    branches: [
      {
        id: 'shaarawi-signs',
        title: {
          ar: '١. الإمام الشعراوي — علامات الساعة (١٨)',
          en: '1. Imam Al-Shaarawi — Signs of the Hour (18)',
        },
        summary: {
          ar: '١٨ فصلاً صوتياً ونصياً من خواطره الموثّقة في علم الساعة والأشراط والبعث والجنة والنار.',
          en: '18 verified audio & text chapters from his Tafsir Khawatir on the Hour and the Hereafter.',
        },
        focusTopics: {
          ar: ['علم الساعة', 'أشراط الساعة', 'الواقعة والتكوير والقارعة'],
          en: ['Knowledge of the Hour', 'Signs', 'Surah Al-Waqiah & At-Takwir'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'hassan-ahdath',
        title: {
          ar: '٢. الشيخ محمد حسان — أحداث النهاية (٢٩)',
          en: '2. Sheikh Muhammad Hassan — Ahdath Al-Nihaya (29)',
        },
        summary: {
          ar: 'السلسلة المرجعية الكاملة من الموت والقبر والعلامات الصغرى والكبرى حتى الميزان والصراط والجنة والنار.',
          en: 'All 29 verified MP3 episodes & study notes from death and Barzakh through the Major Signs to Eternity.',
        },
        focusTopics: {
          ar: ['أحداث النهاية', 'العلامات الصغرى والكبرى', 'المسيح الدجال والصراط'],
          en: ['Ahdath Al-Nihaya', 'Minor & Major Signs', 'Dajjal & Sirat'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'kafi-akhira',
        title: {
          ar: '٣. د. عمر عبد الكافي — الموسوعة الكاملة (٩٥)',
          en: '3. Dr. Omar Abdel-Kafy — Complete Library (95)',
        },
        summary: {
          ar: '٩٥ محاضرة صوتية ونصية كاملة: «الوعد الحق» (٤٠) + «الدار الآخرة» (٣٢) + «أشراط الساعة ولقاءات اليوم الآخر» (٢٣).',
          en: 'Complete 95-lecture library: Al-Waad Al-Haq (40) + Al-Dar Al-Akhira (32) + Signs of the Hour Lectures (23).',
        },
        focusTopics: {
          ar: ['الوعد الحق (٤٠)', 'الدار الآخرة (٣٢)', 'أشراط الساعة ولقاءات اليوم الآخر (٢٣)'],
          en: ['Al-Waad Al-Haq (40)', 'Al-Dar Al-Akhira (32)', 'Signs & Hereafter Lectures (23)'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'timeline',
        title: {
          ar: 'الخريطة الزمنية البصرية التفاعلية (٣٠ علامة)',
          en: 'Interactive Visual Timeline (30 Signs)',
        },
        summary: {
          ar: 'تتبّع العلامات الصغرى والكبرى العشر مرتّبة زمنياً مع الأدلة الصحيحة والربط المباشر بالمحاضرات.',
          en: 'Chronological interactive map of Minor & 10 Major Signs linked directly to proofs and lectures.',
        },
        focusTopics: {
          ar: ['العلامات الصغرى', 'العلامات الكبرى العشر', 'التسلسل الزمني'],
          en: ['Minor Signs', 'Ten Major Signs', 'Chronology'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'myths',
        title: {
          ar: 'موسوعة «صحيح أم شائعة؟» في علامات الساعة',
          en: '“Authentic or Myth?” in the Signs of the Hour',
        },
        summary: {
          ar: '١٦ تحقيقاً علمياً يميّز بين الثابت الصحيح في القرآن والسنة وبين الموضوعات والإسرائيليات والشائعات المعاصرة.',
          en: '16 verified dossiers separating authentic Islamic teachings from fabricated reports and modern rumors.',
        },
        focusTopics: {
          ar: ['أحاديث موضوعة', 'إسرائيليات', 'ضوابط التثبت'],
          en: ['Fabricated Reports', 'Isra’iliyyat', 'Verification Rules'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
    ],
    specialNotice: {
      type: 'scholarly',
      title: {
        ar: 'ضابط المنهج في أشراط الساعة والغيبيات',
        en: 'Authenticity Standard in Eschatology',
      },
      body: {
        ar: 'نقتصر على ما ثبت في القرآن الكريم وصحيح السنة النبوية دون إسرائيليات أو تحديد لتواريخ غيبية استأثر الله بعلمها.',
        en: 'Grounded strictly in the Quran and authentic Sunnah—free of fabricated tales or speculative date-setting.',
      },
    },
    relatedIds: ['aqidah', 'miracles', 'yaqeen', 'quran', 'hadith'],
    targetPhase: 3,
  },
  {
    id: 'prophets',
    order: 3.4,
    group: 'islamic',
    iconKey: 'git-branch',
    title: {
      ar: 'الأنبياء وقصص القرآن وشجرة النبوة',
      en: 'Prophets, Quranic Stories & Lineage Tree',
    },
    shortTitle: {
      ar: 'الأنبياء وقصص القرآن',
      en: 'Prophets & Quran Stories',
    },
    subtitle: {
      ar: 'الأنبياء الـ ٢٥ وشجرة النبوة التفاعلية، إلى جانب ١٦ قصة قرآنية خالدة (أصحاب الكهف، ذو القرنين، لقمان، مريم، قارون...)',
      en: 'All 25 Prophets & interactive lineage tree plus 16 timeless Quranic stories (Al-Kahf, Dhul-Qarnayn, Luqman, Maryam, Qarun...)',
    },
    mission: {
      ar: 'تقديم سير الأنبياء والرسل الكرام عليهم الصلاة والسلام بالترتيب الزمني والنسب النبوي الموثّق، مع موسوعة قصص القرآن الكريم (١٦ قصة موثّقة) من القرآن الكريم وكتب الإمام ابن كثير والطبري وتلاوة الآيات بصوت الشيخ محمد جبريل.',
      en: 'Presenting the verified biographies and lineage tree of all 25 Quranic Prophets alongside 16 complete non-Prophet Quranic stories sourced from the Quran, Ibn Kathir, and Al-Tabari with audio recitation.',
    },
    whatYouWillFind: {
      ar: [
        'شجرة النبوة التفاعلية من آدم ونوح وإبراهيم حتى فرعي إسماعيل وإسحاق وخاتم الأنبياء محمد ﷺ.',
        'قسم خاص لأولي العزم الخمسة من الرسل (نوح، إبراهيم، موسى، عيسى، محمد عليهم الصلاة والسلام).',
        'بطاقات موثّقة وسير كاملة للأنبياء الـ ٢٥ بالترتيب الزمني (ومنهم داود وسليمان ويوسف وموسى عليهم السلام).',
        'قسم «قصص القرآن الكريم» (١٦ قصة موثّقة): أصحاب الكهف، ذو القرنين، لقمان، السيدة مريم، موسى والخضر، قارون، أصحاب الأخدود، أصحاب الفيل وغيرها.',
      ],
      en: [
        'Interactive Prophetic Lineage Tree tracing every Prophet from Adam and Ibrahim to Muhammad ﷺ.',
        'Dedicated showcase of the Five Ulul-Azm (Messengers of Firm Resolve).',
        'Verified chronological profiles of all 25 Quranic Prophets with geography, nations, and classical sources.',
        '16 complete non-Prophet Quranic stories: Companions of the Cave, Dhul-Qarnayn, Luqman, Lady Maryam, Musa & Al-Khidr, Qarun, and more.',
      ],
    },
    branches: [
      {
        id: 'tree',
        title: { ar: '١. شجرة النبوة التفاعلية', en: '1. Interactive Prophetic Tree' },
        summary: {
          ar: 'مخطط بصري تفاعلي يربط أنبياء الله الـ ٢٥ منذ آدم عليه السلام حتى خاتم النبيين محمد ﷺ.',
          en: 'Interactive visual genealogy connecting all 25 Quranic Prophets from Adam to Muhammad ﷺ.',
        },
        focusTopics: {
          ar: ['نسب الأنبياء بإبراهيم عليه السلام', 'الفرع الإسماعيلي والفرع الإسحاقي'],
          en: ['Abrahamic Lineage', 'Ishmaelite & Israelite Prophetic Lines'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'ulul-azm',
        title: { ar: '٢. أولو العزم من الرسل', en: '2. The Five Ulul-Azm' },
        summary: {
          ar: 'ملفات تفصيلية لصفوة الرسل الخمسة: نوح وإبراهيم وموسى وعيسى ومحمد عليهم الصلاة والسلام.',
          en: 'In-depth profiles of the five Messengers of firm resolve: Nuh, Ibrahim, Musa, Isa, and Muhammad.',
        },
        focusTopics: {
          ar: ['نوح وإبراهيم وموسى وعيسى ومحمد عليهم السلام'],
          en: ['Nuh, Ibrahim, Musa, Isa & Muhammad'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'all-prophets',
        title: { ar: '٣. الأنبياء الـ ٢٥ بالترتيب', en: '3. All 25 Prophets Chronologically' },
        summary: {
          ar: 'استعراض وبحث زمني شامل لكل نبي ورسول ذُكر اسمه في القرآن الكريم بالترتيب التاريخي.',
          en: 'Searchable chronological archive of every Prophet named in the Holy Quran.',
        },
        focusTopics: {
          ar: ['الترتيب الزمني للأنبياء الـ ٢٥', 'ذكر الأنبياء في القرآن الكريم'],
          en: ['Chronological Order of 25 Prophets', 'Quranic Mentions'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'miracles-lessons',
        title: { ar: '٤. المعجزات ومواطن البعثة', en: '4. Miracles & Prophetic Geography' },
        summary: {
          ar: 'دليل المعجزات الثابتة والأقوام والمناطق الجغرافية التي بُعث فيها أنبياء الله الكرام.',
          en: 'Verified guide to prophetic miracles, nations addressed, and historical regions.',
        },
        focusTopics: {
          ar: ['معجزات الأنبياء البينات', 'مواطن وأقوام الأنبياء في التاريخ'],
          en: ['Verified Prophetic Miracles', 'Historical Regions & Nations'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'quran-stories',
        title: { ar: '٥. قصص القرآن الكريم (٢٤ قصة)', en: '5. Quranic Stories (24 Narratives)' },
        summary: {
          ar: '٢٤ قصة قرآنية موثّقة من أمهات التفاسير: أصحاب الكهف وذو القرنين ولقمان ومريم وموسى والخضر والسيدة آسيا والملكة بلقيس وعزير وأم موسى ونملة وهدهد سليمان وقارون والأخدود والفيل وخولة بنت ثعلبة وغيرها.',
          en: '24 verified Quranic narratives from classical tafsirs: Companions of the Cave, Dhul-Qarnayn, Luqman, Maryam, Musa & Al-Khidr, Lady Asiyah, Queen Bilqis, Uzair, Mother of Musa, Ant & Hoopoe of Sulayman, Qarun, Trench, Elephant, Khawlah, and more.',
        },
        focusTopics: {
          ar: ['أصحاب الكهف وذو القرنين ولقمان', 'مريم وآسيا وبلقيس وأم موسى وخولة', 'الأخدود والفيل وطالوت وعزير والنملة'],
          en: ['Al-Kahf, Dhul-Qarnayn & Luqman', 'Maryam, Asiyah, Bilqis & Khawlah', 'Trench, Elephant, Uzair & Ant'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
    ],
    specialNotice: {
      type: 'scholarly',
      title: { ar: 'التوثيق المعتمد في موسوعة الأنبياء وقصص القرآن', en: 'Classical Verification Standard' },
      body: {
        ar: 'تعتمد الموسوعة حصراً على القرآن الكريم والصحيحين وكتابَي «قصص الأنبياء» و«البداية والنهاية» للحافظ ابن كثير وتفسير الإمام الطبري والقرطبي مع تنقية القصص من الإسرائيليات الواهية.',
        en: 'Sourced strictly from the Holy Quran, Sahih al-Bukhari & Muslim, Ibn Kathir, Al-Tabari, and Al-Qurtubi.',
      },
    },
    relatedIds: ['seerah', 'quran', 'tafsir', 'adhkar'],
    targetPhase: 1,
  },
  {
    id: 'seerah',
    order: 3.6,
    group: 'islamic',
    iconKey: 'landmark',
    title: { ar: 'السيرة النبوية والشمائل والصحابة', en: 'Prophetic Seerah, Shama’il & Companions' },
    shortTitle: { ar: 'السيرة والصحابة', en: 'Seerah & Companions' },
    subtitle: {
      ar: 'السيرة النبوية ٦٣ عاماً، الشمائل المحمدية للترمذي (١٢ باباً)، و٤٠ سيرة فردية بالبطاقة التعريفية للخلفاء والصحابة وأمهات المؤمنين والصحابيات',
      en: '63-year Prophetic Seerah, 12 Shama’il chapters & 40 verified biographies with official identity cards for Caliphs, Companions & Mothers',
    },
    mission: {
      ar: 'تقديم السيرة النبوية والشمائل المحمدية وسير الخلفاء والصحابة وأمهات المؤمنين والصحابيات في بنية قراءة مستقلة وبطاقات تعريفية موثّقة من الصحيحين وسيرة ابن هشام والإصابة وسير أعلام النبلاء.',
      en: 'Presenting the Prophetic Seerah, Al-Shama’il, and verified individual biographies with Official Identity Cards authenticated from Sahihayn, Ibn Hisham, Al-Isabah, and Adh-Dhahabi.',
    },
    whatYouWillFind: {
      ar: [
        'كتاب السيرة النبوية (٢٠ فصلاً · ٦٣ عاماً) والبطاقة التعريفية الشريفة للنبي ﷺ.',
        'كتاب الشمائل المحمدية للإمام الترمذي كاملاً في ١٢ باباً موثّقاً بالصوت والآيات.',
        '٤٠ سيرة فردية كاملة بالبطاقة التعريفية الرسمية (الخلفاء الراشدون، العشرة المبشرون وأبو ذر وكبار الصحابة، جميع أمهات المؤمنين والصحابيات الجليلات).',
        'الغزوات والمشاهد النبوية الكبرى (٧ مشاهد) مع الدروس القيادية والآيات القرآنية.',
      ],
      en: [
        'Complete 63-year chronological Seerah (20 chapters) & the Prophet’s ﷺ Official Identity Card.',
        'Imam al-Tirmidhi’s Al-Shama’il al-Muhammadiyyah in 12 authenticated chapters.',
        '40 individual biographies with Official Identity Cards (5 Caliphs, 20 Companions, 11 Mothers of Believers & 4 Noble Sahabiyyat).',
        '7 major Prophetic expeditions & treaties with leadership lessons and Quranic verses.',
      ],
    },
    branches: [
      {
        id: 'prophet_life',
        title: { ar: '١. كتاب السيرة النبوية (٦٣ عاماً)', en: '1. Book of Prophetic Seerah (63 Years)' },
        summary: {
          ar: '٢٠ فصلاً زمنياً مرتباً من المولد الشريف إلى الرفيق الأعلى مع البطاقة التعريفية الشريفة للنبي ﷺ.',
          en: '20 chronological chapters from blessed birth to final counsels with the Prophet’s ﷺ Official Dossier.',
        },
        focusTopics: {
          ar: ['البطاقة التعريفية للنبي ﷺ', 'العهد المكي والهجرة', 'تأسيس المدينة وحجة الوداع'],
          en: ['Prophet’s ﷺ Official Dossier', 'Makkah & Hijrah', 'Madinah & Farewell Pilgrimage'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'shamail',
        title: { ar: '٢. الشمائل المحمدية للترمذي (١٢ باباً)', en: '2. Al-Shama’il al-Muhammadiyyah (12 Chapters)' },
        summary: {
          ar: '١٢ باباً موثّقاً في خَلْق رسول الله ﷺ ولباسه وعبادته وزهده وتواضعه ورحمته وعشرته ووصاياه.',
          en: '12 verified chapters of Imam al-Tirmidhi on the Prophet’s character, worship, mercy, and household life.',
        },
        focusTopics: {
          ar: ['صفاته الخَلقية واللباس', 'عبادته وزهده وأخلاقه', 'رحمته وعشرته ووصاياه'],
          en: ['Noble traits & attire', 'Worship & ethics', 'Mercy & final counsels'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'sahabah',
        title: { ar: '٣. سير الصحابة الكرام بالبطاقة التعريفية', en: '3. Noble Companions & Official Identity Cards' },
        summary: {
          ar: '٢٤ سيرة فردية كاملة بالبطاقة التعريفية للعشرة المبشرين بالجنة وأبي ذر الغفاري وبلال وخالد وسلمان وحمزة وجعفر وعلماء الصحابة.',
          en: '24 individual verified biographies with official identity cards including the Ten Promised Paradise, Abu Dharr, Bilal, Khalid, Salman & Hamzah.',
        },
        focusTopics: {
          ar: ['العشرة المبشرون بالجنة', 'أبو ذر وبلال وخالد وسلمان', 'علماء الصحابة ورواتها'],
          en: ['Ten Promised Paradise', 'Abu Dharr, Bilal, Khalid & Salman', 'Scholars & narrators'],
        },
        requiredLayers: ['tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'khulafa',
        title: { ar: '٤. الخلفاء الراشدون', en: '4. The Rightly-Guided Caliphs' },
        summary: {
          ar: '٥ سير كاملة بالبطاقة التعريفية الرسمية لأبي بكر وعمر وعثمان وعلي وعمر بن عبد العزيز ومآثر العدل والشورى.',
          en: '5 full dossiers with official identity cards for Abu Bakr, Umar, Uthman, Ali, and Umar ibn Abd al-Aziz.',
        },
        focusTopics: {
          ar: ['أبو بكر الصديق', 'عمر الفاروق وعثمان وعلي', 'عمر بن عبد العزيز'],
          en: ['Abu Bakr & Umar', 'Uthman & Ali', 'Umar ibn Abd al-Aziz'],
        },
        requiredLayers: ['tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'mothers',
        title: { ar: '٥. أمهات المؤمنين والصحابيات الجليلات', en: '5. Mothers of Believers & Noble Sahabiyyat' },
        summary: {
          ar: '١٥ سيرة فردية كاملة بالبطاقة التعريفية الرسمية لأمهات المؤمنين الإحدى عشرة وفاطمة الزهراء وأسماء ونسيبة وأم سليم.',
          en: '15 complete dossiers with official identity cards: all 11 Mothers of the Believers plus Fatimah, Asma, Nusaybah & Umm Sulaym.',
        },
        focusTopics: {
          ar: ['أمهات المؤمنين الإحدى عشرة', 'فاطمة الزهراء وأسماء ذات النطاقين', 'نسيبة بنت كعب وأم سليم'],
          en: ['All 11 Mothers of Believers', 'Fatimah & Asma bint Abi Bakr', 'Nusaybah & Umm Sulaym'],
        },
        requiredLayers: ['tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'ghazawat',
        title: { ar: '٦. الغزوات والمشاهد النبوية الكبرى', en: '6. Major Expeditions & Treaties' },
        summary: {
          ar: '٧ مشاهد كبرى من بدر وأحد والخندق والحديبية وخيبر وفتح مكة وحنين وتبوك بالآيات القرآنية والدروس القيادية.',
          en: '7 historic milestones from Badr, Uhud, Trench & Hudaybiyah to Khaybar, Makkah & Tabuk with Quranic verses.',
        },
        focusTopics: {
          ar: ['بدر وأحد والخندق', 'صلح الحديبية وخيبر', 'فتح مكة وحنين وتبوك'],
          en: ['Badr, Uhud & Trench', 'Hudaybiyah & Khaybar', 'Conquest of Makkah & Tabuk'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
    ],
    relatedIds: ['hadith', 'ambassador', 'woman'],
    targetPhase: 3,
  },
  {
    id: 'adhkar',
    order: 2.7,
    group: 'islamic',
    iconKey: 'feather',
    title: { ar: 'الأذكار والأدعية', en: 'Remembrances & Supplications' },
    shortTitle: { ar: 'الأذكار والأدعية', en: 'Adhkar & Duas' },
    subtitle: {
      ar: 'مأثورات صحيحة وموثّقة للصباح والمساء والأحوال اليومية بروح الأنس والطمأنينة',
      en: 'Authenticated daily remembrances and supplications rooted in peace, gratitude, and nearness to God',
    },
    mission: {
      ar: 'تقديم الأذكار والأدعية المأثورة من القرآن والسنة الصحيحة، مع توثيق كل ذكر ومصدره وبيان معناه بأسلوب واضح يساعد على حضور القلب لا مجرد التكرار الآلي.',
      en: 'Provide verified Quranic and Prophetic supplications with exact sourcing and clear reflections on their meanings, encouraging presence of heart rather than mechanical repetition.',
    },
    whatYouWillFind: {
      ar: [
        'أذكار الصباح والمساء والنوم والصلاة بتخريج موثّق لكل ذكر.',
        'أدعية قرآنية ونبوية لمواقف الحياة: القلق، الامتنان، الكرب، الأسرة، وطلب الهداية.',
        'شرح لطيف لمعاني الأذكار يوقظ الخشوع وحضور القلب.',
        'واجهة قراءة مريحة ملائمة للهاتف في الصباح والمساء.',
      ],
      en: [
        'Morning, evening, sleep, and post-prayer remembrances with authenticated citations.',
        'Quranic and Prophetic supplications for gratitude, anxiety, family, resilience, and guidance.',
        'Concise meaning reflections that nurture mindfulness and sincerity.',
        'Calm, mobile-friendly reading layout tailored for daily quiet moments.',
      ],
    },
    branches: [
      {
        id: 'adhkar-daily',
        title: { ar: 'أذكار الصباح والمساء والنوم والرقية', en: 'Morning, Evening, Sleep & Ruqyah' },
        summary: {
          ar: 'أذكار اليوم والليلة الثابتة مع بيان مصدرها ومعانيها المبسّطة والقراءة البشرية.',
          en: 'Authenticated daily remembrances with verified references and serene reflections.',
        },
        focusTopics: {
          ar: ['أذكار الصباح', 'أذكار المساء', 'أذكار النوم والاستيقاظ', 'الرقية الشرعية'],
          en: ['Morning Adhkar', 'Evening Adhkar', 'Sleep & waking', 'Verified Ruqyah'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'duas',
        title: { ar: 'مجلدات الدعاء المستجاب', en: 'Authentic Duas Volumes' },
        summary: {
          ar: 'مجلدات شاملة لأدعية القرآن وجوامع الدعاء النبوي الصحيح للرزق والشفاء والكرب والأسرة.',
          en: 'Comprehensive verified Quranic & Sahih Sunnah supplications for relief, healing, provision, and family.',
        },
        focusTopics: {
          ar: ['أدعية القرآن', 'جوامع الدعاء النبوي', 'الرزق والشفاء والكرب', 'الوالدان والأبناء'],
          en: ['Quranic Duas', 'Prophetic Duas', 'Provision, healing & relief', 'Parents & children'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'shaarawi-duas',
        title: { ar: 'أدعية الشيخ الشعراوي', en: 'Sheikh Al-Shaarawi Duas' },
        summary: {
          ar: 'تسجيلات صوتية أصلية لأدعية الإمام الشيخ محمد متولي الشعراوي مع النص الكامل وإمكانية التصدير للاستوديو كصورة أو فيديو بالصوت.',
          en: 'Authentic voice recordings and complete written texts of Imam Muhammad Metwalli Al-Shaarawi’s supplications with Studio image and video export.',
        },
        focusTopics: {
          ar: ['أدعية الشيخ الشعراوي', 'مناجاة الشعراوي الصوتية', 'دعاء الشعراوي على عرفات', 'دعاء الستر والمغفرة'],
          en: ['Sheikh Al-Shaarawi Duas', 'Authentic audio prayers', 'Mount Arafat supplication', 'Mercy & forgiveness'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'adhkar-heart',
        title: { ar: 'أدعية السكينة والفرج والأحوال', en: 'Supplications for Serenity & Life Moments' },
        summary: {
          ar: 'مأثورات نبوية عند الهمّ أو الاستخارة أو السفر أو الامتنان والنعمة.',
          en: 'Prophetic prayers for easing distress, seeking guidance (Istikharah), travel, and gratitude.',
        },
        focusTopics: {
          ar: ['تفريج الهم والقلق', 'دعاء الاستخارة', 'شكر النعمة', 'دعاء المريض والعافية'],
          en: ['Relief from anxiety', 'Seeking guidance', 'Gratitude', 'Well-being & healing'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
    ],
    relatedIds: ['quran', 'hadith', 'audio'],
    targetPhase: 3,
  },
  {
    id: 'audio',
    order: 1.5,
    group: 'islamic',
    iconKey: 'headphones',
    title: {
      ar: 'تلاوات نادرة وابتهالات وراديو',
      en: 'Rare Recitations, Ibtihalat & Radio',
    },
    shortTitle: {
      ar: 'تلاوات نادرة وابتهالات وراديو',
      en: 'Rare Recitations, Ibtihalat & Radio',
    },
    subtitle: {
      ar: 'الراديو الإسلامي المباشر، والتلاوات النادرة (مجود ومرتّل)، والابتهالات والتواشيح، وأدعية القرآن الصوتية في واجهة راديو كلاسيكية واحدة',
      en: 'Live Islamic Radio, Rare Recitations (Mujawwad & Murattal), Classical Ibtihalat & Tawashih, and Audio Quranic Duas in one vintage radio sanctuary',
    },
    mission: {
      ar: 'جمع الراديو الإسلامي المباشر مع أندر التلاوات القرآنية المجوّدة والمرتّلة من حفلات الزمن الجميل، وروائع الابتهالات والتواشيح والأدعية القرآنية الصوتية في شاشة واحدة هادئة وأصيلة.',
      en: 'Unite Live Islamic Radio with rare Golden-Age Mujawwad & Murattal recitations, classical Ibtihalat & Tawashih, and audio-only Quranic duas in one serene vintage sanctuary.',
    },
    whatYouWillFind: {
      ar: [
        'الراديو الإسلامي المباشر بأكثر من ١٥٧ إذاعة قرآنية وإسلامية مع التسجيل المباشر والترجمة الفورية.',
        'التلاوات النادرة (مجود ومرتّل) وحفلات وأسطوانات الزمن الجميل لكبار أعلام دولة التلاوة.',
        'ابتهالات وتواشيح تراثية مختارة بذوق رفيع لكبار المبتهلين مع بيان المؤدي والمصدر.',
        'أدعية القرآن والأدعية الصوتية بأصوات كبار القراء والمشايخ بدون أي صوت آلي.',
      ],
      en: [
        'Live Islamic Radio with 157+ Quran & Islamic stations, live recording, and instant captions.',
        'Rare Mujawwad & Murattal live recitations and vintage records of Golden-Age masters.',
        'Curated classical Ibtihalat & Tawashih with full performer and archival credits.',
        'Audio-only Quranic and authentic Sheikh duas in real human voices.',
      ],
    },
    branches: [
      {
        id: 'radio',
        title: { ar: 'الراديو الإسلامي المباشر', en: 'Live Islamic Radio' },
        summary: {
          ar: 'بث مباشر متواصل لإذاعة القرآن الكريم من القاهرة والحرمين وأكثر من ١٥٧ محطة إسلامية موثوقة.',
          en: 'Continuous live broadcast of Cairo Quran Radio, Haramain, and 157+ trusted Islamic stations.',
        },
        focusTopics: {
          ar: ['إذاعة القرآن الكريم من القاهرة', 'إذاعات الحرمين الشريفين', 'تسجيل البث المباشر'],
          en: ['Cairo Quran Radio', 'Haramain Live', 'Live Broadcast Recording'],
        },
        requiredLayers: ['scripture'],
      },
      {
        id: 'audio-recitations',
        title: { ar: 'التلاوات النادرة (مجود ومرتّل)', en: 'Rare Recitations (Mujawwad & Murattal)' },
        summary: {
          ar: 'نوادر التلاوات المجوّدة والمرتّلة والحفلات الخارجية لأعلام دولة التلاوة المصرية والعالم الإسلامي.',
          en: 'Rare Mujawwad and Murattal live concerts and archival recordings of renowned Quranic masters.',
        },
        focusTopics: {
          ar: ['التلاوات النادرة المجوّدة', 'التلاوات النادرة المرتّلة', 'حفلات الزمن الجميل'],
          en: ['Rare Mujawwad recitations', 'Rare Murattal recitations', 'Golden-Age live concerts'],
        },
        requiredLayers: ['scripture'],
      },
      {
        id: 'audio-tawashih',
        title: { ar: 'الابتهالات والتواشيح', en: 'Ibtihalat & Tawashih' },
        summary: {
          ar: 'مختارات صوتية أصيلة لأعلام الابتهال والتواشيح في مصر والعالم الإسلامي.',
          en: 'Authentic vocal heritage of master mubtahilin and classical devotional Tawashih.',
        },
        focusTopics: {
          ar: ['مدرسة الابتهال الكلاسيكية', 'التواشيح والمدائح النبوية', 'تراث الإنشاد المصري والأصيل'],
          en: ['Classical Ibtihalat schools', 'Tawashih & Prophetic praise', 'Egyptian & Arab devotional heritage'],
        },
        requiredLayers: ['editorial_summary'],
      },
      {
        id: 'audio-duas',
        title: { ar: 'أدعية القرآن والأدعية الصوتية', en: 'Quranic & Audio Duas' },
        summary: {
          ar: 'استماع مباشر خالص لأدعية القرآن الكريم وأدعية الختم والشيخ محمد جبريل والشيخ الشعراوي.',
          en: 'Pure audio listening to Quranic duas, Khatm supplications, Sheikh Jibril, and Sheikh Al-Shaarawi.',
        },
        focusTopics: {
          ar: ['أدعية القرآن الكريم', 'أدعية الشيخ محمد جبريل', 'أدعية الشيخ الشعراوي'],
          en: ['Quranic Duas', 'Sheikh Muhammad Jibril Duas', 'Sheikh Al-Shaarawi Duas'],
        },
        requiredLayers: ['scripture'],
      },
    ],
    specialNotice: {
      type: 'licensing',
      title: { ar: 'سياسة المصادر الصوتية المرخّصة', en: 'Licensed Audio Policy' },
      body: {
        ar: 'تعمل المكتبة الصوتية الموحّدة بنظام الصوت المنفرد وإيقاف التشغيل تلقائياً عند مغادرة الصفحة، مع المصادر الصوتية الموثّقة.',
        en: 'The Unified Audio Library enforces single-audio exclusivity and automatic stop-on-leave with verified audio sources.',
      },
    },
    relatedIds: ['quran', 'adhkar', 'fiqh', 'library'],
    targetPhase: 3,
  },
  {
    id: 'library',
    order: 9,
    group: 'islamic',
    iconKey: 'landmark',
    title: {
      ar: 'مكتبة كبار العلماء (١٩ موسوعة)',
      en: 'Grand Scholars Library (19 Encyclopedias)',
    },
    shortTitle: {
      ar: 'مكتبة كبار العلماء',
      en: 'Grand Scholars Library',
    },
    subtitle: {
      ar: '١٩ موسوعة علمية كاملة لكبار علماء الأزهر وأهل السنّة (تضم الإمام الشافعي وكتاب الأم، والغزالي بإحياء علوم الدين والبسيط والوسيط والوجيز، والنووي وابن القيّم) بتسع لغات',
      en: '19 complete multi-volume encyclopedias of Al-Azhar & classical Sunni masters (including Imam al-Shafi‘i’s Kitab al-Umm, Imam al-Ghazali’s Ihya’ & Basit/Wasit/Wajiz, Ibn al-Qayyim, and Al-Shama’il) across 9 languages',
    },
    mission: {
      ar: 'جمع التراث العلمي الموثّق لكبار علماء الأزهر وأهل السنّة والجماعة في مكتبة واحدة منظّمة بالمجلدات والتصنيفات والأدلة الصحيحة من الكتاب والسنّة، مع مقارنة الآراء وصفحة مستقلة لكل عالم ومراجعة منهجية كاملة.',
      en: 'Unite the verified scholarly heritage of leading Al-Azhar and mainstream Sunni luminaries into one structured library of dedicated multi-volume encyclopedias with side-by-side comparison, authenticated citations, and 9-language support.',
    },
    whatYouWillFind: {
      ar: [
        '١٩ موسوعة مستقلة لكبار العلماء والموسوعات الكبرى: الإمام الأكبر أحمد الطيب، الشعراوي، مصطفى محمود، سيد سابق، شلتوت، أبو زهرة، عبد الحليم محمود، طنطاوي، دراز، النووي، الإمام محمد بن إدريس الشافعي (كتاب الأم الكامل في ٨ مجلدات)، حجة الإسلام الغزالي (إحياء علوم الدين وثلاثية البسيط والوسيط والوجيز والمستصفى)، محمد الغزالي، زغلول النجار، راتب النابلسي، فاضل السامرائي، الإمام ابن القيّم، الشمائل والشفا، وموسوعة نضرة النعيم.',
        'أداة «مقارنة الآراء والمنهج» لمقارنة ٢ إلى ٣ من كبار العلماء جنباً إلى جنب في القضايا الفكرية والفقهية والتربوية.',
        'بطاقات اقتباسات قابلة للتحميل بدقة عالية وتشغيل صوتي للأبواب مع صفحة خاصة لكل عالم وشريط تنقل كامل.',
        'ترجمة شاملة للواجهات والعناوين والتصنيفات بـ ٩ لغات (بما فيها الإسبانية) مع تتبع القراءة والمحفوظات.',
      ],
      en: [
        '19 dedicated multi-volume encyclopedias including Grand Imam Ahmed Al-Tayeb, Al-Shaarawi, Dr. Mustafa Mahmoud, Sayyid Sabiq, Shaltout, Abu Zahra, Abdel-Halim Mahmoud, Tantawi, Draz, al-Nawawi, Imam Muhammad ibn Idris al-Shafi‘i (Complete 8-volume Kitab al-Umm), Abu Hamid al-Ghazali (Ihya’ Ulum al-Din & Al-Basit/Al-Wasit/Al-Wajiz & Al-Mustasfa), Muhammad al-Ghazali, Dr. Zaghloul El-Naggar, Dr. Ratib al-Nabulsi, Dr. Fadel Al-Samarrai, Imam Ibn al-Qayyim, Al-Tirmidhi & Qadi Iyad, and Nadrat al-Na’im.',
        'Side-by-side Scholar Comparison tool across creed, family, ethics, Maqasid, Tafsir, and Sunnah.',
        'HD downloadable Scholar Quote Cards, offline chapter audio playback, and dedicated pages with Back/Next/Home controls.',
        'Full 9-language localization (including Spanish) with reading progress tracking, bookmarks, and card studio export.',
      ],
    },
    branches: [
      {
        id: 'scholars-tafsir',
        title: { ar: 'موسوعات التفسير والبيان والقرآن', en: 'Tafsir, Eloquence & Quranic Scholars' },
        summary: {
          ar: 'خواطر الشعراوي، والتفسير الوسيط لطنطاوي، والنبأ العظيم لدراز، والتعبير القرآني ولمسات بيانية لد. فاضل السامرائي.',
          en: 'Al-Shaarawi’s Reflections, Tantawi’s Al-Tafsir Al-Wasit, Draz’s Al-Naba’ al-Azim, and Dr. Fadel Al-Samarrai’s Al-Ta‘bir al-Qur’ani.',
        },
        focusTopics: {
          ar: ['التفسير البياني', 'التفسير الموضوعي', 'إعجاز النظم القرآني', 'المتشابه اللفظي'],
          en: ['Linguistic Tafsir', 'Thematic Tafsir', 'Quranic Structural Inimitability', 'Verbal Parallels'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary'],
      },
      {
        id: 'scholars-fiqh-aqidah',
        title: { ar: 'الفقه والفتاوى والعقيدة والإعجاز', en: 'Fiqh, Creed & Scientific Reflections' },
        summary: {
          ar: 'الإمام الأكبر أحمد الطيب، فقه السنّة للسيد سابق، وفتاوى شلتوت، وأصول أبو زهرة، ويقينيات مصطفى محمود، والآيات الكونية لزغلول النجار، وأسماء الله الحسنى والإعجاز التربوي لمحمد راتب النابلسي.',
          en: 'Grand Imam Ahmed Al-Tayeb, Sayyid Sabiq, Imam Shaltout, Abu Zahra, Dr. Mustafa Mahmoud, Dr. Zaghloul El-Naggar, and Dr. Muhammad Ratib al-Nabulsi.',
        },
        focusTopics: {
          ar: ['الوسطية والعقيدة الأزهرية', 'الفقه المقارن', 'مقاصد الشريعة', 'اليقين والآيات الكونية'],
          en: ['Al-Azhar Moderation', 'Comparative Fiqh', 'Maqasid al-Shariah', 'Certainty & Cosmic Signs'],
        },
        requiredLayers: ['fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'scholars-tazkiyah-hadith',
        title: { ar: 'التزكية والسيرة والشمائل والأخلاق الكبرى', en: 'Tazkiyah, Seerah, Shama’il & Great Classics' },
        summary: {
          ar: 'إحياء علوم الدين كاملاً للغزالي، مدارج السالكين وطريق الهجرتين والداء والدواء وزاد المعاد لابن القيّم، الشمائل المحمدية والشفا، نضرة النعيم، ورياض الصالحين للنووي.',
          en: 'Complete 4-Quarter Ihya’ Ulum al-Din, Ibn al-Qayyim’s 4 Flagship Volumes, Al-Shama’il & Al-Shifa, Nadrat al-Na’im, and Imam al-Nawawi.',
        },
        focusTopics: {
          ar: ['إحياء علوم الدين (الأرباع الأربعة)', 'مدارج السالكين وزاد المعاد', 'الشمائل والشفا ونضرة النعيم'],
          en: ['Complete Ihya’ Ulum al-Din', 'Madarij & Zad al-Ma’ad', 'Shama’il, Shifa & Nadrat al-Na’im'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
    ],
    specialNotice: {
      type: 'scholarly',
      title: {
        ar: 'مراجعة واعتماد على منهج الأزهر الشريف ودار الإفتاء',
        en: 'Al-Azhar & Dar al-Ifta Scholarly Verification Standard',
      },
      body: {
        ar: 'جميع الموسوعات والفتاوى المختارة هنا منضبطة بالمنهج الأزهري الوسطي المعتبر وبالأدلة الصحيحة من الكتاب والسنّة، وتُحال الوقائع الفقهية الشخصية الخاصة إلى دار الإفتاء ولجان الفتوى بالأزهر الشريف.',
        en: 'All encyclopedias and legal summaries adhere strictly to balanced Al-Azhar Sunni scholarship and authenticated citations; specific personal legal cases should always be confirmed directly with Dar al-Ifta or qualified muftis.',
      },
    },
    relatedIds: ['tafsir', 'fiqh', 'yaqeen', 'my-library'],
    targetPhase: 1,
    stage1Interactive: true,
  },

  // =========================================================================
  // GROUP 2: HUMAN, FAMILY & EDUCATIONAL ENCYCLOPEDIAS (10–16)
  // =========================================================================
  {
    id: 'human-relations',
    order: 10,
    group: 'human',
    iconKey: 'heart-handshake',
    title: { ar: 'موسوعة الإنسان والعلاقات', en: 'Human Nature & Relationships' },
    shortTitle: { ar: 'الإنسان والعلاقات', en: 'Human & Relations' },
    subtitle: {
      ar: 'فهم النفس والمشاعر والتواصل والرحمة والحدود الصحية في ضوء القيم الإسلامية والمعرفة النفسية',
      en: 'Understanding emotions, listening, mercy, trust, and healthy boundaries through Islamic ethics and sound human sciences',
    },
    mission: {
      ar: 'مساعدة الإنسان على فهم داخله ومشاعره وبناء علاقات أكثر رحمة ووعياً واحتراماً، عبر مواقف واقعية وأسئلة تأملية تفصل بوضوح بين النص الشرعي والرؤية التربوية والمعرفة النفسية الحديثة.',
      en: 'Help individuals understand their inner world and build compassionate, respectful relationships through realistic scenarios and reflection—keeping scripture distinct from psychological and educational frameworks.',
    },
    whatYouWillFind: {
      ar: [
        'فهم المشاعر والغضب والخوف والضعف البشري دون وصم أو تقليل.',
        'مهارات الإنصات، التعبير الصادق، الاعتذار الواعي، وبناء الثقة والحدود الشخصية.',
        'سيناريوهات حياتية وأسئلة للتفكير الذاتي بدل التلقين والوعظ الجاف.',
        'تمييز واضح بين الإرشاد التربوي العام والعلاج النفسي المتخصص.',
      ],
      en: [
        'Compassionate understanding of emotions, anger, vulnerability, and inner steadiness without stigma.',
        'Practical guides to listening, honest expression, sincere apology, trust, and personal boundaries.',
        'Real-life scenarios and reflective prompts rather than lecturing or moralizing.',
        'Clear distinction between general educational guidance and specialized clinical therapy.',
      ],
    },
    branches: [
      {
        id: 'hr-self',
        title: { ar: 'فهم النفس والمشاعر والأمان الداخلي', en: 'Self-Understanding & Emotional Awareness' },
        summary: {
          ar: 'كيف نفهم مشاعرنا ونسميها ونتعامل مع الضغط والغضب والحزن برحمة واتزان؟',
          en: 'Naming emotions honestly and navigating stress, anger, and grief with steadiness and mercy.',
        },
        focusTopics: {
          ar: ['إدارة الغضب', 'الأمان النفسي', 'الرحمة بالذات', 'الصدق مع النفس'],
          en: ['Navigating anger', 'Emotional safety', 'Self-compassion', 'Inner honesty'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'hr-communication',
        title: { ar: 'فن الإنصات والتواصل والاختلاف', en: 'Listening, Communication & Healthy Disagreement' },
        summary: {
          ar: 'أدوات عملية للحوار المحترم والاختلاف دون تجريح وفن الاعتذار وترميم الثقة.',
          en: 'Practical communication habits for respectful dialogue, sincere apology, and repairing trust.',
        },
        focusTopics: {
          ar: ['الإنصات العميق', 'آداب الاختلاف', 'الاعتذار الناضج', 'ترميم الثقة'],
          en: ['Deep listening', 'Respectful disagreement', 'Mature apology', 'Rebuilding trust'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'hr-boundaries',
        title: { ar: 'الحدود الصحية والصداقة والمودة', en: 'Healthy Boundaries, Friendship & Affection' },
        summary: {
          ar: 'التوازن بين البذل والكرامة، واختيار الصحبة الطيبة، وبناء علاقات آمنة غير مؤذية.',
          en: 'Balancing generosity with dignity, nurturing good companionship, and recognizing healthy boundaries.',
        },
        focusTopics: {
          ar: ['الحدود الشخصية', 'الصداقة الصادقة', 'الحب والمودة', 'الوقاية من الأذى العاطفي'],
          en: ['Personal boundaries', 'True friendship', 'Love & affection', 'Emotional dignity'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
    ],
    specialNotice: {
      type: 'ethics',
      title: { ar: 'حدود الإرشاد التربوي مقابل العلاج النفسي', en: 'Educational Guidance vs. Clinical Therapy' },
      body: {
        ar: 'المحتوى هنا إرشاد معرفي وتربوي عام لا يغني عن المختص النفسي ولا يشخّص حالات أو اضطرابات. عند الأزمات النفسية الحادة أو الخطر، يوجّه الزاهد دائماً إلى مساعدة بشرية متخصصة.',
        en: 'Content here offers general educational guidance—never diagnosis or clinical therapy. In moments of acute psychological distress or danger, Al-Zahid always directs individuals to qualified human professionals.',
      },
    },
    relatedIds: ['family', 'manhood', 'woman'],
    targetPhase: 4,
  },
  {
    id: 'manhood',
    order: 11,
    group: 'human',
    iconKey: 'shield',
    title: { ar: 'موسوعة الرجل والمروءة', en: 'Manhood & Chivalry' },
    shortTitle: { ar: 'الرجل والمروءة', en: 'Manhood & Chivalry' },
    subtitle: {
      ar: 'الرجولة أخلاق ومسؤولية ورحمة وضبط نفس — لا سيطرة ولا استعراض قوة',
      en: 'Manhood as character, responsibility, restraint, and mercy—never domination or arrogance',
    },
    mission: {
      ar: 'إعادة تقديم معاني الرجولة والمروءة عبر القصص والقدوة والمواقف العملية بوصفها نضجاً وأمانة ووفاءً وحفظاً للحقوق واحتراماً للمرأة والآخرين، بعيداً عن الخطاب المتعالي أو التسلط الذكوري.',
      en: 'Explore authentic manhood and chivalry (Muru’ah) through lived stories and noble examples—centering maturity, honesty, self-restraint, accountability, and respect for women and society.',
    },
    whatYouWillFind: {
      ar: [
        'القوة الحقيقية في ضبط النفس عند الغضب وتحمل المسؤولية والصدق والوفاء.',
        'ملف «القوامة» المحوري بمراجعة شرعية متخصصة تميّز الرعاية عن القهر والسيطرة.',
        'العمل والكسب الطيب والإنفاق والأبوة الحانية والمروءة في المواقف اليومية.',
        'خطاب صادق ومحترم يتيح للقارئ اكتشاف المعنى بنفسه دون وعظ أو وصاية.',
      ],
      en: [
        'True strength framed around self-control in anger, accountability, honesty, and keeping promises.',
        'A dedicated, scholar-reviewed Qiwamah dossier distinguishing care and stewardship from domination.',
        'Honest livelihood, ethical provision, tender fatherhood, and everyday chivalry.',
        'Respectful, grounded storytelling that invites self-discovery without lecturing.',
      ],
    },
    branches: [
      {
        id: 'manhood-muruah',
        title: { ar: 'أخلاق المروءة وضبط النفس', en: 'Chivalry, Courage & Self-Restraint' },
        summary: {
          ar: 'الفرق بين الشجاعة والاندفاع، وكيف يواجه الرجل الغضب والضغط بالثبات والرحمة.',
          en: 'Distinguishing courage from recklessness, and meeting anger and pressure with steadiness and mercy.',
        },
        focusTopics: {
          ar: ['ضبط النفس عند الغضب', 'الصدق والأمانة', 'حفظ الحقوق', 'الوفاء بالعهد'],
          en: ['Restraint in anger', 'Truthfulness & trust', 'Upholding rights', 'Keeping commitments'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'manhood-qiwamah',
        title: { ar: 'ملف القوامة الموثّق (رعاية ومسؤولية لا قهر)', en: 'The Qiwamah Dossier (Stewardship, Never Domination)' },
        summary: {
          ar: 'معالجة شرعية وتربوية متخصصة تفكك الخلط بين القوامة والسيطرة أو الإهانة، وتوضح أنها تكليف بالرعاية والإنفاق وحسن المعاشرة والحقوق المتبادلة وفق أقوال أهل العلم الموثوقة.',
          en: 'A specialist-reviewed dossier untangling Qiwamah from control or humiliation—clarifying its meaning as financial responsibility, protective care, kindness, and mutual rights in authentic scholarship.',
        },
        focusTopics: {
          ar: ['السياق القرآني والنبوي', 'التمييز بين الشرع والعادات الخاطئة', 'الحقوق والواجبات المتبادلة', 'الحب ليس امتلاكاً ولا إكراهاً'],
          en: ['Scriptural & prophetic context', 'Distinguishing Shariah from harmful customs', 'Mutual rights & duties', 'Love is never possession or coercion'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'fiqh_opinion', 'editorial_summary', 'human_sciences'],
        editorialNote: {
          ar: 'ملف محوري وحساس يخضع لمراجعة شرعية متخصصة قبل اعتماد أي مادة فيه.',
          en: 'Core sensitive dossier requiring specialist scholarly verification prior to publishing any entry.',
        },
      },
      {
        id: 'manhood-work-fatherhood',
        title: { ar: 'العمل والأبوة والرعاية اليومية', en: 'Livelihood, Fatherhood & Everyday Care' },
        summary: {
          ar: 'الكسب الحلال، الإتقان في العمل، والحضور العاطفي والتربوي الحاني في حياة الأبناء.',
          en: 'Excellence in lawful work paired with warm, present, and compassionate fatherhood.',
        },
        focusTopics: {
          ar: ['إتقان العمل والكسب', 'الأبوة الحانية', 'الشراكة والرحمة في البيت'],
          en: ['Excellence in work', 'Compassionate fatherhood', 'Partnership & mercy at home'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
    ],
    specialNotice: {
      type: 'scholarly',
      title: { ar: 'ميثاق ملف القوامة في الزاهد', en: 'Al-Zahid Charter on the Qiwamah Dossier' },
      body: {
        ar: 'القوامة في المنهج الشرعي الموثّق مسؤولية ورعاية وإنفاق وحسن معاشرة، وليست ملكية للمرأة ولا إذلالاً ولا إلغاءً لإرادتها ولا ترخيصاً بالإكراه أو الظلم. الحب ليس امتلاكاً أو استغلالاً من طرف لآخر.',
        en: 'Within authentic Islamic scholarship, Qiwamah is a duty of care, provision, and honorable companionship—never ownership of a woman, humiliation, erasure of her will, or license for coercion or injustice.',
      },
    },
    relatedIds: ['woman', 'family', 'human-relations'],
    targetPhase: 4,
  },
  {
    id: 'woman',
    order: 12,
    group: 'human',
    iconKey: 'sparkles',
    title: { ar: 'مكانة المرأة في الإسلام', en: 'Status of Women in Islam' },
    shortTitle: { ar: 'مكانة المرأة في الإسلام', en: 'Status of Women in Islam' },
    subtitle: {
      ar: 'كرامة المرأة في القرآن والسنّة، حكمة الستر والحجاب، حقوقها الأصيلة، دورها في بناء الأجيال، ورائدات الحضارة الإسلامية',
      en: 'Women’s dignity in Quran & Sunnah, wisdom of modesty and Hijab, verified rights, building generations, and pioneers of Islamic civilization',
    },
    mission: {
      ar: 'تقديم مرجع أزهري وسطّي موثّق يبرز مكانة المرأة في الإسلام بوصفها أساس المجتمع وصانعة الأجيال، ويكشف حكمة الستر والحجاب والملابس الفضفاضة وتقدير المجتمع لها، ويعرض حقوقها ورائداتها بعيداً عن العادات الظالمة والتشويه.',
      en: 'Present an authoritative, moderate Al-Azhar reference honoring the status of women in Islam as the cornerstone of society and maker of generations—explaining Quranic veneration, the true wisdom of modesty and Hijab, verified rights, and inspiring pioneers.',
    },
    whatYouWillFind: {
      ar: [
        'مكانة المرأة وكرامتها الإنسانية والإيمانية وفق النصوص الشرعية الموثّقة.',
        'العبادة والروحانية والعلم الشرعي والثقافي بخطاب يحترم العقل بلا وصاية.',
        'الحقوق والواجبات والمشاركة في التعليم والعمل والمجتمع بميزان العلم والعدل.',
        'سير نماذج نسائية ملهمة في العلم والطب والوقف والقيادة عبر التاريخ الإسلامي.',
      ],
      en: [
        'Women’s spiritual and human dignity anchored in authenticated Islamic sources.',
        'Worship, spirituality, and scholarship written with respect—free of condescension or gatekeeping.',
        'Verified rights, personal identity, education, vocation, and civic contribution.',
        'Biographies of remarkable Muslim women in scholarship, medicine, philanthropy, and leadership.',
      ],
    },
    branches: [
      {
        id: 'woman-dignity-faith',
        title: { ar: 'الكرامة والروحانية والمعرفة', en: 'Dignity, Spirituality & Knowledge' },
        summary: {
          ar: 'الصلة بالله، التكريم القرآني للمرأة، وحضورها الأصيل في طلب العلم وتعليمه.',
          en: 'Personal devotion, Quranic honoring of women, and their enduring legacy in seeking and teaching knowledge.',
        },
        focusTopics: {
          ar: ['التكريم الإيماني والإنساني', 'العبادة والروحانية', 'المرأة وطلب العلم'],
          en: ['Spiritual dignity', 'Devotion & inner life', 'Women in scholarship'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'woman-rights-agency',
        title: { ar: 'الحقوق والهوية والثقة بالنفس', en: 'Verified Rights, Identity & Confidence' },
        summary: {
          ar: 'عرض موثّق لحقوق المرأة المالية والاجتماعية والإنسانية وتمييز الشرع عن العادات المقيدة.',
          en: 'Documented financial, personal, and social rights in Islamic sources, distinct from restrictive customs.',
        },
        focusTopics: {
          ar: ['الذمة المالية المستقلة', 'الاختيار والكرامة', 'الثقة بالنفس ومواجهة الضغوط'],
          en: ['Financial independence', 'Dignity & agency', 'Confidence under social pressure'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'woman-vocation-society',
        title: { ar: 'التعليم والعمل والمشاركة المجتمعية', en: 'Education, Work & Civic Contribution' },
        summary: {
          ar: 'مساحة متوازنة تناقش الطموح والتعلم والعمل والتوازن الشخصي والأسري باحترام لاختلاف الظروف.',
          en: 'Balanced discussions of education, career, community service, and personal life choices.',
        },
        focusTopics: {
          ar: ['التعلم المستمر', 'العمل والإنجاز', 'المشاركة المجتمعية', 'التحديات والضغوط المعاصرة'],
          en: ['Lifelong learning', 'Vocation & purpose', 'Community service', 'Navigating modern pressures'],
        },
        requiredLayers: ['fiqh_opinion', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'woman-pioneers',
        title: { ar: 'نماذج نسائية ملهمة في التاريخ الإسلامي', en: 'Inspiring Women in Islamic History' },
        summary: {
          ar: 'محدثات وفقيهات ومؤسسات أوقاف وجامعات ورائدات في الخير والإصلاح.',
          en: 'Hadith scholars, jurists, founders of universities and endowments, and pioneers of service.',
        },
        focusTopics: {
          ar: ['أمهات المؤمنين والصحابيات', 'المحدثات والفقيهات', 'رائدات الوقف والعلم'],
          en: ['Mothers of the Believers & Companions', 'Female scholars & jurists', 'Pioneers of endowments & learning'],
        },
        requiredLayers: ['tafsir_commentary', 'editorial_summary'],
      },
    ],
    relatedIds: ['mother', 'family', 'human-relations', 'seerah'],
    targetPhase: 4,
  },
  {
    id: 'mother',
    order: 12.5,
    group: 'human',
    iconKey: 'heart',
    title: { ar: 'مكانة الأم وبرّ الوالدين', en: 'Status of Mothers & Filial Piety' },
    shortTitle: { ar: 'مكانة الأم وبرّ الوالدين', en: 'Mothers & Filial Piety' },
    subtitle: {
      ar: 'مكانتها في القرآن والسنّة الصحيحة، فقه برّها حيّةً ومتوفّاة، فقه الأمومة وتربية الأجيال، وسير السلف، والأدعية الجامعة',
      en: 'Her status in the Quran and authentic Sunnah, jurisprudence of filial devotion, motherhood, verified stories, and supplications',
    },
    mission: {
      ar: 'تقديم مرجع علمي وإنساني موثّق على المنهج الأزهري الوسطي يُبرز مكانة الأم في الوحي والسيرة، ويضبط أحكام برّها في الحياة وبعد الوفاة، ويكرم دورها في تربية الأجيال مع أدعية مأثورة وجامعة.',
      en: 'Provide an authoritative, compassionate Al-Azhar reference illuminating the mother’s rank in Revelation and Seerah, jurisprudence of honoring her living and deceased, motherhood in raising generations, and curated supplications.',
    },
    whatYouWillFind: {
      ar: [
        '٦ محاور مستقلة مرتّبة في صفحات نظيفة دون تداخل: مكانة الأم في القرآن، السنّة والسيرة، فقه البر، فقه الأمومة، أدعية الأم، ومواقف السلف.',
        '١٤ دراسة موثّقة بالشواهد القرآنية والأحاديث الصحيحة من البخاري ومسلم والسنن.',
        '١٢ دعاءً مأثوراً وجامعاً للأم الحيّة والمريضة والمتوفّاة مع الاستماع والنسخ والتصميم في الاستوديو.',
        'ترجمة كاملة إلى ٩ لغات وفهرسة كاملة في البحث الشامل وذاكرة رفيقي.',
      ],
      en: [
        '6 independent pillars organized into clean, separated pages covering Quran, Sunnah, Fiqh, Motherhood, Duas, and Pious Stories.',
        '14 rigorously sourced studies citing verified Quranic verses and authentic Hadiths.',
        '12 curated supplications for living, ill, and deceased mothers with audio playback and Studio export.',
        'Full 9-language support plus Global Search and Rafiqi memory integration.',
      ],
    },
    branches: [
      {
        id: 'quran-status',
        title: { ar: 'مكانة الأم في القرآن الكريم', en: 'The Mother in the Holy Quran' },
        summary: {
          ar: 'الوصية بالوالدين وتخصيص الأم بالوهن والفصال، وسير الأمهات الصالحات في القرآن.',
          en: 'Quranic injunctions, honoring maternal sacrifice, and righteous mothers in Revelation.',
        },
        focusTopics: {
          ar: ['وهناً على وهن', 'أم موسى ومريم وهاجر', 'لا تضار والدة بولدها'],
          en: ['Weakness upon weakness', 'Righteous Quranic mothers', 'Safeguarding maternal rights'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'sunnah-biography',
        title: { ar: 'الأم في السنّة النبوية والسيرة الشريفة', en: 'The Mother in Sunnah & Seerah' },
        summary: {
          ar: 'حديث أمك ثم أمك ثم أمك، والزم رجلها فثم الجنة، ووفاء النبي ﷺ لآمنة وحليمة وأم أيمن.',
          en: 'Thrice-repeated precedence, Paradise by her feet, and Prophetic devotion to maternal figures.',
        },
        focusTopics: {
          ar: ['أمك ثم أمك ثم أمك', 'الزم رجلها فثم الجنة', 'بر الأم غير المسلمة'],
          en: ['Your mother three times', 'Paradise at her feet', 'Honoring a non-Muslim mother'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'fiqh-birr',
        title: { ar: 'فقه برّ الأم وأحكامها في الحياة وبعد الوفاة', en: 'Fiqh of Honoring the Mother' },
        summary: {
          ar: 'ضوابط الطاعة، التوازن بين الأم والزوجة، النفقة والحضانة، والبر بعد الوفاة والتوبة من العقوق.',
          en: 'Bounds of obedience, balance with spouse, maintenance & custody, and devotion after passing.',
        },
        focusTopics: {
          ar: ['التوازن بين الأم والزوجة', 'نفقة وحضانة الأم', 'بر الأم بعد وفاتها'],
          en: ['Mother & spouse balance', 'Maintenance & custody', 'Honoring a deceased mother'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'motherhood-upbringing',
        title: { ar: 'فقه الأمومة وتربية الأجيال وبناء الإنسان', en: 'Motherhood & Raising Generations' },
        summary: {
          ar: 'الأم أول مدرسة للأمان النفسي والعقيدة، وأمهات صنعن أئمة الأمة، والرحمة بالأم المعاصرة.',
          en: 'First school of faith and safety, mothers of great scholars, and care for modern mothers.',
        },
        focusTopics: {
          ar: ['الأمان النفسي في الطفولة', 'أمهات الأئمة', 'دعم الأم المعاصرة'],
          en: ['Early emotional safety', 'Mothers of Imams', 'Supporting modern mothers'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'mother-duas',
        title: { ar: 'أدعية مأثورة وجامعة للأم (حيّةً ومتوفّاة)', en: 'Verified Duas for the Mother' },
        summary: {
          ar: '١٢ دعاءً قرآنياً ونبوياً وجامعاً للأم الحية والمريضة والمتوفاة جاهزة للاستماع والنسخ والاستوديو.',
          en: '12 Quranic, Prophetic, and heartfelt supplications for living, ill, and deceased mothers.',
        },
        focusTopics: {
          ar: ['أدعية للأم الحية', 'أدعية الشفاء للأم', 'أدعية للأم المتوفاة'],
          en: ['Living mother', 'Healing prayers', 'Deceased mother'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'righteous-stories',
        title: { ar: 'مواقف وعِبر موثّقة في برّ الأمهات من سِيَر السلف', en: 'Stories of Filial Piety from the Salaf' },
        summary: {
          ar: 'أويس القرني، ابن عمر مع اليماني، زين العابدين، محمد بن المنكدر، وأبو هريرة مع أمه.',
          en: 'Uwais al-Qarani, Ibn Umar, Zayn al-Abidin, Ibn al-Munkadir, and Abu Hurairah.',
        },
        focusTopics: {
          ar: ['أويس القرني', 'ابن عمر واليماني', 'زين العابدين وابن المنكدر'],
          en: ['Uwais al-Qarani', 'Ibn Umar', 'Zayn al-Abidin & scholars'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
    ],
    relatedIds: ['woman', 'family', 'adhkar', 'seerah'],
    targetPhase: 1,
    stage1Interactive: true,
  },
  {
    id: 'family',
    order: 13,
    group: 'human',
    iconKey: 'home',
    title: { ar: 'موسوعة الأسرة والحياة', en: 'Family & Life' },
    shortTitle: { ar: 'الأسرة والحياة', en: 'Family & Life' },
    subtitle: {
      ar: 'بناء السكن والمودة والرحمة والتربية الواعية وحل الخلافات وصلة الرحم',
      en: 'Cultivating tranquil homes, mutual mercy, thoughtful parenting, conflict resolution, and kinship',
    },
    mission: {
      ar: 'دعم بناء بيوت آمنة قائمة على السكن والمودة والرحمة والإنصاف، من مرحلة الاختيار والتعارف بضوابطه حتى التربية وإدارة الأزمات وصلة الرحم، مع الرفض القاطع لتبرير العنف أو الإهانة باسم الأسرة أو الدين.',
      en: 'Support safe, affectionate homes rooted in mutual kindness—from wise partner selection to parenting, crisis navigation, and kinship—firmly rejecting any justification of abuse or coercion in the name of faith or family.',
    },
    whatYouWillFind: {
      ar: [
        'التعارف والاختيار الواعي وبناء الزواج على الشراكة والرحمة.',
        'حقوق الزوجين وواجباتهما وإدارة الخلافات والأزمات بحكمة وإنصاف.',
        'تربية الأبناء عبر المراحل العمرية وبناء جسور الحوار بين الآباء والأبناء.',
        'صلة الرحم وإدارة البيت بمسؤولية وتكافل وإحالة الحالات الخطرة للمختصين.',
      ],
      en: [
        'Principled courtship, wise compatibility reflection, and building marriage on mercy and partnership.',
        'Mutual spousal rights, constructive disagreement, and navigating household transitions.',
        'Compassionate parenting across ages and nurturing trust between parents and children.',
        'Kinship ethics, shared household stewardship, and clear referrals for urgent family safety needs.',
      ],
    },
    branches: [
      {
        id: 'family-marriage',
        title: { ar: 'الاختيار وبناء المودة والرحمة', en: 'Choosing Wisely & Building Marital Mercy' },
        summary: {
          ar: 'معايير النضج والاختيار والتعارف بضوابطه وتأسيس لغة حوار دافئة بين الزوجين.',
          en: 'Readiness, ethical acquaintance, and establishing warmth, respect, and open dialogue in marriage.',
        },
        focusTopics: {
          ar: ['الاستعداد للزواج', 'التفاهم قبل الارتباط', 'الحقوق والواجبات المتبادلة', 'إدامة المودة'],
          en: ['Readiness for marriage', 'Pre-marital alignment', 'Mutual rights & care', 'Sustaining affection'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'family-parenting',
        title: { ar: 'التربية الواعية والعلاقة بين الأجيال', en: 'Conscious Parenting & Generational Bridges' },
        summary: {
          ar: 'كيف نربي أبناءنا بالقدوة والإنصات والرحمة والحزم الحكيم دون قسوة أو إهمال؟',
          en: 'Raising children with presence, listening, wise boundaries, and living example rather than harshness.',
        },
        focusTopics: {
          ar: ['الطفولة والمراهقة', 'الحوار مع الأبناء', 'غرس القيم بالقدوة', 'التوازن الرقمي في البيت'],
          en: ['Childhood & adolescence', 'Listening to children', 'Values by example', 'Healthy home screen habits'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'family-conflicts',
        title: { ar: 'حل الخلافات والأزمات وصلة الرحم', en: 'Conflict Resolution, Crises & Kinship' },
        summary: {
          ar: 'التعامل العادل مع الخلافات الأسرية، ورفض الأذى والعنف، ورعاية الوالدين وصلة الأرحام.',
          en: 'Fair conflict navigation, zero tolerance for abuse, honoring parents, and caring for extended family.',
        },
        focusTopics: {
          ar: ['أدب الخلاف الزوجي', 'إدارة الأزمات', 'برّ الوالدين وصلة الرحم', 'الحماية والإحالة للمختصين'],
          en: ['Marital conflict ethics', 'Navigating hardship', 'Honoring parents & kin', 'Safety & specialist referral'],
        },
        requiredLayers: ['scripture', 'fiqh_opinion', 'editorial_summary', 'human_sciences'],
      },
    ],
    specialNotice: {
      type: 'ethics',
      title: { ar: 'لا تبرير للعنف أو الإهانة باسم الدين أو الأسرة', en: 'Zero Tolerance for Abuse or Coercion' },
      body: {
        ar: 'يرفض الزاهد أي تبرير للعنف الجسدي أو النفسي أو الإكراه أو الإهانة داخل الأسرة. وفي الحالات الخطرة أو المعقدة نوجّه فوراً للتواصل مع الجهات المتخصصة وخدمات الحماية الأسرية.',
        en: 'Al-Zahid strictly rejects any justification of physical, verbal, or emotional abuse or coercion within the family. Complex or unsafe situations always warrant immediate qualified professional and protective support.',
      },
    },
    relatedIds: ['human-relations', 'woman', 'manhood'],
    targetPhase: 4,
  },
  {
    id: 'ambassador',
    order: 14,
    group: 'human',
    iconKey: 'globe',
    title: { ar: 'أنت السفير', en: 'You Are the Ambassador' },
    shortTitle: { ar: 'أنت السفير', en: 'The Ambassador' },
    subtitle: {
      ar: 'تحويل المعرفة إلى سلوك جميل وقدوة مشرّفة في البيت والعمل والشارع والعالم الرقمي',
      en: 'Turning knowledge into lived character and honorable example at home, work, in public, and online',
    },
    mission: {
      ar: 'مساحة عملية تفاعلية تساعد الإنسان على تمثّل القيم الإسلامية سلوكاً ورفقاً وإتقاناً في تفاصيل اليوم، دون اختزال الأخلاق في نقاط تنافسية سطحية أو مراقبة لتديّن المستخدم.',
      en: 'A practical, reflective space translating Islamic values into everyday courtesy, integrity, and craftsmanship—never reducing ethics to shallow leaderboards or judging personal piety.',
    },
    whatYouWillFind: {
      ar: [
        'مواقف أخلاقية قصيرة من واقع العمل والشارع والبيت والإنترنت تدعو للتفكير والاختيار الواعي.',
        'تحديات عملية يومية لبناء عادات الإحسان والرفق دون نظام نقاط سطحي.',
        'قصص ملهمة من السيرة والتاريخ تُظهر أثر الخلق الحسن في القلوب.',
        'أسئلة تأملية شخصية يحتفظ بها المستخدم لنفسه دون أي رقابة أو تقييم خارجي.',
      ],
      en: [
        'Short ethical scenarios from workplaces, neighborhoods, homes, and online life.',
        'Optional gentle practices in kindness and integrity—free from superficial points or badges.',
        'Historical and Prophetic stories illustrating the quiet power of noble character.',
        'Private reflection prompts free from surveillance or judgment.',
      ],
    },
    branches: [
      {
        id: 'ambassador-workplace',
        title: { ar: 'أخلاق العمل والإتقان والأمانة', en: 'Work, Craftsmanship & Integrity' },
        summary: {
          ar: 'كيف يكون الإتقان وحفظ الأمانة ولطف التعامل مع الزملاء والعملاء عبادةً حقيقية؟',
          en: 'Practicing excellence (Ihsan), honesty, and respect with colleagues and clients every day.',
        },
        focusTopics: {
          ar: ['الإحسان والإتقان', 'الأمانة المهنية', 'العدل في القيادة', 'الرفق في التعامل'],
          en: ['Excellence (Ihsan)', 'Professional trust', 'Fair leadership', 'Workplace courtesy'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'ambassador-public',
        title: { ar: 'الذوق العام والشارع وحسن الجوار', en: 'Civic Courtesy & Good Neighborliness' },
        summary: {
          ar: 'إماطة الأذى، احترام المساحة العامة، لطف الكلام، وحسن الجوار والتعايش.',
          en: 'Caring for shared spaces, gentle speech, neighborhood kindness, and dignified coexistence.',
        },
        focusTopics: {
          ar: ['حقوق الطريق والجوار', 'اللطف مع الغرباء', 'الرفق بالبيئة والحيوان'],
          en: ['Rights of neighbors', 'Kindness to strangers', 'Stewardship of nature & animals'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'ambassador-digital',
        title: { ar: 'أخلاق الحضور الرقمي والإنترنت', en: 'Digital Ethics & Online Presence' },
        summary: {
          ar: 'التثبّت قبل النشر، صيانة الكرامة والخصوصية، وأدب الحوار على شبكات التواصل.',
          en: 'Verifying before sharing, protecting privacy, and practicing dignified discourse online.',
        },
        focusTopics: {
          ar: ['التثبّت من الأخبار', 'أدب التعليق والنقاش', 'حفظ الخصوصية والكرامة'],
          en: ['Verifying claims', 'Respectful online dialogue', 'Protecting privacy & dignity'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
    ],
    relatedIds: ['seerah', 'human-relations', 'youth'],
    targetPhase: 4,
  },
  {
    id: 'youth',
    order: 15,
    group: 'human',
    iconKey: 'flame',
    title: { ar: 'شباب الزاهد', en: 'Al-Zahid Youth' },
    shortTitle: { ar: 'شباب الزاهد', en: 'Al-Zahid Youth' },
    subtitle: {
      ar: 'مساحة قريبة وصادقة تبدأ من أسئلة الشباب الحقيقية حول الهوية والمستقبل والحب والقلق والصلة بالله',
      en: 'An honest, non-preachy space starting from real youth questions on identity, purpose, friendship, anxiety, and God',
    },
    mission: {
      ar: 'مرافقة الشباب بصوت أخ أكبر صادق يحترم عقولهم وتنوع تجاربهم ولا يعاملهم كمشكلة تحتاج إصلاحاً، بل ينطلق من أسئلتهم اليومية حول الهوية والعمل والصداقة والحب واتخاذ القرار ومعنى النجاح.',
      en: 'Walk alongside young adults as a candid, respectful companion—never lecturing or treating youth as a problem to fix, but starting from their real questions about purpose, work, relationships, anxiety, and faith.',
    },
    whatYouWillFind: {
      ar: [
        'حوارات وقصص ومواقف تفاعلية تبدأ من السؤال الواقعي لا من الوعظ المعلّب.',
        'مسارات اختيارية حول الهوية، القلق، الصداقة، الحب الواعي، ومعنى النجاح.',
        'فهم العلاقة بالله بوصفها أماناً ورحمة ورجاءً وتجديداً بعد التعثر.',
        'محتوى مكتوب وصوتي ومرئي متدرج عند توافر الحقوق والتجهيزات.',
      ],
      en: [
        'Stories, honest dialogues, and interactive scenarios starting from lived questions rather than lectures.',
        'Optional learning journeys on identity, anxiety, friendship, mindful love, career, and success.',
        'Exploring relationship with God as safety, mercy, hope, and renewal after stumbling.',
        'Written and multimedia reflections designed for thoughtful reflection.',
      ],
    },
    branches: [
      {
        id: 'youth-identity',
        title: { ar: 'الهوية والمعنى وصناعة القرار', en: 'Identity, Purpose & Decision-Making' },
        summary: {
          ar: 'كيف أكتشف طريقي وسط التشتت والمقارنات؟ وكيف أتخذ قرارات واعية لمستقبلي؟',
          en: 'Finding your footing amid comparison and noise, and making clear-eyed life decisions.',
        },
        focusTopics: {
          ar: ['اكتشاف الذات', 'معنى النجاح الحقيقي', 'مقاومة المقارنة', 'الاختيارات الدراسية والمهنية'],
          en: ['Self-discovery', 'Redefining success', 'Overcoming comparison', 'Study & career choices'],
        },
        requiredLayers: ['editorial_summary', 'human_sciences', 'scripture'],
      },
      {
        id: 'youth-relationships',
        title: { ar: 'الصداقة والحب والحدود الواعية', en: 'Friendship, Love & Mindful Boundaries' },
        summary: {
          ar: 'حوار صريح ومحترم عن المشاعر، الصحبة المؤثرة، النضج العاطفي، والاستعداد للعلاقات المسؤولة.',
          en: 'Candid, respectful reflection on feelings, meaningful friendships, emotional maturity, and responsible love.',
        },
        focusTopics: {
          ar: ['اختيار الصحبة', 'فهم المشاعر بوعي', 'الاحترام والحدود', 'النضج قبل الارتباط'],
          en: ['Choosing companions', 'Understanding feelings', 'Respect & boundaries', 'Readiness for commitment'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'youth-anxiety-god',
        title: { ar: 'القلق والتعثر والعودة إلى الله', en: 'Anxiety, Stumbling & Returning to God' },
        summary: {
          ar: 'حين تثقل الأسئلة أو يشعر الشاب بالتقصير: كيف ننهض بالرجاء والرحمة دون يأس أو جلد للذات؟',
          en: 'When pressure or shortcomings weigh heavy: rising again through mercy and hope without despair.',
        },
        focusTopics: {
          ar: ['التعامل مع القلق', 'التوبة والرجاء', 'الاستمرارية المتوازنة', 'متى أطلب مساعدة مختص؟'],
          en: ['Navigating anxiety', 'Renewal & hope', 'Steady small steps', 'Knowing when to seek support'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
    ],
    relatedIds: ['human-relations', 'manhood', 'ambassador'],
    targetPhase: 4,
  },
  {
    id: 'buds',
    order: 16,
    group: 'human',
    iconKey: 'sprout',
    title: { ar: 'براعم الزاهد', en: 'Al-Zahid Buds' },
    shortTitle: { ar: 'براعم الزاهد', en: 'Al-Zahid Buds' },
    subtitle: {
      ar: 'عالم دافئ وآمن للأطفال والناشئة بأربع فئات عمرية وإشراف ولي الأمر وحماية صارمة للخصوصية',
      en: 'A warm, safe learning space for children and early teens across four age tracks with strict privacy and guardian oversight',
    },
    mission: {
      ar: 'تقديم القيم والقصص والأنشطة والأسئلة اللطيفة للأطفال والناشئة بتدرّج عمري مدروس يحببهم في الله والخير والمعرفة، مع حماية مطلقة للخصوصية وغياب تام للتواصل غير المراقب أو الأساليب الإدمانية.',
      en: 'Nurture curiosity, kindness, and love of God through age-calibrated stories and gentle activities—backed by strict privacy minimization, guardian oversight, and zero addictive mechanics.',
    },
    whatYouWillFind: {
      ar: [
        'أربع فئات عمرية متدرّجة للطفولة: ٣–٥، ٦–٨، ٩–١٠، و١١–١٢ سنة (ولأبنائنا من ١٣+ سنة موسوعة «شباب الزاهد» المستقلة).',
        'قصص مصوّرة وحواديت قبل النوم وأنشطة وألعاب تفاعلية خالية تماماً من التخويف أو الإعلانات.',
        'بوابة إشراف لولي الأمر لمراجعة المحتوى وتحديد الفئة العمرية وتحميل الحواديت أوفلاين.',
        'صفر رسائل خاصة مع غرباء، وحفظ آمن على الجهاز بدون استهلاك متكرر لباقة الإنترنت.',
      ],
      en: [
        'Four progressive childhood tracks: ages 3–5, 6–8, 9–10, and 11–12 (with teens 13+ served by the dedicated Youth Encyclopedia).',
        'Illustrated bedtime stories, interactive games, and gentle lessons completely free of fear or ads.',
        'Guardian oversight tools for reviewing progress, picking age tracks, and saving stories offline.',
        'Zero stranger chat and offline-friendly storage without repeating mobile data downloads.',
      ],
    },
    ageTracks: [
      {
        id: 'buds-3-5',
        range: { ar: '٣ – ٥ سنوات', en: 'Ages 3 – 5' },
        title: { ar: 'براعم الدهشة والمحبة (رياض الأطفال)', en: 'Little Buds of Wonder (Early Years)' },
        description: {
          ar: 'حواديت جدّو حسام المصوّرة القصيرة عن رحمة الله، اللطف مع الأسرة والحيوان، وأذكار صغيرة قبل النوم بصوت دافئ هادئ.',
          en: 'Short illustrated Grandpa Hussam tales about God’s mercy, kindness to family and animals, and gentle bedtime words.',
        },
        approach: { ar: 'حواديت مصوّرة وصوت دافئ مع الوالدين', en: 'Picture stories & warm voice read alongside parents' },
      },
      {
        id: 'buds-6-8',
        range: { ar: '٦ – ٨ سنوات', en: 'Ages 6 – 8' },
        title: { ar: 'المستكشف الصغير وبدايات العبادات', en: 'Young Explorer & First Habits' },
        description: {
          ar: 'قصص القرآن المصوّرة، الوضوء والصلاة بالتدرّج المحبّب، والصدق والأمانة والرفق عبر حكايات وألعاب ممتعة.',
          en: 'Illustrated Quran stories, joyful steps to Wudu and Prayer, and honesty and kindness through playful tales.',
        },
        approach: { ar: 'قصص تفاعلية بتقليب الصفحات وأسئلة لطيفة', en: 'Interactive page-flipping tales & gentle quizzes' },
      },
      {
        id: 'buds-9-10',
        range: { ar: '٩ – ١٠ سنوات', en: 'Ages 9 – 10' },
        title: { ar: 'أبطال القيم وقصص الأنبياء', en: 'Values Heroes & Prophet Stories' },
        description: {
          ar: 'فهم العبادات بحب، حلقات وقصص الأنبياء، الصداقة الصالحة، والاعتماد على النفس من خلال «قواعد ديني» والمهام العملية.',
          en: 'Understanding worship with love, Prophet stories, good friendships, and daily missions in Faith Academy.',
        },
        approach: { ar: 'مهام عملية يومية وتحدّيات نجوم وأوسمة', en: 'Practical daily missions with stars & badges' },
      },
      {
        id: 'buds-11-12',
        range: { ar: '١١ – ١٢ سنة', en: 'Ages 11 – 12' },
        title: { ar: 'النشء الواعي وبناء الشخصية', en: 'Growing Confidence & Character' },
        description: {
          ar: 'مسابقات «يلا نلعب» المتقدمة في التجويد والسيرة والفقه، تنظيم الوقت، والأمان الرقمي تمهيداً للانتقال السلس إلى «شباب الزاهد» من ١٣ سنة.',
          en: 'Advanced Let’s Play challenges in Tajweed, Seerah & Fiqh, time habits, and digital safety preparing smoothly for Youth (13+).',
        },
        approach: { ar: 'تحدّيات ذكية وحوار ناضج يحترم عقلهم', en: 'Smart challenges & thoughtful age-fit dialogue' },
      },
    ],
    branches: [
      {
        id: 'bedtime',
        title: { ar: 'عالم الحكايات', en: 'World of Tales' },
        summary: {
          ar: 'عالم الحكايات المصوّرة للأطفال: ٣٦ حكاية كاملة في ٥ صفحات مصوّرة مع تقليب تلقائي للصفحات أثناء الاستماع بصوت راوٍ دافئ وبلا أغانٍ.',
          en: 'World of Tales: 36 complete 5-page illustrated stories with synchronized auto-page-turning and warm male narration.',
        },
        focusTopics: {
          ar: ['بيت الشجرة', 'أصدقاء الغابة', 'ليالي الفانوس', 'كنوز الحكايات'],
          en: ['Treehouse', 'Forest Friends', 'Lantern Nights', 'Story Treasures'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'quran-stories',
        title: { ar: 'قصص القرآن المصوّرة', en: 'Illustrated Quran' },
        summary: {
          ar: '٢٠ قصة قرآنية مصوّرة بالصفحات المقلّبة تلقائياً مع التلاوة ومهمة البطل واختبار النجوم.',
          en: '20 illustrated picture-book Quran stories with auto page-turning, verse recitation, hero missions, and star quizzes.',
        },
        focusTopics: {
          ar: ['أصحاب الكهف والفيل والنملة والنحلة', 'آسيا وبلقيس وهاجر وذو القرنين ولقمان', 'قراءة مصوّرة ومهام البطل'],
          en: ['Cave Dog, Elephant, Ant & Honeybee', 'Asiyah, Bilqis, Hajar, Dhul-Qarnayn & Luqman', 'Picture-book spreads & hero missions'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'buds-stories',
        title: { ar: 'قصص الأنبياء', en: 'Prophet Stories' },
        summary: {
          ar: 'قصص مصنّفة حسب الفئة العمرية تغرس الرحمة والصدق وحب الله بأسلوب دافئ.',
          en: 'Age-tiered stories nurturing mercy, honesty, and love of God.',
        },
        focusTopics: {
          ar: ['قصص الأنبياء للأطفال', 'حكايات الرحمة والصدق', 'عجائب خلق الله'],
          en: ['Stories of the Prophets for kids', 'Tales of mercy & honesty', 'Wonders of creation'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'quran-cinema',
        title: { ar: 'حلقات الزمن الجميل', en: 'Ramadan Classics' },
        summary: {
          ar: 'كلاسيكيات رمضان الكرتونية وحلقات قصص الأنبياء بالصلصال من الزمن الجميل — مراجعة الأزهر الشريف — مع نصّ مترجم بـ ٩ لغات.',
          en: 'Beloved classic Ramadan animated series and chronological claymation Prophet story episodes — Al-Azhar reviewed — with 9-language scripts.',
        },
        focusTopics: {
          ar: ['كلاسيكيات رمضان (١٠ سلاسل)', 'حلقات قصص الأنبياء بالصلصال', 'علماء المسلمين وآداب المسلم الصغير'],
          en: ['10 Classic Ramadan Series', 'Claymation Prophet Story Episodes', 'Muslim Scholars & Little Muslim Manners'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'academy',
        title: { ar: 'قواعد ديني والمهام', en: 'Faith & Missions' },
        summary: {
          ar: 'أركان الإسلام والإيمان، وخطوات الوضوء والصلاة، ومهام الأحاديث النبوية القصيرة وبطاقات الآداب.',
          en: 'The 5 Pillars of Islam, 6 Pillars of Iman, step-by-step Wudu & Prayer, short Hadith hero missions, and manners cards.',
        },
        focusTopics: {
          ar: ['أركان الإسلام والإيمان', 'تعليم الوضوء والصلاة خطوة بخطوة', 'مهام الأحاديث والأوسمة الذهبية', 'بطاقات آداب البطل الصغير'],
          en: ['5 Pillars of Islam & 6 of Iman', 'Step-by-Step Wudu & Prayer', 'Short Hadith Hero Missions & Medals', 'Little Hero Manners Cards'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'yalla-nalab',
        title: { ar: 'يلا نلعب', en: 'Let’s Play' },
        summary: {
          ar: 'ألعاب إسلامية تفاعلية بالمستويات والمراحل مربوطة بمحفوظات الطفل والموسوعات.',
          en: 'Interactive Islamic games with levels, stages, badges, and encyclopedia links.',
        },
        focusTopics: {
          ar: ['سباق النور وحارس التجويد', 'ميدان المتشابهات ومحقق الفقه', 'التاجر الأمين ومدينة الوقف'],
          en: ['Light Racer & Tajweed Guardian', 'Quran Precision & Fiqh Detective', 'Honest Merchant & Waqf City'],
        },
        requiredLayers: ['scripture', 'editorial_summary', 'human_sciences'],
      },
      {
        id: 'buds-guardian',
        title: { ar: 'بوابة ولي الأمر', en: 'Guardian Portal' },
        summary: {
          ar: 'تحكم كامل لولي الأمر في متابعة تقدّم الطفل ومراجعة الأقسام.',
          en: 'Full guardian visibility to track progress and review sections.',
        },
        focusTopics: {
          ar: ['ضبط الفئة العمرية', 'دليل الحوار الأسري', 'الخصوصية الصفرية للبيانات'],
          en: ['Age-tier controls', 'Parent conversation guide', 'Minimal-data privacy'],
        },
        requiredLayers: ['editorial_summary', 'human_sciences'],
      },
    ],
    specialNotice: {
      type: 'child_safety',
      title: { ar: 'التزام صارم بسلامة الطفل وخصوصيته', en: 'Strict Child Safety & Privacy Guarantee' },
      body: {
        ar: 'براعم الزاهد خالٍ تماماً من الرسائل الخاصة أو التواصل مع الغرباء أو الإعلانات أو آليات الإدمان الرقمي، ويعتمد على تقليل جمع البيانات وإشراف ولي الأمر.',
        en: 'Al-Zahid Buds contains zero private messaging, zero stranger interaction, zero ads, and zero addictive reward mechanics—built around minimal data collection and guardian oversight.',
      },
    },
    relatedIds: ['family', 'youth', 'seerah'],
    targetPhase: 4,
  },

  // =========================================================================
  // GROUP 3: TOOLS, COMMUNITY & PERSONAL SPACES (17–21)
  // =========================================================================
  {
    id: 'studio',
    order: 17,
    group: 'tools',
    iconKey: 'palette',
    title: { ar: 'استوديو الزاهد', en: 'Al-Zahid Studio' },
    shortTitle: { ar: 'استوديو الزاهد', en: 'Al-Zahid Studio' },
    subtitle: {
      ar: 'إنشاء بطاقات ومواد معرفية موثّقة بهوية الزاهد مع ربط إجباري بالمصدر وحقوق الاستخدام',
      en: 'Create verified reflection cards and educational visuals bound to authentic sources and Al-Zahid brand standards',
    },
    mission: {
      ar: 'تمكين المستخدمين والمحررين من تصميم بطاقات آيات وأحاديث واقتباسات وأذكار جميلة وموثّقة تلتزم بهوية الزاهد، مع منع أي تصميم يوحي بأن عبارة بشرية آية أو حديث.',
      en: 'Empower readers and editors to craft dignified verse, hadith, quote, and remembrance cards adhering to Al-Zahid’s visual identity—strictly preventing human sayings from appearing as scripture.',
    },
    whatYouWillFind: {
      ar: [
        'قوالب رسمية متناغمة مع لوحة ألوان الزاهد ولا تشوّه الشعار الرسمي.',
        'ربط تلقائي وإلزامي لكل بطاقة بمصدرها (السورة والآية أو تخريج الحديث أو الكتاب والمؤلف).',
        'تمييز بصري واضح بين قالب الآية وقالب الحديث وقالب الاقتباس البشري.',
        'فحص حقول المصدر والمراجعة وحقوق الاستخدام قبل التصدير أو المشاركة.',
      ],
      en: [
        'Official templates honoring Al-Zahid’s unified color palette and emblem proportions.',
        'Mandatory source binding for every card (Surah/Ayah, Hadith grading, or book & author).',
        'Distinct visual frames separating Quranic verses, Prophetic Hadith, and human reflections.',
        'Pre-publish verification of source, review state, and usage rights.',
      ],
    },
    branches: [
      {
        id: 'studio-scripture',
        title: { ar: 'قوالب الآيات والأحاديث الموثّقة', en: 'Verified Verse & Hadith Templates' },
        summary: {
          ar: 'بطاقات تحفظ قدسية النص وتُظهر توثيق السورة والآية أو الراوي والدرجة أسفل البطاقة.',
          en: 'Dignified layouts preserving textual accuracy with clear Surah/Ayah or Hadith grading citations.',
        },
        focusTopics: {
          ar: ['قالب الآية القرآنية', 'قالب الحديث الصحيح', 'توثيق المصدر تلقائياً'],
          en: ['Quranic verse frame', 'Authenticated Hadith frame', 'Automatic citation footer'],
        },
        requiredLayers: ['scripture'],
      },
      {
        id: 'studio-quotes',
        title: { ar: 'بطاقات الاقتباسات والأذكار والمواد التعليمية', en: 'Quote, Adhkar & Educational Cards' },
        summary: {
          ar: 'تصاميم مخصصة لاقتباسات الكتب والأذكار والمفاهيم التربوية بوسم يميزها عن النص الشرعي.',
          en: 'Distinct templates for attributed book excerpts, supplications, and educational takeaways.',
        },
        focusTopics: {
          ar: ['اقتباس من كتاب موثّق', 'بطاقات الأذكار', 'ملخصات بصرية تعليمية'],
          en: ['Attributed book quotes', 'Remembrance cards', 'Visual learning summaries'],
        },
        requiredLayers: ['tafsir_commentary', 'editorial_summary'],
      },
      {
        id: 'studio-brand',
        title: { ar: 'ضوابط الهوية وحقوق النشر في الاستوديو', en: 'Brand Integrity & Rights Guardrails' },
        summary: {
          ar: 'حماية الشعار الرسمي وألوان الهوية ومنع نشر أي محتوى غير معتمد أو غير مصرح بحقوقه.',
          en: 'Safeguarding the official emblem, color palette, and copyright compliance prior to export.',
        },
        focusTopics: {
          ar: ['حماية الشعار والألوان', 'التحقق من حالة الاعتماد', 'أحجام المشاركة المختلفة'],
          en: ['Emblem & color integrity', 'Approval status check', 'Responsive sharing formats'],
        },
        requiredLayers: ['editorial_summary'],
      },
    ],
    relatedIds: ['quran', 'adhkar', 'community'],
    targetPhase: 5,
  },
  {
    id: 'community',
    order: 18,
    group: 'tools',
    iconKey: 'users',
    title: { ar: 'مجتمع الزاهد', en: 'Al-Zahid Community' },
    shortTitle: { ar: 'مجتمع الزاهد', en: 'Community' },
    subtitle: {
      ar: 'مجتمع معرفي آمن ومحترم للحوار والأسئلة والتأملات مع إشراف وحوكمة وحماية من الانتحال',
      en: 'A safe, moderated knowledge community for thoughtful discussion—where popularity never equals religious validity',
    },
    mission: {
      ar: 'توفير مساحة حوار إنسانية راقية يطرح فيها الأعضاء أسئلتهم وتأملاتهم بملفات شخصية بحد أدنى من البيانات، مع إشراف واعٍ وسياسة مجتمع واضحة تمنع الإساءة والانتحال وتؤكد أن الإعجابات ليست معياراً لصحة المعلومة الدينية.',
      en: 'Foster respectful, privacy-conscious dialogue where members share questions and reflections under active moderation—grounded in the principle that likes and popularity never determine religious truth.',
    },
    whatYouWillFind: {
      ar: [
        'حلقات نقاش مصنفة حسب الموسوعات مع فصل تام بين آراء الأعضاء والمحتوى المعتمد علمياً.',
        'ملفات شخصية بحد أدنى من البيانات، وحفظ ومشاركة وإبلاغ فوري وإشراف مجتمعي.',
        'حماية من الانتحال والرسائل المزعجة وخطاب الكراهية أو التنمر.',
        'لا تُقاس صحة أي معلومة دينية بعدد الإعجابات أو الشعبية.',
      ],
      en: [
        'Topic circles aligned with the encyclopedias, clearly distinguishing member posts from scholar-approved entries.',
        'Minimal-data profiles, bookmarks, sharing, transparent reporting, and human moderation.',
        'Active safeguards against impersonation, spam, harassment, and toxic debate.',
        'Clear visual policy: likes and popularity never validate religious claims.',
      ],
    },
    branches: [
      {
        id: 'community-reflections',
        title: { ar: 'مجالس التدبّر والمشاركة المعرفية', en: 'Reflection & Reading Circles' },
        summary: {
          ar: 'مشاركة الفوائد والخواطر الشخصية المرتبطة بالموسوعات بلغة محترمة وراقية.',
          en: 'Sharing personal takeaways and book reflections in a respectful tone.',
        },
        focusTopics: {
          ar: ['خواطر قراءة', 'تجارب حياتية ملهمة', 'أسئلة للتأمل المشترك'],
          en: ['Reading notes', 'Inspiring lived experiences', 'Shared reflection prompts'],
        },
        requiredLayers: ['editorial_summary'],
      },
      {
        id: 'community-questions',
        title: { ar: 'أسئلة المجتمع والحوار المنضبط', en: 'Community Questions & Guided Dialogue' },
        summary: {
          ar: 'طرح الأسئلة العامة وتوجيهها للمصادر المعتمدة أو لمراجعي المنصة عند الحاجة.',
          en: 'Submitting general questions linked to verified encyclopedia entries or queued for editorial review.',
        },
        focusTopics: {
          ar: ['أسئلة معرفية عامة', 'ربط الإجابة بالموسوعة', 'إحالة المسائل الخاصة للمختصين'],
          en: ['General knowledge Q&A', 'Linking to verified entries', 'Referring private cases to specialists'],
        },
        requiredLayers: ['editorial_summary'],
      },
      {
        id: 'community-charter',
        title: { ar: 'ميثاق المجتمع والإبلاغ والإشراف', en: 'Community Charter, Reporting & Moderation' },
        summary: {
          ar: 'القواعد الواضحة لحماية الأعضاء ومنع الفتاوى العشوائية والانتحال والمحتوى المسيء.',
          en: 'Transparent standards safeguarding members against impersonation, unverified fatwas, and abuse.',
        },
        focusTopics: {
          ar: ['آداب الحوار', 'آلية الإبلاغ السريع', 'الشعبية ليست معياراً للصحة الدينية'],
          en: ['Dialogue etiquette', 'Rapid reporting', 'Popularity is never religious authority'],
        },
        requiredLayers: ['editorial_summary'],
      },
    ],
    relatedIds: ['ambassador', 'studio', 'companion'],
    targetPhase: 5,
  },
  {
    id: 'companion',
    order: 19,
    group: 'tools',
    iconKey: 'message-square-quote',
    title: { ar: 'رفيقي — المرشد المعرفي الموثّق', en: 'Rafiqi — Verified Knowledge Companion' },
    shortTitle: { ar: 'رفيقي', en: 'Rafiqi' },
    subtitle: {
      ar: 'مساعد معرفي يعتمد على الاسترجاع الموثّق (RAG) من المصادر المعتمدة فقط، ولا يختلق نصاً ولا يفتي',
      en: 'A retrieval-grounded (RAG) knowledge assistant drawing strictly from approved sources—never fabricating texts or fatwas',
    },
    mission: {
      ar: 'بناء مساعد معرفي منضبط يبحث أولاً داخل قاعدة المصادر المعتمدة في الزاهد، يذكر المرجع بوضوح، يفصل النص عن الشرح والرأي، ويقول صراحة «لا تتوفر لدي إجابة موثّقة» عندما لا يجد مصدراً معتمداً.',
      en: 'Provide a disciplined knowledge guide that retrieves strictly from Al-Zahid’s approved repository, cites every reference, separates scripture from commentary, and states candidly whenever a verified answer is unavailable.',
    },
    whatYouWillFind: {
      ar: [
        'استرجاع موثّق (RAG) من المواد التي بلغت حالة «معتمد» فقط عبر طبقة خلفية آمنة.',
        'إبراز المرجع الدقيق والتمييز التلقائي بين النص الشرعي والشرح والرأي والتلخيص.',
        'التصريح الصريح عند غياب المعلومة الموثّقة دون اختلاق آية أو حديث أو نسبة قول.',
        'حدود أخلاقية صارمة: ليس مفتياً ولا عالماً ولا معالجاً نفسياً، ويحترم خصوصية المستخدم.',
      ],
      en: [
        'Strict Retrieval-Augmented Generation (RAG) scoped exclusively to Approved entries via a secure backend.',
        'Explicit source citations separating scriptural text, commentary, juristic opinion, and summary.',
        'Honest disclosure when verified information is absent—never inventing verses, hadith, or attributions.',
        'Clear ethical guardrails: never claims to be a mufti, scholar, or clinical therapist.',
      ],
    },
    branches: [
      {
        id: 'companion-rag',
        title: { ar: 'آلية الاسترجاع الموثّق (RAG)', en: 'Verified Retrieval Architecture (RAG)' },
        summary: {
          ar: 'كيف يبحث رفيق الزاهد في المصادر المعتمدة أولاً ويقيد الإجابة بالمرجع المسترجع؟',
          en: 'How Al-Zahid Companion queries approved sources first and grounds every response in retrieved citations.',
        },
        focusTopics: {
          ar: ['مصادر معتمدة فقط', 'توثيق المرجع في كل إجابة', 'عرض الخلاف المعتبر بإنصاف'],
          en: ['Approved sources only', 'Per-answer citation trail', 'Fair view of scholarly differences'],
        },
        requiredLayers: ['scripture', 'tafsir_commentary', 'fiqh_opinion', 'editorial_summary'],
      },
      {
        id: 'companion-boundaries',
        title: { ar: 'ميثاق الأمان والحدود الشرعية والنفسية', en: 'Safety, Jurisprudential & Psychological Guardrails' },
        summary: {
          ar: 'الامتناع عن الفتاوى الشخصية الملزمة والتشخيص النفسي، والإحالة الواضحة لأهل الاختصاص.',
          en: 'Refusing binding personal fatwas and clinical diagnosis while offering clear specialist referrals.',
        },
        focusTopics: {
          ar: ['عدم إصدار فتوى شخصية', 'عدم التشخيص النفسي', 'حماية خصوصية المحادثات'],
          en: ['No personal fatwas', 'No clinical diagnosis', 'Strict conversation privacy'],
        },
        requiredLayers: ['editorial_summary', 'human_sciences'],
      },
    ],
    specialNotice: {
      type: 'ai_boundary',
      title: { ar: 'موعد التفعيل التقني — المرحلة الخامسة', en: 'Technical Activation — Stage 5' },
      body: {
        ar: 'تُفعَّل المحادثة الفعلية مع «رفيق الزاهد» في المرحلة الخامسة عبر خادم خلفي آمن ومرتبط بقاعدة المصادر المعتمدة (RAG)، لضمان عدم توليد أي إجابة حرة غير موثّقة.',
        en: 'Live conversation with Al-Zahid Companion will be activated in Stage 5 via a secure backend connected to the approved RAG knowledge base, ensuring zero ungrounded freeform generation.',
      },
    },
    relatedIds: ['global-search', 'fiqh', 'human-relations'],
    targetPhase: 5,
  },
  {
    id: 'my-library',
    order: 20,
    group: 'tools',
    iconKey: 'bookmark',
    title: { ar: 'مكتبتي ومساحتي الشخصية', en: 'My Library & Personal Space' },
    shortTitle: { ar: 'مكتبتي', en: 'My Library' },
    subtitle: {
      ar: 'محفوظاتك وعلاماتك المرجعية وإعدادات القراءة والخصوصية والتحكم الكامل في بياناتك',
      en: 'Your saved encyclopedias, bookmarks, reading comfort settings, and full privacy control',
    },
    mission: {
      ar: 'مساحة شخصية منظّمة تحفظ فيها ما يهمك من الموسوعات والأقسام والمواد، وتضبط فيها مظهر القراءة وحجم الخط وإعدادات الخصوصية بكل شفافية وتحكم.',
      en: 'An organized personal shelf where you save encyclopedias, branches, and bookmarks while controlling reading comfort and data privacy.',
    },
    whatYouWillFind: {
      ar: [
        'حفظ سريع للموسوعات والأقسام والرجوع إليها بنقرة واحدة (يعمل محلياً الآن).',
        'إعدادات راحة القراءة: حجم الخط، الوضع النهاري/الليلي، واللغة.',
        'تحكم كامل في الخصوصية مع إمكانية مسح البيانات المحلية في أي لحظة.',
        'في المراحل القادمة: مزامنة سحابية، موضع قراءة القرآن، وقوائم دراسة مخصصة.',
      ],
      en: [
        'Quick bookmarking of encyclopedias and branches (active locally right now).',
        'Reading comfort controls: text size, Day/Night mode, and language switching.',
        'Full privacy control with one-click local bookmark clearing.',
        'Upcoming stages: cross-device sync, Quran reading position, and custom study lists.',
      ],
    },
    branches: [
      {
        id: 'mylibrary-saved',
        title: { ar: 'المحفوظات والعلامات المرجعية', en: 'Saved Items & Bookmarks' },
        summary: { ar: 'إدارة الموسوعات والأقسام المحفوظة للوصول السريع.', en: 'Manage saved encyclopedias and branches.' },
        focusTopics: { ar: ['الموسوعات المفضلة', 'الأقسام المحفوظة'], en: ['Favorite encyclopedias', 'Saved sections'] },
        requiredLayers: ['editorial_summary'],
      },
      {
        id: 'mylibrary-preferences',
        title: { ar: 'تفضيلات القراءة والخصوصية', en: 'Reading & Privacy Controls' },
        summary: { ar: 'تخصيص حجم الخط والوضع اللوني وإدارة البيانات المحفوظة.', en: 'Adjust reading scale, theme, and stored data.' },
        focusTopics: { ar: ['حجم الخط', 'الوضع الليلي والنهاري', 'مسح البيانات المحلية'], en: ['Font scale', 'Day & Night mode', 'Clear local data'] },
        requiredLayers: ['editorial_summary'],
      },
    ],
    relatedIds: ['quran', 'library', 'global-search'],
    targetPhase: 1,
    stage1Interactive: true,
  },
  {
    id: 'global-search',
    order: 21,
    group: 'tools',
    iconKey: 'search',
    title: { ar: 'البحث الشامل', en: 'Comprehensive Search' },
    shortTitle: { ar: 'البحث الشامل', en: 'Global Search' },
    subtitle: {
      ar: 'بحث سريع بالعربية والإنجليزية عبر جميع الموسوعات والأقسام مع فلاتر واضحة ونتائج موثّقة',
      en: 'Fast Arabic and English search across all encyclopedias and sections with clean filters and clear links',
    },
    mission: {
      ar: 'توفير مدخل بحث واحد دقيق يدعم العربية والإنجليزية ومعالجة الأخطاء الإملائية الشائعة دون تغيير المعنى، ويفلتر النتائج حسب الموسوعة والمجموعة ونوع المحتوى.',
      en: 'Offer a single, responsive search gateway supporting Arabic and English normalization, group filters, and direct navigation to verified sections.',
    },
    whatYouWillFind: {
      ar: [
        'بحث فوري وشامل في القرآن الكريم والأحاديث النبوية والتفسير وجميع الموسوعات والكتب.',
        'معالجة ذكية لهمزات العربية والتاء المربوطة والألف المقصورة والتشكيل والجذور.',
        'أساليب بحث متقدمة: البحث الذكي، العبارة المطابقة، العناوين فقط، والمحاضرات الصوتية.',
        'فلاتر دقيقة حسب القسم والمصدر مع تمييز كلمات البحث داخل النتائج.',
      ],
      en: [
        'Instant comprehensive search across the Holy Quran, Hadith, Tafsir, and all encyclopedias and books.',
        'Smart Arabic normalization, root analysis, and typo-tolerant matching.',
        'Advanced search modes: Smart, Exact Phrase, Titles Only, and Audio Lectures.',
        'Domain filters with live counts and highlighted keyword excerpts.',
      ],
    },
    branches: [],
    relatedIds: ['quran', 'hadith', 'companion'],
    targetPhase: 1,
    stage1Interactive: true,
  },
  {
    id: 'tazkiyah',
    order: 22,
    group: 'islamic',
    iconKey: 'heart',
    title: { ar: 'التزكية والأخلاق وبناء النفس', en: 'Tazkiyah, Ethics & Heart Purification' },
    shortTitle: { ar: 'التزكية والأخلاق', en: 'Tazkiyah & Ethics' },
    subtitle: {
      ar: 'حِكَم وأقوال مأثورة، موسوعة الطريق إلى الله، موسوعة الآداب والأخلاق النبوية، الزهد الحقيقي والتوكل، أخلاق النبي والصحابة، مراتب النفس، بطاقات علاج القلوب، ومسارات عملية',
      en: 'Wisdom & Memorable Sayings, Path to Allah, Prophetic Etiquette, True Zuhd & Tawakkul, Levels of the Soul, Heart Healing Cards, Practical Tracks & Quiz',
    },
    mission: {
      ar: 'تقديم منهج تزكيةٍ وأخلاقٍ متوازنٍ يقوم على روح «الزاهد» (الزهد ليس فراغ اليد من الدنيا بل فراغ القلب منها)، والجمع بين التوكل الصادق وعمارة الأرض، والحِكم والأقوال المأثورة، والآداب النبوية اليومية، وبناء النفس عبر مراتبها السبع بالقرآن والسنّة الصحيحة.',
      en: 'Deliver a balanced Quran-and-Sunnah curriculum of Wisdom & Memorable Sayings, everyday Prophetic etiquette, Zuhd, active Tawakkul, Prophetic and Sahabah ethics, the 7 levels of the soul, heart-healing cards, and practical daily transformation.',
    },
    whatYouWillFind: {
      ar: [
        'قسم «حِكَم وأقوال مأثورة» — جواهر موثّقة للخلفاء الراشدين والصحابة والأئمة والشيخ محمد متولي الشعراوي بالصوت وحفظ البطاقة والمشاركة والربط المباشر بالاستوديو.',
        'موسوعة الطريق إلى الله — عبادة المحبّة لذاته، التوبة والإنابة، الأنس والشوق والرضا، الإخلاص والمراقبة، والتوكل والافتقار.',
        'موسوعة الآداب والأخلاق النبوية — هدي النبي ﷺ في الطعام والسلام والمجالس والجوار والعمل والبيت والتواصل الرقمي مع اختبار تفاعلي.',
        'الزهد في منظور «الزاهد»، الفرق بين التوكل والتواكل، خريطة مراتب النفس، بطاقات علاج أمراض القلوب، ومسارات التزكية العملية.',
      ],
      en: [
        'Wisdom & Memorable Sayings — verified sayings from the Caliphs, Companions, Classical Imams & Sheikh Al-Shaarawi with audio, HD card saving, instant share, and direct Studio handoff.',
        'Path to Allah Encyclopedia — loving Allah, repentance, intimacy, longing, contentment, sincerity, and heart deeds anchored in Quran & Sunnah.',
        'Prophetic Etiquette & Ethics — guidance for dining, greetings, speech, neighbors, road ethics, work mastery, family mercy, and digital conduct with an interactive quiz.',
        'Al-Zahid’s true philosophy of Zuhd, Tawakkul vs. Tawakul, Levels of the Soul map, Heart Healing Cards, and practical tracks.',
      ],
    },
    branches: [
      {
        id: 'wisdom-sayings',
        title: { ar: 'حِكَم وأقوال مأثورة', en: 'Wisdom & Memorable Sayings' },
        summary: {
          ar: 'جواهر موثّقة في الزهد والرقائق، الرضا واليقين، الرزق والبركة، الدنيا والآخرة، حسن الخلق والصحبة، الصبر والفرج وجبر الخواطر، العلم والهمة، وجواهر الشيخ محمد متولي الشعراوي — مع حكمة اليوم والاستماع وحفظ البطاقة والمشاركة.',
          en: 'Verified gems on Zuhd, contentment & Yaqeen, sustenance & Barakah, time & eternity, character & companionship, patience & relief, knowledge & action, and gems of Sheikh Al-Shaarawi—with Daily Wisdom, audio, HD card saving & Studio.',
        },
        focusTopics: {
          ar: ['حكمة اليوم والمفضلة', 'الزهد والرضا والرزق والصبر وجبر الخواطر', 'أقوال الخلفاء والصحابة والأئمة', 'جواهر الشيخ محمد متولي الشعراوي'],
          en: ['Daily Wisdom & Bookmarks', 'Zuhd, Contentment, Sustenance & Patience', 'Caliphs, Companions & Imams', 'Gems of Sheikh Al-Shaarawi'],
        },
        requiredLayers: ['editorial_summary'],
      },
      {
        id: 'path-to-allah',
        title: { ar: 'موسوعة الطريق إلى الله', en: 'Path to Allah Encyclopedia' },
        summary: {
          ar: 'عبادة المحبّة لذاته، التوبة والإنابة، الأنس والشوق والرضا، الإخلاص والمراقبة، التوكّل والافتقار، الشكر والصبر، الحياء والخشوع، وأعمال القلوب المنجية بضوابط الكتاب والسنّة.',
          en: 'Loving Allah for Himself, repentance & turning back, intimacy, longing, contentment, sincerity, Tawakkul, gratitude, modesty, and saving heart deeds anchored in Quran & Sahih Sunnah.',
        },
        focusTopics: {
          ar: ['عبادة المحبّة لذاته', 'الأنس والشوق والرضا', 'التوبة والإخلاص والتوكّل', 'أعمال القلوب المنجية'],
          en: ['Loving Allah for Himself', 'Intimacy, Longing & Rida', 'Tawbah, Ikhlas & Tawakkul', 'Saving Heart Deeds'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'prophetic-adab',
        title: { ar: 'موسوعة الآداب والأخلاق النبوية', en: 'Prophetic Etiquette & Ethics' },
        summary: {
          ar: 'هدي النبي ﷺ في الطعام والشراب، السلام والاستئذان، المجالس واللسان، الجوار والضيافة، الطريق، العمل والإتقان، البيت والرحمة، عيادة المريض، الرفق بالحيوان والبيئة، والتواصل الرقمي — مع اختبار الآداب النبوية التفاعلي وشهادة تقدير.',
          en: 'Prophetic guidance for dining, greetings & permission, speech & gatherings, neighbors & hospitality, road etiquette, work mastery, family mercy, visiting the sick, animals & nature, and digital conduct — plus an interactive quiz with certificate.',
        },
        focusTopics: {
          ar: ['آداب الطعام والسلام والاستئذان', 'آداب المجالس والجوار والضيافة', 'آداب الطريق والعمل والتواصل الرقمي', 'اختبار الآداب والأخلاق النبوية التفاعلي'],
          en: ['Dining, Greeting & Permission', 'Gatherings, Neighbors & Hospitality', 'Road, Work & Digital Adab', 'Interactive Prophetic Etiquette Quiz'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'zahid-tawakkul',
        title: { ar: 'الزهد الحقيقي والتوكّل مقابل التواكل', en: 'True Zuhd & Tawakkul vs. Tawakul' },
        summary: {
          ar: 'فراغ القلب لا فراغ اليد، التوكل بالأسباب، العبادة وعمارة الأرض، والقناعة والهمة.',
          en: 'Detachment of the heart not the hand, active Tawakkul, worship with work, and noble ambition.',
        },
        focusTopics: {
          ar: ['الزهد في منظور الزاهد', 'التوكّل مقابل التواكل', 'العبادة وعمارة الأرض', 'القناعة والهمّة'],
          en: ['True Zuhd', 'Tawakkul vs. Tawakul', 'Worship & Work', 'Contentment & Ambition'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'prophetic-ethics',
        title: { ar: 'أخلاق النبي ﷺ والفرسان والصحابة', en: 'Prophetic, Chivalry & Sahabah Ethics' },
        summary: {
          ar: 'الأخلاق واجهة الإسلام، القدوة النبوية، المروءة وأخلاق الفرسان، وتراحم الصحابة وأسرهم.',
          en: 'Ethics as the soul of Islam, Prophetic model, Islamic chivalry, and Companion brotherhood & family mercy.',
        },
        focusTopics: {
          ar: ['الأخلاق روح الإسلام', 'ولكم في رسول الله أسوة حسنة', 'أخلاق الفرسان والمروءة', 'أخلاق الصحابة'],
          en: ['Ethics in Islam', 'Prophetic Example', 'Chivalry & Muru’ah', 'Companions’ Character'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'soul-levels',
        title: { ar: 'مراتب النفس السبع وبناء العلاقة بالله', en: '7 Levels of the Soul & Daily Ascent' },
        summary: {
          ar: 'الأمارة، اللوّامة، الملهَمة، المطمئنة، الراضية، المرضية، الكاملة، والتحكم في النفس وتقوية العلاقة بالله.',
          en: 'Complete map of the 7 stages of the Nafs, controlling anger & ego, and daily ascent toward Allah.',
        },
        focusTopics: {
          ar: ['مراتب النفس السبع', 'التحكم في النفس والغضب', 'كيف تقوّي علاقتك بالله؟', 'مقامات الإخلاص والتوبة'],
          en: ['7 Soul Levels', 'Self-Control & Anger', 'Closer to Allah Daily', 'Sincerity & Repentance'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'heart-cards',
        title: { ar: 'بطاقات علاج أمراض القلوب (١٠ بطاقات)', en: 'Heart Healing Cards (10 Cards)' },
        summary: {
          ar: 'تشخيص القلق والغفلة والحسد والكبر والغضب والتسويف والغيبة واليأس مع تنزيل HD وPDF.',
          en: 'Diagnose and cure anxiety, heedlessness, envy, pride, anger, procrastination, and despair with PNG/PDF export.',
        },
        focusTopics: {
          ar: ['علاج القلق والضيق', 'علاج الغضب والحسد', 'علاج التسويف والغفلة', 'علاج اليأس من المغفرة'],
          en: ['Anxiety Cure', 'Anger & Envy', 'Procrastination', 'Hope & Repentance'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'tazkiyah-tracks',
        title: { ar: 'مسارات التزكية العملية (٧ أيام)', en: '7-Day Practical Tazkiyah Tracks' },
        summary: {
          ar: 'خطة يومية متدرّجة بالورد والموقف النبوي والتدريب العملي مع حفظ الإنجاز.',
          en: 'Step-by-step daily plan combining Wird, Prophetic example, and practical action with progress tracking.',
        },
        focusTopics: {
          ar: ['الخشوع في الصلاة', 'سلامة الصدر وجبر الخاطر', 'برّ الوالدين', 'الصبر والسكينة'],
          en: ['Khushu in Prayer', 'Sound Heart & Kindness', 'Honoring Parents', 'Patience & Serenity'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
      {
        id: 'tazkiyah-quiz',
        title: { ar: 'اختبار الوعي القلبي والأخلاقي (١٢ سؤالاً)', en: 'Heart & Ethics Awareness Quiz (12)' },
        summary: {
          ar: '١٢ سؤالاً تفاعلياً مع التفسير العلمي الفوري والانتقال للملف الموثّق.',
          en: '12 interactive questions with instant scholarly explanations and direct dossier links.',
        },
        focusTopics: {
          ar: ['حقيقة الزهد', 'التوكّل والتواكل', 'مراتب النفس', 'أخلاق الفرسان'],
          en: ['True Zuhd', 'Tawakkul', 'Soul Levels', 'Chivalry Ethics'],
        },
        requiredLayers: ['scripture', 'editorial_summary'],
      },
    ],
    relatedIds: ['adhkar', 'hadith', 'quran', 'yaqeen', 'seerah'],
    targetPhase: 1,
    stage1Interactive: true,
  },
];

export const ENCYCLOPEDIA_MAP: Record<string, EncyclopediaDefinition> = Object.fromEntries(
  ENCYCLOPEDIAS.map((item) => [item.id, item])
);

export function normalizeArabic(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // remove tashkeel
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .trim();
}
