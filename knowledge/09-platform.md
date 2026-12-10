# 9. Platform "Greenhouse Environment Tools"

## Kenapa ada platform

Sampai 2026-12-09 ada dua alat terpisah: **PsychroMol** (chart psikrometrik + DSS, tesis Chapter 1) di `/psychromol/` dan **Light Unit Converter** (tesis Chapter 2) di `/light/`, dengan landing page di master.kodejarwo.com. Profesor (Prof. Kyoung Sub Park) menilai topik udara dan cahaya terlalu berjauhan kalau tampil sebagai dua alat. Pada 2026-12-10, atas permintaan profesor lewat Ozik, keduanya digabung jadi **satu platform**. Nama dipilih Ozik: **Greenhouse Environment Tools** (Korea: 온실 환경 분석 도구).

- Alamat tunggal: https://master.kodejarwo.com/
- Link lama tetap jalan: `/psychromol/` → `/#chart`, `/light/` → `/#light` (query dan hash ikut). app.kodejarwo.com/psychromol/ dan /lux-ppfd-irr/ dialihkan ke link lama itu, lalu ke platform.

## Dua modul

| Modul | Nama UI (EN / KO) | Isi | Halaman |
|---|---|---|---|
| Air | Air / 공기 | Chart psikrometrik (Mollier sebagai tampilan alternatif), zona target per jam, DSS vektor proses, time series, Tools | `#chart`, `#series`, `#tools` |
| Light | Light / 빛 | Konversi lux ↔ PPFD ↔ irradiance dari spektrum lampu (matahari + 7 LED Korea) | `#light` (menu "Converter") |

`#settings` dipakai bersama. Di modul Air isinya lengkap (sumber data, Decision texts, Greenhouse, Zone and rules, Method, bahasa). Di modul Light hanya kartu bahasa (kartu khusus Air diberi `data-mod-only="air"` dan disembunyikan).

Penamaan: di UI dan PPT baru, modul psikrometrik disebut **Air** (atau "Air module"); nama "PsychroMol" masih dipakai di tesis dan KSBEC (naskah belum diubah) dan di kode lama (kunci localStorage `psychromol-*`). Jangan ganti kunci localStorage, supaya data pengguna tidak hilang.

## Halaman awal (`#home`)

Hash kosong juga membuka `#home` (sebelum 2026-12-10 hash kosong membuka Chart).

- Judul "What do you want to check?" (KO "무엇을 확인하시겠어요?") dan satu baris penjelasan.
- Dua baris modul (`.mod`, sejak revisi 2026-12-10; bertumpuk di bawah 860 px): **Air** (gambar chart psikrometrik kecil dengan zona dan panah, judul dengan ikon angin, deskripsi, daftar tiga fakta, tombol "Open Air") dan **Light** (gambar spektrum LED, ikon matahari, tombol "Open Light"). Baris "kind" (teks bertitik tengah) dihapus.
- Footer: nama Ozik dan prodi, catatan bahwa semua dihitung di browser.
- Di halaman awal menu modul dan bar bawah HP disembunyikan.

## Header

`logo (icon/platform.svg) + nama platform` (klik = kembali ke `#home`) → tombol segmen **Air | Light** (`.mod-switch`, ikon `#i-air` dan `#i-sun`) → menu modul di kanan.

- Air: Chart, Time series, Tools, Settings. Light: Converter, Settings.
- `body[data-mod]` bernilai `home`, `air`, atau `light`; CSS memakainya untuk menyembunyikan menu modul lain (`[data-mod-tab]`).
- Modul terakhir disimpan di `cfg.mod` (pengaturan `psychromol-settings-v3`), jadi Settings tahu harus menampilkan kartu modul mana.
- HP (≤ 720 px): menu jadi bar bawah. ≤ 520 px: nama platform disembunyikan di halaman modul (tinggal logo + Air | Light).

## Routing (`js/app.js`)

```js
const PAGES = ["home", "chart", "series", "tools", "light", "settings"];
const MODULE = { chart: "air", series: "air", tools: "air", light: "light" };
```

`route()` menyetel `cfg.mod`, `body.dataset.mod`, `aria-current` di menu dan di tombol Air | Light, lalu `renderPage()`. Halaman `home` dan `light` tidak butuh data greenhouse, jadi langsung ditampilkan sebelum demo selesai dimuat.

## Cara menambah modul ketiga (kalau nanti diminta)

1. Tambah halaman `<section id="page-xxx" class="page" hidden>` di `index.html` dan masukkan `"xxx"` ke `PAGES` dan `MODULE` di `app.js`.
2. Tambah tombol di `.mod-switch` (`data-mod-link="xxx"`), tab di `.tabs` (`data-mod-tab="xxx"`), dan aturan CSS `body:not([data-mod="xxx"]) .tabs [data-mod-tab="xxx"] { display: none; }`.
3. Tambah baris `.mod` di `#page-home` (`.mods` menumpuk baris, tidak perlu ubah grid).
4. Semua teks lewat `js/i18n.js` (en + ko). Perbarui `DESIGN.md`, `CLAUDE.md`, dan file `knowledge/` ini.
