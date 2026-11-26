import React, { useId } from 'react';

interface BrandLogoProps {
  variant?: 'horizontal' | 'full' | 'mark';
  theme?: 'light' | 'dark';
  className?: string;
  markClassName?: string;
  showUrl?: boolean;
}

export const BrandEmblem: React.FC<{ 
  className?: string; 
  color?: string; 
  idSuffix?: string;
}> = ({
  className = "w-9 h-9",
  color = "#0D7A53",
  idSuffix,
}) => {
  const autoId = useId();
  const clipId = `inner-stem-cut-${idSuffix || autoId.replace(/:/g, '')}`;

  return (
    <svg 
      viewBox="0 0 320 290" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Alpha Care Enterprises Logo"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="320" height="224" />
        </clipPath>
      </defs>
      
      {/* Outer Triangle Frame with rounded corners */}
      <polygon 
        points="160,35 285,250 35,250" 
        stroke={color} 
        strokeWidth="30" 
        strokeLinejoin="round" 
        strokeLinecap="round" 
      />
      
      {/* Inner Crossbar & Diagonal Stem (Clipped with flat horizontal cut above bottom base) */}
      <path 
        d="M 235,148 L 152,148 L 95,246" 
        stroke={color} 
        strokeWidth="30" 
        strokeLinejoin="round" 
        strokeLinecap="butt" 
        clipPath={`url(#${clipId})`} 
      />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  theme = 'light',
  className = '',
  markClassName,
  showUrl = false,
}) => {
  const isDark = theme === 'dark';
  const emblemColor = isDark ? '#10B981' : '#0D7A53'; // Emerald 500 for dark surfaces, #0D7A53 for light
  const titleColor = isDark ? 'text-white' : 'text-[#111815]';
  const subColor = isDark ? 'text-emerald-300' : 'text-[#0D7A53]';
  const webColor = isDark ? 'text-white/70' : 'text-neutral-500';

  if (variant === 'mark') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <BrandEmblem 
          className={markClassName || "w-8 h-8"} 
          color={emblemColor} 
        />
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <BrandEmblem 
          className={markClassName || "w-24 h-24 mb-3"} 
          color={emblemColor} 
        />
        <h1 className={`font-editorial font-bold text-2xl tracking-tight leading-none ${titleColor}`}>
          ALPHA CARE
        </h1>
        <p className={`text-[10px] font-bold tracking-[0.45em] uppercase mt-1 pl-[0.45em] ${subColor}`}>
          ENTERPRISES
        </p>
        {showUrl && (
          <p className={`font-editorial text-xs italic tracking-normal mt-2 ${webColor}`}>
            www.alphacareenterprise.com
          </p>
        )}
      </div>
    );
  }

  // Horizontal variant (Ideal for Top Navbar & Header)
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <BrandEmblem 
        className={markClassName || "w-9 h-9 shrink-0"} 
        color={emblemColor} 
      />
      <div className="flex flex-col text-left leading-none">
        <span className={`font-editorial text-xl sm:text-2xl font-bold tracking-tight ${titleColor}`}>
          ALPHA CARE
        </span>
        <span className={`text-[8.5px] font-bold tracking-[0.38em] uppercase mt-1 pl-[0.38em] ${subColor}`}>
          ENTERPRISES
        </span>
        {showUrl && (
          <span className={`font-editorial text-[10px] tracking-tight mt-0.5 ${webColor}`}>
            www.alphacareenterprise.com
          </span>
        )}
      </div>
    </div>
  );
};
