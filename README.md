# Mangudi Masala — Restaurant Website (Built by Bytequee)

Static-export **Next.js (App Router) + Tailwind CSS + GSAP (`ScrollTrigger`) + Lenis + Relume Primitives** restaurant website modeled on the structural architecture, typography scale, spacing rhythm, and scroll choreography of `pier88coast.com`, re-skinned in a **Chettinad Heritage Luxury** palette.

## Quick Start

```bash
npm install
npm run dev      # Local dev server at http://localhost:3000
npm run build    # Static export into /out (ready for Vercel / Netlify / static hosting)
```

## How Bytequee Can Edit Content (Zero Code Changes)

1. **All Copy, Menu Items, Events, Hours & Links:** Edit `/data/site.json`.
   - Brand details (`name`, `city`, `tagline`, `phone`, `email`, `whatsappUrl`, `instagramUrl`, `mapsUrl`, `formspreeEndpoint`, `hours`) live under `brand`.
   - Every homepage section lives under `home`.
   - Menu categories and dishes live under `menu.categories`.
   - Gallery items live under `gallery.items`.
2. **Swap Mock Photos for Real Photography:**
   - Replace files in `/public/mock/*.svg` with your real `.webp` / `.jpg` photos and update the corresponding paths inside `/data/site.json` under `images`, `home.*.image`, and `gallery.items`.
   - Preserve the aspect ratios documented in `/docs/DESIGN_SYSTEM.md` (`16:9` hero/cinema, `1:1` floating platter & central journey plate, `4:5` dishes/events/cards, `3:4` Filter Kaapi ritual frames).
3. **Swap Logo Wordmark for Final Logo SVG:**
   - Update the center brand slot in `src/components/layout/Header.tsx` and `src/components/layout/Footer.tsx`.
4. **Colors & Typography Tokens:**
   - Every color, gutter, and easing curve is centralized in `src/styles/tokens.css`.

## Architecture & Docs (`/docs`)

- `/docs/SITEMAP.md` — Verified reference route audit & Mangudi Masala route map
- `/docs/DESIGN_SYSTEM.md` — 1:1 color logic, type scale, breakpoints, and CSS token spec
- `/docs/WIREFRAMES.md` — Desktop (`1440px`) and Mobile (`375px`) wireframes per page/section
- `/docs/ANIMATIONS.md` — Forensic animation inventory (triggers, durations, easings, reduced-motion contract)

## Differences / Adaptations vs. Reference (`pier88coast.com`)

1. **Dedicated `/events` Page Added:** On `pier88coast.com`, `/events/` currently returns `404` even though the footer links to it. Mangudi Masala ships a full `/events` page so all footer and overlay links resolve cleanly.
2. **Native Static Reservations Form:** The reference embeds a third-party `foh.solutions` iframe. Mangudi Masala uses a native, accessible static form (`Formspree` / `EmailJS` ready) paired with a direct WhatsApp booking button.
3. **Self-Contained Editorial Mock Assets:** No media, fonts, or scripts were copied or hotlinked from the reference site. All 51 visual slots use custom Chettinad SVG art placeholders in `/public/mock`, and Google Fonts (`Cormorant Garamond`, `Pinyon Script`, `Plus Jakarta Sans`) replicate the exact display-serif + script + geometric-sans hierarchy.
4. **Looping Video Slots:** Hero (S01), Atmosphere Band (S04), and Closing CTA (S12) render high-contrast atmospheric posters with ambient `.mm-light-wash` animation and GSAP scroll parallax; drop in `<video autoPlay muted loop playsInline poster={...}>` when final restaurant footage is shot.
