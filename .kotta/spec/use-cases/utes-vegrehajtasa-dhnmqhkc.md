---
id: UC-01m37bnst4qb0eyft7dhnmqhkc
form: use-case
title: Ütés végrehajtása
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bns0ggz6dsjrm7nc4ggp5
interfaces:
  - IF-01m37bp8jc9f7jnxe45n5qprnr
  - IF-01m37bp8rr2qwpzms0y6acsyhb
---
# Ütés végrehajtása

## Intent

A soron lévő játékos egy, kettő vagy három kézlapjával elvisz egy vagy több asztali lapot, ha a két oldal összértéke megegyezik.

## Preconditions

- A játékos van soron.
- A kezében van legalább egy lap, és az asztalon van legalább egy lap.

## Main success scenario

1. A játékos kiválaszt legfeljebb három kézlapot, amelyek összértéke legfeljebb 13.
2. A játékos kiválaszt egy vagy több asztali lapot.
3. A rendszer ellenőrzi, hogy a két kiválasztás összértéke pontosan megegyezik.
4. A rendszer a kijátszott és az elvitt lapokat az ütő fél gyűjtött lapjaihoz adja.
5. Ha az asztal kiürült, a rendszer táblát ír jóvá az ütő félnek.
6. A kör a szokásos sorrendben folytatódik.

## Alternatives

- 1a. A kiválasztott kézlapok összege nagyobb 13-nál: a rendszer elutasítja az ütést akkor is, ha az asztali kiválasztás összege ugyanannyi.
- 3a. A két összeg nem egyezik: a rendszer változatlanul hagyja a játékállapotot, és megadja az elutasítás szabályalapú okát.
- 4a. Egy akcióban csak egy csere hajtható végre; második, külön csere nem indul.
- 5a. Az asztalon marad legalább egy lap: nincs tábla.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Szabályos ütés
Source: change/specs/hungarian-casino-gameplay/spec.md · Ütés eredménye és tábla
Decided-by: agent-proposed-human-approved
Quote: "Több kézlapból is képezhető ütés. Legfeljebb 13-as összeg." (ÁGENS, 2026-09-23T13:12), jóváhagyva: "igen" (EMBER, 2026-09-23T13:12)
