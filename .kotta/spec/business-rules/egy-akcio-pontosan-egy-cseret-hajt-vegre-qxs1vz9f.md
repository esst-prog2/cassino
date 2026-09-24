---
id: BR-01m37bp31yndatnpdvqxs1vz9f
form: business-rule
title: Egy akció pontosan egy cserét hajt végre
---
# Egy akció pontosan egy cserét hajt végre

## Rule

Egy akció pontosan egy asztali készletet visz el: nem lehet ugyanabban a lépésben két külön kézlap-részhalmazzal két külön asztali készletet elvinni. Ugyanaz az asztali készlet más kézlap-részhalmazzal külön lépésnek számít.

## Rationale

Az akció határának egyértelműsége nélkül a lépések értékelése, a bot pontozása és a tanító magyarázat is kétértelmű lenne.

## Scope

Minden ütés. Nem korlátozza, hogy egy ütés egyszerre több asztali lapot vigyen el, ha azok együttes összege egyezik a kijátszott kézlapokéval. A lépés azonosságát a kézlap-részhalmaz és az asztali készlet párosa adja: azonos asztali készlet két különböző kézlap-részhalmazzal két külön lépés.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: operátori döntés (2026-09-24) · 6. döntés
Decided-by: human
Quote: 6. döntés — „Egy akció pontosan egy asztali készletet visz el; ugyanaz a készlet más kézlappal külön lépésnek számít.”
