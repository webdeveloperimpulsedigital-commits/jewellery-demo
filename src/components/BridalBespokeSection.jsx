import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Sparkles, ArrowUpRight, PenTool } from 'lucide-react';
import { SplitWordReveal, ShimmerAccentWord } from './AnimatedText';

const EASE = [0.22, 1, 0.36, 1];

const BRIDAL_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Sketch & Heirloom Consultation',
    timing: 'Week 01',
    summary:
      'Bring a family heirloom, lehenga swatch, or hand sketch to our private bridal lounge on Gokhale Road.',
    image: './images/jewellery/bespoke-atelier-sketch.jpg',
  },
  {
    step: '02',
    title: 'Wax Mould & Polki Layout',
    timing: 'Week 02 – 03',
    summary:
      'Approve raw uncut syndicate diamonds, Burmese cabochon stones, and necklace drape balanced for ceremony comfort.',
    image: './images/jewellery/hero-reel-polki.jpg',
  },
  {
    step: '03',
    title: 'BIS 916 HUID & Velvet Handover',
    timing: 'Week 04 – 06',
    summary:
      'Final meenakari enameling, karatmeter verification, and personalized heritage trophy case presentation.',
    image: './images/jewellery/bespoke-bridal-vault.jpg',
  },
];

const MARQUEE_LOOKS = [
  { label: 'Bespoke Sketching', img: './images/jewellery/bespoke-atelier-sketch.jpg' },
  { label: 'Bridal Thushi Box', img: './images/jewellery/bespoke-bridal-vault.jpg' },
  { label: '22K 916 Assay', img: './images/jewellery/hallmark-22k-assay.jpg' },
  { label: '18K Solitaires', img: './images/jewellery/hallmark-18k-solitaire.jpg' },
  { label: 'Nakshi Granulation', img: './images/jewellery/hero-reel-nakshi.jpg' },
  { label: 'Syndicate Polki', img: './images/jewellery/hero-reel-polki.jpg' },
];

export default function BridalBespokeSection({ onOpenBooking }) {
  const [stepIdx, setStepIdx] = useState(0);
  const currentStep = BRIDAL_JOURNEY_STEPS[stepIdx];

  return (
    <section
      id="bespoke"
      className="relative py-16 sm:py-24 bg-[#160709] text-[#FBF8F2] overflow-hidden"
    >
      {/* Background Subtle Filigree Aura */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(122, 13, 20, 0.35), transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#C59B43]/25">
          <div>
            <div
              data-aos="fade-right"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] uppercase text-[#E8CF8E] mb-3"
            >
              <PenTool className="w-3.5 h-3.5 text-[#C59B43]" />
              <span>PRIVATE BRIDAL LOUNGE · THANE</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] text-[#FBF8F2] flex flex-wrap items-baseline gap-x-3">
              <SplitWordReveal text="Bespoke Bridal" inView />
              <ShimmerAccentWord
                text="Atelier"
                variant="gold"
                inView
                delay={0.18}
                className="text-4xl sm:text-5xl font-normal"
              />
            </h2>
          </div>

          <p
            data-aos="fade-left"
            data-aos-delay="120"
            className="max-w-md text-sm sm:text-base text-[#EAE0D0]/78 leading-relaxed font-light"
          >
            Commission bespoke wedding suites tailored to your attire, neckline, and comfort — sculpted directly with our karigars.
          </p>
        </div>

        {/* Interactive 3-Step Journey Cards + Dynamic Visual Preview */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Step Selector Accordion Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {BRIDAL_JOURNEY_STEPS.map((item, idx) => {
              const active = idx === stepIdx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  data-aos="fade-up"
                  data-aos-delay={idx * 90}
                  onClick={() => setStepIdx(idx)}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className={`w-full text-left rounded-2xl border p-6 transition-all duration-300 cursor-pointer flex-1 flex flex-col justify-center ${
                    active
                      ? 'border-[#E8CF8E] bg-gradient-to-r from-[#7A0D14]/60 via-[#2C090C] to-[#1A0608] shadow-[0_18px_45px_rgba(0,0,0,0.45)]'
                      : 'border-[#C59B43]/25 bg-[#1E0A0C]/65 hover:border-[#C59B43]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                        active ? 'text-[#E8CF8E]' : 'text-[#C59B43]/75'
                      }`}
                    >
                      Stage {item.step} · {item.timing}
                    </span>
                    <Sparkles
                      className={`w-3.5 h-3.5 transition-opacity ${
                        active ? 'text-[#E8CF8E] opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl text-[#FBF8F2]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#EAE0D0]/78 leading-relaxed font-light">
                    {item.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Live Stage Photograph Window */}
          <div
            data-aos="zoom-in-up"
            className="lg:col-span-6 relative min-h-[340px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-[#C59B43]/45 bg-[#100405] shadow-[0_28px_75px_rgba(0,0,0,0.65)] flex flex-col justify-end"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={currentStep.step}
                src={currentStep.image}
                alt={currentStep.title}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120405]/95 via-[#120405]/30 to-transparent"
            />

            <div className="relative z-10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C59B43]">
                  {currentStep.timing} · {currentStep.step}
                </span>
                <h4 className="mt-1 font-editorial text-2xl sm:text-3xl text-[#FBF8F2]">
                  {currentStep.title}
                </h4>
              </div>

              <button
                type="button"
                onClick={onOpenBooking}
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#C59B43] hover:bg-[#E8CF8E] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1D0708] transition-colors cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Bridal Lounge</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Smooth Infinite Luxury Marquee */}
      <div className="mt-14 pt-10 border-t border-[#C59B43]/20 overflow-hidden">
        <div className="fg-marquee-track flex items-center gap-5">
          {[...MARQUEE_LOOKS, ...MARQUEE_LOOKS].map((look, index) => (
            <div
              key={`${look.label}-${index}`}
              className="group relative h-44 w-64 shrink-0 overflow-hidden rounded-2xl border border-[#C59B43]/30 bg-[#120405]"
            >
              <img
                src={look.img}
                alt={look.label}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120405]/90 via-transparent to-transparent"
              />
              <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8CF8E]">
                {look.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
