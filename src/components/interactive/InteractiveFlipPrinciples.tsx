"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { PortfolioContent } from "@/lib/content";

interface InteractiveFlipPrinciplesProps {
  title: string;
  hint: string;
  flipHint: string;
  backHint: string;
  principles: PortfolioContent["about"]["principles"];
}

export function InteractiveFlipPrinciples({
  title,
  hint,
  flipHint,
  backHint,
  principles,
}: InteractiveFlipPrinciplesProps) {
  const shouldReduceMotion = useReducedMotion();
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  function toggleCard(id: string) {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="mt-10 border-t border-white/15 pt-8">
      <h3 className="text-sm font-semibold text-[#F3F6FA]">{title}</h3>
      <p className="mt-1 text-xs text-[#A3B1C4]">{hint}</p>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {principles.map((item) => {
          const isFlipped = Boolean(flippedIds[item.id]);

          return (
            <article
              key={item.id}
              className="perspective-1000 group relative rounded-xl"
            >
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { rotateY: isFlipped ? 180 : 0 }
                }
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
                style={
                  shouldReduceMotion
                    ? undefined
                    : { transformStyle: "preserve-3d" }
                }
                className="relative grid min-h-[240px] w-full"
              >
                {/* Front Face */}
                <div
                  aria-hidden={isFlipped}
                  className={`backface-hidden flip-front col-start-1 row-start-1 flex flex-col justify-between rounded-xl border border-white/15 bg-[#0E1219]/90 p-5 transition-colors group-hover:border-[#38BDF8]/40 ${
                    shouldReduceMotion && isFlipped ? "hidden" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                        {item.index}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#A3B1C4] transition-colors group-hover:text-[#38BDF8]">
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{flipHint}</span>
                      </span>
                    </div>

                    <h4 className="mt-3 text-base font-semibold leading-snug text-[#F3F6FA]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-[1.65] text-[#C2CCD9]">
                      {item.summary}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-white/15 pt-3 font-mono text-xs text-[#A3B1C4]">
                    {item.proofTag}
                  </p>
                </div>

                {/* Back Face */}
                <div
                  aria-hidden={!isFlipped}
                  className={`backface-hidden col-start-1 row-start-1 flex flex-col justify-between rounded-xl border border-[#38BDF8]/45 bg-[#121926] p-5 ${
                    shouldReduceMotion
                      ? isFlipped
                        ? ""
                        : "hidden"
                      : "flip-back"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#10B981]">
                        {item.index} · {item.backLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#38BDF8]">
                        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{backHint}</span>
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-[1.65] text-[#F3F6FA]">
                      {item.detail}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex w-fit rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-xs text-[#38BDF8]">
                    {item.proofTag}
                  </span>
                </div>
              </motion.div>

              <button
                type="button"
                aria-expanded={isFlipped}
                aria-label={`${item.title} — ${isFlipped ? backHint : flipHint}`}
                onClick={() => toggleCard(item.id)}
                className="absolute inset-0 z-30 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              />
            </article>
          );
        })}
      </div>
    </div>
  );
}
