"use client";

import { CheckCircle, Clock, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "neutral";

export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: BadgeTone }) {
  const styles: Record<BadgeTone, string> = {
    success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    warning: "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    error: "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground,var(--cr-muted))]",
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2 py-0.5 font-mono text-[10.5px] font-medium ${styles[tone]}`}>
      {tone === "success" && <CheckCircle className="h-3 w-3" weight="fill" />}
      {tone === "warning" && <Clock className="h-3 w-3" weight="fill" />}
      {tone === "error" && <Warning className="h-3 w-3" weight="fill" />}
      <span>{label}</span>
    </span>
  );
}
