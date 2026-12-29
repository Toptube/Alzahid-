import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Timestamp } from 'firebase/firestore';
import { TRANSLATIONS, type UITranslations } from '../i18n/translations';
import { isSupportedLocale, LOCALE_MAP, type AppLocale } from '../i18n/languages';
import { MULTI_LOCALE_STRINGS, type MultiLocaleShellStrings } from '../i18n/localeStrings';
import { loadFirebaseCore, loadFirebaseFirestore, OperationType } from '../lib/firebaseLazy';
import {
  hydrateUnifiedPrefsFromNative,
  scheduleUnifiedPrefsNativeSync,
} from '../lib/unifiedPrefsMap';
import {
  applyRouterBasePath,
  buildCleanPath,
  getDocumentTitleForRoute,
  getOgImagePathForRoute,
  getPublicSiteOrigin,
  isEmbedModeLocation,
  parseCurrentLocationRoute,
  parseHrefToRoute,
} from '../lib/cleanRoutes';
import { useAuth } from './AuthContext';
import { requireSignedInForFeature } from '../lib/guestAuthGate';
import { stopOfflineSpeech } from '../lib/offlineSpeechService';
import { stopStoryAmbience } from '../lib/storyAmbienceEngine';
import { resetLockedScrollToTop } from '../hooks/useBodyScrollLock';
import {
  applyZoomStep,
  clampZoomStep,
  loadZoomStep,
  ZOOM_CHANGED_EVENT,
} from '../lib/zoomPreference';
import type {
  AppRoute,
  Language,
  LocalBookmark,
  ReadingScale,
  ReminderItem,
  ThemeMode,
  ZoomStep,
} from '../types/zahed';

const STORAGE_KEYS = {
  lang: 'zahed_lang',
  locale: 'zahed_locale_v1',
  theme: 'zahed_theme_v3',
  bookmarks: 'zahed_local_bookmarks',
  reminders: 'zahed_local_reminders',
} as const;

function stopAllPageAudio(): void {
  stopOfflineSpeech();
  stopStoryAmbience();
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('zahed:stop-page-audio'));
  }
}

export function makeSafeBookmarkId(encyclopediaId: string, branchId?: string): string {
  return branchId
    ? `branch_${encyclopediaId}__${branchId}`.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 128)
    : `enc_${encyclopediaId}`.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 128);
}

function formatFirestoreTs(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  const ts = val as Timestamp;
  if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return new Date().toISOString();
}

function loadLocalBookmarks(): LocalBookmark[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bookmarks);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      ...item,
      id: makeSafeBookmarkId(item.encyclopediaId, item.branchId),
    }));
  } catch {
    return [];
  }
}

function loadLocalReminders(): ReminderItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.reminders);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function pushCleanHistoryPath(targetPath: string, replace = false): void {
  if (typeof window === 'undefined') return;
  try {
    const resolvedTarget = applyRouterBasePath(targetPath);
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (current === resolvedTarget) return;
    if (replace) {
      window.history.replaceState(null, '', resolvedTarget);
    } else {
      window.history.pushState(null, '', resolvedTarget);
    }
  } catch {
    // Fallback gracefully in restricted environments
  }
}

