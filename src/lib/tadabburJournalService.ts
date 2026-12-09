/**
 * Al-Zahid Personal Tadabbur & Reflection Journal Service
 * -------------------------------------------------------
 * Offline-first personal reflection notebook linked to:
 *  - Noble Quran verses (Surah:Ayah)
 *  - Authentic Hadiths (Collection + Hadith #)
 *  - Fiqh al-Sunnah chapters
 *  - Free spiritual thoughts & daily lessons
 *
 * Persisted locally in localStorage under `zahed_tadabbur_journal_v1`
 * and included in the Single-File Offline Backup & Restore allowlist.
 */

export const TADABBUR_JOURNAL_STORAGE_KEY = 'zahed_tadabbur_journal_v1';

export type JournalTargetKind = 'quran' | 'hadith' | 'fiqh' | 'general';

export type JournalTag = 'tadabbur' | 'action' | 'dua' | 'gratitude' | 'benefit';

export interface TadabburEntry {
  id: string;
  kind: JournalTargetKind;
  /** Stable anchor key e.g. "quran:2:286", "hadith:bukhari:1", "fiqh:taharah-wudu", or "general:<id>" */
  anchorKey: string;
  referenceAr: string;
  referenceEn: string;
  /** Optional short excerpt of the verse / hadith / ruling */
  excerpt?: string;
  /** Optional deep-link metadata */
  surah?: number;
  ayah?: number;
  hadithCollectionId?: string;
  hadithNumber?: number;
  fiqhChapterId?: string;
  note: string;
  tag: JournalTag;
  pinned?: boolean;
  createdAt: string;
  updatedAt: string;
}

export const JOURNAL_TAGS: Array<{
  id: JournalTag;
  ar: string;
  en: string;
}> = [
  { id: 'tadabbur', ar: 'تدبّر', en: 'Reflection' },
  { id: 'action', ar: 'عمل وتطبيق', en: 'Action Step' },
  { id: 'dua', ar: 'دعاء ومناجاة', en: 'Supplication' },
  { id: 'gratitude', ar: 'شكر وحمد', en: 'Gratitude' },
  { id: 'benefit', ar: 'فائدة علمية', en: 'Scholarly Note' },
];

function makeId(): string {
  return `td_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export function loadTadabburEntries(): TadabburEntry[] {
  try {
    const raw = localStorage.getItem(TADABBUR_JOURNAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is TadabburEntry =>
        x && typeof x.id === 'string' && typeof x.note === 'string' && typeof x.anchorKey === 'string'
    );
  } catch {
    return [];
  }
}

export function saveTadabburEntries(entries: TadabburEntry[]): void {
  try {
    localStorage.setItem(TADABBUR_JOURNAL_STORAGE_KEY, JSON.stringify(entries));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:tadabbur-changed', { detail: entries }));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function addTadabburEntry(params: {
  kind: JournalTargetKind;
  anchorKey?: string;
  referenceAr: string;
  referenceEn: string;
  excerpt?: string;
  surah?: number;
  ayah?: number;
  hadithCollectionId?: string;
  hadithNumber?: number;
  fiqhChapterId?: string;
  note: string;
  tag?: JournalTag;
}): TadabburEntry[] {
  const cleanNote = params.note.trim();
  const current = loadTadabburEntries();
  if (!cleanNote) return current;
  const id = makeId();
  const now = new Date().toISOString();
  const entry: TadabburEntry = {
    id,
    kind: params.kind,
    anchorKey: params.anchorKey || `general:${id}`,
    referenceAr: params.referenceAr,
    referenceEn: params.referenceEn,
    excerpt: params.excerpt?.slice(0, 260),
    surah: params.surah,
    ayah: params.ayah,
    hadithCollectionId: params.hadithCollectionId,
    hadithNumber: params.hadithNumber,
    fiqhChapterId: params.fiqhChapterId,
    note: cleanNote,
    tag: params.tag || 'tadabbur',
    pinned: false,
    createdAt: now,
    updatedAt: now,
  };
  const next = [entry, ...current];
  saveTadabburEntries(next);
  return next;
}

export function updateTadabburEntry(
  id: string,
  patch: Partial<Pick<TadabburEntry, 'note' | 'tag' | 'pinned'>>
): TadabburEntry[] {
  const current = loadTadabburEntries();
  const now = new Date().toISOString();
  const next = current.map((item) =>
    item.id === id
      ? {
          ...item,
          note: patch.note !== undefined ? patch.note.trim() : item.note,
          tag: patch.tag !== undefined ? patch.tag : item.tag,
          pinned: patch.pinned !== undefined ? patch.pinned : item.pinned,
          updatedAt: now,
        }
      : item
  );
  saveTadabburEntries(next);
  return next;
}

export function deleteTadabburEntry(id: string): TadabburEntry[] {
  const next = loadTadabburEntries().filter((e) => e.id !== id);
  saveTadabburEntries(next);
  return next;
}

export function getEntriesForAnchor(anchorKey: string): TadabburEntry[] {
  return loadTadabburEntries().filter((e) => e.anchorKey === anchorKey);
}
