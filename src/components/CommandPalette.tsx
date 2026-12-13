"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Copy,
  Hash,
  Languages,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import type { PortfolioContent } from "@/lib/content";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  content: PortfolioContent;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onToggleLocale: () => void;
  onCopyUrl: () => void;
  onFocusTerminal: () => void;
}

interface PaletteItem {
  id: string;
  group: "navigation" | "actions";
  label: string;
  keywords: string;
  icon: "hash" | "theme" | "locale" | "copy" | "github" | "terminal";
  onSelect: () => void;
}

export function CommandPalette({
  open,
  onClose,
  content,
  theme,
  onToggleTheme,
  onToggleLocale,
  onCopyUrl,
  onFocusTerminal,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const items: PaletteItem[] = [
    {
      id: "nav-about",
      group: "navigation",
      label: `${content.about.index} · ${content.nav.about}`,
      keywords: `about bio principles ${content.nav.about}`,
      icon: "hash",
      onSelect: () => {
        onClose();
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "nav-focus",
      group: "navigation",
      label: `${content.focus.index} · ${content.nav.focus}`,
      keywords: `focus stack skills ${content.nav.focus}`,
      icon: "hash",
      onSelect: () => {
        onClose();
        document.getElementById("focus")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "nav-projects",
      group: "navigation",
      label: `${content.projects.index} · ${content.nav.projects}`,
      keywords: `projects chotmau ${content.nav.projects}`,
      icon: "hash",
      onSelect: () => {
        onClose();
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "nav-contact",
      group: "navigation",
      label: `${content.contact.index} · ${content.nav.contact}`,
      keywords: `contact github ${content.nav.contact}`,
      icon: "hash",
      onSelect: () => {
        onClose();
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "act-terminal",
      group: "actions",
      label: content.commandPalette.actions.focusTerminal,
      keywords: "terminal cli bash whoami stack",
      icon: "terminal",
      onSelect: () => {
        onClose();
        onFocusTerminal();
      },
    },
    {
      id: "act-theme",
      group: "actions",
      label: content.commandPalette.actions.toggleTheme,
      keywords: "theme dark light sáng tối",
      icon: "theme",
      onSelect: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: "act-locale",
      group: "actions",
      label: content.commandPalette.actions.toggleLocale,
      keywords: "language locale vi en tiếng việt english",
      icon: "locale",
      onSelect: () => {
        onToggleLocale();
        onClose();
      },
    },
    {
      id: "act-copy",
      group: "actions",
      label: content.commandPalette.actions.copyUrl,
      keywords: "copy url link share sao chép",
      icon: "copy",
      onSelect: () => {
        onCopyUrl();
        onClose();
      },
    },
    {
      id: "act-github",
      group: "actions",
      label: content.commandPalette.actions.openGithub,
      keywords: "github code repository",
      icon: "github",
      onSelect: () => {
        window.open(content.githubUrl, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(normalized) ||
          item.keywords.toLowerCase().includes(normalized),
      )
    : items;

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setQuery("");
    setActiveIndex(0);

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.onSelect();
    }
  }

  function renderIcon(icon: PaletteItem["icon"]) {
    const cls = "h-4 w-4 shrink-0 text-[var(--ink-muted)]";
    if (icon === "theme") {
      return theme === "dark" ? (
        <Sun className={cls} aria-hidden="true" />
      ) : (
        <Moon className={cls} aria-hidden="true" />
      );
    }
    if (icon === "locale") return <Languages className={cls} aria-hidden="true" />;
    if (icon === "copy") return <Copy className={cls} aria-hidden="true" />;
    if (icon === "github") return <ArrowUpRight className={cls} aria-hidden="true" />;
    if (icon === "terminal") return <Terminal className={cls} aria-hidden="true" />;
    return <Hash className={cls} aria-hidden="true" />;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.commandPalette.triggerLabel}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-enter w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-xl"
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={content.commandPalette.placeholder}
            aria-label={content.commandPalette.placeholder}
            className="min-h-[36px] min-w-0 flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={content.commandPalette.closeLabel}
            className="inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-md border border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60dvh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[var(--ink-muted)]">
              {content.commandPalette.emptyMessage}
            </p>
          ) : (
            <ul role="listbox" className="space-y-1">
              {filtered.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={item.onSelect}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        selected
                          ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "text-[var(--ink)] hover:bg-[var(--surface-muted)]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {renderIcon(item.icon)}
                        <span className="font-medium">{item.label}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {item.group === "navigation"
                          ? content.commandPalette.groups.navigation
                          : content.commandPalette.groups.actions}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
