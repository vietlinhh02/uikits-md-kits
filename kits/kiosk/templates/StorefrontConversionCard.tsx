"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle, CreditCard, Minus, Plus, ShieldCheck, Tag } from "@phosphor-icons/react";

/**
 * Interactive commerce checkout & conversion metric pair
 * applying Kiosk v2.1.0 obsidian teal gradients and mint accents.
 */
export function StorefrontConversionCard() {
  const [qty, setQty] = useState(2);
  const [promoInput, setPromoInput] = useState("KIOSK20");
  const [promoApplied, setPromoApplied] = useState(true);
  const [checkedOut, setCheckedOut] = useState(false);

  const unitPrice = 48;
  const subtotal = qty * unitPrice;
  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount;

  function applyPromo(e: React.FormEvent) {
    e.preventDefault();
    setPromoApplied(promoInput.trim().toUpperCase() === "KIOSK20");
  }

  return (
    <section
      aria-label="Express Checkout and Conversion Summary"
      className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] p-4 sm:p-5"
    >
      {/* Express Checkout Panel */}
      <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-4 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
              Fast Checkout
            </span>
            <h3 className="text-base font-semibold tracking-tight">Modular Leather Tote</h3>
          </div>
          <span className="rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
            In Stock
          </span>
        </div>

        <div className="flex items-center justify-between rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
          <div>
            <div className="text-xs font-medium">Quantity · Espresso Finish</div>
            <div className="font-mono text-[11px] text-[var(--muted)] tabular-nums">${unitPrice}.00 each</div>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="rounded border border-[var(--border)] bg-[var(--bg)] p-1 hover:border-[var(--accent)] cursor-pointer"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-6 text-center font-semibold">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(10, q + 1))}
              aria-label="Increase quantity"
              className="rounded border border-[var(--border)] bg-[var(--bg)] p-1 hover:border-[var(--accent)] cursor-pointer"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        </div>

        <form onSubmit={applyPromo} className="flex gap-2">
          <div className="relative flex-1">
            <Tag className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[var(--muted)]" />
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Discount code (try KIOSK20)"
              className="w-full rounded-[8px] border border-[var(--border)] bg-[var(--surface)] pl-8 pr-3 py-1.5 font-mono text-xs uppercase focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>
          <button
            type="submit"
            className="rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium hover:border-[var(--accent)] cursor-pointer"
          >
            Apply
          </button>
        </form>

        <div className="space-y-1.5 border-t border-[var(--border)] pt-3 text-xs tabular-nums">
          <div className="flex justify-between text-[var(--muted)]">
            <span>Subtotal</span>
            <span className="font-mono">${subtotal}.00</span>
          </div>
          {promoApplied && (
            <div className="flex justify-between text-[#16a34a] dark:text-[#5fd5b6]">
              <span>Promo (KIOSK20 -20%)</span>
              <span className="font-mono">-${discount}.00</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-semibold pt-1">
            <span>Total</span>
            <span className="font-mono">${total}.00</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setCheckedOut(true)}
          className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[#02090a] hover:opacity-95 cursor-pointer"
        >
          {checkedOut ? (
            <>
              <CheckCircle className="h-4 w-4" weight="fill" />
              <span>Order #KSK-4092 Confirmed</span>
            </>
          ) : (
            <>
              <CreditCard className="h-4 w-4" />
              <span>Express Pay · ${total}.00</span>
            </>
          )}
        </button>
      </div>

      {/* Obsidian Teal Merchant Analytics Surface */}
      <div
        className="rounded-[12px] border border-white/15 p-5 text-white flex flex-col justify-between space-y-5"
        style={{ background: "linear-gradient(290.7deg, #061a1c 58.79%, #0d3a2d 100%)" }}
      >
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider text-[#99b3ad]">
          <span>Checkout Conversion</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#5fd5b6]/15 px-2 py-0.5 text-[#5fd5b6]">
            +15.4% <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>

        <div>
          <div className="text-4xl font-light tracking-[-0.03em] tabular-nums text-white">98.7%</div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#99b3ad]">
            One-tap wallet completion across 140+ currencies with zero third-party redirect lag.
          </p>
        </div>

        <div className="space-y-2 border-t border-white/10 pt-3 font-mono text-[11px] text-[#99b3ad]">
          <div className="flex justify-between tabular-nums">
            <span>Median Pay Latency</span>
            <span className="text-[#5fd5b6]">310 ms</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10.5px] text-zinc-300">
            <ShieldCheck className="h-3.5 w-3.5 text-[#5fd5b6]" weight="fill" />
            <span>Tokenized PCI Level 1 Vault</span>
          </div>
        </div>
      </div>
    </section>
  );
}
