/**
 * Al-Zahid Offline Sunnah & Hadith Persistence Service
 * ----------------------------------------------------
 * - 9 Verified Authentic Hadith Collections (CDN jsDelivr CORS-enabled JSON)
 * - Automatic browser Cache Storage persistence (zero external DB needed)
 * - Auto-save last reading position & custom Hadith bookmarks
 * - Strictly renders real scholarly grades returned by the source JSON (never guesses!)
 */

import { COMPLETE_HADITH_BOOK_TITLES_AR } from '../data/hadithCompleteBooksAr';

export type HadithCollectionId =
  | 'nawawi'
  | 'qudsi'
  | 'bukhari'
  | 'muslim'
  | 'abudawud'
  | 'tirmidhi'
  | 'nasai'
  | 'ibnmajah'
  | 'malik';

export interface HadithChapterOption {
  num: number;
  ar: string;
  en: string;
}

export interface HadithCollectionMeta {
  id: HadithCollectionId;
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  defaultGradeAr: string;
  defaultGradeEn: string;
  isSahihayn: boolean;
  hasChapters: boolean;
  curatedChapters?: HadithChapterOption[];
}

export interface HadithGradeItem {
  name: string;
  grade: string;
}

export interface LoadedHadithItem {
  hadithnumber: number;
  arabicnumber?: number | string;
  text: string;
  grades: HadithGradeItem[];
}

export interface HadithLastPosition {
  collectionId: HadithCollectionId;
  chapterNum: number;
  hadithNumber: number;
  collectionTitleAr: string;
  chapterLabelAr: string;
  savedAt: number;
}

export interface HadithBookmark {
  id: string; // `${collectionId}:${chapterNum}:${hadithNumber}`
  collectionId: HadithCollectionId;
  chapterNum: number;
  hadithNumber: number;
  collectionTitleAr: string;
  collectionTitleEn: string;
  chapterLabelAr: string;
  excerpt: string;
  gradeLabelAr: string;
  createdAt: number;
}

export interface HadithOfflineStats {
  cachedKeys: string[]; // e.g. "ara:nawawi:0" or "ara:bukhari:1"
  updatedAt: number;
}

const HADITH_CACHE_NAME = 'zahed-hadith-offline-v1';
const LAST_POS_KEY = 'zahed_hadith_last_pos_v1';
const BOOKMARKS_KEY = 'zahed_hadith_bookmarks_v1';
const STATS_KEY = 'zahed_hadith_offline_stats_v1';

