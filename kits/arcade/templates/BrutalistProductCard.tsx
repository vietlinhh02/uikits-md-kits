"use client";

import { useState } from "react";
import { Check, MagnifyingGlass, ShoppingBag, Star } from "@phosphor-icons/react";

export interface CreatorProduct {
  id: string;
  title: string;
  creator: string;
  category: "Icons" | "Templates" | "Audio";
  price: string;
  rating: string;
  sales: string;
  swatchHex: string;
}

const DEFAULT_PRODUCTS: CreatorProduct[] = [
  {
    id: "prd-1",
    title: "3D Geometry Pack · 140 Assets",
    creator: "studio_north",
    category: "Icons",
    price: "$29",
    rating: "4.9",
    sales: "1,420",
    swatchHex: "#ff90e8",
  },
  {
    id: "prd-2",
    title: "CLI Starter Boilerplate v4",
    creator: "dev_atelier",
    category: "Templates",
    price: "$49",
    rating: "5.0",
    sales: "890",
    swatchHex: "#ffc900",
  },
  {
    id: "prd-3",
    title: "Tape Synth One-Shot Kit",
    creator: "grid_lab",
    category: "Audio",
    price: "$19",
    rating: "4.8",
    sales: "2,110",
    swatchHex: "#f1f333",
  },
];

/**
 * Interactive neo-brutalist creator commerce storefront card grid
 * implementing Arcade v2.1.0 solid offset shadows & bright pop fills.
 */
export function BrutalistProductCard({
  products = DEFAULT_PRODUCTS,
}: {
  products?: CreatorProduct[];
}) {
  const [category, setCategory] = useState<"All" | CreatorProduct["category"]>("All");
  const [query, setQuery] = useState("");
  const [bag, setBag] = useState<Record<string, boolean>>({});

  const visible = products.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
    if (query.trim() && !`${p.title} ${p.creator}`.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    return true;
  });

  const bagCount = Object.values(bag).filter(Boolean).length;

  return (
    <section
      aria-label="Creator Storefront Catalog"
      className="rounded-[6px] border-2 border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] p-4 sm:p-5 space-y-4 shadow-[4px_4px_0_var(--ar-shadow-ink,#000000)]"
    >
      {/* Search + Category Pills + Cart Tally */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border)] pb-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", "Icons", "Templates", "Audio"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border-2 border-[var(--border)] px-3 py-1 text-xs font-semibold transition-transform cursor-pointer ${
                category === cat
                  ? "bg-[var(--accent)] text-[#000000] shadow-[2px_2px_0_var(--ar-shadow-ink,#000000)] -translate-y-0.5"
                  : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--highlight)] hover:text-[#000000]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-52">
            <MagnifyingGlass className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[var(--muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search digital drops..."
              className="w-full rounded-[6px] border-2 border-[var(--border)] bg-[var(--surface)] pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-[6px] border-2 border-[var(--border)] bg-[var(--highlight)] text-[#000000] px-2.5 py-1.5 font-mono text-xs font-bold tabular-nums shadow-[2px_2px_0_var(--ar-shadow-ink,#000000)]">
            <ShoppingBag className="h-3.5 w-3.5" weight="fill" />
            <span>{bagCount}</span>
          </div>
        </div>
      </div>

      {/* Product Cards */}
      {visible.length === 0 ? (
        <div className="rounded-[6px] border-2 border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-2">
          <p className="text-sm font-semibold">No creator products match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="rounded-[6px] border-2 border-[var(--border)] bg-[var(--accent)] text-[#000000] px-3 py-1.5 text-xs font-bold shadow-[2px_2px_0_var(--ar-shadow-ink,#000000)] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {visible.map((item) => {
            const added = !!bag[item.id];
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[6px] border-2 border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-[4px_4px_0_var(--ar-shadow-ink,#000000)]"
              >
                <div
                  className="h-24 border-b-2 border-[var(--border)] p-3 flex items-start justify-between"
                  style={{ backgroundColor: item.swatchHex }}
                >
                  <span className="rounded-full border border-[#000000] bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#000000]">
                    {item.category}
                  </span>
                  <span className="rounded-[4px] border border-[#000000] bg-[#000000] px-2 py-0.5 font-mono text-xs font-bold tabular-nums text-white">
                    {item.price}
                  </span>
                </div>

                <div className="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold leading-snug">{item.title}</h3>
                    <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">@{item.creator}</p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums">
                      <Star className="h-3.5 w-3.5 text-[#eab308]" weight="fill" />
                      <strong>{item.rating}</strong>
                      <span className="text-[var(--muted)]">({item.sales})</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setBag((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                      className={`inline-flex items-center gap-1 rounded-[4px] border-2 border-[var(--border)] px-2.5 py-1 text-xs font-bold transition-transform active:translate-x-[1px] active:translate-y-[1px] cursor-pointer ${
                        added
                          ? "bg-[#22c55e] text-[#000000]"
                          : "bg-[var(--accent)] text-[#000000] hover:bg-[var(--highlight)]"
                      }`}
                    >
                      {added ? <Check className="h-3.5 w-3.5" weight="bold" /> : null}
                      <span>{added ? "In Bag" : "Buy Now"}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
