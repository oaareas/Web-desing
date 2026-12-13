import { LocalizedText } from "@/lib/i18n";

export type ProjectCategory = "all" | "corporate" | "portals" | "editorial";

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectCase {
  slug: string;
  title: string;
  client: string;
  year: string;
  liveUrl: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: LocalizedText;
  sector: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  architecture: LocalizedText;
  deliverables: LocalizedText[];
  stack: string[];
  metrics: ProjectMetric[];
  accentColor: string;
  surfaceTint: string;
  mockupVariant: "immigration" | "transport" | "finance" | "travel" | "science";
}

export const portfolioCategories: { id: ProjectCategory; label: LocalizedText }[] = [
  { id: "all", label: { es: "Todos", en: "All" } },
  { id: "corporate", label: { es: "Corporativo & Servicios", en: "Corporate & Services" } },
  { id: "portals", label: { es: "Portales & Finanzas", en: "Portals & Finance" } },
  { id: "editorial", label: { es: "Turismo & Marca Personal", en: "Travel & Personal Brand" } },
];

export const projects: ProjectCase[] = [
  {
    slug: "all-american-immigration",
    title: "All American Corporate & Immigration Services",
    client: "All American LLC",
    year: "2025",
    liveUrl: "https://allamericanimmigration.net/",
    category: "corporate",
    categoryLabel: { es: "Corporativo & Servicios", en: "Corporate & Services" },
    sector: {
      es: "Servicios Migratorios & Consultoría Corporativa",
      en: "Immigration Support & Corporate Services",
    },
    location: { es: "Plantation, FL · Bogotá D.C.", en: "Plantation, FL · Bogotá D.C." },
    summary: {
      es: "Plataforma corporativa bilingüe para firma establecida en Florida desde 2004, enfocada en gestión documental migratoria y constitución empresarial.",
      en: "Bilingual corporate platform for a Florida-based firm established in 2004, focused on immigration document preparation and business formation.",
    },
    challenge: {
      es: "Organizar un catálogo amplio de categorías migratorias (E-2, EB-1, EB-2 NIW, O-1, L-1, P-1), servicios empresariales y avisos legales regulatorios con total claridad para clientes entre EE. UU. y Colombia.",
      en: "Structuring a wide range of visa categories (E-2, EB-1, EB-2 NIW, O-1, L-1, P-1), corporate setup services, and regulatory disclaimers clearly for U.S. and Colombian clients.",
    },
    solution: {
      es: "Diseñamos una arquitectura de información clara por perfiles (inversionistas, profesionales, familias y empresas), con navegación intuitiva y puntos de contacto directo en ambas sedes.",
      en: "We designed a clear information architecture segmented by client profile (investors, professionals, families, and businesses), paired with direct inquiry paths for both offices.",
    },
    architecture: {
      es: "Sitio web corporativo optimizado para posicionamiento orgánico internacional, lectura rápida en dispositivos móviles y cumplimiento explícito de notas informativas legales.",
      en: "Corporate web build tuned for international organic search, crisp mobile readability, and transparent legal disclaimer placement.",
    },
    deliverables: [
      { es: "Arquitectura de Servicios Migratorios", en: "Immigration Services Architecture" },
      { es: "Diseño Web Corporativo Bilingüe", en: "Bilingual Corporate Web Design" },
      { es: "Páginas de Visas y Formación Empresarial", en: "Visa & Business Setup Pages" },
      { es: "Integración de Sedes FL & Bogotá", en: "FL & Bogotá Office Integration" },
    ],
    stack: ["Web Corporativa", "UI/UX", "SEO Internacional", "Responsive Design"],
    metrics: [
      { value: "2004", label: { es: "Trayectoria institucional respaldada", en: "Founded heritage showcased" } },
      { value: "US · CO", label: { es: "Presencia binacional integrada", en: "Binational office presence" } },
      { value: "6+", label: { es: "Líneas clave de visas y empresa", en: "Core visa & business lines" } },
    ],
    accentColor: "#1E3A5F",
    surfaceTint: "#EEF2F7",
    mockupVariant: "immigration",
  },
  {
    slug: "cootransmosquera",
    title: "Cootransmosquera Ltda.",
    client: "Cootransmosquera",
    year: "2025",
    liveUrl: "https://cootransmosquera.com/",
    category: "corporate",
    categoryLabel: { es: "Corporativo & Servicios", en: "Corporate & Services" },
    sector: {
      es: "Transporte Público & Movilidad Regional",
      en: "Public Transit & Regional Mobility",
    },
    location: { es: "Mosquera, Cundinamarca", en: "Mosquera, Colombia" },
    summary: {
      es: "Portal institucional de servicio ciudadano para cooperativa de transporte fundada en 1994, con consulta de rutas zonales, flota y canales de taxi digital.",
      en: "Public-service institutional portal for a transit cooperative founded in 1994, featuring zonal route directories, fleet info, and digital taxi booking links.",
    },
    challenge: {
      es: "Facilitar que miles de pasajeros consulten recorridos de chanas, microbuses y servicio de taxi individual desde el teléfono móvil de forma inmediata y sin confusiones.",
      en: "Enabling daily commuters to look up minibus routes, schedules, and taxi dispatch channels from mobile devices quickly and effortlessly.",
    },
    solution: {
      es: "Estructuramos un sitio de consulta ágil con clasificación por tipo de vehículo, detalle de rutas locales, enlace directo a la app Cootransmosquera Taxis y líneas de atención.",
      en: "We structured a fast-lookup portal organized by vehicle type, local route directories, direct integration with the Cootransmosquera Taxis app, and citizen support lines.",
    },
    architecture: {
      es: "Interfaz ligera orientada a accesibilidad móvil en calle, jerarquía clara de recorridos y canales de contacto visibles en todo el sitio.",
      en: "Lightweight mobile-first interface built for on-the-go commuters, featuring clear route hierarchy and always-accessible contact channels.",
    },
    deliverables: [
      { es: "Portal Institucional de Movilidad", en: "Institutional Mobility Portal" },
      { es: "Directorio de Rutas y Flota", en: "Routes & Fleet Directory" },
      { es: "Integración con App de Taxis", en: "Taxi App Conversion Flow" },
      { es: "Canales de Atención Ciudadana", en: "Citizen Support Channels" },
    ],
    stack: ["Diseño Web", "Arquitectura Mobile-First", "UX Ciudadano", "SEO Local"],
    metrics: [
      { value: "1994", label: { es: "Respaldo cooperativo regional", en: "Regional cooperative heritage" } },
      { value: "3", label: { es: "Modalidades (Chana, Microbús, Taxi)", en: "Fleet modes organized" } },
      { value: "24/7", label: { es: "Acceso digital a rutas y líneas", en: "Always-on route & contact access" } },
    ],
    accentColor: "#244A3D",
    surfaceTint: "#EDF3F0",
    mockupVariant: "transport",
  },
  {
    slug: "fontal-fondo-empleados",
    title: "FONTAL — Fondo de Empleados",
    client: "FONTAL",
    year: "2025",
    liveUrl: "https://fontal.co/",
    category: "portals",
    categoryLabel: { es: "Portales & Finanzas", en: "Portals & Finance" },
    sector: {
      es: "Sector Solidario & Bienestar Financiero",
      en: "Employee Credit Union & Financial Welfare",
    },
    location: { es: "Bogotá D.C., Colombia", en: "Bogotá, Colombia" },
    summary: {
      es: "Sitio web corporativo y punto de acceso al Portal del Asociado para fondo de empleados privado enfocado en ahorro, crédito y convenios.",
      en: "Corporate web platform and Member Portal gateway for a private non-profit employee fund centered on savings, credit lines, and member benefits.",
    },
    challenge: {
      es: "Proyectar solidez financiera y cercanía institucional mientras se guía de manera segura a los asociados hacia la consulta de saldos, extractos y créditos en línea.",
      en: "Projecting financial trustworthiness and institutional clarity while safely guiding members to check balances, statements, and active loans online.",
    },
    solution: {
      es: "Desarrollamos una presencia digital ordenada con secciones diferenciadas para ahorro, líneas de crédito, auxilios económicos y acceso prominente al Portal del Asociado.",
      en: "We crafted an orderly digital experience with dedicated sections for savings, credit products, welfare grants, and prominent Member Portal access.",
    },
    architecture: {
      es: "Diseño web sobrio con alta legibilidad en tablas de beneficios, flujos directos de atención presencial/virtual y estructura modular escalable.",
      en: "Restrained web design with high-legibility benefit tables, clear virtual/in-person support flows, and a scalable modular layout.",
    },
    deliverables: [
      { es: "Diseño Web Financiero Solidario", en: "Solidarity Finance Web Design" },
      { es: "Acceso al Portal del Asociado", en: "Member Portal Gateway" },
      { es: "Catálogo de Ahorro, Crédito y Auxilios", en: "Savings, Credit & Welfare Catalog" },
      { es: "Canales de Atención al Afiliado", en: "Member Support Channels" },
    ],
    stack: ["Portal Web", "UI Financiero", "Arquitectura UX", "Responsive"],
    metrics: [
      { value: "4", label: { es: "Pilares (Ahorro, Crédito, Auxilios, Convenios)", en: "Core member service pillars" } },
      { value: "100%", label: { es: "Enlace directo a Portal del Asociado", en: "Direct Member Portal routing" } },
      { value: "AA", label: { es: "Legibilidad y contraste institucional", en: "Institutional contrast & clarity" } },
    ],
    accentColor: "#1D4468",
    surfaceTint: "#ECF1F6",
    mockupVariant: "finance",
  },
  {
    slug: "guia-viajero",
    title: "Guía Viajero — Eje Cafetero",
    client: "Guía Viajero",
    year: "2025",
    liveUrl: "https://guiaviajero.com/",
    category: "editorial",
    categoryLabel: { es: "Turismo & Marca Personal", en: "Travel & Personal Brand" },
    sector: {
      es: "Turismo Regional & Plataforma Editorial",
      en: "Regional Tourism & Editorial Guide",
    },
    location: { es: "Eje Cafetero, Colombia", en: "Coffee Region, Colombia" },
    summary: {
      es: "Plataforma digital de descubrimiento turístico centrada en municipios del Eje Cafetero, experiencias locales, gastronomía y rutas de naturaleza.",
      en: "Digital travel discovery platform highlighting Colombia's Coffee Region towns, authentic local experiences, gastronomy, and nature routes.",
    },
    challenge: {
      es: "Presentar destinos emblemáticos como Armenia, Filandia y Salento junto a categorías de experiencia (aventura, café, familia y cultura) sin saturar al viajero.",
      en: "Showcasing iconic towns like Armenia, Filandia, and Salento alongside experience categories (adventure, coffee, family, culture) without visual clutter.",
    },
    solution: {
      es: "Construimos una guía editorial visualmente limpia, organizada por destinos, temáticas y recomendaciones locales pensadas para planificar viajes reales.",
      en: "We built a clean editorial travel guide organized by destination, experience theme, and curated local tips designed for practical trip planning.",
    },
    architecture: {
      es: "Arquitectura de contenidos orientada a exploración visual, taxonomías turísticas claras y optimización SEO para búsquedas de destino.",
      en: "Content architecture tailored for visual exploration, clear travel taxonomies, and destination-driven organic SEO.",
    },
    deliverables: [
      { es: "Diseño Editorial Turístico", en: "Editorial Travel Design" },
      { es: "Guías por Municipio y Destino", en: "Town & Destination Guides" },
      { es: "Categorización de Experiencias", en: "Experience Categorization" },
      { es: "SEO de Contenidos Regionales", en: "Regional Content SEO" },
    ],
    stack: ["Editorial Web", "UX de Descubrimiento", "SEO Turístico", "Responsive"],
    metrics: [
      { value: "4+", label: { es: "Categorías de experiencia turística", en: "Curated travel categories" } },
      { value: "Eje", label: { es: "Cobertura dedicada al paisaje cultural cafetero", en: "Dedicated Coffee Region coverage" } },
      { value: "Mobile", label: { es: "Lectura optimizada en ruta", en: "On-the-go mobile readability" } },
    ],
    accentColor: "#6B4E35",
    surfaceTint: "#F5F0EA",
    mockupVariant: "travel",
  },
  {
    slug: "dr-nelson-arenas",
    title: "Dr. Nelson Arenas — Ciencia & One Health",
    client: "Dr. Nelson Enrique Arenas Suárez",
    year: "2025",
    liveUrl: "https://nelsonarenas.com/",
    category: "editorial",
    categoryLabel: { es: "Turismo & Marca Personal", en: "Travel & Personal Brand" },
    sector: {
      es: "Investigación Científica, Academia & Divulgación",
      en: "Scientific Research, Academia & Outreach",
    },
    location: { es: "Colombia", en: "Colombia" },
    summary: {
      es: "Plataforma académica y de divulgación científica para investigador en microbiología molecular, resistencia antimicrobiana y enfoque Una Salud (One Health).",
      en: "Academic and science-outreach platform for a researcher specializing in molecular microbiology, antimicrobial resistance, and One Health.",
    },
    challenge: {
      es: "Reunir trayectoria investigativa, publicaciones sobre tuberculosis y bioinformática, y artículos de divulgación ambiental y agrícola bajo una marca personal rigurosa.",
      en: "Bringing together academic research on tuberculosis and bioinformatics alongside environmental and agricultural outreach articles under a credible personal brand.",
    },
    solution: {
      es: "Diseñamos un espacio editorial sobrio y estructurado que equilibra autoridad académica con lectura accesible para estudiantes, colegas y público general.",
      en: "We designed a structured, sober editorial platform that balances academic authority with accessible reading for students, peers, and the wider public.",
    },
    architecture: {
      es: "Jerarquía tipográfica enfocada en lectura extensa, archivo temático de artículos científicos y optimización para indexación académica.",
      en: "Long-form typographic hierarchy, thematic science article archive, and clean structure for academic search discoverability.",
    },
    deliverables: [
      { es: "Marca Personal Académica", en: "Academic Personal Brand" },
      { es: "Plataforma de Divulgación Científica", en: "Science Outreach Platform" },
      { es: "Archivo de Investigación y Artículos", en: "Research & Articles Archive" },
      { es: "Optimización de Lectura Larga", en: "Long-Form Reading UX" },
    ],
    stack: ["Marca Personal", "Diseño Editorial", "Arquitectura de Contenidos", "SEO"],
    metrics: [
      { value: "One Health", label: { es: "Enfoque científico multidisciplinar", en: "Multidisciplinary scientific focus" } },
      { value: "3+", label: { es: "Líneas (Microbiología, Bioinformática, Ambiente)", en: "Core research & outreach lines" } },
      { value: "Editorial", label: { es: "Tipografía optimizada para lectura", en: "Long-form reading typography" } },
    ],
    accentColor: "#1F4E5F",
    surfaceTint: "#EAF2F4",
    mockupVariant: "science",
  },
];

/**
 * Retrieve a single case study by slug.
 */
export function getProjectBySlug(slug: string): ProjectCase | undefined {
  return projects.find((project) => project.slug === slug);
}
