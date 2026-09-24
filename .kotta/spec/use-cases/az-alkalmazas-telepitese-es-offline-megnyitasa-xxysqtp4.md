---
id: UC-01m37bnw2vkvb2x0j4xxysqtp4
form: use-case
title: Az alkalmazás telepítése és offline megnyitása
actor:
  - A-01m37bnr0wvva61jr8494frdhq
goal:
  - G-01m37bnsddwz3m0b57100s031s
interfaces:
  - IF-01m37bp9h5bpx8atyrj95f44j4
---
# Az alkalmazás telepítése és offline megnyitása

## Intent

A játékos telepíti az alkalmazást a telefonjára, és később hálózat nélkül is megnyitja.

## Preconditions

- Támogatott mobilböngésző, HTTPS.
- Az alkalmazás legalább egyszer sikeresen betöltött.

## Main success scenario

1. A felhasználó megnyitja az alkalmazást támogatott mobilböngészőben, HTTPS-en.
2. A böngésző telepíthető webalkalmazásként ismeri fel a manifeszt, az ikonok, az önálló megjelenítési mód és a regisztrált service worker alapján.
3. A felhasználó telepíti az alkalmazást.
4. A service worker előre gyorsítótárazza az alkalmazáshéjat, a leckéket, a szabályismertetőket, a manifesztet, az ikonokat és a kártyagrafikákat.
5. A felhasználó repülő üzemmódban újranyitja a telepített alkalmazást, és hálózati hiba nélkül játszhat, tanulhat és olvashat ismertetőt.

## Alternatives

- 5a. Új alkalmazásverzió érhető el: a rendszer verziózott gyorsítótárat használ, aktiválás után takarítja a régi gyorsítótárat, és visszajelzi a frissítés elérhetőségét.
- 5b. Hogy a frissítés mit tesz egy futó játszmával, egyik forrás sem mondja meg. Nyitott kérdés.

## Derivation

Level: partly-inferred
Source: change/specs/offline-mobile-pwa/spec.md · Telepíthető PWA
Source: change/specs/offline-mobile-pwa/spec.md · Offline teljes funkcionalitás
Source: change/design.md · 9. Előre gyorsítótárazott PWA és helyi SVG-kártyák
Decided-by: human
Quote: "a kaszinó nevű kártyajátékból szeretnék egy telefonon játszható webest (progresszívet)" (EMBER, 2026-09-23T13:03)
Inferred: A telepíthetőség és az offline működés emberi kérésből ered, de a frissítési útvonal viselkedése — mi történik futó játszma közben — csak kockázatként szerepel a designban, követelményként nem.
