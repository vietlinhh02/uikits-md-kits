"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Code,
  Copy,
  Database,
  Globe,
  Play,
  SlidersHorizontal,
  Table,
  WarningCircle,
} from "@phosphor-icons/react";
import { StatusBadge, type OpsStatus } from "./StatusBadge";

export interface QueryPreset {
  id: string;
  name: string;
  kind: "SQL" | "API";
  datasource: string;
  readOnly: boolean;
  body: string;
  latencyMs: number;
  rows: Record<string, string | number>[];
  explainPlan: string[];
}

export interface QueryBuilderPanelProps {
  presets?: QueryPreset[];
  state?: "ready" | "loading" | "empty" | "error";
  errorMessage?: string;
  slowThresholdMs?: number;
  onExecute?: (query: QueryPreset, body: string) => void;
  onResetState?: () => void;
}

const DEFAULT_PRESETS: QueryPreset[] = [
  {
    id: "get_active_deployments",
    name: "get_active_deployments",
    kind: "SQL",
    datasource: "postgres-prod-ro",
    readOnly: true,
    latencyMs: 24,
    body: `SELECT service, region, release_tag, healthy_pods, p95_ms
FROM ops.active_deployments
WHERE environment = 'production'
ORDER BY p95_ms DESC
LIMIT 6;`,
    rows: [
      { service: "kestrel-billing-api", region: "us-east-1", release_tag: "v4.18.2", healthy_pods: "12/12", p95_ms: 41 },
      { service: "vesper-ledger-sync", region: "eu-west-1", release_tag: "v2.9.4", healthy_pods: "8/8", p95_ms: 36 },
      { service: "arbor-webhook-edge", region: "us-west-2", release_tag: "v3.14.0", healthy_pods: "16/16", p95_ms: 28 },
      { service: "helios-report-worker", region: "us-east-1", release_tag: "v1.22.7", healthy_pods: "6/6", p95_ms: 22 },
      { service: "cinder-audit-ingest", region: "ap-south-1", release_tag: "v2.4.1", healthy_pods: "4/4", p95_ms: 19 },
    ],
    explainPlan: [
      "Limit  (cost=1.48..1.50 rows=5 width=68) (actual time=0.41..0.44 rows=5)",
      "  -> Sort  (cost=1.48..1.52 rows=18 width=68)",
      "       Sort Key: p95_ms DESC",
      "       -> Index Scan using idx_deploy_env on active_deployments (actual time=0.14..0.28)",
      "Planning Time: 0.31 ms · Execution Time: 23.82 ms",
    ],
  },
  {
    id: "sync_runner_quotas",
    name: "sync_runner_quotas",
    kind: "API",
    datasource: "rest-api-v2 · northstar.example.com",
    readOnly: false,
    latencyMs: 68,
    body: `GET /v2/runners/pools?region=all&status=active
Authorization: Bearer \${OPS_SCOPED_TOKEN}
X-Console-Env: production
Accept: application/json`,
    rows: [
      { pool_id: "linux-arm64-8c", region: "us-east-1", busy: 14, capacity: 16, queue_ms: 310 },
      { pool_id: "linux-x64-16c", region: "eu-west-1", busy: 9, capacity: 12, queue_ms: 180 },
      { pool_id: "gpu-eval-a10", region: "us-west-2", busy: 3, capacity: 4, queue_ms: 540 },
    ],
    explainPlan: [
      "HTTP/2 200 OK · tls1.3 · edge-cache: BYPASS",
      "Upstream: runner-coordinator.internal.example.com (48 ms)",
      "Rate-Limit-Remaining: 4912 / 5000 · Payload: 1.4 KB",
    ],
  },
  {
    id: "audit_role_grants",
    name: "audit_role_grants",
    kind: "SQL",
    datasource: "postgres-prod-ro",
    readOnly: true,
    latencyMs: 31,
    body: `SELECT principal_email, role_name, scope, granted_at
FROM iam.operator_grants
WHERE revoked_at IS NULL
ORDER BY granted_at DESC
LIMIT 4;`,
    rows: [
      { principal_email: "m.chen@example.com", role_name: "release_admin", scope: "prod:*", granted_at: "2026-12-03" },
      { principal_email: "d.okonkwo@example.com", role_name: "query_analyst", scope: "prod:ro", granted_at: "2026-12-01" },
      { principal_email: "s.patel@example.com", role_name: "pipeline_maintainer", scope: "ci:runners", granted_at: "2026-11-28" },
      { principal_email: "r.alvarez@example.com", role_name: "audit_viewer", scope: "iam:read", granted_at: "2026-11-22" },
    ],
    explainPlan: [
      "Limit  (cost=0.84..0.86 rows=4 width=92) (actual time=0.38..0.41 rows=4)",
      "  -> Index Only Scan Backward using idx_grants_active on operator_grants",
      "Planning Time: 0.22 ms · Execution Time: 30.65 ms",
    ],
  },
];

