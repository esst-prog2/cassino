---
id: E-01m37bp02p6kjpe61t6r8qz5h1
form: entity
title: Pontbontás
used_by:
  - UC-01m37bntd2dgrwn99hdjfesqv2
  - BR-01m37bp5mghv1yx6cqvqgzfzxn
interfaces:
  - IF-01m37bp8ytxw3xv45qxcr8wxmb
---
# Pontbontás

## Meaning

A pontok tételes lebontása kategóriánként, elkülönítve a már biztosan megszerzett, a várható és az osztás végén eldőlő pontokat.

## Identity

Egy leosztás és egy fél párosa azonosítja.

## Attributes

- Kártyatöbbségi pont, pikktöbbségi pont, káró 10, pikk 2, ászok, táblák.
- Biztos pontok, várható pontok, osztásvégi pontok.

## Invariants

- A tételek összege megegyezik a profil szerint kiszámított eredménnyel.
- Az ászok, a káró 10, a pikk 2 és a táblák a megszerzéskor biztos pontok.
- A kártyatöbbség 27 lapnál, a pikktöbbség 7 pikk lapnál válik visszavonhatatlanul biztossá; egyébként az osztás végén dől el.
- Ugyanez a számítás szolgálja a győzelmi bemondást és annak tanító magyarázatát.

## Derivation

Level: stated
Source: change/design.md · 5. Azonnali és osztásvégi pontok külön számítása
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Decided-by: agent-decided
Quote: "A kártyatöbbség 27 lapnál, a pikktöbbség 7 pikk lapnál válik visszavonhatatlanul biztossá" (change/design.md, 5. Azonnali és osztásvégi pontok külön számítása)
