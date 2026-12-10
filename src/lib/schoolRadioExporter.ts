import type { SchoolRadioEpisode } from '../data/schoolRadioBank';

/**
 * School Radio Exporter (Copy Text + High-Res A4 JPG + Zero-Dep Real PDF 1.4)
 * ---------------------------------------------------------------------------
 * Builds a publication-grade printable A4 poster on an HTML5 Canvas and wraps
 * the JPEG stream directly into a standards-compliant PDF 1.4 binary without
 * ANY external npm libraries (0 KB bundle overhead, 100% authentic Arabic RTL!).
 */

export function formatSchoolRadioPlainText(ep: SchoolRadioEpisode): string {
  return [
    `🎙️ الإذاعة المدرسية — برنامج الصباح المتجدد`,
    `🎓 ${ep.stageLabelAr}`,
    `📌 العنوان: ${ep.themeTitleAr}`,
    `────────────────────────`,
    `🌟 المقدمة:`,
    ep.introAr,
    ``,
    `📖 فقرة القرآن الكريم (${ep.quranRefAr}):`,
    ep.quranAyahAr,
    ``,
    `📜 فقرة الحديث الشريف (${ep.hadithRefAr}):`,
    ep.hadithAr,
    ``,
    `💡 حكمة اليوم:`,
    ep.wisdomAr,
    ``,
    `🔎 هل تعلم؟`,
    ep.didYouKnowAr,
    ``,
    `🎵 أنشودة الصباح:`,
    ep.nasheedAr,
    ``,
    `🌙 الخاتمة:`,
    ep.closingAr,
    `────────────────────────`,
    `أُعدّت عبر «رفيقي» — موسوعة الزاهد الإسلامية`,
  ].join('\n');
}

function wrapRtlLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const out: string[] = [];
  const paragraphs = text.split('\n');
  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      out.push('');
      continue;
    }
    let line = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const candidate = `${line} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        line = candidate;
      } else {
        out.push(line);
        line = words[i];
      }
    }
    out.push(line);
  }
  return out;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function renderSchoolRadioCanvas(ep: SchoolRadioEpisode): HTMLCanvasElement {
  const W = 1240; // A4 @ 150 DPI
  const H = 1754;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // 1. Warm Ivory Parchment Background
  ctx.fillStyle = '#faf6ee';
  ctx.fillRect(0, 0, W, H);

  // 2. Ornate Double Border
  ctx.strokeStyle = '#0f3d42';
  ctx.lineWidth = 8;
  drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 26);
  ctx.stroke();

  ctx.strokeStyle = '#c9a24b';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 42, 42, W - 84, H - 84, 20);
  ctx.stroke();

  // 3. Top Header Banner (Deep Petrol + Gold)
  const headerGrad = ctx.createLinearGradient(56, 56, W - 56, 250);
  headerGrad.addColorStop(0, '#0d363b');
  headerGrad.addColorStop(1, '#165259');
  ctx.fillStyle = headerGrad;
  drawRoundedRect(ctx, 56, 56, W - 112, 200, 18);
  ctx.fill();

  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6c57a';
  ctx.font = 'bold 24px "Cairo", "Tajawal", "Amiri", sans-serif';
  ctx.fillText(
    `موسوعة الزاهد الإسلامية · الإذاعة المدرسية · ${ep.stageLabelAr}`,
    W / 2,
    110
  );

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px "Amiri", "Cairo", serif';
  ctx.fillText(ep.themeTitleAr, W / 2, 174, W - 180);

  ctx.fillStyle = '#d8e7e5';
  ctx.font = 'bold 21px "Cairo", "Tajawal", sans-serif';
  ctx.fillText(
    'المدرسة: ................................   ·   مقدّم الإذاعة: ................................   ·   التاريخ: .... / .... / ........',
    W / 2,
    228
  );

  // 4. Structured Editorial Sections
  const sections: Array<{
    badge: string;
    accent: string;
    bg: string;
    body: string;
    fontSize: number;
  }> = [
    {
      badge: '🌟 المقدمة الصباحية',
      accent: '#0f3d42',
      bg: '#ffffff',
      body: ep.introAr,
      fontSize: 22,
    },
    {
      badge: `📖 القرآن الكريم (${ep.quranRefAr})`,
      accent: '#15803d',
      bg: '#f0fdf4',
      body: ep.quranAyahAr,
      fontSize: ep.quranAyahAr.length > 320 ? 19 : ep.quranAyahAr.length > 200 ? 21 : 25,
    },
    {
      badge: `📜 الحديث الشريف (${ep.hadithRefAr})`,
      accent: '#b45309',
      bg: '#fffbeb',
      body: ep.hadithAr,
      fontSize: 23,
    },
    {
      badge: '💡 حكمة اليوم',
      accent: '#0f766e',
      bg: '#ffffff',
      body: ep.wisdomAr,
      fontSize: 22,
    },
    {
      badge: '🔎 هل تعلم؟',
      accent: '#1d4ed8',
      bg: '#eff6ff',
      body: ep.didYouKnowAr,
      fontSize: 22,
    },
    {
      badge: '🎵 أنشودة الصباح',
      accent: '#7e22ce',
      bg: '#faf5ff',
      body: ep.nasheedAr,
      fontSize: 23,
    },
    {
      badge: '🌙 الخاتمة والدعاء',
      accent: '#0f3d42',
      bg: '#ffffff',
      body: ep.closingAr,
      fontSize: 21,
    },
  ];

  let cursorY = 278;
  const boxX = 64;
  const boxW = W - 128;
  const textMaxW = boxW - 56;

  for (const sec of sections) {
    ctx.font = `600 ${sec.fontSize}px "Cairo", "Tajawal", "Amiri", sans-serif`;
    const lines = wrapRtlLines(ctx, sec.body, textMaxW);
    const lineHeight = Math.round(sec.fontSize * 1.48);
    const boxH = 54 + lines.length * lineHeight + 18;

    // Box container
    ctx.fillStyle = sec.bg;
    drawRoundedRect(ctx, boxX, cursorY, boxW, boxH, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(15, 61, 66, 0.18)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Right accent ribbon
    ctx.fillStyle = sec.accent;
    drawRoundedRect(ctx, boxX + boxW - 10, cursorY + 8, 6, boxH - 16, 3);
    ctx.fill();

    // Section title
    ctx.textAlign = 'right';
    ctx.fillStyle = sec.accent;
    ctx.font = 'bold 23px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(sec.badge, boxX + boxW - 26, cursorY + 36);

    // Body lines
    ctx.fillStyle = '#182428';
    ctx.font = `600 ${sec.fontSize}px "Cairo", "Tajawal", "Amiri", sans-serif`;
    let textY = cursorY + 46 + lineHeight * 0.85;
    for (const ln of lines) {
      if (ln) ctx.fillText(ln, boxX + boxW - 28, textY);
      textY += lineHeight;
    }

    cursorY += boxH + 14;
    if (cursorY > H - 100) break;
  }

  // 5. Footer Signature
  ctx.textAlign = 'center';
  ctx.fillStyle = '#5b6b70';
  ctx.font = 'bold 19px "Cairo", "Tajawal", sans-serif';
  ctx.fillText(
    'أُعدّت عبر رفيقي الذكي في موسوعة الزاهد الإسلامية · صدقة جارية ووقف علمي نافع',
    W / 2,
    H - 58
  );

  return canvas;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Downloads the School Radio script as a high-res printable A4 JPG image.
 */
export function downloadSchoolRadioJpg(ep: SchoolRadioEpisode): void {
  const canvas = renderSchoolRadioCanvas(ep);
  canvas.toBlob(
    (blob) => {
      if (!blob) return;
      triggerBlobDownload(blob, `al-zahid-school-radio-day-${ep.dayNumber}-${ep.stage}.jpg`);
    },
    'image/jpeg',
    0.92
  );
}

/**
 * Pure TypeScript zero-dependency JPEG-to-PDF 1.4 binary builder!
 * Embeds the high-res A4 Canvas JPEG directly as an XObject /DCTDecode image
 * on an A4 page (595.28 × 841.89 pt) so Arabic typography renders identically everywhere.
 */
function buildPdfBlobFromJpegBytes(
  jpegBytes: Uint8Array,
  imgWidth: number,
  imgHeight: number
): Blob {
  const enc = new TextEncoder();
  const pageW = 595.28;
  const pageH = 841.89;

  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // 0th object unused
  let byteLen = 0;

  const pushStr = (s: string) => {
    const b = enc.encode(s);
    chunks.push(b);
    byteLen += b.length;
  };
  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    byteLen += b.length;
  };
  const startObj = (n: number) => {
    offsets[n] = byteLen;
    pushStr(`${n} 0 obj\n`);
  };

  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  // 1: Catalog
  startObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  startObj(2);
  pushStr('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // 3: Page (A4)
  startObj(3);
  pushStr(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
      `/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  // 4: Image XObject (raw JPEG DCTDecode)
  startObj(4);
  pushStr(
    `<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  // 5: Page Content Stream drawing image full-bleed on A4
  const contentStream = `q\n${pageW.toFixed(2)} 0 0 ${pageH.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
  const contentBytes = enc.encode(contentStream);
  startObj(5);
  pushStr(`<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushStr('endstream\nendobj\n');

  // Cross-reference table
  const xrefOffset = byteLen;
  pushStr('xref\n0 6\n0000000000 65535 f \n');
  for (let i = 1; i <= 5; i += 1) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  const merged = new Uint8Array(byteLen);
  let pos = 0;
  for (const c of chunks) {
    merged.set(c, pos);
    pos += c.length;
  }
  return new Blob([merged], { type: 'application/pdf' });
}

/**
 * Downloads the School Radio script as a real, printable A4 PDF document.
 */
export function downloadSchoolRadioPdf(ep: SchoolRadioEpisode): void {
  const canvas = renderSchoolRadioCanvas(ep);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
  const base64 = dataUrl.split(',')[1] || '';
  const binStr = atob(base64);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i += 1) {
    bytes[i] = binStr.charCodeAt(i);
  }
  const pdfBlob = buildPdfBlobFromJpegBytes(bytes, canvas.width, canvas.height);
  triggerBlobDownload(pdfBlob, `al-zahid-school-radio-day-${ep.dayNumber}-${ep.stage}.pdf`);
}
