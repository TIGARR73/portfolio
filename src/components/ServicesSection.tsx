import React from 'react';
import { Rocket, MessageSquare, CheckCircle2, Calendar } from 'lucide-react';
import { Language } from '../types';
import { servicesData } from '../data';
import { translations } from '../data';

interface ServicesSectionProps {
  lang: Language;
  onBookClick: (preselectedSubject: string) => void;
}

export default function ServicesSection({ lang, onBookClick }: ServicesSectionProps) {
  const t = translations[lang];

  return (
    <section 
      className="py-24 max-w-7xl mx-auto px-6 md:px-12"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      id="services"
    >
      {/* Section Headings */}
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl font-extrabold font-headline-md tracking-tight text-on-surface">
          {t.servicesPrefix}
          <span className="text-secondary">{t.servicesSuffix}</span>
        </h2>
        <div className="h-1.5 w-16 bg-tertiary rounded-full mx-auto" />
        <p className="text-sm md:text-base text-on-surface-variant max-w-xl mx-auto font-body-md">
          {t.servicesSub}
        </p>
      </div>

      {/* Grid Services Column Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="services-cards-grid">
        {servicesData.map(serv => {
          const isPrimary = serv.theme === 'primary';
          return (
            <div
              key={serv.id}
              className="p-8 md:p-10 rounded-3xl bg-surface-container border border-white/5 space-y-6 relative overflow-hidden group hover:bg-surface-container-high transition-all duration-300 flex flex-col justify-between"
              id={`service-card-${serv.id}`}
            >
              {/* Background watermark icon layout */}
              <div className="absolute top-[-30px] right-[-30px] rtl:right-auto rtl:left-[-30px] opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                {isPrimary ? (
                  <Rocket className="h-44 w-44 text-tertiary" />
                ) : (
                  <MessageSquare className="h-44 w-44 text-secondary" />
                )}
              </div>

              <div className="space-y-6 z-10">
                {/* Available level badge header */}
                <div className="space-y-2">
                  <span className={`text-[11px] font-bold uppercase tracking-widest ${isPrimary ? 'text-tertiary' : 'text-secondary'}`}>
                    {lang === 'en' ? serv.badgeEn : serv.badgeAr}
                  </span>
                  <h3 className="text-2xl font-bold font-headline-md text-on-surface">
                    {lang === 'en' ? serv.titleEn : serv.titleAr}
                  </h3>
                </div>

                {/* Desc summary */}
                <p className="text-sm md:text-base text-on-surface-variant font-body-md leading-relaxed">
                  {lang === 'en' ? serv.descEn : serv.descAr}
                </p>

                {/* Bullets feature list */}
                <ul className="space-y-3.5 pt-2">
                  {(lang === 'en' ? serv.itemsEn : serv.itemsAr).map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 font-semibold text-xs md:text-sm text-on-surface">
                      <CheckCircle2 className={`h-4 w-4 flex-shrink-0 ${isPrimary ? 'text-tertiary' : 'text-secondary'}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action booking target */}
              <button
                onClick={() => onBookClick(lang === 'en' ? serv.titleEn : serv.titleAr)}
                className={`w-full mt-8 py-4 rounded-xl text-sm font-bold tracking-wide uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                  isPrimary 
                    ? 'bg-tertiary text-on-tertiary hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-tertiary/10 font-bold' 
                    : 'border border-secondary text-secondary hover:bg-secondary/10 hover:scale-[1.01] active:scale-[0.99] font-bold'
                }`}
                id={`book-service-btn-${serv.id}`}
              >
                <Calendar className="h-4 w-4" />
                <span>{lang === 'en' ? serv.ctaEn : serv.ctaAr}</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
