/**
 * Global Single-Audio & Stop-On-Leave Coordinator for Al-Zahid
 *
 * Permanent platform invariants ("ذاكرة الفيل"):
 * 1. NEVER allow two audio or video streams to play simultaneously anywhere in the app
 *    (covers both DOM <audio>/<video> elements AND detached `new Audio()` instances).
 * 2. ALWAYS stop page-scoped audio automatically when navigating away, pressing Back,
 *    or switching sections/lectures.
 */

export interface RegisteredAudioOwner {
  id: string;
  stop: () => void;
  /** If true (only explicit global background mini-player), survives route navigation until another audio starts */
  keepAcrossRoutes?: boolean;
  /** Optional reference to the underlying HTMLMediaElement so play capture skips self */
  element?: HTMLMediaElement | null;
}

const activeOwners = new Map<string, RegisteredAudioOwner>();
const trackedMediaElements = new Set<HTMLMediaElement>();
let globalGuardInstalled = false;

function stopOtherMediaElements(exceptEl?: HTMLMediaElement | null): void {
  // 1. Pause all tracked media elements (including detached `new Audio()` instances!)
  for (const el of Array.from(trackedMediaElements)) {
    if (el === exceptEl) continue;
    if (!el.paused) {
      try {
        el.pause();
      } catch {
        // ignore pause errors
      }
    }
  }

  // 2. Pause any DOM <audio> or <video> elements not yet tracked
  if (typeof document !== 'undefined') {
    const mediaEls = document.querySelectorAll<HTMLMediaElement>('audio, video');
    mediaEls.forEach((el) => {
      if (el === exceptEl) return;
      if (!el.paused) {
        try {
          el.pause();
        } catch {
          // ignore
        }
      }
    });
  }
}

function cancelBrowserSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function enforceExclusivityForElement(target: HTMLMediaElement): void {
  trackedMediaElements.add(target);

  for (const [id, owner] of Array.from(activeOwners.entries())) {
    if (owner.element && owner.element === target) continue;
    try {
      owner.stop();
    } catch {
      // ignore
    }
    activeOwners.delete(id);
  }

  stopOtherMediaElements(target);
  cancelBrowserSpeech();
}

export function installGlobalAudioGuard(): void {
  if (globalGuardInstalled || typeof window === 'undefined') return;
  globalGuardInstalled = true;

  // 1. Intercept HTMLMediaElement.prototype.play so even detached `new Audio()` instances
  //    (e.g. Shaarawi lectures, Duas, Ibtihalat TTS, Azhar player) can NEVER overlap or leak on navigation
  if (typeof HTMLMediaElement !== 'undefined' && HTMLMediaElement.prototype?.play) {
    const originalPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function patchedPlay(this: HTMLMediaElement) {
      // Skip tiny 1-sample silent unlock probes (muted or volume === 0)
      if (!this.muted && this.volume > 0) {
        enforceExclusivityForElement(this);
      } else {
        trackedMediaElements.add(this);
      }
      return originalPlay.call(this);
    };
  }

  // 2. Capture-phase DOM play listener for extra safety on native controls
  if (typeof document !== 'undefined') {
    document.addEventListener(
      'play',
      (ev) => {
        const target = ev.target;
        if (!(target instanceof HTMLMediaElement)) return;
        if (!target.muted && target.volume > 0) {
          enforceExclusivityForElement(target);
        }
      },
      true
    );
  }
}

/**
 * Claims exclusive audio focus for `ownerId`.
 * Immediately stops ALL other registered audio players, ALL other DOM & detached
 * <audio>/<video> elements, offline speech TTS, and browser speechSynthesis.
 */
export function claimExclusiveAudio(
  ownerId: string,
  stopSelf: () => void,
  options?: { keepAcrossRoutes?: boolean; element?: HTMLMediaElement | null }
): void {
  installGlobalAudioGuard();

  if (options?.element) {
    trackedMediaElements.add(options.element);
  }

  for (const [id, owner] of Array.from(activeOwners.entries())) {
    if (id === ownerId) continue;
    try {
      owner.stop();
    } catch {
      // ignore
    }
    activeOwners.delete(id);
  }

  stopOtherMediaElements(options?.element ?? null);
  cancelBrowserSpeech();

  activeOwners.set(ownerId, {
    id: ownerId,
    stop: stopSelf,
    keepAcrossRoutes: options?.keepAcrossRoutes ?? false,
    element: options?.element ?? null,
  });
}

/**
 * Releases an audio owner when it pauses, ends, or unmounts.
 */
export function releaseAudioOwner(ownerId: string): void {
  activeOwners.delete(ownerId);
}

/**
 * Stops ALL page-scoped audio immediately (called on route change, Back navigation, or tab exit).
 * Set `includeBackground = true` to also silence the global Background Quran mini-player.
 */
export function stopAllPageAudio(includeBackground = false): void {
  for (const [id, owner] of Array.from(activeOwners.entries())) {
    if (!includeBackground && owner.keepAcrossRoutes) continue;
    try {
      owner.stop();
    } catch {
      // ignore
    }
    activeOwners.delete(id);
  }

  for (const el of Array.from(trackedMediaElements)) {
    if (!includeBackground && el.dataset?.zahedBgAudio === 'true') continue;
    if (!el.paused) {
      try {
        el.pause();
      } catch {
        // ignore
      }
    }
  }

  if (typeof document !== 'undefined') {
    const mediaEls = document.querySelectorAll<HTMLMediaElement>('audio, video');
    mediaEls.forEach((el) => {
      if (!includeBackground && el.dataset.zahedBgAudio === 'true') return;
      if (!el.paused) {
        try {
          el.pause();
        } catch {
          // ignore
        }
      }
    });
  }

  cancelBrowserSpeech();
}
