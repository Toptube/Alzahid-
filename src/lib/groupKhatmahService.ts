import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

export interface JuzStartMeta {
  juz: number;
  nameAr: string;
  surah: number;
  surahNameAr: string;
  ayah: number;
}

export const JUZ_START_LIST: JuzStartMeta[] = [
  { juz: 1, nameAr: 'الجزء الأول', surah: 1, surahNameAr: 'الفاتحة', ayah: 1 },
  { juz: 2, nameAr: 'الجزء الثاني', surah: 2, surahNameAr: 'البقرة', ayah: 142 },
  { juz: 3, nameAr: 'الجزء الثالث', surah: 2, surahNameAr: 'البقرة', ayah: 253 },
  { juz: 4, nameAr: 'الجزء الرابع', surah: 3, surahNameAr: 'آل عمران', ayah: 93 },
  { juz: 5, nameAr: 'الجزء الخامس', surah: 4, surahNameAr: 'النساء', ayah: 24 },
  { juz: 6, nameAr: 'الجزء السادس', surah: 4, surahNameAr: 'النساء', ayah: 148 },
  { juz: 7, nameAr: 'الجزء السابع', surah: 5, surahNameAr: 'المائدة', ayah: 82 },
  { juz: 8, nameAr: 'الجزء الثامن', surah: 6, surahNameAr: 'الأنعام', ayah: 111 },
  { juz: 9, nameAr: 'الجزء التاسع', surah: 7, surahNameAr: 'الأعراف', ayah: 88 },
  { juz: 10, nameAr: 'الجزء العاشر', surah: 8, surahNameAr: 'الأنفال', ayah: 41 },
  { juz: 11, nameAr: 'الجزء الحادي عشر', surah: 9, surahNameAr: 'التوبة', ayah: 93 },
  { juz: 12, nameAr: 'الجزء الثاني عشر', surah: 11, surahNameAr: 'هود', ayah: 6 },
  { juz: 13, nameAr: 'الجزء الثالث عشر', surah: 12, surahNameAr: 'يوسف', ayah: 53 },
  { juz: 14, nameAr: 'الجزء الرابع عشر', surah: 15, surahNameAr: 'الحجر', ayah: 1 },
  { juz: 15, nameAr: 'الجزء الخامس عشر', surah: 17, surahNameAr: 'الإسراء', ayah: 1 },
  { juz: 16, nameAr: 'الجزء السادس عشر', surah: 18, surahNameAr: 'الكهف', ayah: 75 },
  { juz: 17, nameAr: 'الجزء السابع عشر', surah: 21, surahNameAr: 'الأنبياء', ayah: 1 },
  { juz: 18, nameAr: 'الجزء الثامن عشر', surah: 23, surahNameAr: 'المؤمنون', ayah: 1 },
  { juz: 19, nameAr: 'الجزء التاسع عشر', surah: 25, surahNameAr: 'الفرقان', ayah: 21 },
  { juz: 20, nameAr: 'الجزء العشرون', surah: 27, surahNameAr: 'النمل', ayah: 56 },
  { juz: 21, nameAr: 'الجزء الحادي والعشرون', surah: 29, surahNameAr: 'العنكبوت', ayah: 46 },
  { juz: 22, nameAr: 'الجزء الثاني والعشرون', surah: 33, surahNameAr: 'الأحزاب', ayah: 31 },
  { juz: 23, nameAr: 'الجزء الثالث والعشرون', surah: 36, surahNameAr: 'يس', ayah: 28 },
  { juz: 24, nameAr: 'الجزء الرابع والعشرون', surah: 39, surahNameAr: 'الزمر', ayah: 32 },
  { juz: 25, nameAr: 'الجزء الخامس والعشرون', surah: 41, surahNameAr: 'فصلت', ayah: 47 },
  { juz: 26, nameAr: 'الجزء السادس والعشرون', surah: 46, surahNameAr: 'الأحقاف', ayah: 1 },
  { juz: 27, nameAr: 'الجزء السابع والعشرون', surah: 51, surahNameAr: 'الذاريات', ayah: 31 },
  { juz: 28, nameAr: 'الجزء الثامن والعشرون', surah: 58, surahNameAr: 'المجادلة', ayah: 1 },
  { juz: 29, nameAr: 'الجزء التاسع والعشرون', surah: 67, surahNameAr: 'الملك', ayah: 1 },
  { juz: 30, nameAr: 'الجزء الثلاثون (عمّ)', surah: 78, surahNameAr: 'النبأ', ayah: 1 },
];

