import React, { useRef, useState } from 'react';

/**
 * 21st.dev-inspired Interactive 3D Tilt & Cursor-Tracking Spotlight Card.
 * Tracks pointer coordinates for a subtle radial champagne-gold glow + smooth perspective tilt.
 */
export default function SpotlightCard({
  children,
  className = '',
  tiltIntensity = 6,
  onClick,
  cursorLabel
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);

    if (tiltIntensity > 0) {
      const normX = (x / rect.width - 0.5) * 2; // -1 to 1
      const normY = (y / rect.height - 0.5) * 2;
      setTilt({
        rx: -normY * tiltIntensity,
        ry: normX * tiltIntensity
      });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor={cursorLabel ? 'inspect' : undefined}
      data-cursor-label={cursorLabel}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.14s ease-out'
      }}
      className={`spotlight-card fg-shimmer-card ${className}`}
    >
      {children}
    </div>
  );
}
