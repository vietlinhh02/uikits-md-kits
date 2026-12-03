"use client";

import { CheckCircle, Clock, Lightning, Warning } from "@phosphor-icons/react";

export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "live" | "success" | "warning" | "error" | "neutral";
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ink)] tabular-nums">
      {tone === "live" && <span className="h-1.5 w-1.5 rounded-full bg-[var(--highlight)]" />}
      {tone === "success" && <CheckCircle className="h-3 w-3 text-[var(--highlight)]" weight="fill" />}
      {tone === "warning" && <Clock className="h-3 w-3 text-amber-400" weight="fill" />}
      {tone === "error" && <Warning className="h-3 w-3 text-red-400" weight="fill" />}
      {tone === "neutral" && <Lightning className="h-3 w-3 text-[var(--accent)]" weight="fill" />}
      <span>{label}</span>
    </span>
  );
}
