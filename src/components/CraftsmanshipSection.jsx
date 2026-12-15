import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { Search, Sparkles } from 'lucide-react';
import { CRAFT_STAGES } from '../data/jewelleryData';
import { SplitWordReveal, ShimmerAccentWord } from './AnimatedText';

export default function CraftsmanshipSection() {
  const sectionRef = useRef(null);
  const macroBoxRef = useRef(null);
  const [activeStage, setActiveStage] = useState(2);
  const [loupe, setLoupe] = useState({ visible: false, x: 50, y: 50, px: 0, py: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });
  const dialRotate = useTransform(smooth, [0, 1], [-18, 28]);

  const handleLoupeMove = (e) => {
    if (!macroBoxRef.current) return;
    const rect = macroBoxRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    setLoupe({
      visible: true,
      x: (px / rect.width) * 100,
      y: (py / rect.height) * 100,
      px,
      py
    });
  };

  const currentStage = CRAFT_STAGES[activeStage] || CRAFT_STAGES[0];

  return (
    <section
      ref={sectionRef}
      id="craftsmanship"
      className="relative py-12 sm:py-16 bg-[#140E0C] text-[#F6F1E7] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[540px] opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(122,13,20,0.68) 0%, rgba(197,155,67,0.14) 50%, transparent 75%)'
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#C59B43]/22">
          <div>
            <div
              data-aos="fade-right"
              className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.26em] uppercase text-[#E8CF8E] mb-3"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C59B43]" />
              <span>ATELIER DIAL · PURE 22K GOLD</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-[-0.01em] flex flex-wrap items-baseline gap-x-3">
              <SplitWordReveal text="Handcrafted in" inView />
              <ShimmerAccentWord
                text="Naupada"
                variant="gold"
                inView
                delay={0.18}
                className="text-4xl sm:text-5xl lg:text-[3.75rem] font-normal"
              />
            </h2>
          </div>

          <p
            data-aos="fade-left"
            data-aos-delay="140"
            className="max-w-md text-sm sm:text-base text-[#EAE0D0]/78 leading-relaxed font-light"
          >
            Everything we sell in gold is 22-karat and hallmarked, stamped directly
            on the piece itself. Kundan and polki are set by hand inside our Thane
            workshop.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Giant Circular FG Atelier Scope with Pills Anchored OUTSIDE Circle (Zero Clipping!) */}
          <div
            data-aos="zoom-in"
            data-aos-duration="1000"
            className="lg:col-span-6 flex items-center justify-center py-4"
          >
            <div className="relative flex items-center justify-center w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] xl:w-[470px] xl:h-[470px]">
              <motion.svg
                style={{ rotate: dialRotate }}
                viewBox="0 0 400 400"
                className="pointer-events-none absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="194"
                  fill="none"
                  stroke="rgba(197, 155, 67, 0.35)"
                  strokeWidth="1"
                />
                {Array.from({ length: 36 }).map((_, i) => {
                  const angle = (i * 10 * Math.PI) / 180;
                  const r1 = i % 3 === 0 ? 182 : 188;
                  const r2 = 194;
                  return (
                    <line
                      key={i}
                      x1={200 + Math.cos(angle) * r1}
                      y1={200 + Math.sin(angle) * r1}
                      x2={200 + Math.cos(angle) * r2}
                      y2={200 + Math.sin(angle) * r2}
                      stroke={i % 3 === 0 ? '#E8CF8E' : 'rgba(197,155,67,0.4)'}
                      strokeWidth={i % 3 === 0 ? '1.6' : '0.8'}
                    />
                  );
                })}
              </motion.svg>

              <div
                ref={macroBoxRef}
                onMouseMove={handleLoupeMove}
                onMouseLeave={() => setLoupe((p) => ({ ...p, visible: false }))}
                data-cursor="inspect"
                data-cursor-label="LOUPE"
                className="relative w-[84%] h-[84%] rounded-full overflow-hidden border-2 border-[#C59B43]/70 bg-[#110C0A] shadow-[0_30px_80px_rgba(0,0,0,0.75)] cursor-crosshair"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentStage.image + currentStage.num}
                    src={currentStage.image}
                    alt={currentStage.title}
                    initial={{ opacity: 0.35, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.55 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#E8CF8E]/30" />

                {loupe.visible && (
                  <div
                    className="pointer-events-none hidden md:block absolute w-36 h-36 -ml-18 -mt-18 rounded-full border-2 border-[#E8CF8E] shadow-[0_12px_36px_rgba(0,0,0,0.65)] overflow-hidden z-20"
                    style={{
                      left: `${loupe.px}px`,
                      top: `${loupe.py}px`,
                      backgroundImage: `url(${currentStage.image})`,
                      backgroundSize: '230% 230%',
                      backgroundPosition: `${loupe.x}% ${loupe.y}%`
                    }}
                  />
                )}
              </div>

              {/* Top & Bottom Pills Outside Circle Perimeter (Never Clipped) */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#7A0D14] border border-[#C59B43] px-4 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#F6F1E7] shadow-lg z-20">
                Stage {currentStage.num} · {currentStage.metric}
              </div>

              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#140E0C] border border-[#C59B43]/70 px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#E8CF8E] flex items-center gap-2 shadow-lg z-20">
                <Search className="w-3 h-3" />
                <span>Hover circle to inspect 2.3x</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Clean Rounded-2xl Process Arcs (Safe Padding, Zero Text Clipping) */}
          <div className="lg:col-span-6 space-y-4">
            {CRAFT_STAGES.map((stage, idx) => {
              const isActive = idx === activeStage;
              const arcPull = idx === 1 || idx === 2 ? 'lg:-ml-5' : '';
              return (
                <div
                  key={stage.num}
                  data-aos="fade-left"
                  data-aos-delay={idx * 90}
                  className={arcPull}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`w-full text-left rounded-2xl p-5 sm:p-6 border transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#7A0D14]/65 to-[#1E1613] border-[#C59B43] shadow-[0_16px_40px_rgba(0,0,0,0.45)] translate-x-1 sm:translate-x-3'
                        : 'bg-[#1E1613]/55 border-[#C59B43]/18 hover:border-[#C59B43]/55'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs border transition-colors ${
                            isActive
                              ? 'bg-[#C59B43] text-[#140E0C] border-[#E8CF8E] font-semibold'
                              : 'bg-transparent text-[#E8CF8E] border-[#C59B43]/40'
                          }`}
                        >
                          {stage.num}
                        </span>
                        <div>
                          <h3 className="font-editorial text-2xl sm:text-[1.65rem] font-medium text-[#F6F1E7] leading-tight">
                            {stage.title}
                          </h3>
                          <p className="mt-1.5 text-sm text-[#EAE0D0]/78 leading-relaxed font-light">
                            {stage.detail}
                          </p>
                        </div>
                      </div>

                      <span className="hidden sm:inline-block shrink-0 font-mono text-[10px] tracking-[0.18em] uppercase text-[#E8CF8E]/80 pt-1.5">
                        {stage.metric}
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
