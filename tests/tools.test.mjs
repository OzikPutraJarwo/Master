// Tools page maths: state from any two properties, mixing, process loads.
// Run: node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { solveState, mix, processCalc } from "../js/tools.js";
import { state, humRatioFromRH } from "../js/psychro.js";

const P = 101325;
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);

test("every pair of inputs returns the same state (25 °C, 50% RH)", () => {
  const ref = { t: 25, w: humRatioFromRH(25, 50, P) };
  const s = state(ref.t, ref.w, P);
  const vals = { tdb: 25, rh: 50, twb: s.Twb, tdp: s.Tdp, w: s.W * 1000, h: s.h, v: s.v, vpd: s.VPD / 1000 };
  const keys = Object.keys(vals);
  for (const a of keys) for (const b of keys) {
    if (a === b || (["tdp", "w"].includes(a) && ["tdp", "w"].includes(b))) continue;
    if ((a === "h" && b === "twb") || (a === "twb" && b === "h")) continue; // almost parallel lines
    const r = solveState([a, vals[a]], [b, vals[b]], P);
    assert.ok(!r.error, `${a}+${b}: ${r.error}`);
    near(r.t, 25, 0.05, `${a}+${b} t`);
    near(r.w * 1000, ref.w * 1000, 0.02, `${a}+${b} w`);
  }
});

test("invalid inputs are reported", () => {
  assert.equal(solveState(["tdb", 20], ["tdb", 25], P).error, "tools.errSame");
  assert.equal(solveState(["w", 8], ["tdp", 10], P).error, "tools.errDependent");
  assert.equal(solveState(["tdb", 20], ["rh", 150], P).error, "tools.errRange");
});

test("mixing equal flows lands between the two states", () => {
  const A = { t: 30, w: 0.012 }, B = { t: 10, w: 0.006 };
  const M = mix(A, B, 1000, 1000, P);
  assert.ok(M.t > 10 && M.t < 30 && M.w > 0.006 && M.w < 0.012);
  near(M.w, 0.009, 0.0003, "w about the mean");
});

test("sensible heating: no latent load, water 0", () => {
  const A = { t: 10, w: 0.006 }, B = { t: 20, w: 0.006 };
  const r = processCalc(A, B, 3600, P);       // 1 m³/s
  assert.equal(r.kind, "heat");
  near(r.latent, 0, 1e-9, "latent");
  near(r.water, 0, 1e-9, "water");
  near(r.total, (1 / state(10, 0.006, P).v) * (state(20, 0.006, P).h - state(10, 0.006, P).h), 1e-9, "total");
});
