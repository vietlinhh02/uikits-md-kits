"use client";

import { useState } from "react";
import { Database, LockSimple, Play } from "@phosphor-icons/react";

const SAMPLE_ROWS = [
  { id: "usr_01", email: "aria@example.com", plan: "Pro", rls: "verified" },
  { id: "usr_02", email: "leo@example.com", plan: "Team", rls: "verified" },
  { id: "usr_03", email: "mira@example.com", plan: "Free", rls: "verified" },
] as const;

/**
 * Postgres-first SQL & RLS Schema Explorer with #3ecf8e emerald badges
 * and inset hairline elevation.
 */
export function SqlSchemaExplorer() {
  const [query, setQuery] = useState(
    "SELECT id, email, plan, rls FROM public.users WHERE active = true LIMIT 3;"
  );
  const [ranAt, setRanAt] = useState("11.4 ms");

  return (
    <div className="overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs">
          <Database className="h-4 w-4 text-[#3ecf8e]" />
          <span className="font-semibold">public.users</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#3ecf8e]/15 px-2 py-0.5 text-[10px] font-medium text-[#168053] dark:text-[#3ecf8e]">
            <LockSimple className="h-2.5 w-2.5" />
            RLS Enabled
          </span>
        </div>

        <button
          type="button"
          onClick={() => setRanAt(`${(8 + Math.random() * 6).toFixed(1)} ms`)}
          className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#3ecf8e] px-3 py-1 font-mono text-[11px] font-semibold text-[#121212] hover:opacity-90 cursor-pointer"
        >
          <Play className="h-3 w-3" weight="fill" />
          <span>Run SQL</span>
        </button>
      </div>

      <div className="border-b border-[var(--border)] bg-[var(--bg)] p-3">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={2}
          aria-label="SQL query editor"
          className="w-full resize-none bg-transparent font-mono text-xs text-[var(--ink)] outline-none"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead className="border-b border-[var(--border)] bg-[var(--surface)] text-[10.5px] uppercase text-[var(--muted-foreground,#525252)]">
            <tr>
              <th className="px-4 py-2">id</th>
              <th className="px-4 py-2">email</th>
              <th className="px-4 py-2">plan</th>
              <th className="px-4 py-2 text-right">policy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] bg-[var(--background,var(--bg))]">
            {SAMPLE_ROWS.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-2 tabular-nums text-[var(--muted-foreground,#525252)]">{r.id}</td>
                <td className="px-4 py-2">{r.email}</td>
                <td className="px-4 py-2">{r.plan}</td>
                <td className="px-4 py-2 text-right text-[#168053] dark:text-[#3ecf8e]">{r.rls}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 font-mono text-[10.5px] text-[var(--muted-foreground,#525252)] tabular-nums">
        <span>3 rows returned</span>
        <span>Execution: {ranAt}</span>
      </div>
    </div>
  );
}
