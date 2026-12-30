/**
 * Unified Web ↔ Android Preferences & Bead Materials Contract
 * -------------------------------------------------------------------
 * Single canonical source of truth shared between:
 *  - Web FloatingQuickDock / Mini Tasbih / Mini Mushaf / AppContext (localStorage)
 *  - Android Native Overlay & ZahedNativePlugin (SharedPreferences: `zahed_native_prefs`)
 *
 * Includes debounced bidirectional sync (`scheduleUnifiedPrefsNativeSync` &
 * `hydrateUnifiedPrefsFromNative`) that dynamically loads the native bridge ONLY on Android APK.
 */

import { isNativeAndroidApk, loadNativeAndroidBridge } from './nativeAndroidRuntime';
import {
  getActiveIstighfarFormulaIndex,
  getActiveSalawatFormulaIndex,
  getFlagshipChallenge,
  mergeCustomTasbihsFromNativeJson,
  mergeNativeChallengeCounts,
  saveActiveIstighfarFormulaByIndex,
  saveActiveSalawatFormulaByIndex,
  serializeCustomTasbihsForNative,
} from './dhikrChallengeEngine';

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
    const idx =
      ((Math.floor(raw) % UNIFIED_BEAD_MATERIALS.length) + UNIFIED_BEAD_MATERIALS.length) %
      UNIFIED_BEAD_MATERIALS.length;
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
  const safe =
    ((Math.floor(idx) % UNIFIED_BEAD_MATERIALS.length) + UNIFIED_BEAD_MATERIALS.length) %
    UNIFIED_BEAD_MATERIALS.length;
  return UNIFIED_BEAD_MATERIALS[safe].id;
}

export const TASBIH_PHRASES_COUNT = 6;
export const DEFAULT_TASBIH_ENABLED_MASK = (1 << TASBIH_PHRASES_COUNT) - 1; // 63 (all 6 enabled)
export const DEFAULT_TASBIH_TARGETS_MASK = 0; // 0 = all 33 (bit=1 => 100)

export function normalizeTasbihEnabledMask(raw: unknown): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return DEFAULT_TASBIH_ENABLED_MASK;
  const masked = Math.floor(raw) & DEFAULT_TASBIH_ENABLED_MASK;
  return masked === 0 ? DEFAULT_TASBIH_ENABLED_MASK : masked;
}

export function normalizeTasbihTargetsMask(raw: unknown): number {
  if (typeof raw !== 'number' || !Number.isFinite(raw)) return DEFAULT_TASBIH_TARGETS_MASK;
  return Math.floor(raw) & DEFAULT_TASBIH_ENABLED_MASK;
}

export function getTasbihTargetForIndex(targetsMask: number, idx: number): 33 | 100 {
  const safeIdx = ((idx % TASBIH_PHRASES_COUNT) + TASBIH_PHRASES_COUNT) % TASBIH_PHRASES_COUNT;
  return (targetsMask & (1 << safeIdx)) !== 0 ? 100 : 33;
}

export function getNextEnabledTasbihIdx(
  enabledMask: number,
  currentIdx: number,
  step: 1 | -1
): number {
  const mask = normalizeTasbihEnabledMask(enabledMask);
  const base = ((currentIdx % TASBIH_PHRASES_COUNT) + TASBIH_PHRASES_COUNT) % TASBIH_PHRASES_COUNT;
  for (let offset = 1; offset <= TASBIH_PHRASES_COUNT; offset++) {
    const cand = (base + step * offset + TASBIH_PHRASES_COUNT * 2) % TASBIH_PHRASES_COUNT;
    if ((mask & (1 << cand)) !== 0) return cand;
  }
  return base;
}

/**
 * Canonical mapping between Web localStorage keys and Android SharedPreferences (`zahed_native_prefs`).
 */
