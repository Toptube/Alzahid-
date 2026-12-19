/**
 * Al-Zahid Automatic Audio Offline Cache Service
 * ----------------------------------------------
 * When enabled (default ON, toggleable from Profile Settings), every Quran
 * recitation, rare concert, Ibtihal, Tawshih, or Dua listened to by the user
 * is automatically saved into the browser's Cache Storage (`zahed-auto-audio-v1`)
 * so replaying it later uses ZERO internet data and works 100% offline!
 *
 * Users with limited device storage can disable automatic saving anytime
 * and stream online-only, or clear cached audio files in one click.
 */

import { isDataSaverEnabled } from './dataSaverService';

export const AUTO_CACHE_PREF_KEY = 'zahed_auto_cache_audio_v1';
const AUTO_AUDIO_CACHE_NAME = 'zahed-auto-audio-v1';
const ALL_AUDIO_CACHE_BUCKETS = [
  'zahed-auto-audio-v1',
  'zahed-quran-audio-v1',
  'zahed-ibtihalat-audio-v1',
  'zahed-rare-concerts-v1',
];

const activeBlobUrls = new Map<string, string>();
const inFlightUrls = new Set<string>();

export function isAutoCacheAudioEnabled(): boolean {
  try {
    const raw = localStorage.getItem(AUTO_CACHE_PREF_KEY);
    if (raw === null) return true; // Default ON to save user bandwidth automatically
    return raw !== 'false';
  } catch {
    return true;
  }
}

export function setAutoCacheAudioEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(AUTO_CACHE_PREF_KEY, enabled ? 'true' : 'false');
    window.dispatchEvent(new CustomEvent('zahed:auto-cache-changed', { detail: { enabled } }));
  } catch {
    // ignore storage errors
  }
}

export async function getAutoCachedAudioStats(): Promise<{ count: number; supported: boolean }> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return { count: 0, supported: false };
  }
  try {
    let total = 0;
    for (const bucket of ALL_AUDIO_CACHE_BUCKETS) {
      const cache = await caches.open(bucket);
      const keys = await cache.keys();
      total += keys.length;
    }
    return { count: total, supported: true };
  } catch {
    return { count: 0, supported: false };
  }
}

export async function clearAutoCachedAudio(): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) return false;
  try {
    for (const blobUrl of activeBlobUrls.values()) {
      try {
        URL.revokeObjectURL(blobUrl);
      } catch {
        // ignore
      }
    }
    activeBlobUrls.clear();
    let clearedAny = false;
    for (const bucket of ALL_AUDIO_CACHE_BUCKETS) {
      const res = await caches.delete(bucket);
      if (res) clearedAny = true;
    }
    return clearedAny;
  } catch {
    return false;
  }
}

/**
 * Checks if an audio URL is already cached on device. If cached, returns an
 * offline-ready object Blob URL. Otherwise returns the original URL and—if
 * Auto-Cache on Listen is enabled—quietly caches it in the background so the
 * user never pays data twice for the same audio!
 */
export async function resolvePlayableAudioUrl(url: string): Promise<{ src: string; fromCache: boolean }> {
  if (!url || typeof window === 'undefined' || !('caches' in window)) {
    return { src: url, fromCache: false };
  }

  const existingBlob = activeBlobUrls.get(url);
  if (existingBlob) {
    return { src: existingBlob, fromCache: true };
  }

  try {
    for (const bucket of ALL_AUDIO_CACHE_BUCKETS) {
      const cache = await caches.open(bucket);
      const cachedRes = await cache.match(url);
      if (cachedRes) {
        const blob = await cachedRes.blob();
        if (blob.size > 0) {
          const blobUrl = URL.createObjectURL(blob);
          activeBlobUrls.set(url, blobUrl);
          return { src: blobUrl, fromCache: true };
        }
      }
    }
  } catch {
    // fallback to online URL
  }

  // Trigger silent background caching only when online, auto-cache is ON, and Data Saver is OFF
  if (navigator.onLine && isAutoCacheAudioEnabled() && !isDataSaverEnabled()) {
    void cacheAudioUrlInBackground(url);
  }

  return { src: url, fromCache: false };
}

export async function cacheAudioUrlInBackground(url: string): Promise<boolean> {
  if (!url || !isAutoCacheAudioEnabled()) return false;
  if (typeof window === 'undefined' || !('caches' in window) || !navigator.onLine) return false;
  if (isDataSaverEnabled()) return false;
  if (inFlightUrls.has(url)) return false;
  inFlightUrls.add(url);

  try {
    for (const bucket of ALL_AUDIO_CACHE_BUCKETS) {
      const existingCache = await caches.open(bucket);
      if (await existingCache.match(url)) return true;
    }

    const cache = await caches.open(AUTO_AUDIO_CACHE_NAME);
    const res = await fetch(url, { mode: 'cors' });
    if (res.ok) {
      await cache.put(url, res.clone());
      return true;
    }
    return false;
  } catch {
    // Some third-party audio hosts may block CORS fetch; audio still plays normally via <audio>
    return false;
  } finally {
    inFlightUrls.delete(url);
  }
}
