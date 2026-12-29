import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { Timestamp } from 'firebase/firestore';
import { ENCYCLOPEDIAS } from '../data/encyclopedias';
import { OFFICIAL_LOGO_SRC } from '../components/BrandMark';
import {
  isFirebaseCoreLoaded,
  loadFirebaseCore,
  loadFirebaseFirestore,
  OperationType,
} from '../lib/firebaseLazy';
import {
  detectDeviceType,
  getAgeGroupFromBirthDate,
  guessCountryFromTimezone,
} from '../lib/demographics';
import { useAuth } from './AuthContext';
import type {
  CmsBackupPayload,
  CmsBlock,
  CmsButtonConfig,
  CmsMediaRecord,
  CmsMenuConfig,
  CmsPageRecord,
  CmsRevisionRecord,
  CmsSiteSettings,
  CmsThemeConfig,
  ContentStatus,
  RightsStatus,
} from '../types/zahed';
import { resolvePublicAssetUrl } from '../lib/publicAssetUrl';

export const DEFAULT_HERO_MANIFESTO_BG_SRC = resolvePublicAssetUrl('assets/aistudio/hero_manifesto_bg.webp');

export const DEFAULT_ANDROID_APK_URL =
  'https://github.com/Toptube/Alzahid-/releases/download/android-latest/Al-Zahid-Android.apk';
export const DEFAULT_WINDOWS_EXE_URL =
  'https://github.com/Toptube/Alzahid-/releases/download/desktop-latest/Al-Zahid-Windows-Setup.exe';
export const DEFAULT_WINDOWS_PORTABLE_URL =
  'https://github.com/Toptube/Alzahid-/releases/download/desktop-latest/Al-Zahid-Windows-Portable.exe';
export const DEFAULT_LINUX_APPIMAGE_URL =
  'https://github.com/Toptube/Alzahid-/releases/download/desktop-latest/Al-Zahid-Linux.AppImage';
export const DEFAULT_LINUX_DEB_URL =
  'https://github.com/Toptube/Alzahid-/releases/download/desktop-latest/Al-Zahid-Linux.deb';

export const DEFAULT_CMS_THEME: CmsThemeConfig = {
  petrol: '#123b46',
  gold: '#c6a15b',
  olive: '#55603a',
  dayCanvas: '#f4efe4',
  nightCanvas: '#102a3a',
  fontDisplayAr: '"Amiri", "Cairo", Georgia, serif',
  fontBodyAr: '"Cairo", system-ui, -apple-system, sans-serif',
  fontDisplayEn: '"Cairo", system-ui, -apple-system, sans-serif',
  fontBodyEn: '"Cairo", system-ui, -apple-system, sans-serif',
  logoUrl: OFFICIAL_LOGO_SRC,
  logoMediaId: '',
  preserveOriginalLogo: true,
  heroManifestoBgUrl: DEFAULT_HERO_MANIFESTO_BG_SRC,
  heroManifestoBgMediaId: '',
  heroManifestoBgVisible: true,
  heroManifestoBgOpacity: 0.16,
  androidApkUrl: DEFAULT_ANDROID_APK_URL,
  windowsExeUrl: DEFAULT_WINDOWS_EXE_URL,
  windowsPortableUrl: DEFAULT_WINDOWS_PORTABLE_URL,
  linuxAppImageUrl: DEFAULT_LINUX_APPIMAGE_URL,
  linuxDebUrl: DEFAULT_LINUX_DEB_URL,
};

export const DEFAULT_QUICK_LAUNCH_ORDER: string[] = [
  'quran',
  'tafsir',
  'audio',
  'hadith',
  'fiqh',
  'library',
  'community',
  'yaqeen',
  'buds-videos',
  'buds-yalla-nalab',
  'school-radio',
];

export const DEFAULT_TOUR_ORDER: string[] = [
  'quran',
  'hadith-qudsi',
  'hadith',
  'prophets',
  'seerah',
  'khatmah',
  'memorization',
  'radio',
  'scholars-compare',
  'fatwas',
  'fiqh',
  'inheritance',
  'zakah',
  'rare-audio',
  'aqidah',
  'duas-mustajab',
  'adhkar',
  'tazkiyah',
  'wisdom-sayings',
  'family-community',
  'yaqeen-tracks',
  'kids',
  'stories-world',
  'yalla-nalab',
  'school-radio',
  'library-studio',
  'rafiqi',
];

const DEFAULT_ENCYCLOPEDIA_ORDER: string[] = [...ENCYCLOPEDIAS]
  .sort((a, b) => a.order - b.order)
  .map((e) => e.id);

export const DEFAULT_CMS_MENU: CmsMenuConfig = {
  groupOrder: ['islamic', 'human', 'tools'],
  encyclopediaOrder: DEFAULT_ENCYCLOPEDIA_ORDER,
  hiddenEncyclopediaIds: [],
  encyclopediaLabels: {},
  quickLaunchOrder: DEFAULT_QUICK_LAUNCH_ORDER,
  hiddenQuickLaunchIds: [],
  quickLaunchLabels: {},
  tourOrder: DEFAULT_TOUR_ORDER,
  hiddenTourIds: [],
  tourLabels: {},
};

export const DEFAULT_CMS_SETTINGS: CmsSiteSettings = {
  theme: DEFAULT_CMS_THEME,
  menu: DEFAULT_CMS_MENU,
  globalButtons: [],
};

function formatTs(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  const ts = val as Timestamp;
  if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return new Date().toISOString();
}

