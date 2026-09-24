---
id: BR-01m37bp67jk7gm8xs4rdvg8xcx
form: business-rule
title: Minden lap pontosan egy helyen van
---
# Minden lap pontosan egy helyen van

## Rule

Mind az 52 kártya minden játékállapotban pontosan egy helyen található: a talonban, valamelyik kézben, az asztalon vagy valamelyik fél gyűjtött lapjai között.

## Rationale

Minden más szabály helyessége ezen múlik: ha egy lap elveszik vagy duplikálódik, a pontozás és a többségszámítás értelmét veszti. Minden kártyának ezért stabil, egyedi azonosítója van, amin az invariáns ellenőrizhető.

## Scope

Minden állapot, a játszma indításától a leosztás pontozásáig. Ez a szabálymotor legfontosabb tesztinvariánsa.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Magyar Kaszinó játszma indítása
Source: change/design.md · 2. Tiszta tartományi mag parancs–esemény–reducer folyamattal
Decided-by: agent-decided
Quote: "mind az 52 kártya pontosan egy helyen található a talonban, valamelyik kézben vagy az asztalon" (change/specs/hungarian-casino-gameplay/spec.md, Minden lap egyedi helyen van)
