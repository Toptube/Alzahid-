export type SavedWorshipCategory = 'adhkar' | 'duas' | 'tasbih';

export interface SavedWorshipItem {
  id: string;
  category: SavedWorshipCategory;
  categoryLabelAr: string;
  categoryLabelEn: string;
  textAr: string;
  textEn?: string;
  sourceAr?: string;
  sourceEn?: string;
  savedAtIso: string;
  savedHijriAr: string;
}

const STORAGE_KEY = 'zahed_worship_saved_v1';

export function formatCurrentHijriAr(date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return '١٤٤٦ هـ';
  }
}

const DEFAULT_SEEDED_ITEMS: SavedWorshipItem[] = [
  {
    id: 'seed-morning-asbahna',
    category: 'adhkar',
    categoryLabelAr: 'أذكار الصباح',
    categoryLabelEn: 'Morning Adhkar',
    textAr:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.',
    textEn:
      'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah.',
    sourceAr: 'صحيح مسلم (٢٧٢٣)',
    sourceEn: 'Sahih Muslim (2723)',
    savedAtIso: new Date().toISOString(),
    savedHijriAr: formatCurrentHijriAr(),
  },
  {
    id: 'seed-dua-rabbana',
    category: 'duas',
    categoryLabelAr: 'أدعية قرآنية',
    categoryLabelEn: 'Quranic Duas',
    textAr: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.',
    textEn: 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    sourceAr: 'سورة البقرة (٢٠١)',
    sourceEn: 'Surah Al-Baqarah (2:201)',
    savedAtIso: new Date().toISOString(),
    savedHijriAr: formatCurrentHijriAr(),
  },
  {
    id: 'seed-tasbih-subhan',
    category: 'tasbih',
    categoryLabelAr: 'تسابيح',
    categoryLabelEn: 'Tasbih',
    textAr: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.',
    textEn: 'Glory be to Allah and praise be to Him; Glory be to Allah the Supreme.',
    sourceAr: 'متفق عليه',
    sourceEn: 'Agreed Upon (Bukhari & Muslim)',
    savedAtIso: new Date().toISOString(),
    savedHijriAr: formatCurrentHijriAr(),
  },
  {
    id: 'seed-sleep-bismika',
    category: 'adhkar',
    categoryLabelAr: 'أذكار النوم',
    categoryLabelEn: 'Sleep Adhkar',
    textAr: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.',
    textEn: 'In Your Name, my Lord, I lay my side down, and in Your Name I raise it.',
    sourceAr: 'متفق عليه',
    sourceEn: 'Agreed Upon (Bukhari & Muslim)',
    savedAtIso: new Date().toISOString(),
    savedHijriAr: formatCurrentHijriAr(),
  },
];

export function loadSavedWorshipItems(): SavedWorshipItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SEEDED_ITEMS));
      return DEFAULT_SEEDED_ITEMS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedWorshipItem[]) : DEFAULT_SEEDED_ITEMS;
  } catch {
    return DEFAULT_SEEDED_ITEMS;
  }
}

export function saveWorshipItemsList(items: SavedWorshipItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('zahed:worship-saved-changed'));
    }
  } catch {
    // ignore
  }
}

export function isWorshipItemSaved(id: string): boolean {
  return loadSavedWorshipItems().some((x) => x.id === id);
}

export function toggleSavedWorshipItem(item: Omit<SavedWorshipItem, 'savedAtIso' | 'savedHijriAr'>): boolean {
  const current = loadSavedWorshipItems();
  const exists = current.some((x) => x.id === item.id);
  if (exists) {
    saveWorshipItemsList(current.filter((x) => x.id !== item.id));
    return false;
  }
  const next: SavedWorshipItem = {
    ...item,
    savedAtIso: new Date().toISOString(),
    savedHijriAr: formatCurrentHijriAr(),
  };
  saveWorshipItemsList([next, ...current]);
  return true;
}

export function removeSavedWorshipItem(id: string): SavedWorshipItem[] {
  const next = loadSavedWorshipItems().filter((x) => x.id !== id);
  saveWorshipItemsList(next);
  return next;
}
