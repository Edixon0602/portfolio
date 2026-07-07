import React, { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Clock, Compass, ArrowRight, Mail } from "lucide-react";

export const BentoGrid: React.FC = () => {
 const { t, language } = useLanguage();
 const [time, setTime] = useState("");

 // Clock updates dynamic local time
 useEffect(() => {
  const updateClock = () => {
   const now = new Date();
   // Formats using user's location offset
   const formatter = new Intl.DateTimeFormat(
    language === "es" ? "es-VE" : "en-US",
    {
     hour: "2-digit",
     minute: "2-digit",
     second: "2-digit",
     hour12: true,
    },
   );
   setTime(formatter.format(now));
  };

  updateClock();
  const interval = setInterval(updateClock, 1000);
  return () => clearInterval(interval);
 }, [language]);

  const skills = [
   { name: "TypeScript", cat: "frontend" },
   { name: "React / Next.js", cat: "frontend" },
   { name: "Astro", cat: "frontend" },
   { name: "HTML5 / CSS3", cat: "frontend" },
   { name: "Tailwind CSS", cat: "frontend" },
   { name: "PHP / Laravel", cat: "backend" },
   { name: "Node.js / Express", cat: "backend" },
   { name: "Python / FastAPI", cat: "backend" },
   { name: "WordPress / Gutenberg", cat: "backend" },
   { name: "n8n Automation", cat: "backend" },
   { name: "PostgreSQL", cat: "db" },
   { name: "MySQL", cat: "db" },
   { name: "Redis", cat: "db" },
   { name: "Docker", cat: "devops" },
   { name: "GitHub Actions", cat: "devops" },
   { name: "AWS Lightsail", cat: "devops" },
   { name: "Vercel", cat: "devops" },
  ];

 return (
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto px-6">
   {/* 1. Main Bio Card (col-span-2) */}
   <div className="bento-card md:col-span-2 p-8 flex flex-col justify-between min-h-[300px] relative overflow-hidden group">
    <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent-mint/5 blur-[80px] rounded-full group-hover:bg-accent-mint/10 transition-colors"></div>

    <div>
     <h2 className="text-3xl font-extrabold tracking-tight text-white mb-4">
      {language === "es" ? (
       <>
        Desarrollo Full-Stack & <br />
        <span className="italic-serif text-accent-lavender">
         Automatización
        </span>{" "}
        de procesos.
       </>
      ) : (
       <>
        Full-Stack Development & <br />
        Process{" "}
        <span className="italic-serif text-accent-lavender">Automation</span>.
       </>
      )}
     </h2>
     <p className="text-sm text-text-muted leading-relaxed max-w-md">
      {t.heroBio}
     </p>
    </div>

    <div className="flex items-center gap-4 text-xs text-text-muted font-mono mt-8 border-t border-white/5 pt-4">
     <span>{t.bentoBioXp}</span>
     <span>•</span>
     <span>{t.bentoBioIa}</span>
     <span>•</span>
     <span>{t.bentoBioPipelines}</span>
    </div>
   </div>

   {/* 2. Tech Stack Tag Cloud (col-span-2) */}
   <div className="bento-card md:col-span-2 p-8 flex flex-col justify-between min-h-[300px]">
    <div>
     <h3 className="text-xs tracking-widest text-text-muted uppercase font-mono mb-6">
      {t.bentoSkillsTitle}
     </h3>

     <div className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
       <span
        key={index}
        className={`text-xs px-3 py-1.5 rounded-full border font-mono transition-all hover:scale-105 cursor-default ${
         skill.cat === "frontend"
          ? "bg-accent-mint/5 border-accent-mint/20 text-accent-mint hover:border-accent-mint/40"
          : skill.cat === "backend"
            ? "bg-accent-lavender/5 border-accent-lavender/20 text-accent-lavender hover:border-accent-lavender/40"
            : "bg-white/5 border-white/10 text-text-primary hover:border-white/20"
        }`}
       >
        {skill.name}
       </span>
      ))}
     </div>
    </div>

    <div className="text-[10px] text-text-muted font-mono mt-6 flex justify-between">
     <span>{t.bentoSkillsLegend}</span>
    </div>
   </div>

   {/* 3. Dev Philosophy (col-span-1) */}
   <div className="bento-card p-6 flex flex-col justify-between min-h-[220px]">
    <div className="p-3 bg-white/5 rounded-2xl border border-white/10 w-fit text-text-muted">
     <Compass className="w-5 h-5" />
    </div>

    <div>
     <h4 className="text-xs text-text-muted uppercase font-mono tracking-widest mb-2 mt-4">
      {t.bentoPhilosophyTitle}
     </h4>
     <p className="text-sm font-semibold text-white mb-2 leading-snug">
      "{t.bentoPhilosophyQuote}"
     </p>
     <p className="text-xs text-text-muted leading-relaxed">
      {t.bentoPhilosophyDesc}
     </p>
    </div>
   </div>

   {/* 4. Local Time Card (col-span-1) */}
   <div className="bento-card p-6 flex flex-col justify-between min-h-[220px]">
    <div className="p-3 bg-accent-lavender/10 rounded-2xl border border-accent-lavender/20 w-fit text-accent-lavender">
     <Clock className="w-5 h-5" />
    </div>

    <div>
     <h4 className="text-xs text-text-muted uppercase font-mono tracking-widest mb-1">
      {t.bentoLocalTimeTitle}
     </h4>
     <div className="text-2xl font-bold text-accent-lavender font-mono">
      {time}
     </div>
     <p className="text-[10px] text-text-muted uppercase tracking-widest mt-2">
      GMT-4 / VEN
     </p>
    </div>
   </div>

   {/* 5. CTA Project Card / Calendar (col-span-2) */}
   <div className="bento-card md:col-span-2 p-8 flex flex-col justify-between min-h-[220px] relative overflow-hidden group">
    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent-mint/5 blur-[80px] rounded-full group-hover:bg-accent-mint/10 transition-colors"></div>

    <div>
     <h3 className="text-xs tracking-widest text-accent-mint uppercase font-mono mb-2">
      {t.bentoCTAHead}
     </h3>
     <p className="text-xl font-bold text-white max-w-sm">{t.bentoCTASub}</p>
    </div>

    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 border-t border-white/5 pt-4">
     {/* Social icons */}
     <div className="flex gap-3 text-text-muted">
      <a
       href="mailto:serrano@sedev.nevox.pro"
       className="hover:text-accent-mint transition-colors p-2 bg-white/5 rounded-full border border-white/5"
       title="Email"
      >
       <Mail className="w-4 h-4" />
      </a>
      <a
       href="https://www.linkedin.com/in/edixon-serrano"
       target="_blank"
       rel="noopener noreferrer"
       className="hover:text-accent-mint transition-colors p-2 bg-white/5 rounded-full border border-white/5"
       title="LinkedIn"
      >
       <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
       >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
       </svg>
      </a>
      <a
       href="https://www.instagram.com/sedev06/"
       target="_blank"
       rel="noopener noreferrer"
       className="hover:text-accent-mint transition-colors p-2 bg-white/5 rounded-full border border-white/5"
       title="Instagram"
      >
       <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
       >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
       </svg>
      </a>
      <a
       href="https://www.tiktok.com/@sedev06"
       target="_blank"
       rel="noopener noreferrer"
       className="hover:text-accent-mint transition-colors p-2 bg-white/5 rounded-full border border-white/5"
       title="TikTok"
      >
       <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
       >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
       </svg>
      </a>
     </div>

     <a
      href="mailto:serrano@sedev.nevox.pro"
      className="flex items-center gap-2 px-4 py-2 bg-accent-mint text-black font-bold text-xs uppercase tracking-wider rounded-full hover:scale-105 transition-all shadow-[0_5px_15px_rgba(0,245,195,0.2)]"
     >
      {t.bentoCTAButton}
      <ArrowRight className="w-3.5 h-3.5" />
     </a>
    </div>
   </div>
  </div>
 );
};
