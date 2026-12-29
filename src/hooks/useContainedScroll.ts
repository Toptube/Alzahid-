import { useEffect, type RefObject } from 'react';

/**
 * Prevents wheel and touch scroll events on a scrollable overlay/panel from
 * chaining or leaking into underlying document containers when reaching top/bottom
 * boundaries (including iOS Safari and Android WebView).
 */
export function useContainedScroll<T extends HTMLElement>(
  ref: RefObject<T | null>,
  active = true
): void {
  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el) return;

    let lastTouchY = 0;

    const handleWheel = (event: WheelEvent) => {
      const canScroll = el.scrollHeight > el.clientHeight + 1;
      if (!canScroll) {
        event.preventDefault();
        return;
      }
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((event.deltaY < 0 && atTop) || (event.deltaY > 0 && atBottom)) {
        event.preventDefault();
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length === 1) {
        lastTouchY = event.touches[0].clientY;
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      const currentY = event.touches[0].clientY;
      const dy = currentY - lastTouchY;
      lastTouchY = currentY;

      const canScroll = el.scrollHeight > el.clientHeight + 1;
      if (!canScroll) {
        event.preventDefault();
        return;
      }
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      // dy > 0 means swiping down (scrolling toward top); dy < 0 means swiping up (scrolling toward bottom)
      if ((dy > 0 && atTop) || (dy < 0 && atBottom)) {
        event.preventDefault();
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
    };
  }, [ref, active]);
}
