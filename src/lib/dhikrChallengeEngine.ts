/**
 * Unified Dhikr Challenges, Shared Custom Tasbihs, & Salawat/Istighfar Formulas Engine
 * ------------------------------------------------------------------------------------
 * Single source of truth shared across:
 *  - Floating Jewel (Web / Desktop / Mobile)
 *  - Android Native Floating Overlay (via unifiedPrefsMap.ts)
 *  - Main Tasbih Workspace (DailyTasbihWorkspace.tsx)
 *  - Daily Wird Strip (DailyWirdStrip.tsx)
 */

import {
  ISTIGHFAR_FORMULAS,
  SALAWAT_FORMULAS,
  type IstighfarFormulaOption,
  type SalawatFormulaOption,
} from '../data/dailyTasbihWirdData';

export const CUSTOM_TASBIH_SHARED_KEY = 'zahed_custom_tasbih_phrases_v1';
export const SALAWAT_FORMULA_KEY = 'zahed_salawat_formula_v1';
export const SALAWAT_OVERRIDE_BY_ITEM_KEY = 'zahed_salawat_override_by_item_v1';
export const ISTIGHFAR_FORMULA_KEY = 'zahed_istighfar_formula_v1';
export const DHIKR_CHALLENGES_KEY = 'zahed_dhikr_challenges_v1';

export const DHIKR_CHALLENGES_UPDATED_EVENT = 'zahed:dhikr-challenges-updated';
export const CUSTOM_TASBIH_UPDATED_EVENT = 'zahed:custom-tasbih-updated';
export const FORMULA_UPDATED_EVENT = 'zahed:dhikr-formula-updated';
export const SALAWAT_OVERRIDE_BY_ITEM_UPDATED_EVENT = 'zahed:salawat-override-by-item-updated';

export interface SharedCustomTasbih {
  id: string;
  ar: string;
  en: string;
  target: 33 | 100;
  enabled: boolean;
  createdAt: string;
}

export type DhikrChallengeCategory = 'salawat' | 'istighfar' | 'custom';

export interface DhikrChallenge {
  id: string;
  titleAr: string;
  titleEn: string;
  category: DhikrChallengeCategory;
  /** Used when category === 'custom' to match counted phrases automatically */
  phraseMatchAr?: string;
  target: number;
  count: number;
  durationDays: number;
  startDateIso: string; // YYYY-MM-DD
  /** Optional custom end date (YYYY-MM-DD); falls back to startDateIso + durationDays */
  endDateIso?: string;
  /** ISO date (YYYY-MM-DD) for todayCount tracking */
  todayDateIso?: string;
  /** Number of dhikr counted today toward this challenge */
  todayCount?: number;
  active: boolean;
  isFlagship?: boolean;
  updatedAt: string;
}

function getTodayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export function addDaysToIsoDate(startIso: string, days: number): string {
  try {
    const base = new Date(`${startIso}T00:00:00`);
    if (Number.isNaN(base.getTime())) return getTodayIso();
    base.setDate(base.getDate() + Math.max(1, Math.floor(days)));
    return `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, '0')}-${String(
      base.getDate()
    ).padStart(2, '0')}`;
  } catch {
    return getTodayIso();
  }
}

export function diffDaysIso(startIso: string, endIso: string): number {
  try {
    const a = new Date(`${startIso}T00:00:00`);
    const b = new Date(`${endIso}T00:00:00`);
    if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return 1;
    const msPerDay = 24 * 60 * 60 * 1000;
    return Math.max(1, Math.round((b.getTime() - a.getTime()) / msPerDay));
  } catch {
    return 1;
  }
}

export function getChallengeEndDateIso(ch: DhikrChallenge): string {
  if (ch.endDateIso && /^\d{4}-\d{2}-\d{2}$/.test(ch.endDateIso)) {
    return ch.endDateIso;
  }
  return addDaysToIsoDate(ch.startDateIso, ch.durationDays);
}

export function getChallengeTodayCount(ch: DhikrChallenge): number {
  const today = getTodayIso();
  return ch.todayDateIso === today ? Math.max(0, Math.floor(ch.todayCount || 0)) : 0;
}

