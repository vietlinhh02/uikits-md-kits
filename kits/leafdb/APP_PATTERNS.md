# APP_PATTERNS.md — Leafdb Full-Stack Application Blueprints (v2.2.0)

**Purpose:** Every surface of a cloud document database and vector search platform—from evergreen-slate marketing hero bands to live JSON aggregation pipeline studios, sharded cluster topology monitors, settings that visibly mutate target workspace panes, technical docs, 3-tier pricing calculators, authentication, schema/index forms, and full feedback states—MUST follow these **11 Leafdb blueprints** bound strictly to semantic CSS custom properties (`var(--background)`, `var(--app-bg)`, `var(--surface)`, `var(--lf-gutter)`, `var(--lf-chrome)`, `var(--lf-code-bg)`, `var(--popover)`, `var(--secondary)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`, `var(--accent)`, `var(--highlight)`, `var(--success)`, `var(--warning)`, `var(--destructive)`, `var(--border)`, `var(--input)`, and `var(--chart-1)`–`var(--chart-5)`).

---

## 1. Landing Page (`/` — Deep Evergreen-Slate Canopy Hero & Platform Showcase)

- **Top Navigation (`64px` sticky evergreen bar)**: `.lf-chrome` holding the Leafdb `Leaf` emblem left, 4 terse navigation items (`Platform`, `Pipelines`, `Docs`, `Pricing`), and right pill controls (`Sign in` quiet text button + `Start Free` `.lf-btn-primary` spring-leaf pill).
- **Hero Canopy Stage (`.lf-canopy-stage py-20 lg:py-24 border-b border-[var(--border)]`)**:
  - Eyebrow: `lf-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]` (`DOCUMENT DATABASE & VECTOR SEARCH · V2.2`).
  - Headline: `lf-display text-[clamp(40px,5.2vw,72px)]` `Instrument Serif` (`One document canopy for *real-time* AI data`).
  - Subtitle: `text-[17px] leading-[1.55] text-[var(--lf-ink-secondary)] max-w-2xl`.
  - Dual Pill CTAs: `.lf-btn-primary px-6 py-2.5 text-[14px]` (`Start free cluster`) + `.lf-btn-outline px-6 py-2.5 text-[14px]` (`Inspect pipelines`).
  - Hero Embedded Terminal Showcase: Full-width `.lf-card` framing an interactive `<AggregationPipelineCard />` directly beneath the headline row.
- **Capability & Topology Bands**: Below-the-fold sections alternate crisp `.lf-card` feature grids, `<ClusterTopologyGrid />`, and 3-tier deployment cards wrapped in `<ScrollReveal delayMs={0..200}>`.

---

## 2. Document Database Studio Shell (`templates/DocumentDbShell.tsx`)

- **Shell Architecture**: Mount `<DocumentDbShell />` (`min-h-screen flex flex-col bg-[var(--background)]`) with first-focusable `<a href="#main-content">Skip to content</a>`, `52px` sticky `.lf-chrome` studio header, `240px` collapsible left rail (`bg-[var(--app-bg)] border-r border-[var(--border)]`) listing Collections, Aggregation Pipelines, Vector Indexes, Cluster Topology, Access & VPC, and Settings, independently scrollable `<main id="main-content">`, and optional `340px` right Document Inspector drawer (`.lf-drawer-slide`).
- **Mobile Drawer Behavior**: Below `1024px`, the left rail collapses into a slide-over drawer (`role="dialog" aria-modal="true"`) with `Escape` and backdrop dismissal restoring keyboard focus to the opening menu trigger.
- **Cluster KPI Strip**: 4-column `.lf-card` telemetry strip (`grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4`) rendering `Ops / sec`, `p95 Read Latency`, `Vector Recall@10`, and `Active Connections` in `lf-mono text-[26px] tabular-nums` paired with `<Sparkline series={1..4} />`.
- **Global Command Palette (`⌘K`)**: Connect global `Cmd/Ctrl+K` and topbar Jump pill to `<CommandPalette />` (`.lf-drawer-slide`, `ArrowUp`/`ArrowDown`, `Enter`, nested `Escape` clearing filter text before closing).

---

## 3. Distributed Cluster & Replica Queue (`/clusters` — `templates/ClusterTopologyGrid.tsx`)

