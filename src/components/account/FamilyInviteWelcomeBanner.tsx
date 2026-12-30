import React, { useEffect, useState } from 'react';
import { Baby, BookOpen, Heart, LogOut, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ENCYCLOPEDIA_MAP } from '../../data/encyclopedias';
import type { AppLocale } from '../../i18n/languages';
import {
  activateChildMode,
  clearActiveChildMode,
  getWarmInviteGreeting,
  loadActiveChildMode,
  loadFamilyTreeState,
  OWNER_ROLE_LABELS,
  parseFamilyInviteFromUrl,
  type ActiveChildModeState,
  type FamilyInvitePayload,
} from '../../lib/familyTreeService';

const BANNER_COPY: Record<
  AppLocale,
  {
    activeKids: string;
    activeYouth: string;
    preparedBy: string;
    exitParent: string;
    sectionsReady: string;
    later: string;
  }
> = {
  ar: {
    activeKids: 'وضع عالم البراعم مفعّل لـ',
    activeYouth: 'مسار الشباب مفعّل لـ',
    preparedBy: 'مُعدّ بحب من',
    exitParent: 'خروج (للأهل)',
    sectionsReady: 'الأقسام المجهّزة لك:',
    later: 'لاحقاً',
  },
  en: {
    activeKids: 'Kids World active for',
    activeYouth: 'Youth Track active for',
    preparedBy: 'prepared with love by',
    exitParent: 'Parent Exit',
    sectionsReady: 'Sections ready for you:',
    later: 'Later',
  },
  es: {
    activeKids: 'Mundo Infantil activo para',
    activeYouth: 'Ruta Juvenil activa para',
    preparedBy: 'preparado con cariño por',
    exitParent: 'Salida para padres',
    sectionsReady: 'Secciones preparadas para ti:',
    later: 'Más tarde',
  },
  fr: {
    activeKids: 'Mode Enfants actif pour',
    activeYouth: 'Espace Jeunes actif pour',
    preparedBy: 'préparé par',
    exitParent: 'Sortie parents',
    sectionsReady: 'Sections prêtes pour toi :',
    later: 'Plus tard',
  },
  nl: {
    activeKids: 'Kindermodus actief voor',
    activeYouth: 'Jongerenpad actief voor',
    preparedBy: 'klaargezet door',
    exitParent: 'Ouder-uitgang',
    sectionsReady: 'Onderdelen klaar voor jou:',
    later: 'Later',
  },
  de: {
    activeKids: 'Kindermodus aktiv für',
    activeYouth: 'Jugendmodus aktiv für',
    preparedBy: 'vorbereitet von',
    exitParent: 'Eltern-Ausgang',
    sectionsReady: 'Für dich vorbereitet:',
    later: 'Später',
  },
  tr: {
    activeKids: 'Çocuk Modu aktif:',
    activeYouth: 'Gençlik Yolu aktif:',
    preparedBy: 'hazırlayan:',
    exitParent: 'Ebeveyn Çıkışı',
    sectionsReady: 'Senin için hazır bölümler:',
    later: 'Sonra',
  },
  id: {
    activeKids: 'Mode Anak aktif untuk',
    activeYouth: 'Jalur Pemuda aktif untuk',
    preparedBy: 'disiapkan oleh',
    exitParent: 'Keluar (Orang Tua)',
    sectionsReady: 'Bagian yang disiapkan untukmu:',
    later: 'Nanti',
  },
  it: {
    activeKids: 'Modalità Bambini attiva per',
    activeYouth: 'Percorso Giovani attivo per',
    preparedBy: 'preparato da',
    exitParent: 'Uscita genitori',
    sectionsReady: 'Sezioni pronte per te:',
    later: 'Più tardi',
  },
};

