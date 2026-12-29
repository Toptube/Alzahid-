import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Inbox,
  Languages,
  MessageSquareText,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Send,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useChatbot } from '../../context/ChatbotContext';
import { ENCYCLOPEDIAS } from '../../data/encyclopedias';
import {
  DEFAULT_EGYPTIAN_GLOSSARY,
  DEFAULT_SUGGESTED_BY_ENC,
  DEFAULT_TONE_NOTE_AR,
  DEFAULT_WELCOME_AR,
  DEFAULT_WELCOME_EN,
} from '../../data/egyptianGlossary';
import type {
  ChatbotSettingsConfig,
  ChatbotUnansweredStatus,
  EgyptianGlossaryEntry,
} from '../../types/zahed';

interface AdminChatbotPanelProps {
  onNotify: (type: 'ok' | 'err', text: string) => void;
  onJumpToEntries?: () => void;
}

type SubTab = 'unanswered' | 'glossary' | 'messages' | 'feedback';

export const AdminChatbotPanel: React.FC<AdminChatbotPanelProps> = ({
  onNotify,
  onJumpToEntries,
}) => {
  const { lang } = useApp();
  const { role, isSuperAdmin } = useAuth();
  const isEditor = isSuperAdmin || role === 'editor';
  const {
    settings,
    unansweredList,
    feedbackList,
    adminLoading,
    loadAdminChatbotData,
    saveChatbotSettings,
    updateUnansweredItem,
    sendAdminReply,
    deleteUnansweredItem,
  } = useChatbot();

  const isAr = lang === 'ar';

  const [subTab, setSubTab] = useState<SubTab>('unanswered');
  const [statusFilter, setStatusFilter] = useState<'all' | ChatbotUnansweredStatus>('pending');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);

  // Local editable draft of chatbot_settings/main
  const [draftSettings, setDraftSettings] = useState<ChatbotSettingsConfig>(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Glossary editor state
  const [glossarySearch, setGlossarySearch] = useState('');
  const [newColloquial, setNewColloquial] = useState('');
  const [newFormalCsv, setNewFormalCsv] = useState('');

  // Suggested questions editor state
  const [selectedEncKey, setSelectedEncKey] = useState<string>('home');

  useEffect(() => {
    loadAdminChatbotData();
  }, [loadAdminChatbotData]);

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings]);

  const filteredQuestions = useMemo(() => {
    if (statusFilter === 'all') return unansweredList;
    return unansweredList.filter((q) => q.status === statusFilter);
  }, [unansweredList, statusFilter]);

  const pendingCount = useMemo(
    () => unansweredList.filter((q) => q.status === 'pending').length,
    [unansweredList]
  );

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    if (!q) return draftSettings.glossary;
    return draftSettings.glossary.filter(
      (item) =>
        item.colloquial.toLowerCase().includes(q) ||
        item.formalTerms.some((ft) => ft.toLowerCase().includes(q))
    );
  }, [draftSettings.glossary, glossarySearch]);

  const feedbackStats = useMemo(() => {
    const total = feedbackList.length;
    const helpful = feedbackList.filter((f) => f.rating === 'helpful').length;
    const notHelpful = total - helpful;
    const rate = total > 0 ? Math.round((helpful / total) * 100) : 0;
    return { total, helpful, notHelpful, rate };
  }, [feedbackList]);

  const handleSaveAllSettings = async () => {
    if (!isEditor) return;
    setSavingSettings(true);
    try {
      await saveChatbotSettings(draftSettings);
      onNotify(
        'ok',
        isAr
          ? 'تم حفظ إعدادات «المساعد الزاهد» وقاموس العامية المصرية بنجاح!'
          : 'Al-Zahid Assistant settings and Egyptian glossary saved!'
      );
    } catch (err) {
      onNotify(
        'err',
        err instanceof Error ? err.message : isAr ? 'تعذر حفظ الإعدادات.' : 'Failed to save settings.'
      );
    } finally {
      setSavingSettings(false);
    }
  };

  const handleAddGlossaryEntry = () => {
    const coll = newColloquial.trim();
    const formals = newFormalCsv
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (!coll || formals.length === 0) {
      onNotify(
        'err',
        isAr
          ? 'اكتب الكلمة المصرية والمرادفات الفصحى مفصولة بفاصلة.'
          : 'Enter the colloquial phrase and comma-separated formal terms.'
      );
      return;
    }

    const updated: EgyptianGlossaryEntry[] = [
      { colloquial: coll, formalTerms: formals },
      ...draftSettings.glossary.filter((g) => g.colloquial !== coll),
    ];
    setDraftSettings((prev) => ({ ...prev, glossary: updated }));
    setNewColloquial('');
    setNewFormalCsv('');
  };

  const handleRemoveGlossaryEntry = (colloquial: string) => {
    setDraftSettings((prev) => ({
      ...prev,
      glossary: prev.glossary.filter((g) => g.colloquial !== colloquial),
    }));
  };

  const handleResetDefaultGlossary = () => {
    setDraftSettings((prev) => ({
      ...prev,
      glossary: DEFAULT_EGYPTIAN_GLOSSARY,
    }));
  };

  const handleUpdateQuestionStatus = async (
    id: string,
    status: ChatbotUnansweredStatus
  ) => {
    setBusyId(id);
    try {
      await updateUnansweredItem(id, {
        status,
        adminNotes: noteDrafts[id] ?? unansweredList.find((q) => q.id === id)?.adminNotes,
      });
      onNotify(
        'ok',
        isAr ? 'تم تحديث حالة السؤال بنجاح.' : 'Question status updated.'
      );
    } catch {
      onNotify('err', isAr ? 'تعذر تحديث حالة السؤال.' : 'Could not update question.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteQuestion = async (id: string) => {
    if (!isSuperAdmin) return;
    setBusyId(id);
    try {
      await deleteUnansweredItem(id);
      onNotify('ok', isAr ? 'تم حذف السؤال.' : 'Question deleted.');
    } catch {
      onNotify('err', isAr ? 'تعذر حذف السؤال.' : 'Could not delete question.');
    } finally {
      setBusyId(null);
    }
  };

  const activeSuggestions = draftSettings.suggestedByEncyclopedia[selectedEncKey] ||
    DEFAULT_SUGGESTED_BY_ENC[selectedEncKey] || { ar: ['', '', ''], en: ['', '', ''] };

  const updateSuggestionLine = (langKey: 'ar' | 'en', index: number, value: string) => {
    setDraftSettings((prev) => {
      const current = prev.suggestedByEncyclopedia[selectedEncKey] ||
        DEFAULT_SUGGESTED_BY_ENC[selectedEncKey] || { ar: ['', '', ''], en: ['', '', ''] };
      const nextArr = [...current[langKey]];
      while (nextArr.length < 3) nextArr.push('');
      nextArr[index] = value;
      return {
        ...prev,
        suggestedByEncyclopedia: {
          ...prev.suggestedByEncyclopedia,
          [selectedEncKey]: {
            ...current,
            [langKey]: nextArr,
          },
        },
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* Header & Sub-Tabs */}
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
              {isAr ? 'إدارة «اسأل الزاهد»' : 'Ask Al-Zahid Management'}
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {isAr
                ? 'تابع أسئلة الزوار التي لم تجد إجابة منشورة، وطوّر قاموس العامية المصرية ورسائل الترحيب والأسئلة المقترحة.'
                : 'Review unanswered visitor questions, manage the Egyptian colloquial glossary, welcome messages, and feedback.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => loadAdminChatbotData()}
            disabled={adminLoading}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${adminLoading ? 'animate-spin' : ''}`} />
            <span>{isAr ? 'تحديث' : 'Refresh'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab('unanswered')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'unanswered'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
            }`}
          >
            <Inbox className="w-3.5 h-3.5" />
            <span>
              {isAr ? `أسئلة بانتظار الإجابة (${pendingCount})` : `Unanswered Inbox (${pendingCount})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('glossary')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'glossary'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>
              {isAr
                ? `قاموس العامية المصرية (${draftSettings.glossary.length})`
                : `Egyptian Glossary (${draftSettings.glossary.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('messages')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'messages'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
            }`}
          >
            <MessageSquareText className="w-3.5 h-3.5" />
            <span>{isAr ? 'الترحيب والاقتراحات' : 'Welcome & Prompts'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('feedback')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              subTab === 'feedback'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
            }`}
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>
              {isAr
                ? `تقييمات الإجابات (${feedbackStats.total})`
                : `Answer Feedback (${feedbackStats.total})`}
            </span>
          </button>
        </div>
      </div>

      {/* SUBTAB 1: UNANSWERED QUESTIONS INBOX */}
      {subTab === 'unanswered' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'pending', ar: 'قيد الانتظار', en: 'Pending' },
                  { id: 'answered', ar: 'تمت الإجابة', en: 'Answered' },
                  { id: 'dismissed', ar: 'مغلق', en: 'Dismissed' },
                  { id: 'all', ar: 'الكل', en: 'All' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    statusFilter === f.id
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  {isAr ? f.ar : f.en}
                </button>
              ))}
            </div>
            {onJumpToEntries && (
              <button
                type="button"
                onClick={onJumpToEntries}
                className="px-3.5 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{isAr ? 'إضافة مادة جديدة للموسوعة' : 'Create New Encyclopedia Entry'}</span>
              </button>
            )}
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'لا توجد أسئلة زوار في هذا التصنيف حالياً. حين يضغط زائر على «اسأل المشرف» سيظهر سؤاله هنا فوراً.'
                : 'No visitor questions in this filter yet. Whenever a visitor clicks "Ask Admin", their question appears here.'}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredQuestions.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <p className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                        «{item.questionText}»
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                        {item.askerName && <span>{item.askerName}</span>}
                        {item.askerEmail && <span>{item.askerEmail}</span>}
                        {item.pageContext && (
                          <span>
                            {isAr ? `الصفحة: ${item.pageContext}` : `Page: ${item.pageContext}`}
                          </span>
                        )}
                        <span>{new Date(item.createdAt).toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}</span>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                        item.status === 'answered'
                          ? 'bg-[var(--status-approved)]/15 text-[var(--status-approved)]'
                          : item.status === 'dismissed'
                            ? 'bg-[var(--bg-surface-subtle)] text-[var(--text-muted)]'
                            : 'bg-[var(--zahed-gold)]/20 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                      }`}
                    >
                      {item.status === 'answered'
                        ? isAr
                          ? 'تمت الإجابة'
                          : 'Answered'
                        : item.status === 'dismissed'
                          ? isAr
                            ? 'مغلق'
                            : 'Dismissed'
                          : isAr
                            ? 'قيد الانتظار'
                            : 'Pending'}
                    </span>
                  </div>

                  {/* Display already-sent direct reply if present */}
                  {item.adminReply && (
                    <div className="rounded-xl border border-emerald-500/35 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        <span>{isAr ? '✓ الرد المُرسل للمستخدم:' : '✓ Reply Sent to User:'}</span>
                        <span>
                          {item.userReadReply
                            ? isAr
                              ? 'قرأه المستخدم ✓'
                              : 'Read by user ✓'
                            : isAr
                              ? 'وصل في إشعارات المستخدم'
                              : 'Delivered to user notifications'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-primary)] whitespace-pre-line">
                        {item.adminReply}
                      </p>
                    </div>
                  )}

                  {isEditor && (
                    <div className="space-y-2.5 pt-2 border-t border-[var(--border-hairline)]">
                      <div className="space-y-1">
                        <label className="block text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                          {isAr
                            ? 'الرد المباشر على المستخدم (يصل للمستخدم فوراً في إشعارات رفيقي والجرس):'
                            : 'Direct Reply to User (delivered immediately in Rafiqi & Notification Bell):'}
                        </label>
                        <textarea
                          rows={2}
                          value={replyDrafts[item.id] ?? item.adminReply ?? ''}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          placeholder={
                            isAr
                              ? 'اكتب الإجابة الواضحة هنا ليتم إرسالها مباشرة للمستخدم...'
                              : 'Write the verified answer to send directly to the user...'
                          }
                          className="w-full p-2.5 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)]"
                        />
                      </div>

                      <input
                        type="text"
                        value={noteDrafts[item.id] ?? item.adminNotes ?? ''}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                        }
                        placeholder={
                          isAr
                            ? 'ملاحظة داخلية للفريق (اختياري)...'
                            : 'Internal editorial note (optional)...'
                        }
                        className="w-full h-9 px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)]"
                      />

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={async () => {
                            const draft = (replyDrafts[item.id] ?? item.adminReply ?? '').trim();
                            if (!draft) {
                              onNotify(
                                'err',
                                isAr
                                  ? 'اكتب نص الرد المباشر أولاً قبل الإرسال للمستخدم.'
                                  : 'Please write a direct reply before sending.'
                              );
                              return;
                            }
                            setBusyId(item.id);
                            try {
                              await sendAdminReply(item.id, draft, noteDrafts[item.id]);
                              onNotify(
                                'ok',
                                isAr
                                  ? 'تم إرسال الرد للمستخدم بنجاح ✉️ وسيظهر له فوراً في رفيقي وجرس الإشعارات!'
                                  : 'Direct reply sent ✉️ — user notified immediately!'
                              );
                            } catch (err) {
                              onNotify(
                                'err',
                                err instanceof Error
                                  ? err.message
                                  : isAr
                                    ? 'تعذر إرسال الرد.'
                                    : 'Failed to send reply.'
                              );
                            } finally {
                              setBusyId(null);
                            }
                          }}
                          className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-60"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>
                            {busyId === item.id
                              ? isAr
                                ? 'جارٍ الإرسال...'
                                : 'Sending...'
                              : isAr
                                ? 'إرسال الرد للمستخدم ✉️'
                                : 'Send Reply to User ✉️'}
                          </span>
                        </button>

                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() => handleUpdateQuestionStatus(item.id, 'answered')}
                          className="px-3 py-1.5 rounded-lg border border-[var(--status-approved)]/50 bg-[var(--bg-canvas)] text-[var(--status-approved)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isAr ? 'اعتماد كمُجاب' : 'Mark Answered'}</span>
                        </button>

                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() => handleUpdateQuestionStatus(item.id, 'dismissed')}
                          className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>{isAr ? 'إغلاق' : 'Dismiss'}</span>
                        </button>

                        {onJumpToEntries && (
                          <button
                            type="button"
                            onClick={onJumpToEntries}
                            className="px-3 py-1.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--accent-primary)] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>{isAr ? 'إنشاء مادة لهذا السؤال' : 'Draft Entry'}</span>
                          </button>
                        )}

                        {isSuperAdmin && (
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => handleDeleteQuestion(item.id)}
                            className="ms-auto px-2.5 py-1.5 rounded-lg text-xs text-[var(--status-alert)] hover:bg-[var(--status-alert)]/10 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{isAr ? 'حذف' : 'Delete'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 2: EGYPTIAN COLLOQUIAL -> FORMAL GLOSSARY */}
      {subTab === 'glossary' && (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3" />
              <input
                type="text"
                value={glossarySearch}
                onChange={(e) => setGlossarySearch(e.target.value)}
                placeholder={isAr ? 'ابحث في القاموس...' : 'Search glossary...'}
                className="w-full h-10 ps-9 pe-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetDefaultGlossary}
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'استعادة الافتراضي' : 'Reset Defaults'}</span>
              </button>

              {isEditor && (
                <button
                  type="button"
                  disabled={savingSettings}
                  onClick={handleSaveAllSettings}
                  className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>
                    {savingSettings
                      ? isAr
                        ? 'جارٍ الحفظ...'
                        : 'Saving...'
                      : isAr
                        ? 'حفظ القاموس'
                        : 'Save Glossary'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {isEditor && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)]">
              <input
                type="text"
                value={newColloquial}
                onChange={(e) => setNewColloquial(e.target.value)}
                placeholder={isAr ? 'الكلمة أو العبارة المصرية (مثال: مخنوق)' : 'Egyptian phrase'}
                className="md:col-span-4 h-10 px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm"
              />
              <input
                type="text"
                value={newFormalCsv}
                onChange={(e) => setNewFormalCsv(e.target.value)}
                placeholder={
                  isAr
                    ? 'المرادفات الفصحى مفصولة بفاصلة (مثال: هم، سكينة، ذكر، دعاء)'
                    : 'Formal terms separated by comma'
                }
                className="md:col-span-6 h-10 px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm"
              />
              <button
                type="button"
                onClick={handleAddGlossaryEntry}
                className="md:col-span-2 h-10 px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isAr ? 'إضافة' : 'Add'}</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[420px] overflow-y-auto pe-1">
            {filteredGlossary.map((entry) => (
              <div
                key={entry.colloquial}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {entry.colloquial}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] break-words leading-snug">
                    {entry.formalTerms.join(' · ')}
                  </div>
                </div>
                {isEditor && (
                  <button
                    type="button"
                    onClick={() => handleRemoveGlossaryEntry(entry.colloquial)}
                    aria-label={isAr ? 'حذف' : 'Remove'}
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--status-alert)] cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: WELCOME MESSAGES, TONE & PAGE-AWARE SUGGESTIONS */}
      {subTab === 'messages' && (
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-primary)]">
                {isAr ? 'رسالة الترحيب العربية (بالعامية المصرية الهادئة)' : 'Arabic Welcome Message'}
              </label>
              <textarea
                rows={4}
                value={draftSettings.welcomeAr}
                onChange={(e) =>
                  setDraftSettings((prev) => ({ ...prev, welcomeAr: e.target.value }))
                }
                className="w-full p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-primary)]">
                {isAr ? 'رسالة الترحيب الإنجليزية' : 'English Welcome Message'}
              </label>
              <textarea
                rows={4}
                dir="ltr"
                value={draftSettings.welcomeEn}
                onChange={(e) =>
                  setDraftSettings((prev) => ({ ...prev, welcomeEn: e.target.value }))
                }
                className="w-full p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[var(--text-primary)]">
              {isAr ? 'ملاحظات النبرة والأسلوب لفريق التحرير' : 'Editorial Tone Guidelines'}
            </label>
            <textarea
              rows={2}
              value={draftSettings.toneNoteAr}
              onChange={(e) =>
                setDraftSettings((prev) => ({ ...prev, toneNoteAr: e.target.value }))
              }
              className="w-full p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
            />
          </div>

          <div className="pt-3 border-t border-[var(--border-hairline)] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="text-sm font-bold text-[var(--text-primary)]">
                {isAr ? 'الأسئلة المقترحة حسب الصفحة والموسوعة' : 'Page-Aware Suggested Questions'}
              </label>
              <select
                value={selectedEncKey}
                onChange={(e) => setSelectedEncKey(e.target.value)}
                className="h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold"
              >
                <option value="home">{isAr ? 'الصفحة الرئيسية' : 'Home Page'}</option>
                {ENCYCLOPEDIAS.map((enc) => (
                  <option key={enc.id} value={enc.id}>
                    {enc.shortTitle[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? 'الاقتراحات بالعربية (٣ أسئلة)' : 'Arabic Suggestions (3)'}
                </span>
                {[0, 1, 2].map((idx) => (
                  <input
                    key={`ar_${idx}`}
                    type="text"
                    value={activeSuggestions.ar[idx] || ''}
                    onChange={(e) => updateSuggestionLine('ar', idx, e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
                  />
                ))}
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? 'الاقتراحات بالإنجليزية (٣ أسئلة)' : 'English Suggestions (3)'}
                </span>
                {[0, 1, 2].map((idx) => (
                  <input
                    key={`en_${idx}`}
                    type="text"
                    dir="ltr"
                    value={activeSuggestions.en[idx] || ''}
                    onChange={(e) => updateSuggestionLine('en', idx, e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={() =>
                setDraftSettings((prev) => ({
                  ...prev,
                  welcomeAr: DEFAULT_WELCOME_AR,
                  welcomeEn: DEFAULT_WELCOME_EN,
                  toneNoteAr: DEFAULT_TONE_NOTE_AR,
                  suggestedByEncyclopedia: DEFAULT_SUGGESTED_BY_ENC,
                }))
              }
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'استعادة الرسائل الافتراضية' : 'Reset Default Copy'}</span>
            </button>

            {isEditor && (
              <button
                type="button"
                disabled={savingSettings}
                onClick={handleSaveAllSettings}
                className="min-h-[40px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>
                  {savingSettings
                    ? isAr
                      ? 'جارٍ الحفظ...'
                      : 'Saving...'
                    : isAr
                      ? 'حفظ إعدادات المساعد'
                      : 'Save Assistant Settings'}
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 4: ANSWER FEEDBACK ANALYTICS */}
      {subTab === 'feedback' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="text-xs text-[var(--text-muted)]">
                {isAr ? 'نسبة الرضا عن الإجابات' : 'Helpful Rate'}
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums mt-1">
                {feedbackStats.rate}%
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1">
                <ThumbsUp className="w-3.5 h-3.5 text-[var(--status-approved)]" />
                <span>{isAr ? 'إجابات مفيدة' : 'Helpful Ratings'}</span>
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--status-approved)] tabular-nums mt-1">
                {feedbackStats.helpful}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1">
                <ThumbsDown className="w-3.5 h-3.5 text-[var(--status-alert)]" />
                <span>{isAr ? 'تحتاج تحسيناً' : 'Needs Improvement'}</span>
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--status-alert)] tabular-nums mt-1">
                {feedbackStats.notHelpful}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            {feedbackList.length === 0 ? (
              <p className="text-sm text-[var(--text-secondary)] text-center py-6">
                {isAr
                  ? 'لا توجد تقييمات مسجلة بعد. ستظهر هنا تقييمات الأعضاء لإجابات «المساعد الزاهد».'
                  : 'No answer ratings logged yet.'}
              </p>
            ) : (
              <div className="divide-y divide-[var(--border-hairline)]">
                {feedbackList.slice(0, 50).map((fb) => (
                  <div
                    key={fb.id}
                    className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-[var(--text-primary)]">
                        «{fb.queryText}»
                      </span>
                      <span className="ms-2 text-xs text-[var(--text-muted)]">
                        ({isAr ? `نتائج مطابقة: ${fb.matchedCount}` : `Matched: ${fb.matchedCount}`})
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                        fb.rating === 'helpful'
                          ? 'bg-[var(--status-approved)]/15 text-[var(--status-approved)]'
                          : 'bg-[var(--status-alert)]/15 text-[var(--status-alert)]'
                      }`}
                    >
                      {fb.rating === 'helpful'
                        ? isAr
                          ? 'مفيدة 👍'
                          : 'Helpful 👍'
                        : isAr
                          ? 'غير مفيدة 👎'
                          : 'Not helpful 👎'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
