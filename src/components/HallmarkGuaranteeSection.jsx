import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Sparkles, Scale, Award, ArrowUpRight, ScanLine } from 'lucide-react';
import { GOLD_RATES } from '../data/jewelleryData';
import { SplitWordReveal, ShimmerAccentWord } from './AnimatedText';

const EASE = [0.22, 1, 0.36, 1];

const ASSAY_VISUALS = {
  '22K': {
    image: './images/jewellery/hallmark-22k-assay.jpg',
    alt: '22K BIS 916 hallmarked gold filigree clasp beside jeweller loupe',
    fineness: '916.0‰',
    gaugePercent: 91.6,
    scanTag: 'XRF ASSAY · 916.0‰ PURE 22K',
    specNote: 'Net Gold Weight · 6-Digit HUID',
  },
  '18K': {
    image: './images/jewellery/hallmark-18k-solitaire.jpg',
    alt: '18K BIS 750 gold solitaire diamond collar and emerald-cut ring',
    fineness: '750.0‰',
    gaugePercent: 75.0,
    scanTag: 'IGI & BIS · 750.0‰ SOLITAIRE',
    specNote: 'EF-VVS Clarity · Natural Diamonds',
  },
};

const ASSAY_PILLARS = [
  {
    code: '01',
    icon: ShieldCheck,
    title: '6-Digit HUID Stamping',
    detail:
      'Every gold ornament carries a traceable BIS Hallmark Unique ID verifiable on the BIS Care app.',
  },
  {
    code: '02',
    icon: Scale,
    title: 'Live Karatmeter Testing',
    detail:
      'Non-destructive XRF purity testing right in front of your family at our Gokhale Road counter.',
  },
  {
    code: '03',
    icon: Award,
    title: 'Transparent Weight Billing',
    detail:
      'Net gold weight itemized separately from Kundan, Polki, or natural gemstone carat weight.',
  },
  {
    code: '04',
    icon: Sparkles,
    title: '100% Lifetime Buyback',
    detail:
      'Full prevailing gold rate on old Fulchand Gulabchand 22K ornaments for future exchanges.',
  },
];

