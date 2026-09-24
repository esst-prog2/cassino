---
id: E-01m37bnyh88p7zhfzhbnxxfp1v
form: entity
title: Kártya
used_by:
  - BR-01m37bp2fg812014p2bwknqnea
  - US-01m37bnx3fy4the4155zyz6b7e
---
# Kártya

## Meaning

Egy lap az 52 lapos francia kártyapakliból: színe, értéke és a szabályvizsgálatban használt számértéke van.

## Identity

Stabil, egyedi azonosító, amely a leosztás teljes ideje alatt változatlan, és amelyen a 52 lapos invariáns ellenőrizhető.

## Attributes

- Szín: pikk, kőr, káró, treff.
- Lapérték: ász, 2–10, bubi, dáma, király.
- Számérték az ütésvizsgálathoz: ász = 1, számozott lapok névértékük, bubi = 11, dáma = 12, király = 13.
- Pontértéke a pontozásban, ha van: káró 10, pikk 2, bármely ász.
- Helyben csomagolt, kész CC0/közkincs SVG-grafika és magyar szöveges megnevezés.

## Invariants

- Egy kártya egyszerre pontosan egy helyen van.
- A számérték minden ütésvizsgálatban ugyanaz, és nem függ a pontozási profiltól.
- A kártya szövegesen azonosítható; az azonosítás nem támaszkodhat kizárólag a színre.
- A grafika forrása a kész, 54 lapos CC0/közkincs SVG-pakli a `https://github.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards` tárolóból, a licencfájljával együtt a build mellett; futásidőben nincs hotlinkelés.
- A grafika nem generált: generált pakli legfeljebb tartalék, ha a kész pakli beszerzése nem lehetséges.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Kártyaértékek
Source: change/specs/offline-mobile-pwa/spec.md · Akadálymentes kártyaazonosítás
Source: change/design.md · 2. Tiszta tartományi mag parancs–esemény–reducer folyamattal
Source: operátori döntés (2026-09-24) · 13. döntés
Decided-by: human
Quote: 13. döntés — „kész CC0 pakli, nem generált és nem feltételes.”
