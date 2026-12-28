import React from 'react';
import { resolvePublicAssetUrl } from '../../lib/publicAssetUrl';

const HEART_BADGE_ASSETS = {
  heartBlack: resolvePublicAssetUrl('assets/worship/heart-purification/heart-black.webp'),
  heartSilver: resolvePublicAssetUrl('assets/worship/heart-purification/heart-silver.webp'),
  heartGold: resolvePublicAssetUrl('assets/worship/heart-purification/heart-gold.webp'),
} as const;

const TASBIH_RING_BEADS: Array<{ cx: number; cy: number }> = Array.from({ length: 14 }, (_, i) => {
  const angle = ((i * 360) / 14 - 90) * (Math.PI / 180);
  const r = 16.6;
  return {
    cx: Number((20 + r * Math.cos(angle)).toFixed(2)),
    cy: Number((20 + r * Math.sin(angle)).toFixed(2)),
  };
});

/**
 * Lightweight standalone 3-Tone Anatomical Heart Purification & Tasbih Emblem
 * (kept separate from HeartPurificationStage so framer-motion is never pulled into startup chunks).
 */
export const TriColorHeartBadge: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => {
  const uid = React.useId().replace(/:/g, '');
  const beadGradId = `zahed-tasbih-bead-${uid}`;
  const cordGradId = `zahed-tasbih-cord-${uid}`;

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <radialGradient id={beadGradId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF7CC" />
            <stop offset="48%" stopColor="#E6C25A" />
            <stop offset="100%" stopColor="#9A6D12" />
          </radialGradient>
          <linearGradient id={cordGradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D77F" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#B88922" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        <circle cx="20" cy="20" r="16.6" stroke={`url(#${cordGradId})`} strokeWidth="0.9" />

        {TASBIH_RING_BEADS.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.cx}
            cy={pt.cy}
            r={idx === 0 ? 2.15 : 1.65}
            fill={`url(#${beadGradId})`}
            stroke="#593B04"
            strokeWidth="0.35"
          />
        ))}
      </svg>

      <span className="relative w-[64%] h-[64%] flex items-center justify-center">
        <img
          src={HEART_BADGE_ASSETS.heartBlack}
          alt=""
          draggable={false}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.45)]"
        />
        <img
          src={HEART_BADGE_ASSETS.heartSilver}
          alt=""
          draggable={false}
          style={{ clipPath: 'polygon(0 0, 86% 0, 62% 100%, 0 100%)' }}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none brightness-110"
        />
        <img
          src={HEART_BADGE_ASSETS.heartGold}
          alt=""
          draggable={false}
          style={{ clipPath: 'polygon(0 0, 56% 0, 34% 100%, 0 100%)' }}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none brightness-105 contrast-105"
        />
      </span>
    </span>
  );
};
