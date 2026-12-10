# 2. Zona target tanaman (`c-zone`)

## Singkatnya

`c-zone` adalah nama kelas CSS untuk **poligon hijau** di chart (`js/chart.js`, baris yang menggambar `zone.points`). Poligon itu adalah **zona target tanaman untuk satu jam**: semua kombinasi suhu (Tdb) dan kelembapan (W) yang dianggap baik untuk aehobak pada jam tersebut. Kalau titik hitam (kondisi sekarang) ada di dalam poligon, tidak perlu tindakan. Kalau di luar, DSS mencari cara membawanya masuk.

Zona dibuat ulang setiap jam karena kebutuhan tanaman berbeda siang dan malam. Itu sebabnya poligon hijau bergeser saat timeline diputar.

## Dari mana angka optimumnya

Aplikasi tidak menghitung optimum sendiri. Ia membaca **profil optimum 24 jam** dari file `data/profiles/aehobak-literature.json` (sejak 2026-10-13). Profil ini disusun dari literatur:

| Periode | Jam | Tdb optimum | VPD optimum | Sumber |
|---|---|---|---|---|
| Siang | 08–17 | 23,5 °C (tengah 22–25 °C) | 1,0 kPa (tengah 0,5–1,5 kPa) | Suhu: Goo dkk. (2022), panduan budidaya Jeju (23–25 °C). VPD: Yu dkk. (2023) |
| Malam | 19–06 | 14 °C (tengah 13–15 °C) | 0,5 kPa (batas bawah 0,3) | Suhu: Goo dkk. (2022), panduan Jeju (12–15 °C). VPD: Shamshiri dkk. (2018) |
| Transisi | 07 dan 18 | 18,75 °C | 0,75 kPa | Titik tengah siang dan malam |

Pembagian jam siang/malam adalah **asumsi** (matahari terbit ±06:40 dan terbenam ±18:50 di Muan bulan Maret). Sitasi lengkap ada di file profil dan di `app/literatur-optimum-aehobak.md` di folder proyek.

Goo dkk. (2022) juga menunjukkan bahwa pada malam 9 °C aehobak tidak tumbuh normal dan tidak berbuah, sedangkan 12 °C dan 15 °C sama baiknya. Itu sebabnya batas bawah malam di zona (12,5 °C) tetap di atas 12 °C.

Profil lama dari repo App sudah dihapus dari repo karena sumbernya tidak diketahui.

## Tiga syarat yang membentuk zona

Zona dihitung oleh `buildZone()` di `js/zone.js`. Untuk jam h dengan optimum Tdb_opt dan VPD_opt, sebuah kondisi udara masuk zona bila **ketiganya** terpenuhi:

1. **Suhu**: Tdb_opt − 1,5 ≤ Tdb ≤ Tdb_opt + 1,5 °C (`tTol`, default 1,5 °C → siang 22–25 °C, malam 12,5–15,5 °C).
2. **VPD**: max(VPD_opt − 0,5; 0,3) ≤ VPD ≤ VPD_opt + 0,5 kPa (`vpdTol` 0,5 kPa, `vpdMin` 0,3 kPa → siang 0,5–1,5 kPa, malam 0,3–1,0 kPa).
3. **Margin kondensasi**: Tdb − Tdp ≥ 2 °C (`condMargin`).

Semua toleransi bisa diubah di halaman Settings.

## Kenapa bentuknya jajaran genjang miring

- Syarat suhu memberi **dua garis tegak** (kiri dan kanan).
- Syarat VPD memberi **dua garis lengkung** yang naik ke kanan, mirip garis RH: pada VPD yang sama, udara yang lebih hangat bisa menampung lebih banyak uap air, jadi batas W naik seiring suhu.
  - VPD tinggi (batas atas VPD) = udara kering = **sisi bawah** poligon.
  - VPD rendah (batas bawah VPD) = udara lembap = **sisi atas** poligon.
- Syarat margin kondensasi juga berupa batas atas W. Kode memakai batas yang paling ketat di antara keduanya (`Math.min` di `wBand()`).

Kode mengambil 41 titik suhu dari kiri ke kanan, menghitung batas bawah dan atas W di setiap suhu, lalu menyambungnya menjadi poligon tertutup.

Dua contoh di bawah adalah **kondisi contoh** (bukan hasil ukur), dipilih supaya cara kerja zona mudah dilihat. Dua titik yang sama dipakai di tes `tests/dss.test.mjs`. Gambar chart dibuat dengan membuka file berisi dua titik itu lewat My file (tanggal di gambar hanya label).

## Contoh 1: siang panas kering (jam 13:00)

