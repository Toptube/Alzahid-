import { ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { SCHOLARS_SUMMARIES } from '../data/scholarsSummary';
import type { AppLocale } from '../i18n/languages';
import type { AccountTab, AdminTab, AppRoute, MethodologyTab } from '../types/zahed';

const ENCYCLOPEDIA_SLUG_SET = new Set<string>([
  ...Object.keys(ENCYCLOPEDIA_MAP),
  'scholars',
  'my-library',
  'global-search',
]);

const VALID_METHODOLOGY_TABS = new Set<MethodologyTab>([
  'charter',
  'ethics',
  'rights',
  'terms',
  'privacy',
  'layers',
  'review',
  'design',
]);
const VALID_ACCOUNT_TABS = new Set<AccountTab>([
  'profile',
  'family',
  'auth',
  'roles',
  'audit',
  'security',
]);
const VALID_ADMIN_TABS = new Set<AdminTab>([
  'overview',
  'broadcasts',
  'entries',
  'import',
  'chatbot',
  'pages',
  'drafts',
  'buttons',
  'media',
  'visuals',
  'menus',
  'members',
  'analytics',
  'revisions',
  'backup',
  'audit',
]);

/**
 * Parse a clean path string (or legacy hash/query route) into a typed AppRoute.
 * Supports:
 *  - Clean paths: /quran, /quran/khatmah, /radio, /radio/cairo-quran-official,
 *    /inheritance, /zakah, /yaqeen/tracks, /scholar/shaarawi, /hadith, etc.
 *  - Legacy hash links: #/encyclopedia/quran?branch=khatmah (automatically normalized!)
 */
export function parseHrefToRoute(rawInput: string): AppRoute {
  const trimmed = (rawInput || '/').trim();
  const strippedLeading = trimmed.startsWith('#/') ? trimmed.slice(1) : trimmed.replace(/^#/, '');
  const [beforeHash] = (strippedLeading || '/').split('#');
  const [rawPath, queryPart] = (beforeHash || '/').split('?');
  const params = new URLSearchParams(queryPart || '');
  const segments = rawPath
    .split('/')
    .filter(Boolean)
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    });

  if (segments.length === 0) {
    return { view: 'home' };
  }

  const first = segments[0].toLowerCase();

  // Standalone top-level features with clean shareable URLs
  if (first === 'radio') {
    const stationId = segments[1] || params.get('station') || undefined;
    return { view: 'radio', stationId };
  }
  if (first === 'memorization' || first === 'hifz' || first === 'itqan') {
    const surahNum = segments[1] ? Number(segments[1]) : undefined;
    const ayahNum = segments[2] ? Number(segments[2]) : undefined;
    return {
      view: 'memorization',
      surah: surahNum && Number.isFinite(surahNum) ? surahNum : undefined,
      ayah: ayahNum && Number.isFinite(ayahNum) ? ayahNum : undefined,
    };
  }
  if (first === 'inheritance' || first === 'mawarith') {
    return { view: 'inheritance' };
  }
  if (first === 'zakah' || first === 'zakat') {
    return { view: 'zakah' };
  }
  if (first === 'companion' || first === 'sleep-mode' || first === 'morning-sleep') {
    return { view: 'companion' };
  }
  if (first === 'family-challenge' || first === 'family-quiz') {
    return { view: 'family_challenge' };
  }
  if (first === 'group-khatmah' || first === 'khatmah-group' || first === 'khatma') {
    const code = segments[1] || params.get('code') || undefined;
    return { view: 'group_khatmah', code: code ? code.trim() : undefined };
  }
  if (first === 'promo-cards' || first === 'promo') {
    return { view: 'promo_cards' };
  }

  // Legacy /encyclopedia/:slug support -> maps seamlessly to clean encyclopedia route
  if (first === 'encyclopedia' && segments[1]) {
    const encSlug = segments[1].toLowerCase();
    const branch = segments[2] || params.get('branch') || undefined;
    if (encSlug === 'quran' && (branch === 'hifz' || branch === 'quran-memorization')) {
      return { view: 'memorization' };
    }
    if (encSlug === 'fiqh' && branch === 'inheritance-calc') {
      return { view: 'inheritance' };
    }
    if (encSlug === 'fiqh' && branch === 'zakah-calc') {
      return { view: 'zakah' };
    }
    return {
      view: 'encyclopedia',
      slug: encSlug === 'scholars' ? 'library' : encSlug,
      branchId: branch,
    };
  }

  // Scholar encyclopedias: /scholar/:scholarId or /scholar/:scholarId/:volumeId/:chapterId
  if (first === 'scholar' && segments[1]) {
    return {
      view: 'scholar',
      scholarId: segments[1],
      volumeId: segments[2] || params.get('vol') || undefined,
      chapterId: segments[3] || params.get('ch') || undefined,
    };
  }

  if (first === 'entry' && segments[1]) {
    return { view: 'entry', id: segments[1] };
  }

  if (first === 'page' && segments[1]) {
    return { view: 'custom_page', slug: segments[1] };
  }

  if (first === 'privacy' || first === 'privacy-policy') {
    return { view: 'methodology', tab: 'privacy' };
  }
  if (first === 'terms' || first === 'terms-of-use' || first === 'terms-and-conditions') {
    return { view: 'methodology', tab: 'terms' };
  }
  if (first === 'intellectual-property' || first === 'copyright' || first === 'rights') {
    return { view: 'methodology', tab: 'rights' };
  }
  if (first === 'methodology' || first === 'policies') {
    const rawTab = (segments[1] || params.get('tab') || 'charter').toLowerCase() as MethodologyTab;
    const normalized: MethodologyTab =
      rawTab === 'layers' || rawTab === 'design'
        ? 'charter'
        : rawTab === 'review'
        ? 'rights'
        : VALID_METHODOLOGY_TABS.has(rawTab)
        ? rawTab
        : 'charter';
    return { view: 'methodology', tab: normalized };
  }

  if (first === 'search') {
    return { view: 'search', query: segments[1] || params.get('q') || '' };
  }

  if (first === 'account') {
    const rawTab = (segments[1] || params.get('tab') || '').toLowerCase() as AccountTab;
    return {
      view: 'account',
      tab: VALID_ACCOUNT_TABS.has(rawTab) ? rawTab : undefined,
    };
  }

  if (first === 'admin') {
    const rawTab = (segments[1] || params.get('tab') || '').toLowerCase() as AdminTab;
    return {
      view: 'admin',
      tab: VALID_ADMIN_TABS.has(rawTab) ? rawTab : undefined,
    };
  }

  // Direct clean encyclopedia slugs: /quran, /hadith, /tafsir, /fiqh, /yaqeen/tracks, /library, /buds, etc.
  if (ENCYCLOPEDIA_SLUG_SET.has(first)) {
    const branch = segments[1] || params.get('branch') || undefined;
    if (first === 'quran' && (branch === 'hifz' || branch === 'quran-memorization')) {
      return { view: 'memorization' };
    }
    if (first === 'fiqh' && branch === 'inheritance-calc') {
      return { view: 'inheritance' };
    }
    if (first === 'fiqh' && branch === 'zakah-calc') {
      return { view: 'zakah' };
    }
    return {
      view: 'encyclopedia',
      slug: first === 'scholars' ? 'library' : first,
      branchId: branch,
    };
  }

  // Convenient clean aliases for worship tools inside Adhkar
  if (first === 'prayer-times' || first === 'prayer') {
    return { view: 'encyclopedia', slug: 'adhkar', branchId: 'prayer-times' };
  }
  if (first === 'qibla') {
    return { view: 'encyclopedia', slug: 'adhkar', branchId: 'qibla' };
  }
  if (first === 'calendar' || first === 'hijri') {
    return { view: 'encyclopedia', slug: 'adhkar', branchId: 'hijri-calendar' };
  }
  if (first === 'bookmarks' || first === 'reminders') {
    return { view: 'encyclopedia', slug: 'my-library' };
  }

  return { view: 'not_found', attemptedPath: `/${segments.join('/')}` };
}

