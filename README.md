<p align="center">
  <img src="assets/hero-banner.png" alt="uikits.tech — Open UI Skill Registry · 18 Production Packs" width="100%" />
</p>

<h1 align="center">uikits-md / kits</h1>

<p align="center">
  <strong>Open-source UI Skill Packs for AI coding agents — ship real design, not slop.</strong><br />
  Complete design systems, motion choreography, multi-pane app patterns, W3C tokens, and React templates.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-09090b?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/UI_Skill_Packs-18-09090b?style=flat-square" alt="18 UI Skill Packs" />
  <img src="https://img.shields.io/badge/Accessibility-WCAG_2.2_AA%2B-09090b?style=flat-square" alt="WCAG 2.2 AA+" />
  <img src="https://img.shields.io/badge/Tokens-W3C_DTCG_%2B_CSS-09090b?style=flat-square" alt="W3C DTCG + CSS" />
  <a href="https://uikits.tech"><img src="https://img.shields.io/badge/Live_Preview-uikits.tech-09090b?style=flat-square" alt="uikits.tech" /></a>
</p>

---

## Why UI Skill Packs?

Most AI-generated interfaces converge on the same generic gradient cards and unstyled boilerplate. **UI Skill Packs** give your coding agent a structured, token-exact design contract (`SKILL.md`) so it builds cohesive landing pages, SaaS workspaces, dashboards, and interactive components on the first pass.

- **Zero-slop visual grammar** — Exact hex palettes, typography pairings, spacing scales, and surface hierarchy.
- **Motion & physics specs** — Explicit `cubic-bezier` curves, micro-interaction timings, and `prefers-reduced-motion` rules.
- **Full-app patterns** — Multi-pane `AppShell`, command palettes, data tables, billing views, and empty/error states.
- **Working React + Tailwind templates** — Drop-in `.tsx` reference implementations ready to adapt.

---

## Quickstart

### 1. Install via CLI (Recommended)

```bash
# Install a pack for all supported AI agents (Claude Code, Cursor, Codex, VS Code, Windsurf)
npx uikits-md@latest add canopy --platform all

# List all available packs
npx uikits-md@latest list

# Get an AI-tailored recommendation for your project
npx uikits-md@latest recommend "developer analytics dashboard"
```

### 2. Use via MCP Server

```bash
npx -y @uikits-md/mcp --registry ./kits
```

### 3. Manual / Direct Clone

Copy any folder from [`kits/`](./kits) into your project's `.agents/skills/` or `.claude/skills/` directory and point your agent to `SKILL.md`:

```text
Read kits/canopy/SKILL.md and follow DESIGN.md, MOTION.md, APP_PATTERNS.md, and tokens.css.
```

---

## All 18 Production UI Skill Packs

<p align="center">
  <img src="assets/kits-showcase.png" alt="18 Production UI Skill Packs Showcase" width="100%" />
</p>

