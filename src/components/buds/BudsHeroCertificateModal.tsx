import React, { useEffect, useRef, useState } from 'react';
import { Award, Camera, Download, Printer, Share2, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GRANDPA_HEAD_ICON_URL } from '../../data/budsBedtimeTalesData';
import { formatDigits } from '../../lib/arabicDigits';
import {
  downloadMediaBlobOnly,
  shareOrDownloadMediaFile,
} from '../../lib/storyMediaExporter';

interface BudsHeroCertificateModalProps {
  open: boolean;
  onClose: () => void;
  defaultChildName: string;
  completedCount: number;
  totalStories: number;
  latestStoryTitle?: string;
}

function loadImgSafe(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const t = window.setTimeout(() => resolve(null), 4000);
    img.onload = () => {
      window.clearTimeout(t);
      resolve(img);
    };
    img.onerror = () => {
      window.clearTimeout(t);
      resolve(null);
    };
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export const BudsHeroCertificateModal: React.FC<BudsHeroCertificateModalProps> = ({
  open,
  onClose,
  defaultChildName,
  completedCount,
  totalStories,
  latestStoryTitle,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const [childName, setChildName] = useState(defaultChildName);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open && defaultChildName && !childName.trim()) {
      setChildName(defaultChildName);
    }
  }, [open, defaultChildName, childName]);

  const completedVolumes = Math.floor(completedCount / 3);
  const displayName =
    childName.trim() || (isAr ? 'بطل براعم الزاهد' : 'Al-Zahid Buds Hero');

  // Render high-resolution live certificate preview on canvas
  useEffect(() => {
    if (!open) return;
    let alive = true;

    const renderCert = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = 1400;
      const H = 980;
      canvas.width = W;
      canvas.height = H;

      const logoUrl = isAr ? '/assets/brand/logo-ar.webp' : '/assets/brand/logo-en.webp';
      const [logoImg, grandpaImg, childImg] = await Promise.all([
        loadImgSafe(logoUrl),
        loadImgSafe(GRANDPA_HEAD_ICON_URL),
        photoDataUrl ? loadImgSafe(photoDataUrl) : Promise.resolve(null),
      ]);
      if (!alive) return;

      // 1. Deep Emerald & Warm Parchment Certificate Base
      const outerBg = ctx.createLinearGradient(0, 0, W, H);
      outerBg.addColorStop(0, '#0E2A1F');
      outerBg.addColorStop(0.5, '#153A2B');
      outerBg.addColorStop(1, '#0C231A');
      ctx.fillStyle = outerBg;
      ctx.fillRect(0, 0, W, H);

      // Inner warm ivory certificate parchment
      const parchment = ctx.createLinearGradient(0, 44, 0, H - 44);
      parchment.addColorStop(0, '#FFFDF6');
      parchment.addColorStop(1, '#F6ECD4');
      ctx.fillStyle = parchment;
      drawRoundedRect(ctx, 46, 46, W - 92, H - 92, 32);
      ctx.fill();

      // Double ornamental gold & emerald borders
      ctx.strokeStyle = '#C9A24B';
      ctx.lineWidth = 6;
      drawRoundedRect(ctx, 64, 64, W - 128, H - 128, 24);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(45, 90, 39, 0.45)';
      ctx.lineWidth = 2.5;
      drawRoundedRect(ctx, 80, 80, W - 160, H - 160, 18);
      ctx.stroke();

      // Corner emerald-gold rosettes
      const corners = [
        [106, 106],
        [W - 106, 106],
        [106, H - 106],
        [W - 106, H - 106],
      ];
      for (const [cx, cy] of corners) {
        ctx.fillStyle = '#2D5A27';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8C87A';
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Top Brand Logo
      if (logoImg) {
        const targetH = isAr ? 92 : 72;
        const targetW = Math.round((logoImg.width / Math.max(1, logoImg.height)) * targetH);
        ctx.drawImage(logoImg, (W - targetW) / 2, 106, targetW, targetH);
      }

      // 3. Certificate Header Banner
      ctx.textAlign = 'center';
      ctx.direction = isAr ? 'rtl' : 'ltr';
      ctx.fillStyle = '#2D5A27';
      ctx.font = '800 44px Cairo, system-ui, sans-serif';
      ctx.fillText(
        isAr ? 'شهادة بطل براعم الزاهد' : 'AL-ZAHID BUDS HERO CERTIFICATE',
        W / 2,
        255
      );

      ctx.fillStyle = '#9A6F1C';
      ctx.font = '700 24px Cairo, system-ui, sans-serif';
      ctx.fillText(
        isAr ? 'تقديراً للتميز في قراءة وفهم قصص القرآن والأخلاق الحميدة' : 'Awarded for excellence in Quranic stories & noble character',
        W / 2,
        298
      );

      // 4. Child Circular Portrait Medallion (Custom photo OR Grandpa's Warm Welcome Seal)
      const avatarR = 82;
      const avatarCX = W / 2;
      const avatarCY = 415;

      ctx.save();
      ctx.beginPath();
      ctx.arc(avatarCX, avatarCY, avatarR + 7, 0, Math.PI * 2);
      ctx.fillStyle = '#C9A24B';
      ctx.fill();
      ctx.restore();

      const portrait = childImg || grandpaImg;
      if (portrait) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(avatarCX, avatarCY, avatarR, 0, Math.PI * 2);
        ctx.clip();
        const ratio = portrait.width / Math.max(1, portrait.height);
        const size = avatarR * 2;
        let dw = size;
        let dh = size;
        if (ratio > 1) {
          dh = size;
          dw = size * ratio;
        } else {
          dw = size;
          dh = size / ratio;
        }
        ctx.drawImage(portrait, avatarCX - dw / 2, avatarCY - dh / 2, dw, dh);
        ctx.restore();
      } else {
        ctx.fillStyle = '#2D5A27';
        ctx.beginPath();
        ctx.arc(avatarCX, avatarCY, avatarR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Child Name Spotlight
      ctx.fillStyle = '#4B5B53';
      ctx.font = '700 22px Cairo, system-ui, sans-serif';
      ctx.fillText(isAr ? 'تُمنح هذه الشهادة بكل فخر وحب للبطل / للبطلة:' : 'Proudly presented to our young hero:', W / 2, 548);

      ctx.fillStyle = '#143829';
      ctx.font = '800 54px Cairo, system-ui, sans-serif';
      ctx.fillText(displayName, W / 2, 616, W - 260);

      // Ornamental gold divider beneath name
      ctx.strokeStyle = '#C9A24B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 210, 636);
      ctx.lineTo(W / 2 + 210, 636);
      ctx.stroke();

      // 6. Achievement Summary Pill
      const achievementLine =
        completedVolumes >= 1
          ? isAr
            ? `أتمَّ بنجاح ${formatDigits(completedCount, true)} من ${formatDigits(totalStories, true)} حواديت (${formatDigits(completedVolumes, true)} ${completedVolumes === 1 ? 'مجموعة كاملة' : 'مجموعات كاملة'})`
            : `Completed ${completedCount} of ${totalStories} stories (${completedVolumes} full volume${completedVolumes > 1 ? 's' : ''})`
          : latestStoryTitle
            ? isAr
              ? `أتمَّ قراءة وفهم «${latestStoryTitle}» مع جدّو حسام الزاهد`
              : `Completed "${latestStoryTitle}" with Grandpa Hussam Al-Zahid`
            : isAr
              ? `مشارك مميز في رحلة براعم الزاهد (${formatDigits(completedCount, true)} / ${formatDigits(totalStories, true)} نجوم)`
              : `Rising star on the Al-Zahid Buds Journey (${completedCount}/${totalStories} stars)`;

      ctx.fillStyle = '#2D5A27';
      drawRoundedRect(ctx, W / 2 - 390, 662, 780, 54, 27);
      ctx.fill();
      ctx.fillStyle = '#FFFDF5';
      ctx.font = '700 22px Cairo, system-ui, sans-serif';
      ctx.fillText(achievementLine, W / 2, 697, 740);

      // 7. Bottom Signature Row: Grandpa Hussam Al-Zahid + Date + Motto
      const todayLabel = new Date().toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

      ctx.fillStyle = '#1B3F2E';
      ctx.font = '800 25px Cairo, system-ui, sans-serif';
      ctx.fillText(
        isAr ? 'توقيع: جدّو حسام الزاهد' : 'Signed: Grandpa Hussam Al-Zahid',
        isAr ? W - 320 : 320,
        804
      );
      ctx.fillStyle = '#6A7870';
      ctx.font = '600 19px Cairo, system-ui, sans-serif';
      ctx.fillText(
        isAr ? 'مؤسس موسوعة وعالم الزاهد' : 'Founder of Al-Zahid World',
        isAr ? W - 320 : 320,
        836
      );

      ctx.fillStyle = '#1B3F2E';
      ctx.font = '800 23px Cairo, system-ui, sans-serif';
      ctx.fillText(todayLabel, isAr ? 320 : W - 320, 804);
      ctx.fillStyle = '#9A6F1C';
      ctx.font = '700 20px Cairo, system-ui, sans-serif';
      ctx.fillText(
        isAr ? 'نكبر بالعلم ونحلو بالأخلاق' : 'Grow with Knowledge & Shine with Character',
        isAr ? 320 : W - 320,
        836
      );
    };

    void renderCert();
    return () => {
      alive = false;
    };
  }, [open, displayName, photoDataUrl, completedCount, totalStories, completedVolumes, latestStoryTitle, isAr]);

  if (!open) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const getCertificateBlob = (): Promise<Blob | null> =>
    new Promise((resolve) => {
      const canvas = canvasRef.current;
      if (!canvas) {
        resolve(null);
        return;
      }
      canvas.toBlob((blob) => resolve(blob), 'image/png', 0.96);
    });

  const handleExport = async (mode: 'save_only' | 'save_and_share') => {
    if (busy) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      const blob = await getCertificateBlob();
      if (!blob) return;
      const safeSlug = displayName.replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 32) || 'hero';
      const fileName = `al-zahid-buds-certificate-${safeSlug}.png`;

      if (mode === 'save_only') {
        downloadMediaBlobOnly(blob, fileName);
        setStatusMsg(
          isAr ? 'تم حفظ شهادة البطل على جهازك بنجاح ✓' : 'Hero certificate saved to your device ✓'
        );
        return;
      }

      const outcome = await shareOrDownloadMediaFile(
        blob,
        fileName,
        'image/png',
        isAr ? `شهادة بطل براعم الزاهد — ${displayName}` : `Al-Zahid Buds Certificate — ${displayName}`,
        isAr
          ? `فخورون بالبطل ${displayName} في عالم براعم الزاهد — نكبر بالعلم ونحلو بالأخلاق!`
          : `Proud of ${displayName} on Al-Zahid Buds!`
      );
      setStatusMsg(
        outcome === 'shared'
          ? isAr
            ? 'تمت مشاركة الشهادة بنجاح ✓'
            : 'Certificate shared ✓'
          : isAr
            ? 'تم حفظ الشهادة على جهازك وجاهزة للمشاركة ✓'
            : 'Certificate saved to your device ✓'
      );
    } catch {
      setStatusMsg(isAr ? 'تعذّر حفظ الشهادة حالياً.' : 'Could not export certificate right now.');
    } finally {
      setBusy(false);
    }
  };

  const handlePrint = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const iframe = document.createElement('iframe');
      iframe.style.position = 'fixed';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      document.body.appendChild(iframe);
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc || !iframe.contentWindow) {
        document.body.removeChild(iframe);
        return;
      }
      doc.open();
      doc.write(`<!doctype html><html><head><style>@page{size:A4 landscape;margin:8mm;}body{margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#fff;}img{max-width:100%;max-height:100vh;object-fit:contain;}</style></head><body><img src="${dataUrl}" /></body></html>`);
      doc.close();
      window.setTimeout(() => {
        try {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        } finally {
          window.setTimeout(() => {
            if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
          }, 2500);
        }
      }, 300);
    } catch {
      // ignore print errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'شهادة بطل براعم الزاهد' : 'Al-Zahid Buds Hero Certificate'}
      className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl">
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[var(--border-hairline)] bg-gradient-to-r from-[#163A2B]/25 to-[#C9A24B]/10">
          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
            <h3 className="font-editorial text-lg font-extrabold">
              {isAr ? 'شهادة بطل براعم الزاهد' : 'Al-Zahid Buds Hero Certificate'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Child Name + Optional Local Photo Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="zahed-cert-child-name"
                className="text-xs font-extrabold text-[var(--text-secondary)]"
              >
                {isAr ? 'اسم الطفل على الشهادة:' : "Child's Name on Certificate:"}
              </label>
              <input
                id="zahed-cert-child-name"
                type="text"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                placeholder={isAr ? 'اكتب اسم البطل أو البطلة...' : "Enter child's name..."}
                className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)]"
              />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-extrabold text-[var(--text-secondary)] block">
                {isAr ? 'صورة الطفل (اختيارية — خاصة على جهازك فقط):' : "Child's Photo (optional, stays private on device):"}
              </span>
              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 min-h-[40px] px-3 py-2 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Camera className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
                  <span>
                    {photoDataUrl
                      ? isAr
                        ? 'تغيير صورة الطفل'
                        : 'Change Photo'
                      : isAr
                        ? 'إضافة صورة الطفل'
                        : 'Add Child Photo'}
                  </span>
                </button>
                {photoDataUrl && (
                  <button
                    type="button"
                    onClick={() => setPhotoDataUrl(null)}
                    aria-label={isAr ? 'إزالة الصورة' : 'Remove photo'}
                    className="min-h-[40px] w-[40px] rounded-xl border border-rose-500/35 bg-rose-500/10 text-rose-500 inline-flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Live Rendered Certificate Preview */}
          <div className="rounded-xl overflow-hidden border border-[#C9A24B]/50 bg-[#0E2A1F] shadow-md">
            <canvas
              ref={canvasRef}
              className="w-full h-auto block"
              aria-label={isAr ? 'معاينة شهادة بطل براعم الزاهد' : 'Hero certificate preview'}
            />
          </div>

          {statusMsg && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 text-center">
              {statusMsg}
            </div>
          )}

          {/* 3 Clear Actions: Save Only / Save & Share / Print */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              disabled={busy}
              onClick={() => handleExport('save_only')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471E] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'حفظ على الجهاز' : 'Save to Device'}</span>
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => handleExport('save_and_share')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-gold)] hover:opacity-95 text-[var(--zahed-midnight)] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'حفظ ومشاركة' : 'Save & Share'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
              <span>{isAr ? 'طباعة الشهادة' : 'Print'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
