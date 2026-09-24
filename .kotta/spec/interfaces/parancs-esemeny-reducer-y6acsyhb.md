---
id: IF-01m37bp8rr2qwpzms0y6acsyhb
form: interface
title: Parancs–esemény reducer
---
# Parancs–esemény reducer

## Purpose

A felület szándékot leíró parancsot küld, a motor ellenőrzi, domain eseményeket állít elő, majd egy tiszta reducer hozza létre a következő állapotot. Ez a határ garantálja, hogy szabálytalan parancs nem tud állapotot módosítani.

## Preconditions

- Érvényes, verziózott játékállapot.
- Egy parancs: ütés a kiválasztott kézlapokkal és asztali lapokkal, lerakás egy kézlappal, vagy győzelmi bemondás.

## Postconditions

- Elfogadott parancs esetén: domain esemény keletkezik, és a reducer új állapotot állít elő.
- Elutasított parancs esetén: az állapot bitre változatlan marad, és a hívó okkódot kap.
- Az okkód magyar magyarázattá fordítható a tartalmi rétegben.

## Invariants

- A parancsellenőrzés a lépésgenerálástól függetlenül újra validál, hogy betöltött vagy hibás kliensállapot se tudjon szabálytalan eseményt létrehozni.
- A reducer tiszta: nem importál böngésző- vagy React-API-t.
- Az 52 lapos invariáns minden előállított állapotban ellenőrizhető.

## Failures

- Szabálytalan ütés: összeg nem egyezik, vagy a kézlapok összege nagyobb 13-nál.
- Kötelező ütés kihagyása: lerakás, miközben van szabályos ütés.
- Korai győzelmi bemondás.
- Minden hibaág okkódot ad vissza, és nem módosít állapotot.

## Derivation

Level: stated
Source: change/design.md · 2. Tiszta tartományi mag parancs–esemény–reducer folyamattal
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: change/specs/guided-learning/spec.md · Hibák tanító visszajelzése
Decided-by: agent-decided
Quote: "A felület szándékot leíró parancsot küld, a motor ellenőrzi azt, domain eseményeket állít elő" (change/design.md, 2. Tiszta tartományi mag parancs–esemény–reducer folyamattal)
