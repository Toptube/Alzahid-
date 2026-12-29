import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Timestamp } from 'firebase/firestore';
import {
  hasPotentialFirebaseSession,
  isFirebaseCoreLoaded,
  loadFirebaseCore,
  loadFirebaseFirestore,
  OperationType,
} from '../lib/firebaseLazy';
import { useAuth } from './AuthContext';
import type {
  BulkImportDraftEntry,
  ContentEntryRecord,
  ContentStatus,
  HadithGrade,
  KnowledgeLayerId,
  QuranRevelationType,
  RightsStatus,
} from '../types/zahed';
// Loaded asynchronously after initial mount so boot bundle stays lean and opens < 3s

function formatTs(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  const ts = val as Timestamp;
  if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return new Date().toISOString();
}

function parseEntryDoc(id: string, data: Record<string, unknown>): ContentEntryRecord {
  const tags = Array.isArray(data.tags)
    ? data.tags.map((t) => String(t)).filter(Boolean)
    : [];

  return {
    id,
    encyclopediaId: String(data.encyclopediaId || ''),
    branchId: data.branchId ? String(data.branchId) : undefined,
    knowledgeLayer: (data.knowledgeLayer as KnowledgeLayerId) || 'editorial_summary',
    titleAr: String(data.titleAr || ''),
    titleEn: data.titleEn ? String(data.titleEn) : undefined,
    bodyAr: String(data.bodyAr || ''),
    bodyEn: data.bodyEn ? String(data.bodyEn) : undefined,
    summaryAr: data.summaryAr ? String(data.summaryAr) : undefined,
    summaryEn: data.summaryEn ? String(data.summaryEn) : undefined,
    tags,
    sourceName: String(data.sourceName || ''),
    sourceAuthor: data.sourceAuthor ? String(data.sourceAuthor) : undefined,
    sourceEdition: data.sourceEdition ? String(data.sourceEdition) : undefined,
    sourcePage: data.sourcePage ? String(data.sourcePage) : undefined,
    sourceUrl: data.sourceUrl ? String(data.sourceUrl) : undefined,
    surahNumber: typeof data.surahNumber === 'number' ? data.surahNumber : undefined,
    surahNameAr: data.surahNameAr ? String(data.surahNameAr) : undefined,
    ayahNumber: typeof data.ayahNumber === 'number' ? data.ayahNumber : undefined,
    ayahEndNumber: typeof data.ayahEndNumber === 'number' ? data.ayahEndNumber : undefined,
    revelationType:
      data.revelationType === 'makki' || data.revelationType === 'madani'
        ? (data.revelationType as QuranRevelationType)
        : undefined,
    juzNumber: typeof data.juzNumber === 'number' ? data.juzNumber : undefined,
    hadithNarrator: data.hadithNarrator ? String(data.hadithNarrator) : undefined,
    hadithBook: data.hadithBook ? String(data.hadithBook) : undefined,
    hadithNumber: data.hadithNumber ? String(data.hadithNumber) : undefined,
    hadithGrade: data.hadithGrade ? (data.hadithGrade as HadithGrade) : undefined,
    hadithGrader: data.hadithGrader ? String(data.hadithGrader) : undefined,
    commentatorName: data.commentatorName ? String(data.commentatorName) : undefined,
    madhhabOrSchool: data.madhhabOrSchool ? String(data.madhhabOrSchool) : undefined,
    status: (data.status as ContentStatus) || 'draft',
    rightsStatus: (data.rightsStatus as RightsStatus) || 'owned',
    authorId: String(data.authorId || ''),
    authorEmail: String(data.authorEmail || ''),
    authorName: data.authorName ? String(data.authorName) : undefined,
    reviewerId: data.reviewerId ? String(data.reviewerId) : undefined,
    reviewerEmail: data.reviewerEmail ? String(data.reviewerEmail) : undefined,
    reviewerName: data.reviewerName ? String(data.reviewerName) : undefined,
    reviewerNotes: data.reviewerNotes ? String(data.reviewerNotes) : undefined,
    approvedAt: data.approvedAt ? String(data.approvedAt) : undefined,
    publishedAt: data.publishedAt ? String(data.publishedAt) : undefined,
    importBatchId: data.importBatchId ? String(data.importBatchId) : undefined,
    createdAt: formatTs(data.createdAt),
    updatedAt: formatTs(data.updatedAt),
  };
}

