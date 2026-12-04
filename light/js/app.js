// Light Unit Converter page: source picker, linked inputs, spectrum, factors, per-wavelength table.
// All numbers come from light.js (same equations as thesis Chapter 2).
import { SOURCES } from "./spectra.js";
import { analyse, convert, toCSV, PAR_MIN, PAR_MAX } from "./light.js";
import { initLang, t, getLang, onLang } from "../../assets/lang.js";

const U_PPFD = "µmol·m⁻²·s⁻¹", U_WM2 = "W·m⁻²";

const DICT = {
  en: {
    "page.title": "Light Unit Converter",
    "app.name": "Light Unit Converter",
    "app.back": "Back to all tools",
    "src.title": "Light source",
    "src.ref": "Reference", "src.led": "Horticultural LEDs",
    "src.sun": "Sunlight (ASTM G173 AM1.5)",
    "src.hero": "PPFD per 1000 lux",
    "src.heroNote": "Set by the shape of the spectrum, not by its brightness.",
    "conv.title": "Convert",
    "q.lux": "Illuminance", "q.ppfd": "PPFD (400–700 nm)", "q.wm2": "Irradiance (350–800 nm)",
    "conv.hint": "Type in any field; the other two follow the spectrum of the selected source.",
    "spec.title": "Spectrum",
    "spec.par": "PAR 400–700 nm",
    "spec.x": "Wavelength (nm)", "spec.y": "Spectral irradiance (mW·m⁻²·nm⁻¹)",
    "spec.aria": "Spectral irradiance of the selected light source from 350 to 800 nm",
    "fac.title": "Conversion factors",
    "fac.from": "From {q}",
    "fac.totals": "Totals of the stored spectrum: {lux} lux, {ppfd} µmol·m⁻²·s⁻¹ and {wm2} W·m⁻². These depend on the distance at which the spectrum was measured; the factors above do not.",
    "tab.title": "Calculation per wavelength",
    "tab.rows": "451 rows, 1 nm",
    "tab.note": "Each total is the sum of its column. PPFD counts 400–700 nm only.",
    "tab.sum": "Total",
    "th.nm": "λ (nm)", "th.mw": "E<sub>e</sub>(λ) (mW·m⁻²·nm⁻¹)", "th.w": "E<sub>e</sub>(λ) (W·m⁻²·nm⁻¹)",
    "th.v": "V(λ)", "th.lux": "Illuminance (lux)", "th.ppfd": "PPFD (µmol·m⁻²·s⁻¹)", "th.wm2": "Irradiance (W·m⁻²)",
    "method": "Illuminance = 683 lm·W⁻¹ × Σ E<sub>e</sub>(λ)·V(λ) over 350–800 nm (CIE photopic V(λ)). PPFD = Σ λ·E<sub>e</sub>(λ) / (h·c·N<sub>A</sub>) over 400–700 nm. Irradiance = Σ E<sub>e</sub>(λ) over 350–800 nm, the range of the spectroradiometer; for sunlight this is about 58% of what a pyranometer measures. LED spectra were measured with a UPRtek PG200N; sunlight is the ASTM G173 reference spectrum.",
  },
  ko: {
    "page.title": "광 단위 변환기",
    "app.name": "광 단위 변환기",
    "app.back": "모든 도구로 돌아가기",
    "src.title": "광원",
    "src.ref": "기준 광원", "src.led": "원예용 LED",
    "src.sun": "태양광 (ASTM G173 AM1.5)",
    "src.hero": "1000 lux당 PPFD",
    "src.heroNote": "밝기가 아니라 분광 분포의 모양에 따라 정해집니다.",
    "conv.title": "변환",
    "q.lux": "조도", "q.ppfd": "PPFD (400–700 nm)", "q.wm2": "방사조도 (350–800 nm)",
    "conv.hint": "아무 칸에나 입력하면 선택한 광원의 분광 분포에 따라 나머지 두 값이 계산됩니다.",
    "spec.title": "분광 분포",
    "spec.par": "PAR 400–700 nm",
    "spec.x": "파장 (nm)", "spec.y": "분광 방사조도 (mW·m⁻²·nm⁻¹)",
    "spec.aria": "선택한 광원의 350–800 nm 분광 방사조도",
    "fac.title": "변환 계수",
    "fac.from": "{q} 기준",
    "fac.totals": "저장된 분광 분포의 합계: {lux} lux, {ppfd} µmol·m⁻²·s⁻¹, {wm2} W·m⁻². 이 값은 측정 거리에 따라 달라지지만 위의 변환 계수는 달라지지 않습니다.",
    "tab.title": "파장별 계산",
    "tab.rows": "451행, 1 nm 간격",
    "tab.note": "각 합계는 해당 열의 합입니다. PPFD는 400–700 nm만 포함합니다.",
    "tab.sum": "합계",
    "th.nm": "λ (nm)", "th.mw": "E<sub>e</sub>(λ) (mW·m⁻²·nm⁻¹)", "th.w": "E<sub>e</sub>(λ) (W·m⁻²·nm⁻¹)",
    "th.v": "V(λ)", "th.lux": "조도 (lux)", "th.ppfd": "PPFD (µmol·m⁻²·s⁻¹)", "th.wm2": "방사조도 (W·m⁻²)",
    "method": "조도 = 683 lm·W⁻¹ × Σ E<sub>e</sub>(λ)·V(λ), 350–800 nm (CIE 명소시 V(λ)). PPFD = Σ λ·E<sub>e</sub>(λ) / (h·c·N<sub>A</sub>), 400–700 nm. 방사조도 = Σ E<sub>e</sub>(λ), 분광복사계의 측정 범위인 350–800 nm이며, 태양광의 경우 일사계 측정값의 약 58%에 해당합니다. LED 분광 분포는 UPRtek PG200N으로 측정했고, 태양광은 ASTM G173 기준 스펙트럼입니다.",
  },
};

