# Greenhouse Environment Tools

One free web platform for greenhouse environment analysis, from the master's thesis *Responsive Web-Based Psychrometric Chart and Spectrum-Based Light Unit Converter for Greenhouse Environment Analysis* (Ozik Putra Jarwo, Horticultural Science, Mokpo National University). Open it and choose a module:

- **Air**: psychrometric chart with hourly decision support. Every hour the inside air is compared with a crop target zone, condensation and dry-stress risk are flagged, and the action whose process path (heating, fogging, ventilation, dehumidification) brings the air back into the zone is recommended. The Mollier (h–x) diagram is an alternative view.
- **Light**: spectrum-based conversion between illuminance (lux), PPFD and irradiance (W·m⁻²) for sunlight and seven horticultural LEDs, with every step of the calculation.

Live: https://master.kodejarwo.com/ (old links `/psychromol/` and `/light/` redirect here).

- Static HTML, CSS and ES modules; the only library is D3 v7 (`vendor/`). No build step, no server. English and Korean.
- Air opens with a demo (Korean squash and tomato, hourly over three months). The demo data are **simulated**, not sensor measurements. Your own data: Settings → My file (CSV/JSON) or API (JSON). Data stay in your browser.

## Develop

This repository is the only one in use: source, tests, tools, docs and the live site. Read `CLAUDE.md` first (rules, module map, method, change log) and `knowledge/` (explanations in Indonesian: app, thesis, defense slides, workflow). **Every change must update `CLAUDE.md` and the affected `knowledge/` files in the same commit.**

```
python3 -m http.server 8000                                              # http://localhost:8000
node --test tests/dss.test.mjs tests/tools.test.mjs tests/light.test.mjs # tests
```

Push to `main` deploys (GitHub Pages, custom domain in `CNAME`). License: MIT.
