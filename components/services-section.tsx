'use client';

import { motion } from 'framer-motion';
import ScrollReveal from '@/components/scroll-reveal';
import { Devices, Books, CheckCircle, Info } from '@phosphor-icons/react';

const webDeliverables = [
  'Cahier des charges, modélisation UML & schéma de base de données',
  'Interface web responsive ou application mobile moderne et fluide',
  'Backend structuré, API sécurisée et gestion des rôles utilisateurs',
  'Code source propre, commenté et prêt à être déployé en local ou en ligne',
  'Guide d’installation complet + session d’explication avant soutenance',
];

const writingDeliverables = [
  'Définition de la problématique, des objectifs et du plan détaillé',
  'Rédaction structurée : état de l’art, analyse, conception et résultats',
  'Mise en forme conforme aux normes universitaires (sommaire, figures, citations)',
  'Correction orthographique, reformulation claire et bibliographie rigoureuse',
  'Ajustements suite aux retours de votre encadreur + support de présentation (slides)',
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="w-full py-20 md:py-32 px-4 md:px-8 bg-gradient-to-b from-background/95 to-background border-t border-border/50"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-xs md:text-sm font-semibold text-accent uppercase tracking-widest mb-3">
              Nos deux pôles d&apos;expertise
            </p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tight text-foreground mb-4 text-balance">
              Services détaillés
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Chaque offre est conçue pour répondre aux exigences réelles des jurys de Licence et Master, avec des livrables concrets et expliqués.
            </p>
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Web & Mobile Development */}
          <motion.div
            className="group relative p-8 md:p-10 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 border border-border/40 hover:border-accent/40 backdrop-blur-md transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 flex flex-col justify-between"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Devices className="w-6 h-6 text-accent" weight="duotone" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
                  15 places max
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Développement Web & Mobile
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                Réalisation technique complète de votre application de fin d&apos;études (plateforme web, dashboard de gestion, e-commerce, app mobile ou intégration IA), prête pour la démonstration.
              </p>

              <p className="text-xs font-semibold uppercase tracking-wider text-foreground/80 mb-3">
                Ce qui est inclus :
              </p>
              <div className="space-y-3 text-muted-foreground text-sm md:text-base leading-relaxed mb-6">
                {webDeliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" weight="duotone" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-background/50 border border-border/40 mb-6">
                <p className="text-xs font-semibold text-foreground mb-1">
                  Critères de tarification :
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Le montant exact dépend du nombre de fonctionnalités, des rôles utilisateurs, des intégrations externes (paiement, API, IA) et du délai disponible.
                </p>
              </div>
            </div>

            <div className="relative pt-4 border-t border-border/40 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Tarif indicatif</p>
                <p className="text-2xl md:text-3xl font-bold text-accent">
                  25 000 – 50 000 DA
                </p>
              </div>
              <span className="text-xs text-muted-foreground">Licence &amp; Master</span>
            </div>
          </motion.div>

          {/* Academic Writing */}
          <motion.div
            className="group relative p-8 md:p-10 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 border border-border/40 hover:border-accent/40 backdrop-blur-md transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 flex flex-col justify-between"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Books className="w-6 h-6 text-accent" weight="duotone" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
                  15 places max
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Rédaction académique
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                Rédaction, structuration méthodologique et mise en forme complète de votre mémoire de Licence, Master ou rapport de PFE selon les consignes de votre département.
              </p>

              <p className="text-xs font-semibold uppercase tracking-wider text-foreground/80 mb-3">
                Ce qui est inclus :
              </p>
              <div className="space-y-3 text-muted-foreground text-sm md:text-base leading-relaxed mb-6">
                {writingDeliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" weight="duotone" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-background/50 border border-border/40 mb-6">
                <p className="text-xs font-semibold text-foreground mb-1">
                  Critères de tarification :
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Le tarif varie selon votre niveau (Licence ou Master), le nombre de chapitres à rédiger ou reprendre, et la proximité de votre date de dépôt.
                </p>
              </div>
            </div>

            <div className="relative pt-4 border-t border-border/40 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Tarif indicatif</p>
                <p className="text-2xl md:text-3xl font-bold text-accent">
                  5 000 – 10 000 DA
                </p>
              </div>
              <span className="text-xs text-muted-foreground">Licence &amp; Master</span>
            </div>
          </motion.div>
        </div>

        {/* Combined Option Note */}
        <ScrollReveal delay={0.15}>
          <div className="mt-10 p-6 rounded-2xl bg-accent/5 border border-accent/20 flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
              <Info className="w-5 h-5 text-accent" weight="duotone" />
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground">Projet complet (Application + Mémoire) : </span>
              vous pouvez associer les deux services pour garantir une cohérence parfaite entre l&apos;architecture logicielle développée et les chapitres rédigés (UML, implémentation, tests et captures réelles).
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
