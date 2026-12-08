import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Headphones,
  MessageSquareQuote,
  ScrollText,
  Search,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCms } from '../context/CmsContext';
import { ENCYCLOPEDIAS } from '../data/encyclopedias';
import type { EncyclopediaGroupId, KnowledgeLayerId } from '../types/zahed';
import { BrandMark } from '../components/BrandMark';
import { EncyclopediaIcon } from '../components/EncyclopediaIcon';
import { CmsActionButton, CmsBlocksRenderer } from '../components/CmsBlocksRenderer';
import sanctuaryBannerImg from '../assets/images/zahed_library_sanctuary_banner_1796695457708.jpg';
import islamicSciencesBannerImg from '../assets/images/zahed_islamic_sciences_banner_1796695457997.jpg';
import humanLifeBannerImg from '../assets/images/zahed_human_life_banner_1796695459144.jpg';

const GROUP_BANNERS: Record<EncyclopediaGroupId, string> = {
  islamic: islamicSciencesBannerImg,
  human: humanLifeBannerImg,
  tools: sanctuaryBannerImg,
};

const LAYER_IDS: KnowledgeLayerId[] = [
  'scripture',
  'tafsir_commentary',
  'fiqh_opinion',
  'editorial_summary',
  'human_sciences',
];

export const HomePage: React.FC = () => {
  const { lang, t, navigate } = useApp();
  const { settings, getPublishedHomePage } = useCms();
  const [searchInput, setSearchInput] = useState('');
  const [activeGroup, setActiveGroup] = useState<'all' | EncyclopediaGroupId>('all');

  const cmsHome = getPublishedHomePage();
  const heroGlobalButtons = useMemo(
    () => settings.globalButtons.filter((b) => !b.placement || b.placement === 'hero'),
    [settings.globalButtons]
  );

  const DirArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const visibleGroups = useMemo(() => {
    const orderMap = new Map(settings.menu.encyclopediaOrder.map((id, idx) => [id, idx]));
    const hiddenSet = new Set(settings.menu.hiddenEncyclopediaIds);
    const orderedAll = [...ENCYCLOPEDIAS]
      .filter((e) => !hiddenSet.has(e.id))
      .sort((a, b) => (orderMap.get(a.id) ?? a.order + 100) - (orderMap.get(b.id) ?? b.order + 100));

    const groupsToShow = activeGroup === 'all' ? settings.menu.groupOrder : [activeGroup];
    return groupsToShow.map((groupId) => ({
      id: groupId,
      meta: t.groups[groupId],
      items: orderedAll.filter((enc) => enc.group === groupId),
    }));
  }, [activeGroup, t, settings.menu]);

  const heroHeadline =
    (lang === 'ar' ? cmsHome?.titleAr : cmsHome?.titleEn || cmsHome?.titleAr) ||
    t.home.heroHeadline;
  const heroLead =
    (lang === 'ar' ? cmsHome?.subtitleAr : cmsHome?.subtitleEn || cmsHome?.subtitleAr) ||
    t.home.heroLead;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ view: 'search', query: searchInput.trim() });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-16 sm:space-y-20">
      {/* =====================================================================
          HERO SECTION — Curatorial Split Layout with Official Emblem Anchor
          ===================================================================== */}
      <section className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-8 sm:px-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Primary Editorial Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-semibold text-[var(--accent-secondary)] tracking-wide">
              <span>{t.home.heroKicker}</span>
              <span aria-hidden="true" className="mx-2 text-[var(--zahed-gold)]">·</span>
              <span>{t.brand.tagline}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
              {heroHeadline}
            </h1>

            <p className="text-base sm:text-[1.0625rem] text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              {heroLead}
            </p>

            {/* Working Global Search Entry */}
            <form onSubmit={handleSearchSubmit} className="pt-1">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder={t.home.searchPlaceholder}
                    aria-label={t.nav.search}
                    className="w-full min-h-[46px] ps-10 pe-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] hover:bg-[var(--zahed-petrol-hover)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] dark:hover:opacity-90 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.home.searchButton}
                </button>
              </div>
            </form>

            {/* Secondary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('encyclopedias-gateway')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer py-1"
              >
                <span>{t.home.exploreEncyclopedias}</span>
                <DirArrow className="w-4 h-4" />
              </button>
              <span aria-hidden="true" className="text-[var(--border-strong)]">|</span>
              <button
                type="button"
                onClick={() => navigate({ view: 'methodology', tab: 'layers' })}
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer py-1"
              >
                <ShieldCheck className="w-4 h-4 text-[var(--accent-secondary)]" />
                <span>{t.home.readMethodology}</span>
              </button>
            </div>

            {heroGlobalButtons.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {heroGlobalButtons.map((btn) => (
                  <CmsActionButton key={btn.id} btn={btn} />
                ))}
              </div>
            )}
          </div>

          {/* Official Emblem & Central Motto Column */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <BrandMark variant="full" size="hero" />

            <figure className="mt-6 pt-5 border-t border-[var(--accent-gold-line)] max-w-sm">
              <blockquote className="font-editorial text-lg sm:text-xl text-[var(--text-primary)] leading-relaxed">
                {t.brand.motto}
              </blockquote>
              <figcaption className="mt-2 text-xs text-[var(--text-muted)]">
                {t.brand.mottoAttribution}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================================================
          DIRECT QUICK-LAUNCH BAR — JUMP STRAIGHT INTO LIVING CONTENT
          ===================================================================== */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {lang === 'ar' ? 'ابدأ القراءة والاستماع مباشرة' : 'Start Reading & Listening Immediately'}
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            {
              slug: 'quran',
              icon: <BookOpen className="w-5 h-5" />,
              ar: 'المصحف الشريف',
              arSub: '١١٤ سورة بالرسم العثماني',
              en: 'Noble Quran',
              enSub: 'All 114 Surahs live',
            },
            {
              slug: 'audio',
              icon: <Headphones className="w-5 h-5" />,
              ar: 'التلاوات الصوتية',
              arSub: 'أكثر من ٢٤٠ قارئاً وتلاوات حية',
              en: 'Audio Recitations',
              enSub: '240+ reciters & live Surahs',
            },
            {
              slug: 'tafsir',
              icon: <BookOpen className="w-5 h-5" />,
              ar: 'التفسير ومشاهدة الآيات',
              arSub: '٦ تفاسير معتمدة وتلاوة متزامنة',
              en: 'Tafsir & Verse Theater',
              enSub: '6 live Tafsirs & synced audio',
            },
            {
              slug: 'hadith',
              icon: <ScrollText className="w-5 h-5" />,
              ar: 'الحديث والسنة',
              arSub: 'البخاري ومسلم والنووية',
              en: 'Hadith & Sunnah',
              enSub: 'Bukhari, Muslim & Nawawi',
            },
            {
              slug: 'adhkar',
              icon: <Sun className="w-5 h-5" />,
              ar: 'الأذكار والتسبيح',
              arSub: 'الصباح والمساء وبعد الصلاة',
              en: 'Daily Adhkar',
              enSub: 'Morning, evening & Tasbih',
            },
          ].map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: item.slug })}
              className="text-start p-4 rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] transition-colors cursor-pointer space-y-2"
            >
              <div className="text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {item.icon}
              </div>
              <div>
                <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                  {lang === 'ar' ? item.ar : item.en}
                </div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                  {lang === 'ar' ? item.arSub : item.enSub}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {cmsHome && cmsHome.blocks.length > 0 && (
        <CmsBlocksRenderer blocks={cmsHome.blocks} />
      )}

      {/* =====================================================================
          21 ENCYCLOPEDIAS GATEWAY — Grouped with Working Interactive Filter
          ===================================================================== */}
      <section id="encyclopedias-gateway" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[var(--accent-secondary)]">
              {t.home.viewAll21}
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {t.home.gatewaysTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {t.home.gatewaysSubtitle}
            </p>
          </div>

          {/* Interactive Group Filter Controls */}
          <div
            role="tablist"
            aria-label={t.home.gatewaysTitle}
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'all'}
              onClick={() => setActiveGroup('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeGroup === 'all'
                  ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.search.allGroups}
            </button>
            {settings.menu.groupOrder.map((gid) => (
              <button
                key={gid}
                type="button"
                role="tab"
                aria-selected={activeGroup === gid}
                onClick={() => setActiveGroup(gid)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeGroup === gid
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.groups[gid].countLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {visibleGroups.map((group) => (
            <div key={group.id} className="space-y-5">
              {/* Serene Architectural Group Banner */}
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--zahed-petrol)] min-h-[140px] sm:min-h-[164px] flex items-end">
                <img
                  src={GROUP_BANNERS[group.id]}
                  alt={group.meta.title}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d2331]/95 via-[#102a3a]/65 to-[#102a3a]/20" />
                <div className="relative z-10 w-full p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-[var(--zahed-ivory)]">
                  <div className="space-y-1 max-w-2xl">
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--zahed-ivory)]">
                      {group.meta.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">
                      {group.meta.description}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[var(--zahed-gold)] tabular-nums shrink-0">
                    {group.meta.countLabel}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {group.items.map((enc) => (
                  <button
                    key={enc.id}
                    type="button"
                    onClick={() => navigate({ view: 'encyclopedia', slug: enc.id })}
                    className="group text-start flex flex-col justify-between p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors duration-150 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] mb-3">
                        <span className="inline-flex items-center gap-2">
                          <EncyclopediaIcon
                            iconKey={enc.iconKey}
                            className="w-4 h-4 text-[var(--accent-secondary)]"
                          />
                          <span className="tabular-nums">
                            {String(enc.order).padStart(2, '0')}
                          </span>
                        </span>
                        <span className="tabular-nums">
                          {enc.branches.length} {t.home.branchesCount}
                        </span>
                      </div>

                      <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--zahed-petrol)] dark:group-hover:text-[var(--zahed-gold)] transition-colors">
                        {enc.title[lang]}
                      </h4>

                      <p className="mt-2 text-sm text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                        {enc.subtitle[lang]}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <span>{t.home.enterEncyclopedia}</span>
                      <DirArrow className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          FIVE-LAYER SCHOLARLY INTEGRITY OVERVIEW
          ===================================================================== */}
      <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-9 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {t.home.integrityTitle}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {t.home.integritySubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ view: 'methodology', tab: 'layers' })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>{t.home.integrityCta}</span>
            <DirArrow className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
          {LAYER_IDS.map((layerId) => (
            <div
              key={layerId}
              className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 space-y-2"
            >
              <h3 className="text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {t.layers[layerId].title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {t.layers[layerId].desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          AL-ZAHID ASSISTANT INVITATION + READER PROMISE
          ===================================================================== */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--zahed-gold)]">
              <MessageSquareQuote className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'ar' ? 'رفيقك المعرفي المباشر' : 'Your Verified Study Guide'}</span>
            </div>
            <h2 className="font-editorial text-2xl font-bold text-[var(--zahed-ivory)]">
              {t.home.companionTitle}
            </h2>
            <p className="text-sm text-[var(--zahed-ivory)]/85 leading-relaxed">
              {t.home.companionLead}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('zahed:open-assistant'))}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-[var(--zahed-gold)] text-[var(--zahed-midnight)] hover:opacity-90 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{t.home.companionCta}</span>
              <DirArrow className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'encyclopedia', slug: 'companion' })}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--zahed-ivory)]/30 text-[var(--zahed-ivory)] hover:bg-white/10 text-xs sm:text-sm font-medium cursor-pointer"
            >
              {lang === 'ar' ? 'عن اسأل الزاهد' : 'About Ask Al-Zahid'}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {t.home.stageNoticeTitle}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {t.home.stageNoticeBody}
            </p>
          </div>

          <ul className="space-y-2 pt-3 border-t border-[var(--border-hairline)] text-xs sm:text-sm text-[var(--text-secondary)]">
            {t.home.stageNoticeItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[var(--zahed-gold)] font-bold">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};
