"use client";

import { useEffect, useState } from "react";
import { MagnifyingGlass as Search, Plus, Tray as Inbox, Stack as Layers, CheckCircle as CheckCircle2, TerminalWindow as Terminal } from "@phosphor-icons/react";

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  section: string;
  onSelect?: () => void;
}

const DEFAULT_COMMANDS: CommandItem[] = [
  { id: "new-issue", label: "Create new issue", shortcut: "C", section: "Actions" },
  { id: "go-inbox", label: "Go to Inbox", shortcut: "G I", section: "Navigation" },
  { id: "go-active", label: "Go to Active cycle", shortcut: "G A", section: "Navigation" },
  { id: "filter-me", label: "Filter by assigned to me", shortcut: "F M", section: "Filters" },
  { id: "copy-branch", label: "Copy suggested git branch", shortcut: "⇧ ⌘ .", section: "Actions" },
];

export function CommandPalette({
  open,
  onClose,
  items = DEFAULT_COMMANDS,
}: {
  open: boolean;
  onClose: () => void;
  items?: CommandItem[];
}) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].onSelect?.();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIdx, onClose]);

  if (!open) return null;

  const iconFor = (id: string) => {
    if (id.includes("new")) return Plus;
    if (id.includes("inbox")) return Inbox;
    if (id.includes("branch")) return Terminal;
    if (id.includes("filter")) return CheckCircle2;
    return Layers;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-[14vh] px-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] overflow-hidden rounded-[8px] border border-white/15 bg-[#141516] text-[#f7f8f8] shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-white/[0.08] px-3.5 py-2.5">
          <Search className="h-4 w-4 text-[#8a8f98]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search issues..."
            className="w-full bg-transparent text-[13px] text-[#f7f8f8] placeholder-[#62666d] outline-none"
          />
          <kbd className="rounded bg-[#222326] px-1.5 py-0.5 font-mono text-[10px] text-[#8a8f98]">
            ESC
          </kbd>
        </div>

        <div className="max-h-[300px] overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-[#8a8f98]">
              No matching commands.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = iconFor(item.id);
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.onSelect?.();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between rounded-[5px] px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                    isSelected ? "bg-[#5e6ad2]/20 text-white" : "text-[#c9cdd4] hover:bg-[#191a1b]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-3.5 w-3.5 text-[#8a8f98]" />
                    <span className="font-medium">{item.label}</span>
                  </span>
                  {item.shortcut && (
                    <kbd className="rounded border border-white/10 bg-[#191a1b] px-1.5 py-0.5 font-mono text-[10px] text-[#8a8f98]">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
