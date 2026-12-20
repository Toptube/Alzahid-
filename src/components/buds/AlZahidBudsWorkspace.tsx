import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Film,
  Gamepad2,
  GitBranch,
  HeartHandshake,
  Home,
  Lock,
  MoonStar,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
  Tv,
  Unlock,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { WORKSPACE_LOCALES } from '../../i18n/workspaceLocales';
import {
  PROPHET_STORIES,
  type ProphetStoryItem,
} from '../../data/budsProphetStories';
import { getLocalizedProphetStory } from '../../data/budsProphetStoriesI18n';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { stopOfflineSpeech } from '../../lib/offlineSpeechService';
import { stopStoryAmbience } from '../../lib/storyAmbienceEngine';
import { ALZAHID_BUDS_HERO_URL } from '../../data/budsBedtimeTalesData';
import { KidsBedtimeTalesPanel } from './KidsBedtimeTalesPanel';
import { KidsDeenAcademyPanel, type BudsAcademySectionId } from './KidsDeenAcademyPanel';
import { KidsProphetVideosPanel } from './KidsProphetVideosPanel';
import { KidsQuranCinemaPanel } from './KidsQuranCinemaPanel';
import { KidsQuranIllustratedPanel } from './KidsQuranIllustratedPanel';
import { KidsIllustratedAdhkarPanel } from './KidsIllustratedAdhkarPanel';
import { YallaNalabArcade, loadKidsArcadeState } from './YallaNalabArcade';
import { BudsHeroCertificateModal } from './BudsHeroCertificateModal';
import { HeroCertificatesAlbumModal } from './HeroCertificatesAlbumModal';
import { ChildProfileSwitcherBar } from './ChildProfileSwitcherBar';
import { BedtimeReminderSettingsCard } from './BedtimeReminderSettingsCard';
import { ParentsQuickFamilyCard } from './ParentsQuickFamilyCard';
import { scopedBudsKey, useBudsChildProfiles } from '../../lib/budsProfileService';
import {
  BEDTIME_REMINDER_UPDATED_EVENT,
  dismissBedtimeReminderForToday,
  formatBedtimeTime,
  isBedtimeReminderDueNow,
  loadBedtimeReminderSettings,
  type BedtimeReminderSettings,
} from '../../lib/budsBedtimeReminderService';
import {
  loadParentLockState,
  subscribeParentLock,
  type ParentLockState,
} from '../../lib/parentLockService';
import { ParentPinLockModal } from './ParentPinLockModal';

const BUDS_PROGRESS_KEY = 'zahed_buds_stars_v1';

const BUDS_TAB_LABELS: Record<
  AppLocale,
  {
    grandpaStories: string;
    play: string;
    academy: string;
    bedtime: string;
    quranStories: string;
    quranCinema: string;
    videos: string;
    stories: string;
    kidsAdhkar: string;
    backToStories: string;
    home: string;
    prevStory: string;
    nextStory: string;
    completedLabel: string;
    tryAgainLabel: string;
    agePrefix: string;
    minSuffix: string;
    parentsBtn: string;
    parentsTitle: string;
    parentsSubtitle: string;
    parentsStoriesDone: string;
    parentsVideosDone: string;
    parentsPrivacyNote: string;
    parentsManageTree: string;
  }
