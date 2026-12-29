import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Film,
  Headphones,
  Hourglass,
  Image as ImageIcon,
  Loader2,
  Pause,
  Play,
  Scale,
  ScrollText,
  Search,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ALL_SIGNS_EPISODES,
  SIGNS_MYTHS_ENTRIES,
  SIGNS_SCHOLAR_VOLUMES,
  SIGNS_STAGE_LABELS,
  SIGNS_TIMELINE_NODES,
  SIGNS_UI,
  buildSignsAudioCandidates,
  formatSignsDuration,
  getSignsEpisodeById,
  getSignsEpisodesByScholar,
  getSignsScholarById,
  type SignsEpisode,
  type SignsScholarId,
  type SignsStageTag,
} from '../../data/signsOfHourData';
import {
  VERBATIM_TRANSCRIPT_MANIFEST,
  hasVerbatimTranscript,
  loadEpisodeVerbatimTranscript,
  type EpisodeVerbatimTranscript,
} from '../../data/signsTranscriptManifest';
import { useApp } from '../../context/AppContext';
import { useLiveTranslatedBatch } from '../../lib/liveTranslateClient';
import {
  stopOfflineSpeech,
  subscribeOfflineSpeech,
  toggleSpeakArabicOffline,
} from '../../lib/offlineSpeechService';
import {
  claimExclusiveAudio,
  releaseAudioOwner,
} from '../../lib/globalAudioCoordinator';
import {
  clearAudioResumeCheckpoint,
  getAllAudioResumeCheckpoints,
  getAudioResumeCheckpoint,
  saveAudioResumeCheckpoint,
  type AudioResumeCheckpoint,
} from '../../lib/audioResumeService';
import { recordReadingProgress } from '../../lib/readingProgressService';
import {
  queueStudioCardAndNavigate,
  type StudioCardTransferPayload,
} from '../../lib/studioBridge';
import { SignsTimelineView } from './SignsTimelineView';
import { SignsMythsView } from './SignsMythsView';

interface SignsOfTheHourWorkspaceProps {
  initialBranchId?: string;
}

type WorkspaceViewMode =
  | { kind: 'hub' }
  | { kind: 'scholar'; scholarId: SignsScholarId }
  | { kind: 'lecture'; episode: SignsEpisode; scholarId: SignsScholarId }
  | { kind: 'timeline' }
  | { kind: 'myths' };

function resolveViewMode(branchId?: string): WorkspaceViewMode {
  if (!branchId) return { kind: 'hub' };
  if (branchId === 'timeline') return { kind: 'timeline' };
  if (branchId === 'myths') return { kind: 'myths' };
  const scholar = getSignsScholarById(branchId);
  if (scholar) return { kind: 'scholar', scholarId: scholar.id };
  const episode = getSignsEpisodeById(branchId);
  if (episode) return { kind: 'lecture', episode, scholarId: episode.scholarId };
  return { kind: 'hub' };
}

