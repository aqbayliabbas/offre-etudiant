'use client';

import { motion } from 'framer-motion';
import ScrollReveal from '@/components/scroll-reveal';
import {
  ClipboardText,
  MagnifyingGlass,
  GitBranch,
  GraduationCap,
} from '@phosphor-icons/react';

const steps = [
  {
    number: '01',
    icon: ClipboardText,
    title: 'Dépôt de la demande',
    description:
      'Vous remplissez le formulaire avec votre niveau (Licence ou Master), le service souhaité et une brève description de votre thème ou problématique.',
    detail: '2 minutes • Sans engagement',
  },
  {
    number: '02',
    icon: MagnifyingGlass,
    title: 'Étude & réponse sous 48h',
    description:
      'Nous analysons la faisabilité technique ou académique de votre sujet, vérifions la disponibilité parmi les 15 places et vous proposons un devis précis.',
    detail: 'Périmètre et tarif clairs dès le départ',
  },
  {
    number: '03',
    icon: GitBranch,
    title: 'Réalisation par jalons',
    description:
      'Le projet avance par étapes validées avec vous (maquettes, fonctionnalités, chapitres). Chaque point de suivi permet d’intégrer les retours de votre encadreur.',
    detail: 'Suivi continu sur WhatsApp / visioconférence',
  },
  {
    number: '04',
    icon: GraduationCap,
    title: 'Livraison & préparation soutenance',
    description:
      'Vous recevez le code source documenté ou le mémoire finalisé, accompagnés d’une session d’explication pour maîtriser chaque choix le jour J.',
    detail: 'Compréhension complète garantie',
  },
];

export default function ProcessSection() {
  return (
    <section
      id="processus"
      className="w-full py-20 md:py-32 px-4 md:px-8 bg-gradient-to-b from-background to-background/95 border-t border-border/50"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-xs md:text-sm font-semibold text-accent uppercase tracking-widest mb-3">
              Méthodologie transparente
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-foreground mb-4 text-balance">
              Comment se déroule l&apos;accompagnement ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Un processus structuré en 4 étapes pour avancer sereinement, sans mauvaises surprises et en phase avec les attentes de votre jury.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative p-6 md:p-7 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-md flex flex-col justify-between hover:border-accent/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-accent" weight="duotone" />
                    </div>
                    <span className="text-2xl font-black text-accent/40">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/40">
                  <p className="text-xs font-medium text-accent">{step.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
