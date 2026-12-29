import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BellRing,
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
  DEFAULT_ANDROID_APK_URL,
  DEFAULT_CMS_THEME,
  DEFAULT_HERO_MANIFESTO_BG_SRC,
  DEFAULT_LINUX_APPIMAGE_URL,
  DEFAULT_LINUX_DEB_URL,
  DEFAULT_WINDOWS_EXE_URL,
  DEFAULT_WINDOWS_PORTABLE_URL,
  useCms,
} from '../context/CmsContext';
import { useContent } from '../context/ContentContext';
import { useChatbot } from '../context/ChatbotContext';
import { ENCYCLOPEDIAS, ENCYCLOPEDIA_MAP } from '../data/encyclopedias';
import { HUMAN_EDITORIAL_DRAFTS, type EditorialCopyDraft } from '../data/editorialDrafts';
import { db } from '../lib/firebase';
import { OFFICIAL_LOGO_SRC } from '../components/BrandMark';
import { CmsActionButton, CmsBlocksRenderer } from '../components/CmsBlocksRenderer';
import { AdminBlockEditor } from '../components/admin/AdminBlockEditor';
import { AdminAnalyticsPanel } from '../components/admin/AdminAnalyticsPanel';
import { AdminContentManager } from '../components/admin/AdminContentManager';
import { AdminBulkImportPanel } from '../components/admin/AdminBulkImportPanel';
import { AdminChatbotPanel } from '../components/admin/AdminChatbotPanel';
import { AdminMenuDragStudio } from '../components/admin/AdminMenuDragStudio';
import { AdminPushBroadcastPanel } from '../components/admin/AdminPushBroadcastPanel';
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
    resolvedHeroManifestoBgUrl,
    resolvedLogoUrl,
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
  const { pendingAdminCount } = useChatbot();
  const pendingReviewCount = useMemo(
    () => allEntries.filter((e) => e.status === 'in_review').length,
    [allEntries]
  );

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
  const [localHeroBgPreview, setLocalHeroBgPreview] = useState<string>('');
  const [localLogoPreview, setLocalLogoPreview] = useState<string>('');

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

  const handleUploadHeroManifestoBg = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !isEditor) return;
    setBusy(true);
    try {
      const oldMediaId = settingsDraft.theme.heroManifestoBgMediaId?.trim() || '';
      const uploaded = await uploadCompressedMedia(
        file,
        'خلفية مقدّمة صفحة الهبوط',
        'Landing Manifesto Backdrop'
      );
      const isDirectRemote = uploaded.storageType === 'firebase_storage';
      const nextSettings: CmsSiteSettings = {
        ...settingsDraft,
        theme: {
          ...settingsDraft.theme,
          heroManifestoBgUrl: isDirectRemote ? uploaded.url : '',
          heroManifestoBgMediaId: uploaded.id,
          heroManifestoBgVisible: true,
          heroManifestoBgOpacity:
            typeof settingsDraft.theme.heroManifestoBgOpacity === 'number'
              ? settingsDraft.theme.heroManifestoBgOpacity
              : 0.14,
        },
      };
      setLocalHeroBgPreview(uploaded.url);
      setSettingsDraft(nextSettings);
      await saveSiteSettings(nextSettings, 'تحديث صورة خلفية مقدّمة صفحة الهبوط');
      if (oldMediaId && oldMediaId !== uploaded.id && isSuperAdmin) {
        await deleteMediaItem(oldMediaId).catch(() => undefined);
      }
      notify(
        'ok',
        isAr
          ? 'تم تحديث صورة خلفية مقدّمة صفحة الهبوط وحذف الصورة السابقة تلقائياً.'
          : 'Landing intro backdrop updated and previous image removed automatically.'
      );
    } catch {
      notify(
        'err',
        isAr ? 'تعذّر رفع صورة الخلفية. جرّب صورة أخرى.' : 'Failed to upload backdrop image.'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteHeroManifestoBg = async () => {
    if (!isEditor) return;
    setBusy(true);
    try {
      const oldMediaId = settingsDraft.theme.heroManifestoBgMediaId?.trim() || '';
      const nextSettings: CmsSiteSettings = {
        ...settingsDraft,
        theme: {
          ...settingsDraft.theme,
          heroManifestoBgUrl: '',
          heroManifestoBgMediaId: '',
        },
      };
      setLocalHeroBgPreview('');
      setSettingsDraft(nextSettings);
      await saveSiteSettings(nextSettings, 'حذف صورة خلفية مقدّمة صفحة الهبوط');
      if (oldMediaId && isSuperAdmin) {
        await deleteMediaItem(oldMediaId).catch(() => undefined);
      }
      notify(
        'ok',
        isAr
          ? 'تم حذف صورة خلفية المقدّمة نهائياً، وسيظهر الكلام مباشرةً على خلفية الصفحة.'
          : 'Backdrop image permanently deleted; intro text now renders directly on the page canvas.'
      );
    } catch {
      notify('err', isAr ? 'تعذّر حذف صورة الخلفية.' : 'Failed to delete backdrop image.');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadProgramLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !isEditor) return;
    setBusy(true);
    try {
      const oldLogoMediaId = settingsDraft.theme.logoMediaId?.trim() || '';
      const preserveOriginal = settingsDraft.theme.preserveOriginalLogo !== false;
      const uploaded = await uploadCompressedMedia(
        file,
        'شعار وأيقونة برنامج الزاهد',
        'Al-Zahid Program Logo'
      );
      const isDirectRemote = uploaded.storageType === 'firebase_storage';
      const nextSettings: CmsSiteSettings = {
        ...settingsDraft,
        theme: {
          ...settingsDraft.theme,
          logoUrl: isDirectRemote ? uploaded.url : OFFICIAL_LOGO_SRC,
          logoMediaId: uploaded.id,
          preserveOriginalLogo: preserveOriginal,
        },
      };
      setLocalLogoPreview(uploaded.url);
      setSettingsDraft(nextSettings);
      await saveSiteSettings(nextSettings, 'تحديث شعار وأيقونة البرنامج');
      if (oldLogoMediaId && oldLogoMediaId !== uploaded.id && isSuperAdmin) {
        await deleteMediaItem(oldLogoMediaId).catch(() => undefined);
      }
      notify(
        'ok',
        isAr
          ? preserveOriginal
            ? 'تم اعتماد الشعار الجديد مع الاحتفاظ بالشعار الرسمي الأصلي جاهزاً للاسترجاع الفوري.'
            : 'تم إحلال وتجديد الشعار بنجاح وحذف الصورة السابقة تلقائياً.'
          : 'Program logo updated successfully.'
      );
    } catch {
      notify('err', isAr ? 'تعذّر رفع الشعار الجديد.' : 'Failed to upload logo.');
    } finally {
      setBusy(false);
    }
  };

  const handleRestoreOfficialLogo = async () => {
    if (!isEditor) return;
    setBusy(true);
    try {
      const oldLogoMediaId = settingsDraft.theme.logoMediaId?.trim() || '';
      const nextSettings: CmsSiteSettings = {
        ...settingsDraft,
        theme: {
          ...settingsDraft.theme,
          logoUrl: OFFICIAL_LOGO_SRC,
          logoMediaId: '',
        },
      };
      setLocalLogoPreview('');
      setSettingsDraft(nextSettings);
      await saveSiteSettings(nextSettings, 'استرجاع الشعار الرسمي الأصلي للزاهد');
      if (oldLogoMediaId && isSuperAdmin) {
        await deleteMediaItem(oldLogoMediaId).catch(() => undefined);
      }
      notify(
        'ok',
        isAr
          ? 'تم استرجاع الشعار الرسمي الأصلي للزاهد وحذف الشعار البديل السابق.'
          : 'Official Al-Zahid emblem restored and previous custom logo cleaned up.'
      );
    } catch {
      notify('err', isAr ? 'تعذّر استرجاع الشعار الرسمي.' : 'Failed to restore official logo.');
    } finally {
      setBusy(false);
    }
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !isEditor) return;
    setBusy(true);
    try {
      await uploadCompressedMedia(file, mediaAltAr, mediaAltEn);
      setMediaAltAr('');
      setMediaAltEn('');
      notify(
        'ok',
        isAr
          ? 'تم رفع الصورة وإضافتها إلى مكتبة الوسائط بنجاح.'
          : 'Image uploaded and added to the Media Library.'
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
      subTabs: [
        { id: 'overview', ar: 'نظرة عامة', en: 'Overview', icon: <LayoutDashboard className="w-4 h-4 shrink-0" /> },
        { id: 'broadcasts', ar: 'بث الإشعارات المباشر', en: 'Live Push Broadcast', icon: <BellRing className="w-4 h-4 shrink-0" />, superOnly: true },
      ],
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
      {/* Clean, Executive 5-Pillar Super Admin Header */}
      <section className="zahed-geo-surface rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-[var(--zahed-gold)]/20 text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                {isSuperAdmin
                  ? isAr
                    ? 'السوبر أدمن'
                    : 'Super Admin'
                  : isAr
                    ? 'فريق الإدارة والتحرير'
                    : 'Editorial Staff'}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                {user.email}
              </span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
              {isAr ? 'مركز قيادة موسوعة الزاهد' : 'Al-Zahid Command Center'}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {isSuperAdmin && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('broadcasts');
                  setBanner(null);
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/15 text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[var(--zahed-gold)]/25 transition-colors"
              >
                <Plus className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'بث إشعار مباشر' : 'Live Broadcast'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => loadStaffCmsData()}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:border-[var(--zahed-gold)]"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? 'تحديث البيانات' : 'Refresh'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold cursor-pointer hover:opacity-95"
            >
              {isAr ? 'معاينة الموقع للزوار' : 'View Live Site'}
            </button>
          </div>
        </div>

        {/* 5 Primary Clear Pillars (Balanced, Full-Text, Live Notification Badges!) */}
        <div role="tablist" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {pillars.map((pillar, idx) => {
            const isCurrent = pillar.id === activePillar.id;
            const spanLastOnMobile = idx === pillars.length - 1 ? 'col-span-2 sm:col-span-1' : '';
            const badgeCount =
              pillar.id === 'assistant'
                ? pendingAdminCount
                : pillar.id === 'content'
                  ? pendingReviewCount
                  : 0;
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
                className={`relative min-h-[46px] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 text-center leading-tight transition-all cursor-pointer ${spanLastOnMobile} ${
                  isCurrent
                    ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] shadow-sm'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                {pillar.icon}
                <span>{isAr ? pillar.ar : pillar.en}</span>
                {badgeCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold leading-none tabular-nums shadow-xs">
                    {badgeCount > 9 ? '9+' : badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Contextual Sub-Bar (only shown when the chosen pillar has multiple tools) */}
        {visibleSubTabs.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-hairline)]">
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
                  className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--zahed-gold)]/20 border border-[var(--zahed-gold)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] font-bold'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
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

      {activeTab === 'broadcasts' && isSuperAdmin && (
        <AdminPushBroadcastPanel onNotify={notify} />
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
        <div className="space-y-5">
          {/* Urgent Live Inbox Alert Strip whenever messages or reviews await attention */}
          {(pendingAdminCount > 0 || pendingReviewCount > 0) && (
            <div className="rounded-2xl border-2 border-amber-500/60 bg-amber-50/80 dark:bg-amber-950/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-amber-900 dark:text-amber-200">
                  {isAr
                    ? `تنبيهات عاجلة بانتظارك: ${pendingAdminCount} رسالة زوار · ${pendingReviewCount} مادة للمراجعة`
                    : `Action Needed: ${pendingAdminCount} pending visitor tickets · ${pendingReviewCount} entries in review`}
                </div>
                <p className="text-xs text-amber-800/85 dark:text-amber-300/85">
                  {isAr
                    ? 'تصلك هذه الرسائل أيضاً مباشرة في جرس الإشعارات أعلى الشاشة فور وصولها.'
                    : 'These alerts also arrive instantaneously in your top notification bell.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {pendingAdminCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('chatbot')}
                    className="min-h-[38px] px-4 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-bold cursor-pointer hover:bg-amber-700"
                  >
                    {isAr ? `الرد على الرسائل (${pendingAdminCount})` : `Reply to Tickets (${pendingAdminCount})`}
                  </button>
                )}
                {pendingReviewCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('entries')}
                    className="min-h-[38px] px-4 py-1.5 rounded-xl border border-amber-600 text-amber-900 dark:text-amber-200 text-xs font-bold cursor-pointer"
                  >
                    {isAr ? `مراجعة المواد (${pendingReviewCount})` : `Review Entries (${pendingReviewCount})`}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Executive KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('chatbot')}
              className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-1.5 hover:border-[var(--zahed-gold)] transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[var(--text-muted)]">
                {isAr ? 'رسائل بانتظار الرد' : 'Pending Tickets'}
              </div>
              <div
                className={`font-editorial text-3xl font-bold tabular-nums ${
                  pendingAdminCount > 0
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                }`}
              >
                {pendingAdminCount}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('entries')}
              className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-1.5 hover:border-[var(--zahed-gold)] transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[var(--text-muted)]">
                {isAr ? 'المواد المنشورة / الكل' : 'Published / Total Entries'}
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {publishedEntries.length}{' '}
                <span className="text-base text-[var(--text-muted)]">/ {allEntries.length}</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('media')}
              className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-1.5 hover:border-[var(--zahed-gold)] transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[var(--text-muted)]">
                {isAr ? 'مكتبة الصور' : 'Media Assets'}
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {mediaLibrary.length}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('revisions')}
              className="text-start rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-1.5 hover:border-[var(--zahed-gold)] transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold text-[var(--text-muted)]">
                {isAr ? 'نقاط التراجع المتاحة' : 'Rollback Snapshots'}
              </div>
              <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {revisions.length}
              </div>
            </button>
          </div>

          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
              {isAr ? 'إجراءات سريعة للتحكم الكامل في الموسوعة' : 'Quick Executive Controls'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                {
                  tab: 'menus' as AdminTab,
                  arTitle: 'ترتيب وتسمية الأقسام بالسحب والإفلات',
                  enTitle: 'Drag-and-Drop Menu & Labels Studio',
                  arDesc: 'اسحب أي قسم لترتيبه، عدّل أسماء القوائم والوصول السريع والجولة التفاعلية، أو أخفِ وأظهر بضغطة.',
                  enDesc: 'Drag to reorder sidebar, Home Quick-Launch & Tour stations, and rename inline AR/EN.',
                },
                {
                  tab: 'chatbot' as AdminTab,
                  arTitle: 'رسائل الزوار و«اسأل الزاهد»',
                  enTitle: 'Visitor Tickets & Ask Al-Zahid',
                  arDesc: 'رد مباشرة على أسئلة الزوار، وعدّل قاموس العامية المصرية ورسائل الترحيب في رفيقي.',
                  enDesc: 'Reply directly to visitor tickets, tune Egyptian glossary & welcome copy.',
                },
                {
                  tab: 'entries' as AdminTab,
                  arTitle: 'إدارة ونشر مواد الموسوعات',
                  enTitle: 'Encyclopedia Content Manager',
                  arDesc: 'أضف أو راجع أو انشر مواد علمية موثّقة في جميع الموسوعات.',
                  enDesc: 'Create, review, or publish verified content across all encyclopedias.',
                },
                {
                  tab: 'visuals' as AdminTab,
                  arTitle: 'الألوان والخطوط والشعار والصفحات',
                  enTitle: 'Theme, Fonts, Logo & Pages',
                  arDesc: 'تحكّم في هوية الألوان والخطوط والشعار والخلفيات ومكتبة الصور.',
                  enDesc: 'Customize brand colors, typography, logo, and media assets.',
                },
                ...(isSuperAdmin
                  ? [
                      {
                        tab: 'analytics' as AdminTab,
                        arTitle: 'الأعضاء وتحليلات الزوار',
                        enTitle: 'Members & Visitor Analytics',
                        arDesc: 'تابع عدد الزيارات والأعضاء المسجلين والنشاط اليومي في المنصة.',
                        enDesc: 'View visitor analytics, registered members, and daily engagement.',
                      },
                      {
                        tab: 'backup' as AdminTab,
                        arTitle: 'النسخ الاحتياطي وسجل التغييرات',
                        enTitle: 'Backup, Restore & Audit Log',
                        arDesc: 'احفظ نسخة JSON شاملة لإعداداتك أو استعد أي تعديل سابق بضغطة.',
                        enDesc: 'Export full JSON backups or roll back any past setting snapshot.',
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
                  className="text-start p-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--zahed-gold)] transition-colors space-y-1.5 cursor-pointer"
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
                          className="flex-1 text-start font-semibold break-words leading-snug cursor-pointer"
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

            {/* Core Encyclopedias (dynamic count) */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-[var(--text-muted)]">
                {isAr
                  ? `صفحات الهبوط للموسوعات والأقسام الرئيسية (${ENCYCLOPEDIAS.length.toString().replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])})`
                  : `${ENCYCLOPEDIAS.length} Encyclopedia & Module Landing Pages`}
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
                      <span className="break-words leading-snug">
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
              {isAr ? 'مكتبة الصور والوسائط' : 'Media Library'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {isAr
                ? 'ارفع صور الموسوعة وصفحاتها هنا واحصل على رابطها المباشر بضغطة واحدة.'
                : 'Upload encyclopedia images here and copy their direct links in one click.'}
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
                      ? 'جاري الرفع...'
                      : 'Uploading...'
                    : isAr
                      ? 'اختر صورة للرفع'
                      : 'Select Image to Upload'}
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
                    <div className="text-xs font-bold text-[var(--text-primary)] break-words leading-snug">
                      {m.name}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] tabular-nums">
                      {m.width}×{m.height}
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

          {/* Landing Page Manifesto Background Control (Behind Intro Text ONLY — Separate from Logo) */}
          {(() => {
            const activeBgPreview =
              localHeroBgPreview ||
              settingsDraft.theme.heroManifestoBgUrl?.trim() ||
              (settingsDraft.theme.heroManifestoBgMediaId ? resolvedHeroManifestoBgUrl : '');
            const isBgVisible = settingsDraft.theme.heroManifestoBgVisible !== false;
            const bgOpacity = Math.min(
              0.75,
              Math.max(
                0.04,
                typeof settingsDraft.theme.heroManifestoBgOpacity === 'number'
                  ? settingsDraft.theme.heroManifestoBgOpacity
                  : 0.14
              )
            );
            const transparencyPercent = Math.round((1 - bgOpacity) * 100);
            const clarityPercent = Math.round(bgOpacity * 100);

            return (
              <div className="p-5 rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      <ImageIcon className="w-4 h-4 shrink-0" />
                      <span>
                        {isAr
                          ? 'خلفية مقدّمة صفحة الهبوط (خلف النص الترحيبي فقط)'
                          : 'Landing Page Intro Backdrop (Behind Manifesto Text Only)'}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                      {isAr
                        ? 'تظهر هذه الصورة بشفافية عالية بين خلفية الصفحة الطبيعية وبين نص المقدّمة قبل الجولة التعريفية فقط (ولا علاقة لها بشعار البرنامج). عند رفع صورة جديدة تُحذف القديمة تلقائياً.'
                        : 'Renders softly between the normal page canvas and the landing intro text only (completely separate from the app logo). Uploading a new image automatically removes the previous one.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-95">
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {activeBgPreview
                          ? isAr
                            ? 'تغيير الصورة (حذف القديمة)'
                            : 'Replace Image'
                          : isAr
                            ? 'رفع صورة خلفية'
                            : 'Upload Backdrop'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        disabled={busy || !isEditor}
                        onChange={handleUploadHeroManifestoBg}
                        className="sr-only"
                      />
                    </label>

                    <button
                      type="button"
                      disabled={busy || !isEditor}
                      onClick={() =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          theme: {
                            ...prev.theme,
                            heroManifestoBgVisible: !(prev.theme.heroManifestoBgVisible !== false),
                          },
                        }))
                      }
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        isBgVisible
                          ? 'border-[var(--accent-gold)] bg-[var(--bg-surface)] text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-surface-subtle)] text-[var(--text-muted)]'
                      }`}
                    >
                      {isBgVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>
                        {isBgVisible
                          ? isAr
                            ? 'الخلفية ظاهرة (اضغط للإخفاء)'
                            : 'Backdrop Visible (Hide)'
                          : isAr
                            ? 'الخلفية مخفية (اضغط للإظهار)'
                            : 'Backdrop Hidden (Show)'}
                      </span>
                    </button>

                    {activeBgPreview !== DEFAULT_HERO_MANIFESTO_BG_SRC && (
                      <button
                        type="button"
                        disabled={busy || !isEditor}
                        onClick={() => {
                          setLocalHeroBgPreview('');
                          setSettingsDraft((prev) => ({
                            ...prev,
                            theme: {
                              ...prev.theme,
                              heroManifestoBgUrl: DEFAULT_HERO_MANIFESTO_BG_SRC,
                              heroManifestoBgMediaId: '',
                              heroManifestoBgVisible: true,
                            },
                          }));
                        }}
                        className="min-h-[40px] px-3 py-2 rounded-xl border border-[var(--accent-gold)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{isAr ? 'استرجاع الخلفية الأساسية' : 'Restore Default Backdrop'}</span>
                      </button>
                    )}

                    {activeBgPreview && (
                      <button
                        type="button"
                        disabled={busy || !isEditor}
                        onClick={handleDeleteHeroManifestoBg}
                        className="min-h-[40px] px-3 py-2 rounded-xl border border-rose-500/40 text-rose-700 dark:text-rose-300 bg-rose-500/5 hover:bg-rose-500/15 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{isAr ? 'حذف الصورة' : 'Delete Image'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Opacity / Transparency Slider */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
                        <span>
                          {isAr ? 'التحكم في درجة شفافية الخلفية' : 'Backdrop Transparency Control'}
                        </span>
                        <span className="tabular-nums text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] font-bold">
                          {isAr
                            ? `الشفافية ${transparencyPercent}% (وضوح الصورة ${clarityPercent}%)`
                            : `Transparency ${transparencyPercent}% (Opacity ${clarityPercent}%)`}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={4}
                        max={65}
                        step={1}
                        value={clarityPercent}
                        onChange={(e) => {
                          const nextOpacity = Number(e.target.value) / 100;
                          setSettingsDraft((prev) => ({
                            ...prev,
                            theme: {
                              ...prev.theme,
                              heroManifestoBgOpacity: nextOpacity,
                            },
                          }));
                        }}
                        className="w-full accent-[var(--zahed-petrol)] dark:accent-[var(--zahed-gold)] cursor-pointer"
                      />
                      <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                        <span>{isAr ? 'شفافية عالية جداً (أهدأ)' : 'Ultra-Subtle (4%)'}</span>
                        <span>{isAr ? 'متوازن (١٦٪)' : 'Balanced (16%)'}</span>
                        <span>{isAr ? 'وضوح أعلى (٦٥٪)' : 'Stronger (65%)'}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-[var(--text-secondary)]">
                        {isAr
                          ? 'أو الصق رابط صورة مباشر (اختياري)'
                          : 'Or paste a direct image URL (optional)'}
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        placeholder="https://..."
                        value={settingsDraft.theme.heroManifestoBgUrl || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setLocalHeroBgPreview('');
                          setSettingsDraft((prev) => ({
                            ...prev,
                            theme: {
                              ...prev.theme,
                              heroManifestoBgUrl: val,
                              heroManifestoBgMediaId: val.trim()
                                ? ''
                                : prev.theme.heroManifestoBgMediaId,
                            },
                          }));
                        }}
                        className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                      />
                    </div>
                  </div>

                  {/* Live Preview Box of Text Over Normal Canvas + Translucent Image */}
                  <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 min-h-[132px] flex flex-col justify-center">
                    {activeBgPreview && isBgVisible && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                      >
                        <img
                          src={activeBgPreview}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-[50%_22%]"
                          style={{ opacity: bgOpacity }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-surface)]/35 via-transparent to-[var(--bg-surface)]/55" />
                      </div>
                    )}
                    <div className="relative z-10 space-y-1.5">
                      <div className="text-[11px] font-bold text-[var(--accent-secondary)]">
                        {isAr ? 'معاينة حية لخلفية الكلام' : 'Live Text-Over-Backdrop Preview'}
                      </div>
                      <div className="font-editorial text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-ivory)]">
                        {isAr ? 'مرحبًا بك في عالم الزاهد' : 'Welcome to the World of Al-Zahid'}
                      </div>
                      <p className="text-xs text-[var(--text-primary)]/90 leading-relaxed">
                        {isAr
                          ? 'هنا لا نبني مجرد معرفة دينية… بل نسعى لبناء إنسان.'
                          : 'Here, we do not merely build religious knowledge… we strive to build a human being.'}
                      </p>
                      {!activeBgPreview && (
                        <div className="text-[11px] text-[var(--text-muted)] pt-1">
                          {isAr
                            ? 'لا توجد صورة مرفوعة حالياً — يظهر النص مباشرة على خلفية الصفحة.'
                            : 'No backdrop uploaded yet — text renders directly on the page background.'}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Primary Program Logo / Icon Control (Independent from Backgrounds, with Preserve vs Replace Toggle) */}
          {(() => {
            const activeLogoPreview =
              localLogoPreview ||
              resolvedLogoUrl ||
              settingsDraft.theme.logoUrl ||
              DEFAULT_CMS_THEME.logoUrl;
            const preserveOriginal = settingsDraft.theme.preserveOriginalLogo !== false;
            const isCustomLogoActive =
              Boolean(settingsDraft.theme.logoMediaId) ||
              (Boolean(settingsDraft.theme.logoUrl?.trim()) &&
                settingsDraft.theme.logoUrl.trim() !== OFFICIAL_LOGO_SRC);

            return (
              <div className="p-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <img
                    src={activeLogoPreview}
                    alt="Logo preview"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-2xl object-contain border border-[var(--accent-gold)] bg-[var(--bg-surface)] shrink-0"
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="text-xs font-bold text-[var(--text-primary)]">
                        {isAr
                          ? 'أيقونة وشعار البرنامج الأساسي (منفصل تماماً عن خلفية المقدّمة)'
                          : 'Primary Program Logo & Icon (Independent from Page Backdrops)'}
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{isAr ? 'رفع شعار جديد' : 'Upload New Logo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={busy || !isEditor}
                            onChange={handleUploadProgramLogo}
                            className="sr-only"
                          />
                        </label>
                        {isCustomLogoActive && (
                          <button
                            type="button"
                            disabled={busy || !isEditor}
                            onClick={handleRestoreOfficialLogo}
                            className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[var(--accent-gold)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>
                              {isAr ? 'استرجاع الشعار الرسمي الأصلي' : 'Restore Official Emblem'}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>

                    <input
                      type="text"
                      dir="ltr"
                      value={settingsDraft.theme.logoUrl}
                      onChange={(e) => {
                        setLocalLogoPreview('');
                        setSettingsDraft((prev) => ({
                          ...prev,
                          theme: {
                            ...prev.theme,
                            logoUrl: e.target.value,
                            logoMediaId: '',
                          },
                        }));
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs"
                    />
                  </div>
                </div>

                {/* Preserve Original vs Replace-and-Refresh Mode Switch */}
                <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="text-xs text-[var(--text-secondary)]">
                    <span className="font-bold text-[var(--text-primary)]">
                      {isAr ? 'سياسة تغيير أيقونة البرنامج:' : 'Program Icon Replacement Policy:'}
                    </span>{' '}
                    {preserveOriginal
                      ? isAr
                        ? 'الاحتفاظ بالأيقونة الأساسية محفوظة للرجوع إليها في أي وقت مع إظهار الجديدة.'
                        : 'Keep the original official icon preserved for instant restore while showing the new one.'
                      : isAr
                        ? 'إحلال وتجديد مباشر: استبدال الشعار وحذف أي شعار مرفوع سابق تلقائياً.'
                        : 'Direct replace & refresh: replaces logo and automatically deletes prior uploaded logo.'}
                  </div>
                  <div className="inline-flex items-center p-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          theme: { ...prev.theme, preserveOriginalLogo: true },
                        }))
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        preserveOriginal
                          ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isAr ? 'الاحتفاظ بالأصلية' : 'Keep Original'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSettingsDraft((prev) => ({
                          ...prev,
                          theme: { ...prev.theme, preserveOriginalLogo: false },
                        }))
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        !preserveOriginal
                          ? 'bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isAr ? 'إحلال وتجديد' : 'Replace & Clean'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Multi-Platform App Download Links Control (Super Admin) */}
          <div className="p-5 rounded-xl border border-emerald-500/35 bg-emerald-500/5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {isAr
                    ? 'روابط تحميل تطبيقات «الزاهد» (أندرويد وويندوز ولينكس)'
                    : 'Al-Zahid App Direct Download Links (Android, Windows & Linux)'}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {isAr
                    ? 'مربوطة تلقائياً بزر «تحميل تطبيق الزاهد» في القائمة الجانبية وأسفل الموقع لجميع الزوار.'
                    : 'Automatically wired to the Download Al-Zahid App button across the site.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setSettingsDraft((prev) => ({
                    ...prev,
                    theme: {
                      ...prev.theme,
                      androidApkUrl: DEFAULT_ANDROID_APK_URL,
                      windowsExeUrl: DEFAULT_WINDOWS_EXE_URL,
                      windowsPortableUrl: DEFAULT_WINDOWS_PORTABLE_URL,
                      linuxAppImageUrl: DEFAULT_LINUX_APPIMAGE_URL,
                      linuxDebUrl: DEFAULT_LINUX_DEB_URL,
                    },
                  }))
                }
                className="min-h-[34px] px-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isAr ? 'استعادة الروابط الرسمية' : 'Restore Official Links'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                {
                  key: 'androidApkUrl' as const,
                  labelAr: 'أندرويد والتابلت (APK)',
                  labelEn: 'Android & Tablets (APK)',
                  fallback: DEFAULT_ANDROID_APK_URL,
                  fileName: 'Al-Zahid-Android.apk',
                },
                {
                  key: 'windowsExeUrl' as const,
                  labelAr: 'ويندوز — التثبيت الرسمي (EXE)',
                  labelEn: 'Windows Installer (EXE)',
                  fallback: DEFAULT_WINDOWS_EXE_URL,
                  fileName: 'Al-Zahid-Windows-Setup.exe',
                },
                {
                  key: 'windowsPortableUrl' as const,
                  labelAr: 'ويندوز — النسخة المحمولة (EXE)',
                  labelEn: 'Windows Portable (EXE)',
                  fallback: DEFAULT_WINDOWS_PORTABLE_URL,
                  fileName: 'Al-Zahid-Windows-Portable.exe',
                },
                {
                  key: 'linuxAppImageUrl' as const,
                  labelAr: 'لينكس — النسخة الشاملة (AppImage)',
                  labelEn: 'Linux Universal (AppImage)',
                  fallback: DEFAULT_LINUX_APPIMAGE_URL,
                  fileName: 'Al-Zahid-Linux.AppImage',
                },
                {
                  key: 'linuxDebUrl' as const,
                  labelAr: 'لينكس — أوبونتو وديبيان (DEB)',
                  labelEn: 'Linux Ubuntu / Debian (DEB)',
                  fallback: DEFAULT_LINUX_DEB_URL,
                  fileName: 'Al-Zahid-Linux.deb',
                },
              ].map((item) => (
                <div key={item.key} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-semibold text-[var(--text-secondary)]">
                      {isAr ? item.labelAr : item.labelEn}
                    </label>
                    <a
                      href={settingsDraft.theme[item.key]?.trim() || item.fallback}
                      download={item.fileName}
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" />
                      <span>{isAr ? 'تحميل' : 'Test'}</span>
                    </a>
                  </div>
                  <input
                    type="url"
                    dir="ltr"
                    value={settingsDraft.theme[item.key] ?? item.fallback}
                    onChange={(e) =>
                      setSettingsDraft((prev) => ({
                        ...prev,
                        theme: {
                          ...prev.theme,
                          [item.key]: e.target.value,
                        },
                      }))
                    }
                    placeholder={item.fallback}
                    className="w-full px-3 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-mono"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          TAB: VISUAL DRAG-AND-DROP MENU, QUICK-LAUNCH & LABELS STUDIO
          ===================================================================== */}
      {activeTab === 'menus' && (
        <AdminMenuDragStudio
          menu={settingsDraft.menu}
          busy={busy}
          onChangeMenu={(nextMenu) =>
            setSettingsDraft((prev) => ({ ...prev, menu: nextMenu }))
          }
          onSave={handleSaveSettings}
        />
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
