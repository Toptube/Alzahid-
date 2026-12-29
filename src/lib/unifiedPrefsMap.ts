/**
 * Unified Web ↔ Android Preferences & Bead Materials Contract
 * -------------------------------------------------------------------
 * Single canonical source of truth shared between:
 *  - Web FloatingQuickDock / Mini Tasbih / Mini Mushaf (localStorage)
 *  - Android Native Overlay & ZahedNativePlugin (SharedPreferences: `zahed_native_prefs`)
 */

export type UnifiedBeadMaterialId =
  | 'emerald'
  | 'amber'
  | 'ruby'
  | 'sapphire'
  | 'oud'
  | 'amethyst';

export interface UnifiedBeadMaterialDef {
  id: UnifiedBeadMaterialId;
  nativeIndex: number;
  labelAr: string;
  labelEn: string;
  swatchHex: string;
  lightHex: string;
  midHex: string;
  darkHex: string;
  audioMaterial: 'wood' | 'amber' | 'crystal';
  svgGradientId: string;
}

/**
 * 6 canonical Tasbih bead materials shared across Web & Android Floating Tasbih.
 * Order (0..5) MUST match `NativeBeadsArcView` and `openNativeTasbihCard` in
 * `scripts/prepare-android-apk.mjs`.
 */
export const UNIFIED_BEAD_MATERIALS: readonly UnifiedBeadMaterialDef[] = [
  {
    id: 'emerald',
    nativeIndex: 0,
    labelAr: 'زمرد',
    labelEn: 'Emerald',
    swatchHex: '#10B981',
    lightHex: '#6EE7B7',
    midHex: '#059669',
    darkHex: '#022C22',
    audioMaterial: 'wood',
    svgGradientId: 'miniBeadEmerald',
  },
  {
    id: 'amber',
    nativeIndex: 1,
    labelAr: 'كهرمان',
    labelEn: 'Amber',
    swatchHex: '#F59E0B',
    lightHex: '#FDE68A',
    midHex: '#D97706',
    darkHex: '#78350F',
    audioMaterial: 'amber',
    svgGradientId: 'miniBeadAmber',
  },
  {
    id: 'ruby',
    nativeIndex: 2,
    labelAr: 'عقيق',
    labelEn: 'Ruby Agate',
    swatchHex: '#E11D48',
    lightHex: '#FDA4AF',
    midHex: '#BE123C',
    darkHex: '#4C0519',
    audioMaterial: 'crystal',
    svgGradientId: 'miniBeadRuby',
  },
  {
    id: 'sapphire',
    nativeIndex: 3,
    labelAr: 'ياقوت أزرق',
    labelEn: 'Sapphire',
    swatchHex: '#2563EB',
    lightHex: '#93C5FD',
    midHex: '#1D4ED8',
    darkHex: '#172554',
    audioMaterial: 'crystal',
    svgGradientId: 'miniBeadSapphire',
  },
  {
    id: 'oud',
    nativeIndex: 4,
    labelAr: 'عود',
    labelEn: 'Oud Wood',
    swatchHex: '#92400E',
    lightHex: '#D6B28C',
    midHex: '#7C4A22',
    darkHex: '#2E180A',
    audioMaterial: 'wood',
    svgGradientId: 'miniBeadOud',
  },
  {
    id: 'amethyst',
    nativeIndex: 5,
    labelAr: 'جمشت',
    labelEn: 'Amethyst',
    swatchHex: '#9333EA',
    lightHex: '#D8B4FE',
    midHex: '#7E22CE',
    darkHex: '#3B0764',
    audioMaterial: 'crystal',
    svgGradientId: 'miniBeadAmethyst',
  },
] as const;

export function normalizeBeadMaterialId(raw: unknown): UnifiedBeadMaterialId {
  if (raw === 'agate') return 'ruby';
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    const idx = ((Math.floor(raw) % UNIFIED_BEAD_MATERIALS.length) + UNIFIED_BEAD_MATERIALS.length) % UNIFIED_BEAD_MATERIALS.length;
    return UNIFIED_BEAD_MATERIALS[idx].id;
  }
  const found = UNIFIED_BEAD_MATERIALS.find((m) => m.id === raw);
  return found ? found.id : 'emerald';
}

export function getBeadMaterialDef(id: UnifiedBeadMaterialId): UnifiedBeadMaterialDef {
  return UNIFIED_BEAD_MATERIALS.find((m) => m.id === id) ?? UNIFIED_BEAD_MATERIALS[0];
}

