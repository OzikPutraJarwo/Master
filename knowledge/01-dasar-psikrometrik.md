# 1. Dasar psikrometrik

Udara di greenhouse adalah campuran udara kering dan uap air. Kondisinya cukup ditentukan oleh **dua** besaran (ditambah tekanan atmosfer). Modul Air (dulu PsychroMol) memakai pasangan **suhu bola kering (Tdb)** dan **rasio kelembapan (W)**. Semua besaran lain dihitung dari keduanya oleh engine `js/psychro.js` (ASHRAE 2017, rumus tekanan jenuh Hyland–Wexler).

## Besaran yang dipakai

| Simbol | Nama | Satuan di aplikasi | Arti praktis |
|---|---|---|---|
| Tdb | Suhu bola kering (dry-bulb) | °C | Suhu udara yang dibaca termometer biasa |
| W | Rasio kelembapan (humidity ratio) | g/kg udara kering | Berapa gram uap air di setiap kg udara kering. Tidak berubah kalau udara hanya dipanaskan atau didinginkan tanpa menambah/membuang air |
| RH | Kelembapan relatif | % | Uap air yang ada dibanding maksimum yang bisa ditampung pada suhu itu |
| Tdp | Titik embun (dew point) | °C | Suhu permukaan di mana uap air mulai mengembun |
| Twb | Suhu bola basah (wet-bulb) | °C | Suhu terendah yang bisa dicapai dengan menguapkan air ke udara (dasar fogging) |
| h | Entalpi | kJ/kg udara kering | Kandungan energi udara (panas sensibel + panas laten uap air) |
| v | Volume spesifik | m³/kg | Dipakai untuk menghitung massa udara greenhouse: m = V / v |
| VPD | Defisit tekanan uap (vapour pressure deficit) | kPa | Pws(Tdb) − Pw. Seberapa "haus" udara menarik air dari daun. Rendah = transpirasi lambat, risiko penyakit; tinggi = stres kering |
| Tdb − Tdp | Margin kondensasi | °C | Jarak suhu udara ke titik embun. Kecil berarti permukaan yang sedikit lebih dingin (daun, plastik) cepat berembun |

Rumus kunci (tekanan dalam Pa):

- Pws(T) = tekanan uap jenuh pada suhu T (Hyland–Wexler; di bawah 0,01 °C memakai rumus es).
- Pw = W·p / (0,621945 + W), dengan p = tekanan atmosfer.
- RH = Pw / Pws(Tdb) × 100.
- VPD = Pws(Tdb) − Pw.
- h = 1,006·Tdb + W·(2501 + 1,86·Tdb).

## Membaca chart psikrometrik

![Chart psikrometrik, contoh siang panas kering 13:00](img/chart-contoh-1300.png)

Gambar di atas memakai kondisi contoh siang panas kering (32 °C, W 15 g/kg), bukan hasil ukur. Contoh ini dijelaskan di [02-zona-target.md](02-zona-target.md) dan [03-dss.md](03-dss.md).

- **Sumbu X (bawah)**: Tdb. Ke kanan = lebih panas.
- **Sumbu Y (kanan)**: W. Ke atas = lebih banyak uap air.
- **Kurva tebal paling kiri atas**: garis jenuh (RH 100%). Udara tidak bisa berada di kiri atas garis ini.
- **Kurva tipis yang melengkung**: garis RH 90%, 80%, ... 10%.
- **Garis putus-putus miring turun**: garis bola basah (wet-bulb). Fogging bergerak sepanjang garis ini.
- **Titik abu-abu**: kondisi greenhouse jam-jam lain. **Titik hitam**: jam yang sedang dipilih.
- **Poligon hijau**: zona target tanaman untuk jam itu (lihat [02-zona-target.md](02-zona-target.md)).
- **Panah berwarna**: tindakan yang disarankan DSS; garis putus-putus hitam: vektor koreksi ke titik zona terdekat (lihat [03-dss.md](03-dss.md)).

Arah gerak di chart:

| Proses | Arah di chart |
|---|---|
| Pemanasan | Ke kanan, W tetap |
| Pendinginan tanpa kondensasi | Ke kiri, W tetap |
| Fogging / misting | Ke kiri atas, sepanjang garis wet-bulb (entalpi hampir tetap) |
| Ventilasi | Lurus menuju titik udara luar (garis pencampuran) |
| Dehumidifikasi | Ke bawah, W turun |

## Diagram Mollier

Tombol "Mollier (h–x)" menampilkan kondisi yang sama dalam konvensi Mollier (dipakai di Eropa): sumbu X = W, sumbu Y = h − 2,501·W, sehingga garis suhu hampir mendatar. Hanya tampilan; DSS dan angka tidak berubah.
