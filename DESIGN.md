---
name: Greenhouse Environment Tools
description: The greenhouse hour, read like a weather forecast, with the decision on the psychrometric chart; plus a spectrum-based light converter.
colors:
  ink: "#123b45"
  ink-2: "#1d5260"
  on-ink: "#f2f8f9"
  on-ink-2: "#b5ced3"
  sun: "#f5c13d"
  ground: "#f2f4f6"
  surface: "#ffffff"
  surface-2: "rgba(18, 59, 69, 0.05)"
  surface-3: "rgba(18, 59, 69, 0.09)"
  text: "#142a30"
  text-2: "#3e5258"
  text-3: "#5a6b70"
  line: "rgba(16, 36, 42, 0.14)"
  grid: "rgba(16, 36, 42, 0.07)"
  zone-line: "#2e7d32"
  action-heating: "#eb6834"
  action-fogging: "#2a78d6"
  action-ventilation: "#1baf7a"
  action-dehumidification: "#6250d6"
  ok: "#1d7333"
  ok-bg: "#e5f2e7"
  warn: "#965500"
  warn-bg: "#fbf0dd"
  risk: "#bd2626"
  risk-bg: "#fbe6e5"
typography:
  body:
    fontFamily: "Rubik, system-ui, -apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Segoe UI, Noto Sans KR, Malgun Gothic, Roboto, Helvetica, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  title:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "1.07rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  page-title:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "1.6rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  numeral-hero:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "3.2rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
  numeral:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "1.6rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  label:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "0.87rem"
    fontWeight: 500
    lineHeight: 1.3
  small:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  key: "3px"
  chip: "8px"
  sm: "10px"
  well: "12px"
  md: "16px"
spacing:
  gap-phone: "16px"
  gap: "20px"
  panel: "20px"
  tap: "40px"
  tap-coarse: "44px"
components:
  topbar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    height: "64px"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "20px"
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "40px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.sm}"
  action-chip:
    textColor: "{colors.surface}"
    rounded: "{rounded.chip}"
    size: "28px"
  hour-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    width: "54px"
---

# Design System: Greenhouse Environment Tools

## Overview

The greenhouse hour read like a weather forecast. A farmer standing in the greenhouse opens the app on a phone, reads "now" (verdict, big temperature numeral, VPD, RH, condensation margin), reads the one recommended action and what it means, glances along the hourly row, and taps an hour. The researcher gets the same page on a laptop with the psychrometric chart taking the main column. The page refuses the grey analytics dashboard: one solid ink-teal shell, a pale ground, white work panels, and colour spent only on actions and risk.

Direction contract: `.impeccable/surfaces/index-html.md`. Product facts: `PRODUCT.md`. Tokens live in `style.css` `:root`; this file records them, it does not replace them.

## Colors

