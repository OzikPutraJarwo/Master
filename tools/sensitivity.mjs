// One-at-a-time sensitivity of the DSS summary to its parameters (for Paper Q1):
// each row changes one setting from the defaults and reports hours in zone,
// risk counts and the action mix. Same evaluate() as the app.
// Usage: node tools/sensitivity.mjs <inside.json|csv> <profile.json|csv> [out.csv]   (env HOURLY=1 as in run-dss)
import { readFileSync, writeFileSync } from "node:fs";
import { parseText, toSeries, toProfile, outsideFromSeries, toHourly } from "../js/data.js";
import { evaluate, summary } from "../js/report.js";
import { DEFAULT_ZONE } from "../js/zone.js";
import { DEFAULT_DSS, DEFAULT_BASELINE } from "../js/dss.js";

const [insidePath, profilePath, outPath] = process.argv.slice(2);
const P = 101325;
const read = (path) => parseText(readFileSync(path, "utf8"), path);
let series = toSeries(read(insidePath), P);
if (process.env.HOURLY === "1") series = toHourly(series);
const profile = toProfile(read(profilePath));
const outside = outsideFromSeries(series);

const SWEEP = [
  ["default", null, null],
  ...[0.25, 1].map((v) => ["dss.wRef", v]),
  ...[0.5, 2].map((v) => ["dss.tRef", v]),
  ...[0.9, 0.99].map((v) => ["dss.cosMin", v]),
  ...[1, 2].map((v) => ["zone.tTol", v]),
  ...[0.3, 0.7].map((v) => ["zone.vpdTol", v]),
  ...[1, 3].map((v) => ["zone.condMargin", v]),
];

const rows = SWEEP.map(([param, value]) => {
  const s = { zone: { ...DEFAULT_ZONE }, dss: { ...DEFAULT_DSS }, baseline: DEFAULT_BASELINE };
  if (param !== "default") { const [g, k] = param.split("."); s[g][k] = value; }
  return { param, value: value ?? "", ...summary(evaluate(series, profile, outside, s, P)) };
});
const acts = [...new Set(rows.flatMap((r) => Object.keys(r.actions)))].sort();
const head = ["param", "value", "n", "in_zone", "cond_risk", "dry_risk", ...acts];
const csv = [head.join(","), ...rows.map((r) => [r.param, r.value, r.n, r.inZone, r.condRisk, r.dryRisk, ...acts.map((a) => r.actions[a] || 0)].join(","))].join("\n") + "\n";
if (outPath) writeFileSync(outPath, csv);
process.stdout.write(csv);
