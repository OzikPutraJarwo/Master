# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (confirmed by Ozik, 2026-11-03): greenhouse farmers, mostly on a phone, standing in or next to the greenhouse. Their job is to see whether the air right now is good for the crop and, if not, which installed equipment to run (heating, fogging, ventilation, dehumidification).

Secondary: the researcher (Ozik) and his readers. They use a laptop to check the chart, the hourly time series and the CSV export for the master's thesis, Paper Q1 and the KSBEC talk. A later commercial audience (greenhouse consultants, modelled on PsychroSim) uses the Tools page.

## Product Purpose

The Air module (formerly PsychroMol) turns greenhouse climate readings into a decision on the psychrometric chart. Every hour it compares the inside air with a crop target zone, flags condensation and dry-stress risk, and recommends the one action whose physical process path (heating, fogging along the wet-bulb line, ventilation along the mixing line, dehumidification) brings the air back into the zone, with the energy it takes. Success means a farmer can read the current state and the recommended action in seconds, and trust it.

## Positioning

The recommendation is computed in physical space as process vectors on the psychrometric chart, not as separate temperature and humidity alarms. The app shows why an action works by drawing its path into the target zone.

## Operating Context

- Data comes from a Raspberry Pi sensor API polled from the browser, from a CSV or JSON file, or from two built-in demo datasets (Korean Squash 애호박, Tomato). The browser keeps a log; nothing runs server-side.
- Used on phones in a greenhouse (bright daylight, gloves, intermittent attention) and on laptops for analysis and reports.
- UI languages: English (default) and Korean. Settings are chosen by the user, never hard-coded.

## Capabilities and Constraints

- Pages: Chart (psychrometric chart, Mollier h–x as a switchable alternative view, decision support, current state), Time series (hourly graphs, action strip, raw table, CSV export), Tools (general psychrometric calculator, processes, mixing, PDF report), Settings (data source, decision texts, greenhouse, zone and method).
- Static HTML, CSS and ES modules; D3 v7 is the only runtime dependency; no build step, no framework.
- Light theme only (Ozik, 2026-10-13).
- Action colours are fixed and colour-blind validated: heating orange, fogging blue, ventilation green, dehumidification violet with hatch and letter "D".
- The method and numbers belong to the thesis and Paper Q1: UI work must never change what the DSS computes.
- Use the word "psychrometric", not "Mollier", for the product and its primary view.

## Brand Commitments

- Name (since 2026-12-10): platform "Greenhouse Environment Tools" (온실 환경 분석 도구) with two modules, Air (the psychrometric chart + DSS, formerly PsychroMol) and Light (spectrum-based light unit converter). Logo: `icon/platform.svg`.
- Voice: plain, factual, action-first. Controls name their action.

## Evidence on Hand

- Demo datasets in `data/demo/` are simulated, not sensor data. The app shows no synthetic/real label (Ozik's decision); the repo records their provenance.
- No sensor data is in the repo yet; paper numbers wait for a raw Raspberry Pi export. Do not invent measurements, customers, prices or claims.

## Product Principles

1. The decision comes first: current state and the recommended action are readable before anything else, on a phone.
2. Show the physics: every recommendation is visible as a path on the chart.
3. The farmer chooses the setup: greenhouse size, installed actuators, data source and texts are settings, not assumptions.
4. Analysis stays one tap away for the researcher, never in the farmer's way.

## Accessibility & Inclusion

Readable in bright daylight on small screens (high contrast, large touch targets of at least 44 px). Status and actions never rely on colour alone (icon, text or letter alongside). Korean text must not break mid-word.
