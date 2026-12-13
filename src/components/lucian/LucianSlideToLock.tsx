// Lucian UX/UI Prompt #462 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#462
"use client";

import { useEffect, useRef } from "react";
import "./lucian-462.css";

interface LucianSlideToLockProps {
  locked: boolean;
  slideLabel: string;
  doneLabel: string;
  ariaLabel: string;
  liveDoneText: string;
  onConfirm: () => void;
}

export function LucianSlideToLock({
  locked,
  slideLabel,
  doneLabel,
  ariaLabel,
  liveDoneText,
  onConfirm,
}: LucianSlideToLockProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const liveRef = useRef<HTMLParagraphElement | null>(null);

  const lockedRef = useRef(locked);
  const liveDoneTextRef = useRef(liveDoneText);
  const onConfirmRef = useRef(onConfirm);

  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);

  useEffect(() => {
    liveDoneTextRef.current = liveDoneText;
  }, [liveDoneText]);

  useEffect(() => {
    onConfirmRef.current = onConfirm;
  }, [onConfirm]);

  useEffect(() => {
    const root = rootRef.current;
    const tr = trackRef.current;
    const th = thumbRef.current;
    const live = liveRef.current;
    if (!root || !tr || !th || !live) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const TH = 52;
    const PAD = 4;
    const DONE_W = 224;

    function getMax(widthOverride?: number) {
      const w = widthOverride ?? (tr ? tr.offsetWidth : 280) ?? 280;
      return Math.max(80, w - TH - PAD * 2);
    }

    let x = 0;
    let v = 0;
    let target = 0;
    let raf = 0;
    let drag: {
      x0: number;
      b: number;
      k: number;
      lx: number;
      lt: number;
      vel: number;
    } | null = null;
    let done = lockedRef.current;
    let tIdle = 0;
    let tBack = 0;

    function paint(xr: number) {
      if (!root || !th) return;
      const max = getMax();
      const px = Math.max(0, Math.min(max, xr));
      const q = Math.min(0.16, Math.max(0, -xr) / 36);
      const p = max > 0 ? px / max : 0;
      root.style.setProperty("--u462-x", `${px.toFixed(2)}px`);
      root.style.setProperty("--u462-p", p.toFixed(3));
      th.style.setProperty("--u462-qx", (1 - q).toFixed(3));
      th.style.setProperty("--u462-qy", (1 + q * 0.5).toFixed(3));
      th.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    }

    function finish(notifyParent: boolean) {
      if (!root || !th || !live) return;
      done = true;
      window.cancelAnimationFrame(raf);
      raf = 0;
      root.classList.remove("is-run", "is-back");
      root.classList.add("is-done");
      const doneWidth = Math.min(DONE_W, tr?.offsetWidth || DONE_W);
      x = Math.max(0, doneWidth - TH - PAD * 2);
      target = x;
      paint(x);
      th.setAttribute("aria-valuetext", "done");
      live.textContent = liveDoneTextRef.current;
      if (notifyParent) {
        onConfirmRef.current();
      }
    }

    function onRest() {
      const max = getMax();
      if (target >= max && !done && !drag) {
        finish(true);
      }
    }

    function frame() {
      raf = 0;
      if (!root || !root.isConnected) return;
      const max = getMax();
      for (let i = 0; i < 4; i++) {
        const a = 260 * (target - x) - 15 * v;
        v += a / 240;
        x += v / 240;
      }
      paint(x);
      if (target >= max && !drag && !done && x >= max - 0.5) {
        finish(true);
        return;
      }
      if (Math.abs(target - x) < 0.05 && Math.abs(v) < 0.05) {
        x = target;
        v = 0;
        paint(x);
        onRest();
        return;
      }
      raf = window.requestAnimationFrame(frame);
    }

    function go(t: number) {
      target = t;
      if (rm) {
        x = t;
        v = 0;
        paint(x);
        onRest();
        return;
      }
      if (!raf) raf = window.requestAnimationFrame(frame);
    }

    function onPointerDown(e: PointerEvent) {
      if (e.button !== 0 || done || !root || !th) return;
      const r = root.getBoundingClientRect();
      drag = {
        x0: e.clientX,
        b: x,
        k: root.offsetWidth / (r.width || 1),
        lx: e.clientX,
        lt: performance.now(),
        vel: 0,
      };
      window.cancelAnimationFrame(raf);
      raf = 0;
      v = 0;
      root.classList.add("is-run");
      window.clearTimeout(tIdle);
      try {
        th.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on unsupported pointers.
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (!drag) return;
      const max = getMax();
      const now = performance.now();
      const dt = Math.max(1, now - drag.lt);
      drag.vel =
        drag.vel * 0.6 + (((e.clientX - drag.lx) * drag.k) / dt) * 0.4;
      drag.lx = e.clientX;
      drag.lt = now;
      const raw = drag.b + (e.clientX - drag.x0) * drag.k;
      x =
        raw < 0
          ? raw * 0.25
          : raw > max
            ? max + (raw - max) * 0.15
            : raw;
      paint(x);
      if (raw >= max) {
        drag = null;
        target = x;
        go(max);
      }
    }

    function onPointerUp() {
      if (!drag || !root) return;
      const max = getMax();
      const fling = drag.vel * 160;
      drag = null;
      root.classList.remove("is-run");
      if (x + fling >= max * 0.9) go(max);
      else go(0);
    }

    function onKeyDown(e: KeyboardEvent) {
      if (done) return;
      const max = getMax();
      const k = e.key;
      const step = max / 4;
      if (k === "Enter" || k === " " || k === "End") {
        e.preventDefault();
        go(max);
        return;
      }
      if (k === "ArrowRight" || k === "ArrowUp") {
        e.preventDefault();
        go(Math.min(max, target + step));
      } else if (k === "ArrowLeft" || k === "ArrowDown" || k === "Home") {
        e.preventDefault();
        go(k === "Home" ? 0 : Math.max(0, target - step));
      } else {
        return;
      }
      window.clearTimeout(tIdle);
      tIdle = window.setTimeout(() => {
        if (root && root.isConnected && !done && target < max) {
          go(0);
        }
      }, 1600);
    }

    if (done) {
      finish(false);
    } else {
      paint(0);
    }

    // Store reset trigger for external `locked` prop sync via custom event
    function onExternalSync(event: Event) {
      const custom = event as CustomEvent<{ nextLocked: boolean }>;
      if (!root || !th || !live) return;
      if (custom.detail.nextLocked) {
        if (!done) finish(false);
      } else {
        done = false;
        window.cancelAnimationFrame(raf);
        raf = 0;
        root.classList.remove("is-done", "is-run");
        root.classList.add("is-back");
        x = 0;
        v = 0;
        target = 0;
        paint(0);
        th.removeAttribute("aria-valuetext");
        live.textContent = "";
        window.clearTimeout(tBack);
        tBack = window.setTimeout(() => {
          if (root && root.isConnected) root.classList.remove("is-back");
        }, rm ? 0 : 700);
      }
    }

    root.addEventListener("u462-sync", onExternalSync);
    th.addEventListener("pointerdown", onPointerDown);
    th.addEventListener("pointermove", onPointerMove);
    th.addEventListener("pointerup", onPointerUp);
    th.addEventListener("pointercancel", onPointerUp);
    th.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(tIdle);
      window.clearTimeout(tBack);
      root.removeEventListener("u462-sync", onExternalSync);
      th.removeEventListener("pointerdown", onPointerDown);
      th.removeEventListener("pointermove", onPointerMove);
      th.removeEventListener("pointerup", onPointerUp);
      th.removeEventListener("pointercancel", onPointerUp);
      th.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.dispatchEvent(
      new CustomEvent("u462-sync", { detail: { nextLocked: locked } })
    );
  }, [locked]);

  return (
    <div ref={rootRef} className="ux u462">
      <div ref={trackRef} className="u462-tr">
        <i className="u462-fill" />
        <span className="u462-lb u462-sh" aria-hidden="true">
          {slideLabel}
        </span>
        <span className="u462-lb u462-ok" aria-hidden="true">
          {doneLabel}
        </span>
        <div
          ref={thumbRef}
          className="u462-th"
          role="slider"
          tabIndex={0}
          aria-label={ariaLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={locked ? 100 : 0}
        >
          <svg className="u462-ar" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
            <path d="m4 7 5 5-5 5" transform="translate(-1 0)" />
          </svg>
          <svg className="u462-ck" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5.5 12.5 4.5 4.5 8.5-9.5" />
          </svg>
        </div>
        <i className="u462-ring" />
      </div>
      <p ref={liveRef} className="u462-live" role="status" />
    </div>
  );
}
