import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [mode, setMode] = useState('default'); // 'default' | 'pointer' | 'inspect'
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target;
      if (target && target.closest) {
        const inspectEl = target.closest('[data-cursor="inspect"]');
        if (inspectEl) {
          setMode('inspect');
          setLabel(inspectEl.getAttribute('data-cursor-label') || 'VIEW');
          return;
        }
        const clickable = target.closest('a, button, [role="button"], input, select, textarea');
        if (clickable) {
          setMode('pointer');
          setLabel('');
          return;
        }
      }
      setMode('default');
      setLabel('');
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className={`fg-cursor-ring ${mode === 'pointer' ? 'is-pointer' : ''} ${
          mode === 'inspect' ? 'is-inspect' : ''
        }`}
        aria-hidden="true"
      >
        {mode === 'inspect' && (
          <span className="font-mono text-[9px] tracking-[0.22em] text-[#E8CF8E] uppercase">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fg-cursor-dot ${mode === 'inspect' ? 'opacity-0' : ''}`}
        aria-hidden="true"
      />
    </>
  );
}
