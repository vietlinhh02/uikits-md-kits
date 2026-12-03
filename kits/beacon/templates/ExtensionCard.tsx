"use client";

import { useState, type ReactNode } from "react";
import { Check, DownloadSimple as Download } from "@phosphor-icons/react";

interface ExtensionCardProps {
  name: string;
  author: string;
  description: string;
  installs: string;
  commandsCount: number;
  icon: ReactNode;
  initialInstalled?: boolean;
}

export function ExtensionCard({
  name,
  author,
  description,
  installs,
  commandsCount,
  icon,
  initialInstalled = false,
}: ExtensionCardProps) {
  const [installed, setInstalled] = useState(initialInstalled);

  return (
    <div className="flex flex-col justify-between rounded-[12px] border border-[var(--border,rgba(255,255,255,0.1))] bg-[var(--card,#111215)]/90 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-colors hover:border-[var(--input,rgba(255,255,255,0.2))]">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border,rgba(255,255,255,0.12))] bg-[var(--muted,rgba(255,255,255,0.06))] text-[var(--foreground,#ffffff)]">
              {icon}
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[var(--foreground,#ffffff)]">{name}</h4>
              <div className="font-mono text-[10.5px] text-[var(--muted-foreground,#a1a1aa)] tabular-nums">
                @{author} · {installs}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setInstalled((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-[7px] px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors cursor-pointer ${
              installed
                ? "border border-[#59d499]/40 bg-[#59d499]/15 text-[#59d499]"
                : "bg-[var(--foreground,#ffffff)] text-[var(--background,#07080a)] hover:opacity-90"
            }`}
          >
            {installed ? <Check className="h-3 w-3" /> : <Download className="h-3 w-3" />}
            <span>{installed ? "Installed" : "Install"}</span>
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground,#a1a1aa)]">{description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border,rgba(255,255,255,0.08))] pt-2.5 font-mono text-[10px] text-[var(--muted-foreground,#a1a1aa)]">
        <span className="tabular-nums">{commandsCount} commands</span>
        <span>macOS &amp; Windows</span>
      </div>
    </div>
  );
}
