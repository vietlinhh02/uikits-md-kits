"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Cube,
  MagnifyingGlass,
  Package,
  SortAscending,
  TreeStructure,
  X,
} from "@phosphor-icons/react";
import { StatusBadge, type StatusTone } from "./StatusBadge";

export type PackageManager = "pnpm" | "npm" | "yarn" | "spark";

export interface FrameworkModuleItem {
  id: string;
  name: string;
  category: "Core" | "SSR" | "Edge" | "Testing";
  tier: "Official" | "Community" | "Beta";
  description: string;
  sizeKb: number;
  weeklyInstalls: number;
  dependencies: string[];
  configSnippet: string;
}

export interface ModuleGraphGridProps {
  modules?: FrameworkModuleItem[];
  packageManager?: PackageManager;
  className?: string;
}

const DEFAULT_MODULES: FrameworkModuleItem[] = [
  {
    id: "edge-ssr",
    name: "@spark/edge-ssr",
    category: "Edge",
    tier: "Official",
    description: "Streaming HTML renderer with zero-cold-start edge worker manifests and route chunk preloading.",
    sizeKb: 4.2,
    weeklyInstalls: 842000,
    dependencies: ["@spark/runtime", "@spark/router"],
    configSnippet: `import { edgeSsr } from "@spark/edge-ssr";\n\nexport default {\n  plugins: [edgeSsr({ streaming: true, regions: "global" })],\n};`,
  },
  {
    id: "router",
    name: "@spark/router",
    category: "Core",
    tier: "Official",
    description: "Type-safe file-system router with parallel data loaders and prefetched layout segments.",
    sizeKb: 5.8,
    weeklyInstalls: 1240000,
    dependencies: ["@spark/runtime"],
    configSnippet: `import { fileRouter } from "@spark/router";\n\nexport default {\n  plugins: [fileRouter({ dir: "src/routes", typedLinks: true })],\n};`,
  },
  {
    id: "compiler-ts",
    name: "@spark/compiler-ts",
    category: "Core",
    tier: "Official",
    description: "Parallel TypeScript and JSX transformer with isolated declarations and instant source maps.",
    sizeKb: 3.1,
    weeklyInstalls: 1580000,
    dependencies: ["@spark/graph-core"],
    configSnippet: `import { tsCompiler } from "@spark/compiler-ts";\n\nexport default {\n  plugins: [tsCompiler({ target: "es2024", sourcemaps: true })],\n};`,
  },
  {
    id: "island-hydrate",
    name: "@spark/island-hydrate",
    category: "SSR",
    tier: "Official",
    description: "Selective client hydration for interactive islands triggered on viewport intersection or idle.",
    sizeKb: 2.9,
    weeklyInstalls: 495000,
    dependencies: ["@spark/runtime", "@spark/edge-ssr"],
    configSnippet: `import { islandHydrate } from "@spark/island-hydrate";\n\nexport default {\n  plugins: [islandHydrate({ strategy: "visible" })],\n};`,
  },
  {
    id: "test-runner",
    name: "@spark/test-runner",
    category: "Testing",
    tier: "Official",
    description: "Module-graph-aware unit and browser test runner sharing your exact spark.config.ts pipeline.",
    sizeKb: 6.4,
    weeklyInstalls: 718000,
    dependencies: ["@spark/graph-core", "@spark/compiler-ts"],
    configSnippet: `import { testRunner } from "@spark/test-runner";\n\nexport default {\n  plugins: [testRunner({ coverage: "v8", watch: true })],\n};`,
  },
  {
    id: "image-pipeline",
    name: "@northstar/image-opt",
    category: "Edge",
    tier: "Beta",
    description: "Build-time AVIF and WebP responsive srcset generator with deterministic content hashes.",
    sizeKb: 3.7,
    weeklyInstalls: 164000,
    dependencies: ["@spark/graph-core"],
    configSnippet: `import { imageOpt } from "@northstar/image-opt";\n\nexport default {\n  plugins: [imageOpt({ formats: ["avif", "webp"] })],\n};`,
  },
];

const CATEGORIES = ["All", "Core", "SSR", "Edge", "Testing"] as const;

function installCommandFor(pkg: string, pm: PackageManager): string {
  if (pm === "npm") return `npm install ${pkg}`;
  if (pm === "yarn") return `yarn add ${pkg}`;
  if (pm === "spark") return `spark add ${pkg}`;
  return `pnpm add ${pkg}`;
}

function formatInstalls(count: number): string {
  if (count >= 1000000) return `${(count / 1000000).toFixed(2)}M/wk`;
  return `${Math.round(count / 1000)}k/wk`;
}

function tierTone(tier: FrameworkModuleItem["tier"]): StatusTone {
  if (tier === "Official") return "mint";
  if (tier === "Beta") return "violet";
  return "sky";
}

