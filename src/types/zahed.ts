export type Language = 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';
export type ReadingScale = 'normal' | 'large' | 'senior';
export type ZoomStep = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type EncyclopediaGroupId = 'islamic' | 'human' | 'tools';

export type UserRole =
  | 'super_admin'
  | 'editor'
  | 'reviewer'
  | 'moderator'
  | 'member'
  | 'guest';

export type AssignableRole = Exclude<UserRole, 'guest'>;

export type Gender = 'male' | 'female' | 'prefer_not_to_say';

export type AgeGroup =
  | 'under_18'
  | '18_24'
  | '25_34'
  | '35_44'
  | '45_59'
  | '60_plus'
  | 'unknown';

export type ReviewStatus =
  | 'draft'
  | 'in_review'
  | 'approved'
  | 'needs_update'
  | 'suspended';

export type ContentStatus =
  | 'draft'
  | 'in_review'
  | 'approved'
  | 'published'
  | 'rejected';

export type RightsStatus =
  | 'owned'
  | 'licensed'
  | 'public_domain'
  | 'needs_permission';

export type KnowledgeLayerId =
  | 'scripture'
  | 'tafsir_commentary'
  | 'fiqh_opinion'
  | 'editorial_summary'
  | 'human_sciences';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface EncyclopediaBranch {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  focusTopics: {
    ar: string[];
    en: string[];
  };
  requiredLayers: KnowledgeLayerId[];
  editorialNote?: LocalizedText;
}

export interface SpecialNotice {
  type: 'scholarly' | 'licensing' | 'ethics' | 'child_safety' | 'ai_boundary';
  title: LocalizedText;
  body: LocalizedText;
}

export interface AgeTrack {
  id: string;
  range: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  approach: LocalizedText;
}

export interface EncyclopediaDefinition {
  id: string;
  order: number;
  group: EncyclopediaGroupId;
  iconKey: string;
  title: LocalizedText;
  shortTitle: LocalizedText;
  subtitle: LocalizedText;
  mission: LocalizedText;
  whatYouWillFind: {
    ar: string[];
    en: string[];
  };
  branches: EncyclopediaBranch[];
  relatedIds: string[];
  specialNotice?: SpecialNotice;
  ageTracks?: AgeTrack[];
  targetPhase: 1 | 2 | 3 | 4 | 5;
  stage1Interactive?: boolean;
}

export interface LocalBookmark {
  id: string;
  type: 'encyclopedia' | 'branch';
  encyclopediaId: string;
  branchId?: string;
  savedAt: string;
}

export interface ReminderItem {
  id: string;
  title: string;
  notes?: string;
  dueAt?: string;
  completed: boolean;
  encyclopediaId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  birthDate?: string; // YYYY-MM-DD
  gender?: Gender;
  country?: string;
  bio?: string;
  preferredLang: Language;
  preferredTheme: ThemeMode;
  readingScale: ReadingScale;
  createdAt?: string;
  updatedAt?: string;
}

export interface RoleAssignmentRecord {
  uid: string;
  email: string;
  displayName?: string;
  role: AssignableRole;
  assignedBy: string;
  updatedAt?: string;
}

export interface AuditLogRecord {
  id: string;
  actorUid: string;
  actorEmail: string;
  actorRole: 'super_admin' | 'editor' | 'reviewer' | 'moderator';
  action: string;
  targetCollection: string;
  targetId: string;
  summary: string;
  createdAt: string;
}

// ============================================================================
// PHASE 3: ADMIN CMS & ANALYTICS TYPES
// ============================================================================

export type CmsButtonColor = 'petrol' | 'gold' | 'olive' | 'outline';
export type CmsButtonVariant = 'solid' | 'outline' | 'soft';
export type CmsButtonIcon =
  | 'none'
  | 'arrow'
  | 'book'
  | 'search'
  | 'shield'
  | 'sparkles'
  | 'play'
  | 'user';

export interface CmsButtonConfig {
  id: string;
  labelAr: string;
  labelEn: string;
  href: string; // e.g. "/quran", "/radio", "/inheritance", "/zakah", "/search", "/account", "/page/about", or https://...
  color: CmsButtonColor;
  variant: CmsButtonVariant;
  icon: CmsButtonIcon;
  placement?: 'hero' | 'top_bar' | 'footer' | 'section';
}

export type CmsBlockType =
  | 'hero'
  | 'text'
  | 'image'
  | 'gallery'
  | 'buttons'
  | 'cards'
  | 'faq'
  | 'video'
  | 'highlight'
  | 'counter'
  | 'cta';

export interface CmsCardItem {
  id: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  link?: string;
}

export interface CmsFaqItem {
  id: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
}

export interface CmsCounterItem {
  id: string;
  value: string;
  labelAr: string;
  labelEn: string;
}

export interface CmsGalleryItem {
  id: string;
  url: string;
  captionAr: string;
  captionEn: string;
}

