import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  HardDrive,
  Heart,
  Moon,
  Palette,
  Star,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { loadFavoriteAsmaIds } from '../../data/asmaUlHusnaData';
import { loadAdhkarOfflinePackStatus } from '../../lib/adhkarOfflineService';
import { loadDailyTasksState, getTodayKey } from '../../lib/dailyTasksService';
import {
  getTotalFastingDaysCount,
  loadFastingTrackerState,
} from '../../lib/fastingTrackerService';
import { loadHadithOfflineStats } from '../../lib/hadithOfflineService';
import { loadOfflineStats } from '../../lib/quranOfflineService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  getKidsLevelInfo,
  getTotalStageStars,
  KIDS_BADGES,
  KIDS_PROGRESS_EVENT,
  loadKidsGameProgress,
} from '../../lib/kidsGameProgressService';

interface AchievementsCopy {
  badge: string;
  title: string;
  subtitle: string;
  designCardBtn: string;
  khatmahLabel: string;
  khatmahUnit: (done: number) => string;
  tazkiyahLabel: string;
  tazkiyahUnit: (done: number) => string;
  adhkarLabel: string;
  adhkarUnit: (tasbih: number, dhikrDone: number, tasksDone: number, tasksTotal: number) => string;
  budsLabel: string;
  budsUnit: (stars: number, stories: number) => string;
  asmaLabel: string;
  asmaUnit: (count: number) => string;
  offlineLabel: string;
  offlineSummary: (surahs: number, hadithKeys: number, adhkarPackReady: boolean) => string;
  resumeBtn: string;
}

