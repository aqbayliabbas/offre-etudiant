'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import { CircuitBackground } from '@/components/circuit-flow';
import { EDITORIAL_EASE, EditorialReveal } from '@/components/editorial-reveal';

interface CtaBannerProps {
  onCTAClick: () => void;
}

export default function CtaBanner({ onCTAClick }: CtaBannerProps) {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <EditorialReveal>
          <div className="relative overflow-hidden rounded-[24px] burgundy-accent-surface border border-[#7A1C33]/50 p-6 sm:p-8 md:p-14 shadow-[0_24px_60px_-20px_rgba(122,28,51,0.45)]">
            <CircuitBackground tone="dark" className="absolute inset-0 w-full h-full opacity-75" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-[58ch] space-y-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[12px] font-mono text-[#FDA4AF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FB7185] animate-pulse" />
                  Capacité limitée : 15 dossiers max / service
                </span>
                <h2 className="font-display text-[28px] md:text-[40px] leading-[1.15] tracking-[-0.04em] font-semibold text-white">
                  Sécurisez votre créneau avant la saturation du semestre.
                </h2>
                <p className="text-[15px] md:text-[17px] leading-[1.6] text-white/75">
                  Soumettez votre sujet en 2 minutes. Vous recevez une réponse technique et un devis fixe sous 48 h, sans engagement.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                <motion.button
                  type="button"
                  onClick={onCTAClick}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-[#111113] hover:bg-[#FAFAF8] text-[15px] font-semibold shadow-[0_12px_30px_-8px_rgba(0,0,0,0.4)] transition-colors duration-200 cursor-pointer"
                >
                  <span>Réserver mon créneau</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#7A1C33] transition-transform duration-200 group-hover:translate-x-1"
                    weight="bold"
                  />
                </motion.button>
                <span className="text-[12px] text-white/65 text-center lg:text-right">
                  Licence &amp; Master · Réponse garantie en 48 h
                </span>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
