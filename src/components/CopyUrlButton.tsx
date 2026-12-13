"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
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
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-md border border-[#E3E0D8] bg-white px-5 text-sm font-semibold text-[#141517] transition-colors hover:border-[#141517]"
    >
      {copied ? (
        <Check className="h-4 w-4 text-[#1858D6]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-[#555860]" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
