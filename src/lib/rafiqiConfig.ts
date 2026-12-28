import { RAFIQI_TIMING } from '../../shared/rafiqiTiming';

export { RAFIQI_TIMING };

const DEFAULT_STATIC_API_BASE_URL = 'https://alzahed.ai.studio';

/**
 * Resolves a Rafiqi backend API path (`/api/...`) in browser/app environments.
 * - Web (Cloud Run / Express) and Electron Desktop (local `/api/*` HTTPS proxy): same-origin relative path.
 * - Static builds (Capacitor Android APK / GitHub Pages): configured `VITE_API_BASE_URL`, or
 *   automatically `https://alzahed.ai.studio` so Rafiqi AI works identically on APK & Web.
 */
export function resolveRafiqiApiUrl(endpointPath: string): string {
  const normalizedPath = endpointPath.startsWith('/') ? endpointPath : `/${endpointPath}`;
  try {
    const w =
      typeof window !== 'undefined'
        ? (window as unknown as {
            __ZAHED_DESKTOP__?: unknown;
            zahedDesktop?: unknown;
            Capacitor?: { isNativePlatform?: () => boolean };
          })
        : null;

    const isElectronLocal =
      Boolean(w) &&
      (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') &&
      Boolean(w?.__ZAHED_DESKTOP__ || w?.zahedDesktop);

    if (isElectronLocal) {
      return normalizedPath;
    }

    const rawBase =
      typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_API_BASE_URL;
    const trimmed = typeof rawBase === 'string' ? rawBase.trim().replace(/\/+$/, '') : '';
    if (trimmed && /^https:\/\/[^/\s]+/i.test(trimmed)) {
      return `${trimmed}${normalizedPath}`;
    }

    if (typeof window !== 'undefined') {
      const host = (window.location.hostname || '').toLowerCase();
      const proto = window.location.protocol || '';
      const isStaticNativeOrPages =
        host.endsWith('.github.io') ||
        proto === 'capacitor:' ||
        proto === 'file:' ||
        Boolean(w?.Capacitor?.isNativePlatform?.()) ||
        (proto === 'https:' && host === 'localhost' && !window.location.port);
      if (isStaticNativeOrPages) {
        return `${DEFAULT_STATIC_API_BASE_URL}${normalizedPath}`;
      }
    }
  } catch {
    // ignore env lookup errors
  }
  return normalizedPath;
}
