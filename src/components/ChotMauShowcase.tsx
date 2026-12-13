"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, FileCheck2, Lock } from "lucide-react";
import type { PortfolioContent } from "@/lib/content";

interface ChotMauShowcaseProps {
  data: PortfolioContent["caseStudy"];
}

export function ChotMauShowcase({ data }: ChotMauShowcaseProps) {
  const [view, setView] = useState<"proof" | "ops">("proof");
  const [selectedPinId, setSelectedPinId] = useState<number>(1);
  const [isSigned, setIsSigned] = useState<boolean>(true);

  const activePin =
    data.proofMock.pins.find((pin) => pin.id === selectedPinId) ??
    data.proofMock.pins[0];

  return (
    <section
      id="case-study"
      className="border-y border-[#2B2E35] bg-[#111214] py-20 text-[#FAFAF8] sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6698FF]">
              {data.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {data.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B6BAC2]">
              {data.summary}
            </p>
          </div>

          <div
            role="group"
            aria-label={data.viewToggleLabel}
            className="inline-flex w-full rounded-lg border border-[#2B2E35] bg-[#1A1C20] p-1 sm:w-auto"
          >
            {data.views.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setView(item.id)}
                  className={`min-h-[42px] flex-1 cursor-pointer rounded-md px-4 text-xs font-semibold transition-colors sm:flex-initial ${
                    active
                      ? "bg-[#0F5FFE] text-white"
                      : "text-[#B6BAC2] hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Product UI Frame */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#2B2E35] bg-[#1A1C20]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2B2E35] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5 font-mono text-xs text-[#E4E3DC]">
              <FileCheck2
                className="h-4 w-4 text-[#6698FF]"
                aria-hidden="true"
              />
              <span>
                {view === "proof"
                  ? data.proofMock.docTitle
                  : data.opsMock.heading}
              </span>
            </div>
            <span className="rounded border border-[#2B2E35] bg-[#111214] px-2.5 py-1 font-mono text-[11px] text-[#B6BAC2]">
              {view === "proof" ? data.proofMock.versionTag : "payOS + Stream"}
            </span>
          </div>

          {view === "proof" ? (
            <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1.35fr_0.9fr]">
              {/* Interactive Artwork Canvas */}
              <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-lg border border-[#2B2E35] bg-[#111214] p-5">
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(#52565E 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                  aria-hidden="true"
                />

                {/* Simulated Print Proof Spec Sheet */}
                <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#8A8F99]">
                  <span>2400 × 900 mm · CMYK</span>
                  <span>BLEED: 5 mm</span>
                </div>

                <div className="relative z-10 my-6 rounded-md border border-[#2B2E35] bg-[#1A1C20] px-6 py-10 text-center">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#6698FF]">
                    STUDIO SIGNAGE PROOF
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    MỘC MIÊN ARCHIVE
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#8A8F99]">
                    ANODIZED ALUMINUM · WARM LED BACKLIT
                  </p>
                </div>

                {/* Clickable Pin Markers */}
                {data.proofMock.pins.map((pin) => {
                  const isSelected = pin.id === activePin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setSelectedPinId(pin.id)}
                      aria-label={`${pin.label} (${pin.status})`}
                      aria-pressed={isSelected}
                      style={{
                        left: `${pin.xPercent}%`,
                        top: `${pin.yPercent}%`,
                      }}
                      className={`absolute z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-transform ${
                        isSelected
                          ? "scale-110 border-white bg-[#0F5FFE] text-white"
                          : "border-[#111214] bg-white text-[#111214] hover:scale-105"
                      }`}
                    >
                      {pin.id}
                    </button>
                  );
                })}

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A8F99]">
                  <span>{data.proofMock.hint}</span>
                </div>
              </div>

              {/* Selected Pin Inspector & Signature Lock */}
              <div className="flex flex-col justify-between gap-4 rounded-lg border border-[#2B2E35] bg-[#111214] p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#6698FF]">
                      PIN #{activePin.id} · {activePin.author}
                    </span>
                    <span className="rounded bg-[#1A1C20] px-2 py-0.5 font-mono text-[11px] text-[#E4E3DC]">
                      {activePin.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-white">
                    {activePin.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B6BAC2]">
                    {activePin.note}
                  </p>

                  <div className="mt-5 flex gap-2">
                    {data.proofMock.pins.map((pin) => (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => setSelectedPinId(pin.id)}
                        className={`min-h-[38px] min-w-[44px] cursor-pointer rounded border px-3 font-mono text-xs font-medium transition-colors ${
                          pin.id === activePin.id
                            ? "border-[#0F5FFE] bg-[#0F5FFE]/15 text-white"
                            : "border-[#2B2E35] text-[#8A8F99] hover:text-white"
                        }`}
                      >
                        #{pin.id}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#2B2E35] pt-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#E4E3DC]">
                    {isSigned ? (
                      <Lock
                        className="h-4 w-4 text-[#6698FF]"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="h-4 w-4 text-[#8A8F99]"
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {isSigned
                        ? data.proofMock.signedLabel
                        : data.proofMock.signLabel}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsSigned((prev) => !prev)}
                    className="mt-3 min-h-[42px] w-full cursor-pointer rounded-md border border-[#2B2E35] bg-[#1A1C20] px-3 text-xs font-semibold text-white transition-colors hover:border-[#6698FF]"
                  >
                    {data.proofMock.signAction}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-5 sm:p-6">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#2B2E35] font-mono text-xs text-[#8A8F99]">
                      <th className="py-2.5 pr-4 font-medium">ID</th>
                      <th className="py-2.5 pr-4 font-medium">Stage</th>
                      <th className="py-2.5 pr-4 font-medium">Billing</th>
                      <th className="py-2.5 font-medium">Integrity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2B2E35]">
                    {data.opsMock.rows.map((row) => (
                      <tr key={row.orderCode}>
                        <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-white">
                          {row.orderCode}
                        </td>
                        <td className="py-3.5 pr-4 text-xs text-[#E4E3DC]">
                          {row.stage}
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-xs text-[#6698FF]">
                          {row.payment}
                        </td>
                        <td className="py-3.5 font-mono text-xs text-[#B6BAC2]">
                          {row.integrity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 border-t border-[#2B2E35] pt-4 text-xs leading-relaxed text-[#8A8F99]">
                {data.opsMock.streamNote}
              </p>
            </div>
          )}
        </div>

        {/* 4 Engineering Breakdown Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {data.pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="lift-card rounded-xl border border-[#2B2E35] bg-[#1A1C20] p-6 hover:border-[#52565E]"
            >
              <p className="font-mono text-xs font-medium text-[#6698FF]">
                {pillar.tag}
              </p>
              <h3 className="mt-2.5 text-lg font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B6BAC2]">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>

        {/* Architecture Flow Diagram */}
        <div className="mt-10 rounded-xl border border-[#2B2E35] bg-[#1A1C20] p-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#B6BAC2]">
            {data.architectureTitle}
          </h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {data.architectureNodes.map((node, index) => (
              <div
                key={node.step}
                className="relative flex flex-col justify-between rounded-lg border border-[#2B2E35] bg-[#111214] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#6698FF]">
                    {node.step}
                  </span>
                  {index < data.architectureNodes.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[#52565E] lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="mt-3">
                  <p className="text-sm font-semibold text-white">
                    {node.title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#8A8F99]">
                    {node.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-[#2B2E35] pt-5">
            <p className="font-mono text-xs text-[#8A8F99]">
              {data.stackLabel}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {data.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#2B2E35] bg-[#111214] px-2.5 py-1 font-mono text-xs text-[#E4E3DC]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
