import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Feather,
  Palette,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NEW_FEATURES_LOCALES } from '../../i18n/newFeaturesLocales';
import {
  QURAN_THEMATIC_TREE,
  type QuranThemeNode,
  type ThematicVerseItem,
} from '../../data/quranThematicTree';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';
import {
  addTadabburEntry,
  JOURNAL_TAGS,
  type JournalTag,
} from '../../lib/tadabburJournalService';

interface QuranThematicTreeProps {
  onJumpToMushaf: (surah: number, ayah: number) => void;
}

export const QuranThematicTree: React.FC<QuranThematicTreeProps> = ({
  onJumpToMushaf,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const [query, setQuery] = useState('');
  const [selectedThemeId, setSelectedThemeId] = useState<string>(QURAN_THEMATIC_TREE[0].id);

  // Quick journal reflection modal state for a verse
  const [noteVerse, setNoteVerse] = useState<ThematicVerseItem | null>(null);
  const [noteText, setNoteText] = useState('');
  const [noteTag, setNoteTag] = useState<JournalTag>('tadabbur');
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const totalVerses = useMemo(
    () => QURAN_THEMATIC_TREE.reduce((acc, node) => acc + node.verses.length, 0),
    []
  );

  const filteredThemes = useMemo(() => {
    const clean = query.trim();
    if (!clean) return QURAN_THEMATIC_TREE;
    const normQ = normalizeArabicText(clean);
    const lowQ = clean.toLowerCase();

    return QURAN_THEMATIC_TREE.map((theme) => {
      const themeMatches =
        normalizeArabicText(`${theme.titleAr} ${theme.subtitleAr} ${theme.keywords.join(' ')}`).includes(
          normQ
        ) ||
        `${theme.titleEn} ${theme.subtitleEn} ${theme.keywords.join(' ')}`.toLowerCase().includes(lowQ);

      if (themeMatches) return theme;

      const matchingVerses = theme.verses.filter(
        (v) =>
          normalizeArabicText(`${v.textAr} ${v.surahNameAr} ${v.reflectionAr}`).includes(normQ) ||
          `${v.meaningEn} ${v.surahNameEn} ${v.reflectionEn}`.toLowerCase().includes(lowQ)
      );
      return { ...theme, verses: matchingVerses };
    }).filter((t) => t.verses.length > 0);
  }, [query]);

  const activeTheme: QuranThemeNode | undefined = useMemo(() => {
    return (
      filteredThemes.find((t) => t.id === selectedThemeId) ||
      filteredThemes[0]
    );
  }, [filteredThemes, selectedThemeId]);

  const handleSaveNote = () => {
    if (!noteVerse || !noteText.trim()) return;
    addTadabburEntry({
      kind: 'quran',
      anchorKey: `quran:${noteVerse.surah}:${noteVerse.ayah}`,
      referenceAr: `سورة ${noteVerse.surahNameAr} · آية ${noteVerse.ayah}`,
      referenceEn: `Surah ${noteVerse.surahNameEn} · Ayah ${noteVerse.ayah}`,
      excerpt: noteVerse.textAr,
      surah: noteVerse.surah,
      ayah: noteVerse.ayah,
      note: noteText,
      tag: noteTag,
    });
    const refLabel = isAr
      ? `سورة ${noteVerse.surahNameAr} (${noteVerse.ayah})`
      : `Surah ${noteVerse.surahNameEn} (${noteVerse.ayah})`;
    setNoteVerse(null);
    setNoteText('');
    setSavedFeedback(refLabel);
    window.setTimeout(() => setSavedFeedback(null), 2600);
  };

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
      {/* Header Bar */}
      <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-5 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[var(--zahed-gold)] tabular-nums">
            {isAr
              ? `${QURAN_THEMATIC_TREE.length} محوراً قرآنياً · ${totalVerses} آية منتقاة ومفهرسة`
              : `${QURAN_THEMATIC_TREE.length} Core Quranic Themes · ${totalVerses} Curated Verses`}
          </div>
          <h2 className="font-editorial text-lg sm:text-xl font-bold">
            {nf.thematicTitle}
          </h2>
          <p className="text-xs text-[var(--zahed-ivory)]/80">
            {isAr
              ? 'اختر الموضوع الذي يلامس قلبك أو ابحث بالكلمة للوصول الفوري إلى الآية وتفسيرها وتلاوتها في المصحف.'
              : 'Browse verses by life and spiritual theme or search any keyword to jump directly to the Mushaf and Tafsir.'}
          </p>
        </div>

        <div className="relative w-full sm:w-64 shrink-0">
          <Search
            className="w-4 h-4 text-white/60 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? 'ابحث: الصبر، الرزق، السكينة...' : 'Search: patience, peace, rizq...'}
            className="w-full min-h-[40px] ps-9 pe-3 py-1.5 rounded-xl border border-white/20 bg-white/10 text-xs sm:text-sm text-white placeholder:text-white/60"
          />
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {savedFeedback && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center justify-between gap-2">
            <span>
              {isAr
                ? `تم حفظ خاطرتك على ${savedFeedback} في دفتر التدبّر.`
                : `Saved your reflection on ${savedFeedback} to your Tadabbur Journal.`}
            </span>
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'my-library' })}
              className="underline cursor-pointer"
            >
              {isAr ? 'افتح دفتري' : 'Open Journal'}
            </button>
          </div>
        )}

        {filteredThemes.length === 0 ? (
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center space-y-2">
            <p className="text-sm text-[var(--text-secondary)]">
              {isAr ? 'لا توجد موضوعات أو آيات مطابقة لبحثك.' : 'No themes or verses match your search.'}
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold cursor-pointer"
            >
              {isAr ? 'عرض جميع الموضوعات' : 'Show All Themes'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Theme Tree Selector */}
            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {filteredThemes.map((theme, idx) => {
                const active = activeTheme?.id === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedThemeId(theme.id)}
                    className={`w-full text-start px-4 py-3 rounded-xl border transition-colors cursor-pointer space-y-0.5 ${
                      active
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial text-sm font-bold leading-snug">
                        {idx + 1}. {isAr ? theme.titleAr : theme.titleEn}
                      </span>
                      <span
                        className={`text-[11px] font-semibold tabular-nums shrink-0 ${
                          active ? 'opacity-85' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {theme.verses.length}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] break-words leading-snug ${
                        active ? 'opacity-85' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {isAr ? theme.subtitleAr : theme.subtitleEn}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Theme Verses */}
            {activeTheme && (
              <div className="lg:col-span-8 space-y-4">
                <div className="pb-3 border-b border-[var(--border-hairline)] space-y-1">
                  <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                    {isAr ? activeTheme.titleAr : activeTheme.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    {isAr ? activeTheme.subtitleAr : activeTheme.subtitleEn}
                  </p>
                </div>

                <div className="space-y-3.5">
                  {activeTheme.verses.map((v, vIdx) => (
                    <article
                      key={`${v.surah}:${v.ayah}:${vIdx}`}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--accent-secondary)] font-semibold">
                        <span className="tabular-nums">
                          {isAr
                            ? `سورة ${v.surahNameAr} · الآية ${v.ayah}`
                            : `Surah ${v.surahNameEn} · Ayah ${v.ayah}`}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setNoteVerse(v);
                              setNoteText('');
                            }}
                            className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Feather className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                            <span>{isAr ? 'خاطرة' : 'Reflect'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              queueStudioCardAndNavigate(
                                {
                                  kicker: isAr ? 'من كتاب الله الكريم' : 'From the Holy Quran',
                                  mainText: isAr ? v.textAr : `${v.textAr}\n\n${v.meaningEn}`,
                                  source: isAr
                                    ? `سورة ${v.surahNameAr} — الآية ${v.ayah}`
                                    : `Surah ${v.surahNameEn} — Verse ${v.ayah}`,
                                  isQuranText: isAr,
                                },
                                navigate
                              )
                            }
                            aria-label={isAr ? 'صمّم كبطاقة' : 'Design Card'}
                            className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center cursor-pointer"
                          >
                            <Palette className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p
                        dir="rtl"
                        className="font-quran text-xl sm:text-2xl text-[var(--text-primary)] leading-loose"
                      >
                        ﴿{v.textAr}﴾
                      </p>

                      {!isAr && (
                        <p className="text-sm text-[var(--text-secondary)] italic leading-relaxed">
                          “{v.meaningEn}”
                        </p>
                      )}

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pt-2 border-t border-[var(--border-hairline)]">
                        <strong className="text-[var(--text-primary)]">
                          {isAr ? 'وقفة تدبّر: ' : 'Reflection: '}
                        </strong>
                        {isAr ? v.reflectionAr : v.reflectionEn}
                      </p>

                      <div className="pt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => onJumpToMushaf(v.surah, v.ayah)}
                          className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 shrink-0" />
                          <span>{isAr ? 'افتح الآية في المصحف والتفسير' : 'Open in Mushaf & Tafsir'}</span>
                          <DirArrow className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Inline Modal for Quick Reflection on Selected Verse */}
      {noteVerse && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-hidden"
          onClick={() => setNoteVerse(null)}
        >
          <div
            className="w-full max-w-lg max-h-[90dvh] flex flex-col rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 flex items-center justify-between gap-2 px-5 pt-4 pb-3 border-b border-[var(--border-hairline)]">
              <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                {isAr
                  ? `خاطرة تدبّر · سورة ${noteVerse.surahNameAr} (${noteVerse.ayah})`
                  : `Reflection · Surah ${noteVerse.surahNameEn} (${noteVerse.ayah})`}
              </div>
              <button
                type="button"
                onClick={() => setNoteVerse(null)}
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-4">
              <p dir="rtl" className="font-quran text-base text-[var(--text-secondary)] break-words leading-snug">
                ﴿{noteVerse.textAr}﴾
              </p>
              <div className="flex flex-wrap gap-1.5">
                {JOURNAL_TAGS.map((tg) => (
                  <button
                    key={tg.id}
                    type="button"
                    onClick={() => setNoteTag(tg.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                      noteTag === tg.id
                        ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                        : 'border border-[var(--border-hairline)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? tg.ar : tg.en}
                  </button>
                ))}
              </div>
              <textarea
                rows={4}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder={isAr ? 'اكتب ما فتح الله به على قلبك من تدبّر أو دعاء...' : 'Write your reflection, prayer, or personal takeaway...'}
                className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)]"
                autoFocus
              />
            </div>
            <div className="shrink-0 flex justify-end gap-2 px-5 py-3 border-t border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => setNoteVerse(null)}
                className="min-h-[38px] px-4 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-bold text-[var(--text-secondary)] cursor-pointer"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleSaveNote}
                disabled={!noteText.trim()}
                className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {isAr ? 'حفظ في دفتري' : 'Save Reflection'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
