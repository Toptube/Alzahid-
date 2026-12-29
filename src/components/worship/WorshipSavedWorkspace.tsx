import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Copy,
  Share2,
  Star,
  Sun,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WORSHIP_SUITE_I18N } from '../../data/worshipSuiteI18n';
import {
  loadSavedWorshipItems,
  removeSavedWorshipItem,
  type SavedWorshipCategory,
  type SavedWorshipItem,
} from '../../lib/worshipSavedStore';
import { SpeakArabicButton } from '../common/SpeakArabicButton';
import { WorshipCitySettingsModal, WorshipSanctuaryShell } from './WorshipSanctuaryShell';

type FilterTab = 'all' | SavedWorshipCategory;

export const WorshipSavedWorkspace: React.FC = () => {
  const { locale, theme } = useApp();
  const isAr = locale === 'ar';
  const isDark = theme === 'dark';
  const ui = WORSHIP_SUITE_I18N[locale] || WORSHIP_SUITE_I18N.en;

  const [filter, setFilter] = useState<FilterTab>('all');
  const [items, setItems] = useState<SavedWorshipItem[]>(() => loadSavedWorshipItems());
  const [toast, setToast] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const sync = () => setItems(loadSavedWorshipItems());
    window.addEventListener('zahed:worship-saved-changed', sync);
    return () => window.removeEventListener('zahed:worship-saved-changed', sync);
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((item) => item.category === filter);
  }, [items, filter]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2000);
  };

  const handleCopy = async (item: SavedWorshipItem) => {
    const text = `${item.textAr}${item.sourceAr ? `\n— ${item.sourceAr}` : ''}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast(ui.copiedToast);
    } catch {
      // ignore
    }
  };

  const handleShare = async (item: SavedWorshipItem) => {
    const text = `${item.textAr}${item.sourceAr ? `\n— ${item.sourceAr}` : ''}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: isAr ? item.categoryLabelAr : item.categoryLabelEn,
          text,
        });
        showToast(ui.sharedToast);
        return;
      }
    } catch {
      // fall through
    }
    await handleCopy(item);
  };

  const handleRemove = (id: string) => {
    setItems(removeSavedWorshipItem(id));
    showToast(ui.removedToast);
  };

  const categoryIcon = (cat: SavedWorshipCategory) => {
    switch (cat) {
      case 'adhkar':
        return <Sun className="w-4 h-4" />;
      case 'duas':
        return <BookOpen className="w-4 h-4" />;
      case 'tasbih':
        return <Star className="w-4 h-4" />;
    }
  };

  const filterTabs: Array<{ id: FilterTab; label: string; count: number }> = [
    { id: 'all', label: ui.savedFilters.all, count: items.length },
    {
      id: 'adhkar',
      label: ui.savedFilters.adhkar,
      count: items.filter((i) => i.category === 'adhkar').length,
    },
    {
      id: 'duas',
      label: ui.savedFilters.duas,
      count: items.filter((i) => i.category === 'duas').length,
    },
    {
      id: 'tasbih',
      label: ui.savedFilters.tasbih,
      count: items.filter((i) => i.category === 'tasbih').length,
    },
  ];

  return (
    <>
      <WorshipSanctuaryShell
        activeTab="saved"
        title={ui.savedTitle}
        onOpenSettings={() => setSettingsOpen(true)}
      >
        <div className="max-w-md sm:max-w-2xl mx-auto w-full flex flex-col gap-2.5 sm:gap-3">
          {toast && (
            <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 rounded-full bg-[#134234] border border-[#f0cf80] text-[#fae6af] text-xs font-extrabold shadow-xl">
              {toast}
            </div>
          )}

          {/* 4 Filter Pills in ONE single row matching المحفوظات.jpg */}
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl border text-[11px] sm:text-xs font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? isDark
                        ? 'bg-gradient-to-b from-[#fff7df] to-[#e6c473] border-[#fff0bd] text-[#0c2b21] shadow'
                        : 'bg-[#164a38] border-[#164a38] text-[#faf3de] shadow-md'
                      : isDark
                      ? 'bg-[#0b3126]/88 border-[#cfa958]/35 text-[#efe5cb] hover:border-[#f0cf80]/70'
                      : 'bg-[#fcf8ee]/92 border-[#a88233]/35 text-[#143d2e] hover:bg-[#efe4cc]'
                  }`}
                >
                  <span className="break-words leading-snug">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Saved Cards List */}
          {filtered.length === 0 ? (
            <div
              className={`rounded-2xl border p-8 text-center space-y-2 ${
                isDark
                  ? 'bg-[#0a2f25]/85 border-[#cfa958]/35 text-[#dcd3bc]'
                  : 'bg-[#fcf8ee]/95 border-[#a88233]/35 text-[#2d5244]'
              }`}
            >
              <Bookmark className="w-7 h-7 mx-auto opacity-55 text-[#d4af5e]" />
              <p className="text-xs sm:text-sm font-bold">{ui.emptySavedText}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:gap-2.5">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className={`rounded-2xl border p-3.5 sm:p-4 space-y-2 transition-all shadow-md ${
                    isDark
                      ? 'bg-gradient-to-b from-[#0f3b2e]/95 to-[#09271f]/95 border-[#cfa958]/45 text-[#f4ecd8]'
                      : 'bg-gradient-to-b from-[#fffdf7] to-[#f5ead2] border-[#b48931]/45 text-[#123d2e]'
                  }`}
                >
                  {/* Card Top Row: Category Badge + Actions */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-extrabold ${
                        isDark
                          ? 'bg-[#174d3c] border-[#e8c673]/45 text-[#f6dfa2]'
                          : 'bg-[#efe4cc] border-[#a88233]/40 text-[#144333]'
                      }`}
                    >
                      {categoryIcon(item.category)}
                      <span>{isAr ? item.categoryLabelAr : item.categoryLabelEn}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <SpeakArabicButton id={`saved-${item.id}`} textAr={item.textAr} compact />
                      <button
                        type="button"
                        onClick={() => void handleCopy(item)}
                        aria-label="Copy"
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-[#124133] border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#1a5543]'
                            : 'bg-white border-[#a88233]/35 text-[#144333] hover:bg-[#efe4cc]'
                        }`}
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleShare(item)}
                        aria-label="Share"
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-[#124133] border-[#cfa958]/35 text-[#ebd08e] hover:bg-[#1a5543]'
                            : 'bg-white border-[#a88233]/35 text-[#144333] hover:bg-[#efe4cc]'
                        }`}
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        aria-label="Remove bookmark"
                        title={ui.removedToast}
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                          isDark
                            ? 'bg-[#e8c673] border-[#fff0bd] text-[#0c2b21] hover:brightness-105'
                            : 'bg-[#164a38] border-[#164a38] text-[#f6dfa2]'
                        }`}
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                  </div>

                  {/* Arabic Text + Optional Localized Translation */}
                  <p
                    dir="rtl"
                    className={`font-editorial text-lg sm:text-2xl font-bold leading-[1.95] ${
                      isDark ? 'text-[#fff9ea]' : 'text-[#10382a]'
                    }`}
                  >
                    {item.textAr}
                  </p>
                  {!isAr && item.textEn && (
                    <p className="text-sm opacity-85 leading-relaxed">{item.textEn}</p>
                  )}

                  {/* Footer Metadata: Source & Hijri Saved Date */}
                  <div
                    className={`pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-xs font-bold ${
                      isDark
                        ? 'border-[#cfa958]/20 text-[#d8cca8]'
                        : 'border-[#a88233]/20 text-[#3c6052]'
                    }`}
                  >
                    <span>{isAr ? item.sourceAr || '' : item.sourceEn || item.sourceAr || ''}</span>
                    <span>
                      {ui.savedOnPrefix}: {item.savedHijriAr}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </WorshipSanctuaryShell>

      <WorshipCitySettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
