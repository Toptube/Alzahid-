import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  ExternalLink,
  Loader2,
  Maximize2,
  Minimize2,
  Minus,
  RotateCcw,
  Send,
  ThumbsDown,
  ThumbsUp,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import { useChatbot } from '../context/ChatbotContext';
import { useBackgroundAudio } from '../context/BackgroundAudioContext';
import { DEFAULT_SUGGESTED_BY_ENC } from '../data/egyptianGlossary';
import { QURAN_SURAHS } from '../data/quranSurahRegistry';
import { calculateAgeFromBirthDate } from '../lib/demographics';
import { saveLastQuranPosition } from '../lib/quranOfflineService';
import {
  answerWithAlZahidEngineDeep,
  buildUserAddressing,
  type ChatbotClarification,
  type ChatbotFindingItem,
  type ChatbotUserContext,
} from '../lib/zahedChatbotEngine';
import type { AppRoute, Language } from '../types/zahed';

const ASSISTANT_AVATAR_URL = '/assets/aistudio/____________________951f89fb.png';
const HISTORY_STORAGE_KEY = 'zahed_chatbot_messages_v2';
const RAFIQI_POS_KEY = 'zahed_rafiqi_pos_v1';

interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  lang: Language;
  createdAt: string;
  findings?: ChatbotFindingItem[];
  clarification?: ChatbotClarification;
  isUnanswered?: boolean;
  originalQuery?: string;
  didYouMean?: string | null;
  rating?: 'helpful' | 'not_helpful';
  sentToAdmin?: 'firestore' | 'local_pending';
}

function loadSavedMessages(): ChatMessageItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ChatMessageItem[]).slice(-30) : [];
  } catch {
    return [];
  }
}

