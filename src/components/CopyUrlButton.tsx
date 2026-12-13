"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/lib/content";

interface CopyUrlButtonProps {
  locale: Locale;
  label: string;
  copiedLabel: string;
}

export function CopyUrlButton({
  locale,
  label,
  copiedLabel,
}: CopyUrlButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (locale === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-md border border-white/15 bg-[#0E1219] px-5 text-sm font-semibold text-[#F3F6FA] transition-colors hover:border-[#38BDF8]/60"
    >
      {copied ? (
        <Check className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-[#9AA5B4]" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </motion.button>
  );
}
