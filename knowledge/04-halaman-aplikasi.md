# 4. Halaman aplikasi

Sejak 2026-11-03 tampilan didesain ulang dengan skill **impeccable** (permintaan Ozik), arah visual "Prakiraan cuaca": jam di greenhouse dibaca seperti prakiraan cuaca. Aturan desainnya ada di `DESIGN.md` dan `PRODUCT.md` di root repo; pengguna utama yang paling dimudahkan adalah **petani di HP**.

**Revisi tampilan 2026-12-10** (permintaan Ozik, "update tampilan besar-besaran"; arah dan baris per jam tetap): huruf dasar 15 px dengan skala tetap, warna teks lebih kontras (≥ 5:1), tombol dan kotak isian 40 px (44 px di layar sentuh) dengan garis tepi, header teal gelap penuh dengan garis kuning di menu aktif, judul bagian tanpa huruf kapital semua, kesimpulan (verdict) jadi judul panel, panel keputusan kembali menampilkan penjelasan aksi, halaman awal jadi dua baris modul, Settings punya judul halaman. Angka DSS tidak berubah.

**Sejak 2026-12-10 aplikasi adalah satu platform, "Greenhouse Environment Tools"** (permintaan profesor: Air dan Light digabung; nama dipilih Ozik). Alamat utama https://master.kodejarwo.com/ (link lama /psychromol/ dan /light/ dialihkan ke sini).

- **Halaman awal** (`#home`): judul "What do you want to check?" dan dua baris modul (gambar di kiri, teks di kanan; bertumpuk di HP): **Air** (chart psikrometrik + DSS, dulu bernama PsychroMol) dan **Light** (konverter lux/PPFD/W·m⁻², tesis Chapter 2). Klik di mana saja pada baris untuk membuka modulnya.
- **Header** (teal gelap): logo + nama platform (klik = kembali ke halaman awal), tombol **Air | Light** untuk pindah modul kapan saja, lalu menu modul. Air: **Chart** (`#chart`), **Time series** (`#series`), **Tools** (`#tools`, kalkulator psikrometrik umum; lihat [08-tools.md](08-tools.md)). Light: **Converter** (`#light`). **Settings** (`#settings`) ada di kedua modul; di modul Light isinya hanya pilihan bahasa.
- Di HP (lebar ≤ 720 px) menu pindah ke **bar bawah** (ikon di atas tulisan); di halaman awal bar bawah disembunyikan. Di halaman modul nama platform disembunyikan sampai lebar 1000 px (tinggal logo + tombol Air | Light); di halaman awal HP nama ditulis dua baris.
- Font Rubik disimpan di `vendor/fonts/`, tanpa Google Fonts.

## Light (`#light`)

Kiri: pilihan **sumber cahaya** (matahari ASTM G173 + 7 LED A–G) dan angka besar **PPFD per 1000 lux**; **Convert**: tiga kotak tertaut (lux, PPFD 400–700 nm, irradiance 350–800 nm), ketik di salah satu, dua lainnya dihitung. Kanan: grafik **spektrum** (pita PAR 400–700 nm, arahkan kursor untuk nilai per nm) dan **faktor konversi** (enam baris "1 unit = …"). Di bawah: **tabel per panjang gelombang** (bisa dibuka) dengan baris total dan ekspor CSV, serta catatan rumus. Angkanya sama dengan Chapter 2 (mis. matahari 18,11 PPFD per 1000 lux).

Tampilan hanya mode terang. Bahasa (English default, 한국어) dipilih di Settings.

## Chart (`#chart`)

Urutan di HP: **Current state → Decision support → baris per jam → chart**. Di laptop (≥ 1100 px): chart di kiri dengan baris per jam di bawahnya, kolom kanan berisi Current state lalu Decision support (kolom kanan ikut menempel saat halaman digulir). Di tablet, Current state dan Decision support berdampingan di atas.

- **Current state**: hari dan jam sebagai judul, lalu kesimpulan besar dengan ikon ("In the target zone" hijau / "Outside the target zone" oranye / ", risk alert" merah), Tdb dalam angka besar, lalu VPD, RH (dengan W), dan margin kondensasi (dengan Tdp). Di bawah Tdb dan VPD tertulis "Target …" jam ini; warna selalu disertai ikon.
- **Decision support** (judul panel "What to do" / "지금 할 일"): tindakan yang disarankan sebagai kotak berwarna dengan huruf (H/F/V/D) + nama + penjelasan (teks saran yang bisa diedit di Decision texts), lalu kotak label/nilai: udara setelah aksi (Tdb, W, VPD), perubahan entalpi (kJ/kg), energi (MJ, bila ukuran greenhouse diisi); peringatan risiko, dan perbandingan dengan alarm T/RH biasa.
  - Link "Edit texts" membuka bagian Decision texts di Settings.
  - Link "Calculate in Tools" menyalin jam ini ke proyek Tools (udara dalam, titik akhir aksi DSS dengan prosesnya, udara luar bila ada) lalu membuka Tools, supaya beban kW dan kebutuhan air bisa langsung dilihat.
