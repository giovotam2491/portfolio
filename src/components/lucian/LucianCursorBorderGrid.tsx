// Lucian UX/UI Prompt #228 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#228
"use client";

import { useEffect, useRef } from "react";
import type { PortfolioContent } from "@/lib/content";
import "./lucian-228.css";

interface LucianCursorBorderGridProps {
  ariaLabel: string;
  items: PortfolioContent["focus"]["areas"];
}

export function LucianCursorBorderGrid({
  ariaLabel,
  items,
}: LucianCursorBorderGridProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>(".u228-c"));
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const p = { x: -500, y: -500 };
    let o = 0;
    let oT = 0;
    let raf = 0;
    let last = 0;

    function apply() {
      if (!root) return;
      const rb = root.getBoundingClientRect();
      const k = root.offsetWidth / (rb.width || 1);
      cards.forEach((el) => {
        const r = el.getBoundingClientRect();
        const lx = p.x - (r.left - rb.left) * k;
        const ly = p.y - (r.top - rb.top) * k;
        el.style.setProperty("--cx", `${lx.toFixed(1)}px`);
        el.style.setProperty("--cy", `${ly.toFixed(1)}px`);
        el.style.setProperty("--o", o.toFixed(3));
        const inner = el.firstElementChild as HTMLElement | null;
        if (inner) {
          inner.style.setProperty("--cx", `${(lx - 1.5).toFixed(1)}px`);
          inner.style.setProperty("--cy", `${(ly - 1.5).toFixed(1)}px`);
        }
      });
    }

    function frame(now: number) {
      raf = 0;
      if (!root || !root.isConnected) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      o += (oT - o) * (rm ? 1 : Math.min(1, dt * (oT ? 8 : 2.5)));
      apply();
      if (Math.abs(oT - o) > 0.005) {
        raf = window.requestAnimationFrame(frame);
      }
    }

    function kick() {
      if (!raf) {
        last = performance.now();
        raf = window.requestAnimationFrame(frame);
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (!root || e.pointerType !== "mouse") return;
      const b = root.getBoundingClientRect();
      const k = root.offsetWidth / (b.width || 1);
      p.x = (e.clientX - b.left) * k;
      p.y = (e.clientY - b.top) * k;
      oT = 1;
      apply();
      kick();
    }

    function onPointerLeave() {
      oT = 0;
      kick();
    }

    apply();
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [items]);

  return (
    <div ref={rootRef} className="ux u228">
      <div className="u228-gd" role="list" aria-label={ariaLabel}>
        {items.map((area) => (
          <div key={area.number} className="u228-c" role="listitem">
            <div className="u228-in">
              <div>
                <div className="u228-top">
                  <span className="u228-num">{area.number}</span>
                  <span className="u228-tag">{area.tag}</span>
                </div>
                <h3 className="u228-title">{area.title}</h3>
                <p className="u228-detail">{area.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
