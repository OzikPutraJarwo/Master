# 11. Tesis S2 Ozik

Ringkasan tesis yang memakai aplikasi ini, supaya perubahan aplikasi bisa dinilai dampaknya ke tesis. Naskah ada di luar repo (folder proyek Claude `tesis/`); repo ini hanya mencatat isinya.

## Identitas

- Penulis: **Ozik Putra Jarwo** (Hangul: 오직 푸트라 자로), Department of Horticultural Science (원예과학과), Graduate School, Mokpo National University. Pembimbing: **Prof. Kyoung Sub Park**. Penguji: Prof. Park + dua slot yang diisi Ozik sendiri.
- Waktu: **February 2027**. Tesis berbasis publikasi (disetujui Prof. Park), bahasa Inggris, abstrak Korea (국문초록) di akhir.
- Judul (dipilih Ozik 2026-12-10, mengikuti platform gabungan): ***Responsive Web-Based Greenhouse Environment Tools Integrating a Psychrometric Chart and a Spectrum-Based Light Unit Converter***
- Judul Korea (2026-12-10): 습공기선도와 스펙트럼 기반 광 단위 변환기를 통합한 반응형 웹 기반 온실 환경 분석 도구
- Judul lama (2026-11-30 s.d. 2026-12-09): *Responsive Web-Based Psychrometric Chart and Spectrum-Based Light Unit Converter for Greenhouse Environment Analysis*. Judul Ch1 dan Ch2 tidak berubah.
- Gaya judul: deskriptif, satu kalimat, tanpa titik dua; pakai "psychrometric", bukan "Mollier".

## Struktur (naskah terbaru: format MNU v5, 10 Des 2026, 99 halaman)

Sampul → halaman pengajuan → pengesahan → `<Contents>` → LIST OF TABLES → LIST OF FIGURES → `<Abstract>` (Inggris) → General Introduction → Literature Review (tanpa nomor) → Chapter 1 → Chapter 2 → General Conclusions → 국문초록. Daftar pustaka per bab. General Introduction memuat Figure I.2 (halaman awal platform, pilih modul Air atau Light).

Format (mengikuti tesis teman di MNU, hwp): A4; margin kiri 35, kanan 30, atas 35, bawah 25 mm; TNR / 바탕 11 pt, spasi tetap 22 pt, rata kiri-kanan; judul bab 14 pt tebal di tengah; caption tabel di atas, gambar di bawah; nomor halaman "- n -" di bawah tengah (romawi di bagian depan).

**Chapter 1. Responsive Web-Based Psychrometric Chart Platform for Greenhouse Microclimate Analysis and Decision Support** (= modul Air, dulu PsychroMol; DSS sebagai fitur, TANPA studi kasus atau data ukur)
- 1.1 Background and Objectives (alarm T/RH, chart sebagai peta udara, software yang ada dan celahnya, prototipe lama, tujuan)
- 1.2 Psychrometric Engine and Verification (Hyland–Wexler, properti turunan, iterasi, altitude; Table 1.3 verifikasi vs PsychroLib 1.1.1: identik sampai presisi mesin, wet-bulb < 0,0005 °C; Magnus lama ±0,17%)
- 1.3 System Design and Data Acquisition (kebutuhan, arsitektur Fig 1.3, model data, sumber data dan pemetaan kolom Fig 1.4–1.5, logging di browser Fig 1.6, pengaturan user Fig 1.7, tes otomatis Table 1.7, 16 tes)
- 1.4 Platform Features and Decision Support (chart Fig 1.8, Mollier Fig 1.9, profil optimum Table 1.8 / Fig 1.10, zona Fig 1.11, alur DSS Fig 1.12, dua contoh hitung hipotetis Fig 1.13–1.14 / Table 1.9, HP Fig 1.15, time series Fig 1.16, Korea Fig 1.17, editor teks Fig 1.18, Tools Fig 1.19, perbandingan dengan PsychroSim/FlyCarpet/Pulse One Table 1.10, dicek 13 Nov 2026)
- 1.5 Conclusions, 1.6 References