Jam 13 termasuk siang: **Tdb_opt = 23,5 °C, VPD_opt = 1,0 kPa** → zona **22–25 °C**, VPD **0,5–1,5 kPa**.

Sudut poligon (W dalam g/kg):

| Titik | Tdb | W | Dibatasi oleh |
|---|---|---|---|
| Kiri bawah | 22 °C | 7,11 | VPD 1,5 kPa |
| Kanan bawah | 25 °C | 10,42 | VPD 1,5 kPa |
| Kanan atas | 25 °C | 16,83 | VPD 0,5 kPa |
| Kiri atas | 22 °C | 13,45 | VPD 0,5 kPa |

Kondisi greenhouse: **Tdb 32,0 °C, W 15,0 g/kg** → RH 50,1%, VPD **2,37 kPa**, Tdp 20,3 °C, margin 11,7 °C.

- Suhu 32,0 > 25 → **terlalu panas** (7 °C di atas batas).
- VPD 2,37 > 1,5 → **terlalu kering**, sekaligus risiko stres kering.
- Margin 11,7 ≥ 2 → aman dari embun.

Alarm RH biasa (RH < 50%) **tidak berbunyi** karena RH 50,1%, padahal VPD sudah jauh di atas 1,5 kPa. Yang berbunyi hanya alarm suhu (di atas pita 22–25 °C).

DSS menyarankan **fogging**, tetapi fogging saja **tidak bisa masuk zona** (lihat [03-dss.md](03-dss.md)).

![Contoh siang panas kering 13:00](img/chart-contoh-1300.png)

## Contoh 2: subuh lembap (jam 05:00)

Jam 5 termasuk malam: **Tdb_opt = 14 °C, VPD_opt = 0,5 kPa** → zona **12,5–15,5 °C**, VPD **0,3–1,0 kPa**.

Sudut poligon: kiri bawah (12,5 °C; 2,77 g/kg), kanan bawah (15,5 °C; 4,71), kanan atas (15,5 °C; 9,10), kiri atas (12,5 °C; 7,14).

Kondisi greenhouse: **Tdb 13,0 °C, W 8,8 g/kg** → RH 94,4%, VPD **0,08 kPa**, Tdp 12,1 °C, margin **0,9 °C**.

- Suhu 13,0 ada di dalam 12,5–15,5 → suhunya sudah benar.
- VPD 0,08 < 0,3 → **terlalu lembap**.
- Margin 0,9 < 2 → **risiko kondensasi**.

Titik hitam ada di atas sisi atas zona. Di sini alarm RH biasa (RH > 90%) memang berbunyi, tetapi alarm itu tidak memberi tahu apa yang harus dilakukan. Zona dan DSS memberi jawabannya: cukup dipanaskan sedikit (lihat [03-dss.md](03-dss.md)).

![Contoh subuh lembap 05:00](img/chart-contoh-0500.png)

## Gambaran pada data demo Korean Squash

Data demo Korean Squash (`data/demo/aehobak-synthetic-2026-03-05.json`) adalah **data simulasi**, bukan hasil ukur. Angka di bawah hanya ilustrasi cara kerja zona dan tidak boleh dipakai untuk hasil paper, KSBEC, atau tesis.

Dari 2208 jam (1 Mar–31 Mei 2026, simulasi): **581 jam di dalam zona**, 1627 jam di luar. Penyebab keluar zona (satu jam bisa punya lebih dari satu penyebab):

| Penyebab | Jam |
|---|---|
| Terlalu panas (Tdb > batas atas) | 1151 |
| Terlalu dingin (Tdb < batas bawah) | 302 |
| Terlalu kering (VPD > batas atas) | 627 |
| Terlalu lembap (VPD < batas bawah) | 390 |
| Margin kondensasi < 2 °C | 242 |

## Catatan penting: margin kondensasi jarang jadi pembatas

Margin 2 °C setara dengan VPD sekitar 0,18 kPa di 12,5 °C, 0,21 kPa di 15,5 °C, 0,31 kPa di 22 °C, dan 0,36 kPa di 25 °C. Batas bawah VPD zona selalu lebih tinggi dari itu (malam 0,3, siang 0,5 kPa), jadi **setiap jam yang melanggar margin kondensasi juga sudah melanggar batas bawah VPD**. Sudah dicek di data demo Korean Squash: menghapus syarat margin tidak mengubah status masuk/keluar zona satu pun dari 2208 jam. Syarat ini tetap dipertahankan karena maknanya jelas bagi petani (jarak ke titik embun), dipakai sebagai kriteria risiko, dan berpengaruh bila user menurunkan `vpdMin`.
