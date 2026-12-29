'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check, X } from '@phosphor-icons/react';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  TwoToneHeading,
} from '@/components/editorial-reveal';

export type SelectedOffer = 'writing' | 'web' | 'combined';

interface PricingSectionProps {
  onSelectOffer: (offer: SelectedOffer) => void;
}

const plans: {
  id: SelectedOffer;
  name: string;
  price: string;
  subtitle: string;
  highlighted?: boolean;
  included: string[];
  notIncluded: string[];
  cta: string;
}[] = [
  {
    id: 'writing',
    name: 'Rédaction académique',
    price: '5 000 – 10 000 DA',
    subtitle: 'Pour les étudiants ayant déjà le sujet ou l’application et souhaitant un mémoire rigoureux.',
    included: [
      'Problématique et plan détaillé',
      'Rédaction structurée des chapitres',
      'Mise en forme & bibliographie',
      'Corrections suite aux retours encadreur',
    ],
    notIncluded: [
      'Développement d’application logicielle',
      'Impression et reliure papier',
    ],
    cta: 'Structurer mon mémoire',
  },
  {
    id: 'combined',
    name: 'Projet Complet (App + Mémoire)',
    price: 'Combinaison sur devis',
    subtitle: 'L’application et le mémoire avancent ensemble pour une cohérence totale devant le jury.',
    highlighted: true,
    included: [
      'Application Web ou Mobile complète',
      'Mémoire PFE aligné sur l’architecture',
      'Jalons de suivi + retours encadreur',
      'Slides et session d’explication soutenance',
    ],
    notIncluded: [
      'Frais d’hébergement ou domaine tiers',
      'Impression et reliure papier',
    ],
    cta: 'Lancer le pack complet',
  },
  {
    id: 'web',
    name: 'Développement Web & Mobile',
    price: '25 000 – 50 000 DA',
    subtitle: 'Pour les étudiants qui rédigent leur mémoire et ont besoin d’une réalisation technique fiable.',
    included: [
      'Schémas UML & base de données',
      'Frontend responsive / app mobile & API',
      'Code commenté et guide d’installation',
      'Session d’explication avant soutenance',
    ],
    notIncluded: [
      'Rédaction complète du mémoire',
      'Coûts d’API ou serveurs externes payants',
    ],
    cta: 'Lancer mon application',
  },
];

export default function PricingSection({ onSelectOffer }: PricingSectionProps) {
  return (
    <section id="tarifs" className="py-[72px] md:py-[120px] border-t border-[#111113]/[0.12]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <EditorialReveal className="max-w-[65ch] mb-12 md:mb-16">
          <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#7A1C33] mb-3">
            Tarification claire
          </p>
          <TwoToneHeading
            as="h2"
            strong="Des fourchettes transparentes,"
            muted="sans frais cachés."
          />
          <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#525258] mt-5 max-w-[58ch]">
            Le montant exact est fixé sous 48 h après lecture de votre sujet. Ce qui est inclus — et ce qui ne l’est pas — est indiqué explicitement.
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, index) => {
            const isDark = Boolean(plan.highlighted);
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: EDITORIAL_EASE }}
                viewport={{ once: true, amount: 0.15 }}
                className={`rounded-[20px] p-6 md:p-8 flex flex-col justify-between transition-shadow duration-200 ${
                  isDark
                    ? 'burgundy-accent-surface border border-[#FB7185]/35 shadow-[0_24px_60px_-18px_rgba(122,28,51,0.45)]'
                    : 'bg-white border border-[#111113]/[0.12] shadow-[0_12px_40px_-12px_rgba(17,17,19,0.08)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3
                      className={`font-display tracking-[-0.04em] text-[18px] font-semibold ${
                        isDark ? 'text-white' : 'text-[#111113]'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {isDark && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#FB7185]/20 text-[#FDA4AF] border border-[#FB7185]/30 shrink-0">
                        Recommandé
                      </span>
                    )}
                  </div>

                  <p
                    className={`font-display text-[28px] md:text-[30px] leading-[1.15] tracking-[-0.04em] font-semibold ${
                      isDark ? 'text-white' : 'text-[#111113]'
                    }`}
                  >
                    {plan.price}
                  </p>

                  <p
                    className={`text-[14px] leading-[1.55] mt-3 pb-6 border-b ${
                      isDark
                        ? 'text-white/75 border-white/15'
                        : 'text-[#525258] border-[#111113]/[0.12]'
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <div className="py-5 space-y-3">
                    <p
                      className={`text-[12px] font-medium uppercase tracking-[0.05em] ${
                        isDark ? 'text-[#FDA4AF]' : 'text-[#111113]'
                      }`}
                    >
                      Inclus
                    </p>
                    {plan.included.map((item) => (
                      <div
                        key={item}
                        className={`flex items-start gap-2.5 text-[14px] ${
                          isDark ? 'text-white/90' : 'text-[#111113]'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isDark ? 'text-[#FB7185]' : 'text-[#7A1C33]'
                          }`}
                          weight="bold"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div
                    className={`pt-4 pb-6 border-t space-y-2.5 ${
                      isDark ? 'border-white/15' : 'border-[#111113]/[0.12]'
                    }`}
                  >
                    <p
                      className={`text-[12px] font-medium uppercase tracking-[0.05em] ${
                        isDark ? 'text-white/60' : 'text-[#525258]'
                      }`}
                    >
                      Non inclus
                    </p>
                    {plan.notIncluded.map((item) => (
                      <div
                        key={item}
                        className={`flex items-start gap-2.5 text-[14px] ${
                          isDark ? 'text-white/65' : 'text-[#525258]'
                        }`}
                      >
                        <X className="w-4 h-4 shrink-0 mt-0.5 opacity-80" weight="bold" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={() => onSelectOffer(plan.id)}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                  className={`group w-full py-3.5 px-5 rounded-full text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                    isDark
                      ? 'bg-white hover:bg-[#FAFAF8] text-[#111113] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)]'
                      : 'bg-gradient-to-r from-[#7A1C33] to-[#9F1239] hover:from-[#5E1326] hover:to-[#7A1C33] text-white'
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                      isDark ? 'text-[#7A1C33]' : 'text-white'
                    }`}
                    weight="bold"
                  />
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
