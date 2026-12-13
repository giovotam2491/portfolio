"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Check } from "lucide-react";
import {
  CONTENT,
  type Locale,
  type PerspectiveId,
} from "@/lib/content";
import { Header } from "./Header";
import { InteractiveBioTerminal } from "./InteractiveBioTerminal";
import { InteractiveStack } from "./InteractiveStack";
import { FeaturedProject } from "./FeaturedProject";
import { CopyUrlButton, copyPortfolioUrl } from "./CopyUrlButton";
import { CommandPalette } from "./CommandPalette";
import { SpotlightCard } from "./SpotlightCard";
import { Reveal } from "./Reveal";

const LOCALE_STORAGE_KEY = "ntt-portfolio-locale";
const THEME_STORAGE_KEY = "ntt-portfolio-theme";

function formatVietnamTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>("vi");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [perspective, setPerspective] = useState<PerspectiveId>("overview");
  const [activePrincipleIndex, setActivePrincipleIndex] = useState<number>(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [vnTime, setVnTime] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const terminalInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "vi" || paramLang === "en") {
      setLocale(paramLang);
      document.documentElement.lang = paramLang;
    } else {
      try {
        const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
        if (saved === "vi" || saved === "en") {
          setLocale(saved);
          document.documentElement.lang = saved;
        } else {
          document.documentElement.lang = "vi";
        }
      } catch {
        document.documentElement.lang = "vi";
      }
    }

    try {
      const initialTheme =
        document.documentElement.dataset.theme === "dark" ||
        window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
          ? "dark"
          : "light";
      setTheme(initialTheme);
      document.documentElement.dataset.theme = initialTheme;
    } catch {
      setTheme("light");
    }

    setVnTime(formatVietnamTime());
    const clockTimer = window.setInterval(() => {
      setVnTime(formatVietnamTime());
    }, 30_000);

    return () => window.clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = 0;
    function updateProgress() {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    }
    function handleScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateProgress();
        rafId = 0;
      });
    }
    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const ids = ["about", "focus", "projects", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const t = CONTENT[locale];

  const handleLocaleChange = useCallback((next: Locale) => {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
  }, []);

  const handleToggleLocale = useCallback(() => {
    handleLocaleChange(locale === "vi" ? "en" : "vi");
  }, [locale, handleLocaleChange]);

  const handleToggleTheme = useCallback(() => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
    showToast(
      next === "dark" ? t.theme.switchedToDark : t.theme.switchedToLight,
    );
  }, [theme, showToast, t.theme.switchedToDark, t.theme.switchedToLight]);

  const handleCopyUrl = useCallback(async () => {
    const ok = await copyPortfolioUrl(locale);
    if (ok) {
      showToast(t.contact.copiedCta);
    }
  }, [locale, showToast, t.contact.copiedCta]);

  const handleFocusTerminal = useCallback(() => {
    terminalInputRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    window.setTimeout(() => {
      terminalInputRef.current?.focus();
    }, 220);
  }, []);

  const activePerspective =
    t.hero.perspectives.find((p) => p.id === perspective) ??
    t.hero.perspectives[0];

  return (
    <div id="top" className="flex min-h-dvh flex-col">
      <Header
        locale={locale}
        onLocaleChange={handleLocaleChange}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onOpenPalette={() => setPaletteOpen(true)}
        content={t}
      />

      <main id="main-content" className="flex-1">
        {/* Hero: Personal Intro + Interactive Bio Terminal */}
        <section className="hero-enter mx-auto max-w-[1040px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="grid items-start gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
            <div>
              <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-medium text-[var(--ink-muted)]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--status-open)]"
                  aria-hidden="true"
                />
                <span>{t.hero.status}</span>
                {vnTime && (
                  <span className="text-[var(--ink-secondary)]">
                    · {t.hero.timeLabel}: {vnTime} GMT+7
                  </span>
                )}
              </p>

              <p className="mt-6 text-base font-medium text-[var(--ink-muted)] sm:text-lg">
                {t.hero.greeting}
              </p>
              <h1 className="mt-1.5 text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.25rem]">
                {t.hero.name}
              </h1>

              {/* Audience Perspective Switcher */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {t.hero.perspectiveLabel}
                </span>
                <div
                  role="group"
                  aria-label={t.hero.perspectiveLabel}
                  className="inline-flex flex-wrap gap-1.5"
                >
                  {t.hero.perspectives.map((item) => {
                    const selected = perspective === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setPerspective(item.id)}
                        className={`min-h-[40px] cursor-pointer rounded-md border px-3 text-xs font-semibold transition-colors ${
                          selected
                            ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-4 max-w-[46ch] text-lg font-medium leading-snug text-[var(--ink)] sm:text-xl">
                {activePerspective.headline}
              </p>
              <p className="mt-3 max-w-[60ch] text-base leading-[1.75] text-[var(--ink-muted)]">
                {activePerspective.bio}
              </p>

              <ul className="mt-5 space-y-1.5">
                {activePerspective.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 font-mono text-xs text-[var(--ink-secondary)]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#focus"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={t.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <InteractiveBioTerminal
              data={t.hero.terminal}
              githubUrl={t.githubUrl}
              onToggleTheme={handleToggleTheme}
              onToggleLocale={handleToggleLocale}
              onCopyUrl={handleCopyUrl}
              inputRef={terminalInputRef}
            />
          </div>
        </section>

        {/* Section 01: About & Interactive Principles */}
        <section id="about" className="border-t border-[var(--border)]">
          <div className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {t.about.index}
                </p>
                <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                  {t.about.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-[1.75rem]">
                  {t.about.title}
                </h2>
              </div>

              <Reveal>
                <div className="max-w-[65ch] space-y-4 text-base leading-[1.75] text-[var(--ink-secondary)]">
                  {t.about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 border-t border-[var(--border)] pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                      {t.about.principlesTitle}
                    </h3>
                    <span className="text-xs text-[var(--ink-muted)]">
                      {t.about.principlesHint}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {t.about.principles.map((principle, idx) => {
                      const isExpanded = activePrincipleIndex === idx;
                      return (
                        <SpotlightCard
                          key={principle.title}
                          as="article"
                          className={`rounded-xl border transition-colors ${
                            isExpanded
                              ? "border-[var(--accent-border)] bg-[var(--surface)]"
                              : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => setActivePrincipleIndex(idx)}
                            className="w-full cursor-pointer p-5 text-left"
                          >
                            <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                              {principle.tag}
                            </span>
                            <h4 className="mt-1.5 text-base font-semibold text-[var(--ink)]">
                              {principle.title}
                            </h4>
                            <p className="mt-1.5 max-w-[65ch] text-sm leading-[1.7] text-[var(--ink-muted)]">
                              {principle.detail}
                            </p>
                          </button>

                          {isExpanded && (
                            <div className="border-t border-[var(--border)] bg-[var(--surface-muted)] px-5 py-4">
                              <ul className="space-y-2">
                                {principle.practices.map((practice) => (
                                  <li
                                    key={practice}
                                    className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-secondary)]"
                                  >
                                    <Check
                                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                                      aria-hidden="true"
                                    />
                                    <span>{practice}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </SpotlightCard>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 02: Interactive Focus & Stack Explorer */}
        <section id="focus" className="border-t border-[var(--border)]">
          <div className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {t.focus.index}
                </p>
                <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                  {t.focus.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-[1.75rem]">
                  {t.focus.title}
                </h2>
              </div>

              <Reveal>
                <InteractiveStack data={t.focus} />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 03: Selected Work with Architecture Tracer */}
        <section id="projects" className="border-t border-[var(--border)]">
          <div className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {t.projects.index}
                </p>
                <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                  {t.projects.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-[1.75rem]">
                  {t.projects.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {t.projects.intro}
                </p>
              </div>

              <Reveal>
                <FeaturedProject data={t.projects.featured} />

                <div className="mt-6">
                  <a
                    href={t.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                  >
                    <span>{t.projects.moreOnGithubLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 04: Contact */}
        <section id="contact" className="border-t border-[var(--border)]">
          <div className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {t.contact.index}
                </p>
                <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                  {t.contact.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-[1.75rem]">
                  {t.contact.title}
                </h2>
              </div>

              <Reveal>
                <p className="max-w-[60ch] text-base leading-[1.75] text-[var(--ink-secondary)]">
                  {t.contact.body}
                </p>
                <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                  {t.contact.note}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={t.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <span>{t.contact.githubCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <CopyUrlButton
                    locale={locale}
                    label={t.contact.copyCta}
                    copiedLabel={t.contact.copiedCta}
                    onCopied={() => showToast(t.contact.copiedCta)}
                  />
                </div>

                <p className="mt-4 font-mono text-xs text-[var(--ink-muted)]">
                  {t.contact.paletteHint}
                </p>

                <dl className="mt-10 grid gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
                  {t.contact.meta.map((item) => (
                    <div key={item.label}>
                      <dt className="font-mono text-xs text-[var(--ink-muted)]">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
        <div className="mx-auto flex max-w-[1040px] flex-col justify-between gap-4 px-5 py-8 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-8">
          <p className="font-medium text-[var(--ink)]">{t.footer.copyright}</p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={t.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 font-mono font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              <span>{t.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        content={t}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onToggleLocale={handleToggleLocale}
        onCopyUrl={handleCopyUrl}
        onFocusTerminal={handleFocusTerminal}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="modal-enter fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[var(--border)] bg-[var(--ink)] px-4 py-2 font-mono text-xs font-medium text-[var(--bg)] shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
