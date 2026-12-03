"use client";

import { useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";

const CATEGORIES = ["Featured", "SaaS", "AI", "Fintech", "Enterprise"] as const;

const STORIES = [
  {
    id: "northstar",
    brand: "Northstar",
    category: "Fintech",
    title: "The triage workflow behind 75% of Northstar merged PRs",
    action: "Watch video",
    stageClass: "from-zinc-700 via-zinc-800 to-zinc-950 text-white",
  },
  {
    id: "meridian",
    brand: "Meridian",
    category: "AI",
    title: "Why Meridian scaled engineering planning to 3,000 seats",
    action: "Read story",
    stageClass: "from-[#c7d2fe] via-[#a5b4fc] to-[#e0e7ff] text-[#08090a]",
  },
  {
    id: "vertex",
    brand: "Vertex",
    category: "Enterprise",
    title: "Vertex's shift to agent-assisted cycle planning",
    action: "Watch video",
    stageClass: "from-[#141516] via-[#0f1011] to-[#08090a] text-white",
  },
  {
    id: "canopy",
    brand: "Canopy",
    category: "SaaS",
    title: "How Canopy cut weekly triage overhead by 60%",
    action: "Read story",
    stageClass: "from-[#5e6ad2] via-[#4c56b8] to-[#3b439e] text-white",
  },
] as const;

/**
 * Filterable editorial customer grid with 16:9 monochrome/accent stages
 * and .ln-arrow-cta chevron slide.
 */
export function CustomerEditorialGrid() {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>("Featured");

  const visible =
    selected === "Featured" ? STORIES : STORIES.filter((s) => s.category === selected);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4 text-xs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`transition-colors cursor-pointer ${
              selected === cat
                ? "font-medium text-[var(--foreground,#f7f8f8)]"
                : "text-[var(--muted-foreground,#8a8f98)] hover:text-[var(--foreground,#f7f8f8)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((story) => (
          <article key={story.id} className="group space-y-3">
            <div
              className={`flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[8px] border border-[var(--border,rgba(255,255,255,0.08))] bg-gradient-to-br transition-transform duration-300 group-hover:scale-[1.015] ${story.stageClass}`}
              style={{ transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)" }}
            >
              <span className="text-xl font-medium tracking-[-0.02em]">{story.brand}</span>
            </div>
            <h4 className="text-sm font-medium leading-snug text-[var(--foreground,#f7f8f8)]">
              {story.title}
            </h4>
            <span className="ln-arrow-cta inline-flex items-center gap-1 text-xs text-[var(--muted-foreground,#8a8f98)] group-hover:text-[var(--foreground,#f7f8f8)]">
              <span>{story.action}</span>
              <ArrowRight className="ln-chevron h-3 w-3" />
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}
