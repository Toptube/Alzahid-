import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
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
  Palette,
  ShieldCheck,
  Star,
  Tv,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import type { AppLocale } from '../../i18n/languages';
import { WORKSPACE_LOCALES } from '../../i18n/workspaceLocales';
import {
  PROPHET_STORIES,
  type BudsAgeGroup,
  type ProphetStoryItem,
} from '../../data/budsProphetStories';
import { getLocalizedProphetStory } from '../../data/budsProphetStoriesI18n';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { KidsProphetVideosPanel } from './KidsProphetVideosPanel';
import { YallaNalabArcade, loadKidsArcadeState } from './YallaNalabArcade';

const BUDS_PROGRESS_KEY = 'zahed_buds_stars_v1';

const BUDS_TAB_LABELS: Record<
  AppLocale,
  {
    play: string;
    videos: string;
    stories: string;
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
    play: 'يلا نلعب',
    videos: 'فيديوهات الأنبياء',
    stories: 'قصص مقروءة',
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
    play: "Let's Play",
    videos: 'Prophet Videos',
    stories: 'Read Stories',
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
    play: '¡A jugar!',
    videos: 'Videos de Profetas',
    stories: 'Leer Historias',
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
    play: 'Jouons !',
    videos: 'Vidéos Prophètes',
    stories: 'Histoires',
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
    play: 'Spelen!',
    videos: 'Profetenvideo’s',
    stories: 'Verhalen',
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
    play: 'Spielen!',
    videos: 'Propheten-Videos',
    stories: 'Geschichten',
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
    play: 'Oynayalım!',
    videos: 'Peygamber Videoları',
    stories: 'Hikayeler',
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
    play: 'Ayo Bermain!',
    videos: 'Video Nabi',
    stories: 'Cerita Baca',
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
    play: 'Giochiamo!',
    videos: 'Video Profeti',
    stories: 'Storie',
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

function loadBudsProgress(): BudsProgress {
  try {
    const raw = localStorage.getItem(BUDS_PROGRESS_KEY);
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

interface AlZahidBudsWorkspaceProps {
  initialTab?: 'play' | 'videos' | 'stories';
}

export const AlZahidBudsWorkspace: React.FC<AlZahidBudsWorkspaceProps> = ({ initialTab }) => {
  const { lang, locale, navigate } = useApp();
  const { profile, user } = useAuth();
  const isAr = lang === 'ar';
  const copy = WORKSPACE_LOCALES[locale].buds;
  const tabLabels = BUDS_TAB_LABELS[locale] || BUDS_TAB_LABELS.en;

  const [activeTab, setActiveTab] = useState<'play' | 'videos' | 'stories'>(initialTab || 'play');
  const [arcadeStars, setArcadeStars] = useState<number>(() => loadKidsArcadeState('').stars);
  const [ageFilter, setAgeFilter] = useState<BudsAgeGroup>('all');
  // null = Story Catalog Grid; string = Full-Page Focused Story Reader View!
  const [readingStoryId, setReadingStoryId] = useState<string | null>(null);
  const [progress, setProgress] = useState<BudsProgress>(() => loadBudsProgress());
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showParentTip, setShowParentTip] = useState<boolean>(false);
  const [showParentsCorner, setShowParentsCorner] = useState<boolean>(false);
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

  const totalStars = progress.stars + arcadeStars;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  useEffect(() => {
    try {
      localStorage.setItem(BUDS_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const visibleStories = useMemo(() => {
    if (ageFilter === 'all') return PROPHET_STORIES;
    return PROPHET_STORIES.filter((s) => s.ageGroup === ageFilter);
  }, [ageFilter]);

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

  const childName =
    (profile?.displayName || user?.displayName || '').split(/\s+/)[0] ||
    (isAr ? 'بطل الزاهد' : 'Al-Zahid Star');

  const handleDesignCertificate = (story: ProphetStoryItem) => {
    const loc = getLocalizedProphetStory(story, locale);
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'شهادة تشجيع — براعم الزاهد' : 'Al-Zahid Buds Achievement',
        mainText: isAr
          ? `أحسنت يا ${childName}! أتممت قراءة قصة «${loc.title}» وتعلّمت: ${loc.moral}`
          : `Well done, ${childName}! Completed "${loc.title}" — ${loc.moral}`,
        source: isAr
          ? `رصيد النجوم: ${totalStars} نجمة · ${loc.quranRef}`
          : `Stars Earned: ${totalStars} · ${loc.quranRef}`,
        isQuranText: false,
      },
      navigate
    );
  };

  const AGE_IDS: BudsAgeGroup[] = ['all', '4-7', '7-10', '10-13'];

  return (
    <section
      ref={readerTopRef}
      className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden"
    >
      {/* Compact Inviting Header */}
      <div className="px-3.5 py-2.5 sm:px-5 sm:py-3 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-editorial text-base sm:text-lg font-bold leading-snug">
              {copy.title}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="min-h-[34px] px-2.5 rounded-lg bg-white/10 border border-[var(--zahed-gold)]/50 text-[11px] font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{copy.starsLabel(totalStars)}</span>
            </div>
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

        {/* Main 3-Tab Section Switcher */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('play');
              setReadingStoryId(null);
            }}
            className={`min-h-[42px] min-w-0 px-2 py-2 rounded-xl text-[11px] sm:text-sm font-bold text-center leading-tight transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
              activeTab === 'play'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] shadow-sm'
                : 'bg-white/12 text-white/90 hover:bg-white/20'
            }`}
          >
            <Gamepad2 className="w-4 h-4 shrink-0 hidden sm:inline" />
            <span>{tabLabels.play}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('videos');
              setReadingStoryId(null);
            }}
            className={`min-h-[42px] min-w-0 px-2 py-2 rounded-xl text-[11px] sm:text-sm font-bold text-center leading-tight transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
              activeTab === 'videos'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] shadow-sm'
                : 'bg-white/12 text-white/90 hover:bg-white/20'
            }`}
          >
            <Film className="w-4 h-4 shrink-0 hidden sm:inline" />
            <span>{tabLabels.videos}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('stories');
              setReadingStoryId(null);
            }}
            className={`min-h-[42px] min-w-0 px-2 py-2 rounded-xl text-[11px] sm:text-sm font-bold text-center leading-tight transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
              activeTab === 'stories'
                ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] shadow-sm'
                : 'bg-white/12 text-white/90 hover:bg-white/20'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0 hidden sm:inline" />
            <span>{tabLabels.stories}</span>
          </button>
        </div>

        {/* Age Group Filter (shown only on Story Catalog view) */}
        {activeTab === 'stories' && !activeStory && (
          <div className="flex flex-wrap gap-1.5">
            {AGE_IDS.map((ageId) => {
              const active = ageFilter === ageId;
              return (
                <button
                  key={ageId}
                  type="button"
                  onClick={() => setAgeFilter(ageId)}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {copy.ages[ageId]}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {activeTab === 'play' ? (
          <YallaNalabArcade onStarsChange={setArcadeStars} />
        ) : activeTab === 'videos' ? (
          <KidsProphetVideosPanel
            onEarnStars={(delta) =>
              setProgress((prev) => ({
                ...prev,
                stars: prev.stars + delta,
              }))
            }
          />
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
                          onClick={() => handleDesignCertificate(activeStory)}
                          className="w-full sm:w-auto min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity"
                        >
                          <Palette className="w-4 h-4 shrink-0" />
                          <span>{copy.certificateBtn}</span>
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
                      {tabLabels.agePrefix} {story.ageGroup} · {story.readMinutes} {tabLabels.minSuffix}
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
    </section>
  );
};
