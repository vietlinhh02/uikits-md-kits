"use client";

const DEFAULT_ROWS = [
  { id: "#1007", label: "Northstar checkout", amount: "$350.00" },
  { id: "#1008", label: "Instant payout split", amount: "$420.00" },
  { id: "#1009", label: "Subscription renewal", amount: "$360.00" },
];

/**
 * Live DOM bento flow diagram with concentric radar rings, animated SVG dash flow,
 * and tabular-nums payout rows (zero static screenshots).
 */
export function BentoFlowCard({
  totalVolume = "$1,130.00",
  deltaLabel = "+18.4%",
  platformFee = "$20.00 fee",
  rows = DEFAULT_ROWS,
}: {
  totalVolume?: string;
  deltaLabel?: string;
  platformFee?: string;
  rows?: ReadonlyArray<{ id: string; label: string; amount: string }>;
}) {
  return (
    <div className="st-twilight-card relative overflow-hidden bg-[var(--surface,#f8fafd)] p-6 sm:p-8">
      <div className="relative flex min-h-[300px] items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[var(--border,#e3e8ee)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[210px] w-[210px] rounded-full border border-[var(--border,#e3e8ee)]"
        />

        <div className="relative z-10 w-full max-w-[360px] rounded-xl border border-[var(--border,#e3e8ee)] bg-[var(--card,#ffffff)] p-5 shadow-[var(--st-shadow-card)]">
          <div className="mb-4 flex items-center justify-between border-b border-[var(--border,#e3e8ee)] pb-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--muted-foreground,#50617a)]">
                Net Volume
              </p>
              <p className="st-tabular mt-0.5 text-2xl font-semibold tracking-tight text-[var(--foreground,#061b31)]">
                {totalVolume}
              </p>
            </div>
            <span className="st-tabular rounded-full bg-[var(--primary,#533afd)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--primary-foreground,#ffffff)]">
              {deltaLabel}
            </span>
          </div>

          <div className="mb-3 flex items-center justify-between gap-2 rounded-lg border border-[var(--border,#e3e8ee)] bg-[var(--surface,#f8fafd)] px-3 py-2">
            <span className="rounded bg-[var(--foreground,#061b31)] px-2 py-0.5 text-[11px] font-medium text-[var(--background,#ffffff)]">
              Platform
            </span>
            <svg className="h-4 flex-1" viewBox="0 0 120 12" fill="none" aria-hidden="true">
              <path
                d="M0 6 H114"
                stroke="var(--primary, #533afd)"
                strokeWidth="1.75"
                className="st-dash-flow"
              />
              <path
                d="M110 2 L116 6 L110 10"
                stroke="var(--primary, #533afd)"
                strokeWidth="1.75"
              />
            </svg>
            <span className="st-tabular font-mono text-xs font-medium text-[var(--foreground,#061b31)]">
              {platformFee}
            </span>
          </div>

          <div className="space-y-1.5">
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs transition-colors hover:bg-[var(--surface,#f8fafd)]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--chart-3,#00b894)]" />
                  <span className="font-mono text-[var(--muted-foreground,#50617a)]">{row.id}</span>
                  <span className="truncate text-[var(--foreground,#061b31)]">{row.label}</span>
                </div>
                <span className="st-tabular font-mono font-medium text-[var(--foreground,#061b31)]">
                  {row.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
