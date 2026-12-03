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
    <div className="flex flex-col justify-between rounded-[12px] border border-white/10 bg-[#141519]/90 p-4 transition-colors hover:border-white/20">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/12 bg-white/[0.06] text-white">
              {icon}
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white">{name}</h4>
              <div className="font-mono text-[10.5px] text-zinc-400">@{author} · {installs}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setInstalled((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-[7px] px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors cursor-pointer ${
              installed
                ? "border border-[#59d499]/40 bg-[#59d499]/15 text-[#59d499]"
                : "bg-white text-[#07080a] hover:bg-zinc-200"
            }`}
          >
            {installed ? <Check className="h-3 w-3" /> : <Download className="h-3 w-3" />}
            <span>{installed ? "Installed" : "Install"}</span>
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-zinc-400">{description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-2.5 font-mono text-[10px] text-zinc-500">
        <span>{commandsCount} commands</span>
        <span>macOS &amp; Windows</span>
      </div>
    </div>
  );
}
