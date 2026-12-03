"use client";

import { useState } from "react";
import { Calculator, HouseLine } from "@phosphor-icons/react";

/**
 * Interactive property mortgage & monthly affordability estimator with home price slider,
 * down-payment presets (10%/20%/25%), 15yr/30yr loan term toggle, and visual payment breakdown.
 */
export function MortgageCalculatorCard({ defaultPrice = 685000 }: { defaultPrice?: number }) {
  const [price, setPrice] = useState(defaultPrice);
  const [downPct, setDownPct] = useState(20);
  const [termYears, setTermYears] = useState<15 | 30>(30);
  const [ratePct, setRatePct] = useState(6.25);

  const downAmount = Math.round((price * downPct) / 100);
  const principal = Math.max(0, price - downAmount);
  const monthlyRate = ratePct / 100 / 12;
  const totalPayments = termYears * 12;

  const monthlyPI =
    monthlyRate === 0
      ? Math.round(principal / totalPayments)
      : Math.round(
          (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
            (Math.pow(1 + monthlyRate, totalPayments) - 1),
        );
  const taxAndHoa = Math.round((price * 0.011) / 12) + 145;
  const totalMonthly = monthlyPI + taxAndHoa;
  const piShare = Math.round((monthlyPI / Math.max(1, totalMonthly)) * 100);

  return (
    <section
      aria-label="Interactive Mortgage Estimator"
      className="rounded-[12px] border border-[var(--border)] bg-[var(--card,var(--bg))] text-[var(--foreground,var(--ink))] p-4 sm:p-5 space-y-4 shadow-[var(--es-shadow-card)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold">
          <Calculator className="h-4 w-4 text-[var(--primary)]" weight="fill" />
          <span>Monthly Affordability Estimator</span>
        </div>
        <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-[11px]">
          {([15, 30] as const).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setTermYears(yr)}
              className={`rounded-full px-2.5 py-0.5 font-semibold cursor-pointer ${
                termYears === yr
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "text-[var(--muted-foreground)]"
              }`}
            >
              {yr} yr
            </button>
          ))}
        </div>
      </div>

      {/* Output Summary Banner */}
      <div className="rounded-[12px] bg-[#1e2340] text-white p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-300">
            Estimated Monthly Total
          </div>
          <div className="mt-0.5 text-3xl font-bold tracking-tight tabular-nums text-[#00deb6]">
            ${totalMonthly.toLocaleString("en-US")}/mo
          </div>
        </div>
        <div className="text-right font-mono text-[11px] tabular-nums text-zinc-300 space-y-0.5">
          <div>Principal &amp; Interest: ${monthlyPI.toLocaleString("en-US")}</div>
          <div>Tax &amp; HOA Est.: ${taxAndHoa.toLocaleString("en-US")}</div>
        </div>
      </div>

      {/* Stacked Breakdown Bar */}
      <div className="space-y-1.5">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface)] flex">
          <div style={{ width: `${piShare}%` }} className="h-full bg-[var(--primary)]" />
          <div style={{ width: `${100 - piShare}%` }} className="h-full bg-[#ff385c]" />
        </div>
        <div className="flex justify-between font-mono text-[10.5px] text-[var(--muted-foreground)] tabular-nums">
          <span>P&amp;I ({piShare}%)</span>
          <span>Tax + HOA ({100 - piShare}%)</span>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        <label className="space-y-1 text-xs">
          <div className="flex justify-between font-mono text-[11px] tabular-nums">
            <span className="text-[var(--muted-foreground)]">Home Price</span>
            <span className="font-bold">${price.toLocaleString("en-US")}</span>
          </div>
          <input
            type="range"
            min={250000}
            max={2000000}
            step={15000}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-[var(--primary)] cursor-pointer"
          />
        </label>

        <div className="space-y-1.5">
          <div className="flex justify-between font-mono text-[11px] tabular-nums">
            <span className="text-[var(--muted-foreground)]">Down Payment ({downPct}%)</span>
            <span className="font-bold">${downAmount.toLocaleString("en-US")}</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            {[10, 20, 25].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setDownPct(pct)}
                className={`flex-1 rounded-[8px] border py-1 font-semibold cursor-pointer ${
                  downPct === pct
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)]"
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-xs">
        <span className="inline-flex items-center gap-1.5 text-[var(--muted-foreground)]">
          <HouseLine className="h-3.5 w-3.5 text-[var(--primary)]" />
          Interest Rate (APR)
        </span>
        <div className="flex items-center gap-1.5 font-mono text-[11px] tabular-nums">
          {[5.5, 6.25, 7.0].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRatePct(r)}
              className={`rounded-full px-2.5 py-0.5 cursor-pointer ${
                ratePct === r
                  ? "bg-[var(--highlight)] text-[var(--background)] font-semibold"
                  : "border border-[var(--border)] text-[var(--muted-foreground)]"
              }`}
            >
              {r.toFixed(2)}%
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
