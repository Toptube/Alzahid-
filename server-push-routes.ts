import express, { type Express, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import * as webpush from 'web-push';

type PrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

interface ScheduledPushEvent {
  id: string;
  fireAtMs: number;
  prayerKey: PrayerKey;
  title: string;
  body: string;
}

interface StoredPushSubscriptionRecord {
  subscription: webpush.PushSubscription;
  events: ScheduledPushEvent[];
  firedIds: Set<string>;
  updatedAt: number;
}

const VALID_PRAYER_KEYS = new Set<PrayerKey>(['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']);
const SUPER_ADMIN_EMAILS = new Set<string>([
  'hmb.top.tube@gmail.com',
  'sambasuony@gmail.com',
]);
const MAX_SUBSCRIPTIONS = 2000;
const MAX_EVENTS_PER_DEVICE = 160;
const DISPATCH_WINDOW_MS = 5 * 60 * 1000; // 5-minute delivery catch-up window
const SUBSCRIPTIONS = new Map<string, StoredPushSubscriptionRecord>();
const TEST_PUSH_RATE_LIMIT = new Map<string, number>();
const TEST_PUSH_COOLDOWN_MS = 8_000;
const BROADCAST_RATE_LIMIT = new Map<string, number>();
const BROADCAST_COOLDOWN_MS = 4_000;

interface BroadcastLogRecord {
  id: string;
  title: string;
  body: string;
  url: string;
  targetScope: 'all' | 'self_only';
  sentByEmail: string;
  sentCount: number;
  failedCount: number;
  totalTargets: number;
  createdAt: number;
}

let BROADCAST_HISTORY: BroadcastLogRecord[] = [];

const LOCAL_VAPID_FILE = path.resolve(process.cwd(), '.zahed-vapid-keys.json');
const LOCAL_SUBS_FILE = path.resolve(process.cwd(), '.zahed-push-subscriptions.json');
const LOCAL_BROADCASTS_FILE = path.resolve(process.cwd(), '.zahed-push-broadcasts.json');
const FIREBASE_CONFIG_FILE = path.resolve(process.cwd(), 'firebase-applet-config.json');

let cachedFirebaseApiKey: string | null = null;
function getFirebaseWebApiKey(): string {
  if (cachedFirebaseApiKey !== null) return cachedFirebaseApiKey;
  try {
    if (fs.existsSync(FIREBASE_CONFIG_FILE)) {
      const cfg = JSON.parse(fs.readFileSync(FIREBASE_CONFIG_FILE, 'utf8')) as { apiKey?: string };
      if (typeof cfg.apiKey === 'string' && cfg.apiKey.trim()) {
        cachedFirebaseApiKey = cfg.apiKey.trim();
        return cachedFirebaseApiKey;
      }
    }
  } catch {
    // ignore
  }
  cachedFirebaseApiKey = '';
  return '';
}

/**
 * Verifies a Firebase Auth ID token server-side via Google Identity Toolkit
 * (works on all Firebase projects including Spark/Starter without Admin SDK IAM)
 * and confirms the caller is an authorized verified Super Admin.
 */
async function verifySuperAdminBearerToken(
  req: Request
): Promise<{ ok: true; email: string } | { ok: false; status: number; error: string }> {
  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const idToken = match?.[1]?.trim() || '';
  if (!idToken || idToken.length > 4096) {
    return { ok: false, status: 401, error: 'Missing authentication token' };
  }
  const apiKey = getFirebaseWebApiKey();
  if (!apiKey) {
    return { ok: false, status: 500, error: 'Firebase configuration unavailable on server' };
  }
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 7000);
  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        signal: ac.signal,
      }
    );
    clearTimeout(timer);
    if (!resp.ok) {
      return { ok: false, status: 401, error: 'Invalid or expired authentication token' };
    }
    const data = (await resp.json()) as {
      users?: Array<{ email?: string; emailVerified?: boolean; disabled?: boolean }>;
    };
    const account = data.users?.[0];
    const email = (account?.email || '').trim().toLowerCase();
    if (!email || account?.disabled) {
      return { ok: false, status: 401, error: 'Account unavailable' };
    }
    if (!account?.emailVerified || !SUPER_ADMIN_EMAILS.has(email)) {
      return { ok: false, status: 403, error: 'Super Admin access required' };
    }
    return { ok: true, email };
  } catch {
    clearTimeout(timer);
    return { ok: false, status: 502, error: 'Unable to verify authentication token' };
  }
}

