import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Navigation,
  Instagram
} from 'lucide-react';
import { STORE_INFO, BRAND_CONTACT, TESTIMONIALS } from '../data/jewelleryData';
import { SplitWordReveal, ShimmerAccentWord } from './AnimatedText';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    interest: 'Bridal Trousseau',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappDirectUrl = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello Fulchand Gulabchand Jewellers, I would like to plan a visit to your store on Gokhale Road, Naupada.'
  )}`;

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-16 bg-[#EAE0D0] text-[#1E1613] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Patron Voices Strip */}
        <div className="mb-14 pb-12 border-b border-[#C59B43]/30">
          <div className="text-center mb-8">
            <div data-aos="fade-up" className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#7A0D14] mb-2">
              THANE FAMILIES · SINCE 1948
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-[-0.01em] text-[#1E1613] flex flex-wrap items-baseline justify-center gap-x-3">
              <SplitWordReveal text="Cherished Across" inView />
              <ShimmerAccentWord
                text="Three Generations"
                variant="burgundy"
                inView
                delay={0.18}
                className="text-3xl sm:text-5xl font-normal"
              />
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <blockquote
                key={i}
                data-aos="fade-up"
                data-aos-delay={i * 120}
                className="rounded-3xl bg-[#FBF8F2] border border-[#C59B43]/35 p-7 sm:p-8 flex flex-col justify-between shadow-sm text-center"
              >
                <div>
                  <div className="text-[#C59B43] text-xs tracking-[0.25em] mb-3">
                    ★ ★ ★ ★ ★
                  </div>
                  <p className="font-editorial italic text-lg sm:text-xl leading-relaxed text-[#1E1613]">
                    “{t.quote}”
                  </p>
                </div>
                <footer className="mt-5 pt-4 border-t border-[#C59B43]/20 font-mono text-[10px] tracking-[0.18em] uppercase text-[#7A0D14]">
                  {t.author} · {t.city}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Store Experience Header Bar Above Aligned Columns */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div
              data-aos="fade-right"
              className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.26em] uppercase text-[#7A0D14] mb-3"
            >
              <span className="h-px w-6 bg-[#C59B43]" />
              <span>WALK THROUGH THE STORE</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.01em] leading-tight text-[#1E1613] flex flex-wrap items-baseline gap-x-3">
              <SplitWordReveal text="Gokhale Road," inView />
              <ShimmerAccentWord
                text="Naupada"
                variant="burgundy"
                inView
                delay={0.18}
                className="text-4xl sm:text-5xl lg:text-[3.6rem] font-normal"
              />
            </h2>
          </div>

          <p
            data-aos="fade-left"
            data-aos-delay="140"
            className="text-sm sm:text-base text-[#1E1613]/78 leading-relaxed font-normal max-w-md"
          >
            Walk in any day except Monday, try anything on, inspect the 22K
            hallmark stamp, and let our goldsmiths help you choose or craft a
            custom piece.
          </p>
        </div>

        {/* Aligned Equal-Height Columns: Store Walkthrough Card & Enquiry Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex">
            {/* Flagship Store Card featuring Embedded Store Exterior & Walkthrough Video */}
            <div className="w-full h-full rounded-3xl overflow-hidden bg-[#140E0C] text-[#F6F1E7] border border-[#C59B43]/50 shadow-2xl flex flex-col">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#110C0A] shrink-0">
                <video
                  src="./videos/fulchand-store-thane.mp4"
                  poster="./images/jewellery/store-exterior-thane.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140E0C] via-transparent to-transparent" />
                <span className="absolute top-4 right-4 rounded-full bg-[#7A0D14] px-3 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#E8CF8E] border border-[#C59B43]/50">
                  THANE (W) SHOWROOM
                </span>
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#C59B43]">
                  {STORE_INFO.subtitle}
                </div>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#F6F1E7]">
                  {STORE_INFO.name}
                </h3>

                <div className="mt-5 space-y-3 text-sm text-[#EAE0D0]/88">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C59B43] shrink-0 mt-0.5" />
                    <span>{STORE_INFO.street}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#C59B43] shrink-0 mt-0.5" />
                    <div>
                      <div>{STORE_INFO.hours}</div>
                      <div className="text-xs text-[#E8CF8E]/70 mt-0.5">
                        {STORE_INFO.closedNote}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#C59B43] shrink-0" />
                    <a
                      href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                      className="hover:text-[#E8CF8E] transition-colors"
                    >
                      {STORE_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Instagram className="w-4 h-4 text-[#C59B43] shrink-0" />
                    <a
                      href={BRAND_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E8CF8E] transition-colors"
                    >
                      {BRAND_CONTACT.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C59B43] to-[#E8CF8E] px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#140E0C] hover:brightness-110 transition-all shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Store</span>
                  </a>
                  <a
                    href={BRAND_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C59B43]/45 px-5 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#E8CF8E] hover:bg-[#C59B43]/15 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Bespoke Enquiry Form */}
          <div className="lg:col-span-6 flex">
            <div className="w-full h-full rounded-3xl bg-[#FBF8F2] border border-[#C59B43]/40 p-7 sm:p-10 shadow-[0_24px_60px_rgba(30,22,19,0.08)] flex flex-col justify-between">
              <div data-aos="fade-up" data-aos-delay="80" className="flex items-center justify-between gap-4 pb-6 border-b border-[#C59B43]/25">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#7A0D14]">
                    PLAN YOUR VISIT OR CUSTOM ORDER
                  </div>
                  <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#1E1613]">
                    Message Our Goldsmiths
                  </h3>
                </div>
                <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-full bg-[#F6F1E7] border border-[#C59B43]/50 p-1.5">
                  <img
                    src={`${import.meta.env.BASE_URL}images/brand/fgj-mark.png`}
                    alt="FG Seal"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {submitted ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#7A0D14] mx-auto mb-4" />
                  <h4 className="font-serif text-3xl text-[#1E1613]">
                    Message Received
                  </h4>
                  <p className="mt-3 text-sm text-[#1E1613]/75 max-w-md mx-auto leading-relaxed">
                    Thank you, {formState.name || 'Patron'}. Our Gokhale Road,
                    Naupada team will contact you shortly on {formState.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        phone: '',
                        interest: 'Bridal Trousseau',
                        message: ''
                      });
                    }}
                    className="mt-7 rounded-full border border-[#1E1613]/25 px-6 py-2.5 text-xs uppercase tracking-[0.18em] hover:border-[#7A0D14] hover:text-[#7A0D14]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#1E1613]/65 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        className="w-full rounded-xl bg-[#F6F1E7] border border-[#C59B43]/35 px-4 py-3 text-sm text-[#1E1613] focus:outline-none focus:border-[#7A0D14]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#1E1613]/65 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 70XXX XXXXX"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, phone: e.target.value }))
                        }
                        className="w-full rounded-xl bg-[#F6F1E7] border border-[#C59B43]/35 px-4 py-3 text-sm text-[#1E1613] focus:outline-none focus:border-[#7A0D14]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#1E1613]/65 mb-1.5">
                      Interest / Service
                    </label>
                    <select
                      value={formState.interest}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, interest: e.target.value }))
                      }
                      className="w-full rounded-xl bg-[#F6F1E7] border border-[#C59B43]/35 px-4 py-3 text-sm text-[#1E1613] focus:outline-none focus:border-[#7A0D14]"
                    >
                      <option>Bridal Trousseau</option>
                      <option>Everyday 22K Gold &amp; Bangles</option>
                      <option>Polki Choker &amp; Diamond Jewellery</option>
                      <option>Temple Nakshi Kadas &amp; Heritage</option>
                      <option>Custom Sketch or Piece Resizing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#1E1613]/65 mb-1.5">
                      Notes, Size or Preferred Day (Tue – Sun)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share your ring/bangle size, stone preference, or preferred day to visit..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      className="w-full rounded-xl bg-[#F6F1E7] border border-[#C59B43]/35 px-4 py-3 text-sm text-[#1E1613] focus:outline-none focus:border-[#7A0D14] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#7A0D14] to-[#9E0000] border border-[#C59B43]/60 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#F6F1E7] shadow-lg hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-[#E8CF8E]" />
                    <span>Send Enquiry</span>
                  </button>
                </form>
              )}

              <div className="mt-6 pt-5 border-t border-[#C59B43]/20 flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#7A0D14]/85">
                <span>Direct Goldsmith Reply</span>
                <span>Tue – Sun · 10:30 AM – 8:30 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
