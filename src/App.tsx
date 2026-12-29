/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { RouteChunkBoundary, SilentWidgetBoundary, lazyWithRetry } from './lib/lazyWithRetry';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CmsProvider, useCms } from './context/CmsContext';
import { ContentProvider } from './context/ContentContext';
import { ChatbotProvider } from './context/ChatbotContext';
import { AppProvider, useApp } from './context/AppContext';
import { BackgroundAudioProvider } from './context/BackgroundAudioContext';
import { LayoutShell } from './components/LayoutShell';
import { ArabicDigitsGuard } from './components/common/ArabicDigitsGuard';
import { ZahidLoadingLogo } from './components/common/ZahidLoadingLogo';
import { ENCYCLOPEDIA_MAP } from './data/encyclopedias';
import { SCHOLARS_SUMMARIES } from './data/scholarsSummary';
import { buildCleanPath } from './lib/cleanRoutes';
import {
  recordReadingProgress,
  syncReadingProgressFromCloud,
} from './lib/readingProgressService';
import {
  installGlobalAudioGuard,
  stopAllPageAudio,
} from './lib/globalAudioCoordinator';
import { stopOfflineSpeech } from './lib/offlineSpeechService';
import { HomePage } from './pages/HomePage';
import {
  getNativeAuthBridgeParams,
  NativeAuthBridgePage,
} from './components/account/NativeAuthBridgePage';

