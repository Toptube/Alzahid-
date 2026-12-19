import type { FamilyTreeState } from './familyTreeService';

export interface WeeklyFamilyChallengeDef {
  id: string;
  emoji: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  rewardAr: string;
  rewardEn: string;
  points: number;
}

export interface FamilyChallengeProgress {
  weekKey: string;
  challengeId: string;
  /** IDs of participants who completed this week's challenge ('owner' or member.id) */
  completedParticipantIds: string[];
  totalCompletedWeeks: number;
  updatedAt: number;
}

const STORAGE_KEY = 'zahed_family_weekly_challenge_v1';
const CHALLENGE_EVENT = 'zahed:family-challenge-updated';

export const WEEKLY_FAMILY_CHALLENGES: WeeklyFamilyChallengeDef[] = [
  {
    id: 'kahf-circle',
    emoji: '📖',
    titleAr: 'جلسة سورة الكهف العائلية',
    titleEn: 'Family Surah Al-Kahf Circle',
    descAr: 'قراءة سورة الكهف (أو أول ١٠ آيات منها مع الأطفال) ومشاركة فائدة واحدة تعلّمها كل فرد.',
    descEn: 'Read Surah Al-Kahf (or its first 10 verses with kids) and share one lesson together.',
    rewardAr: 'نور بين الجمعتين · +٥٠ نقطة عائلية',
    rewardEn: 'Light between two Fridays · +50 Family Points',
    points: 50,
  },
  {
    id: 'grandpa-tale-night',
    emoji: '🌙',
    titleAr: 'سهرة حدوتة من براعم الزاهد',
    titleEn: 'Al-Zahid Buds Story Night',
    descAr: 'قراءة حدوتة مصوّرة من «براعم الزاهد» مع الأطفال وتنفيذ نشاط الرسم والسؤال في آخرها.',
    descEn: 'Read an illustrated Al-Zahid Buds story with the kids and complete its drawing activity.',
    rewardAr: 'دفء أسري وقيمة قرآنية · +٤٠ نقطة عائلية',
    rewardEn: 'Family warmth & Quranic value · +40 Family Points',
    points: 40,
  },
  {
    id: 'dua-roots',
    emoji: '🤲',
    titleAr: 'دعاء للوالدين والأجداد وصلة الرحم',
    titleEn: 'Dua for Parents, Grandparents & Kinship',
    descAr: 'الاتصال بجد أو جدة أو عم أو خال، والدعاء بالرحمة لمن انتقل إلى رحمة الله من شجرة العيلة.',
    descEn: 'Call an elder relative and make heartfelt dua for departed loved ones in your family tree.',
    rewardAr: 'بركة في العمر والرزق · +٥٠ نقطة عائلية',
    rewardEn: 'Blessing in life & sustenance · +50 Family Points',
    points: 50,
  },
  {
    id: 'adhkar-streak',
    emoji: '📿',
    titleAr: 'تحدي أذكار الصباح والمساء ٣ أيام',
    titleEn: '3-Day Morning & Evening Adhkar Challenge',
    descAr: 'تذكير بعضنا البعض بأذكار الصباح أو المساء لثلاثة أيام متتالية هذا الأسبوع.',
    descEn: 'Remind each other to recite morning or evening Adhkar for 3 days this week.',
    rewardAr: 'حصن وسكينة للبيت · +٤٥ نقطة عائلية',
    rewardEn: 'Peace & protection for the home · +45 Family Points',
    points: 45,
  },
  {
    id: 'secret-kindness',
    emoji: '💛',
    titleAr: 'تحدي الصدقة الخفية وجبر الخواطر',
    titleEn: 'Secret Sadaqah & Kindness Challenge',
    descAr: 'يقوم كل فرد في الأسرة بعمل خير بسيط (ابتسامة، مساعدة، صدقة يسيرة) لإدخال السرور على قلب مسلم.',
    descEn: 'Each family member performs one simple act of kindness or charity to brighten someone’s day.',
    rewardAr: 'أحب الأعمال إلى الله · +٥٠ نقطة عائلية',
    rewardEn: 'Most beloved deeds to Allah · +50 Family Points',
    points: 50,
  },
  {
    id: 'salawat-friday',
    emoji: '🌿',
    titleAr: 'تحدي ١٠٠ صلاة على النبي ﷺ',
    titleEn: '100 Salawat upon the Prophet ﷺ',
    descAr: 'ترديد الصلاة الإبراهيمية أو الصلاة على النبي ﷺ ١٠٠ مرة خلال الأسبوع باستخدام السبحة الإلكترونية.',
    descEn: 'Send 100 blessings upon Prophet Muhammad ﷺ across the week using the digital Tasbih.',
    rewardAr: 'كفاية الهم ومغفرة الذنب · +٤٠ نقطة عائلية',
    rewardEn: 'Relief from worry · +40 Family Points',
    points: 40,
  },
];

