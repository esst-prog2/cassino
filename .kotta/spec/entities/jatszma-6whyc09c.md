---
id: E-01m37bny4mfzpk0j726whyc09c
form: entity
title: Játszma
used_by:
  - UC-01m37bnskyjqvkk707j0m543zw
  - BR-01m37bp5e8ws0mrd2qmhxr4twj
  - BR-01m39v8cdn7jp5207ygxr28v1b
---
# Játszma

## Meaning

Egy teljes magyar Kaszinó parti egy emberi játékos és egy gépi ellenfél között, az indítástól a győzelmi bemondásig. A játszma több egymást követő leosztásból áll, és tartalmazza az érvényes pontozási profilt, valamint a leosztásonként összeadódó játszmapontokat.

## Identity

A helyben mentett aktív játszma azonosítja; egyszerre legfeljebb egy aktív játszma létezik egy készüléken.

## Attributes

- Érvényes pontozási profil (a játszma indulásakor rögzítve).
- A két fél felhalmozott játszmapontja, a lejátszott leosztások pontjainak összege.
- Játékszakasz: fut vagy lezárult.
- Az aktuális leosztás és a lejátszott leosztások sorszáma.
- A következő leosztás kezdő játékosa: az előző leosztás utolsó ütője.
- A győztes, ha a játszma lezárult.

## Invariants

- A játszma profilja indítás után nem változik.
- A játszma akkor és csak akkor zárul le győzelemmel, ha a bemondás feltétele teljesült: valamelyik fél elérte a 11 biztos pontot.
- A játszmapontok a leosztások pontjainak összege; leosztás pontozása után soha nem csökkennek.
- Ha egy leosztás pontozása után egyik fél sem érte el a küszöböt, új leosztás indul; a játszma nincs előre rögzített leosztásszámhoz kötve.
- Az első leosztás kezdőjét sorsolás, minden továbbiét az előző leosztás utolsó ütője adja; osztóváltás nincs.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Source: change/specs/casino-rule-variants/spec.md · Profilváltás folyamatban lévő játszma közben
Source: change/design.md · 2. Tiszta tartományi mag parancs–esemény–reducer folyamattal
Source: operátori döntés (2026-09-24) · 1. döntés
Source: operátori döntés (2026-09-24) · 2. döntés
Source: operátori döntés (2026-09-24) · 5. döntés
Decided-by: human
Quote: 1. döntés — „A játszma több leosztásból áll: a pontok leosztásonként összeadódnak, és a játszma akkor ér véget, amikor valaki eléri a 11 pontot.”
Quote: 2. döntés — „A 11 pontos küszöb BIZTOS pontot jelent (ami a leosztás közben már nem vehető el); a többségi pontok a leosztás végén dőlnek el. A követelmény törzsét és a forgatókönyvét össze kell hangolni erre.”
Quote: 5. döntés — „A következő leosztást az előző leosztás UTOLSÓ ÜTÉSÉT végrehajtó fél kezdi (ugyanaz az elv, mint az újraosztásnál és a maradéknál). Az első leosztás kezdőjét sorsolás dönti el. Osztóváltás nincs.”
