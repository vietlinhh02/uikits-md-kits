"use client";

import { useState } from "react";
import { Bathtub, Bed, Heart, MagnifyingGlass, MapPin } from "@phosphor-icons/react";

export interface PropertyItem {
  id: string;
  title: string;
  area: string;
  mode: "Buy" | "Rent";
  price: string;
  beds: number;
  baths: number;
  rating: string;
  swatchGradient: string;
}

const DEFAULT_LISTINGS: PropertyItem[] = [
  {
    id: "est-1",
    title: "3 Bed Architectural Townhouse",
    area: "North Hill District",
    mode: "Buy",
    price: "$685,000",
    beds: 3,
    baths: 2,
    rating: "4.96",
    swatchGradient: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
  },
  {
    id: "est-2",
    title: "Riverfront Glass Terrace Loft",
    area: "Harbor Quays",
    mode: "Rent",
    price: "$4,200/mo",
    beds: 2,
    baths: 2,
    rating: "4.91",
    swatchGradient: "linear-gradient(135deg, #0f3d3e 0%, #115e59 100%)",
  },
  {
    id: "est-3",
    title: "Garden Courtyard Timber Villa",
    area: "Meadowbrook Lane",
    mode: "Buy",
    price: "$1,120,000",
    beds: 4,
    baths: 3,
    rating: "4.98",
    swatchGradient: "linear-gradient(135deg, #312e81 0%, #1e1b4b 100%)",
  },
];

/**
 * Interactive property discovery & filter grid implementing Estate v2.1.0
 * rounded search pill bar, coral/mint accents, and soft elevated listing cards.
 */
export function PropertyListingFilterGrid({
  listings = DEFAULT_LISTINGS,
}: {
  listings?: PropertyItem[];
}) {
  const [mode, setMode] = useState<"All" | "Buy" | "Rent">("All");
  const [minBeds, setMinBeds] = useState(1);
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<Record<string, boolean>>({ "est-1": true });

  const filtered = listings.filter((item) => {
    if (mode !== "All" && item.mode !== mode) return false;
    if (item.beds < minBeds) return false;
    if (query.trim() && !`${item.title} ${item.area}`.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <section
      aria-label="Property Discovery Grid"
      className="rounded-[12px] border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] p-4 sm:p-5 space-y-4 shadow-[var(--es-shadow-card,0_8px_24px_rgba(0,0,0,0.08))]"
    >
      {/* Pill Search & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <MagnifyingGlass className="h-4 w-4 shrink-0 text-[var(--muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search neighborhood or home type..."
            className="w-full bg-transparent text-xs focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", "Buy", "Rent"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                mode === m ? "bg-[var(--highlight)] text-[var(--bg)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {m}
            </button>
          ))}
          <select
            aria-label="Minimum bedrooms"
            value={minBeds}
            onChange={(e) => setMinBeds(Number(e.target.value))}
            className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] focus:outline-none cursor-pointer"
          >
            <option value={1}>1+ Beds</option>
            <option value={2}>2+ Beds</option>
            <option value={3}>3+ Beds</option>
            <option value={4}>4+ Beds</option>
          </select>
        </div>
      </div>

      {/* Listing Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[12px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-2">
          <p className="text-sm font-medium">No properties match those filters.</p>
          <button
            type="button"
            onClick={() => {
              setMode("All");
              setMinBeds(1);
              setQuery("");
            }}
            className="rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[#111827] cursor-pointer"
          >
            Clear Search Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const isSaved = !!saved[item.id];
            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)] transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div
                  className="relative h-28 p-3 flex items-start justify-between text-white"
                  style={{ background: item.swatchGradient }}
                >
                  <span className="rounded-full bg-black/45 px-2.5 py-0.5 font-mono text-[10px] font-semibold">
                    {item.mode.toUpperCase()}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSaved((s) => ({ ...s, [item.id]: !s[item.id] }))}
                    aria-label={isSaved ? "Remove bookmark" : "Save property"}
                    className="rounded-full bg-black/35 p-1.5 hover:bg-black/55 cursor-pointer"
                  >
                    <Heart
                      className={`h-4 w-4 ${isSaved ? "text-[#ff385c]" : "text-white"}`}
                      weight={isSaved ? "fill" : "regular"}
                    />
                  </button>
                </div>

                <div className="p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold tabular-nums">{item.price}</span>
                    <span className="font-mono text-[11px] text-[var(--muted)]">★ {item.rating}</span>
                  </div>
                  <h3 className="text-xs font-semibold truncate">{item.title}</h3>
                  <div className="flex items-center justify-between text-[11px] text-[var(--muted)] pt-1 border-t border-[var(--border)]">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {item.area}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono tabular-nums shrink-0">
                      <span className="inline-flex items-center gap-0.5"><Bed className="h-3 w-3" />{item.beds}</span>
                      <span className="inline-flex items-center gap-0.5"><Bathtub className="h-3 w-3" />{item.baths}</span>
                    </span>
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
