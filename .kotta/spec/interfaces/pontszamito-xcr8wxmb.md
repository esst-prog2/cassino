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
- Holtverseny esetén az adott többségi kategóriában egyik fél sem kap pontot.
- Megadja, mely pontok biztosak már, és melyek dőlnek el az osztás végén.

## Invariants

- A profil csak a kártya- és pikktöbbség súlyát változtatja; a többi kategória értéke fix.
- A kártyatöbbség 27 lapnál, a pikktöbbség 7 pikk lapnál válik visszavonhatatlanul biztossá.
- Osztás közben hívva nem módosít játékállapotot.

## Failures

- Nem teljes gyűjtött lapkészlet osztás végi számításnál: a számítás nem ad végleges eredményt.
- Ismeretlen profil: a számítás elutasítja a hívást.
- Nyitott: a klasszikus profil alappontjainak összege pontosan 11, a `2+2` profilé 12 — hogy ez érinti-e a 11 pontos győzelmi küszöböt, egyik forrás sem mondja meg.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Klasszikus pontozás
Source: change/specs/casino-rule-variants/spec.md · Alternatív magyar pontozás
Source: change/design.md · 5. Azonnali és osztásvégi pontok külön számítása
Decided-by: agent-proposed-human-approved
Quote: "Így az alappontok összege 11, plusz a táblák." (ÁGENS, 2026-09-23T13:14), jóváhagyva: "redben" (EMBER, 2026-09-23T13:17)
Inferred: A hibaágakat nekem kellett megfogalmaznom. A `2+2` profil és a 11 pontos küszöb viszonya egyik forrásban sincs kimondva, ezért nyitott kérdésként rögzítettem.
