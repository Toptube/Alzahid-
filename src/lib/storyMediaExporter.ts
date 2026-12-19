import type { StoredStoryVoiceNote } from './storyVoiceRecorderService';

/**
 * Offline Story Video (Canvas + WebAudio MediaRecorder) & Printable PDF Exporter
 * ------------------------------------------------------------------------------
 * Enables parents and grandparents to export any Al-Zahid Buds story as:
 *   1. A vertical 9:16 video reel (illustrations + formatted Arabic/English text
 *      + new bilingual Al-Zahid logo + their recorded personal voice!) ready for
 *      WhatsApp Status, Facebook, Instagram Reels, TikTok, or offline saving.
 *   2. A clean, illustrated A4 printable PDF booklet (via hidden iframe print,
 *      zero popups).
 *   3. A standalone offline audio file gift (when voice recording is present).
 */

export interface ExportableStoryLine {
  prefix?: string;
  prefixColor?: string;
  text: string;
}

export interface ExportableStorySlide {
  pageNumber: number;
  imageUrl: string;
  heading?: string;
  lines: ExportableStoryLine[];
}

export interface ExportableStoryPayload {
  id: string;
  title: string;
  subtitle: string;
  seriesLabel: string;
  motto: string;
  moral: string;
  coverImage: string;
  shareUrl: string;
  verseAr?: string;
  verseRef?: string;
  isAr: boolean;
  slides: ExportableStorySlide[];
}

export function isStoryVideoExportSupported(): boolean {
  try {
    if (typeof window === 'undefined' || typeof document === 'undefined') return false;
    if (typeof MediaRecorder === 'undefined') return false;
    const c = document.createElement('canvas');
    return typeof c.captureStream === 'function';
  } catch {
    return false;
  }
}

function traceRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, radius);
    return;
  }
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function pickBestVideoMimeType(): { mimeType: string; ext: string } {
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

function loadImageSafe(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = window.setTimeout(() => resolve(null), 5000);
    img.onload = () => {
      window.clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      window.clearTimeout(timer);
      resolve(null);
    };
    img.src = src;
  });
}

