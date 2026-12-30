import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Download,
  Share2,
  Star,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';
import type { AppLocale } from '../../i18n/languages';
import { getHijriDateInfo } from '../../lib/hijriCalendarService';

interface KidsCertificateModalProps {
  open: boolean;
  onClose: () => void;
  childName: string;
  gender: 'boy' | 'girl';
  stars: number;
  levelLabel: string;
  gamesWon: number;
}

const CERT_COPY: Record<
  AppLocale,
  {
    modalTitle: string;
    downloadBtn: string;
    shareBtn: string;
    closeBtn: string;
    certHeader: string;
    certSub: string;
    awardedToBoy: string;
    awardedToGirl: string;
    starsLine: (s: number) => string;
    levelLine: (lvl: string) => string;
    winsLine: (w: number) => string;
    footerLine: string;
    sharedOk: string;
  }
> = {
  ar: {
    modalTitle: 'شهادة بطل يلا نلعب — براعم الزاهد',
    downloadBtn: 'تنزيل الشهادة (HD)',
    shareBtn: 'مشاركة الفرحة',
    closeBtn: 'إغلاق',
    certHeader: 'شهادة تقدير وتفوّق',
    certSub: 'عالم براعم الزاهد · يلا نلعب ونتعلّم',
    awardedToBoy: 'تُمنح هذه الشهادة للبطل الرائع',
    awardedToGirl: 'تُمنح هذه الشهادة للأميرة الرائعة',
    starsLine: (s) => `رصيد النجوم: ★ ${s} نجمة مضيئة`,
    levelLine: (lvl) => `اللقب المستحق: ${lvl}`,
    winsLine: (w) => `تحديات مكتملة بنجاح: ${w}`,
    footerLine: 'الزاهد · موسوعة المعرفة الإسلامية · بارك الله فيك ونفع بك',
    sharedOk: 'تم تجهيز الشهادة للمشاركة ✓',
  },
  en: {
    modalTitle: "Let's Play Hero Certificate — Al-Zahid Buds",
    downloadBtn: 'Download Certificate (HD)',
    shareBtn: 'Share Pride',
    closeBtn: 'Close',
    certHeader: 'Certificate of Achievement',
    certSub: "Al-Zahid Buds · Let's Play & Learn",
    awardedToBoy: 'Proudly Presented to Our Super Hero',
    awardedToGirl: 'Proudly Presented to Our Super Princess',
    starsLine: (s) => `Total Stars Earned: ★ ${s} Stars`,
    levelLine: (lvl) => `Current Rank: ${lvl}`,
    winsLine: (w) => `Completed Challenges: ${w}`,
    footerLine: 'Al-Zahid Islamic Knowledge Encyclopedia · May Allah Bless You',
    sharedOk: 'Certificate ready to share ✓',
  },
  es: {
    modalTitle: 'Certificado de Héroe ¡A Jugar! — Al-Zahid Infantil',
    downloadBtn: 'Descargar certificado (HD)',
    shareBtn: 'Compartir alegría',
    closeBtn: 'Cerrar',
    certHeader: 'Certificado de Logro',
    certSub: 'Mundo Infantil Al-Zahid · Aprende Jugando',
    awardedToBoy: 'Otorgado con orgullo a nuestro superhéroe',
    awardedToGirl: 'Otorgado con orgullo a nuestra superprincesa',
    starsLine: (s) => `Estrellas acumuladas: ★ ${s} estrellas`,
    levelLine: (lvl) => `Rango alcanzado: ${lvl}`,
    winsLine: (w) => `Retos completados: ${w}`,
    footerLine: 'Enciclopedia Islámica Al-Zahid · Que Allah te bendiga',
    sharedOk: 'Certificado listo para compartir ✓',
  },
  fr: {
    modalTitle: 'Certificat de Champion — Al-Zahid',
    downloadBtn: 'Télécharger (HD)',
    shareBtn: 'Partager',
    closeBtn: 'Fermer',
    certHeader: 'Certificat de Mérite',
    certSub: 'Al-Zahid Enfants · Jouons et Apprenons',
    awardedToBoy: 'Décerné à notre super champion',
    awardedToGirl: 'Décerné à notre super princesse',
    starsLine: (s) => `Étoiles gagnées : ★ ${s}`,
    levelLine: (lvl) => `Rang : ${lvl}`,
    winsLine: (w) => `Défis réussis : ${w}`,
    footerLine: 'Al-Zahid · Qu’Allah te bénisse',
    sharedOk: 'Certificat prêt ✓',
  },
  nl: {
    modalTitle: 'Heldencertificaat — Al-Zahid',
    downloadBtn: 'Download (HD)',
    shareBtn: 'Delen',
    closeBtn: 'Sluiten',
    certHeader: 'Certificaat van Prestatie',
    certSub: 'Al-Zahid Kinderwereld',
    awardedToBoy: 'Uitgereikt aan onze superheld',
    awardedToGirl: 'Uitgereikt aan onze superprinses',
    starsLine: (s) => `Verdiende sterren: ★ ${s}`,
    levelLine: (lvl) => `Rang: ${lvl}`,
    winsLine: (w) => `Voltooide spellen: ${w}`,
    footerLine: 'Al-Zahid · Moge Allah je zegenen',
    sharedOk: 'Certificaat gereed ✓',
  },
  de: {
    modalTitle: 'Helden-Urkunde — Al-Zahid',
    downloadBtn: 'Herunterladen (HD)',
    shareBtn: 'Teilen',
    closeBtn: 'Schließen',
    certHeader: 'Urkunde für tolle Leistung',
    certSub: 'Al-Zahid Kinderwelt',
    awardedToBoy: 'Verliehen an unseren kleinen Helden',
    awardedToGirl: 'Verliehen an unsere kleine Prinzessin',
    starsLine: (s) => `Gesammelte Sterne: ★ ${s}`,
    levelLine: (lvl) => `Rang: ${lvl}`,
    winsLine: (w) => `Geschaffte Spiele: ${w}`,
    footerLine: 'Al-Zahid · Möge Allah dich segnen',
    sharedOk: 'Urkunde bereit ✓',
  },
  tr: {
    modalTitle: 'Başarı Sertifikası — Ez-Zahid',
    downloadBtn: 'İndir (HD)',
    shareBtn: 'Paylaş',
    closeBtn: 'Kapat',
    certHeader: 'Başarı ve Takdir Belgesi',
    certSub: 'Ez-Zahid Çocuk Dünyası',
    awardedToBoy: 'Sevgili Kahramanımıza',
    awardedToGirl: 'Sevgili Prensesimize',
    starsLine: (s) => `Toplam Yıldız: ★ ${s}`,
    levelLine: (lvl) => `Rütbe: ${lvl}`,
    winsLine: (w) => `Tamamlanan Görev: ${w}`,
    footerLine: 'Ez-Zahid · Allah seni mübarek kılsın',
    sharedOk: 'Sertifika hazır ✓',
  },
  id: {
    modalTitle: 'Sertifikat Juara — Al-Zahid',
    downloadBtn: 'Unduh (HD)',
    shareBtn: 'Bagikan',
    closeBtn: 'Tutup',
    certHeader: 'Sertifikat Penghargaan',
    certSub: 'Dunia Anak Al-Zahid',
    awardedToBoy: 'Diberikan kepada Pahlawan Hebat',
    awardedToGirl: 'Diberikan kepada Putri Hebat',
    starsLine: (s) => `Total Bintang: ★ ${s}`,
    levelLine: (lvl) => `Peringkat: ${lvl}`,
    winsLine: (w) => `Tantangan Selesai: ${w}`,
    footerLine: 'Al-Zahid · Semoga Allah memberkahimu',
    sharedOk: 'Sertifikat siap ✓',
  },
  it: {
    modalTitle: 'Attestato di Merito — Al-Zahid',
    downloadBtn: 'Scarica (HD)',
    shareBtn: 'Condividi',
    closeBtn: 'Chiudi',
    certHeader: 'Attestato di Merito',
    certSub: 'Mondo Bambini Al-Zahid',
    awardedToBoy: 'Conferito al nostro piccolo eroe',
    awardedToGirl: 'Conferito alla nostra piccola principessa',
    starsLine: (s) => `Stelle raccolte: ★ ${s}`,
    levelLine: (lvl) => `Livello: ${lvl}`,
    winsLine: (w) => `Sfide completate: ${w}`,
    footerLine: 'Al-Zahid · Che Allah ti benedica',
    sharedOk: 'Attestato pronto ✓',
  },
};

