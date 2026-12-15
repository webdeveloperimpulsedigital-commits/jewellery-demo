import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1150);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="fg-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
          }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#110C0A] text-[#F6F1E7] px-6"
          aria-label="Loading Fulchand Gulabchand Jewellers"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(122, 13, 20, 0.38) 0%, rgba(197, 155, 67, 0.1) 38%, rgba(17, 12, 10, 0.98) 76%)'
            }}
          />

          <div className="relative flex flex-col items-center">
            <div className="relative flex items-center justify-center w-52 h-52 sm:w-60 sm:h-60">
              <svg
                viewBox="0 0 240 240"
                className="absolute inset-0 w-full h-full -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="120"
                  cy="120"
                  r="112"
                  fill="none"
                  stroke="rgba(197, 155, 67, 0.18)"
                  strokeWidth="1"
                />
                <motion.circle
                  cx="120"
                  cy="120"
                  r="112"
                  fill="none"
                  stroke="#C59B43"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.5 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>

              <motion.div
                initial={{ scale: 0.78, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-center justify-center w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-[#F6F1E7] shadow-[0_0_60px_rgba(197,155,67,0.34)] border border-[#C59B43]/60 p-4"
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/brand/fgj-stacked.png`}
                  alt="Fulchand Gulabchand Jewellers Estd. 1948"
                  className="w-full h-full object-contain select-none"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 flex items-center gap-3 text-[11px] font-mono tracking-[0.34em] uppercase text-[#E8CF8E]"
            >
              <span className="h-px w-6 bg-[#C59B43]/60" />
              <span>THE HOUSE OF GOLD · 1948</span>
              <span className="h-px w-6 bg-[#C59B43]/60" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
