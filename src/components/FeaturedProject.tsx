"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { PortfolioContent } from "@/lib/content";
import { SpotlightTiltCard } from "./interactive/SpotlightTiltCard";
import { ChotMauPreview } from "./interactive/ChotMauPreview";

interface FeaturedProjectProps {
  data: PortfolioContent["projects"]["featured"];
}

export function FeaturedProject({ data }: FeaturedProjectProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture">(
    "overview"
  );
  const [activeStep, setActiveStep] = useState<string>(
    data.architectureSteps[0]?.step ?? "01"
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentStep =
    data.architectureSteps.find((item) => item.step === activeStep) ??
    data.architectureSteps[0];

  const tabs = [
    { id: "overview" as const, label: data.tabs.overview },
    { id: "architecture" as const, label: data.tabs.architecture },
  ];

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIdx = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      nextIdx = index === 0 ? 1 : 0;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = 1;
    }

    if (nextIdx >= 0) {
      event.preventDefault();
      setActiveTab(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <SpotlightTiltCard tilt={false} className="p-4 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <span className="inline-flex items-center rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#38BDF8]">
            {data.badge}
          </span>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-ink">
            {data.name}
          </h3>
          <p className="mt-2 text-base font-medium leading-snug text-ink">
            {data.tagline}
          </p>
        </div>

        {/* Interactive Tab Switcher */}
        <div
          role="tablist"
          aria-label={data.name}
          className="inline-flex w-full shrink-0 rounded-lg border border-line bg-[#07090D] p-1 sm:w-auto"
        >
          {tabs.map((tab, index) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`chotmau-tab-${tab.id}`}
                aria-selected={active}
                aria-controls={active ? `chotmau-panel-${tab.id}` : undefined}
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative min-h-11 flex-1 cursor-pointer rounded-md px-4 text-sm font-semibold transition-colors sm:flex-initial ${
                  active
                    ? "text-[#07090D]"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="chotmau-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-md bg-[#38BDF8]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`chotmau-panel-${activeTab}`}
        aria-labelledby={`chotmau-tab-${activeTab}`}
        className="mt-5"
      >
        <AnimatePresence mode="wait">
          {activeTab === "overview" ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
            >
              <p className="max-w-[65ch] text-pretty text-base leading-[1.75] text-ink-muted">
                {data.summary}
              </p>

              <ChotMauPreview preview={data.preview} />

              <div className="mt-6 grid gap-5 border-t border-line pt-5 sm:grid-cols-3">
                {data.highlights.map((item, idx) => (
                  <div key={idx}>
                    <h4 className="text-base font-semibold leading-snug text-ink">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-5"
            >
              <p className="text-sm leading-relaxed text-ink-muted">
                {data.architectureHint}
              </p>

              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {data.architectureSteps.map((node) => {
                  const selected = node.step === currentStep.step;
                  return (
                    <motion.button
                      key={node.step}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      aria-pressed={selected}
                      onClick={() => setActiveStep(node.step)}
                      className={`flex min-h-[76px] cursor-pointer flex-col justify-between rounded-lg border p-3.5 text-left transition-colors ${
                        selected
                          ? "border-[#38BDF8] bg-[#38BDF8]/10"
                          : "border-line bg-[#07090D]/80 hover:border-white/30"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold ${
                          selected ? "text-[#38BDF8]" : "text-ink-subtle"
                        }`}
                      >
                        {node.step}
                      </span>
                      <div className="mt-2">
                        <p className="text-sm font-semibold leading-snug text-ink">
                          {node.title}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-ink-muted">
                          {node.short}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div
                aria-live="polite"
                className="rounded-lg border border-line bg-[#07090D]/80 p-4"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.step}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-[#38BDF8]">
                        {currentStep.step} · {currentStep.title}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">
                        {currentStep.tech}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink">
                      {currentStep.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 border-t border-line pt-5">
        {activeTab === "overview" && (
          <div className="mb-5">
            <p className="font-mono text-xs text-ink-subtle">{data.stackLabel}</p>
            <p className="mt-2 font-mono text-[0.8125rem] leading-relaxed text-ink-muted sm:text-sm">
              {data.stackSummary}
            </p>
          </div>
        )}

        <div
          className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${
            activeTab === "overview" ? "border-t border-line pt-4" : ""
          }`}
        >
          <p className="text-sm leading-relaxed text-ink-muted">{data.demoNote}</p>
          <a
            href="#contact"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-[#38BDF8]/50 bg-[#38BDF8]/10 px-4 text-sm font-semibold text-[#38BDF8] transition-colors hover:bg-[#38BDF8] hover:text-[#07090D]"
          >
            <span>{data.walkthroughCta}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </SpotlightTiltCard>
  );
}
