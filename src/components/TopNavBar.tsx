import React, { useState, useEffect } from 'react';
import { Sun, Moon, Globe, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data';

interface TopNavBarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  isLightMode: boolean;
  onThemeToggle: () => void;
  onBookClick: () => void;
}

export default function TopNavBar({
  lang,
  onLanguageChange,
  isLightMode,
  onThemeToggle,
  onBookClick
}: TopNavBarProps) {
  const t = translations[lang];

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-surface-container/85 dark:bg-surface-container/85 border-b border-white/10 backdrop-blur-xl shadow-lg' 
          : 'bg-transparent border-b border-transparent'
      }`}
      id="main-nav-bar"
    >
      <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto w-full">
        {/* Author Brand Name */}
        <div 
          className="font-headline-md text-lg md:text-xl font-extrabold tracking-tighter text-tertiary transition-transform duration-300 hover:scale-[1.02]"
          id="nav-brand-logo"
        >
          {t.name}
        </div>

        {/* Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold">
          <a 
            href="#home" 
            className="text-on-surface hover:text-tertiary hover:scale-105 transition-all duration-200"
          >
            {t.navHome}
          </a>
          <a 
            href="#about" 
            className="text-on-surface-variant hover:text-tertiary hover:scale-105 transition-all duration-200"
          >
            {t.navAbout}
          </a>
          <a 
            href="#projects" 
            className="text-on-surface-variant hover:text-tertiary hover:scale-105 transition-all duration-200"
          >
            {t.navProjects}
          </a>
          <a 
            href="#services" 
            className="text-on-surface-variant hover:text-tertiary hover:scale-105 transition-all duration-200"
          >
            {t.navServices}
          </a>
        </div>

        {/* Interactive Controls */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={onThemeToggle}
            className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all outline-none"
            aria-label="Toggle theme"
            id="nav-theme-toggle-btn"
          >
            {isLightMode ? (
              <Moon className="h-5 w-5 text-secondary" />
            ) : (
              <Sun className="h-5 w-5 text-secondary" />
            )}
          </button>

          {/* Bilingual Switcher */}
          <div className="relative group/lang z-50">
            <button 
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg border border-white/10 hover:bg-white/5 text-xs font-bold uppercase text-on-surface font-mono"
              id="lang-selector-btn"
            >
              <Globe className="h-3.5 w-3.5 text-tertiary" />
              <span>{lang}</span>
            </button>
            
            <div className="absolute right-0 top-full mt-1.5 w-32 bg-surface-container border border-white/10 rounded-xl overflow-hidden opacity-0 invisible group-hover/lang:opacity-100 group-hover/lang:visible transition-all duration-200 shadow-2xl">
              <button 
                onClick={() => onLanguageChange('en')}
                className={`w-full text-left px-4 py-2 text-xs hover:bg-white/5 font-semibold transition-colors block ${lang === 'en' ? 'text-tertiary' : 'text-on-surface-variant'}`}
              >
                English (EN)
              </button>
              <button 
                onClick={() => onLanguageChange('ar')}
                className={`w-full text-right px-4 py-2 text-xs hover:bg-white/5 font-semibold transition-colors block ${lang === 'ar' ? 'text-tertiary' : 'text-on-surface-variant'}`}
              >
                العربية (AR)
              </button>
            </div>
          </div>

          {/* Core CTAs */}
          <button
            onClick={onBookClick}
            className="hidden md:block px-5 py-2 text-xs font-bold tracking-wide uppercase text-tertiary rounded-full border border-tertiary/45 hover:border-tertiary hover:bg-tertiary/10 transition-all duration-300"
            id="nav-consultation-btn"
          >
            {t.bookBtn}
          </button>

          <a
            href="mailto:mohamed.m.hassan182006@gmail.com"
            className="px-5 py-2 text-xs font-bold tracking-wide uppercase bg-tertiary text-on-tertiary rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(47,217,244,0.3)] font-mono"
            id="nav-hire-btn"
          >
            {t.hireMe}
          </a>
        </div>
      </div>
    </nav>
  );
}
