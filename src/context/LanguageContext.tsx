import React, { createContext, useContext, useState, type ReactNode } from 'react';

export type Language = 'es' | 'en';

export interface ProjectData {
  title: string;
  subtitle: string;
  detail: string;
  stack: string[];
  link?: string;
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
  projShowcaseViewLink: string;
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
    heroTitle: 'Construyo software robusto y automatizo procesos operativos.',
    heroSubtitle: 'Desarrollador Full-Stack especializado en WordPress Avanzado, Laravel y automatización.',
    heroBio: 'Transformo tareas manuales en flujos de trabajo autónomos y diseño arquitecturas web que escalan. Integro sistemas complejos (CRMs, pasarelas de pago, IA) para que los negocios operen de forma eficiente.',
    heroViewProjects: 'Ver Trabajo',
    availableTag: 'Valencia, Venezuela',
    aboutTitle: 'Sobre Mí',
    aboutSubtitle: 'CONÓCEME UN POCO MÁS',
    aboutBio: 'Soy Edixon Serrano, un desarrollador que disfruta resolviendo problemas de negocio a través de la tecnología. Me especializo en arquitecturas backend sólidas (PHP/Laravel) y poseo un profundo dominio de WordPress (desarrollo de temas/plugins a medida, manipulación de hooks y estructuras complejas con ACF Pro). Mi verdadero superpoder es la automatización: conecto APIs, bases de datos y modelos de IA para eliminar la fricción operativa. Cuando no estoy escribiendo código, estoy intentando dominar la guitarra, el bajo o el cuatro venezolano (con distintos niveles de éxito).',
    experienceTitle: 'Trayectoria',
    experienceSubtitle: 'EXPERIENCIA PROFESIONAL',
    projectsTitle: 'Proyectos',
    projectsSubtitle: 'CASOS DE ESTUDIO DESTACADOS',
    bentoPhilosophyTitle: 'ENFOQUE HUMANO',
    bentoPhilosophyQuote: 'Resolución de problemas con cabeza fría.',
    bentoPhilosophyDesc: 'Soy metódico, paciente y altamente analítico. Mantengo la calma durante incidentes críticos y disfruto aportando claridad técnica a problemas de negocio complejos.',
    bentoSkillsTitle: 'TECNOLOGÍAS CLAVE',
    bentoLocalTimeTitle: 'MI HORA LOCAL',
    bentoCTAHead: '¿TIENES UN DESAFÍO?',
    bentoCTASub: 'Hablemos sobre tu próximo proyecto.',
    bentoCTAButton: 'INICIAR PROYECTO',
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
    projShowcaseViewLink: 'Ver Proyecto',
    projects: [
      {
        title: 'FlowBot',
        subtitle: 'Agente autónomo de captación y soporte omnicanal',
        stack: ['Laravel', 'N8N', 'Tailwind', 'Docker', 'DeepSeek LLM', 'Whisper API', 'Ollama'],
        detail: 'Construí un flujo conversacional inteligente integrando WhatsApp y correo electrónico alimentado por DeepSeek. Implementé Whisper para la transcripción y procesamiento contextual de audios, y Ollama para el análisis de imágenes adjuntas. Logré parametrizar las directivas del agente para eliminar alucinaciones y optimizar costos de tokens en consultas en tiempo real.',
        link: 'https://flowbot.nevox.pro'
      },
      {
        title: 'CompassionU',
        subtitle: 'Pasarela de pagos personalizada y suscripciones recurrentes',
        stack: ['PHP', 'WordPress', 'Clover API', 'WooCommerce Subscriptions'],
        detail: 'Ante la inoperabilidad del plugin oficial de Clover y su documentación inconclusa, desarrollé una integración nativa personalizada desde cero con WooCommerce Subscriptions utilizando hooks de WordPress. Diseñé y programé un frontend modular a medida que garantiza flujos transaccionales seguros y fluidos para suscripciones recurrentes.',
        link: 'https://compassionu.app/'
      },
      {
        title: 'DJB',
        subtitle: 'Rediseño y migración de base de datos legacy',
        stack: ['PHP', 'WordPress', 'MySQL'],
        detail: 'Lideré el rediseño integral y la migración masiva de una base de datos histórica sin perder posicionamiento SEO ni integridad de los datos, construyendo un tema a medida desde cero.',
        link: 'https://djb.com'
      },
      {
        title: 'Pavistamp',
        subtitle: 'Estructura modular para catálogo corporativo',
        stack: ['PHP', 'WordPress', 'Custom Post Types', 'ACF Pro'],
        detail: 'Desarrollé un tema customizado robusto en WordPress utilizando Custom Post Types y campos avanzados (ACF Pro) para permitir al cliente gestionar autónomamente un inventario masivo de productos sin depender de builders genéricos.',
        link: 'https://pavistamp.com'
      },
      {
        title: 'Malabar Ingredients',
        subtitle: 'E-commerce B2B/B2C y catálogo mayorista a medida',
        stack: ['PHP', 'WordPress', 'WooCommerce', 'B2B Wholesale'],
        detail: 'Desarrollo de plataforma e-commerce híbrida con WooCommerce, integrando flujos de compra especializados para mayoristas y clientes finales. Implementé un tema personalizado enfocado en alto rendimiento y optimización de conversión.',
        link: 'https://malabaringredients.com/'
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
          'Desarrollo de módulos e integraciones backend personalizadas en WordPress/PHP, con dominio profundo de hooks, creación de plugins a medida y estructuras complejas con ACF.',
          'Maquetación responsiva e interactiva de landing pages orientadas a conversión, aplicando estándares de accesibilidad y SEO técnico en temas personalizados.',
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
    heroTitle: 'I build robust software and automate B2B operations.',
    heroSubtitle: 'Full-Stack Developer specializing in Advanced WordPress, Laravel, and automation.',
    heroBio: 'I transform manual processes into autonomous pipelines and design web architectures that scale. I connect complex systems (CRMs, payment gateways, AI models) to make businesses run efficiently.',
    heroViewProjects: 'View Work',
    availableTag: 'Valencia, Venezuela',
    aboutTitle: 'About Me',
    aboutSubtitle: 'A LITTLE MORE ABOUT ME',
    aboutBio: "I'm Edixon Serrano, a developer who loves solving business problems through technology. I specialize in solid backend architectures (PHP/Laravel) and possess deep expertise in WordPress (custom theme/plugin development, advanced hook manipulation, and complex data structures using ACF Pro). My true superpower is automation: I wire together APIs, databases, and AI models to eliminate operational friction. When I'm not writing code, I'm trying to master the guitar, bass, or the Venezuelan cuatro (with varying degrees of success).",
    experienceTitle: 'Pathways',
    experienceSubtitle: 'PROFESSIONAL EXPERIENCE',
    projectsTitle: 'Projects',
    projectsSubtitle: 'FEATURED CASE STUDIES',
    bentoPhilosophyTitle: 'HUMAN APPROACH',
    bentoPhilosophyQuote: 'Clear-headed problem solving.',
    bentoPhilosophyDesc: 'I am highly analytical, patient, and methodical. I stay calm during critical incidents and enjoy bringing technical clarity to complex business challenges.',
    bentoSkillsTitle: 'KEY TECH STACK',
    bentoLocalTimeTitle: 'MY LOCAL TIME',
    bentoCTAHead: 'HAVE A CHALLENGE?',
    bentoCTASub: "Let's talk about your next project.",
    bentoCTAButton: 'START A PROJECT',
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
    projShowcaseViewLink: 'View Project',
    projects: [
      {
        title: 'FlowBot',
        subtitle: 'Autonomous omnichannel support and acquisition agent',
        stack: ['Laravel', 'N8N', 'Tailwind', 'Docker', 'DeepSeek LLM', 'Whisper API', 'Ollama'],
        detail: 'Built an intelligent conversational flow integrating WhatsApp and Email powered by DeepSeek. Implemented Whisper for audio message transcriptions and Ollama for computer-vision analysis on attachments. Parameterized prompt configurations to prevent hallucinations and optimize real-time token usage.',
        link: 'https://flowbot.nevox.pro'
      },
      {
        title: 'CompassionU',
        subtitle: 'Custom payment gateway and recurring subscription system',
        stack: ['PHP', 'WordPress', 'Clover API', 'WooCommerce Subscriptions'],
        detail: 'Overcoming a broken native Clover plugin and lacking documentation, I engineered a custom integration from scratch with WooCommerce Subscriptions using advanced WordPress hooks. Designed and built a secure, custom frontend ensuring flawless transactional user flows for recurring subscribers.',
        link: 'https://compassionu.app/'
      },
      {
        title: 'DJB',
        subtitle: 'Redesign and legacy database migration',
        stack: ['PHP', 'WordPress', 'MySQL'],
        detail: 'Led the complete structural redesign and massive legacy data migration to a modernized system without compromising SEO rankings or data integrity, building a bespoke theme from scratch.',
        link: 'https://djb.com'
      },
      {
        title: 'Pavistamp',
        subtitle: 'Modular custom corporate catalog platform',
        stack: ['PHP', 'WordPress', 'Custom Post Types', 'ACF Pro'],
        detail: 'Developed a robust custom theme utilizing Custom Post Types and advanced metadata structures (ACF Pro), enabling the client to autonomously manage their massive corporate catalog without relying on generic page builders.',
        link: 'https://pavistamp.com'
      },
      {
        title: 'Malabar Ingredients',
        subtitle: 'B2B/B2C E-commerce and custom wholesale catalog',
        stack: ['PHP', 'WordPress', 'WooCommerce', 'B2B Wholesale'],
        detail: 'Engineered a hybrid B2B/B2C e-commerce platform using WooCommerce, integrating specialized purchasing flows for wholesale clients. Built a custom theme deeply focused on high performance and conversion optimization.',
        link: 'https://malabaringredients.com/'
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
          'Developed custom backend modules and integrations using WordPress/PHP, with deep expertise in hooks, custom plugin development, and complex data modeling with ACF.',
          'Built responsive, high-converting landing pages applying accessibility standards and technical SEO optimization in completely bespoke themes.',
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
