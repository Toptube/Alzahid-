import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Palette,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  PROPHETIC_ADAB_QUIZ_QUESTIONS,
  PROPHETIC_ADAB_QUIZ_UI_9,
} from '../../data/propheticAdabQuizData';
import { formatDigits } from '../../lib/arabicDigits';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';
import { ShareDirectLinkButton } from '../common/ShareDirectLinkButton';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

export type AdabQuizFilterMode = 'all' | 'kids' | 'youth_adult';

interface PropheticAdabQuizPanelProps {
  defaultAudience?: AdabQuizFilterMode;
  onOpenChapter?: (chapterId: string) => void;
  onCompleteStars?: (delta: number) => void;
}

export const PropheticAdabQuizPanel: React.FC<PropheticAdabQuizPanelProps> = ({
  defaultAudience = 'all',
  onOpenChapter,
  onCompleteStars,
}) => {
  const { locale, navigate } = useApp();
  const isAr = locale === 'ar';
  const ui = PROPHETIC_ADAB_QUIZ_UI_9[locale] ?? PROPHETIC_ADAB_QUIZ_UI_9.ar;
  const needsLiveTranslation = locale !== 'ar' && locale !== 'en';

  const [filterMode, setFilterMode] = useState<AdabQuizFilterMode>(defaultAudience);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    if (filterMode === 'all') return PROPHETIC_ADAB_QUIZ_QUESTIONS;
    return PROPHETIC_ADAB_QUIZ_QUESTIONS.filter((q) => q.audience === filterMode);
  }, [filterMode]);

  const currentQuestion = questions[Math.min(currentIdx, Math.max(0, questions.length - 1))];

  const textsToTranslate = useMemo(() => {
    if (!needsLiveTranslation || !currentQuestion) return [];
    return [
      currentQuestion.arenaEn,
      currentQuestion.scenarioEn,
      ...currentQuestion.optionsEn,
      currentQuestion.hadithExplanationEn,
      currentQuestion.sourceEn,
    ];
  }, [needsLiveTranslation, currentQuestion]);

  const translatedArr = useLiveTranslatedBatch(textsToTranslate, locale, !needsLiveTranslation);
  const translatedMap = useMemo(() => {
    const map = new Map<string, string>();
    textsToTranslate.forEach((orig, idx) => {
      const tr = translatedArr[idx];
      if (tr) map.set(orig, tr);
    });
    return map;
  }, [textsToTranslate, translatedArr]);
  const trEn = (enText: string): string => {
    if (!needsLiveTranslation) return enText;
    return translatedMap.get(enText) || enText;
  };

  const resetQuiz = (nextMode: AdabQuizFilterMode = filterMode) => {
    setFilterMode(nextMode);
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
      const prefs = loadWorshipPrefs();
      if (prefs.soundEnabled) playCompletionChime();
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setFinished(true);
      onCompleteStars?.(Math.max(2, Math.round((score / Math.max(1, questions.length)) * 5)));
      const prefs = loadWorshipPrefs();
      if (prefs.soundEnabled) playCompletionChime();
      return;
    }
    setCurrentIdx((prev) => prev + 1);
    setSelectedOption(null);
  };

  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
  const rankTitle = pct >= 85 ? ui.rankHigh : pct >= 60 ? ui.rankMid : ui.rankStart;

  const openStudioCertificate = () => {
    const bodyAr = `أتمّ اختبار الآداب والأخلاق النبوية التفاعلي بدرجة ${formatDigits(score, true)} من ${formatDigits(questions.length, true)} (${formatDigits(pct, true)}%) ونال رتبة: ${rankTitle}`;
    const bodyEn = `Completed the Interactive Prophetic Etiquette & Character Quiz with ${score} / ${questions.length} (${pct}%) and earned the rank: ${rankTitle}`;
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'شهادة تقدير — الآداب والأخلاق النبوية' : 'Certificate of Prophetic Character',
        mainText: isAr ? bodyAr : bodyEn,
        source: isAr ? 'موسوعة الآداب والأخلاق النبوية · الزاهد' : 'Al-Zahid Prophetic Adab Encyclopedia',
        isQuranText: false,
      },
      navigate
    );
  };

  if (!currentQuestion) return null;

  const arenaText = isAr ? currentQuestion.arenaAr : trEn(currentQuestion.arenaEn);
  const scenarioText = isAr ? currentQuestion.scenarioAr : trEn(currentQuestion.scenarioEn);
  const optionsList = isAr
    ? currentQuestion.optionsAr
    : currentQuestion.optionsEn.map(trEn);
  const explanationText = isAr
    ? currentQuestion.hadithExplanationAr
    : trEn(currentQuestion.hadithExplanationEn);
  const sourceText = isAr ? currentQuestion.sourceAr : trEn(currentQuestion.sourceEn);

  return (
    <div className="space-y-5" dir={isAr ? 'rtl' : 'ltr'}>
      {/* Header Banner */}
      <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#0f2922] via-[#13352c] to-[#1a3e33] p-5 sm:p-6 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs font-semibold text-amber-300">{ui.kicker}</p>
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-white">
              {ui.title}
            </h2>
            <p className="text-sm text-emerald-100/90 leading-relaxed">{ui.subtitle}</p>
          </div>
          <div className="shrink-0">
            <ShareDirectLinkButton
              route={{ view: 'encyclopedia', slug: 'tazkiyah', branchId: 'prophetic-adab:quiz' }}
              title={ui.title}
              variant="onDark"
              compact
            />
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: ui.filterAll },
              { id: 'kids', label: ui.filterKids },
              { id: 'youth_adult', label: ui.filterYouth },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => resetQuiz(mode.id)}
              className={`rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                filterMode === mode.id
                  ? 'border-emerald-600 bg-emerald-700 text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs sm:text-sm font-bold tabular-nums text-[var(--color-text-primary)]">
          <span>
            {ui.questionCounter}: {formatDigits(Math.min(currentIdx + 1, questions.length), isAr)} /{' '}
            {formatDigits(questions.length, isAr)}
          </span>
          <span className="opacity-40">·</span>
          <span className="text-emerald-700 dark:text-emerald-300">
            {ui.scoreLabel}: {formatDigits(score, isAr)}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full rounded-lg bg-[var(--color-border)] overflow-hidden">
        <div
          className="h-full bg-emerald-600 transition-all duration-300"
          style={{
            width: `${Math.round(((finished ? questions.length : currentIdx + (selectedOption !== null ? 1 : 0)) / Math.max(1, questions.length)) * 100)}%`,
          }}
        />
      </div>

      {/* Result Screen */}
      {finished ? (
        <div className="rounded-2xl border border-amber-500/35 bg-[var(--color-surface)] p-6 sm:p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center mx-auto">
            <Award className="w-9 h-9" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-text-primary)]">
              {ui.resultHeading}
            </h3>
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
              {formatDigits(score, isAr)} / {formatDigits(questions.length, isAr)} (
              {formatDigits(pct, isAr)}%)
            </p>
            <p className="text-base sm:text-lg font-bold text-amber-700 dark:text-amber-300">
              {rankTitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={openStudioCertificate}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0f2922] font-bold text-sm px-5 py-3 transition-colors cursor-pointer"
            >
              <Palette className="w-4 h-4" />
              <span>{ui.certificateBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => resetQuiz(filterMode)}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] hover:border-emerald-500 text-[var(--color-text-primary)] font-bold text-sm px-5 py-3 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{ui.retryBtn}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Active Scenario Card */
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{arenaText}</span>
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text-primary)] leading-relaxed">
                {scenarioText}
              </h3>
            </div>
            <SpeakArabicButton
              id={`adab-quiz-${currentQuestion.id}`}
              textAr={`${currentQuestion.arenaAr}. ${currentQuestion.scenarioAr}`}
              speechLang={isAr ? 'ar-EG' : locale}
              voiceStyle={currentQuestion.audience === 'kids' ? 'kids' : 'scholar'}
              compact
            />
          </div>

          {/* 3 Options */}
          <div className="space-y-2.5">
            {optionsList.map((opt, idx) => {
              const answered = selectedOption !== null;
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let stateClasses =
                'border-[var(--color-border)] bg-[var(--color-background)]/40 hover:border-emerald-500/60';
              if (answered && isCorrect) {
                stateClasses = 'border-emerald-600 bg-emerald-500/12 text-[var(--color-text-primary)]';
              } else if (answered && isSelected && !isCorrect) {
                stateClasses = 'border-rose-500 bg-rose-500/10 text-[var(--color-text-primary)]';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full rounded-xl border p-4 text-start flex items-start gap-3 transition-all ${stateClasses} ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span className="w-7 h-7 rounded-lg bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    {formatDigits(idx + 1, isAr)}
                  </span>
                  <span className="flex-1 text-sm sm:text-base font-medium leading-relaxed text-[var(--color-text-primary)]">
                    {opt}
                  </span>
                  {answered && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {answered && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Hadith Feedback */}
          {selectedOption !== null && (
            <div
              className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                selectedOption === currentQuestion.correctIndex
                  ? 'border-emerald-500/40 bg-emerald-500/8'
                  : 'border-amber-500/40 bg-amber-500/8'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-[var(--color-text-primary)]">
                  {selectedOption === currentQuestion.correctIndex ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <BookOpen className="w-5 h-5 text-amber-600 shrink-0" />
                  )}
                  <span>
                    {selectedOption === currentQuestion.correctIndex
                      ? ui.correctTitle
                      : ui.wrongTitle}
                  </span>
                </div>
                <SpeakArabicButton
                  id={`adab-quiz-exp-${currentQuestion.id}`}
                  textAr={`${currentQuestion.hadithExplanationAr}. ${currentQuestion.sourceAr}`}
                  speechLang={isAr ? 'ar-EG' : locale}
                  voiceStyle="hadith"
                  compact
                />
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  {ui.hadithProofLabel}
                </p>
                <p className="text-sm sm:text-base text-[var(--color-text-primary)] leading-relaxed">
                  {explanationText}
                </p>
                <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
                  {sourceText}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                {onOpenChapter ? (
                  <button
                    type="button"
                    onClick={() => onOpenChapter(currentQuestion.chapterId)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{ui.openChapterBtn}</span>
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-5 py-2.5 transition-colors cursor-pointer"
                >
                  <span>
                    {currentIdx + 1 >= questions.length ? ui.finishBtn : ui.nextBtn}
                  </span>
                  {isAr ? (
                    <ArrowLeft className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