export function getChallengeRemainingCount(ch: DhikrChallenge): number {
  return Math.max(0, ch.target - ch.count);
}

export function normalizeArabicForMatch(text: string): string {
  return (text || '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06EDﷺ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isSalawatPhraseText(text?: string): boolean {
  if (!text) return false;
  const norm = normalizeArabicForMatch(text);
  return (
    norm.includes('اللهم صل') ||
    norm.includes('صلي الله علي محمد') ||
    norm.includes('صلي الله عليه') ||
    norm.includes('الصلاه الابراهيميه') ||
    norm.includes('نبينا محمد') ||
    norm.includes('سيدنا محمد')
  );
}

export function isIstighfarPhraseText(text?: string): boolean {
  if (!text) return false;
  const norm = normalizeArabicForMatch(text);
  return norm.includes('استغفر') || norm.includes('الاستغفار');
}

// ============================================================================
// 1. SHARED CUSTOM TASBIH PHRASES (Floating Jewel <-> Main Tasbih <-> Android)
// ============================================================================
export function loadSharedCustomTasbihs(): SharedCustomTasbih[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_TASBIH_SHARED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seenIds = new Set<string>();
    return parsed
      .filter((x) => x && typeof x.ar === 'string' && x.ar.trim().length > 0)
      .slice(0, 20)
      .map((x, idx) => {
        const baseId = typeof x.id === 'string' && x.id.trim() ? x.id.trim() : `ct-${idx + 1}`;
        const uniqueId = seenIds.has(baseId) ? `${baseId}-${idx}` : baseId;
        seenIds.add(uniqueId);
        return {
          id: uniqueId,
          ar: String(x.ar).trim().slice(0, 140),
          en: typeof x.en === 'string' && x.en.trim() ? x.en.trim().slice(0, 140) : String(x.ar).trim().slice(0, 140),
          target: Number(x.target) === 100 ? 100 : 33,
          enabled: x.enabled !== false,
          createdAt: typeof x.createdAt === 'string' ? x.createdAt : new Date().toISOString(),
        };
      });
  } catch {
    return [];
  }
}

export function saveSharedCustomTasbihs(items: SharedCustomTasbih[]): SharedCustomTasbih[] {
  const clean = items
    .filter((x) => x && x.ar.trim().length > 0)
    .slice(0, 20);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CUSTOM_TASBIH_SHARED_KEY, JSON.stringify(clean));
      window.dispatchEvent(new CustomEvent(CUSTOM_TASBIH_UPDATED_EVENT, { detail: clean }));
    } catch {
      // ignore storage errors
    }
  }
  return clean;
}

