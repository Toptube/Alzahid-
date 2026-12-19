import { useEffect } from 'react';

let activeScrollLockCount = 0;
let savedScrollY = 0;
let lockedLocationKey = '';
let skipRestoreOnUnlock = false;
let prevBodyOverflow = '';
let prevHtmlOverflow = '';
let prevBodyOverscroll = '';

function currentLocationKey(): string {
  if (typeof window === 'undefined') return '';
  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

/**
 * Call whenever navigating to a new route so unlocking an open modal/drawer
 * NEVER snaps the newly opened page back to the previous page's scroll offset.
 */
export function resetLockedScrollToTop(): void {
  savedScrollY = 0;
  skipRestoreOnUnlock = true;
}

function lockDocumentScroll(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (activeScrollLockCount === 0) {
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    lockedLocationKey = currentLocationKey();
    skipRestoreOnUnlock = false;
    prevBodyOverflow = document.body.style.overflow;
    prevHtmlOverflow = document.documentElement.style.overflow;
    prevBodyOverscroll = document.body.style.overscrollBehavior;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehavior = 'none';
  }
  activeScrollLockCount += 1;
}

function unlockDocumentScroll(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (activeScrollLockCount <= 0) return;
  activeScrollLockCount -= 1;
  if (activeScrollLockCount === 0) {
    document.documentElement.style.overflow = prevHtmlOverflow;
    document.body.style.overflow = prevBodyOverflow;
    document.body.style.overscrollBehavior = prevBodyOverscroll;

    const routeChanged = currentLocationKey() !== lockedLocationKey;
    if (skipRestoreOnUnlock || routeChanged) {
      skipRestoreOnUnlock = false;
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      });
      return;
    }

    // Same route: keep scroll position intact on mobile Safari/Chrome
    if (Math.abs((window.scrollY || 0) - savedScrollY) > 4) {
      window.scrollTo(0, savedScrollY);
    }
  }
}

/**
 * Reference-counted background scroll lock so opening any sub-page overlay,
 * modal, or chat drawer freezes the underlying page cleanly without scroll bleed.
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    lockDocumentScroll();
    return () => {
      unlockDocumentScroll();
    };
  }, [locked]);
}
