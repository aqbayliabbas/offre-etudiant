'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check } from '@phosphor-icons/react';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  TwoToneHeading,
} from '@/components/editorial-reveal';

type OfferTab = 'web' | 'writing';

const offers: Record<
  OfferTab,
  {
    tabLabel: string;
    title: string;
    price: string;
    summary: string;
    deliverables: string[];
    previewTitle: string;
    previewItems: { name: string; meta: string }[];
  }
> = {
  web: {
    tabLabel: 'Développement Web & Mobile',
    title: 'Application complète, prête pour la démonstration',
    price: '25 000 – 50 000 DA',
    summary:
      'Conception de l’architecture, développement frontend et backend, base de données sécurisée et guide de prise en main pour votre soutenance.',
    deliverables: [
      'Cahier des charges, diagrammes UML et schéma de base de données',
      'Interface web responsive ou application mobile structurée',
      'API backend, authentification et gestion des rôles',
      'Code source commenté et session d’explication avant le jury',
    ],
    previewTitle: 'Livrables techniques',
    previewItems: [
      { name: 'architecture-uml.pdf', meta: 'Cas d’utilisation & classes' },
      { name: 'schema-database.sql', meta: 'Tables & relations' },
      { name: 'app-source/', meta: 'Frontend, API & commentaires' },
      { name: 'guide-soutenance.md', meta: 'Installation & démo' },
    ],
  },
  writing: {
    tabLabel: 'Rédaction académique',
    title: 'Mémoire structuré conforme aux normes universitaires',
    price: '5 000 – 10 000 DA',
    summary:
      'Formulation de la problématique, rédaction des chapitres, mise en page rigoureuse et préparation de votre support de présentation.',
    deliverables: [
      'Plan détaillé, problématique et objectifs de recherche',
      'Rédaction de l’état de l’art, méthodologie et analyse',
      'Mise en forme Word/LaTeX, sommaire automatique et bibliographie',
      'Ajustements suite aux retours encadreur et slides de soutenance',
    ],
    previewTitle: 'Structure du document',
    previewItems: [
      { name: 'Chapitre 1 · Contexte', meta: 'Problématique & état de l’art' },
      { name: 'Chapitre 2 · Conception', meta: 'Méthodologie & modélisation' },
      { name: 'Chapitre 3 · Réalisation', meta: 'Résultats, captures & tests' },
      { name: 'Presentation.pptx', meta: 'Support oral de soutenance' },
    ],
  },
};

export default function OffersSection() {
  const [activeTab, setActiveTab] = useState<OfferTab>('web');
  const prefersReduced = useReducedMotion();
  const current = offers[activeTab];

  return (
    <section id="offres" className="py-[72px] md:py-[120px] border-t border-[#111113]/[0.12]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <EditorialReveal className="max-w-[65ch] mb-10 md:mb-12">
          <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#7A1C33] mb-3">
            Deux formats complémentaires
          </p>
          <TwoToneHeading
            as="h2"
            strong="Choisissez le pôle adapté"
            muted="à votre avancement actuel."
          />
        </EditorialReveal>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Formats d'accompagnement"
          className="flex flex-col sm:inline-flex sm:flex-row w-full sm:w-auto gap-1.5 p-1.5 rounded-[18px] sm:rounded-full bg-white border border-[#111113]/[0.12] mb-8"
        >
          {(['web', 'writing'] as OfferTab[]).map((key) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(key)}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-[14px] sm:rounded-full text-[14px] font-medium transition-all duration-200 cursor-pointer text-center ${
                  isActive
                    ? 'bg-gradient-to-r from-[#7A1C33] to-[#9F1239] text-white shadow-[0_6px_18px_-6px_rgba(122,28,51,0.5)]'
                    : 'text-[#525258] hover:text-[#111113]'
                }`}
              >
                {offers[key].tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Offer Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="editorial-card p-5 sm:p-6 md:p-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
              <div className="md:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-[13px] font-medium bg-[#7A1C33]/[0.08] text-[#7A1C33]">
                    {current.price}
                  </span>
                  <span className="text-[13px] text-[#525258]">15 places maximum</span>
                </div>

                <h3 className="font-display text-[24px] md:text-[32px] leading-[1.2] tracking-[-0.04em] font-semibold text-[#111113]">
                  {current.title}
                </h3>

                <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#525258] max-w-[56ch]">
                  {current.summary}
                </p>

                <ul className="space-y-3 pt-2">
                  {current.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] md:text-[16px] text-[#111113]">
                      <span className="w-5 h-5 rounded-full bg-[#7A1C33]/10 text-[#7A1C33] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" weight="bold" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-5">
                <div className="dot-grid rounded-[16px] border border-[#111113]/[0.12] bg-[#FAFAF8] p-5 space-y-3">
                  <div className="flex items-center justify-between text-[12px] text-[#525258] pb-2 border-b border-[#111113]/[0.12]">
                    <span className="font-medium text-[#111113]">{current.previewTitle}</span>
                    <span>Inclus</span>
                  </div>
                  {current.previewItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-3 rounded-[10px] bg-white px-3.5 py-3 border border-[#111113]/[0.12]"
                    >
                      <span className="text-[13px] font-medium text-[#111113] truncate">
                        {item.name}
                      </span>
                      <span className="text-[12px] text-[#525258] shrink-0">
                        {item.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
