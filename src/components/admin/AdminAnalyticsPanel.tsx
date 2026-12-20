import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Globe2,
  MousePointerClick,
  RefreshCw,
  Search,
  Users,
  Eye,
} from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  db,
  handleFirestoreError,
  isBootstrappedSuperAdminEmail,
  OperationType,
} from '../../lib/firebase';
import {
  calculateAgeFromBirthDate,
  getAgeGroupFromBirthDate,
  getAgeGroupLabel,
  getCountryLabel,
  getGenderLabel,
} from '../../lib/demographics';
import type {
  AgeGroup,
  AnalyticsSessionRecord,
  AssignableRole,
  Gender,
  RoleAssignmentRecord,
  UserProfileRecord,
} from '../../types/zahed';

const ASSIGNABLE_ROLES: AssignableRole[] = [
  'super_admin',
  'editor',
  'reviewer',
  'moderator',
  'member',
];

function roleLabel(role: AssignableRole, lang: 'ar' | 'en'): string {
  const map: Record<AssignableRole, { ar: string; en: string }> = {
    super_admin: { ar: 'مسؤول أعلى', en: 'Super Admin' },
    editor: { ar: 'مدير محتوى', en: 'Content Editor' },
    reviewer: { ar: 'مراجع علمي', en: 'Scholarly Reviewer' },
    moderator: { ar: 'مشرف مجتمع', en: 'Community Moderator' },
    member: { ar: 'عضو', en: 'Member' },
  };
  return map[role][lang];
}

function formatTs(val: unknown): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  const ts = val as Timestamp;
  if (typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return '';
}

interface AdminAnalyticsPanelProps {
  mode: 'members' | 'analytics';
}

