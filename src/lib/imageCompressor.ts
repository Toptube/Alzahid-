import { firebaseApp } from './firebase';

async function loadStorageApi() {
  const mod = await import('firebase/storage');
  return {
    storage: mod.getStorage(firebaseApp),
    ref: mod.ref,
    uploadBytes: mod.uploadBytes,
    getDownloadURL: mod.getDownloadURL,
    deleteObject: mod.deleteObject,
  };
}

export interface CompressedImageResult {
  blob: Blob;
  dataUrl: string;
  mimeType: string;
  originalKB: number;
  compressedKB: number;
  width: number;
  height: number;
  savingsPercent: number;
}

export interface CompressOptions {
  maxDimension: number;
  targetMaxKB: number;
  initialQuality?: number;
  minQuality?: number;
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Automatically resizes and compresses any uploaded image to the smallest practical KB
 * footprint (prefers WebP with JPEG fallback), iterating quality & scale until targetMaxKB is met.
 */
export async function compressImageFile(
  file: File,
  options: CompressOptions
): Promise<CompressedImageResult> {
  const originalKB = Math.max(1, Math.round(file.size / 1024));
  const img = await loadImageElement(file);

  let width = img.naturalWidth || img.width || 600;
  let height = img.naturalHeight || img.height || 600;

  // Initial resize to maxDimension
  if (width > options.maxDimension || height > options.maxDimension) {
    const ratio = Math.min(options.maxDimension / width, options.maxDimension / height);
    width = Math.max(48, Math.round(width * ratio));
    height = Math.max(48, Math.round(height * ratio));
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is not supported.');
  }

  // Detect WebP support
  canvas.width = 4;
  canvas.height = 4;
  const webpSupported = canvas.toDataURL('image/webp').startsWith('data:image/webp');
  const preferredMime = webpSupported ? 'image/webp' : 'image/jpeg';

  let quality = options.initialQuality ?? 0.78;
  const minQuality = options.minQuality ?? 0.34;
  let bestBlob: Blob | null = null;
  let currentW = width;
  let currentH = height;

  for (let attempt = 0; attempt < 8; attempt++) {
    canvas.width = currentW;
    canvas.height = currentH;
    ctx.clearRect(0, 0, currentW, currentH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, currentW, currentH);

    const blob = await canvasToBlob(canvas, preferredMime, quality);
    if (!blob) break;
    bestBlob = blob;

    const sizeKB = blob.size / 1024;
    if (sizeKB <= options.targetMaxKB) {
      break;
    }

    if (quality > minQuality) {
      quality = Math.max(minQuality, quality - 0.12);
    } else {
      // Scale down further if still over KB budget
      currentW = Math.max(64, Math.round(currentW * 0.8));
      currentH = Math.max(64, Math.round(currentH * 0.8));
    }
  }

  if (!bestBlob) {
    throw new Error('Image compression failed.');
  }

  const dataUrl = await blobToDataUrl(bestBlob);
  const compressedKB = Math.max(1, Math.round(bestBlob.size / 1024));
  const savingsPercent = Math.max(
    0,
    Math.min(99, Math.round(((file.size - bestBlob.size) / Math.max(1, file.size)) * 100))
  );

  return {
    blob: bestBlob,
    dataUrl,
    mimeType: bestBlob.type || preferredMime,
    originalKB,
    compressedKB,
    width: currentW,
    height: currentH,
    savingsPercent,
  };
}

/**
 * Compresses an avatar image down to <= 30 KB (max 256px) and attempts Firebase Storage upload.
 * Falls back cleanly to ultra-compact WebP inline URL if Storage rules/bucket are not yet activated.
 */
export async function compressAndUploadAvatar(
  file: File,
  uid: string
): Promise<{
  url: string;
  storageType: 'firebase_storage' | 'compressed_inline';
  stats: CompressedImageResult;
}> {
  const stats = await compressImageFile(file, {
    maxDimension: 256,
    targetMaxKB: 28,
    initialQuality: 0.76,
    minQuality: 0.35,
  });

  try {
    const { storage, ref, uploadBytes, getDownloadURL } = await loadStorageApi();
    const ext = stats.mimeType.includes('webp') ? 'webp' : 'jpg';
    const fileRef = ref(storage, `avatars/${uid}/avatar_${Date.now()}.${ext}`);
    await uploadBytes(fileRef, stats.blob, {
      contentType: stats.mimeType,
      cacheControl: 'public, max-age=31536000',
    });
    const url = await getDownloadURL(fileRef);
    return { url, storageType: 'firebase_storage', stats };
  } catch {
    // Graceful ultra-light fallback (< 45 KB data URL, well within Firestore limits)
    return {
      url: stats.dataUrl,
      storageType: 'compressed_inline',
      stats,
    };
  }
}

/**
 * Compresses a CMS media image down to <= 105 KB (max 1200px) and attempts Firebase Storage upload.
 * Falls back cleanly to compressed inline WebP so CMS media library works immediately with minimal bandwidth.
 */
export async function compressAndUploadCmsMedia(
  file: File,
  folder = 'cms_media'
): Promise<{
  url: string;
  storageType: 'firebase_storage' | 'compressed_inline';
  stats: CompressedImageResult;
}> {
  const stats = await compressImageFile(file, {
    maxDimension: 1440,
    targetMaxKB: 85,
    initialQuality: 0.8,
    minQuality: 0.44,
  });

  try {
    const { storage, ref, uploadBytes, getDownloadURL } = await loadStorageApi();
    const ext = stats.mimeType.includes('webp') ? 'webp' : 'jpg';
    const safeName = file.name.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 40);
    const fileRef = ref(storage, `${folder}/${Date.now()}_${safeName}.${ext}`);
    await uploadBytes(fileRef, stats.blob, {
      contentType: stats.mimeType,
      cacheControl: 'public, max-age=31536000',
    });
    const url = await getDownloadURL(fileRef);
    return { url, storageType: 'firebase_storage', stats };
  } catch {
    return {
      url: stats.dataUrl,
      storageType: 'compressed_inline',
      stats,
    };
  }
}

/**
 * Best-effort cleanup of a replaced or deleted Firebase Storage asset so old images never linger.
 */
export async function deleteFirebaseStorageUrlIfPossible(url?: string): Promise<void> {
  if (!url || !url.startsWith('https://firebasestorage.googleapis.com/')) return;
  try {
    const { storage, ref, deleteObject } = await loadStorageApi();
    const fileRef = ref(storage, url);
    await deleteObject(fileRef);
  } catch {
    // Ignore if already deleted or storage rules do not permit deletion
  }
}