function makeSafeEntryId(prefix: string): string {
  const cleanPrefix = prefix.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 32) || 'entry';
  const rand = Math.random().toString(36).slice(2, 8);
  return `${cleanPrefix}_${Date.now()}_${rand}`.slice(0, 128);
}

function buildContentPayload(
  id: string,
  draft: BulkImportDraftEntry,
  meta: {
    authorId: string;
    authorEmail: string;
    authorName?: string;
    importBatchId?: string;
    isUpdate?: boolean;
    publishedAt?: string;
  },
  serverTimestampFn: () => unknown
): Record<string, unknown> {
  const safeStatus: ContentStatus =
    draft.rightsStatus === 'needs_permission' && draft.status === 'published'
      ? 'draft'
      : draft.status;

  const payload: Record<string, unknown> = {
    encyclopediaId: draft.encyclopediaId.trim().slice(0, 64),
    knowledgeLayer: draft.knowledgeLayer,
    titleAr: draft.titleAr.trim().slice(0, 240),
    bodyAr: draft.bodyAr.trim().slice(0, 40000),
    sourceName: draft.sourceName.trim().slice(0, 240),
    status: safeStatus,
    rightsStatus: draft.rightsStatus,
    tags: (draft.tags || [])
      .map((t) => t.trim().slice(0, 60))
      .filter(Boolean)
      .slice(0, 15),
    updatedAt: serverTimestampFn(),
  };

  if (!meta.isUpdate) {
    payload.id = id;
    payload.authorId = meta.authorId;
    payload.authorEmail = meta.authorEmail.slice(0, 254);
    if (meta.authorName?.trim()) payload.authorName = meta.authorName.trim().slice(0, 100);
    if (meta.importBatchId?.trim()) payload.importBatchId = meta.importBatchId.trim().slice(0, 80);
    payload.createdAt = serverTimestampFn();
  }

  if (draft.branchId?.trim()) payload.branchId = draft.branchId.trim().slice(0, 80);
  if (draft.titleEn?.trim()) payload.titleEn = draft.titleEn.trim().slice(0, 240);
  if (draft.bodyEn?.trim()) payload.bodyEn = draft.bodyEn.trim().slice(0, 40000);
  if (draft.summaryAr?.trim()) payload.summaryAr = draft.summaryAr.trim().slice(0, 800);
  if (draft.summaryEn?.trim()) payload.summaryEn = draft.summaryEn.trim().slice(0, 800);
  if (draft.sourceAuthor?.trim()) payload.sourceAuthor = draft.sourceAuthor.trim().slice(0, 180);
  if (draft.sourceEdition?.trim()) payload.sourceEdition = draft.sourceEdition.trim().slice(0, 180);
  if (draft.sourcePage?.trim()) payload.sourcePage = draft.sourcePage.trim().slice(0, 120);
  if (draft.sourceUrl?.trim()) payload.sourceUrl = draft.sourceUrl.trim().slice(0, 500);

  if (typeof draft.surahNumber === 'number' && draft.surahNumber >= 1 && draft.surahNumber <= 114) {
    payload.surahNumber = draft.surahNumber;
  }
  if (draft.surahNameAr?.trim()) payload.surahNameAr = draft.surahNameAr.trim().slice(0, 80);
  if (typeof draft.ayahNumber === 'number' && draft.ayahNumber >= 1 && draft.ayahNumber <= 286) {
    payload.ayahNumber = draft.ayahNumber;
  }
  if (
    typeof draft.ayahEndNumber === 'number' &&
    draft.ayahEndNumber >= 1 &&
    draft.ayahEndNumber <= 286
  ) {
    payload.ayahEndNumber = draft.ayahEndNumber;
  }
  if (draft.revelationType === 'makki' || draft.revelationType === 'madani') {
    payload.revelationType = draft.revelationType;
  }
  if (typeof draft.juzNumber === 'number' && draft.juzNumber >= 1 && draft.juzNumber <= 30) {
    payload.juzNumber = draft.juzNumber;
  }

  if (draft.hadithNarrator?.trim()) payload.hadithNarrator = draft.hadithNarrator.trim().slice(0, 180);
  if (draft.hadithBook?.trim()) payload.hadithBook = draft.hadithBook.trim().slice(0, 180);
  if (draft.hadithNumber?.trim()) payload.hadithNumber = draft.hadithNumber.trim().slice(0, 64);
  if (draft.hadithGrade) payload.hadithGrade = draft.hadithGrade;
  if (draft.hadithGrader?.trim()) payload.hadithGrader = draft.hadithGrader.trim().slice(0, 180);
  if (draft.commentatorName?.trim()) {
    payload.commentatorName = draft.commentatorName.trim().slice(0, 180);
  }
  if (draft.madhhabOrSchool?.trim()) {
    payload.madhhabOrSchool = draft.madhhabOrSchool.trim().slice(0, 120);
  }
  if (meta.publishedAt) payload.publishedAt = meta.publishedAt.slice(0, 40);

  return payload;
}

