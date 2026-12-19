import type { AppLocale } from '../i18n/languages';
import { ENCYCLOPEDIAS } from '../data/encyclopedias';
import { getPublicSiteOrigin } from './cleanRoutes';

export const FAMILY_TREE_STORAGE_KEY = 'zahed_family_tree_v1';
export const CHILD_MODE_STORAGE_KEY = 'zahed_child_mode_v1';

export type FamilyMemberGender = 'male' | 'female';

export type FamilyRelation =
  | 'son'
  | 'daughter'
  | 'spouse'
  | 'father'
  | 'mother'
  | 'brother'
  | 'sister'
  | 'grandfather'
  | 'grandmother'
  | 'uncle'
  | 'aunt'
  | 'sibling_spouse'
  | 'nephew_niece'
  | 'grandchild';

export type FamilyAccessTier = 'kids' | 'youth' | 'adult';

export type OwnerRoleKey =
  | 'dad'
  | 'mom'
  | 'brother'
  | 'sister'
  | 'grandpa'
  | 'grandma'
  | 'husband'
  | 'wife'
  | 'son'
  | 'daughter'
  | 'relative';

export interface FamilySpouseEntry {
  id: string;
  name: string;
  gender: FamilyMemberGender;
  isDeceased?: boolean;
  inviteCode?: string;
  linkedUid?: string;
  linkedDisplayName?: string;
}

export interface FamilySubChild {
  id: string;
  name: string;
  gender: FamilyMemberGender;
  birthDate?: string;
  manualAge?: number;
  spouseId?: string;
  inviteCode: string;
  joined?: boolean;
  linkedUid?: string;
  linkedDisplayName?: string;
  linkedInviteId?: string;
}

export interface FamilyTreeMember {
  id: string;
  name: string;
  relation: FamilyRelation;
  gender?: FamilyMemberGender;
  birthDate?: string; // ISO YYYY-MM-DD
  manualAge?: number;
  isDeceased?: boolean;
  maritalStatus?: 'single' | 'married';
  spouses?: FamilySpouseEntry[];
  subChildren?: FamilySubChild[];
  allowedSlugs: string[];
  inviteCode: string;
  joined: boolean;
  linkedUid?: string;
  linkedDisplayName?: string;
  linkedInviteId?: string;
  inviteEmail?: string;
  cheersCount: number;
  createdAt: number;
}

export interface FamilyChatMessage {
  id: string;
  senderName: string;
  senderRelation: string;
  text: string;
  timestamp: number;
  kind: 'message' | 'cheer' | 'milestone';
}

export interface FamilyTreeState {
  ownerName: string;
  ownerGender: FamilyMemberGender;
  ownerRoleKey: OwnerRoleKey;
  ownerMaritalStatus?: 'single' | 'married';
  ownerSpouses?: FamilySpouseEntry[];
  familyTitle: string;
  treeDedication: string;
  members: FamilyTreeMember[];
  chatMessages: FamilyChatMessage[];
  updatedAt: number;
}

export interface ActiveChildModeState {
  memberId: string;
  memberName: string;
  inviterName: string;
  inviterRoleLabel: string;
  tier: FamilyAccessTier;
  allowedSlugs: string[];
  activatedAt: number;
}

export interface FamilyInvitePayload {
  v: 1;
  inviter: string;
  inviterRoleKey: OwnerRoleKey;
  name: string;
  rel: FamilyRelation;
  age?: number;
  tier: FamilyAccessTier;
  slugs: string[];
  code: string;
  cloudInviteId?: string;
}

export interface KidsProgressSnapshot {
  storyStars: number;
  completedStoriesCount: number;
  arcadeStars: number;
  totalStars: number;
  watchedVideosCount: number;
}

export const ALL_ENCYCLOPEDIA_SLUGS: string[] = ENCYCLOPEDIAS.map((e) => e.id);

export const KIDS_DEFAULT_SLUGS: string[] = ['buds', 'quran', 'adhkar'];

export const YOUTH_DEFAULT_SLUGS: string[] = [
  'buds',
  'youth',
  'quran',
  'hadith',
  'fiqh',
  'yaqeen',
  'seerah',
  'adhkar',
  'audio',
  'studio',
  'my-library',
];

export const PARENT_TOGGLEABLE_SLUGS: string[] = [
  'buds',
  'quran',
  'adhkar',
  'seerah',
  'hadith',
  'fiqh',
  'yaqeen',
  'aqidah',
  'audio',
  'studio',
  'youth',
  'manhood',
  'woman',
  'family',
  'my-library',
];

