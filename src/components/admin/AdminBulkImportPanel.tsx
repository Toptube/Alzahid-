import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  Lock,
  ShieldCheck,
  Upload,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useContent } from '../../context/ContentContext';
import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../../data/encyclopedias';
import { VERIFIED_SOURCES_GUIDE } from '../../data/verifiedSourcesGuide';
import {
  downloadImportTemplate,
  parseBulkImportFile,
  type BulkImportDefaults,
  type ImportTemplateKind,
  type ParsedImportBundle,
} from '../../lib/bulkImportParser';
import type { EncyclopediaGroupId, RightsStatus } from '../../types/zahed';

interface AdminBulkImportPanelProps {
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

export const AdminBulkImportPanel: React.FC<AdminBulkImportPanelProps> = ({ onNotify }) => {
  const { lang, t } = useApp();
  const { role, isVerified, isSuperAdmin } = useAuth();
  const { bulkImportEntries } = useContent();

  const isAr = lang === 'ar';
  const isEditor = isVerified && (role === 'super_admin' || role === 'editor');
  const [publishBatchDirectly, setPublishBatchDirectly] = useState(false);

  const [subView, setSubView] = useState<'uploader' | 'roadmap'>('uploader');
  const [groupFilter, setGroupFilter] = useState<'all' | EncyclopediaGroupId>('all');

  const [defaults, setDefaults] = useState<BulkImportDefaults>({
    defaultEncyclopediaId: 'quran',
    defaultBranchId: 'quran-surahs',
    defaultSourceName: '',
    defaultSourceAuthor: '',
    defaultSourceEdition: '',
    defaultRightsStatus: 'public_domain',
    defaultStatus: 'draft',
  });

  const [bundle, setBundle] = useState<ParsedImportBundle | null>(null);
  const [parsing, setParsing] = useState(false);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState<{ saved: number; total: number } | null>(null);
  const [previewFilter, setPreviewFilter] = useState<'all' | 'valid' | 'errors' | 'warnings'>('all');

  const selectedEnc = ENCYCLOPEDIA_MAP[defaults.defaultEncyclopediaId];

  const handleFilePicked = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setParsing(true);
    setBundle(null);
    try {
      const parsed = await parseBulkImportFile(file, defaults);
      setBundle(parsed);
      onNotify(
        parsed.errorCount === 0 ? 'ok' : 'err',
        isAr
          ? `تم تحليل الملف "${file.name}": ${parsed.validEntries.length} صف صالح، و${parsed.errorCount} أخطاء، و${parsed.warningCount} تنبيهات — راجع المعاينة قبل الحفظ.`
          : `Parsed "${file.name}": ${parsed.validEntries.length} valid, ${parsed.errorCount} errors, ${parsed.warningCount} warnings.`
      );
    } catch (err) {
      onNotify(
        'err',
        err instanceof Error
          ? err.message
          : isAr
            ? 'تعذّر قراءة الملف — تأكد من صيغته (CSV / JSON / Excel / TXT).'
            : 'Could not parse file.'
      );
    } finally {
      setParsing(false);
      e.target.value = '';
    }
  };

  const handleCommitImport = async () => {
    if (!bundle || bundle.validEntries.length === 0 || !isEditor) return;
    setImporting(true);
    setProgress({ saved: 0, total: bundle.validEntries.length });
    try {
      const res = await bulkImportEntries(
        bundle.validEntries,
        bundle.fileName,
        (saved, total) => setProgress({ saved, total }),
        isSuperAdmin && publishBatchDirectly
      );
      onNotify(
        'ok',
        isAr
          ? isSuperAdmin && publishBatchDirectly
            ? `تم استيراد ونشر ${res.savedCount} مادة موثّقة مباشرة للزوار بنجاح!`
            : `تم استيراد ${res.savedCount} عنصر موثّق بنجاح إلى قاعدة البيانات (دفعة ${res.batchId}) وهي جاهزة للمراجعة والنشر.`
          : `Successfully imported ${res.savedCount} verified entries (batch ${res.batchId}).`
      );
      setBundle(null);
      setProgress(null);
    } catch (err) {
      onNotify('err', err instanceof Error ? err.message : 'Import failed');
    } finally {
      setImporting(false);
    }
  };