### Primary
- **Ink teal** (`--ink` #123b45): the header bar, primary buttons, the current hour column, the play button, the active segment text. `--ink-2` is its hover.
- **Sun** (`--sun` #f5c13d): the active-page underline (desktop tab, phone bottom bar), the dot over the current hour, the left mark on the Light input that drives the others, and the focus ring inside the ink header. Nothing else.

### Neutral
- **Ground** (#f2f4f6) behind everything; **surface** (#fff) for panels; **surface-2/3** for wells, hover and segmented controls.
- Text in three solid steps, each at least 5:1 on white and on the ground: `--text` #142a30, `--text-2` #3e5258 (labels), `--text-3` #5a6b70 (units, secondary). Chart grid and dividers use `--grid` and `--line`.

### Named Rules
- **Action colours are reserved.** Heating orange, fogging blue, ventilation green, dehumidification violet (with a 135° hatch and the letter D). They mark actions only, never decoration, never a series or a status. They are colour-blind validated; do not change them. White letters on them are below 4.5:1, so the letter is bold and the action is always also named in words nearby.
- **Status is never colour alone.** ok / warn / risk always ship with an icon (check, info, alert) and words.
- **Zone green** (`--zone`, `--zone-line`) belongs to the crop target zone on charts and the home list markers.

## Typography

Rubik (OFL-1.1, variable 300–900), self-hosted in `vendor/fonts/` (Latin and Latin-extended subsets, no request to Google Fonts, works offline). Korean has no Rubik glyphs and falls back to the platform Korean sans (Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic). Base size 15px on every screen, line height 1.55.

### Ramp
One fixed rem scale: 0.8 (small notes, KPI targets) · 0.87 (labels, table cells, legends) · 0.93 (controls, body in panels) · 1 (body) · 1.07 (h2 / section titles, verdict) · 1.2 (action name) · 1.33 (Light factors) · 1.6 (KPI numerals, page and module titles) · 3.2 (hero numerals). Home h1 and the Light hero use a clamp up to 2.75 / 3.2rem. Chart SVG text is 11–13px. Touch inputs stay at 16px so iOS does not zoom.

### Hierarchy
- Hero numeral: the current Tdb at 3.2rem / 500, tabular. Light hero PPFD per 1000 lux the same.
- Numerals: other KPIs 1.6rem / 500, hourly row 1.02rem / 500, all `font-variant-numeric: tabular-nums`.
- Titles: h2 and `h2.sec` 1.07rem / 600 in `--text`, sentence case (no tracked uppercase labels); h3 0.93rem / 600.
- Labels: 0.87rem / 500 in `--text-2`. Units are `small` next to the numeral in `--text-3`.
- Korean: `word-break: keep-all` so words never split.

## Layout

- Mobile first. Phone (≤720px): one column, order **now → decision → hourly row → chart**; page tabs move to a fixed white bottom bar (62px, icon over label, safe-area insets); body gets bottom padding for it.
- Tablet (721–1099px): the now column splits into two panels side by side above the hourly row and the chart. The platform name hides on module pages up to 1000px (the logo still links home).
- Desktop (≥1100px): chart left (`minmax(0,1fr)`), now + decision column right (400px, sticky under the header); the hourly row sits under the chart and stays inside the first viewport (chart height `clamp(360px, 100vh − 470px, 660px)`). Tools and Light use the same 400px side column.
- Gaps 20px (16px on phones); panel padding 20px (16px on phones). No horizontal page scroll at any width; wide content (hours, tables) scrolls inside its own panel.
- Settings: a page title, then one column at full content width (no max-width caps on text or panels, Ozik 2026-12-08).

## Elevation & Depth

Flat with one hairline-plus-soft shadow (`--shadow`) on panels. No nested cards: a panel holds rows, wells (`surface-2`) and dividers, never another shadowed card.

## Shapes

Radius scale: 3px (legend keys), 8px (chips, segment inner, small buttons), 10px (controls), 12px (wells, verdict, hour column, segment outer), 16px (panels), round for icon buttons. Icons are one authored SVG sprite in `index.html` (`#i-*`, 1.7 stroke, round caps), used through `<svg class="ic"><use href="#i-…"/></svg>`.

## Components

### Buttons and inputs
White with a 1px `rgba(16,36,42,.2)` outline, 40px min height (44px on coarse pointers), weight 500, ink text. `.btn-sm` 36px. `.primary` is ink. Inputs and selects match the outline; focus = ink border plus a 3px ink halo. Icon + label; icon-only buttons carry aria-labels. Segmented controls (`.seg`) are a `surface-3` track with a white raised active segment.

### Chips
`.achip`: 28px rounded square in the action colour with the bold letter (H, F, V, D). `.pair` = 46px chip split in two colours with both letters. `.in` = green check on `ok-bg`; `.none` = dash on `surface-3`. Used in the hourly row, the decision panel (40px there) and the time-series strip (letters only when the cell is wide enough for them).

### Cards / Containers
`.panel` / `.card` share one style. Settings sections are `<details class="card">` with a 58px summary row and an SVG chevron.

### Navigation
Solid ink top bar (64px): logo + platform name, the module switch, then the module's tabs pushed right. Tabs are on-ink text; the active tab gets a light wash and a 3px sun underline. ≤720px: tabs move to the white bottom bar with a sun top bar on the active tab.

### Platform shell
One platform, two modules. `.mod-switch` is a translucent segmented control on ink (Air | Light, `i-air`, `i-sun`); the active module is a white segment with ink text. `body[data-mod]` (home / air / light) decides which tabs show; on the home page the tabs (and the phone bottom bar) are hidden. Home: an h1 question and one lead line, then the two modules as two wide rows (`.mod`: the module's own drawing on the left, then name with icon, description, a three-item list with zone-green markers, and an ink "Open" button; stacked below 860px). The Light page (`.lc`) reuses panels, `h2.sec`, inputs and table rules; its spectrum uses the visible-light gradient, which is data, not decoration.

### Hourly forecast row (signature)
`#strip.hours`: one 54px column per hour (day label on day change, hour, Tdb°, action chip), horizontal scroll with snap and an edge fade, 72 hours around the active hour. The current hour is an ink column with a sun dot; it is centred on load and on every step. Tap = open that hour.

### Verdict
`#verdict`: the headline of the now panel, 1.07rem / 600 on a tinted banner with a 22px icon: "In the target zone" / "Outside the target zone" (+ ", risk alert"), in ok / warn / risk colours. The hour above it is a title ("Mon 2026-04-13, 03:00").

### Decision panel
Title "What to do". Each action: 40px chip, the action name at 1.2rem / 600, and the user-editable advice text (`actd.*`, Settings → Decision texts) under it. Then a label/value well (`dl.ends`): air afterwards (Tdb, W, VPD), enthalpy change (kJ/kg), energy (MJ, when the greenhouse size is set). Risk alerts follow; the threshold-alarm comparison closes the panel.

### Tables
Sticky header in `--surface-2-solid` so scrolled rows never show through; the header rule is an inset shadow because collapsed borders scroll away. Cells 0.87rem.

### Chart interaction
Wheel / two-finger pinch zooms around the pointer; drag pans (mouse always, one finger only while zoomed, so at full range one finger still scrolls the page). No hint or tip text on the page or in tooltips: the UI carries labels and values only.

### Browser surfaces
Themed selection (pale sun), focus ring (ink, sun inside the header), thin scrollbars, ink caret, tabular numerals in tables, outputs and number inputs.

## Do's and Don'ts

### Do:
- Lead every page with the decision: verdict, numbers, action.
- Give every new string an `en` and `ko` key in `js/i18n.js`.
- Check 390, 820 and 1440 widths and Korean before shipping (`node tools/smoke.mjs`).
- Run `.claude/skills/impeccable/scripts/impeccable detect --json <changed files>` after UI changes.

### Don't:
- Use unicode glyphs or emoji as icons; add to the SVG sprite instead.
- Add eyebrow/kicker labels, uppercase tracked labels, middle-dot meta strings, gradient text, coloured side borders over 1px, glass, or nested cards.
- Use action colours or the sun yellow for anything else.
- Add a dark theme, a framework or a build step without Ozik's approval. Fonts are self-hosted in `vendor/fonts/`, never loaded from a font CDN.
- Let a UI change alter what the DSS computes.

Interface revision 2026-12-10 (Ozik: "update tampilan besar-besaran"): replaces the 2026-11-13 small-type revision. 15px base on a fixed ramp, solid text tones, 40/44px controls (meets the 44px touch floor in PRODUCT.md), outlined buttons and inputs, solid ink header, sentence-case section titles, verdict as headline, advice text back in the decision panel, home as two module rows. The detector's "repeating stripes" advisory is the dehumidification hatch, a required secondary encoding, not decoration.
