import type { WeeklyFamilyChallengeDef } from './familyChallengeService';

interface FamilyCertificateParams {
  familyTitle: string;
  challenge: WeeklyFamilyChallengeDef;
  completedNames: string[];
  totalWeeks: number;
  isAr: boolean;
}

/**
 * Generates a high-resolution (1600x1120) emerald-and-gold "Family Stars"
 * Weekly Certificate PNG completely offline via HTML5 Canvas, ready for
 * WhatsApp sharing or printing.
 */
export async function renderFamilyStarsCertificatePng(
  params: FamilyCertificateParams
): Promise<Blob | null> {
  const { familyTitle, challenge, completedNames, totalWeeks, isAr } = params;
  const W = 1600;
  const H = 1120;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Warm parchment background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#FDFBF4');
  bg.addColorStop(0.55, '#F8F1E1');
  bg.addColorStop(1, '#EFE4CB');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative emerald corner wash
  const glow = ctx.createRadialGradient(W / 2, H * 0.25, 40, W / 2, H * 0.25, 680);
  glow.addColorStop(0, 'rgba(45, 90, 39, 0.08)');
  glow.addColorStop(1, 'rgba(45, 90, 39, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Outer deep-emerald border + inner gold double frame
  ctx.strokeStyle = '#184031';
  ctx.lineWidth = 18;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  ctx.strokeStyle = '#C9A24B';
  ctx.lineWidth = 4;
  ctx.strokeRect(62, 62, W - 124, H - 124);

  ctx.strokeStyle = 'rgba(201, 162, 75, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(76, 76, W - 152, H - 152);

  // Try loading the new trimmed transparent Al-Zahid logo at top center
  const logoSrc = isAr ? '/assets/brand/logo-ar.webp' : '/assets/brand/logo-en.webp';
  try {
    const logoImg = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = logoSrc;
    });
    const targetH = 108;
    const targetW = Math.round((logoImg.width / Math.max(1, logoImg.height)) * targetH);
    ctx.drawImage(logoImg, (W - targetW) / 2, 104, targetW, targetH);
  } catch {
    // Fallback text emblem if logo fails to load
    ctx.fillStyle = '#184031';
    ctx.font = 'bold 48px Cairo, Amiri, serif';
    ctx.textAlign = 'center';
    ctx.fillText(isAr ? 'الزاهد' : 'Alzahed', W / 2, 175);
  }

  ctx.textAlign = 'center';
  ctx.direction = isAr ? 'rtl' : 'ltr';

  // Certificate Kicker Ribbon
  ctx.fillStyle = '#9A6F1C';
  ctx.font = '700 28px Cairo, system-ui, sans-serif';
  ctx.fillText(
    isAr ? '★ شهادة شكر وتقدير أسبوعية — نجوم العيلة ★' : '★ Weekly Family Stars Certificate of Honor ★',
    W / 2,
    264
  );

  // Main Family Title
  ctx.fillStyle = '#143A2C';
  ctx.font = '800 56px Amiri, Cairo, serif';
  ctx.fillText(familyTitle || (isAr ? 'عائلتنا الكريمة' : 'Our Blessed Family'), W / 2, 344);

  // Gold divider rule
  ctx.strokeStyle = '#C9A24B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 280, 382);
  ctx.lineTo(W / 2 + 280, 382);
  ctx.stroke();

  // Body appreciation copy
  ctx.fillStyle = '#2B251D';
  ctx.font = '600 30px Cairo, system-ui, sans-serif';
  ctx.fillText(
    isAr
      ? 'تُمنح هذه الشهادة تقديراً لتعاون الأسرة وإتمامها تحدي الأسبوع بنجاح:'
      : 'Presented with gratitude in recognition of completing this week’s family challenge:',
    W / 2,
    444
  );

  // Highlighted Challenge Box
  const boxX = 190;
  const boxY = 478;
  const boxW = W - 380;
  const boxH = 148;
  ctx.fillStyle = '#184031';
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 24);
  ctx.fill();

  ctx.strokeStyle = '#C9A24B';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#F5DFAA';
  ctx.font = '800 36px Cairo, system-ui, sans-serif';
  ctx.fillText(
    `${challenge.emoji} ${isAr ? challenge.titleAr : challenge.titleEn}`,
    W / 2,
    boxY + 64
  );

  ctx.fillStyle = '#FAF6EC';
  ctx.font = '600 23px Cairo, system-ui, sans-serif';
  ctx.fillText(isAr ? challenge.rewardAr : challenge.rewardEn, W / 2, boxY + 114);

  // Participating Family Stars List
  ctx.fillStyle = '#184031';
  ctx.font = '700 28px Cairo, system-ui, sans-serif';
  ctx.fillText(
    isAr ? 'نجوم هذا الأسبوع المشاركون:' : 'Participating Family Stars:',
    W / 2,
    690
  );

  const namesLine =
    completedNames.length > 0
      ? completedNames.join(isAr ? '  ★  ' : '  ★  ')
      : isAr
        ? 'جميع أفراد الأسرة الكرام'
        : 'All Beloved Family Members';

  ctx.fillStyle = '#7A5410';
  ctx.font = '800 32px Cairo, system-ui, sans-serif';
  // Wrap cleanly if many names
  const maxWidth = W - 260;
  if (ctx.measureText(namesLine).width <= maxWidth) {
    ctx.fillText(namesLine, W / 2, 748);
  } else {
    const mid = Math.ceil(completedNames.length / 2);
    ctx.fillText(completedNames.slice(0, mid).join('  ★  '), W / 2, 742);
    ctx.fillText(completedNames.slice(mid).join('  ★  '), W / 2, 792);
  }

  // Warm Closing Blessing & Date Stamp
  const dateStr = new Intl.DateTimeFormat(isAr ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  ctx.fillStyle = '#3E4A42';
  ctx.font = '600 24px Cairo, system-ui, sans-serif';
  ctx.fillText(
    isAr
      ? 'بارك الله في بيتكم وجمعكم دوماً على الخير والقرآن والبرّ'
      : 'May Allah bless your home and gather you always upon goodness & faith',
    W / 2,
    902
  );

  ctx.fillStyle = '#7C6C54';
  ctx.font = '600 21px Cairo, system-ui, sans-serif';
  const streakNote =
    totalWeeks > 0
      ? isAr
        ? ` · سجل الأسرة: ${totalWeeks} أسابيع من الخير`
        : ` · Family Streak: ${totalWeeks} weeks`
      : '';
  ctx.fillText(
    `${isAr ? 'عالم الزاهد — شجرة العيلة' : 'Alzahed — Family Tree'} · ${dateStr}${streakNote}`,
    W / 2,
    975
  );

  return await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
  });
}
