# 12. PPT ujian tesis (sidang S2)

File PPT ada di luar repo (folder proyek Claude `ujian/`). Versi terbaru: **v5 (10 Des 2026)**, `Ozik Putra Jarwo - Masters Thesis Defense PPT v5.pptx`, 25 slide, catatan pembicara bahasa Inggris ±1.160 kata.

## Aturan dari Ozik (berlaku untuk revisi berikutnya)

- Mulai dari file PPT terakhir yang Ozik kirim (Ozik sering mengedit sendiri di antara putaran).
- Nama file dan slide **tanpa durasi** ("15 menit" dsb.).
- Target ±15 menit. v4 ternyata 20 menit, jadi slide perhitungan dibuang. Fokus ke **fitur dan kelebihan**, sedikit cara pembuatan; jangan slide yang hanya memperlihatkan perhitungan.
- Teks sedikit: satu judul pendek per slide, 3–5 poin pendek, gambar besar. Setiap teks pendek harus bisa dipahami tanpa dijelaskan (bukan sekadar "Air" atau "temperature humidity").
- Ikon dalam lingkaran teal di tiap poin/kartu (Font Awesome / react-icons fa6). Angka besar selalu diberi label penjelas.
- Tanpa judul slide di slide isi (gaya template Ozik), tanpa bagian Literature Review. Gaya mengikuti deck KSBEC (header teal, warna 00736B/00A296, font Aptos, chevron navigasi).
- Isi diambil dari teks dan gambar tesis; tambahan visual hanya ikon, QR, dan screenshot platform.
- Platform disebut **Greenhouse Environment Tools**, modul **Air** dan **Light** (PPT sudah dibingkai begitu sejak v5).
- Puncak kurva V(λ) di 555 nm disebut **kuning**, bukan hijau (profesor lewat Ozik, 2026-12-10); berlaku juga di naskah tesis.

## Alur v5

| # | Isi |
|---|---|
| 1 | Judul tesis, Ozik Putra Jarwo, Master's thesis defense, Prof. Kyoung Sub Park, Dept. Horticultural Science, MNU |
| 2 | Pembatas: General Introduction |
| 3 | Greenhouse Korea: 56.467 ha (2019), 96% sayuran; Air dan Light; mengukur mudah, membaca sulit |
| 4 | Why VPD, not RH? (RH vs VPD, Fig I.1; 75% RH = VPD 0,35 kPa di 12 °C tetapi 1,06 kPa di 30 °C) |
| 5 | Lux meter mengukur untuk mata, bukan tanaman (Fig L.1; LED merah–biru: sedikit lux, banyak foton) |
| 6 | Aim: Greenhouse Environment Tools, satu platform gratis, cek Air atau Light (screenshot halaman awal) |
| 7 | Pembatas: Chapter 1 Air |
| 8 | Satu chart = seluruh kondisi udara + arah tiap mesin (Fig 1.1); See / Compare / Act |
| 9 | Website, bukan program terpasang (Fig 1.3, 1.5): tanpa install, sensor apa pun lewat pemetaan kolom, tiap bacaan disimpan |
| 10 | Halaman Chart (screenshot platform, modul Air): chart, current state, decision |
| 11 | Zona target per jam Korean squash (Fig 1.11, Table 1.8), margin kondensasi ≥ 2 °C, semua batas bisa diubah |
| 12 | Didesain untuk HP, Inggris dan Korea (Fig 1.15–1.17): dibaca seperti prakiraan cuaca |
| 13 | Hanya modul Air yang see, compare, act, dan gratis (Table 1.10; Fig 1.19 Tools) |
| 14 | Kesimpulan Chapter 1 (engine = referensi ASHRAE; gratis, browser, data live; zona; satu tindakan + energi + risiko; belum: uji dengan data tanaman ukur) |
| 15 | Pembatas: Chapter 2 Light |
| 16 | Tiga cara mengukur cahaya (Fig 2.1): lux, PPFD, irradiance; sensor kuantum US$200–400 |
| 17 | Satu faktor tidak cocok untuk semua lampu (Table L.4; 18,5 = faktor matahari, Thimijan & Heins 1983) |
| 18 | Tujuh LED dari lima produsen Korea + matahari (Fig 2.2, Table 2.1; UPRtek PG200N, 350–800 nm per 1 nm) |
| 19 | Pilih lampu, ketik satu nilai, dapat dua lainnya (Fig 2.4): 10 000 lux di C → 269; faktor matahari → 181 (33% terlalu rendah) |
| 20 | Faktor matahari meleset sampai 64% (Fig 2.8): −64% B, −33% C, ±7% A/D/E |
| 21 | Kesimpulan Chapter 2 |
| 22 | Pembatas: General Conclusions |
| 23 | Greenhouse Environment Tools: satu platform, Air dan Light; gratis, HP, Inggris dan Korea; master.kodejarwo.com |
| 24 | Further work (uji dengan data tanaman ukur, server untuk logging terus-menerus, tanaman dan fase tumbuh lain, bandingkan dengan lux meter/sensor kuantum, unggah spektrum sendiri, matahari + LED dan far-red; di luar tesis: model prediksi dan kontrol otomatis) |
| 25 | Thank you + QR ke master.kodejarwo.com |

## Kaitan dengan aplikasi

- Screenshot platform untuk PPT dibuat 2026-12-10 (lebar 1440 dan 390 px, deviceScaleFactor 2): halaman awal pilih Air/Light, modul Air halaman Chart, modul Light. Kalau tampilan aplikasi berubah, screenshot di slide 6, 10, 23 (dan gambar tesis lain di slide 9–13, 19) perlu dibuat ulang.
- QR dan URL di PPT menunjuk ke https://master.kodejarwo.com/; jangan pindahkan alamat ini tanpa memperbarui PPT.
- Demo default (Korean squash 13 Apr 2026 jam 03:00) sama dengan screenshot; jangan ubah hari/jam contoh tanpa memperbarui PPT.
- Sejak 2026-12-10 tampilan aplikasi dibekukan sampai sidang (hanya perbaikan bug), supaya screenshot di atas tetap cocok.
- **2026-12-10 (sore): Ozik tetap meminta revisi tampilan besar-besaran**, jadi pembekuan dilewati satu kali. Screenshot yang kini **tidak cocok lagi** dan perlu dibuat ulang: slide 6 (halaman awal: kartu jadi dua baris modul, header teal gelap), slide 10 (Chart: header, kesimpulan "Outside the target zone, risk alert", panel "What to do" dengan penjelasan aksi dan kotak label/nilai, huruf lebih besar), slide 23 (Light), serta gambar tesis yang memakai tangkapan layar aplikasi (slide 9–13, 19; folder proyek `tesis/gambar-chapter1/`). Angka di screenshot (14,3 °C, VPD 0,17 kPa, Heating sampai 15,5 °C, dll.) tidak berubah. Cara membuat ulang: `node tools/smoke.mjs <folder>` (390/820/1440 px, en + ko) atau Playwright dengan deviceScaleFactor 2.
