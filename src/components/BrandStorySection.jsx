import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { STORY_CHAPTERS, HERITAGE_STATS } from '../data/jewelleryData';
import { SplitWordReveal, ShimmerAccentWord } from './AnimatedText';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/**
 * Single vertical rolling odometer digit reel (cycles cleanly 0-9 before landing).
 */
function OdometerDigitReel({ digitChar, active, delay = 0, duration = 1.25 }) {
  const targetDigit = Number(digitChar);
  const reel = [...DIGITS, ...DIGITS.slice(0, targetDigit + 1)];
  const targetStep = DIGITS.length + targetDigit;
  const endY = `-${(targetStep / reel.length) * 100}%`;

  return (
    <span className="relative inline-block h-[1.15em] overflow-hidden align-bottom leading-[1.15]">
      <motion.span
        className="flex flex-col will-change-transform"
        initial={{ y: '0%' }}
        animate={{ y: active ? endY : '0%' }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {reel.map((num, i) => (
          <span
            key={`${num}-${i}`}
            className="flex h-[1.15em] items-center justify-center"
          >
            {num}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Luxury rolling slot/odometer counter effect supporting numerals + units ("1948", "3", "22K", "7+").
 */
function StatCounter({ figure, active, delay = 0 }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const chars = String(figure).split('');

  if (reducedMotion) {
    return <span>{figure}</span>;
  }

  return (
    <span className="inline-flex items-baseline justify-center tabular-nums">
      {chars.map((ch, i) =>
        /\d/.test(ch) ? (
          <OdometerDigitReel
            key={`${ch}-${i}`}
            digitChar={ch}
            active={active}
            delay={delay + i * 0.08}
            duration={1.15 + i * 0.14}
          />
        ) : (
          <motion.span
            key={`${ch}-${i}`}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.5, delay: delay + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block ml-0.5 text-[0.82em] text-[#9B7424]"
          >
            {ch}
          </motion.span>
        )
      )}
    </span>
  );
}

export default function BrandStorySection({ onOpenBooking }) {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  // Trigger reliably when visibly scrolled into center view and replay when revisited
  const statsVisible = useInView(statsRef, { once: false, amount: 0.45 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const coinSpin = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative py-12 sm:py-16 bg-[#EAE0D0] text-[#1E1613] overflow-hidden"
    >
      <motion.div
        style={{ rotate: coinSpin }}
        className="pointer-events-none absolute -left-56 top-1/3 w-[620px] h-[620px] rounded-full border border-dashed border-[#C59B43]/30"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute right-[-10%] bottom-16 w-[560px] h-[560px] opacity-[0.045]"
        aria-hidden="true"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/brand/fg-monogram.svg`}
          alt=""
          className="w-full h-full object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-14 border-b border-[#C59B43]/30">
          {/* LEFT: Layered Faceted Emerald-Cut Gem Frame Playing Real Store Walkthrough Video */}
          <div
            data-aos="zoom-in"
            data-aos-duration="1000"
            className="lg:col-span-6 flex items-center justify-center relative py-8"
          >
            <div className="relative w-[300px] h-[390px] sm:w-[390px] sm:h-[480px]">
              {/* Layer 1 (Back Drop Shadow Slab): Deep Burgundy Faceted Gem Offset */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3.5 translate-y-4 sm:translate-x-5 sm:translate-y-5 bg-gradient-to-br from-[#6D0F16] via-[#4A070B] to-[#280406] opacity-95 drop-shadow-[0_24px_45px_rgba(30,22,19,0.3)]"
                style={{
                  clipPath:
                    'polygon(15% 0%, 85% 0%, 100% 11%, 100% 89%, 85% 100%, 15% 100%, 0% 89%, 0% 11%)',
                }}
              />

              {/* Layer 2 (Main Beveled Champagne-Gold & Warm Ivory Octagonal Gem Frame) */}
              <div
                className="relative z-10 w-full h-full p-[3px] bg-gradient-to-b from-[#F2DBA0] via-[#C59B43] to-[#8C6418] drop-shadow-[0_28px_60px_rgba(30,22,19,0.28)]"
                style={{
                  clipPath:
                    'polygon(15% 0%, 85% 0%, 100% 11%, 100% 89%, 85% 100%, 15% 100%, 0% 89%, 0% 11%)',
                }}
              >
                <div
                  className="w-full h-full p-2.5 bg-[#FBF8F2]"
                  style={{
                    clipPath:
                      'polygon(15% 0%, 85% 0%, 100% 11%, 100% 89%, 85% 100%, 15% 100%, 0% 89%, 0% 11%)',
                  }}
                >
                  <div
                    className="relative w-full h-full p-[2px] bg-[#C59B43]/65"
                    style={{
                      clipPath:
                        'polygon(15% 0%, 85% 0%, 100% 11%, 100% 89%, 85% 100%, 15% 100%, 0% 89%, 0% 11%)',
                    }}
                  >
                    <div
                      className="relative w-full h-full overflow-hidden bg-[#140E0C]"
                      style={{
                        clipPath:
                          'polygon(15% 0%, 85% 0%, 100% 11%, 100% 89%, 85% 100%, 15% 100%, 0% 89%, 0% 11%)',
                      }}
                    >
                      <video
                        src="./videos/fulchand-store-thane.mp4"
                        poster="./images/jewellery/store-exterior-thane.jpg"
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#140E0C]/85 via-transparent to-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Delicate Engraved Gem Facet SVG Corner Pins */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 480"
                className="pointer-events-none absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] z-20"
                fill="none"
              >
                <polygon
                  points="64,6 336,6 394,58 394,422 336,474 64,474 6,422 6,58"
                  stroke="#C59B43"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle cx="64" cy="6" r="2.8" fill="#C59B43" />
                <circle cx="336" cy="6" r="2.8" fill="#C59B43" />
                <circle cx="394" cy="58" r="2.8" fill="#7A0D14" />
                <circle cx="6" cy="422" r="2.8" fill="#7A0D14" />
              </svg>

              {/* Prominent Unclipped Brand Logo Plaque Floating In Front (Zero Hiding) */}
              <div className="absolute -left-4 sm:-left-10 bottom-10 z-30 drop-shadow-[0_20px_38px_rgba(30,22,19,0.32)]">
                <div
                  className="p-[2px] bg-gradient-to-br from-[#F2DBA0] via-[#C59B43] to-[#7A0D14]"
                  style={{
                    clipPath:
                      'polygon(14% 0%, 86% 0%, 100% 14%, 100% 86%, 86% 100%, 14% 100%, 0% 86%, 0% 14%)',
                  }}
                >
                  <div
                    className="bg-[#FBF8F2] px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-center"
                    style={{
                      clipPath:
                        'polygon(14% 0%, 86% 0%, 100% 14%, 100% 86%, 86% 100%, 14% 100%, 0% 86%, 0% 14%)',
                    }}
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}images/brand/fgj-stacked.png`}
                      alt="Fulchand Gulabchand Jewellers — Estd. 1948"
                      className="h-14 sm:h-16 w-auto object-contain select-none"
                    />
                  </div>
                </div>
              </div>

              {/* Top-Right Est. 1948 Flagship Ribbon */}
              <div className="absolute -top-3 right-6 z-30 rounded-md bg-[#7A0D14] border border-[#E8CF8E]/70 px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#FBF8F2] shadow-lg">
                Est. 1948 · Flagship
              </div>

              {/* Bottom Walk-In Nameplate */}
              <div className="absolute -bottom-3.5 right-4 sm:right-6 z-30 whitespace-nowrap rounded-md bg-[#140E0C] border border-[#C59B43] px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#E8CF8E] shadow-xl">
                Naupada Store Walkthrough
              </div>
            </div>
          </div>

          {/* RIGHT: Narrative + 4 Arch-Topped Gold Crest Stat Plaques */}
          <div className="lg:col-span-6">
            <div
              data-aos="fade-right"
              data-aos-delay="60"
              className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.26em] uppercase text-[#7A0D14] mb-3"
            >
              <span className="h-px w-6 bg-[#C59B43]" />
              <span>THREE GENERATIONS · SINCE 1948</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] leading-[1.08] text-[#1E1613] flex flex-wrap items-baseline gap-x-3">
              <SplitWordReveal text="The House of Gold," inView />
              <ShimmerAccentWord
                text="Naupada"
                variant="burgundy"
                inView
                delay={0.22}
                className="text-4xl sm:text-5xl lg:text-[3.6rem] font-normal"
              />
            </h2>

            <p
              data-aos="fade-up"
              data-aos-delay="140"
              className="mt-5 font-editorial italic text-xl sm:text-2xl leading-snug text-[#1E1613]/90"
            >
              “Some pieces are for every morning. Some are for the wedding day.
              Some are handed down. We make all three.”
            </p>

            <p
              data-aos="fade-up"
              data-aos-delay="220"
              className="mt-4 text-sm sm:text-base text-[#1E1613]/78 leading-relaxed font-normal"
            >
              Fulchand Gulabchand has been a trusted goldsmith’s house on Gokhale
              Road, Naupada, Thane since 1948. Every ornament is crafted in
              hallmarked 22K gold with kundan and polki set by hand. Walk in any
              day except Monday, try anything on, or bring an old piece or sketch.
            </p>

            <div ref={statsRef} className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {HERITAGE_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.figure}
                  data-aos="flip-left"
                  data-aos-delay={idx * 100}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="relative overflow-hidden fg-shimmer-card flex flex-col items-center justify-center rounded-t-full rounded-b-2xl bg-gradient-to-b from-[#FBF8F2] to-[#EFE4D0] border border-[#C59B43]/70 px-3 pt-6 pb-4 text-center shadow-[0_12px_28px_rgba(30,22,19,0.09)] hover:border-[#7A0D14]/60 transition-colors"
                >
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#7A0D14] leading-none">
                    <StatCounter
                      figure={stat.figure}
                      active={statsVisible}
                      delay={idx * 0.12}
                    />
                  </div>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: statsVisible ? 1 : 0 }}
                    transition={{ duration: 0.9, delay: idx * 0.12 + 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-2 h-[1.5px] w-8 origin-center bg-gradient-to-r from-transparent via-[#C59B43] to-transparent"
                  />
                  <div className="mt-2 font-mono text-[9.5px] tracking-[0.1em] uppercase text-[#1E1613]/80 leading-snug">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Central Sweeping S-Ribbon Timeline */}
        <div className="relative mt-14">
          <svg
            viewBox="0 0 120 900"
            preserveAspectRatio="none"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 h-full w-24 pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M60,0 C110,150 10,300 60,450 C110,600 10,750 60,900"
              fill="none"
              stroke="#C59B43"
              strokeWidth="1.6"
              strokeOpacity="0.65"
            />
            <path
              d="M60,0 C10,150 110,300 60,450 C10,600 110,750 60,900"
              fill="none"
              stroke="#7A0D14"
              strokeWidth="0.9"
              strokeDasharray="4 6"
              strokeOpacity="0.35"
            />
          </svg>

          <div className="space-y-10 md:space-y-12">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={chapter.year}
                  className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-6"
                >
                  <div
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 h-11 w-11 items-center justify-center rounded-full bg-[#140E0C] border-2 border-[#C59B43] text-[#E8CF8E] font-mono text-[10px] shadow-lg"
                    aria-hidden="true"
                  >
                    0{idx + 1}
                  </div>

                  <div
                    className={`${
                      isLeft
                        ? 'md:col-span-5 md:col-start-1 md:text-right'
                        : 'md:col-span-5 md:col-start-8 md:text-left'
                    } rounded-3xl bg-[#FBF8F2] border border-[#C59B43]/40 p-7 sm:p-8 shadow-[0_14px_38px_rgba(30,22,19,0.06)] hover:border-[#C59B43] transition-colors`}
                  >
                    <span
                      data-aos="fade-up"
                      data-aos-delay="80"
                      className="inline-flex items-center rounded-full bg-[#7A0D14] px-3.5 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#F6F1E7]"
                    >
                      {chapter.year}
                    </span>
                    <h3
                      data-aos="fade-up"
                      data-aos-delay="140"
                      className="mt-3 font-editorial text-2xl sm:text-3xl font-medium text-[#1E1613]"
                    >
                      {chapter.title}
                    </h3>
                    <p
                      data-aos="fade-up"
                      data-aos-delay="200"
                      className="mt-2 text-sm text-[#1E1613]/78 leading-relaxed font-normal"
                    >
                      {chapter.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div data-aos="zoom-in" className="mt-14 text-center">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-3 rounded-full bg-[#140E0C] hover:bg-[#7A0D14] border border-[#C59B43]/65 px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase text-[#E8CF8E] shadow-xl transition-all"
            >
              <span>Visit Our Gokhale Road Showroom</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
