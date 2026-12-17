# WIREFRAMES — Mangudi Masala (Desktop 1440px & Mobile 375px)

> **Phase 0 Research Verification:** Section order, column ratios, interactive controls, and mobile/desktop structural splits verified directly from `pier88coast.com` DOM across all live pages.

---

## GLOBAL COMPONENTS

### Global Header & Full-Screen Overlay
```text
DESKTOP (1440px) — Sticky Top Bar                    MOBILE (375px)
+----------------------------------------------+     +--------------------------+
| FIND US      [ MANGUDI MASALA ]   MENU  [=]  |     | FIND US  [ MM ]  MENU [=]|
+----------------------------------------------+     +--------------------------+
  ^ swaps to compact [MM] + frosted glass >36px

FULL-SCREEN OVERLAY (Desktop 1440px)                 OVERLAY (Mobile 375px)
+----------------------------------------------+     +--------------------------+
| [ MM ]                              CLOSE [X]|     | [ MM ]          CLOSE [X]|
|                                              |     |                          |
|  HOME                 +------+ +------+      |     |  HOME                    |
|  ABOUT                | img1 | | img2 |      |     |  ABOUT                   |
|  MENU                 +------+ +------+      |     |  MENU                    |
|  GALLERY              +------+               |     |  GALLERY                 |
|  EVENTS               | img3 |               |     |  EVENTS                  |
|  RESERVATIONS         +------+               |     |  RESERVATIONS            |
|  GET IN TOUCH                                |     |  GET IN TOUCH            |
|  GET DIRECTIONS ↗                            |     |  GET DIRECTIONS ↗        |
|                                              |     |                          |
|  hello@mangudimasala.com  |  WA  IG          |     |  hello@mangudimasala.com |
+----------------------------------------------+     |  WA   IG                 |
                                                     +--------------------------+
```

### Global Footer ("The World of Mangudi Masala")
```text
DESKTOP (1440px) — Dark Peppercorn (#140B08)         MOBILE (375px)
+----------------------------------------------+     +--------------------------+
| THE WORLD OF MANGUDI MASALA                  |     | THE WORLD OF MANGUDI     |
| Where it all comes together                  |     | Where it all comes...    |
|----------------------------------------------|     |--------------------------|
| [v] OUR STORY  (Expanded by default)         |     | [v] OUR STORY            |
|     Heritage Spice & Warmth                  |     |     Headline + blurb     |
|     Short 2-line editorial paragraph...      |     |     Explore Heritage  >  |
|     Explore Our Heritage  >                  |     |--------------------------|
|----------------------------------------------|     | [+] GALLERY              |
| [+] GALLERY                                  |     |--------------------------|
|----------------------------------------------|     | [+] EVENTS               |
| [+] EVENTS                                   |     |--------------------------|
|----------------------------------------------|     | [+] INSTAGRAM / BYTEQUEE |
| [+] INSTAGRAM / BYTEQUEE                     |     |--------------------------|
|----------------------------------------------|     | [ MANGUDI MASALA ]       |
| [ MANGUDI MASALA ]  hello@...  WA IG  © 2026 |     | hello@... | WA IG | ©26  |
+----------------------------------------------+     +--------------------------+
```

---

## PAGE 1: HOME (`/`) — All 12 Verified Sections

### S01 — Full-Screen Video Hero + Floating Platter
```text
DESKTOP (1440px, 100svh)                             MOBILE (375px, 100svh)
+----------------------------------------------+     +--------------------------+
| (Full-bleed looping ambient video / gradient)|     | (Full-bleed video bg)    |
|                                              |     |                          |
|            CHETTINAD HERITAGE DINING         |     |   CHETTINAD HERITAGE     |
|            (Centered oversized serif)        |     |         DINING           |
|                                              |     |                          |
|              .------------------.            |     |     .--------------.     |
|             /  [Floating Platter \           |     |    / [Floating Dish] \   |
|            |    Cutout / WebP]    |          |     |   |   (anchored low)   |  |
+----------------------------------------------+     +--------------------------+
```

