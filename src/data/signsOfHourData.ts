import { SHAARAWI_SIGNS_EPISODES } from './signsOfHourShaarawiData';
import { HASSAN_AHDATH_EPISODES } from './signsOfHourHassanData';
import { KAFI_AKHIRA_EPISODES } from './signsOfHourKafiData';
import {
  SIGNS_SCHOLAR_VOLUMES,
  type SignsEpisode,
  type SignsScholarId,
  type SignsScholarVolume,
} from './signsOfHourTypes';

export * from './signsOfHourTypes';
export * from './signsOfHourTimelineData';
export * from './signsOfHourMythsData';
export { SHAARAWI_SIGNS_EPISODES } from './signsOfHourShaarawiData';
export { HASSAN_AHDATH_EPISODES } from './signsOfHourHassanData';
export { KAFI_AKHIRA_EPISODES, KAFI_SIGNS_EPISODES } from './signsOfHourKafiData';

/**
 * All 142 verified audio & written lectures ordered strictly:
 * 1. الإمام الشيخ محمد متولي الشعراوي (18)
 * 2. الشيخ محمد حسان — سلسلة أحداث النهاية (29)
 * 3. الدكتور عمر عبد الكافي — الوعد الحق (40) + الدار الآخرة (32) + أشراط الساعة ولقاءات اليوم الآخر (23) = 95
 */
export const ALL_SIGNS_EPISODES: SignsEpisode[] = [
  ...SHAARAWI_SIGNS_EPISODES,
  ...HASSAN_AHDATH_EPISODES,
  ...KAFI_AKHIRA_EPISODES,
];

export function getSignsScholarById(id: string | undefined): SignsScholarVolume | undefined {
  return SIGNS_SCHOLAR_VOLUMES.find((s) => s.id === id);
}

export function getSignsEpisodesByScholar(scholarId: SignsScholarId): SignsEpisode[] {
  switch (scholarId) {
    case 'shaarawi-signs':
      return SHAARAWI_SIGNS_EPISODES;
    case 'hassan-ahdath':
      return HASSAN_AHDATH_EPISODES;
    case 'kafi-akhira':
      return KAFI_AKHIRA_EPISODES;
  }
}

export function getSignsEpisodeById(episodeId: string | undefined): SignsEpisode | undefined {
  if (!episodeId) return undefined;
  return ALL_SIGNS_EPISODES.find((ep) => ep.id === episodeId);
}
