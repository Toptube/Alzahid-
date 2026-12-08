import React, { useMemo, useState } from 'react';
import {
  Bell,
  BellOff,
  CalendarDays,
  Check,
  Moon,
  Palette,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  getHijriDateInfo,
  getUpcomingHijriOccasions,
  loadHijriNotifsEnabled,
  saveHijriNotifsEnabled,
  type HijriOccasion,
} from '../../lib/hijriCalendarService';
import { queueStudioCardAndNavigate } from '../../lib/studioBridge';

export const HijriCalendarWorkspace: React.FC = () => {
  const { lang, navigate } = useApp();
  const isAr = lang === 'ar';

  const [notifsOn, setNotifsOn] = useState<boolean>(() => loadHijriNotifsEnabled());
  const [savedToast, setSavedToast] = useState<boolean>(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const hijri = useMemo(() => getHijriDateInfo(new Date()), []);
  const upcoming = useMemo(() => getUpcomingHijriOccasions(new Date()), []);

  const handleToggleNotifs = () => {
    const next = !notifsOn;
    setNotifsOn(next);
    saveHijriNotifsEnabled(next);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  const handleDesignOccasionCard = (occ: HijriOccasion) => {
    queueStudioCardAndNavigate(
      {
        kicker: isAr ? occ.titleAr : occ.titleEn,
        mainText: isAr ? occ.greetingAr : occ.greetingEn,
        source: isAr ? occ.sourceAr : occ.sourceEn,
        isQuranText: false,
      },
      navigate
    );
  };

  return (
    <div className="p-4 sm:p-6 space-y-5">
      {/* Today's Hijri Date & Seasonal Notification Control */}
      <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zahed-gold)]">
              <Moon className="w-3.5 h-3.5" />
              <span>{isAr ? 'التقويم الهجري والمواسم الإيمانية' : 'Hijri Calendar & Sacred Seasons'}</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold leading-snug tabular-nums">
              {isAr ? hijri.formattedAr : hijri.formattedEn}
            </h3>
            <p className="text-xs text-[var(--zahed-ivory)]/80">
              {hijri.isWhiteDay
                ? isAr
                  ? 'اليوم من الأيام البيض المباركة (١٣، ١٤، ١٥) — يُستحب صيامه.'
                  : 'Today is one of the blessed White Days (13th, 14th, 15th) — voluntary fasting recommended.'
                : hijri.isMondayOrThursday
                  ? isAr
                    ? `اليوم ${hijri.weekdayAr} — تُعرض فيه الأعمال ويُسنّ صيامه لمن استطاع.`
                    : `Today is ${hijri.weekdayEn} — a Sunnah day of voluntary fasting.`
                  : isAr
                    ? 'الأيام البيض القادمة: ١٣، ١٤، ١٥ من الشهر الهجري الجاري.'
                    : 'Next White Days: 13th, 14th & 15th of the current Hijri month.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleNotifs}
            className={`h-10 px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              notifsOn
                ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                : 'border-white/25 bg-white/10 text-white/90'
            }`}
          >
            {savedToast ? (
              <>
                <Check className="w-4 h-4" />
                <span>{isAr ? 'تم الحفظ ✓' : 'Saved ✓'}</span>
              </>
            ) : notifsOn ? (
              <>
                <Bell className="w-4 h-4" />
                <span>{isAr ? 'تنبيهات المواسم مفعّلة ✓' : 'Season Alerts On ✓'}</span>
              </>
            ) : (
              <>
                <BellOff className="w-4 h-4" />
                <span>{isAr ? 'تفعيل تنبيهات المواسم' : 'Enable Season Alerts'}</span>
              </>
            )}
          </button>
        </div>

        <p className="text-[11px] text-[var(--zahed-ivory)]/75 leading-relaxed pt-2 border-t border-white/15">
          {isAr
            ? 'يصلك إشعار تهنئة وتذكير بالأعمال المستحبة تلقائياً في غرة رجب، الإسراء والمعراج، غرة شعبان، النصف من شعبان، ليلة الرؤية وغرة رمضان، ليلة القدر، الأيام البيض، يوم عرفة والأعياد.'
            : 'Automatically notifies you with greetings and recommended deeds on 1st Rajab, Isra & Mi’raj, 1st Sha’ban, Mid-Sha’ban, Ramadan Sighting, Laylatul Qadr, White Days, Arafah, and Eid.'}
        </p>
      </div>

      {/* Upcoming Islamic Seasons Timeline List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-editorial text-lg font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-[var(--accent-secondary)]" />
            <span>{isAr ? 'المناسبات والمواسم القادمة' : 'Upcoming Islamic Seasons'}</span>
          </h4>
          <span className="text-xs text-[var(--text-muted)] tabular-nums">
            {isAr ? `${upcoming.length} مناسبة موثّقة` : `${upcoming.length} verified occasions`}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {upcoming.map((occ) => {
            const isExpanded = expandedId === occ.id || occ.isToday;
            return (
              <article
                key={occ.id}
                className={`rounded-2xl border p-4 space-y-3 transition-colors ${
                  occ.isToday
                    ? 'border-[var(--zahed-gold)] bg-[var(--zahed-gold)]/10'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-[11px] font-bold text-[var(--accent-secondary)] tabular-nums">
                      {occ.isToday
                        ? isAr
                          ? '✨ اليوم بإذن الله'
                          : '✨ Today'
                        : isAr
                          ? `متبقي قرابة ${occ.daysUntil} يوماً`
                          : `In approx. ${occ.daysUntil} days`}
                    </div>
                    <h5 className="font-editorial text-base font-bold text-[var(--text-primary)] leading-snug">
                      {isAr ? occ.titleAr : occ.titleEn}
                    </h5>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDesignOccasionCard(occ)}
                    title={isAr ? 'صمّم تهنئة كبطاقة في استوديو الزاهد' : 'Design greeting card in Studio'}
                    className="h-8 px-2.5 rounded-lg border border-[var(--accent-gold-line)] bg-[var(--bg-surface)] hover:border-[var(--zahed-gold)] text-[11px] font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>{isAr ? 'صمّم تهنئة' : 'Card'}</span>
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {isAr ? occ.virtueAr : occ.virtueEn}
                </p>

                {isExpanded ? (
                  <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
                    <div className="text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[var(--accent-secondary)]" />
                      <span>{isAr ? 'أبرز الأعمال المستحبة:' : 'Recommended Deeds:'}</span>
                    </div>
                    <ul className="space-y-1 text-xs text-[var(--text-secondary)] list-disc ps-4">
                      {(isAr ? occ.recommendedDeedsAr : occ.recommendedDeedsEn).map((deed) => (
                        <li key={deed}>{deed}</li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-[var(--text-muted)] pt-1">
                      {isAr ? 'المصدر:' : 'Source:'} {isAr ? occ.sourceAr : occ.sourceEn}
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setExpandedId(occ.id)}
                    className="text-xs font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] hover:underline cursor-pointer"
                  >
                    {isAr ? 'عرض الأعمال المستحبة والمصدر ←' : 'View recommended deeds & source →'}
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
