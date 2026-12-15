import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SplitWordReveal, ShimmerAccentWord } from './AnimatedText';

const EASE = [0.22, 1, 0.36, 1];

const SPECIALTY_WORDS = [
  'Bridal Polki Atelier',
  '22K Temple Nakshi House',
  'Uncut Jadau Couturiers',
  'Certified Diamond Maison',
];

const SHOWCASE_FRAMES = [
  {
    id: 'polki',
    code: '01',
    label: 'Bridal Polki',
    title: 'Nizam Uncut Polki Necklace',
    meta: '22K Hallmarked · Gokhale Road Atelier',
    mainImage: './images/jewellery/hero-bridal-editorial.jpg',
    detailImage: './images/jewellery/craft-macro-detail.jpg',
    detailCaption: 'Jadau Enamel Craft',
  },
  {
    id: 'mayuri',
    code: '02',
    label: 'Mayuri Nakshi',
    title: 'Royal Mayuri Heritage Haar',
    meta: '22K Temple Nakshi · Natural Spinels',
    mainImage: './images/jewellery/signature-mayuri.jpg',
    detailImage: './images/jewellery/signature-jhumkas.jpg',
    detailCaption: 'Filigree Pearl Drops',
  },
  {
    id: 'choker',
    code: '03',
    label: 'Kundan Jadau',
    title: 'Maharani Kundan Choker',
    meta: 'Three-Generation Heirloom Mould',
    mainImage: './images/jewellery/signature-kundan-choker.jpg',
    detailImage: './images/jewellery/store-exterior-thane.jpg',
    detailCaption: 'Naupada Flagship · 1948',
  },
];

const TRUST_BADGES = [
  'Est. 1948 · Thane West',
  'BIS 916 HUID Gold',
  '100% Certified Diamonds',
];

