---
id: UC-01m37bnvnp9emfwqv002mvfjeh
form: use-case
title: Félbehagyott játszma folytatása
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bnsddwz3m0b57100s031s
interfaces:
  - IF-01m37bp9b8vf7nfdpyyd2heg9y
---
# Félbehagyott játszma folytatása

## Intent

A játékos a böngésző vagy a telepített alkalmazás újraindítása után onnan folytatja a játszmát, ahol abbahagyta.

## Preconditions

- Van mentett aktív játszma a készüléken.
- A mentés verziója biztonságosan betölthető.

## Main success scenario

1. Az alkalmazás indulásakor beolvassa a mentett aktív játszmát.
2. A rendszer sémaellenőrzést végez.
3. A rendszer visszaállítja a legutóbbi konzisztens játékállapotot.
4. A játékos folytatja a játszmát.

## Alternatives

- 2a. A mentés verziója nem tölthető be biztonságosan: a rendszer nem alkalmazza, érthető tájékoztatást ad, és lehetővé teszi új játszma indítását.
- 1a. Nincs mentés: a rendszer új játszmát ajánl.

## Derivation

Level: stated
Source: change/specs/offline-mobile-pwa/spec.md · Helyi állapotmegőrzés
Source: change/design.md · 8. Verziózott helyi mentés, szerver nélkül
Decided-by: agent-proposed-human-approved
Quote: "Eredmények és oktatási előrehaladás helyi tárolása, kezdetben regisztráció és szerver nélkül." (ÁGENS, 2026-09-23T13:06), jóváhagyva: "igen" (EMBER, 2026-09-23T13:19)