export function addSharedCustomTasbih(
  arText: string,
  target: 33 | 100 = 33,
  enText?: string
): SharedCustomTasbih | null {
  const trimmed = arText.trim().slice(0, 140);
  if (!trimmed) return null;
  const existing = loadSharedCustomTasbihs();
  const normNew = normalizeArabicForMatch(trimmed);
  const dup = existing.find((item) => normalizeArabicForMatch(item.ar) === normNew);
  if (dup) {
    const updated = existing.map((item) =>
      item.id === dup.id ? { ...item, enabled: true, target } : item
    );
    saveSharedCustomTasbihs(updated);
    return { ...dup, enabled: true, target };
  }
  const created: SharedCustomTasbih = {
    id: `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    ar: trimmed,
    en: (enText || trimmed).trim().slice(0, 140),
    target,
    enabled: true,
    createdAt: new Date().toISOString(),
  };
  saveSharedCustomTasbihs([...existing, created]);
  return created;
}

export function removeSharedCustomTasbih(id: string): SharedCustomTasbih[] {
  const next = loadSharedCustomTasbihs().filter((item) => item.id !== id);
  return saveSharedCustomTasbihs(next);
}

export function toggleSharedCustomTasbihEnabled(id: string): SharedCustomTasbih[] {
  const next = loadSharedCustomTasbihs().map((item) =>
    item.id === id ? { ...item, enabled: !item.enabled } : item
  );
  return saveSharedCustomTasbihs(next);
}

export function setSharedCustomTasbihTarget(id: string, target: 33 | 100): SharedCustomTasbih[] {
  const next = loadSharedCustomTasbihs().map((item) =>
    item.id === id ? { ...item, target } : item
  );
  return saveSharedCustomTasbihs(next);
}

export function serializeCustomTasbihsForNative(): string {
  const items = loadSharedCustomTasbihs();
  return JSON.stringify(
    items.map((x) => ({
      id: x.id,
      ar: x.ar,
      target: x.target,
      enabled: x.enabled,
    }))
  );
}

export function mergeCustomTasbihsFromNativeJson(rawJson?: string): SharedCustomTasbih[] {
  if (!rawJson || !rawJson.trim()) return loadSharedCustomTasbihs();
  try {
    const parsed = JSON.parse(rawJson);
    if (!Array.isArray(parsed)) return loadSharedCustomTasbihs();
    const current = loadSharedCustomTasbihs();
    const byNorm = new Map<string, SharedCustomTasbih>();
    for (const c of current) {
      byNorm.set(normalizeArabicForMatch(c.ar), c);
    }
    for (const row of parsed) {
      if (!row || typeof row.ar !== 'string' || !row.ar.trim()) continue;
      const norm = normalizeArabicForMatch(row.ar);
      if (!byNorm.has(norm)) {
        byNorm.set(norm, {
          id:
            typeof row.id === 'string' && row.id.trim()
              ? row.id.trim()
              : `native-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
          ar: String(row.ar).trim().slice(0, 140),
          en: String(row.ar).trim().slice(0, 140),
          target: Number(row.target) === 100 ? 100 : 33,
          enabled: row.enabled !== false,
          createdAt: new Date().toISOString(),
        });
      } else {
        const existing = byNorm.get(norm)!;
        byNorm.set(norm, {
          ...existing,
          target: Number(row.target) === 100 ? 100 : 33,
          enabled: row.enabled !== false,
        });
      }
    }
    return saveSharedCustomTasbihs(Array.from(byNorm.values()));
  } catch {
    return loadSharedCustomTasbihs();
  }
}

// ============================================================================
// 2. ACTIVE SALAWAT & ISTIGHFAR FORMULAS (Synced Everywhere)
// ============================================================================
export function loadActiveSalawatFormulaId(): SalawatFormulaOption['id'] {
  if (typeof window === 'undefined') return 'sallallahu';
  try {
    const raw = window.localStorage.getItem(SALAWAT_FORMULA_KEY);
    const match = SALAWAT_FORMULAS.find((f) => f.id === raw);
    if (match) return match.id;
  } catch {
    // ignore
  }
  return 'sallallahu';
}

export function getActiveSalawatFormula(): SalawatFormulaOption {
  const id = loadActiveSalawatFormulaId();
  return SALAWAT_FORMULAS.find((f) => f.id === id) || SALAWAT_FORMULAS[0];
}

export function getActiveSalawatFormulaIndex(): number {
  const id = loadActiveSalawatFormulaId();
  const idx = SALAWAT_FORMULAS.findIndex((f) => f.id === id);
  return idx >= 0 ? idx : 0;
}

export function saveActiveSalawatFormulaId(id: SalawatFormulaOption['id']): SalawatFormulaOption {
  const found = SALAWAT_FORMULAS.find((f) => f.id === id) || SALAWAT_FORMULAS[0];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SALAWAT_FORMULA_KEY, found.id);
      window.dispatchEvent(
        new CustomEvent(FORMULA_UPDATED_EVENT, { detail: { kind: 'salawat', id: found.id } })
      );
    } catch {
      // ignore
    }
  }
  return found;
}

export function saveActiveSalawatFormulaByIndex(idx: number): SalawatFormulaOption {
  const safe = ((Math.floor(idx) % SALAWAT_FORMULAS.length) + SALAWAT_FORMULAS.length) % SALAWAT_FORMULAS.length;
  return saveActiveSalawatFormulaId(SALAWAT_FORMULAS[safe].id);
}

