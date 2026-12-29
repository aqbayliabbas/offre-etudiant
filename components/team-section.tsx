'use client';

import { EditorialReveal, TwoToneHeading } from '@/components/editorial-reveal';

export default function TeamSection() {
  return (
    <section className="py-[72px] md:py-[120px] border-t border-[#111113]/[0.12]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <EditorialReveal className="md:col-span-5">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#7A1C33] mb-3">
              Qui réalise le travail
            </p>
            <TwoToneHeading
              as="h2"
              strong="Deux pôles dédiés,"
              muted="sans intermédiaire."
            />
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="md:col-span-7 space-y-6">
            <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#111113] max-w-[60ch]">
              MinderUBI réunit un pôle technique (développement web, mobile et bases de données) et un pôle académique (structuration et rédaction de mémoires Licence et Master).
            </p>
            <p className="text-[16px] leading-[1.6] text-[#525258] max-w-[60ch]">
              Nous n’externalisons pas les dossiers à la chaîne. La limite stricte de 15 projets par service permet à la même équipe de suivre votre projet du premier échange jusqu’à la préparation de votre soutenance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="editorial-card p-5">
                <h3 className="font-display tracking-[-0.04em] text-[16px] font-semibold text-[#111113]">
                  Pôle Ingénierie
                </h3>
                <p className="text-[14px] leading-[1.55] text-[#525258] mt-1.5">
                  Conception UML, interfaces web &amp; mobiles, API et documentation technique.
                </p>
              </div>
              <div className="editorial-card p-5">
                <h3 className="font-display tracking-[-0.04em] text-[16px] font-semibold text-[#111113]">
                  Pôle Académique
                </h3>
                <p className="text-[14px] leading-[1.55] text-[#525258] mt-1.5">
                  Problématique, état de l’art, rédaction, mise en page et slides de soutenance.
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