const ACHIEVEMENTS_COPY: Record<AppLocale, AchievementsCopy> = {
  ar: {
    badge: 'لوحة وردي وإنجازاتي الموحّدة',
    title: 'إنجازاتي اليومية ووردي',
    subtitle: 'متابعة حيّة لخطّة ختم القرآن، مسارات التزكية، الأذكار والسبحة، نجوم البراعم، وأسماء الله المحفوظة.',
    designCardBtn: 'صمّم بطاقة إنجازي اليوم',
    khatmahLabel: 'خطة ختم القرآن الكريم',
    khatmahUnit: (done) => `${done} من ٣٠ جزءاً مكتملة`,
    tazkiyahLabel: 'مسارات التزكية العملية',
    tazkiyahUnit: (done) => `${done} من ٣٥ يوماً تدريبياً`,
    adhkarLabel: 'وردي اليومي والسبحة والمهام',
    adhkarUnit: (tasbih, dhikrDone, tasksDone, tasksTotal) =>
      `${tasbih} تسبيحة · ${dhikrDone} ذكراً · ${tasksDone}/${tasksTotal} مهام`,
    budsLabel: 'براعم الزاهد (للأطفال)',
    budsUnit: (stars, stories) => `${stars} نجمة · ${stories} قصص مكتملة`,
    asmaLabel: 'أسماء الله الحسنى المحفوظة',
    asmaUnit: (count) => `${count} من ٩٩ اسماً للتدبّر`,
    offlineLabel: 'جاهزية العمل أوفلاين على جهازك',
    offlineSummary: (s, h, a) =>
      `المصحف: ${s} سورة · الحديث: ${h} قسم · الأذكار والمواسم: ${a ? 'محفوظة ✓' : 'غير محفوظة بعد'}`,
    resumeBtn: 'متابعة',
  },
  en: {
    badge: 'Unified Personal Worship Hub',
    title: 'My Daily Worship & Achievements',
    subtitle: 'Live overview of your Quran Khatmah, Tazkiyah tracks, daily Adhkar & Tasbih, Buds stars, and saved Names of Allah.',
    designCardBtn: 'Design My Progress Card',
    khatmahLabel: 'Quran Khatmah Plan',
    khatmahUnit: (done) => `${done} of 30 Juz completed`,
    tazkiyahLabel: 'Tazkiyah 7-Day Tracks',
    tazkiyahUnit: (done) => `${done} of 35 training days`,
    adhkarLabel: 'Daily Adhkar, Tasbih & Tasks',
    adhkarUnit: (tasbih, dhikrDone, tasksDone, tasksTotal) =>
      `${tasbih} Tasbih · ${dhikrDone} Adhkar · ${tasksDone}/${tasksTotal} tasks`,
    budsLabel: 'Al-Zahid Buds Stars',
    budsUnit: (stars, stories) => `${stars} stars · ${stories} stories finished`,
    asmaLabel: 'Saved 99 Names of Allah',
    asmaUnit: (count) => `${count} of 99 Names saved`,
    offlineLabel: 'Offline Readiness on This Device',
    offlineSummary: (s, h, a) =>
      `Quran: ${s} Surahs · Hadith: ${h} sections · Adhkar Pack: ${a ? 'Ready ✓' : 'Not saved yet'}`,
    resumeBtn: 'Resume',
  },
  es: {
    badge: 'Panel Personal de Adoración y Logros',
    title: 'Mis Logros Diarios y Wird',
    subtitle: 'Resumen en vivo de tu Khatmah del Corán, rutas de Tazkiyah, Adhkar, estrellas infantiles y Nombres de Allah.',
    designCardBtn: 'Diseñar tarjeta de progreso',
    khatmahLabel: 'Plan de Khatmah del Corán',
    khatmahUnit: (done) => `${done} de 30 Juz completados`,
    tazkiyahLabel: 'Rutas de Tazkiyah (7 días)',
    tazkiyahUnit: (done) => `${done} de 35 días completados`,
    adhkarLabel: 'Adhkar, Tasbih y Tareas diarias',
    adhkarUnit: (tasbih, dhikrDone, tasksDone, tasksTotal) =>
      `${tasbih} Tasbih · ${dhikrDone} Adhkar · ${tasksDone}/${tasksTotal} tareas`,
    budsLabel: 'Estrellas de Brotes Al-Zahid',
    budsUnit: (stars, stories) => `${stars} estrellas · ${stories} historias`,
    asmaLabel: '99 Nombres de Allah guardados',
    asmaUnit: (count) => `${count} de 99 Nombres guardados`,
    offlineLabel: 'Disponibilidad sin conexión en este dispositivo',
    offlineSummary: (s, h, a) =>
      `Corán: ${s} Suras · Hadiz: ${h} secciones · Adhkar: ${a ? 'Listo ✓' : 'Aún no guardado'}`,
    resumeBtn: 'Continuar',
  },
  fr: {
    badge: 'Tableau de Bord Spirituel Unifié',
    title: 'Mes Accomplissements & Wird Quotidien',
    subtitle: 'Suivi en direct de votre Khatma du Coran, parcours de Tazkiyah, Adhkar, étoiles des enfants et Noms d’Allah.',
    designCardBtn: 'Créer ma carte du jour',
    khatmahLabel: 'Plan de Khatma du Coran',
    khatmahUnit: (done) => `${done} sur 30 Juz complétés`,
    tazkiyahLabel: 'Parcours Tazkiyah (7 jours)',
    tazkiyahUnit: (done) => `${done} sur 35 jours complétés`,
    adhkarLabel: 'Adhkar, Tasbih & Tâches du jour',
    adhkarUnit: (tasbih, dhikrDone, tasksDone, tasksTotal) =>
      `${tasbih} Tasbih · ${dhikrDone} Adhkar · ${tasksDone}/${tasksTotal} tâches`,
    budsLabel: 'Étoiles des Enfants',
    budsUnit: (stars, stories) => `${stars} étoiles · ${stories} histoires`,
    asmaLabel: 'Noms d’Allah enregistrés',
    asmaUnit: (count) => `${count} sur 99 Noms enregistrés`,
    offlineLabel: 'Contenu Hors-Ligne sur cet appareil',
    offlineSummary: (s, h, a) =>
      `Coran : ${s} sourates · Hadith : ${h} chapitres · Adhkar : ${a ? 'Prêt ✓' : 'Non enregistré'}`,
    resumeBtn: 'Continuer',
  },
  nl: {
    badge: 'Persoonlijk Aanbiddingsoverzicht',
    title: 'Mijn Dagelijkse Prestaties & Wird',
    subtitle: 'Live overzicht van je Koran Khatma, Tazkiyah-trajecten, Adhkar, kindersterren en opgeslagen Namen van Allah.',
    designCardBtn: 'Ontwerp voortgangskaart',
    khatmahLabel: 'Koran Khatma Plan',
    khatmahUnit: (done) => `${done} van 30 Juz voltooid`,
    tazkiyahLabel: 'Tazkiyah 7-Daagse Trajecten',
    tazkiyahUnit: (done) => `${done} van 35 trainingsdagen`,
    adhkarLabel: 'Dagelijkse Adhkar, Tasbih & Taken',
    adhkarUnit: (tasbih, dhikrDone, tasksDone, tasksTotal) =>
      `${tasbih} Tasbih · ${dhikrDone} Adhkar · ${tasksDone}/${tasksTotal} taken`,
    budsLabel: 'Al-Zahid Kindersterren',
    budsUnit: (stars, stories) => `${stars} sterren · ${stories} verhalen`,
    asmaLabel: 'Opgeslagen Namen van Allah',
    asmaUnit: (count) => `${count} van 99 Namen opgeslagen`,
    offlineLabel: 'Offline Gereedheid op dit apparaat',
    offlineSummary: (s, h, a) =>
      `Koran: ${s} soera’s · Hadith: ${h} delen · Adhkar-pakket: ${a ? 'Gereed ✓' : 'Nog niet opgeslagen'}`,
    resumeBtn: 'Hervatten',
  },
  de: {
    badge: 'Persönliche Gottesdienst-Übersicht',
    title: 'Meine Täglichen Erfolge & Wird',
    subtitle: 'Live-Fortschritt für Koran-Khatma, Tazkiyah-Pfade, Adhkar & Tasbih, Kindersterne und gespeicherte Namen Allahs.',
    designCardBtn: 'Erfolgskarte gestalten',
    khatmahLabel: 'Koran-Khatma-Plan',
    khatmahUnit: (done) => `${done} von 30 Dschuz abgeschlossen`,
    tazkiyahLabel: 'Tazkiyah 7-Tage-Pfade',
    tazkiyahUnit: (done) => `${done} von 35 Tagen absolviert`,
    adhkarLabel: 'Adhkar, Tasbih & Tagesaufgaben',
    adhkarUnit: (tasbih, dhikrDone, tasksDone, tasksTotal) =>
      `${tasbih} Tasbih · ${dhikrDone} Adhkar · ${tasksDone}/${tasksTotal} Aufgaben`,
    budsLabel: 'Al-Zahid Kindersterne',
    budsUnit: (stars, stories) => `${stars} Sterne · ${stories} Geschichten`,
    asmaLabel: 'Gespeicherte Namen Allahs',
    asmaUnit: (count) => `${count} von 99 Namen gespeichert`,
    offlineLabel: 'Offline-Status auf diesem Gerät',
    offlineSummary: (s, h, a) =>
      `Koran: ${s} Suren · Hadith: ${h} Abschnitte · Adhkar-Paket: ${a ? 'Bereit ✓' : 'Noch nicht gespeichert'}`,
    resumeBtn: 'Fortsetzen',
  },
  tr: {
    badge: 'Günlük İbadet ve İlerleme Paneli',
    title: 'Günlük Başarılarım ve Virdim',
    subtitle: 'Kur’an hatim planın, tezkiye programların, günlük zikirlerin, çocuk yıldızları ve kaydettiğin Esmâü’l-Hüsnâ.',
    designCardBtn: 'Başarı Kartı Tasarla',
    khatmahLabel: 'Kur’an Hatim Planı',
    khatmahUnit: (done) => `30 cüzden ${done} cüz tamamlandı`,
    tazkiyahLabel: '7 Günlük Tezkiye Yolları',
    tazkiyahUnit: (done) => `35 günden ${done} gün tamamlandı`,
    adhkarLabel: 'Günlük Zikir, Tesbih ve Görevler',
    adhkarUnit: (tasbih, dhikrDone, tasksDone, tasksTotal) =>
      `${tasbih} tesbih · ${dhikrDone} zikir · ${tasksDone}/${tasksTotal} görev`,
    budsLabel: 'Çocuklar İçin Yıldızlar',
    budsUnit: (stars, stories) => `${stars} yıldız · ${stories} hikâye`,
    asmaLabel: 'Kayıtlı Esmâü’l-Hüsnâ',
    asmaUnit: (count) => `99 isimden ${count} tanesi kayıtlı`,
    offlineLabel: 'Cihazındaki Çevrimdışı Hazırlık',
    offlineSummary: (s, h, a) =>
      `Kur’an: ${s} sure · Hadis: ${h} bölüm · Zikir Paketi: ${a ? 'Hazır ✓' : 'Henüz kaydedilmedi'}`,
    resumeBtn: 'Devam Et',
  },
  id: {
    badge: 'Ringkasan Ibadah Terpadu',
    title: 'Pencapaian Harian & Wirid Saya',
    subtitle: 'Pantau langsung Khatam Al-Qur’an, jalur Tazkiyah, Dzikir & Tasbih harian, bintang anak, dan Asmaul Husna.',
    designCardBtn: 'Desain Kartu Capaian',
    khatmahLabel: 'Rencana Khatam Al-Qur’an',
    khatmahUnit: (done) => `${done} dari 30 Juz selesai`,
    tazkiyahLabel: 'Jalur Tazkiyah 7 Hari',
    tazkiyahUnit: (done) => `${done} dari 35 hari latihan`,
    adhkarLabel: 'Dzikir, Tasbih & Tugas Harian',
    adhkarUnit: (tasbih, dhikrDone, tasksDone, tasksTotal) =>
      `${tasbih} Tasbih · ${dhikrDone} Dzikir · ${tasksDone}/${tasksTotal} tugas`,
    budsLabel: 'Bintang Tunas Al-Zahid',
    budsUnit: (stars, stories) => `${stars} bintang · ${stories} kisah`,
    asmaLabel: 'Asmaul Husna Tersimpan',
    asmaUnit: (count) => `${count} dari 99 Nama tersimpan`,
    offlineLabel: 'Kesiapan Offline di Perangkat Ini',
    offlineSummary: (s, h, a) =>
      `Al-Qur’an: ${s} surah · Hadis: ${h} bab · Paket Dzikir: ${a ? 'Siap ✓' : 'Belum disimpan'}`,
    resumeBtn: 'Lanjutkan',
  },
  it: {
    badge: 'Riepilogo Quotidiano Unificato',
    title: 'I Miei Traguardi e Wird Quotidiano',
    subtitle: 'Monitoraggio in tempo reale di Khatma del Corano, percorsi Tazkiyah, Adhkar, stelle bambini e Nomi di Allah.',
    designCardBtn: 'Crea scheda traguardi',
    khatmahLabel: 'Piano Khatma del Corano',
    khatmahUnit: (done) => `${done} di 30 Juz completati`,
    tazkiyahLabel: 'Percorsi Tazkiyah (7 giorni)',
    tazkiyahUnit: (done) => `${done} di 35 giorni completati`,
    adhkarLabel: 'Adhkar, Tasbih e Compiti di oggi',
    adhkarUnit: (tasbih, dhikrDone, tasksDone, tasksTotal) =>
      `${tasbih} Tasbih · ${dhikrDone} Adhkar · ${tasksDone}/${tasksTotal} compiti`,
    budsLabel: 'Stelle dei Bambini',
    budsUnit: (stars, stories) => `${stars} stelle · ${stories} storie`,
    asmaLabel: 'Nomi di Allah salvati',
    asmaUnit: (count) => `${count} di 99 Nomi salvati`,
    offlineLabel: 'Contenuti Offline sul dispositivo',
    offlineSummary: (s, h, a) =>
      `Corano: ${s} sure · Hadith: ${h} sezioni · Pacchetto Adhkar: ${a ? 'Pronto ✓' : 'Non salvato'}`,
    resumeBtn: 'Riprendi',
  },
};

