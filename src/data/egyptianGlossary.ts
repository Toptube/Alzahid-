import type { ChatbotSettingsConfig, EgyptianGlossaryEntry } from '../types/zahed';

/**
 * Default Egyptian Colloquial -> Formal Arabic Glossary
 * Used by «المساعد الزاهد» (Zero-API local engine) to bridge natural everyday
 * Egyptian questions directly to verified formal scholarly entries inside Al-Zahid.
 * Super Admins & Editors can expand, edit, or reset this glossary live in Admin CMS.
 */
export const DEFAULT_EGYPTIAN_GLOSSARY: EgyptianGlossaryEntry[] = [
  // Everyday Egyptian conversational question words
  { colloquial: 'عايز', formalTerms: ['اريد', 'اطلب', 'ابحث'] },
  { colloquial: 'عاوز', formalTerms: ['اريد', 'اطلب', 'ابحث'] },
  { colloquial: 'عايزة', formalTerms: ['اريد', 'اطلب', 'ابحث'] },
  { colloquial: 'ازاي', formalTerms: ['كيف', 'طريقة', 'منهج', 'آداب'] },
  { colloquial: 'إزاي', formalTerms: ['كيف', 'طريقة', 'منهج', 'آداب'] },
  { colloquial: 'ليه', formalTerms: ['لماذا', 'حكمة', 'سبب'] },
  { colloquial: 'فين', formalTerms: ['اين', 'موسوعة', 'قسم', 'بحث'] },
  { colloquial: 'ايه', formalTerms: ['ما', 'معنى', 'تعريف'] },
  { colloquial: 'إيه', formalTerms: ['ما', 'معنى', 'تعريف'] },
  { colloquial: 'يعني ايه', formalTerms: ['معنى', 'تفسير', 'تعريف'] },
  { colloquial: 'امتى', formalTerms: ['متى', 'وقت', 'مواقيت'] },
  { colloquial: 'مين', formalTerms: ['من', 'سيرة', 'تراجم'] },
  { colloquial: 'عشان', formalTerms: ['لاجل', 'بسبب', 'حكمة'] },
  { colloquial: 'علشان', formalTerms: ['لاجل', 'بسبب', 'حكمة'] },
  { colloquial: 'كويس', formalTerms: ['حسن', 'طيب', 'صحيح', 'جيد'] },
  { colloquial: 'حاجة', formalTerms: ['امر', 'شيء', 'موضوع'] },

  // Emotional & inner-life Egyptian expressions -> Adhkar, Companion, Human Relations, Faith
  { colloquial: 'مخنوق', formalTerms: ['هم', 'كرب', 'سكينة', 'طمأنينة', 'ذكر', 'دعاء', 'نفس'] },
  { colloquial: 'تعبان', formalTerms: ['هم', 'كرب', 'صبر', 'سكينة', 'طمأنينة', 'دعاء'] },
  { colloquial: 'زعلان', formalTerms: ['حزن', 'هم', 'طمأنينة', 'ذكر', 'رفيق'] },
  { colloquial: 'متضايق', formalTerms: ['هم', 'كرب', 'سكينة', 'ذكر', 'صبر'] },
  { colloquial: 'قلقان', formalTerms: ['قلق', 'طمأنينة', 'ذكر', 'توكل', 'سكينة'] },
  { colloquial: 'خايف', formalTerms: ['خوف', 'امان', 'توكل', 'ذكر', 'ايمان'] },
  { colloquial: 'مهموم', formalTerms: ['هم', 'كرب', 'دعاء', 'اذكار', 'طمأنينة'] },
  { colloquial: 'تايه', formalTerms: ['هداية', 'طريق', 'معرفة', 'شباب', 'بداية'] },
  { colloquial: 'حاسس بفتور', formalTerms: ['فتور', 'ايمان', 'عبادة', 'ذكر', 'ثبات'] },
  { colloquial: 'زهقت', formalTerms: ['صبر', 'همة', 'ثبات', 'طمأنينة'] },
  { colloquial: 'ارتاح', formalTerms: ['طمأنينة', 'سكينة', 'راحة', 'ذكر'] },

  // Worship, Quran, Tafsir, Hadith, Fiqh, Aqidah
  { colloquial: 'ربنا', formalTerms: ['الله', 'عقيدة', 'توحيد', 'اسماء الله', 'ايمان'] },
  { colloquial: 'اصلي', formalTerms: ['صلاة', 'عبادات', 'فقه', 'وضوء', 'أركان الصلاة'] },
  { colloquial: 'صلاه', formalTerms: ['صلاة', 'فقه', 'عبادات', 'أركان الصلاة', 'خشوع'] },
  { colloquial: 'الصلاة', formalTerms: ['صلاة', 'فقه', 'عبادات', 'أركان الصلاة', 'خشوع'] },
  { colloquial: 'كيفية الصلاة', formalTerms: ['صفة الصلاة', 'أركان الصلاة', 'شروط الصلاة', 'فقه العبادات'] },
  { colloquial: 'طهارة', formalTerms: ['الطهارة', 'وضوء', 'غسل', 'تيمم', 'فقه العبادات'] },
  { colloquial: 'الطهارة', formalTerms: ['الطهارة', 'الوضوء', 'الغسل', 'التيمم', 'فقه العبادات'] },
  { colloquial: 'كيفية الطهارة', formalTerms: ['أحكام الطهارة', 'الوضوء', 'الغسل', 'التيمم', 'فقه العبادات'] },
  { colloquial: 'اتوضى', formalTerms: ['وضوء', 'طهارة', 'فقه العبادات', 'أحكام الطهارة'] },
  { colloquial: 'اتوضا', formalTerms: ['وضوء', 'طهارة', 'فقه العبادات', 'أحكام الطهارة'] },
  { colloquial: 'الوضوء', formalTerms: ['وضوء', 'طهارة', 'فقه العبادات', 'أحكام الطهارة'] },
  { colloquial: 'وضوء', formalTerms: ['الوضوء', 'الطهارة', 'فقه العبادات'] },
  { colloquial: 'غسل', formalTerms: ['الغسل', 'الطهارة', 'جنابة', 'فقه العبادات'] },
  { colloquial: 'اغتسال', formalTerms: ['الغسل', 'الطهارة', 'جنابة', 'فقه العبادات'] },
  { colloquial: 'جنابة', formalTerms: ['الغسل', 'الطهارة', 'الحدث الأكبر', 'فقه العبادات'] },
  { colloquial: 'نجاسة', formalTerms: ['الطهارة', 'إزالة النجاسة', 'فقه العبادات'] },
  { colloquial: 'تيمم', formalTerms: ['التيمم', 'الطهارة', 'الوضوء', 'فقه العبادات'] },
  { colloquial: 'wudu', formalTerms: ['Purification', 'Wudu', 'Taharah', 'Fiqh'] },
  { colloquial: 'ablution', formalTerms: ['Purification', 'Wudu', 'Taharah', 'Ghusl'] },
  { colloquial: 'purification', formalTerms: ['Purification', 'Taharah', 'Wudu', 'Ghusl', 'Tayammum'] },
  { colloquial: 'prayer', formalTerms: ['Salah', 'Prayer', 'Pillars', 'Worship'] },
  { colloquial: 'مصحف', formalTerms: ['قرآن', 'مصحف', 'سورة', 'آية', 'مجمع الملك فهد'] },
  { colloquial: 'قران', formalTerms: ['قرآن', 'مصحف', 'سورة', 'تلاوة', 'تفسير'] },
  { colloquial: 'الشعراوي', formalTerms: ['تفسير', 'خواطر', 'تدبر', 'قرآن'] },
  { colloquial: 'ابن كثير', formalTerms: ['تفسير', 'ابن كثير', 'قرآن', 'بالمأثور'] },
  { colloquial: 'حديث', formalTerms: ['حديث', 'سنة', 'صحيح البخاري', 'صحيح مسلم', 'تخريج'] },
  { colloquial: 'سنة', formalTerms: ['حديث', 'سنة', 'سيرة', 'نبوية'] },
  { colloquial: 'الرسول', formalTerms: ['النبي', 'سيرة', 'محمد', 'شمائل', 'نبوية'] },
  { colloquial: 'النبي', formalTerms: ['النبي', 'سيرة', 'شمائل', 'نبوية', 'ابن هشام'] },
  { colloquial: 'اذكار', formalTerms: ['اذكار', 'ادعية', 'صباح', 'مساء', 'نووي', 'ذكر'] },
  { colloquial: 'دعاء', formalTerms: ['ادعية', 'دعاء', 'اذكار', 'ذكر'] },
  { colloquial: 'توبة', formalTerms: ['توبة', 'استغفار', 'ذنب', 'رجوع', 'رحمة'] },
  { colloquial: 'ذنب', formalTerms: ['توبة', 'استغفار', 'رحمة', 'مغفرة'] },
  { colloquial: 'حلال', formalTerms: ['فقه', 'احكام', 'دار الإفتاء', 'معاملات', 'ضوابط'] },
  { colloquial: 'حرام', formalTerms: ['فقه', 'احكام', 'دار الإفتاء', 'معاملات', 'ضوابط'] },
  { colloquial: 'فتوى', formalTerms: ['فقه', 'دار الإفتاء', 'الازهر', 'احكام'] },
  { colloquial: 'صيام', formalTerms: ['صيام', 'رمضان', 'عبادات', 'فقه'] },
  { colloquial: 'زكاة', formalTerms: ['زكاة', 'صدقة', 'عبادات', 'فقه'] },

  // Audio, Library, Books, Search
  { colloquial: 'اسمع', formalTerms: ['تلاوة', 'صوتيات', 'قارئ', 'مقرئ', 'استماع'] },
  { colloquial: 'قرآن بصوت', formalTerms: ['تلاوة', 'صوتيات', 'الحصري', 'المنشاوي', 'عبدالباسط'] },
  { colloquial: 'شيخ', formalTerms: ['قارئ', 'تلاوة', 'صوتيات', 'علماء', 'تفسير'] },
  { colloquial: 'اقرا', formalTerms: ['قراءة', 'مكتبة', 'كتب', 'كتاب', 'مراجع'] },
  { colloquial: 'كتاب', formalTerms: ['كتب', 'مكتبة', 'مراجع', 'قراءة'] },
  { colloquial: 'كتب', formalTerms: ['كتب', 'مكتبة', 'مراجع', 'قراءة'] },
  { colloquial: 'احفظ', formalTerms: ['مكتبتي', 'حفظ', 'إشارات', 'قرآن'] },

  // Family, Marriage, Men, Women, Youth, Children, Human Relations
  { colloquial: 'اتجوز', formalTerms: ['زواج', 'اسرة', 'اختيار', 'مودة', 'رحمة'] },
  { colloquial: 'جواز', formalTerms: ['زواج', 'اسرة', 'مودة', 'رحمة', 'بيت'] },
  { colloquial: 'مراتي', formalTerms: ['زوجة', 'اسرة', 'زواج', 'مرأة', 'عشرة', 'مودة'] },
  { colloquial: 'جوزي', formalTerms: ['زوج', 'اسرة', 'رجولة', 'قوامة', 'مودة'] },
  { colloquial: 'بيتي', formalTerms: ['اسرة', 'بيت', 'سكن', 'تربية', 'مودة'] },
  { colloquial: 'عيالي', formalTerms: ['ابناء', 'تربية', 'براعم', 'اطفال', 'اسرة'] },
  { colloquial: 'ولادي', formalTerms: ['ابناء', 'تربية', 'براعم', 'اطفال', 'اسرة'] },
  { colloquial: 'ابني', formalTerms: ['ابناء', 'تربية', 'براعم', 'شباب', 'اسرة'] },
  { colloquial: 'بنتي', formalTerms: ['ابناء', 'تربية', 'براعم', 'مرأة', 'اسرة'] },
  { colloquial: 'اطفال', formalTerms: ['براعم', 'تربية', 'طفل', 'قصص', 'انشطة'] },
  { colloquial: 'الست', formalTerms: ['مرأة', 'تكريم', 'امومة', 'علم', 'موسوعة المرأة'] },
  { colloquial: 'الراجل', formalTerms: ['رجولة', 'قوامة', 'مسؤولية', 'اخلاق', 'موسوعة الرجولة'] },
  { colloquial: 'شغل', formalTerms: ['عمل', 'اتقان', 'علاقات', 'امانة', 'مهنة'] },
  { colloquial: 'شغلي', formalTerms: ['عمل', 'اتقان', 'علاقات', 'امانة', 'رزق'] },
  { colloquial: 'صحابي', formalTerms: ['صحبة', 'صداقة', 'علاقات', 'شباب', 'اخلاق'] },
  { colloquial: 'اهلي', formalTerms: ['بر الوالدين', 'صلة الرحم', 'اسرة', 'علاقات'] },
  { colloquial: 'امي', formalTerms: ['بر الوالدين', 'امومة', 'اسرة', 'رحمة'] },
  { colloquial: 'ابويا', formalTerms: ['بر الوالدين', 'اسرة', 'رحمة', 'ابوة'] },
  { colloquial: 'الناس', formalTerms: ['علاقات', 'انسانية', 'اخلاق', 'رحمة', 'معاملة'] },
  { colloquial: 'اجانب', formalTerms: ['سفير', 'تعارف', 'حوار', 'قيم', 'اسلام'] },
  { colloquial: 'شباب', formalTerms: ['شباب', 'هدف', 'بناء الذات', 'هوية', 'علم'] },
  { colloquial: 'تصميم', formalTerms: ['استوديو', 'بطاقات', 'مشاركة', 'خط عربي'] },
  { colloquial: 'مسابقة', formalTerms: ['مجتمع', 'اختبارات', 'تحديات', 'تعلم'] },
];