export const ZahedChatbotWidget: React.FC = () => {
  const { lang, locale, uiStrings, route, navigate, bookmarks } = useApp();
  const { user, profile, role } = useAuth();
  const { publishedEntries } = useContent();
  const { settings, submitUnansweredQuestion, submitAnswerFeedback } = useChatbot();

  const isAr = lang === 'ar';

  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessageItem[]>(() => loadSavedMessages());
  const [isThinking, setIsThinking] = useState(false);
  const [sendingToAdminId, setSendingToAdminId] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Free drag-and-drop position for the floating Rafiqi avatar (saved offline)
  const [avatarPos, setAvatarPos] = useState<{ x: number; y: number } | null>(() => {
    try {
      const raw = localStorage.getItem(RAFIQI_POS_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { x?: number; y?: number };
      if (typeof parsed.x === 'number' && typeof parsed.y === 'number') {
        return { x: parsed.x, y: parsed.y };
      }
      return null;
    } catch {
      return null;
    }
  });
  const dragRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);
  const [isDraggingAvatar, setIsDraggingAvatar] = useState(false);

  const clampAvatarPos = useCallback((x: number, y: number) => {
    if (typeof window === 'undefined') return { x, y };
    const size = window.innerWidth < 640 ? 72 : 98;
    const minX = 8;
    const minY = 70;
    const maxX = Math.max(minX, window.innerWidth - size - 8);
    const maxY = Math.max(minY, window.innerHeight - size - 12);
    return {
      x: Math.min(maxX, Math.max(minX, x)),
      y: Math.min(maxY, Math.max(minY, y)),
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      setAvatarPos((prev) => (prev ? clampAvatarPos(prev.x, prev.y) : prev));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [clampAvatarPos]);

  const handleAvatarPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: rect.left,
      origY: rect.top,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleAvatarPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.startClientX;
    const dy = e.clientY - d.startClientY;
    if (!d.moved && Math.hypot(dx, dy) > 6) {
      d.moved = true;
      setIsDraggingAvatar(true);
    }
    if (d.moved) {
      const next = clampAvatarPos(d.origX + dx, d.origY + dy);
      setAvatarPos(next);
    }
  };

  const handleAvatarPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    dragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (d.moved) {
      setIsDraggingAvatar(false);
      const finalPos = clampAvatarPos(d.origX + (e.clientX - d.startClientX), d.origY + (e.clientY - d.startClientY));
      setAvatarPos(finalPos);
      try {
        localStorage.setItem(RAFIQI_POS_KEY, JSON.stringify(finalPos));
      } catch {
        // ignore
      }
    } else {
      setIsOpen(true);
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  };

  useEffect(() => {
    const handleOpenEvent = () => {
      setIsOpen(true);
      setTimeout(() => inputRef.current?.focus(), 120);
    };
    window.addEventListener('zahed:open-assistant', handleOpenEvent);
    return () => window.removeEventListener('zahed:open-assistant', handleOpenEvent);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // ignore
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isThinking, isOpen]);

  useEffect(() => {
    const onOpenRafiqi = () => setIsOpen(true);
    window.addEventListener('zahed:open-rafiqi', onOpenRafiqi);
    return () => window.removeEventListener('zahed:open-rafiqi', onOpenRafiqi);
  }, []);

  const activeEncyclopediaId = useMemo(() => {
    if (route.view === 'encyclopedia') return route.slug;
    if (route.view === 'search') return 'global-search';
    return undefined;
  }, [route]);

  const pageContextKey = useMemo(() => {
    if (route.view === 'encyclopedia') return `encyclopedia:${route.slug}`;
    if (route.view === 'entry') return `entry:${route.id}`;
    return route.view;
  }, [route]);

  const suggestedQuestions = useMemo(() => {
    const key = activeEncyclopediaId || 'home';
    const custom = settings.suggestedByEncyclopedia?.[key];
    const fallback = DEFAULT_SUGGESTED_BY_ENC[key] || DEFAULT_SUGGESTED_BY_ENC.home;
    const pool = custom?.[lang]?.length ? custom[lang] : fallback[lang];
    return pool.slice(0, 3);
  }, [activeEncyclopediaId, settings.suggestedByEncyclopedia, lang]);

  const effectiveUserName = profile?.displayName || user?.displayName || '';

  const userContext = useMemo<ChatbotUserContext>(
    () => ({
      isSignedIn: Boolean(user),
      displayName: effectiveUserName || undefined,
      email: profile?.email || user?.email || undefined,
      gender: profile?.gender,
      age: calculateAgeFromBirthDate(profile?.birthDate),
      role: user ? role : 'guest',
      country: profile?.country,
      bio: profile?.bio,
      bookmarksCount: bookmarks.length,
    }),
    [user, effectiveUserName, profile, role, bookmarks.length]
  );

  // Warm, concise 1-line greeting for «رفيقي» ("أنا رفيقك" / native companion greeting in all 8 languages)
  const welcomeMessage = useMemo(() => {
    const addr = buildUserAddressing(userContext);
    return addr.firstName
      ? uiStrings.rafiqiWelcomeNamed(addr.firstName)
      : uiStrings.rafiqiWelcomeGuest;
  }, [uiStrings, userContext]);

  const handleSendMessage = useCallback(
    async (overrideText?: string) => {
      const raw = (overrideText ?? input).trim();
      if (!raw || isThinking) return;

      const userMsg: ChatMessageItem = {
        id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        role: 'user',
        text: raw,
        lang,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMsg]);
      if (!overrideText) setInput('');
      setIsThinking(true);

      const quickPause = new Promise<void>((resolve) => setTimeout(resolve, 380));

      try {
        const [engineReply] = await Promise.all([
          answerWithAlZahidEngineDeep({
            userMessage: raw,
            uiLang: lang,
            uiLocale: locale,
            publishedEntries,
            glossary: settings.glossary,
            activeEncyclopediaId,
            userContext,
          }),
          quickPause,
        ]);

        const assistantMsg: ChatMessageItem = {
          id: `a_${Date.now() + 1}_${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          text: engineReply.text,
          lang: engineReply.replyLang,
          createdAt: new Date().toISOString(),
          findings: engineReply.findings,
          clarification: engineReply.clarification,
          isUnanswered: engineReply.isUnanswered,
          originalQuery: raw,
          didYouMean: engineReply.didYouMean,
        };

        setMessages((prev) => [...prev, assistantMsg]);
      } finally {
        setIsThinking(false);
      }
    },
    [input, isThinking, lang, locale, publishedEntries, settings.glossary, activeEncyclopediaId, userContext]
  );

  const handleResetChat = () => {
    setMessages([]);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleOpenFindingSource = (item: ChatbotFindingItem) => {
    // If jumping to a specific Quran verse, pre-save its Surah & Ayah so the Mushaf opens directly there
    if (item.kind === 'quran' && item.surahNumber && item.ayahNumber) {
      const sMeta = QURAN_SURAHS.find((s) => s.number === item.surahNumber);
      if (sMeta) {
        saveLastQuranPosition({
          surahNumber: sMeta.number,
          surahNameAr: sMeta.nameAr,
          surahNameEn: sMeta.nameEn,
          ayahIndex: Math.max(0, item.ayahNumber - 1),
          ayahNumber: item.ayahNumber,
          updatedAt: Date.now(),
        });
      }
    }
    navigate(item.route);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  const handleNavigateRoute = (targetRoute: AppRoute) => {
    navigate(targetRoute);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  const handleRateAnswer = async (
    msgId: string,
    queryText: string,
    rating: 'helpful' | 'not_helpful',
    matchedCount: number
  ) => {
    setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, rating } : m)));
    await submitAnswerFeedback({
      queryText,
      rating,
      matchedCount,
      pageContext: pageContextKey,
    });
  };

  const handleAskAdmin = async (msgId: string, questionText: string, msgLang: Language) => {
    setSendingToAdminId(msgId);
    try {
      const res = await submitUnansweredQuestion({
        questionText,
        lang: msgLang,
        pageContext: pageContextKey,
        guestName: effectiveUserName || undefined,
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, sentToAdmin: res.savedTo } : m))
      );
    } finally {
      setSendingToAdminId(null);
    }
  };

  const { track: bgTrack, isPlaying: bgPlaying, isLoading: bgLoading } = useBackgroundAudio();
  const isAudioRoute =
    route.view === 'encyclopedia' && (route.slug === 'quran' || route.slug === 'audio');
  const bgBarVisible = Boolean(bgTrack && (bgPlaying || bgLoading || isAudioRoute));

  const OpenArrow = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      className={`fixed end-3 sm:bottom-5 sm:end-5 z-40 flex flex-col items-end transition-all duration-200 ${
        bgBarVisible ? 'bottom-28' : 'bottom-3'
      }`}
    >
      {isOpen && (
        <section
          role="dialog"
          aria-label={isAr ? 'رفيقي' : 'Rafiqi'}
          className={`mb-2 flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden transition-all duration-200 ${
            isMaximized
              ? 'w-[min(780px,calc(100vw-1.5rem))] h-[min(86vh,780px)]'
              : 'w-[min(430px,calc(100vw-1.5rem))] h-[min(600px,calc(100vh-5.5rem))]'
          }`}
        >
          {/* Clean Compact Header */}
          <header className="px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={ASSISTANT_AVATAR_URL}
                alt={isAr ? 'رفيقي' : 'Rafiqi'}
                className="h-9 w-auto object-contain shrink-0 select-none pointer-events-none"
              />
              <h2 className="font-editorial text-base font-bold leading-tight truncate">
                {isAr ? 'رفيقي' : 'Rafiqi'}
              </h2>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  title={isAr ? 'محادثة جديدة' : 'New Chat'}
                  aria-label={isAr ? 'محادثة جديدة' : 'New Chat'}
                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[var(--zahed-ivory)]/85 hover:bg-white/10 hover:text-[var(--zahed-gold)] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsMaximized((prev) => !prev)}
                aria-label={isMaximized ? (isAr ? 'تصغير' : 'Restore') : (isAr ? 'تكبير' : 'Maximize')}
                className="hidden sm:inline-flex w-8 h-8 items-center justify-center rounded-lg text-[var(--zahed-ivory)]/85 hover:bg-white/10 hover:text-[var(--zahed-gold)] cursor-pointer"
              >
                {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={isAr ? 'تصغير' : 'Minimize'}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[var(--zahed-ivory)]/85 hover:bg-white/10 hover:text-[var(--zahed-gold)] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsMaximized(false);
                  setIsOpen(false);
                }}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[var(--zahed-ivory)]/85 hover:bg-white/10 hover:text-[var(--zahed-gold)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[var(--bg-canvas)]/60">
            {/* Concise 1-line Welcome */}
            <div className="rounded-2xl rounded-ts-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
              <p>{welcomeMessage}</p>
            </div>

            {/* Quick Starting Suggestions (only when empty) */}
            {messages.length === 0 && (
              <div className="flex flex-col gap-1.5">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSendMessage(q)}
                    className="w-full text-start px-3.5 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-xs sm:text-sm text-[var(--text-primary)] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span>{q}</span>
                    <OpenArrow className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {/* Conversation History */}
            {messages.map((msg) => {
              const isUserMsg = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-2 ${isUserMsg ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      isUserMsg
                        ? 'rounded-te-sm bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                        : 'rounded-ts-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Direct Findings with Small Inline «عرض المصدر» Button Beside Each */}
                  {!isUserMsg && msg.findings && msg.findings.length > 0 && (
                    <div className="w-full max-w-[95%] space-y-2">
                      {msg.findings.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0 flex items-center gap-1.5 text-[11px] font-bold text-[var(--accent-secondary)]">
                              <BookOpen className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">
                                {item.sectionLabel} · {item.reference}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleOpenFindingSource(item)}
                              className="h-7 px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                            >
                              <span>{uiStrings.rafiqiOpenSource}</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </div>

                          <p
                            dir={item.kind === 'quran' ? 'rtl' : undefined}
                            className={
                              item.kind === 'quran'
                                ? 'font-scripture text-lg text-[var(--text-primary)] leading-[1.95] text-start'
                                : 'text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed'
                            }
                          >
                            {item.snippet}
                          </p>

                          {item.translatedSnippet && (
                            <div className="pt-2 border-t border-[var(--border-hairline)] space-y-1">
                              <p
                                dir="ltr"
                                className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
                              >
                                {item.translatedSnippet}
                              </p>
                              {item.translatorLabel && (
                                <p className="text-[10px] font-semibold text-[var(--accent-secondary)]">
                                  {item.translatorLabel}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Brief Clarifying Question + Clickable Chips */}
                  {!isUserMsg && msg.clarification && (
                    <div className="w-full max-w-[95%] space-y-1.5 pt-0.5">
                      <p className="text-xs font-semibold text-[var(--text-secondary)]">
                        {msg.clarification.prompt}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.clarification.options.map((opt) => (
                          <button
                            key={opt.query}
                            type="button"
                            onClick={() => handleSendMessage(opt.query)}
                            className="h-8 px-3 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] hover:bg-[var(--zahed-petrol)] hover:text-[var(--zahed-ivory)] text-xs font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Did You Mean */}
                  {!isUserMsg && msg.didYouMean && (
                    <button
                      type="button"
                      onClick={() => handleSendMessage(msg.didYouMean!)}
                      className="px-3 py-1.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--accent-primary)] hover:border-[var(--zahed-gold)] cursor-pointer"
                    >
                      {isAr ? `هل تقصد: ${msg.didYouMean}؟` : `Did you mean: ${msg.didYouMean}?`}
                    </button>
                  )}

                  {/* Send to Editorial Team if Unanswered */}
                  {!isUserMsg && msg.isUnanswered && msg.originalQuery && (
                    <div className="w-full max-w-[94%]">
                      {!msg.sentToAdmin ? (
                        <button
                          type="button"
                          disabled={sendingToAdminId === msg.id}
                          onClick={() => handleAskAdmin(msg.id, msg.originalQuery!, msg.lang)}
                          className="h-9 px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                          <span>
                            {sendingToAdminId === msg.id
                              ? isAr
                                ? 'جارٍ الإرسال...'
                                : 'Sending...'
                              : isAr
                                ? 'أرسل السؤال لفريق الإعداد'
                                : 'Send to Editorial Team'}
                          </span>
                        </button>
                      ) : (
                        <div className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-surface)] p-2.5 text-xs text-[var(--status-approved)] space-y-1">
                          <div className="flex items-center gap-1.5 font-semibold">
                            <Check className="w-4 h-4 shrink-0" />
                            <span>
                              {msg.sentToAdmin === 'firestore'
                                ? isAr
                                  ? 'وصل سؤالك لفريق الإعداد.'
                                  : 'Sent to the editorial team.'
                                : isAr
                                  ? 'تم الحفظ مؤقتاً — سجّل دخولك لإرساله.'
                                  : 'Saved locally — sign in to send.'}
                            </span>
                          </div>
                          {msg.sentToAdmin === 'local_pending' && (
                            <button
                              type="button"
                              onClick={() => handleNavigateRoute({ view: 'account' })}
                              className="text-xs font-bold text-[var(--accent-primary)] underline cursor-pointer"
                            >
                              {isAr ? 'تسجيل الدخول' : 'Sign in'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Quiet Feedback */}
                  {!isUserMsg && msg.originalQuery && msg.findings && msg.findings.length > 0 && (
                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] px-1">
                      <button
                        type="button"
                        onClick={() =>
                          handleRateAnswer(
                            msg.id,
                            msg.originalQuery!,
                            'helpful',
                            msg.findings?.length || 0
                          )
                        }
                        aria-label={isAr ? 'مفيدة' : 'Helpful'}
                        className={`px-2 py-1 rounded-md border inline-flex items-center gap-1 cursor-pointer ${
                          msg.rating === 'helpful'
                            ? 'border-[var(--status-approved)] text-[var(--status-approved)] font-semibold'
                            : 'border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <ThumbsUp className="w-3 h-3" />
                        <span>{isAr ? 'مفيدة' : 'Helpful'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleRateAnswer(
                            msg.id,
                            msg.originalQuery!,
                            'not_helpful',
                            msg.findings?.length || 0
                          )
                        }
                        aria-label={isAr ? 'غير مفيدة' : 'Not helpful'}
                        className={`px-2 py-1 rounded-md border inline-flex items-center gap-1 cursor-pointer ${
                          msg.rating === 'not_helpful'
                            ? 'border-[var(--status-alert)] text-[var(--status-alert)] font-semibold'
                            : 'border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <ThumbsDown className="w-3 h-3" />
                        <span>{isAr ? 'لا' : 'No'}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {isThinking && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-ts-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-[var(--text-secondary)] inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--zahed-gold)] shrink-0" />
                  <span>{isAr ? 'جارٍ البحث...' : 'Searching...'}</span>
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              disabled={isThinking}
              onChange={(e) => setInput(e.target.value)}
              placeholder={uiStrings.rafiqiInputPlaceholder}
              className="flex-1 min-w-0 h-11 px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || isThinking}
              aria-label={isAr ? 'إرسال' : 'Send'}
              className="w-11 h-11 inline-flex items-center justify-center rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] disabled:opacity-45 shrink-0 cursor-pointer"
            >
              {isThinking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </form>
        </section>
      )}

      {/* Floating Transparent Draggable Avatar Trigger */}
      {!isOpen && (
        <button
          type="button"
          data-no-global-tick
          onPointerDown={handleAvatarPointerDown}
          onPointerMove={handleAvatarPointerMove}
          onPointerUp={handleAvatarPointerUp}
          onPointerCancel={() => {
            dragRef.current = null;
            setIsDraggingAvatar(false);
          }}
          style={
            avatarPos
              ? {
                  position: 'fixed',
                  left: `${avatarPos.x}px`,
                  top: `${avatarPos.y}px`,
                  right: 'auto',
                  bottom: 'auto',
                  touchAction: 'none',
                  zIndex: 60,
                }
              : { touchAction: 'none' }
          }
          aria-label={isAr ? 'رفيقي — اسحب للتحريك أو اضغط للفتح' : 'Rafiqi — Drag to move or tap to open'}
          title={isAr ? 'اسحب رفيقي لأي مكان أو اضغط للتحدث' : 'Drag Rafiqi anywhere or click to chat'}
          className={`zahed-floating-avatar group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zahed-gold)] ${
            isDraggingAvatar ? 'cursor-grabbing scale-105 opacity-95' : 'cursor-grab'
          }`}
        >
          <img
            src={ASSISTANT_AVATAR_URL}
            alt={isAr ? 'رفيقي' : 'Rafiqi'}
            draggable={false}
            className="h-16 sm:h-24 w-auto object-contain select-none pointer-events-none transition-transform duration-200 group-hover:scale-105"
          />
        </button>
      )}
    </div>
  );
};