export const HADITH_COLLECTIONS: HadithCollectionMeta[] = [
  {
    id: 'nawawi',
    titleAr: 'الأربعون النووية (٤٢ حديثاً)',
    titleEn: 'Forty Hadith of Imam al-Nawawi',
    authorAr: 'الإمام يحيى بن شرف النووي',
    authorEn: 'Imam al-Nawawi',
    defaultGradeAr: 'مختارات جوامع الكلم المعتمدة',
    defaultGradeEn: 'Authenticated Foundational Selection',
    isSahihayn: false,
    hasChapters: false,
  },
  {
    id: 'qudsi',
    titleAr: 'الأحاديث القدسية الأربعون',
    titleEn: 'Forty Hadith Qudsi',
    authorAr: 'مختارات من الصحيحين والسنن',
    authorEn: 'Selected from Canonical Collections',
    defaultGradeAr: 'مرويات قدسية موثّقة من دواوين السنة',
    defaultGradeEn: 'Verified Qudsi Narrations',
    isSahihayn: false,
    hasChapters: false,
  },
  {
    id: 'bukhari',
    titleAr: 'صحيح الإمام البخاري',
    titleEn: 'Sahih al-Bukhari',
    authorAr: 'الإمام محمد بن إسماعيل البخاري',
    authorEn: 'Imam al-Bukhari',
    defaultGradeAr: 'صحيح — رواه البخاري',
    defaultGradeEn: 'Sahih (Narrated by al-Bukhari)',
    isSahihayn: true,
    hasChapters: true,
    curatedChapters: [
      { num: 1, ar: 'كتاب بدء الوحي', en: 'Revelation' },
      { num: 2, ar: 'كتاب الإيمان', en: 'Belief (Iman)' },
      { num: 3, ar: 'كتاب العلم', en: 'Knowledge' },
      { num: 4, ar: 'كتاب الوضوء', en: 'Ablution (Wudu)' },
      { num: 8, ar: 'كتاب الصلاة', en: 'Prayer (Salat)' },
      { num: 10, ar: 'كتاب الأذان', en: 'Call to Prayer' },
      { num: 11, ar: 'كتاب الجمعة', en: 'Friday Prayer' },
      { num: 24, ar: 'كتاب الزكاة', en: 'Zakah (Charity)' },
      { num: 25, ar: 'كتاب الحج', en: 'Hajj (Pilgrimage)' },
      { num: 30, ar: 'كتاب الصوم', en: 'Fasting' },
      { num: 34, ar: 'كتاب البيوع', en: 'Sales and Trade' },
      { num: 60, ar: 'كتاب أحاديث الأنبياء', en: 'Prophets' },
      { num: 66, ar: 'كتاب فضائل القرآن', en: 'Virtues of the Quran' },
      { num: 78, ar: 'كتاب الأدب', en: 'Good Manners (Adab)' },
      { num: 80, ar: 'كتاب الدعوات', en: 'Invocations (Dua)' },
      { num: 81, ar: 'كتاب الرقاق', en: 'Softening of Hearts' },
      { num: 97, ar: 'كتاب التوحيد', en: 'Oneness of Allah (Tawhid)' },
    ],
  },
  {
    id: 'muslim',
    titleAr: 'صحيح الإمام مسلم',
    titleEn: 'Sahih Muslim',
    authorAr: 'الإمام مسلم بن الحجاج النيسابوري',
    authorEn: 'Imam Muslim',
    defaultGradeAr: 'صحيح — رواه مسلم',
    defaultGradeEn: 'Sahih (Narrated by Muslim)',
    isSahihayn: true,
    hasChapters: true,
    curatedChapters: [
      { num: 1, ar: 'كتاب الإيمان', en: 'The Book of Faith' },
      { num: 2, ar: 'كتاب الطهارة', en: 'Purification' },
      { num: 4, ar: 'كتاب الصلاة', en: 'Prayer' },
      { num: 5, ar: 'كتاب المساجد ومواضع الصلاة', en: 'Mosques & Places of Prayer' },
      { num: 12, ar: 'كتاب الزكاة', en: 'Zakah' },
      { num: 13, ar: 'كتاب الصيام', en: 'Fasting' },
      { num: 15, ar: 'كتاب الحج', en: 'Pilgrimage' },
      { num: 16, ar: 'كتاب النكاح', en: 'Marriage' },
      { num: 21, ar: 'كتاب البيوع', en: 'Transactions' },
      { num: 32, ar: 'كتاب الجهاد والسير', en: 'Expeditions & Conduct' },
      { num: 43, ar: 'كتاب الفضائل', en: 'Virtues' },
      { num: 45, ar: 'كتاب البر والصلة والآداب', en: 'Virtue, Ties & Manners' },
      { num: 47, ar: 'كتاب العلم', en: 'Knowledge' },
      { num: 48, ar: 'كتاب الذكر والدعاء والتوبة', en: 'Remembrance, Dua & Repentance' },
      { num: 53, ar: 'كتاب الجنة وصفة نعيمها', en: 'Paradise & Its Bliss' },
      { num: 55, ar: 'كتاب الزهد والرقائق', en: 'Asceticism & Heart-Softeners' },
    ],
  },
  {
    id: 'abudawud',
    titleAr: 'سنن أبي داود',
    titleEn: 'Sunan Abi Dawud',
    authorAr: 'الإمام سليمان بن الأشعث السجستاني',
    authorEn: 'Imam Abu Dawud',
    defaultGradeAr: 'يُعرض حكم المحققين على كل حديث',
    defaultGradeEn: 'Scholarly grading shown per narration',
    isSahihayn: false,
    hasChapters: true,
    curatedChapters: [
      { num: 1, ar: 'كتاب الطهارة', en: 'Purification' },
      { num: 2, ar: 'كتاب الصلاة', en: 'Prayer' },
      { num: 9, ar: 'كتاب الزكاة', en: 'Zakah' },
      { num: 11, ar: 'كتاب المناسك والحج', en: 'Rites of Hajj' },
      { num: 12, ar: 'كتاب النكاح', en: 'Marriage' },
      { num: 14, ar: 'كتاب الصوم', en: 'Fasting' },
      { num: 23, ar: 'كتاب البيوع', en: 'Commercial Transactions' },
      { num: 26, ar: 'كتاب العلم', en: 'Knowledge' },
      { num: 43, ar: 'كتاب الأدب', en: 'General Behavior (Adab)' },
    ],
  },
  {
    id: 'tirmidhi',
    titleAr: 'جامع الإمام الترمذي',
    titleEn: 'Jami at-Tirmidhi',
    authorAr: 'الإمام محمد بن عيسى الترمذي',
    authorEn: 'Imam at-Tirmidhi',
    defaultGradeAr: 'يُعرض حكم المحققين على كل حديث',
    defaultGradeEn: 'Scholarly grading shown per narration',
    isSahihayn: false,
    hasChapters: true,
    curatedChapters: [
      { num: 1, ar: 'أبواب الطهارة', en: 'Purification' },
      { num: 2, ar: 'أبواب الصلاة', en: 'Salat (Prayer)' },
      { num: 7, ar: 'أبواب الزكاة', en: 'Zakah' },
      { num: 8, ar: 'أبواب الصوم', en: 'Fasting' },
      { num: 27, ar: 'أبواب البر والصلة', en: 'Righteousness & Ties' },
      { num: 36, ar: 'أبواب الزهد', en: 'Zuhd (Asceticism)' },
      { num: 40, ar: 'أبواب الإيمان', en: 'Faith (Iman)' },
      { num: 41, ar: 'أبواب العلم', en: 'Knowledge' },
      { num: 48, ar: 'أبواب الدعوات', en: 'Supplications' },
    ],
  },
  {
    id: 'nasai',
    titleAr: 'سنن الإمام النسائي',
    titleEn: 'Sunan an-Nasa’i',
    authorAr: 'الإمام أحمد بن شعيب النسائي',
    authorEn: 'Imam an-Nasa’i',
    defaultGradeAr: 'يُعرض حكم المحققين على كل حديث',
    defaultGradeEn: 'Scholarly grading shown per narration',
    isSahihayn: false,
    hasChapters: true,
    curatedChapters: [
      { num: 1, ar: 'كتاب الطهارة', en: 'Purification' },
      { num: 5, ar: 'كتاب الصلاة', en: 'Salat' },
      { num: 22, ar: 'كتاب الصيام', en: 'Fasting' },
      { num: 23, ar: 'كتاب الزكاة', en: 'Zakah' },
      { num: 24, ar: 'كتاب مناسك الحج', en: 'Hajj' },
      { num: 47, ar: 'كتاب الإيمان وشرائعه', en: 'Faith & Its Signs' },
      { num: 50, ar: 'كتاب الاستعاذة', en: 'Seeking Refuge' },
    ],
  },
  {
    id: 'ibnmajah',
    titleAr: 'سنن ابن ماجه',
    titleEn: 'Sunan Ibn Majah',
    authorAr: 'الإمام محمد بن يزيد ابن ماجه',
    authorEn: 'Imam Ibn Majah',
    defaultGradeAr: 'يُعرض حكم المحققين على كل حديث',
    defaultGradeEn: 'Scholarly grading shown per narration',
    isSahihayn: false,
    hasChapters: true,
    curatedChapters: [
      { num: 1, ar: 'كتاب الطهارة وسننها', en: 'Purification' },
      { num: 5, ar: 'كتاب إقامة الصلاة والسنة فيها', en: 'Establishing Prayer' },
      { num: 7, ar: 'كتاب الصيام', en: 'Fasting' },
      { num: 8, ar: 'كتاب الزكاة', en: 'Zakah' },
      { num: 33, ar: 'كتاب الأدب', en: 'Etiquette' },
      { num: 34, ar: 'كتاب الدعاء', en: 'Supplication' },
      { num: 37, ar: 'كتاب الزهد', en: 'Zuhd' },
    ],
  },
  {
    id: 'malik',
    titleAr: 'موطأ الإمام مالك',
    titleEn: 'Muwatta Imam Malik',
    authorAr: 'الإمام مالك بن أنس (إمام دار الهجرة)',
    authorEn: 'Imam Malik ibn Anas',
    defaultGradeAr: 'من أقدم دواوين السنة والعمل المدني',
    defaultGradeEn: 'Classical Madinan Hadith Compendium',
    isSahihayn: false,
    hasChapters: true,
    curatedChapters: [
      { num: 1, ar: 'كتاب وقوت الصلاة', en: 'Times of Prayer' },
      { num: 2, ar: 'كتاب الطهارة', en: 'Purity' },
      { num: 3, ar: 'كتاب الصلاة', en: 'Prayer' },
      { num: 15, ar: 'كتاب القرآن', en: 'The Quran' },
      { num: 17, ar: 'كتاب الزكاة', en: 'Zakah' },
      { num: 18, ar: 'كتاب الصيام', en: 'Fasting' },
      { num: 47, ar: 'كتاب حسن الخلق', en: 'Good Character' },
    ],
  },
];

