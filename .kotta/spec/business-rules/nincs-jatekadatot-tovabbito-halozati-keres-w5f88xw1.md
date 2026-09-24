---
id: BR-01m37bp7zzvwfdrkq7w5f88xw1
form: business-rule
title: Nincs játékadatot továbbító hálózati kérés
---
# Nincs játékadatot továbbító hálózati kérés

## Rule

Az első kiadás felhasználói fiók, backend, analitika és játékállapotot továbbító hálózati kérés nélkül működik. A harmadik féltől származó kártyagrafikákat az alkalmazás helyileg szolgálja ki.

## Rationale

A helyi működés egyszerre három célt szolgál: az offline használatot, az adatvédelmet és az alacsony belépési küszöböt. Külső asset hotlinkelése mindhármat elrontaná.

## Scope

A már betöltött alkalmazásban végzett játék és tanulás. Nem tiltja az alkalmazás első letöltését és a statikus tárhelyről érkező frissítést.

## Derivation

Level: stated
Source: change/specs/offline-mobile-pwa/spec.md · Hálózati adatminimalizálás
Decided-by: agent-proposed-human-approved
Quote: "nincs online multiplayer és nem kell backend" (ÁGENS, 2026-09-23T13:14), jóváhagyva: "igen" (EMBER, 2026-09-23T13:14)
