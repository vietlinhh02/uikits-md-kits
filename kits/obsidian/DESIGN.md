# DESIGN.md — Obsidian: Obsidian Precision

Comprehensive design grammar derived from live inspection of `https://example.com/`.

## 1. Color Matrix & Surface Ladder

Obsidian achieves crisp depth on dark screens using subtle luminance steps and `1px` moonlit hairlines.

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--ln-bg` | `#08090a` | Foundational obsidian page canvas |
| `--ln-surface-1` | `#0f1011` | Workspace sidebar rail, inspector rail, feature cards |
| `--ln-surface-2` | `#141516` | Hover rows, dropdown containers, secondary buttons |
| `--ln-surface-3` | `#191a1b` | Active selected list item, inline code chips, inputs |
| `--ln-surface-4` | `#222326` | Keycap badges (`⌘K`, `ESC`), pressed button states |
| `--ln-ink` | `#f7f8f8` | Luminous primary headings & titles |
| `--ln-muted` | `#8a8f98` | Metadata, nav links, timestamps, activity text |
| `--ln-faint` | `#62666d` | Inline placeholders, section sublabels |
| `--ln-accent` | `#5e6ad2` | Workspace primary CTA (`New issue`), active focus ring |
| `--ln-highlight` | `#828fff` | Interactive link highlights (`Revert`), hover indicators |
| `--ln-amber` | `#f2c94c` | In-progress status ring |
| `--ln-green` | `#4cb782` | SLA healthy / completed metric indicator |
| `--ln-red` | `#eb5757` | Urgent priority & error state border tint |
| `--ln-border` | `rgba(255,255,255,0.08)` | Moonlit `1px` structural border |

---

## 2. Typography Scale & OpenType Rules

- **Sans Family**: `"Inter Variable", Inter, -apple-system, BlinkMacSystemFont, sans-serif`
  Enable `font-feature-settings: "cv01" 1, "ss03" 1;` on `.ln-root`.
- **Mono Family**: `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace`

| Role | Size | Weight | Tracking | Line Height |
| :--- | :--- | :--- | :--- | :--- |
| Hero Display (`h1`) | `clamp(36px, 5vw, 64px)` | `510` | `-0.03em` | `1.08` |
| Section Display (`h2`) | `clamp(26px, 3vw, 40px)` | `510` | `-0.025em` | `1.15` |
| App Header / Card Title | `14px`–`16px` | `510` | `-0.015em` | `1.35` |
| Dense Table Row | `13px` | `500` | `0em` | `1.4` |
| Issue Keys & Shortcut Badges | `11px`–`12px` | `500` (`tabular-nums`) | `0.02em` | `1.2` |

---

## 3. Borders, Radii & Spacing Grid

- **4px Base Grid**: Dense app chrome uses `8px`, `12px`, `16px` spacing; marketing sections breathe with `72px`–`112px` vertical rhythm (`max-w-[1200px]`).
- **Border Radii**:
  - Hero marketing `Sign up` pill: `9999px` (`bg-white text-[#08090a]`).
  - Workspace showcase container: `10px` (`border: 1px solid rgba(255,255,255,0.08)`).
  - App buttons, inputs, modals & rows: `5px`–`8px`.
  - Inline keycaps (`⌘K`, `ESC`): `4px`.

---

## 4. WCAG Contrast Pairs

| Pair | Ratio | Standard |
| :--- | :--- | :--- |
| `#f7f8f8` on `#08090a` | **18.9:1** | WCAG AAA |
| `#8a8f98` on `#0f1011` | **5.8:1** | WCAG AA |
| `#08090a` on `#ffffff` (`Sign up`) | **19.9:1** | WCAG AAA |
| `#ffffff` on `#5e6ad2` (`New issue`) | **4.7:1** | WCAG AA |
