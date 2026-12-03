# APP_PATTERNS.md — Aether Multi-Surface & Directory Patterns

---

## 1. 4-Surface Agent Workspace Switcher (`AgentSurfaceSwitcher.tsx`)
- **Surface Tabs Row**: 4 equal-width `rounded-2xl` selector cards (`Desktop App`, `CLI Client`, `IDE Extensions`, `Programmatic SDK`) featuring a crisp icon box left, version/runtime pill (`v2.5+`, `agy · v1.2+`, `6 IDEs`, `Python`) top-right, and a `3px` active bottom accent bar.
- **Embedded Live Workspace Stage**: Below the selector cards sits a live DOM preview framed inside a `rounded-[24px]` container:
  - *Desktop App*: Split sidebar (`+ New Conversation`, `Conversation History`, `Scheduled Tasks`, `Projects`) + main stream (`Worked for 11s >`, inline code chips, structured action list, follow-up prompt).
  - *CLI Client*: Deep `#121317` terminal stage with live command transcript (`$ aether run "validate discount codes"`), streaming diff summary, and status pills.
  - *IDE Extensions*: Editor side-panel diff view showing inline diagnostics & multi-editor support chips.
  - *Programmatic SDK*: Typed async agent orchestration snippet with copy button and run latency badge.

## 2. Faceted Use-Case Directory (`UseCaseFilterGrid.tsx`)
- **Left Filter Rail (`w-64`)**: Rounded `24px` container holding grouped checkboxes (`Topics`, `Roles & Teams`), `Select all` link in `#3279f9`, and right-aligned `tabular-nums` facet counts.
- **Top Search Capsule**: Full-width `rounded-full` search input (`Search use cases...`) paired with live filtered result counter (`Showing X of Y use cases`).
- **3-Column Card Grid**: `rounded-[24px]` cards with top-left icon + top-right role label, `20px` medium heading, 3-line summary, and bottom `#eff2f7` / `#212226` pill tags.

## 3. 4-Tier Journey Pricing Grid (`PlanTierGrid.tsx`)
- **Billing Control**: A pill button changes the sample monthly and annual prices; clearly label example data.
- **4-Column Tier Cards**: four example plans highlighted with a luminous `#3279f9` rim and subtle top sky wash, and a custom plan with a secondary action. Pass `onSelectPlan` to connect the CTAs.

## 4. Loading, Empty & Error States
- **Loading**: Pill-and-card shimmer skeletons matching `24px` card heights (`bg-[var(--muted)] animate-pulse`).
- **Empty**: Centered `24px` surface frame (`No matching use cases for "query"`) with `Reset all filters` pill button.
- **Error**: Crisp semantic alert banner (`#d93025` light / `#f28b82` dark) with `Retry sync` pill trigger.
