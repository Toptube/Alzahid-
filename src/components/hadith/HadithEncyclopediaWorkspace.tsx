import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  GraduationCap,
  Heart,
  Home,
  Library,
  ScrollText,
  ShieldCheck,
  Sun,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  HADITH_SCIENCES_CHAPTERS,
  type HadithScienceChapter,
} from '../../data/hadithSciencesData';
import { HADITH_HUB_UI_9 } from '../../data/quranTafsirHadithUi9';
import { formatDigits } from '../../lib/arabicDigits';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  getOfflineSpeechSnapshot,
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
  type OfflineSpeechSnapshot,
} from '../../lib/offlineSpeechService';
import { NawawiFortyWorkspace } from '../aqidah/NawawiFortyWorkspace';
import { LiveHadithReader } from '../readers/LiveHadithReader';
import { HadithInsightsPanel } from './HadithInsightsPanel';
import { HadithQudsiWorkspace } from './HadithQudsiWorkspace';
import { RiyadSalihinWorkspace } from './RiyadSalihinWorkspace';

type HadithViewState =
  | { kind: 'hub' }
  | { kind: 'qudsi' }
  | { kind: 'bukhari' }
  | { kind: 'muslim' }
  | { kind: 'tirmidhi' }
  | { kind: 'ibnmajah' }
  | { kind: 'nawawi' }
  | { kind: 'riyad' }
  | { kind: 'sunan_others' }
  | { kind: 'ethics' }
  | { kind: 'sciences_list' }
  | { kind: 'sciences_reader'; chapter: HadithScienceChapter };

function resolveHadithView(branchId?: string): HadithViewState {
  if (!branchId || branchId === 'all' || branchId === 'hub') return { kind: 'hub' };
  if (branchId === 'qudsi' || branchId === 'hadith-qudsi') return { kind: 'qudsi' };
  if (branchId === 'bukhari') return { kind: 'bukhari' };
  if (branchId === 'muslim') return { kind: 'muslim' };
  if (branchId === 'tirmidhi') return { kind: 'tirmidhi' };
  if (branchId === 'ibnmajah') return { kind: 'ibnmajah' };
  if (branchId === 'nawawi' || branchId === 'nawawi-forty') return { kind: 'nawawi' };
  if (branchId === 'riyad' || branchId === 'riyad-salihin') return { kind: 'riyad' };
  if (branchId === 'sunan-others' || branchId === 'books') return { kind: 'sunan_others' };
  if (branchId === 'hadith-ethics') return { kind: 'ethics' };
  if (branchId === 'hadith-sciences') return { kind: 'sciences_list' };
  const chap = HADITH_SCIENCES_CHAPTERS.find((c) => c.id === branchId);
  if (chap) return { kind: 'sciences_reader', chapter: chap };
  return { kind: 'hub' };
}

interface HadithEncyclopediaWorkspaceProps {
  initialBranchId?: string;
}

