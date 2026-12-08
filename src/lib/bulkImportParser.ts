import * as XLSX from 'xlsx';
import { ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import {
  getSurahMeta,
  validateQuranDatasetEntries,
} from '../data/quranSurahRegistry';
import type {
  BulkImportDraftEntry,
  BulkImportRowResult,
  ContentStatus,
  HadithGrade,
  KnowledgeLayerId,
  QuranDatasetValidationReport,
  QuranRevelationType,
  RightsStatus,
} from '../types/zahed';

export interface ParsedImportBundle {
  fileName: string;
  fileFormat: 'csv' | 'json' | 'excel' | 'txt';
  rows: BulkImportRowResult[];
  validEntries: BulkImportDraftEntry[];
  errorCount: number;
  warningCount: number;
  quranReport: QuranDatasetValidationReport;
}

export interface BulkImportDefaults {
  defaultEncyclopediaId: string;
  defaultBranchId?: string;
  defaultSourceName?: string;
  defaultSourceAuthor?: string;
  defaultSourceEdition?: string;
  defaultRightsStatus: RightsStatus;
  defaultStatus: 'draft' | 'in_review';
}

const VALID_KNOWLEDGE_LAYERS: KnowledgeLayerId[] = [
  'scripture',
  'tafsir_commentary',
  'fiqh_opinion',
  'editorial_summary',
  'human_sciences',
];

const VALID_RIGHTS: RightsStatus[] = [
  'owned',
  'licensed',
  'public_domain',
  'needs_permission',
];

const VALID_HADITH_GRADES: HadithGrade[] = [
  'sahih',
  'hasan',
  'daif',
  'mawdu',
  'unverified',
];

function inferDefaultKnowledgeLayer(encyclopediaId: string): KnowledgeLayerId {
  if (encyclopediaId === 'quran' || encyclopediaId === 'hadith' || encyclopediaId === 'adhkar') {
    return 'scripture';
  }
  if (encyclopediaId === 'tafsir' || encyclopediaId === 'library' || encyclopediaId === 'seerah') {
    return 'tafsir_commentary';
  }
  if (encyclopediaId === 'fiqh') return 'fiqh_opinion';
  if (
    ['family', 'woman', 'youth', 'buds', 'growth', 'psychology', 'science', 'culture'].includes(
      encyclopediaId
    )
  ) {
    return 'human_sciences';
  }
  return 'editorial_summary';
}

function pickField(raw: Record<string, unknown>, keys: string[]): string {
  const lowerMap = new Map<string, unknown>();
  for (const [k, v] of Object.entries(raw)) {
    lowerMap.set(k.trim().toLowerCase(), v);
  }
  for (const key of keys) {
    const val = lowerMap.get(key.toLowerCase());
    if (val !== undefined && val !== null && String(val).trim() !== '') {
      return String(val).trim();
    }
  }
  return '';
}

function parseOptionalInt(val: string): number | undefined {
  if (!val) return undefined;
  const cleaned = val
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[^\d]/g, '');
  if (!cleaned) return undefined;
  const n = Number.parseInt(cleaned, 10);
  return Number.isFinite(n) ? n : undefined;
}

function parseRightsStatus(raw: string, fallback: RightsStatus): RightsStatus {
  const v = raw.trim().toLowerCase();
  if (!v) return fallback;
  if (VALID_RIGHTS.includes(v as RightsStatus)) return v as RightsStatus;
  if (v.includes('مملوك') || v === 'own') return 'owned';
  if (v.includes('مرخص') || v.includes('مرخّص') || v === 'license') return 'licensed';
  if (v.includes('عام') || v.includes('ملكية عامة') || v === 'public') return 'public_domain';
  if (v.includes('إذن') || v.includes('اذن') || v.includes('permission')) return 'needs_permission';
  return fallback;
}

