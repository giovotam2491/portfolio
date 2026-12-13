"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import { motion } from "motion/react";
import type { Locale, PortfolioContent } from "@/lib/content";

interface PersonalTerminalProps {
  data: PortfolioContent["playground"];
  locale: Locale;
  onToggleLocale: () => void;
  onJumpSection: (id: string) => void;
}

interface TerminalEntry {
  id: string;
  command?: string;
  lines: string[];
  isError?: boolean;
  showProjectJump?: boolean;
}

export function PersonalTerminal({
  data,
  locale,
  onToggleLocale,
  onJumpSection,
}: PersonalTerminalProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    { id: "welcome", lines: data.welcomeLines },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setEntries((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome") {
        return [{ id: "welcome", lines: data.welcomeLines }];
      }
      return prev;
    });
  }, [data.welcomeLines, locale]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [entries]);

  function executeCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev].slice(0, 20));
    setHistoryIdx(-1);
    setInput("");

    if (cmd === "clear") {
      setEntries([{ id: `welcome-${Date.now()}`, lines: data.welcomeLines }]);
      return;
    }

    if (cmd === "lang") {
      setEntries((prev) => [
        ...prev,
        {
          id: `${Date.now()}`,
          command: cmd,
          lines: data.responses.langSwitched,
        },
      ]);
      onToggleLocale();
      return;
    }

    const validMap: Record<string, string[]> = {
      help: data.responses.help,
      whoami: data.responses.whoami,
      about: data.responses.about,
      skills: data.responses.skills,
      principles: data.responses.principles,
      chotmau: data.responses.chotmau,
      contact: data.responses.contact,
    };

    const matchedLines = validMap[cmd];
    if (matchedLines) {
      setEntries((prev) => [
        ...prev,
        {
          id: `${Date.now()}`,
          command: cmd,
          lines: matchedLines,
          showProjectJump: cmd === "chotmau",
        },
      ]);
      return;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        command: cmd,
        lines: [data.responses.unknown],
        isError: true,
      },
    ]);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B0F16] shadow-2xl shadow-black/40">
      {/* Terminal Window Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#121823] px-4 py-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full bg-white/20"
            aria-hidden="true"
          />
          <span
            className="h-2.5 w-2.5 rounded-full bg-white/20"
            aria-hidden="true"
          />
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80"
            aria-hidden="true"
          />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#9AA5B4]">
            <TerminalIcon
              className="h-3.5 w-3.5 text-[#38BDF8]"
              aria-hidden="true"
            />
            ntt@hcm:~
          </span>
        </div>

        <button
          type="button"
          onClick={() => executeCommand("clear")}
          aria-label={data.clearLabel}
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded border border-white/10 bg-white/5 px-2.5 font-mono text-[11px] text-[#9AA5B4] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F3F6FA]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span className="hidden sm:inline">{data.clearLabel}</span>
        </button>
      </div>

      {/* Quick Command Chips */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-[#0E131D] px-4 py-2.5">
        {data.quickCommands.map((cmd) => (
          <motion.button
            key={cmd}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => executeCommand(cmd)}
            className="min-h-[38px] cursor-pointer rounded-md border border-white/10 bg-[#141A24] px-3 font-mono text-xs text-[#9AA5B4] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
          >
            {cmd}
          </motion.button>
        ))}
      </div>

      {/* Output Log */}
      <div
        ref={logRef}
        aria-live="polite"
        className="max-h-[300px] min-h-[210px] space-y-3 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:px-5"
      >
        {entries.map((entry) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="space-y-1"
          >
            {entry.command && (
              <p className="text-[#10B981]">
                <span className="text-[#647082]">$ </span>
                <span className="text-[#F3F6FA]">{entry.command}</span>
              </p>
            )}
            {entry.lines.map((line, idx) => (
              <p
                key={`${entry.id}-${idx}`}
                className={`whitespace-pre-wrap break-words ${
                  entry.isError ? "text-amber-300" : "text-[#9AA5B4]"
                }`}
              >
                {line}
              </p>
            ))}
            {entry.showProjectJump && (
              <button
                type="button"
                onClick={() => onJumpSection("projects")}
                className="mt-1.5 inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3 text-xs font-medium text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20"
              >
                <span>{data.jumpProjectLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Command Input Form */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          executeCommand(input);
        }}
        className="flex items-center gap-2 border-t border-white/10 bg-[#0E131D] px-4 py-2.5 sm:px-5"
      >
        <span
          className="font-mono text-xs font-semibold text-[#10B981]"
          aria-hidden="true"
        >
          &gt;
        </span>
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={data.placeholder}
          aria-label={data.placeholder}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="min-h-[42px] min-w-0 flex-1 bg-transparent font-mono text-xs text-[#F3F6FA] placeholder:text-[#647082] focus:outline-none"
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.96 }}
          className="min-h-[40px] shrink-0 cursor-pointer rounded-md bg-[#2563EB] px-3.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          {data.runLabel}
        </motion.button>
      </form>
    </div>
  );
}
