import { isNativeAndroidApk, loadNativeAndroidBridge } from './nativeAndroidRuntime';

export type GentleDhikrInterval = 15 | 30 | 60;

export interface GentleScreenDhikrPrefs {
  enabled: boolean;
  intervalMinutes: GentleDhikrInterval;
}

export interface GentleDhikrPhrase {
  ar: string;
  en: string;
}

const STORAGE_KEY = 'zahed_gentle_screen_dhikr_v1';
const EVENT_NAME = 'zahed:gentle-dhikr-prefs-changed';
const PREVIEW_EVENT_NAME = 'zahed:preview-gentle-dhikr';

export const DEFAULT_GENTLE_DHIKR_PREFS: GentleScreenDhikrPrefs = {
  enabled: true,
  intervalMinutes: 30,
};

export const GENTLE_SCREEN_ADHKAR: GentleDhikrPhrase[] = [
  {
    ar: 'سبحان الله وبحمده، سبحان الله العظيم',
    en: 'SubhanAllahi wa bihamdihi, SubhanAllahil-Azim',
  },
  {
    ar: 'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير',
    en: 'None has the right to be worshipped except Allah alone, with no partner; His is the dominion and praise, and He is over all things capable.',
  },
  {
    ar: 'اللهم صلِّ وسلِّم وبارك على نبينا محمد ﷺ',
    en: 'O Allah, send peace and blessings upon our Prophet Muhammad (peace be upon him).',
  },
  {
    ar: 'أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه',
    en: 'I seek the forgiveness of Allah the Almighty, the Ever-Living, the Sustainer, and turn to Him in repentance.',
  },
  {
    ar: 'لا حول ولا قوة إلا بالله العلي العظيم',
    en: 'There is neither might nor power except with Allah, the Most High, the Supreme.',
  },
  {
    ar: 'سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر',
    en: 'Glory be to Allah, all praise is due to Allah, none has the right to be worshipped but Allah, and Allah is the Greatest.',
  },
  {
    ar: 'حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم',
    en: 'Sufficient for me is Allah; there is no deity except Him. On Him I rely, and He is the Lord of the Great Throne.',
  },
  {
    ar: 'يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله',
    en: 'O Ever-Living, O Sustainer, in Your mercy I seek relief; rectify for me all of my affairs.',
  },
  {
    ar: 'اللهم أعني على ذكرك وشكرك وحسن عبادتك',
    en: 'O Allah, help me to remember You, to give thanks to You, and to worship You in the best manner.',
  },
  {
    ar: 'رضيت بالله رباً، وبالإسلام ديناً، وبمحمد ﷺ نبياً ورسولاً',
    en: 'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (peace be upon him) as my Prophet.',
  },
];

export function loadGentleScreenDhikrPrefs(): GentleScreenDhikrPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GENTLE_DHIKR_PREFS;
    const parsed = JSON.parse(raw) as Partial<GentleScreenDhikrPrefs>;
    const interval: GentleDhikrInterval =
      parsed.intervalMinutes === 15 || parsed.intervalMinutes === 60 ? parsed.intervalMinutes : 30;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : true,
      intervalMinutes: interval,
    };
  } catch {
    return DEFAULT_GENTLE_DHIKR_PREFS;
  }
}

export function saveGentleScreenDhikrPrefs(prefs: GentleScreenDhikrPrefs): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage errors
  }
  if (isNativeAndroidApk()) {
    void loadNativeAndroidBridge().then((b) =>
      b?.setNativeGentleDhikrConfig(prefs.enabled, prefs.intervalMinutes)
    );
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: prefs }));
  }
}

export function subscribeGentleScreenDhikrPrefs(
  cb: (prefs: GentleScreenDhikrPrefs) => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => cb(loadGentleScreenDhikrPrefs());
  window.addEventListener(EVENT_NAME, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(EVENT_NAME, handler);
    window.removeEventListener('storage', handler);
  };
}

export function triggerGentleScreenDhikrPreview(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(PREVIEW_EVENT_NAME));
  }
}

export function subscribeGentleScreenDhikrPreview(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(PREVIEW_EVENT_NAME, cb);
  return () => window.removeEventListener(PREVIEW_EVENT_NAME, cb);
}
