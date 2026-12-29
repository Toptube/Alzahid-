import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { lazyWithRetry } from '../../lib/lazyWithRetry';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  FileDown,
  GraduationCap,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Landmark,
  Layers,
  Library,
  Lightbulb,
  Loader2,
  MessageCircleHeart,
  Palette,
  PlayCircle,
  RotateCcw,
  Scale,
  ScrollText,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ContinueReadingBanner } from '../common/ContinueReadingBanner';
import { EditorialActionToolbar } from '../common/EditorialActionToolbar';
import { PageBriefTipCard } from '../common/PageBriefTipCard';
import { QuranVerseTafsirButton } from '../common/QuranVerseTafsirButton';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import {
  ALL_YAQEEN_ARTICLES,
  getYaqeenUiExtras,
  loadYaqeenBookmarks,
  loadYaqeenReadIds,
  saveYaqeenBookmarks,
  saveYaqeenReadIds,
  YAQEEN_DEEP_MODULES,
  YAQEEN_GUIDED_TRACKS,
  type YaqeenGuidedTrack,
} from '../../data/yaqeenDeepExpansion';
import {
  YAQEEN_CHAPTERS,
  YAQEEN_INTRO_COPY,
  type YaqeenArticle,
  type YaqeenChapter,
} from '../../data/yaqeenEncyclopediaData';
import {
  getYaqeenDoubtCard,
  YAQEEN_QURAN_REFS,
} from '../../data/yaqeenDoubtDossiers';
import {
  ALL_STAGED_YAQEEN_QUIZ,
  getQuestionsForStage,
  YAQEEN_QUIZ_STAGES,
  type StagedYaqeenQuizQuestion,
} from '../../data/yaqeenStagedQuiz';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { formatDigits } from '../../lib/arabicDigits';
import type { SpeechSegment } from '../../lib/offlineSpeechService';
import { recordReadingProgress } from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  downloadYaqeenDossierPng,
  getYaqeenDossierRows,
  printYaqeenDossier,
} from '../../lib/yaqeenExportUtils';
import { YaqeenCertificateModal } from './YaqeenCertificateModal';
import {
  mapAppLocaleToAtlasLang,
  type YaqeenAtlasTarget,
} from './YaqeenAtlasShell';
import { loadQuestionsByLanguage } from '../../yaqeen-atlas/data';
import { AZHAR_ENCYCLOPEDIAS } from '../../yaqeen-atlas/data/azharEncyclopedias';
import { CATEGORIES_BY_LANG } from '../../yaqeen-atlas/data/locales';
import { VISUAL_DEBATE_EPISODES } from '../../yaqeen-atlas/data/visualDebates';
import type { CategoryId, DoubtEntry } from '../../yaqeen-atlas/types/encyclopedia';

const YaqeenAtlasShell = lazyWithRetry(() =>
  import('./YaqeenAtlasShell').then((m) => ({ default: m.YaqeenAtlasShell }))
);

interface YaqeenProofsWorkspaceProps {
  initialBranchId?: string;
}

type YaqeenSectionKey =
  | 'hub'
  | 'questions-bank'
  | 'foundational-book'
  | 'atlas'
  | 'proofs-existence'
  | 'prophethood-quran'
  | 'modern-doubts'
  | 'doubt-cards'
  | 'yaqeen-quiz'
  | 'tracks'
  | 'chapter';

const SECTION_CHAPTER_MAP: Record<
  'proofs-existence' | 'prophethood-quran' | 'modern-doubts',
  string[]
> = {
  'proofs-existence': ['origin-cosmos', 'adam-kaaba'],
  'prophethood-quran': ['isa-maryam', 'quran-sunnah', 'mutashabihat'],
  'modern-doubts': ['cosmic-verses', 'ethics-society'],
};

interface YaqeenHubUiStrings {
  backToHub: string;
  backToSection: string;
  homeLabel: string;
  openSection: string;
  openProof: string;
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
  copyBtn: string;
  copiedBtn: string;
  exportRowLabel: string;
  exportImg: string;
  exportPdf: string;
  exportStudio: string;
  audioHint: string;
  dossierCardTitle: string;
  dossierCardSubtitle: string;
  doubtCardsSearchPlaceholder: string;
  doubtCardsCountLabel: (n: number) => string;
  quizTitle: string;
  quizSubtitle: string;
  quizQuestionOf: (cur: number, tot: number) => string;
  quizCorrect: string;
  quizWrong: string;
  quizNext: string;
  quizFinish: string;
  quizOpenRelated: string;
  quizResultTitle: string;
  quizResultDesc: (score: number, total: number) => string;
  quizRetry: string;
  allFilter: string;
  dossiersWord: string;
  cardsWord: string;
  questionsWord: string;
  tracksWord: string;
}

