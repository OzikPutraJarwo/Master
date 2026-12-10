// light-ui.js: the Light page (spectrum-based light unit converter, thesis Chapter 2).
// Source picker, three linked inputs, spectrum, conversion factors, per-wavelength table.
// All numbers come from light.js; text comes from i18n.js (keys "lt.*").
import { SOURCES } from "./spectra.js";
import { analyse, convert, toCSV, PAR_MIN, PAR_MAX } from "./light.js";
import { t, getLang } from "./i18n.js";

const U_PPFD = "µmol·m⁻²·s⁻¹", U_WM2 = "W·m⁻²";

// ---- wiring (once, on the first visit to the Light page) ----
function initLight() {
  inputs = { lux: $("#in-lux"), ppfd: $("#in-ppfd"), wm2: $("#in-wm2") };
  $("#source").addEventListener("change", (e) => { state.source = e.target.value; save(); renderLight(); });
  for (const [u, el] of Object.entries(inputs)) {
    el.addEventListener("input", () => {
      const v = parseFloat(el.value);
      state.unit = u;
      state.value = Number.isFinite(v) ? v : NaN;
      for (const x of Object.values(inputs)) x.classList.toggle("driver", x === el);
      fillInputs();
      save();
    });
  }
  $("#dl-csv").addEventListener("click", () => {
    const s = SOURCES.find((x) => x.id === state.source);
    const blob = new Blob([toCSV(s.label, current())], { type: "text/csv" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `spectrum-${s.label.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "")}.csv` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  let w = 0;
  new ResizeObserver(() => { const nw = $("#spec").clientWidth; if (nw !== w) { w = nw; drawSpectrum(); } }).observe($("#spec"));
}

// ---- state ----
const KEY = "master-light-v1"; // same key as the former stand-alone converter, so saved values carry over
let state = { source: "sun", unit: "lux", value: 10000 };
try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
if (!SOURCES.some((s) => s.id === state.source)) state.source = "sun";
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

const $ = (s) => document.querySelector(s);
let inputs = null;
const cache = new Map();
const current = () => {
  if (!cache.has(state.source)) cache.set(state.source, analyse(SOURCES.find((s) => s.id === state.source).wave));
  return cache.get(state.source);
};
const label = (s) => (s.id === "sun" ? t("lt.sun") : s.label);

// ---- number formatting ----
const loc = () => (getLang() === "ko" ? "ko-KR" : "en-US");
const sig = (v, n = 4) => (v === 0 ? 0 : Number(v.toPrecision(n)));
const fmt = (v, n = 4) => sig(v, n).toLocaleString(loc(), { maximumFractionDigits: 12 });
const cell = (v) => (v === 0 ? "0" : Math.abs(v) >= 1e-3 && Math.abs(v) < 1e5 ? String(sig(v, 4)) : v.toExponential(3));

// ---- source picker ----
function fillSources() {
  const sel = $("#source");
  sel.innerHTML = "";
  const groups = [["lt.ref", SOURCES.filter((s) => s.id === "sun")], ["lt.led", SOURCES.filter((s) => s.id !== "sun")]];
  for (const [key, list] of groups) {
    const g = document.createElement("optgroup");
    g.label = t(key);
    for (const s of list) g.append(new Option(label(s), s.id, false, s.id === state.source));
    sel.append(g);
  }
}

// ---- linked inputs ----
function fillInputs() {
  const a = current();
  const r = Number.isFinite(state.value) ? convert(a, state.unit, state.value) : null;
  for (const [u, el] of Object.entries(inputs)) {
    if (u === state.unit) continue;
    el.value = r ? String(sig(r[u], 5)) : "";
  }
}
// ---- factors ----
function renderFactors() {
  const { f } = current();
  $("#hero").textContent = fmt(f.luxToPpfd * 1000, 4);
  const rows = [
    ["lux", "lux", [[f.luxToPpfd, U_PPFD], [f.luxToWm2, U_WM2]]],
    ["ppfd", U_PPFD, [[f.ppfdToLux, "lux"], [f.ppfdToWm2, U_WM2]]],
    ["wm2", U_WM2, [[f.wm2ToLux, "lux"], [f.wm2ToPpfd, U_PPFD]]],
  ];
  $("#factors").innerHTML = rows.map(([q, unit, list]) => `
    <div class="fac">
      <div class="fac-q">${t("lt.facFrom", { q: t("lt.q." + q) })}</div>
      ${list.map(([v, u]) => `<div class="fac-row"><span class="one">1 ${unit} =</span><span class="num v">${fmt(v)}</span><span class="u">${u}</span></div>`).join("")}
    </div>`).join("");
}

// ---- table ----
function renderTable() {
  const a = current();
  $("#table tbody").innerHTML = a.rows.map((x) => `<tr${x.nm >= PAR_MIN && x.nm <= PAR_MAX ? "" : ' class="lt-out"'}><td>${x.nm}</td><td>${cell(x.mW)}</td><td>${cell(x.e)}</td><td>${cell(x.v)}</td><td>${cell(x.lux)}</td><td>${cell(x.ppfd)}</td><td>${cell(x.wm2)}</td></tr>`).join("");
  $("#table tfoot").innerHTML = `<tr><th>${t("lt.sum")}</th><td></td><td></td><td></td><td>${cell(a.lux)}</td><td>${cell(a.ppfd)}</td><td>${cell(a.wm2)}</td></tr>`;
}
// ---- spectrum chart (D3) ----
const STOPS = [[350, "#000000"], [380, "#610061"], [390, "#79008d"], [400, "#8300b5"], [410, "#7e00db"], [420, "#6a00ff"], [430, "#3d00ff"], [440, "#0000ff"], [450, "#0046ff"], [460, "#007bff"], [470, "#00a9ff"], [480, "#00d5ff"], [490, "#00ffff"], [500, "#00ff92"], [510, "#00ff00"], [520, "#36ff00"], [530, "#5eff00"], [540, "#81ff00"], [550, "#a3ff00"], [560, "#c3ff00"], [570, "#e1ff00"], [580, "#ffff00"], [590, "#ffdf00"], [600, "#ffbe00"], [610, "#ff9b00"], [620, "#ff7700"], [630, "#ff4f00"], [640, "#ff2100"], [650, "#fa0000"], [660, "#f10000"], [670, "#e80000"], [680, "#df0000"], [690, "#d60000"], [700, "#cd0000"], [720, "#bb0000"], [740, "#a80000"], [760, "#940000"], [780, "#800000"], [800, "#6b0000"]];

function drawSpectrum() {
  const box = $("#spec");
  const W = box.clientWidth, H = box.clientHeight;
  if (!W || !H) return;
  const data = SOURCES.find((s) => s.id === state.source).wave;
  const narrow = W < 520;
  const m = { top: 12, right: 12, bottom: 42, left: 56 };
  const iw = W - m.left - m.right, ih = H - m.top - m.bottom;
  const x = d3.scaleLinear().domain([350, 800]).range([0, iw]);
  const y = d3.scaleLinear().domain([0, d3.max(data, (d) => d[1]) * 1.08]).nice().range([ih, 0]);

  const svg = d3.select(box).html("").append("svg").attr("width", W).attr("height", H).attr("viewBox", `0 0 ${W} ${H}`);
  const grad = svg.append("defs").append("linearGradient").attr("id", "lt-vis").attr("x1", 0).attr("x2", 1);
  for (const [nm, c] of STOPS) grad.append("stop").attr("offset", (nm - 350) / 450).attr("stop-color", c);
  const g = svg.append("g").attr("transform", `translate(${m.left},${m.top})`);

  g.append("rect").attr("class", "par").attr("x", x(PAR_MIN)).attr("width", x(PAR_MAX) - x(PAR_MIN)).attr("y", 0).attr("height", ih);
  g.append("g").attr("class", "gridy").call(d3.axisLeft(y).ticks(5).tickSize(-iw).tickFormat("")).call((s) => s.select(".domain").remove());
  g.append("path").datum(data).attr("class", "area").attr("fill", "url(#lt-vis)")
    .attr("d", d3.area().x((d) => x(d[0])).y0(ih).y1((d) => y(d[1])).curve(d3.curveMonotoneX));
  g.append("g").attr("class", "axis").attr("transform", `translate(0,${ih})`)
    .call(d3.axisBottom(x).tickValues(d3.range(350, 801, narrow ? 100 : 50)).tickSizeOuter(0));
  g.append("g").attr("class", "axis").call(d3.axisLeft(y).ticks(5).tickSizeOuter(0));
  svg.append("text").attr("class", "lab").attr("x", m.left + iw / 2).attr("y", H - 6).attr("text-anchor", "middle").text(t("lt.specX"));
  svg.append("text").attr("class", "lab").attr("transform", `translate(11,${m.top + ih / 2}) rotate(-90)`).attr("text-anchor", "middle").text(t("lt.specY"));

  // hover readout
  const focus = g.append("g").attr("class", "focus").style("display", "none");
  focus.append("line").attr("y1", 0).attr("y2", ih);
  focus.append("circle").attr("r", 4);
  const tip = focus.append("g").attr("class", "tip");
  const tipBg = tip.append("rect").attr("rx", 6).attr("height", 22);
  const tipText = tip.append("text").attr("y", 15).attr("x", 8);
  g.append("rect").attr("width", iw).attr("height", ih).attr("fill", "transparent")
    .on("pointerleave", () => focus.style("display", "none"))
    .on("pointermove", (ev) => {
      const nm = Math.max(350, Math.min(800, Math.round(x.invert(d3.pointer(ev)[0]))));
      const d = data[nm - 350];
      focus.style("display", null).attr("transform", `translate(${x(nm)},0)`);
      focus.select("circle").attr("cy", y(d[1]));
      tipText.text(`${nm} nm · ${cell(d[1])}`);
      const tw = tipText.node().getComputedTextLength() + 16;
      tipBg.attr("width", tw);
      tip.attr("transform", `translate(${x(nm) + tw + 10 > iw ? -tw - 8 : 8},${Math.max(0, Math.min(ih - 22, y(d[1]) - 30))})`);
    });
}

// ---- render ----
export function renderLight() {
  if (!inputs) initLight();
  fillSources();
  for (const [u, el] of Object.entries(inputs)) {
    el.classList.toggle("driver", u === state.unit);
    if (u === state.unit) el.value = Number.isFinite(state.value) ? String(state.value) : "";
  }
  fillInputs();
  renderFactors();
  renderTable();
  drawSpectrum();
}

