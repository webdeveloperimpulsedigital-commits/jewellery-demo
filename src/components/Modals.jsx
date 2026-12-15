import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, ShieldCheck, Calendar, CheckCircle2 } from 'lucide-react';
import { BRAND_CONTACT, STORE_INFO } from '../data/jewelleryData';

export function PieceDossierModal({ piece, onClose, onBookViewing }) {
  const [zoomPos, setZoomPos] = useState({ active: false, x: 50, y: 50 });

  if (!piece) return null;

  const whatsappUrl = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello Fulchand Gulabchand Jewellers, I would like to inquire about "${piece.name}" (${piece.code}, ${piece.purity}, approx. ${piece.weightGrams}g).`
  )}`;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({
      active: true,
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[120] bg-[#110C0A]/82 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl rounded-[2rem] bg-[#FBF8F2] text-[#1E1613] border border-[#C59B43]/55 shadow-[0_32px_90px_rgba(0,0,0,0.65)] overflow-hidden my-auto"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close piece details"
            className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#140E0C]/85 text-[#F6F1E7] hover:bg-[#7A0D14] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Image with Hover Zoom */}
            <div
              onMouseMove={handleMove}
              onMouseLeave={() => setZoomPos((p) => ({ ...p, active: false }))}
              className="md:col-span-5 relative aspect-[3/4] md:aspect-auto md:min-h-[480px] bg-[#140E0C] overflow-hidden cursor-zoom-in"
            >
              <img
                src={piece.image}
                alt={piece.name}
                style={{
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  transform: zoomPos.active ? 'scale(1.65)' : 'scale(1)'
                }}
                className="h-full w-full object-cover transition-transform duration-300 ease-out"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-[#110C0A]/80 border border-[#C59B43]/50 px-3 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-[#E8CF8E]">
                {piece.code} · Hover to zoom
              </span>
            </div>

            {/* Right Craft & Hallmark Dossier */}
            <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#7A0D14]">
                  {piece.collection}
                </div>
                <h3 className="mt-1 font-serif text-3xl sm:text-4xl text-[#1E1613]">
                  {piece.name}
                </h3>
                <p className="mt-1 font-serif italic text-lg text-[#9B7424]">
                  {piece.subtitle}
                </p>
                <p className="mt-4 text-sm text-[#1E1613]/78 leading-relaxed">
                  {piece.description}
                </p>

                <div className="mt-6 rounded-2xl bg-[#F6F1E7] border border-[#C59B43]/30 p-4 sm:p-5 space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-[#7A0D14] pb-2 border-b border-[#C59B43]/25">
                    <ShieldCheck className="w-4 h-4 text-[#C59B43]" />
                    <span>Workshop Specifications &amp; Hallmark</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#1E1613]/65">Purity &amp; Seal</span>
                    <span className="font-medium">{piece.purity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#1E1613]/65">Approx. Weight</span>
                    <span className="font-medium">{piece.weightGrams} g</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#1E1613]/65">Stone Setting</span>
                    <span className="font-medium text-right max-w-[60%]">{piece.stones}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#1E1613]/65">Customisation</span>
                    <span className="font-medium text-[#7A0D14]">{piece.craftTime}</span>
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-[#C59B43]/30 text-xs text-[#1E1613]/70">
                    <span>Available at</span>
                    <span>{STORE_INFO.street}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7A0D14] to-[#9E0000] border border-[#C59B43]/60 py-3 px-5 text-xs font-medium tracking-[0.18em] uppercase text-[#F6F1E7] hover:brightness-110 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#E8CF8E]" />
                  <span>WhatsApp Store</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookViewing();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#1E1613]/25 hover:border-[#7A0D14] py-3 px-5 text-xs font-medium tracking-[0.18em] uppercase text-[#1E1613] hover:text-[#7A0D14] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Plan Visit</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function BookingModal({ isOpen, onClose, prefilledTopic }) {
  const [visitType, setVisitType] = useState('Try Pieces in Store');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[130] bg-[#110C0A]/82 backdrop-blur-lg flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-[2rem] bg-[#FBF8F2] text-[#1E1613] border border-[#C59B43]/55 p-7 sm:p-9 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#C59B43]/40 text-[#1E1613] hover:bg-[#7A0D14] hover:text-[#F6F1E7] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#7A0D14] mx-auto mb-4" />
            <h3 className="font-serif text-3xl text-[#1E1613]">We Look Forward to Welcoming You</h3>
            <p className="mt-3 text-sm text-[#1E1613]/75 leading-relaxed">
              Thank you, {name}. Our team at <strong>{STORE_INFO.street}</strong> will
              reach out on {phone} to confirm your {visitType.toLowerCase()}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-7 rounded-full bg-[#1E1613] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#F6F1E7]"
            >
              Return to Gallery
            </button>
          </div>
        ) : (
          <>
            <div className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#7A0D14]">
              GOKHALE ROAD · NAUPADA, THANE (W)
            </div>
            <h3 className="mt-1 font-serif text-3xl text-[#1E1613]">
              Plan Your Visit
            </h3>
            <p className="mt-1 text-xs text-[#1E1613]/65">
              {STORE_INFO.hours} · Closed Mondays
            </p>
            {prefilledTopic && (
              <p className="mt-2 font-mono text-xs text-[#9B7424]">
                Topic: {prefilledTopic}
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                {['Try Pieces in Store', 'Custom Sketch / Resize'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setVisitType(opt)}
                    className={`rounded-xl py-2.5 px-3 text-xs font-medium border transition-colors ${
                      visitType === opt
                        ? 'bg-[#7A0D14] text-[#F6F1E7] border-[#C59B43]'
                        : 'bg-[#F6F1E7] text-[#1E1613]/75 border-[#C59B43]/30'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#1E1613]/65 mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-xl bg-[#F6F1E7] border border-[#C59B43]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#7A0D14]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-[0.2em] uppercase text-[#1E1613]/65 mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 70XXX XXXXX"
                  className="w-full rounded-xl bg-[#F6F1E7] border border-[#C59B43]/35 px-4 py-3 text-sm focus:outline-none focus:border-[#7A0D14]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#7A0D14] to-[#9E0000] border border-[#C59B43]/60 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#F6F1E7] shadow-lg hover:brightness-110 transition-all"
              >
                Confirm Visit Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
