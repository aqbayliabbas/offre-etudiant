'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSelect from '@/components/animated-select';
import { supabase } from '@/lib/supabase';
import { ArrowRight, CheckCircle, CircleNotch } from '@phosphor-icons/react';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  TwoToneHeading,
} from '@/components/editorial-reveal';
import type { SelectedOffer } from '@/components/pricing-section';

interface FormSectionProps {
  preselectedOffer?: SelectedOffer | null;
}

export default function FormSection({ preselectedOffer }: FormSectionProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    serviceType: '',
    budget: '',
    studyLevel: '',
    email: '',
    whatsapp: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!preselectedOffer) return;
    if (preselectedOffer === 'writing') {
      setFormData((prev) => ({
        ...prev,
        serviceType: 'writing',
        budget: '5000-10000',
      }));
    } else if (preselectedOffer === 'web') {
      setFormData((prev) => ({
        ...prev,
        serviceType: 'web',
        budget: '25000-50000',
      }));
    } else if (preselectedOffer === 'combined') {
      setFormData((prev) => ({
        ...prev,
        serviceType: 'web',
        budget: '25000-50000',
        message:
          prev.message.trim() === ''
            ? 'Projet complet souhaité (Application + Mémoire PFE) : '
            : prev.message,
      }));
    }
  }, [preselectedOffer]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      if (
        !formData.fullName ||
        !formData.serviceType ||
        !formData.budget ||
        !formData.studyLevel ||
        !formData.email ||
        !formData.whatsapp ||
        !formData.message
      ) {
        setError('Veuillez remplir tous les champs du formulaire.');
        setIsSubmitting(false);
        return;
      }

      const trimmedEmail = formData.email.trim();
      const trimmedWhatsapp = formData.whatsapp.trim();

      const { data: duplicateField, error: checkError } = await supabase.rpc(
        'check_candidate_exists',
        {
          p_email: trimmedEmail,
          p_whatsapp: trimmedWhatsapp,
        }
      );

      if (checkError) {
        console.error('Check error:', checkError);
      }

      if (duplicateField === 'email') {
        setError('Cet email est déjà utilisé pour une demande.');
        setIsSubmitting(false);
        return;
      }

      if (duplicateField === 'whatsapp') {
        setError('Ce numéro de téléphone est déjà utilisé pour une demande.');
        setIsSubmitting(false);
        return;
      }

      const { error: submitError } = await supabase.from('candidates').insert([
        {
          full_name: formData.fullName.trim(),
          service_type: formData.serviceType,
          budget: formData.budget,
          study_level: formData.studyLevel,
          email: trimmedEmail,
          whatsapp: trimmedWhatsapp || null,
          message: formData.message.trim(),
        },
      ]);

      if (submitError) {
        console.error('Supabase error:', submitError);
        setError('Une erreur est survenue. Veuillez réessayer.');
        setIsSubmitting(false);
        return;
      }

      setSubmitted(true);
      setTimeout(() => {
        setFormData({
          fullName: '',
          serviceType: '',
          budget: '',
          studyLevel: '',
          email: '',
          whatsapp: '',
          message: '',
        });
        setSubmitted(false);
      }, 4000);
    } catch (err) {
      console.error('Submit error:', err);
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="demande"
      className="py-[72px] md:py-[120px] border-t border-[#111113]/[0.12]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Left editorial CTA column */}
          <EditorialReveal className="md:col-span-5 space-y-5">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-[#7A1C33]">
              Candidature sans engagement
            </p>
            <TwoToneHeading
              as="h2"
              strong="Présentez votre sujet,"
              muted="recevez une réponse sous 48 h."
            />
            <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#525258] max-w-[44ch]">
              Décrivez votre niveau, le service souhaité et les grandes lignes de votre PFE. Nous vous confirmons la faisabilité, la disponibilité et le tarif fixe.
            </p>
            <div className="pt-2 space-y-2 text-[14px] text-[#525258]">
              <p>· Aucun paiement demandé à l’envoi du formulaire</p>
              <p>· Confidentialité stricte de votre sujet</p>
            </div>
          </EditorialReveal>

          {/* Right form card */}
          <EditorialReveal delay={0.08} className="md:col-span-7">
            <div className="editorial-card p-5 sm:p-6 md:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="py-10 text-center space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-[#7A1C33]/10 text-[#7A1C33] flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6" weight="fill" />
                  </div>
                  <h3 className="font-display tracking-[-0.04em] text-[20px] font-semibold text-[#111113]">
                    Demande enregistrée
                  </h3>
                  <p className="text-[15px] text-[#525258] max-w-[40ch] mx-auto">
                    Nous étudions votre sujet et vous répondons sous 48 heures par email ou WhatsApp.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="fullName" className="block text-[14px] font-medium text-[#111113]">
                        Nom &amp; Prénom
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="Votre nom complet"
                        className="w-full px-4 py-3 bg-[#FAFAF8] border border-[#111113]/[0.12] rounded-[12px] text-[16px] md:text-[15px] text-[#111113] placeholder:text-[#525258]/70 focus:outline-none focus:ring-2 focus:ring-[#7A1C33]/30 focus:border-[#7A1C33] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[14px] font-medium text-[#111113]">
                        Service
                      </label>
                      <AnimatedSelect
                        options={[
                          { value: 'web', label: 'Développement Web & Mobile' },
                          { value: 'writing', label: 'Rédaction académique' },
                        ]}
                        value={formData.serviceType}
                        onChange={(value) => {
                          const budgetMap: Record<string, string> = {
                            web: '25000-50000',
                            writing: '5000-10000',
                          };
                          setFormData((prev) => ({
                            ...prev,
                            serviceType: value,
                            budget: budgetMap[value] || '',
                          }));
                        }}
                        placeholder="Choisir un service"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[14px] font-medium text-[#111113]">
                        Niveau d&apos;étude
                      </label>
                      <AnimatedSelect
                        options={[
                          { value: 'licence', label: 'Licence' },
                          { value: 'master', label: 'Master' },
                        ]}
                        value={formData.studyLevel}
                        onChange={(value) =>
                          setFormData((prev) => ({ ...prev, studyLevel: value }))
                        }
                        placeholder="Choisir un niveau"
                      />
                    </div>
                  </div>

                  {formData.serviceType && (
                    <div className="px-4 py-3 rounded-[12px] bg-[#7A1C33]/[0.06] border border-[#7A1C33]/15 flex items-center justify-between gap-4">
                      <span className="text-[13px] text-[#525258]">Tarif indicatif</span>
                      <span className="font-display tracking-[-0.04em] text-[16px] font-semibold text-[#7A1C33]">
                        {formData.serviceType === 'web'
                          ? '25 000 – 50 000 DA'
                          : '5 000 – 10 000 DA'}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-[14px] font-medium text-[#111113]">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="votre@email.com"
                        className="w-full px-4 py-3 bg-[#FAFAF8] border border-[#111113]/[0.12] rounded-[12px] text-[16px] md:text-[15px] text-[#111113] placeholder:text-[#525258]/70 focus:outline-none focus:ring-2 focus:ring-[#7A1C33]/30 focus:border-[#7A1C33] transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="whatsapp" className="block text-[14px] font-medium text-[#111113]">
                        Téléphone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        required
                        placeholder="+213 XXX XXXXXX"
                        className="w-full px-4 py-3 bg-[#FAFAF8] border border-[#111113]/[0.12] rounded-[12px] text-[16px] md:text-[15px] text-[#111113] placeholder:text-[#525258]/70 focus:outline-none focus:ring-2 focus:ring-[#7A1C33]/30 focus:border-[#7A1C33] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-[14px] font-medium text-[#111113]">
                      Description du projet
                    </label>
                    <p className="text-[12px] text-[#525258]">
                      Indiquez le thème, les technologies souhaitées (ou si vous souhaitez le pack complet) et la date prévue de soutenance.
                    </p>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Ex : Plateforme de suivi médical en React/Node + mémoire Master, soutenance en juin."
                      className="w-full px-4 py-3 bg-[#FAFAF8] border border-[#111113]/[0.12] rounded-[12px] text-[16px] md:text-[15px] text-[#111113] placeholder:text-[#525258]/70 focus:outline-none focus:ring-2 focus:ring-[#7A1C33]/30 focus:border-[#7A1C33] transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <div className="p-3.5 rounded-[12px] bg-[#DC2626]/[0.08] border border-[#DC2626]/20 text-[#DC2626] text-[14px]">
                      {error}
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileTap={isSubmitting ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                    className="group w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#7A1C33] to-[#9F1239] hover:from-[#5E1326] hover:to-[#7A1C33] text-white text-[15px] font-medium shadow-[0_12px_28px_-8px_rgba(122,28,51,0.5)] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <CircleNotch className="w-4 h-4 animate-spin" weight="bold" />
                        <span>Envoi en cours...</span>
                      </>
                    ) : (
                      <>
                        <span>Envoyer ma demande gratuite</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          weight="bold"
                        />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
