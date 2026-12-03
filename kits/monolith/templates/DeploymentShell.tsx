"use client";

import type { ReactNode } from "react";

interface DeploymentShellProps {
  team?: string;
  project?: string;
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  actions?: ReactNode;
  children: ReactNode;
}

export function DeploymentShell({
  team = "northstar-labs",
  project = "edge-console",
  tabs,
  activeTab,
  onTabChange,
  actions,
  children,
}: DeploymentShellProps) {
  return (
    <div className="min-h-screen bg-[var(--background,#fafafa)] text-[var(--foreground,#171717)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[6px] focus:bg-[var(--primary,#171717)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--primary-foreground,#ffffff)]"
      >
        Skip to content
      </a>
      <header className="border-b border-[var(--border,#eaeaea)] bg-[var(--card,#ffffff)]">
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-[var(--foreground,#171717)]" aria-hidden="true">
              <path d="M12 2L2 20h20L12 2z" />
            </svg>
            <span className="text-[var(--border,#eaeaea)]">/</span>
            <span className="font-medium text-[var(--foreground,#171717)]">{team}</span>
            <span className="text-[var(--border,#eaeaea)]">/</span>
            <span className="font-mono text-xs sm:text-sm font-medium text-[var(--foreground,#171717)]">{project}</span>
            <span className="hidden sm:inline-block rounded-full border border-[var(--border,#eaeaea)] bg-[var(--surface,#fafafa)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground,#666666)]">
              Pro
            </span>
          </div>
          <div className="flex items-center gap-2">{actions}</div>
        </div>

        <div className="mx-auto flex max-w-[1200px] gap-1 overflow-x-auto px-4 sm:px-6">
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onTabChange(tab)}
                className={`shrink-0 border-b-2 px-3 py-2.5 text-xs transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--foreground,#171717)] font-medium text-[var(--foreground,#171717)]"
                    : "border-transparent text-[var(--muted-foreground,#666666)] hover:text-[var(--foreground,#171717)]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">{children}</main>
    </div>
  );
}