const HadithScienceReaderCard: React.FC<{
  chap: HadithScienceChapter;
  speechSnap: OfflineSpeechSnapshot;
}> = ({ chap, speechSnap }) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const ui = HADITH_HUB_UI_9[locale] || HADITH_HUB_UI_9.en;
  const needsLiveTr = locale !== 'ar' && locale !== 'en';

  const fields = useMemo(() => {
    const out: string[] = [
      isAr ? chap.kickerAr : chap.kickerEn,
      isAr ? chap.titleAr : chap.titleEn,
      isAr ? chap.subtitleAr : chap.subtitleEn,
    ];
    chap.sections.forEach((s) => {
      out.push(isAr ? s.headingAr : s.headingEn);
      out.push(isAr ? s.bodyAr : s.bodyEn);
    });
    (isAr ? chap.sourcesAr : chap.sourcesEn).forEach((src) => out.push(src));
    return out;
  }, [isAr, chap]);

  const tr = useLiveTranslatedBatch(fields, locale, !needsLiveTr);
  const kicker = tr[0] || fields[0];
  const title = tr[1] || fields[1];
  const subtitle = tr[2] || fields[2];
  const sections = chap.sections.map((_, idx) => ({
    heading: tr[3 + idx * 2] || fields[3 + idx * 2],
    body: tr[4 + idx * 2] || fields[4 + idx * 2],
  }));
  const sources = tr.slice(3 + chap.sections.length * 2);

  const speechId = `hadith_science_${chap.id}::${locale}`;
  const isSpeaking = speechSnap.speakingId === speechId;
  const fullAudioText = `${title}. ${subtitle}. ${sections.map((s) => `${s.heading}. ${s.body}`).join(' ')}`;

  return (
    <article className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6">
      <header className="space-y-3 pb-4 border-b border-[var(--border-hairline)]">
        <div className="text-xs font-semibold text-[var(--accent-secondary)]">
          {kicker} · {formatDigits(chap.readMinutes, isAr)} min
        </div>
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {subtitle}
        </p>

        <button
          type="button"
          onClick={() =>
            toggleSpeakArabicOffline(speechId, fullAudioText, {
              lang: locale,
              voiceStyle: 'scholar',
            })
          }
          className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer ${
            isSpeaking
              ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
              : 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>{isSpeaking ? ui.stop : ui.listen}</span>
        </button>
      </header>

      <div className="space-y-5">
        {sections.map((sec, idx) => (
          <section key={idx} className="space-y-2">
            <h3 className="font-editorial text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              {sec.heading}
            </h3>
            <p className="text-sm sm:text-base leading-[1.95] text-[var(--text-secondary)]">
              {sec.body}
            </p>
          </section>
        ))}
      </div>

      <footer className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-secondary)]">
          <BookOpenCheck className="w-4 h-4" />
          <span>{isAr ? 'المراجع العلمية الموثّقة' : 'Verified Classical Sources'}</span>
        </div>
        <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-muted)]">
          {sources.map((src, i) => (
            <li key={i}>• {src}</li>
          ))}
        </ul>
      </footer>
    </article>
  );
};

