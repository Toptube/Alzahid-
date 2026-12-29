import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Compass,
  FileDown,
  GraduationCap,
  Heart,
  HeartHandshake,
  Home,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Palette,
  Quote,
  RotateCcw,
  ScrollText,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ContinueReadingBanner } from '../common/ContinueReadingBanner';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { PageBriefTipCard } from '../common/PageBriefTipCard';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { WORKSPACE_LOCALES } from '../../i18n/workspaceLocales';
import {
  HEART_HEALING_CARDS,
  SEVEN_SOUL_LEVELS,
  TAZKIYAH_DOSSIERS,
  TAZKIYAH_MASTERY_QUIZ,
  type HeartHealingCard,
  type TazkiyahAxisKey,
  type TazkiyahDossier,
} from '../../data/tazkiyahEncyclopediaData';
import { TAZKIYAH_TRACKS, type TazkiyahTrack } from '../../data/tazkiyahTracksData';
import {
  PROPHETIC_ADAB_CHAPTERS,
  PROPHETIC_ADAB_UI,
  type PropheticAdabChapter,
} from '../../data/propheticAdabData';
import { PropheticAdabWorkspace } from './PropheticAdabWorkspace';
import {
  PATH_TO_ALLAH_STATIONS,
  PATH_TO_ALLAH_UI_9,
  type PathToAllahStation,
} from '../../data/pathToAllahData';
import { PathToAllahWorkspace } from './PathToAllahWorkspace';
import {
  WISDOM_SAYINGS,
  WISDOM_UI_9,
  type WisdomSaying,
} from '../../data/wisdomSayingsData';
import { WisdomSayingsWorkspace } from './WisdomSayingsWorkspace';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { formatDigits } from '../../lib/arabicDigits';
import { parseQuranRefFromSource } from '../../lib/humanAdhkarAudioService';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { recordReadingProgress } from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  downloadHeartHealingCardPng,
  downloadTazkiyahDossierPng,
  getHeartCardRows,
  printHeartHealingCard,
  printTazkiyahDossier,
} from '../../lib/tazkiyahExportUtils';

const TRACK_PROGRESS_KEY = 'zahed_tazkiyah_tracks_progress_v1';
type ProgressMap = Record<string, number[]>;

function loadTrackProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(TRACK_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ProgressMap) : {};
  } catch {
    return {};
  }
}

