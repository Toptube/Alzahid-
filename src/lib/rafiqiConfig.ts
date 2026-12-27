/**
 * Shared Rafiqi AI timing constants — single source of truth for both
 * Express server (`server-rafiqi-ai.ts`) and browser/app client (`ZahedChatbotWidget.tsx`).
 *
 * Guarantees the server ALWAYS finishes its 3-tier attempt chain (Tier 1 Gemini -> Tier 2 Taygos)
 * strictly BEFORE the client aborts the HTTP request, preventing silent cutoffs before Tier 2 can reply.
 */
export const RAFIQI_TIMING = {
  /** Client-side fetch AbortController timeout for `/api/rafiqi-chat` (28s). */
  clientChatTimeoutMs: 28_000,
  /** Total server-side deadline budget across Tier 1 + Tier 2 (24s <= 28s client timeout). */
  serverTotalBudgetMs: 24_000,
  /** Tier 1 primary Gemini model per-attempt timeout (8.5s). */
  tier1PrimaryTimeoutMs: 8_500,
  /** Tier 1 fallback Gemini model per-attempt timeout (6.5s). */
  tier1FallbackTimeoutMs: 6_500,
  /** Tier 2 Taygos endpoint max per-attempt timeout (8.5s, also clamped to remaining budget). */
  tier2EndpointTimeoutMs: 8_500,
  /** Minimum remaining budget (ms) required before starting a subsequent provider attempt. */
  minRemainingBudgetMs: 1_800,
  /** Default per-(key, model) quota cooldown when Gemini returns 429/RESOURCE_EXHAUSTED (45s). */
  tier1QuotaCooldownMs: 45_000,
  /** Client-side fetch timeout for lightweight `/api/rafiqi-understand` NLU classifier (4.2s). */
  clientIntentTimeoutMs: 4_200,
  /** Server-side Taygos JSON fallback timeout for `/api/rafiqi-understand` (3.2s). */
  serverIntentFallbackTimeoutMs: 3_200,
} as const;

/**
 * Resolves a Rafiqi backend API path (`/api/...`).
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
      const isElectronLocal =
        typeof window !== 'undefined' &&
        (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') &&
        Boolean((window as unknown as { zahedDesktop?: unknown }).zahedDesktop);
      if (!isElectronLocal) {
        return `${trimmed}${normalizedPath}`;
      }
    }
  } catch {
    // ignore env lookup errors
  }
  return normalizedPath;
}
