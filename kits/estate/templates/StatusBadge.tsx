"use client";

import { CheckCircle, Clock, Heart, Warning } from "@phosphor-icons/react";

export type BadgeTone = "success" | "warning" | "error" | "saved" | "neutral";

/**
 * Semantic Estate listing status pill displaying availability, new drops, and saved states.
 */
export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: BadgeTone;
}) {
  const toneClasses: Record<BadgeTone, string> = {
    success: "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-400",
    warning: "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400",
    error: "border-red-500/30 bg-red-500/12 text-red-700 dark:text-red-400",
    saved: "border-[#ff385c]/30 bg-[#ff385c]/12 text-[#da1249] dark:text-[#ff6b86]",
    neutral: "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground,var(--muted))]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium tabular-nums ${toneClasses[tone]}`}
    >
      {tone === "success" && <CheckCircle className="h-3 w-3" weight="fill" />}
      {tone === "warning" && <Clock className="h-3 w-3" weight="fill" />}
      {tone === "error" && <Warning className="h-3 w-3" weight="fill" />}
      {tone === "saved" && <Heart className="h-3 w-3" weight="fill" />}
      <span>{label}</span>
    </span>
  );
}
