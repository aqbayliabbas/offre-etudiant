'use client';

import { AnimatedCounter, EditorialReveal } from '@/components/editorial-reveal';

const facts = [
  {
    value: <AnimatedCounter to={15} />,
    label: 'Projets max par service',
    detail: 'Capacité plafonnée pour assurer un suivi direct',
  },
  {
    value: (
      <>
        <AnimatedCounter to={48} /> h
      </>
    ),
    label: 'Délai de réponse',
    detail: 'Étude de faisabilité et devis fixe après candidature',
  },
  {
    value: <AnimatedCounter to={2} />,
    label: 'Pôles spécialisés',
    detail: 'Développement Web/Mobile et Rédaction académique',
  },
  {
    value: 'L3 · M2',
    label: 'Niveaux universitaires',
    detail: 'Adapté aux formats Licence et Master',
  },
];

export default function FactsStrip() {
  return (
    <section aria-label="Repères clés" className="py-12 md:py-16 border-t border-[#111113]/[0.12] bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#111113]/[0.12]">
          {facts.map((fact, idx) => (
            <EditorialReveal
              key={fact.label}
              delay={idx * 0.08}
              className="lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <p className="font-display text-[36px] md:text-[42px] leading-none font-semibold tracking-[-0.04em] text-[#7A1C33] tabular-nums">
                {fact.value}
              </p>
              <p className="text-[15px] font-medium text-[#111113] mt-3">
                {fact.label}
              </p>
              <p className="text-[14px] leading-[1.5] text-[#525258] mt-1 max-w-[28ch]">
                {fact.detail}
              </p>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