// Dignified, respectful kinship labels across all 8 languages
export const RELATION_LABELS: Record<FamilyRelation, Record<AppLocale, string>> = {
  son: {
    ar: 'ابني',
    en: 'My Son',
    es: 'Mi Hijo',
    fr: 'Mon Fils',
    nl: 'Mijn Zoon',
    de: 'Mein Sohn',
    tr: 'Oğlum',
    id: 'Putraku',
    it: 'Mio Figlio',
  },
  daughter: {
    ar: 'ابنتي',
    en: 'My Daughter',
    es: 'Mi Hija',
    fr: 'Ma Fille',
    nl: 'Mijn Dochter',
    de: 'Meine Tochter',
    tr: 'Kızım',
    id: 'Putriku',
    it: 'Mia Figlia',
  },
  spouse: {
    ar: 'زوجي / زوجتي',
    en: 'My Spouse',
    es: 'Mi Cónyuge',
    fr: 'Mon Conjoint',
    nl: 'Mijn Partner',
    de: 'Mein Ehepartner',
    tr: 'Eşim',
    id: 'Pasanganku',
    it: 'Mio Coniuge',
  },
  father: {
    ar: 'أبي',
    en: 'My Father',
    es: 'Mi Padre',
    fr: 'Mon Père',
    nl: 'Mijn Vader',
    de: 'Mein Vater',
    tr: 'Babam',
    id: 'Ayahku',
    it: 'Mio Padre',
  },
  mother: {
    ar: 'أمي',
    en: 'My Mother',
    es: 'Mi Madre',
    fr: 'Ma Mère',
    nl: 'Mijn Moeder',
    de: 'Meine Mutter',
    tr: 'Annem',
    id: 'Ibuku',
    it: 'Mia Madre',
  },
  brother: {
    ar: 'أخي',
    en: 'My Brother',
    es: 'Mi Hermano',
    fr: 'Mon Frère',
    nl: 'Mijn Broer',
    de: 'Mein Bruder',
    tr: 'Erkek Kardeşim',
    id: 'Saudaraku (Lk)',
    it: 'Mio Fratello',
  },
  sister: {
    ar: 'أختي',
    en: 'My Sister',
    es: 'Mi Hermana',
    fr: 'Ma Sœur',
    nl: 'Mijn Zus',
    de: 'Meine Schwester',
    tr: 'Kız Kardeşim',
    id: 'Saudariku (Pr)',
    it: 'Mia Sorella',
  },
  grandfather: {
    ar: 'جدي',
    en: 'My Grandfather',
    es: 'Mi Abuelo',
    fr: 'Mon Grand-père',
    nl: 'Mijn Opa',
    de: 'Mein Großvater',
    tr: 'Dedem',
    id: 'Kakekku',
    it: 'Mio Nonno',
  },
  grandmother: {
    ar: 'جدتي',
    en: 'My Grandmother',
    es: 'Mi Abuela',
    fr: 'Ma Grand-mère',
    nl: 'Mijn Oma',
    de: 'Meine Großmutter',
    tr: 'Ninem',
    id: 'Nenekku',
    it: 'Mia Nonna',
  },
  uncle: {
    ar: 'عمي / خالي',
    en: 'My Uncle',
    es: 'Mi Tío',
    fr: 'Mon Oncle',
    nl: 'Mijn Oom',
    de: 'Mein Onkel',
    tr: 'Amcam / Dayım',
    id: 'Pamanku',
    it: 'Mio Zio',
  },
  aunt: {
    ar: 'عمتي / خالتي',
    en: 'My Aunt',
    es: 'Mi Tía',
    fr: 'Ma Tante',
    nl: 'Mijn Tante',
    de: 'Meine Tante',
    tr: 'Halam / Teyzem',
    id: 'Bibiku',
    it: 'Mia Zia',
  },
  sibling_spouse: {
    ar: 'زوجة أخي / زوج أختي',
    en: 'Sibling’s Spouse',
    es: 'Cuñado / Cuñada',
    fr: 'Conjoint du frère/sœur',
    nl: 'Partner van broer/zus',
    de: 'Partner von Geschwister',
    tr: 'Kardeş Eşi',
    id: 'Ipar',
    it: 'Cognato/a',
  },
  nephew_niece: {
    ar: 'ابن أخي / ابنة أخي',
    en: 'Nephew / Niece',
    es: 'Sobrino / Sobrina',
    fr: 'Neveu / Nièce',
    nl: 'Neefje / Nichtje',
    de: 'Neffe / Nichte',
    tr: 'Yeğenim',
    id: 'Keponakan',
    it: 'Nipote',
  },
  grandchild: {
    ar: 'حفيدي / حفيدتي',
    en: 'My Grandchild',
    es: 'Mi Nieto / Nieta',
    fr: 'Mon Petit-enfant',
    nl: 'Mijn Kleinkind',
    de: 'Mein Enkelkind',
    tr: 'Torunum',
    id: 'Cucuku',
    it: 'Mio Nipote',
  },
};

export function getGenderedRelationLabel(
  relation: FamilyRelation,
  gender: FamilyMemberGender | undefined,
  locale: AppLocale
): string {
  if (locale === 'ar') {
    if (relation === 'spouse') return gender === 'male' ? 'زوجي' : gender === 'female' ? 'زوجتي' : 'زوجي / زوجتي';
    if (relation === 'sibling_spouse') return gender === 'male' ? 'زوج أختي' : gender === 'female' ? 'زوجة أخي' : 'زوجة أخي / زوج أختي';
    if (relation === 'nephew_niece') return gender === 'female' ? 'ابنة أخي' : 'ابن أخي';
    if (relation === 'grandchild') return gender === 'female' ? 'حفيدتي' : 'حفيدي';
  }
  return RELATION_LABELS[relation]?.[locale] || RELATION_LABELS[relation]?.en || String(relation);
}

// Dignified, non-possessive self-role labels ("أب", "أم", "ابن", "ابنة", "أخ", "أخت"...)
export const OWNER_ROLE_LABELS: Record<OwnerRoleKey, Record<AppLocale, string>> = {
  dad: {
    ar: 'أب',
    en: 'Father',
    es: 'Padre',
    fr: 'Père',
    nl: 'Vader',
    de: 'Vater',
    tr: 'Baba',
    id: 'Ayah',
    it: 'Padre',
  },
  mom: {
    ar: 'أم',
    en: 'Mother',
    es: 'Madre',
    fr: 'Mère',
    nl: 'Moeder',
    de: 'Mutter',
    tr: 'Anne',
    id: 'Ibu',
    it: 'Madre',
  },
  son: {
    ar: 'ابن',
    en: 'Son',
    es: 'Hijo',
    fr: 'Fils',
    nl: 'Zoon',
    de: 'Sohn',
    tr: 'Oğul',
    id: 'Putra',
    it: 'Figlio',
  },
  daughter: {
    ar: 'ابنة',
    en: 'Daughter',
    es: 'Hija',
    fr: 'Fille',
    nl: 'Dochter',
    de: 'Tochter',
    tr: 'Kız',
    id: 'Putri',
    it: 'Figlia',
  },
  brother: {
    ar: 'أخ',
    en: 'Brother',
    es: 'Hermano',
    fr: 'Frère',
    nl: 'Broer',
    de: 'Bruder',
    tr: 'Erkek Kardeş',
    id: 'Saudara',
    it: 'Fratello',
  },
  sister: {
    ar: 'أخت',
    en: 'Sister',
    es: 'Hermana',
    fr: 'Sœur',
    nl: 'Zus',
    de: 'Schwester',
    tr: 'Kız Kardeş',
    id: 'Saudari',
    it: 'Sorella',
  },
  husband: {
    ar: 'زوج',
    en: 'Husband',
    es: 'Esposo',
    fr: 'Époux',
    nl: 'Echtgenoot',
    de: 'Ehemann',
    tr: 'Eş (Erkek)',
    id: 'Suami',
    it: 'Marito',
  },
  wife: {
    ar: 'زوجة',
    en: 'Wife',
    es: 'Esposa',
    fr: 'Épouse',
    nl: 'Echtgenote',
    de: 'Ehefrau',
    tr: 'Eş (Kadın)',
    id: 'Istri',
    it: 'Moglie',
  },
  grandpa: {
    ar: 'جد',
    en: 'Grandfather',
    es: 'Abuelo',
    fr: 'Grand-père',
    nl: 'Grootvader',
    de: 'Großvater',
    tr: 'Dede',
    id: 'Kakek',
    it: 'Nonno',
  },
  grandma: {
    ar: 'جدة',
    en: 'Grandmother',
    es: 'Abuela',
    fr: 'Grand-mère',
    nl: 'Grootmoeder',
    de: 'Großmutter',
    tr: 'Nine',
    id: 'Nenek',
    it: 'Nonna',
  },
  relative: {
    ar: 'فرد من العائلة',
    en: 'Family Member',
    es: 'Miembro Familiar',
    fr: 'Membre de la famille',
    nl: 'Familielid',
    de: 'Familienmitglied',
    tr: 'Aile Üyesi',
    id: 'Anggota Keluarga',
    it: 'Membro della Famiglia',
  },
};