function safeJsonParse<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== 'string' || !raw.trim()) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function parseCmsPageDoc(id: string, data: Record<string, unknown>): CmsPageRecord {
  return {
    id,
    slug: String(data.slug || id),
    pageType:
      data.pageType === 'home' || data.pageType === 'encyclopedia' ? data.pageType : 'custom',
    encyclopediaId: data.encyclopediaId ? String(data.encyclopediaId) : undefined,
    titleAr: String(data.titleAr || ''),
    titleEn: String(data.titleEn || ''),
    subtitleAr: String(data.subtitleAr || ''),
    subtitleEn: String(data.subtitleEn || ''),
    missionAr: String(data.missionAr || ''),
    missionEn: String(data.missionEn || ''),
    blocks: safeJsonParse<CmsBlock[]>(data.blocksJson, []),
    buttons: safeJsonParse<CmsButtonConfig[]>(data.buttonsJson, []),
    order: typeof data.order === 'number' ? data.order : 0,
    showInNav: Boolean(data.showInNav),
    status: (data.status as ContentStatus) || 'draft',
    rightsStatus: (data.rightsStatus as RightsStatus) || 'owned',
    reviewerNotes: data.reviewerNotes ? String(data.reviewerNotes) : undefined,
    authorId: String(data.authorId || ''),
    reviewerId: data.reviewerId ? String(data.reviewerId) : undefined,
    createdAt: formatTs(data.createdAt),
    updatedAt: formatTs(data.updatedAt),
  };
}

interface CmsContextValue {
  cmsLoading: boolean;
  settings: CmsSiteSettings;
  publishedPages: CmsPageRecord[];
  allPages: CmsPageRecord[]; // populated for staff
  mediaLibrary: CmsMediaRecord[];
  revisions: CmsRevisionRecord[];
  resolvedHeroManifestoBgUrl: string;
  resolvedLogoUrl: string;
  refreshPublicCms: () => Promise<void>;
  loadStaffCmsData: () => Promise<void>;
  getPublishedHomePage: () => CmsPageRecord | undefined;
  getPublishedEncyclopediaPage: (encyclopediaId: string) => CmsPageRecord | undefined;
  getPublishedCustomPage: (slug: string) => CmsPageRecord | undefined;
  saveSiteSettings: (next: CmsSiteSettings, revisionLabel: string) => Promise<void>;
  saveCmsPage: (page: CmsPageRecord, revisionLabel: string) => Promise<void>;
  reviewCmsPage: (
    pageId: string,
    decision: 'approved' | 'rejected',
    notes: string
  ) => Promise<void>;
  deleteCmsPage: (pageId: string) => Promise<void>;
  restoreRevision: (revision: CmsRevisionRecord) => Promise<void>;
  uploadCompressedMedia: (
    file: File,
    altAr?: string,
    altEn?: string
  ) => Promise<CmsMediaRecord>;
  deleteMediaItem: (mediaId: string) => Promise<void>;
  exportCmsBackup: () => CmsBackupPayload;
  importCmsBackup: (payload: CmsBackupPayload) => Promise<number>;
  trackRouteView: (pathKey: string) => void;
  trackClickEvent: (pathKey: string) => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

const CMS_OFFLINE_SNAPSHOT_KEY = 'zahed_cms_snapshot_v1';

function loadCachedCmsSnapshot(): {
  settings: CmsSiteSettings;
  publishedPages: CmsPageRecord[];
} | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CMS_OFFLINE_SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      settings?: CmsSiteSettings;
      publishedPages?: CmsPageRecord[];
    };
    if (!parsed || typeof parsed !== 'object') return null;
    const mergedMenu = { ...DEFAULT_CMS_MENU, ...(parsed.settings?.menu || {}) };
    if (Array.isArray(mergedMenu.groupOrder)) {
      mergedMenu.groupOrder = Array.from(new Set(mergedMenu.groupOrder));
    }
    if (Array.isArray(mergedMenu.encyclopediaOrder)) {
      mergedMenu.encyclopediaOrder = Array.from(
        new Set(mergedMenu.encyclopediaOrder.filter((id) => id !== 'quran-engineering'))
      );
    }
    const dedupButtons = Array.isArray(parsed.settings?.globalButtons)
      ? Array.from(
          new Map(parsed.settings.globalButtons.filter((b) => b && b.id).map((b) => [b.id, b])).values()
        )
      : [];
    const dedupPages = Array.isArray(parsed.publishedPages)
      ? Array.from(
          new Map(parsed.publishedPages.filter((p) => p && p.id).map((p) => [p.id, p])).values()
        )
      : [];
    return {
      settings: parsed.settings
        ? {
            ...DEFAULT_CMS_SETTINGS,
            ...parsed.settings,
            theme: {
              ...DEFAULT_CMS_THEME,
              ...(parsed.settings.theme || {}),
              androidApkUrl:
                parsed.settings.theme?.androidApkUrl?.trim() || DEFAULT_ANDROID_APK_URL,
              windowsExeUrl:
                parsed.settings.theme?.windowsExeUrl?.trim() || DEFAULT_WINDOWS_EXE_URL,
              windowsPortableUrl:
                parsed.settings.theme?.windowsPortableUrl?.trim() || DEFAULT_WINDOWS_PORTABLE_URL,
              linuxAppImageUrl:
                parsed.settings.theme?.linuxAppImageUrl?.trim() || DEFAULT_LINUX_APPIMAGE_URL,
              linuxDebUrl:
                parsed.settings.theme?.linuxDebUrl?.trim() || DEFAULT_LINUX_DEB_URL,
            },
            menu: mergedMenu,
            globalButtons: dedupButtons,
          }
        : DEFAULT_CMS_SETTINGS,
      publishedPages: dedupPages,
    };
  } catch {
    return null;
  }
}

