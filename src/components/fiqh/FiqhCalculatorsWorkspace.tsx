import React, { useEffect, useMemo, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  Coins,
  Compass,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WORKSPACE_LOCALES } from '../../i18n/workspaceLocales';
import { NEW_FEATURES_LOCALES } from '../../i18n/newFeaturesLocales';
import { HajjUmrahWorkspace } from './HajjUmrahWorkspace';
import {
  detectCountryFromPrayerCity,
  ZAKAH_COUNTRY_LIST,
  ZAKAH_JURISDICTIONS,
  type ZakahCountryId,
} from '../../data/zakahJurisdictions';
import {
  calculateIslamicInheritance,
  type InheritanceInput,
} from '../../lib/inheritanceCalculator';
import { loadSavedPrayerLocation } from '../../lib/prayerTimesService';

export type FiqhWorkspaceTab = 'zakah' | 'inheritance' | 'hajj-umrah';

interface FiqhCalculatorsWorkspaceProps {
  initialTab?: FiqhWorkspaceTab;
  standaloneMode?: 'zakah' | 'inheritance';
}

function formatMoney(amount: number, currencyAr: string, isAr: boolean): string {
  const formatted = new Intl.NumberFormat(isAr ? 'ar-EG' : 'en-US', {
    maximumFractionDigits: 2,
  }).format(Math.round(amount * 100) / 100);
  return `${formatted} ${currencyAr}`;
}

