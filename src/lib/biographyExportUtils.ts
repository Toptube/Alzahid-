import type {
  BiographyProfile,
  CompanionIdentityCard,
  GhazwahRecord,
  ShamailChapter,
} from '../data/seerahComprehensiveData';
import type { SeerahMilestone } from '../data/seerahTimelineData';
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

export interface CompanionIdentityRow {
  label: string;
  value: string;
  wide?: boolean;
}

export function getCompanionIdentityRows(
  identity: CompanionIdentityCard,
  isAr: boolean
): CompanionIdentityRow[] {
  return [
    {
      label: isAr ? 'الاسم الكامل والنسب' : 'Full Name & Lineage',
      value: isAr ? identity.fullNameAr : identity.fullNameEn,
      wide: true,
    },
    {
      label: isAr ? 'الكنية واللقب الشريف' : 'Kunyah & Honorific Title',
      value: isAr ? identity.kunyahAndTitleAr : identity.kunyahAndTitleEn,
    },
    {
      label: isAr ? 'المولد والوفاة' : 'Birth & Passing',
      value: isAr ? identity.birthDeathAr : identity.birthDeathEn,
    },
    {
      label: isAr ? 'السبق والإسلام' : 'Embrace of Islam & Early Standing',
      value: isAr ? identity.islamMilestoneAr : identity.islamMilestoneEn,
      wide: true,
    },
    {
      label: isAr ? 'أبرز الأدوار والمآثر' : 'Major Roles & Achievements',
      value: isAr ? identity.majorRoleAr : identity.majorRoleEn,
      wide: true,
    },
    {
      label: isAr ? 'شهادة النبي ﷺ ومكانته' : 'Prophetic Testimony & Virtue',
      value: isAr ? identity.prophetTestimonyAr : identity.prophetTestimonyEn,
      wide: true,
    },
  ];
}

function getGroupBannerAr(profile: BiographyProfile): string {
  if (profile.group === 'khulafa') return 'الزاهد · الخلفاء الراشدون · البطاقة التعريفية الموثّقة';
  if (profile.group === 'mothers') {
    return profile.id.startsWith('sahabiyyah-')
      ? 'الزاهد · الصحابيات الجليلات · البطاقة التعريفية الموثّقة'
      : 'الزاهد · أمهات المؤمنين · البطاقة التعريفية الموثّقة';
  }
  return 'الزاهد · الصحابة الكرام · البطاقة التعريفية الموثّقة';
}

function getGroupBannerEn(profile: BiographyProfile): string {
  if (profile.group === 'khulafa') return 'Al-Zahid · Rightly-Guided Caliphs · Official Identity Dossier';
  if (profile.group === 'mothers') {
    return profile.id.startsWith('sahabiyyah-')
      ? 'Al-Zahid · Noble Sahabiyyat · Official Identity Dossier'
      : 'Al-Zahid · Mothers of the Believers · Official Identity Dossier';
  }
  return 'Al-Zahid · The Noble Companions · Official Identity Dossier';
}

/**
 * Generates a high-resolution archival PNG Official Identity Card for any Companion,
 * Rightly-Guided Caliph, Mother of the Believers, or Noble Sahabiyyah.
 */
