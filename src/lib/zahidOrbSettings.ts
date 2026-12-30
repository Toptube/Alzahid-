export type ZahidOrbVisibilityMode = 'always' | 'in_app_only' | 'background_only';
export type ZahidOrbMushafThemeMode = 'day' | 'night';

export const DEFAULT_ORB_FAVORITE_RADIO_IDS: string[] = [
  'cairo-quran-official',
  'saudi-quran-official',
  'makkah-quran-official',
  'hussary-mojawwad-egypt',
  'sharawy-tafsir',
  'ibtihalat-naqshabandi-fajr',
];

/** Default core reciters for the Floating Jewel */
export const DEFAULT_ORB_FAVORITE_RECITER_IDS: string[] = [
  'husary',
  'minshawi',
  'jibreel',
  'abdulbasit',
  'afasy',
  'sudais',
];

export interface ZahidOrbPrefs {
  enabled: boolean;
  visibilityMode: ZahidOrbVisibilityMode;
  /** Minimize header button (—) collapses the app into «جوهرة الزاهد» standby mode while keeping background audio & alerts alive */
  minimizeToOrbOnClose: boolean;
  /** Keeps Media Session lock-screen controls, background notifications & Desktop mini window ready */
  persistentBackgroundMode: boolean;
  /** Floating Mushaf reading theme: Emerald Madinah Day (default) or Deep Emerald Night */
  mushafThemeMode: ZahidOrbMushafThemeMode;
  /** User-selected favorite radio stations prioritized in the Floating Jewel (in-app + Android overlay) */
  favoriteRadioStationIds: string[];
  /** User-selected preferred reciters in the Floating Jewel (defaults to the 5 core reciters) */
  favoriteReciterIds: string[];
}

const STORAGE_KEY = 'zahed_orb_prefs_v1';
export const ZAHID_ORB_PREFS_EVENT = 'zahed:orb-prefs-changed';
export const ZAHID_ORB_MINIMIZED_EVENT = 'zahed:orb-minimized-changed';

export const DEFAULT_ZAHID_ORB_PREFS: ZahidOrbPrefs = {
  enabled: true,
  visibilityMode: 'background_only',
  minimizeToOrbOnClose: true,
  persistentBackgroundMode: true,
  mushafThemeMode: 'day',
  favoriteRadioStationIds: DEFAULT_ORB_FAVORITE_RADIO_IDS,
  favoriteReciterIds: DEFAULT_ORB_FAVORITE_RECITER_IDS,
};

let minimizedToOrbState = false;

export function isMinimizedToOrb(): boolean {
  return minimizedToOrbState;
}

export function enterMinimizedOrbMode(): void {
  if (typeof window === 'undefined') return;
  const prefs = loadZahidOrbPrefs();
  if (!prefs.enabled) {
    saveZahidOrbPrefs({ ...prefs, enabled: true });
  }
  minimizedToOrbState = true;
  window.dispatchEvent(new CustomEvent(ZAHID_ORB_MINIMIZED_EVENT, { detail: true }));
}

export function exitMinimizedOrbMode(): void {
  if (typeof window === 'undefined') return;
  if (!minimizedToOrbState) return;
  minimizedToOrbState = false;
  window.dispatchEvent(new CustomEvent(ZAHID_ORB_MINIMIZED_EVENT, { detail: false }));
}

export function subscribeMinimizedOrbMode(listener: (minimized: boolean) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onUpdate = () => listener(minimizedToOrbState);
  window.addEventListener(ZAHID_ORB_MINIMIZED_EVENT, onUpdate);
  return () => {
    window.removeEventListener(ZAHID_ORB_MINIMIZED_EVENT, onUpdate);
  };
}

export function loadZahidOrbPrefs(): ZahidOrbPrefs {
  if (typeof window === 'undefined') return DEFAULT_ZAHID_ORB_PREFS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ZAHID_ORB_PREFS;
    const parsed = JSON.parse(raw) as Partial<ZahidOrbPrefs>;
    const enabled = typeof parsed.enabled === 'boolean' ? parsed.enabled : true;
    const visibilityMode: ZahidOrbVisibilityMode =
      parsed.visibilityMode === 'always' ||
      parsed.visibilityMode === 'in_app_only' ||
      parsed.visibilityMode === 'background_only'
        ? parsed.visibilityMode
        : DEFAULT_ZAHID_ORB_PREFS.visibilityMode;
    const minimizeToOrbOnClose =
      typeof parsed.minimizeToOrbOnClose === 'boolean' ? parsed.minimizeToOrbOnClose : true;
    const persistentBackgroundMode =
      typeof parsed.persistentBackgroundMode === 'boolean' ? parsed.persistentBackgroundMode : true;
    const mushafThemeMode: ZahidOrbMushafThemeMode =
      parsed.mushafThemeMode === 'night' ? 'night' : 'day';
    const favoriteRadioStationIds =
      Array.isArray(parsed.favoriteRadioStationIds) && parsed.favoriteRadioStationIds.length > 0
        ? parsed.favoriteRadioStationIds.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
        : DEFAULT_ORB_FAVORITE_RADIO_IDS;
    const favoriteReciterIds =
      Array.isArray(parsed.favoriteReciterIds) && parsed.favoriteReciterIds.length > 0
        ? parsed.favoriteReciterIds.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
        : DEFAULT_ORB_FAVORITE_RECITER_IDS;
    return {
      enabled,
      visibilityMode,
      minimizeToOrbOnClose,
      persistentBackgroundMode,
      mushafThemeMode,
      favoriteRadioStationIds,
      favoriteReciterIds,
    };
  } catch {
    return DEFAULT_ZAHID_ORB_PREFS;
  }
}

