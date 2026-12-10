import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Check,
  Download,
  Loader2,
  Share2,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { getHijriDateInfo } from '../../lib/hijriCalendarService';
import { loadFastingTrackerState, getTotalFastingDaysCount } from '../../lib/fastingTrackerService';
import { loadTadabburEntries } from '../../lib/tadabburJournalService';

interface HarvestCopy {
  title: string;
  subtitle: string;
  habitsMetric: string;
  khatmahMetric: string;
  fiqhMetric: string;
  quizMetric: string;
  tadabburMetric: string;
  fastingMetric: string;
  downloadBtn: string;
  shareBtn: string;
  downloadedToast: string;
}

const HARVEST_LOCALES: Record<AppLocale, HarvestCopy> = {
  ar: {
    title: 'بطاقة «حصاد الشهر الإيماني» القابلة للمشاركة',
    subtitle: 'تلخّص إنجازك الفعلي هذا الشهر في العادات الخمس، ختمة القرآن، فقه السنّة، ودفتر التدبّر لتحتفظ بها أو تشاركها مع أسرتك.',
    habitsMetric: 'التزام العادات الخمس (٣٠ يوماً)',
    khatmahMetric: 'أجزاء ختمة القرآن',
    fiqhMetric: 'أبواب فقه السنّة المقروءة',
    quizMetric: 'أفضل نتيجة باختبار الفقه',
    tadabburMetric: 'خواطر التدبّر المحفوظة',
    fastingMetric: 'أيام الصيام المسجّلة',
    downloadBtn: 'تنزيل البطاقة HD',
    shareBtn: 'مشاركة الحصاد',
    downloadedToast: 'تم تنزيل بطاقة حصاد الشهر بنجاح ✓',
  },
  en: {
    title: 'Shareable Monthly Faith Harvest Card',
    subtitle: 'Automatically summarizes your 30-day worship habits, Quran Khatmah, Fiqh reading, and reflections into a serene card.',
    habitsMetric: '5 Daily Habits (30d)',
    khatmahMetric: 'Quran Khatmah Juz',
    fiqhMetric: 'Fiqh Chapters Read',
    quizMetric: 'Best Fiqh Quiz Score',
    tadabburMetric: 'Saved Reflections',
    fastingMetric: 'Fasting Days Logged',
    downloadBtn: 'Download HD Card',
    shareBtn: 'Share Harvest',
    downloadedToast: 'Monthly Harvest Card downloaded ✓',
  },
  es: {
    title: 'Tarjeta Compartible «Cosecha Mensual de Fe»',
    subtitle: 'Resume tus 5 hábitos de 30 días, Khatmah del Corán, lectura de Fiqh y reflexiones en una tarjeta serena.',
    habitsMetric: '5 Hábitos Diarios (30 d)',
    khatmahMetric: 'Juz del Corán leídos',
    fiqhMetric: 'Capítulos de Fiqh leídos',
    quizMetric: 'Mejor resultado Fiqh',
    tadabburMetric: 'Reflexiones guardadas',
    fastingMetric: 'Días de ayuno registrados',
    downloadBtn: 'Descargar tarjeta HD',
    shareBtn: 'Compartir cosecha',
    downloadedToast: 'Tarjeta de Cosecha Mensual descargada ✓',
  },
  fr: {
    title: 'Carte « Bilan Mensuel Spirituel »',
    subtitle: 'Résume automatiquement vos 5 habitudes, lecture du Coran, Fiqh et méditations en une carte élégante.',
    habitsMetric: '5 Habitudes (30 j)',
    khatmahMetric: 'Juz du Coran lus',
    fiqhMetric: 'Chapitres de Fiqh',
    quizMetric: 'Meilleur Quiz Fiqh',
    tadabburMetric: 'Notes de méditation',
    fastingMetric: 'Jours de jeûne',
    downloadBtn: 'Télécharger HD',
    shareBtn: 'Partager le bilan',
    downloadedToast: 'Carte téléchargée ✓',
  },
  nl: {
    title: 'Deelbare Maandelijkse Oogstkaart',
    subtitle: 'Vat uw 5 gewoonten, Koran Khatmah, Fiqh-hoofdstukken en reflecties samen in een rustige kaart.',
    habitsMetric: '5 Gewoonten (30 d)',
    khatmahMetric: 'Koran Khatmah Juz',
    fiqhMetric: 'Fiqh-hoofdstukken',
    quizMetric: 'Beste Fiqh Quiz',
    tadabburMetric: 'Opgeslagen notities',
    fastingMetric: 'Vastendagen',
    downloadBtn: 'Download HD',
    shareBtn: 'Deel Oogst',
    downloadedToast: 'Oogstkaart gedownload ✓',
  },
  de: {
    title: 'Teilbare Monatsernte-Karte',
    subtitle: 'Fasst Ihre 5 Gewohnheiten, Koran-Khatmah, Fiqh-Lektüre und Reflexionen automatisch zusammen.',
    habitsMetric: '5 Gewohnheiten (30 T)',
    khatmahMetric: 'Koran Khatmah Juz',
    fiqhMetric: 'Fiqh-Kapitel gelesen',
    quizMetric: 'Bestes Fiqh-Quiz',
    tadabburMetric: 'Reflexionen',
    fastingMetric: 'Fastentage',
    downloadBtn: 'HD herunterladen',
    shareBtn: 'Ernte teilen',
    downloadedToast: 'Monatsernte heruntergeladen ✓',
  },
  tr: {
    title: 'Paylaşılabilir «Aylık İman Hasadı» Kartı',
    subtitle: '5 günlük alışkanlığınızı, Kur’an hatminizi, Fıkıh okumanızı ve tefekkür notlarınızı tek kartta özetler.',
    habitsMetric: '5 Alışkanlık (30 g)',
    khatmahMetric: 'Kur’an Hatim Cüzü',
    fiqhMetric: 'Okunan Fıkıh Bölümü',
    quizMetric: 'En İyi Fıkıh Testi',
    tadabburMetric: 'Tefekkür Notları',
    fastingMetric: 'Tutulan Oruç',
    downloadBtn: 'HD İndir',
    shareBtn: 'Hasadı Paylaş',
    downloadedToast: 'Aylık Hasat indirildi ✓',
  },
  id: {
    title: 'Kartu «Panen Iman Bulanan»',
    subtitle: 'Merangkum otomatis 5 kebiasaan harian, Khatam Al-Qur’an, bacaan Fikih, dan catatan tadabbur Anda.',
    habitsMetric: '5 Kebiasaan (30 h)',
    khatmahMetric: 'Juz Khatam Qur’an',
    fiqhMetric: 'Bab Fikih Dibaca',
    quizMetric: 'Skor Kuis Fikih',
    tadabburMetric: 'Catatan Tadabbur',
    fastingMetric: 'Hari Puasa',
    downloadBtn: 'Unduh Kartu HD',
    shareBtn: 'Bagikan Panen',
    downloadedToast: 'Kartu Panen Bulanan diunduh ✓',
  },
  it: {
    title: 'Card «Raccolto Spirituale Mensile»',
    subtitle: 'Riassume automaticamente le 5 abitudini, lettura del Corano, Fiqh e riflessioni in una card condivisibile.',
    habitsMetric: '5 Abitudini (30 g)',
    khatmahMetric: 'Juz Corano letti',
    fiqhMetric: 'Capitoli Fiqh letti',
    quizMetric: 'Miglior Quiz Fiqh',
    tadabburMetric: 'Note salvate',
    fastingMetric: 'Giorni di digiuno',
    downloadBtn: 'Scarica HD',
    shareBtn: 'Condividi Raccolto',
    downloadedToast: 'Card scaricata ✓',
  },
};

