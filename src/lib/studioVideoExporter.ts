import { STUDIO_FORMATS, STUDIO_THEMES, type StudioCardConfig } from '../data/studioPresets';
import { renderStudioCardToCanvas } from './studioCardRenderer';

export interface StudioVideoExportOptions {
  config: StudioCardConfig;
  customBgImage?: HTMLImageElement | null;
  audioUrl: string;
  fallbackAudioUrl?: string;
  /** Optional clip cap in seconds (e.g., 30s for WhatsApp Status / Reels or full duration up to 180s) */
  maxDurationSec?: number;
  onProgress?: (percent: number, stage: 'fetching' | 'recording' | 'finalizing') => void;
  signal?: AbortSignal;
}

export interface StudioVideoExportResult {
  blob: Blob;
  ext: string;
  mimeType: string;
  durationSec: number;
}

export function isStudioVideoExportSupported(): boolean {
  try {
    if (typeof window === 'undefined' || typeof document === 'undefined') return false;
    if (typeof MediaRecorder === 'undefined') return false;
    const c = document.createElement('canvas');
    return typeof c.captureStream === 'function';
  } catch {
    return false;
  }
}

function pickBestStudioVideoMime(): { mimeType: string; ext: string } {
  const candidates = [
    { mimeType: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
    { mimeType: 'video/mp4', ext: 'mp4' },
    { mimeType: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mimeType: 'video/webm;codecs=vp8,opus', ext: 'webm' },
    { mimeType: 'video/webm', ext: 'webm' },
  ];
  if (typeof MediaRecorder !== 'undefined' && typeof MediaRecorder.isTypeSupported === 'function') {
    for (const c of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(c.mimeType)) return c;
      } catch {
        // ignore unsupported probe
      }
    }
  }
  return { mimeType: '', ext: 'webm' };
}

