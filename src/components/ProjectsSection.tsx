import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Filter, FolderKanban } from 'lucide-react';
import { Project, Language } from '../types';
import { projectsData } from '../data';
import { translations } from '../data';

interface ProjectsSectionProps {
  lang: Language;
  onProjectClick: (project: Project) => void;
}

export default function ProjectsSection({ lang, onProjectClick }: ProjectsSectionProps) {
  const t = translations[lang];

  const [activeFilter, setActiveFilter] = useState('All');

  const filters = lang === 'en' 
    ? ['All', 'React', 'Next.js', 'Tailwind', 'Stripe']
    : ['الكل', 'React', 'Next.js', 'Tailwind', 'Stripe'];

  const filterMapping: Record<string, string> = {
    'الكل': 'All',
    'All': 'All',
    'React': 'React',
    'Next.js': 'Next.js',
    'Tailwind': 'Tailwind',
    'Stripe': 'Stripe'
  };

  const getMappedFilter = (filter: string) => filterMapping[filter] || filter;

  const filteredProjects = projectsData.filter(proj => {
    const mapped = getMappedFilter(activeFilter);
    if (mapped === 'All') return true;
    return proj.tags.includes(mapped);
  });

  return (
    <section 
      className="py-24 bg-surface-container-lowest/20 transition-colors"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      id="projects"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4 text-center md:text-left rtl:md:text-right">
            <h2 className="text-3xl md:text-4xl font-extrabold font-headline-md tracking-tight text-on-surface">
              {t.projectsPrefix}
              <span className="text-tertiary">{t.projectsSuffix}</span>
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant max-w-md font-body-md">
              {t.projectsSub}
            </p>
          </div>

          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); setActiveFilter('All'); }}
            className="group inline-flex items-center gap-2 text-xs font-bold tracking-wider text-tertiary uppercase font-mono hover:text-secondary transition-colors"
          >
            <span>{t.viewAllProjects}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </a>
        </div>

        {/* Filter Badges Row with nice click responses */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8 justify-center md:justify-start" id="project-filters">
          <Filter className="h-4 w-4 text-secondary opacity-75 hidden sm:block" />
          {filters.map(filter => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all outline-none ${
                  isSelected 
                    ? 'bg-tertiary text-on-tertiary font-black font-mono scale-102 shadow-md' 
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest border border-white/5'
                }`}
                id={`filter-${filter.toLowerCase()}`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Dynamic Project Grid with Animated Layouts */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="project-cards-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(proj => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3 }}
                key={proj.id}
                onClick={() => onProjectClick(proj)}
                className="group cursor-pointer rounded-2xl bg-surface-container overflow-hidden border border-white/5 hover:border-tertiary/20 hover:shadow-2xl hover:shadow-tertiary/5 transition-all duration-300"
                id={`card-${proj.id}`}
              >
                {/* Embedded Visual Portrait Aspect Box */}
                <div className="aspect-video overflow-hidden bg-surface-container-lowest relative">
                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                    <span className="px-4 py-2 rounded-full bg-background border border-white/20 text-xs font-bold text-on-surface font-mono shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      {t.details}
                    </span>
                  </div>
                  <img 
                    alt={proj.titleEn} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    referrerPolicy="no-referrer"
                    src={proj.image}
                  />
                </div>

                {/* Details Meta Block */}
                <div className="p-6 md:p-8 space-y-4">
                  {/* Tags indicators */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.slice(0, 3).map(tag => (
                      <span 
                        key={tag}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-lowest border border-white/5 text-[10px] font-bold text-on-surface-variant font-mono uppercase"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-xl font-bold font-headline-md text-on-surface group-hover:text-tertiary transition-colors">
                    {lang === 'en' ? proj.titleEn : proj.titleAr}
                  </h3>

                  <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed font-body-md line-clamp-2">
                    {lang === 'en' ? proj.descEn : proj.descAr}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
