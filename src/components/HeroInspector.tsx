"use client";

import { useState } from "react";
import { Check, Lock, ShieldCheck, Terminal } from "lucide-react";
import type { PortfolioContent } from "@/lib/content";

interface HeroInspectorProps {
  data: PortfolioContent["inspector"];
}

type TabId = "proof" | "security" | "ops";

export function HeroInspector({ data }: HeroInspectorProps) {
  const [activeTab, setActiveTab] = useState<TabId>("proof");
  const [lockSimulated, setLockSimulated] = useState(true);

  return (
    <div className="rounded-xl border border-[#E4E3DC] bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E3DC] bg-[#F2F1EC]/70 px-4 py-3">
        <span className="font-mono text-xs font-medium text-[#52565E]">
          {data.title}
        </span>

        <div
          role="tablist"
          aria-label={data.title}
          className="flex flex-wrap gap-1"
        >
          {data.tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`hero-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`hero-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[36px] cursor-pointer rounded-md px-3 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-[#111214] text-white"
                    : "text-[#52565E] hover:bg-white hover:text-[#111214]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {activeTab === "proof" && (
          <div
            role="tabpanel"
            id="hero-panel-proof"
            aria-labelledby="hero-tab-proof"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="rounded border border-[#E4E3DC] bg-[#FAFAF8] px-2.5 py-1 font-mono text-xs font-medium text-[#111214]">
                {data.proof.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#0F5FFE]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                {lockSimulated ? "HASH_LOCKED" : "REVIEW_OPEN"}
              </span>
            </div>

            <p className="mb-4 text-sm font-semibold text-[#111214]">
              {data.proof.heading}
            </p>

            <ul className="space-y-2.5">
              {data.proof.steps.map((step) => (
                <li
                  key={step.label}
                  className="flex items-start justify-between gap-3 rounded-lg border border-[#E4E3DC] bg-[#FAFAF8] px-3.5 py-3"
                >
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#111214]">
                      {step.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#52565E]">
                      {step.detail}
                    </p>
                  </div>
                  <span className="shrink-0 rounded bg-[#111214] px-2 py-0.5 font-mono text-[11px] font-medium text-[#FAFAF8]">
                    {step.state}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E3DC] pt-4">
              <p className="text-xs font-medium text-[#52565E]">
                {lockSimulated ? data.proof.lockedMessage : data.proof.heading}
              </p>
              <button
                type="button"
                onClick={() => setLockSimulated((prev) => !prev)}
                className="min-h-[40px] cursor-pointer rounded-md border border-[#E4E3DC] bg-[#FAFAF8] px-3 text-xs font-semibold text-[#111214] transition-colors hover:border-[#111214]"
              >
                {data.proof.toggleAction}
              </button>
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div
            role="tabpanel"
            id="hero-panel-security"
            aria-labelledby="hero-tab-security"
          >
            <div className="mb-4 flex items-center gap-2">
              <ShieldCheck
                className="h-4 w-4 text-[#0F5FFE]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-semibold text-[#111214]">
                {data.security.badge}
              </span>
            </div>

            <p className="mb-4 text-sm font-semibold text-[#111214]">
              {data.security.heading}
            </p>

            <ul className="space-y-2.5">
              {data.security.checks.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 rounded-lg border border-[#E4E3DC] bg-[#FAFAF8] px-3.5 py-3"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5FFE]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#111214]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#52565E]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "ops" && (
          <div
            role="tabpanel"
            id="hero-panel-ops"
            aria-labelledby="hero-tab-ops"
          >
            <div className="mb-4 flex items-center gap-2">
              <Terminal
                className="h-4 w-4 text-[#0F5FFE]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-semibold text-[#111214]">
                {data.ops.badge}
              </span>
            </div>

            <p className="mb-4 text-sm font-semibold text-[#111214]">
              {data.ops.heading}
            </p>

            <dl className="divide-y divide-[#E4E3DC] rounded-lg border border-[#E4E3DC] bg-[#FAFAF8]">
              {data.ops.items.map((row) => (
                <div
                  key={row.key}
                  className="flex flex-col justify-between gap-1 px-4 py-3 sm:flex-row sm:items-center"
                >
                  <dt className="font-mono text-xs font-medium text-[#52565E]">
                    {row.key}
                  </dt>
                  <dd className="font-mono text-xs font-semibold text-[#111214]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