export function inferOwnerGenderFromRole(roleKey: OwnerRoleKey): FamilyMemberGender {
  if (
    roleKey === 'mom' ||
    roleKey === 'daughter' ||
    roleKey === 'sister' ||
    roleKey === 'wife' ||
    roleKey === 'grandma'
  ) {
    return 'female';
  }
  return 'male';
}

export function getReciprocalRelation(
  relationFromSender: FamilyRelation,
  senderGender: FamilyMemberGender
): FamilyRelation {
  switch (relationFromSender) {
    case 'brother':
    case 'sister':
      return senderGender === 'female' ? 'sister' : 'brother';
    case 'son':
    case 'daughter':
      return senderGender === 'female' ? 'mother' : 'father';
    case 'father':
    case 'mother':
      return senderGender === 'female' ? 'daughter' : 'son';
    case 'spouse':
      return 'spouse';
    case 'grandfather':
    case 'grandmother':
      return 'grandchild';
    case 'grandchild':
      return senderGender === 'female' ? 'grandmother' : 'grandfather';
    case 'uncle':
    case 'aunt':
      return 'nephew_niece';
    case 'nephew_niece':
      return senderGender === 'female' ? 'aunt' : 'uncle';
    case 'sibling_spouse':
      return 'sibling_spouse';
    default:
      return 'brother';
  }
}

export function inferDefaultGenderForRelation(relation: FamilyRelation): FamilyMemberGender {
  if (
    relation === 'daughter' ||
    relation === 'mother' ||
    relation === 'sister' ||
    relation === 'grandmother' ||
    relation === 'aunt'
  ) {
    return 'female';
  }
  return 'male';
}

export function getMemberAge(
  member: Pick<FamilyTreeMember, 'birthDate' | 'manualAge'>,
  now: Date = new Date()
): number | null {
  if (member.birthDate && /^\d{4}-\d{2}-\d{2}$/.test(member.birthDate)) {
    const [y, m, d] = member.birthDate.split('-').map(Number);
    let age = now.getFullYear() - y;
    const monthDiff = now.getMonth() + 1 - m;
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < d)) {
      age -= 1;
    }
    if (age >= 0 && age <= 120) return age;
  }
  if (typeof member.manualAge === 'number' && Number.isFinite(member.manualAge)) {
    return Math.max(0, Math.min(120, Math.floor(member.manualAge)));
  }
  return null;
}

export function getAccessTierForAge(age: number | null): FamilyAccessTier {
  if (age !== null && age <= 12) return 'kids';
  if (age !== null && age <= 22) return 'youth';
  return 'adult';
}

export function getDefaultSlugsForTier(tier: FamilyAccessTier): string[] {
  if (tier === 'kids') return [...KIDS_DEFAULT_SLUGS];
  if (tier === 'youth') return [...YOUTH_DEFAULT_SLUGS];
  return [...ALL_ENCYCLOPEDIA_SLUGS];
}

export function getRelationGeneration(
  relation: FamilyRelation
): 'roots' | 'parents' | 'peers' | 'children' {
  if (relation === 'grandfather' || relation === 'grandmother') return 'roots';
  if (relation === 'father' || relation === 'mother' || relation === 'uncle' || relation === 'aunt') {
    return 'parents';
  }
  if (
    relation === 'son' ||
    relation === 'daughter' ||
    relation === 'nephew_niece' ||
    relation === 'grandchild'
  ) {
    return 'children';
  }
  return 'peers';
}

function generateShortInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'ZHD-';
  for (let i = 0; i < 6; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function createDefaultFamilyTreeState(
  ownerName = '',
  locale: AppLocale = 'ar'
): FamilyTreeState {
  const safeOwner = ownerName.trim() || (locale === 'ar' ? 'ولي الأمر' : 'Family Host');
  return {
    ownerName: safeOwner,
    ownerGender: 'male',
    ownerRoleKey: 'dad',
    familyTitle: locale === 'ar' ? `شجرة عائلة ${safeOwner}` : `${safeOwner}'s Family Tree`,
    treeDedication:
      locale === 'ar'
        ? 'اللهم بارك في ذريتنا وألف بين قلوبنا واجمعنا على طاعتك'
        : 'O Allah, bless our family, unite our hearts, and gather us in goodness',
    members: [],
    chatMessages: [
      {
        id: 'welcome-family-chat',
        senderName: locale === 'ar' ? 'مساحة عائلتك الخاصة' : 'Your Private Family Space',
        senderRelation: locale === 'ar' ? 'ترحيب' : 'Welcome',
        text:
          locale === 'ar'
            ? 'مرحباً بك في ركن «دردشة العائلة» — مساحة خاصة ١٠٠٪ بعائلتك فقط، ومنفصلة تماماً عن مجتمع الزاهد العام. شارك فيها التشجيع لأبنائك وخطط الختمة اليومية!'
            : 'Welcome to your Private Family Chat — 100% private to your family and completely separate from the public Al-Zahid Community. Share encouragement for your children and daily Quran goals here!',
        timestamp: Date.now(),
        kind: 'milestone',
      },
    ],
    updatedAt: Date.now(),
  };
}

export function loadFamilyTreeState(
  defaultOwnerName?: string,
  locale: AppLocale = 'ar'
): FamilyTreeState {
  if (typeof localStorage === 'undefined') {
    return createDefaultFamilyTreeState(defaultOwnerName, locale);
  }
  try {
    const raw = localStorage.getItem(FAMILY_TREE_STORAGE_KEY);
    if (!raw) return createDefaultFamilyTreeState(defaultOwnerName, locale);
    const parsed = JSON.parse(raw) as Partial<FamilyTreeState>;
    if (!parsed || typeof parsed !== 'object') {
      return createDefaultFamilyTreeState(defaultOwnerName, locale);
    }
    return {
      ownerName:
        typeof parsed.ownerName === 'string' && parsed.ownerName.trim()
          ? parsed.ownerName
          : defaultOwnerName?.trim() || (locale === 'ar' ? 'ولي الأمر' : 'Family Host'),
      ownerGender: parsed.ownerGender === 'female' ? 'female' : 'male',
      ownerRoleKey:
        parsed.ownerRoleKey && parsed.ownerRoleKey in OWNER_ROLE_LABELS
          ? parsed.ownerRoleKey
          : 'dad',
      ownerMaritalStatus:
        parsed.ownerMaritalStatus === 'married' ? 'married' : parsed.ownerMaritalStatus === 'single' ? 'single' : undefined,
      ownerSpouses: Array.isArray(parsed.ownerSpouses) ? parsed.ownerSpouses : [],
      familyTitle:
        typeof parsed.familyTitle === 'string' && parsed.familyTitle.trim()
          ? parsed.familyTitle
          : locale === 'ar'
            ? 'شجرة عائلتي'
            : 'My Family Tree',
      treeDedication:
        typeof parsed.treeDedication === 'string'
          ? parsed.treeDedication
          : locale === 'ar'
            ? 'اللهم بارك في ذريتنا وألف بين قلوبنا واجمعنا على طاعتك'
            : 'O Allah, bless our family and unite our hearts',
      members: Array.isArray(parsed.members) ? parsed.members : [],
      chatMessages: Array.isArray(parsed.chatMessages) ? parsed.chatMessages : [],
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return createDefaultFamilyTreeState(defaultOwnerName, locale);
  }
}

export function saveFamilyTreeState(state: FamilyTreeState): FamilyTreeState {
  const next: FamilyTreeState = { ...state, updatedAt: Date.now() };
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(FAMILY_TREE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota edge cases
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('zahed:family-tree-updated', { detail: next }));
  }
  return next;
}

export function addFamilyMemberToState(
  state: FamilyTreeState,
  input: {
    name: string;
    relation: FamilyRelation;
    gender?: FamilyMemberGender;
    birthDate?: string;
    manualAge?: number;
    isDeceased?: boolean;
    maritalStatus?: 'single' | 'married';
    customAllowedSlugs?: string[];
    linkedUid?: string;
    linkedDisplayName?: string;
    linkedInviteId?: string;
    joined?: boolean;
  }
): { state: FamilyTreeState; member: FamilyTreeMember } {
  const age = getMemberAge({ birthDate: input.birthDate, manualAge: input.manualAge });
  const tier = getAccessTierForAge(age);
  const allowedSlugs =
    input.customAllowedSlugs && input.customAllowedSlugs.length > 0
      ? Array.from(new Set(input.customAllowedSlugs))
      : getDefaultSlugsForTier(tier);

  const member: FamilyTreeMember = {
    id: `fm_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    relation: input.relation,
    gender: input.gender || inferDefaultGenderForRelation(input.relation),
    birthDate: input.birthDate || undefined,
    manualAge: typeof input.manualAge === 'number' ? input.manualAge : undefined,
    isDeceased: Boolean(input.isDeceased),
    maritalStatus: input.maritalStatus || 'single',
    spouses: [],
    subChildren: [],
    allowedSlugs,
    inviteCode: generateShortInviteCode(),
    joined: Boolean(input.joined),
    linkedUid: input.linkedUid,
    linkedDisplayName: input.linkedDisplayName,
    linkedInviteId: input.linkedInviteId,
    cheersCount: 0,
    createdAt: Date.now(),
  };

  const next = saveFamilyTreeState({
    ...state,
    members: [...state.members, member],
  });
  return { state: next, member };
}

export function updateFamilyMemberCard(
  state: FamilyTreeState,
  memberId: string,
  patch: Partial<
    Pick<
      FamilyTreeMember,
      | 'name'
      | 'isDeceased'
      | 'maritalStatus'
      | 'spouses'
      | 'subChildren'
      | 'joined'
      | 'linkedUid'
      | 'linkedDisplayName'
      | 'linkedInviteId'
      | 'inviteEmail'
    >
  >
): FamilyTreeState {
  return saveFamilyTreeState({
    ...state,
    members: state.members.map((m) => (m.id === memberId ? { ...m, ...patch } : m)),
  });
}

export function addSpouseToMember(
  state: FamilyTreeState,
  memberId: string,
  input: { name: string; gender: FamilyMemberGender; isDeceased?: boolean }
): FamilyTreeState {
  const cleanName = input.name.trim();
  if (!cleanName) return state;
  const entry: FamilySpouseEntry = {
    id: `sp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    gender: input.gender,
    isDeceased: Boolean(input.isDeceased),
    inviteCode: generateShortInviteCode(),
  };
  return saveFamilyTreeState({
    ...state,
    members: state.members.map((m) =>
      m.id === memberId
        ? {
            ...m,
            maritalStatus: 'married',
            spouses: [...(m.spouses || []), entry],
          }
        : m
    ),
  });
}

export function removeSpouseFromMember(
  state: FamilyTreeState,
  memberId: string,
  spouseId: string
): FamilyTreeState {
  return saveFamilyTreeState({
    ...state,
    members: state.members.map((m) =>
      m.id === memberId
        ? {
            ...m,
            spouses: (m.spouses || []).filter((s) => s.id !== spouseId),
          }
        : m
    ),
  });
}

export function addSubChildToMember(
  state: FamilyTreeState,
  memberId: string,
  input: {
    name: string;
    gender: FamilyMemberGender;
    manualAge?: number;
    birthDate?: string;
    spouseId?: string;
  }
): FamilyTreeState {
  const cleanName = input.name.trim();
  if (!cleanName) return state;
  const child: FamilySubChild = {
    id: `sc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    gender: input.gender,
    manualAge: typeof input.manualAge === 'number' ? input.manualAge : undefined,
    birthDate: input.birthDate || undefined,
    spouseId: input.spouseId || undefined,
    inviteCode: generateShortInviteCode(),
    joined: false,
  };
  return saveFamilyTreeState({
    ...state,
    members: state.members.map((m) =>
      m.id === memberId
        ? {
            ...m,
            maritalStatus: 'married',
            subChildren: [...(m.subChildren || []), child],
          }
        : m
    ),
  });
}

export function removeSubChildFromMember(
  state: FamilyTreeState,
  memberId: string,
  childId: string
): FamilyTreeState {
  return saveFamilyTreeState({
    ...state,
    members: state.members.map((m) =>
      m.id === memberId
        ? {
            ...m,
            subChildren: (m.subChildren || []).filter((c) => c.id !== childId),
          }
        : m
    ),
  });
}

export function addSpouseToOwner(
  state: FamilyTreeState,
  input: { name: string; gender: FamilyMemberGender; isDeceased?: boolean }
): FamilyTreeState {
  const cleanName = input.name.trim();
  if (!cleanName) return state;
  const entry: FamilySpouseEntry = {
    id: `osp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name: cleanName,
    gender: input.gender,
    isDeceased: Boolean(input.isDeceased),
    inviteCode: generateShortInviteCode(),
  };
  return saveFamilyTreeState({
    ...state,
    ownerMaritalStatus: 'married',
    ownerSpouses: [...(state.ownerSpouses || []), entry],
  });
}

export function removeSpouseFromOwner(
  state: FamilyTreeState,
  spouseId: string
): FamilyTreeState {
  return saveFamilyTreeState({
    ...state,
    ownerSpouses: (state.ownerSpouses || []).filter((s) => s.id !== spouseId),
  });
}

export function updateMemberAllowedSlugs(
  state: FamilyTreeState,
  memberId: string,
  allowedSlugs: string[]
): FamilyTreeState {
  const cleaned = allowedSlugs.length > 0 ? Array.from(new Set(allowedSlugs)) : ['buds'];
  return saveFamilyTreeState({
    ...state,
    members: state.members.map((m) =>
      m.id === memberId ? { ...m, allowedSlugs: cleaned } : m
    ),
  });
}

export function removeFamilyMemberFromState(
  state: FamilyTreeState,
  memberId: string
): FamilyTreeState {
  return saveFamilyTreeState({
    ...state,
    members: state.members.filter((m) => m.id !== memberId),
  });
}

export function appendFamilyChatMessage(
  state: FamilyTreeState,
  msg: Omit<FamilyChatMessage, 'id' | 'timestamp'>
): FamilyTreeState {
  const entry: FamilyChatMessage = {
    ...msg,
    id: `fmsg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: Date.now(),
  };
  return saveFamilyTreeState({
    ...state,
    chatMessages: [...state.chatMessages.slice(-119), entry],
  });
}

export function sendChildCheerInState(
  state: FamilyTreeState,
  memberId: string,
  locale: AppLocale
): FamilyTreeState {
  const member = state.members.find((m) => m.id === memberId);
  if (!member) return state;

  const senderRole =
    OWNER_ROLE_LABELS[state.ownerRoleKey][locale] || OWNER_ROLE_LABELS[state.ownerRoleKey].en;
  const cheerTexts: Record<AppLocale, string> = {
    ar: `أحسنت يا ${member.name}! ${senderRole} فخور جداً بنجومك وتعلّمك في عالم جدو الزاهد — استمر في التفوّق والبركة!`,
    en: `Bravo ${member.name}! Your ${senderRole} is so proud of your stars and learning in Al-Zahid Kids World — keep shining!`,
    es: `¡Bravo ${member.name}! Tu ${senderRole} está muy orgulloso de tus estrellas y aprendizajes en el Mundo Infantil Al-Zahid — ¡sigue brillando!`,
    fr: `Bravo ${member.name} ! Ton ${senderRole} est très fier de tes étoiles et de tes progrès !`,
    nl: `Knap gedaan ${member.name}! Je ${senderRole} is heel trots op jouw sterren — ga zo door!`,
    de: `Toll gemacht ${member.name}! Dein ${senderRole} ist sehr stolz auf deine Sterne — mach weiter so!`,
    tr: `Aferin ${member.name}! ${senderRole} yıldızlarınla çok gurur duyuyor — böyle devam!`,
    id: `Hebat ${member.name}! ${senderRole} sangat bangga dengan bintang-bintang belajarmu!`,
    it: `Bravo ${member.name}! Il tuo ${senderRole} è orgogliosissimo delle tue stelle — continua così!`,
  };

  const nextMembers = state.members.map((m) =>
    m.id === memberId ? { ...m, cheersCount: m.cheersCount + 1 } : m
  );
  const cheerMsg: FamilyChatMessage = {
    id: `fcheer_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    senderName: state.ownerName,
    senderRelation: senderRole,
    text: cheerTexts[locale] || cheerTexts.en,
    timestamp: Date.now(),
    kind: 'cheer',
  };

  return saveFamilyTreeState({
    ...state,
    members: nextMembers,
    chatMessages: [...state.chatMessages.slice(-119), cheerMsg],
  });
}

export function readLocalKidsProgressSnapshot(): KidsProgressSnapshot {
  let storyStars = 0;
  let completedStoriesCount = 0;
  let arcadeStars = 0;
  let watchedVideosCount = 0;

  if (typeof localStorage === 'undefined') {
    return {
      storyStars: 0,
      completedStoriesCount: 0,
      arcadeStars: 0,
      totalStars: 0,
      watchedVideosCount: 0,
    };
  }

  try {
    const rawBuds = localStorage.getItem('zahed_buds_stars_v1');
    if (rawBuds) {
      const parsed = JSON.parse(rawBuds) as { stars?: number; completedStoryIds?: string[] };
      storyStars = Number(parsed.stars || 0);
      completedStoriesCount = Array.isArray(parsed.completedStoryIds)
        ? parsed.completedStoryIds.length
        : 0;
    }
  } catch {
    // ignore
  }

  try {
    const rawArcade = localStorage.getItem('zahed_kids_arcade_v1');
    if (rawArcade) {
      const parsed = JSON.parse(rawArcade) as { stars?: number; totalStars?: number };
      arcadeStars = Number(parsed.stars ?? parsed.totalStars ?? 0);
    }
  } catch {
    // ignore
  }

  try {
    const rawVideos = localStorage.getItem('zahed_kids_watched_videos_v1');
    if (rawVideos) {
      const parsed = JSON.parse(rawVideos);
      if (Array.isArray(parsed)) watchedVideosCount = parsed.length;
    }
  } catch {
    // ignore
  }

  return {
    storyStars,
    completedStoriesCount,
    arcadeStars,
    totalStars: storyStars + arcadeStars,
    watchedVideosCount,
  };
}

// ============================================================================
// SELF-CONTAINED UTF-8 SAFE BASE64URL INVITE LINK ENCODER / DECODER
// ============================================================================

function toBase64UrlUtf8(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const b64 =
    typeof btoa === 'function'
      ? btoa(binary)
      : Buffer.from(bytes).toString('base64');
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64UrlUtf8(token: string): string {
  const normalized = token.replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  const b64 = normalized + pad;
  if (typeof atob === 'function') {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }
  return Buffer.from(b64, 'base64').toString('utf8');
}

export function encodeFamilyInvitePayload(payload: FamilyInvitePayload): string {
  return toBase64UrlUtf8(JSON.stringify(payload));
}

export function decodeFamilyInvitePayload(token: string): FamilyInvitePayload | null {
  try {
    if (!token || token.length > 4096) return null;
    const raw = fromBase64UrlUtf8(token);
    const parsed = JSON.parse(raw) as Partial<FamilyInvitePayload>;
    if (!parsed || parsed.v !== 1 || typeof parsed.name !== 'string' || typeof parsed.inviter !== 'string') {
      return null;
    }
    const tier: FamilyAccessTier =
      parsed.tier === 'kids' || parsed.tier === 'youth' || parsed.tier === 'adult'
        ? parsed.tier
        : 'adult';
    const slugs = Array.isArray(parsed.slugs)
      ? parsed.slugs.filter((s): s is string => typeof s === 'string')
      : getDefaultSlugsForTier(tier);
    return {
      v: 1,
      inviter: parsed.inviter.slice(0, 80),
      inviterRoleKey:
        parsed.inviterRoleKey && parsed.inviterRoleKey in OWNER_ROLE_LABELS
          ? parsed.inviterRoleKey
          : 'dad',
      name: parsed.name.slice(0, 80),
      rel: parsed.rel && parsed.rel in RELATION_LABELS ? parsed.rel : 'son',
      age: typeof parsed.age === 'number' ? parsed.age : undefined,
      tier,
      slugs: slugs.length > 0 ? slugs : getDefaultSlugsForTier(tier),
      code: typeof parsed.code === 'string' ? parsed.code.slice(0, 20) : 'ZHD-FAM',
      cloudInviteId:
        typeof parsed.cloudInviteId === 'string' && parsed.cloudInviteId.length >= 14
          ? parsed.cloudInviteId.slice(0, 64)
          : undefined,
    };
  } catch {
    return null;
  }
}

export function buildFamilyInviteLink(
  state: FamilyTreeState,
  member: FamilyTreeMember,
  originOverride?: string,
  cloudInviteId?: string
): string {
  const age = getMemberAge(member);
  const tier = getAccessTierForAge(age);
  const payload: FamilyInvitePayload = {
    v: 1,
    inviter: state.ownerName,
    inviterRoleKey: state.ownerRoleKey,
    name: member.name,
    rel: member.relation,
    age: age ?? undefined,
    tier,
    slugs: member.allowedSlugs.length > 0 ? member.allowedSlugs : getDefaultSlugsForTier(tier),
    code: member.inviteCode,
    cloudInviteId: cloudInviteId || member.linkedInviteId,
  };
  const encoded = encodeFamilyInvitePayload(payload);
  const base = originOverride || `${getPublicSiteOrigin()}/`;
  return `${base}?familyInvite=${encoded}`;
}

export function buildSubChildInviteLink(
  state: FamilyTreeState,
  parentMember: FamilyTreeMember,
  subChild: FamilySubChild,
  originOverride?: string
): string {
  const age = getMemberAge({ birthDate: subChild.birthDate, manualAge: subChild.manualAge });
  const tier = getAccessTierForAge(age);
  const rel: FamilyRelation =
    parentMember.relation === 'brother' || parentMember.relation === 'sister'
      ? 'nephew_niece'
      : parentMember.relation === 'son' || parentMember.relation === 'daughter'
        ? 'grandchild'
        : subChild.gender === 'female'
          ? 'daughter'
          : 'son';
  const payload: FamilyInvitePayload = {
    v: 1,
    inviter: state.ownerName,
    inviterRoleKey: state.ownerRoleKey,
    name: subChild.name,
    rel,
    age: age ?? undefined,
    tier,
    slugs: getDefaultSlugsForTier(tier),
    code: subChild.inviteCode,
  };
  const encoded = encodeFamilyInvitePayload(payload);
  const base = originOverride || `${getPublicSiteOrigin()}/`;
  return `${base}?familyInvite=${encoded}`;
}

export function parseFamilyInviteFromUrl(): FamilyInvitePayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('familyInvite');
    if (!token) return null;
    return decodeFamilyInvitePayload(token);
  } catch {
    return null;
  }
}

