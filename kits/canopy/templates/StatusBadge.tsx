import { CheckCircle as CheckCircle2, Warning as AlertTriangle, Clock } from "@phosphor-icons/react";

export type BadgeTone = "proved" | "triaged" | "blast" | "syncing" | "neutral";

export function StatusBadge({
  tone,
  label,
}: {
  tone: BadgeTone;
  label: string;
}) {
  if (tone === "proved") {
    return (
      <span className="inline-flex items-center gap-1 bg-[#118d4f] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-white">
        <CheckCircle2 className="h-2.5 w-2.5" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "triaged") {
    return (
      <span className="inline-flex items-center gap-1 bg-[#1be480]/25 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[#118d4f]">
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "blast") {
    return (
      <span className="inline-flex items-center gap-1 bg-[#b3402a]/12 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[#b3402a]">
        <AlertTriangle className="h-2.5 w-2.5" />
        <span>{label}</span>
      </span>
    );
  }
  if (tone === "syncing") {
    return (
      <span className="inline-flex items-center gap-1 bg-[#b45309]/12 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[#b45309]">
        <Clock className="h-2.5 w-2.5" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center bg-[#062314]/[0.06] px-1.5 py-0.5 font-mono text-[10px] uppercase text-[#062314]/70">
      {label}
    </span>
  );
}

export function MetricCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  featured = false,
  subtext,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "negative" | "neutral";
  featured?: boolean;
  subtext?: string;
}) {
  const deltaClass =
    deltaTone === "positive"
      ? "bg-[#1be480]/25 text-[#118d4f]"
      : deltaTone === "negative"
      ? "bg-[#b3402a]/12 text-[#b3402a]"
      : "bg-[#062314]/[0.06] text-[#062314]/70";

  return (
    <div
      className={
        featured
          ? "bg-[#f6fbf8] corner-brackets-green border border-[#062314]/10 p-5"
          : "bg-white dashed-box p-5"
      }
    >
      <div className="font-mono text-[10.5px] uppercase tracking-[0.10em] text-[#062314]/55">
        {label}
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="font-mono text-[28px] font-medium tabular-nums tracking-tight text-[#062314]">
          {value}
        </span>
        {delta && (
          <span className={`px-1.5 py-0.5 font-mono text-[11px] ${deltaClass}`}>
            {delta}
          </span>
        )}
      </div>
      {subtext && (
        <div className="mt-1.5 text-xs text-[#062314]/55">{subtext}</div>
      )}
    </div>
  );
}
