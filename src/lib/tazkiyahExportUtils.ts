import type { HeartHealingCard, TazkiyahDossier } from '../data/tazkiyahEncyclopediaData';
import { printHtmlDocument } from './prophetsExportUtils';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  window.setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 1200);
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : ['—'];
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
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

export interface TazkiyahCardRow {
  label: string;
  value: string;
  highlight?: boolean;
}

export function getHeartCardRows(card: HeartHealingCard, isAr: boolean): TazkiyahCardRow[] {
  return [
    {
      label: isAr ? '١. علامات الداء وأثره في النفس' : '1. Signs & Inner Impact',
      value: isAr ? card.signsAr : card.signsEn,
    },
    {
      label: isAr ? '٢. الشاهد والعلاج القرآني' : '2. Quranic Anchor & Cure',
      value: `${card.quranVerseAr} (${isAr ? card.quranRefAr : card.quranRefEn}) — ${isAr ? card.quranCureAr : card.quranCureEn}`,
      highlight: true,
    },
    {
      label: isAr ? '٣. العلاج النبوي الموثّق' : '3. Prophetic Remedy',
      value: isAr ? card.propheticCureAr : card.propheticCureEn,
    },
    {
      label: isAr ? '٤. التمرين العملي اليومي' : '4. Practical Daily Exercise',
      value: isAr ? card.dailyExerciseAr : card.dailyExerciseEn,
      highlight: true,
    },
  ];
}

export function getTazkiyahDossierRows(dossier: TazkiyahDossier, isAr: boolean): TazkiyahCardRow[] {
  return [
    {
      label: isAr ? '١. الخلاصة المنهجية' : '1. Core Insight',
      value: isAr ? dossier.summaryAr : dossier.summaryEn,
    },
    {
      label: isAr ? '٢. الشاهد القرآني الموثّق' : '2. Quranic Evidence',
      value: `${dossier.quranVerseAr} — ${isAr ? dossier.quranRefAr : dossier.quranRefEn}`,
      highlight: true,
    },
    {
      label: isAr ? '٣. الهدي النبوي الصحيح' : '3. Authenticated Hadith',
      value: `${isAr ? dossier.hadithTextAr : dossier.hadithTextEn} (${isAr ? dossier.hadithRefAr : dossier.hadithRefEn})`,
    },
    {
      label: isAr ? '٤. القاعدة الذهبية' : '4. Golden Rule',
      value: isAr ? dossier.goldenRuleAr : dossier.goldenRuleEn,
      highlight: true,
    },
  ];
}

async function renderArchivalPng(
  kicker: string,
  title: string,
  rows: TazkiyahCardRow[],
  footerSource: string,
  filename: string,
  isAr: boolean
): Promise<boolean> {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const W = 1200;
    const H = 1600;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    ctx.direction = isAr ? 'rtl' : 'ltr';
    ctx.fillStyle = '#F7F1E3';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#B8924A';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 26);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(184,146,74,0.45)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 42, 42, W - 84, H - 84, 20);
    ctx.stroke();

    drawRoundedRect(ctx, 56, 56, W - 112, 240, 18);
    ctx.fillStyle = '#0B3B3C';
    ctx.fill();
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(56, 290, W - 112, 6);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E8C97A';
    ctx.font = '700 22px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(kicker, W / 2, 114);

    ctx.fillStyle = '#FFFDF8';
    ctx.font = '700 36px "Amiri", "Noto Naskh Arabic", Georgia, serif';
    const titleLines = wrapCanvasLines(ctx, title, W - 170).slice(0, 2);
    titleLines.forEach((ln, idx) => {
      ctx.fillText(ln, W / 2, 178 + idx * 48);
    });

    const padX = 64;
    const fullW = W - padX * 2;
    let cursorY = 330;

    rows.forEach((row) => {
      ctx.font = row.highlight
        ? '700 22px "Amiri", "Cairo", serif'
        : '600 20px "Cairo", "Tajawal", sans-serif';
      const lines = wrapCanvasLines(ctx, row.value, fullW - 48).slice(0, 5);
      const boxH = Math.max(115, 58 + lines.length * 34);
      if (cursorY + boxH > H - 120) return;

      drawRoundedRect(ctx, padX, cursorY, fullW, boxH, 16);
      ctx.fillStyle = row.highlight ? '#EFE6D2' : '#FFFDF8';
      ctx.fill();
      ctx.strokeStyle = row.highlight ? '#C49A45' : '#DECFA9';
      ctx.lineWidth = row.highlight ? 2 : 1.5;
      ctx.stroke();

      ctx.textAlign = isAr ? 'right' : 'left';
      const tx = isAr ? padX + fullW - 24 : padX + 24;
      ctx.fillStyle = '#8F6A20';
      ctx.font = '700 18px "Cairo", "Tajawal", sans-serif';
      ctx.fillText(row.label, tx, cursorY + 34);

      ctx.fillStyle = '#0F2B2C';
      ctx.font = row.highlight
        ? '700 22px "Amiri", "Cairo", serif'
        : '600 20px "Cairo", "Tajawal", sans-serif';
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, tx, cursorY + 70 + idx * 33);
      });

      cursorY += boxH + 20;
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#4B6060';
    ctx.font = '600 17px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(footerSource, W / 2, H - 84);

    ctx.fillStyle = '#8F6A20';
    ctx.font = '700 17px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr
        ? 'موسوعة الزاهد · التزكية والأخلاق وبناء النفس'
        : 'Al-Zahid Encyclopedia · Tazkiyah, Ethics & Soul Purification',
      W / 2,
      H - 50
    );

    return await new Promise<boolean>((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve(false);
          return;
        }
        triggerBlobDownload(blob, filename);
        resolve(true);
      }, 'image/png');
    });
  } catch {
    return false;
  }
}

