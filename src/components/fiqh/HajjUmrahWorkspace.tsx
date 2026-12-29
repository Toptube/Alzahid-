import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Compass,
  MapPin,
  Palette,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  HAJJ_STEPS,
  IHRAM_PERMITTED,
  IHRAM_PROHIBITIONS,
  MANASIK_PROGRESS_KEY,
  MIQAT_LOCATIONS,
  SAI_ROUND_DUAS,
  TAWAF_ROUND_DUAS,
  UMRAH_STEPS,
  type ManasikStep,
} from '../../data/hajjUmrahData';
import { WORKSPACE_LOCALES } from '../../i18n/workspaceLocales';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  loadWorshipPrefs,
  playBeadTick,
  playCompletionChime,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import {
  getOfflineSpeechSnapshot,
  setOfflineSpeechSpeed,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  type OfflineSpeechSnapshot,
} from '../../lib/offlineSpeechService';

type ManasikMode = 'umrah' | 'hajj' | 'counter' | 'rules';

function loadCompletedStepIds(): string[] {
  try {
    const raw = localStorage.getItem(MANASIK_PROGRESS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveCompletedStepIds(ids: string[]): void {
  try {
    localStorage.setItem(MANASIK_PROGRESS_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export const HajjUmrahWorkspace: React.FC = () => {
  const { locale, lang, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = WORKSPACE_LOCALES[locale].hajj;

  const [mode, setMode] = useState<ManasikMode>('umrah');
  const [doneIds, setDoneIds] = useState<string[]>(() => loadCompletedStepIds());
  const [justSavedStepId, setJustSavedStepId] = useState<string | null>(null);

  // Live 7-round Tawaf / Sa'i counter state
  const [counterKind, setCounterKind] = useState<'tawaf' | 'sai'>('tawaf');
  const [roundCount, setRoundCount] = useState<number>(0);

  // Offline voice pronunciation state
  const [speechSnap, setSpeechSnap] = useState<OfflineSpeechSnapshot>(() =>
    getOfflineSpeechSnapshot()
  );

  useEffect(() => {
    const unsub = subscribeOfflineSpeech(setSpeechSnap);
    return () => {
      unsub();
      stopOfflineSpeech();
    };
  }, []);

  const activeSteps: ManasikStep[] = mode === 'hajj' ? HAJJ_STEPS : UMRAH_STEPS;
  const completedInActive = useMemo(
    () => activeSteps.filter((s) => doneIds.includes(s.id)).length,
    [activeSteps, doneIds]
  );

  const toggleStep = (stepId: string) => {
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    setDoneIds((prev) => {
      const exists = prev.includes(stepId);
      const next = exists ? prev.filter((id) => id !== stepId) : [...prev, stepId];
      saveCompletedStepIds(next);
      if (!exists) {
        if (prefs.soundEnabled) playBeadTick('tap');
        triggerGentleVibration(prefs.vibrateEnabled, 16);
        setJustSavedStepId(stepId);
        window.setTimeout(() => setJustSavedStepId((c) => (c === stepId ? null : c)), 1600);
      }
      return next;
    });
  };

  const resetActiveChecklist = () => {
    const idsToDrop = new Set(activeSteps.map((s) => s.id));
    setDoneIds((prev) => {
      const next = prev.filter((id) => !idsToDrop.has(id));
      saveCompletedStepIds(next);
      return next;
    });
  };

  const handleTapCounter = () => {
    const prefs = loadWorshipPrefs();
    unlockAudioContext();
    setRoundCount((prev) => {
      if (prev >= 7) return 7;
      const next = prev + 1;
      if (next === 7) {
        if (prefs.soundEnabled) playCompletionChime();
        triggerGentleVibration(prefs.vibrateEnabled, [30, 50, 30]);
      } else {
        if (prefs.soundEnabled) playBeadTick('bead');
        triggerGentleVibration(prefs.vibrateEnabled, 16);
      }
      return next;
    });
  };

  const activeRoundDua = useMemo(() => {
    const list = counterKind === 'tawaf' ? TAWAF_ROUND_DUAS : SAI_ROUND_DUAS;
    const idx = Math.min(list.length - 1, Math.max(0, roundCount === 0 ? 0 : roundCount - 1));
    return list[idx];
  }, [counterKind, roundCount]);

  const designDuaCard = (titleAr: string, titleEn: string, duaAr: string, duaEn: string) => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? `من أدعية الحج والعمرة · ${titleAr}` : `Hajj & Umrah Dua · ${titleEn}`,
        mainText: isAr ? `«${duaAr}»` : `"${duaEn}"`,
        source: isAr ? 'دليل المناسك — موسوعة الزاهد الإسلامية' : 'Pilgrimage Guide — Al-Zahid Encyclopedia',
        isQuranText: false,
      },
      navigate
    );
  };

  return (
    <div className="space-y-5">
      {/* Compact Header & 4-Mode Switcher */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-4 sm:p-6 space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-gold)]">
            <Compass className="w-3.5 h-3.5" />
            <span>{copy.badge}</span>
          </div>
          <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
            {copy.title}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/80 leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-black/25">
          {[
            { id: 'umrah' as ManasikMode, label: copy.modeUmrah },
            { id: 'hajj' as ManasikMode, label: copy.modeHajj },
            { id: 'counter' as ManasikMode, label: copy.modeCounter },
            { id: 'rules' as ManasikMode, label: copy.modeRules },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`min-h-[40px] px-2.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer break-words leading-snug ${
                mode === tab.id
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* MODE 1 & 2: UMRAH / HAJJ STEP-BY-STEP CHECKLIST */}
      {(mode === 'umrah' || mode === 'hajj') && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] tabular-nums">
              {copy.progressLabel(completedInActive, activeSteps.length)}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {speechSnap.supported && (
                <button
                  type="button"
                  onClick={() =>
                    setOfflineSpeechSpeed(speechSnap.speed === 'slow' ? 'normal' : 'slow')
                  }
                  className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] whitespace-nowrap cursor-pointer"
                >
                  {speechSnap.speed === 'slow'
                    ? isAr
                      ? 'سرعة النطق: بطيء للتعلم'
                      : 'Voice: Slow'
                    : isAr
                      ? 'سرعة النطق: عادي'
                      : 'Voice: Normal'}
                </button>
              )}
              <button
                type="button"
                onClick={resetActiveChecklist}
                className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{copy.resetChecklist}</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {activeSteps.map((step) => {
              const isDone = doneIds.includes(step.id);
              const isJustSaved = justSavedStepId === step.id;

              return (
                <div
                  key={step.id}
                  className={`rounded-2xl border p-4 sm:p-5 space-y-3 transition-colors ${
                    isDone
                      ? 'border-emerald-500/50 bg-emerald-500/5'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 flex-1 min-w-[200px]">
                      <div className="text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                        #{step.order} · {copy.rulingLabel}
                      </div>
                      <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                        {isAr ? step.titleAr : step.titleEn}
                      </h4>
                      <p className="text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {isAr ? step.rulingAr : step.rulingEn}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleStep(step.id)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-all ${
                        isJustSaved
                          ? 'border-emerald-500 bg-emerald-600 text-white shadow-md'
                          : isDone
                            ? 'border-emerald-500/60 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                      }`}
                    >
                      {isJustSaved ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>{copy.savedToast}</span>
                        </>
                      ) : isDone ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{copy.stepCompleted}</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-4 h-4" />
                          <span>{copy.markStepDone}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {isAr ? step.detailsAr : step.detailsEn}
                  </p>

                  <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                        {copy.duaLabel}
                      </div>
                      <p className="font-editorial text-sm sm:text-base text-[var(--text-primary)] leading-relaxed" dir="rtl">
                        {step.duaAr}
                      </p>
                      {!isAr && (
                        <p className="text-xs text-[var(--text-secondary)]">{step.duaEn}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <SpeakArabicButton id={`manasik_step_${step.id}`} textAr={step.duaAr} />
                      <button
                        type="button"
                        onClick={() =>
                          designDuaCard(step.titleAr, step.titleEn, step.duaAr, step.duaEn)
                        }
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        <Palette className="w-3.5 h-3.5" />
                        <span>{copy.designDuaCard}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 3: LIVE 7-ROUND TAWAF & SA'I COUNTER */}
      {mode === 'counter' && (
        <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setCounterKind('tawaf');
                setRoundCount(0);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                counterKind === 'tawaf'
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
              }`}
            >
              {copy.counterTawaf}
            </button>
            <button
              type="button"
              onClick={() => {
                setCounterKind('sai');
                setRoundCount(0);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                counterKind === 'sai'
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
              }`}
            >
              {copy.counterSai}
            </button>
          </div>

          {/* 7-Step Visual Dot Tracker */}
          <div className="grid grid-cols-7 gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => {
              const reached = roundCount >= n;
              return (
                <div
                  key={n}
                  className={`h-10 rounded-xl border flex items-center justify-center text-xs sm:text-sm font-bold tabular-nums transition-all ${
                    reached
                      ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                  }`}
                >
                  {reached ? <Check className="w-4 h-4" /> : n}
                </div>
              );
            })}
          </div>

          {/* Large Mobile-Friendly Tap Surface */}
          <div className="flex flex-col items-center gap-4 py-2">
            <button
              type="button"
              data-no-global-tick="true"
              onClick={handleTapCounter}
              className={`w-48 h-48 sm:w-52 sm:h-52 rounded-full border-4 flex flex-col items-center justify-center gap-1.5 text-center px-4 cursor-pointer select-none active:scale-95 transition-all shadow-lg ${
                roundCount >= 7
                  ? 'border-emerald-400 bg-emerald-600 text-white'
                  : 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:brightness-110'
              }`}
            >
              <span className="font-editorial text-5xl font-bold tabular-nums">
                {roundCount} / 7
              </span>
              <span className="text-xs font-bold opacity-90">
                {roundCount >= 7 ? copy.stepCompleted : copy.tapToCount}
              </span>
            </button>

            <div className="text-center space-y-1">
              <div className="text-sm font-bold text-[var(--text-primary)]">
                {roundCount >= 7 ? copy.completedAll7 : copy.roundLabel(roundCount)}
              </div>
              <button
                type="button"
                onClick={() => setRoundCount(0)}
                className="min-h-[36px] px-3.5 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{copy.resetCounter}</span>
              </button>
            </div>
          </div>

          {/* Round-Specific Authentic Dua Card */}
          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>{isAr ? activeRoundDua.titleAr : activeRoundDua.titleEn}</span>
              </span>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <SpeakArabicButton
                  id={`manasik_round_${counterKind}_${roundCount}`}
                  textAr={activeRoundDua.duaAr}
                />
                <button
                  type="button"
                  onClick={() =>
                    designDuaCard(
                      activeRoundDua.titleAr,
                      activeRoundDua.titleEn,
                      activeRoundDua.duaAr,
                      activeRoundDua.duaEn
                    )
                  }
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>{copy.designDuaCard}</span>
                </button>
              </div>
            </div>

            <p className="font-editorial text-base sm:text-lg text-[var(--text-primary)] leading-relaxed" dir="rtl">
              {activeRoundDua.duaAr}
            </p>
            {!isAr && (
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {activeRoundDua.duaEn}
              </p>
            )}

            {counterKind === 'tawaf' && (
              <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                <div className="space-y-0.5">
                  <div className="font-bold text-[var(--accent-secondary)]">{copy.ruknYamaniLabel}:</div>
                  <p className="font-editorial text-sm text-[var(--text-primary)]" dir="rtl">
                    ﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾
                  </p>
                </div>
                <SpeakArabicButton
                  id="manasik_rukn_yamani"
                  textAr="ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار"
                  quranRef={{ surah: 2, fromAyah: 201 }}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 4: MIQATS & IHRAM PROHIBITIONS */}
      {mode === 'rules' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-3">
            <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[var(--accent-secondary)]" />
              <span>{copy.miqatsHeading}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {MIQAT_LOCATIONS.map((m) => (
                <div
                  key={m.id}
                  className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      {isAr ? m.nameAr : m.nameEn}
                    </span>
                    <span className="text-[11px] font-bold text-[var(--text-muted)] tabular-nums">
                      ~{m.distanceKm} km
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isAr ? m.forRegionsAr : m.forRegionsEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-2.5">
              <h4 className="font-editorial text-base font-bold text-[var(--text-primary)]">
                {copy.prohibitionsHeading}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed list-disc ps-5">
                {IHRAM_PROHIBITIONS.map((item, idx) => (
                  <li key={idx}>{isAr ? item.ar : item.en}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/5 p-4 sm:p-5 space-y-2.5">
              <h4 className="font-editorial text-base font-bold text-[var(--text-primary)]">
                {copy.permittedHeading}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed list-disc ps-5">
                {IHRAM_PERMITTED.map((item, idx) => (
                  <li key={idx}>{isAr ? item.ar : item.en}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Scholarly Authority Footer */}
      <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/60 p-3.5 flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
        <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
        <span>{copy.scholarlyNote}</span>
      </div>
    </div>
  );
};
