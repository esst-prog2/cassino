---
id: E-01m37bnzpcvra39rwj59wfpxrf
form: entity
title: Gyűjtött lapok
used_by:
  - BR-01m37bp4tvyv3gg61mfpn8pdjx
  - BR-01m37bp4mf3hcn5aehcx1b6hgv
---
# Gyűjtött lapok

## Meaning

Az a lapkészlet, amelyet egy fél a leosztás során ütésekkel és a leosztás végi maradékkal megszerzett. Ebből számítja a rendszer a pontokat.

## Identity

A tulajdonos fél és a leosztás azonosítja.

## Attributes

- A megszerzett lapok.
- A bennük lévő pontkategóriák: kártyaszám, pikkszám, káró 10, pikk 2, ászok.

## Invariants

- A két fél gyűjtött lapjainak száma a leosztás végén együtt 52.
- A gyűjtött lapokból nem kerül vissza lap sem az asztalra, sem a kézbe.
- A gyűjtött pikkek száma összesen 13, ezért a pikkszám a két fél között nem lehet egyenlő.

## Derivation

Level: partly-inferred
Source: change/specs/hungarian-casino-gameplay/spec.md · Ütés eredménye és tábla
Source: change/specs/hungarian-casino-gameplay/spec.md · Klasszikus pontozás
Decided-by: agent-decided
Quote: "a rendszer a gyűjtött lapokból és a rögzített táblákból kiszámítja és tételesen megjeleníti mindkét fél pontját" (change/specs/hungarian-casino-gameplay/spec.md, Leosztás pontozása)
Inferred: A harmadik invariáns a kártyakészlet számosságából következik, nem forrásból: 13 pikk páratlan szám, ezért pikktöbbségi holtverseny nem állhat elő, holott a specifikáció ezt az esetet is szabályozza.
