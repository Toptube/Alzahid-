import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  FileEdit,
  Filter,
  Globe,
  Lock,
  Plus,
  RefreshCw,
  Save,
  Search,
  Send,
  ShieldAlert,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { useContent } from '../../context/ContentContext';
import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../../data/encyclopedias';
import { getSurahMeta, QURAN_SURAHS } from '../../data/quranSurahRegistry';
import { normalizeArabicText } from '../../lib/arabicSearch';
import type {
  BulkImportDraftEntry,
  ContentEntryRecord,
  ContentStatus,
  HadithGrade,
  KnowledgeLayerId,
  RightsStatus,
} from '../../types/zahed';

const STATUS_META: Record<
  ContentStatus,
  { ar: string; en: string; cls: string }
> = {
  draft: {
    ar: 'مسودة',
    en: 'Draft',
    cls: 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]',
  },
  in_review: {
    ar: 'قيد المراجعة',
    en: 'In Review',
    cls: 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200',
  },
  approved: {
    ar: 'معتمد علمياً',
    en: 'Approved',
    cls: 'border-sky-500/40 bg-sky-500/10 text-sky-800 dark:text-sky-200',
  },
  published: {
    ar: 'منشور للزوار',
    en: 'Published',
    cls: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200',
  },
  rejected: {
    ar: 'مرفوض بملاحظات',
    en: 'Rejected',
    cls: 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200',
  },
};

const RIGHTS_META: Record<RightsStatus, { ar: string; en: string }> = {
  owned: { ar: 'مملوك للموسوعة', en: 'Owned' },
  licensed: { ar: 'مرخّص', en: 'Licensed' },
  public_domain: { ar: 'ملكية عامة', en: 'Public Domain' },
  needs_permission: { ar: 'يحتاج إذناً (ممنوع النشر)', en: 'Needs Permission (Blocked)' },
};

const HADITH_GRADE_OPTIONS: Array<{ value: HadithGrade; ar: string; en: string }> = [
  { value: 'sahih', ar: 'صحيح', en: 'Sahih (Authentic)' },
  { value: 'hasan', ar: 'حسن', en: 'Hasan (Good)' },
  { value: 'daif', ar: 'ضعيف (يُبيَّن ولا يُنسب للصحيح)', en: 'Daif (Weak — Explicitly Labeled)' },
  { value: 'mawdu', ar: 'موضوع (للتحذير العلمي فقط)', en: 'Mawdu (Fabricated — Warning Only)' },
  { value: 'unverified', ar: 'غير متحقق منه (بلا تخمين)', en: 'Unverified (No Guessing)' },
];

const LAYER_OPTIONS: Array<{ value: KnowledgeLayerId; ar: string; en: string }> = [
  { value: 'scripture', ar: 'نص شرعي (قرآن / حديث / ذكر)', en: 'Scripture / Primary Text' },
  { value: 'tafsir_commentary', ar: 'تفسير أو شرح منسوب', en: 'Attributed Tafsir / Commentary' },
  { value: 'fiqh_opinion', ar: 'قول فقهي ومقاصدي منسوب', en: 'Attributed Fiqh Opinion' },
  { value: 'editorial_summary', ar: 'تحرير وتلخيص معرفي', en: 'Editorial Summary' },
  { value: 'human_sciences', ar: 'علوم إنسانية وحياتية', en: 'Human & Life Sciences' },
];

function createBlankDraft(encyclopediaId = 'quran', defaultPublished = false): BulkImportDraftEntry {
  const enc = ENCYCLOPEDIA_MAP[encyclopediaId] || ENCYCLOPEDIAS[0];
  return {
    encyclopediaId: enc.id,
    branchId: enc.branches[0]?.id || '',
    knowledgeLayer:
      enc.id === 'quran' || enc.id === 'hadith' || enc.id === 'adhkar'
        ? 'scripture'
        : enc.id === 'tafsir'
          ? 'tafsir_commentary'
          : enc.id === 'fiqh'
            ? 'fiqh_opinion'
            : 'editorial_summary',
    titleAr: '',
    titleEn: '',
    bodyAr: '',
    bodyEn: '',
    summaryAr: '',
    summaryEn: '',
    tags: [],
    sourceName:
      enc.id === 'quran' || enc.id === 'hadith'
        ? ''
        : 'موسوعة الزاهد — إعداد وتحرير معرفي',
    sourceAuthor: '',
    sourceEdition: '',
    sourcePage: '',
    sourceUrl: '',
    surahNumber: undefined,
    surahNameAr: undefined,
    ayahNumber: undefined,
    ayahEndNumber: undefined,
    revelationType: undefined,
    juzNumber: undefined,
    hadithNarrator: '',
    hadithBook: '',
    hadithNumber: '',
    hadithGrade: enc.id === 'hadith' ? 'unverified' : undefined,
    hadithGrader: '',
    commentatorName: '',
    madhhabOrSchool: '',
    rightsStatus: 'owned',
    status: defaultPublished ? 'published' : 'draft',
  };
}

interface AdminContentManagerProps {
  onNotify: (type: 'ok' | 'err', text: string) => void;
}

