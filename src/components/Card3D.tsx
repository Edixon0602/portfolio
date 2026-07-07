import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Briefcase, Calendar, Plus } from 'lucide-react';

interface Card3DProps {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const Card3D: React.FC<Card3DProps> = ({ role, company, period, bullets }) => {
  const { t } = useLanguage();
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="card-3d-container w-full h-[400px] cursor-pointer"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped(!flipped)}
    >
      <div className={`card-3d-inner ${flipped ? 'flipped' : ''}`}>
        
        {/* Front Face */}
        <div className="card-3d-front bg-bg-secondary border border-white/5 p-8 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center justify-between mb-8">
              <div className="p-3 bg-accent-lavender/10 rounded-2xl border border-accent-lavender/20 text-accent-lavender">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 text-xs text-text-muted font-mono bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                <Calendar className="w-3.5 h-3.5" />
                {period}
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-accent-mint transition-colors">
              {role}
            </h3>
            <p className="text-sm font-semibold tracking-wider text-accent-mint uppercase">
              {company}
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-text-muted mt-auto pt-6 border-t border-white/5">
            <span className="uppercase tracking-widest font-mono">{t.expCardViewBullets}</span>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-accent-mint transition-all">
              <Plus className="w-4 h-4 text-text-muted" />
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div className="card-3d-back bg-bg-secondary border border-accent-mint/20 p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(0,245,195,0.03)]">
          <div className="overflow-y-auto pr-2 max-h-[300px] custom-scrollbar">
            <div className="flex items-center gap-2 text-xs font-semibold text-accent-mint uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-mint"></span>
              {t.expCardBackTitle}
            </div>
            
            <ul className="space-y-4">
              {bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-text-primary leading-relaxed">
                  <span className="text-accent-mint font-bold mt-1 text-xs">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-right text-[10px] text-accent-mint font-mono tracking-widest uppercase pt-4 border-t border-white/5">
            {t.expCardBackFooter}
          </div>
        </div>

      </div>
    </div>
  );
};
