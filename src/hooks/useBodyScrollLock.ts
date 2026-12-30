import { useEffect } from 'react';

let activeScrollLockCount = 0;
let savedScrollY = 0;
let lockedLocationKey = '';
let skipRestoreOnUnlock = false;
let prevBodyOverflow = '';
let prevHtmlOverflow = '';
let prevBodyOverscroll = '';
let prevHtmlOverscroll = '';
let prevBodyPosition = '';
let prevBodyTop = '';
let prevBodyLeft = '';
let prevBodyRight = '';
let prevBodyWidth = '';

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

    const html = document.documentElement;
    const body = document.body;

    prevHtmlOverflow = html.style.overflow;
    prevHtmlOverscroll = html.style.overscrollBehavior;
    prevBodyOverflow = body.style.overflow;
    prevBodyOverscroll = body.style.overscrollBehavior;
    prevBodyPosition = body.style.position;
    prevBodyTop = body.style.top;
    prevBodyLeft = body.style.left;
    prevBodyRight = body.style.right;
    prevBodyWidth = body.style.width;

    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    body.style.position = 'fixed';
    body.style.top = `-${savedScrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
  }
  activeScrollLockCount += 1;
}

function unlockDocumentScroll(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (activeScrollLockCount <= 0) return;
  activeScrollLockCount -= 1;
  if (activeScrollLockCount === 0) {
    const html = document.documentElement;
    const body = document.body;

    html.style.overflow = prevHtmlOverflow;
    html.style.overscrollBehavior = prevHtmlOverscroll;
    body.style.overflow = prevBodyOverflow;
    body.style.overscrollBehavior = prevBodyOverscroll;
    body.style.position = prevBodyPosition;
    body.style.top = prevBodyTop;
    body.style.left = prevBodyLeft;
    body.style.right = prevBodyRight;
    body.style.width = prevBodyWidth;

    const routeChanged = currentLocationKey() !== lockedLocationKey;
    const prevScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';

    if (skipRestoreOnUnlock || routeChanged) {
      skipRestoreOnUnlock = false;
      window.scrollTo(0, 0);
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        html.style.scrollBehavior = prevScrollBehavior;
      });
      return;
    }

    window.scrollTo(0, savedScrollY);
    requestAnimationFrame(() => {
      html.style.scrollBehavior = prevScrollBehavior;
    });
  }
}

/**
 * Reference-counted background scroll lock so opening any sub-page overlay,
 * modal, or drawer freezes the underlying page cleanly without scroll bleed
 * on Android WebView, iOS Safari, and desktop browsers.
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
