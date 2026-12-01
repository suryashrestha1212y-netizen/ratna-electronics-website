import React from 'react';

const UPLOADED_LOGO_SRC = '/assets/aistudio/Glossy_Isometric_Three-Color_Logo_Cube_ab6ff570.png';

interface BrandLogoProps {
  size?: number;
  className?: string;
  showHalo?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Displays the exact uploaded Ratna Electronics cube logo with a smooth
 * continuous 360-degree 3D rotation (double-faced preserve-3d depth stage).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 44,
  className = '',
  showHalo = false,
  tone = 'dark',
}) => {
  const borderClass =
    tone === 'light'
      ? 'border-slate-200/90 shadow-[0_4px_14px_rgba(20,66,158,0.16)]'
      : 'border-white/75 shadow-[0_6px_22px_rgba(20,66,158,0.38)]';

  return (
    <div
      className={`logo-3d-stage relative inline-flex items-center justify-center shrink-0 select-none group ${className}`}
      style={{ width: size, height: size }}
    >
      {showHalo && (
        <span
          aria-hidden="true"
          className="absolute inset-[-16%] rounded-2xl bg-[radial-gradient(circle,rgba(20,66,158,0.48)_0%,rgba(245,196,0,0.22)_52%,transparent_74%)] blur-md transition-transform duration-500 group-hover:scale-110 pointer-events-none"
        />
      )}

      <div className="animate-logo-3d relative w-full h-full transition-transform duration-300 group-hover:scale-105">
        {/* Front 3D Face */}
        <div
          style={{
            transform: 'translateZ(3px)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className={`absolute inset-0 rounded-xl bg-white border ${borderClass} overflow-hidden flex items-center justify-center p-[6%]`}
        >
          <img
            src={UPLOADED_LOGO_SRC}
            alt="LED LCD Repair Ratna Electronics logo"
            className="w-full h-full object-contain pointer-events-none"
          />
        </div>

        {/* Center 3D Rim Core (keeps silhouette solid at 90-degree passing angle) */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(0px)' }}
          className="absolute inset-[1px] rounded-xl bg-gradient-to-br from-[#14429E] via-[#F5C400] to-[#C81E28]"
        />

        {/* Back 3D Face */}
        <div
          aria-hidden="true"
          style={{
            transform: 'rotateY(180deg) translateZ(3px)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className={`absolute inset-0 rounded-xl bg-white border ${borderClass} overflow-hidden flex items-center justify-center p-[6%]`}
        >
          <img
            src={UPLOADED_LOGO_SRC}
            alt=""
            className="w-full h-full object-contain pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
};
