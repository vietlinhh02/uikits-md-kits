# DESIGN.md — Beacon Glass Launcher Visual System

*A current multi-page audit observed an `rgb(7, 8, 10)` homepage canvas, centered `Inter` headline and diagonal crimson artwork. At 1440px the headline measured `64px`, weight `600`, tracking `-1.28px`; at 390px it measured `36px`. The public homepage remained dark under dark-mode emulation; the kit’s light theme is an adaptation, not an observed automatic switch.*

---

## 1. Color Matrix

| Role | Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| **Obsidian Ground** | `--rc-bg` | `#07080a` | Primary page canvas |
| **Solid Panel Surface** | `--rc-surface` | `#111215` | macOS bezel frames, code/shortcut settings panels |
| **Frosted Glass Panel** | `--rc-surface-glass` | `rgba(20, 21, 26, 0.78)` | Floating navbar capsule, launcher overlay, extension cards |
| **Active Row Surface** | `--rc-surface-active` | `rgba(255, 255, 255, 0.12)` | Selected command palette item highlight |
| **Primary Ink** | `--rc-ink` | `#ffffff` | Hero H1, active command titles, bright Download CTA text (`#07080a` on white pill) |
| **Muted Text** | `--rc-ink-muted` | `#a1a1aa` | Hero subtitle, command descriptions, key labels |
| **Faint Text** | `--rc-ink-faint` | `#71717a` | Section labels (`Today`), macOS hardware footnote |
| **Specular Hairline** | `--rc-border` | `rgba(255, 255, 255, 0.10)` | Universal `1px` glass border |
| **Top Rim Catchlight** | `--rc-border-top` | `rgba(255, 255, 255, 0.18)` | Crisp top inner highlight on frosted glass modals |
| **Beacon Crimson** | `--rc-crimson` | `#ff6363` | Signature diagonal light beams, Beacon icon, error/swatch highlights |
| **Utility Blue** | `--rc-blue` | `#58a6ff` | AI/cloud integration chips & focus borders |
| **Verified Mint** | `--rc-mint` | `#59d499` | Installed badges, color swatches, sync health |

---

## 2. Typography Architecture

- **Primary UI & Display**: `Inter` (`--font-inter`)
  - Hero H1: `clamp(36px, 4.8vw, 64px)`, `font-weight: 600`, `line-height: 1`, `letter-spacing: -0.02em`, `font-feature-settings: "liga" 0, "ss02", "ss08"`.
  - Section H2: `24px`–`36px`, `font-weight: 500`, `letter-spacing: -0.025em`.
  - Command Title: `13.5px`–`14px`, `font-weight: 500`, `#ffffff`.
- **Technical Monospace**: `JetBrains Mono` (`--font-jetbrains-mono`)
  - Mandatory for `.rc-kbd` keycaps (`⌥ Space`, `⌘ K`), Homebrew hints (`brew install --cask beacon`), hex color swatches (`#FF6363`, `#59D499`), and timestamps.

---

## 3. Glass & Bezel Craft

1. **Floating Nav Capsule**: `rounded-2xl border border-white/10 bg-[#0d0e12]/80 backdrop-blur-xl px-4 py-2.5` with crimson geometric diamond logo left and pure white `rounded-xl` `Download` pill right.
2. **Launcher Split Inspector**: Top command input -> subtle `1px solid rgba(255,255,255,0.08)` divider -> left scrollable command list (`#FF6363`, extensions, scripts) + right live detail stage -> compact footer shortcut bar.
