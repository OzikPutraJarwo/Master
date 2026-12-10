# 3. Cara kerja DSS (decision support)

DSS ada di `js/dss.js`, fungsi `recommend(A, zone, outside, cfg, p)`. Semua dihitung di **ruang fisik** (Tdb dan W), tidak pernah di piksel layar. Jadi zoom, ukuran layar, atau tampilan Mollier tidak mengubah hasil.

## Langkah-langkah

1. **A = kondisi sekarang.** Kalau A di dalam zona (lihat [02-zona-target.md](02-zona-target.md)): selesai, tidak ada tindakan.
2. **Cari B = titik zona terdekat.** Jarak diukur di ruang ternormalisasi: suhu dibagi ΔT_ref (1 °C), W dibagi ΔW_ref (0,5 g/kg). Artinya 1 °C dianggap "sama jauh" dengan 0,5 g/kg. Tanpa normalisasi ini, satuan yang berbeda (°C vs kg/kg) membuat jarak tidak bermakna.
3. **Vektor koreksi d = B − A** (garis putus-putus hitam di chart): arah yang ideal.
4. **Arah tiap aktuator yang terpasang** (dicentang di Settings):
   - Pemanasan: ke kanan, W tetap.
   - Fogging: sepanjang kurva wet-bulb ke kiri atas.
   - Ventilasi: menuju titik udara luar O sepanjang garis pencampuran. Hanya dinilai bila ada data udara luar **dan** pencampuran membuat kondisi lebih dekat ke zona.
   - Dehumidifikasi: ke bawah, W turun (default tidak dicentang).
5. **Ikuti tiap tindakan di jalurnya sendiri** sampai masuk zona (atau sampai titik terdekatnya ke zona: fogging paling jauh sampai jenuh, ventilasi paling jauh sampai 100% udara luar). Catat: cos sudut terhadap d, apakah masuk zona, dan sisa jarak.
6. **Pilih**, dengan urutan:
   1. Tindakan yang **masuk zona** dengan cos terbaik ("single").
   2. Kalau tidak ada: tindakan dengan cos ≥ 0,95 (`cosMin`) walau berhenti sebelum zona ("partial").
   3. Kalau tidak ada: **kombinasi dua arah** dengan koefisien positif yang menyusun d ("pair").
   4. Kalau tidak ada: tindakan yang **paling mendekat** ("partial").
   5. Kalau tidak ada sama sekali: tidak ada tindakan yang mungkin.
7. **Energi**: Q = (V / v) × Δh. V = volume greenhouse (panjang × lebar × tinggi rata-rata dari Settings), v = volume spesifik udara, Δh = beda entalpi dari A ke titik akhir tindakan. Kalau ukuran greenhouse belum diisi, hanya Δh yang ditampilkan.

Angka di bawah memakai profil literatur (`data/profiles/aehobak-literature.json`) dan toleransi default (± 1,5 °C, ± 0,5 kPa, VPD minimal 0,3 kPa).

Dua contoh di bawah memakai kondisi contoh yang sama dengan [02-zona-target.md](02-zona-target.md) dan `tests/dss.test.mjs` (bukan hasil ukur), tanpa data udara luar, volume greenhouse 1000 m³.

## Contoh 1: subuh lembap (05:00) → pemanasan

- Zona malam: 12,5–15,5 °C, VPD 0,3–1,0 kPa.
- A = (13,0 °C; 8,80 g/kg), RH 94,4%, VPD 0,08 kPa, margin 0,9 °C. Di luar zona karena terlalu lembap.
- B = (14,34 °C; 8,30 g/kg). d = +1,34 °C dan −0,50 g/kg (ke kanan dan sedikit ke bawah).

| Tindakan | cos terhadap d | Masuk zona? |
|---|---|---|
| Pemanasan | 0,80 | ya |
| Fogging | −1,00 | tidak (arahnya berlawanan: menambah air) |

Hasil: **pemanasan** sampai **15,1 °C** (W tetap 8,80 g/kg). Di titik itu VPD 0,30 kPa (pas batas bawah zona), RH 82,5%, margin 3,0 °C. Δh = 2,13 kJ/kg; untuk greenhouse 1000 m³ sekitar **2,6 MJ**.

