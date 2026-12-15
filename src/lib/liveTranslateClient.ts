import { useEffect, useMemo, useState } from 'react';
import type { AppLocale } from '../i18n/languages';

const MEM_CACHE = new Map<string, string>();
const STORAGE_PREFIX = 'zahed_tr9_v1_';
const MAX_MEM_ENTRIES = 1200;

function fastHash(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function cacheKey(locale: AppLocale, text: string): string {
  return `${locale}|${fastHash(text)}|${text.length}`;
}

function readCached(locale: AppLocale, text: string): string | null {
  const key = cacheKey(locale, text);
  const mem = MEM_CACHE.get(key);
  if (mem !== undefined) return mem;
  try {
    const raw = sessionStorage.getItem(STORAGE_PREFIX + key);
    if (raw) {
      MEM_CACHE.set(key, raw);
      return raw;
    }
  } catch {
    // ignore storage quota errors
  }
  return null;
}

function writeCached(locale: AppLocale, text: string, translated: string): void {
  const key = cacheKey(locale, text);
  if (MEM_CACHE.size >= MAX_MEM_ENTRIES) {
    const oldest = MEM_CACHE.keys().next().value;
    if (oldest) MEM_CACHE.delete(oldest);
  }
  MEM_CACHE.set(key, translated);
  try {
    sessionStorage.setItem(STORAGE_PREFIX + key, translated);
  } catch {
    // ignore
  }
}

interface PendingLocaleBatch {
  locale: AppLocale;
  texts: string[];
  resolvers: Array<(map: Map<string, string>) => void>;
  timer: ReturnType<typeof setTimeout> | null;
}

const PENDING_BATCHES = new Map<AppLocale, PendingLocaleBatch>();
let activeBatchRequests = 0;
const MAX_CONCURRENT_BATCHES = 2;
const QUEUED_TASKS: Array<() => Promise<void>> = [];

function runWithConcurrency(task: () => Promise<void>): void {
  if (activeBatchRequests < MAX_CONCURRENT_BATCHES) {
    activeBatchRequests++;
    void task().finally(() => {
      activeBatchRequests--;
      const next = QUEUED_TASKS.shift();
      if (next) runWithConcurrency(next);
    });
  } else {
    QUEUED_TASKS.push(task);
  }
}

function flushLocaleBatch(locale: AppLocale): void {
  const pending = PENDING_BATCHES.get(locale);
  if (!pending) return;
  PENDING_BATCHES.delete(locale);

  const uniqueTexts = Array.from(new Set(pending.texts));
  const chunks: string[][] = [];
  for (let i = 0; i < uniqueTexts.length; i += 35) {
    chunks.push(uniqueTexts.slice(i, i + 35));
  }

  runWithConcurrency(async () => {
    const outMap = new Map<string, string>();
    try {
      for (const chunk of chunks) {
        const res = await fetch('/api/translate-batch', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ texts: chunk, locale }),
        });
        if (!res.ok) continue;
        const data = (await res.json()) as { ok?: boolean; translations?: string[] };
        if (Array.isArray(data?.translations)) {
          for (let j = 0; j < chunk.length; j++) {
            const orig = chunk[j];
            const tr =
              typeof data.translations[j] === 'string' && data.translations[j].trim()
                ? data.translations[j].trim()
                : orig;
            outMap.set(orig, tr);
            if (tr !== orig || locale === 'en') {
              writeCached(locale, orig, tr);
            }
          }
        }
      }
    } catch {
      // gracefully leave missing keys to fall back to original text
    } finally {
      pending.resolvers.forEach((resolve) => resolve(outMap));
    }
  });
}

function enqueueLocaleTranslation(
  locale: AppLocale,
  missingTexts: string[]
): Promise<Map<string, string>> {
  return new Promise((resolve) => {
    let entry = PENDING_BATCHES.get(locale);
    if (!entry) {
      entry = { locale, texts: [], resolvers: [], timer: null };
      PENDING_BATCHES.set(locale, entry);
    }
    entry.texts.push(...missingTexts);
    entry.resolvers.push(resolve);
    if (!entry.timer) {
      entry.timer = setTimeout(() => {
        if (entry) entry.timer = null;
        flushLocaleBatch(locale);
      }, 35);
    }
  });
}

export async function translateTextsForLocale(
  texts: string[],
  locale: AppLocale,
  signal?: AbortSignal
): Promise<string[]> {
  if (locale === 'ar' || texts.length === 0) return texts;

  const result = new Array<string>(texts.length);
  const missingIndices: number[] = [];
  const missingTexts: string[] = [];

  for (let i = 0; i < texts.length; i++) {
    const t = (texts[i] || '').trim();
    if (!t) {
      result[i] = '';
      continue;
    }
    const cached = readCached(locale, t);
    if (cached !== null) {
      result[i] = cached;
    } else {
      result[i] = t;
      missingIndices.push(i);
      missingTexts.push(t);
    }
  }

  if (missingTexts.length === 0) return result;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return result;
  if (signal?.aborted) return result;

  try {
    const outMap = await enqueueLocaleTranslation(locale, missingTexts);
    if (signal?.aborted) return result;
    for (let j = 0; j < missingIndices.length; j++) {
      const idx = missingIndices[j];
      const orig = missingTexts[j];
      const tr = outMap.get(orig);
      if (tr) result[idx] = tr;
    }
  } catch {
    // fallback gracefully to original text
  }

  return result;
}

export function useLiveTranslatedBatch(
  texts: string[],
  locale: AppLocale,
  skip = false
): string[] {
  const sig = useMemo(
    () => `${locale}|${skip ? '1' : '0'}|${texts.map((t) => fastHash(t || '')).join(',')}`,
    [locale, skip, texts]
  );

  const [translated, setTranslated] = useState<string[]>(() => {
    if (skip || locale === 'ar') return texts;
    return texts.map((t) => readCached(locale, (t || '').trim()) ?? t);
  });

  useEffect(() => {
    if (skip || locale === 'ar' || texts.length === 0) {
      setTranslated(texts);
      return;
    }
    // Synchronously apply any already-cached entries first
    const immediate = texts.map((t) => readCached(locale, (t || '').trim()) ?? t);
    setTranslated(immediate);

    const hasMissing = texts.some((t) => {
      const clean = (t || '').trim();
      return clean.length > 0 && readCached(locale, clean) === null;
    });
    if (!hasMissing) return;

    const ctrl = new AbortController();
    let active = true;
    void translateTextsForLocale(texts, locale, ctrl.signal).then((out) => {
      if (active) setTranslated(out);
    });
    return () => {
      active = false;
      ctrl.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig]);

  return skip || locale === 'ar' ? texts : translated;
}

export function useLiveTranslatedText(
  text: string,
  locale: AppLocale,
  skip = false
): string {
  const arr = useMemo(() => [text], [text]);
  const out = useLiveTranslatedBatch(arr, locale, skip);
  return out[0] ?? text;
}