### S02 — Brand Statement (Pinned Scroll Sequence, `max(185vh, 1280px)`)
```text
DESKTOP (1440px) — Sand (#F2E9DC)                    MOBILE (375px)
+----------------------------------------------+     +--------------------------+
|               WE BELIEVE IN                  |     |      WE BELIEVE IN       |
|                                              |     |                          |
|           HAND-GROUND MASALAS                |     |   HAND-GROUND MASALAS    |
|            (rotates 4 phrases)               |     |     (rotates 4 lines)    |
|         [drifting spice/leaf SVG]            |     |       [spice SVG]        |
|               rooted in heritage             |     |     rooted in heritage   |
+----------------------------------------------+     +--------------------------+
```

### S03 — Venue Intro & Plate Journey (`#mmPlateJourney`, Pinned 01 / 05)
```text
DESKTOP (1440px)                                     MOBILE (375px)
+----------------------------------------------+     +--------------------------+
| 01 / 05  [====------]                        |     | 01 / 05  [====------]    |
|                                              |     |   [6-Img Collage Grid]   |
|  [img1]      (Central Plate       [img4]     |     |   +----+ +----+ +----+   |
|  [img2]       Focal Visual)       [img5]     |     |   | 1  | | 2  | | 3  |   |
|  [img3]                           [img6]     |     |   +----+ +----+ +----+   |
|                                              |     |                          |
|  MORNING TIFFIN                              |     |  MORNING TIFFIN          |
|  at dawn light (script)                      |     |  at dawn light (script)  |
|  Short 2-line editorial paragraph...         |     |  Short 2-line copy...    |
+----------------------------------------------+     +--------------------------+
```

### S04 — Full-Bleed Atmosphere Video Band
```text
DESKTOP (1440px, 85svh)                              MOBILE (375px, 70svh)
+----------------------------------------------+     +--------------------------+
| (Full-bleed looping kitchen/fire video)      |     | (Looping video bg)       |
|                                              |     |                          |
|          COME FOR THE SPICE                  |     |    COME FOR THE SPICE    |
|         stay for the warmth                  |     |    stay for the warmth   |
+----------------------------------------------+     +--------------------------+
```

### S05 (Desktop) & S06 (Mobile) — Ways to Spend the Day
```text
DESKTOP (1440px) — Infinite Cloned Slider            MOBILE (375px) — Snap Slider
+----------------------------------------------+     +--------------------------+
| WAYS TO SPEND THE DAY           01 / 04 [->] |     | WAYS TO SPEND THE DAY    |
| DAYS AT MANGUDI  choose your rhythm          |     | DAYS AT MANGUDI          |
|                                              |     | choose your rhythm       |
| +-------------------+ +-------------------+  |     | +------------------+ +-+ |
| | [Card 1 Image]    | | [Card 2 Image]    |  |     | | [Card 1 Image]   | | | |
| | MORNING TIFFIN    | | LONG BANANA-LEAF  |  |     | | MORNING TIFFIN   | | | |
| | One-line blurb    | | One-line blurb    |  |     | | One-line blurb   | | | |
| | Tag / Tag / Tag   | | Tag / Tag / Tag   |  |     | | Tag / Tag / Tag  | | | |
| +-------------------+ +-------------------+  |     | +------------------+ +-+ |
| [=======----------------]                    |     | 01 / 04  [======-------] |
+----------------------------------------------+     +--------------------------+
```

### S07 — Signature Ritual Feature ("Filter Kaapi" — Pier88 "Aperitivo" Slot)
```text
DESKTOP (1440px) — Sand (#F2E9DC)                    MOBILE (375px)
+----------------------------------------------+     +--------------------------+
|           WHEN AFTERNOON SOFTENS             |     |   WHEN AFTERNOON SOFTENS |
|                                              |     |                          |
|  [Left       FILTER KAAPI        [Right      |     |       FILTER KAAPI       |
|  Flanking    (112px Serif)       Flanking    |     |        (52px Serif)      |
|  Botanical]  +-----------+       Botanical]  |     |      +------------+      |
|              | Centre    |                   |     |      | Centre Img |      |
|              | Focal Img |                   |     |      +------------+      |
|              +-----------+                   |     |  Short editorial blurb   |
|       Short 2-line editorial paragraph       |     |  [Left/Right drift imgs] |
+----------------------------------------------+     +--------------------------+
```

