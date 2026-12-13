"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Printer,
  SlidersHorizontal,
} from "lucide-react";
import { MotionConfig } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CONTENT, type Locale } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Header } from "./Header";
import { FeaturedProject } from "./FeaturedProject";
import { CopyUrlButton } from "./CopyUrlButton";
import { InteractiveCanvas } from "./interactive/InteractiveCanvas";
import { SpotlightTiltCard } from "./interactive/SpotlightTiltCard";
import { MagneticButton } from "./interactive/MagneticButton";
import { LocalClock } from "./interactive/LocalClock";
import { PersonalTerminal } from "./interactive/PersonalTerminal";
import { InteractiveFlipPrinciples } from "./interactive/InteractiveFlipPrinciples";
import { InteractiveSkillLab } from "./interactive/InteractiveSkillLab";
import { FloatingDock } from "./interactive/FloatingDock";
import { CommandPalette } from "./interactive/CommandPalette";
import { LucianQrShareCard } from "./lucian/LucianQrShareCard";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const STORAGE_KEY = "ntt-portfolio-locale";

interface PortfolioAppProps {
  initialLocale?: Locale;
}

export function PortfolioApp({ initialLocale = "vi" }: PortfolioAppProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [effectsEnabled, setEffectsEnabled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "vi" || paramLang === "en") {
      setLocale(paramLang);
      return;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "vi" || saved === "en") {
        setLocale(saved);
      }
    } catch {
      // Ignore storage access errors in private browsing modes.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = CONTENT[locale].pageTitle;
  }, [locale]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Ensure Contact activates when scrolled to bottom on tall viewports
  useEffect(() => {
    function onScrollBottomCheck() {
      const doc = document.documentElement;
      if (window.scrollY <= 80) {
        setActiveSection("top");
      } else if (
        window.innerHeight + window.scrollY >=
        doc.scrollHeight - 48
      ) {
        setActiveSection("contact");
      }
    }

    window.addEventListener("scroll", onScrollBottomCheck, { passive: true });
    return () => window.removeEventListener("scroll", onScrollBottomCheck);
  }, []);

  // GSAP Hero micro-entrance, ScrollTrigger reveals, progress scrub, and active section spy
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 10,
          opacity: 0.92,
          duration: 0.4,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((el) => {
          gsap.from(el, {
            y: 18,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
              fastScrollEnd: true,
            },
          });
        });

        if (progressBarRef.current && containerRef.current) {
          gsap.to(progressBarRef.current, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          });
        }
      });

      const sections = [
        { elementId: "hero", dockId: "top" },
        { elementId: "projects", dockId: "projects" },
        { elementId: "about", dockId: "about" },
        { elementId: "focus", dockId: "focus" },
        { elementId: "playground", dockId: "playground" },
        { elementId: "contact", dockId: "contact" },
      ];

      sections.forEach(({ elementId, dockId }) => {
        const el = document.getElementById(elementId);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveSection(dockId),
          onEnterBack: () => setActiveSection(dockId),
        });
      });
    },
    { scope: containerRef }
  );

  // Recalculate ScrollTrigger offsets after font load, language change, or inner height shifts
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, [locale]);

  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });

    const node = containerRef.current;
    if (!node || typeof ResizeObserver === "undefined") {
      return () => {
        active = false;
      };
    }

    let timeoutId = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        if (active) ScrollTrigger.refresh();
      }, 140);
    });
    observer.observe(node);

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, []);

  const handleLocaleChange = useCallback((next: Locale) => {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      if (next === "en") {
        url.searchParams.set("lang", "en");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore storage or history errors.
    }
  }, []);

  const handleToggleLocale = useCallback(() => {
    handleLocaleChange(locale === "vi" ? "en" : "vi");
  }, [handleLocaleChange, locale]);

  const handleJumpSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  }, []);

  const handleCopyLink = useCallback(async () => {
    if (typeof window === "undefined") return false;
    const url = new URL(window.location.href);
    if (locale === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    try {
      await navigator.clipboard.writeText(url.toString());
      return true;
    } catch {
      return false;
    }
  }, [locale]);

  const handleOpenPalette = useCallback(() => setPaletteOpen(true), []);
  const handleClosePalette = useCallback(() => setPaletteOpen(false), []);
  const handleToggleEffects = useCallback(
    () => setEffectsEnabled((prev) => !prev),
    []
  );
  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const t = CONTENT[locale];
  const shareUrl = locale === "en" ? `${SITE_URL}/?lang=en` : SITE_URL;

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        ref={containerRef}
        className="relative flex min-h-dvh flex-col overflow-x-clip bg-[#07090D]"
      >
        {/* Subtle dot-grid backdrop + opt-in interactive pointer/ripple canvas */}
        <div
          aria-hidden="true"
          className="bg-tech-grid pointer-events-none fixed inset-0 z-0 opacity-30"
        />
        <InteractiveCanvas enabled={effectsEnabled} />

        {/* Single-hue scroll progress bar */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="no-print fixed left-0 right-0 top-0 z-50 h-[2px] origin-left scale-x-0 bg-[#38BDF8]"
        />

        <div className="relative z-10 flex min-h-dvh flex-col">
          <Header
            locale={locale}
            onLocaleChange={handleLocaleChange}
            onOpenPalette={handleOpenPalette}
            content={t}
          />

          <main id="main-content" className="flex-1">
            {/* Hero: Personal Introduction + Personal Telemetry Card */}
            <section
              id="hero"
              className="mx-auto max-w-[1080px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20"
            >
              <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.9fr] lg:items-center lg:gap-12">
                <div className="min-w-0">
                  <p className="hero-stagger inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                    <span
                      className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{t.hero.status}</span>
                  </p>

                  <h1 className="hero-stagger mt-5 text-balance text-4xl font-semibold leading-[1.22] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.25rem]">
                    {t.hero.name}
                  </h1>
                  <p className="hero-stagger mt-4 max-w-[46ch] text-lg font-medium leading-snug text-ink sm:text-xl">
                    {t.hero.headline}
                  </p>
                  <p className="hero-stagger mt-4 max-w-[60ch] text-pretty text-base leading-[1.75] text-ink-muted">
                    {t.hero.bio}
                  </p>

                  <div className="no-print hero-stagger mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <MagneticButton
                      href="#projects"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#F3F6FA] px-5 text-sm font-semibold text-[#07090D] transition-colors hover:bg-[#38BDF8]"
                    >
                      <span>{t.hero.primaryCta}</span>
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                    <MagneticButton
                      href="#contact"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line bg-[#0E1219] px-5 text-sm font-semibold text-ink transition-colors hover:border-[#38BDF8]/60"
                    >
                      <Mail
                        className="h-4 w-4 text-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span>{t.hero.secondaryCta}</span>
                    </MagneticButton>
                  </div>
                </div>

                {/* Personal Telemetry Card */}
                <div className="hero-stagger min-w-0">
                  <SpotlightTiltCard maxTilt={6} className="p-6">
                    <aside aria-label={t.hero.idCard.title}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#38BDF8]">
                          {t.hero.idCard.badge}
                        </span>
                        <LocalClock label={t.hero.idCard.localTimeLabel} />
                      </div>

                      <h2 className="mt-4 text-base font-semibold text-ink">
                        {t.hero.idCard.title}
                      </h2>

                      <dl className="mt-3 divide-y divide-line">
                        {t.hero.idCard.fields.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col gap-1 py-2.5 first:pt-0"
                          >
                            <dt className="font-mono text-xs text-ink-subtle">
                              {item.label}
                            </dt>
                            <dd className="text-sm font-medium text-ink">
                              {item.value}
                            </dd>
                          </div>
                        ))}

                        <div className="flex flex-col gap-1 pt-2.5">
                          <dt className="font-mono text-xs text-ink-subtle">
                            {t.hero.idCard.emailLabel}
                          </dt>
                          <dd>
                            <a
                              href={t.emailHref}
                              className="inline-flex min-h-11 items-center gap-1.5 break-all font-mono text-sm font-semibold text-[#38BDF8] hover:underline"
                            >
                              <Mail
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{t.email}</span>
                            </a>
                          </dd>
                        </div>

                        <div className="flex flex-col gap-1 pt-2.5">
                          <dt className="font-mono text-xs text-ink-subtle">
                            {t.hero.idCard.zaloLabel}
                          </dt>
                          <dd>
                            <a
                              href={t.zaloHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-11 items-center gap-1.5 font-mono text-sm font-semibold text-[#38BDF8] hover:underline"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{t.zaloDisplay}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            </a>
                          </dd>
                        </div>

                        <div className="flex flex-col gap-1 pt-2.5">
                          <dt className="font-mono text-xs text-ink-subtle">
                            {t.hero.idCard.githubLabel}
                          </dt>
                          <dd>
                            <a
                              href={t.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-11 items-center gap-1 break-all font-mono text-sm font-semibold text-[#38BDF8] hover:underline"
                            >
                              <span>{t.githubHandle}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            </a>
                          </dd>
                        </div>
                      </dl>

                      <p className="no-print mt-3 hidden border-t border-line pt-3 font-mono text-xs text-ink-subtle md:block">
                        {t.hero.idCard.hint}
                      </p>
                    </aside>
                  </SpotlightTiltCard>
                </div>
              </div>
            </section>

            {/* Section 01: Selected Production Work (ChốtMẫu Interactive Card + Preview) */}
            <section id="projects" className="border-t border-line-subtle">
              <div className="reveal-section mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24">
                <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                      {t.projects.index} · {t.projects.label}
                    </p>
                    <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                      {t.projects.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {t.projects.intro}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <FeaturedProject data={t.projects.featured} />

                    <div className="no-print mt-6">
                      <a
                        href={t.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#38BDF8] hover:decoration-[#38BDF8]"
                      >
                        <span>{t.projects.moreOnGithubLabel}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 02: About + Working Principles */}
            <section id="about" className="border-t border-line-subtle">
              <div className="reveal-section mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24">
                <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                      {t.about.index} · {t.about.label}
                    </p>
                    <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                      {t.about.title}
                    </h2>
                  </div>

                  <div className="min-w-0">
                    <div className="max-w-[65ch] space-y-4 text-pretty text-base leading-[1.75] text-ink-muted">
                      {t.about.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>

                    <InteractiveFlipPrinciples
                      title={t.about.principlesTitle}
                      hint={t.about.principlesHint}
                      principles={t.about.principles}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section 03: Engineering Focus & Interactive Stack Lab */}
            <section id="focus" className="border-t border-line-subtle">
              <div className="reveal-section mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24">
                <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                      {t.focus.index} · {t.focus.label}
                    </p>
                    <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                      {t.focus.title}
                    </h2>
                  </div>

                  <div className="min-w-0">
                    <InteractiveSkillLab data={t.focus} />
                  </div>
                </div>
              </div>
            </section>

            {/* Section 04: Interactive Personal Terminal */}
            <section id="playground" className="no-print border-t border-line-subtle">
              <div className="reveal-section mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24">
                <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                      {t.playground.index} · {t.playground.label}
                    </p>
                    <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                      {t.playground.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {t.playground.subtitle}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <PersonalTerminal
                      data={t.playground}
                      locale={locale}
                      onToggleLocale={handleToggleLocale}
                      onJumpSection={handleJumpSection}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Section 05: Contact */}
            <section id="contact" className="border-t border-line-subtle">
              <div className="reveal-section mx-auto max-w-[1080px] px-5 py-16 sm:px-8 sm:py-24">
                <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-[#38BDF8]">
                      {t.contact.index} · {t.contact.label}
                    </p>
                    <h2 className="mt-2.5 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                      {t.contact.title}
                    </h2>
                  </div>

                  <div className="min-w-0">
                    <div className="grid gap-8 lg:grid-cols-[1fr_minmax(15rem,17rem)] lg:items-start">
                      <div className="min-w-0">
                        <p className="max-w-[60ch] text-pretty text-base leading-[1.75] text-ink">
                          {t.contact.body}
                        </p>
                        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-muted">
                          {t.contact.note}
                        </p>

                        <div className="no-print mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                          <MagneticButton
                            href={t.emailHref}
                            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#F3F6FA] px-5 text-sm font-semibold text-[#07090D] transition-colors hover:bg-[#38BDF8]"
                          >
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            <span>{t.contact.emailCta}</span>
                          </MagneticButton>
                          {locale === "en" ? (
                            <MagneticButton
                              href={t.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line bg-[#0E1219] px-5 text-sm font-semibold text-ink transition-colors hover:border-[#38BDF8]/60"
                            >
                              <span>{t.contact.githubCta}</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </MagneticButton>
                          ) : (
                            <MagneticButton
                              href={t.zaloHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line bg-[#0E1219] px-5 text-sm font-semibold text-ink transition-colors hover:border-[#38BDF8]/60"
                            >
                              <MessageCircle
                                className="h-4 w-4 text-[#10B981]"
                                aria-hidden="true"
                              />
                              <span>{t.contact.zaloCta}</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </MagneticButton>
                          )}
                          <CopyUrlButton
                            label={t.contact.copyCta}
                            copiedLabel={t.contact.copiedCta}
                            onCopy={handleCopyLink}
                          />
                          <button
                            type="button"
                            onClick={handlePrint}
                            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md border border-line bg-[#0E1219] px-4 text-sm font-medium text-ink-muted transition-colors hover:border-[#38BDF8]/60 hover:text-ink"
                          >
                            <Printer className="h-4 w-4" aria-hidden="true" />
                            <span>{t.contact.savePdfCta}</span>
                          </button>
                        </div>
                      </div>

                      <LucianQrShareCard
                        url={shareUrl}
                        title={t.contact.qrTitle}
                        copyLabel={t.contact.copyCta}
                        copiedLabel={t.contact.copiedCta}
                        qrAriaPrefix={t.contact.qrAriaPrefix}
                        onCopy={handleCopyLink}
                      />
                    </div>

                    <dl className="mt-10 grid gap-5 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
                      {t.contact.meta.map((item, idx) => (
                        <div key={idx} className="min-w-0">
                          <dt className="font-mono text-xs text-ink-subtle">
                            {item.label}
                          </dt>
                          <dd className="mt-1">
                            {item.href ? (
                              <a
                                href={item.href}
                                target={item.external ? "_blank" : undefined}
                                rel={
                                  item.external
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                className="inline-flex min-h-11 items-center gap-1 break-all font-mono text-sm font-medium text-ink transition-colors hover:text-[#38BDF8]"
                              >
                                <span>{item.value}</span>
                                {item.external && (
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                )}
                              </a>
                            ) : (
                              <span className="inline-flex min-h-11 items-center text-sm font-medium text-ink">
                                {item.value}
                              </span>
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </section>
          </main>

          <footer className="no-print border-t border-line bg-[#07090D]/90 pb-24">
            <div className="mx-auto flex max-w-[1080px] flex-col justify-between gap-4 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:px-8">
              <p className="font-medium text-ink">{t.footer.copyright}</p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleToggleEffects}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-[#0E1219] px-3 font-mono text-[0.8125rem] text-ink-muted transition-colors hover:border-[#38BDF8]/40 hover:text-ink"
                >
                  <SlidersHorizontal
                    className={`h-3.5 w-3.5 ${
                      effectsEnabled ? "text-[#10B981]" : "text-ink-subtle"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {effectsEnabled
                      ? t.footer.effectsOnLabel
                      : t.footer.effectsOffLabel}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.contact.savePdfCta}</span>
                </button>

                <a
                  href="#top"
                  className="inline-flex min-h-11 items-center gap-1 font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  <span>{t.footer.backToTop}</span>
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </footer>
        </div>

        <FloatingDock
          labels={t.dock}
          activeSection={activeSection}
          onOpenPalette={handleOpenPalette}
        />

        <CommandPalette
          open={paletteOpen}
          onClose={handleClosePalette}
          content={t}
          effectsEnabled={effectsEnabled}
          onToggleEffects={handleToggleEffects}
          onToggleLocale={handleToggleLocale}
          onCopyLink={handleCopyLink}
          onPrintResume={handlePrint}
        />
      </div>
    </MotionConfig>
  );
}
