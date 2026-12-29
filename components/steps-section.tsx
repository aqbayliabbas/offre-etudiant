'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from '@phosphor-icons/react';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  EditorialReveal,
} from '@/components/editorial-reveal';

function ScopeMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();

  const rows = [
    { label: 'Thème & problématique validés', tag: 'Licence / Master' },
    { label: 'Schéma UML & base de données', tag: 'Architecture' },
    { label: 'Calendrier de jalons fixé', tag: '48 h max' },
  ];

  return (
    <div
      ref={ref}
      className="dot-grid rounded-[16px] border border-[#111113]/[0.12] bg-[#FAFAF8] p-4 sm:p-5 space-y-2.5"
    >
      <div className="flex items-center justify-between text-[12px] text-[#525258] pb-2 border-b border-[#111113]/[0.12]">
        <span className="font-medium text-[#111113]">Fiche de cadrage</span>
        <span className="font-mono text-[#7A1C33]">Étape 01</span>
      </div>
      {rows.map((row, idx) => (
        <motion.div
          key={row.label}
          initial={prefersReduced ? false : { opacity: 0.45, x: -6 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.4, delay: idx * 0.12, ease: EDITORIAL_EASE }}
          className="flex items-center justify-between gap-3 rounded-[12px] bg-white px-3.5 py-3 border border-[#111113]/[0.12]"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <motion.span
              initial={prefersReduced ? false : { scale: 0.7, opacity: 0.3 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.12 + idx * 0.15, ease: EDITORIAL_EASE }}
              className="w-5 h-5 rounded-full bg-[#7A1C33]/10 text-[#7A1C33] flex items-center justify-center shrink-0"
            >
              <Check className="w-3 h-3" weight="bold" />
            </motion.span>
            <span className="text-[13px] font-medium text-[#111113] truncate">
              {row.label}
            </span>
          </div>
          <span className="text-[11px] text-[#525258] shrink-0">{row.tag}</span>
        </motion.div>
      ))}
    </div>
  );
}

function MilestonesMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();

  const bars = [
    { label: 'Jalon 1 · Conception & maquettes', pct: 100 },
    { label: 'Jalon 2 · Développement / rédaction', pct: 78 },
    { label: 'Jalon 3 · Retours encadreur intégrés', pct: 55 },
  ];

  return (
    <div
      ref={ref}
      className="dot-grid rounded-[16px] border border-[#111113]/[0.12] bg-[#FAFAF8] p-4 sm:p-5 space-y-3"
    >
      <div className="flex items-center justify-between text-[12px] text-[#525258] pb-2 border-b border-[#111113]/[0.12]">
        <span className="font-medium text-[#111113]">Avancement par jalons</span>
        <span className="font-mono text-[#7A1C33]">Suivi continu</span>
      </div>
      {bars.map((bar, idx) => (
        <div
          key={bar.label}
          className="rounded-[12px] bg-white px-3.5 py-3 border border-[#111113]/[0.12] space-y-2"
        >
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="font-medium text-[#111113] truncate">{bar.label}</span>
            <span className="text-[#525258] tabular-nums shrink-0">{bar.pct}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#111113]/[0.08] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#7A1C33] to-[#BE123C]"
              initial={prefersReduced ? { width: `${bar.pct}%` } : { width: '0%' }}
              animate={inView ? { width: `${bar.pct}%` } : {}}
              transition={{ duration: 0.7, delay: idx * 0.14, ease: EDITORIAL_EASE }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function DefenseMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();

  return (
    <div
      ref={ref}
      className="dot-grid rounded-[16px] border border-[#111113]/[0.12] bg-[#FAFAF8] p-4 sm:p-5 space-y-3"
    >
      <div className="flex items-center justify-between text-[12px] text-[#525258] pb-2 border-b border-[#111113]/[0.12]">
        <span className="font-medium text-[#111113]">Dossier de livraison</span>
        <span className="font-display tracking-[-0.04em] text-[#7A1C33] font-semibold">
          <AnimatedCounter to={100} suffix="% prêt" />
        </span>
      </div>
      <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5">
        {[
          { title: 'Code commenté', sub: 'Dépôt & guide d’install' },
          { title: 'Mémoire structuré', sub: 'Normes & bibliographie' },
          { title: 'Slides soutenance', sub: 'Plan de présentation' },
          { title: 'Session explication', sub: 'Questions du jury' },
        ].map((item, idx) => (
          <motion.div
            key={item.title}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.35, delay: idx * 0.08, ease: EDITORIAL_EASE }}
            className="rounded-[12px] bg-white p-3.5 border border-[#111113]/[0.12]"
          >
            <p className="text-[13px] font-medium text-[#111113]">{item.title}</p>
            <p className="text-[11px] text-[#525258] mt-0.5">{item.sub}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const steps = [
  {
    number: '01',
    shortLabel: 'Cadrage',
    route: 'etape-01/cadrage',
    title: 'Définir un cadre clair dès les 48 premières heures',
    body: 'Après votre demande, nous étudions votre sujet, validons la faisabilité technique ou académique et fixons un périmètre précis avant de commencer.',
    mockup: ScopeMockup,
  },
  {
    number: '02',
    shortLabel: 'Jalons',
    route: 'etape-02/jalons',
    title: 'Construire par étapes validées avec votre encadreur',
    body: 'Au lieu de découvrir le résultat la veille du dépôt, vous recevez des livrables intermédiaires réguliers pour intégrer chaque remarque.',
    mockup: MilestonesMockup,
  },
  {
    number: '03',
    shortLabel: 'Jury',
    route: 'etape-03/soutenance',
    title: 'Livrer et préparer votre passage devant le jury',
    body: 'Code commenté, mémoire mis en page et session dédiée pour comprendre chaque choix d’architecture ou de méthodologie avant la soutenance.',
    mockup: DefenseMockup,
  },
];

export default function StepsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeStep = steps[activeIndex];
  const ActiveMockup = activeStep.mockup;

  return (
    <section
      id="methode"
      className="py-[72px] md:py-[120px] border-t border-[#111113]/[0.12]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Top Problem Statement */}
        <EditorialReveal className="max-w-[860px] mx-auto text-center mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#7A1C33]/[0.08] border border-[#7A1C33]/20 text-[12px] font-medium uppercase tracking-[0.08em] text-[#7A1C33] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7A1C33]" />
            <span>Le constat</span>
          </div>

          <h2 className="font-display text-[30px] min-[390px]:text-[34px] md:text-[48px] leading-[1.15] tracking-[-0.03em] font-semibold text-balance">
            <span className="block text-[#111113]">
              Un PFE échoue rarement sur l’idée,
            </span>
            <span className="block text-[#525258] mt-1.5">
              mais sur le manque de méthode.
            </span>
          </h2>

          <p className="text-[16px] md:text-[18px] leading-[1.65] text-[#525258] mt-6 max-w-[58ch] mx-auto">
            Consignes floues, retards accumulés avant la soutenance, code non documenté ou mémoire refusé pour mise en forme : notre méthode découpe votre projet en trois étapes lisibles.
          </p>
        </EditorialReveal>

        {/* DESKTOP (lg+): Interactive 12-Col Split Showcase */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Clickable 3-Step Selector Rail */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left rounded-[20px] p-6 transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-white border-[#7A1C33]/35 shadow-[0_16px_40px_-14px_rgba(122,28,51,0.18)]'
                      : 'bg-transparent border-[#111113]/[0.10] hover:bg-white/70 hover:border-[#111113]/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[12px] font-medium ${
                        isActive
                          ? 'bg-[#7A1C33] text-white'
                          : 'bg-[#7A1C33]/[0.08] text-[#7A1C33]'
                      }`}
                    >
                      Étape {step.number}
                    </span>
                    <span className="text-[12px] font-mono text-[#525258]">
                      {step.shortLabel}
                    </span>
                  </div>
                  <h3 className="font-display tracking-[-0.04em] text-[20px] leading-[1.25] font-semibold text-[#111113]">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#525258] mt-2">
                    {step.body}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Live Workspace Stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="editorial-card overflow-hidden">
              {/* Top SaaS Window Chrome */}
              <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#FAFAF8] border-b border-[#111113]/[0.12]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7A1C33]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#111113]/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#111113]/15" />
                  <span className="ml-2 text-[12px] font-mono text-[#525258]">
                    minderubi.app/{activeStep.route}
                  </span>
                </div>
                <span className="text-[12px] font-mono text-[#7A1C33] font-medium">
                  0{activeIndex + 1} / 0{steps.length}
                </span>
              </div>

              {/* Animated Mockup Canvas */}
              <div className="p-6 md:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.number}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <span className="text-[12px] font-mono uppercase tracking-wider text-[#7A1C33]">
                        Étape {activeStep.number} · {activeStep.shortLabel}
                      </span>
                      <h3 className="font-display tracking-[-0.04em] text-[24px] leading-[1.2] font-semibold text-[#111113]">
                        {activeStep.title}
                      </h3>
                    </div>

                    <ActiveMockup />
                  </motion.div>
                </AnimatePresence>

                {/* Stage Footer Navigation */}
                <div className="mt-6 pt-5 border-t border-[#111113]/[0.12] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {steps.map((step, idx) => (
                      <button
                        key={step.number}
                        type="button"
                        aria-label={`Afficher l'étape ${step.number}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                          idx === activeIndex
                            ? 'w-7 bg-[#7A1C33]'
                            : 'w-2 bg-[#111113]/15 hover:bg-[#111113]/30'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev - 1 + steps.length) % steps.length)
                      }
                      aria-label="Étape précédente"
                      className="w-9 h-9 rounded-full border border-[#111113]/[0.12] hover:border-[#7A1C33]/40 flex items-center justify-center text-[#111113] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" weight="bold" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % steps.length)
                      }
                      aria-label="Étape suivante"
                      className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full bg-[#7A1C33] hover:bg-[#5E1326] text-white text-[13px] font-medium transition-colors cursor-pointer"
                    >
                      <span>Suivant</span>
                      <ArrowRight className="w-3.5 h-3.5" weight="bold" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE & TABLET (< lg): Vertical Timeline with Inline Mockups */}
        <div className="lg:hidden relative pl-6 sm:pl-8 space-y-8 before:content-[''] before:absolute before:left-[9px] sm:before:left-[11px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#7A1C33] before:via-[#7A1C33]/40 before:to-[#7A1C33]/10">
          {steps.map((step, index) => {
            const Mockup = step.mockup;
            return (
              <motion.div
                key={step.number}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EDITORIAL_EASE }}
                viewport={{ once: true, amount: 0.15 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-6 sm:-left-8 top-6 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#7A1C33] text-white text-[10px] font-mono font-semibold flex items-center justify-center ring-4 ring-[#FAFAF8]"
                >
                  {index + 1}
                </span>

                <div className="editorial-card p-5 sm:p-6 space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[12px] font-medium bg-[#7A1C33]/[0.08] text-[#7A1C33]">
                        Étape {step.number}
                      </span>
                      <span className="text-[12px] font-mono text-[#525258]">
                        {step.shortLabel}
                      </span>
                    </div>
                    <h3 className="font-display tracking-[-0.04em] text-[20px] sm:text-[22px] leading-[1.25] font-semibold text-[#111113]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#525258]">
                      {step.body}
                    </p>
                  </div>

                  <Mockup />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
