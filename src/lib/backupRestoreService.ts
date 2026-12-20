/**
 * Al-Zahid Single-File Offline Backup & Restore Service
 * -----------------------------------------------------
 * Exports and restores all allowlisted personal worship progress & preferences
 * (Quran Khatmah, bookmarks, Adhkar, Tasbih, Fasting & Ramadan, Hajj & Umrah,
 * 99 Names, Tazkiyah tracks, Buds stars, Community scores, Studio designs,
 * and display/language preferences) in a single validated JSON file.
 */

export const BACKUP_SCHEMA_VERSION = 1;
export const BACKUP_APP_ID = 'al-zahid';

export const BACKUP_ALLOWED_KEYS = [
  // Quran & Hadith
  'zahed_khatmah_plan_v1',
  'zahed_quran_bookmarks_v1',
  'zahed_quran_last_position_v1',
  'zahed_mushaf_prefs_v1',
  'zahed_reader_paper_tone_v1',
  'zahed_quran_script_v1',
  'zahed_hifz_progress_v1',
  'zahed_hadith_bookmarks_v1',
  'zahed_hadith_last_pos_v1',
  // Adhkar, Tasbih, Tasks, Prayer, Hijri & Fasting
  'zahed_adhkar_daily_v2',
  'zahed_tasbih_daily_v2',
  'zahed_daily_tasks_v1',
  'zahed_fasting_tracker_v1',
  'zahed_weekly_activity_v1',
  'zahed_hijri_notifs_v1',
  'zahed_prayer_city_v1',
  'zahed_prayer_location_v2',
  'zahed_worship_prefs_v1',
  'zahed_speech_speed_v1',
  // Encyclopedias & Tracks
  'zahed_fiqh_sunnah_progress_v1',
  'zahed_fiqh_sunnah_read_v1',
  'zahed_fiqh_sunnah_bookmarks_v1',
  'zahed_fiqh_quiz_stats_v1',
  'zahed_manasik_progress_v1',
  'zahed_asma_favorites_v1',
  'zahed_tazkiyah_tracks_progress_v1',
  'zahed_buds_stars_v1',
  'zahed_kids_arcade_v1',
  'zahed_kids_watched_videos_v1',
  'zahed_community_progress_v1',
  'zahed_family_circles_v1',
  'zahed_studio_saved_designs_v1',
  // Personal Library & Display
  'zahed_five_habits_v1',
  'zahed_tadabbur_journal_v1',
  'zahed_local_bookmarks',
  'zahed_local_reminders',
  'zahed_locale_v1',
  'zahed_lang',
  'zahed_theme_v3',
  'zahed_reading_scale',
  'zahed_auto_cache_audio_v1',
  'zahed_audio_playlist_v1',
  'zahed_family_tree_v1',
  'zahed_child_mode_v1',
  'zahed_rafiqi_pos_v1',
] as const;

const ALLOWED_KEY_SET = new Set<string>(BACKUP_ALLOWED_KEYS);

export interface OfflineBackupPayload {
  app: typeof BACKUP_APP_ID;
  schemaVersion: number;
  exportedAt: string;
  itemCount: number;
  data: Record<string, string>;
}

export interface BackupValidationResult {
  ok: boolean;
  payload?: OfflineBackupPayload;
  errorCode?: 'invalid_json' | 'invalid_format' | 'empty_backup';
}

export function countLocalBackupableItems(): number {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return 0;
  let count = 0;
  for (const key of BACKUP_ALLOWED_KEYS) {
    try {
      const val = localStorage.getItem(key);
      if (val !== null && val.length > 0) count += 1;
    } catch {
      // ignore
    }
  }
  return count;
}

export function buildOfflineBackupPayload(): OfflineBackupPayload {
  const data: Record<string, string> = {};
  if (typeof localStorage !== 'undefined') {
    for (const key of BACKUP_ALLOWED_KEYS) {
      try {
        const raw = localStorage.getItem(key);
        if (raw !== null && raw.length > 0) {
          data[key] = raw;
        }
      } catch {
        // ignore
      }
    }
  }
  const itemCount = Object.keys(data).length;
  return {
    app: BACKUP_APP_ID,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    itemCount,
    data,
  };
}

export function downloadOfflineBackupFile(): { filename: string; itemCount: number } {
  const payload = buildOfflineBackupPayload();
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `al-zahid-backup-${dateStamp}.json`;
  const jsonText = JSON.stringify(payload, null, 2);

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return { filename, itemCount: payload.itemCount };
}

export function parseAndValidateBackupJson(rawText: string): BackupValidationResult {
  if (!rawText || rawText.length > 5_000_000) {
    return { ok: false, errorCode: 'invalid_format' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, errorCode: 'invalid_json' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, errorCode: 'invalid_format' };
  }

  const obj = parsed as Record<string, unknown>;
  if (
    obj.app !== BACKUP_APP_ID ||
    typeof obj.schemaVersion !== 'number' ||
    obj.schemaVersion > BACKUP_SCHEMA_VERSION ||
    !obj.data ||
    typeof obj.data !== 'object' ||
    Array.isArray(obj.data)
  ) {
    return { ok: false, errorCode: 'invalid_format' };
  }

  const rawData = obj.data as Record<string, unknown>;
  const safeData: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawData)) {
    if (ALLOWED_KEY_SET.has(k) && typeof v === 'string' && v.length <= 500_000) {
      safeData[k] = v;
    }
  }

  const validKeysCount = Object.keys(safeData).length;
  if (validKeysCount === 0) {
    return { ok: false, errorCode: 'empty_backup' };
  }

  return {
    ok: true,
    payload: {
      app: BACKUP_APP_ID,
      schemaVersion: obj.schemaVersion,
      exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
      itemCount: validKeysCount,
      data: safeData,
    },
  };
}

export function applyOfflineBackupPayload(payload: OfflineBackupPayload): number {
  if (typeof localStorage === 'undefined') return 0;
  let restored = 0;
  for (const [k, v] of Object.entries(payload.data)) {
    if (!ALLOWED_KEY_SET.has(k) || typeof v !== 'string') continue;
    try {
      localStorage.setItem(k, v);
      restored += 1;
    } catch {
      // ignore quota edge cases
    }
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('zahed:backup-restored', { detail: { restored } }));
    window.dispatchEvent(new CustomEvent('zahed:worship-prefs-changed'));
    window.dispatchEvent(new CustomEvent('zahed:fasting-changed'));
    window.dispatchEvent(new CustomEvent('zahed:tasks-changed'));
    window.dispatchEvent(new CustomEvent('zahed:prayer-location-changed'));
  }

  return restored;
}
