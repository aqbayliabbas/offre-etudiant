'use client';

import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from '@/components/navbar';
import HeroSection from '@/components/hero-section';
import StepsSection from '@/components/steps-section';
import FactsStrip from '@/components/facts-strip';
import AccentFlowSection from '@/components/accent-flow-section';
import OffersSection from '@/components/offers-section';
import BentoSection from '@/components/bento-section';
import TeamSection from '@/components/team-section';
import PricingSection, { SelectedOffer } from '@/components/pricing-section';
import FaqSection from '@/components/faq-section';
import CtaBanner from '@/components/cta-banner';
import FormSection from '@/components/form-section';
import Footer from '@/components/footer';

export default function Home() {
  const [preselectedOffer, setPreselectedOffer] = useState<SelectedOffer | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectOffer = (offer: SelectedOffer) => {
    setPreselectedOffer(offer);
    scrollToSection('demande');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAFAF8] text-[#111113] overflow-x-hidden">
        {/* Subtle 2.5% grain texture */}
        <div
          aria-hidden="true"
          className="editorial-grain pointer-events-none fixed inset-0 z-50"
        />

        <Navbar onCTAClick={() => scrollToSection('demande')} />

        <main>
          <HeroSection
            onCTAClick={() => scrollToSection('demande')}
            onExploreClick={() => scrollToSection('offres')}
          />
          <StepsSection />
          <FactsStrip />
          <AccentFlowSection onCTAClick={() => scrollToSection('demande')} />
          <OffersSection />
          <BentoSection />
          <TeamSection />
          <PricingSection onSelectOffer={handleSelectOffer} />
          <FaqSection />
          <CtaBanner onCTAClick={() => scrollToSection('demande')} />
          <FormSection preselectedOffer={preselectedOffer} />
        </main>

        <Footer onCTAClick={() => scrollToSection('demande')} />
      </div>
    </MotionConfig>
  );
}
