import { RAFIQI_TIMING } from '../../shared/rafiqiTiming';

export { RAFIQI_TIMING };

/**
 * Resolves a Rafiqi backend API path (`/api/...`) in browser/app environments.
 * - Web (Cloud Run / Express) and Electron Desktop (local `/api/*` HTTPS proxy): same-origin relative path.
 * - Optional static builds (Android APK / GitHub Pages) configured with `VITE_API_BASE_URL`: absolute HTTPS URL.
 */
export function resolveRafiqiApiUrl(endpointPath: string): string {
  const normalizedPath = endpointPath.startsWith('/') ? endpointPath : `/${endpointPath}`;
  try {
    const rawBase =
      typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_API_BASE_URL;
    const trimmed = typeof rawBase === 'string' ? rawBase.trim().replace(/\/+$/, '') : '';
    if (trimmed && /^https:\/\/[^/\s]+/i.test(trimmed)) {
      // If running inside Electron Desktop (127.0.0.1 local proxy), prefer the local `/api/*` proxy first
      // so desktop userData/config.json overrides work seamlessly.
      const w =
        typeof window !== 'undefined'
          ? (window as unknown as {
              __ZAHED_DESKTOP__?: unknown;
              zahedDesktop?: unknown;
            })
          : null;
      const isElectronLocal =
        Boolean(w) &&
        (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') &&
        Boolean(w?.__ZAHED_DESKTOP__ || w?.zahedDesktop);
      if (!isElectronLocal) {
        return `${trimmed}${normalizedPath}`;
      }
    }
  } catch {
    // ignore env lookup errors
  }
  return normalizedPath;
}