const YAQEEN_HUB_UI_9: Record<AppLocale, YaqeenHubUiStrings> = {
  ar: {
    backToHub: 'عودة لليقين والرد على الشبهات',
    backToSection: 'عودة إلى القسم',
    homeLabel: 'الرئيسية',
    openSection: 'افتح القسم',
    openProof: 'قراءة الدليل الكامل',
    sec1Title: '١. براهين وجود الله وتوحيده والفطرة',
    sec1Desc: 'أدلة السببية والإحكام الكوني، دليل التمانع، الفطرة والأخلاق، حكمة الابتلاء، والقدر وحرية الإرادة، وكرامة الإنسان وتاريخ الكعبة.',
    sec2Title: '٢. دلائل النبوة وإعجاز القرآن والسنة',
    sec2Desc: 'براهين صدق النبي ﷺ، الإعجاز البياني والتاريخي، حفظ القرآن بالتواتر، توثيق السنة بالإسناد، والجمع العلمي بين الآيات المتشابهات.',
    sec3Title: '٣. الرد العلمي على أبرز الشبهات المعاصرة',
    sec3Desc: 'المعجزات وقوانين الطبيعة، تناغم العلم والإيمان، كروية الأرض واتساع الكون، عدالة الميراث، حرية الاعتقاد، ومقاصد الشريعة والرحمة.',
    sec4Title: '٤. بطاقة الشبهة والجواب الحاسم',
    sec4Desc: 'فهرس سريع وموحّد لـ ٢٢ بطاقة موثّقة تلخّص الشبهة وأصل المغالطة والرد العقلي والشاهد القرآني — قابلة للتنزيل كصورة وPDF.',
    sec5Title: '٥. اختبار ترسيخ اليقين والمناظرة الهادئة',
    sec5Desc: '١٢ سؤالاً تفاعلياً متدرّجاً مع التفسير العلمي الفوري والانتقال المباشر إلى الدليل الموثّق لترسيخ البراهين.',
    sec6Title: '٦. مسارات اليقين وشهادات الإتمام',
    sec6Desc: '٣ مسارات قراءة منهجية للشباب والأسرة والباحثين مع متابعة التقدّم وإصدار شهادة إتمام عالية الدقة.',
    copyBtn: 'نسخ',
    copiedBtn: 'تم النسخ',
    exportRowLabel: 'حفظ وتصدير:',
    exportImg: 'كصورة',
    exportPdf: 'PDF',
    exportStudio: 'الاستوديو',
    audioHint: 'تُقرأ الشروح بالصوت المختار، وتُتلى الآية الكريمة تلقائياً بصوت فضيلة الشيخ محمد جبريل.',
    dossierCardTitle: 'بطاقة الشبهة والجواب الحاسم',
    dossierCardSubtitle: 'خلاصة منهجية موثّقة في ٥ محاور — قابلة للحفظ والمشاركة',
    doubtCardsSearchPlaceholder: 'ابحث عن شبهة أو سؤال (القدر، التوحيد، الميراث، المعجزات، حفظ القرآن)...',
    doubtCardsCountLabel: (n) => `${formatDigits(n, true)} بطاقة موثّقة`,
    quizTitle: 'اختبار ترسيخ اليقين والمناظرة الهادئة',
    quizSubtitle: 'اختبر استيعابك لأقوى البراهين العقلية والقرآنية والردود المنهجية في ١٢ سؤالاً تفاعلياً.',
    quizQuestionOf: (c, t) => `السؤال ${formatDigits(c, true)} من ${formatDigits(t, true)}`,
    quizCorrect: 'أحسنت! إجابة دقيقة وموفّقة',
    quizWrong: 'تأمّل الجواب العلمي الصحيح',
    quizNext: 'السؤال التالي',
    quizFinish: 'عرض النتيجة النهائية',
    quizOpenRelated: 'افتح البطاقة والدليل الكامل لهذا السؤال',
    quizResultTitle: 'نتيجتك في ترسيخ اليقين',
    quizResultDesc: (s, t) => `أجبت بشكل صحيح على ${formatDigits(s, true)} من أصل ${formatDigits(t, true)} سؤالاً.`,
    quizRetry: 'إعادة الاختبار من البداية',
    allFilter: 'الكل',
    dossiersWord: 'ملفات موثّقة',
    cardsWord: 'بطاقة حاسمة',
    questionsWord: 'سؤالاً تفاعلياً',
    tracksWord: 'مسارات بشهادات',
  },
  en: {
    backToHub: 'Back to Yaqeen & Doubts',
    backToSection: 'Back to Section',
    homeLabel: 'Home',
    openSection: 'Open Section',
    openProof: 'Read Full Proof',
    sec1Title: '1. Proofs of God’s Existence, Oneness & Fitrah',
    sec1Desc: 'Causality & cosmic fine-tuning, proof of Tawheed, Fitrah & objective morality, wisdom of trials, Qadar & free will, and human dignity.',
    sec2Title: '2. Proofs of Prophethood, Quran & Sunnah',
    sec2Desc: 'Evidence for Prophet Muhammad ﷺ, Quranic inimitability & preservation, Hadith Isnad rigor, Isa & Maryam, and harmonizing Mutashabihat.',
    sec3Title: '3. Scientific & Rational Answers to Modern Doubts',
    sec3Desc: 'Miracles & natural laws, science-faith harmony, cosmic verses, inheritance equity, freedom of belief, and mercy in Maqasid al-Shariah.',
    sec4Title: '4. Official Doubt & Answer Dossier Cards',
    sec4Desc: 'Quick searchable directory of all 22 verified cards summarizing the doubt, logical fallacy, proof & Quranic verse—ready for HD PNG & PDF.',
    sec5Title: '5. Yaqeen Mastery & Calm Dialogue Quiz',
    sec5Desc: '12 interactive questions with instant scholarly explanations and 1-tap links to the full verified proof dossiers.',
    sec6Title: '6. Guided Yaqeen Tracks & HD Certificates',
    sec6Desc: '3 structured reading paths for youth, families, and researchers with progress tracking and downloadable HD certificates.',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    exportRowLabel: 'Save & Export:',
    exportImg: 'Image',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Expositions play in your active language, while Quranic verses recite automatically by Sheikh Muhammad Jibril.',
    dossierCardTitle: 'Official Doubt & Answer Dossier Card',
    dossierCardSubtitle: '5-point verified synthesis ready for saving & calm dialogue',
    doubtCardsSearchPlaceholder: 'Search any doubt or topic (Qadar, Tawheed, miracles, inheritance, Quran)...',
    doubtCardsCountLabel: (n) => `${n} Verified Cards`,
    quizTitle: 'Yaqeen Mastery & Calm Dialogue Quiz',
    quizSubtitle: 'Test your command of rational proofs, Quranic evidence, and scholarly refutations across 12 interactive questions.',
    quizQuestionOf: (c, t) => `Question ${c} of ${t}`,
    quizCorrect: 'Excellent! Accurate scholarly answer',
    quizWrong: 'Review the verified scholarly explanation',
    quizNext: 'Next Question',
    quizFinish: 'View Final Score',
    quizOpenRelated: 'Open Full Verified Dossier for This Question',
    quizResultTitle: 'Your Yaqeen Mastery Score',
    quizResultDesc: (s, t) => `You answered ${s} out of ${t} questions accurately.`,
    quizRetry: 'Retake Quiz',
    allFilter: 'All',
    dossiersWord: 'Verified Dossiers',
    cardsWord: 'Quick Cards',
    questionsWord: 'Interactive Questions',
    tracksWord: 'Certified Tracks',
  },
  es: {
    backToHub: 'Volver a Certeza y Respuestas',
    backToSection: 'Volver a la sección',
    homeLabel: 'Inicio',
    openSection: 'Abrir sección',
    openProof: 'Leer prueba completa',
    sec1Title: '1. Pruebas de Dios, Unicidad y Fitrah',
    sec1Desc: 'Causalidad, ajuste fino cósmico, unicidad divina, conciencia moral, sabiduría de las pruebas, Qadar y dignidad humana.',
    sec2Title: '2. Profecía, Corán y Rigor de la Sunnah',
    sec2Desc: 'Pruebas de la profecía de Muhammad ﷺ, inimitabilidad y preservación del Corán, ciencia del Isnad y armonización de aleyas.',
    sec3Title: '3. Respuestas a Dudas Contemporáneas',
    sec3Desc: 'Milagros y leyes naturales, ciencia y fe, signos cósmicos, equidad sucesoria, libertad de creencia y Maqasid de la Sharia.',
    sec4Title: '4. Tarjetas de Duda y Respuesta Decisiva',
    sec4Desc: 'Directorio rápido de 22 tarjetas verificadas con falacia, respuesta racional y aleya coránica—exportables en PNG y PDF.',
    sec5Title: '5. Cuestionario de Certeza y Diálogo Sereno',
    sec5Desc: '12 preguntas interactivas con explicaciones académicas inmediatas y acceso directo al expediente completo.',
    sec6Title: '6. Rutas Guiadas y Certificados HD',
    sec6Desc: '3 rutas estructuradas con seguimiento de progreso y certificado de finalización en alta definición.',
    copyBtn: 'Copiar',
    copiedBtn: 'Copiado',
    exportRowLabel: 'Guardar:',
    exportImg: 'Imagen',
    exportPdf: 'PDF',
    exportStudio: 'Estudio',
    audioHint: 'Las explicaciones se leen en español y la aleya se recita automáticamente con el Sheij Muhammad Jibril.',
    dossierCardTitle: 'Tarjeta de Duda y Respuesta Decisiva',
    dossierCardSubtitle: 'Síntesis verificada en 5 ejes lista para guardar y compartir',
    doubtCardsSearchPlaceholder: 'Buscar duda o tema (Qadar, Tawhid, milagros, herencia, Corán)...',
    doubtCardsCountLabel: (n) => `${n} tarjetas verificadas`,
    quizTitle: 'Cuestionario de Certeza y Diálogo Sereno',
    quizSubtitle: 'Pon a prueba tu dominio de las pruebas racionales y coránicas en 12 preguntas.',
    quizQuestionOf: (c, t) => `Pregunta ${c} de ${t}`,
    quizCorrect: '¡Excelente! Respuesta precisa',
    quizWrong: 'Revisa la explicación académica verificada',
    quizNext: 'Siguiente pregunta',
    quizFinish: 'Ver resultado final',
    quizOpenRelated: 'Abrir expediente completo de esta pregunta',
    quizResultTitle: 'Tu resultado en Certeza',
    quizResultDesc: (s, t) => `Respondiste correctamente ${s} de ${t} preguntas.`,
    quizRetry: 'Repetir cuestionario',
    allFilter: 'Todos',
    dossiersWord: 'Expedientes',
    cardsWord: 'Tarjetas rápidas',
    questionsWord: 'Preguntas',
    tracksWord: 'Rutas con certificado',
  },
  fr: {
    backToHub: 'Retour à Certitude & Réponses',
    backToSection: 'Retour à la section',
    homeLabel: 'Accueil',
    openSection: 'Ouvrir la section',
    openProof: 'Lire la preuve complète',
    sec1Title: '1. Preuves de Dieu, Unicité & Fitrah',
    sec1Desc: 'Causalité, réglage fin cosmique, Unicité (Tawhid), conscience morale, sagesse des épreuves, Qadar et dignité humaine.',
    sec2Title: '2. Prophétie, Coran & Rigueur de la Sunna',
    sec2Desc: 'Preuves de la prophétie de Muhammad ﷺ, inimitabilité et préservation du Coran, science de l’Isnad et harmonisation des versets.',
    sec3Title: '3. Réponses aux Doutes Contemporains',
    sec3Desc: 'Miracles et lois naturelles, science et foi, versets cosmiques, équité successorale, liberté de foi et Maqasid de la Charia.',
    sec4Title: '4. Fiches Doute & Réponse Décisive',
    sec4Desc: 'Index rapide de 22 fiches vérifiées résumant la question, le sophisme, la preuve et le verset — export PNG et PDF.',
    sec5Title: '5. Quiz de Certitude & Dialogue Serein',
    sec5Desc: '12 questions interactives avec explications académiques immédiates et lien direct vers le dossier complet.',
    sec6Title: '6. Parcours Guidés & Certificats HD',
    sec6Desc: '3 parcours structurés avec suivi de progression et certificat de réussite haute définition.',
    copyBtn: 'Copier',
    copiedBtn: 'Copié',
    exportRowLabel: 'Exporter :',
    exportImg: 'Image',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Les explications sont lues en français et le verset coranique est récité automatiquement par Cheikh Muhammad Jibril.',
    dossierCardTitle: 'Fiche Doute & Réponse Décisive',
    dossierCardSubtitle: 'Synthèse vérifiée en 5 points prête à enregistrer',
    doubtCardsSearchPlaceholder: 'Rechercher un doute ou un thème (Qadar, Tawhid, miracles, Coran)...',
    doubtCardsCountLabel: (n) => `${n} fiches vérifiées`,
    quizTitle: 'Quiz de Certitude & Dialogue Serein',
    quizSubtitle: 'Testez votre maîtrise des preuves rationnelles et coraniques en 12 questions.',
    quizQuestionOf: (c, t) => `Question ${c} sur ${t}`,
    quizCorrect: 'Excellent ! Réponse exacte',
    quizWrong: 'Consultez l’explication vérifiée',
    quizNext: 'Question suivante',
    quizFinish: 'Voir le score final',
    quizOpenRelated: 'Ouvrir le dossier complet lié',
    quizResultTitle: 'Votre score de certitude',
    quizResultDesc: (s, t) => `Vous avez répondu correctement à ${s} questions sur ${t}.`,
    quizRetry: 'Recommencer le quiz',
    allFilter: 'Tous',
    dossiersWord: 'Dossiers',
    cardsWord: 'Fiches rapides',
    questionsWord: 'Questions',
    tracksWord: 'Parcours certifiés',
  },
  nl: {
    backToHub: 'Terug naar Zekerheid & Antwoorden',
    backToSection: 'Terug naar sectie',
    homeLabel: 'Start',
    openSection: 'Open sectie',
    openProof: 'Lees volledig bewijs',
    sec1Title: '1. Bewijzen voor God, Eenheid & Fitrah',
    sec1Desc: 'Causaliteit, kosmische afstemming, Tawhid, moreel geweten, wijsheid van beproevingen, Qadar en menselijke waardigheid.',
    sec2Title: '2. Profeetschap, Koran & Isnad-wetenschap',
    sec2Desc: 'Bewijzen van profeetschap, onnavolgbaarheid en behoud van de Koran, Hadith-ketens en harmonisatie van verzen.',
    sec3Title: '3. Antwoorden op Hedendaagse Twijfels',
    sec3Desc: 'Wonderen en natuurwetten, wetenschap en geloof, kosmische verzen, erfrecht, geloofsvrijheid en Maqasid.',
    sec4Title: '4. Officiële Twijfel- & Antwoordkaarten',
    sec4Desc: 'Snel doorzoekbaar overzicht van 22 geverifieerde kaarten—direct te exporteren als HD-afbeelding en PDF.',
    sec5Title: '5. Quiz voor Zekerheid & Kalm Dialoog',
    sec5Desc: '12 interactieve vragen met directe wetenschappelijke uitleg en koppeling naar het volledige dossier.',
    sec6Title: '6. Begeleide Paden & HD-Certificaten',
    sec6Desc: '3 gestructureerde leerpaden met voortgang en officieel certificaat.',
    copyBtn: 'Kopiëren',
    copiedBtn: 'Gekopieerd',
    exportRowLabel: 'Opslaan:',
    exportImg: 'Afbeelding',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Uitleg wordt in het Nederlands voorgelezen en het Koranvers wordt automatisch gereciteerd door Sheikh Muhammad Jibril.',
    dossierCardTitle: 'Officiële Twijfel- & Antwoordkaart',
    dossierCardSubtitle: 'Geverifieerde samenvatting in 5 punten',
    doubtCardsSearchPlaceholder: 'Zoek een vraag of onderwerp...',
    doubtCardsCountLabel: (n) => `${n} geverifieerde kaarten`,
    quizTitle: 'Quiz voor Zekerheid & Kalm Dialoog',
    quizSubtitle: 'Test je kennis van rationele en koranische bewijzen in 12 vragen.',
    quizQuestionOf: (c, t) => `Vraag ${c} van ${t}`,
    quizCorrect: 'Uitstekend! Juist antwoord',
    quizWrong: 'Bekijk de geverifieerde uitleg',
    quizNext: 'Volgende vraag',
    quizFinish: 'Bekijk eindscore',
    quizOpenRelated: 'Open volledig dossier bij deze vraag',
    quizResultTitle: 'Jouw eindscore',
    quizResultDesc: (s, t) => `Je hebt ${s} van de ${t} vragen juist beantwoord.`,
    quizRetry: 'Opnieuw proberen',
    allFilter: 'Alles',
    dossiersWord: 'Dossiers',
    cardsWord: 'Snelle kaarten',
    questionsWord: 'Vragen',
    tracksWord: 'Leerpaden',
  },
  de: {
    backToHub: 'Zurück zu Gewissheit & Antworten',
    backToSection: 'Zurück zum Bereich',
    homeLabel: 'Startseite',
    openSection: 'Bereich öffnen',
    openProof: 'Vollständigen Beweis lesen',
    sec1Title: '1. Beweise für Gott, Einheit & Fitra',
    sec1Desc: 'Kausalität, kosmische Feinabstimmung, Tauhid, moralisches Gewissen, Prüfungen, Qadar und Menschenwürde.',
    sec2Title: '2. Prophetentum, Koran & Sunna-Prüfung',
    sec2Desc: 'Zeichen des Prophetentums, Unnachahmlichkeit und Bewahrung des Korans, Isnad-Wissenschaft und Vers-Harmonisierung.',
    sec3Title: '3. Antworten auf moderne Zweifel',
    sec3Desc: 'Wunder und Naturgesetze, Wissenschaft und Glaube, kosmische Verse, Erbgerechtigkeit, Glaubensfreiheit und Maqasid.',
    sec4Title: '4. Offizielle Zweifel- & Antwortkarten',
    sec4Desc: 'Schnellverzeichnis aller 22 verifizierten Karten mit Fehlschluss, Beweis und Koranvers — als PNG und PDF exportierbar.',
    sec5Title: '5. Gewissheits-Quiz & ruhiger Dialog',
    sec5Desc: '12 interaktive Fragen mit sofortiger Erklärung und direktem Link zum vollständigen Dossier.',
    sec6Title: '6. Geführte Pfade & HD-Zertifikate',
    sec6Desc: '3 strukturierte Lernpfade mit Fortschrittsanzeige und herunterladbarem HD-Zertifikat.',
    copyBtn: 'Kopieren',
    copiedBtn: 'Kopiert',
    exportRowLabel: 'Export:',
    exportImg: 'Bild',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Erklärungen werden auf Deutsch gesprochen, während der Koranvers automatisch von Scheich Muhammad Jibril rezitiert wird.',
    dossierCardTitle: 'Offizielle Zweifel- & Antwortkarte',
    dossierCardSubtitle: 'Verifizierte 5-Punkte-Zusammenfassung',
    doubtCardsSearchPlaceholder: 'Nach Zweifel oder Thema suchen...',
    doubtCardsCountLabel: (n) => `${n} verifizierte Karten`,
    quizTitle: 'Gewissheits-Quiz & ruhiger Dialog',
    quizSubtitle: 'Prüfe dein Verständnis der rationalen und koranischen Beweise in 12 Fragen.',
    quizQuestionOf: (c, t) => `Frage ${c} von ${t}`,
    quizCorrect: 'Ausgezeichnet! Richtige Antwort',
    quizWrong: 'Sieh dir die wissenschaftliche Erklärung an',
    quizNext: 'Nächste Frage',
    quizFinish: 'Ergebnis anzeigen',
    quizOpenRelated: 'Vollständiges Dossier zu dieser Frage öffnen',
    quizResultTitle: 'Dein Ergebnis',
    quizResultDesc: (s, t) => `Du hast ${s} von ${t} Fragen richtig beantwortet.`,
    quizRetry: 'Quiz wiederholen',
    allFilter: 'Alle',
    dossiersWord: 'Dossiers',
    cardsWord: 'Schnellkarten',
    questionsWord: 'Fragen',
    tracksWord: 'Lernpfade',
  },
  tr: {
    backToHub: 'Yakîn ve Şüphelere Cevaplara Dön',
    backToSection: 'Bölüme Dön',
    homeLabel: 'Ana Sayfa',
    openSection: 'Bölümü Aç',
    openProof: 'Tam Delili Oku',
    sec1Title: '1. Allah’ın Varlığı, Tevhid ve Fıtrat Delilleri',
    sec1Desc: 'Nedensellik, hassas kozmik düzen, Tevhid (Temânu‘ delili), fıtrat ve ahlak, imtihan hikmeti ve kader-irade.',
    sec2Title: '2. Nübüvvet, Kur’an İ‘câzı ve Sünnet İsnadı',
    sec2Desc: 'Hz. Muhammed’in ﷺ nübüvvet delilleri, Kur’an’ın korunması ve i‘câzı, hadis isnad ilmi ve müteşabih ayetler.',
    sec3Title: '3. Çağdaş Şüphelere İlmî Cevaplar',
    sec3Desc: 'Mucizeler ve tabiat kanunları, bilim-iman uyumu, kâinat ayetleri, miras adaleti, inanç özgürlüğü ve Makâsıd.',
    sec4Title: '4. Şüphe ve Kesin Cevap Kartları',
    sec4Desc: '22 doğrulanmış kartta şüphe, mantık hatası, aklî delil ve Kur’an ayeti — HD görsel ve PDF indirme imkânıyla.',
    sec5Title: '5. Yakîn Pekiştirme ve Sakin Münazara Testi',
    sec5Desc: 'Anında ilmî açıklamalı ve ilgili dosyaya tek tıkla bağlantılı 12 etkileşimli soru.',
    sec6Title: '6. Yakîn Rotaları ve HD Sertifikalar',
    sec6Desc: 'Gençler, aileler ve araştırmacılar için ilerleme takipli 3 rehberli okuma rotası ve sertifika.',
    copyBtn: 'Kopyala',
    copiedBtn: 'Kopyalandı',
    exportRowLabel: 'Kaydet:',
    exportImg: 'Görsel',
    exportPdf: 'PDF',
    exportStudio: 'Stüdyo',
    audioHint: 'Açıklamalar Türkçe okunur; Kur’an ayeti ise Şeyh Muhammed Cibrîl’in tilavetiyle otomatik dinletilir.',
    dossierCardTitle: 'Şüphe ve Kesin Cevap Kartı',
    dossierCardSubtitle: '5 başlıkta doğrulanmış ilmî özet',
    doubtCardsSearchPlaceholder: 'Şüphe veya konu ara (kader, tevhid, mucize, miras, Kur’an)...',
    doubtCardsCountLabel: (n) => `${n} doğrulanmış kart`,
    quizTitle: 'Yakîn Pekiştirme ve Sakin Münazara Testi',
    quizSubtitle: '12 soruda aklî ve Kur’anî delillere hâkimiyetini ölç.',
    quizQuestionOf: (c, t) => `Soru ${c} / ${t}`,
    quizCorrect: 'Tebrikler! Doğru ve isabetli cevap',
    quizWrong: 'Doğrulanmış ilmî açıklamayı incele',
    quizNext: 'Sonraki Soru',
    quizFinish: 'Sonucu Gör',
    quizOpenRelated: 'Bu sorunun tam delil dosyasını aç',
    quizResultTitle: 'Yakîn Testi Sonucun',
    quizResultDesc: (s, t) => `${t} sorudan ${s} tanesine doğru cevap verdin.`,
    quizRetry: 'Testi Tekrarla',
    allFilter: 'Tümü',
    dossiersWord: 'Dosya',
    cardsWord: 'Hızlı Kart',
    questionsWord: 'Soru',
    tracksWord: 'Sertifikalı Rota',
  },
  id: {
    backToHub: 'Kembali ke Yaqin & Jawaban Syubhat',
    backToSection: 'Kembali ke Bagian',
    homeLabel: 'Beranda',
    openSection: 'Buka Bagian',
    openProof: 'Baca Dalil Lengkap',
    sec1Title: '1. Bukti Wujud Allah, Tauhid & Fitrah',
    sec1Desc: 'Kausalitas, keteraturan semesta, dalil Tauhid, fitrah dan moralitas objektif, hikmah ujian, Qadar & ikhtiar.',
    sec2Title: '2. Bukti Kenabian, Al-Qur’an & Sanad Sunnah',
    sec2Desc: 'Bukti kenabian Muhammad ﷺ, kemukjizatan dan penjagaan Al-Qur’an, ilmu sanad hadis, serta ayat mutasyabihat.',
    sec3Title: '3. Jawaban Ilmiah atas Syubhat Kontemporer',
    sec3Desc: 'Mukjizat dan hukum alam, harmoni sains & iman, ayat kauniyah, keadilan waris, kebebasan beragama & Maqashid.',
    sec4Title: '4. Kartu Syubhat & Jawaban Tegas',
    sec4Desc: 'Indeks cepat 22 kartu terverifikasi merangkum syubhat, kekeliruan logika, dalil & ayat—siap unduh PNG & PDF.',
    sec5Title: '5. Kuis Pemantapan Yaqin & Dialog Tenang',
    sec5Desc: '12 soal interaktif dengan penjelasan ilmiah instan dan tautan langsung ke berkas dalil lengkap.',
    sec6Title: '6. Jalur Belajar Yaqin & Sertifikat HD',
    sec6Desc: '3 jalur bacaan terstruktur dengan pelacakan kemajuan dan sertifikat HD.',
    copyBtn: 'Salin',
    copiedBtn: 'Tersalin',
    exportRowLabel: 'Simpan:',
    exportImg: 'Gambar',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Penjelasan dibacakan dalam bahasa Indonesia, sedangkan ayat Al-Qur’an dilantunkan otomatis oleh Syekh Muhammad Jibril.',
    dossierCardTitle: 'Kartu Syubhat & Jawaban Tegas',
    dossierCardSubtitle: 'Ringkasan terverifikasi 5 poin siap simpan',
    doubtCardsSearchPlaceholder: 'Cari syubhat atau topik (qadar, tauhid, mukjizat, waris, Al-Qur’an)...',
    doubtCardsCountLabel: (n) => `${n} kartu terverifikasi`,
    quizTitle: 'Kuis Pemantapan Yaqin & Dialog Tenang',
    quizSubtitle: 'Uji pemahaman dalil rasional dan Al-Qur’an dalam 12 pertanyaan interaktif.',
    quizQuestionOf: (c, t) => `Pertanyaan ${c} dari ${t}`,
    quizCorrect: 'Bagus! Jawaban tepat',
    quizWrong: 'Pelajari penjelasan ilmiah terverifikasi',
    quizNext: 'Pertanyaan Berikutnya',
    quizFinish: 'Lihat Hasil Akhir',
    quizOpenRelated: 'Buka berkas dalil lengkap untuk soal ini',
    quizResultTitle: 'Skor Pemantapan Yaqin',
    quizResultDesc: (s, t) => `Anda menjawab benar ${s} dari ${t} pertanyaan.`,
    quizRetry: 'Ulangi Kuis',
    allFilter: 'Semua',
    dossiersWord: 'Berkas Dalil',
    cardsWord: 'Kartu Cepat',
    questionsWord: 'Soal Interaktif',
    tracksWord: 'Jalur Bersertifikat',
  },
  it: {
    backToHub: 'Torna a Certezza e Risposte',
    backToSection: 'Torna alla sezione',
    homeLabel: 'Home',
    openSection: 'Apri sezione',
    openProof: 'Leggi prova completa',
    sec1Title: '1. Prove di Dio, Unicità e Fitrah',
    sec1Desc: 'Causalità, armonia cosmica, Unicità (Tawhid), coscienza morale, senso delle prove, Qadar e dignità umana.',
    sec2Title: '2. Profezia, Corano e Rigore della Sunnah',
    sec2Desc: 'Prove della profezia di Muhammad ﷺ, inimitabilità e preservazione del Corano, scienza dell’Isnad e versetti Mutashabihat.',
    sec3Title: '3. Risposte ai Dubbi Contemporanei',
    sec3Desc: 'Miracoli e leggi naturali, scienza e fede, segni cosmici, equità ereditaria, libertà religiosa e Maqasid.',
    sec4Title: '4. Schede Dubbio e Risposta Decisiva',
    sec4Desc: 'Indice rapido di 22 schede verificate con fallacia, prova razionale e versetto — esportabili in PNG e PDF.',
    sec5Title: '5. Quiz di Certezza e Dialogo Sereno',
    sec5Desc: '12 domande interattive con spiegazione immediata e accesso diretto al dossier completo.',
    sec6Title: '6. Percorsi Guidati e Certificati HD',
    sec6Desc: '3 percorsi strutturati con tracciamento dei progressi e certificato HD.',
    copyBtn: 'Copia',
    copiedBtn: 'Copiato',
    exportRowLabel: 'Salva:',
    exportImg: 'Immagine',
    exportPdf: 'PDF',
    exportStudio: 'Studio',
    audioHint: 'Le spiegazioni sono lette in italiano e il versetto coranico è recitato automaticamente dallo Sceicco Muhammad Jibril.',
    dossierCardTitle: 'Scheda Dubbio e Risposta Decisiva',
    dossierCardSubtitle: 'Sintesi verificata in 5 punti pronta da salvare',
    doubtCardsSearchPlaceholder: 'Cerca un dubbio o un tema...',
    doubtCardsCountLabel: (n) => `${n} schede verificate`,
    quizTitle: 'Quiz di Certezza e Dialogo Sereno',
    quizSubtitle: 'Metti alla prova la tua padronanza delle prove razionali e coraniche in 12 domande.',
    quizQuestionOf: (c, t) => `Domanda ${c} di ${t}`,
    quizCorrect: 'Ottimo! Risposta precisa',
    quizWrong: 'Esamina la spiegazione verificata',
    quizNext: 'Prossima domanda',
    quizFinish: 'Vedi punteggio finale',
    quizOpenRelated: 'Apri il dossier completo per questa domanda',
    quizResultTitle: 'Il tuo punteggio',
    quizResultDesc: (s, t) => `Hai risposto correttamente a ${s} domande su ${t}.`,
    quizRetry: 'Ripeti il quiz',
    allFilter: 'Tutti',
    dossiersWord: 'Dossier',
    cardsWord: 'Schede rapide',
    questionsWord: 'Domande',
    tracksWord: 'Percorsi certificati',
  },
};

