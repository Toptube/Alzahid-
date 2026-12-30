import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { SilentWidgetBoundary, lazyWithRetry } from '../lib/lazyWithRetry';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import {
  Award,
  BookOpen,
  Bookmark,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coins,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  GraduationCap,
  Home,
  LayoutDashboard,
  Leaf,
  ListOrdered,
  Lock,
  Menu,
  Mic,
  Moon,
  Radio,
  RefreshCw,
  RotateCcw,
  Scale,
  Share2,
  ShieldCheck,
  Sun,
  User,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  forceRefreshAndClearAppCache,
  getAppUpdateAvailable,
  getPendingNativeApkUpdate,
  subscribeAppUpdateAvailable,
} from '../lib/appUpdateManager';
import {
  isNativeAndroidApk,
  loadNativeAndroidBridge,
} from '../lib/nativeAndroidRuntime';
import { isFirebaseCoreLoaded } from '../lib/firebaseLazy';
import {
  getUserDataSaverPref,
  setDataSaverEnabled,
  subscribeDataSaver,
} from '../lib/dataSaverService';
import { buildAbsoluteShareUrl } from '../lib/cleanRoutes';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useCms } from '../context/CmsContext';
import { ENCYCLOPEDIAS } from '../data/encyclopedias';
import { pickScholarLoc8, SCHOLARS_SUMMARIES } from '../data/scholarsSummary';
import { LOCALE_MAP, SUPPORTED_LOCALES, type AppLocale } from '../i18n/languages';
import { resolvePublicAssetUrl } from '../lib/publicAssetUrl';
import { loadSavedPrayerLocation } from '../lib/prayerTimesService';
import { BrandMark } from './BrandMark';
import { EncyclopediaIcon } from './EncyclopediaIcon';
const ZahedChatbotWidget = lazyWithRetry(
  () => import('./ZahedChatbotWidget').then((m) => ({ default: m.ZahedChatbotWidget })),
  { retries: 2, retryDelayMs: 650, silentFallback: true, label: 'Rafiqi' }
);
import { CmsActionButton } from './CmsBlocksRenderer';
import { PWAInstallButton } from './PWAInstallButton';
const FloatingQuickDock = lazyWithRetry(
  () => import('./FloatingQuickDock').then((m) => ({ default: m.FloatingQuickDock })),
  { retries: 2, silentFallback: true, label: 'FloatingQuickDock' }
);
const GentleScreenDhikrBanner = lazyWithRetry(
  () => import('./GentleScreenDhikrBanner').then((m) => ({ default: m.GentleScreenDhikrBanner })),
  { retries: 2, silentFallback: true, label: 'GentleScreenDhikrBanner' }
);
const DailyFaithModal = lazyWithRetry(
  () => import('./home/DailyFaithHeroCard').then((m) => ({ default: m.DailyFaithModal })),
  { retries: 2, silentFallback: true, label: 'DailyFaithModal' }
);
import { FamilyInviteWelcomeBanner } from './account/FamilyInviteWelcomeBanner';
import {
  loadActiveChildMode,
  type ActiveChildModeState,
} from '../lib/familyTreeService';
import { useAnyVideoPlaying, useScreenWakeLock } from '../hooks/useWakeLock';
import { NotificationBellPopover } from './common/NotificationBellPopover';
import { ZahedSwitch } from './common/ZahedSwitch';
import { NativeHealthBar } from './common/NativeHealthBar';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useContainedScroll } from '../hooks/useContainedScroll';
import { DEFAULT_ZOOM_STEP, formatZoomPercent } from '../lib/zoomPreference';
import { isTextZoomRoute } from '../lib/textZoomScope';
import type { ZoomStep } from '../types/zahed';
import {
  loadParentLockState,
  subscribeParentLock,
  type ParentLockState,
} from '../lib/parentLockService';

const QuranOfflineDownloadModal = lazyWithRetry(
  () => import('./readers/QuranOfflineDownloadModal').then((m) => ({ default: m.QuranOfflineDownloadModal })),
  { retries: 2, silentFallback: true, label: 'OfflineQuranModal' }
);
const WorshipGlobalScheduler = lazyWithRetry(
  () => import('./WorshipGlobalScheduler').then((m) => ({ default: m.WorshipGlobalScheduler })),
  { retries: 2, silentFallback: true, label: 'WorshipScheduler' }
);
const WorshipOnboardingModal = lazyWithRetry(
  () => import('./WorshipOnboardingModal').then((m) => ({ default: m.WorshipOnboardingModal })),
  { retries: 2, silentFallback: true, label: 'WorshipOnboarding' }
);
const QuickShareSheetModal = lazyWithRetry(
  () => import('./common/QuickShareControls').then((m) => ({ default: m.QuickShareSheetModal })),
  { retries: 2, silentFallback: true, label: 'QuickShare' }
);
const GuestAuthGateModal = lazyWithRetry(
  () => import('./common/GuestAuthGateModal').then((m) => ({ default: m.GuestAuthGateModal })),
  { retries: 2, silentFallback: true, label: 'GuestAuthGate' }
);
const ParentPinLockModal = lazyWithRetry(
  () => import('./buds/ParentPinLockModal').then((m) => ({ default: m.ParentPinLockModal })),
  { retries: 2, silentFallback: true, label: 'ParentPinLock' }
);
const DhikrChallengePage = lazyWithRetry(
  () => import('./worship/DhikrChallengePage').then((m) => ({ default: m.DhikrChallengePage })),
  { retries: 2, silentFallback: true, label: 'DhikrChallengePage' }
);

interface LayoutShellProps {
  children: React.ReactNode;
}