/**
 * Parse current browser location (prioritizes legacy hash if present, otherwise clean pathname).
 */
export function isEmbedModeLocation(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search || '');
    return params.get('embed') === '1' || params.get('embed') === 'true';
  } catch {
    return false;
  }
}

export function getRouterBasePrefix(): string {
  const envBase = (import.meta.env.BASE_URL || '/').trim();
  if (envBase && envBase !== '/' && envBase !== './') {
    return `/${envBase.replace(/^\/+|\/+$/g, '')}`;
  }
  if (typeof window !== 'undefined' && window.location.hostname.toLowerCase().endsWith('.github.io')) {
    const firstSeg = window.location.pathname.split('/').filter(Boolean)[0];
    if (
      firstSeg &&
      !ENCYCLOPEDIA_SLUG_SET.has(firstSeg.toLowerCase()) &&
      ![
        'radio',
        'memorization',
        'hifz',
        'inheritance',
        'zakah',
        'companion',
        'family-challenge',
        'group-khatmah',
        'promo-cards',
        'encyclopedia',
        'scholar',
        'entry',
        'page',
        'methodology',
        'privacy',
        'terms',
        'search',
        'account',
        'admin',
      ].includes(firstSeg.toLowerCase())
    ) {
      return `/${firstSeg}`;
    }
  }
  return '';
}

