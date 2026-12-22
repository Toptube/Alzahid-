// Auto-generated verified verbatim transcript manifest (49 full Shamela/Islamweb audio transcripts)
export interface VerbatimTranscriptMeta {
  wordCount: number;
  paragraphCount: number;
}

export interface SyncedTranscriptParagraph {
  text: string;
  isHeading: boolean;
  startRatio: number;
  endRatio: number;
}

export interface EpisodeVerbatimTranscript {
  episodeId: string;
  isVerbatim: true;
  sourceAr: string;
  wordCount: number;
  paragraphCount: number;
  paragraphs: SyncedTranscriptParagraph[];
}

export const VERBATIM_TRANSCRIPT_MANIFEST: Record<string, VerbatimTranscriptMeta> = {
  "hs-03": {
    "wordCount": 8726,
    "paragraphCount": 120
  },
  "hs-04": {
    "wordCount": 3894,
    "paragraphCount": 48
  },
  "hs-05": {
    "wordCount": 4193,
    "paragraphCount": 55
  },
  "hs-06": {
    "wordCount": 5114,
    "paragraphCount": 66
  },
  "hs-07": {
    "wordCount": 4857,
    "paragraphCount": 68
  },
  "hs-12": {
    "wordCount": 4787,
    "paragraphCount": 66
  },
  "hs-19": {
    "wordCount": 4324,
    "paragraphCount": 61
  },
  "hs-20": {
    "wordCount": 4565,
    "paragraphCount": 61
  },
  "hs-21": {
    "wordCount": 3997,
    "paragraphCount": 54
  },
  "hs-22": {
    "wordCount": 3921,
    "paragraphCount": 51
  },
  "hs-23": {
    "wordCount": 6865,
    "paragraphCount": 96
  },
  "hs-24": {
    "wordCount": 4589,
    "paragraphCount": 61
  },
  "hs-25": {
    "wordCount": 5159,
    "paragraphCount": 74
  },
  "hs-26": {
    "wordCount": 12725,
    "paragraphCount": 173
  },
  "hs-27": {
    "wordCount": 15130,
    "paragraphCount": 205
  },
  "hs-28": {
    "wordCount": 8682,
    "paragraphCount": 113
  },
  "hs-29": {
    "wordCount": 8846,
    "paragraphCount": 116
  },
  "kf-dar-01": {
    "wordCount": 4304,
    "paragraphCount": 56
  },
  "kf-dar-02": {
    "wordCount": 6941,
    "paragraphCount": 98
  },
  "kf-dar-03": {
    "wordCount": 5585,
    "paragraphCount": 74
  },
  "kf-dar-04": {
    "wordCount": 4492,
    "paragraphCount": 58
  },
  "kf-dar-05": {
    "wordCount": 6338,
    "paragraphCount": 98
  },
  "kf-dar-06": {
    "wordCount": 4685,
    "paragraphCount": 66
  },
  "kf-dar-07": {
    "wordCount": 6475,
    "paragraphCount": 93
  },
  "kf-dar-08": {
    "wordCount": 4857,
    "paragraphCount": 68
  },
  "kf-dar-09": {
    "wordCount": 7238,
    "paragraphCount": 99
  },
  "kf-dar-10": {
    "wordCount": 5436,
    "paragraphCount": 77
  },
  "kf-dar-11": {
    "wordCount": 5156,
    "paragraphCount": 69
  },
  "kf-dar-12": {
    "wordCount": 5918,
    "paragraphCount": 80
  },
  "kf-dar-13": {
    "wordCount": 5838,
    "paragraphCount": 81
  },
  "kf-dar-14": {
    "wordCount": 4997,
    "paragraphCount": 74
  },
  "kf-dar-15": {
    "wordCount": 4662,
    "paragraphCount": 64
  },
  "kf-dar-16": {
    "wordCount": 3312,
    "paragraphCount": 46
  },
  "kf-dar-17": {
    "wordCount": 6716,
    "paragraphCount": 90
  },
  "kf-dar-18": {
    "wordCount": 5112,
    "paragraphCount": 74
  },
  "kf-dar-19": {
    "wordCount": 5847,
    "paragraphCount": 80
  },
  "kf-dar-20": {
    "wordCount": 6656,
    "paragraphCount": 96
  },
  "kf-dar-21": {
    "wordCount": 5323,
    "paragraphCount": 70
  },
  "kf-dar-22": {
    "wordCount": 5637,
    "paragraphCount": 78
  },
  "kf-dar-23": {
    "wordCount": 4967,
    "paragraphCount": 68
  },
  "kf-dar-24": {
    "wordCount": 5732,
    "paragraphCount": 80
  },
  "kf-dar-25": {
    "wordCount": 6395,
    "paragraphCount": 84
  },
  "kf-dar-26": {
    "wordCount": 5711,
    "paragraphCount": 76
  },
  "kf-dar-27": {
    "wordCount": 5525,
    "paragraphCount": 72
  },
  "kf-dar-28": {
    "wordCount": 6406,
    "paragraphCount": 87
  },
  "kf-dar-29": {
    "wordCount": 6008,
    "paragraphCount": 79
  },
  "kf-dar-30": {
    "wordCount": 7009,
    "paragraphCount": 97
  },
  "kf-dar-31": {
    "wordCount": 5562,
    "paragraphCount": 78
  },
  "kf-dar-32": {
    "wordCount": 12559,
    "paragraphCount": 167
  }
};

