'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Check } from '@phosphor-icons/react';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  EditorialReveal,
  TwoToneHeading,
} from '@/components/editorial-reveal';

export default function BentoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();

  return (
    <section className="py-[72px] md:py-[120px] border-t border-[#111113]/[0.12]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <EditorialReveal className="max-w-[65ch] mb-12 md:mb-16">
          <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#7A1C33] mb-3">
            Ce que vous recevez concrètement
          </p>
          <TwoToneHeading
            as="h2"
            strong="Des livrables vérifiables"
            muted="à chaque étape du projet."
          />
        </EditorialReveal>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Panel 1: Suivi par jalons */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            viewport={{ once: true, amount: 0.15 }}
            className="editorial-card p-6 md:p-8 md:col-span-7 flex flex-col justify-between gap-6"
          >
            <div>
              <h3 className="font-display tracking-[-0.04em] text-[20px] font-semibold text-[#111113]">
                Progression visible par jalons
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#525258] mt-2 max-w-[46ch]">
                Chaque module ou chapitre est validé progressivement avant de passer à la suite.
              </p>
            </div>
            <div className="dot-grid rounded-[14px] border border-[#111113]/[0.12] bg-[#FAFAF8] p-4 space-y-3">
              {[
                { name: 'Architecture & schéma BDD', pct: 100 },
                { name: 'Développement des modules clés', pct: 82 },
                { name: 'Rédaction & mise en page', pct: 65 },
              ].map((bar, idx) => (
                <div key={bar.name} className="space-y-1.5">
                  <div className="flex justify-between text-[12px]">
                    <span className="font-medium text-[#111113]">{bar.name}</span>
                    <span className="text-[#525258] tabular-nums">{bar.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#111113]/[0.07] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#7A1C33] to-[#BE123C]"
                      initial={prefersReduced ? { width: `${bar.pct}%` } : { width: '0%' }}
                      animate={inView ? { width: `${bar.pct}%` } : {}}
                      transition={{ duration: 0.7, delay: idx * 0.12, ease: EDITORIAL_EASE }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Panel 2: Code & architecture */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
            viewport={{ once: true, amount: 0.15 }}
            className="editorial-card p-5 sm:p-6 md:p-8 md:col-span-5 flex flex-col justify-between gap-6"
          >
            <div>
              <h3 className="font-display tracking-[-0.04em] text-[20px] font-semibold text-[#111113]">
                Code propre et documenté
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#525258] mt-2">
                Structure claire, variables lisibles et guide d’installation complet.
              </p>
            </div>
            <div className="dot-grid rounded-[14px] border border-[#111113]/[0.12] bg-[#FAFAF8] p-4 font-mono text-[12px] text-[#111113] space-y-1.5 overflow-x-auto">
              <div className="text-[#525258]">pfe-projet/</div>
              <div className="pl-3">├── frontend/ <span className="text-[#525258]">interface</span></div>
              <div className="pl-3">├── api/ <span className="text-[#525258]">routes &amp; auth</span></div>
              <div className="pl-3">├── schema.sql <span className="text-[#525258]">modèle BDD</span></div>
              <div className="pl-3 text-[#7A1C33]">└── README.md <span className="text-[#525258]">démarrage</span></div>
            </div>
          </motion.div>

          {/* Panel 3: Normes académiques */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EDITORIAL_EASE }}
            viewport={{ once: true, amount: 0.15 }}
            className="editorial-card p-6 md:p-8 md:col-span-4 flex flex-col justify-between gap-6"
          >
            <div>
              <h3 className="font-display tracking-[-0.04em] text-[20px] font-semibold text-[#111113]">
                Normes universitaires
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#525258] mt-2">
                Mise en forme, citations et structure conformes aux consignes.
              </p>
            </div>
            <div className="dot-grid rounded-[14px] border border-[#111113]/[0.12] bg-[#FAFAF8] p-3.5 space-y-2">
              {['Problématique & plan', 'État de l’art sourcé', 'Sommaire & bibliographie'].map(
                (row, idx) => (
                  <motion.div
                    key={row}
                    initial={prefersReduced ? false : { opacity: 0.4 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.35, delay: 0.2 + idx * 0.12 }}
                    className="flex items-center gap-2.5 rounded-[10px] bg-white px-3 py-2 border border-[#111113]/[0.12]"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#7A1C33]/10 text-[#7A1C33] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" weight="bold" />
                    </span>
                    <span className="text-[13px] text-[#111113]">{row}</span>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>

          {/* Panel 4: Retours encadreur */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
            viewport={{ once: true, amount: 0.15 }}
            className="editorial-card p-6 md:p-8 md:col-span-4 flex flex-col justify-between gap-6"
          >
            <div>
              <h3 className="font-display tracking-[-0.04em] text-[20px] font-semibold text-[#111113]">
                Retours encadreur intégrés
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#525258] mt-2">
                Ajustements rapides après chaque rendez-vous d’encadrement.
              </p>
            </div>
            <div className="dot-grid rounded-[14px] border border-[#111113]/[0.12] bg-[#FAFAF8] p-3.5 space-y-2">
              <div className="rounded-[10px] bg-white p-3 border border-[#111113]/[0.12]">
                <p className="text-[11px] text-[#525258]">Remarque encadreur</p>
                <p className="text-[13px] font-medium text-[#111113] mt-0.5">
                  « Préciser le diagramme de séquence »
                </p>
              </div>
              <div className="rounded-[10px] bg-white p-3 border border-[#7A1C33]/25 flex items-center justify-between">
                <span className="text-[13px] font-medium text-[#111113]">Corrigé &amp; renvoyé</span>
                <span className="text-[11px] font-medium text-[#7A1C33]">Validé</span>
              </div>
            </div>
          </motion.div>

          {/* Panel 5: Préparation soutenance */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EDITORIAL_EASE }}
            viewport={{ once: true, amount: 0.15 }}
            className="editorial-card p-6 md:p-8 md:col-span-4 flex flex-col justify-between gap-6"
          >
            <div>
              <h3 className="font-display tracking-[-0.04em] text-[20px] font-semibold text-[#111113]">
                Prêt pour la soutenance
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#525258] mt-2">
                Explication complète du projet et anticipation des questions du jury.
              </p>
            </div>
            <div className="dot-grid rounded-[14px] border border-[#111113]/[0.12] bg-[#FAFAF8] p-4 space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-[13px] text-[#525258]">Maîtrise du dossier</span>
                <span className="font-display tracking-[-0.04em] text-[24px] font-semibold text-[#7A1C33] tabular-nums">
                  <AnimatedCounter to={100} suffix="%" />
                </span>
              </div>
              <p className="text-[12px] text-[#525258] leading-[1.5]">
                Session d’explication dédiée + support slides inclus dans l’accompagnement.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
