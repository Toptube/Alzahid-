import type { NextFunction, Request, Response } from 'express';

const RATE_WINDOW_MS = 60_000;

const EXPENSIVE_API_RE =
  /^\/api\/(?:rafiqi-chat|rafiqi-understand|translate-batch|quran\/verse-meaning|quran\/recitation-audit|transcribe-stream|verify-recitation)/;

const MEDIUM_API_RE =
  /^\/api\/(?:tts|reverse-geocode|push\/subscribe|push\/unsubscribe)/;

const PROTECTED_ORIGIN_API_RE =
  /^\/api\/(?:tts|rafiqi-chat|rafiqi-understand|translate-batch|quran\/verse-meaning|quran\/recitation-audit|transcribe-stream|verify-recitation)/;

/**
 * Exact non-wildcard origins explicitly permitted for official Al-Zahid clients
 * (GitHub Pages mirror, Capacitor Android WebView, and Electron Desktop local proxy).
 */
const EXPLICIT_APP_ORIGINS = new Set<string>([
  'https://toptube.github.io',
  'https://localhost',
  'capacitor://localhost',
  'http://127.0.0.1:18745',
]);

function normalizeOrigin(rawUrl: string | undefined): {
  origin: string;
  protocol: string;
  hostname: string;
  host: string;
} | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === 'null') return null;
  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();
    const hostname = parsed.hostname.toLowerCase();
    if (!hostname) return null;
    const isDefaultPort =
      (protocol === 'https:' && (parsed.port === '' || parsed.port === '443')) ||
      (protocol === 'http:' && (parsed.port === '' || parsed.port === '80'));
    const host = isDefaultPort ? hostname : `${hostname}:${parsed.port}`;
    return {
      origin: `${protocol}//${host}`,
      protocol,
      hostname,
      host,
    };
  } catch {
    return null;
  }
}

