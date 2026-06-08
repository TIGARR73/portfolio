import React from 'react';
import { motion } from 'motion/react';
import { Code, Palette, Monitor, Milestone } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data';

interface TechnicalExpertiseProps {
  lang: Language;
}

export default function TechnicalExpertise({ lang }: TechnicalExpertiseProps) {
  const t = translations[lang];

  return (
    <section 
      className="py-24 max-w-7xl mx-auto px-6 md:px-12"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      id="expertise"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: 2x2 Feature Competency Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 order-2 lg:order-1 lg:col-span-6">
          
          <div className="p-8 rounded-2xl bg-surface-container border border-white/5 space-y-4 hover:border-tertiary/25 hover:shadow-[0_4px_25px_rgba(47,217,244,0.05)] transition-all duration-300">
            <div className="p-2.5 bg-tertiary/10 rounded-lg w-max">
              <Code className="h-6 w-6 text-tertiary" />
            </div>
            <h3 className="text-lg font-bold font-headline-md text-on-surface">
              {t.techModern}
            </h3>
            <p className="text-sm text-on-surface-variant font-body-md leading-relaxed">
              {t.techModernDesc}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-surface-container border border-white/5 space-y-4 hover:border-secondary/25 hover:shadow-[0_4px_25px_rgba(255,202,69,0.05)] transition-all duration-300 sm:mt-8">
            <div className="p-2.5 bg-secondary/10 rounded-lg w-max">
              <Palette className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="text-lg font-bold font-headline-md text-on-surface">
              {t.techUiux}
            </h3>
            <p className="text-sm text-on-surface-variant font-body-md leading-relaxed">
              {t.techUiuxDesc}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-surface-container border border-white/5 space-y-4 hover:border-tertiary/25 hover:shadow-[0_4px_25px_rgba(47,217,244,0.05)] transition-all duration-300 sm:-mt-8">
            <div className="p-2.5 bg-tertiary/10 rounded-lg w-max">
              <Monitor className="h-6 w-6 text-tertiary" />
            </div>
            <h3 className="text-lg font-bold font-headline-md text-on-surface">
              {t.techPerf}
            </h3>
            <p className="text-sm text-on-surface-variant font-body-md leading-relaxed">
              {t.techPerfDesc}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-surface-container border border-white/5 space-y-4 hover:border-secondary/25 hover:shadow-[0_4px_25px_rgba(255,202,69,0.05)] transition-all duration-300">
            <div className="p-2.5 bg-secondary/10 rounded-lg w-max">
              <Milestone className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="text-lg font-bold font-headline-md text-on-surface">
              {t.techResp}
            </h3>
            <p className="text-sm text-on-surface-variant font-body-md leading-relaxed">
              {t.techRespDesc}
            </p>
          </div>

        </div>

        {/* Right Column: Key Proficiency Progress Indicators */}
        <div className="space-y-6 order-1 lg:order-2 lg:col-span-6 text-center lg:text-left rtl:lg:text-right">
          <h2 className="text-3xl md:text-4xl font-extrabold font-headline-md tracking-tight text-on-surface">
            {t.expertiseTitle}
            <span className="text-secondary">{t.expertisePrecision}</span>
          </h2>
          <p className="text-sm md:text-base text-on-surface-variant leading-relaxed font-body-md max-w-xl">
            {t.expertiseDesc}
          </p>

          {/* Skill Metrics */}
          <div className="space-y-5 pt-4">
            
            {/* Skill 1 */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold text-on-surface font-mono">
                <span>React & Ecosystem</span>
                <span className="text-tertiary font-bold">90%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '90%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="h-full rounded-full bg-gradient-to-r from-tertiary to-secondary"
                />
              </div>
            </div>

            {/* Skill 2 */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold text-on-surface font-mono">
                <span>Tailwind CSS & Styling</span>
                <span className="text-tertiary font-bold">95%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '95%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="h-full rounded-full bg-gradient-to-r from-tertiary to-secondary"
                />
              </div>
            </div>

            {/* Skill 3 */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold text-on-surface font-mono">
                <span>UI Design (Figma)</span>
                <span className="text-tertiary font-bold">85%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="h-full rounded-full bg-gradient-to-r from-tertiary to-secondary"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
