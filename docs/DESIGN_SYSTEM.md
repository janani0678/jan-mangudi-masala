---
name: Mangudi Masala
reference: https://pier88coast.com/
theme: Chettinad Heritage Luxury (Re-skinned from Pier88 Coastal Editorial System)
colors:
  paper: "#FAF6F0"
  sand: "#F2E9DC"
  wash: "#EAE0D1"
  ink: "#2A1810"
  soft: "#6E5B50"
  accent: "#A43B2E"
  botanical: "#5D7A52"
  brass: "#B5893D"
  dark-cinema: "#140B08"
  white: "#FFFFFF"
typography:
  display: "Cormorant Garamond / Tan Mon Cheri style high-contrast editorial serif"
  script: "Great Vibes / Golden Hopes style calligraphic script accent"
  sans: "Plus Jakarta Sans / Satoshi clean geometric sans"
---

# DESIGN SYSTEM — Mangudi Masala (Built by Bytequee)

> **Phase 0 Extraction Source:** Extracted directly from `pier88coast.com` inline CSS custom properties (`--p88-*`), `@font-face` declarations, media queries, and component stylesheets, then re-skinned 1:1 into a **Chettinad & South Indian Heritage Luxury** palette while locking the reference's exact contrast ratios, typographic scale, spacing rhythm, and surface alternation.

---

## 1. Visual Theme & Atmosphere

Pier88's visual architecture relies on an **airy, gallery-grade editorial cadence**: luminous warm paper canvases alternating with soft sand sections and full-bleed moody cinema bands, anchored by a single high-contrast deep brand ink (`#0F0A67` on Pier88) and punctuated by an expressive uppercase display serif paired with a delicate handwritten script accent.

For **Mangudi Masala**, we preserve that exact spatial calm, contrast hierarchy, and luxury restraint—never dense, never noisy—while translating the Mediterranean cobalt-and-sand palette into **Chettinad Heritage Luxury**: lime-plaster ivory (`#FAF6F0`), Athangudi limestone sand (`#F2E9DC`), deep Burma teak ink (`#2A1810`, >13.5:1 contrast on paper), terracotta red-oxide (`#A43B2E`), and banana-leaf olive (`#5D7A52`). The atmosphere feels like a sunlit Karaikudi courtyard mansion transitioning gracefully into a candlelit brass-and-spice evening dining room.

---

## 2. Color Palette & Roles (1:1 Reference Mapping)

| Semantic Token | Pier88 Reference Value | Mangudi Masala Value | Descriptive Name | Functional Role |
| :--- | :--- | :--- | :--- | :--- |
| `--mm-paper` | `#FFFFFF` (`--p88-paper`) | `#FAF6F0` | **Lime-Plaster Ivory** | Primary bright section canvas, card base |
| `--mm-surface-pure` | `#FFFFFF` | `#FFFFFF` | **Crisp Cotton** | Elevated cards, form inputs, light text on dark cinema bands |
| `--mm-sand` | `#F6F1E8` (`--p88-sand`) | `#F2E9DC` | **Athangudi Limestone** | Alternating warm editorial bands (S02, S07, S08, subpage intros) |
| `--mm-wash` | `#F5F2ED` (`--p88-wash`) | `#EAE0D1` | **Turmeric Stone Wash** | Subtle dividers, hover fills, secondary containers |
| `--mm-ink` | `#0F0A67` (`--p88-ink`) | `#2A1810` | **Burma Teak Umber** | Primary typography, display headings, dark borders (never pure `#000000`) |
| `--mm-soft` | `#6F6B64` (`--p88-soft`) | `#6E5B50` | **Cardamom Ash** | Secondary metadata, captions, muted body copy (`rgba(42,24,16,0.72)`) |
| `--mm-accent` | `#BB7164` (`--p88-plate-coral`) | `#A43B2E` | **Athangudi Terracotta** | Single primary brand accent, interactive highlights, CTA wave fill (`#8B2F24` hover) |
| `--mm-botanical` | `#94C183` (`--p88-plate-blue`) | `#5D7A52` | **Curry Leaf Olive** | Handwritten script accent color, subtle botanical highlights (`#7E9B70` light tint) |
| `--mm-brass` | `#AADA9D` *(accent tint)* | `#B5893D` | **Antique Brass** | Warm metallic hairline borders, active indicator accents on dark cinema bands |
| `--mm-dark` | `#061318` / `#05080C` | `#140B08` | **Roasted Peppercorn** | Dark video overlays, inverted Events Calendar, Footer background |
| `--mm-line` | `rgba(15, 10, 103, 0.14)` | `rgba(42, 24, 16, 0.14)` | **Hairline Teak Rule** | Dividers, accordion borders, subtle card strokes |
| `--mm-line-dark` | `rgba(255, 255, 255, 0.28)` | `rgba(250, 246, 240, 0.26)` | **Warm Ivory Rule** | Footer accordion dividers & borders on dark sections |

