import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Copy,
  DatabaseBackup,
  Download,
  Eye,
  EyeOff,
  FileEdit,
  FileSpreadsheet,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  ListTree,
  MessageSquareQuote,
  MousePointerClick,
  Palette,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldAlert,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  type Timestamp,
} from 'firebase/firestore';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import {
  DEFAULT_CMS_MENU,
  DEFAULT_CMS_THEME,
  useCms,
} from '../context/CmsContext';
import { useContent } from '../context/ContentContext';
import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { HUMAN_EDITORIAL_DRAFTS, type EditorialCopyDraft } from '../data/editorialDrafts';
import { db } from '../lib/firebase';
import { CmsActionButton, CmsBlocksRenderer } from '../components/CmsBlocksRenderer';
import { AdminBlockEditor } from '../components/admin/AdminBlockEditor';
import { AdminAnalyticsPanel } from '../components/admin/AdminAnalyticsPanel';
import { AdminContentManager } from '../components/admin/AdminContentManager';
import { AdminBulkImportPanel } from '../components/admin/AdminBulkImportPanel';
import { AdminChatbotPanel } from '../components/admin/AdminChatbotPanel';
import type {
  AdminTab,
  AuditLogRecord,
  CmsBackupPayload,
  CmsButtonColor,
  CmsButtonConfig,
  CmsButtonIcon,
  CmsButtonVariant,
  CmsPageRecord,
  CmsSiteSettings,
  ContentStatus,
  EncyclopediaGroupId,
  Language,
  RightsStatus,
} from '../types/zahed';

const STATUS_LABELS: Record<ContentStatus, { ar: string; en: string }> = {
  draft: { ar: 'مسودة', en: 'Draft' },
  in_review: { ar: 'قيد المراجعة', en: 'In Review' },
  approved: { ar: 'معتمد', en: 'Approved' },
  published: { ar: 'منشور', en: 'Published' },
  rejected: { ar: 'مرفوض بملاحظات', en: 'Rejected' },
};

const RIGHTS_LABELS: Record<RightsStatus, { ar: string; en: string }> = {
  owned: { ar: 'مملوك للموسوعة', en: 'Owned' },
  licensed: { ar: 'مرخّص', en: 'Licensed' },
  public_domain: { ar: 'ملكية عامة', en: 'Public Domain' },
  needs_permission: { ar: 'يحتاج إذناً (ممنوع نشره)', en: 'Needs Permission (Publish Blocked)' },
};

const FONT_DISPLAY_AR_OPTIONS = [
  { label: 'Amiri (الافتراضي الرسمي)', value: '"Amiri", Georgia, serif' },
  { label: 'IBM Plex Sans Arabic', value: '"IBM Plex Sans Arabic", system-ui, sans-serif' },
  { label: 'System Serif', value: 'Georgia, serif' },
];

const FONT_BODY_AR_OPTIONS = [
  { label: 'IBM Plex Sans Arabic (الافتراضي الرسمي)', value: '"IBM Plex Sans Arabic", system-ui, -apple-system, sans-serif' },
  { label: 'Amiri', value: '"Amiri", Georgia, serif' },
  { label: 'System Sans', value: 'system-ui, -apple-system, sans-serif' },
];

const FONT_DISPLAY_EN_OPTIONS = [
  { label: 'Cormorant Garamond (Official Default)', value: '"Cormorant Garamond", Georgia, serif' },
  { label: 'Plus Jakarta Sans', value: '"Plus Jakarta Sans", system-ui, sans-serif' },
  { label: 'Georgia Serif', value: 'Georgia, serif' },
];

const FONT_BODY_EN_OPTIONS = [
  { label: 'Plus Jakarta Sans (Official Default)', value: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif' },
  { label: 'System UI Sans', value: 'system-ui, -apple-system, sans-serif' },
];

function formatTs(val: unknown): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  const ts = val as Timestamp;
  if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return '';
}

interface AdminCmsPageProps {
  initialTab?: AdminTab;
}