> = {
  ar: {
    grandpaStories: 'حواديت جدو حسام',
    play: 'يلا نلعب',
    academy: 'قواعد ديني',
    bedtime: 'عالم الحكايات',
    quranStories: 'قصص القرآن المصوّرة',
    quranCinema: 'حلقات الزمن الجميل',
    videos: 'حلقات قصص الأنبياء',
    stories: 'قصص الأنبياء',
    kidsAdhkar: 'أذكار الصغار المصوّرة',
    backToStories: 'رجوع لقائمة القصص',
    home: 'الرئيسية',
    prevStory: 'القصة السابقة',
    nextStory: 'القصة التالية',
    completedLabel: 'أتممت القصة بنجاح ✓',
    tryAgainLabel: 'محاولة جميلة! جرّب إجابة أخرى يا بطل.',
    agePrefix: 'الفئة:',
    minSuffix: 'دقائق',
    parentsBtn: 'للوالدين',
    parentsTitle: 'ركن متابعة الوالدين',
    parentsSubtitle:
      'تابع تقدّم طفلك في القصص والألعاب وحلقات الأنبياء، وتحكّم في الأقسام المسموحة له بكل أمان.',
    parentsStoriesDone: 'قصص مكتملة',
    parentsVideosDone: 'حلقات الأنبياء',
    parentsPrivacyNote: 'بيئة آمنة بالكامل: بلا إعلانات، بلا محادثات مع غرباء، وبلا أي تتبع.',
    parentsManageTree: 'إدارة صلاحيات الطفل من شجرة العائلة',
  },
  en: {
    grandpaStories: 'Grandpa Hussam’s Tales',
    play: "Let's Play",
    academy: 'Faith & Missions',
    bedtime: 'World of Tales',
    quranStories: 'Illustrated Quran',
    quranCinema: 'Ramadan Classics',
    videos: 'Prophet Story Episodes',
    stories: 'Prophet Stories',
    kidsAdhkar: 'Kids Illustrated Adhkar',
    backToStories: 'Back to Stories',
    home: 'Home',
    prevStory: 'Previous Story',
    nextStory: 'Next Story',
    completedLabel: 'Story Completed ✓',
    tryAgainLabel: 'Nice try! Pick another answer, hero.',
    agePrefix: 'Ages',
    minSuffix: 'min',
    parentsBtn: 'Parents',
    parentsTitle: 'Parent Oversight & Progress',
    parentsSubtitle:
      'Follow your child’s stories, games, and Prophet episodes, and customize allowed sections safely.',
    parentsStoriesDone: 'Stories Done',
    parentsVideosDone: 'Episodes Watched',
    parentsPrivacyNote: '100% safe space: zero ads, zero stranger chat, zero tracking.',
    parentsManageTree: 'Manage Child Permissions in Family Tree',
  },
  es: {
    grandpaStories: 'Cuentos del Abuelo',
    play: '¡A jugar!',
    academy: 'Fe y Misiones',
    bedtime: 'Mundo Cuentos',
    quranStories: 'Corán Ilustrado',
    quranCinema: 'Clásicos Ramadán',
    videos: 'Episodios Profetas',
    stories: 'Historias Profetas',
    kidsAdhkar: 'Adhkar Ilustrados',
    backToStories: 'Volver a las historias',
    home: 'Inicio',
    prevStory: 'Historia anterior',
    nextStory: 'Siguiente historia',
    completedLabel: 'Historia completada ✓',
    tryAgainLabel: '¡Buen intento! Elige otra respuesta, campeón.',
    agePrefix: 'Edad',
    minSuffix: 'min',
    parentsBtn: 'Padres',
    parentsTitle: 'Seguimiento para Padres',
    parentsSubtitle:
      'Sigue los avances de tu hijo en historias, juegos y episodios de los Profetas, y gestiona las secciones permitidas con seguridad.',
    parentsStoriesDone: 'Historias leídas',
    parentsVideosDone: 'Episodios vistos',
    parentsPrivacyNote: 'Espacio 100 % seguro: sin anuncios, sin chats con desconocidos y sin rastreo.',
    parentsManageTree: 'Gestionar permisos en el Árbol Familiar',
  },
  fr: {
    grandpaStories: 'Contes de Papy Hussam',
    play: 'Jouons !',
    academy: 'Foi & Missions',
    bedtime: 'Monde Contes',
    quranStories: 'Coran Illustré',
    quranCinema: 'Classiques Ramadan',
    videos: 'Épisodes Prophètes',
    stories: 'Histoires Prophètes',
    kidsAdhkar: 'Invocations Illustrées',
    backToStories: 'Retour aux histoires',
    home: 'Accueil',
    prevStory: 'Histoire précédente',
    nextStory: 'Histoire suivante',
    completedLabel: 'Histoire terminée ✓',
    tryAgainLabel: 'Bel essai ! Choisis une autre réponse.',
    agePrefix: 'Âge',
    minSuffix: 'min',
    parentsBtn: 'Parents',
    parentsTitle: 'Espace Suivi des Parents',
    parentsSubtitle:
      'Suivez les progrès de votre enfant et gérez les sections autorisées en toute sécurité.',
    parentsStoriesDone: 'Histoires lues',
    parentsVideosDone: 'Épisodes vus',
    parentsPrivacyNote: 'Espace 100 % sûr : sans publicité, sans chat avec des inconnus.',
    parentsManageTree: 'Gérer les accès dans l’Arbre Familial',
  },
  nl: {
    grandpaStories: 'Opa Hussams Verhalen',
    play: 'Spelen!',
    academy: 'Geloof & Missies',
    bedtime: 'Verhalenwereld',
    quranStories: 'Koran Prentenboek',
    quranCinema: 'Ramadan Klassiekers',
    videos: 'Profeten-series',
    stories: 'Profetenverhalen',
    kidsAdhkar: 'Smeekbeden voor Kinderen',
    backToStories: 'Terug naar verhalen',
    home: 'Start',
    prevStory: 'Vorig verhaal',
    nextStory: 'Volgend verhaal',
    completedLabel: 'Verhaal voltooid ✓',
    tryAgainLabel: 'Goede poging! Probeer een ander antwoord.',
    agePrefix: 'Leeftijd',
    minSuffix: 'min',
    parentsBtn: 'Ouders',
    parentsTitle: 'Ouderoverzicht & Begeleiding',
    parentsSubtitle:
      'Volg de voortgang van je kind en stel toegestane onderdelen veilig in.',
    parentsStoriesDone: 'Verhalen klaar',
    parentsVideosDone: 'Afleveringen',
    parentsPrivacyNote: '100% veilig: geen advertenties, geen chat met onbekenden.',
    parentsManageTree: 'Beheer toegang in Stamboom',
  },
  de: {
    grandpaStories: 'Opa Hussams Märchen',
    play: 'Spielen!',
    academy: 'Glaube & Missionen',
    bedtime: 'Geschichtenwelt',
    quranStories: 'Koran-Bilderbuch',
    quranCinema: 'Ramadan-Klassiker',
    videos: 'Propheten-Folgen',
    stories: 'Propheten-Geschichten',
    kidsAdhkar: 'Kinder-Adhkar',
    backToStories: 'Zurück zu Geschichten',
    home: 'Startseite',
    prevStory: 'Vorherige Geschichte',
    nextStory: 'Nächste Geschichte',
    completedLabel: 'Geschichte abgeschlossen ✓',
    tryAgainLabel: 'Schöner Versuch! Probiere eine andere Antwort.',
    agePrefix: 'Alter',
    minSuffix: 'Min',
    parentsBtn: 'Eltern',
    parentsTitle: 'Elternbereich & Fortschritt',
    parentsSubtitle:
      'Verfolge den Lernfortschritt deines Kindes und passe freigegebene Bereiche sicher an.',
    parentsStoriesDone: 'Geschichten',
    parentsVideosDone: 'Folgen gesehen',
    parentsPrivacyNote: '100 % sicher: keine Werbung, kein Fremd-Chat, kein Tracking.',
    parentsManageTree: 'Freigaben im Stammbaum verwalten',
  },
  tr: {
    grandpaStories: 'Husam Dede Hikayeleri',
    play: 'Oynayalım!',
    academy: 'Dinim ve Görevler',
    bedtime: 'Masal Dünyası',
    quranStories: 'Resimli Kur’an',
    quranCinema: 'Ramazan Klasikleri',
    videos: 'Peygamber Bölümleri',
    stories: 'Peygamber Kıssaları',
    kidsAdhkar: 'Resimli Çocuk Zikirleri',
    backToStories: 'Hikayelere Dön',
    home: 'Ana Sayfa',
    prevStory: 'Önceki Hikaye',
    nextStory: 'Sonraki Hikaye',
    completedLabel: 'Hikaye Tamamlandı ✓',
    tryAgainLabel: 'Güzel deneme! Başka bir cevap seç.',
    agePrefix: 'Yaş',
    minSuffix: 'dk',
    parentsBtn: 'Ebeveyn',
    parentsTitle: 'Anne-Baba Takip Köşesi',
    parentsSubtitle:
      'Çocuğunuzun hikayelerini ve izlediği bölümleri takip edin, izin verilen bölümleri yönetin.',
    parentsStoriesDone: 'Tamamlanan Hikaye',
    parentsVideosDone: 'İzlenen Bölüm',
    parentsPrivacyNote: '%100 güvenli ortam: reklamsız, yabancılarla sohbet yok.',
    parentsManageTree: 'Aile Ağacından İzinleri Yönet',
  },
  id: {
    grandpaStories: 'Kisah Kakek Hussam',
    play: 'Ayo Bermain!',
    academy: 'Dasar Iman & Misi',
    bedtime: 'Dunia Kisah',
    quranStories: 'Kisah Bergambar',
    quranCinema: 'Klasik Ramadan',
    videos: 'Episode Kisah Nabi',
    stories: 'Kisah Para Nabi',
    kidsAdhkar: 'Zikir Bergambar Anak',
    backToStories: 'Kembali ke Cerita',
    home: 'Beranda',
    prevStory: 'Cerita Sebelumnya',
    nextStory: 'Cerita Berikutnya',
    completedLabel: 'Cerita Selesai ✓',
    tryAgainLabel: 'Usaha bagus! Coba jawaban lain ya.',
    agePrefix: 'Usia',
    minSuffix: 'mnt',
    parentsBtn: 'Orang Tua',
    parentsTitle: 'Pantauan Orang Tua',
    parentsSubtitle:
      'Pantau kemajuan cerita dan video anak Anda, serta atur bagian yang diizinkan.',
    parentsStoriesDone: 'Cerita Selesai',
    parentsVideosDone: 'Episode Ditonton',
    parentsPrivacyNote: '100% aman: tanpa iklan, tanpa obrolan dengan orang asing.',
    parentsManageTree: 'Atur Izin Anak di Pohon Keluarga',
  },
  it: {
    grandpaStories: 'Storie di Nonno Hussam',
    play: 'Giochiamo!',
    academy: 'Fede e Missioni',
    bedtime: 'Mondo Fiabe',
    quranStories: 'Corano Illustrato',
    quranCinema: 'Classici Ramadan',
    videos: 'Episodi Profeti',
    stories: 'Storie dei Profeti',
    kidsAdhkar: 'Adhkar Illustrati',
    backToStories: 'Torna alle Storie',
    home: 'Home',
    prevStory: 'Storia Precedente',
    nextStory: 'Storia Successiva',
    completedLabel: 'Storia Completata ✓',
    tryAgainLabel: 'Bel tentativo! Prova un’altra risposta.',
    agePrefix: 'Età',
    minSuffix: 'min',
    parentsBtn: 'Genitori',
    parentsTitle: 'Area Genitori e Progressi',
    parentsSubtitle:
      'Segui i progressi di tuo figlio e gestisci in sicurezza le sezioni consentite.',
    parentsStoriesDone: 'Storie lette',
    parentsVideosDone: 'Episodi visti',
    parentsPrivacyNote: 'Spazio 100% sicuro: niente pubblicità, nessuna chat con estranei.',
    parentsManageTree: 'Gestisci permessi nell’Albero Familiare',
  },
};

