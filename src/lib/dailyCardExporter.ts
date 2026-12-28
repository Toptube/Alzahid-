/**
 * Al-Zahid Daily Greeting Card Exporter (100% Offline HTML5 Canvas)
 * ----------------------------------------------------------------
 * Renders a crisp 1080x1350 emerald-and-gold parchment PNG card stamped with
 * the new bilingual transparent Al-Zahid logo (Arabic for 'ar', English for all other languages),
 * today's Hijri & Gregorian date, and today's Hadith or Name of Allah.
 */

import { resolvePublicAssetUrl } from './publicAssetUrl';

export interface DailyGreetingCardParams {
  isAr: boolean;
  dateRibbon: string;
  kicker: string;
  headline?: string;
  mainText: string;
  subText?: string;
  source: string;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 9
): string[] {
  const paragraphs = text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const out: string[] = [];

  for (const para of paragraphs) {
    const words = para.split(/\s+/);
    let current = '';
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) out.push(current);
        current = w;
        if (out.length >= maxLines) break;
      }
    }
    if (current && out.length < maxLines) out.push(current);
    if (out.length >= maxLines) break;
  }

  return out;
}

export async function renderDailyGreetingCardPng(
  params: DailyGreetingCardParams
): Promise<Blob | null> {
  const { isAr, dateRibbon, kicker, headline, mainText, subText, source } = params;
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Deep emerald heritage backdrop with subtle warm radial light
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0F2E22');
  bg.addColorStop(0.5, '#163D2E');
  bg.addColorStop(1, '#0C251B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, H * 0.34, 40, W / 2, H * 0.34, 580);
  glow.addColorStop(0, 'rgba(201, 162, 75, 0.16)');
  glow.addColorStop(1, 'rgba(201, 162, 75, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Outer gold ornamental frame + inner warm parchment card
  ctx.strokeStyle = '#C9A24B';
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  ctx.strokeStyle = 'rgba(201, 162, 75, 0.42)';
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, W - 104, H - 104);

  // Load new transparent bilingual logo at top center (works on Web, GitHub Pages, Android APK & Desktop)
  const logoSrc = isAr
    ? resolvePublicAssetUrl('assets/brand/logo-ar.webp')
    : resolvePublicAssetUrl('assets/brand/logo-en.webp');
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = logoSrc;
    });
    const targetH = isAr ? 116 : 96;
    const targetW = Math.round((img.width / Math.max(1, img.height)) * targetH);
    ctx.drawImage(img, (W - targetW) / 2, 96, targetW, targetH);
  } catch {
    ctx.fillStyle = '#F0CF82';
    ctx.font = '800 52px Amiri, Cairo, serif';
    ctx.textAlign = 'center';
    ctx.fillText(isAr ? 'الزاهد' : 'Alzahed', W / 2, 174);
  }

  ctx.textAlign = 'center';
  ctx.direction = isAr ? 'rtl' : 'ltr';

  // Today's Hijri + Gregorian Date Ribbon
  ctx.fillStyle = '#E8C87A';
  ctx.font = '700 24px Cairo, system-ui, sans-serif';
  ctx.fillText(dateRibbon, W / 2, 260);

  // Warm Ivory Parchment Panel
  const cardX = 88;
  const cardY = 304;
  const cardW = W - 176;
  const cardH = 820;

  const panelGrad = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
  panelGrad.addColorStop(0, '#FDFBF4');
  panelGrad.addColorStop(1, '#F3E9D2');
  ctx.fillStyle = panelGrad;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 32);
  ctx.fill();

  ctx.strokeStyle = '#C9A24B';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Kicker label inside panel
  ctx.fillStyle = '#8F6314';
  ctx.font = '800 26px Cairo, system-ui, sans-serif';
  ctx.fillText(`✦  ${kicker}  ✦`, W / 2, cardY + 76);

  // Subtle gold divider
  ctx.strokeStyle = 'rgba(201, 162, 75, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 180, cardY + 106);
  ctx.lineTo(W / 2 + 180, cardY + 106);
  ctx.stroke();

  let cursorY = cardY + 172;

  // Optional Headline (e.g. Name of Allah or Hadith title)
  if (headline) {
    ctx.fillStyle = '#143A2C';
    ctx.font = isAr ? '800 54px Amiri, Cairo, serif' : '800 42px Cairo, system-ui, sans-serif';
    ctx.fillText(headline, W / 2, cursorY);
    cursorY += 74;
  }

  // Main Body Text (Scripture/Hadith/Meaning)
  const bodySize = mainText.length > 220 ? 34 : mainText.length > 130 ? 38 : 44;
  const lineHeight = Math.round(bodySize * 1.62);
  ctx.fillStyle = '#1D2926';
  ctx.font = isAr
    ? `700 ${bodySize}px Amiri, Cairo, serif`
    : `600 ${Math.max(28, bodySize - 6)}px Cairo, system-ui, sans-serif`;

  const lines = wrapLines(ctx, mainText, cardW - 110, 8);
  for (const line of lines) {
    ctx.fillText(line, W / 2, cursorY);
    cursorY += lineHeight;
  }

  // Optional Subtext (Dua or English meaning)
  if (subText && cursorY < cardY + cardH - 130) {
    cursorY += 16;
    ctx.fillStyle = '#43544B';
    ctx.font = '600 26px Cairo, system-ui, sans-serif';
    const subLines = wrapLines(ctx, subText, cardW - 120, 3);
    for (const sLine of subLines) {
      ctx.fillText(sLine, W / 2, cursorY);
      cursorY += 42;
    }
  }

  // Source footer inside parchment panel
  ctx.fillStyle = '#184031';
  ctx.font = '700 23px Cairo, system-ui, sans-serif';
  ctx.fillText(source, W / 2, cardY + cardH - 48);

  // Bottom App Signature on emerald backdrop
  ctx.fillStyle = '#F3DFAC';
  ctx.font = '700 24px Cairo, system-ui, sans-serif';
  ctx.fillText(
    isAr
      ? 'الزاهد — هنا لا نبني مجرد معرفة دينية، بل نسعى لبناء كيان أوّله أنت كإنسان'
      : 'Alzahed — The Islamic Knowledge Encyclopedia · Built for Heart & Mind',
    W / 2,
    H - 122
  );

  ctx.fillStyle = 'rgba(243, 223, 172, 0.72)';
  ctx.font = '600 20px Cairo, system-ui, sans-serif';
  ctx.fillText(isAr ? 'بطاقة يومية من عالم الزاهد' : 'Daily Card from Alzahed World', W / 2, H - 78);

  return await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
  });
}
