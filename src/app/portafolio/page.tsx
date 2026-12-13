"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { ProjectCard } from "@/components/ProjectCard";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioCategories, projects, type ProjectCategory } from "@/data/projects";

export default function PortfolioPage() {
  const { locale, pick } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("all");
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "all" || project.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        project.title,
        project.client,
        project.sector[locale],
        project.summary[locale],
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [selectedCategory, query, locale]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      all: projects.length,
      corporate: 0,
      portals: 0,
      editorial: 0,
    };
    for (const p of projects) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const resetFilters = () => {
    setSelectedCategory("all");
    setQuery("");
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#E4E2DC] bg-[#F8F7F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A7B4F]">
            {locale === "es" ? "PORTAFOLIO & CASOS DE ESTUDIO" : "PORTFOLIO & CASE STUDIES"}
          </span>
          <h1 className="font-serif-editorial mt-3 max-w-3xl text-4xl leading-tight text-[#141518] sm:text-5xl">
            {locale === "es"
              ? "Proyectos digitales diseñados con propósito comercial y rigor técnico."
              : "Digital projects crafted with commercial intent and technical rigor."}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A4D55]">
            {locale === "es"
              ? "Explora proyectos reales en producción en servicios corporativos, portales financieros, movilidad, turismo regional y marca personal académica."
              : "Explore live production websites across corporate services, financial portals, regional transit, travel guides, and academic personal brands."}
          </p>

          {/* Filter controls */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#DCD9D0] pt-8 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Portfolio categories">
              {portfolioCategories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "border-[#121417] bg-[#121417] text-white"
                        : "border-[#DCD9D0] bg-white text-[#4A4D55] hover:border-[#141518] hover:text-[#141518]"
                    }`}
                  >
                    <span>{pick(cat.label)}</span>
                    <span
                      className={`font-mono-tech text-[10px] ${
                        active ? "text-[#C5A472]" : "text-[#767A83]"
                      }`}
                    >
                      {categoryCounts[cat.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search input */}
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#767A83]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === "es" ? "Buscar sector, cliente o stack..." : "Search sector, client, or stack..."
                }
                className="w-full rounded-sm border border-[#DCD9D0] bg-white py-2 pr-8 pl-9 text-xs text-[#141518] placeholder:text-[#8E929B] focus:border-[#1E3A5F] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#767A83] hover:text-[#141518]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex items-center justify-between text-xs text-[#767A83]">
            <span className="font-mono-tech">
              {locale === "es"
                ? `MOSTRANDO ${filteredProjects.length} DE ${projects.length} CASOS`
                : `SHOWING ${filteredProjects.length} OF ${projects.length} CASES`}
            </span>
            {(selectedCategory !== "all" || query.trim() !== "") && (
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer font-medium text-[#1E3A5F] hover:underline"
              >
                {locale === "es" ? "Restablecer filtros" : "Reset filters"}
              </button>
            )}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-[#E4E2DC] bg-white p-12 text-center">
              <p className="text-base font-medium text-[#141518]">
                {locale === "es"
                  ? "No encontramos proyectos que coincidan con tu búsqueda."
                  : "No projects matched your current filter."}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 cursor-pointer rounded-sm bg-[#1E3A5F] px-4 py-2 text-xs font-medium text-white"
              >
                {locale === "es" ? "Ver todo el portafolio" : "View full portfolio"}
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
