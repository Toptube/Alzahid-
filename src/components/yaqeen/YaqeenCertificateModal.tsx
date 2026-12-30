import React, { useEffect, useRef, useState } from 'react';
import { Award, Download, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';
import type { YaqeenGuidedTrack } from '../../data/yaqeenDeepExpansion';
import type { AppLocale } from '../../i18n/languages';
import { getHijriDateInfo } from '../../lib/hijriCalendarService';

interface YaqeenCertificateModalProps {
  track: YaqeenGuidedTrack | null;
  onClose: () => void;
}

const CERT_NAME_KEY = 'zahed_yaqeen_cert_name_v1';

const CERT_UI: Record<
  AppLocale,
  {
    modalTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    downloadBtn: string;
    closeBtn: string;
    headerKicker: string;
    certTitle: string;
    presentedTo: string;
    completedLead: string;
    methodologyLine: string;
    signatureTitle: string;
    dateLabel: string;
    defaultRecipient: string;
  }
> = {
  ar: {
    modalTitle: 'شهادة إتمام المسار — اليقين والبراهين',
    nameLabel: 'الاسم الذي يظهر على الشهادة',
    namePlaceholder: 'اكتب اسمك الكامل هنا...',
    downloadBtn: 'تنزيل الشهادة بدقة عالية (PNG)',
    closeBtn: 'إغلاق',
    headerKicker: 'موسوعة الزاهد للمعرفة الإسلامية · قسم اليقين والبراهين',
    certTitle: 'شهادة إتمام مسار معرفي',
    presentedTo: 'تشهد موسوعة الزاهد بأن الباحث / القارئ الكريم',
    completedLead: 'قد أتمّ بنجاح جميع مقالات وبراهين',
    methodologyLine: 'محتوى علمي موثّق وفق منهج الأزهر الشريف وهيئة كبار العلماء',
    signatureTitle: 'الزاهد · موسوعة المعرفة الإسلامية',
    dateLabel: 'تاريخ الإصدار',
    defaultRecipient: 'قارئ موسوعة الزاهد',
  },
  en: {
    modalTitle: 'Track Completion Certificate — Certainty & Proofs',
    nameLabel: 'Full Name on Certificate',
    namePlaceholder: 'Enter your full name...',
    downloadBtn: 'Download HD Certificate (PNG)',
    closeBtn: 'Close',
    headerKicker: 'AL-ZAHID ISLAMIC KNOWLEDGE ENCYCLOPEDIA · CERTAINTY & PROOFS',
    certTitle: 'Certificate of Track Completion',
    presentedTo: 'This certifies that',
    completedLead: 'has successfully completed all verified readings and proofs in',
    methodologyLine: 'Scholarly curriculum verified according to Al-Azhar Al-Sharif methodology',
    signatureTitle: 'Al-Zahid · Islamic Knowledge Encyclopedia',
    dateLabel: 'Date Issued',
    defaultRecipient: 'Al-Zahid Reader',
  },
  es: {
    modalTitle: 'Certificado de Finalización — Certeza y Pruebas',
    nameLabel: 'Nombre completo en el certificado',
    namePlaceholder: 'Escribe tu nombre completo...',
    downloadBtn: 'Descargar certificado HD (PNG)',
    closeBtn: 'Cerrar',
    headerKicker: 'ENCICLOPEDIA ISLÁMICA AL-ZAHID · CERTEZA Y PRUEBAS',
    certTitle: 'Certificado de Finalización de Ruta',
    presentedTo: 'Se certifica que',
    completedLead: 'ha completado con éxito todas las lecturas y pruebas verificadas de',
    methodologyLine: 'Currículo verificado conforme a la metodología de Al-Azhar Al-Sharif',
    signatureTitle: 'Al-Zahid · Enciclopedia de Conocimiento Islámico',
    dateLabel: 'Fecha de emisión',
    defaultRecipient: 'Lector de Al-Zahid',
  },
  fr: {
    modalTitle: 'Certificat de Parcours — Certitude & Preuves',
    nameLabel: 'Nom complet sur le certificat',
    namePlaceholder: 'Entrez votre nom complet...',
    downloadBtn: 'Télécharger le certificat HD (PNG)',
    closeBtn: 'Fermer',
    headerKicker: 'ENCYCLOPÉDIE AL-ZAHID · CERTITUDE & PREUVES',
    certTitle: 'Certificat de Réussite du Parcours',
    presentedTo: 'Il est certifié que',
    completedLead: 'a complété avec succès toutes les lectures et preuves vérifiées de',
    methodologyLine: 'Contenu vérifié selon la méthodologie d’Al-Azhar Al-Sharif',
    signatureTitle: 'Al-Zahid · Encyclopédie du Savoir Islamique',
    dateLabel: 'Date d’émission',
    defaultRecipient: 'Lecteur Al-Zahid',
  },
  nl: {
    modalTitle: 'Certificaat van Voltooiing — Zekerheid & Bewijzen',
    nameLabel: 'Volledige naam op het certificaat',
    namePlaceholder: 'Vul je volledige naam in...',
    downloadBtn: 'Download HD-certificaat (PNG)',
    closeBtn: 'Sluiten',
    headerKicker: 'AL-ZAHID ENCYCLOPEDIE · ZEKERHEID & BEWIJZEN',
    certTitle: 'Certificaat van Voltooiing',
    presentedTo: 'Hierbij wordt bevestigd dat',
    completedLead: 'alle geverifieerde artikelen en bewijzen heeft voltooid in',
    methodologyLine: 'Geverifieerd volgens de methodologie van Al-Azhar Al-Sharif',
    signatureTitle: 'Al-Zahid · Islamitische Kennisencyclopedie',
    dateLabel: 'Uitgiftedatum',
    defaultRecipient: 'Al-Zahid Lezer',
  },
  de: {
    modalTitle: 'Abschlusszertifikat — Gewissheit & Beweise',
    nameLabel: 'Vollständiger Name auf dem Zertifikat',
    namePlaceholder: 'Gib deinen Namen ein...',
    downloadBtn: 'HD-Zertifikat laden (PNG)',
    closeBtn: 'Schließen',
    headerKicker: 'AL-ZAHID ENZYKLOPÄDIE · GEWISSHEIT & BEWEISE',
    certTitle: 'Abschlusszertifikat des Lernpfads',
    presentedTo: 'Hiermit wird bescheinigt, dass',
    completedLead: 'alle geprüften Artikel und Beweise erfolgreich abgeschlossen hat in',
    methodologyLine: 'Geprüft nach der Methodik von Al-Azhar Al-Sharif',
    signatureTitle: 'Al-Zahid · Islamische Wissensenzyklopädie',
    dateLabel: 'Ausstellungsdatum',
    defaultRecipient: 'Al-Zahid Leser',
  },
  tr: {
    modalTitle: 'Tamamlama Sertifikası — Yakîn ve Deliller',
    nameLabel: 'Sertifikada Görünecek Ad Soyad',
    namePlaceholder: 'Adınızı ve soyadınızı yazın...',
    downloadBtn: 'HD Sertifika İndir (PNG)',
    closeBtn: 'Kapat',
    headerKicker: 'EL-ZAHİD İSLAMİ BİLGİ ANSİKLOPEDİSİ · YAKÎN VE DELİLLER',
    certTitle: 'Okuma Rotası Tamamlama Sertifikası',
    presentedTo: 'Bu belge takdim edilir:',
    completedLead: 'aşağıdaki rotadaki tüm doğrulanmış makale ve delilleri başarıyla tamamlamıştır:',
    methodologyLine: 'El-Ezher metodolojisine göre doğrulanmış ilmî içerik',
    signatureTitle: 'El-Zahid · İslami Bilgi Ansiklopedisi',
    dateLabel: 'Düzenleme Tarihi',
    defaultRecipient: 'El-Zahid Okuru',
  },
  id: {
    modalTitle: 'Sertifikat Penyelesaian — Keyakinan & Bukti',
    nameLabel: 'Nama Lengkap di Sertifikat',
    namePlaceholder: 'Tulis nama lengkap Anda...',
    downloadBtn: 'Unduh Sertifikat HD (PNG)',
    closeBtn: 'Tutup',
    headerKicker: 'ENSIKLOPEDIA ISLAM AL-ZAHID · KEYAKINAN & BUKTI',
    certTitle: 'Sertifikat Penyelesaian Jalur Bacaan',
    presentedTo: 'Diberikan kepada',
    completedLead: 'telah menyelesaikan seluruh artikel dan pembuktian terverifikasi pada',
    methodologyLine: 'Kurikulum ilmiah terverifikasi sesuai metodologi Al-Azhar Al-Sharif',
    signatureTitle: 'Al-Zahid · Ensiklopedia Pengetahuan Islam',
    dateLabel: 'Tanggal Terbit',
    defaultRecipient: 'Pembaca Al-Zahid',
  },
  it: {
    modalTitle: 'Certificato di Completamento — Certezza e Prove',
    nameLabel: 'Nome completo sul certificato',
    namePlaceholder: 'Inserisci il tuo nome completo...',
    downloadBtn: 'Scarica Certificato HD (PNG)',
    closeBtn: 'Chiudi',
    headerKicker: 'ENCICLOPEDIA ISLAMICA AL-ZAHID · CERTEZZA E PROVE',
    certTitle: 'Certificato di Completamento Percorso',
    presentedTo: 'Si certifica che',
    completedLead: 'ha completato con successo tutti gli articoli e le prove verificate in',
    methodologyLine: 'Contenuto verificato secondo la metodologia di Al-Azhar Al-Sharif',
    signatureTitle: 'Al-Zahid · Enciclopedia della Conoscenza Islamica',
    dateLabel: 'Data di rilascio',
    defaultRecipient: 'Lettore Al-Zahid',
  },
};

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

export const YaqeenCertificateModal: React.FC<YaqeenCertificateModalProps> = ({
  track,
  onClose,
}) => {
  const { locale } = useApp();
  const { user } = useAuth();
  const isRtl = locale === 'ar';
  const ui = CERT_UI[locale] || CERT_UI.en;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalScrollRef = useRef<HTMLDivElement | null>(null);
  const modalOpen = Boolean(track);
  useBodyScrollLock(modalOpen);
  useContainedScroll(modalScrollRef, modalOpen);
  const [recipientName, setRecipientName] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(CERT_NAME_KEY);
      if (saved) return saved;
    } catch {
      // ignore
    }
    return user?.displayName || '';
  });

  useEffect(() => {
    if (!track) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [track, onClose]);

  useEffect(() => {
    try {
      if (recipientName.trim()) {
        window.localStorage.setItem(CERT_NAME_KEY, recipientName.trim());
      }
    } catch {
      // ignore
    }
  }, [recipientName]);

  useEffect(() => {
    if (!track || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 1600;
    const h = 1130;
    canvas.width = w;
    canvas.height = h;

    // Warm archival parchment background
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#FDFBF5');
    bgGrad.addColorStop(1, '#F3EBD8');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle deep emerald top header band inside frame
    ctx.fillStyle = '#0D3839';
    ctx.fillRect(54, 54, w - 108, 178);

    // Outer emerald frame
    ctx.strokeStyle = '#0D3839';
    ctx.lineWidth = 8;
    ctx.strokeRect(36, 36, w - 72, h - 72);

    // Inner gold frame
    ctx.strokeStyle = '#C59B48';
    ctx.lineWidth = 3;
    ctx.strokeRect(54, 54, w - 108, h - 108);

    // Subtle inner hairline
    ctx.strokeStyle = 'rgba(197, 155, 72, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(70, 248, w - 140, h - 318);

    const serifFont = isRtl
      ? '"Amiri", "Cairo", serif'
      : '"Georgia", "Times New Roman", serif';
    const sansFont = isRtl
      ? '"Cairo", "Tajawal", sans-serif'
      : '"Inter", "Segoe UI", sans-serif';

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.direction = isRtl ? 'rtl' : 'ltr';

    // Top Header Band Text
    ctx.fillStyle = '#E5C682';
    ctx.font = `700 24px ${sansFont}`;
    ctx.fillText(ui.headerKicker, w / 2, 114);

    ctx.fillStyle = '#FAF6EE';
    ctx.font = `700 50px ${serifFont}`;
    ctx.fillText(ui.certTitle, w / 2, 178);

    // Presented to line
    ctx.fillStyle = '#4A5D5E';
    ctx.font = `600 26px ${sansFont}`;
    ctx.fillText(ui.presentedTo, w / 2, 326);

    // Recipient Name
    const displayName = recipientName.trim() || ui.defaultRecipient;
    ctx.fillStyle = '#0D3839';
    ctx.font = `700 ${displayName.length > 28 ? 50 : 62}px ${serifFont}`;
    ctx.fillText(displayName, w / 2, 412);

    // Gold flourish underline under name
    ctx.strokeStyle = '#C59B48';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 260, 466);
    ctx.lineTo(w / 2 + 260, 466);
    ctx.stroke();

    // Completion lead text
    ctx.fillStyle = '#3B4D4E';
    ctx.font = `600 26px ${sansFont}`;
    ctx.fillText(ui.completedLead, w / 2, 534);

    // Track Title Banner Box
    const trackTitle = track.title[locale] || track.title.en;
    ctx.fillStyle = 'rgba(13, 56, 57, 0.06)';
    ctx.strokeStyle = 'rgba(197, 155, 72, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(220, 580, w - 440, 116, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0D3839';
    ctx.font = `700 38px ${serifFont}`;
    const titleLines = wrapLines(ctx, trackTitle, w - 500, 2);
    if (titleLines.length === 1) {
      ctx.fillText(titleLines[0], w / 2, 638);
    } else {
      ctx.fillText(titleLines[0], w / 2, 616);
      ctx.fillText(titleLines[1], w / 2, 662);
    }

    // Track count & methodology note
    const articlesSummary = isRtl
      ? `${track.articleIds.length} مقالات وبراهين موثّقة · ${ui.methodologyLine}`
      : `${track.articleIds.length} Verified Proofs & Readings · ${ui.methodologyLine}`;
    ctx.fillStyle = '#536667';
    ctx.font = `600 22px ${sansFont}`;
    ctx.fillText(articlesSummary, w / 2, 748);

    // Bottom Divider
    ctx.strokeStyle = 'rgba(197, 155, 72, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(140, 822);
    ctx.lineTo(w - 140, 822);
    ctx.stroke();

    // Date & Signature Footer (left & right balanced columns, zero overlap)
    const hijri = getHijriDateInfo();
    const gregDate = new Date().toLocaleDateString(isRtl ? 'ar-EG' : 'en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const fullDateLine = isRtl ? `${hijri.formattedAr} · ${gregDate}` : `${hijri.formattedEn} · ${gregDate}`;

    // Left / Right balanced blocks
    const colLeftX = 430;
    const colRightX = w - 430;

    // Gold circular medallion in center
    ctx.save();
    ctx.fillStyle = '#0D3839';
    ctx.strokeStyle = '#C59B48';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(w / 2, 922, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(229, 198, 130, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(w / 2, 922, 50, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#E5C682';
    ctx.font = `700 28px ${serifFont}`;
    ctx.fillText('الزاهد', w / 2, 912);
    ctx.font = `700 14px ${sansFont}`;
    ctx.fillText('AL-ZAHID', w / 2, 944);
    ctx.restore();

    // Signature block
    ctx.fillStyle = '#8F6A26';
    ctx.font = `700 21px ${sansFont}`;
    ctx.fillText(ui.signatureTitle, colRightX, 896);
    ctx.fillStyle = '#0D3839';
    ctx.font = `700 24px ${serifFont}`;
    ctx.fillText(isRtl ? 'حسام بسيوني ( الزاهد )' : 'Hossam Basuony (Al-Zahid)', colRightX, 940);

    // Date block
    ctx.fillStyle = '#8F6A26';
    ctx.font = `700 21px ${sansFont}`;
    ctx.fillText(ui.dateLabel, colLeftX, 896);
    ctx.fillStyle = '#0D3839';
    ctx.font = `600 20px ${sansFont}`;
    const dateLines = wrapLines(ctx, fullDateLine, 420, 2);
    if (dateLines.length === 1) {
      ctx.fillText(dateLines[0], colLeftX, 940);
    } else {
      ctx.fillText(dateLines[0], colLeftX, 930);
      ctx.fillText(dateLines[1], colLeftX, 960);
    }
  }, [track, recipientName, locale, isRtl, ui]);

  if (!track) return null;

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `al-zahid-yaqeen-certificate-${track.id}.png`;
    a.click();
  };

  return (
    <div
      className="fixed inset-0 z-[105] bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
      role="dialog"
      aria-modal="true"
      aria-label={ui.modalTitle}
    >
      <div className="w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="shrink-0 px-4 py-3 bg-[var(--zahed-petrol)] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Award className="w-4 h-4 text-[var(--zahed-gold)] shrink-0" />
            <h3 className="text-sm font-bold break-words leading-snug">{ui.modalTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.closeBtn}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div ref={modalScrollRef} className="flex-1 min-h-0 overflow-y-auto zahed-scroll-contain p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end gap-2.5">
            <div className="flex-1 space-y-1">
              <label
                htmlFor="yaqeen-cert-name"
                className="block text-xs font-bold text-[var(--text-primary)]"
              >
                {ui.nameLabel}
              </label>
              <input
                id="yaqeen-cert-name"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder={ui.namePlaceholder}
                className="w-full min-h-[40px] px-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--zahed-gold)]"
              />
            </div>
            <button
              type="button"
              onClick={handleDownload}
              className="min-h-[40px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{ui.downloadBtn}</span>
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5 sm:p-3 flex justify-center">
            <canvas
              ref={canvasRef}
              className="w-full max-w-[680px] h-auto rounded-xl shadow-md"
            />
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
            <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>{ui.methodologyLine}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
