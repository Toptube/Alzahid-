import { getWisdomChapterById, type WisdomSaying } from '../data/wisdomSayingsData';

export type WisdomCardTheme = 'emerald-night' | 'manuscript-gold';

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function renderWisdomCardCanvas(
  saying: WisdomSaying,
  theme: WisdomCardTheme,
  isAr: boolean
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const isDark = theme === 'emerald-night';
  const chapter = getWisdomChapterById(saying.chapterId);

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  if (isDark) {
    grad.addColorStop(0, '#091E1C');
    grad.addColorStop(0.5, '#0F322E');
    grad.addColorStop(1, '#061514');
  } else {
    grad.addColorStop(0, '#FBF7EE');
    grad.addColorStop(0.55, '#F4ECDA');
    grad.addColorStop(1, '#EADEC3');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  // Subtle corner radial glow
  const glow = ctx.createRadialGradient(540, 560, 60, 540, 560, 540);
  if (isDark) {
    glow.addColorStop(0, 'rgba(202, 165, 92, 0.14)');
    glow.addColorStop(1, 'rgba(202, 165, 92, 0)');
  } else {
    glow.addColorStop(0, 'rgba(15, 76, 70, 0.06)');
    glow.addColorStop(1, 'rgba(15, 76, 70, 0)');
  }
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, 1350);

  // Double classic geometric frame
  const goldStroke = isDark ? 'rgba(217, 182, 107, 0.55)' : 'rgba(138, 102, 38, 0.45)';
  const innerStroke = isDark ? 'rgba(217, 182, 107, 0.25)' : 'rgba(15, 76, 70, 0.22)';
  ctx.strokeStyle = goldStroke;
  ctx.lineWidth = 3;
  ctx.strokeRect(46, 46, 988, 1258);
  ctx.strokeStyle = innerStroke;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(64, 64, 952, 1222);

  // Corner diamonds
  const drawDiamond = (cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = isDark ? '#D9B66B' : '#0F4C46';
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  };
  drawDiamond(64, 64, 6);
  drawDiamond(1016, 64, 6);
  drawDiamond(64, 1286, 6);
  drawDiamond(1016, 1286, 6);

  ctx.textAlign = 'center';
  ctx.direction = isAr ? 'rtl' : 'ltr';

  // Top Header Kicker
  ctx.fillStyle = isDark ? '#D9B66B' : '#0F4C46';
  ctx.font = 'bold 30px "Tajawal", "Amiri", sans-serif';
  ctx.fillText(
    isAr
      ? `حِكَم وأقوال مأثورة · ${chapter.title.ar}`
      : `Wisdom & Sayings · ${chapter.title.en}`,
    540,
    148
  );

  // Thin ornamental divider
  ctx.strokeStyle = goldStroke;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(350, 182);
  ctx.lineTo(730, 182);
  ctx.stroke();

  // Opening quotation ornament
  ctx.fillStyle = isDark ? 'rgba(217, 182, 107, 0.35)' : 'rgba(15, 76, 70, 0.22)';
  ctx.font = 'bold 120px "Amiri", Georgia, serif';
  ctx.fillText('«', 540, 310);

  // Main Saying Text (auto-sized for crisp readability)
  const mainText = isAr ? saying.textAr : saying.textEn;
  const fontSize =
    mainText.length > 155 ? 40 : mainText.length > 105 ? 46 : mainText.length > 65 ? 52 : 58;
  const lineHeight = Math.round(fontSize * 1.65);

  ctx.fillStyle = isDark ? '#F7F3EA' : '#142624';
  ctx.font = `bold ${fontSize}px "Amiri", "Tajawal", serif`;
  const mainLines = wrapCanvasLines(ctx, mainText, 840);
  const blockHeight = mainLines.length * lineHeight;
  let y = Math.max(380, Math.round(620 - blockHeight / 2));

  for (const line of mainLines) {
    ctx.fillText(line, 540, y);
    y += lineHeight;
  }

  // Closing ornament
  ctx.fillStyle = isDark ? 'rgba(217, 182, 107, 0.35)' : 'rgba(15, 76, 70, 0.22)';
  ctx.font = 'bold 90px "Amiri", Georgia, serif';
  ctx.fillText('»', 540, y + 30);

  // Author & Source
  const authorY = Math.min(1025, Math.max(y + 115, 890));
  ctx.strokeStyle = innerStroke;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(410, authorY - 54);
  ctx.lineTo(670, authorY - 54);
  ctx.stroke();

  ctx.fillStyle = isDark ? '#E5C478' : '#0F4C46';
  ctx.font = 'bold 34px "Tajawal", sans-serif';
  const authorLines = wrapCanvasLines(ctx, `— ${isAr ? saying.authorAr : saying.authorEn}`, 820);
  authorLines.forEach((ln, idx) => {
    ctx.fillText(ln, 540, authorY + idx * 44);
  });

  const sourceY = authorY + authorLines.length * 44 + 14;
  ctx.fillStyle = isDark ? 'rgba(247, 243, 234, 0.68)' : 'rgba(20, 38, 36, 0.68)';
  ctx.font = '24px "Tajawal", sans-serif';
  ctx.fillText(isAr ? saying.sourceAr : saying.sourceEn, 540, sourceY);

  // Footer Signature
  ctx.fillStyle = isDark ? 'rgba(217, 182, 107, 0.85)' : '#7E5E20';
  ctx.font = 'bold 26px "Tajawal", sans-serif';
  ctx.fillText(
    isAr ? 'موسوعة الزاهد · نكبر بالعلم ونحلو بالأخلاق' : 'Al-Zahid Islamic Encyclopedia',
    540,
    1228
  );

  return canvas;
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1);
  });
}

