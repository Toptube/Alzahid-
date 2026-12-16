import type { AsmaUlHusnaItem } from '../data/asmaUlHusnaData';
import type { AsmaDeepProfile } from '../data/asmaUlHusnaDeepData';
import type { AsmaHeartImpactItem } from '../data/asmaUlHusnaExpansionData';
import { formatDigits } from './arabicDigits';

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadAsmaCardPng(
  item: AsmaUlHusnaItem,
  profile: AsmaDeepProfile,
  heart: AsmaHeartImpactItem,
  isAr: boolean
): void {
  if (typeof document === 'undefined') return;
  const W = 1200;
  const H = 1520;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Petrol gradient background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0b252a');
  bg.addColorStop(0.55, '#11383e');
  bg.addColorStop(1, '#081b1f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle ornamental gold border
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, W - 84, H - 84);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(56, 56, W - 112, H - 112);

  // Top kicker
  ctx.direction = isAr ? 'rtl' : 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#d4af37';
  ctx.font = '600 24px "Amiri", Georgia, serif';
  ctx.fillText(
    isAr
      ? `الزاهد · موسوعة أسماء الله الحسنى (${formatDigits(item.number, true)} / ٩٩)`
      : `Al-Zahid · 99 Beautiful Names of Allah (#${item.number} / 99)`,
    W / 2,
    118
  );

  // Main Arabic Calligraphy Name
  ctx.direction = 'rtl';
  ctx.fillStyle = '#f8f3e6';
  ctx.font = '700 108px "Amiri", "Traditional Arabic", serif';
  ctx.fillText(item.arabic, W / 2, 250);

  // Transliteration
  ctx.direction = 'ltr';
  ctx.fillStyle = '#d4af37';
  ctx.font = '600 30px Georgia, serif';
  ctx.fillText(item.transliteration, W / 2, 304);

  // Divider
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
  ctx.beginPath();
  ctx.moveTo(W * 0.28, 336);
  ctx.lineTo(W * 0.72, 336);
  ctx.stroke();

  const drawBox = (
    topY: number,
    height: number,
    label: string,
    body: string,
    accent = '#d4af37',
    bodyFont = '500 26px "Amiri", Georgia, serif'
  ) => {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(90, topY, W - 180, height, 20);
    ctx.fill();
    ctx.stroke();

    ctx.direction = isAr ? 'rtl' : 'ltr';
    ctx.textAlign = isAr ? 'right' : 'left';
    const xPad = isAr ? W - 122 : 122;

    ctx.fillStyle = accent;
    ctx.font = '700 23px "Amiri", Georgia, serif';
    ctx.fillText(label, xPad, topY + 42);

    ctx.fillStyle = '#f5efe2';
    ctx.font = bodyFont;
    const lines = wrapCanvasText(ctx, body, W - 244).slice(0, 4);
    lines.forEach((line, idx) => {
      ctx.fillText(line, xPad, topY + 84 + idx * 38);
    });
  };

  drawBox(
    370,
    220,
    isAr ? 'البيان اللغوي والإيماني' : 'Meaning & Faith Exposition',
    isAr ? profile.linguisticsAndFaithAr : profile.linguisticsAndFaithEn
  );

  drawBox(
    615,
    220,
    isAr ? 'أثر الاسم في القلب ومحبة الله' : 'Impact on the Heart & Love of Allah',
    isAr ? heart.heartImpactAr : heart.heartImpactEn,
    '#6ee7b7'
  );

  drawBox(
    860,
    210,
    isAr ? 'حظّ العبد من الاسم' : 'Living the Name Daily',
    isAr ? profile.servantShareAr : profile.servantShareEn
  );

  // Quran reference + Dua
  drawBox(
    1095,
    265,
    isAr ? 'الشاهد القرآني والدعاء بالاسم' : 'Quranic Witness & Devotional Dua',
    isAr
      ? `${item.quranRefAr} — «${profile.expandedDuaAr}»`
      : `${item.quranRefAr} — "${profile.expandedDuaEn}"`,
    '#f3d27a',
    '600 25px "Amiri", Georgia, serif'
  );

  // Footer
  ctx.direction = isAr ? 'rtl' : 'ltr';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(248, 243, 230, 0.7)';
  ctx.font = '600 21px "Amiri", Georgia, serif';
  ctx.fillText(
    isAr
      ? 'منصة الزاهد · التراث الإسلامي الموثّق على هدي الكتاب والسنّة والأزهر الشريف'
      : 'Al-Zahid · Verified Islamic Heritage & 99 Names Encyclopedia',
    W / 2,
    H - 76
  );

  const link = document.createElement('a');
  link.download = `al-zahid-asma-${item.number}-${item.transliteration.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function printAsmaCardPdf(
  item: AsmaUlHusnaItem,
  profile: AsmaDeepProfile,
  heart: AsmaHeartImpactItem,
  isAr: boolean
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const dir = isAr ? 'rtl' : 'ltr';
  const html = `<!doctype html>
<html lang="${isAr ? 'ar' : 'en'}" dir="${dir}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(item.arabic)} — ${escapeHtml(item.transliteration)}</title>
<style>
  @page { size: A4; margin: 18mm; }
  body { font-family: "Amiri", "Traditional Arabic", Georgia, serif; color: #122629; line-height: 1.8; margin: 0; background: #fff; }
  .header { border-bottom: 2px solid #c59d38; padding-bottom: 14px; margin-bottom: 20px; text-align: center; }
  .kicker { font-size: 13px; color: #9a741c; font-weight: 700; }
  .title { font-size: 46px; color: #0e343a; margin: 6px 0 2px; }
  .sub { font-size: 17px; color: #526266; margin: 0; }
  .card { border: 1px solid #dfd7c4; border-radius: 12px; padding: 14px 18px; margin-bottom: 14px; background: #faf8f2; }
  .card h3 { margin: 0 0 6px; font-size: 15px; color: #0e343a; }
  .card p { margin: 0; font-size: 16px; }
  .verse { font-size: 19px; color: #0e343a; font-weight: 700; }
  .footer { margin-top: 24px; border-top: 1px solid #dfd7c4; padding-top: 10px; font-size: 12px; color: #647478; text-align: center; }
</style>
</head>
<body>
  <div class="header">
    <div class="kicker">${isAr ? `الزاهد · موسوعة أسماء الله الحسنى (${formatDigits(item.number, true)} / ٩٩)` : `Al-Zahid · 99 Beautiful Names of Allah (#${item.number} / 99)`}</div>
    <h1 class="title" dir="rtl">${escapeHtml(item.arabic)}</h1>
    <p class="sub">${escapeHtml(item.transliteration)} — ${escapeHtml(isAr ? item.meaningAr : item.meaningEn)}</p>
  </div>
  <div class="card">
    <h3>${isAr ? 'البيان اللغوي والإيماني' : 'Linguistic & Faith Exposition'}</h3>
    <p>${escapeHtml(isAr ? profile.linguisticsAndFaithAr : profile.linguisticsAndFaithEn)}</p>
  </div>
  <div class="card">
    <h3>${isAr ? 'أثر الاسم في القلب ومحبة الله' : 'Impact on the Heart & Love of Allah'}</h3>
    <p>${escapeHtml(isAr ? heart.heartImpactAr : heart.heartImpactEn)}</p>
  </div>
  <div class="card">
    <h3>${isAr ? 'حظّ العبد ووقفة التدبّر اليومية' : 'Living the Name & Daily Contemplation'}</h3>
    <p>${escapeHtml(isAr ? profile.servantShareAr : profile.servantShareEn)}</p>
    <p style="margin-top:8px;"><strong>${isAr ? 'التطبيق اليومي:' : 'Today’s Action:'}</strong> ${escapeHtml(isAr ? heart.contemplationActionAr : heart.contemplationActionEn)}</p>
  </div>
  <div class="card">
    <h3>${isAr ? 'متى تدعو بهذا الاسم؟' : 'When to Invoke This Name'}</h3>
    <p>${escapeHtml(isAr ? profile.whenToInvokeAr : profile.whenToInvokeEn)}</p>
  </div>
  <div class="card">
    <h3>${isAr ? 'الشاهد القرآني' : 'Quranic Witness'}</h3>
    <p class="verse" dir="rtl">${escapeHtml(item.quranRefAr)}</p>
  </div>
  <div class="card">
    <h3>${isAr ? 'الدعاء الجامع بهذا الاسم الجليل' : 'Devotional Dua'}</h3>
    <p>${escapeHtml(isAr ? profile.expandedDuaAr : profile.expandedDuaEn)}</p>
  </div>
  <div class="footer">
    ${isAr ? 'منصة الزاهد · محرّر وفق الأزهر الشريف والمقصد الأسنى للغزالي وموسوعة النابلسي' : 'Al-Zahid · Grounded in Al-Azhar Sunni Creed, Al-Maqsad al-Asna & Al-Nabulsi'}
  </div>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);
  const doc = iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();
  iframe.onload = () => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      window.setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 1500);
    }
  };
}
