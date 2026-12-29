import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Coins,
  Compass,
  Heart,
  Lock,
  Play,
  RotateCcw,
  Shield,
  Star,
  Trophy,
  Volume2,
} from 'lucide-react';
import {
  FIQH_DETECTIVE_CASES,
  LETTER_SHIP_STAGES,
  MERCHANT_SCENARIOS,
  MUTASHABIHAT_QUESTIONS,
  SEERAH_MAZE_STAGES,
  TAJWEED_STAGES,
  WAQF_BUILDINGS,
  type WaqfBuildingDef,
} from '../../data/kidsAzharGamesData';
import {
  getChildMemorizedSurahNumbers,
  type GameStageProgress,
  type KidsGameStage,
} from '../../lib/kidsGameProgressService';
import type { AppRoute } from '../../types/zahed';

export interface NewKidsGameCommonProps {
  isAr: boolean;
  childName: string;
  stageProgress: GameStageProgress;
  onStageWin: (params: {
    gameId: string;
    stage: KidsGameStage;
    stars: 1 | 2 | 3;
    xpEarned: number;
    coinsEarned?: number;
    message: string;
  }) => void;
  onGentleTryAgain: () => void;
  onPositivePop: () => void;
  onSpeak: (text: string) => void;
  onNavigateEncyclopedia: (route: AppRoute) => void;
}

const STAGE_LABELS: Record<KidsGameStage, { ar: string; en: string; emoji: string }> = {
  1: { ar: 'المرحلة ١ · مبتدئ', en: 'Stage 1 · Beginner', emoji: '🌱' },
  2: { ar: 'المرحلة ٢ · متوسط', en: 'Stage 2 · Explorer', emoji: '⭐' },
  3: { ar: 'المرحلة ٣ · بطل', en: 'Stage 3 · Hero', emoji: '🏆' },
};