async function fetchAudioBufferWithFallback(
  audioUrl: string,
  fallbackAudioUrl?: string,
  signal?: AbortSignal
): Promise<ArrayBuffer> {
  const candidates = [
    `/api/stream-proxy?url=${encodeURIComponent(audioUrl)}`,
    audioUrl,
    ...(fallbackAudioUrl
      ? [`/api/stream-proxy?url=${encodeURIComponent(fallbackAudioUrl)}`, fallbackAudioUrl]
      : []),
  ];

  let lastErr: unknown = null;
  for (const url of candidates) {
    if (signal?.aborted) throw new Error('aborted');
    try {
      const res = await fetch(url, { signal });
      if (!res.ok) continue;
      const buf = await res.arrayBuffer();
      if (buf.byteLength > 2048) return buf;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('audio_fetch_failed');
}

/**
 * Exports the user's current Al-Zahid Studio card design as an HD video
 * muxed with authentic audio (e.g., Sheikh Al-Shaarawi's real voice) and a
 * live responsive golden audio waveform visualizer along the bottom edge.
 */
export async function exportStudioCardVideo(
  opts: StudioVideoExportOptions
): Promise<StudioVideoExportResult> {
  const { config, customBgImage, audioUrl, fallbackAudioUrl, onProgress, signal } = opts;
  if (!isStudioVideoExportSupported()) {
    throw new Error('video_unsupported');
  }

  onProgress?.(5, 'fetching');
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  // 1. Fetch & decode authentic audio into WebAudio
  const rawBytes = await fetchAudioBufferWithFallback(audioUrl, fallbackAudioUrl, signal);
  if (signal?.aborted) throw new Error('aborted');

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) throw new Error('audio_ctx_unsupported');

  const audioCtx = new AudioCtx();
  let decoded: AudioBuffer;
  try {
    decoded = await audioCtx.decodeAudioData(rawBytes.slice(0));
  } catch (err) {
    await audioCtx.close().catch(() => {});
    throw err;
  }

  const maxCap = Math.max(5, Math.min(opts.maxDurationSec ?? 180, 180));
  const durationSec = Math.max(3, Math.min(decoded.duration, maxCap));

  // 2. Render base static Studio card onto an offscreen canvas once (super smooth 30fps!)
  const format = STUDIO_FORMATS.find((f) => f.id === config.formatId) || STUDIO_FORMATS[0];
  const theme = STUDIO_THEMES.find((t) => t.id === config.themeId) || STUDIO_THEMES[0];

  // Cap video dimensions to 720p-1080p scale for crisp quality + fast mobile encoding
  const scale = Math.min(1, 1080 / Math.max(format.width, format.height));
  const outW = Math.round((format.width * scale) / 2) * 2;
  const outH = Math.round((format.height * scale) / 2) * 2;

  const baseCanvas = document.createElement('canvas');
  renderStudioCardToCanvas(baseCanvas, config, customBgImage);

  const stageCanvas = document.createElement('canvas');
  stageCanvas.width = outW;
  stageCanvas.height = outH;
  const ctx = stageCanvas.getContext('2d');
  if (!ctx) {
    await audioCtx.close().catch(() => {});
    throw new Error('canvas_ctx_failed');
  }

  // 3. Wire WebAudio source -> Analyser (for live waveform) + MediaStreamDestination (for video mux)
  const dest = audioCtx.createMediaStreamDestination();
  const analyser = audioCtx.createAnalyser();
  analyser.fftSize = 64;
  const freqData = new Uint8Array(analyser.frequencyBinCount);

  const source = audioCtx.createBufferSource();
  source.buffer = decoded;
  source.connect(analyser);
  analyser.connect(dest);

  // 4. Combine Canvas video track + WebAudio track into a single MediaStream
  const videoStream = stageCanvas.captureStream(30);
  const combinedStream = new MediaStream([
    ...videoStream.getVideoTracks(),
    ...dest.stream.getAudioTracks(),
  ]);

  const { mimeType, ext } = pickBestStudioVideoMime();
  const recorder = new MediaRecorder(
    combinedStream,
    mimeType
      ? { mimeType, videoBitsPerSecond: 2_800_000, audioBitsPerSecond: 128_000 }
      : { videoBitsPerSecond: 2_800_000 }
  );

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  onProgress?.(12, 'recording');

  const accentColor = theme.accentColor || '#D4AF37';

  return new Promise<StudioVideoExportResult>((resolve, reject) => {
    let rafId = 0;
    let finished = false;
    const startedAt = performance.now();

    const cleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      try {
        source.stop();
      } catch {
        // already stopped
      }
      combinedStream.getTracks().forEach((t) => t.stop());
      videoStream.getTracks().forEach((t) => t.stop());
      void audioCtx.close().catch(() => {});
    };

    const onAbort = () => {
      if (finished) return;
      finished = true;
      try {
        if (recorder.state !== 'inactive') recorder.stop();
      } catch {
        // ignore
      }
      cleanup();
      reject(new Error('aborted'));
    };

    if (signal) {
      if (signal.aborted) {
        onAbort();
        return;
      }
      signal.addEventListener('abort', onAbort, { once: true });
    }

    recorder.onerror = () => {
      if (finished) return;
      finished = true;
      cleanup();
      reject(new Error('recorder_error'));
    };

    recorder.onstop = () => {
      if (finished) return;
      finished = true;
      signal?.removeEventListener('abort', onAbort);
      cleanup();
      onProgress?.(100, 'finalizing');
      const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
      resolve({
        blob,
        ext,
        mimeType: mimeType || 'video/webm',
        durationSec,
      });
    };

    const drawFrame = () => {
      if (finished) return;
      const elapsedSec = (performance.now() - startedAt) / 1000;
      const ratio = Math.min(1, elapsedSec / durationSec);

      // Gentle cinematic breathing scale (1.0 -> 1.025) so the card feels alive
      const zoom = 1 + 0.025 * Math.sin(ratio * Math.PI);
      const drawW = outW * zoom;
      const drawH = outH * zoom;
      const dx = (outW - drawW) / 2;
      const dy = (outH - drawH) / 2;

      ctx.clearRect(0, 0, outW, outH);
      ctx.drawImage(baseCanvas, dx, dy, drawW, drawH);

      // Live responsive audio equalizer bars near bottom margin
      analyser.getByteFrequencyData(freqData);
      const barCount = 24;
      const bandWidth = Math.min(outW * 0.42, 340);
      const barGap = 4;
      const barW = Math.max(3, (bandWidth - barGap * (barCount - 1)) / barCount);
      const startX = (outW - bandWidth) / 2;
      const baseY = outH - Math.round(outH * 0.036);
      const maxBarH = Math.round(outH * 0.028);

      ctx.save();
      ctx.fillStyle = accentColor;
      ctx.globalAlpha = 0.85;
      for (let i = 0; i < barCount; i++) {
        // Mirror around center for graceful symmetry
        const mirroredIdx = Math.abs(i - (barCount - 1) / 2);
        const bin = Math.min(freqData.length - 1, Math.floor((mirroredIdx / (barCount / 2)) * 18));
        const val = (freqData[bin] || 0) / 255;
        const h = Math.max(3, val * maxBarH);
        const x = startX + i * (barW + barGap);
        ctx.fillRect(x, baseY - h / 2, barW, h);
      }

      // Slim progress hairline at very bottom edge
      ctx.globalAlpha = 0.25;
      ctx.fillRect(0, outH - 6, outW, 6);
      ctx.globalAlpha = 0.9;
      ctx.fillRect(0, outH - 6, outW * ratio, 6);
      ctx.restore();

      onProgress?.(Math.min(96, Math.round(12 + ratio * 84)), 'recording');

      if (elapsedSec >= durationSec) {
        onProgress?.(98, 'finalizing');
        try {
          if (recorder.state !== 'inactive') recorder.stop();
        } catch {
          // ignore
        }
        return;
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    try {
      void audioCtx.resume();
      recorder.start(250);
      source.start(0, 0, durationSec);
      rafId = requestAnimationFrame(drawFrame);
    } catch (err) {
      finished = true;
      cleanup();
      reject(err);
    }
  });
}
