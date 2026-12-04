"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowClockwise,
  CaretDown,
  CaretRight,
  CheckCircle,
  Clock,
  GitMerge,
  ShieldCheck,
  TerminalWindow,
  XCircle,
} from "@phosphor-icons/react";
import { StatusBadge } from "./StatusBadge";

export type PipelineCheckStatus = "passed" | "running" | "failed" | "queued";

export interface PipelineCheckItem {
  id: string;
  name: string;
  stage: string;
  duration: string;
  status: PipelineCheckStatus;
  required: boolean;
  logLines: string[];
}

const DEFAULT_CHECKS: PipelineCheckItem[] = [
  {
    id: "chk-sast",
    name: "sast-policy-gate",
    stage: "DevSecOps",
    duration: "0m 18s",
    status: "passed",
    required: true,
    logLines: [
      "$ gitforge scan sast --strict --format sarif",
      "Scanned 148 files in 18.2s · 0 critical · 0 high findings",
    ],
  },
  {
    id: "chk-unit",
    name: "go-test-race-matrix",
    stage: "Verification",
    duration: "1m 14s",
    status: "passed",
    required: true,
    logLines: [
      "$ go test -race -count=1 ./pkg/pool/...",
      "ok  northstar/kestrel-engine/pkg/pool  1.842s  coverage: 94.1%",
    ],
  },
  {
    id: "chk-sbom",
    name: "sbom-attestation-verify",
    stage: "Supply Chain",
    duration: "0m 29s",
    status: "passed",
    required: true,
    logLines: [
      "$ gitforge sbom verify --predicate spdx-2.3 --sha 9f4a2e1",
      "SLSA-L3 provenance signature matched key id gf-prod-2026",
    ],
  },
  {
    id: "chk-migration",
    name: "migration-lock-dry-run",
    stage: "Database",
    duration: "0m 42s",
    status: "failed",
    required: true,
    logLines: [
      "$ gitforge db dry-run migrations/0042_ledger_lock.sql",
      "ERROR: lock_timeout guard exceeded 250ms threshold on replica-02",
      "Hint: re-run after verifying non-blocking index build",
    ],
  },
  {
    id: "chk-image",
    name: "oci-runtime-image-scan",
    stage: "Containers",
    duration: "0m 51s",
    status: "passed",
    required: false,
    logLines: [
      "$ gitforge oci scan --digest sha256:9f4a2e1c",
      "0 critical CVEs found in runtime layers",
    ],
  },
];

export interface PipelineChecksPanelProps {
  checks?: PipelineCheckItem[];
  branchTarget?: string;
  requireSignedCommits?: boolean;
  onMerge?: () => void;
}

/**
 * DevSecOps CI/CD pipeline checks panel with animated merge-readiness bar,
 * status filter chips, expandable terminal logs, simulated failed-check rerun,
 * protected merge button, and automatic offscreen pulse pausing.
 */
