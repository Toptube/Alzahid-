/**
 * Rafiqi Unified 9-Language Audio, Mubtahilin, Tawashih, Rare Concerts &
 * Quran Reciters Brain
 * ----------------------------------------------------------------------------
 * Feeds EVERY Mubtahil (34 masters), EVERY Ibtihal/Tawshih title (145+ tracks),
 * EVERY Rare Concert master, and EVERY Quran Mushaf reciter directly into Rafiqi
 * across all 9 supported languages (ar, en, es, fr, nl, de, tr, id, it).
 */

import {
  IBTIHALAT_TRACKS,
  MUNSHID_PROFILES,
  type MunshidProfile,
} from '../data/ibtihalatArchive';
import {
  RARE_CONCERT_TRACKS,
  RARE_MASTER_FILTERS,
} from '../data/rareConcertsArchive';
import type { AppLocale } from '../i18n/languages';
import type { Language } from '../types/zahed';
import { matchesArabicNameSmart, normalizeArabicText } from './arabicSearch';
import { OFFLINE_RECITERS } from './quranOfflineService';
import type { ChatbotEngineReply, ChatbotFindingItem } from './zahedChatbotEngine';

interface AudioCopy9 {
  ibtihalSection: string;
  rareSection: string;
  reciterSection: string;
  masterIntro: (name: string, count: number) => string;
  trackIntro: string;
  rareIntro: (name: string) => string;
  reciterIntro: (name: string) => string;
  directoryIntro: string;
  openToListen: string;
}