interface ContentContextValue {
  contentLoading: boolean;
  publishedEntries: ContentEntryRecord[];
  firestorePublishedCount: number;
  allEntries: ContentEntryRecord[];
  refreshPublishedEntries: () => Promise<void>;
  loadStaffEntries: () => Promise<void>;
  getEntryById: (entryId: string) => Promise<ContentEntryRecord | null>;
  saveContentEntry: (
    draft: BulkImportDraftEntry,
    existingId?: string
  ) => Promise<string>;
  bulkImportEntries: (
    entries: BulkImportDraftEntry[],
    sourceLabel: string,
    onProgress?: (saved: number, total: number) => void,
    publishDirectly?: boolean
  ) => Promise<{ savedCount: number; batchId: string }>;
  seedFoundationalCatalog: () => Promise<{ savedCount: number }>;
  publishAllReadyEntries: () => Promise<{ publishedCount: number }>;
  reviewContentEntry: (
    entryId: string,
    decision: 'approved' | 'rejected',
    notes: string
  ) => Promise<void>;
  setEntryPublishState: (
    entryId: string,
    nextStatus: 'published' | 'draft' | 'in_review'
  ) => Promise<void>;
  deleteContentEntry: (entryId: string) => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | null>(null);

const CONTENT_SNAPSHOT_KEY = 'zahed_content_snapshot_v1';

function loadCachedPublishedEntries(): ContentEntryRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CONTENT_SNAPSHOT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContentEntryRecord[]) : [];
  } catch {
    return [];
  }
}

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authReady, user, profile, role, isVerified, isSuperAdmin, writeAuditLog } = useAuth();
  const isStaffEditor = isVerified && (role === 'super_admin' || role === 'editor');
  const isStaffReviewer = isVerified && (role === 'super_admin' || role === 'reviewer');
  const canReadAll = isStaffEditor || isStaffReviewer;

  const initialCachedEntries = useMemo(() => loadCachedPublishedEntries(), []);
  const [contentLoading, setContentLoading] = useState(false);
  const [firestorePublished, setFirestorePublished] =
    useState<ContentEntryRecord[]>(initialCachedEntries);
  const [staffFirestoreEntries, setStaffFirestoreEntries] = useState<ContentEntryRecord[]>([]);

  const [foundationalRecords, setFoundationalRecords] = useState<ContentEntryRecord[]>([]);

  useEffect(() => {
    let active = true;
    const loadBase = () => {
      import('../data/foundationalEntries')
        .then((mod) => {
          if (active) setFoundationalRecords(mod.FOUNDATIONAL_CONTENT_RECORDS);
        })
        .catch(() => {
          // ignore if offline and not yet cached
        });
    };
    const timer = window.setTimeout(loadBase, 1800);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  // Combine Firestore published entries with the verified foundational catalog
  // (Firestore documents take priority by ID so any Super Admin edit overrides seamlessly).
  const publishedEntries = useMemo(() => {
    const byId = new Map<string, ContentEntryRecord>();
    foundationalRecords.forEach((item) => byId.set(item.id, item));
    firestorePublished.forEach((item) => byId.set(item.id, item));
    return Array.from(byId.values()).sort((a, b) => {
      if (
        a.encyclopediaId === 'quran' &&
        b.encyclopediaId === 'quran' &&
        a.surahNumber &&
        b.surahNumber
      ) {
        if (a.surahNumber !== b.surahNumber) return a.surahNumber - b.surahNumber;
        return (a.ayahNumber || 0) - (b.ayahNumber || 0);
      }
      return (b.updatedAt || '').localeCompare(a.updatedAt || '');
    });
  }, [foundationalRecords, firestorePublished]);

  // Unified staff catalog (merges built-in foundational records + all Firestore docs so counts ALWAYS stay synchronized)
  const allEntries = useMemo(() => {
    if (!canReadAll) return [];
    const byId = new Map<string, ContentEntryRecord>();
    foundationalRecords.forEach((item) => byId.set(item.id, item));
    firestorePublished.forEach((item) => byId.set(item.id, item));
    staffFirestoreEntries.forEach((item) => byId.set(item.id, item));
    return Array.from(byId.values()).sort((a, b) =>
      (b.updatedAt || '').localeCompare(a.updatedAt || '')
    );
  }, [canReadAll, foundationalRecords, firestorePublished, staffFirestoreEntries]);

  const refreshPublishedEntries = useCallback(async () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setContentLoading(false);
      return;
    }
    try {
      const [{ db }, { collection, getDocs, limit, query, where }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      const snap = await getDocs(
        query(
          collection(db, 'content_entries'),
          where('status', '==', 'published'),
          limit(300)
        )
      );
      const parsed = snap.docs
        .map((d) => parseEntryDoc(d.id, d.data() as Record<string, unknown>))
        .filter((item) => item.rightsStatus !== 'needs_permission');
      setFirestorePublished(parsed);
      try {
        localStorage.setItem(CONTENT_SNAPSHOT_KEY, JSON.stringify(parsed));
      } catch {
        // ignore storage quota errors
      }
    } catch {
      // keep current state cleanly if offline
    } finally {
      setContentLoading(false);
    }
  }, []);

  const loadStaffEntries = useCallback(async () => {
    if (!canReadAll) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    const [{ db, handleFirestoreError }, { collection, getDocs, limit, query }] = await Promise.all(
      [loadFirebaseCore(), loadFirebaseFirestore()]
    );
    try {
      const snap = await getDocs(query(collection(db, 'content_entries'), limit(400)));
      const list = snap.docs
        .map((d) => parseEntryDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
      setStaffFirestoreEntries(list);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'content_entries');
    }
  }, [canReadAll]);

  useEffect(() => {
    if (Boolean(user) || hasPotentialFirebaseSession() || isFirebaseCoreLoaded()) {
      void refreshPublishedEntries();
    }
    const onOnline = () => {
      if (Boolean(user) || isFirebaseCoreLoaded()) {
        void refreshPublishedEntries();
      }
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [refreshPublishedEntries, user]);

  useEffect(() => {
    if (authReady && canReadAll) {
      void loadStaffEntries();
    } else if (authReady && !canReadAll) {
      setStaffFirestoreEntries([]);
    }
  }, [authReady, canReadAll, loadStaffEntries]);

  const getEntryById = useCallback(
    async (entryId: string): Promise<ContentEntryRecord | null> => {
      const cached =
        allEntries.find((e) => e.id === entryId) ||
        publishedEntries.find((e) => e.id === entryId);
      if (cached) return cached;

      try {
        const [{ db }, { doc, getDoc }] = await Promise.all([
          loadFirebaseCore(),
          loadFirebaseFirestore(),
        ]);
        const snap = await getDoc(doc(db, 'content_entries', entryId));
        if (!snap.exists()) return null;
        return parseEntryDoc(snap.id, snap.data() as Record<string, unknown>);
      } catch {
        return null;
      }
    },
    [allEntries, publishedEntries]
  );

  const saveContentEntry = useCallback(
    async (draft: BulkImportDraftEntry, existingId?: string): Promise<string> => {
      if (!user || !isStaffEditor) {
        throw new Error('صلاحية التحرير مطلوبة لحفظ المحتوى.');
      }
      const normalizedSource =
        draft.sourceName.trim() || 'موسوعة الزاهد — إعداد وتحرير معرفي';
      if (!draft.titleAr.trim() || !draft.bodyAr.trim()) {
        throw new Error('العنوان والنص العربي حقول إلزامية.');
      }
      if (draft.rightsStatus === 'needs_permission' && draft.status === 'published') {
        throw new Error('ممنوع نشر عنصر بحالة حقوق «يحتاج إذناً» قبل الحصول على الإذن.');
      }

      const [{ db, handleFirestoreError }, { doc, serverTimestamp, setDoc, updateDoc }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);

      const effectiveStatus: ContentStatus = isSuperAdmin
        ? draft.status
        : draft.status === 'in_review'
          ? 'in_review'
          : 'draft';

      const sanitizedDraft: BulkImportDraftEntry = {
        ...draft,
        sourceName: normalizedSource,
        status: effectiveStatus,
      };

      const entryId = existingId || makeSafeEntryId(draft.encyclopediaId);
      const path = `content_entries/${entryId}`;

      try {
        if (existingId) {
          const payload = buildContentPayload(
            entryId,
            sanitizedDraft,
            {
              authorId: user.uid,
              authorEmail: user.email || '',
              isUpdate: true,
              publishedAt: effectiveStatus === 'published' ? new Date().toISOString() : undefined,
            },
            serverTimestamp
          );
          await updateDoc(doc(db, 'content_entries', entryId), payload);
          await writeAuditLog({
            action: 'update_content_entry',
            targetCollection: 'content_entries',
            targetId: entryId,
            summary: `Updated entry "${draft.titleAr.slice(0, 60)}" (${effectiveStatus})`,
          });
        } else {
          const payload = buildContentPayload(
            entryId,
            sanitizedDraft,
            {
              authorId: user.uid,
              authorEmail: user.email || '',
              authorName: profile?.displayName || user.displayName || '',
              isUpdate: false,
              publishedAt: effectiveStatus === 'published' ? new Date().toISOString() : undefined,
            },
            serverTimestamp
          );
          await setDoc(doc(db, 'content_entries', entryId), payload);
          await writeAuditLog({
            action: 'create_content_entry',
            targetCollection: 'content_entries',
            targetId: entryId,
            summary: `Created entry "${draft.titleAr.slice(0, 60)}" in ${draft.encyclopediaId} (${effectiveStatus})`,
          });
        }

        await Promise.all([refreshPublishedEntries(), loadStaffEntries()]);
        return entryId;
      } catch (err) {
        handleFirestoreError(
          err,
          existingId ? OperationType.UPDATE : OperationType.CREATE,
          path
        );
        throw err;
      }
    },
    [
      user,
      profile,
      isStaffEditor,
      isSuperAdmin,
      writeAuditLog,
      refreshPublishedEntries,
      loadStaffEntries,
    ]
  );

  const bulkImportEntries = useCallback(
    async (
      entries: BulkImportDraftEntry[],
      sourceLabel: string,
      onProgress?: (saved: number, total: number) => void,
      publishDirectly = false
    ): Promise<{ savedCount: number; batchId: string }> => {
      if (!user || !isStaffEditor) {
        throw new Error('صلاحية التحرير مطلوبة للاستيراد الجماعي.');
      }
      if (entries.length === 0) {
        throw new Error('لا توجد صفوف صالحة للاستيراد.');
      }

      const [{ db, handleFirestoreError }, { doc, serverTimestamp, writeBatch }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);

      const batchId = `batch_${Date.now()}`;
      const chunkSize = 150;
      let savedCount = 0;

      for (let i = 0; i < entries.length; i += chunkSize) {
        const slice = entries.slice(i, i + chunkSize);
        const batch = writeBatch(db);

        for (let j = 0; j < slice.length; j++) {
          const item = slice[j];
          const canDirectPublish =
            isSuperAdmin && publishDirectly && item.rightsStatus !== 'needs_permission';
          const safeStatus: ContentStatus = canDirectPublish
            ? 'published'
            : item.rightsStatus === 'needs_permission'
              ? 'draft'
              : item.status === 'in_review'
                ? 'in_review'
                : 'draft';

          const entryId =
            item.encyclopediaId === 'quran' && item.surahNumber && item.ayahNumber
              ? `quran_s${String(item.surahNumber).padStart(3, '0')}_a${String(item.ayahNumber).padStart(3, '0')}`
              : makeSafeEntryId(`${item.encyclopediaId}_imp${i + j}`);

          const payload = buildContentPayload(
            entryId,
            {
              ...item,
              sourceName: item.sourceName.trim() || 'موسوعة الزاهد — استيراد موثّق',
              status: safeStatus,
            },
            {
              authorId: user.uid,
              authorEmail: user.email || '',
              authorName: profile?.displayName || user.displayName || '',
              importBatchId: batchId,
              isUpdate: false,
              publishedAt: safeStatus === 'published' ? new Date().toISOString() : undefined,
            },
            serverTimestamp
          );

          batch.set(doc(db, 'content_entries', entryId), payload);
        }

        try {
          await batch.commit();
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, 'content_entries');
        }

        savedCount += slice.length;
        onProgress?.(savedCount, entries.length);
      }

      await writeAuditLog({
        action: 'bulk_import_entries',
        targetCollection: 'content_entries',
        targetId: batchId,
        summary: `Imported ${savedCount} verified entries from ${sourceLabel.slice(0, 80)}`,
      });

      await Promise.all([refreshPublishedEntries(), loadStaffEntries()]);
      return { savedCount, batchId };
    },
    [user, profile, isStaffEditor, isSuperAdmin, writeAuditLog, refreshPublishedEntries, loadStaffEntries]
  );

  const seedFoundationalCatalog = useCallback(async (): Promise<{ savedCount: number }> => {
    if (!user || !isSuperAdmin) {
      throw new Error('صلاحية المسؤول الأعلى مطلوبة لاعتماد الأساس المعرفي في قاعدة البيانات.');
    }

    const [{ db, handleFirestoreError }, { doc, serverTimestamp, writeBatch }, { FOUNDATIONAL_ENTRY_SEEDS }] =
      await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
        import('../data/foundationalEntries'),
      ]);
    const batchId = `foundation_seed_${Date.now()}`;
    const existingIds = new Set(allEntries.map((e) => e.id));
    const batch = writeBatch(db);
    const nowIso = new Date().toISOString();

    for (const seed of FOUNDATIONAL_ENTRY_SEEDS) {
      const exists = existingIds.has(seed.id);
      const payload = buildContentPayload(
        seed.id,
        { ...seed, status: 'published', rightsStatus: 'owned' },
        {
          authorId: user.uid,
          authorEmail: user.email || '',
          authorName: profile?.displayName || user.displayName || 'المسؤول الأعلى',
          importBatchId: batchId,
          isUpdate: exists,
          publishedAt: nowIso,
        },
        serverTimestamp
      );
      if (exists) {
        batch.update(doc(db, 'content_entries', seed.id), payload);
      } else {
        batch.set(doc(db, 'content_entries', seed.id), payload);
      }
    }

    try {
      await batch.commit();
      await writeAuditLog({
        action: 'seed_foundational_catalog',
        targetCollection: 'content_entries',
        targetId: batchId,
        summary: `Seeded ${FOUNDATIONAL_ENTRY_SEEDS.length} foundational entries across all 21 encyclopedias`,
      });
      await Promise.all([refreshPublishedEntries(), loadStaffEntries()]);
      return { savedCount: FOUNDATIONAL_ENTRY_SEEDS.length };
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'content_entries');
      throw err;
    }
  }, [user, profile, isSuperAdmin, allEntries, writeAuditLog, refreshPublishedEntries, loadStaffEntries]);

  const publishAllReadyEntries = useCallback(async (): Promise<{ publishedCount: number }> => {
    if (!user || !isSuperAdmin) {
      throw new Error('صلاحية المسؤول الأعلى مطلوبة للنشر الجماعي.');
    }

    const ready = allEntries.filter(
      (e) => e.status !== 'published' && e.rightsStatus !== 'needs_permission'
    );
    if (ready.length === 0) return { publishedCount: 0 };

    const [{ db }, { doc, serverTimestamp, writeBatch }] = await Promise.all([
      loadFirebaseCore(),
      loadFirebaseFirestore(),
    ]);

    const nowIso = new Date().toISOString();
    const chunkSize = 150;
    for (let i = 0; i < ready.length; i += chunkSize) {
      const slice = ready.slice(i, i + chunkSize);
      const batch = writeBatch(db);
      for (const item of slice) {
        batch.update(doc(db, 'content_entries', item.id), {
          status: 'published',
          publishedAt: nowIso,
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
    }

    await writeAuditLog({
      action: 'publish_all_ready_entries',
      targetCollection: 'content_entries',
      targetId: `batch_pub_${Date.now()}`,
      summary: `Published ${ready.length} ready entries in one click`,
    });
    await Promise.all([refreshPublishedEntries(), loadStaffEntries()]);
    return { publishedCount: ready.length };
  }, [user, isSuperAdmin, allEntries, writeAuditLog, refreshPublishedEntries, loadStaffEntries]);

  const reviewContentEntry = useCallback(
    async (entryId: string, decision: 'approved' | 'rejected', notes: string) => {
      if (!user || !isStaffReviewer) {
        throw new Error('صلاحية المراجع العلمي مطلوبة للاعتماد أو الرفض.');
      }
      if (decision === 'rejected' && !notes.trim()) {
        throw new Error('يرجى كتابة ملاحظات المراجعة عند الرفض حتى يتمكن المحرر من التصحيح.');
      }

      const [{ db, handleFirestoreError }, { doc, serverTimestamp, updateDoc }] = await Promise.all(
        [loadFirebaseCore(), loadFirebaseFirestore()]
      );
      const path = `content_entries/${entryId}`;
      try {
        const updatePayload: Record<string, unknown> = {
          status: decision,
          reviewerId: user.uid,
          reviewerEmail: (user.email || '').slice(0, 254),
          reviewerName: (profile?.displayName || user.displayName || user.email || '').slice(0, 100),
          reviewerNotes: notes.trim().slice(0, 1000),
          updatedAt: serverTimestamp(),
        };
        if (decision === 'approved') {
          updatePayload.approvedAt = new Date().toISOString();
        }
        await updateDoc(doc(db, 'content_entries', entryId), updatePayload);
        await writeAuditLog({
          action: decision === 'approved' ? 'approve_content_entry' : 'reject_content_entry',
          targetCollection: 'content_entries',
          targetId: entryId,
          summary: `${decision.toUpperCase()} entry ${entryId}${notes ? `: ${notes.slice(0, 120)}` : ''}`,
        });
        await Promise.all([refreshPublishedEntries(), loadStaffEntries()]);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [user, profile, isStaffReviewer, writeAuditLog, refreshPublishedEntries, loadStaffEntries]
  );

  const setEntryPublishState = useCallback(
    async (entryId: string, nextStatus: 'published' | 'draft' | 'in_review') => {
      if (!user || !isSuperAdmin) {
        throw new Error('صلاحية المسؤول الأعلى مطلوبة للنشر أو إلغاء النشر.');
      }
      const target = allEntries.find((e) => e.id === entryId);
      if (target && nextStatus === 'published' && target.rightsStatus === 'needs_permission') {
        throw new Error('ممنوع نشر عنصر بحالة حقوق «يحتاج إذناً» قبل الحصول على الإذن.');
      }

      const [{ db, handleFirestoreError }, { doc, serverTimestamp, updateDoc }] = await Promise.all(
        [loadFirebaseCore(), loadFirebaseFirestore()]
      );
      const path = `content_entries/${entryId}`;
      try {
        const patch: Record<string, unknown> = {
          status: nextStatus,
          updatedAt: serverTimestamp(),
        };
        if (nextStatus === 'published') {
          patch.publishedAt = new Date().toISOString();
          if (!target?.reviewerId) {
            patch.reviewerId = user.uid;
            patch.reviewerEmail = (user.email || '').slice(0, 254);
            patch.reviewerName = (profile?.displayName || user.displayName || '').slice(0, 100);
            patch.approvedAt = new Date().toISOString();
          }
        }
        await updateDoc(doc(db, 'content_entries', entryId), patch);
        await writeAuditLog({
          action: nextStatus === 'published' ? 'publish_content_entry' : 'change_entry_status',
          targetCollection: 'content_entries',
          targetId: entryId,
          summary: `Changed entry ${entryId} status to ${nextStatus}`,
        });
        await Promise.all([refreshPublishedEntries(), loadStaffEntries()]);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [user, profile, isSuperAdmin, allEntries, writeAuditLog, refreshPublishedEntries, loadStaffEntries]
  );

  const deleteContentEntry = useCallback(
    async (entryId: string) => {
      if (!user || !isSuperAdmin) {
        throw new Error('صلاحية المسؤول الأعلى مطلوبة لحذف العناصر.');
      }
      const [{ db, handleFirestoreError }, { deleteDoc, doc }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      const path = `content_entries/${entryId}`;
      try {
        await deleteDoc(doc(db, 'content_entries', entryId));
        await writeAuditLog({
          action: 'delete_content_entry',
          targetCollection: 'content_entries',
          targetId: entryId,
          summary: `Deleted content entry ${entryId}`,
        });
        await Promise.all([refreshPublishedEntries(), loadStaffEntries()]);
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [user, isSuperAdmin, writeAuditLog, refreshPublishedEntries, loadStaffEntries]
  );

  const value = useMemo<ContentContextValue>(
    () => ({
      contentLoading,
      publishedEntries,
      firestorePublishedCount: firestorePublished.length,
      allEntries,
      refreshPublishedEntries,
      loadStaffEntries,
      getEntryById,
      saveContentEntry,
      bulkImportEntries,
      seedFoundationalCatalog,
      publishAllReadyEntries,
      reviewContentEntry,
      setEntryPublishState,
      deleteContentEntry,
    }),
    [
      contentLoading,
      publishedEntries,
      firestorePublished.length,
      allEntries,
      refreshPublishedEntries,
      loadStaffEntries,
      getEntryById,
      saveContentEntry,
      bulkImportEntries,
      seedFoundationalCatalog,
      publishAllReadyEntries,
      reviewContentEntry,
      setEntryPublishState,
      deleteContentEntry,
    ]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export function useContent(): ContentContextValue {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used inside ContentProvider');
  return ctx;
}
