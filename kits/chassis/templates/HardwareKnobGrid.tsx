"use client";

import { useState } from "react";
import { Minus, Pause, Play, Plus, SlidersHorizontal, Waveform } from "@phosphor-icons/react";

export interface ChannelStrip {
  id: string;
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  accent?: boolean;
  muted?: boolean;
}

const DEFAULT_CHANNELS: ChannelStrip[] = [
  { id: "gain", label: "PREAMP GAIN", unit: "dB", value: -6, min: -24, max: 12, step: 2, accent: true },
  { id: "cutoff", label: "LP FILTER", unit: "Hz", value: 1800, min: 200, max: 4800, step: 200 },
  { id: "drive", label: "TAPE DRIVE", unit: "%", value: 42, min: 0, max: 100, step: 6 },
  { id: "mix", label: "WET / DRY", unit: "%", value: 65, min: 0, max: 100, step: 5 },
];

/**
 * Interactive industrial hardware channel strip and transport deck
 * following Chassis v2.1.0 aluminum chassis & safety-orange detent tokens.
 */
export function HardwareKnobGrid({
  initialChannels = DEFAULT_CHANNELS,
  initialBpm = 124,
}: {
  initialChannels?: ChannelStrip[];
  initialBpm?: number;
}) {
  const [channels, setChannels] = useState<ChannelStrip[]>(initialChannels);
  const [playing, setPlaying] = useState(true);
  const [bpm, setBpm] = useState(initialBpm);
  const [selectedId, setSelectedId] = useState(initialChannels[0]?.id ?? "gain");

  function nudgeChannel(id: string, delta: number) {
    setChannels((prev) =>
      prev.map((ch) => {
        if (ch.id !== id) return ch;
        const next = Math.max(ch.min, Math.min(ch.max, ch.value + delta * ch.step));
        return { ...ch, value: next };
      }),
    );
    setSelectedId(id);
  }

  function toggleMute(id: string) {
    setChannels((prev) =>
      prev.map((ch) => (ch.id === id ? { ...ch, muted: !ch.muted } : ch)),
    );
  }

  return (
    <section
      aria-label="Modular Hardware Parameter Console"
      className="rounded-[var(--ch-bezel-radius,8.67px)] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] p-4 sm:p-5 space-y-4"
    >
      {/* Top Field Schematic Readout Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[6px] bg-[#000000] text-[#f1f2f2] px-4 py-3 border border-white/10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause transport" : "Start transport"}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-[4px] font-mono transition-transform active:scale-95 cursor-pointer ${
              playing ? "bg-[#ff4d00] text-white" : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            {playing ? <Pause className="h-4 w-4" weight="fill" /> : <Play className="h-4 w-4" weight="fill" />}
          </button>
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              <span className={`h-1.5 w-1.5 rounded-full ${playing ? "bg-[#ff4d00]" : "bg-zinc-600"}`} />
              <span>FIELD ENGINE · {playing ? "RUNNING" : "STANDBY"}</span>
            </div>
            <div className="font-mono text-xs font-semibold tabular-nums text-white mt-0.5">
              ACTIVE: {channels.find((c) => c.id === selectedId)?.label ?? "MASTER"}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
          <Waveform className="h-4 w-4 text-[#ff4d00]" />
          <span className="text-zinc-400">BPM</span>
          <button
            type="button"
            onClick={() => setBpm((b) => Math.max(60, b - 2))}
            aria-label="Decrease tempo"
            className="rounded border border-white/20 p-1 hover:bg-white/10 cursor-pointer"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="w-8 text-center font-bold">{bpm}</span>
          <button
            type="button"
            onClick={() => setBpm((b) => Math.min(200, b + 2))}
            aria-label="Increase tempo"
            className="rounded border border-white/20 p-1 hover:bg-white/10 cursor-pointer"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* 4-Column Molded Rotary Encoder Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {channels.map((ch) => {
          const ratio = (ch.value - ch.min) / (ch.max - ch.min || 1);
          const angle = -135 + ratio * 270;
          const isSelected = ch.id === selectedId;
          return (
            <div
              key={ch.id}
              className={`rounded-[var(--ch-bezel-radius,8px)] border p-3.5 transition-transform duration-150 ${
                isSelected
                  ? "border-[var(--accent)] bg-[var(--bg)] shadow-[var(--ch-detent-shadow,0_2px_0_rgba(0,0,0,0.14))]"
                  : "border-[var(--border)] bg-[var(--bg)]/80"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground,var(--ch-muted))]">
                  {ch.label}
                </span>
                <button
                  type="button"
                  onClick={() => toggleMute(ch.id)}
                  className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase cursor-pointer ${
                    ch.muted
                      ? "bg-[#d92d20] text-white"
                      : "border border-[var(--border)] text-[var(--muted-foreground,var(--ch-muted))] hover:text-[var(--ink)]"
                  }`}
                >
                  {ch.muted ? "MUTE" : "ON"}
                </button>
              </div>

              {/* Precision Tactile SVG Dial */}
              <div className="my-3 flex items-center justify-center">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--border)] bg-[var(--surface)] shadow-inner">
                  <div
                    className="h-full w-full flex items-start justify-center pt-1.5 transition-transform duration-150"
                    style={{ transform: `rotate(${angle}deg)` }}
                  >
                    <span
                      className={`h-3 w-1 rounded-full ${
                        ch.accent ? "bg-[var(--accent)]" : "bg-[var(--ink)]"
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => nudgeChannel(ch.id, -1)}
                  aria-label={`Decrease ${ch.label}`}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] p-1 hover:border-[var(--ink)] active:translate-y-[1px] cursor-pointer"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="font-mono text-xs font-bold tabular-nums">
                  {ch.value} {ch.unit}
                </span>
                <button
                  type="button"
                  onClick={() => nudgeChannel(ch.id, 1)}
                  aria-label={`Increase ${ch.label}`}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] p-1 hover:border-[var(--ink)] active:translate-y-[1px] cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--muted-foreground,var(--ch-muted))] pt-1">
        <span className="inline-flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          ANODIZED CNC MATRIX · 24-BIT / 96KHZ
        </span>
        <span className="tabular-nums">4 CHANNELS ARMED</span>
      </div>
    </section>
  );
}
