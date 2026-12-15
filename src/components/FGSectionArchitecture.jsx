import React from 'react';

/**
 * Clean, Architectural Section Dividers inspired by the FG circular medallion
 * and smooth sweeping calligraphic ribbon curves.
 */
export function FGRibbonDivider({
  topColor = '#110C0A',
  bottomColor = '#F6F1E7',
  variant = 'crest-arch',
  showKeystone = true
}) {
  return (
    <div
      className="relative w-full overflow-visible leading-none select-none z-20"
      style={{ backgroundColor: bottomColor }}
      aria-hidden="true"
    >
      {variant === 'crest-arch' && (
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          className="block w-full h-[46px] sm:h-[74px]"
        >
          <path
            d="M0,0 L1440,0 L1440,34 C1180,34 1020,108 720,108 C420,108 260,34 0,34 Z"
            fill={topColor}
          />
          <path
            d="M0,34 C260,34 420,108 720,108 C1020,108 1180,34 1440,34"
            fill="none"
            stroke="#C59B43"
            strokeWidth="2"
            strokeOpacity="0.75"
          />
          <path
            d="M0,44 C260,44 420,118 720,118 C1020,118 1180,44 1440,44"
            fill="none"
            stroke="#C59B43"
            strokeWidth="0.8"
            strokeDasharray="4 6"
            strokeOpacity="0.45"
          />
        </svg>
      )}

      {variant === 'ribbon-sweep' && (
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="block w-full h-[50px] sm:h-[78px]"
        >
          <path
            d="M0,0 L1440,0 L1440,95 C1160,18 920,132 680,82 C430,30 220,120 0,58 Z"
            fill={topColor}
          />
          <path
            d="M0,58 C220,120 430,30 680,82 C920,132 1160,18 1440,95"
            fill="none"
            stroke="#C59B43"
            strokeWidth="2"
            strokeOpacity="0.75"
          />
        </svg>
      )}

      {variant === 'crescent-dome' && (
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="block w-full h-[50px] sm:h-[80px]"
        >
          <path
            d="M0,0 L1440,0 L1440,124 C1120,124 980,22 720,22 C460,22 320,124 0,124 Z"
            fill={topColor}
          />
          <path
            d="M0,124 C320,124 460,22 720,22 C980,22 1120,124 1440,124"
            fill="none"
            stroke="#C59B43"
            strokeWidth="2"
            strokeOpacity="0.78"
          />
        </svg>
      )}

      {variant === 'infinity-wave' && (
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          className="block w-full h-[46px] sm:h-[74px]"
        >
          <path
            d="M0,0 L1440,0 L1440,56 C1260,115 1060,18 860,64 C660,110 520,18 320,68 C160,108 60,72 0,52 Z"
            fill={topColor}
          />
          <path
            d="M0,52 C60,72 160,108 320,68 C520,18 660,110 860,64 C1060,18 1260,115 1440,56"
            fill="none"
            stroke="#C59B43"
            strokeWidth="1.8"
            strokeOpacity="0.75"
          />
        </svg>
      )}

      {showKeystone && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#F6F1E7] border-2 border-[#C59B43] shadow-[0_8px_24px_rgba(20,14,12,0.22)] p-1.5">
          <img
            src={`${import.meta.env.BASE_URL}images/brand/fgj-mark.png`}
            alt=""
            className="h-full w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}

/**
 * Clean Smooth Circular & Arched FG Crest Frames (the original smooth shapes)
 * with concentric gold halo rings and non-clipping badge placement.
 */
export function FGCrestFrame({
  src,
  alt,
  badge,
  className = '',
  imgClassName = '',
  variant = 'loop',
  isVideo = false
}) {
  const isMedallion = variant === 'medallion';
  const isCrescent = variant === 'g-crescent' || variant === 'crescent';

  const shapeRadius = isMedallion
    ? 'rounded-full'
    : isCrescent
    ? 'rounded-tl-[160px] rounded-tr-[28px] rounded-b-[28px]'
    : 'rounded-t-[200px] rounded-b-[28px]';

  return (
    <div className={`relative pb-5 ${className}`}>
      <div
        className={`pointer-events-none absolute -inset-2.5 bottom-2.5 border border-[#C59B43]/55 ${shapeRadius}`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute -inset-5 bottom-0 border border-dashed border-[#C59B43]/25 ${shapeRadius}`}
        aria-hidden="true"
      />

      <div
        className={`relative ${
          isMedallion ? 'aspect-square' : 'aspect-[3/4]'
        } w-full overflow-hidden bg-[#140E0C] border-2 border-[#C59B43]/80 shadow-[0_28px_70px_rgba(20,14,12,0.28)] ${shapeRadius}`}
      >
        {isVideo ? (
          <video
            src={src}
            autoPlay
            muted
            loop
            playsInline
            className={`w-full h-full object-cover ${imgClassName}`}
          />
        ) : (
          <img src={src} alt={alt} className={`w-full h-full object-cover ${imgClassName}`} />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110C0A]/65 via-transparent to-transparent" />
      </div>

      {badge && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full bg-[#110C0A] border border-[#C59B43] px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#E8CF8E] shadow-lg">
          {badge}
        </div>
      )}

      <div className="absolute -top-3 -left-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F6F1E7] border-2 border-[#C59B43] shadow-lg p-1.5 z-20">
        <img
          src={`${import.meta.env.BASE_URL}images/brand/fgj-mark.png`}
          alt="FG Seal"
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}
