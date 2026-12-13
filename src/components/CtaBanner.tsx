"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteCopy } from "@/lib/i18n";

/**
 * High-contrast call-to-action section shared across landing and inner pages.
 */
export function CtaBanner() {
  const { pick } = useLanguage();

  return (
    <section className="border-t border-[#E4E2DC] bg-[#F0EFE9] py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-lg border border-[#DCD9D0] bg-white p-8 shadow-xs sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#9A7B4F]">
              {pick(siteCopy.ctaBanner.eyebrow)}
            </span>
            <h2 className="font-serif-editorial mt-3 text-3xl leading-tight text-[#141518] sm:text-4xl">
              {pick(siteCopy.ctaBanner.title)}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A4D55]">
              {pick(siteCopy.ctaBanner.subtitle)}
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-sm bg-[#1E3A5F] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#152B47]"
            >
              {pick(siteCopy.ctaBanner.button)}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