interface AppContextValue {
  lang: Language;
  locale: AppLocale;
  setLocale: (locale: AppLocale) => void;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  readingScale: ReadingScale;
  setReadingScale: (scale: ReadingScale) => void;
  zoomStep: ZoomStep;
  setZoomStep: (step: ZoomStep) => void;
  t: UITranslations;
  uiStrings: MultiLocaleShellStrings;
  route: AppRoute;
  isEmbedMode: boolean;
  navigate: (route: AppRoute) => void;
  navigateByHref: (href: string) => void;
  canGoBack: boolean;
  canGoForward: boolean;
  goBack: () => void;
  goForward: () => void;
  goHome: () => void;
  // Bookmarks (Cloud for verified members, Local for guests)
  bookmarks: LocalBookmark[];
  isCloudSynced: boolean;
  pendingLocalMigrationCount: number;
  migrateLocalToCloud: () => Promise<number>;
  isBookmarked: (encyclopediaId: string, branchId?: string) => boolean;
  toggleBookmark: (encyclopediaId: string, branchId?: string) => Promise<void>;
  clearBookmarks: () => Promise<void>;
  // Personal Reminders & Tasks (Cloud for verified members, Local for guests)
  reminders: ReminderItem[];
  addReminder: (input: {
    title: string;
    notes?: string;
    dueAt?: string;
    encyclopediaId?: string;
  }) => Promise<void>;
  updateReminder: (
    id: string,
    patch: {
      title: string;
      notes?: string;
      dueAt?: string;
      encyclopediaId?: string;
    }
  ) => Promise<void>;
  toggleReminderCompleted: (id: string) => Promise<void>;
  deleteReminder: (id: string) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

function detectBrowserLocale(): AppLocale {
  if (typeof navigator === 'undefined') return 'ar';
  const candidates: string[] = [];
  if (Array.isArray(navigator.languages)) candidates.push(...navigator.languages);
  if (navigator.language) candidates.push(navigator.language);

  for (const raw of candidates) {
    const base = String(raw || '')
      .trim()
      .toLowerCase()
      .split(/[-_]/)[0];
    if (isSupportedLocale(base)) {
      return base;
    }
  }
  return 'en';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authReady, user, isVerified, syncProfilePreferences } = useAuth();
  const isCloudSynced = Boolean(authReady && user && isVerified);
  const uid = user?.uid || null;

  const [locale, setLocaleState] = useState<AppLocale>(() => {
    try {
      const savedLocale = localStorage.getItem(STORAGE_KEYS.locale);
      if (isSupportedLocale(savedLocale)) return savedLocale;
      const savedLang = localStorage.getItem(STORAGE_KEYS.lang);
      if (savedLang === 'ar' || savedLang === 'en') return savedLang;
      return detectBrowserLocale();
    } catch {
      return detectBrowserLocale();
    }
  });

  const lang: Language = locale === 'ar' ? 'ar' : 'en';

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [zoomStep, setZoomStepState] = useState<ZoomStep>(() => loadZoomStep());
  const readingScale: ReadingScale = 'normal';

  const [localBookmarks, setLocalBookmarks] = useState<LocalBookmark[]>(() => loadLocalBookmarks());
  const [cloudBookmarks, setCloudBookmarks] = useState<LocalBookmark[]>([]);

  const [localReminders, setLocalReminders] = useState<ReminderItem[]>(() => loadLocalReminders());
  const [cloudReminders, setCloudReminders] = useState<ReminderItem[]>([]);

  const [isEmbedMode] = useState<boolean>(() => isEmbedModeLocation());
  const [route, setRoute] = useState<AppRoute>(() => parseCurrentLocationRoute().route);
  const [navHistory, setNavHistory] = useState<{ stack: AppRoute[]; index: number }>(() => {
    const initial = parseCurrentLocationRoute().route;
    return { stack: [initial], index: 0 };
  });

  // Normalize any legacy #/... or ?query URL on initial load to clean path URL (preserving ?embed=1)
  useEffect(() => {
    const { route: initialRoute, wasLegacyHash } = parseCurrentLocationRoute();
    const clean = buildCleanPath(initialRoute);
    const targetWithEmbed = isEmbedMode ? `${clean}?embed=1` : clean;
    if (wasLegacyHash || window.location.pathname !== clean) {
      pushCleanHistoryPath(targetWithEmbed, true);
    }
  }, [isEmbedMode]);

