---
id: BR-01m37bp3ertbh42m0rggfs5hqv
form: business-rule
title: Ütés hiányában pontosan egy lap lerakása
---
# Ütés hiányában pontosan egy lap lerakása

## Rule

Ha nincs szabályos ütés, a soron lévő játékos pontosan egy kézlapot helyez nyíltan az asztalra.

## Rationale

A kör nem maradhat üresen: a játéknak akkor is előre kell haladnia, ha nincs egyezés. A lerakott lap nyílt, így a következő körben mindkét fél számára elérhető információ.

## Scope

Minden kör, ahol a szabálymotor egyetlen ütést sem állít elő. Egyszerre több lap lerakása nem megengedett.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Kötelező ütés és laplerakás
Decided-by: agent-decided
Quote: "a rendszer engedélyezi egy kézlap nyílt lerakását az asztalra" (change/specs/hungarian-casino-gameplay/spec.md, Nincs elérhető ütés)
