"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

interface ScrambleTextProps {
  text: string;
  className?: string;
}

const GLYPHS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_./#";
const PRESERVED = /[\s·.,\-–—&()]/;

export function ScrambleText({ text, className = "" }: ScrambleTextProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number>(0);

  const runScramble = useCallback(() => {
    window.cancelAnimationFrame(rafRef.current);

    if (shouldReduceMotion) {
      setDisplay(text);
      return;
    }

    const duration = 380;
    const start = performance.now();

    function step(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      const revealedCount = Math.floor(progress * text.length);

      let next = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (i < revealedCount || PRESERVED.test(ch)) {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      setDisplay(next);

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    }

    rafRef.current = window.requestAnimationFrame(step);
  }, [shouldReduceMotion, text]);

  useEffect(() => {
    runScramble();
    return () => window.cancelAnimationFrame(rafRef.current);
  }, [runScramble]);

  return (
    <span onMouseEnter={runScramble} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
