import React, { useMemo, useState } from 'react';
import { Check, KeyRound, Lock, ShieldCheck, Unlock, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatDigits } from '../../lib/arabicDigits';
import {
  activateParentLock,
  forceResetParentLock,
  generateParentMathChallenge,
  isValidFourDigitPin,
  loadParentLockState,
  setParentPinAndLock,
  verifyParentPinAndUnlock,
} from '../../lib/parentLockService';

export interface ParentPinLockModalProps {
  mode: 'setup-or-lock' | 'unlock';
  onClose: () => void;
  onUnlocked?: () => void;
  onLocked?: () => void;
}

export const ParentPinLockModal: React.FC<ParentPinLockModalProps> = ({
  mode,
  onClose,
  onUnlocked,
  onLocked,
}) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const currentState = loadParentLockState();

  const [pinInput, setPinInput] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryAnswer, setRecoveryAnswer] = useState('');
  const mathChallenge = useMemo(() => generateParentMathChallenge(), []);

  const needsSetup = mode === 'setup-or-lock' && !currentState.hasPin;

  const handleDigitChange = (raw: string, setter: (v: string) => void) => {
    // Support both Arabic-Indic and Western digits seamlessly
    const normalized = raw
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .replace(/\D/g, '')
      .slice(0, 4);
    setter(normalized);
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (needsSetup) {
      if (!isValidFourDigitPin(pinInput)) {
        setErrorMsg(isAr ? 'يرجى إدخال ٤ أرقام بالضبط.' : 'Please enter exactly 4 digits.');
        return;
      }
      if (pinInput !== confirmPin) {
        setErrorMsg(isAr ? 'الرقمان غير متطابقين — حاول مرة أخرى.' : 'PINs do not match.');
        return;
      }
      setParentPinAndLock(pinInput, true);
      onLocked?.();
      onClose();
      return;
    }

    if (mode === 'setup-or-lock' && currentState.hasPin) {
      activateParentLock();
      onLocked?.();
      onClose();
      return;
    }

    // Unlock mode
    if (!isValidFourDigitPin(pinInput)) {
      setErrorMsg(isAr ? 'أدخل رمز القفل المكوّن من ٤ أرقام.' : 'Enter your 4-digit PIN.');
      return;
    }
    const res = verifyParentPinAndUnlock(pinInput);
    if (res.ok) {
      onUnlocked?.();
      onClose();
    } else {
      setErrorMsg(isAr ? 'الرمز غير صحيح — حاول مجدداً.' : 'Incorrect PIN — try again.');
    }
  };

  const handleMathReset = () => {
    const normalized = recoveryAnswer
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .trim();
    if (Number(normalized) === mathChallenge.answer) {
      forceResetParentLock();
      onUnlocked?.();
      onClose();
    } else {
      setErrorMsg(isAr ? 'الناتج غير صحيح، حاول مرة أخرى.' : 'Incorrect answer, try again.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-3xl border-2 border-[var(--accent-gold)] bg-[var(--bg-surface)] shadow-2xl p-6 space-y-5 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label={isAr ? 'إغلاق' : 'Close'}
          className="absolute top-4 end-4 w-9 h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[var(--zahed-petrol)] text-[var(--zahed-gold)] flex items-center justify-center shadow-sm">
            {mode === 'unlock' ? <Unlock className="w-7 h-7" /> : <Lock className="w-7 h-7" />}
          </div>
          <h3 className="font-editorial text-xl font-bold text-[var(--text-primary)]">
            {mode === 'unlock'
              ? isAr
                ? 'فك قفل الوالدين'
                : 'Unlock Parent Lock'
              : needsSetup
                ? isAr
                  ? 'إنشاء رمز قفل الوالدين'
                  : 'Create Parent PIN Lock'
                : isAr
                  ? 'تفعيل قفل الوالدين'
                  : 'Activate Parent Lock'}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {mode === 'unlock'
              ? isAr
                ? 'أدخل الرمز المكوّن من ٤ أرقام للخروج من قسم براعم الزاهد إلى باقي الموسوعة.'
                : 'Enter your 4-digit parent PIN to leave Al-Zahid Buds.'
              : isAr
                ? 'يُبقي الطفل بأمان داخل «براعم الزاهد» فقط، ويطلب هذا الرمز عند محاولة الخروج إلى الإعدادات أو باقي الأقسام.'
                : 'Keeps your child safely inside Al-Zahid Buds and asks for this 4-digit PIN before leaving.'}
          </p>
        </div>

        {!showRecovery ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {needsSetup ? (
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[var(--text-secondary)]">
                    {isAr ? 'اختر رمزاً سرياً من ٤ أرقام' : 'Choose a 4-digit PIN'}
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    autoFocus
                    maxLength={4}
                    value={pinInput}
                    onChange={(e) => handleDigitChange(e.target.value, setPinInput)}
                    placeholder="••••"
                    dir="ltr"
                    className="w-full min-h-[48px] text-center tracking-[0.6em] text-xl font-bold rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[var(--text-secondary)]">
                    {isAr ? 'أعد إدخال الرمز للتأكيد' : 'Confirm 4-digit PIN'}
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={confirmPin}
                    onChange={(e) => handleDigitChange(e.target.value, setConfirmPin)}
                    placeholder="••••"
                    dir="ltr"
                    className="w-full min-h-[48px] text-center tracking-[0.6em] text-xl font-bold rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
              </div>
            ) : mode === 'unlock' ? (
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[var(--text-secondary)] text-center">
                  {isAr ? 'رمز الوالدين (٤ أرقام)' : 'Parent PIN (4 digits)'}
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  autoFocus
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) => handleDigitChange(e.target.value, setPinInput)}
                  placeholder="••••"
                  dir="ltr"
                  className="w-full min-h-[50px] text-center tracking-[0.6em] text-2xl font-bold rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </div>
            ) : (
              <div className="rounded-xl border border-emerald-700/25 bg-emerald-700/8 p-3.5 text-xs font-semibold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  {isAr
                    ? 'الرمز محفوظ بالفعل — اضغط لتفعيل القفل فوراً وحماية شاشة البراعم.'
                    : 'Your PIN is already saved — tap below to lock Buds mode immediately.'}
                </span>
              </div>
            )}

            {errorMsg && (
              <p className="text-xs font-bold text-[var(--status-alert)] text-center">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {mode === 'unlock' ? <Check className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              <span>
                {mode === 'unlock'
                  ? isAr
                    ? 'فك القفل والمتابعة'
                    : 'Unlock & Continue'
                  : isAr
                    ? 'تفعيل قفل الوالدين الآن'
                    : 'Lock Buds Mode Now'}
              </span>
            </button>

            {mode === 'unlock' && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowRecovery(true);
                    setErrorMsg(null);
                  }}
                  className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--zahed-petrol)] dark:hover:text-[var(--zahed-gold)] underline cursor-pointer"
                >
                  {isAr ? 'نسيت الرمز؟ استعادة للوالدين' : 'Forgot PIN? Parent recovery'}
                </button>
              </div>
            )}
          </form>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-[var(--accent-gold-line)] bg-[var(--bg-canvas)] p-4 text-center space-y-2">
              <KeyRound className="w-5 h-5 mx-auto text-[var(--accent-secondary)]" />
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                {isAr
                  ? 'للتحقق من أنك ولي الأمر، اكتب ناتج العملية التالية لإلغاء القفل وإعادة ضبط الرمز:'
                  : 'Parent verification: solve this sum to unlock and reset your PIN:'}
              </p>
              <div className="text-xl font-bold text-[var(--zahed-petrol)] dark:text-[var(--zahed-gold)] tabular-nums">
                {formatDigits(mathChallenge.a, isAr)} + {formatDigits(mathChallenge.b, isAr)} = ؟
              </div>
              <input
                type="text"
                inputMode="numeric"
                value={recoveryAnswer}
                onChange={(e) => {
                  setRecoveryAnswer(e.target.value);
                  setErrorMsg(null);
                }}
                placeholder={isAr ? 'اكتب الناتج...' : 'Answer...'}
                className="w-36 mx-auto block min-h-[42px] text-center text-base font-bold rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-bold text-[var(--status-alert)] text-center">
                {errorMsg}
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleMathReset}
                className="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-[var(--zahed-petrol)] text-[var(--zahed-ivory)] dark:bg-[var(--zahed-gold)] dark:text-[var(--zahed-midnight)] text-xs sm:text-sm font-bold cursor-pointer"
              >
                {isAr ? 'تأكيد وإلغاء القفل' : 'Verify & Reset Lock'}
              </button>
              <button
                type="button"
                onClick={() => setShowRecovery(false)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
              >
                {isAr ? 'رجوع' : 'Back'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
