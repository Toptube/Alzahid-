import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookmarkCheck, Cloud, History, LogIn } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  subscribeReadingProgress,
  type ReadingProgressItem,
} from '../../lib/readingProgressService';

interface ContinueReadingBannerProps {
  /** If provided, focuses on this specific section; otherwise shows the latest across the whole app */
  sectionId?: string;
  /** Maximum recent items to display as quick chips on Home */
  maxRecent?: number;
}

export const ContinueReadingBanner: React.FC<ContinueReadingBannerProps> = ({
  sectionId,
  maxRecent = 3,
}) => {
  const { lang, navigateByHref, navigate } = useApp();
  const { user } = useAuth();
  const isAr = lang === 'ar';
  const [items, setItems] = useState<ReadingProgressItem[]>([]);

  useEffect(() => {
    return subscribeReadingProgress(setItems);
  }, []);

  const primary = sectionId
    ? items.find((x) => x.sectionId === sectionId) || null
    : items[0] || null;

  if (!primary) return null;

  const others = sectionId
    ? []
    : items.filter((x) => x.sectionId !== primary.sectionId).slice(0, Math.max(0, maxRecent - 1));

  const DirArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="rounded-2xl border border-[var(--zahed-gold)]/55 bg-gradient-to-br from-[var(--zahed-petrol)] to-[var(--zahed-midnight)] text-[var(--zahed-ivory)] p-4 sm:p-5 shadow-xs space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[var(--zahed-gold)]">
            <span className="inline-flex items-center gap-1.5">
              <History className="w-3.5 h-3.5" />
              <span>{isAr ? 'أكمل من حيث توقفت' : 'Continue Where You Left Off'}</span>
            </span>
            {user?.emailVerified ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-emerald-200">
                <Cloud className="w-3 h-3" />
                <span>{isAr ? 'محفوظ في حسابك' : 'Synced to your account'}</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => navigate({ view: 'account' })}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-[10px] text-[var(--zahed-ivory)] cursor-pointer transition-colors"
              >
                <LogIn className="w-3 h-3" />
                <span>
                  {isAr ? 'سجّل الدخول للحفظ السحابي' : 'Sign in for cloud sync'}
                </span>
              </button>
            )}
          </div>

          <div className="font-editorial text-lg sm:text-xl font-bold text-white truncate">
            {isAr ? primary.titleAr : primary.titleEn}
          </div>
          {(isAr ? primary.subtitleAr : primary.subtitleEn) && (
            <div className="text-xs text-white/80 truncate">
              {isAr ? primary.subtitleAr : primary.subtitleEn}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigateByHref(primary.routePath)}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-95 transition-opacity shrink-0"
        >
          <BookmarkCheck className="w-4 h-4" />
          <span>{isAr ? 'متابعة القراءة الآن' : 'Resume Now'}</span>
          <DirArrow className="w-4 h-4" />
        </button>
      </div>

      {others.length > 0 && (
        <div className="pt-2.5 border-t border-white/15 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold text-white/70">
            {isAr ? 'آخر ما قرأت أيضاً:' : 'Recently visited:'}
          </span>
          {others.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => navigateByHref(item.routePath)}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white/95 cursor-pointer transition-colors truncate max-w-[240px]"
            >
              {isAr ? item.titleAr : item.titleEn}
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