export function beadIdToNativeIndex(id: UnifiedBeadMaterialId): number {
  return getBeadMaterialDef(id).nativeIndex;
}

export function nativeIndexToBeadId(idx: number | undefined): UnifiedBeadMaterialId {
  if (typeof idx !== 'number' || !Number.isFinite(idx)) return 'emerald';
  const safe = ((Math.floor(idx) % UNIFIED_BEAD_MATERIALS.length) + UNIFIED_BEAD_MATERIALS.length) % UNIFIED_BEAD_MATERIALS.length;
  return UNIFIED_BEAD_MATERIALS[safe].id;
}

/**
 * Canonical mapping between Web localStorage keys and Android SharedPreferences (`zahed_native_prefs`).
 */
export const UNIFIED_PREFS_KEY_MAP = {
  mushafSurah: {
    webKey: 'zahed_orb_selected_surah_v1',
    androidKey: 'native_mushaf_surah',
  },
  mushafFontSp: {
    webKey: 'zahed_mini_mushaf_font_v1',
    androidKey: 'native_mushaf_font_sp',
  },
  mushafNightMode: {
    webKey: 'zahed_orb_prefs_v1',
    webField: 'mushafThemeMode',
    androidKey: 'native_mushaf_night',
  },
  tasbihState: {
    webKey: 'zahed_mini_tasbih_v1',
    androidKeys: {
      count: 'native_tasbih_count',
      total: 'native_tasbih_total',
      dhikrIdx: 'native_tasbih_dhikr_idx',
      heartMode: 'native_tasbih_heart_mode',
    },
  },
  tasbihBeadStyle: {
    webKey: 'zahed_mini_tasbih_bead_v1',
    androidKey: 'native_tasbih_bead_style',
  },
  jewelPosition: {
    webKey: 'zahed_floating_orb_pos_v2',
    androidKeys: {
      onLeft: 'jewel_on_left',
      yRatio: 'jewel_y_ratio',
    },
  },
  theme: {
    webKey: 'zahed_theme',
    androidKey: 'native_theme_dark',
  },
} as const;

export interface UnifiedNativePrefsPayload {
  mushafSurah?: number;
  mushafFontSp?: number;
  mushafNightMode?: boolean;
  tasbihCount?: number;
  tasbihTotal?: number;
  tasbihDhikrIdx?: number;
  tasbihHeartMode?: boolean;
  tasbihBeadStyleIdx?: number;
  jewelOnLeft?: boolean;
  jewelYRatio?: number;
  darkMode?: boolean;
}

/**
 * Read current unified preferences snapshot from Web localStorage.
 */
export function readUnifiedPrefsFromWeb(): UnifiedNativePrefsPayload {
  const payload: UnifiedNativePrefsPayload = {};
  if (typeof window === 'undefined') return payload;

  try {
    const rawSurah = Number(window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.mushafSurah.webKey));
    if (Number.isFinite(rawSurah) && rawSurah >= 1 && rawSurah <= 114) {
      payload.mushafSurah = Math.floor(rawSurah);
    }
  } catch {
    // ignore storage errors
  }

  try {
    const rawFont = Number(window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.mushafFontSp.webKey));
    if (Number.isFinite(rawFont) && rawFont >= 16 && rawFont <= 32) {
      payload.mushafFontSp = Math.round(rawFont);
    }
  } catch {
    // ignore
  }

  try {
    const rawOrbPrefs = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.mushafNightMode.webKey);
    if (rawOrbPrefs) {
      const parsed = JSON.parse(rawOrbPrefs);
      if (parsed && typeof parsed.mushafThemeMode === 'string') {
        payload.mushafNightMode = parsed.mushafThemeMode === 'night';
      }
    }
  } catch {
    // ignore
  }

  try {
    const rawTasbih = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.tasbihState.webKey);
    if (rawTasbih) {
      const parsed = JSON.parse(rawTasbih);
      if (parsed && typeof parsed === 'object') {
        if (typeof parsed.count === 'number' && Number.isFinite(parsed.count)) {
          payload.tasbihCount = Math.max(0, Math.floor(parsed.count));
        }
        if (typeof parsed.total === 'number' && Number.isFinite(parsed.total)) {
          payload.tasbihTotal = Math.max(0, Math.floor(parsed.total));
        }
        if (typeof parsed.dhikrIdx === 'number' && Number.isFinite(parsed.dhikrIdx)) {
          payload.tasbihDhikrIdx = Math.max(0, Math.min(5, Math.floor(parsed.dhikrIdx)));
        }
        if (typeof parsed.mode === 'string') {
          payload.tasbihHeartMode = parsed.mode === 'heart';
        }
      }
    }
  } catch {
    // ignore
  }

  try {
    const rawBead = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.tasbihBeadStyle.webKey);
    if (rawBead) {
      payload.tasbihBeadStyleIdx = beadIdToNativeIndex(normalizeBeadMaterialId(rawBead));
    }
  } catch {
    // ignore
  }

  try {
    const rawPos = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.jewelPosition.webKey);
    if (rawPos) {
      const parsed = JSON.parse(rawPos);
      if (parsed && typeof parsed.x === 'number' && typeof parsed.y === 'number' && window.innerWidth > 0 && window.innerHeight > 0) {
        payload.jewelOnLeft = parsed.x < window.innerWidth / 2;
        payload.jewelYRatio = Math.max(0.08, Math.min(0.88, parsed.y / window.innerHeight));
      }
    }
  } catch {
    // ignore
  }

  try {
    const rawTheme = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.theme.webKey);
    if (rawTheme === 'dark' || rawTheme === 'light') {
      payload.darkMode = rawTheme === 'dark';
    }
  } catch {
    // ignore
  }

  return payload;
}