| Pack | Name | Category | Typography | Files | Browse |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **`aether`** | Aether — Weightless Frontier | `ai-platform` | `Plus Jakarta Sans` + `JetBrains Mono` | 26 | [kits/aether](./kits/aether) |
| **`alabaster`** | Alabaster — Warm Editorial | `ai-editorial` | `Inter` + `JetBrains Mono` | 25 | [kits/alabaster](./kits/alabaster) |
| **`arcade`** | Arcade — Creator Commerce | `ecommerce-creators` | `Inter` + `Space Mono` | 26 | [kits/arcade](./kits/arcade) |
| **`beacon`** | Beacon — Glass Launcher | `developer-tool` | `Inter` + `JetBrains Mono` | 25 | [kits/beacon](./kits/beacon) |
| **`blitz`** | Blitz — Browser Game Portal | `gaming-arcade` | `Space Grotesk` + `JetBrains Mono` | 26 | [kits/blitz](./kits/blitz) |
| **`canopy`** | Canopy — Forest Technical | `devtools-ai` | `Geist` + `Geist Mono` | 26 | [kits/canopy](./kits/canopy) |
| **`canvas`** | Canvas — Multiplayer Studio | `design-tools` | `Inter` + `JetBrains Mono` | 26 | [kits/canvas](./kits/canvas) |
| **`chassis`** | Chassis — Industrial Hardware | `hardware-industrial` | `Space Grotesk` + `Space Mono` | 26 | [kits/chassis](./kits/chassis) |
| **`chrono`** | Chrono — Scheduling & Booking | `productivity-scheduling` | `Inter` + `JetBrains Mono` | 26 | [kits/chrono](./kits/chrono) |
| **`cipher`** | Cipher — Developer API Craft | `devtools-api` | `Inter` + `JetBrains Mono` | 26 | [kits/cipher](./kits/cipher) |
| **`estate`** | Estate — Real Estate & Property | `real-estate` | `Inter` + `JetBrains Mono` | 26 | [kits/estate](./kits/estate) |
| **`folio`** | Folio — Block Workspace | `productivity-docs` | `Inter` + `JetBrains Mono` | 26 | [kits/folio](./kits/folio) |
| **`kiosk`** | Kiosk — Commerce Platform | `ecommerce-platform` | `Inter` + `JetBrains Mono` | 26 | [kits/kiosk](./kits/kiosk) |
| **`ledger`** | Ledger — Fintech Studio | `fintech-api` | `Inter` + `JetBrains Mono` | 26 | [kits/ledger](./kits/ledger) |
| **`monolith`** | Monolith — Stark Cloud | `cloud-infra` | `Geist` + `Geist Mono` | 25 | [kits/monolith](./kits/monolith) |
| **`obsidian`** | Obsidian — Precision Workspace | `saas-workspace` | `Inter` + `JetBrains Mono` | 26 | [kits/obsidian](./kits/obsidian) |
| **`relay`** | Relay — AI Chatbot & Support | `ai-chatbot` | `Inter` + `JetBrains Mono` | 26 | [kits/relay](./kits/relay) |
| **`strata`** | Strata — Database Studio | `devtools-database` | `Inter` + `JetBrains Mono` | 26 | [kits/strata](./kits/strata) |

---

## Anatomy of a UI Skill Pack

<p align="center">
  <img src="assets/skill-anatomy.png" alt="Anatomy of a UI Skill Pack" width="100%" />
</p>

Every pack under [`kits/<id>/`](./kits) follows the same modular layout:

```text
kits/<pack-id>/
├── SKILL.md            # Agent entry contract & routing table
├── DESIGN.md           # Palette, typography, spacing & elevation rules
├── MOTION.md           # Timing curves, transitions & reduced-motion specs
├── APP_PATTERNS.md     # AppShell, dashboards, tables, command palettes
├── ASSETS.md           # Iconography & art-direction guidelines
├── ACCESSIBILITY.md    # WCAG 2.2 AA+ contrast, focus & keyboard rules
├── CHECKLIST.md        # Pre-flight anti-vibecode verification checklist
├── tokens.css          # CSS custom properties (light & dark)
├── tokens/tokens.json  # W3C DTCG machine-readable tokens
├── templates/          # Working React + Tailwind TSX components
├── meta.json           # Pack metadata, palette swatches & file manifest
└── lint.json           # Anti-vibecode linter rules
```

---

## Supported AI Coding Agents

Works out of the box with **Claude Code**, **Cursor**, **OpenAI Codex**, **Antigravity / VS Code**, **Windsurf**, **OpenCode**, and any **MCP-compatible** agent.

---

## License

All UI Skill Packs in this repository are open-sourced under the [MIT License](LICENSE).
When deploying commercially, replace sample brand names (e.g. `Northstar`, `Meridian`, `Canopy`) with your own product identity (see each pack's `NOTICE.md`).
