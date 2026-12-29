import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Copy,
  Download,
  Heart,
  Home,
  Palette,
  Quote,
  Search,
  Share2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  getDailyWisdomSaying,
  getWisdomChapterById,
  WISDOM_CHAPTERS,
  WISDOM_SAYINGS,
  WISDOM_SPEAKER_GROUPS,
  WISDOM_UI_9,
  type WisdomChapterId,
  type WisdomSaying,
  type WisdomSpeakerGroupId,
} from '../../data/wisdomSayingsData';
import { formatDigits } from '../../lib/arabicDigits';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { recordReadingProgress } from '../../lib/readingProgressService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  downloadWisdomCardPng,
  formatWisdomShareText,
  shareWisdomCard,
  type WisdomCardTheme,
} from '../../lib/wisdomCardExporter';
import { SpeakArabicButton } from '../common/SpeakArabicButton';

const FAVORITES_KEY = 'zahed_wisdom_favorites_v1';

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveFavorites(ids: string[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

interface WisdomSayingsWorkspaceProps {
  initialChapterId?: string;
  initialQuoteId?: string;
  onBackToTazkiyah: () => void;
}

export const WisdomSayingsWorkspace: React.FC<WisdomSayingsWorkspaceProps> = ({
  initialChapterId,
  initialQuoteId,
  onBackToTazkiyah,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = WISDOM_UI_9[locale] || WISDOM_UI_9.en;

  const DirArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [selectedChapter, setSelectedChapter] = useState<WisdomChapterId | 'all'>(() => {
    if (initialChapterId && WISDOM_CHAPTERS.some((c) => c.id === initialChapterId)) {
      return initialChapterId as WisdomChapterId;
    }
    if (initialQuoteId) {
      const found = WISDOM_SAYINGS.find((s) => s.id === initialQuoteId);
      if (found) return found.chapterId;
    }
    return 'all';
  });

  const [speakerFilter, setSpeakerFilter] = useState<WisdomSpeakerGroupId | 'all' | 'favorites'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [cardTheme, setCardTheme] = useState<WisdomCardTheme>('emerald-night');
  const [highlightedId, setHighlightedId] = useState<string | null>(initialQuoteId || null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);
  const [busyCardId, setBusyCardId] = useState<string | null>(null);

  const topRef = useRef<HTMLDivElement | null>(null);

  const dailyWisdom = useMemo(() => getDailyWisdomSaying(), []);

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    window.setTimeout(() => {
      setFeedbackToast((cur) => (cur === msg ? null : cur));
    }, 2800);
  };

  // Handle deep-links from Rafiqi, Search, or Home
  useEffect(() => {
    if (initialQuoteId) {
      const found = WISDOM_SAYINGS.find((s) => s.id === initialQuoteId);
      if (found) {
        setSelectedChapter(found.chapterId);
        setSpeakerFilter('all');
        setSearchQuery('');
        setHighlightedId(found.id);
        window.setTimeout(() => {
          const el = document.getElementById(`wisdom-card-${found.id}`);
          el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 160);
        return;
      }
    }
    if (initialChapterId && WISDOM_CHAPTERS.some((c) => c.id === initialChapterId)) {
      setSelectedChapter(initialChapterId as WisdomChapterId);
      setSpeakerFilter('all');
      setSearchQuery('');
    }
  }, [initialChapterId, initialQuoteId]);

  const selectChapter = (chapterId: WisdomChapterId | 'all') => {
    setSelectedChapter(chapterId);
    setHighlightedId(null);
    if (chapterId !== 'all') {
      const ch = getWisdomChapterById(chapterId);
      recordReadingProgress({
        sectionId: 'tazkiyah',
        titleAr: `حِكَم وأقوال مأثورة: ${ch.title.ar}`,
        titleEn: `Wisdom & Sayings: ${ch.title.en}`,
        subtitleAr: 'موسوعة التزكية والأخلاق',
        subtitleEn: 'Tazkiyah & Character Encyclopedia',
        routePath: `/encyclopedia/tazkiyah?branch=wisdom-sayings:${ch.id}`,
        itemId: `wisdom-sayings:${ch.id}`,
      });
    }
    requestAnimationFrame(() => {
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [id, ...prev];
      saveFavorites(next);
      return next;
    });
  };

  const handleSaveCard = async (saying: WisdomSaying) => {
    setBusyCardId(saying.id);
    const ok = await downloadWisdomCardPng(saying, cardTheme, isAr);
    setBusyCardId(null);
    if (ok) {
      showToast(
        isAr ? 'تم حفظ بطاقة الحكمة على جهازك بجودة عالية ✓' : 'HD Wisdom Card saved to your device ✓'
      );
    }
  };

  const handleShareCard = async (saying: WisdomSaying) => {
    setBusyCardId(saying.id);
    const result = await shareWisdomCard(saying, cardTheme, isAr);
    setBusyCardId(null);
    if (result === 'shared') {
      showToast(isAr ? 'تمت المشاركة بنجاح ✓' : 'Shared successfully ✓');
    } else if (result === 'copied') {
      showToast(
        isAr ? 'تم نسخ نص الحكمة للمشاركة الفورية ✓' : 'Wisdom text copied for quick sharing ✓'
      );
    }
  };

  const handleCopySaying = async (saying: WisdomSaying) => {
    try {
      await navigator.clipboard.writeText(formatWisdomShareText(saying, isAr));
      setCopiedId(saying.id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === saying.id ? null : cur));
      }, 2200);
    } catch {
      // ignore clipboard error
    }
  };

  const handleOpenInStudio = (saying: WisdomSaying) => {
    const chapter = getWisdomChapterById(saying.chapterId);
    queueStudioCardAndNavigate(
      {
        kicker: isAr
          ? `حِكَم وأقوال مأثورة · ${chapter.title.ar}`
          : `Wisdom & Sayings · ${chapter.title.en}`,
        mainText: isAr ? saying.textAr : saying.textEn,
        source: isAr
          ? `${saying.authorAr} · ${saying.sourceAr}`
          : `${saying.authorEn} · ${saying.sourceEn}`,
        isQuranText: false,
        lockedContent: false,
      },
      navigate
    );
  };

  const filteredSayings = useMemo(() => {
    const q = normalizeArabicText(searchQuery.trim()).toLowerCase();
    return WISDOM_SAYINGS.filter((s) => {
      if (selectedChapter !== 'all' && s.chapterId !== selectedChapter) return false;
      if (speakerFilter === 'favorites') {
        if (!favorites.includes(s.id)) return false;
      } else if (speakerFilter !== 'all' && s.authorGroup !== speakerFilter) {
        return false;
      }
      if (!q) return true;
      const ch = getWisdomChapterById(s.chapterId);
      const hay = normalizeArabicText(
        `${s.textAr} ${s.textEn} ${s.authorAr} ${s.authorEn} ${s.sourceAr} ${s.sourceEn} ${s.reflectionAr} ${s.reflectionEn} ${ch.title.ar} ${ch.title.en} ${s.keywords.join(' ')}`
      ).toLowerCase();
      return hay.includes(q);
    });
  }, [selectedChapter, speakerFilter, searchQuery, favorites]);

  const activeChapterMeta =
    selectedChapter === 'all' ? null : getWisdomChapterById(selectedChapter);
  const currentChapterIdx = activeChapterMeta
    ? WISDOM_CHAPTERS.findIndex((c) => c.id === activeChapterMeta.id)
    : -1;
  const prevChapter =
    currentChapterIdx > 0 ? WISDOM_CHAPTERS[currentChapterIdx - 1] : null;
  const nextChapter =
    currentChapterIdx >= 0 && currentChapterIdx < WISDOM_CHAPTERS.length - 1
      ? WISDOM_CHAPTERS[currentChapterIdx + 1]
      : null;

  const isInChapterReader = selectedChapter !== 'all';

  return (
    <div ref={topRef} className="space-y-6">
      {/* Compact Navigation Bar matching Al-Zahid Tazkiyah Workspaces */}
      <div className="rounded-2xl border border-emerald-700/35 bg-emerald-900/10 dark:bg-emerald-900/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Quote className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-emerald-950 dark:text-emerald-100 break-words leading-snug">
            {activeChapterMeta
              ? `${ui.heading} — ${activeChapterMeta.title[locale] || activeChapterMeta.title.ar}`
              : ui.heading}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isInChapterReader && (
            <button
              type="button"
              onClick={() => selectChapter('all')}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-700/35 bg-[var(--bg-surface)] text-xs font-bold text-emerald-900 dark:text-emerald-200 hover:border-[var(--zahed-gold)] cursor-pointer transition-colors"
            >
              <BackArrow className="w-3.5 h-3.5" />
              <span>{ui.backToChapters}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onBackToTazkiyah}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-700/35 bg-[var(--bg-surface)] text-xs font-bold text-emerald-900 dark:text-emerald-200 hover:border-emerald-600 cursor-pointer transition-colors"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{ui.backToTazkiyah}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'home' })}
            className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{ui.homeLabel}</span>
          </button>
        </div>
      </div>

      {/* Toast Notification (inline, calm, no browser alerts) */}
      {feedbackToast && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-600/45 bg-emerald-950/90 text-emerald-100 px-4 py-3 text-xs sm:text-sm font-bold flex items-center justify-between gap-3"
        >
          <span>{feedbackToast}</span>
          <button
            type="button"
            onClick={() => setFeedbackToast(null)}
            className="p-1 text-emerald-200 hover:text-white cursor-pointer"
            aria-label={isAr ? 'إغلاق' : 'Close'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Editorial Header + Daily Wisdom Spotlight (shown on Overview) */}
      {!isInChapterReader && (
        <section className="rounded-3xl border border-[var(--zahed-gold)]/40 bg-[var(--zahed-petrol)] text-white p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-bold text-[var(--zahed-gold-soft)]">
                {ui.dailyTitle} · {getWisdomChapterById(dailyWisdom.chapterId).title[locale] || getWisdomChapterById(dailyWisdom.chapterId).title.ar}
              </div>
              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-snug">
                {ui.heading}
              </h1>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                {ui.subheading}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCardTheme('emerald-night')}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  cardTheme === 'emerald-night'
                    ? 'bg-[var(--zahed-gold)] text-[#0E2422] border-[var(--zahed-gold)]'
                    : 'bg-white/10 text-white/85 border-white/20 hover:bg-white/15'
                }`}
              >
                {ui.themeNight}
              </button>
              <button
                type="button"
                onClick={() => setCardTheme('manuscript-gold')}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  cardTheme === 'manuscript-gold'
                    ? 'bg-[var(--zahed-gold)] text-[#0E2422] border-[var(--zahed-gold)]'
                    : 'bg-white/10 text-white/85 border-white/20 hover:bg-white/15'
                }`}
              >
                {ui.themeGold}
              </button>
            </div>
          </div>

          {/* Daily Wisdom Quote Block */}
          <div className="pt-4 border-t border-white/15 space-y-3">
            <blockquote
              dir={isAr ? 'rtl' : 'ltr'}
              className="font-editorial text-xl sm:text-2xl md:text-[26px] font-bold text-[#FAF6EC] leading-relaxed"
            >
              «{isAr ? dailyWisdom.textAr : dailyWisdom.textEn}»
            </blockquote>

            <div className="text-xs sm:text-sm text-[var(--zahed-gold-soft)] font-semibold">
              — {isAr ? dailyWisdom.authorAr : dailyWisdom.authorEn}{' '}
              <span className="text-white/65 font-normal">
                ({isAr ? dailyWisdom.sourceAr : dailyWisdom.sourceEn})
              </span>
            </div>

            <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-3xl">
              <strong className="text-[var(--zahed-gold-soft)]">{ui.reflectionLabel} </strong>
              {isAr ? dailyWisdom.reflectionAr : dailyWisdom.reflectionEn}
            </p>

            {/* Daily Wisdom Action Row */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <SpeakArabicButton
                id={`wisdom-daily-${dailyWisdom.id}`}
                textAr={`${dailyWisdom.textAr} . ${dailyWisdom.authorAr} . ${dailyWisdom.reflectionAr}`}
                voiceStyle="scholar"
                speechLang={isAr ? 'ar' : locale}
                compact
              />

              <button
                type="button"
                onClick={() => toggleFavorite(dailyWisdom.id)}
                className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  favorites.includes(dailyWisdom.id)
                    ? 'bg-rose-500/20 border-rose-300/60 text-rose-100'
                    : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 ${favorites.includes(dailyWisdom.id) ? 'fill-current' : ''}`}
                />
                <span>
                  {favorites.includes(dailyWisdom.id) ? ui.favoriteSaved : ui.favoriteAdd}
                </span>
              </button>

              <button
                type="button"
                disabled={busyCardId === dailyWisdom.id}
                onClick={() => handleSaveCard(dailyWisdom)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[var(--zahed-gold)] text-[#0E2422] text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer transition-opacity"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{ui.saveCardBtn}</span>
              </button>

              <button
                type="button"
                disabled={busyCardId === dailyWisdom.id}
                onClick={() => handleShareCard(dailyWisdom)}
                className="min-h-[40px] px-3 py-2 rounded-xl bg-white/10 border border-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-white/20 cursor-pointer transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{ui.shareBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenInStudio(dailyWisdom)}
                className="min-h-[40px] px-3 py-2 rounded-xl bg-white/10 border border-[var(--zahed-gold)]/55 text-[var(--zahed-gold-soft)] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-white/15 cursor-pointer transition-colors"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>{ui.studioBtn}</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Chapter Reader Banner (when a specific chapter is opened) */}
      {activeChapterMeta && (
        <section className="rounded-3xl border border-[var(--zahed-gold)]/40 bg-[var(--zahed-petrol)] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-[var(--zahed-gold-soft)]">
              {isAr
                ? `الباب ${formatDigits(activeChapterMeta.order, true)}`
                : `Chapter ${activeChapterMeta.order}`}
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-snug">
              {activeChapterMeta.title[locale] || activeChapterMeta.title.ar}
            </h1>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-2xl">
              {isAr ? activeChapterMeta.subtitleAr : activeChapterMeta.subtitleEn}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCardTheme('emerald-night')}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                cardTheme === 'emerald-night'
                  ? 'bg-[var(--zahed-gold)] text-[#0E2422] border-[var(--zahed-gold)]'
                  : 'bg-white/10 text-white/85 border-white/20 hover:bg-white/15'
              }`}
            >
              {ui.themeNight}
            </button>
            <button
              type="button"
              onClick={() => setCardTheme('manuscript-gold')}
              className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                cardTheme === 'manuscript-gold'
                  ? 'bg-[var(--zahed-gold)] text-[#0E2422] border-[var(--zahed-gold)]'
                  : 'bg-white/10 text-white/85 border-white/20 hover:bg-white/15'
              }`}
            >
              {ui.themeGold}
            </button>
          </div>
        </section>
      )}

      {/* Thematic Chapters Grid (shown on Overview when not searching) */}
      {!isInChapterReader && !searchQuery.trim() && speakerFilter === 'all' && (
        <section className="space-y-3">
          <h2 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {ui.chaptersHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {WISDOM_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => selectChapter(ch.id)}
                className="group text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] p-4 flex flex-col justify-between gap-3 cursor-pointer transition-colors"
              >
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    {formatDigits(ch.order, isAr)}
                  </div>
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors leading-snug">
                    {ch.title[locale] || ch.title.ar}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                    {isAr ? ch.subtitleAr : ch.subtitleEn}
                  </p>
                </div>

                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--accent-secondary)]">
                  <span>{ui.openChapter}</span>
                  <DirArrow className="w-3.5 h-3.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Search & Speaker Group Filter Controls */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-3.5">
        <div className="relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full min-h-[44px] ps-10 pe-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--zahed-gold)]"
          />
        </div>

        {/* Interactive Speaker Group Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {WISDOM_SPEAKER_GROUPS.map((grp) => {
            const active = speakerFilter === grp.id;
            const favCount = grp.id === 'favorites' ? favorites.length : null;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => setSpeakerFilter(grp.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] dark:border-[var(--zahed-gold)]'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--zahed-gold)]'
                }`}
              >
                {grp.id === 'favorites' && <Bookmark className="w-3.5 h-3.5" />}
                <span>{grp.label[locale] || grp.label.ar}</span>
                {favCount !== null && favCount > 0 && (
                  <span className="opacity-80">({formatDigits(favCount, isAr)})</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Sayings Reading Feed */}
      <section className="space-y-4">
        {(selectedChapter !== 'all' || speakerFilter !== 'all' || searchQuery.trim()) && (
          <div className="flex items-center justify-end px-1">
            <button
              type="button"
              onClick={() => {
                setSelectedChapter('all');
                setSpeakerFilter('all');
                setSearchQuery('');
              }}
              className="text-xs font-bold text-[var(--accent-secondary)] hover:underline cursor-pointer"
            >
              {ui.allChaptersBtn}
            </button>
          </div>
        )}

        {filteredSayings.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
            {speakerFilter === 'favorites' ? ui.emptyFavorites : ui.emptySearch}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredSayings.map((saying) => {
              const ch = getWisdomChapterById(saying.chapterId);
              const isFav = favorites.includes(saying.id);
              const isHighlighted = highlightedId === saying.id;

              return (
                <article
                  key={saying.id}
                  id={`wisdom-card-${saying.id}`}
                  className={`rounded-2xl border p-5 sm:p-6 space-y-4 transition-colors ${
                    isHighlighted
                      ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/10'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)]/60'
                  }`}
                >
                  {/* Top Meta Line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <button
                      type="button"
                      onClick={() => selectChapter(saying.chapterId)}
                      className="inline-flex items-center gap-1.5 font-bold text-[var(--accent-secondary)] hover:underline cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{ch.title[locale] || ch.title.ar}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(saying.id)}
                      className={`min-h-[36px] px-2.5 py-1 rounded-lg border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        isFav
                          ? 'border-rose-500/50 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-rose-400'
                      }`}
                      aria-label={isFav ? ui.favoriteSaved : ui.favoriteAdd}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                      <span>{isFav ? ui.favoriteSaved : ui.favoriteAdd}</span>
                    </button>
                  </div>

                  {/* Main Saying Quote */}
                  <blockquote
                    dir={isAr ? 'rtl' : 'ltr'}
                    className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-relaxed"
                  >
                    «{isAr ? saying.textAr : saying.textEn}»
                  </blockquote>

                  {/* Secondary Arabic text when browsing in non-Arabic locale */}
                  {!isAr && (
                    <p
                      dir="rtl"
                      className="font-editorial text-base text-[var(--text-secondary)] leading-relaxed"
                    >
                      «{saying.textAr}»
                    </p>
                  )}

                  {/* Author & Source */}
                  <div className="text-xs sm:text-sm font-bold text-[var(--accent-secondary)]">
                    — {isAr ? saying.authorAr : saying.authorEn}
                    <span className="text-[var(--text-muted)] font-normal">
                      {' '}
                      · {isAr ? saying.sourceAr : saying.sourceEn}
                    </span>
                  </div>

                  {/* Practical Reflection */}
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    <strong className="text-[var(--text-primary)]">{ui.reflectionLabel} </strong>
                    {isAr ? saying.reflectionAr : saying.reflectionEn}
                  </p>

                  {/* Action Toolbar: Listen · Save Card · Share · Copy · Open Exact Quote in Studio */}
                  <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2">
                    <SpeakArabicButton
                      id={`wisdom-audio-${saying.id}`}
                      textAr={`${saying.textAr} . ${saying.authorAr} . ${saying.reflectionAr}`}
                      voiceStyle="scholar"
                      speechLang={isAr ? 'ar' : locale}
                      compact
                    />

                    <button
                      type="button"
                      disabled={busyCardId === saying.id}
                      onClick={() => handleSaveCard(saying)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer transition-opacity"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{ui.saveCardBtn}</span>
                    </button>

                    <button
                      type="button"
                      disabled={busyCardId === saying.id}
                      onClick={() => handleShareCard(saying)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                      <span>{ui.shareBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopySaying(saying)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      {copiedId === saying.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{ui.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{ui.copyBtn}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenInStudio(saying)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--zahed-gold)]/55 bg-[var(--zahed-gold)]/10 hover:bg-[var(--zahed-gold)]/20 text-xs font-bold text-[var(--accent-secondary)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Palette className="w-3.5 h-3.5" />
                      <span>{ui.studioBtn}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Next / Previous Chapter Navigation in Reader Mode */}
        {activeChapterMeta && (prevChapter || nextChapter) && (
          <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
            {prevChapter ? (
              <button
                type="button"
                onClick={() => selectChapter(prevChapter.id)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer"
              >
                <BackArrow className="w-4 h-4 text-[var(--accent-secondary)]" />
                <span>
                  {ui.prevChapter}: {prevChapter.title[locale] || prevChapter.title.ar}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextChapter && (
              <button
                type="button"
                onClick={() => selectChapter(nextChapter.id)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {ui.nextChapter}: {nextChapter.title[locale] || nextChapter.title.ar}
                </span>
                <DirArrow className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