export interface ThematicHadithShortcut {
  id: string;
  labelAr: string;
  labelEn: string;
  collectionId: HadithCollectionId;
  chapterNum: number;
}

export const HADITH_THEMATIC_SHORTCUTS: ThematicHadithShortcut[] = [
  { id: 'jawami', labelAr: 'جوامع الكلم', labelEn: 'Foundational 40', collectionId: 'nawawi', chapterNum: 0 },
  { id: 'iman', labelAr: 'الإيمان والعقيدة', labelEn: 'Faith (Iman)', collectionId: 'bukhari', chapterNum: 2 },
  { id: 'adab', labelAr: 'الأخلاق والأدب', labelEn: 'Good Manners', collectionId: 'bukhari', chapterNum: 78 },
  { id: 'birr', labelAr: 'البر والصلة', labelEn: 'Virtue & Kindness', collectionId: 'muslim', chapterNum: 45 },
  { id: 'dua', labelAr: 'الذكر والدعاء', labelEn: 'Dua & Dhikr', collectionId: 'muslim', chapterNum: 48 },
  { id: 'ilm', labelAr: 'فضل العلم', labelEn: 'Knowledge', collectionId: 'bukhari', chapterNum: 3 },
  { id: 'zuhd', labelAr: 'الزهد والرقائق', labelEn: 'Heart Softeners', collectionId: 'muslim', chapterNum: 55 },
];

