// Browser check before a push (push = deploy): opens every page at 390, 820
// and 1440 px in English and Korean, and fails on console errors, page errors
// or horizontal overflow. Screenshots go to the output folder for a look.
// Setup once: npm i --no-save playwright && npx playwright install chromium
// Usage:      node tools/smoke.mjs [outDir]        (serves the repo itself on a free port)
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";

const out = process.argv[2] || "smoke-shots";
mkdirSync(out, { recursive: true });
const port = await new Promise((ok) => { const s = createServer().listen(0, () => { const p = s.address().port; s.close(() => ok(p)); }); });
const root = fileURLToPath(new URL("..", import.meta.url));
const server = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1"], { cwd: root, stdio: "ignore" });
await new Promise((ok) => setTimeout(ok, 800));
const base = `http://127.0.0.1:${port}/`;

// settings twice: once after an Air page (full forms), once after Light (language only)
const PAGES = ["home", "chart", "series", "tools", "settings", "light", "settings"];
const issues = [];
const browser = await chromium.launch();
try {
  for (const lang of ["en", "ko"]) for (const width of [390, 820, 1440]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    page.on("console", (m) => m.type() === "error" && issues.push(`${lang} ${width} console: ${m.text()}`));
    page.on("pageerror", (e) => issues.push(`${lang} ${width} pageerror: ${e.message}`));
    await page.goto(base);
    await page.evaluate((l) => {
      const k = "psychromol-settings-v3", c = JSON.parse(localStorage.getItem(k) || "{}");
      localStorage.setItem(k, JSON.stringify({ ...c, lang: l }));
    }, lang);
    for (const p of PAGES) {
      await page.goto(`${base}#${p}`);
      await page.reload();
      await page.waitForTimeout(p === "chart" || p === "series" ? 2500 : 800); // demo load + worker
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 1) issues.push(`${lang} ${width} #${p}: horizontal overflow ${over}px`);
      const mod = await page.evaluate(() => document.body.dataset.mod);
      await page.screenshot({ path: `${out}/${lang}-${width}-${p}${p === "settings" ? `-${mod}` : ""}.png` });
    }
    await ctx.close();
  }
} finally {
  await browser.close();
  server.kill();
}
console.log(issues.length ? issues.join("\n") : `OK: ${PAGES.length - 1} pages (settings in both modules) × 3 widths × 2 languages, no errors, no overflow (screenshots in ${out}/)`);
process.exit(issues.length ? 1 : 0);