function loadBroadcastHistoryFromDisk(): void {
  try {
    if (!fs.existsSync(LOCAL_BROADCASTS_FILE)) return;
    const parsed = JSON.parse(fs.readFileSync(LOCAL_BROADCASTS_FILE, 'utf8'));
    if (Array.isArray(parsed)) {
      BROADCAST_HISTORY = parsed.slice(0, 50) as BroadcastLogRecord[];
    }
  } catch {
    BROADCAST_HISTORY = [];
  }
}

function saveBroadcastHistoryToDisk(): void {
  try {
    fs.writeFileSync(LOCAL_BROADCASTS_FILE, JSON.stringify(BROADCAST_HISTORY.slice(0, 50)), {
      mode: 0o600,
    });
  } catch {
    // ignore read-only FS errors
  }
}

function sanitizeSafeRelativeUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '/';
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) return '/';
  return trimmed.slice(0, 180);
}

function loadPersistedSubscriptionsFromDisk(): void {
  try {
    if (!fs.existsSync(LOCAL_SUBS_FILE)) return;
    const raw = JSON.parse(fs.readFileSync(LOCAL_SUBS_FILE, 'utf8')) as Array<{
      subscription?: unknown;
      events?: unknown;
      firedIds?: unknown;
      updatedAt?: unknown;
    }>;
    if (!Array.isArray(raw)) return;
    const now = Date.now();
    for (const item of raw) {
      const sub = validatePushSubscription(item?.subscription);
      if (!sub) continue;
      const updatedAt = typeof item.updatedAt === 'number' ? item.updatedAt : now;
      if (now - updatedAt > 35 * 24 * 60 * 60 * 1000) continue;
      const events = validateScheduledEvents(item.events);
      const firedArr = Array.isArray(item.firedIds)
        ? item.firedIds.filter((x): x is string => typeof x === 'string').slice(-200)
        : [];
      SUBSCRIPTIONS.set(sub.endpoint, {
        subscription: sub,
        events,
        firedIds: new Set(firedArr),
        updatedAt,
      });
    }
  } catch {
    // ignore corrupt/unreadable subscription store
  }
}

function savePersistedSubscriptionsToDisk(): void {
  try {
    const serialized = Array.from(SUBSCRIPTIONS.values()).map((rec) => ({
      subscription: rec.subscription,
      events: rec.events,
      firedIds: Array.from(rec.firedIds).slice(-200),
      updatedAt: rec.updatedAt,
    }));
    fs.writeFileSync(LOCAL_SUBS_FILE, JSON.stringify(serialized), { mode: 0o600 });
  } catch {
    // ignore read-only FS errors
  }
}

function loadOrCreatePersistentVapidKeys(): {
  publicKey: string;
  privateKey: string;
  source: 'env' | 'disk' | 'memory';
} {
  const envPublic = (process.env.VAPID_PUBLIC_KEY || '').trim();
  const envPrivate = (process.env.VAPID_PRIVATE_KEY || '').trim();
  if (envPublic && envPrivate) {
    return { publicKey: envPublic, privateKey: envPrivate, source: 'env' };
  }

  try {
    if (fs.existsSync(LOCAL_VAPID_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_VAPID_FILE, 'utf8')) as {
        publicKey?: string;
        privateKey?: string;
      };
      if (
        typeof parsed.publicKey === 'string' &&
        parsed.publicKey.length > 30 &&
        typeof parsed.privateKey === 'string' &&
        parsed.privateKey.length > 20
      ) {
        return {
          publicKey: parsed.publicKey.trim(),
          privateKey: parsed.privateKey.trim(),
          source: 'disk',
        };
      }
    }
  } catch {
    // Regenerate cleanly if file is unreadable
  }

  const generated = webpush.generateVAPIDKeys();
  try {
    fs.writeFileSync(
      LOCAL_VAPID_FILE,
      JSON.stringify(
        {
          publicKey: generated.publicKey,
          privateKey: generated.privateKey,
          createdAt: new Date().toISOString(),
        },
        null,
        2
      ),
      { mode: 0o600 }
    );
    return {
      publicKey: generated.publicKey,
      privateKey: generated.privateKey,
      source: 'disk',
    };
  } catch {
    return {
      publicKey: generated.publicKey,
      privateKey: generated.privateKey,
      source: 'memory',
    };
  }
}

