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
  isWelcome?: boolean;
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
  const nextIdRef = useRef(1);
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    { id: "welcome-0", isWelcome: true, lines: data.welcomeLines },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.isWelcome ? { ...entry, lines: data.welcomeLines } : entry
      )
    );
  }, [data.welcomeLines, locale]);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [entries]);

  function makeId(prefix = "entry") {
    const num = nextIdRef.current;
    nextIdRef.current += 1;
    return `${prefix}-${num}`;
  }

  function executeCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev].slice(0, 20));
    setHistoryIdx(-1);
    setInput("");

    if (cmd === "clear") {
      setEntries([
        { id: makeId("welcome"), isWelcome: true, lines: data.welcomeLines },
      ]);
      return;
    }

    if (cmd === "lang") {
      setEntries((prev) => [
        ...prev,
        {
          id: makeId(),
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

    const matchedLines = Object.hasOwn(validMap, cmd)
      ? validMap[cmd]
      : undefined;

    if (matchedLines) {
      setEntries((prev) => [
        ...prev,
        {
          id: makeId(),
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
        id: makeId(),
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
    <div className="w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-line bg-[#0B0F16]">
      {/* Terminal Window Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line bg-[#121823] px-4 py-3">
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
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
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
          className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line bg-white/5 px-3 font-mono text-[0.8125rem] text-ink-muted transition-colors hover:border-[#38BDF8]/40 hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">{data.clearLabel}</span>
        </button>
      </div>

      {/* Quick Command Chips: single horizontal scroll row on mobile */}
      <div className="flex flex-nowrap gap-1.5 overflow-x-auto border-b border-line bg-[#0E131D] px-4 py-2 sm:flex-wrap">
        {data.quickCommands.map((cmd) => (
          <motion.button
            key={cmd}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => executeCommand(cmd)}
            className="min-h-11 shrink-0 cursor-pointer rounded-md border border-line bg-[#141A24] px-3 font-mono text-[0.8125rem] text-ink-muted transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
          >
            {cmd}
          </motion.button>
        ))}
      </div>

      {/* Output Log */}
      <div
        ref={logRef}
        role="log"
        tabIndex={0}
        aria-label={data.title}
        aria-live="polite"
        className="max-h-[300px] min-h-[210px] space-y-3 overflow-y-auto px-4 py-4 font-mono text-[0.8125rem] leading-relaxed sm:px-5 sm:text-sm"
      >
        {entries.map((entry) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className="space-y-1"
          >
            {entry.command && (
              <p className="text-[#10B981]">
                <span className="text-ink-subtle">$ </span>
                <span className="text-ink">{entry.command}</span>
              </p>
            )}
            {entry.lines.map((line, idx) => (
              <p
                key={`${entry.id}-${idx}`}
                className={`whitespace-pre-wrap break-words ${
                  entry.isError ? "text-amber-300" : "text-ink-muted"
                }`}
              >
                {line}
              </p>
            ))}
            {entry.showProjectJump && (
              <button
                type="button"
                onClick={() => onJumpSection("projects")}
                className="mt-1.5 inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3 text-sm font-medium text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20"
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
        className="flex items-center gap-2 border-t border-line bg-[#0E131D] px-4 py-2 focus-within:ring-2 focus-within:ring-inset focus-within:ring-[#38BDF8] sm:px-5"
      >
        <span
          className="font-mono text-sm font-semibold text-[#10B981]"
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
          className="min-h-11 min-w-0 flex-1 bg-transparent font-mono text-base text-ink placeholder:text-ink-subtle focus:outline-none sm:text-sm"
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.96 }}
          className="min-h-11 shrink-0 cursor-pointer rounded-md bg-[#F3F6FA] px-4 font-mono text-sm font-semibold text-[#07090D] transition-colors hover:bg-[#38BDF8]"
        >
          {data.runLabel}
        </motion.button>
      </form>
    </div>
  );
}
