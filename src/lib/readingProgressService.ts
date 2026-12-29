import {
  isFirebaseCoreLoaded,
  loadFirebaseCore,
  loadFirebaseFirestore,
  OperationType,
} from './firebaseLazy';

export interface ReadingProgressItem {
  sectionId: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  routePath: string;
  itemId?: string;
  updatedAtMs: number;
}

const LOCAL_STORAGE_KEY = 'zahed_reading_progress_v1';
const MAX_LOCAL_ITEMS = 30;

type ProgressListener = (items: ReadingProgressItem[]) => void;
const listeners = new Set<ProgressListener>();
const pendingTimers = new Map<string, number>();
const lastCloudSignature = new Map<string, string>();

function sanitizeId(raw: string): string {
  const clean = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
  return clean || 'general';
}

function clampStr(raw: string | undefined, max: number): string {
  return (raw || '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function loadLocalMap(): Record<string, ReadingProgressItem> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Record<string, ReadingProgressItem>;
  } catch {
    return {};
  }
}

function saveLocalMap(map: Record<string, ReadingProgressItem>): void {
  if (typeof window === 'undefined') return;
  try {
    const sorted = Object.values(map)
      .filter((x) => x && x.sectionId && x.routePath)
      .sort((a, b) => (b.updatedAtMs || 0) - (a.updatedAtMs || 0))
      .slice(0, MAX_LOCAL_ITEMS);
    const trimmed: Record<string, ReadingProgressItem> = {};
    for (const item of sorted) {
      trimmed[item.sectionId] = item;
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore storage quota errors
  }
}

export function getAllReadingProgress(): ReadingProgressItem[] {
  const map = loadLocalMap();
  return Object.values(map)
    .filter((x) => x && x.sectionId && x.routePath)
    .sort((a, b) => (b.updatedAtMs || 0) - (a.updatedAtMs || 0));
}

export function getLastReadingProgress(): ReadingProgressItem | null {
  const all = getAllReadingProgress();
  return all.length > 0 ? all[0] : null;
}

export function getSectionReadingProgress(sectionId: string): ReadingProgressItem | null {
  const safe = sanitizeId(sectionId);
  const map = loadLocalMap();
  return map[safe] || null;
}

function notifySubscribers(): void {
  const snapshot = getAllReadingProgress();
  listeners.forEach((cb) => cb(snapshot));
}

export function subscribeReadingProgress(cb: ProgressListener): () => void {
  listeners.add(cb);
  cb(getAllReadingProgress());
  return () => {
    listeners.delete(cb);
  };
}

function scheduleCloudWrite(item: ReadingProgressItem): void {
  if (typeof window === 'undefined') return;
  if (!isFirebaseCoreLoaded()) return;

  const existingTimer = pendingTimers.get(item.sectionId);
  if (existingTimer) window.clearTimeout(existingTimer);

  const timerId = window.setTimeout(() => {
    pendingTimers.delete(item.sectionId);
    void (async () => {
      const [{ auth, db, handleFirestoreError }, { doc, serverTimestamp, setDoc }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
      const activeUser = auth.currentUser;
      if (!activeUser || !activeUser.uid || !activeUser.emailVerified) return;

      const sig = `${activeUser.uid}|${item.sectionId}|${item.routePath}|${item.itemId || ''}|${item.titleAr}`;
      if (lastCloudSignature.get(item.sectionId) === sig) return;

      const uid = activeUser.uid;
      const docId = sanitizeId(item.sectionId);
      const path = `users/${uid}/reading_progress/${docId}`;
      const payload: Record<string, unknown> = {
        id: docId,
        ownerId: uid,
        sectionId: docId,
        titleAr: clampStr(item.titleAr, 200) || docId,
        titleEn: clampStr(item.titleEn, 200) || docId,
        subtitleAr: clampStr(item.subtitleAr, 200),
        subtitleEn: clampStr(item.subtitleEn, 200),
        routePath: clampStr(item.routePath, 240) || '/',
        updatedAtMs: item.updatedAtMs,
        updatedAt: serverTimestamp(),
      };
      if (item.itemId) {
        payload.itemId = clampStr(item.itemId, 120);
      }

      lastCloudSignature.set(item.sectionId, sig);
      try {
        await setDoc(doc(db, 'users', uid, 'reading_progress', docId), payload, { merge: false });
      } catch (err) {
        lastCloudSignature.delete(item.sectionId);
        try {
          handleFirestoreError(err, OperationType.WRITE, path);
        } catch {
          // already logged by handleFirestoreError
        }
      }
    })();
  }, 1200);

  pendingTimers.set(item.sectionId, timerId);
}

/**
 * Records the user's exact current reading/learning checkpoint.
 * Saves immediately to localStorage and syncs to Firestore when signed in.
 */
export function recordReadingProgress(
  input: Omit<ReadingProgressItem, 'updatedAtMs'>
): void {
  const sectionId = sanitizeId(input.sectionId);
  const routePath = clampStr(input.routePath, 240);
  if (!routePath || routePath === '/' || routePath === '/account' || routePath === '/admin') {
    return;
  }

  const next: ReadingProgressItem = {
    sectionId,
    titleAr: clampStr(input.titleAr, 200) || sectionId,
    titleEn: clampStr(input.titleEn, 200) || sectionId,
    subtitleAr: clampStr(input.subtitleAr, 200),
    subtitleEn: clampStr(input.subtitleEn, 200),
    routePath,
    itemId: input.itemId ? clampStr(input.itemId, 120) : undefined,
    updatedAtMs: Date.now(),
  };

  const map = loadLocalMap();
  map[sectionId] = next;
  saveLocalMap(map);
  notifySubscribers();
  scheduleCloudWrite(next);
}

/**
 * One-time cloud hydration when a verified user signs in.
 * Merges Firestore progress with local progress (newest timestamp wins).
 */
export async function syncReadingProgressFromCloud(uid: string): Promise<void> {
  if (!uid) return;
  const [{ auth, db, handleFirestoreError }, { collection, getDocs, limit, query, where }] =
    await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
  if (!auth.currentUser?.emailVerified) return;
  const colPath = `users/${uid}/reading_progress`;
  try {
    const q = query(
      collection(db, 'users', uid, 'reading_progress'),
      where('ownerId', '==', uid),
      limit(30)
    );
    const snap = await getDocs(q);
    const localMap = loadLocalMap();
    let changed = false;

    snap.forEach((docSnap) => {
      const data = docSnap.data();
      const sectionId = sanitizeId(String(data.sectionId || docSnap.id));
      const routePath = clampStr(String(data.routePath || ''), 240);
      const updatedAtMs = Number(data.updatedAtMs || 0);
      if (!routePath) return;

      const existing = localMap[sectionId];
      if (!existing || updatedAtMs > (existing.updatedAtMs || 0)) {
        localMap[sectionId] = {
          sectionId,
          titleAr: clampStr(String(data.titleAr || sectionId), 200),
          titleEn: clampStr(String(data.titleEn || sectionId), 200),
          subtitleAr: clampStr(String(data.subtitleAr || ''), 200),
          subtitleEn: clampStr(String(data.subtitleEn || ''), 200),
          routePath,
          itemId: data.itemId ? clampStr(String(data.itemId), 120) : undefined,
          updatedAtMs: updatedAtMs || Date.now(),
        };
        changed = true;
      }
    });

    if (changed) {
      saveLocalMap(localMap);
      notifySubscribers();
    }

    const cloudIds = new Set(snap.docs.map((d) => d.id));
    const localOnly = Object.values(localMap)
      .filter((item) => !cloudIds.has(item.sectionId))
      .sort((a, b) => b.updatedAtMs - a.updatedAtMs)
      .slice(0, 5);
    for (const item of localOnly) {
      scheduleCloudWrite(item);
    }
  } catch (err) {
    try {
      handleFirestoreError(err, OperationType.LIST, colPath);
    } catch {
      // keep app responsive if offline
    }
  }
}
