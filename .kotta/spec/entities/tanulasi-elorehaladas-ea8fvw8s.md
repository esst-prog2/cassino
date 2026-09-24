---
id: E-01m37bp0f0wgyegwewea8fvw8s
form: entity
title: Tanulási előrehaladás
used_by:
  - US-01m37bnwpdey52nqq270481kke
  - US-01m37bnwww9nwnbjmd7ah3yhkw
interfaces:
  - IF-01m37bp9b8vf7nfdpyyd2heg9y
---
# Tanulási előrehaladás

## Meaning

A tanuló helyben tárolt tanulási állapota: mely leckéket teljesítette, milyen segítségeket vett igénybe, és hány játszmát fejezett be kikapcsolt segítséggel.

## Identity

Készülékenként egy rekord; nincs fiók és nincs szinkronizáció.

## Attributes

- Teljesített leckék.
- Igénybe vett segítségek.
- Kikapcsolt segítséggel befejezett játszmák száma.

## Invariants

- Az adat nem hagyja el a készüléket.
- Törölhető, és a törlés után az alkalmazás használható marad.
- Verziózott helyi rekordként tárolódik.

## Derivation

Level: stated
Source: change/specs/guided-learning/spec.md · Tanulási előrehaladás
Source: change/specs/offline-mobile-pwa/spec.md · Helyi állapotmegőrzés
Decided-by: agent-proposed-human-approved
Quote: "Eredmények és oktatási előrehaladás helyi tárolása, kezdetben regisztráció és szerver nélkül." (ÁGENS, 2026-09-23T13:06), jóváhagyva: "igen" (EMBER, 2026-09-23T13:19)
