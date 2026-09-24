---
id: UC-01m37bnt0hetkd9esheyf9734b
form: use-case
title: Lap lerakása ütés hiányában
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bns0ggz6dsjrm7nc4ggp5
interfaces:
  - IF-01m37bp8jc9f7jnxe45n5qprnr
  - IF-01m37bp8rr2qwpzms0y6acsyhb
---
# Lap lerakása ütés hiányában

## Intent

A soron lévő játékos, aki egyetlen szabályos ütést sem tud képezni, pontosan egy kézlapot nyíltan az asztalra helyez.

## Preconditions

- A játékos van soron, és van legalább egy lap a kezében.
- A szabálymotor az aktuális állapotban egyetlen szabályos ütést sem állít elő.

## Main success scenario

1. A rendszer megállapítja, hogy nincs szabályos ütés.
2. A játékos kiválaszt egy kézlapot.
3. A rendszer a lapot nyíltan az asztalra helyezi.
4. A kör a szokásos sorrendben folytatódik.

## Alternatives

- 1a. Van szabályos ütés: a rendszer elutasítja a lerakást, és jelzi, hogy ütés kötelező.
- 3a. A lerakás a tábla utáni különleges körsorrendben történik: a lerakó fél — ha maradt kézlapja — közvetlenül még egy akciót kap.

## Derivation

Level: stated
Source: change/specs/hungarian-casino-gameplay/spec.md · Kötelező ütés és laplerakás
Source: change/specs/hungarian-casino-gameplay/spec.md · Ütés eredménye és tábla
Decided-by: agent-decided
Quote: "Ha nincs szabályos ütés, a játékos pontosan egy kézlapot SHALL nyíltan az asztalra helyezni." (change/specs/hungarian-casino-gameplay/spec.md, Kötelező ütés és laplerakás)
