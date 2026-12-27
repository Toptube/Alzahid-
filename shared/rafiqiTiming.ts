/**
 * Shared Rafiqi AI timing constants — pure runtime-agnostic module (zero browser/window globals).
 * Imported by both Express server (`server-rafiqi-ai.ts`) and browser client (`src/lib/rafiqiConfig.ts`).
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