export function loadSalawatOverrideByItemMap(): Record<string, SalawatFormulaOption['id']> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SALAWAT_OVERRIDE_BY_ITEM_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const validIds = new Set<string>(SALAWAT_FORMULAS.map((f) => f.id));
    const clean: Record<string, SalawatFormulaOption['id']> = {};
    for (const [itemId, formulaId] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof itemId === 'string' && itemId.trim() && typeof formulaId === 'string' && validIds.has(formulaId)) {
        clean[itemId] = formulaId as SalawatFormulaOption['id'];
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function setSalawatOverrideForItem(
  itemId: string,
  formulaId: SalawatFormulaOption['id'] | null
): Record<string, SalawatFormulaOption['id']> {
  const current = loadSalawatOverrideByItemMap();
  if (!itemId || !itemId.trim()) return current;
  const next: Record<string, SalawatFormulaOption['id']> = { ...current };
  if (formulaId === null) {
    delete next[itemId];
  } else {
    const valid = SALAWAT_FORMULAS.some((f) => f.id === formulaId);
    if (!valid) return current;
    next[itemId] = formulaId;
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SALAWAT_OVERRIDE_BY_ITEM_KEY, JSON.stringify(next));
      window.dispatchEvent(
        new CustomEvent(SALAWAT_OVERRIDE_BY_ITEM_UPDATED_EVENT, { detail: next })
      );
    } catch {
      // ignore
    }
  }
  return next;
}

export function loadActiveIstighfarFormulaId(): IstighfarFormulaOption['id'] {
  if (typeof window === 'undefined') return 'short';
  try {
    const raw = window.localStorage.getItem(ISTIGHFAR_FORMULA_KEY);
    const match = ISTIGHFAR_FORMULAS.find((f) => f.id === raw);
    if (match) return match.id;
  } catch {
    // ignore
  }
  return 'short';
}

export function getActiveIstighfarFormula(): IstighfarFormulaOption {
  const id = loadActiveIstighfarFormulaId();
  return ISTIGHFAR_FORMULAS.find((f) => f.id === id) || ISTIGHFAR_FORMULAS[0];
}

export function getActiveIstighfarFormulaIndex(): number {
  const id = loadActiveIstighfarFormulaId();
  const idx = ISTIGHFAR_FORMULAS.findIndex((f) => f.id === id);
  return idx >= 0 ? idx : 0;
}

export function saveActiveIstighfarFormulaId(
  id: IstighfarFormulaOption['id']
): IstighfarFormulaOption {
  const found = ISTIGHFAR_FORMULAS.find((f) => f.id === id) || ISTIGHFAR_FORMULAS[0];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(ISTIGHFAR_FORMULA_KEY, found.id);
      window.dispatchEvent(
        new CustomEvent(FORMULA_UPDATED_EVENT, { detail: { kind: 'istighfar', id: found.id } })
      );
    } catch {
      // ignore
    }
  }
  return found;
}

export function saveActiveIstighfarFormulaByIndex(idx: number): IstighfarFormulaOption {
  const safe =
    ((Math.floor(idx) % ISTIGHFAR_FORMULAS.length) + ISTIGHFAR_FORMULAS.length) %
    ISTIGHFAR_FORMULAS.length;
  return saveActiveIstighfarFormulaId(ISTIGHFAR_FORMULAS[safe].id);
}

