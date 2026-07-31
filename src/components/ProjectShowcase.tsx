import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Layers, Terminal, Cpu } from 'lucide-react';

export const ProjectShowcase: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="max-w-6xl mx-auto px-6 py-24 relative">
      {/* Section Header */}
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-[0.25em] text-accent-mint font-mono mb-3 block">
          {t.projectsSubtitle}
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
          Proyectos <span className="italic-accent">Destacados</span>
        </h2>
        <p className="text-sm text-text-muted leading-relaxed max-w-2xl mx-auto mb-8">
          {t.projShowcaseDesc}
        </p>

        {/* Feature Highlights */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-xs font-mono text-text-muted">
          <div className="flex items-center gap-2 bg-white/5 border border-white/5 rounded-full px-4 py-2">
            <Terminal className="w-4 h-4 text-accent-mint" />
            <span>{t.projShowcasePoint1}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/5 rounded-full px-4 py-2">
            <Cpu className="w-4 h-4 text-accent-lavender" />
            <span>{t.projShowcasePoint2}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/5 rounded-full px-4 py-2">
            <Layers className="w-4 h-4 text-white" />
            <span>{t.projShowcasePoint3}</span>
          </div>
        </div>
      </div>

      {/* Bento Grid Layout for 5 Projects (1 full, 2 half, 2 half) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {t.projects.map((project, index) => (
          <div
            key={index}
            className={`bento-card p-8 transition-all hover:border-accent-mint/30 shadow-2xl relative overflow-hidden group min-h-[300px] flex flex-col justify-between ${
              index === 0 ? "md:col-span-2 md:min-h-[400px]" : "md:col-span-1"
            }`}
          >
            {/* Radial gradient background on hover */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(0,245,195,0.03),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

            <div className={`flex flex-col ${index === 0 ? "md:flex-row md:gap-12" : ""}`}>
              <div className={`${index === 0 ? "md:w-1/2" : ""}`}>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <span className="text-xs font-mono text-text-muted bg-white/5 border border-white/5 px-3 py-1 rounded-full">
                    Project 0{index + 1}
                  </span>
                </div>

                <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-accent-mint transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs uppercase tracking-wider text-accent-mint font-mono mb-4">
                  {project.subtitle}
                </p>
              </div>

              <div className={`${index === 0 ? "md:w-1/2 md:border-l md:border-white/10 md:pl-8 flex flex-col justify-center" : ""}`}>
                <p className="text-sm text-text-primary leading-relaxed mb-6">
                  {project.detail}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-1 rounded-md border border-white/10 bg-white/5 text-text-muted group-hover:border-accent-lavender/30 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/5 pt-4 flex items-center justify-between">
              <div className="text-[10px] text-text-muted font-mono tracking-widest uppercase">
                {t.projShowcaseFooter}
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono uppercase text-accent-mint hover:text-white transition-colors"
                >
                  {t.projShowcaseViewLink}
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
