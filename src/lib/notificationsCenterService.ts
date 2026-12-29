import { getTodayHijriNotification } from './hijriCalendarService';
import {
  getChildMemorizedSurahNumbers,
  getKidsLevelInfo,
  loadKidsGameProgress,
} from './kidsGameProgressService';
import {
  getActiveWeeklyChallenge,
  loadFamilyChallengeProgress,
} from './familyChallengeService';
import { FAMILY_TREE_STORAGE_KEY, type FamilyTreeState } from './familyTreeService';
import type { AppRoute, ChatbotUnansweredRecord } from '../types/zahed';

/**
 * Al-Zahid Interactive Notifications Center Service
 * -------------------------------------------------
 * Combines:
 *  1. Direct Support Replies from Super Admin / Editorial Team (highest priority!)
 *  2. Time-aware Daily Worship & Interactive Check-ins (Quran daily wird, Prayer check-in,
 *     Morning/Evening Adhkar & Tasbih, Hijri occasions, Hifz review, Kids Yalla Nalab milestone)
 *
 * Clicking or dismissing ANY notification immediately persists its cleared ID for today
 * (or marks a Support Reply read) so it disappears cleanly right away.
 */

const CLEARED_NOTIFS_KEY = 'zahed_cleared_notifs_v1';

export type NotificationKind =
  | 'admin_support_ticket'
  | 'admin_review_entry'
  | 'admin_community_msg'
  | 'support_reply'
  | 'quran_wird'
  | 'prayer_checkin'
  | 'adhkar_tasbih'
  | 'hijri_occasion'
  | 'hifz_review'
  | 'kids_games'
  | 'family_challenge';

export interface AdminNotificationContext {
  isStaff: boolean;
  pendingQuestions: ChatbotUnansweredRecord[];
  pendingReviewCount?: number;
  recentCommunityMessages?: Array<{
    id: string;
    senderName: string;
    text: string;
  }>;
}

export interface ZahidNotificationItem {
  id: string;
  kind: NotificationKind;
  emoji: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  ctaAr: string;
  ctaEn: string;
  route?: AppRoute;
  supportRecord?: ChatbotUnansweredRecord;
  priority: number; // higher = shown first
}