export function getWarmInviteGreeting(
  payload: FamilyInvitePayload,
  locale: AppLocale
): { title: string; body: string; cta: string } {
  const roleLabel =
    OWNER_ROLE_LABELS[payload.inviterRoleKey][locale] ||
    OWNER_ROLE_LABELS[payload.inviterRoleKey].en;
  const senderDisplay =
    payload.inviter && payload.inviter !== roleLabel
      ? `${roleLabel} (${payload.inviter})`
      : roleLabel;

  if (payload.tier === 'kids') {
    const map: Record<AppLocale, { title: string; body: string; cta: string }> = {
      ar: {
        title: `أهلاً بك يا ${payload.name} في عالم براعم الزاهد!`,
        body: `${senderDisplay} يسلّم عليك ويتمنى لك أوقاتاً سعيدة، ويدعوك للانضمام معه في عالم براعم الزاهد لنلعب ونتعلم معاً قصص الأنبياء والقرآن والأذكار!`,
        cta: 'ادخل عالم البراعم الآن',
      },
      en: {
        title: `Welcome ${payload.name} to Al-Zahid Kids World!`,
        body: `${senderDisplay} sends you warm love and wishes you joyful times, inviting you to play, watch Prophet stories, and learn together!`,
        cta: 'Enter Kids World Now',
      },
      es: {
        title: `¡Bienvenido ${payload.name} al Mundo Infantil Al-Zahid!`,
        body: `${senderDisplay} te envía mucho cariño y te invita a jugar, ver las historias de los Profetas y aprender juntos.`,
        cta: 'Entrar al Mundo Infantil',
      },
      fr: {
        title: `Bienvenue ${payload.name} dans le Monde des Enfants Al-Zahid !`,
        body: `${senderDisplay} t'envoie plein d'affection et t'invite à jouer, découvrir les histoires des Prophètes et apprendre ensemble !`,
        cta: 'Entrer dans le monde des enfants',
      },
      nl: {
        title: `Welkom ${payload.name} in Al-Zahids Kinderwereld!`,
        body: `${senderDisplay} stuurt je lieve groeten en nodigt je uit om samen te spelen, profetenverhalen te kijken en te leren!`,
        cta: 'Ga naar Kinderwereld',
      },
      de: {
        title: `Willkommen ${payload.name} in Al-Zahids Kinderwelt!`,
        body: `${senderDisplay} schickt dir liebe Grüße und lädt dich ein, gemeinsam zu spielen, Prophetengeschichten zu entdecken und zu lernen!`,
        cta: 'Kinderwelt öffnen',
      },
      tr: {
        title: `Hoş geldin ${payload.name}, Al-Zahid Çocuk Dünyasına!`,
        body: `${senderDisplay} sana sevgilerini gönderiyor ve birlikte oynayıp Peygamber kıssalarını ve Kur'an'ı öğrenmeye davet ediyor!`,
        cta: 'Çocuk Dünyasına Gir',
      },
      id: {
        title: `Selamat datang ${payload.name} di Dunia Anak Al-Zahid!`,
        body: `${senderDisplay} mengirim salam hangat dan mengajakmu bermain, menonton kisah Nabi, dan belajar bersama!`,
        cta: 'Masuk Dunia Anak',
      },
      it: {
        title: `Benvenuto ${payload.name} nel Mondo Bambini di Al-Zahid!`,
        body: `${senderDisplay} ti manda un grande abbraccio e ti invita a giocare, guardare le storie dei Profeti e imparare insieme!`,
        cta: 'Entra nel Mondo Bambini',
      },
    };
    return map[locale] || map.en;
  }

  if (payload.tier === 'youth') {
    const map: Record<AppLocale, { title: string; body: string; cta: string }> = {
      ar: {
        title: `أهلاً بك يا ${payload.name} في شجرة عائلتك على الزاهد!`,
        body: `${senderDisplay} يدعوك لمشاركته رحلة المعرفة واليقين في موسوعة الزاهد، وقد جهّز لك مسار الشباب والقرآن والسيرة لتتعلما وتتنافسا في الخير معاً.`,
        cta: 'ابدأ مسار الشباب الآن',
      },
      en: {
        title: `Welcome ${payload.name} to Your Family Circle on Al-Zahid!`,
        body: `${senderDisplay} invited you to share a journey of faith and knowledge on Al-Zahid, with the Youth Track, Quran, and Seerah ready for you.`,
        cta: 'Start My Youth Journey',
      },
      es: {
        title: `¡Bienvenido ${payload.name} a tu círculo familiar en Al-Zahid!`,
        body: `${senderDisplay} te invita a compartir un camino de fe y conocimiento con la Ruta Juvenil, el Corán y la Sirah.`,
        cta: 'Comenzar mi Ruta Juvenil',
      },
      fr: {
        title: `Bienvenue ${payload.name} dans ton cercle familial sur Al-Zahid !`,
        body: `${senderDisplay} t'invite à partager un parcours de foi et de savoir avec l'Espace Jeunes, le Coran et la Sîrah.`,
        cta: 'Commencer mon parcours',
      },
      nl: {
        title: `Welkom ${payload.name} in jouw familiekring op Al-Zahid!`,
        body: `${senderDisplay} nodigt je uit voor een reis van kennis en geloof met het Jongerenpad, de Koran en de Sierah.`,
        cta: 'Start mijn jongerenpad',
      },
      de: {
        title: `Willkommen ${payload.name} im Familienkreis von Al-Zahid!`,
        body: `${senderDisplay} lädt dich auf eine Reise des Wissens und Glaubens ein – mit Jugendbereich, Koran und Sira.`,
        cta: 'Jugendbereich öffnen',
      },
      tr: {
        title: `Al-Zahid Aile Çemberine hoş geldin ${payload.name}!`,
        body: `${senderDisplay} seni Gençlik Yolu, Kur'an ve Siyer ile bilgi ve iman yolculuğunu paylaşmaya davet etti.`,
        cta: 'Gençlik Yoluna Başla',
      },
      id: {
        title: `Selamat datang ${payload.name} di Lingkar Keluarga Al-Zahid!`,
        body: `${senderDisplay} mengajakmu berbagi perjalanan ilmu dan iman dengan Jalur Pemuda, Al-Qur'an, dan Sirah.`,
        cta: 'Mulai Jalur Pemuda',
      },
      it: {
        title: `Benvenuto ${payload.name} nel cerchio familiare di Al-Zahid!`,
        body: `${senderDisplay} ti invita a condividere un percorso di fede e conoscenza con la sezione Giovani, il Corano e la Sira.`,
        cta: 'Inizia il percorso giovani',
      },
    };
    return map[locale] || map.en;
  }

  const adultMap: Record<AppLocale, { title: string; body: string; cta: string }> = {
    ar: {
      title: `أهلاً بك يا ${payload.name} — دعوة عائلية إلى موسوعة الزاهد`,
      body: `${senderDisplay} يسلّم عليك ويدعوك للانضمام إلى شجرة العائلة في موسوعة الزاهد، لتتشاركا الختمة اليومية والمعرفة الشرعية الموثّقة والتواصل العائلي الخاص.`,
      cta: 'انضم وابدأ التصفح الآن',
    },
    en: {
      title: `Welcome ${payload.name} — Family Invitation to Al-Zahid`,
      body: `${senderDisplay} sends warm greetings and invites you to join the family tree on Al-Zahid Encyclopedia to share Quran Khatmah, verified Islamic knowledge, and private family moments.`,
      cta: 'Join & Explore Al-Zahid',
    },
    es: {
      title: `Bienvenido ${payload.name} — Invitación familiar a Al-Zahid`,
      body: `${senderDisplay} te envía un cálido saludo y te invita a unirte al árbol familiar de la Enciclopedia Al-Zahid para compartir el Corán y el conocimiento auténtico.`,
      cta: 'Unirse y explorar Al-Zahid',
    },
    fr: {
      title: `Bienvenue ${payload.name} — Invitation familiale sur Al-Zahid`,
      body: `${senderDisplay} vous salue chaleureusement et vous invite à rejoindre l'arbre familial d'Al-Zahid pour partager la lecture du Coran et le savoir authentique.`,
      cta: 'Rejoindre et explorer',
    },
    nl: {
      title: `Welkom ${payload.name} — Familie-uitnodiging voor Al-Zahid`,
      body: `${senderDisplay} groet je hartelijk en nodigt je uit voor de familiestamboom van Al-Zahid om samen Koran en kennis te delen.`,
      cta: 'Deelnemen en verkennen',
    },
    de: {
      title: `Willkommen ${payload.name} — Familieneinladung zu Al-Zahid`,
      body: `${senderDisplay} grüßt dich herzlich und lädt dich zum Familienstammbaum auf Al-Zahid ein, um Koran und fundiertes Wissen zu teilen.`,
      cta: 'Beitreten und entdecken',
    },
    tr: {
      title: `Hoş geldiniz ${payload.name} — Al-Zahid Aile Daveti`,
      body: `${senderDisplay} selamlarını iletiyor ve hatim ile güvenilir İslami bilgiyi paylaşmak için sizi Al-Zahid aile ağacına davet ediyor.`,
      cta: 'Katıl ve Keşfet',
    },
    id: {
      title: `Selamat datang ${payload.name} — Undangan Keluarga Al-Zahid`,
      body: `${senderDisplay} mengirim salam hangat dan mengundang Anda bergabung di Pohon Keluarga Al-Zahid untuk berbagi khatam Al-Qur'an dan ilmu terpercaya.`,
      cta: 'Gabung & Jelajahi',
    },
    it: {
      title: `Benvenuto ${payload.name} — Invito familiare ad Al-Zahid`,
      body: `${senderDisplay} ti saluta calorosamente e ti invita nell'albero familiare di Al-Zahid per condividere il Corano e la conoscenza autentica.`,
      cta: 'Unisciti ed esplora',
    },
  };
  return adultMap[locale] || adultMap.en;
}

