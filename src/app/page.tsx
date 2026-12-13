"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { ProjectCard } from "@/components/ProjectCard";
import { useLanguage } from "@/context/LanguageContext";
import { projects } from "@/data/projects";
import { servicePillars } from "@/data/services";
import { siteCopy } from "@/lib/i18n";

export default function HomePage() {
  const { pick } = useLanguage();
  const featuredProjects = projects.slice(0, 3);

  return (
    <div>
      {/* Executive Hero */}
      <section className="relative overflow-hidden border-b border-[#E4E2DC] bg-[#F8F7F4]">
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 18%, rgba(30, 58, 95, 0.08), transparent 42%), radial-gradient(circle at 12% 88%, rgba(154, 123, 79, 0.07), transparent 36%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
          <div className="max-w-4xl">
            <span className="font-mono-tech inline-flex items-center gap-2 rounded-xs border border-[#DCD9D0] bg-white px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#1E3A5F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9A7B4F]" />
              {pick(siteCopy.hero.eyebrow)}
            </span>

            <h1 className="mt-7 text-4xl leading-[1.08] font-semibold tracking-tight text-[#141518] sm:text-6xl">
              {pick(siteCopy.hero.titleStart)}{" "}
              <span className="font-serif-editorial font-normal italic text-[#1E3A5F]">
                {pick(siteCopy.hero.titleAccent)}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A4D55]">
              {pick(siteCopy.hero.subtitle)}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/portafolio"
                className="inline-flex items-center gap-2 rounded-sm bg-[#121417] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1E3A5F]"
              >
                {pick(siteCopy.hero.primaryCta)}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 rounded-sm border border-[#CFCBC0] bg-white px-6 py-3.5 text-sm font-medium text-[#141518] transition-colors hover:border-[#141518]"
              >
                {pick(siteCopy.hero.secondaryCta)}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Key metrics strip */}
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#DCD9D0] pt-10 sm:grid-cols-3">
            {siteCopy.hero.metrics.map((metric) => (
              <div key={metric.value} className="space-y-1">
                <div className="font-serif-editorial text-4xl text-[#141518]">{metric.value}</div>
                <p className="text-sm text-[#4A4D55]">{pick(metric.label)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplines bar */}
      <section className="border-b border-[#E4E2DC] bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#9A7B4F]">
            {pick(siteCopy.capabilities.eyebrow)}
          </span>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {siteCopy.capabilities.items.map((item) => (
              <span key={item.en} className="text-xs font-medium tracking-wide text-[#4A4D55]">
                {pick(item)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#9A7B4F]">
                {pick(siteCopy.featuredWork.eyebrow)}
              </span>
              <h2 className="font-serif-editorial mt-3 text-3xl leading-tight text-[#141518] sm:text-4xl">
                {pick(siteCopy.featuredWork.title)}
              </h2>
            </div>

            <Link
              href="/portafolio"
              className="inline-flex items-center gap-1.5 border-b border-[#141518] pb-1 text-sm font-medium text-[#141518] transition-colors hover:border-[#1E3A5F] hover:text-[#1E3A5F]"
            >
              {pick(siteCopy.featuredWork.viewAll)}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Matrix */}
      <section className="border-y border-[#E4E2DC] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#9A7B4F]">
                {pick(siteCopy.servicesSection.eyebrow)}
              </span>
              <h2 className="font-serif-editorial mt-3 text-3xl leading-tight text-[#141518] sm:text-4xl">
                {pick(siteCopy.servicesSection.title)}
              </h2>
              <p className="mt-3 text-base text-[#4A4D55]">
                {pick(siteCopy.servicesSection.subtitle)}
              </p>
            </div>
            <Link
              href="/servicios"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A5F] hover:underline"
            >
              {pick(siteCopy.servicesSection.exploreServices)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {servicePillars.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-lg border border-[#E4E2DC] bg-[#F8F7F4] p-7 transition-colors hover:border-[#C7C3B8]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold text-[#1E3A5F]">
                      {service.code}
                    </span>
                    <span className="font-mono-tech text-xs text-[#767A83]">
                      {pick(service.timeline)}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#141518]">
                    {pick(service.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4D55]">
                    {pick(service.summary)}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#E4E2DC] pt-5">
                  {service.deliverables.map((item) => (
                    <li key={item.en} className="flex items-start gap-2.5 text-xs text-[#4A4D55]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E3A5F]" />
                      <span>{pick(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Process (Dark Slate Contrast Band) */}
      <section className="bg-[#121417] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#C5A472]">
              {pick(siteCopy.process.eyebrow)}
            </span>
            <h2 className="font-serif-editorial mt-3 text-3xl leading-tight text-white sm:text-4xl">
              {pick(siteCopy.process.title)}
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {siteCopy.process.steps.map((step) => (
              <div key={step.num} className="border-t border-[#2A2E35] pt-6">
                <span className="font-mono-tech text-xs font-semibold text-[#C5A472]">
                  {step.num}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">{pick(step.title)}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A3A7B0]">
                  {pick(step.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Sector Experience */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#9A7B4F]">
              {pick(siteCopy.sectorsOverview.eyebrow)}
            </span>
            <h2 className="font-serif-editorial mt-3 text-3xl leading-tight text-[#141518] sm:text-4xl">
              {pick(siteCopy.sectorsOverview.title)}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {siteCopy.sectorsOverview.items.map((item, idx) => (
              <div
                key={item.sector.en}
                className="flex flex-col justify-between rounded-lg border border-[#E4E2DC] bg-white p-8"
              >
                <div>
                  <span className="font-mono-tech text-xs font-semibold text-[#1E3A5F]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-[#141518]">
                    {pick(item.sector)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4D55]">
                    {pick(item.detail)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
