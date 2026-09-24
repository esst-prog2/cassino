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

A pontok tételes lebontása kategóriánként, elkülönítve a már biztosan megszerzett, a várható és az osztás végén eldőlő pontokat. Biztos az a pont, amelyet a leosztás hátralévő részében már nem lehet elvenni; a győzelmi küszöb ezt méri.

## Identity

Egy leosztás és egy fél párosa azonosítja.

## Attributes

- Kártyatöbbségi pont, pikktöbbségi pont, káró 10, pikk 2, ászok, táblák.
- Biztos pontok, várható pontok, osztásvégi pontok.

## Invariants

- A tételek összege megegyezik a profil szerint kiszámított eredménnyel.
- Az ászok, a káró 10, a pikk 2 és a táblák a megszerzéskor biztos pontok.
- A kártyatöbbség 27 lapnál, a pikktöbbség 7 pikk lapnál válik visszavonhatatlanul biztossá; egyébként az osztás végén dől el.
- A győzelmi bemondás feltétele a biztos pontokra épül, nem az összpontra.
- A leosztás lezárt pontjai a játszmapontokhoz adódnak; a játszma küszöbét a halmozott biztos pont éri el.
- Ugyanez a számítás szolgálja a győzelmi bemondást és annak tanító magyarázatát.

## Derivation

Level: stated
Source: change/design.md · 5. Azonnali és osztásvégi pontok külön számítása
Source: change/specs/hungarian-casino-gameplay/spec.md · Győzelmi bemondás
Source: operátori döntés (2026-09-24) · 1. döntés
Source: operátori döntés (2026-09-24) · 2. döntés
Decided-by: human
Quote: 1. döntés — „A játszma több leosztásból áll: a pontok leosztásonként összeadódnak, és a játszma akkor ér véget, amikor valaki eléri a 11 pontot.”
Quote: 2. döntés — „A 11 pontos küszöb BIZTOS pontot jelent (ami a leosztás közben már nem vehető el); a többségi pontok a leosztás végén dőlnek el. A követelmény törzsét és a forgatókönyvét össze kell hangolni erre.”
