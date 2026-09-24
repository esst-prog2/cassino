---
id: E-01m37bp18ndk0tgkqjphdwg0tz
form: entity
title: Alkalmazáshéj
used_by:
  - UC-01m37bnw2vkvb2x0j4xxysqtp4
  - BR-01m37bp7zzvwfdrkq7w5f88xw1
interfaces:
  - IF-01m37bp9h5bpx8atyrj95f44j4
---
# Alkalmazáshéj

## Meaning

Az előre gyorsítótárazott, telepíthető webalkalmazás: futtatókód, manifeszt, ikonok, magyar leckék, szabályismertetők és a helyileg csomagolt kártya-SVG-k.

## Identity

Build- és gyorsítótár-verzió.

## Attributes

- Webalkalmazás-manifeszt, alkalmazásikonok, önálló megjelenítési mód.
- Regisztrált service worker és verziózott gyorsítótár.
- Előre gyorsítótárazott tartalom: alkalmazáshéj, leckék, ismertetők, kártyagrafikák.
- Navigációs fallback.

## Invariants

- Az első sikeres betöltés után minden funkció elérhető hálózat nélkül.
- Futásidőben nem történik hotlinkelés külső assetre.
- Az aktiválás után a régi gyorsítótárak takarításra kerülnek.
- A service worker viselkedése production buildben érvényes, nem a fejlesztői szerveren.

## Derivation

Level: partly-inferred
Source: change/specs/offline-mobile-pwa/spec.md · Telepíthető PWA
Source: change/specs/offline-mobile-pwa/spec.md · Offline teljes funkcionalitás
Source: change/design.md · 9. Előre gyorsítótárazott PWA és helyi SVG-kártyák
Decided-by: human
Quote: "szeretnék egy telefonon játszható webest (progresszívet)" (EMBER, 2026-09-23T13:03)
Inferred: Az alkalmazáshéjat entitásként vezettem be, hogy a telepítési és offline állapotgépnek legyen kormányzott entitása. A forrásokban ez technikai leírás, nem megnevezett tartományi fogalom.