export async function downloadCompanionCardPng(
  profile: BiographyProfile,
  identity: CompanionIdentityCard,
  isAr: boolean
): Promise<boolean> {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const W = 1200;
    const H = 1520;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    ctx.direction = isAr ? 'rtl' : 'ltr';

    // Warm ivory parchment canvas
    ctx.fillStyle = '#F7F1E3';
    ctx.fillRect(0, 0, W, H);

    // Double archival gold frame
    ctx.strokeStyle = '#B8924A';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 26);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(184,146,74,0.45)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 42, 42, W - 84, H - 84, 20);
    ctx.stroke();

    // Deep petrol header banner
    drawRoundedRect(ctx, 56, 56, W - 112, 232, 18);
    ctx.fillStyle = '#0B3B3C';
    ctx.fill();

    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(56, 282, W - 112, 6);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E8C97A';
    ctx.font = '700 22px "Cairo", "Tajawal", "Amiri", sans-serif';
    ctx.fillText(isAr ? getGroupBannerAr(profile) : getGroupBannerEn(profile), W / 2, 112);

    ctx.fillStyle = '#FFFDF8';
    ctx.font = '700 44px "Amiri", "Noto Naskh Arabic", Georgia, serif';
    ctx.fillText(isAr ? profile.nameAr : profile.nameEn, W / 2, 180);

    ctx.fillStyle = '#DCE9E6';
    ctx.font = '600 23px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr
        ? `${profile.epithetAr}  ·  ${profile.eraAr}`
        : `${profile.epithetEn}  ·  ${profile.eraEn}`,
      W / 2,
      236
    );

    // Structured Identity Rows
    const rows = getCompanionIdentityRows(identity, isAr);
    const padX = 64;
    const gap = 16;
    const fullW = W - padX * 2;
    const halfW = (fullW - gap) / 2;
    let cursorY = 316;
    let i = 0;

    while (i < rows.length) {
      const row = rows[i];
      if (row.wide) {
        ctx.font = '600 21px "Cairo", "Tajawal", sans-serif';
        const lines = wrapCanvasLines(ctx, row.value, fullW - 44).slice(0, 3);
        const boxH = Math.max(88, 48 + lines.length * 30);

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
        lines.forEach((ln, idx) => {
          ctx.fillText(ln, tx, cursorY + 62 + idx * 30);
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
        const boxH = Math.max(96, 50 + maxLines * 28);

        const drawCell = (item: CompanionIdentityRow, lines: string[], x: number, w: number) => {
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
          ctx.fillText(item.label, tx, cursorY + 30);

          ctx.fillStyle = '#0F2B2C';
          ctx.font = '600 19.5px "Cairo", "Tajawal", sans-serif';
          lines.forEach((ln, idx) => {
            ctx.fillText(ln, tx, cursorY + 60 + idx * 28);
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

    // Concise Biography Summary Callout
    const summaryY = Math.min(cursorY + 6, H - 290);
    const summaryH = Math.min(168, H - summaryY - 118);
    if (summaryH >= 96) {
      drawRoundedRect(ctx, padX, summaryY, fullW, summaryH, 16);
      ctx.fillStyle = '#EFE6D2';
      ctx.fill();
      ctx.strokeStyle = '#C49A45';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = isAr ? 'right' : 'left';
      const sx = isAr ? padX + fullW - 24 : padX + 24;
      ctx.fillStyle = '#7A591D';
      ctx.font = '700 18px "Cairo", "Tajawal", sans-serif';
      ctx.fillText(isAr ? 'ملخص السيرة العطرة' : 'Biography Highlights', sx, summaryY + 32);

      ctx.fillStyle = '#0B3B3C';
      ctx.font = '600 20px "Cairo", "Tajawal", sans-serif';
      const sumLines = wrapCanvasLines(
        ctx,
        isAr ? profile.summaryAr : profile.summaryEn,
        fullW - 48
      ).slice(0, 3);
      sumLines.forEach((ln, idx) => {
        ctx.fillText(ln, sx, summaryY + 68 + idx * 30);
      });
    }

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#4B6060';
    ctx.font = '600 17px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr ? `المصدر المعتمد: ${profile.sourceAr}` : `Authenticated Source: ${profile.sourceEn}`,
      W / 2,
      H - 84
    );
    ctx.fillStyle = '#8F6A20';
    ctx.font = '700 17px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      isAr
        ? 'موسوعة الزاهد للمعرفة الإسلامية · السيرة النبوية والصحابة الكرام'
        : 'Al-Zahid Islamic Knowledge Encyclopedia · Prophetic Seerah & Companions',
      W / 2,
      H - 54
    );

    return await new Promise<boolean>((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve(false);
          return;
        }
        triggerBlobDownload(blob, `alzahid-${profile.id}-dossier.png`);
        resolve(true);
      }, 'image/png');
    });
  } catch {
    return false;
  }
}

/**
 * Generates a clean archival PNG card for any Seerah chapter, Shama'il chapter, or Ghazwah.
 */
