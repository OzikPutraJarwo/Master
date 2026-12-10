# 10. Modul Light: konverter lux, PPFD, irradiance

Modul Light = isi tesis **Chapter 2**. Asalnya aplikasi lama `lux-ppfd-irr` di repo `OzikPutraJarwo/App` (diperbaiki di commit a0df748, 2026-12-04), lalu didesain ulang di repo Master `light/` (2026-12-04), dan sejak 2026-12-10 dipindah ke repo ini tanpa mengubah angka.

## Masalah yang dijawab

- Lux meter menimbang cahaya menurut mata manusia (kurva CIE V(λ), puncak di kuning, 555 nm; profesor minta 555 nm disebut kuning, bukan hijau). Tanaman memakai foton 400–700 nm (PAR), jadi yang penting adalah **PPFD** (µmol·m⁻²·s⁻¹).
- Rasio lux → PPFD bergantung pada spektrum. Faktor matahari yang biasa dipakai (±18,5 per 1000 lux, Thimijan & Heins 1983) hanya benar untuk matahari. LED merah–biru memberi sedikit lux tapi banyak foton.
- Sensor kuantum mahal (kepala sensor saja US$200–400); lux meter murah dan banyak dimiliki petani.

## Rumus (`js/light.js`, sama dengan tesis Eq. 2.1–2.3)

Dengan E(λ) dalam W·m⁻²·nm⁻¹ (nilai tersimpan dalam mW dibagi 1000) dan Δλ = 1 nm:

- **Illuminance** (lux) = K_m · Σ E(λ)·V(λ), 350–800 nm, K_m = 683 lm/W.
- **PPFD** = Σ λ·E(λ) / (h·c·N_A), 400–700 nm; konstanta 8,359e-3 µmol·s⁻¹ per W per nm λ.
- **Irradiance** = Σ E(λ), 350–800 nm (rentang spektroradiometer; untuk matahari ini ±58% dari yang diukur piranometer).
- Enam faktor konversi = rasio total (`analyse(wave).f`: `luxToPpfd`, `luxToWm2`, `ppfdToLux`, `ppfdToWm2`, `wm2ToLux`, `wm2ToPpfd`). `convert(a, unit, value)` mengubah satu nilai ke tiga satuan.

## Sumber cahaya (`js/spectra.js`)

Spektrum 350–800 nm per 1 nm (mW·m⁻²·nm⁻¹), plus tabel V(λ).

| id | Sumber | PPFD per 1000 lux |
|---|---|---|
| `sun` | Matahari, ASTM G173 AM1.5 global (referensi, bukan ukuran sendiri) | 18,11 |
| A | LED (urutan sama dengan tesis Table 2.1) | 17,32 |
| B | LED merah–biru | 50,00 |
| C | LED putih + merah tua (320 W) | 26,86 |
| D | LED | 16,95 |
| E | LED | 19,40 |
| F | LED | 19,88 |
| G | LED | 19,76 |

LED A–G: tujuh lampu hortikultura dari lima produsen Korea, diukur Ozik dengan spektroradiometer **UPRtek PG200N**. Angka di tabel dikunci oleh `tests/light.test.mjs` (selisih < 0,006). Contoh tesis: 10 000 lux di bawah C → 268,6 µmol·m⁻²·s⁻¹ (±53 W·m⁻²); dengan faktor matahari hanya ±181 (33% terlalu rendah). Faktor matahari tunggal meleset sampai −64% untuk B, ±7% untuk LED putih lebar (A, D, E). Dengan spektrum referensi, metode ini mereproduksi faktor publikasi (17,9–18,1 untuk daylight, 20,0 untuk pijar).

Riwayat angka: sebelum a0df748 aplikasi lama memakai K_m 684 dan spektrum "Sunlight" lain (PPFD/klux 14,1); sudah diganti. Jangan kembali ke angka lama.

## Halaman (`#light`, `js/light-ui.js`)

- **Light source**: pilihan sumber (grup "Reference" = matahari, "Horticultural LEDs" = A–G) dan angka besar **PPFD per 1000 lux**.
- **Convert**: tiga kotak tertaut (Illuminance lux, PPFD 400–700 nm, Irradiance 350–800 nm). Ketik di salah satu; dua lainnya dihitung. Kotak yang diketik (`.driver`) tampil putih.
- **Spectrum**: grafik D3 berwarna spektrum tampak, pita PAR 400–700 nm, arahkan kursor untuk nilai per nm.
- **Conversion factors**: enam baris "1 unit = …".
- **Calculation per wavelength** (bisa dibuka): tabel 451 baris dengan baris total, tombol CSV.
- Catatan rumus di bawah.
- State disimpan di localStorage `master-light-v1` (sumber, satuan terakhir, nilai). Default: matahari, 10 000 lux.
- Teks: kunci `lt.*` di `js/i18n.js` (en + ko). Kelas CSS di bawah `.lc` (`.lt-side`, `.lt-key`, `tr.lt-out` dipakai supaya tidak bentrok dengan kelas modul Air).

## Kalau mengubah

- Angka, konstanta, atau spektrum: perbarui `tests/light.test.mjs`, tabel di atas, `CLAUDE.md` (Riwayat dengan `Dampak: tesis Chapter 2 / PPT`), dan beri tahu bahwa tabel tesis (Table 2.4–2.6, Fig 2.7–2.8) ikut berubah.
- Fitur yang pernah diusulkan sebagai penelitian lanjut (belum ada): user mengunggah spektrum sendiri, campuran matahari + LED, far-red, perbandingan dengan lux meter dan sensor kuantum asli.
