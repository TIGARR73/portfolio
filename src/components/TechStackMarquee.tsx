import React from 'react';

const STATIC_TECH = [
  "REACT", "TAILWIND", "TYPESCRIPT", "NEXT.JS", "FIGMA", "GSAP", "STRIPE", "ESBUILD",
  "REACT", "TAILWIND", "TYPESCRIPT", "NEXT.JS", "FIGMA", "GSAP", "STRIPE", "ESBUILD"
];

export default function TechStackMarquee() {
  return (
    <section 
      className="py-12 border-y border-white/5 bg-surface-container-lowest/30 overflow-hidden"
      id="tech-stack-marquee"
    >
      <div className="relative w-full overflow-hidden flex items-center">
        {/* Continuous animation carousel wrapper */}
        <div className="flex items-center gap-12 whitespace-nowrap animate-marquee">
          {STATIC_TECH.map((tech, idx) => (
            <span 
              key={idx} 
              className="text-2xl md:text-3xl font-black font-headline-md tracking-widest opacity-25 hover:opacity-100 text-tertiary transition-opacity duration-300 select-none px-6 cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Embedded direct keyframe stylesheet style helper inside index.css or direct component if needed, let's style it cleanly */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 25s linear infinite;
        }
        [dir="rtl"] .animate-marquee {
          animation: marquee 25s linear infinite reverse;
        }
      `}</style>
    </section>
  );
}
