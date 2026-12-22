import type { ScholarEncyclopedia, ScholarVolume } from '../types/scholars';
import { loc8 } from './scholarsHelpers';
import {
  KITAB_AL_UMM_VOLS_1_4,
  type ClassicalFiqhChapter,
  type ClassicalFiqhVolume,
} from './kitabAlUmmVols1_4';
import { KITAB_AL_UMM_VOLS_5_8 } from './kitabAlUmmVols5_8';

export type {
  ClassicalFiqhChapter,
  ClassicalFiqhVolume,
  ClassicalHadithProof,
  ClassicalQuranProof,
  ClassicalSectionBlock,
} from './kitabAlUmmVols1_4';

export const KITAB_AL_UMM_VOLUMES: ClassicalFiqhVolume[] = [
  ...KITAB_AL_UMM_VOLS_1_4,
  ...KITAB_AL_UMM_VOLS_5_8,
];

export const KITAB_AL_UMM_CHAPTERS: ClassicalFiqhChapter[] = KITAB_AL_UMM_VOLUMES.flatMap(
  (v) => v.chapters
);

export function getKitabAlUmmVolumeById(id: string): ClassicalFiqhVolume | undefined {
  return KITAB_AL_UMM_VOLUMES.find((v) => v.id === id);
}

export function getKitabAlUmmChapterById(id: string): ClassicalFiqhChapter | undefined {
  return KITAB_AL_UMM_CHAPTERS.find((c) => c.id === id);
}

export function convertClassicalVolumeToScholarVolume(
  vol: ClassicalFiqhVolume,
  classification: 'fiqh' | 'tazkiyah' = 'fiqh',
  overrideNumber?: number
): ScholarVolume {
  return {
    id: vol.id,
    number: overrideNumber ?? vol.number,
    title: vol.title,
    subtitle: vol.subtitle,
    classification,
    chapters: vol.chapters.map((ch) => {
      const firstQuran = ch.quranEvidence[0];
      return {
        id: ch.id,
        category: classification,
        title: ch.title,
        summary: ch.subtitle,
        bodyAr: ch.sections
          .map((s) => `${s.headingAr}\n${s.bodyAr}`)
          .join('\n\n'),
        bodyEn: ch.sections
          .map((s) => `${s.headingEn}\n${s.bodyEn}`)
          .join('\n\n'),
        keyRulingsAr: ch.rulingsAr,
        keyRulingsEn: ch.rulingsEn,
        proof: firstQuran
          ? {
              type: 'quran',
              textAr: `﴿${firstQuran.textAr}﴾`,
              translationEn: `“${firstQuran.translationEn}”`,
              sourceAr: `${firstQuran.surahNameAr} (${firstQuran.surah}:${firstQuran.ayah})`,
              sourceEn: `${firstQuran.surahNameEn} (${firstQuran.surah}:${firstQuran.ayah})`,
            }
          : {
              type: 'hadith',
              textAr: ch.hadithEvidence.textAr,
              translationEn: ch.hadithEvidence.translationEn,
              sourceAr: ch.hadithEvidence.sourceAr,
              sourceEn: ch.hadithEvidence.sourceEn,
            },
        sourceCitationAr: ch.sourceCitationAr,
        sourceCitationEn: ch.sourceCitationEn,
        azharVerificationNoteAr: ch.azharNoteAr,
        azharVerificationNoteEn: ch.azharNoteEn,
        keywords: ch.keywords,
      };
    }),
  };
}

/**
 * Full Grand Scholar Encyclopedia entry for Imam Muhammad ibn Idris al-Shafi‘i (150–204 AH)
 * integrated into the Grand Scholars Library («كبار العلماء والأئمة»).
 */
