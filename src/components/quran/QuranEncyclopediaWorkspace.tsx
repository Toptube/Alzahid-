import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Download,
  GitBranch,
  GraduationCap,
  Home,
  ListOrdered,
  Radio,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QURAN_HUB_UI_9 } from '../../data/quranTafsirHadithUi9';
import { ZahidMushafExperience } from '../../mushaf/mushafModule';
import { QuranOfflineDownloadModal } from '../readers/QuranOfflineDownloadModal';
import { QuranKhatmahPlanner } from './QuranKhatmahPlanner';
import { QuranSurahIndexPanel } from './QuranSurahIndexPanel';
import { QuranThematicTree } from './QuranThematicTree';

type QuranViewMode = 'hub' | 'mushaf' | 'surah-index' | 'thematic' | 'khatmah';

interface QuranEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

function resolveQuranView(branchId?: string): QuranViewMode {
  if (!branchId || branchId === 'all' || branchId === 'hub') return 'hub';
  if (branchId === 'mushaf') return 'mushaf';
  if (branchId === 'surah-index' || branchId === 'quran-surahs') return 'surah-index';
  if (branchId === 'thematic' || branchId === 'quran-tadabbur') return 'thematic';
  if (branchId === 'khatmah') return 'khatmah';
  return 'mushaf';
}