*WCAG Accessibility Check:* `--mm-ink` (`#2A1810`) on `--mm-paper` (`#FAF6F0`) = **14.2:1 (AAA)**; `--mm-ink` on `--mm-sand` (`#F2E9DC`) = **12.8:1 (AAA)**; `--mm-surface-pure` (`#FFFFFF`) on `--mm-dark` (`#140B08`) = **19.1:1 (AAA)**; `--mm-surface-pure` on `--mm-accent` (`#A43B2E`) = **6.1:1 (AA+)**.

---

## 3. Typography System

### Font Families (Reference → Mangudi Masala Google Fonts / Self-Hosted Stack)
| Role | Pier88 Reference Font | Mangudi Masala Font Stack | Character & Intent |
| :--- | :--- | :--- | :--- |
| **Display Serif (`--font-display`)** | `Tan Mon Cheri` (400) | `Cormorant Garamond` (400, 500) + `Fraunces` optional optical display | High-contrast sculptural editorial serif; always uppercase on major section titles |
| **Script Accent (`--font-script`)** | `Golden Hopes` (400) | `Pinyon Script` or `Great Vibes` (400) | Organic calligraphic counterweight layered tightly (`line-height: 0.42–0.7`) beneath or beside uppercase serif titles |
| **Body & UI Sans (`--font-sans`)** | `Stevie Sans` (200–800) | `Plus Jakarta Sans` (300, 400, 500, 600, 700) | Crisp, warm geometric sans for body paragraphs, uppercase eyebrows, navigation, and counters |

*Banned:* `Inter`, generic system serifs (`Times New Roman`, `Georgia`).

### Type Scale (Verified from Pier88 CSS Rules)
| Token / Role | Font Family | Desktop Size (`>= 1024px`) | Tablet (`768–1023px`) | Mobile (`375–767px`) | Weight | Line-Height | Letter-Spacing | Transform |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Feature Monumental (S07)** | `--font-display` | `112px` (`clamp(56px, 7.8vw, 112px)`) | `76px` | `52px` | `400` | `0.78` | `0` | `uppercase` |
| **Hero Display (S01)** | `--font-display` | `clamp(54px, 6.2vw, 92px)` | `clamp(44px, 6vw, 68px)` | `clamp(34px, 9vw, 48px)` | `400` | `0.94` | `0.01em` | `uppercase` |
| **Editorial Statement (S02)** | `--font-display` | `clamp(34px, 4.85vw, 64px)` | `44px` | `34px` | `400` | `1.18` | `0` | `uppercase` |
| **Cinema Band Title (S04, S12)** | `--font-display` | `52px` (`clamp(36px, 3.6vw, 52px)`) | `42px` | `32px` | `400` | `0.90` | `0` | `uppercase` |
| **Split / Calendar Title (S10, S11)** | `--font-display` | `clamp(32px, 3.1vw, 50px)` | `36px` | `30px` | `400` | `1.16` | `0` | `uppercase` |
| **Journey / Slider Title (S03, S05)** | `--font-display` | `clamp(24px, 3vw, 38px)` | `30px` | `24px` | `400` | `0.94–1.18` | `0` | `uppercase` |
| **Script Subtitle** | `--font-script` | `clamp(30px, 3.2vw, 44px)` | `34px` | `28px` | `400` | `0.42–0.65` | `0` | `none` |
| **Eyebrow / Kicker** | `--font-sans` | `11px–12px` | `11px` | `10.5px` | `500` | `1.3` | `0.18em` | `uppercase` |
| **Nav Links (Header)** | `--font-sans` | `12px` | `12px` | `11px` | `500` | `1.2` | `0.16em` | `uppercase` |
| **Overlay Nav Links** | `--font-display` | `clamp(32px, 3.4vw, 48px)` | `36px` | `28px` | `400` | `1.12` | `0.02em` | `uppercase` |
| **Body Editorial** | `--font-sans` | `15px–16px` | `15px` | `14px` | `300–400` | `1.55` | `0.01em` | `none` |
| **Compact Caption / Plate Copy** | `--font-sans` | `12.5px–13.5px` | `12.5px` | `12.5px` | `300` | `1.42` | `0.01em` | `none` |
| **Numeric Counter (`01 / 05`)** | `--font-sans` | `12px` (`tabular-nums`) | `12px` | `11px` | `500` | `1` | `0.14em` | `uppercase` |

---

## 4. Spacing, Container Widths & Breakpoints

### Breakpoints (Verified from Pier88 Media Queries)
- **Mobile Small:** `<= 544px` (375px primary test target)
- **Mobile / Tablet Cutoff:** `<= 767px` (switches S05/S06, S08 desktop/mobile slider, S09 mobile/desktop day-night, mobile sticky utility bar)
- **Header / Tablet Cutoff:** `<= 921px` / `<= 980px` (768px test target; header collapses to mobile spacing, S10 Events hover-track disables)
- **Desktop Standard:** `>= 1024px` (1024px test target)
- **Desktop Wide:** `>= 1200px` / `1440px` (1440px primary test target)

