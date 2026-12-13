"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { Locale, PortfolioContent } from "@/lib/content";

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  content: PortfolioContent;
}

export function Header({ locale, onLocaleChange, content }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#about", label: content.nav.about },
    { href: "#focus", label: content.nav.focus },
    { href: "#projects", label: content.nav.projects },
    { href: "#contact", label: content.nav.contact },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#141517] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        {content.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-[#E3E0D8] bg-[#F9F8F5]/90 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1040px] items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold tracking-tight text-[#141517]"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#141517] font-mono text-xs font-semibold text-[#F9F8F5]">
              NT<span className="text-[#1858D6]">.</span>
            </span>
            <span className="truncate">{content.brandName}</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#555860] transition-colors hover:text-[#141517]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex rounded-md border border-[#E3E0D8] bg-white p-0.5"
            >
              {(["vi", "en"] as const).map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onLocaleChange(code)}
                    className={`min-h-[38px] min-w-[42px] cursor-pointer rounded px-2.5 font-mono text-xs font-semibold uppercase transition-colors ${
                      active
                        ? "bg-[#141517] text-[#F9F8F5]"
                        : "text-[#555860] hover:text-[#141517]"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <a
              href={content.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] items-center gap-1.5 rounded-md border border-[#E3E0D8] bg-white px-3.5 text-xs font-semibold text-[#141517] transition-colors hover:border-[#141517] sm:inline-flex"
            >
              <span>{content.nav.githubLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? content.nav.menuClose : content.nav.menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-[#E3E0D8] bg-white text-[#141517] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-nav"
            className="border-t border-[#E3E0D8] bg-[#F9F8F5] px-5 py-4 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-[#141517] hover:bg-[#F1EFEA]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={content.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#E3E0D8] bg-white px-4 text-sm font-semibold text-[#141517] hover:border-[#141517]"
              >
                <span>{content.nav.githubLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
