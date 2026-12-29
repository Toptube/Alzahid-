import type { AppRoute } from '../types/zahed';

/** الشاشات اللي ليها زوم نص. القائمة بيضاء: أي شاشة جديدة من غير زوم. */
export function isTextZoomRoute(route: AppRoute): boolean {
  if (route.view === 'encyclopedia') {
    // كل الموسوعات النصية ما عدا المصحف والأذكار/السبحة/المواقيت/القبلة والراديو
    return !['quran', 'adhkar', 'audio', 'my-library', 'global-search'].includes(route.slug);
  }
  return (
    route.view === 'home' ||
    route.view === 'scholar' ||
    route.view === 'entry' ||
    route.view === 'custom_page' ||
    route.view === 'methodology'
  );
}
