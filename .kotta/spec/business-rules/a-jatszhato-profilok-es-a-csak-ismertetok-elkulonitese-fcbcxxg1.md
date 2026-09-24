---
id: BR-01m37bp7ker584z58jfcbcxxg1
form: business-rule
title: A játszható profilok és a csak ismertetők elkülönítése
---
# A játszható profilok és a csak ismertetők elkülönítése

## Rule

A rendszer világosan megkülönbözteti a játszható magyar profilokat a csak tájékoztató jelleggel bemutatott nemzetközi változatoktól. Egy nem játszható változat ismertetőjéből nem indul magyar szabályokkal félrecímkézett játszma.

## Rationale

Ha egy Royal Casino ismertetőből magyar szabályú játszma indulna, a felhasználó rossz szabályt tanulna meg rossz néven — pont azt a keveredést erősítené, amit a termék meg akar szüntetni.

## Scope

Minden változatismertető és minden onnan induló játékindítási művelet.

## Derivation

Level: stated
Source: change/specs/casino-rule-variants/spec.md · Játszhatóság egyértelmű jelölése
Decided-by: agent-decided
Quote: "a rendszer „csak ismertető" állapotot mutat, és nem indít magyar szabályokkal félrecímkézett játszmát" (change/specs/casino-rule-variants/spec.md, Ismertetőből indított játék)
