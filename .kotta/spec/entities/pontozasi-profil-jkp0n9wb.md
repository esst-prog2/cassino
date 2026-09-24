---
id: E-01m37bnzwe3nppy8d5jkp0n9wb
form: entity
title: Pontozási profil
used_by:
  - UC-01m37bnv7xdhxfhz2peta3xzap
  - BR-01m37bp57y93kpdrewrajmq09p
interfaces:
  - IF-01m37bp8ytxw3xv45qxcr8wxmb
---
# Pontozási profil

## Meaning

Az a beállítás, amely megadja, hány pontot ér a kártyatöbbség és a pikktöbbség. Két magyar profil létezik: a klasszikus 3+1 és az alternatív 2+2.

## Identity

A profil neve: `3+1` vagy `2+2`.

## Attributes

- Kártyatöbbség pontértéke: 3 vagy 2.
- Pikktöbbség pontértéke: 1 vagy 2.
- Játszható-e, vagy csak ismertető.

## Invariants

- A profil csak a kártya- és pikktöbbség súlyát cseréli; minden más magyar játékszabály és pontkategória változatlan.
- A győzelmi küszöb mindkét profilban 11 pont, noha a `3+1` alappontösszege 11, a `2+2`-é 12.
- Aktív játszma profilja nem módosítható.
- Mentett beállítás híján a magyar 3+1 az alapértelmezés; ez tudatos eltérés a magyar Wikipédia 3+2 leírásától.

## Derivation

Level: stated
Source: change/specs/casino-rule-variants/spec.md · Klasszikus magyar profil az alapértelmezés
Source: change/specs/casino-rule-variants/spec.md · Alternatív magyar pontozás
Source: operátori döntés (2026-09-24) · 7. döntés
Source: operátori döntés (2026-09-24) · 14. döntés
Decided-by: human
Quote: 7. döntés — „A 2+2 profilban is 11 pont a küszöb.”
Quote: 14. döntés — „A klasszikus profil marad 3+1 (11 alappont), tudatosan eltérve a magyar Wikipédia 3+2 leírásától; a 2+2 a választható profil.”
