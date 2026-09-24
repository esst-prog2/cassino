---
id: E-01m37bnzafn8t1r3tfzp1v9c5j
form: entity
title: Ütés
used_by:
  - UC-01m37bnst4qb0eyft7dhnmqhkc
  - BR-01m37bp2nm3bpa8nrq5036wd7g
interfaces:
  - IF-01m37bp8jc9f7jnxe45n5qprnr
---
# Ütés

## Meaning

Egy akció, amelyben a soron lévő fél egy, kettő vagy három kézlapot kijátszva egy vagy több azonos összértékű asztali lapot elvisz.

## Identity

A leosztás eseménysorában a végrehajtás sorrendje azonosítja; az utolsó ütés kitüntetett, mert a maradékot és az új kör kezdési jogát meghatározza.

## Attributes

- A kijátszott kézlapok.
- Az elvitt asztali lapok.
- Az ütő fél.
- Keletkezett-e tábla.

## Invariants

- A kijátszott kézlapok összege legfeljebb 13.
- A kijátszott kézlapok összege pontosan megegyezik az elvitt asztali lapok összegével.
- Egy akcióban pontosan egy csere hajtódik végre.
- Minden érintett lap az ütő fél gyűjtött lapjaihoz kerül.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: change/specs/hungarian-casino-gameplay/spec.md · Ütés eredménye és tábla
Decided-by: agent-proposed-human-approved
Quote: "Több kézlapból is képezhető ütés. Legfeljebb 13-as összeg." (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
