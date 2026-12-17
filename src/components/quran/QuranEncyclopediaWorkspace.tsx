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
import { QuranSurahIndexPanel } from './QuranSurahIndexPanel';
import { QuranThematicTree } from './QuranThematicTree';

type QuranViewMode = 'hub' | 'mushaf' | 'surah-index' | 'thematic';

interface MushafLaunchOptions {
  openHifz?: boolean;
  hifzTab?: 'hifz' | 'khatmah';
  openOffline?: boolean;
}

interface QuranEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

function resolveQuranView(branchId?: string): QuranViewMode {
  if (!branchId || branchId === 'all' || branchId === 'hub') return 'hub';
  if (
    branchId === 'mushaf' ||
    branchId === 'khatmah' ||
    branchId === 'hifz' ||
    branchId === 'quran-memorization' ||
    branchId === 'offline'
  ) {
    return 'mushaf';
  }
  if (branchId === 'surah-index' || branchId === 'quran-surahs') return 'surah-index';
  if (branchId === 'thematic' || branchId === 'quran-tadabbur') return 'thematic';
  return 'mushaf';
}

function resolveLaunchOptions(branchId?: string): MushafLaunchOptions {
  if (branchId === 'khatmah') return { openHifz: true, hifzTab: 'khatmah' };
  if (branchId === 'hifz' || branchId === 'quran-memorization') {
    return { openHifz: true, hifzTab: 'hifz' };
  }
  if (branchId === 'offline') return { openOffline: true };
  return {};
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
  const [mushafLaunch, setMushafLaunch] = useState<MushafLaunchOptions>(() =>
    resolveLaunchOptions(initialBranchId)
  );
  const [jumpTarget, setJumpTarget] = useState<{
    surah: number;
    ayah: number;
    launchMode?: 'read_only' | 'read_and_listen';
  } | null>(null);
  const [pageJump, setPageJump] = useState<number | undefined>(undefined);

  useEffect(() => {
    let resolved = resolveQuranView(initialBranchId);
    setMushafLaunch(resolveLaunchOptions(initialBranchId));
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

  const openBranch = (
    next: QuranViewMode,
    launch?: MushafLaunchOptions,
    preserveJump = false
  ) => {
    if (!preserveJump) {
      setJumpTarget(null);
      setPageJump(undefined);
    }
    setMushafLaunch(launch || {});
    setViewMode(next);
    const nextBranchId =
      next === 'hub'
        ? undefined
        : next === 'mushaf' && launch?.openOffline
          ? 'offline'
          : next === 'mushaf' && launch?.openHifz
            ? launch.hifzTab === 'khatmah'
              ? 'khatmah'
              : 'hifz'
            : next;
    navigate({
      view: 'encyclopedia',
      slug: 'quran',
      branchId: nextBranchId,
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
    setPageJump(undefined);
    setJumpTarget({ surah, ayah, launchMode: launchMode || 'read_only' });
    openBranch('mushaf', undefined, true);
  };

  const openMushafAtPage = (pageNumber: number) => {
    setJumpTarget(null);
    setPageJump(pageNumber);
    openBranch('mushaf', undefined, true);
  };

  const activeBreadcrumbLabel =
    viewMode === 'mushaf'
      ? ui.mushafTitle
      : viewMode === 'surah-index'
        ? ui.indexTitle
        : ui.thematicTitle;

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
        onClick: () => openBranch('mushaf', { openHifz: true, hifzTab: 'khatmah' }),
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
        onClick: () => openBranch('mushaf', { openHifz: true, hifzTab: 'hifz' }),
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
        onClick: () => openBranch('mushaf', { openOffline: true }),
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
      </div>
    );
  }

  if (viewMode === 'mushaf') {
    return (
      <div className="fixed inset-0 z-50 w-screen h-[100dvh] overflow-hidden">
        <ZahidMushafExperience
          initialPage={pageJump}
          initialSurah={jumpTarget?.surah}
          initialAyah={jumpTarget?.ayah}
          initialLaunchMode={jumpTarget?.launchMode}
          initialOpenHifz={Boolean(mushafLaunch.openHifz)}
          initialHifzTab={mushafLaunch.hifzTab || 'hifz'}
          initialOpenOffline={Boolean(mushafLaunch.openOffline)}
          onOpenGroupKhatmah={() => navigate({ view: 'group_khatmah' })}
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
        <QuranSurahIndexPanel
          onSelectSurah={(surah) => openMushafAt(surah, 1)}
          onSelectPage={(page) => openMushafAtPage(page)}
        />
      )}

      {viewMode === 'thematic' && (
        <QuranThematicTree onJumpToMushaf={(surah, ayah) => openMushafAt(surah, ayah)} />
      )}
    </div>
  );
};
