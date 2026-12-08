import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HeartHandshake,
  Palette,
  Sparkles,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  PROPHET_STORIES,
  type BudsAgeGroup,
  type ProphetStoryItem,
} from '../../data/budsProphetStories';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import { loadWorshipPrefs, playCompletionChime } from '../../lib/worshipAudioEngine';

const BUDS_PROGRESS_KEY = 'zahed_buds_stars_v1';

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

export const AlZahidBudsWorkspace: React.FC = () => {
  const { lang, navigate } = useApp();
  const { profile, user } = useAuth();
  const isAr = lang === 'ar';

  const [ageFilter, setAgeFilter] = useState<BudsAgeGroup>('all');
  const [activeStoryId, setActiveStoryId] = useState<string>(PROPHET_STORIES[0].id);
  const [progress, setProgress] = useState<BudsProgress>(() => loadBudsProgress());
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showParentTip, setShowParentTip] = useState<boolean>(false);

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

  const activeStory: ProphetStoryItem = useMemo(
    () => visibleStories.find((s) => s.id === activeStoryId) || visibleStories[0] || PROPHET_STORIES[0],
    [visibleStories, activeStoryId]
  );

  const handleSelectStory = (story: ProphetStoryItem) => {
    setActiveStoryId(story.id);
    setShowParentTip(false);
  };

  const handleAnswerQuiz = (storyId: string, qIdx: number, optIdx: number, correctIdx: number) => {
    const key = `${storyId}:${qIdx}`;
    setAnswers((prev) => ({ ...prev, [key]: optIdx }));
    if (optIdx === correctIdx) {
      if (loadWorshipPrefs().soundEnabled) {
        playCompletionChime();
      }
      // Check if all quiz questions for this story are now answered correctly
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

  const handleDesignCertificate = () => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? 'شهادة تشجيع — براعم الزاهد' : 'Al-Zahid Buds Achievement',
        mainText: isAr
          ? `أحسنت يا ${childName}! أتممت قراءة قصة «${activeStory.titleAr}» وتعلّمت: ${activeStory.moralAr}`
          : `Well done, ${childName}! Completed "${activeStory.titleEn}" — ${activeStory.moralEn}`,
        source: isAr
          ? `رصيد النجوم: ${progress.stars} نجمة · ${activeStory.quranRefAr}`
          : `Stars Earned: ${progress.stars} · ${activeStory.quranRefEn}`,
        isQuranText: false,
      },
      navigate
    );
  };

  const AGE_LABELS: Array<{ id: BudsAgeGroup; ar: string; en: string }> = [
    { id: 'all', ar: 'جميع الأعمار (٦ قصص)', en: 'All Ages (6 Stories)' },
    { id: '4-7', ar: '٤ – ٧ سنوات', en: 'Ages 4–7' },
    { id: '7-10', ar: '٧ – ١٠ سنوات', en: 'Ages 7–10' },
    { id: '10-13', ar: '١٠ – ١٣ سنة', en: 'Ages 10–13' },
  ];

  const isStoryCompleted = progress.completedStoryIds.includes(activeStory.id);

  return (
    <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden">
      {/* Warm Inviting Header */}
      <div className="p-4 sm:p-6 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[var(--zahed-gold)] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'قصص أنبياء الله مصوّرة ومحبّبة للنشء مع اختبار تفاعلي'
                  : 'Illustrated Prophets’ Stories with Interactive Quizzes'}
              </span>
            </p>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold mt-0.5">
              {isAr ? 'براعم الزاهد — قصص الأنبياء المصوّرة' : 'Al-Zahid Buds — Illustrated Stories'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-9 px-3 rounded-xl bg-white/10 border border-[var(--zahed-gold)]/50 text-xs font-bold text-[var(--zahed-gold)] inline-flex items-center gap-1.5 tabular-nums">
              <Star className="w-4 h-4 fill-current" />
              <span>
                {isAr
                  ? `${progress.stars} نجمة (${progress.completedStoryIds.length}/${PROPHET_STORIES.length})`
                  : `${progress.stars} Stars (${progress.completedStoryIds.length}/${PROPHET_STORIES.length})`}
              </span>
            </div>
          </div>
        </div>

        {/* Age Group Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {AGE_LABELS.map((item) => {
            const active = ageFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setAgeFilter(item.id);
                  const nextPool =
                    item.id === 'all'
                      ? PROPHET_STORIES
                      : PROPHET_STORIES.filter((s) => s.ageGroup === item.id);
                  if (nextPool.length > 0 && !nextPool.some((s) => s.id === activeStoryId)) {
                    setActiveStoryId(nextPool[0].id);
                  }
                }}
                className={`h-9 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                    : 'bg-white/10 text-white/85 hover:bg-white/20'
                }`}
              >
                {isAr ? item.ar : item.en}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {/* Story Selector Grid (Illustrated Thumbnails) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {visibleStories.map((story) => {
            const selected = story.id === activeStory.id;
            const completed = progress.completedStoryIds.includes(story.id);
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => handleSelectStory(story)}
                className={`text-start rounded-2xl border overflow-hidden transition-colors cursor-pointer flex flex-col ${
                  selected
                    ? 'border-[var(--zahed-gold)] ring-2 ring-[var(--zahed-gold)]/30 bg-[var(--bg-canvas)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 hover:border-[var(--accent-gold)]'
                }`}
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
                <div className="p-3 space-y-1 flex-1 flex flex-col justify-between">
                  <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                    {isAr
                      ? `الفئة: ${story.ageGroup} سنوات · ${story.readMinutes} دقائق`
                      : `Ages ${story.ageGroup} · ${story.readMinutes} min`}
                  </div>
                  <h3 className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                    {isAr ? story.titleAr : story.titleEn}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Illustrated Storybook Reading Stage */}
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
                  {isAr ? activeStory.quranRefAr : activeStory.quranRefEn}
                </div>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
                  {isAr ? activeStory.titleAr : activeStory.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-white/85">
                  {isAr ? activeStory.subtitleAr : activeStory.subtitleEn}
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            {/* Easy, Warm Story Paragraphs */}
            <div className="space-y-3.5 text-base sm:text-lg text-[var(--text-primary)] leading-[2]">
              {(isAr ? activeStory.paragraphsAr : activeStory.paragraphsEn).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Golden Moral Takeaway Box */}
            <div className="rounded-xl border border-[var(--zahed-gold)]/50 bg-[var(--zahed-gold)]/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1 min-w-0 flex-1">
                <div className="text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  <span>{isAr ? 'ماذا تعلّمنا من القصة؟' : 'What Did We Learn?'}</span>
                </div>
                <p className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  {isAr ? activeStory.moralAr : activeStory.moralEn}
                </p>
              </div>

              <button
                type="button"
                onClick={handleDesignCertificate}
                className="h-9 px-3.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>{isAr ? 'صمّم شهادة بطل الزاهد' : 'Create Certificate Card'}</span>
              </button>
            </div>

            {/* Interactive 2-Question Mini Quiz for Kids */}
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  <Award className="w-5 h-5 text-[var(--zahed-gold)]" />
                  <span>{isAr ? 'اختبار الأبطال الصغير (+٣ نجوم)' : 'Mini Hero Quiz (+3 Stars)'}</span>
                </div>
                {isStoryCompleted && (
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isAr ? 'أتممت القصة بنجاح ✓' : 'Story Completed ✓'}</span>
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {activeStory.quiz.map((q, qIdx) => {
                  const chosen = answers[`${activeStory.id}:${qIdx}`];
                  const answered = chosen !== undefined;
                  const isCorrect = chosen === q.correctIndex;
                  const options = isAr ? q.optionsAr : q.optionsEn;

                  return (
                    <div key={qIdx} className="space-y-2">
                      <p className="text-sm font-bold text-[var(--text-primary)]">
                        {qIdx + 1}. {isAr ? q.questionAr : q.questionEn}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {options.map((opt, oIdx) => {
                          const isPicked = chosen === oIdx;
                          const isRightChoice = oIdx === q.correctIndex;
                          let styleClass =
                            'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]';
                          if (answered && isPicked && isRightChoice) {
                            styleClass = 'border-emerald-500 bg-emerald-600 text-white font-bold';
                          } else if (answered && isPicked && !isRightChoice) {
                            styleClass = 'border-amber-500 bg-amber-500/15 text-[var(--text-primary)]';
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleAnswerQuiz(activeStory.id, qIdx, oIdx, q.correctIndex)}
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
                          {isCorrect
                            ? isAr
                              ? q.praiseAr
                              : q.praiseEn
                            : isAr
                              ? 'محاولة جميلة! جرّب إجابة أخرى يا بطل.'
                              : 'Nice try! Pick another answer, hero.'}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Collapsible Parent Guide */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
              <button
                type="button"
                onClick={() => setShowParentTip((v) => !v)}
                aria-expanded={showParentTip}
                className="w-full px-4 py-3 flex items-center justify-between gap-2 text-start text-xs font-bold text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-canvas)]/60"
              >
                <span className="inline-flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-[var(--accent-secondary)]" />
                  <span>{isAr ? 'همسة ونشاط تربوي لولي الأمر' : 'Parent Conversation Tip'}</span>
                </span>
                {showParentTip ? (
                  <ChevronUp className="w-4 h-4 text-[var(--text-muted)]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
                )}
              </button>
              {showParentTip && (
                <p className="px-4 pb-3.5 pt-1 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-hairline)]">
                  {isAr ? activeStory.parentTipAr : activeStory.parentTipEn}
                </p>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