export type JuzClaimStatus = 'reserved' | 'completed';

export interface JuzClaimEntry {
  readerName: string;
  status: JuzClaimStatus;
  updatedAt: string;
}

export interface GroupKhatmahRecord {
  code: string;
  title: string;
  dedication: string;
  creatorName: string;
  targetDays: number;
  completedCount: number;
  juzClaims: Record<string, JuzClaimEntry>;
  createdAt: string;
  updatedAt: string;
  source?: 'cloud' | 'local';
}

export interface RecentKhatmahSummary {
  code: string;
  title: string;
  dedication: string;
  completedCount: number;
  visitedAt: string;
}

const RECENT_KEY = 'zahed_recent_group_khatmahs_v1';
const LOCAL_STORE_PREFIX = 'zahed_group_khatmah_local_';
const READER_NAME_KEY = 'zahed_group_khatmah_reader_name_v1';

export function loadSavedReaderName(): string {
  try {
    return localStorage.getItem(READER_NAME_KEY) || '';
  } catch {
    return '';
  }
}

export function saveReaderName(name: string): void {
  try {
    localStorage.setItem(READER_NAME_KEY, name.trim().slice(0, 60));
  } catch {
    // ignore
  }
}

export function loadRecentKhatmahs(): RecentKhatmahSummary[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RecentKhatmahSummary[]) : [];
  } catch {
    return [];
  }
}

export function rememberRecentKhatmah(record: GroupKhatmahRecord): void {
  try {
    const list = loadRecentKhatmahs().filter((r) => r.code !== record.code);
    list.unshift({
      code: record.code,
      title: record.title,
      dedication: record.dedication,
      completedCount: record.completedCount,
      visitedAt: new Date().toISOString(),
    });
    localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 12)));
  } catch {
    // ignore
  }
}

function saveLocalKhatmah(record: GroupKhatmahRecord): void {
  try {
    localStorage.setItem(`${LOCAL_STORE_PREFIX}${record.code}`, JSON.stringify(record));
  } catch {
    // ignore
  }
}

function loadLocalKhatmah(code: string): GroupKhatmahRecord | null {
  try {
    const raw = localStorage.getItem(`${LOCAL_STORE_PREFIX}${code}`);
    if (!raw) return null;
    return JSON.parse(raw) as GroupKhatmahRecord;
  } catch {
    return null;
  }
}

function formatTs(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  const ts = val as Timestamp;
  if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return new Date().toISOString();
}

function generateKhatmahCode(): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  let rand = '';
  for (let i = 0; i < 8; i += 1) {
    rand += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `kh_${rand}`;
}

export function sanitizeKhatmahCode(raw: string): string {
  const trimmed = raw.trim();
  // Support pasting a full URL like https://.../group-khatmah/kh_abc12345
  const match = trimmed.match(/group-khatmah\/([a-zA-Z0-9_-]{6,32})/i);
  const extracted = match ? match[1] : trimmed;
  return extracted.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32);
}

function parseDocToRecord(
  code: string,
  data: Record<string, unknown>,
  source: 'cloud' | 'local'
): GroupKhatmahRecord {
  const rawClaims = (data.juzClaims && typeof data.juzClaims === 'object'
    ? data.juzClaims
    : {}) as Record<string, unknown>;
  const juzClaims: Record<string, JuzClaimEntry> = {};
  for (const [k, v] of Object.entries(rawClaims)) {
    if (v && typeof v === 'object') {
      const obj = v as Record<string, unknown>;
      juzClaims[k] = {
        readerName: String(obj.readerName || '').slice(0, 60),
        status: obj.status === 'completed' ? 'completed' : 'reserved',
        updatedAt: String(obj.updatedAt || new Date().toISOString()),
      };
    }
  }
  const completedCount = Object.values(juzClaims).filter((c) => c.status === 'completed').length;
  return {
    code,
    title: String(data.title || 'ختمة جماعية'),
    dedication: String(data.dedication || ''),
    creatorName: String(data.creatorName || 'مشارك'),
    targetDays: Number(data.targetDays || 7),
    completedCount,
    juzClaims,
    createdAt: formatTs(data.createdAt),
    updatedAt: formatTs(data.updatedAt),
    source,
  };
}