export function PipelineChecksPanel({
  checks: initialChecks = DEFAULT_CHECKS,
  branchTarget = "main",
  requireSignedCommits = true,
  onMerge,
}: PipelineChecksPanelProps) {
  const rootRef = useRef<HTMLElement>(null);
  const rerunTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [checks, setChecks] = useState<PipelineCheckItem[]>(initialChecks);
  const [filter, setFilter] = useState<"all" | PipelineCheckStatus>("all");
  const [expandedId, setExpandedId] = useState<string | null>("chk-migration");
  const [merged, setMerged] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    setChecks(initialChecks);
  }, [initialChecks]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setOffscreen(!entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (rerunTimerRef.current) clearTimeout(rerunTimerRef.current);
    };
  }, []);

  const passedCount = checks.filter((c) => c.status === "passed").length;
  const failedCount = checks.filter((c) => c.status === "failed").length;
  const runningCount = checks.filter((c) => c.status === "running").length;
  const requiredBlocking = checks.some((c) => c.required && c.status !== "passed");
  const passRatio = checks.length > 0 ? Math.round((passedCount / checks.length) * 100) : 0;

  const visibleChecks =
    filter === "all" ? checks : checks.filter((item) => item.status === filter);

  const handleRerunFailed = () => {
    if (failedCount === 0) return;
    setAnnouncement("Re-running failed pipeline checks...");
    setChecks((prev) =>
      prev.map((item) =>
        item.status === "failed" ? { ...item, status: "running", duration: "0m 04s" } : item,
      ),
    );
    if (rerunTimerRef.current) clearTimeout(rerunTimerRef.current);
    rerunTimerRef.current = setTimeout(() => {
      setChecks((prev) =>
        prev.map((item) =>
          item.status === "running"
            ? {
                ...item,
                status: "passed",
                duration: "0m 19s",
                logLines: [
                  ...item.logLines.slice(0, 1),
                  "PASS: lock_timeout 180ms within 250ms budget · safe to merge",
                ],
              }
            : item,
        ),
      );
      setAnnouncement("All required pipeline checks passed. Pull request is ready to merge.");
    }, 900);
  };

  const handleMerge = () => {
    if (requiredBlocking || merged) return;
    setMerged(true);
    setAnnouncement(`Pull request squashed and merged into ${branchTarget}.`);
    onMerge?.();
  };

  const barColor =
    failedCount > 0
      ? "var(--destructive)"
      : runningCount > 0
        ? "var(--primary)"
        : "var(--highlight)";

  return (
    <section
      ref={rootRef}
      data-offscreen={offscreen ? "true" : "false"}
      aria-label="Pipeline security checks and merge readiness"
      className="gf-card overflow-hidden"
    >
      <div className="gf-card-header p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            {merged ? (
              <GitMerge className="mt-0.5 h-5 w-5 shrink-0 text-[var(--gf-purple)]" weight="bold" aria-hidden="true" />
            ) : failedCount > 0 ? (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--destructive)]" weight="fill" aria-hidden="true" />
            ) : runningCount > 0 ? (
              <Clock className="gf-check-pulse mt-0.5 h-5 w-5 shrink-0 text-[var(--warning)]" weight="bold" aria-hidden="true" />
            ) : (
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--success)]" weight="fill" aria-hidden="true" />
            )}
            <div>
              <h3 className="text-sm font-semibold text-[var(--foreground)]">
                {merged
                  ? `Merged into ${branchTarget}`
                  : failedCount > 0
                    ? `${failedCount} required security check failed`
                    : runningCount > 0
                      ? `Running ${runningCount} pipeline check${runningCount > 1 ? "s" : ""}...`
                      : `All ${passedCount} checks have passed`}
              </h3>
              <p className="gf-mono mt-0.5 text-xs text-[var(--muted-foreground)]">
                {passedCount}/{checks.length} passed ({passRatio}%)
                {requireSignedCommits ? " · Signed commits enforced" : ""}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {failedCount > 0 && (
              <button
                type="button"
                onClick={handleRerunFailed}
                className="gf-btn-secondary px-2.5 py-1.5 text-xs"
              >
                <ArrowClockwise className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Re-run failed</span>
              </button>
            )}
            {merged ? (
              <StatusBadge tone="merged" label="Merged" />
            ) : (
              <button
                type="button"
                disabled={requiredBlocking}
                onClick={handleMerge}
                className="gf-btn-merge px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-[var(--disabled-opacity)]"
              >
                <GitMerge className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                <span>Squash and merge</span>
              </button>
            )}
          </div>
        </div>

        <div
          className="mt-3 h-1.5 w-full overflow-hidden rounded-[var(--radius-xs)] bg-[var(--muted)]"
          role="progressbar"
          aria-valuenow={passRatio}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Pipeline check pass progress"
        >
          <div
            key={`${passedCount}-${failedCount}-${runningCount}`}
            style={{ width: `${Math.max(passRatio, 8)}%`, backgroundColor: barColor }}
            className="gf-merge-bar h-full rounded-[var(--radius-xs)]"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {(["all", "passed", "running", "failed"] as const).map((status) => {
            const active = filter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`gf-mono rounded-[var(--radius-xs)] border px-2 py-0.5 text-[11px] capitalize transition-colors ${
                  active
                    ? "border-[var(--accent-border)] bg-[var(--accent-wash)] font-semibold text-[var(--gf-link)]"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="divide-y divide-[var(--border)]" aria-label="Pipeline jobs">
        {visibleChecks.length === 0 ? (
          <li className="px-4 py-6 text-center text-xs text-[var(--muted-foreground)]">
            No checks in the &quot;{filter}&quot; state.
          </li>
        ) : (
          visibleChecks.map((item) => {
            const isOpen = expandedId === item.id;
            const badgeTone =
              item.status === "passed"
                ? "passed"
                : item.status === "failed"
                  ? "failed"
                  : item.status === "running"
                    ? "running"
                    : "neutral";

            return (
              <li key={item.id} className="bg-[var(--card)]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[var(--gf-surface-hover)]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {isOpen ? (
                      <CaretDown className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                    ) : (
                      <CaretRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                    )}
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="gf-mono block truncate text-xs font-semibold text-[var(--foreground)]">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-[var(--muted-foreground)]">
                        {item.stage}
                        {item.required ? " · Required" : " · Advisory"}
                      </span>
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2.5">
                    <span className="gf-mono text-[11px] text-[var(--muted-foreground)]">
                      {item.duration}
                    </span>
                    <StatusBadge
                      tone={badgeTone}
                      label={item.status}
                      className={item.status === "running" ? "gf-check-pulse" : ""}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="gf-panel-fade border-t border-[var(--border)] bg-[var(--gf-void-surface)] px-4 py-3 text-[var(--gf-void-ink)]">
                    <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--gf-void-muted)]">
                      <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Runner Output</span>
                    </div>
                    <pre className="gf-mono overflow-x-auto text-[11.5px] leading-relaxed">
                      {item.logLines.join("\n")}
                    </pre>
                  </div>
                )}
              </li>
            );
          })
        )}
      </ul>

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </section>
  );
}
