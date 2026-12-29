import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Compass,
  Eye,
  EyeOff,
  GripVertical,
  LayoutGrid,
  ListTree,
  Pencil,
  RotateCcw,
  Save,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  DEFAULT_CMS_MENU,
  DEFAULT_QUICK_LAUNCH_ORDER,
  DEFAULT_TOUR_ORDER,
} from '../../context/CmsContext';
import { ENCYCLOPEDIAS } from '../../data/encyclopedias';
import { ALL_WORLD_STATIONS, STATION_SHORT_LOCALE } from '../home/AlZahidInteractiveHero';
import type {
  CmsLocalizedLabelOverride,
  CmsMenuConfig,
  EncyclopediaGroupId,
} from '../../types/zahed';

interface QuickLaunchCatalogItem {
  key: string;
  emoji: string;
  ar: string;
  en: string;
}

const QUICK_LAUNCH_CATALOG: QuickLaunchCatalogItem[] = [
  { key: 'quran', emoji: '📖', ar: 'المصحف وفهرس السور', en: 'Holy Quran & 114 Surahs' },
  { key: 'tafsir', emoji: '📚', ar: 'التفسير والـ ٩ لغات', en: 'Tafsir & 9 Languages' },
  { key: 'hadith', emoji: '📜', ar: 'الحديث والسنة', en: 'Hadith & Sunnah' },
  { key: 'fiqh', emoji: '⚖️', ar: 'فقه السنّة والحاسبات', en: 'Fiqh al-Sunnah & Tools' },
  { key: 'library', emoji: '🏛️', ar: 'مكتبة كبار العلماء', en: 'Grand Scholars Library' },
  { key: 'audio', emoji: '🎧', ar: 'نوادر الحفلات والابتهالات', en: 'Rare Concerts & Reciters' },
  { key: 'community', emoji: '🏡', ar: 'الأسرة والمجتمع', en: 'Family & Community' },
  { key: 'yaqeen', emoji: '🏆', ar: 'اليقين والشهادات', en: 'Yaqeen & Certificates' },
  { key: 'buds-videos', emoji: '🎬', ar: 'حلقات الزمن الجميل', en: 'Ramadan Classics' },
  { key: 'buds-yalla-nalab', emoji: '🎮', ar: 'يلا نلعب', en: "Let's Play" },
  { key: 'school-radio', emoji: '🎙️', ar: 'الإذاعة المدرسية', en: 'School Radio' },
];

type StudioSection = 'sidebar' | 'quicklaunch' | 'tour';

interface AdminMenuDragStudioProps {
  menu: CmsMenuConfig;
  busy: boolean;
  onChangeMenu: (nextMenu: CmsMenuConfig) => void;
  onSave: (revisionLabel: string) => void;
}

function reorderIds(ids: string[], fromIdx: number, toIdx: number): string[] {
  if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= ids.length || toIdx >= ids.length) {
    return ids;
  }
  const next = [...ids];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  return next;
}