// ---- state ----
const KEY = "master-light-v1";
let state = { source: "sun", unit: "lux", value: 10000 };
try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {}
if (!SOURCES.some((s) => s.id === state.source)) state.source = "sun";
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

const $ = (s) => document.querySelector(s);
const inputs = { lux: $("#in-lux"), ppfd: $("#in-ppfd"), wm2: $("#in-wm2") };
const cache = new Map();
const current = () => {
  if (!cache.has(state.source)) cache.set(state.source, analyse(SOURCES.find((s) => s.id === state.source).wave));
  return cache.get(state.source);
};
const label = (s) => (s.id === "sun" ? t("src.sun") : s.label);

// ---- number formatting ----
const loc = () => (getLang() === "ko" ? "ko-KR" : "en-US");
const sig = (v, n = 4) => (v === 0 ? 0 : Number(v.toPrecision(n)));
const fmt = (v, n = 4) => sig(v, n).toLocaleString(loc(), { maximumFractionDigits: 12 });
const cell = (v) => (v === 0 ? "0" : Math.abs(v) >= 1e-3 && Math.abs(v) < 1e5 ? String(sig(v, 4)) : v.toExponential(3));

// ---- source picker ----
function fillSources() {
  const sel = $("#source");
  sel.innerHTML = "";
  const groups = [["src.ref", SOURCES.filter((s) => s.id === "sun")], ["src.led", SOURCES.filter((s) => s.id !== "sun")]];
  for (const [key, list] of groups) {
    const g = document.createElement("optgroup");
    g.label = t(key);
    for (const s of list) g.append(new Option(label(s), s.id, false, s.id === state.source));
    sel.append(g);
  }
}
$("#source").addEventListener("change", (e) => { state.source = e.target.value; save(); render(); });

// ---- linked inputs ----
function fillInputs() {
  const a = current();
  const r = Number.isFinite(state.value) ? convert(a, state.unit, state.value) : null;
  for (const [u, el] of Object.entries(inputs)) {
    if (u === state.unit) continue;
    el.value = r ? String(sig(r[u], 5)) : "";
  }
}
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

// ---- factors ----
function renderFactors() {
  const { f, lux, ppfd, wm2 } = current();
  $("#hero").textContent = fmt(f.luxToPpfd * 1000, 4);
  const rows = [
    ["lux", "lux", [[f.luxToPpfd, U_PPFD], [f.luxToWm2, U_WM2]]],
    ["ppfd", U_PPFD, [[f.ppfdToLux, "lux"], [f.ppfdToWm2, U_WM2]]],
    ["wm2", U_WM2, [[f.wm2ToLux, "lux"], [f.wm2ToPpfd, U_PPFD]]],
  ];
  $("#factors").innerHTML = rows.map(([q, unit, list]) => `
    <div class="fac">
      <div class="fac-q">${t("fac.from", { q: t("q." + q) })}</div>
      ${list.map(([v, u]) => `<div class="fac-row"><span class="one">1 ${unit} =</span><span class="num v">${fmt(v)}</span><span class="u">${u}</span></div>`).join("")}
    </div>`).join("");
  $("#totals").textContent = t("fac.totals", { lux: fmt(lux, 5), ppfd: fmt(ppfd, 4), wm2: fmt(wm2, 4) });
}

