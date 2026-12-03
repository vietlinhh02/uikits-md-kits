"use client";
import { CheckCircle, Clock, Warning } from "@phosphor-icons/react";
export function StatusBadge({ label, tone = "neutral" }: { label: string; tone?: "success" | "warning" | "error" | "neutral" }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10.5px]">
      {tone === "success" && <CheckCircle className="h-3 w-3 text-emerald-500" weight="fill" />}
      {tone === "warning" && <Clock className="h-3 w-3 text-amber-500" weight="fill" />}
      {tone === "error" && <Warning className="h-3 w-3 text-red-500" weight="fill" />}
      <span>{label}</span>
    </span>
  );
}
