"use client";

import { useState, type ReactNode } from "react";
import { MagnifyingGlass as Search } from "@phosphor-icons/react";
import { HotkeyChord } from "./HotkeyChord";

export interface LauncherEntry {
  id: string;
  title: string;
  subtitle: string;
  type: "Commands" | "Colors" | "Extensions";
  swatchHex?: string;
  shortcut?: string[];
  details: { label: string; value: string }[];
  icon?: ReactNode;
}

export function GlassLauncher({ entries }: { entries: LauncherEntry[] }) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("All Types");
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.id ?? "");

  const filtered = entries.filter((item) => {
    if (typeFilter !== "All Types" && item.type !== typeFilter) return false;
    if (
      query.trim() &&
      !`${item.title} ${item.subtitle} ${item.type}`.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const active = filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className="overflow-hidden rounded-[14px] border border-[var(--rc-border,rgba(255,255,255,0.12))] bg-[var(--rc-glass,rgba(17,18,21,0.9))] shadow-2xl backdrop-blur-2xl">
      {/* Search Row */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <div className="flex flex-1 items-center gap-2.5 min-w-0">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to filter entries..."
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {(["All Types", "Colors", "Extensions"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-[6px] px-2 py-1 font-mono text-[10.5px] transition-colors cursor-pointer ${
                typeFilter === t
                  ? "bg-white/14 text-white"
                  : "text-zinc-400 hover:bg-white/8 hover:text-zinc-200"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Split List + Inspector */}
      <div className="grid grid-cols-1 md:grid-cols-[1.05fr_1fr] min-h-[290px]">
        <div className="border-b md:border-b-0 md:border-r border-white/10 p-2 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-zinc-500">
              No matching entries. Clear search to reset.
            </div>
          ) : (
            filtered.map((entry) => {
              const selected = active?.id === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setSelectedId(entry.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left transition-colors cursor-pointer ${
                    selected ? "bg-white/12 text-white" : "text-zinc-300 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {entry.swatchHex ? (
                      <span
                        className="h-5 w-5 shrink-0 rounded-[5px] border border-white/20"
                        style={{ backgroundColor: entry.swatchHex }}
                      />
                    ) : (
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-white/10 text-zinc-200">
                        {entry.icon}
                      </span>
                    )}
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium">{entry.title}</div>
                      <div className="truncate text-[10.5px] text-zinc-400">{entry.subtitle}</div>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-zinc-500">{entry.type}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex flex-col justify-between bg-black/25 p-4">
          {active ? (
            <>
              <div className="flex flex-1 items-center justify-center py-3">
                {active.swatchHex ? (
                  <div
                    className="h-28 w-28 rounded-[18px] border-2 border-white shadow-xl"
                    style={{ backgroundColor: active.swatchHex }}
                  />
                ) : (
                  <div className="rounded-[12px] border border-white/10 bg-white/[0.04] p-4 text-center">
                    <div className="text-sm font-medium text-white">{active.title}</div>
                    <div className="mt-1 text-xs text-zinc-400">{active.subtitle}</div>
                  </div>
                )}
              </div>

              <div className="space-y-1.5 border-t border-white/10 pt-3">
                {active.details.map((row) => (
                  <div key={row.label} className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-500">{row.label}</span>
                    <span className="font-mono text-zinc-200">{row.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="my-auto text-center text-xs text-zinc-500">Select an entry to preview</div>
          )}
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="flex items-center justify-between border-t border-white/10 bg-black/40 px-4 py-2 text-[11px] text-zinc-400">
        <span className="font-mono text-[10px] text-zinc-500">Beacon Glass Launcher</span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span>Open</span>
            <HotkeyChord keys={["↵"]} />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span>Actions</span>
            <HotkeyChord keys={["⌘", "K"]} />
          </span>
        </div>
      </div>
    </div>
  );
}
