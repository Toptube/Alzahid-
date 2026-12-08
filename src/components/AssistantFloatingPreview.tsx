import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ASSISTANT_TRANSPARENT_ICON_SRC =
  '/assets/aistudio/____________________951f89fb.png';

/**
 * Floating launcher for "المساعد الزاهد" using the exact transparent PNG provided by the user.
 * Rendered strictly as-is: NO circle, NO square, NO background, NO border/frame.
 */
export const AssistantFloatingPreview: React.FC = () => {
  const { lang, navigate } = useApp();
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const DirArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  if (imgError) {
    return null;
  }

  return (
    <div className="fixed bottom-4 end-4 z-30 flex flex-col items-end gap-3 pointer-events-none">
      {open && (
        <div
          role="dialog"
          aria-label={lang === 'ar' ? 'المساعد الزاهد' : 'Al-Zahid Assistant'}
          className="pointer-events-auto w-[min(90vw,22rem)] rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-lg space-y-3"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-editorial text-lg font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {lang === 'ar' ? 'المساعد الزاهد' : 'Al-Zahid Assistant'}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                {lang === 'ar'
                  ? 'قيد التجهيز للمرحلة ٥ — بحث موثّق بلا أي API خارجي'
                  : 'Scheduled for Stage 5 — Zero-API Verified Encyclopedia Search'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {lang === 'ar'
              ? 'أهلاً بك يا صديقي! في المرحلة الخامسة سأساعدك بالبحث المباشر داخل نصوص الموسوعة المعتمدة فقط وبمصادرها دون أي ذكاء اصطناعي خارجي. وحتى ذلك الحين يمكنك استخدام البحث الشامل الآن.'
              : 'Welcome! In Stage 5, this assistant will search directly across approved encyclopedia texts with exact citations and zero external AI APIs. In the meantime, try Comprehensive Search.'}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate({ view: 'search' });
              }}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'افتح البحث الشامل' : 'Open Search'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                navigate({ view: 'encyclopedia', slug: 'companion' });
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{lang === 'ar' ? 'منهج المساعد' : 'Charter'}</span>
              <DirArrow className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Exact transparent PNG icon: strictly NO circle, NO square, NO background, NO border */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={lang === 'ar' ? 'المساعد الزاهد' : 'Al-Zahid Assistant'}
        title={lang === 'ar' ? 'المساعد الزاهد' : 'Al-Zahid Assistant'}
        className="pointer-events-auto p-0 m-0 bg-transparent border-0 rounded-none shadow-none cursor-pointer transition-transform duration-150 hover:scale-105 focus-visible:outline-2"
      >
        <img
          src={ASSISTANT_TRANSPARENT_ICON_SRC}
          alt={lang === 'ar' ? 'أيقونة المساعد الزاهد' : 'Al-Zahid Assistant icon'}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-16 h-16 sm:w-[74px] sm:h-[74px] object-contain block select-none"
        />
      </button>
    </div>
  );
};
