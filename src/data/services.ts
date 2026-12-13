import { LocalizedText } from "@/lib/i18n";

export interface ServicePillar {
  id: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  idealFor: LocalizedText;
  deliverables: LocalizedText[];
  timeline: LocalizedText;
}

export interface EngagementModel {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  badge?: LocalizedText;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export const servicePillars: ServicePillar[] = [
  {
    id: "web-design",
    code: "01",
    title: {
      es: "Diseño Web Corporativo y Editorial",
      en: "Corporate & Editorial Web Design",
    },
    summary: {
      es: "Sitios web a medida diseñados para comunicar autoridad, claridad de propuesta de valor y conversión B2B o de marca premium.",
      en: "Bespoke websites designed to project authority, clarify your value proposition, and drive high-intent conversions.",
    },
    idealFor: {
      es: "Empresas en crecimiento, firmas de servicios, consultoras y marcas consolidadas.",
      en: "Growth-stage companies, advisory firms, and established corporate brands.",
    },
    deliverables: [
      { es: "Arquitectura de información y copy estructural", en: "Information architecture & structural copy" },
      { es: "Dirección de arte y diseño responsive completo", en: "Art direction & full responsive UI design" },
      { es: "Implementación en Next.js + TypeScript", en: "Next.js + TypeScript production build" },
      { es: "Optimización SEO técnico y analítica", en: "Technical SEO & analytics setup" },
    ],
    timeline: { es: "6 – 10 semanas", en: "6 – 10 weeks" },
  },
  {
    id: "ux-design-systems",
    code: "02",
    title: {
      es: "Diseño UX/UI y Sistemas de Diseño",
      en: "UX/UI Product & Design Systems",
    },
    summary: {
      es: "Interfaces de producto digital, aplicaciones SaaS y bibliotecas de componentes escalables que unifican diseño e ingeniería.",
      en: "Digital product interfaces, SaaS dashboards, and scalable component libraries that bridge design and engineering.",
    },
    idealFor: {
      es: "Equipos de producto, plataformas SaaS y organizaciones con múltiples activos digitales.",
      en: "Product teams, SaaS companies, and organizations managing multiple digital touchpoints.",
    },
    deliverables: [
      { es: "Auditoría heurística y flujos de usuario", en: "Heuristic UX audit & user journey mapping" },
      { es: "Tokens de diseño (tipografía, color, espaciado)", en: "Design tokens (type, color, spacing)" },
      { es: "Librería en Figma y componentes React", en: "Figma library & production React components" },
      { es: "Documentación de accesibilidad WCAG", en: "WCAG accessibility documentation" },
    ],
    timeline: { es: "4 – 12 semanas", en: "4 – 12 weeks" },
  },
  {
    id: "frontend-engineering",
    code: "03",
    title: {
      es: "Ingeniería Frontend y E-commerce Headless",
      en: "Frontend Engineering & Headless Commerce",
    },
    summary: {
      es: "Desarrollo de arquitecturas modernas orientadas a velocidad instantánea, seguridad, escalabilidad e integración con CMS o pasarelas.",
      en: "Modern frontend architectures engineered for instant load times, security, scalability, and CMS/commerce integrations.",
    },
    idealFor: {
      es: "Tiendas premium, plataformas editoriales y aplicaciones web de alto tráfico.",
      en: "Premium storefronts, editorial platforms, and high-traffic web applications.",
    },
    deliverables: [
      { es: "Desarrollo Next.js App Router & Tailwind CSS", en: "Next.js App Router & Tailwind CSS build" },
      { es: "Integración con CMS Headless, Stripe o APIs", en: "Headless CMS, Stripe & API integrations" },
      { es: "Soporte multi-idioma (i18n) nativo", en: "Native multi-language (i18n) architecture" },
      { es: "Core Web Vitals > 95 garantizado", en: "Core Web Vitals > 95 benchmark" },
    ],
    timeline: { es: "6 – 12 semanas", en: "6 – 12 weeks" },
  },
  {
    id: "brand-optimization",
    code: "04",
    title: {
      es: "Identidad Digital, Auditoría UX & Evolución",
      en: "Digital Identity, UX Audits & Evolution",
    },
    summary: {
      es: "Diagnóstico profundo de sitios existentes para eliminar fricciones de conversión, modernizar el lenguaje visual y acelerar la carga.",
      en: "In-depth audits of existing websites to remove conversion friction, modernize visual language, and boost speed.",
    },
    idealFor: {
      es: "Empresas que buscan renovar su imagen o mejorar resultados sin partir desde cero.",
      en: "Organizations looking to refresh their presence or lift conversion without a full rebuild.",
    },
    deliverables: [
      { es: "Auditoría completa de UX, UI y rendimiento", en: "Comprehensive UX, UI & performance audit" },
      { es: "Guía de estilo digital e identidad visual", en: "Digital style guide & visual identity refresh" },
      { es: "Plan de mejoras priorizado por impacto", en: "Impact-prioritized optimization roadmap" },
      { es: "Acompañamiento mensual de diseño y código", en: "Ongoing design & engineering retainer" },
    ],
    timeline: { es: "2 – 4 semanas", en: "2 – 4 weeks" },
  },
];

export const engagementModels: EngagementModel[] = [
  {
    id: "turnkey",
    title: { es: "Proyecto Llave en Mano", en: "Turnkey Project" },
    subtitle: { es: "Alcance cerrado y entregables claros", en: "Fixed scope & clear milestones" },
    description: {
      es: "Ideal para lanzar un nuevo sitio web corporativo, portafolio institucional o plataforma comercial con fecha y presupuesto definidos.",
      en: "Ideal for launching a new corporate site, institutional showcase, or flagship storefront with a defined timeline and budget.",
    },
    highlights: [
      { es: "Equipo dedicado de diseño e ingeniería", en: "Dedicated design & engineering pod" },
      { es: "Revisiones semanales por hitos", en: "Weekly milestone walkthroughs" },
      { es: "Propiedad total del código y diseños", en: "100% ownership of code & design assets" },
    ],
    badge: { es: "Más solicitado", en: "Most popular" },
  },
  {
    id: "retainer",
    title: { es: "Partner de Diseño y Frontend", en: "Design & Frontend Retainer" },
    subtitle: { es: "Evolución continua mensual", en: "Ongoing monthly evolution" },
    description: {
      es: "Nos integramos con tu equipo de marketing o producto para iterar páginas de campaña, mantener el design system y optimizar conversiones.",
      en: "We embed alongside your marketing or product team to ship campaign pages, evolve your design system, and lift conversion.",
    },
    highlights: [
      { es: "Capacidad reservada cada mes", en: "Dedicated monthly sprint capacity" },
      { es: "Respuesta prioritaria en 24h hábiles", en: "Priority 24h business turnaround" },
      { es: "Sin contratos rígidos a largo plazo", en: "Flexible quarterly renewal" },
    ],
  },
  {
    id: "audit",
    title: { es: "Diagnóstico UX & Performance", en: "UX & Performance Sprint" },
    subtitle: { es: "Auditoría ejecutiva en 10 días", en: "10-day executive audit" },
    description: {
      es: "Evaluación exhaustiva de usabilidad, accesibilidad, SEO técnico y arquitectura visual con prototipo de rediseño para páginas críticas.",
      en: "Deep evaluation of usability, accessibility, technical SEO, and visual hierarchy with redesigned prototypes for critical pages.",
    },
    highlights: [
      { es: "Informe accionable priorizado por ROI", en: "ROI-prioritized actionable report" },
      { es: "Rediseño conceptual de vistas clave", en: "Conceptual redesign of key screens" },
      { es: "Acreditable si continúas con implementación", en: "Credited toward full implementation" },
    ],
  },
];

export const studioFaqs: FaqItem[] = [
  {
    question: {
      es: "¿Con qué tecnologías desarrollan los sitios web?",
      en: "Which technologies do you use to build websites?",
    },
    answer: {
      es: "Nuestro estándar principal es Next.js con TypeScript y Tailwind CSS, desplegado en infraestructura edge (como Vercel o Cloudflare) para garantizar tiempos de carga mínimos, SEO técnico limpio y seguridad empresarial.",
      en: "Our core stack is Next.js with TypeScript and Tailwind CSS, deployed on modern edge infrastructure (such as Vercel or Cloudflare) to ensure sub-second loading, clean technical SEO, and enterprise reliability.",
    },
  },
  {
    question: {
      es: "¿Podemos gestionar los contenidos internamente después del lanzamiento?",
      en: "Can our team manage content internally after launch?",
    },
    answer: {
      es: "Sí. Integramos el proyecto con un CMS Headless (como Sanity, Contentful o Strapi) o estructura MDX según las necesidades de tu equipo, acompañado de una sesión de capacitación y guía operativa.",
      en: "Yes. We integrate a Headless CMS (such as Sanity, Contentful, or Strapi) or structured MDX workflows tailored to your editorial team, along with a handover workshop and documentation.",
    },
  },
  {
    question: {
      es: "¿Trabajan con empresas fuera de su zona horaria?",
      en: "Do you work with international teams across time zones?",
    },
    answer: {
      es: "Sí. Operamos de forma bilingüe (español e inglés) con clientes en Europa, Norteamérica y Latinoamérica, manteniendo ventanas de sincronización claras y seguimiento asíncrono documentado.",
      en: "Yes. We operate bilingually in Spanish and English with clients across Europe, North America, and Latin America, keeping structured sync windows and clear async updates.",
    },
  },
  {
    question: {
      es: "¿Cuál es la inversión habitual para un proyecto corporativo?",
      en: "What is the typical investment for a corporate web project?",
    },
    answer: {
      es: "Los sprints de auditoría parten desde USD 2,500; un sitio corporativo a medida suele ubicarse entre USD 6,000 y USD 15,000 dependiendo del número de vistas, idioma, integraciones y complejidad del sistema de diseño.",
      en: "Audit sprints start at USD 2,500; bespoke corporate websites typically range from USD 6,000 to USD 15,000 depending on scope, localization, integrations, and design system depth.",
    },
  },
];