export default function HallmarkGuaranteeSection({ onOpenBooking }) {
  const sectionRef = useRef(null);
  const [selectedKarat, setSelectedKarat] = useState('22K');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const rateInfo = GOLD_RATES[selectedKarat];
  const assayInfo = ASSAY_VISUALS[selectedKarat] || ASSAY_VISUALS['22K'];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const frameFloatY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      ref={sectionRef}
      id="hallmark"
      className="relative py-16 sm:py-24 bg-[#1A0608] text-[#FBF8F2] overflow-hidden"
    >
      {/* Ambient Velvet Radial Light & Gold Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 28% 50%, rgba(122, 13, 20, 0.45) 0%, rgba(26, 6, 8, 0.96) 55%, #140406 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(232, 207, 142, 0.9) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Luminous Karatmeter Assay Showcase & Live Purity Fineness Card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div
              style={{ y: prefersReducedMotion ? 0 : frameFloatY }}
              className="relative w-full max-w-[390px]"
            >
              {/* Soft Ambient Gold Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[36px] blur-2xl opacity-35"
                style={{
                  background:
                    'radial-gradient(circle, rgba(232, 207, 142, 0.45), transparent 72%)',
                }}
              />

              {/* Sculpted Arched Assay Viewport Frame */}
              <div className="relative aspect-[4/4] w-full overflow-hidden rounded-t-[190px] rounded-b-3xl border border-[#C59B43]/60 bg-[#120405] p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.75)]">
                <div className="relative h-full w-full overflow-hidden rounded-t-[180px] rounded-b-2xl bg-[#180507]">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={selectedKarat}
                      src={assayInfo.image}
                      alt={assayInfo.alt}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  {/* Gradient Readability Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120405]/95 via-transparent to-[#120405]/25"
                  />

                  {/* Animated XRF Karatmeter Gold Laser Scan Line */}
                  {!prefersReducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ top: ['10%', '84%', '10%'] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-x-4 h-[2px] z-10"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent 0%, rgba(232,207,142,0.95) 50%, transparent 100%)',
                        boxShadow: '0 0 18px 2px rgba(232, 207, 142, 0.55)',
                      }}
                    />
                  )}

                  {/* Top Centered Brand Crest Seal */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 rounded-xl bg-[#FBF8F2] border border-[#C59B43]/70 px-3 py-1.5 shadow-lg">
                    <img
                      src="./images/brand/fgj-stacked.png"
                      alt="Fulchand Gulabchand Crest"
                      className="h-9 w-auto object-contain select-none"
                    />
                  </div>

                  {/* Bottom Live Scan HUD Readout */}
                  <div className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between gap-2 rounded-xl border border-[#C59B43]/35 bg-[#120405]/80 px-3.5 py-2.5 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <ScanLine className="h-4 w-4 text-[#E8CF8E] shrink-0" />
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#E8CF8E]">
                        {assayInfo.scanTag}
                      </span>
                    </div>
                    <span className="font-serif text-base font-semibold text-[#FBF8F2]">
                      {assayInfo.fineness}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Interactive Purity Selector & Fineness Bar Under Assay Frame */}
            <div className="mt-6 w-full max-w-[390px] rounded-2xl border border-[#C59B43]/35 bg-[#120405]/90 p-5 backdrop-blur-md text-center shadow-xl">
              <div
                className="inline-flex rounded-full border border-[#C59B43]/30 bg-[#1D0708] p-1 mb-3.5"
                role="tablist"
                aria-label="Gold purity assay comparison"
              >
                {Object.keys(GOLD_RATES).map((karat) => {
                  const active = selectedKarat === karat;
                  return (
                    <button
                      key={karat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedKarat(karat)}
                      className={`rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-all cursor-pointer ${
                        active
                          ? 'bg-[#C59B43] text-[#1D0708] font-semibold shadow-sm'
                          : 'text-[#EAE0D0]/75 hover:text-[#FBF8F2]'
                      }`}
                    >
                      {GOLD_RATES[karat].label}
                    </button>
                  );
                })}
              </div>

              {/* Animated Purity Percentage Bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#EAE0D0]/70 mb-1.5">
                  <span>{assayInfo.specNote}</span>
                  <span className="text-[#E8CF8E]">{assayInfo.gaugePercent}% Fine Gold</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#2B0A0D] overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${assayInfo.gaugePercent}%` }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="h-full rounded-full bg-gradient-to-r from-[#C59B43] via-[#F2DBA0] to-[#C59B43]"
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={selectedKarat}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="text-xs sm:text-sm text-[#EAE0D0]/85 leading-relaxed"
                >
                  BIS Stamp <span className="text-[#E8CF8E] font-mono">{rateInfo.hallmark}</span> —{' '}
                  {rateInfo.note}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Editorial Purity Guarantee Pillars */}
          <div className="lg:col-span-7">
            <div
              data-aos="fade-up"
              className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.26em] uppercase text-[#E8CF8E] mb-3"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#C59B43]" />
              <span>THE SOVEREIGN PROMISE · SINCE 1948</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.08] text-[#FBF8F2] flex flex-wrap items-baseline gap-x-3">
              <SplitWordReveal text="Verified Purity on" inView />
              <ShimmerAccentWord
                text="Every Gram"
                variant="gold"
                inView
                delay={0.18}
                className="text-4xl sm:text-5xl font-normal"
              />
            </h2>

            <p
              data-aos="fade-up"
              data-aos-delay="120"
              className="mt-4 max-w-xl text-sm sm:text-base text-[#EAE0D0]/78 leading-relaxed font-light"
            >
              Switch between 22K gold and 18K diamond assay checks to inspect stamped BIS fineness standards. Every family milestone in Thane deserves uncompromised transparency.
            </p>

            {/* 2x2 Animated Guarantee Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ASSAY_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.code}
                    data-aos="fade-up"
                    data-aos-delay={idx * 90}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="group rounded-2xl border border-[#C59B43]/30 bg-gradient-to-br from-[#270A0D]/90 to-[#140405]/95 p-5 sm:p-6 hover:border-[#E8CF8E]/70 transition-colors fg-shimmer-card relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7A0D14]/65 border border-[#C59B43]/40 text-[#E8CF8E]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#C59B43]/75">
                        {item.code}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl text-[#FBF8F2] group-hover:text-[#E8CF8E] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#EAE0D0]/72 leading-relaxed font-light">
                      {item.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div data-aos="fade-up" data-aos-delay="220" className="mt-7">
              <button
                type="button"
                onClick={onOpenBooking}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E8CF8E] to-[#C59B43] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1D0708] shadow-[0_14px_34px_-10px_rgba(197,155,67,0.5)] hover:brightness-105 transition-all cursor-pointer"
              >
                <span>Request Karatmeter Demo in Store</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
