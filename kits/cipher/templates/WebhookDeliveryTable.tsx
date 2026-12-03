"use client";

import { useState } from "react";
import { ArrowsClockwise, CaretRight, CheckCircle, WarningCircle, WebhooksLogo } from "@phosphor-icons/react";

export interface WebhookEvent {
  id: string;
  event: string;
  endpoint: string;
  status: 200 | 422 | 500;
  latencyMs: number;
  timestamp: string;
  payload: string;
}

const DEFAULT_EVENTS: WebhookEvent[] = [
  {
    id: "wh_evt_91a4f",
    event: "email.delivered",
    endpoint: "https://hooks.example.com/mail",
    status: 200,
    latencyMs: 34,
    timestamp: "16:21:08 UTC",
    payload: `{"type":"email.delivered","email_id":"cph_992a","to":"alex@example.com"}`,
  },
  {
    id: "wh_evt_91a4e",
    event: "email.bounced",
    endpoint: "https://hooks.example.com/mail",
    status: 422,
    latencyMs: 62,
    timestamp: "16:19:41 UTC",
    payload: `{"type":"email.bounced","reason":"mailbox_full","to":"bad@example.com"}`,
  },
  {
    id: "wh_evt_91a4d",
    event: "domain.dkim.verified",
    endpoint: "https://hooks.example.com/dns",
    status: 200,
    latencyMs: 18,
    timestamp: "16:14:02 UTC",
    payload: `{"type":"domain.dkim.verified","domain":"mail.example.com","selector":"cph2026"}`,
  },
];

/**
 * Interactive webhook delivery & signature inspector with HTTP status filtering,
 * expandable signed JSON payloads, and instant manual event replay feedback.
 */
export function WebhookDeliveryTable({ initialEvents = DEFAULT_EVENTS }: { initialEvents?: WebhookEvent[] }) {
  const [events, setEvents] = useState<WebhookEvent[]>(initialEvents);
  const [filter, setFilter] = useState<"all" | "2xx" | "errors">("all");
  const [expandedId, setExpandedId] = useState<string>(initialEvents[0]?.id ?? "");
  const [replayedId, setReplayedId] = useState<string | null>(null);

  const visible = events.filter((ev) => {
    if (filter === "2xx") return ev.status < 400;
    if (filter === "errors") return ev.status >= 400;
    return true;
  });

  function replayEvent(id: string) {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, status: 200, latencyMs: 28, timestamp: "Just now" } : ev)),
    );
    setReplayedId(id);
    setTimeout(() => setReplayedId(null), 1600);
  }

  return (
    <section
      aria-label="Webhook Delivery Inspector"
      className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--card,var(--surface))] text-[var(--foreground,var(--ink))]"
    >
      {/* Top Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--cp-surface-deep,var(--surface))] px-4 py-3">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-medium">
          <WebhooksLogo className="h-4 w-4 text-[var(--accent)]" />
          <span>Signed Webhook Deliveries</span>
        </div>

        <div className="flex items-center gap-1 font-mono text-[11px]">
          {(["all", "2xx", "errors"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-[6px] px-2.5 py-1 uppercase transition-colors cursor-pointer ${
                filter === key
                  ? "bg-[var(--accent)] text-[var(--accent-foreground)] font-semibold"
                  : "border border-[var(--border)] text-[var(--muted-foreground,var(--muted))] hover:text-[var(--foreground)]"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      {/* Event Rows */}
      <div className="divide-y divide-[var(--border)]">
        {visible.map((ev) => {
          const isOpen = expandedId === ev.id;
          const isOk = ev.status < 400;
          return (
            <div key={ev.id} className="bg-[var(--card,var(--surface))]">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? "" : ev.id)}
                  className="inline-flex items-center gap-2 font-mono text-left cursor-pointer"
                >
                  <CaretRight
                    className={`h-3.5 w-3.5 text-[var(--muted-foreground)] transition-transform ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  />
                  {isOk ? (
                    <CheckCircle className="h-4 w-4 text-emerald-400" weight="fill" />
                  ) : (
                    <WarningCircle className="h-4 w-4 text-[var(--danger)]" weight="fill" />
                  )}
                  <span className="font-semibold">{ev.event}</span>
                  <span className="hidden sm:inline text-[var(--muted-foreground)]">{ev.id}</span>
                </button>

                <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
                  <span
                    className={`rounded px-1.5 py-0.5 font-semibold ${
                      isOk
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-red-500/15 text-[var(--danger)]"
                    }`}
                  >
                    HTTP {ev.status}
                  </span>
                  <span className="text-[var(--muted-foreground)]">{ev.latencyMs}ms</span>
                  <span className="hidden md:inline text-[var(--muted-foreground)]">{ev.timestamp}</span>
                  <button
                    type="button"
                    onClick={() => replayEvent(ev.id)}
                    className="inline-flex items-center gap-1 rounded-[5px] border border-[var(--border)] px-2 py-0.5 text-[10.5px] hover:border-[var(--accent)] cursor-pointer"
                  >
                    <ArrowsClockwise className="h-3 w-3" />
                    <span>{replayedId === ev.id ? "Sent" : "Replay"}</span>
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-[var(--border)] bg-[var(--cp-surface-deep,var(--background))] px-4 py-3 font-mono text-[11px] space-y-1.5">
                  <div className="text-[var(--muted-foreground)]">POST {ev.endpoint}</div>
                  <pre className="overflow-x-auto text-[var(--foreground)]">{ev.payload}</pre>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