export function saveZahidOrbPrefs(next: ZahidOrbPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  window.dispatchEvent(new CustomEvent(ZAHID_ORB_PREFS_EVENT, { detail: next }));
}

export function subscribeZahidOrbPrefs(listener: (prefs: ZahidOrbPrefs) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onUpdate = () => listener(loadZahidOrbPrefs());
  window.addEventListener(ZAHID_ORB_PREFS_EVENT, onUpdate);
  window.addEventListener('storage', onUpdate);
  return () => {
    window.removeEventListener(ZAHID_ORB_PREFS_EVENT, onUpdate);
    window.removeEventListener('storage', onUpdate);
  };
}

interface DocumentPiP {
  requestWindow: (opts?: { width?: number; height?: number }) => Promise<Window>;
}

export function supportsDesktopFloatingOrb(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean((window as unknown as { documentPictureInPicture?: DocumentPiP }).documentPictureInPicture);
}

/**
 * Opens a real floating Desktop Picture-in-Picture mini window (Chrome/Edge Desktop)
 * so «جوهرة الزاهد» stays accessible on top of other desktop windows even when the browser is minimized.
 */
export async function openZahidDesktopMiniWindow(options: {
  isAr: boolean;
  onNavigateShortcut: (target: 'mushaf' | 'adhkar' | 'tasbih' | 'radio' | 'home') => void;
}): Promise<boolean> {
  if (!supportsDesktopFloatingOrb()) return false;
  try {
    const dpip = (window as unknown as { documentPictureInPicture: DocumentPiP }).documentPictureInPicture;
    const pipWin = await dpip.requestWindow({ width: 320, height: 148 });
    const doc = pipWin.document;
    doc.title = options.isAr ? 'جوهرة الزاهد' : 'Al-Zahid Mini';

    const dir = options.isAr ? 'rtl' : 'ltr';
    doc.documentElement.setAttribute('dir', dir);
    doc.body.style.margin = '0';
    doc.body.style.padding = '12px';
    doc.body.style.background = 'linear-gradient(145deg, #0d3b2e 0%, #061d17 100%)';
    doc.body.style.color = '#f8f5ec';
    doc.body.style.fontFamily = 'system-ui, -apple-system, sans-serif';
    doc.body.style.display = 'flex';
    doc.body.style.flexDirection = 'column';
    doc.body.style.justifyContent = 'space-between';
    doc.body.style.height = '100vh';
    doc.body.style.boxSizing = 'border-box';

    const header = doc.createElement('div');
    header.style.display = 'flex';
    header.style.alignItems = 'center';
    header.style.justifyContent = 'space-between';
    header.style.gap = '8px';

    const titleEl = doc.createElement('strong');
    titleEl.textContent = options.isAr ? 'جوهرة الزاهد — اختصارات سريعة' : 'Al-Zahid Quick Dock';
    titleEl.style.fontSize = '13px';
    titleEl.style.color = '#ecd084';

    const focusBtn = doc.createElement('button');
    focusBtn.type = 'button';
    focusBtn.textContent = options.isAr ? 'العودة للتطبيق' : 'Focus App';
    focusBtn.style.background = '#d4af37';
    focusBtn.style.color = '#101816';
    focusBtn.style.border = 'none';
    focusBtn.style.borderRadius = '8px';
    focusBtn.style.padding = '5px 10px';
    focusBtn.style.fontSize = '11px';
    focusBtn.style.fontWeight = '700';
    focusBtn.style.cursor = 'pointer';
    focusBtn.addEventListener('click', () => {
      window.focus();
      exitMinimizedOrbMode();
      options.onNavigateShortcut('home');
    });

    header.appendChild(titleEl);
    header.appendChild(focusBtn);
    doc.body.appendChild(header);

    const grid = doc.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(4, 1fr)';
    grid.style.gap = '8px';
    grid.style.marginTop = '12px';

    const shortcuts: Array<{ id: 'mushaf' | 'adhkar' | 'tasbih' | 'radio'; ar: string; en: string }> = [
      { id: 'mushaf', ar: 'المصحف', en: 'Mushaf' },
      { id: 'adhkar', ar: 'الأذكار', en: 'Adhkar' },
      { id: 'tasbih', ar: 'السبحة', en: 'Tasbih' },
      { id: 'radio', ar: 'الراديو', en: 'Radio' },
    ];

    for (const item of shortcuts) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.textContent = options.isAr ? item.ar : item.en;
      btn.style.minHeight = '44px';
      btn.style.borderRadius = '10px';
      btn.style.border = '1px solid rgba(212, 175, 55, 0.45)';
      btn.style.background = 'rgba(255, 255, 255, 0.08)';
      btn.style.color = '#f8f5ec';
      btn.style.fontSize = '12px';
      btn.style.fontWeight = '700';
      btn.style.cursor = 'pointer';
      btn.addEventListener('click', () => {
        window.focus();
        exitMinimizedOrbMode();
        options.onNavigateShortcut(item.id);
      });
      grid.appendChild(btn);
    }

    doc.body.appendChild(grid);
    return true;
  } catch {
    return false;
  }
}
