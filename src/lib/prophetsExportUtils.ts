import type { ProphetEntry } from '../data/prophetsEncyclopediaData';
import type { ProphetIdentityRecord } from '../data/prophetsDeepNarratives';
import { formatDigits } from './arabicDigits';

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

/**
 * Print an HTML document safely inside an AI Studio iframe using a hidden iframe
 * (never uses window.open or window.alert).
 */
export function printHtmlDocument(title: string, bodyHtml: string, isRtl: boolean): void {
  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.style.opacity = '0';
  iframe.style.pointerEvents = 'none';

  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }

  const fullHtml = `<!DOCTYPE html>
<html lang="${isRtl ? 'ar' : 'en'}" dir="${isRtl ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    @page { size: A4; margin: 12mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 16px;
      background: #FBF7EE;
      color: #0E2526;
      font-family: 'Amiri', 'Noto Naskh Arabic', 'Cairo', 'Tajawal', Georgia, serif;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #FFFDF8;
      border: 2px solid #B8924A;
      border-radius: 14px;
      overflow: hidden;
    }
    .sheet-head {
      background: #0B3B3C;
      color: #FBF7EE;
      padding: 20px 24px;
      border-bottom: 3px solid #D4AF37;
    }
    .kicker {
      font-size: 12px;
      color: #E8C97A;
      font-weight: 700;
      margin-bottom: 6px;
    }
    h1 {
      margin: 0;
      font-size: 24px;
      line-height: 1.35;
    }
    .sub {
      margin: 6px 0 0;
      font-size: 13px;
      color: #DCE9E6;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      padding: 18px 22px;
    }
    .cell {
      border: 1px solid #DFD3B8;
      background: #FAF5E8;
      border-radius: 10px;
      padding: 10px 12px;
      break-inside: avoid;
    }
    .cell.wide {
      grid-column: 1 / -1;
    }
    .lbl {
      font-size: 11px;
      font-weight: 700;
      color: #8A6522;
      margin-bottom: 4px;
    }
    .val {
      font-size: 13.5px;
      font-weight: 600;
      color: #0F2B2C;
      line-height: 1.65;
    }
    .verse-box {
      margin: 0 22px 16px;
      padding: 14px 18px;
      border: 1px solid #C9A45C;
      border-radius: 10px;
      background: #F4ECDA;
      text-align: center;
    }
    .verse-text {
      font-size: 18px;
      line-height: 2;
      color: #0B3B3C;
      font-weight: 700;
    }
    .verse-ref {
      margin-top: 6px;
      font-size: 12px;
      color: #7A5A1E;
      font-weight: 700;
    }
    .foot {
      padding: 12px 22px;
      border-top: 1px solid #DFD3B8;
      background: #F5EFE0;
      font-size: 11.5px;
      color: #465B5B;
      display: flex;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .tree-frame {
      padding: 12px;
      text-align: center;
      background: #FBF7EE;
    }
    .tree-frame svg {
      width: 100%;
      height: auto;
      max-height: 245mm;
      display: block;
      margin: 0 auto;
    }
  </style>
</head>
<body>${bodyHtml}</body>
</html>`;

  doc.open();
  doc.write(fullHtml);
  doc.close();

  window.setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } catch {
      // ignore sandbox print restrictions
    }
    window.setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 3000);
  }, 350);
}

/**
 * Serialize an SVG element and rasterize it into a crisp high-resolution PNG download.
 */
