import React, { useEffect, useState, useCallback } from 'react';
import AOS from 'aos';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ScrollProgressOrb from './components/ScrollProgressOrb';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CollectionsSection from './components/CollectionsSection';
import HallmarkGuaranteeSection from './components/HallmarkGuaranteeSection';
import BrandStorySection from './components/BrandStorySection';
import CraftsmanshipSection from './components/CraftsmanshipSection';
import SignaturePiecesSection from './components/SignaturePiecesSection';
import BridalBespokeSection from './components/BridalBespokeSection';
import ContactSection from './components/ContactSection';
import FooterSection from './components/FooterSection';
import { FGRibbonDivider } from './components/FGSectionArchitecture';
import { PieceDossierModal, BookingModal } from './components/Modals';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introReady, setIntroReady] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState('');

  useEffect(() => {
    // Initialize AOS cleanly with single-trigger threshold so scrolled text never vanishes
    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      mirror: false,
      offset: 25
    });

    const onLoad = () => AOS.refreshHard();
    window.addEventListener('load', onLoad);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handlePreloaderDone = useCallback(() => {
    setIntroReady(true);
    setTimeout(() => {
      AOS.refreshHard();
    }, 180);
  }, []);

  const handleScrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenBooking = useCallback((topic = '') => {
    setBookingTopic(topic);
    setBookingOpen(true);
  }, []);

  const handleSelectCollectionEnquiry = useCallback(
    (collection) => {
      handleOpenBooking(`${collection.category} (${collection.purity})`);
    },
    [handleOpenBooking]
  );

  return (
    <div className="min-h-screen bg-[#F6F1E7] text-[#1E1613] selection:bg-[#7A0D14] selection:text-[#F6F1E7]">
      <Preloader onComplete={handlePreloaderDone} />
      <CustomCursor />
      <ScrollProgressOrb />

      <Navbar
        onScrollToSection={handleScrollToSection}
        onOpenBooking={() => handleOpenBooking('Visit Gokhale Road, Naupada Store')}
      />

      <main>
        <HeroSection
          onScrollToSection={handleScrollToSection}
          introReady={introReady}
        />

        <FGRibbonDivider
          topColor="#F6F1E7"
          bottomColor="#F6F1E7"
          variant="crest-arch"
          showKeystone
        />

        <CollectionsSection
          onSelectCollectionEnquiry={handleSelectCollectionEnquiry}
          onScrollToSection={handleScrollToSection}
        />

        <FGRibbonDivider
          topColor="#F6F1E7"
          bottomColor="#1A0608"
          variant="ribbon-sweep"
          showKeystone
        />

        <HallmarkGuaranteeSection
          onOpenBooking={() => handleOpenBooking('Karatmeter Purity Verification Visit')}
        />

        <FGRibbonDivider
          topColor="#1A0608"
          bottomColor="#EAE0D0"
          variant="crest-arch"
          showKeystone
        />

        <BrandStorySection
          onOpenBooking={() => handleOpenBooking('Visit Naupada, Thane Showroom')}
        />

        <FGRibbonDivider
          topColor="#EAE0D0"
          bottomColor="#140E0C"
          variant="crescent-dome"
          showKeystone
        />

        <CraftsmanshipSection />

        <FGRibbonDivider
          topColor="#140E0C"
          bottomColor="#F6F1E7"
          variant="infinity-wave"
          showKeystone
        />

        <SignaturePiecesSection
          onInspectPiece={(piece) => setSelectedPiece(piece)}
          onOpenBooking={() => handleOpenBooking('Custom Sketch or Heirloom Order')}
        />

        <FGRibbonDivider
          topColor="#F6F1E7"
          bottomColor="#160709"
          variant="crest-arch"
          showKeystone
        />

        <BridalBespokeSection
          onOpenBooking={() => handleOpenBooking('Private Bridal Lounge Consultation')}
        />

        <FGRibbonDivider
          topColor="#160709"
          bottomColor="#EAE0D0"
          variant="ribbon-sweep"
          showKeystone
        />

        <ContactSection />

        <FGRibbonDivider
          topColor="#EAE0D0"
          bottomColor="#110C0A"
          variant="crescent-dome"
          showKeystone
        />
      </main>

      <FooterSection
        onScrollToSection={handleScrollToSection}
        onOpenBooking={() => handleOpenBooking('Plan Visit to Gokhale Road, Naupada')}
      />

      <PieceDossierModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
        onBookViewing={() =>
          handleOpenBooking(selectedPiece ? `${selectedPiece.name} (${selectedPiece.code})` : '')
        }
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        prefilledTopic={bookingTopic}
      />
    </div>
  );
}
