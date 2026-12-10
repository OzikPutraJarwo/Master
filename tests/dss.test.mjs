// DSS checks on example states (humid night, hot dry noon) and on the demo set.
// Run: node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseText, toSeries, toProfile, extractRecords, outsideFromSeries, toTime, outsideLookup, toHourly } from "../js/data.js";
import { humRatioFromRH, state } from "../js/psychro.js";
import { buildZone } from "../js/zone.js";
import { recommend } from "../js/dss.js";
import { evaluate, summary } from "../js/report.js";
import { DEFAULT_ZONE } from "../js/zone.js";
import { DEFAULT_DSS, DEFAULT_BASELINE } from "../js/dss.js";

const read = (f) => parseText(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"), f);
const profile = toProfile(read("profiles/aehobak-literature.json"));
const pt = (t, w) => ({ t, w, state: state(t, w, 101325) });
const zoneAt = (h) => buildZone(profile[h]);
const humidNight = pt(13, 0.0088);  // 05:00, RH ≈ 94 %
const hotNoon = pt(32, 0.015);      // 13:00, VPD > 2 kPa
const warmMorning = pt(28, 0.017);  // 10:00

test("literature profile: 24 hours, day 23.5 °C / 1.0 kPa, night 14 °C / 0.5 kPa", () => {
  assert.equal(profile.length, 24);
  assert.deepEqual([profile[13].tdb, profile[13].vpd, profile[5].tdb, profile[5].vpd], [23.5, 1.0, 14, 0.5]);
});

test("humid night 05:00 → heating into the zone", () => {
  const r = recommend(humidNight, zoneAt(5));
  assert.deepEqual(r.actions, ["heating"]);
  assert.ok(r.end.t > 14.9 && r.end.t < 15.3);
});

test("hot dry noon 13:00 → fogging along the wet-bulb line, stops short of the zone", () => {
  const r = recommend(hotNoon, zoneAt(13));
  assert.deepEqual(r.actions, ["fogging"]);
  assert.equal(r.match, "partial");
  assert.ok(Math.abs(r.end.t - 26.1) < 0.2);
  assert.ok(Math.abs(r.end.state.Twb - r.state.Twb) < 0.01);
});

test("only installed actuators are recommended", () => {
  const r = recommend(humidNight, zoneAt(5), null, { actuators: { heating: false, fogging: true } });
  assert.ok(!r.actions.includes("heating"));
});

test("ventilation needs outside air that brings the state closer", () => {
  const Z = zoneAt(10);
  assert.ok(!recommend(warmMorning, Z).actions.includes("ventilation"));
  const cool = recommend(warmMorning, Z, { t: 12, w: 0.006 }, { actuators: { ventilation: true } });
  assert.deepEqual(cool.actions, ["ventilation"]);
  const hot = recommend(warmMorning, Z, { t: 35, w: 0.02 }, { actuators: { ventilation: true, heating: false, fogging: false } });
  assert.ok(!hot.actions.includes("ventilation"));
});

test("demo Korean Squash summary (regression; simulated data, not for results)", () => {
  const series = toSeries(read("demo/aehobak-synthetic-2026-03-05.json"));
  const s = summary(evaluate(series, profile, outsideFromSeries(series), { zone: DEFAULT_ZONE, dss: DEFAULT_DSS, baseline: DEFAULT_BASELINE }));
  assert.equal(s.n, 2208);
  assert.equal(s.inZone, 581);
  assert.deepEqual([s.condRisk, s.condCaughtByRH, s.dryRisk, s.dryCaughtByRH], [242, 179, 564, 363]);
});

test("API JSON: list path, user field map with dotted paths, outside columns", () => {
  const json = { status: "ok", result: { readings: [
    { ts: "2026-10-13 07:00:00", sensor: { temp: 15, hum: 88 }, outdoor: { temp: 9.5, rh: 75 } },
    { ts: "2026-10-13 06:00:00", sensor: { temp: 13.2, hum: 93 } },
  ] } };
  const map = { time: "ts", t: "sensor.temp", hum: "sensor.hum", humType: "rh", outT: "outdoor.temp", outRh: "outdoor.rh" };
  assert.equal(extractRecords(json).length, 2);                        // found without a path
  const rows = toSeries(extractRecords(json, "result.readings"), 101325, map);
  assert.deepEqual(rows.map((r) => r.time), ["2026-10-13T06:00", "2026-10-13T07:00"]);
  assert.ok(Math.abs(rows[0].w - humRatioFromRH(13.2, 93, 101325)) < 1e-12);
  assert.equal(rows[0].out, undefined);
  assert.equal(outsideFromSeries(rows).length, 1);
  assert.equal(toSeries([{ T: 20, H: 10 }], 101325, { t: "T", hum: "H", humType: "w_gkg" })[0].w, 0.01);
  const flatCsv = toSeries(parseText("logged_at,sensor.temp,sensor.hum,ts\n2026-12-10T13:00:05,24.1,71,2026-12-10 13:00:00\n", "log.csv"), 101325, map);
  assert.deepEqual([flatCsv[0].time, flatCsv[0].t], ["2026-12-10T13:00", 24.1]);   // pi-logger CSV, same field map
});

test("time keys: minutes, plus seconds only for sub-minute logging", () => {
  assert.equal(toTime("2026-03-15T13:00:00"), "2026-03-15T13:00");
  assert.equal(toTime("2026-03-15 13:00:05"), "2026-03-15T13:00:05");
  assert.equal(toTime("2026-03-15T13:00"), "2026-03-15T13:00");
  assert.equal(toTime(new Date(2026, 2, 15, 13, 0, 5).getTime()), "2026-03-15T13:00:05");
});

test("time with a UTC offset is converted to local time (same instant, any machine time zone)", () => {
  const local = toTime(Date.UTC(2026, 3, 13, 4, 0, 0));
  assert.equal(toTime("2026-04-13T04:00:00Z"), local);
  assert.equal(toTime("2026-04-13 13:00:00+09:00"), local);
  assert.equal(toTime("2026-04-13T13:00:00.000+0900"), local);
});

test("outside air: own reading at the same time, else first reading of the hour", () => {
  const at = outsideLookup([{ time: "2026-04-13T13:00", t: 20 }, { time: "2026-04-13T13:05", t: 21 }, { time: "2026-04-13T14:00", t: 22 }]);
  assert.deepEqual([at("2026-04-13T13:05").t, at("2026-04-13T13:30").t, at("2026-04-13T14:10").t], [21, 20, 22]);
  assert.equal(at("2026-04-13T15:00"), null);
  assert.equal(outsideLookup(null)("2026-04-13T13:00"), null);
});

test("synthetic demo sets: 92 days hourly, flagged synthetic, outside air, tomato profile", () => {
  for (const [f, from, to] of [["demo/aehobak-synthetic-2026-03-05.json", "2026-03-01T00:00", "2026-05-31T23:00"], ["demo/tomato-synthetic-2025-08-10.json", "2025-08-01T00:00", "2025-10-31T23:00"]]) {
    const raw = JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"));
    assert.equal(raw.synthetic, true);
    const s = toSeries(read(f));
    assert.equal(s.length, 92 * 24);
    assert.deepEqual([s[0].time, s.at(-1).time], [from, to]);
    assert.equal(outsideFromSeries(s).length, s.length);
  }
  const tomato = toProfile(read("profiles/tomato-literature.json"));
  assert.equal(tomato.length, 24);
  assert.deepEqual([tomato[13].tdb, tomato[13].vpd, tomato[2].tdb, tomato[2].vpd], [24, 0.8, 17, 0.5]);
});

test("per-minute rows → hourly means (outside air only when every row has it)", () => {
  const h = toHourly([
    { time: "2026-01-01T10:00", t: 20, w: 0.010, out: { t: 5, w: 0.004 } },
    { time: "2026-01-01T10:30", t: 22, w: 0.012, out: { t: 7, w: 0.006 } },
    { time: "2026-01-01T11:05", t: 25, w: 0.011 },
  ]);
  assert.deepEqual(h.map((r) => r.time), ["2026-01-01T10:00", "2026-01-01T11:00"]);
  assert.ok(Math.abs(h[0].t - 21) < 1e-12 && Math.abs(h[0].w - 0.011) < 1e-12 && Math.abs(h[0].out.t - 6) < 1e-12);
  assert.equal(h[1].out, undefined);
});
