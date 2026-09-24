---
id: UC-01m37bnt6vyw74y7ww65gh5db3
form: use-case
title: Győzelem bemondása
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bns0ggz6dsjrm7nc4ggp5
interfaces:
  - IF-01m37bp8ytxw3xv45qxcr8wxmb
---
# Győzelem bemondása

## Intent

A 11 pontot elérő játékos bemondja a győzelmet, és ezzel lezárja a játszmát.

## Preconditions

- Fut egy aktív játszma.
- A rendszer a pontbontásból ki tudja számolni a bemondó fél aktuális pontjait.

## Main success scenario

1. A játékos a „Kint vagyok" műveletet választja.
2. A rendszer ellenőrzi, hogy a 11. pont megvan.
3. A rendszer győztesként lezárja a játszmát.
4. A rendszer megmutatja a pontok eredetét.

## Alternatives

- 2a. A 11 pont még nincs meg: a rendszer nem zárja le a játszmát, és elmagyarázza, mely pontok nem tekinthetők még megszerzettnek.
- 1a. Segített módban a rendszer jelzi, amikor a bemondás szabályosan megtehető.
- 1b. A gépi ellenfél éri el a feltételt: automatikusan bemond és lezár.
- 2b. A követelmény „11 összpontot" ír, a hozzá tartozó forgatókönyv „11 biztos pontot": a kettő nem ugyanaz. Nyitott kérdés.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Source: change/design.md · 5. Azonnali és osztásvégi pontok külön számítása
Decided-by: agent-proposed-human-approved
Quote: "Győzelem 11 pontnál, „Ausz/Kint vagyok" szabállyal." (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
Inferred: A 2b alternatívát a forrásokban talált ellentmondás miatt vettem fel; egyik forrás sem dönti el, hogy az összpont vagy a biztos pont a feltétel. Azt sem mondja ki egyik forrás sem, mi történik, ha egy fél eléri a 11 pontot, de nem mond be.
