import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Headphones,
  History,
  Palette,
  RotateCcw,
  Compass,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { loadLastQuranPosition } from '../../lib/quranOfflineService';
import { PageBriefTipCard } from '../common/PageBriefTipCard';

const KHATMAH_STORAGE_KEY = 'zahed_khatmah_plan_v1';
const TOTAL_MUSHAF_PAGES = 604;

interface JuzStartMeta {
  juz: number;
  nameAr: string;
  surah: number;
  surahNameAr: string;
  ayah: number;
}

const JUZ_STARTS: JuzStartMeta[] = [
  { juz: 1, nameAr: 'الجزء ١', surah: 1, surahNameAr: 'الفاتحة', ayah: 1 },
  { juz: 2, nameAr: 'الجزء ٢', surah: 2, surahNameAr: 'البقرة', ayah: 142 },
  { juz: 3, nameAr: 'الجزء ٣', surah: 2, surahNameAr: 'البقرة', ayah: 253 },
  { juz: 4, nameAr: 'الجزء ٤', surah: 3, surahNameAr: 'آل عمران', ayah: 93 },
  { juz: 5, nameAr: 'الجزء ٥', surah: 4, surahNameAr: 'النساء', ayah: 24 },
  { juz: 6, nameAr: 'الجزء ٦', surah: 4, surahNameAr: 'النساء', ayah: 148 },
  { juz: 7, nameAr: 'الجزء ٧', surah: 5, surahNameAr: 'المائدة', ayah: 82 },
  { juz: 8, nameAr: 'الجزء ٨', surah: 6, surahNameAr: 'الأنعام', ayah: 111 },
  { juz: 9, nameAr: 'الجزء ٩', surah: 7, surahNameAr: 'الأعراف', ayah: 88 },
  { juz: 10, nameAr: 'الجزء ١٠', surah: 8, surahNameAr: 'الأنفال', ayah: 41 },
  { juz: 11, nameAr: 'الجزء ١١', surah: 9, surahNameAr: 'التوبة', ayah: 93 },
  { juz: 12, nameAr: 'الجزء ١٢', surah: 11, surahNameAr: 'هود', ayah: 6 },
  { juz: 13, nameAr: 'الجزء ١٣', surah: 12, surahNameAr: 'يوسف', ayah: 53 },
  { juz: 14, nameAr: 'الجزء ١٤', surah: 15, surahNameAr: 'الحجر', ayah: 1 },
  { juz: 15, nameAr: 'الجزء ١٥', surah: 17, surahNameAr: 'الإسراء', ayah: 1 },
  { juz: 16, nameAr: 'الجزء ١٦', surah: 18, surahNameAr: 'الكهف', ayah: 75 },
  { juz: 17, nameAr: 'الجزء ١٧', surah: 21, surahNameAr: 'الأنبياء', ayah: 1 },
  { juz: 18, nameAr: 'الجزء ١٨', surah: 23, surahNameAr: 'المؤمنون', ayah: 1 },
  { juz: 19, nameAr: 'الجزء ١٩', surah: 25, surahNameAr: 'الفرقان', ayah: 21 },
  { juz: 20, nameAr: 'الجزء ٢٠', surah: 27, surahNameAr: 'النمل', ayah: 56 },
  { juz: 21, nameAr: 'الجزء ٢١', surah: 29, surahNameAr: 'العنكبوت', ayah: 46 },
  { juz: 22, nameAr: 'الجزء ٢٢', surah: 33, surahNameAr: 'الأحزاب', ayah: 31 },
  { juz: 23, nameAr: 'الجزء ٢٣', surah: 36, surahNameAr: 'يس', ayah: 28 },
  { juz: 24, nameAr: 'الجزء ٢٤', surah: 39, surahNameAr: 'الزمر', ayah: 32 },
  { juz: 25, nameAr: 'الجزء ٢٥', surah: 41, surahNameAr: 'فصلت', ayah: 47 },
  { juz: 26, nameAr: 'الجزء ٢٦', surah: 46, surahNameAr: 'الأحقاف', ayah: 1 },
  { juz: 27, nameAr: 'الجزء ٢٧', surah: 51, surahNameAr: 'الذاريات', ayah: 31 },
  { juz: 28, nameAr: 'الجزء ٢٨', surah: 58, surahNameAr: 'المجادلة', ayah: 1 },
  { juz: 29, nameAr: 'الجزء ٢٩', surah: 67, surahNameAr: 'الملك', ayah: 1 },
  { juz: 30, nameAr: 'الجزء ٣٠', surah: 78, surahNameAr: 'النبأ', ayah: 1 },
];