const EncyclopediaLandingPage = lazyWithRetry(() =>
  import('./pages/EncyclopediaLandingPage').then((m) => ({ default: m.EncyclopediaLandingPage }))
);
const EntryDetailPage = lazyWithRetry(() =>
  import('./pages/EntryDetailPage').then((m) => ({ default: m.EntryDetailPage }))
);
const MethodologyPage = lazyWithRetry(() =>
  import('./pages/MethodologyPage').then((m) => ({ default: m.MethodologyPage }))
);
const SearchPage = lazyWithRetry(() =>
  import('./pages/SearchPage').then((m) => ({ default: m.SearchPage }))
);
const AccountPage = lazyWithRetry(() =>
  import('./pages/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const AdminCmsPage = lazyWithRetry(() =>
  import('./pages/AdminCmsPage').then((m) => ({ default: m.AdminCmsPage }))
);
const CustomCmsPage = lazyWithRetry(() =>
  import('./pages/CustomCmsPage').then((m) => ({ default: m.CustomCmsPage }))
);
const ScholarEncyclopediaPage = lazyWithRetry(() =>
  import('./pages/ScholarEncyclopediaPage').then((m) => ({ default: m.ScholarEncyclopediaPage }))
);
const IslamicRadioPage = lazyWithRetry(() =>
  import('./pages/IslamicRadioPage').then((m) => ({ default: m.IslamicRadioPage }))
);
const StandaloneCalculatorPage = lazyWithRetry(() =>
  import('./pages/StandaloneCalculatorPage').then((m) => ({ default: m.StandaloneCalculatorPage }))
);
const ZahidMushafExperience = lazyWithRetry(() =>
  import('./mushaf/mushafModule').then((m) => ({ default: m.ZahidMushafExperience }))
);
const CompanionModePage = lazyWithRetry(() =>
  import('./pages/CompanionModePage').then((m) => ({ default: m.CompanionModePage }))
);
const FamilyChallengePage = lazyWithRetry(() =>
  import('./pages/FamilyChallengePage').then((m) => ({ default: m.FamilyChallengePage }))
);
const PromoCardsPage = lazyWithRetry(() =>
  import('./pages/PromoCardsPage').then((m) => ({ default: m.PromoCardsPage }))
);
const GroupKhatmahPage = lazyWithRetry(() =>
  import('./pages/GroupKhatmahPage').then((m) => ({ default: m.GroupKhatmahPage }))
);
const NotFoundPage = lazyWithRetry(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const FounderMessageModal = lazyWithRetry(
  () => import('./components/home/FounderMessageModal').then((m) => ({ default: m.FounderMessageModal })),
  { retries: 2, silentFallback: true, label: 'FounderMessage' }
);
const WelcomeAuthModal = lazyWithRetry(
  () => import('./components/account/WelcomeAuthModal').then((m) => ({ default: m.WelcomeAuthModal })),
  { retries: 2, silentFallback: true, label: 'WelcomeAuth' }
);
const WorshipBackgroundScheduler = lazyWithRetry(
  () =>
    import('./components/worship/WorshipBackgroundScheduler').then((m) => ({
      default: m.WorshipBackgroundScheduler,
    })),
  { retries: 2, silentFallback: true, label: 'WorshipBackgroundScheduler' }
);
const FcmNotificationsManager = lazyWithRetry(
  () =>
    import('./components/FcmNotificationsManager').then((m) => ({
      default: m.FcmNotificationsManager,
    })),
  { retries: 2, silentFallback: true, label: 'FcmNotificationsManager' }
);

const RouteLoadingFallback: React.FC = () => (
  <ZahidLoadingLogo labelAr="جارٍ فتح القسم..." labelEn="Opening section..." />
);

const AppRouter: React.FC = () => {
  const { route, navigate } = useApp();
  const { user, authReady } = useAuth();
  const { trackRouteView, trackClickEvent } = useCms();

  const routePathKey =
    route.view === 'encyclopedia'
      ? `enc/${route.slug}`
      : route.view === 'radio'
        ? route.stationId
          ? `radio/${route.stationId}`
          : 'radio'
        : route.view === 'scholar'
          ? `scholar/${route.scholarId}`
          : route.view === 'entry'
            ? `entry/${route.id.slice(0, 40)}`
            : route.view === 'custom_page'
              ? `page/${route.slug}`
              : route.view;

  // Enforce global single-audio exclusivity and stop page-scoped audio on every navigation
  useEffect(() => {
    installGlobalAudioGuard();
  }, []);

  const fullNavigationKey = buildCleanPath(route);
  useEffect(() => {
    stopAllPageAudio(false);
    stopOfflineSpeech();
  }, [fullNavigationKey]);

  // Hydrate cloud-synced "Continue Where You Left Off" checkpoints once verified user signs in
  useEffect(() => {
    if (!authReady || !user?.uid || !user.emailVerified) return;
    void syncReadingProgressFromCloud(user.uid);
  }, [authReady, user?.uid, user?.emailVerified]);

  // Automatically record reading checkpoints across all encyclopedias & scholars
  // (Aqidah chapters/hadiths record their exact granular chapter directly inside AqidahEncyclopediaWorkspace)
  useEffect(() => {
    const cleanPath = buildCleanPath(route);
    if (route.view === 'encyclopedia') {
      if (
        route.slug === 'aqidah' ||
        route.slug === 'fiqh' ||
        route.slug === 'adhkar' ||
        route.slug === 'my-library'
      ) {
        return;
      }
      const enc = ENCYCLOPEDIA_MAP[route.slug];
      if (!enc) return;
      const branch = route.branchId
        ? enc.branches.find((b) => b.id === route.branchId)
        : undefined;
      recordReadingProgress({
        sectionId: enc.id,
        titleAr: branch ? `${enc.shortTitle.ar}: ${branch.title.ar}` : enc.title.ar,
        titleEn: branch ? `${enc.shortTitle.en}: ${branch.title.en}` : enc.title.en,
        subtitleAr: enc.subtitle.ar,
        subtitleEn: enc.subtitle.en,
        routePath: cleanPath,
        itemId: route.branchId,
      });
    } else if (route.view === 'scholar') {
      const scholar = SCHOLARS_SUMMARIES.find((s) => s.id === route.scholarId);
      if (!scholar) return;
      recordReadingProgress({
        sectionId: `scholar_${scholar.id}`,
        titleAr: scholar.name.ar,
        titleEn: scholar.name.en,
        subtitleAr: scholar.epithet.ar,
        subtitleEn: scholar.epithet.en,
        routePath: cleanPath,
        itemId: route.chapterId || route.volumeId,
      });
    } else if (route.view === 'memorization') {
      recordReadingProgress({
        sectionId: 'memorization',
        titleAr: 'مدرب الحفظ والتسميع القرآني',
        titleEn: 'Quran Memorization Coach',
        subtitleAr: 'مواصلة الحفظ والمراجعة اليومية',
        subtitleEn: 'Resume daily Quran memorization',
        routePath: cleanPath,
      });
    }
  }, [route]);

  // Quota-efficient batched route view tracking
  useEffect(() => {
    trackRouteView(routePathKey);
  }, [routePathKey, trackRouteView]);

  // Lightweight click interaction tracking (batched, never writes per click)
  useEffect(() => {
    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target && typeof target.closest === 'function' && target.closest('button, a')) {
        trackClickEvent(routePathKey);
      }
    };
    document.addEventListener('click', onGlobalClick, { passive: true });
    return () => document.removeEventListener('click', onGlobalClick);
  }, [routePathKey, trackClickEvent]);

  const renderRoute = () => {
    switch (route.view) {
      case 'home':
        return <HomePage />;
      case 'radio':
        return <IslamicRadioPage initialStationId={route.stationId} />;
      case 'inheritance':
        return <StandaloneCalculatorPage mode="inheritance" />;
      case 'zakah':
        return <StandaloneCalculatorPage mode="zakah" />;
      case 'memorization':
        return (
          <div className="fixed inset-0 z-50 w-screen h-[100dvh] overflow-hidden">
            <ZahidMushafExperience
              initialSurah={route.surah}
              initialAyah={route.ayah}
              initialOpenHifz
              initialHifzTab="hifz"
              onOpenGroupKhatmah={() => navigate({ view: 'group_khatmah' })}
              onBack={() => navigate({ view: 'encyclopedia', slug: 'quran' })}
            />
          </div>
        );
      case 'group_khatmah':
        return <GroupKhatmahPage code={route.code} />;
      case 'companion':
        return <CompanionModePage />;
      case 'family_challenge':
        return <FamilyChallengePage />;
      case 'promo_cards':
        return <PromoCardsPage />;
      case 'encyclopedia':
        return (
          <EncyclopediaLandingPage
            slug={route.slug}
            initialBranchId={route.branchId}
          />
        );
      case 'scholar':
        return (
          <ScholarEncyclopediaPage
            scholarId={route.scholarId}
            initialVolumeId={route.volumeId}
            initialChapterId={route.chapterId}
          />
        );
      case 'entry':
        return <EntryDetailPage entryId={route.id} />;
      case 'custom_page':
        return <CustomCmsPage slug={route.slug} />;
      case 'methodology':
        return <MethodologyPage initialTab={route.tab} />;
      case 'search':
        return <SearchPage initialQuery={route.query} />;
      case 'account':
        return <AccountPage initialTab={route.tab} />;
      case 'admin':
        return <AdminCmsPage initialTab={route.tab} />;
      case 'not_found':
        return <NotFoundPage attemptedPath={route.attemptedPath} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <RouteChunkBoundary resetKey={routePathKey}>
      <Suspense fallback={<RouteLoadingFallback />}>{renderRoute()}</Suspense>
    </RouteChunkBoundary>
  );
};

const DeferredBootModals: React.FC = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 450);
    return () => window.clearTimeout(t);
  }, []);
  if (!ready) return null;
  return (
    <SilentWidgetBoundary widgetName="BootModals">
      <Suspense fallback={null}>
        <WorshipBackgroundScheduler />
        <FcmNotificationsManager />
        <FounderMessageModal />
        <WelcomeAuthModal />
      </Suspense>
    </SilentWidgetBoundary>
  );
};

export default function App() {
  const nativeAuthBridge = getNativeAuthBridgeParams();
  if (nativeAuthBridge) {
    return (
      <ErrorBoundary>
        <NativeAuthBridgePage params={nativeAuthBridge} />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <AuthProvider>
        <CmsProvider>
          <ContentProvider>
            <ChatbotProvider>
              <AppProvider>
                <BackgroundAudioProvider>
                  <ArabicDigitsGuard />
                  <LayoutShell>
                    <AppRouter />
                  </LayoutShell>
                  <DeferredBootModals />
                </BackgroundAudioProvider>
              </AppProvider>
            </ChatbotProvider>
          </ContentProvider>
        </CmsProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
