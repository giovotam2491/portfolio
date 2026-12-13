"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Hash,
  Mail,
  MessageCircle,
  Printer,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { PortfolioContent } from "@/lib/content";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  content: PortfolioContent;
  effectsEnabled: boolean;
  onToggleEffects: () => void;
  onToggleLocale: () => void;
  onCopyLink: () => Promise<boolean>;
  onPrintResume: () => void;
}

interface PaletteItem {
  id: string;
  group: "sections" | "actions";
  label: string;
  hint?: string;
  onSelect: () => void;
  icon:
    | "section"
    | "lang"
    | "effects"
    | "copy"
    | "print"
    | "email"
    | "zalo"
    | "github";
}

export function CommandPalette({
  open,
  onClose,
  content,
  effectsEnabled,
  onToggleEffects,
  onToggleLocale,
  onCopyLink,
  onPrintResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    setQuery("");
    setActiveIndex(0);
    setCopied(false);

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    function handleGlobalKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]):not([tabindex="-1"]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleGlobalKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleGlobalKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    function jump(hash: string) {
      onClose();
      const target = document.querySelector(hash);
      if (target) {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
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
        id: "sec-projects",
        group: "sections",
        label: content.nav.projects,
        hint: "#projects",
        icon: "section",
        onSelect: () => jump("#projects"),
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
        id: "sec-focus",
        group: "sections",
        label: content.nav.focus,
        hint: "#focus",
        icon: "section",
        onSelect: () => jump("#focus"),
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
            copyTimerRef.current = window.setTimeout(() => {
              onClose();
            }, 650);
          }
        },
      },
      {
        id: "act-print",
        group: "actions",
        label: content.palette.printResume,
        icon: "print",
        onSelect: () => {
          onClose();
          onPrintResume();
        },
      },
      {
        id: "act-email",
        group: "actions",
        label: content.palette.sendEmail,
        icon: "email",
        onSelect: () => {
          window.location.href = content.emailHref;
          onClose();
        },
      },
      {
        id: "act-zalo",
        group: "actions",
        label: content.palette.openZalo,
        icon: "zalo",
        onSelect: () => {
          window.open(content.zaloHref, "_blank", "noopener,noreferrer");
          onClose();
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
  }, [
    content,
    copied,
    effectsEnabled,
    onClose,
    onCopyLink,
    onPrintResume,
    onToggleEffects,
    onToggleLocale,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  const sections = filtered.filter((i) => i.group === "sections");
  const actions = filtered.filter((i) => i.group === "actions");
  const orderedFiltered = [...sections, ...actions];

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (orderedFiltered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % orderedFiltered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + orderedFiltered.length) % orderedFiltered.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      orderedFiltered[activeIndex]?.onSelect();
    }
  }

  function renderIcon(item: PaletteItem) {
    if (item.icon === "lang")
      return <Globe className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />;
    if (item.icon === "effects")
      return (
        <SlidersHorizontal
          className="h-4 w-4 text-[#10B981]"
          aria-hidden="true"
        />
      );
    if (item.icon === "copy") {
      return copied ? (
        <Check className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-ink-muted" aria-hidden="true" />
      );
    }
    if (item.icon === "print")
      return <Printer className="h-4 w-4 text-ink-muted" aria-hidden="true" />;
    if (item.icon === "email")
      return <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />;
    if (item.icon === "zalo")
      return (
        <MessageCircle
          className="h-4 w-4 text-[#10B981]"
          aria-hidden="true"
        />
      );
    if (item.icon === "github")
      return (
        <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
      );
    return <Hash className="h-4 w-4 text-ink-subtle" aria-hidden="true" />;
  }

  const activeOptionId = orderedFiltered[activeIndex]
    ? `palette-opt-${orderedFiltered[activeIndex].id}`
    : undefined;

  useEffect(() => {
    if (!open || !activeOptionId) return;
    document.getElementById(activeOptionId)?.scrollIntoView({ block: "nearest" });
  }, [open, activeOptionId]);

  function renderGroup(
    groupKey: "sections" | "actions",
    groupLabel: string,
    groupItems: PaletteItem[]
  ) {
    if (groupItems.length === 0) return null;
    const labelId = `palette-group-${groupKey}`;
    return (
      <div role="group" aria-labelledby={labelId} className="py-1">
        <p
          id={labelId}
          className="px-3 py-1 font-mono text-xs font-medium text-ink-subtle"
        >
          {groupLabel}
        </p>
        <div className="space-y-1">
          {groupItems.map((item) => {
            const flatIdx = orderedFiltered.findIndex((x) => x.id === item.id);
            const active = flatIdx === activeIndex;
            return (
              <button
                key={item.id}
                id={`palette-opt-${item.id}`}
                type="button"
                role="option"
                tabIndex={-1}
                aria-selected={active}
                onMouseEnter={() => setActiveIndex(flatIdx)}
                onFocus={() => setActiveIndex(flatIdx)}
                onClick={item.onSelect}
                className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  active
                    ? "bg-[#38BDF8]/12 text-ink"
                    : "text-ink-muted hover:bg-white/5 hover:text-ink"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {renderIcon(item)}
                  <span>{item.label}</span>
                </span>
                {item.hint && (
                  <span className="font-mono text-xs text-ink-subtle">
                    {item.hint}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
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
          className="no-print fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-16 backdrop-blur-sm sm:pt-24"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-[#0E1219] shadow-2xl shadow-black/70"
          >
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-2.5 focus-within:ring-2 focus-within:ring-inset focus-within:ring-[#38BDF8]">
              <Search
                className="h-4 w-4 shrink-0 text-[#38BDF8]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls="palette-listbox"
                aria-activedescendant={activeOptionId}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={content.palette.placeholder}
                aria-label={content.palette.placeholder}
                className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-ink-subtle focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={content.palette.closeLabel}
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-line bg-white/5 text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              id="palette-listbox"
              role="listbox"
              aria-label={content.palette.title}
              className="max-h-[360px] overflow-y-auto p-2"
            >
              {orderedFiltered.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-ink-subtle">
                  {content.palette.empty}
                </p>
              ) : (
                <>
                  {renderGroup(
                    "sections",
                    content.palette.sectionsGroup,
                    sections
                  )}
                  {renderGroup("actions", content.palette.actionsGroup, actions)}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
