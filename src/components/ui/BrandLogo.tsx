import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-ignite-black';
  const subColor = variant === 'light' ? 'text-ignite-muted' : 'text-ignite-ink';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={variant === 'light' ? '#18181B' : '#09090B'}
          stroke={variant === 'light' ? 'rgba(249,115,22,0.35)' : 'rgba(220,38,38,0.25)'}
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="brandFlameGrad" x1="16" y1="54" x2="48" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>
        <path
          d="M34.5 10C35.8 18.2 28.5 23.1 25.4 29.3C23.5 33.1 24.4 37.9 27.6 40.7C26.5 37.2 27.8 33.1 30.8 30.6C31.2 35.1 35.7 37.6 35.4 42.8C35.2 46.5 32.3 49.4 28.9 50.8C37.1 52.6 46 46.8 46.5 36.8C47 26.8 38.6 18.4 34.5 10Z"
          fill="url(#brandFlameGrad)"
        />
        <path
          d="M23.5 25.5C19.3 30.2 17.5 36.1 19 42.2C20.2 47.1 23.8 50.3 28.1 51.4C24.5 48.2 22.9 43.2 24.1 38.5C25.1 34.6 24.5 30 23.5 25.5Z"
          fill="#DC2626"
          opacity="0.9"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-lg font-extrabold tracking-tight ${textColor}`}>
          IGNITE
        </span>
        {!compact && (
          <span className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] ${subColor}`}>
            Impact Initiative
          </span>
        )}
      </span>
    </span>
  );
};