export interface CmsBlock {
  id: string;
  type: CmsBlockType;
  visible: boolean;
  // Common text
  kickerAr?: string;
  kickerEn?: string;
  headingAr?: string;
  headingEn?: string;
  bodyAr?: string;
  bodyEn?: string;
  // Image / media
  imageUrl?: string;
  imageAltAr?: string;
  imageAltEn?: string;
  imageSize?: 'sm' | 'md' | 'lg' | 'full';
  imageAlign?: 'start' | 'center' | 'end';
  // Video
  videoUrl?: string;
  videoCaptionAr?: string;
  videoCaptionEn?: string;
  // Highlight tone
  tone?: 'petrol' | 'gold' | 'olive' | 'sand';
  // Collections
  buttons?: CmsButtonConfig[];
  cards?: CmsCardItem[];
  faqs?: CmsFaqItem[];
  counters?: CmsCounterItem[];
  gallery?: CmsGalleryItem[];
}

export interface CmsPageRecord {
  id: string;
  slug: string;
  pageType: 'home' | 'encyclopedia' | 'custom';
  encyclopediaId?: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  missionAr: string;
  missionEn: string;
  blocks: CmsBlock[];
  buttons: CmsButtonConfig[];
  order: number;
  showInNav: boolean;
  status: ContentStatus;
  rightsStatus: RightsStatus;
  reviewerNotes?: string;
  authorId: string;
  reviewerId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CmsThemeConfig {
  petrol: string;
  gold: string;
  olive: string;
  dayCanvas: string;
  nightCanvas: string;
  fontDisplayAr: string;
  fontBodyAr: string;
  fontDisplayEn: string;
  fontBodyEn: string;
  logoUrl: string;
  logoMediaId?: string;
  preserveOriginalLogo?: boolean;
  heroManifestoBgUrl?: string;
  heroManifestoBgMediaId?: string;
  heroManifestoBgVisible?: boolean;
  heroManifestoBgOpacity?: number;
  androidApkUrl?: string;
  androidApkVersion?: string;
  windowsExeUrl?: string;
  windowsPortableUrl?: string;
  linuxAppImageUrl?: string;
  linuxDebUrl?: string;
}

export interface CmsLocalizedLabelOverride {
  ar?: string;
  en?: string;
}

export interface CmsMenuConfig {
  groupOrder: EncyclopediaGroupId[];
  encyclopediaOrder: string[];
  hiddenEncyclopediaIds: string[];
  encyclopediaLabels?: Record<string, CmsLocalizedLabelOverride>;
  quickLaunchOrder?: string[];
  hiddenQuickLaunchIds?: string[];
  quickLaunchLabels?: Record<string, CmsLocalizedLabelOverride>;
  tourOrder?: string[];
  hiddenTourIds?: string[];
  tourLabels?: Record<string, CmsLocalizedLabelOverride>;
}

export interface CmsSiteSettings {
  theme: CmsThemeConfig;
  menu: CmsMenuConfig;
  globalButtons: CmsButtonConfig[];
  updatedBy?: string;
  updatedAt?: string;
}

export interface CmsRevisionRecord {
  id: string;
  targetType: 'page' | 'settings';
  targetId: string;
  label: string;
  snapshotJson: string;
  actorUid: string;
  actorEmail: string;
  createdAt: string;
}

export interface CmsMediaRecord {
  id: string;
  name: string;
  altAr?: string;
  altEn?: string;
  url: string;
  mimeType: string;
  originalKB: number;
  compressedKB: number;
  width: number;
  height: number;
  storageType: 'firebase_storage' | 'compressed_inline' | 'external_url';
  uploadedBy: string;
  createdAt: string;
}

export interface AnalyticsSessionRecord {
  id: string;
  ownerId: string;
  dateKey: string;
  country: string;
  gender: Gender | 'unknown';
  ageGroup: AgeGroup;
  deviceType: 'mobile' | 'tablet' | 'desktop';
  pageViews: number;
  clicks: number;
  lastPath: string;
  topPaths: Record<string, number>;
  createdAt?: string;
  updatedAt?: string;
}

export interface CmsBackupPayload {
  version: number;
  exportedAt: string;
  exportedBy: string;
  settings: CmsSiteSettings;
  pages: CmsPageRecord[];
}

// ============================================================================
// PHASE 4: UNIFIED SCHOLARLY CONTENT, REVIEW WORKFLOW & BULK IMPORT TYPES
// ============================================================================

export type HadithGrade = 'sahih' | 'hasan' | 'daif' | 'mawdu' | 'unverified';

export type QuranRevelationType = 'makki' | 'madani';

export interface ContentEntryRecord {
  id: string;
  encyclopediaId: string;
  branchId?: string;
  knowledgeLayer: KnowledgeLayerId;
  titleAr: string;
  titleEn?: string;
  bodyAr: string;
  bodyEn?: string;
  summaryAr?: string;
  summaryEn?: string;
  tags: string[];
  // Mandatory Source Provenance
  sourceName: string;
  sourceAuthor?: string;
  sourceEdition?: string;
  sourcePage?: string;
  sourceUrl?: string;
  // Quran specialized metadata
  surahNumber?: number;
  surahNameAr?: string;
  ayahNumber?: number;
  ayahEndNumber?: number;
  revelationType?: QuranRevelationType;
  juzNumber?: number;
  // Hadith specialized metadata
  hadithNarrator?: string;
  hadithBook?: string;
  hadithNumber?: string;
  hadithGrade?: HadithGrade;
  hadithGrader?: string;
  // Tafsir / Fiqh / Library specialized metadata
  commentatorName?: string;
  madhhabOrSchool?: string;
  // Governance & Editorial Review
  status: ContentStatus;
  rightsStatus: RightsStatus;
  authorId: string;
  authorEmail: string;
  authorName?: string;
  reviewerId?: string;
  reviewerEmail?: string;
  reviewerName?: string;
  reviewerNotes?: string;
  approvedAt?: string;
  publishedAt?: string;
  importBatchId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BulkImportDraftEntry {
  encyclopediaId: string;
  branchId?: string;
  knowledgeLayer: KnowledgeLayerId;
  titleAr: string;
  titleEn?: string;
  bodyAr: string;
  bodyEn?: string;
  summaryAr?: string;
  summaryEn?: string;
  tags: string[];
  sourceName: string;
  sourceAuthor?: string;
  sourceEdition?: string;
  sourcePage?: string;
  sourceUrl?: string;
  surahNumber?: number;
  surahNameAr?: string;
  ayahNumber?: number;
  ayahEndNumber?: number;
  revelationType?: QuranRevelationType;
  juzNumber?: number;
  hadithNarrator?: string;
  hadithBook?: string;
  hadithNumber?: string;
  hadithGrade?: HadithGrade;
  hadithGrader?: string;
  commentatorName?: string;
  madhhabOrSchool?: string;
  rightsStatus: RightsStatus;
  status: ContentStatus;
}

export interface BulkImportRowResult {
  rowNumber: number;
  entry?: BulkImportDraftEntry;
  errors: string[];
  warnings: string[];
}

export interface QuranDatasetValidationReport {
  isQuranBatch: boolean;
  totalQuranRows: number;
  uniqueSurahsCount: number;
  totalOfficialSurahs: number; // 114
  totalOfficialAyahs: number; // 6236
  validAyahKeysCount: number;
  duplicateAyahKeys: string[];
  outOfRangeAyahErrors: string[];
  completeSurahsCount: number;
  incompleteSurahs: Array<{
    surahNumber: number;
    surahNameAr: string;
    found: number;
    expected: number;
  }>;
  isCompleteMushaf: boolean;
}

export type AccountTab = 'profile' | 'family' | 'auth' | 'roles' | 'audit' | 'security';

export type AdminTab =
  | 'overview'
  | 'broadcasts'
  | 'entries'
  | 'import'
  | 'chatbot'
  | 'pages'
  | 'drafts'
  | 'buttons'
  | 'media'
  | 'visuals'
  | 'menus'
  | 'members'
  | 'analytics'
  | 'revisions'
  | 'backup'
  | 'audit';

// ============================================================================
// PHASE 5: ZERO-API AL-ZAHID ASSISTANT TYPES
// ============================================================================

export interface EgyptianGlossaryEntry {
  colloquial: string;
  formalTerms: string[];
}

export interface ChatbotSettingsConfig {
  glossary: EgyptianGlossaryEntry[];
  welcomeAr: string;
  welcomeEn: string;
  toneNoteAr: string;
  suggestedByEncyclopedia: Record<string, { ar: string[]; en: string[] }>;
  updatedBy?: string;
  updatedAt?: string;
}

export type ChatbotUnansweredStatus = 'pending' | 'answered' | 'dismissed';

export interface ChatbotUnansweredRecord {
  id: string;
  ownerId: string;
  askerName?: string;
  askerEmail?: string;
  questionText: string;
  lang: Language;
  pageContext?: string;
  status: ChatbotUnansweredStatus;
  adminNotes?: string;
  adminReply?: string;
  repliedBy?: string;
  repliedAt?: string;
  userReadReply?: boolean;
  linkedEntryId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChatbotFeedbackRecord {
  id: string;
  ownerId: string;
  queryText: string;
  rating: 'helpful' | 'not_helpful';
  matchedCount: number;
  pageContext?: string;
  createdAt: string;
}

export type MethodologyTab =
  | 'charter'
  | 'ethics'
  | 'rights'
  | 'terms'
  | 'privacy'
  | 'layers'
  | 'review'
  | 'design';

export type AppRoute =
  | { view: 'home' }
  | { view: 'radio'; stationId?: string }
  | { view: 'memorization'; surah?: number; ayah?: number }
  | { view: 'group_khatmah'; code?: string }
  | { view: 'inheritance' }
  | { view: 'zakah' }
  | { view: 'companion' }
  | { view: 'family_challenge' }
  | { view: 'promo_cards' }
  | { view: 'encyclopedia'; slug: string; branchId?: string }
  | { view: 'scholar'; scholarId: string; volumeId?: string; chapterId?: string }
  | { view: 'entry'; id: string }
  | { view: 'custom_page'; slug: string }
  | { view: 'methodology'; tab?: MethodologyTab }
  | { view: 'search'; query?: string }
  | { view: 'account'; tab?: AccountTab }
  | { view: 'admin'; tab?: AdminTab }
  | { view: 'not_found'; attemptedPath: string };