// ============================================================================
// 3. CONTINUOUS DHIKR CHALLENGES (Million Salawat, Million Istighfar & Any Dhikr)
// ============================================================================
function createDefaultChallenges(): DhikrChallenge[] {
  const today = getTodayIso();
  const nowIso = new Date().toISOString();
  return [
    {
      id: 'million-salawat',
      titleAr: 'تحدي المليون — الصلاة على النبي ﷺ',
      titleEn: 'Million Challenge — Salawat ﷺ',
      category: 'salawat',
      target: 1_000_000,
      count: 0,
      durationDays: 365,
      startDateIso: today,
      endDateIso: addDaysToIsoDate(today, 365),
      todayDateIso: today,
      todayCount: 0,
      active: true,
      isFlagship: true,
      updatedAt: nowIso,
    },
    {
      id: 'million-istighfar',
      titleAr: 'تحدي المليون — الاستغفار',
      titleEn: 'Million Challenge — Istighfar',
      category: 'istighfar',
      target: 1_000_000,
      count: 0,
      durationDays: 365,
      startDateIso: today,
      endDateIso: addDaysToIsoDate(today, 365),
      todayDateIso: today,
      todayCount: 0,
      active: true,
      isFlagship: true,
      updatedAt: nowIso,
    },
  ];
}

export function loadDhikrChallenges(): DhikrChallenge[] {
  if (typeof window === 'undefined') return createDefaultChallenges();
  try {
    const raw = window.localStorage.getItem(DHIKR_CHALLENGES_KEY);
    if (!raw) {
      const defaults = createDefaultChallenges();
      window.localStorage.setItem(DHIKR_CHALLENGES_KEY, JSON.stringify(defaults));
      return defaults;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const defaults = createDefaultChallenges();
      window.localStorage.setItem(DHIKR_CHALLENGES_KEY, JSON.stringify(defaults));
      return defaults;
    }
    const today = getTodayIso();
    const seenChallengeIds = new Set<string>();
    const list: DhikrChallenge[] = parsed
      .map((c, idx) => {
        const startDateIso = typeof c.startDateIso === 'string' ? c.startDateIso : today;
        const durationDays = Math.max(1, Math.min(3650, Math.floor(Number(c.durationDays) || 30)));
        const endDateIso =
          typeof c.endDateIso === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(c.endDateIso)
            ? c.endDateIso
            : addDaysToIsoDate(startDateIso, durationDays);
        const rawId =
          typeof c.id === 'string' && c.id.trim()
            ? c.id.trim()
            : `ch-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`;
        return {
          id: rawId,
          titleAr: String(c.titleAr || 'تحدي ذكر'),
          titleEn: String(c.titleEn || c.titleAr || 'Dhikr Challenge'),
          category:
            c.category === 'salawat' || c.category === 'istighfar' ? c.category : 'custom',
          phraseMatchAr: typeof c.phraseMatchAr === 'string' ? c.phraseMatchAr : undefined,
          target: Math.max(10, Math.floor(Number(c.target) || 1000)),
          count: Math.max(0, Math.floor(Number(c.count) || 0)),
          durationDays,
          startDateIso,
          endDateIso,
          todayDateIso: typeof c.todayDateIso === 'string' ? c.todayDateIso : today,
          todayCount: Math.max(0, Math.floor(Number(c.todayCount) || 0)),
          active: c.active !== false,
          isFlagship: Boolean(c.isFlagship),
          updatedAt: typeof c.updatedAt === 'string' ? c.updatedAt : new Date().toISOString(),
        };
      })
      .filter((ch) => {
        if (seenChallengeIds.has(ch.id)) return false;
        seenChallengeIds.add(ch.id);
        return true;
      });

    // Ensure flagship challenges exist
    const defaults = createDefaultChallenges();
    for (const def of defaults) {
      if (!list.some((x) => x.id === def.id)) {
        list.unshift(def);
      }
    }
    return list;
  } catch {
    return createDefaultChallenges();
  }
}

export function saveDhikrChallenges(list: DhikrChallenge[]): DhikrChallenge[] {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DHIKR_CHALLENGES_KEY, JSON.stringify(list));
      window.dispatchEvent(new CustomEvent(DHIKR_CHALLENGES_UPDATED_EVENT, { detail: list }));
    } catch {
      // ignore
    }
  }
  return list;
}