export const QuranEncyclopediaWorkspace: React.FC<QuranEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = QURAN_HUB_UI_9[locale] || QURAN_HUB_UI_9.en;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [viewMode, setViewMode] = useState<QuranViewMode>(() => resolveQuranView(initialBranchId));
  const [jumpTarget, setJumpTarget] = useState<{
    surah: number;
    ayah: number;
    launchMode?: 'read_only' | 'read_and_listen';
  } | null>(null);
  const [offlineOpen, setOfflineOpen] = useState(false);

  useEffect(() => {
    let resolved = resolveQuranView(initialBranchId);
    try {
      const rawJump = sessionStorage.getItem('zahed_quran_jump_target');
      if (rawJump) {
        const parsed = JSON.parse(rawJump) as {
          surah?: number;
          ayah?: number;
          launchMode?: 'read_only' | 'read_and_listen';
        };
        if (parsed && typeof parsed.surah === 'number' && parsed.surah >= 1 && parsed.surah <= 114) {
          resolved = 'mushaf';
          setJumpTarget({
            surah: parsed.surah,
            ayah: typeof parsed.ayah === 'number' && parsed.ayah >= 1 ? parsed.ayah : 1,
            launchMode: parsed.launchMode || 'read_only',
          });
        }
        sessionStorage.removeItem('zahed_quran_jump_target');
      }
    } catch {
      // ignore
    }
    setViewMode(resolved);
  }, [initialBranchId]);

  const openBranch = (next: QuranViewMode) => {
    setViewMode(next);
    navigate({
      view: 'encyclopedia',
      slug: 'quran',
      branchId: next === 'hub' ? undefined : next,
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openMushafAt = (
    surah: number,
    ayah: number,
    launchMode?: 'read_only' | 'read_and_listen'
  ) => {
    setJumpTarget({ surah, ayah, launchMode: launchMode || 'read_only' });
    openBranch('mushaf');
  };

  const activeBreadcrumbLabel =
    viewMode === 'mushaf'
      ? ui.mushafTitle
      : viewMode === 'surah-index'
        ? ui.indexTitle
        : viewMode === 'thematic'
          ? ui.thematicTitle
          : ui.khatmahTitle;

  if (viewMode === 'hub') {
    const gatewayCards = [
      {
        id: 'mushaf',
        icon: BookOpen,
        title: ui.mushafTitle,
        desc: ui.mushafDesc,
        cta: ui.mushafCta,
        onClick: () => openBranch('mushaf'),
        featured: true,
      },
      {
        id: 'surah-index',
        icon: ListOrdered,
        title: ui.indexTitle,
        desc: ui.indexDesc,
        cta: ui.indexCta,
        onClick: () => openBranch('surah-index'),
      },
      {
        id: 'thematic',
        icon: GitBranch,
        title: ui.thematicTitle,
        desc: ui.thematicDesc,
        cta: ui.thematicCta,
        onClick: () => openBranch('thematic'),
      },
      {
        id: 'khatmah',
        icon: CalendarCheck,
        title: ui.khatmahTitle,
        desc: ui.khatmahDesc,
        cta: ui.khatmahCta,
        onClick: () => openBranch('khatmah'),
      },
      {
        id: 'group_khatmah',
        icon: Users,
        title: ui.groupKhatmahTitle,
        desc: ui.groupKhatmahDesc,
        cta: ui.groupKhatmahCta,
        onClick: () => navigate({ view: 'group_khatmah' }),
      },
      {
        id: 'memorization',
        icon: GraduationCap,
        title: ui.hifzTitle,
        desc: ui.hifzDesc,
        cta: ui.hifzCta,
        onClick: () => navigate({ view: 'memorization' }),
      },
      {
        id: 'radio',
        icon: Radio,
        title: ui.radioTitle,
        desc: ui.radioDesc,
        cta: ui.radioCta,
        onClick: () => navigate({ view: 'radio' }),
      },
      {
        id: 'offline',
        icon: Download,
        title: ui.offlineTitle,
        desc: ui.offlineDesc,
        cta: ui.offlineCta,
        onClick: () => setOfflineOpen(true),
      },
    ];

    return (
      <div className="space-y-5">
        <section className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-7 space-y-2.5">
          <p className="text-xs font-bold text-[var(--zahed-gold)]">{ui.kicker}</p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug">
            {ui.title}
          </h2>
          <p className="text-sm text-[var(--zahed-ivory)]/85 max-w-2xl leading-relaxed">
            {ui.subtitle}
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gatewayCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={card.onClick}
                className={`text-start rounded-2xl border p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                  card.featured
                    ? 'border-[var(--zahed-gold)] bg-[var(--bg-surface)] hover:border-[var(--zahed-petrol)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-secondary)]">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{ui.homeLabel}</span>
                  </div>
                  <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{card.cta}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" />
                </div>
              </button>
            );
          })}
        </div>

        {offlineOpen && (
          <QuranOfflineDownloadModal
            lang={lang}
            onClose={() => setOfflineOpen(false)}
            onOpenQuran={() => {
              setOfflineOpen(false);
              openBranch('mushaf');
            }}
          />
        )}
      </div>
    );
  }

  if (viewMode === 'mushaf') {
    return (
      <div className="fixed inset-0 z-50 w-screen h-[100dvh] overflow-hidden">
        <ZahidMushafExperience
          initialSurah={jumpTarget?.surah}
          initialAyah={jumpTarget?.ayah}
          initialLaunchMode={jumpTarget?.launchMode}
          initialOpenHifz={
            initialBranchId === 'hifz' || initialBranchId === 'quran-memorization'
          }
          onBack={() => openBranch('hub')}
          backLabel={ui.backGateway}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <nav
        aria-label={ui.homeLabel}
        className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
          <button
            type="button"
            onClick={() => openBranch('hub')}
            className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{ui.homeLabel}</span>
          </button>
          <span className="text-[var(--text-muted)]">/</span>
          <span className="font-semibold text-[var(--text-primary)] truncate">
            {activeBreadcrumbLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => openBranch('hub')}
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer shrink-0"
        >
          <BackArrow className="w-3.5 h-3.5" />
          <span>{ui.backGateway}</span>
        </button>
      </nav>

      {viewMode === 'surah-index' && (
        <QuranSurahIndexPanel onSelectSurah={(surah) => openMushafAt(surah, 1)} />
      )}

      {viewMode === 'thematic' && (
        <QuranThematicTree onJumpToMushaf={(surah, ayah) => openMushafAt(surah, ayah)} />
      )}

      {viewMode === 'khatmah' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--zahed-gold)]/45 bg-gradient-to-l from-[var(--zahed-petrol)] to-[#0d2f34] p-4 sm:p-5 text-[var(--zahed-ivory)] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="h-11 w-11 rounded-xl bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)]/40 text-[var(--zahed-gold-soft)] flex items-center justify-center shrink-0">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-[var(--zahed-ivory)]">
                  {ui.groupKhatmahTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 mt-0.5 leading-relaxed">
                  {ui.groupKhatmahDesc}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate({ view: 'group_khatmah' })}
              className="min-h-[44px] px-4 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] font-extrabold text-sm hover:opacity-95 transition-opacity shrink-0 cursor-pointer"
            >
              {ui.groupKhatmahCta}
            </button>
          </div>
          <QuranKhatmahPlanner
            onJumpToMushaf={(surah, ayah, launchMode) => openMushafAt(surah, ayah, launchMode)}
          />
        </div>
      )}
    </div>
  );
};
