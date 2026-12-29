import React, { useEffect, useState } from 'react';
import { BarChart3, Palette } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  getWeeklyHarvestSummary,
  type WeeklyHarvestSummary,
} from '../../lib/weeklyStatsService';

interface HarvestCopy {
  badge: string;
  title: string;
  subtitle: string;
  designHarvestBtn: string;
  activeDaysLabel: (n: number) => string;
  tasbihLabel: string;
  adhkarTasksLabel: string;
  hifzLabel: string;
  fastingLabel: string;
  dayDetails: (tasbih: number, adhkar: number, tasks: number, hifz: number, fasted: boolean) => string;
}

const HARVEST_COPY: Record<AppLocale, HarvestCopy> = {
  ar: {
    badge: 'إحصائيات الإنجاز الأسبوعية (آخر ٧ أيام)',
    title: 'حصاد الأسبوع الإيماني',
    subtitle: 'ملخص بصري لثباتك في التسبيح، الأذكار والمهام، مراجعة القرآن، والصيام خلال الأسبوع.',
    designHarvestBtn: 'صمّم بطاقة حصاد الأسبوع',
    activeDaysLabel: (n) => `${n} / ٧ أيام نشطة هذا الأسبوع`,
    tasbihLabel: 'تسبيحة',
    adhkarTasksLabel: 'أذكار ومهام',
    hifzLabel: 'آيات مراجَعة',
    fastingLabel: 'أيام صيام',
    dayDetails: (ts, ad, tk, hf, fs) =>
      `${ts} تسبيحة · ${ad} ذكراً · ${tk} مهام · ${hf} آيات حفظ${fs ? ' · صائم ✓' : ''}`,
  },
  en: {
    badge: 'Weekly Achievement Statistics (Last 7 Days)',
    title: 'Weekly Spiritual Harvest',
    subtitle: 'Visual summary of your consistency in Tasbih, Adhkar & tasks, Quran revision, and fasting.',
    designHarvestBtn: 'Design Weekly Harvest Card',
    activeDaysLabel: (n) => `${n} / 7 active days this week`,
    tasbihLabel: 'Tasbih',
    adhkarTasksLabel: 'Adhkar & Tasks',
    hifzLabel: 'Verses Reviewed',
    fastingLabel: 'Fasting Days',
    dayDetails: (ts, ad, tk, hf, fs) =>
      `${ts} Tasbih · ${ad} Adhkar · ${tk} tasks · ${hf} Hifz${fs ? ' · Fasted ✓' : ''}`,
  },
  es: {
    badge: 'Estadísticas semanales (Últimos 7 días)',
    title: 'Cosecha Espiritual Semanal',
    subtitle: 'Resumen visual de tu constancia en Tasbih, Adhkar, repaso del Corán y ayuno.',
    designHarvestBtn: 'Diseñar tarjeta semanal',
    activeDaysLabel: (n) => `${n} / 7 días activos esta semana`,
    tasbihLabel: 'Tasbih',
    adhkarTasksLabel: 'Adhkar y Tareas',
    hifzLabel: 'Versículos repasados',
    fastingLabel: 'Días de ayuno',
    dayDetails: (ts, ad, tk, hf, fs) =>
      `${ts} Tasbih · ${ad} Adhkar · ${tk} tareas · ${hf} Hifz${fs ? ' · Ayuno ✓' : ''}`,
  },
  fr: {
    badge: 'Statistiques Hebdomadaires (7 derniers jours)',
    title: 'Récolte Spirituelle de la Semaine',
    subtitle: 'Suivi visuel de votre régularité en Tasbih, Adhkar, révision du Coran et jeûne.',
    designHarvestBtn: 'Créer la carte de la semaine',
    activeDaysLabel: (n) => `${n} / 7 jours actifs`,
    tasbihLabel: 'Tasbih',
    adhkarTasksLabel: 'Adhkar & Tâches',
    hifzLabel: 'Versets révisés',
    fastingLabel: 'Jours de jeûne',
    dayDetails: (ts, ad, tk, hf, fs) =>
      `${ts} Tasbih · ${ad} Adhkar · ${tk} tâches · ${hf} Hifz${fs ? ' · Jeûne ✓' : ''}`,
  },
  nl: {
    badge: 'Wekelijkse Statistieken (Laatste 7 dagen)',
    title: 'Wekelijkse Oogst',
    subtitle: 'Visueel overzicht van je regelmaat in Tasbih, Adhkar, Koran-herhaling en vasten.',
    designHarvestBtn: 'Ontwerp weekkaart',
    activeDaysLabel: (n) => `${n} / 7 actieve dagen`,
    tasbihLabel: 'Tasbih',
    adhkarTasksLabel: 'Adhkar & Taken',
    hifzLabel: 'Verzen herhaald',
    fastingLabel: 'Vastendagen',
    dayDetails: (ts, ad, tk, hf, fs) =>
      `${ts} Tasbih · ${ad} Adhkar · ${tk} taken · ${hf} Hifz${fs ? ' · Gevast ✓' : ''}`,
  },
  de: {
    badge: 'Wöchentliche Statistik (Letzte 7 Tage)',
    title: 'Wochenernte',
    subtitle: 'Übersicht deiner Beständigkeit in Tasbih, Adhkar, Koran-Wiederholung und Fasten.',
    designHarvestBtn: 'Wochenkarte gestalten',
    activeDaysLabel: (n) => `${n} / 7 aktive Tage`,
    tasbihLabel: 'Tasbih',
    adhkarTasksLabel: 'Adhkar & Aufgaben',
    hifzLabel: 'Geübte Verse',
    fastingLabel: 'Fastentage',
    dayDetails: (ts, ad, tk, hf, fs) =>
      `${ts} Tasbih · ${ad} Adhkar · ${tk} Aufgaben · ${hf} Hifz${fs ? ' · Gefastet ✓' : ''}`,
  },
  tr: {
    badge: 'Haftalık İlerleme İstatistikleri (Son 7 Gün)',
    title: 'Haftalık Manevi Hasat',
    subtitle: 'Son 7 gündeki tesbih, zikir, Kur’an tekrarı ve oruç istikrarının görsel özeti.',
    designHarvestBtn: 'Haftalık Hasat Kartı Tasarla',
    activeDaysLabel: (n) => `Bu hafta ${n} / 7 aktif gün`,
    tasbihLabel: 'Tesbih',
    adhkarTasksLabel: 'Zikir & Görev',
    hifzLabel: 'Tekrar Ayeti',
    fastingLabel: 'Oruç Günü',
    dayDetails: (ts, ad, tk, hf, fs) =>
      `${ts} tesbih · ${ad} zikir · ${tk} görev · ${hf} ayet${fs ? ' · Oruç ✓' : ''}`,
  },
  id: {
    badge: 'Statistik Pencapaian Mingguan (7 Hari Terakhir)',
    title: 'Panen Ibadah Mingguan',
    subtitle: 'Ringkasan visual konsistensi Tasbih, Dzikir, murojaah Al-Qur’an, dan puasa selama seminggu.',
    designHarvestBtn: 'Desain Kartu Panen Mingguan',
    activeDaysLabel: (n) => `${n} / 7 hari aktif minggu ini`,
    tasbihLabel: 'Tasbih',
    adhkarTasksLabel: 'Dzikir & Tugas',
    hifzLabel: 'Ayat Murojaah',
    fastingLabel: 'Hari Puasa',
    dayDetails: (ts, ad, tk, hf, fs) =>
      `${ts} Tasbih · ${ad} Dzikir · ${tk} tugas · ${hf} ayat${fs ? ' · Puasa ✓' : ''}`,
  },
  it: {
    badge: 'Statistiche Settimanali (Ultimi 7 giorni)',
    title: 'Raccolto della Settimana',
    subtitle: 'Riepilogo visivo della tua costanza in Tasbih, Adhkar, ripasso del Corano e digiuno.',
    designHarvestBtn: 'Crea scheda settimanale',
    activeDaysLabel: (n) => `${n} / 7 giorni attivi`,
    tasbihLabel: 'Tasbih',
    adhkarTasksLabel: 'Adhkar & Compiti',
    hifzLabel: 'Versetti ripassati',
    fastingLabel: 'Giorni di digiuno',
    dayDetails: (ts, ad, tk, hf, fs) =>
      `${ts} Tasbih · ${ad} Adhkar · ${tk} compiti · ${hf} Hifz${fs ? ' · Digiuno ✓' : ''}`,
  },
};