- **Filter Toolbar**: `flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border)] bg-[var(--lf-gutter)] px-4 py-3` with pill status filters (`All`, `Healthy`, `Indexing`, `Rebalancing`, `Degraded`), live search (`Filter shard ID, region, or collection...`), and single `.lf-btn-primary` `Rebalance Shards` pill.
- **Shard Topology Grid**: Responsive `grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-4` rendering `.lf-card` shard tiles displaying:
  - Shard ID & cloud region (`shard-us-01 · us-east-1`, `lf-mono text-xs text-[var(--accent)]`),
  - Primary / Secondary replica set roster (`3-node RS · Primary active`) with live `.lf-leaf-pulse` beacon,
  - Calibrated storage & memory meters (`.lf-shard-bar`) with right-aligned `tabular-nums` capacity (`64.2 / 128 GB`),
  - `p95` latency (`4.2 ms`), throughput (`18,420 ops/s`), and `<StatusBadge compact />`.
- **Footer Summary Bar**: `border-t border-[var(--border)] bg-[var(--lf-gutter)] px-4 py-2.5 lf-mono text-[11px] tabular-nums` summarizing total ops/sec, active replicas, and vector index synchronization.

---

## 4. Pipeline Workbench & Node Detail (`/pipelines/[id]` & `/clusters/[shardId]`)

- **Aggregation Pipeline Studio (`templates/AggregationPipelineCard.tsx`)**: Switch between saved pipelines (`semantic_catalog_rank`, `revenue_cohort_rollup`, `audit_session_trace`), add or toggle stages (`$vectorSearch`, `$match`, `$group`, `$project`, `$sort`, `$lookup`), edit JSON stage syntax inside the dark evergreen `var(--lf-code-bg)` editor with line numbers, press `Cmd/Ctrl+Enter` or `Run Pipeline` (triggering `.lf-pipe-flow`), and inspect results across interactive expandable `Documents` (`.lf-doc-expand`), `Raw JSON`, and `Explain Stats` tabs.
- **Node Telemetry Inspector Drawer**: Clicking `Inspect Node` on any shard inside `<ClusterTopologyGrid />` slides open `.lf-drawer-slide` showing oplog retention window, replica lag in ms, active vector index memory, scrollable monospace replica diagnostics in `var(--lf-code-bg)`, and an interactive `Step Down Primary` action with confirmation feedback.

---

## 5. Cluster Settings Affecting Target Screens (`/settings`)

- **Two-Column Settings Grid**: Sticky `208px` left category rail (`Cluster Profile`, `Read Preference`, `Vector Indexes`, `VPC & IP Access`, `Snapshots & Alerts`) paired with stacked `.lf-card p-5` preference panels.
- **Observable Cross-Screen Persistence**: Saving settings MUST visibly affect target studio screens:
  - Updating **Cluster Name** or **Deployment Tier (`Dedicated M40` / `Serverless`)** updates `<DocumentDbShell />` topbar title and tier pill live.
  - Adjusting **Slow Query Threshold (`ms`)** updates slow-pipeline warning badges inside `<AggregationPipelineCard />`.
  - Toggling **Strict Schema Validation** switches the collection guard chip inside `<DocumentDbShell />` and `<AggregationPipelineCard />` to `STRICT JSON`.
  - Switching **Theme Polarity (`Dark` / `Light`)** flips `data-theme` seamlessly across every canopy card, JSON well, shard meter, and sparkline.
- **Danger Zone**: `rounded-[var(--radius)] border p-4` washed with `var(--lf-coral-wash)` and `var(--lf-coral-border)`, requiring exact cluster slug entry before enabling the destructive pill (`bg-[var(--destructive)] text-[var(--destructive-foreground)] rounded-full`).

---

## 6. Developer Docs & Query Reference (`/docs`)

- **Three-Column Docs Layout**: Sticky `232px` left guide rail (`Quickstart`, `Document Model`, `Aggregation Stages`, `Vector Search HNSW`, `Sharding & Replicas`), centered `max-w-[760px]` reading column (`px-8 py-8`), and `200px` right `"On this page"` outline (`aria-current="location"`).
- **Multi-Driver Code Blocks**: `rounded-[var(--radius)] border border-[var(--lf-code-border)] bg-[var(--lf-code-bg)] text-[var(--lf-code-foreground)]` with driver tabs (`Shell`, `TypeScript`, `Python`, `Go`) and accessible `"Copied"` confirmation (`aria-live="polite"`, `1.8s`).
- **Learning Catalog Cards**: 3-up `.lf-card` guide tiles featuring concise colored category tags (`--lf-violet` Vector AI, `--lf-orange` Search, `--lf-forest` Schema Design, `--lf-cyan` Sharding) with `Instrument Serif` section opener and `Start guide` link.

---