// ============================================================================
// ACTIVE CHILD / YOUTH MODE PERSISTENCE
// ============================================================================

export function loadActiveChildMode(): ActiveChildModeState | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CHILD_MODE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveChildModeState>;
    if (!parsed || typeof parsed.memberName !== 'string' || !Array.isArray(parsed.allowedSlugs)) {
      return null;
    }
    return {
      memberId: String(parsed.memberId || 'invited'),
      memberName: parsed.memberName,
      inviterName: String(parsed.inviterName || ''),
      inviterRoleLabel: String(parsed.inviterRoleLabel || ''),
      tier:
        parsed.tier === 'kids' || parsed.tier === 'youth' || parsed.tier === 'adult'
          ? parsed.tier
          : 'kids',
      allowedSlugs: parsed.allowedSlugs.filter((s): s is string => typeof s === 'string'),
      activatedAt: typeof parsed.activatedAt === 'number' ? parsed.activatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function activateChildMode(mode: ActiveChildModeState): ActiveChildModeState {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(CHILD_MODE_STORAGE_KEY, JSON.stringify(mode));
    } catch {
      // ignore
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('zahed:child-mode-changed', { detail: mode }));
  }
  return mode;
}

export function clearActiveChildMode(): void {
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.removeItem(CHILD_MODE_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('zahed:child-mode-changed', { detail: null }));
  }
}