export function applyRouterBasePath(cleanPath: string): string {
  const prefix = getRouterBasePrefix();
  if (!prefix) return cleanPath;
  if (cleanPath === '/' || !cleanPath) return `${prefix}/`;
  return cleanPath.startsWith(prefix) ? cleanPath : `${prefix}${cleanPath.startsWith('/') ? '' : '/'}${cleanPath}`;
}

export function parseCurrentLocationRoute(): {
  route: AppRoute;
  wasLegacyHash: boolean;
} {
  if (typeof window === 'undefined') {
    return { route: { view: 'home' }, wasLegacyHash: false };
  }
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return {
      route: parseHrefToRoute(hash),
      wasLegacyHash: true,
    };
  }
  const prefix = getRouterBasePrefix();
  let pathname = window.location.pathname || '/';
  if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    pathname = pathname.slice(prefix.length) || '/';
  }
  const combined = `${pathname}${window.location.search || ''}`;
  const isEmbed = isEmbedModeLocation();
  return {
    route: parseHrefToRoute(combined),
    wasLegacyHash: Boolean(window.location.search) && !isEmbed,
  };
}

/**
 * Build a 100% clean path-based URL (NO '#' and NO '?') for any AppRoute.
 */
export function buildCleanPath(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'radio':
      return route.stationId
        ? `/radio/${encodeURIComponent(route.stationId)}`
        : '/radio';
    case 'memorization':
      if (route.surah && route.ayah) return `/memorization/${route.surah}/${route.ayah}`;
      if (route.surah) return `/memorization/${route.surah}`;
      return '/memorization';
    case 'group_khatmah':
      return route.code
        ? `/group-khatmah/${encodeURIComponent(route.code)}`
        : '/group-khatmah';
    case 'inheritance':
      return '/inheritance';
    case 'zakah':
      return '/zakah';
    case 'companion':
      return '/companion';
    case 'family_challenge':
      return '/family-challenge';
    case 'promo_cards':
      return '/promo-cards';
    case 'encyclopedia': {
      const slug = route.slug === 'scholars' ? 'library' : route.slug;
      if (slug === 'quran' && (route.branchId === 'hifz' || route.branchId === 'quran-memorization')) {
        return '/memorization';
      }
      if (slug === 'fiqh' && route.branchId === 'inheritance-calc') {
        return '/inheritance';
      }
      if (slug === 'fiqh' && route.branchId === 'zakah-calc') {
        return '/zakah';
      }
      if (
        !route.branchId ||
        (slug === 'quran' && route.branchId === 'mushaf') ||
        (slug === 'audio' && route.branchId === 'rare-concerts') ||
        (slug === 'fiqh' && route.branchId === 'fiqh-sunnah')
      ) {
        return `/${encodeURIComponent(slug)}`;
      }
      return `/${encodeURIComponent(slug)}/${encodeURIComponent(route.branchId)}`;
    }
    case 'scholar': {
      let p = `/scholar/${encodeURIComponent(route.scholarId)}`;
      if (route.volumeId) {
        p += `/${encodeURIComponent(route.volumeId)}`;
        if (route.chapterId) {
          p += `/${encodeURIComponent(route.chapterId)}`;
        }
      }
      return p;
    }
    case 'entry':
      return `/entry/${encodeURIComponent(route.id)}`;
    case 'custom_page':
      return `/page/${encodeURIComponent(route.slug)}`;
    case 'methodology': {
      const normalized =
        !route.tab || route.tab === 'charter' || route.tab === 'layers' || route.tab === 'design'
          ? 'charter'
          : route.tab === 'review'
          ? 'rights'
          : route.tab;
      return normalized !== 'charter'
        ? `/methodology/${encodeURIComponent(normalized)}`
        : '/methodology';
    }
    case 'search':
      return route.query?.trim()
        ? `/search/${encodeURIComponent(route.query.trim())}`
        : '/search';
    case 'account':
      return route.tab
        ? `/account/${encodeURIComponent(route.tab)}`
        : '/account';
    case 'admin':
      return route.tab
        ? `/admin/${encodeURIComponent(route.tab)}`
        : '/admin';
    case 'not_found':
      return route.attemptedPath && route.attemptedPath.startsWith('/')
        ? route.attemptedPath
        : '/404';
  }
}