// ---- table ----
function renderTable() {
  const a = current();
  $("#table tbody").innerHTML = a.rows.map((x) => `<tr${x.nm >= PAR_MIN && x.nm <= PAR_MAX ? "" : ' class="out"'}><td>${x.nm}</td><td>${cell(x.mW)}</td><td>${cell(x.e)}</td><td>${cell(x.v)}</td><td>${cell(x.lux)}</td><td>${cell(x.ppfd)}</td><td>${cell(x.wm2)}</td></tr>`).join("");
  $("#table tfoot").innerHTML = `<tr><th>${t("tab.sum")}</th><td></td><td></td><td></td><td>${cell(a.lux)}</td><td>${cell(a.ppfd)}</td><td>${cell(a.wm2)}</td></tr>`;
}
$("#dl-csv").addEventListener("click", () => {
  const s = SOURCES.find((x) => x.id === state.source);
  const blob = new Blob([toCSV(s.label, current())], { type: "text/csv" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `spectrum-${s.label.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "")}.csv` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

// ---- spectrum chart (D3) ----
const STOPS = [[350, "#000000"], [380, "#610061"], [390, "#79008d"], [400, "#8300b5"], [410, "#7e00db"], [420, "#6a00ff"], [430, "#3d00ff"], [440, "#0000ff"], [450, "#0046ff"], [460, "#007bff"], [470, "#00a9ff"], [480, "#00d5ff"], [490, "#00ffff"], [500, "#00ff92"], [510, "#00ff00"], [520, "#36ff00"], [530, "#5eff00"], [540, "#81ff00"], [550, "#a3ff00"], [560, "#c3ff00"], [570, "#e1ff00"], [580, "#ffff00"], [590, "#ffdf00"], [600, "#ffbe00"], [610, "#ff9b00"], [620, "#ff7700"], [630, "#ff4f00"], [640, "#ff2100"], [650, "#fa0000"], [660, "#f10000"], [670, "#e80000"], [680, "#df0000"], [690, "#d60000"], [700, "#cd0000"], [720, "#bb0000"], [740, "#a80000"], [760, "#940000"], [780, "#800000"], [800, "#6b0000"]];

function drawSpectrum() {
  const box = $("#spec");
  const W = box.clientWidth, H = box.clientHeight;
  if (!W || !H) return;
  const data = SOURCES.find((s) => s.id === state.source).wave;
  const narrow = W < 520;
  const m = { top: 12, right: 12, bottom: 42, left: narrow ? 44 : 54 };
  const iw = W - m.left - m.right, ih = H - m.top - m.bottom;
  const x = d3.scaleLinear().domain([350, 800]).range([0, iw]);
  const y = d3.scaleLinear().domain([0, d3.max(data, (d) => d[1]) * 1.08]).nice().range([ih, 0]);

  const svg = d3.select(box).html("").append("svg").attr("width", W).attr("height", H).attr("viewBox", `0 0 ${W} ${H}`);
  const grad = svg.append("defs").append("linearGradient").attr("id", "vis").attr("x1", 0).attr("x2", 1);
  for (const [nm, c] of STOPS) grad.append("stop").attr("offset", (nm - 350) / 450).attr("stop-color", c);
  const g = svg.append("g").attr("transform", `translate(${m.left},${m.top})`);

  g.append("rect").attr("class", "par").attr("x", x(PAR_MIN)).attr("width", x(PAR_MAX) - x(PAR_MIN)).attr("y", 0).attr("height", ih);
  g.append("g").attr("class", "gridy").call(d3.axisLeft(y).ticks(5).tickSize(-iw).tickFormat("")).call((s) => s.select(".domain").remove());
  g.append("path").datum(data).attr("class", "area").attr("fill", "url(#vis)")
    .attr("d", d3.area().x((d) => x(d[0])).y0(ih).y1((d) => y(d[1])).curve(d3.curveMonotoneX));
  g.append("g").attr("class", "axis").attr("transform", `translate(0,${ih})`)
    .call(d3.axisBottom(x).tickValues(d3.range(350, 801, narrow ? 100 : 50)).tickSizeOuter(0));
  g.append("g").attr("class", "axis").call(d3.axisLeft(y).ticks(5).tickSizeOuter(0));
  svg.append("text").attr("class", "lab").attr("x", m.left + iw / 2).attr("y", H - 6).attr("text-anchor", "middle").text(t("spec.x"));
  svg.append("text").attr("class", "lab").attr("transform", `translate(11,${m.top + ih / 2}) rotate(-90)`).attr("text-anchor", "middle").text(t("spec.y"));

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
new ResizeObserver(() => drawSpectrum()).observe($("#spec"));

// ---- render ----
function render() {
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

initLang(DICT);
onLang(render);
render();
