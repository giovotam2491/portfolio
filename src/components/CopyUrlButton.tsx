"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Locale } from "@/lib/content";

export async function copyPortfolioUrl(locale: Locale): Promise<boolean> {
  if (typeof window === "undefined") return false;
  const url = new URL(window.location.href);
  if (locale === "en") {
    url.searchParams.set("lang", "en");
  } else {
    url.searchParams.delete("lang");
  }
  try {
    await navigator.clipboard.writeText(url.toString());
    return true;
  } catch {
    return false;
  }
}

interface CopyUrlButtonProps {
  locale: Locale;
  label: string;
  copiedLabel: string;
  onCopied?: () => void;
}

export function CopyUrlButton({
  locale,
  label,
  copiedLabel,
  onCopied,
}: CopyUrlButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const ok = await copyPortfolioUrl(locale);
    if (!ok) {
      setCopied(false);
      return;
    }
    setCopied(true);
    onCopied?.();
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
    >
      {copied ? (
        <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