function saveTrackProgress(map: ProgressMap): void {
  try {
    localStorage.setItem(TRACK_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

type TazkiyahSectionKey =
  | 'hub'
  | 'wisdom-sayings'
  | 'path-to-allah'
  | 'prophetic-adab'
  | 'zahid-tawakkul'
  | 'prophetic-ethics'
  | 'soul-levels'
  | 'heart-cards'
  | 'tazkiyah-tracks'
  | 'tazkiyah-quiz';

interface TazkiyahHubUiStrings {
  backToHub: string;
  backToSection: string;
  homeLabel: string;
  openSection: string;
  openDossier: string;
  openCard: string;
  sec1Title: string;
  sec1Desc: string;
  sec2Title: string;
  sec2Desc: string;
  sec3Title: string;
  sec3Desc: string;
  sec4Title: string;
  sec4Desc: string;
  sec5Title: string;
  sec5Desc: string;
  sec6Title: string;
  sec6Desc: string;
  searchPlaceholder: string;
  heartSearchPlaceholder: string;
  copyBtn: string;
  copiedBtn: string;
  exportRowLabel: string;
  exportImg: string;
  exportPdf: string;
  exportStudio: string;
  audioHint: string;
  goldenRuleLabel: string;
  practicalStepsLabel: string;
  quranEvidenceLabel: string;
  hadithEvidenceLabel: string;
  soulMapTitle: string;
  soulMapDesc: string;
  soulSignsLabel: string;
  soulRiseLabel: string;
  quizTitle: string;
  quizSubtitle: string;
  quizCorrect: string;
  quizWrong: string;
  quizNext: string;
  quizFinish: string;
  quizOpenRelated: string;
  quizResultTitle: string;
  quizRetry: string;
  dossiersWord: string;
  cardsWord: string;
  tracksWord: string;
  questionsWord: string;
}

const TAZKIYAH_UI_9: Record<AppLocale, TazkiyahHubUiStrings> = {
  ar: {
    backToHub: 'عودة للتزكية والأخلاق',
    backToSection: 'عودة إلى القسم',
    homeLabel: 'الرئيسية',
    openSection: 'افتح القسم',
    openDossier: 'قراءة الملف الكامل',
    openCard: 'فتح بطاقة العلاج',
    sec1Title: '١. منهج الزاهد الحقيقي والتوكل مقابل التواكل',
    sec1Desc: 'معنى الزهد الأصيل (فراغ القلب لا فراغ اليد)، الفرق بين التوكل والتواكل وموقف «أخوه أعبد منه»، والعبادة في العمل والقناعة.',
    sec2Title: '٢. أخلاق النبي ﷺ وأخلاق الفرسان والصحابة',
    sec2Desc: 'الأخلاق أساس الدين وتمثيل المسلم لدينه، أخلاق النبي ﷺ في بيته ومع الناس، أخلاق الفرسان والمروءة، وتعامل الصحابة مع بعضهم وأهل بيتهم.',
    sec3Title: '٣. مراتب النفس السبع وكيف تتحكم في نفسك وترتقي بها',
    sec3Desc: 'الفروق بين النفوس (الأمارة بالسوء، اللوّامة، الملهَمة، المطمئنة، الراضية، المرضية، الكاملة)، التحكم في الغضب والهوى، وخطة تقوية علاقتك بالله يومياً.',
    sec4Title: '٤. بطاقات علاج أمراض القلوب (١٠ بطاقات)',
    sec4Desc: 'تشخيص عملي لأبرز أمراض القلوب (القلق، الغفلة، الحسد، الكِبر، الغضب، التسويف، الغيبة، اليأس) مع العلاج القرآني والنبوي والتمرين اليومي — جاهزة للحفظ كصورة وPDF.',
    sec5Title: '٥. مسارات التزكية العملية (٧ أيام لكل مسار)',
    sec5Desc: 'برامج تطبيقية متدرجة ليومك في برّ الوالدين، الخشوع، جبر الخواطر، الصبر، وحفظ اللسان مع متابعة الإنجاز.',
    sec6Title: '٦. اختبار الوعي القلبي والأخلاقي (١٢ سؤالاً)',
    sec6Desc: 'اختبار تفاعلي يرسّخ الفروق بين التوكل والتواكل ومعنى الزهد وأخلاق الفرسان ومراتب النفس مع شرح علمي فوري.',
    searchPlaceholder: 'ابحث في التزكية والأخلاق (الزهد، التوكل، التواكل، مراتب النفس، الغضب، القلق، أخلاق الصحابة)...',
    heartSearchPlaceholder: 'ابحث عن حالة أو داء (القلق، الحسد، الغفلة، الغضب، التسويف، الكبر، اليأس)...',
    copyBtn: 'نسخ',
    copiedBtn: 'تم النسخ',
    exportRowLabel: 'حفظ وتصدير:',
    exportImg: 'كصورة',
    exportPdf: 'PDF',
    exportStudio: 'الاستوديو',
    audioHint: 'تُقرأ الشروح بالصوت المختار، وتُتلى الآية الكريمة تلقائياً بصوت فضيلة الشيخ محمد جبريل.',
    goldenRuleLabel: 'القاعدة الذهبية للتزكية',
    practicalStepsLabel: 'خطوات عملية تطبيقية في يومك',
    quranEvidenceLabel: 'الشاهد القرآني الموثّق',
    hadithEvidenceLabel: 'الهدي النبوي الصحيح',
    soulMapTitle: 'خريطة مراتب النفس السبع — الفروق الدقيقة بين النفوس',
    soulMapDesc: 'تدرّج قرآني واضح يعينك على معرفة حال نفسك والانتقال الهادئ من الأمارة بالسوء إلى اللوّامة فالمطمئنة الراضية.',
    soulSignsLabel: 'العلامات:',
    soulRiseLabel: 'كيف ترتقي منها:',
    quizTitle: 'اختبار الوعي القلبي والأخلاقي',
    quizSubtitle: '١٢ سؤالاً تفاعلياً مع التفسير العلمي والانتقال المباشر للملف الموثّق.',
    quizCorrect: 'أحسنت! إجابة موفّقة وعميقة',
    quizWrong: 'تأمّل البيان العلمي الصحيح',
    quizNext: 'السؤال التالي',
    quizFinish: 'عرض النتيجة النهائية',
    quizOpenRelated: 'افتح الملف الكامل لهذا السؤال',
    quizResultTitle: 'نتيجتك في الوعي القلبي والأخلاقي',
    quizRetry: 'إعادة الاختبار',
    dossiersWord: 'ملفات موثّقة',
    cardsWord: 'بطاقات علاج',
    tracksWord: 'مسارات عملية',
    questionsWord: 'سؤالاً تفاعلياً',
  },
  en: {
    backToHub: 'Back to Tazkiyah & Ethics',
    backToSection: 'Back to Section',
    homeLabel: 'Home',
    openSection: 'Open Section',
    openDossier: 'Read Full Dossier',
    openCard: 'Open Healing Card',
    sec1Title: '1. True Al-Zahid Ethos & Tawakkul vs. Tawakul',
    sec1Desc: 'Authentic Zuhd (a free heart, not empty hands), reliance on Allah with effort vs. laziness, work as worship, and contentment.',
    sec2Title: '2. Prophetic Character, Islamic Chivalry & Companions',
    sec2Desc: 'Ethics as the heart of Islam, Prophet Muhammad’s ﷺ character at home & in society, chivalry (Futuwwah), and how the Companions treated one another and their families.',
    sec3Title: '3. Seven Levels of the Soul & Daily Self-Mastery',
    sec3Desc: 'From Al-Nafs al-Ammarah and Lawwamah to Mutma’innah & Radiyah, controlling anger and impulses, and strengthening your bond with Allah day by day.',
    sec4Title: '4. Heart Healing Diagnosis & Cure Cards (10 Cards)',
    sec4Desc: 'Practical Quranic & Prophetic remedies for anxiety, heedlessness, envy, pride, anger, procrastination, backbiting, and despair—exportable as HD PNG & PDF.',
    sec5Title: '5. Practical 7-Day Tazkiyah Tracks',
    sec5Desc: 'Step-by-step 7-day habit journeys for honoring parents, humility in prayer, kindness, patience, and guarding the tongue.',
    sec6Title: '6. Heart & Ethics Mastery Quiz (12 Questions)',
    sec6Desc: 'Interactive quiz reinforcing Tawakkul vs. Tawakul, true Zuhd, chivalry, and the 7 levels of the soul with instant explanations.',
    searchPlaceholder: 'Search Tazkiyah & Ethics (Zuhd, Tawakkul, Soul levels, anxiety, anger, Companions)...',
    heartSearchPlaceholder: 'Search any state (anxiety, envy, heedlessness, anger, procrastination)...',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    exportRowLabel: 'Save & Export:',
    exportImg: 'Image',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Expositions play in your active language, while Quranic verses recite automatically by Sheikh Muhammad Jibril.',
    goldenRuleLabel: 'Golden Rule of Tazkiyah',
    practicalStepsLabel: 'Practical Daily Steps',
    quranEvidenceLabel: 'Verified Quranic Evidence',
    hadithEvidenceLabel: 'Authenticated Prophetic Hadith',
    soulMapTitle: 'The 7 Levels of the Soul — Clear Distinctions & Ascent Map',
    soulMapDesc: 'A clear Quranic guide to recognize your present inner state and ascend steadily from impulsive habits to tranquility and contentment.',
    soulSignsLabel: 'Signs:',
    soulRiseLabel: 'How to ascend:',
    quizTitle: 'Heart & Character Awareness Quiz',
    quizSubtitle: '12 interactive questions with instant scholarly insight and direct links to the full dossiers.',
    quizCorrect: 'Excellent! Insightful answer',
    quizWrong: 'Review the verified explanation',
    quizNext: 'Next Question',
    quizFinish: 'View Final Score',
    quizOpenRelated: 'Open Full Dossier for This Question',
    quizResultTitle: 'Your Tazkiyah & Ethics Score',
    quizRetry: 'Retake Quiz',
    dossiersWord: 'Verified Dossiers',
    cardsWord: 'Healing Cards',
    tracksWord: '7-Day Tracks',
    questionsWord: 'Questions',
  },
  es: {
    backToHub: 'Volver a Tazkiyah y Ética',
    backToSection: 'Volver a la sección',
    homeLabel: 'Inicio',
    openSection: 'Abrir sección',
    openDossier: 'Leer expediente completo',
    openCard: 'Abrir tarjeta curativa',
    sec1Title: '1. Verdadero Zuhd y Tawakkul frente a pasividad',
    sec1Desc: 'Zuhd auténtico (corazón libre, no manos vacías), confianza en Dios con esfuerzo frente a pereza, y trabajo como adoración.',
    sec2Title: '2. Ética Profética, Caballerosidad y Compañeros',
    sec2Desc: 'La ética como esencia del Islam, el ejemplo del Profeta ﷺ en casa y en sociedad, caballerosidad islámica y trato de los Compañeros.',
    sec3Title: '3. Los 7 Niveles del Alma y Autodominio Diario',
    sec3Desc: 'Desde el alma impulsiva hasta el alma serena y complacida, control de la ira y plan diario para acercarse a Dios.',
    sec4Title: '4. Tarjetas de Sanación del Corazón (10 Tarjetas)',
    sec4Desc: 'Remedios coránicos y proféticos para ansiedad, descuido, envidia, orgullo, ira y desesperanza — exportables en PNG y PDF.',
    sec5Title: '5. Rutas Prácticas de Tazkiyah (7 Días)',
    sec5Desc: 'Viajes prácticos de 7 días para honrar a los padres, humildad en la oración y bondad diaria.',
    sec6Title: '6. Cuestionario de Conciencia y Ética (12 Preguntas)',
    sec6Desc: 'Cuestionario interactivo con explicaciones inmediatas y acceso directo al expediente completo.',
    searchPlaceholder: 'Buscar en Tazkiyah y Ética (Zuhd, Tawakkul, niveles del alma, ansiedad, ira)...',
    heartSearchPlaceholder: 'Buscar estado (ansiedad, envidia, ira, pereza)...',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado',
    exportRowLabel: 'Guardar:',
    exportImg: 'Imagen',
    exportPdf: 'PDF',
    exportStudio: 'Estudio',
    audioHint: 'Las explicaciones se escuchan en español y la aleya se recita automáticamente por el Sheij Muhammad Jibril.',
    goldenRuleLabel: 'Regla de Oro de Tazkiyah',
    practicalStepsLabel: 'Pasos Prácticos Diarios',
    quranEvidenceLabel: 'Evidencia Coránica Verificada',
    hadithEvidenceLabel: 'Hadiz Profético Auténtico',
    soulMapTitle: 'Mapa de los 7 Niveles del Alma',
    soulMapDesc: 'Guía clara para reconocer el estado interior y ascender serenamente hacia la paz del corazón.',
    soulSignsLabel: 'Señales:',
    soulRiseLabel: 'Cómo ascender:',
    quizTitle: 'Cuestionario de Conciencia del Corazón y Ética',
    quizSubtitle: '12 preguntas interactivas con explicación académica inmediata.',
    quizCorrect: '¡Excelente! Respuesta acertada',
    quizWrong: 'Revisa la explicación verificada',
    quizNext: 'Siguiente pregunta',
    quizFinish: 'Ver resultado',
    quizOpenRelated: 'Abrir expediente completo',
    quizResultTitle: 'Tu resultado en Tazkiyah',
    quizRetry: 'Repetir cuestionario',
    dossiersWord: 'Expedientes',
    cardsWord: 'Tarjetas',
    tracksWord: 'Rutas 7 días',
    questionsWord: 'Preguntas',
  },
  fr: {
    backToHub: 'Retour à Tazkiyah & Éthique',
    backToSection: 'Retour à la section',
    homeLabel: 'Accueil',
    openSection: 'Ouvrir la section',
    openDossier: 'Lire le dossier complet',
    openCard: 'Ouvrir la fiche',
    sec1Title: '1. Véritable Zuhd & Tawakkul vs passivité',
    sec1Desc: 'Le Zuhd authentique (cœur libre, mains actives), la confiance en Dieu alliée à l’effort, et le travail comme adoration.',
    sec2Title: '2. Éthique Prophétique, Chevalerie & Compagnons',
    sec2Desc: 'L’éthique au cœur de l’Islam, l’exemple du Prophète ﷺ au foyer et en société, chevalerie (Futuwwah) et noblesse des Compagnons.',
    sec3Title: '3. Les 7 Degrés de l’Âme & Maîtrise de Soi',
    sec3Desc: 'De l’âme impulsive à l’âme apaisée et satisfaite, maîtrise de la colère et plan quotidien pour se rapprocher de Dieu.',
    sec4Title: '4. Fiches de Guérison du Cœur (10 Fiches)',
    sec4Desc: 'Remèdes coraniques et prophétiques contre anxiété, insouciance, envie, orgueil et colère — export PNG & PDF.',
    sec5Title: '5. Parcours Pratiques de Tazkiyah (7 Jours)',
    sec5Desc: 'Programmes progressifs sur 7 jours avec suivi quotidien.',
    sec6Title: '6. Quiz d’Éthique & Purification (12 Questions)',
    sec6Desc: '12 questions interactives avec explications immédiates et lien vers le dossier.',
    searchPlaceholder: 'Rechercher (Zuhd, Tawakkul, âme, anxiété, colère, Compagnons)...',
    heartSearchPlaceholder: 'Rechercher un état du cœur...',
    copyBtn: 'Copier',
    copiedBtn: 'Copié',
    exportRowLabel: 'Exporter :',
    exportImg: 'Image',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Les explications sont lues en français et le verset est récité automatiquement par Cheikh Muhammad Jibril.',
    goldenRuleLabel: 'Règle d’Or',
    practicalStepsLabel: 'Étapes Pratiques Quotidiennes',
    quranEvidenceLabel: 'Preuve Coranique Vérifiée',
    hadithEvidenceLabel: 'Hadith Authentique',
    soulMapTitle: 'Les 7 Degrés de l’Âme — Carte d’Élévation',
    soulMapDesc: 'Un repère coranique clair pour passer de l’impulsivité à la sérénité.',
    soulSignsLabel: 'Signes :',
    soulRiseLabel: 'Comment s’élever :',
    quizTitle: 'Quiz de Purification du Cœur & Éthique',
    quizSubtitle: '12 questions interactives avec explication immédiate.',
    quizCorrect: 'Excellent ! Réponse exacte',
    quizWrong: 'Consultez l’explication vérifiée',
    quizNext: 'Question suivante',
    quizFinish: 'Voir le score',
    quizOpenRelated: 'Ouvrir le dossier lié',
    quizResultTitle: 'Votre score',
    quizRetry: 'Recommencer',
    dossiersWord: 'Dossiers',
    cardsWord: 'Fiches',
    tracksWord: 'Parcours 7j',
    questionsWord: 'Questions',
  },
  nl: {
    backToHub: 'Terug naar Tazkiyah & Ethiek',
    backToSection: 'Terug naar sectie',
    homeLabel: 'Start',
    openSection: 'Open sectie',
    openDossier: 'Lees volledig dossier',
    openCard: 'Open kaart',
    sec1Title: '1. Echt Zuhd & Tawakkul vs. luiheid',
    sec1Desc: 'Authentiek Zuhd (vrij hart, actieve handen), vertrouwen op Allah met inzet en werk als aanbidding.',
    sec2Title: '2. Profetische Ethiek, Ridderlijkheid & Metgezellen',
    sec2Desc: 'Karakter als kern van de Islam, voorbeeld van de Profeet ﷺ thuis en daarbuiten, en omgang van de Metgezellen.',
    sec3Title: '3. Zeven Niveaus van de Ziel & Zelfbeheersing',
    sec3Desc: 'Van de impulsieve ziel tot de rustige en tevreden ziel, woedebeheersing en dagelijkse groei.',
    sec4Title: '4. Hartgenezingskaarten (10 Kaarten)',
    sec4Desc: 'Praktische remedies tegen angst, afleiding, jaloezie, trots en woede — met PNG & PDF export.',
    sec5Title: '5. Praktische 7-Daagse Tazkiyah Paden',
    sec5Desc: 'Stapsgewijze dagelijkse oefeningen voor karakteropbouw.',
    sec6Title: '6. Quiz Hart & Ethiek (12 Vragen)',
    sec6Desc: '12 interactieve vragen met directe uitleg.',
    searchPlaceholder: 'Zoek in Tazkiyah & Ethiek...',
    heartSearchPlaceholder: 'Zoek een harttoestand...',
    copyBtn: 'Kopiëren',
    copiedBtn: 'Gekopieerd',
    exportRowLabel: 'Opslaan:',
    exportImg: 'Afbeelding',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Uitleg wordt in het Nederlands voorgelezen en het Koranvers wordt gereciteerd door Sheikh Muhammad Jibril.',
    goldenRuleLabel: 'Gouden Regel',
    practicalStepsLabel: 'Praktische Dagelijkse Stappen',
    quranEvidenceLabel: 'Koranisch Bewijs',
    hadithEvidenceLabel: 'Authentieke Hadith',
    soulMapTitle: 'De 7 Niveaus van de Ziel',
    soulMapDesc: 'Koranische gids van impulsiviteit naar innerlijke vrede.',
    soulSignsLabel: 'Tekenen:',
    soulRiseLabel: 'Hoe te groeien:',
    quizTitle: 'Quiz Hartbewustzijn & Ethiek',
    quizSubtitle: '12 interactieve vragen met directe uitleg.',
    quizCorrect: 'Uitstekend! Juist antwoord',
    quizWrong: 'Bekijk de uitleg',
    quizNext: 'Volgende vraag',
    quizFinish: 'Bekijk resultaat',
    quizOpenRelated: 'Open volledig dossier',
    quizResultTitle: 'Jouw score',
    quizRetry: 'Opnieuw proberen',
    dossiersWord: 'Dossiers',
    cardsWord: 'Kaarten',
    tracksWord: '7-daagse paden',
    questionsWord: 'Vragen',
  },
  de: {
    backToHub: 'Zurück zu Tazkiya & Ethik',
    backToSection: 'Zurück zum Bereich',
    homeLabel: 'Startseite',
    openSection: 'Bereich öffnen',
    openDossier: 'Vollständiges Dossier lesen',
    openCard: 'Karte öffnen',
    sec1Title: '1. Wahres Zuhd & Tawakkul vs. Passivität',
    sec1Desc: 'Authentisches Zuhd (freies Herz, tätige Hände), Gottvertrauen mit Einsatz und Arbeit als Gottesdienst.',
    sec2Title: '2. Prophetische Ethik, Ritterlichkeit & Gefährten',
    sec2Desc: 'Charakter als Kern des Islam, das Vorbild des Propheten ﷺ in Familie und Gesellschaft sowie der Umgang der Gefährten.',
    sec3Title: '3. Sieben Stufen der Seele & Selbstbeherrschung',
    sec3Desc: 'Von der triebhaften bis zur ruhigen, zufriedenen Seele, Zornkontrolle und tägliches spirituelles Wachstum.',
    sec4Title: '4. Karten zur Herzensheilung (10 Karten)',
    sec4Desc: 'Koranische und prophetische Heilmittel gegen Angst, Neid, Hochmut, Zorn und Verzweiflung — PNG & PDF.',
    sec5Title: '5. Praktische 7-Tage-Tazkiya-Pfade',
    sec5Desc: 'Schrittweise 7-Tage-Übungen für Charakter und Herzensruhe.',
    sec6Title: '6. Quiz für Herz & Ethik (12 Fragen)',
    sec6Desc: '12 interaktive Fragen mit sofortiger Erklärung.',
    searchPlaceholder: 'In Tazkiya & Ethik suchen...',
    heartSearchPlaceholder: 'Herzenszustand suchen...',
    copyBtn: 'Kopieren',
    copiedBtn: 'Kopiert',
    exportRowLabel: 'Export:',
    exportImg: 'Bild',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Erklärungen werden auf Deutsch gesprochen, während der Koranvers automatisch von Scheich Muhammad Jibril rezitiert wird.',
    goldenRuleLabel: 'Goldene Regel',
    practicalStepsLabel: 'Praktische Schritte für den Alltag',
    quranEvidenceLabel: 'Koranischer Nachweis',
    hadithEvidenceLabel: 'Authentischer Hadith',
    soulMapTitle: 'Die 7 Stufen der Seele',
    soulMapDesc: 'Koranischer Wegweiser von innerer Unruhe zu Frieden und Zufriedenheit.',
    soulSignsLabel: 'Anzeichen:',
    soulRiseLabel: 'Wie man aufsteigt:',
    quizTitle: 'Quiz zu Herzensreinigung & Ethik',
    quizSubtitle: '12 interaktive Fragen mit sofortiger Erklärung.',
    quizCorrect: 'Ausgezeichnet! Richtige Antwort',
    quizWrong: 'Sieh dir die Erklärung an',
    quizNext: 'Nächste Frage',
    quizFinish: 'Ergebnis anzeigen',
    quizOpenRelated: 'Zugehöriges Dossier öffnen',
    quizResultTitle: 'Dein Ergebnis',
    quizRetry: 'Quiz wiederholen',
    dossiersWord: 'Dossiers',
    cardsWord: 'Karten',
    tracksWord: '7-Tage-Pfade',
    questionsWord: 'Fragen',
  },
  tr: {
    backToHub: 'Tezkiye ve Ahlaka Dön',
    backToSection: 'Bölüme Dön',
    homeLabel: 'Ana Sayfa',
    openSection: 'Bölümü Aç',
    openDossier: 'Tam Dosyayı Oku',
    openCard: 'Şifa Kartını Aç',
    sec1Title: '1. Gerçek Zühd Anlayışı ve Tevekkül - Tevâkül Farkı',
    sec1Desc: 'Elin değil kalbin dünyadan özgür olması, sebeplere sarılarak tevekkül, çalışmanın ibadet değeri ve kanaat.',
    sec2Title: '2. Peygamber Ahlakı, Fütüvvet ve Sahabe Ahlakı',
    sec2Desc: 'Dinin özü olarak güzel ahlak, Hz. Peygamber’in ﷺ aile ve toplum ahlakı, fütüvvet ve sahabenin kardeşliği.',
    sec3Title: '3. Nefsin Yedi Mertebesi ve Nefis Terbiyesi',
    sec3Desc: 'Nefs-i Emmâre’den Levvâme’ye, Mutmainne ve Râdiye’ye yükseliş, öfke kontrolü ve Allah ile bağı güçlendirme.',
    sec4Title: '4. Kalp Hastalıkları Şifa Kartları (10 Kart)',
    sec4Desc: 'Kaygı, gaflet, haset, kibir, öfke ve ümitsizlik için Kur’an ve Sünnet reçeteleri — PNG ve PDF indirme.',
    sec5Title: '5. Pratik 7 Günlük Tezkiye Rotaları',
    sec5Desc: 'Anne-babaya iyilik, huşu, sabır ve gönül alma için 7 günlük uygulamalı programlar.',
    sec6Title: '6. Kalp ve Ahlak Bilinci Testi (12 Soru)',
    sec6Desc: 'Anında ilmî açıklamalı 12 etkileşimli soru.',
    searchPlaceholder: 'Tezkiye ve ahlakta ara (zühd, tevekkül, nefis, öfke, kaygı)...',
    heartSearchPlaceholder: 'Kalp hali ara...',
    copyBtn: 'Kopyala',
    copiedBtn: 'Kopyalandı',
    exportRowLabel: 'Kaydet:',
    exportImg: 'Görsel',
    exportPdf: 'PDF',
    exportStudio: 'Stüdyo',
    audioHint: 'Açıklamalar Türkçe okunur; Kur’an ayeti ise Şeyh Muhammed Cibrîl’in tilavetiyle dinletilir.',
    goldenRuleLabel: 'Altın Tezkiye İlkesi',
    practicalStepsLabel: 'Günlük Uygulama Adımları',
    quranEvidenceLabel: 'Kur’an Delili',
    hadithEvidenceLabel: 'Sahih Hadis Delili',
    soulMapTitle: 'Nefsin Yedi Mertebesi Haritası',
    soulMapDesc: 'Nefs-i Emmâre’den Mutmainne ve Râdiye’ye adım adım yükseliş rehberi.',
    soulSignsLabel: 'Belirtiler:',
    soulRiseLabel: 'Nasıl yükselirsin:',
    quizTitle: 'Kalp ve Ahlak Bilinci Testi',
    quizSubtitle: '12 soruda tezkiye ve ahlak ilkelerini pekiştir.',
    quizCorrect: 'Tebrikler! Doğru cevap',
    quizWrong: 'Doğrulanmış açıklamayı incele',
    quizNext: 'Sonraki Soru',
    quizFinish: 'Sonucu Gör',
    quizOpenRelated: 'İlgili tam dosyayı aç',
    quizResultTitle: 'Test Sonucun',
    quizRetry: 'Tekrarla',
    dossiersWord: 'Dosya',
    cardsWord: 'Şifa Kartı',
    tracksWord: '7 Günlük Rota',
    questionsWord: 'Soru',
  },
  id: {
    backToHub: 'Kembali ke Tazkiyah & Akhlak',
    backToSection: 'Kembali ke Bagian',
    homeLabel: 'Beranda',
    openSection: 'Buka Bagian',
    openDossier: 'Baca Berkas Lengkap',
    openCard: 'Buka Kartu Terapi',
    sec1Title: '1. Hakikat Zuhud & Tawakal vs. Pasrah Malas',
    sec1Desc: 'Zuhud sejati (dunia di tangan bukan di hati), perbedaan tawakal dan tawakul, kerja sebagai ibadah, serta qanaah.',
    sec2Title: '2. Akhlak Nabi ﷺ, Kesatriaan & Akhlak Sahabat',
    sec2Desc: 'Akhlak sebagai inti agama, teladan Nabi ﷺ di rumah & masyarakat, etika kesatria, dan persaudaraan para Sahabat.',
    sec3Title: '3. Tujuh Tingkatan Jiwa & Pengendalian Diri',
    sec3Desc: 'Dari Nafs Ammarah ke Lawwamah, Mutmainnah & Radhiyah, kendali amarah, dan langkah harian mendekat kepada Allah.',
    sec4Title: '4. Kartu Terapi Penyakit Hati (10 Kartu)',
    sec4Desc: 'Obat Al-Qur’an & Sunnah untuk cemas, lalai, hasad, sombong, marah, dan putus asa — siap unduh PNG & PDF.',
    sec5Title: '5. Jalur Tazkiyah Praktis (7 Hari)',
    sec5Desc: 'Latihan harian terstruktur 7 hari untuk bakti orang tua, khusyuk, dan kesabaran.',
    sec6Title: '6. Kuis Kesadaran Hati & Akhlak (12 Soal)',
    sec6Desc: '12 soal interaktif dengan penjelasan ilmiah instan.',
    searchPlaceholder: 'Cari di Tazkiyah & Akhlak (zuhud, tawakal, jiwa, marah, cemas)...',
    heartSearchPlaceholder: 'Cari kondisi hati...',
    copyBtn: 'Salin',
    copiedBtn: 'Tersalin',
    exportRowLabel: 'Simpan:',
    exportImg: 'Gambar',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Penjelasan dibacakan dalam bahasa Indonesia, sedangkan ayat Al-Qur’an dilantunkan oleh Syekh Muhammad Jibril.',
    goldenRuleLabel: 'Kaidah Emas Tazkiyah',
    practicalStepsLabel: 'Langkah Praktis Harian',
    quranEvidenceLabel: 'Dalil Al-Qur’an',
    hadithEvidenceLabel: 'Hadis Shahih',
    soulMapTitle: 'Peta 7 Tingkatan Jiwa (Nafs)',
    soulMapDesc: 'Panduan Al-Qur’an untuk naik perlahan menuju jiwa yang tenang dan ridha.',
    soulSignsLabel: 'Tanda:',
    soulRiseLabel: 'Cara naik tingkat:',
    quizTitle: 'Kuis Kesadaran Hati & Akhlak',
    quizSubtitle: '12 soal interaktif dengan penjelasan ilmiah instan.',
    quizCorrect: 'Bagus! Jawaban tepat',
    quizWrong: 'Pelajari penjelasan ilmiahnya',
    quizNext: 'Soal Berikutnya',
    quizFinish: 'Lihat Hasil',
    quizOpenRelated: 'Buka berkas lengkap soal ini',
    quizResultTitle: 'Skor Tazkiyah Anda',
    quizRetry: 'Ulangi Kuis',
    dossiersWord: 'Berkas',
    cardsWord: 'Kartu Terapi',
    tracksWord: 'Jalur 7 Hari',
    questionsWord: 'Soal',
  },
  it: {
    backToHub: 'Torna a Tazkiyah ed Etica',
    backToSection: 'Torna alla sezione',
    homeLabel: 'Home',
    openSection: 'Apri sezione',
    openDossier: 'Leggi dossier completo',
    openCard: 'Apri scheda',
    sec1Title: '1. Vero Zuhd e Tawakkul vs. passività',
    sec1Desc: 'Zuhd autentico (cuore libero, mani attive), fiducia in Dio unita all’impegno e lavoro come atto di devozione.',
    sec2Title: '2. Etica Profetica, Cavalleria e Compagni',
    sec2Desc: 'Il carattere come cuore dell’Islam, l’esempio del Profeta ﷺ in casa e nella società e la fratellanza dei Compagni.',
    sec3Title: '3. I 7 Livelli dell’Anima e Padronanza di Sé',
    sec3Desc: 'Dall’anima impulsiva all’anima serena e appagata, controllo dell’ira e crescita spirituale quotidiana.',
    sec4Title: '4. Schede di Cura del Cuore (10 Schede)',
    sec4Desc: 'Rimedi coranici e profetici per ansia, distrazione, invidia, orgoglio e rabbia — esportabili in PNG e PDF.',
    sec5Title: '5. Percorsi Pratici di Tazkiyah (7 Giorni)',
    sec5Desc: 'Percorsi guidati di 7 giorni con esercizi concreti quotidiani.',
    sec6Title: '6. Quiz di Etica e Cuore (12 Domande)',
    sec6Desc: '12 domande interattive con spiegazione immediata.',
    searchPlaceholder: 'Cerca in Tazkiyah ed Etica...',
    heartSearchPlaceholder: 'Cerca uno stato del cuore...',
    copyBtn: 'Copia',
    copiedBtn: 'Copiado',
    exportRowLabel: 'Salva:',
    exportImg: 'Immagine',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Le spiegazioni sono lette in italiano e il versetto coranico è recitato automaticamente dallo Sceicco Muhammad Jibril.',
    goldenRuleLabel: 'Regola d’Oro',
    practicalStepsLabel: 'Passi Pratici Quotidiani',
    quranEvidenceLabel: 'Prova Coranica',
    hadithEvidenceLabel: 'Hadith Autentico',
    soulMapTitle: 'Mappa dei 7 Livelli dell’Anima',
    soulMapDesc: 'Guida coranica dall’impulsività alla pace interiore.',
    soulSignsLabel: 'Segni:',
    soulRiseLabel: 'Come elevarsi:',
    quizTitle: 'Quiz di Consapevolezza del Cuore ed Etica',
    quizSubtitle: '12 domande interattive con spiegazione immediata.',
    quizCorrect: 'Ottimo! Risposta precisa',
    quizWrong: 'Esamina la spiegazione verificata',
    quizNext: 'Prossima domanda',
    quizFinish: 'Vedi risultato',
    quizOpenRelated: 'Apri dossier completo',
    quizResultTitle: 'Il tuo punteggio',
    quizRetry: 'Ripeti quiz',
    dossiersWord: 'Dossier',
    cardsWord: 'Schede',
    tracksWord: 'Percorsi 7g',
    questionsWord: 'Domande',
  },
};

interface TazkiyahTracksWorkspaceProps {
  initialBranchId?: string;
}

export const TazkiyahTracksWorkspace: React.FC<TazkiyahTracksWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = TAZKIYAH_UI_9[locale] || TAZKIYAH_UI_9.en;
  const trackCopy = WORKSPACE_LOCALES[locale].tazkiyah;

  const [activeSection, setActiveSection] = useState<TazkiyahSectionKey>('hub');
  const [returnSection, setReturnSection] = useState<TazkiyahSectionKey>('hub');
  const [selectedDossierId, setSelectedDossierId] = useState<string | null>(null);
  const [selectedHeartCardId, setSelectedHeartCardId] = useState<string | null>(null);
  const [selectedAdabChapterId, setSelectedAdabChapterId] = useState<string | null>(null);
  const [selectedPathStationId, setSelectedPathStationId] = useState<string | null>(null);
  const [selectedWisdomChapterId, setSelectedWisdomChapterId] = useState<string | null>(null);
  const [selectedWisdomQuoteId, setSelectedWisdomQuoteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Search states
  const [hubSearch, setHubSearch] = useState('');
  const [heartSearch, setHeartSearch] = useState('');

  // 7-Day Tracks state
  const [selectedTrackId, setSelectedTrackId] = useState<string>(TAZKIYAH_TRACKS[0].id);
  const [trackProgress, setTrackProgress] = useState<ProgressMap>(() => loadTrackProgress());
  const [justSavedDay, setJustSavedDay] = useState<number | null>(null);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const topRef = useRef<HTMLDivElement | null>(null);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  // Support deep links from Rafiqi, Sidebar, Tour, and Continue Reading!
  useEffect(() => {
    if (!initialBranchId) return;
    if (
      initialBranchId === 'wisdom-sayings' ||
      initialBranchId === 'path-to-allah' ||
      initialBranchId === 'prophetic-adab' ||
      initialBranchId === 'zahid-tawakkul' ||
      initialBranchId === 'prophetic-ethics' ||
      initialBranchId === 'soul-levels' ||
      initialBranchId === 'heart-cards' ||
      initialBranchId === 'tazkiyah-tracks' ||
      initialBranchId === 'tazkiyah-quiz'
    ) {
      setActiveSection(initialBranchId);
      setSelectedDossierId(null);
      setSelectedHeartCardId(null);
      setSelectedAdabChapterId(null);
      setSelectedPathStationId(null);
      setSelectedWisdomChapterId(null);
      setSelectedWisdomQuoteId(null);
      scrollToTop();
      return;
    }

    if (initialBranchId.startsWith('wisdom-sayings:')) {
      const rest = initialBranchId.replace(/^wisdom-sayings:/, '');
      setActiveSection('wisdom-sayings');
      setSelectedDossierId(null);
      setSelectedHeartCardId(null);
      setSelectedAdabChapterId(null);
      setSelectedPathStationId(null);
      if (rest.startsWith('quote:')) {
        setSelectedWisdomQuoteId(rest.replace(/^quote:/, ''));
        setSelectedWisdomChapterId(null);
      } else {
        setSelectedWisdomChapterId(rest);
        setSelectedWisdomQuoteId(null);
      }
      scrollToTop();
      return;
    }

    const cleanPathId = initialBranchId.replace(/^path-allah:/, '');
    const directPathStation = PATH_TO_ALLAH_STATIONS.find((s) => s.id === cleanPathId);
    if (directPathStation || initialBranchId.startsWith('path-allah:')) {
      setActiveSection('path-to-allah');
      setSelectedPathStationId(directPathStation ? directPathStation.id : null);
      setSelectedDossierId(null);
      setSelectedHeartCardId(null);
      setSelectedAdabChapterId(null);
      scrollToTop();
      return;
    }

    if (initialBranchId === 'prophetic-adab:quiz') {
      setActiveSection('prophetic-adab');
      setSelectedAdabChapterId('quiz');
      setSelectedPathStationId(null);
      setSelectedDossierId(null);
      setSelectedHeartCardId(null);
      scrollToTop();
      return;
    }

    const directAdabChapter = PROPHETIC_ADAB_CHAPTERS.find((c) => c.id === initialBranchId);
    if (directAdabChapter) {
      setActiveSection('prophetic-adab');
      setSelectedAdabChapterId(directAdabChapter.id);
      setSelectedPathStationId(null);
      setSelectedDossierId(null);
      setSelectedHeartCardId(null);
      scrollToTop();
      return;
    }

    const directDossier = TAZKIYAH_DOSSIERS.find((d) => d.id === initialBranchId);
    if (directDossier) {
      setReturnSection(directDossier.axis);
      setActiveSection(directDossier.axis);
      setSelectedDossierId(directDossier.id);
      setSelectedHeartCardId(null);
      setSelectedAdabChapterId(null);
      scrollToTop();
      return;
    }

    const directCard = HEART_HEALING_CARDS.find((c) => c.id === initialBranchId);
    if (directCard) {
      setReturnSection('heart-cards');
      setActiveSection('heart-cards');
      setSelectedDossierId(null);
      setSelectedHeartCardId(directCard.id);
      setSelectedAdabChapterId(null);
      scrollToTop();
      return;
    }

    const directTrack = TAZKIYAH_TRACKS.find((t) => t.id === initialBranchId);
    if (directTrack) {
      setSelectedTrackId(directTrack.id);
      setActiveSection('tazkiyah-tracks');
      setSelectedDossierId(null);
      setSelectedHeartCardId(null);
      setSelectedAdabChapterId(null);
      scrollToTop();
    }
  }, [initialBranchId]);

  const openHub = () => {
    setActiveSection('hub');
    setSelectedDossierId(null);
    setSelectedHeartCardId(null);
    setSelectedAdabChapterId(null);
    setSelectedPathStationId(null);
    setSelectedWisdomChapterId(null);
    setSelectedWisdomQuoteId(null);
    scrollToTop();
  };

  const openSection = (sec: TazkiyahSectionKey) => {
    setActiveSection(sec);
    setSelectedDossierId(null);
    setSelectedHeartCardId(null);
    setSelectedAdabChapterId(null);
    setSelectedPathStationId(null);
    setSelectedWisdomChapterId(null);
    setSelectedWisdomQuoteId(null);
    if (sec === 'tazkiyah-quiz') {
      setQuizIndex(0);
      setSelectedOption(null);
      setQuizScore(0);
      setQuizFinished(false);
    }
    scrollToTop();
  };

  const openWisdomQuote = (saying: WisdomSaying) => {
    setSelectedDossierId(null);
    setSelectedHeartCardId(null);
    setSelectedAdabChapterId(null);
    setSelectedPathStationId(null);
    setSelectedWisdomChapterId(saying.chapterId);
    setSelectedWisdomQuoteId(saying.id);
    setActiveSection('wisdom-sayings');
    scrollToTop();
  };

  const openPathStation = (st: PathToAllahStation) => {
    setSelectedDossierId(null);
    setSelectedHeartCardId(null);
    setSelectedAdabChapterId(null);
    setSelectedPathStationId(st.id);
    setActiveSection('path-to-allah');
    scrollToTop();
  };

  const openAdabChapter = (ch: PropheticAdabChapter) => {
    setSelectedDossierId(null);
    setSelectedHeartCardId(null);
    setSelectedPathStationId(null);
    setSelectedAdabChapterId(ch.id);
    setActiveSection('prophetic-adab');
    scrollToTop();
  };

  const openDossier = (dossier: TazkiyahDossier, fromSec?: TazkiyahSectionKey) => {
    const origin = fromSec || (activeSection !== 'hub' ? activeSection : dossier.axis);
    setReturnSection(origin);
    setSelectedHeartCardId(null);
    setSelectedDossierId(dossier.id);
    recordReadingProgress({
      sectionId: 'tazkiyah',
      titleAr: dossier.titleAr,
      titleEn: dossier.titleEn,
      subtitleAr: 'التزكية والأخلاق وبناء النفس',
      subtitleEn: 'Tazkiyah, Ethics & Soul Purification',
      routePath: `/encyclopedia/tazkiyah?branch=${dossier.id}`,
      itemId: dossier.id,
    });
    scrollToTop();
  };

  const openHeartCard = (card: HeartHealingCard, fromSec?: TazkiyahSectionKey) => {
    setReturnSection(fromSec || 'heart-cards');
    setSelectedDossierId(null);
    setSelectedHeartCardId(card.id);
    recordReadingProgress({
      sectionId: 'tazkiyah',
      titleAr: `بطاقة علاج: ${card.diseaseAr}`,
      titleEn: `Heart Cure: ${card.diseaseEn}`,
      subtitleAr: 'بطاقات علاج أمراض القلوب · التزكية والأخلاق',
      subtitleEn: 'Heart Healing Cards · Tazkiyah & Ethics',
      routePath: `/encyclopedia/tazkiyah?branch=${card.id}`,
      itemId: card.id,
    });
    scrollToTop();
  };

  const activeDossier = useMemo(
    () => (selectedDossierId ? TAZKIYAH_DOSSIERS.find((d) => d.id === selectedDossierId) || null : null),
    [selectedDossierId]
  );

  const activeHeartCard = useMemo(
    () => (selectedHeartCardId ? HEART_HEALING_CARDS.find((c) => c.id === selectedHeartCardId) || null : null),
    [selectedHeartCardId]
  );

  const hubSearchResults = useMemo(() => {
    const q = normalizeArabicText(hubSearch.trim()).toLowerCase();
    if (!q) {
      return {
        dossiers: [] as TazkiyahDossier[],
        cards: [] as HeartHealingCard[],
        adabChapters: [] as PropheticAdabChapter[],
        pathStations: [] as PathToAllahStation[],
        wisdomSayings: [] as WisdomSaying[],
      };
    }

    const dossiers = TAZKIYAH_DOSSIERS.filter((d) => {
      const hay = normalizeArabicText(
        `${d.titleAr} ${d.titleEn} ${d.subtitleAr} ${d.summaryAr} ${d.keywordsAr.join(' ')} ${d.keywordsEn.join(' ')}`
      ).toLowerCase();
      return hay.includes(q);
    });

    const cards = HEART_HEALING_CARDS.filter((c) => {
      const hay = normalizeArabicText(
        `${c.diseaseAr} ${c.diseaseEn} ${c.signsAr} ${c.quranCureAr} ${c.keywordsAr.join(' ')} ${c.keywordsEn.join(' ')}`
      ).toLowerCase();
      return hay.includes(q);
    });

    const adabChapters = PROPHETIC_ADAB_CHAPTERS.filter((ch) => {
      const hay = normalizeArabicText(
        `${ch.title.ar} ${ch.title[locale] || ch.title.en} ${ch.summaryByLocale.ar} ${ch.summaryByLocale[locale] || ch.summaryByLocale.en} ${ch.goldenRuleAr} ${ch.goldenRuleEn} ${ch.keywords.join(' ')}`
      ).toLowerCase();
      return hay.includes(q);
    });

    const pathStations = PATH_TO_ALLAH_STATIONS.filter((st) => {
      const hay = normalizeArabicText(
        `${st.title.ar} ${st.title[locale] || st.title.en} ${st.subtitleAr} ${st.subtitleEn} ${st.goldenRuleAr} ${st.goldenRuleEn} ${st.sourceBooksAr} ${st.keywords.join(' ')}`
      ).toLowerCase();
      return hay.includes(q);
    });

    const wisdomSayings = WISDOM_SAYINGS.filter((w) => {
      const hay = normalizeArabicText(
        `${w.textAr} ${w.textEn} ${w.authorAr} ${w.authorEn} ${w.reflectionAr} ${w.keywords.join(' ')}`
      ).toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);

    return { dossiers, cards, adabChapters, pathStations, wisdomSayings };
  }, [hubSearch, locale]);

  const filteredHeartCards = useMemo(() => {
    const q = normalizeArabicText(heartSearch.trim()).toLowerCase();
    if (!q) return HEART_HEALING_CARDS;
    return HEART_HEALING_CARDS.filter((c) => {
      const hay = normalizeArabicText(
        `${c.diseaseAr} ${c.diseaseEn} ${c.signsAr} ${c.quranCureAr} ${c.propheticCureAr} ${c.keywordsAr.join(' ')} ${c.keywordsEn.join(' ')}`
      ).toLowerCase();
      return hay.includes(q);
    });
  }, [heartSearch]);

  const DirArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const getSectionHeading = (sec: TazkiyahSectionKey): string => {
    if (sec === 'zahid-tawakkul') return ui.sec1Title;
    if (sec === 'prophetic-ethics') return ui.sec2Title;
    if (sec === 'soul-levels') return ui.sec3Title;
    if (sec === 'heart-cards') return ui.sec4Title;
    if (sec === 'tazkiyah-tracks') return ui.sec5Title;
    if (sec === 'tazkiyah-quiz') return ui.sec6Title;
    return ui.backToHub;
  };

  const renderSecondaryEmeraldBar = (
    currentLabel: string,
    backLabel: string,
    onBack: () => void,
    extraBackHub?: boolean
  ) => (
    <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex items-center gap-2 min-w-0">
        <HeartHandshake className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0" />
        <span className="text-xs sm:text-sm font-bold text-emerald-950 dark:text-emerald-100 break-words leading-snug">
          {currentLabel}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-700/35 bg-[var(--bg-surface)] text-xs font-bold text-emerald-900 dark:text-emerald-200 hover:border-emerald-600 cursor-pointer transition-colors"
        >
          <BackArrow className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </button>

        {extraBackHub && (
          <button
            type="button"
            onClick={openHub}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            <span>{ui.backToHub}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => navigate({ view: 'home' })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>{ui.homeLabel}</span>
        </button>
      </div>
    </div>
  );

  // =========================================================================
  // LEVEL 3A — STANDALONE TAZKIYAH DOSSIER READER
  // =========================================================================
  if (activeDossier) {
    const title = isAr ? activeDossier.titleAr : activeDossier.titleEn;
    const subtitle = isAr ? activeDossier.subtitleAr : activeDossier.subtitleEn;
    const summary = isAr ? activeDossier.summaryAr : activeDossier.summaryEn;
    const qMeaning = isAr ? activeDossier.quranMeaningAr : activeDossier.quranMeaningEn;
    const qRefLabel = isAr ? activeDossier.quranRefAr : activeDossier.quranRefEn;
    const hadithText = isAr ? activeDossier.hadithTextAr : activeDossier.hadithTextEn;
    const hadithRef = isAr ? activeDossier.hadithRefAr : activeDossier.hadithRefEn;
    const goldenRule = isAr ? activeDossier.goldenRuleAr : activeDossier.goldenRuleEn;
    const steps = isAr ? activeDossier.practicalStepsAr : activeDossier.practicalStepsEn;
    const source = isAr ? activeDossier.sourceAr : activeDossier.sourceEn;

    const siblings = TAZKIYAH_DOSSIERS.filter((d) => d.axis === activeDossier.axis);
    const curIdx = siblings.findIndex((d) => d.id === activeDossier.id);
    const prevDossier = curIdx > 0 ? siblings[curIdx - 1] : null;
    const nextDossier = curIdx >= 0 && curIdx < siblings.length - 1 ? siblings[curIdx + 1] : null;

    const sectionsSpeech = activeDossier.sections
      .map((s) => `${isAr ? s.headingAr : s.headingEn}. ${isAr ? s.bodyAr : s.bodyEn}`)
      .join(' ');

    const speechSegments: SpeechSegment[] = [
      {
        kind: 'tts',
        text: `${title}. ${summary} ${sectionsSpeech}`,
        lang: locale,
        style: 'scholar',
      },
      {
        kind: 'quran',
        ref: {
          surah: activeDossier.quranRef.surah,
          fromAyah: activeDossier.quranRef.ayah,
          ...(activeDossier.quranRef.endAyah ? { toAyah: activeDossier.quranRef.endAyah } : {}),
        },
      },
      {
        kind: 'tts',
        text: `${qMeaning}. ${hadithText}. ${goldenRule}`,
        lang: locale,
        style: 'scholar',
      },
    ];

    const copyText = [
      title,
      subtitle,
      '',
      summary,
      '',
      ...activeDossier.sections.map(
        (s) => `${isAr ? s.headingAr : s.headingEn}\n${isAr ? s.bodyAr : s.bodyEn}`
      ),
      '',
      `${activeDossier.quranVerseAr} — ${qRefLabel}`,
      `${hadithText} (${hadithRef})`,
      `${ui.goldenRuleLabel}: ${goldenRule}`,
    ].join('\n');

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(copyText);
        setCopiedId(activeDossier.id);
        window.setTimeout(
          () => setCopiedId((prev) => (prev === activeDossier.id ? null : prev)),
          2200
        );
      } catch {
        // ignore clipboard unavailability
      }
    };

    const handleBack = () => {
      setSelectedDossierId(null);
      setActiveSection(returnSection);
      scrollToTop();
    };

    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(
          getSectionHeading(activeDossier.axis),
          returnSection === 'hub' ? ui.backToHub : ui.backToSection,
          handleBack,
          returnSection !== 'hub'
        )}

        <article className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6 shadow-xs">
          <header className="space-y-2.5 border-b border-[var(--border-hairline)] pb-5">
            <p className="text-xs font-bold text-[var(--accent-secondary)]">
              {getSectionHeading(activeDossier.axis)} · {source}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {subtitle}
            </p>
          </header>

          {/* TOP UNIFIED EDITORIAL ACTION TOOLBAR BEFORE TEXT */}
          <EditorialActionToolbar
            speechId={`tazkiyah-dossier-${activeDossier.id}-${locale}`}
            speechText={`${title}. ${summary} ${sectionsSpeech}`}
            speechSegments={speechSegments}
            speechLang={locale}
            voiceStyle="scholar"
            onCopy={handleCopy}
            copied={copiedId === activeDossier.id}
            copyLabel={ui.copyBtn}
            copiedLabel={ui.copiedBtn}
            exportRowLabel={ui.exportRowLabel}
            onExportImage={() => {
              void downloadTazkiyahDossierPng(activeDossier, isAr);
            }}
            exportImageLabel={ui.exportImg}
            onExportPdf={() => printTazkiyahDossier(activeDossier, isAr)}
            exportPdfLabel={ui.exportPdf}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr ? 'الزاهد · التزكية والأخلاق' : 'Al-Zahid · Tazkiyah & Ethics',
                  mainText: `${activeDossier.quranVerseAr}\n\n${goldenRule}`,
                  source: `${qRefLabel} · ${title}`,
                  isQuranText: true,
                  lockedContent: true,
                },
                navigate
              )
            }
            openStudioLabel={ui.exportStudio}
            audioHint={ui.audioHint}
          />

          {/* GOLDEN RULE HIGHLIGHT */}
          <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 space-y-1.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)] flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>{ui.goldenRuleLabel}</span>
            </div>
            <p className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-relaxed">
              {goldenRule}
            </p>
          </section>

          {/* INTRO SUMMARY */}
          <p className="text-base sm:text-lg text-[var(--text-primary)] leading-[1.95]">
            {summary}
          </p>

          {/* STRUCTURED EXPOSITION SECTIONS */}
          <div className="space-y-4">
            {activeDossier.sections.map((sec, idx) => (
              <section
                key={idx}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2.5"
              >
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {isAr ? sec.headingAr : sec.headingEn}
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.95] whitespace-pre-line">
                  {isAr ? sec.bodyAr : sec.bodyEn}
                </p>
              </section>
            ))}
          </div>

          {/* EMBEDDED 7-STAGE SOUL MAP WHEN VIEWING seven-levels-of-soul */}
          {activeDossier.id === 'seven-levels-of-soul' && (
            <section className="space-y-3 pt-2">
              <div className="space-y-1">
                <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
                  <span>{ui.soulMapTitle}</span>
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">{ui.soulMapDesc}</p>
              </div>
              <div className="grid grid-cols-1 gap-3.5">
                {SEVEN_SOUL_LEVELS.map((stage) => (
                  <div
                    key={stage.level}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                        {isAr ? stage.nameAr : stage.nameEn}
                      </h4>
                      <QuranVerseTafsirButton
                        surah={stage.quranRef.surah}
                        ayah={stage.quranRef.ayah}
                        endAyah={stage.quranRef.endAyah}
                        arabicText={stage.quranVerseAr}
                        compact
                      />
                    </div>
                    <p
                      dir="rtl"
                      className="font-quran text-xl sm:text-2xl text-[var(--text-primary)] leading-loose"
                    >
                      {stage.quranVerseAr}{' '}
                      <span className="font-sans text-xs text-[var(--accent-secondary)] font-bold">
                        ({isAr ? stage.quranRefAr : stage.quranRefEn})
                      </span>
                    </p>
                    <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                      {isAr ? stage.descriptionAr : stage.descriptionEn}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm">
                      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3">
                        <span className="font-bold text-[var(--accent-secondary)] block mb-0.5">
                          {ui.soulSignsLabel}
                        </span>
                        <span className="text-[var(--text-secondary)]">
                          {isAr ? stage.signsAr : stage.signsEn}
                        </span>
                      </div>
                      <div className="rounded-xl bg-[var(--bg-surface)] border border-emerald-700/30 p-3">
                        <span className="font-bold text-emerald-700 dark:text-emerald-300 block mb-0.5">
                          {ui.soulRiseLabel}
                        </span>
                        <span className="text-[var(--text-primary)]">
                          {isAr ? stage.howToRiseAr : stage.howToRiseEn}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* QURANIC EVIDENCE WITH TAFSIR BUTTON */}
          <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--accent-secondary)]">
                {ui.quranEvidenceLabel} · {qRefLabel}
              </span>
              <QuranVerseTafsirButton
                surah={activeDossier.quranRef.surah}
                ayah={activeDossier.quranRef.ayah}
                endAyah={activeDossier.quranRef.endAyah}
                arabicText={activeDossier.quranVerseAr}
                fallbackTranslationEn={activeDossier.quranMeaningEn}
                compact
              />
            </div>
            <p
              dir="rtl"
              className="font-quran text-2xl sm:text-3xl leading-[2.2] text-[var(--text-primary)] text-center py-2"
            >
              {activeDossier.quranVerseAr}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-hairline)] pt-3">
              {qMeaning}
            </p>
          </section>

          {/* AUTHENTICATED PROPHETIC HADITH */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2">
            <div className="text-xs font-bold text-[var(--accent-secondary)] flex items-center gap-1.5">
              <ScrollText className="w-3.5 h-3.5" />
              <span>{ui.hadithEvidenceLabel}</span>
            </div>
            <p className="font-editorial text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-[1.95]">
              {hadithText}
            </p>
            <p className="text-xs font-semibold text-[var(--text-muted)]">{hadithRef}</p>
          </section>

          {/* PRACTICAL DAILY STEPS */}
          <section className="rounded-2xl border border-emerald-700/30 bg-emerald-900/5 dark:bg-emerald-900/20 p-5 space-y-3">
            <h3 className="font-editorial text-lg font-bold text-emerald-950 dark:text-emerald-100 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0" />
              <span>{ui.practicalStepsLabel}</span>
            </h3>
            <ul className="space-y-2">
              {steps.map((st, idx) => (
                <li
                  key={idx}
                  className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed flex items-start gap-2.5"
                >
                  <span className="font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                    {formatDigits(idx + 1, isAr)}.
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* PREV / NEXT NAVIGATION */}
          <footer className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            {prevDossier ? (
              <button
                type="button"
                onClick={() => openDossier(prevDossier, returnSection)}
                className="px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer max-w-full sm:max-w-[46%]"
              >
                <BackArrow className="w-4 h-4 shrink-0 text-[var(--accent-secondary)]" />
                <span className="break-words leading-snug">{isAr ? prevDossier.titleAr : prevDossier.titleEn}</span>
              </button>
            ) : (
              <span />
            )}

            {nextDossier && (
              <button
                type="button"
                onClick={() => openDossier(nextDossier, returnSection)}
                className="px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer hover:opacity-95 max-w-full sm:max-w-[46%]"
              >
                <span className="break-words leading-snug">{isAr ? nextDossier.titleAr : nextDossier.titleEn}</span>
                <DirArrow className="w-4 h-4 shrink-0 text-[var(--zahed-gold)]" />
              </button>
            )}
          </footer>
        </article>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3B — STANDALONE HEART HEALING CARD READER
  // =========================================================================
  if (activeHeartCard) {
    const title = isAr ? activeHeartCard.diseaseAr : activeHeartCard.diseaseEn;
    const rows = getHeartCardRows(activeHeartCard, isAr);
    const qRefLabel = isAr ? activeHeartCard.quranRefAr : activeHeartCard.quranRefEn;

    const speechSegments: SpeechSegment[] = [
      {
        kind: 'tts',
        text: `${title}. ${isAr ? activeHeartCard.signsAr : activeHeartCard.signsEn}`,
        lang: locale,
        style: 'scholar',
      },
      {
        kind: 'quran',
        ref: {
          surah: activeHeartCard.quranRef.surah,
          fromAyah: activeHeartCard.quranRef.ayah,
          ...(activeHeartCard.quranRef.endAyah ? { toAyah: activeHeartCard.quranRef.endAyah } : {}),
        },
      },
      {
        kind: 'tts',
        text: `${isAr ? activeHeartCard.quranCureAr : activeHeartCard.quranCureEn}. ${
          isAr ? activeHeartCard.propheticCureAr : activeHeartCard.propheticCureEn
        }. ${isAr ? activeHeartCard.dailyExerciseAr : activeHeartCard.dailyExerciseEn}`,
        lang: locale,
        style: 'scholar',
      },
    ];

    const copyText = [title, '', ...rows.map((r) => `${r.label}:\n${r.value}`)].join('\n');

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(copyText);
        setCopiedId(activeHeartCard.id);
        window.setTimeout(
          () => setCopiedId((prev) => (prev === activeHeartCard.id ? null : prev)),
          2200
        );
      } catch {
        // ignore
      }
    };

    const handleBack = () => {
      setSelectedHeartCardId(null);
      setActiveSection(returnSection);
      scrollToTop();
    };

    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(
          ui.sec4Title,
          returnSection === 'hub' ? ui.backToHub : ui.backToSection,
          handleBack,
          returnSection !== 'hub'
        )}

        <article className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6 shadow-xs">
          <header className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
            <p className="text-xs font-bold text-[var(--accent-secondary)]">
              {isAr ? 'بطاقة تشخيص وعلاج أمراض القلوب · الزاهد' : 'Official Heart Healing Card · Al-Zahid'}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {title}
            </h2>
          </header>

          <EditorialActionToolbar
            speechId={`tazkiyah-heart-${activeHeartCard.id}-${locale}`}
            speechText={copyText}
            speechSegments={speechSegments}
            speechLang={locale}
            voiceStyle="scholar"
            onCopy={handleCopy}
            copied={copiedId === activeHeartCard.id}
            copyLabel={ui.copyBtn}
            copiedLabel={ui.copiedBtn}
            exportRowLabel={ui.exportRowLabel}
            onExportImage={() => {
              void downloadHeartHealingCardPng(activeHeartCard, isAr);
            }}
            exportImageLabel={ui.exportImg}
            onExportPdf={() => printHeartHealingCard(activeHeartCard, isAr)}
            exportPdfLabel={ui.exportPdf}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr ? 'الزاهد · بطاقة علاج القلوب' : 'Al-Zahid · Heart Healing Card',
                  mainText: `${activeHeartCard.quranVerseAr}\n\n${
                    isAr ? activeHeartCard.dailyExerciseAr : activeHeartCard.dailyExerciseEn
                  }`,
                  source: `${qRefLabel} · ${title}`,
                  isQuranText: true,
                  lockedContent: true,
                },
                navigate
              )
            }
            openStudioLabel={ui.exportStudio}
            audioHint={ui.audioHint}
          />

          <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] overflow-hidden divide-y divide-[var(--border-hairline)]">
            {rows.map((row, idx) => (
              <div key={idx} className="p-4 sm:p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[var(--accent-secondary)]">
                    {row.label}
                  </span>
                  {idx === 1 && (
                    <QuranVerseTafsirButton
                      surah={activeHeartCard.quranRef.surah}
                      ayah={activeHeartCard.quranRef.ayah}
                      endAyah={activeHeartCard.quranRef.endAyah}
                      arabicText={activeHeartCard.quranVerseAr}
                      compact
                    />
                  )}
                </div>
                <p
                  className={`text-sm sm:text-base leading-[1.9] ${
                    idx === 1
                      ? 'font-semibold text-[var(--text-primary)]'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  {row.value}
                </p>
              </div>
            ))}
          </section>
        </article>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2A — AXES 1, 2, 3 (ZAHID/TAWAKKUL, PROPHETIC ETHICS, SOUL LEVELS)
  // =========================================================================
  if (
    activeSection === 'zahid-tawakkul' ||
    activeSection === 'prophetic-ethics' ||
    activeSection === 'soul-levels'
  ) {
    const axisDossiers = TAZKIYAH_DOSSIERS.filter((d) => d.axis === activeSection);
    const heading = getSectionHeading(activeSection);
    const desc =
      activeSection === 'zahid-tawakkul'
        ? ui.sec1Desc
        : activeSection === 'prophetic-ethics'
          ? ui.sec2Desc
          : ui.sec3Desc;

    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(heading, ui.backToHub, openHub)}

        <header className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">{desc}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {axisDossiers.map((dossier) => (
            <button
              key={dossier.id}
              type="button"
              onClick={() => openDossier(dossier, activeSection)}
              className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors"
            >
              <div className="space-y-2.5">
                <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                  {isAr ? dossier.quranRefAr : dossier.quranRefEn}
                </div>
                <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                  {isAr ? dossier.titleAr : dossier.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                  {isAr ? dossier.summaryAr : dossier.summaryEn}
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--accent-secondary)]">
                <span>{ui.openDossier}</span>
                <DirArrow className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>

        {/* DIRECT 7-SOUL-LEVELS INTERACTIVE GUIDE AT THE BOTTOM OF SECTION 3 */}
        {activeSection === 'soul-levels' && (
          <section className="rounded-3xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-4">
            <div className="space-y-1">
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[var(--accent-secondary)] shrink-0" />
                <span>{ui.soulMapTitle}</span>
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">{ui.soulMapDesc}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {SEVEN_SOUL_LEVELS.map((stage) => (
                <div
                  key={stage.level}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {isAr ? stage.nameAr : stage.nameEn}
                    </h4>
                    <QuranVerseTafsirButton
                      surah={stage.quranRef.surah}
                      ayah={stage.quranRef.ayah}
                      endAyah={stage.quranRef.endAyah}
                      arabicText={stage.quranVerseAr}
                      compact
                    />
                  </div>
                  <p dir="rtl" className="font-quran text-lg text-[var(--text-primary)] leading-loose">
                    {stage.quranVerseAr}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isAr ? stage.descriptionAr : stage.descriptionEn}
                  </p>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 font-semibold leading-relaxed pt-1 border-t border-[var(--border-hairline)]">
                    {ui.soulRiseLabel} {isAr ? stage.howToRiseAr : stage.howToRiseEn}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2B — SECTION 4: HEART HEALING CARDS DIRECTORY (10 CARDS)
  // =========================================================================
  if (activeSection === 'heart-cards') {
    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(ui.sec4Title, ui.backToHub, openHub)}

        <header className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-4">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {ui.sec4Title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {ui.sec4Desc}
          </p>
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={heartSearch}
              onChange={(e) => setHeartSearch(e.target.value)}
              placeholder={ui.heartSearchPlaceholder}
              className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)]"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredHeartCards.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden flex flex-col justify-between"
            >
              <div className="p-5 space-y-3">
                <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                  {isAr ? card.quranRefAr : card.quranRefEn}
                </div>
                <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                  {isAr ? card.diseaseAr : card.diseaseEn}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {isAr ? card.signsAr : card.signsEn}
                </p>
                <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-3 text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                  <span className="font-bold text-emerald-700 dark:text-emerald-300 block mb-0.5">
                    {isAr ? 'التمرين العملي:' : 'Daily Exercise:'}
                  </span>
                  {isAr ? card.dailyExerciseAr : card.dailyExerciseEn}
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => openHeartCard(card, 'heart-cards')}
                  className="px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
                >
                  <span>{ui.openCard}</span>
                  <DirArrow className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      void downloadHeartHealingCardPng(card, isAr);
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                    <span>{ui.exportImg}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => printHeartHealingCard(card, isAr)}
                    className="px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                    <span>{ui.exportPdf}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      queueStudioCardAndNavigate(
                        {
                          kicker: isAr ? 'الزاهد · بطاقة علاج القلوب' : 'Al-Zahid · Heart Healing',
                          mainText: `${card.quranVerseAr}\n\n${
                            isAr ? card.dailyExerciseAr : card.dailyExerciseEn
                          }`,
                          source: isAr ? card.quranRefAr : card.quranRefEn,
                          isQuranText: true,
                          lockedContent: true,
                        },
                        navigate
                      )
                    }
                    className="px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                    <span>{ui.exportStudio}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2C — SECTION 5: PRACTICAL 7-DAY TAZKIYAH TRACKS (PRESERVED + UPGRADED)
  // =========================================================================
  if (activeSection === 'tazkiyah-tracks') {
    const activeTrack: TazkiyahTrack =
      TAZKIYAH_TRACKS.find((t) => t.id === selectedTrackId) || TAZKIYAH_TRACKS[0];
    const completedDays = trackProgress[activeTrack.id] || [];
    const completedCount = completedDays.length;
    const pct = Math.round((completedCount / activeTrack.days.length) * 100);
    const isTrackFinished = completedCount >= activeTrack.days.length;

    const toggleDayDone = (dayNum: number) => {
      setTrackProgress((prev) => {
        const current = prev[activeTrack.id] || [];
        const exists = current.includes(dayNum);
        const nextDays = exists
          ? current.filter((d) => d !== dayNum)
          : [...current, dayNum].sort((a, b) => a - b);
        const next = { ...prev, [activeTrack.id]: nextDays };
        saveTrackProgress(next);
        if (!exists) {
          setJustSavedDay(dayNum);
          window.setTimeout(() => setJustSavedDay(null), 1600);
        }
        return next;
      });
    };

    const resetActiveTrack = () => {
      setTrackProgress((prev) => {
        const next = { ...prev, [activeTrack.id]: [] };
        saveTrackProgress(next);
        return next;
      });
    };

    const anchorQRef = parseQuranRefFromSource(activeTrack.anchorVerseRefAr);

    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(ui.sec5Title, ui.backToHub, openHub)}

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="p-5 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[var(--zahed-gold)]">
                  {trackCopy.badge}
                </div>
                <h2 className="font-editorial text-2xl font-bold">
                  {isAr ? activeTrack.titleAr : activeTrack.titleEn}
                </h2>
                <p className="text-sm text-[var(--zahed-ivory)]/85">
                  {isAr ? activeTrack.subtitleAr : activeTrack.subtitleEn}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    queueStudioCardAndNavigate(
                      {
                        kicker: isAr
                          ? 'مسار التزكية العملية (٧ أيام) · الزاهد'
                          : '7-Day Character Track · Al-Zahid',
                        mainText: isAr ? `﴿${activeTrack.anchorVerseAr}﴾` : `"${activeTrack.anchorVerseEn}"`,
                        source: isAr
                          ? `${activeTrack.titleAr} — ${activeTrack.anchorVerseRefAr}`
                          : activeTrack.titleEn,
                        isQuranText: isAr,
                      },
                      navigate
                    )
                  }
                  className="px-3.5 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>{ui.exportStudio}</span>
                </button>
                <button
                  type="button"
                  onClick={resetActiveTrack}
                  className="px-3 py-2 rounded-xl border border-white/25 text-xs font-bold text-[var(--zahed-ivory)] inline-flex items-center gap-1 cursor-pointer hover:bg-white/10"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{trackCopy.resetTrack}</span>
                </button>
              </div>
            </div>

            {/* Track Switcher */}
            <div className="flex flex-wrap gap-2">
              {TAZKIYAH_TRACKS.map((t) => {
                const done = (trackProgress[t.id] || []).length;
                const active = t.id === activeTrack.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTrackId(t.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] border-[var(--zahed-gold)]'
                        : 'bg-white/10 text-[var(--zahed-ivory)] border-white/20 hover:bg-white/15'
                    }`}
                  >
                    {isAr ? t.titleAr : t.titleEn} ({formatDigits(done, isAr)}/{formatDigits(t.days.length, isAr)})
                  </button>
                );
              })}
            </div>

            {/* Progress */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>
                  {isTrackFinished
                    ? isAr
                      ? 'أتممت جميع أيام هذا المسار بنجاح!'
                      : 'You completed all 7 days of this track!'
                    : `${formatDigits(completedCount, isAr)} / ${formatDigits(activeTrack.days.length, isAr)}`}
                </span>
                <span>{formatDigits(pct, isAr)}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-[var(--zahed-gold)] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            {/* Anchor Verse */}
            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--accent-secondary)]">
                  {activeTrack.anchorVerseRefAr}
                </span>
                <div className="flex items-center gap-2">
                  {anchorQRef && (
                    <QuranVerseTafsirButton
                      surah={anchorQRef.surah}
                      ayah={anchorQRef.fromAyah}
                      endAyah={anchorQRef.toAyah}
                      arabicText={`﴿${activeTrack.anchorVerseAr}﴾`}
                      fallbackTranslationEn={activeTrack.anchorVerseEn}
                      compact
                    />
                  )}
                  <SpeakArabicButton
                    id={`tazkiyah-track-anchor-${activeTrack.id}`}
                    textAr={activeTrack.anchorVerseAr}
                    quranRef={anchorQRef || undefined}
                  />
                </div>
              </div>
              <p dir="rtl" className="font-quran text-2xl text-[var(--text-primary)] leading-loose text-center">
                ﴿{activeTrack.anchorVerseAr}﴾
              </p>
              {!isAr && (
                <p className="text-sm text-[var(--text-secondary)] text-center">
                  {activeTrack.anchorVerseEn}
                </p>
              )}
            </div>

            {/* 7 Days List */}
            <div className="space-y-3">
              {activeTrack.days.map((d) => {
                const isDone = completedDays.includes(d.day);
                return (
                  <div
                    key={d.day}
                    className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 transition-colors ${
                      isDone
                        ? 'border-emerald-600/45 bg-emerald-900/5 dark:bg-emerald-900/20'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                        {isAr ? `اليوم ${formatDigits(d.day, true)}: ${d.titleAr}` : `Day ${d.day}: ${d.titleEn}`}
                      </h3>
                      <button
                        type="button"
                        onClick={() => toggleDayDone(d.day)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                          isDone
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-emerald-600'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isDone
                            ? isAr
                              ? 'أتممته'
                              : 'Completed'
                            : justSavedDay === d.day
                              ? isAr
                                ? 'تم الحفظ'
                                : 'Saved'
                              : isAr
                                ? 'تحديد كمُنجز'
                                : 'Mark Done'}
                        </span>
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                      <strong className="text-[var(--accent-secondary)]">
                        {isAr ? 'الورد اليومي: ' : 'Daily Wird: '}
                      </strong>
                      {isAr ? d.wirdAr : d.wirdEn}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      <strong className="text-[var(--text-primary)]">
                        {isAr ? 'من الهدي النبوي: ' : 'Prophetic Insight: '}
                      </strong>
                      {isAr ? d.propheticMomentAr : d.propheticMomentEn}
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 font-semibold leading-relaxed">
                      <strong>{isAr ? 'التمرين العملي: ' : 'Action Step: '}</strong>
                      {isAr ? d.exerciseAr : d.exerciseEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2D — SECTION 6: INTERACTIVE HEART & ETHICS QUIZ (12 QUESTIONS)
  // =========================================================================
  if (activeSection === 'tazkiyah-quiz') {
    const totalQ = TAZKIYAH_MASTERY_QUIZ.length;
    const currentQ = TAZKIYAH_MASTERY_QUIZ[quizIndex];
    const progressPct = Math.round(((quizIndex + (quizFinished ? 1 : 0)) / totalQ) * 100);
    const relatedDossier = currentQ
      ? TAZKIYAH_DOSSIERS.find((d) => d.id === currentQ.relatedDossierId) || null
      : null;

    const handleSelect = (idx: number) => {
      if (selectedOption !== null) return;
      setSelectedOption(idx);
      if (idx === currentQ.correctIndex) setQuizScore((s) => s + 1);
    };

    const handleNext = () => {
      if (quizIndex + 1 < totalQ) {
        setQuizIndex((i) => i + 1);
        setSelectedOption(null);
      } else {
        setQuizFinished(true);
      }
    };

    const handleRestart = () => {
      setQuizIndex(0);
      setSelectedOption(null);
      setQuizScore(0);
      setQuizFinished(false);
    };

    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(ui.sec6Title, ui.backToHub, openHub)}

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {ui.quizTitle}
              </h2>
              {!quizFinished && (
                <span className="text-xs font-bold text-[var(--accent-secondary)]">
                  {formatDigits(quizIndex + 1, isAr)} / {formatDigits(totalQ, isAr)}
                </span>
              )}
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{ui.quizSubtitle}</p>
            <div className="h-2 rounded-full bg-[var(--bg-canvas)] overflow-hidden mt-2">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${quizFinished ? 100 : progressPct}%` }}
              />
            </div>
          </div>

          {quizFinished ? (
            <div className="py-6 text-center space-y-5 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] mx-auto flex items-center justify-center">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {ui.quizResultTitle}
              </h3>
              <p className="text-base text-[var(--text-secondary)]">
                {isAr
                  ? `أجبت بشكل صحيح على ${formatDigits(quizScore, true)} من أصل ${formatDigits(totalQ, true)} سؤالاً.`
                  : `You answered ${quizScore} out of ${totalQ} questions accurately.`}
              </p>
              <div className="text-4xl font-editorial font-bold text-emerald-700 dark:text-emerald-300">
                {formatDigits(Math.round((quizScore / totalQ) * 100), isAr)}%
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{ui.quizRetry}</span>
                </button>
                <button
                  type="button"
                  onClick={() => openSection('heart-cards')}
                  className="px-5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] cursor-pointer"
                >
                  {ui.sec4Title}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="text-xs font-bold text-[var(--accent-secondary)]">
                  {isAr ? currentQ.categoryAr : currentQ.categoryEn}
                </div>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-relaxed">
                  {isAr ? currentQ.questionAr : currentQ.questionEn}
                </h3>
              </div>

              <div className="space-y-3">
                {(isAr ? currentQ.optionsAr : currentQ.optionsEn).map((opt, idx) => {
                  const isChosen = selectedOption === idx;
                  const isRight = idx === currentQ.correctIndex;
                  const revealed = selectedOption !== null;
                  let style =
                    'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[var(--text-primary)]';
                  if (revealed && isRight) {
                    style =
                      'border-emerald-600 bg-emerald-600/15 text-emerald-950 dark:text-emerald-100';
                  } else if (revealed && isChosen && !isRight) {
                    style = 'border-rose-600 bg-rose-600/15 text-rose-950 dark:text-rose-100';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleSelect(idx)}
                      className={`w-full text-start p-4 rounded-2xl border text-sm sm:text-base font-semibold leading-relaxed flex items-start justify-between gap-3 transition-colors ${style} ${
                        revealed ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span>{opt}</span>
                      {revealed && isRight && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {revealed && isChosen && !isRight && (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3">
                  <div
                    className={`text-sm font-bold ${
                      selectedOption === currentQ.correctIndex
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-[var(--accent-secondary)]'
                    }`}
                  >
                    {selectedOption === currentQ.correctIndex ? ui.quizCorrect : ui.quizWrong}
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                    {isAr ? currentQ.explanationAr : currentQ.explanationEn}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-hairline)]">
                    {relatedDossier ? (
                      <button
                        type="button"
                        onClick={() => openDossier(relatedDossier, 'tazkiyah-quiz')}
                        className="text-xs font-bold text-[var(--accent-secondary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{ui.quizOpenRelated}</span>
                      </button>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{quizIndex + 1 < totalQ ? ui.quizNext : ui.quizFinish}</span>
                      <DirArrow className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2F — PROPHETIC ADAB & EVERYDAY ETHICS ENCYCLOPEDIA (10 CHAPTERS)
  // =========================================================================
  if (activeSection === 'prophetic-adab') {
    return (
      <div ref={topRef}>
        <PropheticAdabWorkspace
          initialChapterId={selectedAdabChapterId || undefined}
          onBackToTazkiyah={openHub}
        />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2G — PATH TO ALLAH & LOVE OF ALLAH ENCYCLOPEDIA (10 STATIONS)
  // =========================================================================
  if (activeSection === 'path-to-allah') {
    return (
      <div ref={topRef}>
        <PathToAllahWorkspace
          initialStationId={selectedPathStationId || undefined}
          onBackToTazkiyah={openHub}
        />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2H — WISDOM & MEMORABLE SAYINGS (8 CHAPTERS · 165 SAYINGS)
  // =========================================================================
  if (activeSection === 'wisdom-sayings') {
    return (
      <div ref={topRef}>
        <WisdomSayingsWorkspace
          initialChapterId={selectedWisdomChapterId || undefined}
          initialQuoteId={selectedWisdomQuoteId || undefined}
          onBackToTazkiyah={openHub}
        />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1 — TAZKIYAH & ETHICS STANDALONE HUB
  // =========================================================================
  const adabUi = PROPHETIC_ADAB_UI[locale] || PROPHETIC_ADAB_UI.en;
  const pathUi = PATH_TO_ALLAH_UI_9[locale] || PATH_TO_ALLAH_UI_9.en;
  const wisdomUi = WISDOM_UI_9[locale] || WISDOM_UI_9.en;
  const axisCount = (axis: TazkiyahAxisKey) =>
    TAZKIYAH_DOSSIERS.filter((d) => d.axis === axis).length;

  const hubCards: Array<{
    key: TazkiyahSectionKey;
    title: string;
    desc: string;
    meta: string;
    icon: React.ReactNode;
  }> = [
    {
      key: 'zahid-tawakkul',
      title: ui.sec1Title,
      desc: ui.sec1Desc,
      meta: `${formatDigits(axisCount('zahid-tawakkul'), isAr)} ${ui.dossiersWord}`,
      icon: <Compass className="w-5 h-5" />,
    },
    {
      key: 'prophetic-ethics',
      title: ui.sec2Title,
      desc: ui.sec2Desc,
      meta: `${formatDigits(axisCount('prophetic-ethics'), isAr)} ${ui.dossiersWord}`,
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      key: 'soul-levels',
      title: ui.sec3Title,
      desc: ui.sec3Desc,
      meta: `${formatDigits(axisCount('soul-levels'), isAr)} ${ui.dossiersWord} · ${formatDigits(7, isAr)}`,
      icon: <Layers className="w-5 h-5" />,
    },
    {
      key: 'heart-cards',
      title: ui.sec4Title,
      desc: ui.sec4Desc,
      meta: `${formatDigits(HEART_HEALING_CARDS.length, isAr)} ${ui.cardsWord}`,
      icon: <Heart className="w-5 h-5" />,
    },
    {
      key: 'tazkiyah-tracks',
      title: ui.sec5Title,
      desc: ui.sec5Desc,
      meta: `${formatDigits(TAZKIYAH_TRACKS.length, isAr)} ${ui.tracksWord}`,
      icon: <HeartHandshake className="w-5 h-5" />,
    },
    {
      key: 'tazkiyah-quiz',
      title: ui.sec6Title,
      desc: ui.sec6Desc,
      meta: `${formatDigits(TAZKIYAH_MASTERY_QUIZ.length, isAr)} ${ui.questionsWord}`,
      icon: <GraduationCap className="w-5 h-5" />,
    },
  ];

  return (
    <div ref={topRef} className="space-y-6">
      <ContinueReadingBanner sectionId="tazkiyah" />

      <PageBriefTipCard
        pageKey="tazkiyah_constitution_tip_v2"
        titleAr="موسوعة التزكية والأخلاق وبناء النفس"
        titleEn="Tazkiyah, Ethics & Soul Purification Encyclopedia"
        bodyAr="منهج الزاهد الحقيقي (فراغ القلب لا فراغ اليد)، والتوكل مقابل التواكل، وأخلاق النبي ﷺ والفرسان والصحابة، ومراتب النفس السبع، وبطاقات علاج أمراض القلوب — كل قسم يُفتح في صفحة مستقلة بالصوت والتفسير والتصدير كصورة وPDF."
        bodyEn="True Zuhd (a free heart, not empty hands), Tawakkul vs. Tawakul, Prophetic & Companions’ ethics, the 7 Levels of the Soul, and Heart Healing Cards—each opens cleanly with 9-language audio, Tafsir, and HD PNG/PDF export."
      />

      {/* COMPACT INSTANT SEARCH */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={hubSearch}
            onChange={(e) => setHubSearch(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)]"
          />
        </div>
      </section>

      {/* INSTANT SEARCH RESULTS */}
      {hubSearch.trim() && (
        <section className="space-y-3">
          {hubSearchResults.dossiers.length === 0 &&
          hubSearchResults.cards.length === 0 &&
          hubSearchResults.adabChapters.length === 0 &&
          hubSearchResults.pathStations.length === 0 &&
          hubSearchResults.wisdomSayings.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-center text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'لم نعثر على نتائج مطابقة — جرّب كلمات مثل: حكمة، الشعراوي، الرزق، الصبر، حب الله، الأنس، الرضا، آداب الطعام، الزهد، التوكل.'
                : 'No matching results—try: wisdom, Shaarawi, patience, love of Allah, contentment, Zuhd, Tawakkul.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {hubSearchResults.wisdomSayings.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => openWisdomQuote(w)}
                  className="text-start rounded-2xl border border-[var(--zahed-gold)]/45 bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 space-y-1.5 cursor-pointer"
                >
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {wisdomUi.heading} · {isAr ? w.authorAr : w.authorEn}
                  </div>
                  <div className="font-editorial text-base font-bold text-[var(--text-primary)] break-words leading-snug">
                    «{isAr ? w.textAr : w.textEn}»
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] break-words leading-snug">
                    {isAr ? w.reflectionAr : w.reflectionEn}
                  </p>
                </button>
              ))}
              {hubSearchResults.pathStations.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => openPathStation(st)}
                  className="text-start rounded-2xl border border-[var(--zahed-gold)]/45 bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 space-y-1.5 cursor-pointer"
                >
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {pathUi.title}
                  </div>
                  <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                    {st.title[locale] || (isAr ? st.title.ar : st.title.en)}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] break-words leading-snug">
                    {isAr ? st.subtitleAr : st.subtitleEn}
                  </p>
                </button>
              ))}
              {hubSearchResults.adabChapters.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => openAdabChapter(ch)}
                  className="text-start rounded-2xl border border-emerald-700/35 bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 space-y-1.5 cursor-pointer"
                >
                  <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {adabUi.heading}
                  </div>
                  <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                    {ch.title[locale] || (isAr ? ch.title.ar : ch.title.en)}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] break-words leading-snug">
                    {ch.summaryByLocale[locale] || (isAr ? ch.summaryByLocale.ar : ch.summaryByLocale.en)}
                  </p>
                </button>
              ))}
              {hubSearchResults.dossiers.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => openDossier(d, 'hub')}
                  className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 space-y-1.5 cursor-pointer"
                >
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {isAr ? d.quranRefAr : d.quranRefEn}
                  </div>
                  <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                    {isAr ? d.titleAr : d.titleEn}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] break-words leading-snug">
                    {isAr ? d.summaryAr : d.summaryEn}
                  </p>
                </button>
              ))}
              {hubSearchResults.cards.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => openHeartCard(c, 'hub')}
                  className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 space-y-1.5 cursor-pointer"
                >
                  <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {isAr ? 'بطاقة علاج أمراض القلوب' : 'Heart Healing Card'}
                  </div>
                  <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                    {isAr ? c.diseaseAr : c.diseaseEn}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] break-words leading-snug">
                    {isAr ? c.dailyExerciseAr : c.dailyExerciseEn}
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* FEATURED FULL-WIDTH EDITORIAL BANNER — WISDOM & MEMORABLE SAYINGS */}
      <button
        type="button"
        onClick={() => openSection('wisdom-sayings')}
        className="group w-full text-start rounded-3xl border border-[var(--zahed-gold)]/55 bg-gradient-to-br from-[#0F2F2C] via-[#133C38] to-[#0A201E] text-white hover:border-[var(--zahed-gold)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-colors"
      >
        <div className="flex items-start gap-4 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-[var(--zahed-gold)]/15 text-[var(--zahed-gold-soft)] flex items-center justify-center shrink-0">
            <Quote className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 min-w-0">
            <div className="text-xs font-semibold text-[var(--zahed-gold-soft)]">
              {wisdomUi.kicker}
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white leading-snug">
              {wisdomUi.heading}
            </h2>
            <p className="text-sm text-white/85 leading-relaxed max-w-3xl">
              {wisdomUi.subheading}
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--zahed-gold)] text-[#0E2422] text-xs sm:text-sm font-bold shrink-0 self-start sm:self-center whitespace-nowrap">
          <span>{ui.openSection}</span>
          <DirArrow className="w-4 h-4 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
        </div>
      </button>

      {/* FEATURED FULL-WIDTH EDITORIAL BANNER — PATH TO ALLAH */}
      <button
        type="button"
        onClick={() => openSection('path-to-allah')}
        className="group w-full text-start rounded-3xl border border-[var(--zahed-gold)]/45 bg-[var(--zahed-petrol)] text-white hover:border-[var(--zahed-gold)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-colors"
      >
        <div className="flex items-start gap-4 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-white/10 text-[var(--zahed-gold-soft)] flex items-center justify-center shrink-0">
            <Heart className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 min-w-0">
            <div className="text-xs font-semibold text-[var(--zahed-gold-soft)]">
              {pathUi.kicker}
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white leading-snug">
              {isAr ? 'موسوعة الطريق إلى الله' : pathUi.title}
            </h2>
            <p className="text-sm text-white/85 leading-relaxed max-w-3xl">
              {pathUi.subtitle}
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--zahed-gold)] text-[#0E2422] text-xs sm:text-sm font-bold shrink-0 self-start sm:self-center whitespace-nowrap">
          <span>{ui.openSection}</span>
          <DirArrow className="w-4 h-4 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
        </div>
      </button>

      {/* FEATURED FULL-WIDTH EDITORIAL BANNER — PROPHETIC ADAB */}
      <button
        type="button"
        onClick={() => openSection('prophetic-adab')}
        className="group w-full text-start rounded-3xl border border-emerald-700/40 bg-gradient-to-br from-emerald-950/10 via-[var(--bg-surface)] to-[var(--zahed-gold)]/10 hover:border-[var(--zahed-gold)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-colors shadow-xs"
      >
        <div className="flex items-start gap-4 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
            <Lightbulb className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 min-w-0">
            <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
              {adabUi.kicker}
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
              {isAr ? 'موسوعة الآداب والأخلاق النبوية' : adabUi.heading}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
              {adabUi.subheading}
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold shrink-0 self-start sm:self-center">
          <span>{ui.openSection}</span>
          <DirArrow className="w-4 h-4 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
        </div>
      </button>

      {/* 6 CLEAN EDITORIAL HUB CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hubCards.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => openSection(item.key)}
            className="group text-start rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-5 sm:p-6 flex flex-col justify-between gap-4 cursor-pointer transition-colors shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <span className="text-xs font-bold text-[var(--accent-secondary)]">
                  {item.meta}
                </span>
              </div>

              <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                {item.title}
              </h2>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
            </div>

            <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--accent-secondary)]">
              <span>{ui.openSection}</span>
              <DirArrow className="w-4 h-4 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
            </div>
          </button>
        ))}
      </section>
    </div>
  );
};
