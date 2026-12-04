"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cpu,
  GlobeHemisphereWest,
  Lightning,
  Play,
  Pulse,
  TerminalWindow,
} from "@phosphor-icons/react";
import { Sparkline } from "./Sparkline";

export interface EdgeRouteSpec {
  id: string;
  path: string;
  runtime: string;
  memoryMb: number;
  baseWarmMs: number;
  baseColdMs: number;
  cacheHitPct: number;
  throughputSeries: number[];
}

interface RegionSpec {
  code: string;
  city: string;
  latencyDeltaMs: number;
}

interface InvocationLog {
  id: string;
  timestamp: string;
  region: string;
  path: string;
  cacheState: "HIT" | "REVALIDATED";
  durationMs: number;
  statusCode: number;
}

const DEFAULT_ROUTES: EdgeRouteSpec[] = [
  {
    id: "geo-route",
    path: "/api/geo-route",
    runtime: "Edge Isolate v2",
    memoryMb: 18,
    baseWarmMs: 9,
    baseColdMs: 19,
    cacheHitPct: 98.4,
    throughputSeries: [420, 490, 535, 510, 620, 685, 740, 710, 815, 890, 940],
  },
  {
    id: "auth-gate",
    path: "/edge/auth-gate",
    runtime: "Edge Isolate v2",
    memoryMb: 24,
    baseWarmMs: 11,
    baseColdMs: 24,
    cacheHitPct: 94.2,
    throughputSeries: [280, 310, 295, 360, 410, 395, 445, 470, 520, 505, 560],
  },
  {
    id: "ab-variant",
    path: "/edge/ab-variant",
    runtime: "Edge Isolate v2",
    memoryMb: 14,
    baseWarmMs: 7,
    baseColdMs: 15,
    cacheHitPct: 99.1,
    throughputSeries: [610, 640, 700, 690, 750, 795, 830, 860, 910, 955, 1020],
  },
  {
    id: "og-render",
    path: "/edge/og-render",
    runtime: "Edge Isolate v2",
    memoryMb: 48,
    baseWarmMs: 22,
    baseColdMs: 41,
    cacheHitPct: 96.8,
    throughputSeries: [110, 130, 125, 165, 190, 180, 210, 205, 240, 255, 275],
  },
];

const REGIONS: RegionSpec[] = [
  { code: "iad1", city: "Ashburn", latencyDeltaMs: 0 },
  { code: "fra1", city: "Frankfurt", latencyDeltaMs: 2 },
  { code: "sin1", city: "Singapore", latencyDeltaMs: 4 },
  { code: "hnd1", city: "Tokyo", latencyDeltaMs: 3 },
  { code: "sfo1", city: "San Jose", latencyDeltaMs: 1 },
];

export interface EdgeFunctionInspectorProps {
  routes?: EdgeRouteSpec[];
  defaultRegion?: string;
  onRegionChange?: (regionCode: string) => void;
}

/**
 * Deep teal-slate Edgehost contrast inspector pairing interactive edge function route switching,
 * global PoP region selectors, tabular P95 cold/warm latency telemetry, SVG throughput sparkline,
 * and an electric-cyan pill action streaming live edge invocation response headers.
 */