const AUDIO_COPY_9: Record<AppLocale, AudioCopy9> = {
  ar: {
    ibtihalSection: 'التلاوات النادرة والابتهالات والتواشيح',
    rareSection: 'التلاوات النادرة (مجوّد ومرتّل)',
    reciterSection: 'القرآن الكريم · المصحف الصوتي',
    masterIntro: (name, count) =>
      count > 0
        ? `إليك الأرشيف الكامل للابتهالات والتواشيح الموثّقة بصوت ${name} (مع عشرات التسجيلات الإذاعية والترجمة الفورية بـ ٩ لغات):`
        : `إليك الأرشيف الكامل الموثّق للابتهالات والتواشيح بصوت ${name} للاستماع المباشر والترجمة بـ ٩ لغات:`,
    trackIntro:
      'إليك الابتهالات والتواشيح المطابقة لبحثك من مكتبة الزاهد الصوتية الموثّقة (مع إمكانية الاستماع والترجمة الفورية):',
    rareIntro: (name) =>
      `إليك أرشيف التلاوات النادرة والحفلات الخارجية الموثّقة بصوت ${name} في مكتبة التلاوات النادرة:`,
    reciterIntro: (name) =>
      `تلاوات ${name} متاحة كاملة في قسم القرآن الكريم (المصحف المرتّل والمجوّد مع التحميل أوفلاين):`,
    directoryIntro:
      'تضم مكتبة «التلاوات النادرة والابتهالات» ٤٣ علَماً من كبار مبتهلي ومنشدي مصر والشام (قدامى ومعاصرين)، إلى جانب ٢٠ علَماً من أعلام التلاوة النادرة وأكثر من ٢٤٠ قارئاً للقرآن الكريم:',
    openToListen: 'افتح الأرشيف الكامل للاستماع المباشر',
  },
  en: {
    ibtihalSection: 'Rare Recitations & Ibtihalat',
    rareSection: 'Rare Recitations (Mujawwad & Murattal)',
    reciterSection: 'Holy Quran · Audio Mushaf',
    masterIntro: (name, _count) =>
      `Here is the full verified Ibtihalat & Tawashih archive by ${name} (with dozens of authentic recordings, live translation & voice narration):`,
    trackIntro:
      'Here are the matching Ibtihalat & Tawashih recordings from Al-Zahid’s verified archive (with live 9-language translation):',
    rareIntro: (name) =>
      `Here is the full Golden-Age rare live recitations archive by ${name}:`,
    reciterIntro: (name) =>
      `Complete Quran recitations by ${name} are available in the Holy Quran section (with offline download & Tafsir):`,
    directoryIntro:
      'Al-Zahid’s Rare Recitations & Ibtihalat library features 43 master Mubtahilin & Munshidin from Egypt and the Levant alongside 20 Golden-Age rare recitation masters and 240+ Quran reciters:',
    openToListen: 'Open full archive to listen',
  },
  es: {
    ibtihalSection: 'Recitaciones Raras e Ibtihalat',
    rareSection: 'Recitaciones Raras (Mujawwad y Murattal)',
    reciterSection: 'El Sagrado Corán · Audio',
    masterIntro: (name, _count) =>
      `Aquí tienes el archivo completo de Ibtihalat y Tawashih de ${name} (con traducción automática y narración en español):`,
    trackIntro:
      'Aquí tienes los Ibtihalat y Tawashih coincidentes del archivo verificado de Al-Zahid:',
    rareIntro: (name) =>
      `Aquí tienes el archivo completo de recitaciones raras en vivo de ${name}:`,
    reciterIntro: (name) =>
      `Las recitaciones completas del Corán de ${name} están disponibles en la sección del Sagrado Corán:`,
    directoryIntro:
      'La biblioteca de Al-Zahid reúne 43 grandes maestros de Ibtihalat y Tawashih, 20 maestros de recitaciones raras y más de 240 recitadores del Corán:',
    openToListen: 'Abrir archivo completo',
  },
  fr: {
    ibtihalSection: 'Récitations Rares & Ibtihalat',
    rareSection: 'Récitations Rares (Mujawwad & Murattal)',
    reciterSection: 'Le Saint Coran · Audio',
    masterIntro: (name, _count) =>
      `Voici les archives complètes d’Ibtihalat et Tawashih de ${name} (avec traduction écrite et vocale en français) :`,
    trackIntro:
      'Voici les Ibtihalat et Tawashih correspondant à votre recherche dans les archives d’Al-Zahid :',
    rareIntro: (name) =>
      `Voici les archives complètes des récitations rares en concert de ${name} :`,
    reciterIntro: (name) =>
      `Les récitations complètes du Coran par ${name} sont disponibles dans la section Le Saint Coran :`,
    directoryIntro:
      'La bibliothèque audio d’Al-Zahid réunit 43 grands maîtres d’Ibtihalat et Tawashih, 20 maîtres des récitations rares et plus de 240 récitateurs du Coran :',
    openToListen: 'Ouvrir les archives complètes',
  },
  nl: {
    ibtihalSection: 'Zeldzame Recitaties & Ibtihalat',
    rareSection: 'Zeldzame Recitaties',
    reciterSection: 'De Edele Koran · Audio',
    masterIntro: (name, _count) =>
      `Hier is het volledige Ibtihalat-archief van ${name} (met Nederlandse vertaling en spraak):`,
    trackIntro: 'Hier zijn de bijpassende Ibtihalat en Tawashih uit het archief van Al-Zahid:',
    rareIntro: (name) => `Hier zijn de zeldzame live-recitaties van ${name}:`,
    reciterIntro: (name) =>
      `De volledige Koranrecitaties van ${name} zijn beschikbaar in de sectie De Edele Koran:`,
    directoryIntro:
      'De audiobibliotheek van Al-Zahid bevat 43 grote Mubtahilin, 20 meesters van zeldzame recitaties en meer dan 240 Koranreciteurs:',
    openToListen: 'Open volledig archief',
  },
  de: {
    ibtihalSection: 'Seltene Rezitationen & Ibtihalat',
    rareSection: 'Seltene Rezitationen',
    reciterSection: 'Der Edle Koran · Audio',
    masterIntro: (name, _count) =>
      `Hier ist das vollständige Ibtihalat-Archiv von ${name} (mit deutscher Text- und Sprachübersetzung):`,
    trackIntro: 'Hier sind die passenden Ibtihalat und Tawashih aus dem Al-Zahid-Archiv:',
    rareIntro: (name) => `Hier sind die seltenen Live-Rezitationen von ${name}:`,
    reciterIntro: (name) =>
      `Die vollständigen Koranrezitationen von ${name} finden Sie im Bereich Der Edle Koran:`,
    directoryIntro:
      'Die Al-Zahid-Audiothek vereint 43 große Mubtahilin-Meister, 20 Meister seltener Aufnahmen und über 240 Koranrezitatoren:',
    openToListen: 'Vollständiges Archiv öffnen',
  },
  tr: {
    ibtihalSection: 'Nadir Tilavetler ve İbtihal',
    rareSection: 'Nadir Tilavetler (Mücevved & Mürattel)',
    reciterSection: 'Kur’an-ı Kerim · Sesli Mushaf',
    masterIntro: (name, _count) =>
      `${name} için tam doğrulanmış İbtihal ve Tevşih arşivi (Türkçe yazılı ve sesli çeviri ile):`,
    trackIntro: 'Al-Zahid arşivinde aramanızla eşleşen İbtihal ve Tevşih kayıtları:',
    rareIntro: (name) => `${name} için altın çağ nadir canlı tilavet arşivi:`,
    reciterIntro: (name) =>
      `${name} tarafından okunan tam Kur’an tilavetleri Kur’an-ı Kerim bölümünde mevcuttur:`,
    directoryIntro:
      'Al-Zahid ses arşivi; Mısır ve Şam’dan 43 büyük İbtihal üstadını, 20 nadir tilavet üstadını ve 240’tan fazla Kur’an karisini bir araya getirir:',
    openToListen: 'Tam arşivi aç',
  },
  id: {
    ibtihalSection: 'Tilawah Langka & Ibtihal',
    rareSection: 'Tilawah Langka (Mujawwad & Murattal)',
    reciterSection: 'Al-Qur’an Mulia · Audio',
    masterIntro: (name, _count) =>
      `Berikut arsip lengkap Ibtihal & Tawasyih terverifikasi dari ${name} (dengan terjemahan dan suara Bahasa Indonesia):`,
    trackIntro: 'Berikut rekaman Ibtihal & Tawasyih yang cocok dari arsip terverifikasi Al-Zahid:',
    rareIntro: (name) => `Berikut arsip lengkap tilawah langka era emas dari ${name}:`,
    reciterIntro: (name) =>
      `Tilawah Al-Qur’an lengkap dari ${name} tersedia di bagian Al-Qur’an Mulia:`,
    directoryIntro:
      'Perpustakaan audio Al-Zahid menghadirkan 43 maestro Ibtihal & Tawasyih, 20 maestro tilawah langka, serta lebih dari 240 qari Al-Qur’an:',
    openToListen: 'Buka arsip lengkap',
  },
  it: {
    ibtihalSection: 'Recitazioni Rare e Ibtihalat',
    rareSection: 'Recitazioni Rare (Mujawwad e Murattal)',
    reciterSection: 'Il Nobile Corano · Audio',
    masterIntro: (name, _count) =>
      `Ecco l’archivio completo di Ibtihalat e Tawashih di ${name} (con traduzione scritta e vocale in italiano):`,
    trackIntro: 'Ecco gli Ibtihalat e Tawashih corrispondenti dall’archivio verificato di Al-Zahid:',
    rareIntro: (name) => `Ecco l’archivio completo delle rare recitazioni dal vivo di ${name}:`,
    reciterIntro: (name) =>
      `Le recitazioni complete del Corano di ${name} sono disponibili nella sezione Il Nobile Corano:`,
    directoryIntro:
      'La biblioteca audio di Al-Zahid riunisce 43 grandi maestri di Ibtihalat e Tawashih, 20 maestri di recitazioni rare e oltre 240 recitatori del Corano:',
    openToListen: 'Apri archivio completo',
  },
};