function getAxisForChapter(
  chapterId: string
): 'proofs-existence' | 'prophethood-quran' | 'modern-doubts' {
  if (SECTION_CHAPTER_MAP['proofs-existence'].includes(chapterId)) return 'proofs-existence';
  if (SECTION_CHAPTER_MAP['prophethood-quran'].includes(chapterId)) return 'prophethood-quran';
  return 'modern-doubts';
}

export const YaqeenProofsWorkspace: React.FC<YaqeenProofsWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = YAQEEN_INTRO_COPY[locale] || YAQEEN_INTRO_COPY.en;
  const uiExtra = useMemo(() => getYaqeenUiExtras(locale), [locale]);
  const ui = YAQEEN_HUB_UI_9[locale] || YAQEEN_HUB_UI_9.en;

  const [activeSection, setActiveSection] = useState<YaqeenSectionKey>('hub');
  const [atlasTarget, setAtlasTarget] = useState<YaqeenAtlasTarget | null>(null);
  const [atlasReturnTo, setAtlasReturnTo] = useState<YaqeenSectionKey>('hub');
  const [atlasQuestions, setAtlasQuestions] = useState<DoubtEntry[]>([]);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [returnSection, setReturnSection] = useState<YaqeenSectionKey>('hub');
  const [certTrack, setCertTrack] = useState<YaqeenGuidedTrack | null>(null);

  const atlasLang = mapAppLocaleToAtlasLang(locale);
  const atlasCategories = CATEGORIES_BY_LANG[atlasLang] ?? CATEGORIES_BY_LANG.ar;

  useEffect(() => {
    let active = true;
    loadQuestionsByLanguage(atlasLang)
      .then((list) => {
        if (active) setAtlasQuestions(list);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [atlasLang]);

  // Search & bookmarks
  const [searchQuery, setSearchQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [cardsSearch, setCardsSearch] = useState('');
  const [cardsAxisFilter, setCardsAxisFilter] = useState<
    'all' | 'proofs-existence' | 'prophethood-quran' | 'modern-doubts'
  >('all');

  // Reader state
  const [openQaIndex, setOpenQaIndex] = useState<number | null>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [readIds, setReadIds] = useState<string[]>(() => loadYaqeenReadIds());
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => loadYaqeenBookmarks());

  // 4-Stage Progressive Quiz state (best score per stage persisted locally)
  const [selectedQuizStage, setSelectedQuizStage] = useState<1 | 2 | 3 | 4 | null>(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [stageBestScores, setStageBestScores] = useState<Record<number, number>>(() => {
    try {
      const raw = localStorage.getItem('zahed_yaqeen_staged_quiz_best_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed as Record<number, number>;
      }
    } catch {
      // ignore storage errors
    }
    return {};
  });

  const topRef = useRef<HTMLDivElement | null>(null);

  const readSet = useMemo(() => new Set(readIds), [readIds]);
  const bookmarkSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const toggleRead = (articleId: string) => {
    setReadIds((prev) => {
      const next = prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId];
      saveYaqeenReadIds(next);
      return next;
    });
  };

  const toggleBookmark = (articleId: string) => {
    setBookmarkedIds((prev) => {
      const next = prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId];
      saveYaqeenBookmarks(next);
      return next;
    });
  };

  const openAtlas = (target: YaqeenAtlasTarget, backTo: YaqeenSectionKey = 'hub') => {
    setAtlasTarget(target);
    setAtlasReturnTo(backTo);
    setActiveSection('atlas');
    setSelectedChapterId(null);
    setSelectedArticleId(null);
    scrollToTop();
  };

  // Support deep linking from Rafiqi, Sidebar, and Continue Reading!
  useEffect(() => {
    if (!initialBranchId) return;

    // 1. Unified Bank & Foundational Book gateways
    if (initialBranchId === 'questions-bank' || initialBranchId === 'atlas-axes') {
      setAtlasTarget(null);
      setActiveSection('questions-bank');
      setSelectedChapterId(null);
      setSelectedArticleId(null);
      scrollToTop();
      return;
    }
    if (initialBranchId === 'foundational-book') {
      setAtlasTarget(null);
      setActiveSection('foundational-book');
      setSelectedChapterId(null);
      setSelectedArticleId(null);
      scrollToTop();
      return;
    }

    // 2. Yaqeen Atlas deep links (100 Q&As, 9 Axes, Azhar Encyclopedias & Books, Visual Debates, Dialogue, Methodology, Bookmarks)
    if (initialBranchId === 'all-questions') {
      openAtlas({ page: 'axis', axisId: 'all', questionId: null }, 'questions-bank');
      return;
    }
    if (initialBranchId.startsWith('axis:')) {
      const axisId = initialBranchId.slice('axis:'.length) as CategoryId | 'all';
      openAtlas({ page: 'axis', axisId: axisId || 'all', questionId: null }, 'questions-bank');
      return;
    }
    if (initialBranchId.startsWith('question:')) {
      const rest = initialBranchId.slice('question:'.length);
      const [qId, axisPart] = rest.split('@');
      openAtlas(
        {
          page: 'axis',
          axisId: (axisPart as CategoryId | undefined) || 'all',
          questionId: qId || null,
        },
        'questions-bank'
      );
      return;
    }
    if (
      initialBranchId === 'encyclopedias' ||
      initialBranchId === 'classical' ||
      initialBranchId === 'itqan' ||
      initialBranchId === 'academy' ||
      initialBranchId === 'methodology' ||
      initialBranchId === 'bookmarks'
    ) {
      openAtlas({ page: initialBranchId }, 'hub');
      return;
    }
    if (initialBranchId === 'immunity' || initialBranchId === 'immunity:dialogue') {
      openAtlas({ page: 'immunity', immunityTab: 'dialogue' }, 'hub');
      return;
    }
    if (initialBranchId === 'immunity:quiz') {
      setAtlasTarget(null);
      setActiveSection('yaqeen-quiz');
      setSelectedQuizStage(null);
      setSelectedChapterId(null);
      setSelectedArticleId(null);
      scrollToTop();
      return;
    }
    if (initialBranchId.startsWith('encyclopedia:')) {
      openAtlas({ page: 'encyclopedia', encyclopediaId: initialBranchId.slice('encyclopedia:'.length) }, 'hub');
      return;
    }
    if (initialBranchId.startsWith('book:')) {
      const parts = initialBranchId.slice('book:'.length).split(':');
      const bId = parts[0];
      const pgIdx = parts[1] ? Math.max(0, Number(parts[1]) || 0) : 0;
      openAtlas({ page: 'book', bookId: bId, bookPageIndex: pgIdx }, 'hub');
      return;
    }
    if (initialBranchId.startsWith('episode:')) {
      openAtlas({ page: 'episode', episodeId: initialBranchId.slice('episode:'.length) }, 'hub');
      return;
    }

    // 3. Existing Al-Zahid Yaqeen Sections
    if (
      initialBranchId === 'proofs-existence' ||
      initialBranchId === 'prophethood-quran' ||
      initialBranchId === 'modern-doubts' ||
      initialBranchId === 'doubt-cards' ||
      initialBranchId === 'yaqeen-quiz' ||
      initialBranchId === 'tracks'
    ) {
      setAtlasTarget(null);
      setActiveSection(initialBranchId);
      if (initialBranchId === 'yaqeen-quiz') {
        setSelectedQuizStage(null);
      }
      setSelectedChapterId(null);
      setSelectedArticleId(null);
      scrollToTop();
      return;
    }

    const directArticle = ALL_YAQEEN_ARTICLES.find((a) => a.id === initialBranchId);
    if (directArticle) {
      setAtlasTarget(null);
      setReturnSection('foundational-book');
      setActiveSection('foundational-book');
      setSelectedChapterId(directArticle.chapterId);
      setSelectedArticleId(directArticle.id);
      setOpenQaIndex(0);
      scrollToTop();
      return;
    }

    const directChapter = YAQEEN_CHAPTERS.find((c) => c.id === initialBranchId);
    if (directChapter) {
      setAtlasTarget(null);
      setActiveSection('chapter');
      setSelectedChapterId(directChapter.id);
      setSelectedArticleId(null);
      scrollToTop();
    }
  }, [initialBranchId]);

  const openHub = () => {
    setAtlasTarget(null);
    setActiveSection('hub');
    setSelectedQuizStage(null);
    setSelectedChapterId(null);
    setSelectedArticleId(null);
    scrollToTop();
  };

  const openSection = (sec: YaqeenSectionKey) => {
    setAtlasTarget(null);
    setActiveSection(sec);
    setSelectedChapterId(null);
    setSelectedArticleId(null);
    if (sec === 'yaqeen-quiz') {
      setSelectedQuizStage(null);
      setQuizIndex(0);
      setSelectedOption(null);
      setQuizScore(0);
      setQuizFinished(false);
    }
    scrollToTop();
  };

  const startQuizStage = (stage: 1 | 2 | 3 | 4) => {
    setSelectedQuizStage(stage);
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
    scrollToTop();
  };

  const openArticle = (article: YaqeenArticle, fromSec?: YaqeenSectionKey) => {
    const origin = fromSec || (activeSection !== 'hub' ? activeSection : getAxisForChapter(article.chapterId));
    setReturnSection(origin);
    setSelectedChapterId(article.chapterId);
    setSelectedArticleId(article.id);
    setOpenQaIndex(0);
    recordReadingProgress({
      sectionId: 'yaqeen',
      titleAr: article.title.ar,
      titleEn: article.title.en,
      subtitleAr: 'اليقين والرد على الشبهات · بطاقة الشبهة والجواب الحاسم',
      subtitleEn: 'Yaqeen & Answering Doubts · Verified Proof Dossier',
      routePath: `/encyclopedia/yaqeen?branch=${article.id}`,
      itemId: article.id,
    });
    scrollToTop();
  };

  const activeArticle: YaqeenArticle | null = useMemo(
    () => (selectedArticleId ? ALL_YAQEEN_ARTICLES.find((a) => a.id === selectedArticleId) || null : null),
    [selectedArticleId]
  );

  const activeChapter: YaqeenChapter | null = useMemo(
    () => (selectedChapterId ? YAQEEN_CHAPTERS.find((c) => c.id === selectedChapterId) || null : null),
    [selectedChapterId]
  );

  const filteredHubArticles = useMemo(() => {
    const q = searchQuery.trim();
    if (!q && !savedOnly) return [];
    const normQ = normalizeArabicText(q).toLowerCase();
    return ALL_YAQEEN_ARTICLES.filter((a) => {
      if (savedOnly && !bookmarkSet.has(a.id)) return false;
      if (!normQ) return true;
      const deep = YAQEEN_DEEP_MODULES[a.id];
      const deepHay = deep
        ? [
            ...deep.deepSections.map((s) => `${s.headingAr} ${s.headingEn} ${s.bodyAr} ${s.bodyEn}`),
            ...deep.subObjections.map((qa) => `${qa.qAr} ${qa.aAr} ${qa.qEn} ${qa.aEn}`),
          ].join(' ')
        : '';
      const hay = normalizeArabicText(
        `${a.title.ar} ${a.title.en} ${a.title[locale]} ${a.question.ar} ${a.question[locale]} ${a.dialogueAnswer.ar} ${a.keywordsAr.join(' ')} ${a.keywordsEn.join(' ')} ${deepHay}`
      ).toLowerCase();
      return hay.includes(normQ);
    });
  }, [searchQuery, savedOnly, bookmarkSet, locale]);

  const filteredAtlasQuestions = useMemo(() => {
    const q = searchQuery.trim();
    if (!q || savedOnly) return [];
    const normQ = normalizeArabicText(q).toLowerCase();
    return atlasQuestions
      .filter((item) => {
        const hay = normalizeArabicText(
          `${item.question_title} ${item.category} ${item.tldr_summary} ${item.youth_phrasings.join(' ')} ${item.tags.join(' ')}`
        ).toLowerCase();
        return hay.includes(normQ);
      })
      .slice(0, 10);
  }, [searchQuery, savedOnly, atlasQuestions]);

  const atlasAxisCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of atlasQuestions) {
      counts[q.category_id] = (counts[q.category_id] ?? 0) + 1;
    }
    return counts;
  }, [atlasQuestions]);

  const filteredDoubtCards = useMemo(() => {
    const normQ = normalizeArabicText(cardsSearch.trim()).toLowerCase();
    return ALL_YAQEEN_ARTICLES.filter((a) => {
      if (cardsAxisFilter !== 'all' && getAxisForChapter(a.chapterId) !== cardsAxisFilter) {
        return false;
      }
      if (!normQ) return true;
      const hay = normalizeArabicText(
        `${a.title.ar} ${a.title.en} ${a.title[locale]} ${a.question.ar} ${a.question[locale]} ${a.doubtOrigin.ar} ${a.takeaway.ar} ${a.keywordsAr.join(' ')} ${a.keywordsEn.join(' ')}`
      ).toLowerCase();
      return hay.includes(normQ);
    });
  }, [cardsSearch, cardsAxisFilter, locale]);

  const DirArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;
  const totalCount = ALL_YAQEEN_ARTICLES.length;
  const readPercent = Math.round((readIds.length / Math.max(1, totalCount)) * 100);

  const countForAxis = (axis: 'proofs-existence' | 'prophethood-quran' | 'modern-doubts') =>
    ALL_YAQEEN_ARTICLES.filter((a) => SECTION_CHAPTER_MAP[axis].includes(a.chapterId)).length;

  const getSectionTitle = (sec: YaqeenSectionKey): string => {
    if (sec === 'questions-bank') {
      return isAr ? 'بنك الأسئلة والشبهات الموحّد (١٢٢ سؤالاً)' : 'Unified 122 Q&A Bank';
    }
    if (sec === 'foundational-book') {
      return isAr
        ? 'موسوعة براهين الزاهد التأصيلية (٧ فصول)'
        : 'Al-Zahid Foundational Proofs Book (7 Chapters)';
    }
    if (sec === 'proofs-existence') return ui.sec1Title;
    if (sec === 'prophethood-quran') return ui.sec2Title;
    if (sec === 'modern-doubts') return ui.sec3Title;
    if (sec === 'doubt-cards') {
      return isAr ? 'بطاقات الجواب الحاسم القابلة للتنزيل (٢٢)' : 'Exportable Doubt Cards (22)';
    }
    if (sec === 'yaqeen-quiz') {
      return isAr ? 'اختبارات ترسيخ اليقين المتدرّجة (٤ مراحل)' : 'Staged Yaqeen Quiz (4 Stages)';
    }
    if (sec === 'tracks') return ui.sec6Title;
    if (sec === 'chapter' && activeChapter) return activeChapter.title[locale] || activeChapter.title.en;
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
        <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0" />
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
  // LEVEL 2 — STANDALONE YAQEEN ATLAS VIEWS (EACH OPENS PURELY BY ITSELF)
  // =========================================================================
  if (activeSection === 'atlas' && atlasTarget) {
    const returnToQuestionsBank = atlasReturnTo === 'questions-bank';
    return (
      <div ref={topRef}>
        <Suspense
          fallback={
            <div className="min-h-[45vh] flex flex-col items-center justify-center gap-3 py-16 text-center">
              <Loader2 className="w-7 h-7 animate-spin text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
              <p className="text-sm font-medium text-[var(--text-secondary)]">
                {isAr ? 'جارٍ فتح القسم العلمي...' : 'Loading scholarly section...'}
              </p>
            </div>
          }
        >
          <YaqeenAtlasShell
            target={atlasTarget}
            onReturnToHub={
              returnToQuestionsBank ? () => openSection('questions-bank') : openHub
            }
            returnLabel={
              returnToQuestionsBank
                ? isAr
                  ? 'عودة لبنك الـ ١٢٢ سؤالاً'
                  : 'Back to 122 Q&A Bank'
                : undefined
            }
            onOpenTracks={() => openSection('tracks')}
            onOpenDoubtCards={() => openSection('doubt-cards')}
          />
        </Suspense>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 3 — STANDALONE VERIFIED PROOF & DOUBT DOSSIER READER
  // =========================================================================
  if (activeArticle) {
    const doubtCard = getYaqeenDoubtCard(activeArticle, locale);
    const dossierRows = getYaqeenDossierRows(doubtCard, isAr);
    const qRef = YAQEEN_QURAN_REFS[activeArticle.id];
    const deep = YAQEEN_DEEP_MODULES[activeArticle.id];
    const chapter = YAQEEN_CHAPTERS.find((c) => c.id === activeArticle.chapterId) || null;
    const isRead = readSet.has(activeArticle.id);
    const isBookmarked = bookmarkSet.has(activeArticle.id);

    // Sibling list for Prev/Next within the current parent section
    const siblingList =
      returnSection === 'proofs-existence' ||
      returnSection === 'prophethood-quran' ||
      returnSection === 'modern-doubts'
        ? ALL_YAQEEN_ARTICLES.filter((a) =>
            SECTION_CHAPTER_MAP[returnSection].includes(a.chapterId)
          )
        : returnSection === 'chapter' && activeChapter
          ? ALL_YAQEEN_ARTICLES.filter((a) => a.chapterId === activeChapter.id)
          : ALL_YAQEEN_ARTICLES;
    const curIdx = siblingList.findIndex((a) => a.id === activeArticle.id);
    const prevArticle = curIdx > 0 ? siblingList[curIdx - 1] : null;
    const nextArticle = curIdx >= 0 && curIdx < siblingList.length - 1 ? siblingList[curIdx + 1] : null;

    // Matching Guided Track completion celebration
    const matchingCompletedTrack = YAQEEN_GUIDED_TRACKS.find(
      (t) => t.articleIds.includes(activeArticle.id) && t.articleIds.every((id) => readSet.has(id))
    );

    const activeTitle = activeArticle.title[locale] || activeArticle.title.en;
    const activeQuestion = activeArticle.question[locale] || activeArticle.question.en;
    const activeDialogue = activeArticle.dialogueAnswer[locale] || activeArticle.dialogueAnswer.en;
    const activeTakeaway = activeArticle.takeaway[locale] || activeArticle.takeaway.en;
    const activeQuranMeaning = activeArticle.quranMeaning[locale] || activeArticle.quranMeaning.en;
    const activeQuranRef = activeArticle.quranRef[locale] || activeArticle.quranRef.en;
    const activeScholarInsight = activeArticle.scholarlyInsight[locale] || activeArticle.scholarlyInsight.en;
    const activeSource = activeArticle.sourceAttribution[locale] || activeArticle.sourceAttribution.en;

    const speechSegments: SpeechSegment[] = [
      {
        kind: 'tts',
        text: `${activeTitle}. ${activeQuestion}. ${activeDialogue}`,
        lang: locale,
        style: 'scholar',
      },
      ...(qRef
        ? [
            {
              kind: 'quran' as const,
              ref: {
                surah: qRef.surah,
                fromAyah: qRef.ayah,
                ...(qRef.endAyah ? { toAyah: qRef.endAyah } : {}),
              },
            },
          ]
        : []),
      {
        kind: 'tts',
        text: `${activeQuranMeaning}. ${activeTakeaway}`,
        lang: locale,
        style: 'scholar',
      },
    ];

    const copyPlainText = [
      activeTitle,
      '',
      ...dossierRows.map((r) => `${r.label}:\n${r.value}`),
      '',
      activeDialogue,
      '',
      `${activeArticle.quranVerseAr} — ${activeQuranRef}`,
      activeSource,
    ].join('\n');

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(copyPlainText);
        setCopiedId(activeArticle.id);
        window.setTimeout(() => setCopiedId((prev) => (prev === activeArticle.id ? null : prev)), 2200);
      } catch {
        // clipboard unavailable
      }
    };

    const handleBackToParent = () => {
      setSelectedArticleId(null);
      if (returnSection === 'hub') {
        setActiveSection('hub');
        setSelectedChapterId(null);
      } else {
        setActiveSection(returnSection);
      }
      scrollToTop();
    };

    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(
          chapter ? chapter.title[locale] || chapter.title.en : getSectionTitle(returnSection),
          returnSection === 'hub' ? ui.backToHub : ui.backToSection,
          handleBackToParent,
          returnSection !== 'hub'
        )}

        <article className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6 shadow-xs">
          {/* Header */}
          <header className="space-y-3 border-b border-[var(--border-hairline)] pb-5">
            <p className="text-xs font-bold text-[var(--accent-secondary)]">
              {chapter ? chapter.title[locale] || chapter.title.en : ui.dossierCardTitle}
              {' · '}
              {activeSource}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
              {activeTitle}
            </h2>
          </header>

          {/* TOP UNIFIED EDITORIAL ACTION TOOLBAR (BEFORE READING TEXT) */}
          <EditorialActionToolbar
            speechId={`yaqeen-article-${activeArticle.id}-${locale}`}
            speechText={`${activeTitle}. ${activeQuestion}. ${activeDialogue}`}
            speechSegments={speechSegments}
            speechLang={locale}
            voiceStyle="scholar"
            onCopy={handleCopy}
            copied={copiedId === activeArticle.id}
            copyLabel={ui.copyBtn}
            copiedLabel={ui.copiedBtn}
            exportRowLabel={ui.exportRowLabel}
            onExportImage={() => {
              void downloadYaqeenDossierPng(activeArticle, doubtCard, locale, isAr);
            }}
            exportImageLabel={ui.exportImg}
            onExportPdf={() => printYaqeenDossier(activeArticle, doubtCard, locale, isAr)}
            exportPdfLabel={ui.exportPdf}
            onOpenStudio={() =>
              queueStudioCardAndNavigate(
                {
                  kicker: isAr
                    ? 'الزاهد · بطاقة الشبهة والجواب الحاسم'
                    : 'Al-Zahid · Yaqeen & Answering Doubts',
                  mainText: `${activeArticle.quranVerseAr}\n\n${activeTakeaway}`,
                  source: `${activeQuranRef} · ${activeSource}`,
                  isQuranText: true,
                  lockedContent: true,
                },
                navigate
              )
            }
            openStudioLabel={ui.exportStudio}
            audioHint={ui.audioHint}
            extraRow1Action={
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleBookmark(activeArticle.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    isBookmarked
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  {isBookmarked ? (
                    <BookmarkCheck className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5" />
                  )}
                  <span>{isBookmarked ? uiExtra.bookmarked : uiExtra.bookmark}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleRead(activeArticle.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    isRead
                      ? 'border-emerald-600/50 bg-emerald-600/15 text-emerald-900 dark:text-emerald-200'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-emerald-600/50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isRead ? uiExtra.markedRead : uiExtra.markRead}</span>
                </button>
              </div>
            }
          />

          {/* MUSEUM-GRADE OFFICIAL DOUBT & ANSWER DOSSIER CARD (بطاقة الشبهة والجواب الحاسم) */}
          <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] overflow-hidden">
            <div className="px-5 py-3.5 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                <h3 className="font-editorial text-base sm:text-lg font-bold">
                  {ui.dossierCardTitle}
                </h3>
              </div>
              <span className="text-[11px] font-semibold text-[var(--zahed-ivory)]/80">
                {ui.dossierCardSubtitle}
              </span>
            </div>

            <div className="divide-y divide-[var(--border-hairline)]">
              {dossierRows.map((row, idx) => (
                <div key={idx} className="p-4 sm:p-5 space-y-1.5">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {row.label}
                  </div>
                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      idx === 3
                        ? 'font-quran text-lg sm:text-xl text-[var(--text-primary)]'
                        : idx === 4
                          ? 'font-bold text-[var(--text-primary)]'
                          : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* FULL CALM MATURE DIALOGUE ANSWER */}
          <section className="space-y-3">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>{copy.dialogueLabel}</span>
            </h3>
            <div className="space-y-4 text-base sm:text-lg text-[var(--text-primary)] leading-[1.95]">
              {activeDialogue.split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* DEEP EXTENDED RATIONAL & SCIENTIFIC EXPOSITION */}
          {deep && deep.deepSections.length > 0 && (
            <section className="space-y-3 pt-2">
              <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                <span>{uiExtra.deepProofsLabel}</span>
              </h3>
              <div className="grid grid-cols-1 gap-3.5">
                {deep.deepSections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-2"
                  >
                    <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {isAr ? sec.headingAr : sec.headingEn}
                    </h4>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.9]">
                      {isAr ? sec.bodyAr : sec.bodyEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* VERIFIED QURANIC EVIDENCE WITH TAFSIR BUTTON */}
          <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--accent-secondary)]">
                {copy.quranLabel} · {activeQuranRef}
              </span>
              {qRef && (
                <QuranVerseTafsirButton
                  surah={qRef.surah}
                  ayah={qRef.ayah}
                  endAyah={qRef.endAyah}
                  arabicText={activeArticle.quranVerseAr}
                  fallbackTranslationEn={activeArticle.quranMeaning.en}
                  compact
                />
              )}
            </div>
            <p
              dir="rtl"
              className="font-quran text-2xl sm:text-3xl leading-[2.2] text-[var(--text-primary)] text-center py-2"
            >
              {activeArticle.quranVerseAr}
            </p>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-hairline)] pt-3">
              {activeQuranMeaning}
            </p>
          </section>

          {/* AUTHENTICATED PROPHETIC HADITH PROOF */}
          {deep?.hadithProof && (
            <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2">
              <div className="text-xs font-bold text-[var(--accent-secondary)] flex items-center gap-1.5">
                <ScrollText className="w-3.5 h-3.5" />
                <span>{uiExtra.hadithLabel}</span>
              </div>
              <p className="font-editorial text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-[1.95]">
                {isAr ? deep.hadithProof.textAr : deep.hadithProof.textEn}
              </p>
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                {isAr ? deep.hadithProof.refAr : deep.hadithProof.refEn}
              </p>
            </section>
          )}

          {/* INTERACTIVE SUB-OBJECTIONS Q&A ACCORDION */}
          {deep && deep.subObjections.length > 0 && (
            <section className="space-y-3">
              <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                <span>{uiExtra.subObjectionsLabel}</span>
              </h3>
              <div className="space-y-2.5">
                {deep.subObjections.map((qa, idx) => {
                  const isOpen = openQaIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenQaIndex(isOpen ? null : idx)}
                        className="w-full px-4 py-3.5 text-start flex items-center justify-between gap-3 cursor-pointer hover:bg-[var(--bg-surface)] transition-colors"
                      >
                        <span className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                          {isAr ? qa.qAr : qa.qEn}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-2 border-t border-[var(--border-hairline)] text-sm sm:text-base text-[var(--text-secondary)] leading-[1.9]">
                          {isAr ? qa.aAr : qa.aEn}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* SCHOLARLY INSIGHT + GRAND SCHOLAR BRIDGE */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2.5">
            <div className="text-xs font-bold text-[var(--accent-secondary)] flex items-center gap-1.5">
              <Landmark className="w-3.5 h-3.5" />
              <span>{copy.scholarlyLabel}</span>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.9]">
              {activeScholarInsight}
            </p>
            <p className="text-xs text-[var(--text-muted)] pt-1">{activeSource}</p>
          </section>

          {deep && (
            <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                  {uiExtra.scholarBridgeKicker}
                </div>
                <p className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  {isAr ? deep.recommendedScholarLabelAr : deep.recommendedScholarLabelEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate({ view: 'scholar', scholarId: deep.recommendedScholarId })}
                className="px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 hover:opacity-95 cursor-pointer transition-opacity"
              >
                <span>{uiExtra.openScholarBtn}</span>
                <DirArrow className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* TRACK COMPLETION CELEBRATION BANNER */}
          {matchingCompletedTrack && (
            <div className="rounded-2xl border border-emerald-600/45 bg-emerald-900/10 dark:bg-emerald-900/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-emerald-700 dark:text-emerald-300 shrink-0" />
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                    {uiExtra.trackCompletedBanner}
                  </p>
                  <p className="text-xs text-emerald-900/80 dark:text-emerald-200/80">
                    {matchingCompletedTrack.title[locale] || matchingCompletedTrack.title.en}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCertTrack(matchingCompletedTrack)}
                className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 cursor-pointer hover:bg-emerald-800 transition-colors"
              >
                <Award className="w-4 h-4" />
                <span>{uiExtra.issueCertBtn}</span>
              </button>
            </div>
          )}

          {/* PREV / NEXT NAVIGATION */}
          <footer className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            {prevArticle ? (
              <button
                type="button"
                onClick={() => openArticle(prevArticle, returnSection)}
                className="px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer transition-colors max-w-full sm:max-w-[46%]"
              >
                <BackArrow className="w-4 h-4 shrink-0 text-[var(--accent-secondary)]" />
                <span className="break-words leading-snug">{prevArticle.title[locale] || prevArticle.title.en}</span>
              </button>
            ) : (
              <span />
            )}

            {nextArticle && (
              <button
                type="button"
                onClick={() => openArticle(nextArticle, returnSection)}
                className="px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer hover:opacity-95 transition-opacity max-w-full sm:max-w-[46%]"
              >
                <span className="break-words leading-snug">{nextArticle.title[locale] || nextArticle.title.en}</span>
                <DirArrow className="w-4 h-4 shrink-0 text-[var(--zahed-gold)]" />
              </button>
            )}
          </footer>
        </article>

        <YaqeenCertificateModal track={certTrack} onClose={() => setCertTrack(null)} />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2A — UNIFIED 122 Q&A BANK (9 PILLARS = 100 Q&As + 22 DOUBT CARDS)
  // =========================================================================
  if (activeSection === 'questions-bank') {
    const total122 = (atlasQuestions.length || 100) + totalCount;
    return (
      <div ref={topRef} className="space-y-6">
        {renderSecondaryEmeraldBar(
          isAr
            ? `بنك الأسئلة والشبهات الموحّد (${formatDigits(total122, true)} سؤالاً)`
            : `Unified Q&A Bank (${total122} Questions)`,
          ui.backToHub,
          openHub
        )}

        <header className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold text-[var(--accent-secondary)]">
                {isAr
                  ? '١٠٠ سؤال محرّر في ٩ محاور + ٢٢ بطاقة جواب حاسم قابلة للتنزيل'
                  : '100 Vetted Q&As Across 9 Pillars + 22 Exportable Answer Cards'}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {isAr
                  ? `بنك الأسئلة والشبهات الموحّد (${formatDigits(total122, true)} سؤالاً وجواباً)`
                  : `Unified Certainty & Doubts Bank (${total122} Q&As)`}
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                openAtlas({ page: 'axis', axisId: 'all', questionId: null }, 'questions-bank')
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer hover:opacity-95 transition-opacity shrink-0"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isAr ? 'تصفّح الـ ١٠٠ سؤال كاملة' : 'Browse All 100 Q&As'}</span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {isAr
              ? 'اختر أي محور من المحاور التسعة لاستعراض أسئلته وردوده العقلية والشرعية الموثقة، أو افتح بطاقات الجواب الحاسم الـ ٢٢ القابلة للطباعة والتنزيل كصورة وPDF.'
              : 'Select any of the 9 scholarly pillars to explore rational and scriptural rebuttals, or open the 22 exportable PNG/PDF decisive answer cards.'}
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {atlasCategories.map((cat) => {
            const count = atlasAxisCounts[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  openAtlas({ page: 'axis', axisId: cat.id, questionId: null }, 'questions-bank')
                }
                className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-5 flex flex-col justify-between gap-3 cursor-pointer transition-colors shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] text-xs font-extrabold tabular-nums">
                      {formatDigits(cat.order, isAr)}
                    </span>
                    {typeof count === 'number' && count > 0 && (
                      <span className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                        {isAr ? `${formatDigits(count, true)} سؤالاً` : `${count} Q&As`}
                      </span>
                    )}
                  </div>
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] font-bold text-[var(--accent-secondary)]">
                  <span className="break-words leading-snug">{cat.subtitle}</span>
                  <DirArrow className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}

          {/* 10th Unified Pillar Card: The 22 Exportable Doubt & Answer Cards (completing 122 Q&As) */}
          <button
            type="button"
            onClick={() => openSection('doubt-cards')}
            className="group text-start rounded-2xl border-2 border-[var(--zahed-gold)]/70 bg-emerald-950/[0.04] dark:bg-emerald-900/20 hover:border-[var(--zahed-gold)] p-5 flex flex-col justify-between gap-3 cursor-pointer transition-colors shadow-xs"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-extrabold tabular-nums">
                  {formatDigits(10, isAr)}
                </span>
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                  {isAr ? `${formatDigits(totalCount, true)} بطاقة مصوّرة` : `${totalCount} Cards`}
                </span>
              </div>
              <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                {isAr
                  ? 'بطاقات الشبهة والجواب الحاسم (٢٢ سؤالاً)'
                  : 'Official Decisive Answer Cards (22 Q&As)'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                {isAr
                  ? '٢٢ بطاقة مركّزة تلخّص الشبهة وأصل المغالطة والرد العقلي والشاهد القرآني — جاهزة للتنزيل كصورة PNG أو ملف PDF أو التصميم في الاستوديو.'
                  : '22 concise verified cards summarizing each doubt, logical fallacy, rational proof, and Quranic verse—exportable as PNG, PDF, or Studio design.'}
              </p>
            </div>

            <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <span>{isAr ? 'قابلة للتنزيل PNG / PDF' : 'Exportable PNG / PDF'}</span>
              <DirArrow className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2B — UNIFIED FOUNDATIONAL PROOFS BOOK (ALL 7 CHAPTERS IN ONE PLACE)
  // =========================================================================
  if (activeSection === 'foundational-book') {
    return (
      <div ref={topRef} className="space-y-6">
        {renderSecondaryEmeraldBar(
          isAr
            ? 'موسوعة براهين الزاهد التأصيلية (٧ فصول)'
            : 'Al-Zahid Foundational Proofs Book (7 Chapters)',
          ui.backToHub,
          openHub
        )}

        <header className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-2.5">
          <p className="text-xs font-bold text-[var(--accent-secondary)]">
            {isAr
              ? `مؤلَّف تأصيلي متكامل · ٧ فصول مرتّبة · ${formatDigits(totalCount, true)} دراسة مطوّلة`
              : `Structured Foundational Book · 7 Chapters · ${totalCount} Extended Studies`}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {isAr
              ? 'موسوعة براهين الزاهد التأصيلية في أصول اليقين'
              : 'Al-Zahid Foundational Proofs in Certainty & Faith'}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {isAr
              ? 'تجمع هذه الموسوعة المؤلَّفة كل الفصول التأصيلية المتسلسلة (من نشأة الكون ووجود الله، مروراً بآدم والكعبة وعيسى ومريم، وحفظ القرآن والسنة والمتشابهات والآيات الكونية، حتى مقاصد الشريعة) في مكان واحد مرتّب بدون تشتيت.'
              : 'This unified foundational book gathers all 7 sequential chapters—from cosmic origins and God’s existence, Adam and the Kaaba, Jesus and Mary, preservation of Quran and Sunnah, Mutashabihat and cosmic verses, to Shariah ethics—in one structured reader.'}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {YAQEEN_CHAPTERS.map((chap) => {
            const chapArticles = ALL_YAQEEN_ARTICLES.filter((a) => a.chapterId === chap.id);
            const chapRead = chapArticles.filter((a) => readSet.has(a.id)).length;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => {
                  setSelectedChapterId(chap.id);
                  setActiveSection('chapter');
                  scrollToTop();
                }}
                className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors shadow-xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] text-[11px] font-extrabold tabular-nums">
                        {formatDigits(chap.order, isAr)}
                      </span>
                      <span>{chap.eraBadge[locale] || chap.eraBadge.en}</span>
                    </span>
                    <span className="text-[11px] font-bold text-[var(--text-muted)] tabular-nums">
                      {formatDigits(chapRead, isAr)}/{formatDigits(chapArticles.length, isAr)}{' '}
                      {ui.dossiersWord}
                    </span>
                  </div>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                    {chap.title[locale] || chap.title.en}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {chap.subtitle[locale] || chap.subtitle.en}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--accent-secondary)]">
                  <span>{isAr ? 'افتح الفصل والدراسات' : 'Open Chapter Studies'}</span>
                  <DirArrow className="w-4 h-4 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2C — CHAPTER / LEGACY AXIS VIEW
  // =========================================================================
  if (
    activeSection === 'proofs-existence' ||
    activeSection === 'prophethood-quran' ||
    activeSection === 'modern-doubts' ||
    (activeSection === 'chapter' && activeChapter)
  ) {
    const chapterIds =
      activeSection === 'chapter' && activeChapter
        ? [activeChapter.id]
        : SECTION_CHAPTER_MAP[
            activeSection as 'proofs-existence' | 'prophethood-quran' | 'modern-doubts'
          ];

    const matchingChapters = YAQEEN_CHAPTERS.filter((c) => chapterIds.includes(c.id));
    const sectionHeading = getSectionTitle(activeSection);
    const sectionSubtitle =
      activeSection === 'proofs-existence'
        ? ui.sec1Desc
        : activeSection === 'prophethood-quran'
          ? ui.sec2Desc
          : activeSection === 'modern-doubts'
            ? ui.sec3Desc
            : activeChapter?.subtitle[locale] || activeChapter?.subtitle.en || '';

    const isSingleChapter = activeSection === 'chapter';

    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(
          sectionHeading,
          isSingleChapter
            ? isAr
              ? 'عودة لفصول كتاب البراهين'
              : 'Back to 7 Chapters'
            : ui.backToHub,
          isSingleChapter ? () => openSection('foundational-book') : openHub,
          isSingleChapter
        )}

        <header className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {sectionHeading}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {sectionSubtitle}
          </p>
        </header>

        <div className="space-y-6">
          {matchingChapters.map((chap) => {
            const chapArticles = ALL_YAQEEN_ARTICLES.filter((a) => a.chapterId === chap.id);
            return (
              <section key={chap.id} className="space-y-3">
                {matchingChapters.length > 1 && (
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2">
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {chap.title[locale] || chap.title.en}
                    </h3>
                    <span className="text-xs font-bold text-[var(--accent-secondary)]">
                      {formatDigits(chapArticles.length, isAr)} {ui.dossiersWord}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chapArticles.map((article) => {
                    const isRead = readSet.has(article.id);
                    const isBookmarked = bookmarkSet.has(article.id);
                    return (
                      <button
                        key={article.id}
                        type="button"
                        onClick={() => openArticle(article, activeSection)}
                        className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--accent-secondary)]">
                            <span>{article.quranRef[locale] || article.quranRef.en}</span>
                            <span className="inline-flex items-center gap-2">
                              {isBookmarked && (
                                <BookmarkCheck className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
                              )}
                              {isRead && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                            </span>
                          </div>
                          <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                            {article.title[locale] || article.title.en}
                          </h4>
                          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                            {article.question[locale] || article.question.en}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--accent-secondary)]">
                          <span>{ui.openProof}</span>
                          <DirArrow className="w-4 h-4 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2B — SECTION 4: OFFICIAL DOUBT & ANSWER DOSSIER CARDS (22 CARDS)
  // =========================================================================
  if (activeSection === 'doubt-cards') {
    const axisFilters: Array<{
      id: 'all' | 'proofs-existence' | 'prophethood-quran' | 'modern-doubts';
      label: string;
    }> = [
      { id: 'all', label: ui.allFilter },
      { id: 'proofs-existence', label: isAr ? 'الوجود والتوحيد والفطرة' : 'Existence & Fitrah' },
      { id: 'prophethood-quran', label: isAr ? 'النبوة والقرآن والسنة' : 'Prophethood & Quran' },
      { id: 'modern-doubts', label: isAr ? 'الشبهات المعاصرة' : 'Modern Doubts' },
    ];

    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(
          isAr ? 'بطاقات الجواب الحاسم (٢٢ بطاقة)' : 'Official Doubt Cards (22)',
          isAr ? 'عودة لبنك الـ ١٢٢ سؤالاً' : 'Back to 122 Q&A Bank',
          () => openSection('questions-bank'),
          true
        )}

        <header className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {ui.sec4Title}
            </h2>
            <span className="text-xs font-bold text-[var(--accent-secondary)]">
              {ui.doubtCardsCountLabel(filteredDoubtCards.length)}
            </span>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {ui.sec4Desc}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="search"
                value={cardsSearch}
                onChange={(e) => setCardsSearch(e.target.value)}
                placeholder={ui.doubtCardsSearchPlaceholder}
                className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {axisFilters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCardsAxisFilter(f.id)}
                  className={`px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                    cardsAxisFilter === f.id
                      ? 'border-[var(--zahed-petrol)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredDoubtCards.map((article) => {
            const card = getYaqeenDoubtCard(article, locale);
            return (
              <div
                key={article.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden flex flex-col justify-between"
              >
                <div className="p-5 space-y-3">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                    {article.quranRef[locale] || article.quranRef.en}
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {article.title[locale] || article.title.en}
                  </h3>
                  <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] p-3 space-y-1">
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                      {isAr ? 'الشبهة / السؤال:' : 'Doubt / Question:'}
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                      {card.question}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      {isAr ? 'خلاصة اليقين:' : 'Anchor of Certainty:'}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                      {card.certaintyAnchor}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openArticle(article, 'doubt-cards')}
                    className="px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
                  >
                    <span>{ui.openProof}</span>
                    <DirArrow className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        void downloadYaqeenDossierPng(article, card, locale, isAr);
                      }}
                      className="px-2.5 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                      <span>{ui.exportImg}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => printYaqeenDossier(article, card, locale, isAr)}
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
                            kicker: isAr
                              ? 'الزاهد · بطاقة الشبهة والجواب الحاسم'
                              : 'Al-Zahid · Yaqeen & Doubts',
                            mainText: `${article.quranVerseAr}\n\n${card.certaintyAnchor}`,
                            source: article.quranRef[locale] || article.quranRef.en,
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
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 2D — 4-STAGE PROGRESSIVE YAQEEN MASTERY QUIZ (40 QUESTIONS)
  // =========================================================================
  if (activeSection === 'yaqeen-quiz') {
    const totalAllQ = ALL_STAGED_YAQEEN_QUIZ.length;
    const totalBestSum = YAQEEN_QUIZ_STAGES.reduce(
      (sum, st) => sum + (stageBestScores[st.stage] ?? 0),
      0
    );
    const completedStagesCount = YAQEEN_QUIZ_STAGES.filter((st) => {
      const count = getQuestionsForStage(st.stage).length;
      const best = stageBestScores[st.stage] ?? 0;
      return count > 0 && Math.round((best / count) * 100) >= st.passPercent;
    }).length;

    // Stage Selector Ladder Screen
    if (selectedQuizStage === null) {
      return (
        <div ref={topRef} className="space-y-6">
          {renderSecondaryEmeraldBar(
            isAr
              ? `اختبارات ترسيخ اليقين المتدرّجة (${formatDigits(YAQEEN_QUIZ_STAGES.length, true)} مراحل · ${formatDigits(totalAllQ, true)} سؤالاً)`
              : `Progressive Yaqeen Quiz (${YAQEEN_QUIZ_STAGES.length} Stages · ${totalAllQ} Questions)`,
            ui.backToHub,
            openHub
          )}

          <header className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[var(--accent-secondary)]">
                {isAr
                  ? '٤ مراحل متدرّجة من التمهيدي إلى الإتقان · ٤٠ سؤالاً علمياً موثقاً'
                  : '4 Progressive Levels from Foundation to Mastery · 40 Verified Questions'}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {isAr ? 'اختبارات ترسيخ اليقين والمناظرة الهادئة' : 'Staged Certainty & Calm Dialogue Quiz'}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {isAr
                  ? 'اختر المرحلة التي تريد أن تبدأ بها؛ كل مرحلة تحتوي على ١٠ أسئلة تفاعلية مع التفسير العلمي الفوري والربط المباشر بالمصدر الموثق.'
                  : 'Choose a stage below—each stage offers 10 interactive questions with instant scholarly explanations and direct source links.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[var(--border-hairline)] text-xs font-bold text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                <Award className="w-4 h-4" />
                <span>
                  {isAr
                    ? `المراحل المجتازة: ${formatDigits(completedStagesCount, true)} / ${formatDigits(YAQEEN_QUIZ_STAGES.length, true)}`
                    : `Stages Passed: ${completedStagesCount} / ${YAQEEN_QUIZ_STAGES.length}`}
                </span>
              </span>
              <span className="text-[var(--accent-secondary)]">
                {isAr
                  ? `أعلى مجموع نقاطك: ${formatDigits(totalBestSum, true)} / ${formatDigits(totalAllQ, true)}`
                  : `Total Best Score: ${totalBestSum} / ${totalAllQ}`}
              </span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {YAQEEN_QUIZ_STAGES.map((st) => {
              const stageQuestions = getQuestionsForStage(st.stage);
              const best = stageBestScores[st.stage] ?? 0;
              const bestPct = Math.round((best / Math.max(1, stageQuestions.length)) * 100);
              const passed = bestPct >= st.passPercent;

              return (
                <button
                  key={st.stage}
                  type="button"
                  onClick={() => startQuizStage(st.stage)}
                  className="group text-start rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-5 sm:p-6 flex flex-col justify-between gap-4 cursor-pointer transition-colors shadow-xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-[var(--accent-secondary)]">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] text-xs font-extrabold tabular-nums">
                          {formatDigits(st.stage, isAr)}
                        </span>
                        <span>{isAr ? st.levelBadgeAr : st.levelBadgeEn}</span>
                      </span>
                      {passed ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isAr ? 'مكتملة' : 'Passed'}</span>
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-[var(--text-muted)] tabular-nums">
                          {isAr
                            ? `${formatDigits(stageQuestions.length, true)} أسئلة`
                            : `${stageQuestions.length} Qs`}
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                      {isAr ? st.titleAr : st.titleEn}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {isAr ? st.descAr : st.descEn}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[var(--border-hairline)]">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-[var(--text-muted)]">
                        {isAr
                          ? `أعلى نتيجة: ${formatDigits(best, true)} / ${formatDigits(stageQuestions.length, true)} (${formatDigits(bestPct, true)}%)`
                          : `Best: ${best} / ${stageQuestions.length} (${bestPct}%)`}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--accent-secondary)]">
                        <span>
                          {best > 0
                            ? isAr
                              ? 'أعد المرحلة'
                              : 'Retry Stage'
                            : isAr
                              ? 'ابدأ المرحلة'
                              : 'Start Stage'}
                        </span>
                        <DirArrow className="w-3.5 h-3.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 transition-all duration-300"
                        style={{ width: `${bestPct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // Active Stage Question Runner (10 Questions)
    const stageMeta = YAQEEN_QUIZ_STAGES.find((s) => s.stage === selectedQuizStage)!;
    const stageQuestions: StagedYaqeenQuizQuestion[] = getQuestionsForStage(selectedQuizStage);
    const totalQ = stageQuestions.length;
    const currentQ = stageQuestions[quizIndex] ?? stageQuestions[0];
    const progressPct = Math.round(((quizIndex + (quizFinished ? 1 : 0)) / Math.max(1, totalQ)) * 100);

    const recordStageBest = (finalScore: number) => {
      setStageBestScores((prev) => {
        const currentBest = prev[selectedQuizStage] ?? 0;
        if (finalScore <= currentBest) return prev;
        const next = { ...prev, [selectedQuizStage]: finalScore };
        try {
          localStorage.setItem('zahed_yaqeen_staged_quiz_best_v1', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    };

    const handleSelectOption = (idx: number) => {
      if (selectedOption !== null) return;
      setSelectedOption(idx);
      if (idx === currentQ.correctIndex) {
        const nextScore = quizScore + 1;
        setQuizScore(nextScore);
        recordStageBest(nextScore);
      }
    };

    const handleNextQuestion = () => {
      if (quizIndex + 1 < totalQ) {
        setQuizIndex((i) => i + 1);
        setSelectedOption(null);
      } else {
        recordStageBest(quizScore);
        setQuizFinished(true);
      }
    };

    const handleRestartStage = () => {
      setQuizIndex(0);
      setSelectedOption(null);
      setQuizScore(0);
      setQuizFinished(false);
    };

    const relatedArticle = currentQ.relatedArticleId
      ? ALL_YAQEEN_ARTICLES.find((a) => a.id === currentQ.relatedArticleId) || null
      : null;
    const nextStageNum =
      selectedQuizStage < 4 ? ((selectedQuizStage + 1) as 1 | 2 | 3 | 4) : null;

    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(
          isAr ? stageMeta.levelBadgeAr : stageMeta.levelBadgeEn,
          isAr ? 'كل المراحل الأربع' : 'All 4 Stages',
          () => setSelectedQuizStage(null),
          true
        )}

        <section className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {isAr ? stageMeta.titleAr : stageMeta.titleEn}
              </h2>
              {!quizFinished && (
                <span className="text-xs font-bold text-[var(--accent-secondary)]">
                  {ui.quizQuestionOf(quizIndex + 1, totalQ)}
                </span>
              )}
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              {isAr ? stageMeta.descAr : stageMeta.descEn}
            </p>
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
              <div className="space-y-1.5">
                <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                  {ui.quizResultTitle}
                </h3>
                <p className="text-base text-[var(--text-secondary)]">
                  {ui.quizResultDesc(quizScore, totalQ)}
                </p>
              </div>
              <div className="text-4xl font-editorial font-bold text-emerald-700 dark:text-emerald-300">
                {formatDigits(Math.round((quizScore / Math.max(1, totalQ)) * 100), isAr)}%
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {nextStageNum && (
                  <button
                    type="button"
                    onClick={() => startQuizStage(nextStageNum)}
                    className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer hover:bg-emerald-800"
                  >
                    <span>
                      {isAr
                        ? `الانتقال للمرحلة ${formatDigits(nextStageNum, true)}`
                        : `Continue to Stage ${nextStageNum}`}
                    </span>
                    <DirArrow className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRestartStage}
                  className="px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-sm font-bold inline-flex items-center gap-2 cursor-pointer hover:opacity-95"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{ui.quizRetry}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedQuizStage(null)}
                  className="px-5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] cursor-pointer"
                >
                  {isAr ? 'العودة للمراحل الأربع' : 'All 4 Stages'}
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
                  let btnStyle =
                    'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[var(--text-primary)]';
                  if (revealed && isRight) {
                    btnStyle =
                      'border-emerald-600 bg-emerald-600/15 text-emerald-950 dark:text-emerald-100';
                  } else if (revealed && isChosen && !isRight) {
                    btnStyle = 'border-rose-600 bg-rose-600/15 text-rose-950 dark:text-rose-100';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-start p-4 rounded-2xl border text-sm sm:text-base font-semibold leading-relaxed flex items-start justify-between gap-3 transition-colors ${btnStyle} ${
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
                    {relatedArticle ? (
                      <button
                        type="button"
                        onClick={() => openArticle(relatedArticle, 'yaqeen-quiz')}
                        className="text-xs font-bold text-[var(--accent-secondary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{ui.quizOpenRelated}</span>
                      </button>
                    ) : currentQ.relatedAtlasQuestionId ? (
                      <button
                        type="button"
                        onClick={() =>
                          openAtlas(
                            {
                              page: 'axis',
                              axisId: currentQ.relatedAtlasAxisId ?? 'all',
                              questionId: currentQ.relatedAtlasQuestionId ?? null,
                            },
                            'questions-bank'
                          )
                        }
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
                      onClick={handleNextQuestion}
                      className="px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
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
  // LEVEL 2D — SECTION 6: GUIDED TRACKS & HD CERTIFICATES
  // =========================================================================
  if (activeSection === 'tracks') {
    return (
      <div ref={topRef} className="space-y-5">
        {renderSecondaryEmeraldBar(ui.sec6Title, ui.backToHub, openHub)}

        <header className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {ui.sec6Title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {ui.sec6Desc}
          </p>
        </header>

        <div className="space-y-4">
          {YAQEEN_GUIDED_TRACKS.map((track) => {
            const trackArticles = track.articleIds
              .map((id) => ALL_YAQEEN_ARTICLES.find((a) => a.id === id))
              .filter((a): a is YaqeenArticle => Boolean(a));
            const doneCount = trackArticles.filter((a) => readSet.has(a.id)).length;
            const remaining = Math.max(0, trackArticles.length - doneCount);
            const pct = Math.round((doneCount / Math.max(1, trackArticles.length)) * 100);
            const nextUnread = trackArticles.find((a) => !readSet.has(a.id)) || trackArticles[0];

            return (
              <section
                key={track.id}
                className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-[var(--accent-secondary)]">
                      {track.audienceBadge[locale] || track.audienceBadge.en}
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                      {track.title[locale] || track.title.en}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {track.subtitle[locale] || track.subtitle.en}
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-wrap items-center gap-2">
                    {remaining === 0 ? (
                      <button
                        type="button"
                        onClick={() => setCertTrack(track)}
                        className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-emerald-800"
                      >
                        <Award className="w-4 h-4" />
                        <span>{uiExtra.issueCertBtn}</span>
                      </button>
                    ) : (
                      nextUnread && (
                        <button
                          type="button"
                          onClick={() => openArticle(nextUnread, 'tracks')}
                          className="px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95"
                        >
                          <span>
                            {doneCount > 0 ? uiExtra.continueTrackBtn : uiExtra.startTrackBtn}
                          </span>
                          <DirArrow className="w-3.5 h-3.5" />
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[var(--text-muted)]">
                    <span>
                      {remaining === 0
                        ? uiExtra.trackCompletedBanner
                        : uiExtra.remainingToCert(remaining)}
                    </span>
                    <span>
                      {formatDigits(doneCount, isAr)} / {formatDigits(trackArticles.length, isAr)} ({formatDigits(pct, isAr)}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Track reading list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {trackArticles.map((art, idx) => {
                    const isRead = readSet.has(art.id);
                    return (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => openArticle(art, 'tracks')}
                        className="text-start px-3.5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] flex items-center justify-between gap-2 cursor-pointer transition-colors"
                      >
                        <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] break-words leading-snug">
                          {formatDigits(idx + 1, isAr)}. {art.title[locale] || art.title.en}
                        </span>
                        {isRead ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <DirArrow className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <YaqeenCertificateModal track={certTrack} onClose={() => setCertTrack(null)} />
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1 — REORGANIZED YAQEEN GATEWAY HUB (CLEAN BUTTONS + CLEAR GUIDES + TESTS AT BOTTOM)
  // =========================================================================
  const totalUnifiedQuestions = (atlasQuestions.length || 100) + totalCount;

  const knowledgeGateways: Array<{
    id: string;
    title: string;
    desc: string;
    meta: string;
    icon: React.ReactNode;
    onClick: () => void;
  }> = [
    {
      id: 'questions-bank',
      title: isAr
        ? `١. بنك الأسئلة والشبهات الموحّد (${formatDigits(totalUnifiedQuestions, true)} سؤالاً)`
        : `1. Unified Doubts & Answers Bank (${totalUnifiedQuestions} Q&As)`,
      desc: isAr
        ? 'كل الأسئلة والشبهات مجموعة في مكان واحد: ١٠٠ سؤال وجواب محرّر في ٩ محاور بـ ٩ لغات + ٢٢ بطاقة جواب حاسم قابلة للطباعة والتنزيل (PNG / PDF).'
        : 'All questions unified in one place: 100 curated Q&As across 9 pillars in 9 languages plus 22 exportable PNG/PDF decisive answer cards.',
      meta: isAr
        ? `${formatDigits(atlasCategories.length, true)} محاور + ${formatDigits(totalCount, true)} بطاقة`
        : `${atlasCategories.length} Pillars + ${totalCount} Cards`,
      icon: <Layers className="w-5 h-5" />,
      onClick: () => openSection('questions-bank'),
    },
    {
      id: 'encyclopedias',
      title: isAr
        ? '٢. الموسوعات والكتب الأزهرية الحية'
        : '2. Live Al-Azhar Encyclopedias & Books',
      desc: isAr
        ? 'ادخل هنا لتجد أمهات موسوعات الرد على الشبهات والفكر والتراث والفتاوى (بيان الإسلام، الشيخ الشعراوي، الإمام الطنطاوي، الغزالي، عمارة، هبّنكة، د. رشدي، المكتبة التراثية، وإتقان) بقارئ كتاب كامل.'
        : 'Browse complete refutation encyclopedias and Al-Azhar scholarly books (Bayan, Al-Shaarawi, Tantawi, Al-Ghazali, Emara, Rushdy, classical library, and Itqan) with a full reader.',
      meta: isAr
        ? `${formatDigits(AZHAR_ENCYCLOPEDIAS.length, true)} موسوعة وكتاباً`
        : `${AZHAR_ENCYCLOPEDIAS.length} Encyclopedias`,
      icon: <Library className="w-5 h-5" />,
      onClick: () => openAtlas({ page: 'encyclopedias' }, 'hub'),
    },
    {
      id: 'foundational-book',
      title: isAr
        ? '٣. موسوعة براهين الزاهد التأصيلية (٧ فصول)'
        : '3. Al-Zahid Foundational Proofs Book (7 Chapters)',
      desc: isAr
        ? 'مؤلَّف تأصيلي مرتّب يجمع فصول نشأة الكون ووجود الله، آدم وبناء الكعبة، عيسى ومريم، حفظ القرآن والسنة، متشابهات الآيات، الآيات الكونية، ومقاصد الشريعة — كلها معاً ككتاب واحد بلا تشتيت.'
        : 'A cohesive 7-chapter foundational book uniting cosmic origins, Prophet Adam & Kaaba, Jesus & Mary, Quran & Sunnah preservation, Mutashabihat, cosmic verses, and Shariah ethics.',
      meta: isAr
        ? `${formatDigits(YAQEEN_CHAPTERS.length, true)} فصول · ${formatDigits(totalCount, true)} دراسة`
        : `${YAQEEN_CHAPTERS.length} Chapters · ${totalCount} Studies`,
      icon: <BookOpen className="w-5 h-5" />,
      onClick: () => openSection('foundational-book'),
    },
    {
      id: 'academy',
      title: isAr
        ? '٤. أكاديمية المناظرات المرئية والحلقات'
        : '4. Visual Debates & Episodes Academy',
      desc: isAr
        ? 'مسرح عرض مدمج يجمع مناظرات وحلقات كبار العلماء (شيخ الأزهر، الشعراوي، أحمد ديدات، النابلسي، عبد الله رشدي، هيثم طلعت وغيرهم) مع التفريغ النصي والأفكار الرئيسية.'
        : 'Integrated theater of major scholar debates and youth episodes with full transcripts, key takeaways, and direct source links.',
      meta: isAr
        ? `${formatDigits(VISUAL_DEBATE_EPISODES.length, true)} حلقة ومناظرة`
        : `${VISUAL_DEBATE_EPISODES.length} Episodes`,
      icon: <PlayCircle className="w-5 h-5" />,
      onClick: () => openAtlas({ page: 'academy' }, 'hub'),
    },
    {
      id: 'calm-dialogue',
      title: isAr
        ? '٥. دليل الحوار الهادئ وقواعد الرد بالحكمة'
        : '5. Calm Dialogue & Wise Refutation Guide',
      desc: isAr
        ? 'خطوات عملية واضحة لإدارة الحوار الهادئ مع من يطرح شبهة في جلسة أو نقاش، وكيف تفكّك المغالطة وتثبت الدليل بلطف وعلم.'
        : 'Practical step-by-step guides for responding calmly and wisely when doubts arise in conversation, dismantling fallacies with clarity.',
      meta: isAr ? 'أدلة حوار عملية' : 'Practical Guides',
      icon: <ShieldCheck className="w-5 h-5" />,
      onClick: () => openAtlas({ page: 'immunity', immunityTab: 'dialogue' }, 'hub'),
    },
    {
      id: 'methodology',
      title: isAr
        ? '٦. المنهجية، خريطة اليقين، المعجم وحالات الشباب'
        : '6. Methodology, Certainty Path, Glossary & Youth Cases',
      desc: isAr
        ? 'خارطة التدرّج إلى اليقين خطوة بخطوة، المعجم المصطلحي الأزهري، وقضايا وتجارب واقعية من حياة الشباب مع التشخيص والعلاج.'
        : 'Step-by-step Certainty Path, Al-Azhar scholarly glossary, and real-world youth case studies with diagnostic clarity.',
      meta: isAr ? 'خريطة + معجم + حالات' : 'Path + Glossary + Cases',
      icon: <Compass className="w-5 h-5" />,
      onClick: () => openAtlas({ page: 'methodology' }, 'hub'),
    },
    {
      id: 'bookmarks',
      title: isAr
        ? '٧. حقيبة الدارس والمحفوظات (أوفلاين HTML / PDF)'
        : '7. Offline Study Bag & Saved Q&As (HTML / PDF)',
      desc: isAr
        ? 'احفظ الأسئلة التي تهمك أو صدّر محوراً كاملاً في كتيّب HTML مستقل أو ملف PDF للطباعة والمراجعة بدون إنترنت.'
        : 'Save important Q&As or export a full pillar into an offline HTML study booklet or printable PDF.',
      meta: isAr ? 'تصدير HTML / PDF' : 'Offline HTML / PDF',
      icon: <Briefcase className="w-5 h-5" />,
      onClick: () => openAtlas({ page: 'bookmarks' }, 'hub'),
    },
  ];

  const evaluationAndTracksCards: Array<{
    id: string;
    title: string;
    desc: string;
    meta: string;
    icon: React.ReactNode;
    onClick: () => void;
  }> = [
    {
      id: 'staged-quiz',
      title: isAr
        ? `١. اختبارات ترسيخ اليقين المتدرّجة (${formatDigits(YAQEEN_QUIZ_STAGES.length, true)} مراحل · ${formatDigits(ALL_STAGED_YAQEEN_QUIZ.length, true)} سؤالاً)`
        : `1. Progressive Certainty Quiz (${YAQEEN_QUIZ_STAGES.length} Stages · ${ALL_STAGED_YAQEEN_QUIZ.length} Qs)`,
      desc: isAr
        ? 'تدرّج في قياس فهمك عبر ٤ مراحل متصاعدة (التمهيدي ← المتوسط ← المتقدم ← الإتقاني) مع التفسير العلمي الفوري، وحفظ أعلى نتيجة لكل مرحلة.'
        : 'Test and deepen your certainty across 4 progressive levels (Foundation → Intermediate → Advanced → Mastery) with instant explanations and saved best scores.',
      meta: isAr
        ? `${formatDigits(YAQEEN_QUIZ_STAGES.length, true)} مراحل · ${formatDigits(ALL_STAGED_YAQEEN_QUIZ.length, true)} سؤالاً`
        : `${YAQEEN_QUIZ_STAGES.length} Stages · ${ALL_STAGED_YAQEEN_QUIZ.length} Qs`,
      icon: <Lightbulb className="w-5 h-5" />,
      onClick: () => openSection('yaqeen-quiz'),
    },
    {
      id: 'tracks',
      title: isAr
        ? `٢. مسارات اليقين وشهادات الإتمام المعتمدة (${formatDigits(YAQEEN_GUIDED_TRACKS.length, true)} مسارات)`
        : `2. Certified Guided Tracks & HD Certificates (${YAQEEN_GUIDED_TRACKS.length} Tracks)`,
      desc: isAr
        ? 'مسارات قراءة موجّهة ومتدرّجة للشباب والدارسين — أكمل محطات كل مسار لتحصل على شهادة إتمام عالية الدقة باسمك.'
        : 'Guided study tracks for youth and students—complete each track’s readings to earn an HD completion certificate in your name.',
      meta: isAr
        ? `${formatDigits(YAQEEN_GUIDED_TRACKS.length, true)} مسارات بشهادة`
        : `${YAQEEN_GUIDED_TRACKS.length} Certified Tracks`,
      icon: <GraduationCap className="w-5 h-5" />,
      onClick: () => openSection('tracks'),
    },
  ];

  return (
    <div ref={topRef} className="space-y-7">
      <ContinueReadingBanner sectionId="yaqeen" />

      <PageBriefTipCard
        pageKey="yaqeen_constitution_tip_v4"
        titleAr="بوابة اليقين والبراهين للرد على الشبهات"
        titleEn="Certainty, Proofs & Answering Doubts Gateway"
        bodyAr="كل بوابة هنا تفتح في صفحتها المستقلة بوضوح وترتيب: ابدأ ببنك الأسئلة الموحّد (١٢٢ سؤالاً وبطاقة)، أو الموسوعات الأزهرية، أو كتاب براهين الزاهد، أو المناظرات المرئية — وفي أسفل الصفحة تجد الاختبارات المتدرّجة (٤ مراحل) ومسارات الشهادات."
        bodyEn="Each gateway below opens on its own clean page: explore the unified 122 Q&A bank, live Al-Azhar encyclopedias, Al-Zahid’s 7-chapter proofs book, or visual debates—and find the 4-stage mastery quiz and certified tracks at the bottom."
      />

      {/* UNIFIED COMPACT SEARCH, STATS & ASK RAFIQI BAR */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'ابحث في ١٢٢ سؤالاً ودليلاً (الإلحاد، القدر، الوسواس، الفتور، التثليث، الميراث، حفظ القرآن)...'
                  : 'Search 122 vetted Q&As & proofs (atheism, Qadar, waswas, miracles, Quran, ethics)...'
              }
              className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)]"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('zahed:open-rafiqi', {
                    detail: {
                      prompt:
                        searchQuery.trim() ||
                        (isAr
                          ? 'أريد سؤالك عن شبهة أو دليل في اليقين والبراهين'
                          : 'I have a question in Certainty & Answering Doubts'),
                    },
                  })
                )
              }
              className="px-3.5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-95 transition-opacity"
            >
              <MessageCircleHeart className="w-3.5 h-3.5" />
              <span>{isAr ? 'اسأل رفيقي' : 'Ask Rafiqi'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                savedOnly
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold-soft)] text-[var(--text-primary)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              <span>
                {uiExtra.savedOnlyLabel} ({formatDigits(bookmarkedIds.length, isAr)})
              </span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <span className="font-semibold">
            {isAr
              ? `${formatDigits(totalUnifiedQuestions, true)} سؤالاً وبطاقة · ${formatDigits(AZHAR_ENCYCLOPEDIAS.length, true)} موسوعة أزهرية · ${formatDigits(YAQEEN_CHAPTERS.length, true)} فصول تأصيلية · ${formatDigits(VISUAL_DEBATE_EPISODES.length, true)} حلقة مرئية · ${formatDigits(YAQEEN_QUIZ_STAGES.length, true)} مراحل اختبار`
              : `${totalUnifiedQuestions} Q&As & Cards · ${AZHAR_ENCYCLOPEDIAS.length} Azhar Libraries · ${YAQEEN_CHAPTERS.length} Foundational Chapters · ${VISUAL_DEBATE_EPISODES.length} Episodes · ${YAQEEN_QUIZ_STAGES.length} Quiz Stages`}
          </span>
          <div className="flex items-center gap-2">
            <span className="font-semibold">
              {uiExtra.progressLabel}: {formatDigits(readPercent, isAr)}%
            </span>
            <div className="w-24 sm:w-36 h-1.5 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${readPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* UNIFIED INSTANT SEARCH RESULTS (BOTH 100 ATLAS Q&As + 22 DOSSIER PROOFS) */}
      {(searchQuery.trim() || savedOnly) && (
        <section className="space-y-4">
          {filteredAtlasQuestions.length === 0 && filteredHubArticles.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-center text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'لا توجد نتائج مطابقة لبحثك حالياً — جرّب كلمات مثل: التوحيد، القدر، الوسواس، الفتور، التثليث، المعجزات، حفظ القرآن.'
                : 'No matching proofs found—try terms like: Tawheed, Qadar, waswas, trinity, miracles, Quran preservation.'}
            </div>
          ) : (
            <>
              {filteredAtlasQuestions.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold text-[var(--accent-secondary)] px-1">
                    {isAr
                      ? `نتائج الأسئلة المحرّرة (${formatDigits(filteredAtlasQuestions.length, true)})`
                      : `Curated Q&A Matches (${filteredAtlasQuestions.length})`}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredAtlasQuestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          openAtlas(
                            {
                              page: 'axis',
                              axisId: item.category_id,
                              questionId: item.id,
                            },
                            'questions-bank'
                          )
                        }
                        className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 space-y-1.5 cursor-pointer transition-colors"
                      >
                        <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                          {item.category}
                        </div>
                        <h4 className="font-editorial text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                          {item.question_title}
                        </h4>
                        <p className="text-xs text-[var(--text-secondary)] break-words leading-snug">
                          {item.tldr_summary}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredHubArticles.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold text-[var(--accent-secondary)] px-1">
                    {isAr
                      ? `ملفات البراهين والبطاقات الحاسمة (${formatDigits(filteredHubArticles.length, true)})`
                      : `Proof Dossiers & Cards (${filteredHubArticles.length})`}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredHubArticles.map((article) => (
                      <button
                        key={article.id}
                        type="button"
                        onClick={() => openArticle(article, 'hub')}
                        className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 space-y-1.5 cursor-pointer transition-colors"
                      >
                        <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                          {article.quranRef[locale] || article.quranRef.en}
                        </div>
                        <h4 className="font-editorial text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                          {article.title[locale] || article.title.en}
                        </h4>
                        <p className="text-xs text-[var(--text-secondary)] break-words leading-snug">
                          {article.question[locale] || article.question.en}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* PART I — CLEAN GATEWAY BUTTONS FOR ALL YAQEEN KNOWLEDGE SECTIONS */}
      <section className="space-y-4">
        <div className="space-y-1 border-b border-[var(--border-hairline)] pb-3">
          <p className="text-xs font-bold text-[var(--accent-secondary)]">
            {isAr
              ? 'أولاً · بوابات المعرفة والمكتبة (كل قسم يفتح في صفحته المستقلة)'
              : 'Part I · Knowledge & Library Gateways (Each Opens Standalone)'}
          </p>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {isAr
              ? 'اختر البوابة التي تريد تصفّحها'
              : 'Choose a Gateway to Explore'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {knowledgeGateways.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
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

                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--accent-secondary)]">
                <span>{ui.openSection}</span>
                <DirArrow className="w-4 h-4 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* PART II (AT THE VERY BOTTOM) — STAGED MASTERY QUIZ & CERTIFIED TRACKS */}
      <section className="space-y-4 pt-2">
        <div className="space-y-1 border-b border-[var(--border-hairline)] pb-3">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {isAr
              ? 'ثانياً · التقييم وترسيخ اليقين والشهادات المعتمدة'
              : 'Part II · Staged Evaluation & Certified Tracks'}
          </p>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {isAr
              ? 'اختبر يقينك عبر ٤ مراحل واحصل على شهادة الإتمام'
              : 'Test Your Certainty Across 4 Stages & Earn Your Certificate'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {evaluationAndTracksCards.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              className="group text-start rounded-3xl border border-emerald-700/35 bg-emerald-950/[0.03] dark:bg-emerald-900/20 hover:border-[var(--zahed-gold)] p-5 sm:p-6 flex flex-col justify-between gap-4 cursor-pointer transition-colors shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-800 text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    {item.meta}
                  </span>
                </div>

                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <span>{ui.openSection}</span>
                <DirArrow className="w-4 h-4 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <YaqeenCertificateModal track={certTrack} onClose={() => setCertTrack(null)} />
    </div>
  );
};
