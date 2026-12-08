/**
 * Phase 3, Requirement #10:
 * Refined, warm, concise, human Arabic & English editorial copy drafts for
 * landing pages — strictly UI & introductory prose (ZERO religious text fabrication).
 * Presented as "Draft" (مسودة) inside Admin CMS for Super Admin review & approval.
 */

export interface EditorialCopyDraft {
  id: string;
  targetType: 'home' | 'encyclopedia';
  slug: string;
  encyclopediaId?: string;
  pageLabelAr: string;
  pageLabelEn: string;
  proposedTitleAr: string;
  proposedTitleEn: string;
  proposedSubtitleAr: string;
  proposedSubtitleEn: string;
  proposedMissionAr: string;
  proposedMissionEn: string;
  editorialRationaleAr: string;
  editorialRationaleEn: string;
}

export const HUMAN_EDITORIAL_DRAFTS: EditorialCopyDraft[] = [
  {
    id: 'draft_home_copy',
    targetType: 'home',
    slug: 'home',
    pageLabelAr: 'الصفحة الرئيسية للموسوعة',
    pageLabelEn: 'Main Home Page',
    proposedTitleAr: 'معرفةٌ موثّقة.. تُقرأ بهدوء وتُحفظ بأمانة',
    proposedTitleEn: 'Trusted Knowledge, Read with Clarity and Care',
    proposedSubtitleAr:
      'بيتٌ معرفي يجمع العلوم الشرعية والإنسانية في مكانٍ واحدٍ مرتّب؛ كل نصٍّ فيه له مصدره الواضح، وكل بابٍ يفتح لك طريقاً هادئاً للتعلم والتدبر.',
    proposedSubtitleEn:
      'A calm home bringing Islamic scholarship and human knowledge together—every text attributed to its source, every section arranged for unhurried learning.',
    proposedMissionAr:
      'موسوعة الزاهد ليست بديلاً عن أهل العلم، بل مكتبةٌ منظمة تعين القارئ وطالب العلم والأسرة على الوصول للمعلومة الموثّقة بوضوحٍ وبعيداً عن التشتّت.',
    proposedMissionEn:
      'Al-Zahid is not a replacement for scholars, but an organized living library helping readers, students, and families reach verified references without noise.',
    editorialRationaleAr:
      'صياغة دافئة وقصيرة ومباشرة للقارئ، تبتعد عن العبارات الإنشائية الطويلة وتشرح قيمة الموسوعة في سطرين.',
    editorialRationaleEn:
      'Warm, concise, human phrasing that explains the value of the encyclopedia in two natural sentences.',
  },
  {
    id: 'draft_enc_quran',
    targetType: 'encyclopedia',
    slug: 'quran',
    encyclopediaId: 'quran',
    pageLabelAr: 'موسوعة القرآن الكريم',
    pageLabelEn: 'The Noble Quran Encyclopedia',
    proposedTitleAr: 'موسوعة القرآن الكريم',
    proposedTitleEn: 'The Noble Quran',
    proposedSubtitleAr: 'مساحةٌ هادئة للقراءة والتدبر والرجوع إلى المصحف المعتمد.',
    proposedSubtitleEn: 'A serene space for reading, reflection, and verified Mushaf reference.',
    proposedMissionAr:
      'نجمع في هذا الباب المصحف الشريف بنصّه المعتمد الموثّق، مع فهارس السور والآيات وأسباب النزول وعلوم القرآن، مفصولةً بوضوحٍ تام بين كلام الله عزّ وجلّ وكلام المفسّرين.',
    proposedMissionEn:
      'Dedicated to the verified text of the Noble Quran alongside Surah indices, occasions of revelation, and Quranic sciences—kept clearly distinct from human commentary.',
    editorialRationaleAr:
      'تبرز الوقار والبساطة، وتوضح التزام المنصة بعدم خلط النص القرآني بأي اجتهاد بشري.',
    editorialRationaleEn:
      'Conveys reverence and clarity while highlighting the strict separation between scripture and commentary.',
  },
  {
    id: 'draft_enc_tafsir',
    targetType: 'encyclopedia',
    slug: 'tafsir',
    encyclopediaId: 'tafsir',
    pageLabelAr: 'موسوعة التفسير',
    pageLabelEn: 'Tafsir & Exegesis',
    proposedTitleAr: 'موسوعة التفسير',
    proposedTitleEn: 'Tafsir & Exegesis',
    proposedSubtitleAr: 'أقوال أئمة التفسير منسوبةً لأصحابها وكتبها بأمانة.',
    proposedSubtitleEn: 'Classical and modern exegesis attributed faithfully to its authors and editions.',
    proposedMissionAr:
      'يتيح هذا القسم المقارنة الهادئة بين مناهج التفسير المختلفة، مع احترامٍ كامل لحقوق المؤلفين ودور النشر فلا يُنشر نصٌّ محميٌّ إلا بإذنٍ صريح.',
    proposedMissionEn:
      'Enables side-by-side study across exegetical traditions while honoring copyright and publishing permissions.',
    editorialRationaleAr:
      'لغة طبيعية تشرح الفائدة العملية للقارئ وتؤكد احترام حقوق الملكية العلمية.',
    editorialRationaleEn:
      'Natural language highlighting practical comparison and clear copyright stewardship.',
  },
  {
    id: 'draft_enc_hadith',
    targetType: 'encyclopedia',
    slug: 'hadith',
    encyclopediaId: 'hadith',
    pageLabelAr: 'موسوعة الحديث الشريف',
    pageLabelEn: 'Prophetic Hadith Encyclopedia',
    proposedTitleAr: 'موسوعة الحديث الشريف',
    proposedTitleEn: 'Prophetic Hadith',
    proposedSubtitleAr: 'متون السنة النبوية مع التخريج وبيان الدرجة ومن حكم بها.',
    proposedSubtitleEn: 'Prophetic traditions presented with source citations, grading, and scholarly attribution.',
    proposedMissionAr:
      'لا يُعرض هنا حديثٌ بغير مصدره وتخريجه وبيان درجته عند أهل الاختصاص، لتقرأ السنة النبوية على بصيرةٍ واطمئنان.',
    proposedMissionEn:
      'Every narration is accompanied by its canonical source, grading, and the verifying scholar so readers study with confidence.',
    editorialRationaleAr:
      'مباشرة ودقيقة، تطمئن القارئ لمنهجية التوثيق دون تعقيد مصطلحي.',
    editorialRationaleEn:
      'Direct and reassuring, communicating scholarly verification without heavy jargon.',
  },
  {
    id: 'draft_enc_buds',
    targetType: 'encyclopedia',
    slug: 'buds',
    encyclopediaId: 'buds',
    pageLabelAr: 'موسوعة براعم الزاهد',
    pageLabelEn: 'Al-Zahid Buds (Children)',
    proposedTitleAr: 'براعم الزاهد',
    proposedTitleEn: 'Al-Zahid Buds',
    proposedSubtitleAr: 'حكاياتٌ وقيمٌ ومعرفةٌ نافعةٌ تنمو مع طفلك في كل مرحلة.',
    proposedSubtitleEn: 'Stories, values, and joyful discovery growing alongside your child at every age.',
    proposedMissionAr:
      'بيئةٌ آمنة خالية من الإعلانات والتشتيت، صُمّمت بأربع مراحل عمرية مدروسة تمنح الطفل حبّ التعلم وتمنح الوالدين راحة البال.',
    proposedMissionEn:
      'A calm, ad-free space thoughtfully organized into four age tracks that nurture curiosity while giving parents peace of mind.',
    editorialRationaleAr:
      'نبرة أسرية دافئة تخاطب الوالدين وتطمئنهما على سلامة تجربة الطفل.',
    editorialRationaleEn:
      'Warm family-centered tone addressing parents with reassurance.',
  },
  {
    id: 'draft_enc_companion',
    targetType: 'encyclopedia',
    slug: 'companion',
    encyclopediaId: 'companion',
    pageLabelAr: 'المساعد الزاهد',
    pageLabelEn: 'Al-Zahid Companion',
    proposedTitleAr: 'المساعد الزاهد',
    proposedTitleEn: 'Al-Zahid Companion',
    proposedSubtitleAr: 'دليلك اللطيف داخل الموسوعة.. يبحث لك في المصادر الموثقة فقط.',
    proposedSubtitleEn: 'Your friendly encyclopedia guide—searching verified Al-Zahid sources only.',
    proposedMissionAr:
      'يساعدك في العثور على ما تبحث عنه داخل الموسوعة بلغةٍ قريبة وبسيطة، ويرشدك دائماً إلى المصدر الأصلي دون تأليفٍ أو فتوى.',
    proposedMissionEn:
      'Helps you locate verified topics inside the encyclopedia in plain language, always linking back to the original source without inventing answers.',
    editorialRationaleAr:
      'تعرّف بدور المساعد بصدق ووضوح وبأسلوب قريب من القارئ المصري والعربي.',
    editorialRationaleEn:
      'Honestly introduces the companion in an approachable, human register.',
  },
];
