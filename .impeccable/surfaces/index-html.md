---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

## Scope

The whole platform shell (index.html): Home, Air (Chart, Time series, Tools), Light (Converter), Settings. Visitor mode: Operate. Primary user: farmer on a phone in the greenhouse; secondary: researcher on a laptop.

## Job

Read the current inside air, see whether it is in the crop zone, see the recommended action and its path on the chart, step through hours. Constraints: method and numbers unchanged; light only; EN/KO; action colours fixed; D3 only; no build step.

## Direction contract

THESIS: The greenhouse hour read like a weather forecast. Refuses the grey analytics dashboard with a slider and a card grid.
OWN-WORLD: Forecast-broadcast palette: deep ink-teal shell (header, active states), pale sky-tinted ground, white work panels, large tabular numerals in a system Korean-capable sans, crop-zone green, action colours as fixed signals, red/amber only for risk.
STORY: The farmer opens the app, reads "now" (temperature, VPD, verdict), reads the one action and why, glances at the coming/past hours, and taps an hour to check it.
FIRST VIEWPORT: Phone: solid ink-teal header with logo and Air | Light switch, page tabs in a white bottom bar; a "now" panel (hour, verdict, big Tdb/VPD/RH numerals); the action panel; the hourly forecast row; the chart below. Desktop: chart left with the hourly row under it, now + action column right.
FORM: Weather-forecast broadcast graphics (KMA hourly forecast), candidate 3 of 7. seed:081379afad96bf76
SIGNATURE: The hourly forecast row: each hour a column with time, Tdb numeral and an action chip (letter + colour), current hour raised; it replaces the slider strip and scrolls horizontally.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
REVISION 2026-12-10: same thesis and signature; system rebuilt for legibility (15px ramp, solid text tones, 40/44px controls, solid ink header, verdict headline, advice in the decision panel, home as two module rows). See DESIGN.md.
