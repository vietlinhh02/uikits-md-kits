# DESIGN.md — Relay — AI Chatbot & Support (v2.1.0)

Omnichannel AI support system combining `#ffffff` / `#fcfcfd` crisp cards (`#242f47` slate typography, `#d9dbe6` hairlines) with `#030d26` midnight status headers, `#0d66e9` electric support blue pills, `rgba(25,114,245,0.05)` AI washes, and `0 3px 6px rgba(16,24,40,0.05)` subtle card elevation.

---

## 1. Complete Color Token Matrix & Light/Dark Pairings

| Token | Light Mode (Default) | Dark Mode (`.dark`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#ffffff` | `#0b1120` | Primary conversation stage & docs canvas |
| `--surface` | `#fcfcfd` | `#131b2e` | Sidebar inbox list, composer tray, & KB filters |
| `--rl-surface-navy` | `#030d26` | `#030d26` | Top announcement strip & ticket escalation bar |
| `--foreground` | `#242f47` | `#f1f5f9` | Support prose, ticket subjects, & headers (`13.4:1` AAA) |
| `--muted-foreground` | `#5b677d` (`#344055` strong) | `#94a3b8` | Message timestamps, SLA timers, URL previews |
| `--primary` / `--accent` | `#0d66e9` | `#3b82f6` | Sent agent replies, primary trial CTA, focus rings |
| `--highlight` | `#22c55e` | `#34d399` | `"Resolved"` badges, indexed docs, online indicators |
| `--rl-blue-tint` | `rgba(25,114,245,0.05)` | `rgba(59,130,246,0.14)` | AI copilot draft bubble wash & active palette item |
| `--destructive` | `#ef4444` | `#f87171` | Failed webhook/sync alerts, breached SLA timers |
| `--border` | `#d9dbe6` | `rgba(241,245,249,0.14)` | Crisp hairlines around message cards & panes |

---

## 2. Gradients, Rings & Radii Grammar

- **Electric Sky Action Gradient (`--rl-accent-gradient`)**: `linear-gradient(180deg, #68a9f7 0%, #3770ec 100%)`
- **Halo Button Shadow (`--rl-shadow-halo`)**: `0 0 0 2px rgba(25, 114, 245, 0.14), 0 0 0 1px #fcfcfd`
- **Card Elevation (`--rl-shadow-card`)**: `0 3px 6px rgba(16, 24, 40, 0.05), 0 0 0 1px #d9dbe6`
- **Empirically Observed Radii**: `8px` composer inputs · `12px` inbox & message cards · `18px`–`24px` hero containers · `9999px` workflow & CTA pills.

---

## 3. Typography Scale (`Inter` + `JetBrains Mono`)

| Role | Size (Mobile → Desktop) | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `32px` → `48px` | `400`–`600` | `-0.02em` | Clear approachable headline above dot-sky stage |
| **Section H2** | `26px` → `38px`–`46px` | `400` | `-0.02em` (`-1px` @ `46px`) | Concise 4-step workflow headers |
| **Thread Title** | `14px` → `16px` | `600` | `-0.01em` | Ticket ID + customer context |
| **Chat Message Copy** | `13px` → `14px` | `400` | `0em` / `1.5` | Crisp scannable 2–3 line bubbles |
| **SLA & Confidence Mono** | `10.5px` → `11px` | `500`/`600` | `0em` | Mandatory `font-mono tabular-nums` |

---

## 4. Card Archetypes & WCAG Contrast

- **AI Copilot Thread (`templates/AiSupportCopilotThread.tsx`)**: Macro quick-insert pills, customer vs AI vs agent bubbles, midnight resolution header.
- **Knowledge Base Sources (`templates/KnowledgeBaseSources.tsx`)**: Grounding URLs, confidence slider (`50%`–`95%`), and instant `"Re-index"`.
- **Contrast Verified**: `#242f47` on `#ffffff` (**13.4:1 AAA**), `#ffffff` on `#0d66e9` (**5.2:1 AA**).
