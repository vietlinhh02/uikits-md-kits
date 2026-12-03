"use client";

import { useState } from "react";
import { CheckCircle, Package, Truck } from "@phosphor-icons/react";

export type OrderStatus = "Unfulfilled" | "Ready" | "Shipped";

export interface MerchantOrder {
  id: string;
  customer: string;
  items: number;
  totalUsd: string;
  status: OrderStatus;
  risk: "Low" | "Medium";
}

const INITIAL_ORDERS: MerchantOrder[] = [
  { id: "#KSK-4092", customer: "Elena Rostova", items: 2, totalUsd: "$77.00", status: "Unfulfilled", risk: "Low" },
  { id: "#KSK-4091", customer: "Marcus Chen", items: 1, totalUsd: "$148.00", status: "Ready", risk: "Low" },
  { id: "#KSK-4090", customer: "Sora Takahashi", items: 4, totalUsd: "$312.50", status: "Unfulfilled", risk: "Medium" },
  { id: "#KSK-4089", customer: "Devon Vance", items: 1, totalUsd: "$64.00", status: "Shipped", risk: "Low" },
];

/**
 * Interactive merchant fulfillment queue with status filter pills,
 * multi-order batch selection, and instant shipment dispatch state.
 */
export function MerchantOrderFulfillment({ initialOrders = INITIAL_ORDERS }: { initialOrders?: MerchantOrder[] }) {
  const [orders, setOrders] = useState<MerchantOrder[]>(initialOrders);
  const [filter, setFilter] = useState<"All" | OrderStatus>("All");
  const [selected, setSelected] = useState<Record<string, boolean>>({ "#KSK-4092": true });

  const visible = orders.filter((o) => filter === "All" || o.status === filter);
  const selectedIds = Object.entries(selected)
    .filter(([, v]) => v)
    .map(([k]) => k);

  function shipSelected() {
    if (selectedIds.length === 0) return;
    setOrders((prev) =>
      prev.map((o) => (selectedIds.includes(o.id) ? { ...o, status: "Shipped" } : o)),
    );
    setSelected({});
  }

  return (
    <section
      aria-label="Merchant Order Fulfillment Queue"
      className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--card,var(--surface))] text-[var(--foreground,var(--ink))]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold">
          <Package className="h-4 w-4 text-[var(--primary)]" />
          <span>Fulfillment Queue · {visible.length} orders</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", "Unfulfilled", "Ready", "Shipped"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                filter === tab
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                  : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto bg-[var(--background)]">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[var(--border)] font-mono text-[10.5px] uppercase text-[var(--muted-foreground)]">
              <th className="w-10 px-4 py-2.5">Pick</th>
              <th className="px-3 py-2.5">Order</th>
              <th className="px-3 py-2.5">Customer</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-4 py-2.5 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {visible.map((o) => (
              <tr key={o.id} className="hover:bg-[var(--surface)]/70">
                <td className="px-4 py-2.5">
                  <input
                    type="checkbox"
                    aria-label={`Select order ${o.id}`}
                    checked={!!selected[o.id]}
                    onChange={() => setSelected((prev) => ({ ...prev, [o.id]: !prev[o.id] }))}
                    className="accent-[var(--primary)] cursor-pointer"
                  />
                </td>
                <td className="px-3 py-2.5 font-mono font-semibold tabular-nums">{o.id}</td>
                <td className="px-3 py-2.5">
                  <div>{o.customer}</div>
                  <div className="font-mono text-[10px] text-[var(--muted-foreground)]">
                    {o.items} items · {o.risk} risk
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                      o.status === "Shipped"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : o.status === "Ready"
                        ? "bg-sky-500/15 text-sky-400"
                        : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {o.status === "Shipped" && <CheckCircle className="h-3 w-3" weight="fill" />}
                    {o.status}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-semibold tabular-nums">{o.totalUsd}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs">
        <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
          {selectedIds.length} selected for batch label print
        </span>
        <button
          type="button"
          onClick={shipSelected}
          disabled={selectedIds.length === 0}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] disabled:opacity-45 cursor-pointer"
        >
          <Truck className="h-3.5 w-3.5" weight="fill" />
          <span>Dispatch Labels</span>
        </button>
      </div>
    </section>
  );
}
