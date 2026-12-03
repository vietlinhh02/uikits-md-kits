# DESIGN.md — Alabaster: Warm Alabaster

Measured visual grammar observed directly from live `https://example.com/`.

## 1. Color Matrix

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--cl-bg` | `#faf9f5` | Warm alabaster primary canvas |
| `--cl-surface` | `#f0eee6` | Parchment sidebar, user messages & subtle task tiles |
| `--cl-surface-2` | `#e8e5db` | Hover surface & skeleton loading pulse |
| `--cl-card` | `#ffffff` | Auth onboarding box, Prompt Composer & Live Artifact viewer |
| `--cl-ink` | `#141413` | Warm rich charcoal headlines, primary body & solid CTA fills |
| `--cl-ink-soft` | `#30302e` | Prose body & artifact content |
| `--cl-muted` | `#5e5d59` | Helper text, subtitles & secondary navigation |
| `--cl-accent` | `#d97757` | Terracotta sunburst mark, composer Send arrow & active ring |
| `--cl-blue` | `#6a9bcc` | Soft slate blue informational callout accent |
| `--cl-olive` | `#788c5d` | Calm sage olive success/verified accent |
| `--cl-border` | `#dedcd1` | Warm stone `1px` structural dividers & card borders |

---

## 2. Typography Scale (Measured Live)

- **Editorial Serif**: `Newsreader, Lora, Georgia, serif`
- **UI Sans**: `Inter, system-ui, sans-serif`
- **Mono**: `JetBrains Mono, ui-monospace, monospace`

| Role | Size | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Hero Serif (`h1`) | `clamp(34px, 4.8vw, 68px)` | `400`–`500` | `-0.02em` | Measured `56px`/`72px` on live `example.com` |
| Section Display (`h2`) | `28px`–`38px` | `400` | `-0.015em` | Serif or calm UI Sans |
| Long-Form Prose | `15px`–`16px` | `400` | `0em` | Max column width `68ch`, `line-height: 1.65` |
| UI Controls & Chips | `13px`–`14px` | `500` | `0em` | Crisp charcoal or parchment fills |

---

## 3. WCAG Contrast Verification

- `#141413` on `#faf9f5`: **17.6:1** (AAA)
- `#5e5d59` on `#faf9f5`: **6.2:1** (AA)
- `#ffffff` on `#141413`: **18.5:1** (AAA)
- `#ffffff` on `#d97757`: **3.2:1** (large UI controls/icons — keep text >= 14px bold or pair with `#141413` text labels)
