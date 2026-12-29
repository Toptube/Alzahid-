import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Loader2,
  MessageCircleHeart,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { AppLocale } from '../../i18n/languages';
import { loadQuestionsByLanguage } from '../../yaqeen-atlas/data';
import {
  getAzharBookById,
  getEncyclopediaById,
} from '../../yaqeen-atlas/data/azharEncyclopedias';
import {
  CATEGORIES_BY_LANG,
  UI_TRANSLATIONS,
} from '../../yaqeen-atlas/data/locales';
import { getVisualDebateById } from '../../yaqeen-atlas/data/visualDebates';
import type {
  AppPage,
  CategoryId,
  DoubtEntry,
  LanguageCode,
} from '../../yaqeen-atlas/types/encyclopedia';
import { AcademyHubView } from '../../yaqeen-atlas/components/AcademyHubView';
import { AxisView } from '../../yaqeen-atlas/components/AxisView';
import { BookmarksView } from '../../yaqeen-atlas/components/BookmarksView';
import { BookReaderView } from '../../yaqeen-atlas/components/BookReaderView';
import { EncyclopediaDetailView } from '../../yaqeen-atlas/components/EncyclopediaDetailView';
import { EncyclopediasView } from '../../yaqeen-atlas/components/EncyclopediasView';
import { EpisodeDetailView } from '../../yaqeen-atlas/components/EpisodeAndTrackViews';
import { ImmunityHubView } from '../../yaqeen-atlas/components/ImmunityHubView';
import { MethodologyView } from '../../yaqeen-atlas/components/MethodologyView';

export type AtlasTargetPage =
  | 'axis'
  | 'encyclopedias'
  | 'encyclopedia'
  | 'book'
  | 'classical'
  | 'itqan'
  | 'academy'
  | 'episode'
  | 'immunity'
  | 'bookmarks'
  | 'methodology';

export interface YaqeenAtlasTarget {
  page: AtlasTargetPage;
  axisId?: CategoryId | 'all';
  questionId?: string | null;
  encyclopediaId?: string | null;
  bookId?: string | null;
  bookPageIndex?: number;
  episodeId?: string | null;
  immunityTab?: 'quiz' | 'dialogue';
}

interface YaqeenAtlasShellProps {
  target: YaqeenAtlasTarget;
  onReturnToHub: () => void;
  returnLabel?: string;
  onOpenTracks?: () => void;
  onOpenDoubtCards?: () => void;
}

const ATLAS_BOOKMARKS_KEY = 'zahed_yaqeen_atlas_bookmarks_v1';

export function mapAppLocaleToAtlasLang(locale: AppLocale): LanguageCode {
  switch (locale) {
    case 'ar':
    case 'en':
    case 'fr':
    case 'de':
    case 'nl':
    case 'tr':
    case 'id':
    case 'es':
      return locale;
    default:
      return 'en';
  }
}

