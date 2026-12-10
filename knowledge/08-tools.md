# 8. Menu Tools (kalkulator psikrometrik)

Menu **Tools** (`#tools`) ditambahkan 2026-10-13 atas keputusan Ozik: fitur seperti paket terlengkap PsychroSim, untuk rencana versi komersial. Menu ini **terpisah dari bagian tesis**. Chart, Time series, DSS, dan metode paper tidak berubah. Tools hanya memakai engine (`js/psychro.js`) dan chart (`js/chart.js`) yang sama.

| Fitur PsychroSim | Di PsychroMol |
|---|---|
| Find air conditions | Panel **Find air condition**: pilih dua besaran apa saja, isi nilainya, lalu Add point. Bisa juga klik tempat kosong di chart. |
| Draw/Calc processes | Panel **Process** (dari titik → ke titik) dan **Mix two air streams**. Proses digambar sebagai panah hitam di chart. |
| Calculations | Tabel **Air states** (semua properti tiap titik) dan **Processes and loads** (beban per proses). |
| Export PDF report | Tombol **PDF report**: membuka dialog print browser, lalu pilih "Save as PDF". Isinya judul proyek, tanggal, tekanan, chart, dan kedua tabel. |
| Save as projects | Panel **Project**: beberapa proyek bernama, tersimpan otomatis di browser. **Export file** / **Import file** memakai `.psychromol.json` supaya bisa dipindah ke komputer lain. |
| Customize canvas lines | Tab **Chart lines** di panel kanan, di samping chart: tampil/sembunyi, warna, tebal, dan jarak garis RH, wet-bulb, entalpi, volume spesifik, serta grid suhu. Perubahan langsung terlihat. Berlaku di semua chart aplikasi. |

## Integrasi dengan data greenhouse

Bagian **Greenhouse data** (tab Calculator) menghubungkan Tools dengan Chart dan DSS:

- Kotak centang "Show the data..." menampilkan semua titik data (abu-abu), zona target, dan aksi DSS untuk jam terpilih di chart Tools. Klik titik abu-abu untuk memilih jam lain, atau pakai tombol ‹ ›. Jamnya sama dengan jam di halaman Chart.
- **Add this hour as points** menambah ke proyek: titik udara dalam (label `MM-DD HH:MM`), titik akhir aksi DSS (label diberi huruf aksi, mis. `(F)`), proses di antara keduanya, dan titik udara luar bila datanya ada.
- Aliran proses diisi volume greenhouse per jam (satu kali pertukaran udara per jam; volume dari Settings). Angka ini bisa diubah di tabel. Contoh siang panas kering (13:00, 32 °C, W 15 g/kg; lihat [03-dss.md](03-dss.md)), volume 1000 m³: fogging dari 32,0 °C ke 26,1 °C butuh sekitar 2,8 kg air/jam.
- Link **Calculate in Tools** di panel Decision support (halaman Chart) melakukan hal yang sama lalu membuka Tools.

Arahnya hanya satu: Tools membaca hasil DSS, tetapi tidak mengubah DSS, zona, atau angka paper.

## Find air condition

Besaran yang bisa dipakai: Tdb (°C), RH (%), Twb (°C), titik embun Tdp (°C), W (g/kg), entalpi h (kJ/kg), volume spesifik v (m³/kg), dan VPD (kPa). Pasangan apa saja boleh, kecuali:

- **Tdp + W**: keduanya sama-sama menentukan kadar uap air, jadi tidak cukup untuk menentukan titik.
- **Twb + h**: garisnya hampir sejajar di chart, sehingga hasilnya tidak stabil. Aplikasi tetap mencoba, tetapi sebaiknya dihindari.

Cara hitung (`solveState` di `js/tools.js`): kalau salah satunya Tdb, W langsung dihitung dari besaran kedua. Kalau tidak, aplikasi menelusuri suhu −40 sampai 100 °C di sepanjang kurva besaran pertama, lalu mencari suhu tempat besaran kedua cocok (bisection). Tes memeriksa bahwa semua pasangan untuk 25 °C / 50% RH kembali ke titik yang sama.

## Proses dan beban

Untuk proses dari A ke B dengan aliran udara Q (m³/jam, diukur di A):

- ṁ = Q / 3600 / v_A (kg udara kering per detik)
- Beban total = ṁ × (h_B − h_A) kW
- Beban sensibel = ṁ × (1,006 + 1,86·W_A) × (T_B − T_A) kW
- Beban laten = total − sensibel
- Air = ṁ × (W_B − W_A) × 3600 kg/jam (positif = air ditambahkan, negatif = dibuang)
- SHR = sensibel / total

Jenis proses dibaca dari arahnya di chart: pemanasan/pendinginan sensibel, humidifikasi, dehumidifikasi, pemanasan + humidifikasi, pemanasan + pengeringan, pendinginan evaporatif, atau pendinginan + dehumidifikasi.

**Pencampuran** dua aliran (Q1, Q2) memakai neraca massa udara kering, air, dan entalpi. Hasilnya titik baru, ditambah dua proses (aliran 1 → campuran, aliran 2 → campuran) yang bebannya saling meniadakan.

## Yang belum ada (untuk versi komersial)

- Akun pengguna, pembayaran, dan pembatasan fitur per paket. Ini butuh server (backend), jadi ditunda sampai setelah tesis.
- Kode aplikasi statis bisa dibaca siapa pun yang membukanya. Jadi fitur berbayar yang benar-benar terkunci juga butuh backend.
- Nama dan tampilan sengaja tidak meniru PsychroSim.
