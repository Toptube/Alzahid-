import { spawnSync } from 'child_process';

let checked = false;
let ffmpegAvailable = false;

export function checkFfmpegAvailability(): boolean {
  if (checked) return ffmpegAvailable;
  checked = true;
  try {
    const res = spawnSync('ffmpeg', ['-version'], {
      timeout: 3000,
      stdio: 'ignore',
    });
    ffmpegAvailable = res.status === 0 && !res.error;
  } catch {
    ffmpegAvailable = false;
  }
  if (!ffmpegAvailable) {
    console.warn(
      '[Al-Zahid] ffmpeg binary not found in PATH — live stream transcription and server-side audio decoding will return graceful 503 fallbacks.'
    );
  }
  return ffmpegAvailable;
}

export function isFfmpegAvailable(): boolean {
  return checked ? ffmpegAvailable : checkFfmpegAvailability();
}
