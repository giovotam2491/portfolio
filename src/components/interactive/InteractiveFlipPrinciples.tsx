"use client";

import type { PortfolioContent } from "@/lib/content";

interface InteractiveFlipPrinciplesProps {
  title: string;
  hint: string;
  principles: PortfolioContent["about"]["principles"];
}

export function InteractiveFlipPrinciples({
  title,
  hint,
  principles,
}: InteractiveFlipPrinciplesProps) {
  return (
    <div className="mt-10 border-t border-line pt-8">
      <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{hint}</p>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {principles.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-line bg-[#0E1219]/90 p-5"
          >
            <div>
              <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                {item.index}
              </span>
              <h4 className="mt-2.5 text-base font-semibold leading-snug text-ink">
                {item.title}
              </h4>
              <p className="mt-2 text-sm font-medium leading-[1.6] text-ink">
                {item.summary}
              </p>
              <p className="mt-2.5 text-sm leading-[1.65] text-ink-muted">
                {item.detail}
              </p>
            </div>

            <p className="mt-4 border-t border-line pt-3 font-mono text-xs text-ink-subtle">
              {item.proofTag}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
