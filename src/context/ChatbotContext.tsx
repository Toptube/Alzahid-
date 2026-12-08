import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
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

export interface SubmitQuestionResult {
  savedTo: 'firestore' | 'local_pending';
  id: string;
}

interface ChatbotContextValue {
  settings: ChatbotSettingsConfig;
  settingsLoaded: boolean;
  unansweredList: ChatbotUnansweredRecord[];
  feedbackList: ChatbotFeedbackRecord[];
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
  const [adminLoading, setAdminLoading] = useState(false);

  // 1. Load public chatbot_settings/main once on mount
  useEffect(() => {
    let active = true;
    const loadPublicSettings = async () => {
      try {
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
            glossary: Array.isArray(parsedGlossary) && parsedGlossary.length > 0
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
    loadPublicSettings();
    return () => {
      active = false;
    };
  }, []);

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
          const nameToSave = (profile?.displayName || item.askerName || user.displayName || '').trim();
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

  // 3. Load Admin CMS Chatbot Inbox & Feedback (Editors & Reviewers)
  const loadAdminChatbotData = useCallback(async () => {
    if (!user || (!isEditor && !isReviewer)) return;
    setAdminLoading(true);
    try {
      const [qSnap, fSnap] = await Promise.all([
        getDocs(
          query(
            collection(db, 'chatbot_unanswered'),
            orderBy('createdAt', 'desc'),
            limit(150)
          )
        ),
        getDocs(
          query(
            collection(db, 'chatbot_feedback'),
            orderBy('createdAt', 'desc'),
            limit(200)
          )
        ),
      ]);

      const questions: ChatbotUnansweredRecord[] = qSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ownerId: String(data.ownerId || ''),
          askerName: data.askerName ? String(data.askerName) : undefined,
          askerEmail: data.askerEmail ? String(data.askerEmail) : undefined,
          questionText: String(data.questionText || ''),
          lang: data.lang === 'en' ? 'en' : 'ar',
          pageContext: data.pageContext ? String(data.pageContext) : undefined,
          status: (data.status as ChatbotUnansweredStatus) || 'pending',
          adminNotes: data.adminNotes ? String(data.adminNotes) : undefined,
          linkedEntryId: data.linkedEntryId ? String(data.linkedEntryId) : undefined,
          createdAt: formatTs(data.createdAt),
          updatedAt: formatTs(data.updatedAt),
        };
      });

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

  // 5. Submit Unanswered Question ("اسأل المشرف")
  const submitUnansweredQuestion = useCallback(
    async (params: {
      questionText: string;
      lang: Language;
      pageContext?: string;
      guestName?: string;
    }): Promise<SubmitQuestionResult> => {
      const cleanQuestion = params.questionText.trim().slice(0, 600);
      const docId = makeDocId('q');

      // Verified signed-in member -> direct write to Firestore
      if (user && user.emailVerified) {
        const payload: Record<string, unknown> = {
          id: docId,
          ownerId: user.uid,
          questionText: cleanQuestion,
          lang: params.lang,
          status: 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        const askerName = (profile?.displayName || params.guestName || user.displayName || '').trim();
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

      // Guest or unverified user -> save cleanly in localStorage pending queue (auto-syncs on verified sign-in)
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

  // 6. Submit Answer Feedback (👍 / 👎)
  const submitAnswerFeedback = useCallback(
    async (params: {
      queryText: string;
      rating: 'helpful' | 'not_helpful';
      matchedCount: number;
      pageContext?: string;
    }): Promise<'firestore' | 'local'> => {
      if (user && user.emailVerified) {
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

  // 8. Super Admin delete unanswered item
  const deleteUnansweredItem = useCallback(
    async (id: string) => {
      if (!user || !isSuperAdmin) throw new Error('Unauthorized');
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
      feedbackList,
      adminLoading,
      loadAdminChatbotData,
      saveChatbotSettings,
      submitUnansweredQuestion,
      submitAnswerFeedback,
      updateUnansweredItem,
      deleteUnansweredItem,
    }),
    [
      settings,
      settingsLoaded,
      unansweredList,
      feedbackList,
      adminLoading,
      loadAdminChatbotData,
      saveChatbotSettings,
      submitUnansweredQuestion,
      submitAnswerFeedback,
      updateUnansweredItem,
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
