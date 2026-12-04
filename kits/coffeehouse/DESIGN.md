# DESIGN.md — Coffeehouse — Craft Retail (v2.2.0)

## 1. Visual Thesis & Spatial Rhythm

**Coffeehouse — Craft Retail** translates the tactile warmth of a specialty neighborhood roastery into a high-conversion digital flagship. Instead of clinical sterile white or generic dark SaaS chrome, the page breathes on warm oat-cream (`#f7f5f0`) and ceramic stone (`#eeebe4`), referencing unbleached filter paper, oak counters, and stoneware pitchers.

Every surface alternates with clear color-block cadence:
1. **Crisp Flagship Header** (`#ffffff` / `#fcfbf9` with a quiet layered drop shadow)
2. **Editorial Split Photographic Hero** (Warm oat-cream copy column paired with full-bleed studio beverage photography `/media/coffeehouse-hero-pour.webp` and calibrated warm scrims)
3. **Pure-White Rounded Menu & Customizer Cards** (`#ffffff`, `12px` radius, `1px` `#ddd8ce` warm parchment border)
4. **Deep House-Green Feature & Rewards Ceremony Band** (`#1e3932` surface with `#ffffff` ink and `#cba258` roasted-gold star highlights)
5. **House-Green Bookend Footer** (`#1e3932` grounding the bottom of the storefront)

---

## 2. Four-Tier Earth-Green Color System & WCAG 2.2 AA Matrix

### Light Mode (Default Flagship)

| Token | Hex | Role | Contrast Audit |
| :--- | :--- | :--- | :--- |
| `--background` (`--cf-bg`) | `#f7f5f0` | Warm oat-cream page canvas | Base canvas |
| `--cf-ceramic` | `#eeebe4` | Filter rail & ceramic band divider | Subtle 1.09:1 step from canvas |
| `--surface` (`--card`) | `#ffffff` | Menu cards, customizer, modals | Crisp elevation over cream |
| `--foreground` (`--cf-house-green`) | `#1e3932` | Primary ink, dark feature bands, footer | **11.2:1 AAA** on `#f7f5f0` · **12.2:1 AAA** on `#ffffff` |
| `--cf-ink-secondary` | `#344d46` | Tasting notes & descriptions | **8.4:1 AAA** on `#ffffff` |
| `--muted-foreground` | `#526861` | Calories, pickup times, footnotes | **5.6:1 AA** on `#f7f5f0` · **6.1:1 AA** on `#ffffff` |
| `--accent` (`--cf-apron-green`) | `#006241` | Editorial section titles & active tabs | **6.74:1 AA+** on `#f7f5f0` · **7.35:1 AAA** on `#ffffff` |
| `--primary` (`--cf-brew-green`) | `#00754a` | Primary filled full-pill CTAs & FAB | **5.67:1 AA+** with `#ffffff` ink |
| `--cf-primary-hover` | `#005c3a` | Hovered / active primary pill fill | **7.9:1 AAA** with `#ffffff` ink |
| `--secondary` (`--cf-sage-light`) | `#d4e9e2` | Secondary botanical chips & valid tint | **9.6:1 AAA** with `#1e3932` ink |
| `--highlight` (`--cf-gold`) | `#cba258` | Loyalty star ceremony on House Green | **5.29:1 AA** on `#1e3932` · **5.29:1 AA** with `#1e3932` ink |
| `--cf-gold-ink-on-light` | `#7c5914` | Star tier text on light cream/white | **5.9:1 AA** on `#ffffff` |
| `--cf-gold-wash` | `#faf6ee` | Loyalty perk & subscription notice wash | Soft ceremonial background |
| `--warning` | `#9a6700` | Low-batch roast notice | **4.7:1 AA** on `#ffffff` |
| `--destructive` | `#b91c1c` | Validation error & item removal | **6.4:1 AA** on `#ffffff` |
| `--border` | `#ddd8ce` | Warm parchment 1px card border | Non-text UI hairline |

### Dark Mode Companion (`[data-theme="dark"]`, `.dark`)

| Token | Hex | Role | Contrast Audit |
| :--- | :--- | :--- | :--- |
| `--background` | `#111c19` | Deep roasted-pine canvas | Base dark canvas |
| `--surface` | `#182924` | Elevated dark botanical menu card | Clear surface separation |
| `--foreground` | `#f4f1ea` | Warm oat-ivory primary ink | **13.9:1 AAA** on `#111c19` |
| `--muted-foreground` | `#a4b9b1` | Calorie metadata & helper copy | **7.6:1 AAA** on `#111c19` |
| `--primary` | `#34d399` | High-luminance botanical mint CTA | **10.2:1 AAA** with `#0c1a16` ink |
| `--highlight` | `#dfc49d` | Warm pale roasted gold for star tiers | **9.5:1 AAA** on `#111c19` |
| `--border` | `#264038` | Dark pine card hairline | Non-text UI boundary |

