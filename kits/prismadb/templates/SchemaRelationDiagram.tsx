"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Key,
  LinkSimple,
  Table,
  TreeStructure,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export interface SchemaField {
  name: string;
  type: string;
  badge?: "@id" | "@unique" | "FK" | "index";
  relationTo?: string;
}

export interface SchemaModel {
  id: string;
  name: string;
  rowCount: string;
  cardinality: "1:N" | "1:1" | "Indexed";
  fields: SchemaField[];
}

export interface SchemaRelationEdge {
  id: string;
  from: string;
  to: string;
  cardinality: "1:N" | "1:1";
  tone: "teal" | "indigo";
  pathD: string;
}

export interface SchemaRelationDiagramProps {
  models?: SchemaModel[];
  onSelectModel?: (modelId: string) => void;
}

const DEFAULT_MODELS: SchemaModel[] = [
  {
    id: "organization",
    name: "Organization",
    rowCount: "14,280 rows",
    cardinality: "1:N",
    fields: [
      { name: "id", type: "String", badge: "@id" },
      { name: "slug", type: "String", badge: "@unique" },
      { name: "planTier", type: "PlanTier", badge: "index" },
      { name: "workspaces", type: "Workspace[]", relationTo: "workspace" },
    ],
  },
  {
    id: "workspace",
    name: "Workspace",
    rowCount: "48,910 rows",
    cardinality: "1:N",
    fields: [
      { name: "id", type: "String", badge: "@id" },
      { name: "orgId", type: "String", badge: "FK", relationTo: "organization" },
      { name: "region", type: "RegionCode", badge: "index" },
      { name: "invoices", type: "Invoice[]", relationTo: "invoice" },
    ],
  },
  {
    id: "invoice",
    name: "Invoice",
    rowCount: "612,400 rows",
    cardinality: "Indexed",
    fields: [
      { name: "id", type: "String", badge: "@id" },
      { name: "workspaceId", type: "String", badge: "FK", relationTo: "workspace" },
      { name: "amountCents", type: "Int", badge: "index" },
      { name: "auditEvent", type: "AuditEvent?", relationTo: "audit-event" },
    ],
  },
  {
    id: "audit-event",
    name: "AuditEvent",
    rowCount: "1.84M rows",
    cardinality: "1:1",
    fields: [
      { name: "id", type: "String", badge: "@id" },
      { name: "invoiceId", type: "String", badge: "@unique", relationTo: "invoice" },
      { name: "actorEmail", type: "String", badge: "index" },
      { name: "recordedAt", type: "DateTime" },
    ],
  },
];

const DEFAULT_EDGES: SchemaRelationEdge[] = [
  {
    id: "org-ws",
    from: "organization",
    to: "workspace",
    cardinality: "1:N",
    tone: "teal",
    pathD: "M 22 44 C 110 44, 150 44, 238 44",
  },
  {
    id: "ws-inv",
    from: "workspace",
    to: "invoice",
    cardinality: "1:N",
    tone: "indigo",
    pathD: "M 262 44 C 350 44, 390 44, 478 44",
  },
  {
    id: "inv-audit",
    from: "invoice",
    to: "audit-event",
    cardinality: "1:1",
    tone: "teal",
    pathD: "M 502 44 C 590 44, 630 44, 718 44",
  },
];

/**
 * Interactive Prismadb schema entity-relation canvas rendered over drafting grain.
 * Highlights connected teal/indigo foreign-key curves when selecting models and exports
 * copyable schema.pmdb model definitions.
 */
