"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { ProjectMockup } from "@/components/ProjectMockup";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectCase } from "@/data/projects";

interface CaseStudyViewProps {
  project: ProjectCase;
  prevProject: ProjectCase;
  nextProject: ProjectCase;
}

/**
 * Renders the full bilingual executive case study view.
 */
export function CaseStudyView({ project, prevProject, nextProject }: CaseStudyViewProps) {
  const { locale, pick } = useLanguage();

  return (
    <div>
      {/* Case header */}
      <section className="border-b border-[#E4E2DC] bg-[#F8F7F4] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/portafolio"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A4D55] transition-colors hover:text-[#141518]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {locale === "es" ? "Volver al portafolio" : "Back to portfolio"}
            </Link>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#1E3A5F] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#152B47]"
            >
              {locale === "es" ? "Visitar sitio en vivo" : "Visit live website"}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="font-mono-tech rounded-xs border border-[#DCD9D0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#1E3A5F]">
                {pick(project.categoryLabel)}
              </span>
              <h1 className="font-serif-editorial mt-5 text-4xl leading-tight text-[#141518] sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#4A4D55]">
                {pick(project.summary)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-[#DCD9D0] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#767A83]">
                  {locale === "es" ? "Cliente" : "Client"}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#141518]">{project.client}</div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#767A83]">
                  {locale === "es" ? "Año" : "Year"}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#141518]">{project.year}</div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#767A83]">
                  {locale === "es" ? "Sector" : "Sector"}
                </div>
                <div className="mt-1 text-sm font-medium text-[#4A4D55]">{pick(project.sector)}</div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#767A83]">
                  {locale === "es" ? "Ubicación" : "Location"}
                </div>
                <div className="mt-1 text-sm font-medium text-[#4A4D55]">{pick(project.location)}</div>
              </div>
            </div>
          </div>

          {/* Interactive preview showcase */}
          <div className="mt-12">
            <ProjectMockup project={project} />
          </div>
        </div>
      </section>

      {/* Highlights Bar */}
      <section className="border-b border-[#E4E2DC] bg-white py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="font-mono-tech mb-6 text-xs uppercase tracking-[0.16em] text-[#9A7B4F]">
            {locale === "es" ? "CLAVES DEL PROYECTO" : "PROJECT HIGHLIGHTS"}
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.value} className="border-l-2 border-[#1E3A5F] pl-5">
                <div className="font-serif-editorial text-3xl text-[#141518] sm:text-4xl">
                  {metric.value}
                </div>
                <p className="mt-1 text-sm text-[#4A4D55]">{pick(metric.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative: Challenge, Solution, Architecture */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <div>
              <span className="font-mono-tech text-xs font-semibold text-[#1E3A5F]">01 /</span>
              <h2 className="font-serif-editorial mt-2 text-2xl text-[#141518] sm:text-3xl">
                {locale === "es" ? "El Reto" : "The Challenge"}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4D55]">
                {pick(project.challenge)}
              </p>
            </div>

            <div className="border-t border-[#E4E2DC] pt-10">
              <span className="font-mono-tech text-xs font-semibold text-[#1E3A5F]">02 /</span>
              <h2 className="font-serif-editorial mt-2 text-2xl text-[#141518] sm:text-3xl">
                {locale === "es" ? "Estrategia y Solución Visual" : "Strategy & Visual Solution"}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4D55]">
                {pick(project.solution)}
              </p>
            </div>

            <div className="border-t border-[#E4E2DC] pt-10">
              <span className="font-mono-tech text-xs font-semibold text-[#1E3A5F]">03 /</span>
              <h2 className="font-serif-editorial mt-2 text-2xl text-[#141518] sm:text-3xl">
                {locale === "es" ? "Arquitectura Técnica" : "Technical Architecture"}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4D55]">
                {pick(project.architecture)}
              </p>
            </div>
          </div>

          {/* Sidebar: Deliverables & Stack */}
          <aside className="space-y-8 lg:col-span-4">
            <div className="rounded-lg border border-[#E4E2DC] bg-white p-7">
              <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#9A7B4F]">
                {locale === "es" ? "ENTREGABLES CLAVE" : "KEY DELIVERABLES"}
              </h3>
              <ul className="mt-5 space-y-3">
                {project.deliverables.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5 text-sm text-[#141518]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A5F]" />
                    <span>{pick(item)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-[#F0EFE9] pt-6">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#9A7B4F]">
                  {locale === "es" ? "ENFOQUE Y STACK" : "FOCUS & STACK"}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-xs border border-[#DCD9D0] bg-[#F8F7F4] px-2.5 py-1 text-xs text-[#4A4D55]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-[#F0EFE9] pt-6">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#1E3A5F] px-4 py-2.5 text-xs font-medium text-[#1E3A5F] transition-colors hover:bg-[#1E3A5F] hover:text-white"
                >
                  {locale === "es" ? "Abrir sitio web" : "Open live site"}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Prev / Next Case Study Navigation */}
      <section className="border-t border-[#E4E2DC] bg-white py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-8">
          <Link
            href={`/portafolio/${prevProject.slug}`}
            className="group rounded-lg border border-[#E4E2DC] p-6 transition-colors hover:border-[#1E3A5F]"
          >
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#767A83]">
              <ArrowLeft className="h-3.5 w-3.5" />
              {locale === "es" ? "Caso anterior" : "Previous case"}
            </span>
            <div className="mt-2 text-lg font-semibold text-[#141518] group-hover:text-[#1E3A5F]">
              {prevProject.title}
            </div>
          </Link>

          <Link
            href={`/portafolio/${nextProject.slug}`}
            className="group rounded-lg border border-[#E4E2DC] p-6 text-left transition-colors hover:border-[#1E3A5F] sm:text-right"
          >
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#767A83]">
              {locale === "es" ? "Siguiente caso" : "Next case"}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <div className="mt-2 text-lg font-semibold text-[#141518] group-hover:text-[#1E3A5F]">
              {nextProject.title}
            </div>
          </Link>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