function parseHadithGrade(raw: string): HadithGrade | undefined {
  const v = raw.trim().toLowerCase();
  if (!v) return undefined;
  if (VALID_HADITH_GRADES.includes(v as HadithGrade)) return v as HadithGrade;
  if (v.includes('صحيح') || v.includes('متفق')) return 'sahih';
  if (v.includes('حسن')) return 'hasan';
  if (v.includes('ضعيف')) return 'daif';
  if (v.includes('موضوع') || v.includes('مكذوب')) return 'mawdu';
  if (v.includes('غير متحقق') || v.includes('غير معروف')) return 'unverified';
  return undefined;
}

function parseKnowledgeLayer(raw: string, encyclopediaId: string): KnowledgeLayerId {
  const v = raw.trim().toLowerCase();
  if (VALID_KNOWLEDGE_LAYERS.includes(v as KnowledgeLayerId)) return v as KnowledgeLayerId;
  if (v.includes('نص') || v.includes('وحي') || v.includes('قرآن')) return 'scripture';
  if (v.includes('تفسير') || v.includes('شرح')) return 'tafsir_commentary';
  if (v.includes('فقه')) return 'fiqh_opinion';
  if (v.includes('إنسان') || v.includes('علم')) return 'human_sciences';
  if (v.includes('تحرير') || v.includes('ملخص')) return 'editorial_summary';
  return inferDefaultKnowledgeLayer(encyclopediaId);
}

function parseTags(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw
      .map((t) => String(t).trim().slice(0, 60))
      .filter(Boolean)
      .slice(0, 15);
  }
  if (typeof raw === 'string' && raw.trim()) {
    return raw
      .split(/[,،;|]/)
      .map((t) => t.trim().slice(0, 60))
      .filter(Boolean)
      .slice(0, 15);
  }
  return [];
}

/**
 * Simple RFC-4180 compliant CSV parser (handles quoted commas & multiline cells).
 */
function parseCsvText(csvText: string): Record<string, string>[] {
  const cleaned = csvText.replace(/^\uFEFF/, '');
  const matrix: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    const next = cleaned[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell);
      matrix.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell);
      matrix.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    matrix.push(row);
  }

  const nonEmpty = matrix.filter((r) => r.some((c) => c.trim() !== ''));
  if (nonEmpty.length < 2) return [];

  const headers = nonEmpty[0].map((h) => h.trim());
  const objects: Record<string, string>[] = [];
  for (let r = 1; r < nonEmpty.length; r++) {
    const obj: Record<string, string> = {};
    for (let c = 0; c < headers.length; c++) {
      if (headers[c]) {
        obj[headers[c]] = (nonEmpty[r][c] || '').trim();
      }
    }
    objects.push(obj);
  }
  return objects;
}

/**
 * Parses TXT files in two scholarly formats:
 * 1) Tanzil / Mushaf pipe format: `surah|ayah|text` (e.g. `1|1|...`), ignoring `#` comments.
 * 2) Structured key-value blocks separated by `---`.
 */
function parsePlainText(
  txt: string,
  defaults: BulkImportDefaults
): Record<string, unknown>[] {
  const cleaned = txt.replace(/^\uFEFF/, '').trim();
  const lines = cleaned
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#'));

  if (lines.length === 0) return [];

  // Detect Tanzil pipe format: `1|1|text`
  const pipeCount = lines.slice(0, 10).filter((l) => /^\d+\|\d+\|.+/.test(l)).length;
  if (pipeCount >= Math.min(3, lines.length)) {
    const records: Record<string, unknown>[] = [];
    for (const line of lines) {
      const parts = line.split('|');
      if (parts.length < 3) continue;
      const surahNumber = Number.parseInt(parts[0].trim(), 10);
      const ayahNumber = Number.parseInt(parts[1].trim(), 10);
      const bodyAr = parts.slice(2).join('|').trim();
      const meta = getSurahMeta(surahNumber);
      records.push({
        encyclopediaId: 'quran',
        branchId: defaults.defaultBranchId || 'quran-surahs',
        knowledgeLayer: 'scripture',
        surahNumber,
        ayahNumber,
        titleAr: meta
          ? `سورة ${meta.nameAr} — الآية ${ayahNumber}`
          : `سورة ${surahNumber} — الآية ${ayahNumber}`,
        titleEn: meta ? `Surah ${meta.nameEn} — Ayah ${ayahNumber}` : undefined,
        bodyAr,
        sourceName: defaults.defaultSourceName || '',
        sourceAuthor: defaults.defaultSourceAuthor || '',
        sourceEdition: defaults.defaultSourceEdition || '',
        rightsStatus: defaults.defaultRightsStatus,
      });
    }
    return records;
  }

  // Otherwise parse structured `---` blocks with `Key: Value` lines
  const blocks = cleaned.split(/\r?\n---+\r?\n/).filter((b) => b.trim());
  return blocks.map((block) => {
    const obj: Record<string, string> = {};
    let lastKey = '';
    for (const line of block.split(/\r?\n/)) {
      const match = line.match(/^([^:：]+)[:：]\s*(.*)$/);
      if (match) {
        lastKey = match[1].trim();
        obj[lastKey] = match[2].trim();
      } else if (lastKey) {
        obj[lastKey] = `${obj[lastKey]}\n${line}`.trim();
      }
    }
    return obj;
  });
}

