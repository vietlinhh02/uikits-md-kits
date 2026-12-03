"use client";

import { CheckCircle, Clock, Robot, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "ai" | "neutral";

/**
 * Semantic Relay support status pill displaying SLA timers, AI copilot flags, or escalation warnings.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: BadgeTone;
}) {
  const toneClasses: Record<BadgeTone, string> = {
    success: "border-emerald-500/30 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
    warning: "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400",
    error: "border-red-500/30 bg-red-500/12 text-red-600 dark:text-red-400",
    ai: "border-[var(--primary)]/30 bg-[var(--rl-blue-tint)] text-[var(--primary)]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground,var(--muted))]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums ${toneClasses[tone]}`}
    >
      {tone === "success" && <CheckCircle className="h-3 w-3" weight="fill" />}
      {tone === "warning" && <Clock className="h-3 w-3" weight="fill" />}
      {tone === "error" && <Warning className="h-3 w-3" weight="fill" />}
      {tone === "ai" && <Robot className="h-3 w-3" weight="fill" />}
      <span>{label}</span>
    </span>
  );
}
