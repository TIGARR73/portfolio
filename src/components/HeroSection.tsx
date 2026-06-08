import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, ArrowUpRight, Zap } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data';

interface HeroSectionProps {
  lang: Language;
  onBookClick: () => void;
}

export default function HeroSection({ lang, onBookClick }: HeroSectionProps) {
  const t = translations[lang];

  return (
    <section 
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-background"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      id="home"
    >
      {/* Dynamic Cosmic Backglow vector coordinates */}
      <div className="absolute top-1/4 right-[-10%] w-[450px] h-[450px] bg-tertiary/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-[-10%] w-[450px] h-[450px] bg-secondary/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column / Content block */}
        <div className="lg:col-span-7 space-y-8 z-10 text-center lg:text-left rtl:lg:text-right">
          
          {/* Status micro banner */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-highest border border-white/10"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="font-mono text-xs font-bold tracking-wider text-on-surface-variant uppercase">
              {t.statusBadge}
            </span>
          </motion.div>

          {/* Main Display Typography */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-4xl md:text-6xl font-extrabold font-headline-md tracking-tight leading-tight text-on-surface text-wrap"
          >
            {lang === 'en' ? (
              <>
                Mohamed Hassan <br/>
                <span className="bg-gradient-to-r from-tertiary via-secondary to-tertiary bg-clip-text text-transparent">
                  Front-end Developer
                </span>
              </>
            ) : (
              <>
                محمد حسن <br/>
                <span className="bg-gradient-to-r from-tertiary via-secondary to-tertiary bg-clip-text text-transparent">
                  مطور واجهات أمامية
                </span>
              </>
            )}
          </motion.h1>

          {/* Intro Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-on-surface-variant max-w-xl mx-auto lg:mx-0 leading-relaxed font-body-md"
          >
            {t.heroDesc}
          </motion.p>

          {/* Double action targets */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
          >
            <a 
              href="mailto:mohamed.m.hassan182006@gmail.com"
              className="px-8 py-4 text-sm font-extrabold rounded-xl bg-tertiary text-on-tertiary hover:scale-105 active:scale-95 hover:shadow-[0_0_25px_rgba(47,217,244,0.35)] transition-all duration-300"
            >
              {t.hireBtn}
            </a>

            <button
              onClick={onBookClick}
              className="px-8 py-4 text-sm font-bold rounded-xl border border-white/10 hover:border-secondary hover:bg-white/5 text-on-surface hover:text-secondary group transition-all duration-300 inline-flex items-center gap-2"
            >
              <Calendar className="h-4 w-4" />
              <span>{t.bookBtn}</span>
              <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </button>
          </motion.div>
        </div>

        {/* Right column / Portrait Illustration */}
        <div className="lg:col-span-5 relative group z-10 mx-auto w-full max-w-sm lg:max-w-none">
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="relative"
          >
            {/* Glowing Border Card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-tertiary via-secondary to-tertiary rounded-2xl opacity-20 blur-xl group-hover:opacity-30 transition duration-1000" />
            
            <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[3/4] bg-surface-container-high transition-transform duration-500 group-hover:scale-[1.01]">
              <img 
                alt="Mohamed Hassan Portrait" 
                className="w-full h-full object-cover object-top filter contrast-[98%] brightness-[101%]" 
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDk95iUyJ1kIXJtzNlBCRzUUpKeguz0JAEd6heZEW3VqeBoCO6gX3M3cZqS-OlhBN-SAOPPlqawxtlfo3pAYRDknf8sedPU9Gd5GnkawBR_VFKRSMEwVrbqpm2wbO8Ki77q4pD4RXL_9J6_eyseRg4x8WnnL02uH1SAl8gfcPCJPKD9Bh-GAUmEmKOptdg6uQur88LywtJD-yA9ezQIoUgIiefLlmFDpu05aiM92Klthz5dGDzhxeJCebnB1m0KEiiHag"
              />
            </div>

            {/* Floating Delivered Projects Badge */}
            <div className="absolute -bottom-5 left-[-5%] rtl:left-auto rtl:right-[-5%] bg-surface-container/90 border border-white/10 backdrop-blur-xl p-5 rounded-2xl shadow-2xl hidden sm:block md:block">
              <div className="flex items-center gap-3.5">
                <div className="p-3 bg-secondary/15 rounded-xl border border-secondary/20">
                  <Zap className="h-5 w-5 text-secondary fill-secondary" />
                </div>
                <div>
                  <p className="text-3xl font-mono text-on-surface font-black leading-none tracking-tight">12+</p>
                  <p className="text-xs font-bold text-on-surface-variant mt-1">
                    {t.projectsDelivered}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
