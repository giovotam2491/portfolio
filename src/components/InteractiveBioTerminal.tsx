"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CornerDownLeft, RotateCcw, Terminal } from "lucide-react";
import type { PortfolioContent, TerminalCommandKey } from "@/lib/content";
import { SpotlightCard } from "./SpotlightCard";

interface InteractiveBioTerminalProps {
  data: PortfolioContent["hero"]["terminal"];
  githubUrl: string;
  onToggleTheme: () => void;
  onToggleLocale: () => void;
  onCopyUrl: () => void;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

interface LogEntry {
  id: number;
  cmd: string;
  kind: "preset" | "system" | "unknown";
  presetKey?: TerminalCommandKey;
  systemType?: "theme" | "lang";
}

const PRESET_KEYS = new Set<TerminalCommandKey>([
  "whoami",
  "now",
  "stack",
  "principles",
  "chotmau",
  "contact",
  "help",
]);

export function InteractiveBioTerminal({
  data,
  githubUrl,
  onToggleTheme,
  onToggleLocale,
  onCopyUrl,
  inputRef,
}: InteractiveBioTerminalProps) {
  const [entries, setEntries] = useState<LogEntry[]>([
    { id: 1, cmd: "whoami", kind: "preset", presetKey: "whoami" },
  ]);
  const [input, setInput] = useState("");
  const nextIdRef = useRef(2);
  const logBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = logBoxRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [entries]);

  const activePreset = entries[entries.length - 1]?.presetKey;

  function runCommand(raw: string) {
    const cleaned = raw.trim().toLowerCase();
    if (!cleaned) return;

    if (cleaned === "clear") {
      setEntries([]);
      return;
    }

    const id = nextIdRef.current++;

    if (cleaned === "theme") {
      onToggleTheme();
      setEntries((prev) => [
        ...prev.slice(-5),
        { id, cmd: cleaned, kind: "system", systemType: "theme" },
      ]);
      return;
    }

    if (cleaned === "lang") {
      onToggleLocale();
      setEntries((prev) => [
        ...prev.slice(-5),
        { id, cmd: cleaned, kind: "system", systemType: "lang" },
      ]);
      return;
    }

    if (PRESET_KEYS.has(cleaned as TerminalCommandKey)) {
      const key = cleaned as TerminalCommandKey;
      setEntries((prev) => [
        ...prev.slice(-5),
        { id, cmd: key, kind: "preset", presetKey: key },
      ]);
      return;
    }

    setEntries((prev) => [...prev.slice(-5), { id, cmd: raw.trim(), kind: "unknown" }]);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    runCommand(input);
    setInput("");
  }

  return (
    <SpotlightCard
      as="aside"
      ariaLabel={data.title}
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs font-medium text-[var(--ink-muted)]">
          <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{data.title}</span>
        </div>
        <button
          type="button"
          onClick={() =>
            setEntries([
              { id: nextIdRef.current++, cmd: "whoami", kind: "preset", presetKey: "whoami" },
            ])
          }
          className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded px-2 font-mono text-[11px] font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>{data.clearLabel}</span>
        </button>
      </div>

      <div className="border-b border-[var(--border)] px-4 py-2.5">
        <div className="flex flex-wrap gap-1.5">
          {data.quickCommands.map((item) => {
            const isActive = activePreset === item.cmd;
            return (
              <button
                key={item.cmd}
                type="button"
                aria-pressed={isActive}
                onClick={() => runCommand(item.cmd)}
                className={`min-h-[36px] cursor-pointer rounded-md border px-2.5 font-mono text-xs font-medium transition-colors ${
                  isActive
                    ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={logBoxRef}
        aria-live="polite"
        className="max-h-[260px] min-h-[210px] space-y-4 overflow-y-auto px-4 py-4 font-mono text-xs"
      >
        {entries.length === 0 ? (
          <p className="text-[var(--ink-muted)]">{data.helperHint}</p>
        ) : (
          entries.map((entry) => {
            const output =
              entry.kind === "preset" && entry.presetKey
                ? data.outputs[entry.presetKey]
                : null;

            return (
              <div key={entry.id} className="space-y-1.5">
                <p className="flex items-center gap-1.5 text-[var(--ink-muted)]">
                  <span className="text-[var(--accent)]">$</span>
                  <span className="font-semibold text-[var(--ink)]">{entry.cmd}</span>
                </p>

                {output ? (
                  <div className="space-y-1.5 pl-3 border-l border-[var(--border)]">
                    <p className="font-sans text-xs font-semibold text-[var(--ink)]">
                      {output.heading}
                    </p>
                    <ul className="space-y-1 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                      {output.lines.map((line) => (
                        <li key={line} className="break-words">
                          {line}
                        </li>
                      ))}
                    </ul>
                    {output.action === "github" && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex min-h-[34px] items-center gap-1 font-sans text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                      >
                        <span>{data.actionLabels.github}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {output.action === "projects" && (
                      <a
                        href="#projects"
                        className="mt-1 inline-flex min-h-[34px] items-center gap-1 font-sans text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                      >
                        <span>{data.actionLabels.projects}</span>
                      </a>
                    )}
                    {output.action === "copy" && (
                      <button
                        type="button"
                        onClick={onCopyUrl}
                        className="mt-1 inline-flex min-h-[34px] cursor-pointer items-center gap-1 font-sans text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]"
                      >
                        <span>{data.actionLabels.copy}</span>
                      </button>
                    )}
                  </div>
                ) : entry.kind === "system" ? (
                  <p className="pl-3 text-[11px] text-[var(--status-open)]">
                    {entry.systemType === "theme" ? data.themeCmdNote : data.langCmdNote}
                  </p>
                ) : (
                  <p className="pl-3 text-[11px] text-[var(--ink-muted)]">
                    {data.unknownCommand}
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2"
      >
        <span className="font-mono text-xs font-semibold text-[var(--accent)]" aria-hidden="true">
          &gt;
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={data.promptPlaceholder}
          aria-label={data.promptPlaceholder}
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          className="min-h-[38px] min-w-0 flex-1 bg-transparent font-mono text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-[11px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
        >
          <span>{data.runLabel}</span>
          <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
        </button>
      </form>
    </SpotlightCard>
  );
}