export const DEFAULT_PUBLIC_ORIGIN = 'https://alzahed.ai.studio';

export function getPublicSiteOrigin(): string {
  if (typeof window === 'undefined') return DEFAULT_PUBLIC_ORIGIN;
  const host = (window.location.hostname || '').toLowerCase();
  if (
    !host ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.startsWith('ais-dev-') ||
    host.startsWith('ais-pre-') ||
    host.endsWith('.run.app')
  ) {
    return DEFAULT_PUBLIC_ORIGIN;
  }
  return window.location.origin;
}

export function buildAbsoluteShareUrl(route: AppRoute): string {
  const path = buildCleanPath(route);
  return `${getPublicSiteOrigin()}${path}`;
}

export function buildAbsoluteEmbedUrl(route: AppRoute): string {
  const base = buildAbsoluteShareUrl(route);
  return `${base}${base.includes('?') ? '&' : '?'}embed=1`;
}

export function getOgImagePathForRoute(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/og/home.jpg';
    case 'radio':
      return '/og/radio.jpg';
    case 'inheritance':
      return '/og/inheritance.jpg';
    case 'zakah':
      return '/og/zakah.jpg';
    case 'memorization':
    case 'group_khatmah':
      return '/og/memorization.jpg';
    case 'companion':
      return '/og/adhkar.jpg';
    case 'family_challenge':
    case 'promo_cards':
      return '/og/family.jpg';
    case 'scholar':
      return '/og/scholars.jpg';
    case 'encyclopedia': {
      const slug = route.slug === 'scholars' ? 'library' : route.slug;
      if (slug === 'quran' && route.branchId === 'khatmah') return '/og/memorization.jpg';
      if (slug === 'quran' || slug === 'tafsir') return '/og/mushaf.jpg';
      if (slug === 'fiqh') return '/og/inheritance.jpg';
      if (slug === 'hadith' || slug === 'seerah') return '/og/hadith.jpg';
      if (slug === 'audio') return '/og/radio.jpg';
      if (
        slug === 'library' ||
        slug === 'yaqeen' ||
        slug === 'miracles' ||
        slug === 'aqidah' ||
        slug === 'ambassador'
      ) {
        return '/og/scholars.jpg';
      }
      if (slug === 'adhkar') return '/og/adhkar.jpg';
      if (slug === 'buds') return '/og/buds.jpg';
      if (slug === 'my-library') return '/og/memorization.jpg';
      return '/og/family.jpg';
    }
    default:
      return '/og/home.jpg';
  }
}

