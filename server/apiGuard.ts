import type { NextFunction, Request, Response } from 'express';

const RATE_WINDOW_MS = 60_000;

const EXPENSIVE_API_RE =
  /^\/api\/(?:rafiqi-chat|rafiqi-understand|translate-batch|quran\/verse-meaning|quran\/recitation-audit|transcribe-stream|verify-recitation)/;

const MEDIUM_API_RE =
  /^\/api\/(?:tts|reverse-geocode|push\/subscribe|push\/unsubscribe)/;

const PROTECTED_ORIGIN_API_RE =
  /^\/api\/(?:tts|rafiqi-chat|rafiqi-understand|translate-batch|quran\/verse-meaning|quran\/recitation-audit|transcribe-stream|verify-recitation)/;

function parseHost(rawUrl: string | undefined): string {
  if (!rawUrl) return '';
  try {
    return new URL(rawUrl).hostname.toLowerCase();
  } catch {
    return '';
  }
}

function isAllowedOrigin(originOrReferer: string, reqHostHeader: string | undefined): boolean {
  const host = parseHost(originOrReferer);
  if (!host) return false;

  const reqHost = String(reqHostHeader || '')
    .split(':')[0]
    .trim()
    .toLowerCase();
  if (reqHost && host === reqHost) return true;

  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === 'toptube.github.io' ||
    host.endsWith('.run.app') ||
    host.endsWith('.aistudio.google.com') ||
    host.endsWith('.googleusercontent.com') ||
    host.endsWith('.web.app') ||
    host.endsWith('.firebaseapp.com')
  ) {
    return true;
  }

  const appHost = parseHost(process.env.APP_URL);
  if (appHost && host === appHost) return true;

  const extra = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => parseHost(s.trim()) || s.trim().toLowerCase())
    .filter(Boolean);
  if (extra.includes(host)) return true;

  return false;
}

/**
 * Modular Express guard for `/api/*`:
 * 1) Origin / Referer verification on expensive AI & audio synthesis/transcription endpoints
 *    to block unauthorized third-party website hotlinking while permitting same-origin,
 *    Capacitor Android, Electron Desktop, GitHub Pages, and Cloud Run hosts.
 * 2) Three-tier per-IP sliding-window rate limiting (`ai`: 45/min, `med`: 40/min, `gen`: 180/min).
 *    Note on shared networks / mobile Carrier NAT: multiple users behind a single corporate Wi-Fi
 *    or telecom NAT IP share one bucket (`45 req/min` on AI routes). If traffic grows on shared NATs,
 *    authenticated Firebase UID keying can be layered on top without weakening unauthenticated IP limits.
 */
export function createApiGuardMiddleware() {
  const apiRateBuckets = new Map<string, { count: number; resetAt: number }>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const reqOrigin = typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
    if (reqOrigin && reqOrigin !== 'null' && isAllowedOrigin(reqOrigin, req.headers.host)) {
      res.setHeader('Access-Control-Allow-Origin', reqOrigin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      res.setHeader('Access-Control-Max-Age', '86400');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }

    if (req.path === '/health') {
      next();
      return;
    }

    const fullPath = req.originalUrl.split('?')[0] || req.path;

    // 1. Origin check on expensive AI/audio routes when an Origin or Referer header is supplied
    if (PROTECTED_ORIGIN_API_RE.test(fullPath)) {
      const origin = reqOrigin;
      const referer = typeof req.headers.referer === 'string' ? req.headers.referer.trim() : '';
      const candidate = origin || referer;
      if (candidate && candidate !== 'null' && !isAllowedOrigin(candidate, req.headers.host)) {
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