const EXTRA_FAMOUS_RECITERS: Array<{ id: string; ar: string; en: string; aliases: string[] }> = [
  {
    id: 'minshawi',
    ar: 'الشيخ محمد صديق المنشاوي',
    en: 'Sheikh Muhammad Siddiq Al-Minshawi',
    aliases: ['المنشاوي', 'محمد صديق المنشاوي', 'minshawi', 'menshawi'],
  },
  {
    id: 'mustafa-ismail',
    ar: 'الشيخ مصطفى إسماعيل',
    en: 'Sheikh Mustafa Ismail',
    aliases: ['مصطفى اسماعيل', 'مصطفى إسماعيل', 'mustafa ismail', 'mostafa ismail'],
  },
  {
    id: 'banna',
    ar: 'الشيخ محمود علي البنا',
    en: 'Sheikh Mahmoud Ali Al-Banna',
    aliases: ['البنا', 'محمود علي البنا', 'al-banna', 'banna'],
  },
  {
    id: 'rifaat',
    ar: 'الشيخ محمد رفعت',
    en: 'Sheikh Muhammad Rifaat',
    aliases: ['محمد رفعت', 'رفعت', 'rifaat', 'refaat'],
  },
  {
    id: 'tablawi',
    ar: 'الشيخ محمد محمود الطبلاوي',
    en: 'Sheikh Muhammad Mahmoud Al-Tablawi',
    aliases: ['الطبلاوي', 'طبلاوي', 'tablawi', 'tablawy'],
  },
  {
    id: 'dosari',
    ar: 'الشيخ ياسر الدوسري',
    en: 'Sheikh Yasser Al-Dosari',
    aliases: ['الدوسري', 'ياسر الدوسري', 'yasser al-dosari', 'dosari'],
  },
  {
    id: 'qatami',
    ar: 'الشيخ ناصر القطامي',
    en: 'Sheikh Nasser Al-Qatami',
    aliases: ['القطامي', 'ناصر القطامي', 'qatami'],
  },
  {
    id: 'ghamdi',
    ar: 'الشيخ سعد الغامدي',
    en: 'Sheikh Saad Al-Ghamdi',
    aliases: ['الغامدي', 'سعد الغامدي', 'ghamdi'],
  },
  {
    id: 'fares-abbad',
    ar: 'الشيخ فارس عباد',
    en: 'Sheikh Fares Abbad',
    aliases: ['فارس عباد', 'fares abbad'],
  },
  {
    id: 'idris-abkar',
    ar: 'الشيخ إدريس أبكر',
    en: 'Sheikh Idris Abkar',
    aliases: ['ادريس ابكر', 'إدريس أبكر', 'idris abkar'],
  },
];