## 7. Pricing & 3-Tier Cluster Comparison (`/pricing`)

- **3-Tier Comparison Row**: `grid-cols-1 md:grid-cols-3 gap-6` showcasing `Free ($0/mo — 512 MB shared)`, `Flex (Featured — $0.08/hr auto-scaling)` highlighted with `var(--lf-forest-wash)`, `border-2 border-[var(--primary)]`, and deep forest `"Most Popular"` pill, and `Dedicated ($57+/mo — M10 to M200 isolated shards)`.
- **Deployment Switch & Estimator**: Top pill tab switcher (`Leafdb Cloud` / `Self-Managed`) plus an interactive `.lf-card p-5` cluster estimator with storage slider (`accent-[var(--primary)]`), region selector, and live monthly estimate in `lf-mono tabular-nums`, followed by a hairline-divided feature comparison table.

---

## 8. Authentication & Cloud Console Sign-In (`/login`, `/signup`)

- **Centered Evergreen Canopy Stage**: `min-h-screen flex items-center justify-center lf-canopy-stage px-4`.
- **Auth Card (`max-w-[420px] w-full lf-card p-7 space-y-5`)**:
  - Top spring-leaf `Leaf` mark (`h-9 w-9 rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)]`) paired with `Instrument Serif` heading (`Sign in to Leafdb Cloud`).
  - Enterprise SAML SSO & Passkey pill triggers (`.lf-btn-outline w-full py-2.5 text-[13px]`) using `@phosphor-icons/react` (`ShieldCheck`, `Key`) — zero single-letter placeholder icons.
  - Hairline divider (`or continue with work email`) + `8px`-radius email/password fields + full-width `.lf-btn-primary` submit pill.

---

## 9. Create Collection & Vector Index Form (`/indexes/new`)

- **Two-Column Schema Studio**: Left form pane (`Database & Collection`, `Index Type` [`Compound` / `Vector HNSW` / `Full-Text`], `Vector Dimensions` [`768` / `1536` / `3072`], `Similarity Metric` [`cosine` / `dotProduct` / `euclidean`], `Shard Key Field`) paired with a live generated JSON index definition in `var(--lf-code-bg)`.
- **Field & Validation Contract**:
  - Label: `block mb-1.5 lf-mono text-[11px] uppercase tracking-[0.06em] text-[var(--foreground)]`.
  - Input / Select / Textarea: `w-full rounded-[var(--radius)] border border-[var(--input)] bg-[var(--popover)] px-3.5 py-2.5 text-[14px] text-[var(--foreground)] placeholder:text-[var(--lf-faint)] outline-none focus:border-[var(--accent)]`.
  - Validation Error: `border-[var(--destructive)]` + `aria-invalid="true"` + `aria-describedby` + `lf-mono text-[11px] text-[var(--lf-coral-ink)]` diagnostic message.

---

## 10. Loading Skeletons, Empty States, Errors & Toasts

- **Loading**: Match final JSON tree and shard card geometry using `.lf-skeleton` blocks inside `.lf-card` (automatically pausing under `[data-offscreen="true"]`).
- **Empty**: Centered `BracketsCurly` or `HardDrives` icon (`32×32`, `opacity-60`), concise title (`No documents matched pipeline`), clear diagnostic copy, and one `.lf-btn-primary` recovery pill (`Load sample pipeline` / `Reset filters`).
- **Error**: `role="alert"` diagnostic banner washed with `var(--lf-coral-wash)` and `var(--lf-coral-border)`, monospace error code (`ERR_PIPELINE_STAGE · Invalid $vectorSearch numCandidates`), and single `.lf-btn-outline` `Retry pipeline` pill.
- **Toast Stack**: `fixed bottom-5 right-5 z-50 max-w-[360px] w-full` (`role="status" aria-live="polite"`) displaying `.lf-drawer-slide` cards with semantic status dot, concise summary, optional `Inspect` action, and `X` close button.

---

## 11. Deep Evergreen Multi-Column Footer

- **Layout**: `border-t border-[var(--border)] bg-[var(--lf-chrome)] text-[var(--lf-chrome-ink)] py-16` inside `max-w-[1280px] mx-auto px-5 lg:px-8`.
- **Link & Status Matrix**: 5 structured link columns (`Product`, `Document Engine`, `Vector & Search`, `Developers`, `Security & Trust`), paired with release notes email dispatch + `.lf-btn-primary` `Subscribe` pill, `<StatusBadge status="healthy" label="All Regions Operational" compact />`, and bottom legal strip citing `example.com`.