export const IMAM_SHAFII_SCHOLAR_ENCYCLOPEDIA: ScholarEncyclopedia = {
  id: 'imam-shafii',
  order: 10.5,
  monogramAr: 'ش',
  monogramLatin: 'IS',
  name: loc8(
    'الإمام محمد بن إدريس الشافعي',
    'Imam Muhammad ibn Idris al-Shafi‘i',
    'Imam Muhammad ibn Idrîs al-Châfi‘î',
    'Imam Muhammad ibn Idris al-Shafi‘i',
    'Imam Muhammad ibn Idris al-Schafi‘i',
    'İmam Muhammed b. İdrîs eş-Şâfiî',
    'Imam Muhammad bin Idris Asy-Syafi‘i',
    'Imam Muhammad ibn Idris al-Shafi‘i'
  ),
  shortName: loc8(
    'الإمام الشافعي',
    'Imam al-Shafi‘i',
    'Imam al-Châfi‘î',
    'Imam al-Shafi‘i',
    'Imam al-Schafi‘i',
    'İmam Şâfiî',
    'Imam Asy-Syafi‘i',
    'Imam al-Shafi‘i'
  ),
  epithet: loc8(
    'ناصر الحديث ومؤسّس علم أصول الفقه · صاحب موسوعة «كتاب الأم» و«الرسالة»',
    'Defender of Hadith & Founder of Usul al-Fiqh · Author of “Kitab al-Umm” & “Al-Risalah”',
    'Défenseur du Hadith et fondateur d’Usûl al-Fiqh · Auteur de « Kitâb al-Umm » et « Al-Risâla »',
    'Verdediger van Hadith & Grondlegger van Usul al-Fiqh · Auteur van “Kitab al-Umm” & “Al-Risalah”',
    'Verteidiger des Hadith & Begründer der Usul al-Fiqh · Autor von „Kitab al-Umm“ & „Al-Risalah“',
    'Nâsıru’l-Hadîs ve Fıkıh Usulünün Kurucusu · el-Ümm ve er-Risâle Müellifi',
    'Nashirul Hadits & Peletak Ilmu Ushul Fikih · Penulis Kitab Al-Umm & Ar-Risalah',
    'Difensore degli Hadith e fondatore di Usul al-Fiqh · Autore di “Kitab al-Umm” e “Al-Risalah”'
  ),
  eraAr: '١٥٠ – ٢٠٤ هـ · ٧٦٧ – ٨٢٠ م (غزة · مكة · المدينة · بغداد · مصر)',
  eraEn: '767 – 820 CE · 150 – 204 AH (Gaza · Makkah · Madinah · Baghdad · Egypt)',
  primaryCategory: 'fiqh',
  categories: ['fiqh', 'hadith-seerah', 'aqidah'],
  azharAccreditation: loc8(
    'أحد الأئمة الأربعة الكبار ومؤسس المذهب الشافعي العريق الذي يُدرّس في الأزهر الشريف منذ قرون؛ جمع بين مدرسة أهل الحديث بالمدينة (الإمام مالك) ومدرسة أهل الرأي بالعراق (محمد بن الحسن الشيباني) وختم علمه بموسوعة «الأم» بمصر.',
    'One of the four great Sunni Imams and founder of the Shafi‘i school taught at Al-Azhar for centuries; he synthesized the Madinan Hadith school of Imam Malik with the Iraqi juristic school and crowned his scholarship with “Kitab al-Umm” in Egypt.',
    'L’un des quatre grands imams sunnites, synthétisant l’école du Hadith de Médine et la jurisprudence d’Irak dans son œuvre majeure « Kitâb al-Umm » en Égypte.',
    'Een van de vier grote soennitische imams, grondlegger van de Shafi‘i-school en auteur van Kitab al-Umm in Egypte.',
    'Einer der vier großen sunnitischen Imame, Begründer der Schafi‘i-Schule und Verfasser von Kitab al-Umm in Ägypten.',
    'Dört büyük Ehl-i Sünnet imamından biri; Mısır’da telif ettiği el-Ümm ve er-Risâle ile fıkıh ve usulün temelini attı.',
    'Salah satu dari empat imam mazhab Ahlussunnah yang memadukan madrasah hadis Madinah dan fikih Irak dalam Kitab Al-Umm di Mesir.',
    'Uno dei quattro grandi imam sunniti, fondatore della scuola sciafiita e autore di Kitab al-Umm in Egitto.'
  ),
  fatwaAlignmentNote: loc8(
    'أحد أعمدة المذاهب الأربعة المعتمدة في الفتوى بالأزهر الشريف ودار الإفتاء المصرية، وتُعرض مسائله مع بيان القول الجديد وأدب الخلاف الفقهي.',
    'A cornerstone of the four Sunni schools relied upon by Al-Azhar and Egyptian Dar al-Ifta, presenting his settled Egyptian school alongside comparative Fiqh ethics.',
    'Pilier des quatre écoles sunnites reconnues par Al-Azhar, présenté avec son école égyptienne établie et l’éthique du désaccord.',
    'Hoeksteen van de vier soennitische scholen aan Al-Azhar, met zijn definitieve Egyptische leer en vergelijkende ethiek.',
    'Grundpfeiler der vier sunnitischen Rechtsschulen an Al-Azhar, mit seiner ägyptischen Endfassung und Diskursethik.',
    'El-Ezher ve Mısır Fetva Kurumu’nun temel aldığı dört mezhepten biri olup Cedîd görüşleri ve ihtilaf adabıyla sunulur.',
    'Pilar empat mazhab muktabar di Al-Azhar, disajikan dengan Qaul Jadid serta adab perbedaan pendapat.',
    'Pilastro delle quattro scuole sunnite ad Al-Azhar, presentato con la sua scuola egiziana e l’etica del disaccordo.'
  ),
  biography: loc8(
    'الإمام أبو عبد الله محمد بن إدريس الشافعي القرشي المطلبي (١٥٠–٢٠٤هـ)، وُلد بغزة ونشأ بمكة فحفظ القرآن وهو ابن سبعٍ والموطأ وهو ابن عشر، وتفقه على الإمام مالك بالمدينة وعلى تلاميذ أبي حنيفة بالعراق، ثم استقر بمصر فأملى موسوعته الفقهية الكبرى «كتاب الأم» وأسّس علم أصول الفقه في «الرسالة» وخلّد أدب العلماء بقوله: «رأيي صواب يحتمل الخطأ، ورأي غيري خطأ يحتمل الصواب».',
    'Imam Abu Abdullah Muhammad ibn Idris al-Shafi‘i (150–204 AH) was born in Gaza and raised in Makkah, memorizing the Quran by age seven and Imam Malik’s Muwatta’ by ten. After mastering both the Madinan and Iraqi traditions, he settled in Egypt where he dictated his monumental “Kitab al-Umm” and founded Usul al-Fiqh in “Al-Risalah,” immortalizing scholarly humility: “My view is right with the possibility of error, and another’s view is mistaken with the possibility of being right.”',
    'Né à Gaza et élevé à La Mecque, disciple d’Imam Mâlik, il fonda Usûl al-Fiqh dans « Al-Risâla » et dicta en Égypte sa monumentale encyclopédie « Kitâb al-Umm ».',
    'Geboren in Gaza en opgegroeid in Mekka, leerling van Imam Malik, grondlegger van Usul al-Fiqh en auteur van Kitab al-Umm in Egypte.',
    'Geboren in Gaza und in Mekka aufgewachsen, Schüler Imam Maliks, Begründer der Usul al-Fiqh und Autor von Kitab al-Umm in Ägypten.',
    'Gazze’de doğup Mekke’de yetişen, İmam Mâlik’ten ders alan, er-Risâle ile usulü kuran ve Mısır’da el-Ümm’ü telif eden büyük müçtehit.',
    'Lahir di Gaza dan besar di Makkah, murid Imam Malik, peletak ilmu Ushul Fikih dalam Ar-Risalah, dan penulis Kitab Al-Umm di Mesir.',
    'Nato a Gaza e cresciuto alla Mecca, discepolo di Imam Malik, fondatore di Usul al-Fiqh e autore di Kitab al-Umm in Egitto.'
  ),
  signatureQuoteAr: '«رأيي صوابٌ يحتمل الخطأ، ورأي غيري خطأٌ يحتمل الصواب؛ وإذا صحّ الحديث فهو مذهبي.»',
  signatureQuoteEn:
    '“My opinion is right with the possibility of error, and another’s opinion is mistaken with the possibility of being right; whenever a Hadith is authentic, that is my school.”',
  landmarkWorksAr: [
    'كتاب الأم (الموسوعة الفقهية التأصيلية الكبرى — ٨ مجلدات)',
    'الرسالة في أصول الفقه',
    'جماع العلم واختلاف الحديث',
    'مسند الإمام الشافعي',
  ],
  landmarkWorksEn: [
    'Kitab al-Umm (The Monumental Foundational Fiqh Encyclopedia — 8 Volumes)',
    'Al-Risalah (Founding Treatise of Islamic Legal Theory)',
    'Jima‘ al-‘Ilm & Ikhtilaf al-Hadith',
    'Musnad Imam al-Shafi‘i',
  ],
  volumes: KITAB_AL_UMM_VOLUMES.map((v) => convertClassicalVolumeToScholarVolume(v, 'fiqh')),
};
