"use client";

import { useState } from "react";
import { ArrowsClockwise, Trash } from "@phosphor-icons/react";

const INITIAL_GRID: Record<string, boolean[]> = {
  KICK: [true, false, false, false, true, false, false, false, true, false, false, false, true, false, true, false],
  SNARE: [false, false, false, false, true, false, false, false, false, false, false, false, true, false, false, false],
  SYNTH: [true, false, true, false, false, true, false, true, true, false, false, true, false, false, true, false],
};

/**
 * Interactive 16-step industrial hardware pattern sequencer matrix with track toggles,
 * active step marker, pattern clear/randomize, and embossed aluminum detents.
 */
export function SequencerStepMatrix() {
  const [grid, setGrid] = useState<Record<string, boolean[]>>(INITIAL_GRID);
  const [activeStep, setActiveStep] = useState(0);

  function toggleCell(track: string, stepIdx: number) {
    setGrid((prev) => ({
      ...prev,
      [track]: prev[track].map((val, i) => (i === stepIdx ? !val : val)),
    }));
    setActiveStep(stepIdx);
  }

  function clearAll() {
    setGrid({
      KICK: Array(16).fill(false),
      SNARE: Array(16).fill(false),
      SYNTH: Array(16).fill(false),
    });
  }

  function randomize() {
    setGrid({
      KICK: Array.from({ length: 16 }, (_, i) => i % 4 === 0),
      SNARE: Array.from({ length: 16 }, (_, i) => i % 8 === 4 || (i % 3 === 0 && i > 8)),
      SYNTH: Array.from({ length: 16 }, (_, i) => (i * 7 + 3) % 5 === 0),
    });
  }

  const armedCount = Object.values(grid).flat().filter(Boolean).length;

  return (
    <section
      aria-label="16-Step Pattern Sequencer"
      className="rounded-[var(--ch-bezel-radius,8.67px)] border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground,var(--ink))] p-4 sm:p-5 space-y-4 shadow-[var(--ch-emboss)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] bg-[#000000] text-[#f1f2f2] px-3.5 py-2.5 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ff4d00]" />
          <span className="font-semibold">SEQ-16 MATRIX</span>
          <span className="text-zinc-400 tabular-nums">STEP {String(activeStep + 1).padStart(2, "0")}/16</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={randomize}
            className="inline-flex items-center gap-1 rounded-[4px] border border-white/20 px-2 py-0.5 text-[10.5px] hover:bg-white/10 cursor-pointer"
          >
            <ArrowsClockwise className="h-3 w-3" /> RANDOM
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1 rounded-[4px] border border-white/20 px-2 py-0.5 text-[10.5px] hover:bg-white/10 cursor-pointer"
          >
            <Trash className="h-3 w-3" /> CLEAR
          </button>
        </div>
      </div>

      {/* Step Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[540px] space-y-2">
          {Object.entries(grid).map(([track, steps]) => (
            <div key={track} className="grid grid-cols-[74px_repeat(16,1fr)] items-center gap-1">
              <span className="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--muted-foreground)]">
                {track}
              </span>
              {steps.map((on, idx) => {
                const isBeat = idx % 4 === 0;
                const isCursor = idx === activeStep;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`${track} step ${idx + 1}`}
                    aria-pressed={on}
                    onClick={() => toggleCell(track, idx)}
                    className={`h-8 rounded-[4px] border transition-transform active:translate-y-[1px] cursor-pointer ${
                      on
                        ? "border-[#ff4d00] bg-[#ff4d00] shadow-[var(--ch-detent-shadow)]"
                        : isBeat
                        ? "border-[var(--border)] bg-[var(--background)] hover:border-[var(--foreground)]"
                        : "border-[var(--border)] bg-[var(--card)]/75 hover:border-[var(--foreground)]"
                    } ${isCursor ? "ring-1 ring-[var(--foreground)]" : ""}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--muted-foreground)] tabular-nums border-t border-[var(--border)] pt-2">
        <span>TRIGGER PULSES ARMED: {armedCount}</span>
        <span>4/4 INTERNAL CLOCK</span>
      </div>
    </section>
  );
}
