"use client";

import { useState } from "react";
import {
  ArrowsClockwise,
  CaretDown,
  CaretRight,
  Cpu,
  Plus,
  ShieldCheck,
  TerminalWindow,
  TreeStructure,
  WarningCircle,
  Wrench,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type StepStatus } from "./StatusBadge";

export type SpanKind = "llm" | "tool" | "guardrail" | "planner";

export interface TraceSpan {
  id: string;
  parentId?: string;
  depth: number;
  name: string;
  kind: SpanKind;
  status: StepStatus;
  startMs: number;
  durationMs: number;
  tokens?: string;
  payloadPreview: string;
}

export interface TraceWaterfallPanelProps {
  traceId?: string;
  graphTitle?: string;
  spans?: TraceSpan[];
  state?: "ready" | "loading" | "empty" | "error";
  errorMessage?: string;
  onRetry?: () => void;
  onSelectSpan?: (span: TraceSpan) => void;
}

const DEFAULT_SPANS: TraceSpan[] = [
  {
    id: "sp_01",
    depth: 0,
    name: "planner.route_intent",
    kind: "planner",
    status: "completed",
    startMs: 0,
    durationMs: 28,
    tokens: "412 → 84 tok",
    payloadPreview: '{"route":"account_escalation","confidence":0.97,"tools":["arbor_crm","helios_sql"]}',
  },
  {
    id: "sp_02",
    parentId: "sp_01",
    depth: 1,
    name: "tool.arbor_crm_lookup",
    kind: "tool",
    status: "completed",
    startMs: 26,
    durationMs: 36,
    payloadPreview: '{"account":"northstar-enterprise","tier":"scale","openTickets":2}',
  },
  {
    id: "sp_03",
    parentId: "sp_01",
    depth: 1,
    name: "tool.helios_sql_ledger",
    kind: "tool",
    status: "retrying",
    startMs: 30,
    durationMs: 44,
    payloadPreview: '{"attempt":2,"backoffMs":18,"rowsReturned":14,"status":"recovered"}',
  },
  {
    id: "sp_04",
    parentId: "sp_01",
    depth: 1,
    name: "llm.synthesizer_draft",
    kind: "llm",
    status: "completed",
    startMs: 74,
    durationMs: 46,
    tokens: "1,180 → 268 tok",
    payloadPreview: '{"model":"northstar-reason-4","temperature":0.1,"citations":3}',
  },
  {
    id: "sp_05",
    parentId: "sp_04",
    depth: 2,
    name: "guardrail.pii_redaction",
    kind: "guardrail",
    status: "running",
    startMs: 118,
    durationMs: 24,
    payloadPreview: '{"policy":"strict-enterprise-v2","entitiesMasked":1,"verdict":"streaming"}',
  },
];

const KIND_BAR_COLOR: Record<SpanKind, string> = {
  planner: "var(--oc-violet)",
  llm: "var(--accent)",
  tool: "var(--highlight)",
  guardrail: "var(--warning)",
};

const KIND_LABEL: Record<SpanKind, string> = {
  planner: "PLAN",
  llm: "LLM",
  tool: "TOOL",
  guardrail: "EVAL",
};

/**
 * Orchestra monospaced hierarchical trace tree and synchronized waterfall panel.
 * Supports span filtering, parent expand/collapse, animated span bar expansion
 * (.oc-span-bar), live span inspector drawer (.oc-drawer-slide), and live log append
 * (.oc-log-line) alongside Loading, Empty, and Error states.
 */
