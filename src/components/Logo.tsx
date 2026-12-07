import React from 'react';

interface LogoProps {
  variant?: 'icon' | 'full' | 'horizontal';
  theme?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl' | number;
  showSubtitle?: boolean;
  className?: string;
  idPrefix?: string;
}

export const OmEmblem: React.FC<{
  size?: number;
  theme?: 'light' | 'dark';
  className?: string;
  idPrefix?: string;
}> = ({
  size = 36,
  theme = 'light',
  className = '',
  idPrefix = 'om-',
}) => {
  const clipId = `${idPrefix}ring-clip`;
  const ringColor = theme === 'dark' ? '#FFFFFF' : '#0B2440';
  const barColor = '#059669';

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform duration-200 ${className}`}
      aria-label="OmniMetrics Hub Logo"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="36.5" />
        </clipPath>
      </defs>

      {/* Three rising bars clipped cleanly inside the circular O ring */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="25.5" y="59" width="13" height="32" rx="2.6" fill={barColor} />
        <rect x="43.5" y="45" width="13" height="46" rx="2.6" fill={barColor} />
        <rect x="61.5" y="30" width="13" height="61" rx="2.6" fill={barColor} />
      </g>

      {/* Circular O ring */}
      <circle
        cx="50"
        cy="50"
        r="41"
        stroke={ringColor}
        strokeWidth="10"
      />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  theme = 'light',
  size = 'md',
  showSubtitle = true,
  className = '',
  idPrefix = 'om-',
}) => {
  const pixelSize =
    typeof size === 'number'
      ? size
      : size === 'sm'
      ? 30
      : size === 'md'
      ? 36
      : size === 'lg'
      ? 48
      : 64;

  const isDark = theme === 'dark';

  if (variant === 'icon') {
    return (
      <OmEmblem
        size={pixelSize}
        theme={theme}
        className={className}
        idPrefix={idPrefix}
      />
    );
  }

  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 select-none ${className}`}>
      <OmEmblem
        size={pixelSize}
        theme={theme}
        className="w-7 h-7 sm:w-9 sm:h-9 group-hover:scale-105 transition-transform"
        idPrefix={idPrefix}
      />

      <div>
        <div
          className={`font-black tracking-tight leading-none flex items-center gap-1 ${
            isDark ? 'text-white' : 'text-[#0B2440]'
          } ${size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-[14px] sm:text-[16px]'}`}
        >
          <span>OmniMetrics</span>
          <span className={isDark ? 'text-emerald-400' : 'text-[#059669]'}>Hub</span>
        </div>
        {showSubtitle && (
          <div
            className={`hidden sm:block text-[11px] font-medium leading-tight mt-0.5 ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Finance & Decision Tools
          </div>
        )}
      </div>
    </div>
  );
};

export default Logo;
