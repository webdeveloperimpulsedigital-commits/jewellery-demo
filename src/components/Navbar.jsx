import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'collections', label: 'Collections' },
  { id: 'story', label: 'About Us' },
  { id: 'craftsmanship', label: 'Craftsmanship' },
  { id: 'signature', label: 'Signature' }
];

export default function Navbar({ onScrollToSection, onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3 px-4 sm:px-8' : 'py-5 px-4 sm:px-10'
        }`}
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
          {/* LEFT: Prominent Original Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className={`group flex items-center rounded-full px-4 py-1.5 transition-all duration-300 border ${
              scrolled
                ? 'bg-[#FBF8F2]/95 backdrop-blur-xl border-[#C59B43]/55 shadow-[0_10px_30px_rgba(30,22,19,0.12)]'
                : 'bg-[#FBF8F2]/90 backdrop-blur-md border-[#C59B43]/40 shadow-sm'
            }`}
            aria-label="Fulchand Gulabchand Jewellers — Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/brand/fgj-horiz.png`}
              alt="Fulchand Gulabchand Jewellers"
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* CENTER: Floating Crisp Ivory Pill Navigation (Kolibrie / 21st.dev style) */}
          <nav
            className="hidden lg:flex items-center gap-7 rounded-full bg-[#FBF8F2]/92 backdrop-blur-xl border border-[#C59B43]/38 px-8 py-3 shadow-[0_12px_35px_rgba(30,22,19,0.08)]"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="group relative text-[11.5px] font-medium tracking-[0.2em] uppercase text-[#1E1613]/85 hover:text-[#7A0D14] transition-colors"
              >
                <span>{link.label}</span>
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#7A0D14] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* RIGHT: Burgundy-Dot Contact & Visit Pill + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#FBF8F2]/95 hover:bg-[#1E1613] hover:text-[#F6F1E7] border border-[#C59B43]/45 px-5 py-2.5 text-[11.5px] font-medium tracking-[0.2em] uppercase text-[#1E1613] shadow-[0_10px_30px_rgba(30,22,19,0.08)] transition-all duration-300"
            >
              <span className="h-2 w-2 rounded-full bg-[#9E0000] animate-pulse" />
              <span>Contact</span>
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden xl:inline-flex items-center rounded-full bg-gradient-to-r from-[#7A0D14] to-[#9E0000] border border-[#C59B43]/60 px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#F6F1E7] shadow-md hover:brightness-110 transition-all"
            >
              Book Visit
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full border border-[#C59B43]/55 bg-[#FBF8F2]/95 text-[#1E1613] shadow-sm hover:bg-[#7A0D14] hover:text-[#F6F1E7] transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Luxury Slide-Over Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#110C0A]/96 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-full bg-[#F6F1E7] px-4 py-1.5 border border-[#C59B43]/55">
                <img
                  src={`${import.meta.env.BASE_URL}images/brand/fgj-horiz.png`}
                  alt="Fulchand Gulabchand Jewellers"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-11 h-11 rounded-full border border-[#C59B43]/40 flex items-center justify-center text-[#F6F1E7] hover:bg-[#C59B43]/20"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto" aria-label="Mobile Navigation">
              {[...NAV_LINKS, { id: 'contact', label: 'Contact' }].map((link, idx) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx }}
                  onClick={() => handleNavClick(link.id)}
                  className="flex items-baseline gap-4 text-left group"
                >
                  <span className="font-mono text-xs text-[#C59B43]">0{idx + 1}</span>
                  <span className="font-serif text-4xl sm:text-5xl text-[#F6F1E7] group-hover:text-[#E8CF8E] transition-colors">
                    {link.label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-[#C59B43]/20 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full rounded-full bg-gradient-to-r from-[#7A0D14] to-[#9E0000] border border-[#C59B43]/60 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#F6F1E7]"
              >
                Plan Visit · Naupada, Thane (W)
              </button>
              <p className="text-center font-mono text-[11px] tracking-[0.2em] text-[#C59B43]/80 uppercase">
                Gokhale Road · Tue – Sun · 10:30 AM – 8:30 PM
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
