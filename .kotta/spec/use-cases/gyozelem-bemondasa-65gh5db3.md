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

A 11 biztos pontot elérő játékos bemondja a győzelmet, és ezzel lezárja a több leosztáson át tartó játszmát.

## Preconditions

- Fut egy aktív játszma.
- A rendszer a pontbontásból ki tudja számolni a bemondó fél aktuális pontjait.

## Main success scenario

1. A játékos a „Kint vagyok" műveletet választja.
2. A rendszer ellenőrzi, hogy a 11. biztos pont megvan: a leosztásokon át halmozott, már el nem vehető pont.
3. A rendszer győztesként lezárja a játszmát.
4. A rendszer megmutatja a pontok eredetét.

## Alternatives

- 2a. A 11 biztos pont még nincs meg: a rendszer nem zárja le a játszmát, elmagyarázza, mely pontok nem tekinthetők még megszerzettnek, és semmilyen büntetést nem alkalmaz.
- 1a. Segített módban a rendszer jelzi, amikor a bemondás szabályosan megtehető.
- 1b. A gépi ellenfél éri el a feltételt: automatikusan bemond és lezár.
- 1c. A játékos nem mond be, noha megvan a 11 biztos pontja: a játszma következmény nélkül folytatódik, a bemondás elérhető marad.
- 2c. A feltétel a `2+2` profilban is 11 biztos pont.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Source: change/design.md · 5. Azonnali és osztásvégi pontok külön számítása
Source: operátori döntés (2026-09-24) · 1. döntés
Source: operátori döntés (2026-09-24) · 2. döntés
Source: operátori döntés (2026-09-24) · 3. döntés
Source: operátori döntés (2026-09-24) · 7. döntés
Decided-by: human
Quote: 1. döntés — „A játszma több leosztásból áll: a pontok leosztásonként összeadódnak, és a játszma akkor ér véget, amikor valaki eléri a 11 pontot.”
Quote: 2. döntés — „A 11 pontos küszöb BIZTOS pontot jelent (ami a leosztás közben már nem vehető el); a többségi pontok a leosztás végén dőlnek el. A követelmény törzsét és a forgatókönyvét össze kell hangolni erre.”
Quote: 3. döntés — „A bemondás elmulasztásáért és a hamis bemondásért nincs következmény; a rendszer csak elmagyarázza, miért nem szabályos.”
Quote: 7. döntés — „A 2+2 profilban is 11 pont a küszöb.”
