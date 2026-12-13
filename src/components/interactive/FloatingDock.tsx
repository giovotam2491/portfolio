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
import { motion, useReducedMotion } from "motion/react";
import type { PortfolioContent } from "@/lib/content";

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
  const shouldReduceMotion = useReducedMotion();

  const links = [
    { id: "top", href: "#top", label: labels.home, Icon: Home },
    { id: "about", href: "#about", label: labels.about, Icon: User },
    {
      id: "playground",
      href: "#playground",
      label: labels.playground,
      Icon: Terminal,
    },
    { id: "focus", href: "#focus", label: labels.focus, Icon: Cpu },
    { id: "projects", href: "#projects", label: labels.projects, Icon: Layers },
    { id: "contact", href: "#contact", label: labels.contact, Icon: Mail },
  ];

  return (
    <nav
      aria-label="Quick floating dock"
      className="fixed bottom-4 left-1/2 z-40 max-w-[calc(100vw-20px)] -translate-x-1/2"
    >
      <div className="flex items-center gap-0.5 rounded-2xl border border-white/15 bg-[#0E1219]/90 px-1.5 py-1.5 shadow-2xl shadow-black/70 backdrop-blur-md sm:gap-1 sm:px-2">
        {links.map(({ id, href, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <motion.a
              key={id}
              href={href}
              aria-label={label}
              title={label}
              whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.08 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
              className={`group relative inline-flex min-h-[42px] min-w-[38px] items-center justify-center rounded-xl transition-colors min-[400px]:min-w-[42px] ${
                isActive
                  ? "text-[#07090D]"
                  : "text-[#9AA5B4] hover:text-[#F3F6FA]"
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
              <span className="pointer-events-none absolute -top-9 hidden whitespace-nowrap rounded border border-white/10 bg-[#141A24] px-2 py-1 font-mono text-[10px] text-[#F3F6FA] opacity-0 shadow-md transition-opacity group-hover:opacity-100 md:block">
                {label}
              </span>
            </motion.a>
          );
        })}

        <div className="mx-0.5 h-6 w-px bg-white/15" aria-hidden="true" />

        <motion.button
          type="button"
          onClick={onOpenPalette}
          aria-label={labels.command}
          title={labels.command}
          whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.08 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          className="group relative inline-flex min-h-[42px] min-w-[38px] cursor-pointer items-center justify-center rounded-xl text-[#38BDF8] transition-colors hover:bg-white/10 min-[400px]:min-w-[42px]"
        >
          <Command className="h-4 w-4" aria-hidden="true" />
          <span className="pointer-events-none absolute -top-9 hidden whitespace-nowrap rounded border border-white/10 bg-[#141A24] px-2 py-1 font-mono text-[10px] text-[#F3F6FA] opacity-0 shadow-md transition-opacity group-hover:opacity-100 md:block">
            {labels.command}
          </span>
        </motion.button>
      </div>
    </nav>
  );
}
