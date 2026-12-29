'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from '@phosphor-icons/react';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  TwoToneHeading,
} from '@/components/editorial-reveal';

const faqs = [
  {
    question: 'Comment est fixé le tarif exact dans la fourchette ?',
    answer:
      'Après étude de votre thème sous 48 h, nous fixons un montant définitif selon la complexité réelle : nombre de modules, rôles utilisateurs ou intégrations pour le développement (25 000 – 50 000 DA), et volume, niveau Licence/Master ou échéance pour la rédaction (5 000 – 10 000 DA).',
  },
  {
    question: 'Comment fonctionne le règlement ?',
    answer:
      'Le paiement est réparti par jalons validés ensemble : démarrage, étape intermédiaire et livraison finale. Vous constatez l’avancement concret à chaque palier.',
  },
  {
    question: 'Vais-je comprendre le code ou le mémoire le jour de la soutenance ?',
    answer:
      'Oui. Le code est commenté, accompagné d’un guide d’installation et d’une session d’explication dédiée pour que vous maîtrisiez l’architecture et les choix méthodologiques devant le jury.',
  },
  {
    question: 'Que se passe-t-il si mon encadreur demande des corrections ?',
    answer:
      'Les jalons de suivi servent précisément à intégrer les remarques de votre encadreur au fur et à mesure, sans attendre la dernière semaine.',
  },
  {
    question: 'Pourquoi limiter les places à 15 projets par service ?',
    answer:
      'Accepter plus de dossiers réduirait le temps consacré aux échanges et aux explications. Le plafond de 15 garantit une réponse rapide et un suivi réel.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section id="faq" className="py-[72px] md:py-[120px] border-t border-[#111113]/[0.12]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <EditorialReveal className="md:col-span-5">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#7A1C33] mb-3">
              Questions fréquentes
            </p>
            <TwoToneHeading
              as="h2"
              strong="Les réponses directes"
              muted="avant de candidater."
            />
          </EditorialReveal>

          <div className="md:col-span-7 editorial-card divide-y divide-[#111113]/[0.12] overflow-hidden">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAFAF8]/60 transition-colors duration-200 cursor-pointer"
                  >
                    <span className="text-[16px] md:text-[17px] font-medium text-[#111113]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="shrink-0 text-[#525258]"
                    >
                      <Plus className="w-5 h-5" weight="regular" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-[15px] leading-[1.6] text-[#525258] max-w-[60ch]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