function isBlockedPrivateHost(hostname: string): boolean {
  const lower = hostname.toLowerCase().trim();
  if (
    !lower ||
    lower === 'localhost' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  const ipv4Match = lower.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (
      a === 127 ||
      a === 10 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return true;
    }
  }
  return false;
}

const ALLOWED_PUSH_SERVICE_HOSTS = [
  'fcm.googleapis.com',
  'android.googleapis.com',
  'updates.push.services.mozilla.com',
  'push.services.mozilla.com',
  'web.push.apple.com',
  'notify.windows.com',
  'push.api.opera.com',
  'push.samsungosp.com',
];

function isAllowedPushServiceHost(hostname: string): boolean {
  const lower = hostname.toLowerCase().trim();
  if (!lower || isBlockedPrivateHost(lower)) return false;
  return ALLOWED_PUSH_SERVICE_HOSTS.some(
    (allowed) => lower === allowed || lower.endsWith(`.${allowed}`)
  );
}

const SUB_WRITE_RATE_LIMIT = new Map<string, { count: number; resetAt: number }>();
const SUB_WRITE_WINDOW_MS = 10 * 60 * 1000;
const SUB_WRITE_MAX_PER_WINDOW = 20;

function checkSubWriteRateLimit(req: Request): boolean {
  const ip = (req.ip || req.socket?.remoteAddress || 'unknown').slice(0, 64);
  const now = Date.now();
  if (SUB_WRITE_RATE_LIMIT.size > 2000) {
    for (const [k, v] of SUB_WRITE_RATE_LIMIT.entries()) {
      if (v.resetAt <= now) SUB_WRITE_RATE_LIMIT.delete(k);
    }
    if (SUB_WRITE_RATE_LIMIT.size > 2000) SUB_WRITE_RATE_LIMIT.clear();
  }
  const bucket = SUB_WRITE_RATE_LIMIT.get(ip);
  if (!bucket || bucket.resetAt <= now) {
    SUB_WRITE_RATE_LIMIT.set(ip, { count: 1, resetAt: now + SUB_WRITE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= SUB_WRITE_MAX_PER_WINDOW) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function validatePushSubscription(raw: unknown): webpush.PushSubscription | null {
  if (!raw || typeof raw !== 'object') return null;
  const sub = raw as {
    endpoint?: unknown;
    keys?: { p256dh?: unknown; auth?: unknown };
  };
  if (typeof sub.endpoint !== 'string' || sub.endpoint.length > 1000) return null;
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(sub.endpoint);
  } catch {
    return null;
  }
  if (
    parsedUrl.protocol !== 'https:' ||
    parsedUrl.username ||
    parsedUrl.password ||
    !isAllowedPushServiceHost(parsedUrl.hostname)
  ) {
    return null;
  }
  const p256dh = typeof sub.keys?.p256dh === 'string' ? sub.keys.p256dh.trim() : '';
  const auth = typeof sub.keys?.auth === 'string' ? sub.keys.auth.trim() : '';
  if (!p256dh || !auth || p256dh.length > 256 || auth.length > 128) return null;

  return {
    endpoint: parsedUrl.href,
    keys: { p256dh, auth },
  };
}

function validateScheduledEvents(raw: unknown): ScheduledPushEvent[] {
  if (!Array.isArray(raw)) return [];
  const now = Date.now();
  const minTs = now - 5 * 60 * 1000;
  const maxTs = now + 33 * 24 * 60 * 60 * 1000;
  const out: ScheduledPushEvent[] = [];
  const seen = new Set<string>();

  for (const item of raw) {
    if (out.length >= MAX_EVENTS_PER_DEVICE) break;
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const id = typeof rec.id === 'string' ? rec.id.trim().slice(0, 80) : '';
    const fireAtMs = typeof rec.fireAtMs === 'number' ? Math.round(rec.fireAtMs) : NaN;
    const prayerKey = rec.prayerKey as PrayerKey;
    const title = typeof rec.title === 'string' ? rec.title.trim().slice(0, 140) : '';
    const body = typeof rec.body === 'string' ? rec.body.trim().slice(0, 240) : '';

    if (
      !id ||
      seen.has(id) ||
      !Number.isFinite(fireAtMs) ||
      fireAtMs < minTs ||
      fireAtMs > maxTs ||
      !VALID_PRAYER_KEYS.has(prayerKey) ||
      !title
    ) {
      continue;
    }
    seen.add(id);
    out.push({ id, fireAtMs, prayerKey, title, body });
  }

  out.sort((a, b) => a.fireAtMs - b.fireAtMs);
  return out;
}

export function registerPrayerPushRoutes(app: Express): void {
  const envPublic = (process.env.VAPID_PUBLIC_KEY || '').trim();
  const envPrivate = (process.env.VAPID_PRIVATE_KEY || '').trim();
  const envSubject = (process.env.VAPID_SUBJECT || '').trim();
  const subject = envSubject || 'mailto:alerts@alzahid.app';

  const missingVapidEnv: string[] = [];
  if (!envPublic) missingVapidEnv.push('VAPID_PUBLIC_KEY');
  if (!envPrivate) missingVapidEnv.push('VAPID_PRIVATE_KEY');
  if (!envSubject) missingVapidEnv.push('VAPID_SUBJECT');

  let keys: { publicKey: string; privateKey: string; source: 'env' | 'disk' | 'memory' };
  try {
    keys = loadOrCreatePersistentVapidKeys();
    webpush.setVapidDetails(subject, keys.publicKey, keys.privateKey);
    loadPersistedSubscriptionsFromDisk();
    loadBroadcastHistoryFromDisk();
  } catch (err) {
    console.error('[Al-Zahid Push] VAPID setup skipped:', err instanceof Error ? err.message : err);
    return;
  }

  if (keys.source !== 'env') {
    console.warn(
      `[Al-Zahid Push][WARN] Missing VAPID environment variable(s): ${missingVapidEnv.join(', ')}. ` +
        `Loaded fallback VAPID keys from ${keys.source}. On ephemeral-disk hosting (Docker/Cloud Run/Render/Railway), ` +
        `every redeploy will regenerate VAPID keys and invalidate existing Web Push subscriptions. ` +
        `Set VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, and VAPID_SUBJECT in server environment variables.`
    );
  } else if (!envSubject) {
    console.warn(
      `[Al-Zahid Push][WARN] VAPID_SUBJECT is not set; defaulting to "${subject}". Set VAPID_SUBJECT in environment variables for production.`
    );
  } else {
    console.info('[Al-Zahid Push] VAPID keys and subject loaded from environment variables.');
  }

  const jsonBody = express.json({ limit: '64kb' });

  // 1. Public VAPID key for browser PushManager.subscribe
  app.get('/api/push/vapid-public-key', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      publicKey: keys.publicKey,
      persistent: keys.source !== 'memory',
    });
  });

  // 2. Register or refresh a device push subscription (+ optional upcoming 30-day prayer timestamps)
  app.post('/api/push/subscribe', jsonBody, (req: Request, res: Response) => {
    if (!checkSubWriteRateLimit(req)) {
      res.status(429).json({ ok: false, error: 'Too many subscription requests' });
      return;
    }
    const subscription = validatePushSubscription(req.body?.subscription);
    if (!subscription) {
      res.status(400).json({ ok: false, error: 'Invalid push subscription' });
      return;
    }

    const hasEventsField = Array.isArray(req.body?.events);
    const existing = SUBSCRIPTIONS.get(subscription.endpoint);
    const events = hasEventsField
      ? validateScheduledEvents(req.body.events)
      : existing?.events || [];

    if (!existing && SUBSCRIPTIONS.size >= MAX_SUBSCRIPTIONS) {
      const oldestKey = SUBSCRIPTIONS.keys().next().value;
      if (oldestKey) SUBSCRIPTIONS.delete(oldestKey);
    }

    SUBSCRIPTIONS.set(subscription.endpoint, {
      subscription,
      events,
      firedIds: existing ? existing.firedIds : new Set<string>(),
      updatedAt: Date.now(),
    });
    savePersistedSubscriptionsToDisk();

    res.json({
      ok: true,
      scheduledCount: events.length,
    });
  });

  // 3. Super Admin Only: Live subscriber stats + recent broadcast log
  app.get('/api/push/broadcast-stats', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const auth = await verifySuperAdminBearerToken(req);
    if (!auth.ok && 'status' in auth) {
      res.status(auth.status).json({ ok: false, error: auth.error });
      return;
    }
    res.json({
      ok: true,
      subscriberCount: SUBSCRIPTIONS.size,
      recentBroadcasts: BROADCAST_HISTORY.slice(0, 20),
    });
  });

  // 4. Super Admin Only: Send a LIVE custom Push Broadcast to ALL subscribed users (including Super Admin!) or self_only
  app.post('/api/push/broadcast', jsonBody, async (req: Request, res: Response) => {
    const auth = await verifySuperAdminBearerToken(req);
    if (!auth.ok && 'status' in auth) {
      res.status(auth.status).json({ ok: false, error: auth.error });
      return;
    }

    const now = Date.now();
    const lastSent = BROADCAST_RATE_LIMIT.get(auth.email) || 0;
    if (now - lastSent < BROADCAST_COOLDOWN_MS) {
      res.status(429).json({ ok: false, error: 'Please wait a few seconds between broadcasts' });
      return;
    }
    BROADCAST_RATE_LIMIT.set(auth.email, now);

    const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 120) : '';
    const body = typeof req.body?.body === 'string' ? req.body.body.trim().slice(0, 280) : '';
    const url = sanitizeSafeRelativeUrl(req.body?.url);
    const targetScope: 'all' | 'self_only' =
      req.body?.targetScope === 'self_only' ? 'self_only' : 'all';

    if (!title || !body) {
      res.status(400).json({ ok: false, error: 'Title and message body are required' });
      return;
    }

    // Also allow the Super Admin to pass their own current subscription so their device is ALWAYS registered & included!
    const adminSub = validatePushSubscription(req.body?.selfSubscription);
    if (adminSub) {
      const existing = SUBSCRIPTIONS.get(adminSub.endpoint);
      SUBSCRIPTIONS.set(adminSub.endpoint, {
        subscription: adminSub,
        events: existing?.events || [],
        firedIds: existing ? existing.firedIds : new Set<string>(),
        updatedAt: now,
      });
      savePersistedSubscriptionsToDisk();
    }

    const targets: webpush.PushSubscription[] =
      targetScope === 'self_only'
        ? adminSub
          ? [adminSub]
          : []
        : Array.from(SUBSCRIPTIONS.values()).map((r) => r.subscription);

    if (targets.length === 0) {
      res.status(400).json({
        ok: false,
        error: 'No active push subscribers found yet. Enable Notifications on this device first.',
      });
      return;
    }

    const broadcastId = `bcast_${now}_${Math.random().toString(36).slice(2, 7)}`;
    const payload = JSON.stringify({
      title,
      body,
      url,
      tag: `zahed-broadcast-${broadcastId}`,
    });

    let sentCount = 0;
    let failedCount = 0;
    let removedExpired = 0;

    await Promise.allSettled(
      targets.map(async (sub) => {
        try {
          await webpush.sendNotification(sub, payload, {
            TTL: 3600,
            urgency: 'high',
          });
          sentCount += 1;
        } catch (err: unknown) {
          failedCount += 1;
          const statusCode = (err as { statusCode?: number })?.statusCode;
          if (statusCode === 404 || statusCode === 410) {
            SUBSCRIPTIONS.delete(sub.endpoint);
            removedExpired += 1;
          }
        }
      })
    );

    if (removedExpired > 0) {
      savePersistedSubscriptionsToDisk();
    }

    const logEntry: BroadcastLogRecord = {
      id: broadcastId,
      title,
      body,
      url,
      targetScope,
      sentByEmail: auth.email,
      sentCount,
      failedCount,
      totalTargets: targets.length,
      createdAt: now,
    };
    BROADCAST_HISTORY = [logEntry, ...BROADCAST_HISTORY].slice(0, 50);
    saveBroadcastHistoryToDisk();

    res.json({
      ok: sentCount > 0,
      broadcast: logEntry,
      subscriberCount: SUBSCRIPTIONS.size,
      removedExpired,
    });
  });

  // 5. Legacy self-test endpoint kept rate-limited for backwards compatibility
  app.post('/api/push/send-test', jsonBody, async (req: Request, res: Response) => {
    const subscription = validatePushSubscription(req.body?.subscription);
    if (!subscription) {
      res.status(400).json({ ok: false, error: 'Invalid push subscription' });
      return;
    }

    const clientIp = (req.ip || 'unknown').slice(0, 64);
    const now = Date.now();
    const lastSent = TEST_PUSH_RATE_LIMIT.get(clientIp) || 0;
    if (now - lastSent < TEST_PUSH_COOLDOWN_MS) {
      res.status(429).json({ ok: false, error: 'Please wait a few seconds before testing again' });
      return;
    }
    TEST_PUSH_RATE_LIMIT.set(clientIp, now);
    if (TEST_PUSH_RATE_LIMIT.size > 500) {
      TEST_PUSH_RATE_LIMIT.clear();
    }

    const isAr = req.body?.locale !== 'en';
    const title = isAr ? 'موسوعة الزاهد الإسلامية الشاملة' : 'Al-Zahid Islamic Encyclopedia';
    const body = isAr
      ? 'تم الربط بنجاح! ستصلك تنبيهات الصلاة والأذكار الخارجية حتى عند إغلاق التطبيق.'
      : 'Connected! External Prayer & Adhkar push alerts will arrive even when the app is closed.';

    const payload = JSON.stringify({
      title,
      body,
      tag: 'zahed-push-test',
      url: '/adhkar/prayer',
    });

    try {
      await webpush.sendNotification(subscription, payload, {
        TTL: 120,
        urgency: 'high',
      });
      res.json({ ok: true });
    } catch (err: unknown) {
      const statusCode = (err as { statusCode?: number })?.statusCode || 500;
      if (statusCode === 404 || statusCode === 410) {
        SUBSCRIPTIONS.delete(subscription.endpoint);
      }
      res.status(502).json({
        ok: false,
        statusCode,
        error: 'Push delivery rejected by browser push service (subscription may need refresh)',
      });
    }
  });

  // 6. Unsubscribe a device cleanly
  app.post('/api/push/unsubscribe', jsonBody, (req: Request, res: Response) => {
    if (!checkSubWriteRateLimit(req)) {
      res.status(429).json({ ok: false, error: 'Too many requests' });
      return;
    }
    const endpoint = typeof req.body?.endpoint === 'string' ? req.body.endpoint.trim() : '';
    if (!endpoint || endpoint.length > 1000) {
      res.status(400).json({ ok: false });
      return;
    }
    SUBSCRIPTIONS.delete(endpoint);
    savePersistedSubscriptionsToDisk();
    res.json({ ok: true });
  });

  // 7. Lightweight 15-second background dispatcher for due prayer push alerts
  const dispatchDuePrayerPushes = async () => {
    if (SUBSCRIPTIONS.size === 0) return;
    const now = Date.now();
    let dirty = false;

    for (const [endpoint, record] of SUBSCRIPTIONS.entries()) {
      // Prune stale subscriptions older than 35 days
      if (now - record.updatedAt > 35 * 24 * 60 * 60 * 1000) {
        SUBSCRIPTIONS.delete(endpoint);
        dirty = true;
        continue;
      }

      const dueEvents = record.events.filter(
        (ev) =>
          !record.firedIds.has(ev.id) &&
          ev.fireAtMs <= now &&
          now - ev.fireAtMs <= DISPATCH_WINDOW_MS
      );

      for (const ev of dueEvents) {
        record.firedIds.add(ev.id);
        dirty = true;
        const payload = JSON.stringify({
          title: ev.title,
          body: ev.body,
          tag: `zahed-prayer-${ev.id}`,
          prayerKey: ev.prayerKey,
          url: `/adhkar/prayer?triggerAdhan=${encodeURIComponent(ev.prayerKey)}`,
        });

        try {
          await webpush.sendNotification(record.subscription, payload, {
            TTL: 300,
            urgency: 'high',
          });
        } catch (err: unknown) {
          const statusCode = (err as { statusCode?: number })?.statusCode;
          if (statusCode === 404 || statusCode === 410) {
            SUBSCRIPTIONS.delete(endpoint);
            dirty = true;
            break;
          }
        }
      }

      // Trim firedIds cache so memory stays tiny
      if (record.firedIds.size > 400) {
        const recent = Array.from(record.firedIds).slice(-150);
        record.firedIds = new Set(recent);
        dirty = true;
      }
    }

    if (dirty) {
      savePersistedSubscriptionsToDisk();
    }
  };

  setInterval(() => {
    void dispatchDuePrayerPushes();
  }, 15_000);
}