export async function downloadSeerahEditorialPng(params: {
  filename: string;
  kicker: string;
  title: string;
  subtitle: string;
  body: string;
  quote?: string;
  source: string;
  isAr: boolean;
}): Promise<boolean> {
  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const W = 1200;
    const H = 1440;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    ctx.direction = params.isAr ? 'rtl' : 'ltr';
    ctx.fillStyle = '#F7F1E3';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#B8924A';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 26);
    ctx.stroke();

    drawRoundedRect(ctx, 56, 56, W - 112, 236, 18);
    ctx.fillStyle = '#0B3B3C';
    ctx.fill();
    ctx.fillStyle = '#D4AF37';
    ctx.fillRect(56, 286, W - 112, 6);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E8C97A';
    ctx.font = '700 22px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(params.kicker, W / 2, 114);

    ctx.fillStyle = '#FFFDF8';
    ctx.font = '700 38px "Amiri", "Noto Naskh Arabic", Georgia, serif';
    const titleLines = wrapCanvasLines(ctx, params.title, W - 180).slice(0, 2);
    titleLines.forEach((ln, idx) => {
      ctx.fillText(ln, W / 2, 174 + idx * 46);
    });

    ctx.fillStyle = '#DCE9E6';
    ctx.font = '600 21px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(params.subtitle, W / 2, 260);

    const padX = 72;
    const fullW = W - padX * 2;
    let y = 340;

    if (params.quote) {
      ctx.font = '700 26px "Amiri", "Noto Naskh Arabic", serif';
      const qLines = wrapCanvasLines(ctx, params.quote, fullW - 60).slice(0, 3);
      const qH = 56 + qLines.length * 40;
      drawRoundedRect(ctx, padX, y, fullW, qH, 16);
      ctx.fillStyle = '#EFE6D2';
      ctx.fill();
      ctx.strokeStyle = '#C49A45';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#0B3B3C';
      qLines.forEach((ln, idx) => {
        ctx.fillText(ln, W / 2, y + 48 + idx * 40);
      });
      y += qH + 28;
    }

    drawRoundedRect(ctx, padX, y, fullW, H - y - 140, 18);
    ctx.fillStyle = '#FFFDF8';
    ctx.fill();
    ctx.strokeStyle = '#DECFA9';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = params.isAr ? 'right' : 'left';
    const tx = params.isAr ? padX + fullW - 34 : padX + 34;
    ctx.fillStyle = '#0F2B2C';
    ctx.font = '600 24px "Cairo", "Tajawal", sans-serif';
    const bodyLines = wrapCanvasLines(ctx, params.body.replace(/\n+/g, ' '), fullW - 68).slice(0, 16);
    bodyLines.forEach((ln, idx) => {
      ctx.fillText(ln, tx, y + 52 + idx * 38);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#4B6060';
    ctx.font = '600 18px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(params.source, W / 2, H - 84);
    ctx.fillStyle = '#8F6A20';
    ctx.font = '700 18px "Cairo", "Tajawal", sans-serif';
    ctx.fillText(
      params.isAr ? 'موسوعة الزاهد للمعرفة الإسلامية' : 'Al-Zahid Islamic Knowledge Encyclopedia',
      W / 2,
      H - 52
    );

    return await new Promise<boolean>((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve(false);
          return;
        }
        triggerBlobDownload(blob, params.filename);
        resolve(true);
      }, 'image/png');
    });
  } catch {
    return false;
  }
}