export const AdminAnalyticsPanel: React.FC<AdminAnalyticsPanelProps> = ({ mode }) => {
  const { lang } = useApp();
  const { user, isSuperAdmin, writeAuditLog } = useAuth();
  const isAr = lang === 'ar';

  const [loading, setLoading] = useState(false);
  const [members, setMembers] = useState<UserProfileRecord[]>([]);
  const [rolesMap, setRolesMap] = useState<Record<string, RoleAssignmentRecord>>({});
  const [sessions, setSessions] = useState<AnalyticsSessionRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState<string>('all');
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadAllData = useCallback(async () => {
    if (!isSuperAdmin) return;
    setLoading(true);
    try {
      const [usersSnap, rolesSnap, sessSnap] = await Promise.all([
        getDocs(query(collection(db, 'users'), limit(200))),
        getDocs(query(collection(db, 'roles'), limit(200))),
        getDocs(
          query(collection(db, 'analytics_sessions'), orderBy('updatedAt', 'desc'), limit(200))
        ),
      ]);

      setMembers(
        usersSnap.docs.map((d) => {
          const data = d.data();
          return {
            uid: d.id,
            displayName: String(data.displayName || ''),
            email: String(data.email || ''),
            photoURL: data.photoURL ? String(data.photoURL) : undefined,
            birthDate: data.birthDate ? String(data.birthDate) : undefined,
            gender:
              data.gender === 'male' ||
              data.gender === 'female' ||
              data.gender === 'prefer_not_to_say'
                ? (data.gender as Gender)
                : undefined,
            country: data.country ? String(data.country) : undefined,
            bio: data.bio ? String(data.bio) : undefined,
            preferredLang: data.preferredLang === 'en' ? 'en' : 'ar',
            preferredTheme: data.preferredTheme === 'light' ? 'light' : 'dark',
            readingScale:
              data.readingScale === 'senior'
                ? 'senior'
                : data.readingScale === 'large'
                  ? 'large'
                  : 'normal',
            createdAt: formatTs(data.createdAt),
            updatedAt: formatTs(data.updatedAt),
          };
        })
      );

      const nextRoles: Record<string, RoleAssignmentRecord> = {};
      rolesSnap.docs.forEach((d) => {
        const data = d.data();
        nextRoles[d.id] = {
          uid: d.id,
          email: String(data.email || ''),
          displayName: data.displayName ? String(data.displayName) : undefined,
          role: (data.role as AssignableRole) || 'member',
          assignedBy: String(data.assignedBy || ''),
          updatedAt: formatTs(data.updatedAt),
        };
      });
      setRolesMap(nextRoles);

      setSessions(
        sessSnap.docs.map((d) => {
          const data = d.data();
          let topPaths: Record<string, number> = {};
          try {
            topPaths = JSON.parse(String(data.topPathsJson || '{}'));
          } catch {
            topPaths = {};
          }
          return {
            id: d.id,
            ownerId: String(data.ownerId || ''),
            dateKey: String(data.dateKey || ''),
            country: String(data.country || 'OTHER'),
            gender: (data.gender as AnalyticsSessionRecord['gender']) || 'unknown',
            ageGroup: (data.ageGroup as AgeGroup) || 'unknown',
            deviceType:
              data.deviceType === 'mobile' || data.deviceType === 'tablet'
                ? data.deviceType
                : 'desktop',
            pageViews: Number(data.pageViews || 0),
            clicks: Number(data.clicks || 0),
            lastPath: String(data.lastPath || 'home'),
            topPaths,
            createdAt: formatTs(data.createdAt),
            updatedAt: formatTs(data.updatedAt),
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'users|roles|analytics_sessions');
    } finally {
      setLoading(false);
    }
  }, [isSuperAdmin]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const handleAssignRole = async (member: UserProfileRecord, nextRole: AssignableRole) => {
    if (!isSuperAdmin || !user?.email) return;
    setFeedback(null);
    try {
      await setDoc(doc(db, 'roles', member.uid), {
        uid: member.uid,
        email: member.email.toLowerCase().slice(0, 254),
        displayName: member.displayName.slice(0, 100),
        role: nextRole,
        assignedBy: user.email.toLowerCase().slice(0, 254),
        updatedAt: serverTimestamp(),
      });
      await writeAuditLog({
        action: 'assign_role',
        targetCollection: 'roles',
        targetId: member.uid,
        summary: `Assigned role "${nextRole}" to ${member.email}`,
      });
      setFeedback(
        isAr
          ? `تم تحديث دور ${member.displayName} إلى «${roleLabel(nextRole, 'ar')}» وتسجيل العملية.`
          : `Updated ${member.displayName} to "${roleLabel(nextRole, 'en')}".`
      );
      await loadAllData();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `roles/${member.uid}`);
    }
  };

  // Filtered members list
  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return members.filter((m) => {
      if (genderFilter !== 'all' && (m.gender || 'unknown') !== genderFilter) return false;
      if (!q) return true;
      return (
        m.displayName.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        (m.country || '').toLowerCase().includes(q) ||
        (m.bio || '').toLowerCase().includes(q)
      );
    });
  }, [members, searchQuery, genderFilter]);

  // Analytics Aggregations (combining member profiles + session activity)
  const analytics = useMemo(() => {
    const totalPageViews = sessions.reduce((acc, s) => acc + s.pageViews, 0);
    const totalClicks = sessions.reduce((acc, s) => acc + s.clicks, 0);

    const genderCounts: Record<string, number> = {};
    const countryCounts: Record<string, number> = {};
    const ageCounts: Record<AgeGroup, number> = {
      under_18: 0,
      '18_24': 0,
      '25_34': 0,
      '35_44': 0,
      '45_59': 0,
      '60_plus': 0,
      unknown: 0,
    };
    const deviceCounts: Record<string, number> = { mobile: 0, tablet: 0, desktop: 0 };
    const pathCounts: Record<string, number> = {};
    const dailyCounts: Record<string, { views: number; clicks: number }> = {};

    // Member demographic aggregates
    members.forEach((m) => {
      const g = m.gender || 'unknown';
      genderCounts[g] = (genderCounts[g] || 0) + 1;

      const c = m.country || 'OTHER';
      countryCounts[c] = (countryCounts[c] || 0) + 1;

      const ag = getAgeGroupFromBirthDate(m.birthDate);
      ageCounts[ag] = (ageCounts[ag] || 0) + 1;
    });

    // Session activity aggregates
    sessions.forEach((s) => {
      deviceCounts[s.deviceType] = (deviceCounts[s.deviceType] || 0) + 1;
      if (!dailyCounts[s.dateKey]) {
        dailyCounts[s.dateKey] = { views: 0, clicks: 0 };
      }
      dailyCounts[s.dateKey].views += s.pageViews;
      dailyCounts[s.dateKey].clicks += s.clicks;

      Object.entries(s.topPaths || {}).forEach(([path, count]) => {
        pathCounts[path] = (pathCounts[path] || 0) + Number(count || 0);
      });
    });

    const topCountries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]);
    const topPaths = Object.entries(pathCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    const dailyTrend = Object.entries(dailyCounts)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-10);

    return {
      totalMembers: members.length,
      totalSessions: sessions.length,
      totalPageViews,
      totalClicks,
      uniqueCountries: Object.keys(countryCounts).filter((k) => k !== 'OTHER').length,
      genderCounts,
      topCountries,
      ageCounts,
      deviceCounts,
      topPaths,
      dailyTrend,
    };
  }, [members, sessions]);

  if (!isSuperAdmin) {
    return (
      <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-secondary)]">
        {isAr
          ? 'هذا القسم متاح للمسؤول الأعلى فقط حفاظاً على خصوصية الأعضاء.'
          : 'This section is restricted to Super Admins to protect member privacy.'}
      </div>
    );
  }

  // =========================================================================
  // MODE 1: REGISTERED MEMBERS DIRECTORY
  // =========================================================================
  if (mode === 'members') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)]">
              {isAr ? 'دليل الأعضاء المسجلين وإدارة الأدوار' : 'Registered Members & Roles Directory'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {isAr
                ? `إجمالي الأعضاء المسجلين: ${members.length} — مع عرض الصورة، السن التلقائي، النوع، البلد، والنبذة الشخصية.`
                : `Total registered members: ${members.length} — showing avatar, auto-calculated age, gender, country, and bio.`}
            </p>
          </div>
          <button
            type="button"
            onClick={loadAllData}
            className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{isAr ? 'تحديث' : 'Refresh'}</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'ابحث بالاسم أو البريد أو البلد...' : 'Search by name, email, or country...'}
              className="w-full min-h-[42px] ps-9 pe-3 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
            />
          </div>
          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className="min-h-[42px] px-3 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)]"
          >
            <option value="all">{isAr ? 'كل الأنواع' : 'All Genders'}</option>
            <option value="male">{getGenderLabel('male', lang)}</option>
            <option value="female">{getGenderLabel('female', lang)}</option>
            <option value="prefer_not_to_say">{getGenderLabel('prefer_not_to_say', lang)}</option>
            <option value="unknown">{isAr ? 'غير محدد' : 'Unspecified'}</option>
          </select>
        </div>

        {feedback && (
          <div className="rounded-xl border border-[var(--status-approved)]/40 bg-[var(--bg-surface)] px-4 py-3 text-xs sm:text-sm text-[var(--status-approved)]">
            {feedback}
          </div>
        )}

        {loading ? (
          <p className="text-sm text-[var(--text-muted)]">
            {isAr ? 'جاري تحميل بيانات الأعضاء...' : 'Loading members...'}
          </p>
        ) : filteredMembers.length === 0 ? (
          <p className="text-sm text-[var(--text-secondary)]">
            {isAr ? 'لا توجد نتائج مطابقة.' : 'No matching members found.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {filteredMembers.map((member) => {
              const age = calculateAgeFromBirthDate(member.birthDate);
              const isPermanentAdmin = isBootstrappedSuperAdminEmail(member.email);
              const currentRole: AssignableRole = isPermanentAdmin
                ? 'super_admin'
                : rolesMap[member.uid]?.role || 'member';

              return (
                <article
                  key={member.uid}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    {member.photoURL ? (
                      <img
                        src={member.photoURL}
                        alt={member.displayName}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover border border-[var(--accent-gold)] shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center font-editorial text-lg font-bold shrink-0">
                        {(member.displayName || member.email || 'Z').charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-sm sm:text-base text-[var(--text-primary)]">
                          {member.displayName}
                        </h3>
                        <span className="text-xs text-[var(--text-muted)]" dir="ltr">
                          {member.email}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-secondary)]">
                        <span>
                          <strong className="text-[var(--text-muted)] font-medium">
                            {isAr ? 'النوع:' : 'Gender:'}
                          </strong>{' '}
                          {getGenderLabel(member.gender, lang)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          <strong className="text-[var(--text-muted)] font-medium">
                            {isAr ? 'السن:' : 'Age:'}
                          </strong>{' '}
                          {age !== null
                            ? isAr
                              ? `${age} سنة (${member.birthDate})`
                              : `${age} yrs (${member.birthDate})`
                            : isAr
                              ? 'غير محدد'
                              : 'Not set'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          <strong className="text-[var(--text-muted)] font-medium">
                            {isAr ? 'البلد:' : 'Country:'}
                          </strong>{' '}
                          {getCountryLabel(member.country, lang)}
                        </span>
                        {member.createdAt && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[var(--text-muted)] tabular-nums">
                              {isAr ? 'تاريخ التسجيل:' : 'Joined:'}{' '}
                              {new Date(member.createdAt).toLocaleDateString(
                                isAr ? 'ar-EG' : 'en-US'
                              )}
                            </span>
                          </>
                        )}
                      </div>

                      {member.bio && (
                        <p className="text-xs text-[var(--text-secondary)] bg-[var(--bg-canvas)] rounded-lg px-3 py-2 border border-[var(--border-hairline)]">
                          {member.bio}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    {isPermanentAdmin ? (
                      <span className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                        {isAr ? 'مسؤول أعلى أساسي' : 'Primary Super Admin'}
                      </span>
                    ) : (
                      <select
                        value={currentRole}
                        onChange={(e) =>
                          handleAssignRole(member, e.target.value as AssignableRole)
                        }
                        className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                      >
                        {ASSIGNABLE_ROLES.map((r) => (
                          <option key={r} value={r}>
                            {roleLabel(r, lang)}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // MODE 2: SUPER ADMIN VISITOR & CLICK ANALYTICS REPORT
  // =========================================================================
  const maxCountryCount = Math.max(1, ...(analytics.topCountries.map(([, c]) => c) || [1]));
  const maxAgeCount = Math.max(1, ...Object.values(analytics.ageCounts));
  const maxPathCount = Math.max(1, ...(analytics.topPaths.map(([, c]) => c) || [1]));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[var(--accent-secondary)]" />
            <span>
              {isAr ? 'تحليلات الزوار والنقرات والتقارير الديموغرافية' : 'Visitor, Click & Demographic Analytics'}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            {isAr
              ? 'تقارير حيّة من بيانات الأعضاء وجلسات التصفح: عدد المشاهدات، النقرات، النوع، البلدان، الفئات العمرية، وأكثر الصفحات زيارة.'
              : 'Live reports combining member demographics and browsing sessions: views, clicks, gender, countries, age groups, and top pages.'}
          </p>
        </div>
        <button
          type="button"
          onClick={loadAllData}
          className="min-h-[40px] px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>{isAr ? 'تحديث التقارير' : 'Refresh Reports'}</span>
        </button>
      </div>

      {/* Top KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>{isAr ? 'الأعضاء المسجلون' : 'Registered Members'}</span>
            <Users className="w-4 h-4 text-[var(--accent-secondary)]" />
          </div>
          <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
            {analytics.totalMembers}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>{isAr ? 'إجمالي زيارات الصفحات' : 'Total Page Views'}</span>
            <Eye className="w-4 h-4 text-[var(--accent-secondary)]" />
          </div>
          <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
            {analytics.totalPageViews}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>{isAr ? 'إجمالي النقرات والتفاعل' : 'Total Clicks'}</span>
            <MousePointerClick className="w-4 h-4 text-[var(--accent-secondary)]" />
          </div>
          <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
            {analytics.totalClicks}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>{isAr ? 'الدول الممثَّلة' : 'Countries Represented'}</span>
            <Globe2 className="w-4 h-4 text-[var(--accent-secondary)]" />
          </div>
          <div className="font-editorial text-3xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
            {analytics.uniqueCountries}
          </div>
        </div>
      </div>

      {/* Demographic Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gender Breakdown */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {isAr ? 'توزيع الأعضاء حسب النوع' : 'Breakdown by Gender'}
          </h3>
          <div className="space-y-3">
            {(['male', 'female', 'prefer_not_to_say', 'unknown'] as const).map((gKey) => {
              const count = analytics.genderCounts[gKey] || 0;
              const pct =
                analytics.totalMembers > 0
                  ? Math.round((count / analytics.totalMembers) * 100)
                  : 0;
              return (
                <div key={gKey} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--text-primary)]">
                      {getGenderLabel(gKey, lang)}
                    </span>
                    <span className="text-[var(--text-muted)] tabular-nums">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Age Groups Breakdown */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {isAr ? 'توزيع الفئات العمرية (محسوبة تلقائياً)' : 'Age Group Distribution (Auto-Calculated)'}
          </h3>
          <div className="space-y-2.5">
            {(
              ['under_18', '18_24', '25_34', '35_44', '45_59', '60_plus', 'unknown'] as AgeGroup[]
            ).map((ag) => {
              const count = analytics.ageCounts[ag] || 0;
              const widthPct = Math.round((count / maxAgeCount) * 100);
              return (
                <div key={ag} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--text-primary)]">
                      {getAgeGroupLabel(ag, lang)}
                    </span>
                    <span className="text-[var(--text-muted)] tabular-nums">{count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--zahed-olive)] dark:bg-[var(--zahed-olive-soft)] transition-all"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Countries Breakdown */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {isAr ? 'التوزيع الجغرافي حسب البلد' : 'Geographic Distribution by Country'}
          </h3>
          {analytics.topCountries.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">
              {isAr ? 'لا توجد بيانات بلدان بعد.' : 'No country data recorded yet.'}
            </p>
          ) : (
            <div className="space-y-2.5">
              {analytics.topCountries.slice(0, 8).map(([code, count]) => {
                const widthPct = Math.round((count / maxCountryCount) * 100);
                return (
                  <div key={code} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[var(--text-primary)]">
                        {getCountryLabel(code, lang)}
                      </span>
                      <span className="text-[var(--text-muted)] tabular-nums">{count}</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--zahed-gold-deep)] dark:bg-[var(--zahed-gold)] transition-all"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Top Pages & Devices */}
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5">
          <div className="space-y-3">
            <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
              {isAr ? 'أكثر الصفحات والموسوعات زيارةً' : 'Most Visited Pages & Encyclopedias'}
            </h3>
            {analytics.topPaths.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                {isAr
                  ? 'ستظهر الصفحات الأكثر زيارةً هنا بمجرد تصفح الأعضاء للموسوعة.'
                  : 'Top visited pages will appear here as members browse.'}
              </p>
            ) : (
              <div className="space-y-2">
                {analytics.topPaths.map(([path, count]) => (
                  <div key={path} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[var(--text-primary)]" dir="ltr">
                        {path}
                      </span>
                      <span className="text-[var(--text-muted)] tabular-nums">{count}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--zahed-petrol)] dark:bg-[var(--zahed-gold)]"
                        style={{ width: `${Math.round((count / maxPathCount) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
            <h4 className="text-xs font-bold text-[var(--text-muted)]">
              {isAr ? 'توزيع الأجهزة (جلسات التصفح):' : 'Device Breakdown (Sessions):'}
            </h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              {(['mobile', 'tablet', 'desktop'] as const).map((dev) => (
                <div
                  key={dev}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5"
                >
                  <div className="text-base font-bold text-[var(--text-primary)] tabular-nums">
                    {analytics.deviceCounts[dev] || 0}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {dev === 'mobile'
                      ? isAr
                        ? 'هاتف'
                        : 'Mobile'
                      : dev === 'tablet'
                        ? isAr
                          ? 'تابلت'
                          : 'Tablet'
                        : isAr
                          ? 'كمبيوتر'
                          : 'Desktop'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Daily Activity Trend */}
      {analytics.dailyTrend.length > 0 && (
        <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
          <h3 className="font-editorial text-lg font-bold text-[var(--text-primary)]">
            {isAr ? 'النشاط اليومي (المشاهدات والنقرات)' : 'Daily Activity Trend (Views & Clicks)'}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {analytics.dailyTrend.map(([dateKey, vals]) => (
              <div
                key={dateKey}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-1 text-center"
              >
                <div className="text-[11px] font-mono text-[var(--text-muted)]">{dateKey}</div>
                <div className="text-sm font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                  {vals.views} {isAr ? 'مشاهدة' : 'views'}
                </div>
                <div className="text-xs text-[var(--text-secondary)] tabular-nums">
                  {vals.clicks} {isAr ? 'نقرة' : 'clicks'}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
