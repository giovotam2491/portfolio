"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { PortfolioContent } from "@/lib/content";
import { SpotlightTiltCard } from "./SpotlightTiltCard";

interface InteractiveSkillLabProps {
  data: PortfolioContent["focus"];
}

export function InteractiveSkillLab({ data }: InteractiveSkillLabProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    data.categories[0]?.id ?? "frontend"
  );
  const [selectedToolName, setSelectedToolName] = useState<string>(
    data.categories[0]?.tools[0]?.name ?? ""
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeCategory =
    data.categories.find((cat) => cat.id === activeCategoryId) ??
    data.categories[0];

  const activeTool =
    activeCategory.tools.find((t) => t.name === selectedToolName) ??
    activeCategory.tools[0];

  useEffect(() => {
    const exists = activeCategory.tools.some(
      (t) => t.name === selectedToolName
    );
    if (!exists && activeCategory.tools[0]) {
      setSelectedToolName(activeCategory.tools[0].name);
    }
  }, [activeCategory, selectedToolName]);

  function handleSelectCategory(id: string) {
    setActiveCategoryId(id);
    const nextCat = data.categories.find((c) => c.id === id);
    if (nextCat?.tools[0]) {
      setSelectedToolName(nextCat.tools[0].name);
    }
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const total = data.categories.length;
    let nextIdx = -1;
    if (event.key === "ArrowRight") nextIdx = (index + 1) % total;
    else if (event.key === "ArrowLeft") nextIdx = (index - 1 + total) % total;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = total - 1;

    if (nextIdx >= 0) {
      event.preventDefault();
      const targetCat = data.categories[nextIdx];
      handleSelectCategory(targetCat.id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <div className="space-y-8">
      {/* 3 Core Focus Cards with flat spotlight (no tilt on dense text) */}
      <div className="grid gap-4 md:grid-cols-3">
        {data.areas.map((area) => (
          <SpotlightTiltCard
            key={area.number}
            tilt={false}
            className="h-full p-5 sm:p-6"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                    {area.number}
                  </span>
                  <span className="font-mono text-xs text-[#A3B1C4]">
                    {area.tag}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold leading-snug text-[#F3F6FA]">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#C2CCD9]">
                  {area.detail}
                </p>
              </div>
            </div>
          </SpotlightTiltCard>
        ))}
      </div>

      {/* Interactive Stack Explorer */}
      <div className="rounded-xl border border-white/15 bg-[#0E1219]/90 p-5 sm:p-6">
        <div>
          <h3 className="text-sm font-semibold text-[#F3F6FA]">
            {data.labTitle}
          </h3>
          <p className="mt-1 text-sm text-[#C2CCD9]">{data.labHint}</p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label={data.labTitle}
          className="mt-5 flex flex-wrap gap-1.5 rounded-lg border border-white/15 bg-[#07090D] p-1"
        >
          {data.categories.map((category, index) => {
            const active = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`skill-tab-${category.id}`}
                aria-selected={active}
                aria-controls={`skill-panel-${category.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => handleSelectCategory(category.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative min-h-11 cursor-pointer rounded-md px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? "text-[#07090D]"
                    : "text-[#C2CCD9] hover:text-[#F3F6FA]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-category-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-md bg-[#38BDF8]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 font-semibold">
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`skill-panel-${activeCategory.id}`}
          aria-labelledby={`skill-tab-${activeCategory.id}`}
        >
          {/* Tool Chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {activeCategory.tools.map((tool) => {
              const selected = tool.name === activeTool.name;
              return (
                <motion.button
                  key={tool.name}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  aria-pressed={selected}
                  onClick={() => setSelectedToolName(tool.name)}
                  className={`min-h-11 cursor-pointer rounded-md border px-3 font-mono text-xs transition-colors ${
                    selected
                      ? "border-[#38BDF8] bg-[#38BDF8]/12 font-semibold text-[#38BDF8]"
                      : "border-white/15 bg-[#141A24] text-[#C2CCD9] hover:border-white/30 hover:text-[#F3F6FA]"
                  }`}
                >
                  {tool.name}
                </motion.button>
              );
            })}
          </div>

          {/* Active Tool Inspector */}
          <div
            aria-live="polite"
            className="mt-5 rounded-lg border border-white/15 bg-[#07090D]/80 p-4 sm:p-5"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory.id}-${activeTool.name}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-sm font-semibold text-[#38BDF8]">
                    {activeTool.name}
                  </p>
                  <span className="rounded border border-white/15 bg-[#141A24] px-2.5 py-1 font-mono text-xs text-[#10B981]">
                    {activeTool.context}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F3F6FA]">
                  {activeTool.summary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
