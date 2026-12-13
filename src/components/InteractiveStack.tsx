"use client";

import { useState } from "react";
import { Filter, X } from "lucide-react";
import type { FocusTrackId, PortfolioContent } from "@/lib/content";
import { SpotlightCard } from "./SpotlightCard";

interface InteractiveStackProps {
  data: PortfolioContent["focus"];
}

export function InteractiveStack({ data }: InteractiveStackProps) {
  const [activeFocusId, setActiveFocusId] = useState<FocusTrackId | null>(null);
  const [activeGroupIdx, setActiveGroupIdx] = useState<number | null>(null);
  const [activeTool, setActiveTool] = useState<string>("Next.js (App Router)");

  const activeFocus =
    data.areas.find((area) => area.id === activeFocusId) ?? null;

  const allTools = data.stackRows.flatMap((row) =>
    row.tools.map((tool) => ({ tool, group: row.group })),
  );

  const visibleRows =
    activeGroupIdx === null
      ? data.stackRows
      : [data.stackRows[activeGroupIdx]].filter(Boolean);

  const activeToolGroup =
    allTools.find((entry) => entry.tool === activeTool)?.group ??
    data.stackRows[0]?.group ??
    "";

  function handleSelectFocus(id: FocusTrackId) {
    setActiveFocusId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        const track = data.areas.find((a) => a.id === next);
        if (track?.relatedTools[0]) {
          setActiveTool(track.relatedTools[0]);
        }
      }
      return next;
    });
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
          <Filter className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{data.filterHint}</span>
        </p>
        {activeFocusId && (
          <button
            type="button"
            onClick={() => setActiveFocusId(null)}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{data.clearFilterLabel}</span>
          </button>
        )}
      </div>

      <div className="space-y-3">
        {data.areas.map((area) => {
          const selected = activeFocusId === area.id;
          return (
            <SpotlightCard
              key={area.id}
              className={`rounded-xl border transition-colors ${
                selected
                  ? "border-[var(--accent-border)] bg-[var(--surface)]"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
              }`}
            >
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectFocus(area.id)}
                className="w-full cursor-pointer p-5 text-left sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {area.number}
                  </span>
                  <span className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                    {area.relatedTools.length}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-[var(--ink)]">
                  {area.title}
                </h3>
                <p className="mt-2 max-w-[65ch] text-sm leading-[1.75] text-[var(--ink-muted)]">
                  {area.detail}
                </p>
              </button>
            </SpotlightCard>
          );
        })}
      </div>

      <SpotlightCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {data.stackTitle}
          </h3>
          <span className="text-xs text-[var(--ink-muted)]">{data.toolHint}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={activeGroupIdx === null}
            onClick={() => setActiveGroupIdx(null)}
            className={`min-h-[40px] cursor-pointer rounded-md border px-3 font-mono text-xs font-medium transition-colors ${
              activeGroupIdx === null
                ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            {data.allCategoryLabel} ({allTools.length})
          </button>

          {data.stackRows.map((row, idx) => {
            const active = activeGroupIdx === idx;
            return (
              <button
                key={row.group}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveGroupIdx(idx)}
                className={`min-h-[40px] cursor-pointer rounded-md border px-3 font-mono text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {row.group} ({row.tools.length})
              </button>
            );
          })}
        </div>

        <div className="mt-5 space-y-4">
          {visibleRows.map((row) => (
            <div key={row.group} className="space-y-2">
              {activeGroupIdx === null && (
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  {row.group}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {row.tools.map((tool) => {
                  const isToolSelected = activeTool === tool;
                  const matchesFocus =
                    !activeFocus || activeFocus.relatedTools.includes(tool);

                  return (
                    <button
                      key={tool}
                      type="button"
                      aria-pressed={isToolSelected}
                      onClick={() => setActiveTool(tool)}
                      className={`min-h-[38px] cursor-pointer rounded-md border px-3 font-mono text-xs transition-all ${
                        isToolSelected
                          ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-white"
                          : activeFocus && matchesFocus
                            ? "border-[var(--accent-border)] bg-[var(--accent-soft)] font-medium text-[var(--accent)]"
                            : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                      } ${!matchesFocus && !isToolSelected ? "opacity-45" : ""}`}
                    >
                      {tool}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div
          role="region"
          aria-live="polite"
          className="mt-5 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[var(--ink)]">
              {activeTool}
            </span>
            <span className="font-mono text-[11px] text-[var(--accent)]">
              {activeToolGroup}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {data.toolNotes[activeTool] ?? ""}
          </p>
        </div>
      </SpotlightCard>
    </div>
  );
}
