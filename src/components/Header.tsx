"use client";

import { useState } from "react";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import type { Locale, PortfolioContent } from "@/lib/content";

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  onOpenPalette: () => void;
  content: PortfolioContent;
}

export function Header({
  locale,
  onLocaleChange,
  onOpenPalette,
  content,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "#about", label: content.nav.about },
    { href: "#playground", label: content.nav.playground },
    { href: "#focus", label: content.nav.focus },
    { href: "#projects", label: content.nav.projects },
    { href: "#contact", label: content.nav.contact },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#38BDF8] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#07090D]"
      >
        {content.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07090D]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between gap-3 px-4 sm:px-8">
          <a
            href="#top"
            className="inline-flex min-h-[44px] min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F3F6FA]"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/15 bg-[#0E1219] font-mono text-xs font-semibold text-[#F3F6FA]">
              NT<span className="text-[#38BDF8]">.</span>
            </span>
            <span className="truncate">{content.brandName}</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#9AA5B4] transition-colors hover:text-[#38BDF8]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label={content.dock.command}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-white/10 bg-[#0E1219] px-2.5 font-mono text-xs text-[#9AA5B4] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">⌘K</span>
            </button>

            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex rounded-md border border-white/10 bg-[#0E1219] p-0.5"
            >
              {(["vi", "en"] as const).map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onLocaleChange(code)}
                    className={`min-h-[36px] min-w-[38px] cursor-pointer rounded px-2 font-mono text-xs font-semibold uppercase transition-colors ${
                      active
                        ? "bg-[#38BDF8] text-[#07090D]"
                        : "text-[#9AA5B4] hover:text-[#F3F6FA]"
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
              className="hidden min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-[#0E1219] px-3 text-xs font-semibold text-[#F3F6FA] transition-colors hover:border-[#38BDF8]/60 sm:inline-flex"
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
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-white/10 bg-[#0E1219] text-[#F3F6FA] md:hidden"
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
            className="border-t border-white/10 bg-[#0E1219] px-5 py-4 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-[#F3F6FA] hover:bg-white/5"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={content.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/15 bg-[#141A24] px-4 text-sm font-semibold text-[#F3F6FA] hover:border-[#38BDF8]/50"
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
