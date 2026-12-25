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
const MAX_SUBSCRIPTIONS = 2000;
const MAX_EVENTS_PER_DEVICE = 160;
const DISPATCH_WINDOW_MS = 5 * 60 * 1000; // 5-minute delivery catch-up window
const SUBSCRIPTIONS = new Map<string, StoredPushSubscriptionRecord>();
const TEST_PUSH_RATE_LIMIT = new Map<string, number>();
const TEST_PUSH_COOLDOWN_MS = 8_000;

const LOCAL_VAPID_FILE = path.resolve(process.cwd(), '.zahed-vapid-keys.json');
const LOCAL_SUBS_FILE = path.resolve(process.cwd(), '.zahed-push-subscriptions.json');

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
  if (parsedUrl.protocol !== 'https:' || isBlockedPrivateHost(parsedUrl.hostname)) {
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
  const subject = (process.env.VAPID_SUBJECT || 'mailto:alerts@alzahid.app').trim();

  let keys: { publicKey: string; privateKey: string; source: 'env' | 'disk' | 'memory' };
  try {
    keys = loadOrCreatePersistentVapidKeys();
    webpush.setVapidDetails(subject, keys.publicKey, keys.privateKey);
    loadPersistedSubscriptionsFromDisk();
  } catch (err) {
    console.error('[Al-Zahid Push] VAPID setup skipped:', err instanceof Error ? err.message : err);
    return;
  }

  const jsonBody = express.json({ limit: '64kb' });

  // 1. Public VAPID key for browser PushManager.subscribe (works without Firebase Blaze/Starter FCM)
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

  // 3. Send an immediate REAL external Web Push test notification to the caller's own subscribed device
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
    const title =
      typeof req.body?.title === 'string' && req.body.title.trim()
        ? req.body.title.trim().slice(0, 120)
        : isAr
          ? 'موسوعة الزاهد الإسلامية الشاملة'
          : 'Al-Zahid Islamic Encyclopedia';
    const body =
      typeof req.body?.body === 'string' && req.body.body.trim()
        ? req.body.body.trim().slice(0, 220)
        : isAr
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
      const errMsg = err instanceof Error ? err.message : String(err);
      console.error('[Al-Zahid Push] send-test failed:', statusCode, errMsg);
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

  // 4. Unsubscribe a device cleanly
  app.post('/api/push/unsubscribe', jsonBody, (req: Request, res: Response) => {
    const endpoint = typeof req.body?.endpoint === 'string' ? req.body.endpoint.trim() : '';
    if (!endpoint || endpoint.length > 1000) {
      res.status(400).json({ ok: false });
      return;
    }
    SUBSCRIPTIONS.delete(endpoint);
    savePersistedSubscriptionsToDisk();
    res.json({ ok: true });
  });

  // 5. Lightweight 15-second background dispatcher for due prayer push alerts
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
