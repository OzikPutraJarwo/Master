# 13. Repo dan alur kerja

## Satu repo

Sejak 2026-12-10 (keputusan Ozik) hanya repo **`OzikPutraJarwo/Master`** yang dipakai. Isinya sekaligus kode sumber, tes, alat CLI, data demo, dokumentasi, dan situs live.

| Dulu | Sekarang |
|---|---|
| Kode di repo private `Master-Thesis`, disalin (`tools/export-github.mjs` → `github/`) ke repo `Master` untuk dipublikasikan | Kode langsung di `Master`; root repo = situs. Tidak ada langkah salin |
| PsychroMol di `/psychromol/`, Light converter di `/light/`, landing page terpisah | Satu platform di `/`; `/psychromol/` dan `/light/` hanya stub redirect |
| Situs lama `OzikPutraJarwo/App` (app.kodejarwo.com) | Tidak dipakai lagi; hanya stub redirect ke sini (jangan diubah) |

Repo `Master` **publik** (GitHub Pages gratis). Jangan commit data sensor asli, kredensial, email, atau file tesis/PPT mentah.

## Isi repo

```
index.html, style.css      UI satu halaman (semua modul)
js/                        modul ES (lihat 06-kode.md)
vendor/                    D3 v7 + font Rubik
icon/                      logo platform + ikon lama
data/demo, data/profiles   data demo SIMULASI + profil optimum tanaman
tests/                     node:test (DSS, Tools, Light) + verifikasi engine
.github/workflows/         CI: tes yang sama dijalankan GitHub Actions di setiap push
tools/                     run-dss.mjs (angka paper), sensitivity.mjs (sensitivitas), make-demo-data.mjs (generator demo), smoke.mjs (cek browser), pi-logger.py (log di Pi)
knowledge/                 penjelasan (file ini)
CLAUDE.md                  aturan + peta modul + riwayat (wajib dibaca dulu)
PRODUCT.md, DESIGN.md      aturan desain (skill impeccable)
.claude/, .impeccable/     skill impeccable + kontrak arah visual
psychromol/, light/        stub redirect untuk link lama
CNAME, LICENSE, README.md  domain, MIT, README publik
```

## Alur satu perubahan

1. Baca `CLAUDE.md` (terutama Riwayat perubahan) dan file `knowledge/` yang terkait.
2. Ubah kode. Untuk UI: baca `PRODUCT.md`, `DESIGN.md`, pakai skill `.claude/skills/impeccable`, jalankan `.claude/skills/impeccable/scripts/impeccable detect --json <file>`.
3. Jalankan aplikasi: `python3 -m http.server 8000` → http://localhost:8000. Cek lebar 390, 820, 1440 px dan bahasa Korea, tanpa scroll horizontal, tanpa error console. Otomatis: `node tools/smoke.mjs [folder]` (sekali pasang: `npm i --no-save playwright && npx playwright install chromium`), lalu lihat screenshot-nya. Di Claude Code, Playwright MCP (`claude mcp add --scope user playwright -- npx -y @playwright/mcp@latest`, sudah didaftarkan di laptop Ozik 2026-12-10) memberi agent alat browser langsung.
4. Tes: `node --test tests/dss.test.mjs tests/tools.test.mjs tests/light.test.mjs` (semua harus lulus). Kalau engine berubah: `npm i --no-save psychrolib && node tests/verify-psychrolib.mjs node_modules/psychrolib/psychrolib.js`.
5. **Perbarui `CLAUDE.md` (bagian terdampak + satu baris Riwayat) dan `knowledge/` di commit yang sama.** Kalau berdampak ke tesis/PPT, tulis `Dampak:` dan perbarui bagian status di `11-tesis.md` / `12-ppt-ujian.md`.
6. Commit dan push langsung ke `main` (tanpa branch/PR, keputusan Ozik). Coding agent tidak perlu menunggu persetujuan untuk commit/push setelah tes dan cek lulus (Ozik, 2026-12-10). Push = deploy; ±1 menit kemudian live. Cek: `gh api repos/OzikPutraJarwo/Master/actions/runs?per_page=1`. GitHub Actions juga menjalankan tes (`gh run list -w tests -L 1`); kalau merah, perbaiki di commit berikutnya (situs sudah ter-deploy, CI tidak menahannya).

## Hal yang mudah terlewat

- Penyimpanan browser per domain: pengaturan (`psychromol-settings-v3`), data file/API (IndexedDB `psychromol-data`), proyek Tools (`psychromol-projects-v1`), Light (`master-light-v1`). Mengganti nama kunci = data pengguna hilang; naikkan versi kunci hanya kalau memang perlu reset default.
- Halaman https tidak bisa polling API sensor `http://` (mixed content).
- Data demo adalah simulasi; jangan pernah ditulis sebagai hasil ukur di tesis/paper/PPT.
- Hari dan jam contoh demo (Korean squash 2026-04-13 03:00, tomat 2025-08-02 13:00) sama dengan screenshot KSBEC dan PPT.
- Link `/psychromol/` dan `/light/` dipakai QR KSBEC dan redirect dari app.kodejarwo.com; stub-nya harus tetap ada.
- Tanpa build step, tanpa framework, tanpa CDN/font service. Semua teks UI lewat `js/i18n.js` (en + ko).
- Tampilan dibekukan sampai sidang (Feb 2027): hanya perbaikan bug UI, supaya screenshot PPT/tesis tetap cocok.
