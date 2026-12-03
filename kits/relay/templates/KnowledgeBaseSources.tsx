"use client";

import { useState } from "react";
import { ArrowsClockwise, BookOpen, CheckCircle, Globe, WarningCircle } from "@phosphor-icons/react";

export interface KnowledgeSource {
  id: string;
  title: string;
  url: string;
  pages: number;
  status: "Indexed" | "Syncing" | "Needs Review";
  confidence: number;
}

const INITIAL_SOURCES: KnowledgeSource[] = [
  { id: "kb-1", title: "Help Center Articles", url: "https://docs.example.com/help", pages: 142, status: "Indexed", confidence: 96 },
  { id: "kb-2", title: "SAML & SSO Recovery Guide", url: "https://docs.example.com/security", pages: 28, status: "Indexed", confidence: 93 },
  { id: "kb-3", title: "Billing & Refunds Policy", url: "https://docs.example.com/billing", pages: 14, status: "Needs Review", confidence: 71 },
];

/**
 * Interactive AI agent grounding knowledge base manager with crawl status tags,
 * confidence threshold slider, and instant one-click source re-indexing.
 */
export function KnowledgeBaseSources({ initialSources = INITIAL_SOURCES }: { initialSources?: KnowledgeSource[] }) {
  const [sources, setSources] = useState<KnowledgeSource[]>(initialSources);
  const [minThreshold, setMinThreshold] = useState(80);
  const [syncingId, setSyncingId] = useState<string | null>(null);

  function reindexSource(id: string) {
    setSyncingId(id);
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "Indexed", confidence: Math.max(s.confidence, 92) } : s)),
    );
    setTimeout(() => setSyncingId(null), 1200);
  }

  return (
    <section
      aria-label="AI Grounding Knowledge Base Sources"
      className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--card,var(--bg))] text-[var(--foreground,var(--ink))] shadow-[var(--rl-shadow-card)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold">
          <BookOpen className="h-4 w-4 text-[var(--primary)]" weight="fill" />
          <span>AI Agent Grounding Sources · {sources.reduce((s, x) => s + x.pages, 0)} docs</span>
        </div>

        <label className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
          <span className="text-[var(--muted-foreground)]">Min Confidence {minThreshold}%</span>
          <input
            type="range"
            min={50}
            max={95}
            value={minThreshold}
            onChange={(e) => setMinThreshold(Number(e.target.value))}
            className="w-24 accent-[var(--primary)] cursor-pointer"
          />
        </label>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {sources.map((src) => {
          const passesThreshold = src.confidence >= minThreshold;
          return (
            <div key={src.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs">
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-2 font-semibold">
                  <Globe className="h-3.5 w-3.5 text-[var(--primary)] shrink-0" />
                  <span className="truncate">{src.title}</span>
                </div>
                <div className="font-mono text-[10.5px] text-[var(--muted-foreground)] truncate">
                  {src.url} · <span className="tabular-nums">{src.pages} pages</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 font-mono text-[11px] tabular-nums">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${
                    passesThreshold && src.status === "Indexed"
                      ? "bg-emerald-500/15 text-emerald-500"
                      : "bg-amber-500/15 text-amber-500"
                  }`}
                >
                  {passesThreshold ? (
                    <CheckCircle className="h-3 w-3" weight="fill" />
                  ) : (
                    <WarningCircle className="h-3 w-3" weight="fill" />
                  )}
                  {src.confidence}%
                </span>

                <button
                  type="button"
                  onClick={() => reindexSource(src.id)}
                  className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[10.5px] hover:border-[var(--primary)] cursor-pointer"
                >
                  <ArrowsClockwise className={`h-3 w-3 ${syncingId === src.id ? "animate-spin" : ""}`} />
                  <span>{syncingId === src.id ? "Synced" : "Re-index"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
