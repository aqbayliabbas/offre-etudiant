'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Cpu, FileText, GitMerge, ShieldCheck } from '@phosphor-icons/react';
import WebGLBackdrop from '@/components/webgl-backdrop';
import { CircuitBackground, FlowConnector } from '@/components/circuit-flow';
import { EDITORIAL_EASE, EditorialReveal } from '@/components/editorial-reveal';

interface AccentFlowSectionProps {
  onCTAClick: () => void;
}

const pipelineNodes = [
  {
    code: 'NODE 01',
    icon: Cpu,
    title: 'Analyse & Architecture',
    desc: 'Validation du thème, diagrammes UML et schéma de base de données sous 48 h.',
  },
  {
    code: 'NODE 02',
    icon: GitMerge,
    title: 'Build & Rédaction synchronisés',
    desc: 'Code documenté et chapitres du mémoire alignés sur la même réalité technique.',
  },
  {
    code: 'NODE 03',
    icon: FileText,
    title: 'Itérations encadreur',
    desc: 'Intégration fluide des remarques universitaires à chaque jalon intermédiaire.',
  },
  {
    code: 'NODE 04',
    icon: ShieldCheck,
    title: 'Soutenance maîtrisée',
    desc: 'Session d’explication complète + slides pour répondre sereinement au jury.',
  },
];

export default function AccentFlowSection({ onCTAClick }: AccentFlowSectionProps) {
  return (
    <section
      id="pipeline"
      className="relative overflow-hidden py-[72px] md:py-[120px] burgundy-accent-surface border-y border-[#7A1C33]/40"
    >
      {/* Interactive WebGL flow background */}
      <WebGLBackdrop variant="dark" className="opacity-95" />

      {/* Compact geometrically exact corner circuits */}
      <CircuitBackground tone="dark" className="absolute inset-0 w-full h-full opacity-75" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16">
          <EditorialReveal className="max-w-[65ch]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[12px] font-mono uppercase tracking-[0.08em] text-[#FDA4AF] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FB7185] animate-pulse" />
              Architecture d&apos;accompagnement
            </div>
            <h2 className="font-display text-[32px] md:text-[48px] leading-[1.12] tracking-[-0.04em] font-semibold">
              <span className="block text-white">Un pipeline conçu pour éliminer</span>
              <span className="block text-white/65 mt-1">le stress de dernière minute.</span>
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.08}>
            <motion.button
              type="button"
              onClick={onCTAClick}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#111113] hover:bg-[#FAFAF8] text-[15px] font-semibold shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)] transition-colors duration-200 cursor-pointer shrink-0"
            >
              <span>Démarrer mon pipeline</span>
              <ArrowRight
                className="w-4 h-4 text-[#7A1C33] transition-transform duration-200 group-hover:translate-x-1"
                weight="bold"
              />
            </motion.button>
          </EditorialReveal>
        </div>

        {/* Connected SaaS Flow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pipelineNodes.map((node, index) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: EDITORIAL_EASE }}
                viewport={{ once: true, amount: 0.15 }}
                className="relative rounded-[20px] bg-white/[0.06] border border-white/15 backdrop-blur-md p-6 flex flex-col justify-between gap-6 hover:border-[#FB7185]/45 transition-colors duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono tracking-wider text-[#FDA4AF]">
                      {node.code}
                    </span>
                    <div className="w-9 h-9 rounded-[10px] bg-[#7A1C33]/60 border border-[#FB7185]/30 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#FDA4AF]" weight="duotone" />
                    </div>
                  </div>
                  <h3 className="font-display tracking-[-0.04em] text-[18px] font-semibold text-white">
                    {node.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-white/75">
                    {node.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <FlowConnector />
                  <p className="text-[11px] font-mono text-white/55">
                    {index < 3 ? 'Signal vers étape suivante' : 'Livraison complète'}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