function validateAndNormalizeRow(
  raw: Record<string, unknown>,
  rowNumber: number,
  defaults: BulkImportDefaults
): BulkImportRowResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const encyclopediaId =
    pickField(raw, ['encyclopediaid', 'encyclopedia', 'الموسوعة', 'معرف_الموسوعة']) ||
    defaults.defaultEncyclopediaId;

  const encDef = ENCYCLOPEDIA_MAP[encyclopediaId];
  if (!encDef) {
    errors.push(
      `معرّف الموسوعة "${encyclopediaId}" غير موجود ضمن الموسوعات الـ ٢١ المعتمدة.`
    );
  }

  const branchId =
    pickField(raw, ['branchid', 'branch', 'section', 'القسم', 'الفرع']) ||
    defaults.defaultBranchId ||
    undefined;

  if (encDef && branchId && !encDef.branches.some((b) => b.id === branchId)) {
    warnings.push(
      `القسم "${branchId}" غير مطابق لمعرّفات فروع "${encDef.shortTitle.ar}" — سيتم حفظه كما هو أو يمكنك اختياره يدوياً.`
    );
  }

  const surahNumber = parseOptionalInt(
    pickField(raw, ['surahnumber', 'surah', 'sura', 'السورة', 'رقم_السورة'])
  );
  const ayahNumber = parseOptionalInt(
    pickField(raw, ['ayahnumber', 'ayah', 'aya', 'verse', 'الآية', 'رقم_الآية'])
  );
  const ayahEndNumber = parseOptionalInt(
    pickField(raw, ['ayahendnumber', 'ayahend', 'إلى_الآية'])
  );
  const juzNumber = parseOptionalInt(pickField(raw, ['juznumber', 'juz', 'الجزء']));

  const surahMeta = getSurahMeta(surahNumber);

  let titleAr = pickField(raw, ['titlear', 'title', 'العنوان', 'العنوان_عربي']);
  if (!titleAr && encyclopediaId === 'quran' && surahMeta && ayahNumber) {
    titleAr = `سورة ${surahMeta.nameAr} — الآية ${ayahNumber}`;
  }
  const titleEn =
    pickField(raw, ['titleen', 'العنوان_انجليزي', 'العنوان_إنجليزي']) ||
    (encyclopediaId === 'quran' && surahMeta && ayahNumber
      ? `Surah ${surahMeta.nameEn} — Ayah ${ayahNumber}`
      : undefined);

  const bodyAr = pickField(raw, [
    'bodyar',
    'text',
    'body',
    'content',
    'النص',
    'المحتوى',
    'نص_الآية',
    'نص_الحديث',
  ]);
  const bodyEn = pickField(raw, [
    'bodyen',
    'translation',
    'texten',
    'النص_انجليزي',
    'الترجمة',
  ]) || undefined;

  const summaryAr = pickField(raw, ['summaryar', 'summary', 'الملخص']) || undefined;
  const summaryEn = pickField(raw, ['summaryen', 'الملخص_انجليزي']) || undefined;

  const sourceName =
    pickField(raw, ['sourcename', 'source', 'المصدر', 'اسم_المصدر', 'الكتاب']) ||
    defaults.defaultSourceName ||
    '';
  const sourceAuthor =
    pickField(raw, ['sourceauthor', 'author', 'المؤلف', 'العالم']) ||
    defaults.defaultSourceAuthor ||
    undefined;
  const sourceEdition =
    pickField(raw, ['sourceedition', 'edition', 'الطبعة', 'المحقق']) ||
    defaults.defaultSourceEdition ||
    undefined;
  const sourcePage =
    pickField(raw, ['sourcepage', 'page', 'الصفحة', 'الجزء_والصفحة']) || undefined;
  const sourceUrl = pickField(raw, ['sourceurl', 'url', 'الرابط']) || undefined;

  const hadithNarrator =
    pickField(raw, ['hadithnarrator', 'narrator', 'الراوي', 'الصحابي']) || undefined;
  const hadithBook =
    pickField(raw, ['hadithbook', 'book', 'الباب', 'الكتاب_والباب']) || undefined;
  const hadithNumber =
    pickField(raw, ['hadithnumber', 'رقم_الحديث']) || undefined;
  const hadithGrade = parseHadithGrade(
    pickField(raw, ['hadithgrade', 'grade', 'الدرجة', 'درجة_الحديث'])
  );
  const hadithGrader =
    pickField(raw, ['hadithgrader', 'grader', 'الحاكم', 'من_حكم_به']) || undefined;

  const commentatorName =
    pickField(raw, ['commentatorname', 'commentator', 'المفسر']) || undefined;
  const madhhabOrSchool =
    pickField(raw, ['madhhaborSchool', 'madhhab', 'المذهب', 'المدرسة']) || undefined;

  const knowledgeLayer = parseKnowledgeLayer(
    pickField(raw, ['knowledgelayer', 'layer', 'الطبقة_المعرفية']),
    encyclopediaId
  );

  const rightsStatus = parseRightsStatus(
    pickField(raw, ['rightsstatus', 'rights', 'الحقوق', 'حالة_الحقوق']),
    defaults.defaultRightsStatus
  );

  let status: ContentStatus = defaults.defaultStatus;
  const rawStatus = pickField(raw, ['status', 'الحالة']).toLowerCase();
  if (rawStatus === 'in_review' || rawStatus.includes('مراجعة')) {
    status = 'in_review';
  } else if (rawStatus === 'published' || rawStatus.includes('منشور')) {
    // Bulk imports always enter draft or in_review first for scholarly review!
    warnings.push(
      'الاستيراد الجماعي يضع العناصر في حالة "مسودة" أو "قيد المراجعة" أولاً ولا ينشر تلقائياً قبل الاعتماد.'
    );
    status = defaults.defaultStatus;
  }

  // Mandatory integrity checks
  if (!titleAr) errors.push('العنوان بالعربية (titleAr) مطلوب.');
  if (!bodyAr) errors.push('النص العربي (bodyAr) مطلوب.');
  if (!sourceName) {
    errors.push(
      'اسم المصدر الموثّق (sourceName) إلزامي — ممنوع إدخال نص ديني أو علمي بدون مصدر.'
    );
  }

  // Quran strict integrity validation
  if (encyclopediaId === 'quran') {
    if (!surahNumber || surahNumber < 1 || surahNumber > 114 || !surahMeta) {
      errors.push('لعنصر القرآن الكريم يجب تحديد رقم سورة صحيح بين 1 و 114.');
    } else if (!ayahNumber || ayahNumber < 1 || ayahNumber > surahMeta.ayahCount) {
      errors.push(
        `رقم الآية (${ayahNumber ?? 'فارغ'}) غير صحيح لسورة ${surahMeta.nameAr} (عدد آياتها ${surahMeta.ayahCount}).`
      );
    }
    if (surahMeta && ayahEndNumber && (ayahEndNumber < (ayahNumber || 1) || ayahEndNumber > surahMeta.ayahCount)) {
      errors.push(
        `نهاية الآيات (${ayahEndNumber}) خارج نطاق سورة ${surahMeta.nameAr} (1–${surahMeta.ayahCount}).`
      );
    }
  }

  // Hadith scholarly integrity checks
  if (encyclopediaId === 'hadith') {
    if (!hadithGrade) {
      warnings.push(
        'لم تُحدد درجة الحديث — سيُحفظ بحالة «غير متحقق منه» ولن يتم تخمين درجته.'
      );
    } else if (hadithGrade !== 'unverified' && !hadithGrader) {
      warnings.push(
        'يُرجى ذكر اسم العالم أو الجهة التي حكمت على درجة الحديث (مثل: البخاري / مسلم / الألباني).'
      );
    }
  }

  // Tafsir & Library attribution checks
  if (encyclopediaId === 'tafsir' && !commentatorName && !sourceAuthor) {
    warnings.push('يُستحسن ذكر اسم المفسر (commentatorName) أو المؤلف (sourceAuthor) بوضوح.');
  }

  if (rightsStatus === 'needs_permission') {
    warnings.push(
      'حالة الحقوق «يحتاج إذناً»: سيُحفظ في المسودة ويُمنع نشره للزوار حتى يتم تعديل حالة الحقوق بعد الحصول على الإذن.'
    );
    status = 'draft';
  }

  if (sourceUrl && !/^https?:\/\//i.test(sourceUrl)) {
    warnings.push('رابط المصدر يجب أن يبدأ بـ https:// أو http://.');
  }

  const tagsRaw =
    raw['tags'] ?? raw['الوسوم'] ?? raw['الكلمات_المفتاحية'] ?? '';
  const tags = parseTags(tagsRaw);

  const revelationRaw = pickField(raw, ['revelationtype', 'النوع', 'مكية_مدنية']).toLowerCase();
  const revelationType: QuranRevelationType | undefined =
    revelationRaw === 'makki' || revelationRaw.includes('مك')
      ? 'makki'
      : revelationRaw === 'madani' || revelationRaw.includes('مدن')
        ? 'madani'
        : surahMeta?.revelationType;

  if (errors.length > 0) {
    return { rowNumber, errors, warnings };
  }

  const entry: BulkImportDraftEntry = {
    encyclopediaId,
    branchId: branchId?.slice(0, 80),
    knowledgeLayer,
    titleAr: titleAr.slice(0, 240),
    titleEn: titleEn?.slice(0, 240),
    bodyAr: bodyAr.slice(0, 40000),
    bodyEn: bodyEn?.slice(0, 40000),
    summaryAr: summaryAr?.slice(0, 800),
    summaryEn: summaryEn?.slice(0, 800),
    tags,
    sourceName: sourceName.slice(0, 240),
    sourceAuthor: sourceAuthor?.slice(0, 180),
    sourceEdition: sourceEdition?.slice(0, 180),
    sourcePage: sourcePage?.slice(0, 120),
    sourceUrl: sourceUrl && /^https?:\/\//i.test(sourceUrl) ? sourceUrl.slice(0, 500) : undefined,
    surahNumber,
    surahNameAr: surahMeta?.nameAr || pickField(raw, ['surahnamear', 'اسم_السورة']) || undefined,
    ayahNumber,
    ayahEndNumber,
    revelationType,
    juzNumber: juzNumber && juzNumber >= 1 && juzNumber <= 30 ? juzNumber : undefined,
    hadithNarrator: hadithNarrator?.slice(0, 180),
    hadithBook: hadithBook?.slice(0, 180),
    hadithNumber: hadithNumber?.slice(0, 64),
    hadithGrade: encyclopediaId === 'hadith' ? hadithGrade || 'unverified' : hadithGrade,
    hadithGrader: hadithGrader?.slice(0, 180),
    commentatorName: commentatorName?.slice(0, 180),
    madhhabOrSchool: madhhabOrSchool?.slice(0, 120),
    rightsStatus,
    status,
  };

  return { rowNumber, entry, errors, warnings };
}