export function EdgeFunctionInspector({
  routes = DEFAULT_ROUTES,
  defaultRegion = "iad1",
  onRegionChange,
}: EdgeFunctionInspectorProps) {
  const [selectedRouteId, setSelectedRouteId] = useState(routes[0]?.id ?? "geo-route");
  const [selectedRegion, setSelectedRegion] = useState(defaultRegion);
  const [invokePulse, setInvokePulse] = useState(false);
  const pulseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);
  const [logs, setLogs] = useState<InvocationLog[]>([
    {
      id: "inv-01",
      timestamp: "14:22:08",
      region: defaultRegion,
      path: routes[0]?.path ?? "/api/geo-route",
      cacheState: "HIT",
      durationMs: routes[0]?.baseWarmMs ?? 9,
      statusCode: 200,
    },
  ]);

  const activeRoute = routes.find((r) => r.id === selectedRouteId) ?? routes[0];
  const activeRegionSpec = REGIONS.find((r) => r.code === selectedRegion) ?? REGIONS[0];

  const warmMs = (activeRoute?.baseWarmMs ?? 9) + activeRegionSpec.latencyDeltaMs;
  const coldMs = (activeRoute?.baseColdMs ?? 19) + activeRegionSpec.latencyDeltaMs;
  const cachePct = activeRoute?.cacheHitPct ?? 98.4;

  function handleRegionSelect(code: string) {
    setSelectedRegion(code);
    onRegionChange?.(code);
  }

  function handleInvoke() {
    if (!activeRoute) return;
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const ts = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const jitter = Math.floor(Math.random() * 3);
    const entry: InvocationLog = {
      id: `inv-${Date.now().toString(36)}`,
      timestamp: ts,
      region: activeRegionSpec.code,
      path: activeRoute.path,
      cacheState: jitter === 2 ? "REVALIDATED" : "HIT",
      durationMs: warmMs + jitter,
      statusCode: 200,
    };
    setLogs((prev) => [entry, ...prev].slice(0, 4));
    setInvokePulse(true);
    if (pulseTimerRef.current !== null) {
      window.clearTimeout(pulseTimerRef.current);
    }
    pulseTimerRef.current = window.setTimeout(() => {
      setInvokePulse(false);
      pulseTimerRef.current = null;
    }, 260);
  }

  if (!activeRoute) return null;

  return (
    <section
      aria-label="Edge Function Telemetry Inspector"
      className="eh-contrast-card p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--eh-electric-cyan)]">
            <Lightning className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            <span>Edge Runtime Contrast Stage</span>
          </p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-[var(--eh-contrast-ink)]">
            Live Function Telemetry
          </h2>
        </div>

        <button
          type="button"
          onClick={handleInvoke}
          className={`eh-pill-electric inline-flex h-9 items-center justify-center gap-1.5 px-4 text-xs font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--eh-electric-cyan)] ${
            invokePulse ? "eh-pill-spring" : ""
          }`}
        >
          <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
          <span>Invoke Edge Route</span>
        </button>
      </div>

      <div className="space-y-3">
        <div role="group" aria-label="Select edge function route" className="flex flex-wrap gap-1.5">
          {routes.map((route) => {
            const active = route.id === activeRoute.id;
            return (
              <button
                key={route.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedRouteId(route.id)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--eh-electric-cyan)] ${
                  active
                    ? "bg-[var(--eh-electric-cyan)] text-[var(--eh-electric-cyan-ink)] font-semibold"
                    : "border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] text-[var(--eh-contrast-ink)] hover:border-[var(--eh-electric-cyan)]"
                }`}
              >
                {route.path}
              </button>
            );
          })}
        </div>

        <div role="group" aria-label="Select edge PoP region" className="flex flex-wrap items-center gap-1.5">
          <GlobeHemisphereWest
            className="h-3.5 w-3.5 text-[var(--eh-contrast-muted)] mr-0.5"
            aria-hidden="true"
          />
          {REGIONS.map((region) => {
            const active = region.code === activeRegionSpec.code;
            return (
              <button
                key={region.code}
                type="button"
                aria-pressed={active}
                onClick={() => handleRegionSelect(region.code)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10.5px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--eh-electric-cyan)] ${
                  active
                    ? "border border-[var(--eh-electric-cyan)] bg-[var(--accent-wash)] text-[var(--eh-contrast-ink)] font-semibold"
                    : "border border-[var(--eh-contrast-border)] text-[var(--eh-contrast-muted)] hover:text-[var(--eh-contrast-ink)]"
                }`}
              >
                {active && (
                  <span className="eh-region-dot h-1.5 w-1.5 rounded-full bg-[var(--highlight)]" aria-hidden="true" />
                )}
                <span>{region.code}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={`${activeRoute.id}-${activeRegionSpec.code}`}
        className="eh-tab-panel grid grid-cols-3 gap-2.5"
      >
        <div className="rounded-[var(--radius-sm)] border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] p-3">
          <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--eh-contrast-muted)]">
            Warm P95
          </span>
          <span className="mt-1 block font-mono text-lg font-semibold tabular-nums text-[var(--eh-electric-cyan)]">
            {warmMs}ms
          </span>
        </div>

        <div className="rounded-[var(--radius-sm)] border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] p-3">
          <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--eh-contrast-muted)]">
            Cold Start
          </span>
          <span className="mt-1 block font-mono text-lg font-semibold tabular-nums text-[var(--eh-contrast-ink)]">
            {coldMs}ms
          </span>
        </div>

        <div className="rounded-[var(--radius-sm)] border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] p-3">
          <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--eh-contrast-muted)]">
            Isolate RAM
          </span>
          <span className="mt-1 block font-mono text-lg font-semibold tabular-nums text-[var(--eh-contrast-ink)]">
            {activeRoute.memoryMb}MB
          </span>
        </div>
      </div>

      <div className="rounded-[var(--radius-sm)] border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] p-3.5 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--eh-contrast-muted)]">
            <Pulse className="h-3.5 w-3.5 text-[var(--highlight)]" aria-hidden="true" />
            <span>
              Throughput · {activeRegionSpec.city} ({activeRegionSpec.code})
            </span>
          </span>
          <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--eh-contrast-ink)]">
            Cache {cachePct.toFixed(1)}%
          </span>
        </div>

        <Sparkline
          data={activeRoute.throughputSeries}
          tone="highlight"
          height={40}
          label={`Edge invocation throughput for ${activeRoute.path} in ${activeRegionSpec.code}`}
        />

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--eh-contrast-card)]">
          <div
            className="h-full rounded-full bg-[var(--highlight)] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0.05, cachePct / 100))})` }}
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--eh-contrast-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Invocation Trace Stream</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{activeRoute.runtime}</span>
          </span>
        </div>

        <ul
          role="log"
          aria-live="polite"
          className="space-y-1.5 font-mono text-[11px] tabular-nums"
        >
          {logs.map((entry) => (
            <li
              key={entry.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-xs)] border border-[var(--eh-contrast-border)] bg-[var(--eh-contrast-card-raised)] px-3 py-1.5 text-[var(--eh-contrast-ink)]"
            >
              <span className="text-[var(--eh-contrast-muted)]">{entry.timestamp}</span>
              <span className="text-[var(--eh-electric-cyan)]">{entry.statusCode}</span>
              <span className="truncate">{entry.path}</span>
              <span className="text-[var(--eh-contrast-muted)]">
                x-edge-region:{entry.region} · {entry.cacheState} · {entry.durationMs}ms
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
