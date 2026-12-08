import { useCallback, useEffect, useRef, useState } from 'react';

export type CompassSensorStatus =
  | 'waiting'
  | 'active'
  | 'needs_permission'
  | 'denied'
  | 'unsupported';

interface DeviceOrientationEventWithWebkit extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
}

interface DeviceOrientationStaticWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

/**
 * W3C Tilt-Compensated Compass Heading from (alpha, beta, gamma)
 * Works accurately even when the user tilts the phone toward their eyes instead of holding it flat!
 */
function computeTiltCompensatedHeading(alpha: number, beta: number, gamma: number): number {
  const _x = beta * DEG_TO_RAD;
  const _y = gamma * DEG_TO_RAD;
  const _z = alpha * DEG_TO_RAD;

  const cX = Math.cos(_x);
  const cY = Math.cos(_y);
  const cZ = Math.cos(_z);
  const sX = Math.sin(_x);
  const sY = Math.sin(_y);
  const sZ = Math.sin(_z);

  // Magnetic North projection vector in device frame
  const Vx = -cZ * sY - sZ * sX * cY;
  const Vy = -sZ * sY + cZ * sX * cY;

  let deg = Math.atan2(Vx, Vy) * RAD_TO_DEG;
  if (!Number.isFinite(deg)) {
    deg = 360 - alpha;
  }
  return ((deg % 360) + 360) % 360;
}

function getScreenOrientationAngle(): number {
  if (typeof window === 'undefined') return 0;
  if (window.screen?.orientation && typeof window.screen.orientation.angle === 'number') {
    return window.screen.orientation.angle;
  }
  const legacy = (window as unknown as { orientation?: number }).orientation;
  return typeof legacy === 'number' ? legacy : 0;
}