export async function downloadSvgElementAsPng(
  svgEl: SVGSVGElement,
  filename: string,
  width = 1680,
  height = 1980
): Promise<boolean> {
  try {
    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
    clone.setAttribute('width', String(width));
    clone.setAttribute('height', String(height));

    const styleEl = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    styleEl.textContent = `
      text { font-family: 'Amiri', 'Cairo', 'Tajawal', 'Noto Naskh Arabic', serif; }
    `;
    clone.insertBefore(styleEl, clone.firstChild);

    const serialized = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.crossOrigin = 'anonymous';

    const loaded = await new Promise<boolean>((resolve) => {
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = url;
    });

    if (!loaded) {
      URL.revokeObjectURL(url);
      return false;
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      URL.revokeObjectURL(url);
      return false;
    }

    ctx.fillStyle = '#F8F2E4';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    URL.revokeObjectURL(url);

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

export interface IdentityRow {
  label: string;
  value: string;
  wide?: boolean;
}

export function getProphetIdentityRows(
  prophet: ProphetEntry,
  identity: ProphetIdentityRecord,
  isAr: boolean
): IdentityRow[] {
  const mentionsText = isAr
    ? `${formatDigits(prophet.mentionsInQuran, true)} مرة بالاسم الصريح في القرآن الكريم`
    : `${prophet.mentionsInQuran} explicit mentions in the Holy Quran`;

  const bookText = isAr
    ? prophet.revealedBookAr || 'رسالة التوحيد والشريعة الموحى بها من الله تعالى'
    : prophet.revealedBookEn || 'Divine revelation and guidance of pure monotheism';

  return [
    {
      label: isAr ? 'الاسم الكامل واللقب الشريف' : 'Full Name & Honorific Title',
      value: isAr ? `${identity.fullNameAr} — ${prophet.titleAr}` : `${identity.fullNameEn} — ${prophet.titleEn}`,
      wide: true,
    },
    {
      label: isAr ? 'الأب' : 'Father',
      value: isAr ? identity.fatherAr : identity.fatherEn,
    },
    {
      label: isAr ? 'الأم' : 'Mother',
      value: isAr ? identity.motherAr : identity.motherEn,
    },
    {
      label: isAr ? 'النسب والقبيلة' : 'Lineage & Tribe',
      value: isAr ? identity.tribeOrLineageAr : identity.tribeOrLineageEn,
      wide: true,
    },
    {
      label: isAr ? 'الزوجات' : 'Spouses',
      value: isAr ? identity.spousesAr : identity.spousesEn,
    },
    {
      label: isAr ? 'الأبناء والذرية' : 'Children & Descendants',
      value: isAr ? identity.childrenAr : identity.childrenEn,
    },
    {
      label: isAr ? 'موطن المولد' : 'Birthplace',
      value: isAr ? identity.birthPlaceAr : identity.birthPlaceEn,
    },
    {
      label: isAr ? 'العمر ومدة الدعوة' : 'Lifespan & Mission',
      value: isAr ? identity.lifespanOrMissionAr : identity.lifespanOrMissionEn,
    },
    {
      label: isAr ? 'القوم وموطن البعثة' : 'Nation & Region of Mission',
      value: isAr ? `${prophet.nationAr} · ${prophet.regionAr}` : `${prophet.nationEn} · ${prophet.regionEn}`,
    },
    {
      label: isAr ? 'موطن الوفاة والمدفن' : 'Passing & Resting Place',
      value: isAr ? identity.deathPlaceAr : identity.deathPlaceEn,
    },
    {
      label: isAr ? 'الكتاب المنزّل / الصحف' : 'Revealed Scripture',
      value: bookText,
    },
    {
      label: isAr ? 'الذكر في القرآن الكريم' : 'Mentions in the Quran',
      value: mentionsText,
    },
  ];
}

/**
 * Render an archival HD PNG Official Prophet Identity Card and download it directly.
 */
export async function downloadProphetIdentityCardPng(
  prophet: ProphetEntry,
  identity: ProphetIdentityRecord,
  isAr: boolean
): Promise<boolean> {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const W = 1200;
    const H = 1680;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const dir: CanvasDirection = isAr ? 'rtl' : 'ltr';
    ctx.direction = dir;

    // 1. Warm ivory parchment canvas
    ctx.fillStyle = '#F7F1E3';
    ctx.fillRect(0, 0, W, H);

    // 2. Outer archival gold double-frame
    ctx.strokeStyle = '#B8924A';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 26);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(184,146,74,0.45)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 42, 42, W - 84, H - 84, 20);
    ctx.stroke();

    // 3. Deep petrol header banner
    ctx.save();
    drawRoundedRect(ctx, 56, 56, W - 112, 236, 18);
    ctx.fillStyle = '#0B3B3C';
    ctx.fill();
    ctx.restore();

    // Gold accent bottom bar of header
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(56, 286, W - 112, 6);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E8C97A';
    ctx.font = '700 22px "Cairo", "Tajawal", "Amiri", sans-serif';
    ctx.fillText(
      isAr
        ? 'الزاهد · موسوعة الأنبياء والرسل الكرام · البطاقة التعريفية الموثّقة'
        : 'Al-Zahid · Encyclopedia of the Prophets · Authenticated Identity Dossier',
      W / 2,
      112
    );

    ctx.fillStyle = '#FFFDF8';
    ctx.font = '700 48px "Amiri", "Noto Naskh Arabic", Georgia, serif';
    ctx.fillText(
      isAr ? `${prophet.nameAr} ${prophet.honorificAr}` : `${prophet.nameEn} (${prophet.honorificEn})`,
      W / 2,
      184
    );

    ctx.fillStyle = '#DCE9E6';
    ctx.font = '600 24px "Cairo", "Tajawal", sans-serif';
    const subLine = prophet.isUlulAzm
      ? isAr
        ? `${prophet.titleAr}  ·  من أولي العزم الخمسة من الرسل`
        : `${prophet.titleEn}  ·  Ulul-Azm (Messenger of Firm Resolve)`
      : isAr
        ? `${prophet.titleAr}  ·  النبي رقم ${formatDigits(prophet.order, true)} من ٢٥ نبياً في القرآن`
        : `${prophet.titleEn}  ·  Prophet #${prophet.order} of 25 in the Holy Quran`;
    ctx.fillText(subLine, W / 2, 240);

    // 4. Structured 2-column identity dossier cards
    const rows = getProphetIdentityRows(prophet, identity, isAr);
    const padX = 64;
    const gap = 16;
    const fullW = W - padX * 2;
    const halfW = (fullW - gap) / 2;

    let cursorY = 320;
    let i = 0;

    while (i < rows.length) {
      const row = rows[i];
      if (row.wide) {
        ctx.font = '600 22px "Cairo", "Tajawal", sans-serif';
        const lines = wrapCanvasLines(ctx, row.value, fullW - 44);
        const boxH = Math.max(82, 46 + lines.length * 30);

        drawRoundedRect(ctx, padX, cursorY, fullW, boxH, 14);
        ctx.fillStyle = '#FFFDF8';
        ctx.fill();
        ctx.strokeStyle = '#DECFA9';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = isAr ? 'right' : 'left';
        const tx = isAr ? padX + fullW - 22 : padX + 22;

        ctx.fillStyle = '#8F6A20';
        ctx.font = '700 18px "Cairo", "Tajawal", sans-serif';
        ctx.fillText(row.label, tx, cursorY + 30);

        ctx.fillStyle = '#0F2B2C';
        ctx.font = '600 21px "Cairo", "Tajawal", sans-serif';
        lines.slice(0, 3).forEach((ln, idx) => {
          ctx.fillText(ln, tx, cursorY + 60 + idx * 29);
        });

        cursorY += boxH + 14;
        i += 1;
      } else {
        const leftItem = rows[i];
        const rightItem = rows[i + 1] && !rows[i + 1].wide ? rows[i + 1] : null;

        ctx.font = '600 20px "Cairo", "Tajawal", sans-serif';
        const linesA = wrapCanvasLines(ctx, leftItem.value, halfW - 36).slice(0, 3);
        const linesB = rightItem ? wrapCanvasLines(ctx, rightItem.value, halfW - 36).slice(0, 3) : [];
        const maxLines = Math.max(linesA.length, linesB.length, 1);
        const boxH = Math.max(92, 48 + maxLines * 28);

        const drawCell = (item: IdentityRow, lines: string[], x: number, w: number) => {
          drawRoundedRect(ctx, x, cursorY, w, boxH, 14);
          ctx.fillStyle = '#FFFDF8';
          ctx.fill();
          ctx.strokeStyle = '#DECFA9';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.textAlign = isAr ? 'right' : 'left';
          const tx = isAr ? x + w - 18 : x + 18;
          ctx.fillStyle = '#8F6A20';
          ctx.font = '700 17px "Cairo", "Tajawal", sans-serif';
          ctx.fillText(item.label, tx, cursorY + 29);

          ctx.fillStyle = '#0F2B2C';
          ctx.font = '600 19.5px "Cairo", "Tajawal", sans-serif';
          lines.forEach((ln, idx) => {
            ctx.fillText(ln, tx, cursorY + 58 + idx * 27);
          });
        };

        if (rightItem) {
          const xFirst = isAr ? padX + halfW + gap : padX;
          const xSecond = isAr ? padX : padX + halfW + gap;
          drawCell(leftItem, linesA, xFirst, halfW);
          drawCell(rightItem, linesB, xSecond, halfW);
          i += 2;
        } else {
          drawCell(leftItem, linesA, padX, fullW);
          i += 1;
        }

        cursorY += boxH + 14;
      }
    }

    // 5. Quranic Signature Verse Callout
    const verseY = Math.min(cursorY + 8, H - 270);
    const verseH = 148;
    drawRoundedRect(ctx, padX, verseY, fullW, verseH, 16);
    ctx.fillStyle = '#EFE6D2';
    ctx.fill();
    ctx.strokeStyle = '#C49A45';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0B3B3C';
    ctx.font = '700 28px "Amiri", "Noto Naskh Arabic", serif';
    const verseWrapped = wrapCanvasLines(ctx, `﴿${prophet.quranVerse.arabicText}﴾`, fullW - 70).slice(0, 2);
    verseWrapped.forEach((ln, idx) => {
      ctx.fillText(ln, W / 2, verseY + 54 + idx * 42);
    });

    ctx.fillStyle = '#7A591D';
    ctx.font = '700 18px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr ? prophet.quranVerse.referenceAr : prophet.quranVerse.referenceEn,
      W / 2,
      verseY + verseH - 18
    );

    // 6. Verified Classical Citation Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#4B6060';
    ctx.font = '600 17px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr
        ? `المصادر المعتمدة: ${prophet.classicalSourceAr}`
        : `Authenticated Sources: ${prophet.classicalSourceEn}`,
      W / 2,
      H - 84
    );
    ctx.fillStyle = '#8F6A20';
    ctx.font = '700 17px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr ? 'موسوعة الزاهد للمعرفة الإسلامية · بطاقة مرجعية موثّقة' : 'Al-Zahid Islamic Knowledge Encyclopedia · Verified Dossier',
      W / 2,
      H - 54
    );

    return await new Promise<boolean>((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve(false);
          return;
        }
        triggerBlobDownload(blob, `alzahid-prophet-${prophet.id}-identity.png`);
        resolve(true);
      }, 'image/png');
    });
  } catch {
    return false;
  }
}