export const HadithEncyclopediaWorkspace: React.FC<HadithEncyclopediaWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { lang, locale, navigate } = useApp();
  const isAr = lang === 'ar';
  const ui = HADITH_HUB_UI_9[locale] || HADITH_HUB_UI_9.en;
  const ForwardArrow = isAr ? ArrowLeft : ArrowRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [view, setView] = useState<HadithViewState>(() => resolveHadithView(initialBranchId));
  const [speechSnap, setSpeechSnap] = useState<OfflineSpeechSnapshot>(() =>
    getOfflineSpeechSnapshot()
  );

  useEffect(() => subscribeOfflineSpeech(setSpeechSnap), []);
  useEffect(() => () => stopOfflineSpeech(), []);

  useEffect(() => {
    setView(resolveHadithView(initialBranchId));
    stopOfflineSpeech();
  }, [initialBranchId]);

  const scienceListBase = useMemo(
    () =>
      HADITH_SCIENCES_CHAPTERS.flatMap((c) => [
        isAr ? c.kickerAr : c.kickerEn,
        isAr ? c.titleAr : c.titleEn,
        isAr ? c.subtitleAr : c.subtitleEn,
      ]),
    [isAr]
  );
  const scienceListTr = useLiveTranslatedBatch(
    scienceListBase,
    locale,
    locale === 'ar' || locale === 'en'
  );

  const openBranch = (branchId?: string) => {
    stopOfflineSpeech();
    setView(resolveHadithView(branchId));
    navigate({
      view: 'encyclopedia',
      slug: 'hadith',
      branchId,
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (view.kind === 'hub') {
    const gatewayCards: Array<{
      id: keyof typeof ui.cards;
      icon: typeof ShieldCheck;
    }> = [
      { id: 'qudsi', icon: Sun },
      { id: 'bukhari', icon: ShieldCheck },
      { id: 'muslim', icon: ShieldCheck },
      { id: 'tirmidhi', icon: BookMarked },
      { id: 'ibnmajah', icon: ScrollText },
      { id: 'nawawi', icon: BookOpenCheck },
      { id: 'riyad', icon: Heart },
      { id: 'sunan-others', icon: Library },
      { id: 'hadith-ethics', icon: BookOpen },
      { id: 'hadith-sciences', icon: GraduationCap },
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
          {gatewayCards.map((item) => {
            const Icon = item.icon;
            const card = ui.cards[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openBranch(item.id)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4"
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
                  <span>{ui.openAction}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const activeLabel =
    view.kind === 'qudsi'
      ? ui.cards.qudsi.title
      : view.kind === 'bukhari'
        ? ui.cards.bukhari.title
        : view.kind === 'muslim'
          ? ui.cards.muslim.title
          : view.kind === 'tirmidhi'
            ? ui.cards.tirmidhi.title
            : view.kind === 'ibnmajah'
              ? ui.cards.ibnmajah.title
              : view.kind === 'nawawi'
                ? ui.cards.nawawi.title
                : view.kind === 'riyad'
                  ? ui.cards.riyad.title
                  : view.kind === 'sunan_others'
                    ? ui.cards['sunan-others'].title
                    : view.kind === 'ethics'
                      ? ui.cards['hadith-ethics'].title
                      : view.kind === 'sciences_list'
                        ? ui.cards['hadith-sciences'].title
                        : isAr
                          ? view.chapter.titleAr
                          : view.chapter.titleEn;

  return (
    <div className="space-y-4">
      <nav
        aria-label={ui.homeLabel}
        className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
          <button
            type="button"
            onClick={() => openBranch(undefined)}
            className="inline-flex items-center gap-1.5 font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{ui.homeLabel}</span>
          </button>
          {view.kind === 'sciences_reader' && (
            <>
              <span className="text-[var(--text-muted)]">/</span>
              <button
                type="button"
                onClick={() => openBranch('hadith-sciences')}
                className="font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline cursor-pointer shrink-0"
              >
                {ui.sciencesIndexLabel}
              </button>
            </>
          )}
          <span className="text-[var(--text-muted)]">/</span>
          <span className="font-semibold text-[var(--text-primary)] break-words leading-snug">{activeLabel}</span>
        </div>

        <button
          type="button"
          onClick={() =>
            view.kind === 'sciences_reader' ? openBranch('hadith-sciences') : openBranch(undefined)
          }
          className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer shrink-0"
        >
          <BackArrow className="w-3.5 h-3.5" />
          <span>{view.kind === 'sciences_reader' ? ui.sciencesIndexLabel : ui.backGateway}</span>
        </button>
      </nav>

      {view.kind === 'qudsi' && <HadithQudsiWorkspace />}

      {view.kind === 'bukhari' && (
        <LiveHadithReader standaloneBooksMode lockedCollectionId="bukhari" />
      )}

      {view.kind === 'muslim' && (
        <LiveHadithReader standaloneBooksMode lockedCollectionId="muslim" />
      )}

      {view.kind === 'tirmidhi' && (
        <LiveHadithReader standaloneBooksMode lockedCollectionId="tirmidhi" />
      )}

      {view.kind === 'ibnmajah' && (
        <LiveHadithReader standaloneBooksMode lockedCollectionId="ibnmajah" />
      )}

      {view.kind === 'nawawi' && <NawawiFortyWorkspace />}

      {view.kind === 'riyad' && <RiyadSalihinWorkspace />}

      {view.kind === 'sunan_others' && (
        <LiveHadithReader
          standaloneBooksMode
          allowedCollectionIds={['abudawud', 'nasai', 'malik']}
        />
      )}

      {view.kind === 'ethics' && <HadithInsightsPanel />}

      {view.kind === 'sciences_list' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 sm:p-6 space-y-1.5">
            <h2 className="font-editorial text-2xl font-bold">{ui.cards['hadith-sciences'].title}</h2>
            <p className="text-xs sm:text-sm text-[var(--zahed-ivory)]/85 max-w-2xl">
              {ui.cards['hadith-sciences'].desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HADITH_SCIENCES_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.id}
                type="button"
                onClick={() => openBranch(chap.id)}
                className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] p-5 transition-colors cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[var(--accent-secondary)]">
                    {scienceListTr[idx * 3] || (isAr ? chap.kickerAr : chap.kickerEn)} ·{' '}
                    {formatDigits(chap.readMinutes, isAr)} min
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {scienceListTr[idx * 3 + 1] || (isAr ? chap.titleAr : chap.titleEn)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {scienceListTr[idx * 3 + 2] || (isAr ? chap.subtitleAr : chap.subtitleEn)}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  <span>{ui.openAction}</span>
                  <ForwardArrow className="w-4 h-4 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {view.kind === 'sciences_reader' && (
        <HadithScienceReaderCard chap={view.chapter} speechSnap={speechSnap} />
      )}
    </div>
  );
};
