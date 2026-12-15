import React from 'react';
import { MessageCircle, Instagram, MapPin } from 'lucide-react';
import { BRAND_CONTACT } from '../data/jewelleryData';

export default function FooterSection({ onScrollToSection, onOpenBooking }) {
  const whatsappUrl = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello Fulchand Gulabchand Jewellers, I would like to inquire about your jewellery collections.'
  )}`;

  return (
    <footer className="relative bg-[#110C0A] text-[#F6F1E7] pt-16 pb-12 overflow-hidden">
      {/* Giant Background Architectural FG Crest Watermark */}
      <div
        className="pointer-events-none absolute -right-24 -bottom-24 w-[420px] h-[420px] opacity-[0.06] rounded-full border border-[#C59B43]/50 p-12"
        aria-hidden="true"
      >
        <img
          src={`${import.meta.env.BASE_URL}images/brand/fg-monogram.svg`}
          alt=""
          className="w-full h-full object-contain invert"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#C59B43]/18">
          <div data-aos="fade-up" className="md:col-span-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('hero');
              }}
              className="inline-block rounded-full bg-[#F6F1E7] px-6 py-3 border border-[#C59B43]/70 shadow-[0_12px_36px_rgba(197,155,67,0.2)]"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/brand/fgj-horiz.png`}
                alt="Fulchand Gulabchand Jewellers — Estd. 1948"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </a>

            <p className="mt-5 max-w-sm text-sm text-[#EAE0D0]/75 leading-relaxed font-light">
              The House of Gold, Thane. Three generations of goldsmiths crafting
              hallmarked 22K gold, hand-set kundan &amp; polki, and bespoke
              heirlooms on Gokhale Road, Naupada since 1948.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (@fulchandgulabchand)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B43]/35 text-[#E8CF8E] hover:bg-[#C59B43]/15 hover:border-[#E8CF8E] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp the store"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B43]/35 text-[#E8CF8E] hover:bg-[#7A0D14] hover:border-[#E8CF8E] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Directions"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B43]/35 text-[#E8CF8E] hover:bg-[#C59B43]/15 hover:border-[#E8CF8E] transition-colors"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="120" className="md:col-span-3">
            <h3 className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#C59B43] mb-4">
              The House
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAE0D0]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('collections')}
                  className="hover:text-[#E8CF8E] transition-colors"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('story')}
                  className="hover:text-[#E8CF8E] transition-colors"
                >
                  Our Story (Estd. 1948)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('craftsmanship')}
                  className="hover:text-[#E8CF8E] transition-colors"
                >
                  22K Craftsmanship
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('signature')}
                  className="hover:text-[#E8CF8E] transition-colors"
                >
                  Signature Pieces
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="hover:text-[#E8CF8E] transition-colors"
                >
                  Plan Your Visit
                </button>
              </li>
            </ul>
          </div>

          <div data-aos="fade-up" data-aos-delay="220" className="md:col-span-4">
            <h3 className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#C59B43] mb-4">
              Visit Naupada, Thane (W)
            </h3>
            <div className="space-y-2 text-sm text-[#EAE0D0]/80 font-light">
              <p>{BRAND_CONTACT.flagshipAddress}</p>
              <p>{BRAND_CONTACT.hours}</p>
              <p className="text-[#E8CF8E]">{BRAND_CONTACT.phoneDisplay}</p>
              <p className="text-xs text-[#EAE0D0]/60">
                Instagram: {BRAND_CONTACT.instagramHandle}
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#C59B43]/50 bg-[#7A0D14]/70 hover:bg-[#9E0000] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#F6F1E7] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#E8CF8E]" />
              <span>WhatsApp the Store</span>
            </a>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="240" className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono tracking-[0.16em] uppercase text-[#EAE0D0]/50">
          <span>
            © {new Date().getFullYear()} Fulchand Gulabchand Jewellers · Certified
            Hallmarked Pure Gold
          </span>
          <span>Gokhale Road, Naupada, Thane (W)</span>
        </div>
      </div>
    </footer>
  );
}