/**
 * Parses an uploaded CSV, JSON, Excel (.xlsx/.xls), or TXT file and returns a
 * full preview + row-level error/warning report + Quran dataset coverage check.
 */
export async function parseBulkImportFile(
  file: File,
  defaults: BulkImportDefaults
): Promise<ParsedImportBundle> {
  const lower = file.name.toLowerCase();
  let fileFormat: ParsedImportBundle['fileFormat'] = 'csv';
  let rawRows: Record<string, unknown>[] = [];

  if (lower.endsWith('.xlsx') || lower.endsWith('.xls')) {
    fileFormat = 'excel';
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    if (firstSheetName) {
      const sheet = workbook.Sheets[firstSheetName];
      rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' });
    }
  } else if (lower.endsWith('.json')) {
    fileFormat = 'json';
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      rawRows = parsed.filter((item) => item && typeof item === 'object');
    } else if (parsed && typeof parsed === 'object') {
      const arr =
        parsed.entries || parsed.data || parsed.verses || parsed.ayahs || parsed.items;
      if (Array.isArray(arr)) {
        rawRows = arr.filter((item: unknown) => item && typeof item === 'object');
      } else {
        throw new Error('ملف JSON يجب أن يحتوي على مصفوفة عناصر (Array) أو مفتاح entries/data.');
      }
    }
  } else if (lower.endsWith('.txt')) {
    fileFormat = 'txt';
    const text = await file.text();
    rawRows = parsePlainText(text, defaults);
  } else {
    fileFormat = 'csv';
    const text = await file.text();
    rawRows = parseCsvText(text);
  }

  const rows: BulkImportRowResult[] = rawRows.map((raw, idx) =>
    validateAndNormalizeRow(raw, idx + 1, defaults)
  );

  const validEntries = rows
    .map((r) => r.entry)
    .filter((e): e is BulkImportDraftEntry => Boolean(e));

  const errorCount = rows.filter((r) => r.errors.length > 0).length;
  const warningCount = rows.filter((r) => r.warnings.length > 0).length;
  const quranReport = validateQuranDatasetEntries(validEntries);

  return {
    fileName: file.name,
    fileFormat,
    rows,
    validEntries,
    errorCount,
    warningCount,
    quranReport,
  };
}

