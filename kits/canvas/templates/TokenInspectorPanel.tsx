"use client";

import { useState } from "react";
import { ArrowsHorizontal, ArrowsVertical, SlidersHorizontal } from "@phosphor-icons/react";

const SWATCH_TOKENS = [
  { name: "Canvas Blue", hex: "#0d99ff" },
  { name: "Cursor Violet", hex: "#a259ff" },
  { name: "Success Mint", hex: "#14ae5c" },
  { name: "Coral Alert", hex: "#f24e1e" },
];

/**
 * Interactive right-hand design inspector panel with live Auto-Layout axis switcher,
 * gap & corner radius sliders, swatch picker, and instant bounded preview card.
 */
export function TokenInspectorPanel() {
  const [direction, setDirection] = useState<"row" | "col">("row");
  const [gap, setGap] = useState(12);
  const [radius, setRadius] = useState(12);
  const [fillHex, setFillHex] = useState(SWATCH_TOKENS[0].hex);

  return (
    <section
      aria-label="Design Token & Auto-Layout Inspector"
      className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--card,var(--bg))] text-[var(--foreground,var(--ink))]"
    >
      {/* Left Interactive Frame Preview */}
      <div className="flex items-center justify-center p-6 cv-stage-backdrop border-b lg:border-b-0 lg:border-r border-[var(--border)]">
        <div
          style={{ borderRadius: `${radius}px`, borderColor: fillHex }}
          className="w-full max-w-xs border-2 bg-[var(--background)] p-4 shadow-[var(--cv-shadow-stage)] space-y-3"
        >
          <div className="flex items-center justify-between font-mono text-[10px] tabular-nums" style={{ color: fillHex }}>
            <span>Frame / Auto-Layout</span>
            <span>gap: {gap}px</span>
          </div>
          <div
            style={{ gap: `${gap}px` }}
            className={`flex ${direction === "row" ? "flex-row" : "flex-col"}`}
          >
            <div style={{ backgroundColor: fillHex }} className="flex-1 rounded-[6px] px-3 py-2 text-center font-mono text-[11px] font-semibold text-white">
              Primary CTA
            </div>
            <div className="flex-1 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-center font-mono text-[11px]">
              Secondary
            </div>
          </div>
        </div>
      </div>

      {/* Right Property Inspector */}
      <div className="bg-[var(--surface)] p-4 space-y-4 font-mono text-xs">
        <div className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Auto-Layout & Tokens</span>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] text-[var(--muted-foreground)]">Direction</div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setDirection("row")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-[6px] py-1.5 cursor-pointer ${
                direction === "row"
                  ? "bg-[var(--primary)] text-white"
                  : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]"
              }`}
            >
              <ArrowsHorizontal className="h-3.5 w-3.5" /> Row
            </button>
            <button
              type="button"
              onClick={() => setDirection("col")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-[6px] py-1.5 cursor-pointer ${
                direction === "col"
                  ? "bg-[var(--primary)] text-white"
                  : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]"
              }`}
            >
              <ArrowsVertical className="h-3.5 w-3.5" /> Column
            </button>
          </div>
        </div>

        <label className="block space-y-1">
          <div className="flex justify-between text-[11px] tabular-nums">
            <span className="text-[var(--muted-foreground)]">Item Gap</span>
            <span>{gap}px</span>
          </div>
          <input
            type="range"
            min={4}
            max={24}
            value={gap}
            onChange={(e) => setGap(Number(e.target.value))}
            className="w-full accent-[var(--primary)] cursor-pointer"
          />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-[11px] tabular-nums">
            <span className="text-[var(--muted-foreground)]">Corner Radius</span>
            <span>{radius}px</span>
          </div>
          <input
            type="range"
            min={0}
            max={24}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-[var(--primary)] cursor-pointer"
          />
        </label>

        <div className="space-y-1.5">
          <div className="text-[11px] text-[var(--muted-foreground)]">Fill Style</div>
          <div className="flex items-center gap-2">
            {SWATCH_TOKENS.map((sw) => (
              <button
                key={sw.hex}
                type="button"
                aria-label={sw.name}
                onClick={() => setFillHex(sw.hex)}
                style={{ backgroundColor: sw.hex }}
                className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
                  fillHex === sw.hex ? "border-[var(--foreground)] scale-110" : "border-transparent"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
