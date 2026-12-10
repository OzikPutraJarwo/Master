# CLAUDE.md: master.kodejarwo.com (repo Master)

Site for Ozik Putra Jarwo's master's thesis tools: since 2026-12-10 one platform, **Greenhouse Environment Tools**, with modules Air (psychrometric chart + DSS, formerly PsychroMol) and Light (light unit converter). Served by GitHub Pages from `main` (root), custom domain `master.kodejarwo.com` (`CNAME`), DNS at Cloudflare. A push to `main` deploys.

## Rules
- Commit and push straight to `main`, no PR (Ozik, 2026-12-04).
- **The site root is generated** from repo Master-Thesis (`node tools/export-github.mjs` writes `github/`; copy its contents to the root here: index.html, style.css, js/, vendor/, icon/, data/, README.md). Do not edit those here; edit and test in Master-Thesis (`node --test tests/dss.test.mjs tests/tools.test.mjs tests/light.test.mjs`). Keep CNAME, CLAUDE.md, LICENSE and the redirect stubs.
- Every commit that changes behaviour, structure, numbers or files updates this file (map + history) in the same commit.
- Static only: plain HTML, CSS, ES modules, D3 v7 (`vendor/d3.v7.min.js`); no build step, no framework, no CDN, no font service (Rubik is self-hosted in `vendor/fonts/`).
- Design rules live in Master-Thesis `DESIGN.md` (impeccable skill). Light theme only. Icons are inline SVG sprites, no emoji.
- Check 390, 820, 1440 px and Korean after UI changes; no horizontal page scroll.
- Repo `OzikPutraJarwo/App` (app.kodejarwo.com) is the old site: leave it unchanged (Ozik, 2026-12-04), except that its `/psychromol/`, `/psychrometric-mollier/` and `/lux-ppfd-irr/` are redirect stubs to this site's `/psychromol/` and `/light/` (Ozik, 2026-12-08), which are themselves stubs to `/#chart` and `/#light`. Keep both stubs here.

## Map
| Path | Content |
|---|---|
| `index.html`, `style.css`, `js/`, `vendor/`, `icon/`, `data/`, `README.md` | **Generated** copy of the platform from Master-Thesis `github/`. Home `#home` (choose Air or Light), Air `#chart` `#series` `#tools`, Light `#light`, shared `#settings`. Light calculation in `js/light.js` + `js/spectra.js` (thesis Chapter 2, unchanged from App commit a0df748) |
| `psychromol/index.html` | Redirect stub to `/#chart` (keeps query and hash) |
| `light/index.html` | Redirect stub to `/#light` (keeps query and hash) |
| `CNAME` | `master.kodejarwo.com` |

## History
- 2026-12-04: Site created (Ozik): landing page, `psychromol/` from Master-Thesis `github/` (same as App `psychromol/` at that date), Light Unit Converter redesigned in the PsychroMol look at `/light/`. Calculation unchanged from App commit a0df748 (tests confirm the Chapter 2 factors). Differences from the old converter: a source is preselected (Sunlight, 10 000 lux), values keep when the source changes, "Total irradiance" is labelled "Irradiance (350–800 nm)", factors shown as six "1 unit = …" rows instead of the "Converted" row, table has a totals row and CSV export, Korean UI, fewer axis ticks on phones. Impact: thesis Chapter 2 section 2.3.7 (UI description, Figures 2.4/2.5, URL, "English only" limitation) should be updated to the new page.
- 2026-12-08: App repo (commit 6e0698f, Ozik's ask): app.kodejarwo.com/psychromol/ and /psychrometric-mollier/ redirect to `/psychromol/` here, /lux-ppfd-irr/ redirects to `/light/` (query and hash kept); App home cards link here. No change to files in this repo. Impact: the only public URLs for both tools are now on master.kodejarwo.com.
- 2026-12-08: UI cleanup (Ozik): Light converter drops the tip/info texts (PPFD-per-klux note, "type in any field" hint, `.totals` line, table row count and note) and the `max-width` caps (`.method p`, landing `.lead`/`.intro`); table header/footer get a z-index and an inset rule so they stay solid while scrolling; spectrum left margin 56 px on phones (y tick labels no longer touch the axis title). `psychromol/` re-exported from Master-Thesis (pan the zoomed chart, solid sticky table headers, hint texts removed). Numbers unchanged (tests pass). Impact: thesis Chapter 2 screenshots updated (tesis/gambar-chapter2/v2-8dec/).
- 2026-12-10: Air and Light merged into one platform, "Greenhouse Environment Tools" (professor's ask via Ozik; name chosen by Ozik). The platform (Master-Thesis commit 0940526) now sits at the site root; the old landing page, `assets/`, the stand-alone `light/` converter and `tests/` are gone (the converter and its test moved to Master-Thesis unchanged). `/psychromol/` and `/light/` are redirect stubs. Numbers unchanged. Impact: thesis/PPT use https://master.kodejarwo.com/ as the one URL; Air and Light are modules of the platform.
