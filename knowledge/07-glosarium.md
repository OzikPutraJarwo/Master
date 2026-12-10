# 7. Glosarium (Indonesia, Inggris, Korea)

Istilah Korea mengikuti teks di aplikasi (`js/i18n.js`).

| Indonesia | English | 한국어 | Simbol / catatan |
|---|---|---|---|
| Chart psikrometrik | Psychrometric chart | 습공기선도 | Tampilan utama |
| Diagram Mollier | Mollier diagram | 몰리에 선도 | Tampilan alternatif (h–x) |
| Suhu bola kering | Dry-bulb temperature | 건구온도 | Tdb, °C |
| Rasio kelembapan | Humidity ratio | 절대습도 | W, g/kg udara kering |
| Kelembapan relatif | Relative humidity | 상대습도 | RH, % |
| Titik embun | Dew point | 이슬점 | Tdp, °C |
| Suhu bola basah | Wet-bulb temperature | 습구온도 | Twb, °C |
| Entalpi | Enthalpy | 엔탈피 | h, kJ/kg |
| Defisit tekanan uap | Vapour pressure deficit | 수증기압차 | VPD, kPa |
| Margin kondensasi | Condensation margin | 결로 여유 | Tdb − Tdp, °C |
| Zona target tanaman | Crop target zone | 작물 목표 영역 | `c-zone` |
| Profil optimum | Crop optimum profile | 작물 최적 프로파일 | 24 jam Tdb + VPD |
| Vektor koreksi | Correction vector | 보정 벡터 | d = B − A |
| Pemanasan | Heating | 난방 | H |
| Fogging / pengabutan | Fogging / misting | 포그 분무 | F |
| Ventilasi | Ventilation | 환기 | V |
| Dehumidifikasi | Dehumidification | 제습 | D |
| Udara luar | Outside air | 외기 | KMA ASOS |
| Garis pencampuran | Mixing line | 혼합선 | Jalur ventilasi |
| Risiko kondensasi | Condensation risk | 결로 위험 | margin < 2 °C |
| Stres kering | Dry stress | 건조 스트레스 | VPD > 1,5 kPa |
| Alarm ambang T/RH biasa | Baseline T/RH threshold alarm | 기존 온습도 기준 경보 | RH > 90% atau < 50% |
| Sistem pendukung keputusan | Decision support system | 의사결정 지원 | DSS |
| Aehobak | Korean summer squash | 애호박 | *Cucurbita moschata* |
| Stasiun cuaca KMA | KMA ASOS station | 기상청 ASOS 관측소 | Default Muan (무안) |

## Platform dan modul Light

| Indonesia | English | 한국어 | Simbol / catatan |
|---|---|---|---|
| Platform | Greenhouse Environment Tools | 온실 환경 분석 도구 | Nama platform |
| Modul udara | Air | 공기 | Chart psikrometrik + DSS (dulu PsychroMol) |
| Modul cahaya | Light | 빛 | Konverter |
| Iluminansi | Illuminance | 조도 | lux; ditimbang kurva mata V(λ) |
| Kerapatan fluks foton fotosintesis | Photosynthetic photon flux density | 광합성유효광양자속밀도 | PPFD, µmol·m⁻²·s⁻¹, 400–700 nm |
| Iradiansi | Irradiance | 방사조도 | W·m⁻², di aplikasi 350–800 nm |
| Spektrum / distribusi spektral | Spectrum | 분광 분포 | mW·m⁻²·nm⁻¹ per 1 nm |
| Faktor konversi | Conversion factor | 변환 계수 | mis. PPFD per 1000 lux |
| Sumber cahaya | Light source | 광원 | Matahari ASTM G173 + LED A–G |

