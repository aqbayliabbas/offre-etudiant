'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, List, X } from '@phosphor-icons/react';
import BrandLogo from '@/components/brand-logo';
import { EDITORIAL_EASE } from '@/components/editorial-reveal';

interface NavbarProps {
  onCTAClick: () => void;
}

const navLinks = [
  { href: '#methode', label: 'Méthode' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#offres', label: 'Offres' },
  { href: '#tarifs', label: 'Tarifs' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar({ onCTAClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleMobileLink = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={prefersReduced ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
      className="fixed top-3 md:top-4 left-0 right-0 z-40 px-4 md:px-8 pointer-events-none"
    >
      <div className="max-w-[1200px] mx-auto pointer-events-auto">
        <div className="flex items-center justify-between gap-3 px-3.5 md:px-5 h-16 rounded-full bg-white/90 backdrop-blur-xl border border-[#111113]/[0.12] shadow-[0_12px_36px_-12px_rgba(17,17,19,0.14)]">
          <a href="#" className="shrink-0" aria-label="MinderUBI — Accueil">
            <BrandLogo showTagline />
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#525258]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#7A1C33] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              onClick={onCTAClick}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
              className="group hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#7A1C33] to-[#9F1239] hover:from-[#5E1326] hover:to-[#7A1C33] text-white text-[13px] md:text-[14px] font-medium shadow-[0_6px_18px_-6px_rgba(122,28,51,0.55)] transition-all duration-200 cursor-pointer"
            >
              <span>Réserver une place</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                weight="bold"
              />
            </motion.button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-full border border-[#111113]/[0.12] bg-[#FAFAF8] flex items-center justify-center text-[#111113] hover:border-[#7A1C33]/40 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" weight="bold" />
              ) : (
                <List className="w-5 h-5" weight="bold" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="lg:hidden mt-2.5 rounded-[20px] bg-white/95 backdrop-blur-xl border border-[#111113]/[0.12] shadow-[0_20px_48px_-14px_rgba(17,17,19,0.18)] p-4 space-y-2"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => handleMobileLink(link.href)}
                    className="text-left px-3.5 py-2.5 rounded-[12px] text-[14px] font-medium text-[#111113] hover:bg-[#FAFAF8] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
              <div className="pt-2 border-t border-[#111113]/[0.10]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onCTAClick();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#7A1C33] to-[#9F1239] text-white text-[14px] font-medium cursor-pointer"
                >
                  <span>Réserver une place</span>
                  <ArrowRight className="w-4 h-4" weight="bold" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
