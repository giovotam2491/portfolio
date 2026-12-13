"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { PortfolioContent } from "@/lib/content";

interface FeaturedProjectProps {
  data: PortfolioContent["projects"]["featured"];
}

export function FeaturedProject({ data }: FeaturedProjectProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="lift-card rounded-xl border border-[#E3E0D8] bg-white p-6 hover:border-[#141517]/30 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded border border-[#1858D6]/20 bg-[#EDF3FF] px-2.5 py-1 font-mono text-xs font-medium text-[#1858D6]">
          {data.badge}
        </span>
      </div>

      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#141517]">
        {data.name}
      </h3>
      <p className="mt-1.5 text-sm font-medium text-[#141517]">
        {data.tagline}
      </p>
      <p className="mt-3 max-w-[65ch] text-sm leading-[1.75] text-[#555860]">
        {data.summary}
      </p>

      <div className="mt-6 grid gap-5 border-t border-[#E3E0D8] pt-6 sm:grid-cols-3">
        {data.highlights.map((item) => (
          <div key={item.title}>
            <h4 className="text-sm font-semibold text-[#141517]">
              {item.title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[#555860]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-[#E3E0D8] pt-5">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="chotmau-architecture"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[#E3E0D8] bg-[#F9F8F5] px-4 text-xs font-semibold text-[#141517] transition-colors hover:border-[#141517]"
        >
          <span>{expanded ? data.collapseLabel : data.expandLabel}</span>
          <ChevronDown
            className={`h-4 w-4 text-[#555860] transition-transform ${
              expanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {expanded && (
          <div id="chotmau-architecture" className="mt-6 space-y-6">
            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#555860]">
                {data.architectureTitle}
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {data.architectureSteps.map((node) => (
                  <div
                    key={node.step}
                    className="rounded-lg border border-[#E3E0D8] bg-[#F9F8F5] p-3.5"
                  >
                    <span className="font-mono text-xs font-semibold text-[#1858D6]">
                      {node.step}
                    </span>
                    <p className="mt-2 text-xs font-semibold text-[#141517]">
                      {node.title}
                    </p>
                    <p className="mt-1 break-words font-mono text-[11px] leading-relaxed text-[#555860]">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#555860]">
                {data.stackLabel}
              </h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {data.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#E3E0D8] bg-[#F9F8F5] px-2.5 py-1 font-mono text-xs text-[#141517]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
