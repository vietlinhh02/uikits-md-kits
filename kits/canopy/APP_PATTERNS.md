# APP_PATTERNS.md — Canopy Full-Stack App UI Specification (v1.1.0)

**Purpose:** Landing pages are only 15% of a real software product. When building dashboards, internal tools, multi-page SaaS workspaces, auth flows, CRUD consoles, or documentation portals, apply these **11 Forest Technical UI blueprints** so the entire application shares one unmistakable visual grammar.

---

## 1. AppShell (Collapsible Sidebar + Mobile Drawer + Frosted Topbar)
Use drop-in `templates/AppShell.tsx` or follow this exact layout:
- **Outer Shell**: `min-h-screen bg-[#fafbf9] text-[#062314] flex`
- **Desktop Sidebar (`w-60 shrink-0`)**:
  - `hidden lg:flex flex-col border-r border-dashed border-[#062314]/15 bg-white`
  - Top Brand Strip: `h-14 px-4 flex items-center justify-between border-b border-dashed border-[#062314]/15`
  - Nav Section Group Label: `px-3 pt-4 pb-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#062314]/45`
  - Nav Item (default): `flex items-center gap-2.5 px-3 py-2 text-[13px] text-[#062314]/70 hover:bg-[#062314]/[0.04] hover:text-[#062314] transition-colors`
  - Nav Item (active): `flex items-center gap-2.5 px-3 py-2 text-[13px] font-medium bg-[#1be480]/20 text-[#062314] border-l-2 border-[#118d4f]`
  - Bottom Workspace Card: `m-3 p-3 dashed-box bg-[#f6fbf8]` showing workspace name + live status dot (`h-1.5 w-1.5 rounded-full bg-[#118d4f]`).
- **Mobile Sidebar Drawer**: Triggered by hamburger button in topbar (`lg:hidden`), slides over `bg-[#062314]/45 backdrop-blur-xs` and closes on `Esc` or backdrop click.
- **Sticky Frosted Topbar**: `sticky top-0 z-20 h-14 flex items-center justify-between gap-4 border-b border-dashed border-[#062314]/12 bg-white/85 backdrop-blur-md px-4 lg:px-6`.
  - Left: Monospace breadcrumb (`workspace / repositories / core-api`).
  - Right: `⌘K` search button + live status indicator + primary `#062314` action CTA.

---

## 2. Command Palette (`⌘K` / `Ctrl+K`)
- Triggered by global `keydown` (`(e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k"`).
- Container: `fixed inset-0 z-50 flex items-start justify-center pt-[14vh] bg-[#062314]/45 backdrop-blur-sm p-4`.
- Dialog: `w-full max-w-lg bg-white corner-brackets-green border border-[#062314]/15 shadow-2xl overflow-hidden`.
- Search Input: `w-full h-12 px-4 border-b border-dashed border-[#062314]/15 font-mono text-sm text-[#062314] placeholder:text-[#062314]/40 focus:outline-none`.
- Result Groups: `Navigation`, `Repositories`, `Quick Actions` — active keyboard-selected row uses `bg-[#1be480]/20 text-[#062314]`.

---

## 3. KPI & Telemetry Metric Strip
Use `MetricCard` from `templates/StatusBadge.tsx`:
- Grid: `grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4`.
- Default card: `bg-white dashed-box p-5`.
- Featured / primary metric card: `bg-[#f6fbf8] corner-brackets-green border border-[#062314]/10 p-5`.
- Structure:
  - Label: `font-mono text-[10.5px] uppercase tracking-[0.10em] text-[#062314]/55`
  - Value: `font-mono text-[28px] font-medium tabular-nums tracking-tight text-[#062314]`
  - Delta chip:
    - Positive: `bg-[#1be480]/25 text-[#118d4f] font-mono text-[11px] px-1.5 py-0.5`
    - Warning/Negative: `bg-[#b3402a]/12 text-[#b3402a] font-mono text-[11px] px-1.5 py-0.5`
  - Optional subtext: `mt-2 text-xs text-[#062314]/55`.

---

## 4. Filterable Data Table & Pagination
- **Toolbar**: `flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#062314]/12 px-4 py-3 bg-white`.
  - Filter tabs: `px-2.5 py-1 font-mono text-[11px] uppercase` (`bg-[#062314] text-white` active vs `text-[#062314]/65 hover:bg-[#062314]/[0.05]`).
  - Search box: `h-8 dashed-box bg-[#fafbf9] pl-8 pr-3 font-mono text-xs`.
- **Table**:
  - Wrapper: `bg-white dashed-box overflow-x-auto`.
  - `<thead>`: `border-b border-dashed border-[#062314]/15 bg-[#062314]/[0.02] font-mono text-[10.5px] uppercase tracking-wider text-[#062314]/55`.
  - `<tbody>`: `tr` has `border-b border-dashed border-[#062314]/10 last:border-b-0 hover:bg-[#1be480]/[0.04] transition-colors`.
  - Numeric/ID/date columns: `font-mono text-xs tabular-nums text-right`.
- **Pagination Bar**: `flex items-center justify-between border-t border-dashed border-[#062314]/12 px-4 py-2.5 font-mono text-xs text-[#062314]/60` with `Prev` / `Next` `.dashed-box` buttons.

