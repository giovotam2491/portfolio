"use client";

import { useRef, useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  MapPin,
  QrCode,
  RotateCcw,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { PortfolioContent } from "@/lib/content";

interface ChotMauPreviewProps {
  preview: PortfolioContent["projects"]["featured"]["preview"];
}

type PreviewMode = "pins" | "lock" | "payment";

export function ChotMauPreview({ preview }: ChotMauPreviewProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeMode, setActiveMode] = useState<PreviewMode>("pins");
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedPinId, setSelectedPinId] = useState<string>(
    preview.pages[0]?.pins[0]?.id ?? ""
  );
  const [isLocked, setIsLocked] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const modes = [
    { id: "pins" as const, label: preview.tabs.pins, Icon: MapPin },
    { id: "lock" as const, label: preview.tabs.lock, Icon: Lock },
    { id: "payment" as const, label: preview.tabs.payment, Icon: QrCode },
  ];

  const currentPage = preview.pages[pageIndex] ?? preview.pages[0];
  const activePin =
    currentPage.pins.find((pin) => pin.id === selectedPinId) ??
    currentPage.pins[0];

  function handlePageChange(nextIndex: number) {
    setPageIndex(nextIndex);
    const nextFirstPin = preview.pages[nextIndex]?.pins[0];
    if (nextFirstPin) {
      setSelectedPinId(nextFirstPin.id);
    }
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const total = modes.length;
    let nextIdx = -1;
    if (event.key === "ArrowRight") nextIdx = (index + 1) % total;
    else if (event.key === "ArrowLeft") nextIdx = (index - 1 + total) % total;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = total - 1;

    if (nextIdx >= 0) {
      event.preventDefault();
      setActiveMode(modes[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-white/15 bg-[#07090D]">
      {/* Preview Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 bg-[#0E1219] px-3.5 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-[#10B981]/80" />
          </div>
          <span className="truncate font-mono text-xs text-[#C2CCD9]">
            {preview.url}
          </span>
        </div>
        <span className="rounded border border-white/15 bg-[#141A24] px-2 py-0.5 font-mono text-xs text-[#A3B1C4]">
          {preview.badge}
        </span>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="border-b border-white/15 bg-[#0B1018] px-3 py-2 sm:px-4">
        <div
          role="tablist"
          aria-label={preview.tablistLabel}
          className="flex flex-wrap gap-1.5"
        >
          {modes.map(({ id, label, Icon }, index) => {
            const active = activeMode === id;
            return (
              <button
                key={id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`cm-preview-tab-${id}`}
                aria-selected={active}
                aria-controls={`cm-preview-panel-${id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveMode(id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors sm:flex-initial ${
                  active
                    ? "border-[#38BDF8]/60 bg-[#141A24] text-[#F3F6FA]"
                    : "border-transparent bg-transparent text-[#C2CCD9] hover:border-white/15 hover:text-[#F3F6FA]"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    active ? "text-[#38BDF8]" : "text-[#A3B1C4]"
                  }`}
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preview Body */}
      <div
        role="tabpanel"
        id={`cm-preview-panel-${activeMode}`}
        aria-labelledby={`cm-preview-tab-${activeMode}`}
        className="p-3.5 sm:p-5"
      >
        <AnimatePresence mode="wait">
          {activeMode === "pins" && (
            <motion.div
              key="pins"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-3.5"
            >
              <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
                <div
                  role="group"
                  aria-label={preview.pagesLabel}
                  className="flex flex-wrap gap-2"
                >
                  {preview.pages.map((page, idx) => {
                    const selected = idx === pageIndex;
                    return (
                      <button
                        key={page.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handlePageChange(idx)}
                        className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border px-3 font-mono text-xs transition-colors ${
                          selected
                            ? "border-[#38BDF8]/60 bg-[#38BDF8]/12 font-semibold text-[#38BDF8]"
                            : "border-white/15 bg-[#0E1219] text-[#C2CCD9] hover:border-white/25 hover:text-[#F3F6FA]"
                        }`}
                      >
                        <FileText
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{page.label}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#A3B1C4]">{preview.pinHint}</p>
              </div>

              {/* Proofing Artboard */}
              <div className="rounded-lg border border-white/15 bg-[#0B1018] p-3 sm:p-4">
                <div className="relative rounded-md border border-slate-300 bg-[#F4F6F9] p-3.5 text-[#0F172A] sm:p-4">
                  {/* Print Crop Marks */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-slate-400"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r border-t border-slate-400"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-slate-400"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-slate-400"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 pb-2 font-mono text-xs text-slate-700">
                    <span className="font-semibold text-slate-900">
                      {currentPage.sheetTitle}
                    </span>
                    <span className="tabular-nums">{currentPage.spec}</span>
                  </div>

                  {/* Artwork Canvas + Interactive Coordinate Pins */}
                  <div className="relative mt-3 overflow-hidden rounded border border-slate-800 bg-[#0F172A] px-4 py-7 text-center sm:py-9">
                    <p className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                      {currentPage.headline}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      {currentPage.subline}
                    </p>
                    <span className="mt-3 inline-block rounded border border-sky-400/40 bg-sky-400/10 px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums text-sky-300">
                      {currentPage.hotline}
                    </span>

                    {currentPage.pins.map((pin) => {
                      const isSelected = pin.id === activePin.id;
                      return (
                        <button
                          key={pin.id}
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={`${pin.number} · ${pin.coords} · ${pin.note}`}
                          onClick={() => setSelectedPinId(pin.id)}
                          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                          className="group absolute z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                        >
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold shadow-md transition-transform ${
                              isSelected ? "scale-110" : "group-hover:scale-105"
                            } ${
                              pin.resolved
                                ? isSelected
                                  ? "border-white bg-[#10B981] text-[#07090D]"
                                  : "border-[#10B981] bg-[#07090D] text-[#10B981]"
                                : isSelected
                                  ? "border-white bg-[#38BDF8] text-[#07090D]"
                                  : "border-[#38BDF8] bg-[#07090D] text-[#38BDF8]"
                            }`}
                          >
                            {pin.number}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active Pin Annotation Inspector */}
              <div
                aria-live="polite"
                className="rounded-lg border border-white/15 bg-[#0E1219] p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#38BDF8]">
                    Pin #{activePin.number} · {activePin.coords}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-xs font-medium ${
                      activePin.resolved
                        ? "border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981]"
                        : "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]"
                    }`}
                  >
                    {activePin.resolved ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {activePin.resolved
                        ? preview.resolvedLabel
                        : preview.pendingLabel}
                    </span>
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#F3F6FA]">
                  {activePin.note}
                </p>
                <p className="mt-1 font-mono text-xs text-[#A3B1C4]">
                  {activePin.author}
                </p>
              </div>
            </motion.div>
          )}

          {activeMode === "lock" && (
            <motion.div
              key="lock"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <div className="grid gap-2.5 sm:grid-cols-3">
                <div className="rounded-lg border border-white/15 bg-[#0E1219] px-3 py-2.5 font-mono text-xs">
                  <span className="text-[#A3B1C4]">Version</span>
                  <p className="mt-0.5 font-semibold tabular-nums text-[#F3F6FA]">
                    {preview.lockPanel.version}
                  </p>
                </div>
                <div className="rounded-lg border border-white/15 bg-[#0E1219] px-3 py-2.5 font-mono text-xs">
                  <span className="text-[#A3B1C4]">Integrity</span>
                  <p className="mt-0.5 font-semibold tabular-nums text-[#38BDF8]">
                    {preview.lockPanel.hash}
                  </p>
                </div>
                <div className="rounded-lg border border-white/15 bg-[#0E1219] px-3 py-2.5 font-mono text-xs">
                  <span className="text-[#A3B1C4]">Snapshot</span>
                  <p className="mt-0.5 font-semibold tabular-nums text-[#F3F6FA]">
                    {preview.lockPanel.timestamp}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-white/15 bg-[#0B1018] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-xs font-semibold ${
                      isLocked
                        ? "border-[#10B981]/45 bg-[#10B981]/12 text-[#10B981]"
                        : "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]"
                    }`}
                  >
                    {isLocked ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isLocked
                        ? preview.lockPanel.statusLocked
                        : preview.lockPanel.statusPending}
                    </span>
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#C2CCD9]">
                  {isLocked
                    ? preview.lockPanel.detailLocked
                    : preview.lockPanel.detailPending}
                </p>

                <div className="mt-4 rounded-md border border-white/15 bg-[#07090D] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#A3B1C4]">
                    <span>{preview.lockPanel.signatureLabel}</span>
                    <span className="text-[#F3F6FA]">
                      {preview.lockPanel.signerName}
                    </span>
                  </div>
                  <div className="mt-2.5 flex h-14 items-center justify-center rounded border border-dashed border-white/15 bg-[#0B1018] px-4">
                    <svg
                      viewBox="0 0 240 48"
                      className="h-10 w-48"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M16 32 C 28 12, 42 12, 48 28 C 52 38, 64 14, 76 22 C 84 28, 92 18, 104 26 C 118 35, 134 14, 152 24 C 166 32, 182 22, 220 26"
                        fill="none"
                        stroke={isLocked ? "#10B981" : "#38BDF8"}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={false}
                        animate={{
                          pathLength: isLocked ? 1 : 0.28,
                          opacity: isLocked ? 1 : 0.45,
                        }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.35, ease: "easeOut" }
                        }
                      />
                    </svg>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setIsLocked((prev) => !prev)}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-4 text-xs font-semibold transition-colors ${
                      isLocked
                        ? "border border-white/15 bg-[#0E1219] text-[#F3F6FA] hover:border-[#38BDF8]/60"
                        : "bg-[#F3F6FA] text-[#07090D] hover:bg-[#38BDF8]"
                    }`}
                  >
                    {isLocked ? (
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isLocked
                        ? preview.lockPanel.actionReset
                        : preview.lockPanel.actionLock}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeMode === "payment" && (
            <motion.div
              key="payment"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="grid items-start gap-4 rounded-lg border border-white/15 bg-[#0B1018] p-4 sm:grid-cols-[156px_1fr]"
            >
              {/* Synthetic Geometric QR Preview Box */}
              <div className="mx-auto w-[144px] shrink-0 rounded-lg bg-white p-3 text-[#0F172A] sm:mx-0 sm:w-full">
                <svg
                  viewBox="0 0 100 100"
                  className="h-auto w-full"
                  aria-hidden="true"
                >
                  <rect width="100" height="100" fill="#FFFFFF" />
                  {/* Finder Top-Left */}
                  <rect x="6" y="6" width="24" height="24" rx="2" fill="#0F172A" />
                  <rect x="10" y="10" width="16" height="16" fill="#FFFFFF" />
                  <rect x="14" y="14" width="8" height="8" fill="#0F172A" />
                  {/* Finder Top-Right */}
                  <rect x="70" y="6" width="24" height="24" rx="2" fill="#0F172A" />
                  <rect x="74" y="10" width="16" height="16" fill="#FFFFFF" />
                  <rect x="78" y="14" width="8" height="8" fill="#0F172A" />
                  {/* Finder Bottom-Left */}
                  <rect x="6" y="70" width="24" height="24" rx="2" fill="#0F172A" />
                  <rect x="10" y="74" width="16" height="16" fill="#FFFFFF" />
                  <rect x="14" y="78" width="8" height="8" fill="#0F172A" />
                  {/* Illustrative Matrix Blocks */}
                  <rect x="38" y="10" width="8" height="8" fill="#0F172A" />
                  <rect x="52" y="10" width="10" height="8" fill="#0F172A" />
                  <rect x="38" y="24" width="10" height="8" fill="#0F172A" />
                  <rect x="54" y="24" width="8" height="8" fill="#0F172A" />
                  <rect x="10" y="38" width="8" height="10" fill="#0F172A" />
                  <rect x="24" y="38" width="10" height="8" fill="#0F172A" />
                  <rect x="42" y="42" width="16" height="16" rx="2" fill="#2563EB" />
                  <rect x="66" y="38" width="10" height="8" fill="#0F172A" />
                  <rect x="82" y="38" width="12" height="10" fill="#0F172A" />
                  <rect x="12" y="54" width="16" height="8" fill="#0F172A" />
                  <rect x="38" y="64" width="8" height="10" fill="#0F172A" />
                  <rect x="54" y="64" width="12" height="8" fill="#0F172A" />
                  <rect x="74" y="54" width="10" height="10" fill="#0F172A" />
                  <rect x="38" y="80" width="14" height="12" fill="#0F172A" />
                  <rect x="60" y="78" width="12" height="8" fill="#0F172A" />
                  <rect x="78" y="74" width="16" height="18" fill="#0F172A" />
                </svg>
                <p className="mt-2 text-center font-mono text-[11px] font-semibold text-[#0F172A]">
                  {preview.paymentPanel.qrCaption}
                </p>
              </div>

              <div className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[#38BDF8]">
                    {preview.paymentPanel.providerLabel}
                  </span>
                  <span className="tabular-nums text-[#C2CCD9]">
                    {preview.paymentPanel.orderCode}
                  </span>
                </div>

                <div>
                  <p className="font-display text-xl font-semibold tabular-nums text-[#F3F6FA]">
                    {preview.paymentPanel.amount}
                  </p>
                  <p className="mt-1 text-sm text-[#C2CCD9]">
                    {preview.paymentPanel.depositNote}
                  </p>
                </div>

                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-xs font-semibold ${
                      isPaid
                        ? "border-[#10B981]/45 bg-[#10B981]/12 text-[#10B981]"
                        : "border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]"
                    }`}
                  >
                    {isPaid ? (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isPaid
                        ? preview.paymentPanel.statusPaid
                        : preview.paymentPanel.statusPending}
                    </span>
                  </span>
                </div>

                <div
                  aria-live="polite"
                  className="rounded border border-white/15 bg-[#07090D] px-3 py-2 font-mono text-xs text-[#C2CCD9]"
                >
                  {isPaid
                    ? preview.paymentPanel.webhookPaid
                    : preview.paymentPanel.webhookPending}
                </div>

                <button
                  type="button"
                  onClick={() => setIsPaid((prev) => !prev)}
                  className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-4 text-xs font-semibold transition-colors ${
                    isPaid
                      ? "border border-white/15 bg-[#0E1219] text-[#F3F6FA] hover:border-[#38BDF8]/60"
                      : "bg-[#F3F6FA] text-[#07090D] hover:bg-[#38BDF8]"
                  }`}
                >
                  {isPaid ? (
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {isPaid
                      ? preview.paymentPanel.actionReset
                      : preview.paymentPanel.actionSimulate}
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
