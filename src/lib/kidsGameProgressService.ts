/**
 * Al-Zahid Kids Game Progression, Levels, Stages & Achievements Service
 * ---------------------------------------------------------------------
 * Unified offline-first progression engine connecting:
 *  - Yalla Nalab Arcade games (12 interactive Islamic games with 3 progressive stages each)
 *  - Child's actual memorized Quran Surahs (`zahed_hifz_progress_v1`)
 *  - Buds Story stars (`zahed_buds_stars_v1`) & Arcade stars (`zahed_kids_arcade_v1`)
 *  - Active Child Mode profile (`familyTreeService`)
 *  - Personal Library / My Achievements display (`DailyWorshipSummary`)
 */

export const KIDS_GAME_PROGRESS_KEY = 'zahed_kids_game_progress_v2';
export const KIDS_PROGRESS_EVENT = 'zahed:kids-progress-updated';

export type KidsGameStage = 1 | 2 | 3;

export type KidsAgeBucket = 'all' | 'buds' | 'cubs' | 'youth';

export interface GameStageProgress {
  unlockedStage: KidsGameStage;
  bestStarsByStage: Partial<Record<KidsGameStage, 1 | 2 | 3>>;
  completions: number;
  lastPlayedAt?: string;
}

export interface KidsBadgeDefinition {
  id: string;
  emoji: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export interface KidsGameProgressState {
  xp: number;
  coins: number;
  totalStarsEarned: number;
  stages: Record<string, GameStageProgress>;
  unlockedBadges: string[];
  totalWins: number;
  updatedAt: string;
}

export interface KidsLevelInfo {
  level: number;
  titleAr: string;
  titleEn: string;
  emoji: string;
  currentXp: number;
  levelMinXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

export const KIDS_LEVEL_LADDER: Array<{
  level: number;
  minXp: number;
  emoji: string;
  titleAr: string;
  titleEn: string;
}> = [
  { level: 1, minXp: 0, emoji: '🌱', titleAr: 'برعم الزاهد', titleEn: 'Little Bud' },
  { level: 2, minXp: 80, emoji: '💧', titleAr: 'بطل الطهارة', titleEn: 'Purity Hero' },
  { level: 3, minXp: 180, emoji: '🕌', titleAr: 'نجم الصلاة', titleEn: 'Prayer Star' },
  { level: 4, minXp: 320, emoji: '📖', titleAr: 'حافظ صغير', titleEn: 'Young Memorizer' },
  { level: 5, minXp: 500, emoji: '⚖️', titleAr: 'التاجر الأمين', titleEn: 'Honest Merchant' },
  { level: 6, minXp: 720, emoji: '🧭', titleAr: 'مستكشف السيرة', titleEn: 'Seerah Explorer' },
  { level: 7, minXp: 980, emoji: '🔍', titleAr: 'محقق الفقه', titleEn: 'Fiqh Detective' },
  { level: 8, minXp: 1300, emoji: '🏛️', titleAr: 'باني الحضارة', titleEn: 'Civilization Builder' },
  { level: 9, minXp: 1680, emoji: '🚀', titleAr: 'فارس النور', titleEn: 'Knight of Light' },
  { level: 10, minXp: 2100, emoji: '👑', titleAr: 'تاج الزاهد', titleEn: 'Al-Zahid Crown' },
];

export const KIDS_BADGES: KidsBadgeDefinition[] = [
  {
    id: 'first_win',
    emoji: '🌟',
    titleAr: 'أول انتصار',
    titleEn: 'First Victory',
    descAr: 'أكملت أول مرحلة بنجاح في عالم يلا نلعب',
    descEn: 'Completed your first stage in Yalla Nalab',
  },
  {
    id: 'tajweed_master',
    emoji: '🛡️',
    titleAr: 'حارس التجويد',
    titleEn: 'Tajweed Guardian',
    descAr: 'اجتزت تحدّي أحكام التجويد القرآني',
    descEn: 'Mastered a Quranic Tajweed challenge',
  },
  {
    id: 'mutashabihat_hero',
    emoji: '📜',
    titleAr: 'بطل المتشابهات والحفظ',
    titleEn: 'Quran Precision Hero',
    descAr: 'أتممت جولة في ميدان المتشابهات والآيات',
    descEn: 'Completed a round in Mutashabihat Arena',
  },
  {
    id: 'fiqh_detective',
    emoji: '🔍',
    titleAr: 'محقق الفقه الأزهري',
    titleEn: 'Al-Azhar Fiqh Detective',
    descAr: 'حللت قضايا فقهية بالأدلة الشرعية الصحيحة',
    descEn: 'Solved verified Fiqh cases with evidence',
  },
  {
    id: 'honest_merchant',
    emoji: '🪙',
    titleAr: 'التاجر الصدوق الأمين',
    titleEn: 'Truthful Merchant',
    descAr: 'التزمت بالأمانة والسماحة في السوق الصغير',
    descEn: 'Practiced honesty and fairness in Little Merchant',
  },
  {
    id: 'seerah_explorer',
    emoji: '🧭',
    titleAr: 'مستكشف السيرة النبوية',
    titleEn: 'Seerah Explorer',
    descAr: 'تخطيت محطات متاهة السيرة النبوية بنجاح',
    descEn: 'Navigated the Prophetic Seerah Maze',
  },
  {
    id: 'light_racer',
    emoji: '⚡',
    titleAr: 'بطل سباق النور',
    titleEn: 'Light Speed Champion',
    descAr: 'فزت في سباق النور السريع وجمعت الأذكار',
    descEn: 'Won the Light Speed Dhikr Racer',
  },
  {
    id: 'waqf_architect',
    emoji: '🏛️',
    titleAr: 'معماري الوقف الخيري',
    titleEn: 'Waqf City Architect',
    descAr: 'بنيت مدينة إسلامية عامرة بالعلم والرحمة',
    descEn: 'Built a thriving Islamic Waqf city',
  },
  {
    id: 'stage3_champ',
    emoji: '🏆',
    titleAr: 'بطل المرحلة الثالثة',
    titleEn: 'Stage 3 Champion',
    descAr: 'أتممت المستوى الثالث (البطل) في إحدى الألعاب',
    descEn: 'Cleared Hero Stage 3 in any game',
  },
  {
    id: 'all_rounder',
    emoji: '👑',
    titleAr: 'نجم الزاهد الشامل',
    titleEn: 'Al-Zahid All-Star',
    descAr: 'أكملت ٥ ألعاب مختلفة وجمعت أكثر من ٣٠٠ نقطة خبرة',
    descEn: 'Cleared 5 different games and earned 300+ XP',
  },
];

const DEFAULT_PROGRESS: KidsGameProgressState = {
  xp: 0,
  coins: 0,
  totalStarsEarned: 0,
  stages: {},
  unlockedBadges: [],
  totalWins: 0,
  updatedAt: new Date(0).toISOString(),
};

export function loadKidsGameProgress(): KidsGameProgressState {
  try {
    const raw = localStorage.getItem(KIDS_GAME_PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, stages: {}, unlockedBadges: [] };
    const parsed = JSON.parse(raw) as Partial<KidsGameProgressState>;
    return {
      xp: Number.isFinite(Number(parsed.xp)) ? Math.max(0, Number(parsed.xp)) : 0,
      coins: Number.isFinite(Number(parsed.coins)) ? Math.max(0, Number(parsed.coins)) : 0,
      totalStarsEarned: Number.isFinite(Number(parsed.totalStarsEarned))
        ? Math.max(0, Number(parsed.totalStarsEarned))
        : 0,
      stages: parsed.stages && typeof parsed.stages === 'object' ? parsed.stages : {},
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      totalWins: Number.isFinite(Number(parsed.totalWins)) ? Math.max(0, Number(parsed.totalWins)) : 0,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return { ...DEFAULT_PROGRESS, stages: {}, unlockedBadges: [] };
  }
}

export function saveKidsGameProgress(state: KidsGameProgressState): void {
  try {
    localStorage.setItem(KIDS_GAME_PROGRESS_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent(KIDS_PROGRESS_EVENT, { detail: state }));
  } catch {
    // ignore storage quota errors
  }
}

export function getKidsLevelInfo(xp: number): KidsLevelInfo {
  const safeXp = Math.max(0, Math.floor(xp));
  let current = KIDS_LEVEL_LADDER[0];
  let next = KIDS_LEVEL_LADDER[1];
  for (let i = 0; i < KIDS_LEVEL_LADDER.length; i += 1) {
    if (safeXp >= KIDS_LEVEL_LADDER[i].minXp) {
      current = KIDS_LEVEL_LADDER[i];
      next = KIDS_LEVEL_LADDER[i + 1] || KIDS_LEVEL_LADDER[i];
    }
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const progressPercent =
    current.level === next.level
      ? 100
      : Math.min(100, Math.round(((safeXp - current.minXp) / span) * 100));

  return {
    level: current.level,
    titleAr: current.titleAr,
    titleEn: current.titleEn,
    emoji: current.emoji,
    currentXp: safeXp,
    levelMinXp: current.minXp,
    nextLevelXp: next.minXp,
    progressPercent,
  };
}

export function getGameStageProgress(
  state: KidsGameProgressState,
  gameId: string
): GameStageProgress {
  return (
    state.stages[gameId] || {
      unlockedStage: 1,
      bestStarsByStage: {},
      completions: 0,
    }
  );
}

export interface RecordStageWinResult {
  nextState: KidsGameProgressState;
  leveledUp: boolean;
  newLevel: KidsLevelInfo;
  newlyUnlockedBadges: KidsBadgeDefinition[];
  unlockedNextStage: KidsGameStage | null;
}

/**
 * Records a stage victory, unlocks the next stage (1 -> 2 -> 3), awards XP/stars/coins,
 * unlocks earned badges, and syncs with local notification milestone if leveled up.
 */
export function recordKidsStageWin(params: {
  gameId: string;
  stage: KidsGameStage;
  stars: 1 | 2 | 3;
  xpEarned: number;
  coinsEarned?: number;
}): RecordStageWinResult {
  const prev = loadKidsGameProgress();
  const prevLevel = getKidsLevelInfo(prev.xp);
  const prevStageRec = getGameStageProgress(prev, params.gameId);

  const prevBest = prevStageRec.bestStarsByStage[params.stage] || 0;
  const bestStars = Math.max(prevBest, params.stars) as 1 | 2 | 3;

  let nextUnlocked = prevStageRec.unlockedStage;
  let unlockedNextStage: KidsGameStage | null = null;
  if (params.stage === 1 && prevStageRec.unlockedStage < 2) {
    nextUnlocked = 2;
    unlockedNextStage = 2;
  } else if (params.stage === 2 && prevStageRec.unlockedStage < 3) {
    nextUnlocked = 3;
    unlockedNextStage = 3;
  }

  const nextStages: Record<string, GameStageProgress> = {
    ...prev.stages,
    [params.gameId]: {
      unlockedStage: nextUnlocked,
      bestStarsByStage: {
        ...prevStageRec.bestStarsByStage,
        [params.stage]: bestStars,
      },
      completions: prevStageRec.completions + 1,
      lastPlayedAt: new Date().toISOString(),
    },
  };

  const nextXp = prev.xp + Math.max(10, Math.round(params.xpEarned));
  const nextCoins = prev.coins + Math.max(5, Math.round(params.coinsEarned ?? params.stars * 10));
  const nextWins = prev.totalWins + 1;
  const nextStarsTotal = prev.totalStarsEarned + params.stars;

  // Compute newly unlocked badges
  const badgeSet = new Set(prev.unlockedBadges);
  const newlyUnlockedIds: string[] = [];
  const grant = (id: string) => {
    if (!badgeSet.has(id)) {
      badgeSet.add(id);
      newlyUnlockedIds.push(id);
    }
  };

  grant('first_win');
  if (params.gameId === 'tajweed_guardian') grant('tajweed_master');
  if (params.gameId === 'mutashabihat_arena' || params.gameId === 'short_surah') grant('mutashabihat_hero');
  if (params.gameId === 'fiqh_detective') grant('fiqh_detective');
  if (params.gameId === 'little_merchant') grant('honest_merchant');
  if (params.gameId === 'seerah_maze' || params.gameId === 'prophet_adventure') grant('seerah_explorer');
  if (params.gameId === 'light_racer') grant('light_racer');
  if (params.gameId === 'waqf_builder') grant('waqf_architect');
  if (params.stage === 3) grant('stage3_champ');
  if (Object.keys(nextStages).length >= 5 && nextXp >= 300) grant('all_rounder');

  const nextState: KidsGameProgressState = {
    xp: nextXp,
    coins: nextCoins,
    totalStarsEarned: nextStarsTotal,
    stages: nextStages,
    unlockedBadges: Array.from(badgeSet),
    totalWins: nextWins,
    updatedAt: new Date().toISOString(),
  };

  saveKidsGameProgress(nextState);

  const newLevel = getKidsLevelInfo(nextXp);
  const leveledUp = newLevel.level > prevLevel.level;
  const newlyUnlockedBadges = KIDS_BADGES.filter((b) => newlyUnlockedIds.includes(b.id));

  return {
    nextState,
    leveledUp,
    newLevel,
    newlyUnlockedBadges,
    unlockedNextStage,
  };
}

/**
 * Reads the child's actual memorized Surahs from `zahed_hifz_progress_v1`
 * so Quran games can celebrate and connect with what the child has memorized!
 */
export function getChildMemorizedSurahNumbers(): number[] {
  try {
    const raw = localStorage.getItem('zahed_hifz_progress_v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Record<string, { status?: string; memorizedAyahs?: number[] }>;
    if (!parsed || typeof parsed !== 'object') return [];
    const surahs: number[] = [];
    for (const [k, v] of Object.entries(parsed)) {
      const num = Number(k);
      if (
        Number.isFinite(num) &&
        num >= 1 &&
        num <= 114 &&
        v &&
        (v.status === 'mastered' ||
          v.status === 'memorized' ||
          (Array.isArray(v.memorizedAyahs) && v.memorizedAyahs.length > 0))
      ) {
        surahs.push(num);
      }
    }
    return surahs;
  } catch {
    return [];
  }
}

export function getTotalStageStars(state: KidsGameProgressState): number {
  let sum = 0;
  for (const g of Object.values(state.stages)) {
    for (const s of Object.values(g.bestStarsByStage)) {
      if (typeof s === 'number') sum += s;
    }
  }
  return sum;
}
