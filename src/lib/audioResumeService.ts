/**
 * Persistent Audio Listening Resume Service (localStorage)
 * Remembers the exact timestamp where the listener paused across lectures & audio series,
 * and clears completed tracks (>= 96%) so replaying starts cleanly from 0:00.
 */

const STORAGE_KEY = 'zahed_audio_resume_v1';
const MAX_ENTRIES = 300;

export interface AudioResumeCheckpoint {
  id: string;
  currentTime: number;
  duration: number;
  updatedAt: number;
}

type ResumeStore = Record<string, AudioResumeCheckpoint>;

function readStore(): ResumeStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as ResumeStore;
  } catch {
    return {};
  }
}

function writeStore(store: ResumeStore): void {
  if (typeof window === 'undefined') return;
  try {
    const entries = Object.values(store);
    if (entries.length > MAX_ENTRIES) {
      entries.sort((a, b) => b.updatedAt - a.updatedAt);
      const trimmed: ResumeStore = {};
      for (const item of entries.slice(0, MAX_ENTRIES)) {
        trimmed[item.id] = item;
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    }
  } catch {
    // ignore quota errors
  }
}

export function getAudioResumeCheckpoint(id: string): AudioResumeCheckpoint | null {
  const store = readStore();
  const hit = store[id];
  if (!hit || !Number.isFinite(hit.currentTime) || hit.currentTime < 5) {
    return null;
  }
  return hit;
}

export function getAllAudioResumeCheckpoints(): ResumeStore {
  return readStore();
}

export function saveAudioResumeCheckpoint(
  id: string,
  currentTime: number,
  duration: number
): void {
  if (!id || !Number.isFinite(currentTime) || currentTime < 3) return;
  const store = readStore();
  // If track is basically finished (>= 96% or within last 8 seconds), clear checkpoint
  if (
    Number.isFinite(duration) &&
    duration > 20 &&
    (currentTime / duration >= 0.96 || duration - currentTime <= 8)
  ) {
    if (store[id]) {
      delete store[id];
      writeStore(store);
    }
    return;
  }
  store[id] = {
    id,
    currentTime: Math.floor(currentTime),
    duration: Number.isFinite(duration) && duration > 0 ? Math.floor(duration) : 0,
    updatedAt: Date.now(),
  };
  writeStore(store);
}

export function clearAudioResumeCheckpoint(id: string): void {
  const store = readStore();
  if (store[id]) {
    delete store[id];
    writeStore(store);
  }
}
