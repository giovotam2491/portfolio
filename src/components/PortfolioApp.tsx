"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { CONTENT, type Locale } from "@/lib/content";
import { Header } from "./Header";
import { FeaturedProject } from "./FeaturedProject";
import { CopyUrlButton } from "./CopyUrlButton";

const STORAGE_KEY = "ntt-portfolio-locale";

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>("vi");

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
        return;
      }
    } catch {
      // Ignore storage access errors in private browsing modes.
    }

    document.documentElement.lang = "vi";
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
        {/* Hero: Personal Introduction */}
        <section className="hero-enter mx-auto max-w-[1040px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#555860]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#15803D]"
                  aria-hidden="true"
                />
                <span>{t.hero.status}</span>
              </p>

              <p className="mt-6 text-base font-medium text-[#555860] sm:text-lg">
                {t.hero.greeting}
              </p>
              <h1 className="mt-1.5 text-4xl font-semibold leading-[1.08] tracking-tight text-[#141517] sm:text-5xl lg:text-[3.25rem]">
                {t.hero.name}
              </h1>
              <p className="mt-4 max-w-[46ch] text-lg font-medium leading-snug text-[#141517] sm:text-xl">
                {t.hero.headline}
              </p>
              <p className="mt-4 max-w-[60ch] text-base leading-[1.75] text-[#555860]">
                {t.hero.bio}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#about"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#1858D6] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1246AD]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={t.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#E3E0D8] bg-white px-5 text-sm font-semibold text-[#141517] transition-colors hover:border-[#141517]"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <aside
              aria-label={t.hero.snapshotTitle}
              className="rounded-xl border border-[#E3E0D8] bg-white p-6"
            >
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#555860]">
                {t.hero.snapshotTitle}
              </h2>

              <dl className="mt-4 divide-y divide-[#E3E0D8]">
                {t.hero.snapshot.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 py-3 first:pt-0"
                  >
                    <dt className="font-mono text-xs text-[#555860]">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#141517]">
                      {item.value}
                    </dd>
                  </div>
                ))}

                <div className="flex flex-col gap-1 pt-3">
                  <dt className="font-mono text-xs text-[#555860]">
                    {t.hero.snapshotGithubLabel}
                  </dt>
                  <dd>
                    <a
                      href={t.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 break-all font-mono text-xs font-semibold text-[#1858D6] hover:text-[#1246AD]"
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
            </aside>
          </div>
        </section>

        {/* Section 01: About */}
        <section id="about" className="border-t border-[#E3E0D8]">
          <div className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-xs font-semibold text-[#1858D6]">
                  {t.about.index}
                </p>
                <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[#555860]">
                  {t.about.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#141517] sm:text-[1.75rem]">
                  {t.about.title}
                </h2>
              </div>

              <div>
                <div className="max-w-[65ch] space-y-4 text-base leading-[1.75] text-[#2F3238]">
                  {t.about.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 border-t border-[#E3E0D8] pt-8">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#555860]">
                    {t.about.principlesTitle}
                  </h3>
                  <ul className="mt-4 divide-y divide-[#E3E0D8] border-b border-[#E3E0D8]">
                    {t.about.principles.map((principle) => (
                      <li key={principle.title} className="py-5 first:pt-2">
                        <h4 className="text-base font-semibold text-[#141517]">
                          {principle.title}
                        </h4>
                        <p className="mt-1.5 max-w-[65ch] text-sm leading-[1.7] text-[#555860]">
                          {principle.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Engineering Focus & Stack */}
        <section id="focus" className="border-t border-[#E3E0D8]">
          <div className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-xs font-semibold text-[#1858D6]">
                  {t.focus.index}
                </p>
                <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[#555860]">
                  {t.focus.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#141517] sm:text-[1.75rem]">
                  {t.focus.title}
                </h2>
              </div>

              <div>
                <div className="divide-y divide-[#E3E0D8] border-b border-[#E3E0D8]">
                  {t.focus.areas.map((area) => (
                    <div key={area.number} className="py-6 first:pt-0">
                      <span className="font-mono text-xs font-semibold text-[#1858D6]">
                        {area.number}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-[#141517]">
                        {area.title}
                      </h3>
                      <p className="mt-2 max-w-[65ch] text-sm leading-[1.75] text-[#555860]">
                        {area.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 rounded-xl border border-[#E3E0D8] bg-white p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#555860]">
                    {t.focus.stackTitle}
                  </h3>

                  <dl className="mt-4 divide-y divide-[#E3E0D8]">
                    {t.focus.stackRows.map((row) => (
                      <div
                        key={row.group}
                        className="flex flex-col gap-3 py-4 last:pb-0 sm:flex-row sm:items-start sm:gap-6"
                      >
                        <dt className="shrink-0 font-mono text-xs font-semibold text-[#141517] sm:w-44 sm:pt-1">
                          {row.group}
                        </dt>
                        <dd className="flex flex-wrap gap-1.5">
                          {row.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded border border-[#E3E0D8] bg-[#F9F8F5] px-2.5 py-1 font-mono text-xs text-[#2F3238]"
                            >
                              {tool}
                            </span>
                          ))}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Selected Work */}
        <section id="projects" className="border-t border-[#E3E0D8]">
          <div className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-xs font-semibold text-[#1858D6]">
                  {t.projects.index}
                </p>
                <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[#555860]">
                  {t.projects.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#141517] sm:text-[1.75rem]">
                  {t.projects.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#555860]">
                  {t.projects.intro}
                </p>
              </div>

              <div>
                <FeaturedProject data={t.projects.featured} />

                <div className="mt-6">
                  <a
                    href={t.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#141517] underline decoration-[#E3E0D8] underline-offset-4 transition-colors hover:text-[#1858D6] hover:decoration-[#1858D6]"
                  >
                    <span>{t.projects.moreOnGithubLabel}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 04: Contact */}
        <section id="contact" className="border-t border-[#E3E0D8]">
          <div className="mx-auto max-w-[1040px] px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
              <div>
                <p className="font-mono text-xs font-semibold text-[#1858D6]">
                  {t.contact.index}
                </p>
                <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-[#555860]">
                  {t.contact.label}
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#141517] sm:text-[1.75rem]">
                  {t.contact.title}
                </h2>
              </div>

              <div>
                <p className="max-w-[60ch] text-base leading-[1.75] text-[#2F3238]">
                  {t.contact.body}
                </p>
                <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#555860]">
                  {t.contact.note}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={t.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#1858D6] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1246AD]"
                  >
                    <span>{t.contact.githubCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <CopyUrlButton
                    locale={locale}
                    label={t.contact.copyCta}
                    copiedLabel={t.contact.copiedCta}
                  />
                </div>

                <dl className="mt-10 grid gap-6 border-t border-[#E3E0D8] pt-6 sm:grid-cols-3">
                  {t.contact.meta.map((item) => (
                    <div key={item.label}>
                      <dt className="font-mono text-xs text-[#555860]">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#141517]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E3E0D8] bg-[#F9F8F5]">
        <div className="mx-auto flex max-w-[1040px] flex-col justify-between gap-4 px-5 py-8 text-xs text-[#555860] sm:flex-row sm:items-center sm:px-8">
          <p className="font-medium text-[#141517]">{t.footer.copyright}</p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={t.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 font-mono font-medium text-[#141517] transition-colors hover:text-[#1858D6]"
            >
              <span>{t.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[#555860] transition-colors hover:text-[#141517]"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