const DIRECTORY_TRIGGERS = [
  'المبتهلين',
  'مبتهلين',
  'اسماء المبتهلين',
  'اسامي المبتهلين',
  'التواشيح',
  'ابتهالات',
  'الابتهالات',
  'التلاوات النادرة',
  'تلاوات نادرة',
  'قراء القران',
  'اسماء القراء',
  'mubtahilin',
  'ibtihalat',
  'tawashih',
  'rare recitations',
  'quran reciters',
  'recitaciones raras',
  'récitations rares',
  'nadir tilavet',
  'tilawah langka',
];

function cleanQuery(q: string): string {
  return normalizeArabicText(q).toLowerCase().trim();
}

function aliasMatches(normQuery: string, rawLower: string, alias: string): boolean {
  const normAlias = cleanQuery(alias);
  if (normAlias.length < 3) return false;
  return normQuery.includes(normAlias) || rawLower.includes(alias.toLowerCase());
}

/**
 * Matches ANY Mubtahil (34 masters), Ibtihal/Tawshih title (145+ tracks),
 * Rare Concert Master, or Quran Reciter across all 9 languages.
 */
export function queryRafiqiAudioDirectory(
  userMessage: string,
  replyLang: Language,
  replyLocale: AppLocale
): ChatbotEngineReply | null {
  const isAr = replyLocale === 'ar';
  const copy = AUDIO_COPY_9[replyLocale] || AUDIO_COPY_9.en;
  const normQ = cleanQuery(userMessage);
  const rawLower = userMessage.toLowerCase().trim();
  if (normQ.length < 3) return null;

  // 1. Direct match on any of the 34 Mubtahilin & Tawashih Masters
  let matchedMaster: MunshidProfile | null = null;
  let bestAliasLen = 0;
  for (const profile of MUNSHID_PROFILES) {
    const candidates = [profile.ar, profile.en, ...profile.aliases];
    for (const alias of candidates) {
      if (aliasMatches(normQ, rawLower, alias) && alias.length > bestAliasLen) {
        matchedMaster = profile;
        bestAliasLen = alias.length;
      }
    }
  }

  if (matchedMaster) {
    const masterTracks = IBTIHALAT_TRACKS.filter((t) => t.munshidId === matchedMaster!.id);
    const displayName = isAr ? matchedMaster.ar : matchedMaster.en;
    const findings: ChatbotFindingItem[] = [
      {
        id: `audio:munshid:${matchedMaster.id}`,
        kind: 'encyclopedia',
        sectionLabel: copy.ibtihalSection,
        reference: displayName,
        snippet: `${isAr ? matchedMaster.epithetAr : matchedMaster.epithetEn} — ${copy.openToListen}`,
        route: {
          view: 'encyclopedia',
          slug: 'audio',
          branchId: `munshid:${matchedMaster.id}`,
        },
      },
      ...masterTracks.slice(0, 3).map((t) => ({
        id: `audio:track:${t.id}`,
        kind: 'entry' as const,
        sectionLabel: `${displayName} · ${t.duration}`,
        reference: isAr ? t.titleAr : t.titleEn,
        snippet: t.excerptAr,
        route: {
          view: 'encyclopedia' as const,
          slug: 'audio',
          branchId: `munshid:${matchedMaster!.id}`,
        },
      })),
    ];

    return {
      replyLang,
      replyLocale,
      text: copy.masterIntro(displayName, masterTracks.length),
      findings,
      sources: [],
      isUnanswered: false,
      expandedTerms: [matchedMaster.ar, matchedMaster.en],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 2. Direct match on specific Ibtihal / Tawshih track title (e.g., "مولاي إني ببابك", "جل المنادي", "قمر سيدنا النبي")
  const matchedTracks = IBTIHALAT_TRACKS.filter((t) => {
    const normTitle = cleanQuery(t.titleAr);
    const shortTitle = normTitle.split(/[—(-]/)[0].trim();
    if (shortTitle.length >= 6 && normQ.includes(shortTitle)) return true;
    if (t.titleEn.length >= 8 && rawLower.includes(t.titleEn.toLowerCase())) return true;
    return false;
  });

  if (matchedTracks.length > 0) {
    const findings: ChatbotFindingItem[] = matchedTracks.slice(0, 4).map((t) => ({
      id: `audio:track:${t.id}`,
      kind: 'entry',
      sectionLabel: `${copy.ibtihalSection} · ${isAr ? t.munshidAr : t.munshidEn}`,
      reference: `${isAr ? t.titleAr : t.titleEn} (${t.duration})`,
      snippet: t.excerptAr,
      route: {
        view: 'encyclopedia',
        slug: 'audio',
        branchId: `munshid:${t.munshidId}`,
      },
    }));

    return {
      replyLang,
      replyLocale,
      text: copy.trackIntro,
      findings,
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  // 3. Direct match on any Rare Concert Master (عبد الباسط، رفعت، مصطفى إسماعيل، المنشاوي، البنا، شعيشع، نعينع، الشحات، الليثي)
  const rareTriggers = ['حفلة', 'حفلات', 'نادر', 'نادرة', 'نوادر', 'اسطوانة', 'rare', 'concert', 'live'];
  const asksRare = rareTriggers.some((w) => normQ.includes(cleanQuery(w)) || rawLower.includes(w));

  for (const rm of RARE_MASTER_FILTERS) {
    if (rm.id === 'all') continue;
    const cleanAr = rm.ar.replace(/\(.*?\)/g, '').replace(/الشيخ\s+/g, '').trim();
    const cleanEn = rm.en.replace(/\(.*?\)/g, '').replace(/Sheikh\s+/i, '').trim();
    if (aliasMatches(normQ, rawLower, cleanAr) || aliasMatches(normQ, rawLower, cleanEn)) {
      const tracks = RARE_CONCERT_TRACKS.filter((t) => t.masterId === rm.id);
      const displayName = isAr ? rm.ar : rm.en;
      const findings: ChatbotFindingItem[] = [
        {
          id: `audio:rare-master:${rm.id}`,
          kind: 'encyclopedia',
          sectionLabel: copy.rareSection,
          reference: displayName,
          snippet: copy.openToListen,
          route: { view: 'encyclopedia', slug: 'audio', branchId: `rare:${rm.id}` },
        },
        ...tracks.slice(0, 2).map((t) => ({
          id: `audio:rare-track:${t.id}`,
          kind: 'entry' as const,
          sectionLabel: `${isAr ? t.eraVenueAr : t.eraVenueEn} · ${t.duration}`,
          reference: isAr ? t.titleAr : t.titleEn,
          snippet: t.highlightAr,
          route: { view: 'encyclopedia' as const, slug: 'audio', branchId: `rare:${rm.id}` },
        })),
        {
          id: `quran:mushaf:${rm.id}`,
          kind: 'encyclopedia',
          sectionLabel: copy.reciterSection,
          reference: isAr ? `المصحف الكامل بصوت ${cleanAr}` : `Complete Mushaf — ${cleanEn}`,
          snippet: copy.openToListen,
          route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
        },
      ];

      return {
        replyLang,
        replyLocale,
        text: asksRare ? copy.rareIntro(displayName) : copy.reciterIntro(displayName),
        findings,
        sources: [],
        isUnanswered: false,
        expandedTerms: [rm.ar, rm.en],
        fatwaDisclaimer: false,
        distressSupportNote: false,
      };
    }
  }

  // 4. Direct match on any Quran Mushaf Reciter (OFFLINE_RECITERS + EXTRA_FAMOUS_RECITERS)
  for (const rec of OFFLINE_RECITERS) {
    const cleanAr = rec.nameAr.replace(/\(.*?\)/g, '').replace(/الشيخ\s+/g, '').trim();
    const cleanEn = rec.nameEn.replace(/\(.*?\)/g, '').replace(/Sheikh\s+/i, '').trim();
    if (aliasMatches(normQ, rawLower, cleanAr) || aliasMatches(normQ, rawLower, cleanEn)) {
      const displayName = isAr ? rec.nameAr : rec.nameEn;
      return {
        replyLang,
        replyLocale,
        text: copy.reciterIntro(displayName),
        findings: [
          {
            id: `quran:reciter:${rec.id}`,
            kind: 'encyclopedia',
            sectionLabel: copy.reciterSection,
            reference: displayName,
            snippet: copy.openToListen,
            route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
          },
        ],
        sources: [],
        isUnanswered: false,
        expandedTerms: [rec.nameAr, rec.nameEn],
        fatwaDisclaimer: false,
        distressSupportNote: false,
      };
    }
  }

  for (const rec of EXTRA_FAMOUS_RECITERS) {
    if (rec.aliases.some((a) => aliasMatches(normQ, rawLower, a))) {
      const displayName = isAr ? rec.ar : rec.en;
      return {
        replyLang,
        replyLocale,
        text: copy.reciterIntro(displayName),
        findings: [
          {
            id: `quran:reciter-extra:${rec.id}`,
            kind: 'encyclopedia',
            sectionLabel: copy.reciterSection,
            reference: displayName,
            snippet: copy.openToListen,
            route: { view: 'encyclopedia', slug: 'quran', branchId: 'mushaf' },
          },
        ],
        sources: [],
        isUnanswered: false,
        expandedTerms: [rec.ar, rec.en],
        fatwaDisclaimer: false,
        distressSupportNote: false,
      };
    }
  }

  // 5. General inquiry about the Mubtahilin / Ibtihalat / Rare Recitations directory
  if (
    DIRECTORY_TRIGGERS.some((t) => normQ.includes(cleanQuery(t)) || rawLower.includes(t)) &&
    (userMessage.length <= 75 || matchesArabicNameSmart(userMessage, 'ابتهالات تواشيح مبتهلين تلاوات نادرة'))
  ) {
    const featured = MUNSHID_PROFILES.slice(0, 4);
    return {
      replyLang,
      replyLocale,
      text: copy.directoryIntro,
      findings: [
        {
          id: 'audio:directory:ibtihalat',
          kind: 'encyclopedia',
          sectionLabel: copy.ibtihalSection,
          reference: isAr
            ? `مكتبة المبتهلين والتواشيح (${MUNSHID_PROFILES.length} علَماً — أرشيف كامل لكل شيخ)`
            : `Mubtahilin & Tawashih Library (${MUNSHID_PROFILES.length} Masters — Full Archive)`,
          snippet: featured.map((m) => (isAr ? m.ar : m.en)).join(' · '),
          route: { view: 'encyclopedia', slug: 'audio', branchId: 'ibtihalat' },
        },
        {
          id: 'audio:directory:rare',
          kind: 'encyclopedia',
          sectionLabel: copy.rareSection,
          reference: isAr
            ? `التلاوات النادرة (${RARE_MASTER_FILTERS.length - 1} علَماً — حفلات وتسجيلات الزمن الجميل)`
            : `Rare Recitations (${RARE_MASTER_FILTERS.length - 1} Masters — Golden-Age Live Concerts)`,
          snippet: RARE_MASTER_FILTERS.slice(1, 6)
            .map((m) => (isAr ? m.ar : m.en))
            .join(' · '),
          route: { view: 'encyclopedia', slug: 'audio', branchId: 'audio-recitations' },
        },
      ],
      sources: [],
      isUnanswered: false,
      expandedTerms: [],
      fatwaDisclaimer: false,
      distressSupportNote: false,
    };
  }

  return null;
}
