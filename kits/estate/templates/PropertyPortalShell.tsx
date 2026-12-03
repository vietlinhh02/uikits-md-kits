"use client";

import { useState, type ReactNode } from "react";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react";

export function PropertyPortalShell({ brand, children }: { brand: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[var(--accent)] focus:px-3 focus:py-1.5 focus:text-xs focus:text-white">
        Skip to content
      </a>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" className="sm:hidden p-1.5">
            {open ? <X className="h-4 w-4" /> : <List className="h-4 w-4" />}
          </button>
          <span className="font-semibold text-sm">{brand}</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]">
          <MagnifyingGlass className="h-3.5 w-3.5" />
          <span>Search</span>
        </div>
      </header>
      <main id="main-content" className="flex-1 p-4 sm:p-6">{children}</main>
    </div>
  );
}
