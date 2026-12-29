/**
 * Ultra-lightweight native Android runtime detector (~0.4 KB).
 * Keeps `@capacitor/*` and `nativeAndroidAdhanBridge` (77 KB) completely out of Web bundles!
 */

interface CapacitorLikeWindow extends Window {
  Capacitor?: {
    isNativePlatform?: () => boolean;
    getPlatform?: () => string;
  };
  ZahedNative?: unknown;
}

export function isNativeAndroidApk(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const win = window as CapacitorLikeWindow;
    if (win.ZahedNative) return true;
    const cap = win.Capacitor;
    if (cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform()) {
      return typeof cap.getPlatform === 'function' ? cap.getPlatform() === 'android' : true;
    }
    return false;
  } catch {
    return false;
  }
}

let bridgePromise: Promise<typeof import('./nativeAndroidAdhanBridge')> | null = null;

/**
 * Dynamically loads the full Capacitor Android bridge ONLY inside the native Android APK.
 * On Web/PWA/Desktop this resolves immediately to `null` with 0 KB downloaded.
 */
export async function loadNativeAndroidBridge(): Promise<
  typeof import('./nativeAndroidAdhanBridge') | null
> {
  if (!isNativeAndroidApk()) return null;
  if (!bridgePromise) {
    bridgePromise = import('./nativeAndroidAdhanBridge');
  }
  return bridgePromise;
}
