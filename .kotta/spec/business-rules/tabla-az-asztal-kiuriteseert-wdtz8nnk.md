---
id: BR-01m37bp3n23m3k1s69wdtz8nnk
form: business-rule
title: Tábla az asztal kiürítéséért
---
# Tábla az asztal kiürítéséért

## Rule

Ha egy ütés után az asztal üresen marad, a rendszer táblát rögzít az ütő félnek. Minden tábla egy pontot ér.

## Rationale

A tábla jutalmazza az asztal teljes kiürítését, és egyben hátrányba hozza az ellenfelet, aki üres asztalra kényszerül lépni. A leosztás végi maradékelvitel ezért nem számít táblának: ott nincs ellenfél, akit hátrányba hozna.

## Scope

Csak ütésből keletkezhet. Lerakásból és a leosztás végi maradék begyűjtéséből soha.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Ütés eredménye és tábla
Source: change/specs/hungarian-casino-gameplay/spec.md · Klasszikus pontozás
Decided-by: agent-proposed-human-approved
Quote: "Tábla és magyar pontozás." (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
