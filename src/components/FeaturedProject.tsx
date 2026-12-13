"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Play, Square } from "lucide-react";
import type { PortfolioContent } from "@/lib/content";
import { SpotlightCard } from "./SpotlightCard";

interface FeaturedProjectProps {
  data: PortfolioContent["projects"]["featured"];
}

export function FeaturedProject({ data }: FeaturedProjectProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [tracing, setTracing] = useState(false);

  const steps = data.architectureSteps;
  const activeStep = steps[activeStepIndex] ?? steps[0];

  useEffect(() => {
    if (!tracing) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTracing(false);
      return;
    }

    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setTracing(false);
          return prev;
        }
        return prev + 1;
      });
    }, 900);

    return () => window.clearInterval(timer);
  }, [tracing, steps.length]);

  function handleToggleTrace() {
    if (tracing) {
      setTracing(false);
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setActiveStepIndex((prev) => (prev + 1) % steps.length);
      return;
    }

    setActiveStepIndex(0);
    setTracing(true);
  }

  function handleSelectStep(idx: number) {
    setTracing(false);
    setActiveStepIndex(idx);
  }

  return (
    <SpotlightCard
      as="article"
      className="lift-card rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--border-strong)] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent)]">
          {data.badge}
        </span>
      </div>

      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        {data.name}
      </h3>
      <p className="mt-1.5 text-sm font-medium text-[var(--ink)]">
        {data.tagline}
      </p>
      <p className="mt-3 max-w-[65ch] text-sm leading-[1.75] text-[var(--ink-muted)]">
        {data.summary}
      </p>

      <div className="mt-6 grid gap-5 border-t border-[var(--border)] pt-6 sm:grid-cols-3">
        {data.highlights.map((item) => (
          <div key={item.title}>
            <h4 className="text-sm font-semibold text-[var(--ink)]">
              {item.title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-[var(--border)] pt-5">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="chotmau-architecture"
          onClick={() => {
            setExpanded((prev) => !prev);
            if (expanded) setTracing(false);
          }}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
        >
          <span>{expanded ? data.collapseLabel : data.expandLabel}</span>
          <ChevronDown
            className={`h-4 w-4 text-[var(--ink-muted)] transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {expanded && (
          <div id="chotmau-architecture" className="mt-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                {data.architectureTitle}
              </h4>
              <button
                type="button"
                onClick={handleToggleTrace}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
              >
                {tracing ? (
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{tracing ? data.traceStopLabel : data.traceStartLabel}</span>
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((node, idx) => {
                const isSelected = idx === activeStepIndex;
                return (
                  <button
                    key={node.step}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectStep(idx)}
                    className={`cursor-pointer rounded-lg border p-3.5 text-left transition-colors ${
                      isSelected
                        ? "pulse-ring border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                        {node.step}
                      </span>
                      {isSelected && (
                        <span
                          className="h-2 w-2 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-2 text-xs font-semibold text-[var(--ink)]">
                      {node.title}
                    </p>
                    <p className="mt-1 break-words font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
                      {node.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            {activeStep && (
              <div
                role="region"
                aria-live="polite"
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-4"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {data.activeStepLabel} · {activeStep.step} {activeStep.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {activeStep.flowDetail}
                </p>
              </div>
            )}

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                {data.stackLabel}
              </h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {data.stack.map((tech) => {
                  const highlighted =
                    activeStep?.relatedStack.includes(tech) ?? false;
                  return (
                    <span
                      key={tech}
                      className={`rounded border px-2.5 py-1 font-mono text-xs transition-colors ${
                        highlighted
                          ? "border-[var(--accent-border)] bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)]"
                      }`}
                    >
                      {tech}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}