export function ModuleGraphGrid({
  modules = DEFAULT_MODULES,
  packageManager = "pnpm",
  className = "",
}: ModuleGraphGridProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [sortBy, setSortBy] = useState<"installs" | "size">("installs");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inspected, setInspected] = useState<FrameworkModuleItem | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const visibleModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return modules
      .filter((mod) => (category === "All" ? true : mod.category === category))
      .filter(
        (mod) =>
          !q ||
          mod.name.toLowerCase().includes(q) ||
          mod.description.toLowerCase().includes(q) ||
          mod.category.toLowerCase().includes(q)
      )
      .sort((a, b) =>
        sortBy === "installs"
          ? b.weeklyInstalls - a.weeklyInstalls
          : a.sizeKb - b.sizeKb
      );
  }, [modules, query, category, sortBy]);

  useEffect(() => {
    if (!inspected) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setInspected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [inspected]);

  const handleCopy = (mod: FrameworkModuleItem) => {
    const cmd = installCommandFor(mod.name, packageManager);
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(cmd);
    }
    setCopiedId(mod.id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === mod.id ? null : curr));
    }, 1800);
  };

  return (
    <section aria-label="Module graph directory" className={`space-y-4 ${className}`.trim()}>
      <div className="flex flex-col gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <MagnifyingGlass
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
            weight="regular"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, loaders, or adapters..."
            aria-label="Search framework modules"
            className="h-9 w-full rounded-[var(--radius-sm)] border border-[var(--input)] bg-[var(--background)] pl-9 pr-3 text-[13px] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div role="tablist" aria-label="Module categories" className="flex flex-wrap items-center gap-1">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "sp-pill-snap bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSortBy((prev) => (prev === "installs" ? "size" : "installs"))}
            className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-2.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <SortAscending className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
            <span>{sortBy === "installs" ? "Most installed" : "Smallest kB"}</span>
          </button>
        </div>
      </div>

      {visibleModules.length === 0 ? (
        <div className="sp-ruled-cell flex flex-col items-center gap-3 rounded-[var(--radius)] px-6 py-12 text-center">
          <Package
            className="h-8 w-8 text-[var(--muted-foreground)] opacity-60"
            weight="regular"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              No matching modules
            </h3>
            <p className="text-xs text-[var(--muted-foreground)]">
              Clear your search query or category filter to inspect all framework plugins.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="sp-btn-outline h-8 px-3 text-xs cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleModules.map((mod) => {
            const isCopied = copiedId === mod.id;
            return (
              <article
                key={mod.id}
                className="sp-ruled-cell flex flex-col justify-between rounded-[var(--radius)] p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--app-bg)] text-[var(--sp-violet-text)]">
                        <Cube className="h-4 w-4" weight="regular" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="sp-mono truncate text-[13px] font-semibold text-[var(--foreground)]">
                          {mod.name}
                        </h3>
                        <span className="text-[11px] text-[var(--muted-foreground)]">
                          {mod.category}
                        </span>
                      </div>
                    </div>
                    <StatusBadge tone={tierTone(mod.tier)} size="sm">
                      {mod.tier}
                    </StatusBadge>
                  </div>

                  <p className="text-[13px] leading-relaxed text-[var(--muted-foreground)]">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-4 space-y-3 border-t border-dashed border-[var(--border)] pt-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="sp-mono text-[var(--muted-foreground)]">
                      {formatInstalls(mod.weeklyInstalls)}
                    </span>
                    <span className="sp-mono text-[var(--sp-mint-text)]">
                      {mod.sizeKb.toFixed(1)} kB gzip
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(mod)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] px-2.5 text-xs text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--sp-mint-text)]" weight="bold" aria-hidden="true" />
                          <span className="sp-pill-snap text-[var(--sp-mint-text)]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[var(--muted-foreground)]" weight="regular" aria-hidden="true" />
                          <span className="sp-mono text-[11px]">{packageManager} add</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setInspected(mod)}
                      className="inline-flex h-8 items-center gap-1 text-xs font-medium text-[var(--sp-violet-text)] hover:underline cursor-pointer"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {inspected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspect ${inspected.name}`}
          className="fixed inset-0 z-40 flex items-center justify-end bg-[var(--backdrop)] backdrop-blur-xs"
          onClick={() => setInspected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[440px] flex-col border-l border-[var(--input)] bg-[var(--popover)] text-[var(--popover-foreground)] shadow-[var(--sp-shadow-overlay)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <div className="space-y-0.5">
                <div className="sp-mono text-sm font-semibold text-[var(--foreground)]">
                  {inspected.name}
                </div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  {inspected.category} module · {inspected.sizeKb.toFixed(1)} kB gzipped
                </div>
              </div>
              <button
                type="button"
                aria-label="Close module inspector"
                onClick={() => setInspected(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)] cursor-pointer"
              >
                <X className="h-4 w-4" weight="regular" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              <p className="text-sm leading-relaxed text-[var(--sp-ink-soft)]">
                {inspected.description}
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-1.5 sp-eyebrow text-[11px]">
                  <TreeStructure className="h-3.5 w-3.5" weight="regular" aria-hidden="true" />
                  <span>Module Graph Edges</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {inspected.dependencies.map((dep) => (
                    <span
                      key={dep}
                      className="sp-mono rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-xs text-[var(--foreground)]"
                    >
                      {dep}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="sp-eyebrow text-[11px]">Install Command</div>
                <div className="flex items-center justify-between gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--app-bg)] px-3 py-2.5">
                  <code className="sp-mono truncate text-xs text-[var(--sp-mint-text)]">
                    {installCommandFor(inspected.name, packageManager)}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(inspected)}
                    className="shrink-0 rounded-[var(--radius-xs)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[11px] text-[var(--foreground)] cursor-pointer"
                  >
                    {copiedId === inspected.id ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="sp-eyebrow text-[11px]">spark.config.ts</div>
                <pre className="sp-mono overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--app-bg)] p-3.5 text-xs leading-relaxed text-[var(--foreground)]">
                  <code>{inspected.configSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
