import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Copy,
  Headphones,
  Image as ImageIcon,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  SIGNS_TIMELINE_NODES,
  TIMELINE_ERAS,
  getSignsEpisodeById,
  getSignsScholarById,
  type SignsTimelineNode,
  type TimelineEraId,
} from '../../data/signsOfHourData';
import type { AppLocale } from '../../i18n/languages';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import type { StudioCardTransferPayload } from '../../lib/studioBridge';

interface SignsTimelineViewProps {
  locale: AppLocale;
  isAr: boolean;
  backLabel: string;
  onBackToHub: () => void;
  onOpenEpisode: (episodeId: string) => void;
  onOpenMushaf: (surah: number, ayah: number) => void;
  onExportStudio: (payload: StudioCardTransferPayload) => void;
  speakingId: string | null;
  onToggleSpeak: (id: string, text: string) => void;
}

export const SignsTimelineView: React.FC<SignsTimelineViewProps> = ({
  locale,
  isAr,
  backLabel,
  onBackToHub,
  onOpenEpisode,
  onOpenMushaf,
  onExportStudio,
  speakingId,
  onToggleSpeak,
}) => {
  const [selectedEra, setSelectedEra] = useState<TimelineEraId | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string>(SIGNS_TIMELINE_NODES[0]?.id || '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleNodes = useMemo(
    () =>
      selectedEra === 'all'
        ? SIGNS_TIMELINE_NODES
        : SIGNS_TIMELINE_NODES.filter((n) => n.era === selectedEra),
    [selectedEra]
  );

  // Live translation batch for non-Arabic / non-English locales
  const needsLiveTr = !isAr && locale !== 'en';
  const { keys: trKeys, texts: trTexts } = useMemo(() => {
    const keys: string[] = [];
    const texts: string[] = [];
    if (!needsLiveTr) return { keys, texts };
    for (const era of TIMELINE_ERAS) {
      keys.push(`era-t:${era.id}`);
      texts.push(era.titleEn);
      keys.push(`era-s:${era.id}`);
      texts.push(era.subtitleEn);
    }
    for (const n of visibleNodes) {
      keys.push(`n-t:${n.id}`);
      texts.push(n.titleEn);
      keys.push(`n-s:${n.id}`);
      texts.push(n.shortDescEn);
      if (expandedId === n.id) {
        keys.push(`n-d:${n.id}`);
        texts.push(n.detailedExplanationEn);
      }
    }
    return { keys, texts };
  }, [needsLiveTr, visibleNodes, expandedId]);

  const translatedArr = useLiveTranslatedBatch(trTexts, locale, !needsLiveTr);
  const translatedMap = useMemo(() => {
    const map: Record<string, string> = {};
    trKeys.forEach((k, i) => {
      if (translatedArr[i]) map[k] = translatedArr[i];
    });
    return map;
  }, [trKeys, translatedArr]);

  const getEraTitle = (era: (typeof TIMELINE_ERAS)[number]) =>
    isAr ? era.titleAr : translatedMap[`era-t:${era.id}`] || era.titleEn;
  const getEraSub = (era: (typeof TIMELINE_ERAS)[number]) =>
    isAr ? era.subtitleAr : translatedMap[`era-s:${era.id}`] || era.subtitleEn;

  const getNodeTitle = (n: SignsTimelineNode) =>
    isAr ? n.titleAr : translatedMap[`n-t:${n.id}`] || n.titleEn;
  const getNodeShort = (n: SignsTimelineNode) =>
    isAr ? n.shortDescAr : translatedMap[`n-s:${n.id}`] || n.shortDescEn;
  const getNodeDetail = (n: SignsTimelineNode) =>
    isAr ? n.detailedExplanationAr.join('\n\n') : translatedMap[`n-d:${n.id}`] || n.detailedExplanationEn;

  const handleCopy = async (node: SignsTimelineNode) => {
    const text = `${getNodeTitle(node)}\n\n${getNodeDetail(node)}\n\n${node.hadithRef.textAr}\n— ${node.hadithRef.sourceAr}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(node.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === node.id ? null : prev)), 2000);
    } catch {
      // ignore clipboard restriction
    }
  };

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
        >
          {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
          <span>{backLabel}</span>
        </button>
      </div>

      {/* Editorial Header */}
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              {isAr
                ? '٣٠ علامة موثّقة · العلامات الصغرى (٢٠) والعلامات الكبرى العشر (١٠)'
                : '30 Verified Signs · Minor Signs (20) & Ten Major Signs (10)'}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
              {isAr
                ? 'الخريطة الزمنية البصرية التفاعلية لعلامات يوم القيامة'
                : 'Interactive Visual Timeline of the Signs of the Hour'}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {isAr
                ? 'اضغط على أي علامة لقراءة شرحها الموثّق وأدلتها من القرآن والصحيحين، والانتقال مباشرةً إلى المحاضرات الصوتية التي شرحتها للعلماء الثلاثة.'
                : 'Select any sign to read its verified explanation, Quranic and Sahih Hadith proofs, and jump straight into related audio lectures.'}
            </p>
          </div>
        </div>

        {/* Era Selector Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            onClick={() => setSelectedEra('all')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border ${
              selectedEra === 'all'
                ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/40'
            }`}
          >
            {isAr ? `جميع المراحل (${SIGNS_TIMELINE_NODES.length})` : `All Eras (${SIGNS_TIMELINE_NODES.length})`}
          </button>
          {TIMELINE_ERAS.map((era) => {
            const count = SIGNS_TIMELINE_NODES.filter((n) => n.era === era.id).length;
            const active = selectedEra === era.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => {
                  setSelectedEra(era.id);
                  const first = SIGNS_TIMELINE_NODES.find((n) => n.era === era.id);
                  if (first) setExpandedId(first.id);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border flex items-center gap-2 ${
                  active
                    ? 'text-white border-transparent'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/40'
                }`}
                style={active ? { backgroundColor: era.accentHex } : undefined}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: active ? '#FFFFFF' : era.accentHex }}
                />
                <span>{getEraTitle(era)}</span>
                <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Era Sections with Visual Vertical Spine */}
      <div className="space-y-8">
        {TIMELINE_ERAS.filter((era) => selectedEra === 'all' || selectedEra === era.id).map((era) => {
          const nodes = visibleNodes.filter((n) => n.era === era.id);
          return (
            <section key={era.id} className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b border-[var(--border-subtle)]">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: era.accentHex }}
                />
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    {getEraTitle(era)}
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{getEraSub(era)}</p>
                </div>
              </div>

              <div className="relative space-y-3">
                {nodes.map((node) => {
                  const isOpen = expandedId === node.id;
                  const ttsKey = `timeline:${node.id}`;
                  const isSpeaking = speakingId === ttsKey;
                  const relatedEpisodes = node.relatedEpisodeIds
                    .map((id) => getSignsEpisodeById(id))
                    .filter((ep): ep is NonNullable<typeof ep> => Boolean(ep));

                  return (
                    <article
                      key={node.id}
                      className={`rounded-xl border transition-colors bg-[var(--bg-surface)] ${
                        isOpen
                          ? 'border-[var(--accent-primary)]/60'
                          : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? '' : node.id)}
                        className="w-full text-start p-4 sm:p-5 flex items-start gap-4"
                      >
                        <div
                          className="w-9 h-9 rounded-lg text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5"
                          style={{ backgroundColor: era.accentHex }}
                        >
                          {String(node.order).padStart(2, '0')}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                            {getNodeTitle(node)}
                          </h3>
                          <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                            {getNodeShort(node)}
                          </p>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-[var(--border-subtle)] space-y-4">
                          {/* Detailed explanation */}
                          <div className="space-y-3 max-w-3xl text-sm sm:text-base text-[var(--text-primary)] leading-[1.85]">
                            {isAr ? (
                              node.detailedExplanationAr.map((p, i) => <p key={i}>{p}</p>)
                            ) : (
                              <p>{getNodeDetail(node)}</p>
                            )}
                          </div>

                          {/* Quranic Proof */}
                          {node.quranRef && (
                            <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
                              <p className="font-quran text-lg sm:text-xl text-[var(--text-primary)] leading-loose" dir="rtl">
                                ﴿{node.quranRef.ayahTextAr}﴾
                              </p>
                              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                                <span>
                                  {isAr
                                    ? `سورة ${node.quranRef.surahNameAr} — الآية ${node.quranRef.ayahNumber}`
                                    : `Surah ${node.quranRef.surahNameEn} (${node.quranRef.surahNumber}:${node.quranRef.ayahNumber})`}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenMushaf(node.quranRef!.surahNumber, node.quranRef!.ayahNumber)
                                  }
                                  className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-primary)] hover:underline"
                                >
                                  <BookOpen className="w-3.5 h-3.5" />
                                  <span>{isAr ? 'فتح في المصحف' : 'Open in Mushaf'}</span>
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Sahih Hadith Proof */}
                          <div className="rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] p-4">
                            <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed" dir="rtl">
                              {node.hadithRef.textAr}
                            </p>
                            <p className="mt-2 text-xs text-[var(--text-muted)]">
                              {isAr
                                ? `${node.hadithRef.sourceAr} · ${node.hadithRef.gradeAr}`
                                : `${node.hadithRef.sourceEn} · ${node.hadithRef.gradeAr}`}
                            </p>
                          </div>

                          {/* Linked Scholar Lectures */}
                          {relatedEpisodes.length > 0 && (
                            <div className="space-y-2">
                              <p className="text-xs font-semibold text-[var(--text-muted)]">
                                {isAr ? 'استمع واقرأ الشرح الكامل لهذه العلامة:' : 'Listen & read full scholar lectures:'}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {relatedEpisodes.map((ep) => {
                                  const sch = getSignsScholarById(ep.scholarId);
                                  return (
                                    <button
                                      key={ep.id}
                                      type="button"
                                      onClick={() => onOpenEpisode(ep.id)}
                                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] text-xs sm:text-sm text-[var(--text-primary)] transition-colors"
                                    >
                                      <Headphones className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
                                      <span className="font-semibold">
                                        {isAr ? sch?.nameAr : sch?.nameEn}:
                                      </span>
                                      <span className="break-words leading-snug max-w-[220px] text-[var(--text-secondary)]">
                                        {isAr ? ep.titleAr : ep.titleEn}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Compact Icon-Only Utility Dock */}
                          <div className="flex items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
                            <button
                              type="button"
                              onClick={() =>
                                onToggleSpeak(
                                  ttsKey,
                                  `${getNodeTitle(node)}. ${getNodeDetail(node)}`
                                )
                              }
                              title={isAr ? 'قراءة صوتية' : 'Read aloud'}
                              aria-label={isAr ? 'قراءة صوتية' : 'Read aloud'}
                              className={`p-2 rounded-lg border transition-colors ${
                                isSpeaking
                                  ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--accent-primary)]'
                              }`}
                            >
                              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopy(node)}
                              title={isAr ? 'نسخ' : 'Copy'}
                              aria-label={isAr ? 'نسخ' : 'Copy'}
                              className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                            >
                              {copiedId === node.id ? (
                                <Check className="w-4 h-4 text-emerald-600" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onExportStudio({
                                  kicker: isAr ? 'الخريطة الزمنية لعلامات يوم القيامة' : 'Signs of the Hour Timeline',
                                  mainText: `${getNodeTitle(node)}\n\n${getNodeShort(node)}`,
                                  source: isAr ? node.hadithRef.sourceAr : node.hadithRef.sourceEn,
                                })
                              }
                              title={isAr ? 'تصدير بطاقة للاستوديو' : 'Export Studio Card'}
                              aria-label={isAr ? 'تصدير بطاقة للاستوديو' : 'Export Studio Card'}
                              className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                            >
                              <ImageIcon className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
