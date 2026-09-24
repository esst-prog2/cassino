---
id: E-01m37bp0vb0f2p2xyfvafrftm8
form: entity
title: Helyi mentés
used_by:
  - UC-01m37bnvnp9emfwqv002mvfjeh
  - BR-01m37bp85zx8wbpkwdft8vqxg7
interfaces:
  - IF-01m37bp9b8vf7nfdpyyd2heg9y
---
# Helyi mentés

## Meaning

Egy verziózott helyi rekord a böngésző helyi tárában: aktív játszma, szabálybeállítások, tanulási előrehaladás vagy összesített helyi eredmények.

## Identity

Rekordtípus és verziószám.

## Attributes

- Rekordtípus: aktív játszma, beállítások, tanulási előrehaladás, statisztika.
- Sémaverzió.
- A rekord tartalma.

## Invariants

- Minden rekord külön, verziózott JSON-rekordként tárolódik.
- Betöltéskor sémaellenőrzés történik.
- Ismeretlen vagy sérült verziónál részleges állapot nem futtatható.
- Minden helyi adat egy megerősített művelettel törölhető.

## Derivation

Level: stated
Source: change/specs/offline-mobile-pwa/spec.md · Helyi állapotmegőrzés
Source: change/design.md · 8. Verziózott helyi mentés, szerver nélkül
Decided-by: agent-decided
Quote: "A rendszer SHALL verziózott helyi formátumban automatikusan menteni az aktív játszmát" (change/specs/offline-mobile-pwa/spec.md, Helyi állapotmegőrzés)