**Chapter 2. Spectrum-Based Conversion between Illuminance, PPFD and Irradiance for Greenhouse Light Sources** (= modul Light)
- 2.1 Background and Objectives, 2.2 Light Sources and Spectral Measurement (Table 2.1 tujuh LED, Fig 2.2 spektrum 2×4, Table 2.2 pita panjang gelombang), 2.3 Conversion Method and Web Application (Eq. 2.1–2.3, Fig 2.3 alur, Fig 2.4 laptop, Fig 2.5 HP, Fig 2.6 Korea, Table 2.3 tes), 2.4 Conversion Factors and Validation (Table 2.4 faktor LED, Table 2.5 PPFD dan DLI untuk 10 000 lux, Table 2.6 spektrum referensi vs publikasi, Fig 2.7, Fig 2.8 galat faktor matahari, Fig 2.9 spektrum "Sunlight" lama yang diganti), 2.5 Conclusions, 2.6 References

Angka kunci Abstract: engine sama dengan PsychroLib; PPFD per 1000 lux tujuh LED 17,0–50,0; faktor matahari tunggal meleset sampai 64% (LED merah–biru), ±7% untuk LED putih lebar; metode mereproduksi 17,9–18,1 (daylight) dan 20,0 (pijar). Keywords: decision support, greenhouse environment, light unit conversion, photosynthetic photon flux density, psychrometric chart, vapour pressure deficit, web application.

## Konvensi isi tesis

- Engine: ASHRAE 2017 Hyland–Wexler, divalidasi terhadap PsychroLib. Jangan Magnus.
- Tanaman: "Korean squash (*Cucurbita moschata*)" pada penyebutan pertama, lalu "Korean squash". Jangan *C. pepo*.
- Istilah tetap: process vector, crop target zone, mixing line, ventilation feasibility, condensation margin (Tdb − Tdp), baseline T/RH threshold alarm.
- Data demo di aplikasi = **simulasi**, tidak boleh dilaporkan sebagai hasil ukur. Data sensor 15–19 Mar 2026 berasal dari greenhouse **bawang**, tidak dipakai di tesis.
- Poster Ozik sendiri tidak disitasi (keputusan 2026-12-08).
- Screenshot di tesis = panel kecil yang fokus (a)(b)(c), bukan satu halaman penuh.

## Status terhadap platform (penting)

Naskah **v5 (10 Des 2026)** sudah mengikuti platform (repo commit fb12dc2): Ch1 = modul Air, Ch2 = modul Light dari **Greenhouse Environment Tools** di https://master.kodejarwo.com/ (Light: `/#light`); "PsychroMol" hanya disebut sebagai nama versi lama; istilah UI "What to do", "target zone", "risk alert" (istilah metode tetap "crop target zone"); semua screenshot dibuat ulang dari tampilan revisi 2026-12-10 (header teal, tombol Air | Light); tes 16 (Table 1.7 ditambah konversi waktu UTC, udara luar per bacaan, rata-rata per jam); logger Python di Pi (`tools/pi-logger.py`) disebut sebagai cara logging tanpa browser; urutan subbab Ch2 dibetulkan (2.3.8 Software testing, 2.3.9 Worked example); puncak V(λ) 555 nm disebut kuning, bukan hijau (profesor, 2026-12-10), termasuk Table L.4. Angka dan metode tidak berubah. Naskah dan gambar ada di folder proyek Claude `tesis/format-mnu/` (bukan di repo ini). Kalau tampilan aplikasi berubah lagi, screenshot Fig I.2, 1.4–1.9, 1.15–1.19, 2.4–2.6 perlu dibuat ulang.

## Publikasi terkait

- **KSBEC** (Korean Society for Bio-Environment Control, Nov 2026, presentasi oral): judul *Psychrometric Chart-Based Decision Support Platform via Responsive Web Application for Greenhouse Microclimate Management*. Deck memakai skenario simulasi Korean squash (13 Apr 2026, jam 03:00) dan tomat (2 Agu 2025, jam 13:00); tampilan default satu hari di aplikasi dibuat sama dengan deck ini. KSBEC adalah landasan Chapter 1.
- **Paper Q1** (target *Computers and Electronics in Agriculture*): DSS vektor proses dievaluasi pada data greenhouse nyata; bukan chapter tesis, bisa lanjut sebagai publikasi terpisah. Menunggu ekspor mentah Raspberry Pi. Metode DSS di kode harus identik dengan definisi metode paper (lihat `CLAUDE.md`, bagian Metode).
