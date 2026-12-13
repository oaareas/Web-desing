export type Locale = "es" | "en";

export interface LocalizedText {
  es: string;
  en: string;
}

/**
 * Helper to resolve localized copy from a bilingual object.
 */
export function t(copy: LocalizedText, locale: Locale): string {
  return copy[locale];
}

export const siteCopy = {
  brand: {
    name: "Vértice Studio",
    tagline: {
      es: "Arquitectura Web, Diseño UI/UX & Ingeniería Digital",
      en: "Web Architecture, UI/UX Design & Digital Engineering",
    },
  },
  nav: {
    home: { es: "Inicio", en: "Home" },
    portfolio: { es: "Portafolio", en: "Portfolio" },
    services: { es: "Servicios", en: "Services" },
    studio: { es: "Estudio", en: "Studio" },
    contact: { es: "Contacto", en: "Contact" },
    cta: { es: "Iniciar proyecto", en: "Start a project" },
  },
  hero: {
    eyebrow: {
      es: "ESTUDIO DE DISEÑO WEB Y PRODUCTO DIGITAL",
      en: "WEB DESIGN & DIGITAL PRODUCT STUDIO",
    },
    titleStart: {
      es: "Diseñamos plataformas web con",
      en: "We craft web platforms with",
    },
    titleAccent: {
      es: "precisión editorial y rigor técnico.",
      en: "editorial precision and technical rigor.",
    },
    subtitle: {
      es: "Ayudamos a empresas, cooperativas, fondos financieros y marcas profesionales a proyectar autoridad mediante sitios web rápidos, arquitecturas claras y experiencias digitales memorables.",
      en: "We partner with companies, cooperatives, financial funds, and professional leaders to project authority through fast websites, clear architecture, and memorable digital experiences.",
    },
    primaryCta: {
      es: "Explorar portafolio",
      en: "Explore portfolio",
    },
    secondaryCta: {
      es: "Solicitar propuesta",
      en: "Request a proposal",
    },
    metrics: [
      {
        value: "5",
        label: {
          es: "Sectores reales activos en producción",
          en: "Real client sectors live in production",
        },
      },
      {
        value: "ES / EN",
        label: {
          es: "Arquitectura bilingüe para mercados globales",
          en: "Bilingual architecture for global audiences",
        },
      },
      {
        value: "100%",
        label: {
          es: "Sitios optimizados, accesibles y responsive",
          en: "Speed-tuned, accessible, responsive builds",
        },
      },
    ],
  },
  capabilities: {
    eyebrow: { es: "DISCIPLINAS", en: "DISCIPLINES" },
    items: [
      { es: "Diseño Web Corporativo", en: "Corporate Web Design" },
      { es: "Portales de Asociados & UX", en: "Member Portals & UX" },
      { es: "Arquitectura de Información", en: "Information Architecture" },
      { es: "Desarrollo Next.js", en: "Next.js Engineering" },
      { es: "Marca Personal & Editorial", en: "Personal Brand & Editorial" },
      { es: "SEO Técnico & Velocidad", en: "Technical SEO & Speed" },
    ],
  },
  featuredWork: {
    eyebrow: { es: "PORTAFOLIO REAL EN PRODUCCIÓN", en: "LIVE PRODUCTION WORK" },
    title: {
      es: "Proyectos reales diseñados para convertir percepción en confianza.",
      en: "Real-world projects engineered to turn perception into trust.",
    },
    viewAll: {
      es: "Ver todos los casos de estudio",
      en: "View all case studies",
    },
    viewCase: {
      es: "Explorar caso",
      en: "Explore case",
    },
  },
  servicesSection: {
    eyebrow: { es: "CAPACIDADES INTEGRALES", en: "END-TO-END CAPABILITIES" },
    title: {
      es: "De la estrategia de marca al despliegue en producción.",
      en: "From brand strategy to production deployment.",
    },
    subtitle: {
      es: "Cada proyecto combina investigación UX, dirección de arte sobria y arquitectura frontend de primer nivel.",
      en: "Every engagement combines UX research, restrained art direction, and first-class frontend architecture.",
    },
    exploreServices: {
      es: "Ver detalle de servicios y modalidades",
      en: "View full services & engagement models",
    },
  },
  process: {
    eyebrow: { es: "METODOLOGÍA", en: "METHODOLOGY" },
    title: {
      es: "Un proceso estructurado, transparente y sin fricciones.",
      en: "A structured, transparent, frictionless process.",
    },
    steps: [
      {
        num: "01",
        title: { es: "Descubrimiento y Auditoría", en: "Discovery & Audit" },
        description: {
          es: "Analizamos objetivos de negocio, audiencia, posicionamiento competitivo y arquitectura de información actual.",
          en: "We align on business objectives, target audience, competitive positioning, and current information architecture.",
        },
      },
      {
        num: "02",
        title: { es: "Arquitectura y Dirección Visual", en: "Architecture & Visual Direction" },
        description: {
          es: "Definimos wireframes estratégicos, sistema tipográfico, tokens de color y prototipos interactivos de alta fidelidad.",
          en: "We craft strategic wireframes, typographic hierarchy, color tokens, and high-fidelity interactive prototypes.",
        },
      },
      {
        num: "03",
        title: { es: "Ingeniería Frontend y CMS", en: "Frontend & CMS Engineering" },
        description: {
          es: "Construimos interfaces modulares en Next.js y TypeScript optimizadas para accesibilidad WCAG, SEO y respuesta instantánea.",
          en: "We build modular interfaces in Next.js and TypeScript tuned for WCAG accessibility, SEO, and instant responsiveness.",
        },
      },
      {
        num: "04",
        title: { es: "Control de Calidad y Evolución", en: "QA & Continuous Evolution" },
        description: {
          es: "Validamos rendimiento multi-dispositivo, analítica de conversión y entregamos documentación completa para tu equipo.",
          en: "We validate cross-device performance, conversion analytics, and hand over comprehensive documentation for your team.",
        },
      },
    ],
  },
  sectorsOverview: {
    eyebrow: { es: "EXPERIENCIA MULTISECTORIAL", en: "CROSS-SECTOR EXPERIENCE" },
    title: {
      es: "Soluciones web adaptadas a la naturaleza de cada industria.",
      en: "Web solutions tailored to the nuances of each industry.",
    },
    items: [
      {
        sector: { es: "Servicios Migratorios & Legales", en: "Immigration & Corporate Services" },
        detail: {
          es: "Estructuración clara de trámites, portafolios de visas, presencia binacional y cumplimiento informativo.",
          en: "Clear structuring of filing pathways, visa portfolios, binational presence, and transparent disclaimers.",
        },
      },
      {
        sector: { es: "Finanzas Solidarias & Cooperativas", en: "Solidarity Finance & Cooperatives" },
        detail: {
          es: "Portales institucionales de alta confianza con acceso seguro al Portal del Asociado y rutas de servicio.",
          en: "High-trust institutional portals with secure Member Portal routing and public-service clarity.",
        },
      },
      {
        sector: { es: "Turismo, Ciencia & Marca Personal", en: "Tourism, Science & Personal Brands" },
        detail: {
          es: "Experiencias editoriales limpias que ordenan guías de destino, publicaciones académicas y divulgación.",
          en: "Clean editorial experiences organizing destination guides, scientific publications, and public outreach.",
        },
      },
    ],
  },
  ctaBanner: {
    eyebrow: { es: "PRÓXIMO PROYECTO", en: "NEXT PROJECT" },
    title: {
      es: "¿Listo para elevar el estándar digital de tu organización?",
      en: "Ready to elevate your organization's digital standard?",
    },
    subtitle: {
      es: "Cuéntanos sobre tus objetivos y recibe una hoja de ruta técnica y creativa en menos de 48 horas hábiles.",
      en: "Tell us about your goals and receive a tailored technical and creative roadmap within 48 business hours.",
    },
    button: {
      es: "Agendar diagnóstico / Enviar brief",
      en: "Schedule discovery / Send brief",
    },
  },
  footer: {
    description: {
      es: "Estudio independiente especializado en diseño web corporativo, sistemas UI/UX y desarrollo frontend de alto rendimiento.",
      en: "Independent studio specializing in corporate web design, UI/UX systems, and high-performance frontend engineering.",
    },
    navigationTitle: { es: "Navegación", en: "Navigation" },
    servicesTitle: { es: "Especialidades", en: "Specialties" },
    contactTitle: { es: "Contacto directo", en: "Direct Contact" },
    locations: {
      es: "Colombia · EE. UU. · Remoto Global",
      en: "Colombia · USA · Global Remote",
    },
    copyright: {
      es: "Todos los derechos reservados.",
      en: "All rights reserved.",
    },
  },
} as const;