**Gold Ceremony Rule:** Never use `#cba258` as a generic submit button or standard navigation highlight. Gold appears strictly on loyalty Star progress meters, tier badges (`Roasted Gold`, `Reserve Roaster`), and star redemption confirmations.

---

## 3. Typography Hierarchy

| Role | Font Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `Plus Jakarta Sans` | `clamp(34px, 4.4vw, 56px)` | `700–800` | `1.12` | `-0.025em` | Seasonal flagship headline |
| **Band Title (H1)** | `Plus Jakarta Sans` | `clamp(26px, 2.8vw, 36px)` | `700` | `1.2` | `-0.02em` | Section headers (`#006241` or `#ffffff` on dark) |
| **Card Title (H2)** | `Plus Jakarta Sans` | `20px–22px` | `700` | `1.3` | `-0.015em` | Beverage names & tier headers |
| **Body Lead** | `Plus Jakarta Sans` | `17px–18px` | `400–500` | `1.58` | `-0.01em` | Hero lead copy & tasting notes |
| **Body Default** | `Plus Jakarta Sans` | `15px` | `400` | `1.55` | `-0.01em` | Menu descriptions & policies |
| **Pill Button** | `Plus Jakarta Sans` | `14px–15px` | `600` | `1.2` | `-0.01em` | All `50px` pill CTAs and size tabs |
| **Tabular Telemetry** | `JetBrains Mono` | `12px–14px` | `500–600` | `1.3` | `0em` | Prices (`$5.85`), calories (`210 kcal`), Stars (`340 ★`), order IDs |

---

## 4. Hero Card & Visual Centerpiece Architecture

Retail coffeehouse experiences rely on tangible warmth and photographic craft:
- **Editorial Split Hero (`1.08fr / 0.92fr` desktop)**: Left column delivers the seasonal roast badge, tight-tracked `Plus Jakarta Sans` headline, primary Brew Green pill CTA + outlined secondary action, and a live tabular Loyalty Star Progress Ribbon. Right column embeds the verified local editorial photograph `/media/coffeehouse-hero-pour.webp` inside a `16px` (`var(--radius-lg)`) rounded frame with locked `aspect-ratio: 4 / 3` (`CLS === 0`), `object-fit: cover`, `fetchPriority="high"`, subtle bottom warm-espresso gradient scrim (`linear-gradient(180deg, transparent 52%, rgba(18, 34, 29, 0.82) 100%)`), and an opaque frosted bottom tasting strip (`Alder St. Pour-Over · 210 kcal · +12 ★`) with zero text collision.
- **Anti-Cartoon Mandate**: Never approximate stoneware pitchers, latte foam, pastries, or café interiors with SVG polygons or clipart icons. All physical products use real studio photography; vector elements are strictly reserved for `@phosphor-icons/react` UI icons and calibrated loyalty rings/sparklines.

---

## 5. Card Archetypes & Elevation

1. **Menu Item Card (`.cf-card`)**: `#ffffff` background, `1px solid #ddd8ce`, `12px` radius, whisper-soft shadow (`0 0 0.5px rgba(30,57,50,0.14), 0 2px 6px rgba(30,57,50,0.07)`), subtle `-2px` hover lift, tabular price + optional calorie pill.
2. **Customizer Workbench Card**: Two-column modifier control frame with pill selectors (`Tall / Grande / Venti`, milk base pills, `- / +` shot counter) and a live sticky pickup summary rail.
3. **House-Green Rewards Ceremony Card (`.cf-house-band`)**: Solid `#1e3932` surface with `#ffffff` headings, `rgba(255,255,255,0.78)` captions, roasted-gold `#cba258` star icons, and inverted white pill CTAs (`#ffffff` fill, `#006241` ink).
4. **Floating Brew Order Button (`.cf-fab`)**: Optional `56px` circular `#00754a` action button carrying `--cf-shadow-fab` and `scale(0.95)` active compression.

---

## 6. Do / Don't

| Do | Don't |
| :--- | :--- |
| Pair warm oat-cream `#f7f5f0` with pure white `#ffffff` menu cards and `#1e3932` House Green bands. | Use pure `#000000` backgrounds or cold blue-grey SaaS cards. |
| Use `9999px` full-pill CTAs with `scale(0.95)` tactile press feedback. | Mix sharp `0px` buttons with `rounded-3xl` bloated cards. |
| Embed verified local `.webp` coffeehouse photography with locked aspect ratios and contrast scrims. | Draw cartoon coffee cups or steam curls with `<svg>` paths. |
| Reserve roasted gold `#cba258` strictly for loyalty Stars and tier ceremony. | Paint ordinary checkout or navigation links in gold. |
| Keep every price, calorie badge, and star count in `JetBrains Mono` with `tabular-nums`. | Allow shifting proportional widths when toggling cup sizes or shot counts. |
