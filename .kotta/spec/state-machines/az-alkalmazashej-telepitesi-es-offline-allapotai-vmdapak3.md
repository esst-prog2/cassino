---
id: SM-01m37bp29b93nbr6zvvmdapak3
form: state-machine
title: Az alkalmazáshéj telepítési és offline állapotai
entity:
  - E-01m37bp18ndk0tgkqjphdwg0tz
---
# Az alkalmazáshéj telepítési és offline állapotai

## Governed lifecycle

Az alkalmazáshéj telepítési és offline állapota a böngészőben.

## States

- `Nincs betöltve`: a felhasználó még nem nyitotta meg az alkalmazást.
- `Betöltve, nem gyorsítótárazott`: az első betöltés fut, a service worker még nem gyorsítótárazott mindent.
- `Telepíthető`: HTTPS, érvényes manifeszt, ikonok, önálló megjelenítési mód és regisztrált service worker mellett a böngésző telepíthető webalkalmazásként ismeri fel.
- `Telepítve, offline kész`: az alkalmazáshéj, a leckék, az ismertetők és a kártyagrafikák előre gyorsítótárazva.
- `Frissítés elérhető`: új build érkezett; a rendszer visszajelzi a frissítés elérhetőségét.

## Transitions

- `Nincs betöltve` → `Betöltve, nem gyorsítótárazott`: a felhasználó megnyitja az alkalmazást.
- `Betöltve, nem gyorsítótárazott` → `Telepíthető`: a telepíthetőségi feltételek teljesülnek.
- `Telepíthető` → `Telepítve, offline kész`: az előzetes gyorsítótárazás lefutott.
- `Telepítve, offline kész` → `Telepítve, offline kész`: offline újranyitás; a navigációs fallback az alkalmazást adja vissza.
- `Telepítve, offline kész` → `Frissítés elérhető`: új verziójú service worker várakozik.
- `Frissítés elérhető` → `Telepítve, offline kész`: aktiválás után a régi gyorsítótárak takarítása megtörtént.

## Derivation

Level: partly-inferred
Source: change/specs/offline-mobile-pwa/spec.md · Telepíthető PWA
Source: change/specs/offline-mobile-pwa/spec.md · Offline teljes funkcionalitás
Source: change/design.md · 9. Előre gyorsítótárazott PWA és helyi SVG-kártyák
Source: change/design.md · Risks / Trade-offs
Decided-by: agent-decided
Quote: "Verziózott cache, aktiválás utáni régi-cache takarítás és frissítés-elérhető visszajelzés szükséges." (change/design.md, Risks / Trade-offs)
Inferred: A `Frissítés elérhető` állapot csak kockázatkezelésként szerepel a designban, követelményként nem; azt pedig egyik forrás sem mondja meg, mi történik futó játszmával a frissítés aktiválásakor.
