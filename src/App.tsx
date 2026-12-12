/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { CmsProvider, useCms } from './context/CmsContext';
import { ContentProvider } from './context/ContentContext';
import { ChatbotProvider } from './context/ChatbotContext';
import { AppProvider, useApp } from './context/AppContext';
import { BackgroundAudioProvider } from './context/BackgroundAudioContext';
import { LayoutShell } from './components/LayoutShell';
import { FounderMessageModal } from './components/home/FounderMessageModal';
import { WelcomeAuthModal } from './components/account/WelcomeAuthModal';
import { HomePage } from './pages/HomePage';
import { EncyclopediaLandingPage } from './pages/EncyclopediaLandingPage';
import { EntryDetailPage } from './pages/EntryDetailPage';
import { MethodologyPage } from './pages/MethodologyPage';
import { SearchPage } from './pages/SearchPage';
import { AccountPage } from './pages/AccountPage';
import { AdminCmsPage } from './pages/AdminCmsPage';
import { CustomCmsPage } from './pages/CustomCmsPage';
import { ScholarEncyclopediaPage } from './pages/ScholarEncyclopediaPage';
import { IslamicRadioPage } from './pages/IslamicRadioPage';
import { StandaloneCalculatorPage } from './pages/StandaloneCalculatorPage';
import { QuranMemorizationPage } from './pages/QuranMemorizationPage';
import { CompanionModePage } from './pages/CompanionModePage';
import { FamilyChallengePage } from './pages/FamilyChallengePage';
import { PromoCardsPage } from './pages/PromoCardsPage';
import { GroupKhatmahPage } from './pages/GroupKhatmahPage';

const AppRouter: React.FC = () => {
  const { route } = useApp();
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

  // Quota-efficient batched route view tracking
  useEffect(() => {
    trackRouteView(routePathKey);
  }, [routePathKey, trackRouteView]);

  // Lightweight click interaction tracking (batched, never writes per click)
  useEffect(() => {
    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a')) {
        trackClickEvent(routePathKey);
      }
    };
    document.addEventListener('click', onGlobalClick, { passive: true });
    return () => document.removeEventListener('click', onGlobalClick);
  }, [routePathKey, trackClickEvent]);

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
      return <QuranMemorizationPage initialSurah={route.surah} initialAyah={route.ayah} />;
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
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CmsProvider>
          <ContentProvider>
            <ChatbotProvider>
              <AppProvider>
                <BackgroundAudioProvider>
                  <LayoutShell>
                    <AppRouter />
                  </LayoutShell>
                  <FounderMessageModal />
                  <WelcomeAuthModal />
                </BackgroundAudioProvider>
              </AppProvider>
            </ChatbotProvider>
          </ContentProvider>
        </CmsProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