export function printProphetIdentityCard(
  prophet: ProphetEntry,
  identity: ProphetIdentityRecord,
  isAr: boolean
): void {
  const rows = getProphetIdentityRows(prophet, identity, isAr);
  const cellsHtml = rows
    .map(
      (r) => `
      <div class="cell ${r.wide ? 'wide' : ''}">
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
            ? 'الزاهد · موسوعة الأنبياء والرسل الكرام · البطاقة التعريفية الموثّقة'
            : 'Al-Zahid · Encyclopedia of the Prophets · Verified Identity Card'
        )}</div>
        <h1>${escapeHtml(
          isAr ? `${prophet.nameAr} ${prophet.honorificAr}` : `${prophet.nameEn} (${prophet.honorificEn})`
        )}</h1>
        <p class="sub">${escapeHtml(
          isAr
            ? `${prophet.titleAr}${prophet.isUlulAzm ? ' · من أولي العزم الخمسة' : ''}`
            : `${prophet.titleEn}${prophet.isUlulAzm ? ' · Messenger of Firm Resolve' : ''}`
        )}</p>
      </div>
      <div class="grid">${cellsHtml}</div>
      <div class="verse-box">
        <div class="verse-text">﴿${escapeHtml(prophet.quranVerse.arabicText)}﴾</div>
        <div class="verse-ref">${escapeHtml(
          isAr ? prophet.quranVerse.referenceAr : prophet.quranVerse.referenceEn
        )}</div>
      </div>
      <div class="foot">
        <span>${escapeHtml(isAr ? `المصدر: ${prophet.classicalSourceAr}` : `Source: ${prophet.classicalSourceEn}`)}</span>
        <span>${escapeHtml(isAr ? 'موسوعة الزاهد · نص موثّق' : 'Al-Zahid Encyclopedia')}</span>
      </div>
    </div>`;

  printHtmlDocument(
    isAr ? `بطاقة تعريف ${prophet.nameAr} — الزاهد` : `${prophet.nameEn} Identity Card — Al-Zahid`,
    html,
    isAr
  );
}

export function printProphetsTreeSvg(svgEl: SVGSVGElement, isAr: boolean): void {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.removeAttribute('style');
  const serialized = new XMLSerializer().serializeToString(clone);

  const html = `
    <div class="sheet">
      <div class="sheet-head">
        <div class="kicker">${escapeHtml(
          isAr
            ? 'الزاهد · موسوعة الأنبياء والرسل الكرام'
            : 'Al-Zahid · Encyclopedia of the Prophets'
        )}</div>
        <h1>${escapeHtml(
          isAr
            ? 'شجرة النبوة الشريفة — ٢٥ نبياً ورسولاً من الجذور إلى خاتم النبيين ﷺ'
            : 'The Prophetic Tree — 25 Quranic Prophets from Roots to the Final Seal ﷺ'
        )}</h1>
        <p class="sub">${escapeHtml(
          isAr
            ? 'مرتبة من أصل البشرية آدم عليه السلام في الجذور صعوداً عبر نوح وإبراهيم وإسماعيل وإسحاق حتى خاتم النبيين محمد ﷺ'
            : 'Ascending from Adam in the roots through Nuh, Ibrahim, Isma‘il & Ishaq to the Seal of Prophets Muhammad ﷺ'
        )}</p>
      </div>
      <div class="tree-frame">${serialized}</div>
      <div class="foot">
        <span>${escapeHtml(
          isAr
            ? 'موثّق من القرآن الكريم وقصص الأنبياء لابن كثير وتاريخ الطبري'
            : 'Authenticated from the Holy Quran, Ibn Kathir & Al-Tabari'
        )}</span>
        <span>${escapeHtml(isAr ? 'الزاهد | Al-Zahid' : 'Al-Zahid')}</span>
      </div>
    </div>`;

  printHtmlDocument(
    isAr ? 'شجرة النبوة الشريفة — الزاهد' : 'The Prophetic Tree — Al-Zahid',
    html,
    isAr
  );
}
