import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Headphones,
  Image as ImageIcon,
  Scale,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  MYTH_CATEGORY_LABELS,
  SIGNS_MYTHS_ENTRIES,
  getSignsEpisodeById,
  getSignsScholarById,
  type SignsMythEntry,
} from '../../data/signsOfHourData';
import type { AppLocale } from '../../i18n/languages';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import type { StudioCardTransferPayload } from '../../lib/studioBridge';

interface SignsMythsViewProps {
  locale: AppLocale;
  isAr: boolean;
  backLabel: string;
  onBackToHub: () => void;
  onOpenEpisode: (episodeId: string) => void;
  onExportStudio: (payload: StudioCardTransferPayload) => void;
  speakingId: string | null;
  onToggleSpeak: (id: string, text: string) => void;
}

const VERDICT_COLORS: Record<SignsMythEntry['verdict'], string> = {
  fabricated: '#B91C1C',
  weak: '#B45309',
  israiliyyat: '#7C2D12',
  misinterpreted: '#1D4ED8',
};

export const SignsMythsView: React.FC<SignsMythsViewProps> = ({
  locale,
  isAr,
  backLabel,
  onBackToHub,
  onOpenEpisode,
  onExportStudio,
  speakingId,
  onToggleSpeak,
}) => {
  const [category, setCategory] = useState<SignsMythEntry['category'] | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleEntries = useMemo(
    () =>
      category === 'all'
        ? SIGNS_MYTHS_ENTRIES
        : SIGNS_MYTHS_ENTRIES.filter((item) => item.category === category),
    [category]
  );

  const needsLiveTr = !isAr && locale !== 'en';
  const { keys: trKeys, texts: trTexts } = useMemo(() => {
    const keys: string[] = [];
    const texts: string[] = [];
    if (!needsLiveTr) return { keys, texts };
    for (const entry of visibleEntries) {
      keys.push(`m-c:${entry.id}`);
      texts.push(entry.claimEn);
      keys.push(`m-v:${entry.id}`);
      texts.push(entry.verdictLabelEn);
      keys.push(`m-r:${entry.id}`);
      texts.push(entry.scholarRulingEn);
      keys.push(`m-t:${entry.id}`);
      texts.push(entry.truthEn);
    }
    return { keys, texts };
  }, [needsLiveTr, visibleEntries]);

  const translatedArr = useLiveTranslatedBatch(trTexts, locale, !needsLiveTr);
  const translatedMap = useMemo(() => {
    const map: Record<string, string> = {};
    trKeys.forEach((k, i) => {
      if (translatedArr[i]) map[k] = translatedArr[i];
    });
    return map;
  }, [trKeys, translatedArr]);

  const getClaim = (e: SignsMythEntry) => (isAr ? e.claimAr : translatedMap[`m-c:${e.id}`] || e.claimEn);
  const getVerdict = (e: SignsMythEntry) =>
    isAr ? e.verdictLabelAr : translatedMap[`m-v:${e.id}`] || e.verdictLabelEn;
  const getRuling = (e: SignsMythEntry) =>
    isAr ? e.scholarRulingAr : translatedMap[`m-r:${e.id}`] || e.scholarRulingEn;
  const getTruth = (e: SignsMythEntry) =>
    isAr ? e.truthAr.join('\n\n') : translatedMap[`m-t:${e.id}`] || e.truthEn;

  const handleCopy = async (entry: SignsMythEntry) => {
    const text = `${isAr ? 'الشائعة' : 'Claim'}: ${getClaim(entry)}\n${isAr ? 'الحكم' : 'Verdict'}: ${getVerdict(entry)}\n\n${isAr ? 'الحقيقة الموثّقة' : 'Verified Truth'}:\n${getTruth(entry)}\n\n${entry.authenticProofAr}\n— ${entry.authenticSourceAr}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === entry.id ? null : prev)), 2000);
    } catch {
      // ignore clipboard errors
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

      {/* Header */}
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              {isAr
                ? `${SIGNS_MYTHS_ENTRIES.length} قضية محقّقة · التمييز بين الثابت الصحيح والشائعات والموضوعات`
                : `${SIGNS_MYTHS_ENTRIES.length} Verified Dossiers · Separating Authentic Revelation from End-Times Rumors`}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
              {isAr
                ? 'موسوعة «صحيح أم شائعة؟» في علامات الساعة'
                : '"Authentic or Myth?" in the Signs of the Hour'}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {isAr
                ? 'دليل علمي مختصر يفحص أشهر الأخبار المتداولة حول نهاية العالم ويبين حكم أهل العلم فيها بالدليل الصحيح من القرآن والصحيحين.'
                : 'A clear reference verifying the most widespread end-times rumors, fabricated narrations, and misconceptions against Quran and Sahih Hadith.'}
            </p>
          </div>
        </div>

        {/* Category filter bar */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
          {(Object.keys(MYTH_CATEGORY_LABELS) as Array<keyof typeof MYTH_CATEGORY_LABELS>).map((catKey) => {
            const active = category === catKey;
            const count =
              catKey === 'all'
                ? SIGNS_MYTHS_ENTRIES.length
                : SIGNS_MYTHS_ENTRIES.filter((e) => e.category === catKey).length;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() => setCategory(catKey)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border ${
                  active
                    ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/40'
                }`}
              >
                {isAr ? MYTH_CATEGORY_LABELS[catKey].ar : MYTH_CATEGORY_LABELS[catKey].en} ({count})
              </button>
            );
          })}
        </div>
      </header>

      {/* Myth Dossiers */}
      <div className="space-y-4">
        {visibleEntries.map((entry) => {
          const verdictColor = VERDICT_COLORS[entry.verdict];
          const ttsKey = `myth:${entry.id}`;
          const isSpeaking = speakingId === ttsKey;
          const relatedEp = entry.relatedEpisodeId ? getSignsEpisodeById(entry.relatedEpisodeId) : undefined;
          const relatedScholar = relatedEp ? getSignsScholarById(relatedEp.scholarId) : undefined;

          return (
            <article
              key={entry.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4"
            >
              {/* Claim + Verdict line */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="text-[var(--text-muted)]">#{String(entry.order).padStart(2, '0')}</span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="inline-flex items-center gap-1.5" style={{ color: verdictColor }}>
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{getVerdict(entry)}</span>
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                  {getClaim(entry)}
                </h2>
              </div>

              {/* Scholar ruling */}
              <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">
                  {isAr ? 'حكم أهل العلم:' : 'Scholarly Verdict:'}
                </p>
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">{getRuling(entry)}</p>
              </div>

              {/* Verified Truth */}
              <div className="space-y-2.5 max-w-3xl">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{isAr ? 'الحقيقة الشرعية والعلمية الموثّقة:' : 'The Verified Islamic Truth:'}</span>
                </div>
                <div className="space-y-2.5 text-sm sm:text-base text-[var(--text-primary)] leading-[1.85]">
                  {isAr ? entry.truthAr.map((p, idx) => <p key={idx}>{p}</p>) : <p>{getTruth(entry)}</p>}
                </div>
              </div>

              {/* Authentic Replacement Proof */}
              <div className="rounded-xl border border-emerald-600/25 bg-emerald-500/5 p-4">
                <p className="text-sm sm:text-base font-medium text-[var(--text-primary)] leading-relaxed" dir="rtl">
                  {entry.authenticProofAr}
                </p>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">{entry.authenticSourceAr}</p>
              </div>

              {/* Footer: Linked Lecture + Compact Icon Dock */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onToggleSpeak(
                        ttsKey,
                        `${getClaim(entry)}. ${getVerdict(entry)}. ${getTruth(entry)}`
                      )
                    }
                    title={isAr ? 'استماع صوتي' : 'Listen'}
                    aria-label={isAr ? 'استماع صوتي' : 'Listen'}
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
                    onClick={() => handleCopy(entry)}
                    title={isAr ? 'نسخ التحقيق' : 'Copy'}
                    aria-label={isAr ? 'نسخ التحقيق' : 'Copy'}
                    className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {copiedId === entry.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onExportStudio({
                        kicker: isAr ? 'صحيح أم شائعة؟ · علامات الساعة' : 'Authentic or Myth? · Signs of the Hour',
                        mainText: `${getClaim(entry)}\n\n${getVerdict(entry)}\n\n${getRuling(entry)}`,
                        source: entry.authenticSourceAr,
                      })
                    }
                    title={isAr ? 'بطاقة في الاستوديو' : 'Studio Image Card'}
                    aria-label={isAr ? 'بطاقة في الاستوديو' : 'Studio Image Card'}
                    className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </button>
                </div>

                {relatedEp && (
                  <button
                    type="button"
                    onClick={() => onOpenEpisode(relatedEp.id)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    <Headphones className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isAr
                        ? `استمع للمحاضرة المرتبطة (${relatedScholar?.nameAr})`
                        : `Open Related Lecture (${relatedScholar?.nameEn})`}
                    </span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