interface BudsProgress {
  completedStoryIds: string[];
  stars: number;
}

function loadBudsProgress(childId?: string | null): BudsProgress {
  try {
    const raw =
      localStorage.getItem(scopedBudsKey(BUDS_PROGRESS_KEY, childId)) ||
      (!childId ? localStorage.getItem(BUDS_PROGRESS_KEY) : null);
    if (!raw) return { completedStoryIds: [], stars: 0 };
    const parsed = JSON.parse(raw) as Partial<BudsProgress>;
    return {
      completedStoryIds: Array.isArray(parsed.completedStoryIds) ? parsed.completedStoryIds : [],
      stars: Number(parsed.stars || 0),
    };
  } catch {
    return { completedStoryIds: [], stars: 0 };
  }
}

export type BudsTabId =
  | 'grandpa-stories'
  | 'play'
  | 'academy'
  | 'bedtime'
  | 'quran-stories'
  | 'quran-cinema'
  | 'videos'
  | 'stories'
  | 'kids-adhkar';

function parseAcademySection(branchId?: string): BudsAcademySectionId {
  if (branchId === 'academy:missions') return 'missions';
  if (branchId === 'academy:manners') return 'manners';
  return 'foundations';
}

interface AlZahidBudsWorkspaceProps {
  initialTab?: BudsTabId;
  initialBranchId?: string;
}