export const AdminContentManager: React.FC<AdminContentManagerProps> = ({ onNotify }) => {
  const { lang, navigate } = useApp();
  const { role, isVerified, isSuperAdmin } = useAuth();
  const {
    allEntries,
    loadStaffEntries,
    saveContentEntry,
    seedFoundationalCatalog,
    publishAllReadyEntries,
    reviewContentEntry,
    setEntryPublishState,
    deleteContentEntry,
  } = useContent();

  const isAr = lang === 'ar';
  const isEditor = isVerified && (role === 'super_admin' || role === 'editor');
  const isReviewer = isVerified && (role === 'super_admin' || role === 'reviewer');
  const [batchBusy, setBatchBusy] = useState(false);

  const [statusFilter, setStatusFilter] = useState<'all' | ContentStatus>('all');
  const [encFilter, setEncFilter] = useState<string>('all');
  const [rightsFilter, setRightsFilter] = useState<'all' | RightsStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Editor modal / panel state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [draft, setDraft] = useState<BulkImportDraftEntry>(() => createBlankDraft('quran'));
  const [tagsText, setTagsText] = useState('');
  const [saving, setSaving] = useState(false);

  // Review drawer state
  const [inspectingEntry, setInspectingEntry] = useState<ContentEntryRecord | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [reviewBusy, setReviewBusy] = useState(false);

  const counts = useMemo(() => {
    return {
      total: allEntries.length,
      draft: allEntries.filter((e) => e.status === 'draft').length,
      in_review: allEntries.filter((e) => e.status === 'in_review').length,
      approved: allEntries.filter((e) => e.status === 'approved').length,
      published: allEntries.filter((e) => e.status === 'published').length,
      rejected: allEntries.filter((e) => e.status === 'rejected').length,
      needsPermission: allEntries.filter((e) => e.rightsStatus === 'needs_permission').length,
    };
  }, [allEntries]);

  const filteredEntries = useMemo(() => {
    const q = normalizeArabicText(searchQuery);
    return allEntries.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (encFilter !== 'all' && item.encyclopediaId !== encFilter) return false;
      if (rightsFilter !== 'all' && item.rightsStatus !== rightsFilter) return false;
      if (q) {
        const hay = normalizeArabicText(
          `${item.titleAr} ${item.titleEn || ''} ${item.bodyAr} ${item.sourceName} ${item.sourceAuthor || ''} ${item.tags.join(' ')}`
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [allEntries, statusFilter, encFilter, rightsFilter, searchQuery]);

  const openNewEntryForm = () => {
    const targetEnc = encFilter !== 'all' ? encFilter : 'quran';
    setEditingId(undefined);
    setDraft(createBlankDraft(targetEnc, isSuperAdmin));
    setTagsText('');
    setEditorOpen(true);
    setInspectingEntry(null);
  };

  const handleSeedFoundation = async () => {
    if (!isSuperAdmin) return;
    setBatchBusy(true);
    try {
      const res = await seedFoundationalCatalog();
      onNotify(
        'ok',
        isAr
          ? `تم حفظ ونشر ${res.savedCount} مادة تأسيسية موثّقة في قاعدة البيانات عبر جميع الموسوعات الـ ${ENCYCLOPEDIAS.length.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}! يمكنك تعديل أي مادة منها أو الإضافة عليها مباشرة.`
          : `Saved and published ${res.savedCount} verified foundational entries across all ${ENCYCLOPEDIAS.length} encyclopedias in Firestore!`
      );
    } catch (err) {
      onNotify('err', err instanceof Error ? err.message : 'Seed failed');
    } finally {
      setBatchBusy(false);
    }
  };

  const handlePublishAllReady = async () => {
    if (!isSuperAdmin) return;
    setBatchBusy(true);
    try {
      const res = await publishAllReadyEntries();
      onNotify(
        'ok',
        res.publishedCount > 0
          ? isAr
            ? `تم نشر ${res.publishedCount} مادة جاهزة للزوار بضغطة واحدة!`
            : `Published ${res.publishedCount} ready entries in one click!`
          : isAr
            ? 'جميع المواد الجاهزة منشورة بالفعل.'
            : 'All ready entries are already published.'
      );
    } catch (err) {
      onNotify('err', err instanceof Error ? err.message : 'Batch publish failed');
    } finally {
      setBatchBusy(false);
    }
  };

  const openEditEntryForm = (entry: ContentEntryRecord) => {
    setEditingId(entry.id);
    setDraft({
      encyclopediaId: entry.encyclopediaId,
      branchId: entry.branchId || '',
      knowledgeLayer: entry.knowledgeLayer,
      titleAr: entry.titleAr,
      titleEn: entry.titleEn || '',
      bodyAr: entry.bodyAr,
      bodyEn: entry.bodyEn || '',
      summaryAr: entry.summaryAr || '',
      summaryEn: entry.summaryEn || '',
      tags: entry.tags || [],
      sourceName: entry.sourceName,
      sourceAuthor: entry.sourceAuthor || '',
      sourceEdition: entry.sourceEdition || '',
      sourcePage: entry.sourcePage || '',
      sourceUrl: entry.sourceUrl || '',
      surahNumber: entry.surahNumber,
      surahNameAr: entry.surahNameAr,
      ayahNumber: entry.ayahNumber,
      ayahEndNumber: entry.ayahEndNumber,
      revelationType: entry.revelationType,
      juzNumber: entry.juzNumber,
      hadithNarrator: entry.hadithNarrator || '',
      hadithBook: entry.hadithBook || '',
      hadithNumber: entry.hadithNumber || '',
      hadithGrade: entry.hadithGrade,
      hadithGrader: entry.hadithGrader || '',
      commentatorName: entry.commentatorName || '',
      madhhabOrSchool: entry.madhhabOrSchool || '',
      rightsStatus: entry.rightsStatus,
      status: entry.status,
    });
    setTagsText((entry.tags || []).join('، '));
    setEditorOpen(true);
    setInspectingEntry(null);
  };

  const handleEncyclopediaChange = (nextEncId: string) => {
    const enc = ENCYCLOPEDIA_MAP[nextEncId];
    setDraft((prev) => ({
      ...prev,
      encyclopediaId: nextEncId,
      branchId: enc?.branches[0]?.id || '',
      knowledgeLayer:
        nextEncId === 'quran' || nextEncId === 'hadith' || nextEncId === 'adhkar'
          ? 'scripture'
          : nextEncId === 'tafsir'
            ? 'tafsir_commentary'
            : nextEncId === 'fiqh'
              ? 'fiqh_opinion'
              : prev.knowledgeLayer,
      hadithGrade: nextEncId === 'hadith' ? prev.hadithGrade || 'unverified' : prev.hadithGrade,
    }));
  };

  const handleSurahSelect = (surahNumStr: string) => {
    const num = Number.parseInt(surahNumStr, 10);
    if (!Number.isFinite(num) || num < 1 || num > 114) {
      setDraft((prev) => ({
        ...prev,
        surahNumber: undefined,
        surahNameAr: undefined,
        revelationType: undefined,
      }));
      return;
    }
    const meta = getSurahMeta(num);
    setDraft((prev) => ({
      ...prev,
      surahNumber: num,
      surahNameAr: meta?.nameAr,
      revelationType: meta?.revelationType,
      titleAr:
        !prev.titleAr && meta && prev.ayahNumber
          ? `سورة ${meta.nameAr} — الآية ${prev.ayahNumber}`
          : prev.titleAr,
    }));
  };

  const handleSaveEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEditor) return;

    // Quran strict ayah bounds check
    if (draft.encyclopediaId === 'quran') {
      const meta = getSurahMeta(draft.surahNumber);
      if (!meta) {
        onNotify('err', isAr ? 'يجب اختيار رقم السورة الصحيح (1–114) لعنصر القرآن الكريم.' : 'Please select a valid Surah (1–114).');
        return;
      }
      if (!draft.ayahNumber || draft.ayahNumber < 1 || draft.ayahNumber > meta.ayahCount) {
        onNotify(
          'err',
          isAr
            ? `رقم الآية غير صحيح لسورة ${meta.nameAr} (العدد المعتمد: ${meta.ayahCount} آية).`
            : `Invalid Ayah number for Surah ${meta.nameEn} (verified count: ${meta.ayahCount}).`
        );
        return;
      }
    }

    // Hadith grader check
    if (
      draft.encyclopediaId === 'hadith' &&
      draft.hadithGrade &&
      draft.hadithGrade !== 'unverified' &&
      !draft.hadithGrader?.trim()
    ) {
      onNotify(
        'err',
        isAr
          ? 'للأمانة الحديثية: يرجى كتابة اسم العالم أو الجهة التي حكمت على درجة الحديث (أو اختيار «غير متحقق منه»).'
          : 'Hadith rigor requires specifying who graded the Hadith (or selecting Unverified).'
      );
      return;
    }

    // Copyright gate check
    if (draft.rightsStatus === 'needs_permission' && draft.status === 'published') {
      onNotify(
        'err',
        isAr
          ? 'ممنوع نشر عنصر حالته «يحتاج إذناً» قبل الحصول على الإذن النظامي وتحديث حالة الحقوق.'
          : 'Cannot publish an item marked Needs Permission.'
      );
      return;
    }

    const parsedTags = tagsText
      .split(/[,،;|]/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 15);

    setSaving(true);
    try {
      await saveContentEntry({ ...draft, tags: parsedTags }, editingId);
      onNotify(
        'ok',
        editingId
          ? isAr
            ? 'تم تحديث العنصر الموسوعي وحفظه في سجل التدقيق.'
            : 'Entry updated and recorded in audit log.'
          : isAr
            ? 'تم إنشاء العنصر الموسوعي الموثّق بنجاح.'
            : 'Verified encyclopedia entry created successfully.'
      );
      setEditorOpen(false);
    } catch (err) {
      onNotify('err', err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleReviewDecision = async (decision: 'approved' | 'rejected') => {
    if (!inspectingEntry) return;
    setReviewBusy(true);
    try {
      await reviewContentEntry(inspectingEntry.id, decision, reviewNotes);
      onNotify(
        'ok',
        decision === 'approved'
          ? isAr
            ? 'تم اعتماد العنصر علمياً بنجاح.'
            : 'Entry scientifically approved.'
          : isAr
            ? 'تم إعادة العنصر مع ملاحظات المراجعة.'
            : 'Entry rejected with reviewer notes.'
      );
      setInspectingEntry(null);
      setReviewNotes('');
    } catch (err) {
      onNotify('err', err instanceof Error ? err.message : 'Review action failed');
    } finally {
      setReviewBusy(false);
    }
  };

  const handlePublishToggle = async (
    entry: ContentEntryRecord,
    nextStatus: 'published' | 'draft' | 'in_review'
  ) => {
    setReviewBusy(true);
    try {
      await setEntryPublishState(entry.id, nextStatus);
      onNotify(
        'ok',
        nextStatus === 'published'
          ? isAr
            ? 'تم نشر العنصر الموثّق للزوار الآن.'
            : 'Verified entry is now published to visitors.'
          : isAr
            ? 'تم تحديث حالة العنصر.'
            : 'Entry status updated.'
      );
      if (inspectingEntry?.id === entry.id) {
        setInspectingEntry(null);
      }
    } catch (err) {
      onNotify('err', err instanceof Error ? err.message : 'Status update failed');
    } finally {
      setReviewBusy(false);
    }
  };

  const handleDelete = async (entry: ContentEntryRecord) => {
    setReviewBusy(true);
    try {
      await deleteContentEntry(entry.id);
      onNotify('ok', isAr ? 'تم حذف العنصر وتسجيل العملية في سجل التدقيق.' : 'Entry deleted.');
      if (inspectingEntry?.id === entry.id) setInspectingEntry(null);
    } catch (err) {
      onNotify('err', err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setReviewBusy(false);
    }
  };

  const selectedEncObj = ENCYCLOPEDIA_MAP[draft.encyclopediaId];
  const selectedSurahMeta = getSurahMeta(draft.surahNumber);

  return (
    <div className="space-y-6">
      {/* KPI Overview Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { key: 'all' as const, labelAr: 'إجمالي العناصر', labelEn: 'Total', val: counts.total },
          { key: 'draft' as const, labelAr: 'مسودات', labelEn: 'Drafts', val: counts.draft },
          { key: 'in_review' as const, labelAr: 'قيد المراجعة', labelEn: 'In Review', val: counts.in_review },
          { key: 'approved' as const, labelAr: 'معتمد جاهز للنشر', labelEn: 'Approved', val: counts.approved },
          { key: 'published' as const, labelAr: 'منشور للزوار', labelEn: 'Published', val: counts.published },
          { key: 'rejected' as const, labelAr: 'مرفوض بملاحظات', labelEn: 'Rejected', val: counts.rejected },
        ].map((box) => (
          <button
            key={box.key}
            type="button"
            onClick={() => setStatusFilter(box.key)}
            className={`text-start p-3.5 rounded-xl border transition-colors cursor-pointer ${
              statusFilter === box.key
                ? 'border-[var(--zahed-gold)] bg-[var(--bg-surface-subtle)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
            }`}
          >
            <div className="text-2xl font-editorial font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
              {box.val}
            </div>
            <div className="text-xs text-[var(--text-secondary)] mt-0.5">
              {isAr ? box.labelAr : box.labelEn}
            </div>
          </button>
        ))}
      </div>

      {/* Action & Filter Bar */}
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {isAr
                ? `محتوى الموسوعات (${ENCYCLOPEDIAS.length.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])} قسماً رئيسياً) ومسار المراجعة العلمية`
                : `${ENCYCLOPEDIAS.length} Encyclopedias Content & Scholarly Review`}
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              {isAr
                ? 'لا يظهر للزوار إلا المحتوى الموثّق المنشور ذو الحقوق الواضحة. مسار العمل: مسودة ← قيد المراجعة ← معتمد ← منشور.'
                : 'Only published, rights-cleared, source-attributed entries appear to visitors.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isSuperAdmin && (
              <>
                <button
                  type="button"
                  disabled={batchBusy}
                  onClick={handleSeedFoundation}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--zahed-gold)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <BookOpenCheck className="w-3.5 h-3.5" />
                  <span>
                    {batchBusy
                      ? isAr
                        ? 'جاري الحفظ...'
                        : 'Saving...'
                      : isAr
                        ? `حفظ الأساس المعتمد للـ ${ENCYCLOPEDIAS.length.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])} موسوعة`
                        : `Seed ${ENCYCLOPEDIAS.length}-Encyclopedia Foundation`}
                  </span>
                </button>
                {counts.draft + counts.in_review + counts.approved > 0 && (
                  <button
                    type="button"
                    disabled={batchBusy}
                    onClick={handlePublishAllReady}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-xs font-semibold text-emerald-800 dark:text-emerald-200 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>
                      {isAr ? 'نشر جميع الجاهز بضغطة واحدة' : 'Publish All Ready'}
                    </span>
                  </button>
                )}
              </>
            )}
            <button
              type="button"
              onClick={() => loadStaffEntries()}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5 hover:border-[var(--accent-gold)] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{isAr ? 'تحديث' : 'Refresh'}</span>
            </button>
            {isEditor && (
              <button
                type="button"
                onClick={openNewEntryForm}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isAr ? 'إضافة ونشر مادة جديدة' : 'Add New Entry'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-[var(--border-hairline)]">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'ابحث بالعنوان أو النص أو المصدر...' : 'Search title, text, source...'}
              className="w-full min-h-[40px] ps-9 pe-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
            />
          </div>

          <select
            value={encFilter}
            onChange={(e) => setEncFilter(e.target.value)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
          >
            <option value="all">
              {isAr
                ? `كل الموسوعات (${ENCYCLOPEDIAS.length.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])})`
                : `All ${ENCYCLOPEDIAS.length} Encyclopedias`}
            </option>
            {ENCYCLOPEDIAS.map((enc) => (
              <option key={enc.id} value={enc.id}>
                {enc.order}. {enc.shortTitle[lang]}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | ContentStatus)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
          >
            <option value="all">{isAr ? 'كل حالات المراجعة' : 'All Review States'}</option>
            {(['draft', 'in_review', 'approved', 'published', 'rejected'] as ContentStatus[]).map(
              (st) => (
                <option key={st} value={st}>
                  {STATUS_META[st][lang]}
                </option>
              )
            )}
          </select>

          <select
            value={rightsFilter}
            onChange={(e) => setRightsFilter(e.target.value as 'all' | RightsStatus)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm text-[var(--text-primary)]"
          >
            <option value="all">
              {isAr
                ? `كل حالات الحقوق (${counts.needsPermission} مقفول)`
                : `All Rights (${counts.needsPermission} blocked)`}
            </option>
            {(['owned', 'licensed', 'public_domain', 'needs_permission'] as RightsStatus[]).map(
              (r) => (
                <option key={r} value={r}>
                  {RIGHTS_META[r][lang]}
                </option>
              )
            )}
          </select>
        </div>
      </div>

      {/* MANUAL ENTRY FORM */}
      {editorOpen && isEditor && (
        <form
          onSubmit={handleSaveEntry}
          className="rounded-2xl border-2 border-[var(--zahed-gold)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-6"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
            <div>
              <h3 className="font-editorial text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                {editingId
                  ? isAr
                    ? 'تعديل عنصر موسوعي موثّق'
                    : 'Edit Verified Entry'
                  : isAr
                    ? 'نموذج إدخال عنصر موسوعي جديد (بمصدر موثّق)'
                    : 'New Verified Encyclopedia Entry'}
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {isAr
                  ? 'ممنوع كتابة آيات أو أحاديث من الذاكرة — انقل النص بدقة من المصدر الموثّق واذكر بياناته كاملة.'
                  : 'Never write scripture from memory — enter text strictly from verified attributed sources.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 1. Placement & Knowledge Layer */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr
                  ? `الموسوعة (من الموسوعات الـ ${ENCYCLOPEDIAS.length.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])}) *`
                  : 'Encyclopedia *'}
              </span>
              <select
                value={draft.encyclopediaId}
                onChange={(e) => handleEncyclopediaChange(e.target.value)}
                required
                className="w-full min-h-[42px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
              >
                {ENCYCLOPEDIAS.map((enc) => (
                  <option key={enc.id} value={enc.id}>
                    {enc.order}. {enc.title[lang]}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'القسم / الفرع' : 'Branch / Section'}
              </span>
              <select
                value={draft.branchId || ''}
                onChange={(e) => setDraft({ ...draft, branchId: e.target.value })}
                className="w-full min-h-[42px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
              >
                <option value="">{isAr ? '— عام داخل الموسوعة —' : '— General —'}</option>
                {(selectedEncObj?.branches || []).map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title[lang]}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'الطبقة المعرفية *' : 'Knowledge Layer *'}
              </span>
              <select
                value={draft.knowledgeLayer}
                onChange={(e) =>
                  setDraft({ ...draft, knowledgeLayer: e.target.value as KnowledgeLayerId })
                }
                className="w-full min-h-[42px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
              >
                {LAYER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt[lang]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Specialized Fields: QURAN */}
          {(draft.encyclopediaId === 'quran' || draft.encyclopediaId === 'tafsir') && (
            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 space-y-3">
              <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {isAr
                  ? 'بيانات السورة والآية (متحقق من جدول السور الـ ١١٤ و٦٢٣٦ آية)'
                  : 'Surah & Ayah Reference (Validated against 114 Surahs / 6,236 Ayahs)'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <label className="space-y-1 block sm:col-span-2">
                  <span className="text-xs text-[var(--text-secondary)]">
                    {isAr ? 'السورة (1–114)' : 'Surah (1–114)'}
                  </span>
                  <select
                    value={draft.surahNumber || ''}
                    onChange={(e) => handleSurahSelect(e.target.value)}
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                  >
                    <option value="">{isAr ? '— اختر السورة —' : '— Select Surah —'}</option>
                    {QURAN_SURAHS.map((s) => (
                      <option key={s.number} value={s.number}>
                        {s.number}. {s.nameAr} ({s.nameEn}) — {s.ayahCount} {isAr ? 'آية' : 'ayahs'}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 block">
                  <span className="text-xs text-[var(--text-secondary)]">
                    {isAr
                      ? `رقم الآية${selectedSurahMeta ? ` (1–${selectedSurahMeta.ayahCount})` : ''}`
                      : `Ayah #${selectedSurahMeta ? ` (1–${selectedSurahMeta.ayahCount})` : ''}`}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={selectedSurahMeta?.ayahCount || 286}
                    value={draft.ayahNumber ?? ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        ayahNumber: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-xs text-[var(--text-secondary)]">
                    {isAr ? 'الجزء (1–30)' : 'Juz (1–30)'}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={draft.juzNumber ?? ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        juzNumber: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Specialized Fields: HADITH */}
          {(draft.encyclopediaId === 'hadith' || draft.encyclopediaId === 'adhkar') && (
            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 space-y-3">
              <div className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {isAr
                  ? 'بطاقة التوثيق الحديثي (ممنوع التخمين — اذكر درجة الحديث ومن حكم عليها)'
                  : 'Hadith Provenance Card (Zero-Guessing Policy)'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="space-y-1 block">
                  <span className="text-xs text-[var(--text-secondary)]">
                    {isAr ? 'الصحابي الراوي' : 'Narrator'}
                  </span>
                  <input
                    type="text"
                    value={draft.hadithNarrator || ''}
                    onChange={(e) => setDraft({ ...draft, hadithNarrator: e.target.value })}
                    placeholder={isAr ? 'مثال: عمر بن الخطاب رضي الله عنه' : 'e.g. Umar ibn al-Khattab'}
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-xs text-[var(--text-secondary)]">
                    {isAr ? 'الكتاب والباب' : 'Book & Chapter'}
                  </span>
                  <input
                    type="text"
                    value={draft.hadithBook || ''}
                    onChange={(e) => setDraft({ ...draft, hadithBook: e.target.value })}
                    placeholder={isAr ? 'مثال: كتاب بدء الوحي' : 'e.g. Book of Revelation'}
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-xs text-[var(--text-secondary)]">
                    {isAr ? 'رقم الحديث' : 'Hadith Number'}
                  </span>
                  <input
                    type="text"
                    value={draft.hadithNumber || ''}
                    onChange={(e) => setDraft({ ...draft, hadithNumber: e.target.value })}
                    placeholder="1"
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-xs text-[var(--text-secondary)]">
                    {isAr ? 'درجة الحديث' : 'Authenticity Grade'}
                  </span>
                  <select
                    value={draft.hadithGrade || 'unverified'}
                    onChange={(e) =>
                      setDraft({ ...draft, hadithGrade: e.target.value as HadithGrade })
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                  >
                    {HADITH_GRADE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt[lang]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 block sm:col-span-2">
                  <span className="text-xs text-[var(--text-secondary)]">
                    {isAr ? 'من حكم على الحديث (العالم / الجهة) *' : 'Grading Authority / Scholar *'}
                  </span>
                  <input
                    type="text"
                    value={draft.hadithGrader || ''}
                    onChange={(e) => setDraft({ ...draft, hadithGrader: e.target.value })}
                    placeholder={
                      isAr
                        ? 'مثال: رواه البخاري ومسلم (متفق عليه) / صححه الألباني'
                        : 'e.g. Authenticated by Al-Bukhari & Muslim'
                    }
                    className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Specialized Fields: TAFSIR / FIQH / LIBRARY */}
          {(draft.encyclopediaId === 'tafsir' ||
            draft.encyclopediaId === 'fiqh' ||
            draft.encyclopediaId === 'library') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 block">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr ? 'اسم المفسر / الشارح / المؤلف المنسوب له القول' : 'Commentator / Named Scholar'}
                </span>
                <input
                  type="text"
                  value={draft.commentatorName || ''}
                  onChange={(e) => setDraft({ ...draft, commentatorName: e.target.value })}
                  placeholder={isAr ? 'مثال: الإمام ابن كثير / الإمام الطبري' : 'e.g. Ibn Kathir'}
                  className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr ? 'المذهب الفقهي أو المدرسة العلمية' : 'School / Madhhab'}
                </span>
                <input
                  type="text"
                  value={draft.madhhabOrSchool || ''}
                  onChange={(e) => setDraft({ ...draft, madhhabOrSchool: e.target.value })}
                  placeholder={isAr ? 'مثال: متفق عليه / المذاهب الأربعة / تفسير بالمأثور' : 'e.g. Consensus / Four Schools'}
                  className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                />
              </label>
            </div>
          )}

          {/* 2. Bilingual Title & Body (Strictly Separated) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'العنوان بالعربية *' : 'Arabic Title *'}
              </span>
              <input
                type="text"
                required
                maxLength={240}
                value={draft.titleAr}
                onChange={(e) => setDraft({ ...draft, titleAr: e.target.value })}
                className="w-full min-h-[42px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'العنوان بالإنجليزية (اختياري)' : 'English Title (Optional)'}
              </span>
              <input
                type="text"
                dir="ltr"
                maxLength={240}
                value={draft.titleEn || ''}
                onChange={(e) => setDraft({ ...draft, titleEn: e.target.value })}
                className="w-full min-h-[42px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'النص العربي الموثّق *' : 'Verified Arabic Text *'}
              </span>
              <textarea
                required
                rows={6}
                maxLength={40000}
                value={draft.bodyAr}
                onChange={(e) => setDraft({ ...draft, bodyAr: e.target.value })}
                className="w-full p-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] leading-relaxed"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'الترجمة أو النص الإنجليزي (منفصل تماماً عن النص العربي)' : 'English Translation / Text (Kept Separate)'}
              </span>
              <textarea
                dir="ltr"
                rows={6}
                maxLength={40000}
                value={draft.bodyEn || ''}
                onChange={(e) => setDraft({ ...draft, bodyEn: e.target.value })}
                className="w-full p-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] leading-relaxed"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'ملخص مختصر للبطاقة والبحث (عربي)' : 'Short Arabic Summary'}
              </span>
              <input
                type="text"
                maxLength={800}
                value={draft.summaryAr || ''}
                onChange={(e) => setDraft({ ...draft, summaryAr: e.target.value })}
                className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'الوسوم (مفصولة بفاصلة ، حتى ١٥ وسماً)' : 'Tags (comma-separated, up to 15)'}
              </span>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder={isAr ? 'الرحمة، التدبر، السكينة' : 'mercy, reflection, serenity'}
                className="w-full min-h-[40px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
              />
            </label>
          </div>

          {/* 3. Mandatory Source Attribution */}
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
              <BookOpenCheck className="w-4 h-4" />
              <span>
                {isAr ? 'بطاقة المصدر الموثّق (إلزامية لكل عنصر)' : 'Verified Source Card (Mandatory)'}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <label className="space-y-1 block">
                <span className="text-xs text-[var(--text-secondary)]">
                  {isAr ? 'اسم المصدر / الكتاب *' : 'Source Name *'}
                </span>
                <input
                  type="text"
                  required
                  maxLength={240}
                  value={draft.sourceName}
                  onChange={(e) => setDraft({ ...draft, sourceName: e.target.value })}
                  placeholder={isAr ? 'مثال: مصحف المدينة / صحيح البخاري / تفسير ابن كثير' : 'e.g. Sahih al-Bukhari'}
                  className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                />
              </label>

              <label className="space-y-1 block">
                <span className="text-xs text-[var(--text-secondary)]">
                  {isAr ? 'المؤلف / العالم' : 'Author'}
                </span>
                <input
                  type="text"
                  maxLength={180}
                  value={draft.sourceAuthor || ''}
                  onChange={(e) => setDraft({ ...draft, sourceAuthor: e.target.value })}
                  className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                />
              </label>

              <label className="space-y-1 block">
                <span className="text-xs text-[var(--text-secondary)]">
                  {isAr ? 'الطبعة / المحقق / الناشر' : 'Edition / Verifier'}
                </span>
                <input
                  type="text"
                  maxLength={180}
                  value={draft.sourceEdition || ''}
                  onChange={(e) => setDraft({ ...draft, sourceEdition: e.target.value })}
                  className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                />
              </label>

              <label className="space-y-1 block">
                <span className="text-xs text-[var(--text-secondary)]">
                  {isAr ? 'الجزء والصفحة' : 'Volume & Page'}
                </span>
                <input
                  type="text"
                  maxLength={120}
                  value={draft.sourcePage || ''}
                  onChange={(e) => setDraft({ ...draft, sourcePage: e.target.value })}
                  placeholder={isAr ? 'مثال: ج ١ ص ٤٥' : 'Vol. 1, p. 45'}
                  className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                />
              </label>

              <label className="space-y-1 block sm:col-span-2">
                <span className="text-xs text-[var(--text-secondary)]">
                  {isAr ? 'رابط المصدر الموثّق (اختياري)' : 'Reference URL (Optional)'}
                </span>
                <input
                  type="url"
                  dir="ltr"
                  maxLength={500}
                  value={draft.sourceUrl || ''}
                  onChange={(e) => setDraft({ ...draft, sourceUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full min-h-[40px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                />
              </label>
            </div>
          </div>

          {/* 4. Rights Status & Workflow State */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'حالة حقوق الملكية *' : 'Copyright Status *'}
              </span>
              <select
                value={draft.rightsStatus}
                onChange={(e) => {
                  const nextRights = e.target.value as RightsStatus;
                  setDraft((prev) => ({
                    ...prev,
                    rightsStatus: nextRights,
                    status:
                      nextRights === 'needs_permission' && prev.status === 'published'
                        ? 'draft'
                        : prev.status,
                  }));
                }}
                className="w-full min-h-[42px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
              >
                {(['owned', 'licensed', 'public_domain', 'needs_permission'] as RightsStatus[]).map(
                  (r) => (
                    <option key={r} value={r}>
                      {RIGHTS_META[r][lang]}
                    </option>
                  )
                )}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'حالة المسار والمراجعة *' : 'Workflow Status *'}
              </span>
              <select
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value as ContentStatus })}
                className="w-full min-h-[42px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
              >
                <option value="draft">{STATUS_META.draft[lang]}</option>
                <option value="in_review">{STATUS_META.in_review[lang]}</option>
                {isSuperAdmin && <option value="approved">{STATUS_META.approved[lang]}</option>}
                {isSuperAdmin && draft.rightsStatus !== 'needs_permission' && (
                  <option value="published">{STATUS_META.published[lang]}</option>
                )}
              </select>
            </label>
          </div>

          {draft.rightsStatus === 'needs_permission' && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
              <Lock className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                {isAr
                  ? 'حماية الحقوق مفعّلة: لا يمكن نشر هذا العنصر للزوار طالما حالته «يحتاج إذناً» — الحظر مفروض برمجياً وداخل قواعد قاعدة البيانات.'
                  : 'Copyright lock active: Publishing is blocked both in UI and in Firestore security rules while Rights Status is Needs Permission.'}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[42px] px-6 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>
                {saving
                  ? isAr
                    ? 'جاري الحفظ...'
                    : 'Saving...'
                  : editingId
                    ? isAr
                      ? 'حفظ التعديلات'
                      : 'Save Changes'
                    : isAr
                      ? 'حفظ العنصر الموثّق'
                      : 'Save Verified Entry'}
              </span>
            </button>
          </div>
        </form>
      )}

      {/* REVIEW & INSPECTION PANEL */}
      {inspectingEntry && (
        <div className="rounded-2xl border-2 border-[var(--zahed-petrol)] dark:border-[var(--zahed-gold)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`px-2.5 py-0.5 rounded-lg border font-semibold ${STATUS_META[inspectingEntry.status].cls}`}
                >
                  {STATUS_META[inspectingEntry.status][lang]}
                </span>
                <span className="text-[var(--text-muted)]">
                  {ENCYCLOPEDIA_MAP[inspectingEntry.encyclopediaId]?.title[lang] ||
                    inspectingEntry.encyclopediaId}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--text-secondary)]">
                  {RIGHTS_META[inspectingEntry.rightsStatus][lang]}
                </span>
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {inspectingEntry.titleAr}
              </h3>
              {inspectingEntry.titleEn && (
                <p className="text-sm text-[var(--text-secondary)]" dir="ltr">
                  {inspectingEntry.titleEn}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setInspectingEntry(null)}
              className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--text-muted)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 space-y-4">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? 'النص العربي' : 'Arabic Text'}
                </div>
                <p className="text-base leading-loose text-[var(--text-primary)] whitespace-pre-wrap">
                  {inspectingEntry.bodyAr}
                </p>
              </div>
              {inspectingEntry.bodyEn && (
                <div
                  dir="ltr"
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2"
                >
                  <div className="text-xs font-semibold text-[var(--text-muted)]">
                    English Translation / Text
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] whitespace-pre-wrap">
                    {inspectingEntry.bodyEn}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-3 text-xs">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                <div className="font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                  {isAr ? 'بطاقة المصدر والتوثيق' : 'Source Provenance'}
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">{isAr ? 'المصدر: ' : 'Source: '}</span>
                  <strong className="text-[var(--text-primary)]">{inspectingEntry.sourceName}</strong>
                </div>
                {inspectingEntry.sourceAuthor && (
                  <div>
                    <span className="text-[var(--text-muted)]">{isAr ? 'المؤلف: ' : 'Author: '}</span>
                    <span>{inspectingEntry.sourceAuthor}</span>
                  </div>
                )}
                {inspectingEntry.sourceEdition && (
                  <div>
                    <span className="text-[var(--text-muted)]">{isAr ? 'الطبعة: ' : 'Edition: '}</span>
                    <span>{inspectingEntry.sourceEdition}</span>
                  </div>
                )}
                {inspectingEntry.sourcePage && (
                  <div>
                    <span className="text-[var(--text-muted)]">{isAr ? 'الصفحة: ' : 'Page: '}</span>
                    <span>{inspectingEntry.sourcePage}</span>
                  </div>
                )}
                {inspectingEntry.surahNumber && (
                  <div>
                    <span className="text-[var(--text-muted)]">{isAr ? 'السورة/الآية: ' : 'Surah/Ayah: '}</span>
                    <span>
                      {inspectingEntry.surahNameAr || inspectingEntry.surahNumber} :{' '}
                      {inspectingEntry.ayahNumber}
                    </span>
                  </div>
                )}
                {inspectingEntry.hadithGrade && (
                  <div>
                    <span className="text-[var(--text-muted)]">{isAr ? 'درجة الحديث: ' : 'Grade: '}</span>
                    <strong>
                      {HADITH_GRADE_OPTIONS.find((g) => g.value === inspectingEntry.hadithGrade)?.[
                        lang
                      ] || inspectingEntry.hadithGrade}
                    </strong>
                    {inspectingEntry.hadithGrader && (
                      <div className="mt-0.5 text-[var(--text-secondary)]">
                        {isAr ? 'حكم به: ' : 'Grader: '}
                        {inspectingEntry.hadithGrader}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-1.5">
                <div className="font-bold text-[var(--text-primary)]">
                  {isAr ? 'سجل المسؤولية والمراجعة' : 'Accountability'}
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">{isAr ? 'أدخله: ' : 'Entered by: '}</span>
                  <span>{inspectingEntry.authorName || inspectingEntry.authorEmail}</span>
                </div>
                {inspectingEntry.reviewerName && (
                  <div>
                    <span className="text-[var(--text-muted)]">{isAr ? 'راجعه: ' : 'Reviewed by: '}</span>
                    <span>{inspectingEntry.reviewerName}</span>
                  </div>
                )}
                {inspectingEntry.approvedAt && (
                  <div>
                    <span className="text-[var(--text-muted)]">{isAr ? 'تاريخ الاعتماد: ' : 'Approved at: '}</span>
                    <span dir="ltr">{inspectingEntry.approvedAt.slice(0, 10)}</span>
                  </div>
                )}
                {inspectingEntry.reviewerNotes && (
                  <div className="pt-2 border-t border-[var(--border-hairline)] text-amber-800 dark:text-amber-200">
                    <strong>{isAr ? 'ملاحظات المراجع: ' : 'Reviewer Notes: '}</strong>
                    {inspectingEntry.reviewerNotes}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Reviewer Controls */}
          {isReviewer && (
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-4 space-y-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {isAr
                    ? 'ملاحظات المراجع العلمي (إلزامية عند الرفض واختيارية عند الاعتماد)'
                    : 'Scholarly Reviewer Notes (Required on reject)'}
                </span>
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  placeholder={
                    isAr
                      ? 'اكتب سبب الرفض أو ملاحظة التوثيق المطلوبة...'
                      : 'Write verification feedback or required corrections...'
                  }
                  className="w-full p-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={reviewBusy}
                    onClick={() => handleReviewDecision('approved')}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-sky-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isAr ? 'اعتماد علمي' : 'Approve'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={reviewBusy}
                    onClick={() => handleReviewDecision('rejected')}
                    className="min-h-[40px] px-4 py-2 rounded-xl border border-rose-500/50 bg-rose-500/10 text-rose-800 dark:text-rose-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>{isAr ? 'رفض مع ملاحظات' : 'Reject with Notes'}</span>
                  </button>
                </div>

                {isSuperAdmin && (
                  <div className="flex flex-wrap items-center gap-2">
                    {inspectingEntry.status !== 'published' ? (
                      <button
                        type="button"
                        disabled={reviewBusy || inspectingEntry.rightsStatus === 'needs_permission'}
                        onClick={() => handlePublishToggle(inspectingEntry, 'published')}
                        className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                        title={
                          inspectingEntry.rightsStatus === 'needs_permission'
                            ? isAr
                              ? 'ممنوع النشر لأن حالة الحقوق يحتاج إذناً'
                              : 'Blocked: Needs Permission'
                            : undefined
                        }
                      >
                        <Globe className="w-4 h-4" />
                        <span>{isAr ? 'نشر للزوار الآن' : 'Publish Live'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={reviewBusy}
                        onClick={() => handlePublishToggle(inspectingEntry, 'draft')}
                        className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
                      >
                        {isAr ? 'إلغاء النشر (إعادة للمسودة)' : 'Unpublish'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ENTRIES LIST */}
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="px-4 sm:px-5 py-3 border-b border-[var(--border-hairline)] flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" />
            <span>
              {isAr
                ? `المعروض: ${filteredEntries.length} من أصل ${allEntries.length} عنصر`
                : `Showing ${filteredEntries.length} of ${allEntries.length} entries`}
            </span>
          </span>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <ShieldAlert className="w-8 h-8 text-[var(--zahed-gold)] mx-auto" />
            <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
              {isAr ? 'لا توجد عناصر مطابقة بعد' : 'No matching entries yet'}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto">
              {isAr
                ? 'ابدأ بإضافة عنصر موثّق يدوياً من الزر أعلاه، أو انتقل إلى تبويب «الاستيراد الجماعي والمصادر» لرفع ملفات CSV / Excel / JSON / نص للقرآن أو الحديث أو التفسير.'
                : 'Add a verified entry manually above or use the Bulk Import & Sources tab to upload CSV, Excel, JSON, or TXT datasets.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]">
            {filteredEntries.map((entry) => {
              const enc = ENCYCLOPEDIA_MAP[entry.encyclopediaId];
              const isBlocked = entry.rightsStatus === 'needs_permission';
              return (
                <div
                  key={entry.id}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[var(--bg-canvas)]/50 transition-colors"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-md border font-semibold ${STATUS_META[entry.status].cls}`}
                      >
                        {STATUS_META[entry.status][lang]}
                      </span>
                      <span className="font-semibold text-[var(--accent-secondary)]">
                        {enc?.shortTitle[lang] || entry.encyclopediaId}
                      </span>
                      {entry.surahNumber && (
                        <span className="text-[var(--text-muted)] tabular-nums">
                          ({entry.surahNameAr || entry.surahNumber}:{entry.ayahNumber})
                        </span>
                      )}
                      {isBlocked && (
                        <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300 font-semibold">
                          <Lock className="w-3 h-3" />
                          <span>{isAr ? 'يحتاج إذناً' : 'Needs Permission'}</span>
                        </span>
                      )}
                    </div>

                    <h4 className="font-editorial text-base sm:text-lg font-bold text-[var(--text-primary)] break-words leading-snug">
                      {entry.titleAr}
                    </h4>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                      <span>
                        {isAr ? 'المصدر:' : 'Source:'}{' '}
                        <strong className="text-[var(--text-secondary)]">{entry.sourceName}</strong>
                      </span>
                      {entry.hadithGrade && (
                        <span>
                          · {isAr ? 'الدرجة:' : 'Grade:'}{' '}
                          {HADITH_GRADE_OPTIONS.find((g) => g.value === entry.hadithGrade)?.[lang]}
                        </span>
                      )}
                      {entry.reviewerName && (
                        <span>
                          · {isAr ? 'المراجع:' : 'Reviewer:'} {entry.reviewerName}
                        </span>
                      )}
                    </div>

                    {entry.status === 'rejected' && entry.reviewerNotes && (
                      <div className="text-xs text-rose-700 dark:text-rose-300 flex items-start gap-1.5 pt-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{entry.reviewerNotes}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setInspectingEntry(entry);
                        setReviewNotes(entry.reviewerNotes || '');
                        setEditorOpen(false);
                      }}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isAr ? 'فحص ومراجعة' : 'Review'}</span>
                    </button>

                    {isEditor && (
                      <button
                        type="button"
                        onClick={() => openEditEntryForm(entry)}
                        className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <FileEdit className="w-3.5 h-3.5" />
                        <span>{isAr ? 'تعديل' : 'Edit'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => navigate({ view: 'entry', id: entry.id })}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{isAr ? 'الصفحة' : 'Open'}</span>
                    </button>

                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDelete(entry)}
                        aria-label={isAr ? 'حذف' : 'Delete'}
                        className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg border border-rose-500/30 text-rose-700 dark:text-rose-300 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
