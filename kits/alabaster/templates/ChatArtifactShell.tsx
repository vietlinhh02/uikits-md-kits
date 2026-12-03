"use client";

import { useState, type ReactNode } from "react";
import {
  Chat as MessageSquare,
  FolderOpen,
  Plus,
  Sidebar as PanelRightOpen,
  SidebarSimple as PanelRightClose,
  Sparkle as Sparkles,
} from "@phosphor-icons/react";

const RECENTS = [
  "Q4 Research Synthesis",
  "API Onboarding Guide",
  "Editorial Style Spec",
];

export function ChatArtifactShell({
  artifactTitle = "Architecture Brief.md",
  artifactContent,
  children,
}: {
  artifactTitle?: string;
  artifactContent: ReactNode;
  children: ReactNode;
}) {
  const [artifactOpen, setArtifactOpen] = useState(true);

  return (
    <div className="min-h-[540px] grid grid-cols-1 lg:grid-cols-[220px_1fr_auto] bg-[var(--background,#faf9f5)] text-[var(--foreground,#141413)] font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[8px] focus:bg-[var(--accent,#d97757)] focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-[var(--accent-foreground,#ffffff)]"
      >
        Skip to content
      </a>
      <aside aria-label="Chat history" className="hidden lg:flex flex-col border-r border-[var(--border,#dedcd1)] bg-[var(--surface,#f0eee6)] p-3.5">
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--accent,#d97757)] px-3 py-2 text-xs font-medium text-[var(--accent-foreground,#ffffff)] hover:opacity-95 transition-opacity cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>New chat</span>
        </button>

        <div className="mt-5 font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground,#5e5d59)] px-2">
          Recent Chats
        </div>
        <div className="mt-1.5 space-y-1 flex-1">
          {RECENTS.map((item, idx) => (
            <button
              key={item}
              type="button"
              className={`flex w-full items-center gap-2 rounded-[8px] px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                idx === 0
                  ? "bg-[var(--card,#ffffff)] text-[var(--foreground,#141413)] font-medium border border-[var(--border,#dedcd1)]"
                  : "text-[var(--muted-foreground,#5e5d59)] hover:bg-[var(--card,#ffffff)]/60"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{item}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-[var(--border,#dedcd1)] pt-3 px-2 text-xs text-[var(--muted-foreground,#5e5d59)]">
          <FolderOpen className="h-3.5 w-3.5" />
          <span>Design Systems</span>
        </div>
      </aside>

      <main id="main-content" className="flex flex-col min-w-0">
        <header className="flex h-12 items-center justify-between border-b border-[var(--border,#dedcd1)] px-4 bg-[var(--background,#faf9f5)]">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Sparkles className="h-4 w-4 text-[var(--accent,#d97757)]" />
            <span className="cl-display">Editorial Workspace</span>
          </div>
          <button
            type="button"
            onClick={() => setArtifactOpen((p) => !p)}
            aria-expanded={artifactOpen}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border,#dedcd1)] bg-[var(--card,#ffffff)] px-2.5 py-1 text-xs text-[var(--foreground,#141413)] hover:bg-[var(--surface,#f0eee6)] cursor-pointer"
          >
            {artifactOpen ? (
              <PanelRightClose className="h-3.5 w-3.5" />
            ) : (
              <PanelRightOpen className="h-3.5 w-3.5" />
            )}
            <span>{artifactOpen ? "Hide artifact" : "Open artifact"}</span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </main>

      {artifactOpen && (
        <aside className="w-full lg:w-[340px] border-t lg:border-t-0 lg:border-l border-[var(--border,#dedcd1)] bg-[var(--card,#ffffff)] p-4 flex flex-col">
          <div className="flex items-center justify-between border-b border-[var(--border,#dedcd1)] pb-2.5">
            <span className="font-mono text-xs font-medium text-[var(--foreground,#141413)]">{artifactTitle}</span>
            <span className="rounded-full bg-[var(--surface,#f0eee6)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted-foreground,#5e5d59)]">
              v2 · Live
            </span>
          </div>
          <div className="mt-3 flex-1 overflow-y-auto text-xs leading-relaxed text-[var(--foreground,#141413)] opacity-90">
            {artifactContent}
          </div>
        </aside>
      )}
    </div>
  );
}
