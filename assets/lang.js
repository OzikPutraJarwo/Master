// Tiny i18n for the landing page and the light converter (English default, Korean).
// Each page passes its own dictionary; static text uses data-i18n / data-i18n-attr.
const KEY = "master-lang";
let dict = {}, lang = "en";
const listeners = [];

export function initLang(d) {
  dict = d;
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  lang = saved === "ko" || saved === "en" ? saved : "en";
  apply();
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
}

export const getLang = () => lang;
export const onLang = (fn) => listeners.push(fn);

export function t(key, vars = {}) {
  const s = dict[lang]?.[key] ?? dict.en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}

export function setLang(l) {
  lang = l;
  try { localStorage.setItem(KEY, l); } catch {}
  apply();
  listeners.forEach((fn) => fn(l));
}

function apply() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":");
      el.setAttribute(attr.trim(), t(key.trim()));
    }
  });
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  if (dict[lang]?.["page.title"]) document.title = t("page.title");
}
