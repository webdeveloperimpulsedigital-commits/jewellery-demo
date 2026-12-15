import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/**
 * Motion.dev-inspired floating circular scroll progress medallion echoing the FG logo geometry.
 * Shows live scroll progression around a champagne-gold ring and allows smooth return to top.
 */
export default function ScrollProgressOrb() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001
  });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#140E0C]/90 backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.45)] border border-[#C59B43]/30"
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90">
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="rgba(197, 155, 67, 0.2)"
          strokeWidth="2"
        />
        <motion.circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="#E8CF8E"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={{ pathLength: smoothProgress }}
        />
      </svg>
      <ArrowUp className="relative z-10 h-4 w-4 text-[#E8CF8E]" />
    </motion.button>
  );
}
