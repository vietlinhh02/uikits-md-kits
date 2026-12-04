"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowsClockwise,
  Cpu,
  Globe,
  HardDrives,
  MagnifyingGlass,
  SlidersHorizontal,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type ClusterStatus } from "./StatusBadge";

export interface ShardNodeRecord {
  id: string;
  region: string;
  zone: string;
  role: "Primary" | "Secondary";
  replicaCount: number;
  status: ClusterStatus;
  storageUsedGb: number;
  storageMaxGb: number;
  memoryPct: number;
  opsPerSec: number;
  p95Ms: number;
  replicaLagMs: number;
  vectorIndexes: number;
  oplogHours: number;
  logs: string[];
}

export interface ClusterTopologyGridProps {
  initialShards?: ShardNodeRecord[];
  onRebalance?: (shards: ShardNodeRecord[]) => void;
  onStepDown?: (shard: ShardNodeRecord) => void;
}

const DEFAULT_SHARDS: ShardNodeRecord[] = [
  {
    id: "shard-us-01",
    region: "us-east-1",
    zone: "az-a / az-b / az-c",
    role: "Primary",
    replicaCount: 3,
    status: "healthy",
    storageUsedGb: 64.2,
    storageMaxGb: 128,
    memoryPct: 58,
    opsPerSec: 18420,
    p95Ms: 4.2,
    replicaLagMs: 11,
    vectorIndexes: 4,
    oplogHours: 48,
    logs: [
      "[17:38:04] REPL  primary term 42 heartbeat ok across 3/3 members",
      "[17:38:11] VEC   idx_catalog_hnsw_1536 recall@10 verified at 99.4%",
      "[17:38:19] WIRE  142 active TLS 1.3 connections · pool utilization 44%",
    ],
  },
  {
    id: "shard-eu-02",
    region: "eu-west-1",
    zone: "az-a / az-b / az-c",
    role: "Primary",
    replicaCount: 3,
    status: "indexing",
    storageUsedGb: 88.6,
    storageMaxGb: 128,
    memoryPct: 72,
    opsPerSec: 14190,
    p95Ms: 6.8,
    replicaLagMs: 26,
    vectorIndexes: 3,
    oplogHours: 42,
    logs: [
      "[17:37:52] INDEX building compound HNSW graph idx_support_embed_768 (84%)",
      "[17:38:09] REPL  secondary-eu-b catching up oplog window (+26 ms)",
      "[17:38:21] CACHE storage engine cache hit ratio steady at 97.9%",
    ],
  },
  {
    id: "shard-ap-03",
    region: "ap-south-1",
    zone: "az-a / az-b / az-c",
    role: "Primary",
    replicaCount: 3,
    status: "rebalancing",
    storageUsedGb: 98.4,
    storageMaxGb: 128,
    memoryPct: 79,
    opsPerSec: 9840,
    p95Ms: 11.4,
    replicaLagMs: 48,
    vectorIndexes: 2,
    oplogHours: 36,
    logs: [
      "[17:37:40] BAL   migrating chunk [orders_ledger:0x4a..0x6f] -> shard-us-01",
      "[17:38:03] REPL  writeConcern majority acks averaging 11.4 ms",
      "[17:38:18] BAL   chunk migration progress 68% · zero blocked reads",
    ],
  },
  {
    id: "shard-us-04",
    region: "us-west-2",
    zone: "az-a / az-b",
    role: "Secondary",
    replicaCount: 2,
    status: "degraded",
    storageUsedGb: 114.8,
    storageMaxGb: 128,
    memoryPct: 91,
    opsPerSec: 4120,
    p95Ms: 24.9,
    replicaLagMs: 185,
    vectorIndexes: 1,
    oplogHours: 18,
    logs: [
      "[17:37:14] WARN  storage capacity crossed 89% watermark on shard-us-04",
      "[17:37:49] WARN  secondary-us-w2 heartbeat latency elevated (185 ms)",
      "[17:38:15] HINT  trigger Rebalance Shards or expand dedicated M40 volume",
    ],
  },
];

