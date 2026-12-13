"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteCopy } from "@/lib/i18n";

/**
 * Corporate sticky header with route navigation, bilingual switcher, and responsive drawer.
 */
export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, pick } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: pick(siteCopy.nav.home) },
    { href: "/portafolio", label: pick(siteCopy.nav.portfolio) },
    { href: "/servicios", label: pick(siteCopy.nav.services) },
    { href: "/estudio", label: pick(siteCopy.nav.studio) },
    { href: "/contacto", label: pick(siteCopy.nav.contact) },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E2DC] bg-[#F8F7F4]/92 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand mark */}
        <Link href="/" className="group flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#121417] text-white transition-colors group-hover:bg-[#1E3A5F]">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2.5 3.5L8 13L13.5 3.5" stroke="currentColor" strokeWidth="1.75" />
              <path d="M5.5 3.5H10.5" stroke="#9A7B4F" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-[#141518]">
              VÉRTICE<span className="text-[#9A7B4F]">.</span>
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#767A83]">
              Web Studio
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-1 text-sm transition-colors ${
                isActive(item.href)
                  ? "font-medium text-[#141518]"
                  : "text-[#4A4D55] hover:text-[#141518]"
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute right-0 -bottom-0.5 left-0 h-0.5 bg-[#1E3A5F]" />
              )}
            </Link>
          ))}
        </nav>

        {/* Actions: Language switcher & CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <div
            className="flex items-center rounded-sm border border-[#DCD9D0] bg-white p-0.5"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLocale("es")}
              className={`font-mono-tech cursor-pointer rounded-xs px-2 py-1 text-[11px] font-medium transition-colors ${
                locale === "es"
                  ? "bg-[#121417] text-white"
                  : "text-[#4A4D55] hover:text-[#141518]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`font-mono-tech cursor-pointer rounded-xs px-2 py-1 text-[11px] font-medium transition-colors ${
                locale === "en"
                  ? "bg-[#121417] text-white"
                  : "text-[#4A4D55] hover:text-[#141518]"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/contacto"
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#1E3A5F] px-4 py-2 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#152B47]"
          >
            {pick(siteCopy.nav.cta)}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            onClick={() => setLocale(locale === "es" ? "en" : "es")}
            className="font-mono-tech rounded-sm border border-[#DCD9D0] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#141518]"
          >
            {locale.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-sm border border-[#DCD9D0] bg-white p-2 text-[#141518]"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="border-t border-[#E4E2DC] bg-[#F8F7F4] px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-sm px-2 py-2 text-base ${
                  isActive(item.href)
                    ? "bg-[#EFECE5] font-medium text-[#141518]"
                    : "text-[#4A4D55]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contacto"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#1E3A5F] px-4 py-2.5 text-sm font-medium text-white"
            >
              {pick(siteCopy.nav.cta)}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