export function translateScholarGradeToAr(grade: string, scholarName: string): string {
  const g = grade.trim().toLowerCase();
  let gradeAr = grade.trim();
  if (g === 'sahih' || g === 'sahih - authentic') gradeAr = 'صحيح';
  else if (g === 'hasan sahih' || g === 'sahih hasan') gradeAr = 'حسن صحيح';
  else if (g === 'hasan') gradeAr = 'حسن';
  else if (g === 'hasan lighairihi' || g === 'hasan li-ghairihi') gradeAr = 'حسن لغيره';
  else if (g === 'sahih lighairihi') gradeAr = 'صحيح لغيره';
  else if (g.includes('daif') || g.includes('weak')) gradeAr = 'ضعيف';
  else if (g.includes('maudu') || g.includes('fabricated')) gradeAr = 'موضوع';
  else if (g.includes('isnad sahih')) gradeAr = 'إسناده صحيح';
  else if (g.includes('isnad hasan')) gradeAr = 'إسناده حسن';
  else if (g.includes('isnad daif')) gradeAr = 'إسناده ضعيف';

  const s = scholarName.trim().toLowerCase();
  let scholarAr = scholarName.trim();
  if (s.includes('albani')) scholarAr = 'الألباني';
  else if (s.includes('arnaut')) scholarAr = 'شعيب الأرناؤوط';
  else if (s.includes('zubair')) scholarAr = 'زبير علي زئي';
  else if (s.includes('bashar')) scholarAr = 'بشار عواد';
  else if (s.includes('darussalam')) scholarAr = 'دار السلام';

  return scholarAr ? `${gradeAr} (${scholarAr})` : gradeAr;
}