  // Sync HTML lang, dir, dynamic per-route title & canonical across all 9 locales
  useEffect(() => {
    const html = document.documentElement;
    const def = LOCALE_MAP[locale];
    const strings = MULTI_LOCALE_STRINGS[locale];
    html.lang = locale;
    html.dir = def.dir;
    const pageTitle = getDocumentTitleForRoute(
      route,
      locale,
      strings.brandName,
      strings.brandSubtitle
    );
    document.title = pageTitle;

    // Keep canonical, og:url & og:image in sync on SPA transitions
    try {
      const publicOrigin = getPublicSiteOrigin();
      const canonicalHref = `${publicOrigin}${buildCleanPath(route)}`;
      const ogImageHref = `${publicOrigin}${getOgImagePathForRoute(route)}`;
      let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.rel = 'canonical';
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.href = canonicalHref;

      const ogTitleEl = document.querySelector('meta[property="og:title"]');
      if (ogTitleEl) ogTitleEl.setAttribute('content', pageTitle);
      const ogImgEl = document.querySelector('meta[property="og:image"]');
      if (ogImgEl) ogImgEl.setAttribute('content', ogImageHref);
      const twImgEl = document.querySelector('meta[name="twitter:image"]');
      if (twImgEl) twImgEl.setAttribute('content', ogImageHref);
      let ogUrlEl = document.querySelector('meta[property="og:url"]');
      if (!ogUrlEl) {
        ogUrlEl = document.createElement('meta');
        ogUrlEl.setAttribute('property', 'og:url');
        document.head.appendChild(ogUrlEl);
      }
      ogUrlEl.setAttribute('content', canonicalHref);
    } catch {
      // ignore
    }

    try {
      localStorage.setItem(STORAGE_KEYS.locale, locale);
      localStorage.setItem(STORAGE_KEYS.lang, locale === 'ar' ? 'ar' : 'en');
    } catch {
      // ignore
    }
  }, [locale, route]);