export const KidsCertificateModal: React.FC<KidsCertificateModalProps> = ({
  open,
  onClose,
  childName,
  gender,
  stars,
  levelLabel,
  gamesWon,
}) => {
  const { locale, lang } = useApp();
  const copy = CERT_COPY[locale] || CERT_COPY.en;
  const isAr = lang === 'ar';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(open);
  useContainedScroll(modalScrollRef, open);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1080;
    const H = 1350;
    canvas.width = W;
    canvas.height = H;

    // 1. Rich Warm Parchment & Emerald Border
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#fdfbf4');
    bgGrad.addColorStop(1, '#f4ecda');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Outer Emerald Frame
    ctx.strokeStyle = '#0e3c42';
    ctx.lineWidth = 28;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    // Inner Gold Double Frame
    ctx.strokeStyle = '#c9a24b';
    ctx.lineWidth = 6;
    ctx.strokeRect(62, 62, W - 124, H - 124);
    ctx.lineWidth = 2;
    ctx.strokeRect(76, 76, W - 152, H - 152);

    // Top Petrol Banner Arch
    ctx.fillStyle = '#0e3c42';
    ctx.beginPath();
    ctx.roundRect(110, 110, W - 220, 210, 28);
    ctx.fill();

    ctx.strokeStyle = '#d8b56c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(122, 122, W - 244, 186, 22);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.direction = isAr ? 'rtl' : 'ltr';

    // Top Emblem Stars
    ctx.fillStyle = '#d8b56c';
    ctx.font = 'bold 34px serif';
    ctx.fillText('★  ★  ★', W / 2, 175);

    ctx.fillStyle = '#fcf9f0';
    ctx.font = isAr ? 'bold 58px "Amiri", serif' : 'bold 52px Georgia, serif';
    ctx.fillText(copy.certHeader, W / 2, 245);

    ctx.fillStyle = '#e5c67e';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(copy.certSub, W / 2, 292);

    // Presented to line
    ctx.fillStyle = '#334e52';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText(gender === 'girl' ? copy.awardedToGirl : copy.awardedToBoy, W / 2, 410);

    // Child's Name Banner
    const nameGrad = ctx.createLinearGradient(180, 450, W - 180, 560);
    nameGrad.addColorStop(0, '#0e3c42');
    nameGrad.addColorStop(1, '#17545c');
    ctx.fillStyle = nameGrad;
    ctx.beginPath();
    ctx.roundRect(160, 445, W - 320, 130, 32);
    ctx.fill();

    ctx.strokeStyle = '#c9a24b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(160, 445, W - 320, 130, 32);
    ctx.stroke();

    ctx.fillStyle = '#f8e6b5';
    ctx.font = isAr ? 'bold 68px "Amiri", serif' : 'bold 62px Georgia, serif';
    ctx.fillText(childName.trim() || (isAr ? 'بطل الزاهد' : 'Al-Zahid Hero'), W / 2, 532);

    // Blooming Tree Medallion in Center
    const cx = W / 2;
    const cy = 745;
    ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
    ctx.beginPath();
    ctx.arc(cx, cy, 125, 0, Math.PI * 2);
    ctx.fill();

    // Trunk
    ctx.fillStyle = '#8b5a2b';
    ctx.fillRect(cx - 14, cy + 20, 28, 76);
    // Canopy
    ctx.fillStyle = '#059669';
    ctx.beginPath();
    ctx.arc(cx, cy - 18, 66, 0, Math.PI * 2);
    ctx.arc(cx - 46, cy + 4, 42, 0, Math.PI * 2);
    ctx.arc(cx + 46, cy + 4, 42, 0, Math.PI * 2);
    ctx.fill();

    // Flowers
    const flowers = [
      [cx, cy - 52, '#f59e0b'],
      [cx - 44, cy - 16, '#ec4899'],
      [cx + 44, cy - 16, '#38bdf8'],
      [cx - 22, cy + 16, '#facc15'],
      [cx + 22, cy + 16, '#fb7185'],
      [cx, cy - 8, '#fde047'],
    ] as const;
    flowers.forEach(([fx, fy, color]) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(fx, fy, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(fx, fy, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Stats Cards
    ctx.fillStyle = '#0e3c42';
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText(copy.starsLine(stars), W / 2, 955);

    ctx.fillStyle = '#9a7122';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(copy.levelLine(levelLabel), W / 2, 1020);

    ctx.fillStyle = '#334e52';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(copy.winsLine(gamesWon), W / 2, 1075);

    // Date & Footer Seal
    const hijri = getHijriDateInfo(new Date());
    const dateText = isAr ? hijri.formattedAr : hijri.formattedEn;
    ctx.fillStyle = '#6b7280';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(dateText, W / 2, 1165);

    ctx.strokeStyle = '#c9a24b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(220, 1200);
    ctx.lineTo(W - 220, 1200);
    ctx.stroke();

    ctx.fillStyle = '#0e3c42';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(copy.footerLine, W / 2, 1248);
  }, [open, childName, gender, stars, levelLabel, gamesWon, copy, isAr]);

  if (!open) return null;

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `al-zahid-hero-${(childName || 'certificate').replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (blob && navigator.share) {
        const file = new File([blob], 'al-zahid-hero-certificate.png', { type: 'image/png' });
        const nav = navigator as Navigator & { canShare?: (data: { files: File[] }) => boolean };
        if (nav.canShare && nav.canShare({ files: [file] })) {
          await navigator.share({
            title: copy.modalTitle,
            files: [file],
          });
          setStatusMsg(copy.sharedOk);
          return;
        }
      }
      handleDownload();
      setStatusMsg(copy.sharedOk);
    } catch {
      handleDownload();
    }
  };

  return (
    <div
      ref={modalScrollRef}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto zahed-scroll-contain"
      role="dialog"
      aria-modal="true"
      aria-label={copy.modalTitle}
    >
      <div className="w-full max-w-lg rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] overflow-hidden shadow-2xl my-auto">
        <div className="px-4 py-3 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-sm font-bold">
            <Award className="w-4 h-4 text-[var(--zahed-gold)]" />
            <span>{copy.modalTitle}</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeBtn}
            className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[#f4ecda]">
            <canvas ref={canvasRef} className="w-full h-auto block" />
          </div>

          {statusMsg && (
            <p className="text-center text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center justify-center gap-1 w-full">
              <Star className="w-3.5 h-3.5" />
              <span>{statusMsg}</span>
            </p>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="min-h-[42px] px-3 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{copy.downloadBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => void handleShare()}
              className="min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-4 h-4 shrink-0" />
              <span>{copy.shareBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
