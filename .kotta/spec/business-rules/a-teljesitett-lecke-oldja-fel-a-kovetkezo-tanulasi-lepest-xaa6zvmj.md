---
id: BR-01m37bp8c6narn29m5xaa6zvmj
form: business-rule
title: A teljesített lecke oldja fel a következő tanulási lépést
---
# A teljesített lecke oldja fel a következő tanulási lépést

## Rule

Ha a játékos egy lecke minden kötelező lépését helyesen végrehajtja, a rendszer teljesítettként jelöli a leckét, és elérhetővé teszi a következő tanulási lépést.

## Rationale

A fokozatosság a tanulási út lényege: az új fogalom csak akkor kerül elő, ha az előző rögzült. A teljesítés ezért kapu, nem csak visszajelzés.

## Scope

Minden vezetett lecke. A leckék száma, sorrendje és a feloldás feltételrendszere egyik forrásban sincs rögzítve.

## Derivation

Level: partly-inferred
Source: change/specs/guided-learning/spec.md · Vezetett kezdőlecke
Decided-by: agent-decided
Quote: "a rendszer teljesítettként jelöli a leckét és elérhetővé teszi a következő tanulási lépést" (change/specs/guided-learning/spec.md, Lecke sikeres befejezése)
Inferred: A „következő tanulási lépés" fogalma feltételez egy sorrendet, amelyet egyik forrás sem ír le.
