# 6. Kode: peta file dan cara mengubah

## Menjalankan

```bash
python3 -m http.server 8000      # lalu buka http://localhost:8000 (data demo langsung dimuat)
node --test tests/dss.test.mjs tests/tools.test.mjs tests/light.test.mjs   # tes (harus lulus sebelum commit)
```

## Publikasi (https://master.kodejarwo.com/)

Repo ini (`OzikPutraJarwo/Master`) langsung disajikan GitHub Pages dari root `main`: push ke `main` = live ±1 menit kemudian. Tidak ada langkah salin atau build (sebelum 2026-12-10 kode ada di repo `Master-Thesis` dan disalin lewat `tools/export-github.mjs`; itu sudah dihapus). Semua path relatif. Halaman https menolak API sensor `http://…` (mixed content); untuk polling Raspberry Pi lewat http, jalankan aplikasi lokal. Penyimpanan browser per domain: data di versi lokal tidak ikut ke versi publik. Lihat juga [13-repo-dan-alur-kerja.md](13-repo-dan-alur-kerja.md).

Tidak ada build step. File HTML, CSS, dan JavaScript langsung dipakai browser. Satu-satunya pustaka luar adalah D3 v7 (`vendor/d3.v7.min.js`) untuk menggambar chart.

## Peta file

| File | Isi | Ada DOM? |
|---|---|---|
| `index.html` | Header (logo + nama platform, tombol Air \| Light, menu modul) dan semua halaman: home, chart, series, tools, light, settings. Teks diisi dari `js/i18n.js` lewat atribut `data-i18n` | – |
| `style.css` | Tampilan (hanya mode terang). Warna diatur sebagai token di `:root` | – |
| `js/psychro.js` | Engine psikrometrik (Hyland–Wexler) | tidak |
| `js/zone.js` | Zona target per jam (`buildZone`) | tidak |
| `js/dss.js` | DSS (`recommend`), alarm baseline, konstanta risiko | tidak |
| `js/report.js` | Evaluasi semua jam, CSV, ringkasan; dipakai aplikasi dan CLI | tidak |
| `js/data.js` | Membaca CSV/JSON/API, alias kolom, pemetaan kolom user (`toRow(raw, p, map)`, `extractRecords`, `getPath`), waktu (`toTime`), pencocokan udara luar (`outsideLookup`), stasiun KMA untuk CLI | tidak |
| `js/light.js`, `js/spectra.js` | Rumus dan spektrum modul Light (lihat [10-light.md](10-light.md)) | tidak |
| `js/light-ui.js` | Halaman Light | ya |
| `js/tools.js` | Matematika menu Tools: titik dari dua besaran, campuran, beban proses | tidak |
| `js/tools-ui.js` | Halaman Tools: proyek, panel, tabel, garis chart, PDF | ya |
| `js/store.js` | Menyimpan data file/API di browser (IndexedDB) | browser saja |
| `js/i18n.js` | Semua teks UI dalam bahasa Inggris dan Korea | sedikit |
| `js/chart.js` | Menggambar chart psikrometrik/Mollier, ekspor SVG | ya |
| `js/series.js` | Grafik time series | ya |
| `js/app.js` | Menghubungkan semuanya: halaman, pengaturan, timeline, tombol | ya |
| `icon/` | `platform.svg` (logo/favicon platform) dan ikon dari aplikasi lama (tombol psikrometrik/Mollier) | – |
| `tools/run-dss.mjs` | CLI untuk menghitung angka paper dari file data | tidak |
| `tools/make-demo-data.mjs` | Generator data demo simulasi (menimpa demo yang disesuaikan Ozik) | tidak |
| `tools/sensitivity.mjs` | Tabel sensitivitas DSS untuk Paper Q1 (satu parameter diubah per baris) | tidak |
| `tools/smoke.mjs` | Cek browser semua halaman (Playwright, `npm i --no-save playwright`) | browser headless |
| `tools/pi-logger.py` | Logger API → CSV yang dijalankan di Raspberry Pi | tidak |
| `psychromol/`, `light/` | Stub redirect untuk link lama | – |

Modul tanpa DOM bisa dijalankan di Node, jadi angka di paper berasal dari kode yang sama persis dengan aplikasi.

## Nama kelas CSS di chart

Semua elemen chart punya kelas berawalan `c-` ("chart"), didefinisikan di `style.css`:

| Kelas | Elemen |
|---|---|
| `c-zone` | Poligon zona target tanaman (hijau) |
| `c-sat` | Garis jenuh RH 100% |
| `c-rh` | Garis RH 10–90% |
| `c-wb` | Garis wet-bulb (putus-putus) |
| `c-pt` | Titik jam-jam lain |
| `c-cur` | Titik jam yang dipilih |
| `c-corr` | Vektor koreksi ke titik zona terdekat |
| `c-act` | Panah tindakan (warna dari `--a-heating`, dst.) |
| `c-mix`, `c-out` | Garis pencampuran dan titik udara luar |
| `c-grid`, `c-axis`, `c-title`, `c-lbl`, `c-albl` | Grid, sumbu, judul sumbu, label RH, label tindakan |
| `c-band`, `c-line`, `c-thr`, `c-hair` | Di time series: pita target, garis data, ambang risiko, crosshair |

Contoh: untuk mengubah warna zona, ubah token `--zone` (isi) dan `--zone-line` (garis tepi) di `:root` pada `style.css`.

## Mengubah atau menambah teks (terjemahan)

Semua teks ada di `js/i18n.js`, dalam dua kamus: `en` dan `ko`. Kuncinya sama di kedua bahasa.

- Teks statis di HTML: beri atribut `data-i18n="kunci"` (isi teks), `data-i18n-attr="aria-label:kunci"` (atribut), atau `data-i18n-html="kunci"` (HTML, dipakai bagian metode di Settings).
- Teks dinamis di JavaScript: panggil `t("kunci", { variabel })`. Contoh: `t("kpi.target", { lo: 24.5, hi: 28.5, u: "°C" })` → "target 24.5–28.5 °C" atau "목표 24.5–28.5 °C".
- Kalau kunci tidak ada di `ko`, teks bahasa Inggris dipakai.
- Untuk menambah bahasa baru: tambah kamus di `DICT`, tambah nama di `LANGS`, dan tambah `<option>` di `#lang` pada `index.html`.

Angka, satuan, dan kolom CSV tidak diterjemahkan.

Teks keputusan (nama dan saran aksi, pesan di panel DSS) juga bisa diubah user di Settings → Decision texts. Hasilnya disimpan di `cfg.texts[bahasa]` dan dipakai `t()` lebih dulu daripada kamus; kunci yang boleh diubah ada di `EDITABLE` (`js/i18n.js`).

## Aturan repo

- Satu repo saja: `OzikPutraJarwo/Master` (publik). Commit dan push langsung ke `main` (= deploy).
- Setiap perubahan wajib memperbarui `CLAUDE.md` (bagian terdampak + satu baris "Riwayat perubahan") **dan** file `knowledge/` yang terdampak, di commit yang sama.