export function printCompanionDossier(
  profile: BiographyProfile,
  identity: CompanionIdentityCard,
  isAr: boolean
): void {
  const rows = getCompanionIdentityRows(identity, isAr);
  const cellsHtml = rows
    .map(
      (r) => `
      <div class="cell ${r.wide ? 'wide' : ''}">
        <div class="lbl">${escapeHtml(r.label)}</div>
        <div class="val">${escapeHtml(r.value)}</div>
      </div>`
    )
    .join('');

  const highlightsHtml = (isAr ? profile.highlightsAr : profile.highlightsEn)
    .map((h) => `<li style="margin-bottom:6px;line-height:1.7;">${escapeHtml(h)}</li>`)
    .join('');

  const html = `
    <div class="sheet">
      <div class="sheet-head">
        <div class="kicker">${escapeHtml(isAr ? getGroupBannerAr(profile) : getGroupBannerEn(profile))}</div>
        <h1>${escapeHtml(isAr ? profile.nameAr : profile.nameEn)}</h1>
        <p class="sub">${escapeHtml(
          isAr ? `${profile.epithetAr} · ${profile.eraAr}` : `${profile.epithetEn} · ${profile.eraEn}`
        )}</p>
      </div>
      <div class="grid">${cellsHtml}</div>
      <div class="cell wide" style="margin:0 22px 14px;">
        <div class="lbl">${escapeHtml(isAr ? 'السيرة الكاملة الموثّقة' : 'Verified Biography')}</div>
        <div class="val">${escapeHtml(isAr ? profile.biographyAr : profile.biographyEn)}</div>
      </div>
      <div class="cell wide" style="margin:0 22px 16px;">
        <div class="lbl">${escapeHtml(isAr ? 'أبرز المواقف والدروس الخالدة' : 'Enduring Highlights & Lessons')}</div>
        <ul style="margin:6px 0 0;padding-inline-start:18px;font-size:13px;color:#0F2B2C;">${highlightsHtml}</ul>
      </div>
      <div class="foot">
        <span>${escapeHtml(isAr ? `المصدر: ${profile.sourceAr}` : `Source: ${profile.sourceEn}`)}</span>
        <span>${escapeHtml(isAr ? 'موسوعة الزاهد · سيرة موثّقة' : 'Al-Zahid Encyclopedia')}</span>
      </div>
    </div>`;

  printHtmlDocument(
    isAr ? `بطاقة تعريف وسيرة ${profile.nameAr} — الزاهد` : `${profile.nameEn} Dossier — Al-Zahid`,
    html,
    isAr
  );
}

export function printSeerahChapter(chapter: SeerahMilestone, isAr: boolean): void {
  const lessonsHtml = (isAr ? chapter.lessonsAr : chapter.lessonsEn)
    .map((l) => `<li style="margin-bottom:6px;line-height:1.7;">${escapeHtml(l)}</li>`)
    .join('');

  const verseHtml = chapter.quranVerse
    ? `<div class="verse-box">
         <div class="verse-text">﴿${escapeHtml(chapter.quranVerse.arabicText)}﴾</div>
         <div class="verse-ref">${escapeHtml(
           isAr ? chapter.quranVerse.referenceAr : chapter.quranVerse.referenceEn
         )}</div>
       </div>`
    : '';

  const html = `
    <div class="sheet">
      <div class="sheet-head">
        <div class="kicker">${escapeHtml(
          isAr ? 'الزاهد · كتاب السيرة النبوية ٦٣ عاماً' : 'Al-Zahid · Prophetic Seerah (63 Years)'
        )}</div>
        <h1>${escapeHtml(isAr ? chapter.titleAr : chapter.titleEn)}</h1>
        <p class="sub">${escapeHtml(
          isAr
            ? `${chapter.yearLabelAr} · ${chapter.locationAr}`
            : `${chapter.yearLabelEn} · ${chapter.locationEn}`
        )}</p>
      </div>
      <div style="padding:18px 22px 4px;">
        ${verseHtml}
        <div class="cell wide" style="margin-bottom:14px;">
          <div class="lbl">${escapeHtml(isAr ? 'السرد الموثّق' : 'Verified Narrative')}</div>
          <div class="val" style="white-space:pre-line;">${escapeHtml(
            isAr ? chapter.summaryAr : chapter.summaryEn
          )}</div>
        </div>
        <div class="cell wide" style="margin-bottom:16px;">
          <div class="lbl">${escapeHtml(
            isAr ? 'الوقائع والمرتكزات التاريخية والشرعية' : 'Historical & Juristic Foundations'
          )}</div>
          <ul style="margin:6px 0 0;padding-inline-start:18px;font-size:13px;color:#0F2B2C;">${lessonsHtml}</ul>
        </div>
      </div>
      <div class="foot">
        <span>${escapeHtml(isAr ? `المصدر: ${chapter.sourceAr}` : `Source: ${chapter.sourceEn}`)}</span>
        <span>${escapeHtml(isAr ? 'موسوعة الزاهد' : 'Al-Zahid')}</span>
      </div>
    </div>`;

  printHtmlDocument(isAr ? `${chapter.titleAr} — الزاهد` : `${chapter.titleEn} — Al-Zahid`, html, isAr);
}

