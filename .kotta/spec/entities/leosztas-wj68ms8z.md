---
id: E-01m37bnyb0643gykxtwj68ms8z
form: entity
title: Leosztás
used_by:
  - UC-01m37bntd2dgrwn99hdjfesqv2
  - BR-01m37bp4tvyv3gg61mfpn8pdjx
---
# Leosztás

## Meaning

Egy teljes osztás: a megkevert 52 lapos pakli kiosztása és lejátszása az utolsó lap kijátszásáig, majd a pontok kiszámítása.

## Identity

A játszmán belüli sorszáma azonosítja.

## Attributes

- A talon, a két kéz, az asztal, a két fél gyűjtött lapjai és rögzített táblái.
- Osztó és kezdő játékos.
- A soron lévő fél és az utolsó ütést végrehajtó fél.
- Játékszakasz: osztás, normál kör, tábla utáni kör, várakozás, nyílt utolsó kör, pontozás.

## Invariants

- Az 52 kártya minden pillanatban pontosan egy helyen található: a talonban, valamelyik kézben, az asztalon vagy valamelyik fél gyűjtött lapjai között.
- A leosztás akkor zárul, ha a talon és mindkét kéz üres, és az asztali maradék az utolsó ütőhöz került.
- Azt, hogy a leosztás után automatikusan új leosztás indul-e, és ki oszt, egyik forrás sem mondja meg.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Kéz újratöltése és várakozás
Source: change/specs/hungarian-casino-gameplay/spec.md · Utolsó kör és maradék lapok
Source: change/design.md · 4. A magyar körsorrend explicit állapotgép
Decided-by: agent-decided
Quote: "A rendszer SHALL csak akkor osztani újabb legfeljebb három-három lapot a talonból, amikor mindkét játékos keze elfogyott." (change/specs/hungarian-casino-gameplay/spec.md, Kéz újratöltése és várakozás)
Inferred: Az osztó szerepe a design.md `GameState` felsorolásából származik; a spec-delta osztót nem nevez, és a kezdő játékos kijelölésének szabályát sem adja meg.
