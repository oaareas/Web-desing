"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteCopy } from "@/lib/i18n";

/**
 * Executive footer with studio navigation, capabilities, and contact info.
 */
export function Footer() {
  const { pick } = useLanguage();

  return (
    <footer className="border-t border-[#23262C] bg-[#121417] text-[#E6E4DF]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="text-base font-semibold tracking-tight text-white">
                VÉRTICE<span className="text-[#9A7B4F]">.</span>
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8E929B]">
                Web Studio
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A3A7B0]">
              {pick(siteCopy.footer.description)}
            </p>
            <p className="font-mono-tech mt-6 text-xs text-[#8E929B]">
              {pick(siteCopy.footer.locations)}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#8E929B]">
              {pick(siteCopy.footer.navigationTitle)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-[#D4D6DC] transition-colors hover:text-white">
                  {pick(siteCopy.nav.home)}
                </Link>
              </li>
              <li>
                <Link href="/portafolio" className="text-[#D4D6DC] transition-colors hover:text-white">
                  {pick(siteCopy.nav.portfolio)}
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="text-[#D4D6DC] transition-colors hover:text-white">
                  {pick(siteCopy.nav.services)}
                </Link>
              </li>
              <li>
                <Link href="/estudio" className="text-[#D4D6DC] transition-colors hover:text-white">
                  {pick(siteCopy.nav.studio)}
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-[#D4D6DC] transition-colors hover:text-white">
                  {pick(siteCopy.nav.contact)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Specialties */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#8E929B]">
              {pick(siteCopy.footer.servicesTitle)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A3A7B0]">
              {siteCopy.capabilities.items.slice(0, 5).map((cap) => (
                <li key={cap.en}>{pick(cap)}</li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#8E929B]">
              {pick(siteCopy.footer.contactTitle)}
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href="mailto:hola@verticestudio.com"
                className="block text-[#D4D6DC] transition-colors hover:text-white"
              >
                hola@verticestudio.com
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#C5A472] transition-colors hover:text-white"
              >
                {pick(siteCopy.nav.cta)}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#23262C] pt-8 text-xs text-[#8E929B] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Vértice Studio. {pick(siteCopy.footer.copyright)}
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-wider">
            Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
