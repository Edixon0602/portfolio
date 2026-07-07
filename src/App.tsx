import React, { useState, useEffect } from "react";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { EntranceLoader } from "./components/EntranceLoader";
import { BentoGrid } from "./components/BentoGrid";
import { Card3D } from "./components/Card3D";
import { ProjectShowcase } from "./components/ProjectShowcase";
import { Globe, ArrowDown } from "lucide-react";
import { InteractiveCanvas } from "./components/InteractiveCanvas";
import { ConsultingPage } from "./components/ConsultingPage";

const MainLayout: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
 const { t, language, toggleLanguage } = useLanguage();
 const [loaderEnded, setLoaderEnded] = useState(false);

 return (
  <div className="relative min-h-screen bg-black text-text-primary overflow-x-hidden">
   {/* 1. Entrance Loader Transition */}
   {!loaderEnded && <EntranceLoader onEnter={() => setLoaderEnded(true)} />}

   {/* Main Container */}
   <div
    className={`transition-all duration-1000 ${loaderEnded ? "opacity-100" : "opacity-0 pointer-events-none"}`}
   >
    {/* Background Grids & Radial Glow Blobs */}
    <div className="absolute inset-0 mesh-grid opacity-15 pointer-events-none"></div>
    <div className="absolute top-[10%] left-[-10%] w-[600px] h-[600px] bg-accent-lavender/5 blur-[150px] rounded-full pointer-events-none"></div>
    <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-accent-mint/5 blur-[150px] rounded-full pointer-events-none"></div>
    <div className="absolute bottom-[10%] left-[20%] w-[600px] h-[600px] bg-accent-lavender/5 blur-[150px] rounded-full pointer-events-none"></div>

    {/* 2. Navigation Bar */}
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 py-4">
     <div className="max-w-6xl mx-auto flex items-center justify-between">
      <a href="#home" className="flex items-center gap-2 group">
       <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent-mint transition-colors">
        <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-mint to-accent-lavender">
         ED
        </span>
       </div>
       <span className="text-xs uppercase font-mono tracking-widest text-text-muted group-hover:text-white transition-colors">
        Edixon Serrano
       </span>
      </a>

      <div className="flex items-center gap-6">
       <div className="hidden sm:flex items-center gap-6 text-xs uppercase font-mono tracking-wider">
        <a
         href="#about"
         className="text-text-muted hover:text-accent-mint transition-colors"
        >
         {t.navAbout}
        </a>
        <a
         href="#experience"
         className="text-text-muted hover:text-accent-mint transition-colors"
        >
         {t.navExperience}
        </a>
        <a
         href="#projects"
         className="text-text-muted hover:text-accent-mint transition-colors"
        >
         {t.navProjects}
        </a>
        <button
         onClick={() => onNavigate("/consultoria")}
         className="text-text-muted hover:text-accent-mint transition-colors bg-transparent border-0 cursor-pointer p-0 font-mono text-xs uppercase tracking-wider"
        >
         {t.navConsulting}
        </button>
       </div>

       {/* Language Switch button */}
       <button
        onClick={toggleLanguage}
        className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full hover:border-accent-lavender hover:text-accent-lavender transition-all text-xs font-mono"
       >
        <Globe className="w-3.5 h-3.5" />
        {language === "es" ? "EN" : "ES"}
       </button>
      </div>
     </div>
    </nav>

    {/* 3. Hero / Intro Section */}
    <header
     id="home"
     className="relative min-h-[90vh] flex flex-col justify-center pt-24 pb-12"
    >
      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Text content */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
           {language === "es" ? (
            <>
             Construyendo sistemas automatizados y webs de <br />
             <span className="italic-serif text-accent-lavender">
              alto rendimiento
             </span>
             .
            </>
           ) : (
            <>
             Building automated systems & high-performance <br />
             <span className="italic-serif text-accent-lavender">
              web applications
             </span>
             .
            </>
           )}
          </h1>

          <p className="mt-6 text-base md:text-lg text-text-muted leading-relaxed max-w-xl">
           {t.heroSubtitle}
          </p>

          <div className="flex items-center gap-6 mt-10">
            <a
             href="#projects"
             className="flex items-center gap-2 text-xs font-mono uppercase text-white hover:text-accent-mint transition-colors group"
            >
             {t.heroViewProjects}
             <ArrowDown className="w-4 h-4 text-accent-mint transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </div>
        </div>

        {/* Right Column: High-Impact Process Automation Interactive Canvas */}
        <div className="lg:col-span-5 flex justify-center items-center relative h-[350px] lg:h-[400px] border border-white/5 bg-bg-secondary/20 rounded-3xl overflow-hidden shadow-2xl group">
          <div className="absolute inset-0 bg-gradient-to-tr from-accent-mint/5 to-accent-lavender/5 opacity-40 group-hover:opacity-60 transition-opacity"></div>
          <InteractiveCanvas />
        </div>

      </div>
    </header>

    {/* 4. Bento grid dashboard */}
    <section className="py-12">
     <BentoGrid />
    </section>

    {/* Sobre Mí Section */}
    <section
     id="about"
     className="max-w-6xl mx-auto px-6 py-24 border-t border-white/5"
    >
     <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
      {/* Image Column with Liquid Morphing and Glowing Ring */}
      <div className="md:col-span-5 flex justify-center relative">
       <div className="relative w-72 h-72 md:w-80 md:h-80 group">
        {/* Glow ring in background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-accent-mint to-accent-lavender opacity-20 blur-2xl rounded-full scale-95 group-hover:opacity-40 transition-opacity duration-500"></div>

        {/* Liquid picture container */}
        <div className="relative w-full h-full border border-white/10 bg-bg-secondary p-3 liquid-profile overflow-hidden flex items-center justify-center shadow-2xl">
         <img
          src="/edixon.png"
          alt="Edixon Serrano"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 animate-[morph_8s_ease-in-out_infinite]"
          style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%" }}
          onError={(e) => {
           e.currentTarget.style.display = "none";
           const parent = e.currentTarget.parentElement;
           if (parent) {
            const fallbackDiv = document.createElement("div");
            fallbackDiv.className =
             "w-full h-full flex flex-col items-center justify-center text-center p-4 bg-gradient-to-br from-bg-secondary to-black border border-white/5";
            fallbackDiv.style.borderRadius =
             "60% 40% 30% 70% / 60% 30% 70% 40%";
            fallbackDiv.innerHTML = `<span class="text-3xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-accent-mint to-accent-lavender">ES</span><p class="text-[10px] uppercase font-mono tracking-widest text-text-muted mt-2">Pon tu foto en /public/foto.jpg</p>`;
            parent.appendChild(fallbackDiv);
           }
          }}
         />
        </div>
       </div>
      </div>

      {/* Copy Text Column */}
      <div className="md:col-span-7">
       <span className="text-xs uppercase tracking-[0.25em] text-accent-mint font-mono block mb-3">
        {t.aboutSubtitle}
       </span>
       <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
        {language === "es" ? "Sobre" : "About"}{" "}
        <span className="italic-serif text-accent-lavender">
         {language === "es" ? "Mí" : "Me"}
        </span>
       </h2>
       <p className="text-base text-text-primary leading-relaxed mb-6 font-light">
        {t.aboutBio}
       </p>

       <div className="grid grid-cols-2 gap-6 mt-8 border-t border-white/5 pt-6 text-xs font-mono text-text-muted">
        <div>
         <h4 className="text-white uppercase tracking-wider mb-2 font-bold">
          Email
         </h4>
         <a
          href="mailto:serrano@sedev.nevox.pro"
          className="hover:text-accent-mint transition-colors"
         >
          serrano@sedev.nevox.pro
         </a>
        </div>
        <div>
         <h4 className="text-white uppercase tracking-wider mb-2 font-bold">
          LinkedIn
         </h4>
         <a
          href="https://www.linkedin.com/in/edixon-serrano"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent-mint transition-colors"
         >
          in/edixon-serrano
         </a>
        </div>
       </div>
      </div>
     </div>
    </section>

    {/* 5. Experience Section (Card3D) */}
    <section
     id="experience"
     className="max-w-6xl mx-auto px-6 py-20 border-t border-white/5"
    >
     <div className="text-center mb-16">
      <span className="text-xs uppercase tracking-[0.25em] text-accent-mint font-mono block mb-3">
       {t.experienceSubtitle}
      </span>
      <h2 className="text-4xl md:text-5xl font-extrabold text-white">
       Trayectoria{" "}
       <span className="italic-serif text-accent-lavender">Profesional</span>
      </h2>
     </div>

     <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {t.experience.map((exp, idx) => (
       <Card3D
        key={idx}
        role={exp.role}
        company={exp.company}
        period={exp.period}
        bullets={exp.bullets}
       />
      ))}
     </div>
    </section>

    {/* 6. Projects Showcase Section */}
    <section id="projects" className="border-t border-white/5">
     <ProjectShowcase />
    </section>

    {/* 7. Footer Section */}
    <footer className="border-t border-white/5 bg-bg-secondary/40 backdrop-blur-md py-16 px-6 relative z-10">
     <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex items-center gap-3">
       <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
        <span className="text-xs font-bold text-accent-mint">ED</span>
       </div>
       <p className="text-xs text-text-muted uppercase font-mono tracking-widest">
        Web Developer // Automation
       </p>
      </div>

      <div className="flex gap-6 text-text-muted text-xs font-mono uppercase">
       <a
        href="https://www.linkedin.com/in/edixon-serrano"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-accent-mint transition-colors"
       >
        LinkedIn
       </a>
       <a
        href="https://www.instagram.com/sedev06/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-accent-mint transition-colors"
       >
        Instagram
       </a>
       <a
        href="https://www.tiktok.com/@sedev06"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-accent-mint transition-colors"
       >
        TikTok
       </a>
       <a
        href="mailto:serrano@sedev.nevox.pro"
        className="hover:text-accent-mint transition-colors"
       >
        Email
       </a>
      </div>

      <p className="text-[10px] text-text-muted font-mono uppercase tracking-widest">
       © {new Date().getFullYear()} / Edixon Serrano
      </p>
     </div>
    </footer>
   </div>
  </div>
 );
};

const AppContent: React.FC = () => {
  const [path, setPath] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.pathname;
    }
    return "/";
  });

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (to: string) => {
    if (typeof window !== "undefined") {
      window.history.pushState({}, "", to);
      setPath(to);
      window.scrollTo(0, 0);
    }
  };

  if (path === "/consultoria" || path === "/consulting") {
    return <ConsultingPage onNavigate={navigate} />;
  }

  return <MainLayout onNavigate={navigate} />;
};

export default function App() {
 return (
  <LanguageProvider>
   <AppContent />
  </LanguageProvider>
 );
}
