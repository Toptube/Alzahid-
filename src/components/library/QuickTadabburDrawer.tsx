import React, { useEffect, useState } from 'react';
import { Feather, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  addTadabburEntry,
  deleteTadabburEntry,
  getEntriesForAnchor,
  JOURNAL_TAGS,
  type JournalTag,
  type JournalTargetKind,
  type TadabburEntry,
} from '../../lib/tadabburJournalService';

interface QuickTadabburDrawerProps {
  kind: JournalTargetKind;
  anchorKey: string;
  referenceAr: string;
  referenceEn: string;
  excerpt?: string;
  surah?: number;
  ayah?: number;
  hadithCollectionId?: string;
  hadithNumber?: number;
  onClose: () => void;
}

export const QuickTadabburDrawer: React.FC<QuickTadabburDrawerProps> = ({
  kind,
  anchorKey,
  referenceAr,
  referenceEn,
  excerpt,
  surah,
  ayah,
  hadithCollectionId,
  hadithNumber,
  onClose,
}) => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [existing, setExisting] = useState<TadabburEntry[]>(() => getEntriesForAnchor(anchorKey));
  const [note, setNote] = useState('');
  const [tag, setTag] = useState<JournalTag>('tadabbur');

  useEffect(() => {
    setExisting(getEntriesForAnchor(anchorKey));
  }, [anchorKey]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    addTadabburEntry({
      kind,
      anchorKey,
      referenceAr,
      referenceEn,
      excerpt,
      surah,
      ayah,
      hadithCollectionId,
      hadithNumber,
      note,
      tag,
    });
    setNote('');
    setExisting(getEntriesForAnchor(anchorKey));
  };

  const handleDelete = (id: string) => {
    deleteTadabburEntry(id);
    setExisting(getEntriesForAnchor(anchorKey));
  };

  return (
    <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 space-y-3 text-start">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
          <Feather className="w-3.5 h-3.5 text-[var(--accent-secondary)] shrink-0" />
          <span>
            {isAr
              ? `دفتر الخواطر والتدبّر · ${referenceAr}`
              : `Reflection Journal · ${referenceEn}`}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate({ view: 'encyclopedia', slug: 'my-library' })}
            className="text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
          >
            {isAr ? 'كل خواطري' : 'All Notes'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {JOURNAL_TAGS.map((tg) => (
            <button
              key={tg.id}
              type="button"
              onClick={() => setTag(tg.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                tag === tg.id
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border border-[var(--border-hairline)] text-[var(--text-secondary)]'
              }`}
            >
              {isAr ? tg.ar : tg.en}
            </button>
          ))}
        </div>

        <textarea
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={
            isAr
              ? 'اكتب خاطرتك أو فائدة أو دعاءً استوقفتك عند هذا النص...'
              : 'Write a personal reflection, lesson, or supplication inspired by this passage...'
          }
          className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5 text-xs sm:text-sm text-[var(--text-primary)]"
        />

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!note.trim()}
            className="min-h-[34px] px-3.5 py-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            {isAr ? 'حفظ الخاطرة' : 'Save Reflection'}
          </button>
        </div>
      </form>

      {existing.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
          <div className="text-[11px] font-semibold text-[var(--text-muted)]">
            {isAr ? `خواطرك المحفوظة هنا (${existing.length}):` : `Your saved notes here (${existing.length}):`}
          </div>
          {existing.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 flex items-start justify-between gap-2"
            >
              <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-wrap">
                {item.note}
              </p>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                aria-label={isAr ? 'حذف الخاطرة' : 'Delete Note'}
                className="p-1 text-[var(--text-muted)] hover:text-rose-600 shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
