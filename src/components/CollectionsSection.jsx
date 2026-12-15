import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles, Play, Pause } from 'lucide-react';
import { COLLECTIONS_DATA } from '../data/jewelleryData';
import { SplitWordReveal, ShimmerAccentWord } from './AnimatedText';

const AUTO_ADVANCE_MS = 3200;

export default function CollectionsSection({ onSelectCollectionEnquiry, onScrollToSection }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const total = COLLECTIONS_DATA.length;
  const activeCollection = COLLECTIONS_DATA[activeIdx] || COLLECTIONS_DATA[0];

  useEffect(() => {
    const syncViewport = () => setIsMobile(window.innerWidth < 640);
    syncViewport();
    window.addEventListener('resize', syncViewport);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) setIsAutoPlaying(false);
    };
    syncMotion();
    mq.addEventListener('change', syncMotion);

    return () => {
      window.removeEventListener('resize', syncViewport);
      mq.removeEventListener('change', syncMotion);
    };
  }, []);

  // Automatically cycle through collections one by one unless paused or hovered
  useEffect(() => {
    if (!isAutoPlaying || isHovered || prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, prefersReducedMotion, total]);

  const getRelativeOffset = (idx) => {
    let diff = idx - activeIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handlePrev = () => setActiveIdx((p) => (p - 1 + total) % total);
  const handleNext = () => setActiveIdx((p) => (p + 1) % total);

  return (
    <section
      id="collections"
      className="relative py-12 sm:py-16 bg-[#F6F1E7] text-[#1E1613] overflow-hidden fg-filigree-bg"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] sm:w-[920px] sm:h-[920px] rounded-full border border-[#C59B43]/18"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-44 top-12 w-[540px] h-[540px] opacity-[0.045]"
        aria-hidden="true"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/brand/fg-monogram.svg`}
          alt=""
          className="w-full h-full object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#C59B43]/30">
          <div>
            <div
              data-aos="fade-right"
              className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.26em] uppercase text-[#7A0D14] mb-3"
            >
              <span className="h-px w-6 bg-[#C59B43]" />
              <span>FG CREST ROTUNDA</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-[-0.01em] text-[#1E1613] flex flex-wrap items-baseline gap-x-3">
              <SplitWordReveal text="Signature" inView />
              <ShimmerAccentWord
                text="Collections"
                variant="burgundy"
                inView
                delay={0.18}
                className="text-4xl sm:text-5xl lg:text-[3.75rem] font-normal"
              />
            </h2>
          </div>

          <div data-aos="fade-left" data-aos-delay="120" className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous collection"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B43]/55 bg-[#FBF8F2] text-[#1E1613] hover:bg-[#7A0D14] hover:text-[#F6F1E7] transition-colors shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-mono text-xs tracking-[0.2em] text-[#7A0D14] px-2">
              {activeCollection.index} / 0{total}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next collection"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B43]/55 bg-[#FBF8F2] text-[#1E1613] hover:bg-[#7A0D14] hover:text-[#F6F1E7] transition-colors shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'Pause automatic carousel' : 'Resume automatic carousel'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C59B43]/55 bg-[#FBF8F2] text-[#7A0D14] hover:bg-[#7A0D14] hover:text-[#F6F1E7] transition-colors shadow-sm cursor-pointer"
            >
              {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
          </div>
        </div>

        {/* 3D Spatial Curved Arch Stage (Clean Smooth Arched Top + Flat Safe Bottom) */}
        <div
          data-aos="zoom-in-up"
          data-aos-duration="1000"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative mt-10 h-[430px] sm:h-[500px] w-full flex items-center justify-center select-none"
          style={{ perspective: 1400 }}
        >
          <div
            className="pointer-events-none absolute bottom-4 w-[86%] max-w-3xl h-20 rounded-[100%] border border-[#C59B43]/35 bg-gradient-to-t from-[#C59B43]/12 to-transparent"
            aria-hidden="true"
          />

          {COLLECTIONS_DATA.map((col, idx) => {
            const offset = getRelativeOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            return (
              <motion.div
                key={col.id}
                onClick={() => setActiveIdx(idx)}
                animate={{
                  x: offset * (isMobile ? 115 : 225),
                  z: -absOffset * 150,
                  rotateY: offset * -24,
                  scale: isCenter ? 1 : Math.max(0.72, 1 - absOffset * 0.14),
                  opacity: absOffset > 2 ? 0 : isCenter ? 1 : Math.max(0.45, 1 - absOffset * 0.25)
                }}
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 26
                }}
                style={{
                  zIndex: 20 - absOffset * 5,
                  transformStyle: 'preserve-3d'
                }}
                data-cursor={isCenter ? 'inspect' : undefined}
                data-cursor-label={isCenter ? 'ACTIVE' : undefined}
                className="absolute w-[240px] sm:w-[300px] cursor-pointer"
              >
                <div
                  className={`relative aspect-[3/4] w-full overflow-hidden rounded-t-[180px] rounded-b-[24px] border-2 transition-shadow duration-500 bg-[#140E0C] ${
                    isCenter
                      ? 'border-[#C59B43] shadow-[0_32px_75px_rgba(20,14,12,0.4),0_0_40px_rgba(197,155,67,0.24)]'
                      : 'border-[#C59B43]/40 shadow-[0_18px_40px_rgba(20,14,12,0.2)]'
                  }`}
                >
                  <img
                    src={col.image}
                    alt={col.category}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110C0A]/90 via-[#110C0A]/20 to-transparent" />

                  {isCenter && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#F6F1E7] border border-[#C59B43] shadow-lg p-1">
                      <img
                        src={`${import.meta.env.BASE_URL}images/brand/fgj-mark.png`}
                        alt="FG Crest"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}

                  <div className="absolute bottom-5 inset-x-4 text-center text-[#F6F1E7]">
                    <div className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-[#E8CF8E]">
                      {col.index} · {col.purity.split('·')[0].trim()}
                    </div>
                    <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium tracking-[0.01em] leading-snug">
                      {col.category}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Active Collection Caption Plaque */}
        <div className="mt-6 mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCollection.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.38 }}
              className="rounded-3xl bg-[#140E0C] text-[#F6F1E7] border border-[#C59B43]/50 p-7 sm:p-9 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="text-center md:text-left">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-[#E8CF8E]">
                  <Sparkles className="w-3.5 h-3.5 text-[#C59B43]" />
                  <span>{activeCollection.purity}</span>
                </div>
                <h3 className="mt-2 font-editorial italic text-2xl sm:text-3xl text-[#F6F1E7]">
                  {activeCollection.tagline}
                </h3>
                <p className="mt-2 text-sm text-[#EAE0D0]/80 font-light max-w-xl leading-relaxed">
                  {activeCollection.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectCollectionEnquiry(activeCollection)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7A0D14] to-[#9E0000] border border-[#C59B43]/65 px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#F6F1E7] hover:brightness-110 transition-all"
                >
                  <span>Try in Store</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E8CF8E]" />
                </button>
                <button
                  type="button"
                  onClick={() => onScrollToSection('signature')}
                  className="rounded-full border border-[#C59B43]/45 px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#E8CF8E] hover:bg-[#C59B43]/15 transition-colors"
                >
                  Signature Pieces
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          <div data-aos="fade-up" data-aos-delay="140" className="mt-5 flex flex-wrap justify-center gap-2">
            {COLLECTIONS_DATA.map((col, idx) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-all ${
                  idx === activeIdx
                    ? 'bg-[#7A0D14] text-[#F6F1E7] border border-[#C59B43]'
                    : 'bg-[#EAE0D0] text-[#1E1613]/70 hover:text-[#7A0D14]'
                }`}
              >
                {col.category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
