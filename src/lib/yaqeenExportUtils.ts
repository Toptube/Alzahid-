import type { AppLocale } from '../i18n/languages';
import type { YaqeenArticle } from '../data/yaqeenEncyclopediaData';
import type { YaqeenDoubtDossierCard } from '../data/yaqeenDoubtDossiers';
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

export interface YaqeenDossierRow {
  label: string;
  value: string;
}

export function getYaqeenDossierRows(
  card: YaqeenDoubtDossierCard,
  isAr: boolean
): YaqeenDossierRow[] {
  return [
    {
      label: isAr ? '١. السؤال أو الشبهة بدقة' : '1. The Question / Doubt',
      value: card.question,
    },
    {
      label: isAr ? '٢. أصل المغالطة والمنشأ المنهجي' : '2. Origin of the Logical Fallacy',
      value: card.fallacyOrigin,
    },
    {
      label: isAr ? '٣. الجواب العقلي والعلمي الحاسم' : '3. Decisive Rational & Scientific Proof',
      value: card.rationalProof,
    },
    {
      label: isAr ? '٤. الشاهد القرآني الموثّق' : '4. Verified Quranic Evidence',
      value: card.scripturalProof,
    },
    {
      label: isAr ? '٥. خلاصة اليقين' : '5. Anchor of Certainty',
      value: card.certaintyAnchor,
    },
  ];
}

/**
 * Exports an archival HD PNG Official Doubt & Answer Dossier Card (بطاقة الشبهة والجواب الحاسم).
 */
export async function downloadYaqeenDossierPng(
  article: YaqeenArticle,
  card: YaqeenDoubtDossierCard,
  locale: AppLocale,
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

    drawRoundedRect(ctx, 56, 56, W - 112, 236, 18);
    ctx.fillStyle = '#0B3B3C';
    ctx.fill();
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(56, 286, W - 112, 6);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E8C97A';
    ctx.font = '700 22px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr
        ? 'الزاهد · موسوعة اليقين والرد على الشبهات · بطاقة الشبهة والجواب الحاسم'
        : 'Al-Zahid · Yaqeen & Answering Doubts · Official Proof Dossier',
      W / 2,
      112
    );

    ctx.fillStyle = '#FFFDF8';
    ctx.font = '700 36px "Amiri", "Noto Naskh Arabic", Georgia, serif';
    const titleText = article.title[locale] || article.title.en;
    const titleLines = wrapCanvasLines(ctx, titleText, W - 170).slice(0, 2);
    titleLines.forEach((ln, idx) => {
      ctx.fillText(ln, W / 2, 174 + idx * 46);
    });

    const rows = getYaqeenDossierRows(card, isAr);
    const padX = 64;
    const fullW = W - padX * 2;
    let cursorY = 320;

    rows.forEach((row, index) => {
      const isHighlight = index === 3 || index === 4;
      ctx.font = isHighlight
        ? '700 22px "Amiri", "Cairo", serif'
        : '600 20px "Cairo", "Tajawal", sans-serif';
      const maxLines = index === 2 ? 5 : 3;
      const lines = wrapCanvasLines(ctx, row.value, fullW - 48).slice(0, maxLines);
      const boxH = Math.max(98, 52 + lines.length * 32);
      if (cursorY + boxH > H - 120) return;

      drawRoundedRect(ctx, padX, cursorY, fullW, boxH, 16);
      ctx.fillStyle = isHighlight ? '#EFE6D2' : '#FFFDF8';
      ctx.fill();
      ctx.strokeStyle = isHighlight ? '#C49A45' : '#DECFA9';
      ctx.lineWidth = isHighlight ? 2 : 1.5;
      ctx.stroke();

      ctx.textAlign = isAr ? 'right' : 'left';
      const tx = isAr ? padX + fullW - 24 : padX + 24;
      ctx.fillStyle = '#8F6A20';
      ctx.font = '700 18px "Cairo", "Tajawal", sans-serif';
      ctx.fillText(row.label, tx, cursorY + 32);

      ctx.fillStyle = '#0F2B2C';
      ctx.font = isHighlight
        ? '700 22px "Amiri", "Cairo", serif'
        : '600 20px "Cairo", "Tajawal", sans-serif';
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, tx, cursorY + 66 + idx * 31);
      });

      cursorY += boxH + 16;
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#4B6060';
    ctx.font = '600 17px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr
        ? `التوثيق: ${article.sourceAttribution.ar}`
        : `Source: ${article.sourceAttribution[locale] || article.sourceAttribution.en}`,
      W / 2,
      H - 84
    );
    ctx.fillStyle = '#8F6A20';
    ctx.font = '700 17px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr
        ? 'موسوعة الزاهد للمعرفة الإسلامية · حوار العقل والإيمان'
        : 'Al-Zahid Islamic Knowledge Encyclopedia · Reason & Faith',
      W / 2,
      H - 52
    );

    return await new Promise<boolean>((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve(false);
          return;
        }
        triggerBlobDownload(blob, `alzahid-yaqeen-${article.id}.png`);
        resolve(true);
      }, 'image/png');
    });
  } catch {
    return false;
  }
}

export function printYaqeenDossier(
  article: YaqeenArticle,
  card: YaqeenDoubtDossierCard,
  locale: AppLocale,
  isAr: boolean
): void {
  const rows = getYaqeenDossierRows(card, isAr);
  const title = article.title[locale] || article.title.en;
  const fullAnswer = article.dialogueAnswer[locale] || article.dialogueAnswer.en;
  const scholar = article.scholarlyInsight[locale] || article.scholarlyInsight.en;
  const source = article.sourceAttribution[locale] || article.sourceAttribution.en;

  const rowsHtml = rows
    .map(
      (r) => `
      <div class="cell wide" style="margin-bottom:10px;">
        <div class="lbl">${escapeHtml(r.label)}</div>
        <div class="val">${escapeHtml(r.value)}</div>
      </div>`
    )
    .join('');

  const html = `
    <div class="sheet">
      <div class="sheet-head">
        <div class="kicker">${escapeHtml(
          isAr
            ? 'الزاهد · موسوعة اليقين والرد على الشبهات · بطاقة الشبهة والجواب الحاسم'
            : 'Al-Zahid · Yaqeen & Answering Doubts · Verified Proof Dossier'
        )}</div>
        <h1>${escapeHtml(title)}</h1>
      </div>
      <div style="padding:18px 22px;">
        ${rowsHtml}
        <div class="cell wide" style="margin-top:12px;margin-bottom:12px;">
          <div class="lbl">${escapeHtml(isAr ? 'البيان العقلي والعلمي الكامل' : 'Full Rational & Scientific Exposition')}</div>
          <div class="val" style="white-space:pre-line;">${escapeHtml(fullAnswer)}</div>
        </div>
        <div class="cell wide">
          <div class="lbl">${escapeHtml(isAr ? 'بيان العلماء والمفسرين' : 'Scholarly & Exegetical Insight')}</div>
          <div class="val">${escapeHtml(scholar)}</div>
        </div>
      </div>
      <div class="foot">
        <span>${escapeHtml(isAr ? `المصدر: ${source}` : `Source: ${source}`)}</span>
        <span>${escapeHtml(isAr ? 'موسوعة الزاهد · اليقين والبراهين' : 'Al-Zahid · Certainty & Proofs')}</span>
      </div>
    </div>`;

  printHtmlDocument(isAr ? `${title} — الزاهد` : `${title} — Al-Zahid`, html, isAr);
}
