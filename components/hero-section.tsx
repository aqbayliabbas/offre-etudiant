'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, GitBranch, TerminalWindow } from '@phosphor-icons/react';
import WebGLBackdrop from '@/components/webgl-backdrop';
import { CircuitBackground } from '@/components/circuit-flow';
import { EDITORIAL_EASE } from '@/components/editorial-reveal';

interface HeroSectionProps {
  onCTAClick: () => void;
  onExploreClick: () => void;
}

const KEYWORDS = ['projet web', 'app mobile', 'mémoire PFE', 'soutenance'];

export default function HeroSection({ onCTAClick, onExploreClick }: HeroSectionProps) {
  const [keywordIndex, setKeywordIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setKeywordIndex((prev) => (prev + 1) % KEYWORDS.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [prefersReduced]);

  return (
    <section className="relative overflow-hidden bg-[#2A0914] text-white pt-32 pb-[72px] md:pt-40 md:pb-[104px] border-b border-[#111113]/15">
      {/* Subtle interactive WebGL burgundy shader */}
      <WebGLBackdrop variant="dark" className="opacity-80" />

      {/* Small geometrically exact corner circuits */}
      <CircuitBackground tone="dark" className="absolute inset-0 w-full h-full opacity-75" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Centered Hero Copy */}
        <div className="max-w-[780px] mx-auto text-center space-y-6">
          {/* Clean Status Pill */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#FB7185]" aria-hidden="true" />
            <span className="text-[12px] md:text-[13px] font-medium text-white/95">
              MinderUBI · Licence &amp; Master · 15 dossiers max
            </span>
          </motion.div>

          {/* Clean High-Contrast Poppins H1 */}
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="font-display text-[36px] min-[390px]:text-[44px] md:text-[64px] lg:text-[72px] leading-[1.06] tracking-[-0.04em] font-semibold text-center"
          >
            <span className="block text-white">
              Votre{' '}
              <span className="inline-block relative align-baseline">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={KEYWORDS[keywordIndex]}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="inline-block px-3 py-0.5 rounded-[12px] bg-white text-[#7A1C33] shadow-[0_6px_20px_-6px_rgba(0,0,0,0.35)]"
                  >
                    {KEYWORDS[keywordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            <span className="block text-white/85 mt-2">
              livré prêt pour le jury.
            </span>
          </motion.h1>

          {/* Crisp Subtext */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
            className="text-[16px] md:text-[18px] leading-[1.6] text-white/80 max-w-[54ch] mx-auto"
          >
            De l’architecture logicielle à la rédaction académique, avancez par jalons clairs. Vous recevez un livrable propre, documenté et expliqué pour soutenir avec assurance.
          </motion.p>

          {/* High-Contrast CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EDITORIAL_EASE }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2"
          >
            <motion.button
              type="button"
              onClick={onCTAClick}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#FAFAF8] text-[#111113] text-[15px] font-semibold shadow-[0_14px_32px_-8px_rgba(0,0,0,0.45)] transition-colors duration-200 cursor-pointer"
            >
              <span>Lancer mon PFE sous 48 h</span>
              <ArrowRight
                className="w-4 h-4 text-[#7A1C33] transition-transform duration-200 group-hover:translate-x-1"
                weight="bold"
              />
            </motion.button>

            <motion.button
              type="button"
              onClick={onExploreClick}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
              className="px-7 py-3.5 rounded-full bg-transparent hover:bg-white/10 border border-white/30 text-white text-[15px] font-medium transition-colors duration-200 cursor-pointer text-center"
            >
              Explorer les offres
            </motion.button>
          </motion.div>

          {/* Clean Proof Line */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EDITORIAL_EASE }}
            className="text-[13px] md:text-[14px] text-white/65"
          >
            Étude gratuite · Devis fixe en 48 h · Paiement par jalons validés
          </motion.p>
        </div>

        {/* Crisp Light Surface SaaS Card — stark contrast on the dark burgundy backdrop */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
          className="mt-12 md:mt-14 max-w-[900px] mx-auto"
        >
          <div className="rounded-[20px] bg-white text-[#111113] border border-[#111113]/10 shadow-[0_32px_72px_-18px_rgba(0,0,0,0.55)] overflow-hidden">
            {/* Window Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-[#FAFAF8] border-b border-[#111113]/10">
              <div className="flex items-center gap-2 text-[12px] font-mono text-[#111113]">
                <TerminalWindow className="w-4 h-4 text-[#7A1C33]" weight="duotone" />
                <span className="font-medium">minderubi-pipeline.status</span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#7A1C33]/10 text-[#7A1C33] border border-[#7A1C33]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7A1C33]" />
                En ligne
              </span>
            </div>

            {/* 3 Clean Progress Cards */}
            <div className="p-4 sm:p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {[
                  { step: '01 · Cadrage UML', status: 'Validé', width: '100%' },
                  { step: '02 · Build & Chapitres', status: 'Jalons', width: '84%' },
                  { step: '03 · Démo & Jury', status: 'Expliqué', width: '100%' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.step}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ duration: 0.35, delay: 0.35 + idx * 0.1, ease: EDITORIAL_EASE }}
                    className="rounded-[14px] bg-[#FAFAF8] border border-[#111113]/10 hover:border-[#7A1C33]/35 p-4 space-y-3 text-left transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between gap-2 text-[13px]">
                      <span className="font-medium text-[#111113] flex items-center gap-1.5 min-w-0 truncate">
                        <Check className="w-3.5 h-3.5 text-[#7A1C33] shrink-0" weight="bold" />
                        <span className="truncate">{item.step}</span>
                      </span>
                      <span className="text-[11px] font-mono text-[#7A1C33] font-medium shrink-0">
                        {item.status}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#111113]/10 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-[#7A1C33]"
                        initial={prefersReduced ? { width: item.width } : { width: '0%' }}
                        animate={{ width: item.width }}
                        transition={{
                          duration: 0.85,
                          delay: 0.45 + idx * 0.12,
                          ease: EDITORIAL_EASE,
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Clean Card Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#111113]/10 text-[12px] text-[#525258]">
                <span className="flex items-center gap-1.5 font-mono">
                  <GitBranch className="w-3.5 h-3.5 text-[#7A1C33] shrink-0" />
                  2 pôles spécialisés · 15 places max par service
                </span>
                <span className="text-[#7A1C33] font-semibold">Réponse garantie &lt; 48 h</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