export function TraceWaterfallPanel({
  traceId = "trc_9f4a21c",
  graphTitle = "Northstar Support Triage Graph",
  spans = DEFAULT_SPANS,
  state = "ready",
  errorMessage = "Trace ingestion stream interrupted (HTTP 503).",
  onRetry,
  onSelectSpan,
}: TraceWaterfallPanelProps) {
  const [kindFilter, setKindFilter] = useState<"all" | SpanKind>("all");
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const [selectedSpanId, setSelectedSpanId] = useState<string | null>(spans[0]?.id ?? null);
  const [streamLogs, setStreamLogs] = useState<string[]>([
    "16:04:11.004  planner.route_intent       routed -> account_escalation (0.97)",
    "16:04:11.062  tool.arbor_crm_lookup      200 OK · 36 ms · 2 records",
    "16:04:11.120  guardrail.pii_redaction    evaluating output tokens [1/2]",
  ]);

  const totalDurationMs = Math.max(
    1,
    ...spans.map((s) => s.startMs + s.durationMs)
  );

  const hasChildren = (id: string) => spans.some((s) => s.parentId === id);

  const isHiddenByAncestor = (span: TraceSpan): boolean => {
    let parentId = span.parentId;
    while (parentId) {
      if (collapsedIds[parentId]) return true;
      const parent = spans.find((s) => s.id === parentId);
      parentId = parent?.parentId;
    }
    return false;
  };

  const visibleSpans = spans.filter((span) => {
    if (isHiddenByAncestor(span)) return false;
    if (kindFilter !== "all" && span.kind !== kindFilter) return false;
    return true;
  });

  const selectedSpan =
    spans.find((s) => s.id === selectedSpanId) ?? visibleSpans[0] ?? null;

  const appendLiveEvent = () => {
    const seq = streamLogs.length + 1;
    const ms = String(142 + seq * 9).padStart(3, "0");
    setStreamLogs((prev) => [
      ...prev,
      `16:04:11.${ms}  checkpoint.step_${seq}         verified schema · 0 violations`,
    ]);
  };

  if (state === "loading") {
    return (
      <section aria-label="Loading trace waterfall" className="oc-deck overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
          <div className="oc-skeleton h-4 w-44" />
          <div className="oc-skeleton h-6 w-28" />
        </div>
        <div className="divide-y divide-[var(--border)] p-4">
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} className="flex items-center justify-between gap-4 py-3">
              <div className="oc-skeleton h-3.5 w-48" />
              <div className="oc-skeleton h-3.5 flex-1 max-w-[260px]" />
              <div className="oc-skeleton h-3.5 w-14" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (state === "error") {
    return (
      <section
        role="alert"
        className="rounded-[var(--radius)] border p-5"
        style={{
          backgroundColor: "var(--oc-rose-wash)",
          borderColor: "var(--oc-rose-border)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <WarningCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              style={{ color: "var(--oc-rose-ink)" }}
              weight="fill"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-sm font-medium text-[var(--foreground)]">
                Trace stream unavailable
              </h3>
              <p className="oc-mono mt-0.5 text-xs text-[var(--muted-foreground)]">
                {errorMessage}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="oc-btn-outline px-3 py-1.5 text-xs"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span>Reconnect stream</span>
          </button>
        </div>
      </section>
    );
  }

  if (state === "empty" || spans.length === 0) {
    return (
      <section className="oc-deck flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
        <TreeStructure
          className="h-8 w-8 text-[var(--muted-foreground)] opacity-60"
          weight="regular"
          aria-hidden="true"
        />
        <div>
          <h3 className="text-sm font-medium text-[var(--foreground)]">
            No trace spans captured yet
          </h3>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">
            Trigger an agent graph run to inspect hierarchical LLM calls, tool latencies, and guardrails.
          </p>
        </div>
        <button type="button" onClick={onRetry} className="oc-btn-primary px-3 py-1.5 text-xs">
          <span>Dispatch test run</span>
        </button>
      </section>
    );
  }

  const iconForKind = (kind: SpanKind) => {
    if (kind === "llm") return Cpu;
    if (kind === "tool") return Wrench;
    if (kind === "guardrail") return ShieldCheck;
    return TreeStructure;
  };

  return (
    <section
      aria-label={`Trace waterfall ${traceId}`}
      className="oc-deck overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--oc-gutter)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="oc-mono rounded-[var(--radius-xs)] border border-[var(--oc-ice-border)] bg-[var(--oc-ice-wash)] px-2 py-0.5 text-[11px] font-medium text-[var(--oc-ice-strong)]">
            {traceId}
          </span>
          <h2 className="text-sm font-medium text-[var(--foreground)]">{graphTitle}</h2>
          <span className="oc-mono text-[11px] text-[var(--muted-foreground)]">
            {spans.length} spans · {totalDurationMs} ms total
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label="Filter spans by kind"
        >
          {(["all", "planner", "llm", "tool", "guardrail"] as const).map((kind) => {
            const active = kindFilter === kind;
            return (
              <button
                key={kind}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setKindFilter(kind)}
                className={`oc-mono rounded-[var(--radius-xs)] px-2 py-1 text-[11px] uppercase tracking-[0.06em] transition-colors ${
                  active
                    ? "bg-[var(--oc-surface-active)] text-[var(--foreground)] font-medium"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                {kind === "all" ? "All" : KIND_LABEL[kind]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="grid grid-cols-12 items-center border-b border-[var(--border)] bg-[var(--oc-gutter)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            <span className="col-span-6">Span Hierarchy</span>
            <span className="col-span-4 flex justify-between tabular-nums">
              <span>0 ms</span>
              <span>{Math.round(totalDurationMs / 2)} ms</span>
              <span>{totalDurationMs} ms</span>
            </span>
            <span className="col-span-2 text-right">Duration</span>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {visibleSpans.map((span) => {
              const Icon = iconForKind(span.kind);
              const expandable = hasChildren(span.id);
              const collapsed = Boolean(collapsedIds[span.id]);
              const isSelected = selectedSpan?.id === span.id;
              const leftPct = (span.startMs / totalDurationMs) * 100;
              const widthPct = Math.max(4, (span.durationMs / totalDurationMs) * 100);
              const barColor =
                span.status === "failed"
                  ? "var(--destructive)"
                  : span.status === "running"
                    ? "var(--highlight)"
                    : KIND_BAR_COLOR[span.kind];

              return (
                <div
                  key={span.id}
                  onClick={() => {
                    setSelectedSpanId(span.id);
                    onSelectSpan?.(span);
                  }}
                  className={`oc-row-interactive grid grid-cols-12 items-center gap-2 px-4 py-2.5 text-xs ${
                    isSelected
                      ? "bg-[var(--oc-surface-raised)]"
                      : "bg-[var(--surface)]"
                  }`}
                >
                  <div
                    className="col-span-6 flex min-w-0 items-center gap-1.5"
                    style={{ paddingLeft: `${span.depth * 14}px` }}
                  >
                    {expandable ? (
                      <button
                        type="button"
                        aria-label={collapsed ? `Expand ${span.name}` : `Collapse ${span.name}`}
                        aria-expanded={!collapsed}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCollapsedIds((prev) => ({
                            ...prev,
                            [span.id]: !prev[span.id],
                          }));
                        }}
                        className="rounded-[2px] p-0.5 text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                      >
                        {collapsed ? (
                          <CaretRight className="h-3 w-3" weight="bold" aria-hidden="true" />
                        ) : (
                          <CaretDown className="h-3 w-3" weight="bold" aria-hidden="true" />
                        )}
                      </button>
                    ) : (
                      <span className="inline-block w-4 shrink-0" aria-hidden="true" />
                    )}

                    <Icon
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: barColor }}
                      weight="regular"
                      aria-hidden="true"
                    />
                    <span className="oc-mono truncate text-[12px] text-[var(--foreground)]">
                      {span.name}
                    </span>
                  </div>

                  <div className="col-span-4 relative h-4 rounded-[2px] bg-[var(--oc-gutter)]">
                    <div
                      className="oc-span-bar absolute top-1 bottom-1 rounded-[2px]"
                      style={{
                        left: `${leftPct.toFixed(1)}%`,
                        width: `${Math.min(100 - leftPct, widthPct).toFixed(1)}%`,
                        backgroundColor: barColor,
                      }}
                    />
                  </div>

                  <div className="oc-mono col-span-2 flex items-center justify-end gap-1.5 text-[11px] tabular-nums text-[var(--muted-foreground)]">
                    <span>{span.durationMs} ms</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="oc-drawer-slide flex flex-col justify-between border-t border-[var(--border)] bg-[var(--oc-gutter)] p-4 lg:col-span-5 lg:border-t-0 lg:border-l xl:col-span-4">
          {selectedSpan ? (
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="oc-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Selected Span · {selectedSpan.id}
                  </span>
                  <h3 className="oc-mono truncate text-[13px] font-medium text-[var(--foreground)]">
                    {selectedSpan.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSpanId(null)}
                  aria-label="Clear selected span"
                  className="rounded-[var(--radius-xs)] p-1 text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
                >
                  <X className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={selectedSpan.status} compact />
                <span className="oc-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--foreground)]">
                  +{selectedSpan.startMs} ms → {selectedSpan.durationMs} ms
                </span>
                {selectedSpan.tokens && (
                  <span className="oc-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--muted-foreground)]">
                    {selectedSpan.tokens}
                  </span>
                )}
              </div>

              <div>
                <span className="oc-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Structured Payload
                </span>
                <pre className="oc-mono mt-1.5 overflow-x-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] p-2.5 text-[11px] leading-relaxed text-[var(--oc-ink-secondary)]">
                  {selectedSpan.payloadPreview}
                </pre>
              </div>
            </div>
          ) : (
            <p className="oc-mono text-xs text-[var(--muted-foreground)]">
              Select any span row to inspect its JSON payload and latency breakdown.
            </p>
          )}

          <div className="mt-4 border-t border-[var(--border)] pt-3">
            <div className="flex items-center justify-between gap-2">
              <span className="oc-mono inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                <TerminalWindow className="h-3.5 w-3.5 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                <span>Live Event Log</span>
              </span>
              <button
                type="button"
                onClick={appendLiveEvent}
                className="oc-btn-outline px-2 py-0.5 text-[10px]"
              >
                <Plus className="h-3 w-3" weight="regular" aria-hidden="true" />
                <span>Append step</span>
              </button>
            </div>
            <div className="mt-2 max-h-[120px] space-y-1 overflow-y-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--background)] p-2">
              {streamLogs.map((line, index) => (
                <div
                  key={`${index}-${line}`}
                  className="oc-log-line oc-mono truncate text-[10px] text-[var(--muted-foreground)]"
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
