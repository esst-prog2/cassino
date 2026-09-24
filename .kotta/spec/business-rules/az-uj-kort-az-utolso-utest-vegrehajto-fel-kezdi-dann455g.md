---
id: BR-01m37bp480e77b9zy2dann455g
form: business-rule
title: Az új kört az utolsó ütést végrehajtó fél kezdi
---
# Az új kört az utolsó ütést végrehajtó fél kezdi

## Rule

Az utolsó ütést végrehajtó fél kezd: az újraosztás utáni új körben, és a következő leosztásban is, amelyet az előző leosztás utolsó ütője indít. A játszma első leosztásának kezdőjét sorsolás dönti el. Osztóváltás nincs.

## Rationale

Az utolsó ütés joga így folytatólagos előnyt ad, és egyértelműen eldönti a sorrendet olyankor is, amikor mindkét kéz egyszerre ürült ki. Ugyanez az elv rendezi az asztali maradék sorsát és a következő leosztás kezdését is, így a sorrendnek egyetlen szabálya van. Osztóváltásra nincs szükség, mert az osztást a rendszer végzi, a kezdés jogát pedig az utolsó ütés adja.

## Scope

Minden újraosztás utáni kör és minden leosztás kezdése, kivéve a játszma első leosztását, ahol sorsolás dönt.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Kéz újratöltése és várakozás
Source: operátori döntés (2026-09-24) · 5. döntés
Decided-by: human
Quote: 5. döntés — „A következő leosztást az előző leosztás UTOLSÓ ÜTÉSÉT végrehajtó fél kezdi (ugyanaz az elv, mint az újraosztásnál és a maradéknál). Az első leosztás kezdőjét sorsolás dönti el. Osztóváltás nincs.”
