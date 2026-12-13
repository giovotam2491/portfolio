"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from "lucide-react";
import type { Locale, PortfolioContent } from "@/lib/content";

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  activeSection: string;
  scrollProgress: number;
  onOpenPalette: () => void;
  content: PortfolioContent;
}

export function Header({
  locale,
  onLocaleChange,
  theme,
  onToggleTheme,
  activeSection,
  scrollProgress,
  onOpenPalette,
  content,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: "about", href: "#about", label: content.nav.about },
    { id: "focus", href: "#focus", label: content.nav.focus },
    { id: "projects", href: "#projects", label: content.nav.projects },
    { id: "contact", href: "#contact", label: content.nav.contact },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--ink)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--bg)]"
      >
        {content.skipToContent}
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1040px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
          <a
            href="#top"
            className="inline-flex min-h-[44px] min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--ink)]"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[var(--ink)] font-mono text-xs font-semibold text-[var(--bg)]">
              NT<span className="text-[var(--accent)]">.</span>
            </span>
            <span className="truncate">{content.brandName}</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 md:flex"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex min-h-[44px] items-center text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1.5 h-[2px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label={content.commandPalette.triggerLabel}
              className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
            >
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">
                {content.commandPalette.triggerLabel}
              </span>
              <kbd className="hidden rounded border border-[var(--border)] bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)] sm:inline">
                {content.commandPalette.shortcutHint}
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === "dark"
                  ? content.theme.toggleToLight
                  : content.theme.toggleToDark
              }
              className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <div
              role="group"
              aria-label="Language switcher"
              className="hidden rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5 sm:inline-flex"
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
                        ? "bg-[var(--ink)] text-[var(--bg)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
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
              className="hidden min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] lg:inline-flex"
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
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent)]"
        />

        {menuOpen && (
          <div
            id="mobile-nav"
            className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center rounded-md px-2 text-base font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-2 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                <div
                  role="group"
                  aria-label="Mobile language switcher"
                  className="inline-flex rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5"
                >
                  {(["vi", "en"] as const).map((code) => {
                    const active = locale === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onLocaleChange(code)}
                        className={`min-h-[38px] min-w-[44px] cursor-pointer rounded px-2.5 font-mono text-xs font-semibold uppercase transition-colors ${
                          active
                            ? "bg-[var(--ink)] text-[var(--bg)]"
                            : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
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
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--ink)] hover:border-[var(--border-strong)]"
                >
                  <span>{content.nav.githubLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
