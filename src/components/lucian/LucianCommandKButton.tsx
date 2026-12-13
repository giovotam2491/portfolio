// Lucian UX/UI Prompt #471 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#471
"use client";

import { useEffect, useRef } from "react";
import "./lucian-471.css";

interface LucianCommandKButtonProps {
  label: string;
  ariaLabel: string;
  onTrigger: () => void;
}

export function LucianCommandKButton({
  label,
  ariaLabel,
  onTrigger,
}: LucianCommandKButtonProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const ksRef = useRef<HTMLSpanElement | null>(null);
  const modRef = useRef<HTMLElement | null>(null);
  const keyRef = useRef<HTMLElement | null>(null);
  const onTriggerRef = useRef(onTrigger);

  useEffect(() => {
    onTriggerRef.current = onTrigger;
  }, [onTrigger]);

  useEffect(() => {
    const root = rootRef.current;
    const b = btnRef.current;
    const ks = ksRef.current;
    const mod = modRef.current;
    const key = keyRef.current;
    if (!root || !b || !ks || !mod || !key) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navWithUa = navigator as Navigator & {
      userAgentData?: { platform?: string };
    };
    const plat =
      navWithUa.userAgentData?.platform ||
      navigator.platform ||
      navigator.userAgent ||
      "";
    const mac = /mac|iphone|ipad|ipod/i.test(plat);

    const modFace = mod.firstElementChild;
    if (!mac && modFace) {
      mod.classList.add("is-wide");
      modFace.textContent = "Ctrl";
    } else if (modFace) {
      mod.classList.remove("is-wide");
      modFace.textContent = "⌘";
    }
    b.setAttribute("aria-keyshortcuts", mac ? "Meta+K" : "Control+K");

    let modHeld = false;
    let pressed = false;
    const timers: number[] = [];
    const capTimers = new WeakMap<HTMLElement, number>();
    const capDownAt = new WeakMap<HTMLElement, number>();
    let btnHitTimer = 0;

    function later(fn: () => void, ms: number) {
      const t = window.setTimeout(() => {
        if (root && root.isConnected) fn();
      }, ms);
      timers.push(t);
      return t;
    }

    function down(cap: HTMLElement) {
      cap.classList.add("is-down");
      capDownAt.set(cap, performance.now());
    }

    function up(cap: HTMLElement) {
      const at = capDownAt.get(cap) ?? 0;
      const left = 150 - (performance.now() - at);
      const prev = capTimers.get(cap);
      if (prev) window.clearTimeout(prev);
      if (left > 0) {
        capTimers.set(
          cap,
          later(() => cap.classList.remove("is-down"), left)
        );
      } else {
        cap.classList.remove("is-down");
      }
    }

    function answer() {
      if (!b || !ks) return;
      const br = b.getBoundingClientRect();
      const kr = ks.getBoundingClientRect();
      const sc = br.width / (b.offsetWidth || 1) || 1;
      const rp = document.createElement("span");
      rp.className = "u471-rp";
      rp.style.left = `${(kr.left + kr.width / 2 - br.left) / sc}px`;
      rp.style.top = `${(kr.top + kr.height / 2 - br.top) / sc}px`;
      b.appendChild(rp);
      later(() => rp.remove(), 800);
      b.classList.remove("is-pop");
      void b.offsetWidth;
      b.classList.add("is-hit", "is-pop");
      window.clearTimeout(btnHitTimer);
      btnHitTimer = later(() => b.classList.remove("is-hit"), 420);
      later(() => b.classList.remove("is-pop"), 600);
    }

    function chord() {
      if (!mod || !key) return;
      key.classList.remove("is-ask");
      const wasHeld = mod.classList.contains("is-down");
      if (!wasHeld) down(mod);
      later(
        () => {
          if (!mod || !key) return;
          down(key);
          answer();
          later(
            () => {
              if (!mod || !key) return;
              up(key);
              if (!modHeld) up(mod);
            },
            rm ? 120 : 170
          );
        },
        wasHeld || rm ? 0 : 70
      );
    }

    function isMod(e: KeyboardEvent) {
      return e.key === "Meta" || e.key === "Control" || e.key === "OS";
    }

    function onKey(e: KeyboardEvent) {
      if (!mod || !key) return;
      if (e.type === "keydown") {
        if (isMod(e)) {
          if (!e.repeat) {
            modHeld = true;
            down(mod);
            key.classList.add("is-ask");
          }
          return;
        }
        if (
          (e.metaKey || e.ctrlKey) &&
          (e.key === "k" || e.key === "K") &&
          !e.altKey &&
          !e.shiftKey
        ) {
          if (!e.repeat) chord();
        }
      } else if (isMod(e)) {
        modHeld = false;
        key.classList.remove("is-ask");
        up(mod);
      }
    }

    function reset() {
      if (!mod || !key || !b) return;
      modHeld = false;
      pressed = false;
      key.classList.remove("is-ask", "is-down");
      mod.classList.remove("is-down");
      b.classList.remove("is-down");
    }

    function onDoc(e: KeyboardEvent) {
      if (!root || !root.isConnected) return;
      const target = e.target as HTMLElement | null;
      if (target && root.contains(target)) return;
      const a = document.activeElement as HTMLElement | null;
      if (
        a &&
        !root.contains(a) &&
        (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))
      ) {
        return;
      }
      onKey(e);
    }

    function onPointerDown(e: PointerEvent) {
      if (e.button !== 0 || !b || !mod || !key) return;
      pressed = true;
      b.classList.add("is-down");
      down(mod);
      later(() => {
        if (pressed && key) down(key);
      }, rm ? 0 : 50);
    }

    function release() {
      if (!pressed || !b || !mod || !key) return;
      pressed = false;
      b.classList.remove("is-down");
      up(key);
      later(() => {
        if (!modHeld && mod) up(mod);
      }, rm ? 0 : 40);
    }

    function onClick(e: MouseEvent) {
      if (e.detail === 0) chord();
      else answer();
      onTriggerRef.current();
    }

    root.addEventListener("keydown", onKey);
    root.addEventListener("keyup", onKey);
    window.addEventListener("keydown", onDoc, true);
    window.addEventListener("keyup", onDoc, true);
    window.addEventListener("blur", reset);
    b.addEventListener("pointerdown", onPointerDown);
    b.addEventListener("pointerup", release);
    b.addEventListener("pointerleave", release);
    b.addEventListener("pointercancel", release);
    b.addEventListener("click", onClick);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(btnHitTimer);
      root.removeEventListener("keydown", onKey);
      root.removeEventListener("keyup", onKey);
      window.removeEventListener("keydown", onDoc, true);
      window.removeEventListener("keyup", onDoc, true);
      window.removeEventListener("blur", reset);
      b.removeEventListener("pointerdown", onPointerDown);
      b.removeEventListener("pointerup", release);
      b.removeEventListener("pointerleave", release);
      b.removeEventListener("pointercancel", release);
      b.removeEventListener("click", onClick);
      b.querySelectorAll(".u471-rp").forEach((el) => el.remove());
      reset();
    };
  }, []);

  return (
    <div ref={rootRef} className="ux u471">
      <button
        ref={btnRef}
        type="button"
        aria-label={ariaLabel}
        className="u471-b"
      >
        <svg className="u471-ic" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 4.5 4.5" />
        </svg>
        <span className="u471-l">{label}</span>
        <span ref={ksRef} className="u471-ks" aria-hidden="true">
          <kbd ref={modRef} className="u471-k">
            <span className="u471-t">⌘</span>
          </kbd>
          <kbd ref={keyRef} className="u471-k">
            <span className="u471-t">K</span>
          </kbd>
        </span>
      </button>
    </div>
  );
}