export function printShamailChapter(item: ShamailChapter, isAr: boolean): void {
  const html = `
    <div class="sheet">
      <div class="sheet-head">
        <div class="kicker">${escapeHtml(
          isAr
            ? 'الزاهد · كتاب الشمائل المحمدية للإمام الترمذي'
            : 'Al-Zahid · Al-Shama’il al-Muhammadiyyah (Imam al-Tirmidhi)'
        )}</div>
        <h1>${escapeHtml(isAr ? item.titleAr : item.titleEn)}</h1>
      </div>
      <div style="padding:18px 22px;">
        <div class="cell wide" style="margin-bottom:14px;">
          <div class="lbl">${escapeHtml(isAr ? 'بيان الباب الموثّق' : 'Chapter Exposition')}</div>
          <div class="val">${escapeHtml(isAr ? item.summaryAr : item.summaryEn)}</div>
        </div>
        <div class="verse-box" style="margin:0 0 14px;">
          <div class="val" style="font-weight:700;color:#0B3B3C;">${escapeHtml(
            isAr ? item.evidenceAr : item.evidenceEn
          )}</div>
        </div>
      </div>
      <div class="foot">
        <span>${escapeHtml(isAr ? `المصدر: ${item.sourceAr}` : `Source: ${item.sourceEn}`)}</span>
        <span>${escapeHtml(isAr ? 'موسوعة الزاهد' : 'Al-Zahid')}</span>
      </div>
    </div>`;

  printHtmlDocument(isAr ? `${item.titleAr} — الزاهد` : `${item.titleEn} — Al-Zahid`, html, isAr);
}

export function printGhazwahRecord(item: GhazwahRecord, isAr: boolean): void {
  const lessonsHtml = (isAr ? item.lessonsAr : item.lessonsEn)
    .map((l) => `<li style="margin-bottom:6px;line-height:1.7;">${escapeHtml(l)}</li>`)
    .join('');

  const html = `
    <div class="sheet">
      <div class="sheet-head">
        <div class="kicker">${escapeHtml(
          isAr ? 'الزاهد · الغزوات والمشاهد النبوية الكبرى' : 'Al-Zahid · Major Prophetic Expeditions'
        )}</div>
        <h1>${escapeHtml(isAr ? item.nameAr : item.nameEn)}</h1>
        <p class="sub">${escapeHtml(
          isAr ? `${item.yearAr} · ${item.locationAr}` : `${item.yearEn} · ${item.locationEn}`
        )}</p>
      </div>
      <div style="padding:18px 22px;">
        <div class="cell wide" style="margin-bottom:14px;">
          <div class="lbl">${escapeHtml(isAr ? 'ملخص المشهد والوقائع' : 'Historical Account')}</div>
          <div class="val">${escapeHtml(isAr ? item.summaryAr : item.summaryEn)}</div>
        </div>
        <div class="cell wide" style="margin-bottom:14px;">
          <div class="lbl">${escapeHtml(isAr ? 'الدروس القيادية والتربوية' : 'Leadership & Spiritual Lessons')}</div>
          <ul style="margin:6px 0 0;padding-inline-start:18px;font-size:13px;color:#0F2B2C;">${lessonsHtml}</ul>
        </div>
      </div>
      <div class="foot">
        <span>${escapeHtml(isAr ? `المصدر: ${item.sourceAr}` : `Source: ${item.sourceEn}`)}</span>
        <span>${escapeHtml(isAr ? 'موسوعة الزاهد' : 'Al-Zahid')}</span>
      </div>
    </div>`;

  printHtmlDocument(isAr ? `${item.nameAr} — الزاهد` : `${item.nameEn} — Al-Zahid`, html, isAr);
}
