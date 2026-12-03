"use client";

import { useState } from "react";
import { Check, Sparkle } from "@phosphor-icons/react";
import { HotkeyChord } from "./HotkeyChord";

/**
 * Beacon Free vs Pro frosted glass pricing cards with specular top rim
 * and interactive AI add-on toggle.
 */
export function ProPricingGlass({
  onSelectPlan,
}: {
  onSelectPlan?: (plan: "free" | "pro", withAi: boolean) => void;
}) {
  const [withAi, setWithAi] = useState(true);

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div className="flex flex-col justify-between rounded-[14px] border border-[var(--border,rgba(255,255,255,0.1))] bg-[var(--card,#111215)]/90 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[var(--foreground,#ffffff)]">Free</h3>
            <HotkeyChord keys={["⌘", "Space"]} />
          </div>
          <div className="mt-2 font-mono text-2xl font-semibold text-[var(--foreground,#ffffff)] tabular-nums">
            $0 <span className="text-xs font-normal text-[var(--muted-foreground,#a1a1aa)]">/ forever</span>
          </div>
          <ul className="mt-5 space-y-2 text-xs text-[var(--muted-foreground,#a1a1aa)]">
            {["Core launcher & calculator", "Clipboard history", "Community extensions", "Custom hotkeys"].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#59d499]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => onSelectPlan?.("free", false)}
          className="mt-6 w-full rounded-[8px] border border-[var(--border,rgba(255,255,255,0.12))] bg-[var(--muted,rgba(255,255,255,0.08))] py-2 text-xs font-medium text-[var(--foreground,#ffffff)] hover:opacity-90 cursor-pointer"
        >
          Download Free
        </button>
      </div>

      <div className="flex flex-col justify-between rounded-[14px] border border-[#ff6363]/40 bg-[var(--card,#111215)]/95 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_0_20px_rgba(245,48,107,0.12)]">
        <div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--foreground,#ffffff)]">
              <Sparkle className="h-4 w-4 text-[#ff6363]" weight="fill" />
              <span>Pro</span>
            </span>
            <button
              type="button"
              onClick={() => setWithAi((v) => !v)}
              className="rounded-full border border-[#ff6363]/40 bg-[#ff6363]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#ff6363] cursor-pointer"
            >
              {withAi ? "+ Advanced AI ($16)" : "Standard ($8)"}
            </button>
          </div>
          <div className="mt-2 font-mono text-2xl font-semibold text-[var(--foreground,#ffffff)] tabular-nums">
            {withAi ? "$16" : "$8"}{" "}
            <span className="text-xs font-normal text-[var(--muted-foreground,#a1a1aa)]">/ month</span>
          </div>
          <ul className="mt-5 space-y-2 text-xs text-[var(--muted-foreground,#a1a1aa)]">
            {[
              "Quick AI & custom commands",
              "Cloud sync across Macs",
              "Unlimited clipboard & themes",
              "Window management presets",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-[#ff6363]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => onSelectPlan?.("pro", withAi)}
          className="mt-6 w-full rounded-[8px] bg-[#ff6363] py-2 text-xs font-semibold text-[#07080a] hover:opacity-95 cursor-pointer"
        >
          Upgrade to Pro
        </button>
      </div>
    </div>
  );
}