export const WeeklyHarvestPanel: React.FC = () => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = HARVEST_COPY[locale] || HARVEST_COPY.ar;

  const [summary, setSummary] = useState<WeeklyHarvestSummary>(() =>
    getWeeklyHarvestSummary(locale)
  );
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(6); // Today by default

  useEffect(() => {
    const refresh = () => setSummary(getWeeklyHarvestSummary(locale));
    refresh();
    window.addEventListener('zahed:fasting-changed', refresh);
    window.addEventListener('zahed:hifz-changed', refresh);
    window.addEventListener('zahed:backup-restored', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('zahed:fasting-changed', refresh);
      window.removeEventListener('zahed:hifz-changed', refresh);
      window.removeEventListener('zahed:backup-restored', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [locale]);

  const activeDay = summary.days[selectedDayIdx] || summary.days[summary.days.length - 1];

  const handleDesignWeeklyCard = () => {
    const t = summary.totals;
    const mainText = isAr
      ? `حصاد الأسبوع مع الزاهد (${t.activeDays} أيام نشطة):\n• التسبيح: ${t.tasbih} تسبيحة\n• الأذكار والمهام: ${t.adhkar + t.tasks}\n• مراجعة وحفظ القرآن: ${t.hifz} آية\n• أيام الصيام: ${t.fastingDays}`
      : `My Weekly Harvest on Al-Zahid (${t.activeDays} active days):\n• Tasbih: ${t.tasbih}\n• Adhkar & Tasks: ${t.adhkar + t.tasks}\n• Quran Hifz Reviewed: ${t.hifz} verses\n• Fasting Days: ${t.fastingDays}`;

    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'بطاقة حصاد الأسبوع · موسوعة الزاهد' : 'Weekly Harvest Card · Al-Zahid',
        mainText,
        source: isAr
          ? '«أحبّ الأعمال إلى الله أدومها وإن قلّ» — متفق عليه'
          : '"The most beloved deeds to Allah are those done consistently, even if small." — Sahihain',
        isQuranText: false,
      },
      navigate
    );
  };

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
            <BarChart3 className="w-4 h-4" />
            <span>{copy.badge}</span>
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {copy.title}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{copy.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleDesignWeeklyCard}
          className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95"
        >
          <Palette className="w-4 h-4" />
          <span>{copy.designHarvestBtn}</span>
        </button>
      </div>

      {/* 4 Weekly KPI Totals */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { value: summary.totals.tasbih, label: copy.tasbihLabel },
          { value: summary.totals.adhkar + summary.totals.tasks, label: copy.adhkarTasksLabel },
          { value: summary.totals.hifz, label: copy.hifzLabel },
          { value: summary.totals.fastingDays, label: copy.fastingLabel },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3.5 text-center space-y-0.5"
          >
            <div className="font-editorial text-2xl font-bold tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              {kpi.value}
            </div>
            <div className="text-xs font-semibold text-[var(--text-secondary)]">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Interactive 7-Day Activity Bar Chart */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[var(--text-primary)] tabular-nums">
            {copy.activeDaysLabel(summary.totals.activeDays)}
          </span>
          {activeDay && (
            <span className="text-[var(--text-secondary)] tabular-nums">
              {activeDay.weekdayLabel} ({activeDay.dateKey.slice(5)}):{' '}
              {copy.dayDetails(
                activeDay.record.tasbih,
                activeDay.record.adhkar,
                activeDay.record.tasks,
                activeDay.record.hifz,
                activeDay.record.fasted
              )}
            </span>
          )}
        </div>

        <div className="grid grid-cols-7 gap-2 items-end h-32 pt-2">
          {summary.days.map((day, idx) => {
            const isSelected = idx === selectedDayIdx;
            return (
              <button
                key={day.dateKey}
                type="button"
                onClick={() => setSelectedDayIdx(idx)}
                className="flex flex-col items-center justify-end gap-1.5 h-full cursor-pointer group"
              >
                <div className="w-full flex-1 flex items-end justify-center">
                  <div
                    className={`w-full max-w-[34px] rounded-t-lg transition-all ${
                      isSelected
                        ? 'bg-[var(--zahed-gold)] shadow-sm'
                        : day.isToday
                          ? 'bg-emerald-600'
                          : 'bg-[var(--zahed-petrol)]/75 dark:bg-[var(--zahed-ivory)]/35 group-hover:bg-[var(--zahed-gold)]/80'
                    }`}
                    style={{ height: `${day.score}%` }}
                  />
                </div>
                <span
                  className={`text-[11px] font-bold break-words leading-snug max-w-full ${
                    isSelected
                      ? 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  {day.weekdayLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
