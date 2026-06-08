import React from 'react';
import { ShieldCheck, Zap, Layers, Trophy } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data';

interface AboutSectionProps {
  lang: Language;
}

export default function AboutSection({ lang }: AboutSectionProps) {
  const t = translations[lang];

  return (
    <section 
      className="py-24 bg-surface-container-lowest/40 transition-colors"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Description Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left rtl:lg:text-right">
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl font-extrabold font-headline-md tracking-tight text-on-surface">
                {t.aboutTitlePrefix}
                <span className="text-secondary">{t.aboutTitleSuffix}</span>
              </h2>
              <div className="h-1.5 w-20 bg-tertiary rounded-full mx-auto lg:mx-0" />
            </div>

            <p className="text-base md:text-lg text-on-surface-variant leading-relaxed font-body-md">
              {t.aboutDesc}
            </p>

            {/* Sub Metrics (Compact Cards) */}
            <div className="grid grid-cols-2 gap-6 pt-4 text-center lg:text-left rtl:lg:text-right">
              <div className="space-y-1.5 p-4 rounded-xl bg-surface-container border border-white/5">
                <p className="text-4xl font-extrabold font-mono text-tertiary">12+</p>
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                  {t.statsCompleted}
                </p>
              </div>
              <div className="space-y-1.5 p-4 rounded-xl bg-surface-container border border-white/5">
                <p className="text-4xl font-extrabold font-mono text-secondary">50+</p>
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                  {t.statsBugs}
                </p>
              </div>
            </div>
          </div>

          {/* Qualitative Highlight Cards Column */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Reliable Card */}
            <div className="p-8 rounded-2xl bg-surface-container border border-white/5 space-y-4 hover:border-tertiary/25 hover:shadow-[0_10px_30px_rgba(47,217,244,0.06)] transition-all duration-300 md:mt-0 flex flex-col items-center text-center lg:items-start lg:text-left rtl:lg:items-start rtl:lg:text-right">
              <div className="p-3.5 bg-tertiary/10 rounded-xl">
                <ShieldCheck className="h-7 w-7 text-tertiary" />
              </div>
              <h4 className="text-lg font-bold text-on-surface font-headline-md">
                {t.reliableTitle}
              </h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {t.reliableDesc}
              </p>
            </div>

            {/* Efficient Card */}
            <div className="p-8 rounded-2xl bg-surface-container border border-white/5 space-y-4 hover:border-secondary/25 hover:shadow-[0_10px_30px_rgba(255,202,69,0.06)] transition-all duration-300 md:mt-8 flex flex-col items-center text-center lg:items-start lg:text-left rtl:lg:items-start rtl:lg:text-right">
              <div className="p-3.5 bg-secondary/15 rounded-xl">
                <Zap className="h-7 w-7 text-secondary fill-secondary/20" />
              </div>
              <h4 className="text-lg font-bold text-on-surface font-headline-md">
                {t.efficientTitle}
              </h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {t.efficientDesc}
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
