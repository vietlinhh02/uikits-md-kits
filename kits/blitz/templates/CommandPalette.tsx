"use client";

import { useEffect, useState } from "react";
import { GameController, MagnifyingGlass, X } from "@phosphor-icons/react";

const SAMPLE_GAMES = [
  { id: "orbit-drift", title: "Orbit Drift", genre: "Racing", players: "1,420" },
  { id: "hexa-siege", title: "Hexa Siege", genre: ".IO Strategy", players: "3,180" },
  { id: "neon-courier", title: "Neon Courier", genre: "Action", players: "890" },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = SAMPLE_GAMES.filter(
    (g) => g.title.toLowerCase().includes(q.toLowerCase()) || g.genre.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick game search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2.5">
          <MagnifyingGlass className="h-4 w-4 text-[var(--accent)]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search browser games, .io rooms, tags..."
            className="w-full bg-transparent text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="text-[var(--muted)] hover:text-[var(--ink)]">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="pt-2 space-y-1">
          {filtered.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={onClose}
              className="w-full flex items-center justify-between rounded-md px-2.5 py-2 text-left text-xs hover:bg-[var(--surface-2)]"
            >
              <span className="flex items-center gap-2 font-medium text-[var(--ink)]">
                <GameController className="h-3.5 w-3.5 text-[var(--accent)]" weight="fill" />
                {game.title}
              </span>
              <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                {game.genre} · {game.players}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
