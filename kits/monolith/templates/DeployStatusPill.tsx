export type DeployStatus = "ready" | "building" | "error";

const STATUS_MAP: Record<
  DeployStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  ready: {
    label: "Ready",
    dotClass: "bg-[#50e3c2]",
    badgeClass: "border-[var(--border,#eaeaea)] bg-[var(--card,#ffffff)] text-[var(--foreground,#171717)]",
  },
  building: {
    label: "Building",
    dotClass: "bg-[#f5a623] vc-dot-building",
    badgeClass: "border-[#f5a623]/40 bg-[#f5a623]/10 text-[#9a6300] dark:text-[#f5a623]",
  },
  error: {
    label: "Error",
    dotClass: "bg-[#ee0000]",
    badgeClass: "border-[#ee0000]/30 bg-[#ee0000]/10 text-[#ee0000]",
  },
};

export function DeployStatusPill({ status }: { status: DeployStatus }) {
  const cfg = STATUS_MAP[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10.5px] font-medium ${cfg.badgeClass}`}
    >
      <span className={`h-2 w-2 rounded-full ${cfg.dotClass}`} />
      <span>{cfg.label}</span>
    </span>
  );
}
