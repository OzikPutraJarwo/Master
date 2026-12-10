# 5. Data yang dipakai

Semua data dibaca oleh `js/data.js` dan diubah menjadi deret `{time, t, w}` (waktu, Tdb °C, W kg/kg). Kolom dikenali lewat **alias** (nama kolom yang mirip), jadi file tidak harus persis sama formatnya.

## Tiga sumber data (pilih satu)

Di Settings → Data source ada tiga pilihan. Sumber tidak bisa digabung: memilih sumber lain menampilkan data milik sumber itu saja.

| Sumber | Isi |
|---|---|
| Demo | Dua pilihan: **Aehobak** (1 Mar–31 Mei 2026) dan **Tomato** (1 Agu–31 Okt 2025), data per jam 3 bulan. Di aplikasi tidak ada keterangan sintetis (keputusan Ozik); keterangannya hanya di repo (lihat di bawah). Secara default hanya satu hari yang tampil (13 Apr 2026 / 2 Ags 2025); Settings → Show → All data untuk semua jam |
| My file | Satu file CSV atau JSON dari user |
| API (JSON) | URL yang diminta berkala, misalnya `http://192.168.0.104:5000/api/custom.json` |

Profil optimum tanaman tidak termasuk "sumber data". Ada dua profil bawaan: aehobak (`data/profiles/aehobak-literature.json`) dan tomat (`data/profiles/tomato-literature.json`). Dengan Demo, tanaman mengikuti dataset demo. Dengan My file atau API, tanaman dipilih di Settings → Target zone and decision rules → Crop.

## Data demo sintetis (aehobak dan tomat)

Dibuat 2026-10-14 atas permintaan Ozik supaya demo punya data panjang untuk dua tanaman. **Ini data perkiraan, bukan hasil ukur.** Jangan dipakai untuk angka paper, KSBEC, atau tesis. Angka paper akan dihitung dari ekspor mentah Raspberry Pi Ozik setelah datanya ada di repo.

| File | Tanaman | Periode | Isi |
|---|---|---|---|
| `data/demo/aehobak-synthetic-2026-03-05.json` | aehobak | 1 Mar – 31 Mei 2026 (92 hari, 2208 jam) | `timestamp`, `tdb`, `rh`, `out_tdb`, `out_rh` |
| `data/demo/tomato-synthetic-2025-08-10.json` | tomat | 1 Agu – 31 Okt 2025 (92 hari, 2208 jam) | sama |

Isi file saat ini adalah versi yang disesuaikan Ozik (2026-10-14) dari keluaran `tools/make-demo-data.mjs`: udara luar sama persis, suhu dalam lebih hangat ±1 °C, RH disesuaikan. Di dalam file sendiri tertulis "Values are simulated, not measured", jadi tetap data simulasi. Menjalankan generator lagi akan menimpa versi ini dengan versi lama. Model asal generatornya:

- **Udara luar**: rata-rata bulanan perkiraan untuk Mokpo/Muan (suhu rata-rata, rentang harian, RH), ditambah anomali harian dan hari cerah / berawan / mendung.
- **Udara dalam**: suhu luar + panas matahari. Ventilasi samping membuka di atas batas siang (aehobak 24 °C, tomat 25 °C) atau batas malam (15 / 18 °C). Pemanas malam menjaga minimum (aehobak 13 °C, tomat 16 °C). Kelembapan = W udara luar + transpirasi (lebih besar saat tertutup), RH maksimal 98%.
- Karena ada kolom udara luar, ventilasi ikut dinilai di demo ini (data tanpa kolom udara luar tidak menilai ventilasi).

Gambaran hasil DSS dengan pengaturan default (volume 1000 m³), hanya untuk demo:

| | Aehobak (simulasi) | Tomat (simulasi) |
|---|---|---|
| Jam di zona | 581 dari 2208 (26%) | 261 dari 2208 (12%) |
| Aksi terbanyak | pemanasan malam, ventilasi, fogging | ventilasi (Agustus panas), fogging |

