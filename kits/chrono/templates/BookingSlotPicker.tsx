"use client";

import { useState } from "react";
import { CalendarCheck, Clock, Globe, VideoCamera } from "@phosphor-icons/react";

const DAYS = [9, 10, 11, 12, 13, 16, 17, 18, 19, 20];
const SLOTS_12H = ["09:30 AM", "10:30 AM", "01:00 PM", "03:30 PM"];
const SLOTS_24H = ["09:30", "10:30", "13:00", "15:30"];

/**
 * Chrono 3-pane scheduling widget with duration pills, date grid,
 * 12h/24h time format toggle, and instant booking confirmation.
 */
export function BookingSlotPicker() {
  const [selectedDay, setSelectedDay] = useState(11);
  const [format24h, setFormat24h] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState("10:30 AM");
  const [confirmed, setConfirmed] = useState(false);

  const slots = format24h ? SLOTS_24H : SLOTS_12H;

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--background,var(--cr-bg))] text-[var(--foreground,var(--cr-ink))] lg:grid-cols-[230px_1fr_210px]">
      {/* Host metadata pane */}
      <div className="border-b border-[var(--border)] bg-[var(--surface)] p-5 lg:border-b-0 lg:border-r space-y-3">
        <div className="text-xs font-medium text-[var(--muted-foreground,var(--cr-muted))]">Northstar Product</div>
        <h3 className="text-lg font-bold tracking-[-0.02em]">Architecture Sync</h3>
        <div className="space-y-2 text-xs text-[var(--muted-foreground,var(--cr-muted))]">
          <div className="flex items-center gap-2 tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            <span>30 min</span>
          </div>
          <div className="flex items-center gap-2">
            <VideoCamera className="h-3.5 w-3.5" />
            <span>Chrono Video</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="h-3.5 w-3.5" />
            <span>Asia/Ho_Chi_Minh</span>
          </div>
        </div>
      </div>

      {/* Calendar day grid */}
      <div className="border-b border-[var(--border)] p-5 lg:border-b-0 lg:border-r">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold">December 2026</span>
          <div className="inline-flex rounded-[8px] border border-[var(--border)] p-0.5 font-mono text-[10px]">
            <button
              type="button"
              onClick={() => setFormat24h(false)}
              className={`rounded px-2 py-0.5 cursor-pointer ${!format24h ? "bg-[var(--accent)] text-[var(--accent-foreground,#ffffff)]" : "text-[var(--muted-foreground,var(--cr-muted))]"}`}
            >
              12h
            </button>
            <button
              type="button"
              onClick={() => setFormat24h(true)}
              className={`rounded px-2 py-0.5 cursor-pointer ${format24h ? "bg-[var(--accent)] text-[var(--accent-foreground,#ffffff)]" : "text-[var(--muted-foreground,var(--cr-muted))]"}`}
            >
              24h
            </button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {DAYS.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => {
                setSelectedDay(day);
                setConfirmed(false);
              }}
              className={`rounded-[10px] border py-2.5 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                selectedDay === day
                  ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--accent-foreground,#ffffff)]"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--foreground,var(--cr-ink))]"
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Slot picker */}
      <div className="flex flex-col justify-between p-5 space-y-3">
        <div className="space-y-2">
          <div className="font-mono text-[11px] font-medium text-[var(--muted-foreground,var(--cr-muted))] tabular-nums">
            Dec {selectedDay} · Available
          </div>
          {slots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => {
                setSelectedSlot(slot);
                setConfirmed(false);
              }}
              className={`w-full rounded-[8px] border py-2 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                selectedSlot === slot
                  ? "border-[var(--accent)] bg-[var(--surface)] font-semibold text-[var(--ink)]"
                  : "border-[var(--border)] hover:bg-[var(--surface)]"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setConfirmed(true)}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-[10px] bg-[var(--accent)] py-2 text-xs font-semibold text-white hover:opacity-90 cursor-pointer"
        >
          <CalendarCheck className="h-3.5 w-3.5" />
          <span>{confirmed ? `Booked Dec ${selectedDay}` : "Confirm Slot"}</span>
        </button>
      </div>
    </div>
  );
}
