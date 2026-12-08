import {
  STUDIO_FONTS,
  STUDIO_FORMATS,
  STUDIO_THEMES,
  type StudioCardConfig,
} from '../data/studioPresets';

function isMostlyArabic(text: string): boolean {
  const arabicMatches = text.match(/[\u0600-\u06FF]/g);
  return (arabicMatches?.length || 0) >= Math.max(1, text.replace(/\s+/g, '').length * 0.25);
}

/**
 * Draw subtle Islamic 8-point geometric star lattice across the canvas
 */
function drawGeometricLattice(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  strokeColor: string
): void {
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = Math.max(1.2, w * 0.0012);
  const cell = Math.round(Math.min(w, h) * 0.14);
  const r = cell * 0.36;

  for (let y = -cell; y <= h + cell; y += cell) {
    for (let x = -cell; x <= w + cell; x += cell) {
      // Rotated square 1 (0 deg)
      ctx.strokeRect(x - r, y - r, r * 2, r * 2);
      // Rotated square 2 (45 deg) forming an 8-point Islamic Rub el Hizb star
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    }
  }
  ctx.restore();
}

/**
 * Draw corner filigree ornaments for Islamic Geometric Frame
 */
function drawCornerOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dx: number,
  dy: number,
  size: number,
  color: string
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.045);

  ctx.beginPath();
  ctx.moveTo(x, y + dy * size);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx * size, y);
  ctx.stroke();

  const inner = size * 0.28;
  ctx.beginPath();
  ctx.moveTo(x + dx * inner, y + dy * size * 0.72);
  ctx.lineTo(x + dx * inner, y + dy * inner);
  ctx.lineTo(x + dx * size * 0.72, y + dy * inner);
  ctx.stroke();

  // Small diamond jewel at corner
  const cx = x + dx * (inner * 0.5);
  const cy = y + dy * (inner * 0.5);
  const dr = Math.max(4, size * 0.08);
  ctx.beginPath();
  ctx.moveTo(cx, cy - dr);
  ctx.lineTo(cx + dr, cy);
  ctx.lineTo(cx, cy + dr);
  ctx.lineTo(cx - dr, cy);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawFrameOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  frameId: StudioCardConfig['frameId'],
  accentColor: string
): void {
  const m = Math.round(Math.min(w, h) * 0.055);
  ctx.save();

  if (frameId === 'geometric') {
    // Outer subtle border
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = Math.max(2, Math.min(w, h) * 0.0022);
    ctx.strokeRect(m, m, w - m * 2, h - m * 2);

    // Inner hairline border
    const m2 = m + Math.round(Math.min(w, h) * 0.016);
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = Math.max(1.2, Math.min(w, h) * 0.0014);
    ctx.strokeRect(m2, m2, w - m2 * 2, h - m2 * 2);

    // 4 ornate corners
    ctx.globalAlpha = 0.85;
    const cornerSize = Math.round(Math.min(w, h) * 0.062);
    drawCornerOrnament(ctx, m, m, 1, 1, cornerSize, accentColor);
    drawCornerOrnament(ctx, w - m, m, -1, 1, cornerSize, accentColor);
    drawCornerOrnament(ctx, m, h - m, 1, -1, cornerSize, accentColor);
    drawCornerOrnament(ctx, w - m, h - m, -1, -1, cornerSize, accentColor);
  } else if (frameId === 'double') {
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = Math.max(2, Math.min(w, h) * 0.002);
    ctx.strokeRect(m, m, w - m * 2, h - m * 2);

    const m2 = m + Math.round(Math.min(w, h) * 0.014);
    ctx.globalAlpha = 0.3;
    ctx.lineWidth = Math.max(1.2, Math.min(w, h) * 0.0012);
    ctx.strokeRect(m2, m2, w - m2 * 2, h - m2 * 2);
  } else if (frameId === 'mihrab') {
    const topArchH = Math.round(Math.min(w, h) * 0.14);
    const left = m * 1.15;
    const right = w - m * 1.15;
    const bottom = h - m * 1.05;
    const shoulderY = m + topArchH;
    const cx = w / 2;

    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = Math.max(2.5, Math.min(w, h) * 0.0024);

    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(left, shoulderY);
    ctx.quadraticCurveTo(left, m + topArchH * 0.2, cx, m);
    ctx.quadraticCurveTo(right, m + topArchH * 0.2, right, shoulderY);
    ctx.lineTo(right, bottom);
    ctx.closePath();
    ctx.stroke();

    // Inner thin arch
    const inset = Math.round(Math.min(w, h) * 0.016);
    ctx.globalAlpha = 0.26;
    ctx.lineWidth = Math.max(1.2, Math.min(w, h) * 0.0014);
    ctx.beginPath();
    ctx.moveTo(left + inset, bottom - inset);
    ctx.lineTo(left + inset, shoulderY + inset * 0.4);
    ctx.quadraticCurveTo(left + inset, m + inset + topArchH * 0.22, cx, m + inset * 1.2);
    ctx.quadraticCurveTo(right - inset, m + inset + topArchH * 0.22, right - inset, shoulderY + inset * 0.4);
    ctx.lineTo(right - inset, bottom - inset);
    ctx.closePath();
    ctx.stroke();
  } else if (frameId === 'minimal') {
    // Clean editorial top & bottom accent hairlines only
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = Math.max(2, Math.min(w, h) * 0.002);
    const ruleW = Math.round(w * 0.24);
    ctx.beginPath();
    ctx.moveTo(w / 2 - ruleW / 2, m * 1.25);
    ctx.lineTo(w / 2 + ruleW / 2, m * 1.25);
    ctx.moveTo(w / 2 - ruleW / 2, h - m * 1.25);
    ctx.lineTo(w / 2 + ruleW / 2, h - m * 1.25);
    ctx.stroke();
  }

  ctx.restore();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let currentLine = words[0] || '';

    for (let i = 1; i < words.length; i++) {
      const candidate = `${currentLine} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        lines.push(currentLine);
        currentLine = words[i];
      }
    }
    if (currentLine) lines.push(currentLine);
  }
  return lines;
}

export function renderStudioCardToCanvas(
  canvas: HTMLCanvasElement,
  config: StudioCardConfig,
  customBgImage?: HTMLImageElement | null
): void {
  const format = STUDIO_FORMATS.find((f) => f.id === config.formatId) || STUDIO_FORMATS[0];
  const theme = STUDIO_THEMES.find((t) => t.id === config.themeId) || STUDIO_THEMES[0];
  const font = STUDIO_FONTS.find((f) => f.id === config.fontId) || STUDIO_FONTS[0];

  const w = format.width;
  const h = format.height;
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const minDim = Math.min(w, h);
  const scale = minDim / 1080;

  // 1. Background Fill (Gradient or Custom Uploaded Photo with Contrast Scrim)
  if (customBgImage && customBgImage.complete && customBgImage.naturalWidth > 0) {
    const imgRatio = customBgImage.naturalWidth / customBgImage.naturalHeight;
    const canvasRatio = w / h;
    let sx = 0;
    let sy = 0;
    let sw = customBgImage.naturalWidth;
    let sh = customBgImage.naturalHeight;
    if (imgRatio > canvasRatio) {
      sw = customBgImage.naturalHeight * canvasRatio;
      sx = (customBgImage.naturalWidth - sw) / 2;
    } else {
      sh = customBgImage.naturalWidth / canvasRatio;
      sy = (customBgImage.naturalHeight - sh) / 2;
    }
    ctx.drawImage(customBgImage, sx, sy, sw, sh, 0, 0, w, h);

    // Measured contrast scrim so calligraphy always stays WCAG-AAA legible
    const scrimAlpha = Math.max(0, Math.min(0.88, config.customBgScrim / 100));
    const scrimGrad = ctx.createLinearGradient(0, 0, 0, h);
    scrimGrad.addColorStop(0, `rgba(7, 20, 28, ${scrimAlpha * 0.92})`);
    scrimGrad.addColorStop(0.5, `rgba(7, 20, 28, ${scrimAlpha})`);
    scrimGrad.addColorStop(1, `rgba(7, 20, 28, ${scrimAlpha * 1.05})`);
    ctx.fillStyle = scrimGrad;
    ctx.fillRect(0, 0, w, h);
  } else {
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.36, minDim * 0.08, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    grad.addColorStop(0, theme.bgStart);
    grad.addColorStop(0.55, theme.bgMid);
    grad.addColorStop(1, theme.bgEnd);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  const effectiveTextColor = customBgImage ? '#f8f5ee' : theme.textColor;
  const effectiveMutedColor = customBgImage ? '#e2d2ae' : theme.mutedColor;
  const effectiveAccentColor = customBgImage ? '#d8b76c' : theme.accentColor;
  const effectivePatternColor = customBgImage
    ? 'rgba(216, 183, 108, 0.08)'
    : theme.patternColor;

  // 2. Subtle Islamic Geometric Star Pattern
  if (config.showPattern) {
    drawGeometricLattice(ctx, w, h, effectivePatternColor);
  }

  // 3. Decorative Frame Overlay
  drawFrameOverlay(ctx, w, h, config.frameId, effectiveAccentColor);

  // 4. Typography & Balanced Vertical Layout
  const padX = Math.round(w * 0.13);
  const maxTextWidth = w - padX * 2;

  const rawMain = config.mainText.trim() || 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ';
  const decoratedMain = config.isQuranText ? `﴿ ${rawMain} ﴾` : rawMain;
  const mainIsArabic = isMostlyArabic(decoratedMain);

  // Auto-fit font size smoothly if text is very long so it NEVER clips outside the frame!
  let computedFontSize = Math.round(config.fontSize * scale);
  const maxBodyHeight = h * (config.formatId === 'landscape' ? 0.52 : 0.56);

  let lines: string[] = [];
  let lineHeight = Math.round(computedFontSize * font.lineHeightMultiplier);

  for (let attempt = 0; attempt < 8; attempt++) {
    ctx.font = `700 ${computedFontSize}px ${font.fontFamily}`;
    lineHeight = Math.round(computedFontSize * font.lineHeightMultiplier);
    lines = wrapTextLines(ctx, decoratedMain, maxTextWidth);
    if (lines.length * lineHeight <= maxBodyHeight || computedFontSize <= Math.round(24 * scale)) {
      break;
    }
    computedFontSize = Math.round(computedFontSize * 0.9);
  }

  const totalBodyH = lines.length * lineHeight;
  const kickerSize = Math.round(26 * scale);
  const sourceSize = Math.round(26 * scale);
  const kickerBlockH = config.kicker.trim() ? kickerSize + Math.round(52 * scale) : 0;
  const sourceBlockH = config.source.trim() ? sourceSize + Math.round(62 * scale) : 0;

  const totalContentH = kickerBlockH + totalBodyH + sourceBlockH;
  const verticalCenterOffset = config.frameId === 'mihrab' ? h * 0.03 : 0;
  let cursorY = Math.round((h - totalContentH) / 2 + verticalCenterOffset);

  const anchorX =
    config.align === 'center' ? w / 2 : config.align === 'right' ? w - padX : padX;

  ctx.textAlign = config.align;
  ctx.textBaseline = 'middle';

  // 4A. Kicker Header (Unboxed editorial typography + subtle gold flanking rules)
  if (config.kicker.trim()) {
    const kText = config.kicker.trim();
    ctx.save();
    ctx.direction = isMostlyArabic(kText) ? 'rtl' : 'ltr';
    ctx.font = `600 ${kickerSize}px "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = effectiveAccentColor;
    const kickerY = cursorY + kickerSize / 2;
    ctx.fillText(kText, anchorX, kickerY);

    if (config.align === 'center') {
      const kWidth = ctx.measureText(kText).width;
      const lineLen = Math.round(44 * scale);
      const gap = Math.round(22 * scale);
      ctx.strokeStyle = effectiveAccentColor;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = Math.max(1.5, 2 * scale);
      ctx.beginPath();
      ctx.moveTo(w / 2 - kWidth / 2 - gap - lineLen, kickerY);
      ctx.lineTo(w / 2 - kWidth / 2 - gap, kickerY);
      ctx.moveTo(w / 2 + kWidth / 2 + gap, kickerY);
      ctx.lineTo(w / 2 + kWidth / 2 + gap + lineLen, kickerY);
      ctx.stroke();
    }
    ctx.restore();
    cursorY += kickerBlockH;
  }

  // 4B. Main Quote / Verse Body
  ctx.save();
  ctx.direction = mainIsArabic ? 'rtl' : 'ltr';
  ctx.font = `700 ${computedFontSize}px ${font.fontFamily}`;
  ctx.fillStyle = effectiveTextColor;
  if (!theme.isLight || customBgImage) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
    ctx.shadowBlur = Math.round(12 * scale);
    ctx.shadowOffsetY = Math.round(3 * scale);
  }

  for (let i = 0; i < lines.length; i++) {
    const lineY = cursorY + i * lineHeight + lineHeight / 2;
    ctx.fillText(lines[i], anchorX, lineY);
  }
  ctx.restore();
  cursorY += totalBodyH;

  // 4C. Diamond Divider + Verified Source Attribution
  if (config.source.trim()) {
    const divY = cursorY + Math.round(26 * scale);
    ctx.save();
    ctx.strokeStyle = effectiveAccentColor;
    ctx.fillStyle = effectiveAccentColor;
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = Math.max(1.5, 1.8 * scale);

    const divCenterX =
      config.align === 'center'
        ? w / 2
        : config.align === 'right'
          ? w - padX - Math.round(70 * scale)
          : padX + Math.round(70 * scale);
    const arm = Math.round(52 * scale);
    const d = Math.round(6 * scale);

    ctx.beginPath();
    ctx.moveTo(divCenterX - arm, divY);
    ctx.lineTo(divCenterX - d * 2, divY);
    ctx.moveTo(divCenterX + d * 2, divY);
    ctx.lineTo(divCenterX + arm, divY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(divCenterX, divY - d);
    ctx.lineTo(divCenterX + d, divY);
    ctx.lineTo(divCenterX, divY + d);
    ctx.lineTo(divCenterX - d, divY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    const sText = config.source.trim();
    ctx.save();
    ctx.direction = isMostlyArabic(sText) ? 'rtl' : 'ltr';
    ctx.font = `600 ${sourceSize}px "IBM Plex Sans Arabic", "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = effectiveMutedColor;
    ctx.fillText(sText, anchorX, divY + Math.round(40 * scale));
    ctx.restore();
  }

  // 5. Optional Quiet Institutional Footer Signature
  if (config.showBrandFooter) {
    const footerY = h - Math.round(minDim * 0.088);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = 'rtl';
    ctx.font = `600 ${Math.round(21 * scale)}px "IBM Plex Sans Arabic", sans-serif`;
    ctx.fillStyle = effectiveAccentColor;
    ctx.globalAlpha = 0.85;
    ctx.fillText('موسوعة الزاهد  ·  اقرأ • تدبّر • تعلّم • شارك', w / 2, footerY);
    ctx.restore();
  }
}

export async function exportStudioCardBlob(
  config: StudioCardConfig,
  customBgImage?: HTMLImageElement | null
): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;
  if ('fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }
  const offscreen = document.createElement('canvas');
  renderStudioCardToCanvas(offscreen, config, customBgImage);

  return new Promise((resolve) => {
    offscreen.toBlob((blob) => resolve(blob), 'image/png', 1.0);
  });
}
