"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ChevronDown } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { useLanguage } from "@/context/LanguageContext";
import { engagementModels, servicePillars, studioFaqs } from "@/data/services";

export default function ServicesPage() {
  const { locale, pick } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E4E2DC] bg-[#F8F7F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A7B4F]">
            {locale === "es" ? "SERVICIOS Y CAPACIDADES" : "SERVICES & CAPABILITIES"}
          </span>
          <h1 className="font-serif-editorial mt-3 max-w-3xl text-4xl leading-tight text-[#141518] sm:text-5xl">
            {locale === "es"
              ? "Soluciones digitales diseñadas para perdurar y escalar."
              : "Digital solutions engineered for longevity and scale."}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A4D55]">
            {locale === "es"
              ? "Acompañamos a organizaciones desde la definición estratégica y el diseño de interfaces hasta la puesta en producción en arquitecturas web modernas."
              : "We partner with organizations from strategic definition and UI architecture through production launch on modern web infrastructure."}
          </p>
        </div>
      </section>

      {/* Detailed Service Pillars */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
          {servicePillars.map((service) => (
            <div
              key={service.id}
              className="grid grid-cols-1 gap-8 rounded-lg border border-[#E4E2DC] bg-white p-8 lg:grid-cols-12 lg:p-10"
            >
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-xs font-semibold text-[#1E3A5F]">
                    {service.code}
                  </span>
                  <span className="h-px w-8 bg-[#DCD9D0]" />
                  <span className="font-mono-tech text-xs text-[#767A83]">
                    {pick(service.timeline)}
                  </span>
                </div>
                <h2 className="font-serif-editorial mt-4 text-2xl text-[#141518] sm:text-3xl">
                  {pick(service.title)}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4A4D55]">
                  {pick(service.summary)}
                </p>
                <div className="mt-5 rounded-sm bg-[#F8F7F4] px-4 py-3 text-xs text-[#4A4D55]">
                  <span className="font-semibold text-[#141518]">
                    {locale === "es" ? "Ideal para: " : "Best suited for: "}
                  </span>
                  {pick(service.idealFor)}
                </div>
              </div>

              <div className="border-t border-[#F0EFE9] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#9A7B4F]">
                  {locale === "es" ? "ENTREGABLES INCLUIDOS" : "INCLUDED DELIVERABLES"}
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item.en} className="flex items-start gap-2.5 text-sm text-[#141518]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A5F]" />
                      <span>{pick(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Engagement Models */}
      <section className="border-y border-[#E4E2DC] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#9A7B4F]">
              {locale === "es" ? "MODALIDADES DE COLABORACIÓN" : "ENGAGEMENT MODELS"}
            </span>
            <h2 className="font-serif-editorial mt-3 text-3xl text-[#141518] sm:text-4xl">
              {locale === "es"
                ? "Estructuras flexibles adaptadas a tu equipo y ritmo."
                : "Flexible collaboration models aligned with your team."}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {engagementModels.map((model) => (
              <div
                key={model.id}
                className={`flex flex-col justify-between rounded-lg border p-8 ${
                  model.badge
                    ? "border-[#1E3A5F] bg-[#121417] text-white"
                    : "border-[#E4E2DC] bg-[#F8F7F4] text-[#141518]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-tech text-[11px] uppercase tracking-wider ${
                        model.badge ? "text-[#C5A472]" : "text-[#767A83]"
                      }`}
                    >
                      {pick(model.subtitle)}
                    </span>
                    {model.badge && (
                      <span className="font-mono-tech rounded-xs bg-[#1E3A5F] px-2 py-0.5 text-[10px] text-white">
                        {pick(model.badge)}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold">{pick(model.title)}</h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      model.badge ? "text-[#C2C5CC]" : "text-[#4A4D55]"
                    }`}
                  >
                    {pick(model.description)}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-current/15 pt-5">
                    {model.highlights.map((h) => (
                      <li key={h.en} className="flex items-start gap-2.5 text-xs">
                        <CheckCircle2
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            model.badge ? "text-[#C5A472]" : "text-[#1E3A5F]"
                          }`}
                        />
                        <span>{pick(h)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contacto"
                  className={`mt-8 inline-flex items-center justify-center gap-1.5 rounded-sm px-4 py-2.5 text-xs font-medium transition-colors ${
                    model.badge
                      ? "bg-white text-[#121417] hover:bg-[#EFECE5]"
                      : "bg-[#121417] text-white hover:bg-[#1E3A5F]"
                  }`}
                >
                  {locale === "es" ? "Consultar disponibilidad" : "Check availability"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#9A7B4F]">
              FAQ
            </span>
            <h2 className="font-serif-editorial mt-3 text-3xl text-[#141518] sm:text-4xl">
              {locale === "es" ? "Preguntas frecuentes" : "Frequently asked questions"}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E4E2DC] rounded-lg border border-[#E4E2DC] bg-white">
            {studioFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question.en} className="p-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-medium text-[#141518]">
                      {pick(faq.question)}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#767A83] transition-transform ${
                        isOpen ? "rotate-180 text-[#1E3A5F]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-relaxed text-[#4A4D55]">
                      {pick(faq.answer)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
