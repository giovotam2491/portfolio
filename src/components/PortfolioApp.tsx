"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { CONTENT, type Locale } from "@/lib/content";
import { Header } from "./Header";
import { HeroInspector } from "./HeroInspector";
import { ChotMauShowcase } from "./ChotMauShowcase";
import { CopyUrlButton } from "./CopyUrlButton";

const STORAGE_KEY = "ntt-portfolio-locale";

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "vi" || paramLang === "en") {
      setLocale(paramLang);
      document.documentElement.lang = paramLang;
      return;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "vi" || saved === "en") {
        setLocale(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors in private browsing modes.
    }
  }, []);

  function handleLocaleChange(next: Locale) {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors.
    }
  }

  const t = CONTENT[locale];

  return (
    <div id="top" className="flex min-h-dvh flex-col">
      <Header
        locale={locale}
        onLocaleChange={handleLocaleChange}
        content={t}
      />

      <main id="main-content" className="flex-1">
        {/* Section 1: Hero */}
        <section className="mx-auto max-w-[1200px] px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F5FFE]">
                {t.hero.eyebrow}
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-[#111214] sm:text-5xl">
                {t.hero.h1}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52565E] sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {t.hero.factStrip.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-[#E4E3DC] bg-white px-2.5 py-1 font-mono text-xs font-medium text-[#111214]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#case-study"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#0F5FFE] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0A4AD1]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={t.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#E4E3DC] bg-white px-5 text-sm font-semibold text-[#111214] transition-colors hover:border-[#111214]"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <HeroInspector data={t.inspector} />
          </div>
        </section>

        {/* Section 2: Flagship Case Study (ChốtMẫu) */}
        <ChotMauShowcase data={t.caseStudy} />

        {/* Section 3: Capabilities & Services */}
        <section
          id="services"
          className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F5FFE]">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#111214] sm:text-4xl">
              {t.services.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52565E]">
              {t.services.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {t.services.items.map((service) => (
              <article
                key={service.index}
                className="lift-card flex flex-col justify-between rounded-xl border border-[#E4E3DC] bg-white p-6 hover:border-[#111214]"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#0F5FFE]">
                    {service.index}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-[#111214]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52565E]">
                    {service.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#E4E3DC] pt-4">
                  {service.deliverables.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#111214]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F5FFE]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Section 4: Workflow & Technical Stack */}
        <section
          id="workflow"
          className="border-y border-[#E4E3DC] bg-[#F2F1EC]/70 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F5FFE]">
              {t.workflow.eyebrow}
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-[#111214] sm:text-4xl">
              {t.workflow.title}
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {t.workflow.steps.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-[#E4E3DC] bg-white p-5"
                >
                  <span className="font-mono text-xs font-semibold text-[#0F5FFE]">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-[#111214]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52565E]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-xl border border-[#E4E3DC] bg-white p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#52565E]">
                {t.workflow.stackTitle}
              </h3>

              <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {t.workflow.stackGroups.map((group) => (
                  <div key={group.group}>
                    <h4 className="text-sm font-semibold text-[#111214]">
                      {group.group}
                    </h4>
                    <ul className="mt-2.5 space-y-1.5">
                      {group.tools.map((tool) => (
                        <li
                          key={tool}
                          className="font-mono text-xs text-[#52565E]"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Closing CTA */}
        <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
          <div className="rounded-2xl border border-[#E4E3DC] bg-white p-8 sm:p-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F5FFE]">
              {t.closing.eyebrow}
            </p>
            <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-[#111214] sm:text-3xl">
              {t.closing.title}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#52565E]">
              {t.closing.subtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={t.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#0F5FFE] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0A4AD1]"
              >
                <span>{t.closing.githubCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <CopyUrlButton
                locale={locale}
                label={t.closing.copyCta}
                copiedLabel={t.closing.copiedCta}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4E3DC] bg-[#FAFAF8]">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-5 py-8 text-xs text-[#52565E] sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-semibold text-[#111214]">{t.footer.name}</p>
            <p className="mt-0.5">{t.footer.role}</p>
          </div>
          <div className="flex flex-col gap-1 sm:items-end">
            <p>{t.footer.location}</p>
            <a
              href={t.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 font-mono font-medium text-[#111214] hover:text-[#0F5FFE]"
            >
              <span>{t.footer.githubLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
