import { useCallback, useEffect, useRef, useState } from 'react';

export type CompassSensorStatus =
  | 'waiting'
  | 'active'
  | 'needs_permission'
  | 'denied'
  | 'iframe_blocked'
  | 'unsupported';

interface DeviceOrientationEventWithWebkit extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
}

interface DeviceOrientationStaticWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

interface GenericOrientationSensor {
  quaternion?: [number, number, number, number];
  start: () => void;
  stop: () => void;
  addEventListener: (type: string, listener: () => void) => void;
  removeEventListener: (type: string, listener: () => void) => void;
}

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

export function isRunningInIframe(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

/**
 * W3C Tilt-Compensated Compass Heading from (alpha, beta, gamma)
 * Works accurately even when the user tilts the phone toward their eyes instead of holding it flat.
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

  const Vx = -cZ * sY - sZ * sX * cY;
  const Vy = -sZ * sY + cZ * sX * cY;

  let deg = Math.atan2(Vx, Vy) * RAD_TO_DEG;
  if (!Number.isFinite(deg)) {
    deg = 360 - alpha;
  }
  return ((deg % 360) + 360) % 360;
}

/**
 * Convert hardware AbsoluteOrientationSensor quaternion [x, y, z, w] to true magnetic North heading
 */
function headingFromQuaternion(q: [number, number, number, number]): number {
  const [x, y, z, w] = q;
  const yawRad = Math.atan2(2 * (w * z + x * y), 1 - 2 * (y * y + z * z));
  const yawDeg = yawRad * RAD_TO_DEG;
  return (((360 - yawDeg) % 360) + 360) % 360;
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

  const updateSmoothedHeading = useCallback(
    (rawHeading: number, beta?: number | null, gamma?: number | null) => {
      const normalized = ((rawHeading % 360) + 360) % 360;
      if (smoothedRef.current === null) {
        smoothedRef.current = normalized;
        unwrappedRef.current = normalized;
      } else {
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
    },
    []
  );

  const handleOrientationEvent = useCallback(
    (ev: Event, isAbsoluteSource: boolean) => {
      const e = ev as DeviceOrientationEventWithWebkit;

      // 1. iOS Safari true magnetic compass heading
      if (typeof e.webkitCompassHeading === 'number' && Number.isFinite(e.webkitCompassHeading)) {
        receivedAbsoluteRef.current = true;
        setHasAbsoluteSensor(true);
        const screenAngle = getScreenOrientationAngle();
        updateSmoothedHeading(e.webkitCompassHeading + screenAngle, e.beta, e.gamma);
        return;
      }

      // 2. Android / Standard DeviceOrientation (only accept real finite alpha readings)
      if (typeof e.alpha === 'number' && Number.isFinite(e.alpha)) {
        if (isAbsoluteSource) {
          receivedAbsoluteRef.current = true;
          setHasAbsoluteSensor(true);
        } else if (receivedAbsoluteRef.current) {
          return;
        }

        const screenAngle = getScreenOrientationAngle();
        const beta = typeof e.beta === 'number' ? e.beta : 0;
        const gamma = typeof e.gamma === 'number' ? e.gamma : 0;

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

    // 3. Also attempt modern Android Chrome AbsoluteOrientationSensor (Generic Sensor API)
    let genericSensor: GenericOrientationSensor | null = null;
    const onSensorReading = () => {
      if (genericSensor?.quaternion) {
        receivedAbsoluteRef.current = true;
        setHasAbsoluteSensor(true);
        const screenAngle = getScreenOrientationAngle();
        const deg = headingFromQuaternion(genericSensor.quaternion) + screenAngle;
        updateSmoothedHeading(deg);
      }
    };

    try {
      const SensorCtor = (
        window as unknown as {
          AbsoluteOrientationSensor?: new (opts: {
            frequency: number;
            referenceFrame: string;
          }) => GenericOrientationSensor;
        }
      ).AbsoluteOrientationSensor;
      if (SensorCtor) {
        genericSensor = new SensorCtor({ frequency: 20, referenceFrame: 'screen' });
        genericSensor.addEventListener('reading', onSensorReading);
        genericSensor.start();
      }
    } catch {
      genericSensor = null;
    }

    return () => {
      listeningRef.current = false;
      window.removeEventListener('deviceorientationabsolute', onAbs as EventListener, true);
      window.removeEventListener('deviceorientation', onStd as EventListener, true);
      if (genericSensor) {
        try {
          genericSensor.removeEventListener('reading', onSensorReading);
          genericSensor.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [handleOrientationEvent, updateSmoothedHeading]);

  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    if (!enabled) {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      return;
    }

    if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
      setStatus(isRunningInIframe() ? 'iframe_blocked' : 'unsupported');
      return;
    }

    const DOStatic = DeviceOrientationEvent as unknown as DeviceOrientationStaticWithPermission;
    if (typeof DOStatic.requestPermission === 'function') {
      setStatus('needs_permission');
      return;
    }

    setStatus('waiting');
    cleanupRef.current = attachListeners();

    const fallbackTimer = window.setTimeout(() => {
      if (smoothedRef.current === null) {
        setStatus(isRunningInIframe() ? 'iframe_blocked' : 'unsupported');
      }
    }, 2000);

    return () => {
      window.clearTimeout(fallbackTimer);
      cleanupRef.current?.();
      cleanupRef.current = undefined;
    };
  }, [enabled, attachListeners]);

  const requestCompassPermission = useCallback(async (): Promise<'granted' | 'denied' | 'iframe_blocked' | 'unsupported'> => {
    if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
      const st = isRunningInIframe() ? 'iframe_blocked' : 'unsupported';
      setStatus(st);
      return st;
    }

    const DOStatic = DeviceOrientationEvent as unknown as DeviceOrientationStaticWithPermission;
    if (typeof DOStatic.requestPermission === 'function') {
      try {
        const res = await DOStatic.requestPermission();
        if (res === 'granted') {
          setStatus('waiting');
          cleanupRef.current?.();
          cleanupRef.current = attachListeners();
          return 'granted';
        }
        setStatus('denied');
        return 'denied';
      } catch {
        const st = isRunningInIframe() ? 'iframe_blocked' : 'denied';
        setStatus(st);
        return st;
      }
    }

    cleanupRef.current?.();
    cleanupRef.current = attachListeners();
    return 'granted';
  }, [attachListeners]);

  return {
    heading,
    continuousHeading,
    tiltDeg,
    status,
    hasAbsoluteSensor,
    isInIframe: isRunningInIframe(),
    requestCompassPermission,
  };
}