function normalizeHostHeader(rawHeader: string | string[] | undefined): {
  host: string;
  hostname: string;
} | null {
  const first = (Array.isArray(rawHeader) ? rawHeader[0] : rawHeader || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  if (!first) return null;
  try {
    const parsed = new URL(`http://${first}`);
    const hostname = parsed.hostname.toLowerCase();
    const port = parsed.port;
    const host = port && port !== '80' && port !== '443' ? `${hostname}:${port}` : hostname;
    return { host, hostname };
  } catch {
    const hostname = first.split(':')[0].trim();
    return hostname ? { host: first, hostname } : null;
  }
}

/**
 * Single unified Origin / Referer policy shared between:
 *  - Global CORS middleware in `server.ts` (before all routes)
 *  - Origin verification guard in `/api/*` (`createApiGuardMiddleware`)
 *
 * Rules:
 *  - Same-origin (matching `X-Forwarded-Host`, `Host`, or `APP_URL`) is ALWAYS allowed.
 *  - Official Al-Zahid app origins (`https://toptube.github.io`, `https://localhost`,
 *    `capacitor://localhost`, `http://127.0.0.1:18745`) are ALWAYS allowed.
 *  - Entries in `ALLOWED_ORIGINS` env var are allowed (wildcards like `*` are strictly ignored).
 *  - In non-production dev/preview (`NODE_ENV !== 'production'`), local dev servers and preview
 *    hosts (`*.run.app`, `*.aistudio.google.com`, `*.googleusercontent.com`, `*.web.app`,
 *    `*.firebaseapp.com`) are also allowed.
 */
export function isAllowedRequestOrigin(
  originOrReferer: string | undefined,
  req: Pick<Request, 'headers'>
): boolean {
  const parsed = normalizeOrigin(originOrReferer);
  if (!parsed) return false;

  // 1. Same-origin check against reverse-proxy X-Forwarded-Host and Host headers
  const forwardedHost = normalizeHostHeader(req.headers['x-forwarded-host']);
  if (
    forwardedHost &&
    (parsed.host === forwardedHost.host || parsed.hostname === forwardedHost.hostname)
  ) {
    return true;
  }

  const directHost = normalizeHostHeader(req.headers.host);
  if (
    directHost &&
    (parsed.host === directHost.host || parsed.hostname === directHost.hostname)
  ) {
    return true;
  }

  // 2. Configured APP_URL exact origin
  const appUrl = normalizeOrigin(process.env.APP_URL);
  if (appUrl && parsed.origin === appUrl.origin) {
    return true;
  }

  // 3. Explicit official Al-Zahid client origins
  if (EXPLICIT_APP_ORIGINS.has(parsed.origin)) {
    return true;
  }

  // 4. Explicit ALLOWED_ORIGINS env var (comma-separated; never allows wildcard "*")
  const extraRaw = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter((entry) => Boolean(entry) && entry !== '*');
  for (const entry of extraRaw) {
    const parsedEntry = normalizeOrigin(entry);
    if (parsedEntry) {
      if (parsed.origin === parsedEntry.origin) return true;
    } else {
      const bareHost = entry.toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      if (bareHost && (parsed.host === bareHost || parsed.hostname === bareHost)) {
        return true;
      }
    }
  }

  // 5. Development / preview-only origins (disabled in production)
  const isProduction = process.env.NODE_ENV === 'production';
  if (!isProduction) {
    if (
      parsed.hostname === 'localhost' ||
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === '::1' ||
      parsed.hostname.endsWith('.run.app') ||
      parsed.hostname.endsWith('.aistudio.google.com') ||
      parsed.hostname.endsWith('.googleusercontent.com') ||
      parsed.hostname.endsWith('.web.app') ||
      parsed.hostname.endsWith('.firebaseapp.com')
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Modular Express guard for `/api/*`:
 * 1) Origin / Referer verification on expensive AI & audio synthesis/transcription endpoints
 *    to block unauthorized third-party website hotlinking while permitting same-origin,
 *    Capacitor Android, Electron Desktop, GitHub Pages, and ALLOWED_ORIGINS hosts.
 * 2) Three-tier per-IP sliding-window rate limiting (`ai`: 45/min, `med`: 40/min, `gen`: 180/min).
 */
export function createApiGuardMiddleware() {
  const apiRateBuckets = new Map<string, { count: number; resetAt: number }>();

  return (req: Request, res: Response, next: NextFunction): void => {
    if (req.path === '/health' || req.path === '/ready') {
      next();
      return;
    }

    const fullPath = req.originalUrl.split('?')[0] || req.path;

    // 1. Origin / Referer check on expensive AI/audio routes when an Origin or Referer header is supplied
    if (PROTECTED_ORIGIN_API_RE.test(fullPath)) {
      const origin = typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
      const referer = typeof req.headers.referer === 'string' ? req.headers.referer.trim() : '';
      const candidate = origin || referer;
      if (candidate && candidate !== 'null' && !isAllowedRequestOrigin(candidate, req)) {
        res.status(403).json({
          ok: false,
          error: 'Origin not permitted for this API endpoint.',
        });
        return;
      }
    }

    // 2. Three-tier sliding-window rate limiting per client IP
    const clientIp = (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 64);
    const tier = EXPENSIVE_API_RE.test(fullPath)
      ? 'ai'
      : MEDIUM_API_RE.test(fullPath)
        ? 'med'
        : 'gen';
    const maxReq = tier === 'ai' ? 45 : tier === 'med' ? 40 : 180;
    const key = `${tier}:${clientIp}`;
    const now = Date.now();

    if (apiRateBuckets.size > 5000) {
      for (const [k, v] of apiRateBuckets.entries()) {
        if (v.resetAt <= now) apiRateBuckets.delete(k);
      }
      if (apiRateBuckets.size > 5000) apiRateBuckets.clear();
    }

    const bucket = apiRateBuckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      apiRateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
      next();
      return;
    }
    if (bucket.count >= maxReq) {
      const retrySec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retrySec));
      res.status(429).json({ ok: false, error: 'Too many requests, please wait a moment.' });
      return;
    }
    bucket.count += 1;
    next();
  };
}
