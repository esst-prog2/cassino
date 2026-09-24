---
id: E-01m37bnz4514zj8cg6b9cnr7jy
form: entity
title: Asztal
used_by:
  - UC-01m37bnst4qb0eyft7dhnmqhkc
  - BR-01m37bp3n23m3k1s69wdtz8nnk
interfaces:
  - IF-01m37bp8jc9f7jnxe45n5qprnr
---
# Asztal

## Meaning

A nyílt lapok halmaza a két játékos között, amelyből ütéskor lapokat lehet elvinni, és amelyre ütés hiányában lapot kell lerakni.

## Identity

Leosztásonként egy asztal.

## Attributes

- A rajta lévő nyílt lapok.
- Üres-e.

## Invariants

- A leosztás kezdetén négy nyílt lap van rajta.
- Az asztal minden lapja nyílt: nem rejtett információ.
- Ha egy ütés után üressé válik, az ütő fél táblát kap.
- Az utolsó kézlap kijátszása után rajta maradt lapok az utolsó ütőhöz kerülnek, tábla jóváírása nélkül.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Magyar Kaszinó játszma indítása
Source: change/specs/hungarian-casino-gameplay/spec.md · Ütés eredménye és tábla
Decided-by: agent-proposed-human-approved
Quote: "3–3 kézlap, 4 nyitott asztali lap." (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