export const DEFAULT_WELCOME_AR =
  'أهلاً بك في الزاهد. اسألني مباشرة عن أي آية أو حديث أو مسألة تريدها.';

export const DEFAULT_WELCOME_EN =
  'Welcome to Al-Zahid. Ask me directly about any verse, Hadith, or topic.';

export const DEFAULT_TONE_NOTE_AR =
  'نبرة مصرية دافئة، هادئة، محترمة، بدون وعظ جاف ولا تكلّف؛ يعتمد فقط على المحتوى المنشور والموثّق داخل الموسوعة، ويُقرّ بأمانة حين لا توجد مادة منشورة دون تأليف أي نص ديني أو فتوى شخصية.';

export const DEFAULT_SUGGESTED_BY_ENC: Record<string, { ar: string[]; en: string[] }> = {
  home: {
    ar: [
      'ابدأ منين في موسوعة الزاهد؟',
      'عايز أعرف عن القرآن الكريم والتفسير',
      'مخنوق ومحتاج أذكار تطمئن قلبي',
    ],
    en: [
      'Where should I start in Al-Zahid?',
      'Show me verified Quran & Tafsir guides',
      'I need calming daily Adhkar & remembrance',
    ],
  },
  quran: {
    ar: [
      'إزاي أوثق نص القرآن بالرسم العثماني؟',
      'ما منهجية موسوعة القرآن الكريم؟',
      'عايز أعرف عن التفسير المعتمد للآيات',
    ],
    en: [
      'How is the Uthmani Quran text verified?',
      'Explain the Quran Encyclopedia methodology',
      'Show verified Tafsir references',
    ],
  },
  tafsir: {
    ar: [
      'الفرق بين التفسير بالمأثور والتفسير التحليلي إيه؟',
      'منهج تفسير ابن كثير في موسوعة الزاهد',
      'إزاي أقرأ التفسير بتدبر وفهم صحيح؟',
    ],
    en: [
      'Difference between narration-based and analytical Tafsir',
      'How is Tafsir Ibn Kathir structured here?',
      'How to study Quranic reflection responsibly?',
    ],
  },
  hadith: {
    ar: [
      'يعني إيه حديث صحيح وحسن وموضوع؟',
      'إزاي أتحقق من صحة الحديث النبوي؟',
      'ما مكانة الصحيحين في السنة النبوية؟',
    ],
    en: [
      'What do Sahih, Hasan, and Mawdu mean?',
      'How are prophetic hadiths authenticated?',
      'Tell me about Sahih al-Bukhari and Muslim',
    ],
  },
  aqidah: {
    ar: [
      'يعني إيه عقيدة وسطية مطمئنة؟',
      'أركان الإيمان وفهمها بأسلوب بسيط',
      'أثر التوحيد في طمأنينة القلب',
    ],
    en: [
      'What is balanced Islamic creed (Aqidah)?',
      'Explain the pillars of faith clearly',
      'How does faith nurture inner peace?',
    ],
  },
  fiqh: {
    ar: [
      'الفرق بين الفقه العام والفتوى الشخصية إيه؟',
      'فقه العبادات اليومية بأسلوب ميسّر',
      'منهج دار الإفتاء والأزهر في فقه المعاملات',
    ],
    en: [
      'Difference between general Fiqh and personal Fatwa',
      'Overview of everyday worship jurisprudence',
      'How are scholarly differences respected?',
    ],
  },
  seerah: {
    ar: [
      'عايز أتعرف على أخلاق النبي ﷺ في حياته اليومية',
      'أهم دروس السيرة النبوية للأسرة والمجتمع',
      'ما أبرز مراجع السيرة النبوية الموثّقة؟',
    ],
    en: [
      'Prophetic character in daily life',
      'Practical lessons from the Seerah today',
      'Verified classical sources of the Seerah',
    ],
  },
  adhkar: {
    ar: [
      'مخنوق ومحتاج أذكار الصباح والمساء الموثّقة',
      'إزاي أواظب على الذكر بطمأنينة؟',
      'منهج كتاب الأذكار للإمام النووي',
    ],
    en: [
      'Verified morning and evening Adhkar',
      'How to build a serene daily remembrance habit?',
      'About Imam al-Nawawi Book of Adhkar',
    ],
  },
  audio: {
    ar: [
      'أشهر مدارس التلاوة المصرية الموثّقة',
      'آداب الاستماع للقرآن الكريم بتدبر',
      'إزاي أختار تلاوة تساعدني على الحفظ؟',
    ],
    en: [
      'Renowned Egyptian Quran recitation schools',
      'Etiquette of mindful Quran listening',
      'Recitation styles for memorization',
    ],
  },
  library: {
    ar: [
      'إزاي أبدأ قراءة الكتب الإسلامية بالترتيب الصح؟',
      'ضوابط حقوق النشر والمصادر في المكتبة',
      'أهم الكتب التأسيسية للمبتدئ',
    ],
    en: [
      'How to start reading foundational Islamic books?',
      'Rights and source standards in the Library',
      'Recommended starter readings',
    ],
  },
  'human-relations': {
    ar: [
      'إزاي أحسّن علاقتي بأهلي وصحابي وفي شغلي؟',
      'مبادئ الرحمة وحسن الظن في التعامل مع الناس',
      'أدب الاختلاف واحترام الآخر',
    ],
    en: [
      'How to improve relationships at home and work?',
      'Mercy and good assumption in human ties',
      'Etiquette of respectful disagreement',
    ],
  },
  manhood: {
    ar: [
      'يعني إيه القوامة والرجولة الحقيقية في الإسلام؟',
      'مسؤولية الرجل نحو أسرته ومجتمعه',
      'القدوة النبوية في الرفق والقوة',
    ],
    en: [
      'True meaning of responsible manhood (Qiwamah)',
      'A man’s stewardship toward family and work',
      'Prophetic balance of strength and gentleness',
    ],
  },
  woman: {
    ar: [
      'تكريم الإسلام للمرأة وعلمها ودورها',
      'التوازن النفسي والإيماني للمرأة المعاصرة',
      'نماذج ملهمة من الصحابيات والعالمات',
    ],
    en: [
      'How Islam honors women’s dignity and learning',
      'Spiritual and emotional balance for women',
      'Inspiring female scholars in Islamic history',
    ],
  },
  family: {
    ar: [
      'أسس البيت المسلم المبني على المودة والرحمة',
      'إزاي نحل الخلافات الزوجية بهدوء واحترام؟',
      'قواعد التربية الإيجابية للأبناء',
    ],
    en: [
      'Foundations of a compassionate Muslim home',
      'Resolving marital disagreements with grace',
      'Nurturing children with mercy and wisdom',
    ],
  },
  ambassador: {
    ar: [
      'إزاي أعرّف غير المسلم بالإسلام بأسلوب حضاري هادئ؟',
      'القيم الإنسانية المشتركة في الإسلام',
      'آداب الحوار والتعارف بين الثقافات',
    ],
    en: [
      'How to introduce Islam with clarity and warmth?',
      'Shared universal human values in Islam',
      'Etiquette of respectful cultural dialogue',
    ],
  },
  youth: {
    ar: [
      'تايه ومحتاج أرتب أولوياتي وبناء ذاتي كشاب',
      'إزاي أوازن بين الدراسة والشغل والعبادة؟',
      'الصحبة الصالحة وبناء الهمة',
    ],
    en: [
      'How to build purpose and discipline as youth?',
      'Balancing study, work, and spiritual growth',
      'Choosing uplifting companionship',
    ],
  },
  buds: {
    ar: [
      'إزاي أحبّب عيالي في القرآن والأخلاق بلطف؟',
      'أفكار قصص وأنشطة تربوية للبراعم',
      'غرس محبة الله في قلب الطفل بدون تخويف',
    ],
    en: [
      'How to nurture love of the Quran in children?',
      'Gentle stories and activities for young buds',
      'Teaching faith through love, not fear',
    ],
  },
  studio: {
    ar: [
      'إزاي أشارك بطاقة معرفية موثّقة بدون تحريف؟',
      'ضوابط نقل الآيات والأحاديث في التصميم',
      'أفكار لمشاركة المعرفة النافعة بأسلوب راقٍ',
    ],
    en: [
      'How to share verified knowledge cards responsibly?',
      'Standards for citing verses and hadiths in design',
      'Respectful ways to share beneficial knowledge',
    ],
  },
  community: {
    ar: [
      'آداب الحوار والتعلم التعاوني في مجتمع الزاهد',
      'إزاي أشارك في المسارات التفاعلية؟',
      'ما قواعد الاحترام داخل المجتمع؟',
    ],
    en: [
      'Etiquette of collaborative learning in Al-Zahid',
      'How do community learning journeys work?',
      'Respect guidelines for community members',
    ],
  },
  companion: {
    ar: [
      'محتاج ورد يومي بسيط أواظب عليه بدون ضغط',
      'إزاي أتغلب على الفتور وأرجع لربنا بهدوء؟',
      'روتين إيماني متوازن ليومي',
    ],
    en: [
      'A gentle daily spiritual routine I can keep',
      'Overcoming spiritual fatigue calmly',
      'Building a balanced daily rhythm',
    ],
  },
  'my-library': {
    ar: [
      'إزاي أحفظ المقالات وأرجع لها في مكتبتي؟',
      'تنظيم خطة قراءة أسبوعية داخل الزاهد',
      'مزامنة مكتبتي بين أجهزتي',
    ],
    en: [
      'How do I save entries to My Library?',
      'Organizing a weekly reading plan',
      'Syncing bookmarks across devices',
    ],
  },
  'global-search': {
    ar: [
      'إزاي أستخدم البحث الجذري في موسوعة الزاهد؟',
      'البحث بدون تشكيل أو مع أخطاء إملائية',
      'الفلترة حسب الموسوعة وطبقة المعرفة',
    ],
    en: [
      'How does Arabic root search work here?',
      'Searching with typos or without diacritics',
      'Filtering by encyclopedia and knowledge layer',
    ],
  },
};

export const DEFAULT_CHATBOT_SETTINGS: ChatbotSettingsConfig = {
  glossary: DEFAULT_EGYPTIAN_GLOSSARY,
  welcomeAr: DEFAULT_WELCOME_AR,
  welcomeEn: DEFAULT_WELCOME_EN,
  toneNoteAr: DEFAULT_TONE_NOTE_AR,
  suggestedByEncyclopedia: DEFAULT_SUGGESTED_BY_ENC,
};
