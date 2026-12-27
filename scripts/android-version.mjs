/**
 * Single source of truth for Al-Zahid Android APK versioning.
 * Used by BOTH `scripts/prepare-android-apk.mjs` (Gradle versionCode/versionName)
 * and `.github/workflows/deploy-pages.yml` (`ota-manifest.json` minNativeVersionCode),
 * eliminating any manual version syncing.
 */
export const ANDROID_VERSION_BASE = 370;
export const ANDROID_VERSION_MAJOR_MINOR = '2.17';
export const ANDROID_APK_DOWNLOAD_URL =
  'https://github.com/Toptube/Alzahid-/releases/download/android-latest/Al-Zahid-Android.apk';

export function computeAndroidVersionCode(runNumber) {
  const n = Number(runNumber);
  return Number.isFinite(n) && n > 0 ? ANDROID_VERSION_BASE + Math.floor(n) : ANDROID_VERSION_BASE;
}

export function computeAndroidVersionName(runNumber) {
  const n = Number(runNumber);
  return `${ANDROID_VERSION_MAJOR_MINOR}.${Number.isFinite(n) && n > 0 ? Math.floor(n) : 0}`;
}