export const SignsOfTheHourWorkspace: React.FC<SignsOfTheHourWorkspaceProps> = ({
  initialBranchId,
}) => {
  const { locale, navigate } = useApp();
  const isAr = locale === 'ar';
  const ui = SIGNS_UI[locale] || SIGNS_UI.en;

  const viewMode = useMemo(() => resolveViewMode(initialBranchId), [initialBranchId]);

  // Hub & Scholar index local filters
  const [hubQuery, setHubQuery] = useState('');
  const [scholarQuery, setScholarQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<SignsStageTag | 'all'>('all');
  const [kafiSeriesFilter, setKafiSeriesFilter] = useState<'all' | 'waad' | 'dar' | 'ashrat'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Audio player state (always synchronized to playingEpisodeId)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingEpisodeId, setPlayingEpisodeId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [audioErrorId, setAudioErrorId] = useState<string | null>(null);

  // Offline TTS state for localized voice reading
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  // Real Verbatim Transcript state (lazy-loaded JSON for all 49 verified Shamela/Islamweb lessons)
  const [verbatimTranscript, setVerbatimTranscript] = useState<EpisodeVerbatimTranscript | null>(null);
  const [isLoadingTranscript, setIsLoadingTranscript] = useState(false);
  const [transcriptQuery, setTranscriptQuery] = useState('');
  const [autoFollowAudio, setAutoFollowAudio] = useState(true);
  const [lectureContentTab, setLectureContentTab] = useState<'transcript' | 'summary'>('transcript');
  const activeParagraphRef = useRef<HTMLDivElement | null>(null);
  const [highlightedJumpParaIdx, setHighlightedJumpParaIdx] = useState<number | null>(null);
  const [resumeMap, setResumeMap] = useState<Record<string, AudioResumeCheckpoint>>(() =>
    getAllAudioResumeCheckpoints()
  );
  const lastSavedSecRef = useRef<number>(0);

  const stopLectureAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      if (playingEpisodeId && audio.currentTime > 3) {
        saveAudioResumeCheckpoint(
          `signs:${playingEpisodeId}`,
          audio.currentTime,
          Number.isFinite(audio.duration) ? audio.duration : duration
        );
        setResumeMap(getAllAudioResumeCheckpoints());
      }
      try {
        audio.pause();
      } catch {
        // ignore
      }
    }
    releaseAudioOwner('signs-lecture-audio');
    stopOfflineSpeech();
    setIsPlaying(false);
    setIsLoadingAudio(false);
  }, [duration, playingEpisodeId]);

  useEffect(() => {
    const unsub = subscribeOfflineSpeech((snap) => {
      setSpeakingId(snap.speakingId || null);
    });
    return () => {
      unsub();
      releaseAudioOwner('signs-lecture-audio');
      stopOfflineSpeech();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  // ALWAYS stop lecture audio when navigating back to Hub, Scholar, Timeline, Myths, or switching to another lecture
  const activeLectureKey = viewMode.kind === 'lecture' ? viewMode.episode.id : viewMode.kind;
  const prevLectureKeyRef = useRef<string>(activeLectureKey);
  useEffect(() => {
    if (prevLectureKeyRef.current !== activeLectureKey) {
      prevLectureKeyRef.current = activeLectureKey;
      // Only keep playing if user just clicked Play from Scholar list and opened THIS exact episode
      if (viewMode.kind !== 'lecture' || (playingEpisodeId && playingEpisodeId !== viewMode.episode.id)) {
        stopLectureAudio();
      }
    }
  }, [activeLectureKey, playingEpisodeId, stopLectureAudio, viewMode]);

  // Reset per-scholar filters when switching scholar
  useEffect(() => {
    if (viewMode.kind === 'scholar') {
      setScholarQuery('');
      setStageFilter('all');
      setKafiSeriesFilter('all');
    }
  }, [viewMode.kind === 'scholar' ? viewMode.scholarId : null]);

  // Record reading progress when visiting a dedicated lecture
  useEffect(() => {
    if (viewMode.kind === 'lecture') {
      const ep = viewMode.episode;
      const sch = getSignsScholarById(ep.scholarId);
      recordReadingProgress({
        sectionId: 'signs-of-hour',
        itemId: ep.id,
        titleAr: ep.titleAr,
        titleEn: ep.titleEn,
        subtitleAr: sch?.nameAr || 'موسوعة علامات يوم القيامة',
        subtitleEn: sch?.nameEn || 'Signs of the Hour',
        routePath: `/encyclopedia/signs-of-hour/${ep.id}`,
      });
    }
  }, [viewMode.kind === 'lecture' ? viewMode.episode.id : null]);

  // Load real verbatim transcript JSON whenever entering a transcribed lecture
  useEffect(() => {
    if (viewMode.kind !== 'lecture') {
      setVerbatimTranscript(null);
      setIsLoadingTranscript(false);
      return;
    }
    const epId = viewMode.episode.id;
    setTranscriptQuery('');
    if (!hasVerbatimTranscript(epId)) {
      setVerbatimTranscript(null);
      setIsLoadingTranscript(false);
      setLectureContentTab('summary');
      return;
    }
    let cancelled = false;
    setIsLoadingTranscript(true);
    setLectureContentTab('transcript');
    setHighlightedJumpParaIdx(null);
    loadEpisodeVerbatimTranscript(epId)
      .then((data) => {
        if (!cancelled) {
          setVerbatimTranscript(data);
          // Check if Global Search requested jumping to a specific paragraph inside this verbatim transcript
          try {
            const rawJump = sessionStorage.getItem('zahed_signs_jump_para');
            if (rawJump) {
              const parsed = JSON.parse(rawJump) as { episodeId?: string; paragraphIndex?: number };
              if (parsed.episodeId === epId && typeof parsed.paragraphIndex === 'number') {
                sessionStorage.removeItem('zahed_signs_jump_para');
                setHighlightedJumpParaIdx(parsed.paragraphIndex);
                window.setTimeout(() => {
                  const targetEl = document.getElementById(`signs-para-${parsed.paragraphIndex}`);
                  if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }, 140);
              }
            }
          } catch {
            // ignore storage errors
          }
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoadingTranscript(false);
      });
    return () => {
      cancelled = true;
    };
  }, [viewMode.kind === 'lecture' ? viewMode.episode.id : null]);

  // Smooth auto-scroll to active spoken paragraph when Auto-Follow is enabled
  const activeTranscriptParagraphIndex = useMemo(() => {
    if (
      viewMode.kind !== 'lecture' ||
      !verbatimTranscript ||
      playingEpisodeId !== viewMode.episode.id ||
      duration <= 0
    ) {
      return -1;
    }
    const ratio = Math.min(0.9999, Math.max(0, currentTime / duration));
    const idx = verbatimTranscript.paragraphs.findIndex(
      (p) => ratio >= p.startRatio && ratio <= p.endRatio
    );
    return idx >= 0 ? idx : verbatimTranscript.paragraphs.length - 1;
  }, [viewMode, verbatimTranscript, playingEpisodeId, currentTime, duration]);

  useEffect(() => {
    if (!autoFollowAudio || !isPlaying || activeTranscriptParagraphIndex < 0) return;
    if (activeParagraphRef.current) {
      activeParagraphRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeTranscriptParagraphIndex, autoFollowAudio, isPlaying]);

  // Navigation helpers (true independent pages via branchId)
  const goToHub = useCallback(() => {
    navigate({ view: 'encyclopedia', slug: 'signs-of-hour' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);

  const goToScholar = useCallback(
    (scholarId: SignsScholarId) => {
      navigate({ view: 'encyclopedia', slug: 'signs-of-hour', branchId: scholarId });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate]
  );

  const goToLecture = useCallback(
    (episodeId: string) => {
      navigate({ view: 'encyclopedia', slug: 'signs-of-hour', branchId: episodeId });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate]
  );

  const goToTimeline = useCallback(() => {
    navigate({ view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'timeline' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);

  const goToMyths = useCallback(() => {
    navigate({ view: 'encyclopedia', slug: 'signs-of-hour', branchId: 'myths' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);

  const openInMushaf = useCallback(
    (surah: number, ayah: number) => {
      try {
        sessionStorage.setItem(
          'zahed_quran_jump_target',
          JSON.stringify({ surah, ayah, launchMode: 'read_only' })
        );
      } catch {
        // ignore storage errors
      }
      navigate({ view: 'encyclopedia', slug: 'quran' });
    },
    [navigate]
  );

  const exportToStudio = useCallback(
    (payload: StudioCardTransferPayload) => {
      queueStudioCardAndNavigate(payload, navigate);
    },
    [navigate]
  );

  // Audio playback engine — guarantees 100% audio-to-lecture synchronization
  const playEpisodeAudio = useCallback(
    async (episode: SignsEpisode, openLecturePage = false) => {
      stopOfflineSpeech();
      setAudioErrorId(null);

      if (openLecturePage && (viewMode.kind !== 'lecture' || viewMode.episode.id !== episode.id)) {
        goToLecture(episode.id);
      }

      // Toggle pause/resume if clicking the exact currently loaded lecture
      if (playingEpisodeId === episode.id && audioRef.current) {
        if (isPlaying) {
          audioRef.current.pause();
          releaseAudioOwner('signs-lecture-audio');
          saveAudioResumeCheckpoint(
            `signs:${episode.id}`,
            audioRef.current.currentTime || 0,
            Number.isFinite(audioRef.current.duration) ? audioRef.current.duration : episode.durationSec
          );
          setResumeMap(getAllAudioResumeCheckpoints());
          setIsPlaying(false);
        } else {
          try {
            claimExclusiveAudio('signs-lecture-audio', stopLectureAudio, {
              keepAcrossRoutes: false,
              element: audioRef.current,
            });
            setIsLoadingAudio(true);
            await audioRef.current.play();
            setIsPlaying(true);
            setIsLoadingAudio(false);
          } catch {
            setIsLoadingAudio(false);
            setAudioErrorId(episode.id);
          }
        }
        return;
      }

      const candidates = buildSignsAudioCandidates(episode);
      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.preload = 'metadata';
      }
      const audio = audioRef.current;
      audio.pause();
      claimExclusiveAudio('signs-lecture-audio', stopLectureAudio, {
        keepAcrossRoutes: false,
        element: audio,
      });
      audio.playbackRate = playbackRate;
      const savedCheckpoint = getAudioResumeCheckpoint(`signs:${episode.id}`);
      const resumeSec = savedCheckpoint ? savedCheckpoint.currentTime : 0;
      lastSavedSecRef.current = resumeSec;

      setPlayingEpisodeId(episode.id);
      setCurrentTime(resumeSec);
      setDuration(episode.durationSec);
      setIsPlaying(false);
      setIsLoadingAudio(true);

      let idx = 0;
      let appliedResume = false;

      const attachHandlers = () => {
        audio.onloadedmetadata = () => {
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration);
          }
          if (!appliedResume && resumeSec > 5 && (!Number.isFinite(audio.duration) || resumeSec < audio.duration - 10)) {
            appliedResume = true;
            try {
              audio.currentTime = resumeSec;
            } catch {
              // ignore seek error before ready
            }
          }
        };
        audio.ontimeupdate = () => {
          const cur = audio.currentTime || 0;
          setCurrentTime(cur);
          if (Math.abs(cur - lastSavedSecRef.current) >= 4) {
            lastSavedSecRef.current = cur;
            saveAudioResumeCheckpoint(
              `signs:${episode.id}`,
              cur,
              Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : episode.durationSec
            );
          }
        };
        audio.onplaying = () => {
          setIsLoadingAudio(false);
          setIsPlaying(true);
          setAudioErrorId(null);
        };
        audio.onpause = () => {
          setIsPlaying(false);
          if (audio.currentTime > 3) {
            saveAudioResumeCheckpoint(
              `signs:${episode.id}`,
              audio.currentTime,
              Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : episode.durationSec
            );
            setResumeMap(getAllAudioResumeCheckpoints());
          }
        };
        audio.onended = () => {
          releaseAudioOwner('signs-lecture-audio');
          clearAudioResumeCheckpoint(`signs:${episode.id}`);
          setResumeMap(getAllAudioResumeCheckpoints());
          setIsPlaying(false);
          setCurrentTime(0);
        };
        audio.onerror = () => {
          idx += 1;
          if (idx < candidates.length) {
            audio.src = candidates[idx];
            audio.load();
            void audio.play().catch(() => {});
          } else {
            setIsLoadingAudio(false);
            setIsPlaying(false);
            setAudioErrorId(episode.id);
          }
        };
      };

      attachHandlers();
      audio.src = candidates[0];
      audio.load();
      try {
        await audio.play();
      } catch {
        if (idx >= candidates.length - 1) {
          setIsLoadingAudio(false);
        }
      }
    },
    [goToLecture, isPlaying, playbackRate, playingEpisodeId, stopLectureAudio, viewMode]
  );

  const cyclePlaybackRate = useCallback(() => {
    const rates = [1, 1.25, 1.5, 1.75];
    const next = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(next);
    if (audioRef.current) {
      audioRef.current.playbackRate = next;
    }
  }, [playbackRate]);

  const handleSeek = useCallback((value: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = value;
    setCurrentTime(value);
  }, []);

  const handleToggleSpeak = useCallback(
    (id: string, text: string) => {
      if (audioRef.current && isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      toggleSpeakArabicOffline(id, text, {
        lang: locale,
        voiceStyle: 'scholar',
        startFromBeginning: true,
      });
    },
    [isPlaying, locale]
  );

  // Filtered lectures for Level 2 (Independent Scholar Index)
  const scholarEpisodes = useMemo(() => {
    if (viewMode.kind !== 'scholar') return [];
    const base = getSignsEpisodesByScholar(viewMode.scholarId);
    const q = scholarQuery.trim().toLowerCase();
    return base.filter((ep) => {
      if (viewMode.scholarId === 'kafi-akhira' && kafiSeriesFilter !== 'all') {
        if (ep.seriesPart?.id !== kafiSeriesFilter) return false;
      }
      if (stageFilter !== 'all' && ep.stage !== stageFilter) return false;
      if (!q) return true;
      return (
        ep.titleAr.toLowerCase().includes(q) ||
        ep.titleEn.toLowerCase().includes(q) ||
        ep.subtitleAr.toLowerCase().includes(q) ||
        ep.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [viewMode, scholarQuery, stageFilter, kafiSeriesFilter]);

  // Global search results on Level 1 (Hub)
  const hubSearchResults = useMemo(() => {
    const q = hubQuery.trim().toLowerCase();
    if (q.length < 2) return null;
    const episodes = ALL_SIGNS_EPISODES.filter(
      (ep) =>
        ep.titleAr.toLowerCase().includes(q) ||
        ep.titleEn.toLowerCase().includes(q) ||
        ep.subtitleAr.toLowerCase().includes(q) ||
        ep.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 12);
    const timeline = SIGNS_TIMELINE_NODES.filter(
      (n) =>
        n.titleAr.toLowerCase().includes(q) ||
        n.titleEn.toLowerCase().includes(q) ||
        n.shortDescAr.toLowerCase().includes(q) ||
        n.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 6);
    const myths = SIGNS_MYTHS_ENTRIES.filter(
      (m) =>
        m.claimAr.toLowerCase().includes(q) ||
        m.claimEn.toLowerCase().includes(q) ||
        m.scholarRulingAr.toLowerCase().includes(q) ||
        m.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 6);
    return { episodes, timeline, myths };
  }, [hubQuery]);

  // Live 9-language translation batch for active view items
  const needsLiveTr = !isAr && locale !== 'en';
  const { keys: trKeys, texts: trTexts } = useMemo(() => {
    const keys: string[] = [];
    const texts: string[] = [];
    if (!needsLiveTr) return { keys, texts };

    const push = (k: string, t: string) => {
      keys.push(k);
      texts.push(t);
    };

    if (viewMode.kind === 'hub') {
      for (const sch of SIGNS_SCHOLAR_VOLUMES) {
        push(`sch-name:${sch.id}`, sch.nameEn);
        push(`sch-vol:${sch.id}`, sch.volumeTitleEn);
        push(`sch-sub:${sch.id}`, sch.subtitleEn);
      }
    } else if (viewMode.kind === 'scholar') {
      const sch = getSignsScholarById(viewMode.scholarId);
      if (sch) {
        push(`sch-name:${sch.id}`, sch.nameEn);
        push(`sch-vol:${sch.id}`, sch.volumeTitleEn);
        push(`sch-bio:${sch.id}`, sch.bioEn);
      }
      for (const ep of scholarEpisodes.slice(0, 60)) {
        push(`ep-t:${ep.id}`, ep.titleEn);
        push(`ep-s:${ep.id}`, ep.subtitleEn);
      }
    } else if (viewMode.kind === 'lecture') {
      const ep = viewMode.episode;
      const sch = getSignsScholarById(ep.scholarId);
      if (sch) push(`sch-name:${sch.id}`, sch.nameEn);
      push(`ep-t:${ep.id}`, ep.titleEn);
      push(`ep-s:${ep.id}`, ep.subtitleEn);
      push(`ep-sum:${ep.id}`, ep.summaryEn);
      ep.writtenParagraphsAr.forEach((p, idx) => {
        push(`ep-p:${ep.id}:${idx}`, p);
      });
      ep.keyPointsAr.forEach((kp, idx) => {
        push(`ep-k:${ep.id}:${idx}`, kp);
      });
    }
    return { keys, texts };
  }, [needsLiveTr, viewMode, scholarEpisodes]);

  const translatedArr = useLiveTranslatedBatch(trTexts, locale, !needsLiveTr);
  const translatedMap = useMemo(() => {
    const map: Record<string, string> = {};
    trKeys.forEach((k, i) => {
      if (translatedArr[i]) map[k] = translatedArr[i];
    });
    return map;
  }, [trKeys, translatedArr]);

  const tr = useCallback(
    (key: string, fallback: string) => (isAr ? fallback : translatedMap[key] || fallback),
    [isAr, translatedMap]
  );

  // Copy full lecture text
  const handleCopyLecture = async (ep: SignsEpisode) => {
    const sch = getSignsScholarById(ep.scholarId);
    const title = isAr ? ep.titleAr : tr(`ep-t:${ep.id}`, ep.titleEn);
    const body = isAr
      ? ep.writtenParagraphsAr.join('\n\n')
      : ep.writtenParagraphsAr.map((p, i) => translatedMap[`ep-p:${ep.id}:${i}`] || '').filter(Boolean).join('\n\n') ||
        tr(`ep-sum:${ep.id}`, ep.summaryEn);
    const text = `${title}\n${isAr ? sch?.nameAr : sch?.nameEn}\n\n${body}\n\n${ep.sourceNoteAr}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(ep.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === ep.id ? null : prev)), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  // ==================== FEATURE VIEW: TIMELINE ====================
  if (viewMode.kind === 'timeline') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <SignsTimelineView
          locale={locale}
          isAr={isAr}
          backLabel={ui.backToEncyclopedia}
          onBackToHub={goToHub}
          onOpenEpisode={goToLecture}
          onOpenMushaf={openInMushaf}
          onExportStudio={exportToStudio}
          speakingId={speakingId}
          onToggleSpeak={handleToggleSpeak}
        />
      </div>
    );
  }

  // ==================== FEATURE VIEW: MYTHS ====================
  if (viewMode.kind === 'myths') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <SignsMythsView
          locale={locale}
          isAr={isAr}
          backLabel={ui.backToEncyclopedia}
          onBackToHub={goToHub}
          onOpenEpisode={goToLecture}
          onExportStudio={exportToStudio}
          speakingId={speakingId}
          onToggleSpeak={handleToggleSpeak}
        />
      </div>
    );
  }

  // ==================== LEVEL 3: INDEPENDENT LECTURE PAGE ====================
  if (viewMode.kind === 'lecture') {
    const ep = viewMode.episode;
    const scholar = getSignsScholarById(ep.scholarId)!;
    const volumeEpisodes = getSignsEpisodesByScholar(ep.scholarId);
    const currentIndex = volumeEpisodes.findIndex((item) => item.id === ep.id);
    const prevEp = currentIndex > 0 ? volumeEpisodes[currentIndex - 1] : null;
    const nextEp =
      currentIndex >= 0 && currentIndex < volumeEpisodes.length - 1
        ? volumeEpisodes[currentIndex + 1]
        : null;

    const isThisPlaying = playingEpisodeId === ep.id && isPlaying;
    const isThisLoaded = playingEpisodeId === ep.id;
    const activeTime = isThisLoaded ? currentTime : 0;
    const activeDuration = isThisLoaded && duration > 0 ? duration : ep.durationSec;

    const lectureTitle = isAr ? ep.titleAr : tr(`ep-t:${ep.id}`, ep.titleEn);
    const lectureSubtitle = isAr ? ep.subtitleAr : tr(`ep-s:${ep.id}`, ep.subtitleEn);
    const scholarName = isAr ? scholar.nameAr : tr(`sch-name:${scholar.id}`, scholar.nameEn);
    const ttsKey = `lecture-tts:${ep.id}`;
    const isSpeakingTts = speakingId === ttsKey;

    const handleStepEpisode = (target: SignsEpisode | null) => {
      if (!target) return;
      const shouldAutoPlay = isPlaying || playingEpisodeId === ep.id;
      goToLecture(target.id);
      if (shouldAutoPlay) {
        void playEpisodeAudio(target, false);
      }
    };

    const localizedBodyParagraphs = isAr
      ? ep.writtenParagraphsAr
      : (() => {
          const translated = ep.writtenParagraphsAr
            .map((_, idx) => translatedMap[`ep-p:${ep.id}:${idx}`])
            .filter(Boolean);
          return translated.length > 0 ? translated : [tr(`ep-sum:${ep.id}`, ep.summaryEn)];
        })();

    const localizedKeyPoints = isAr
      ? ep.keyPointsAr
      : ep.keyPointsAr
          .map((kp, idx) => translatedMap[`ep-k:${ep.id}:${idx}`] || kp)
          .filter(Boolean);

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Top Navigation: Always returns to THIS scholar's independent index */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goToScholar(scholar.id)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
          >
            {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>
              {ui.backToScholarIndex} {scholarName}
            </span>
          </button>

          <button
            type="button"
            onClick={goToHub}
            className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            {ui.pageTitle}
          </button>
        </div>

        {/* Dedicated Lecture Header */}
        <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--text-primary)]">{scholarName}</span>
            <span>·</span>
            <span>
              {isAr
                ? `المحاضرة ${ep.order} من ${volumeEpisodes.length}`
                : `Lecture ${ep.order} of ${volumeEpisodes.length}`}
            </span>
            <span>·</span>
            <span>
              {isAr ? SIGNS_STAGE_LABELS[ep.stage].ar : SIGNS_STAGE_LABELS[ep.stage].en}
            </span>
            {ep.seriesPart && (
              <>
                <span>·</span>
                <span>{isAr ? ep.seriesPart.labelAr : ep.seriesPart.labelEn}</span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
            {lectureTitle}
          </h1>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {lectureSubtitle}
          </p>

          {/* Synchronized Audio Player — OUTWARD-FACING Prev/Next Arrows in RTL & LTR */}
          <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Transport controls: Prev (Right in RTL -> points Right) | Play | Next (Left in RTL -> points Left) */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!prevEp}
                  onClick={() => handleStepEpisode(prevEp)}
                  title={ui.prevEpisode}
                  aria-label={ui.prevEpisode}
                  className="p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  {isAr ? <SkipForward className="w-4 h-4" /> : <SkipBack className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => void playEpisodeAudio(ep, false)}
                  title={
                    isThisLoaded && isLoadingAudio
                      ? ui.loadingAudio
                      : isThisPlaying
                      ? ui.pauseAudio
                      : ui.playAudio
                  }
                  aria-label={
                    isThisLoaded && isLoadingAudio
                      ? ui.loadingAudio
                      : isThisPlaying
                      ? ui.pauseAudio
                      : ui.playAudio
                  }
                  className="w-10 h-10 rounded-lg bg-[var(--accent-primary)] text-white inline-flex items-center justify-center hover:opacity-95 transition-opacity shrink-0"
                >
                  {isThisLoaded && isLoadingAudio ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isThisPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>

                <button
                  type="button"
                  disabled={!nextEp}
                  onClick={() => handleStepEpisode(nextEp)}
                  title={ui.nextEpisode}
                  aria-label={ui.nextEpisode}
                  className="p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  {isAr ? <SkipBack className="w-4 h-4" /> : <SkipForward className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={cyclePlaybackRate}
                  className="px-2.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {playbackRate}x
                </button>
              </div>

              {/* Compact single-row icon-only utility dock + localized TTS for non-Arabic */}
              <div className="flex items-center gap-2">
                {!isAr && (
                  <button
                    type="button"
                    onClick={() =>
                      handleToggleSpeak(
                        ttsKey,
                        `${lectureTitle}. ${localizedBodyParagraphs.join(' ')}`
                      )
                    }
                    title={ui.playTranslatedVoice}
                    aria-label={ui.playTranslatedVoice}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                      isSpeakingTts
                        ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--accent-primary)]'
                    }`}
                  >
                    {isSpeakingTts ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span className="hidden sm:inline">{ui.playTranslatedVoice}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleCopyLecture(ep)}
                  title={ui.copyText}
                  aria-label={ui.copyText}
                  className="p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  {copiedId === ep.id ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    exportToStudio({
                      kicker: scholarName,
                      mainText: `${lectureTitle}\n\n${localizedBodyParagraphs[0] || lectureSubtitle}`,
                      source: ep.sourceNoteAr,
                    })
                  }
                  title={ui.studioCard}
                  aria-label={ui.studioCard}
                  className="p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <ImageIcon className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    exportToStudio({
                      kicker: scholarName,
                      mainText: `${lectureTitle}\n\n${localizedBodyParagraphs[0] || lectureSubtitle}`,
                      source: ep.sourceNoteAr,
                      audioUrl: ep.audioUrl,
                      fallbackAudioUrl: ep.fallbackAudioUrl,
                      audioLabelAr: `${scholar.nameAr} — ${ep.titleAr}`,
                      audioLabelEn: `${scholar.nameEn} — ${ep.titleEn}`,
                      audioDurationSec: ep.durationSec,
                      preferVideoMode: true,
                    })
                  }
                  title={ui.studioVideo}
                  aria-label={ui.studioVideo}
                  className="p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <Film className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrubber bar */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[var(--text-muted)] w-12 text-center">
                {formatSignsDuration(activeTime)}
              </span>
              <input
                type="range"
                min={0}
                max={Math.max(1, activeDuration)}
                value={Math.min(activeTime, activeDuration)}
                onChange={(e) => {
                  if (!isThisLoaded) {
                    void playEpisodeAudio(ep, false);
                  } else {
                    handleSeek(Number(e.target.value));
                  }
                }}
                aria-label={isAr ? 'شريط التقدم الصوتي' : 'Audio progress'}
                className="flex-1 accent-[var(--accent-primary)] cursor-pointer"
              />
              <span className="text-xs font-mono text-[var(--text-muted)] w-14 text-center">
                {formatSignsDuration(activeDuration)}
              </span>
            </div>

            {audioErrorId === ep.id && (
              <p className="text-xs text-red-600 dark:text-red-400">{ui.audioError}</p>
            )}
          </div>
        </header>

        {/* Synchronized Verbatim Transcript OR Honest Study Exposition */}
        <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-8">
          {hasVerbatimTranscript(ep.id) ? (
            <section className="space-y-5">
              {/* Top control row: Switch between Full Verbatim Transcript & Key Proofs */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-1.5 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  <button
                    type="button"
                    onClick={() => setLectureContentTab('transcript')}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      lectureContentTab === 'transcript'
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isAr ? 'التفريغ الصوتي الكامل' : 'Full Verbatim Transcript'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLectureContentTab('summary')}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      lectureContentTab === 'summary'
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isAr ? 'ملخص المحاور والأدلة' : 'Key Points & Proofs'}
                  </button>
                </div>

                {lectureContentTab === 'transcript' && verbatimTranscript && (
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                    <span className="tabular-nums">
                      {isAr
                        ? `${verbatimTranscript.wordCount.toLocaleString('ar-EG')} كلمة مفرّغة`
                        : `${verbatimTranscript.wordCount.toLocaleString('en-US')} transcribed words`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => setAutoFollowAudio((prev) => !prev)}
                      className={`font-semibold transition-colors cursor-pointer ${
                        autoFollowAudio
                          ? 'text-[var(--accent-primary)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isAr
                        ? autoFollowAudio
                          ? 'التتبّع مع الصوت: مفعّل'
                          : 'التتبّع مع الصوت: متوقّف'
                        : autoFollowAudio
                        ? 'Audio Auto-Follow: On'
                        : 'Audio Auto-Follow: Off'}
                    </button>
                  </div>
                )}
              </div>

              {lectureContentTab === 'transcript' ? (
                isLoadingTranscript ? (
                  <div className="py-10 flex items-center justify-center gap-2 text-sm text-[var(--text-muted)]">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isAr ? 'جارٍ تحميل التفريغ الصوتي الكامل...' : 'Loading full transcript...'}</span>
                  </div>
                ) : verbatimTranscript ? (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span>{verbatimTranscript.sourceAr}</span>
                      <span>
                        {isAr
                          ? 'اضغط على أي فقرة للانتقال إلى موضعها التقريبي في الصوت'
                          : 'Click any paragraph to seek audio to that section'}
                      </span>
                    </div>

                    {/* In-lecture search */}
                    <div className="relative max-w-md">
                      <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5" />
                      <input
                        type="text"
                        value={transcriptQuery}
                        onChange={(e) => setTranscriptQuery(e.target.value)}
                        placeholder={isAr ? 'ابحث داخل التفريغ النصي للدرس...' : 'Search inside this transcript...'}
                        className="w-full ps-10 pe-9 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
                      />
                      {transcriptQuery && (
                        <button
                          type="button"
                          onClick={() => setTranscriptQuery('')}
                          className="absolute top-1/2 -translate-y-1/2 end-2.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Synchronized verbatim paragraphs */}
                    <div className="space-y-3 max-w-3xl" dir="rtl">
                      {verbatimTranscript.paragraphs.map((para, idx) => {
                        if (
                          transcriptQuery.trim() &&
                          !para.text.includes(transcriptQuery.trim())
                        ) {
                          return null;
                        }
                        const isActivePara =
                          idx === activeTranscriptParagraphIndex || idx === highlightedJumpParaIdx;
                        const seekToParagraph = () => {
                          setHighlightedJumpParaIdx(null);
                          const targetSec = Math.floor(para.startRatio * activeDuration);
                          if (!isThisLoaded) {
                            void playEpisodeAudio(ep, false).then(() => {
                              window.setTimeout(() => handleSeek(targetSec), 350);
                            });
                          } else {
                            handleSeek(targetSec);
                          }
                        };

                        if (para.isHeading) {
                          return (
                            <div
                              id={`signs-para-${idx}`}
                              key={idx}
                              ref={isActivePara ? activeParagraphRef : undefined}
                              onClick={seekToParagraph}
                              className={`pt-4 pb-1 cursor-pointer transition-colors ${
                                isActivePara
                                  ? 'text-[var(--accent-primary)]'
                                  : 'text-[var(--text-primary)] hover:text-[var(--accent-primary)]'
                              }`}
                            >
                              <h3 className="text-lg sm:text-xl font-bold leading-snug">
                                {para.text}
                              </h3>
                            </div>
                          );
                        }

                        return (
                          <div
                            id={`signs-para-${idx}`}
                            key={idx}
                            ref={isActivePara ? activeParagraphRef : undefined}
                            onClick={seekToParagraph}
                            className={`rounded-xl px-4 py-3 cursor-pointer transition-colors text-base sm:text-[17px] leading-[2] ${
                              isActivePara
                                ? 'bg-[var(--accent-primary)]/10 text-[var(--text-primary)] ring-1 ring-[var(--accent-primary)]/35'
                                : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]/80'
                            }`}
                          >
                            {para.text}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : null
              ) : (
                <div className="space-y-4 max-w-3xl text-base sm:text-[17px] text-[var(--text-primary)] leading-[1.95]">
                  {localizedBodyParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}
            </section>
          ) : (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2.5">
                  <ScrollText className="w-5 h-5 text-[var(--accent-primary)] shrink-0" />
                  <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    {ui.writtenContentTitle}
                  </h2>
                </div>
                <span className="text-xs text-[var(--text-muted)]">
                  {isAr ? 'الصوت الأصلي الكامل متاح أعلاه · ملخص المحاور' : 'Full original audio above · Structured study outline'}
                </span>
              </div>

              <div className="space-y-4 max-w-3xl text-base sm:text-[17px] text-[var(--text-primary)] leading-[1.95]">
                {localizedBodyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>
          )}

          {/* Key Faith & Scholarly Takeaways */}
          {localizedKeyPoints.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                {ui.keyPointsTitle}
              </h3>
              <ul className="space-y-2.5">
                {localizedKeyPoints.map((kp, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-md bg-[var(--accent-primary)]/12 text-[var(--accent-primary)] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{kp}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Quranic Proofs */}
          {ep.quranRefs.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                {ui.quranProofsTitle}
              </h3>
              <div className="space-y-3">
                {ep.quranRefs.map((ref, idx) => (
                  <div
                    key={`${ref.surahNumber}-${ref.ayahNumber}-${idx}`}
                    className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 sm:p-5"
                  >
                    <p
                      className="font-quran text-xl sm:text-2xl text-[var(--text-primary)] leading-loose"
                      dir="rtl"
                    >
                      ﴿{ref.ayahTextAr}﴾
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span>
                        {isAr
                          ? `سورة ${ref.surahNameAr} — الآية ${ref.ayahNumber}`
                          : `Surah ${ref.surahNameEn} (${ref.surahNumber}:${ref.ayahNumber})`}
                      </span>
                      <button
                        type="button"
                        onClick={() => openInMushaf(ref.surahNumber, ref.ayahNumber)}
                        className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-primary)] hover:underline"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{ui.openInMushaf}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Authentic Sahih Hadiths */}
          {ep.hadiths.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                {ui.hadithProofsTitle}
              </h3>
              <div className="space-y-3">
                {ep.hadiths.map((h, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] p-4 sm:p-5"
                  >
                    <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed" dir="rtl">
                      {h.textAr}
                    </p>
                    <p className="mt-2 text-xs text-[var(--text-muted)]">
                      {isAr ? `${h.sourceAr} · ${h.gradeAr}` : `${h.sourceEn} · ${h.gradeAr}`}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <p className="pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
            {ep.sourceNoteAr}
          </p>
        </article>

        {/* Bottom Prev / Next Lecture Navigation within THIS scholar's volume */}
        <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevEp ? (
            <button
              type="button"
              onClick={() => handleStepEpisode(prevEp)}
              className="text-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-4 transition-colors"
            >
              <span className="text-xs font-medium text-[var(--text-muted)] flex items-center gap-1.5">
                {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                <span>{ui.prevEpisode}</span>
              </span>
              <p className="mt-1 text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                {isAr ? prevEp.titleAr : prevEp.titleEn}
              </p>
            </button>
          ) : (
            <div />
          )}

          {nextEp && (
            <button
              type="button"
              onClick={() => handleStepEpisode(nextEp)}
              className="text-start sm:text-end rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-4 transition-colors"
            >
              <span className="text-xs font-medium text-[var(--text-muted)] flex items-center sm:justify-end gap-1.5">
                <span>{ui.nextEpisode}</span>
                {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </span>
              <p className="mt-1 text-sm font-bold text-[var(--text-primary)] break-words leading-snug">
                {isAr ? nextEp.titleAr : nextEp.titleEn}
              </p>
            </button>
          )}
        </nav>
      </div>
    );
  }

  // ==================== LEVEL 2: DEDICATED INDEPENDENT SCHOLAR PAGE ====================
  if (viewMode.kind === 'scholar') {
    const scholar = getSignsScholarById(viewMode.scholarId)!;
    const allScholarEpisodes = getSignsEpisodesByScholar(scholar.id);
    const scholarName = isAr ? scholar.nameAr : tr(`sch-name:${scholar.id}`, scholar.nameEn);
    const scholarVolume = isAr ? scholar.volumeTitleAr : tr(`sch-vol:${scholar.id}`, scholar.volumeTitleEn);
    const scholarBio = isAr ? scholar.bioAr : tr(`sch-bio:${scholar.id}`, scholar.bioEn);

    const kafiSeriesCounts =
      scholar.id === 'kafi-akhira'
        ? {
            all: allScholarEpisodes.length,
            waad: allScholarEpisodes.filter((e) => e.seriesPart?.id === 'waad').length,
            dar: allScholarEpisodes.filter((e) => e.seriesPart?.id === 'dar').length,
            ashrat: allScholarEpisodes.filter((e) => e.seriesPart?.id === 'ashrat').length,
          }
        : null;

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Back button to Encyclopedia Hub — NO OTHER SCHOLARS SHOWN HERE */}
        <div>
          <button
            type="button"
            onClick={goToHub}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{ui.backToEncyclopedia}</span>
          </button>
        </div>

        {/* Dedicated Scholar Header */}
        <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
            <span>{isAr ? scholar.honorificAr : scholar.honorificEn}</span>
            <span>·</span>
            <span>
              {allScholarEpisodes.length} {ui.episodesUnit}
            </span>
            <span>·</span>
            <span>{isAr ? scholar.totalHoursLabelAr : scholar.totalHoursLabelEn}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
            {scholarName}
          </h1>
          <p className="text-base sm:text-lg font-semibold text-[var(--accent-primary)]">
            {scholarVolume}
          </p>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {scholarBio}
          </p>

          {/* Local search + Series / Stage Filters */}
          <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="text"
                value={scholarQuery}
                onChange={(e) => setScholarQuery(e.target.value)}
                placeholder={
                  isAr
                    ? `ابحث داخل محاضرات ${scholar.nameAr}...`
                    : `Search within ${scholar.nameEn} lectures...`
                }
                className="w-full ps-10 pe-10 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
              {scholarQuery && (
                <button
                  type="button"
                  onClick={() => setScholarQuery('')}
                  className="absolute top-1/2 -translate-y-1/2 end-3 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Dr. Omar Abdel-Kafy 3 Sub-Series Tabs (40 + 32 + 23 = 95) */}
            {kafiSeriesCounts && (
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all' as const, ar: `الكل (${kafiSeriesCounts.all})`, en: `All (${kafiSeriesCounts.all})` },
                  { id: 'waad' as const, ar: `الوعد الحق (${kafiSeriesCounts.waad})`, en: `Al-Waad Al-Haq (${kafiSeriesCounts.waad})` },
                  { id: 'dar' as const, ar: `الدار الآخرة (${kafiSeriesCounts.dar})`, en: `Al-Dar Al-Akhira (${kafiSeriesCounts.dar})` },
                  {
                    id: 'ashrat' as const,
                    ar: `أشراط الساعة ولقاءات اليوم الآخر (${kafiSeriesCounts.ashrat})`,
                    en: `Signs & Hereafter Lectures (${kafiSeriesCounts.ashrat})`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setKafiSeriesFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                      kafiSeriesFilter === tab.id
                        ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/40'
                    }`}
                  >
                    {isAr ? tab.ar : tab.en}
                  </button>
                ))}
              </div>
            )}

            {/* Stage Filter Row */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setStageFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  stageFilter === 'all'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-surface)] border-[var(--text-primary)]'
                    : 'bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                {ui.allStages}
              </button>
              {(Object.keys(SIGNS_STAGE_LABELS) as SignsStageTag[]).map((stage) => {
                const active = stageFilter === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setStageFilter(stage)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-[var(--text-primary)] text-[var(--bg-surface)] border-[var(--text-primary)]'
                        : 'bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {isAr ? SIGNS_STAGE_LABELS[stage].ar : SIGNS_STAGE_LABELS[stage].en}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Clean Index / Table of Contents (الفهرس) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
              {ui.indexHeading} ({scholarEpisodes.length})
            </h2>
          </div>

          {scholarEpisodes.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
              {ui.noResults}
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
              {scholarEpisodes.map((ep) => {
                const epTitle = isAr ? ep.titleAr : tr(`ep-t:${ep.id}`, ep.titleEn);
                const epSub = isAr ? ep.subtitleAr : tr(`ep-s:${ep.id}`, ep.subtitleEn);
                const activePlaying = playingEpisodeId === ep.id && isPlaying;

                return (
                  <div
                    key={ep.id}
                    className="p-4 sm:p-5 flex items-start gap-4 hover:bg-[var(--bg-elevated)]/60 transition-colors"
                  >
                    {/* Play & open synced lecture button */}
                    <button
                      type="button"
                      onClick={() => void playEpisodeAudio(ep, true)}
                      title={activePlaying ? ui.pauseAudio : ui.playAudio}
                      aria-label={`${activePlaying ? ui.pauseAudio : ui.playAudio}: ${epTitle}`}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors border ${
                        activePlaying
                          ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]'
                          : 'bg-[var(--bg-elevated)] text-[var(--accent-primary)] border-[var(--border-subtle)] hover:bg-[var(--accent-primary)] hover:text-white'
                      }`}
                    >
                      {activePlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>

                    {/* Title + concise 1–2 line summary */}
                    <button
                      type="button"
                      onClick={() => goToLecture(ep.id)}
                      className="min-w-0 flex-1 text-start group"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                        <span className="font-mono font-semibold">
                          {String(ep.order).padStart(2, '0')}
                        </span>
                        <span>·</span>
                        <span>
                          {isAr ? SIGNS_STAGE_LABELS[ep.stage].ar : SIGNS_STAGE_LABELS[ep.stage].en}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {ep.durationLabel}
                        </span>
                        {VERBATIM_TRANSCRIPT_MANIFEST[ep.id] && (
                          <>
                            <span>·</span>
                            <span className="text-[var(--accent-primary)] font-semibold">
                              {isAr ? 'تفريغ صوتي كامل' : 'Full Transcript'}
                            </span>
                          </>
                        )}
                        {resumeMap[`signs:${ep.id}`] && (
                          <>
                            <span>·</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-semibold font-mono tabular-nums">
                              {isAr
                                ? `استكمال من ${formatSignsDuration(resumeMap[`signs:${ep.id}`].currentTime)}`
                                : `Resume ${formatSignsDuration(resumeMap[`signs:${ep.id}`].currentTime)}`}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1 text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                        {epTitle}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed break-words leading-snug">
                        {epSub}
                      </p>
                    </button>

                    {/* Directional arrow */}
                    <button
                      type="button"
                      onClick={() => goToLecture(ep.id)}
                      aria-label={ui.openLecture}
                      className="p-2 text-[var(--text-muted)] hover:text-[var(--accent-primary)] shrink-0 self-center"
                    >
                      {isAr ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // ==================== LEVEL 1: MAIN ENCYCLOPEDIA HUB ====================
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Clean Editorial Hub Header (NO Sparkles, NO bloated prose) */}
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center shrink-0">
            <Hourglass className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              {isAr
                ? `${ALL_SIGNS_EPISODES.length} محاضرة صوتية ونصية · ٣٠ علامة زمنية · ${SIGNS_MYTHS_ENTRIES.length} تحقيقاً علمياً`
                : `${ALL_SIGNS_EPISODES.length} Audio & Written Lectures · 30 Timeline Signs · ${SIGNS_MYTHS_ENTRIES.length} Fact Checks`}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
              {ui.pageTitle}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {ui.pageSubtitle}
            </p>
          </div>
        </div>

        {/* Unified Global Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-4" />
          <input
            type="text"
            value={hubQuery}
            onChange={(e) => setHubQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full ps-11 pe-10 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-primary)]"
          />
          {hubQuery && (
            <button
              type="button"
              onClick={() => setHubQuery('')}
              className="absolute top-1/2 -translate-y-1/2 end-3.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Instant Hub Search Results */}
      {hubSearchResults ? (
        <section className="space-y-4">
          {hubSearchResults.episodes.length === 0 &&
          hubSearchResults.timeline.length === 0 &&
          hubSearchResults.myths.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
              {ui.noResults}
            </div>
          ) : (
            <>
              {hubSearchResults.episodes.length > 0 && (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)] overflow-hidden">
                  {hubSearchResults.episodes.map((ep) => {
                    const sch = getSignsScholarById(ep.scholarId);
                    return (
                      <button
                        key={ep.id}
                        type="button"
                        onClick={() => goToLecture(ep.id)}
                        className="w-full text-start p-4 hover:bg-[var(--bg-elevated)]/70 transition-colors flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[var(--accent-primary)]">
                            {isAr ? sch?.nameAr : sch?.nameEn} · {ep.durationLabel}
                          </p>
                          <p className="mt-0.5 text-sm sm:text-base font-bold text-[var(--text-primary)] break-words leading-snug">
                            {isAr ? ep.titleAr : ep.titleEn}
                          </p>
                        </div>
                        {isAr ? (
                          <ChevronLeft className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {hubSearchResults.timeline.length > 0 && (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2">
                  <p className="text-xs font-bold text-[var(--text-muted)]">{ui.timelineTitle}</p>
                  {hubSearchResults.timeline.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      onClick={goToTimeline}
                      className="w-full text-start p-2.5 rounded-lg hover:bg-[var(--bg-elevated)] transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {isAr ? node.titleAr : node.titleEn}
                      </span>
                      <Compass className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                    </button>
                  ))}
                </div>
              )}

              {hubSearchResults.myths.length > 0 && (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2">
                  <p className="text-xs font-bold text-[var(--text-muted)]">{ui.mythsTitle}</p>
                  {hubSearchResults.myths.map((myth) => (
                    <button
                      key={myth.id}
                      type="button"
                      onClick={goToMyths}
                      className="w-full text-start p-2.5 rounded-lg hover:bg-[var(--bg-elevated)] transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {isAr ? myth.claimAr : myth.claimEn}
                      </span>
                      <Scale className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      ) : (
        <>
          {/* Section 1: The 3 Scholars in Strict Order (Independent Gateway Cards) */}
          <section className="space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] px-1">
              {ui.scholarsSectionTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {SIGNS_SCHOLAR_VOLUMES.map((scholar) => {
                const name = isAr ? scholar.nameAr : tr(`sch-name:${scholar.id}`, scholar.nameEn);
                const volTitle = isAr
                  ? scholar.volumeTitleAr
                  : tr(`sch-vol:${scholar.id}`, scholar.volumeTitleEn);
                const sub = isAr ? scholar.subtitleAr : tr(`sch-sub:${scholar.id}`, scholar.subtitleEn);

                return (
                  <button
                    key={scholar.id}
                    type="button"
                    onClick={() => goToScholar(scholar.id)}
                    className="group text-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="w-9 h-9 rounded-lg text-white text-sm font-bold flex items-center justify-center shrink-0"
                          style={{ backgroundColor: scholar.accentFrom }}
                        >
                          {scholar.order}
                        </span>
                        <span className="text-xs font-medium text-[var(--text-muted)]">
                          {scholar.episodeCount} {ui.episodesUnit} ·{' '}
                          {isAr ? scholar.totalHoursLabelAr : scholar.totalHoursLabelEn}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                          {name}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm font-semibold text-[var(--accent-primary)]">
                          {volTitle}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {sub}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--accent-primary)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Headphones className="w-4 h-4" />
                        <span>{ui.enterScholar}</span>
                      </span>
                      {isAr ? (
                        <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                      ) : (
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section 2: Two Verified Interactive Modules */}
          <section className="space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] px-1">
              {ui.interactiveToolsTitle}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Interactive Visual Timeline Card */}
              <button
                type="button"
                onClick={goToTimeline}
                className="group text-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-teal-700/12 text-teal-700 dark:text-teal-400 flex items-center justify-center">
                      <Compass className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {isAr ? '٣٠ علامة مرتّبة زمنياً' : '30 Chronological Signs'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                    {ui.timelineTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {ui.timelineSubtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--accent-primary)]">
                  <span>{ui.openTool}</span>
                  {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </div>
              </button>

              {/* Myth vs Truth Verification Encyclopedia Card */}
              <button
                type="button"
                onClick={goToMyths}
                className="group text-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-amber-700/12 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                      <Scale className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {isAr
                        ? `${SIGNS_MYTHS_ENTRIES.length} قضية محقّقة بالأدلة`
                        : `${SIGNS_MYTHS_ENTRIES.length} Verified Dossiers`}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                    {ui.mythsTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {ui.mythsSubtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--accent-primary)]">
                  <span>{ui.openTool}</span>
                  {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </div>
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
};