export const UNIFIED_PREFS_KEY_MAP = {
  mushafSurah: {
    webKey: 'zahed_orb_selected_surah_v1',
    androidKey: 'native_mushaf_surah',
  },
  mushafReciterId: {
    webKey: 'zahed_orb_selected_reciter_v1',
    androidKey: 'native_mushaf_reciter_id',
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
  orbVisibilityMode: {
    webKey: 'zahed_orb_prefs_v1',
    webField: 'visibilityMode',
    androidKey: 'native_orb_visibility_mode',
  },
  radioStationId: {
    webKey: 'zahed_last_radio_station_v1',
    androidKey: 'native_radio_station_id',
  },
  tasbihState: {
    webKey: 'zahed_mini_tasbih_v1',
    androidKeys: {
      count: 'native_tasbih_count',
      total: 'native_tasbih_total',
      dhikrIdx: 'native_tasbih_dhikr_idx',
      heartMode: 'native_tasbih_heart_mode',
      enabledMask: 'native_tasbih_enabled_mask',
      targetsMask: 'native_tasbih_targets_mask',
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
    webKey: 'zahed_theme_v3',
    androidKey: 'native_theme_dark',
  },
} as const;

export interface UnifiedNativePrefsPayload {
  mushafSurah?: number;
  mushafReciterId?: string;
  mushafFontSp?: number;
  mushafNightMode?: boolean;
  radioStationId?: string;
  tasbihCount?: number;
  tasbihTotal?: number;
  tasbihDhikrIdx?: number;
  tasbihHeartMode?: boolean;
  tasbihBeadStyleIdx?: number;
  tasbihEnabledMask?: number;
  tasbihTargetsMask?: number;
  tasbihSalawatIdx?: number;
  tasbihIstighfarIdx?: number;
  tasbihCustomJson?: string;
  salawatChallengeCount?: number;
  salawatChallengeTarget?: number;
  istighfarChallengeCount?: number;
  istighfarChallengeTarget?: number;
  jewelOnLeft?: boolean;
  jewelYRatio?: number;
  orbVisibilityMode?: 'always' | 'in_app_only' | 'background_only';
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
    const rawReciter = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.mushafReciterId.webKey);
    if (rawReciter && rawReciter.trim()) {
      payload.mushafReciterId = rawReciter.trim().slice(0, 64);
    }
  } catch {
    // ignore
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
      if (
        parsed &&
        (parsed.visibilityMode === 'always' ||
          parsed.visibilityMode === 'in_app_only' ||
          parsed.visibilityMode === 'background_only')
      ) {
        payload.orbVisibilityMode = parsed.visibilityMode;
      } else {
        payload.orbVisibilityMode = 'background_only';
      }
    } else {
      payload.orbVisibilityMode = 'background_only';
    }
  } catch {
    // ignore
  }

  try {
    const rawStation = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.radioStationId.webKey);
    if (rawStation && rawStation.trim()) {
      payload.radioStationId = rawStation.trim().slice(0, 80);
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
          payload.tasbihDhikrIdx = Math.max(0, Math.min(25, Math.floor(parsed.dhikrIdx)));
        }
        if (typeof parsed.mode === 'string') {
          payload.tasbihHeartMode = parsed.mode === 'heart';
        }
        if (typeof parsed.enabledMask === 'number' && Number.isFinite(parsed.enabledMask)) {
          payload.tasbihEnabledMask = normalizeTasbihEnabledMask(parsed.enabledMask);
        }
        if (typeof parsed.targetsMask === 'number' && Number.isFinite(parsed.targetsMask)) {
          payload.tasbihTargetsMask = normalizeTasbihTargetsMask(parsed.targetsMask);
        }
      }
    }
  } catch {
    // ignore
  }

  try {
    payload.tasbihSalawatIdx = getActiveSalawatFormulaIndex();
    payload.tasbihIstighfarIdx = getActiveIstighfarFormulaIndex();
    payload.tasbihCustomJson = serializeCustomTasbihsForNative();
    const salCh = getFlagshipChallenge('million-salawat');
    const istCh = getFlagshipChallenge('million-istighfar');
    payload.salawatChallengeCount = salCh.count;
    payload.salawatChallengeTarget = salCh.target;
    payload.istighfarChallengeCount = istCh.count;
    payload.istighfarChallengeTarget = istCh.target;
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
      if (parsed && (parsed.side === 'left' || parsed.side === 'right')) {
        payload.jewelOnLeft = parsed.side === 'left';
        if (typeof parsed.yRatio === 'number' && Number.isFinite(parsed.yRatio)) {
          payload.jewelYRatio = Math.max(0.08, Math.min(0.88, parsed.yRatio));
        }
      } else if (
        parsed &&
        typeof parsed.x === 'number' &&
        typeof parsed.y === 'number' &&
        window.innerWidth > 0 &&
        window.innerHeight > 0
      ) {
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
    if (
      typeof nativePrefs.mushafSurah === 'number' &&
      nativePrefs.mushafSurah >= 1 &&
      nativePrefs.mushafSurah <= 114
    ) {
      window.localStorage.setItem(
        UNIFIED_PREFS_KEY_MAP.mushafSurah.webKey,
        String(Math.floor(nativePrefs.mushafSurah))
      );
    }
  } catch {
    // ignore
  }

  try {
    if (typeof nativePrefs.mushafReciterId === 'string' && nativePrefs.mushafReciterId.trim()) {
      window.localStorage.setItem(
        UNIFIED_PREFS_KEY_MAP.mushafReciterId.webKey,
        nativePrefs.mushafReciterId.trim().slice(0, 64)
      );
    }
  } catch {
    // ignore
  }

  try {
    if (
      typeof nativePrefs.mushafFontSp === 'number' &&
      nativePrefs.mushafFontSp >= 16 &&
      nativePrefs.mushafFontSp <= 32
    ) {
      window.localStorage.setItem(
        UNIFIED_PREFS_KEY_MAP.mushafFontSp.webKey,
        String(Math.round(nativePrefs.mushafFontSp))
      );
    }
  } catch {
    // ignore
  }

  try {
    if (
      typeof nativePrefs.mushafNightMode === 'boolean' ||
      nativePrefs.orbVisibilityMode === 'always' ||
      nativePrefs.orbVisibilityMode === 'in_app_only' ||
      nativePrefs.orbVisibilityMode === 'background_only'
    ) {
      const existingRaw = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.mushafNightMode.webKey);
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      if (typeof nativePrefs.mushafNightMode === 'boolean') {
        existing.mushafThemeMode = nativePrefs.mushafNightMode ? 'night' : 'day';
      }
      if (
        nativePrefs.orbVisibilityMode === 'always' ||
        nativePrefs.orbVisibilityMode === 'in_app_only' ||
        nativePrefs.orbVisibilityMode === 'background_only'
      ) {
        existing.visibilityMode = nativePrefs.orbVisibilityMode;
      }
      window.localStorage.setItem(
        UNIFIED_PREFS_KEY_MAP.mushafNightMode.webKey,
        JSON.stringify(existing)
      );
    }
  } catch {
    // ignore
  }

  try {
    if (typeof nativePrefs.radioStationId === 'string' && nativePrefs.radioStationId.trim()) {
      window.localStorage.setItem(
        UNIFIED_PREFS_KEY_MAP.radioStationId.webKey,
        nativePrefs.radioStationId.trim().slice(0, 80)
      );
    }
  } catch {
    // ignore
  }

  try {
    if (
      typeof nativePrefs.tasbihCount === 'number' ||
      typeof nativePrefs.tasbihTotal === 'number' ||
      typeof nativePrefs.tasbihDhikrIdx === 'number' ||
      typeof nativePrefs.tasbihHeartMode === 'boolean' ||
      typeof nativePrefs.tasbihEnabledMask === 'number' ||
      typeof nativePrefs.tasbihTargetsMask === 'number'
    ) {
      const existingRaw = window.localStorage.getItem(UNIFIED_PREFS_KEY_MAP.tasbihState.webKey);
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      if (typeof nativePrefs.tasbihCount === 'number')
        existing.count = Math.max(0, Math.floor(nativePrefs.tasbihCount));
      if (typeof nativePrefs.tasbihTotal === 'number')
        existing.total = Math.max(0, Math.floor(nativePrefs.tasbihTotal));
      if (typeof nativePrefs.tasbihDhikrIdx === 'number')
        existing.dhikrIdx = Math.max(0, Math.min(25, Math.floor(nativePrefs.tasbihDhikrIdx)));
      if (typeof nativePrefs.tasbihHeartMode === 'boolean')
        existing.mode = nativePrefs.tasbihHeartMode ? 'heart' : 'beads';
      if (typeof nativePrefs.tasbihEnabledMask === 'number')
        existing.enabledMask = normalizeTasbihEnabledMask(nativePrefs.tasbihEnabledMask);
      if (typeof nativePrefs.tasbihTargetsMask === 'number')
        existing.targetsMask = normalizeTasbihTargetsMask(nativePrefs.tasbihTargetsMask);
      window.localStorage.setItem(
        UNIFIED_PREFS_KEY_MAP.tasbihState.webKey,
        JSON.stringify(existing)
      );
    }
  } catch {
    // ignore
  }

  try {
    if (typeof nativePrefs.tasbihSalawatIdx === 'number') {
      saveActiveSalawatFormulaByIndex(nativePrefs.tasbihSalawatIdx);
    }
    if (typeof nativePrefs.tasbihIstighfarIdx === 'number') {
      saveActiveIstighfarFormulaByIndex(nativePrefs.tasbihIstighfarIdx);
    }
    if (typeof nativePrefs.tasbihCustomJson === 'string' && nativePrefs.tasbihCustomJson.trim()) {
      mergeCustomTasbihsFromNativeJson(nativePrefs.tasbihCustomJson);
    }
    if (
      typeof nativePrefs.salawatChallengeCount === 'number' ||
      typeof nativePrefs.istighfarChallengeCount === 'number'
    ) {
      mergeNativeChallengeCounts({
        salawatChallengeCount: nativePrefs.salawatChallengeCount,
        salawatChallengeTarget: nativePrefs.salawatChallengeTarget,
        istighfarChallengeCount: nativePrefs.istighfarChallengeCount,
        istighfarChallengeTarget: nativePrefs.istighfarChallengeTarget,
      });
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

  try {
    if (typeof nativePrefs.darkMode === 'boolean') {
      window.localStorage.setItem(
        UNIFIED_PREFS_KEY_MAP.theme.webKey,
        nativePrefs.darkMode ? 'dark' : 'light'
      );
    }
  } catch {
    // ignore
  }
}

let syncDebounceTimer: number | null = null;
let pendingPartialPrefs: Partial<UnifiedNativePrefsPayload> = {};
let lastSyncedSignature = '';

/**
 * Debounced Web → Android preferences sync.
 * Merges any changed fields with the full Web snapshot and calls `syncAllUnifiedPrefsToNative`
 * ONLY when running inside the Native Android APK (0 KB cost on Web).
 */
export function scheduleUnifiedPrefsNativeSync(
  partial?: Partial<UnifiedNativePrefsPayload>,
  debounceMs = 350
): void {
  if (typeof window === 'undefined' || !isNativeAndroidApk()) return;
  if (partial) {
    pendingPartialPrefs = { ...pendingPartialPrefs, ...partial };
  }
  if (syncDebounceTimer !== null) {
    window.clearTimeout(syncDebounceTimer);
  }
  syncDebounceTimer = window.setTimeout(() => {
    syncDebounceTimer = null;
    const merged: UnifiedNativePrefsPayload = {
      ...readUnifiedPrefsFromWeb(),
      ...pendingPartialPrefs,
    };
    pendingPartialPrefs = {};
    const sig = JSON.stringify(merged);
    if (sig === lastSyncedSignature) return;
    lastSyncedSignature = sig;
    void loadNativeAndroidBridge().then((bridge) => {
      if (!bridge) return;
      void bridge.syncAllUnifiedPrefsToNative(merged);
    });
  }, Math.max(100, debounceMs));
}

/**
 * Hydrates Web localStorage from Android SharedPreferences on app launch / resume,
 * then pushes any newer Web-only keys back (debounced).
 */
export async function hydrateUnifiedPrefsFromNative(): Promise<Partial<UnifiedNativePrefsPayload> | null> {
  if (typeof window === 'undefined' || !isNativeAndroidApk()) return null;
  const bridge = await loadNativeAndroidBridge();
  if (!bridge) return null;
  const nativePrefs = await bridge.readAllUnifiedPrefsFromNative();
  if (nativePrefs && Object.keys(nativePrefs).length > 0) {
    applyUnifiedPrefsToWeb(nativePrefs);
    window.dispatchEvent(
      new CustomEvent('zahed:unified-prefs-hydrated', { detail: nativePrefs })
    );
  }
  scheduleUnifiedPrefsNativeSync(undefined, 400);
  return nativePrefs;
}
