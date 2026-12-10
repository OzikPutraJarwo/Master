---
name: PsychroMol
description: The greenhouse hour, read like a weather forecast, with the decision on the psychrometric chart.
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
  text: "rgba(16, 36, 42, 0.88)"
  text-2: "rgba(16, 36, 42, 0.64)"
  text-3: "rgba(16, 36, 42, 0.46)"
  line: "rgba(16, 36, 42, 0.12)"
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
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.6
  title:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "1.07rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  numeral-hero:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "clamp(2.6rem, 9vw, 3.2rem)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.03em"
  numeral:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "1.4rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  label:
    fontFamily: "{typography.body.fontFamily}"
    fontSize: "0.8rem"
    fontWeight: 550
    lineHeight: 1.3
rounded:
  sm: "10px"
  md: "16px"
  chip: "7px"
spacing:
  gap-phone: "12px"
  gap: "16px"
  panel: "18px"
  tap: "34px"
  tap-coarse: "40px"
components:
  topbar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    height: "56px"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "18px"
  button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: "34px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.sm}"
  action-chip:
    textColor: "{colors.surface}"
    rounded: "{rounded.chip}"
    size: "26px"
  hour-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    width: "50px"
---

# Design System: PsychroMol

## Overview

The greenhouse hour read like a weather forecast. A farmer standing in the greenhouse opens the app on a phone, reads "now" (verdict, big temperature numeral, VPD, RH, condensation margin), reads the one recommended action, glances along the hourly row, and taps an hour. The researcher gets the same page on a laptop with the psychrometric chart taking the main column. The page refuses the grey analytics dashboard: one ink-teal shell, a pale sky ground, white work panels, and colour spent only on actions and risk.

Direction contract: `.impeccable/surfaces/index-html.md`. Product facts: `PRODUCT.md`. Tokens live in `style.css` `:root`; this file records them, it does not replace them.

## Colors

