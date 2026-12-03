"use client";

import { CaretRight } from "@phosphor-icons/react";

/**
 * Split Light/Navy pricing contrast cards with 13-band shutter accent bar,
 * tabular numerals, and hover chevron slide.
 */
export function SplitPricingCards({
  standardRate = "2.9% + 30¢",
  onStandardClick,
  onCustomClick,
}: {
  standardRate?: string;
  onStandardClick?: () => void;
  onCustomClick?: () => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Standard Light Card with 13-band shutter accent */}
      <div className="relative grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--border,#e3e8ee)] bg-[var(--card,#ffffff)] shadow-[var(--st-shadow-elevated)] sm:grid-cols-12">
        <div className="st-shutter-bar absolute inset-x-0 top-0 h-1" />
        <div className="flex flex-col justify-between p-7 sm:col-span-6">
          <div>
            <h3 className="text-2xl font-medium tracking-tight text-[var(--foreground,#061b31)]">
              Standard
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-foreground,#50617a)]">
              Access a complete payments ledger with pay-as-you-go pricing and zero hidden setup fees.
            </p>
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={onStandardClick}
              className="st-arrow-cta inline-flex items-center gap-1 rounded-[4px] bg-[var(--primary,#533afd)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground,#ffffff)] transition-opacity hover:opacity-95 cursor-pointer"
            >
              <span>Get started</span>
              <CaretRight className="st-chevron h-3.5 w-3.5" weight="bold" />
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center border-t border-[var(--border,#e3e8ee)] bg-[var(--surface,#f8fafd)] p-7 text-center sm:col-span-6 sm:border-t-0 sm:border-l">
          <p className="st-tabular font-mono text-3xl font-semibold tracking-tight text-[var(--foreground,#061b31)]">
            {standardRate}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--muted-foreground,#50617a)]">
            per successful transaction for domestic cards
          </p>
        </div>
      </div>

      {/* Custom Deep Navy Contrast Card */}
      <div className="grid grid-cols-1 overflow-hidden rounded-xl bg-[#0a2540] text-white shadow-[var(--st-shadow-elevated)] sm:grid-cols-12">
        <div className="flex flex-col justify-between p-7 sm:col-span-6">
          <div>
            <h3 className="text-2xl font-medium tracking-tight text-white">Custom</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#b4c2d4]">
              Tailored enterprise package for high-volume platforms with IC+ pricing and volume tiers.
            </p>
          </div>
          <div className="mt-6">
            <button
              type="button"
              onClick={onCustomClick}
              className="st-arrow-cta inline-flex items-center gap-1 rounded-full bg-[#00d4ff] px-4 py-2 text-sm font-medium text-[#061b31] transition-opacity hover:opacity-90 cursor-pointer"
            >
              <span>Contact sales</span>
              <CaretRight className="st-chevron h-3.5 w-3.5" weight="bold" />
            </button>
          </div>
        </div>
        <div className="grid grid-rows-4 divide-y divide-white/10 border-t border-white/10 bg-[#0f3459] sm:col-span-6 sm:border-t-0 sm:border-l">
          {[
            "IC+ pricing",
            "Volume discounts",
            "Multi-product bundles",
            "Country-specific rates",
          ].map((item) => (
            <div key={item} className="flex items-center justify-center px-4 py-3 text-sm font-medium text-white/95">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