export function useLiveCompass(enabled: boolean) {
  const [heading, setHeading] = useState<number | null>(null);
  const [continuousHeading, setContinuousHeading] = useState<number>(0);
  const [tiltDeg, setTiltDeg] = useState<number>(0);
  const [status, setStatus] = useState<CompassSensorStatus>('waiting');
  const [hasAbsoluteSensor, setHasAbsoluteSensor] = useState<boolean>(false);

  const smoothedRef = useRef<number | null>(null);
  const unwrappedRef = useRef<number>(0);
  const receivedAbsoluteRef = useRef<boolean>(false);
  const listeningRef = useRef<boolean>(false);

  const updateSmoothedHeading = useCallback((rawHeading: number, beta?: number | null, gamma?: number | null) => {
    const normalized = ((rawHeading % 360) + 360) % 360;
    if (smoothedRef.current === null) {
      smoothedRef.current = normalized;
      unwrappedRef.current = normalized;
    } else {
      // Shortest circular angular difference in [-180, +180]
      const diff = ((normalized - smoothedRef.current + 540) % 360) - 180;
      const factor = Math.abs(diff) > 15 ? 0.35 : 0.2;
      const step = diff * factor;
      smoothedRef.current = (((smoothedRef.current + step) % 360) + 360) % 360;
      unwrappedRef.current += step;
    }

    setHeading(smoothedRef.current);
    setContinuousHeading(unwrappedRef.current);
    setStatus('active');

    if (typeof beta === 'number' && typeof gamma === 'number') {
      const tilt = Math.round(Math.min(90, Math.hypot(beta, gamma)));
      setTiltDeg(tilt);
    }
  }, []);

  const handleOrientationEvent = useCallback(
    (ev: Event, isAbsoluteSource: boolean) => {
      const e = ev as DeviceOrientationEventWithWebkit;

      // Prefer true absolute heading once an Android device emits deviceorientationabsolute
      if (isAbsoluteSource) {
        receivedAbsoluteRef.current = true;
        setHasAbsoluteSensor(true);
      } else if (receivedAbsoluteRef.current && typeof e.webkitCompassHeading !== 'number') {
        return;
      }

      // 1. iOS Safari true magnetic compass heading
      if (typeof e.webkitCompassHeading === 'number' && Number.isFinite(e.webkitCompassHeading)) {
        setHasAbsoluteSensor(true);
        const screenAngle = getScreenOrientationAngle();
        updateSmoothedHeading(e.webkitCompassHeading + screenAngle, e.beta, e.gamma);
        return;
      }

      // 2. Android Chrome / Firefox / Edge absolute or standard orientation
      if (typeof e.alpha === 'number' && Number.isFinite(e.alpha)) {
        const screenAngle = getScreenOrientationAngle();
        const beta = typeof e.beta === 'number' ? e.beta : 0;
        const gamma = typeof e.gamma === 'number' ? e.gamma : 0;

        // If phone is nearly flat (<25° tilt), direct 360-alpha is rock-solid;
        // when tilted more vertically, apply W3C tilt-compensated heading
        const isNearlyFlat = Math.abs(beta) < 25 && Math.abs(gamma) < 25;
        const raw = isNearlyFlat
          ? 360 - e.alpha + screenAngle
          : computeTiltCompensatedHeading(e.alpha, beta, gamma) + screenAngle;

        if (e.absolute) {
          setHasAbsoluteSensor(true);
        }
        updateSmoothedHeading(raw, e.beta, e.gamma);
      }
    },
    [updateSmoothedHeading]
  );

  const attachListeners = useCallback(() => {
    if (typeof window === 'undefined' || listeningRef.current) return;
    listeningRef.current = true;

    const onAbs = (e: Event) => handleOrientationEvent(e, true);
    const onStd = (e: Event) => handleOrientationEvent(e, false);

    window.addEventListener('deviceorientationabsolute', onAbs as EventListener, true);
    window.addEventListener('deviceorientation', onStd as EventListener, true);

    return () => {
      listeningRef.current = false;
      window.removeEventListener('deviceorientationabsolute', onAbs as EventListener, true);
      window.removeEventListener('deviceorientation', onStd as EventListener, true);
    };
  }, [handleOrientationEvent]);

  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    if (!enabled) {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      return;
    }

    if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
      setStatus('unsupported');
      return;
    }

    const DOStatic = DeviceOrientationEvent as unknown as DeviceOrientationStaticWithPermission;
    if (typeof DOStatic.requestPermission === 'function') {
      // iOS 13+ requires an explicit user tap to grant compass/motion access
      setStatus('needs_permission');
      return;
    }

    setStatus('waiting');
    cleanupRef.current = attachListeners();

    // If no orientation sensor events arrive within 2.5 seconds (e.g. desktop PC), mark unsupported
    const fallbackTimer = window.setTimeout(() => {
      if (smoothedRef.current === null) {
        setStatus('unsupported');
      }
    }, 2500);

    return () => {
      window.clearTimeout(fallbackTimer);
      cleanupRef.current?.();
      cleanupRef.current = undefined;
    };
  }, [enabled, attachListeners]);

  const requestCompassPermission = useCallback(async (): Promise<boolean> => {
    if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
      setStatus('unsupported');
      return false;
    }

    const DOStatic = DeviceOrientationEvent as unknown as DeviceOrientationStaticWithPermission;
    if (typeof DOStatic.requestPermission === 'function') {
      try {
        const res = await DOStatic.requestPermission();
        if (res === 'granted') {
          setStatus('waiting');
          cleanupRef.current?.();
          cleanupRef.current = attachListeners();
          return true;
        }
        setStatus('denied');
        return false;
      } catch {
        setStatus('denied');
        return false;
      }
    }

    // Non-iOS: re-attach listeners cleanly
    cleanupRef.current?.();
    cleanupRef.current = attachListeners();
    return true;
  }, [attachListeners]);

  return {
    heading,
    continuousHeading,
    tiltDeg,
    status,
    hasAbsoluteSensor,
    requestCompassPermission,
  };
}
