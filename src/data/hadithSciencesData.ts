export interface HadithScienceChapter {
  id: string;
  order: number;
  kickerAr: string;
  kickerEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  readMinutes: number;
  sections: Array<{
    headingAr: string;
    headingEn: string;
    bodyAr: string;
    bodyEn: string;
  }>;
  sourcesAr: string[];
  sourcesEn: string[];
}

export const HADITH_SCIENCES_CHAPTERS: HadithScienceChapter[] = [
  {
    id: 'isnad-preservation',
    order: 1,
    kickerAr: 'أوثق نظام توثيق تاريخي',
    kickerEn: 'Historical Verification System',
    titleAr: '١. الإسناد وحفظ السنة النبوية عبر الأجيال',
    titleEn: '1. The Isnad System & Preservation of the Sunnah',
    subtitleAr:
      'كيف صان علماء الإسلام كلام النبي ﷺ بالتحري الدقيق عن كل راوٍ عدالةً وضبطاً، وعرض المتون على القرآن والقواعد الصحيحة',
    subtitleEn:
      'How classical Hadith scholars safeguarded the Prophet’s words through rigorous biographical verification and text criticism',
    readMinutes: 5,
    sections: [
      {
        headingAr: 'الإسناد من الدين',
        headingEn: 'The Chain of Transmission as Academic Integrity',
        bodyAr:
          'قال الإمام عبد الله بن المبارك رحمه الله: «الإسناد من الدين، ولولا الإسناد لقال من شاء ما شاء». فمنذ القرن الهجري الأول وضع الصحابة والتابعون منهجاً صارماً لا يقبل روايةً إلا بمعرفة رجالها واحداً واحداً، والتحقق من لقاء التلميذ بشيخه، وصدقه وأمانته، وقوة حفظه وضبطه.',
        bodyEn:
          'Imam Abdullah ibn al-Mubarak said: "The chain of narration is part of the religion; without it, anyone could claim whatever they wished." Scholars verified every narrator’s integrity, memory, and direct historical meeting.',
      },
      {
        headingAr: 'نقد السند ونقد المتن معاً',
        headingEn: 'Evaluating Both Chain (Isnad) and Text (Matn)',
        bodyAr:
          'لم يكتفِ المحدّثون بفحص أسماء الرواة فحسب، بل درسوا متن الحديث أيضاً للتأكد من عدم شذوذه أو مخالفته للأصح منه، وخلوّه من العلل الخفية؛ وهو ما جعل علم الجرح والتعديل وعلم العلل أدق منظومة توثيق تاريخي عرفتها البشرية.',
        bodyEn:
          'Scholars examined not only chains of narrators, but also textual consistency, corroborating routes, and hidden defects (Ilal), producing an unmatched historical verification discipline.',
      },
    ],
    sourcesAr: [
      'مقدمة ابن الصلاح في علوم الحديث',
      'نخبة الفكر في مصطلح أهل الأثر — الحافظ ابن حجر العسقلاني',
    ],
    sourcesEn: [
      'Muqaddimat Ibn al-Salah fi Ulum al-Hadith',
      'Nukhbat al-Fikar — Al-Hafiz Ibn Hajar al-Asqalani',
    ],
  },
  {
    id: 'hadith-grades',
    order: 2,
    kickerAr: 'مراتب القبول والرد',
    kickerEn: 'Authenticity Classification',
    titleAr: '٢. درجات الحديث: الصحيح والحسن والضعيف والموضوع',
    titleEn: '2. Hadith Grades: Sahih, Hasan, Da’if & Fabricated',
    subtitleAr:
      'الشروط الخمسة للحديث الصحيح، ومتى يكون الحديث حسناً، ولماذا تلتزم منصة الزاهد بعدم التخمين في درجة أي حديث',
    subtitleEn:
      'The five strict conditions of Sahih, what defines Hasan, and why Al-Zahid never guesses a narration’s grade',
    readMinutes: 6,
    sections: [
      {
        headingAr: 'شروط الحديث الصحيح الخمسة',
        headingEn: 'The Five Criteria of a Sahih Hadith',
        bodyAr:
          'الحديث الصحيح هو ما اجتمعت فيه خمسة شروط: ١) اتصال السند بسماع كل راوٍ ممن فوقه، ٢) عدالة الرواة في الدين والمروءة، ٣) تمام الضبط والحفظ، ٤) السلامة من الشذوذ (مخالفة الثقة لمن هو أوثق منه)، ٥) السلامة من العلة القادحة الخفية. فإذا خفّ ضبط الراوي قليلاً مع تحقق بقية الشروط سُمّي الحديث «حسناً» وهو مقبولٌ يُحتجّ به.',
        bodyEn:
          'A Hadith is Sahih only when five criteria hold: unbroken chain, moral uprightness of every narrator, precision of memory, absence of anomaly (Shudhudh), and absence of hidden defects (Illah). Slight reduction in memory precision yields Hasan, which remains accepted.',
      },
      {
        headingAr: 'الضعيف والموضوع وضابط الأمانة',
        headingEn: 'Weak vs. Fabricated Reports & Honesty Standard',
        bodyAr:
          'إذا اختل شرطٌ من شروط القبول سُمّي الحديث «ضعيفاً» ولا يجوز نسبته جزماً للنبي ﷺ؛ أما «الموضوع» فهو المكذوب المختلق الذي يحرم نشره إلا للتحذير منه وبيان بطلانه. ولذلك تلتزم منصة الزاهد بذكر المصدر ورقم الحديث وحكم المحققين بوضوح كامل دون تخمين.',
        bodyEn:
          'Missing any condition renders a report Da’if (weak), while Mawdu’ (fabricated) is invented and forbidden to circulate except as a warning. Al-Zahid always cites source, number, and verified scholarly grading.',
      },
    ],
    sourcesAr: [
      'تدريب الراوي في شرح تقريب النواوي — الإمام السيوطي',
      'تيسير مصطلح الحديث — د. محمود الطحان',
    ],
    sourcesEn: [
      'Tadrib al-Rawi — Imam al-Suyuti',
      'Taysir Mustalah al-Hadith — Dr. Mahmud al-Tahhan',
    ],
  },
  {
    id: 'sahihayn-imams',
    order: 3,
    kickerAr: 'أصح الكتب بعد كتاب الله',
    kickerEn: 'The Two Most Authentic Books',
    titleAr: '٣. الإمام البخاري والإمام مسلم ومنهجهما في الصحيحين',
    titleEn: '3. Imam al-Bukhari & Imam Muslim and Their Methodology',
    subtitleAr:
      'كيف أمضى الإمام البخاري ١٦ عاماً في انتقاء «الجامع الصحيح» (٩٧ كتاباً)، وكيف رتّب تلميذه الإمام مسلم «صحيحه» (٥٦ كتاباً)',
    subtitleEn:
      'How Imam al-Bukhari spent 16 years compiling 97 books, and how Imam Muslim organized his 56-book Sahih',
    readMinutes: 6,
    sections: [
      {
        headingAr: 'صحيح الإمام البخاري (ت ٢٥٦ هـ)',
        headingEn: 'Sahih al-Bukhari (d. 256 AH)',
        bodyAr:
          'الإمام محمد بن إسماعيل البخاري هو أمير المؤمنين في الحديث؛ اشترط في «الجامع الصحيح» ثبوت لقاء الراوي بشيخه ولو مرةً مع المعاصرة، وبوّبه في ٩٧ كتاباً فقهياً دقيقاً حتى قيل: «فقه البخاري في تراجمه». وجعل أول حديثٍ فيه «إنما الأعمال بالنيات» وآخره «كلمتان خفيفتان على اللسان».',
        bodyEn:
          'Imam al-Bukhari required proven direct meeting between narrator and teacher, structuring 97 jurisprudential books beginning with intentions and concluding with remembrance of Allah.',
      },
      {
        headingAr: 'صحيح الإمام مسلم (ت ٢٦١ هـ)',
        headingEn: 'Sahih Muslim (d. 261 AH)',
        bodyAr:
          'الإمام مسلم بن الحجاج النيسابوري جمع طرق الحديث الواحد وألفاظه في موضعٍ واحدٍ بترتيبٍ بديعٍ في ٥٦ كتاباً، فسهّل على الباحثين والقرّاء مطالعة الروايات المتعددة للحديث في صفحةٍ واحدة دون تشتّت، وتلقّت الأمة الصحيحين بالقبول.',
        bodyEn:
          'Imam Muslim gathered all parallel chains and wordings of a Hadith together in one place across 56 finely organized books, making thematic study remarkably smooth.',
      },
    ],
    sourcesAr: [
      'هدي الساري مقدمة فتح الباري — الحافظ ابن حجر العسقلاني',
      'المنهاج شرح صحيح مسلم بن الحجاج — الإمام النووي',
    ],
    sourcesEn: [
      'Hady al-Sari (Introduction to Fath al-Bari) — Ibn Hajar',
      'Al-Minhaj Sharh Sahih Muslim — Imam al-Nawawi',
    ],
  },
  {
    id: 'four-sunan-imams',
    order: 4,
    kickerAr: 'دواوين السنن الأربعة والموطأ',
    kickerEn: 'The Four Sunan & Muwatta',
    titleAr: '٤. مناهج الترمذي وابن ماجه وأبي داود والنسائي وموطأ مالك',
    titleEn: '4. Jami at-Tirmidhi, Ibn Majah, Abu Dawud, An-Nasa’i & Malik',
    subtitleAr:
      'الخصائص العلمية لكل ديوانٍ من دواوين السنن الأربعة وموطأ إمام دار الهجرة، وكيف يُستفاد منها في الفقه والآداب',
    subtitleEn:
      'The distinctive scholarly strengths of the Four Sunan and Imam Malik’s Muwatta in jurisprudence and character',
    readMinutes: 5,
    sections: [
      {
        headingAr: 'جامع الترمذي وسنن ابن ماجه',
        headingEn: 'Jami at-Tirmidhi & Sunan Ibn Majah',
        bodyAr:
          'يتميّز «جامع الإمام الترمذي» (٤٩ كتاباً) ببيان درجة كل حديث عقب إيراده وذكر مذاهب الفقهاء في المسألة مما جعله مدرسةً في الفقه والحديث معاً. ويتميّز «سنن ابن ماجه» (٣٧ كتاباً) بحسن التبويب والاختصار والزوائد الفقهية والتربوية المهمة، مع مراجعة أحكام المحققين على أسانيده.',
        bodyEn:
          'Jami at-Tirmidhi (49 books) famously pairs narrations with grading remarks and juristic opinions, while Sunan Ibn Majah (37 books) excels in crisp chapter organization and unique practical chapters.',
      },
      {
        headingAr: 'سنن أبي داود وسنن النسائي وموطأ مالك',
        headingEn: 'Abu Dawud, An-Nasa’i & Muwatta Malik',
        bodyAr:
          'يُعد «سنن أبي داود» (٤٣ كتاباً) عمدة الفقهاء في أحاديث الأحكام، بينما يُشتهر «سنن النسائي» (٥١ كتاباً) بدقة انتقاء الرواة وشدة التحري، أما «موطأ الإمام مالك» فمن أقدم الدواوين المصنّفة التي جمعت حديث رسول الله ﷺ وعمل أهل المدينة المنورة.',
        bodyEn:
          'Abu Dawud (43 books) anchors legal Hadith, An-Nasa’i (51 books) is celebrated for meticulous narrator scrutiny, and Imam Malik’s Muwatta preserves early Prophetic traditions and Madinan practice.',
      },
    ],
    sourcesAr: [
      'شروط الأئمة الخمسة — الحافظ أبو بكر الحازمي',
      'تذكرة الحفاظ — الإمام الذهبي',
    ],
    sourcesEn: [
      'Shurut al-A’immah al-Khamsah — Al-Hazimi',
      'Tadhkirat al-Huffaz — Imam al-Dhahabi',
    ],
  },
];
