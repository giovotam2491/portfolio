"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { PortfolioContent } from "@/lib/content";
import { SpotlightTiltCard } from "./interactive/SpotlightTiltCard";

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

  const currentStep =
    data.architectureSteps.find((item) => item.step === activeStep) ??
    data.architectureSteps[0];

  return (
    <SpotlightTiltCard maxTilt={3} className="p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <span className="inline-flex items-center rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#38BDF8]">
            {data.badge}
          </span>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#F3F6FA]">
            {data.name}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-[#F3F6FA]">
            {data.tagline}
          </p>
        </div>

        {/* Interactive Tab Switcher */}
        <div
          role="tablist"
          aria-label={data.name}
          className="inline-flex w-full shrink-0 rounded-lg border border-white/10 bg-[#07090D] p-1 sm:w-auto"
        >
          {(
            [
              { id: "overview", label: data.tabs.overview },
              { id: "architecture", label: data.tabs.architecture },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[40px] flex-1 cursor-pointer rounded-md px-3.5 text-xs font-semibold transition-colors sm:flex-initial ${
                  active
                    ? "text-[#07090D]"
                    : "text-[#9AA5B4] hover:text-[#F3F6FA]"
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

      <div className="mt-5">
        <AnimatePresence mode="wait">
          {activeTab === "overview" ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              <p className="max-w-[65ch] text-sm leading-[1.75] text-[#9AA5B4]">
                {data.summary}
              </p>

              <div className="mt-6 grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-3">
                {data.highlights.map((item) => (
                  <div key={item.title}>
                    <h4 className="text-sm font-semibold text-[#F3F6FA]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9AA5B4]">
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
              transition={{ duration: 0.18 }}
              className="space-y-5"
            >
              <p className="font-mono text-xs text-[#9AA5B4]">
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
                          : "border-white/10 bg-[#07090D]/80 hover:border-white/25"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold ${
                          selected ? "text-[#38BDF8]" : "text-[#647082]"
                        }`}
                      >
                        {node.step}
                      </span>
                      <div className="mt-2">
                        <p className="text-xs font-semibold text-[#F3F6FA]">
                          {node.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-[#9AA5B4]">
                          {node.short}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="rounded-lg border border-white/10 bg-[#07090D]/80 p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.step}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                        {currentStep.step} · {currentStep.title}
                      </span>
                      <span className="font-mono text-[11px] text-[#10B981]">
                        {currentStep.tech}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F3F6FA]">
                      {currentStep.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#647082]">
          {data.stackLabel}
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {data.stackGroups.map((group) => (
            <div
              key={group.group}
              className="rounded-lg border border-white/10 bg-[#07090D]/60 p-3.5"
            >
              <p className="font-mono text-[11px] font-semibold text-[#38BDF8]">
                {group.group}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/10 bg-[#141A24] px-2 py-0.5 font-mono text-[11px] text-[#9AA5B4]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SpotlightTiltCard>
  );
}
