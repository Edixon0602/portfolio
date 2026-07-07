import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight } from 'lucide-react';

interface EntranceLoaderProps {
  onEnter: () => void;
}

export const EntranceLoader: React.FC<EntranceLoaderProps> = ({ onEnter }) => {
  const { t } = useLanguage();
  const [clicked, setClicked] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setCoords({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const handleStart = () => {
    setClicked(true);
    setTimeout(() => {
      onEnter();
    }, 850); // Matches transitions duration
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-all duration-700 ease-in-out ${
        clicked ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Visual glowing grid backdrops */}
      <div className="absolute inset-0 mesh-grid opacity-30 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-accent-lavender/10 blur-[130px] rounded-full pointer-events-none animate-pulse"></div>
      <div className="absolute top-1/3 left-1/3 w-[250px] h-[250px] bg-accent-mint/5 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Content wrapper */}
      <div className="relative z-10 text-center px-6 max-w-xl flex flex-col items-center">
        {/* Logo Icon details */}
        <div className="w-16 h-16 rounded-2xl bg-bg-secondary border border-white/10 flex items-center justify-center mb-8 shadow-2xl">
          <span className="text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-accent-mint to-accent-lavender">
            ED
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3">
          {t.loaderTitle}
        </h1>
        <p className="text-sm md:text-base text-text-muted mb-12 tracking-wide">
          {t.loaderMessage}
        </p>

        {/* Interactive spotlight button */}
        <button
          ref={buttonRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handleStart}
          className="relative px-8 py-4 bg-bg-secondary border border-white/10 rounded-full font-bold text-sm tracking-widest text-white uppercase overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:border-accent-mint/30 shadow-[0_10px_35px_rgba(0,0,0,0.5)] group active:scale-[0.98]"
        >
          {/* Spotlight tracking cursor */}
          <span
            className="absolute pointer-events-none rounded-full blur-xl transition-opacity duration-300 bg-accent-mint/30"
            style={{
              width: '120px',
              height: '120px',
              left: `${coords.x}px`,
              top: `${coords.y}px`,
              transform: 'translate(-50%, -50%)',
              opacity: isHovered ? 1 : 0,
            }}
          ></span>

          <span className="relative z-10 flex items-center gap-3">
            {t.loaderButton}
            <ArrowRight className="w-4 h-4 text-accent-mint transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </button>
      </div>

      {/* Decorative details */}
      <div className="absolute bottom-10 left-10 hidden md:flex items-center gap-2 text-xs text-text-muted">
        <span className="w-2 h-2 rounded-full bg-accent-mint animate-ping"></span>
        <span className="uppercase tracking-[0.2em]">Edixon Serrano</span>
      </div>

      <div className="absolute bottom-10 right-10 hidden md:block text-right text-xs text-text-muted tracking-widest uppercase">
        © {new Date().getFullYear()} / Web Developer
      </div>
    </div>
  );
};
