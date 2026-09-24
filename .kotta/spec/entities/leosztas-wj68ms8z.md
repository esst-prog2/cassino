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
- A kezdő játékos: az első leosztásban sorsolt, utána az előző leosztás utolsó ütője. Osztó szerep nincs.
- A soron lévő fél és az utolsó ütést végrehajtó fél.
- Játékszakasz: osztás, normál kör, tábla utáni kör, várakozás, nyílt utolsó kör, pontozás.

## Invariants

- Az 52 kártya minden pillanatban pontosan egy helyen található: a talonban, valamelyik kézben, az asztalon vagy valamelyik fél gyűjtött lapjai között.
- A leosztás akkor zárul, ha a talon és mindkét kéz üres, és az asztali maradék az utolsó ütőhöz került.
- A leosztás pontjai a játszmapontokhoz adódnak; ha a játszma nem ért véget, a rendszer új leosztást indít.
- Az új leosztást az előző leosztás utolsó ütése végrehajtó fele kezdi.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Kéz újratöltése és várakozás
Source: change/specs/hungarian-casino-gameplay/spec.md · Utolsó kör és maradék lapok
Source: change/design.md · 4. A magyar körsorrend explicit állapotgép
Source: operátori döntés (2026-09-24) · 1. döntés
Source: operátori döntés (2026-09-24) · 5. döntés
Decided-by: human
Quote: 1. döntés — „A játszma több leosztásból áll: a pontok leosztásonként összeadódnak, és a játszma akkor ér véget, amikor valaki eléri a 11 pontot.”
Quote: 5. döntés — „A következő leosztást az előző leosztás UTOLSÓ ÜTÉSÉT végrehajtó fél kezdi (ugyanaz az elv, mint az újraosztásnál és a maradéknál). Az első leosztás kezdőjét sorsolás dönti el. Osztóváltás nincs.”
