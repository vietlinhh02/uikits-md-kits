"use client";

import { useState } from "react";
import { ChatCircle, Cursor, FrameCorners, PenNib } from "@phosphor-icons/react";

const TOOLS = [
  { id: "select", label: "Move", icon: Cursor },
  { id: "frame", label: "Frame", icon: FrameCorners },
  { id: "pen", label: "Pen", icon: PenNib },
  { id: "comment", label: "Comment", icon: ChatCircle },
] as const;

/**
 * Figma-inspired multiplayer design stage with floating bottom tool dock,
 * live collaborator cursor tags, and tabular-nums frame inspector.
 */
export function MultiplayerStage() {
  const [tool, setTool] = useState<(typeof TOOLS)[number]["id"]>("select");
  const [radius, setRadius] = useState(16);

  return (
    <div className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs">
        <span className="font-medium">Design System / Artboard</span>
        <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
          <span className="text-[var(--muted)]">Radius: {radius}px</span>
          <input
            type="range"
            min={0}
            max={24}
            value={radius}
            aria-label="Corner radius"
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-20 accent-[#0d99ff]"
          />
          <span className="rounded bg-[var(--surface)] px-2 py-0.5">100%</span>
        </div>
      </div>

      {/* Canvas Grid Stage */}
      <div
        className="relative flex min-h-[260px] items-center justify-center p-8"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, rgba(77,73,252,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(228,255,151,0.12) 0%, transparent 50%)",
        }}
      >
        {/* Collaborator cursors */}
        <div className="pointer-events-none absolute left-10 top-10 flex items-center gap-1">
          <Cursor className="h-3.5 w-3.5 text-[#0d99ff]" weight="fill" />
          <span className="rounded-full bg-[#0d99ff] px-2 py-0.5 text-[10px] font-medium text-white">
            Northstar
          </span>
        </div>
        <div className="pointer-events-none absolute right-12 top-14 flex items-center gap-1">
          <Cursor className="h-3.5 w-3.5 text-[#a259ff]" weight="fill" />
          <span className="rounded-full bg-[#a259ff] px-2 py-0.5 text-[10px] font-medium text-white">
            Meridian
          </span>
        </div>

        {/* Selected Frame */}
        <div
          className="w-64 border-2 border-[#0d99ff] bg-[var(--bg)] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.1)]"
          style={{ borderRadius: `${radius}px` }}
        >
          <div className="font-mono text-[10px] text-[#0d99ff] tabular-nums">Frame 320 × 180</div>
          <div className="mt-2 text-lg font-normal tracking-[-0.02em]">
            Collaborative Canvas
          </div>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Vector precision + live multiplayer tokens.
          </p>
        </div>

        {/* Floating Bottom Tool Dock */}
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-1 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
          {TOOLS.map((item) => {
            const Icon = item.icon;
            const active = tool === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTool(item.id)}
                aria-label={item.label}
                className={`rounded-[8px] p-2 transition-colors cursor-pointer ${
                  active ? "bg-[#0d99ff] text-white" : "text-[var(--muted)] hover:bg-[var(--surface)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
