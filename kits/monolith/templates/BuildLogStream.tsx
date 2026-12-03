"use client";

import { useState } from "react";
import { Check, Copy, TerminalWindow as Terminal } from "@phosphor-icons/react";

export interface BuildLogEntry {
  time: string;
  phase: string;
  message: string;
  level?: "info" | "success" | "warn" | "error";
}

export function BuildLogStream({
  deploymentId,
  logs,
}: {
  deploymentId: string;
  logs: BuildLogEntry[];
}) {
  const [copyState, setCopyState] = useState<"idle" | "ok" | "error">("idle");

  const handleCopy = async () => {
    const raw = logs.map((l) => `${l.time} [${l.phase}] ${l.message}`).join("\n");
    try {
      await navigator.clipboard.writeText(raw);
      setCopyState("ok");
    } catch {
      setCopyState("error");
    }
    setTimeout(() => setCopyState("idle"), 1800);
  };

  return (
    <div className="overflow-hidden rounded-[8px] border border-[var(--border,#eaeaea)] bg-[#111111] text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#171717] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
          <Terminal className="h-3.5 w-3.5 text-zinc-300" />
          <span>Build Logs · {deploymentId}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-[5px] border border-white/15 px-2 py-0.5 font-mono text-[10px] text-zinc-200 hover:bg-white/10 cursor-pointer"
        >
          {copyState === "ok" ? <Check className="h-3 w-3 text-[#50e3c2]" /> : <Copy className="h-3 w-3" />}
          <span>{copyState === "ok" ? "Copied" : copyState === "error" ? "Copy failed" : "Copy logs"}</span>
        </button>
      </div>

      <div className="max-h-56 overflow-y-auto p-3.5 font-mono text-[11px] leading-relaxed space-y-1">
        {logs.map((entry, idx) => (
          <div key={`${entry.time}-${idx}`} className="flex flex-wrap sm:flex-nowrap gap-x-3">
            <span className="shrink-0 tabular-nums text-zinc-500">{entry.time}</span>
            <span
              className={`shrink-0 ${
                entry.level === "error"
                  ? "text-[#ee0000]"
                  : entry.level === "warn"
                  ? "text-[#f5a623]"
                  : entry.level === "success"
                  ? "text-[#50e3c2]"
                  : "text-zinc-400"
              }`}
            >
              [{entry.phase}]
            </span>
            <span className="text-zinc-200">{entry.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
