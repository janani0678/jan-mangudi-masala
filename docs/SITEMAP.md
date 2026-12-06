# SITEMAP — Mangudi Masala (Built by Bytequee)

> **Phase 0 Research Verification:** Audited directly against `https://pier88coast.com/` via WordPress REST API (`/wp-json/wp/v2/pages`) and full HTML DOM inspection across all live routes.

---

## 1. Reference Audit vs. Mangudi Masala Route Map

| Page | Pier88 Reference URL | HTTP Status (Verified) | Mangudi Masala Route | Purpose & Adaptation Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Home** | `/` | `200 OK` | `/` | Full 12-section editorial & scroll-choreographed landing page |
| **About (Our Story)** | `/about/` | `200 OK` | `/about` | 7-section heritage story, interactive photo canvas, direction toggle, chef frame, day-to-night, closing CTA |
| **Menu** | `/menu/` | `200 OK` | `/menu` | Editorial hero + category navigation (`Morning Tiffin`, `Chettinad Feast & Mains`, `Sweets & Filter Kaapi`) + full static item rows with prices & dietary tags |
| **Gallery** | `/gallery/` | `200 OK` | `/gallery` | Editorial hero + 4-tab filterable masonry/editorial grid (`All`, `Cuisine`, `Atmosphere`, `Ritual`) with keyboard-accessible lightbox |
| **Events** | `/events/` | `404 Not Found` *(linked in footer; featured on Home S10)* | `/events` | **Added full dedicated page** so footer/nav links never 404 — editorial hero + interactive seasonal supper/music calendar & event detail view |
| **Reservations** | `/reservations/` | `200 OK` *(embeds `foh.solutions` iframe)* | `/reservations` | Editorial hero + native static booking form (Name, Phone, Date, Time, Guests, Notes; Formspree/EmailJS ready) + direct WhatsApp booking CTA |
| **Contact** | `/contact/` | `200 OK` | `/contact` | Editorial hero + Opening Hours, Essential Info (Address, Phone, Email, Get Directions), Map embed, and 3-step sequential enquiry form (Email / Phone / WhatsApp) |

*Note: WooCommerce default routes found on the reference WP install (`/shop/`, `/cart/`, `/checkout/`, `/my-account/`) are unused storefront boilerplate and excluded from Mangudi Masala.*

---

## 2. Information Architecture Tree

```text
Mangudi Masala (/)
├── Home (/)
│   ├── S01  Full-Screen Video Hero + Floating Signature Platter
│   ├── S02  Brand Statement ("We believe in..." — 4 rotating phrases)
│   ├── S03  Venue Intro & Plate Journey (01 / 05 pinned scroll story + 6-image collage)
│   ├── S04  Full-Bleed Atmosphere Video Band ("Come for the spice / stay for the warmth")
│   ├── S05  Ways to Spend the Day — Desktop Infinite Slider (01 / 04+)
│   ├── S06  Ways to Spend the Day — Mobile Snap Slider Variant
│   ├── S07  Signature Ritual Feature ("Filter Kaapi & Small Plates" — 3-image flanking showcase)
│   ├── S08  Made for Gathering — 5 Signature Dishes (Desktop interactive showcase + Mobile slider 01 / 05)
│   ├── S09  Day / Night Split (Mobile scroll-scrubbed transition + Desktop cinematic clip-path scrub)
│   ├── S10  Seasonal Calendar / Events Directory (7 interactive event tabs + stacked visuals)
│   ├── S11  Interactive Day / Night & Event Switcher ("Next / Night" control)
│   └── S12  Closing Full-Bleed Video CTA ("Your table awaits" + Reserve a Table button)
├── About (/about)
├── Menu (/menu)
├── Gallery (/gallery)
├── Events (/events)
├── Reservations (/reservations)
└── Contact (/contact)
```

---

## 3. Global Navigation & Utility Links

### Primary Header Bar (3-Part Sticky Bar)
| Slot | Label / Element | Destination | Behavior |
| :--- | :--- | :--- | :--- |
| **Left** | `FIND US` | `/contact` | Text link (uppercase, geometric sans) |
| **Center** | `Mangudi Masala` Wordmark | `/` | Full wordmark at top (`y <= 2px`); crossfades to compact monogram mark (`MM`) once scrolled past `36px` with frosted glass reveal |
| **Right** | `MENU` + Overlay Trigger | `/menu` + Full-Screen Overlay | Direct link to Menu + button toggling Full-Screen Navigation Overlay |

### Full-Screen Navigation Overlay
- **Primary Links (Large Staggered Display Serif):**
  1. `Home` → `/`
  2. `About` → `/about`
  3. `Menu` → `/menu`
  4. `Gallery` → `/gallery`
  5. `Events` → `/events`
  6. `Reservations` → `/reservations`
  7. `Our Kitchen / Instagram` *(replaces external "The Group" link)* → `https://instagram.com/mangudimasala` (configurable in `/data/site.json`)
  8. `Get in Touch` → `/contact`
  9. `Get Directions` → Google Maps URL (external, `target="_blank" rel="noopener noreferrer"`)
- **Overlay Utilities:** Direct email (`hello@mangudimasala.com`), WhatsApp, Instagram, and 3 staggered editorial preview imagery columns (desktop).

### Footer — "The World of Mangudi Masala — Where it all comes together"
- **4 Expandable Accordion Panels** *(first panel open by default on load; mutually exclusive)*:
  1. **Our Story** → Headline + short blurb + CTA `Explore Our Heritage ›` (`/about`)
  2. **Gallery** → Headline + short blurb + CTA `View Gallery ›` (`/gallery`)
  3. **Events** → Headline + short blurb + CTA `Explore Events ›` (`/events`)
  4. **Built by Bytequee / Instagram** *(replaces "The Group")* → Headline + short blurb + CTA `Follow Our Journey ›` (configurable external link)
- **Footer Base Row:** Brand Wordmark, Email link, Social icons (`WhatsApp`, `Instagram`), Credit (`Crafted by Bytequee`), Copyright (`© 2026 Mangudi Masala`).

### Mobile Sticky Utility Bar (<= 767px)
- Fixed bottom bar (appears only after clearing Hero fold so it never clashes with S01 floating platter or Full-Screen Overlay):
  - `Reserve a Table` → `/reservations`
  - `Call` → `tel:+91XXXXXXXXXX` (configured in `/data/site.json`)

---

## 4. Brand Config Defaults (Editable in `/data/site.json`)

| Field | Proposed Default (Confirm at Phase 0 Gate) |
| :--- | :--- |
| **Restaurant** | Mangudi Masala |
| **Cuisine** | Authentic Chettinad & South Indian Coastal Fine Dining |
| **City** | Madurai, Tamil Nadu *(editable in `/data/site.json`)* |
| **Tagline** | *"Heritage Spice, Unhurried Tables"* |
| **Studio Credit** | Built by Bytequee |