Maknanya untuk petani: menaikkan suhu ±2 °C (masih di dalam pita suhu malam) sudah cukup menjauhkan udara dari titik embun, tanpa harus membuang uap air.

## Contoh 2: siang panas kering (13:00) → fogging, tetapi tidak sampai zona

- Zona siang: 22–25 °C, VPD 0,5–1,5 kPa.
- A = (32,0 °C; 15,00 g/kg), VPD 2,37 kPa. Terlalu panas dan kering.
- B = (25,0 °C; 15,00 g/kg). d = −7 °C, W tetap (lurus ke kiri). Itu pendinginan murni, yang tidak tersedia sebagai aktuator.

| Tindakan | cos terhadap d | Masuk zona? |
|---|---|---|
| Pemanasan | −1,00 | tidak |
| Fogging | 0,77 | **tidak** |

Kenapa fogging tidak bisa masuk: fogging bergerak sepanjang garis wet-bulb udara itu (Twb 23,7 °C). Di 25 °C garis itu sudah berada di W = 18,0 g/kg, di atas sisi atas zona (16,8 g/kg). Artinya, kalau udara didinginkan sampai 25 °C hanya dengan penguapan, udaranya menjadi terlalu lembap. Garis fogging lewat di atas zona tanpa pernah masuk.

Karena tidak ada tindakan yang masuk zona, DSS memakai aturan "paling mendekat": **fogging sampai 26,1 °C** (W 17,48 g/kg). Di titik itu VPD 0,62 kPa, RH 81,8%, margin 3,4 °C. Suhunya masih ±1 °C di atas zona, tetapi VPD sudah di dalam rentang dan risiko stres kering hilang. Δh 0,25 kJ/kg (≈ 0,28 MJ untuk 1000 m³), karena fogging menukar panas sensibel menjadi panas laten, bukan menambah energi.

Maknanya untuk petani: pada siang sepanas ini, fogging membantu tetapi tidak cukup. Perlu juga membuang panas, misalnya dengan ventilasi (dinilai DSS bila data berisi kolom suhu dan RH udara luar) atau naungan.

## Mengapa ini lebih baik dari alarm T/RH biasa

Alarm biasa (baseline) hanya berbunyi kalau RH > 90% atau RH < 50%, ditambah suhu di luar pita zona. Alarm itu tidak memberi tahu **apa yang harus dilakukan**, dan sering melewatkan risiko:

Gambaran pada data demo Korean Squash (2208 jam, 1 Mar–31 Mei 2026). Ini **data simulasi**, bukan hasil ukur, jadi angkanya hanya ilustrasi dan tidak boleh dipakai untuk hasil paper, KSBEC, atau tesis:

| Kriteria (data demo simulasi) | Jumlah jam | Tertangkap alarm RH |
|---|---|---|
| Risiko kondensasi (margin < 2 °C) | 242 | 179 |
| Stres kering (VPD > 1,5 kPa) | 564 | 363 |

Ambang risiko tidak bergantung pada profil optimum (tetap 2 °C dan 1,5 kPa). Contoh siang panas kering di atas (RH 50,1%, VPD 2,37 kPa) adalah jenis jam yang lolos dari alarm RH.

Rekomendasi untuk 1627 jam di luar zona (data demo berisi udara luar, jadi ventilasi ikut dinilai):

| Tindakan | Jam |
|---|---|
| Ventilasi | 748 |
| Pemanasan | 404 |
| Fogging | 373 |
| Fogging + ventilasi | 53 |
| Pemanasan + ventilasi | 47 |
| Pemanasan + fogging | 2 |

Tidak ada jam tanpa tindakan di demo ini. Tanpa kolom udara luar, malam yang terlalu hangat dan lembap bisa berakhir tanpa tindakan, karena kondisi itu perlu ventilasi atau dehumidifikasi dan dehumidifier default tidak dicentang.

## Hal yang belum dimodelkan

- Dinamika (berapa lama tindakan bekerja, inersia termal) dan kontrol otomatis: untuk disertasi S3.
- Pendinginan mekanis (AC/chiller) dan naungan tidak ada sebagai aktuator.
- Ventilasi memakai pencampuran ideal dengan udara luar jam yang sama.