export default function HeroSection({ onScrollToSection, introReady = true }) {
  const sectionRef = useRef(null);
  const [frameIdx, setFrameIdx] = useState(0);
  const [specialtyIdx, setSpecialtyIdx] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 24 });

  const mainPhotoX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const insetPhotoX = useTransform(smoothX, [-1, 1], [14, -14]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const collageParallaxY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const detailParallaxY = useTransform(scrollYProgress, [0, 1], [0, -64]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mq.matches);
    syncPreference();
    mq.addEventListener('change', syncPreference);
    return () => mq.removeEventListener('change', syncPreference);
  }, []);

  // Gentle live word-morph animation in hero subtitle
  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setSpecialtyIdx((prev) => (prev + 1) % SPECIALTY_WORDS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseX.set(nx);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const active = SHOWCASE_FRAMES[frameIdx];

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden bg-[#F6F1E7] text-[#1E1613] pt-24 sm:pt-28 pb-8 lg:pb-10 flex flex-col justify-center lg:min-h-[92vh]"
    >
      {/* Rich Light Architectural Texture: Fluted Champagne Silk, Damask Lattice & Warm Sandstone Grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Layer 1: Warm Travertine Ivory Gradient Base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 70% at 72% 32%, #FFF9EE 0%, #F5ECDC 46%, #EADBC2 86%, #F6F1E7 100%)',
          }}
        />

        {/* Layer 2: Soft Architectural Fluted Silk Column Texture */}
        <div
          className="absolute inset-0 opacity-[0.65]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(197, 155, 67, 0.07) 0px, rgba(197, 155, 67, 0.07) 1px, rgba(255, 252, 245, 0.45) 1px, rgba(234, 219, 194, 0.16) 16px, transparent 32px)',
          }}
        />

        {/* Layer 3: Subtle Atelier Salon Marble & Gold Atmospheric Ghosting (Right Side) */}
        <img
          src="./images/jewellery/heritage-salon.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-[0.065] sepia-[0.35] contrast-75"
          style={{
            maskImage: 'radial-gradient(ellipse 70% 75% at 74% 46%, black 15%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 75% at 74% 46%, black 15%, transparent 78%)',
          }}
        />

        {/* Layer 4: Concentric Stepped Ivory-Gold Architectural Discs Behind Focal Axis */}
        <div className="hidden lg:block absolute right-[7%] top-1/2 -translate-y-1/2 h-[640px] w-[640px] rounded-full border border-[#C59B43]/30 bg-gradient-to-br from-[#FFFDF9]/55 via-[#F4E9D5]/25 to-transparent shadow-[inset_0_2px_48px_rgba(197,155,67,0.12)]" />
        <div className="hidden lg:block absolute right-[10%] top-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full border border-dashed border-[#C59B43]/30" />

        {/* Layer 5: Heritage Jali Damask & Cardstock Micro-Grain SVG */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.65]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="fgSilkDamask"
              width="52"
              height="52"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 26 0 L 52 26 L 26 52 L 0 26 Z"
                fill="none"
                stroke="#B88B32"
                strokeOpacity="0.22"
                strokeWidth="0.75"
              />
              <circle cx="26" cy="26" r="4.5" fill="none" stroke="#C59B43" strokeOpacity="0.24" strokeWidth="0.7" />
              <circle cx="26" cy="26" r="1.2" fill="#7A0D14" fillOpacity="0.18" />
              <circle cx="0" cy="0" r="1.1" fill="#C59B43" fillOpacity="0.28" />
            </pattern>
            <filter id="fgCardstockNoise" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" result="noise" />
              <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
              <feComponentTransfer in="grayNoise" result="softGrain">
                <feFuncA type="linear" slope="0.085" />
              </feComponentTransfer>
            </filter>
          </defs>
          <rect width="100%" height="100%" fill="url(#fgSilkDamask)" />
          <rect width="100%" height="100%" filter="url(#fgCardstockNoise)" />
        </svg>

        {/* Layer 6: Diagonal Gallery Light Shaft */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(122deg, rgba(255, 253, 248, 0.72) 0%, rgba(255, 253, 248, 0.15) 36%, rgba(232, 207, 142, 0.14) 55%, transparent 78%)',
          }}
        />

        {/* Soft Bottom Vignette Blending Seamlessly into #F6F1E7 */}
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background: 'linear-gradient(to top, #F6F1E7 0%, rgba(246, 241, 231, 0) 100%)',
          }}
        />

        {/* Subtle Calligraphic FG Monogram Blueprint Watermark */}
        <div
          className="hidden lg:block absolute -left-24 bottom-8 h-[500px] w-[500px] opacity-[0.06]"
          style={{
            backgroundColor: '#7A0D14',
            WebkitMaskImage: 'url(./images/brand/fg-monogram.svg)',
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskImage: 'url(./images/brand/fg-monogram.svg)',
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
          }}
        />
      </div>

      {/* MAIN ASYMMETRIC HAUTE-COUTURE EDITORIAL GRID */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12 pb-12 lg:pb-14 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN (6 cols): Choreographed Brand Typography Sequence (Timed AFTER Preloader Fade) */}
          <div
            key={introReady ? 'hero-ready' : 'hero-wait'}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Horizontal Brand Crest Signature Lockup */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.52, ease: EASE }}
              className="mb-6 flex flex-wrap items-center gap-4 border-b border-[#C59B43]/35 pb-4 w-full max-w-xl"
            >
              <img
                src="./images/brand/fgj-stacked.png"
                alt="Fulchand Gulabchand Jewellers — Estd. 1948"
                className="h-14 sm:h-16 w-auto object-contain select-none"
              />
              <div className="h-10 w-px bg-[#C59B43]/40 hidden sm:block" />
              <div className="flex flex-col">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#7A0D14]">
                  <Sparkles className="h-3 w-3 text-[#C59B43]" />
                  Three Generations · Since 1948
                </span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B5449]">
                  Gokhale Road · Naupada · Thane West
                </span>
              </div>
            </motion.div>

            {/* Sculptural Oversized Brand Title with Visible Masked Slide Sequence */}
            <h1 className="font-editorial text-[2.85rem] sm:text-6xl xl:text-[4.45rem] font-normal leading-[0.98] tracking-tight text-[#1E1613]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.78, delay: 0.64, ease: EASE }}
                  className="block"
                >
                  <SplitWordReveal
                    text="Fulchand"
                    className="text-[#1E1613]"
                    delay={0.64}
                    stagger={0.08}
                    trigger
                  />
                </motion.span>
              </span>

              <span className="block mt-1">
                <ShimmerAccentWord
                  text="Gulabchand"
                  variant="burgundy"
                  underline
                  delay={0.78}
                  trigger
                  className="inline-block italic"
                />
              </span>

              {/* Dynamic Specialty Morph Line */}
              <div className="mt-4 flex flex-wrap items-baseline gap-2 font-editorial text-xl sm:text-2xl lg:text-[1.65rem] text-[#59463D] font-light tracking-normal">
                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.72, delay: 0.94, ease: EASE }}
                  className="inline-flex flex-wrap items-baseline gap-2"
                >
                  <span>— Sovereign</span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={SPECIALTY_WORDS[specialtyIdx]}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="inline-block text-[#7A0D14] font-normal italic"
                    >
                      {SPECIALTY_WORDS[specialtyIdx]}
                    </motion.span>
                  </AnimatePresence>
                </motion.span>
              </div>
            </h1>

            {/* Description & Clean Side-by-Side CTAs */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 1.06, ease: EASE }}
              className="mt-6 text-sm sm:text-base leading-relaxed text-[#4F3D35] max-w-lg"
            >
              Pure BIS 916 hand-crafted temple heirlooms and uncut diamond suites forged with 78 years of family mastery.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 1.18, ease: EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => onScrollToSection?.('collections')}
                className="group inline-flex items-center gap-2 rounded-full bg-[#7A0D14] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FBF8F2] shadow-[0_14px_30px_-10px_rgba(122,13,20,0.55)] transition-all duration-300 hover:bg-[#5B080D] hover:scale-[1.02] cursor-pointer whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowUpRight className="h-4 w-4 text-[#E8CF8E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onScrollToSection?.('story')}
                className="inline-flex items-center gap-2 rounded-full border border-[#7A0D14]/35 bg-[#FBF8F2]/60 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1E1613] transition-all duration-300 hover:border-[#7A0D14] hover:text-[#7A0D14] cursor-pointer whitespace-nowrap"
              >
                Discover Our Story
              </button>
            </motion.div>

            {/* Merged Trust Highlights Directly Inside Left Editorial Block */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 1.28, ease: EASE }}
              className="mt-7 pt-5 border-t border-[#C59B43]/30 w-full max-w-xl flex flex-wrap items-center gap-x-3.5 gap-y-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6A5348]"
            >
              {TRUST_BADGES.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className="whitespace-nowrap">{item}</span>
                  {idx < TRUST_BADGES.length - 1 && (
                    <span aria-hidden="true" className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#C59B43]" />
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* RIGHT COLUMN (6 cols): Unboxed Floating Dual-Layer Editorial Photography Collage */}
          <div className="lg:col-span-6 relative flex flex-col items-center lg:items-end">
            <motion.div
              style={{
                y: prefersReducedMotion ? 0 : collageParallaxY,
                x: prefersReducedMotion ? 0 : mainPhotoX,
              }}
              className="relative w-full max-w-[420px]"
            >
              {/* Offset Architectural Brass Frame Hairline Behind Main Photograph */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 rounded-2xl border border-[#C59B43]/55"
              />

              {/* Dominant Vertical Studio Photograph */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#1A0507] shadow-[0_32px_70px_-20px_rgba(30,22,19,0.42)]">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={active.id}
                    src={active.mainImage}
                    alt={active.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120405]/85 via-transparent to-transparent"
                />

                <div className="absolute inset-x-0 bottom-4 pl-5 sm:pl-28 pr-5 text-right">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#E8CF8E]">
                        {active.code} · {active.meta}
                      </span>
                      <span className="block font-editorial text-lg text-[#FBF8F2] mt-0.5">
                        {active.title}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Staggered Floating Detail Polaroid Inset at Bottom-Left Corner */}
              <motion.div
                style={{
                  y: prefersReducedMotion ? 0 : detailParallaxY,
                  x: prefersReducedMotion ? 0 : insetPhotoX,
                }}
                className="hidden sm:block absolute -left-14 -bottom-6 z-20 w-40 rounded-xl bg-[#F7F1E6] p-1.5 shadow-[0_24px_50px_-12px_rgba(29,7,8,0.48)] border border-[#C59B43]/40"
              >
                <div className="relative aspect-[4/4] w-full overflow-hidden rounded-lg bg-[#1A0507]">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={`${active.id}-detail`}
                      src={active.detailImage}
                      alt={active.detailCaption}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <p className="mt-1.5 px-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#7A0D14] truncate text-center">
                  {active.detailCaption}
                </p>
              </motion.div>
            </motion.div>

            {/* Clean Architectural Line Switcher Below Collage */}
            <div
              className="mt-8 w-full max-w-[420px] flex items-center justify-between gap-2 border-t border-[#C59B43]/30 pt-3"
              role="tablist"
              aria-label="Featured jewellery gallery"
            >
              {SHOWCASE_FRAMES.map((item, idx) => {
                const isActive = idx === frameIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFrameIdx(idx)}
                    className={`group flex flex-col items-start text-left transition-colors cursor-pointer ${
                      isActive ? 'text-[#7A0D14]' : 'text-[#786358] hover:text-[#1E1613]'
                    }`}
                  >
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] whitespace-nowrap">
                      {item.code} · {item.label}
                    </span>
                    <span
                      className={`mt-1 h-[2px] rounded-full transition-all duration-300 ${
                        isActive ? 'w-full bg-[#7A0D14]' : 'w-4 bg-[#C59B43]/35 group-hover:w-8'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