/**
 * Console interactive SQL & REST/API query workbench panel.
 * Features warm charcoal editor well, Cmd/Ctrl+Enter execution, query-run-pulse
 * progress rail, tabbed Results/JSON/Explain views, row-select-snap inspection,
 * offscreen animation pausing, and complete Loading/Empty/Error states.
 */
export function QueryBuilderPanel({
  presets = DEFAULT_PRESETS,
  state = "ready",
  errorMessage = 'ERR_SQL_SYNTAX · relation "billing_ledgers_v1" does not exist (Line 4)',
  slowThresholdMs = 150,
  onExecute,
  onResetState,
}: QueryBuilderPanelProps) {
  const [activeId, setActiveId] = useState(presets[0]?.id ?? "");
  const activePreset = presets.find((p) => p.id === activeId) ?? presets[0];

  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const p of presets) initial[p.id] = p.body;
    return initial;
  });
  const [resultTab, setResultTab] = useState<"results" | "json" | "explain">("results");
  const [selectedRowIdx, setSelectedRowIdx] = useState<number>(0);
  const [running, setRunning] = useState(false);
  const [lastRunMs, setLastRunMs] = useState<number>(activePreset?.latencyMs ?? 24);
  const [runCount, setRunCount] = useState(1);
  const [copied, setCopied] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.setAttribute("data-offscreen", entry.isIntersecting ? "false" : "true");
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  if (!activePreset) return null;

  const currentBody = drafts[activePreset.id] ?? activePreset.body;
  const lineNumbers = currentBody.split("\n").map((_, idx) => idx + 1);
  const columns = activePreset.rows[0] ? Object.keys(activePreset.rows[0]) : [];

  const handleSelectPreset = (preset: QueryPreset) => {
    setActiveId(preset.id);
    setSelectedRowIdx(0);
    setLastRunMs(preset.latencyMs);
  };

  const handleRun = () => {
    if (running) return;
    setRunning(true);
    onExecute?.(activePreset, currentBody);
    const jitter = ((runCount * 7) % 11) - 3;
    const nextMs = Math.max(8, activePreset.latencyMs + jitter);
    timerRef.current = window.setTimeout(() => {
      setRunning(false);
      setLastRunMs(nextMs);
      setRunCount((c) => c + 1);
    }, 460);
  };

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(currentBody);
    }
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  const runStatus: OpsStatus = running
    ? "running"
    : state === "error"
      ? "failed"
      : lastRunMs > slowThresholdMs
        ? "warning"
        : "passed";

  return (
    <section
      ref={panelRef}
      aria-label="SQL and API query builder"
      className="cn-pane cn-panel-settle overflow-hidden"
    >
      {/* Top Query Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--cn-gutter)] px-3 py-2">
        <div
          role="tablist"
          aria-label="Saved operational queries"
          className="flex flex-wrap items-center gap-1"
        >
          {presets.map((preset) => {
            const active = preset.id === activePreset.id;
            return (
              <button
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectPreset(preset)}
                className={`cn-mono inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2.5 py-1 text-[11px] transition-colors ${
                  active
                    ? "border-[var(--border)] bg-[var(--surface)] font-medium text-[var(--foreground)]"
                    : "border-transparent text-[var(--muted-foreground)] hover:bg-[var(--cn-surface-hover)] hover:text-[var(--foreground)]"
                }`}
              >
                {preset.kind === "SQL" ? (
                  <Database className="h-3 w-3 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                ) : (
                  <Globe className="h-3 w-3 text-[var(--cn-violet-ink)]" weight="regular" aria-hidden="true" />
                )}
                <span>{preset.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="cn-mono inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[11px] text-[var(--muted-foreground)]">
            <span>{activePreset.datasource}</span>
            {activePreset.readOnly && (
              <span className="rounded-[var(--radius-xs)] bg-[var(--cn-emerald-wash)] px-1 text-[10px] text-[var(--cn-emerald-ink)]">
                RO
              </span>
            )}
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className="cn-btn-outline px-2.5 py-1 text-[11px]"
          >
            {copied ? (
              <Check className="h-3 w-3 text-[var(--success)]" weight="bold" aria-hidden="true" />
            ) : (
              <Copy className="h-3 w-3" weight="regular" aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>

          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="cn-btn-primary px-3.5 py-1.5 text-[12px] disabled:opacity-[var(--disabled-opacity)]"
          >
            <Play className="h-3 w-3" weight="fill" aria-hidden="true" />
            <span>{running ? "Running..." : "Run Query"}</span>
            <kbd className="cn-mono ml-0.5 hidden rounded-[var(--radius-xs)] bg-[var(--cn-chrome-border)] px-1 text-[10px] sm:inline">
              ⌘↵
            </kbd>
          </button>
        </div>
      </div>

      {/* Execution Pulse Rail */}
      <div className="relative h-0.5 w-full overflow-hidden bg-[var(--cn-border-subtle)]" aria-hidden="true">
        {running && (
          <div className="cn-query-pulse h-full w-full bg-[var(--accent)]" />
        )}
      </div>

      {/* Warm Charcoal SQL / API Editor Well */}
      <div
        className="flex border-b border-[var(--cn-code-border)]"
        style={{
          backgroundColor: "var(--cn-code-bg)",
          color: "var(--cn-code-foreground)",
        }}
      >
        <div
          aria-hidden="true"
          className="cn-mono select-none border-r border-[var(--cn-code-border)] px-3 py-3 text-right text-[11px] leading-[1.6]"
          style={{ color: "var(--cn-code-muted)" }}
        >
          {lineNumbers.map((num) => (
            <div key={num}>{num}</div>
          ))}
        </div>
        <textarea
          value={currentBody}
          onChange={(e) =>
            setDrafts((prev) => ({
              ...prev,
              [activePreset.id]: e.target.value,
            }))
          }
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
              e.preventDefault();
              handleRun();
            }
          }}
          spellCheck={false}
          rows={Math.max(4, lineNumbers.length)}
          aria-label={`Query body for ${activePreset.name}`}
          className="cn-mono w-full resize-none bg-transparent px-3.5 py-3 text-[12px] leading-[1.6] outline-none"
          style={{ color: "var(--cn-code-foreground)" }}
        />
      </div>

      {/* Results Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--cn-surface-raised)] px-3 py-1.5">
        <div role="tablist" aria-label="Query output view" className="flex items-center gap-1">
          {(
            [
              { id: "results", label: "Results", Icon: Table },
              { id: "json", label: "JSON", Icon: Code },
              { id: "explain", label: "Explain Plan", Icon: SlidersHorizontal },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = resultTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setResultTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-[var(--radius)] px-2.5 py-1 text-[12px] transition-colors ${
                  active
                    ? "bg-[var(--cn-surface-active)] font-medium text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5" aria-live="polite">
          <StatusBadge
            status={runStatus}
            label={running ? "Executing" : state === "error" ? "Syntax Error" : `${lastRunMs} ms`}
            compact
          />
          <span className="cn-mono text-[11px] text-[var(--muted-foreground)]">
            {state === "ready" ? `${activePreset.rows.length} rows` : "0 rows"} · run #{runCount}
          </span>
        </div>
      </div>

      {/* State-Aware Output Viewport */}
      {state === "loading" ? (
        <div className="space-y-2.5 p-4" aria-busy="true" aria-label="Loading query results">
          <div className="cn-skeleton h-4 w-1/3" />
          <div className="cn-skeleton h-8 w-full" />
          <div className="cn-skeleton h-8 w-full" />
          <div className="cn-skeleton h-8 w-5/6" />
        </div>
      ) : state === "error" ? (
        <div
          role="alert"
          className="m-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border p-3.5"
          style={{
            backgroundColor: "var(--cn-crimson-wash)",
            borderColor: "var(--cn-crimson-border)",
          }}
        >
          <div className="flex items-start gap-2.5">
            <WarningCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--cn-crimson-ink)" }}
              weight="fill"
              aria-hidden="true"
            />
            <div>
              <div className="text-[13px] font-medium text-[var(--foreground)]">
                Query execution failed
              </div>
              <p
                className="cn-mono mt-0.5 text-[11px]"
                style={{ color: "var(--cn-crimson-ink)" }}
              >
                {errorMessage}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onResetState ?? handleRun}
            className="cn-btn-outline px-3 py-1 text-[12px]"
          >
            Retry query
          </button>
        </div>
      ) : state === "empty" ? (
        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
          <Database className="h-8 w-8 text-[var(--muted-foreground)] opacity-60" weight="regular" aria-hidden="true" />
          <p className="mt-2.5 text-[14px] font-medium text-[var(--foreground)]">
            No query rows returned
          </p>
          <p className="mt-1 max-w-sm text-[12px] text-[var(--muted-foreground)]">
            Execute a SQL or REST query to inspect tabular records, JSON payloads, and query plans.
          </p>
          <button
            type="button"
            onClick={onResetState ?? handleRun}
            className="cn-btn-primary mt-4 px-3.5 py-1.5 text-[12px]"
          >
            Load sample query
          </button>
        </div>
      ) : resultTab === "results" ? (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--cn-gutter)]">
                {columns.map((col) => {
                  const isNumeric = typeof activePreset.rows[0]?.[col] === "number";
                  return (
                    <th
                      key={col}
                      scope="col"
                      className={`cn-mono px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--muted-foreground)] ${
                        isNumeric ? "text-right" : "text-left"
                      }`}
                    >
                      {col}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {activePreset.rows.map((row, idx) => {
                const selected = idx === selectedRowIdx;
                return (
                  <tr
                    key={idx}
                    onClick={() => setSelectedRowIdx(idx)}
                    aria-selected={selected}
                    className={`cn-row-interactive cursor-pointer border-b border-[var(--cn-border-subtle)] last:border-b-0 ${
                      selected ? "bg-[var(--cn-surface-active)]" : ""
                    }`}
                  >
                    {columns.map((col, colIdx) => {
                      const val = row[col];
                      const isNumeric = typeof val === "number";
                      return (
                        <td
                          key={col}
                          className={`relative cn-mono px-3.5 py-2.5 text-[12px] ${
                            isNumeric
                              ? "text-right font-medium text-[var(--foreground)]"
                              : colIdx === 0
                                ? "font-medium text-[var(--accent)]"
                                : "text-[var(--foreground)]"
                          }`}
                        >
                          {selected && colIdx === 0 && (
                            <span
                              className="cn-row-snap absolute inset-y-1 left-0 w-0.5 bg-[var(--accent)]"
                              aria-hidden="true"
                            />
                          )}
                          {String(val)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : resultTab === "json" ? (
        <pre className="cn-mono max-h-[260px] overflow-auto bg-[var(--cn-gutter)] p-4 text-[11px] leading-[1.55] text-[var(--foreground)]">
          {JSON.stringify(activePreset.rows[selectedRowIdx] ?? activePreset.rows, null, 2)}
        </pre>
      ) : (
        <div className="cn-mono space-y-1 bg-[var(--cn-gutter)] p-4 text-[11px] leading-[1.6] text-[var(--foreground)]">
          {activePreset.explainPlan.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap">
              {line}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