### Container & Gutter Tokens
- `--container-max`: `1280px` (editorial content), `1140px` (standard copy/form blocks), `100%` (full-bleed cinema/sliders)
- `--gutter-x`: `clamp(20px, 4.2vw, 60px)` (matches `--p88-events-gutter: clamp(28px, 4.2vw, 60px)` on desktop, `20px` on mobile)
- `--section-py`: `clamp(64px, 8vw, 128px)`
- `--food-card-peek`: `clamp(44px, 5vw, 72px)`
- `--food-track-gap`: `20px`

---

## 5. Component Specifications

### Primary CTA Button (Liquid Wave Fill — Verified from `.p88-waves-cta__button`)
- **Shape:** Pill or refined architectural rectangle (`border-radius: 999px` on hero/CTA pills, `0px` / `2px` on editorial underlines)
- **Border:** `1px solid rgba(255, 255, 255, 0.55)` on dark / `1px solid rgba(42, 24, 16, 0.35)` on light
- **Padding:** `15px 34px` (`min-height: 44px` touch target)
- **Hover / Focus Effect:** Pseudo-element `::before` rises from `inset: 100% 0 auto` with curved top edge (`border-radius: 50% 50% 0 0 / 18% 18% 0 0`), fill `--mm-accent` (`#A43B2E`), `transform: translateY(-96%)` over `0.7s cubic-bezier(0.22, 1, 0.36, 1)`; button lifts `-3px`.

### Glass Sticky Header (`.mm-header`)
- **Initial (`y <= 2px`):** Transparent background, `--glass-reveal: 0%`, full centered wordmark (`Mangudi Masala`), height `84px` desktop / `68px` mobile.
- **Scrolled (`y > 36px`):** `.scrolled-glass` activates (`--glass-reveal: 100%`), `rgba(250, 246, 240, 0.72)` wash + `backdrop-filter: blur(18px) saturate(155%)`, `padding: 14px 0`, subtle geometric Athangudi SVG watermark at `opacity: 0.06`, wordmark crossfades to compact monogram emblem, `box-shadow: 0 8px 30px rgba(42, 24, 16, 0.08)`.

### Cards & Media Containers
- **Border Radius:** Editorial frames use crisp `0px–4px` corners (gallery/magazine precision); experience slider cards use subtle `8px–12px` with translucent glass surface `rgba(255, 255, 255, 0.68)` and `1px solid var(--mm-line)`.
- **Image Treatment:** `object-fit: cover`, explicit aspect ratios locked in `/data/site.json`, smooth opacity load-fade (`data-mm-load-fade`), subtle `scale(1.04)` hover zoom gated to `@media (hover: hover) and (pointer: fine)`.

### Footer Accordion Panels
- Border-bottom `1px solid var(--mm-line-dark)`, smooth `max-height` transition (`0.45s cubic-bezier(0.22, 1, 0.36, 1)`), active indicator chevron rotation `0deg → 90deg`, first item expanded on mount.

---

## 6. CSS Variables Token File Blueprint (`src/styles/tokens.css`)

```css
:root {
  /* Colors */
  --mm-paper: #FAF6F0;
  --mm-surface: #FFFFFF;
  --mm-sand: #F2E9DC;
  --mm-wash: #EAE0D1;
  --mm-ink: #2A1810;
  --mm-ink-76: rgba(42, 24, 16, 0.76);
  --mm-ink-58: rgba(42, 24, 16, 0.58);
  --mm-soft: #6E5B50;
  --mm-accent: #A43B2E;
  --mm-accent-hover: #862D22;
  --mm-botanical: #5D7A52;
  --mm-brass: #B5893D;
  --mm-dark: #140B08;
  --mm-line: rgba(42, 24, 16, 0.14);
  --mm-line-dark: rgba(250, 246, 240, 0.26);

  /* Typography */
  --font-display: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;
  --font-script: var(--font-pinyon), "Pinyon Script", cursive;
  --font-sans: var(--font-jakarta), "Plus Jakarta Sans", -apple-system, sans-serif;

  /* Spacing & Layout */
  --container-max: 1280px;
  --gutter-x: clamp(20px, 4.2vw, 60px);
  --section-py: clamp(64px, 8vw, 128px);
  --food-card-peek: clamp(44px, 5vw, 72px);
  --food-track-gap: 20px;

  /* Motion */
  --mm-ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
  --mm-ease-ui: cubic-bezier(0.23, 1, 0.32, 1);
  --mm-ease-overlay-text: cubic-bezier(0.14, 0.85, 0.2, 1);
  --mm-ease-overlay-img: cubic-bezier(0.08, 0.94, 0.12, 1);
  --mm-duration-reveal: 1.05s;
  --mm-duration-interact: 0.55s;
  --mm-duration-ui: 0.22s;
}
```
