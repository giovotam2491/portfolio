"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "aside";
  ariaLabel?: string;
}

export function SpotlightCard({
  children,
  className = "",
  as = "div",
  ariaLabel,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    el.dataset.hovered = "true";
  }

  function handlePointerLeave() {
    const el = ref.current;
    if (!el) return;
    el.dataset.hovered = "false";
  }

  const Component = as;

  return (
    <Component
      ref={ref as React.RefObject<never>}
      aria-label={ariaLabel}
      data-hovered="false"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-surface overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
      />
      <div className="relative z-10">{children}</div>
    </Component>
  );
}