interface WorshipSnapshot {
  khatmahDoneJuz: number;
  tazkiyahDaysDone: number;
  tasbihToday: number;
  adhkarTodayCount: number;
  tasksDone: number;
  tasksTotal: number;
  budsStars: number;
  budsStories: number;
  kidsLevel: number;
  kidsLevelTitleAr: string;
  kidsLevelTitleEn: string;
  kidsBadgesCount: number;
  asmaFavCount: number;
  fastingTotalDays: number;
  ramadanDaysDone: number;
  qadaRemaining: number;
  offlineSurahs: number;
  offlineHadithKeys: number;
  offlineAdhkarReady: boolean;
}

function readWorshipSnapshot(): WorshipSnapshot {
  const today = getTodayKey();

  // 1. Quran Khatmah
  let khatmahDoneJuz = 0;
  try {
    const raw = localStorage.getItem('zahed_khatmah_plan_v1');
    if (raw) {
      const parsed = JSON.parse(raw) as { completedJuz?: number[] };
      if (Array.isArray(parsed.completedJuz)) {
        khatmahDoneJuz = parsed.completedJuz.length;
      }
    }
  } catch {
    // ignore
  }

  // 2. Tazkiyah 7-Day Tracks (5 tracks * 7 days = 35)
  let tazkiyahDaysDone = 0;
  try {
    const raw = localStorage.getItem('zahed_tazkiyah_tracks_progress_v1');
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      tazkiyahDaysDone = Object.values(parsed).reduce<number>(
        (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
        0
      );
    }
  } catch {
    // ignore
  }

  // 3. Daily Adhkar & Tasbih & Tasks
  let adhkarTodayCount = 0;
  try {
    const raw = localStorage.getItem('zahed_adhkar_daily_v2');
    if (raw) {
      const parsed = JSON.parse(raw) as { day?: string; counts?: Record<string, number> };
      if (parsed.day === today && parsed.counts && typeof parsed.counts === 'object') {
        adhkarTodayCount = Object.values(parsed.counts).filter((n) => Number(n) > 0).length;
      }
    }
  } catch {
    // ignore
  }

  let tasbihToday = 0;
  try {
    const raw = localStorage.getItem('zahed_tasbih_daily_v2');
    if (raw) {
      const parsed = JSON.parse(raw) as { day?: string; todayTotal?: number };
      if (parsed.day === today) {
        tasbihToday = Number(parsed.todayTotal || 0);
      }
    }
  } catch {
    // ignore
  }

  const tasksState = loadDailyTasksState();
  const tasksTotal = tasksState.tasks.length;
  const tasksDone = tasksState.tasks.filter((t) => t.done).length;

  // 4. Al-Zahid Buds Stars & Yalla Nalab 2.0 Level/Badges
  let budsStars = 0;
  let budsStories = 0;
  try {
    const raw = localStorage.getItem('zahed_buds_stars_v1');
    if (raw) {
      const parsed = JSON.parse(raw) as { stars?: number; completedStoryIds?: string[] };
      budsStars = Number(parsed.stars || 0);
      budsStories = Array.isArray(parsed.completedStoryIds) ? parsed.completedStoryIds.length : 0;
    }
  } catch {
    // ignore
  }
  const kidsProg = loadKidsGameProgress();
  const kidsStageStars = getTotalStageStars(kidsProg);
  const kidsLvl = getKidsLevelInfo(kidsProg.xp);
  budsStars += kidsStageStars;

  // 5. 99 Names Favorites, Fasting Tracker & Offline Stats
  const asmaFavCount = loadFavoriteAsmaIds().length;
  const fastingState = loadFastingTrackerState();
  const fastingTotalDays = getTotalFastingDaysCount(fastingState);
  const ramadanDaysDone = fastingState.ramadanDaysCompleted.length;
  const qadaRemaining = Math.max(0, fastingState.qadaOwed - fastingState.qadaCompleted);
  const quranOffline = loadOfflineStats();
  const hadithOffline = loadHadithOfflineStats();
  const adhkarOffline = loadAdhkarOfflinePackStatus();

  return {
    khatmahDoneJuz,
    tazkiyahDaysDone,
    tasbihToday,
    adhkarTodayCount,
    tasksDone,
    tasksTotal,
    budsStars,
    budsStories,
    kidsLevel: kidsLvl.level,
    kidsLevelTitleAr: kidsLvl.titleAr,
    kidsLevelTitleEn: kidsLvl.titleEn,
    kidsBadgesCount: kidsProg.unlockedBadges.length,
    asmaFavCount,
    fastingTotalDays,
    ramadanDaysDone,
    qadaRemaining,
    offlineSurahs: quranOffline.surahs.length,
    offlineHadithKeys: hadithOffline.cachedKeys.length,
    offlineAdhkarReady: Boolean(adhkarOffline),
  };
}

