/**
 * Al-Zahid Family & Friends Khatmah & Dhikr Circles Service
 * ---------------------------------------------------------
 * Zero-friction offline-first & WhatsApp-shareable family worship circles.
 * Supports:
 * - 30-Juz Collaborative Family Quran Khatmah circles (claim & complete any Juz 1..30)
 * - Weekly Family Dhikr & Tasbih Challenge circles (shared weekly target + member tallies)
 * - Human-friendly Invite Code (e.g. ZHD-4829) + compact Base64 Sync Token
 *   so family members can share and import circle state over WhatsApp or any messenger.
 */

export const FAMILY_CIRCLES_STORAGE_KEY = 'zahed_family_circles_v1';

export type FamilyCircleType = 'khatmah' | 'dhikr';

export interface FamilyCircleMember {
  id: string;
  name: string;
  dhikrCount: number;
}

export interface FamilyCircle {
  id: string;
  code: string; // e.g., ZHD-4829
  title: string;
  type: FamilyCircleType;
  createdAt: string;
  weeklyDhikrTarget: number;
  dhikrPhraseAr: string;
  members: FamilyCircleMember[];
  /** Juz number (1..30) -> { memberName, completed } */
  juzAssignments: Record<number, { memberName: string; completed: boolean }>;
}

export interface FamilyCirclesState {
  activeMemberName: string;
  circles: FamilyCircle[];
}

function randomCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `ZHD-${digits}`;
}

function makeId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export function loadFamilyCirclesState(): FamilyCirclesState {
  try {
    const raw = localStorage.getItem(FAMILY_CIRCLES_STORAGE_KEY);
    if (!raw) return { activeMemberName: '', circles: [] };
    const parsed = JSON.parse(raw) as Partial<FamilyCirclesState>;
    return {
      activeMemberName: typeof parsed.activeMemberName === 'string' ? parsed.activeMemberName : '',
      circles: Array.isArray(parsed.circles) ? parsed.circles : [],
    };
  } catch {
    return { activeMemberName: '', circles: [] };
  }
}

export function saveFamilyCirclesState(state: FamilyCirclesState): void {
  try {
    localStorage.setItem(FAMILY_CIRCLES_STORAGE_KEY, JSON.stringify(state));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:circles-changed', { detail: state }));
    }
  } catch {
    // ignore storage errors
  }
}

export function createFamilyCircle(params: {
  title: string;
  type: FamilyCircleType;
  creatorName: string;
  weeklyDhikrTarget?: number;
  dhikrPhraseAr?: string;
}): FamilyCircle {
  const cleanCreator = params.creatorName.trim() || 'عضو العائلة';
  return {
    id: makeId('circle'),
    code: randomCode(),
    title: params.title.trim() || (params.type === 'khatmah' ? 'ختمة العائلة الأسبوعية' : 'حلقة الذكر والتسبيح'),
    type: params.type,
    createdAt: new Date().toISOString().slice(0, 10),
    weeklyDhikrTarget: Math.max(100, params.weeklyDhikrTarget || 1000),
    dhikrPhraseAr: params.dhikrPhraseAr?.trim() || 'سبحان الله وبحمده، سبحان الله العظيم',
    members: [{ id: makeId('mem'), name: cleanCreator, dhikrCount: 0 }],
    juzAssignments: {},
  };
}

export function getCircleKhatmahStats(circle: FamilyCircle): {
  completedCount: number;
  claimedCount: number;
  percent: number;
} {
  let completedCount = 0;
  let claimedCount = 0;
  for (let j = 1; j <= 30; j++) {
    const entry = circle.juzAssignments[j];
    if (entry) {
      claimedCount += 1;
      if (entry.completed) completedCount += 1;
    }
  }
  return {
    completedCount,
    claimedCount,
    percent: Math.round((completedCount / 30) * 100),
  };
}

export function getCircleDhikrTotal(circle: FamilyCircle): number {
  return circle.members.reduce((sum, m) => sum + Math.max(0, m.dhikrCount || 0), 0);
}

/**
 * Encodes a circle snapshot into a compact UTF-8-safe share token prefixed with `ZAHED-CIRCLE:`.
 */
export function encodeCircleShareToken(circle: FamilyCircle): string {
  const compact = {
    c: circle.code,
    t: circle.title,
    y: circle.type,
    g: circle.weeklyDhikrTarget,
    p: circle.dhikrPhraseAr,
    m: circle.members.map((m) => [m.name, m.dhikrCount]),
    j: Object.entries(circle.juzAssignments).map(([k, v]) => [Number(k), v.memberName, v.completed ? 1 : 0]),
  };
  const json = JSON.stringify(compact);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return `ZAHED-CIRCLE:${btoa(bin)}`;
}

/**
 * Parses either a full `ZAHED-CIRCLE:...` token (even pasted inside a WhatsApp message)
 * or a short invite code `ZHD-1234` (creating a joined circle shell ready for tracking).
 */
