// Verifies the engine against PsychroLib (ASHRAE 2017, SI) on a Tdb × RH grid
// and prints the Table 3 metrics (MAE, max AE, RMSE, MRE %). Optionally also
// reports the old Magnus engine of the live app for comparison.
// Usage: node tests/verify-psychrolib.mjs <psychrolib.js> [csv out] [old psychro.js]
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as engine from "../js/psychro.js";

const require = createRequire(import.meta.url);
const plib = require(process.argv[2]); // PsychroLib JS exports an instance
plib.SetUnitSystem(plib.SI);

// Old engine: path to psychrometric-mollier/js/psychro.js from OzikPutraJarwo/App (optional 4th argument).
const oldPath = process.argv[4];
const oldSrc = oldPath ? readFileSync(oldPath, "utf8") : null;
const old = oldSrc ? new Function(oldSrc + "; return { Psychro, calculateAllProperties };")() : null;

const P = 101325;
const TDB = Array.from({ length: 10 }, (_, i) => i * 5);        // 0–45 °C
const RH = Array.from({ length: 10 }, (_, i) => (i + 1) * 10);   // 10–100 %

const props = [
  ["Dew-point temperature (°C)", "Tdp", 1],
  ["Wet-bulb temperature (°C)", "Twb", 1],
  ["Humidity ratio (g/kg dry air)", "W", 1000],
  ["Vapour pressure deficit (kPa)", "VPD", 1e-3],
  ["Enthalpy (kJ/kg dry air)", "h", 1],
  ["Specific volume (m³/kg dry air)", "v", 1],
  ["Vapour pressure (kPa)", "Pw", 1e-3],
  ["Saturation vapour pressure (kPa)", "Pws", 1e-3],
];

function reference(t, rh) {
  const w = plib.GetHumRatioFromRelHum(t, rh / 100, P);
  const pws = plib.GetSatVapPres(t);
  const pw = plib.GetVapPresFromHumRatio(w, P);
  return {
    Tdp: plib.GetTDewPointFromHumRatio(t, w, P),
    Twb: plib.GetTWetBulbFromHumRatio(t, w, P),
    W: w, VPD: pws - pw, h: plib.GetMoistAirEnthalpy(t, w) / 1000,
    v: plib.GetMoistAirVolume(t, w, P), Pw: pw, Pws: pws,
  };
}
const fromNew = (t, rh) => engine.state(t, engine.humRatioFromRH(t, rh, P), P);
function fromOld(t, rh) {
  const { t: tt, w } = old.Psychro.solveRobust("Tdb", t, "RH", rh, P);
  return old.calculateAllProperties(tt, w, P);
}

const rows = [];
for (const t of TDB) for (const rh of RH) rows.push({ t, rh, ref: reference(t, rh), nw: fromNew(t, rh), od: old ? fromOld(t, rh) : null });

function metrics(key, scale, which, set) {
  const abs = [], rel = [];
  for (const r of set) {
    const a = r[which][key] * scale, b = r.ref[key] * scale;
    abs.push(Math.abs(a - b));
    if (Math.abs(b) > 1e-9) rel.push(Math.abs(a - b) / Math.abs(b) * 100);
  }
  const mean = (x) => x.reduce((s, v) => s + v, 0) / x.length;
  return { mae: mean(abs), max: Math.max(...abs), rmse: Math.sqrt(mean(abs.map((x) => x * x))), mre: mean(rel) };
}

const fmt = (x) => x === 0 ? "0" : Math.abs(x) < 1e-3 ? x.toExponential(2) : x.toPrecision(3);
// Below 0 °C PsychroLib's dew point is over ice (frost point); the old engine
// uses water there. "dp>0" keeps the points with a dew point above freezing,
// which covers the greenhouse range.
const subsets = { all: rows, "dp>0": rows.filter((r) => r.ref.Tdp > 0.01) };
const out = ["engine,subset,n,property,MAE,maxAE,RMSE,MRE_percent"];
for (const which of old ? ["nw", "od"] : ["nw"]) for (const [name, set] of Object.entries(subsets)) {
  const eng = which === "nw" ? "hyland-wexler" : "magnus-live";
  console.log(`\n${eng} vs PsychroLib, subset ${name}, n=${set.length}, P=${P} Pa`);
  console.log("Property".padEnd(36) + "MAE".padStart(10) + "maxAE".padStart(10) + "RMSE".padStart(10) + "MRE%".padStart(10));
  for (const [label, key, scale] of props) {
    const m = metrics(key, scale, which, set);
    console.log(label.padEnd(36) + [m.mae, m.max, m.rmse, m.mre].map((x) => fmt(x).padStart(10)).join(""));
    out.push([eng, name, set.length, `"${label}"`, m.mae, m.max, m.rmse, m.mre].join(","));
  }
}
if (process.argv[3]) writeFileSync(process.argv[3], out.join("\n") + "\n");