export async function downloadHeartHealingCardPng(
  card: HeartHealingCard,
  isAr: boolean
): Promise<boolean> {
  return renderArchivalPng(
    isAr
      ? 'الزاهد · بطاقة علاج أمراض القلوب والتزكية'
      : 'Al-Zahid · Official Heart Healing Card',
    isAr ? card.diseaseAr : card.diseaseEn,
    getHeartCardRows(card, isAr),
    isAr ? 'مادة موثّقة من القرآن والسنّة ومنهج الأزهر الوسطي' : 'Verified Quran, Sunnah & Al-Azhar Ethics',
    `alzahid-heart-cure-${card.id}.png`,
    isAr
  );
}

export function printHeartHealingCard(card: HeartHealingCard, isAr: boolean): void {
  const title = isAr ? card.diseaseAr : card.diseaseEn;
  const rows = getHeartCardRows(card, isAr);
  const rowsHtml = rows
    .map(
      (r) => `
      <div class="cell wide" style="margin-bottom:12px;">
        <div class="lbl">${escapeHtml(r.label)}</div>
        <div class="val">${escapeHtml(r.value)}</div>
      </div>`
    )
    .join('');

  const html = `
    <div class="sheet">
      <div class="sheet-head">
        <div class="kicker">${escapeHtml(
          isAr ? 'الزاهد · بطاقة علاج أمراض القلوب' : 'Al-Zahid · Heart Healing Dossier Card'
        )}</div>
        <h1>${escapeHtml(title)}</h1>
      </div>
      <div style="padding:18px 22px;">${rowsHtml}</div>
      <div class="foot">
        <span>${escapeHtml(isAr ? 'منهج التزكية والأخلاق · الأزهر الشريف' : 'Verified Tazkiyah & Ethics')}</span>
        <span>${escapeHtml(isAr ? 'موسوعة الزاهد' : 'Al-Zahid')}</span>
      </div>
    </div>`;

  printHtmlDocument(isAr ? `${title} — الزاهد` : `${title} — Al-Zahid`, html, isAr);
}

export async function downloadTazkiyahDossierPng(
  dossier: TazkiyahDossier,
  isAr: boolean
): Promise<boolean> {
  return renderArchivalPng(
    isAr
      ? 'الزاهد · موسوعة التزكية والأخلاق وبناء النفس'
      : 'Al-Zahid · Tazkiyah, Ethics & Soul Purification',
    isAr ? dossier.titleAr : dossier.titleEn,
    getTazkiyahDossierRows(dossier, isAr),
    isAr ? `التوثيق: ${dossier.sourceAr}` : `Source: ${dossier.sourceEn}`,
    `alzahid-tazkiyah-${dossier.id}.png`,
    isAr
  );
}

export function printTazkiyahDossier(dossier: TazkiyahDossier, isAr: boolean): void {
  const title = isAr ? dossier.titleAr : dossier.titleEn;
  const rows = getTazkiyahDossierRows(dossier, isAr);
  const sectionsHtml = dossier.sections
    .map(
      (s) => `
      <div class="cell wide" style="margin-bottom:10px;">
        <div class="lbl">${escapeHtml(isAr ? s.headingAr : s.headingEn)}</div>
        <div class="val" style="white-space:pre-line;">${escapeHtml(isAr ? s.bodyAr : s.bodyEn)}</div>
      </div>`
    )
    .join('');

  const stepsHtml = (isAr ? dossier.practicalStepsAr : dossier.practicalStepsEn)
    .map((st, idx) => `<li>${idx + 1}. ${escapeHtml(st)}</li>`)
    .join('');

  const html = `
    <div class="sheet">
      <div class="sheet-head">
        <div class="kicker">${escapeHtml(
          isAr ? 'الزاهد · موسوعة التزكية والأخلاق وبناء النفس' : 'Al-Zahid · Tazkiyah & Ethics'
        )}</div>
        <h1>${escapeHtml(title)}</h1>
      </div>
      <div style="padding:18px 22px;">
        ${rows
          .map(
            (r) => `
          <div class="cell wide" style="margin-bottom:10px;">
            <div class="lbl">${escapeHtml(r.label)}</div>
            <div class="val">${escapeHtml(r.value)}</div>
          </div>`
          )
          .join('')}
        ${sectionsHtml}
        <div class="cell wide" style="margin-top:10px;">
          <div class="lbl">${escapeHtml(isAr ? 'خطوات تطبيقية عملية' : 'Practical Daily Steps')}</div>
          <ul style="margin:6px 0 0;padding-inline-start:18px;">${stepsHtml}</ul>
        </div>
      </div>
      <div class="foot">
        <span>${escapeHtml(isAr ? dossier.sourceAr : dossier.sourceEn)}</span>
        <span>${escapeHtml(isAr ? 'موسوعة الزاهد · التزكية والأخلاق' : 'Al-Zahid · Tazkiyah & Ethics')}</span>
      </div>
    </div>`;

  printHtmlDocument(isAr ? `${title} — الزاهد` : `${title} — Al-Zahid`, html, isAr);
}
