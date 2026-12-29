import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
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
import { fireBrowserAlertIfEnabled } from '../lib/browserPushService';
import { useAuth } from './AuthContext';
import {
  DEFAULT_CHATBOT_SETTINGS,
  DEFAULT_EGYPTIAN_GLOSSARY,
  DEFAULT_SUGGESTED_BY_ENC,
  DEFAULT_TONE_NOTE_AR,
  DEFAULT_WELCOME_AR,
  DEFAULT_WELCOME_EN,
} from '../data/egyptianGlossary';
import type {
  ChatbotFeedbackRecord,
  ChatbotSettingsConfig,
  ChatbotUnansweredRecord,
  ChatbotUnansweredStatus,
  EgyptianGlossaryEntry,
  Language,
} from '../types/zahed';

const LOCAL_PENDING_QUESTIONS_KEY = 'zahed_chatbot_pending_questions_v1';
const LOCAL_SUPPORT_REPLIES_KEY = 'zahed_support_replies_local_v1';
const LOCAL_READ_REPLY_IDS_KEY = 'zahed_support_read_reply_ids_v1';

interface LocalPendingQuestion {
  id: string;
  questionText: string;
  lang: Language;
  pageContext?: string;
  askerName?: string;
  createdAt: string;
}

function formatTs(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  const ts = val as Timestamp;
  if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return new Date().toISOString();
}

function safeJsonParse<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== 'string') return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

function loadLocalSupportReplies(): ChatbotUnansweredRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_SUPPORT_REPLIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ChatbotUnansweredRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalSupportReplies(items: ChatbotUnansweredRecord[]): void {
  try {
    localStorage.setItem(LOCAL_SUPPORT_REPLIES_KEY, JSON.stringify(items.slice(0, 40)));
  } catch {
    // ignore storage errors
  }
}