/** Returns stable week identifier like "2026-W51" (Friday-friendly weekly rotation). */
export function getCurrentIsoWeekKey(now: Date = new Date()): string {
  const utc = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((utc.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${utc.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function getActiveWeeklyChallenge(now: Date = new Date()): {
  weekKey: string;
  challenge: WeeklyFamilyChallengeDef;
} {
  const weekKey = getCurrentIsoWeekKey(now);
  const weekNum = parseInt(weekKey.split('-W')[1] || '1', 10) || 1;
  const idx = (weekNum - 1) % WEEKLY_FAMILY_CHALLENGES.length;
  return {
    weekKey,
    challenge: WEEKLY_FAMILY_CHALLENGES[idx],
  };
}

export function loadFamilyChallengeProgress(now: Date = new Date()): FamilyChallengeProgress {
  const { weekKey, challenge } = getActiveWeeklyChallenge(now);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        weekKey,
        challengeId: challenge.id,
        completedParticipantIds: [],
        totalCompletedWeeks: 0,
        updatedAt: Date.now(),
      };
    }
    const parsed = JSON.parse(raw) as Partial<FamilyChallengeProgress>;
    const prevWeeks = typeof parsed.totalCompletedWeeks === 'number' ? parsed.totalCompletedWeeks : 0;
    if (parsed.weekKey !== weekKey) {
      const bonusWeek =
        Array.isArray(parsed.completedParticipantIds) && parsed.completedParticipantIds.length > 0
          ? 1
          : 0;
      const fresh: FamilyChallengeProgress = {
        weekKey,
        challengeId: challenge.id,
        completedParticipantIds: [],
        totalCompletedWeeks: prevWeeks + bonusWeek,
        updatedAt: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return {
      weekKey,
      challengeId: challenge.id,
      completedParticipantIds: Array.isArray(parsed.completedParticipantIds)
        ? parsed.completedParticipantIds.filter((x): x is string => typeof x === 'string')
        : [],
      totalCompletedWeeks: prevWeeks,
      updatedAt: Number(parsed.updatedAt || Date.now()),
    };
  } catch {
    return {
      weekKey,
      challengeId: challenge.id,
      completedParticipantIds: [],
      totalCompletedWeeks: 0,
      updatedAt: Date.now(),
    };
  }
}

export function toggleFamilyChallengeParticipant(
  participantId: string,
  now: Date = new Date()
): FamilyChallengeProgress {
  const current = loadFamilyChallengeProgress(now);
  const exists = current.completedParticipantIds.includes(participantId);
  const nextIds = exists
    ? current.completedParticipantIds.filter((id) => id !== participantId)
    : [...current.completedParticipantIds, participantId];
  const next: FamilyChallengeProgress = {
    ...current,
    completedParticipantIds: nextIds,
    updatedAt: Date.now(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(CHALLENGE_EVENT, { detail: next }));
  } catch {
    // ignore
  }
  return next;
}

export function subscribeFamilyChallenge(
  cb: (progress: FamilyChallengeProgress) => void
): () => void {
  const onEvent = () => cb(loadFamilyChallengeProgress());
  window.addEventListener(CHALLENGE_EVENT, onEvent);
  window.addEventListener('storage', onEvent);
  return () => {
    window.removeEventListener(CHALLENGE_EVENT, onEvent);
    window.removeEventListener('storage', onEvent);
  };
}

export function buildWeeklyChallengeWhatsAppText(
  treeState: FamilyTreeState,
  challenge: WeeklyFamilyChallengeDef,
  completedCount: number,
  totalCount: number,
  isAr: boolean
): string {
  const title = treeState.familyTitle || (isAr ? 'عائلتنا' : 'Our Family');
  if (isAr) {
    return [
      `${challenge.emoji} تحدي الأسبوع في «${title}» — عالم الزاهد`,
      `✨ ${challenge.titleAr}`,
      `${challenge.descAr}`,
      `📊 أتمّه حتى الآن: ${completedCount} من ${totalCount} فرد`,
      `شاركونا الأجر والبركة هذا الأسبوع 🌿`,
    ].join('\n');
  }
  return [
    `${challenge.emoji} Weekly Challenge in "${title}" — Al-Zahid`,
    `✨ ${challenge.titleEn}`,
    `${challenge.descEn}`,
    `📊 Completed so far: ${completedCount} / ${totalCount} members`,
    `Join us in this week's family blessing 🌿`,
  ].join('\n');
}