export function hasVerbatimTranscript(episodeId: string): boolean {
  return Boolean(VERBATIM_TRANSCRIPT_MANIFEST[episodeId]);
}

const transcriptCache = new Map<string, EpisodeVerbatimTranscript>();

interface CompactBundleParagraph {
  t: string;
  h?: 1;
  s: number;
  e: number;
}

interface CompactBundleEpisode {
  src: string;
  w: number;
  p: CompactBundleParagraph[];
}

type CompactTranscriptBundle = Record<string, CompactBundleEpisode>;

let cachedBundle: CompactTranscriptBundle | null = null;
let bundlePromise: Promise<CompactTranscriptBundle | null> | null = null;

async function loadTranscriptBundle(): Promise<CompactTranscriptBundle | null> {
  if (cachedBundle) return cachedBundle;
  if (!bundlePromise) {
    bundlePromise = (async (): Promise<CompactTranscriptBundle | null> => {
      try {
        if (typeof DecompressionStream !== 'undefined') {
          const res = await fetch('/data/signs-transcripts/bundle.bin');
          if (res.ok && res.body) {
            const decompressed = res.body.pipeThrough(new DecompressionStream('gzip'));
            const text = await new Response(decompressed).text();
            const parsed = JSON.parse(text) as CompactTranscriptBundle;
            if (parsed && typeof parsed === 'object') {
              cachedBundle = parsed;
              return parsed;
            }
          }
        }
        const fallbackRes = await fetch('/api/signs-transcripts/bundle');
        if (fallbackRes.ok) {
          const parsed = (await fallbackRes.json()) as CompactTranscriptBundle;
          if (parsed && typeof parsed === 'object') {
            cachedBundle = parsed;
            return parsed;
          }
        }
        return null;
      } catch {
        return null;
      }
    })();
  }
  return bundlePromise;
}

function hydrateEpisode(
  episodeId: string,
  compact: CompactBundleEpisode
): EpisodeVerbatimTranscript {
  const paragraphs: SyncedTranscriptParagraph[] = compact.p.map((item) => ({
    text: item.t,
    isHeading: item.h === 1,
    startRatio: item.s,
    endRatio: item.e,
  }));
  return {
    episodeId,
    isVerbatim: true,
    sourceAr: compact.src,
    wordCount: compact.w,
    paragraphCount: paragraphs.length,
    paragraphs,
  };
}

export async function loadEpisodeVerbatimTranscript(
  episodeId: string
): Promise<EpisodeVerbatimTranscript | null> {
  if (!hasVerbatimTranscript(episodeId)) return null;
  const cached = transcriptCache.get(episodeId);
  if (cached) return cached;
  const bundle = await loadTranscriptBundle();
  const compact = bundle?.[episodeId];
  if (!compact) return null;
  const hydrated = hydrateEpisode(episodeId, compact);
  transcriptCache.set(episodeId, hydrated);
  return hydrated;
}

export interface VerbatimTranscriptSearchHit {
  episodeId: string;
  paragraphIndex: number;
  startRatio: number;
  excerpt: string;
  matchScore: number;
}

function normalizeArabicFast(input: string): string {
  return input
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * Searches inside all 49 verbatim audio transcripts (~298,000 Arabic words)
 * and returns ranked paragraph hits with their exact paragraph index and audio timestamp ratio.
 */
export async function searchVerbatimTranscripts(
  query: string,
  options?: { exactPhrase?: boolean; limit?: number }
): Promise<VerbatimTranscriptSearchHit[]> {
  const normQ = normalizeArabicFast(query);
  if (normQ.length < 2) return [];

  const bundle = await loadTranscriptBundle();
  if (!bundle) return [];

  const tokens = normQ.split(' ').filter((tok) => tok.length >= 2);
  if (tokens.length === 0) return [];

  const exactPhrase = options?.exactPhrase ?? false;
  const limit = options?.limit ?? 24;
  const hits: VerbatimTranscriptSearchHit[] = [];

  for (const [episodeId, lecture] of Object.entries(bundle)) {
    let lectureHitCount = 0;
    for (let idx = 0; idx < lecture.p.length; idx += 1) {
      const para = lecture.p[idx];
      const normText = normalizeArabicFast(para.t);
      const hasExact = normText.includes(normQ);
      if (exactPhrase && !hasExact) continue;

      let score = 0;
      if (hasExact) {
        score = 120;
      } else {
        let matchedTokens = 0;
        for (const tok of tokens) {
          if (normText.includes(tok)) matchedTokens += 1;
        }
        if (matchedTokens === tokens.length) {
          score = 80 + matchedTokens * 8;
        } else if (tokens.length >= 3 && matchedTokens >= tokens.length - 1) {
          score = 45 + matchedTokens * 5;
        }
      }

      if (score > 0) {
        hits.push({
          episodeId,
          paragraphIndex: idx,
          startRatio: para.s,
          excerpt: para.t.length > 260 ? `${para.t.slice(0, 260).trim()}…` : para.t,
          matchScore: score,
        });
        lectureHitCount += 1;
        if (lectureHitCount >= 2) break; // max 2 top excerpts per lecture to keep results diverse
      }
    }
  }

  hits.sort((a, b) => b.matchScore - a.matchScore);
  return hits.slice(0, limit);
}

