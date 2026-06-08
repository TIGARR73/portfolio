import React from 'react';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang];

  return (
    <footer 
      className="w-full border-t border-white/10 bg-surface-container-lowest transition-colors"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      id="main-footer"
    >
      <div className="flex flex-col md:flex-row justify-between items-center py-12 px-6 md:px-12 max-w-7xl mx-auto gap-8">
        
        {/* Name and Copy */}
        <div className="space-y-2 text-center md:text-left rtl:md:text-right">
          <div className="font-headline-md text-base md:text-lg font-bold text-on-surface">
            {t.name}
          </div>
          <p className="text-xs md:text-sm text-on-surface-variant font-mono">
            {t.footerCopy}
          </p>
        </div>

        {/* Dynamic Social Links */}
        <div className="flex items-center gap-6" id="footer-social-links">
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-secondary transition-colors duration-300 font-mono text-xs font-semibold flex items-center gap-1.5"
            id="link-linkedin"
          >
            <Linkedin className="h-4 w-4 text-tertiary" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>

          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-secondary transition-colors duration-300 font-mono text-xs font-semibold flex items-center gap-1.5"
            id="link-github"
          >
            <Github className="h-4 w-4 text-tertiary" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-on-surface-variant hover:text-secondary transition-colors duration-300 font-mono text-xs font-semibold flex items-center gap-1.5"
            id="link-twitter"
          >
            <Twitter className="h-4 w-4 text-tertiary" />
            <span className="hidden sm:inline">Twitter</span>
          </a>

          <a 
            href="mailto:mohamed.m.hassan182006@gmail.com" 
            className="text-on-surface-variant hover:text-secondary transition-colors duration-300 font-mono text-xs font-semibold flex items-center gap-1.5"
            id="link-email"
          >
            <Mail className="h-4 w-4 text-tertiary" />
            <span>{t.formEmail}</span>
          </a>
        </div>

      </div>
    </footer>
  );
}
