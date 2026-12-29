import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ZahedSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  id?: string;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Unified toggle switch used across the entire Al-Zahid app.
 * - ON (checked=true): emerald green track, knob at logical `end` (left in RTL, right in LTR).
 * - OFF (checked=false): neutral gray track, knob at logical `start` (right in RTL, left in LTR).
 */
export const ZahedSwitch: React.FC<ZahedSwitchProps> = ({
  checked,
  onChange,
  disabled = false,
  loading = false,
  ariaLabel,
  id,
  size = 'md',
  className = '',
}) => {
  const isDisabled = disabled || loading;
  const trackSize = size === 'sm' ? 'h-5 w-9' : 'h-6 w-11';
  const knobSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={isDisabled}
      onClick={(e) => {
        e.stopPropagation();
        if (isDisabled) return;
        onChange(!checked);
      }}
      className={`relative inline-flex ${trackSize} shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--zahed-gold)] focus-visible:ring-offset-1 ${
        checked ? 'bg-emerald-600' : 'bg-zinc-400/75 dark:bg-zinc-600'
      } ${isDisabled ? 'opacity-55 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      <span
        className={`pointer-events-none absolute top-0.5 inline-flex items-center justify-center ${knobSize} rounded-full bg-white shadow-sm transition-all duration-200 ${
          checked ? 'end-0.5' : 'start-0.5'
        }`}
      >
        {loading && (
          <Loader2
            className={`${size === 'sm' ? 'w-2.5 h-2.5' : 'w-3 h-3'} animate-spin text-emerald-700`}
          />
        )}
      </span>
    </button>
  );
};