export const AlZahidBudsWorkspace: React.FC<AlZahidBudsWorkspaceProps> = ({
  initialTab,
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = WORKSPACE_LOCALES[locale].buds;
  const tabLabels = BUDS_TAB_LABELS[locale] || BUDS_TAB_LABELS.en;
  const { activeChild, activeChildId } = useBudsChildProfiles();

  const [activeTab, setActiveTab] = useState<BudsTabId | null>(() => {
    if (initialBranchId?.startsWith('grandpa-stories')) return 'bedtime';
    if (initialBranchId === 'yalla-nalab') return 'play';
    if (initialBranchId?.startsWith('academy')) return 'academy';
    if (initialBranchId?.startsWith('bedtime')) return 'bedtime';
    if (initialBranchId?.startsWith('quran-stories')) return 'quran-stories';
    if (initialBranchId === 'kids-adhkar') return 'kids-adhkar';
    if (initialBranchId?.startsWith('quran-cinema') || initialBranchId === 'videos') {
      return 'quran-cinema';
    }
    if (initialBranchId === 'stories' || initialBranchId === 'buds-stories') return 'stories';
    if (initialTab === 'videos') return 'quran-cinema';
    if (initialTab === 'grandpa-stories') return 'bedtime';
    return initialTab || null;
  });
  const [classicsSubTab, setClassicsSubTab] = useState<'ramadan' | 'prophets'>(() =>
    initialBranchId === 'videos' || initialTab === 'videos' ? 'prophets' : 'ramadan'
  );
  const [academySection, setAcademySection] = useState<BudsAcademySectionId>(() =>
    parseAcademySection(initialBranchId)
  );
  const [bedtimeTaleId, setBedtimeTaleId] = useState<string | null>(() => {
    if (initialBranchId?.startsWith('bedtime:')) {
      return initialBranchId.slice('bedtime:'.length);
    }
    if (initialBranchId?.startsWith('grandpa-stories:')) {
      return initialBranchId.slice('grandpa-stories:'.length);
    }
    return null;
  });
  const [illustratedStoryId, setIllustratedStoryId] = useState<string | null>(() =>
    initialBranchId?.startsWith('quran-stories:')
      ? initialBranchId.slice('quran-stories:'.length)
      : null
  );
  const [cinemaEpisodeId, setCinemaEpisodeId] = useState<string | null>(() =>
    initialBranchId?.startsWith('quran-cinema:')
      ? initialBranchId.slice('quran-cinema:'.length)
      : null
  );
  const [arcadeStars, setArcadeStars] = useState<number>(
    () => loadKidsArcadeState(activeChildId || '').stars
  );
  // null = Story Catalog Grid; string = Full-Page Focused Story Reader View!
  const [readingStoryId, setReadingStoryId] = useState<string | null>(null);
  const [progress, setProgress] = useState<BudsProgress>(() => loadBudsProgress(activeChildId));
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showParentTip, setShowParentTip] = useState<boolean>(false);
  const [showParentsCorner, setShowParentsCorner] = useState<boolean>(
    () => initialBranchId === 'buds-guardian'
  );
  const [albumOpen, setAlbumOpen] = useState<boolean>(false);
  const [reminderSettings, setReminderSettings] = useState<BedtimeReminderSettings>(() =>
    loadBedtimeReminderSettings()
  );
  const [bedtimeDue, setBedtimeDue] = useState<boolean>(() =>
    isBedtimeReminderDueNow(loadBedtimeReminderSettings())
  );
  const [watchedVideosCount] = useState<number>(() => {
    try {
      const raw = localStorage.getItem('zahed_kids_watched_videos_v1');
      if (!raw) return 0;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  });
  const readerTopRef = useRef<HTMLDivElement | null>(null);
  const hydratedChildRef = useRef<string | null>(activeChildId);

  const totalStars = progress.stars + arcadeStars;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (initialBranchId === 'buds-guardian') {
      setShowParentsCorner(true);
      setActiveTab(null);
      return;
    }
    if (initialBranchId?.startsWith('grandpa-stories')) {
      setActiveTab('bedtime');
      setBedtimeTaleId(
        initialBranchId.startsWith('grandpa-stories:')
          ? initialBranchId.slice('grandpa-stories:'.length)
          : null
      );
      return;
    }
    if (initialBranchId === 'yalla-nalab') {
      setActiveTab('play');
      return;
    }
    if (initialBranchId?.startsWith('academy')) {
      setActiveTab('academy');
      setAcademySection(parseAcademySection(initialBranchId));
      return;
    }
    if (initialBranchId?.startsWith('bedtime')) {
      setActiveTab('bedtime');
      setBedtimeTaleId(
        initialBranchId.startsWith('bedtime:') ? initialBranchId.slice('bedtime:'.length) : null
      );
      return;
    }
    if (initialBranchId?.startsWith('quran-stories')) {
      setActiveTab('quran-stories');
      setIllustratedStoryId(
        initialBranchId.startsWith('quran-stories:')
          ? initialBranchId.slice('quran-stories:'.length)
          : null
      );
      return;
    }
    if (initialBranchId?.startsWith('quran-cinema')) {
      setActiveTab('quran-cinema');
      setClassicsSubTab('ramadan');
      setCinemaEpisodeId(
        initialBranchId.startsWith('quran-cinema:')
          ? initialBranchId.slice('quran-cinema:'.length)
          : null
      );
      return;
    }
    if (initialBranchId === 'videos') {
      setActiveTab('quran-cinema');
      setClassicsSubTab('prophets');
      return;
    }
    if (initialBranchId === 'kids-adhkar') {
      setActiveTab('kids-adhkar');
      return;
    }
    if (initialBranchId === 'stories' || initialBranchId === 'buds-stories') {
      setActiveTab('stories');
      return;
    }
    if (initialTab) {
      if (initialTab === 'videos') {
        setActiveTab('quran-cinema');
        setClassicsSubTab('prophets');
      } else if (initialTab === 'grandpa-stories') {
        setActiveTab('bedtime');
      } else {
        setActiveTab(initialTab);
      }
    }
  }, [initialTab, initialBranchId]);

  useEffect(() => {
    hydratedChildRef.current = activeChildId;
    setProgress(loadBudsProgress(activeChildId));
    setArcadeStars(loadKidsArcadeState(activeChildId || '').stars);
  }, [activeChildId]);

  useEffect(() => {
    if (hydratedChildRef.current !== activeChildId) return;
    try {
      localStorage.setItem(
        scopedBudsKey(BUDS_PROGRESS_KEY, activeChildId),
        JSON.stringify(progress)
      );
    } catch {
      // ignore
    }
  }, [progress, activeChildId]);

  useEffect(() => {
    stopOfflineSpeech();
    stopStoryAmbience();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:stop-page-audio'));
    }
  }, [activeTab]);

  useEffect(() => {
    return () => {
      stopOfflineSpeech();
      stopStoryAmbience();
    };
  }, []);

  useEffect(() => {
    const syncReminder = () => {
      const next = loadBedtimeReminderSettings();
      setReminderSettings(next);
      setBedtimeDue(isBedtimeReminderDueNow(next));
    };
    syncReminder();
    const timer = window.setInterval(syncReminder, 60_000);
    window.addEventListener(BEDTIME_REMINDER_UPDATED_EVENT, syncReminder);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener(BEDTIME_REMINDER_UPDATED_EVENT, syncReminder);
    };
  }, []);

  const [parentLock, setParentLock] = useState<ParentLockState>(() => loadParentLockState());
  const [parentLockModalMode, setParentLockModalMode] = useState<'setup-or-lock' | 'unlock' | null>(null);

  useEffect(() => {
    return subscribeParentLock(setParentLock);
  }, []);

  const visibleStories = PROPHET_STORIES;

  const activeStoryIdx = useMemo(
    () => (readingStoryId ? visibleStories.findIndex((s) => s.id === readingStoryId) : -1),
    [visibleStories, readingStoryId]
  );

  const activeStory: ProphetStoryItem | null =
    activeStoryIdx >= 0 ? visibleStories[activeStoryIdx] : null;

  const openStoryFullPage = (story: ProphetStoryItem) => {
    setReadingStoryId(story.id);
    setShowParentTip(false);
    requestAnimationFrame(() => {
      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleAnswerQuiz = (storyId: string, qIdx: number, optIdx: number, correctIdx: number) => {
    const key = `${storyId}:${qIdx}`;
    setAnswers((prev) => ({ ...prev, [key]: optIdx }));
    if (optIdx === correctIdx) {
      if (loadWorshipPrefs().soundEnabled) {
        playCompletionChime();
      }
      const story = PROPHET_STORIES.find((s) => s.id === storyId);
      if (story) {
        const allCorrect = story.quiz.every((q, idx) =>
          idx === qIdx ? optIdx === q.correctIndex : answers[`${storyId}:${idx}`] === q.correctIndex
        );
        if (allCorrect && !progress.completedStoryIds.includes(storyId)) {
          setProgress((prev) => ({
            completedStoryIds: [...prev.completedStoryIds, storyId],
            stars: prev.stars + 3,
          }));
        }
      }
    }
  };

  const [certModalState, setCertModalState] = useState<{
    open: boolean;
    mode: 'quick' | 'designer';
    storyTitle: string;
    storyMoral?: string;
  }>({ open: false, mode: 'quick', storyTitle: '' });

  const openSectionStandalone = (tab: BudsTabId) => {
    setActiveTab(tab);
    setReadingStoryId(null);
    setShowParentsCorner(false);
    requestAnimationFrame(() => {
      readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const activeSectionTitle = useMemo(() => {
    if (!activeTab) return copy.title;
    if (activeTab === 'bedtime' || activeTab === 'grandpa-stories') return tabLabels.bedtime;
    if (activeTab === 'quran-stories') return tabLabels.quranStories;
    if (activeTab === 'stories') return tabLabels.stories;
    if (activeTab === 'quran-cinema' || activeTab === 'videos') return tabLabels.quranCinema;
    if (activeTab === 'academy') return tabLabels.academy;
    if (activeTab === 'kids-adhkar') return tabLabels.kidsAdhkar;
    if (activeTab === 'play') return tabLabels.play;
    return copy.title;
  }, [activeTab, copy.title, tabLabels]);

  const hubSections: Array<{
    id: BudsTabId;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    accentClass: string;
  }> = [
    {
      id: 'bedtime',
      title: tabLabels.bedtime,
      subtitle: isAr
        ? 'حواديت جدّو حسام المصوّرة وحكايات قبل النوم بالصوت والصور'
        : "Grandpa Hussam's illustrated stories & bedtime tales",
      icon: <MoonStar className="w-6 h-6" />,
      accentClass: 'from-[#1B4A37] to-[#133A2C]',
    },
    {
      id: 'quran-stories',
      title: tabLabels.quranStories,
      subtitle: isAr
        ? 'قصص مصوّرة ممتعة من آيات القرآن الكريم'
        : 'Illustrated stories inspired by the Holy Quran',
      icon: <Star className="w-6 h-6" />,
      accentClass: 'from-[#2D5A27] to-[#1D3E1A]',
    },
    {
      id: 'stories',
      title: tabLabels.stories,
      subtitle: isAr
        ? 'حكايات الأنبياء المبسّطة مع أسئلة ونجوم تشجيعية'
        : 'Gentle stories of the Prophets with fun quizzes',
      icon: <BookOpen className="w-6 h-6" />,
      accentClass: 'from-[#1F4E46] to-[#143530]',
    },
    {
      id: 'quran-cinema',
      title: tabLabels.quranCinema,
      subtitle: isAr
        ? 'كلاسيكيات رمضان وحلقات قصص الأنبياء الآمنة'
        : 'Safe classic Ramadan & Prophet story episodes',
      icon: <Tv className="w-6 h-6" />,
      accentClass: 'from-[#284E36] to-[#173322]',
    },
    {
      id: 'academy',
      title: tabLabels.academy,
      subtitle: isAr
        ? 'أركان الإسلام والإيمان والوضوء والآداب الجميلة'
        : 'Pillars of Islam, wudu steps & noble manners',
      icon: <Award className="w-6 h-6" />,
      accentClass: 'from-[#2A5330] to-[#1A3820]',
    },
    {
      id: 'kids-adhkar',
      title: tabLabels.kidsAdhkar,
      subtitle: isAr
        ? 'بطاقات مصوّرة بصوت هادئ لأذكار النوم والاستيقاظ والأكل والخروج'
        : 'Illustrated cards with calm audio for daily kids remembrances',
      icon: <Sparkles className="w-6 h-6" />,
      accentClass: 'from-[#1F5140] to-[#133529]',
    },
    {
      id: 'play',
      title: tabLabels.play,
      subtitle: isAr
        ? 'ألعاب ممتعة وتحديات ذكاء لكسب النجوم والأوسمة'
        : 'Playful quizzes and mini-games to collect stars',
      icon: <Gamepad2 className="w-6 h-6" />,
      accentClass: 'from-[#1B493B] to-[#102F26]',
    },
  ];

  const handleOpenProphetCertificate = (story: ProphetStoryItem, mode: 'quick' | 'designer') => {
    const loc = getLocalizedProphetStory(story, locale);
    setCertModalState({
      open: true,
      mode,
      storyTitle: loc.title,
      storyMoral: loc.moral,
    });
  };

  return (
    <section
      ref={readerTopRef}
      className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden"
    >
      {/* Welcoming Al-Zahid Buds Banner — ONLY on Buds Hub Home (hidden when inside any standalone section!) */}
      {activeTab === null && (
        <div className="w-full bg-gradient-to-b from-[#17362a] via-[#1b3f30] to-[var(--zahed-petrol)] border-b border-[var(--accent-gold-line)] px-3 pt-3 sm:px-5 sm:pt-4">
          <div className="max-w-3xl mx-auto rounded-t-2xl overflow-hidden shadow-md border-x border-t border-[var(--zahed-gold)]/45 bg-[#132d23]">
            <img
              src={ALZAHID_BUDS_HERO_URL}
              alt={isAr ? 'براعم الزاهد — عالم الحكايات والقيم والاكتشاف' : 'Al-Zahid Buds — World of Stories, Values & Discovery'}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[340px] object-contain block mx-auto"
            />
          </div>
        </div>
      )}

      {/* Compact Inviting Top Bar (Shows Back-to-Buds-Hub button when inside a standalone section) */}
      <div className="px-3.5 py-2.5 sm:px-5 sm:py-3 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {activeTab !== null && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab(null);
                  setReadingStoryId(null);
                  requestAnimationFrame(() => {
                    readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  });
                }}
                className="min-h-[34px] px-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-[11px] sm:text-xs font-extrabold text-white inline-flex items-center gap-1 cursor-pointer shrink-0 transition-colors"
              >
                <PrevIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'براعم الزاهد' : 'Buds Home'}</span>
              </button>
            )}
            <h2 className="font-editorial text-base sm:text-lg font-bold leading-snug truncate">
              {activeSectionTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="min-h-[34px] px-2.5 rounded-lg bg-white/10 border border-[var(--zahed-gold)]/50 text-[11px] font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{copy.starsLabel(totalStars)}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                setParentLockModalMode(parentLock.locked ? 'unlock' : 'setup-or-lock')
              }
              title={
                isAr
                  ? parentLock.locked
                    ? 'قفل الوالدين مُفعّل — اضغط لفك القفل برقمك السري'
                    : 'تفعيل قفل الوالدين (٤ أرقام) لإبقاء الطفل داخل براعم الزاهد فقط'
                  : parentLock.locked
                    ? 'Parent Lock active — tap to unlock with PIN'
                    : 'Enable 4-digit Parent Lock to keep child inside Al-Zahid Buds'
              }
              className={`min-h-[34px] px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                parentLock.locked
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] border-[var(--zahed-gold)]'
                  : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
              }`}
            >
              {parentLock.locked ? (
                <Lock className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Unlock className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>
                {isAr
                  ? parentLock.locked
                    ? 'مقفول للطفل'
                    : 'قفل الوالدين'
                  : parentLock.locked
                    ? 'Locked'
                    : 'Parent Lock'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShowParentsCorner((v) => !v)}
              aria-expanded={showParentsCorner}
              className={`min-h-[34px] px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                showParentsCorner
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] border-[var(--zahed-gold)]'
                  : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{tabLabels.parentsBtn}</span>
            </button>
          </div>
        </div>

        {/* Redesigned Clean Parental Oversight Panel */}
        {showParentsCorner && (
          <div className="rounded-2xl bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--accent-gold)] p-4 sm:p-5 space-y-4 shadow-md">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] flex items-center gap-2">
                  <HeartHandshake className="w-5 h-5 shrink-0" />
                  <span>{tabLabels.parentsTitle}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {tabLabels.parentsSubtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-center">
                <div className="text-lg font-bold text-amber-600 dark:text-amber-300 tabular-nums">
                  {totalStars} ★
                </div>
                <div className="text-[11px] font-semibold text-[var(--text-muted)] mt-0.5">
                  {copy.starsLabel(totalStars).replace(String(totalStars), '').trim() || '★'}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-center">
                <div className="text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {progress.completedStoryIds.length}/{PROPHET_STORIES.length}
                </div>
                <div className="text-[11px] font-semibold text-[var(--text-muted)] mt-0.5">
                  {tabLabels.parentsStoriesDone}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-center">
                <div className="text-lg font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {watchedVideosCount}/23
                </div>
                <div className="text-[11px] font-semibold text-[var(--text-muted)] mt-0.5 inline-flex items-center justify-center gap-1">
                  <Tv className="w-3 h-3 shrink-0" />
                  <span>{tabLabels.parentsVideosDone}</span>
                </div>
              </div>
            </div>

            {/* Quick Family & Children Registration synced directly to Family Tree */}
            <ParentsQuickFamilyCard />

            {/* Gentle Evening Bedtime Story Reminder Settings */}
            <BedtimeReminderSettingsCard />

            <div className="rounded-xl border border-emerald-600/30 bg-emerald-500/5 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{tabLabels.parentsPrivacyNote}</span>
            </div>

            <button
              type="button"
              onClick={() => navigate({ view: 'account', tab: 'family' })}
              className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <GitBranch className="w-4 h-4 shrink-0" />
              <span>{tabLabels.parentsManageTree}</span>
            </button>
          </div>
        )}
      </div>

      <div className="p-2.5 sm:p-5 space-y-4">
        {/* Multi-Child Quick Switcher + Hero Certificates Album Bar */}
        <ChildProfileSwitcherBar
          onOpenAlbum={() => setAlbumOpen(true)}
          onOpenParentsSetup={() => setShowParentsCorner(true)}
        />

        {/* Peaceful Evening Bedtime Story Reminder Banner */}
        {bedtimeDue && activeTab !== 'bedtime' && activeTab !== 'grandpa-stories' && (
          <div className="rounded-2xl border border-[#C9A24B]/60 bg-[#0F2C23] text-[#FAF4E6] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-[#C9A24B]/20 text-[#F2D58B] flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className="font-editorial text-sm sm:text-base font-extrabold text-[#F5DFAA]">
                  {isAr
                    ? `حان وقت حدوتة قبل النوم (${formatBedtimeTime(reminderSettings.hour, reminderSettings.minute, true)})`
                    : `Bedtime Story Time (${formatBedtimeTime(reminderSettings.hour, reminderSettings.minute, false)})`}
                </div>
                <p className="text-xs text-white/80">
                  {isAr
                    ? activeChild
                      ? `هيا يا ${activeChild.name} نسمع حدوتة جميلة مع جدّو قبل النوم`
                      : 'هيا نسمع حدوتة هادئة مع جدّو حسام بالوضع الليلي الدافئ'
                    : 'Time for a peaceful story together in warm bedtime lighting'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openSectionStandalone('bedtime')}
                className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-[#C9A24B] text-[#0D211B] text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer hover:opacity-95"
              >
                <MoonStar className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'افتح الحدوتة الآن' : 'Open Bedtime Story'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  dismissBedtimeReminderForToday();
                  setBedtimeDue(false);
                }}
                aria-label={isAr ? 'تأجيل للغد' : 'Dismiss for tonight'}
                className="min-h-[36px] w-9 rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === null ? (
          /* BUDS HUB HOME: Clear Inviting Standalone Section Cards (Tapping opens full standalone section at top!) */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {hubSections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => openSectionStandalone(sec.id)}
                className="group text-start rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/85 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] p-4 sm:p-5 flex items-start gap-3.5 transition-all cursor-pointer shadow-xs hover:shadow-md"
              >
                <span
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${sec.accentClass} text-[#F2D58B] border border-[#C9A24B]/45 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                >
                  {sec.icon}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-editorial text-base sm:text-lg font-extrabold text-[var(--text-primary)] leading-snug">
                      {sec.title}
                    </h3>
                    <NextIcon className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 opacity-70 group-hover:opacity-100" />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {sec.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : activeTab === 'play' ? (
          <YallaNalabArcade onStarsChange={setArcadeStars} />
        ) : activeTab === 'academy' ? (
          <KidsDeenAcademyPanel
            initialSection={academySection}
            onEarnStars={(delta) =>
              setProgress((prev) => ({
                ...prev,
                stars: prev.stars + delta,
              }))
            }
            onOpenAdabQuiz={() =>
              navigate({
                view: 'encyclopedia',
                slug: 'tazkiyah',
                branchId: 'prophetic-adab:quiz',
              })
            }
          />
        ) : activeTab === 'kids-adhkar' ? (
          <KidsIllustratedAdhkarPanel
            onEarnStars={(delta) =>
              setProgress((prev) => ({
                ...prev,
                stars: prev.stars + delta,
              }))
            }
          />
        ) : activeTab === 'bedtime' || activeTab === 'grandpa-stories' ? (
          <KidsBedtimeTalesPanel
            initialTaleId={bedtimeTaleId}
            onEarnStars={(delta) =>
              setProgress((prev) => ({
                ...prev,
                stars: prev.stars + delta,
              }))
            }
          />
        ) : activeTab === 'quran-stories' ? (
          <KidsQuranIllustratedPanel
            initialStoryId={illustratedStoryId}
            onEarnStars={(delta) =>
              setProgress((prev) => ({
                ...prev,
                stars: prev.stars + delta,
              }))
            }
            onOpenCinemaEpisode={(episodeId) => {
              setCinemaEpisodeId(episodeId);
              setActiveTab('quran-cinema');
              requestAnimationFrame(() => {
                readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
            }}
          />
        ) : activeTab === 'quran-cinema' || activeTab === 'videos' ? (
          <div className="space-y-4">
            {/* Clean 2-Option Inner Switcher inside حلقات الزمن الجميل */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setClassicsSubTab('ramadan')}
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  classicsSubTab === 'ramadan'
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-sm'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:border-[var(--accent-gold)]'
                }`}
              >
                <Tv className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'كلاسيكيات رمضان' : tabLabels.quranCinema}</span>
              </button>
              <button
                type="button"
                onClick={() => setClassicsSubTab('prophets')}
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  classicsSubTab === 'prophets'
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-sm'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:border-[var(--accent-gold)]'
                }`}
              >
                <Film className="w-4 h-4 shrink-0" />
                <span>{tabLabels.videos}</span>
              </button>
            </div>

            {classicsSubTab === 'prophets' ? (
              <KidsProphetVideosPanel
                onEarnStars={(delta) =>
                  setProgress((prev) => ({
                    ...prev,
                    stars: prev.stars + delta,
                  }))
                }
              />
            ) : (
              <KidsQuranCinemaPanel
                initialEpisodeId={cinemaEpisodeId || undefined}
                onEarnStars={(delta) =>
                  setProgress((prev) => ({
                    ...prev,
                    stars: prev.stars + delta,
                  }))
                }
                onOpenIllustratedStory={(storyId) => {
                  setIllustratedStoryId(storyId);
                  setActiveTab('quran-stories');
                  requestAnimationFrame(() => {
                    readerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  });
                }}
              />
            )}
          </div>
        ) : activeStory ? (
          /* FULL-PAGE FOCUSED STORY READER VIEW (Opens immediately when any story card is tapped!) */
          (() => {
            const loc = getLocalizedProphetStory(activeStory, locale);
            const isStoryCompleted = progress.completedStoryIds.includes(activeStory.id);
            const prevStory = activeStoryIdx > 0 ? visibleStories[activeStoryIdx - 1] : null;
            const nextStory =
              activeStoryIdx < visibleStories.length - 1 ? visibleStories[activeStoryIdx + 1] : null;

            return (
              <div className="space-y-4 animate-fadeIn">
                {/* Top Back / Home / Story Counter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setReadingStoryId(null)}
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <PrevIcon className="w-4 h-4 shrink-0" />
                      <span>{tabLabels.backToStories}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate({ view: 'home' })}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
                    >
                      <Home className="w-3.5 h-3.5 shrink-0" />
                      <span>{tabLabels.home}</span>
                    </button>
                  </div>

                  <span className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                    {activeStoryIdx + 1} / {visibleStories.length}
                  </span>
                </div>

                {/* Illustrated Storybook Reading Article */}
                <article className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 overflow-hidden">
                  <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[var(--zahed-petrol)]/20 overflow-hidden">
                    <img
                      src={activeStory.image}
                      alt={isAr ? activeStory.imageAltAr : activeStory.imageAltEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--zahed-midnight)]/90 via-[var(--zahed-midnight)]/25 to-transparent flex items-end p-5 sm:p-6">
                      <div className="space-y-1 text-white max-w-2xl">
                        <div className="text-xs font-bold text-[var(--zahed-gold)]">
                          {loc.quranRef}
                        </div>
                        <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
                          {loc.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/85">{loc.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-5">
                    <div className="space-y-3.5 text-base sm:text-lg text-[var(--text-primary)] leading-[2]">
                      {loc.paragraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>

                    {/* Golden Moral Takeaway & Kid Appreciation Certificate Card (Clean Vertical Stack — Zero Mobile Overlap!) */}
                    <div className="rounded-2xl border-2 border-[var(--zahed-gold)]/55 bg-[var(--zahed-gold)]/10 p-4 sm:p-5 flex flex-col gap-3.5">
                      <div className="space-y-1.5">
                        <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 shrink-0" />
                          <span>{copy.moralTitle}</span>
                        </div>
                        <p className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] leading-relaxed">
                          {loc.moral}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[var(--zahed-gold)]/25 flex flex-wrap items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenProphetCertificate(activeStory, 'quick')}
                          className="flex-1 sm:flex-initial min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity"
                        >
                          <Award className="w-4 h-4 shrink-0" />
                          <span>{isAr ? 'شهادة البطل' : 'Hero Certificate'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenProphetCertificate(activeStory, 'designer')}
                          className="flex-1 sm:flex-initial min-h-[42px] px-4 py-2 rounded-xl border border-[var(--zahed-gold)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[var(--zahed-gold)]/12 transition-colors"
                        >
                          <Palette className="w-4 h-4 shrink-0 text-[#9A6F1C] dark:text-[#F0CB75]" />
                          <span>{isAr ? 'تخصيص وتصميم الشهادة' : 'Customize Certificate'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Interactive 2-Question Mini Quiz */}
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                          <Award className="w-5 h-5 text-[var(--zahed-gold)]" />
                          <span>{copy.quizTitle} (+3 ★)</span>
                        </div>
                        {isStoryCompleted && (
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{tabLabels.completedLabel}</span>
                          </span>
                        )}
                      </div>

                      <div className="space-y-4">
                        {loc.quiz.map((q, qIdx) => {
                          const chosen = answers[`${activeStory.id}:${qIdx}`];
                          const answered = chosen !== undefined;
                          const isCorrect = chosen === q.correctIndex;

                          return (
                            <div key={qIdx} className="space-y-2">
                              <p className="text-sm font-bold text-[var(--text-primary)]">
                                {qIdx + 1}. {q.question}
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                {q.options.map((opt, oIdx) => {
                                  const isPicked = chosen === oIdx;
                                  const isRightChoice = oIdx === q.correctIndex;
                                  let styleClass =
                                    'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]';
                                  if (answered && isPicked && isRightChoice) {
                                    styleClass = 'border-emerald-500 bg-emerald-600 text-white font-bold';
                                  } else if (answered && isPicked && !isRightChoice) {
                                    styleClass =
                                      'border-amber-500 bg-amber-500/15 text-[var(--text-primary)]';
                                  }
                                  return (
                                    <button
                                      key={oIdx}
                                      type="button"
                                      onClick={() =>
                                        handleAnswerQuiz(activeStory.id, qIdx, oIdx, q.correctIndex)
                                      }
                                      className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold text-start transition-colors cursor-pointer ${styleClass}`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                              {answered && (
                                <p
                                  className={`text-xs font-bold ${
                                    isCorrect
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-amber-600 dark:text-amber-400'
                                  }`}
                                >
                                  {isCorrect ? q.praise : tabLabels.tryAgainLabel}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Redesigned Dignified Parent Guidance Box */}
                    <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setShowParentTip((v) => !v)}
                        aria-expanded={showParentTip}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-start text-xs sm:text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] cursor-pointer hover:bg-[var(--bg-canvas)]/70 transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <HeartHandshake className="w-4 h-4 shrink-0" />
                          <span>{showParentTip ? copy.parentGuideHide : copy.parentGuideShow}</span>
                        </span>
                        {showParentTip ? (
                          <ChevronUp className="w-4 h-4 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 shrink-0" />
                        )}
                      </button>
                      {showParentTip && (
                        <div className="px-4 pb-4 pt-3 space-y-3 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/40">
                          <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                            {loc.parentTip}
                          </p>
                          <button
                            type="button"
                            onClick={() => navigate({ view: 'account', tab: 'family' })}
                            className="min-h-[36px] px-3.5 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
                          >
                            <GitBranch className="w-3.5 h-3.5" />
                            <span>{tabLabels.parentsManageTree}</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Previous / Next Story Navigation */}
                    <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        disabled={!prevStory}
                        onClick={() => prevStory && openStoryFullPage(prevStory)}
                        className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                      >
                        <PrevIcon className="w-4 h-4" />
                        <span>{tabLabels.prevStory}</span>
                      </button>

                      <button
                        type="button"
                        disabled={!nextStory}
                        onClick={() => nextStory && openStoryFullPage(nextStory)}
                        className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                      >
                        <span>{tabLabels.nextStory}</span>
                        <NextIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })()
        ) : (
          /* STORY CATALOG GRID (Tap any card to open Full-Page Story Reader View!) */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {visibleStories.map((story) => {
              const loc = getLocalizedProphetStory(story, locale);
              const completed = progress.completedStoryIds.includes(story.id);
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => openStoryFullPage(story)}
                  className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--zahed-gold)] hover:bg-[var(--bg-canvas)] overflow-hidden transition-colors cursor-pointer flex flex-col shadow-xs"
                >
                  <div className="relative aspect-[16/9] w-full bg-[var(--zahed-petrol)]/20 overflow-hidden">
                    <img
                      src={story.image}
                      alt={isAr ? story.imageAltAr : story.imageAltEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    {completed && (
                      <span className="absolute top-2 end-2 w-7 h-7 rounded-full bg-emerald-600 text-white inline-flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                      {story.readMinutes} {tabLabels.minSuffix}
                    </div>
                    <h3 className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                      {loc.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                      {loc.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <BudsHeroCertificateModal
        isOpen={certModalState.open}
        onClose={() => setCertModalState((prev) => ({ ...prev, open: false }))}
        storyTitle={certModalState.storyTitle}
        storyMoral={certModalState.storyMoral}
        defaultChildName={activeChild?.name}
        starsCount={totalStars}
        initialMode={certModalState.mode}
      />

      <HeroCertificatesAlbumModal
        isOpen={albumOpen}
        onClose={() => setAlbumOpen(false)}
        onCreateNew={() => {
          setAlbumOpen(false);
          setCertModalState({
            open: true,
            mode: 'designer',
            storyTitle: isAr ? 'بطل براعم الزاهد' : 'Al-Zahid Buds Hero',
            storyMoral: isAr ? 'نكبر بالعلم ونحلو بالأخلاق' : 'Growing in knowledge & noble character',
          });
        }}
      />

      {parentLockModalMode && (
        <ParentPinLockModal
          mode={parentLockModalMode}
          onClose={() => setParentLockModalMode(null)}
          onLocked={() => setParentLock(loadParentLockState())}
          onUnlocked={() => setParentLock(loadParentLockState())}
        />
      )}
    </section>
  );
};