function wrapTextCanvas(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(test).width <= maxWidth) {
      cur = test;
    } else {
      if (cur) lines.push(cur);
      cur = w;
      if (lines.length >= maxLines) break;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  return lines;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  zoom = 1
) {
  const imgRatio = img.width / Math.max(1, img.height);
  const boxRatio = w / Math.max(1, h);
  let drawW = w * zoom;
  let drawH = h * zoom;
  if (imgRatio > boxRatio) {
    drawH = h * zoom;
    drawW = drawH * imgRatio;
  } else {
    drawW = w * zoom;
    drawH = drawW / imgRatio;
  }
  const dx = x + (w - drawW) / 2;
  const dy = y + (h - drawH) / 2;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

/**
 * Renders a 720x1280 vertical storybook video (illustrations + formatted dialogue +
 * bilingual Al-Zahid logo + optional Grandpa/Parent voice audio mixed in real time).
 */
export async function exportStoryVideoReel(
  payload: ExportableStoryPayload,
  voiceNote: StoredStoryVoiceNote | null,
  onProgress?: (pct: number) => void,
  signal?: AbortSignal
): Promise<{ blob: Blob; ext: string; mimeType: string } | null> {
  if (!isStoryVideoExportSupported()) return null;

  const W = 720;
  const H = 1280;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  onProgress?.(4);

  // Preload logo and unique slide images
  const logoSrc = payload.isAr ? '/assets/brand/logo-ar.webp' : '/assets/brand/logo-en.webp';
  const uniqueUrls = Array.from(
    new Set([payload.coverImage, ...payload.slides.map((s) => s.imageUrl)].filter(Boolean))
  );
  const [logoImg, ...loadedImgs] = await Promise.all([
    loadImageSafe(logoSrc),
    ...uniqueUrls.map((u) => loadImageSafe(u)),
  ]);
  if (signal?.aborted) return null;

  const imgMap = new Map<string, HTMLImageElement | null>();
  uniqueUrls.forEach((u, i) => imgMap.set(u, loadedImgs[i] ?? null));

  // Prepare audio context + decoded buffer if voice recording exists
  let audioCtx: AudioContext | null = null;
  let audioBuffer: AudioBuffer | null = null;
  let audioDest: MediaStreamAudioDestinationNode | null = null;
  let audioSource: AudioBufferSourceNode | null = null;

  if (voiceNote && voiceNote.blob.size > 200) {
    try {
      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxCtor) {
        audioCtx = new AudioCtxCtor();
        const ab = await voiceNote.blob.arrayBuffer();
        audioBuffer = await audioCtx.decodeAudioData(ab);
        audioDest = audioCtx.createMediaStreamDestination();
      }
    } catch {
      // Fallback to silent visual reel if browser fails to decode recorded audio
      audioBuffer = null;
    }
  }
  if (signal?.aborted) {
    audioCtx?.close().catch(() => {});
    return null;
  }

  const slides = payload.slides.length > 0
    ? payload.slides
    : [
        {
          pageNumber: 1,
          imageUrl: payload.coverImage,
          heading: payload.title,
          lines: [{ text: payload.subtitle }],
        },
      ];

  // Determine total duration: match full recorded voice OR crisp visual reel (~3.2s/slide, max 36s)
  const totalDurationSec = audioBuffer
    ? Math.max(4, audioBuffer.duration)
    : Math.min(36, Math.max(8, slides.length * 3.0));
  const slideDurationSec = totalDurationSec / slides.length;

  const drawSlideFrame = (slideIdx: number, slideProgress: number, overallProgress: number) => {
    const slide = slides[Math.min(slides.length - 1, Math.max(0, slideIdx))];
    const slideImg = imgMap.get(slide.imageUrl) || imgMap.get(payload.coverImage) || null;

    // 1. Deep Al-Zahid Emerald Night Backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0C241B');
    bg.addColorStop(0.55, '#133528');
    bg.addColorStop(1, '#091B14');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle ornamental gold outer frame
    ctx.strokeStyle = 'rgba(201, 162, 75, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, W - 36, H - 36);

    // 2. Top Brand Logo + Story Header
    if (logoImg) {
      const targetH = payload.isAr ? 64 : 52;
      const targetW = Math.round((logoImg.width / Math.max(1, logoImg.height)) * targetH);
      ctx.drawImage(logoImg, (W - targetW) / 2, 34, targetW, targetH);
    }

    ctx.textAlign = 'center';
    ctx.direction = payload.isAr ? 'rtl' : 'ltr';
    ctx.fillStyle = '#F2D58B';
    ctx.font = '800 28px Cairo, system-ui, sans-serif';
    ctx.fillText(payload.title, W / 2, 134, W - 76);

    const badgeLine = voiceNote
      ? `${payload.seriesLabel}  ·  ${voiceNote.narratorLabel}`
      : payload.seriesLabel;
    ctx.fillStyle = 'rgba(244, 239, 228, 0.8)';
    ctx.font = '600 18px Cairo, system-ui, sans-serif';
    ctx.fillText(badgeLine, W / 2, 164, W - 80);

    // 3. Framed Pixar Storybook Illustration with gentle Ken-Burns motion
    const imgX = 36;
    const imgY = 186;
    const imgW = W - 72;
    const imgH = 340;
    ctx.save();
    traceRoundedRect(ctx, imgX, imgY, imgW, imgH, 24);
    ctx.clip();
    if (slideImg) {
      const zoom = 1.0 + 0.055 * slideProgress;
      drawCoverImage(ctx, slideImg, imgX, imgY, imgW, imgH, zoom);
    } else {
      ctx.fillStyle = '#193E2F';
      ctx.fillRect(imgX, imgY, imgW, imgH);
    }
    ctx.restore();

    ctx.strokeStyle = '#C9A24B';
    ctx.lineWidth = 3;
    traceRoundedRect(ctx, imgX, imgY, imgW, imgH, 24);
    ctx.stroke();

    // Page pill badge on illustration corner
    const pageTag = payload.isAr
      ? `صفحة ${slide.pageNumber} / ${slides.length}`
      : `Page ${slide.pageNumber} / ${slides.length}`;
    ctx.fillStyle = 'rgba(12, 36, 27, 0.82)';
    traceRoundedRect(ctx, W - 186, imgY + 14, 134, 34, 12);
    ctx.fill();
    ctx.fillStyle = '#F2D58B';
    ctx.font = '700 17px Cairo, system-ui, sans-serif';
    ctx.fillText(pageTag, W - 119, imgY + 37);

    // 4. Warm Ivory Parchment Story Text Card
    const cardX = 36;
    const cardY = 548;
    const cardW = W - 72;
    const cardH = 612;
    const cardGrad = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
    cardGrad.addColorStop(0, '#FDFBF4');
    cardGrad.addColorStop(1, '#F3E8D0');
    ctx.fillStyle = cardGrad;
    traceRoundedRect(ctx, cardX, cardY, cardW, cardH, 26);
    ctx.fill();

    ctx.strokeStyle = 'rgba(45, 90, 39, 0.35)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Render slide heading + dialogue lines cleanly
    ctx.textAlign = payload.isAr ? 'right' : 'left';
    const textAnchorX = payload.isAr ? cardX + cardW - 34 : cardX + 34;
    const maxLineW = cardW - 68;
    let cursorY = cardY + 56;
    const bottomLimit = cardY + cardH - 36;

    if (slide.heading) {
      ctx.fillStyle = '#1E4620';
      ctx.font = '800 26px Cairo, system-ui, sans-serif';
      const hLines = wrapTextCanvas(ctx, slide.heading, maxLineW, 2);
      for (const hl of hLines) {
        ctx.fillText(hl, textAnchorX, cursorY);
        cursorY += 38;
      }
      cursorY += 8;
    }

    const totalTextLen = slide.lines.reduce(
      (sum, ln) => sum + (ln.prefix?.length || 0) + ln.text.length,
      0
    );
    const fontSize = totalTextLen > 420 ? 20 : totalTextLen > 280 ? 22 : 25;
    const lineStep = Math.round(fontSize * 1.56);

    for (const ln of slide.lines) {
      if (cursorY > bottomLimit) break;
      const fullLine = ln.prefix ? `${ln.prefix} ${ln.text}` : ln.text;
      ctx.font = `700 ${fontSize}px Cairo, system-ui, sans-serif`;
      const wrapped = wrapTextCanvas(ctx, fullLine, maxLineW, 3);
      for (let i = 0; i < wrapped.length; i++) {
        if (cursorY > bottomLimit) break;
        const txt = wrapped[i];
        if (i === 0 && ln.prefix && txt.startsWith(ln.prefix)) {
          // Draw colored speaker prefix + dark ink speech
          ctx.fillStyle = ln.prefixColor || '#2D5A27';
          ctx.fillText(ln.prefix, textAnchorX, cursorY);
          const prefixW = ctx.measureText(`${ln.prefix} `).width;
          const rest = txt.slice(ln.prefix.length).trimStart();
          ctx.fillStyle = '#1C2422';
          const restX = payload.isAr ? textAnchorX - prefixW : textAnchorX + prefixW;
          ctx.fillText(rest, restX, cursorY);
        } else {
          ctx.fillStyle = '#1C2422';
          ctx.fillText(txt, textAnchorX, cursorY);
        }
        cursorY += lineStep;
      }
      cursorY += 8;
    }

    // 5. Bottom Progress Bar & Motto Signature
    const barX = 48;
    const barY = H - 92;
    const barW = W - 96;
    ctx.fillStyle = 'rgba(244, 239, 228, 0.16)';
    traceRoundedRect(ctx, barX, barY, barW, 8, 4);
    ctx.fill();

    ctx.fillStyle = '#C9A24B';
    traceRoundedRect(ctx, barX, barY, Math.max(12, barW * overallProgress), 8, 4);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E8C87A';
    ctx.font = '700 20px Cairo, system-ui, sans-serif';
    ctx.fillText(payload.motto, W / 2, H - 46);
  };

  // Paint initial frame before starting MediaRecorder
  drawSlideFrame(0, 0, 0);

  let canvasStream: MediaStream;
  try {
    canvasStream = canvas.captureStream(20);
  } catch {
    audioCtx?.close().catch(() => {});
    return null;
  }

  const hasMixedAudio = Boolean(audioDest && audioBuffer);
  const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];
  if (hasMixedAudio && audioDest) {
    tracks.push(...audioDest.stream.getAudioTracks());
  }
  const combinedStream = new MediaStream(tracks);
  const { mimeType, ext } = pickBestVideoMimeType();

  const chunks: Blob[] = [];
  let recorder: MediaRecorder;
  try {
    const options: MediaRecorderOptions = { videoBitsPerSecond: 1_400_000 };
    if (mimeType) options.mimeType = mimeType;
    if (hasMixedAudio) options.audioBitsPerSecond = 64_000;
    recorder = new MediaRecorder(combinedStream, options);
  } catch {
    try {
      recorder = new MediaRecorder(combinedStream);
    } catch {
      audioCtx?.close().catch(() => {});
      tracks.forEach((t) => t.stop());
      return null;
    }
  }

  const resolvedMime = recorder.mimeType || mimeType || 'video/webm';
  const resolvedExt = resolvedMime.includes('mp4') ? 'mp4' : ext;

  return await new Promise<{ blob: Blob; ext: string; mimeType: string } | null>((resolve) => {
    let rafId = 0;
    let finished = false;

    const cleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      try {
        audioSource?.stop();
      } catch {
        // ignore
      }
      audioCtx?.close().catch(() => {});
      tracks.forEach((t) => t.stop());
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
      resolve(null);
    };
    signal?.addEventListener('abort', onAbort, { once: true });

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    recorder.onstop = () => {
      if (finished) return;
      finished = true;
      cleanup();
      const finalBlob = new Blob(chunks, { type: resolvedMime });
      onProgress?.(100);
      resolve(
        finalBlob.size > 500
          ? { blob: finalBlob, ext: resolvedExt, mimeType: finalBlob.type || resolvedMime }
          : null
      );
    };

    recorder.onerror = () => {
      if (finished) return;
      finished = true;
      cleanup();
      resolve(null);
    };

    try {
      recorder.start(250);
    } catch {
      finished = true;
      cleanup();
      resolve(null);
      return;
    }

    // Start mixed voice audio playback into MediaStreamDestination if present
    if (audioCtx && audioBuffer && audioDest) {
      if (audioCtx.state === 'suspended') {
        void audioCtx.resume();
      }
      audioSource = audioCtx.createBufferSource();
      audioSource.buffer = audioBuffer;
      audioSource.connect(audioDest);
      audioSource.start(0);
    }

    const startMs = performance.now();
    const totalMs = totalDurationSec * 1000;

    const tick = () => {
      if (finished || signal?.aborted) return;
      const elapsedMs = performance.now() - startMs;
      const overall = Math.min(1, elapsedMs / totalMs);
      const slideIdx = Math.min(slides.length - 1, Math.floor((elapsedMs / 1000) / slideDurationSec));
      const slideLocal = Math.min(
        1,
        ((elapsedMs / 1000) - slideIdx * slideDurationSec) / Math.max(0.1, slideDurationSec)
      );

      drawSlideFrame(slideIdx, slideLocal, overall);
      onProgress?.(Math.min(98, Math.round(5 + overall * 93)));

      if (elapsedMs >= totalMs) {
        if (recorder.state !== 'inactive') recorder.stop();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
  });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Generates a print-ready A4 Illustrated Storybook PDF via a hidden iframe
 * (zero window.open popups, crisp emerald-and-gold Al-Zahid layout).
 */
export async function exportStoryPrintablePdf(payload: ExportableStoryPayload): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  const origin = window.location.origin;
  const resolveUrl = (u: string) => (u.startsWith('http') ? u : `${origin}${u}`);
  const logoUrl = resolveUrl(payload.isAr ? '/assets/brand/logo-ar.webp' : '/assets/brand/logo-en.webp');
  const dir = payload.isAr ? 'rtl' : 'ltr';

  const pagesHtml = payload.slides
    .map(
      (slide) => `
      <section class="page">
        <div class="band">
          <span>${escapeHtml(payload.isAr ? 'براعم الزاهد' : 'Al-Zahid Buds')}</span>
          <span>${escapeHtml(payload.title)} · ${slide.pageNumber} / ${payload.slides.length}</span>
        </div>
        <div class="art-wrap">
          <img src="${escapeHtml(resolveUrl(slide.imageUrl))}" alt="" />
        </div>
        <div class="card">
          ${slide.heading ? `<h3>${escapeHtml(slide.heading)}</h3>` : ''}
          ${slide.lines
            .map(
              (ln) =>
                `<p>${
                  ln.prefix
                    ? `<strong style="color:${escapeHtml(ln.prefixColor || '#2D5A27')}">${escapeHtml(ln.prefix)} </strong>`
                    : ''
                }${escapeHtml(ln.text)}</p>`
            )
            .join('')}
        </div>
        <div class="motto">${escapeHtml(payload.motto)}</div>
      </section>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="${payload.isAr ? 'ar' : 'en'}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(payload.title)}</title>
  <style>
    @page { size: A4; margin: 10mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Cairo', 'IBM Plex Sans Arabic', system-ui, sans-serif;
      background: #FAF6EC;
      color: #1A2421;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .cover, .page {
      page-break-after: always;
      border: 2px solid #2D5A27;
      border-radius: 16px;
      background: #FFFDF5;
      overflow: hidden;
      padding: 0;
      margin-bottom: 12px;
    }
    .cover {
      padding: 28px 24px;
      text-align: center;
      min-height: 255mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
    }
    .cover-logo { height: 78px; width: auto; object-fit: contain; }
    .cover-art { width: 100%; max-height: 115mm; object-fit: cover; border-radius: 14px; border: 2px solid #C9A24B; }
    .cover h1 { margin: 14px 0 6px; font-size: 30px; color: #184031; }
    .cover .sub { font-size: 16px; color: #4A5A52; max-width: 90%; margin: 0 auto; line-height: 1.7; }
    .cover .pill { background: #2D5A27; color: #FFFDF5; padding: 10px 26px; border-radius: 999px; font-weight: 700; font-size: 15px; }
    .band {
      background: #2D5A27;
      color: #FFFDF5;
      padding: 10px 18px;
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      font-weight: 700;
    }
    .art-wrap { padding: 14px 16px 0; }
    .art-wrap img { width: 100%; aspect-ratio: 960/448; object-fit: cover; border-radius: 12px; border: 1.5px solid #C9A24B; display: block; }
    .card {
      margin: 14px 16px;
      padding: 18px 20px;
      border: 1.5px solid rgba(45,90,39,0.3);
      border-radius: 12px;
      background: #FFFFFF;
    }
    .card h3 { margin: 0 0 10px; color: #2D5A27; font-size: 20px; }
    .card p { margin: 0 0 10px; font-size: 17px; line-height: 1.85; font-weight: 600; }
    .motto {
      background: rgba(45,90,39,0.09);
      border-top: 1px solid rgba(45,90,39,0.2);
      color: #2D5A27;
      text-align: center;
      padding: 9px;
      font-size: 13px;
      font-weight: 800;
    }
    .verse-box {
      border: 1.5px solid #C9A24B;
      background: #FBF5E4;
      border-radius: 14px;
      padding: 16px 20px;
      margin: 12px 0;
      width: 100%;
    }
  </style>
</head>
<body>
  <section class="cover">
    <img class="cover-logo" src="${escapeHtml(logoUrl)}" alt="Alzahed" />
    <img class="cover-art" src="${escapeHtml(resolveUrl(payload.coverImage))}" alt="" />
    <div>
      <div style="font-size:14px;font-weight:700;color:#9A6F1C;">${escapeHtml(payload.seriesLabel)}</div>
      <h1>${escapeHtml(payload.title)}</h1>
      <p class="sub">${escapeHtml(payload.subtitle)}</p>
    </div>
    ${
      payload.verseAr
        ? `<div class="verse-box">
             <div style="font-size:19px;font-weight:700;color:#143A2C;line-height:1.9;">﴿${escapeHtml(payload.verseAr)}﴾</div>
             ${payload.verseRef ? `<div style="font-size:12px;color:#7A5410;margin-top:4px;">${escapeHtml(payload.verseRef)}</div>` : ''}
           </div>`
        : ''
    }
    <div class="pill">${escapeHtml(payload.motto)}</div>
  </section>
  ${pagesHtml}
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  try {
    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc || !iframe.contentWindow) {
      document.body.removeChild(iframe);
      return false;
    }
    doc.open();
    doc.write(html);
    doc.close();

    // Wait briefly for embedded images to decode before invoking print dialog
    await new Promise<void>((resolve) => {
      const imgs = Array.from(doc.images);
      if (imgs.length === 0) {
        window.setTimeout(resolve, 250);
        return;
      }
      let settled = 0;
      const done = () => {
        settled += 1;
        if (settled >= imgs.length) window.setTimeout(resolve, 200);
      };
      imgs.forEach((im) => {
        if (im.complete) done();
        else {
          im.addEventListener('load', done, { once: true });
          im.addEventListener('error', done, { once: true });
        }
      });
      window.setTimeout(resolve, 2500);
    });

    iframe.contentWindow.focus();
    iframe.contentWindow.print();
    window.setTimeout(() => {
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    }, 3000);
    return true;
  } catch {
    if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    return false;
  }
}

/**
 * Always saves an exported Blob (video / audio / image) directly to the user's device
 * without opening the OS Share Sheet.
 */
export function downloadMediaBlobOnly(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 2500);
}

/**
 * Shares any exported Blob (video/audio/image) via OS Share Sheet (WhatsApp,
 * Facebook, Instagram, Telegram) or triggers a clean offline file download.
 */
export async function shareOrDownloadMediaFile(
  blob: Blob,
  fileName: string,
  mimeType: string,
  title: string,
  text: string
): Promise<'shared' | 'downloaded'> {
  const file = new File([blob], fileName, { type: mimeType });
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({ files: [file], title, text });
      return 'shared';
    } catch {
      // User dismissed or platform blocked file share — fall back to direct download
    }
  }

  downloadMediaBlobOnly(blob, fileName);
  return 'downloaded';
}