export function formatWisdomShareText(saying: WisdomSaying, isAr: boolean): string {
  const chapter = getWisdomChapterById(saying.chapterId);
  if (isAr) {
    return [
      `«${saying.textAr}»`,
      `— ${saying.authorAr}`,
      `(${saying.sourceAr})`,
      '',
      `إضاءة: ${saying.reflectionAr}`,
      `من قسم حِكَم وأقوال مأثورة (${chapter.title.ar}) — موسوعة الزاهد`,
    ].join('\n');
  }
  return [
    `“${saying.textEn}”`,
    `— ${saying.authorEn}`,
    `(${saying.sourceEn})`,
    '',
    `Insight: ${saying.reflectionEn}`,
    `Al-Zahid Wisdom & Sayings (${chapter.title.en})`,
  ].join('\n');
}

export async function downloadWisdomCardPng(
  saying: WisdomSaying,
  theme: WisdomCardTheme,
  isAr: boolean
): Promise<boolean> {
  try {
    if (typeof document !== 'undefined' && 'fonts' in document) {
      await document.fonts.ready;
    }
    const canvas = renderWisdomCardCanvas(saying, theme, isAr);
    const blob = await canvasToPngBlob(canvas);
    if (!blob) return false;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `al-zahid-wisdom-${saying.id}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  } catch {
    return false;
  }
}

export async function shareWisdomCard(
  saying: WisdomSaying,
  theme: WisdomCardTheme,
  isAr: boolean
): Promise<'shared' | 'copied' | 'cancelled'> {
  const text = formatWisdomShareText(saying, isAr);
  try {
    if (typeof document !== 'undefined' && 'fonts' in document) {
      await document.fonts.ready;
    }
    const canvas = renderWisdomCardCanvas(saying, theme, isAr);
    const blob = await canvasToPngBlob(canvas);

    if (blob && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      const file = new File([blob], `al-zahid-wisdom-${saying.id}.png`, { type: 'image/png' });
      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: isAr ? 'حكمة من موسوعة الزاهد' : 'Wisdom from Al-Zahid',
          text,
          files: [file],
        });
        return 'shared';
      }
      await navigator.share({
        title: isAr ? 'حكمة من موسوعة الزاهد' : 'Wisdom from Al-Zahid',
        text,
      });
      return 'shared';
    }
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return 'cancelled';
    }
  }

  // Fallback: copy formatted text to clipboard cleanly
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'cancelled';
  }
}