function saveCachedCmsSnapshot(settings: CmsSiteSettings, publishedPages: CmsPageRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      CMS_OFFLINE_SNAPSHOT_KEY,
      JSON.stringify({ settings, publishedPages, savedAt: Date.now() })
    );
  } catch {
    // ignore quota errors
  }
}

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authReady, user, profile, role, isVerified, isSuperAdmin, writeAuditLog } = useAuth();
  const isStaffEditor = isVerified && (role === 'super_admin' || role === 'editor');
  const isStaffReviewer = isVerified && (role === 'super_admin' || role === 'reviewer');
  const canReadAllCms = isStaffEditor || isStaffReviewer;

  const initialSnap = useMemo(() => loadCachedCmsSnapshot(), []);
  const [cmsLoading, setCmsLoading] = useState(false);
  const [settings, setSettings] = useState<CmsSiteSettings>(
    initialSnap?.settings || DEFAULT_CMS_SETTINGS
  );
  const [publishedPages, setPublishedPages] = useState<CmsPageRecord[]>(
    initialSnap?.publishedPages || []
  );
  const [allPages, setAllPages] = useState<CmsPageRecord[]>([]);
  const [mediaLibrary, setMediaLibrary] = useState<CmsMediaRecord[]>([]);
  const [revisions, setRevisions] = useState<CmsRevisionRecord[]>([]);
  const [resolvedHeroManifestoBgUrl, setResolvedHeroManifestoBgUrl] = useState<string>('');
  const [resolvedLogoUrl, setResolvedLogoUrl] = useState<string>(OFFICIAL_LOGO_SRC);

  // Resolve hero manifesto background image & custom logo (supports direct URL or cms_media document ID)
  useEffect(() => {
    let cancelled = false;
    const directBg = settings.theme.heroManifestoBgUrl?.trim() || '';
    const bgMediaId = settings.theme.heroManifestoBgMediaId?.trim() || '';

    if (directBg) {
      setResolvedHeroManifestoBgUrl(directBg);
    } else if (bgMediaId && (Boolean(user) || isFirebaseCoreLoaded())) {
      void Promise.all([loadFirebaseCore(), loadFirebaseFirestore()])
        .then(([{ db }, { doc, getDoc }]) => getDoc(doc(db, 'cms_media', bgMediaId)))
        .then((snap) => {
          if (cancelled) return;
          if (snap.exists()) {
            const url = String(snap.data()?.url || '').trim();
            setResolvedHeroManifestoBgUrl(url);
          } else {
            setResolvedHeroManifestoBgUrl('');
          }
        })
        .catch(() => {
          if (!cancelled) setResolvedHeroManifestoBgUrl('');
        });
    } else {
      setResolvedHeroManifestoBgUrl('');
    }

    const directLogo = settings.theme.logoUrl?.trim() || '';
    const logoMediaId = settings.theme.logoMediaId?.trim() || '';
    if (
      logoMediaId &&
      (!directLogo || directLogo === OFFICIAL_LOGO_SRC) &&
      (Boolean(user) || isFirebaseCoreLoaded())
    ) {
      void Promise.all([loadFirebaseCore(), loadFirebaseFirestore()])
        .then(([{ db }, { doc, getDoc }]) => getDoc(doc(db, 'cms_media', logoMediaId)))
        .then((snap) => {
          if (cancelled) return;
          if (snap.exists()) {
            const url = String(snap.data()?.url || '').trim();
            setResolvedLogoUrl(url || OFFICIAL_LOGO_SRC);
          } else {
            setResolvedLogoUrl(directLogo || OFFICIAL_LOGO_SRC);
          }
        })
        .catch(() => {
          if (!cancelled) setResolvedLogoUrl(directLogo || OFFICIAL_LOGO_SRC);
        });
    } else {
      setResolvedLogoUrl(directLogo || OFFICIAL_LOGO_SRC);
    }

    return () => {
      cancelled = true;
    };
  }, [
    settings.theme.heroManifestoBgUrl,
    settings.theme.heroManifestoBgMediaId,
    settings.theme.logoUrl,
    settings.theme.logoMediaId,
    user,
  ]);

  // Apply dynamic visual design system tokens to :root whenever settings.theme changes
  useEffect(() => {
    const root = document.documentElement;
    const th = settings.theme;
    if (th.petrol && th.petrol !== DEFAULT_CMS_THEME.petrol) {
      root.style.setProperty('--zahed-petrol', th.petrol);
      root.style.setProperty('--accent-primary', th.petrol);
    } else {
      root.style.removeProperty('--zahed-petrol');
      root.style.removeProperty('--accent-primary');
    }

    if (th.gold && th.gold !== DEFAULT_CMS_THEME.gold) {
      root.style.setProperty('--zahed-gold', th.gold);
    } else {
      root.style.removeProperty('--zahed-gold');
    }

    if (th.olive && th.olive !== DEFAULT_CMS_THEME.olive && th.olive.toLowerCase() !== '#68734b') {
      root.style.setProperty('--zahed-olive', th.olive);
      root.style.setProperty('--accent-secondary', th.olive);
    } else {
      root.style.removeProperty('--zahed-olive');
      root.style.removeProperty('--accent-secondary');
    }

    if (th.fontDisplayAr && th.fontDisplayAr !== DEFAULT_CMS_THEME.fontDisplayAr) {
      root.style.setProperty('--font-display-ar', th.fontDisplayAr);
    } else {
      root.style.removeProperty('--font-display-ar');
    }

    if (th.fontBodyAr && th.fontBodyAr !== DEFAULT_CMS_THEME.fontBodyAr) {
      root.style.setProperty('--font-body-ar', th.fontBodyAr);
    } else {
      root.style.removeProperty('--font-body-ar');
    }

    if (th.fontDisplayEn && th.fontDisplayEn !== DEFAULT_CMS_THEME.fontDisplayEn) {
      root.style.setProperty('--font-display-en', th.fontDisplayEn);
    } else {
      root.style.removeProperty('--font-display-en');
    }

    if (th.fontBodyEn && th.fontBodyEn !== DEFAULT_CMS_THEME.fontBodyEn) {
      root.style.setProperty('--font-body-en', th.fontBodyEn);
    } else {
      root.style.removeProperty('--font-body-en');
    }
  }, [settings.theme]);

  const refreshPublicCms = useCallback(async () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setCmsLoading(false);
      return;
    }
    setCmsLoading(true);
    let latestSettings: CmsSiteSettings | null = null;
    let latestPages: CmsPageRecord[] | null = null;
    try {
      const [{ db }, { collection, doc, getDoc, getDocs, limit, query, where }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
      // 1. Site settings
      try {
        const settingsSnap = await getDoc(doc(db, 'cms_settings', 'site'));
        if (settingsSnap.exists()) {
          const data = settingsSnap.data();
          const rawParsedTheme = safeJsonParse<Partial<CmsThemeConfig>>(data.themeJson, {});
          const parsedTheme = {
            ...DEFAULT_CMS_THEME,
            ...rawParsedTheme,
            androidApkUrl:
              rawParsedTheme.androidApkUrl?.trim() || DEFAULT_ANDROID_APK_URL,
            windowsExeUrl:
              rawParsedTheme.windowsExeUrl?.trim() || DEFAULT_WINDOWS_EXE_URL,
            windowsPortableUrl:
              rawParsedTheme.windowsPortableUrl?.trim() || DEFAULT_WINDOWS_PORTABLE_URL,
            linuxAppImageUrl:
              rawParsedTheme.linuxAppImageUrl?.trim() || DEFAULT_LINUX_APPIMAGE_URL,
            linuxDebUrl:
              rawParsedTheme.linuxDebUrl?.trim() || DEFAULT_LINUX_DEB_URL,
          };
          const parsedMenu = {
            ...DEFAULT_CMS_MENU,
            ...safeJsonParse<Partial<CmsMenuConfig>>(data.menuJson, {}),
          };
          if (Array.isArray(parsedMenu.encyclopediaOrder)) {
            const nextOrder = [...parsedMenu.encyclopediaOrder];
            if (!nextOrder.includes('yaqeen')) {
              const fiqhIdx = nextOrder.indexOf('fiqh');
              if (fiqhIdx >= 0) {
                nextOrder.splice(fiqhIdx + 1, 0, 'yaqeen');
              } else {
                nextOrder.splice(5, 0, 'yaqeen');
              }
            }
            if (!nextOrder.includes('miracles')) {
              const yaqeenIdx = nextOrder.indexOf('yaqeen');
              if (yaqeenIdx >= 0) {
                nextOrder.splice(yaqeenIdx + 1, 0, 'miracles');
              } else {
                nextOrder.push('miracles');
              }
            }
            if (!nextOrder.includes('signs-of-hour')) {
              const miraclesIdx = nextOrder.indexOf('miracles');
              if (miraclesIdx >= 0) {
                nextOrder.splice(miraclesIdx + 1, 0, 'signs-of-hour');
              } else {
                nextOrder.push('signs-of-hour');
              }
            }
            if (!nextOrder.includes('mother')) {
              const womanIdx = nextOrder.indexOf('woman');
              if (womanIdx >= 0) {
                nextOrder.splice(womanIdx + 1, 0, 'mother');
              } else {
                nextOrder.push('mother');
              }
            }
            // Enforce canonical placement: Quran -> Tafsir -> Rare Recitations & Ibtihalat (audio) -> Adhkar -> Hadith -> Prophets -> Seerah
            // Also strip deprecated standalone 'quran-engineering' (now integrated inside 'miracles')
            const filtered = nextOrder.filter(
              (id) =>
                id !== 'audio' &&
                id !== 'adhkar' &&
                id !== 'prophets' &&
                id !== 'seerah' &&
                id !== 'quran-engineering'
            );
            const tafsirIdx = filtered.indexOf('tafsir');
            if (tafsirIdx >= 0) {
              filtered.splice(tafsirIdx + 1, 0, 'audio', 'adhkar');
            } else {
              filtered.splice(Math.min(2, filtered.length), 0, 'audio', 'adhkar');
            }
            const newHadithIdx = filtered.indexOf('hadith');
            if (newHadithIdx >= 0) {
              filtered.splice(newHadithIdx + 1, 0, 'prophets', 'seerah');
            } else {
              filtered.push('prophets', 'seerah');
            }
            parsedMenu.encyclopediaOrder = Array.from(new Set(filtered));
          }
          if (Array.isArray(parsedMenu.groupOrder)) {
            parsedMenu.groupOrder = Array.from(new Set(parsedMenu.groupOrder));
          }
          const rawButtons = safeJsonParse<CmsButtonConfig[]>(data.buttonsJson, []);
          const parsedButtons = Array.isArray(rawButtons)
            ? Array.from(
                new Map(rawButtons.filter((b) => b && b.id).map((b) => [b.id, b])).values()
              )
            : [];
          latestSettings = {
            theme: parsedTheme,
            menu: parsedMenu,
            globalButtons: parsedButtons,
            updatedBy: data.updatedBy ? String(data.updatedBy) : undefined,
            updatedAt: formatTs(data.updatedAt),
          };
          setSettings(latestSettings);
        }
      } catch (err) {
        console.warn('CMS settings load fallback to defaults:', err);
      }

      // 2. Published + rights-cleared pages (single equality query to avoid composite index requirements)
      try {
        const pagesQuery = query(
          collection(db, 'cms_pages'),
          where('status', '==', 'published'),
          limit(100)
        );
        const snap = await getDocs(pagesQuery);
        const list = snap.docs
          .map((d) => parseCmsPageDoc(d.id, d.data() as Record<string, unknown>))
          .filter((p) => p.rightsStatus !== 'needs_permission')
          .sort((a, b) => a.order - b.order);
        latestPages = list;
        setPublishedPages(list);
      } catch (err) {
        console.warn('CMS published pages load skipped:', err);
      }

      if (latestSettings || latestPages) {
        const prevSnap = loadCachedCmsSnapshot();
        saveCachedCmsSnapshot(
          latestSettings || prevSnap?.settings || DEFAULT_CMS_SETTINGS,
          latestPages || prevSnap?.publishedPages || []
        );
      }
    } finally {
      setCmsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Only pull remote CMS Firestore docs AFTER Firebase lazy init or user hydration (never during initial paint)
    const shouldSyncRemote = Boolean(user) || isFirebaseCoreLoaded();
    if (shouldSyncRemote) {
      void refreshPublicCms();
    }
    const onOnline = () => {
      if (Boolean(user) || isFirebaseCoreLoaded()) {
        void refreshPublicCms();
      }
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [refreshPublicCms, user]);

  const loadStaffCmsData = useCallback(async () => {
    if (!canReadAllCms) return;
    const [{ db, handleFirestoreError }, { collection, getDocs, limit, orderBy, query }] =
      await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);
    try {
      const [pagesSnap, mediaSnap, revSnap] = await Promise.all([
        getDocs(query(collection(db, 'cms_pages'), limit(100))),
        getDocs(query(collection(db, 'cms_media'), orderBy('createdAt', 'desc'), limit(60))),
        getDocs(query(collection(db, 'cms_revisions'), orderBy('createdAt', 'desc'), limit(40))),
      ]);

      const parsedPages = pagesSnap.docs
        .map((d) => parseCmsPageDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => a.order - b.order);
      setAllPages(parsedPages);

      setMediaLibrary(
        mediaSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name || ''),
            altAr: data.altAr ? String(data.altAr) : undefined,
            altEn: data.altEn ? String(data.altEn) : undefined,
            url: String(data.url || ''),
            mimeType: String(data.mimeType || 'image/webp'),
            originalKB: Number(data.originalKB || 0),
            compressedKB: Number(data.compressedKB || 0),
            width: Number(data.width || 0),
            height: Number(data.height || 0),
            storageType:
              (data.storageType as CmsMediaRecord['storageType']) || 'compressed_inline',
            uploadedBy: String(data.uploadedBy || ''),
            createdAt: formatTs(data.createdAt),
          };
        })
      );

      setRevisions(
        revSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            targetType: data.targetType === 'settings' ? 'settings' : 'page',
            targetId: String(data.targetId || ''),
            label: String(data.label || ''),
            snapshotJson: String(data.snapshotJson || '{}'),
            actorUid: String(data.actorUid || ''),
            actorEmail: String(data.actorEmail || ''),
            createdAt: formatTs(data.createdAt),
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'cms_pages|cms_media|cms_revisions');
    }
  }, [canReadAllCms]);

  // =========================================================================
  // QUOTA-EFFICIENT MEMBER ANALYTICS BATCHING
  // =========================================================================
  const pendingViewsRef = useRef(0);
  const pendingClicksRef = useRef(0);
  const lastPathRef = useRef('home');
  const topPathsRef = useRef<Record<string, number>>({});
  const flushTimerRef = useRef<number | null>(null);
  const sessionInitializedRef = useRef(false);

  const flushAnalytics = useCallback(async () => {
    if (!authReady || !user || !isVerified) return;
    if (pendingViewsRef.current === 0 && pendingClicksRef.current === 0) return;

    const [{ db }, { doc, getDoc, serverTimestamp, setDoc, updateDoc }] = await Promise.all([
      loadFirebaseCore(),
      loadFirebaseFirestore(),
    ]);

    const dateKey = new Date().toISOString().slice(0, 10);
    const sessionId = `sess_${user.uid.slice(0, 20)}_${dateKey.replace(/-/g, '')}`;
    const docRef = doc(db, 'analytics_sessions', sessionId);

    const deltaViews = pendingViewsRef.current;
    const deltaClicks = pendingClicksRef.current;
    pendingViewsRef.current = 0;
    pendingClicksRef.current = 0;

    const country = (profile?.country || guessCountryFromTimezone()).slice(0, 80);
    const gender = profile?.gender || 'unknown';
    const ageGroup = getAgeGroupFromBirthDate(profile?.birthDate);
    const deviceType = detectDeviceType();

    try {
      const existingSnap = await getDoc(docRef);
      if (existingSnap.exists()) {
        const d = existingSnap.data();
        const mergedPaths = {
          ...safeJsonParse<Record<string, number>>(d.topPathsJson, {}),
        };
        Object.entries(topPathsRef.current).forEach(([k, count]) => {
          mergedPaths[k] = (mergedPaths[k] || 0) + count;
        });
        topPathsRef.current = {};

        // Keep top 15 paths to stay well within 2000-byte limit
        const trimmedPaths: Record<string, number> = {};
        Object.entries(mergedPaths)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 15)
          .forEach(([k, v]) => {
            trimmedPaths[k] = v;
          });

        await updateDoc(docRef, {
          country,
          gender,
          ageGroup,
          deviceType,
          pageViews: Math.min(100000, Number(d.pageViews || 0) + deltaViews),
          clicks: Math.min(100000, Number(d.clicks || 0) + deltaClicks),
          lastPath: lastPathRef.current.slice(0, 120),
          topPathsJson: JSON.stringify(trimmedPaths).slice(0, 2000),
          updatedAt: serverTimestamp(),
        });
      } else {
        const initialPaths = { ...topPathsRef.current };
        topPathsRef.current = {};
        await setDoc(docRef, {
          id: sessionId,
          ownerId: user.uid,
          dateKey,
          country,
          gender,
          ageGroup,
          deviceType,
          pageViews: Math.min(100000, Math.max(1, deltaViews)),
          clicks: Math.min(100000, deltaClicks),
          lastPath: lastPathRef.current.slice(0, 120),
          topPathsJson: JSON.stringify(initialPaths).slice(0, 2000),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      sessionInitializedRef.current = true;
    } catch {
      // Analytics is non-blocking; never disrupt user browsing
    }
  }, [authReady, user, isVerified, profile]);

  const scheduleAnalyticsFlush = useCallback(() => {
    if (flushTimerRef.current !== null) return;
    flushTimerRef.current = window.setTimeout(() => {
      flushTimerRef.current = null;
      flushAnalytics();
    }, 6000);
  }, [flushAnalytics]);

  const trackRouteView = useCallback(
    (pathKey: string) => {
      const cleanKey = pathKey.slice(0, 60) || 'home';
      pendingViewsRef.current += 1;
      lastPathRef.current = cleanKey;
      topPathsRef.current[cleanKey] = (topPathsRef.current[cleanKey] || 0) + 1;
      scheduleAnalyticsFlush();
    },
    [scheduleAnalyticsFlush]
  );

  const trackClickEvent = useCallback(
    (pathKey: string) => {
      pendingClicksRef.current += 1;
      if (pathKey) lastPathRef.current = pathKey.slice(0, 60);
      scheduleAnalyticsFlush();
    },
    [scheduleAnalyticsFlush]
  );

  useEffect(() => {
    return () => {
      if (flushTimerRef.current !== null) {
        window.clearTimeout(flushTimerRef.current);
      }
    };
  }, []);

  // =========================================================================
  // CMS WRITE OPERATIONS (AUTO-REVISION + AUDIT LOG)
  // =========================================================================

  const writeRevision = useCallback(
    async (targetType: 'page' | 'settings', targetId: string, label: string, snapshotObj: unknown) => {
      if (!user || !user.email || !isStaffEditor) return;
      const [{ db, handleFirestoreError }, { doc, serverTimestamp, setDoc }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      const revId = `rev_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const revPath = `cms_revisions/${revId}`;
      try {
        await setDoc(doc(db, 'cms_revisions', revId), {
          id: revId,
          targetType,
          targetId: targetId.slice(0, 128),
          label: label.slice(0, 200),
          snapshotJson: JSON.stringify(snapshotObj).slice(0, 259000),
          actorUid: user.uid,
          actorEmail: user.email.trim().toLowerCase().slice(0, 254),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, revPath);
      }
    },
    [user, isStaffEditor]
  );

  const saveSiteSettings = useCallback(
    async (next: CmsSiteSettings, revisionLabel: string) => {
      if (!user || !user.email || !isStaffEditor) return;
      const [{ db, handleFirestoreError }, { doc, serverTimestamp, setDoc }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      const docPath = 'cms_settings/site';
      try {
        await writeRevision('settings', 'site', revisionLabel, settings);

        await setDoc(doc(db, 'cms_settings', 'site'), {
          id: 'site',
          themeJson: JSON.stringify(next.theme).slice(0, 15900),
          menuJson: JSON.stringify(next.menu).slice(0, 31900),
          buttonsJson: JSON.stringify(next.globalButtons).slice(0, 31900),
          updatedBy: user.email.trim().toLowerCase().slice(0, 254),
          updatedAt: serverTimestamp(),
        });

        await writeAuditLog({
          action: 'update_cms_settings',
          targetCollection: 'cms_settings',
          targetId: 'site',
          summary: revisionLabel.slice(0, 400),
        });

        setSettings({
          ...next,
          updatedBy: user.email.toLowerCase(),
          updatedAt: new Date().toISOString(),
        });
        await loadStaffCmsData();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, docPath);
      }
    },
    [user, isStaffEditor, settings, writeRevision, writeAuditLog, loadStaffCmsData]
  );

  const saveCmsPage = useCallback(
    async (page: CmsPageRecord, revisionLabel: string) => {
      if (!user || !user.email || !isStaffEditor) return;
      const [{ db, handleFirestoreError }, { doc, getDoc, serverTimestamp, setDoc, updateDoc }] =
        await Promise.all([loadFirebaseCore(), loadFirebaseFirestore()]);

      const safeStatus: ContentStatus =
        page.status === 'published' && page.rightsStatus === 'needs_permission'
          ? 'draft'
          : isSuperAdmin
            ? page.status
            : page.status === 'published' || page.status === 'approved'
              ? 'in_review'
              : page.status;

      const safeId = page.id.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 128);
      const safeSlug = page.slug.replace(/[^a-zA-Z0-9_\-]/g, '-').toLowerCase().slice(0, 80);
      const docRef = doc(db, 'cms_pages', safeId);
      const docPath = `cms_pages/${safeId}`;

      try {
        const existingSnap = await getDoc(docRef);
        if (existingSnap.exists()) {
          const prevParsed = parseCmsPageDoc(
            safeId,
            existingSnap.data() as Record<string, unknown>
          );
          await writeRevision('page', safeId, revisionLabel, prevParsed);

          const updatePayload: Record<string, unknown> = {
            slug: safeSlug,
            pageType: page.pageType,
            titleAr: page.titleAr.trim().slice(0, 200) || 'صفحة بدون عنوان',
            titleEn: page.titleEn.trim().slice(0, 200),
            subtitleAr: page.subtitleAr.trim().slice(0, 400),
            subtitleEn: page.subtitleEn.trim().slice(0, 400),
            missionAr: page.missionAr.trim().slice(0, 1600),
            missionEn: page.missionEn.trim().slice(0, 1600),
            blocksJson: JSON.stringify(page.blocks || []).slice(0, 249000),
            buttonsJson: JSON.stringify(page.buttons || []).slice(0, 31900),
            order: Math.max(0, Math.min(10000, Number(page.order) || 0)),
            showInNav: Boolean(page.showInNav),
            status: safeStatus,
            rightsStatus: page.rightsStatus,
            updatedAt: serverTimestamp(),
          };
          if (page.encyclopediaId) {
            updatePayload.encyclopediaId = page.encyclopediaId.slice(0, 64);
          }
          await updateDoc(docRef, updatePayload);
        } else {
          const createPayload: Record<string, unknown> = {
            id: safeId,
            slug: safeSlug,
            pageType: page.pageType,
            titleAr: page.titleAr.trim().slice(0, 200) || 'صفحة بدون عنوان',
            titleEn: page.titleEn.trim().slice(0, 200),
            subtitleAr: page.subtitleAr.trim().slice(0, 400),
            subtitleEn: page.subtitleEn.trim().slice(0, 400),
            missionAr: page.missionAr.trim().slice(0, 1600),
            missionEn: page.missionEn.trim().slice(0, 1600),
            blocksJson: JSON.stringify(page.blocks || []).slice(0, 249000),
            buttonsJson: JSON.stringify(page.buttons || []).slice(0, 31900),
            order: Math.max(0, Math.min(10000, Number(page.order) || 0)),
            showInNav: Boolean(page.showInNav),
            status: safeStatus,
            rightsStatus: page.rightsStatus,
            authorId: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (page.encyclopediaId) {
            createPayload.encyclopediaId = page.encyclopediaId.slice(0, 64);
          }
          await setDoc(docRef, createPayload);
        }

        await writeAuditLog({
          action: existingSnap.exists() ? 'update_cms_page' : 'create_cms_page',
          targetCollection: 'cms_pages',
          targetId: safeId,
          summary: `${revisionLabel} (${safeStatus})`.slice(0, 400),
        });

        await Promise.all([refreshPublicCms(), loadStaffCmsData()]);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, docPath);
      }
    },
    [user, isStaffEditor, isSuperAdmin, writeRevision, writeAuditLog, refreshPublicCms, loadStaffCmsData]
  );

  const reviewCmsPage = useCallback(
    async (pageId: string, decision: 'approved' | 'rejected', notes: string) => {
      if (!user || !isStaffReviewer) return;
      const [{ db, handleFirestoreError }, { doc, serverTimestamp, updateDoc }] = await Promise.all(
        [loadFirebaseCore(), loadFirebaseFirestore()]
      );
      const docPath = `cms_pages/${pageId}`;
      try {
        await updateDoc(doc(db, 'cms_pages', pageId), {
          status: decision,
          reviewerId: user.uid,
          reviewerNotes: notes.trim().slice(0, 600),
          updatedAt: serverTimestamp(),
        });
        await writeAuditLog({
          action: `review_page_${decision}`,
          targetCollection: 'cms_pages',
          targetId: pageId,
          summary: `Reviewer marked page as ${decision}${notes ? `: ${notes}` : ''}`.slice(0, 400),
        });
        await Promise.all([refreshPublicCms(), loadStaffCmsData()]);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, docPath);
      }
    },
    [user, isStaffReviewer, writeAuditLog, refreshPublicCms, loadStaffCmsData]
  );

  const deleteCmsPage = useCallback(
    async (pageId: string) => {
      if (!isSuperAdmin) return;
      const [{ db, handleFirestoreError }, { deleteDoc, doc }] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
      ]);
      const docPath = `cms_pages/${pageId}`;
      try {
        await deleteDoc(doc(db, 'cms_pages', pageId));
        await writeAuditLog({
          action: 'delete_cms_page',
          targetCollection: 'cms_pages',
          targetId: pageId,
          summary: `Deleted CMS page ${pageId}`,
        });
        await Promise.all([refreshPublicCms(), loadStaffCmsData()]);
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, docPath);
      }
    },
    [isSuperAdmin, writeAuditLog, refreshPublicCms, loadStaffCmsData]
  );

  const restoreRevision = useCallback(
    async (revision: CmsRevisionRecord) => {
      if (!isStaffEditor) return;
      if (revision.targetType === 'settings') {
        const parsed = safeJsonParse<CmsSiteSettings | null>(revision.snapshotJson, null);
        if (!parsed) return;
        await saveSiteSettings(parsed, `استرجاع نسخة: ${revision.label}`);
        return;
      }
      const parsedPage = safeJsonParse<CmsPageRecord | null>(revision.snapshotJson, null);
      if (!parsedPage) return;
      await saveCmsPage(parsedPage, `استرجاع نسخة: ${revision.label}`);
    },
    [isStaffEditor, saveSiteSettings, saveCmsPage]
  );

  const uploadCompressedMedia = useCallback(
    async (file: File, altAr = '', altEn = ''): Promise<CmsMediaRecord> => {
      if (!user || !user.email || !isStaffEditor) {
        throw new Error('Unauthorized media upload');
      }
      const [
        { db, handleFirestoreError },
        { doc, serverTimestamp, setDoc },
        { compressAndUploadCmsMedia },
      ] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
        import('../lib/imageCompressor'),
      ]);
      const { url, storageType, stats } = await compressAndUploadCmsMedia(file);
      const mediaId = `med_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const mediaPath = `cms_media/${mediaId}`;

      const payload: Record<string, unknown> = {
        id: mediaId,
        name: file.name.slice(0, 160),
        altAr: altAr.trim().slice(0, 240),
        altEn: altEn.trim().slice(0, 240),
        url: url.slice(0, 219000),
        mimeType: stats.mimeType.slice(0, 64),
        originalKB: stats.originalKB,
        compressedKB: stats.compressedKB,
        width: stats.width,
        height: stats.height,
        storageType,
        uploadedBy: user.email.trim().toLowerCase().slice(0, 254),
        createdAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'cms_media', mediaId), payload);
        await writeAuditLog({
          action: 'upload_cms_media',
          targetCollection: 'cms_media',
          targetId: mediaId,
          summary: `Uploaded compressed image ${file.name} (${stats.originalKB}KB -> ${stats.compressedKB}KB)`,
        });
        await loadStaffCmsData();
        return {
          id: mediaId,
          name: file.name.slice(0, 160),
          altAr,
          altEn,
          url,
          mimeType: stats.mimeType,
          originalKB: stats.originalKB,
          compressedKB: stats.compressedKB,
          width: stats.width,
          height: stats.height,
          storageType,
          uploadedBy: user.email.toLowerCase(),
          createdAt: new Date().toISOString(),
        };
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, mediaPath);
      }
    },
    [user, isStaffEditor, writeAuditLog, loadStaffCmsData]
  );

  const deleteMediaItem = useCallback(
    async (mediaId: string) => {
      if (!isSuperAdmin || !mediaId) return;
      const [
        { db, handleFirestoreError },
        { deleteDoc, doc, getDoc },
        { deleteFirebaseStorageUrlIfPossible },
      ] = await Promise.all([
        loadFirebaseCore(),
        loadFirebaseFirestore(),
        import('../lib/imageCompressor'),
      ]);
      const docPath = `cms_media/${mediaId}`;
      try {
        const existingSnap = await getDoc(doc(db, 'cms_media', mediaId));
        if (existingSnap.exists()) {
          const oldUrl = String(existingSnap.data()?.url || '');
          await deleteFirebaseStorageUrlIfPossible(oldUrl);
        }
        await deleteDoc(doc(db, 'cms_media', mediaId));
        await writeAuditLog({
          action: 'delete_cms_media',
          targetCollection: 'cms_media',
          targetId: mediaId,
          summary: `Deleted media asset ${mediaId}`,
        });
        await loadStaffCmsData();
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, docPath);
      }
    },
    [isSuperAdmin, writeAuditLog, loadStaffCmsData]
  );

  const exportCmsBackup = useCallback((): CmsBackupPayload => {
    return {
      version: 3,
      exportedAt: new Date().toISOString(),
      exportedBy: user?.email || 'admin',
      settings,
      pages: allPages.length > 0 ? allPages : publishedPages,
    };
  }, [user, settings, allPages, publishedPages]);

  const importCmsBackup = useCallback(
    async (payload: CmsBackupPayload): Promise<number> => {
      if (!isSuperAdmin) return 0;
      let count = 0;
      if (payload.settings) {
        await saveSiteSettings(payload.settings, 'استيراد إعدادات من نسخة احتياطية JSON');
        count += 1;
      }
      if (Array.isArray(payload.pages)) {
        for (const p of payload.pages) {
          if (p && p.id && p.slug && p.titleAr) {
            await saveCmsPage(p, `استيراد صفحة ${p.slug} من نسخة احتياطية JSON`);
            count += 1;
          }
        }
      }
      return count;
    },
    [isSuperAdmin, saveSiteSettings, saveCmsPage]
  );

  const getPublishedHomePage = useCallback(
    () => publishedPages.find((p) => p.pageType === 'home'),
    [publishedPages]
  );

  const getPublishedEncyclopediaPage = useCallback(
    (encyclopediaId: string) =>
      publishedPages.find(
        (p) => p.pageType === 'encyclopedia' && p.encyclopediaId === encyclopediaId
      ),
    [publishedPages]
  );

  const getPublishedCustomPage = useCallback(
    (slug: string) =>
      publishedPages.find((p) => p.pageType === 'custom' && p.slug === slug),
    [publishedPages]
  );

  const value = useMemo<CmsContextValue>(
    () => ({
      cmsLoading,
      settings,
      publishedPages,
      allPages,
      mediaLibrary,
      revisions,
      resolvedHeroManifestoBgUrl,
      resolvedLogoUrl,
      refreshPublicCms,
      loadStaffCmsData,
      getPublishedHomePage,
      getPublishedEncyclopediaPage,
      getPublishedCustomPage,
      saveSiteSettings,
      saveCmsPage,
      reviewCmsPage,
      deleteCmsPage,
      restoreRevision,
      uploadCompressedMedia,
      deleteMediaItem,
      exportCmsBackup,
      importCmsBackup,
      trackRouteView,
      trackClickEvent,
    }),
    [
      cmsLoading,
      settings,
      publishedPages,
      allPages,
      mediaLibrary,
      revisions,
      resolvedHeroManifestoBgUrl,
      resolvedLogoUrl,
      refreshPublicCms,
      loadStaffCmsData,
      getPublishedHomePage,
      getPublishedEncyclopediaPage,
      getPublishedCustomPage,
      saveSiteSettings,
      saveCmsPage,
      reviewCmsPage,
      deleteCmsPage,
      restoreRevision,
      uploadCompressedMedia,
      deleteMediaItem,
      exportCmsBackup,
      importCmsBackup,
      trackRouteView,
      trackClickEvent,
    ]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
};

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used inside CmsProvider');
  }
  return ctx;
}