export const FamilyInviteWelcomeBanner: React.FC = () => {
  const { locale, lang, uiStrings, navigate } = useApp();
  const copy = BANNER_COPY[locale] || BANNER_COPY.en;

  const [pendingInvite, setPendingInvite] = useState<FamilyInvitePayload | null>(() =>
    parseFamilyInviteFromUrl()
  );
  const [activeMode, setActiveMode] = useState<ActiveChildModeState | null>(() =>
    loadActiveChildMode()
  );

  useEffect(() => {
    const sync = () => setActiveMode(loadActiveChildMode());
    window.addEventListener('zahed:child-mode-changed', sync);
    window.addEventListener('zahed:backup-restored', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('zahed:child-mode-changed', sync);
      window.removeEventListener('zahed:backup-restored', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const clearInviteQueryFromUrl = () => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('familyInvite');
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  };

  const handleAcceptInvite = () => {
    if (!pendingInvite) return;
    const roleLabel =
      OWNER_ROLE_LABELS[pendingInvite.inviterRoleKey][locale] ||
      OWNER_ROLE_LABELS[pendingInvite.inviterRoleKey].en;

    if (pendingInvite.cloudInviteId) {
      const currentTree = loadFamilyTreeState(undefined, locale);
      const inviteId = pendingInvite.cloudInviteId;
      void import('../../lib/familyTreeCloudService').then(({ respondToCloudFamilyInvite }) =>
        respondToCloudFamilyInvite({
          inviteId,
          decision: 'accepted',
          currentTreeState: currentTree,
        })
      );
    }

    if (pendingInvite.tier !== 'adult') {
      const mode = activateChildMode({
        memberId: pendingInvite.code,
        memberName: pendingInvite.name,
        inviterName: pendingInvite.inviter,
        inviterRoleLabel: roleLabel,
        tier: pendingInvite.tier,
        allowedSlugs: pendingInvite.slugs,
        activatedAt: Date.now(),
      });
      setActiveMode(mode);
    }

    const targetTier = pendingInvite.tier;
    clearInviteQueryFromUrl();
    setPendingInvite(null);

    if (targetTier === 'kids') {
      navigate({ view: 'encyclopedia', slug: 'buds' });
    } else if (targetTier === 'youth') {
      navigate({ view: 'encyclopedia', slug: 'youth' });
    } else {
      navigate({ view: 'home' });
    }
  };

  const handleDismissInvite = () => {
    clearInviteQueryFromUrl();
    setPendingInvite(null);
  };

  const handleExitChildMode = () => {
    clearActiveChildMode();
    setActiveMode(null);
  };

  const getEncTitle = (slug: string) =>
    uiStrings.encyclopediaTitles[slug] ||
    ENCYCLOPEDIA_MAP[slug]?.shortTitle[lang] ||
    slug;

  return (
    <>
      {/* Active Child / Youth Mode Reassuring Top Strip */}
      {activeMode && activeMode.tier !== 'adult' && (
        <div className="bg-amber-500/15 dark:bg-amber-500/20 border-b border-[var(--accent-gold-line)] px-4 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <Baby className="w-4 h-4 shrink-0" />
              <span>
                {activeMode.tier === 'kids' ? copy.activeKids : copy.activeYouth}{' '}
                {activeMode.memberName}
                {activeMode.inviterRoleLabel
                  ? ` (${copy.preparedBy} ${activeMode.inviterRoleLabel})`
                  : ''}
              </span>
            </div>
            <button
              type="button"
              onClick={handleExitChildMode}
              className="min-h-[30px] px-3 py-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--accent-gold)]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{copy.exitParent}</span>
            </button>
          </div>
        </div>
      )}

      {/* Full-Screen Warm Age-Personalized Family Invite Greeting Modal */}
      {pendingInvite && (() => {
        const greeting = getWarmInviteGreeting(pendingInvite, locale);
        return (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-hidden"
          >
            <div className="w-full max-w-lg max-h-[90dvh] flex flex-col rounded-3xl border-2 border-[var(--accent-gold)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden">
              <div className="shrink-0 flex items-center justify-end px-4 pt-3 pb-1">
                <button
                  type="button"
                  onClick={handleDismissInvite}
                  aria-label={copy.later}
                  className="min-w-[36px] min-h-[36px] rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 pb-6 sm:pb-8 pt-1 space-y-5">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shadow-md">
                  {pendingInvite.tier === 'kids' ? (
                    <Baby className="w-8 h-8" />
                  ) : (
                    <Heart className="w-8 h-8" />
                  )}
                </div>

                <div className="text-center space-y-2.5">
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)] leading-snug">
                    {greeting.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {greeting.body}
                  </p>
                </div>

                {pendingInvite.tier !== 'adult' && pendingInvite.slugs.length > 0 && (
                  <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)]">
                      <ShieldCheck className="w-4 h-4 text-[var(--status-approved)]" />
                      <span>{copy.sectionsReady}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {pendingInvite.slugs.slice(0, 8).map((slug) => (
                        <span
                          key={slug}
                          className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1"
                        >
                          <BookOpen className="w-3 h-3 text-[var(--accent-secondary)]" />
                          <span>{getEncTitle(slug)}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleAcceptInvite}
                    className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm sm:text-base font-bold cursor-pointer hover:opacity-95 transition-opacity"
                  >
                    {greeting.cta}
                  </button>
                  <button
                    type="button"
                    onClick={handleDismissInvite}
                    className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-2xl border border-[var(--border-strong)] text-xs sm:text-sm font-semibold text-[var(--text-secondary)] cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    {copy.later}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </>
  );
};
