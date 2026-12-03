"use client";
import { useEffect, useState } from "react";
import { MagnifyingGlass, TerminalWindow, X } from "@phosphor-icons/react";
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape" && open) onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-24" onClick={onClose}>
      <div className="w-full max-w-md rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted)]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="w-full bg-transparent text-xs focus:outline-none" />
          <button type="button" onClick={onClose}><X className="h-4 w-4" /></button>
        </div>
        <div className="pt-2 flex items-center gap-2 text-xs text-[var(--muted)]"><TerminalWindow className="h-3.5 w-3.5" /> Quick jump</div>
      </div>
    </div>
  );
}