/**
 * Apply incoming native Android preferences snapshot back into Web localStorage
 * without clobbering unrelated fields.
 */
export function applyUnifiedPrefsToWeb(nativePrefs: Partial<UnifiedNativePrefsPayload>): void {
  if (typeof window === 'undefined' || !nativePrefs) return;

  try {
    if (typeof nativePrefs.mushafSurah === 'number' && nativePrefs.mushafSurah >= 1 && nativePrefs.mushafSurah <= 114) {
      window.localStorage.setItem(UNIFIED_PREFS_KEY_MAP.mushafSurah.webKey, String(Math.floor(nativePrefs.mushafSurah)));
    }
  } catch {
    // ignore
  }

  try {
    if (typeof nativePrefs.mushafFontSp === 'number' && nativePrefs.mushafFontSp >= 16 && nativePrefs.mushafFontSp <= 32) {
      window.localStorage.setItem(UNIFIED_PREFS_KEY_MAP.mushafFontSp.webKey, String(Math.round(nativePrefs.mushafFontSp)));
    }
  } catch {
    // ignore
  }

  try {
    if (typeof nativePrefs.mushafNightMode === 'boolean') {
      const existingRaw = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.mushafNightMode.webKey);
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      existing.mushafThemeMode = nativePrefs.mushafNightMode ? 'night' : 'paper';
      window.localStorage.setItem(UNIFIED_PREFS_KEY_MAP.mushafNightMode.webKey, JSON.stringify(existing));
    }
  } catch {
    // ignore
  }

  try {
    if (
      typeof nativePrefs.tasbihCount === 'number' ||
      typeof nativePrefs.tasbihTotal === 'number' ||
      typeof nativePrefs.tasbihDhikrIdx === 'number' ||
      typeof nativePrefs.tasbihHeartMode === 'boolean'
    ) {
      const existingRaw = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.tasbihState.webKey);
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      if (typeof nativePrefs.tasbihCount === 'number') existing.count = Math.max(0, Math.floor(nativePrefs.tasbihCount));
      if (typeof nativePrefs.tasbihTotal === 'number') existing.total = Math.max(0, Math.floor(nativePrefs.tasbihTotal));
      if (typeof nativePrefs.tasbihDhikrIdx === 'number') existing.dhikrIdx = Math.max(0, Math.min(5, Math.floor(nativePrefs.tasbihDhikrIdx)));
      if (typeof nativePrefs.tasbihHeartMode === 'boolean') existing.mode = nativePrefs.tasbihHeartMode ? 'heart' : 'beads';
      window.localStorage.setItem(UNIFIED_PREFS_KEY_MAP.tasbihState.webKey, JSON.stringify(existing));
    }
  } catch {
    // ignore
  }

  try {
    if (typeof nativePrefs.tasbihBeadStyleIdx === 'number') {
      window.localStorage.setItem(
        UNIFIED_PREFS_KEY_MAP.tasbihBeadStyle.webKey,
        nativeIndexToBeadId(nativePrefs.tasbihBeadStyleIdx)
      );
    }
  } catch {
    // ignore
  }
}
