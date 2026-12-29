'use client';

import { ArrowRight } from '@phosphor-icons/react';
import BrandLogo from '@/components/brand-logo';

interface FooterProps {
  onCTAClick?: () => void;
}

export default function Footer({ onCTAClick }: FooterProps) {
  const scrollToForm = () => {
    if (onCTAClick) {
      onCTAClick();
      return;
    }
    const el = document.getElementById('demande');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden burgundy-accent-surface border-t border-[#7A1C33]/40 text-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo tone="dark" showTagline />
            <p className="text-[14px] leading-[1.6] text-white/75 max-w-[40ch]">
              Accompagnement technique et rédactionnel pour étudiants en Licence et Master. Une approche structurée par jalons, limitée à 15 projets par service.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={scrollToForm}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#111113] hover:bg-[#FAFAF8] text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <span>Soumettre mon sujet</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-[#7A1C33] transition-transform duration-200 group-hover:translate-x-0.5"
                  weight="bold"
                />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[12px] font-mono uppercase tracking-[0.08em] text-[#FDA4AF]">
              Parcours
            </p>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li><a href="#methode" className="hover:text-white transition-colors">Méthode</a></li>
              <li><a href="#pipeline" className="hover:text-white transition-colors">Pipeline</a></li>
              <li><a href="#offres" className="hover:text-white transition-colors">Offres</a></li>
              <li><a href="#tarifs" className="hover:text-white transition-colors">Tarifs</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[12px] font-mono uppercase tracking-[0.08em] text-[#FDA4AF]">
              Services
            </p>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li>Développement Web &amp; Mobile</li>
              <li>Rédaction académique PFE</li>
              <li>Pack complet App + Mémoire</li>
              <li>Préparation à la soutenance</li>
            </ul>
          </div>

          {/* Engagements */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[12px] font-mono uppercase tracking-[0.08em] text-[#FDA4AF]">
              Engagements
            </p>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li>15 dossiers max / pôle</li>
              <li>Réponse sous 48 h</li>
              <li>Licence &amp; Master</li>
              <li>Confidentialité stricte</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/60">
          <p>© 2026 MinderUBI. Tous droits réservés.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FB7185] animate-pulse" />
            <span>Candidatures ouvertes · Réponse sous 48 h</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
