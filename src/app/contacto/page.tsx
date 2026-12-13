"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Clock, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const serviceOptions = [
  { id: "web-design", es: "Sitio Web Corporativo", en: "Corporate Website" },
  { id: "ux-saas", es: "Diseño UX/UI & SaaS", en: "UX/UI & SaaS Product" },
  { id: "design-system", es: "Sistema de Diseño", en: "Design System" },
  { id: "ecommerce", es: "E-commerce Headless", en: "Headless E-commerce" },
  { id: "audit", es: "Auditoría UX & Velocidad", en: "UX & Speed Audit" },
];

const budgetRanges = [
  "USD 2,500 – 5,000",
  "USD 5,000 – 10,000",
  "USD 10,000 – 20,000",
  "USD 20,000+",
];

const timelineOptions = [
  { id: "urgent", es: "4 – 6 semanas", en: "4 – 6 weeks" },
  { id: "standard", es: "6 – 10 semanas", en: "6 – 10 weeks" },
  { id: "flexible", es: "3+ meses / Continuo", en: "3+ months / Ongoing" },
];

export default function ContactPage() {
  const { locale, pick } = useLanguage();

  const [selectedServices, setSelectedServices] = useState<string[]>(["web-design"]);
  const [budget, setBudget] = useState(budgetRanges[1]);
  const [timeline, setTimeline] = useState("standard");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      setError(
        locale === "es"
          ? "Por favor completa tu nombre, correo corporativo y una breve descripción del proyecto."
          : "Please fill in your name, work email, and a brief project summary."
      );
      return;
    }

    setError(null);
    const referenceCode = `VRT-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(referenceCode);
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left column: Context & Studio Info */}
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A7B4F]">
              {locale === "es" ? "INICIAR UN PROYECTO" : "START A PROJECT"}
            </span>
            <h1 className="font-serif-editorial mt-3 text-4xl leading-tight text-[#141518] sm:text-5xl">
              {locale === "es"
                ? "Conversemos sobre tu próxima plataforma web."
                : "Let's discuss your next web platform."}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4A4D55]">
              {locale === "es"
                ? "Comparte los detalles iniciales de tu proyecto. Nuestro equipo revisará tu solicitud y responderá con una propuesta estructurada en un máximo de 48 horas hábiles."
                : "Share the initial scope of your project. Our team will review your brief and respond with a structured roadmap within 48 business hours."}
            </p>

            <div className="mt-10 space-y-6 border-t border-[#E4E2DC] pt-8">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 text-[#1E3A5F]" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#767A83]">
                    Email
                  </div>
                  <a
                    href="mailto:hola@verticestudio.com"
                    className="mt-0.5 block text-sm font-medium text-[#141518] hover:text-[#1E3A5F]"
                  >
                    hola@verticestudio.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 text-[#1E3A5F]" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#767A83]">
                    {locale === "es" ? "Presencia" : "Locations"}
                  </div>
                  <p className="mt-0.5 text-sm text-[#4A4D55]">
                    {locale === "es"
                      ? "Colombia · EE. UU. · Operación Remota Global"
                      : "Colombia · USA · Global Remote"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 text-[#1E3A5F]" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#767A83]">
                    {locale === "es" ? "Tiempo de respuesta" : "Response SLA"}
                  </div>
                  <p className="mt-0.5 text-sm text-[#4A4D55]">
                    {locale === "es"
                      ? "Menos de 48 horas hábiles (ES / EN)"
                      : "Under 48 business hours (ES / EN)"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Brief Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#E4E2DC] bg-white p-7 shadow-xs sm:p-10">
              {submittedRef ? (
                <div className="py-8">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F1EC] text-[#1E6B3A]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="font-serif-editorial mt-5 text-3xl text-[#141518]">
                    {locale === "es"
                      ? "Brief recibido correctamente"
                      : "Project brief received"}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4D55]">
                    {locale === "es"
                      ? `Gracias, ${name}. Hemos registrado tu solicitud bajo la referencia `
                      : `Thank you, ${name}. Your inquiry has been logged under reference `}
                    <span className="font-mono-tech font-semibold text-[#1E3A5F]">
                      {submittedRef}
                    </span>
                    {locale === "es"
                      ? `. Te enviaremos nuestra evaluación inicial a ${email}.`
                      : `. We will send our initial assessment to ${email}.`}
                  </p>

                  <div className="mt-7 rounded-sm border border-[#E4E2DC] bg-[#F8F7F4] p-5 text-xs text-[#4A4D55]">
                    <div className="font-mono-tech uppercase tracking-wider text-[#767A83]">
                      {locale === "es" ? "RESUMEN DEL BRIEF" : "BRIEF SUMMARY"}
                    </div>
                    <div className="mt-3 space-y-1.5">
                      <div>
                        <strong className="text-[#141518]">
                          {locale === "es" ? "Presupuesto estimado: " : "Estimated budget: "}
                        </strong>
                        {budget}
                      </div>
                      <div>
                        <strong className="text-[#141518]">
                          {locale === "es" ? "Servicios seleccionados: " : "Selected scope: "}
                        </strong>
                        {selectedServices.length > 0 ? selectedServices.join(", ") : "General"}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setDetails("");
                    }}
                    className="mt-7 cursor-pointer rounded-sm border border-[#DCD9D0] px-4 py-2.5 text-xs font-medium text-[#141518] hover:border-[#141518]"
                  >
                    {locale === "es" ? "Enviar otra consulta" : "Submit another inquiry"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7" noValidate>
                  {/* Step 1: Services */}
                  <div>
                    <label className="font-mono-tech block text-xs uppercase tracking-[0.14em] text-[#9A7B4F]">
                      {locale === "es"
                        ? "01 · ¿Qué necesitas construir?"
                        : "01 · What are you looking to build?"}
                    </label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {serviceOptions.map((srv) => {
                        const active = selectedServices.includes(srv.id);
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => toggleService(srv.id)}
                            className={`cursor-pointer rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#1E3A5F] bg-[#1E3A5F] text-white"
                                : "border-[#DCD9D0] bg-[#F8F7F4] text-[#4A4D55] hover:border-[#141518]"
                            }`}
                          >
                            {pick(srv)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Budget & Timeline */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="budget-select"
                        className="font-mono-tech block text-xs uppercase tracking-[0.14em] text-[#9A7B4F]"
                      >
                        {locale === "es" ? "02 · Presupuesto estimado" : "02 · Estimated budget"}
                      </label>
                      <select
                        id="budget-select"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="mt-2.5 w-full rounded-sm border border-[#DCD9D0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#141518] focus:border-[#1E3A5F] focus:outline-none"
                      >
                        {budgetRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="timeline-select"
                        className="font-mono-tech block text-xs uppercase tracking-[0.14em] text-[#9A7B4F]"
                      >
                        {locale === "es" ? "03 · Plazo objetivo" : "03 · Target timeline"}
                      </label>
                      <select
                        id="timeline-select"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="mt-2.5 w-full rounded-sm border border-[#DCD9D0] bg-[#F8F7F4] px-3.5 py-2.5 text-sm text-[#141518] focus:border-[#1E3A5F] focus:outline-none"
                      >
                        {timelineOptions.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {pick(opt)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Step 3: Contact Fields */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-[#141518]">
                        {locale === "es" ? "Nombre completo *" : "Full name *"}
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={locale === "es" ? "Ej. Laura Méndez" : "e.g. Laura Méndez"}
                        className="mt-1.5 w-full rounded-sm border border-[#DCD9D0] bg-white px-3.5 py-2.5 text-sm text-[#141518] focus:border-[#1E3A5F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-[#141518]">
                        {locale === "es" ? "Correo electrónico *" : "Work email *"}
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nombre@empresa.com"
                        className="mt-1.5 w-full rounded-sm border border-[#DCD9D0] bg-white px-3.5 py-2.5 text-sm text-[#141518] focus:border-[#1E3A5F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-xs font-medium text-[#141518]">
                      {locale === "es" ? "Empresa / Organización" : "Company / Organization"}
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={
                        locale === "es" ? "Nombre de tu organización o sitio actual" : "Organization name or current URL"
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#DCD9D0] bg-white px-3.5 py-2.5 text-sm text-[#141518] focus:border-[#1E3A5F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="details" className="block text-xs font-medium text-[#141518]">
                      {locale === "es"
                        ? "Objetivos y contexto del proyecto *"
                        : "Project goals & context *"}
                    </label>
                    <textarea
                      id="details"
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={
                        locale === "es"
                          ? "Cuéntanos brevemente qué problema deseas resolver, referencias que admiras o metas de negocio..."
                          : "Briefly describe the challenge, key goals, or reference sites you admire..."
                      }
                      className="mt-1.5 w-full rounded-sm border border-[#DCD9D0] bg-white px-3.5 py-2.5 text-sm text-[#141518] focus:border-[#1E3A5F] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="rounded-sm border border-[#D8B4B4] bg-[#FDF4F4] px-4 py-3 text-xs text-[#8E2A2A]">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#1E3A5F] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#152B47]"
                  >
                    {locale === "es" ? "Enviar solicitud de propuesta" : "Submit project brief"}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