---

## 5. Forms, Inputs, Checkboxes, Toggles & Validation
- **Text / Email / Select / Textarea**:
  `w-full rounded-[2px] border border-dashed border-[#062314]/20 bg-white px-3 py-2 text-sm text-[#062314] placeholder:text-[#062314]/35 focus:border-solid focus:border-[#118d4f] focus:outline-none`
- **Field Label**: `block font-mono text-xs font-medium text-[#062314]/80 mb-1.5`
- **Helper Text**: `mt-1 text-xs text-[#062314]/55`
- **Validation Error**:
  - Input modifier: `border-solid border-[#b3402a] bg-[#b3402a]/[0.03]`
  - Message: `mt-1 font-mono text-[11px] text-[#b3402a]`
- **Checkbox**: `h-4 w-4 rounded-[2px] border border-[#062314]/30 accent-[#118d4f]`
- **Toggle Switch**: Sharp rectangular track (`h-5 w-9 rounded-[2px] p-0.5`, `bg-[#118d4f]` on / `bg-[#062314]/15` off) with crisp square thumb (`h-4 w-4 bg-white`).
- **Secret / API Key Copy Row**: `flex items-center justify-between bg-[#062314] px-3 py-2 font-mono text-xs text-white` with copy button (`text-[#4dea9c]`) showing `"Copied!"` for `1.8s`.

---

## 6. Modals & Slide-Over Detail Drawers
- **Modal**:
  - Backdrop: `fixed inset-0 z-50 flex items-center justify-center bg-[#062314]/50 backdrop-blur-sm p-4`
  - Panel: `relative w-full max-w-md bg-white p-6 corner-brackets-green border border-[#062314]/12 shadow-2xl`
  - Close behavior: MUST close on `Escape` key, close `×` button, and backdrop click.
- **Slide-Over Detail Drawer**:
  - `fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white border-l border-dashed border-[#062314]/20 shadow-2xl flex flex-col`
  - Sticky header (`h-14 border-b border-dashed border-[#062314]/15 px-6 flex items-center justify-between`) + scrollable body + sticky action footer.

---

## 7. Authentication Screens (`/login`, `/signup`, `/magic-link`)
- **Desktop Split Layout (`grid-cols-1 lg:grid-cols-2 min-h-screen`)**:
  - **Left Brand Panel**: Uses `.hero-bg-layer` + `.hero-noise-layer` inside `#062314`/`#118d4f` container, displaying brand mark, stacked `.hero-line` headline, and 1 concise `.dashed-box` customer proof card (`"18 ms p95 query · 99.94% indexed"`).
  - **Right Form Panel**: Pure `#ffffff` canvas centered `max-w-sm w-full` inside `.corner-brackets-ink p-7`:
    - Eyebrow tag (`Cloud Console` / `Start Free`)
    - OAuth buttons: `dashed-box w-full py-2.5 flex items-center justify-center gap-2 text-sm font-medium hover:border-[#118d4f]` (`Continue with GitHub`, `Continue with Google`)
    - Dashed `or` divider
    - Work email + password/magic-link form with `#062314` primary submit.

---

## 8. Settings, Team & Billing Console
- **2-Column Layout**: Left sticky vertical section nav (`w-48`, active item `bg-[#1be480]/20 border-l-2 border-[#118d4f]`) + Right stacked `.dashed-box bg-white p-6` cards (`General`, `Connected Repos`, `MCP & OAuth Tokens`, `Usage & Plan`).
- **Danger Zone Card**: `border border-dashed border-[#b3402a]/45 bg-[#b3402a]/[0.03] p-6` with `#b3402a` destructive action button and typed confirmation input before deletion.

---

## 9. AI Chat / Ask Drawer Panel
- Floating bottom-center ask bar (`max-w-[332px] dashed-box bg-white/90 backdrop-blur-xl`) hidden on Hero top (`scrollY <= 420`) and revealed below the fold.
- Submitting opens an inline `.corner-brackets-green` answer card above the bar citing exact file/line paths (`font-mono text-[11px] text-[#118d4f]`).

---

## 10. Loading Skeletons, Empty States & Error Banners
- **Loading Skeleton**: Never use round pulsing pills; use sharp `.skeleton-shimmer` blocks inside `.dashed-box` rows matching final table/card geometry.
- **Empty State**: `dashed-box bg-white p-10 text-center flex flex-col items-center`:
  - `48×48` dashed wireframe icon/SVG (`text-[#118d4f]`)
  - `font-mono text-sm font-medium text-[#062314]` title
  - 1-line explanation + solid `#062314` primary CTA (`Connect your first repository`).
- **Error Banner**: `border border-dashed border-[#b3402a]/45 bg-[#b3402a]/[0.05] p-4 flex items-center justify-between gap-4` with witness text and `.dashed-box` `Retry` button.

---

## 11. Toast Notification System
- Fixed bottom-right (`bottom-5 right-5 z-50`): `bg-[#062314] text-white px-4 py-3 font-mono text-xs shadow-xl border border-white/15 flex items-center gap-2.5`.
- Status indicator dot: `#4dea9c` (success), `#fbbf24` (warning), `#ff6b52` (error). Auto-dismisses after `2.8s` with manual `×` close button.
