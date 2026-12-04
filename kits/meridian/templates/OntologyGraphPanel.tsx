"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowsClockwise, Minus, Plus } from "@phosphor-icons/react";

export type OntologyCluster = "ingest" | "compute" | "logistics" | "alert";

export interface OntologyNode {
  id: string;
  label: string;
  cluster: OntologyCluster;
  region: string;
  x: number;
  y: number;
  metrics: string;
}

export interface OntologyEdge {
  from: string;
  to: string;
  weight?: string;
}

export interface OntologyGraphPanelProps {
  indexCode?: string;
  title?: string;
  nodes?: OntologyNode[];
  edges?: OntologyEdge[];
  onSelectNode?: (node: OntologyNode) => void;
}

const DEFAULT_NODES: OntologyNode[] = [
  { id: "n1", label: "kestrel-edge", cluster: "ingest", region: "us-east-01", x: 96, y: 78, metrics: "840K/s · 4.1 ms" },
  { id: "n2", label: "vesper-olap", cluster: "compute", region: "us-east-01", x: 264, y: 66, metrics: "4.8M rows · 14.2 ms" },
  { id: "n3", label: "arbor-relay", cluster: "alert", region: "eu-central-02", x: 264, y: 186, metrics: "SEV-1 · lag 412 ms" },
  { id: "n4", label: "northstar-hub", cluster: "logistics", region: "ap-south-01", x: 452, y: 78, metrics: "99.994% SLA" },
  { id: "n5", label: "helios-fleet", cluster: "logistics", region: "eu-central-02", x: 548, y: 176, metrics: "142 routes live" },
];

const DEFAULT_EDGES: OntologyEdge[] = [
  { from: "n1", to: "n2", weight: "1.1 GB/s" },
  { from: "n1", to: "n3", weight: "420 MB/s" },
  { from: "n2", to: "n4", weight: "680 MB/s" },
  { from: "n3", to: "n4", weight: "failover" },
  { from: "n3", to: "n5", weight: "degraded" },
  { from: "n4", to: "n5", weight: "310 MB/s" },
];

const CLUSTER_COLORS: Record<OntologyCluster, string> = {
  ingest: "var(--chart-2)",
  compute: "var(--chart-1)",
  logistics: "var(--chart-3)",
  alert: "var(--chart-5)",
};

/**
 * Interactive Meridian supply-chain & telemetry ontology panel with 2px sharp
 * nodes, zoom controls, Arrow-key focus cycling, offscreen animation pause,
 * and an accessible sr-only summary table.
 */