export function decodeCircleInviteInput(
  rawInput: string,
  joiningMemberName: string
): FamilyCircle | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  const cleanJoiner = joiningMemberName.trim() || 'عضو جديد';

  // 1. Check for full encoded token anywhere inside pasted message
  const tokenMatch = trimmed.match(/ZAHED-CIRCLE:([A-Za-z0-9+/=]+)/);
  if (tokenMatch) {
    try {
      const bin = atob(tokenMatch[1]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const json = new TextDecoder().decode(bytes);
      const parsed = JSON.parse(json) as {
        c?: string;
        t?: string;
        y?: FamilyCircleType;
        g?: number;
        p?: string;
        m?: Array<[string, number]>;
        j?: Array<[number, string, number]>;
      };

      const members: FamilyCircleMember[] = Array.isArray(parsed.m)
        ? parsed.m.map(([name, count]) => ({
            id: makeId('mem'),
            name: String(name || 'عضو'),
            dhikrCount: Number(count || 0),
          }))
        : [];
      if (!members.some((m) => m.name === cleanJoiner)) {
        members.push({ id: makeId('mem'), name: cleanJoiner, dhikrCount: 0 });
      }

      const juzAssignments: FamilyCircle['juzAssignments'] = {};
      if (Array.isArray(parsed.j)) {
        for (const [juz, memberName, doneFlag] of parsed.j) {
          if (juz >= 1 && juz <= 30) {
            juzAssignments[juz] = {
              memberName: String(memberName || 'عضو'),
              completed: Boolean(doneFlag),
            };
          }
        }
      }

      return {
        id: makeId('circle'),
        code: String(parsed.c || randomCode()).toUpperCase(),
        title: String(parsed.t || 'ختمة العائلة المشتركة'),
        type: parsed.y === 'dhikr' ? 'dhikr' : 'khatmah',
        createdAt: new Date().toISOString().slice(0, 10),
        weeklyDhikrTarget: Number(parsed.g || 1000),
        dhikrPhraseAr: String(parsed.p || 'سبحان الله وبحمده، سبحان الله العظيم'),
        members,
        juzAssignments,
      };
    } catch {
      return null;
    }
  }

  // 2. Fallback: short code like ZHD-4829
  const codeMatch = trimmed.toUpperCase().match(/ZHD-[0-9]{4}/);
  if (codeMatch) {
    return {
      id: makeId('circle'),
      code: codeMatch[0],
      title: `ختمة العائلة (${codeMatch[0]})`,
      type: 'khatmah',
      createdAt: new Date().toISOString().slice(0, 10),
      weeklyDhikrTarget: 1000,
      dhikrPhraseAr: 'سبحان الله وبحمده، سبحان الله العظيم',
      members: [{ id: makeId('mem'), name: cleanJoiner, dhikrCount: 0 }],
      juzAssignments: {},
    };
  }

  return null;
}

export function buildCircleWhatsAppInviteText(circle: FamilyCircle, isAr: boolean): string {
  const token = encodeCircleShareToken(circle);
  if (circle.type === 'khatmah') {
    const stats = getCircleKhatmahStats(circle);
    if (isAr) {
      return [
        `📖 دعوة للانضمام إلى «${circle.title}» في موسوعة الزاهد`,
        `كود الدعوة: ${circle.code}`,
        `الإنجاز الحالي: ${stats.completedCount} من ٣٠ جزءاً (${stats.percent}%)`,
        `المشاركون: ${circle.members.map((m) => m.name).join('، ')}`,
        `انسخ الرسالة بالكامل والصقها في قسم «مجتمع الزاهد ← حلقات العائلة»:`,
        token,
      ].join('\n');
    }
    return [
      `📖 Join "${circle.title}" on Al-Zahid`,
      `Invite Code: ${circle.code}`,
      `Progress: ${stats.completedCount}/30 Juz (${stats.percent}%)`,
      `Paste this message inside Al-Zahid Community -> Family Circles:`,
      token,
    ].join('\n');
  }

  const total = getCircleDhikrTotal(circle);
  if (isAr) {
    return [
      `🌿 دعوة للانضمام إلى «${circle.title}» في موسوعة الزاهد`,
      `الورد: ${circle.dhikrPhraseAr}`,
      `كود الدعوة: ${circle.code}`,
      `الإنجاز الحالي: ${total} من ${circle.weeklyDhikrTarget} تسبيحة`,
      `انسخ الرسالة والصقها في قسم «مجتمع الزاهد ← حلقات العائلة»:`,
      token,
    ].join('\n');
  }
  return [
    `🌿 Join "${circle.title}" on Al-Zahid`,
    `Invite Code: ${circle.code}`,
    `Progress: ${total}/${circle.weeklyDhikrTarget} Dhikr`,
    `Paste this message inside Al-Zahid Community -> Family Circles:`,
    token,
  ].join('\n');
}