export type ImportTemplateKind = 'general' | 'quran' | 'hadith' | 'tafsir';

/**
 * Generates clean, blank scholarly import templates (headers only — ZERO
 * fabricated verses, hadiths, or fatwas).
 */
export function downloadImportTemplate(kind: ImportTemplateKind, format: 'csv' | 'json') {
  const headersByKind: Record<ImportTemplateKind, string[]> = {
    general: [
      'encyclopediaId',
      'branchId',
      'knowledgeLayer',
      'titleAr',
      'titleEn',
      'bodyAr',
      'bodyEn',
      'summaryAr',
      'tags',
      'sourceName',
      'sourceAuthor',
      'sourceEdition',
      'sourcePage',
      'sourceUrl',
      'rightsStatus',
    ],
    quran: [
      'encyclopediaId',
      'surahNumber',
      'ayahNumber',
      'juzNumber',
      'bodyAr',
      'bodyEn',
      'sourceName',
      'sourceEdition',
      'rightsStatus',
    ],
    hadith: [
      'encyclopediaId',
      'branchId',
      'titleAr',
      'bodyAr',
      'bodyEn',
      'hadithNarrator',
      'hadithBook',
      'hadithNumber',
      'hadithGrade',
      'hadithGrader',
      'sourceName',
      'sourceEdition',
      'rightsStatus',
    ],
    tafsir: [
      'encyclopediaId',
      'branchId',
      'surahNumber',
      'ayahNumber',
      'titleAr',
      'bodyAr',
      'commentatorName',
      'sourceName',
      'sourceAuthor',
      'sourceEdition',
      'sourcePage',
      'rightsStatus',
    ],
  };

  const cols = headersByKind[kind];
  let content = '';
  let mime = 'text/csv;charset=utf-8';
  const fileName = `al-zahid-template-${kind}.${format}`;

  if (format === 'csv') {
    content = '\uFEFF' + cols.join(',') + '\n';
  } else {
    mime = 'application/json;charset=utf-8';
    const skeleton: Record<string, string> = {};
    for (const c of cols) skeleton[c] = '';
    content = JSON.stringify([skeleton], null, 2);
  }

  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}