interface HarvestMetrics {
  habitsPct: number;
  khatmahJuz: number;
  fiqhRead: number;
  quizBest: number;
  tadabburCount: number;
  fastingDays: number;
}

function readMonthlyMetrics(): HarvestMetrics {
  let habitsPct = 0;
  let khatmahJuz = 0;
  let fiqhRead = 0;
  let quizBest = 0;

  try {
    const rawHabits = localStorage.getItem('zahed_five_habits_v1');
    if (rawHabits) {
      const map = JSON.parse(rawHabits) as Record<string, number[]>;
      const base = new Date();
      let sum = 0;
      for (let i = 0; i < 30; i++) {
        const d = new Date(base);
        d.setDate(base.getDate() - i);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
          d.getDate()
        ).padStart(2, '0')}`;
        sum += Array.isArray(map[key]) ? map[key].length : 0;
      }
      habitsPct = Math.round((sum / 150) * 100);
    }
  } catch {
    // ignore
  }

  try {
    const rawKhatmah = localStorage.getItem('zahed_khatmah_plan_v1');
    if (rawKhatmah) {
      const k = JSON.parse(rawKhatmah) as { completedJuz?: number[] };
      khatmahJuz = Array.isArray(k.completedJuz) ? k.completedJuz.length : 0;
    }
  } catch {
    // ignore
  }

  try {
    const rawFiqh = localStorage.getItem('zahed_fiqh_sunnah_read_v1');
    if (rawFiqh) {
      const arr = JSON.parse(rawFiqh);
      fiqhRead = Array.isArray(arr) ? arr.length : 0;
    }
  } catch {
    // ignore
  }

  try {
    const rawQuiz = localStorage.getItem('zahed_fiqh_quiz_stats_v1');
    if (rawQuiz) {
      const q = JSON.parse(rawQuiz) as { bestScore?: number };
      quizBest = typeof q.bestScore === 'number' ? q.bestScore : 0;
    }
  } catch {
    // ignore
  }

  const tadabburCount = loadTadabburEntries().length;
  const fastingDays = getTotalFastingDaysCount(loadFastingTrackerState());

  return { habitsPct, khatmahJuz, fiqhRead, quizBest, tadabburCount, fastingDays };
}

function drawMonthlyHarvestCanvas(
  canvas: HTMLCanvasElement,
  metrics: HarvestMetrics,
  copy: HarvestCopy,
  monthTitle: string,
  isAr: boolean
): void {
  const w = 1080;
  const h = 1350;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep Petrol Royal Gradient Background
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#072A2B');
  grad.addColorStop(0.55, '#0B3B3C');
  grad.addColorStop(1, '#051E1F');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Ornate Double Gold Border
  ctx.strokeStyle = 'rgba(197, 164, 103, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, w - 96, h - 96);
  ctx.strokeStyle = 'rgba(197, 164, 103, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(66, 66, w - 132, h - 132);

  // Header
  ctx.textAlign = 'center';
  ctx.direction = isAr ? 'rtl' : 'ltr';
  ctx.fillStyle = '#C5A467';
  ctx.font = '700 32px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText(monthTitle, w / 2, 165);

  ctx.fillStyle = '#F7F3EA';
  ctx.font = '700 54px "Amiri", "IBM Plex Sans Arabic", serif';
  ctx.fillText(isAr ? 'حصاد الشهر الإيماني' : 'Monthly Faith Harvest', w / 2, 245);

  // Gold divider line
  ctx.strokeStyle = '#C5A467';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 140, 290);
  ctx.lineTo(w / 2 + 140, 290);
  ctx.stroke();

  // 6 Metric Cards (2 columns x 3 rows)
  const items = [
    { label: copy.habitsMetric, val: `${metrics.habitsPct}%` },
    { label: copy.khatmahMetric, val: `${metrics.khatmahJuz}/30` },
    { label: copy.fiqhMetric, val: `${metrics.fiqhRead}/19` },
    { label: copy.quizMetric, val: `${metrics.quizBest}/15` },
    { label: copy.tadabburMetric, val: `${metrics.tadabburCount}` },
    { label: copy.fastingMetric, val: `${metrics.fastingDays}` },
  ];

  const cardW = 420;
  const cardH = 215;
  const gapX = 48;
  const gapY = 40;
  const startX = (w - (cardW * 2 + gapX)) / 2;
  const startY = 355;

  items.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.strokeStyle = 'rgba(197, 164, 103, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#C5A467';
    ctx.font = '700 64px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText(item.val, x + cardW / 2, y + 108);

    ctx.fillStyle = '#E8DFCF';
    ctx.font = '600 25px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText(item.label, x + cardW / 2, y + 168);
  });

  // Closing Motivational Line + Al-Zahid Footer
  ctx.fillStyle = '#E8DFCF';
  ctx.font = '600 30px "Amiri", serif';
  ctx.fillText(
    isAr
      ? '«أحبُّ الأعمال إلى الله أدومُها وإن قلّ»'
      : '“The most beloved deeds to Allah are the most consistent.”',
    w / 2,
    1175
  );

  ctx.fillStyle = '#C5A467';
  ctx.font = '700 26px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد · عالمك الإيماني اليومي' : 'Al-Zahid · Your Daily Faith Companion',
    w / 2,
    1245
  );
}

export const MonthlyHarvestCardPanel: React.FC = () => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const copy = HARVEST_LOCALES[locale] || HARVEST_LOCALES.ar;

  const [metrics, setMetrics] = useState<HarvestMetrics>(() => readMonthlyMetrics());
  const [busy, setBusy] = useState<'download' | 'share' | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const hijri = useMemo(() => getHijriDateInfo(new Date()), []);
  const monthTitle = isAr
    ? `${hijri.monthNameAr} ${hijri.year} هـ`
    : `${hijri.monthNameEn} ${hijri.year} AH`;

  useEffect(() => {
    const refresh = () => setMetrics(readMonthlyMetrics());
    window.addEventListener('zahed:five-habits-changed', refresh);
    window.addEventListener('zahed:tadabbur-changed', refresh);
    window.addEventListener('zahed:fasting-changed', refresh);
    window.addEventListener('zahed:backup-restored', refresh);
    return () => {
      window.removeEventListener('zahed:five-habits-changed', refresh);
      window.removeEventListener('zahed:tadabbur-changed', refresh);
      window.removeEventListener('zahed:fasting-changed', refresh);
      window.removeEventListener('zahed:backup-restored', refresh);
    };
  }, []);

  useEffect(() => {
    if (canvasRef.current) {
      drawMonthlyHarvestCanvas(canvasRef.current, metrics, copy, monthTitle, isAr);
    }
  }, [metrics, copy, monthTitle, isAr]);

  const exportBlob = async (): Promise<Blob | null> => {
    const offscreen = document.createElement('canvas');
    drawMonthlyHarvestCanvas(offscreen, metrics, copy, monthTitle, isAr);
    return new Promise((resolve) => offscreen.toBlob((b) => resolve(b), 'image/png', 1.0));
  };

  const handleDownload = async () => {
    setBusy('download');
    try {
      const blob = await exportBlob();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `al-zahid-monthly-harvest.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      setToast(copy.downloadedToast);
      window.setTimeout(() => setToast(null), 3000);
    } finally {
      setBusy(null);
    }
  };

  const handleShare = async () => {
    setBusy('share');
    try {
      const blob = await exportBlob();
      if (!blob) return;
      const file = new File([blob], 'al-zahid-monthly-harvest.png', { type: 'image/png' });
      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({ files: [file], title: copy.title });
      } else {
        await handleDownload();
      }
    } catch {
      // cancelled
    } finally {
      setBusy(null);
    }
  };

  return (
    <section
      id="monthly-harvest-card"
      className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
            <Award className="w-4 h-4 shrink-0" />
            <span>{monthTitle}</span>
          </div>
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {copy.title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
            {copy.subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-5 flex justify-center">
          <div className="w-full max-w-[260px] rounded-2xl overflow-hidden border-2 border-[var(--accent-gold-line)] shadow-md">
            <canvas ref={canvasRef} className="w-full h-auto block" aria-label={copy.title} />
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {[
              { label: copy.habitsMetric, val: `${metrics.habitsPct}%` },
              { label: copy.khatmahMetric, val: `${metrics.khatmahJuz}/30` },
              { label: copy.fiqhMetric, val: `${metrics.fiqhRead}/19` },
              { label: copy.quizMetric, val: `${metrics.quizBest}/15` },
              { label: copy.tadabburMetric, val: `${metrics.tadabburCount}` },
              { label: copy.fastingMetric, val: `${metrics.fastingDays}` },
            ].map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3 text-center space-y-1"
              >
                <div className="text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {m.val}
                </div>
                <div className="text-[11px] font-semibold text-[var(--text-secondary)] leading-snug">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={busy !== null}
              onClick={handleShare}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer disabled:opacity-60"
            >
              {busy === 'share' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
              <span>{copy.shareBtn}</span>
            </button>
            <button
              type="button"
              disabled={busy !== null}
              onClick={handleDownload}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-sm font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer disabled:opacity-60"
            >
              {busy === 'download' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{copy.downloadBtn}</span>
            </button>
          </div>

          {toast && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" />
              <span>{toast}</span>
            </div>
          )}

          <div className="text-[11px] text-[var(--text-muted)] inline-flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>
              {isAr
                ? 'تتحدّث أرقام البطاقة تلقائياً كلما أنجزت عبادة أو خاطرة جديدة أوفلاين.'
                : 'Metrics update automatically offline whenever you complete a habit or reflection.'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