export const AdminMenuDragStudio: React.FC<AdminMenuDragStudioProps> = ({
  menu,
  busy,
  onChangeMenu,
  onSave,
}) => {
  const { lang, t } = useApp();
  const isAr = lang === 'ar';

  const [section, setSection] = useState<StudioSection>('sidebar');
  const [filterText, setFilterText] = useState('');
  const [editingLabelKey, setEditingLabelKey] = useState<string | null>(null);
  const [dragKey, setDragKey] = useState<string | null>(null);
  const [dragOverKey, setDragOverKey] = useState<string | null>(null);

  // 1. Ordered Sidebar Encyclopedias
  const orderedEncyclopedias = useMemo(() => {
    const rank = new Map<string, number>();
    (menu.encyclopediaOrder || []).forEach((id, idx) => rank.set(id, idx));
    return [...ENCYCLOPEDIAS].sort((a, b) => {
      const ra = rank.has(a.id) ? rank.get(a.id)! : 999 + a.order;
      const rb = rank.has(b.id) ? rank.get(b.id)! : 999 + b.order;
      return ra - rb;
    });
  }, [menu.encyclopediaOrder]);

  // 2. Ordered Quick-Launch Cards
  const orderedQuickLaunch = useMemo(() => {
    const order =
      menu.quickLaunchOrder && menu.quickLaunchOrder.length > 0
        ? menu.quickLaunchOrder
        : DEFAULT_QUICK_LAUNCH_ORDER;
    const rank = new Map<string, number>();
    order.forEach((id, idx) => rank.set(id, idx));
    return [...QUICK_LAUNCH_CATALOG].sort((a, b) => {
      const ra = rank.has(a.key) ? rank.get(a.key)! : 999;
      const rb = rank.has(b.key) ? rank.get(b.key)! : 999;
      return ra - rb;
    });
  }, [menu.quickLaunchOrder]);

  // 3. Ordered Guided Tour Stations
  const orderedTourStations = useMemo(() => {
    const order =
      menu.tourOrder && menu.tourOrder.length > 0 ? menu.tourOrder : DEFAULT_TOUR_ORDER;
    const rank = new Map<string, number>();
    order.forEach((id, idx) => rank.set(id, idx));
    return [...ALL_WORLD_STATIONS].sort((a, b) => {
      const ra = rank.has(a.id) ? rank.get(a.id)! : 999;
      const rb = rank.has(b.id) ? rank.get(b.id)! : 999;
      return ra - rb;
    });
  }, [menu.tourOrder]);

  const query = filterText.trim().toLowerCase();

  const updateLabelMap = (
    field: 'encyclopediaLabels' | 'quickLaunchLabels' | 'tourLabels',
    id: string,
    patch: Partial<CmsLocalizedLabelOverride>
  ) => {
    const currentMap = { ...(menu[field] || {}) };
    const existing = { ...(currentMap[id] || {}), ...patch };
    if (!existing.ar?.trim() && !existing.en?.trim()) {
      delete currentMap[id];
    } else {
      currentMap[id] = existing;
    }
    onChangeMenu({ ...menu, [field]: currentMap });
  };

  const toggleHiddenIn = (
    field: 'hiddenEncyclopediaIds' | 'hiddenQuickLaunchIds' | 'hiddenTourIds',
    id: string
  ) => {
    const next = new Set(menu[field] || []);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onChangeMenu({ ...menu, [field]: Array.from(next) });
  };

  const moveGroup = (fromIdx: number, toIdx: number) => {
    const nextGroups = reorderIds(menu.groupOrder, fromIdx, toIdx) as EncyclopediaGroupId[];
    onChangeMenu({ ...menu, groupOrder: nextGroups });
  };

  const moveSidebarEnc = (fromIdx: number, toIdx: number) => {
    const ids = orderedEncyclopedias.map((e) => e.id);
    onChangeMenu({ ...menu, encyclopediaOrder: reorderIds(ids, fromIdx, toIdx) });
  };

  const moveQuickLaunch = (fromIdx: number, toIdx: number) => {
    const ids = orderedQuickLaunch.map((q) => q.key);
    onChangeMenu({ ...menu, quickLaunchOrder: reorderIds(ids, fromIdx, toIdx) });
  };

  const moveTourStation = (fromIdx: number, toIdx: number) => {
    const ids = orderedTourStations.map((st) => st.id);
    onChangeMenu({ ...menu, tourOrder: reorderIds(ids, fromIdx, toIdx) });
  };

  const renderInlineRenamePanel = (
    field: 'encyclopediaLabels' | 'quickLaunchLabels' | 'tourLabels',
    id: string,
    defaultAr: string,
    defaultEn: string
  ) => {
    const current = menu[field]?.[id] || {};
    return (
      <div className="mt-2.5 pt-2.5 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-[var(--text-muted)]">
            {isAr ? 'الاسم بالعربية (يظهر للزوار فوراً)' : 'Arabic Title Override'}
          </label>
          <input
            type="text"
            dir="rtl"
            value={current.ar ?? ''}
            placeholder={defaultAr}
            onChange={(e) => updateLabelMap(field, id, { ar: e.target.value })}
            className="w-full px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-[var(--text-muted)]">
            {isAr ? 'الاسم بالإنجليزية / اللغات الأجنبية' : 'English / International Override'}
          </label>
          <input
            type="text"
            dir="ltr"
            value={current.en ?? ''}
            placeholder={defaultEn}
            onChange={(e) => updateLabelMap(field, id, { en: e.target.value })}
            className="w-full px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs text-[var(--text-primary)]"
          />
        </div>
      </div>
    );
  };

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-5">
      {/* Header + Save / Reset Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
        <div className="space-y-1">
          <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {isAr
              ? 'استوديو الترتيب والتسمية بالسحب والإفلات'
              : 'Visual Drag-and-Drop Menu & Labels Studio'}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {isAr
              ? 'اسحب أي عنصر لترتيبه فوراً، عدّل اسمه بالعربية أو الإنجليزية، أو أخفه/أظهره ثم اضغط «حفظ وتطبيق».'
              : 'Drag any item to reorder, rename inline in Arabic/English, or toggle visibility — then Save & Apply live.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onChangeMenu(DEFAULT_CMS_MENU);
              setEditingLabelKey(null);
            }}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isAr ? 'الترتيب الافتراضي' : 'Reset All'}</span>
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => onSave('تحديث ترتيب وتسمية القوائم والوصول السريع والجولة التفاعلية')}
            className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-xs hover:opacity-95 disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{isAr ? 'حفظ وتطبيق فوراً' : 'Save & Apply Live'}</span>
          </button>
        </div>
      </div>

      {/* 3 Clean Section Switchers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {[
          {
            id: 'sidebar' as StudioSection,
            icon: <ListTree className="w-4 h-4 shrink-0" />,
            ar: 'القائمة الجانبية والموسوعات',
            en: 'Sidebar & Encyclopedias',
            count: ENCYCLOPEDIAS.length,
          },
          {
            id: 'quicklaunch' as StudioSection,
            icon: <LayoutGrid className="w-4 h-4 shrink-0" />,
            ar: 'بطاقات الوصول السريع بالرئيسية',
            en: 'Home Quick-Launch Cards',
            count: QUICK_LAUNCH_CATALOG.length,
          },
          {
            id: 'tour' as StudioSection,
            icon: <Compass className="w-4 h-4 shrink-0" />,
            ar: 'محطات الجولة التفاعلية',
            en: 'Guided Tour Stations',
            count: ALL_WORLD_STATIONS.length,
          },
        ].map((tab) => {
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSection(tab.id);
                setFilterText('');
                setEditingLabelKey(null);
              }}
              className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                active
                  ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
              }`}
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                {tab.icon}
                <span className="break-words leading-snug">{isAr ? tab.ar : tab.en}</span>
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] tabular-nums shrink-0 ${
                  active
                    ? 'bg-white/20 text-current'
                    : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Quick Filter Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
        <input
          type="search"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          placeholder={
            isAr
              ? 'ابحث عن قسم لتعديل اسمه أو إخفائه بسرعة... (السحب والإفلات يعمل عند مسح البحث)'
              : 'Filter items to rename or hide quickly... (clear filter to drag & drop)'
          }
          className="w-full min-h-[40px] ps-9 pe-9 py-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
        />
        {filterText && (
          <button
            type="button"
            onClick={() => setFilterText('')}
            aria-label={isAr ? 'مسح البحث' : 'Clear search'}
            className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* SECTION 1: SIDEBAR GROUPS + 22 ENCYCLOPEDIAS */}
      {section === 'sidebar' && (
        <div className="space-y-5">
          {/* Group Order */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[var(--text-muted)]">
              {isAr ? 'ترتيب المجموعات الرئيسية الثلاث (بالسحب أو الأسهم):' : 'Top 3 Sidebar Groups:'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {menu.groupOrder.map((gid, idx) => (
                <div
                  key={gid}
                  draggable
                  onDragStart={() => setDragKey(`grp_${idx}`)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverKey(`grp_${idx}`);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragKey?.startsWith('grp_')) {
                      const from = Number(dragKey.replace('grp_', ''));
                      moveGroup(from, idx);
                    }
                    setDragKey(null);
                    setDragOverKey(null);
                  }}
                  onDragEnd={() => {
                    setDragKey(null);
                    setDragOverKey(null);
                  }}
                  className={`px-3 py-2.5 rounded-xl border bg-[var(--bg-canvas)] flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing transition-all ${
                    dragOverKey === `grp_${idx}`
                      ? 'border-[var(--zahed-gold)] ring-2 ring-[var(--zahed-gold)]/30'
                      : 'border-[var(--border-hairline)]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <GripVertical className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                      {idx + 1}. {t.groups[gid].title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveGroup(idx, idx - 1)}
                      className="p-1 rounded-md border border-[var(--border-hairline)] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === menu.groupOrder.length - 1}
                      onClick={() => moveGroup(idx, idx + 1)}
                      className="p-1 rounded-md border border-[var(--border-hairline)] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Encyclopedias Drag & Rename List */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[var(--text-muted)]">
              {isAr
                ? `ترتيب وتسمية وإخفاء الموسوعات (${orderedEncyclopedias.length} موسوعة):`
                : `Encyclopedias Order, Rename & Visibility (${orderedEncyclopedias.length}):`}
            </h3>
            <div className="space-y-2">
              {orderedEncyclopedias.map((enc, idx) => {
                const override = menu.encyclopediaLabels?.[enc.id];
                const displayAr = override?.ar?.trim() || enc.shortTitle.ar;
                const displayEn = override?.en?.trim() || enc.shortTitle.en;
                if (
                  query &&
                  !displayAr.toLowerCase().includes(query) &&
                  !displayEn.toLowerCase().includes(query) &&
                  !enc.id.toLowerCase().includes(query)
                ) {
                  return null;
                }
                const hidden = menu.hiddenEncyclopediaIds.includes(enc.id);
                const rowKey = `enc_${enc.id}`;
                const isEditing = editingLabelKey === rowKey;
                const hasCustomLabel = Boolean(override?.ar?.trim() || override?.en?.trim());

                return (
                  <div
                    key={enc.id}
                    draggable={!query}
                    onDragStart={() => setDragKey(`enc_${idx}`)}
                    onDragOver={(e) => {
                      if (query) return;
                      e.preventDefault();
                      setDragOverKey(`enc_${idx}`);
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (!query && dragKey?.startsWith('enc_')) {
                        const from = Number(dragKey.replace('enc_', ''));
                        moveSidebarEnc(from, idx);
                      }
                      setDragKey(null);
                      setDragOverKey(null);
                    }}
                    onDragEnd={() => {
                      setDragKey(null);
                      setDragOverKey(null);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl border transition-all ${
                      dragOverKey === `enc_${idx}`
                        ? 'border-[var(--zahed-gold)] ring-2 ring-[var(--zahed-gold)]/35 bg-[var(--zahed-gold)]/5'
                        : hidden
                          ? 'border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 opacity-70'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        {!query && (
                          <GripVertical className="w-4 h-4 text-[var(--text-muted)] shrink-0 cursor-grab" />
                        )}
                        <span className="text-[11px] font-bold text-[var(--text-muted)] tabular-nums w-5 shrink-0">
                          {idx + 1}.
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] break-words leading-snug flex items-center gap-1.5">
                            <span>{isAr ? displayAr : displayEn}</span>
                            {hasCustomLabel && (
                              <span className="px-1.5 py-0.5 rounded bg-[var(--zahed-gold)]/20 text-[10px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                                {isAr ? 'معدّل' : 'Renamed'}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] break-words leading-snug">
                            {t.groups[enc.group].title} · /{enc.id}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {!query && (
                          <>
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveSidebarEnc(idx, idx - 1)}
                              aria-label={isAr ? 'أعلى' : 'Move up'}
                              className="p-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === orderedEncyclopedias.length - 1}
                              onClick={() => moveSidebarEnc(idx, idx + 1)}
                              aria-label={isAr ? 'أسفل' : 'Move down'}
                              className="p-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          onClick={() => setEditingLabelKey(isEditing ? null : rowKey)}
                          className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                            isEditing
                              ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                          }`}
                        >
                          <Pencil className="w-3 h-3" />
                          <span className="hidden sm:inline">{isAr ? 'تسمية' : 'Rename'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleHiddenIn('hiddenEncyclopediaIds', enc.id)}
                          className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                            hidden
                              ? 'border-[var(--status-alert)] bg-red-50/40 dark:bg-red-950/20 text-[var(--status-alert)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span className="hidden sm:inline">
                            {hidden ? (isAr ? 'مخفية' : 'Hidden') : isAr ? 'ظاهرة' : 'Visible'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {isEditing &&
                      renderInlineRenamePanel(
                        'encyclopediaLabels',
                        enc.id,
                        enc.shortTitle.ar,
                        enc.shortTitle.en
                      )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: HOMEPAGE QUICK-LAUNCH CARDS */}
      {section === 'quicklaunch' && (
        <div className="space-y-2">
          <p className="text-xs text-[var(--text-muted)]">
            {isAr
              ? 'اسحب البطاقات لترتيب ظهورها في قسم «ابدأ القراءة والاستماع والمشاهدة مباشرة» بالصفحة الرئيسية.'
              : 'Drag cards to reorder the HomePage Quick-Launch grid, rename inline, or hide any card.'}
          </p>
          <div className="space-y-2">
            {orderedQuickLaunch.map((item, idx) => {
              const override = menu.quickLaunchLabels?.[item.key];
              const displayAr = override?.ar?.trim() || item.ar;
              const displayEn = override?.en?.trim() || item.en;
              if (
                query &&
                !displayAr.toLowerCase().includes(query) &&
                !displayEn.toLowerCase().includes(query)
              ) {
                return null;
              }
              const hidden = (menu.hiddenQuickLaunchIds || []).includes(item.key);
              const rowKey = `ql_${item.key}`;
              const isEditing = editingLabelKey === rowKey;
              const hasCustomLabel = Boolean(override?.ar?.trim() || override?.en?.trim());

              return (
                <div
                  key={item.key}
                  draggable={!query}
                  onDragStart={() => setDragKey(`ql_${idx}`)}
                  onDragOver={(e) => {
                    if (query) return;
                    e.preventDefault();
                    setDragOverKey(`ql_${idx}`);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (!query && dragKey?.startsWith('ql_')) {
                      const from = Number(dragKey.replace('ql_', ''));
                      moveQuickLaunch(from, idx);
                    }
                    setDragKey(null);
                    setDragOverKey(null);
                  }}
                  onDragEnd={() => {
                    setDragKey(null);
                    setDragOverKey(null);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl border transition-all ${
                    dragOverKey === `ql_${idx}`
                      ? 'border-[var(--zahed-gold)] ring-2 ring-[var(--zahed-gold)]/35 bg-[var(--zahed-gold)]/5'
                      : hidden
                        ? 'border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 opacity-70'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      {!query && (
                        <GripVertical className="w-4 h-4 text-[var(--text-muted)] shrink-0 cursor-grab" />
                      )}
                      <span className="text-base shrink-0" aria-hidden="true">
                        {item.emoji}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] break-words leading-snug flex items-center gap-1.5">
                          <span>
                            {idx + 1}. {isAr ? displayAr : displayEn}
                          </span>
                          {hasCustomLabel && (
                            <span className="px-1.5 py-0.5 rounded bg-[var(--zahed-gold)]/20 text-[10px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                              {isAr ? 'معدّل' : 'Renamed'}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {!query && (
                        <>
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveQuickLaunch(idx, idx - 1)}
                            className="p-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === orderedQuickLaunch.length - 1}
                            onClick={() => moveQuickLaunch(idx, idx + 1)}
                            className="p-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => setEditingLabelKey(isEditing ? null : rowKey)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                          isEditing
                            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <Pencil className="w-3 h-3" />
                        <span className="hidden sm:inline">{isAr ? 'تسمية' : 'Rename'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleHiddenIn('hiddenQuickLaunchIds', item.key)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                          hidden
                            ? 'border-[var(--status-alert)] bg-red-50/40 dark:bg-red-950/20 text-[var(--status-alert)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span className="hidden sm:inline">
                          {hidden ? (isAr ? 'مخفية' : 'Hidden') : isAr ? 'ظاهرة' : 'Visible'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {isEditing &&
                    renderInlineRenamePanel('quickLaunchLabels', item.key, item.ar, item.en)}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 3: INTERACTIVE GUIDED TOUR STATIONS */}
      {section === 'tour' && (
        <div className="space-y-2">
          <p className="text-xs text-[var(--text-muted)]">
            {isAr
              ? 'رتّب محطات الجولة التفاعلية في واجهة الصفحة الرئيسية وعدّل أسماءها أو أخفِ ما تشاء.'
              : 'Reorder Interactive Guided Tour stations on the Home hero, rename inline, or hide any station.'}
          </p>
          <div className="space-y-2">
            {orderedTourStations.map((st, idx) => {
              const override = menu.tourLabels?.[st.id];
              const shortAr = STATION_SHORT_LOCALE[st.id]?.ar || st.titleAr;
              const shortEn = STATION_SHORT_LOCALE[st.id]?.en || st.titleEn;
              const displayAr = override?.ar?.trim() || shortAr;
              const displayEn = override?.en?.trim() || shortEn;
              if (
                query &&
                !displayAr.toLowerCase().includes(query) &&
                !displayEn.toLowerCase().includes(query) &&
                !st.titleAr.toLowerCase().includes(query) &&
                !st.id.toLowerCase().includes(query)
              ) {
                return null;
              }
              const hidden = (menu.hiddenTourIds || []).includes(st.id);
              const rowKey = `tour_${st.id}`;
              const isEditing = editingLabelKey === rowKey;
              const hasCustomLabel = Boolean(override?.ar?.trim() || override?.en?.trim());

              return (
                <div
                  key={st.id}
                  draggable={!query}
                  onDragStart={() => setDragKey(`tour_${idx}`)}
                  onDragOver={(e) => {
                    if (query) return;
                    e.preventDefault();
                    setDragOverKey(`tour_${idx}`);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (!query && dragKey?.startsWith('tour_')) {
                      const from = Number(dragKey.replace('tour_', ''));
                      moveTourStation(from, idx);
                    }
                    setDragKey(null);
                    setDragOverKey(null);
                  }}
                  onDragEnd={() => {
                    setDragKey(null);
                    setDragOverKey(null);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl border transition-all ${
                    dragOverKey === `tour_${idx}`
                      ? 'border-[var(--zahed-gold)] ring-2 ring-[var(--zahed-gold)]/35 bg-[var(--zahed-gold)]/5'
                      : hidden
                        ? 'border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 opacity-70'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      {!query && (
                        <GripVertical className="w-4 h-4 text-[var(--text-muted)] shrink-0 cursor-grab" />
                      )}
                      <span className="text-base shrink-0" aria-hidden="true">
                        {st.emoji}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)] break-words leading-snug flex items-center gap-1.5">
                          <span>
                            {idx + 1}. {isAr ? displayAr : displayEn}
                          </span>
                          {hasCustomLabel && (
                            <span className="px-1.5 py-0.5 rounded bg-[var(--zahed-gold)]/20 text-[10px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                              {isAr ? 'معدّل' : 'Renamed'}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)]">{st.id}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {!query && (
                        <>
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveTourStation(idx, idx - 1)}
                            className="p-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === orderedTourStations.length - 1}
                            onClick={() => moveTourStation(idx, idx + 1)}
                            className="p-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => setEditingLabelKey(isEditing ? null : rowKey)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                          isEditing
                            ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <Pencil className="w-3 h-3" />
                        <span className="hidden sm:inline">{isAr ? 'تسمية' : 'Rename'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleHiddenIn('hiddenTourIds', st.id)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                          hidden
                            ? 'border-[var(--status-alert)] bg-red-50/40 dark:bg-red-950/20 text-[var(--status-alert)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span className="hidden sm:inline">
                          {hidden ? (isAr ? 'مخفية' : 'Hidden') : isAr ? 'ظاهرة' : 'Visible'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {isEditing &&
                    renderInlineRenamePanel('tourLabels', st.id, shortAr, shortEn)}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