export function getDocumentTitleForRoute(
  route: AppRoute,
  locale: AppLocale,
  brandName: string,
  brandSubtitle: string
): string {
  const isAr = locale === 'ar';
  switch (route.view) {
    case 'home':
      return `${brandName} | ${brandSubtitle}`;
    case 'radio':
      return isAr
        ? `الراديو الإسلامي المباشر | ${brandName}`
        : `Islamic Radio Live | ${brandName}`;
    case 'memorization':
      return isAr
        ? `مدرّب الحفظ والتكرار والتسميع | ${brandName}`
        : `Quran Memorization & Voice Recitation Trainer | ${brandName}`;
    case 'group_khatmah':
      return isAr
        ? `الختمة الجماعية بالرابط | ${brandName}`
        : `Group Quran Khatmah | ${brandName}`;
    case 'inheritance':
      return isAr
        ? `حاسبة المواريث الشرعية | ${brandName}`
        : `Islamic Inheritance Calculator | ${brandName}`;
    case 'zakah':
      return isAr
        ? `حاسبة الزكاة الشرعية | ${brandName}`
        : `Islamic Zakah Calculator | ${brandName}`;
    case 'companion':
      return isAr
        ? `رفيق الصباح والنوم | ${brandName}`
        : `Morning & Sleep Companion | ${brandName}`;
    case 'family_challenge':
      return isAr
        ? `تحدّي الأسرة الأسبوعي | ${brandName}`
        : `Weekly Family Challenge | ${brandName}`;
    case 'promo_cards':
      return isAr
        ? `بطاقات الدعاية الجاهزة للنشر | ${brandName}`
        : `Promo Social Cards | ${brandName}`;
    case 'scholar': {
      const sch = SCHOLARS_SUMMARIES.find((s) => s.id === route.scholarId);
      if (sch) {
        const name = sch.shortName[locale] || sch.shortName.ar;
        return `${name} | ${brandName}`;
      }
      return isAr ? `مكتبة كبار العلماء | ${brandName}` : `Grand Scholars Library | ${brandName}`;
    }
    case 'encyclopedia': {
      if (route.slug === 'quran' && route.branchId === 'mushaf') {
        return isAr ? `المصحف الشريف المرتل والمفسّر | ${brandName}` : `Holy Mushaf | ${brandName}`;
      }
      if (route.slug === 'buds' && route.branchId === 'yalla-nalab') {
        return isAr ? `يلا نلعب — براعم الزاهد | ${brandName}` : `Let’s Play — Al-Zahid Buds | ${brandName}`;
      }
      if (route.slug === 'yaqeen' && route.branchId === 'tracks') {
        return isAr
          ? `مسارات اليقين وشهادات الإتمام | ${brandName}`
          : `Yaqeen Tracks & Certificates | ${brandName}`;
      }
      if (route.slug === 'library' && route.branchId === 'compare') {
        return isAr
          ? `المقارنة المنهجية بين كبار العلماء | ${brandName}`
          : `Grand Scholars Comparison | ${brandName}`;
      }
      const enc = ENCYCLOPEDIA_MAP[route.slug];
      if (enc) {
        return `${isAr ? enc.title.ar : enc.title.en} | ${brandName}`;
      }
      return `${brandName} | ${brandSubtitle}`;
    }
    case 'search':
      return isAr ? `البحث الشامل | ${brandName}` : `Global Search | ${brandName}`;
    case 'methodology': {
      if (route.tab === 'privacy') {
        return isAr ? `سياسة الخصوصية | ${brandName}` : `Privacy Policy | ${brandName}`;
      }
      if (route.tab === 'terms') {
        return isAr ? `الشروط والأحكام | ${brandName}` : `Terms & Conditions | ${brandName}`;
      }
      if (route.tab === 'rights' || route.tab === 'review') {
        return isAr ? `حقوق الملكية الفكرية | ${brandName}` : `Intellectual Property | ${brandName}`;
      }
      if (route.tab === 'ethics') {
        return isAr ? `ضوابط الخطاب والأخلاقيات | ${brandName}` : `Scholarly Ethics | ${brandName}`;
      }
      return isAr ? `المنهج الأزهري والتوثيق والسياسات | ${brandName}` : `Methodology & Legal Policies | ${brandName}`;
    }
    case 'account':
      return isAr ? `حسابي وشجرة العائلة | ${brandName}` : `My Account | ${brandName}`;
    case 'not_found':
      return isAr ? `الصفحة غير موجودة (404) | ${brandName}` : `Page Not Found (404) | ${brandName}`;
    default:
      return `${brandName} | ${brandSubtitle}`;
  }
}