  const previewRows = useMemo(() => {
    if (!bundle) return [];
    const list = bundle.rows.filter((r) => {
      if (previewFilter === 'valid') return r.errors.length === 0;
      if (previewFilter === 'errors') return r.errors.length > 0;
      if (previewFilter === 'warnings') return r.warnings.length > 0;
      return true;
    });
    return list.slice(0, 60);
  }, [bundle, previewFilter]);

  const filteredGuide = useMemo(() => {
    if (groupFilter === 'all') return VERIFIED_SOURCES_GUIDE;
    return VERIFIED_SOURCES_GUIDE.filter((g) => g.group === groupFilter);
  }, [groupFilter]);

  return (
    <div className="space-y-6">
      {/* Sub-view Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <button
            type="button"
            onClick={() => setSubView('uploader')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              subView === 'uploader'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isAr ? 'الرفع الجماعي والمعاينة (CSV / Excel / JSON / TXT)' : 'Bulk File Uploader & Preview'}
          </button>
          <button
            type="button"
            onClick={() => setSubView('roadmap')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              subView === 'roadmap'
                ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isAr
              ? `خريطة المصادر الموثّقة للموسوعات (${ENCYCLOPEDIAS.length.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])})`
              : `${ENCYCLOPEDIAS.length}-Encyclopedia Verified Sources Guide`}
          </button>
        </div>
      </div>

      {subView === 'uploader' ? (
        <div className="space-y-6">
          {/* Quick Templates Download Strip */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <FileSpreadsheet className="w-4 h-4" />
              <span>
                {isAr
                  ? 'قوالب ملفات جاهزة فارغة (تبدأ منها بدون أخطاء في أسماء الأعمدة)'
                  : 'Clean Blank Import Templates (Exact Column Headers)'}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              {isAr
                ? 'القوالب فارغة من النصوص الدينية حفاظاً على الأمانة العلمية؛ املأها من مصادر موثّقة أو ارفع ملف Tanzil القرآني مباشرة بصيغة (رقم_السورة|رقم_الآية|النص).'
                : 'Templates contain headers only (zero fabricated texts). Fill from verified sources or upload a Tanzil pipe-delimited .txt directly.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {(
                [
                  { kind: 'quran', ar: 'قالب القرآن الكريم', en: 'Quran Template' },
                  { kind: 'hadith', ar: 'قالب السنة والحديث', en: 'Hadith Template' },
                  { kind: 'tafsir', ar: 'قالب التفسير والمكتبة', en: 'Tafsir / Library Template' },
                  { kind: 'general', ar: 'قالب عام للموسوعات', en: 'General Encyclopedia Template' },
                ] as Array<{ kind: ImportTemplateKind; ar: string; en: string }>
              ).map((tpl) => (
                <div
                  key={tpl.kind}
                  className="p-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-col justify-between gap-2"
                >
                  <span className="text-xs font-bold text-[var(--text-primary)]">
                    {isAr ? tpl.ar : tpl.en}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => downloadImportTemplate(tpl.kind, 'csv')}
                      className="flex-1 py-1.5 px-2 rounded-lg border border-[var(--border-strong)] text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>CSV / Excel</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadImportTemplate(tpl.kind, 'json')}
                      className="flex-1 py-1.5 px-2 rounded-lg border border-[var(--border-strong)] text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      <span>JSON</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Step 1: Defaults & Upload Zone */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                {isAr ? '١. إعداد البيانات الافتراضية للدفعة ورفع الملف' : '1. Batch Defaults & Upload File'}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {isAr
                  ? 'تُستخدم هذه البيانات تلقائياً لأي صف لا يذكرها في الملف (مهم جداً عند رفع ملف Tanzil النصي للقرآن لذكر اسم المصحف والطبعة وحالة الحقوق).'
                  : 'Used as fallback for rows that omit these columns (essential when uploading plain-text Tanzil Quran files).'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr ? 'الموسوعة الافتراضية' : 'Default Encyclopedia'}
                </span>
                <select
                  value={defaults.defaultEncyclopediaId}
                  onChange={(e) => {
                    const enc = ENCYCLOPEDIA_MAP[e.target.value];
                    setDefaults((prev) => ({
                      ...prev,
                      defaultEncyclopediaId: e.target.value,
                      defaultBranchId: enc?.branches[0]?.id || '',
                    }));
                  }}
                  className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                >
                  {ENCYCLOPEDIAS.map((enc) => (
                    <option key={enc.id} value={enc.id}>
                      {enc.order}. {enc.title[lang]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr ? 'القسم / الفرع الافتراضي' : 'Default Branch'}
                </span>
                <select
                  value={defaults.defaultBranchId || ''}
                  onChange={(e) =>
                    setDefaults((prev) => ({ ...prev, defaultBranchId: e.target.value }))
                  }
                  className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                >
                  <option value="">{isAr ? '— عام —' : '— General —'}</option>
                  {(selectedEnc?.branches || []).map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title[lang]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr ? 'اسم المصدر الموثّق للدفعة' : 'Default Verified Source Name'}
                </span>
                <input
                  type="text"
                  value={defaults.defaultSourceName || ''}
                  onChange={(e) =>
                    setDefaults((prev) => ({ ...prev, defaultSourceName: e.target.value }))
                  }
                  placeholder={
                    isAr
                      ? 'مثال: مصحف المدينة النبوية (حفص عن عاصم — Tanzil)'
                      : 'e.g. King Fahd Mushaf (Tanzil Uthmani)'
                  }
                  className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                />
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr ? 'المؤلف / الجهة المصدرة' : 'Default Author / Authority'}
                </span>
                <input
                  type="text"
                  value={defaults.defaultSourceAuthor || ''}
                  onChange={(e) =>
                    setDefaults((prev) => ({ ...prev, defaultSourceAuthor: e.target.value }))
                  }
                  className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                />
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr ? 'حالة الحقوق الافتراضية' : 'Default Copyright Status'}
                </span>
                <select
                  value={defaults.defaultRightsStatus}
                  onChange={(e) =>
                    setDefaults((prev) => ({
                      ...prev,
                      defaultRightsStatus: e.target.value as RightsStatus,
                    }))
                  }
                  className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                >
                  <option value="public_domain">{isAr ? 'ملكية عامة' : 'Public Domain'}</option>
                  <option value="owned">{isAr ? 'مملوك للموسوعة' : 'Owned'}</option>
                  <option value="licensed">{isAr ? 'مرخّص' : 'Licensed'}</option>
                  <option value="needs_permission">
                    {isAr ? 'يحتاج إذناً (مقفول عن النشر)' : 'Needs Permission (Locked)'}
                  </option>
                </select>
              </label>

              <label className="space-y-1 block">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr ? 'حالة الإدخال بعد الرفع' : 'Status After Import'}
                </span>
                <select
                  value={isSuperAdmin && publishBatchDirectly ? 'published' : defaults.defaultStatus}
                  onChange={(e) => {
                    if (e.target.value === 'published' && isSuperAdmin) {
                      setPublishBatchDirectly(true);
                    } else {
                      setPublishBatchDirectly(false);
                      setDefaults((prev) => ({
                        ...prev,
                        defaultStatus: e.target.value as 'draft' | 'in_review',
                      }));
                    }
                  }}
                  className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                >
                  {isSuperAdmin && (
                    <option value="published">
                      {isAr ? 'نشر فوري للزوار (للمسؤول الأعلى)' : 'Instant Publish (Super Admin)'}
                    </option>
                  )}
                  <option value="draft">{isAr ? 'مسودة (للتدقيق الداخلي)' : 'Draft'}</option>
                  <option value="in_review">{isAr ? 'قيد المراجعة العلمية مباشرة' : 'Submit to Review Queue'}</option>
                </select>
              </label>
            </div>

            <label className="block rounded-2xl border-2 border-dashed border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-7 text-center hover:border-[var(--zahed-gold)] transition-colors cursor-pointer">
              <input
                type="file"
                accept=".csv,.json,.xlsx,.xls,.txt"
                onChange={handleFilePicked}
                disabled={parsing || importing || !isEditor}
                className="sr-only"
              />
              <Upload className="w-8 h-8 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] mx-auto mb-2" />
              <div className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                {parsing
                  ? isAr
                    ? 'جاري تحليل الملف والتحقق من السور والمصادر...'
                    : 'Parsing file and running scholarly validation...'
                  : isAr
                    ? 'اضغط هنا لاختيار ملف (CSV / Excel .xlsx / JSON / TXT)'
                    : 'Click to upload CSV, Excel (.xlsx), JSON, or TXT'}
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                {isAr
                  ? 'يتم عرض معاينة كاملة وتقرير أخطاء مفصّل قبل حفظ أي حرف في قاعدة البيانات.'
                  : 'Full pre-save preview and row-by-row error report before anything is written to Firestore.'}
              </p>
            </label>
          </section>

          {/* Step 2: Pre-Save Validation & Quran Coverage Report */}
          {bundle && (
            <section className="rounded-2xl border-2 border-[var(--zahed-gold)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div>
                  <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                    {isAr ? `٢. تقرير المعاينة والتدقيق: ${bundle.fileName}` : `2. Pre-Save Report: ${bundle.fileName}`}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    {isAr
                      ? `الصيغة: ${bundle.fileFormat.toUpperCase()} · إجمالي الصفوف: ${bundle.rows.length}`
                      : `Format: ${bundle.fileFormat.toUpperCase()} · Total rows: ${bundle.rows.length}`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setBundle(null)}
                    disabled={importing}
                    className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
                  >
                    {isAr ? 'إلغاء الملف' : 'Discard'}
                  </button>
                  <button
                    type="button"
                    disabled={importing || bundle.validEntries.length === 0 || !isEditor}
                    onClick={handleCommitImport}
                    className="min-h-[40px] px-5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {importing && progress
                        ? isAr
                          ? `جاري الحفظ (${progress.saved} / ${progress.total})...`
                          : `Saving (${progress.saved} / ${progress.total})...`
                        : isAr
                          ? `اعتماد وحفظ ${bundle.validEntries.length} صف صالح`
                          : `Save ${bundle.validEntries.length} Valid Entries`}
                    </span>
                  </button>
                </div>
              </div>

              {/* Summary Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  <div className="text-xl font-bold tabular-nums text-[var(--text-primary)]">
                    {bundle.rows.length}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">{isAr ? 'إجمالي الصفوف' : 'Total Rows'}</div>
                </div>
                <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10">
                  <div className="text-xl font-bold tabular-nums text-emerald-800 dark:text-emerald-200">
                    {bundle.validEntries.length}
                  </div>
                  <div className="text-xs text-emerald-800 dark:text-emerald-200">
                    {isAr ? 'صفوف صالحة للحفظ' : 'Valid & Ready'}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/10">
                  <div className="text-xl font-bold tabular-nums text-rose-800 dark:text-rose-200">
                    {bundle.errorCount}
                  </div>
                  <div className="text-xs text-rose-800 dark:text-rose-200">
                    {isAr ? 'أخطاء (لن تُحفظ)' : 'Errors (Skipped)'}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl border border-amber-500/30 bg-amber-500/10">
                  <div className="text-xl font-bold tabular-nums text-amber-800 dark:text-amber-200">
                    {bundle.warningCount}
                  </div>
                  <div className="text-xs text-amber-800 dark:text-amber-200">
                    {isAr ? 'تنبيهات علمية/حقوقية' : 'Scholarly Warnings'}
                  </div>
                </div>
              </div>

              {/* QURAN 114-SURAH / 6,236-AYAH VERIFICATION PANEL */}
              {bundle.quranReport.isQuranBatch && (
                <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <ShieldCheck className="w-5 h-5" />
                      <span>
                        {isAr
                          ? 'فحص مطابقة المصحف الشريف (١١٤ سورة / ٦٢٣٦ آية)'
                          : 'Quran Mushaf Integrity Check (114 Surahs / 6,236 Ayahs)'}
                      </span>
                    </div>
                    {bundle.quranReport.isCompleteMushaf ? (
                      <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold">
                        {isAr ? 'مصحف كامل مطابق ١٠٠٪' : '100% Complete Verified Mushaf'}
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200 text-xs font-semibold">
                        {isAr ? 'دفعة جزئية من المصحف' : 'Partial Quran Batch'}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="text-[var(--text-muted)]">{isAr ? 'السور المشمولة: ' : 'Surahs: '}</span>
                      <strong className="tabular-nums">
                        {bundle.quranReport.uniqueSurahsCount} / 114
                      </strong>
                    </div>
                    <div>
                      <span className="text-[var(--text-muted)]">{isAr ? 'السور المكتملة: ' : 'Complete Surahs: '}</span>
                      <strong className="tabular-nums">
                        {bundle.quranReport.completeSurahsCount}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[var(--text-muted)]">{isAr ? 'الآيات الصحيحة: ' : 'Verified Ayahs: '}</span>
                      <strong className="tabular-nums">
                        {bundle.quranReport.validAyahKeysCount} / 6236
                      </strong>
                    </div>
                    <div>
                      <span className="text-[var(--text-muted)]">{isAr ? 'آيات مكررة: ' : 'Duplicates: '}</span>
                      <strong className="tabular-nums">
                        {bundle.quranReport.duplicateAyahKeys.length}
                      </strong>
                    </div>
                  </div>

                  {bundle.quranReport.incompleteSurahs.length > 0 && (
                    <div className="text-xs text-[var(--text-secondary)] pt-2 border-t border-[var(--border-hairline)]">
                      <strong>{isAr ? 'سور غير مكتملة في هذا الملف: ' : 'Partial Surahs in file: '}</strong>
                      {bundle.quranReport.incompleteSurahs
                        .map((s) => `${s.surahNameAr} (${s.found}/${s.expected})`)
                        .join(' · ')}
                    </div>
                  )}
                </div>
              )}

              {/* Preview Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {(
                  [
                    { id: 'all', ar: 'الكل', en: 'All' },
                    { id: 'valid', ar: 'الصالحة فقط', en: 'Valid' },
                    { id: 'errors', ar: 'الأخطاء فقط', en: 'Errors' },
                    { id: 'warnings', ar: 'التنبيهات فقط', en: 'Warnings' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setPreviewFilter(f.id)}
                    className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                      previewFilter === f.id
                        ? 'border-[var(--zahed-gold)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {isAr ? f.ar : f.en}
                  </button>
                ))}
                <span className="text-[var(--text-muted)] ms-auto">
                  {isAr ? 'عرض أول ٦٠ صف للمعاينة' : 'Previewing up to first 60 rows'}
                </span>
              </div>

              <div className="max-h-[420px] overflow-y-auto rounded-xl border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                {previewRows.map((row) => (
                  <div key={row.rowNumber} className="p-3.5 text-xs space-y-1.5 bg-[var(--bg-canvas)]/40">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-semibold">
                        <span className="tabular-nums text-[var(--text-muted)]">#{row.rowNumber}</span>
                        {row.errors.length > 0 ? (
                          <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-300">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>{isAr ? 'خطأ' : 'Error'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{isAr ? 'صالح' : 'Valid'}</span>
                          </span>
                        )}
                        {row.entry && (
                          <span className="text-[var(--text-primary)]">{row.entry.titleAr}</span>
                        )}
                      </div>
                      {row.entry && (
                        <span className="text-[var(--text-muted)]">
                          {ENCYCLOPEDIA_MAP[row.entry.encyclopediaId]?.shortTitle[lang]} ·{' '}
                          {row.entry.sourceName}
                        </span>
                      )}
                    </div>

                    {row.entry && (
                      <p className="text-[var(--text-secondary)] break-words leading-snug">
                        {row.entry.bodyAr}
                      </p>
                    )}

                    {row.errors.map((err, i) => (
                      <div key={`err-${i}`} className="text-rose-700 dark:text-rose-300 flex items-start gap-1.5">
                        <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{err}</span>
                      </div>
                    ))}
                    {row.warnings.map((w, i) => (
                      <div key={`warn-${i}`} className="text-amber-700 dark:text-amber-300 flex items-start gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{w}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        /* VERIFIED SOURCES ROADMAP FOR ALL 21 ENCYCLOPEDIAS */
        <section className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                {isAr
                  ? `خريطة تجهيز ملفات المصادر الموثّقة للموسوعات (${ENCYCLOPEDIAS.length.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])})`
                  : `Verified Source Preparation Roadmap (All ${ENCYCLOPEDIAS.length} Encyclopedias)`}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {isAr
                  ? 'دليل عملي يوضح ما تحتاجه لتغذية كل موسوعة بمصادر معتمدة ومراعاة حقوق النشر.'
                  : 'Practical guide showing what authoritative files and licensing checks to prepare for each encyclopedia.'}
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs">
              {(['all', 'islamic', 'human', 'tools'] as const).map((gid) => (
                <button
                  key={gid}
                  type="button"
                  onClick={() => setGroupFilter(gid)}
                  className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                    groupFilter === gid
                      ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {gid === 'all'
                    ? isAr
                      ? `الكل (${ENCYCLOPEDIAS.length.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])})`
                      : `All (${ENCYCLOPEDIAS.length})`
                    : t.groups[gid].title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGuide.map((item) => {
              const enc = ENCYCLOPEDIA_MAP[item.encyclopediaId];
              if (!enc) return null;
              return (
                <article
                  key={item.encyclopediaId}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-semibold text-[var(--accent-secondary)]">
                        {enc.order}. {t.groups[enc.group].title}
                      </div>
                      <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                        {enc.title[lang]}
                      </h3>
                    </div>
                    <span className="px-2 py-0.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[11px] text-[var(--text-muted)] shrink-0">
                      {item.preferredFormat}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    <FileText className="w-3.5 h-3.5 inline me-1 text-[var(--zahed-gold-deep)]" />
                    {isAr ? item.recommendedFilesAr : item.recommendedFilesEn}
                  </p>

                  <div className="space-y-1 text-xs">
                    <div className="font-semibold text-[var(--text-primary)] flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                      <span>{isAr ? 'مصادر موثّقة مقترحة:' : 'Recommended Trusted Sources:'}</span>
                    </div>
                    <ul className="space-y-1 text-[var(--text-secondary)] ps-4 list-disc">
                      {(isAr ? item.trustedSourcesAr : item.trustedSourcesEn).map((src) => (
                        <li key={src}>{src}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2.5 border-t border-[var(--border-hairline)] flex items-start gap-1.5 text-[11px] text-[var(--text-muted)]">
                    <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--zahed-gold-deep)]" />
                    <span>{isAr ? item.rightsGuidanceAr : item.rightsGuidanceEn}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