interface SavedKhatmahState {
  targetDays: number;
  startDateIso: string;
  completedJuz: number[];
  completedCount: number;
}

function loadKhatmahState(): SavedKhatmahState {
  try {
    const raw = localStorage.getItem(KHATMAH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedKhatmahState>;
      return {
        targetDays: Math.min(180, Math.max(7, Number(parsed.targetDays) || 30)),
        startDateIso: parsed.startDateIso || new Date().toISOString().slice(0, 10),
        completedJuz: Array.isArray(parsed.completedJuz)
          ? parsed.completedJuz.filter((n) => n >= 1 && n <= 30)
          : [],
        completedCount: Math.max(0, Number(parsed.completedCount) || 0),
      };
    }
  } catch {
    // ignore
  }
  return {
    targetDays: 30,
    startDateIso: new Date().toISOString().slice(0, 10),
    completedJuz: [],
    completedCount: 0,
  };
}

interface QuranKhatmahPlannerProps {
  onJumpToMushaf: (surah: number, ayah: number, launchMode?: 'read_only' | 'read_and_listen') => void;
}

export const QuranKhatmahPlanner: React.FC<QuranKhatmahPlannerProps> = ({
  onJumpToMushaf,
}) => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [state, setState] = useState<SavedKhatmahState>(() => loadKhatmahState());
  const lastSavedPos = useMemo(() => loadLastQuranPosition(), []);

  useEffect(() => {
    try {
      localStorage.setItem(KHATMAH_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const completedSet = useMemo(() => new Set(state.completedJuz), [state.completedJuz]);
  const completedJuzCount = completedSet.size;
  const percentComplete = Math.round((completedJuzCount / 30) * 100);

  const pagesPerDay = Math.ceil(TOTAL_MUSHAF_PAGES / state.targetDays);
  const pagesPerPrayer = Math.max(1, Math.round((pagesPerDay / 5) * 10) / 10);

  const nextJuz = useMemo(() => {
    return JUZ_STARTS.find((j) => !completedSet.has(j.juz)) || JUZ_STARTS[0];
  }, [completedSet]);

  const estimatedEndDate = useMemo(() => {
    const base = new Date(`${state.startDateIso}T00:00:00`);
    const safeBase = Number.isNaN(base.getTime()) ? new Date() : base;
    const end = new Date(safeBase.getTime() + (state.targetDays - 1) * 86400000);
    return end.toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }, [state.startDateIso, state.targetDays, isAr]);

  const toggleJuz = (juzNum: number) => {
    setState((prev) => {
      const exists = prev.completedJuz.includes(juzNum);
      const next = exists
        ? prev.completedJuz.filter((n) => n !== juzNum)
        : [...prev.completedJuz, juzNum].sort((a, b) => a - b);
      const finishedAll = !exists && next.length === 30;
      return {
        ...prev,
        completedJuz: next,
        completedCount: finishedAll ? prev.completedCount + 1 : prev.completedCount,
      };
    });
  };

  const startNewKhatmah = () => {
    setState((prev) => ({
      ...prev,
      startDateIso: new Date().toISOString().slice(0, 10),
      completedJuz: [],
    }));
  };

  const handleDesignAchievementCard = () => {
    const mainText = isAr
      ? completedJuzCount === 30
        ? 'الحمد لله الذي بنعمته تتم الصالحات — أتممتُ ختم القرآن الكريم كاملاً.'
        : `بفضل الله أنجزتُ ${completedJuzCount} جزءاً من خطة ختم القرآن الكريم (${percentComplete}٪). اللهم ثبّتنا وأتمّ علينا الختم والقبول.`
      : completedJuzCount === 30
        ? 'Praise be to Allah — I have completed a full Khatmah of the Noble Quran.'
        : `By Allah’s grace, I have completed ${completedJuzCount} of 30 Juz (${percentComplete}%) in my Quran Khatmah plan.`;

    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'إنجاز خطة ختم القرآن' : 'Quran Khatmah Milestone',
        mainText,
        source: isAr ? 'موسوعة الزاهد — خطة ختم القرآن الكريم' : 'Al-Zahid — Quran Khatmah Plan',
        isQuranText: false,
      },
      navigate
    );
  };

  const presets = [
    { days: 15, ar: 'ختمة في ١٥ يوماً (جزآن يومياً)', en: '15 Days (2 Juz/day)' },
    { days: 30, ar: 'ختمة شهرية — ٣٠ يوماً (جزء يومياً)', en: '30 Days (1 Juz/day)' },
    { days: 60, ar: 'ختمة هادئة — ٦٠ يوماً (نصف جزء يومياً)', en: '60 Days (½ Juz/day)' },
  ];

  return (
    <div className="space-y-3">
      <PageBriefTipCard
        pageKey="quran_khatmah"
        titleAr="كيف تستخدم خطة ختم القرآن؟"
        titleEn="How to use the Khatmah Planner"
        bodyAr="اختر «اقرأ وردك اليومي» للقراءة الهادئة بلا صوتيات مع حفظ موضع توقفك تلقائياً، أو «اقرأ واستمع» للتلاوة مع خاصية التوقف للترديد خلف القارئ."
        bodyEn="Choose 'Read Daily Wird' for calm reading without audio clutter, or 'Read & Listen' to recite along with automatic Echo Repeat-After-Reciter pauses."
      />

      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
        {/* Emerald Progress Banner */}
        <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-6 space-y-4">
          <div className="flex flex-col gap-3">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[var(--zahed-gold)] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>{isAr ? 'خطة ختم القرآن الكريم' : 'Quran Khatmah Planner'}</span>
              </div>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold">
                {completedJuzCount === 30
                  ? isAr
                    ? 'مبارك! أتممت الختمة كاملة بفضل الله'
                    : 'Mubarak! You completed the full Khatmah'
                  : isAr
                    ? `وردك القادم: ${nextJuz.nameAr} (بداية من سورة ${nextJuz.surahNameAr})`
                    : `Next Portion: Juz ${nextJuz.juz} (Surah ${nextJuz.surahNameAr})`}
              </h2>
            </div>

            {/* Dual Daily Wird Launch Modes: Pure Reading vs Read & Listen with Echo Repeat Pause */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onJumpToMushaf(nextJuz.surah, nextJuz.ayah, 'read_only')}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 shadow-xs"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'اقرأ وردك اليومي (قراءة فقط)' : 'Read Daily Wird (Reading Only)'}</span>
              </button>

              <button
                type="button"
                onClick={() => onJumpToMushaf(nextJuz.surah, nextJuz.ayah, 'read_and_listen')}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white text-[var(--zahed-petrol)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-white/95 shadow-xs"
              >
                <Headphones className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'اقرأ واستمع (مع الترديد)' : 'Read & Listen (Echo Pause)'}</span>
              </button>

              <button
                type="button"
                onClick={handleDesignAchievementCard}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[var(--zahed-ivory)] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'صمّم إنجازك كبطاقة' : 'Share Achievement Card'}</span>
              </button>
            </div>

            {lastSavedPos && (
              <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[var(--zahed-ivory)]/95">
                  <History className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
                  <span>
                    {isAr
                      ? `آخر موضع توقّف محفوظ: سورة ${lastSavedPos.surahNameAr} · الآية ${lastSavedPos.ayahNumber}`
                      : `Last saved spot: Surah ${lastSavedPos.surahNameEn} · Ayah ${lastSavedPos.ayahNumber}`}
                  </span>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onJumpToMushaf(lastSavedPos.surahNumber, lastSavedPos.ayahNumber, 'read_only')}
                    className="px-2.5 py-1 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] font-bold cursor-pointer"
                  >
                    {isAr ? 'أكمل قراءة' : 'Resume Reading'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToMushaf(lastSavedPos.surahNumber, lastSavedPos.ayahNumber, 'read_and_listen')}
                    className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold cursor-pointer"
                  >
                    {isAr ? 'قراءة واستماع' : 'Listen'}
                  </button>
                </div>
              </div>
            )}
          </div>

        {/* Visual Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[var(--zahed-ivory)]/85 tabular-nums">
            <span>
              {isAr
                ? `تم إنجاز ${completedJuzCount} من ٣٠ جزءاً`
                : `${completedJuzCount} of 30 Juz completed`}
            </span>
            <span className="font-bold text-[var(--zahed-gold)]">{percentComplete}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--zahed-gold)] transition-all duration-300"
              style={{ width: `${percentComplete}%` }}
            />
          </div>
        </div>

        {/* Daily Breakdown Metrics */}
        <div className="grid grid-cols-3 gap-2.5 pt-1">
          <div className="rounded-xl bg-white/10 p-3 text-center">
            <div className="text-lg sm:text-xl font-bold text-[var(--zahed-gold)] tabular-nums">
              {pagesPerPrayer}
            </div>
            <div className="text-[11px] text-[var(--zahed-ivory)]/80">
              {isAr ? 'صفحة بعد كل صلاة' : 'Pages / Prayer'}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 text-center">
            <div className="text-lg sm:text-xl font-bold text-[var(--zahed-gold)] tabular-nums">
              {pagesPerDay}
            </div>
            <div className="text-[11px] text-[var(--zahed-ivory)]/80">
              {isAr ? 'صفحة يومياً' : 'Pages / Day'}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 text-center">
            <div className="text-xs sm:text-sm font-bold text-[var(--zahed-ivory)] truncate">
              {estimatedEndDate}
            </div>
            <div className="text-[11px] text-[var(--zahed-ivory)]/80">
              {isAr ? 'موعد الختم المتوقع' : 'Est. Completion'}
            </div>
          </div>
        </div>
      </div>

      {/* Plan Settings & 30-Juz Interactive Tracker */}
      <div className="p-4 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={presets.some((p) => p.days === state.targetDays) ? String(state.targetDays) : 'custom'}
              onChange={(e) => {
                if (e.target.value !== 'custom') {
                  setState((prev) => ({ ...prev, targetDays: Number(e.target.value) }));
                }
              }}
              aria-label={isAr ? 'مدة الختمة' : 'Khatmah Duration'}
              className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
            >
              {presets.map((p) => (
                <option key={p.days} value={String(p.days)}>
                  {isAr ? p.ar : p.en}
                </option>
              ))}
              <option value="custom">{isAr ? 'مدة مخصصة بالأيام' : 'Custom days'}</option>
            </select>

            <label className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <Calendar className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
              <span>{isAr ? 'عدد الأيام:' : 'Days:'}</span>
              <input
                type="number"
                min={7}
                max={180}
                value={state.targetDays}
                onChange={(e) =>
                  setState((prev) => ({
                    ...prev,
                    targetDays: Math.min(180, Math.max(7, Number(e.target.value) || 30)),
                  }))
                }
                className="w-16 h-9 px-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] text-center tabular-nums"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={startNewKhatmah}
            className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isAr ? 'بدء ختمة جديدة' : 'Start Fresh Khatmah'}</span>
          </button>
        </div>

        {/* 30 Juz Checklist Grid */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span className="font-bold text-[var(--text-primary)]">
              {isAr ? 'متابعة الأجزاء الثلاثين (اضغط لتحديد المنجز أو القراءة)' : '30-Juz Progress Tracker'}
            </span>
            {state.completedCount > 0 && (
              <span className="font-semibold text-[var(--accent-secondary)]">
                {isAr ? `ختمات سابقة: ${state.completedCount}` : `Completed Khatmahs: ${state.completedCount}`}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {JUZ_STARTS.map((item) => {
              const done = completedSet.has(item.juz);
              return (
                <div
                  key={item.juz}
                  className={`rounded-xl border p-2.5 transition-colors flex flex-col justify-between gap-2 ${
                    done
                      ? 'border-emerald-600/50 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleJuz(item.juz)}
                    className="flex items-center justify-between gap-1.5 text-start cursor-pointer w-full"
                  >
                    <span className="text-xs font-bold text-[var(--text-primary)]">
                      {isAr ? item.nameAr : `Juz ${item.juz}`}
                    </span>
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    )}
                  </button>

                  <div className="flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => onJumpToMushaf(item.surah, item.ayah, 'read_only')}
                      className="text-[11px] text-[var(--text-secondary)] hover:text-[var(--zahed-petrol)] dark:hover:text-[var(--zahed-gold)] text-start truncate cursor-pointer"
                    >
                      {isAr ? `${item.surahNameAr} (${item.ayah})` : `${item.surahNameAr} : ${item.ayah}`}
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToMushaf(item.surah, item.ayah, 'read_and_listen')}
                      title={isAr ? 'قراءة واستماع مع الترديد' : 'Read & Listen with Echo'}
                      aria-label={isAr ? 'قراءة واستماع' : 'Read & Listen'}
                      className="w-6 h-6 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-secondary)] hover:border-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Headphones className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};