export async function createGroupKhatmah(input: {
  title: string;
  dedication: string;
  creatorName: string;
  targetDays: number;
}): Promise<GroupKhatmahRecord> {
  const code = generateKhatmahCode();
  const nowIso = new Date().toISOString();
  const title = input.title.trim().slice(0, 140) || 'ختمة القرآن الكريم الجماعية';
  const dedication = input.dedication.trim().slice(0, 320);
  const creatorName = input.creatorName.trim().slice(0, 80) || 'صاحب الختمة';
  const targetDays = Math.max(1, Math.min(365, Math.round(input.targetDays || 7)));

  const localRecord: GroupKhatmahRecord = {
    code,
    title,
    dedication,
    creatorName,
    targetDays,
    completedCount: 0,
    juzClaims: {},
    createdAt: nowIso,
    updatedAt: nowIso,
    source: 'cloud',
  };

  try {
    await setDoc(doc(db, 'group_khatmahs', code), {
      code,
      title,
      dedication,
      creatorName,
      targetDays,
      completedCount: 0,
      juzClaims: {},
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    saveLocalKhatmah(localRecord);
    rememberRecentKhatmah(localRecord);
    return localRecord;
  } catch {
    // Graceful offline fallback
    const offlineRecord: GroupKhatmahRecord = { ...localRecord, source: 'local' };
    saveLocalKhatmah(offlineRecord);
    rememberRecentKhatmah(offlineRecord);
    return offlineRecord;
  }
}

export function subscribeGroupKhatmah(
  code: string,
  onUpdate: (record: GroupKhatmahRecord | null, error?: string) => void
): () => void {
  const safeCode = sanitizeKhatmahCode(code);
  if (!safeCode || safeCode.length < 6) {
    onUpdate(null, 'invalid_code');
    return () => {};
  }

  const ref = doc(db, 'group_khatmahs', safeCode);
  let resolvedOnce = false;

  const unsub = onSnapshot(
    ref,
    (snap) => {
      resolvedOnce = true;
      if (snap.exists()) {
        const rec = parseDocToRecord(
          safeCode,
          snap.data() as Record<string, unknown>,
          'cloud'
        );
        saveLocalKhatmah(rec);
        rememberRecentKhatmah(rec);
        onUpdate(rec);
      } else {
        const local = loadLocalKhatmah(safeCode);
        onUpdate(local, local ? undefined : 'not_found');
      }
    },
    () => {
      const local = loadLocalKhatmah(safeCode);
      if (local) {
        onUpdate(local);
      } else if (!resolvedOnce) {
        onUpdate(null, 'offline');
      }
    }
  );

  return unsub;
}

export async function updateJuzClaimInKhatmah(
  current: GroupKhatmahRecord,
  juzNumber: number,
  action: { type: 'claim'; readerName: string } | { type: 'complete' } | { type: 'release' }
): Promise<GroupKhatmahRecord> {
  const key = String(juzNumber);
  const nextClaims: Record<string, JuzClaimEntry> = { ...current.juzClaims };
  const nowIso = new Date().toISOString();

  if (action.type === 'release') {
    delete nextClaims[key];
  } else if (action.type === 'claim') {
    nextClaims[key] = {
      readerName: action.readerName.trim().slice(0, 60) || 'قارئ كريم',
      status: 'reserved',
      updatedAt: nowIso,
    };
  } else if (action.type === 'complete') {
    const existing = nextClaims[key];
    nextClaims[key] = {
      readerName: existing?.readerName || 'قارئ كريم',
      status: 'completed',
      updatedAt: nowIso,
    };
  }

  const completedCount = Object.values(nextClaims).filter((c) => c.status === 'completed').length;
  const optimistic: GroupKhatmahRecord = {
    ...current,
    juzClaims: nextClaims,
    completedCount,
    updatedAt: nowIso,
  };
  saveLocalKhatmah(optimistic);
  rememberRecentKhatmah(optimistic);

  try {
    const ref = doc(db, 'group_khatmahs', current.code);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      // Merge latest cloud claims so two participants claiming different Juz never overwrite each other
      const latestData = snap.data() as Record<string, unknown>;
      const mergedClaims = {
        ...parseDocToRecord(current.code, latestData, 'cloud').juzClaims,
      };
      if (action.type === 'release') {
        delete mergedClaims[key];
      } else {
        mergedClaims[key] = nextClaims[key];
      }
      const mergedCompleted = Object.values(mergedClaims).filter(
        (c) => c.status === 'completed'
      ).length;
      await updateDoc(ref, {
        juzClaims: mergedClaims,
        completedCount: mergedCompleted,
        updatedAt: serverTimestamp(),
      });
      return {
        ...optimistic,
        juzClaims: mergedClaims,
        completedCount: mergedCompleted,
        source: 'cloud',
      };
    }
  } catch {
    // Keep local update smoothly if offline
  }
  return optimistic;
}
