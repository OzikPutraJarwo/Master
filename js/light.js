// Spectrum-based conversion between illuminance, PPFD and irradiance.
// Pure functions (no DOM), used by js/light-ui.js and tests/light.test.mjs.
// Same equations and constants as the original converter (thesis Chapter 2, Eqs. 2.1–2.3):
//   lux  = K_m · Σ E(λ)·V(λ)·Δλ              350–800 nm, K_m = 683 lm/W
//   PPFD = Σ λ·E(λ)·Δλ / (h·c·N_A)            400–700 nm, 8.359e-3 µmol·s⁻¹ per W per nm of λ
//   E_e  = Σ E(λ)·Δλ                          350–800 nm ("irradiance, 350–800 nm")
// with E(λ) in W·m⁻²·nm⁻¹ (stored values in mW are divided by 1000) and Δλ = 1 nm.
import { V_LAMBDA } from "./spectra.js";

export const KM = 683;            // lm/W, SI K_cd
export const PPFD_K = 8.359e-3;   // 1e-9 / (h·c·N_A) × 1e6
export const L_MIN = 350, L_MAX = 800, PAR_MIN = 400, PAR_MAX = 700;

export function vLambda(nm) {
  if (nm < L_MIN || nm > L_MAX) return 0;
  return V_LAMBDA[nm - L_MIN] || 0;
}

// One row per wavelength: the stored value and its contribution to each total.
export function rows(wave) {
  return wave.map(([nm, mW]) => {
    const e = mW / 1000;
    const v = vLambda(nm);
    return {
      nm, mW, e, v,
      lux: e * v * KM,
      ppfd: nm >= PAR_MIN && nm <= PAR_MAX ? nm * e * PPFD_K : 0,
      wm2: e,
    };
  });
}

// Totals of a spectrum and the six conversion factors (ratios of the totals).
export function analyse(wave) {
  const r = rows(wave);
  const lux = r.reduce((s, x) => s + x.lux, 0);
  const ppfd = r.reduce((s, x) => s + x.ppfd, 0);
  const wm2 = r.reduce((s, x) => s + x.wm2, 0);
  return {
    rows: r, lux, ppfd, wm2,
    f: {
      luxToPpfd: ppfd / lux, luxToWm2: wm2 / lux,
      ppfdToLux: lux / ppfd, ppfdToWm2: wm2 / ppfd,
      wm2ToLux: lux / wm2, wm2ToPpfd: ppfd / wm2,
    },
  };
}

// Convert a value given in one unit ("lux" | "ppfd" | "wm2") into all three.
export function convert(a, unit, value) {
  const { f } = a;
  if (unit === "lux") return { lux: value, ppfd: value * f.luxToPpfd, wm2: value * f.luxToWm2 };
  if (unit === "ppfd") return { lux: value * f.ppfdToLux, ppfd: value, wm2: value * f.ppfdToWm2 };
  return { lux: value * f.wm2ToLux, ppfd: value * f.wm2ToPpfd, wm2: value };
}

export function toCSV(label, a) {
  const head = "wavelength_nm,Ee_mW_m2_nm,Ee_W_m2_nm,V_lambda,lux_contrib,ppfd_contrib,wm2_contrib";
  const lines = a.rows.map((x) => [x.nm, x.mW, x.e, x.v, x.lux, x.ppfd, x.wm2].join(","));
  return [`# ${label}; totals: lux ${a.lux}, ppfd ${a.ppfd}, wm2_350_800 ${a.wm2}`, head, ...lines].join("\n") + "\n";
}