### S08 — Made for Gathering (5 Signature Dishes)
```text
DESKTOP (1440px) — Interactive List + Showcase       MOBILE (375px) — Slider 01/05
+----------------------------------------------+     +--------------------------+
| MADE FOR GATHERING  every reason to stay     |     | MADE FOR GATHERING       |
|                                              |     | every reason to stay     |
| 01  KARAIIKUDI PEPPER CHICKEN   +----------+ |     | +------------------+ +-+ |
| 02  CHETTINAD MUTTON CHUKKA     | Active   | |     | | [Dish 01 Image]  | | | |
| 03  COASTAL PRAWN ROAST         | Dish     | |     | | 01 PEPPER CHKN   | | | |
| 04  APPAM & COCONUT STEW        | Showcase | |     | | Tag / Tag / Tag  | | | |
| 05  KAVUNI ARISI HALWA          +----------+ |     | +------------------+ +-+ |
|  (Hover/click/arrows swap image, 01 / 05)    |     | 01 / 05  [====---------] |
+----------------------------------------------+     +--------------------------+
```

### S09 — Day / Night Split (Scroll-Scrubbed Clip-Path Reveal)
```text
DESKTOP (1440px) — Pinned Full-Bleed Scrub           MOBILE (375px) — Sticky Scrub
+----------------------+-----------------------+     +--------------------------+
|                      |                       |     | (Day img scrubs to Night |
|    DAY LINGERS       |    NIGHT UNFOLDS      |     |  via --mm-mobile-switch) |
|  into golden spice   |  brass, fire, music   |     |    DAY LINGERS           |
|  (Night clips over   |  (0% -> 100% scrub)   |     |    NIGHT UNFOLDS         |
+----------------------+-----------------------+     +--------------------------+
```

### S10 — Seasonal Calendar / Events Directory (7 Interactive Event Tabs)
```text
DESKTOP (1440px) — Inverted Dark (#140B08)           MOBILE (375px) — Card Slider
+----------------------------------------------+     +--------------------------+
| THE SEASONAL CALENDAR   SEVEN EVENINGS       |     | THE SEASONAL CALENDAR    |
|                                              |     | +------------------+ +-+ |
|  [01 Event] [02 Event] [03 Event] ... [07]   |     | | [Event 01 Img]   | | | |
|       ^ Floating visual stack tracks tab     |     | | 01 / Date / Tag  | | | |
|       +------------------+                   |     | | Event Title      | | | |
|       | Active Event Img |  01 / Date / Tags |     | | Short blurb...   | | | |
|       +------------------+  Detail Paragraph |     | +------------------+ +-+ |
+----------------------------------------------+     | 01 / 07  [===----------] |
+----------------------------------------------+     +--------------------------+
```

### S11 — Interactive Day / Night & Event Switcher ("Next / Night" Control)
```text
DESKTOP (1440px)                                     MOBILE (375px)
+----------------------------------------------+     +--------------------------+
| +----------------------+                     |     | +----------------------+ |
| |                      |  THE CALENDAR       |     | | [Crossfading Full    | |
| |   Primary Large      |  FEAST BY BRASS     |     | |  Bleed Card Stack]   | |
| |   Feature Image      |  meet at twilight   |     | +----------------------+ |
| |                      |  Copy paragraph...  |     |  FEAST BY BRASS          |
| |  [Caption / Tags]    |                     |     |  Copy paragraph...       |
| +----------------------+  +---------------+  |     |  [ Next / Night  --> ]   |
|                           | Preview Thumb |  |     +--------------------------+
|                           | Next / Night> |  |
|                           +---------------+  |
+----------------------------------------------+
```

