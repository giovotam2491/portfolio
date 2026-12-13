"use client";

import {
  Command,
  Cpu,
  Home,
  Layers,
  Mail,
  Terminal,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import type { PortfolioContent } from "@/lib/content";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";

interface FloatingDockProps {
  labels: PortfolioContent["dock"];
  activeSection: string;
  onOpenPalette: () => void;
}

export function FloatingDock({
  labels,
  activeSection,
  onOpenPalette,
}: FloatingDockProps) {
  const shouldReduceMotion = useHydratedReducedMotion();

  const links = [
    { id: "top", href: "#top", label: labels.home, Icon: Home },
    { id: "projects", href: "#projects", label: labels.projects, Icon: Layers },
    { id: "about", href: "#about", label: labels.about, Icon: User },
    { id: "focus", href: "#focus", label: labels.focus, Icon: Cpu },
    {
      id: "playground",
      href: "#playground",
      label: labels.playground,
      Icon: Terminal,
    },
    { id: "contact", href: "#contact", label: labels.contact, Icon: Mail },
  ];

  const hiddenOnDesktopTop = activeSection === "top";

  return (
    <nav
      aria-label={labels.ariaLabel}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      className={`no-print fixed bottom-4 left-1/2 z-40 max-w-[calc(100vw-20px)] -translate-x-1/2 transition-[opacity,transform,visibility] duration-200 ${
        hiddenOnDesktopTop
          ? "md:invisible md:pointer-events-none md:translate-y-4 md:opacity-0"
          : "md:visible md:translate-y-0 md:opacity-100"
      }`}
    >
      <div className="flex items-center gap-0.5 overflow-x-auto rounded-2xl border border-line bg-[#0E1219]/95 px-1.5 py-1.5 shadow-2xl shadow-black/70 backdrop-blur-md sm:gap-1 sm:px-2 md:overflow-visible">
        {links.map(({ id, href, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <motion.a
              key={id}
              href={href}
              aria-label={label}
              title={label}
              aria-current={isActive ? "location" : undefined}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
              className={`group relative inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                isActive
                  ? "text-[#07090D]"
                  : "text-ink-muted hover:bg-white/5 hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-[#38BDF8]"
                  aria-hidden="true"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
              <span className="pointer-events-none absolute -top-9 hidden whitespace-nowrap rounded border border-line bg-[#141A24] px-2 py-1 font-mono text-xs text-ink opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
                {label}
              </span>
            </motion.a>
          );
        })}

        <div className="mx-0.5 h-6 w-px shrink-0 bg-white/15" aria-hidden="true" />

        <motion.button
          type="button"
          onClick={onOpenPalette}
          aria-label={labels.command}
          title={labels.command}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          className="group relative inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#38BDF8] transition-colors hover:bg-white/10"
        >
          <Command className="h-4 w-4" aria-hidden="true" />
          <span className="pointer-events-none absolute -top-9 hidden whitespace-nowrap rounded border border-line bg-[#141A24] px-2 py-1 font-mono text-xs text-ink opacity-0 shadow-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
            {labels.command}
          </span>
        </motion.button>
      </div>
    </nav>
  );
}
