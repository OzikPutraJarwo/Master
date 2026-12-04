import { initLang } from "./lang.js";

const THESIS = "Responsive Web-Based Psychrometric Chart and Spectrum-Based Light Unit Converter for Greenhouse Environment Analysis";

initLang({
  en: {
    "page.title": "Greenhouse Environment Tools",
    "site.name": "Greenhouse Environment Tools",
    "hero.title": "Tools for greenhouse environment analysis",
    "hero.lead": `Two free web tools from the master’s thesis <cite>“${THESIS}”</cite>. They run in the browser of a phone or a laptop, with no installation and no account.`,
    "hero.by": "Ozik Putra Jarwo · Horticultural Science, Mokpo National University",
    "pm.kind": "Psychrometric chart",
    "pm.desc": "Plots greenhouse air on the psychrometric chart, checks every hour against the crop target zone and recommends heating, fogging, ventilation or dehumidification, with the path each action takes.",
    "pm.f1": "ASHRAE 2017 equations", "pm.f2": "Hourly decision support", "pm.f3": "CSV, JSON or sensor API",
    "pm.ch": "Thesis chapter 1", "pm.open": "Open PsychroMol",
    "lt.name": "Light Unit Converter",
    "lt.desc": "Converts between illuminance, PPFD and irradiance with the measured spectrum of the light source, for sunlight and seven horticultural LEDs sold in Korea, and shows every step of the calculation.",
    "lt.f1": "CIE V(λ), 683 lm/W", "lt.f2": "350–800 nm at 1 nm", "lt.f3": "8 light sources",
    "lt.ch": "Thesis chapter 2", "lt.open": "Open converter",
    "foot.privacy": "Free to use. All calculations run in your browser; your data are not sent to any server.",
    "foot.more": "More tools by Kode Jarwo:",
  },
  ko: {
    "page.title": "온실 환경 분석 도구",
    "site.name": "온실 환경 분석 도구",
    "hero.title": "온실 환경 분석을 위한 웹 도구",
    "hero.lead": `석사 학위논문 <cite>“${THESIS}”</cite>에서 개발한 무료 웹 도구 두 가지입니다. 설치나 계정 없이 휴대폰과 노트북의 브라우저에서 바로 사용할 수 있습니다.`,
    "hero.by": "Ozik Putra Jarwo · 국립목포대학교 원예과학과",
    "pm.kind": "습공기선도",
    "pm.desc": "온실 공기를 습공기선도 위에 표시하고, 매시간 작물 목표 범위와 비교하여 난방·포그·환기·제습 중 알맞은 조치와 그 경로를 제안합니다.",
    "pm.f1": "ASHRAE 2017 계산식", "pm.f2": "시간별 의사결정 지원", "pm.f3": "CSV·JSON·센서 API 입력",
    "pm.ch": "논문 1장", "pm.open": "PsychroMol 열기",
    "lt.name": "광 단위 변환기",
    "lt.desc": "광원의 실측 분광 분포로 조도, 광합성유효광양자속밀도(PPFD), 방사조도를 서로 변환합니다. 태양광과 국내에서 판매되는 원예용 LED 7종을 지원하며 계산 과정을 모두 보여 줍니다.",
    "lt.f1": "CIE V(λ), 683 lm/W", "lt.f2": "350–800 nm, 1 nm 간격", "lt.f3": "광원 8종",
    "lt.ch": "논문 2장", "lt.open": "변환기 열기",
    "foot.privacy": "무료로 사용할 수 있습니다. 모든 계산은 브라우저에서 이루어지며 데이터는 서버로 전송되지 않습니다.",
    "foot.more": "Kode Jarwo의 다른 도구:",
  },
});
