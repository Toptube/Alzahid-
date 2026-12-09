/**
 * Al-Zahid Unified Custom Audio Playlist Service («قائمتي الصوتية المفضّلة»)
 * --------------------------------------------------------------------------
 * Allows users to star and collect their favorite Rare Concerts, Ramadan Ibtihalat,
 * Sheikh Muhammad Jibril Duas, and Khatm al-Quran Duas into one personal continuous
 * playlist — playable in background and directly inside Car / Driving Mode!
 */

export const AUDIO_PLAYLIST_STORAGE_KEY = 'zahed_audio_playlist_v1';

export type PlaylistTrackKind = 'rare_concert' | 'ibtihal' | 'dua';

export interface CustomPlaylistItem {
  id: string;
  kind: PlaylistTrackKind;
  titleAr: string;
  titleEn: string;
  artistAr: string;
  artistEn: string;
  url: string;
  duration: string;
  addedAt: number;
}

export function loadAudioPlaylist(): CustomPlaylistItem[] {
  try {
    const raw = localStorage.getItem(AUDIO_PLAYLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CustomPlaylistItem =>
        Boolean(item && typeof item.id === 'string' && typeof item.url === 'string')
    );
  } catch {
    return [];
  }
}

export function saveAudioPlaylist(items: CustomPlaylistItem[]): void {
  try {
    localStorage.setItem(AUDIO_PLAYLIST_STORAGE_KEY, JSON.stringify(items));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:playlist-updated'));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function isInAudioPlaylist(trackId: string): boolean {
  return loadAudioPlaylist().some((t) => t.id === trackId);
}

export function toggleAudioPlaylistItem(
  item: Omit<CustomPlaylistItem, 'addedAt'>
): { items: CustomPlaylistItem[]; added: boolean } {
  const existing = loadAudioPlaylist();
  const exists = existing.some((t) => t.id === item.id);
  const next = exists
    ? existing.filter((t) => t.id !== item.id)
    : [{ ...item, addedAt: Date.now() }, ...existing];
  saveAudioPlaylist(next);
  return { items: next, added: !exists };
}

export function removeAudioPlaylistItem(trackId: string): CustomPlaylistItem[] {
  const next = loadAudioPlaylist().filter((t) => t.id !== trackId);
  saveAudioPlaylist(next);
  return next;
}

export function moveAudioPlaylistItem(trackId: string, direction: -1 | 1): CustomPlaylistItem[] {
  const list = [...loadAudioPlaylist()];
  const idx = list.findIndex((t) => t.id === trackId);
  if (idx < 0) return list;
  const target = idx + direction;
  if (target < 0 || target >= list.length) return list;
  const [moved] = list.splice(idx, 1);
  list.splice(target, 0, moved);
  saveAudioPlaylist(list);
  return list;
}
