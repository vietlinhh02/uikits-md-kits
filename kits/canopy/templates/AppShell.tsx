"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { List as Menu, X, MagnifyingGlass as Search } from "@phosphor-icons/react";

export interface AppNavItem {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface AppShellProps {
  brandName?: string;
  workspaceLabel?: string;
  breadcrumb: string;
  navItems: AppNavItem[];
  activeNavId: string;
  onSelectNav: (id: string) => void;
  onOpenCommand?: () => void;
  topRightAction?: ReactNode;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Forest Technical AppShell: dashed collapsible sidebar, accessible mobile drawer (Esc + focus trap + scroll lock), skip link, and sticky frosted topbar.
 */
export function AppShell({
  brandName = "Canopy",
  workspaceLabel = "Pro Workspace",
  breadcrumb,
  navItems,
  activeNavId,
  onSelectNav,
  onOpenCommand,
  topRightAction,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!mobileOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    if (focusables && focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (e.key === "Tab" && drawer) {
        const items = Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex h-14 items-center justify-between border-b border-dashed border-[var(--border,rgba(6,35,20,0.15))] px-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--foreground,#062314)]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="20" height="20" fill="#062314" />
              <path d="M5 10L10 5L15 10L10 15L5 10Z" stroke="#4dea9c" strokeWidth="1.5" />
              <circle cx="10" cy="10" r="1.5" fill="#4dea9c" />
            </svg>
            <span>{brandName}</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden text-[var(--muted-foreground,#062314)] hover:text-[var(--foreground,#062314)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-3 pt-4 pb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted-foreground,#062314)] opacity-60">
          Navigation
        </div>
        <nav aria-label="Workspace navigation" className="space-y-0.5 px-2">
          {navItems.map((item) => {
            const active = item.id === activeNavId;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  onSelectNav(item.id);
                  setMobileOpen(false);
                }}
                className={`flex w-full items-center gap-2.5 px-3 py-2 text-[13px] transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1be480]/20 text-[var(--foreground,#062314)] font-medium border-l-2 border-[var(--accent,#118d4f)]"
                    : "text-[var(--muted-foreground,#062314)] hover:bg-[var(--surface,#f6fbf8)] hover:text-[var(--foreground,#062314)]"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="m-3 dashed-box bg-[var(--surface,#f6fbf8)] p-3 font-mono text-[11px]">
        <div className="font-medium text-[var(--foreground,#062314)]">{workspaceLabel}</div>
        <div className="mt-1 flex items-center gap-1.5 text-[var(--accent,#118d4f)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent,#118d4f)]" />
          <span>Index Live</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--background,#fafbf9)] text-[var(--foreground,#062314)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--primary,#062314)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--primary-foreground,#ffffff)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--accent,#118d4f)]"
      >
        Skip to content
      </a>

      <aside className="hidden lg:block w-60 shrink-0 border-r border-dashed border-[var(--border,rgba(6,35,20,0.15))] bg-[var(--card,#ffffff)]">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-black/45 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="w-64 bg-[var(--card,#ffffff)] border-r border-dashed border-[var(--border,rgba(6,35,20,0.15))] h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-dashed border-[#062314]/12 bg-white/85 px-4 backdrop-blur-md lg:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="lg:hidden dashed-box p-1.5 text-[#062314] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="truncate font-mono text-xs text-[#062314]/70">
              {breadcrumb}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {onOpenCommand && (
              <button
                type="button"
                onClick={onOpenCommand}
                className="hidden sm:inline-flex h-8 items-center gap-2 dashed-box bg-[#fafbf9] px-3 font-mono text-xs text-[#062314]/60 hover:border-[#118d4f] cursor-pointer"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Search...</span>
                <kbd className="bg-[#062314]/[0.06] px-1 text-[10px]">⌘K</kbd>
              </button>
            )}
            {topRightAction}
          </div>
        </header>

        <main id="main-content" className="flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