function loadAtlasBookmarks(): string[] {
  try {
    const raw = localStorage.getItem(ATLAS_BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const YaqeenAtlasShell: React.FC<YaqeenAtlasShellProps> = ({
  target,
  onReturnToHub,
  returnLabel,
}) => {
  const { locale, lang: appLang, navigate } = useApp();
  const isAr = appLang === 'ar';
  const atlasLang = mapAppLocaleToAtlasLang(locale);
  const dir: 'rtl' | 'ltr' = atlasLang === 'ar' || atlasLang === 'ur' ? 'rtl' : 'ltr';
  const t = UI_TRANSLATIONS[atlasLang] ?? UI_TRANSLATIONS.ar;
  const categories = CATEGORIES_BY_LANG[atlasLang] ?? CATEGORIES_BY_LANG.ar;

  const [state, setState] = useState<YaqeenAtlasTarget>(target);
  const [historyStack, setHistoryStack] = useState<YaqeenAtlasTarget[]>([]);
  const [questions, setQuestions] = useState<DoubtEntry[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState<boolean>(true);
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadAtlasBookmarks());

  useEffect(() => {
    setState(target);
    setHistoryStack([]);
  }, [target]);

  useEffect(() => {
    let active = true;
    setLoadingQuestions(true);
    loadQuestionsByLanguage(atlasLang)
      .then((list) => {
        if (!active) return;
        setQuestions(list);
        setLoadingQuestions(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadingQuestions(false);
      });
    return () => {
      active = false;
    };
  }, [atlasLang]);

  const scrollTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const pushTarget = useCallback((next: YaqeenAtlasTarget) => {
    setState((prev) => {
      setHistoryStack((stack) => [...stack.slice(-14), prev]);
      return next;
    });
    scrollTop();
  }, []);

  const handleStepBack = useCallback(() => {
    setHistoryStack((stack) => {
      if (stack.length === 0) {
        onReturnToHub();
        return stack;
      }
      const prev = stack[stack.length - 1];
      setState(prev);
      scrollTop();
      return stack.slice(0, -1);
    });
  }, [onReturnToHub]);

  const handleToggleBookmark = useCallback((id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(ATLAS_BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const handleAskRafiqi = useCallback((questionText: string) => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(
      new CustomEvent('zahed:open-rafiqi', {
        detail: { prompt: questionText },
      })
    );
  }, []);

  const handleSelectAxis = useCallback(
    (axisId: CategoryId | 'all') => {
      pushTarget({ page: 'axis', axisId, questionId: null });
    },
    [pushTarget]
  );

  const handleOpenQuestion = useCallback(
    (questionId: string, axis?: CategoryId) => {
      const found = questions.find((q) => q.id === questionId);
      pushTarget({
        page: 'axis',
        axisId: axis ?? found?.category_id ?? 'all',
        questionId,
      });
    },
    [questions, pushTarget]
  );

  const handleOpenEncyclopedia = useCallback(
    (encyclopediaId: string) => {
      pushTarget({ page: 'encyclopedia', encyclopediaId });
    },
    [pushTarget]
  );

  const handleOpenBook = useCallback(
    (bookId: string, pageIndex = 0, encyclopediaId?: string) => {
      const book = getAzharBookById(bookId);
      pushTarget({
        page: 'book',
        bookId,
        bookPageIndex: pageIndex,
        encyclopediaId: encyclopediaId ?? book?.encyclopediaId ?? null,
      });
    },
    [pushTarget]
  );

  const handleOpenEpisode = useCallback(
    (episodeId: string) => {
      pushTarget({ page: 'episode', episodeId });
    },
    [pushTarget]
  );

  const handleNavigateAppPage = useCallback(
    (page: AppPage, axis?: CategoryId | 'all') => {
      if (page === 'home') {
        onReturnToHub();
        return;
      }
      if (page === 'scholar') {
        handleAskRafiqi(
          isAr
            ? 'أريد سؤالك في قسم اليقين والرد على الشبهات'
            : 'I have a question in Certainty & Answering Doubts'
        );
        return;
      }
      if (page === 'axis') {
        pushTarget({ page: 'axis', axisId: axis ?? 'all', questionId: null });
        return;
      }
      pushTarget({
        page: page as AtlasTargetPage,
        axisId: axis ?? state.axisId,
      });
    },
    [onReturnToHub, handleAskRafiqi, isAr, pushTarget, state.axisId]
  );

  const activeEncyclopedia = useMemo(
    () => (state.encyclopediaId ? getEncyclopediaById(state.encyclopediaId) ?? null : null),
    [state.encyclopediaId]
  );

  const activeBook = useMemo(
    () => (state.bookId ? getAzharBookById(state.bookId) ?? null : null),
    [state.bookId]
  );

  const activeEpisode = useMemo(
    () => (state.episodeId ? getVisualDebateById(state.episodeId) ?? null : null),
    [state.episodeId]
  );

  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const currentTitle = useMemo(() => {
    if (state.page === 'axis') {
      if (state.axisId && state.axisId !== 'all') {
        const cat = categories.find((c) => c.id === state.axisId);
        if (cat) return cat.title;
      }
      return t.navAllQuestions;
    }
    if (state.page === 'encyclopedias') return t.navEncyclopedias;
    if (state.page === 'classical') return t.encTabLibrary;
    if (state.page === 'itqan') return t.encTabItqan;
    if (state.page === 'encyclopedia' && activeEncyclopedia) {
      return activeEncyclopedia.titleByLang[atlasLang] ?? activeEncyclopedia.titleByLang.ar;
    }
    if (state.page === 'book' && activeBook) {
      return activeBook.titleByLang[atlasLang] ?? activeBook.titleByLang.ar;
    }
    if (state.page === 'academy') return t.navAcademy;
    if (state.page === 'episode' && activeEpisode) {
      return activeEpisode.titleByLang[atlasLang] ?? activeEpisode.titleByLang.ar;
    }
    if (state.page === 'immunity') {
      return state.immunityTab === 'dialogue'
        ? isAr
          ? 'دليل الحوار الهادئ وقواعد الرد بالحكمة'
          : t.dialogueTabLabel
        : t.navImmunity;
    }
    if (state.page === 'bookmarks') return t.navBookmarks;
    if (state.page === 'methodology') return t.navMethodology;
    return t.branchTitle;
  }, [state, categories, t, activeEncyclopedia, activeBook, activeEpisode, atlasLang, isAr]);

  return (
    <div dir={dir} className="space-y-4">
      {/* Unified Al-Zahid Emerald Breadcrumb & Standalone Return Bar (No Mixed Cross-Section Tabs) */}
      <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-emerald-950 dark:text-emerald-100 break-words leading-snug">
            {currentTitle}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {historyStack.length > 0 && (
            <button
              type="button"
              onClick={handleStepBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-700/35 bg-[var(--bg-surface)] text-xs font-bold text-emerald-900 dark:text-emerald-200 hover:border-emerald-600 cursor-pointer transition-colors"
            >
              <BackArrow className="w-3.5 h-3.5" />
              <span>{t.navBack}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReturnToHub}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-700/35 bg-[var(--bg-surface)] text-xs font-bold text-emerald-900 dark:text-emerald-200 hover:border-emerald-600 cursor-pointer transition-colors"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>
              {returnLabel || (isAr ? 'عودة لبوابة اليقين والبراهين' : 'Back to Yaqeen Hub')}
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              handleAskRafiqi(
                isAr
                  ? `لدي سؤال في: ${currentTitle}`
                  : `I have a question about: ${currentTitle}`
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold hover:opacity-95 cursor-pointer transition-opacity"
          >
            <MessageCircleHeart className="w-3.5 h-3.5" />
            <span>{isAr ? 'اسأل رفيقي' : t.navScholar}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{isAr ? 'الرئيسية' : 'Home'}</span>
          </button>
        </div>
      </div>

      {/* Main Atlas Content Frame */}
      <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-xs">
        {loadingQuestions && (state.page === 'axis' || state.page === 'bookmarks') ? (
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-center">
            <Loader2 className="w-7 h-7 animate-spin text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]" />
            <p className="text-sm font-medium text-[var(--text-secondary)]">
              {isAr ? 'جارٍ تحميل الأسئلة والأدلة الموثّقة...' : 'Loading verified Q&As and proofs...'}
            </p>
          </div>
        ) : state.page === 'axis' ? (
          <AxisView
            t={t}
            lang={atlasLang}
            dir={dir}
            categories={categories}
            questions={questions}
            selectedAxis={state.axisId ?? 'all'}
            bookmarks={bookmarks}
            focusedQuestionId={state.questionId ?? null}
            onSelectAxis={handleSelectAxis}
            onToggleBookmark={handleToggleBookmark}
            onOpenBook={handleOpenBook}
            onAskRafeeqy={handleAskRafiqi}
          />
        ) : state.page === 'encyclopedias' ? (
          <EncyclopediasView
            mode="shelf"
            t={t}
            lang={atlasLang}
            dir={dir}
            onOpenEncyclopedia={handleOpenEncyclopedia}
            onOpenBookPage={handleOpenBook}
            onNavigatePage={handleNavigateAppPage}
            onAskRafeeqy={handleAskRafiqi}
          />
        ) : state.page === 'classical' ? (
          <EncyclopediasView
            mode="classical"
            t={t}
            lang={atlasLang}
            dir={dir}
            onOpenEncyclopedia={handleOpenEncyclopedia}
            onOpenBookPage={handleOpenBook}
            onNavigatePage={handleNavigateAppPage}
            onAskRafeeqy={handleAskRafiqi}
          />
        ) : state.page === 'itqan' ? (
          <EncyclopediasView
            mode="itqan"
            t={t}
            lang={atlasLang}
            dir={dir}
            onOpenEncyclopedia={handleOpenEncyclopedia}
            onOpenBookPage={handleOpenBook}
            onNavigatePage={handleNavigateAppPage}
            onAskRafeeqy={handleAskRafiqi}
          />
        ) : state.page === 'encyclopedia' && activeEncyclopedia ? (
          <EncyclopediaDetailView
            encyclopedia={activeEncyclopedia}
            t={t}
            lang={atlasLang}
            dir={dir}
            onOpenVolume={(encId, bookId, startIdx = 0) =>
              handleOpenBook(bookId, startIdx, encId)
            }
          />
        ) : state.page === 'book' && activeBook ? (
          <BookReaderView
            book={activeBook}
            parentEncyclopedia={activeEncyclopedia}
            initialPageIndex={state.bookPageIndex ?? 0}
            onPageIndexChange={(pgIdx) =>
              setState((prev) => ({ ...prev, bookPageIndex: pgIdx }))
            }
            onOpenEncyclopedia={handleOpenEncyclopedia}
            onSwitchVolume={(bookId, pgIdx = 0) =>
              handleOpenBook(bookId, pgIdx, activeEncyclopedia?.id)
            }
            t={t}
            lang={atlasLang}
            dir={dir}
            onAskRafeeqy={handleAskRafiqi}
          />
        ) : state.page === 'academy' ? (
          <AcademyHubView
            t={t}
            lang={atlasLang}
            dir={dir}
            onOpenEpisode={handleOpenEpisode}
          />
        ) : state.page === 'episode' && activeEpisode ? (
          <EpisodeDetailView
            episode={activeEpisode}
            t={t}
            lang={atlasLang}
            dir={dir}
            onSwitchEpisode={handleOpenEpisode}
            onReturnToHub={() => pushTarget({ page: 'academy' })}
            onOpenQuestion={handleOpenQuestion}
            onOpenBook={handleOpenBook}
            onAskRafeeqy={handleAskRafiqi}
          />
        ) : state.page === 'immunity' ? (
          <ImmunityHubView
            key={state.immunityTab ?? 'dialogue'}
            t={t}
            lang={atlasLang}
            dir={dir}
            initialTab={state.immunityTab ?? 'dialogue'}
            lockedTab={state.immunityTab === 'dialogue' ? 'dialogue' : undefined}
            onSelectAxis={handleSelectAxis}
            onOpenQuestion={handleOpenQuestion}
            onOpenBook={handleOpenBook}
            onAskRafeeqy={handleAskRafiqi}
          />
        ) : state.page === 'bookmarks' ? (
          <BookmarksView
            t={t}
            lang={atlasLang}
            dir={dir}
            categories={categories}
            questions={questions}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onExploreAll={(axis = 'all') => handleSelectAxis(axis)}
            onAskRafeeqy={handleAskRafiqi}
          />
        ) : state.page === 'methodology' ? (
          <MethodologyView
            t={t}
            lang={atlasLang}
            dir={dir}
            onNavigate={handleNavigateAppPage}
            onSelectAxis={handleSelectAxis}
            onOpenQuestion={handleOpenQuestion}
            onOpenEncyclopedia={handleOpenEncyclopedia}
            onOpenBook={handleOpenBook}
            onAskRafeeqy={handleAskRafiqi}
          />
        ) : (
          <EncyclopediasView
            mode="shelf"
            t={t}
            lang={atlasLang}
            dir={dir}
            onOpenEncyclopedia={handleOpenEncyclopedia}
            onOpenBookPage={handleOpenBook}
            onNavigatePage={handleNavigateAppPage}
            onAskRafeeqy={handleAskRafiqi}
          />
        )}
      </div>
    </div>
  );
};
