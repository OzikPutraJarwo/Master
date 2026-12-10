# Greenhouse Environment Tools

One free web platform for greenhouse environment analysis, from the master's thesis of Ozik Putra Jarwo (Horticultural Science, Mokpo National University). Open it and choose a module:

- **Air**: psychrometric chart with hourly decision support. Every hour the inside air is compared with a crop target zone, condensation and dry-stress risk are flagged, and the action whose process path (heating, fogging, ventilation, dehumidification) brings the air back into the zone is recommended. The Mollier (h–x) diagram is an alternative view.
- **Light**: spectrum-based conversion between illuminance (lux), PPFD and irradiance (W·m⁻²) for sunlight and seven horticultural LEDs, with every step of the calculation.

Live: https://master.kodejarwo.com/ (old links /psychromol/ and /light/ redirect here)

- Static HTML, CSS and ES modules; the only library is D3 v7 (`vendor/`). No build step, no server.
- Air opens with a demo: Korean Squash (애호박) and Tomato, hourly over three months. The demo data are **simulated**, not sensor measurements. Your own data: Settings → My file (CSV/JSON) or API (JSON). Data stay in your browser.
- English and Korean.

Run locally: `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

This folder is generated from the development repository (`node tools/export-github.mjs`); edit there, not here.
