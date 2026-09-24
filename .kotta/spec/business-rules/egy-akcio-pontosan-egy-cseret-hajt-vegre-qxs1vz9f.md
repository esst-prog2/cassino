---
id: BR-01m37bp31yndatnpdvqxs1vz9f
form: business-rule
title: Egy akció pontosan egy cserét hajt végre
---
# Egy akció pontosan egy cserét hajt végre

## Rule

Egy akcióban pontosan egy csere hajtható végre: nem lehet ugyanabban a lépésben két külön kézlap-részhalmazzal két külön asztali készletet elvinni.

## Rationale

Az akció határának egyértelműsége nélkül a lépések értékelése, a bot pontozása és a tanító magyarázat is kétértelmű lenne.

## Scope

Minden ütés. Nem korlátozza, hogy egy ütés egyszerre több asztali lapot vigyen el, ha azok együttes összege egyezik a kijátszott kézlapokéval.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Decided-by: agent-decided
Quote: "a rendszer engedélyezi a 3+5 kézlapokkal a 8-as elvitelét, de egyidejűleg második, külön cserét nem hajt végre" (change/specs/hungarian-casino-gameplay/spec.md, Több kézlapos ütés)