- **Baris per jam** (ciri khas desain baru, menggantikan strip warna lama): seperti prakiraan cuaca per jam, satu kolom per jam berisi jam, Tdb, dan kotak tindakan (centang hijau = di dalam zona; H oranye = pemanasan; F biru = fogging; V hijau = ventilasi; D ungu berarsir = dehumidifikasi; dua warna dengan dua huruf, mis. H|V = kombinasi dua tindakan ("pair"); "–" = tidak ada tindakan). Menampilkan 72 jam di sekitar jam aktif, bisa digeser ke samping; jam aktif berwarna gelap dengan titik kuning dan selalu di tengah. Ketuk kolom untuk membuka jam itu. Di atasnya: play, jam sebelumnya/berikutnya, slider. Keyboard: spasi = play/pause, panah kiri/kanan = pindah jam.
- **Chart psikrometrik** (atau Mollier lewat tombol berikon). "Fit to data" menyesuaikan sumbu dengan data; "Full range" kembali ke 0–45 °C, 0–30 g/kg. "PNG"/"SVG" mengunduh gambar chart (PNG resolusi 3×, cocok untuk paper). Di HP tombolnya hanya ikon.
- Arahkan kursor ke chart untuk melihat properti udara di titik itu; klik titik abu-abu untuk membuka jam tersebut.
- **Scroll** (roda mouse atau dua jari di touchpad) untuk zoom in/out di sekitar kursor; gerakannya halus. Di HP/tablet: **cubit dua jari** (pinch) di atas chart untuk zoom in/out, dan geser kedua jari untuk menggeser chart. Setelah di-zoom, chart bisa **digeser** (pan): seret dengan mouse, atau satu jari di HP/tablet; pada tampilan penuh satu jari tetap menggulir halaman. "Full range" mengembalikan tampilan penuh. Sama di chart Tools. Teks di chart tidak ikut terseleksi saat diklik.

## Time series (`#series`)

1. Tiga grafik bertumpuk dengan sumbu waktu yang sama: Tdb, VPD, dan margin kondensasi. Pita hijau = target per jam; garis merah putus-putus = ambang risiko (VPD 1,5 kPa, margin 2 °C). Di bawahnya strip tindakan dengan huruf H/F/V/D. Klik membuka jam itu di Chart.
2. **Data table**: semua jam (mula-mula 200 baris terakhir; tombol "Show more rows" menambah 200 baris; CSV berisi semua) (waktu, Tdb, RH, W, Tdp, VPD, margin, h, udara luar bila ada, zona, tindakan). Klik baris untuk membukanya di Chart.
   - Tombol **Export results (CSV)**: hasil per jam untuk analisis paper. Kolom CSV selalu bahasa Inggris.

Ringkasan dan diagram batang halaman Results lama dihapus. Angka ringkasan untuk paper tetap dihitung dari CSV atau `tools/run-dss.mjs`.

## Tools (`#tools`)

Chart di kiri (klik tempat kosong = titik baru). Panel kanan punya dua tab: **Calculator** (Project / Greenhouse data / Find air condition / Process / Mix) dan **Chart lines** (pengaturan garis, di samping chart supaya hasilnya langsung terlihat). Di bawahnya tabel Air states dan Processes and loads. Penjelasan lengkap di [08-tools.md](08-tools.md).

## Settings (`#settings`)

Satu halaman, dari atas ke bawah:

1. **Data source**: pilih satu dari tiga, tidak bisa digabung (ganti sumber = yang tampil hanya data sumber itu; data file dan API masing-masing tetap tersimpan). Detail di [05-data.md](05-data.md).
   - **Demo**: pilih **Korean Squash (애호박)** atau **Tomato** (data per jam 3 bulan, ada udara luar). Demo aehobak langsung dimuat saat aplikasi dibuka pertama kali. Aplikasi sengaja tidak menampilkan keterangan bahwa data demo sintetis (keputusan Ozik).
   - **My file**: satu file CSV/JSON.
   - **API (JSON)**: URL, misalnya `http://192.168.0.104:5000/api/custom.json`, interval dengan satuan (detik, menit, jam), tombol "Test URL" dan "Start polling". Tiap bacaan langsung muncul di Chart dan Time series dan langsung disimpan di browser.
   - **Show** (sejak 2026-11-18, permintaan Ozik): **One day** (default) atau **All data**. One day menampilkan satu hari saja, sama seperti di PPT KSBEC: untuk demo hari contohnya (Korean Squash 13 Apr 2026 dibuka jam 03:00, Tomato 2 Ags 2025 jam 13:00, sama dengan video KSBEC), untuk file/API hari terakhir di data. Chart, baris per jam, slider, Time series, tabel, dan CSV ikut hari itu. All data menampilkan semua jam. Hasil tiap jam sama di kedua pilihan, karena tiap jam dihitung sendiri.
   - Data file dan API **tersimpan di browser** (semi data logger): tetap ada setelah halaman ditutup atau di-reload, dan polling lanjut sendiri sampai "Stop polling" ditekan. Di bawah sumber data ada jumlah record tersimpan dan tombol "Delete saved data".
   - **Fields**: nama kolom yang bisa diatur user (dipakai file dan API), dengan pratinjau kolom yang ditemukan dan cara baris pertama dibaca.
2. **Decision texts**: nama dan saran untuk tiap aksi, serta pesan "di dalam zona", "tidak ada tindakan", peringatan kondensasi dan stres kering. Ditulis per bahasa; kotak kosong = teks bawaan. Tombol "Restore built-in texts" mengembalikannya.
3. **Greenhouse and language**: bahasa, altitude (tekanan atmosfer), ukuran greenhouse (untuk energi), aktuator terpasang.
4. **Target zone and decision rules**: tanaman (aehobak atau tomat; dengan Demo mengikuti datasetnya), toleransi zona, ΔT_ref/ΔW_ref, cos minimum, ambang alarm baseline, rentang sumbu chart.
5. **How the decision support works**: ringkasan metode dan sumber literatur.

Semua tersimpan di browser (`localStorage`, kunci `psychromol-settings-v3`). "Reset all settings to defaults" mengembalikan semua kecuali sumber data, URL/kolom API, dan bahasa.
