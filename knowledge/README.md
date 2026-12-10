# Knowledge: Greenhouse Environment Tools

Folder ini berisi penjelasan lengkap dalam bahasa Indonesia tentang platform **Greenhouse Environment Tools** (modul **Air** = chart psikrometrik + DSS, dulu PsychroMol; modul **Light** = konverter lux/PPFD/irradiance), tentang **tesis** dan **PPT ujian** Ozik yang memakainya, dan tentang alur kerja di repo ini. Pembacanya Ozik dan coding agent yang melanjutkan pekerjaan. Aturan pengembangan ada di [`../CLAUDE.md`](../CLAUDE.md).

**Aturan wajib:** setiap perubahan kode, tampilan, angka, atau alur kerja harus memperbarui `CLAUDE.md` dan file di folder ini yang terdampak, di commit yang sama. Kalau topiknya baru, tambah file bernomor berikutnya dan daftarkan di tabel di bawah.

Urutan baca yang disarankan:

| File | Isi |
|---|---|
| [01-dasar-psikrometrik.md](01-dasar-psikrometrik.md) | Besaran udara lembap (Tdb, W, RH, Tdp, Twb, h, VPD, margin kondensasi) dan cara membaca chart psikrometrik |
| [02-zona-target.md](02-zona-target.md) | Apa itu `c-zone` (zona target tanaman), dihitung dengan dua kondisi contoh |
| [03-dss.md](03-dss.md) | Cara DSS memilih tindakan (pemanasan, fogging, ventilasi, dehumidifikasi), dengan dua contoh jam |
| [04-halaman-aplikasi.md](04-halaman-aplikasi.md) | Halaman awal, header, Light, dan isi tiap halaman Air: Chart, Time series (+ tabel data), Settings |
| [05-data.md](05-data.md) | Tiga sumber data (demo, file, API JSON), kolom yang bisa diatur, profil optimum, udara luar |
| [06-kode.md](06-kode.md) | Peta file, cara menjalankan, cara mengubah teks/terjemahan, dan nama kelas CSS seperti `c-zone` |
| [08-tools.md](08-tools.md) | Menu Tools: titik dari dua besaran, proses dan beban, campuran, proyek, laporan PDF, garis chart |
| [07-glosarium.md](07-glosarium.md) | Istilah dalam bahasa Indonesia, Inggris, dan Korea |
| [09-platform.md](09-platform.md) | Platform gabungan: kenapa, modul Air/Light, halaman awal, header, routing, cara menambah modul |
| [10-light.md](10-light.md) | Modul Light: masalah, rumus, sumber cahaya dan angka (Chapter 2), halaman |
| [11-tesis.md](11-tesis.md) | Tesis: identitas, judul EN/KO, struktur dan isi tiap bab, konvensi, status terhadap platform, KSBEC dan Paper Q1 |
| [12-ppt-ujian.md](12-ppt-ujian.md) | PPT ujian v5: aturan dari Ozik, alur 25 slide, kaitan dengan aplikasi |
| [13-repo-dan-alur-kerja.md](13-repo-dan-alur-kerja.md) | Satu repo (Master), isi repo, alur satu perubahan sampai deploy, hal yang mudah terlewat |
| [14-riwayat.md](14-riwayat.md) | Riwayat perubahan lama (2026-10-12 s.d. 2026-11-19), dipindah dari CLAUDE.md |

Angka contoh di folder ini berasal dari dua sumber, keduanya dihitung dengan kode di repo ini, pengaturan default, dan tekanan 101,325 kPa (altitude 0 m): (1) dua **kondisi contoh** (subuh lembap 05:00, 13 °C, W 8,8 g/kg; siang panas kering 13:00, 32 °C, W 15 g/kg), tanpa udara luar, yang juga dipakai di `tests/dss.test.mjs`; (2) **data demo** Korean Squash, yang merupakan data simulasi. Keduanya bukan hasil ukur dan tidak boleh dipakai untuk angka paper, KSBEC, atau tesis. Angka paper akan dihitung dari ekspor mentah Raspberry Pi Ozik setelah datanya ada.