export function SchemaRelationDiagram({
  models = DEFAULT_MODELS,
  onSelectModel,
}: SchemaRelationDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(models[0]?.id ?? "organization");
  const [filterKind, setFilterKind] = useState<"All" | "1:N" | "1:1" | "Indexed">("All");
  const [copied, setCopied] = useState(false);

  const visibleModels =
    filterKind === "All"
      ? models
      : models.filter((m) => m.cardinality === filterKind);

  const activeModel =
    models.find((m) => m.id === selectedId) ?? models[0];

  const relatedIds = new Set<string>([selectedId]);
  for (const edge of DEFAULT_EDGES) {
    if (edge.from === selectedId) relatedIds.add(edge.to);
    if (edge.to === selectedId) relatedIds.add(edge.from);
  }

  const schemaSnippet = activeModel
    ? [
        `model ${activeModel.name} {`,
        ...activeModel.fields.map(
          (f) =>
            `  ${f.name.padEnd(14)} ${f.type}${
              f.badge === "@id"
                ? " @id @default(cuid())"
                : f.badge === "@unique"
                  ? " @unique"
                  : ""
            }`,
        ),
        `}`,
      ].join("\n")
    : "";

  const handleCopy = async () => {
    if (!schemaSnippet) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(schemaSnippet);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Schema entity relation diagram"
      className="pm-card overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--pm-teal-border)] bg-[var(--pm-teal-wash)] text-[var(--primary)]">
            <TreeStructure className="h-4 w-4" weight="bold" aria-hidden="true" />
          </span>
          <div>
            <h2 className="pm-display text-[16px] text-[var(--foreground)]">
              Schema Relation Graph
            </h2>
            <p className="pm-mono text-[11px] text-[var(--muted-foreground)]">
              schema.pmdb · {models.length} models · 3 typed foreign keys
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Filter models by relation type"
            className="inline-flex rounded-full border border-[var(--border)] bg-[var(--pm-surface-subtle)] p-0.5"
          >
            {(["All", "1:N", "1:1", "Indexed"] as const).map((kind) => {
              const active = filterKind === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilterKind(kind)}
                  className={`pm-mono rounded-full px-2.5 py-1 text-[11px] transition-colors ${
                    active
                      ? "bg-[var(--surface)] font-semibold text-[var(--foreground)] shadow-xs"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {kind}
                </button>
              );
            })}
          </div>

          <StatusBadge status="synced" label="Types Generated" compact />
        </div>
      </div>

      {/* Animated SVG Relation Edge Bridge */}
      <div className="pm-drafting-grain border-b border-[var(--border)] px-4 py-5">
        <div className="mb-4 hidden md:block">
          <svg
            viewBox="0 0 740 88"
            role="img"
            aria-label="Indigo and teal foreign-key relation curves linking Organization, Workspace, Invoice, and AuditEvent"
            className="h-16 w-full"
          >
            {DEFAULT_EDGES.map((edge) => {
              const highlighted =
                edge.from === selectedId || edge.to === selectedId;
              const stroke =
                edge.tone === "teal" ? "var(--primary)" : "var(--highlight)";
              return (
                <g key={edge.id}>
                  <path
                    d={edge.pathD}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={highlighted ? 2.5 : 1.5}
                    strokeOpacity={highlighted ? 1 : 0.32}
                    strokeLinecap="round"
                    className="pm-edge-trace"
                  />
                </g>
              );
            })}

            {[
              { x: 22, label: "Organization", id: "organization", color: "var(--primary)" },
              { x: 250, label: "Workspace", id: "workspace", color: "var(--highlight)" },
              { x: 490, label: "Invoice", id: "invoice", color: "var(--primary)" },
              { x: 718, label: "AuditEvent", id: "audit-event", color: "var(--highlight)" },
            ].map((node) => {
              const active = node.id === selectedId;
              return (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={44}
                    r={active ? 8 : 6}
                    fill={active ? node.color : "var(--surface)"}
                    stroke={node.color}
                    strokeWidth="2.25"
                  />
                  <text
                    x={node.x}
                    y={74}
                    textAnchor={node.x < 60 ? "start" : node.x > 680 ? "end" : "middle"}
                    fill="var(--muted-foreground)"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {visibleModels.map((model) => {
            const isSelected = model.id === selectedId;
            const isRelated = relatedIds.has(model.id);
            return (
              <button
                key={model.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedId(model.id);
                  onSelectModel?.(model.id);
                }}
                className={`pm-card pm-card-interactive flex flex-col text-left p-3.5 ${
                  isSelected
                    ? "border-[var(--primary)] ring-2 ring-[var(--pm-teal-wash)]"
                    : isRelated
                      ? "border-[var(--pm-indigo-border)]"
                      : "opacity-85"
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Table
                      className={`h-4 w-4 shrink-0 ${
                        isSelected
                          ? "text-[var(--primary)]"
                          : "text-[var(--highlight)]"
                      }`}
                      weight={isSelected ? "fill" : "regular"}
                      aria-hidden="true"
                    />
                    <span className="pm-display text-[14px] text-[var(--foreground)]">
                      {model.name}
                    </span>
                  </span>
                  <span className="pm-mono rounded-full border border-[var(--border)] bg-[var(--pm-surface-subtle)] px-2 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                    {model.cardinality}
                  </span>
                </div>

                <ul className="mt-2.5 flex-1 space-y-1.5">
                  {model.fields.map((field) => (
                    <li
                      key={field.name}
                      className="flex items-center justify-between gap-2 text-[12px]"
                    >
                      <span className="pm-mono flex items-center gap-1.5 truncate text-[var(--foreground)]">
                        {field.badge === "@id" ? (
                          <Key
                            className="h-3 w-3 shrink-0 text-[var(--primary)]"
                            weight="fill"
                            aria-hidden="true"
                          />
                        ) : field.relationTo ? (
                          <LinkSimple
                            className="h-3 w-3 shrink-0 text-[var(--highlight)]"
                            weight="bold"
                            aria-hidden="true"
                          />
                        ) : (
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pm-border-strong)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="truncate">{field.name}</span>
                      </span>
                      <span className="pm-mono shrink-0 text-[11px] text-[var(--muted-foreground)]">
                        {field.type}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2 pm-mono text-[10.5px] text-[var(--muted-foreground)]">
                  <span>{model.rowCount}</span>
                  <span className={isSelected ? "text-[var(--primary)] font-semibold" : ""}>
                    {isSelected ? "Selected" : "Inspect"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Model Schema Declaration Footer */}
      {activeModel && (
        <div className="flex flex-col gap-3 bg-[var(--surface)] px-4 py-3.5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="pm-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--primary)]">
                Active Model Declaration
              </span>
              <span className="pm-mono text-[11px] text-[var(--muted-foreground)]">
                {activeModel.name} · {activeModel.fields.length} columns
              </span>
            </div>
            <pre className="pm-code-well pm-mono mt-2 overflow-x-auto px-3.5 py-2.5 text-[11.5px] leading-[1.55]">
              <code>{schemaSnippet}</code>
            </pre>
          </div>

          <div className="flex shrink-0 items-center gap-2 md:self-end">
            <span className="sr-only" aria-live="polite">
              {copied ? `${activeModel.name} declaration copied` : ""}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="pm-btn-outline px-3.5 py-2 text-[12px]"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[var(--success)]"
                    weight="bold"
                    aria-hidden="true"
                  />
                  <span>Copied model</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                  <span>Copy schema.pmdb</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
