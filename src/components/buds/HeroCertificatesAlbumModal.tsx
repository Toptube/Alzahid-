import React, { useEffect, useRef, useState } from 'react';
import { Award, Download, Printer, Share2, Star, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useContainedScroll } from '../../hooks/useContainedScroll';
import { formatDigits } from '../../lib/arabicDigits';
import {
  BUDS_CERT_ALBUM_EVENT,
  deleteHeroCertificateFromAlbum,
  loadHeroCertificateAlbum,
  type SavedHeroCertificate,
} from '../../lib/budsCertificateAlbumService';
import { useBudsChildProfiles } from '../../lib/budsProfileService';

interface HeroCertificatesAlbumModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateNew?: () => void;
}

export const HeroCertificatesAlbumModal: React.FC<HeroCertificatesAlbumModalProps> = ({
  isOpen,
  onClose,
  onCreateNew,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const { activeChild, activeChildId } = useBudsChildProfiles();
  const [items, setItems] = useState<SavedHeroCertificate[]>([]);
  const [previewCert, setPreviewCert] = useState<SavedHeroCertificate | null>(null);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  useBodyScrollLock(isOpen);
  useContainedScroll(bodyScrollRef, isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const sync = () => setItems(loadHeroCertificateAlbum(activeChildId));
    sync();
    window.addEventListener(BUDS_CERT_ALBUM_EVENT, sync);
    return () => window.removeEventListener(BUDS_CERT_ALBUM_EVENT, sync);
  }, [isOpen, activeChildId]);

  if (!isOpen) return null;

  const handleDownload = (cert: SavedHeroCertificate) => {
    const link = document.createElement('a');
    const slug = (cert.childName || 'hero').replace(/\s+/g, '_');
    link.download = `Braaem_AlZahed_${slug}.jpg`;
    link.href = cert.imageDataUrl;
    link.click();
  };

  const handleShare = async (cert: SavedHeroCertificate) => {
    try {
      const resp = await fetch(cert.imageDataUrl);
      const blob = await resp.blob();
      if (typeof navigator !== 'undefined' && navigator.share) {
        const file = new File([blob], 'Braaem_AlZahed_Hero_Certificate.jpg', {
          type: 'image/jpeg',
        });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: isAr ? 'شهادة بطل براعم الزاهد' : 'Al-Zahid Buds Hero Certificate',
            text: isAr
              ? `شهادة تقدير للبطل ${cert.childName} عن «${cert.storyTitle}»`
              : `Hero Certificate for ${cert.childName} — "${cert.storyTitle}"`,
            files: [file],
          });
          return;
        }
      }
      handleDownload(cert);
    } catch {
      // user cancelled share
    }
  };

  const handlePrint = (cert: SavedHeroCertificate) => {
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (!doc) {
      document.body.removeChild(iframe);
      return;
    }
    const pageRule = cert.aspect === '9:16' ? 'portrait' : 'landscape';
    doc.open();
    doc.write(`<!doctype html><html><head><title>Braaem Al-Zahid Certificate</title>
      <style>@page { size: ${pageRule}; margin: 0.4cm; } body { margin: 0; display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #fff; } img { max-width: 100%; max-height: 98vh; object-fit: contain; }</style>
      </head><body><img src="${cert.imageDataUrl}" /></body></html>`);
    doc.close();
    window.setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      window.setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 1500);
    }, 220);
  };

  const handleDelete = (certId: string) => {
    deleteHeroCertificateFromAlbum(certId, activeChildId);
    if (previewCert?.id === certId) setPreviewCert(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'ألبوم شهادات وأوسمة البطل' : 'Hero Certificates Album'}
    >
      <div className="w-full max-w-4xl rounded-3xl border border-[#C9A24B]/60 bg-[var(--bg-surface)] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 bg-[#0f3528] text-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#C9A24B]/20 border border-[#C9A24B]/60 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#F2D58B]" />
            </span>
            <div className="min-w-0">
              <h3 className="font-editorial text-sm sm:text-base font-extrabold break-words leading-snug">
                {isAr
                  ? activeChild
                    ? `ألبوم شهادات البطل ${activeChild.name}`
                    : 'ألبوم شهادات وأوسمة البطل'
                  : activeChild
                    ? `${activeChild.name}’s Hero Certificates Album`
                    : 'Hero Certificates & Medals Album'}
              </h3>
              <p className="text-[11px] text-white/80 break-words leading-snug">
                {isAr
                  ? 'كل شهادة يتم حفظها أو مشاركتها تُحفظ هنا تلقائياً لتبقى ذكرى جميلة'
                  : 'Every certificate saved or shared is archived here automatically'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div ref={bodyScrollRef} className="p-4 sm:p-5 overflow-y-auto zahed-scroll-contain flex-1 space-y-4">
          {previewCert && (
            <div className="rounded-2xl border border-[#C9A24B]/55 bg-[var(--bg-canvas)] p-3.5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-editorial text-sm sm:text-base font-extrabold text-[var(--text-primary)] break-words leading-snug">
                    {previewCert.childName} · {previewCert.storyTitle}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="min-h-[32px] px-2.5 rounded-lg border border-[var(--border-hairline)] text-xs font-bold text-[var(--text-secondary)] cursor-pointer"
                >
                  {isAr ? 'إغلاق المعاينة' : 'Close Preview'}
                </button>
              </div>
              <img
                src={previewCert.imageDataUrl}
                alt={previewCert.storyTitle}
                className="w-full max-h-[52vh] object-contain rounded-xl border border-[var(--border-hairline)] bg-black/5"
              />
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownload(previewCert)}
                  className="min-h-[38px] px-3.5 rounded-xl bg-[#2D5A27] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isAr ? 'حفظ على الجهاز' : 'Save'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleShare(previewCert)}
                  className="min-h-[38px] px-3.5 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'مشاركة' : 'Share'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint(previewCert)}
                  className="min-h-[38px] px-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{isAr ? 'طباعة' : 'Print'}</span>
                </button>
              </div>
            </div>
          )}

          {items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#2D5A27]/12 dark:bg-[#C9A24B]/15 text-[#2D5A27] dark:text-[#F0CB75] flex items-center justify-center mx-auto">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-editorial text-base font-extrabold text-[var(--text-primary)]">
                  {isAr ? 'الألبوم جاهز لأول شهادة بطل!' : 'Your Hero Album is ready!'}
                </h4>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                  {isAr
                    ? 'بعد إنهاء أي حدوتة أو مهمة، اضغط «شهادة البطل» ثم احفظها لتظهر هنا فوراً كأول وسام في ألبومك.'
                    : 'Finish any story or mission and save a Hero Certificate to see it archived here.'}
                </p>
              </div>
              {onCreateNew && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onCreateNew();
                  }}
                  className="min-h-[40px] px-5 rounded-xl bg-[#2D5A27] text-white text-xs sm:text-sm font-extrabold cursor-pointer hover:opacity-95"
                >
                  {isAr ? 'صمّم شهادة بطل الآن' : 'Design Hero Certificate Now'}
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {items.map((cert) => {
                const dateText = new Date(cert.createdAt).toLocaleDateString(
                  isAr ? 'ar-EG' : 'en-US',
                  { month: 'short', day: 'numeric', year: 'numeric' }
                );
                return (
                  <div
                    key={cert.id}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="block w-full aspect-video bg-black/5 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={cert.imageDataUrl}
                        alt={cert.storyTitle}
                        className="w-full h-full object-cover hover:scale-[1.02] transition-transform"
                      />
                    </button>
                    <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="font-editorial text-sm font-extrabold text-[var(--text-primary)] break-words leading-snug">
                          {cert.childName}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] break-words leading-snug">
                          {cert.storyTitle}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] mt-1 flex items-center gap-2">
                          <span>{dateText}</span>
                          {cert.starsCount > 0 && (
                            <span className="inline-flex items-center gap-0.5 text-[#9A6F1C] dark:text-[#F0CB75] font-bold">
                              <Star className="w-3 h-3 fill-current" />
                              {formatDigits(cert.starsCount, isAr)}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-[var(--border-hairline)]">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDownload(cert)}
                            aria-label={isAr ? 'حفظ' : 'Save'}
                            className="w-8 h-8 rounded-lg bg-[#2D5A27]/12 text-[#2D5A27] dark:bg-[#C9A24B]/18 dark:text-[#F0CB75] inline-flex items-center justify-center cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleShare(cert)}
                            aria-label={isAr ? 'مشاركة' : 'Share'}
                            className="w-8 h-8 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePrint(cert)}
                            aria-label={isAr ? 'طباعة' : 'Print'}
                            className="w-8 h-8 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDelete(cert.id)}
                          aria-label={isAr ? 'حذف' : 'Delete'}
                          className="w-8 h-8 rounded-lg text-rose-600/80 hover:bg-rose-500/10 inline-flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