export const FiqhCalculatorsWorkspace: React.FC<FiqhCalculatorsWorkspaceProps> = ({
  initialTab = 'zakah',
  standaloneMode,
}) => {
  const { lang, locale } = useApp();
  const isAr = lang === 'ar';
  const fiqhCopy = WORKSPACE_LOCALES[locale].fiqh;
  const nf = NEW_FEATURES_LOCALES[locale] || NEW_FEATURES_LOCALES.ar;

  const [activeTab, setActiveTab] = useState<FiqhWorkspaceTab>(standaloneMode || initialTab);

  useEffect(() => {
    setActiveTab(standaloneMode || initialTab);
  }, [initialTab, standaloneMode]);

  // =========================================================================
  // 1. Country-Linked Zakah Calculator State (Auto-Synced With Prayer City!)
  // =========================================================================
  const [countryId, setCountryId] = useState<ZakahCountryId>(() => {
    const saved = loadSavedPrayerLocation();
    return detectCountryFromPrayerCity(saved.cityId, saved.customGps?.ianaTz);
  });

  const jurisdiction = ZAKAH_JURISDICTIONS[countryId];
  const [gold24Price, setGold24Price] = useState<number>(jurisdiction.defaultGold24Price);
  const [gold21Price, setGold21Price] = useState<number>(jurisdiction.defaultGold21Price);

  const [cashSavings, setCashSavings] = useState<string>('');
  const [gold24Grams, setGold24Grams] = useState<string>('');
  const [gold21Grams, setGold21Grams] = useState<string>('');
  const [gold18Grams, setGold18Grams] = useState<string>('');
  const [tradeGoods, setTradeGoods] = useState<string>('');
  const [debtsDue, setDebtsDue] = useState<string>('');

  // Auto-sync country if user changes their city in Prayer settings
  useEffect(() => {
    const onLocChanged = () => {
      const saved = loadSavedPrayerLocation();
      const detected = detectCountryFromPrayerCity(saved.cityId, saved.customGps?.ianaTz);
      setCountryId(detected);
      setGold24Price(ZAKAH_JURISDICTIONS[detected].defaultGold24Price);
      setGold21Price(ZAKAH_JURISDICTIONS[detected].defaultGold21Price);
    };
    window.addEventListener('zahed:prayer-location-changed', onLocChanged);
    return () => window.removeEventListener('zahed:prayer-location-changed', onLocChanged);
  }, []);

  const handleCountryChange = (nextId: ZakahCountryId) => {
    setCountryId(nextId);
    setGold24Price(ZAKAH_JURISDICTIONS[nextId].defaultGold24Price);
    setGold21Price(ZAKAH_JURISDICTIONS[nextId].defaultGold21Price);
  };

  const zakahResult = useMemo(() => {
    const num = (v: string) => Math.max(0, Number(v) || 0);
    const gold18Price = gold24Price * (18 / 24);
    const nisabThreshold =
      jurisdiction.nisabKarat === 21
        ? jurisdiction.nisabGrams * gold21Price
        : jurisdiction.nisabGrams * gold24Price;

    const goldValue =
      num(gold24Grams) * gold24Price +
      num(gold21Grams) * gold21Price +
      num(gold18Grams) * gold18Price;

    const grossWealth = num(cashSavings) + goldValue + num(tradeGoods);
    const netZakatable = Math.max(0, grossWealth - num(debtsDue));
    const isDue = netZakatable >= nisabThreshold && nisabThreshold > 0;
    const zakahDue = isDue ? netZakatable * 0.025 : 0;

    return {
      nisabThreshold,
      goldValue,
      grossWealth,
      netZakatable,
      isDue,
      zakahDue,
    };
  }, [
    jurisdiction,
    gold24Price,
    gold21Price,
    cashSavings,
    gold24Grams,
    gold21Grams,
    gold18Grams,
    tradeGoods,
    debtsDue,
  ]);

  // =========================================================================
  // 2. Islamic Inheritance (علم المواريث) Calculator State
  // =========================================================================
  const [inhInput, setInhInput] = useState<InheritanceInput>({
    estateAmount: 120000,
    deceasedGender: 'male',
    hasHusband: false,
    wivesCount: 1,
    sonsCount: 1,
    daughtersCount: 2,
    hasFather: false,
    hasMother: true,
    hasPaternalGrandfather: false,
    hasGrandmother: false,
    fullBrothersCount: 0,
    fullSistersCount: 0,
    maternalSiblingsCount: 0,
  });

  const inhResult = useMemo(() => calculateIslamicInheritance(inhInput), [inhInput]);

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
      {/* Clean 3-Tab Switcher Header (hidden when opened as standalone /zakah or /inheritance page) */}
      {!standaloneMode && (
        <div className="bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] px-4 py-4 sm:px-6 space-y-3.5">
          <div className="space-y-1">
            <div className="text-[11px] font-bold text-[var(--zahed-gold)]">
              {fiqhCopy.badge}
            </div>
            <h2 className="font-editorial text-lg sm:text-xl font-bold flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[var(--zahed-gold)] shrink-0" />
              <span>{fiqhCopy.title}</span>
            </h2>
            <p className="text-xs text-[var(--zahed-ivory)]/80 leading-relaxed">
              {fiqhCopy.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-black/25 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('zakah')}
              className={`min-h-[42px] min-w-0 px-1.5 sm:px-3 py-2 rounded-lg text-[11px] sm:text-sm font-bold inline-flex items-center justify-center gap-1 leading-tight text-center cursor-pointer transition-colors ${
                activeTab === 'zakah'
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-[var(--zahed-ivory)]/85 hover:text-white'
              }`}
            >
              <Coins className="w-3.5 h-3.5 shrink-0" />
              <span>{nf.zakahShortTab}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('inheritance')}
              className={`min-h-[42px] min-w-0 px-1.5 sm:px-3 py-2 rounded-lg text-[11px] sm:text-sm font-bold inline-flex items-center justify-center gap-1 leading-tight text-center cursor-pointer transition-colors ${
                activeTab === 'inheritance'
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-[var(--zahed-ivory)]/85 hover:text-white'
              }`}
            >
              <Scale className="w-3.5 h-3.5 shrink-0" />
              <span>{nf.inheritanceShortTab}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('hajj-umrah')}
              className={`min-h-[42px] min-w-0 px-1.5 sm:px-3 py-2 rounded-lg text-[11px] sm:text-sm font-bold inline-flex items-center justify-center gap-1 leading-tight text-center cursor-pointer transition-colors ${
                activeTab === 'hajj-umrah'
                  ? 'bg-[var(--zahed-gold)] text-[var(--zahed-midnight)]'
                  : 'text-[var(--zahed-ivory)]/85 hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>{nf.hajjShortTab}</span>
            </button>
          </div>
        </div>
      )}

      {/* ===================================================================
          TAB 1: ZAKAH CALCULATOR
          =================================================================== */}
      {activeTab === 'zakah' ? (
        <div className="p-4 sm:p-6 space-y-5">
          {/* Country & Official Fatwa Authority Selector */}
          <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)]/70 p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-[var(--accent-secondary)]">
                    {isAr ? 'الجهة الشرعية المعتمدة لبلدك:' : 'Recognized Fatwa Authority:'}
                  </div>
                  <div className="font-editorial text-base font-bold text-[var(--text-primary)]">
                    {isAr ? jurisdiction.authorityAr : jurisdiction.authorityEn}
                  </div>
                </div>
              </div>

              <select
                value={countryId}
                onChange={(e) => handleCountryChange(e.target.value as ZakahCountryId)}
                aria-label={isAr ? 'اختر الدولة' : 'Select Country'}
                className="h-9 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] shrink-0"
              >
                {ZAKAH_COUNTRY_LIST.map((j) => (
                  <option key={j.id} value={j.id}>
                    {isAr
                      ? `${j.countryAr} (${j.currencyAr}) — ${j.authorityAr.split(' ')[0]} ${j.authorityAr.split(' ')[1] || ''}`
                      : `${j.countryEn} (${j.currencyCode})`}
                  </option>
                ))}
              </select>
            </div>

            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {isAr ? jurisdiction.rulingSummaryAr : jurisdiction.rulingSummaryEn}
            </p>
            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed border-t border-[var(--border-hairline)] pt-2">
              {isAr ? jurisdiction.jewelryNoteAr : jurisdiction.jewelryNoteEn}
            </p>
          </div>

          {/* Editable Local Gold Prices (For Real-Time Nisab Accuracy) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                {isAr
                  ? `سعر جرام الذهب عيار ٢١ اليوم (${jurisdiction.currencyAr})`
                  : `Today's 21k Gold Price / g (${jurisdiction.currencyCode})`}
              </span>
              <input
                type="number"
                min={0}
                value={gold21Price}
                onChange={(e) => {
                  const v = Math.max(0, Number(e.target.value) || 0);
                  setGold21Price(v);
                  setGold24Price(Math.round((v * 24) / 21));
                }}
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)] tabular-nums"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                {isAr
                  ? `سعر جرام الذهب عيار ٢٤ اليوم (${jurisdiction.currencyAr})`
                  : `Today's 24k Gold Price / g (${jurisdiction.currencyCode})`}
              </span>
              <input
                type="number"
                min={0}
                value={gold24Price}
                onChange={(e) => {
                  const v = Math.max(0, Number(e.target.value) || 0);
                  setGold24Price(v);
                  setGold21Price(Math.round((v * 21) / 24));
                }}
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)] tabular-nums"
              />
            </label>
          </div>

          {/* Wealth Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr
                  ? `النقد والمدخرات البنكية (${jurisdiction.currencyAr})`
                  : `Cash & Bank Savings (${jurisdiction.currencyCode})`}
              </span>
              <input
                type="number"
                min={0}
                placeholder="0"
                value={cashSavings}
                onChange={(e) => setCashSavings(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] tabular-nums"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr
                  ? `بضائع وعروض التجارة (${jurisdiction.currencyAr})`
                  : `Trade Goods & Inventory (${jurisdiction.currencyCode})`}
              </span>
              <input
                type="number"
                min={0}
                placeholder="0"
                value={tradeGoods}
                onChange={(e) => setTradeGoods(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] tabular-nums"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr
                  ? `ديون مستحقة عليك حالياً (${jurisdiction.currencyAr})`
                  : `Immediate Debts Owed (${jurisdiction.currencyCode})`}
              </span>
              <input
                type="number"
                min={0}
                placeholder="0"
                value={debtsDue}
                onChange={(e) => setDebtsDue(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] tabular-nums"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'الذهب المدّخر عيار ٢٤ (بالجرام)' : 'Gold 24k (grams)'}
              </span>
              <input
                type="number"
                min={0}
                placeholder="0"
                value={gold24Grams}
                onChange={(e) => setGold24Grams(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] tabular-nums"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'الذهب المدّخر عيار ٢١ (بالجرام)' : 'Gold 21k (grams)'}
              </span>
              <input
                type="number"
                min={0}
                placeholder="0"
                value={gold21Grams}
                onChange={(e) => setGold21Grams(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] tabular-nums"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr ? 'الذهب المدّخر عيار ١٨ (بالجرام)' : 'Gold 18k (grams)'}
              </span>
              <input
                type="number"
                min={0}
                placeholder="0"
                value={gold18Grams}
                onChange={(e) => setGold18Grams(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] tabular-nums"
              />
            </label>
          </div>

          {/* Live Zakah Summary Card */}
          <div className="rounded-2xl border border-[var(--accent-gold-line)] bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div>
              <div className="text-xs text-[var(--zahed-ivory)]/75">
                {isAr
                  ? `قيمة النصاب (٨٥ جم عيار ${jurisdiction.nisabKarat})`
                  : `Nisab (85g ${jurisdiction.nisabKarat}k Gold)`}
              </div>
              <div className="text-lg font-bold tabular-nums mt-0.5">
                {formatMoney(zakahResult.nisabThreshold, isAr ? jurisdiction.currencyAr : jurisdiction.currencyCode, isAr)}
              </div>
            </div>

            <div>
              <div className="text-xs text-[var(--zahed-ivory)]/75">
                {isAr ? 'صافي الوعاء الزكوي' : 'Net Zakatable Wealth'}
              </div>
              <div className="text-lg font-bold tabular-nums mt-0.5">
                {formatMoney(zakahResult.netZakatable, isAr ? jurisdiction.currencyAr : jurisdiction.currencyCode, isAr)}
              </div>
            </div>

            <div className="rounded-xl bg-white/10 p-3.5 text-center">
              <div className="text-xs font-bold text-[var(--zahed-gold)]">
                {zakahResult.isDue
                  ? isAr
                    ? 'الزكاة الواجبة (٢.٥٪)'
                    : 'Zakah Payable (2.5%)'
                  : isAr
                    ? 'لم يبلغ النصاب بعد'
                    : 'Below Nisab Threshold'}
              </div>
              <div className="text-2xl font-bold tabular-nums mt-1 text-white">
                {formatMoney(zakahResult.zakahDue, isAr ? jurisdiction.currencyAr : jurisdiction.currencyCode, isAr)}
              </div>
            </div>
          </div>
        </div>
      ) : activeTab === 'hajj-umrah' ? (
        <div className="p-4 sm:p-6">
          <HajjUmrahWorkspace />
        </div>
      ) : (
        /* ===================================================================
           TAB 2: ISLAMIC INHERITANCE CALCULATOR (علم المواريث — الفرائض)
           =================================================================== */
        <div className="p-4 sm:p-6 space-y-5">
          {/* Estate Amount & Deceased Gender */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="space-y-1 sm:col-span-2">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                {isAr
                  ? `صافي قيمة التركة بعد الديون والوصية (${jurisdiction.currencyAr})`
                  : `Net Estate Value After Debts (${jurisdiction.currencyCode})`}
              </span>
              <input
                type="number"
                min={0}
                value={inhInput.estateAmount}
                onChange={(e) =>
                  setInhInput((p) => ({
                    ...p,
                    estateAmount: Math.max(0, Number(e.target.value) || 0),
                  }))
                }
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-bold text-[var(--text-primary)] tabular-nums"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-bold text-[var(--text-primary)]">
                {isAr ? 'جنس المتوفى' : 'Deceased'}
              </span>
              <select
                value={inhInput.deceasedGender}
                onChange={(e) => {
                  const gender = e.target.value as 'male' | 'female';
                  setInhInput((p) => ({
                    ...p,
                    deceasedGender: gender,
                    hasHusband: gender === 'female' ? p.hasHusband : false,
                    wivesCount: gender === 'male' ? p.wivesCount : 0,
                  }));
                }}
                className="w-full h-10 px-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs font-bold text-[var(--text-primary)]"
              >
                <option value="male">{isAr ? 'المتوفى رجل' : 'Male Deceased'}</option>
                <option value="female">{isAr ? 'المتوفاة امرأة' : 'Female Deceased'}</option>
              </select>
            </label>
          </div>

          {/* Heirs Matrix */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/50 p-4 space-y-3">
            <div className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[var(--accent-secondary)]" />
              <span>{isAr ? 'تحديد الورثة الأحياء وقت الوفاة:' : 'Select Living Heirs:'}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 text-xs">
              {inhInput.deceasedGender === 'female' ? (
                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inhInput.hasHusband}
                    onChange={(e) => setInhInput((p) => ({ ...p, hasHusband: e.target.checked }))}
                    className="accent-[var(--zahed-petrol)]"
                  />
                  <span className="font-bold">{isAr ? 'الزوج' : 'Husband'}</span>
                </label>
              ) : (
                <label className="p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-2">
                  <span className="font-bold">{isAr ? 'الزوجات' : 'Wives'}</span>
                  <input
                    type="number"
                    min={0}
                    max={4}
                    value={inhInput.wivesCount}
                    onChange={(e) =>
                      setInhInput((p) => ({
                        ...p,
                        wivesCount: Math.min(4, Math.max(0, Number(e.target.value) || 0)),
                      }))
                    }
                    className="w-12 h-7 px-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-center font-bold tabular-nums"
                  />
                </label>
              )}

              <label className="p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-2">
                <span className="font-bold">{isAr ? 'الأبناء' : 'Sons'}</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={inhInput.sonsCount}
                  onChange={(e) =>
                    setInhInput((p) => ({ ...p, sonsCount: Math.max(0, Number(e.target.value) || 0) }))
                  }
                  className="w-12 h-7 px-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-center font-bold tabular-nums"
                />
              </label>

              <label className="p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-2">
                <span className="font-bold">{isAr ? 'البنات' : 'Daughters'}</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={inhInput.daughtersCount}
                  onChange={(e) =>
                    setInhInput((p) => ({
                      ...p,
                      daughtersCount: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-12 h-7 px-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-center font-bold tabular-nums"
                />
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={inhInput.hasFather}
                  onChange={(e) => setInhInput((p) => ({ ...p, hasFather: e.target.checked }))}
                  className="accent-[var(--zahed-petrol)]"
                />
                <span className="font-bold">{isAr ? 'الأب' : 'Father'}</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={inhInput.hasMother}
                  onChange={(e) => setInhInput((p) => ({ ...p, hasMother: e.target.checked }))}
                  className="accent-[var(--zahed-petrol)]"
                />
                <span className="font-bold">{isAr ? 'الأم' : 'Mother'}</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={inhInput.hasPaternalGrandfather}
                  onChange={(e) =>
                    setInhInput((p) => ({ ...p, hasPaternalGrandfather: e.target.checked }))
                  }
                  className="accent-[var(--zahed-petrol)]"
                />
                <span className="font-bold">{isAr ? 'الجد (أبو الأب)' : 'Grandfather'}</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={inhInput.hasGrandmother}
                  onChange={(e) => setInhInput((p) => ({ ...p, hasGrandmother: e.target.checked }))}
                  className="accent-[var(--zahed-petrol)]"
                />
                <span className="font-bold">{isAr ? 'الجدة' : 'Grandmother'}</span>
              </label>

              <label className="p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-2">
                <span className="font-bold">{isAr ? 'إخوة أشقاء' : 'Full Bros'}</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={inhInput.fullBrothersCount}
                  onChange={(e) =>
                    setInhInput((p) => ({
                      ...p,
                      fullBrothersCount: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-12 h-7 px-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-center font-bold tabular-nums"
                />
              </label>

              <label className="p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-2">
                <span className="font-bold">{isAr ? 'أخوات شقيقات' : 'Full Sisters'}</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={inhInput.fullSistersCount}
                  onChange={(e) =>
                    setInhInput((p) => ({
                      ...p,
                      fullSistersCount: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-12 h-7 px-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-center font-bold tabular-nums"
                />
              </label>

              <label className="p-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-between gap-2">
                <span className="font-bold">{isAr ? 'إخوة لأم' : 'Maternal Sibs'}</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={inhInput.maternalSiblingsCount}
                  onChange={(e) =>
                    setInhInput((p) => ({
                      ...p,
                      maternalSiblingsCount: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-12 h-7 px-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-center font-bold tabular-nums"
                />
              </label>
            </div>
          </div>

          {/* Special Jurisprudence Notes (Awl / Radd / Umariyyatan) */}
          {(inhResult.appliedAwl || inhResult.appliedRadd || inhResult.appliedUmariyyatan) && (
            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-3.5 text-xs text-[var(--text-primary)] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                {inhResult.appliedUmariyyatan && (
                  <p className="font-semibold">
                    {isAr
                      ? 'تم تطبيق المسألة العُمرية: تأخذ الأم ثلث الباقي بعد نصيب أحد الزوجين ويكون للأب الباقي تعصيباً.'
                      : 'Al-Umariyyatan rule applied: Mother receives 1/3 of remainder after spouse.'}
                  </p>
                )}
                {inhResult.appliedAwl && (
                  <p className="font-semibold">
                    {isAr
                      ? 'تم تطبيق «العَول» الشرعي: زادت الفروض على أصل المسألة فنُقصت الأنصبة بنسبة متساوية.'
                      : 'Awl applied: Fixed shares exceeded 100% and were reduced proportionally.'}
                  </p>
                )}
                {inhResult.appliedRadd && (
                  <p className="font-semibold">
                    {isAr
                      ? 'تم تطبيق «الرّد» الشرعي: أُعيد توزيع الفائض نسبياً على أصحاب الفروض لعدم وجود عاصب.'
                      : 'Radd applied: Surplus redistributed proportionally among eligible Quranic heirs.'}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Shares Distribution Cards */}
          {inhResult.shares.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 text-center text-xs text-[var(--text-secondary)]">
              {isAr ? 'اختر الورثة أعلاه لعرض قسمة التركة الشرعية فوراً.' : 'Select living heirs above to calculate shares.'}
            </div>
          ) : (
            <div className="space-y-2.5">
              {inhResult.shares.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-editorial text-base font-bold text-[var(--text-primary)]">
                        {isAr ? s.labelAr : s.labelEn}
                      </span>
                      <span className="text-xs font-bold text-[var(--accent-secondary)]">
                        · {s.fractionLabel} ({(s.totalShareRatio * 100).toFixed(2)}%)
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {isAr ? s.basisAr : s.basisEn} — <span className="text-[var(--text-muted)]">{s.verseRefAr}</span>
                    </p>
                  </div>

                  <div className="text-end shrink-0 tabular-nums">
                    <div className="text-sm sm:text-base font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)]">
                      {formatMoney(s.totalAmount, isAr ? jurisdiction.currencyAr : jurisdiction.currencyCode, isAr)}
                    </div>
                    {s.count > 1 && (
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {isAr
                          ? `نصيب الفرد: ${formatMoney(s.perHeirAmount, jurisdiction.currencyAr, isAr)}`
                          : `Each: ${formatMoney(s.perHeirAmount, jurisdiction.currencyCode, isAr)}`}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Excluded Heirs (الحجب) */}
          {inhResult.excluded.length > 0 && (
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/40 p-3.5 space-y-1.5">
              <div className="text-xs font-bold text-[var(--text-primary)]">
                {isAr ? 'الورثة المحجوبون (أحكام الحجب):' : 'Excluded Heirs (Hijab):'}
              </div>
              {inhResult.excluded.map((ex, i) => (
                <div key={i} className="text-xs text-[var(--text-secondary)]">
                  <strong>{isAr ? ex.labelAr : ex.labelEn}:</strong>{' '}
                  {isAr ? ex.reasonAr : ex.reasonEn}
                </div>
              ))}
            </div>
          )}

          <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
            {isAr
              ? `ملاحظة شرعية: هذه الحاسبة استرشادية وفق أحكام سورة النساء (١١، ١٢، ١٧٦) والمعتمد في ${jurisdiction.authorityAr}. في المسائل المركبة (كالوصية الواجبة أو ذوي الأرحام) يُرجع للمحكمة الشرعية أو دار الإفتاء.`
              : 'Guidance notice: Based on Surah An-Nisa (4:11, 12, 176). For complex estates or court decrees, consult a certified scholar or court.'}
          </p>
        </div>
      )}
    </section>
  );
};