const FILTER_OPTIONS: { id: "all" | ClusterStatus; label: string }[] = [
  { id: "all", label: "All Shards" },
  { id: "healthy", label: "Healthy" },
  { id: "indexing", label: "Indexing" },
  { id: "rebalancing", label: "Rebalancing" },
  { id: "degraded", label: "Degraded" },
];

/**
 * Leafdb distributed replica set & sharded cluster topology grid.
 * Features pill status filters, search, calibrated shard-bar-calibrate storage/memory
 * meters, leaf-pulse-glow primary indicators, live shard rebalancing, offscreen pause,
 * and a slide-open drawer-smooth-slide Node Inspector Drawer with Escape focus restore.
 */
export function ClusterTopologyGrid({
  initialShards = DEFAULT_SHARDS,
  onRebalance,
  onStepDown,
}: ClusterTopologyGridProps) {
  const [shards, setShards] = useState<ShardNodeRecord[]>(initialShards);
  const [statusFilter, setStatusFilter] = useState<"all" | ClusterStatus>("all");
  const [search, setSearch] = useState("");
  const [selectedShardId, setSelectedShardId] = useState<string | null>(null);
  const [rebalanceCycle, setRebalanceCycle] = useState(0);

  const gridRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const selectedShard = shards.find((s) => s.id === selectedShardId) ?? null;

  useEffect(() => {
    const el = gridRef.current;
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
    if (!selectedShardId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedShardId(null);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedShardId]);

  const normalizedSearch = search.trim().toLowerCase();
  const visibleShards = shards.filter((shard) => {
    if (statusFilter !== "all" && shard.status !== statusFilter) return false;
    if (!normalizedSearch) return true;
    return (
      shard.id.toLowerCase().includes(normalizedSearch) ||
      shard.region.toLowerCase().includes(normalizedSearch) ||
      shard.role.toLowerCase().includes(normalizedSearch)
    );
  });

  const handleRebalance = () => {
    const nextCycle = rebalanceCycle + 1;
    setRebalanceCycle(nextCycle);
    const updated: ShardNodeRecord[] = shards.map((shard) => {
      const storagePct = (shard.storageUsedGb / shard.storageMaxGb) * 100;
      if (storagePct > 80) {
        const reduced = Number(Math.max(72.4, shard.storageUsedGb - 14.6).toFixed(1));
        return {
          ...shard,
          storageUsedGb: reduced,
          memoryPct: Math.max(62, shard.memoryPct - 12),
          replicaLagMs: Math.max(18, shard.replicaLagMs - 90),
          status: "rebalancing",
          logs: [
            `[rebalance #${nextCycle}] migrated hot document chunks off ${shard.id} (${reduced} GB used)`,
            ...shard.logs,
          ],
        };
      }
      return {
        ...shard,
        status: shard.status === "rebalancing" ? "healthy" : shard.status,
      };
    });
    setShards(updated);
    onRebalance?.(updated);
  };

  const handleStepDown = (target: ShardNodeRecord) => {
    const updated: ShardNodeRecord[] = shards.map((shard) =>
      shard.id === target.id
        ? {
            ...shard,
            role: shard.role === "Primary" ? "Secondary" : "Primary",
            status: "healthy",
            replicaLagMs: 14,
            logs: [
              `[election] stepped down ${shard.id}; new primary elected in 1.2s with zero dropped writes`,
              ...shard.logs,
            ],
          }
        : shard
    );
    setShards(updated);
    onStepDown?.(target);
  };

  const totalOps = shards.reduce((sum, s) => sum + s.opsPerSec, 0);
  const totalReplicas = shards.reduce((sum, s) => sum + s.replicaCount, 0);

  const barTone = (pct: number) => {
    if (pct >= 88) return "var(--destructive)";
    if (pct >= 74) return "var(--warning)";
    return "var(--chart-1)";
  };

  return (
    <section
      ref={gridRef}
      aria-label="Distributed cluster shard topology"
      className="lf-card relative overflow-hidden"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--lf-gutter)] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter shards by status">
          {FILTER_OPTIONS.map((opt) => {
            const active = statusFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(opt.id)}
                className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-[var(--radius)] border border-[var(--input)] bg-[var(--popover)] px-2.5 py-1.5">
            <MagnifyingGlass className="h-3.5 w-3.5 text-[var(--muted-foreground)]" weight="regular" aria-hidden="true" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter shard ID or region..."
              aria-label="Filter shards by ID or region"
              className="w-40 bg-transparent text-[12px] text-[var(--foreground)] placeholder:text-[var(--lf-faint)] outline-none sm:w-48"
            />
          </div>

          <button
            type="button"
            onClick={handleRebalance}
            className="lf-btn-primary px-3.5 py-1.5 text-[12px]"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
            <span>Rebalance Shards</span>
          </button>
        </div>
      </div>

      {/* Shard Cards Grid */}
      {visibleShards.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
          <HardDrives className="h-8 w-8 text-[var(--muted-foreground)] opacity-60" weight="regular" aria-hidden="true" />
          <p className="mt-2.5 text-[14px] font-semibold text-[var(--foreground)]">
            No shards match current filter
          </p>
          <p className="mt-1 max-w-sm text-[12px] text-[var(--muted-foreground)]">
            Clear status chips or search terms to inspect all active replica sets across regions.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("all");
              setSearch("");
            }}
            className="lf-btn-primary mt-4 px-4 py-1.5 text-[12px]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2">
          {visibleShards.map((shard) => {
            const storagePct = Math.min(100, Math.round((shard.storageUsedGb / shard.storageMaxGb) * 100));
            return (
              <article
                key={`${shard.id}-${rebalanceCycle}`}
                className="flex flex-col justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--lf-gutter)] p-4 transition-colors hover:border-[var(--input)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block h-2 w-2 rounded-full ${
                            shard.role === "Primary" ? "lf-leaf-pulse" : ""
                          }`}
                          style={{
                            backgroundColor:
                              shard.status === "degraded" ? "var(--destructive)" : "var(--accent)",
                          }}
                          aria-hidden="true"
                        />
                        <h3 className="lf-mono truncate text-[13px] font-semibold text-[var(--foreground)]">
                          {shard.id}
                        </h3>
                        <span
                          className="lf-mono rounded-full px-2 py-0.5 text-[10px] font-semibold"
                          style={{
                            backgroundColor: "var(--highlight)",
                            color: "var(--highlight-foreground)",
                          }}
                        >
                          {shard.role}
                        </span>
                      </div>
                      <div className="lf-mono mt-1 flex items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
                        <Globe className="h-3 w-3 shrink-0" weight="regular" aria-hidden="true" />
                        <span>{shard.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{shard.replicaCount}-node RS</span>
                      </div>
                    </div>

                    <StatusBadge status={shard.status} compact />
                  </div>

                  {/* Calibrated Capacity Gauges */}
                  <div className="mt-4 space-y-2.5">
                    <div>
                      <div className="lf-mono mb-1 flex items-center justify-between text-[11px]">
                        <span className="text-[var(--muted-foreground)]">Storage volume</span>
                        <span className="tabular-nums text-[var(--foreground)]">
                          {shard.storageUsedGb} / {shard.storageMaxGb} GB ({storagePct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                        <div
                          className="lf-shard-bar h-full rounded-full"
                          style={{
                            width: `${storagePct}%`,
                            backgroundColor: barTone(storagePct),
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="lf-mono mb-1 flex items-center justify-between text-[11px]">
                        <span className="text-[var(--muted-foreground)]">Working set RAM</span>
                        <span className="tabular-nums text-[var(--foreground)]">{shard.memoryPct}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                        <div
                          className="lf-shard-bar h-full rounded-full"
                          style={{
                            width: `${shard.memoryPct}%`,
                            backgroundColor:
                              shard.memoryPct >= 88 ? "var(--destructive)" : "var(--chart-2)",
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tabular Telemetry Strip */}
                  <div className="lf-mono mt-4 grid grid-cols-3 gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[11px]">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                        Throughput
                      </div>
                      <div className="mt-0.5 font-semibold tabular-nums text-[var(--foreground)]">
                        {shard.opsPerSec.toLocaleString()} ops/s
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                        p95 Read
                      </div>
                      <div className="mt-0.5 font-semibold tabular-nums text-[var(--foreground)]">
                        {shard.p95Ms.toFixed(1)} ms
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                        HNSW Indexes
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 font-semibold tabular-nums text-[var(--foreground)]">
                        <Sparkle
                          className="h-3 w-3"
                          style={{ color: "var(--lf-violet-ink)" }}
                          weight="fill"
                          aria-hidden="true"
                        />
                        <span>{shard.vectorIndexes}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                  <span className="lf-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                    Replica lag: {shard.replicaLagMs} ms
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setSelectedShardId(shard.id);
                    }}
                    className="lf-btn-outline px-3 py-1 text-[11px]"
                  >
                    <SlidersHorizontal className="h-3 w-3" weight="regular" aria-hidden="true" />
                    <span>Inspect Node</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Footer Telemetry Summary */}
      <div className="lf-mono flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--lf-gutter)] px-4 py-2.5 text-[11px] tabular-nums text-[var(--muted-foreground)]">
        <span>
          {shards.length} shards · {totalReplicas} active replicas · rebalance cycle #{rebalanceCycle}
        </span>
        <span className="font-semibold text-[var(--foreground)]">
          Cluster aggregate: {totalOps.toLocaleString()} ops/s
        </span>
      </div>

      {/* Node Telemetry Inspector Drawer */}
      {selectedShard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Node inspector for ${selectedShard.id}`}
          className="fixed inset-0 z-50 flex justify-end"
          style={{ backgroundColor: "var(--backdrop)" }}
          onClick={() => {
            setSelectedShardId(null);
            triggerRef.current?.focus();
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="lf-drawer-slide flex h-full w-full max-w-[440px] flex-col border-l border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)]"
            style={{ boxShadow: "var(--lf-shadow-drawer)" }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[var(--accent)]" weight="regular" aria-hidden="true" />
                  <h3 className="lf-mono truncate text-[14px] font-semibold text-[var(--foreground)]">
                    {selectedShard.id}
                  </h3>
                </div>
                <p className="lf-mono mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                  {selectedShard.region} · {selectedShard.zone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedShardId(null);
                  triggerRef.current?.focus();
                }}
                aria-label="Close node inspector"
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                <X className="h-4 w-4" weight="regular" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              <div className="flex items-center justify-between">
                <StatusBadge status={selectedShard.status} />
                <span className="lf-mono text-[11px] tabular-nums text-[var(--muted-foreground)]">
                  Oplog window: {selectedShard.oplogHours}h
                </span>
              </div>

              <div className="lf-mono grid grid-cols-2 gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5 text-[12px]">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Role
                  </div>
                  <div className="mt-1 font-semibold text-[var(--foreground)]">{selectedShard.role}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Replica Lag
                  </div>
                  <div className="mt-1 font-semibold tabular-nums text-[var(--foreground)]">
                    {selectedShard.replicaLagMs} ms
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    p95 Read Latency
                  </div>
                  <div className="mt-1 font-semibold tabular-nums text-[var(--foreground)]">
                    {selectedShard.p95Ms.toFixed(1)} ms
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                    Throughput
                  </div>
                  <div className="mt-1 font-semibold tabular-nums text-[var(--foreground)]">
                    {selectedShard.opsPerSec.toLocaleString()} ops/s
                  </div>
                </div>
              </div>

              <div>
                <div className="lf-mono mb-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
                  Replica Diagnostic Transcript
                </div>
                <div
                  className="lf-mono space-y-1.5 rounded-[var(--radius)] border border-[var(--lf-code-border)] p-3.5 text-[11px] leading-[1.6]"
                  style={{
                    backgroundColor: "var(--lf-code-bg)",
                    color: "var(--lf-code-foreground)",
                  }}
                >
                  {selectedShard.logs.map((entry, idx) => (
                    <div key={idx} className="whitespace-pre-wrap">
                      {entry}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--lf-gutter)] px-5 py-3.5">
              <button
                type="button"
                onClick={() => handleStepDown(selectedShard)}
                className="lf-btn-highlight px-4 py-2 text-[12px]"
              >
                <span>Step Down Primary</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedShardId(null);
                  triggerRef.current?.focus();
                }}
                className="lf-btn-outline px-4 py-2 text-[12px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