function getTodayDateKey(now: Date = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function loadClearedState(): { dateKey: string; ids: string[] } {
  const today = getTodayDateKey();
  try {
    const raw = localStorage.getItem(CLEARED_NOTIFS_KEY);
    if (!raw) return { dateKey: today, ids: [] };
    const parsed = JSON.parse(raw) as { dateKey?: string; ids?: string[] };
    if (parsed.dateKey !== today || !Array.isArray(parsed.ids)) {
      return { dateKey: today, ids: [] };
    }
    return { dateKey: today, ids: parsed.ids };
  } catch {
    return { dateKey: today, ids: [] };
  }
}

export function getClearedNotificationIdsToday(): Set<string> {
  return new Set(loadClearedState().ids);
}

export function clearNotificationIdToday(id: string): void {
  const state = loadClearedState();
  if (!state.ids.includes(id)) {
    state.ids.push(id);
    try {
      localStorage.setItem(CLEARED_NOTIFS_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }
}

export function clearMultipleNotificationIdsToday(ids: string[]): void {
  const state = loadClearedState();
  const merged = Array.from(new Set([...state.ids, ...ids]));
  try {
    localStorage.setItem(CLEARED_NOTIFS_KEY, JSON.stringify({ dateKey: state.dateKey, ids: merged }));
  } catch {
    // ignore
  }
}

function getCurrentPrayerSlot(hour: number): {
  id: string;
  nameAr: string;
  nameEn: string;
} {
  if (hour >= 4 && hour < 11) return { id: 'fajr', nameAr: 'الفجر والضحى', nameEn: 'Fajr & Duha' };
  if (hour >= 11 && hour < 15) return { id: 'dhuhr', nameAr: 'الظهر', nameEn: 'Dhuhr' };
  if (hour >= 15 && hour < 18) return { id: 'asr', nameAr: 'العصر', nameEn: 'Asr' };
  if (hour >= 18 && hour < 20) return { id: 'maghrib', nameAr: 'المغرب', nameEn: 'Maghrib' };
  return { id: 'isha', nameAr: 'العشاء والوتر', nameEn: 'Isha & Witr' };
}

export function buildActiveNotifications(
  unreadSupportReplies: ChatbotUnansweredRecord[],
  clearedToday: Set<string>,
  now: Date = new Date(),
  adminContext?: AdminNotificationContext
): ZahidNotificationItem[] {
  const list: ZahidNotificationItem[] = [];
  const todayKey = getTodayDateKey(now);
  const hour = now.getHours();

  // 0. Super Admin & Staff Live Alerts (highest priority — top of bell!)
  if (adminContext?.isStaff) {
    // 0a. Incoming user questions / support tickets awaiting Super Admin reply
    const pendingQ = adminContext.pendingQuestions || [];
    for (const ticket of pendingQ.slice(0, 6)) {
      const notifId = `admin_ticket_${ticket.id}`;
      if (clearedToday.has(notifId)) continue;
      const who = ticket.askerName || ticket.askerEmail || 'زائر';
      list.push({
        id: notifId,
        kind: 'admin_support_ticket',
        emoji: '📩',
        titleAr: `رسالة جديدة للسوبر أدمن من ${who}`,
        titleEn: `New Support Ticket from ${who}`,
        bodyAr: `«${ticket.questionText.slice(0, 75)}${ticket.questionText.length > 75 ? '...' : ''}» — بانتظار ردك المباشر.`,
        bodyEn: `"${ticket.questionText.slice(0, 75)}${ticket.questionText.length > 75 ? '...' : ''}" — awaiting your reply.`,
        ctaAr: 'الرد من لوحة الإدارة',
        ctaEn: 'Reply in Admin',
        route: { view: 'admin', tab: 'chatbot' },
        priority: 120,
      });
    }

    // 0b. Content entries awaiting scholarly/editorial review
    if ((adminContext.pendingReviewCount || 0) > 0) {
      const reviewNotifId = `admin_review_${todayKey}_${adminContext.pendingReviewCount}`;
      if (!clearedToday.has(reviewNotifId)) {
        list.push({
          id: reviewNotifId,
          kind: 'admin_review_entry',
          emoji: '📝',
          titleAr: `مواد جديدة قيد المراجعة (${adminContext.pendingReviewCount})`,
          titleEn: `Entries Awaiting Review (${adminContext.pendingReviewCount})`,
          bodyAr: 'توجد مواد معرفية مرسلة للمراجعة والتوثيق العلمي في لوحة السوبر أدمن.',
          bodyEn: 'Submitted encyclopedia entries are waiting for scholarly review in Admin.',
          ctaAr: 'مراجعة المواد',
          ctaEn: 'Review Entries',
          route: { view: 'admin', tab: 'entries' },
          priority: 115,
        });
      }
    }

    // 0c. Recent user / family community messages
    for (const msg of (adminContext.recentCommunityMessages || []).slice(0, 3)) {
      const commNotifId = `admin_comm_${msg.id}`;
      if (clearedToday.has(commNotifId)) continue;
      list.push({
        id: commNotifId,
        kind: 'admin_community_msg',
        emoji: '💬',
        titleAr: `رسالة مجتمعية جديدة · ${msg.senderName}`,
        titleEn: `New Community Message · ${msg.senderName}`,
        bodyAr: `«${msg.text.slice(0, 75)}${msg.text.length > 75 ? '...' : ''}»`,
        bodyEn: `"${msg.text.slice(0, 75)}${msg.text.length > 75 ? '...' : ''}"`,
        ctaAr: 'افتح الأسرة والمجتمع',
        ctaEn: 'Open Community',
        route: { view: 'encyclopedia', slug: 'community' },
        priority: 110,
      });
    }
  }

  // 1. Direct Support Replies from Super Admin / Editorial Team (top priority!)
  for (const rec of unreadSupportReplies) {
    if (!rec.adminReply?.trim()) continue;
    const notifId = `support_reply_${rec.id}`;
    if (clearedToday.has(notifId)) continue;
    list.push({
      id: notifId,
      kind: 'support_reply',
      emoji: '🎧',
      titleAr: 'رد جديد من الدعم الفني',
      titleEn: 'New Support Reply',
      bodyAr: `بخصوص سؤالك «${rec.questionText.slice(0, 60)}${rec.questionText.length > 60 ? '...' : ''}» — اضغط لقراءة إجابة الدعم داخل رفيقي.`,
      bodyEn: `Regarding "${rec.questionText.slice(0, 60)}" — tap to read the full reply inside Rafiqi.`,
      ctaAr: 'اقرأ الرد الآن',
      ctaEn: 'Read Reply',
      supportRecord: rec,
      priority: 100,
    });
  }

  // 2. Hijri Occasion / White Days Notification
  const hijriToday = getTodayHijriNotification(now);
  if (hijriToday && !clearedToday.has(hijriToday.id)) {
    list.push({
      id: hijriToday.id,
      kind: 'hijri_occasion',
      emoji: '🌙',
      titleAr: hijriToday.titleAr,
      titleEn: hijriToday.titleEn,
      bodyAr: hijriToday.bodyAr,
      bodyEn: hijriToday.bodyEn,
      ctaAr: 'التقويم الهجري',
      ctaEn: 'Hijri Calendar',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'hijri' },
      priority: 80,
    });
  }

  // 3. Time-Aware Prayer Check-in
  const slot = getCurrentPrayerSlot(hour);
  const prayerId = `prayer_${todayKey}_${slot.id}`;
  if (!clearedToday.has(prayerId)) {
    list.push({
      id: prayerId,
      kind: 'prayer_checkin',
      emoji: '🕌',
      titleAr: `هل أدّيت صلاة ${slot.nameAr}؟`,
      titleEn: `Have you prayed ${slot.nameEn}?`,
      bodyAr: 'تذكير لطيف بالمحافظة على الصلاة في وقتها والاطلاع على مواقيت اليوم والقبلة.',
      bodyEn: 'A gentle reminder to keep your prayer on time and view today’s prayer schedule.',
      ctaAr: 'مواقيت الصلاة',
      ctaEn: 'Prayer Times',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer' },
      priority: 70,
    });
  }

  // 4. Daily Quran Wird Reminder
  const quranId = `quran_wird_${todayKey}`;
  if (!clearedToday.has(quranId)) {
    list.push({
      id: quranId,
      kind: 'quran_wird',
      emoji: '📖',
      titleAr: 'وردك اليومي من القرآن الكريم',
      titleEn: 'Your Daily Quran Wird',
      bodyAr: 'لا تجعل يومك يمر دون تلاوة صفحات من كتاب الله — تابع خطة الختمة بضغطة واحدة.',
      bodyEn: 'Don’t let the day pass without reciting from the Quran — continue your Khatmah plan.',
      ctaAr: 'افتح خطة الختمة',
      ctaEn: 'Open Khatmah',
      route: { view: 'encyclopedia', slug: 'quran', branchId: 'khatmah' },
      priority: 65,
    });
  }

  // 5. Morning / Evening Adhkar & Tasbih
  const isMorning = hour < 15;
  const adhkarId = `adhkar_${todayKey}_${isMorning ? 'am' : 'pm'}`;
  if (!clearedToday.has(adhkarId)) {
    list.push({
      id: adhkarId,
      kind: 'adhkar_tasbih',
      emoji: '📿',
      titleAr: isMorning ? 'أذكار الصباح والسبحة' : 'أذكار المساء والسبحة',
      titleEn: isMorning ? 'Morning Adhkar & Tasbih' : 'Evening Adhkar & Tasbih',
      bodyAr: isMorning
        ? 'حصّن يومك بأذكار الصباح واستفتح نهارك بذكر الله وطمأنينة القلب.'
        : 'اختم مساءك بأذكار المساء والتسبيح لتنال السكينة والبركة.',
      bodyEn: isMorning
        ? 'Begin your morning with authentic remembrance and peace of heart.'
        : 'Close your evening with authentic Adhkar and Tasbih.',
      ctaAr: 'افتح الأذكار',
      ctaEn: 'Open Adhkar',
      route: { view: 'encyclopedia', slug: 'adhkar', branchId: 'tasbih' },
      priority: 60,
    });
  }

  // 6. Hifz Review Reminder (if user has memorized Surahs tracked)
  const memorizedSurahs = getChildMemorizedSurahNumbers();
  const hifzId = `hifz_review_${todayKey}`;
  if (memorizedSurahs.length > 0 && !clearedToday.has(hifzId)) {
    list.push({
      id: hifzId,
      kind: 'hifz_review',
      emoji: '🎙️',
      titleAr: `مراجعة سريعة لحفظك (${memorizedSurahs.length} سورة)`,
      titleEn: `Quick Hifz Review (${memorizedSurahs.length} Surahs)`,
      bodyAr: 'تثبيت الحفظ بالاستماع والتسميع يرسّخ الآيات في قلبك.',
      bodyEn: 'A quick review session keeps your memorized Surahs strong and fresh.',
      ctaAr: 'مدرب الحفظ والتسميع',
      ctaEn: 'Hifz Trainer',
      route: { view: 'memorization' },
      priority: 55,
    });
  }

  // 7. Kids «يلا نلعب» Milestone Nudge (if child started playing)
  const kidsProg = loadKidsGameProgress();
  const kidsId = `kids_play_${todayKey}`;
  if (kidsProg.xp > 0 && !clearedToday.has(kidsId)) {
    const kidsLevel = getKidsLevelInfo(kidsProg.xp);
    list.push({
      id: kidsId,
      kind: 'kids_games',
      emoji: '🎮',
      titleAr: `تحدي براعم الزاهد · المستوى ${kidsLevel.level}`,
      titleEn: `Al-Zahid Buds · Level ${kidsLevel.level}`,
      bodyAr: `اجمع نجوماً وأوسمةً جديدة في ألعاب «يلا نلعب» (رصيدك الآن ${kidsProg.coins} عملة ذهبية)!`,
      bodyEn: `Earn new stars & badges in Let’s Play games (${kidsProg.coins} gold coins so far)!`,
      ctaAr: 'يلا نلعب',
      ctaEn: "Let's Play",
      route: { view: 'encyclopedia', slug: 'buds', branchId: 'yalla-nalab' },
      priority: 50,
    });
  }

  // 8. Smart Weekly Family Challenge Nudge (when family tree has members & challenge pending)
  try {
    const rawTree = localStorage.getItem(FAMILY_TREE_STORAGE_KEY);
    if (rawTree) {
      const parsedTree = JSON.parse(rawTree) as Partial<FamilyTreeState>;
      const livingMembers = Array.isArray(parsedTree.members)
        ? parsedTree.members.filter((m) => m && !m.isDeceased)
        : [];
      if (livingMembers.length > 0) {
        const { weekKey, challenge } = getActiveWeeklyChallenge(now);
        const famProg = loadFamilyChallengeProgress(now);
        const famNotifId = `family_challenge_${weekKey}`;
        const ownerDone = famProg.completedParticipantIds.includes('owner');
        if (!ownerDone && !clearedToday.has(famNotifId)) {
          list.push({
            id: famNotifId,
            kind: 'family_challenge',
            emoji: challenge.emoji,
            titleAr: `تحدي الأسرة الأسبوعي: ${challenge.titleAr}`,
            titleEn: `Weekly Family Challenge: ${challenge.titleEn}`,
            bodyAr: `${challenge.descAr} (${famProg.completedParticipantIds.length}/${livingMembers.length + 1} أتمّوه حتى الآن)`,
            bodyEn: `${challenge.descEn} (${famProg.completedParticipantIds.length}/${livingMembers.length + 1} completed)`,
            ctaAr: 'افتح تحدي العيلة',
            ctaEn: 'Open Family Challenge',
            route: { view: 'account' },
            priority: 68,
          });
        }
      }
    }
  } catch {
    // ignore malformed storage
  }

  const deduped = Array.from(new Map(list.map((item) => [item.id, item])).values());
  return deduped.sort((a, b) => b.priority - a.priority);
}
