// Generates the SYNTHETIC demo datasets (hourly inside + outside air) for
// aehobak (1 Mar – 31 May 2026) and tomato (1 Aug – 31 Oct 2025).
// These are estimates for showing the app, NOT measured data: never use them
// for paper or thesis numbers.
//
// Model, per hour:
//   outside: monthly normals for the Mokpo/Muan area (mean T, daily range, RH),
//            day-to-day anomaly (AR(1)) and sunny / partly cloudy / overcast days;
//   inside:  free-floating greenhouse = outside + solar gain; side vents open
//            above a day / night set point (gain drops), night heating keeps a minimum
//            temperature, thermal lag; moisture = outside W + transpiration,
//            higher when closed. RH is capped at 98 %.
// Usage: node tools/make-demo-data.mjs   (writes data/demo/*.json, seeded → same output)
import { writeFileSync } from "node:fs";
import { satVapPres, humRatioFromVapPres, vapPresFromHumRatio } from "../js/psychro.js";

const P = 101325;
// Mokpo/Muan approximate monthly normals: mean T (°C), mean daily range (°C), mean RH (%).
const NORMALS = {
  2: [3.0, 8, 68], 3: [7.3, 9, 68], 4: [12.8, 10, 70], 5: [17.9, 9, 73], 6: [22.0, 7, 78],
  7: [25.9, 6, 82], 8: [27.0, 7, 78], 9: [23.0, 7, 75], 10: [17.2, 9, 70], 11: [10.5, 9, 68],
};

const CROPS = {
  aehobak: {
    file: "data/demo/aehobak-synthetic-2026-03-05.json",
    name: "SYNTHETIC demo: aehobak greenhouse, 1 Mar - 31 May 2026",
    from: "2026-03-01", days: 92, seed: 11,
    vent: 24, ventNight: 15, heat: 13, gainClosed: 22, gainOpen: 6,
  },
  tomato: {
    file: "data/demo/tomato-synthetic-2025-08-10.json",
    name: "SYNTHETIC demo: tomato greenhouse, 1 Aug - 31 Oct 2025",
    from: "2025-08-01", days: 92, seed: 23,
    vent: 25, ventNight: 18, heat: 16, gainClosed: 20, gainOpen: 4, // shade screen in summer
  },
};

// Seeded RNG (mulberry32) + normal deviates.
function rng(seed) {
  let a = seed >>> 0;
  const u = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n = () => Math.sqrt(-2 * Math.log(u() || 1e-12)) * Math.cos(2 * Math.PI * u());
  return { u, n };
}

// Normals interpolated between mid-month values.
function normal(date) {
  const m = date.getUTCMonth() + 1, d = date.getUTCDate();
  const days = new Date(Date.UTC(date.getUTCFullYear(), m, 0)).getUTCDate();
  const f = (d - 0.5) / days - 0.5; // -0.5..0.5 around mid-month
  const other = NORMALS[f < 0 ? m - 1 : m + 1];
  const k = Math.abs(f);
  return NORMALS[m].map((v, i) => v * (1 - k) + other[i] * k);
}

const wFromRH = (t, rh) => humRatioFromVapPres((rh / 100) * satVapPres(t), P);
const rhFrom = (t, w) => (100 * vapPresFromHumRatio(w, P)) / satVapPres(t);
const r1 = (x) => Math.round(x * 10) / 10;

function generate(c) {
  const { u, n } = rng(c.seed);
  const rows = [];
  let anom = 0, sky = 1, tin = null;
  const start = new Date(`${c.from}T00:00:00Z`);
  for (let day = 0; day < c.days; day++) {
    const date = new Date(start.getTime() + day * 864e5);
    const [tMean, range, rhMean] = normal(date);
    anom = 0.7 * anom + 1.6 * n();
    // sky: 1 sunny, 0.6 partly cloudy, 0.25 overcast/rain (persistent)
    if (u() < 0.45) { const r = u(); sky = r < 0.5 ? 1 : r < 0.8 ? 0.6 : 0.25; }
    const rain = sky === 0.25;
    const wOut = wFromRH(tMean + anom, Math.min(95, rhMean + (rain ? 12 : 0) + 4 * n()));
    for (let h = 0; h < 24; h++) {
      const amp = (range / 2) * (0.45 + 0.55 * sky);
      const tOut = tMean + anom + amp * Math.cos((2 * Math.PI * (h - 15)) / 24) + 0.3 * n();
      const wO = Math.min(wOut * (1 + 0.03 * n()), wFromRH(tOut, 97));
      const sol = Math.max(0, Math.sin((Math.PI * (h - 6)) / 13)) * sky;

      // inside temperature target
      const free = tOut + 2.5 + sol * c.gainClosed;
      // vent set point: day value 08-17 h, lower value at night
      const vent = h >= 8 && h <= 17 ? c.vent : c.ventNight;
      let target = free, open = false;
      if (free > vent) {
        open = true;
        const vented = tOut + 1 + sol * c.gainOpen;
        target = Math.max(vented, vent + 0.25 * (free - vent));
      }
      if (target < c.heat) target = c.heat - 0.8 * u();
      tin = tin === null ? target : 0.65 * target + 0.35 * tin;
      const t = tin + 0.3 * n();

      // inside moisture: outside air + transpiration (more when closed)
      const dW = (open ? 0.8 + 4 * sol : 1.2 + 7 * sol) / 1000 * (1 + 0.15 * n());
      const w = Math.min(wO + Math.max(dW, 0), wFromRH(t, 98));

      const time = new Date(date.getTime() + h * 36e5).toISOString().slice(0, 16);
      rows.push({ timestamp: time, tdb: r1(t), rh: r1(rhFrom(t, w)), out_tdb: r1(tOut), out_rh: r1(rhFrom(tOut, wO)) });
    }
  }
  return rows;
}

for (const [crop, c] of Object.entries(CROPS)) {
  const rows = generate(c);
  writeFileSync(c.file, JSON.stringify({
    id: c.file.split("/").pop().replace(".json", ""), name: c.name, crop, synthetic: true,
    note: "Synthetic data generated by tools/make-demo-data.mjs for demonstrating the app. Not measured; do not use for paper or thesis results.",
    units: { tdb: "degC", rh: "%", out_tdb: "degC", out_rh: "%" },
    rows,
  }) + "\n");
  console.log(c.file, rows.length, "rows");
}
