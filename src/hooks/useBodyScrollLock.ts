import { useEffect } from 'react';

let activeScrollLockCount = 0;
let savedScrollY = 0;
let prevBodyOverflow = '';
let prevHtmlOverflow = '';
let prevBodyOverscroll = '';

function lockDocumentScroll(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (activeScrollLockCount === 0) {
    savedScrollY = window.scrollY || window.pageYOffset || 0;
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
    // Ensure scroll position stays intact on mobile Safari/Chrome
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