export const DailyWorshipSummary: React.FC = () => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = ACHIEVEMENTS_COPY[locale] || ACHIEVEMENTS_COPY.ar;
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const [snap, setSnap] = useState<WorshipSnapshot>(() => readWorshipSnapshot());

  useEffect(() => {
    const refresh = () => setSnap(readWorshipSnapshot());
    window.addEventListener('zahed:fasting-changed', refresh);
    window.addEventListener('zahed:backup-restored', refresh);
    window.addEventListener(KIDS_PROGRESS_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('zahed:fasting-changed', refresh);
      window.removeEventListener('zahed:backup-restored', refresh);
      window.removeEventListener(KIDS_PROGRESS_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const khatmahPct = Math.min(100, Math.round((snap.khatmahDoneJuz / 30) * 100));
  const tazkiyahPct = Math.min(100, Math.round((snap.tazkiyahDaysDone / 35) * 100));

  const handleDesignProgressCard = () => {
    const mainText = isAr
      ? `إنجازي اليوم مع الزاهد:\n• ختم القرآن: ${snap.khatmahDoneJuz}/٣٠ جزءاً\n• مسارات التزكية: ${snap.tazkiyahDaysDone}/٣٥ يوماً\n• ورد اليوم: ${snap.tasbihToday} تسبيحة و ${snap.tasksDone}/${snap.tasksTotal} مهام`
      : `My Daily Progress on Al-Zahid:\n• Quran Khatmah: ${snap.khatmahDoneJuz}/30 Juz\n• Tazkiyah Tracks: ${snap.tazkiyahDaysDone}/35 Days\n• Today's Wird: ${snap.tasbihToday} Tasbih & ${snap.tasksDone}/${snap.tasksTotal} Tasks`;

    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'بطاقة إنجازي اليومي ووردي · الزاهد' : 'My Daily Worship Card · Al-Zahid',
        mainText,
        source: isAr
          ? '﴿فَاسْتَبِقُوا الْخَيْرَاتِ﴾ — موسوعة الزاهد الإسلامية'
          : '"So race to all that is good" — Al-Zahid Islamic Encyclopedia',
        isQuranText: false,
      },
      navigate
    );
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* Emerald Header */}
      <div className="p-5 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-gold)]">
            <Award className="w-4 h-4" />
            <span>{copy.badge}</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-tight">
            {copy.title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleDesignProgressCard}
          className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer hover:opacity-95 shrink-0"
        >
          <Palette className="w-4 h-4" />
          <span>{copy.designCardBtn}</span>
        </button>
      </div>

      {/* 5 Live Worship Metric Cards */}
      <div className="p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* 1. Quran Khatmah */}
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'quran', branchId: 'khatmah' })}
            className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--accent-gold)] transition-colors space-y-2.5 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <BookOpen className="w-4 h-4" />
                <span>{copy.khatmahLabel}</span>
              </span>
              <span className="text-xs font-bold tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {khatmahPct}%
              </span>
            </div>
            <div className="text-sm font-bold text-[var(--text-primary)] tabular-nums">
              {copy.khatmahUnit(snap.khatmahDoneJuz)}
            </div>
            <div className="h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden">
              <div
                className="h-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] transition-all"
                style={{ width: `${khatmahPct}%` }}
              />
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <span>{copy.resumeBtn}</span>
              <DirArrow className="w-3 h-3" />
            </div>
          </button>

          {/* 2. Tazkiyah 7-Day Tracks */}
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'tazkiyah' })}
            className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--accent-gold)] transition-colors space-y-2.5 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <Sun className="w-4 h-4" />
                <span>{copy.tazkiyahLabel}</span>
              </span>
              <span className="text-xs font-bold tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {tazkiyahPct}%
              </span>
            </div>
            <div className="text-sm font-bold text-[var(--text-primary)] tabular-nums">
              {copy.tazkiyahUnit(snap.tazkiyahDaysDone)}
            </div>
            <div className="h-1.5 rounded-full bg-[var(--border-hairline)] overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all"
                style={{ width: `${tazkiyahPct}%` }}
              />
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <span>{copy.resumeBtn}</span>
              <DirArrow className="w-3 h-3" />
            </div>
          </button>

          {/* 3. Daily Adhkar, Tasbih & Tasks */}
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar' })}
            className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--accent-gold)] transition-colors space-y-2.5 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <Sun className="w-4 h-4" />
                <span>{copy.adhkarLabel}</span>
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-sm font-bold text-[var(--text-primary)] tabular-nums leading-snug">
              {copy.adhkarUnit(snap.tasbihToday, snap.adhkarTodayCount, snap.tasksDone, snap.tasksTotal)}
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <span>{copy.resumeBtn}</span>
              <DirArrow className="w-3 h-3" />
            </div>
          </button>

          {/* 4. Al-Zahid Buds & Yalla Nalab 2.0 Progress */}
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'buds', branchId: 'yalla-nalab' })}
            className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--accent-gold)] transition-colors space-y-2.5 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <Star className="w-4 h-4" />
                <span>{copy.budsLabel}</span>
              </span>
              <span className="text-xs font-bold tabular-nums text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)]">
                ★ {snap.budsStars}
              </span>
            </div>
            <div className="text-sm font-bold text-[var(--text-primary)] tabular-nums leading-snug">
              {copy.budsUnit(snap.budsStars, snap.budsStories)}
            </div>
            <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              {isAr
                ? `🎮 مستوى ${snap.kidsLevel} (${snap.kidsLevelTitleAr}) · ${snap.kidsBadgesCount}/${KIDS_BADGES.length} أوسمة`
                : `🎮 Lv.${snap.kidsLevel} (${snap.kidsLevelTitleEn}) · ${snap.kidsBadgesCount}/${KIDS_BADGES.length} Badges`}
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <span>{copy.resumeBtn}</span>
              <DirArrow className="w-3 h-3" />
            </div>
          </button>

          {/* 5. Saved 99 Names of Allah */}
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'aqidah' })}
            className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--accent-gold)] transition-colors space-y-2.5 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <Heart className="w-4 h-4" />
                <span>{copy.asmaLabel}</span>
              </span>
              <span className="text-xs font-bold tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {snap.asmaFavCount}/99
              </span>
            </div>
            <div className="text-sm font-bold text-[var(--text-primary)] tabular-nums">
              {copy.asmaUnit(snap.asmaFavCount)}
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <span>{copy.resumeBtn}</span>
              <DirArrow className="w-3 h-3" />
            </div>
          </button>

          {/* 6. Voluntary & Ramadan Fasting Progress */}
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'adhkar', branchId: 'fasting' })}
            className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 hover:border-[var(--accent-gold)] transition-colors space-y-2.5 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
                <Moon className="w-4 h-4" />
                <span>{isAr ? 'الصيام التطوعي ورمضان' : 'Voluntary & Ramadan Fasting'}</span>
              </span>
              <span className="text-xs font-bold tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {snap.fastingTotalDays}
              </span>
            </div>
            <div className="text-sm font-bold text-[var(--text-primary)] tabular-nums leading-snug">
              {isAr
                ? `رمضان: ${snap.ramadanDaysDone}/٣٠ · إجمالي الصيام: ${snap.fastingTotalDays}${snap.qadaRemaining > 0 ? ` · متبقي قضاء: ${snap.qadaRemaining}` : ''}`
                : `Ramadan: ${snap.ramadanDaysDone}/30 · Total: ${snap.fastingTotalDays}${snap.qadaRemaining > 0 ? ` · Qada left: ${snap.qadaRemaining}` : ''}`}
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <span>{copy.resumeBtn}</span>
              <DirArrow className="w-3 h-3" />
            </div>
          </button>
        </div>

        {/* Offline Storage Readiness Strip */}
        <div className="p-4 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)]/60 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
            <HardDrive className="w-4 h-4" />
            <span>{copy.offlineLabel}</span>
          </div>
          <p className="text-xs font-semibold text-[var(--text-primary)] leading-relaxed tabular-nums">
            {copy.offlineSummary(snap.offlineSurahs, snap.offlineHadithKeys, snap.offlineAdhkarReady)}
          </p>
        </div>
      </div>
    </section>
  );
};
