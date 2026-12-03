"use client";

import { useEffect, useState } from "react";
import { BookOpen, ChatCircleDots, MagnifyingGlass, Robot, X } from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  group: string;
}

const DEFAULT_COMMANDS: CommandItem[] = [
  { id: "c1", label: "Jump to Unassigned Tickets", shortcut: "G I", group: "Inbox" },
  { id: "c2", label: "Run AI Draft Response", shortcut: "⌘ J", group: "Copilot" },
  { id: "c3", label: "Re-index Help Center Sources", shortcut: "R K", group: "Knowledge" },
  { id: "c4", label: "Escalate Ticket to Tier 2", shortcut: "E", group: "Workflows" },
];

/**
 * Keyboard-navigable Relay ⌘K command palette supporting ↑/↓/Enter/Esc.
 */
export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  items?: CommandItem[];
  onSelect?: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = items.filter((item) =>
    `${item.label} ${item.group}`.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        onSelect?.(filtered[activeIdx].id);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, activeIdx, onSelect]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Support workspace quick actions"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-xs p-4 pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--popover,var(--surface))] text-[var(--foreground,var(--ink))] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
          <MagnifyingGlass className="h-4 w-4 text-[var(--muted-foreground)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder="Search tickets, macros, or docs..."
            className="w-full bg-transparent text-xs focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close palette"
            onClick={onClose}
            className="rounded p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-[var(--muted-foreground)]">
              No matching support commands.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect?.(item.id);
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left text-xs cursor-pointer ${
                  idx === activeIdx
                    ? "bg-[var(--rl-blue-tint)] text-[var(--primary)] font-medium"
                    : "hover:bg-[var(--surface)]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {item.group === "Copilot" ? (
                    <Robot className="h-3.5 w-3.5 text-[var(--primary)]" />
                  ) : item.group === "Knowledge" ? (
                    <BookOpen className="h-3.5 w-3.5 text-[var(--primary)]" />
                  ) : (
                    <ChatCircleDots className="h-3.5 w-3.5 text-[var(--primary)]" />
                  )}
                  <span>{item.label}</span>
                </span>
                {item.shortcut && (
                  <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                    {item.shortcut}
                  </kbd>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
