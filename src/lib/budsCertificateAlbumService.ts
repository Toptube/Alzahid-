/**
 * Saved Hero Certificates & Medals Album (ألبوم شهادات وأوسمة البطل)
 * -----------------------------------------------------------------
 * Archives lightweight JPEG snapshots of Hero Certificates per child in localStorage
 * so children and parents can browse, download, share, or print them anytime!
 */

import { scopedBudsKey } from './budsProfileService';

export interface SavedHeroCertificate {
  id: string;
  childName: string;
  storyTitle: string;
  parentSignature?: string;
  starsCount: number;
  createdAt: number;
  imageDataUrl: string;
  aspect: '16:9' | '9:16';
}

const ALBUM_BASE_KEY = 'zahed_buds_cert_album_v1';
const MAX_ALBUM_ITEMS = 12;
export const BUDS_CERT_ALBUM_EVENT = 'zahed:buds-cert-album-updated';

export function loadHeroCertificateAlbum(childId?: string | null): SavedHeroCertificate[] {
  try {
    const key = scopedBudsKey(ALBUM_BASE_KEY, childId);
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedHeroCertificate =>
        Boolean(item && typeof item.id === 'string' && typeof item.imageDataUrl === 'string')
    );
  } catch {
    return [];
  }
}

function saveHeroCertificateAlbum(list: SavedHeroCertificate[], childId?: string | null): void {
  const key = scopedBudsKey(ALBUM_BASE_KEY, childId);
  let trimmed = list.slice(0, MAX_ALBUM_ITEMS);
  while (trimmed.length > 0) {
    try {
      localStorage.setItem(key, JSON.stringify(trimmed));
      break;
    } catch {
      // Storage quota tight — evict oldest snapshot cleanly
      trimmed = trimmed.slice(0, -1);
    }
  }
  if (trimmed.length === 0) {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(BUDS_CERT_ALBUM_EVENT));
  }
}

/** Compresses a canvas into a crisp lightweight JPEG thumbnail (~45-85 KB) for the album */
export function compressCertificateCanvas(sourceCanvas: HTMLCanvasElement): string {
  const maxDim = 960;
  const ratio = Math.min(1, maxDim / Math.max(sourceCanvas.width, sourceCanvas.height));
  const w = Math.max(320, Math.round(sourceCanvas.width * ratio));
  const h = Math.max(320, Math.round(sourceCanvas.height * ratio));
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d');
  if (!ctx) return sourceCanvas.toDataURL('image/jpeg', 0.72);
  ctx.drawImage(sourceCanvas, 0, 0, w, h);
  return out.toDataURL('image/jpeg', 0.76);
}

export function addHeroCertificateToAlbum(
  entry: Omit<SavedHeroCertificate, 'id' | 'createdAt'>,
  childId?: string | null
): SavedHeroCertificate {
  const current = loadHeroCertificateAlbum(childId);
  const record: SavedHeroCertificate = {
    ...entry,
    id: `cert_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: Date.now(),
  };
  // Deduplicate rapid repeated clicks on the exact same story & child within 2 minutes
  const filtered = current.filter(
    (c) =>
      !(
        c.storyTitle === record.storyTitle &&
        c.childName === record.childName &&
        Math.abs(record.createdAt - c.createdAt) < 120_000
      )
  );
  saveHeroCertificateAlbum([record, ...filtered], childId);
  return record;
}

export function deleteHeroCertificateFromAlbum(certId: string, childId?: string | null): void {
  const current = loadHeroCertificateAlbum(childId);
  saveHeroCertificateAlbum(
    current.filter((c) => c.id !== certId),
    childId
  );
}
