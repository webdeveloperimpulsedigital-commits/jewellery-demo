import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Architectural Editorial Text Reveal.
 * - Uses native AOS (`data-aos="fade-up"`) for scroll sections so text animates
 *   smoothly in both directions (`mirror: true`) without blurred or stacked fragments.
 * - Uses crisp Framer Motion lift on initial mount for the Hero section.
 */
export function SplitWordReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
  trigger = true,
  inView = false,
  aos = 'fade-up',
}) {
  if (inView) {
    return (
      <span
        data-aos={aos}
        data-aos-duration="850"
        data-aos-delay={Math.round(delay * 1000)}
        className={`inline-block ${className}`}
      >
        {text}
      </span>
    );
  }

  const words = text.split(' ');
  const active = Boolean(trigger);

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '100%', opacity: 0 }}
            animate={active ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{
              duration: 0.65,
              delay: delay + idx * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Signature Italic Shimmer Accent Word with Flowing 24K Gold / Burgundy Gradient
 * and Animated Underline Sweep — rendered as continuous selectable text with AOS support.
 */
export function ShimmerAccentWord({
  text,
  variant = 'gold', // 'gold' | 'burgundy'
  className = '',
  delay = 0.16,
  underline = true,
  trigger = true,
  inView = false,
  aos = 'fade-up',
}) {
  const containerRef = useRef(null);
  const seen = useInView(containerRef, { once: false, amount: 0.15 });
  const active = inView ? seen : Boolean(trigger);

  const shimmerClass =
    variant === 'gold' ? 'fg-gold-text-shimmer' : 'fg-burgundy-gold-shimmer';

  return (
    <span
      ref={containerRef}
      {...(inView
        ? {
            'data-aos': aos,
            'data-aos-duration': '900',
            'data-aos-delay': Math.round(delay * 1000),
          }
        : {})}
      className={`relative inline-block ${className}`}
    >
      <motion.span
        className={`inline-block font-editorial italic ${shimmerClass} pr-1`}
        initial={inView ? false : { y: '28%', opacity: 0 }}
        animate={inView ? undefined : active ? { y: '0%', opacity: 1 } : { y: '28%', opacity: 0 }}
        transition={{ duration: 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </motion.span>

      {underline && (
        <svg
          viewBox="0 0 200 12"
          preserveAspectRatio="none"
          className="absolute -bottom-1 left-0 w-full h-2.5 overflow-visible pointer-events-none"
          aria-hidden="true"
        >
          <motion.path
            d="M2,8 C55,2 135,11 198,4"
            fill="none"
            stroke={variant === 'gold' ? '#E8CF8E' : '#C59B43'}
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              active ? { pathLength: 1, opacity: 0.95 } : { pathLength: 0, opacity: 0 }
            }
            transition={{ duration: 0.85, delay: 0.15, ease: 'easeOut' }}
          />
        </svg>
      )}
    </span>
  );
}
