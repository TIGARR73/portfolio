import React, { useState, useEffect } from 'react';
import TopNavBar from './components/TopNavBar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TechnicalExpertise from './components/TechnicalExpertise';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import Testimonials from './components/Testimonials';
import TechStackMarquee from './components/TechStackMarquee';
import Footer from './components/Footer';
import ProjectSimulator from './components/ProjectSimulator';
import ConsultationScheduler from './components/ConsultationScheduler';
import { Language, Project } from './types';

export default function App() {
  // Localization state (defaults to English)
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('preferred-lang');
    return (saved === 'en' || saved === 'ar') ? saved : 'en';
  });

  // Theme states (defaults to Dark Mode as per original stone layout)
  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('color-theme');
    return saved === 'light';
  });

  // Modal active states
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [bookingSubject, setBookingSubject] = useState('');

  // Settle language changes to document attributes for real RTL layout shifts
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('preferred-lang', lang);
  }, [lang]);

  // Settle theme togglers
  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.add('light');
      localStorage.setItem('color-theme', 'light');
    } else {
      document.documentElement.classList.remove('light');
      localStorage.setItem('color-theme', 'dark');
    }
  }, [isLightMode]);

  const handleLanguageSwitch = (newLang: Language) => {
    setLang(newLang);
  };

  const handleThemeToggle = () => {
    setIsLightMode(prev => !prev);
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsSimulatorOpen(true);
  };

  const handleBookClick = (preselectedSubject: string = '') => {
    setBookingSubject(preselectedSubject);
    setIsSchedulerOpen(true);
  };

  return (
    <div 
      className="bg-background min-h-screen text-on-surface antialiased transition-colors duration-300"
      id="app-wrapper"
    >
      {/* Premium Sticky Bilingual Top Navigation Bar */}
      <TopNavBar 
        lang={lang}
        onLanguageChange={handleLanguageSwitch}
        isLightMode={isLightMode}
        onThemeToggle={handleThemeToggle}
        onBookClick={() => handleBookClick()}
      />

      {/* Main Container Sections */}
      <main className="relative pb-4" id="main-content-flow">
        {/* Hero Section */}
        <HeroSection 
          lang={lang} 
          onBookClick={() => handleBookClick()} 
        />

        {/* Technical Tech Stack Rolling Badge Row */}
        <TechStackMarquee />

        {/* About Section with bug metrics */}
        <AboutSection 
          lang={lang} 
        />

        {/* Skill competencies grids */}
        <TechnicalExpertise 
          lang={lang} 
        />

        {/* Selected Projects filters and cards */}
        <ProjectsSection 
          lang={lang} 
          onProjectClick={handleProjectClick} 
        />

        {/* Services & Support packages */}
        <ServicesSection 
          lang={lang} 
          onBookClick={handleBookClick} 
        />

        {/* Testimonials */}
        <Testimonials 
          lang={lang} 
        />
      </main>

      {/* Footer copyright area */}
      <Footer lang={lang} />

      {/* Interactive Project Details Sandbox Simulator Modal */}
      <ProjectSimulator 
        project={selectedProject}
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        lang={lang}
      />

      {/* Interactive Consultation Scheduler Dynamic Form Modal */}
      <ConsultationScheduler 
        isOpen={isSchedulerOpen}
        onClose={() => setIsSchedulerOpen(false)}
        lang={lang}
        preselectedService={bookingSubject}
      />
    </div>
  );
}