### Primary
- **Ink teal** (`--ink` #123b45): header bar, primary buttons, the current hour column, the play button. `--ink-2` is its hover.
- **Sun** (`--sun` #f5c13d): the active-page underline and the dot over the current hour. Nothing else.

### Neutral
- **Ground** (#e8eff1) behind everything; **surface** (#fff) for panels; **surface-2/3** for wells, hover and segmented controls.
- Text in three steps: `--text`, `--text-2`, `--text-3`. Chart grid and dividers use `--grid` and `--line`.

### Named Rules
- **Action colours are reserved.** Heating orange, fogging blue, ventilation green, dehumidification violet (with a 135° hatch and the letter D). They mark actions only, never decoration, never a series or a status. They are colour-blind validated; do not change them.
- **Status is never colour alone.** ok / warn / risk always ship with an icon (check, info, alert) and words.
- **Zone green** (`--zone`, `--zone-line`) belongs to the crop target zone on charts.

## Typography

Rubik (OFL-1.1, variable 300–900), chosen by Ozik in the "New Interface" (2026-11-13) and self-hosted in `vendor/fonts/` (Latin and Latin-extended subsets, no request to Google Fonts, works offline). Korean has no Rubik glyphs and falls back to the platform Korean sans (Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic). Base size 13.5px (13px on phones), line height 1.6.

### Hierarchy
- Hero numeral: the current Tdb, `clamp(2.6rem, 9vw, 3.2rem)`, weight 750, tabular.
- Numerals: other KPIs 1.4rem / 700, hourly row 1rem / 700, all `font-variant-numeric: tabular-nums`.
- Titles: h2 1.07rem / 650; h3 0.93rem / 650.
- Labels: 0.8rem / 550 in `--text-2`. Units are `small` next to the numeral.
- Korean: `word-break: keep-all` so words never split.

## Layout

- Mobile first. Phone (≤720px): one column, order **now → decision → hourly row → chart**; page tabs move to a fixed bottom bar (icon over label, safe-area insets); body gets bottom padding for it.
- Tablet (721–1099px): the now column splits into two panels side by side above the hourly row and the chart.
- Desktop (≥1100px): chart left (`minmax(0,1fr)`), now + decision column right (380px, sticky under the header); the hourly row sits under the chart and stays inside the first viewport (chart height `clamp(380px, 100vh − 390px, 680px)`).
- Gaps 16px (12px on phones); panel padding 18px (14px on phones). No horizontal page scroll at any width; wide content (hours, tables) scrolls inside its own panel.
- Settings: one column, full content width (no max-width caps on text or panels, Ozik 2026-12-08).

## Elevation & Depth

Flat with one soft shadow (`--shadow`) on panels. No nested cards: a panel holds rows, wells (`surface-2`) and dividers, never another shadowed card.

## Shapes

Panels 12px, controls 8px, action chips 7px, segmented pills 10px outer / 7px inner. Icons are one authored SVG sprite in `index.html` (`#i-*`, 1.75 stroke, round caps), used through `<svg class="ic"><use href="#i-…"/></svg>`.

## Components

### Buttons
White with a 1px line, 40px min height (44px on coarse pointers). `.primary` is ink. Icon + label; on phones the chart toolbar may hide labels visually (kept for screen readers).

### Chips
`.achip`: 26px rounded square in the action colour with the action's letter (H, F, V, D). `.pair` = 40px chip split in two colours with both letters (a two-action "pair" recommendation, e.g. H|V). `.in` = green check on `ok-bg`; `.none` = dash on `surface-3`. Used in the hourly row, the decision panel and anywhere an action is named.

### Cards / Containers
`.panel` / `.card` share one style. Settings sections are `<details class="card">` with an SVG chevron.

### Navigation
Ink top bar: brand left, Chart / Time series / Tools centre-left, Settings right; the active tab has a 3px sun underline. ≤720px: fixed bottom bar.

### Platform shell (since 2026-12-10)
One platform, "Greenhouse Environment Tools", with two modules. Header: logo (`icon/platform.svg`) + platform name (links to `#home`), the module switch `.mod-switch` (segmented Air | Light, each with an SVG icon: `i-air`, `i-sun`), then the active module's tabs pushed right; Settings is shared. `body[data-mod]` (home / air / light) decides which tabs show; on the home page the tabs (and the phone bottom bar) are hidden. ≤ 520 px the platform name hides on module pages. Home: an h1 question, one lead line, two equal `.mod` cards (art from the engine/spectrum, ink badge icon, name, kind, description, fact pills, ink CTA). The Light page (`.lc`) reuses panels, `h2.sec`, inputs and table rules; its spectrum uses the visible-light gradient, which is data, not decoration.

### Hourly forecast row (signature)
`#strip.hours`: one 50px column per hour (day label on day change, hour, Tdb°, action chip), horizontal scroll with snap and an edge fade, 72 hours around the active hour. The current hour is an ink column with a sun dot; it is centred on load and on every step. Tap = open that hour.

### Tables
Sticky header in `--surface-2-solid` (the `surface-2` tint pre-mixed on white) so scrolled rows never show through; the header rule is an inset shadow because collapsed borders scroll away.

### Chart interaction
Wheel / two-finger pinch zooms around the pointer; drag pans (mouse always, one finger only while zoomed, so at full range one finger still scrolls the page). No hint or tip text on the page or in tooltips: the UI carries labels and values only.

### Verdict
`#verdict`: one line under the hour, icon + "In the crop zone" / "Outside the crop zone" (+ "risk"), in ok / warn / risk colours.

## Do's and Don'ts

### Do:
- Lead every page with the decision: verdict, numbers, action.
- Give every new string an `en` and `ko` key in `js/i18n.js`.
- Check 390, 820 and 1440 widths and Korean before shipping.
- Run `.claude/skills/impeccable/scripts/impeccable detect --json <changed files>` after UI changes.

### Don't:
- Use unicode glyphs or emoji as icons; add to the SVG sprite instead.
- Add eyebrow/kicker labels, gradient text, coloured side borders over 1px, glass, or nested cards.
- Use action colours or the sun yellow for anything else.
- Add a dark theme, a framework or a build step without Ozik's approval. Fonts are self-hosted in `vendor/fonts/`, never loaded from a font CDN.
- Let a UI change alter what the DSS computes.

Interface revision 2026-11-13 (Ozik, "New Interface"): smaller type (13–13.5px), 34px controls on mouse / 40px on touch, 16px panel radius, softer translucent neutrals, icon-only buttons with aria-labels, back link to app.kodejarwo.com. Values above follow that revision. Not canonized: touch targets below the 44px floor in PRODUCT.md, kept as Ozik's choice. The detector's "repeating stripes" advisory is the dehumidification hatch, a required secondary encoding, not decoration.
