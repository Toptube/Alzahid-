import { useEffect, useRef, useState } from 'react';

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
  addEventListener?: (type: 'release', listener: () => void) => void;
}

type NavigatorWithWakeLock = {
  wakeLock?: {
    request: (type: 'screen') => Promise<WakeLockSentinelLike>;
  };
};

/**
 * Smart Screen Wake Lock hook:
 * - Acquires a Wake Lock while `enabled` is true so the screen stays awake during Quran reading or video playback.
 * - Re-acquires automatically when returning to the tab (`visibilitychange`).
 * - Releases immediately when `enabled` becomes false so other screens sleep normally.
 * - Never blocks manual locking (if the user presses the power button, the OS locks normally while audio keeps playing).
 */
export function useScreenWakeLock(enabled: boolean): {
  supported: boolean;
  active: boolean;
} {
  const [active, setActive] = useState(false);
  const sentinelRef = useRef<WakeLockSentinelLike | null>(null);
  const supported =
    typeof navigator !== 'undefined' &&
    Boolean((navigator as unknown as NavigatorWithWakeLock).wakeLock?.request);

  useEffect(() => {
    let cancelled = false;
    const nav =
      typeof navigator !== 'undefined'
        ? (navigator as unknown as NavigatorWithWakeLock)
        : null;

    const releaseLock = async () => {
      const current = sentinelRef.current;
      sentinelRef.current = null;
      setActive(false);
      if (current && !current.released) {
        try {
          await current.release();
        } catch {
          // ignore
        }
      }
    };

    const requestLock = async () => {
      if (!enabled || cancelled || !nav?.wakeLock?.request) return;
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
      if (sentinelRef.current && !sentinelRef.current.released) {
        setActive(true);
        return;
      }
      try {
        const sentinel = await nav.wakeLock.request('screen');
        if (cancelled) {
          await sentinel.release().catch(() => {});
          return;
        }
        sentinelRef.current = sentinel;
        setActive(true);
        sentinel.addEventListener?.('release', () => {
          if (sentinelRef.current === sentinel) {
            sentinelRef.current = null;
          }
          setActive(false);
        });
      } catch {
        setActive(false);
      }
    };

    if (enabled) {
      void requestLock();
    } else {
      void releaseLock();
    }

    const onVisibilityChange = () => {
      if (enabled && document.visibilityState === 'visible') {
        void requestLock();
      }
    };

    const onUserInteraction = () => {
      if (enabled && (!sentinelRef.current || sentinelRef.current.released)) {
        void requestLock();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    if (enabled) {
      window.addEventListener('pointerdown', onUserInteraction, { passive: true });
    }

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointerdown', onUserInteraction);
      void releaseLock();
    };
  }, [enabled]);

  return { supported, active };
}

/**
 * Monitors all HTML5 <video> elements in the DOM (capture phase) and returns true
 * whenever at least one video is actively playing.
 */
export function useAnyVideoPlaying(): boolean {
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const checkVideos = () => {
      const videos = Array.from(document.querySelectorAll('video'));
      const playing = videos.some((v) => !v.paused && !v.ended && v.readyState >= 2);
      setVideoPlaying(playing);
    };

    const onMediaEvent = (e: Event) => {
      if (e.target instanceof HTMLVideoElement) {
        checkVideos();
      }
    };

    document.addEventListener('play', onMediaEvent, true);
    document.addEventListener('playing', onMediaEvent, true);
    document.addEventListener('pause', onMediaEvent, true);
    document.addEventListener('ended', onMediaEvent, true);
    document.addEventListener('emptied', onMediaEvent, true);

    return () => {
      document.removeEventListener('play', onMediaEvent, true);
      document.removeEventListener('playing', onMediaEvent, true);
      document.removeEventListener('pause', onMediaEvent, true);
      document.removeEventListener('ended', onMediaEvent, true);
      document.removeEventListener('emptied', onMediaEvent, true);
    };
  }, []);

  return videoPlaying;
}
