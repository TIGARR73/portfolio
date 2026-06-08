import React from 'react';
import { Star } from 'lucide-react';
import { Language } from '../types';
import { testimonialsData } from '../data';
import { translations } from '../data';

interface TestimonialsProps {
  lang: Language;
}

export default function Testimonials({ lang }: TestimonialsProps) {
  const t = translations[lang];

  return (
    <section 
      className="py-24 bg-surface-container-lowest/30 transition-colors"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      id="testimonials"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold font-headline-md tracking-tight text-on-surface">
            {t.testimonialsPrefix}
            <span className="text-tertiary">{t.testimonialsSuffix}</span>
          </h2>
          <div className="h-1.5 w-16 bg-secondary rounded-full mx-auto" />
          <p className="text-sm md:text-base text-on-surface-variant max-w-xl mx-auto font-body-md">
            {t.testimonialsSub}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="testimonials-grid">
          {testimonialsData.map(test => (
            <div 
              key={test.id}
              className="p-8 rounded-2xl bg-surface-container border border-white/5 flex flex-col justify-between space-y-6 hover:border-secondary/20 transition-all duration-300 hover:shadow-xl"
              id={`testimonial-card-${test.id}`}
            >
              {/* Star icons */}
              <div className="flex items-center gap-1 text-secondary" id="star-row">
                {[...Array(test.stars)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-secondary text-secondary" />
                ))}
              </div>

              {/* Translation Text content */}
              <p className="italic text-sm md:text-base text-on-surface-variant leading-relaxed font-body-md flex-grow">
                {lang === 'en' ? test.textEn : test.textAr}
              </p>

              {/* Author Info block */}
              <div className="border-t border-white/5 pt-4">
                <p className="font-bold text-on-surface font-headline-md text-sm md:text-base">
                  {lang === 'en' ? test.authorEn : test.authorAr}
                </p>
                <p className="text-[11px] md:text-xs text-on-surface-variant uppercase tracking-wider font-semibold font-mono mt-1">
                  {lang === 'en' ? test.roleEn : test.roleAr}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
