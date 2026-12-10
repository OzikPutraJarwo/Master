// Runs the DSS over a dataset and writes the per-row CSV (same code as the app).
// Usage: node tools/run-dss.mjs <inside.json|csv> <profile.json|csv> [outside.csv|-] [out.csv]
//        options via env: VOLUME (m³), ACTUATORS (comma list), STATION, TREF, WREF, COSMIN,
//        HOURLY=1 (average sub-hourly rows to hourly means first)
import { readFileSync, writeFileSync } from "node:fs";
import { parseText, toSeries, toProfile, filterStation, outsideFromSeries, toHourly } from "../js/data.js";
import { evaluate, toCSV, summary } from "../js/report.js";
import { DEFAULT_ZONE } from "../js/zone.js";
import { DEFAULT_DSS, DEFAULT_BASELINE, ACTIONS } from "../js/dss.js";

const [insidePath, profilePath, outsidePath, outPath] = process.argv.slice(2);
const P = 101325;
const read = (path) => parseText(readFileSync(path, "utf8"), path);

let series = toSeries(read(insidePath), P);
if (process.env.HOURLY === "1") series = toHourly(series);
const profile = toProfile(read(profilePath));
// Outside air: KMA ASOS CSV if given, otherwise optional outside columns in the data (as in the app).
const outside = outsidePath && outsidePath !== "-" ? toSeries(filterStation(read(outsidePath), process.env.STATION || "Muan"), P) : outsideFromSeries(series);

const on = process.env.ACTUATORS ? process.env.ACTUATORS.split(",") : null;
const env = (k, d) => (process.env[k] ? Number(process.env[k]) : d);
const settings = {
  zone: DEFAULT_ZONE,
  baseline: DEFAULT_BASELINE,
  dss: {
    ...DEFAULT_DSS,
    tRef: env("TREF", DEFAULT_DSS.tRef),
    wRef: env("WREF", DEFAULT_DSS.wRef),
    cosMin: env("COSMIN", DEFAULT_DSS.cosMin),
    volume: env("VOLUME", 0),
    actuators: on ? Object.fromEntries(ACTIONS.map((a) => [a, on.includes(a)])) : DEFAULT_DSS.actuators,
  },
};

const results = evaluate(series, profile, outside, settings, P);
if (outPath) writeFileSync(outPath, toCSV(results));
console.log(JSON.stringify(summary(results), null, 2));