export function getDisplayGrade(
  item: LoadedHadithItem,
  collection: HadithCollectionMeta,
  isAr: boolean
): { label: string; tone: 'sahih' | 'hasan' | 'daif' | 'neutral' } {
  if (collection.isSahihayn) {
    return {
      label: isAr ? collection.defaultGradeAr : collection.defaultGradeEn,
      tone: 'sahih',
    };
  }
  if (item.grades && item.grades.length > 0) {
    const primary = item.grades[0];
    const lower = primary.grade.toLowerCase();
    const tone: 'sahih' | 'hasan' | 'daif' | 'neutral' = lower.includes('daif') || lower.includes('weak') || lower.includes('maudu')
      ? 'daif'
      : lower.includes('sahih')
        ? 'sahih'
        : lower.includes('hasan')
          ? 'hasan'
          : 'neutral';
    return {
      label: isAr
        ? translateScholarGradeToAr(primary.grade, primary.name)
        : `${primary.grade} (${primary.name})`,
      tone,
    };
  }
  return {
    label: isAr ? collection.defaultGradeAr : collection.defaultGradeEn,
    tone: collection.id === 'nawawi' || collection.id === 'qudsi' ? 'sahih' : 'neutral',
  };
}

function makeCacheKey(editionPrefix: 'ara' | 'eng', collectionId: HadithCollectionId, chapterNum: number): string {
  return `${editionPrefix}:${collectionId}:${chapterNum}`;
}

