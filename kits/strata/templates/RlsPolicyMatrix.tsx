"use client";

import { useState } from "react";
import { Check, Copy, LockSimple, ShieldCheck } from "@phosphor-icons/react";

export type PgRole = "authenticated" | "anon" | "service_role";
export type PgOp = "SELECT" | "INSERT" | "UPDATE" | "DELETE";

/**
 * Interactive Postgres Row Level Security (RLS) policy generator with live SQL DDL
 * preview, role/operation toggles, and clipboard feedback following Strata v2.1.0 tokens.
 */
export function RlsPolicyMatrix({ tableName = "public.projects" }: { tableName?: string }) {
  const [role, setRole] = useState<PgRole>("authenticated");
  const [op, setOp] = useState<PgOp>("SELECT");
  const [ownerOnly, setOwnerOnly] = useState(true);
  const [copied, setCopied] = useState(false);

  const policyName = `${tableName.split(".").pop() ?? "rows"}_${op.toLowerCase()}_${role}`;
  const usingClause = ownerOnly ? "(auth.uid() = owner_id)" : "true";
  const sql = `CREATE POLICY "${policyName}"
ON ${tableName}
FOR ${op}
TO ${role}
USING ${usingClause};`;

  async function copySql() {
    try {
      await navigator.clipboard?.writeText(sql);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-label="Row Level Security Policy Builder"
      className="overflow-hidden rounded-[10.67px] border border-[var(--border)] bg-[var(--card,var(--bg))] text-[var(--foreground,var(--ink))] shadow-[var(--st-inset-hairline)]"
    >
      {/* Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold">
          <ShieldCheck className="h-4 w-4 text-[var(--primary)]" weight="fill" />
          <span>RLS Policy Generator · {tableName}</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--st-emerald-wash,rgba(62,207,142,0.14))] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--primary)]">
          <LockSimple className="h-3 w-3" /> RLS ENABLED
        </span>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border-b border-[var(--border)]">
        <div className="space-y-2">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
            Target Postgres Role
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["authenticated", "anon", "service_role"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded-[6px] px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                  role === r
                    ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                    : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted-foreground)]">
            SQL Operation & Ownership Guard
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(["SELECT", "INSERT", "UPDATE", "DELETE"] as const).map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => setOp(o)}
                className={`rounded-[6px] px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                  op === o
                    ? "bg-[var(--foreground)] text-[var(--background)] font-semibold"
                    : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]"
                }`}
              >
                {o}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setOwnerOnly((v) => !v)}
              className={`ml-auto rounded-full border px-2.5 py-1 font-mono text-[10.5px] cursor-pointer ${
                ownerOnly
                  ? "border-[var(--primary)] bg-[var(--st-emerald-wash)] text-[var(--primary)] font-medium"
                  : "border-[var(--border)] text-[var(--muted-foreground)]"
              }`}
            >
              {ownerOnly ? "auth.uid() = owner_id" : "Public Read"}
            </button>
          </div>
        </div>
      </div>

      {/* Live DDL SQL Preview */}
      <div className="bg-[var(--st-db-dark,#121212)] text-[#ededed] p-4 space-y-2.5">
        <div className="flex items-center justify-between font-mono text-[10.5px] text-zinc-400">
          <span>GENERATED POSTGRES DDL</span>
          <button
            type="button"
            onClick={copySql}
            className="inline-flex items-center gap-1 rounded-[5px] border border-white/15 px-2 py-0.5 text-zinc-200 hover:bg-white/10 cursor-pointer"
          >
            {copied ? <Check className="h-3 w-3 text-[#3ecf8e]" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? "Copied" : "Copy SQL"}</span>
          </button>
        </div>
        <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#3ecf8e]">{sql}</pre>
      </div>
    </section>
  );
}
