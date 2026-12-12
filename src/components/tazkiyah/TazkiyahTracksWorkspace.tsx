import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Circle,
  Compass,
  HeartHandshake,
  Palette,
  RotateCcw,
  Heart,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WORKSPACE_LOCALES } from '../../i18n/workspaceLocales';
import { TAZKIYAH_TRACKS, type TazkiyahTrack } from '../../data/tazkiyahTracksData';
import { parseQuranRefFromSource } from '../../lib/humanAdhkarAudioService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

const STORAGE_KEY = 'zahed_tazkiyah_tracks_progress_v1';

type ProgressMap = Record<string, number[]>; // trackId -> completed day numbers [1..7]

function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ProgressMap) : {};
  } catch {
    return {};
  }
}

function saveProgress(map: ProgressMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export const TazkiyahTracksWorkspace: React.FC = () => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const copy = WORKSPACE_LOCALES[locale].tazkiyah;

  const [selectedTrackId, setSelectedTrackId] = useState<string>(TAZKIYAH_TRACKS[0].id);
  const [progress, setProgress] = useState<ProgressMap>(() => loadProgress());
  const [justSavedDay, setJustSavedDay] = useState<number | null>(null);

  const activeTrack: TazkiyahTrack = useMemo(
    () => TAZKIYAH_TRACKS.find((t) => t.id === selectedTrackId) || TAZKIYAH_TRACKS[0],
    [selectedTrackId]
  );

  const completedDays = progress[activeTrack.id] || [];
  const completedCount = completedDays.length;
  const pct = Math.round((completedCount / activeTrack.days.length) * 100);
  const isTrackFinished = completedCount >= activeTrack.days.length;

  const totalCompletedAcrossAll = useMemo(
    () => Object.values(progress).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0),
    [progress]
  );

  const toggleDayDone = (dayNum: number) => {
    setProgress((prev) => {
      const current = prev[activeTrack.id] || [];
      const exists = current.includes(dayNum);
      const nextDays = exists
        ? current.filter((d) => d !== dayNum)
        : [...current, dayNum].sort((a, b) => a - b);
      const next = { ...prev, [activeTrack.id]: nextDays };
      saveProgress(next);
      if (!exists) {
        setJustSavedDay(dayNum);
        window.setTimeout(() => setJustSavedDay(null), 1600);
      }
      return next;
    });
  };

  const resetActiveTrack = () => {
    setProgress((prev) => {
      const next = { ...prev, [activeTrack.id]: [] };
      saveProgress(next);
      return next;
    });
  };

  const designAchievementCard = () => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr
          ? isTrackFinished
            ? 'إنجاز مسار التزكية العملية (٧ أيام) · الزاهد'
            : 'تذكرة تزكية وأخلاق · الزاهد'
          : isTrackFinished
            ? '7-Day Character Track Completed · Al-Zahid'
            : 'Practical Character Reflection · Al-Zahid',
        mainText: isAr
          ? `﴿${activeTrack.anchorVerseAr}﴾`
          : `"${activeTrack.anchorVerseEn}"`,
        source: isAr
          ? `${activeTrack.titleAr} — ${activeTrack.anchorVerseRefAr}`
          : `${activeTrack.titleEn} — Al-Zahid Tazkiyah`,
        isQuranText: isAr,
      },
      navigate
    );
  };

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 bg-gradient-to-br from-[var(--zahed-petrol)] to-[#0b2530] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-gold)]">
              <HeartHandshake className="w-4 h-4 shrink-0" />
              <span>{copy.badge}</span>
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold">
              {isAr ? activeTrack.titleAr : activeTrack.titleEn}
            </h2>
            <p className="text-xs sm:text-sm text-white/80">
              {isAr ? activeTrack.subtitleAr : activeTrack.subtitleEn}
            </p>
          </div>

          <div className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2 text-center shrink-0">
            <div className="text-xs font-bold text-[var(--zahed-gold)] tabular-nums">
              {copy.totalCompleted(totalCompletedAcrossAll, TAZKIYAH_TRACKS.length * 7)}
            </div>
          </div>
        </div>

        {/* Clean Track Dropdown + Progress Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
          <select
            value={selectedTrackId}
            onChange={(e) => setSelectedTrackId(e.target.value)}
            aria-label={copy.selectTrackLabel}
            className="h-11 px-3 rounded-xl border border-white/25 bg-[#0b222d] text-white text-xs sm:text-sm font-bold"
          >
            {TAZKIYAH_TRACKS.map((tr) => {
              const done = (progress[tr.id] || []).length;
              return (
                <option key={tr.id} value={tr.id}>
                  {isAr
                    ? `${tr.titleAr} (${done}/٧)`
                    : `${tr.titleEn} (${done}/7)`}
                </option>
              );
            })}
          </select>

          {/* Progress Bar */}
          <div className="rounded-xl bg-black/25 border border-white/15 px-3.5 py-2 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 text-[var(--zahed-gold)]">
                <Compass className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? `تقدّمك في المسار: ${completedCount} من ٧ أيام`
                    : `Track Progress: ${completedCount} of 7 days`}
                </span>
              </span>
              <span className="tabular-nums">{pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[var(--zahed-gold)] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Anchor Quranic Verse with Real Sheikh Muhammad Jibril Recitation */}
        <div className="rounded-xl bg-white/10 border border-[var(--zahed-gold)]/35 px-4 py-3 text-center space-y-2">
          <p dir="rtl" className="font-scripture text-xl sm:text-2xl text-[var(--zahed-ivory)] leading-relaxed">
            ﴿{activeTrack.anchorVerseAr}﴾
          </p>
          {!isAr && (
            <p dir="ltr" className="text-xs text-white/85">
              {activeTrack.anchorVerseEn}
            </p>
          )}
          <div className="flex items-center justify-center gap-2 pt-0.5">
            <p className="text-[11px] text-[var(--zahed-gold)] font-semibold">
              {activeTrack.anchorVerseRefAr}
            </p>
            <SpeakArabicButton
              id={`tazkiyah-anchor-${activeTrack.id}`}
              textAr={activeTrack.anchorVerseAr}
              quranRef={parseQuranRefFromSource(activeTrack.anchorVerseRefAr) || undefined}
              compact
            />
          </div>
        </div>
      </div>

      {/* 7-Day Interactive Checklist Body */}
      <div className="p-4 sm:p-6 space-y-4">
        {isTrackFinished && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Award className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <div className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  {isAr
                    ? 'ما شاء الله! أتممت مسار الـ ٧ أيام بنجاح'
                    : 'MashaAllah! You completed this 7-day track'}
                </div>
                <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80">
                  {isAr
                    ? 'ثبّت الله خطاك وزادك من فضله — يمكنك تصميم بطاقة إنجاز أو الانتقال لمسار جديد.'
                    : 'May Allah make it steady in your life — design a card or begin the next track.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={designAchievementCard}
              className="h-9 px-3.5 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{isAr ? 'صمّم بطاقة إنجاز' : 'Design Achievement Card'}</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-3">
          {activeTrack.days.map((item) => {
            const done = completedDays.includes(item.day);
            const isJustSaved = justSavedDay === item.day;
            return (
              <article
                key={item.day}
                className={`rounded-xl border p-4 transition-colors space-y-2.5 ${
                  done
                    ? 'border-emerald-500/45 bg-emerald-50/50 dark:bg-emerald-950/20'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] text-xs font-bold inline-flex items-center justify-center tabular-nums shrink-0">
                      {item.day}
                    </span>
                    <h3 className="font-editorial text-base font-bold text-[var(--text-primary)]">
                      {copy.dayLabel(item.day)}: {isAr ? item.titleAr : item.titleEn}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <SpeakArabicButton
                      id={`tazkiyah-day-${activeTrack.id}-${item.day}`}
                      textAr={
                        isAr
                          ? `${copy.dayLabel(item.day)}: ${item.titleAr}. الورد اليومي: ${item.wirdAr}. موقف نبوي: ${item.propheticMomentAr}. التدريب العملي لليوم: ${item.exerciseAr}`
                          : `${copy.dayLabel(item.day)}: ${item.titleEn}. Daily Wird: ${item.wirdEn}. Prophetic Example: ${item.propheticMomentEn}. Today's Practical Action: ${item.exerciseEn}`
                      }
                      speechLang={lang}
                      voiceStyle="dua"
                      compact
                    />

                    <button
                      type="button"
                      onClick={() => toggleDayDone(item.day)}
                      className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                        isJustSaved
                          ? 'bg-emerald-600 text-white scale-105'
                          : done
                            ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
                            : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-[var(--text-muted)]" />
                      )}
                      <span>
                        {isJustSaved
                          ? copy.savedToast
                          : done
                            ? copy.doneLabel
                            : copy.markDone}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs leading-relaxed">
                  <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3 space-y-1">
                    <div className="font-bold text-[var(--accent-secondary)]">
                      {isAr ? 'الورد اليومي' : 'Daily Wird'}
                    </div>
                    <p className="text-[var(--text-primary)]">{isAr ? item.wirdAr : item.wirdEn}</p>
                  </div>

                  <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3 space-y-1">
                    <div className="font-bold text-[var(--accent-secondary)]">
                      {isAr ? 'موقف نبوي / أثر' : 'Prophetic Example'}
                    </div>
                    <p className="text-[var(--text-secondary)]">
                      {isAr ? item.propheticMomentAr : item.propheticMomentEn}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--accent-gold-line)] p-3 space-y-1">
                    <div className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5" />
                      <span>{isAr ? 'التدريب العملي لليوم' : 'Today’s Practical Action'}</span>
                    </div>
                    <p className="text-[var(--text-primary)] font-medium">
                      {isAr ? item.exerciseAr : item.exerciseEn}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quiet Bottom Actions */}
        <div className="pt-2 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={designAchievementCard}
            className="min-h-[38px] px-3.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Palette className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
            <span>{copy.designCard}</span>
          </button>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={resetActiveTrack}
              className="min-h-[38px] px-3 rounded-xl text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{copy.resetTrack}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