function loadLocalReadReplyIds(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_READ_REPLY_IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

function saveLocalReadReplyIds(ids: string[]): void {
  try {
    localStorage.setItem(LOCAL_READ_REPLY_IDS_KEY, JSON.stringify(ids.slice(-120)));
  } catch {
    // ignore
  }
}

function mapDocToUnanswered(id: string, data: Record<string, unknown>): ChatbotUnansweredRecord {
  return {
    id,
    ownerId: String(data.ownerId || ''),
    askerName: data.askerName ? String(data.askerName) : undefined,
    askerEmail: data.askerEmail ? String(data.askerEmail) : undefined,
    questionText: String(data.questionText || ''),
    lang: data.lang === 'en' ? 'en' : 'ar',
    pageContext: data.pageContext ? String(data.pageContext) : undefined,
    status: (data.status as ChatbotUnansweredStatus) || 'pending',
    adminNotes: data.adminNotes ? String(data.adminNotes) : undefined,
    adminReply: data.adminReply ? String(data.adminReply) : undefined,
    repliedBy: data.repliedBy ? String(data.repliedBy) : undefined,
    repliedAt: data.repliedAt ? formatTs(data.repliedAt) : undefined,
    userReadReply: typeof data.userReadReply === 'boolean' ? data.userReadReply : undefined,
    linkedEntryId: data.linkedEntryId ? String(data.linkedEntryId) : undefined,
    createdAt: formatTs(data.createdAt),
    updatedAt: formatTs(data.updatedAt),
  };
}

export interface SubmitQuestionResult {
  savedTo: 'firestore' | 'local_pending';
  id: string;
}

interface ChatbotContextValue {
  settings: ChatbotSettingsConfig;
  settingsLoaded: boolean;
  unansweredList: ChatbotUnansweredRecord[];
  pendingAdminQuestions: ChatbotUnansweredRecord[];
  pendingAdminCount: number;
  feedbackList: ChatbotFeedbackRecord[];
  myAnsweredQuestions: ChatbotUnansweredRecord[];
  myUnreadReplies: ChatbotUnansweredRecord[];
  unreadSupportReplyCount: number;
  adminLoading: boolean;
  loadAdminChatbotData: () => Promise<void>;
  saveChatbotSettings: (next: ChatbotSettingsConfig) => Promise<void>;
  submitUnansweredQuestion: (params: {
    questionText: string;
    lang: Language;
    pageContext?: string;
    guestName?: string;
  }) => Promise<SubmitQuestionResult>;
  submitAnswerFeedback: (params: {
    queryText: string;
    rating: 'helpful' | 'not_helpful';
    matchedCount: number;
    pageContext?: string;
  }) => Promise<'firestore' | 'local'>;
  updateUnansweredItem: (
    id: string,
    patch: {
      status: ChatbotUnansweredStatus;
      adminNotes?: string;
      linkedEntryId?: string;
    }
  ) => Promise<void>;
  sendAdminReply: (id: string, replyText: string, adminNotes?: string) => Promise<void>;
  markSupportReplyRead: (id: string) => Promise<void>;
  deleteUnansweredItem: (id: string) => Promise<void>;
}

const ChatbotContext = createContext<ChatbotContextValue | undefined>(undefined);

export const ChatbotProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, profile, role, isSuperAdmin, writeAuditLog } = useAuth();
  const isEditor = isSuperAdmin || role === 'editor';
  const isReviewer = isEditor || role === 'reviewer';

  const [settings, setSettings] = useState<ChatbotSettingsConfig>(DEFAULT_CHATBOT_SETTINGS);
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const [unansweredList, setUnansweredList] = useState<ChatbotUnansweredRecord[]>([]);
  const [feedbackList, setFeedbackList] = useState<ChatbotFeedbackRecord[]>([]);
  const [firestoreMyReplies, setFirestoreMyReplies] = useState<ChatbotUnansweredRecord[]>([]);
  const [localRepliesMirror, setLocalRepliesMirror] = useState<ChatbotUnansweredRecord[]>(() =>
    loadLocalSupportReplies()
  );
  const [localReadIds, setLocalReadIds] = useState<string[]>(() => loadLocalReadReplyIds());
  const [adminLoading, setAdminLoading] = useState(false);

  const prevUnreadCountRef = useRef<number>(-1);
  const prevAdminPendingRef = useRef<number>(-1);
  const [liveAdminPending, setLiveAdminPending] = useState<ChatbotUnansweredRecord[]>([]);

  // 1. Load public chatbot_settings/main ONLY when signed in or Firebase is already active (guests use rich built-in defaults)
  useEffect(() => {
    if (!user && !hasPotentialFirebaseSession() && !isFirebaseCoreLoaded()) {
      setSettingsLoaded(true);
      return;
    }
    let active = true;
    const loadPublicSettings = async () => {
      try {
        const [{ db }, { doc, getDoc }] = await Promise.all([
          loadFirebaseCore(),
          loadFirebaseFirestore(),
        ]);
        const ref = doc(db, 'chatbot_settings', 'main');
        const snap = await getDoc(ref);
        if (!active) return;

        if (snap.exists()) {
          const data = snap.data();
          const parsedGlossary = safeJsonParse<EgyptianGlossaryEntry[]>(
            data.glossaryJson,
            DEFAULT_EGYPTIAN_GLOSSARY
          );
          const parsedSuggested = safeJsonParse<Record<string, { ar: string[]; en: string[] }>>(
            data.suggestedJson,
            DEFAULT_SUGGESTED_BY_ENC
          );

          setSettings({
            glossary:
              Array.isArray(parsedGlossary) && parsedGlossary.length > 0
                ? parsedGlossary
                : DEFAULT_EGYPTIAN_GLOSSARY,
            welcomeAr: String(data.welcomeAr || DEFAULT_WELCOME_AR),
            welcomeEn: String(data.welcomeEn || DEFAULT_WELCOME_EN),
            toneNoteAr: String(data.toneNoteAr || DEFAULT_TONE_NOTE_AR),
            suggestedByEncyclopedia: {
              ...DEFAULT_SUGGESTED_BY_ENC,
              ...parsedSuggested,
            },
            updatedBy: data.updatedBy ? String(data.updatedBy) : undefined,
            updatedAt: data.updatedAt ? formatTs(data.updatedAt) : undefined,
          });
        }
      } catch {
        // Gracefully keep defaults if doc hasn't been created yet or offline
      } finally {
        if (active) setSettingsLoaded(true);
      }
    };
    void loadPublicSettings();
    return () => {
      active = false;
    };
  }, [user]);

  // 2. Auto-flush any locally queued guest questions to Firestore once user signs in & is verified
  useEffect(() => {
    if (!user || !user.emailVerified) return;

    const flushPendingGuestQuestions = async () => {
      let pending: LocalPendingQuestion[] = [];
      try {
        const raw = localStorage.getItem(LOCAL_PENDING_QUESTIONS_KEY);
        if (!raw) return;
        pending = JSON.parse(raw) as LocalPendingQuestion[];
      } catch {
        return;
      }
      if (!Array.isArray(pending) || pending.length === 0) return;

      const [{ db }, { doc, serverTimestamp, setDoc }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);

      const remaining: LocalPendingQuestion[] = [];
      for (const item of pending) {
        try {
          const docId = makeDocId('q');
          const payload: Record<string, unknown> = {
            id: docId,
            ownerId: user.uid,
            questionText: item.questionText.slice(0, 600),
            lang: item.lang,
            status: 'pending',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          const nameToSave = (
            profile?.displayName ||
            item.askerName ||
            user.displayName ||
            ''
          ).trim();
          if (nameToSave) payload.askerName = nameToSave.slice(0, 100);
          if (user.email) payload.askerEmail = user.email.slice(0, 254);
          if (item.pageContext) payload.pageContext = item.pageContext.slice(0, 120);

          await setDoc(doc(db, 'chatbot_unanswered', docId), payload);
        } catch {
          remaining.push(item);
        }
      }

      try {
        if (remaining.length === 0) {
          localStorage.removeItem(LOCAL_PENDING_QUESTIONS_KEY);
        } else {
          localStorage.setItem(LOCAL_PENDING_QUESTIONS_KEY, JSON.stringify(remaining));
        }
      } catch {
        // ignore storage error
      }
    };

    flushPendingGuestQuestions();
  }, [user, profile?.displayName]);

  // 2b. Real-time listener for the signed-in user's own support replies from Firestore!
  useEffect(() => {
    if (!user || !user.emailVerified) {
      setFirestoreMyReplies([]);
      return;
    }

    let cancelled = false;
    let unsubscribe: (() => void) | null = null;
    void (async () => {
      const [{ db }, { collection, limit, onSnapshot, query, where }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      if (cancelled) return;
      const q = query(
        collection(db, 'chatbot_unanswered'),
        where('ownerId', '==', user.uid),
        limit(40)
      );

      unsubscribe = onSnapshot(
        q,
        (snap) => {
          const rows = snap.docs
            .map((d) => mapDocToUnanswered(d.id, d.data() as Record<string, unknown>))
            .filter((r) => Boolean(r.adminReply && r.adminReply.trim().length > 0))
            .sort((a, b) => (b.repliedAt || b.updatedAt).localeCompare(a.repliedAt || a.updatedAt));
          setFirestoreMyReplies(rows);
        },
        () => {
          // Silently degrade to local mirror if offline or rules pending propagation
        }
      );
    })();

    return () => {
      cancelled = true;
      if (unsubscribe) unsubscribe();
    };
  }, [user]);

  // Sync local mirror across tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === LOCAL_SUPPORT_REPLIES_KEY) {
        setLocalRepliesMirror(loadLocalSupportReplies());
      } else if (e.key === LOCAL_READ_REPLY_IDS_KEY) {
        setLocalReadIds(loadLocalReadReplyIds());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Merge Firestore replies + local mirror (filtered to current user when signed in)
  const myAnsweredQuestions = useMemo<ChatbotUnansweredRecord[]>(() => {
    const map = new Map<string, ChatbotUnansweredRecord>();
    for (const r of firestoreMyReplies) {
      map.set(r.id, r);
    }
    for (const r of localRepliesMirror) {
      if (!r.adminReply?.trim()) continue;
      if (user && r.ownerId && r.ownerId !== user.uid) continue;
      if (!map.has(r.id)) {
        map.set(r.id, r);
      }
    }
    return Array.from(map.values()).sort((a, b) =>
      (b.repliedAt || b.updatedAt).localeCompare(a.repliedAt || a.updatedAt)
    );
  }, [firestoreMyReplies, localRepliesMirror, user]);

  const myUnreadReplies = useMemo<ChatbotUnansweredRecord[]>(() => {
    const readSet = new Set(localReadIds);
    return myAnsweredQuestions.filter((item) => item.userReadReply !== true && !readSet.has(item.id));
  }, [myAnsweredQuestions, localReadIds]);

  const unreadSupportReplyCount = myUnreadReplies.length;

  // Play gentle melodic chime + native browser notification whenever unread support replies increase!
  useEffect(() => {
    if (prevUnreadCountRef.current >= 0 && unreadSupportReplyCount > prevUnreadCountRef.current) {
      void import('../lib/worshipAudioEngine').then((m) => m.playReminderMelody());
      const latest = myUnreadReplies[0];
      void fireBrowserAlertIfEnabled({
        kind: 'support_or_admin',
        title: 'وصلك رد جديد من دعم موسوعة الزاهد',
        body: latest?.adminReply
          ? latest.adminReply.slice(0, 120)
          : 'افتح رفيقي الزاهد أو جرس الإشعارات لقراءة الرد الآن.',
        tag: `zahed-support-reply-${latest?.id || Date.now()}`,
      });
    }
    prevUnreadCountRef.current = unreadSupportReplyCount;
  }, [unreadSupportReplyCount, myUnreadReplies]);

  // 2.6. LIVE Real-Time Listener for Staff / Super Admin on incoming user questions & tickets
  useEffect(() => {
    if (!user || (!isEditor && !isReviewer && !isSuperAdmin)) {
      setLiveAdminPending([]);
      prevAdminPendingRef.current = -1;
      return;
    }

    let cancelled = false;
    let unsubscribe: (() => void) | null = null;
    void (async () => {
      const [{ db }, { collection, limit, onSnapshot, orderBy, query }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      if (cancelled) return;
      const q = query(
        collection(db, 'chatbot_unanswered'),
        orderBy('createdAt', 'desc'),
        limit(45)
      );

      unsubscribe = onSnapshot(
        q,
        (snap) => {
          const allRows = snap.docs.map((d) =>
            mapDocToUnanswered(d.id, d.data() as Record<string, unknown>)
          );
          const pendingRows = allRows.filter(
            (r) => r.status === 'pending' && !(r.adminReply && r.adminReply.trim().length > 0)
          );
          setLiveAdminPending(pendingRows);
          setUnansweredList((prev) => (prev.length === 0 ? allRows : allRows));
        },
        () => {
          // Silently degrade if offline
        }
      );
    })();

    return () => {
      cancelled = true;
      if (unsubscribe) unsubscribe();
    };
  }, [user, isEditor, isReviewer, isSuperAdmin]);

  const pendingAdminQuestions = liveAdminPending;
  const pendingAdminCount = liveAdminPending.length;

  // Chime + native browser alert for Super Admin / Staff whenever a new user question arrives!
  useEffect(() => {
    if (prevAdminPendingRef.current >= 0 && pendingAdminCount > prevAdminPendingRef.current) {
      void import('../lib/worshipAudioEngine').then((m) => m.playReminderMelody());
      const newest = liveAdminPending[0];
      void fireBrowserAlertIfEnabled({
        kind: 'support_or_admin',
        title: 'رسالة جديدة في صندوق السوبر أدمن — الزاهد',
        body: newest
          ? `${newest.askerName || 'زائر'}: ${newest.questionText.slice(0, 110)}`
          : 'وصل سؤال جديد من أحد الزوار بانتظار الرد.',
        tag: `zahed-admin-ticket-${newest?.id || Date.now()}`,
      });
    }
    prevAdminPendingRef.current = pendingAdminCount;
  }, [pendingAdminCount, liveAdminPending]);

  // 3. Load Admin CMS Chatbot Inbox & Feedback (Editors & Reviewers)
  const loadAdminChatbotData = useCallback(async () => {
    if (!user || (!isEditor && !isReviewer)) return;
    setAdminLoading(true);
    try {
      const [{ db, handleFirestoreError }, { collection, getDocs, limit, orderBy, query }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
      try {
        const [qSnap, fSnap] = await Promise.all([
          getDocs(
            query(collection(db, 'chatbot_unanswered'), orderBy('createdAt', 'desc'), limit(150))
          ),
          getDocs(
            query(collection(db, 'chatbot_feedback'), orderBy('createdAt', 'desc'), limit(200))
          ),
        ]);

        const questions: ChatbotUnansweredRecord[] = qSnap.docs.map((d) =>
          mapDocToUnanswered(d.id, d.data() as Record<string, unknown>)
        );

        const feedbacks: ChatbotFeedbackRecord[] = fSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ownerId: String(data.ownerId || ''),
            queryText: String(data.queryText || ''),
            rating: data.rating === 'not_helpful' ? 'not_helpful' : 'helpful',
            matchedCount: Number(data.matchedCount || 0),
            pageContext: data.pageContext ? String(data.pageContext) : undefined,
            createdAt: formatTs(data.createdAt),
          };
        });

        setUnansweredList(questions);
        setFeedbackList(feedbacks);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'chatbot_unanswered');
      }
    } finally {
      setAdminLoading(false);
    }
  }, [user, isEditor, isReviewer]);

  // 4. Save Chatbot Settings (Editors & Super Admins)
  const saveChatbotSettings = useCallback(
    async (next: ChatbotSettingsConfig) => {
      if (!user || !user.email || !isEditor) {
        throw new Error('Unauthorized');
      }

      const glossaryJson = JSON.stringify(next.glossary);
      const suggestedJson = JSON.stringify(next.suggestedByEncyclopedia);

      if (glossaryJson.length > 63500) {
        throw new Error('Glossary exceeds size limit (64KB).');
      }
      if (suggestedJson.length > 23500) {
        throw new Error('Suggested questions exceed size limit (24KB).');
      }

      const [{ db, handleFirestoreError }, { doc, serverTimestamp, setDoc }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);

      const payload: Record<string, unknown> = {
        id: 'main',
        glossaryJson,
        welcomeAr: next.welcomeAr.trim().slice(0, 600) || DEFAULT_WELCOME_AR,
        welcomeEn: next.welcomeEn.trim().slice(0, 600) || DEFAULT_WELCOME_EN,
        suggestedJson,
        updatedBy: user.email,
        updatedAt: serverTimestamp(),
      };
      if (next.toneNoteAr?.trim()) {
        payload.toneNoteAr = next.toneNoteAr.trim().slice(0, 800);
      }

      try {
        await setDoc(doc(db, 'chatbot_settings', 'main'), payload);
        setSettings({
          ...next,
          updatedBy: user.email,
          updatedAt: new Date().toISOString(),
        });
        await writeAuditLog({
          action: 'chatbot_settings_updated',
          targetCollection: 'chatbot_settings',
          targetId: 'main',
          summary: `Updated Al-Zahid Assistant settings (${next.glossary.length} glossary terms)`,
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'chatbot_settings/main');
      }
    },
    [user, isEditor, writeAuditLog]
  );

  // 5. Submit Unanswered Question / Direct Support Ticket
  const submitUnansweredQuestion = useCallback(
    async (params: {
      questionText: string;
      lang: Language;
      pageContext?: string;
      guestName?: string;
    }): Promise<SubmitQuestionResult> => {
      const cleanQuestion = params.questionText.trim().slice(0, 600);
      const docId = makeDocId('q');

      if (user && user.emailVerified) {
        const [{ db, handleFirestoreError }, { doc, serverTimestamp, setDoc }] = await Promise.all([
          loadFirebaseCore(),
          loadFirebaseFirestore(),
        ]);
        const payload: Record<string, unknown> = {
          id: docId,
          ownerId: user.uid,
          questionText: cleanQuestion,
          lang: params.lang,
          status: 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        const askerName = (
          profile?.displayName ||
          params.guestName ||
          user.displayName ||
          ''
        ).trim();
        if (askerName) payload.askerName = askerName.slice(0, 100);
        if (user.email) payload.askerEmail = user.email.slice(0, 254);
        if (params.pageContext) payload.pageContext = params.pageContext.slice(0, 120);

        try {
          await setDoc(doc(db, 'chatbot_unanswered', docId), payload);
          return { savedTo: 'firestore', id: docId };
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `chatbot_unanswered/${docId}`);
        }
      }

      try {
        const raw = localStorage.getItem(LOCAL_PENDING_QUESTIONS_KEY);
        const list: LocalPendingQuestion[] = raw ? JSON.parse(raw) : [];
        list.unshift({
          id: docId,
          questionText: cleanQuestion,
          lang: params.lang,
          pageContext: params.pageContext,
          askerName: params.guestName?.trim() || undefined,
          createdAt: new Date().toISOString(),
        });
        localStorage.setItem(LOCAL_PENDING_QUESTIONS_KEY, JSON.stringify(list.slice(0, 20)));
      } catch {
        // ignore storage errors
      }
      return { savedTo: 'local_pending', id: docId };
    },
    [user, profile?.displayName]
  );

  // 6. Submit Answer Feedback
  const submitAnswerFeedback = useCallback(
    async (params: {
      queryText: string;
      rating: 'helpful' | 'not_helpful';
      matchedCount: number;
      pageContext?: string;
    }): Promise<'firestore' | 'local'> => {
      if (user && user.emailVerified) {
        const [{ db }, { doc, serverTimestamp, setDoc }] = await Promise.all([
          loadFirebaseCore(),
          loadFirebaseFirestore(),
        ]);
        const docId = makeDocId('fb');
        const payload: Record<string, unknown> = {
          id: docId,
          ownerId: user.uid,
          queryText: params.queryText.trim().slice(0, 300) || 'query',
          rating: params.rating,
          matchedCount: Math.max(0, Math.min(500, Math.round(params.matchedCount))),
          createdAt: serverTimestamp(),
        };
        if (params.pageContext) payload.pageContext = params.pageContext.slice(0, 120);

        try {
          await setDoc(doc(db, 'chatbot_feedback', docId), payload);
          return 'firestore';
        } catch {
          return 'local';
        }
      }
      return 'local';
    },
    [user]
  );

  // 7. Staff update unanswered item status / notes / linkedEntryId
  const updateUnansweredItem = useCallback(
    async (
      id: string,
      patch: {
        status: ChatbotUnansweredStatus;
        adminNotes?: string;
        linkedEntryId?: string;
      }
    ) => {
      if (!user || !isEditor) throw new Error('Unauthorized');
      const [{ db, handleFirestoreError }, { doc, serverTimestamp, updateDoc }] = await Promise.all(
        [loadFirebaseCore(), loadFirebaseFirestore()]
      );

      const updatePayload: Record<string, unknown> = {
        status: patch.status,
        updatedAt: serverTimestamp(),
      };
      if (patch.adminNotes !== undefined) {
        updatePayload.adminNotes = patch.adminNotes.trim().slice(0, 800);
      }
      if (patch.linkedEntryId !== undefined) {
        updatePayload.linkedEntryId = patch.linkedEntryId.trim().slice(0, 128);
      }

      try {
        await updateDoc(doc(db, 'chatbot_unanswered', id), updatePayload);
        setUnansweredList((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  status: patch.status,
                  adminNotes: patch.adminNotes ?? item.adminNotes,
                  linkedEntryId: patch.linkedEntryId ?? item.linkedEntryId,
                  updatedAt: new Date().toISOString(),
                }
              : item
          )
        );
        await writeAuditLog({
          action: 'chatbot_question_updated',
          targetCollection: 'chatbot_unanswered',
          targetId: id,
          summary: `Marked visitor question as ${patch.status}`,
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `chatbot_unanswered/${id}`);
      }
    },
    [user, isEditor, writeAuditLog]
  );

  // 7b. Super Admin / Editor Direct Reply to User («إرسال الرد للمستخدم ✉️»)
  const sendAdminReply = useCallback(
    async (id: string, replyText: string, adminNotes?: string) => {
      if (!user || !isEditor) throw new Error('Unauthorized');
      const cleanReply = replyText.trim().slice(0, 2000);
      if (!cleanReply) {
        throw new Error('Reply text cannot be empty');
      }

      const [{ db, handleFirestoreError }, { doc, serverTimestamp, updateDoc }] = await Promise.all(
        [loadFirebaseCore(), loadFirebaseFirestore()]
      );

      const replierLabel = (
        profile?.displayName ||
        user.displayName ||
        user.email ||
        'الدعم الفني'
      ).slice(0, 120);
      const nowIso = new Date().toISOString();

      const updatePayload: Record<string, unknown> = {
        status: 'answered',
        adminReply: cleanReply,
        repliedBy: replierLabel,
        repliedAt: nowIso,
        userReadReply: false,
        updatedAt: serverTimestamp(),
      };
      if (adminNotes !== undefined && adminNotes.trim()) {
        updatePayload.adminNotes = adminNotes.trim().slice(0, 800);
      }

      try {
        await updateDoc(doc(db, 'chatbot_unanswered', id), updatePayload);
        let updatedItem: ChatbotUnansweredRecord | null = null;
        setUnansweredList((prev) =>
          prev.map((item) => {
            if (item.id !== id) return item;
            updatedItem = {
              ...item,
              status: 'answered',
              adminReply: cleanReply,
              repliedBy: replierLabel,
              repliedAt: nowIso,
              userReadReply: false,
              adminNotes: adminNotes?.trim() || item.adminNotes,
              updatedAt: nowIso,
            };
            return updatedItem;
          })
        );

        if (updatedItem) {
          setLocalRepliesMirror((prev) => {
            const next = [updatedItem!, ...prev.filter((r) => r.id !== id)];
            saveLocalSupportReplies(next);
            return next;
          });
          setLocalReadIds((prev) => {
            const next = prev.filter((rid) => rid !== id);
            saveLocalReadReplyIds(next);
            return next;
          });
        }

        await writeAuditLog({
          action: 'chatbot_reply_sent',
          targetCollection: 'chatbot_unanswered',
          targetId: id,
          summary: `Sent direct support reply to user (${cleanReply.slice(0, 60)})`,
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `chatbot_unanswered/${id}`);
      }
    },
    [user, isEditor, profile?.displayName, writeAuditLog]
  );

  // 7c. Immediately mark a support reply as read so it clears from Bell & Rafiqi badge!
  const markSupportReplyRead = useCallback(
    async (id: string) => {
      setLocalReadIds((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        saveLocalReadReplyIds(next);
        return next;
      });
      setLocalRepliesMirror((prev) => {
        const next = prev.map((r) => (r.id === id ? { ...r, userReadReply: true } : r));
        saveLocalSupportReplies(next);
        return next;
      });
      setFirestoreMyReplies((prev) =>
        prev.map((r) => (r.id === id ? { ...r, userReadReply: true } : r))
      );

      if (user && user.emailVerified) {
        try {
          const [{ db }, { doc, serverTimestamp, updateDoc }] = await Promise.all([
            loadFirebaseCore(),
            loadFirebaseFirestore(),
          ]);
          await updateDoc(doc(db, 'chatbot_unanswered', id), {
            userReadReply: true,
            updatedAt: serverTimestamp(),
          });
        } catch {
          // Local read mark already persisted so notification stays cleared
        }
      }
    },
    [user]
  );

  // 8. Super Admin delete unanswered item
  const deleteUnansweredItem = useCallback(
    async (id: string) => {
      if (!user || !isSuperAdmin) throw new Error('Unauthorized');
      const [{ db, handleFirestoreError }, { deleteDoc, doc }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      try {
        await deleteDoc(doc(db, 'chatbot_unanswered', id));
        setUnansweredList((prev) => prev.filter((item) => item.id !== id));
        await writeAuditLog({
          action: 'chatbot_question_deleted',
          targetCollection: 'chatbot_unanswered',
          targetId: id,
          summary: `Deleted visitor unanswered question ${id}`,
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `chatbot_unanswered/${id}`);
      }
    },
    [user, isSuperAdmin, writeAuditLog]
  );

  const value = useMemo<ChatbotContextValue>(
    () => ({
      settings,
      settingsLoaded,
      unansweredList,
      pendingAdminQuestions,
      pendingAdminCount,
      feedbackList,
      myAnsweredQuestions,
      myUnreadReplies,
      unreadSupportReplyCount,
      adminLoading,
      loadAdminChatbotData,
      saveChatbotSettings,
      submitUnansweredQuestion,
      submitAnswerFeedback,
      updateUnansweredItem,
      sendAdminReply,
      markSupportReplyRead,
      deleteUnansweredItem,
    }),
    [
      settings,
      settingsLoaded,
      unansweredList,
      pendingAdminQuestions,
      pendingAdminCount,
      feedbackList,
      myAnsweredQuestions,
      myUnreadReplies,
      unreadSupportReplyCount,
      adminLoading,
      loadAdminChatbotData,
      saveChatbotSettings,
      submitUnansweredQuestion,
      submitAnswerFeedback,
      updateUnansweredItem,
      sendAdminReply,
      markSupportReplyRead,
      deleteUnansweredItem,
    ]
  );

  return <ChatbotContext.Provider value={value}>{children}</ChatbotContext.Provider>;
};

export function useChatbot(): ChatbotContextValue {
  const ctx = useContext(ChatbotContext);
  if (!ctx) throw new Error('useChatbot must be used within ChatbotProvider');
  return ctx;
}
