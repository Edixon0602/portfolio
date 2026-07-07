import React, { createContext, useContext, useState, type ReactNode } from 'react';

export type Language = 'es' | 'en';

export interface ProjectData {
  title: string;
  subtitle: string;
  detail: string;
  stack: string[];
}

export interface ExperienceData {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface TranslationSchema {
  navHome: string;
  navAbout: string;
  navExperience: string;
  navProjects: string;
  navContact: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBio: string;
  heroViewProjects: string;
  availableTag: string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutBio: string;
  experienceTitle: string;
  experienceSubtitle: string;
  projectsTitle: string;
  projectsSubtitle: string;
  bentoPhilosophyTitle: string;
  bentoPhilosophyQuote: string;
  bentoPhilosophyDesc: string;
  bentoSkillsTitle: string;
  bentoLocalTimeTitle: string;
  bentoCTAHead: string;
  bentoCTASub: string;
  bentoCTAButton: string;
  bentoBioXp: string;
  bentoBioIa: string;
  bentoBioPipelines: string;
  bentoSkillsLegend: string;
  loaderTitle: string;
  loaderMessage: string;
  loaderButton: string;
  socialsTitle: string;
  expCardViewBullets: string;
  expCardBackTitle: string;
  expCardBackFooter: string;
  projShowcaseDesc: string;
  projShowcasePoint1: string;
  projShowcasePoint2: string;
  projShowcasePoint3: string;
  projShowcaseFooter: string;
  navConsulting: string;
  consultingTitle: string;
  consultingSubtitle: string;
  consultingIntro: string;
  consultingModel1Title: string;
  consultingModel1Desc: string;
  consultingModel2Title: string;
  consultingModel2Desc: string;
  consultingCTABtn: string;
  consultingWhatsAppMsg: string;
  consultingLeadMagnetTitle: string;
  consultingLeadMagnetDesc: string;
  consultingLeadMagnetBtn: string;
  projects: ProjectData[];
  experience: ExperienceData[];
}

const translations: Record<Language, TranslationSchema> = {
  es: {
    navHome: 'Inicio',
    navAbout: 'Sobre Mí',
    navExperience: 'Experiencia',
    navProjects: 'Proyectos',
    navContact: 'Contacto',
    heroTitle: 'Construyendo sistemas automatizados y aplicaciones web de alto rendimiento.',
    heroSubtitle: 'Desarrollador Web especializado en automatización de procesos y soluciones full-stack.',
    heroBio: 'Con más de 6.5 años de experiencia, conecto el desarrollo frontend con arquitecturas backend robustas, integrando modelos de Inteligencia Artificial y pipelines autónomos para eliminar ineficiencias operativas.',
    heroViewProjects: 'Ver proyectos',
    availableTag: 'Valencia, Venezuela',
    aboutTitle: 'Sobre Mí',
    aboutSubtitle: 'CONÓCEME UN POCO MÁS',
    aboutBio: '¡Hola! Soy Edixon Serrano. A lo largo de mi trayectoria me he especializado en la creación de software robusto, escalable y con un fuerte enfoque en la automatización de procesos operativos. Me divierte resolver problemas lógicos complejos en el backend, diseñar APIs limpias y materializar interfaces web refinadas en el frontend. Fuera de las líneas de código, finjo ser un multiinstrumentista en entrenamiento: me encanta cantar (principalmente bajo la ducha) y le meto las manos a la guitarra, el bajo y el cuatro venezolano.',
    experienceTitle: 'Trayectoria',
    experienceSubtitle: 'EXPERIENCIA PROFESIONAL',
    projectsTitle: 'Proyectos',
    projectsSubtitle: 'CASOS DE ESTUDIO DESTACADOS',
    bentoPhilosophyTitle: 'ENFOQUE HUMANO',
    bentoPhilosophyQuote: 'Calma y resolución bajo presión.',
    bentoPhilosophyDesc: 'Me considero una persona resolutiva y paciente. Disfruto compartiendo mis conocimientos con otros desarrolladores y mantengo la cabeza fría y enfocada durante situaciones de estrés o incidentes técnicos.',
    bentoSkillsTitle: 'TECNOLOGÍAS CLAVE',
    bentoLocalTimeTitle: 'MI HORA LOCAL',
    bentoCTAHead: '¿TIENES UN DESAFÍO?',
    bentoCTASub: 'Hablemos de cómo optimizar tu producto.',
    bentoCTAButton: 'CONECTAR AHORA',
    bentoBioXp: '6.5+ AÑOS XP',
    bentoBioIa: 'INTEGRACIÓN DE IA',
    bentoBioPipelines: 'PIPELINES AUTÓNOMOS',
    bentoSkillsLegend: 'MENTA = FRONTEND • LAVANDA = BACKEND • GRIS = BBDD / DEVOPS',
    loaderTitle: 'EDIXON SERRANO',
    loaderMessage: 'Desarrollo Web & Automatización',
    loaderButton: 'ENTRAR AL ESPACIO',
    socialsTitle: 'CONÉCTATE CONMIGO',
    expCardViewBullets: 'Ver Logros',
    expCardBackTitle: 'Principales Logros / Highlights',
    expCardBackFooter: 'Activo / Full-Stack',
    projShowcaseDesc: 'Aquí tienes una selección de soluciones de software a medida, automatizaciones integradas con modelos de IA y pasarelas transaccionales construidas resolviendo desafíos técnicos complejos.',
    projShowcasePoint1: 'Integraciones Fullstack',
    projShowcasePoint2: 'Agentes de IA (DeepSeek)',
    projShowcasePoint3: 'APIs Customizadas',
    projShowcaseFooter: 'Proyecto Activo',
    projects: [
      {
        title: 'FlowBot',
        subtitle: 'Agente autónomo de captación y soporte omnicanal',
        stack: ['Laravel', 'N8N', 'Tailwind', 'Docker', 'DeepSeek LLM', 'Whisper API', 'Ollama'],
        detail: 'Construí un flujo conversacional inteligente integrando WhatsApp y correo electrónico alimentado por DeepSeek. Implementé Whisper para la transcripción y procesamiento contextual de audios, y Ollama para el análisis de imágenes adjuntas. Logré parametrizar las directivas del agente para eliminar alucinaciones y optimizar costos de tokens en consultas en tiempo real.'
      },
      {
        title: 'CompassionU',
        subtitle: 'Pasarela de pagos personalizada y suscripciones recurrentes',
        stack: ['PHP', 'WordPress', 'Clover API', 'WooCommerce Subscriptions'],
        detail: 'Ante la inoperabilidad del plugin oficial de Clover y su documentación inconclusa, desarrollé una integración nativa personalizada desde cero con WooCommerce Subscriptions. Diseñé y programé un frontend modular a medida que garantiza flujos transaccionales seguros y fluidos para suscripciones recurrentes.'
      },
      {
        title: 'DJB',
        subtitle: 'Rediseño y migración de base de datos legacy',
        stack: ['PHP', 'WordPress', 'MySQL'],
        detail: 'Lideré el rediseño integral y la migración masiva de una base de datos histórica sin perder posicionamiento SEO ni integridad de los datos.'
      },
      {
        title: 'Pavistamp',
        subtitle: 'Estructura modular para catálogo corporativo',
        stack: ['PHP', 'WordPress', 'Custom Post Types'],
        detail: 'Desarrollé un tema customizado robusto utilizando Custom Post Types y campos avanzados para permitir al cliente gestionar autónomamente un inventario masivo de productos.'
      }
    ],
    experience: [
      {
        role: 'Web Developer',
        company: 'Evolve Agency Group',
        period: '2022 - Abril 2026',
        bullets: [
          'Diseño y desarrollo de interfaces interactivas y modulares usando React y Tailwind CSS, garantizando fidelidad pixel-perfect respecto al diseño provisto.',
          'Construcción de arquitecturas backend escalables y APIs REST en Laravel y Node.js para soportar las soluciones a medida de múltiples clientes.',
          'Optimización avanzada de rendimiento en bases de datos y carga frontend, reduciendo métricas LCP de Core Web Vitals en más de un 40%.',
          'Desarrollo de herramientas de automatización interna para flujos de analíticas, integrando APIs de anuncios (Meta/Google Ads) y reduciendo el tiempo de generación de reportes semanales en un 80%.'
        ]
      },
      {
        role: 'Web Developer',
        company: 'Proyecto Online',
        period: '2021 - Mayo 2022',
        bullets: [
          'Desarrollo de módulos e integraciones backend personalizadas en WordPress/PHP y Django, extendiendo la funcionalidad de sitios corporativos y e-commerce.',
          'Maquetación responsiva e interactiva de landing pages orientadas a conversión, aplicando estándares de accesibilidad y SEO técnico.',
          'Creación de pipelines de sincronización automática que conectaban campañas de leads directamente con CRMs internos en tiempo real.'
        ]
      }
    ],
    navConsulting: 'Consultoría',
    consultingTitle: 'Consultoría de Software, Arquitectura & IA',
    consultingSubtitle: 'OPTIMIZA PROCESOS, ESCALA INFRAESTRUCTURA Y AUTOMATIZA TU NEGOCIO',
    consultingIntro: 'Te ayudo a resolver problemas complejos de rendimiento, diseñar arquitecturas de datos sólidas y conectar tus sistemas core (ERPs, CRMs, APIs) con flujos de automatización y modelos de Inteligencia Artificial.',
    consultingModel1Title: 'Diseño de Estrategia (Tú o tu equipo ejecutan)',
    consultingModel1Desc: 'Creamos la arquitectura técnica y definimos la hoja de ruta detallada para que tu equipo interno o desarrolladores de confianza realicen la implementación de forma segura y sin errores.',
    consultingModel2Title: 'Implementación Completa (Yo desarrollo por ti)',
    consultingModel2Desc: 'Si prefieres delegar todo el proceso o no cuentas con personal técnico en tu negocio, me encargo de programar, probar y desplegar la solución a medida lista para operar.',
    consultingCTABtn: 'Agenda una Sesión de Diagnóstico Gratis',
    consultingWhatsAppMsg: 'Hola Edixon, vengo de tu web. Me interesa agendar una sesión de diagnóstico para mi negocio.',
    consultingLeadMagnetTitle: 'Descarga la Guía de Arquitectura de IA',
    consultingLeadMagnetDesc: 'Aprende detalladamente cómo conectar modelos de Inteligencia Artificial a las bases de datos y sistemas de tu empresa sin quemar tu presupuesto.',
    consultingLeadMagnetBtn: 'Descargar Guía Gratuita (PDF)'
  },
  en: {
    navHome: 'Home',
    navAbout: 'About Me',
    navExperience: 'Experience',
    navProjects: 'Projects',
    navContact: 'Contact',
    heroTitle: 'Building automated systems & high-performance web applications.',
    heroSubtitle: 'Web Developer specializing in process automation and full-stack solutions.',
    heroBio: 'With over 6.5 years of experience, I connect frontend interfaces with robust backend architectures, integrating AI models and autonomous pipelines to eliminate operational inefficiencies.',
    heroViewProjects: 'View projects',
    availableTag: 'Valencia, Venezuela',
    aboutTitle: 'About Me',
    aboutSubtitle: 'A LITTLE MORE ABOUT ME',
    aboutBio: "Hello! I'm Edixon Serrano. Throughout my developer journey, I have specialized in building robust, scalable software with a strong emphasis on automating operational processes. I enjoy solving complex logic problems on the backend, designing clean APIs, and coding polished, interactive user interfaces on the frontend. Outside of the code editor, I play the part of a multi-instrumentalist in training: I love to sing (mostly in the shower) and I try my hand at the guitar, bass, and the Venezuelan cuatro.",
    experienceTitle: 'Pathways',
    experienceSubtitle: 'PROFESSIONAL EXPERIENCE',
    projectsTitle: 'Projects',
    projectsSubtitle: 'FEATURED CASE STUDIES',
    bentoPhilosophyTitle: 'HUMAN APPROACH',
    bentoPhilosophyQuote: 'Calmness and resolution under pressure.',
    bentoPhilosophyDesc: 'I am a highly analytical, patient problem-solver. I thrive when sharing knowledge with fellow developers and maintain a cool, focused head during high-stress deployments or technical incidents.',
    bentoSkillsTitle: 'KEY TECH STACK',
    bentoLocalTimeTitle: 'MY LOCAL TIME',
    bentoCTAHead: 'HAVE A CHALLENGE?',
    bentoCTASub: "Let's talk about optimizing your product.",
    bentoCTAButton: 'CONNECT NOW',
    bentoBioXp: '6.5+ YEARS XP',
    bentoBioIa: 'AI INTEGRATION',
    bentoBioPipelines: 'AUTONOMOUS PIPELINES',
    bentoSkillsLegend: 'MINT = FRONTEND • LAVENDER = BACKEND • GRAY = DATABASES / DEVOPS',
    loaderTitle: 'EDIXON SERRANO',
    loaderMessage: 'Web Development & Automation',
    loaderButton: 'ENTER THE SPACE',
    socialsTitle: 'CONNECT WITH ME',
    expCardViewBullets: 'View Details',
    expCardBackTitle: 'Key Accomplishments / Highlights',
    expCardBackFooter: 'Active / Full-Stack',
    projShowcaseDesc: 'Here is a selection of custom software solutions, AI-integrated automations, and transactional payment integrations built by solving complex technical challenges.',
    projShowcasePoint1: 'Fullstack Integrations',
    projShowcasePoint2: 'AI Agents (DeepSeek)',
    projShowcasePoint3: 'Custom Core APIs',
    projShowcaseFooter: 'Active Project',
    projects: [
      {
        title: 'FlowBot',
        subtitle: 'Autonomous omnichannel support and acquisition agent',
        stack: ['Laravel', 'N8N', 'Tailwind', 'Docker', 'DeepSeek LLM', 'Whisper API', 'Ollama'],
        detail: 'Built an intelligent conversational flow integrating WhatsApp and Email powered by DeepSeek. Implemented Whisper for audio message transcriptions and Ollama for computer-vision analysis on attachments. Parameterized prompt configurations to prevent hallucinations and optimize real-time token usage.'
      },
      {
        title: 'CompassionU',
        subtitle: 'Custom payment gateway and recurring subscription system',
        stack: ['PHP', 'WordPress', 'Clover API', 'WooCommerce Subscriptions'],
        detail: 'Overcoming a broken native Clover plugin and lacking documentation, I engineered a custom integration from scratch with WooCommerce Subscriptions. Designed and built a secure, custom frontend ensuring flawless transactional user flows for recurring subscribers.'
      },
      {
        title: 'DJB',
        subtitle: 'Redesign and legacy database migration',
        stack: ['PHP', 'WordPress', 'MySQL'],
        detail: 'Led the complete structural redesign and massive legacy data migration to a modernized system without compromising SEO rankings or data integrity.'
      },
      {
        title: 'Pavistamp',
        subtitle: 'Modular custom corporate catalog platform',
        stack: ['PHP', 'WordPress', 'Custom Post Types'],
        detail: 'Developed a robust custom theme utilizing Custom Post Types and advanced metadata structures, enabling the client to autonomously manage their corporate catalog.'
      }
    ],
    experience: [
      {
        role: 'Web Developer',
        company: 'Evolve Agency Group',
        period: '2022 - April 2026',
        bullets: [
          'Designed and developed modular interactive user interfaces using React and Tailwind CSS, ensuring pixel-perfect fidelity to design mockups.',
          'Built scalable backend architectures and REST APIs in Laravel and Node.js to power custom client solutions.',
          'Optimized database queries and frontend delivery speed, improving Core Web Vitals (LCP) by over 40%.',
          'Engineered internal automation tools for analytics pipelines, integrating advertising APIs (Meta/Google Ads) and reducing weekly reporting time by 80%.'
        ]
      },
      {
        role: 'Web Developer',
        company: 'Proyecto Online',
        period: '2021 - May 2022',
        bullets: [
          'Developed backend modules and custom integrations using WordPress/PHP and Django, extending corporate and e-commerce functionalities.',
          'Built responsive, high-converting landing pages applying accessibility standards and technical SEO optimization.',
          'Created real-time automated sync pipelines linking advertising leads directly into internal CRMs.'
        ]
      }
    ],
    navConsulting: 'Consulting',
    consultingTitle: 'Software, Architecture &amp; AI Consulting',
    consultingSubtitle: 'OPTIMIZE PROCESSES, SCALE INFRASTRUCTURE &amp; AUTOMATE YOUR BUSINESS',
    consultingIntro: 'I help you solve complex performance bottlenecks, design solid data architectures, and connect your core systems (ERPs, CRMs, APIs) with custom workflow automation and AI models.',
    consultingModel1Title: 'Strategy Design (Advisory &amp; Roadmap)',
    consultingModel1Desc: 'We design the technical architecture and define the clear technical roadmap so your internal team or trusted developers can execute the build securely and error-free.',
    consultingModel2Title: 'Bespoke Implementation (Done-For-You)',
    consultingModel2Desc: 'If you prefer to delegate the entire process or do not have an internal development team, I handle the programming, testing, and deploying of the custom solution.',
    consultingCTABtn: 'Schedule a Free Diagnostics Session',
    consultingWhatsAppMsg: 'Hi Edixon, I came from your website. I am interested in scheduling a free diagnostics session for my business.',
    consultingLeadMagnetTitle: 'Download the AI Architecture Guide',
    consultingLeadMagnetDesc: 'Learn in detail how to connect Artificial Intelligence models to your business databases and core systems without burning your budget.',
    consultingLeadMagnetBtn: 'Download Free Guide (PDF)'
  }
};

interface LanguageContextProps {
  language: Language;
  toggleLanguage: () => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const langParam = params.get('lang');
      if (langParam === 'es' || langParam === 'en') {
        return langParam as Language;
      }
    }
    return 'es'; // default
  });

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next: Language = prev === 'es' ? 'en' : 'es';
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', next);
        window.history.pushState({}, '', url.toString());
      }
      return next;
    });
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