export const AdminCmsPage: React.FC<AdminCmsPageProps> = ({ initialTab }) => {
  const { lang, t, navigate } = useApp();
  const { authReady, user, role, isVerified, isSuperAdmin, isStaff } = useAuth();
  const {
    settings,
    allPages,
    mediaLibrary,
    revisions,
    loadStaffCmsData,
    saveSiteSettings,
    saveCmsPage,
    reviewCmsPage,
    deleteCmsPage,
    restoreRevision,
    uploadCompressedMedia,
    deleteMediaItem,
    exportCmsBackup,
    importCmsBackup,
  } = useCms();
  const { allEntries, publishedEntries } = useContent();

  const isAr = lang === 'ar';
  const isEditor = isVerified && (role === 'super_admin' || role === 'editor');
  const isReviewer = isVerified && (role === 'super_admin' || role === 'reviewer');

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab || 'overview');
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Page Builder state
  const [editingPage, setEditingPage] = useState<CmsPageRecord | null>(null);
  const [editLang, setEditLang] = useState<Language>('ar');
  const [showLivePreview, setShowLivePreview] = useState(false);
  const [reviewerNotesInput, setReviewerNotesInput] = useState('');

  // Settings drafts (Theme, Menu, Global Buttons)
  const [settingsDraft, setSettingsDraft] = useState<CmsSiteSettings>(settings);

  // Media upload state
  const [mediaAltAr, setMediaAltAr] = useState('');
  const [mediaAltEn, setMediaAltEn] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Backup import preview state
  const [importPreview, setImportPreview] = useState<CmsBackupPayload | null>(null);

  // Audit logs state
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [auditLoading, setAuditLoading] = useState(false);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  useEffect(() => {
    if (isEditor || isReviewer) {
      loadStaffCmsData();
    }
  }, [isEditor, isReviewer, loadStaffCmsData]);

  const loadAuditLogs = useCallback(async () => {
    if (!isSuperAdmin) return;
    setAuditLoading(true);
    try {
      const snap = await getDocs(
        query(collection(db, 'audit_logs'), orderBy('createdAt', 'desc'), limit(60))
      );
      setAuditLogs(
        snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            actorUid: String(data.actorUid || ''),
            actorEmail: String(data.actorEmail || ''),
            actorRole: (data.actorRole as AuditLogRecord['actorRole']) || 'super_admin',
            action: String(data.action || ''),
            targetCollection: String(data.targetCollection || ''),
            targetId: String(data.targetId || ''),
            summary: String(data.summary || ''),
            createdAt: formatTs(data.createdAt),
          };
        })
      );
    } finally {
      setAuditLoading(false);
    }
  }, [isSuperAdmin]);

  useEffect(() => {
    if (activeTab === 'audit' && isSuperAdmin) {
      loadAuditLogs();
    }
  }, [activeTab, isSuperAdmin, loadAuditLogs]);

  // Ordered encyclopedias for Menu Manager (declared before early returns per Rules of Hooks)
  const orderedEncyclopedias = useMemo(() => {
    const orderList = settingsDraft.menu.encyclopediaOrder;
    const byId = new Map(ENCYCLOPEDIAS.map((e) => [e.id, e]));
    const result = orderList
      .map((id) => byId.get(id))
      .filter((x): x is (typeof ENCYCLOPEDIAS)[number] => Boolean(x));
    ENCYCLOPEDIAS.forEach((e) => {
      if (!result.some((r) => r.id === e.id)) result.push(e);
    });
    return result;
  }, [settingsDraft.menu.encyclopediaOrder]);

  const notify = (type: 'ok' | 'err', text: string) => {
    setBanner({ type, text });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // ACCESS GUARD
  // =========================================================================
  if (!authReady) {
    return (
      <div className="max-w-3xl mx-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
        {isAr ? 'جاري التحقق من صلاحيات لوحة التحكم...' : 'Verifying admin session...'}
      </div>
    );
  }

  if (!user || !isVerified || !isStaff) {
    return (
      <div className="max-w-xl mx-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center space-y-4">
        <ShieldAlert className="w-10 h-10 text-[var(--zahed-gold-deep)] dark:text-[var(--zahed-gold)] mx-auto" />
        <h1 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
          {isAr ? 'لوحة التحكم محمية بصلاحيات الإدارة' : 'Admin CMS Requires Staff Access'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {isAr
            ? 'هذه الصفحة مخصصة للمسؤول الأعلى ومديري المحتوى والمراجعين المعتمدين فقط، ومحمية بقواعد قاعدة البيانات على السيرفر.'
            : 'This workspace is restricted to verified Super Admins, Content Editors, and Scholarly Reviewers, enforced server-side in Firestore rules.'}
        </p>
        <button
          type="button"
          onClick={() => navigate({ view: 'account' })}
          className="min-h-[44px] px-6 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-semibold cursor-pointer"
        >
          {isAr ? 'الانتقال إلى صفحة الدخول / الحساب' : 'Go to Sign In / Account'}
        </button>
      </div>
    );
  }

  // =========================================================================
  // PAGE BUILDER HELPERS
  // =========================================================================
  const openOrCreatePageEditor = (
    pageType: 'home' | 'encyclopedia' | 'custom',
    targetId?: string
  ) => {
    setShowLivePreview(false);

    if (pageType === 'home') {
      const existing = allPages.find((p) => p.pageType === 'home');
      if (existing) {
        setEditingPage(existing);
        return;
      }
      setEditingPage({
        id: 'page_home',
        slug: 'home',
        pageType: 'home',
        titleAr: t.home.heroHeadline,
        titleEn: 'Verified Islamic & Human Knowledge, Structured with Reverence',
        subtitleAr: t.home.heroLead,
        subtitleEn:
          'Al-Zahid brings twenty-one structured encyclopedias together under a transparent scholarly methodology.',
        missionAr: '',
        missionEn: '',
        blocks: [],
        buttons: [],
        order: 0,
        showInNav: false,
        status: 'draft',
        rightsStatus: 'owned',
        authorId: user.uid,
      });
      return;
    }

    if (pageType === 'encyclopedia' && targetId) {
      const existing = allPages.find(
        (p) => p.pageType === 'encyclopedia' && p.encyclopediaId === targetId
      );
      if (existing) {
        setEditingPage(existing);
        return;
      }
      const enc = ENCYCLOPEDIA_MAP[targetId];
      if (!enc) return;
      setEditingPage({
        id: `page_enc_${enc.id}`,
        slug: enc.id,
        pageType: 'encyclopedia',
        encyclopediaId: enc.id,
        titleAr: enc.title.ar,
        titleEn: enc.title.en,
        subtitleAr: enc.subtitle.ar,
        subtitleEn: enc.subtitle.en,
        missionAr: enc.mission.ar,
        missionEn: enc.mission.en,
        blocks: [],
        buttons: [],
        order: enc.order,
        showInNav: true,
        status: 'draft',
        rightsStatus: enc.id === 'tafsir' ? 'licensed' : 'owned',
        authorId: user.uid,
      });
      return;
    }

    // New custom page
    const stamp = Date.now().toString(36);
    setEditingPage({
      id: `page_custom_${stamp}`,
      slug: `page-${stamp}`,
      pageType: 'custom',
      titleAr: 'صفحة مخصصة جديدة',
      titleEn: 'New Custom Page',
      subtitleAr: 'وصف قصير للصفحة الجديدة',
      subtitleEn: 'Short subtitle for the new page',
      missionAr: '',
      missionEn: '',
      blocks: [],
      buttons: [],
      order: allPages.length + 1,
      showInNav: true,
      status: 'draft',
      rightsStatus: 'owned',
      authorId: user.uid,
    });
  };

  const handleSaveEditingPage = async (overrideStatus?: ContentStatus) => {
    if (!editingPage || !isEditor) return;
    const targetStatus = overrideStatus || editingPage.status;

    if (targetStatus === 'published' && editingPage.rightsStatus === 'needs_permission') {
      notify(
        'err',
        isAr
          ? 'ممنوع نشر صفحة حالتها الحقوقية «يحتاج إذناً». يرجى تعديل حالة الحقوق بعد الحصول على الإذن أولاً.'
          : 'Cannot publish a page marked "Needs Permission". Update copyright status once cleared.'
      );
      return;
    }

    setBusy(true);
    try {
      const toSave: CmsPageRecord = { ...editingPage, status: targetStatus };
      await saveCmsPage(
        toSave,
        `حفظ الصفحة: ${toSave.titleAr} (${STATUS_LABELS[targetStatus].ar})`
      );
      setEditingPage(toSave);
      notify(
        'ok',
        isAr
          ? `تم حفظ الصفحة «${toSave.titleAr}» بحالة «${STATUS_LABELS[targetStatus].ar}» مع حفظ نسخة سابقة للتراجع.`
          : `Saved "${toSave.titleEn || toSave.titleAr}" as "${STATUS_LABELS[targetStatus].en}" with a rollback revision.`
      );
    } catch {
      notify(
        'err',
        isAr ? 'تعذّر حفظ الصفحة. تحقق من الصلاحيات والحقول.' : 'Failed to save page.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleApplyEditorialDraft = async (
    draft: EditorialCopyDraft,
    publishDirectly: boolean
  ) => {
    if (!isEditor) return;
    const existing = allPages.find(
      (p) =>
        (draft.targetType === 'home' && p.pageType === 'home') ||
        (draft.targetType === 'encyclopedia' && p.encyclopediaId === draft.encyclopediaId)
    );

    const nextPage: CmsPageRecord = {
      id:
        existing?.id ||
        (draft.targetType === 'home' ? 'page_home' : `page_enc_${draft.encyclopediaId}`),
      slug: draft.slug,
      pageType: draft.targetType,
      encyclopediaId: draft.encyclopediaId,
      titleAr: draft.proposedTitleAr,
      titleEn: draft.proposedTitleEn,
      subtitleAr: draft.proposedSubtitleAr,
      subtitleEn: draft.proposedSubtitleEn,
      missionAr: draft.proposedMissionAr,
      missionEn: draft.proposedMissionEn,
      blocks: existing?.blocks || [],
      buttons: existing?.buttons || [],
      order: existing?.order || (draft.encyclopediaId ? ENCYCLOPEDIA_MAP[draft.encyclopediaId]?.order || 1 : 0),
      showInNav: existing?.showInNav ?? true,
      status: publishDirectly && isSuperAdmin ? 'published' : 'draft',
      rightsStatus: existing?.rightsStatus || 'owned',
      authorId: existing?.authorId || user.uid,
    };

    if (!publishDirectly) {
      setEditingPage(nextPage);
      setActiveTab('pages');
      notify(
        'ok',
        isAr
          ? `تم فتح مسودة «${draft.pageLabelAr}» في المحرر للمراجعة والتعديل قبل الحفظ.`
          : `Loaded draft for "${draft.pageLabelEn}" in editor for review.`
      );
      return;
    }

    setBusy(true);
    try {
      await saveCmsPage(nextPage, `اعتماد ونشر الصياغة المحسّنة: ${draft.pageLabelAr}`);
      notify(
        'ok',
        isAr
          ? `تم اعتماد ونشر الصياغة الإنسانية الجديدة لصفحة «${draft.pageLabelAr}» مباشرة!`
          : `Approved and published refined copy for "${draft.pageLabelEn}"!`
      );
    } finally {
      setBusy(false);
    }
  };

  // =========================================================================
  // GLOBAL SETTINGS HELPERS (VISUALS, MENUS, GLOBAL BUTTONS)
  // =========================================================================
  const handleSaveSettings = async (label: string) => {
    if (!isEditor) return;
    setBusy(true);
    try {
      await saveSiteSettings(settingsDraft, label);
      notify(
        'ok',
        isAr
          ? `تم حفظ الإعدادات وتطبيقها على الموسوعة بنجاح (مع حفظ نسخة للتراجع).`
          : `Settings saved and applied live (revision snapshot recorded).`
      );
    } catch {
      notify('err', isAr ? 'تعذّر حفظ الإعدادات.' : 'Failed to save settings.');
    } finally {
      setBusy(false);
    }
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !isEditor) return;
    setBusy(true);
    try {
      const rec = await uploadCompressedMedia(file, mediaAltAr, mediaAltEn);
      setMediaAltAr('');
      setMediaAltEn('');
      notify(
        'ok',
        isAr
          ? `تم ضغط الصورة تلقائياً (${rec.originalKB} KB ← ${rec.compressedKB} KB) وإضافتها لمكتبة الوسائط.`
          : `Auto-compressed image (${rec.originalKB} KB → ${rec.compressedKB} KB) and added to Media Library.`
      );
    } catch {
      notify('err', isAr ? 'تعذّر رفع الصورة.' : 'Image upload failed.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const handleExportJson = () => {
    const payload = exportCmsBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `al-zahid-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify(
      'ok',
      isAr
        ? 'تم تصدير النسخة الاحتياطية الكاملة بصيغة JSON بنجاح.'
        : 'Full CMS JSON backup exported successfully.'
    );
  };

  const handleImportFileRead = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}')) as CmsBackupPayload;
        if (!parsed || typeof parsed !== 'object' || (!parsed.settings && !Array.isArray(parsed.pages))) {
          notify('err', isAr ? 'ملف JSON غير صالح.' : 'Invalid CMS backup JSON.');
          return;
        }
        setImportPreview(parsed);
      } catch {
        notify('err', isAr ? 'تعذّر قراءة ملف JSON.' : 'Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmImport = async () => {
    if (!importPreview || !isSuperAdmin) return;
    setBusy(true);
    try {
      const count = await importCmsBackup(importPreview);
      setImportPreview(null);
      notify(
        'ok',
        isAr
          ? `تم استيراد ${count} عنصراً من النسخة الاحتياطية بنجاح!`
          : `Imported ${count} items from JSON backup successfully!`
      );
    } catch {
      notify('err', isAr ? 'فشل استيراد النسخة الاحتياطية.' : 'Failed to import JSON backup.');
    } finally {
      setBusy(false);
    }
  };



  const moveMenuEnc = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    const ids = orderedEncyclopedias.map((e) => e.id);
    if (target < 0 || target >= ids.length) return;
    const [item] = ids.splice(index, 1);
    ids.splice(target, 0, item);
    setSettingsDraft((prev) => ({
      ...prev,
      menu: { ...prev.menu, encyclopediaOrder: ids },
    }));
  };

  const toggleHideEnc = (id: string) => {
    setSettingsDraft((prev) => {
      const hidden = new Set(prev.menu.hiddenEncyclopediaIds);
      if (hidden.has(id)) hidden.delete(id);
      else hidden.add(id);
      return {
        ...prev,
        menu: { ...prev.menu, hiddenEncyclopediaIds: Array.from(hidden) },
      };
    });
  };

  const moveGroupOrder = (index: number, delta: -1 | 1) => {
    const groups = [...settingsDraft.menu.groupOrder];
    const target = index + delta;
    if (target < 0 || target >= groups.length) return;
    const [item] = groups.splice(index, 1);
    groups.splice(target, 0, item);
    setSettingsDraft((prev) => ({
      ...prev,
      menu: { ...prev.menu, groupOrder: groups as EncyclopediaGroupId[] },
    }));
  };

  // Clean 5-Pillar Admin Architecture (No more overwhelming 15-tab wall!)
  type AdminPillarId = 'home' | 'content' | 'assistant' | 'design' | 'security';

  const pillars: Array<{
    id: AdminPillarId;
    ar: string;
    en: string;
    icon: React.ReactNode;
    defaultTab: AdminTab;
    subTabs: Array<{ id: AdminTab; ar: string; en: string; icon: React.ReactNode; superOnly?: boolean }>;
  }> = [
    {
      id: 'home',
      ar: 'الرئيسية',
      en: 'Home',
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
      defaultTab: 'overview',
      subTabs: [{ id: 'overview', ar: 'نظرة عامة', en: 'Overview', icon: <LayoutDashboard className="w-4 h-4 shrink-0" /> }],
    },
    {
      id: 'content',
      ar: 'الموسوعات',
      en: 'Content',
      icon: <BookOpenCheck className="w-4 h-4 shrink-0" />,
      defaultTab: 'entries',
      subTabs: [
        { id: 'entries', ar: 'المواد والنشر', en: 'Entries & Publish', icon: <BookOpenCheck className="w-4 h-4 shrink-0" /> },
        { id: 'import', ar: 'استيراد ملفات', en: 'Bulk Import', icon: <FileSpreadsheet className="w-4 h-4 shrink-0" /> },
      ],
    },
    {
      id: 'assistant',
      ar: 'اسأل الزاهد',
      en: 'Ask Al-Zahid',
      icon: <MessageSquareQuote className="w-4 h-4 shrink-0" />,
      defaultTab: 'chatbot',
      subTabs: [{ id: 'chatbot', ar: 'اسأل الزاهد', en: 'Ask Al-Zahid', icon: <MessageSquareQuote className="w-4 h-4 shrink-0" /> }],
    },
    {
      id: 'design',
      ar: 'الشكل والموقع',
      en: 'Design',
      icon: <Palette className="w-4 h-4 shrink-0" />,
      defaultTab: 'visuals',
      subTabs: [
        { id: 'visuals', ar: 'الألوان والشعار', en: 'Theme & Logo', icon: <Palette className="w-4 h-4 shrink-0" /> },
        { id: 'menus', ar: 'القوائم', en: 'Menus', icon: <ListTree className="w-4 h-4 shrink-0" /> },
        { id: 'media', ar: 'مكتبة الصور', en: 'Media', icon: <ImageIcon className="w-4 h-4 shrink-0" /> },
        { id: 'pages', ar: 'الصفحات', en: 'Pages', icon: <FileEdit className="w-4 h-4 shrink-0" /> },
        { id: 'buttons', ar: 'الأزرار', en: 'Buttons', icon: <MousePointerClick className="w-4 h-4 shrink-0" /> },
        { id: 'drafts', ar: 'مسودات', en: 'Drafts', icon: <BookOpenCheck className="w-4 h-4 shrink-0" /> },
      ],
    },
    {
      id: 'security',
      ar: 'الأعضاء والأمان',
      en: 'Members',
      icon: <BarChart3 className="w-4 h-4 shrink-0" />,
      defaultTab: isSuperAdmin ? 'analytics' : 'revisions',
      subTabs: [
        { id: 'analytics', ar: 'التحليلات', en: 'Analytics', icon: <BarChart3 className="w-4 h-4 shrink-0" />, superOnly: true },
        { id: 'members', ar: 'الأعضاء', en: 'Members', icon: <Users className="w-4 h-4 shrink-0" />, superOnly: true },
        { id: 'revisions', ar: 'التراجع', en: 'Undo', icon: <History className="w-4 h-4 shrink-0" /> },
        { id: 'backup', ar: 'نسخة احتياطية', en: 'Backup', icon: <DatabaseBackup className="w-4 h-4 shrink-0" />, superOnly: true },
        { id: 'audit', ar: 'السجل', en: 'Audit Log', icon: <ClipboardList className="w-4 h-4 shrink-0" />, superOnly: true },
      ],
    },
  ];

  const activePillar =
    pillars.find((p) => p.subTabs.some((st) => st.id === activeTab)) || pillars[0];
  const visibleSubTabs = activePillar.subTabs.filter((tb) => !tb.superOnly || isSuperAdmin);

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Clean, Effortless 5-Pillar Admin Header */}
      <section className="zahed-geo-surface rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[var(--accent-secondary)]">
              {isAr ? 'موسوعة الزاهد للمعرفة الإسلامية' : 'Al-Zahid Islamic Knowledge Encyclopedia'}
            </p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
              {isAr ? 'لوحة الإدارة' : 'Admin Panel'}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => loadStaffCmsData()}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'تحديث' : 'Refresh'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer"
            >
              {isAr ? 'فتح الموقع للزوار' : 'View Live Site'}
            </button>
          </div>
        </div>

        {/* 5 Primary Clear Pillars (Crisp, Full-Text, Never Clipped!) */}
        <div role="tablist" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {pillars.map((pillar, idx) => {
            const isCurrent = pillar.id === activePillar.id;
            const spanLastOnMobile = idx === pillars.length - 1 ? 'col-span-2 sm:col-span-1' : '';
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => {
                  setActiveTab(pillar.defaultTab);
                  setBanner(null);
                }}
                className={`min-h-[44px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-center leading-tight transition-colors cursor-pointer ${spanLastOnMobile} ${
                  isCurrent
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-xs'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {pillar.icon}
                <span>{isAr ? pillar.ar : pillar.en}</span>
              </button>
            );
          })}
        </div>

        {/* Contextual Sub-Bar (only shown when the chosen pillar has multiple tools) */}
        {visibleSubTabs.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[var(--border-hairline)]">
            {visibleSubTabs.map((tb) => {
              const active = activeTab === tb.id;
              return (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tb.id);
                    setBanner(null);
                  }}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-gold)]/20 border border-[var(--zahed-gold)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] font-bold'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tb.icon}
                  <span>{isAr ? tb.ar : tb.en}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Feedback Banner */}
      {banner && (
        <div
          role={banner.type === 'err' ? 'alert' : 'status'}
          className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium ${
            banner.type === 'ok'
              ? 'border-[var(--status-approved)]/40 bg-[var(--bg-surface)] text-[var(--status-approved)]'
              : 'border-[var(--status-alert)]/40 bg-[var(--bg-surface)] text-[var(--status-alert)]'
          }`}
        >
          {banner.text}
        </div>
      )}

      {activeTab === 'entries' && <AdminContentManager onNotify={notify} />}

      {activeTab === 'import' && <AdminBulkImportPanel onNotify={notify} />}

      {activeTab === 'chatbot' && (
        <AdminChatbotPanel
          onNotify={notify}
          onJumpToEntries={() => setActiveTab('entries')}
        />
      )}

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1">
              <div className="text-xs text-[var(--text-muted)]">
                {isAr ? 'المواد المنشورة للزوار' : 'Published Entries'}
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {publishedEntries.length}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1">
              <div className="text-xs text-[var(--text-muted)]">
                {isAr ? 'المواد المحفوظة في قاعدتك' : 'Entries in Your Database'}
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {allEntries.length}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1">
              <div className="text-xs text-[var(--text-muted)]">
                {isAr ? 'الصور المضغوطة المحفوظة' : 'Compressed Media Assets'}
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {mediaLibrary.length}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1">
              <div className="text-xs text-[var(--text-muted)]">
                {isAr ? 'نسخ التراجع المتاحة' : 'Saved Rollback Revisions'}
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {revisions.length}
              </div>
            </div>
          </div>

          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {isAr ? 'ماذا تريد أن تفعل الآن؟ (خطوة واحدة فقط)' : 'What Would You Like to Do Now?'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  tab: 'entries' as AdminTab,
                  arTitle: 'إضافة وتعديل مواد الموسوعات',
                  enTitle: 'Add & Edit Encyclopedia Entries',
                  arDesc: 'أضف مقالاً أو حديثاً أو تفسيراً وانشره فوراً في أي موسوعة.',
                  enDesc: 'Create, edit, or publish verified content across all 21 encyclopedias.',
                },
                {
                  tab: 'chatbot' as AdminTab,
                  arTitle: 'إدارة «اسأل الزاهد»',
                  enTitle: 'Manage Ask Al-Zahid',
                  arDesc: 'راجع أسئلة الزوار، وعدّل قاموس العامية المصرية ورسائل الترحيب.',
                  enDesc: 'Review unanswered visitor questions, glossary terms, and welcome copy.',
                },
                {
                  tab: 'visuals' as AdminTab,
                  arTitle: 'تغيير الألوان والخطوط والصور',
                  enTitle: 'Customize Theme, Menus & Media',
                  arDesc: 'تحكّم في الشعار والألوان وترتيب القوائم ومكتبة الصور بسهولة.',
                  enDesc: 'Adjust logo, colors, sidebar order, pages, and compressed images.',
                },
                ...(isSuperAdmin
                  ? [
                      {
                        tab: 'analytics' as AdminTab,
                        arTitle: 'الأعضاء وتحليلات الزوار',
                        enTitle: 'Members & Visitor Analytics',
                        arDesc: 'تابع عدد الزيارات والنقرات والأعضاء المسجلين والنسخ الاحتياطي.',
                        enDesc: 'View visitor demographics, clicks, registered members, and backups.',
                      },
                    ]
                  : [
                      {
                        tab: 'import' as AdminTab,
                        arTitle: 'استيراد ملفات جماعي',
                        enTitle: 'Bulk File Import',
                        arDesc: 'ارفع ملفات بيانات كاملة للموسوعات بخطوة واحدة.',
                        enDesc: 'Import structured content files with automatic verification.',
                      },
                    ]),
              ].map((card) => (
                <button
                  key={card.tab}
                  type="button"
                  onClick={() => setActiveTab(card.tab)}
                  className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] transition-colors space-y-1.5 cursor-pointer"
                >
                  <div className="font-bold text-sm text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                    {isAr ? card.arTitle : card.enTitle}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isAr ? card.arDesc : card.enDesc}
                  </p>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =====================================================================
          TAB: PAGES & VISUAL BLOCK BUILDER
          ===================================================================== */}
      {activeTab === 'pages' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left column: Page Selector */}
          <aside className="lg:col-span-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                {isAr ? 'صفحات الموسوعة' : 'Site Pages'}
              </h2>
              {isEditor && (
                <button
                  type="button"
                  onClick={() => openOrCreatePageEditor('custom')}
                  className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isAr ? 'صفحة جديدة' : 'New Page'}</span>
                </button>
              )}
            </div>

            {/* Home Page */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-[var(--text-muted)]">
                {isAr ? 'الصفحة الرئيسية' : 'Main Landing'}
              </div>
              <button
                type="button"
                onClick={() => openOrCreatePageEditor('home')}
                className={`w-full text-start px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between cursor-pointer ${
                  editingPage?.pageType === 'home'
                    ? 'border-[var(--accent-gold)] bg-[var(--bg-surface-subtle)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span>{isAr ? 'الصفحة الرئيسية (الزاهد)' : 'Home Page (Al-Zahid)'}</span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {allPages.find((p) => p.pageType === 'home')
                    ? STATUS_LABELS[allPages.find((p) => p.pageType === 'home')!.status][lang]
                    : isAr
                      ? 'افتراضي'
                      : 'Default'}
                </span>
              </button>
            </div>

            {/* Custom Pages */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-[var(--text-muted)]">
                {isAr ? 'الصفحات المخصصة المضافة' : 'Custom Pages'}
              </div>
              {allPages.filter((p) => p.pageType === 'custom').length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] px-1">
                  {isAr ? 'لم تُنشأ صفحات مخصصة بعد.' : 'No custom pages yet.'}
                </p>
              ) : (
                <div className="space-y-1">
                  {allPages
                    .filter((p) => p.pageType === 'custom')
                    .map((cp) => (
                      <div
                        key={cp.id}
                        className={`flex items-center justify-between gap-1 px-3 py-2 rounded-xl border text-xs ${
                          editingPage?.id === cp.id
                            ? 'border-[var(--accent-gold)] bg-[var(--bg-surface-subtle)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setEditingPage(cp)}
                          className="flex-1 text-start font-semibold truncate cursor-pointer"
                        >
                          {isAr ? cp.titleAr : cp.titleEn || cp.titleAr}
                        </button>
                        <span className="text-[10px] text-[var(--text-muted)] shrink-0">
                          {STATUS_LABELS[cp.status][lang]}
                        </span>
                        {isSuperAdmin && (
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteCmsPage(cp.id);
                              if (editingPage?.id === cp.id) setEditingPage(null);
                              notify('ok', isAr ? 'تم حذف الصفحة.' : 'Page deleted.');
                            }}
                            title={isAr ? 'حذف الصفحة' : 'Delete page'}
                            className="p-1 text-[var(--status-alert)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* 21 Encyclopedias */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-[var(--text-muted)]">
                {isAr ? 'صفحات الهبوط للموسوعات الـ ٢١' : '21 Encyclopedia Landing Pages'}
              </div>
              <div className="max-h-80 overflow-y-auto space-y-1 pe-1">
                {ENCYCLOPEDIAS.map((enc) => {
                  const cmsRec = allPages.find(
                    (p) => p.pageType === 'encyclopedia' && p.encyclopediaId === enc.id
                  );
                  return (
                    <button
                      key={enc.id}
                      type="button"
                      onClick={() => openOrCreatePageEditor('encyclopedia', enc.id)}
                      className={`w-full text-start px-3 py-2 rounded-lg border text-xs flex items-center justify-between gap-2 cursor-pointer ${
                        editingPage?.encyclopediaId === enc.id
                          ? 'border-[var(--accent-gold)] bg-[var(--bg-surface-subtle)] font-bold'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span className="truncate">
                        {String(enc.order).padStart(2, '0')}. {enc.shortTitle[lang]}
                      </span>
                      {cmsRec && (
                        <span className="text-[10px] text-[var(--accent-secondary)] shrink-0">
                          {STATUS_LABELS[cmsRec.status][lang]}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right column: Active Page Editor + Live Preview */}
          <div className="lg:col-span-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
            {!editingPage ? (
              <div className="py-12 text-center space-y-3">
                <FileEdit className="w-8 h-8 text-[var(--text-muted)] mx-auto" />
                <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                  {isAr ? 'اختر صفحة من القائمة لتعديلها أو أنشئ صفحة جديدة' : 'Select a page to edit or create a new one'}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                  {isAr
                    ? 'يمكنك تعديل العربية والإنجليزية بشكل منفصل، إضافة كتل مرئية (فيديو، صور، بطاقات، أسئلة شائعة، عدّاد...)، ومعاينة النتيجة قبل النشر.'
                    : 'Edit Arabic & English separately, assemble visual blocks (video, images, cards, FAQ, counters), and preview live before publishing.'}
                </p>
              </div>
            ) : (
              <>
                {/* Editor Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2">
                    <div className="inline-flex rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-0.5 text-xs">
                      <button
                        type="button"
                        onClick={() => setEditLang('ar')}
                        className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                          editLang === 'ar'
                            ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        العربية (AR)
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditLang('en')}
                        className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                          editLang === 'en'
                            ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        English (EN)
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowLivePreview((p) => !p)}
                      className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                        showLivePreview
                          ? 'border-[var(--accent-gold)] bg-[var(--zahed-gold)]/20 text-[var(--text-primary)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>
                        {showLivePreview
                          ? isAr
                            ? 'العودة للتحرير'
                            : 'Back to Edit'
                          : isAr
                            ? 'معاينة مباشرة قبل النشر'
                            : 'Live Preview'}
                      </span>
                    </button>
                  </div>

                  {isEditor && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleSaveEditingPage('draft')}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{isAr ? 'حفظ كمسودة' : 'Save Draft'}</span>
                      </button>
                      {!isSuperAdmin && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleSaveEditingPage('in_review')}
                          className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-[var(--zahed-olive)] text-[var(--zahed-ivory)] text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          {isAr ? 'إرسال للمراجعة' : 'Submit for Review'}
                        </button>
                      )}
                      {isSuperAdmin && (
                        <button
                          type="button"
                          disabled={busy || editingPage.rightsStatus === 'needs_permission'}
                          onClick={() => handleSaveEditingPage('published')}
                          className="min-h-[36px] px-4 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{isAr ? 'حفظ ونشر للزوار' : 'Save & Publish'}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Live Preview Panel */}
                {showLivePreview ? (
                  <div
                    dir={editLang === 'ar' ? 'rtl' : 'ltr'}
                    className="rounded-2xl border-2 border-dashed border-[var(--accent-gold)] bg-[var(--bg-canvas)] p-5 sm:p-7 space-y-6"
                  >
                    <div className="text-xs font-bold text-[var(--accent-secondary)]">
                      {isAr
                        ? `معاينة مباشرة (${editLang === 'ar' ? 'العربية' : 'الإنجليزية'}) — الحالة: ${STATUS_LABELS[editingPage.status].ar}`
                        : `Live Preview (${editLang.toUpperCase()}) — Status: ${STATUS_LABELS[editingPage.status].en}`}
                    </div>
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-3">
                      <h2 className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                        {editLang === 'ar' ? editingPage.titleAr : editingPage.titleEn || editingPage.titleAr}
                      </h2>
                      {(editingPage.subtitleAr || editingPage.subtitleEn) && (
                        <p className="text-base text-[var(--accent-secondary)] dark:text-[var(--zahed-sand)]">
                          {editLang === 'ar'
                            ? editingPage.subtitleAr
                            : editingPage.subtitleEn || editingPage.subtitleAr}
                        </p>
                      )}
                      {(editingPage.missionAr || editingPage.missionEn) && (
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed pt-2 border-t border-[var(--border-hairline)]">
                          {editLang === 'ar'
                            ? editingPage.missionAr
                            : editingPage.missionEn || editingPage.missionAr}
                        </p>
                      )}
                    </div>
                    <CmsBlocksRenderer blocks={editingPage.blocks} previewLang={editLang} />
                  </div>
                ) : (
                  <div className="space-y-5">
                    {/* Metadata & Workflow Status + Rights Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                          {isAr ? 'الرابط الثابت (Slug)' : 'URL Slug'}
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          disabled={editingPage.pageType !== 'custom'}
                          value={editingPage.slug}
                          onChange={(e) =>
                            setEditingPage({
                              ...editingPage,
                              slug: e.target.value.replace(/[^a-zA-Z0-9_\-]/g, '-').toLowerCase(),
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs disabled:opacity-60"
                        />
                        {editingPage.pageType === 'custom' && (
                          <div className="text-[10px] text-[var(--text-muted)] font-mono" dir="ltr">
                            #/page/{editingPage.slug}
                          </div>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                          {isAr ? 'حالة الحقوق الملكية' : 'Copyright Status'}
                        </label>
                        <select
                          value={editingPage.rightsStatus}
                          onChange={(e) =>
                            setEditingPage({
                              ...editingPage,
                              rightsStatus: e.target.value as RightsStatus,
                            })
                          }
                          className="w-full px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                        >
                          {(['owned', 'licensed', 'public_domain', 'needs_permission'] as RightsStatus[]).map(
                            (r) => (
                              <option key={r} value={r}>
                                {RIGHTS_LABELS[r][lang]}
                              </option>
                            )
                          )}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                          {isAr ? 'الترتيب والظهور في القائمة' : 'Order & Sidebar Visibility'}
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min={0}
                            max={999}
                            value={editingPage.order}
                            onChange={(e) =>
                              setEditingPage({ ...editingPage, order: Number(e.target.value) || 0 })
                            }
                            className="w-20 px-2.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                          />
                          <label className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                            <input
                              type="checkbox"
                              checked={editingPage.showInNav}
                              onChange={(e) =>
                                setEditingPage({ ...editingPage, showInNav: e.target.checked })
                              }
                            />
                            <span>{isAr ? 'إظهار بالقائمة' : 'In Nav'}</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Title, Subtitle, Mission (AR or EN separately) */}
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[var(--text-secondary)]">
                          {editLang === 'ar' ? 'العنوان الرئيسي (بالعربية)' : 'Main Heading (English)'}
                        </label>
                        <input
                          type="text"
                          dir={editLang === 'ar' ? 'rtl' : 'ltr'}
                          value={editLang === 'ar' ? editingPage.titleAr : editingPage.titleEn}
                          onChange={(e) =>
                            setEditingPage(
                              editLang === 'ar'
                                ? { ...editingPage, titleAr: e.target.value }
                                : { ...editingPage, titleEn: e.target.value }
                            )
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[var(--text-secondary)]">
                          {editLang === 'ar' ? 'العنوان الفرعي / المقدمة (بالعربية)' : 'Subtitle / Lead (English)'}
                        </label>
                        <textarea
                          rows={2}
                          dir={editLang === 'ar' ? 'rtl' : 'ltr'}
                          value={editLang === 'ar' ? editingPage.subtitleAr : editingPage.subtitleEn}
                          onChange={(e) =>
                            setEditingPage(
                              editLang === 'ar'
                                ? { ...editingPage, subtitleAr: e.target.value }
                                : { ...editingPage, subtitleEn: e.target.value }
                            )
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[var(--text-secondary)]">
                          {editLang === 'ar' ? 'رسالة الصفحة / النبذة التعريفية (بالعربية)' : 'Page Mission / Intro (English)'}
                        </label>
                        <textarea
                          rows={3}
                          dir={editLang === 'ar' ? 'rtl' : 'ltr'}
                          value={editLang === 'ar' ? editingPage.missionAr : editingPage.missionEn}
                          onChange={(e) =>
                            setEditingPage(
                              editLang === 'ar'
                                ? { ...editingPage, missionAr: e.target.value }
                                : { ...editingPage, missionEn: e.target.value }
                            )
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
                        />
                      </div>
                    </div>

                    {/* Visual Block Builder */}
                    <div className="pt-3 border-t border-[var(--border-hairline)] space-y-3">
                      <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                        {isAr ? 'محرر الكتل الاحترافي (Page Block Builder)' : 'Visual Block Builder'}
                      </h3>
                      <AdminBlockEditor
                        blocks={editingPage.blocks}
                        onChange={(nextBlocks) =>
                          setEditingPage({ ...editingPage, blocks: nextBlocks })
                        }
                        editLang={editLang}
                      />
                    </div>

                    {/* Reviewer Decision Panel */}
                    {isReviewer && allPages.some((p) => p.id === editingPage.id) && (
                      <div className="pt-4 border-t border-[var(--border-hairline)] rounded-xl bg-[var(--bg-canvas)] p-4 space-y-3">
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          {isAr ? 'لوحة المراجع العلمي (اعتماد / رفض بملاحظات):' : 'Scholarly Reviewer Decision:'}
                        </div>
                        <input
                          type="text"
                          value={reviewerNotesInput}
                          onChange={(e) => setReviewerNotesInput(e.target.value)}
                          placeholder={isAr ? 'ملاحظات المراجعة (اختياري)...' : 'Review notes (optional)...'}
                          className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={async () => {
                              setBusy(true);
                              try {
                                await reviewCmsPage(editingPage.id, 'approved', reviewerNotesInput);
                                setEditingPage({ ...editingPage, status: 'approved' });
                                notify('ok', isAr ? 'تم اعتماد الصفحة بنجاح.' : 'Page approved.');
                              } finally {
                                setBusy(false);
                              }
                            }}
                            className="px-3.5 py-1.5 rounded-lg bg-[var(--status-approved)] text-white text-xs font-semibold cursor-pointer"
                          >
                            {isAr ? 'اعتماد الصفحة' : 'Approve'}
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={async () => {
                              setBusy(true);
                              try {
                                await reviewCmsPage(editingPage.id, 'rejected', reviewerNotesInput);
                                setEditingPage({ ...editingPage, status: 'rejected' });
                                notify('ok', isAr ? 'تم رفض المسودة مع حفظ الملاحظات.' : 'Page rejected with notes.');
                              } finally {
                                setBusy(false);
                              }
                            }}
                            className="px-3.5 py-1.5 rounded-lg border border-[var(--status-alert)] text-[var(--status-alert)] text-xs font-semibold cursor-pointer"
                          >
                            {isAr ? 'رفض مع ملاحظات' : 'Reject with Notes'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB: HUMAN EDITORIAL COPY DRAFTS (REQUIREMENT #10)
          ===================================================================== */}
      {activeTab === 'drafts' && (
        <section className="space-y-5">
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-6 space-y-2">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
              {isAr
                ? 'مسودات تحسين أسلوب الكتابة (بانتظار اعتمادك)'
                : 'Human Editorial Copy Drafts (Awaiting Approval)'}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {isAr
                ? 'أعدنا صياغة نصوص الواجهة والترحيب لعدد من صفحات الهبوط الأساسية بأسلوب إنساني راقٍ وقصير ودافئ (دون أي اختراع لنص شرعي). كلها محفوظة كـ «مسودة» ولا تظهر للزوار إلا بعد اعتمادك الصريح.'
                : 'Warm, concise, human Arabic & English introductory copy drafts (zero religious text fabrication). All are marked Draft and never appear publicly until you approve them.'}
            </p>
          </div>

          <div className="space-y-4">
            {HUMAN_EDITORIAL_DRAFTS.map((draft) => (
              <article
                key={draft.id}
                className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
                  <div>
                    <span className="text-[11px] font-bold text-[var(--status-review)]">
                      {isAr ? 'مسودة جاهزة للمراجعة' : 'DRAFT FOR REVIEW'}
                    </span>
                    <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
                      {isAr ? draft.pageLabelAr : draft.pageLabelEn}
                    </h3>
                  </div>
                  {isEditor && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleApplyEditorialDraft(draft, false)}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold cursor-pointer"
                      >
                        {isAr ? 'فتح في المحرر للتعديل' : 'Open in Editor'}
                      </button>
                      {isSuperAdmin && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleApplyEditorialDraft(draft, true)}
                          className="min-h-[36px] px-4 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          {isAr ? 'اعتماد ونشر هذه الصياغة' : 'Approve & Publish'}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-2" dir="rtl">
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)]">النص العربي المقترح</div>
                    <div className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                      {draft.proposedTitleAr}
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">{draft.proposedSubtitleAr}</p>
                    <p className="text-xs text-[var(--text-muted)] pt-1 border-t border-[var(--border-hairline)]">
                      {draft.proposedMissionAr}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-2" dir="ltr">
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)]">Proposed English Copy</div>
                    <div className="font-editorial text-lg font-bold text-[var(--text-primary)]">
                      {draft.proposedTitleEn}
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">{draft.proposedSubtitleEn}</p>
                    <p className="text-xs text-[var(--text-muted)] pt-1 border-t border-[var(--border-hairline)]">
                      {draft.proposedMissionEn}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[var(--text-muted)]">
                  <strong>{isAr ? 'لماذا هذا الأسلوب أفضل؟' : 'Editorial Note:'}</strong>{' '}
                  {isAr ? draft.editorialRationaleAr : draft.editorialRationaleEn}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB: GLOBAL BUTTONS MANAGER
          ===================================================================== */}
      {activeTab === 'buttons' && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {isAr ? 'إدارة الأزرار التفاعلية بالموسوعة' : 'Global Action Buttons Manager'}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {isAr
                  ? 'أضف أو عدّل نص كل زر (عربي وإنجليزي) ورابطه ولونه وشكله وأيقونته ومكانه (في البانر الرئيسي أو أسفل الموقع).'
                  : 'Customize label (AR/EN), destination link, color, variant, icon, and placement (Hero or Footer).'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSettingsDraft((prev) => ({
                    ...prev,
                    globalButtons: [
                      ...prev.globalButtons,
                      {
                        id: `gbtn_${Date.now()}`,
                        labelAr: 'ابدأ رحلتك المعرفية',
                        labelEn: 'Start Learning',
                        href: '#/encyclopedia/quran',
                        color: 'gold',
                        variant: 'solid',
                        icon: 'book',
                        placement: 'hero',
                      },
                    ],
                  }))
                }
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isAr ? 'إضافة زر جديد' : 'Add Button'}</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleSaveSettings('تحديث الأزرار التفاعلية')}
                className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isAr ? 'حفظ الأزرار' : 'Save Buttons'}</span>
              </button>
            </div>
          </div>

          {settingsDraft.globalButtons.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)]">
              {isAr
                ? 'لا توجد أزرار مخصصة مضافة بعد. اضغط «إضافة زر جديد» لإضافة زر يظهر في الصفحة الرئيسية أو الفوتر.'
                : 'No custom global buttons added yet.'}
            </p>
          ) : (
            <div className="space-y-3">
              {settingsDraft.globalButtons.map((btn) => (
                <div
                  key={btn.id}
                  className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    <input
                      type="text"
                      value={btn.labelAr}
                      placeholder="نص الزر بالعربية"
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          globalButtons: prev.globalButtons.map((b) =>
                            b.id === btn.id ? { ...b, labelAr: e.target.value } : b
                          ),
                        }))
                      }
                      className="px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      value={btn.labelEn}
                      placeholder="Button label (EN)"
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          globalButtons: prev.globalButtons.map((b) =>
                            b.id === btn.id ? { ...b, labelEn: e.target.value } : b
                          ),
                        }))
                      }
                      className="px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      value={btn.href}
                      placeholder="#/encyclopedia/quran"
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          globalButtons: prev.globalButtons.map((b) =>
                            b.id === btn.id ? { ...b, href: e.target.value } : b
                          ),
                        }))
                      }
                      className="px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                    />
                    <select
                      value={btn.placement || 'hero'}
                      onChange={(e) =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          globalButtons: prev.globalButtons.map((b) =>
                            b.id === btn.id
                              ? { ...b, placement: e.target.value as CmsButtonConfig['placement'] }
                              : b
                          ),
                        }))
                      }
                      className="px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                    >
                      <option value="hero">{isAr ? 'المكان: البانر الرئيسي' : 'Placement: Hero'}</option>
                      <option value="footer">{isAr ? 'المكان: أسفل الموقع' : 'Placement: Footer'}</option>
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={btn.color}
                        onChange={(e) =>
                          setSettingsDraft((prev) => ({
                            ...prev,
                            globalButtons: prev.globalButtons.map((b) =>
                              b.id === btn.id ? { ...b, color: e.target.value as CmsButtonColor } : b
                            ),
                          }))
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                      >
                        <option value="petrol">Petrol</option>
                        <option value="gold">Gold</option>
                        <option value="olive">Olive</option>
                        <option value="outline">Outline</option>
                      </select>
                      <select
                        value={btn.variant}
                        onChange={(e) =>
                          setSettingsDraft((prev) => ({
                            ...prev,
                            globalButtons: prev.globalButtons.map((b) =>
                              b.id === btn.id
                                ? { ...b, variant: e.target.value as CmsButtonVariant }
                                : b
                            ),
                          }))
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                      >
                        <option value="solid">Solid</option>
                        <option value="outline">Outline</option>
                        <option value="soft">Soft</option>
                      </select>
                      <select
                        value={btn.icon}
                        onChange={(e) =>
                          setSettingsDraft((prev) => ({
                            ...prev,
                            globalButtons: prev.globalButtons.map((b) =>
                              b.id === btn.id ? { ...b, icon: e.target.value as CmsButtonIcon } : b
                            ),
                          }))
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                      >
                        <option value="none">No Icon</option>
                        <option value="arrow">Arrow</option>
                        <option value="book">Book</option>
                        <option value="search">Search</option>
                        <option value="shield">Shield</option>
                        <option value="sparkles">Star / Highlight</option>
                        <option value="play">Play</option>
                        <option value="user">User</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-3">
                      <CmsActionButton btn={btn} />
                      <button
                        type="button"
                        onClick={() =>
                          setSettingsDraft((prev) => ({
                            ...prev,
                            globalButtons: prev.globalButtons.filter((b) => b.id !== btn.id),
                          }))
                        }
                        className="p-2 text-[var(--status-alert)] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* =====================================================================
          TAB: AUTO-COMPRESSED MEDIA LIBRARY
          ===================================================================== */}
      {activeTab === 'media' && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-6">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
              {isAr ? 'مكتبة الصور والوسائط (ضغط تلقائي فائق الخفّة)' : 'Auto-Compressed Media Library'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'كل صورة ترفعها تُضغط تلقائياً إلى صيغة WebP بأقل كيلوهات ممكنة (≤ 100 KB) لتفتح الموسوعة بسرعة وتستوعب أكبر عدد من الزوار.'
                : 'Every image is automatically compressed to ultra-light WebP (≤ 100 KB) for fast loading and high visitor capacity.'}
            </p>
          </div>

          {isEditor && (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? 'وصف الصورة (عربي)' : 'Alt Text (AR)'}
                </label>
                <input
                  type="text"
                  value={mediaAltAr}
                  onChange={(e) => setMediaAltAr(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--text-muted)]">
                  {isAr ? 'وصف الصورة (إنجليزي)' : 'Alt Text (EN)'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={mediaAltEn}
                  onChange={(e) => setMediaAltEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                />
              </div>
              <label className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>
                  {busy
                    ? isAr
                      ? 'جاري الضغط والرفع...'
                      : 'Compressing & Uploading...'
                    : isAr
                      ? 'اختر صورة للضغط والرفع'
                      : 'Select Image to Compress & Upload'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  disabled={busy}
                  onChange={handleMediaUpload}
                  className="sr-only"
                />
              </label>
            </div>
          )}

          {mediaLibrary.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)]">
              {isAr ? 'لا توجد صور مرفوعة في مكتبة الوسائط بعد.' : 'No images uploaded yet.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mediaLibrary.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden flex flex-col justify-between"
                >
                  <img
                    src={m.url}
                    alt={m.altAr || m.name}
                    className="w-full h-40 object-cover bg-[var(--bg-surface-subtle)]"
                  />
                  <div className="p-3.5 space-y-2">
                    <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                      {m.name}
                    </div>
                    <div className="text-[11px] text-[var(--status-approved)] font-semibold tabular-nums">
                      {m.originalKB} KB → {m.compressedKB} KB ({m.width}×{m.height})
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(m.url);
                          setCopiedId(m.id);
                          setTimeout(() => setCopiedId(null), 1500);
                        }}
                        className="px-2.5 py-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        <span>
                          {copiedId === m.id
                            ? isAr
                              ? 'تم النسخ ✓'
                              : 'Copied ✓'
                            : isAr
                              ? 'نسخ الرابط'
                              : 'Copy URL'}
                        </span>
                      </button>
                      {isSuperAdmin && (
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteMediaItem(m.id);
                            notify('ok', isAr ? 'تم حذف الصورة.' : 'Image deleted.');
                          }}
                          className="p-1.5 text-[var(--status-alert)] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* =====================================================================
          TAB: VISUAL DESIGN SYSTEM (COLORS, FONTS, LOGO)
          ===================================================================== */}
      {activeTab === 'visuals' && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {isAr ? 'التحكم في النظام البصري والشعار' : 'Visual System, Fonts & Logo'}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {isAr
                  ? 'عدّل ألوان الهوية والخطوط والشعار من هنا مباشرة، أو استعد ألوان الزاهد الرسمية بضغطة زر.'
                  : 'Adjust brand colors, font pairings, and logo directly, or reset to the official Al-Zahid identity anytime.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSettingsDraft((prev) => ({ ...prev, theme: DEFAULT_CMS_THEME }))
                }
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'استعادة الألوان الرسمية' : 'Reset to Official'}</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleSaveSettings('تحديث النظام البصري والألوان والخطوط')}
                className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isAr ? 'حفظ وتطبيق' : 'Save & Apply'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { key: 'petrol' as const, ar: 'اللون الرئيسي (البترولي)', en: 'Primary (Petrol)' },
              { key: 'gold' as const, ar: 'اللون الذهبي المميز', en: 'Accent Gold' },
              { key: 'olive' as const, ar: 'اللون الثانوي (الزيتوني)', en: 'Secondary (Olive)' },
            ].map((item) => (
              <div
                key={item.key}
                className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {isAr ? item.ar : item.en}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)]">
                    {settingsDraft.theme[item.key]}
                  </div>
                </div>
                <input
                  type="color"
                  value={settingsDraft.theme[item.key]}
                  onChange={(e) =>
                    setSettingsDraft((prev) => ({
                      ...prev,
                      theme: { ...prev.theme, [item.key]: e.target.value },
                    }))
                  }
                  className="w-11 h-11 rounded-lg border border-[var(--border-strong)] cursor-pointer bg-transparent"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'خط العناوين العربية' : 'Arabic Display Font'}
              </label>
              <select
                value={settingsDraft.theme.fontDisplayAr}
                onChange={(e) =>
                  setSettingsDraft((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, fontDisplayAr: e.target.value },
                  }))
                }
                className="w-full px-3 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs"
              >
                {FONT_DISPLAY_AR_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'خط النصوص العربية' : 'Arabic Body Font'}
              </label>
              <select
                value={settingsDraft.theme.fontBodyAr}
                onChange={(e) =>
                  setSettingsDraft((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, fontBodyAr: e.target.value },
                  }))
                }
                className="w-full px-3 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs"
              >
                {FONT_BODY_AR_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'خط العناوين الإنجليزية' : 'English Display Font'}
              </label>
              <select
                value={settingsDraft.theme.fontDisplayEn}
                onChange={(e) =>
                  setSettingsDraft((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, fontDisplayEn: e.target.value },
                  }))
                }
                className="w-full px-3 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs"
              >
                {FONT_DISPLAY_EN_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'خط النصوص الإنجليزية' : 'English Body Font'}
              </label>
              <select
                value={settingsDraft.theme.fontBodyEn}
                onChange={(e) =>
                  setSettingsDraft((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, fontBodyEn: e.target.value },
                  }))
                }
                className="w-full px-3 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs"
              >
                {FONT_BODY_EN_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Logo Override */}
          <div className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-col sm:flex-row sm:items-center gap-4">
            <img
              src={settingsDraft.theme.logoUrl || DEFAULT_CMS_THEME.logoUrl}
              alt="Logo preview"
              className="w-16 h-16 rounded-2xl object-contain border border-[var(--accent-gold)] bg-[var(--bg-surface)] shrink-0"
            />
            <div className="flex-1 space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'رابط الشعار (يُترك افتراضياً للشعار الرسمي للزاهد)' : 'Logo URL (defaults to official Al-Zahid emblem)'}
              </label>
              <input
                type="text"
                dir="ltr"
                value={settingsDraft.theme.logoUrl}
                onChange={(e) =>
                  setSettingsDraft((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, logoUrl: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
              />
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB: SIDEBAR MENU MANAGER
          ===================================================================== */}
      {activeTab === 'menus' && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {isAr ? 'إدارة ترتيب وظهور القائمة الجانبية' : 'Sidebar Menu Order & Visibility'}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                {isAr
                  ? 'رتّب المجموعات الثلاث والموسوعات الـ ٢١ وأخفِ أو أظهر أي موسوعة في القائمة الجانبية.'
                  : 'Reorder the 3 groups and 21 encyclopedias, and toggle visibility in the sidebar.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSettingsDraft((prev) => ({ ...prev, menu: DEFAULT_CMS_MENU }))
                }
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold cursor-pointer"
              >
                {isAr ? 'الترتيب الافتراضي' : 'Reset Order'}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleSaveSettings('تحديث ترتيب وظهور القائمة الجانبية')}
                className="min-h-[38px] px-4 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isAr ? 'حفظ القائمة' : 'Save Menu'}</span>
              </button>
            </div>
          </div>

          {/* Group Order */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[var(--text-muted)]">
              {isAr ? 'ترتيب المجموعات الثلاث:' : 'Group Order:'}
            </h3>
            <div className="space-y-2">
              {settingsDraft.menu.groupOrder.map((gid, idx) => (
                <div
                  key={gid}
                  className="px-4 py-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex items-center justify-between"
                >
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {idx + 1}. {t.groups[gid].title}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveGroupOrder(idx, -1)}
                      className="p-1.5 rounded border border-[var(--border-hairline)] disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === settingsDraft.menu.groupOrder.length - 1}
                      onClick={() => moveGroupOrder(idx, 1)}
                      className="p-1.5 rounded border border-[var(--border-hairline)] disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 21 Encyclopedias Order & Visibility */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[var(--text-muted)]">
              {isAr ? 'ترتيب وإظهار/إخفاء الموسوعات الـ ٢١:' : 'Encyclopedias Order & Visibility:'}
            </h3>
            <div className="space-y-1.5">
              {orderedEncyclopedias.map((enc, idx) => {
                const hidden = settingsDraft.menu.hiddenEncyclopediaIds.includes(enc.id);
                return (
                  <div
                    key={enc.id}
                    className={`px-4 py-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                      hidden
                        ? 'border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)]/50 opacity-65'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                        {idx + 1}. {enc.title[lang]}
                      </span>
                      <span className="ms-2 text-[11px] text-[var(--text-muted)]">
                        ({t.groups[enc.group].title})
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveMenuEnc(idx, -1)}
                        className="p-1.5 rounded border border-[var(--border-hairline)] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === orderedEncyclopedias.length - 1}
                        onClick={() => moveMenuEnc(idx, 1)}
                        className="p-1.5 rounded border border-[var(--border-hairline)] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleHideEnc(enc.id)}
                        className={`px-2.5 py-1 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ${
                          hidden
                            ? 'border-[var(--status-alert)] text-[var(--status-alert)]'
                            : 'border-[var(--border-strong)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{hidden ? (isAr ? 'مخفية' : 'Hidden') : isAr ? 'ظاهرة' : 'Visible'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          TABS: MEMBERS DIRECTORY & VISITOR ANALYTICS (SUPER ADMIN)
          ===================================================================== */}
      {activeTab === 'members' && <AdminAnalyticsPanel mode="members" />}
      {activeTab === 'analytics' && <AdminAnalyticsPanel mode="analytics" />}

      {/* =====================================================================
          TAB: REVISION HISTORY & ONE-CLICK UNDO / ROLLBACK
          ===================================================================== */}
      {activeTab === 'revisions' && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
              {isAr ? 'سجل النسخ السابقة والتراجع (Undo / Rollback)' : 'Revision History & Rollback'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              {isAr
                ? 'كل تعديل يُحفظ تلقائياً كنسخة مستقلة، ويمكنك التراجع واسترجاع أي نسخة سابقة بضغطة زر.'
                : 'Every save records a version snapshot so you can undo and roll back with one click.'}
            </p>
          </div>

          {revisions.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)]">
              {isAr ? 'لا توجد نسخ سابقة مسجلة بعد.' : 'No revisions recorded yet.'}
            </p>
          ) : (
            <div className="space-y-2.5">
              {revisions.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-[var(--text-primary)]">{rev.label}</div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {rev.targetType === 'settings'
                        ? isAr
                          ? 'إعدادات الموقع'
                          : 'Site Settings'
                        : `${isAr ? 'صفحة' : 'Page'}: ${rev.targetId}`}{' '}
                      · <span dir="ltr">{rev.actorEmail}</span> ·{' '}
                      {rev.createdAt
                        ? new Date(rev.createdAt).toLocaleString(isAr ? 'ar-EG' : 'en-US')
                        : ''}
                    </div>
                  </div>
                  {isEditor && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          await restoreRevision(rev);
                          notify(
                            'ok',
                            isAr
                              ? `تم التراجع واسترجاع النسخة «${rev.label}» بنجاح!`
                              : `Successfully rolled back to "${rev.label}".`
                          );
                        } finally {
                          setBusy(false);
                        }
                      }}
                      className="min-h-[36px] px-3.5 py-1.5 rounded-lg border border-[var(--accent-gold)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer shrink-0 self-start"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تراجع واسترجاع هذه النسخة' : 'Undo / Restore'}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* =====================================================================
          TAB: BACKUP & RESTORE (EXPORT / IMPORT JSON)
          ===================================================================== */}
      {activeTab === 'backup' && isSuperAdmin && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-6">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
              {isAr ? 'النسخ الاحتياطي والاسترجاع' : 'Full Backup & Restore'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              {isAr
                ? 'قم بتنزيل نسخة احتياطية كاملة لكل الصفحات والإعدادات والأزرار والنظام البصري في ملف واحد، أو استعدها في أي وقت.'
                : 'Download a full backup file of all CMS pages, settings, menus, and theme tokens, or import one anytime.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-3">
              <h3 className="font-bold text-sm text-[var(--text-primary)]">
                {isAr ? '١. تصدير نسخة احتياطية كاملة' : '1. Export Full Backup'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {isAr
                  ? `يشمل التصدير الإعدادات البصرية والقوائم و(${allPages.length}) صفحة.`
                  : `Includes theme, menus, buttons, and ${allPages.length} pages.`}
              </p>
              <button
                type="button"
                onClick={handleExportJson}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'تصدير النسخة الاحتياطية الآن' : 'Export Backup File'}</span>
              </button>
            </div>

            <div className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-3">
              <h3 className="font-bold text-sm text-[var(--text-primary)]">
                {isAr ? '٢. استرجاع نسخة احتياطية' : '2. Import Backup File'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {isAr
                  ? 'اختر ملف النسخة الاحتياطية لمعاينة محتوياته قبل الاسترجاع.'
                  : 'Select a backup file to preview before restoring.'}
              </p>
              <label className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>{isAr ? 'اختيار ملف النسخة الاحتياطية' : 'Choose Backup File'}</span>
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFileRead}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {importPreview && (
            <div className="p-5 rounded-xl border border-[var(--accent-gold)] bg-[var(--bg-canvas)] space-y-3">
              <div className="text-sm font-bold text-[var(--text-primary)]">
                {isAr ? 'معاينة النسخة الاحتياطية قبل الاستيراد:' : 'Backup Preview Before Import:'}
              </div>
              <div className="text-xs text-[var(--text-secondary)] space-y-1">
                <div>
                  {isAr ? 'تاريخ التصدير:' : 'Exported At:'} {importPreview.exportedAt}
                </div>
                <div>
                  {isAr ? 'عدد الصفحات داخل الملف:' : 'Pages in file:'}{' '}
                  {importPreview.pages?.length || 0}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleConfirmImport}
                  className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-semibold cursor-pointer"
                >
                  {busy
                    ? isAr
                      ? 'جاري الاستيراد...'
                      : 'Importing...'
                    : isAr
                      ? 'تأكيد الاستيراد الآن'
                      : 'Confirm Import'}
                </button>
                <button
                  type="button"
                  onClick={() => setImportPreview(null)}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[var(--border-strong)] text-xs cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* =====================================================================
          TAB: AUDIT LOG (SUPER ADMIN)
          ===================================================================== */}
      {activeTab === 'audit' && isSuperAdmin && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
                {isAr ? 'سجل التدقيق الكامل (Audit Log)' : 'Immutable Audit Log'}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {isAr
                  ? 'يوثّق كل تعديل في الصفحات والأدوار والوسائط والنظام البصري بشكل غير قابل للتلاعب.'
                  : 'Tamper-proof server log of all page, role, media, and visual system changes.'}
              </p>
            </div>
            <button
              type="button"
              onClick={loadAuditLogs}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${auditLoading ? 'animate-spin' : ''}`} />
              <span>{isAr ? 'تحديث' : 'Refresh'}</span>
            </button>
          </div>

          {auditLogs.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)]">
              {isAr ? 'لا توجد عمليات مسجلة بعد.' : 'No audit entries yet.'}
            </p>
          ) : (
            <div className="space-y-2">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[var(--text-primary)]">
                      {log.action} · {log.targetCollection}
                    </span>
                    <span className="text-[var(--text-muted)] tabular-nums">
                      {log.createdAt
                        ? new Date(log.createdAt).toLocaleString(isAr ? 'ar-EG' : 'en-US')
                        : ''}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{log.summary}</p>
                  <div className="text-[11px] text-[var(--text-muted)]" dir="ltr">
                    {log.actorEmail} ({log.actorRole})
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
