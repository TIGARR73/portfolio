import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, Language } from '../types';
import { translations } from '../data';
import { X, Play, Shield, Gauge, Cpu, Check, FileCode, CheckCircle } from 'lucide-react';

interface ProjectSimulatorProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export default function ProjectSimulator({
  project,
  isOpen,
  onClose,
  lang
}: ProjectSimulatorProps) {
  if (!project) return null;
  const t = translations[lang];

  const [simState, setSimState] = useState<'idle' | 'running' | 'success'>('idle');
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      setSimState('idle');
      setLogs([]);
    }
  }, [isOpen, project]);

  const runSimulation = () => {
    if (simState === 'running') return;
    setSimState('running');
    setLogs([]);

    const steps = lang === 'en' ? [
      "Initializing safe mock client container...",
      "Binding global reactive context providers...",
      "Resolving Webpack chunks and tree-shaking dead assets...",
      "Verifying hydration coordinates against SSR structure...",
      "Bootstrapping mock payment gateway secure handshakes...",
      "Optimizing performance indices... Score: 99/100"
    ] : [
      "جاري تشغيل واجهة المحاكاة الافتراضية للنموذج...",
      "ربط بيئات الأداء وإدارة الحالة التفاعلية...",
      "تحليل ملفات الموقع وضغط وتجزيء حزم البرمجة...",
      "التحقق من تماسك الهيكل السيرفري ضد الواجهات النشطة...",
      "تأمين بوابات معالجة البيانات وبدء الحماية والتشفير...",
      "فحص مؤشرات الكفاءة وسرعة الرسم... النتيجة: 99/100"
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setLogs(prev => [...prev, `[system] ${steps[currentStep]}`]);
        currentStep++;
      } else {
        clearInterval(interval);
        setSimState('success');
      }
    }, 450);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md"
            id="simulator-backdrop"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-4xl rounded-2xl border border-white/10 bg-surface-container p-6 shadow-2xl md:p-8 z-10 my-8 block"
            id="simulator-modal"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface p-1.5 rounded-full hover:bg-white/5 transition-all z-10"
              aria-label={t.close}
              id="close-simulator-btn"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Visual Portrait & Features */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map(tag => (
                      <span 
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-background border border-white/10 text-xs font-semibold text-tertiary font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold font-headline-md text-on-surface">
                    {lang === 'en' ? project.titleEn : project.titleAr}
                  </h3>
                  <p className="mt-2 text-sm text-on-surface-variant leading-relaxed">
                    {lang === 'en' ? project.descEn : project.descAr}
                  </p>
                </div>

                {/* Key Features Bullet List */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-secondary">
                    {t.keyFeatures}
                  </h4>
                  <ul className="space-y-2 border-l-2 border-white/5 pl-4 rtl:pl-0 rtl:pr-4 rtl:border-l-0 rtl:border-r-2 text-sm text-on-surface-variant">
                    {(lang === 'en' ? project.featuresEn : project.featuresAr).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-tertiary mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Impact Metrics Grid */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-secondary mb-3">
                    {t.impactMetrics}
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    {(lang === 'en' ? project.statsEn : project.statsAr).map((stat, idx) => (
                      <div key={idx} className="rounded-xl bg-surface-container-low p-4 border border-white/5 text-center">
                        <span className="block text-2xl font-mono text-tertiary font-bold tracking-tight">
                          {stat.value}
                        </span>
                        <span className="mt-1 block text-[11px] text-on-surface-variant">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Code & Interactive Model Simulator */}
              <div className="lg:col-span-5 space-y-5">
                {/* Code Block Snippet */}
                {project.codeSample && (
                  <div className="rounded-xl bg-surface-container-lowest border border-white/10 overflow-hidden">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono text-xs text-on-surface-variant bg-surface-container-low">
                      <span className="flex items-center gap-1.5 font-semibold">
                        <FileCode className="h-3.5 w-3.5 text-secondary" />
                        {project.tags[0]}.ts
                      </span>
                      <span>UTF-8</span>
                    </div>
                    <pre className="p-4 font-mono text-[10px] text-on-surface-variant overflow-x-auto select-none max-h-40">
                      <code>{project.codeSample}</code>
                    </pre>
                  </div>
                )}

                {/* Shell Simulator Interface */}
                <div className="rounded-xl border border-white/10 bg-surface-container-lowest p-5 relative overflow-hidden">
                  <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                    <Cpu className="h-4 w-4 text-tertiary animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-on-surface flex-grow font-mono">
                      {t.interactiveShell}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                  </div>

                  {/* Terminal stdout logs */}
                  <div className="my-3 h-32 overflow-y-auto rounded-lg bg-black/60 p-3 font-mono text-[11px] space-y-1 text-on-surface-variant">
                    {logs.length === 0 ? (
                      <p className="opacity-40 italic">{t.activeProject}</p>
                    ) : (
                      logs.map((log, lIdx) => (
                        <p key={lIdx} className="text-green-400">
                          {log}
                        </p>
                      ))
                    )}
                    {simState === 'running' && (
                      <span className="inline-block h-3 w-1.5 bg-tertiary animate-pulse" />
                    )}
                    {simState === 'success' && (
                      <p className="text-secondary font-semibold flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        {t.simulationComplete}
                      </p>
                    )}
                  </div>

                  {/* Control Run Button */}
                  <button
                    onClick={runSimulation}
                    disabled={simState === 'running'}
                    className="w-full rounded-lg bg-surface-container-high border border-white/10 hover:bg-surface-container-highest transition-colors py-2 text-xs font-bold text-on-surface flex items-center justify-center gap-2 font-mono disabled:opacity-40"
                    id="trigger-simulation-btn"
                  >
                    <Play className="h-3 w-3 text-secondary fill-secondary" />
                    {simState === 'running' ? t.simulationRunning : t.runSimulator}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
