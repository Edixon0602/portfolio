import React from "react";
import { useLanguage } from "../context/LanguageContext";
import {
 Server,
 Cpu,
 MessageCircle,
 BookOpen,
 Settings,
 ArrowLeft,
 ArrowRight,
 Activity,
 Globe,
 Download,
} from "lucide-react";

interface ConsultingPageProps {
 onNavigate: (path: string) => void;
}

export const ConsultingPage: React.FC<ConsultingPageProps> = ({
 onNavigate,
}) => {
 const { t, language, toggleLanguage } = useLanguage();

 const phoneNumber = "584220990563";
 const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(t.consultingWhatsAppMsg)}`;

 // Consulting Pillars translations (generalist, not copy-pasted PDF tech notes)
 const pillars = [
  {
   icon: <Activity className="w-6 h-6 text-accent-mint" />,
   title:
    language === "es"
     ? "Auditorías Técnicas & Optimización"
     : "Technical Audits & Optimization",
   desc:
    language === "es"
     ? "Identificación de cuellos de botella de rendimiento, optimización de consultas a bases de datos, políticas de caché avanzadas y auditorías de velocidad para acelerar tus tiempos de respuesta."
     : "Identifying performance bottlenecks, database query optimization, advanced caching policies, and speed audits to dramatically reduce response times.",
  },
  {
   icon: <Server className="w-6 h-6 text-accent-lavender" />,
   title:
    language === "es"
     ? "Diseño de Arquitecturas & Escalabilidad"
     : "Systems Architecture & Scale",
   desc:
    language === "es"
     ? "Estructuración de servidores robustos y APIs rápidas. Diseño lógico de bases de datos seguras, contenedores aislados y configuraciones optimizadas para soportar alta concurrencia."
     : "Structuring robust servers and fast APIs. Logical design of secure databases, isolated containers, and optimized configurations to support high concurrency.",
  },
  {
   icon: <Cpu className="w-6 h-6 text-accent-mint" />,
   title:
    language === "es"
     ? "Automatizaciones & Flujos de IA"
     : "AI Integrations & Automations",
   desc:
    language === "es"
     ? "Conexión de APIs, webhooks y flujos de automatización para sincronizar datos en tiempo real entre tus sistemas core (CRMs, ERPs) e integrar pipelines de Inteligencia Artificial."
     : "Connecting APIs, webhooks, and automation workflows to sync real-time data between your core systems (CRMs, ERPs) and integrate secure Artificial Intelligence pipelines.",
  },
  {
   icon: <Settings className="w-6 h-6 text-accent-lavender" />,
   title:
    language === "es"
     ? "Optimización de Procesos & SOPs"
     : "Process Engineering & SOPs",
   desc:
    language === "es"
     ? "Mapeo de flujos operativos para detectar ineficiencias de negocio. Programación de herramientas internas a medida y redacción de guías técnicas claras para eliminar tareas manuales."
     : "Mapping operational workflows to identify business inefficiencies. Writing custom internal tools and clear technical playbooks to automate repetitive manual tasks.",
  },
 ];

 return (
  <div className="relative min-h-screen bg-black text-text-primary overflow-x-hidden pt-24 pb-16">
   {/* Background Grids & Radial Glow Blobs */}
   <div className="absolute inset-0 mesh-grid opacity-15 pointer-events-none"></div>
   <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-accent-lavender/5 blur-[120px] rounded-full pointer-events-none"></div>
   <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-accent-mint/5 blur-[120px] rounded-full pointer-events-none"></div>

   {/* Navigation Bar */}
   <nav className="fixed top-0 left-0 right-0 z-40 bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 py-4">
    <div className="max-w-6xl mx-auto flex items-center justify-between">
     <button
      onClick={() => onNavigate("/")}
      className="flex items-center gap-2 group text-left cursor-pointer bg-transparent border-0 p-0"
     >
      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-accent-mint transition-colors">
       <ArrowLeft className="w-4 h-4 text-accent-mint" />
      </div>
      <span className="text-xs uppercase font-mono tracking-widest text-white group-hover:text-white transition-colors">
       {language === "es" ? "Volver al Portafolio" : "Back to Portfolio"}
      </span>
     </button>

     <div className="flex items-center gap-6">
      <button
       onClick={toggleLanguage}
       className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full hover:border-accent-lavender hover:text-accent-lavender transition-all text-xs font-mono bg-transparent cursor-pointer"
      >
       <Globe className="w-3.5 h-3.5" />
       {language === "es" ? "EN" : "ES"}
      </button>
     </div>
    </div>
   </nav>

   {/* Main Content Container */}
   <div className="max-w-6xl mx-auto px-6 relative z-10">
    {/* Hero Section */}
    <div className="text-center max-w-3xl mx-auto mt-12 mb-20">
     <span className="text-xs uppercase tracking-[0.25em] text-accent-mint font-mono block mb-4">
      {t.consultingSubtitle}
     </span>
     <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
      {language === "es" ? (
       <>
        Consultoría de Software, <br />
        <span className="italic-serif text-accent-lavender">
         Arquitectura &amp; IA
        </span>
        .
       </>
      ) : (
       <>
        Software, Architecture <br />
        <span className="italic-serif text-accent-lavender">
         &amp; AI Consulting
        </span>
        .
       </>
      )}
     </h1>
     <p className="mt-8 text-base md:text-lg text-white leading-relaxed font-light">
      {t.consultingIntro}
     </p>
    </div>

    {/* Pillars Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
     {pillars.map((pillar, idx) => (
      <div
       key={idx}
       className="bento-card p-8 hover:border-white/10 transition-colors flex flex-col justify-start"
      >
       <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
        {pillar.icon}
       </div>
       <h3 className="text-xl font-bold text-white mb-3">{pillar.title}</h3>
       <p className="text-sm text-white leading-relaxed font-light">
        {pillar.desc}
       </p>
      </div>
     ))}
    </div>

    {/* Section: Consulting Modalities (The Two Paths) */}
    <div className="text-center max-w-2xl mx-auto mb-12">
     <h2 className="text-3xl font-bold text-white">
      {language === "es" ? "Cómo Trabajamos" : "How We Collaborate"}
     </h2>
     <p className="text-sm text-white mt-3 font-light">
      {language === "es"
       ? "Diseño el plan según las necesidades de tu empresa y el tamaño de tu equipo."
       : "I build the roadmap based on your team size and operational needs."}
     </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 max-w-4xl mx-auto">
     {/* Path 1: Audit & Advisory */}
     <div className="bento-card p-8 flex flex-col justify-between hover:border-accent-mint/30 transition-colors group">
      <div>
       <div className="w-12 h-12 rounded-xl bg-accent-mint/10 border border-accent-mint/20 flex items-center justify-center text-accent-mint mb-6 group-hover:scale-105 transition-transform">
        <BookOpen className="w-5 h-5" />
       </div>
       <h3 className="text-2xl font-bold text-white mb-4">
        {t.consultingModel1Title}
       </h3>
       <p className="text-sm text-white leading-relaxed font-light">
        {t.consultingModel1Desc}
       </p>
      </div>
      <div className="flex items-center gap-2 text-xs font-mono text-accent-mint uppercase tracking-wider mt-8">
       {language === "es"
        ? "Tú ejecutas (o tu equipo)"
        : "DIY / Strategy Roadmap"}
       <ArrowRight className="w-3.5 h-3.5" />
      </div>
     </div>

     {/* Path 2: Done-For-You Implementation */}
     <div className="bento-card p-8 flex flex-col justify-between hover:border-accent-lavender/30 transition-colors group">
      <div>
       <div className="w-12 h-12 rounded-xl bg-accent-lavender/10 border border-accent-lavender/20 flex items-center justify-center text-accent-lavender mb-6 group-hover:scale-105 transition-transform">
        <Cpu className="w-5 h-5" />
       </div>
       <h3 className="text-2xl font-bold text-white mb-4">
        {t.consultingModel2Title}
       </h3>
       <p className="text-sm text-white leading-relaxed font-light">
        {t.consultingModel2Desc}
       </p>
      </div>
      <div className="flex items-center gap-2 text-xs font-mono text-accent-lavender uppercase tracking-wider mt-8">
       {language === "es"
        ? "Yo lo programo por ti"
        : "Done-For-You Development"}
       <ArrowRight className="w-3.5 h-3.5" />
      </div>
     </div>
    </div>

    {/* Lead Magnet CTA Card */}
    <div className="bento-card p-8 md:p-12 text-center max-w-3xl mx-auto border-accent-mint/30 relative overflow-hidden group">
     <div className="absolute -top-12 -right-12 w-40 h-40 bg-accent-mint/5 blur-[80px] rounded-full group-hover:bg-accent-mint/10 transition-colors"></div>
     <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-accent-lavender/5 blur-[80px] rounded-full group-hover:bg-accent-lavender/10 transition-colors"></div>

     <div className="relative z-10">
      <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
       {language === "es"
        ? "¿Hablamos de tu infraestructura?"
        : "Let's review your infrastructure"}
      </h3>
      <p className="text-sm text-white max-w-xl mx-auto mb-8 font-light">
       {language === "es"
        ? "Evita errores costosos en bases de datos o automatizaciones mal estructuradas. Agendemos una sesión de diagnóstico inicial de 30 minutos sin costos."
        : "Avoid costly mistakes on database schemas or poorly structured automations. Let's schedule a free 30-minute initial diagnostics call."}
      </p>

      <a
       href={whatsappUrl}
       target="_blank"
       rel="noopener noreferrer"
       className="inline-flex items-center gap-2.5 px-8 py-4 bg-accent-mint text-black font-bold text-xs uppercase tracking-wider rounded-full hover:scale-105 transition-all shadow-[0_5px_20px_rgba(0,245,195,0.3)] hover:shadow-[0_8px_25px_rgba(0,245,195,0.4)]"
      >
       <MessageCircle className="w-4 h-4 fill-black" />
       {t.consultingCTABtn}
      </a>
     </div>
    </div>

    {/* PDF Download Lead Magnet Card */}
    <div className="bento-card p-8 md:p-12 text-center max-w-3xl mx-auto border-accent-lavender/30 relative overflow-hidden group mt-12">
     <div className="absolute -top-12 -right-12 w-40 h-40 bg-accent-lavender/5 blur-[80px] rounded-full group-hover:bg-accent-lavender/10 transition-colors"></div>
     <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-accent-mint/5 blur-[80px] rounded-full group-hover:bg-accent-mint/10 transition-colors"></div>
     
     <div className="relative z-10">
      <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
       {t.consultingLeadMagnetTitle}
      </h3>
      <p className="text-sm text-white max-w-xl mx-auto mb-8 font-light">
       {t.consultingLeadMagnetDesc}
      </p>

      <a
       href="/Guia_Entrenamiento_IA.pdf"
       download="Guia_Entrenamiento_IA.pdf"
       className="inline-flex items-center gap-2.5 px-8 py-4 bg-accent-lavender text-black font-bold text-xs uppercase tracking-wider rounded-full hover:scale-105 transition-all shadow-[0_5px_20px_rgba(194,164,255,0.3)] hover:shadow-[0_8px_25px_rgba(194,164,255,0.4)]"
      >
       <Download className="w-4 h-4 text-black" />
       {t.consultingLeadMagnetBtn}
      </a>
     </div>
    </div>

   </div>
  </div>
 );
};
