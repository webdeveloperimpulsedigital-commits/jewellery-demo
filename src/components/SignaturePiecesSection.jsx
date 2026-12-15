import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, MessageCircle } from 'lucide-react';
import { SIGNATURE_PIECES, BRAND_CONTACT } from '../data/jewelleryData';
import SpotlightCard from './SpotlightCard';
import { FGCrestFrame } from './FGSectionArchitecture';
import { SplitWordReveal, ShimmerAccentWord } from './AnimatedText';

export default function SignaturePiecesSection({ onInspectPiece, onOpenBooking }) {
  const buildWhatsAppHref = (piece) => {
    const msg = encodeURIComponent(
      `Hello Fulchand Gulabchand Jewellers, I would like to inquire about "${piece.name}" (${piece.code}, ${piece.purity}, approx. ${piece.weightGrams}g).`
    );
    return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${msg}`;
  };

  return (
    <section
      id="signature"
      className="relative py-12 sm:py-16 bg-[#F6F1E7] text-[#1E1613] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#C59B43]/30">
          <div>
            <div
              data-aos="fade-right"
              className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.26em] uppercase text-[#7A0D14] mb-3"
            >
              <span className="h-px w-6 bg-[#C59B43]" />
              <span>FG CREST LOOKBOOK</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-medium tracking-[-0.01em] flex flex-wrap items-baseline gap-x-3">
              <SplitWordReveal text="Signature" inView />
              <ShimmerAccentWord
                text="Pieces"
                variant="burgundy"
                inView
                delay={0.18}
                className="text-4xl sm:text-5xl lg:text-[3.75rem] font-normal"
              />
            </h2>
          </div>

          <p
            data-aos="fade-left"
            data-aos-delay="140"
            className="max-w-md text-sm sm:text-base text-[#1E1613]/75 leading-relaxed font-normal"
          >
            Try anything on at our Gokhale Road showroom in Naupada, or message our
            goldsmiths to resize or craft a piece to your exact size and stone
            preference.
          </p>
        </div>

        {/* Staggered Alternating Editorial Spreads */}
        <div className="mt-12 space-y-14 lg:space-y-20">
          {SIGNATURE_PIECES.map((piece, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={piece.id}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`pointer-events-none hidden lg:block absolute top-0 ${isReversed ? 'left-4' : 'right-4'
                    } font-serif text-[12rem] leading-none fg-outline-burgundy select-none z-0`}
                  aria-hidden="true"
                >
                  0{idx + 1}
                </div>

                {/* FG Crest Photo Frame (Zero Clipping on Badges!) */}
                <div
                  data-aos={isReversed ? 'fade-left' : 'fade-right'}
                  data-aos-duration="950"
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'} relative z-10`}
                >
                  <SpotlightCard
                    tiltIntensity={6}
                    cursorLabel="INSPECT"
                    onClick={() => onInspectPiece(piece)}
                    className="group cursor-pointer mx-auto max-w-[420px] overflow-visible bg-transparent"
                  >
                    <FGCrestFrame
                      src={piece.image}
                      alt={piece.name}
                      variant="g-crescent"
                      badge={`${piece.code} · ${piece.purity}`}
                      imgClassName="aspect-[3/4] transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </SpotlightCard>
                </div>

                {/* Clean Rounded-3xl Editorial Plaque (Flat Single-Level AOS for Staggered Text) */}
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'} relative z-10`}>
                  <div className="rounded-3xl bg-[#FBF8F2] border border-[#C59B43]/40 p-7 sm:p-10 shadow-[0_20px_55px_rgba(30,22,19,0.06)]">
                    <div
                      data-aos="fade-up"
                      data-aos-delay="40"
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#7A0D14]">
                        0{idx + 1} · {piece.collection}
                      </span>
                      <span className="font-mono text-[11px] text-[#9B7424]">
                        {piece.weightGrams} g
                      </span>
                    </div>

                    <h3
                      data-aos="fade-up"
                      data-aos-delay="100"
                      className="mt-3 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1E1613] leading-tight"
                    >
                      {piece.name}
                    </h3>
                    <p
                      data-aos="fade-up"
                      data-aos-delay="160"
                      className="mt-1 font-editorial italic text-lg sm:text-xl text-[#9B7424]"
                    >
                      {piece.subtitle}
                    </p>

                    <p
                      data-aos="fade-up"
                      data-aos-delay="220"
                      className="mt-4 text-sm sm:text-base text-[#1E1613]/78 leading-relaxed font-normal"
                    >
                      {piece.description}
                    </p>

                    <div
                      data-aos="fade-up"
                      data-aos-delay="260"
                      className="mt-6 grid grid-cols-2 gap-4 border-y border-[#C59B43]/25 py-4 text-xs"
                    >
                      <div>
                        <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-[#1E1613]/55">
                          STONE SETTING
                        </span>
                        <span className="mt-1 block font-medium text-[#1E1613]">
                          {piece.stones}
                        </span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-[#1E1613]/55">
                          BESPOKE SERVICE
                        </span>
                        <span className="mt-1 block font-medium text-[#7A0D14]">
                          {piece.craftTime}
                        </span>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onInspectPiece(piece)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#1E1613] hover:bg-[#7A0D14] px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#F6F1E7] transition-colors shadow-md"
                      >
                        <span>Inspect Piece</span>
                        <ArrowUpRight className="w-4 h-4 text-[#E8CF8E]" />
                      </motion.button>

                      <a
                        href={buildWhatsAppHref(piece)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#C59B43]/65 hover:bg-[#C59B43]/15 px-5 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#1E1613] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#7A0D14]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 22K Hallmarked Promise Banner (Clean Rounded-3xl) */}
        <div
          data-aos="zoom-in"
          className="mt-16 rounded-3xl bg-[#140E0C] text-[#F6F1E7] p-6 sm:p-8 border border-[#C59B43]/45 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F6F1E7] border border-[#C59B43] p-1.5">
              <img
                src={`${import.meta.env.BASE_URL}images/brand/fgj-mark.png`}
                alt="FG 22K Hallmarked Purity"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-[#E8CF8E]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C59B43]" />
                <span>YOUR STORY · MADE TO ORDER IN THANE</span>
              </div>
              <div className="mt-1 font-editorial text-xl sm:text-2xl text-[#F6F1E7]">
                Bring an heirloom piece or pencil sketch — we resize or craft from
                scratch in stamped <span className="text-[#E8CF8E]">22K gold</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="shrink-0 rounded-full border border-[#C59B43]/60 bg-[#7A0D14] hover:bg-[#9E0000] px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#F6F1E7] transition-colors"
          >
            Tell Us Your Idea
          </button>
        </div>
      </div>
    </section>
  );
}
