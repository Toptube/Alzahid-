import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Palette,
  RotateCcw,
  ShieldCheck,
  Heart,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  COMMUNITY_TRACKS,
  getCurrentScholarRank,
  getDailyChallengeQuestions,
  getTrackQuestions,
  loadCommunityProgress,
  recordQuizResult,
  type CommunityProgressState,
  type CommunityQuizQuestion,
  type CommunityTrackId,
} from '../../data/communityQuizBank';
import { getTodayKey } from '../../lib/dailyTasksService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  loadWorshipPrefs,
  playBeadTick,
  playCompletionChime,
  triggerGentleVibration,
  unlockAudioContext,
} from '../../lib/worshipAudioEngine';
import { FamilyCirclesPanel } from './FamilyCirclesPanel';

type CommunityTab = 'daily' | 'tracks' | 'circles' | 'profile';

interface ActiveQuizSession {
  mode: 'daily' | 'track';
  trackKey: string;
  titleAr: string;
  titleEn: string;
  questions: CommunityQuizQuestion[];
  currentIndex: number;
  selectedOption: number | null;
  score: number;
  finished: boolean;
}

interface AlZahidCommunityWorkspaceProps {
  initialTab?: CommunityTab;
}

export const AlZahidCommunityWorkspace: React.FC<AlZahidCommunityWorkspaceProps> = ({
  initialTab,
}) => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const todayKey = useMemo(() => getTodayKey(), []);
  const dailyQuestions = useMemo(() => getDailyChallengeQuestions(todayKey), [todayKey]);

  const [activeTab, setActiveTab] = useState<CommunityTab>(initialTab || 'daily');
  const [progress, setProgress] = useState<CommunityProgressState>(() => loadCommunityProgress());
  const [session, setSession] = useState<ActiveQuizSession | null>(null);
  const [pressedOption, setPressedOption] = useState<number | null>(null);

  React.useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  const todayRecord = progress.dailyHistory[todayKey] || null;
  const currentRank = useMemo(() => getCurrentScholarRank(progress.points), [progress.points]);
  const accuracyPct =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  const startDailyChallenge = () => {
    unlockAudioContext();
    const prefs = loadWorshipPrefs();
    if (prefs.soundEnabled) playBeadTick('tap');
    setSession({
      mode: 'daily',
      trackKey: `daily_${todayKey}`,
      titleAr: 'التحدي اليومي الموثّق',
      titleEn: 'Verified Daily Challenge',
      questions: dailyQuestions,
      currentIndex: 0,
      selectedOption: null,
      score: 0,
      finished: false,
    });
  };

  const startTrackQuiz = (trackId: CommunityTrackId | 'mixed') => {
    unlockAudioContext();
    const prefs = loadWorshipPrefs();
    if (prefs.soundEnabled) playBeadTick('tap');
    const questions = getTrackQuestions(trackId);
    const meta = COMMUNITY_TRACKS.find((t) => t.id === trackId);
    setSession({
      mode: 'track',
      trackKey: trackId,
      titleAr: meta ? `مسابقة ${meta.titleAr}` : 'الاختبار الشامل في المعرفة الإسلامية',
      titleEn: meta ? `${meta.titleEn} Competition` : 'Comprehensive Islamic Knowledge Test',
      questions,
      currentIndex: 0,
      selectedOption: null,
      score: 0,
      finished: false,
    });
  };

  const handleAnswerSelect = (optionIdx: number) => {
    if (!session || session.selectedOption !== null || session.finished) return;
    unlockAudioContext();
    const prefs = loadWorshipPrefs();
    const q = session.questions[session.currentIndex];
    const isCorrect = optionIdx === q.correctIndex;

    if (prefs.soundEnabled) {
      if (isCorrect) playCompletionChime();
      else playBeadTick('soft');
    }
    triggerGentleVibration(prefs.vibrateEnabled, isCorrect ? 22 : [12, 25, 12]);

    setSession({
      ...session,
      selectedOption: optionIdx,
      score: isCorrect ? session.score + 1 : session.score,
    });
  };

  const handleNextQuestion = () => {
    if (!session) return;
    const prefs = loadWorshipPrefs();
    if (prefs.soundEnabled) playBeadTick('tap');

    const isLast = session.currentIndex >= session.questions.length - 1;
    if (isLast) {
      const updated = recordQuizResult(progress, {
        mode: session.mode,
        trackKey: session.trackKey,
        score: session.score,
        total: session.questions.length,
        dateKey: todayKey,
      });
      setProgress(updated);
      if (prefs.soundEnabled) playCompletionChime();
      setSession({ ...session, finished: true });
    } else {
      setSession({
        ...session,
        currentIndex: session.currentIndex + 1,
        selectedOption: null,
      });
    }
  };

  const handleExportCertificateToStudio = (
    titleAr: string,
    titleEn: string,
    score: number,
    total: number
  ) => {
    const pct = Math.round((score / Math.max(1, total)) * 100);
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'شهادة إنجاز — مجتمع الزاهد' : 'Al-Zahid Community Achievement',
        mainText: isAr
          ? `أتممتُ «${titleAr}» بنتيجة ${score} من ${total} (${pct}%) · رتبتي الحالية: ${currentRank.titleAr}`
          : `Completed "${titleEn}" with ${score}/${total} (${pct}%) · Current Rank: ${currentRank.titleEn}`,
        source: isAr
          ? `سلسلة التحدي اليومي: ${progress.dailyStreak} يوم · موسوعة الزاهد`
          : `Daily Streak: ${progress.dailyStreak} days · Al-Zahid Encyclopedia`,
        isQuranText: false,
      },
      navigate
    );
  };

  const NextIcon = isAr ? ChevronLeft : ChevronRight;
  const completedDailyDaysCount = Object.keys(progress.dailyHistory).length;

  const milestones = [
    {
      id: 'first_daily',
      unlocked: completedDailyDaysCount >= 1,
      titleAr: 'بداية مثابرة',
      titleEn: 'First Daily Step',
      descAr: 'إتمام أول تحدٍ يومي موثّق',
      descEn: 'Complete your first daily challenge',
    },
    {
      id: 'streak_3',
      unlocked: progress.dailyStreak >= 3,
      titleAr: 'ثلاثية الالتزام',
      titleEn: '3-Day Streak',
      descAr: 'المحافظة على التحدي ٣ أيام متتالية',
      descEn: 'Maintain a 3-day daily streak',
    },
    {
      id: 'score_25',
      unlocked: progress.totalCorrect >= 25,
      titleAr: 'حافظ ٢٥ مسألة موثّقة',
      titleEn: '25 Verified Answers',
      descAr: 'الإجابة الصحيحة على ٢٥ سؤالاً موثّقاً',
      descEn: 'Answer 25 verified questions correctly',
    },
    {
      id: 'tracks_3',
      unlocked: Object.keys(progress.trackBestScores).length >= 3,
      titleAr: 'متعدد العلوم',
      titleEn: 'Multi-Disciplinary',
      descAr: 'خوض ٣ مسابقات تخصصية مختلفة',
      descEn: 'Complete 3 different scholarly tracks',
    },
    {
      id: 'perfect_round',
      unlocked:
        Object.values(progress.dailyHistory).some((d) => d.score === d.total) ||
        Object.values(progress.trackBestScores).some((t) => t.best === t.total),
      titleAr: 'العلامة الكاملة',
      titleEn: 'Perfect Score',
      descAr: 'تحقيق الدرجة النهائية في تحدٍ أو مسابقة',
      descEn: 'Achieve 100% in any challenge or track',
    },
    {
      id: 'scholar_points',
      unlocked: progress.points >= 400,
      titleAr: 'باحث موثّق',
      titleEn: 'Verified Researcher',
      descAr: 'جمع ٤٠٠ نقطة معرفية في مجتمع الزاهد',
      descEn: 'Earn 400 knowledge points',
    },
  ];

  // =========================================================================
  // ACTIVE QUIZ PLAYER VIEW (Shared by Daily Challenge & Track Competitions)
  // =========================================================================
  if (session) {
    if (session.finished) {
      const pct = Math.round((session.score / Math.max(1, session.questions.length)) * 100);
      const earnedPts = session.score * 20 + (session.score === session.questions.length ? 30 : 0);

      return (
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
          <div className="p-6 sm:p-8 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-center space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/50 text-[var(--zahed-gold)] inline-flex items-center justify-center">
              <Trophy className="w-7 h-7" />
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold">
              {pct >= 80
                ? isAr
                  ? 'ما شاء الله! نتيجة متميزة'
                  : 'MashaAllah! Outstanding Result'
                : pct >= 50
                  ? isAr
                    ? 'أحسنت! خطوة جميلة في طلب العلم'
                    : 'Well Done! Great Step in Learning'
                  : isAr
                    ? 'بارك الله في محاولتك — كل سؤال فائدة جديدة'
                    : 'Great Effort — Every Question Adds Knowledge'}
            </h2>
            <p className="text-sm text-[var(--zahed-ivory)]/85">
              {isAr ? session.titleAr : session.titleEn}
            </p>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <div className="text-xs text-[var(--text-muted)]">
                  {isAr ? 'النتيجة' : 'Score'}
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums mt-1">
                  {session.score} / {session.questions.length}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <div className="text-xs text-[var(--text-muted)]">
                  {isAr ? 'النقاط المكتسبة' : 'Points Earned'}
                </div>
                <div className="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
                  +{earnedPts}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                <div className="text-xs text-[var(--text-muted)]">
                  {isAr ? 'سلسلة اليومي' : 'Daily Streak'}
                </div>
                <div className="text-xl sm:text-2xl font-bold text-[var(--accent-secondary)] tabular-nums mt-1">
                  {progress.dailyStreak} {isAr ? 'يوم' : 'd'}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  handleExportCertificateToStudio(
                    session.titleAr,
                    session.titleEn,
                    session.score,
                    session.questions.length
                  )
                }
                className="h-11 px-5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Palette className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'صمّم نتيجتك كبطاقة في الاستوديو' : 'Design Result Card in Studio'}</span>
              </button>

              <button
                type="button"
                onClick={() => setSession(null)}
                className="h-11 px-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>{isAr ? 'العودة إلى مجتمع الزاهد' : 'Back to Community'}</span>
              </button>
            </div>
          </div>
        </section>
      );
    }

    const q = session.questions[session.currentIndex];
    const hasAnswered = session.selectedOption !== null;
    const isCorrectSelection = session.selectedOption === q.correctIndex;
    const trackMeta = COMMUNITY_TRACKS.find((t) => t.id === q.trackId);
    const options = isAr ? q.optionsAr : q.optionsEn;
    const progressPct = Math.round(
      ((session.currentIndex + (hasAnswered ? 1 : 0)) / session.questions.length) * 100
    );

    return (
      <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
        {/* Quiz Top Progress Header */}
        <div className="p-4 sm:p-5 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--zahed-gold)] break-words leading-snug">
                {isAr ? session.titleAr : session.titleEn}
                {trackMeta ? ` · ${isAr ? trackMeta.titleAr : trackMeta.titleEn}` : ''}
              </div>
              <div className="text-xs text-white/80 tabular-nums mt-0.5">
                {isAr
                  ? `السؤال ${session.currentIndex + 1} من ${session.questions.length} · رصيد الجولة: ${session.score}`
                  : `Question ${session.currentIndex + 1} of ${session.questions.length} · Score: ${session.score}`}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSession(null)}
              className="h-9 px-3 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer shrink-0"
            >
              {isAr ? 'إنهاء' : 'Exit'}
            </button>
          </div>

          <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full bg-[var(--zahed-gold)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question & 4 Options */}
        <div className="p-5 sm:p-7 space-y-5">
          <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-relaxed">
            {isAr ? q.questionAr : q.questionEn}
          </h3>

          <div className="space-y-2.5">
            {options.map((opt, idx) => {
              const isSelected = session.selectedOption === idx;
              const isCorrect = idx === q.correctIndex;
              const isPressed = pressedOption === idx && !hasAnswered;

              let stateStyle =
                'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]';
              if (isPressed) {
                stateStyle =
                  'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/20 scale-[0.99] text-[var(--text-primary)]';
              } else if (hasAnswered) {
                if (isCorrect) {
                  stateStyle =
                    'border-emerald-600 bg-emerald-600/12 text-emerald-900 dark:text-emerald-200 font-bold';
                } else if (isSelected && !isCorrect) {
                  stateStyle =
                    'border-red-500 bg-red-500/10 text-red-800 dark:text-red-300';
                } else {
                  stateStyle =
                    'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 text-[var(--text-muted)] opacity-70';
                }
              }

              const letterLabel = isAr ? ['أ', 'ب', 'ج', 'د'][idx] : ['A', 'B', 'C', 'D'][idx];

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnswered}
                  onPointerDown={() => setPressedOption(idx)}
                  onPointerUp={() => setPressedOption(null)}
                  onPointerLeave={() => setPressedOption(null)}
                  onClick={() => handleAnswerSelect(idx)}
                  className={`w-full text-start p-3.5 sm:p-4 rounded-xl border transition-all duration-100 flex items-center justify-between gap-3 ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${stateStyle}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg border border-current/25 inline-flex items-center justify-center text-xs font-bold shrink-0">
                      {letterLabel}
                    </span>
                    <span className="text-sm sm:text-base leading-snug">{opt}</span>
                  </div>

                  {hasAnswered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {hasAnswered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Scholarly Explanation + Verified Source */}
          {hasAnswered && (
            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)] p-4 space-y-2.5">
              <div
                className={`text-xs font-bold inline-flex items-center gap-1.5 ${
                  isCorrectSelection
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  {isCorrectSelection
                    ? isAr
                      ? 'إجابة صحيحة — بارك الله في علمك ✓'
                      : 'Correct Answer ✓'
                    : isAr
                      ? 'الفائدة الصحيحة الموثّقة:'
                      : 'Verified Explanation:'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                {isAr ? q.explanationAr : q.explanationEn}
              </p>
              <div className="text-[11px] font-semibold text-[var(--text-muted)] pt-1 border-t border-[var(--border-hairline)]">
                {isAr ? 'المصدر:' : 'Source:'} {isAr ? q.sourceAr : q.sourceEn}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="h-10 px-5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>
                    {session.currentIndex >= session.questions.length - 1
                      ? isAr
                        ? 'عرض النتيجة النهائية'
                        : 'View Final Result'
                      : isAr
                        ? 'السؤال التالي'
                        : 'Next Question'}
                  </span>
                  <NextIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  // =========================================================================
  // MAIN COMMUNITY HUB (3 CLEAN TABS: DAILY CHALLENGE · TRACK QUIZZES · RANK)
  // =========================================================================
  const rankProgressPct =
    currentRank.nextPoints !== null
      ? Math.min(
          100,
          Math.round(
            ((progress.points - currentRank.minPoints) /
              Math.max(1, currentRank.nextPoints - currentRank.minPoints)) *
              100
          )
        )
      : 100;

  return (
    <section
      aria-label={isAr ? 'مجتمع الزاهد — التحدي اليومي والمسابقات الموثّقة' : 'Al-Zahid Community'}
      className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden"
    >
      {/* Clean Petrol Header + Live Streak/Rank Summary + 3-Tab Switcher */}
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? '٤٠ سؤالاً موثّقاً بالآيات والصحاح · تحدٍ يومي متجدد ومسابقات تخصصية'
                  : '40 Authenticated Questions · Daily Challenge & Scholarly Tracks'}
              </span>
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold mt-0.5">
              {isAr ? 'مجتمع الزاهد — التحدي اليومي والمسابقات' : 'Al-Zahid Community & Quizzes'}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold tabular-nums">
            <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 inline-flex items-center gap-1.5 text-[var(--zahed-gold)]">
              <Flame className="w-3.5 h-3.5" />
              <span>{isAr ? `${progress.dailyStreak} يوم` : `${progress.dailyStreak}d`}</span>
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 inline-flex items-center gap-1.5 text-white">
              <Trophy className="w-3.5 h-3.5 text-[var(--zahed-gold)]" />
              <span>{isAr ? `${progress.points} نقطة` : `${progress.points} pts`}</span>
            </span>
          </div>
        </div>

        {/* 4 Clean Segmented Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl bg-black/25">
          {[
            { id: 'daily' as CommunityTab, ar: 'التحدي اليومي', en: 'Daily Challenge' },
            { id: 'tracks' as CommunityTab, ar: 'مسابقات التخصصات', en: 'Track Quizzes' },
            { id: 'circles' as CommunityTab, ar: 'حلقات العائلة', en: 'Family Circles' },
            { id: 'profile' as CommunityTab, ar: 'إنجازاتي ورتبتي', en: 'My Rank' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`h-10 px-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer break-words leading-snug ${
                activeTab === t.id
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {isAr ? t.ar : t.en}
            </button>
          ))}
        </div>
      </div>

      {/* ===================== TAB 3: FAMILY KHATMAH & DHIKR CIRCLES ===================== */}
      {activeTab === 'circles' && <FamilyCirclesPanel />}

      {/* ===================== TAB 1: DAILY CHALLENGE ===================== */}
      {activeTab === 'daily' && (
        <div className="p-5 sm:p-7 space-y-5">
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[var(--accent-secondary)] tabular-nums">
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span>
                  {isAr ? `تحدي اليوم · ${todayKey}` : `Today’s Challenge · ${todayKey}`}
                </span>
              </div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {todayRecord
                  ? isAr
                    ? `أتممت تحدي اليوم بنجاح (${todayRecord.score} من ${todayRecord.total}) ✓`
                    : `Completed Today’s Challenge (${todayRecord.score}/${todayRecord.total}) ✓`
                  : isAr
                    ? '٥ أسئلة موثّقة من ٥ علوم إسلامية — تختبر معرفتك في دقيقتين'
                    : '5 Verified Questions Across 5 Islamic Disciplines'}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {isAr
                  ? 'يتجدد التحدي تلقائياً كل يوم بسؤال من القرآن، والسيرة، والحديث، والفقه، والعقيدة، مع التوثيق والشرح الفوري لكل إجابة.'
                  : 'Refreshes every day with one verified question each from Quran, Seerah, Hadith, Fiqh, and Creed—with instant scholarly citations.'}
              </p>
            </div>

            <div className="flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={startDailyChallenge}
                className="h-11 px-6 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {todayRecord
                    ? isAr
                      ? 'إعادة التحدي للمراجعة'
                      : 'Replay for Practice'
                    : isAr
                      ? 'ابدأ تحدي اليوم الآن'
                      : 'Start Daily Challenge'}
                </span>
              </button>

              {todayRecord && (
                <button
                  type="button"
                  onClick={() =>
                    handleExportCertificateToStudio(
                      'التحدي اليومي الموثّق',
                      'Verified Daily Challenge',
                      todayRecord.score,
                      todayRecord.total
                    )
                  }
                  className="h-10 px-4 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                  <span>{isAr ? 'صمّم نتيجتك كبطاقة' : 'Design Result Card'}</span>
                </button>
              )}
            </div>
          </div>

          {/* 5 Tracks Included in Today's Challenge */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {COMMUNITY_TRACKS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => startTrackQuiz(tr.id)}
                className="text-start p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 hover:border-[var(--zahed-gold)] transition-colors cursor-pointer space-y-1"
              >
                <div className="text-xs font-bold text-[var(--text-primary)]">
                  {isAr ? tr.titleAr : tr.titleEn}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {isAr ? '٨ أسئلة موثّقة' : '8 verified Qs'}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ===================== TAB 2: TRACK COMPETITIONS ===================== */}
      {activeTab === 'tracks' && (
        <div className="p-5 sm:p-7 space-y-5">
          {/* Featured Comprehensive Test Card */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface-subtle)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[var(--accent-secondary)]">
                {isAr ? 'تحدي موسوعي شامل' : 'Comprehensive Challenge'}
              </div>
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {isAr ? 'الاختبار الشامل في المعرفة الإسلامية (١٠ أسئلة متنوعة)' : 'Comprehensive Islamic Knowledge Quiz (10 Mixed Qs)'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {isAr
                  ? 'يجمع سؤالين عشوائيين من كل تخصص مع رصيد نقاط مضاعف عند تحقيق الدرجة الكاملة.'
                  : 'Draws 2 fresh questions from each discipline with bonus points for a perfect round.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => startTrackQuiz('mixed')}
              className="h-11 px-5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Trophy className="w-4 h-4" />
              <span>{isAr ? 'ابدأ الاختبار الشامل' : 'Start Mixed Test'}</span>
            </button>
          </div>

          {/* 5 Specialized Scholarly Tracks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {COMMUNITY_TRACKS.map((track) => {
              const bestRec = progress.trackBestScores[track.id];
              return (
                <div
                  key={track.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/65 p-4 sm:p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                        {isAr ? track.titleAr : track.titleEn}
                      </h4>
                      {bestRec && (
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {isAr
                            ? `أعلى نتيجة: ${bestRec.best}/${bestRec.total}`
                            : `Best: ${bestRec.best}/${bestRec.total}`}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {isAr ? track.subtitleAr : track.subtitleEn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
                    <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                      {isAr ? '٨ أسئلة موثّقة بالمصدر' : '8 cited questions'}
                    </span>
                    <button
                      type="button"
                      onClick={() => startTrackQuiz(track.id)}
                      className="h-9 px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{isAr ? 'ابدأ المسابقة' : 'Start Quiz'}</span>
                      <NextIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================== TAB 3: MY RANK & ACHIEVEMENTS ===================== */}
      {activeTab === 'profile' && (
        <div className="p-5 sm:p-7 space-y-6">
          {/* Current Scholarly Rank & Progress */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] inline-flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">
                    {isAr ? 'رتبتك المعرفية الحالية' : 'Current Scholarly Rank'}
                  </div>
                  <div className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                    {isAr ? currentRank.titleAr : currentRank.titleEn}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleExportCertificateToStudio(
                    `رتبة ${currentRank.titleAr}`,
                    `Rank: ${currentRank.titleEn}`,
                    progress.totalCorrect,
                    Math.max(1, progress.totalAnswered)
                  )
                }
                className="h-10 px-4 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                <span>{isAr ? 'صمّم بطاقة رتبتي' : 'Design Rank Card'}</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)] tabular-nums">
                <span>
                  {isAr ? `رصيدك: ${progress.points} نقطة` : `Points: ${progress.points}`}
                </span>
                <span>
                  {currentRank.nextPoints !== null
                    ? isAr
                      ? `الرتبة التالية عند ${currentRank.nextPoints} نقطة`
                      : `Next rank at ${currentRank.nextPoints} pts`
                    : isAr
                      ? 'بلغت أعلى رتبة في مجتمع الزاهد ✓'
                      : 'Highest Rank Achieved ✓'}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[var(--border-hairline)] overflow-hidden">
                <div
                  className="h-full bg-[var(--zahed-gold)] transition-all duration-300"
                  style={{ width: `${rankProgressPct}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[var(--border-hairline)] text-center">
              <div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {isAr ? 'دقة الإجابات' : 'Accuracy'}
                </div>
                <div className="text-lg font-bold text-[var(--text-primary)] tabular-nums">
                  {accuracyPct}%
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {isAr ? 'إجابات صحيحة' : 'Correct'}
                </div>
                <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {progress.totalCorrect}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {isAr ? 'مسابقات مكتملة' : 'Completed'}
                </div>
                <div className="text-lg font-bold text-[var(--accent-secondary)] tabular-nums">
                  {progress.quizzesCompleted}
                </div>
              </div>
            </div>
          </div>

          {/* 6 Honors & Milestones */}
          <div className="space-y-3">
            <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
              {isAr ? 'أوسمة الإنجاز العلمي' : 'Knowledge Milestones'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {milestones.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border p-3.5 space-y-1 ${
                    m.unlocked
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/10'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/40 opacity-65'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">
                      {isAr ? m.titleAr : m.titleEn}
                    </span>
                    {m.unlocked && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    {isAr ? m.descAr : m.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