export const LayoutShell: React.FC<LayoutShellProps> = ({ children }) => {
  const {
    lang,
    locale,
    setLocale,
    uiStrings,
    theme,
    toggleTheme,
    zoomStep,
    setZoomStep,
    t,
    route,
    isEmbedMode,
    navigate,
    canGoBack,
    canGoForward,
    goBack,
    goForward,
    goHome,
    bookmarks,
  } = useApp();
  const { user, isStaff } = useAuth();
  const { settings, publishedPages } = useCms();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [offlineModalOpen, setOfflineModalOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [zoomMenuOpen, setZoomMenuOpen] = useState(false);
  const [deferredWidgetsReady, setDeferredWidgetsReady] = useState(false);
  const [rafiqiReady, setRafiqiReady] = useState(false);
  const [dailyFaithReady, setDailyFaithReady] = useState(false);
  const [onboardingReady, setOnboardingReady] = useState(() => isNativeAndroidApk());
  const [quickShareReady, setQuickShareReady] = useState(false);
  const [guestGateReady, setGuestGateReady] = useState(false);
  const worshipAudioModRef = useRef<typeof import('../lib/worshipAudioEngine') | null>(null);
  const isOnline = useOnlineStatus();
  const [isRefreshingApp, setIsRefreshingApp] = useState(false);
  const [refreshNotice, setRefreshNotice] = useState<string | null>(null);
  const [hasAppUpdate, setHasAppUpdate] = useState<boolean>(() => getAppUpdateAvailable());
  const [updateBannerDismissed, setUpdateBannerDismissed] = useState(false);
  const [dataSaverOn, setDataSaverOn] = useState<boolean>(() => getUserDataSaverPref());
  useBodyScrollLock(mobileDrawerOpen || offlineModalOpen);

  useEffect(() => {
    const unsubUpdate = subscribeAppUpdateAvailable(() => {
      setHasAppUpdate(getAppUpdateAvailable());
    });
    const unsubSaver = subscribeDataSaver((enabled) => {
      setDataSaverOn(enabled);
    });
    return () => {
      unsubUpdate();
      unsubSaver();
    };
  }, []);

  const [parentLock, setParentLock] = useState<ParentLockState>(() => loadParentLockState());
  const [parentUnlockOpen, setParentUnlockOpen] = useState(false);

  useEffect(() => {
    const unsubLock = subscribeParentLock(setParentLock);
    // Silently auto-clean expired monthly schedule & keep a single fresh 30-day cache (deferred well after LCP)
    const timer = window.setTimeout(() => {
      void Promise.all([
        import('../lib/offlinePrayerScheduleSync'),
        import('../lib/worshipAudioEngine'),
      ])
        .then(([{ autoMaintainMonthlyPrayerSchedule }, { loadWorshipPrefs }]) =>
          autoMaintainMonthlyPrayerSchedule(
            loadSavedPrayerLocation(),
            loadWorshipPrefs(),
            locale === 'ar',
            false
          )
        )
        .catch(() => {
          // ignore
        });
    }, 4800);
    return () => {
      window.clearTimeout(timer);
      unsubLock();
    };
  }, [locale]);

  // Immediately sync native Android OS worship alarms on app startup & resume so setAlarmClock is always armed
  useEffect(() => {
    let cancelled = false;
    const syncNativeAlarmsNow = () => {
      void Promise.all([
        import('../lib/nativeAndroidAdhanBridge'),
        import('../lib/worshipAudioEngine'),
      ])
        .then(([{ isNativeAndroidApk, syncAllNativeAndroidWorshipAlerts }, { loadWorshipPrefs }]) => {
          if (cancelled || !isNativeAndroidApk()) return;
          return syncAllNativeAndroidWorshipAlerts(
            loadSavedPrayerLocation(),
            loadWorshipPrefs(),
            locale === 'ar',
            { allowPermissionPrompt: false }
          );
        })
        .catch(() => {
          // ignore
        });
    };

    syncNativeAlarmsNow();
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        syncNativeAlarmsNow();
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [locale]);

  // Enforce Parent PIN Lock: keep child safely inside Al-Zahid Buds until unlocked
  useEffect(() => {
    if (!parentLock.locked) return;
    const isInsideBuds = route.view === 'encyclopedia' && route.slug === 'buds';
    if (!isInsideBuds) {
      navigate({ view: 'encyclopedia', slug: 'buds' });
      setParentUnlockOpen(true);
    }
  }, [parentLock.locked, route, navigate]);

  useEffect(() => {
    if (!refreshNotice) return;
    const tmr = window.setTimeout(() => setRefreshNotice(null), 4200);
    return () => window.clearTimeout(tmr);
  }, [refreshNotice]);

  const refreshTooltip = !isOnline
    ? locale === 'ar'
      ? 'وضع أوفلاين — التحديث معطّل لحماية الصفحة الحالية'
      : 'Offline mode — refresh disabled to protect your open page'
    : hasAppUpdate
      ? locale === 'ar'
        ? 'يتوفر تحديث جديد — اضغط للتثبيت وإعادة تشغيل التطبيق الآن'
        : 'New update ready — tap to install and restart'
      : locale === 'ar'
        ? 'تحديث التطبيق (متصل بالإنترنت)'
        : locale === 'es'
          ? 'Actualizar la aplicación (en línea)'
          : locale === 'fr'
            ? 'Actualiser l’application (en ligne)'
            : locale === 'nl'
              ? 'App vernieuwen (online)'
              : locale === 'de'
                ? 'App aktualisieren (online)'
                : locale === 'tr'
                  ? 'Uygulamayı yenile (çevrimiçi)'
                  : locale === 'id'
                    ? 'Perbarui aplikasi (online)'
                    : locale === 'it'
                      ? 'Aggiorna l’app (online)'
                      : 'Refresh app (Online)';

  const handleForceRefreshApp = async () => {
    if (!isOnline || isRefreshingApp) return;
    setIsRefreshingApp(true);
    setRefreshNotice(null);

    // Automatically re-sync native Android OS alarms OR Web Push + Firestore token on Refresh
    try {
      const savedLoc = loadSavedPrayerLocation();
      const { loadWorshipPrefs } = await import('../lib/worshipAudioEngine');
      const worshipPrefs = loadWorshipPrefs();
      if (isNativeAndroidApk()) {
        const bridge = await loadNativeAndroidBridge();
        if (bridge) {
          await Promise.race([
            bridge.syncAllNativeAndroidWorshipAlerts(savedLoc, worshipPrefs, locale === 'ar', {
              allowPermissionPrompt: false,
            }),
            new Promise((resolve) => window.setTimeout(resolve, 2200)),
          ]);
        }
      } else if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        const tasks: Array<Promise<unknown>> = [
          import('../lib/offlinePrayerScheduleSync').then(({ subscribeDeviceToPrayerWebPush }) =>
            subscribeDeviceToPrayerWebPush(savedLoc, worshipPrefs, locale === 'ar')
          ),
        ];
        if (Boolean(user) || isFirebaseCoreLoaded()) {
          tasks.push(
            import('../lib/fcmNotificationService').then(({ syncExistingFcmTokenIfGranted }) =>
              syncExistingFcmTokenIfGranted(locale)
            )
          );
        }
        await Promise.race([
          Promise.allSettled(tasks),
          new Promise((resolve) => window.setTimeout(resolve, 2400)),
        ]);
      }
    } catch {
      // Never block app refresh on sync errors
    }

    const result = await forceRefreshAndClearAppCache();
    if (result === 'native_apk_required') {
      const apkInfo = getPendingNativeApkUpdate();
      if (apkInfo?.apkUrl) {
        setRefreshNotice(
          locale === 'ar'
            ? 'جارٍ تنزيل التحديث وتجهيز التثبيت التلقائي داخل التطبيق'
            : 'Downloading update and launching in-app installer'
        );
        try {
          const bridge = await loadNativeAndroidBridge();
          if (!bridge) throw new Error('bridge_unavailable');
          const nativeRes = await bridge.downloadAndInstallNativeApk(apkInfo.apkUrl);
          if (nativeRes.ok) {
            setIsRefreshingApp(false);
            setRefreshNotice(
              locale === 'ar'
                ? 'تم تنزيل التحديث — اضغط «تحديث / تثبيت» في نافذة النظام لإكماله فوراً فوق النسخة الحالية.'
                : 'Update downloaded — tap Update/Install in the system prompt to finish in place.'
            );
            window.setTimeout(() => setRefreshNotice(null), 9000);
            return;
          }
          if (nativeRes.needsInstallPermission) {
            setIsRefreshingApp(false);
            setRefreshNotice(
              locale === 'ar'
                ? 'فعّل إذن «تثبيت التحديثات من الزاهد» لمرة واحدة فقط ثم اضغط زر التحديث مجدداً لإكمال التثبيت تلقائياً.'
                : 'Enable "Install updates from Al-Zahid" once, then tap Update again to install automatically.'
            );
            window.setTimeout(() => setRefreshNotice(null), 10000);
            return;
          }
        } catch {
          // Older APK without downloadAndInstallApk bridge -> fall back to browser download
        }
        try {
          const link = document.createElement('a');
          link.href = apkInfo.apkUrl;
          link.rel = 'noopener noreferrer';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch {
          window.location.href = apkInfo.apkUrl;
        }
      }
      setIsRefreshingApp(false);
      setRefreshNotice(
        locale === 'ar'
          ? 'جارٍ تحميل تحديث التطبيق الجديد (APK)'
          : 'Downloading the latest app update (APK)'
      );
      return;
    }
    if (result !== 'reloading') {
      setIsRefreshingApp(false);
      setRefreshNotice(
        locale === 'ar'
          ? result === 'offline'
            ? 'أنت الآن بدون إنترنت — تم الحفاظ على الصفحة الحالية'
            : 'الإنترنت ضعيف حالياً — تم الحفاظ على الصفحة الحالية بدون فقدانها'
          : result === 'offline'
            ? 'You are offline — keeping current page intact.'
            : 'Weak connection — kept current page safely without clearing cache.'
      );
    }
  };

  // Defer non-critical floating widgets until first user interaction or 3.2s idle; gate heavy modals strictly on demand!
  useEffect(() => {
    const activateLightweight = () => setDeferredWidgetsReady(true);
    const activateRafiqi = () => {
      setDeferredWidgetsReady(true);
      setRafiqiReady(true);
    };
    const activateWithPrompt = (ev: Event) => {
      const prompt = (ev as CustomEvent<{ prompt?: string }>).detail?.prompt;
      const win = window as unknown as {
        __zahedPendingRafiqiPrompt?: string;
        __zahedAutoOpenRafiqi?: boolean;
      };
      if (prompt && typeof prompt === 'string' && prompt.trim()) {
        win.__zahedPendingRafiqiPrompt = prompt.trim();
      } else {
        win.__zahedAutoOpenRafiqi = true;
      }
      setDeferredWidgetsReady(true);
      setRafiqiReady(true);
    };

    const replaying = new Set<string>();
    const mountAndReplay = (
      eventName: string,
      setter: React.Dispatch<React.SetStateAction<boolean>>,
      ev: Event
    ) => {
      if (replaying.has(eventName)) return;
      setDeferredWidgetsReady(true);
      setter((already) => {
        if (!already) {
          replaying.add(eventName);
          const detail = ev instanceof CustomEvent ? ev.detail : undefined;
          window.setTimeout(() => {
            window.dispatchEvent(
              detail !== undefined
                ? new CustomEvent(eventName, { detail })
                : new Event(eventName)
            );
            replaying.delete(eventName);
          }, 360);
        }
        return true;
      });
    };

    const onOpenDailyFaith = (ev: Event) =>
      mountAndReplay('zahed:open-daily-faith', setDailyFaithReady, ev);
    const onOpenPermissions = (ev: Event) =>
      mountAndReplay('zahed:open-permissions-setup', setOnboardingReady, ev);
    const onOpenOnboarding = (ev: Event) =>
      mountAndReplay('zahed:open-worship-onboarding', setOnboardingReady, ev);
    const onOpenQuickShare = (ev: Event) =>
      mountAndReplay('zahed:open-quick-share', setQuickShareReady, ev);
    const onOpenGuestGate = (ev: Event) =>
      mountAndReplay('zahed:open-guest-auth-gate', setGuestGateReady, ev);

    const timer = window.setTimeout(activateLightweight, 3200);
    window.addEventListener('pointerdown', activateLightweight, { once: true, passive: true });
    window.addEventListener('keydown', activateLightweight, { once: true, passive: true });
    window.addEventListener('scroll', activateLightweight, { once: true, passive: true });
    window.addEventListener('zahed:open-permissions-setup', onOpenPermissions);
    window.addEventListener('zahed:open-worship-onboarding', onOpenOnboarding);
    window.addEventListener('zahed:open-daily-faith', onOpenDailyFaith);
    window.addEventListener('zahed:open-quick-share', onOpenQuickShare);
    window.addEventListener('zahed:open-guest-auth-gate', onOpenGuestGate);
    window.addEventListener('zahed:open-rafiqi', activateWithPrompt, { once: true });
    window.addEventListener('zahed:open-assistant', activateWithPrompt, { once: true });
    window.addEventListener('zahed:open-rafiqi-reply', activateRafiqi, { once: true });
    window.addEventListener('zahed:open-rafiqi-school-radio', activateRafiqi, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', activateLightweight);
      window.removeEventListener('keydown', activateLightweight);
      window.removeEventListener('scroll', activateLightweight);
      window.removeEventListener('zahed:open-permissions-setup', onOpenPermissions);
      window.removeEventListener('zahed:open-worship-onboarding', onOpenOnboarding);
      window.removeEventListener('zahed:open-daily-faith', onOpenDailyFaith);
      window.removeEventListener('zahed:open-quick-share', onOpenQuickShare);
      window.removeEventListener('zahed:open-guest-auth-gate', onOpenGuestGate);
      window.removeEventListener('zahed:open-rafiqi', activateWithPrompt);
      window.removeEventListener('zahed:open-assistant', activateWithPrompt);
      window.removeEventListener('zahed:open-rafiqi-reply', activateRafiqi);
      window.removeEventListener('zahed:open-rafiqi-school-radio', activateRafiqi);
    };
  }, []);
  const [dhikrChallengeOpen, setDhikrChallengeOpen] = useState(false);
  const [dhikrChallengeMounted, setDhikrChallengeMounted] = useState(false);
  useEffect(() => {
    const onOpenChallenge = () => {
      setDhikrChallengeMounted(true);
      setDhikrChallengeOpen(true);
    };
    window.addEventListener('zahed:open-dhikr-challenge', onOpenChallenge);
    return () => window.removeEventListener('zahed:open-dhikr-challenge', onOpenChallenge);
  }, []);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const zoomMenuRef = useRef<HTMLDivElement | null>(null);
  const desktopSidebarNavRef = useRef<HTMLElement | null>(null);
  const mobileSidebarNavRef = useRef<HTMLElement | null>(null);
  const currentLocaleDef = LOCALE_MAP[locale];

  // Keep screen awake ONLY while inside Quran reading OR while any <video> is playing
  const isQuranScreen =
    route.view === 'encyclopedia' && (route.slug === 'quran' || route.slug === 'tafsir');
  const isAnyVideoPlaying = useAnyVideoPlaying();
  useScreenWakeLock(isQuranScreen || isAnyVideoPlaying);

  // Close language dropdown on outside click or Escape
  useEffect(() => {
    if (!langMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [langMenuOpen]);

  // Close zoom popover on outside click or Escape
  useEffect(() => {
    if (!zoomMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (zoomMenuRef.current && !zoomMenuRef.current.contains(e.target as Node)) {
        setZoomMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomMenuOpen]);

  // Global subtle tactile click sound across interactive buttons when sound is enabled (lazy-loaded on first tap)
  useEffect(() => {
    const onGlobalPointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target || typeof target.closest !== 'function') return;
      const btn = target.closest('button');
      if (!btn || btn.disabled) return;
      if (btn.hasAttribute('data-no-global-tick')) return;
      const cached = worshipAudioModRef.current;
      if (cached) {
        if (cached.loadWorshipPrefs().soundEnabled) {
          cached.playBeadTick('soft');
        }
        return;
      }
      void import('../lib/worshipAudioEngine')
        .then((mod) => {
          worshipAudioModRef.current = mod;
          if (mod.loadWorshipPrefs().soundEnabled) {
            mod.playBeadTick('soft');
          }
        })
        .catch(() => {
          // ignore
        });
    };
    document.addEventListener('pointerdown', onGlobalPointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onGlobalPointerDown);
  }, []);

  // Single-open accordion: all encyclopedia submenus start CLOSED, and opening one closes any other.
  const [openAccordionId, setOpenAccordionId] = useState<string | null>(null);
  const [activeChildMode, setActiveChildMode] = useState<ActiveChildModeState | null>(() =>
    loadActiveChildMode()
  );

  useEffect(() => {
    const syncChildMode = () => setActiveChildMode(loadActiveChildMode());
    window.addEventListener('zahed:child-mode-changed', syncChildMode);
    window.addEventListener('zahed:backup-restored', syncChildMode);
    window.addEventListener('storage', syncChildMode);
    return () => {
      window.removeEventListener('zahed:child-mode-changed', syncChildMode);
      window.removeEventListener('zahed:backup-restored', syncChildMode);
      window.removeEventListener('storage', syncChildMode);
    };
  }, []);

  const groupedEncyclopedias = useMemo(() => {
    const orderMap = new Map(settings.menu.encyclopediaOrder.map((id, idx) => [id, idx]));
    const hiddenSet = new Set(settings.menu.hiddenEncyclopediaIds);
    const childAllowed =
      activeChildMode && activeChildMode.tier !== 'adult'
        ? new Set(activeChildMode.allowedSlugs)
        : null;
    const orderedAll = [...ENCYCLOPEDIAS]
      .filter(
        (e) =>
          e.id !== 'global-search' &&
          !hiddenSet.has(e.id) &&
          (!childAllowed || childAllowed.has(e.id))
      )
      .sort((a, b) => (orderMap.get(a.id) ?? a.order + 100) - (orderMap.get(b.id) ?? b.order + 100));

    return settings.menu.groupOrder
      .map((groupId) => ({
        id: groupId,
        meta: t.groups[groupId],
        items: orderedAll.filter((e) => e.group === groupId),
      }))
      .filter((group) => group.items.length > 0);
  }, [t, settings.menu, activeChildMode]);

  const navCustomPages = useMemo(
    () => publishedPages.filter((p) => p.pageType === 'custom' && p.showInNav),
    [publishedPages]
  );

  const footerButtons = useMemo(
    () => settings.globalButtons.filter((b) => b.placement === 'footer'),
    [settings.globalButtons]
  );

  const toggleSubmenu = (id: string) => {
    setOpenAccordionId((prev) => (prev === id ? null : id));
  };

  const collapseAll = () => {
    setOpenAccordionId(null);
  };

  // Item #6: Collapse desktop sidebar by default on reading routes (/library, /scholar/*)
  // while preserving user's explicit toggle choice in localStorage
  const READING_SIDEBAR_PREF_KEY = 'zahed_reading_sidebar_open_v1';
  const isReadingRoute =
    (route.view === 'encyclopedia' &&
      (route.slug === 'library' || route.slug === 'scholars')) ||
    route.view === 'scholar';
  const [readingSidebarOpen, setReadingSidebarOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem(READING_SIDEBAR_PREF_KEY) === '1';
    } catch {
      return false;
    }
  });
  const toggleReadingSidebar = () => {
    setReadingSidebarOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(READING_SIDEBAR_PREF_KEY, next ? '1' : '0');
      } catch {
        // ignore
      }
      return next;
    });
  };
  const showDesktopSidebar = !isReadingRoute || readingSidebarOpen;
  useContainedScroll(desktopSidebarNavRef, showDesktopSidebar);
  useContainedScroll(mobileSidebarNavRef, mobileDrawerOpen);

  const handleGoToEncyclopedia = (slug: string, branchId?: string) => {
    if (slug === 'quran' && (branchId === 'hifz' || branchId === 'quran-memorization')) {
      navigate({ view: 'memorization' });
      setMobileDrawerOpen(false);
      return;
    }
    if (slug === 'fiqh' && branchId === 'inheritance-calc') {
      navigate({ view: 'inheritance' });
      setMobileDrawerOpen(false);
      return;
    }
    if (slug === 'fiqh' && branchId === 'zakah-calc') {
      navigate({ view: 'zakah' });
      setMobileDrawerOpen(false);
      return;
    }

    const isAlreadyActiveEnc =
      !branchId && route.view === 'encyclopedia' && route.slug === slug;

    setOpenAccordionId((prev) => {
      if (isAlreadyActiveEnc && prev === slug) return null;
      return slug;
    });

    navigate({ view: 'encyclopedia', slug, branchId });
    if (branchId || !ENCYCLOPEDIAS.find((e) => e.id === slug)?.branches.length) {
      setMobileDrawerOpen(false);
    }
  };

  const handleNavEncyclopedias = () => {
    if (route.view !== 'home') {
      navigate({ view: 'home' });
      setTimeout(() => {
        document.getElementById('encyclopedias-gateway')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById('encyclopedias-gateway')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const ClosedChevron = lang === 'ar' ? ChevronLeft : ChevronRight;

  const renderSidebarContent = (navRef: React.RefObject<HTMLElement | null>) => (
    <div className="flex flex-col h-full">
      {/* Quick Profile & Admin Hub cleanly placed at the top of the Sidebar */}
      <div className="px-3 py-2.5 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60">
        <div className={`grid gap-2 ${isStaff ? 'grid-cols-2' : 'grid-cols-1'}`}>
          <button
            type="button"
            onClick={() => {
              navigate({ view: 'account' });
              setMobileDrawerOpen(false);
            }}
            className={`min-h-[40px] px-2.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              route.view === 'account'
                ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)]'
            }`}
          >
            <User className="w-4 h-4 shrink-0 text-[var(--zahed-gold)]" />
            <span className="break-words text-center">
              {user ? uiStrings.navAccount : uiStrings.navSignIn}
            </span>
          </button>

          {isStaff && (
            <button
              type="button"
              onClick={() => {
                navigate({ view: 'admin', tab: 'overview' });
                setMobileDrawerOpen(false);
              }}
              className={`min-h-[40px] px-2.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                route.view === 'admin'
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)]'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span className="break-words text-center">{uiStrings.navAdmin}</span>
            </button>
          )}
        </div>
      </div>

      <div className="px-4 py-3 border-b border-[var(--border-hairline)] flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[var(--text-muted)]">
          {uiStrings.sidebarTitle}
        </span>
        <div className="flex items-center gap-2 text-xs">
          {openAccordionId !== null && (
            <button
              type="button"
              onClick={collapseAll}
              className="text-[var(--accent-primary)] hover:underline shrink-0 py-1 px-1.5 rounded transition-colors cursor-pointer"
            >
              {t.nav.collapseAll}
            </button>
          )}
        </div>
      </div>

      <nav
        ref={navRef}
        aria-label={t.nav.sidebarTitle}
        className="flex-1 overflow-y-auto zahed-scroll-contain px-3 py-4 space-y-6"
      >
        {groupedEncyclopedias.map((group) => (
          <div key={group.id}>
            <div className="px-2 mb-2 flex items-center">
              <p className="text-xs font-bold text-[var(--text-muted)] leading-snug break-words">
                {group.meta.title}
              </p>
            </div>

            <ul className="space-y-0.5">
              {group.items.map((enc) => {
                const isActive =
                  (route.view === 'encyclopedia' &&
                    (route.slug === enc.id || (route.slug === 'scholars' && enc.id === 'library'))) ||
                  (route.view === 'radio' && enc.id === 'audio') ||
                  (route.view === 'scholar' && enc.id === 'library') ||
                  (route.view === 'search' && enc.id === 'global-search');
                const isExpanded = openAccordionId === enc.id;
                const hasBranches =
                  enc.branches.length > 0 || enc.id === 'library' || enc.id === 'yaqeen';

                const inheritanceLabel =
                  locale === 'ar'
                    ? 'حاسبة المواريث الشرعية'
                    : locale === 'es'
                      ? 'Calculadora de Herencia'
                      : locale === 'fr'
                        ? 'Calculateur d’Héritage'
                        : locale === 'nl'
                          ? 'Erfenis Calculator'
                          : locale === 'de'
                            ? 'Erbrechtsrechner'
                            : locale === 'tr'
                              ? 'Miras Hesaplayıcı'
                              : locale === 'id'
                                ? 'Kalkulator Waris'
                                : locale === 'it'
                                  ? 'Calcolatore Eredità'
                                  : 'Inheritance Calculator';

                const zakahLabel =
                  locale === 'ar'
                    ? 'حاسبة الزكاة الشرعية'
                    : locale === 'es'
                      ? 'Calculadora de Zakah'
                      : locale === 'fr'
                        ? 'Calculateur de Zakat'
                        : locale === 'nl'
                          ? 'Zakaat Calculator'
                          : locale === 'de'
                            ? 'Zakah-Rechner'
                            : locale === 'tr'
                              ? 'Zekat Hesaplayıcı'
                              : locale === 'id'
                                ? 'Kalkulator Zakat'
                                : locale === 'it'
                                  ? 'Calcolatore Zakah'
                                  : 'Zakah Calculator';

                const yaqeenTracksLabel =
                  locale === 'ar'
                    ? 'مسارات اليقين وشهادات الإتمام'
                    : locale === 'es'
                      ? 'Rutas y Certificados de Yaqeen'
                      : locale === 'fr'
                        ? 'Parcours & Certificats Yaqeen'
                        : locale === 'nl'
                          ? 'Yaqeen-trajecten & Certificaten'
                          : locale === 'de'
                            ? 'Yaqeen-Pfade & Zertifikate'
                            : locale === 'tr'
                              ? 'Yakin Yolları & Sertifikalar'
                              : locale === 'id'
                                ? 'Jalur Yaqeen & Sertifikat'
                                : locale === 'it'
                                  ? 'Percorsi e Certificati Yaqeen'
                                  : 'Yaqeen Tracks & Certificates';

                return (
                  <React.Fragment key={enc.id}>
                    <li>
                      <div
                        className={`group flex items-center justify-between rounded-lg transition-colors duration-150 ${
                          isActive
                            ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--bg-surface-elevated)] dark:text-[var(--zahed-gold)]'
                            : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleGoToEncyclopedia(enc.id)}
                          className="flex-1 flex items-center gap-2.5 min-h-[40px] px-2.5 py-2 text-start text-sm font-medium cursor-pointer min-w-0"
                        >
                          <EncyclopediaIcon
                            iconKey={enc.iconKey}
                            className={`w-4 h-4 shrink-0 ${
                              isActive
                                ? 'text-[var(--zahed-gold)]'
                                : 'text-[var(--accent-secondary)]'
                            }`}
                          />
                          <span className="min-w-0 break-words leading-snug">
                            {(lang === 'ar'
                              ? settings.menu.encyclopediaLabels?.[enc.id]?.ar?.trim()
                              : settings.menu.encyclopediaLabels?.[enc.id]?.en?.trim()) ||
                              uiStrings.encyclopediaTitles[enc.id] ||
                              enc.shortTitle[lang]}
                          </span>
                        </button>

                        {hasBranches && (
                          <button
                            type="button"
                            onClick={() => toggleSubmenu(enc.id)}
                            aria-expanded={isExpanded}
                            aria-label={
                              isExpanded
                                ? `${t.nav.collapseSection}: ${enc.shortTitle[lang]}`
                                : `${t.nav.expandSection}: ${enc.shortTitle[lang]}`
                            }
                            className={`min-w-[36px] min-h-[40px] flex items-center justify-center rounded-lg transition-colors cursor-pointer shrink-0 ${
                              isActive
                                ? 'text-[var(--zahed-ivory)]/80 hover:text-[var(--zahed-gold)] dark:text-[var(--zahed-gold)]'
                                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ClosedChevron className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>

                      {hasBranches && isExpanded && (
                        <ul className="mt-1 mb-2 ps-6 pe-1 space-y-0.5 border-s border-[var(--border-hairline)] ms-4">
                          {/* Engaging concise Introduction hook for encyclopedias with rich landing pages (e.g., Woman in Islam) */}
                          {(() => {
                            const INTRO_HOOKS: Record<
                              string,
                              { ar: string; en: string; fr?: string; es?: string; de?: string; tr?: string; id?: string; it?: string; nl?: string }
                            > = {
                              woman: {
                                ar: 'مقدمة: تكريم المرأة ومكانتها',
                                en: 'Intro: Dignity & Status of Women',
                                fr: 'Intro : Dignité et statut de la femme',
                                es: 'Intro: Dignidad y estatus de la mujer',
                                de: 'Intro: Würde & Stellung der Frau',
                                tr: 'Giriş: Kadının Değeri ve Konumu',
                                id: 'Pengantar: Kemuliaan & Kedudukan Wanita',
                                it: 'Intro: Dignità e ruolo della donna',
                                nl: 'Intro: Waardigheid van de vrouw',
                              },
                              mother: {
                                ar: 'مقدمة: عظمة الأم ورسالتها',
                                en: 'Intro: The Mother’s Noble Station',
                                fr: 'Intro : La grandeur de la mère',
                                es: 'Intro: Grandeza de la madre',
                                de: 'Intro: Größe der Mutter',
                                tr: 'Giriş: Annenin Yüce Makamı',
                                id: 'Pengantar: Kemuliaan Seorang Ibu',
                                it: 'Intro: Grandezza della madre',
                                nl: 'Intro: Grootheid van de moeder',
                              },
                              manhood: {
                                ar: 'مقدمة: صناعة الرجولة والقيادة',
                                en: 'Intro: Noble Manhood & Leadership',
                                fr: 'Intro : Virilité et leadership',
                                es: 'Intro: Hombría y liderazgo',
                                de: 'Intro: Männlichkeit & Führung',
                                tr: 'Giriş: Yiğitlik ve Liderlik',
                                id: 'Pengantar: Keteladanan & Kepemimpinan',
                                it: 'Intro: Virilità e leadership',
                                nl: 'Intro: Mannelijkheid & leiderschap',
                              },
                              family: {
                                ar: 'مقدمة: سكينة البيت وبناء الأسرة',
                                en: 'Intro: Tranquility & Family Building',
                                fr: 'Intro : Sérénité et famille',
                                es: 'Intro: Serenidad y familia',
                                de: 'Intro: Ruhe & Familienbau',
                                tr: 'Giriş: Huzurlu Aile İnşası',
                                id: 'Pengantar: Ketenteraman Keluarga',
                                it: 'Intro: Serenità familiare',
                                nl: 'Intro: Rust & gezinsbouw',
                              },
                              yaqeen: {
                                ar: 'مقدمة: رحلة اليقين وبراهين الإيمان',
                                en: 'Intro: Journey of Certainty & Proofs',
                                fr: 'Intro : Certitude et preuves',
                                es: 'Intro: Certeza y pruebas',
                                de: 'Intro: Gewissheit & Beweise',
                                tr: 'Giriş: Yakin ve İman Delilleri',
                                id: 'Pengantar: Bukti & Keyakinan Iman',
                                it: 'Intro: Certezza e prove',
                                nl: 'Intro: Zekerheid & bewijzen',
                              },
                              aqidah: {
                                ar: 'مقدمة: جوهر العقيدة والتوحيد',
                                en: 'Intro: Essence of Creed & Tawhid',
                                fr: 'Intro : Essence du Tawhid',
                                es: 'Intro: Esencia del Tawhid',
                                de: 'Intro: Wesen des Tauhid',
                                tr: 'Giriş: Akide ve Tevhid Özü',
                                id: 'Pengantar: Inti Akidah & Tauhid',
                                it: 'Intro: Essenza del Tawhid',
                                nl: 'Intro: Kern van Tawhid',
                              },
                              tafsir: {
                                ar: 'مقدمة: مدخل التفسير والتدبر',
                                en: 'Intro: Gateway to Tafsir & Reflection',
                                fr: 'Intro : Porte du Tafsir',
                                es: 'Intro: Puerta al Tafsir',
                                de: 'Intro: Zugang zum Tafsir',
                                tr: 'Giriş: Tefsir ve Tedebbür',
                                id: 'Pengantar: Gerbang Tafsir',
                                it: 'Intro: Porta del Tafsir',
                                nl: 'Intro: Poort tot Tafsir',
                              },
                              hadith: {
                                ar: 'مقدمة: أنوار السنة النبوية',
                                en: 'Intro: Lights of Prophetic Sunnah',
                                fr: 'Intro : Lumières de la Sunna',
                                es: 'Intro: Luces de la Sunna',
                                de: 'Intro: Lichter der Sunna',
                                tr: 'Giriş: Nebevî Sünnetin Nurları',
                                id: 'Pengantar: Cahaya Sunnah Nabi',
                                it: 'Intro: Luci della Sunna',
                                nl: 'Intro: Lichten van de Soenna',
                              },
                              fiqh: {
                                ar: 'مقدمة: تيسير الفقه وأحكام العبادات',
                                en: 'Intro: Accessible Islamic Jurisprudence',
                                fr: 'Intro : Fiqh simplifié',
                                es: 'Intro: Fiqh simplificado',
                                de: 'Intro: Verständliches Fiqh',
                                tr: 'Giriş: Kolaylaştırılmış Fıkıh',
                                id: 'Pengantar: Fikih Ibadah Praktis',
                                it: 'Intro: Fiqh semplificato',
                                nl: 'Intro: Toegankelijke Fiqh',
                              },
                              prophets: {
                                ar: 'مقدمة: شجرة الأنبياء والرسالات',
                                en: 'Intro: Lineage of the Prophets',
                                fr: 'Intro : Lignée des Prophètes',
                                es: 'Intro: Linaje de los Profetas',
                                de: 'Intro: Linie der Propheten',
                                tr: 'Giriş: Peygamberler Silsilesi',
                                id: 'Pengantar: Silsilah Para Nabi',
                                it: 'Intro: Stirpe dei Profeti',
                                nl: 'Intro: Stamboom der Profeten',
                              },
                              seerah: {
                                ar: 'مقدمة: السيرة النبوية والعبرة',
                                en: 'Intro: The Prophetic Seerah',
                                fr: 'Intro : La Sîra Prophétique',
                                es: 'Intro: La Sira Profética',
                                de: 'Intro: Prophetenbiografie',
                                tr: 'Giriş: Siyer-i Nebi Rehberi',
                                id: 'Pengantar: Sirah Nabawiyah',
                                it: 'Intro: La Sira Profetica',
                                nl: 'Intro: Profetische Sira',
                              },
                              library: {
                                ar: 'مقدمة: مكتبة كبار العلماء',
                                en: 'Intro: Grand Scholars Library',
                                fr: 'Intro : Bibliothèque des Savants',
                                es: 'Intro: Biblioteca de Sabios',
                                de: 'Intro: Gelehrtenbibliothek',
                                tr: 'Giriş: Büyük Âlimler Kütüphanesi',
                                id: 'Pengantar: Pustaka Ulama Besar',
                                it: 'Intro: Biblioteca dei Sapienti',
                                nl: 'Intro: Geleerdenbibliotheek',
                              },
                              ambassador: {
                                ar: 'مقدمة: كيف نقدم الإسلام للعالم',
                                en: 'Intro: Presenting Islam with Wisdom',
                                fr: 'Intro : Présenter l’Islam',
                                es: 'Intro: Presentar el Islam',
                                de: 'Intro: Islam weise vermitteln',
                                tr: 'Giriş: İslam’ı Hikmetle Tanıtmak',
                                id: 'Pengantar: Dakwah Islam Bijak',
                                it: 'Intro: Presentare l’Islam',
                                nl: 'Intro: Islam wijs presenteren',
                              },
                              youth: {
                                ar: 'مقدمة: تمكين وبناء وعي الشباب',
                                en: 'Intro: Empowering Youth & Purpose',
                                fr: 'Intro : Éveil de la jeunesse',
                                es: 'Intro: Empoderar a la juventud',
                                de: 'Intro: Jugend & Bewusstsein',
                                tr: 'Giriş: Gençlik ve Şuur İnşası',
                                id: 'Pengantar: Pemberdayaan Pemuda',
                                it: 'Intro: Giovani e consapevolezza',
                                nl: 'Intro: Jeugd & bewustzijn',
                              },
                              tazkiyah: {
                                ar: 'مقدمة: تزكية النفس وتربية القلب',
                                en: 'Intro: Purification of the Heart',
                                fr: 'Intro : Purification du cœur',
                                es: 'Intro: Purificación del corazón',
                                de: 'Intro: Reinigung des Herzens',
                                tr: 'Giriş: Kalp ve Nefis Tezkiyesi',
                                id: 'Pengantar: Penyucian Jiwa & Hati',
                                it: 'Intro: Purificazione del cuore',
                                nl: 'Intro: Zuivering van het hart',
                              },
                            };
                            const hook = INTRO_HOOKS[enc.id];
                            if (!hook) return null;
                            const label = hook[locale] || hook.en;
                            const isIntroActive =
                              route.view === 'encyclopedia' &&
                              route.slug === enc.id &&
                              !route.branchId;
                            return (
                              <li className="pb-1 mb-1 border-b border-[var(--border-hairline)]/65">
                                <button
                                  type="button"
                                  onClick={() => handleGoToEncyclopedia(enc.id)}
                                  className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                    isIntroActive
                                      ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                      : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/75'
                                  }`}
                                >
                                  <BookOpen className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                  <span>{label}</span>
                                </button>
                              </li>
                            );
                          })()}

                          {/* Direct Verified Fatwas + Standalone Calculators at top of Fiqh submenu */}
                          {enc.id === 'fiqh' && (
                            <>
                              <li>
                                <button
                                  type="button"
                                  onClick={() => handleGoToEncyclopedia('fiqh', 'fatwas')}
                                  className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                    route.view === 'encyclopedia' &&
                                    route.slug === 'fiqh' &&
                                    (!route.branchId || route.branchId === 'fatwas')
                                      ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                      : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                  }`}
                                >
                                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                  <span>
                                    {locale === 'ar'
                                      ? 'الفتاوى والأحكام وفقه الصيام'
                                      : locale === 'es'
                                        ? 'Fatuas Verificadas y Ayuno'
                                        : locale === 'fr'
                                          ? 'Fatwas Vérifiées & Jeûne'
                                          : locale === 'nl'
                                            ? 'Geverifieerde Fatwa’s & Vasten'
                                            : locale === 'de'
                                              ? 'Geprüfte Fatwas & Fasten'
                                              : locale === 'tr'
                                                ? 'Güvenilir Fetvalar ve Oruç'
                                                : locale === 'id'
                                                  ? 'Fatwa Resmi & Fikih Puasa'
                                                  : locale === 'it'
                                                    ? 'Fatwa Verificate e Digiuno'
                                                    : 'Verified Fatwas & Fasting'}
                                  </span>
                                </button>
                              </li>
                              <li>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigate({ view: 'inheritance' });
                                    setMobileDrawerOpen(false);
                                  }}
                                  className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold ${
                                    route.view === 'inheritance'
                                      ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                      : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                  }`}
                                >
                                  <Scale className="w-3.5 h-3.5 shrink-0" />
                                  <span>{inheritanceLabel}</span>
                                </button>
                              </li>
                              <li>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigate({ view: 'zakah' });
                                    setMobileDrawerOpen(false);
                                  }}
                                  className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold ${
                                    route.view === 'zakah'
                                      ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                      : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                  }`}
                                >
                                  <Coins className="w-3.5 h-3.5 shrink-0" />
                                  <span>{zakahLabel}</span>
                                </button>
                              </li>
                            </>
                          )}

                          {/* Reorganized Yaqeen Submenu: 7 Clean Gateways + Bottom Tests & Tracks (Zero Scattered Chapters) */}
                          {enc.id === 'yaqeen' && (
                            <li className="space-y-0.5">
                              <button
                                type="button"
                                onClick={() => handleGoToEncyclopedia('yaqeen', 'questions-bank')}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                  route.view === 'encyclopedia' &&
                                  route.slug === 'yaqeen' &&
                                  (route.branchId === 'questions-bank' ||
                                    route.branchId === 'atlas-axes' ||
                                    route.branchId === 'all-questions' ||
                                    route.branchId === 'doubt-cards' ||
                                    route.branchId?.startsWith('axis:') ||
                                    route.branchId?.startsWith('question:'))
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                }`}
                              >
                                <BookOpen className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                <span>
                                  {lang === 'ar'
                                    ? 'بنك الأسئلة والشبهات (١٢٢ سؤالاً)'
                                    : 'Unified Q&A Bank (122)'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleGoToEncyclopedia('yaqeen', 'encyclopedias')}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                  route.view === 'encyclopedia' &&
                                  route.slug === 'yaqeen' &&
                                  (route.branchId === 'encyclopedias' ||
                                    route.branchId === 'classical' ||
                                    route.branchId === 'itqan' ||
                                    route.branchId?.startsWith('encyclopedia:') ||
                                    route.branchId?.startsWith('book:'))
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                }`}
                              >
                                <FileText className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                <span>
                                  {lang === 'ar'
                                    ? 'الموسوعات والكتب الأزهرية الحية'
                                    : 'Al-Azhar Live Encyclopedias'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleGoToEncyclopedia('yaqeen', 'foundational-book')}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                  route.view === 'encyclopedia' &&
                                  route.slug === 'yaqeen' &&
                                  route.branchId === 'foundational-book'
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                }`}
                              >
                                <BookOpen className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                <span>
                                  {lang === 'ar'
                                    ? 'موسوعة براهين الزاهد (٧ فصول)'
                                    : 'Foundational Proofs Book (7)'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleGoToEncyclopedia('yaqeen', 'academy')}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                  route.view === 'encyclopedia' &&
                                  route.slug === 'yaqeen' &&
                                  (route.branchId === 'academy' ||
                                    route.branchId?.startsWith('episode:'))
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                }`}
                              >
                                <Mic className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                <span>
                                  {lang === 'ar'
                                    ? 'أكاديمية المناظرات المرئية'
                                    : 'Visual Debates Academy'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleGoToEncyclopedia('yaqeen', 'immunity:dialogue')}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                  route.view === 'encyclopedia' &&
                                  route.slug === 'yaqeen' &&
                                  (route.branchId === 'immunity' ||
                                    route.branchId === 'immunity:dialogue')
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                }`}
                              >
                                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                <span>
                                  {lang === 'ar'
                                    ? 'دليل الحوار الهادئ'
                                    : 'Calm Dialogue Guide'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleGoToEncyclopedia('yaqeen', 'methodology')}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                  route.view === 'encyclopedia' &&
                                  route.slug === 'yaqeen' &&
                                  route.branchId === 'methodology'
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                }`}
                              >
                                <ListOrdered className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                <span>
                                  {lang === 'ar'
                                    ? 'المنهجية والمعجم وحالات الشباب'
                                    : 'Methodology, Glossary & Cases'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleGoToEncyclopedia('yaqeen', 'bookmarks')}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                  route.view === 'encyclopedia' &&
                                  route.slug === 'yaqeen' &&
                                  route.branchId === 'bookmarks'
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                }`}
                              >
                                <Bookmark className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                <span>
                                  {lang === 'ar'
                                    ? 'حقيبة الدارس (أوفلاين HTML/PDF)'
                                    : 'Offline Study Bag'}
                                </span>
                              </button>
                              <div className="my-1.5 border-t border-[var(--border-hairline)]/70" />
                              <button
                                type="button"
                                onClick={() => handleGoToEncyclopedia('yaqeen', 'yaqeen-quiz')}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                  route.view === 'encyclopedia' &&
                                  route.slug === 'yaqeen' &&
                                  route.branchId === 'yaqeen-quiz'
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-emerald-800 dark:text-emerald-300 hover:bg-[var(--bg-surface-subtle)]/70'
                                }`}
                              >
                                <GraduationCap className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                <span>
                                  {lang === 'ar'
                                    ? 'اختبارات اليقين (٤ مراحل · ٤٠ سؤالاً)'
                                    : 'Staged Quiz (4 Stages · 40 Qs)'}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleGoToEncyclopedia('yaqeen', 'tracks')}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                  route.view === 'encyclopedia' &&
                                  route.slug === 'yaqeen' &&
                                  route.branchId === 'tracks'
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-emerald-800 dark:text-emerald-300 hover:bg-[var(--bg-surface-subtle)]/70'
                                }`}
                              >
                                <Award className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                <span>{yaqeenTracksLabel}</span>
                              </button>
                            </li>
                          )}

                          {enc.id === 'library' ? (
                            <>
                              <li className="pb-1 mb-1 border-b border-[var(--border-hairline)]/70">
                                <button
                                  type="button"
                                  onClick={() => handleGoToEncyclopedia('library', 'compare')}
                                  className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-bold ${
                                    route.view === 'encyclopedia' &&
                                    route.slug === 'library' &&
                                    route.branchId === 'compare'
                                      ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                      : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                  }`}
                                >
                                  <Scale className="w-3.5 h-3.5 shrink-0 text-[var(--zahed-gold)]" />
                                  <span>
                                    {lang === 'ar'
                                      ? 'مقارنة الآراء والمنهج بين العلماء'
                                      : 'Compare Grand Scholars'}
                                  </span>
                                </button>
                              </li>
                              {SCHOLARS_SUMMARIES.map((scholar) => {
                              const isScholarActive =
                                route.view === 'scholar' && route.scholarId === scholar.id;
                              const shortLabel = pickScholarLoc8(scholar.shortName, locale);
                              return (
                                <li key={scholar.id}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      navigate({ view: 'scholar', scholarId: scholar.id });
                                      setMobileDrawerOpen(false);
                                    }}
                                    className={`w-full text-start text-xs py-1.5 px-2.5 rounded-md transition-colors cursor-pointer leading-snug ${
                                      isScholarActive
                                        ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)] font-bold'
                                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]/60'
                                    }`}
                                  >
                                    {shortLabel}
                                  </button>
                                </li>
                              );
                            })}
                            </>
                          ) : enc.id === 'yaqeen' ? null : (
                            enc.branches.map((branch) => {
                              if (
                                (enc.id === 'fiqh' &&
                                  (branch.id === 'fatwas' ||
                                    branch.id === 'inheritance-calc' ||
                                    branch.id === 'zakah-calc')) ||
                                (enc.id === 'quran' &&
                                  (branch.id === 'hifz' || branch.id === 'quran-memorization'))
                              ) {
                                return null;
                              }
                              const isBranchActive =
                                route.view === 'encyclopedia' &&
                                route.slug === enc.id &&
                                route.branchId === branch.id;

                              const isHighlightedBranch =
                                (enc.id === 'quran' && branch.id === 'mushaf') ||
                                (enc.id === 'hadith' &&
                                  (branch.id === 'qudsi' ||
                                    branch.id === 'bukhari' ||
                                    branch.id === 'muslim' ||
                                    branch.id === 'nawawi' ||
                                    branch.id === 'riyad')) ||
                                (enc.id === 'adhkar' && branch.id === 'duas');

                              const branchLabel9: Record<string, Partial<Record<AppLocale, string>>> = {
                                qudsi: {
                                  ar: 'الأحاديث القدسية الصحيحة',
                                  en: 'Authentic Hadith Qudsi',
                                  es: 'Hadiz Qudsi Auténtico',
                                  fr: 'Hadith Qoudsi Authentique',
                                  nl: 'Authentieke Hadith Qudsi',
                                  de: 'Authentische Hadith Qudsi',
                                  tr: 'Sahih Kudsi Hadisler',
                                  id: 'Hadis Qudsi Shahih',
                                  it: 'Hadith Qudsi Autentici',
                                },
                                bukhari: {
                                  ar: 'صحيح الإمام البخاري (٩٧ كتاباً)',
                                  en: 'Sahih al-Bukhari (97 Books)',
                                  es: 'Sahih al-Bujari (97 Libros)',
                                  fr: 'Sahih al-Boukhari (97 Livres)',
                                  nl: 'Sahih al-Bukhari (97 Boeken)',
                                  de: 'Sahih al-Buchari (97 Bücher)',
                                  tr: 'Sahih-i Buhari (97 Kitap)',
                                  id: 'Shahih al-Bukhari (97 Kitab)',
                                  it: 'Sahih al-Bukhari (97 Libri)',
                                },
                                muslim: {
                                  ar: 'صحيح الإمام مسلم (٥٦ كتاباً)',
                                  en: 'Sahih Muslim (56 Books)',
                                  es: 'Sahih Muslim (56 Libros)',
                                  fr: 'Sahih Mouslim (56 Livres)',
                                  nl: 'Sahih Muslim (56 Boeken)',
                                  de: 'Sahih Muslim (56 Bücher)',
                                  tr: 'Sahih-i Müslim (56 Kitap)',
                                  id: 'Shahih Muslim (56 Kitab)',
                                  it: 'Sahih Muslim (56 Libri)',
                                },
                                tirmidhi: {
                                  ar: 'جامع الإمام الترمذي (٤٩ كتاباً)',
                                  en: 'Jami’ at-Tirmidhi (49 Books)',
                                  es: 'Yami’ at-Tirmidhi (49 Libros)',
                                  fr: 'Jami’ at-Tirmidhi (49 Livres)',
                                  nl: 'Jami’ at-Tirmidhi (49 Boeken)',
                                  de: 'Dschami’ at-Tirmidhi (49 Bücher)',
                                  tr: 'Sünen-i Tirmizi (49 Kitap)',
                                  id: 'Jami’ at-Tirmidzi (49 Kitab)',
                                  it: 'Jami’ at-Tirmidhi (49 Libri)',
                                },
                                ibnmajah: {
                                  ar: 'سنن ابن ماجه (٣٧ كتاباً)',
                                  en: 'Sunan Ibn Majah (37 Books)',
                                  es: 'Sunan Ibn Mayah (37 Libros)',
                                  fr: 'Sounan Ibn Majah (37 Livres)',
                                  nl: 'Sunan Ibn Majah (37 Boeken)',
                                  de: 'Sunan Ibn Madscha (37 Bücher)',
                                  tr: 'Sünen-i İbn Mace (37 Kitap)',
                                  id: 'Sunan Ibnu Majah (37 Kitab)',
                                  it: 'Sunan Ibn Majah (37 Libri)',
                                },
                                riyad: {
                                  ar: 'رياض الصالحين للإمام النووي',
                                  en: 'Riyad as-Salihin (An-Nawawi)',
                                  es: 'Riyad as-Salihin (An-Nawawi)',
                                  fr: 'Riyad as-Salihin (An-Nawawi)',
                                  nl: 'Riyad as-Salihin (An-Nawawi)',
                                  de: 'Riyad as-Salihin (An-Nawawi)',
                                  tr: 'Riyâzü’s-Sâlihîn (Nevevî)',
                                  id: 'Riyadhus Shalihin (An-Nawawi)',
                                  it: 'Riyad as-Salihin (An-Nawawi)',
                                },
                                'sunan-others': {
                                  ar: 'أبي داود والنسائي وموطأ مالك',
                                  en: 'Abu Dawud, Nasa’i & Muwatta',
                                  es: 'Abu Dawud, Nasa’i y Muwatta',
                                  fr: 'Abou Daoud, Nasa’i & Mouwatta',
                                  nl: 'Abu Dawud, Nasa’i & Muwatta',
                                  de: 'Abu Dawud, Nasa’i & Muwatta',
                                  tr: 'Ebû Dâvûd, Nesâî ve Muvatta',
                                  id: 'Abu Dawud, Nasa’i & Muwatta',
                                  it: 'Abu Dawud, Nasa’i e Muwatta',
                                },
                                'hadith-ethics': {
                                  ar: 'حديث اليوم وأحاديث الأخلاق',
                                  en: 'Daily Hadith & Ethics Gems',
                                  es: 'Hadiz del Día y Ética',
                                  fr: 'Hadith du Jour & Éthique',
                                  nl: 'Hadith van de Dag & Ethiek',
                                  de: 'Hadith des Tages & Ethik',
                                  tr: 'Günün Hadisi ve Ahlak',
                                  id: 'Hadis Harian & Akhlak',
                                  it: 'Hadith del Giorno ed Etica',
                                },
                                'hadith-sciences': {
                                  ar: 'مصطلح الحديث ومناهج الأئمة',
                                  en: 'Hadith Sciences & Imams',
                                  es: 'Ciencias del Hadiz e Imames',
                                  fr: 'Sciences du Hadith & Imams',
                                  nl: 'Hadith-wetenschappen',
                                  de: 'Hadith-Wissenschaften',
                                  tr: 'Hadis Usulü ve İmamlar',
                                  id: 'Ilmu Musthalah Hadis',
                                  it: 'Scienze dell’Hadith',
                                },
                                duas: {
                                  ar: 'مجلدات الدعاء المستجاب',
                                  en: 'Authentic Duas Volumes',
                                  es: 'Súplicas Auténticas',
                                  fr: 'Invocations Authentiques',
                                  nl: 'Authentieke Smeekbeden',
                                  de: 'Authentische Bittgebete',
                                  tr: 'Sahih Dualar',
                                  id: 'Kumpulan Doa Shahih',
                                  it: 'Suppliche Autentiche',
                                },
                                'shaarawi-duas': {
                                  ar: 'أدعية الشيخ الشعراوي',
                                  en: 'Sheikh Al-Shaarawi Duas',
                                  es: 'Súplicas del Sheij Al-Shaarawi',
                                  fr: 'Invocations du Cheikh Al-Chaarawi',
                                  nl: 'Smeekbeden van Sjeik Al-Shaarawi',
                                  de: 'Bittgebete von Scheich Al-Schaarawi',
                                  tr: 'Şeyh Şa’râvî Duaları',
                                  id: 'Doa Syekh Al-Sya’rawi',
                                  it: 'Suppliche dello Sceicco Al-Shaarawi',
                                },
                                'shaarawi-signs': {
                                  ar: '١. الإمام الشعراوي — علامات الساعة',
                                  en: '1. Imam Al-Shaarawi — Signs of the Hour',
                                  es: '1. Imam Al-Shaarawi — Señales de la Hora',
                                  fr: '1. Imam Al-Chaarawi — Signes de l’Heure',
                                  nl: '1. Imam Al-Shaarawi — Tekenen van het Uur',
                                  de: '1. Imam Al-Schaarawi — Zeichen der Stunde',
                                  tr: '1. İmam Şa’râvî — Kıyamet Alametleri',
                                  id: '1. Imam Al-Sya’rawi — Tanda Kiamat',
                                  it: '1. Imam Al-Shaarawi — Segni dell’Ora',
                                },
                                'hassan-ahdath': {
                                  ar: '٢. الشيخ محمد حسان — أحداث النهاية',
                                  en: '2. Sheikh M. Hassan — Ahdath Al-Nihaya',
                                  es: '2. Sheij M. Hassan — Eventos del Fin',
                                  fr: '2. Cheikh M. Hassan — Événements de la Fin',
                                  nl: '2. Sjeik M. Hassan — Gebeurtenissen van het Einde',
                                  de: '2. Scheich M. Hassan — Ereignisse des Endes',
                                  tr: '2. Şeyh M. Hassan — Kıyamet Olayları',
                                  id: '2. Syekh M. Hassan — Peristiwa Akhir Zaman',
                                  it: '2. Sheikh M. Hassan — Eventi della Fine',
                                },
                                'kafi-akhira': {
                                  ar: '٣. د. عمر عبد الكافي — الموسوعة الكاملة (٩٥)',
                                  en: '3. Dr. Omar Abdel-Kafy — Complete (95)',
                                  es: '3. Dr. Omar Abdel-Kafy — Biblioteca (95)',
                                  fr: '3. Dr. Omar Abdel-Kafy — Intégrale (95)',
                                  nl: '3. Dr. Omar Abdel-Kafy — Volledig (95)',
                                  de: '3. Dr. Omar Abdel-Kafy — Gesamtwerk (95)',
                                  tr: '3. Dr. Ömer Abdülkafi — Külliyat (95)',
                                  id: '3. Dr. Umar Abdul Kafi — Lengkap (95)',
                                  it: '3. Dr. Omar Abdel-Kafy — Completa (95)',
                                },
                                timeline: {
                                  ar: 'الخريطة الزمنية البصرية التفاعلية',
                                  en: 'Interactive Visual Timeline',
                                  es: 'Línea de Tiempo Interactiva',
                                  fr: 'Frise Chronologique Interactive',
                                  nl: 'Interactieve Tijdlijn',
                                  de: 'Interaktive Zeitleiste',
                                  tr: 'İnteraktif Zaman Çizelgesi',
                                  id: 'Peta Waktu Interaktif',
                                  it: 'Linea Temporale Interattiva',
                                },
                                myths: {
                                  ar: 'موسوعة «صحيح أم شائعة؟»',
                                  en: '“Authentic or Myth?” Fact-Check',
                                  es: '«¿Auténtico o Mito?»',
                                  fr: '« Authentique ou Mythe ? »',
                                  nl: '“Authentiek of Mythe?”',
                                  de: '„Authentisch oder Mythos?“',
                                  tr: '«Sahih mi, Söylenti mi?»',
                                  id: '“Shahih atau Mitos?”',
                                  it: '«Autentico o Mito?»',
                                },
                                nawawi: {
                                  ar: 'الأربعون النووية مشروحة (٤٢ حديثاً)',
                                  en: 'Al-Nawawi’s 40 Hadith (42)',
                                  es: '40 Hadices de An-Nawawi',
                                  fr: '40 Hadiths d’An-Nawawi',
                                  nl: '40 Hadith van An-Nawawi',
                                  de: '40 Hadithe von An-Nawawi',
                                  tr: 'İmam Nevevi 40 Hadis',
                                  id: 'Arbain Nawawi (42 Hadis)',
                                  it: '40 Hadith di An-Nawawi',
                                },
                                prophet_life: {
                                  ar: '١. السيرة النبوية والغزوات والفتوحات',
                                  en: '1. Prophetic Seerah & Ghazawat',
                                  es: '1. Sira Profética y Expediciones',
                                  fr: '1. Sîra Prophétique & Expéditions',
                                  nl: '1. Profetische Sira & Veldtochten',
                                  de: '1. Prophetenbiografie & Züge',
                                  tr: '1. Siyer-i Nebi ve Gazveler',
                                  id: '1. Sirah Nabawiyah & Ghazwah',
                                  it: '1. Sira Profetica e Spedizioni',
                                },
                                shamail: {
                                  ar: '٢. الشمائل المحمدية (للإمام الترمذي)',
                                  en: '2. Al-Shama’il al-Muhammadiyyah',
                                  es: '2. Al-Shama’il al-Muhammadiyyah',
                                  fr: '2. Al-Chama’il al-Mouhammadiyya',
                                  nl: '2. Al-Shama’il al-Muhammadiyyah',
                                  de: '2. Asch-Schama’il al-Muhammadiyya',
                                  tr: '2. Şemâil-i Şerif (Tirmizî)',
                                  id: '2. Syamail Muhammadiyah',
                                  it: '2. Al-Shama’il al-Muhammadiyyah',
                                },
                                sahabah: {
                                  ar: '٣. سير الصحابة الكرام',
                                  en: '3. Biographies of the Companions',
                                  es: '3. Los Nobles Compañeros',
                                  fr: '3. Les Nobles Compagnons',
                                  nl: '3. De Nobele Metgezellen',
                                  de: '3. Die Edlen Gefährten',
                                  tr: '3. Sahabe-i Kiram',
                                  id: '3. Biografi Para Sahabat',
                                  it: '3. I Nobili Compagni',
                                },
                                khulafa: {
                                  ar: '٤. الخلفاء الراشدون',
                                  en: '4. Rightly-Guided Caliphs',
                                  es: '4. Los Califas Bien Guiados',
                                  fr: '4. Les Califes Bien Guidés',
                                  nl: '4. De Rechtgeleide Kaliefen',
                                  de: '4. Die Rechtgeleiteten Kalifen',
                                  tr: '4. Hulefâ-yi Râşidîn',
                                  id: '4. Khulafaur Rasyidin',
                                  it: '4. I Califfi Ben Guidati',
                                },
                                mothers: {
                                  ar: '٥. أمهات المؤمنين رضي الله عنهن',
                                  en: '5. Mothers of the Believers',
                                  es: '5. Madres de los Creyentes',
                                  fr: '5. Mères des Croyants',
                                  nl: '5. Moeders van de Gelovigen',
                                  de: '5. Mütter der Gläubigen',
                                  tr: '5. Müminlerin Anneleri',
                                  id: '5. Ummahatul Mukminin',
                                  it: '5. Madri dei Credenti',
                                },
                                'yalla-nalab': {
                                  ar: 'يلا نلعب',
                                  en: 'Let’s Play',
                                  es: '¡A jugar!',
                                  fr: 'Jouons !',
                                  nl: 'Spelen!',
                                  de: 'Spielen!',
                                  tr: 'Oynayalım!',
                                  id: 'Ayo Bermain!',
                                  it: 'Giochiamo!',
                                },
                                academy: {
                                  ar: 'قواعد ديني والمهام',
                                  en: 'Faith & Missions',
                                  es: 'Fe y Misiones',
                                  fr: 'Foi & Missions',
                                  nl: 'Geloof & Missies',
                                  de: 'Glaube & Missionen',
                                  tr: 'Dinim ve Görevler',
                                  id: 'Dasar Iman & Misi',
                                  it: 'Fede e Missioni',
                                },
                                bedtime: {
                                  ar: 'عالم الحكايات',
                                  en: 'World of Tales',
                                  es: 'Mundo de Cuentos',
                                  fr: 'Monde des Contes',
                                  nl: 'Verhalenwereld',
                                  de: 'Geschichtenwelt',
                                  tr: 'Masal Dünyası',
                                  id: 'Dunia Kisah',
                                  it: 'Mondo delle Fiabe',
                                },
                                'quran-stories': {
                                  ar: 'قصص القرآن المصوّرة',
                                  en: 'Illustrated Quran',
                                  es: 'Corán Ilustrado',
                                  fr: 'Coran Illustré',
                                  nl: 'Koran Prentenboek',
                                  de: 'Koran-Bilderbuch',
                                  tr: 'Resimli Kur’an',
                                  id: 'Kisah Al-Qur’an Bergambar',
                                  it: 'Corano Illustrato',
                                },
                                'quran-cinema': {
                                  ar: 'حلقات الزمن الجميل',
                                  en: 'Ramadan Classics',
                                  es: 'Clásicos de Ramadán',
                                  fr: 'Classiques du Ramadan',
                                  nl: 'Ramadan Klassiekers',
                                  de: 'Ramadan-Klassiker',
                                  tr: 'Ramazan Klasikleri',
                                  id: 'Klasik Ramadan',
                                  it: 'Classici del Ramadan',
                                },
                                videos: {
                                  ar: 'حلقات قصص الأنبياء',
                                  en: 'Prophet Story Episodes',
                                  es: 'Episodios de Profetas',
                                  fr: 'Épisodes des Prophètes',
                                  nl: 'Profeten-afleveringen',
                                  de: 'Propheten-Folgen',
                                  tr: 'Peygamber Kıssaları',
                                  id: 'Episode Kisah Nabi',
                                  it: 'Episodi dei Profeti',
                                },
                                'buds-stories': {
                                  ar: 'قصص الأنبياء',
                                  en: 'Prophet Stories',
                                  es: 'Historias de Profetas',
                                  fr: 'Histoires des Prophètes',
                                  nl: 'Profetenverhalen',
                                  de: 'Prophetengeschichten',
                                  tr: 'Peygamber Hikayeleri',
                                  id: 'Kisah Para Nabi',
                                  it: 'Storie dei Profeti',
                                },
                                'buds-guardian': {
                                  ar: 'بوابة ولي الأمر',
                                  en: 'Guardian Portal',
                                  es: 'Portal para Padres',
                                  fr: 'Espace Parents',
                                  nl: 'Ouderportaal',
                                  de: 'Elternbereich',
                                  tr: 'Veli Köşesi',
                                  id: 'Portal Orang Tua',
                                  it: 'Area Genitori',
                                },
                                radio: {
                                  ar: 'الراديو الإسلامي المباشر',
                                  en: 'Live Islamic Radio',
                                  es: 'Radio Islámica en Vivo',
                                  fr: 'Radio Islamique en Direct',
                                  nl: 'Live Islamitische Radio',
                                  de: 'Live Islamisches Radio',
                                  tr: 'Canlı İslami Radyo',
                                  id: 'Radio Islami Langsung',
                                  it: 'Radio Islamica in Diretta',
                                },
                                'audio-recitations': {
                                  ar: 'التلاوات النادرة (مجود ومرتّل)',
                                  en: 'Rare Recitations (Mujawwad & Murattal)',
                                  es: 'Recitaciones Raras',
                                  fr: 'Récitations Rares',
                                  nl: 'Zeldzame Recitaties',
                                  de: 'Seltene Rezitationen',
                                  tr: 'Nadir Tilavetler',
                                  id: 'Tilawah Langka',
                                  it: 'Recitazioni Rare',
                                },
                                'audio-tawashih': {
                                  ar: 'الابتهالات والتواشيح',
                                  en: 'Ibtihalat & Tawashih',
                                  es: 'Ibtihalat y Tawashih',
                                  fr: 'Ibtihalat & Tawashih',
                                  nl: 'Ibtihalat & Tawashih',
                                  de: 'Ibtihalat & Tawashih',
                                  tr: 'İbtihal ve Tevşih',
                                  id: 'Ibtihal & Tawasyih',
                                  it: 'Ibtihalat e Tawashih',
                                },
                                'audio-duas': {
                                  ar: 'أدعية القرآن والأدعية الصوتية',
                                  en: 'Quranic & Audio Duas',
                                  es: 'Súplicas del Corán (Audio)',
                                  fr: 'Invocations du Coran (Audio)',
                                  nl: 'Koran-smeekbeden (Audio)',
                                  de: 'Koran-Bittgebete (Audio)',
                                  tr: 'Kur’an Duaları (Sesli)',
                                  id: 'Doa Al-Qur’an (Audio)',
                                  it: 'Suppliche del Corano (Audio)',
                                },
                              };

                              const localizedBranchTitle =
                                branchLabel9[branch.id]?.[locale] || branch.title[lang];

                              const quranBranchIcon =
                                enc.id === 'quran'
                                  ? branch.id === 'mushaf'
                                    ? <BookOpen className="w-3.5 h-3.5 shrink-0" />
                                    : branch.id === 'surah-index'
                                      ? <ListOrdered className="w-3.5 h-3.5 shrink-0" />
                                      : branch.id === 'thematic'
                                        ? <GitBranch className="w-3.5 h-3.5 shrink-0" />
                                        : branch.id === 'khatmah'
                                          ? <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                                          : null
                                  : enc.id === 'audio' && branch.id === 'radio'
                                    ? <Radio className="w-3.5 h-3.5 shrink-0" />
                                    : null;

                              return (
                                <React.Fragment key={branch.id}>
                                  {enc.id === 'quran' && branch.id === 'khatmah' && (
                                    <li>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          navigate({ view: 'memorization' });
                                          setMobileDrawerOpen(false);
                                        }}
                                        className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold ${
                                          route.view === 'memorization'
                                            ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                            : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                        }`}
                                      >
                                        <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                                        <span>
                                          {({
                                            ar: 'مدرّب الحفظ والتكرار والتسميع',
                                            en: 'Memorization & Voice Recitation',
                                            fr: 'Mémorisation & Récitation',
                                            es: 'Memorización y Recitación',
                                            de: 'Auswendiglernen & Rezitation',
                                            tr: 'Ezber ve Sesli Dinletme',
                                            id: 'Hafalan & Setoran Suara',
                                            it: 'Memorizzazione e Recitazione',
                                            nl: 'Memoriseren & Reciteren',
                                          }[locale] || 'Memorization & Voice Recitation')}
                                        </span>
                                      </button>
                                    </li>
                                  )}
                                  <li>
                                    <button
                                      type="button"
                                      onClick={() => handleGoToEncyclopedia(enc.id, branch.id)}
                                      className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug ${
                                        quranBranchIcon ? 'inline-flex items-center gap-2' : ''
                                      } ${
                                        isHighlightedBranch
                                          ? isBranchActive
                                            ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)] font-bold'
                                            : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] font-bold hover:bg-[var(--bg-surface-subtle)]/70'
                                          : isBranchActive
                                            ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)] font-semibold'
                                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]/60'
                                      }`}
                                    >
                                      {quranBranchIcon}
                                      <span>{localizedBranchTitle}</span>
                                    </button>
                                  </li>
                                </React.Fragment>
                              );
                            })
                          )}

                          {/* Quran Always First -> Memorization Trainer -> Islamic Radio LAST -> Offline Downloads */}
                          {enc.id === 'quran' && (
                            <>
                              <li>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigate({ view: 'group_khatmah' });
                                    setMobileDrawerOpen(false);
                                  }}
                                  className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold ${
                                    route.view === 'group_khatmah'
                                      ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                      : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]/70'
                                  }`}
                                >
                                  <Users className="w-3.5 h-3.5 shrink-0" />
                                  <span>
                                    {({
                                      ar: 'الختمة الجماعية بالرابط',
                                      en: 'Group Khatmah by Link',
                                      fr: 'Khatmah collective par lien',
                                      es: 'Jatmah grupal por enlace',
                                      de: 'Gruppen-Khatmah per Link',
                                      tr: 'Bağlantı ile Ortak Hatim',
                                      id: 'Khatam Bersama via Tautan',
                                      it: 'Khatmah di gruppo via link',
                                      nl: 'Groeps-Khatmah via link',
                                    }[locale] || 'Group Khatmah by Link')}
                                  </span>
                                </button>
                              </li>
                              <li className="pt-1 mt-1 border-t border-[var(--border-hairline)]/70">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMobileDrawerOpen(false);
                                    setOfflineModalOpen(true);
                                  }}
                                  className="w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]"
                                >
                                  <Download className="w-3.5 h-3.5 shrink-0" />
                                  <span>
                                    {lang === 'ar'
                                      ? 'التحميل أوفلاين (المصحف والتلاوات)'
                                      : 'Offline Quran Downloads'}
                                  </span>
                                </button>
                              </li>
                            </>
                          )}

                          {/* Morning & Sleep Companion nested neatly inside Adhkar submenu */}
                          {enc.id === 'adhkar' && (
                            <li className="pt-1 mt-1 border-t border-[var(--border-hairline)]/70">
                              <button
                                type="button"
                                onClick={() => {
                                  navigate({ view: 'companion' });
                                  setMobileDrawerOpen(false);
                                }}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold ${
                                  route.view === 'companion'
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]'
                                }`}
                              >
                                <Moon className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  {lang === 'ar'
                                    ? 'رفيق الصباح والنوم (ومؤقّت النوم)'
                                    : 'Morning & Sleep Companion'}
                                </span>
                              </button>
                            </li>
                          )}

                          {/* Weekly Family Challenge nested neatly inside Family submenu */}
                          {enc.id === 'family' && (
                            <li className="pt-1 mt-1 border-t border-[var(--border-hairline)]/70">
                              <button
                                type="button"
                                onClick={() => {
                                  navigate({ view: 'family_challenge' });
                                  setMobileDrawerOpen(false);
                                }}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold ${
                                  route.view === 'family_challenge'
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]'
                                }`}
                              >
                                <Award className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  {lang === 'ar'
                                    ? 'تحدّي الأسرة الأسبوعي'
                                    : 'Weekly Family Challenge'}
                                </span>
                              </button>
                            </li>
                          )}

                          {/* Promo Social Cards nested neatly inside Studio submenu */}
                          {enc.id === 'studio' && (
                            <li className="pt-1 mt-1 border-t border-[var(--border-hairline)]/70">
                              <button
                                type="button"
                                onClick={() => {
                                  navigate({ view: 'promo_cards' });
                                  setMobileDrawerOpen(false);
                                }}
                                className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold ${
                                  route.view === 'promo_cards'
                                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]'
                                }`}
                              >
                                <Share2 className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  {lang === 'ar'
                                    ? 'بطاقات الدعاية الجاهزة للنشر'
                                    : 'Promo Social Cards'}
                                </span>
                              </button>
                            </li>
                          )}

                          {/* School Radio & Family Challenge nested inside Buds submenu */}
                          {enc.id === 'buds' && (
                            <>
                              <li className="pt-1 mt-1 border-t border-[var(--border-hairline)]/70">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setMobileDrawerOpen(false);
                                    window.dispatchEvent(new CustomEvent('zahed:open-rafiqi-school-radio'));
                                  }}
                                  className="w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]"
                                >
                                  <Mic className="w-3.5 h-3.5 shrink-0" />
                                  <span>
                                    {locale === 'ar'
                                      ? 'الإذاعة المدرسية'
                                      : locale === 'es'
                                        ? 'Radio Escolar'
                                        : locale === 'fr'
                                          ? 'Radio Scolaire'
                                          : locale === 'nl'
                                            ? 'Schoolradio'
                                            : locale === 'de'
                                              ? 'Schulradio'
                                              : locale === 'tr'
                                                ? 'Okul Radyosu'
                                                : locale === 'id'
                                                  ? 'Radio Sekolah'
                                                  : locale === 'it'
                                                    ? 'Radio Scolastica'
                                                    : 'School Radio'}
                                  </span>
                                </button>
                              </li>
                              <li>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigate({ view: 'family_challenge' });
                                    setMobileDrawerOpen(false);
                                  }}
                                  className={`w-full text-start text-xs py-2 px-2.5 rounded-md transition-colors cursor-pointer leading-snug inline-flex items-center gap-2 font-semibold ${
                                    route.view === 'family_challenge'
                                      ? 'bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                                      : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:bg-[var(--bg-surface-subtle)]'
                                  }`}
                                >
                                  <Award className="w-3.5 h-3.5 shrink-0" />
                                  <span>
                                    {lang === 'ar'
                                      ? 'تحدّي الأسرة الأسبوعي'
                                      : 'Weekly Family Challenge'}
                                  </span>
                                </button>
                              </li>
                            </>
                          )}
                        </ul>
                      )}
                    </li>
                  </React.Fragment>
                );
              })}
            </ul>
          </div>
        ))}

        {navCustomPages.length > 0 && (
          <div>
            <div className="px-2 mb-2 flex items-baseline justify-between gap-2">
              <h2 className="text-xs font-semibold text-[var(--text-muted)]">
                {lang === 'ar' ? 'صفحات إضافية' : 'Additional Pages'}
              </h2>
            </div>
            <ul className="space-y-0.5">
              {navCustomPages.map((cp) => {
                const isActive = route.view === 'custom_page' && route.slug === cp.slug;
                return (
                  <li key={cp.id}>
                    <button
                      type="button"
                      onClick={() => {
                        navigate({ view: 'custom_page', slug: cp.slug });
                        setMobileDrawerOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 min-h-[40px] px-2.5 py-2 rounded-lg text-start text-sm font-medium cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--bg-surface-elevated)] dark:text-[var(--zahed-gold)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]'
                      }`}
                    >
                      <FileText className="w-4 h-4 shrink-0 text-[var(--accent-secondary)]" />
                      <span className="leading-snug">
                        {lang === 'ar' ? cp.titleAr : cp.titleEn || cp.titleAr}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Data Saver, Permissions Setup, Promo Cards & PWA App Install at Bottom of Sidebar */}
        <div className="pt-3 border-t border-[var(--border-hairline)] space-y-2">
          <div
            className={`w-full flex items-center justify-between gap-2 min-h-[38px] px-2.5 py-2 rounded-lg text-start text-xs font-semibold border transition-colors ${
              dataSaverOn
                ? 'border-emerald-700/40 bg-emerald-700/10 text-emerald-900 dark:text-emerald-200'
                : 'border-[var(--border-hairline)] text-[var(--text-secondary)]'
            }`}
          >
            <span className="flex items-center gap-2 min-w-0">
              <Leaf className={`w-4 h-4 shrink-0 ${dataSaverOn ? 'text-emerald-700 dark:text-emerald-400' : 'text-[var(--accent-secondary)]'}`} />
              <span className="min-w-0 break-words leading-snug">
                {lang === 'ar' ? 'وضع توفير الباقة' : 'Data Saver Mode'}
              </span>
            </span>
            <ZahedSwitch
              size="sm"
              checked={dataSaverOn}
              onChange={(next) => {
                setDataSaverOn(next);
                setDataSaverEnabled(next);
              }}
              ariaLabel={lang === 'ar' ? 'وضع توفير الباقة' : 'Data Saver Mode'}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              navigate({ view: 'promo_cards' });
              setMobileDrawerOpen(false);
            }}
            className={`w-full flex items-center gap-2.5 min-h-[38px] px-2.5 py-2 rounded-lg text-start text-xs font-semibold border transition-colors cursor-pointer ${
              route.view === 'promo_cards'
                ? 'border-[var(--accent-gold)] bg-[var(--bg-surface-subtle)] text-[var(--accent-primary)]'
                : 'border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]'
            }`}
          >
            <Share2 className="w-4 h-4 shrink-0 text-[var(--accent-secondary)]" />
            <span className="min-w-0 break-words leading-snug">
              {lang === 'ar' ? 'بطاقات الدعاية الجاهزة للنشر' : 'Promo Social Cards'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileDrawerOpen(false);
              setDeferredWidgetsReady(true);
              window.setTimeout(() => {
                window.dispatchEvent(new CustomEvent('zahed:open-permissions-setup'));
              }, 30);
            }}
            className="w-full flex items-center gap-2.5 min-h-[38px] px-2.5 py-2 rounded-lg text-start text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] border border-[var(--border-hairline)] transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 shrink-0 text-[var(--accent-secondary)]" />
            <span className="min-w-0 break-words leading-snug">
              {lang === 'ar'
                ? 'الأذونات (الموقع والأذان والخلفية)'
                : 'Permissions (Location, Adhan & Background)'}
            </span>
          </button>
          <PWAInstallButton lang={lang} variant="sidebar" />
        </div>
      </nav>
    </div>
  );

  if (isEmbedMode) {
    const fullOpenUrl = buildAbsoluteShareUrl(route);
    return (
      <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <main className="flex-1 px-2.5 sm:px-4 py-3">{children}</main>
        <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 min-w-0">
            <BrandMark variant="icon" size="sm" />
            <span className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] break-words">
              {lang === 'ar' ? 'الزاهد — موسوعة المعرفة الإسلامية' : 'Al-Zahid Islamic Encyclopedia'}
            </span>
          </div>
          <a
            href={fullOpenUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline shrink-0"
          >
            <span>{lang === 'ar' ? 'افتح المنصة كاملة' : 'Open Full Platform'}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </footer>
        <QuickShareSheetModal
          isAr={lang === 'ar'}
          onOpenPromoStudio={() => navigate({ view: 'promo_cards' })}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Compact Single-Row Top Bar (<= 64px height, balanced & never overflowing on narrow phones) */}
      <header className="sticky top-0 z-40 h-14 sm:h-16 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-sm">
        <div className="h-full max-w-[1440px] mx-auto px-1.5 sm:px-5 flex items-center justify-between gap-1 sm:gap-4">
          {/* Zone 1: Mobile menu trigger + Official Derived Icon (Wordmark shown on sm+ to keep mobile clean) */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label={t.nav.openMenu}
              title={t.nav.openMenu}
              className="lg:hidden w-8 h-8 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              aria-label={t.brand.name}
              title={t.brand.name}
              className="flex items-center gap-1.5 text-start cursor-pointer whitespace-nowrap shrink-0 rounded-lg py-0.5 px-0.5"
            >
              <BrandMark variant="icon" size="sm" />
            </button>
          </div>

          {/* Zone 2: 4 Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium shrink-0"
          >
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                route.view === 'home'
                  ? 'border-[var(--zahed-gold)] text-[var(--text-primary)] font-semibold'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {uiStrings.navHome}
            </button>

            <button
              type="button"
              onClick={handleNavEncyclopedias}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                route.view === 'encyclopedia' &&
                route.slug !== 'my-library' &&
                route.slug !== 'global-search'
                  ? 'border-[var(--zahed-gold)] text-[var(--text-primary)] font-semibold'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {uiStrings.navEncyclopedias}
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'methodology' })}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                route.view === 'methodology'
                  ? 'border-[var(--zahed-gold)] text-[var(--text-primary)] font-semibold'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {uiStrings.navMethodology}
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'search' })}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                route.view === 'search' ||
                (route.view === 'encyclopedia' && route.slug === 'global-search')
                  ? 'border-[var(--zahed-gold)] text-[var(--text-primary)] font-semibold'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {uiStrings.navSearch}
            </button>
          </nav>

          {/* Zone 3: Clean Action Bar — RTL Far-Left Order: [Globe] [Theme] [Zoom] [Bookmark] [Bell] [Refresh] */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleForceRefreshApp}
              disabled={!isOnline || isRefreshingApp}
              aria-disabled={!isOnline || isRefreshingApp}
              aria-label={refreshTooltip}
              title={refreshTooltip}
              className={`relative w-8 h-8 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg border transition-all shrink-0 ${
                isOnline && hasAppUpdate && !isRefreshingApp
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-gold)] shadow-[0_0_12px_rgba(200,155,60,0.45)] active:scale-95 cursor-pointer'
                  : isOnline
                    ? 'zahed-refresh-online border-emerald-500/50 text-emerald-700 dark:text-emerald-300 hover:border-emerald-400 active:scale-95 cursor-pointer disabled:opacity-70'
                    : 'zahed-refresh-offline border-slate-400/45 dark:border-slate-500/45 text-slate-500 dark:text-slate-400 cursor-not-allowed'
              }`}
            >
              <span className="relative inline-flex items-center justify-center">
                <RefreshCw
                  className={`w-4 h-4 shrink-0 relative z-10 ${
                    isRefreshingApp ? 'animate-spin text-[var(--zahed-gold)]' : ''
                  }`}
                />
                {isOnline && hasAppUpdate && !isRefreshingApp && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 -end-1.5 z-20 w-3.5 h-3.5 rounded-full bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] inline-flex items-center justify-center shadow-sm animate-bounce"
                  >
                    <Download className="w-2.5 h-2.5 stroke-[2.75]" />
                  </span>
                )}
              </span>
            </button>

            <NotificationBellPopover />

            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'my-library' })}
              aria-label={uiStrings.navMyLibrary}
              title={uiStrings.navMyLibrary}
              className={`relative w-8 h-8 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg border shrink-0 cursor-pointer ${
                route.view === 'encyclopedia' && route.slug === 'my-library'
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <Bookmark className="w-4 h-4 shrink-0" />
              {bookmarks.length > 0 && (
                <span className="absolute -top-1 -end-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-[11px] font-bold leading-none inline-flex items-center justify-center tabular-nums">
                  {bookmarks.length}
                </span>
              )}
            </button>

            {/* Explicit 7-Step Text Zoom Popover (85% -> 130%) — active only on text routes */}
            <div ref={zoomMenuRef} className="relative shrink-0">
              <button
                type="button"
                disabled={!isTextZoomRoute(route)}
                aria-disabled={!isTextZoomRoute(route)}
                onClick={() => {
                  if (!isTextZoomRoute(route)) return;
                  setZoomMenuOpen((v) => !v);
                }}
                aria-haspopup="dialog"
                aria-expanded={zoomMenuOpen && isTextZoomRoute(route)}
                aria-label={
                  !isTextZoomRoute(route)
                    ? 'الزوم للنص بس'
                    : lang === 'ar'
                      ? 'تكبير وتصغير النص'
                      : 'Text zoom controls'
                }
                title={
                  !isTextZoomRoute(route)
                    ? 'الزوم للنص بس'
                    : lang === 'ar'
                      ? `تكبير وتصغير النص (${formatZoomPercent(zoomStep, true)})`
                      : `Text Zoom (${formatZoomPercent(zoomStep, false)})`
                }
                className={`w-8 h-8 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg border shrink-0 transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                  isTextZoomRoute(route) && (zoomStep !== DEFAULT_ZOOM_STEP || zoomMenuOpen)
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] cursor-pointer'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer'
                }`}
              >
                <ZoomIn className="w-4 h-4 shrink-0" />
              </button>

              {zoomMenuOpen && isTextZoomRoute(route) && (
                <div
                  role="dialog"
                  aria-label={lang === 'ar' ? 'تكبير وتصغير النص' : 'Text zoom controls'}
                  className="absolute end-0 mt-2 z-50 min-w-[230px] max-w-[calc(100vw-1.5rem)] rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-3 shadow-2xl space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={zoomStep <= 0}
                      aria-disabled={zoomStep <= 0}
                      onClick={() => setZoomStep(Math.max(0, zoomStep - 1) as ZoomStep)}
                      aria-label={lang === 'ar' ? 'تصغير النص' : 'Zoom out'}
                      className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <ZoomOut className="w-4 h-4 shrink-0" />
                    </button>

                    <span
                      aria-live="polite"
                      className="px-2 text-sm font-extrabold text-[var(--text-primary)] tabular-nums"
                    >
                      {formatZoomPercent(zoomStep, lang === 'ar')}
                    </span>

                    <button
                      type="button"
                      disabled={zoomStep >= 6}
                      aria-disabled={zoomStep >= 6}
                      onClick={() => setZoomStep(Math.min(6, zoomStep + 1) as ZoomStep)}
                      aria-label={lang === 'ar' ? 'تكبير النص' : 'Zoom in'}
                      className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--zahed-gold)] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4 shrink-0" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={zoomStep === DEFAULT_ZOOM_STEP}
                    aria-disabled={zoomStep === DEFAULT_ZOOM_STEP}
                    onClick={() => setZoomStep(DEFAULT_ZOOM_STEP)}
                    className="w-full min-h-[34px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] disabled:opacity-45 disabled:cursor-not-allowed text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === 'ar' ? 'إعادة الضبط' : 'Reset'}</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
              title={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
              className="w-8 h-8 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)] shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[var(--zahed-gold)]" />
              ) : (
                <Moon className="w-4 h-4 text-[var(--zahed-petrol)]" />
              )}
            </button>

            {/* Globe 9-Language Selector Dropdown (3rd from far-left in RTL) */}
            <div ref={langMenuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label={uiStrings.chooseLanguage}
                title={`${uiStrings.chooseLanguage}: ${currentLocaleDef.nativeName}`}
                className="h-8 w-8 sm:h-10 sm:w-auto sm:px-2.5 inline-flex items-center justify-center gap-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:bg-[var(--zahed-petrol-hover)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] dark:hover:opacity-90 text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{currentLocaleDef.shortCode}</span>
                <ChevronDown
                  className={`hidden sm:inline w-3 h-3 shrink-0 transition-transform duration-150 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={uiStrings.chooseLanguage}
                  className="absolute end-0 mt-2 w-60 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl py-1.5 z-50 overflow-hidden"
                >
                  <div className="px-3.5 py-2 border-b border-[var(--border-hairline)] flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[var(--text-muted)]">
                      {uiStrings.chooseLanguage}
                    </span>
                    <Globe className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                  </div>
                  <div className="max-h-80 overflow-y-auto py-1">
                    {SUPPORTED_LOCALES.map((locItem) => {
                      const active = locItem.code === locale;
                      return (
                        <button
                          key={locItem.code}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setLocale(locItem.code);
                            setLangMenuOpen(false);
                          }}
                          className={`w-full px-3.5 py-2 text-start flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] font-bold'
                              : 'text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <span className="text-base leading-none shrink-0" aria-hidden="true">
                              {locItem.flag}
                            </span>
                            <span className="min-w-0 break-words">
                              <span className="font-bold me-1.5">{locItem.shortCode}</span>
                              <span>{locItem.nativeName}</span>
                            </span>
                          </span>
                          {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.sidebarTitle}
        >
          <div
            className="fixed inset-0 bg-[var(--zahed-midnight)]/55 backdrop-blur-[2px]"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative z-10 w-[86vw] max-w-xs h-full bg-[var(--bg-sidebar)] border-e border-[var(--border-hairline)] flex flex-col shadow-xl zahed-scroll-contain">
            <div className="h-16 px-4 border-b border-[var(--border-hairline)] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BrandMark variant="icon" size="sm" />
              </div>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label={t.nav.closeMenu}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Mobile Nav Links */}
            <div className="px-3 py-2.5 border-b border-[var(--border-hairline)] flex items-center gap-1.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => {
                  navigate({ view: 'home' });
                  setMobileDrawerOpen(false);
                }}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav.home}
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate({ view: 'methodology' });
                  setMobileDrawerOpen(false);
                }}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav.methodology}
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate({ view: 'search' });
                  setMobileDrawerOpen(false);
                }}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav.search}
              </button>
            </div>

            <div className="flex-1 overflow-hidden">
              {renderSidebarContent(mobileSidebarNavRef)}
            </div>
          </aside>
        </div>
      )}

      <FamilyInviteWelcomeBanner />
      <NativeHealthBar isAr={lang === 'ar'} />

      {parentLock.locked && (
        <div
          role="status"
          className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] border-b border-[var(--zahed-gold)]/50 px-3 sm:px-6 py-2"
        >
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="inline-flex items-center gap-2 font-bold">
              <Lock className="w-3.5 h-3.5 text-[var(--zahed-gold)] shrink-0" />
              <span>
                {lang === 'ar'
                  ? 'قفل الوالدين مُفعّل لحماية الطفل داخل «براعم الزاهد»'
                  : 'Parent PIN Lock is active — browsing safely inside Al-Zahid Buds'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setParentUnlockOpen(true)}
              className="min-h-[30px] px-3 rounded-lg bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] font-bold hover:opacity-95 cursor-pointer"
            >
              {lang === 'ar' ? 'فك القفل برقم سري' : 'Unlock with PIN'}
            </button>
          </div>
        </div>
      )}

      {/* Main Workspace: Persistent Desktop Sidebar (auto-collapsed on reading routes with toggle) + Content Column */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        {showDesktopSidebar && (
          <aside className="hidden lg:block w-72 xl:w-80 shrink-0 border-e border-[var(--border-hairline)] bg-[var(--bg-sidebar)] sticky top-16 h-[calc(100vh-4rem)] zahed-scroll-contain">
            {renderSidebarContent(desktopSidebarNavRef)}
          </aside>
        )}

        <div className="flex-1 min-w-0 flex flex-col">
          {route.view !== 'home' && (
            <nav
              aria-label={lang === 'ar' ? 'شريط التنقل السريع' : 'Quick Page Navigation'}
              className="px-4 sm:px-6 lg:px-10 pt-3 pb-1 flex items-center justify-between gap-2 max-w-[1440px] w-full"
            >
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={!canGoBack}
                  aria-label={lang === 'ar' ? 'رجوع للصفحة السابقة' : 'Back to previous page'}
                  className="min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  {lang === 'ar' ? (
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronLeft className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {locale === 'ar'
                      ? 'رجوع'
                      : locale === 'es'
                        ? 'Atrás'
                        : locale === 'fr'
                          ? 'Retour'
                          : locale === 'nl'
                            ? 'Terug'
                            : locale === 'de'
                              ? 'Zurück'
                              : locale === 'tr'
                                ? 'Geri'
                                : locale === 'id'
                                  ? 'Kembali'
                                  : locale === 'it'
                                    ? 'Indietro'
                                    : 'Back'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={goForward}
                  disabled={!canGoForward}
                  aria-label={lang === 'ar' ? 'الصفحة التالية' : 'Forward'}
                  className="min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>
                    {locale === 'ar'
                      ? 'للأمام'
                      : locale === 'es'
                        ? 'Adelante'
                        : locale === 'fr'
                          ? 'Suivant'
                          : locale === 'nl'
                            ? 'Vooruit'
                            : locale === 'de'
                              ? 'Vor'
                              : locale === 'tr'
                                ? 'İleri'
                                : locale === 'id'
                                  ? 'Maju'
                                  : locale === 'it'
                                    ? 'Avanti'
                                    : 'Forward'}
                  </span>
                  {lang === 'ar' ? (
                    <ChevronLeft className="w-4 h-4 shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  )}
                </button>
              </div>

              <div className="inline-flex items-center gap-1.5 shrink-0">
                {isReadingRoute && (
                  <button
                    type="button"
                    onClick={toggleReadingSidebar}
                    aria-expanded={readingSidebarOpen}
                    aria-label={
                      lang === 'ar'
                        ? readingSidebarOpen
                          ? 'إخفاء القائمة الجانبية لتوسيع القراءة'
                          : 'إظهار القائمة الجانبية'
                        : readingSidebarOpen
                          ? 'Hide sidebar for wider reading'
                          : 'Show navigation sidebar'
                    }
                    className="hidden lg:inline-flex min-h-[36px] px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] hover:border-[var(--zahed-gold)] items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Menu className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {lang === 'ar'
                        ? readingSidebarOpen
                          ? 'إخفاء القائمة الجانبية'
                          : 'إظهار القائمة الجانبية'
                        : readingSidebarOpen
                          ? 'Hide Sidebar'
                          : 'Show Sidebar'}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={goHome}
                  aria-label={t.nav.home}
                  className="min-h-[36px] px-3 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:border-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
                >
                  <Home className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.nav.home}</span>
                </button>
              </div>
            </nav>
          )}
          <main className="flex-1 px-3 sm:px-6 lg:px-10 py-4 sm:py-7">
            <div className={isTextZoomRoute(route) ? 'zahed-text-zoom' : undefined}>
              {children}
            </div>
          </main>

          {/* Quiet Institutional Footer */}
          <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 px-3 sm:px-6 lg:px-10 py-7">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-3">
                <BrandMark variant="icon" size="sm" className="mt-0.5" />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                    <span className="font-editorial text-base">{t.brand.name}</span>
                    <span aria-hidden="true" className="text-[var(--zahed-gold)]">·</span>
                    <span className="text-xs font-normal text-[var(--text-secondary)]">
                      {t.brand.tagline}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1 max-w-xl">
                    {t.footer.rightsNote}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
                <button
                  type="button"
                  onClick={() => navigate({ view: 'methodology', tab: 'charter' })}
                  className="hover:text-[var(--text-primary)] hover:underline whitespace-nowrap cursor-pointer"
                >
                  {lang === 'ar' ? 'المنهج والتوثيق' : 'Methodology'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'methodology', tab: 'terms' })}
                  className="hover:text-[var(--text-primary)] hover:underline whitespace-nowrap cursor-pointer"
                >
                  {lang === 'ar' ? 'الشروط والأحكام' : 'Terms & Conditions'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'methodology', tab: 'privacy' })}
                  className="hover:text-[var(--text-primary)] hover:underline whitespace-nowrap cursor-pointer"
                >
                  {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'methodology', tab: 'rights' })}
                  className="hover:text-[var(--text-primary)] hover:underline whitespace-nowrap cursor-pointer"
                >
                  {lang === 'ar' ? 'حقوق الملكية' : 'Intellectual Property'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'search' })}
                  className="hover:text-[var(--text-primary)] hover:underline whitespace-nowrap cursor-pointer"
                >
                  {t.footer.searchLink}
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'encyclopedia', slug: 'my-library' })}
                  className="hover:text-[var(--text-primary)] hover:underline whitespace-nowrap cursor-pointer"
                >
                  {t.footer.libraryLink}
                </button>
              </div>
            </div>
            {footerButtons.length > 0 && (
              <div className="max-w-5xl mx-auto mt-5 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2.5">
                {footerButtons.map((btn) => (
                  <CmsActionButton key={btn.id} btn={btn} />
                ))}
              </div>
            )}
          </footer>
        </div>
      </div>

      {isOnline && hasAppUpdate && !isRefreshingApp && !updateBannerDismissed && !refreshNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[calc(var(--header-height,60px)+0.5rem)] inset-x-3 sm:inset-x-auto sm:end-4 z-50 max-w-md rounded-xl border border-[var(--zahed-gold)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-bold text-[var(--text-primary)] shadow-lg backdrop-blur-md flex items-center justify-between gap-2.5"
        >
          <button
            type="button"
            onClick={handleForceRefreshApp}
            className="flex items-center gap-2 min-w-0 text-start cursor-pointer hover:opacity-90"
          >
            <Download className="w-4 h-4 shrink-0 text-[var(--zahed-gold)] animate-bounce" />
            <span className="min-w-0 break-words leading-snug">
              {lang === 'ar'
                ? 'يوجد تحديث الآن — برجاء التحديث'
                : 'Update available now — please update'}
            </span>
          </button>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleForceRefreshApp}
              className="px-2.5 py-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-[11px] font-bold cursor-pointer"
            >
              {lang === 'ar' ? 'تحديث' : 'Update'}
            </button>
            <button
              type="button"
              onClick={() => setUpdateBannerDismissed(true)}
              aria-label={lang === 'ar' ? 'إغلاق' : 'Dismiss'}
              className="w-6 h-6 rounded-md inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {refreshNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[calc(var(--header-height,60px)+0.5rem)] inset-x-3 sm:inset-x-auto sm:end-4 z-50 max-w-md rounded-xl border border-amber-500/35 bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-lg backdrop-blur-md"
        >
          {refreshNotice}
        </div>
      )}
      {!rafiqiReady && !(route.view === 'encyclopedia' && route.slug === 'quran') && (
        <div className="fixed bottom-3 end-3 sm:bottom-5 sm:end-5 z-40">
          <button
            type="button"
            onClick={() => {
              (window as unknown as { __zahedAutoOpenRafiqi?: boolean }).__zahedAutoOpenRafiqi = true;
              setDeferredWidgetsReady(true);
              setRafiqiReady(true);
            }}
            aria-label={lang === 'ar' ? 'رفيقي — اضغط للتحدث' : 'Rafiqi — Tap to chat'}
            title={lang === 'ar' ? 'رفيقي — اضغط للتحدث' : 'Rafiqi — Tap to chat'}
            className="relative zahed-floating-avatar group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zahed-gold)] cursor-pointer"
          >
            <img
              src={resolvePublicAssetUrl('assets/aistudio/rafiqi-avatar.webp')}
              alt={lang === 'ar' ? 'رفيقي' : 'Rafiqi'}
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-16 sm:h-24 w-auto object-contain select-none pointer-events-none transition-transform duration-200 group-hover:scale-105"
            />
          </button>
        </div>
      )}
      {deferredWidgetsReady && (
        <SilentWidgetBoundary widgetName="DeferredWidgets">
          <Suspense fallback={null}>
            <FloatingQuickDock />
            <GentleScreenDhikrBanner />
            {dailyFaithReady && <DailyFaithModal />}
            {rafiqiReady && <ZahedChatbotWidget />}
            <WorshipGlobalScheduler />
            {onboardingReady && <WorshipOnboardingModal />}
            {quickShareReady && (
              <QuickShareSheetModal
                isAr={lang === 'ar'}
                onOpenPromoStudio={() => navigate({ view: 'promo_cards' })}
              />
            )}
            {guestGateReady && <GuestAuthGateModal />}
          </Suspense>
        </SilentWidgetBoundary>
      )}

      {offlineModalOpen && (
        <Suspense fallback={null}>
          <QuranOfflineDownloadModal
            lang={lang}
            onClose={() => setOfflineModalOpen(false)}
            onOpenQuran={() => navigate({ view: 'encyclopedia', slug: 'quran' })}
          />
        </Suspense>
      )}

      {parentUnlockOpen && (
        <Suspense fallback={null}>
          <ParentPinLockModal
            mode="unlock"
            onClose={() => setParentUnlockOpen(false)}
            onUnlocked={() => {
              setParentLock(loadParentLockState());
              setParentUnlockOpen(false);
            }}
          />
        </Suspense>
      )}

      {dhikrChallengeMounted && (
        <Suspense fallback={null}>
          <DhikrChallengePage
            open={dhikrChallengeOpen}
            onClose={() => setDhikrChallengeOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
};