export function createCustomDhikrChallenge(opts: {
  titleAr: string;
  phraseMatchAr: string;
  target: number;
  durationDays: number;
  endDateIso?: string;
}): DhikrChallenge[] {
  const titleAr = opts.titleAr.trim().slice(0, 90);
  const phraseMatchAr = opts.phraseMatchAr.trim().slice(0, 140);
  if (!titleAr || !phraseMatchAr) return loadDhikrChallenges();

  const category: DhikrChallengeCategory = isSalawatPhraseText(phraseMatchAr)
    ? 'salawat'
    : isIstighfarPhraseText(phraseMatchAr)
      ? 'istighfar'
      : 'custom';

  const today = getTodayIso();
  const hasCustomEnd = Boolean(opts.endDateIso && /^\d{4}-\d{2}-\d{2}$/.test(opts.endDateIso));
  const durationDays = hasCustomEnd
    ? Math.max(1, Math.min(3650, diffDaysIso(today, opts.endDateIso!)))
    : Math.max(1, Math.min(3650, Math.floor(opts.durationDays) || 30));
  const endDateIso = hasCustomEnd ? opts.endDateIso! : addDaysToIsoDate(today, durationDays);

  const nextItem: DhikrChallenge = {
    id: `ch-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    titleAr,
    titleEn: titleAr,
    category,
    phraseMatchAr: category === 'custom' ? phraseMatchAr : undefined,
    target: Math.max(10, Math.min(100_000_000, Math.floor(opts.target) || 10_000)),
    count: 0,
    durationDays,
    startDateIso: today,
    endDateIso,
    todayDateIso: today,
    todayCount: 0,
    active: true,
    isFlagship: false,
    updatedAt: new Date().toISOString(),
  };

  const list = loadDhikrChallenges();
  return saveDhikrChallenges([...list, nextItem]);
}

export function updateDhikrChallenge(
  id: string,
  patch: Partial<
    Pick<
      DhikrChallenge,
      'titleAr' | 'target' | 'durationDays' | 'active' | 'count' | 'startDateIso' | 'endDateIso' | 'todayCount' | 'todayDateIso'
    >
  >
): DhikrChallenge[] {
  const nowIso = new Date().toISOString();
  const list = loadDhikrChallenges().map((c) => {
    if (c.id !== id) return c;
    const nextStart = patch.startDateIso !== undefined ? patch.startDateIso : c.startDateIso;
    let nextDuration =
      patch.durationDays !== undefined
        ? Math.max(1, Math.min(3650, Math.floor(patch.durationDays) || c.durationDays))
        : c.durationDays;
    let nextEnd = getChallengeEndDateIso(c);

    if (patch.endDateIso && /^\d{4}-\d{2}-\d{2}$/.test(patch.endDateIso)) {
      nextEnd = patch.endDateIso;
      nextDuration = Math.max(1, Math.min(3650, diffDaysIso(nextStart, nextEnd)));
    } else if (patch.durationDays !== undefined || patch.startDateIso !== undefined) {
      nextEnd = addDaysToIsoDate(nextStart, nextDuration);
    }

    return {
      ...c,
      ...(patch.titleAr !== undefined ? { titleAr: patch.titleAr.trim().slice(0, 90) || c.titleAr } : {}),
      ...(patch.target !== undefined
        ? { target: Math.max(10, Math.min(100_000_000, Math.floor(patch.target) || c.target)) }
        : {}),
      durationDays: nextDuration,
      startDateIso: nextStart,
      endDateIso: nextEnd,
      ...(patch.active !== undefined ? { active: patch.active } : {}),
      ...(patch.count !== undefined ? { count: Math.max(0, Math.floor(patch.count)) } : {}),
      ...(patch.todayCount !== undefined ? { todayCount: Math.max(0, Math.floor(patch.todayCount)) } : {}),
      ...(patch.todayDateIso !== undefined ? { todayDateIso: patch.todayDateIso } : {}),
      updatedAt: nowIso,
    };
  });
  return saveDhikrChallenges(list);
}

export function deleteDhikrChallenge(id: string): DhikrChallenge[] {
  const list = loadDhikrChallenges().filter((c) => c.id !== id || c.isFlagship);
  return saveDhikrChallenges(list);
}

export function resetDhikrChallenge(id: string): DhikrChallenge[] {
  const today = getTodayIso();
  return updateDhikrChallenge(id, {
    count: 0,
    todayCount: 0,
    todayDateIso: today,
    startDateIso: today,
  });
}

/**
 * Directly increments a specific challenge by ID (used in Tasbih Challenge mode).
 * Uses the exact same storage, daily counter, and event dispatch as recordDhikrTapForChallenges.
 */
export function recordDirectChallengeTap(challengeId: string, delta = 1): DhikrChallenge[] {
  const safeDelta = Math.max(1, Math.floor(delta));
  const list = loadDhikrChallenges();
  const nowIso = new Date().toISOString();
  const today = getTodayIso();
  let changed = false;

  const updated = list.map((ch) => {
    if (ch.id !== challengeId) return ch;
    changed = true;
    const prevTodayCount =
      ch.todayDateIso === today ? Math.max(0, Math.floor(ch.todayCount || 0)) : 0;
    return {
      ...ch,
      active: true,
      count: Math.max(0, ch.count + safeDelta),
      todayDateIso: today,
      todayCount: prevTodayCount + safeDelta,
      updatedAt: nowIso,
    };
  });

  if (!changed) return list;
  return saveDhikrChallenges(updated);
}

/**
 * Automatically accumulates taps from ANY Salawat formula, ANY Istighfar formula,
 * or ANY matching dhikr phrase across Floating Jewel (Web/Android) & Main Tasbih Workspace.
 */
export function recordDhikrTapForChallenges(opts: {
  category?: DhikrChallengeCategory;
  phraseAr?: string;
  delta?: number;
}): DhikrChallenge[] {
  const delta = Math.max(1, Math.floor(opts.delta ?? 1));
  const detectedCategory: DhikrChallengeCategory | null =
    opts.category ||
    (isSalawatPhraseText(opts.phraseAr)
      ? 'salawat'
      : isIstighfarPhraseText(opts.phraseAr)
        ? 'istighfar'
        : null);

  const normPhrase = opts.phraseAr ? normalizeArabicForMatch(opts.phraseAr) : '';
  const list = loadDhikrChallenges();
  let changed = false;
  const nowIso = new Date().toISOString();
  const today = getTodayIso();

  const updated = list.map((ch) => {
    if (!ch.active) return ch;
    let matches = false;
    if (detectedCategory && ch.category === detectedCategory) {
      matches = true;
    } else if (ch.category === 'custom' && ch.phraseMatchAr && normPhrase) {
      const targetNorm = normalizeArabicForMatch(ch.phraseMatchAr);
      if (targetNorm && (normPhrase === targetNorm || normPhrase.includes(targetNorm) || targetNorm.includes(normPhrase))) {
        matches = true;
      }
    }
    if (!matches) return ch;
    changed = true;
    const prevTodayCount = ch.todayDateIso === today ? Math.max(0, Math.floor(ch.todayCount || 0)) : 0;
    return {
      ...ch,
      count: ch.count + delta,
      todayDateIso: today,
      todayCount: prevTodayCount + delta,
      updatedAt: nowIso,
    };
  });

  return changed ? saveDhikrChallenges(updated) : list;
}

export function mergeNativeChallengeCounts(nativeData: {
  salawatChallengeCount?: number;
  salawatChallengeTarget?: number;
  istighfarChallengeCount?: number;
  istighfarChallengeTarget?: number;
}): DhikrChallenge[] {
  const list = loadDhikrChallenges();
  let changed = false;
  const nowIso = new Date().toISOString();
  const today = getTodayIso();

  const next = list.map((ch) => {
    if (ch.id === 'million-salawat') {
      const nextCount =
        typeof nativeData.salawatChallengeCount === 'number'
          ? Math.max(ch.count, Math.floor(nativeData.salawatChallengeCount))
          : ch.count;
      if (nextCount !== ch.count) {
        const diff = nextCount - ch.count;
        const prevTodayCount = ch.todayDateIso === today ? Math.max(0, Math.floor(ch.todayCount || 0)) : 0;
        changed = true;
        return {
          ...ch,
          count: nextCount,
          todayDateIso: today,
          todayCount: prevTodayCount + diff,
          updatedAt: nowIso,
        };
      }
    }
    if (ch.id === 'million-istighfar') {
      const nextCount =
        typeof nativeData.istighfarChallengeCount === 'number'
          ? Math.max(ch.count, Math.floor(nativeData.istighfarChallengeCount))
          : ch.count;
      if (nextCount !== ch.count) {
        const diff = nextCount - ch.count;
        const prevTodayCount = ch.todayDateIso === today ? Math.max(0, Math.floor(ch.todayCount || 0)) : 0;
        changed = true;
        return {
          ...ch,
          count: nextCount,
          todayDateIso: today,
          todayCount: prevTodayCount + diff,
          updatedAt: nowIso,
        };
      }
    }
    return ch;
  });

  return changed ? saveDhikrChallenges(next) : list;
}

export function getChallengeRemainingDays(ch: DhikrChallenge): number {
  try {
    const endIso = getChallengeEndDateIso(ch);
    const end = new Date(`${endIso}T23:59:59`);
    const now = new Date();
    if (Number.isNaN(end.getTime())) return ch.durationDays;
    const msPerDay = 24 * 60 * 60 * 1000;
    return Math.max(0, Math.ceil((end.getTime() - now.getTime()) / msPerDay));
  } catch {
    return ch.durationDays;
  }
}

export function getChallengeDailyPace(ch: DhikrChallenge): number {
  const remaining = Math.max(0, ch.target - ch.count);
  if (remaining === 0) return 0;
  const daysLeft = Math.max(1, getChallengeRemainingDays(ch));
  return Math.ceil(remaining / daysLeft);
}

export function getChallengeTodayRemaining(ch: DhikrChallenge): number {
  if (ch.count >= ch.target) return 0;
  const todayCount = getChallengeTodayCount(ch);
  const dailyGoal = getChallengeDailyPace(ch);
  // If user already worked today, measure remaining against today's baseline target (remaining before today's work / daysLeft)
  const remainingBeforeToday = Math.max(0, ch.target - Math.max(0, ch.count - todayCount));
  const daysLeft = Math.max(1, getChallengeRemainingDays(ch));
  const stableDailyTarget = Math.max(dailyGoal, Math.ceil(remainingBeforeToday / daysLeft));
  return Math.max(0, stableDailyTarget - todayCount);
}

export function getFlagshipChallenge(id: 'million-salawat' | 'million-istighfar'): DhikrChallenge {
  const list = loadDhikrChallenges();
  return list.find((c) => c.id === id) || createDefaultChallenges()[id === 'million-salawat' ? 0 : 1];
}

// ============================================================================
// 4. CHALLENGE GAMIFICATION LADDER (Star -> Moon -> Crown -> Sun)
// ============================================================================
export const CHALLENGE_LADDER = [
  { tier: 'star', per: 1000, icon: 'Star' },
  { tier: 'moon', per: 5000, icon: 'Moon' },
  { tier: 'crown', per: 25000, icon: 'Crown' },
  { tier: 'sun', per: 100000, icon: 'Sun' },
] as const;

export interface ChallengeBadge {
  tier: 'star' | 'moon' | 'crown' | 'sun';
  filled: number;
  total: number;
  remainder: number;
}

export function getChallengeBadges(count: number): ChallengeBadge[] {
  const safe = Math.max(0, Math.floor(Number.isFinite(count) ? count : 0));
  const starsFilled = Math.floor((safe % 5000) / 1000);
  const moonsFilled = Math.floor(safe / 5000) % 5;
  const crownsFilled = Math.floor(safe / 25000) % 4;
  const sunsFilled = Math.floor(safe / 100000);
  return [
    { tier: 'star', filled: starsFilled, total: 5, remainder: safe % 1000 },
    { tier: 'moon', filled: moonsFilled, total: 5, remainder: safe % 5000 },
    { tier: 'crown', filled: crownsFilled, total: 4, remainder: safe % 25000 },
    { tier: 'sun', filled: sunsFilled, total: 10, remainder: safe % 100000 },
  ];
}