export function OntologyGraphPanel({
  indexCode = "/0.2",
  title = "Supply-Chain & Service Ontology",
  nodes = DEFAULT_NODES,
  edges = DEFAULT_EDGES,
  onSelectNode,
}: OntologyGraphPanelProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(nodes[0]?.id ?? null);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (nodes.length === 0) {
    return (
      <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-8 text-center font-mono text-xs text-[var(--muted-foreground)]">
        No ontology nodes indexed for this cluster. Bind an ingestion stream to map dependencies.
      </div>
    );
  }

  const nodeMap = new Map(nodes.map((node) => [node.id, node]));
  const activeNode = selectedId ? nodeMap.get(selectedId) ?? nodes[0] : nodes[0];
  const connectedCount = activeNode
    ? edges.filter((e) => e.from === activeNode.id || e.to === activeNode.id).length
    : 0;

  const selectNode = (node: OntologyNode) => {
    setSelectedId(node.id);
    onSelectNode?.(node);
  };

  return (
    <section
      ref={stageRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label={title}
      className="mr-corner-ticks rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4"
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mr-eyebrow">
            {indexCode} {title}
          </div>
          {activeNode && (
            <p className="mt-1 font-mono text-xs text-[var(--foreground)] tabular-nums">
              <strong className="text-[var(--primary)]">{activeNode.label}</strong>
              <span className="text-[var(--muted-foreground)]">
                {" "}
                · {activeNode.region} · {activeNode.metrics} · {connectedCount} links
              </span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Zoom out topology"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)] hover:border-[var(--mr-border-strong)]"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Reset topology zoom"
            onClick={() => setZoom(1)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)] hover:border-[var(--mr-border-strong)]"
          >
            <ArrowsClockwise className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Zoom in topology"
            onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--foreground)] hover:border-[var(--mr-border-strong)]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mr-scan-stage mr-telemetry-grid overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--app-bg)]">
        <svg
          viewBox="0 0 640 250"
          role="img"
          aria-label={`${title} showing ${nodes.length} nodes and ${edges.length} telemetry links`}
          className="h-60 w-full"
        >
          <g transform={`translate(${320 * (1 - zoom)}, ${125 * (1 - zoom)}) scale(${zoom})`}>
            {edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;
              const isLinked = activeNode?.id === from.id || activeNode?.id === to.id;
              return (
                <line
                  key={`${edge.from}-${edge.to}-${idx}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isLinked ? "var(--highlight)" : "var(--border)"}
                  strokeWidth={isLinked ? 2 : 1.25}
                  strokeDasharray={isLinked ? undefined : "4 3"}
                />
              );
            })}

            {nodes.map((node, index) => {
              const isSelected = activeNode?.id === node.id;
              const tone = CLUSTER_COLORS[node.cluster];
              return (
                <g
                  key={node.id}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={`${node.label}, ${node.cluster} in ${node.region}, ${node.metrics}`}
                  onClick={() => selectNode(node)}
                  onFocus={() => selectNode(node)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectNode(node);
                    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                      e.preventDefault();
                      const next = nodes[(index + 1) % nodes.length];
                      if (next) selectNode(next);
                    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                      e.preventDefault();
                      const prev = nodes[(index - 1 + nodes.length) % nodes.length];
                      if (prev) selectNode(prev);
                    }
                  }}
                  className="focus:outline-none"
                >
                  {isSelected && (
                    <rect
                      x={node.x - 19}
                      y={node.y - 19}
                      width="38"
                      height="38"
                      rx="2"
                      fill="none"
                      stroke="var(--focus-ring)"
                      strokeWidth="1.25"
                      strokeDasharray="3 2"
                    />
                  )}
                  {(isSelected || node.cluster === "alert") && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={10}
                      fill="none"
                      stroke={tone}
                      strokeWidth="1.25"
                      className="mr-node-pulse"
                    />
                  )}
                  <rect
                    x={node.x - 14}
                    y={node.y - 14}
                    width="28"
                    height="28"
                    rx="2"
                    fill="var(--surface)"
                    stroke={tone}
                    strokeWidth={isSelected ? 2.25 : 1.5}
                  />
                  <rect
                    x={node.x - 3}
                    y={node.y - 3}
                    width="6"
                    height="6"
                    rx="0.5"
                    fill={tone}
                  />
                  <rect
                    x={node.x - 52}
                    y={node.y + 16}
                    width="104"
                    height="18"
                    rx="3"
                    fill="var(--surface)"
                    stroke={isSelected ? "var(--focus-ring)" : "var(--border)"}
                    strokeWidth="1"
                  />
                  <text
                    x={node.x}
                    y={node.y + 28.5}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--foreground)"
                    className="font-mono"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
        <div className="flex flex-wrap items-center gap-4">
          {(["ingest", "compute", "logistics", "alert"] as const).map((cluster) => (
            <span key={cluster} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-[var(--radius)]"
                style={{ backgroundColor: CLUSTER_COLORS[cluster] }}
              />
              <span>{cluster}</span>
            </span>
          ))}
        </div>
        <span className="tabular-nums">Zoom {(zoom * 100).toFixed(0)}%</span>
      </div>

      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th>Node</th>
            <th>Cluster</th>
            <th>Region</th>
            <th>Metrics</th>
          </tr>
        </thead>
        <tbody>
          {nodes.map((node) => (
            <tr key={node.id}>
              <td>{node.label}</td>
              <td>{node.cluster}</td>
              <td>{node.region}</td>
              <td>{node.metrics}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
