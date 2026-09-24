---
id: UC-01m37bntkdk9kwxhacq25gf97m
form: use-case
title: Gépi lépés kiválasztása
actor:
  - A-01m37bnrds153vnv2zke4axv26
goal:
  - G-01m37bns0ggz6dsjrm7nc4ggp5
interfaces:
  - IF-01m37bp8jc9f7jnxe45n5qprnr
  - IF-01m37bp954fwkjmtnk6vq1tca0
---
# Gépi lépés kiválasztása

## Intent

A gépi ellenfél a saját körében kiválaszt egy szabályos lépést a szabálymotor kimenetéből, tisztességes információk alapján, mobilon is gyorsan.

## Preconditions

- A gépi ellenfél van soron.
- A szabálymotor előállította az aktuális állapot szabályos lépéseit.

## Main success scenario

1. A rendszer előállít egy szűrt játékosnézetet, amelyből hiányzik az emberi kéz és a talon sorrendje.
2. A felület visszajelzi, hogy a gép gondolkodik.
3. A gép a szabályos lépéseket a szintjéhez tartozó szempontok szerint értékeli.
4. A gép legfeljebb egy másodpercen belül kiválasztja a lépését, a felület blokkolása nélkül.
5. A rendszer végrehajtja a lépést.

## Alternatives

- 3a. Nincs szabályos ütés: a gép pontosan egy kézlapot helyez az asztalra.
- 4a. Több lépés azonos értékelést kap: a gép ezek közül változatosan választ, injektálható véletlenforrásból.
- 5a. Oktató szinten a rendszer a végrehajtott lépéshez közérthető szabálymagyarázatot mutat.

## Derivation

Level: stated
Source: change/specs/computer-opponent/spec.md · Mindig szabályos gépi lépés
Source: change/specs/computer-opponent/spec.md · Mobilon elfogadható válaszidő
Source: change/design.md · 6. A bot csak szűrt, tisztességes nézetet kap
Decided-by: agent-decided
Quote: "A gépi ellenfél SHALL kizárólag a közös szabálymotor által az aktuális állapotban szabályosnak minősített műveletet végrehajtani." (change/specs/computer-opponent/spec.md, Mindig szabályos gépi lépés)
