# DESIGN.md — Canvas — Multiplayer Studio (v2.1.0)

A five-page marketing audit observed a `72px` / `400` headline at 1440px and `44px` at 390px, presented in a central interactive stage above large media panels. The stage in the capture was still animating, so verify its final state separately before reproducing details. The dark editor palette below is a kit choice, not evidence of automatic marketing-site dark mode.

Crisp `#ffffff` multiplayer design studio featuring a subtle violet/lime radial ambient mesh (`--cv-mesh-ambient`), `inset 0 0 0 1px` artboard hairlines, `0 24px 70px rgba(0,0,0,0.1)` floating stage shadow, `400`-weight `-0.02em` hero display typography (`"kern" 1`), and `#1e1e1e` dark editor workspace.

---

## 1. Complete Color Token Matrix & Light/Dark Pairings

| Token | Light Mode (Default) | Dark Mode (`.dark`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#ffffff` | `#1e1e1e` | Primary gallery backdrop / dark studio workspace |
| `--surface` | `#f5f5f5` | `#252526` | Layer rails, property inspector panels, headers |
| `--cv-surface-stage` | `#fafafa` | `#181818` | Bounded canvas viewport beneath floating artboards |
| `--foreground` | `#111111` | `#ffffff` | Display headings, layer titles, tool icons (`18.8:1` AAA) |
| `--muted-foreground` | `#555555` | `#a1a1aa` | Property labels (`W`/`H`/`gap`), secondary nav |
| `--primary` / `--accent` | `#0d99ff` | `#0d99ff` | Active selection outlines, primary editor CTA, focus rings |
| `--highlight` | `#a259ff` | `#a259ff` | Collaborator cursor badges & component variants |
| `--cv-green` | `#14ae5c` | `#34d399` | Published token indicators & valid sync status |
| `--destructive` | `#f24e1e` | `#ff6b4a` | Sync conflicts, destructive vector actions, validation |
| `--border` | `rgba(17,17,17,0.14)` | `rgba(255,255,255,0.14)` | Artboard frames & tool chrome separators |

---

## 2. Ambient Mesh, Hairlines & Radii Grammar

- **Ambient Mesh Backdrop (`--cv-mesh-ambient`)**:
  `radial-gradient(circle at 20% 80%, rgba(77,73,252,0.125) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(228,255,151,0.082) 0%, transparent 50%)`
- **Frame Outline (`--cv-inset-frame`)**: `inset 0 0 0 1px rgba(0, 0, 0, 0.16)` light / `inset 0 0 0 1px rgba(255, 255, 255, 0.14)` dark.
- **Card Elevation (`--cv-shadow-card`)**: `0 4px 32px rgba(0, 0, 0, 0.1)`.
- **Stage Elevation (`--cv-shadow-stage`)**: `0 24px 70px rgba(0, 0, 0, 0.1)`.
- **Observed Radii**: `2px` pixel handles · `4px` chips · `8px` buttons & inspector inputs · `12px` studio panels · `16px`/`18px` artboard cards · `24px` showcase containers · `9999px` collaborator cursor pills.

---

## 3. Typography Scale (`Inter` `"kern" 1` + `JetBrains Mono`)

| Role | Size (Mobile → Desktop) | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `38px` → `72px` (`86px` pricing) | `400` | `-1.44px` (`-0.02em`) | Weight `400` editorial clarity with `"kern" 1` |
| **Section Eyebrow H2** | `14px` | `400` | `+0.5px` | Subtle category markers (`What you can do`) |
| **Artboard Title** | `16px` → `18px` | `600` | `-0.01em` | Tight UI headers inside frames |
| **Body Copy** | `15px` → `16px` | `400` | `0em` / `1.45` | `23.2px` airy line height |
| **Inspector Coordinates** | `10.5px` → `11px` | `500` | `0em` | Mandatory `font-mono tabular-nums` |

---

## 4. Card Archetypes & WCAG Contrast

- **Multiplayer Stage (`templates/MultiplayerStage.tsx`)**: Left tool chrome, artboard frame canvas with collaborator badges, right radius & token sliders.
- **Auto-Layout Inspector (`templates/TokenInspectorPanel.tsx`)**: Interactive Row/Column direction, gap, corner radius, and color token previewer.
- **Contrast Verified**: `#111111` on `#ffffff` (**18.8:1 AAA**), `#ffffff` on `#1e1e1e` (**16.5:1 AAA**).
