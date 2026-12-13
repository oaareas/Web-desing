"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { ProjectMockup } from "@/components/ProjectMockup";
import { useLanguage } from "@/context/LanguageContext";
import { siteCopy } from "@/lib/i18n";
import type { ProjectCase } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectCase;
}

/**
 * Reusable case study preview card used in both Home and Portfolio views.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const { locale, pick } = useLanguage();

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#E4E2DC] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C7C3B8] hover:shadow-[0_14px_36px_rgba(20,21,24,0.06)]">
      <div>
        <Link href={`/portafolio/${project.slug}`} className="block p-4 pb-0">
          <ProjectMockup project={project} compact />
        </Link>

        <div className="p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono-tech rounded-xs bg-[#F0EFE9] px-2.5 py-1 text-[11px] font-medium text-[#1E3A5F]">
              {pick(project.categoryLabel)}
            </span>
            <span className="font-mono-tech text-xs text-[#767A83]">{pick(project.location)}</span>
          </div>

          <Link href={`/portafolio/${project.slug}`} className="mt-4 block">
            <h3 className="text-xl font-semibold tracking-tight text-[#141518] transition-colors group-hover:text-[#1E3A5F]">
              {project.title}
            </h3>
          </Link>
          <p className="mt-1 text-xs font-medium text-[#767A83]">{pick(project.sector)}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#4A4D55]">{pick(project.summary)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#F0EFE9] px-6 py-4">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A4D55] transition-colors hover:text-[#1E3A5F]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          {locale === "es" ? "Sitio en vivo" : "Live site"}
        </a>

        <Link
          href={`/portafolio/${project.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#141518] transition-colors group-hover:text-[#1E3A5F]"
        >
          {pick(siteCopy.featuredWork.viewCase)}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