  // Sync HTML dark class, native PWA theme-color, and debounced Android unified prefs
  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    try {
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'dark' ? '#0d2331' : '#f4efe4');
      }
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
    scheduleUnifiedPrefsNativeSync({ darkMode: theme === 'dark' });
  }, [theme]);

  // Hydrate unified Web <-> Android prefs once on native app launch
  useEffect(() => {
    void hydrateUnifiedPrefsFromNative();
    const onHydrated = (ev: Event) => {
      const detail = (ev as CustomEvent<{ darkMode?: boolean }>).detail;
      if (typeof detail?.darkMode === 'boolean') {
        setThemeState(detail.darkMode ? 'dark' : 'light');
      }
    };
    window.addEventListener('zahed:unified-prefs-hydrated', onHydrated);
    return () => window.removeEventListener('zahed:unified-prefs-hydrated', onHydrated);
  }, []);

  // Sync explicit 7-step zoom preference across DOM and custom event listeners
  useEffect(() => {
    applyZoomStep(zoomStep);
  }, [zoomStep]);

  useEffect(() => {
    const onZoomChanged = (ev: Event) => {
      const detail = (ev as CustomEvent<{ step?: number }>).detail;
      if (typeof detail?.step === 'number') {
        const safe = clampZoomStep(detail.step);
        setZoomStepState((prev) => (prev === safe ? prev : safe));
      }
    };
    window.addEventListener(ZOOM_CHANGED_EVENT, onZoomChanged);
    return () => window.removeEventListener(ZOOM_CHANGED_EVENT, onZoomChanged);
  }, []);

  // Persist guest local bookmarks & reminders
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(localBookmarks));
    } catch {
      // ignore
    }
  }, [localBookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reminders, JSON.stringify(localReminders));
    } catch {
      // ignore
    }
  }, [localReminders]);

  // Subscribe to cloud bookmarks & reminders ONLY when verified user is signed in
  useEffect(() => {
    if (!isCloudSynced || !uid) {
      setCloudBookmarks([]);
      setCloudReminders([]);
      return;
    }

    let cancelled = false;
    let unsubBookmarks: (() => void) | null = null;
    let unsubReminders: (() => void) | null = null;

    void (async () => {
      const [{ db, handleFirestoreError }, { collection, limit, onSnapshot, query, where }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
      if (cancelled) return;

      const bookmarksPath = `users/${uid}/bookmarks`;
      const bookmarksQuery = query(
        collection(db, 'users', uid, 'bookmarks'),
        where('ownerId', '==', uid),
        limit(100)
      );

      unsubBookmarks = onSnapshot(
        bookmarksQuery,
        (snap) => {
          const list: LocalBookmark[] = snap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                type: (data.type === 'branch' ? 'branch' : 'encyclopedia') as 'encyclopedia' | 'branch',
                encyclopediaId: String(data.encyclopediaId || ''),
                branchId: data.branchId ? String(data.branchId) : undefined,
                savedAt: formatFirestoreTs(data.createdAt),
              };
            })
            .sort((a, b) => b.savedAt.localeCompare(a.savedAt));
          setCloudBookmarks(list);
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, bookmarksPath);
        }
      );

      const remindersPath = `users/${uid}/reminders`;
      const remindersQuery = query(
        collection(db, 'users', uid, 'reminders'),
        where('ownerId', '==', uid),
        limit(100)
      );

      unsubReminders = onSnapshot(
        remindersQuery,
        (snap) => {
          const list: ReminderItem[] = snap.docs
            .map((d) => {
              const data = d.data();
              return {
                id: d.id,
                title: String(data.title || ''),
                notes: data.notes ? String(data.notes) : undefined,
                dueAt: data.dueAt ? String(data.dueAt) : undefined,
                completed: Boolean(data.completed),
                encyclopediaId: data.encyclopediaId ? String(data.encyclopediaId) : undefined,
                createdAt: formatFirestoreTs(data.createdAt),
                updatedAt: formatFirestoreTs(data.updatedAt),
              };
            })
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
          setCloudReminders(list);
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, remindersPath);
        }
      );
    })();

    return () => {
      cancelled = true;
      if (unsubBookmarks) unsubBookmarks();
      if (unsubReminders) unsubReminders();
    };
  }, [isCloudSynced, uid]);

  // Listen to browser popstate (clean path navigation) + legacy hashchange fallback
  useEffect(() => {
    const syncFromBrowserLocation = () => {
      const { route: next, wasLegacyHash } = parseCurrentLocationRoute();
      const nextPath = buildCleanPath(next);
      if (wasLegacyHash) {
        pushCleanHistoryPath(nextPath, true);
      }
      stopAllPageAudio();
      setRoute(next);
      setNavHistory((prev) => {
        const current = prev.stack[prev.index];
        if (current && buildCleanPath(current) === nextPath) return prev;
        if (prev.index > 0 && buildCleanPath(prev.stack[prev.index - 1]) === nextPath) {
          return { ...prev, index: prev.index - 1 };
        }
        if (
          prev.index < prev.stack.length - 1 &&
          buildCleanPath(prev.stack[prev.index + 1]) === nextPath
        ) {
          return { ...prev, index: prev.index + 1 };
        }
        const sliced = prev.stack.slice(0, prev.index + 1);
        const updated = [...sliced, next].slice(-40);
        return { stack: updated, index: updated.length - 1 };
      });
    };
    window.addEventListener('popstate', syncFromBrowserLocation);
    window.addEventListener('hashchange', syncFromBrowserLocation);
    return () => {
      window.removeEventListener('popstate', syncFromBrowserLocation);
      window.removeEventListener('hashchange', syncFromBrowserLocation);
    };
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const targetPath = buildCleanPath(nextRoute);
    stopAllPageAudio();
    resetLockedScrollToTop();
    pushCleanHistoryPath(isEmbedMode ? `${targetPath}?embed=1` : targetPath, false);
    setRoute(nextRoute);
    setNavHistory((prev) => {
      const current = prev.stack[prev.index];
      if (current && buildCleanPath(current) === targetPath) return prev;
      const sliced = prev.stack.slice(0, prev.index + 1);
      const updated = [...sliced, nextRoute].slice(-40);
      return { stack: updated, index: updated.length - 1 };
    });
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
  }, [isEmbedMode]);

  const navigateByHref = useCallback(
    (href: string) => {
      const trimmed = (href || '/').trim();
      if (/^https?:\/\//i.test(trimmed)) {
        window.location.href = trimmed;
        return;
      }
      const wantsTasbihChallenge = /#challenge\b/i.test(trimmed);
      if (wantsTasbihChallenge) {
        (window as unknown as { __zahedPendingTasbihMode?: 'wird' | 'challenge' }).__zahedPendingTasbihMode =
          'challenge';
      }
      navigate(parseHrefToRoute(trimmed));
      if (wantsTasbihChallenge) {
        window.setTimeout(() => {
          window.dispatchEvent(new CustomEvent('zahed:tasbih-enter-challenge'));
        }, 45);
      }
    },
    [navigate]
  );

  useEffect(() => {
    const onNativeNav = (ev: Event) => {
      const routePath = (ev as CustomEvent<{ route?: string }>).detail?.route;
      if (routePath === '/__daily-faith') {
        (window as unknown as { __zahedPendingDailyFaithOpen?: boolean }).__zahedPendingDailyFaithOpen = true;
        window.dispatchEvent(new Event('zahed:open-daily-faith'));
        return;
      }
      if (routePath === '/__permissions') {
        (window as unknown as { __zahedPendingPermissionsOpen?: boolean }).__zahedPendingPermissionsOpen = true;
        window.dispatchEvent(new CustomEvent('zahed:open-permissions-setup'));
        return;
      }
      if (typeof routePath === 'string' && routePath.startsWith('/')) {
        navigateByHref(routePath);
      }
    };
    window.addEventListener('zahed:native-navigate', onNativeNav);
    return () => window.removeEventListener('zahed:native-navigate', onNativeNav);
  }, [navigateByHref]);

  const canGoBack = navHistory.index > 0 || route.view !== 'home';
  const canGoForward = navHistory.index < navHistory.stack.length - 1;

  const goBack = useCallback(() => {
    if (navHistory.index > 0) {
      const targetIndex = navHistory.index - 1;
      const targetRoute = navHistory.stack[targetIndex];
      stopAllPageAudio();
      resetLockedScrollToTop();
      setNavHistory((prev) => ({ ...prev, index: targetIndex }));
      pushCleanHistoryPath(buildCleanPath(targetRoute), true);
      setRoute(targetRoute);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      });
      return;
    }
    if (route.view !== 'home') {
      const homeRoute: AppRoute = { view: 'home' };
      stopAllPageAudio();
      resetLockedScrollToTop();
      setNavHistory({ stack: [homeRoute], index: 0 });
      pushCleanHistoryPath(buildCleanPath(homeRoute), true);
      setRoute(homeRoute);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [navHistory, route.view]);

  const goForward = useCallback(() => {
    if (navHistory.index < navHistory.stack.length - 1) {
      const targetIndex = navHistory.index + 1;
      const targetRoute = navHistory.stack[targetIndex];
      stopAllPageAudio();
      resetLockedScrollToTop();
      setNavHistory((prev) => ({ ...prev, index: targetIndex }));
      pushCleanHistoryPath(buildCleanPath(targetRoute), true);
      setRoute(targetRoute);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      });
    }
  }, [navHistory]);

  // Handle native Android hardware Back button cleanly: close open dialog first, else goBack, else minimize on Home
  useEffect(() => {
    const onNativeBack = (ev: Event) => {
      const detail = (ev as CustomEvent<{ handled: boolean }>).detail;
      if (!detail) return;
      const openDialog = document.querySelector('[role="dialog"][aria-modal="true"]');
      if (openDialog) {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        const closeBtn = openDialog.querySelector<HTMLButtonElement>(
          'button[aria-label="إغلاق"], button[aria-label="Close"]'
        );
        if (closeBtn) closeBtn.click();
        detail.handled = true;
        return;
      }
      if (navHistory.index > 0 || route.view !== 'home') {
        goBack();
        detail.handled = true;
      }
    };
    window.addEventListener('zahed:native-back', onNativeBack);
    return () => window.removeEventListener('zahed:native-back', onNativeBack);
  }, [navHistory.index, route.view, goBack]);

  const goHome = useCallback(() => {
    navigate({ view: 'home' });
  }, [navigate]);

  const setLocale = useCallback(
    (next: AppLocale) => {
      stopOfflineSpeech();
      setLocaleState(next);
      if (isCloudSynced) {
        syncProfilePreferences({
          preferredLang: next === 'ar' ? 'ar' : 'en',
          preferredTheme: theme,
        });
      }
    },
    [isCloudSynced, syncProfilePreferences, theme]
  );

  const setLang = useCallback(
    (next: Language) => {
      setLocale(next);
    },
    [setLocale]
  );

  const toggleLang = useCallback(() => {
    setLocale(locale === 'ar' ? 'en' : 'ar');
  }, [locale, setLocale]);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      setThemeState(next);
      if (isCloudSynced) {
        syncProfilePreferences({ preferredLang: lang, preferredTheme: next });
      }
    },
    [isCloudSynced, syncProfilePreferences, lang]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const setZoomStep = useCallback((next: ZoomStep) => {
    const safe = clampZoomStep(next);
    setZoomStepState(safe);
    applyZoomStep(safe);
  }, []);

  const setReadingScale = useCallback(
    (next: ReadingScale) => {
      const mapped: ZoomStep = next === 'senior' ? 5 : next === 'large' ? 4 : 3;
      setZoomStep(mapped);
    },
    [setZoomStep]
  );

  const bookmarks = isCloudSynced ? cloudBookmarks : localBookmarks;
  const reminders = isCloudSynced ? cloudReminders : localReminders;

  const pendingLocalMigrationCount = useMemo(() => {
    if (!isCloudSynced) return 0;
    const cloudBookmarkIds = new Set(cloudBookmarks.map((b) => b.id));
    const missingBookmarks = localBookmarks.filter((b) => !cloudBookmarkIds.has(b.id)).length;
    const cloudReminderTitles = new Set(cloudReminders.map((r) => `${r.title}::${r.dueAt || ''}`));
    const missingReminders = localReminders.filter(
      (r) => !cloudReminderTitles.has(`${r.title}::${r.dueAt || ''}`)
    ).length;
    return missingBookmarks + missingReminders;
  }, [isCloudSynced, localBookmarks, cloudBookmarks, localReminders, cloudReminders]);

  const migrateLocalToCloud = useCallback(async (): Promise<number> => {
    if (!isCloudSynced || !uid) return 0;
    const [{ db, handleFirestoreError }, { doc, serverTimestamp, setDoc }] = await Promise.all([
      loadFirebaseCore(),
      loadFirebaseFirestore(),
    ]);
    let migrated = 0;

    const cloudBookmarkIds = new Set(cloudBookmarks.map((b) => b.id));
    for (const item of localBookmarks) {
      const safeId = makeSafeBookmarkId(item.encyclopediaId, item.branchId);
      if (cloudBookmarkIds.has(safeId)) continue;
      const path = `users/${uid}/bookmarks/${safeId}`;
      try {
        const payload: Record<string, unknown> = {
          id: safeId,
          ownerId: uid,
          type: item.type,
          encyclopediaId: item.encyclopediaId.slice(0, 64),
          createdAt: serverTimestamp(),
        };
        if (item.branchId) payload.branchId = item.branchId.slice(0, 80);
        await setDoc(doc(db, 'users', uid, 'bookmarks', safeId), payload);
        migrated += 1;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    }

    const cloudReminderKeys = new Set(cloudReminders.map((r) => `${r.title}::${r.dueAt || ''}`));
    for (const rem of localReminders) {
      if (cloudReminderKeys.has(`${rem.title}::${rem.dueAt || ''}`)) continue;
      const remId = `rem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const path = `users/${uid}/reminders/${remId}`;
      try {
        const payload: Record<string, unknown> = {
          id: remId,
          ownerId: uid,
          title: rem.title.trim().slice(0, 160),
          completed: Boolean(rem.completed),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (rem.notes?.trim()) payload.notes = rem.notes.trim().slice(0, 600);
        if (rem.dueAt?.trim()) payload.dueAt = rem.dueAt.trim().slice(0, 40);
        if (rem.encyclopediaId?.trim()) payload.encyclopediaId = rem.encyclopediaId.trim().slice(0, 64);
        await setDoc(doc(db, 'users', uid, 'reminders', remId), payload);
        migrated += 1;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    }

    setLocalBookmarks([]);
    setLocalReminders([]);
    return migrated;
  }, [isCloudSynced, uid, localBookmarks, cloudBookmarks, localReminders, cloudReminders]);

  const isBookmarked = useCallback(
    (encyclopediaId: string, branchId?: string) => {
      const targetId = makeSafeBookmarkId(encyclopediaId, branchId);
      return bookmarks.some((b) => b.id === targetId);
    },
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    async (encyclopediaId: string, branchId?: string) => {
      if (!requireSignedInForFeature('bookmark')) return;
      const targetId = makeSafeBookmarkId(encyclopediaId, branchId);

      if (isCloudSynced && uid) {
        const [{ db, handleFirestoreError }, { deleteDoc, doc, serverTimestamp, setDoc }] =
          await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
        const exists = cloudBookmarks.some((b) => b.id === targetId);
        const docPath = `users/${uid}/bookmarks/${targetId}`;
        try {
          if (exists) {
            await deleteDoc(doc(db, 'users', uid, 'bookmarks', targetId));
          } else {
            const payload: Record<string, unknown> = {
              id: targetId,
              ownerId: uid,
              type: branchId ? 'branch' : 'encyclopedia',
              encyclopediaId: encyclopediaId.slice(0, 64),
              createdAt: serverTimestamp(),
            };
            if (branchId) payload.branchId = branchId.slice(0, 80);
            await setDoc(doc(db, 'users', uid, 'bookmarks', targetId), payload);
          }
        } catch (err) {
          handleFirestoreError(err, exists ? OperationType.DELETE : OperationType.CREATE, docPath);
        }
        return;
      }

      setLocalBookmarks((prev) => {
        const exists = prev.some((b) => b.id === targetId);
        if (exists) {
          return prev.filter((b) => b.id !== targetId);
        }
        const next: LocalBookmark = {
          id: targetId,
          type: branchId ? 'branch' : 'encyclopedia',
          encyclopediaId,
          branchId,
          savedAt: new Date().toISOString(),
        };
        return [next, ...prev];
      });
    },
    [isCloudSynced, uid, cloudBookmarks]
  );

  const clearBookmarks = useCallback(async () => {
    if (isCloudSynced && uid) {
      const [{ db, handleFirestoreError }, { deleteDoc, doc }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      for (const b of cloudBookmarks) {
        const docPath = `users/${uid}/bookmarks/${b.id}`;
        try {
          await deleteDoc(doc(db, 'users', uid, 'bookmarks', b.id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, docPath);
        }
      }
      return;
    }
    setLocalBookmarks([]);
  }, [isCloudSynced, uid, cloudBookmarks]);

  // Personal Reminders CRUD
  const addReminder = useCallback(
    async (input: {
      title: string;
      notes?: string;
      dueAt?: string;
      encyclopediaId?: string;
    }) => {
      const cleanTitle = input.title.trim().slice(0, 160);
      if (!cleanTitle) return;
      const remId = `rem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

      if (isCloudSynced && uid) {
        const [{ db, handleFirestoreError }, { doc, serverTimestamp, setDoc }] = await Promise.all([
          loadFirebaseCore(),
          loadFirebaseFirestore(),
        ]);
        const docPath = `users/${uid}/reminders/${remId}`;
        const payload: Record<string, unknown> = {
          id: remId,
          ownerId: uid,
          title: cleanTitle,
          completed: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (input.notes?.trim()) payload.notes = input.notes.trim().slice(0, 600);
        if (input.dueAt?.trim()) payload.dueAt = input.dueAt.trim().slice(0, 40);
        if (input.encyclopediaId?.trim()) {
          payload.encyclopediaId = input.encyclopediaId.trim().slice(0, 64);
        }
        try {
          await setDoc(doc(db, 'users', uid, 'reminders', remId), payload);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, docPath);
        }
        return;
      }

      const now = new Date().toISOString();
      const next: ReminderItem = {
        id: remId,
        title: cleanTitle,
        notes: input.notes?.trim() ? input.notes.trim().slice(0, 600) : undefined,
        dueAt: input.dueAt?.trim() ? input.dueAt.trim().slice(0, 40) : undefined,
        completed: false,
        encyclopediaId: input.encyclopediaId?.trim() || undefined,
        createdAt: now,
        updatedAt: now,
      };
      setLocalReminders((prev) => [next, ...prev]);
    },
    [isCloudSynced, uid]
  );

  const updateReminder = useCallback(
    async (
      id: string,
      patch: {
        title: string;
        notes?: string;
        dueAt?: string;
        encyclopediaId?: string;
      }
    ) => {
      const cleanTitle = patch.title.trim().slice(0, 160);
      if (!cleanTitle) return;

      if (isCloudSynced && uid) {
        const [{ db, handleFirestoreError }, { doc, serverTimestamp, updateDoc }] =
          await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
        const docPath = `users/${uid}/reminders/${id}`;
        try {
          await updateDoc(doc(db, 'users', uid, 'reminders', id), {
            title: cleanTitle,
            notes: patch.notes?.trim().slice(0, 600) || '',
            dueAt: patch.dueAt?.trim().slice(0, 40) || '',
            encyclopediaId: patch.encyclopediaId?.trim().slice(0, 64) || '',
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, docPath);
        }
        return;
      }

      setLocalReminders((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                title: cleanTitle,
                notes: patch.notes?.trim() || undefined,
                dueAt: patch.dueAt?.trim() || undefined,
                encyclopediaId: patch.encyclopediaId?.trim() || undefined,
                updatedAt: new Date().toISOString(),
              }
            : item
        )
      );
    },
    [isCloudSynced, uid]
  );

  const toggleReminderCompleted = useCallback(
    async (id: string) => {
      const currentItem = reminders.find((r) => r.id === id);
      if (!currentItem) return;

      if (isCloudSynced && uid) {
        const [{ db, handleFirestoreError }, { doc, serverTimestamp, updateDoc }] =
          await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
        const docPath = `users/${uid}/reminders/${id}`;
        try {
          await updateDoc(doc(db, 'users', uid, 'reminders', id), {
            completed: !currentItem.completed,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, docPath);
        }
        return;
      }

      setLocalReminders((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, completed: !item.completed, updatedAt: new Date().toISOString() }
            : item
        )
      );
    },
    [isCloudSynced, uid, reminders]
  );

  const deleteReminder = useCallback(
    async (id: string) => {
      if (isCloudSynced && uid) {
        const [{ db, handleFirestoreError }, { deleteDoc, doc }] = await Promise.all([
          loadFirebaseCore(),
          loadFirebaseFirestore(),
        ]);
        const docPath = `users/${uid}/reminders/${id}`;
        try {
          await deleteDoc(doc(db, 'users', uid, 'reminders', id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, docPath);
        }
        return;
      }

      setLocalReminders((prev) => prev.filter((item) => item.id !== id));
    },
    [isCloudSynced, uid]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      locale,
      setLocale,
      setLang,
      toggleLang,
      theme,
      setTheme,
      toggleTheme,
      readingScale,
      setReadingScale,
      zoomStep,
      setZoomStep,
      t: TRANSLATIONS[lang],
      uiStrings: MULTI_LOCALE_STRINGS[locale],
      route,
      isEmbedMode,
      navigate,
      navigateByHref,
      canGoBack,
      canGoForward,
      goBack,
      goForward,
      goHome,
      bookmarks,
      isCloudSynced,
      pendingLocalMigrationCount,
      migrateLocalToCloud,
      isBookmarked,
      toggleBookmark,
      clearBookmarks,
      reminders,
      addReminder,
      updateReminder,
      toggleReminderCompleted,
      deleteReminder,
    }),
    [
      lang,
      locale,
      setLocale,
      setLang,
      toggleLang,
      theme,
      setTheme,
      toggleTheme,
      readingScale,
      setReadingScale,
      zoomStep,
      setZoomStep,
      route,
      isEmbedMode,
      navigate,
      navigateByHref,
      canGoBack,
      canGoForward,
      goBack,
      goForward,
      goHome,
      bookmarks,
      isCloudSynced,
      pendingLocalMigrationCount,
      migrateLocalToCloud,
      isBookmarked,
      toggleBookmark,
      clearBookmarks,
      reminders,
      addReminder,
      updateReminder,
      toggleReminderCompleted,
      deleteReminder,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
