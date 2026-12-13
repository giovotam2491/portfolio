"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { motion } from "motion/react";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

interface CopyUrlButtonProps {
  label: string;
  copiedLabel: string;
  onCopy: () => Promise<boolean>;
}

export function CopyUrlButton({
  label,
  copiedLabel,
  onCopy,
}: CopyUrlButtonProps) {
  const shouldReduceMotion = useHydratedReducedMotion();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const ok = await onCopy();
    if (ok) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } else {
      setCopied(false);
    }
  }

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md border border-line bg-[#0E1219] px-5 text-sm font-semibold text-ink transition-colors hover:border-[#38BDF8]/60"
    >
      {copied ? (
        <Check className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </motion.button>
  );
}
