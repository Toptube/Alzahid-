/**
 * Resolves a file inside `public/` into an absolute root-safe URL that works
 * identically across:
 *  - Root web hosting (`VITE_BASE_PATH='/'`, e.g. https://alzahed.ai.studio)
 *  - Subpath hosting (`VITE_BASE_PATH='/Alzahid-/'`, e.g. GitHub Pages)
 *  - Relative SPA builds (`VITE_BASE_PATH='./'`, e.g. Capacitor Android `https://localhost`
 *    & Electron Desktop `http://127.0.0.1:18745`), even when the user is on a nested route
 *    like `/adhkar/tasbih` where `./assets/...` would otherwise 404 as `/adhkar/assets/...`.
 */
export function resolvePublicAssetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  const rawBase = (import.meta.env.BASE_URL || '/').trim();

  if (rawBase.startsWith('/')) {
    const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
    return `${normalizedBase}${clean}`;
  }

  if (typeof window !== 'undefined' && window.location?.protocol === 'file:') {
    return `./${clean}`;
  }

  return `/${clean}`;
}
