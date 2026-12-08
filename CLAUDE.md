# CLAUDE.md: master.kodejarwo.com (repo Master)

Site for Ozik Putra Jarwo's master's thesis tools. Served by GitHub Pages from `main` (root), custom domain `master.kodejarwo.com` (`CNAME`), DNS at Cloudflare. A push to `main` deploys.

## Rules
- Commit and push straight to `main`, no PR (Ozik, 2026-12-04). Run `node --test tests/light.test.mjs` before committing.
- Every commit that changes behaviour, structure, numbers or files updates this file (map + history) in the same commit.
- Static only: plain HTML, CSS, ES modules, D3 v7 (`assets/vendor/d3.v7.min.js`); no build step, no framework, no CDN, no font service (Rubik is self-hosted in `assets/fonts/`).
- Look = PsychroMol (glass header, ink teal `#123b45`, ground `#f2f4f6`, white panels, Rubik). Tokens live in `assets/site.css`; the PsychroMol design rules are in Master-Thesis `DESIGN.md`. Only difference: `--text-2/3` are darker (0.70/0.62) to pass WCAG AA. Light theme only. Icons are inline SVG sprites, no emoji.
- Check 390, 820, 1440 px and Korean after UI changes; no horizontal page scroll.
- Repo `OzikPutraJarwo/App` (app.kodejarwo.com) is the old site: leave it unchanged (Ozik, 2026-12-04), except that its `/psychromol/`, `/psychrometric-mollier/` and `/lux-ppfd-irr/` are redirect stubs to this site (Ozik, 2026-12-08). Do not move these paths here without updating those stubs.

## Map
| Path | Content |
|---|---|
| `index.html`, `assets/home.css`, `assets/home.js` | Landing page: thesis title, author, one card per tool (inline SVG illustrations generated from the PsychroMol engine and spectrum C), EN/KO |
| `assets/site.css` | Shared tokens, header, panels, controls (copied from PsychroMol) |
| `assets/lang.js` | Tiny i18n (`data-i18n`, `data-i18n-html`, `data-i18n-attr`), language in localStorage `master-lang`, buttons `[data-lang]` |
| `assets/icon.svg`, `light/icon.svg` | Favicons |
| `psychromol/` | **Generated** copy of PsychroMol from repo Master-Thesis (`node tools/export-github.mjs` writes `github/`; copy its contents here). Do not edit here; edit in Master-Thesis. Back link `../` = landing page |
| `light/index.html`, `light/style.css`, `light/js/app.js` | Light Unit Converter UI: source picker + "PPFD per 1000 lux", three linked inputs (lux, PPFD 400–700 nm, irradiance 350–800 nm), D3 spectrum with PAR band and hover readout, six conversion factors + totals, per-wavelength table with totals row and CSV, method note. State in localStorage `master-light-v1` |
| `light/js/light.js` | Pure calculation (thesis Chapter 2, Eqs. 2.1–2.3): K_m 683 lm/W, PPFD constant 8.359e-3, lux 350–800 nm, PPFD 400–700 nm, irradiance 350–800 nm; `analyse`, `convert`, `rows`, `toCSV` |
| `light/js/spectra.js` | Spectra (mW·m⁻²·nm⁻¹, 350–800 nm, 1 nm) and CIE V(λ), copied unchanged from App `lux-ppfd-irr/script.js` at commit a0df748. ids: `sun` (ASTM G173 AM1.5 global), `A`–`G` = the seven LEDs in the order of thesis Table 2.1 |
| `tests/light.test.mjs` | PPFD per klux of every source (sun 18.11, A 17.32, B 50.00, C 26.86, D 16.95, E 19.40, F 19.88, G 19.76), thesis example (10 000 lux under C → 268.6 PPFD), column sums |

## History
- 2026-12-04: Site created (Ozik): landing page, `psychromol/` from Master-Thesis `github/` (same as App `psychromol/` at that date), Light Unit Converter redesigned in the PsychroMol look at `/light/`. Calculation unchanged from App commit a0df748 (tests confirm the Chapter 2 factors). Differences from the old converter: a source is preselected (Sunlight, 10 000 lux), values keep when the source changes, "Total irradiance" is labelled "Irradiance (350–800 nm)", factors shown as six "1 unit = …" rows instead of the "Converted" row, table has a totals row and CSV export, Korean UI, fewer axis ticks on phones. Impact: thesis Chapter 2 section 2.3.7 (UI description, Figures 2.4/2.5, URL, "English only" limitation) should be updated to the new page.
- 2026-12-08: App repo (commit 6e0698f, Ozik's ask): app.kodejarwo.com/psychromol/ and /psychrometric-mollier/ redirect to `/psychromol/` here, /lux-ppfd-irr/ redirects to `/light/` (query and hash kept); App home cards link here. No change to files in this repo. Impact: the only public URLs for both tools are now on master.kodejarwo.com.
- 2026-12-08: UI cleanup (Ozik): Light converter drops the tip/info texts (PPFD-per-klux note, "type in any field" hint, `.totals` line, table row count and note) and the `max-width` caps (`.method p`, landing `.lead`/`.intro`); table header/footer get a z-index and an inset rule so they stay solid while scrolling; spectrum left margin 56 px on phones (y tick labels no longer touch the axis title). `psychromol/` re-exported from Master-Thesis (pan the zoomed chart, solid sticky table headers, hint texts removed). Numbers unchanged (tests pass). Impact: thesis Chapter 2 screenshots updated (tesis/gambar-chapter2/v2-8dec/).