Tomat jarang di zona karena malam Agustus di Muan sekitar 24 °C, jauh di atas target malam 15,5–18,5 °C. Ini memang masalah nyata tomat yang ditanam Agustus.

## Profil tomat

Perkiraan dari rentang yang sering dikutip untuk tomat greenhouse: siang 08–17 Tdb 24 °C / VPD 0,8 kPa, malam 19–06 Tdb 17 °C / VPD 0,5 kPa, jam 07 dan 18 titik tengahnya. Dengan toleransi default: siang 22,5–25,5 °C, VPD 0,3–1,3 kPa; malam 15,5–18,5 °C, VPD 0,3–1,0 kPa. Rujukan: Shamshiri dkk. 2018 (Int. Agrophysics 32:287–302, ulasan khusus tomat) dan Peet & Welles 2005. Angka persis dan DOI belum dicek ke sumber aslinya.

## Udara dalam greenhouse

- File CSV atau JSON, atau respons API JSON.
- Kolom wajib: waktu (`timestamp`, `time`, `datetime`, `date`, `일시`) dan Tdb (`tdb`, `temp`, `temperature`, `기온`). Waktu boleh teks (`2026-03-15 13:00:00`) atau epoch (detik/milidetik). Teks dengan offset UTC (`2026-04-13T04:00:00Z`, `...+09:00`) diubah ke waktu lokal perangkat (di Korea: 13:00), jadi jam siang tidak salah dinilai dengan zona malam; teks tanpa offset dipakai apa adanya. Pastikan Pi menulis waktu lokal tanpa offset, atau dengan offset yang benar.
- Ditambah **salah satu** ukuran kelembapan, dipakai dengan urutan prioritas: W (`w`, dalam kg/kg; nilai > 0,5 dianggap g/kg), RH (`rh`, `humidity`, `습도`), titik embun (`tdp`, `dewpoint`, `이슬점온도`), atau VPD (`vpd`, kPa).
- Opsional, **udara luar di baris yang sama**: suhu (`out_tdb`, `t_out`, `outside_temp`, …) dan RH (`out_rh`, `rh_out`, `outside_rh`, …). Hanya dengan kolom ini ventilasi bisa dinilai. Tiap baris memakai bacaan udara luarnya sendiri; udara luar dari CSV ASOS (CLI, per jam) dicocokkan dengan jam yang sama.
- Format respons asli dari Pi Ozik belum diketahui; Fields membuat aplikasi tetap bisa membacanya tanpa mengubah kode.

## Profil optimum tanaman

- 24 baris (satu per jam) berisi Tdb optimum dan VPD optimum (kPa).
- Bawaan: `data/profiles/aehobak-literature.json`, disusun dari literatur (sejak 2026-10-13). Siang (08–17) 23,5 °C / 1,0 kPa, malam (19–06) 14 °C / 0,5 kPa, jam 07 dan 18 di tengahnya. File ini juga mencatat cara penurunannya dan daftar rujukan (Goo dkk. 2022; Yu dkk. 2023; Shamshiri dkk. 2018; panduan budidaya Jeju). Penjelasan lengkap ada di [02-zona-target.md](02-zona-target.md).
- Di aplikasi profil tidak bisa diganti lewat upload (supaya sumber data cukup tiga). Di CLI `tools/run-dss.mjs` profil lain tetap bisa dipakai.

## Udara luar KMA ASOS (hanya CLI)

- Upload CSV KMA ASOS dihapus dari aplikasi. `tools/run-dss.mjs` masih menerima CSV ASOS per jam (header Korea `지점명`, `일시`, `기온(°C)`, `습도(%)`, difilter stasiun lewat `STATION`, default Muan) untuk angka paper.
- Di aplikasi, udara luar masuk lewat kolom opsional di data yang sama (lihat atas).

## Hasil (CSV ekspor)

Tombol Export results (CSV) di halaman Time series, atau `tools/run-dss.mjs`, menghasilkan satu baris per jam: kondisi, zona, tindakan, titik akhir, Δh, energi, risiko, alarm baseline, dan udara luar. Nama kolom selalu berbahasa Inggris. File ini yang dipakai untuk angka Paper Q1 dan KSBEC.
