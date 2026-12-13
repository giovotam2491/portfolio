"use client";

import { ArrowUpRight } from "lucide-react";
import type { Locale, PortfolioContent } from "@/lib/content";
import { LucianCommandKButton } from "./lucian/LucianCommandKButton";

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
  const navItems = [
    { href: "#projects", label: content.nav.projects },
    { href: "#about", label: content.nav.about },
    { href: "#focus", label: content.nav.focus },
    { href: "#playground", label: content.nav.playground },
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

      <header className="no-print sticky top-0 z-40 border-b border-line bg-[#07090D]/85 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-[1080px] items-center justify-between gap-3 px-4 py-2 sm:px-8">
          <a
            href="#top"
            className="inline-flex min-h-11 min-w-0 items-center gap-2.5 text-base font-semibold tracking-tight text-ink"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-[#0E1219] font-mono text-xs font-semibold text-ink">
              NT<span className="text-[#38BDF8]">.</span>
            </span>
            <span className="truncate">{content.brandName}</span>
          </a>

          <nav
            aria-label={content.nav.primaryAria}
            className="hidden items-center gap-5 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm font-medium text-ink-muted transition-colors hover:text-[#38BDF8]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LucianCommandKButton
              label={content.nav.quickSearchLabel}
              ariaLabel={content.dock.command}
              onTrigger={onOpenPalette}
            />

            <div
              role="group"
              aria-label={content.nav.langSwitcherAria}
              className="inline-flex rounded-md border border-line bg-[#0E1219] p-0.5"
            >
              {(["vi", "en"] as const).map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onLocaleChange(code)}
                    className={`min-h-11 min-w-11 cursor-pointer rounded px-2 font-mono text-[0.8125rem] font-semibold uppercase transition-colors ${
                      active
                        ? "bg-[#38BDF8] text-[#07090D]"
                        : "text-ink-muted hover:text-ink"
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
              className="hidden min-h-11 items-center gap-1.5 rounded-md border border-line bg-[#0E1219] px-3.5 text-sm font-semibold text-ink transition-colors hover:border-[#38BDF8]/60 sm:inline-flex"
            >
              <span>{content.nav.githubLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