### S12 — Closing Full-Bleed Video CTA
```text
DESKTOP (1440px, 100svh)                             MOBILE (375px, 85svh)
+----------------------------------------------+     +--------------------------+
| (Scroll-scrubbed ambient video + dark wash)  |     | (Ambient video bg)       |
|                                              |     |                          |
|          YOUR TABLE AWAITS                   |     |    YOUR TABLE AWAITS     |
|           by the courtyard                   |     |     by the courtyard     |
|                                              |     |                          |
|          [  RESERVE A TABLE  ]               |     |   [  RESERVE A TABLE  ]  |
+----------------------------------------------+     +--------------------------+
```

---

## OTHER PAGES (Verified Reference Structures)

### PAGE 2: ABOUT (`/about`) — 7 Sections
1. **Editorial Hero:** Eyebrow + large serif `Our Heritage` + script subtitle + atmospheric hero image.
2. **Welcome Intro:** Two-column asymmetric text + 2 staggered heritage photos.
3. **Interactive Team & Craft Canvas (`#mmTeamCanvas`):** Scattered polaroid/editorial stack of 5 images + 1 video loop with `Gather images` toggle button and selectable story captions (Founder, Kitchen, Craft, Courtyard).
4. **Direction / Ethos Split (`1/2` Toggle):** Poetic 5-line rhythm list + 2 alternating images.
5. **Chef Spotlight (`#mmChefFrame`):** Full-width framed portrait + culinary philosophy.
6. **Day Into Night Strip:** Editorial split transition banner.
7. **Closing Occasion CTA:** Dual buttons (`Reserve a Table` + `Make an Enquiry`) flanked by 2 imagery frames.

### PAGE 3: MENU (`/menu`)
1. **Editorial Hero:** `The Menu` / `a taste of Chettinad` + 1 full-bleed hero image.
2. **Sticky Category Navigation:** Interactive tabs (`Morning Tiffin`, `Chettinad Feast & Mains`, `Coastal Grills`, `Breads & Rice`, `Sweets & Filter Kaapi`).
3. **Item Rows (2-column desktop / 1-column mobile):** Dish name, concise description, spice/dietary badge (`Veg` / `Signature` / `Chef's Pick`), and price in `₹` (all driven from `/data/site.json`).

### PAGE 4: GALLERY (`/gallery`)
1. **Editorial Hero:** `Gallery` / `Courtyard Moments` + intro copy.
2. **Filter Tabs + Masonry/Editorial Grid:** 4 filter pills (`All`, `Cuisine`, `Atmosphere`, `Ritual`) filtering 16–24 mock images with keyboard-accessible Lightbox (`Esc`, `←`, `→`, swipe).

### PAGE 5: EVENTS (`/events`)
1. **Editorial Hero:** `Events & Gatherings` / `Evenings by Brass Light`.
2. **Interactive Calendar & Featured Cards:** 7 seasonal supper/music events with filterable tags, expandable detail drawer/panel, and `Reserve for This Evening` link pre-filling `/reservations`.

### PAGE 6: RESERVATIONS (`/reservations`)
1. **Editorial Hero:** `Reservations` / `Your Table Awaits`.
2. **2-Column Layout (Desktop) / Stacked (Mobile):**
   - Left: Dining hours, dress/seating notes, group booking info, direct **WhatsApp Reservation** button.
   - Right: Clean static reservation form (`Full Name`, `Phone / WhatsApp`, `Date`, `Time Slot`, `Guests`, `Special Notes`) wired to Formspree/EmailJS endpoint in `/data/site.json` with instant client validation & confirmation state.

### PAGE 7: CONTACT (`/contact`)
1. **Editorial Hero:** `Contact` / `Meet Us at the Courtyard`.
2. **Essential Info + Opening Hours Grid:** 7-day hours table, address, phone, email, `Get Directions` (Google Maps), embedded interactive map.
3. **Sequential 3-Step Enquiry Form** *(matching Pier88's `.kh-seq-form`)*: Step 1 (Choose preferred channel: Email / Phone / WhatsApp) → Step 2 (Name & Contact Detail) → Step 3 (Message & Submit).
