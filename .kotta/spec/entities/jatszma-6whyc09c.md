---
id: E-01m37bny4mfzpk0j726whyc09c
form: entity
title: Játszma
used_by:
  - UC-01m37bnskyjqvkk707j0m543zw
  - BR-01m37bp5e8ws0mrd2qmhxr4twj
---
# Játszma

## Meaning

Egy teljes magyar Kaszinó parti egy emberi játékos és egy gépi ellenfél között, az indítástól a győzelmi bemondásig. A játszma tartalmazza az érvényes pontozási profilt és a felhalmozott játszmapontokat.

## Identity

A helyben mentett aktív játszma azonosítja; egyszerre legfeljebb egy aktív játszma létezik egy készüléken.

## Attributes

- Érvényes pontozási profil (a játszma indulásakor rögzítve).
- A két fél felhalmozott játszmapontja.
- Játékszakasz: fut vagy lezárult.
- Az aktuális leosztás.
- A győztes, ha a játszma lezárult.

## Invariants

- A játszma profilja indítás után nem változik.
- A játszma akkor és csak akkor zárul le győzelemmel, ha a bemondás feltétele teljesült.
- Hogy egy játszma hány leosztásból áll, és mi történik, ha egyik fél sem ér el 11 pontot, egyik forrás sem mondja meg.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Source: change/specs/casino-rule-variants/spec.md · Profilváltás folyamatban lévő játszma közben
Source: change/design.md · 2. Tiszta tartományi mag parancs–esemény–reducer folyamattal
Decided-by: agent-proposed-human-approved
Quote: "Győzelem 11 pontnál, „Ausz/Kint vagyok" szabállyal." (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
Inferred: A játszma és a leosztás szétválasztása a design.md „osztás- és játszmapontok" megfogalmazásából következik; a spec-delta egyiket sem definiálja külön. A leosztásszám kérdését invariánsként nyitva hagytam.
