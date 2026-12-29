import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Edit3,
  Feather,
  Palette,
  Pin,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NEW_FEATURES_LOCALES } from '../../i18n/newFeaturesLocales';
import {
  addTadabburEntry,
  deleteTadabburEntry,
  JOURNAL_TAGS,
  loadTadabburEntries,
  updateTadabburEntry,
  type JournalTag,
  type JournalTargetKind,
  type TadabburEntry,
} from '../../lib/tadabburJournalService';
import { normalizeArabicText } from '../../lib/arabicSearch';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

export const TadabburJournalPanel: React.FC = () => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;
  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  const [entries, setEntries] = useState<TadabburEntry[]>(() => loadTadabburEntries());
  const [kindFilter, setKindFilter] = useState<'all' | JournalTargetKind>('all');
  const [search, setSearch] = useState('');

  // Add free reflection form
  const [showNewForm, setShowNewForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newTag, setNewTag] = useState<JournalTag>('tadabbur');

  // Edit existing reflection
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNote, setEditNote] = useState('');
  const [editTag, setEditTag] = useState<JournalTag>('tadabbur');

  useEffect(() => {
    const sync = () => setEntries(loadTadabburEntries());
    window.addEventListener('zahed:tadabbur-changed', sync);
    return () => window.removeEventListener('zahed:tadabbur-changed', sync);
  }, []);

  const filteredEntries = useMemo(() => {
    const qNorm = normalizeArabicText(search.trim());
    const qLow = search.trim().toLowerCase();

    return [...entries]
      .sort((a, b) => {
        if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
        return b.updatedAt.localeCompare(a.updatedAt);
      })
      .filter((e) => {
        if (kindFilter !== 'all' && e.kind !== kindFilter) return false;
        if (!qNorm && !qLow) return true;
        const hayAr = normalizeArabicText(`${e.referenceAr} ${e.excerpt || ''} ${e.note}`);
        const hayEn = `${e.referenceEn} ${e.excerpt || ''} ${e.note}`.toLowerCase();
        return (qNorm && hayAr.includes(qNorm)) || (qLow && hayEn.includes(qLow));
      });
  }, [entries, kindFilter, search]);

  const handleAddGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    const next = addTadabburEntry({
      kind: 'general',
      referenceAr: newTitle.trim() || 'خاطرة إيمانية وتدبّر يومي',
      referenceEn: newTitle.trim() || 'Daily Spiritual Reflection',
      note: newNote,
      tag: newTag,
    });
    setEntries(next);
    setNewTitle('');
    setNewNote('');
    setShowNewForm(false);
  };

  const handleSaveEdit = (id: string) => {
    if (!editNote.trim()) return;
    setEntries(updateTadabburEntry(id, { note: editNote, tag: editTag }));
    setEditingId(null);
  };

  const getTagLabel = (tag: JournalTag) => {
    const found = JOURNAL_TAGS.find((t) => t.id === tag);
    return found ? (isAr ? found.ar : found.en) : tag;
  };

  const getKindLabel = (kind: JournalTargetKind) => {
    if (kind === 'quran') return isAr ? 'القرآن الكريم' : 'Quran';
    if (kind === 'hadith') return isAr ? 'الحديث الشريف' : 'Hadith';
    if (kind === 'fiqh') return isAr ? 'فقه السنّة' : 'Fiqh al-Sunnah';
    return isAr ? 'خاطرة حرة' : 'Personal Note';
  };

  const handleOpenSource = (entry: TadabburEntry) => {
    if (entry.kind === 'quran') {
      navigate({ view: 'encyclopedia', slug: 'quran' });
    } else if (entry.kind === 'hadith') {
      navigate({ view: 'encyclopedia', slug: 'hadith' });
    } else if (entry.kind === 'fiqh') {
      navigate({ view: 'encyclopedia', slug: 'fiqh', branchId: 'fiqh-sunnah' });
    }
  };

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-secondary)] tabular-nums">
            <Feather className="w-4 h-4 shrink-0" />
            <span>
              {isAr
                ? `${entries.length} خاطرة محفوظة أوفلاين (تُضم تلقائياً للنسخة الاحتياطية)`
                : `${entries.length} reflections saved offline (included in single-file backup)`}
            </span>
          </div>
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {nf.journalTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {isAr
              ? 'كل ما تكتبه من خواطر على آيات القرآن والأحاديث ومسائل فقه السنّة يُجمع هنا لتعود إليه متى شئت.'
              : 'Every reflection you record on Quran verses, Hadiths, and Fiqh al-Sunnah chapters is gathered here.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNewForm((v) => !v)}
          className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>{isAr ? 'خاطرة جديدة' : 'New Reflection'}</span>
        </button>
      </div>

      {/* Add Free Reflection Form */}
      {showNewForm && (
        <form
          onSubmit={handleAddGeneral}
          className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[var(--text-primary)]">
              {isAr ? 'تدوين خاطرة أو دعاء أو فائدة يومية' : 'Record a Daily Reflection or Lesson'}
            </span>
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={isAr ? 'عنوان الخاطرة (اختياري)...' : 'Title (optional)...'}
            className="w-full min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs sm:text-sm text-[var(--text-primary)]"
          />

          <div className="flex flex-wrap gap-1.5">
            {JOURNAL_TAGS.map((tg) => (
              <button
                key={tg.id}
                type="button"
                onClick={() => setNewTag(tg.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                  newTag === tg.id
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'border border-[var(--border-hairline)] text-[var(--text-secondary)]'
                }`}
              >
                {isAr ? tg.ar : tg.en}
              </button>
            ))}
          </div>

          <textarea
            rows={3}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder={isAr ? 'اكتب خاطرتك هنا...' : 'Write your reflection here...'}
            className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs sm:text-sm text-[var(--text-primary)]"
            required
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="min-h-[36px] px-3.5 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-bold text-[var(--text-secondary)] cursor-pointer"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={!newNote.trim()}
              className="min-h-[36px] px-4 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {isAr ? 'حفظ الخاطرة' : 'Save Reflection'}
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', ar: 'الكل', en: 'All' },
              { id: 'quran', ar: 'القرآن', en: 'Quran' },
              { id: 'hadith', ar: 'الحديث', en: 'Hadith' },
              { id: 'fiqh', ar: 'فقه السنّة', en: 'Fiqh' },
              { id: 'general', ar: 'خواطر حرة', en: 'Personal' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setKindFilter(tab.id)}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                kindFilter === tab.id
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isAr ? tab.ar : tab.en}
            </button>
          ))}
        </div>

        {entries.length > 0 && (
          <div className="relative w-full sm:w-56">
            <Search
              className="w-3.5 h-3.5 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isAr ? 'ابحث في خواطرك...' : 'Search reflections...'}
              className="w-full min-h-[36px] ps-8 pe-3 py-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)]"
            />
          </div>
        )}
      </div>

      {/* Reflections List */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 text-center space-y-2">
          <p className="text-sm text-[var(--text-secondary)]">
            {entries.length === 0
              ? isAr
                ? 'دفترك جاهز! يمكنك تدوين خاطرة حرة الآن أو الضغط على زر «خاطرة» بجانب أي آية أو حديث أو مسألة في فقه السنّة.'
                : 'Your reflection journal is ready! Record a note here or tap Reflect on any Quran verse, Hadith, or Fiqh chapter.'
              : isAr
                ? 'لا توجد خواطر مطابقة للتصفية الحالية.'
                : 'No reflections match the current filter.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEntries.map((entry) => {
            const isEditing = editingId === entry.id;
            const dateStr = new Date(entry.updatedAt).toLocaleDateString(
              isAr ? 'ar-EG' : 'en-US',
              { year: 'numeric', month: 'short', day: 'numeric' }
            );
            return (
              <article
                key={entry.id}
                className={`rounded-xl border p-4 space-y-3 flex flex-col justify-between ${
                  entry.pinned
                    ? 'border-[var(--accent-gold)] bg-[var(--bg-canvas)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                        <span className="font-bold text-[var(--accent-secondary)]">
                          {getKindLabel(entry.kind)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{getTagLabel(entry.tag)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{dateStr}</span>
                      </div>
                      <h3 className="font-editorial text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                        {isAr ? entry.referenceAr : entry.referenceEn}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setEntries(updateTadabburEntry(entry.id, { pinned: !entry.pinned }))
                        }
                        aria-label={isAr ? 'تثبيت في الأعلى' : 'Pin Note'}
                        className={`p-1.5 rounded-lg cursor-pointer ${
                          entry.pinned
                            ? 'text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <Pin className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(entry.id);
                          setEditNote(entry.note);
                          setEditTag(entry.tag);
                        }}
                        aria-label={isAr ? 'تعديل' : 'Edit'}
                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEntries(deleteTadabburEntry(entry.id))}
                        aria-label={isAr ? 'حذف' : 'Delete'}
                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {entry.excerpt && (
                    <p
                      dir="rtl"
                      className="font-quran text-sm text-[var(--text-secondary)] break-words leading-snug border-b border-[var(--border-hairline)] pb-2"
                    >
                      {entry.excerpt}
                    </p>
                  )}

                  {isEditing ? (
                    <div className="space-y-2">
                      <textarea
                        rows={3}
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 text-xs sm:text-sm text-[var(--text-primary)]"
                      />
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-2.5 py-1 rounded-lg border border-[var(--border-hairline)] text-xs font-bold text-[var(--text-secondary)] cursor-pointer"
                        >
                          {isAr ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveEdit(entry.id)}
                          className="px-2.5 py-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          <span>{isAr ? 'حفظ' : 'Save'}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-wrap">
                      {entry.note}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      queueStudioCardAndNavigate(
                        {
                          kicker: isAr ? 'من دفتر التدبّر والخواطر' : 'From My Tadabbur Journal',
                          mainText: entry.note,
                          source: isAr ? entry.referenceAr : entry.referenceEn,
                          isQuranText: false,
                        },
                        navigate
                      )
                    }
                    className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-semibold cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>{isAr ? 'بطاقة في الاستوديو' : 'Studio Card'}</span>
                  </button>

                  {entry.kind !== 'general' && (
                    <button
                      type="button"
                      onClick={() => handleOpenSource(entry)}
                      className="inline-flex items-center gap-1 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                    >
                      <span>{isAr ? 'العودة للمصدر' : 'Open Source'}</span>
                      <DirArrow className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