const StageSelectorBar: React.FC<{
  isAr: boolean;
  selectedStage: KidsGameStage;
  stageProgress: GameStageProgress;
  onSelectStage: (stage: KidsGameStage) => void;
  encyclopediaLink?: { labelAr: string; labelEn: string; route: AppRoute };
  onNavigateEncyclopedia: (route: AppRoute) => void;
}> = ({
  isAr,
  selectedStage,
  stageProgress,
  onSelectStage,
  encyclopediaLink,
  onNavigateEncyclopedia,
}) => (
  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
    <div className="flex flex-wrap items-center gap-1.5">
      {([1, 2, 3] as KidsGameStage[]).map((st) => {
        const unlocked = st <= stageProgress.unlockedStage;
        const bestStars = stageProgress.bestStarsByStage[st] || 0;
        const active = selectedStage === st;
        const meta = STAGE_LABELS[st];
        return (
          <button
            key={st}
            type="button"
            disabled={!unlocked}
            onClick={() => onSelectStage(st)}
            className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
              active
                ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-white shadow-sm cursor-pointer'
                : unlocked
                  ? 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] cursor-pointer'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 text-[var(--text-muted)] opacity-65 cursor-not-allowed'
            }`}
          >
            {unlocked ? <span>{meta.emoji}</span> : <Lock className="w-3.5 h-3.5" />}
            <span>{isAr ? meta.ar : meta.en}</span>
            {bestStars > 0 && (
              <span className="text-amber-400 tracking-tighter" aria-label={`${bestStars} stars`}>
                {'★'.repeat(bestStars)}
              </span>
            )}
          </button>
        );
      })}
    </div>

    {encyclopediaLink && (
      <button
        type="button"
        onClick={() => onNavigateEncyclopedia(encyclopediaLink.route)}
        className="min-h-[34px] px-3 py-1 rounded-xl border border-[var(--zahed-gold)]/45 bg-[var(--zahed-gold)]/12 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 hover:bg-[var(--zahed-gold)]/20 cursor-pointer"
      >
        <BookOpen className="w-3.5 h-3.5" />
        <span>{isAr ? encyclopediaLink.labelAr : encyclopediaLink.labelEn}</span>
      </button>
    )}
  </div>
);

/* ============================================================================
 * 1. ⚡ سباق النور (Light Speed Dhikr Racer — 60fps Canvas 3-Lane Runner)
 * ============================================================================ */

interface RacerOrb {
  id: number;
  lane: 0 | 1 | 2;
  y: number;
  good: boolean;
  label: string;
}

const RACER_GOOD_LABELS = ['سبحان الله', 'الحمد لله', 'الله أكبر', 'برّ الوالدين', 'الصدق', 'ابتسامة'];
const RACER_BAD_LABELS = ['الكسل', 'الغضب', 'الكذب'];

const RACER_CHECKPOINT_QUIZ: Record<
  KidsGameStage,
  { qAr: string; options: string[]; correct: number }
> = {
  1: {
    qAr: 'نقطة الفوز! ما الذكر الذي يملأ الميزان بالحسنات؟',
    options: ['سبحان الله وبحمده', 'الكلام القاسي', 'تضييع الوقت'],
    correct: 0,
  },
  2: {
    qAr: 'نقطة الفوز! ماذا نقول عند بداية أي عمل نافع؟',
    options: ['بسم الله الرحمن الرحيم', 'لا شيء', 'أؤجله للغد'],
    correct: 0,
  },
  3: {
    qAr: 'نقطة البطل! أحب الأعمال إلى الله تعالى:',
    options: ['أدومها وإن قلّ', 'ترك الصلاة', 'الغضب السريع'],
    correct: 0,
  },
};

export const LightRacerGamePanel: React.FC<NewKidsGameCommonProps> = ({
  isAr,
  childName,
  stageProgress,
  onStageWin,
  onGentleTryAgain,
  onPositivePop,
  onNavigateEncyclopedia,
}) => {
  const [stage, setStage] = useState<KidsGameStage>(stageProgress.unlockedStage);
  const [phase, setPhase] = useState<'ready' | 'running' | 'quiz' | 'won' | 'lost'>('ready');
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [lane, setLane] = useState<0 | 1 | 2>(1);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const laneRef = useRef<0 | 1 | 2>(1);
  const scoreRef = useRef(0);
  const heartsRef = useRef(3);
  const orbsRef = useRef<RacerOrb[]>([]);
  const nextIdRef = useRef(1);
  const touchStartXRef = useRef<number | null>(null);

  const targetScore = stage === 1 ? 70 : stage === 2 ? 100 : 130;
  const speed = stage === 1 ? 2.5 : stage === 2 ? 3.4 : 4.2;

  const moveLane = useCallback((dir: -1 | 1) => {
    setLane((prev) => {
      const next = Math.max(0, Math.min(2, prev + dir)) as 0 | 1 | 2;
      laneRef.current = next;
      return next;
    });
  }, []);

  const startRace = useCallback(() => {
    laneRef.current = 1;
    setLane(1);
    scoreRef.current = 0;
    setScore(0);
    heartsRef.current = 3;
    setHearts(3);
    orbsRef.current = [];
    setPhase('running');
  }, []);

  useEffect(() => {
    if (phase !== 'running') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') moveLane(-1);
      if (e.key === 'ArrowRight') moveLane(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, moveLane]);

  useEffect(() => {
    if (phase !== 'running') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let frame = 0;
    let stopped = false;

    const W = canvas.width;
    const H = canvas.height;
    const laneCenters = [W * 0.2, W * 0.5, W * 0.8];

    const loop = () => {
      if (stopped) return;
      frame += 1;

      // Spawn orbs periodically
      const spawnEvery = stage === 1 ? 44 : stage === 2 ? 36 : 30;
      if (frame % spawnEvery === 0) {
        const good = Math.random() < 0.7;
        const chosenLane = Math.floor(Math.random() * 3) as 0 | 1 | 2;
        const pool = good ? RACER_GOOD_LABELS : RACER_BAD_LABELS;
        orbsRef.current.push({
          id: nextIdRef.current++,
          lane: chosenLane,
          y: -26,
          good,
          label: pool[Math.floor(Math.random() * pool.length)],
        });
      }

      // Draw cosmic emerald-night road
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#071d22');
      bg.addColorStop(1, '#103b43');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Animated dashed lane dividers
      ctx.strokeStyle = 'rgba(216, 181, 108, 0.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([14, 14]);
      ctx.lineDashOffset = -(frame * speed * 1.4);
      [W * 0.35, W * 0.65].forEach((x) => {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Update and draw orbs
      const playerY = H - 48;
      const remaining: RacerOrb[] = [];

      for (const orb of orbsRef.current) {
        orb.y += speed;
        const x = laneCenters[orb.lane];

        // Check collision with lantern
        if (orb.lane === laneRef.current && Math.abs(orb.y - playerY) < 34) {
          if (orb.good) {
            scoreRef.current += 10;
            setScore(scoreRef.current);
            onPositivePop();
            if (scoreRef.current >= targetScore) {
              stopped = true;
              setPhase('quiz');
              return;
            }
          } else {
            heartsRef.current -= 1;
            setHearts(heartsRef.current);
            onGentleTryAgain();
            if (heartsRef.current <= 0) {
              stopped = true;
              setPhase('lost');
              return;
            }
          }
          continue;
        }

        if (orb.y < H + 30) {
          remaining.push(orb);
          // Draw orb
          ctx.beginPath();
          ctx.arc(x, orb.y, 24, 0, Math.PI * 2);
          ctx.fillStyle = orb.good ? 'rgba(216, 181, 108, 0.92)' : 'rgba(225, 29, 72, 0.86)';
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = orb.good ? '#0b252a' : '#ffffff';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(orb.label, x, orb.y);
        }
      }
      orbsRef.current = remaining;

      // Draw Player Glowing Crescent Lantern
      const px = laneCenters[laneRef.current];
      ctx.save();
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(px, playerY, 22, 0, Math.PI * 2);
      ctx.fillStyle = '#fef3c7';
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#0f3d42';
      ctx.font = '22px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🏮', px, playerY + 1);

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => {
      stopped = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [phase, speed, stage, targetScore, onGentleTryAgain, onPositivePop]);

  const quiz = RACER_CHECKPOINT_QUIZ[stage];

  const handleQuizAnswer = (idx: number) => {
    if (idx === quiz.correct) {
      setPhase('won');
      const stars = (hearts >= 3 ? 3 : hearts === 2 ? 2 : 1) as 1 | 2 | 3;
      onStageWin({
        gameId: 'light_racer',
        stage,
        stars,
        xpEarned: 35 + stage * 15,
        coinsEarned: 25 + stage * 10,
        message: isAr
          ? `برافو يا ${childName}! فزت في سباق النور (المرحلة ${stage}) وجمعت ${score} نقطة نور!`
          : `Awesome ${childName}! You won Light Racer Stage ${stage}!`,
      });
    } else {
      onGentleTryAgain();
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
      <StageSelectorBar
        isAr={isAr}
        selectedStage={stage}
        stageProgress={stageProgress}
        onSelectStage={(s) => {
          setStage(s);
          setPhase('ready');
        }}
        encyclopediaLink={{
          labelAr: 'تعلّم الأذكار في الموسوعة',
          labelEn: 'Explore Adhkar',
          route: { view: 'encyclopedia', slug: 'adhkar' },
        }}
        onNavigateEncyclopedia={onNavigateEncyclopedia}
      />

      {/* Live HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 tabular-nums">
          ⚡ {isAr ? `نقاط النور: ${score} / ${targetScore}` : `Light Points: ${score} / ${targetScore}`}
        </span>
        <span className="inline-flex items-center gap-1 text-rose-500">
          {Array.from({ length: 3 }).map((_, i) => (
            <Heart key={i} className={`w-4 h-4 ${i < hearts ? 'fill-current' : 'opacity-25'}`} />
          ))}
        </span>
      </div>

      {phase === 'ready' && (
        <div className="rounded-2xl bg-gradient-to-br from-[#0b2e35] to-[#12454e] text-white p-6 text-center space-y-3">
          <div className="text-4xl">🏮⚡</div>
          <h4 className="font-editorial text-lg sm:text-xl font-bold">
            {isAr ? `سباق النور السريع — ${STAGE_LABELS[stage].ar}` : `Light Speed Racer — ${STAGE_LABELS[stage].en}`}
          </h4>
          <p className="text-xs sm:text-sm text-white/85 max-w-md mx-auto leading-relaxed">
            {isAr
              ? 'حرّك الفانوس يميناً ويساراً لجمع كرات الذكر والأخلاق الذهبية وتجنّب الكرات الحمراء حتى تصل لخط النهاية!'
              : 'Steer your glowing lantern left & right to collect golden Dhikr orbs and dodge red obstacles!'}
          </p>
          <button
            type="button"
            onClick={startRace}
            className="min-h-[44px] px-6 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] font-bold text-sm inline-flex items-center gap-2 cursor-pointer shadow-md"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isAr ? 'ابدأ السباق الآن!' : 'Start Race!'}</span>
          </button>
        </div>
      )}

      {phase === 'running' && (
        <div className="space-y-3">
          <div
            className="rounded-2xl overflow-hidden border-2 border-[var(--zahed-gold)]/60 mx-auto max-w-[380px] select-none touch-none"
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartXRef.current;
              touchStartXRef.current = null;
              if (dx > 24) moveLane(1);
              else if (dx < -24) moveLane(-1);
            }}
          >
            <canvas ref={canvasRef} width={360} height={300} className="w-full h-auto block" />
          </div>
          <div className="grid grid-cols-3 gap-2 max-w-[380px] mx-auto" dir="ltr">
            <button
              type="button"
              onClick={() => moveLane(-1)}
              className="min-h-[46px] rounded-xl bg-[var(--zahed-petrol)] text-white font-bold text-sm inline-flex items-center justify-center gap-1 cursor-pointer active:scale-95"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>{isAr ? 'يسار' : 'Left'}</span>
            </button>
            <div className="min-h-[46px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-center text-xs font-bold text-[var(--text-secondary)]">
              {isAr ? `مسار ${lane + 1}` : `Lane ${lane + 1}`}
            </div>
            <button
              type="button"
              onClick={() => moveLane(1)}
              className="min-h-[46px] rounded-xl bg-[var(--zahed-petrol)] text-white font-bold text-sm inline-flex items-center justify-center gap-1 cursor-pointer active:scale-95"
            >
              <span>{isAr ? 'يمين' : 'Right'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {phase === 'quiz' && (
        <div className="rounded-2xl border-2 border-[var(--zahed-gold)] bg-[var(--bg-surface)] p-5 space-y-3 text-center">
          <div className="text-3xl">🏁🏆</div>
          <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
            {quiz.qAr}
          </h4>
          <div className="grid grid-cols-1 gap-2 max-w-md mx-auto">
            {quiz.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleQuizAnswer(idx)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-sm font-bold text-[var(--text-primary)] cursor-pointer"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {(phase === 'won' || phase === 'lost') && (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-center space-y-3">
          <div className="text-4xl">{phase === 'won' ? '🏆🌟' : '💪🌙'}</div>
          <p className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
            {phase === 'won'
              ? isAr
                ? `أحسنت يا ${childName}! أنهيت المرحلة ${stage} بنجاح!`
                : `Great job ${childName}! Stage ${stage} cleared!`
              : isAr
                ? 'محاولة رائعة! جرّب مرة أخرى وستصل للنهاية بسرعة!'
                : 'Nice try! Race again and reach the finish line!'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={startRace}
              className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{isAr ? 'العب تاني' : 'Play Again'}</span>
            </button>
            {phase === 'won' && stage < 3 && (
              <button
                type="button"
                onClick={() => {
                  const next = (stage + 1) as KidsGameStage;
                  setStage(next);
                  setPhase('ready');
                }}
                className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                <span>{isAr ? `انتقل للمرحلة ${stage + 1}` : `Next: Stage ${stage + 1}`}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 2. 🛡️ حارس التجويد (Tajweed Guardian — 3-Stage Rule Catcher)
 * ============================================================================ */

export const TajweedGuardianGamePanel: React.FC<NewKidsGameCommonProps> = ({
  isAr,
  childName,
  stageProgress,
  onStageWin,
  onGentleTryAgain,
  onPositivePop,
  onSpeak,
  onNavigateEncyclopedia,
}) => {
  const [stage, setStage] = useState<KidsGameStage>(stageProgress.unlockedStage);
  const pack = TAJWEED_STAGES.find((p) => p.stage === stage) || TAJWEED_STAGES[0];
  const [pickedCorrect, setPickedCorrect] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const boardWords = useMemo(() => {
    const correctSlice = pack.correctWords.slice(0, 5);
    const wrongSlice = pack.wrongWords.slice(0, 4);
    const combined = [
      ...correctSlice.map((w) => ({ word: w, isCorrect: true })),
      ...wrongSlice.map((w) => ({ word: w, isCorrect: false })),
    ];
    // Deterministic-ish shuffle per stage
    return combined.sort((a, b) => ((a.word.charCodeAt(0) * 17 + stage * 13) % 23) - ((b.word.charCodeAt(0) * 17 + stage * 13) % 23));
  }, [pack, stage]);

  const targetCount = 5;

  const resetStage = (nextStage: KidsGameStage) => {
    setStage(nextStage);
    setPickedCorrect([]);
    setMistakes(0);
    setWrongFlash(null);
    setDone(false);
  };

  const handleTapWord = (word: string, isCorrect: boolean) => {
    if (done || pickedCorrect.includes(word)) return;
    if (isCorrect) {
      const next = [...pickedCorrect, word];
      setPickedCorrect(next);
      onPositivePop();
      onSpeak(word);
      if (next.length >= targetCount) {
        setDone(true);
        const stars = (mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1) as 1 | 2 | 3;
        onStageWin({
          gameId: 'tajweed_guardian',
          stage,
          stars,
          xpEarned: 35 + stage * 15,
          coinsEarned: 20 + stage * 10,
          message: isAr
            ? `أحسنت يا ${childName}! أتقنت ${pack.ruleAr} بامتياز!`
            : `Well done ${childName}! You mastered ${pack.ruleEn}!`,
        });
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongFlash(word);
      onGentleTryAgain();
      window.setTimeout(() => setWrongFlash(null), 650);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
      <StageSelectorBar
        isAr={isAr}
        selectedStage={stage}
        stageProgress={stageProgress}
        onSelectStage={resetStage}
        encyclopediaLink={{
          labelAr: 'افتح المصحف الكريم',
          labelEn: 'Open Quran',
          route: { view: 'encyclopedia', slug: 'quran' },
        }}
        onNavigateEncyclopedia={onNavigateEncyclopedia}
      />

      <div className="rounded-xl bg-[var(--zahed-petrol)]/10 dark:bg-white/5 border border-[var(--zahed-gold)]/40 p-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
            <Shield className="w-4 h-4" />
            <span>{isAr ? pack.ruleAr : pack.ruleEn}</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
            {isAr ? pack.hintAr : pack.hintEn}
          </p>
        </div>
        <span className="px-3 py-1 rounded-xl bg-emerald-600 text-white text-xs font-bold tabular-nums">
          {pickedCorrect.length} / {targetCount}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {boardWords.map((item) => {
          const caught = pickedCorrect.includes(item.word);
          const wrong = wrongFlash === item.word;
          return (
            <button
              key={item.word}
              type="button"
              disabled={caught || done}
              onClick={() => handleTapWord(item.word, item.isCorrect)}
              className={`min-h-[68px] p-3 rounded-2xl border-2 font-editorial text-base sm:text-lg font-bold transition-all cursor-pointer ${
                caught
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : wrong
                    ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300 scale-95'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] hover:-translate-y-0.5'
              }`}
            >
              <div>{item.word}</div>
              {caught && <div className="text-[11px] font-sans text-emerald-600 dark:text-emerald-400">✓ صحيح</div>}
            </button>
          );
        })}
      </div>

      {done && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => resetStage(stage)}
            className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{isAr ? 'أعد الجولة' : 'Replay'}</span>
          </button>
          {stage < 3 && (
            <button
              type="button"
              onClick={() => resetStage((stage + 1) as KidsGameStage)}
              className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trophy className="w-4 h-4" />
              <span>{isAr ? `المرحلة ${stage + 1}` : `Stage ${stage + 1}`}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 3. 📜 ميدان المتشابهات والحفظ (Connected to Child's Real Hifz Progress!)
 * ============================================================================ */

export const MutashabihatArenaGamePanel: React.FC<NewKidsGameCommonProps> = ({
  isAr,
  childName,
  stageProgress,
  onStageWin,
  onGentleTryAgain,
  onPositivePop,
  onSpeak,
  onNavigateEncyclopedia,
}) => {
  const [stage, setStage] = useState<KidsGameStage>(stageProgress.unlockedStage);
  const memorizedSurahs = useMemo(() => getChildMemorizedSurahNumbers(), []);
  const questions = useMemo(
    () => MUTASHABIHAT_QUESTIONS.filter((q) => q.stage === stage),
    [stage]
  );

  const [qIdx, setQIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [answeredCorrect, setAnsweredCorrect] = useState(false);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const currentQ = questions[qIdx] || questions[0];
  const isFromChildHifz = memorizedSurahs.includes(currentQ.surahNumber);

  const resetStage = (nextStage: KidsGameStage) => {
    setStage(nextStage);
    setQIdx(0);
    setMistakes(0);
    setAnsweredCorrect(false);
    setWrongIdx(null);
    setFinished(false);
  };

  const handlePick = (idx: number) => {
    if (answeredCorrect || finished) return;
    if (idx === currentQ.correctIndex) {
      setAnsweredCorrect(true);
      setWrongIdx(null);
      onPositivePop();
      onSpeak(currentQ.options[idx]);
    } else {
      setMistakes((m) => m + 1);
      setWrongIdx(idx);
      onGentleTryAgain();
      window.setTimeout(() => setWrongIdx(null), 650);
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setAnsweredCorrect(false);
      setWrongIdx(null);
    } else {
      setFinished(true);
      const stars = (mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1) as 1 | 2 | 3;
      onStageWin({
        gameId: 'mutashabihat_arena',
        stage,
        stars,
        xpEarned: 40 + stage * 15,
        coinsEarned: 25 + stage * 10,
        message: isAr
          ? `ما شاء الله يا ${childName}! أتممت ميدان المتشابهات (المرحلة ${stage}) بنجاح!`
          : `MashaAllah ${childName}! You completed Mutashabihat Stage ${stage}!`,
      });
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
      <StageSelectorBar
        isAr={isAr}
        selectedStage={stage}
        stageProgress={stageProgress}
        onSelectStage={resetStage}
        encyclopediaLink={{
          labelAr: 'افتح مدرب الحفظ والتسميع',
          labelEn: 'Hifz Trainer',
          route: { view: 'memorization' },
        }}
        onNavigateEncyclopedia={onNavigateEncyclopedia}
      />

      {memorizedSurahs.length > 0 && (
        <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/35 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            {isAr
              ? `مربوط بحفظك الفعلي! لديك ${memorizedSurahs.length} سورة مسجّلة في مدرب الحفظ.`
              : `Linked to your Hifz Trainer! ${memorizedSurahs.length} memorized Surahs detected.`}
          </span>
        </div>
      )}

      {!finished ? (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--zahed-gold)]/45 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-[var(--zahed-petrol)] text-white text-xs font-bold">
                {currentQ.surahAr}
              </span>
              {isFromChildHifz && (
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-bold">
                  ★ {isAr ? 'من محفوظاتك!' : 'In Your Hifz!'}
                </span>
              )}
            </div>
            <span className="text-xs font-bold text-[var(--text-secondary)] tabular-nums">
              {qIdx + 1} / {questions.length}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-loose">
              {currentQ.promptAr}
            </p>
            <button
              type="button"
              onClick={() => onSpeak(currentQ.promptAr.replace(/[﴿﴾.]/g, ''))}
              aria-label="Listen"
              className="w-9 h-9 rounded-xl bg-[var(--zahed-petrol)] text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {currentQ.options.map((opt, idx) => {
              const isRight = answeredCorrect && idx === currentQ.correctIndex;
              const isWrong = wrongIdx === idx;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePick(idx)}
                  className={`min-h-[48px] px-4 py-2.5 rounded-xl border-2 font-editorial text-base sm:text-lg font-bold transition-all cursor-pointer ${
                    isRight
                      ? 'border-emerald-500 bg-emerald-600 text-white'
                      : isWrong
                        ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {answeredCorrect && (
            <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/40 p-3.5 space-y-2.5">
              <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                💡 {currentQ.noteAr}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[40px] px-5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                {qIdx + 1 < questions.length
                  ? isAr
                    ? 'الآية التالية ←'
                    : 'Next Ayah →'
                  : isAr
                    ? 'احصل على النجوم 🏆'
                    : 'Claim Stars 🏆'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-emerald-500/40 p-5 text-center space-y-3">
          <div className="text-4xl">📜🏆</div>
          <p className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {isAr ? `أنهيت المرحلة ${stage} من ميدان المتشابهات!` : `Cleared Stage ${stage}!`}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => resetStage(stage)}
              className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold cursor-pointer"
            >
              {isAr ? 'العب تاني' : 'Replay'}
            </button>
            {stage < 3 && (
              <button
                type="button"
                onClick={() => resetStage((stage + 1) as KidsGameStage)}
                className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
              >
                {isAr ? `انتقل للمرحلة ${stage + 1}` : `Stage ${stage + 1}`}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 4. 🔍 محقق الفقه الأزهري (Fiqh Detective — 3-Stage Clue-Based Cases)
 * ============================================================================ */

export const FiqhDetectiveGamePanel: React.FC<NewKidsGameCommonProps> = ({
  isAr,
  childName,
  stageProgress,
  onStageWin,
  onGentleTryAgain,
  onPositivePop,
  onNavigateEncyclopedia,
}) => {
  const [stage, setStage] = useState<KidsGameStage>(stageProgress.unlockedStage);
  const cases = useMemo(() => FIQH_DETECTIVE_CASES.filter((c) => c.stage === stage), [stage]);
  const [caseIdx, setCaseIdx] = useState(0);
  const [revealedClues, setRevealedClues] = useState(1);
  const [solved, setSolved] = useState(false);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);

  const activeCase = cases[caseIdx] || cases[0];

  const resetStage = (nextStage: KidsGameStage) => {
    setStage(nextStage);
    setCaseIdx(0);
    setRevealedClues(1);
    setSolved(false);
    setWrongIdx(null);
    setMistakes(0);
    setFinished(false);
  };

  const handleVerdict = (idx: number) => {
    if (solved) return;
    if (idx === activeCase.correctIndex) {
      setSolved(true);
      onPositivePop();
    } else {
      setMistakes((m) => m + 1);
      setWrongIdx(idx);
      onGentleTryAgain();
      window.setTimeout(() => setWrongIdx(null), 650);
    }
  };

  const handleNext = () => {
    if (caseIdx + 1 < cases.length) {
      setCaseIdx((i) => i + 1);
      setRevealedClues(1);
      setSolved(false);
      setWrongIdx(null);
    } else {
      setFinished(true);
      const stars = (mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1) as 1 | 2 | 3;
      onStageWin({
        gameId: 'fiqh_detective',
        stage,
        stars,
        xpEarned: 45 + stage * 15,
        coinsEarned: 25 + stage * 10,
        message: isAr
          ? `عظيم يا محقق ${childName}! حللت كل قضايا الفقه في المرحلة ${stage}!`
          : `Brilliant Detective ${childName}! Stage ${stage} solved!`,
      });
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
      <StageSelectorBar
        isAr={isAr}
        selectedStage={stage}
        stageProgress={stageProgress}
        onSelectStage={resetStage}
        encyclopediaLink={{
          labelAr: 'موسوعة الفقه والشريعة',
          labelEn: 'Fiqh Encyclopedia',
          route: { view: 'encyclopedia', slug: 'fiqh' },
        }}
        onNavigateEncyclopedia={onNavigateEncyclopedia}
      />

      {!finished ? (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--zahed-gold)]/45 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-[var(--zahed-petrol)] text-white text-xs font-bold">
              🔍 {activeCase.categoryAr}
            </span>
            <span className="text-xs font-bold text-[var(--text-secondary)]">
              {isAr ? `قضية ${caseIdx + 1} من ${cases.length}` : `Case ${caseIdx + 1} / ${cases.length}`}
            </span>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
              {activeCase.titleAr}
            </h4>
            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {activeCase.scenarioAr}
            </p>
          </div>

          {/* Evidence / Clues Drawer */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[var(--accent-secondary)]">
                {isAr ? 'الأدلة الشرعية المكتشفة:' : 'Discovered Clues:'}
              </span>
              {revealedClues < activeCase.clues.length && (
                <button
                  type="button"
                  onClick={() => setRevealedClues((c) => Math.min(activeCase.clues.length, c + 1))}
                  className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] underline cursor-pointer"
                >
                  + {isAr ? 'اكشف دليلاً إضافياً' : 'Reveal Next Clue'}
                </button>
              )}
            </div>
            {activeCase.clues.slice(0, revealedClues).map((clue, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[var(--zahed-gold)]/12 border border-[var(--zahed-gold)]/35 px-3 py-2 text-xs sm:text-sm text-[var(--text-primary)]"
              >
                <strong className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {clue.type}:{' '}
                </strong>
                {clue.content}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2">
            {activeCase.options.map((opt, idx) => {
              const isRight = solved && idx === activeCase.correctIndex;
              const isWrong = wrongIdx === idx;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleVerdict(idx)}
                  className={`min-h-[46px] px-4 py-2.5 rounded-xl border-2 text-start text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isRight
                      ? 'border-emerald-500 bg-emerald-600 text-white'
                      : isWrong
                        ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {solved && (
            <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/40 p-3.5 space-y-2.5">
              <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] leading-relaxed">
                ✅ {activeCase.explanationAr}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[40px] px-5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                {caseIdx + 1 < cases.length
                  ? isAr
                    ? 'القضية التالية ←'
                    : 'Next Case →'
                  : isAr
                    ? 'ختم الملف واستلام النجوم 🏆'
                    : 'Complete Stage 🏆'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-emerald-500/40 p-5 text-center space-y-3">
          <div className="text-4xl">🔍🏆</div>
          <p className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {isAr ? `أنهيت قضايا المرحلة ${stage} بامتياز!` : `Stage ${stage} Cases Solved!`}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => resetStage(stage)}
              className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold cursor-pointer"
            >
              {isAr ? 'أعد اللعب' : 'Replay'}
            </button>
            {stage < 3 && (
              <button
                type="button"
                onClick={() => resetStage((stage + 1) as KidsGameStage)}
                className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
              >
                {isAr ? `المرحلة ${stage + 1}` : `Stage ${stage + 1}`}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 5. 🪙 التاجر الصغير الأمين (Little Merchant RPG)
 * ============================================================================ */

export const LittleMerchantGamePanel: React.FC<NewKidsGameCommonProps> = ({
  isAr,
  childName,
  stageProgress,
  onStageWin,
  onGentleTryAgain,
  onPositivePop,
  onNavigateEncyclopedia,
}) => {
  const [stage, setStage] = useState<KidsGameStage>(stageProgress.unlockedStage);
  const scenarios = useMemo(() => MERCHANT_SCENARIOS.filter((s) => s.stage === stage), [stage]);
  const [idx, setIdx] = useState(0);
  const [reputation, setReputation] = useState(50);
  const [coins, setCoins] = useState(40);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const active = scenarios[idx] || scenarios[0];

  const resetStage = (nextStage: KidsGameStage) => {
    setStage(nextStage);
    setIdx(0);
    setReputation(50);
    setCoins(40);
    setFeedback(null);
    setFinished(false);
  };

  const handleChoose = (choice: (typeof active.choices)[number]) => {
    setReputation((r) => Math.max(0, Math.min(100, r + choice.reputationDelta)));
    setCoins((c) => Math.max(0, c + choice.coinsDelta));
    setFeedback({ ok: choice.isCorrect, text: choice.hadithRef });
    if (choice.isCorrect) onPositivePop();
    else onGentleTryAgain();
  };

  const handleNext = () => {
    if (idx + 1 < scenarios.length) {
      setIdx((i) => i + 1);
      setFeedback(null);
    } else {
      setFinished(true);
      const stars = (reputation >= 85 ? 3 : reputation >= 60 ? 2 : 1) as 1 | 2 | 3;
      onStageWin({
        gameId: 'little_merchant',
        stage,
        stars,
        xpEarned: 40 + stage * 15,
        coinsEarned: coins,
        message: isAr
          ? `بارك الله في رزقك يا تاجر ${childName} الأمين! سمعتك وصلت ${reputation}%!`
          : `Blessed trade, Honest Merchant ${childName}! Reputation: ${reputation}%!`,
      });
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
      <StageSelectorBar
        isAr={isAr}
        selectedStage={stage}
        stageProgress={stageProgress}
        onSelectStage={resetStage}
        encyclopediaLink={{
          labelAr: 'موسوعة السنة والحديث',
          labelEn: 'Hadith Encyclopedia',
          route: { view: 'encyclopedia', slug: 'hadith' },
        }}
        onNavigateEncyclopedia={onNavigateEncyclopedia}
      />

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3 flex items-center justify-between">
          <span className="text-xs font-bold text-[var(--text-secondary)]">
            {isAr ? 'السمعة والأمانة' : 'Trust & Honesty'}
          </span>
          <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
            {reputation}%
          </span>
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-3 flex items-center justify-between">
          <span className="text-xs font-bold text-[var(--text-secondary)]">
            {isAr ? 'الدنانير المباركة' : 'Blessed Coins'}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-extrabold text-amber-600 dark:text-amber-400 tabular-nums">
            <Coins className="w-4 h-4" /> {coins}
          </span>
        </div>
      </div>

      {!finished ? (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--zahed-gold)]/45 p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{active.customerEmoji}</span>
            <div>
              <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
                {active.customerAr}
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {active.situationAr}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {active.choices.map((ch) => (
              <button
                key={ch.textAr}
                type="button"
                disabled={feedback?.ok === true}
                onClick={() => handleChoose(ch)}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border-2 border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-start text-xs sm:text-sm font-bold text-[var(--text-primary)] cursor-pointer disabled:opacity-65"
              >
                {ch.textAr}
              </button>
            ))}
          </div>

          {feedback && (
            <div
              className={`rounded-xl border p-3.5 space-y-2.5 ${
                feedback.ok
                  ? 'border-emerald-500/45 bg-emerald-500/12'
                  : 'border-rose-500/45 bg-rose-500/12'
              }`}
            >
              <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] leading-relaxed">
                {feedback.ok ? '🌟 ' : '⚠️ '}
                {feedback.text}
              </p>
              {feedback.ok && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[40px] px-5 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  {idx + 1 < scenarios.length
                    ? isAr
                      ? 'الزبون التالي ←'
                      : 'Next Customer →'
                    : isAr
                      ? 'أغلق الدكان بربح مبارك 🏆'
                      : 'Finish Day 🏆'}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-emerald-500/40 p-5 text-center space-y-3">
          <div className="text-4xl">🪙🏆</div>
          <p className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {isAr ? `أنهيت يوم السوق (المرحلة ${stage}) بأمانة وبركة!` : `Completed Market Stage ${stage}!`}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => resetStage(stage)}
              className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold cursor-pointer"
            >
              {isAr ? 'العب تاني' : 'Replay'}
            </button>
            {stage < 3 && (
              <button
                type="button"
                onClick={() => resetStage((stage + 1) as KidsGameStage)}
                className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
              >
                {isAr ? `المرحلة ${stage + 1}` : `Stage ${stage + 1}`}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 6. 🧭 متاهة السيرة النبوية (Seerah Milestone Adventure)
 * ============================================================================ */

export const SeerahMazeGamePanel: React.FC<NewKidsGameCommonProps> = ({
  isAr,
  childName,
  stageProgress,
  onStageWin,
  onGentleTryAgain,
  onPositivePop,
  onNavigateEncyclopedia,
}) => {
  const [stage, setStage] = useState<KidsGameStage>(stageProgress.unlockedStage);
  const pack = SEERAH_MAZE_STAGES.find((s) => s.stage === stage) || SEERAH_MAZE_STAGES[0];
  const [stepIdx, setStepIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const milestone = pack.milestones[stepIdx] || pack.milestones[0];

  const resetStage = (nextStage: KidsGameStage) => {
    setStage(nextStage);
    setStepIdx(0);
    setMistakes(0);
    setWrongIdx(null);
    setFinished(false);
  };

  const handleOption = (idx: number) => {
    if (idx === milestone.correctIndex) {
      onPositivePop();
      if (stepIdx + 1 < pack.milestones.length) {
        setStepIdx((i) => i + 1);
        setWrongIdx(null);
      } else {
        setFinished(true);
        const stars = (mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1) as 1 | 2 | 3;
        onStageWin({
          gameId: 'seerah_maze',
          stage,
          stars,
          xpEarned: 45 + stage * 15,
          coinsEarned: 25 + stage * 10,
          message: isAr
            ? `رائع يا مستكشف ${childName}! أتممت رحلة «${pack.titleAr}» بنجاح!`
            : `Awesome Explorer ${childName}! You completed Seerah Stage ${stage}!`,
        });
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongIdx(idx);
      onGentleTryAgain();
      window.setTimeout(() => setWrongIdx(null), 650);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
      <StageSelectorBar
        isAr={isAr}
        selectedStage={stage}
        stageProgress={stageProgress}
        onSelectStage={resetStage}
        encyclopediaLink={{
          labelAr: 'موسوعة السيرة والتاريخ',
          labelEn: 'Seerah Encyclopedia',
          route: { view: 'encyclopedia', slug: 'seerah' },
        }}
        onNavigateEncyclopedia={onNavigateEncyclopedia}
      />

      {/* Visual Journey Path */}
      <div className="grid grid-cols-3 gap-2">
        {pack.milestones.map((m, idx) => {
          const passed = finished || idx < stepIdx;
          const active = !finished && idx === stepIdx;
          return (
            <div
              key={m.step}
              className={`rounded-xl p-2.5 border text-center transition-all ${
                passed
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : active
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--text-primary)] ring-2 ring-[var(--zahed-gold)]/30'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
              }`}
            >
              <div className="text-xl">{passed ? '✅' : m.emoji}</div>
              <div className="text-[11px] font-bold mt-1 break-words leading-snug">{m.locationAr.split('—')[0]}</div>
            </div>
          );
        })}
      </div>

      {!finished ? (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--zahed-gold)]/45 p-4 sm:p-5 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
            <Compass className="w-4 h-4" />
            <span>{pack.titleAr} — {milestone.locationAr}</span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {milestone.eventAr}
          </p>
          <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)]">
            {milestone.questionAr}
          </h4>
          <div className="grid grid-cols-1 gap-2">
            {milestone.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleOption(idx)}
                className={`min-h-[44px] px-4 py-2 rounded-xl border-2 text-start text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  wrongIdx === idx
                    ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-emerald-500/40 p-5 text-center space-y-3">
          <div className="text-4xl">🧭🌟</div>
          <p className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {isAr ? `أكملت محطات «${pack.titleAr}» بنجاح!` : `Completed ${pack.titleAr}!`}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => resetStage(stage)}
              className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold cursor-pointer"
            >
              {isAr ? 'أعد الرحلة' : 'Replay'}
            </button>
            {stage < 3 && (
              <button
                type="button"
                onClick={() => resetStage((stage + 1) as KidsGameStage)}
                className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
              >
                {isAr ? `المرحلة ${stage + 1}` : `Stage ${stage + 1}`}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 7. 🏛️ مدينة الوقف والحضارة (Waqf City 3x3 Strategic Builder)
 * ============================================================================ */

export const WaqfBuilderGamePanel: React.FC<NewKidsGameCommonProps> = ({
  isAr,
  childName,
  stageProgress,
  onStageWin,
  onGentleTryAgain,
  onPositivePop,
  onNavigateEncyclopedia,
}) => {
  const [stage, setStage] = useState<KidsGameStage>(stageProgress.unlockedStage);
  const startBudget = stage === 1 ? 95 : stage === 2 ? 125 : 155;
  const targetEach = stage === 1 ? 55 : stage === 2 ? 80 : 105;

  const [grid, setGrid] = useState<Array<WaqfBuildingDef | null>>(() => Array(9).fill(null));
  const [budget, setBudget] = useState(startBudget);
  const [selectedBuilding, setSelectedBuilding] = useState<WaqfBuildingDef>(WAQF_BUILDINGS[0]);
  const [lastFact, setLastFact] = useState<string>(WAQF_BUILDINGS[0].factAr);
  const [won, setWon] = useState(false);

  const stats = useMemo(() => {
    return grid.reduce(
      (acc, b) => {
        if (!b) return acc;
        acc.knowledge += b.knowledge;
        acc.mercy += b.mercy;
        acc.blessing += b.blessing;
        return acc;
      },
      { knowledge: 0, mercy: 0, blessing: 0 }
    );
  }, [grid]);

  const resetStage = (nextStage: KidsGameStage) => {
    const b = nextStage === 1 ? 95 : nextStage === 2 ? 125 : 155;
    setStage(nextStage);
    setGrid(Array(9).fill(null));
    setBudget(b);
    setWon(false);
    setLastFact(WAQF_BUILDINGS[0].factAr);
  };

  const handlePlaceTile = (tileIdx: number) => {
    if (won || grid[tileIdx] !== null) return;
    if (budget < selectedBuilding.cost) {
      onGentleTryAgain();
      return;
    }
    const nextGrid = [...grid];
    nextGrid[tileIdx] = selectedBuilding;
    const nextBudget = budget - selectedBuilding.cost;
    setGrid(nextGrid);
    setBudget(nextBudget);
    setLastFact(selectedBuilding.factAr);
    onPositivePop();

    const nextTotals = nextGrid.reduce(
      (acc, b) => {
        if (!b) return acc;
        acc.knowledge += b.knowledge;
        acc.mercy += b.mercy;
        acc.blessing += b.blessing;
        return acc;
      },
      { knowledge: 0, mercy: 0, blessing: 0 }
    );

    if (
      nextTotals.knowledge >= targetEach &&
      nextTotals.mercy >= targetEach &&
      nextTotals.blessing >= targetEach
    ) {
      setWon(true);
      const stars = (nextBudget >= 20 ? 3 : nextBudget >= 5 ? 2 : 1) as 1 | 2 | 3;
      onStageWin({
        gameId: 'waqf_builder',
        stage,
        stars,
        xpEarned: 50 + stage * 15,
        coinsEarned: 30 + stage * 10,
        message: isAr
          ? `مبدع يا معماري ${childName}! بنيت مدينة وقف عامرة بالعلم والرحمة والبركة!`
          : `Amazing Architect ${childName}! Your Waqf City thrives!`,
      });
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
      <StageSelectorBar
        isAr={isAr}
        selectedStage={stage}
        stageProgress={stageProgress}
        onSelectStage={resetStage}
        encyclopediaLink={{
          labelAr: 'تاريخ الحضارة الإسلامية',
          labelEn: 'Islamic Civilization',
          route: { view: 'encyclopedia', slug: 'seerah' },
        }}
        onNavigateEncyclopedia={onNavigateEncyclopedia}
      />

      {/* City Goals */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-2.5 text-center">
          🪙 {isAr ? 'الوقف المتاح' : 'Budget'}: <span className="text-amber-600 dark:text-amber-400">{budget}</span>
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-2.5 text-center">
          📚 {isAr ? 'العلم' : 'Knowledge'}: <span className={stats.knowledge >= targetEach ? 'text-emerald-600' : ''}>{stats.knowledge}/{targetEach}</span>
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-2.5 text-center">
          💚 {isAr ? 'الرحمة' : 'Mercy'}: <span className={stats.mercy >= targetEach ? 'text-emerald-600' : ''}>{stats.mercy}/{targetEach}</span>
        </div>
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-2.5 text-center">
          🌟 {isAr ? 'البركة' : 'Blessing'}: <span className={stats.blessing >= targetEach ? 'text-emerald-600' : ''}>{stats.blessing}/{targetEach}</span>
        </div>
      </div>

      {/* Building Palette */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {WAQF_BUILDINGS.map((b) => {
          const active = selectedBuilding.id === b.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setSelectedBuilding(b);
                setLastFact(b.factAr);
              }}
              className={`p-2 rounded-xl border-2 text-center transition-all cursor-pointer ${
                active
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-white'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              <div className="text-2xl leading-none">{b.emoji}</div>
              <div className="text-[11px] font-bold mt-1 break-words leading-snug">{isAr ? b.nameAr : b.nameEn}</div>
              <div className="text-[10px] opacity-85">🪙 {b.cost}</div>
            </button>
          );
        })}
      </div>

      {/* 3x3 City Land Grid */}
      <div className="grid grid-cols-3 gap-2.5 max-w-sm mx-auto">
        {grid.map((cell, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handlePlaceTile(i)}
            className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${
              cell
                ? 'border-emerald-500 bg-emerald-500/12 cursor-default'
                : 'border-dashed border-[var(--zahed-gold)]/55 bg-[var(--bg-surface)] hover:bg-[var(--zahed-gold)]/15 cursor-pointer'
            }`}
          >
            {cell ? (
              <>
                <span className="text-3xl">{cell.emoji}</span>
                <span className="text-[11px] font-bold text-[var(--text-primary)] px-1 text-center">
                  {isAr ? cell.nameAr : cell.nameEn}
                </span>
              </>
            ) : (
              <span className="text-xs font-bold text-[var(--text-muted)]">+ {isAr ? 'ابنِ هنا' : 'Build'}</span>
            )}
          </button>
        ))}
      </div>

      {/* Educational Waqf Fact + Reset */}
      <div className="rounded-xl bg-[var(--zahed-gold)]/12 border border-[var(--zahed-gold)]/35 p-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-[var(--text-primary)] leading-relaxed flex-1">
          🏛️ {lastFact}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => resetStage(stage)}
            className="min-h-[34px] px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold cursor-pointer inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isAr ? 'إعادة' : 'Reset'}</span>
          </button>
          {won && stage < 3 && (
            <button
              type="button"
              onClick={() => resetStage((stage + 1) as KidsGameStage)}
              className="min-h-[34px] px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
            >
              {isAr ? `المرحلة ${stage + 1}` : `Stage ${stage + 1}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 8. ⛵ سفينة الحروف والأذكار (Letter & Adhkar Sea Voyage)
 * ============================================================================ */

export const LetterShipGamePanel: React.FC<NewKidsGameCommonProps> = ({
  isAr,
  childName,
  stageProgress,
  onStageWin,
  onGentleTryAgain,
  onPositivePop,
  onSpeak,
  onNavigateEncyclopedia,
}) => {
  const [stage, setStage] = useState<KidsGameStage>(stageProgress.unlockedStage);
  const pack = LETTER_SHIP_STAGES.find((s) => s.stage === stage) || LETTER_SHIP_STAGES[0];
  const [itemIdx, setItemIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [wrongChoice, setWrongChoice] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const active = pack.items[itemIdx] || pack.items[0];
  const progressPct = finished ? 100 : Math.round((itemIdx / pack.items.length) * 100);

  const resetStage = (nextStage: KidsGameStage) => {
    setStage(nextStage);
    setItemIdx(0);
    setMistakes(0);
    setWrongChoice(null);
    setFinished(false);
  };

  const handleCatch = (choice: string) => {
    if (finished) return;
    if (choice === active.target) {
      onPositivePop();
      onSpeak(choice);
      if (itemIdx + 1 < pack.items.length) {
        setItemIdx((i) => i + 1);
        setWrongChoice(null);
      } else {
        setFinished(true);
        const stars = (mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1) as 1 | 2 | 3;
        onStageWin({
          gameId: 'letter_ship',
          stage,
          stars,
          xpEarned: 35 + stage * 15,
          coinsEarned: 20 + stage * 10,
          message: isAr
            ? `أحسنت يا قبطان ${childName}! وصلت سفينتك لميناء «${pack.titleAr}» بسلام!`
            : `Great Captain ${childName}! Your ship reached the port!`,
        });
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongChoice(choice);
      onGentleTryAgain();
      window.setTimeout(() => setWrongChoice(null), 650);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 sm:p-5 space-y-4">
      <StageSelectorBar
        isAr={isAr}
        selectedStage={stage}
        stageProgress={stageProgress}
        onSelectStage={resetStage}
        encyclopediaLink={{
          labelAr: 'أسماء الله الحسنى والأذكار',
          labelEn: '99 Names & Adhkar',
          route: { view: 'encyclopedia', slug: 'aqidah' },
        }}
        onNavigateEncyclopedia={onNavigateEncyclopedia}
      />

      {/* Animated Sea Voyage Track */}
      <div className="rounded-2xl bg-gradient-to-r from-sky-900 via-cyan-800 to-teal-800 text-white p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-bold">
          <span>⛵ {pack.titleAr}</span>
          <span>🏝️ {progressPct}%</span>
        </div>
        <div className="relative h-8 rounded-full bg-white/15 overflow-hidden flex items-center px-2">
          <div
            className="h-2 rounded-full bg-[var(--zahed-gold)] transition-all duration-500"
            style={{ width: `${Math.max(12, progressPct)}%` }}
          />
          <span
            className="absolute text-xl transition-all duration-500"
            style={{ insetInlineStart: `calc(${Math.min(88, Math.max(4, progressPct))}% )` }}
          >
            ⛵
          </span>
        </div>
      </div>

      {!finished ? (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--zahed-gold)]/45 p-4 sm:p-5 space-y-4 text-center">
          <p className="text-xs font-bold text-[var(--accent-secondary)]">{pack.targetPromptAr}</p>
          <h4 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-relaxed">
            {active.meaningAr}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {active.choices.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => handleCatch(ch)}
                className={`min-h-[52px] px-4 py-2.5 rounded-2xl border-2 font-editorial text-lg font-bold transition-all cursor-pointer ${
                  wrongChoice === ch
                    ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-sky-500 hover:-translate-y-0.5'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-emerald-500/40 p-5 text-center space-y-3">
          <div className="text-4xl">⛵🏆</div>
          <p className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {isAr ? `وصلت السفينة لميناء العلم في المرحلة ${stage}!` : `Ship Arrived! Stage ${stage} Cleared!`}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => resetStage(stage)}
              className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold cursor-pointer"
            >
              {isAr ? 'إبحار جديد' : 'Sail Again'}
            </button>
            {stage < 3 && (
              <button
                type="button"
                onClick={() => resetStage((stage + 1) as KidsGameStage)}
                className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
              >
                {isAr ? `المرحلة ${stage + 1}` : `Stage ${stage + 1}`}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Re-export icons used for convenience
export { CheckCircle2, Star, Trophy };