export function buildHadithApiUrl(
  editionPrefix: 'ara' | 'eng',
  collection: HadithCollectionMeta,
  chapterNum: number
): string {
  const base = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${editionPrefix}-${collection.id}`;
  return collection.hasChapters ? `${base}/sections/${chapterNum}.min.json` : `${base}.min.json`;
}

export function loadHadithOfflineStats(): HadithOfflineStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return { cachedKeys: [], updatedAt: 0 };
    const parsed = JSON.parse(raw) as HadithOfflineStats;
    if (Array.isArray(parsed.cachedKeys)) return parsed;
  } catch {
    // ignore
  }
  return { cachedKeys: [], updatedAt: 0 };
}

function recordCachedKey(cacheKey: string): HadithOfflineStats {
  const current = loadHadithOfflineStats();
  const nextKeys = current.cachedKeys.includes(cacheKey)
    ? current.cachedKeys
    : [...current.cachedKeys, cacheKey];
  const updated: HadithOfflineStats = { cachedKeys: nextKeys, updatedAt: Date.now() };
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function isHadithSectionCached(
  editionPrefix: 'ara' | 'eng',
  collectionId: HadithCollectionId,
  chapterNum: number
): boolean {
  const key = makeCacheKey(editionPrefix, collectionId, chapterNum);
  return loadHadithOfflineStats().cachedKeys.includes(key);
}

/**
 * Cache-first + background-safe Hadith section loader.
 * Every opened chapter is automatically saved into Cache Storage for instant offline reading!
 */
export async function fetchHadithSectionCached(
  editionPrefix: 'ara' | 'eng',
  collection: HadithCollectionMeta,
  chapterNum: number
): Promise<{ items: LoadedHadithItem[]; fromCache: boolean; stats: HadithOfflineStats }> {
  const effectiveChapter = collection.hasChapters ? chapterNum : 0;
  const url = buildHadithApiUrl(editionPrefix, collection, effectiveChapter || 1);
  const cacheKey = makeCacheKey(editionPrefix, collection.id, effectiveChapter);

  const parseJson = (json: unknown): LoadedHadithItem[] => {
    const obj = json as { hadiths?: Array<{ hadithnumber?: number; arabicnumber?: number | string; text?: string; grades?: HadithGradeItem[] }> };
    const list = Array.isArray(obj?.hadiths) ? obj.hadiths : [];
    return list
      .filter((h) => typeof h.text === 'string' && h.text.trim().length > 4)
      .map((h, idx) => ({
        hadithnumber: Number(h.hadithnumber || idx + 1),
        arabicnumber: h.arabicnumber,
        text: (h.text || '').trim(),
        grades: Array.isArray(h.grades)
          ? h.grades.filter((g) => g && typeof g.grade === 'string' && g.grade.trim().length > 0)
          : [],
      }));
  };

  // 1. Check Cache Storage first for instant zero-latency offline reading
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(HADITH_CACHE_NAME);
      const cachedResp = await cache.match(url);
      if (cachedResp && cachedResp.ok) {
        const json = await cachedResp.json();
        const stats = recordCachedKey(cacheKey);
        return { items: parseJson(json), fromCache: true, stats };
      }
    } catch {
      // fall through to network
    }
  }

  // 2. Fetch live from verified jsDelivr CDN and persist to Cache Storage
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const cloneForCache = res.clone();
  const json = await res.json();

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(HADITH_CACHE_NAME);
      await cache.put(url, cloneForCache);
    } catch {
      // storage quota graceful ignore
    }
  }

  const stats = recordCachedKey(cacheKey);
  return { items: parseJson(json), fromCache: false, stats };
}

/**
 * Fetches all verified section numbers/names from info.json (cached offline)
 * and merges them with our curated Arabic chapter labels.
 */
export async function fetchCollectionChaptersCached(
  collection: HadithCollectionMeta
): Promise<HadithChapterOption[]> {
  if (!collection.hasChapters) return [];
  const curated = collection.curatedChapters || [];
  const curatedMap = new Map<number, HadithChapterOption>();
  curated.forEach((c) => curatedMap.set(c.num, c));

  const infoUrl = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/info.json';
  try {
    let json: Record<string, { metadata?: { sections?: Record<string, string> } }> | null = null;
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(HADITH_CACHE_NAME);
      const cached = await cache.match(infoUrl);
      if (cached && cached.ok) {
        json = await cached.json();
      }
    }
    if (!json) {
      const resp = await fetch(infoUrl);
      if (resp.ok) {
        const clone = resp.clone();
        json = await resp.json();
        if (typeof caches !== 'undefined') {
          const cache = await caches.open(HADITH_CACHE_NAME);
          cache.put(infoUrl, clone).catch(() => {});
        }
      }
    }

    const sections = json?.[collection.id]?.metadata?.sections;
    const fullArTitles = COMPLETE_HADITH_BOOK_TITLES_AR[collection.id];
    if (sections && typeof sections === 'object') {
      const merged: HadithChapterOption[] = [];
      Object.entries(sections).forEach(([k, labelEn]) => {
        const num = Number(k);
        if (!Number.isFinite(num) || num <= 0 || !labelEn || !labelEn.trim()) return;
        const foundCurated = curatedMap.get(num);
        const arTitle = fullArTitles?.[num] || foundCurated?.ar || `الكتاب ${num} — ${labelEn.trim()}`;
        merged.push({
          num,
          ar: arTitle,
          en: foundCurated?.en || labelEn.trim(),
        });
      });
      if (merged.length > 0) {
        return merged.sort((a, b) => a.num - b.num);
      }
    }
  } catch {
    // offline fallback to complete Arabic titles or curated chapters
  }

  const fullArTitles = COMPLETE_HADITH_BOOK_TITLES_AR[collection.id];
  if (fullArTitles) {
    return Object.entries(fullArTitles)
      .map(([k, ar]) => ({
        num: Number(k),
        ar,
        en: curatedMap.get(Number(k))?.en || `Book ${k}`,
      }))
      .sort((a, b) => a.num - b.num);
  }

  return curated;
}

export function loadHadithLastPosition(): HadithLastPosition | null {
  try {
    const raw = localStorage.getItem(LAST_POS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as HadithLastPosition;
    if (parsed && parsed.collectionId && Number.isFinite(parsed.hadithNumber)) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveHadithLastPosition(pos: HadithLastPosition): void {
  try {
    localStorage.setItem(LAST_POS_KEY, JSON.stringify(pos));
  } catch {
    // ignore
  }
}

export function loadHadithBookmarks(): HadithBookmark[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleHadithBookmark(bm: Omit<HadithBookmark, 'id' | 'createdAt'>): HadithBookmark[] {
  const id = `${bm.collectionId}:${bm.chapterNum}:${bm.hadithNumber}`;
  const current = loadHadithBookmarks();
  const exists = current.some((x) => x.id === id);
  const next = exists
    ? current.filter((x) => x.id !== id)
    : [{ ...bm, id, createdAt: Date.now() }, ...current].slice(0, 80);
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}
