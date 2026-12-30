import React, { useEffect, useState } from 'react';
import { Bookmark, HeartHandshake, LogIn, Palette, Share2, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import {
  OPEN_GUEST_AUTH_GATE_EVENT,
  type GuestAuthGatePayload,
  type GuestFeatureKind,
} from '../../lib/guestAuthGate';
import { openWelcomeAuthModal } from '../account/WelcomeAuthModal';

const FEATURE_COPY: Record<
  GuestFeatureKind,
  {
    titleAr: string;
    titleEn: string;
    descAr: string;
    descEn: string;
  }
> = {
  share: {
    titleAr: 'سجّل الدخول أولاً للمشاركة ونشر الخير',
    titleEn: 'Sign In Free to Share',
    descAr:
      'للمشاركة المباشرة عبر واتساب وفيسبوك ونسخ بطاقات النشر، يُرجى تسجيل الدخول المجاني أولاً.',
    descEn:
      'Please sign in for free to share links directly to WhatsApp, Facebook, and social networks.',
  },
  studio: {
    titleAr: 'سجّل الدخول أولاً لاستخدام استوديو البطاقات',
    titleEn: 'Sign In Free to Use the Card Studio',
    descAr:
      'لتصميم وتنزيل البطاقات الدعوية والقرآنية وحفظها، يُرجى تسجيل الدخول المجاني أولاً.',
    descEn:
      'Please sign in for free to design, customize, and download Quranic and scholarly cards.',
  },
  bookmark: {
    titleAr: 'سجّل الدخول أولاً لحفظ مكان القراءة والمفضلة',
    titleEn: 'Sign In Free to Save Your Reading Spot',
    descAr:
      'حتى نحفظ لك موضع قراءتك وعلاماتك المرجعية ومفضلاتك وتجدها دائماً، يُرجى تسجيل الدخول المجاني أولاً.',
    descEn:
      'Sign in for free so we can preserve your bookmarks, favorites, and exact reading progress.',
  },
  save: {
    titleAr: 'سجّل الدخول أولاً لحفظ تقدمك وإعداداتك',
    titleEn: 'Sign In Free to Save Progress',
    descAr:
      'لتفعيل الحفظ والاستفادة الكاملة من جميع مزايا موسوعة الزاهد، يُرجى تسجيل الدخول المجاني أولاً.',
    descEn:
      'Sign in for free to save your progress and unlock all features of Al-Zahid Encyclopedia.',
  },
};

export const GuestAuthGateModal: React.FC = () => {
  const { lang } = useApp();
  const { user } = useAuth();
  const isAr = lang === 'ar';

  const [payload, setPayload] = useState<GuestAuthGatePayload | null>(null);

  useBodyScrollLock(Boolean(payload));

  useEffect(() => {
    const onOpen = (ev: Event) => {
      const detail = (ev as CustomEvent<GuestAuthGatePayload>).detail;
      if (detail) {
        setPayload(detail);
      }
    };
    window.addEventListener(OPEN_GUEST_AUTH_GATE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_GUEST_AUTH_GATE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (user && payload) {
      setPayload(null);
    }
  }, [user, payload]);

  if (!payload || user) return null;

  const copy = FEATURE_COPY[payload.feature] || FEATURE_COPY.save;
  const Icon =
    payload.feature === 'share'
      ? Share2
      : payload.feature === 'studio'
        ? Palette
        : Bookmark;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? copy.titleAr : copy.titleEn}
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs overflow-hidden overscroll-contain"
      onClick={() => setPayload(null)}
    >
      <div
        className="w-full max-w-md max-h-[90dvh] flex flex-col rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/45 text-[var(--zahed-gold)] flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4" />
            </div>
            <h2 className="font-editorial text-base sm:text-lg font-bold leading-snug">
              {isAr ? copy.titleAr : copy.titleEn}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPayload(null)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-4">
          <p className="text-sm text-[var(--text-primary)] leading-relaxed">
            {isAr
              ? payload.customMessageAr || copy.descAr
              : payload.customMessageEn || copy.descEn}
          </p>

          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <HeartHandshake className="w-4 h-4 shrink-0" />
              <span>
                {isAr
                  ? 'مجاني ١٠٠٪ — صدقة جارية وعلم يُنتفع به'
                  : '100% Free — An Ongoing Charity for Knowledge'}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {isAr
                ? 'لا نطلب أي رسوم ولا اشتراكات؛ تسجيلك المجاني يحفظ تقدمك ومفضلاتك ويساعد في وصول هذا العلم النافع للمزيد من الناس بإذن الله.'
                : 'No fees or subscriptions ever — free sign-in keeps your progress synced and helps spread authentic beneficial knowledge.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setPayload(null);
                openWelcomeAuthModal('login');
              }}
              className="flex-1 min-h-[44px] px-4 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95"
            >
              <LogIn className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'تسجيل الدخول المجاني الآن' : 'Sign In Free Now'}</span>
            </button>
            <button
              type="button"
              onClick={() => setPayload(null)}
              className="min-h-[44px] px-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {isAr ? 'متابعة التصفح' : 'Continue Browsing'}
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>
              {isAr ? 'دخول سريع وآمن بحساب جوجل أو البريد الإلكتروني' : 'Fast, secure sign-in with Google or email'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
