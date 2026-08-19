/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'symbol' | 'horizontal';
  className?: string;
  theme?: 'light' | 'dark' | 'auto';
  symbolSize?: number;
  showCompanyName?: boolean;
}

/**
 * Official HUMAN CI Brand Logo Component
 * Matches the uploaded '휴먼CI' 3D Isometric H-M symbol & Royal Blue HUMAN Typography.
 */
export const HumanSymbolIcon: React.FC<{ size?: number; className?: string }> = ({ 
  size = 36, 
  className = "" 
}) => {
  return (
    <svg
      width={size}
      height={size * 0.9}
      viewBox="0 0 120 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block ${className}`}
      aria-label="HUMAN CI Symbol"
    >
      {/* --- LEFT 3D PERSPECTIVE FACE (NAVY BLUE "H" BLOCK) --- */}
      {/* Left pillar of H */}
      <polygon points="12,32 30,22 30,76 12,86" fill="#0A186D" />
      <polygon points="12,32 30,22 36,25 18,35" fill="#0F248D" />
      
      {/* Crossbar connecting H in 3D */}
      <polygon points="30,46 45,38 45,58 30,66" fill="#0A186D" />
      
      {/* Right pillar of H / Left joint */}
      <polygon points="45,24 58,18 58,92 45,98" fill="#071355" />
      <polygon points="45,24 58,18 64,21 51,27" fill="#0F248D" />

      {/* --- RIGHT 3D PERSPECTIVE FACE (VIBRANT RED "M" BLOCK) --- */}
      {/* Front-left pillar of M */}
      <polygon points="58,18 70,24 70,98 58,92" fill="#E62408" />
      <polygon points="58,18 70,24 76,21 64,15" fill="#FF4528" />

      {/* Center notch / valley of M */}
      <polygon points="70,36 84,43 84,91 70,84" fill="#C91C03" />

      {/* Right vertical pillar of M */}
      <polygon points="84,24 98,31 98,82 84,75" fill="#DE2308" />
      <polygon points="84,24 98,31 104,28 90,21" fill="#FF4528" />
      
      {/* Top 3D cap highlights */}
      <polygon points="30,22 45,15 58,18 45,25" fill="#132FAD" opacity="0.9" />
      <polygon points="58,18 72,11 86,18 70,24" fill="#FF5738" />
      <polygon points="86,18 98,24 104,28 92,22" fill="#FF3A1A" />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'full',
  className = '',
  theme = 'light',
  symbolSize = 36,
  showCompanyName = true
}) => {
  const isDark = theme === 'dark';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* User Uploaded Logo Image */}
      {isDark ? (
        <div className="bg-white px-2.5 py-1.5 rounded-sm inline-flex items-center shadow-sm">
          <img 
            src="/my-logo.png" 
            alt="HUMAN 로고" 
            className="h-7 sm:h-8 w-auto object-contain"
            onError={(e) => {
              // Fallback to svg if png fails
              (e.target as HTMLImageElement).src = "/logo.svg";
            }}
          />
        </div>
      ) : (
        <img 
          src="/my-logo.png" 
          alt="HUMAN 로고" 
          className="h-8 sm:h-9 w-auto object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/logo.svg";
          }}
        />
      )}

      {showCompanyName && (
        <div className="flex flex-col justify-center select-none">
          <span 
            className="text-sm sm:text-base font-bold tracking-tight font-sans leading-none"
            style={{ color: isDark ? '#FFFFFF' : '#111111' }}
          >
            밸류에셋코리아
          </span>
          <span 
            className="text-[9px] font-semibold tracking-[0.16em] uppercase font-display mt-0.5"
            style={{ color: isDark ? '#888888' : '#777777' }}
          >
            TOTAL ASSET MANAGEMENT
          </span>
        </div>
      )}
    </div>
  );
};
