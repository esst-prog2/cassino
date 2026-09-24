---
id: SM-01m37bp1nk95fg15p29dvqfx1w
form: state-machine
title: A játszma életciklusa
entity:
  - E-01m37bny4mfzpk0j726whyc09c
---
# A játszma életciklusa

## Governed lifecycle

Egy teljes játszma élete az indítástól a lezárásig, a leosztások fölött.

## States

- `Indítva`: a pakli megkeverve, a profil rögzítve, az első leosztás fut.
- `Leosztás fut`: a leosztás körmenete zajlik.
- `Leosztás pontozva`: a leosztás pontjai kiszámítva és tételesen megjelenítve.
- `Bemondható`: valamelyik fél elérte a győzelmi feltételt; segített módban a rendszer jelzi.
- `Lezárva`: a bemondás megtörtént, a rendszer győztest hirdetett.
- `Félbehagyva`: a játékos elhagyta az alkalmazást, az állapot mentve; folytatható.

## Transitions

- `Indítva` → `Leosztás fut`: a kezdő játékos következik.
- `Leosztás fut` → `Leosztás pontozva`: minden kézlap elfogyott és a maradék elvitele megtörtént.
- `Leosztás pontozva` → `Bemondható`: valamelyik fél elérte a 11 pontot.
- `Bemondható` → `Lezárva`: az emberi fél bemondja a győzelmet, vagy a gépi ellenfél automatikusan bemond.
- `Leosztás fut` → `Félbehagyva` → `Leosztás fut`: mentés és folytatás ugyanazon az eszközön.
- `Leosztás pontozva` → ?: ha egyik fél sem érte el a 11 pontot, a folytatás — új leosztás vagy a játszma vége — egyik forrásban sincs leírva. Nyitott kérdés.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Source: change/specs/hungarian-casino-gameplay/spec.md · Klasszikus pontozás
Source: change/specs/offline-mobile-pwa/spec.md · Helyi állapotmegőrzés
Decided-by: agent-decided
Quote: "A rendszer SHALL 11 összpont elérésekor lehetővé tenni a „Kint vagyok" bemondást." (change/specs/hungarian-casino-gameplay/spec.md, Győzelmi bemondás)
Inferred: A `Bemondható` állapot azért kellett, mert a bemondás lehetősége és a győzelem nem esik egybe; a hiányzó átmenetet nyitott kérdésként hagytam bent, mert a játszma hosszát egyik forrás sem határozza meg. Azt sem mondja ki forrás, hogy a bemondás csak leosztás végén vagy játék közben is lehetséges — a követelmény szövege játék közbeni bemondást sugall, a pontozási követelmény osztásvégit.
