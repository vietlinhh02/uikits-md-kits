"use client";

import { ArrowRight } from "@phosphor-icons/react";

const PUBLICATIONS = [
  { date: "Nov 18, 2026", category: "Safety", title: "Constitutional Alignment in Long-Horizon Reasoning" },
  { date: "Oct 29, 2026", category: "Research", title: "Interpretable Circuits for Sparse Token Routing" },
  { date: "Oct 04, 2026", category: "Policy", title: "Standardizing Model Cards for Regulated Industries" },
] as const;

/**
 * Warm alabaster 50/50 editorial spotlight paired with a 1px hairline publication index.
 */
export function ResearchSplitEditorial() {
  return (
    <section className="space-y-8 text-[var(--foreground,#141413)]">
      <div className="grid grid-cols-1 gap-6 rounded-[14px] border border-[var(--border,#dedcd1)] bg-[var(--surface,#f0eee6)] p-6 lg:grid-cols-12 lg:p-8">
        <div className="flex flex-col justify-between space-y-4 lg:col-span-7">
          <div className="space-y-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground,#5e5d59)]">
              Featured Paper
            </span>
            <h3 className="cl-display text-2xl leading-snug tracking-[-0.015em] sm:text-3xl">
              Research and products that put human clarity first
            </h3>
            <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--muted-foreground,#5e5d59)]">
              Calm parchment surfaces (#f5f4ed / #faf9f5), serif display rhythm, and restrained terracotta focal points keep long-form synthesis legible.
            </p>
          </div>
          <div>
            <a
              href="#research-index"
              className="cl-arrow-cta inline-flex items-center gap-1.5 rounded-full bg-[var(--primary,#141413)] px-4 py-2 text-xs font-medium text-[var(--primary-foreground,#faf9f5)] transition-opacity hover:opacity-90"
            >
              <span>Read the paper</span>
              <ArrowRight className="cl-chevron h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[12px] border border-[var(--border,#dedcd1)] bg-[var(--card,#ffffff)] p-5 lg:col-span-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground,#5e5d59)]">
            Key Evaluation Benchmarks
          </div>
          <div className="my-4 space-y-2.5 font-mono text-xs tabular-nums">
            <div className="flex justify-between border-b border-[var(--border,#dedcd1)] pb-2">
              <span className="text-[var(--muted-foreground,#5e5d59)]">Citation Precision</span>
              <span className="font-semibold">98.4%</span>
            </div>
            <div className="flex justify-between border-b border-[var(--border,#dedcd1)] pb-2">
              <span className="text-[var(--muted-foreground,#5e5d59)]">Long-Context Recall</span>
              <span className="font-semibold text-[var(--accent,#d97757)]">99.1%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground,#5e5d59)]">Refusal Calibration</span>
              <span className="font-semibold">96.8%</span>
            </div>
          </div>
          <div className="text-[11px] text-[var(--muted-foreground,#5e5d59)]">
            Measured across 128k context windows
          </div>
        </div>
      </div>

      <div id="research-index" className="divide-y divide-[var(--border,#dedcd1)] border-y border-[var(--border,#dedcd1)]">
        {PUBLICATIONS.map((pub) => (
          <div
            key={pub.title}
            className="cl-arrow-cta grid grid-cols-1 items-center gap-2 py-4 transition-colors hover:bg-[var(--surface,#f0eee6)]/50 px-2 sm:grid-cols-[120px_100px_1fr_auto]"
          >
            <span className="font-mono text-xs text-[var(--muted-foreground,#5e5d59)] tabular-nums">
              {pub.date}
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent,#d97757)]">
              {pub.category}
            </span>
            <span className="cl-display text-base font-medium">{pub.title}</span>
            <ArrowRight className="cl-chevron hidden h-4 w-4 text-[var(--muted-foreground,#5e5d59)] sm:block" />
          </div>
        ))}
      </div>
    </section>
  );
}
