"use client";

import { useState } from "react";
import { CalendarCheck, Check, Copy, Globe } from "@phosphor-icons/react";

export interface DayAvailability {
  day: string;
  enabled: boolean;
  start: string;
  end: string;
}

const DEFAULT_HOURS: DayAvailability[] = [
  { day: "Monday", enabled: true, start: "09:00", end: "17:00" },
  { day: "Tuesday", enabled: true, start: "09:00", end: "17:00" },
  { day: "Wednesday", enabled: true, start: "10:00", end: "18:00" },
  { day: "Thursday", enabled: true, start: "09:00", end: "17:00" },
  { day: "Friday", enabled: true, start: "09:00", end: "15:30" },
  { day: "Saturday", enabled: false, start: "10:00", end: "14:00" },
];

const TIME_CHOICES = ["08:00", "09:00", "10:00", "12:00", "14:00", "15:30", "17:00", "18:00"];

/**
 * Interactive weekly working hours & timezone availability schedule editor
 * implementing Chrono v2.1.0 crisp hairlines, bevel CTAs, and Light/Dark parity.
 */
export function AvailabilityScheduleEditor({ initialHours = DEFAULT_HOURS }: { initialHours?: DayAvailability[] }) {
  const [hours, setHours] = useState<DayAvailability[]>(initialHours);
  const [timezone, setTimezone] = useState("Asia/Ho_Chi_Minh");
  const [bufferMins, setBufferMins] = useState(15);
  const [copiedMon, setCopiedMon] = useState(false);

  function toggleDay(dayName: string) {
    setHours((prev) => prev.map((d) => (d.day === dayName ? { ...d, enabled: !d.enabled } : d)));
  }

  function updateBound(dayName: string, field: "start" | "end", val: string) {
    setHours((prev) => prev.map((d) => (d.day === dayName ? { ...d, [field]: val } : d)));
  }

  function applyMondayToWeekdays() {
    const mon = hours.find((d) => d.day === "Monday");
    if (!mon) return;
    setHours((prev) =>
      prev.map((d) => (d.day === "Saturday" ? d : { ...d, enabled: mon.enabled, start: mon.start, end: mon.end })),
    );
    setCopiedMon(true);
    setTimeout(() => setCopiedMon(false), 1600);
  }

  const activeCount = hours.filter((d) => d.enabled).length;

  return (
    <section
      aria-label="Weekly Availability Schedule"
      className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card,var(--bg))] text-[var(--foreground,var(--ink))] shadow-[var(--cr-shadow-card)]"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <CalendarCheck className="h-4 w-4 text-[var(--highlight)]" weight="fill" />
          <span>Working Hours · {activeCount} active days</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border)] bg-[var(--background)] px-2.5 py-1">
            <Globe className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
            <select
              aria-label="Schedule timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="bg-transparent font-mono text-[11px] focus:outline-none cursor-pointer"
            >
              <option value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh</option>
              <option value="America/New_York">America/New_York</option>
              <option value="Europe/London">Europe/London</option>
            </select>
          </label>

          <button
            type="button"
            onClick={applyMondayToWeekdays}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border)] bg-[var(--background)] px-2.5 py-1 text-[11px] font-medium hover:border-[var(--primary)] cursor-pointer"
          >
            {copiedMon ? <Check className="h-3.5 w-3.5 text-[var(--highlight)]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedMon ? "Copied to M–F" : "Copy Mon to M–F"}</span>
          </button>
        </div>
      </div>

      {/* Day Rows */}
      <div className="divide-y divide-[var(--border)]">
        {hours.map((d) => (
          <div key={d.day} className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs">
            <div className="flex items-center gap-3 min-w-[130px]">
              <button
                type="button"
                role="switch"
                aria-checked={d.enabled}
                aria-label={`Toggle ${d.day}`}
                onClick={() => toggleDay(d.day)}
                className={`relative inline-flex h-5 w-9 shrink-0 rounded-full border border-transparent transition-colors cursor-pointer ${
                  d.enabled ? "bg-[var(--primary)]" : "bg-[var(--muted-foreground)]/30"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-[var(--background)] shadow-xs transition-transform ${
                    d.enabled ? "translate-x-4" : "translate-x-0.5"
                  } mt-0.5`}
                />
              </button>
              <span className={`font-medium ${d.enabled ? "" : "text-[var(--muted-foreground)]"}`}>{d.day}</span>
            </div>

            {d.enabled ? (
              <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                <select
                  aria-label={`${d.day} start time`}
                  value={d.start}
                  onChange={(e) => updateBound(d.day, "start", e.target.value)}
                  className="rounded-[6px] border border-[var(--border)] bg-[var(--background)] px-2 py-1 focus:outline-none"
                >
                  {TIME_CHOICES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <span className="text-[var(--muted-foreground)]">—</span>
                <select
                  aria-label={`${d.day} end time`}
                  value={d.end}
                  onChange={(e) => updateBound(d.day, "end", e.target.value)}
                  className="rounded-[6px] border border-[var(--border)] bg-[var(--background)] px-2 py-1 focus:outline-none"
                >
                  {TIME_CHOICES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            ) : (
              <span className="font-mono text-[11px] text-[var(--muted-foreground)]">Unavailable</span>
            )}
          </div>
        ))}
      </div>

      {/* Buffer Control Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs">
        <span className="text-[var(--muted-foreground)]">Minimum notice buffer between slots</span>
        <div className="flex items-center gap-1 font-mono text-[11px] tabular-nums">
          {[0, 15, 30].map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => setBufferMins(mins)}
              className={`rounded-[6px] px-2.5 py-1 cursor-pointer ${
                bufferMins === mins
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)] font-semibold"
                  : "border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]"
              }`}
            >
              {mins}m
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
