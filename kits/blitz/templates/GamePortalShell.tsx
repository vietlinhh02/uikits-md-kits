"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Compass,
  Fire,
  GameController,
  Heart,
  List,
  MagnifyingGlass,
  Trophy,
  UsersThree,
  X,
} from "@phosphor-icons/react";

const CATEGORIES = [
  { id: "discover", label: "Discover", icon: Compass },
  { id: "trending", label: "Trending", icon: Fire },
  { id: "multiplayer", label: ".IO Multiplayer", icon: UsersThree },
  { id: "tournaments", label: "Tournaments", icon: Trophy },
  { id: "favorites", label: "Favorites", icon: Heart },
];

export function GamePortalShell({
  brand = "Blitz",
  xpPercent = 68,
  level = 12,
  onOpenSearch,
  children,
}: {
  brand?: string;
  xpPercent?: number;
  level?: number;
  onOpenSearch?: () => void;
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("discover");

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[#0b0d14]"
      >
        Skip to games
      </a>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle category menu"
            aria-expanded={mobileOpen}
            className="md:hidden p-1.5 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <List className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label="Collapse sidebar"
            className="hidden md:inline-flex p-1.5 text-[var(--muted)] hover:text-[var(--ink)]"
          >
            <List className="h-5 w-5" />
          </button>
          <span className="inline-flex items-center gap-2 font-bold tracking-tight text-base">
            <GameController className="h-5 w-5 text-[var(--accent)]" weight="fill" />
            {brand}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <MagnifyingGlass className="h-3.5 w-3.5" />
          <span>Search games</span>
          <kbd className="hidden sm:inline rounded bg-black/40 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
        </button>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1">
            <span className="font-mono text-[11px] font-semibold text-[var(--highlight)] tabular-nums">
              LVL {level}
            </span>
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-black/40">
              <div className="h-full bg-[var(--highlight)]" style={{ width: `${xpPercent}%` }} />
            </div>
          </div>
          <button
            type="button"
            className="rounded-[var(--radius)] bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[#0b0d14]"
          >
            Guest Play
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        <aside
          className={`${mobileOpen ? "block" : "hidden"} md:block shrink-0 border-r border-[var(--border)] bg-[var(--surface)] transition-all ${
            collapsed ? "md:w-16" : "w-52"
          }`}
        >
          <nav aria-label="Game categories" className="p-2 space-y-1">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 rounded-[var(--radius)] px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--surface-2)] text-[var(--accent)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" weight={active ? "fill" : "regular"} />
                  {!collapsed && <span className="truncate">{cat.label}</span>}
                </button>
              );
            })}
          </nav>
        </aside>

        <main id="main-content" className="flex-1 min-w-0 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
