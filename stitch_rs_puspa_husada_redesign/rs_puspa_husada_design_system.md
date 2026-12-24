# Design System — RS Puspa Husada

## Brand & Tone
- **Identity:** RS Puspa Husada — Rumah Sakit Ibu, Anak & Keluarga
- **Visual Direction:** Calm, editorial light-surface healthcare design with crisp Swiss-style hierarchy, generous whitespace (35–40% breathing room), thin `#E2E8F0` hairline borders, dark charcoal (`#1E293B`) ink, and a single muted medical teal/forest green (`#0F5C52`) accent.

## Color Tokens
- `--background`: `#FFFFFF` (primary page surface)
- `--surface`: `#F8F9FA` (soft off-white card & hover fill surface)
- `--surface-2`: `#F1F5F9` (secondary hover fill)
- `--line`: `#E2E8F0` (1px hairline borders)
- `--foreground`: `#1E293B` (primary dark charcoal text)
- `--ink`: `#1E293B` (dark charcoal panels, primary buttons, stats panel, footer)
- `--muted`: `#475569` (slate secondary copy)
- `--subtle`: `#64748B` (tertiary metadata & captions)
- `--accent`: `#0F5C52` (muted medical teal/forest green primary accent)
- `--accent-from`: `#0F5C52`
- `--accent-to`: `#0F5C52`
- `--hero-from`: `#F8F9FA`
- `--hero-to`: `#F8F9FA`

## Typography
- **Font Family:** `Plus Jakarta Sans` (headings & display), `Inter` (body & UI), `sans-serif` (weights: `400`, `500`, `600`, `700`)
- **Adaptive Grid Root Font Size (`FONT_BASE = 16px`):**
  - `<= 1920px`: `0.833333vw`
  - `<= 1440px`: `1.111111vw`
  - `<= 1024px`: `1.5625vw`
  - `<= 640px`: `4.444444vw`
  - `> 1920px`: runtime scale-up with damping `coef = 0.6666`
- **Scale:** Display watermark `8.5rem`, H1 `2.25rem–3.75rem` (`line-height: 1.02`, `letter-spacing: -0.02em`), Section H2 `2.25rem–3rem`, Body `0.875rem–1rem`.

## Layout, Spacing & Radii
- **Container Shell:** `max-width: 88rem`, centered, horizontal padding `1.25rem` (`2rem` on `>= 640px`)
- **Radii:**
  - `--radius-pill`: `9999px` (CTA buttons, tags, CreateBand tiles)
  - `--radius-card`: `2rem` (Hero bottom corners, Pusat Unggulan cards, Stats panel, Footer top corners, Modal)
  - `--radius-card-sm`: `1.25rem` (HeroCard, Partners card, Service rows)
  - `--radius-control`: `0.875rem` (Header chips, form controls, HeroCard tile)

## Core Components
- **PillButton (`dark`, `light`, `outline`)**: Rounded-full button with optional circular arrow badge (`ArrowRight` / `ArrowUpRight`).
- **Eyebrow (`dark`, `light`)**: 6px leading dot + `0.875rem` label, no redundant pill borders.
- **HeroCard & Partners**: Solid `#FFFFFF` cards with `1px solid #E2E8F0` hairline borders (no glassmorphism).
- **Pusat Unggulan Cards**: `2x2` `#F8F9FA` cards with `1px solid #E2E8F0` hairline borders, `#1E293B` titles, `#0F5C52` accents, and clean `#FFFFFF` tags.
- **Poliklinik Rows**: Full-width hairline-divided rows (`#E2E8F0`) with `#F8F9FA` hover fill and `#1E293B` circular arrow badge.
- **Stats Panel**: Rounded `#1E293B` container with 4-column tabular metrics.
