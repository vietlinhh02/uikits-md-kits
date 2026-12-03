# APP_PATTERNS.md — Full Obsidian-Style SaaS & Marketing Surfaces (v2.1.0)

## 1. Three-Pane Workspace (`templates/WorkspaceShell.tsx`)
- **Token-Driven Light & Dark Parity**: Uses `var(--surface)`, `var(--card)`, `var(--secondary)`, `var(--muted)`, `var(--border)`, and `var(--foreground)` throughout so `[data-theme="light"]` / `.light` toggles cleanly without hardcoded dark hexes.
- **Left Navigation Rail (`232px` desktop, slide drawer `< 1024px`)**: Workspace switcher (`Northstar Core`), Search trigger (`⌘K`), primary links (`Inbox`, `My Issues`, `Active Cycle`, `Projects`, `Settings`).
- **Center Context Header (`44px`)**: Breadcrumb/title and single primary `#5e6ad2` button (`+ New issue`).

## 2. Command Palette (`templates/CommandPalette.tsx`)
- Triggered by `⌘K` / `Ctrl+K` or top-rail Search icon.
- Token-driven `var(--popover)` container (`max-w-[540px]`) over `bg-black/60 backdrop-blur-xs`, with `ArrowUp`/`ArrowDown`/`Enter`/`Escape` navigation.

## 3. Four-Column Hairline-Divided Pricing (`templates/PricingColumns.tsx`)
- `divide-y` / `divide-x` hairline columns (four project-defined sample tiers) without an enclosing card border, with interactive **`Billed yearly` `#5e6ad2` pill switch**, checkmarked feature lists, and highlighted tier primary white pill + secondary `#2e2e32` `Contact sales` pill.

## 4. Filterable Customer Editorial Grid (`templates/CustomerEditorialGrid.tsx`)
- Horizontal filter tabs (`Featured`, `SaaS`, `AI`, `Fintech`, `Enterprise`) driving a 3-column grid of `16:9` monochrome/accent case study cards with centered geometric brand marks and `.ln-arrow-cta` links.

## 5. Complete App States (`Ready`, `Loading`, `Empty`, `Error`)
- **Loading**: Subtle `var(--muted)` pulse skeleton rows matching `40px` row rhythm.
- **Empty Queue**: Centered faint icon (`Layers`), calm line (`Inbox zero achieved`), and `Create Issue (C)` CTA.
- **Error Callout**: `#eb5757/10` background + `#eb5757/35` border + single `Retry Sync` button.
