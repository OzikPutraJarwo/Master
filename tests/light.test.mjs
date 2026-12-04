// Conversion factors of the stored spectra (thesis Chapter 2, Table 2.3 and Section 2.4).
// Run: node --test tests/light.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { SOURCES } from "../light/js/spectra.js";
import { analyse, convert, rows } from "../light/js/light.js";

const klx = (id) => analyse(SOURCES.find((s) => s.id === id).wave).f.luxToPpfd * 1000;

test("every source has 451 values, 350–800 nm", () => {
  for (const s of SOURCES) {
    assert.equal(s.wave.length, 451);
    assert.equal(s.wave[0][0], 350);
    assert.equal(s.wave.at(-1)[0], 800);
  }
});

test("PPFD per 1000 lux matches Chapter 2", () => {
  const want = { sun: 18.11, A: 17.32, B: 50.00, C: 26.86, D: 16.95, E: 19.40, F: 19.88, G: 19.76 };
  for (const [id, v] of Object.entries(want)) {
    assert.ok(Math.abs(klx(id) - v) < 0.006, `${id}: ${klx(id)} vs ${v}`);
  }
});

test("thesis example: 10 000 lux under source C", () => {
  const a = analyse(SOURCES.find((s) => s.id === "C").wave);
  const r = convert(a, "lux", 10000);
  assert.ok(Math.abs(r.ppfd - 268.6) < 0.5, String(r.ppfd));
  assert.ok(Math.abs(r.wm2 - 53) < 1, String(r.wm2));
  const back = convert(a, "ppfd", r.ppfd);
  assert.ok(Math.abs(back.lux - 10000) < 1e-6);
  assert.ok(Math.abs(convert(a, "wm2", r.wm2).ppfd - r.ppfd) < 1e-9);
});

test("per-wavelength contributions sum to the totals", () => {
  const a = analyse(SOURCES[3].wave);
  const r = rows(SOURCES[3].wave);
  const sum = (k) => r.reduce((s, x) => s + x[k], 0);
  assert.ok(Math.abs(sum("ppfd") - a.ppfd) < 1e-12);
  assert.ok(Math.abs(sum("lux") - a.lux) < 1e-12);
  assert.equal(r.find((x) => x.nm === 399).ppfd, 0);
  assert.equal(r.find((x) => x.nm === 701).ppfd, 0);
});
