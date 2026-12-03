"use client";

import { useEffect, useState } from "react";
import { CheckSquare, Code, Info, ListBullets, Sparkle, Square } from "@phosphor-icons/react";

type BlockKind = "callout" | "todo" | "code";

interface DocBlock {
  id: string;
  kind: BlockKind;
  text: string;
  checked?: boolean;
}

const INITIAL_BLOCKS: DocBlock[] = [
  { id: "b1", kind: "callout", text: "Shared team context synced across 142 workspace pages and AI agents." },
  { id: "b2", kind: "todo", text: "Finalize block CRDT sync for offline tabs", checked: true },
  { id: "b3", kind: "todo", text: "Publish database rollup formula specs", checked: false },
];

/**
 * Interactive Folio slash-command block editor with pastel callouts,
 * checklists, Esc dismissal, and zero-CLS block insertion.
 */
export function BlockSlashEditor({ title = "Q1 Product Spec & Agent Notes" }: { title?: string }) {
  const [blocks, setBlocks] = useState<DocBlock[]>(INITIAL_BLOCKS);
  const [slashOpen, setSlashOpen] = useState(false);

  useEffect(() => {
    if (!slashOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setSlashOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [slashOpen]);

  const toggleTodo = (id: string) => {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, checked: !b.checked } : b)));
  };

  const insertBlock = (kind: BlockKind) => {
    const id = `b_${Date.now()}`;
    const sample =
      kind === "callout"
        ? "Note: Keep page width <= 68ch for calm reading density."
        : kind === "code"
        ? "const doc = await folio.blocks.sync({ pageId: 'pg_01' });"
        : "Review accessibility contrast on pastel tags";
    setBlocks((prev) => [...prev, { id, kind, text: sample, checked: false }]);
    setSlashOpen(false);
  };

  return (
    <div className="rounded-[12px] border border-[var(--border)] bg-[var(--card,var(--surface))] p-5 sm:p-6 shadow-[var(--fl-shadow-card)] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10.5px] text-[var(--muted-foreground,var(--muted))]">
            <span className="rounded bg-[var(--fl-tint-blue,#f2f9ff)] px-1.5 py-0.5 text-[var(--accent)]">
              Engineering
            </span>
            <span>Edited 2m ago</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[var(--foreground,var(--ink))]">
            {title}
          </h3>
        </div>

        <button
          type="button"
          aria-expanded={slashOpen}
          aria-haspopup="listbox"
          onClick={() => setSlashOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--background,var(--bg))] px-2.5 py-1 font-mono text-[11px] text-[var(--foreground,var(--ink))] hover:bg-[var(--surface)] cursor-pointer"
        >
          <Sparkle className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>/ Insert Block</span>
        </button>
      </div>

      {slashOpen && (
        <ul
          role="listbox"
          aria-label="Insert block"
          className="grid grid-cols-3 gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-2 text-xs"
        >
          <li role="none">
            <button
              type="button"
              role="option"
              aria-selected={false}
              onClick={() => insertBlock("callout")}
              className="flex w-full items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 text-[var(--foreground,var(--ink))] hover:bg-[var(--background,var(--bg))] cursor-pointer"
            >
              <Info className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>/callout</span>
            </button>
          </li>
          <li role="none">
            <button
              type="button"
              role="option"
              aria-selected={false}
              onClick={() => insertBlock("todo")}
              className="flex w-full items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 text-[var(--foreground,var(--ink))] hover:bg-[var(--background,var(--bg))] cursor-pointer"
            >
              <ListBullets className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>/todo</span>
            </button>
          </li>
          <li role="none">
            <button
              type="button"
              role="option"
              aria-selected={false}
              onClick={() => insertBlock("code")}
              className="flex w-full items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 text-[var(--foreground,var(--ink))] hover:bg-[var(--background,var(--bg))] cursor-pointer"
            >
              <Code className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>/code</span>
            </button>
          </li>
        </ul>
      )}

      <div className="space-y-2.5">
        {blocks.map((block) => {
          if (block.kind === "callout") {
            return (
              <div
                key={block.id}
                className="flex items-start gap-2.5 rounded-[8px] border border-[var(--border)] bg-[var(--fl-tint-amber,#fff5ed)] px-3.5 py-2.5 text-xs text-[var(--foreground,var(--ink))]"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{block.text}</span>
              </div>
            );
          }
          if (block.kind === "code") {
            return (
              <pre
                key={block.id}
                className="overflow-x-auto rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-3 font-mono text-[11px] text-[var(--foreground,var(--ink))]"
              >
                <code>{block.text}</code>
              </pre>
            );
          }
          return (
            <button
              key={block.id}
              type="button"
              onClick={() => toggleTodo(block.id)}
              className="flex w-full items-center gap-2.5 rounded-[6px] px-2 py-1.5 text-left text-xs transition-colors hover:bg-[var(--surface)] cursor-pointer"
            >
              {block.checked ? (
                <CheckSquare className="h-4 w-4 shrink-0 text-[var(--accent)]" weight="fill" />
              ) : (
                <Square className="h-4 w-4 shrink-0 text-[var(--muted-foreground,var(--muted))]" />
              )}
              <span
                className={
                  block.checked
                    ? "line-through text-[var(--muted-foreground,var(--muted))]"
                    : "text-[var(--foreground,var(--ink))]"
                }
              >
                {block.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
