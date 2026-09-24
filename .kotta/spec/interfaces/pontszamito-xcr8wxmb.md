---
id: IF-01m37bp8ytxw3xv45qxcr8wxmb
form: interface
title: Pontszámító
---
# Pontszámító

## Purpose

A gyűjtött lapokból és a rögzített táblákból tételes pontbontást állít elő az érvényes profil szerint, elkülönítve a biztos, a várható és az osztásvégi pontokat. Ugyanez a számítás szolgálja a leosztás pontozását és a győzelmi bemondás ellenőrzését.

## Preconditions

- Mindkét fél gyűjtött lapjai és rögzített táblái ismertek.
- Az érvényes pontozási profil megadva: `3+1` vagy `2+2`.

## Postconditions

- Kategóriánkénti bontást ad: kártyatöbbség, pikktöbbség, káró 10, pikk 2, ászok, táblák.
- A tételek összege megegyezik a profil szerinti eredménnyel.
- Kártyatöbbségi holtverseny — 26–26 lap — esetén a kártyatöbbségi pont nem kerül kiosztásra; pikktöbbségi holtverseny nem áll elő, ezért arra nincs ág.
- Megadja, mely pontok biztosak már — a leosztás hátralévő részében már nem vehetők el —, és melyek dőlnek el az osztás végén.
- A leosztás lezárt pontjait a játszmapontokhoz adja, és jelzi, ha a halmozott biztos pont elérte a 11-es küszöböt.

## Invariants

- A profil csak a kártya- és pikktöbbség súlyát változtatja; a többi kategória értéke fix, és a 11 pontos küszöb is mindkét profilban ugyanaz.
- A kártyatöbbség 27 lapnál, a pikktöbbség 7 pikk lapnál válik visszavonhatatlanul biztossá.
- Osztás közben hívva nem módosít játékállapotot.

## Failures

- Nem teljes gyűjtött lapkészlet osztás végi számításnál: a számítás nem ad végleges eredményt.
- Ismeretlen profil: a számítás elutasítja a hívást.
- A klasszikus profil alappontjainak összege 11, a `2+2` profilé 12; a küszöb ettől függetlenül mindkettőben 11, ezért az alappontösszeg nem validációs feltétel.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Klasszikus pontozás
Source: change/specs/casino-rule-variants/spec.md · Alternatív magyar pontozás
Source: change/design.md · 5. Azonnali és osztásvégi pontok külön számítása
Source: operátori döntés (2026-09-24) · 1. döntés
Source: operátori döntés (2026-09-24) · 2. döntés
Source: operátori döntés (2026-09-24) · 4. döntés
Source: operátori döntés (2026-09-24) · 7. döntés
Decided-by: human
Quote: 1. döntés — „A játszma több leosztásból áll: a pontok leosztásonként összeadódnak, és a játszma akkor ér véget, amikor valaki eléri a 11 pontot.”
Quote: 2. döntés — „A 11 pontos küszöb BIZTOS pontot jelent (ami a leosztás közben már nem vehető el); a többségi pontok a leosztás végén dőlnek el. A követelmény törzsét és a forgatókönyvét össze kell hangolni erre.”
Quote: 4. döntés — „A többségi holtverseny szabálya CSAK a kártyatöbbségre vonatkozik (26–26). A pikktöbbségi holtverseny lehetetlen (13 pikk, páratlan), ezért az arra vonatkozó rendelkezést törölni kell a követelményből és a forgatókönyvből is; a modellben is.”
Quote: 7. döntés — „A 2+2 profilban is 11 pont a küszöb.”
