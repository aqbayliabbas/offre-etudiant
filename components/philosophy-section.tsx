'use client';

import { motion } from 'framer-motion';
import ScrollReveal from '@/components/scroll-reveal';
import { ShieldCheck, ChatCircleDots, Code, Clock } from '@phosphor-icons/react';

const guarantees = [
  {
    icon: Code,
    title: 'Travail sur mesure',
    description:
      'Aucun template générique ni copier-coller : chaque application et chaque chapitre est adapté à votre problématique exacte.',
  },
  {
    icon: ChatCircleDots,
    title: 'Prise en main expliquée',
    description:
      'Nous prenons le temps de vous expliquer l’architecture, le code et la démarche pour que vous soyez à l’aise face aux questions du jury.',
  },
  {
    icon: Clock,
    title: 'Ajustements encadreur inclus',
    description:
      'Vos validations intermédiaires permettent d’intégrer rapidement les remarques de votre encadreur tout au long du PFE.',
  },
  {
    icon: ShieldCheck,
    title: 'Confidentialité totale',
    description:
      'Votre sujet, vos données et vos livrables restent strictement privés et ne sont jamais réutilisés pour un autre étudiant.',
  },
];

export default function PhilosophySection() {
  return (
    <section
      id="approche"
      className="w-full py-20 md:py-32 px-4 md:px-8 bg-gradient-to-b from-background to-background/95 border-t border-border/50"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-xs md:text-sm font-semibold text-accent uppercase tracking-widest mb-3">
              Engagements &amp; Exigence
            </p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4 text-balance">
              Notre approche &amp; garanties
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pourquoi nous limitons volontairement le nombre de projets acceptés et ce que cela change concrètement pour votre soutenance.
            </p>
          </div>
        </ScrollReveal>

        {/* Philosophy Box */}
        <motion.div
          className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-card/50 to-card/20 border border-border/40 backdrop-blur-md space-y-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.p
            className="text-lg md:text-2xl leading-relaxed text-foreground text-balance"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Chaque projet est traité comme un <span className="font-semibold text-accent">livrable professionnel</span>. Le nombre limité à 15 projets par service garantit un travail maîtrisé, un suivi personnalisé et des résultats conformes aux exigences académiques.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { value: '15', label: 'projets maximum par pôle' },
              { value: '100%', label: 'suivi personnel par jalons' },
              { value: '48h', label: 'délai max de première réponse' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-2xl bg-background/50 border border-border/30"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="text-3xl font-bold text-accent mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1, type: 'spring', stiffness: 100 }}
                  viewport={{ once: true }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-muted-foreground text-sm md:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Detailed Guarantees */}
          <div className="grid sm:grid-cols-2 gap-5 pt-4 border-t border-border/40">
            {guarantees.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-background/40 border border-border/30"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-accent" weight="duotone" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
