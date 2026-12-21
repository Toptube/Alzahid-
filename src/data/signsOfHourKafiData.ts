import type { SignsEpisode } from './signsOfHourTypes';
import { KAFI_WAAD_EPISODES } from './signsOfHourKafiWaadData';
import { KAFI_DAR_EPISODES, KAFI_ASHRAT_EPISODES } from './signsOfHourKafiDarData';

/**
 * Volume 3 (الثالث): فضيلة الدكتور عمر عبد الكافي
 * ٩٥ محاضرة صوتية ونصية كاملة ومطابقة ١٠٠٪ للتسجيلات الصوتية:
 * 1) سلسلة «الوعد الحق» الكاملة — ٤٠ حلقة (1..40)
 * 2) سلسلة «الدار الآخرة» الكاملة — ٣٢ درساً مطوّلاً (41..72)
 * 3) سلسلة «أشراط الساعة ولقاءات اليوم الآخر» — ٢٣ محاضرة موثّقة (73..95)
 */
export const KAFI_AKHIRA_EPISODES: SignsEpisode[] = [
  ...KAFI_WAAD_EPISODES,
  ...KAFI_DAR_EPISODES,
  ...KAFI_ASHRAT_EPISODES,
];

export const KAFI_SIGNS_EPISODES = KAFI_AKHIRA_EPISODES;
