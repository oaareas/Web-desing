"use client";

import { CtaBanner } from "@/components/CtaBanner";
import { useLanguage } from "@/context/LanguageContext";

const principles = [
  {
    code: "01",
    title: { es: "Claridad antes que ornamentación", en: "Clarity over ornamentation" },
    body: {
      es: "Cada decisión visual responde a un objetivo de comprensión y conversión. Eliminamos el ruido gráfico para que el mensaje y la propuesta de valor lideren.",
      en: "Every visual decision serves comprehension and conversion. We strip away decorative noise so your message and value proposition lead.",
    },
  },
  {
    code: "02",
    title: { es: "Accesibilidad como estándar base", en: "Accessibility as baseline" },
    body: {
      es: "Diseñamos cumpliendo criterios WCAG AA en contraste, foco de teclado y semántica HTML, ampliando el alcance real de cada plataforma.",
      en: "We build to WCAG AA standards across contrast, keyboard navigation, and semantic HTML—expanding real-world reach for every product.",
    },
  },
  {
    code: "03",
    title: { es: "Velocidad como atributo de marca", en: "Speed as a brand attribute" },
    body: {
      es: "Una web lenta erosiona la confianza. Optimizamos cada activo, fuente y ruta para lograr interacciones instantáneas en cualquier red.",
      en: "A slow website erodes trust. We optimize every asset, font, and route to deliver instantaneous interactions on any network.",
    },
  },
  {
    code: "04",
    title: { es: "Sistemas pensados para evolucionar", en: "Systems built to evolve" },
    body: {
      es: "No entregamos páginas rígidas, sino arquitecturas modulares y tokens documentados que tu equipo puede escalar durante años.",
      en: "We don't ship brittle pages—we deliver modular architectures and documented tokens your team can scale for years.",
    },
  },
];

const techGroups = [
  {
    label: { es: "Frontend & Arquitectura", en: "Frontend & Architecture" },
    items: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    label: { es: "Diseño & Prototipado", en: "Design & Prototyping" },
    items: ["Figma", "Design Tokens", "WCAG Audits", "Editorial Grids", "Motion Design"],
  },
  {
    label: { es: "CMS, Comercio & Edge", en: "CMS, Commerce & Edge" },
    items: ["Sanity / Contentful", "MDX", "Stripe", "Vercel / Cloudflare", "GA4 & Search Console"],
  },
];

export default function StudioPage() {
  const { locale, pick } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#E4E2DC] bg-[#F8F7F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A7B4F]">
            {locale === "es" ? "EL ESTUDIO" : "THE STUDIO"}
          </span>
          <h1 className="font-serif-editorial mt-3 max-w-4xl text-4xl leading-tight text-[#141518] sm:text-5xl">
            {locale === "es"
              ? "Un puente directo entre dirección creativa e ingeniería web de precisión."
              : "A direct bridge between creative direction and precision web engineering."}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A4D55]">
            {locale === "es"
              ? "Vértice Studio nació con una premisa simple: los mejores productos digitales surgen cuando diseño estratégico y código limpio trabajan bajo un mismo criterio, sin intermediarios."
              : "Vértice Studio was founded on a simple premise: the strongest digital products emerge when strategic design and clean code operate under one roof, without translation loss."}
          </p>
        </div>
      </section>

      {/* Four Principles */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#9A7B4F]">
              {locale === "es" ? "PRINCIPIOS DE DISEÑO" : "DESIGN PRINCIPLES"}
            </span>
            <h2 className="font-serif-editorial mt-3 text-3xl text-[#141518] sm:text-4xl">
              {locale === "es"
                ? "Cuatro pilares que guían cada decisión."
                : "Four pillars that guide every decision."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {principles.map((p) => (
              <div
                key={p.code}
                className="rounded-lg border border-[#E4E2DC] bg-[#F8F7F4] p-8"
              >
                <span className="font-mono-tech text-xs font-semibold text-[#1E3A5F]">
                  {p.code}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-[#141518]">{pick(p.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4D55]">{pick(p.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Craft Stack */}
      <section className="border-t border-[#E4E2DC] bg-[#121417] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C5A472]">
              {locale === "es" ? "ECOSISTEMA TÉCNICO" : "TECHNICAL ECOSYSTEM"}
            </span>
            <h2 className="font-serif-editorial mt-3 text-3xl text-white sm:text-4xl">
              {locale === "es"
                ? "Herramientas modernas probadas en producción."
                : "Modern, production-proven tooling."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {techGroups.map((group) => (
              <div key={group.label.en} className="rounded-lg border border-[#262930] bg-[#181B20] p-7">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#C5A472]">
                  {pick(group.label)}
                </h3>
                <ul className="mt-5 space-y-2.5 text-sm text-[#D4D6DC]">
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-[#252830] pb-2 last:border-b-0 last:pb-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
