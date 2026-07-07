import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Layers, Terminal, Cpu } from 'lucide-react';

export const ProjectShowcase: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 relative">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Left Sticky Column */}
        <div className="lg:w-[40%] flex flex-col justify-start lg:sticky lg:top-24 lg:h-[calc(100vh-200px)] pt-4">
          <span className="text-xs uppercase tracking-[0.25em] text-accent-mint font-mono mb-3">
            {t.projectsSubtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            Proyectos <br />
            <span className="italic-serif text-accent-lavender">Destacados</span>
          </h2>
          <p className="text-sm text-text-muted leading-relaxed max-w-sm mb-8">
            {t.projShowcaseDesc}
          </p>

          <div className="hidden lg:flex flex-col gap-4 text-xs font-mono text-text-muted border-l border-white/10 pl-4 mt-auto">
            <div className="flex items-center gap-3">
              <Terminal className="w-4 h-4 text-accent-mint" />
              <span>{t.projShowcasePoint1}</span>
            </div>
            <div className="flex items-center gap-3">
              <Cpu className="w-4 h-4 text-accent-lavender" />
              <span>{t.projShowcasePoint2}</span>
            </div>
            <div className="flex items-center gap-3">
              <Layers className="w-4 h-4 text-white" />
              <span>{t.projShowcasePoint3}</span>
            </div>
          </div>
        </div>

        {/* Right Scrolling Column */}
        <div className="lg:w-[60%] flex flex-col gap-10">
          {t.projects.map((project, index) => (
            <div
              key={index}
              className="bento-card p-8 transition-all hover:border-accent-mint/30 shadow-2xl relative overflow-hidden group min-h-[300px] flex flex-col justify-between"
            >
              {/* Radial gradient background on hover */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(0,245,195,0.03),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <span className="text-xs font-mono text-text-muted bg-white/5 border border-white/5 px-3 py-1 rounded-full">
                    Project 0{index + 1}
                  </span>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded border border-white/5 bg-white/[0.02] text-accent-lavender"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-accent-mint transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs uppercase tracking-wider text-accent-mint font-mono mb-4">
                  {project.subtitle}
                </p>
                <p className="text-sm text-text-primary leading-relaxed">
                  {project.detail}
                </p>
              </div>

              <div className="mt-8 border-t border-white/5 pt-4 text-right text-[10px] text-text-muted font-mono tracking-widest uppercase">
                {t.projShowcaseFooter}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
