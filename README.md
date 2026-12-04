# Greenhouse Environment Tools

Two free web tools from the master's thesis *Responsive Web-Based Psychrometric Chart and Spectrum-Based Light Unit Converter for Greenhouse Environment Analysis* (Ozik Putra Jarwo, Horticultural Science, Mokpo National University).

Live: https://master.kodejarwo.com/

| Path | Tool | Thesis |
|---|---|---|
| `/psychromol/` | **PsychroMol**, psychrometric chart with hourly decision support for greenhouse air | Chapter 1 |
| `/light/` | **Light Unit Converter**, spectrum-based conversion between lux, PPFD and W·m⁻² | Chapter 2 |

Static HTML, CSS and ES modules; the only library is D3 v7. No build step, no server. English and Korean.

Run locally: `python3 -m http.server 8000` in this folder, then open http://localhost:8000. Tests: `node --test tests/light.test.mjs`.
