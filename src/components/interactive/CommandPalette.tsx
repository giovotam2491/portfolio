"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Hash,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale, PortfolioContent } from "@/lib/content";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  content: PortfolioContent;
  locale: Locale;
  effectsEnabled: boolean;
  onToggleEffects: () => void;
  onToggleLocale: () => void;
  onCopyLink: () => Promise<boolean>;
}

interface PaletteItem {
  id: string;
  group: "sections" | "actions";
  label: string;
  hint?: string;
  onSelect: () => void;
  icon: "section" | "lang" | "effects" | "copy" | "github";
}

export function CommandPalette({
  open,
  onClose,
  content,
  effectsEnabled,
  onToggleEffects,
  onToggleLocale,
  onCopyLink,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    setCopied(false);
    const id = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(id);
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    function jump(hash: string) {
      onClose();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }

    return [
      {
        id: "sec-top",
        group: "sections",
        label: content.dock.home,
        hint: "#top",
        icon: "section",
        onSelect: () => jump("#top"),
      },
      {
        id: "sec-about",
        group: "sections",
        label: content.nav.about,
        hint: "#about",
        icon: "section",
        onSelect: () => jump("#about"),
      },
      {
        id: "sec-playground",
        group: "sections",
        label: content.nav.playground,
        hint: "#playground",
        icon: "section",
        onSelect: () => jump("#playground"),
      },
      {
        id: "sec-focus",
        group: "sections",
        label: content.nav.focus,
        hint: "#focus",
        icon: "section",
        onSelect: () => jump("#focus"),
      },
      {
        id: "sec-projects",
        group: "sections",
        label: content.nav.projects,
        hint: "#projects",
        icon: "section",
        onSelect: () => jump("#projects"),
      },
      {
        id: "sec-contact",
        group: "sections",
        label: content.nav.contact,
        hint: "#contact",
        icon: "section",
        onSelect: () => jump("#contact"),
      },
      {
        id: "act-lang",
        group: "actions",
        label: content.palette.switchLang,
        icon: "lang",
        onSelect: () => {
          onToggleLocale();
          onClose();
        },
      },
      {
        id: "act-effects",
        group: "actions",
        label: effectsEnabled
          ? content.palette.effectsOn
          : content.palette.effectsOff,
        icon: "effects",
        onSelect: () => {
          onToggleEffects();
          onClose();
        },
      },
      {
        id: "act-copy",
        group: "actions",
        label: copied ? content.palette.copiedLink : content.palette.copyLink,
        icon: "copy",
        onSelect: async () => {
          const ok = await onCopyLink();
          if (ok) {
            setCopied(true);
            window.setTimeout(() => {
              onClose();
            }, 650);
          }
        },
      },
      {
        id: "act-github",
        group: "actions",
        label: content.palette.openGithub,
        icon: "github",
        onSelect: () => {
          window.open(content.githubUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [content, copied, effectsEnabled, onClose, onCopyLink, onToggleEffects, onToggleLocale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[activeIndex]?.onSelect();
    }
  }

  function renderIcon(item: PaletteItem) {
    if (item.icon === "lang")
      return <Globe className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />;
    if (item.icon === "effects")
      return <Sparkles className="h-4 w-4 text-[#10B981]" aria-hidden="true" />;
    if (item.icon === "copy") {
      return copied ? (
        <Check className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-[#9AA5B4]" aria-hidden="true" />
      );
    }
    if (item.icon === "github")
      return (
        <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
      );
    return <Hash className="h-4 w-4 text-[#647082]" aria-hidden="true" />;
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={content.palette.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-16 backdrop-blur-sm sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-white/15 bg-[#0E1219] shadow-2xl shadow-black/70"
          >
            <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={content.palette.placeholder}
                aria-label={content.palette.placeholder}
                className="min-h-[38px] min-w-0 flex-1 bg-transparent text-sm text-[#F3F6FA] placeholder:text-[#647082] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={content.palette.closeLabel}
                className="inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-md border border-white/10 bg-white/5 text-[#9AA5B4] hover:text-[#F3F6FA]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-[#647082]">
                  {content.palette.empty}
                </p>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.onSelect}
                          className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                            active
                              ? "bg-[#38BDF8]/12 text-[#F3F6FA]"
                              : "text-[#9AA5B4] hover:bg-white/5 hover:text-[#F3F6FA]"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            {renderIcon(item)}
                            <span>{item.label}</span>
                          </span>
                          {item.hint && (
                            <span className="font-mono text-[11px] text-[#647082]">
                              {item.hint}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
